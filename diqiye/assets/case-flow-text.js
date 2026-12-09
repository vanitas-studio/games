/* =============================================================================
 * 《第七夜》第三版（中式恐怖图文解谜）· 系统逻辑组 —— 一案流程状态机（robot3）
 * -----------------------------------------------------------------------------
 * 由第二版 case-flow.js（案件逻辑组，state-machine/）改造复用，差异见同目录
 * 《改造说明.md》。来源库与加载桥同旧版：robot3 v1.4.0
 * （~/workspace/tools/robot/packages/core/machine.js，BSD-2），先挂 window.Robot3
 * 再粘本文件；Robot3 缺失时返回空转句柄，本体原流程不受影响。
 *
 * 状态图（一夜/一案之内）：
 *
 *   reading 阅读 ──FINISH_READING──▶ exploring 探索 ──OPEN_QUESTIONING──▶ questioning 盘问
 *      （开场文本播完/跳过）              │  ▲                                │  │
 *                                        │  └── END_QUESTIONING ────────────┘  │
 *                                        │     自环: COLLECT_CLUE / PICK_ITEM /   │ 自环: ASK /
 *                                        │           COMBINE_ITEMS / USE_ITEM /     │   HEAR_TESTIMONY /
 *                                        │           SOLVE_PUZZLE                 │   PRESENT_CLUE(拆穿) /
 *                                        │                                        │   SOLVE_PUZZLE
 *                                        ├──────── OPEN_BOARD ────────┐   ┌───────┘ OPEN_BOARD
 *                                        ▼                            ▼   ▼
 *                                     accusing 指认 ──SUBMIT 正确+关键线索齐──▶ closed 结案（终态）
 *                                        │  ├─ SUBMIT 三元组对但线索未齐 → accusing 自环（不涨怀疑）
 *                                        │  ├─ SUBMIT 错、怀疑未满 → exploring（怀疑 += perWrongTriple）
 *                                        │  └─ SUBMIT 错、怀疑达 max → collapsed 崩盘 ──RESTART──▶ reading（全重置）
 *                                        └─ CLOSE_BOARD → exploring
 *
 * 与旧版最大的不同：取消 gateView 通行——指认正确直达结案（结案演出由本体接
 * case:closed / accuse:success 钩子）。怀疑 suspicion / 惊惧 dread 双值与
 * threshold 钩子原样保留。转移条件读案件数据 verdictCondition（兼容旧字段名
 * passCondition）与 suspicion，不写死任何一案数值。
 * ========================================================================== */

var CaseFlowText = (function () {
  'use strict';

  /* 可调常数（怀疑值增量不在这里，读案件 suspicion.perWrongTriple） */
  var DREAD_ON_WRONG = 15;        // 指认错误一次
  var DREAD_ON_RED_HERRING = 10;  // 搜到一条红鲱鱼
  var DREAD_ON_CLUE = 2;          // 搜到一条普通/关键线索
  var DREAD_ON_PUZZLE_FAIL = 5;   // 阅读谜题答错一次
  var HOOK_THRESHOLDS = { suspicion: [50, 75, 100], dread: [30, 60, 90] };

  /* 存档键：第三版另起，与旧版完全隔离（见《改造说明.md》存档策略） */
  var SAVE_PREFIX = 'cuowei-text-v1-';
  var LEGACY_KEYS = ['cuowei-tower-save-v1', 'cuowei-tower-horror-v1']; // 旧 3D 版 / 第二版案件制
  var NOTICE_FLAG = SAVE_PREFIX + 'legacy-notice-shown';
  var LEGACY_NOTICE_TEXT = '塔换了模样，旧梦留在了上一座塔里。之前的进度无法带到这里——今夜，从第一夜重新开始。';

  var R = (typeof window !== 'undefined' && window.Robot3) ||
          (typeof Robot3 !== 'undefined' ? Robot3 : null);

  function verdictOf(caseData) {  // v2 字段 verdictCondition；兼容旧数据 passCondition
    return caseData.verdictCondition || caseData.passCondition || {};
  }

  function defaultContext(caseData) {
    return {
      caseId: caseData.id,
      collected: [],        // 已收集线索 id
      heard: [],            // 已听证词 id
      confronted: [],       // 已被出示拆穿的证词 id
      inventory: [],        // 已获得道具 id
      usedOn: [],           // 已完成的道具使用 {itemId, targetId}
      solvedPuzzles: [],    // 已解开的阅读谜题 id
      suspicion: caseData.suspicion ? caseData.suspicion.start : 0,
      dread: 0,
      wrongAttempts: 0,
      triple: null,
      lastResult: null      // 'missing-clues' | 'wrong' | 'correct' | 'puzzle-fail' | null
    };
  }

  function hasRequired(ctx, caseData) {
    var req = verdictOf(caseData).requiredClueIds || [];
    return req.every(function (id) { return ctx.collected.indexOf(id) >= 0; });
  }
  function tripleMatches(ctx, ev, caseData) {
    var t = ev && ev.triple, s = caseData.solution;
    return !!(t && t.person === s.person && t.method === s.method && t.motive === s.motive);
  }
  function findById(list, id) {
    var hit = null;
    (list || []).forEach(function (x) { if (x.id === id) hit = x; });
    return hit;
  }
  function puzzleAnswerOk(puzzle, answer) {
    if (!puzzle || answer === undefined || answer === null) return false;
    var mode = puzzle.validation || 'exact';
    if (mode === 'order') {  // 排序类：数组逐项相等
      return Array.isArray(answer) && Array.isArray(puzzle.answer) &&
        answer.length === puzzle.answer.length &&
        answer.every(function (v, i) { return v === puzzle.answer[i]; });
    }
    if (mode === 'set') {    // 配对/多选类：集合相等（顺序无关）
      if (!Array.isArray(answer) || !Array.isArray(puzzle.answer)) return false;
      var a = answer.slice().sort(), b = puzzle.answer.slice().sort();
      return a.length === b.length && a.every(function (v, i) { return v === b[i]; });
    }
    // exact：字符串去空白后相等 / 其它类型严格相等
    if (typeof puzzle.answer === 'string' && typeof answer === 'string') {
      return puzzle.answer.replace(/\s+/g, '') === answer.replace(/\s+/g, '');
    }
    return puzzle.answer === answer;
  }

  function buildMachine(caseData, initialState, initialContext, onChangeFn) {
    var state = R.state, transition = R.transition, guard = R.guard, reduce = R.reduce;
    var vc = verdictOf(caseData), sp = caseData.suspicion;

    /* ---- reducers ---- */
    function addClue(ctx, ev) {
      if (!ev.clueId || ctx.collected.indexOf(ev.clueId) >= 0) return ctx;
      var clue = findById(caseData.clues, ev.clueId);
      var d = ctx.dread + (clue && clue.isRedHerring ? DREAD_ON_RED_HERRING : DREAD_ON_CLUE);
      return Object.assign({}, ctx, { collected: ctx.collected.concat([ev.clueId]), dread: Math.min(100, d) });
    }
    function addTestimony(ctx, ev) {
      if (!ev.testimonyId || ctx.heard.indexOf(ev.testimonyId) >= 0) return ctx;
      return Object.assign({}, ctx, { heard: ctx.heard.concat([ev.testimonyId]) });
    }
    function addConfront(ctx, ev) {  // 出示线索拆穿：记录被拆穿的证词（拆穿资格由本体/盘问树把关，见说明）
      if (!ev.testimonyId || ctx.confronted.indexOf(ev.testimonyId) >= 0) return ctx;
      return Object.assign({}, ctx, { confronted: ctx.confronted.concat([ev.testimonyId]) });
    }
    function pickItem(ctx, ev) {
      if (!ev.itemId || ctx.inventory.indexOf(ev.itemId) >= 0) return ctx;
      return Object.assign({}, ctx, { inventory: ctx.inventory.concat([ev.itemId]) });
    }
    function combineItems(ctx, ev) {
      var recipe = findRecipe(ctx, ev);
      if (!recipe) return ctx;
      var inv = ctx.inventory.slice();
      if (recipe.consumeA !== false) inv.splice(inv.indexOf(recipe.a), 1);
      if (recipe.consumeB !== false) inv.splice(inv.indexOf(recipe.b), 1);
      if (inv.indexOf(recipe.produces) < 0) inv.push(recipe.produces);
      return Object.assign({}, ctx, { inventory: inv, lastCombine: recipe.produces });
    }
    function useItem(ctx, ev) {
      var use = findUse(ctx, ev);
      if (!use) return ctx;
      var next = Object.assign({}, ctx, {
        usedOn: ctx.usedOn.concat([{ itemId: ev.itemId, targetId: ev.targetId }])
      });
      if (use.consume) next.inventory = next.inventory.filter(function (i) { return i !== ev.itemId; });
      if (use.grantsClueId && next.collected.indexOf(use.grantsClueId) < 0) {
        next.collected = next.collected.concat([use.grantsClueId]);
      }
      if (use.grantsItemId && next.inventory.indexOf(use.grantsItemId) < 0) {
        next.inventory = next.inventory.concat([use.grantsItemId]);
      }
      return next;
    }
    function solvePuzzle(ctx, ev) {
      var p = findById(caseData.readingPuzzles, ev.puzzleId);
      var next = Object.assign({}, ctx, {
        solvedPuzzles: ctx.solvedPuzzles.concat([ev.puzzleId]), lastResult: null
      });
      if (p && p.grantsClueId && next.collected.indexOf(p.grantsClueId) < 0) {
        next.collected = next.collected.concat([p.grantsClueId]);
      }
      return next;
    }
    function failPuzzle(ctx) {
      return Object.assign({}, ctx, {
        dread: Math.min(100, ctx.dread + DREAD_ON_PUZZLE_FAIL), lastResult: 'puzzle-fail'
      });
    }
    function applyWrong(ctx) {
      return Object.assign({}, ctx, {
        suspicion: Math.min(sp.max, ctx.suspicion + sp.perWrongTriple),
        dread: Math.min(100, ctx.dread + DREAD_ON_WRONG),
        wrongAttempts: ctx.wrongAttempts + 1, lastResult: 'wrong'
      });
    }
    function recordCorrect(ctx, ev) { return Object.assign({}, ctx, { triple: ev.triple, lastResult: 'correct' }); }
    function recordPremature(ctx, ev) { return Object.assign({}, ctx, { triple: ev.triple, lastResult: 'missing-clues' }); }
    function resetCtx() { return defaultContext(caseData); }

    /* ---- guards ---- */
    function findRecipe(ctx, ev) {
      if (!ev.itemA || !ev.itemB) return null;
      if (ctx.inventory.indexOf(ev.itemA) < 0 || ctx.inventory.indexOf(ev.itemB) < 0) return null;
      var hit = null;
      (caseData.combineRecipes || []).forEach(function (r) {
        if ((r.a === ev.itemA && r.b === ev.itemB) || (r.a === ev.itemB && r.b === ev.itemA)) hit = r;
      });
      return hit;
    }
    function findUse(ctx, ev) {
      if (!ev.itemId || !ev.targetId || ctx.inventory.indexOf(ev.itemId) < 0) return null;
      var item = findById(caseData.items, ev.itemId), hit = null;
      if (!item) return null;
      (item.usableOn || []).forEach(function (u) { if (u.targetId === ev.targetId) hit = u; });
      return hit;
    }
    function canCombine(ctx, ev) { return !!findRecipe(ctx, ev); }
    function canUse(ctx, ev) { return !!findUse(ctx, ev); }
    function puzzleUnsolved(ctx, ev) {
      return !!findById(caseData.readingPuzzles, ev.puzzleId) &&
             ctx.solvedPuzzles.indexOf(ev.puzzleId) < 0;
    }
    function isPuzzleCorrect(ctx, ev) {
      return puzzleUnsolved(ctx, ev) && puzzleAnswerOk(findById(caseData.readingPuzzles, ev.puzzleId), ev.answer);
    }
    function isPuzzleWrong(ctx, ev) { return puzzleUnsolved(ctx, ev) && !isPuzzleCorrect(ctx, ev); }
    function isCorrect(ctx, ev) {
      return tripleMatches(ctx, ev, caseData) &&
             (!vc.requireCorrectTriple || true) && hasRequired(ctx, caseData);
    }
    function isPremature(ctx, ev) { return tripleMatches(ctx, ev, caseData) && !hasRequired(ctx, caseData); }
    function isFatalWrong(ctx, ev) {
      return !tripleMatches(ctx, ev, caseData) && (ctx.suspicion + sp.perWrongTriple >= sp.max);
    }

    /* 道具/谜题自环转移在探索与盘问两阶段共用 */
    function ambient(name) {
      return [
        transition('COLLECT_CLUE', name, reduce(addClue)),
        transition('PICK_ITEM', name, reduce(pickItem)),
        transition('COMBINE_ITEMS', name, guard(canCombine), reduce(combineItems)),
        transition('USE_ITEM', name, guard(canUse), reduce(useItem)),
        transition('SOLVE_PUZZLE', name, guard(isPuzzleCorrect), reduce(solvePuzzle)),
        transition('SOLVE_PUZZLE', name, guard(isPuzzleWrong), reduce(failPuzzle))
      ];
    }

    var states = {
      reading: state(
        transition('FINISH_READING', 'exploring'),
        transition('RESTART', 'reading', reduce(resetCtx))
      ),
      exploring: state.apply(null, ambient('exploring').concat([
        transition('OPEN_QUESTIONING', 'questioning'),
        transition('OPEN_BOARD', 'accusing'),
        transition('RESTART', 'reading', reduce(resetCtx))
      ])),
      questioning: state.apply(null, ambient('questioning').concat([
        transition('HEAR_TESTIMONY', 'questioning', reduce(addTestimony)),
        transition('PRESENT_CLUE', 'questioning', reduce(addConfront)),
        transition('END_QUESTIONING', 'exploring'),
        transition('OPEN_BOARD', 'accusing'),
        transition('RESTART', 'reading', reduce(resetCtx))
      ])),
      accusing: state(
        transition('SUBMIT_TRIPLE', 'closed', guard(isCorrect), reduce(recordCorrect)),
        transition('SUBMIT_TRIPLE', 'accusing', guard(isPremature), reduce(recordPremature)),
        transition('SUBMIT_TRIPLE', 'collapsed', guard(isFatalWrong), reduce(applyWrong)),
        transition('SUBMIT_TRIPLE', 'exploring', reduce(applyWrong)),
        transition('CLOSE_BOARD', 'exploring'),
        transition('RESTART', 'reading', reduce(resetCtx))
      ),
      collapsed: state(
        transition('RESTART', 'reading', reduce(resetCtx))
      ),
      closed: state()  // 终态
    };

    var machine = R.createMachine(initialState || 'reading', states, function (init) {
      return init ? Object.assign(defaultContext(caseData), init) : defaultContext(caseData);
    });
    return R.interpret(machine, onChangeFn, initialContext || undefined);
  }

  function create(caseData, saved) {
    if (!R) {
      if (typeof console !== 'undefined') console.warn('[CaseFlowText] Robot3 未加载，状态机空转，本体原流程不受影响');
      return { isStub: true, state: 'reading', context: defaultContext(caseData),
               send: function () {}, on: function () {}, serialize: function () { return null; } };
    }
    var listeners = {}, prev = null, lastEvent = null, service = null;

    function emit(name, payload) {
      (listeners[name] || []).forEach(function (fn) { try { fn(payload); } catch (e) {} });
    }
    function snapshot() {
      return { state: service.machine.current, suspicion: service.context.suspicion, dread: service.context.dread };
    }
    function handleChange() {
      var now = snapshot(), ctx = service.context;
      ['suspicion', 'dread'].forEach(function (metric) {
        HOOK_THRESHOLDS[metric].forEach(function (th) {
          if (prev[metric] < th && now[metric] >= th) {
            emit('threshold', { metric: metric, level: th, value: now[metric], state: now.state, context: ctx });
          }
        });
      });
      if (lastEvent === 'COLLECT_CLUE') emit('clue:collected', { context: ctx });
      if (lastEvent === 'COMBINE_ITEMS') emit('item:combined', { itemId: ctx.lastCombine, context: ctx });
      if (lastEvent === 'USE_ITEM') emit('item:used', { context: ctx });
      if (lastEvent === 'SOLVE_PUZZLE') {
        emit(ctx.lastResult === 'puzzle-fail' ? 'puzzle:failed' : 'puzzle:solved', { context: ctx });
      }
      if (lastEvent === 'PRESENT_CLUE') emit('testimony:confronted', { context: ctx });
      if (lastEvent === 'SUBMIT_TRIPLE') {
        if (now.state === 'closed') emit('accuse:success', { context: ctx });
        else if (ctx.lastResult === 'missing-clues') emit('accuse:premature', { context: ctx });
        else emit('accuse:fail', { context: ctx, suspicion: ctx.suspicion });
      }
      if (now.state !== prev.state) {
        emit('state', { from: prev.state, to: now.state, event: lastEvent, context: ctx });
        if (now.state === 'collapsed') emit('case:collapsed', { context: ctx });
        if (now.state === 'closed') emit('case:closed', { context: ctx });
      }
      prev = now;
      autosave();
    }

    var storageKey = SAVE_PREFIX + 'caseflow-' + caseData.id;
    function autosave() {
      try {
        if (typeof localStorage !== 'undefined') localStorage.setItem(storageKey, handle.serialize());
      } catch (e) { /* 存储不可用时静默 */ }
    }

    service = buildMachine(caseData, saved && saved.state, saved && saved.context, handleChange);
    prev = snapshot();

    var handle = {
      isStub: false,
      get state() { return service.machine.current; },
      get context() { return service.context; },
      send: function (type, payload) {
        lastEvent = type;
        service.send(Object.assign({ type: type }, payload || {}));
        lastEvent = null;
      },
      on: function (name, fn) { (listeners[name] = listeners[name] || []).push(fn); },
      serialize: function () {
        return JSON.stringify({ v: 1, state: service.machine.current, context: service.context });
      }
    };
    return handle;
  }

  function restore(caseData) {
    try {
      if (typeof localStorage !== 'undefined') {
        var raw = localStorage.getItem(SAVE_PREFIX + 'caseflow-' + caseData.id);
        if (raw) {
          var saved = JSON.parse(raw);
          if (saved && saved.context && saved.context.caseId === caseData.id) return create(caseData, saved);
        }
      }
    } catch (e) { /* 存档损坏按新案开始 */ }
    return create(caseData);
  }

  /* 老存档提示：检测到旧版存档（3D 版或第二版案件制）且未提示过时，返回文案，否则 null；
     本体显示后调 markLegacyNoticeShown()，保证只显示一次。 */
  function legacySaveNotice() {
    try {
      if (typeof localStorage === 'undefined') return null;
      if (localStorage.getItem(NOTICE_FLAG)) return null;
      for (var i = 0; i < LEGACY_KEYS.length; i++) {
        if (localStorage.getItem(LEGACY_KEYS[i])) return LEGACY_NOTICE_TEXT;
      }
    } catch (e) {}
    return null;
  }
  function markLegacyNoticeShown() {
    try {
      if (typeof localStorage !== 'undefined') localStorage.setItem(NOTICE_FLAG, '1');
    } catch (e) {}
  }

  return {
    create: create, restore: restore,
    legacySaveNotice: legacySaveNotice, markLegacyNoticeShown: markLegacyNoticeShown,
    LEGACY_NOTICE_TEXT: LEGACY_NOTICE_TEXT,
    HOOK_THRESHOLDS: HOOK_THRESHOLDS, hasRobot: !!R
  };
})();

if (typeof window !== 'undefined') window.CaseFlowText = CaseFlowText;
if (typeof module !== 'undefined' && module.exports) module.exports = CaseFlowText;
