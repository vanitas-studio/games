
(function(){
"use strict";
/* ===== embedded libs (no CDN): seedrandom (MIT, David Bau) ===== */
!function(f,a,c){var s,l=256,p="random",d=c.pow(l,6),g=c.pow(2,52),y=2*g,h=l-1;function n(n,t,r){function e(){for(var n=u.g(6),t=d,r=0;n<g;)n=(n+r)*l,t*=l,r=u.g(1);for(;y<=n;)n/=2,t/=2,r>>>=1;return(n+r)/t}var o=[],i=j(function n(t,r){var e,o=[],i=typeof t;if(r&&"object"==i)for(e in t)try{o.push(n(t[e],r-1))}catch(n){}return o.length?o:"string"==i?t:t+"\0"}((t=1==t?{entropy:!0}:t||{}).entropy?[n,S(a)]:null==n?function(){try{var n;return s&&(n=s.randomBytes)?n=n(l):(n=new Uint8Array(l),(f.crypto||f.msCrypto).getRandomValues(n)),S(n)}catch(n){var t=f.navigator,r=t&&t.plugins;return[+new Date,f,r,f.screen,S(a)]}}():n,3),o),u=new m(o);return e.int32=function(){return 0|u.g(4)},e.quick=function(){return u.g(4)/4294967296},e.double=e,j(S(u.S),a),(t.pass||r||function(n,t,r,e){return e&&(e.S&&v(e,u),n.state=function(){return v(u,{})}),r?(c[p]=n,t):n})(e,i,"global"in t?t.global:this==c,t.state)}function m(n){var t,r=n.length,u=this,e=0,o=u.i=u.j=0,i=u.S=[];for(r||(n=[r++]);e<l;)i[e]=e++;for(e=0;e<l;e++)i[e]=i[o=h&o+n[e%r]+(t=i[e])],i[o]=t;(u.g=function(n){for(var t,r=0,e=u.i,o=u.j,i=u.S;n--;)t=i[e=h&e+1],r=r*l+i[h&(i[e]=i[o=h&o+t])+(i[o]=t)];return u.i=e,u.j=o,r})(l)}function v(n,t){return t.i=n.i,t.j=n.j,t.S=n.S.slice(),t}function j(n,t){for(var r,e=n+"",o=0;o<e.length;)t[h&o]=h&(r^=19*t[h&o])+e.charCodeAt(o++);return S(t)}function S(n){return String.fromCharCode.apply(0,n)}if(j(c.random(),a),"object"==typeof module&&module.exports){module.exports=n;try{s=require("crypto")}catch(n){}}else"function"==typeof define&&define.amd?define(function(){return n}):c["seed"+p]=n}("undefined"!=typeof self?self:this,[],Math);
/* ===== embedded lib: EasyStar.js 0.4.4 A* pathfinding (MIT, Bryce Neal) ===== */
/*!
 * @license
 * The MIT License (MIT)
 * 
 * Copyright (c) 2012-2020 Bryce Neal
 * 
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 * 
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 * 
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */
var EasyStar=function(e){var o={};function r(t){if(o[t])return o[t].exports;var n=o[t]={i:t,l:!1,exports:{}};return e[t].call(n.exports,n,n.exports,r),n.l=!0,n.exports}return r.m=e,r.c=o,r.d=function(t,n,e){r.o(t,n)||Object.defineProperty(t,n,{enumerable:!0,get:e})},r.r=function(t){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(t,"__esModule",{value:!0})},r.t=function(n,t){if(1&t&&(n=r(n)),8&t)return n;if(4&t&&"object"==typeof n&&n&&n.__esModule)return n;var e=Object.create(null);if(r.r(e),Object.defineProperty(e,"default",{enumerable:!0,value:n}),2&t&&"string"!=typeof n)for(var o in n)r.d(e,o,function(t){return n[t]}.bind(null,o));return e},r.n=function(t){var n=t&&t.__esModule?function(){return t.default}:function(){return t};return r.d(n,"a",n),n},r.o=function(t,n){return Object.prototype.hasOwnProperty.call(t,n)},r.p="/bin/",r(r.s=0)}([function(t,n,e){var P={},M=e(1),_=e(2),A=e(3);t.exports=P;var E=1;P.js=function(){var c,i,f,s=1.4,p=!1,u={},o={},r={},l={},a=!0,h={},d=[],y=Number.MAX_VALUE,v=!1;this.setAcceptableTiles=function(t){t instanceof Array?f=t:!isNaN(parseFloat(t))&&isFinite(t)&&(f=[t])},this.enableSync=function(){p=!0},this.disableSync=function(){p=!1},this.enableDiagonals=function(){v=!0},this.disableDiagonals=function(){v=!1},this.setGrid=function(t){c=t;for(var n=0;n<c.length;n++)for(var e=0;e<c[0].length;e++)o[c[n][e]]||(o[c[n][e]]=1)},this.setTileCost=function(t,n){o[t]=n},this.setAdditionalPointCost=function(t,n,e){void 0===r[n]&&(r[n]={}),r[n][t]=e},this.removeAdditionalPointCost=function(t,n){void 0!==r[n]&&delete r[n][t]},this.removeAllAdditionalPointCosts=function(){r={}},this.setDirectionalCondition=function(t,n,e){void 0===l[n]&&(l[n]={}),l[n][t]=e},this.removeAllDirectionalConditions=function(){l={}},this.setIterationsPerCalculation=function(t){y=t},this.avoidAdditionalPoint=function(t,n){void 0===u[n]&&(u[n]={}),u[n][t]=1},this.stopAvoidingAdditionalPoint=function(t,n){void 0!==u[n]&&delete u[n][t]},this.enableCornerCutting=function(){a=!0},this.disableCornerCutting=function(){a=!1},this.stopAvoidingAllAdditionalPoints=function(){u={}},this.findPath=function(t,n,e,o,r){function i(t){p?r(t):setTimeout(function(){r(t)})}if(void 0===f)throw new Error("You can't set a path without first calling setAcceptableTiles() on EasyStar.");if(void 0===c)throw new Error("You can't set a path without first calling setGrid() on EasyStar.");if(t<0||n<0||e<0||o<0||t>c[0].length-1||n>c.length-1||e>c[0].length-1||o>c.length-1)throw new Error("Your start or end point is outside the scope of your grid.");if(t!==e||n!==o){for(var s=c[o][e],u=!1,l=0;l<f.length;l++)if(s===f[l]){u=!0;break}if(!1!==u){var a=new M;a.openList=new A(function(t,n){return t.bestGuessDistance()-n.bestGuessDistance()}),a.isDoneCalculating=!1,a.nodeHash={},a.startX=t,a.startY=n,a.endX=e,a.endY=o,a.callback=i,a.openList.push(O(a,a.startX,a.startY,null,1));o=E++;return h[o]=a,d.push(o),o}i(null)}else i([])},this.cancelPath=function(t){return t in h&&(delete h[t],!0)},this.calculate=function(){if(0!==d.length&&void 0!==c&&void 0!==f)for(i=0;i<y;i++){if(0===d.length)return;p&&(i=0);var t=d[0],n=h[t];if(void 0!==n)if(0!==n.openList.size()){var e=n.openList.pop();if(n.endX!==e.x||n.endY!==e.y)(e.list=0)<e.y&&T(n,e,0,-1,+b(e.x,e.y-1)),e.x<c[0].length-1&&T(n,e,1,0,+b(e.x+1,e.y)),e.y<c.length-1&&T(n,e,0,1,+b(e.x,e.y+1)),0<e.x&&T(n,e,-1,0,+b(e.x-1,e.y)),v&&(0<e.x&&0<e.y&&(a||g(c,f,e.x,e.y-1,e)&&g(c,f,e.x-1,e.y,e))&&T(n,e,-1,-1,s*b(e.x-1,e.y-1)),e.x<c[0].length-1&&e.y<c.length-1&&(a||g(c,f,e.x,e.y+1,e)&&g(c,f,e.x+1,e.y,e))&&T(n,e,1,1,s*b(e.x+1,e.y+1)),e.x<c[0].length-1&&0<e.y&&(a||g(c,f,e.x,e.y-1,e)&&g(c,f,e.x+1,e.y,e))&&T(n,e,1,-1,s*b(e.x+1,e.y-1)),0<e.x&&e.y<c.length-1&&(a||g(c,f,e.x,e.y+1,e)&&g(c,f,e.x-1,e.y,e))&&T(n,e,-1,1,s*b(e.x-1,e.y+1)));else{var o=[];o.push({x:e.x,y:e.y});for(var r=e.parent;null!=r;)o.push({x:r.x,y:r.y}),r=r.parent;o.reverse(),n.callback(o),delete h[t],d.shift()}}else n.callback(null),delete h[t],d.shift();else d.shift()}};var T=function(t,n,e,o,r){e=n.x+e,o=n.y+o;void 0!==u[o]&&void 0!==u[o][e]||!g(c,f,e,o,n)||(void 0===(o=O(t,e,o,n,r)).list?(o.list=1,t.openList.push(o)):n.costSoFar+r<o.costSoFar&&(o.costSoFar=n.costSoFar+r,o.parent=n,t.openList.updateItem(o)))},g=function(t,n,e,o,r){var i=l[o]&&l[o][e];if(i){var s=x(r.x-e,r.y-o);if(!function(){for(var t=0;t<i.length;t++)if(i[t]===s)return!0;return!1}())return!1}for(var u=0;u<n.length;u++)if(t[o][e]===n[u])return!0;return!1},x=function(t,n){if(0===t&&-1===n)return P.TOP;if(1===t&&-1===n)return P.TOP_RIGHT;if(1===t&&0===n)return P.RIGHT;if(1===t&&1===n)return P.BOTTOM_RIGHT;if(0===t&&1===n)return P.BOTTOM;if(-1===t&&1===n)return P.BOTTOM_LEFT;if(-1===t&&0===n)return P.LEFT;if(-1===t&&-1===n)return P.TOP_LEFT;throw new Error("These differences are not valid: "+t+", "+n)},b=function(t,n){return r[n]&&r[n][t]||o[c[n][t]]},O=function(t,n,e,o,r){if(void 0!==t.nodeHash[e]){if(void 0!==t.nodeHash[e][n])return t.nodeHash[e][n]}else t.nodeHash[e]={};var i=m(n,e,t.endX,t.endY),r=null!==o?o.costSoFar+r:0,i=new _(o,n,e,r,i);return t.nodeHash[e][n]=i},m=function(t,n,e,o){var r,i;return v?(r=Math.abs(t-e))<(i=Math.abs(n-o))?s*r+i:s*i+r:(r=Math.abs(t-e))+(i=Math.abs(n-o))}},P.TOP="TOP",P.TOP_RIGHT="TOP_RIGHT",P.RIGHT="RIGHT",P.BOTTOM_RIGHT="BOTTOM_RIGHT",P.BOTTOM="BOTTOM",P.BOTTOM_LEFT="BOTTOM_LEFT",P.LEFT="LEFT",P.TOP_LEFT="TOP_LEFT"},function(t,n){t.exports=function(){this.pointsToAvoid={},this.startX,this.callback,this.startY,this.endX,this.endY,this.nodeHash={},this.openList}},function(t,n){t.exports=function(t,n,e,o,r){this.parent=t,this.x=n,this.y=e,this.costSoFar=o,this.simpleDistanceToTarget=r,this.bestGuessDistance=function(){return this.costSoFar+this.simpleDistanceToTarget}}},function(t,n,e){t.exports=e(4)},function(u,T,t){var g,x;(function(){var t,p,l,h,d,n,a,e,y,v,o,r,i,c,f;function s(t){this.cmp=null!=t?t:p,this.nodes=[]}l=Math.floor,v=Math.min,p=function(t,n){return t<n?-1:n<t?1:0},y=function(t,n,e,o,r){var i;if(null==e&&(e=0),null==r&&(r=p),e<0)throw new Error("lo must be non-negative");for(null==o&&(o=t.length);e<o;)r(n,t[i=l((e+o)/2)])<0?o=i:e=i+1;return[].splice.apply(t,[e,e-e].concat(n)),n},n=function(t,n,e){return null==e&&(e=p),t.push(n),c(t,0,t.length-1,e)},d=function(t,n){var e,o;return null==n&&(n=p),e=t.pop(),t.length?(o=t[0],t[0]=e,f(t,0,n)):o=e,o},e=function(t,n,e){var o;return null==e&&(e=p),o=t[0],t[0]=n,f(t,0,e),o},a=function(t,n,e){var o;return null==e&&(e=p),t.length&&e(t[0],n)<0&&(n=(o=[t[0],n])[0],t[0]=o[1],f(t,0,e)),n},h=function(e,t){var n,o,r,i,s,u;for(null==t&&(t=p),s=[],o=0,r=(i=function(){u=[];for(var t=0,n=l(e.length/2);0<=n?t<n:n<t;0<=n?t++:t--)u.push(t);return u}.apply(this).reverse()).length;o<r;o++)n=i[o],s.push(f(e,n,t));return s},i=function(t,n,e){if(null==e&&(e=p),-1!==(n=t.indexOf(n)))return c(t,0,n,e),f(t,n,e)},o=function(t,n,e){var o,r,i,s,u;if(null==e&&(e=p),!(r=t.slice(0,n)).length)return r;for(h(r,e),i=0,s=(u=t.slice(n)).length;i<s;i++)o=u[i],a(r,o,e);return r.sort(e).reverse()},r=function(t,n,e){var o,r,i,s,u,l,a,c,f;if(null==e&&(e=p),10*n<=t.length){if(!(i=t.slice(0,n).sort(e)).length)return i;for(r=i[i.length-1],s=0,l=(a=t.slice(n)).length;s<l;s++)e(o=a[s],r)<0&&(y(i,o,0,null,e),i.pop(),r=i[i.length-1]);return i}for(h(t,e),f=[],u=0,c=v(n,t.length);0<=c?u<c:c<u;0<=c?++u:--u)f.push(d(t,e));return f},c=function(t,n,e,o){var r,i,s;for(null==o&&(o=p),r=t[e];n<e&&o(r,i=t[s=e-1>>1])<0;)t[e]=i,e=s;return t[e]=r},f=function(t,n,e){var o,r,i,s,u;for(null==e&&(e=p),r=t.length,i=t[u=n],o=2*n+1;o<r;)(s=o+1)<r&&!(e(t[o],t[s])<0)&&(o=s),t[n]=t[o],o=2*(n=o)+1;return t[n]=i,c(t,u,n,e)},s.push=n,s.pop=d,s.replace=e,s.pushpop=a,s.heapify=h,s.updateItem=i,s.nlargest=o,s.nsmallest=r,s.prototype.push=function(t){return n(this.nodes,t,this.cmp)},s.prototype.pop=function(){return d(this.nodes,this.cmp)},s.prototype.peek=function(){return this.nodes[0]},s.prototype.contains=function(t){return-1!==this.nodes.indexOf(t)},s.prototype.replace=function(t){return e(this.nodes,t,this.cmp)},s.prototype.pushpop=function(t){return a(this.nodes,t,this.cmp)},s.prototype.heapify=function(){return h(this.nodes,this.cmp)},s.prototype.updateItem=function(t){return i(this.nodes,t,this.cmp)},s.prototype.clear=function(){return this.nodes=[]},s.prototype.empty=function(){return 0===this.nodes.length},s.prototype.size=function(){return this.nodes.length},s.prototype.clone=function(){var t=new s;return t.nodes=this.nodes.slice(0),t},s.prototype.toArray=function(){return this.nodes.slice(0)},s.prototype.insert=s.prototype.push,s.prototype.top=s.prototype.peek,s.prototype.front=s.prototype.peek,s.prototype.has=s.prototype.contains,s.prototype.copy=s.prototype.clone,t=s,g=[],void 0===(x="function"==typeof(x=function(){return t})?x.apply(T,g):x)||(u.exports=x)}).call(this)}]);
/* ===== embedded lib: GSAP core (menu/UI animation only) ===== */
/*!
 * GSAP 3.15.1
 * https://gsap.com
 * 
 * @license Copyright 2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license.
 * @author: Jack Doyle, jack@greensock.com
 */

!function(t,e){"object"==typeof exports&&"undefined"!=typeof module?e(exports):"function"==typeof define&&define.amd?define(["exports"],e):e(t||self)}(this,function(e){"use strict";function _inheritsLoose(t,e){t.prototype=Object.create(e.prototype),(t.prototype.constructor=t).__proto__=e}function _assertThisInitialized(t){if(void 0===t)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return t}function r(t){return"string"==typeof t}function s(t){return"function"==typeof t}function t(t){return"number"==typeof t}function u(t){return void 0===t}function v(t){return"object"==typeof t}function w(t){return!1!==t}function x(){return"undefined"!=typeof window}function y(t){return s(t)||r(t)}function R(t){return(i=bt(t,ht))&&Fe}function S(t,e){return console.warn("Invalid property",t,"set to",e,"Missing plugin? gsap.registerPlugin()")}function T(t,e){return!e&&console.warn(t)}function U(t,e){return t&&(ht[t]=e)&&i&&(i[t]=e)||ht}function V(){return 0}function ga(t){var e,r,i=t[0];if(v(i)||s(i)||(t=[t]),!(e=(i._gsap||{}).harness)){for(r=yt.length;r--&&!yt[r].targetTest(i););e=yt[r]}for(r=t.length;r--;)t[r]&&(t[r]._gsap||(t[r]._gsap=new qt(t[r],e)))||t.splice(r,1);return t}function ha(t){return t._gsap||ga(Pt(t))[0]._gsap}function ia(t,e,r){return(r=t[e])&&s(r)?t[e]():u(r)&&t.getAttribute&&t.getAttribute(e)||r}function ja(t,e){return(t=t.split(",")).forEach(e)||t}function ka(t){return Math.round(1e5*t)/1e5||0}function la(t){return Math.round(1e7*t)/1e7||0}function ma(t,e){var r=e.charAt(0),i=parseFloat(e.substr(2));return t=parseFloat(t),"+"===r?t+i:"-"===r?t-i:"*"===r?t*i:t/i}function na(t,e){for(var r=e.length,i=0;t.indexOf(e[i])<0&&++i<r;);return i<r}function oa(){var t,e,r=pt.length,i=pt.slice(0);for(_t={},t=pt.length=0;t<r;t++)(e=i[t])&&e._lazy&&(e.render(e._lazy[0],e._lazy[1],!0)._lazy=0)}function pa(t){return!!(t._initted||t._startAt||t.add)}function qa(t,e,r,i){pt.length&&!L&&oa(),t.render(e,r,i||!!(L&&e<0&&pa(t))),pt.length&&!L&&oa()}function ra(t){var e=parseFloat(t);return(e||0===e)&&(t+"").match(ot).length<2?e:r(t)?t.trim():t}function sa(t){return t}function ta(t,e){for(var r in e)r in t||(t[r]=e[r]);return t}function wa(t,e){for(var r in e)"__proto__"!==r&&"constructor"!==r&&"prototype"!==r&&(t[r]=v(e[r])?wa(t[r]||(t[r]={}),e[r]):e[r]);return t}function xa(t,e){var r,i={};for(r in t)r in e||(i[r]=t[r]);return i}function ya(t){var e=t.parent||I,r=t.keyframes?function _setKeyframeDefaults(i){return function(t,e){for(var r in e)r in t||"duration"===r&&i||"ease"===r||(t[r]=e[r])}}(K(t.keyframes)):ta;if(w(t.inherit))for(;e;)r(t,e.vars.defaults),e=e.parent||e._dp;return t}function Aa(t,e,r,i,n){void 0===r&&(r="_first"),void 0===i&&(i="_last");var a,s=t[i];if(n)for(a=e[n];s&&s[n]>a;)s=s._prev;return s?(e._next=s._next,s._next=e):(e._next=t[r],t[r]=e),e._next?e._next._prev=e:t[i]=e,e._prev=s,e.parent=e._dp=t,e}function Ba(t,e,r,i){void 0===r&&(r="_first"),void 0===i&&(i="_last");var n=e._prev,a=e._next;n?n._next=a:t[r]===e&&(t[r]=a),a?a._prev=n:t[i]===e&&(t[i]=n),e._next=e._prev=e.parent=null}function Ca(t,e){t.parent&&(!e||t.parent.autoRemoveChildren)&&t.parent.remove&&t.parent.remove(t),t._act=0}function Da(t,e){if(t&&(!e||e._end>t._dur||e._start<0))for(var r=t;r;)r._dirty=1,r=r.parent;return t}function Fa(t,e,r,i){return t._startAt&&(L?t._startAt.revert(ft):t.vars.immediateRender&&!t.vars.autoRevert||t._startAt.render(e,!0,i))}function Ha(t){return t._repeat?wt(t._tTime,t=t.duration()+t._rDelay)*t:0}function Ja(t,e){return(t-e._start)*e._ts+(0<=e._ts?0:e._dirty?e.totalDuration():e._tDur)}function Ka(t){return t._end=la(t._start+(t._tDur/Math.abs(t._ts||t._rts||X)||0))}function La(t,e){var r=t._dp;return r&&r.smoothChildTiming&&t._ts&&(t._start=la(r._time-(0<t._ts?e/t._ts:((t._dirty?t.totalDuration():t._tDur)-e)/-t._ts)),Ka(t),r._dirty||Da(r,t)),t}function Ma(t,e){var r;if((e._time||!e._dur&&e._initted||e._start<t._time&&(e._dur||!e.add))&&(r=Ja(t.rawTime(),e),(!e._dur||Mt(0,e.totalDuration(),r)-e._tTime>X)&&e.render(r,!0)),Da(t,e)._dp&&t._initted&&t._time>=t._dur&&t._ts){if(t._dur<t.duration())for(r=t;r._dp;)0<=r.rawTime()&&r.totalTime(r._tTime),r=r._dp;t._zTime=-X}}function Na(e,r,i,n){return r.parent&&Ca(r),r._start=la((t(i)?i:!i&&xt(r)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==I?Ot(e,i,r):e._time)+r._delay),r._end=la(r._start+(r.totalDuration()/Math.abs(r.timeScale())||0)),Aa(e,r,"_first","_last",e._sort?"_start":0),xt(r)||(e._recent=r),n||Ma(e,r),e._ts<0&&La(e,e._tTime),e}function Oa(t,e){return(ht.ScrollTrigger||S("scrollTrigger",e))&&ht.ScrollTrigger.create(e,t)}function Pa(t,e,r,i,n){return $t(t,e,n),t._initted?!r&&t._pt&&!L&&(t._dur&&!1!==t.vars.lazy||!t._dur&&t.vars.lazy)&&f!==Lt.frame?(pt.push(t),t._lazy=[n,i],1):void 0:1}function Ua(t,e,r,i){var n=t._repeat,a=la(e)||0,s=t._tTime/t._tDur;return s&&!i&&(t._time*=a/t._dur),t._dur=a,t._tDur=n?n<0?1e10:la(a*(n+1)+t._rDelay*n):a,0<s&&!i&&La(t,t._tTime=t._tDur*s),t.parent&&Ka(t),r||Da(t.parent,t),t}function Va(t){return t instanceof Gt?Da(t):Ua(t,t._dur)}function Ya(e,r,i){var n,a,s=t(r[1]),o=(s?2:1)+(e<2?0:1),u=r[o];if(s&&(u.duration=r[1]),u.parent=i,e){for(n=u,a=i;a&&!("immediateRender"in n);)n=a.vars.defaults||{},a=w(a.vars.inherit)&&a.parent;u.immediateRender=w(n.immediateRender),e<2?u.runBackwards=1:u.startAt=r[o-1]}return new te(r[0],u,r[1+o])}function Za(t,e){return t||0===t?e(t):e}function _a(t,e){return r(t)&&(e=ut.exec(t))?e[1]:""}function cb(t,e){return t&&v(t)&&"length"in t&&(!e&&!t.length||t.length-1 in t&&v(t[0]))&&!t.nodeType&&t!==h}function fb(r){return r=Pt(r)[0]||T("Invalid scope")||{},function(t){var e=r.current||r.nativeElement||r;return Pt(t,e.querySelectorAll?e:e===r?T("Invalid scope")||a.createElement("div"):r)}}function gb(t){return t.sort(function(){return.5-Math.random()})}function hb(t){if(s(t))return t;var p=v(t)?t:{each:t},_=jt(p.ease),m=p.from||0,g=parseFloat(p.base)||0,y={},e=0<m&&m<1,T=isNaN(m)||e,b=p.axis,w=m,x=m;return r(m)?w=x={center:.5,edges:.5,end:1}[m]||0:!e&&T&&(w=m[0],x=m[1]),function(t,e,r){var i,n,a,s,o,u,h,l,f,c=(r||p).length,d=y[c];if(!d){if(!(f="auto"===p.grid?0:(p.grid||[1,q])[1])){for(h=-q;h<(h=r[f++].getBoundingClientRect().left)&&f<c;);f<c&&f--}for(d=y[c]=[],i=T?Math.min(f,c)*w-.5:m%f,n=f===q?0:T?c*x/f-.5:m/f|0,l=q,u=h=0;u<c;u++)a=u%f-i,s=n-(u/f|0),d[u]=o=b?Math.abs("y"===b?s:a):H(a*a+s*s),h<o&&(h=o),o<l&&(l=o);"random"===m&&gb(d),d.max=h-l,d.min=l,d.v=c=(parseFloat(p.amount)||parseFloat(p.each)*(c<f?c-1:b?"y"===b?c/f:f:Math.max(f,c/f))||0)*("edges"===m?-1:1),d.b=c<0?g-c:g,d.u=_a(p.amount||p.each)||0,_=_&&c<0?Yt(_):_}return c=(d[t]-d.min)/d.max||0,la(d.b+(_?_(c):c)*d.v)+d.u}}function ib(i){var n=Math.pow(10,((i+"").split(".")[1]||"").length);return function(e){var r=la(Math.round(parseFloat(e)/i)*i*n);return(r-r%1)/n+(t(e)?0:_a(e))}}function jb(h,e){var l,f,r=K(h);return!r&&v(h)&&(l=r=h.radius||q,h.values?(h=Pt(h.values),(f=!t(h[0]))&&(l*=l)):h=ib(h.increment)),Za(e,r?s(h)?function(t){return f=h(t),Math.abs(f-t)<=l?f:t}:function(e){for(var r,i,n=parseFloat(f?e.x:e),a=parseFloat(f?e.y:0),s=q,o=0,u=h.length;u--;)(r=f?(r=h[u].x-n)*r+(i=h[u].y-a)*i:Math.abs(h[u]-n))<s&&(s=r,o=u);return o=!l||s<=l?h[o]:e,f||o===e||t(e)?o:o+_a(e)}:ib(h))}function kb(t,e,r,i){return Za(K(t)?!e:!0===r?!!(r=0):!i,function(){return K(t)?t[~~(Math.random()*t.length)]:(r=r||1e-5)&&(i=r<1?Math.pow(10,(r+"").length-2):1)&&Math.floor(Math.round((t-r/2+Math.random()*(e-t+.99*r))/r)*r*i)/i})}function ob(e,r,t){return Za(t,function(t){return e[~~r(t)]})}function rb(t){return t.replace(tt,function(t){var e=t.indexOf("[")+1,r=t.substring(e||7,e?t.indexOf("]"):t.length-1).split(et);return kb(e?r:+r[0],e?0:+r[1],+r[2]||1e-5)})}function ub(t,e,r){var i,n,a,s=t.labels,o=q;for(i in s)(n=s[i]-e)<0==!!r&&n&&o>(n=Math.abs(n))&&(a=i,o=n);return a}function wb(t){return Ca(t),t.scrollTrigger&&t.scrollTrigger.kill(!!L),t.progress()<1&&At(t,"onInterrupt"),t}function zb(t){if(t)if(t=!t.name&&t.default||t,x()||t.headless){var e=t.name,r=s(t),i=e&&!r&&t.init?function(){this._props=[]}:t,n={init:V,render:_e,add:Ht,kill:Te,modifier:ve,rawVars:0},a={targetTest:0,get:0,getSetter:ue,aliases:{},register:0};if(It(),t!==i){if(mt[e])return;ta(i,ta(xa(t,n),a)),bt(i.prototype,bt(n,xa(t,a))),mt[i.prop=e]=i,t.targetTest&&(yt.push(i),dt[e]=1),e=("css"===e?"CSS":e.charAt(0).toUpperCase()+e.substr(1))+"Plugin"}U(e,i),t.register&&t.register(Fe,i,we)}else Dt.push(t)}function Cb(t,e,r){return(6*(t+=t<0?1:1<t?-1:0)<1?e+(r-e)*t*6:t<.5?r:3*t<2?e+(r-e)*(2/3-t)*6:e)*zt+.5|0}function Db(e,r,i){var n,a,s,o,u,h,l,f,c,d,p=e?t(e)?[e>>16,e>>8&zt,e&zt]:0:Rt.black;if(!p){if(","===e.substr(-1)&&(e=e.substr(0,e.length-1)),Rt[e])p=Rt[e];else if("#"===e.charAt(0)){if(e.length<6&&(e="#"+(n=e.charAt(1))+n+(a=e.charAt(2))+a+(s=e.charAt(3))+s+(5===e.length?e.charAt(4)+e.charAt(4):"")),9===e.length)return[(p=parseInt(e.substr(1,6),16))>>16,p>>8&zt,p&zt,parseInt(e.substr(7),16)/255];p=[(e=parseInt(e.substr(1),16))>>16,e>>8&zt,e&zt]}else if("hsl"===e.substr(0,3))if(p=d=e.match(rt),r){if(~e.indexOf("="))return p=e.match(it),i&&p.length<4&&(p[3]=1),p}else o=+p[0]%360/360,u=p[1]/100,n=2*(h=p[2]/100)-(a=h<=.5?h*(u+1):h+u-h*u),3<p.length&&(p[3]*=1),p[0]=Cb(o+1/3,n,a),p[1]=Cb(o,n,a),p[2]=Cb(o-1/3,n,a);else p=e.match(rt)||Rt.transparent;p=p.map(Number)}return r&&!d&&(n=p[0]/zt,a=p[1]/zt,s=p[2]/zt,h=((l=Math.max(n,a,s))+(f=Math.min(n,a,s)))/2,l===f?o=u=0:(c=l-f,u=.5<h?c/(2-l-f):c/(l+f),o=l===n?(a-s)/c+(a<s?6:0):l===a?(s-n)/c+2:(n-a)/c+4,o*=60),p[0]=~~(o+.5),p[1]=~~(100*u+.5),p[2]=~~(100*h+.5)),i&&p.length<4&&(p[3]=1),p}function Eb(t){var r=[],i=[],n=-1;return t.split(Et).forEach(function(t){var e=t.match(nt)||[];r.push.apply(r,e),i.push(n+=e.length+1)}),r.c=i,r}function Fb(t,e,r){var i,n,a,s,o="",u=(t+o).match(Et),h=e?"hsla(":"rgba(",l=0;if(!u)return t;if(u=u.map(function(t){return(t=Db(t,e,1))&&h+(e?t[0]+","+t[1]+"%,"+t[2]+"%,"+t[3]:t.join(","))+")"}),r&&(a=Eb(t),(i=r.c).join(o)!==a.c.join(o)))for(s=(n=t.replace(Et,"1").split(nt)).length-1;l<s;l++)o+=n[l]+(~i.indexOf(l)?u.shift()||h+"0,0,0,0)":(a.length?a:u.length?u:r).shift());if(!n)for(s=(n=t.split(Et)).length-1;l<s;l++)o+=n[l]+u[l];return o+n[s]}function Ib(t){var e,r=t.join(" ");if(Et.lastIndex=0,Et.test(r))return e=Ft.test(r),t[1]=Fb(t[1],e),t[0]=Fb(t[0],e,Eb(t[1])),!0}function Rb(t){var e=(t+"").split("("),r=Bt[e[0]];return r&&1<e.length&&r.config?r.config.apply(null,~t.indexOf("{")?[function _parseObjectInString(t){for(var e,r,i,n={},a=t.substr(1,t.length-3).split(":"),s=a[0],o=1,u=a.length;o<u;o++)r=a[o],e=o!==u-1?r.lastIndexOf(","):r.length,i=r.substr(0,e),n[s]=isNaN(i)?i.replace(Ut,"").trim():+i,s=r.substr(e+1).trim();return n}(e[1])]:function _valueInParentheses(t){var e=t.indexOf("(")+1,r=t.indexOf(")"),i=t.indexOf("(",e);return t.substring(e,~i&&i<r?t.indexOf(")",r+1):r)}(t).split(",").map(ra)):Bt._CE&&Nt.test(t)?Bt._CE("",t):r}function Ub(t,e,r,i){void 0===r&&(r=function easeOut(t){return 1-e(1-t)}),void 0===i&&(i=function easeInOut(t){return t<.5?e(2*t)/2:1-e(2*(1-t))/2});var n,a={easeIn:e,easeOut:r,easeInOut:i};return ja(t,function(t){for(var e in Bt[t]=ht[t]=a,Bt[n=t.toLowerCase()]=r,a)Bt[n+("easeIn"===e?".in":"easeOut"===e?".out":".inOut")]=Bt[t+"."+e]=a[e]}),a}function Vb(e){return function(t){return t<.5?(1-e(1-2*t))/2:.5+e(2*(t-.5))/2}}function Wb(r,t,e){function Gm(t){return 1===t?1:i*Math.pow(2,-10*t)*Q((t-a)*n)+1}var i=1<=t?t:1,n=(e||(r?.3:.45))/(t<1?t:1),a=n/G*(Math.asin(1/i)||0),s="out"===r?Gm:"in"===r?function(t){return 1-Gm(1-t)}:Vb(Gm);return n=G/n,s.config=function(t,e){return Wb(r,t,e)},s}function Xb(e,r){function Om(t){return t?--t*t*((r+1)*t+r)+1:0}void 0===r&&(r=1.70158);var t="out"===e?Om:"in"===e?function(t){return 1-Om(1-t)}:Vb(Om);return t.config=function(t){return Xb(e,t)},t}var F,L,l,I,h,n,a,i,o,f,c,d,p,_,m,g,b,k,O,M,C,P,A,D,z,E,B,N,Y={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},j={duration:.5,overwrite:!1,delay:0},q=1e8,X=1/q,G=2*Math.PI,Z=G/4,W=0,H=Math.sqrt,$=Math.cos,Q=Math.sin,J="function"==typeof ArrayBuffer&&ArrayBuffer.isView||function(){},K=Array.isArray,tt=/random\([^)]+\)/g,et=/,\s*/g,rt=/(?:-?\.?\d|\.)+/gi,it=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,nt=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,at=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,st=/[+-]=-?[.\d]+/,ot=/[^,'"\[\]\s]+/gi,ut=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,ht={},lt={suppressEvents:!0,isStart:!0,kill:!1},ft={suppressEvents:!0,kill:!1},ct={suppressEvents:!0},dt={},pt=[],_t={},mt={},gt={},vt=30,yt=[],Tt="",bt=function _merge(t,e){for(var r in e)t[r]=e[r];return t},wt=function _animationCycle(t,e){var r=Math.floor(t=la(t/e));return t&&r===t?r-1:r},xt=function _isFromOrFromStart(t){var e=t.data;return"isFromStart"===e||"isStart"===e},kt={_start:0,endTime:V,totalDuration:V},Ot=function _parsePosition(t,e,i){var n,a,s,o=t.labels,u=t._recent||kt,h=t.duration()>=q?u.endTime(!1):t._dur;return r(e)&&(isNaN(e)||e in o)?(a=e.charAt(0),s="%"===e.substr(-1),n=e.indexOf("="),"<"===a||">"===a?(0<=n&&(e=e.replace(/=/,"")),("<"===a?u._start:u.endTime(0<=u._repeat))+(parseFloat(e.substr(1))||0)*(s?(n<0?u:i).totalDuration()/100:1)):n<0?(e in o||(o[e]=h),o[e]):(a=parseFloat(e.charAt(n-1)+e.substr(n+1)),s&&i&&(a=a/100*(K(i)?i[0]:i).totalDuration()),1<n?_parsePosition(t,e.substr(0,n-1),i)+a:h+a)):null==e?h:+e},Mt=function _clamp(t,e,r){return r<t?t:e<r?e:r},Ct=[].slice,Pt=function toArray(t,e,i){return l&&!e&&l.selector?l.selector(t):!r(t)||i||!n&&It()?K(t)?function _flatten(t,e,i){return void 0===i&&(i=[]),t.forEach(function(t){return r(t)&&!e||cb(t,1)?i.push.apply(i,Pt(t)):i.push(t)})||i}(t,i):cb(t)?Ct.call(t,0):t?[t]:[]:Ct.call((e||a).querySelectorAll(t),0)},St=function mapRange(e,t,r,i,n){var a=t-e,s=i-r;return Za(n,function(t){return r+((t-e)/a*s||0)})},At=function _callback(t,e,r){var i,n,a,s=t.vars,o=s[e],u=l,h=t._ctx;if(o)return i=s[e+"Params"],n=s.callbackScope||t,r&&pt.length&&oa(),h&&(l=h),a=i?o.apply(n,i):o.call(n),l=u,a},Dt=[],zt=255,Rt={aqua:[0,zt,zt],lime:[0,zt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,zt],navy:[0,0,128],white:[zt,zt,zt],olive:[128,128,0],yellow:[zt,zt,0],orange:[zt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[zt,0,0],pink:[zt,192,203],cyan:[0,zt,zt],transparent:[zt,zt,zt,0]},Et=function(){var t,e="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b";for(t in Rt)e+="|"+t+"\\b";return new RegExp(e+")","gi")}(),Ft=/hsl[a]?\(/,Lt=(O=Date.now,M=500,C=33,P=O(),A=P,z=D=1e3/240,g={time:0,frame:0,tick:function tick(){zl(!0)},deltaRatio:function deltaRatio(t){return b/(1e3/(t||60))},wake:function wake(){o&&(!n&&x()&&(h=n=window,a=h.document||{},ht.gsap=Fe,(h.gsapVersions||(h.gsapVersions=[])).push(Fe.version),R(i||h.GreenSockGlobals||!h.gsap&&h||{}),Dt.forEach(zb)),m="undefined"!=typeof requestAnimationFrame&&requestAnimationFrame,p&&g.sleep(),_=m||function(t){return setTimeout(t,z-1e3*g.time+1|0)},d=1,zl(2))},sleep:function sleep(){(m?cancelAnimationFrame:clearTimeout)(p),d=0,_=V},lagSmoothing:function lagSmoothing(t,e){M=t||1/0,C=Math.min(e||33,M)},fps:function fps(t){D=1e3/(t||240),z=1e3*g.time+D},add:function add(n,t,e){var a=t?function(t,e,r,i){n(t,e,r,i),g.remove(a)}:n;return g.remove(n),E[e?"unshift":"push"](a),It(),a},remove:function remove(t,e){~(e=E.indexOf(t))&&E.splice(e,1)&&e<=k&&k--},_listeners:E=[]}),It=function _wake(){return!d&&Lt.wake()},Bt={},Nt=/^[\d.\-M][\d.\-,\s]/,Ut=/["']/g,Yt=function _invertEase(e){return function(t){return 1-e(1-t)}},jt=function _parseEase(t,e){return t&&(s(t)?t:Bt[t]||Rb(t))||e};function zl(t){var e,r,i,n,a=O()-A,s=!0===t;if((M<a||a<0)&&(P+=a-C),(0<(e=(i=(A+=a)-P)-z)||s)&&(n=++g.frame,b=i-1e3*g.time,g.time=i/=1e3,z+=e+(D<=e?0:D-e),r=1),s||(p=_(zl)),r)for(k=0;k<E.length;k++)E[k](i,b,n,t)}function dn(t){return t<N?B*t*t:t<.7272727272727273?B*Math.pow(t-1.5/2.75,2)+.75:t<.9090909090909092?B*(t-=2.25/2.75)*t+.9375:B*Math.pow(t-2.625/2.75,2)+.984375}ja("Linear,Quad,Cubic,Quart,Quint,Strong",function(t,e){var r=e<5?e+1:e;Ub(t+",Power"+(r-1),e?function(t){return Math.pow(t,r)}:function(t){return t},function(t){return 1-Math.pow(1-t,r)},function(t){return t<.5?Math.pow(2*t,r)/2:1-Math.pow(2*(1-t),r)/2})}),Bt.Linear.easeNone=Bt.none=Bt.Linear.easeIn,Ub("Elastic",Wb("in"),Wb("out"),Wb()),B=7.5625,N=1/2.75,Ub("Bounce",function(t){return 1-dn(1-t)},dn),Ub("Expo",function(t){return Math.pow(2,10*(t-1))*t+t*t*t*t*t*t*(1-t)}),Ub("Circ",function(t){return-(H(1-t*t)-1)}),Ub("Sine",function(t){return 1===t?1:1-$(t*Z)}),Ub("Back",Xb("in"),Xb("out"),Xb()),Bt.SteppedEase=Bt.steps=ht.SteppedEase={config:function config(t,e){void 0===t&&(t=1);var r=1/t,i=t+(e?0:1),n=e?1:0;return function(t){return((i*Mt(0,.99999999,t)|0)+n)*r}}},j.ease=Bt["quad.out"],ja("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(t){return Tt+=t+","+t+"Params,"});var Vt,qt=function GSCache(t,e){this.id=W++,(t._gsap=this).target=t,this.harness=e,this.get=e?e.get:ia,this.set=e?e.getSetter:ue},Xt=((Vt=Animation.prototype).delay=function delay(t){return t||0===t?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+t-this._delay),this._delay=t,this):this._delay},Vt.duration=function duration(t){return arguments.length?this.totalDuration(0<this._repeat?t+(t+this._rDelay)*this._repeat:t):this.totalDuration()&&this._dur},Vt.totalDuration=function totalDuration(t){return arguments.length?(this._dirty=0,Ua(this,this._repeat<0?t:(t-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},Vt.totalTime=function totalTime(t,e){if(It(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(La(this,t),!r._dp||r.parent||Ma(r,this);r&&r.parent;)r.parent._time!==r._start+(0<=r._ts?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(0<this._ts&&t<this._tDur||this._ts<0&&0<t||!this._tDur&&!t)&&Na(this._dp,this,this._start-this._delay)}return(this._tTime!==t||!this._dur&&!e||this._initted&&Math.abs(this._zTime)===X||!this._initted&&this._dur&&t||!t&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=t),qa(this,t,e)),this},Vt.time=function time(t,e){return arguments.length?this.totalTime(Math.min(this.totalDuration(),t+Ha(this))%(this._dur+this._rDelay)||(t?this._dur:0),e):this._time},Vt.totalProgress=function totalProgress(t,e){return arguments.length?this.totalTime(this.totalDuration()*t,e):this.totalDuration()?Math.min(1,this._tTime/this._tDur):0<=this.rawTime()&&this._initted?1:0},Vt.progress=function progress(t,e){return arguments.length?this.totalTime(this.duration()*(!this._yoyo||1&this.iteration()?t:1-t)+Ha(this),e):this.duration()?Math.min(1,this._time/this._dur):0<this.rawTime()?1:0},Vt.iteration=function iteration(t,e){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(t-1)*r,e):this._repeat?wt(this._tTime,r)+1:1},Vt.timeScale=function timeScale(t,e){if(!arguments.length)return this._rts===-X?0:this._rts;if(this._rts===t)return this;var r=this.parent&&this._ts?Ja(this.parent._time,this):this._tTime,i=this._rts<0;this._rts=+t||0,this._ts=this._ps||t===-X?0:this._rts;var n=this.totalDuration();return(i!=this._rts<0||0<r&&r<n)&&this.totalTime(Mt(-Math.abs(this._delay),n,r),!1!==e),Ka(this),function _recacheAncestors(t){for(var e=t.parent;e&&e.parent;)e._dirty=1,e.totalDuration(),e=e.parent;return t}(this)},Vt.paused=function paused(t){if(!arguments.length)return this._ps;if(this._ps!==t)if(this._ps=t)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{It(),this._ts=this._rts;var e,r=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,i=1===this.progress()&&Math.abs(this._zTime)!==X;if(i)for(this._tTime-=X,e=this._first;e;){if(!e._dur&&e._zTime<0&&e._ts&&e._start<=r+X){i=!1;break}e=e._next}this.totalTime(r,i)}return this},Vt.startTime=function startTime(t){if(arguments.length){this._start=la(t);var e=this.parent||this._dp;return!e||!e._sort&&this.parent||Na(e,this,this._start-this._delay),this}return this._start},Vt.endTime=function endTime(t){return this._start+(w(t)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},Vt.rawTime=function rawTime(t){var e=this.parent||this._dp;return e?t&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Ja(e.rawTime(t),this):this._tTime:this._tTime},Vt.revert=function revert(t){void 0===t&&(t=ct);var e=L;return L=t,pa(this)&&(this.timeline&&this.timeline.revert(t),this.totalTime(-.01,t.suppressEvents)),"nested"!==this.data&&!1!==t.kill&&this.kill(),L=e,this},Vt.globalTime=function globalTime(t){for(var e=this,r=arguments.length?t:e.rawTime();e;)r=e._start+r/(Math.abs(e._ts)||1),e=e._dp;return!this.parent&&this._sat?this._sat.globalTime(t):r},Vt.repeat=function repeat(t){return arguments.length?(this._repeat=t===1/0?-2:t,Va(this)):-2===this._repeat?1/0:this._repeat},Vt.repeatDelay=function repeatDelay(t){if(arguments.length){var e=this._time;return this._rDelay=t,Va(this),e?this.time(e):this}return this._rDelay},Vt.yoyo=function yoyo(t){return arguments.length?(this._yoyo=t,this):this._yoyo},Vt.seek=function seek(t,e){return this.totalTime(Ot(this,t),w(e))},Vt.restart=function restart(t,e){return this.play().totalTime(t?-this._delay:0,w(e)),this._dur||(this._zTime=-X),this},Vt.play=function play(t,e){return null!=t&&this.seek(t,e),this.reversed(!1).paused(!1)},Vt.reverse=function reverse(t,e){return null!=t&&this.seek(t||this.totalDuration(),e),this.reversed(!0).paused(!1)},Vt.pause=function pause(t,e){return null!=t&&this.seek(t,e),this.paused(!0)},Vt.resume=function resume(){return this.paused(!1)},Vt.reversed=function reversed(t){return arguments.length?(!!t!==this.reversed()&&this.timeScale(-this._rts||(t?-X:0)),this):this._rts<0},Vt.invalidate=function invalidate(){return this._initted=this._act=0,this._zTime=-X,this},Vt.isActive=function isActive(){var t,e=this.parent||this._dp,r=this._start;return!(e&&!(this._ts&&this._initted&&e.isActive()&&(t=e.rawTime(!0))>=r&&t<this.endTime(!0)-X))},Vt.eventCallback=function eventCallback(t,e,r){var i=this.vars;return 1<arguments.length?(e?(i[t]=e,r&&(i[t+"Params"]=r),"onUpdate"===t&&(this._onUpdate=e)):delete i[t],this):i[t]},Vt.then=function then(t){var i=this,n=i._prom;return new Promise(function(e){function Fo(){var t=i.then;i.then=null,n&&n(),s(r)&&(r=r(i))&&(r.then||r===i)&&(i.then=t),e(r),i.then=t}var r=s(t)?t:sa;i._initted&&1===i.totalProgress()&&0<=i._ts||!i._tTime&&i._ts<0?Fo():i._prom=Fo})},Vt.kill=function kill(){wb(this)},Animation);function Animation(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Ua(this,+t.duration,1,1),this.data=t.data,l&&(this._ctx=l).data.push(this),d||Lt.wake()}ta(Xt.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-X,_prom:0,_ps:!1,_rts:1});var Gt=function(i){function Timeline(t,e){var r;return void 0===t&&(t={}),(r=i.call(this,t)||this).labels={},r.smoothChildTiming=!!t.smoothChildTiming,r.autoRemoveChildren=!!t.autoRemoveChildren,r._sort=w(t.sortChildren),I&&Na(t.parent||I,_assertThisInitialized(r),e),t.reversed&&r.reverse(),t.paused&&r.paused(!0),t.scrollTrigger&&Oa(_assertThisInitialized(r),t.scrollTrigger),r}_inheritsLoose(Timeline,i);var e=Timeline.prototype;return e.to=function to(t,e,r){return Ya(0,arguments,this),this},e.from=function from(t,e,r){return Ya(1,arguments,this),this},e.fromTo=function fromTo(t,e,r,i){return Ya(2,arguments,this),this},e.set=function set(t,e,r){return e.duration=0,e.parent=this,ya(e).repeatDelay||(e.repeat=0),e.immediateRender=!!e.immediateRender,new te(t,e,Ot(this,r),1),this},e.call=function call(t,e,r){return Na(this,te.delayedCall(0,t,e),r)},e.staggerTo=function staggerTo(t,e,r,i,n,a,s){return r.duration=e,r.stagger=r.stagger||i,r.onComplete=a,r.onCompleteParams=s,r.parent=this,new te(t,r,Ot(this,n)),this},e.staggerFrom=function staggerFrom(t,e,r,i,n,a,s){return r.runBackwards=1,ya(r).immediateRender=w(r.immediateRender),this.staggerTo(t,e,r,i,n,a,s)},e.staggerFromTo=function staggerFromTo(t,e,r,i,n,a,s,o){return i.startAt=r,ya(i).immediateRender=w(i.immediateRender),this.staggerTo(t,e,i,n,a,s,o)},e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f,c,d,p,_=this._time,m=this._dirty?this.totalDuration():this._tDur,g=this._dur,v=t<=0?0:la(t),y=this._zTime<0!=t<0&&(this._initted||!g);if(this!==I&&m<v&&0<=t&&(v=m),v!==this._tTime||r||y){if(_!==this._time&&g&&(v+=this._time-_,t+=this._time-_),i=v,f=this._start,u=!(l=this._ts),y&&(g||(_=this._zTime),!t&&e||(this._zTime=t)),this._repeat){if(d=this._yoyo,o=g+this._rDelay,this._repeat<-1&&t<0)return this.totalTime(100*o+t,e,r);if(i=la(v%o),v===m?(s=this._repeat,i=g):((s=~~(c=la(v/o)))&&s===c&&(i=g,s--),g<i&&(i=g)),c=wt(this._tTime,o),!_&&this._tTime&&c!==s&&this._tTime-c*o-this._dur<=0&&(c=s),d&&1&s&&(i=g-i,p=1),s!==c&&!this._lock){var T=d&&1&c,b=T===(d&&1&s);if(s<c&&(T=!T),_=T?0:v%g?g:v,this._lock=1,this.render(_||(p?0:la(s*o)),e,!g)._lock=0,this._tTime=v,!e&&this.parent&&At(this,"onRepeat"),this.vars.repeatRefresh&&!p&&(this.invalidate()._lock=1,c=s),_&&_!==this._time||u!=!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(g=this._dur,m=this._tDur,b&&(this._lock=2,_=T?g:-1e-4,this.render(_,!0),this.vars.repeatRefresh&&!p&&this.invalidate()),this._lock=0,!this._ts&&!u)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(h=function _findNextPauseTween(t,e,r){var i;if(e<r)for(i=t._first;i&&i._start<=r;){if("isPause"===i.data&&i._start>e)return i;i=i._next}else for(i=t._last;i&&i._start>=r;){if("isPause"===i.data&&i._start<e)return i;i=i._prev}}(this,la(_),la(i)))&&(v-=i-(i=h._start)),this._tTime=v,this._time=i,this._act=!!l,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=t,_=0),!_&&v&&g&&!e&&!c&&(At(this,"onStart"),this._tTime!==v))return this;if(_<=i&&0<=t)for(n=this._first;n;){if(a=n._next,(n._act||i>=n._start)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(i-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(i-n._start)*n._ts,e,r),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=-X);break}}n=a}else{n=this._last;for(var w=t<0?t:i;n;){if(a=n._prev,(n._act||w<=n._end)&&n._ts&&h!==n){if(n.parent!==this)return this.render(t,e,r);if(n.render(0<n._ts?(w-n._start)*n._ts:(n._dirty?n.totalDuration():n._tDur)+(w-n._start)*n._ts,e,r||L&&pa(n)),i!==this._time||!this._ts&&!u){h=0,a&&(v+=this._zTime=w?-X:X);break}}n=a}}if(h&&!e&&(this.pause(),h.render(_<=i?0:-X)._zTime=_<=i?1:-1,this._ts))return this._start=f,Ka(this),this.render(t,e,r);this._onUpdate&&!e&&At(this,"onUpdate",!0),(v===m&&this._tTime>=this.totalDuration()||!v&&_)&&(f!==this._start&&Math.abs(l)===Math.abs(this._ts)||this._lock||(!t&&g||!(v===m&&0<this._ts||!v&&this._ts<0)||Ca(this,1),e||t<0&&!_||!v&&!_&&m||(At(this,v===m&&0<=t?"onComplete":"onReverseComplete",!0),!this._prom||v<m&&0<this.timeScale()||this._prom())))}return this},e.add=function add(e,i){var n=this;if(t(i)||(i=Ot(this,i,e)),!(e instanceof Xt)){if(K(e))return e.forEach(function(t){return n.add(t,i)}),this;if(r(e))return this.addLabel(e,i);if(!s(e))return this;e=te.delayedCall(0,e)}return this!==e?Na(this,e,i):this},e.getChildren=function getChildren(t,e,r,i){void 0===t&&(t=!0),void 0===e&&(e=!0),void 0===r&&(r=!0),void 0===i&&(i=-q);for(var n=[],a=this._first;a;)a._start>=i&&(a instanceof te?e&&n.push(a):(r&&n.push(a),t&&n.push.apply(n,a.getChildren(!0,e,r)))),a=a._next;return n},e.getById=function getById(t){for(var e=this.getChildren(1,1,1),r=e.length;r--;)if(e[r].vars.id===t)return e[r]},e.remove=function remove(t){return r(t)?this.removeLabel(t):s(t)?this.killTweensOf(t):(t.parent===this&&Ba(this,t),t===this._recent&&(this._recent=this._last),Da(this))},e.totalTime=function totalTime(t,e){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=la(Lt.time-(0<this._ts?t/this._ts:(this.totalDuration()-t)/-this._ts))),i.prototype.totalTime.call(this,t,e),this._forcing=0,this):this._tTime},e.addLabel=function addLabel(t,e){return this.labels[t]=Ot(this,e),this},e.removeLabel=function removeLabel(t){return delete this.labels[t],this},e.addPause=function addPause(t,e,r){var i=te.delayedCall(0,e||V,r);return i.data="isPause",this._hasPause=1,Na(this,i,Ot(this,t))},e.removePause=function removePause(t){var e=this._first;for(t=Ot(this,t);e;)e._start===t&&"isPause"===e.data&&Ca(e),e=e._next},e.killTweensOf=function killTweensOf(t,e,r){for(var i=this.getTweensOf(t,r),n=i.length;n--;)Zt!==i[n]&&i[n].kill(t,e);return this},e.getTweensOf=function getTweensOf(e,r){for(var i,n=[],a=Pt(e),s=this._first,o=t(r);s;)s instanceof te?na(s._targets,a)&&(o?(!Zt||s._initted&&s._ts)&&s.globalTime(0)<=r&&s.globalTime(s.totalDuration())>r:!r||s.isActive())&&n.push(s):(i=s.getTweensOf(a,r)).length&&n.push.apply(n,i),s=s._next;return n},e.tweenTo=function tweenTo(t,e){e=e||{};var r,i=this,n=Ot(i,t),a=e.startAt,s=e.onStart,o=e.onStartParams,u=e.immediateRender,h=te.to(i,ta({ease:e.ease||"none",lazy:!1,immediateRender:!1,time:n,overwrite:"auto",duration:e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale())||X,onStart:function onStart(){if(i.pause(),!r){var t=e.duration||Math.abs((n-(a&&"time"in a?a.time:i._time))/i.timeScale());h._dur!==t&&Ua(h,t,0,1).render(h._time,!0,!0),r=1}s&&s.apply(h,o||[])}},e));return u?h.render(0):h},e.tweenFromTo=function tweenFromTo(t,e,r){return this.tweenTo(e,ta({startAt:{time:Ot(this,t)}},r))},e.recent=function recent(){return this._recent},e.nextLabel=function nextLabel(t){return void 0===t&&(t=this._time),ub(this,Ot(this,t))},e.previousLabel=function previousLabel(t){return void 0===t&&(t=this._time),ub(this,Ot(this,t),1)},e.currentLabel=function currentLabel(t){return arguments.length?this.seek(t,!0):this.previousLabel(this._time+X)},e.shiftChildren=function shiftChildren(t,e,r){void 0===r&&(r=0);var i,n=this._first,a=this.labels;for(t=la(t);n;)n._start>=r&&(n._start+=t,n._end+=t),n=n._next;if(e)for(i in a)a[i]>=r&&(a[i]+=t);return Da(this)},e.invalidate=function invalidate(t){var e=this._first;for(this._lock=0;e;)e.invalidate(t),e=e._next;return i.prototype.invalidate.call(this,t)},e.clear=function clear(t){void 0===t&&(t=!0);for(var e,r=this._first;r;)e=r._next,this.remove(r),r=e;return this._dp&&(this._time=this._tTime=this._pTime=0),t&&(this.labels={}),Da(this)},e.totalDuration=function totalDuration(t){var e,r,i,n=0,a=this,s=a._last,o=q;if(arguments.length)return a.timeScale((a._repeat<0?a.duration():a.totalDuration())/(a.reversed()?-t:t));if(a._dirty){for(i=a.parent;s;)e=s._prev,s._dirty&&s.totalDuration(),o<(r=s._start)&&a._sort&&s._ts&&!a._lock?(a._lock=1,Na(a,s,r-s._delay,1)._lock=0):o=r,r<0&&s._ts&&(n-=r,(!i&&!a._dp||i&&i.smoothChildTiming)&&(a._start+=la(r/a._ts),a._time-=r,a._tTime-=r),a.shiftChildren(-r,!1,-Infinity),o=0),s._end>n&&s._ts&&(n=s._end),s=e;Ua(a,a===I&&a._time>n?a._time:n,1,1),a._dirty=0}return a._tDur},Timeline.updateRoot=function updateRoot(t){if(I._ts&&(qa(I,Ja(t,I)),f=Lt.frame),Lt.frame>=vt){vt+=Y.autoSleep||120;var e=I._first;if((!e||!e._ts)&&Y.autoSleep&&Lt._listeners.length<2){for(;e&&!e._ts;)e=e._next;e||Lt.sleep()}}},Timeline}(Xt);ta(Gt.prototype,{_lock:0,_hasPause:0,_forcing:0});function cc(t,e,i,n,a,o){var u,h,l,f;if(mt[t]&&!1!==(u=new mt[t]).init(a,u.rawVars?e[t]:function _processVars(t,e,i,n,a){if(s(t)&&(t=Qt(t,a,e,i,n)),!v(t)||t.style&&t.nodeType||K(t)||J(t))return r(t)?Qt(t,a,e,i,n):t;var o,u={};for(o in t)u[o]=Qt(t[o],a,e,i,n);return u}(e[t],n,a,o,i),i,n,o)&&(i._pt=h=new we(i._pt,a,t,0,1,u.render,u,0,u.priority),i!==c))for(l=i._ptLookup[i._targets.indexOf(a)],f=u._props.length;f--;)l[u._props[f]]=h;return u}function ic(t,r,e,i){var n,a,s=r.ease||i||"power1.inOut";if(K(r))a=e[t]||(e[t]=[]),r.forEach(function(t,e){return a.push({t:e/(r.length-1)*100,v:t,e:s})});else for(n in r)a=e[n]||(e[n]=[]),"ease"===n||a.push({t:parseFloat(t),v:r[n],e:s})}var Zt,Wt,Ht=function _addPropTween(t,e,i,n,a,o,u,h,l,f){s(n)&&(n=n(a||0,t,o));var c,d=t[e],p="get"!==i?i:s(d)?l?t[e.indexOf("set")||!s(t["get"+e.substr(3)])?e:"get"+e.substr(3)](l):t[e]():d,_=s(d)?l?se:ae:ie;if(r(n)&&(~n.indexOf("random(")&&(n=rb(n)),"="===n.charAt(1)&&(!(c=ma(p,n)+(_a(p)||0))&&0!==c||(n=c))),!f||p!==n||Wt)return isNaN(p*n)||""===n?(d||e in t||S(e,n),function _addComplexStringPropTween(t,e,r,i,n,a,s){var o,u,h,l,f,c,d,p,_=new we(this._pt,t,e,0,1,pe,null,n),m=0,g=0;for(_.b=r,_.e=i,r+="",(d=~(i+="").indexOf("random("))&&(i=rb(i)),a&&(a(p=[r,i],t,e),r=p[0],i=p[1]),u=r.match(at)||[];o=at.exec(i);)l=o[0],f=i.substring(m,o.index),h?h=(h+1)%5:"rgba("===f.substr(-5)&&(h=1),l!==u[g++]&&(c=parseFloat(u[g-1])||0,_._pt={_next:_._pt,p:f||1===g?f:",",s:c,c:"="===l.charAt(1)?ma(c,l)-c:parseFloat(l)-c,m:h&&h<4?Math.round:0},m=at.lastIndex);return _.c=m<i.length?i.substring(m,i.length):"",_.fp=s,(st.test(i)||d)&&(_.e=0),this._pt=_}.call(this,t,e,p,n,_,h||Y.stringFilter,l)):(c=new we(this._pt,t,e,+p||0,n-(p||0),"boolean"==typeof d?de:fe,0,_),l&&(c.fp=l),u&&c.modifier(u,this,t),this._pt=c)},$t=function _initTween(t,e,r){var i,n,a,s,o,u,h,l,f,c,d,p,_,m=t.vars,g=m.ease,v=m.startAt,y=m.immediateRender,T=m.lazy,b=m.onUpdate,x=m.runBackwards,k=m.yoyoEase,O=m.keyframes,M=m.autoRevert,C=t._dur,P=t._startAt,S=t._targets,A=t.parent,D=A&&"nested"===A.data?A.vars.targets:S,z="auto"===t._overwrite&&!F,R=t.timeline,E=m.easeReverse||k;if(!R||O&&g||(g="none"),t._ease=jt(g,j.ease),t._rEase=E&&(jt(E)||t._ease),t._from=!R&&!!m.runBackwards,t._from&&(t.ratio=1),!R||O&&!m.stagger){if(p=(l=S[0]?ha(S[0]).harness:0)&&m[l.prop],i=xa(m,dt),P&&(P._zTime<0&&P.progress(1),e<0&&x&&y&&!M?P.render(-1,!0):P.revert(x&&C?ft:lt),P._lazy=0),v){if(Ca(t._startAt=te.set(S,ta({data:"isStart",overwrite:!1,parent:A,immediateRender:!0,lazy:!P&&w(T),startAt:null,delay:0,onUpdate:b&&function(){return At(t,"onUpdate")},stagger:0},v))),t._startAt._dp=0,t._startAt._sat=t,e<0&&(L||!y&&!M)&&t._startAt.revert(ft),y&&C&&e<=0&&r<=0)return void(e&&(t._zTime=e))}else if(x&&C&&!P)if(e&&(y=!1),a=ta({overwrite:!1,data:"isFromStart",lazy:y&&!P&&w(T),immediateRender:y,stagger:0,parent:A},i),p&&(a[l.prop]=p),Ca(t._startAt=te.set(S,a)),t._startAt._dp=0,t._startAt._sat=t,e<0&&(L?t._startAt.revert(ft):t._startAt.render(-1,!0)),t._zTime=e,y){if(!e)return}else _initTween(t._startAt,X,X);for(t._pt=t._ptCache=0,T=C&&w(T)||T&&!C,n=0;n<S.length;n++){if(h=(o=S[n])._gsap||ga(S)[n]._gsap,t._ptLookup[n]=c={},_t[h.id]&&pt.length&&oa(),d=D===S?n:D.indexOf(o),l&&!1!==(f=new l).init(o,p||i,t,d,D)&&(t._pt=s=new we(t._pt,o,f.name,0,1,f.render,f,0,f.priority),f._props.forEach(function(t){c[t]=s}),f.priority&&(u=1)),!l||p)for(a in i)mt[a]&&(f=cc(a,i,t,d,o,D))?f.priority&&(u=1):c[a]=s=Ht.call(t,o,a,"get",i[a],d,D,0,m.stringFilter);t._op&&t._op[n]&&t.kill(o,t._op[n]),z&&t._pt&&(Zt=t,I.killTweensOf(o,c,t.globalTime(e)),_=!t.parent,Zt=0),t._pt&&T&&(_t[h.id]=1)}u&&be(t),t._onInit&&t._onInit(t)}t._onUpdate=b,t._initted=(!t._op||t._pt)&&!_,O&&e<=0&&R.render(q,!0,!0)},Qt=function _parseFuncOrString(t,e,i,n,a){return s(t)?t.call(e,i,n,a):r(t)&&~t.indexOf("random(")?rb(t):t},Jt=Tt+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Kt={};ja(Jt+",id,stagger,delay,duration,paused,scrollTrigger",function(t){return Kt[t]=1}),Jt=Jt.split(",");var te=function(E){function Tween(e,r,i,n){var a;"number"==typeof r&&(i.duration=r,r=i,i=null);var s,o,u,h,l,f,c,d,p=(a=E.call(this,n?r:ya(r))||this).vars,_=p.duration,m=p.delay,g=p.immediateRender,b=p.stagger,x=p.overwrite,k=p.keyframes,O=p.defaults,M=p.scrollTrigger,C=r.parent||I,P=(K(e)||J(e)?t(e[0]):"length"in r)?[e]:Pt(e);if(a._targets=P.length?ga(P):T("GSAP target "+e+" not found. https://gsap.com",!Y.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=x,k||b||y(_)||y(m)){var S=(r=a.vars).easeReverse||r.yoyoEase;if((s=a.timeline=new Gt({data:"nested",defaults:O||{},targets:C&&"nested"===C.data?C.vars.targets:P})).kill(),s.parent=s._dp=_assertThisInitialized(a),s._start=0,b||y(_)||y(m)){if(h=P.length,c=b&&hb(b),v(b))for(l in b)~Jt.indexOf(l)&&((d=d||{})[l]=b[l]);for(o=0;o<h;o++)(u=xa(r,Kt)).stagger=0,S&&(u.easeReverse=S),d&&bt(u,d),f=P[o],u.duration=+Qt(_,_assertThisInitialized(a),o,f,P),u.delay=(+Qt(m,_assertThisInitialized(a),o,f,P)||0)-a._delay,!b&&1===h&&u.delay&&(a._delay=m=u.delay,a._start+=m,u.delay=0),s.to(f,u,c?c(o,f,P):0),s._ease=Bt.none;s.duration()?_=m=0:a.timeline=0}else if(k){ya(ta(s.vars.defaults,{ease:"none"})),s._ease=jt(k.ease||r.ease||"none");var A,D,z,R=0;if(K(k))k.forEach(function(t){return s.to(P,t,">")}),s.duration();else{for(l in u={},k)"ease"===l||"easeEach"===l||ic(l,k[l],u,k.easeEach);for(l in u)for(A=u[l].sort(function(t,e){return t.t-e.t}),o=R=0;o<A.length;o++)(z={ease:(D=A[o]).e,duration:(D.t-(o?A[o-1].t:0))/100*_})[l]=D.v,s.to(P,z,R),R+=z.duration;s.duration()<_&&s.to({},{duration:_-s.duration()})}}_||a.duration(_=s.duration())}else a.timeline=0;return!0!==x||F||(Zt=_assertThisInitialized(a),I.killTweensOf(P),Zt=0),Na(C,_assertThisInitialized(a),i),r.reversed&&a.reverse(),r.paused&&a.paused(!0),(g||!_&&!k&&a._start===la(C._time)&&w(g)&&function _hasNoPausedAncestors(t){return!t||t._ts&&_hasNoPausedAncestors(t.parent)}(_assertThisInitialized(a))&&"nested"!==C.data)&&(a._tTime=-X,a.render(Math.max(0,-m)||0)),M&&Oa(_assertThisInitialized(a),M),a}_inheritsLoose(Tween,E);var e=Tween.prototype;return e.render=function render(t,e,r){var i,n,a,s,o,u,h,l,f=this._time,c=this._tDur,d=this._dur,p=t<0,_=c-X<t&&!p?c:t<X?0:t;if(d){if(_!==this._tTime||!t||r||!this._initted&&this._tTime||this._startAt&&this._zTime<0!=p||this._lazy){if(i=_,l=this.timeline,this._repeat){if(s=d+this._rDelay,this._repeat<-1&&p)return this.totalTime(100*s+t,e,r);if(i=la(_%s),_===c?(a=this._repeat,i=d):(a=~~(o=la(_/s)))&&a===o?(i=d,a--):d<i&&(i=d),(u=this._yoyo&&1&a)&&(i=d-i),o=wt(this._tTime,s),i===f&&!r&&this._initted&&a===o)return this._tTime=_,this;a!==o&&this.vars.repeatRefresh&&!u&&!this._lock&&i!==s&&this._initted&&(this._lock=r=1,this.render(la(s*a),!0).invalidate()._lock=0)}if(!this._initted){if(Pa(this,p?t:i,r,e,_))return this._tTime=0,this;if(!(f===this._time||r&&this.vars.repeatRefresh&&a!==o))return this;if(d!==this._dur)return this.render(t,e,r)}if(this._rEase){var m=i<f;if(m!==this._inv){var g=m?f:d-f;this._inv=m,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=f,this._invRecip=g?(m?-1:1)/g:0,this._invScale=m?-this.ratio:1-this.ratio,this._invEase=m?this._rEase:this._ease}this.ratio=h=this._invRatio+this._invScale*this._invEase((i-this._invTime)*this._invRecip)}else this.ratio=h=this._ease(i/d);if(this._from&&(this.ratio=h=1-h),this._tTime=_,this._time=i,!this._act&&this._ts&&(this._act=1,this._lazy=0),!f&&_&&!e&&!o&&(At(this,"onStart"),this._tTime!==_))return this;for(n=this._pt;n;)n.r(h,n.d),n=n._next;l&&l.render(t<0?t:l._dur*l._ease(i/this._dur),e,r)||this._startAt&&(this._zTime=t),this._onUpdate&&!e&&(p&&Fa(this,t,0,r),At(this,"onUpdate")),this._repeat&&a!==o&&this.vars.onRepeat&&!e&&this.parent&&At(this,"onRepeat"),_!==this._tDur&&_||this._tTime!==_||(p&&!this._onUpdate&&Fa(this,t,0,!0),!t&&d||!(_===this._tDur&&0<this._ts||!_&&this._ts<0)||Ca(this,1),e||p&&!f||!(_||f||u)||(At(this,_===c?"onComplete":"onReverseComplete",!0),!this._prom||_<c&&0<this.timeScale()||this._prom()))}}else!function _renderZeroDurationTween(t,e,r,i){var n,a,s,o=t.ratio,u=e<0||!e&&(!t._start&&function _parentPlayheadIsBeforeStart(t){var e=t.parent;return e&&e._ts&&e._initted&&!e._lock&&(e.rawTime()<0||_parentPlayheadIsBeforeStart(e))}(t)&&(t._initted||!xt(t))||(t._ts<0||t._dp._ts<0)&&!xt(t))?0:1,h=t._rDelay,l=0;if(h&&t._repeat&&(l=Mt(0,t._tDur,e),a=wt(l,h),t._yoyo&&1&a&&(u=1-u),a!==wt(t._tTime,h)&&(o=1-u,t.vars.repeatRefresh&&t._initted&&t.invalidate())),u!==o||L||i||t._zTime===X||!e&&t._zTime){if(!t._initted&&Pa(t,e,i,r,l))return;for(s=t._zTime,t._zTime=e||(r?X:0),r=r||e&&!s,t.ratio=u,t._from&&(u=1-u),t._time=0,t._tTime=l,n=t._pt;n;)n.r(u,n.d),n=n._next;e<0&&Fa(t,e,0,!0),t._onUpdate&&!r&&At(t,"onUpdate"),l&&t._repeat&&!r&&t.parent&&At(t,"onRepeat"),(e>=t._tDur||e<0)&&t.ratio===u&&(u&&Ca(t,1),r||L||(At(t,u?"onComplete":"onReverseComplete",!0),t._prom&&t._prom()))}else t._zTime||(t._zTime=e)}(this,t,e,r);return this},e.targets=function targets(){return this._targets},e.invalidate=function invalidate(t){return t&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(t),E.prototype.invalidate.call(this,t)},e.resetTo=function resetTo(t,e,r,i,n){d||Lt.wake(),this._ts||this.play();var a,s=Math.min(this._dur,(this._dp._time-this._start)*this._ts);return this._initted||$t(this,s),a=this._ease(s/this._dur),function _updatePropTweens(t,e,r,i,n,a,s,o){var u,h,l,f,c=(t._pt&&t._ptCache||(t._ptCache={}))[e];if(!c)for(c=t._ptCache[e]=[],l=t._ptLookup,f=t._targets.length;f--;){if((u=l[f][e])&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==e&&u.fp!==e;)u=u._next;if(!u)return Wt=1,t.vars[e]="+=0",$t(t,s),Wt=0,o?T(e+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)(u=(h=c[f])._pt||h).s=!i&&0!==i||n?u.s+(i||0)+a*u.c:i,u.c=r-u.s,h.e&&(h.e=ka(r)+_a(h.e)),h.b&&(h.b=u.s+_a(h.b))}(this,t,e,r,i,a,s,n)?this.resetTo(t,e,r,i,1):(La(this,0),this.parent||Aa(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},e.kill=function kill(t,e){if(void 0===e&&(e="all"),!(t||e&&"all"!==e))return this._lazy=this._pt=0,this.parent?wb(this):this.scrollTrigger&&this.scrollTrigger.kill(!!L),this;if(this.timeline){var i=this.timeline.totalDuration();return this.timeline.killTweensOf(t,e,Zt&&!0!==Zt.vars.overwrite)._first||wb(this),this.parent&&i!==this.timeline.totalDuration()&&Ua(this,this._dur*this.timeline._tDur/i,0,1),this}var n,a,s,o,u,h,l,f=this._targets,c=t?Pt(t):f,d=this._ptLookup,p=this._pt;if((!e||"all"===e)&&function _arraysMatch(t,e){for(var r=t.length,i=r===e.length;i&&r--&&t[r]===e[r];);return r<0}(f,c))return"all"===e&&(this._pt=0),wb(this);for(n=this._op=this._op||[],"all"!==e&&(r(e)&&(u={},ja(e,function(t){return u[t]=1}),e=u),e=function _addAliasesToVars(t,e){var r,i,n,a,s=t[0]?ha(t[0]).harness:0,o=s&&s.aliases;if(!o)return e;for(i in r=bt({},e),o)if(i in r)for(n=(a=o[i].split(",")).length;n--;)r[a[n]]=r[i];return r}(f,e)),l=f.length;l--;)if(~c.indexOf(f[l]))for(u in a=d[l],"all"===e?(n[l]=e,o=a,s={}):(s=n[l]=n[l]||{},o=e),o)(h=a&&a[u])&&("kill"in h.d&&!0!==h.d.kill(u)||Ba(this,h,"_pt"),delete a[u]),"all"!==s&&(s[u]=1);return this._initted&&!this._pt&&p&&wb(this),this},Tween.to=function to(t,e,r){return new Tween(t,e,r)},Tween.from=function from(t,e){return Ya(1,arguments)},Tween.delayedCall=function delayedCall(t,e,r,i){return new Tween(e,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:t,onComplete:e,onReverseComplete:e,onCompleteParams:r,onReverseCompleteParams:r,callbackScope:i})},Tween.fromTo=function fromTo(t,e,r){return Ya(2,arguments)},Tween.set=function set(t,e){return e.duration=0,e.repeatDelay||(e.repeat=0),new Tween(t,e)},Tween.killTweensOf=function killTweensOf(t,e,r){return I.killTweensOf(t,e,r)},Tween}(Xt);ta(te.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),ja("staggerTo,staggerFrom,staggerFromTo",function(r){te[r]=function(){var t=new Gt,e=Ct.call(arguments,0);return e.splice("staggerFromTo"===r?5:4,0,0),t[r].apply(t,e)}});function qc(t,e,r){return t.setAttribute(e,r)}function yc(t,e,r,i){i.mSet(t,e,i.m.call(i.tween,r,i.mt),i)}var ie=function _setterPlain(t,e,r){return t[e]=r},ae=function _setterFunc(t,e,r){return t[e](r)},se=function _setterFuncWithParam(t,e,r,i){return t[e](i.fp,r)},ue=function _getSetter(t,e){return s(t[e])?ae:u(t[e])&&t.setAttribute?qc:ie},fe=function _renderPlain(t,e){return e.set(e.t,e.p,Math.round(1e6*(e.s+e.c*t))/1e6,e)},de=function _renderBoolean(t,e){return e.set(e.t,e.p,!!(e.s+e.c*t),e)},pe=function _renderComplexString(t,e){var r=e._pt,i="";if(!t&&e.b)i=e.b;else if(1===t&&e.e)i=e.e;else{for(;r;)i=r.p+(r.m?r.m(r.s+r.c*t):Math.round(1e4*(r.s+r.c*t))/1e4)+i,r=r._next;i+=e.c}e.set(e.t,e.p,i,e)},_e=function _renderPropTweens(t,e){for(var r=e._pt;r;)r.r(t,r.d),r=r._next},ve=function _addPluginModifier(t,e,r,i){for(var n,a=this._pt;a;)n=a._next,a.p===i&&a.modifier(t,e,r),a=n},Te=function _killPropTweensOf(t){for(var e,r,i=this._pt;i;)r=i._next,i.p===t&&!i.op||i.op===t?Ba(this,i,"_pt"):i.dep||(e=1),i=r;return!e},be=function _sortPropTweensByPriority(t){for(var e,r,i,n,a=t._pt;a;){for(e=a._next,r=i;r&&r.pr>a.pr;)r=r._next;(a._prev=r?r._prev:n)?a._prev._next=a:i=a,(a._next=r)?r._prev=a:n=a,a=e}t._pt=i},we=(PropTween.prototype.modifier=function modifier(t,e,r){this.mSet=this.mSet||this.set,this.set=yc,this.m=t,this.mt=r,this.tween=e},PropTween);function PropTween(t,e,r,i,n,a,s,o,u){this.t=e,this.s=i,this.c=n,this.p=r,this.r=a||fe,this.d=s||this,this.set=o||ie,this.pr=u||0,(this._next=t)&&(t._prev=this)}ja(Tt+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(t){return dt[t]=1}),ht.TweenMax=ht.TweenLite=te,ht.TimelineLite=ht.TimelineMax=Gt,I=new Gt({sortChildren:!1,defaults:j,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0}),Y.stringFilter=Ib;function Gc(t){return(Oe[t]||Me).map(function(t){return t()})}function Hc(){var t=Date.now(),o=[];2<t-Ce&&(Gc("matchMediaInit"),ke.forEach(function(t){var e,r,i,n,a=t.queries,s=t.conditions;for(r in a)(e=h.matchMedia(a[r]).matches)&&(i=1),e!==s[r]&&(s[r]=e,n=1);n&&(t.revert(),i&&o.push(t))}),Gc("matchMediaRevert"),o.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),Ce=t,Gc("matchMedia"))}var xe,ke=[],Oe={},Me=[],Ce=0,Pe=0,Se=((xe=Context.prototype).add=function add(t,i,n){function Lw(){var t,e=l,r=a.selector;return e&&e!==a&&e.data.push(a),n&&(a.selector=fb(n)),l=a,t=i.apply(a,arguments),s(t)&&a._r.push(t),l=e,a.selector=r,a.isReverted=!1,t}s(t)&&(n=i,i=t,t=s);var a=this;return a.last=Lw,t===s?Lw(a,function(t){return a.add(null,t)}):t?a[t]=Lw:Lw},xe.ignore=function ignore(t){var e=l;l=null,t(this),l=e},xe.getTweens=function getTweens(){var e=[];return this.data.forEach(function(t){return t instanceof Context?e.push.apply(e,t.getTweens()):t instanceof te&&!(t.parent&&"nested"===t.parent.data)&&e.push(t)}),e},xe.clear=function clear(){this._r.length=this.data.length=0},xe.kill=function kill(i,t){var n=this;if(i?function(){for(var t,e=n.getTweens(),r=n.data.length;r--;)"isFlip"===(t=n.data[r]).data&&(t.revert(),t.getChildren(!0,!0,!1).forEach(function(t){return e.splice(e.indexOf(t),1)}));for(e.map(function(t){return{g:t._dur||t._delay||t._sat&&!t._sat.vars.immediateRender?t.globalTime(0):-1/0,t:t}}).sort(function(t,e){return e.g-t.g||-1/0}).forEach(function(t){return t.t.revert(i)}),r=n.data.length;r--;)(t=n.data[r])instanceof Gt?"nested"!==t.data&&(t.scrollTrigger&&t.scrollTrigger.revert(),t.kill()):t instanceof te||!t.revert||t.revert(i);n._r.forEach(function(t){return t(i,n)}),n.isReverted=!0}():this.data.forEach(function(t){return t.kill&&t.kill()}),this.clear(),t){for(var e=ke.length;e--;)ke[e].id===this.id&&ke.splice(e,1);this._mqs&&this._mqs.forEach(function(t){return t.removeListener?t.removeListener(Hc):t.removeEventListener("change",Hc)}),this._mqs=null}},xe.revert=function revert(t){this.kill(t||{})},Context);function Context(t,e){this.selector=e&&fb(e),this.data=[],this._r=[],this.isReverted=!1,this.id=Pe++,t&&this.add(t)}var De,Re=((De=MatchMedia.prototype).add=function add(t,e,r){v(t)||(t={matches:t});var i,n,a,s=new Se(0,r||this.scope),o=s.conditions={};for(n in l&&!s.selector&&(s.selector=l.selector),this.contexts.push(s),e=s.add("onMatch",e),s.queries=t)"all"===n?a=1:(i=h.matchMedia(t[n]))&&(ke.indexOf(s)<0&&ke.push(s),(o[n]=i.matches)&&(a=1),i.addListener?i.addListener(Hc):i.addEventListener("change",Hc),(s._mqs||(s._mqs=[])).push(i));return a&&e(s,function(t){return s.add(null,t)}),this},De.revert=function revert(t){this.kill(t||{})},De.kill=function kill(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},MatchMedia);function MatchMedia(t){this.contexts=[],this.scope=t,l&&l.data.push(this)}var Ee={registerPlugin:function registerPlugin(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];e.forEach(function(t){return zb(t)})},timeline:function timeline(t){return new Gt(t)},getTweensOf:function getTweensOf(t,e){return I.getTweensOf(t,e)},getProperty:function getProperty(i,t,e,n){r(i)&&(i=Pt(i)[0]);var a=ha(i||{}).get,s=e?sa:ra;return"native"===e&&(e=""),i?t?s((mt[t]&&mt[t].get||a)(i,t,e,n)):function(t,e,r){return s((mt[t]&&mt[t].get||a)(i,t,e,r))}:i},quickSetter:function quickSetter(r,e,i){if(1<(r=Pt(r)).length){var n=r.map(function(t){return Fe.quickSetter(t,e,i)}),a=n.length;return function(t){for(var e=a;e--;)n[e](t)}}r=r[0]||{};var s=mt[e],o=ha(r),u=o.harness&&(o.harness.aliases||{})[e]||e,h=s?function(t){var e=new s;c._pt=0,e.init(r,i?t+i:t,c,0,[r]),e.render(1,e),c._pt&&_e(1,c)}:o.set(r,u);return s?h:function(t){return h(r,u,i?t+i:t,o,1)}},quickTo:function quickTo(t,i,e){function ey(t,e,r){return n.resetTo(i,t,e,r)}var r,n=Fe.to(t,ta(((r={})[i]="+=0.1",r.paused=!0,r.stagger=0,r),e||{}));return ey.tween=n,ey},isTweening:function isTweening(t){return 0<I.getTweensOf(t,!0).length},defaults:function defaults(t){return t&&t.ease&&(t.ease=jt(t.ease,j.ease)),wa(j,t||{})},config:function config(t){return wa(Y,t||{})},registerEffect:function registerEffect(t){var i=t.name,n=t.effect,e=t.plugins,a=t.defaults,r=t.extendTimeline;(e||"").split(",").forEach(function(t){return t&&!mt[t]&&!ht[t]&&T(i+" effect requires "+t+" plugin.")}),gt[i]=function(t,e,r){return n(Pt(t),ta(e||{},a),r)},r&&(Gt.prototype[i]=function(t,e,r){return this.add(gt[i](t,v(e)?e:(r=e)&&{},this),r)})},registerEase:function registerEase(t,e){Bt[t]=jt(e)},parseEase:function parseEase(t,e){return arguments.length?jt(t,e):Bt},getById:function getById(t){return I.getById(t)},exportRoot:function exportRoot(t,e){void 0===t&&(t={});var r,i,n=new Gt(t);for(n.smoothChildTiming=w(t.smoothChildTiming),I.remove(n),n._dp=0,n._time=n._tTime=I._time,r=I._first;r;)i=r._next,!e&&!r._dur&&r instanceof te&&r.vars.onComplete===r._targets[0]||Na(n,r,r._start-r._delay),r=i;return Na(I,n,0),n},context:function context(t,e){return t?new Se(t,e):l},matchMedia:function matchMedia(t){return new Re(t)},matchMediaRefresh:function matchMediaRefresh(){return ke.forEach(function(t){var e,r,i=t.conditions;for(r in i)i[r]&&(i[r]=!1,e=1);e&&t.revert()})||Hc()},addEventListener:function addEventListener(t,e){var r=Oe[t]||(Oe[t]=[]);~r.indexOf(e)||r.push(e)},removeEventListener:function removeEventListener(t,e){var r=Oe[t],i=r&&r.indexOf(e);0<=i&&r.splice(i,1)},utils:{wrap:function wrap(e,t,r){var i=t-e;return K(e)?ob(e,wrap(0,e.length),t):Za(r,function(t){return(i+(t-e)%i)%i+e})},wrapYoyo:function wrapYoyo(e,t,r){var i=t-e,n=2*i;return K(e)?ob(e,wrapYoyo(0,e.length-1),t):Za(r,function(t){return e+(i<(t=(n+(t-e)%n)%n||0)?n-t:t)})},distribute:hb,random:kb,snap:jb,normalize:function normalize(t,e,r){return St(t,e,0,1,r)},getUnit:_a,clamp:function clamp(e,r,t){return Za(t,function(t){return Mt(e,r,t)})},splitColor:Db,toArray:Pt,selector:fb,mapRange:St,pipe:function pipe(){for(var t=arguments.length,e=new Array(t),r=0;r<t;r++)e[r]=arguments[r];return function(t){return e.reduce(function(t,e){return e(t)},t)}},unitize:function unitize(e,r){return function(t){return e(parseFloat(t))+(r||_a(t))}},interpolate:function interpolate(e,i,t,n){var a=isNaN(e+i)?0:function(t){return(1-t)*e+t*i};if(!a){var s,o,u,h,l,f=r(e),c={};if(!0===t&&(n=1)&&(t=null),f)e={p:e},i={p:i};else if(K(e)&&!K(i)){for(u=[],h=e.length,l=h-2,o=1;o<h;o++)u.push(interpolate(e[o-1],e[o]));h--,a=function func(t){t*=h;var e=Math.min(l,~~t);return u[e](t-e)},t=i}else n||(e=bt(K(e)?[]:{},e));if(!u){for(s in i)Ht.call(c,e,s,"get",i[s]);a=function func(t){return _e(t,c)||(f?e.p:e)}}}return Za(t,a)},shuffle:gb},install:R,effects:gt,ticker:Lt,updateRoot:Gt.updateRoot,plugins:mt,globalTimeline:I,core:{PropTween:we,globals:U,Tween:te,Timeline:Gt,Animation:Xt,getCache:ha,_removeLinkedListItem:Ba,reverting:function reverting(){return L},context:function context(t){return t&&l&&(l.data.push(t),t._ctx=l),l},suppressOverwrites:function suppressOverwrites(t){return F=t}}};ja("to,from,fromTo,delayedCall,set,killTweensOf",function(t){return Ee[t]=te[t]}),Lt.add(Gt.updateRoot),c=Ee.to({},{duration:0});function Lc(t,e){for(var r=t._pt;r&&r.p!==e&&r.op!==e&&r.fp!==e;)r=r._next;return r}function Nc(t,a){return{name:t,headless:1,rawVars:1,init:function init(t,n,e){e._onInit=function(t){var e,i;if(r(n)&&(e={},ja(n,function(t){return e[t]=1}),n=e),a){for(i in e={},n)e[i]=a(n[i]);n=e}!function _addModifiers(t,e){var r,i,n,a=t._targets;for(r in e)for(i=a.length;i--;)(n=(n=t._ptLookup[i][r])&&n.d)&&(n._pt&&(n=Lc(n,r)),n&&n.modifier&&n.modifier(e[r],t,a[i],r))}(t,n)}}}}var Fe=Ee.registerPlugin({name:"attr",init:function init(t,e,r,i,n){var a,s,o;for(a in this.tween=r,e)o=t.getAttribute(a)||"",(s=this.add(t,"setAttribute",(o||0)+"",e[a],i,n,0,0,a)).op=a,s.b=o,this._props.push(a)},render:function render(t,e){for(var r=e._pt;r;)L?r.set(r.t,r.p,r.b,r):r.r(t,r.d),r=r._next}},{name:"endArray",headless:1,init:function init(t,e){for(var r=e.length;r--;)this.add(t,r,t[r]||0,e[r],0,0,0,0,0,1)}},Nc("roundProps",ib),Nc("modifiers"),Nc("snap",jb))||Ee;te.version=Gt.version=Fe.version="3.15.1",o=1,x()&&It();function xd(t,e){return e.set(e.t,e.p,Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function yd(t,e){return e.set(e.t,e.p,1===t?e.e:Math.round(1e4*(e.s+e.c*t))/1e4+e.u,e)}function zd(t,e){return e.set(e.t,e.p,t?Math.round(1e4*(e.s+e.c*t))/1e4+e.u:e.b,e)}function Ad(t,e){return e.set(e.t,e.p,1===t?e.e:t?Math.round(1e4*(e.s+e.c*t))/1e4+e.u:e.b,e)}function Bd(t,e){var r=e.s+e.c*t;e.set(e.t,e.p,~~(r+(r<0?-.5:.5))+e.u,e)}function Cd(t,e){return e.set(e.t,e.p,t?e.e:e.b,e)}function Dd(t,e){return e.set(e.t,e.p,1!==t?e.b:e.e,e)}function Ed(t,e,r){return t.style[e]=r}function Fd(t,e,r){return t.style.setProperty(e,r)}function Gd(t,e,r){return t._gsap[e]=r}function Hd(t,e,r){return t._gsap.scaleX=t._gsap.scaleY=r}function Id(t,e,r,i,n){var a=t._gsap;a.scaleX=a.scaleY=r,a.renderTransform(n,a)}function Jd(t,e,r,i,n){var a=t._gsap;a[e]=r,a.renderTransform(n,a)}function Md(t,e){var r=this,i=this.target,n=i.style,a=i._gsap;if(t in ur&&n){if(this.tfm=this.tfm||{},"transform"===t)return _r.transform.split(",").forEach(function(t){return Md.call(r,t,e)});if(~(t=_r[t]||t).indexOf(",")?t.split(",").forEach(function(t){return r.tfm[t]=wr(i,t)}):this.tfm[t]=a.x?a[t]:wr(i,t),t===gr&&(this.tfm.zOrigin=a.zOrigin),0<=this.props.indexOf(mr))return;a.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(gr,e,"")),t=mr}(n||e)&&this.props.push(t,e,n[t])}function Nd(t){t.translate&&(t.removeProperty("translate"),t.removeProperty("scale"),t.removeProperty("rotate"))}function Od(){var t,e,r=this.props,i=this.target,n=i.style,a=i._gsap;for(t=0;t<r.length;t+=3)r[t+1]?2===r[t+1]?i[r[t]](r[t+2]):i[r[t]]=r[t+2]:r[t+2]?n[r[t]]=r[t+2]:n.removeProperty("--"===r[t].substr(0,2)?r[t]:r[t].replace(cr,"-$1").toLowerCase());if(this.tfm){for(e in this.tfm)a[e]=this.tfm[e];a.svg&&(a.renderTransform(),i.setAttribute("data-svg-origin",this.svgo||"")),(t=je())&&t.isStart||n[mr]||(Nd(n),a.zOrigin&&n[gr]&&(n[gr]+=" "+a.zOrigin+"px",a.zOrigin=0,a.renderTransform()),a.uncache=1)}}function Pd(t,e){var r={target:t,props:[],revert:Od,save:Md};return t._gsap||Fe.core.getCache(t),e&&t.style&&t.nodeType&&e.split(",").forEach(function(t){return r.save(t)}),r}function Rd(t,e){var r=Ie.createElementNS?Ie.createElementNS((e||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),t):Ie.createElement(t);return r&&r.style?r:Ie.createElement(t)}function Sd(t,e,r){var i=getComputedStyle(t);return i[e]||i.getPropertyValue(e.replace(cr,"-$1").toLowerCase())||i.getPropertyValue(e)||!r&&Sd(t,yr(e)||e,1)||""}function Vd(){(function _windowExists(){return"undefined"!=typeof window})()&&window.document&&(Le=window,Ie=Le.document,Be=Ie.documentElement,Ue=Rd("div")||{style:{}},Rd("div"),mr=yr(mr),gr=mr+"Origin",Ue.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Ve=!!yr("perspective"),je=Fe.core.reverting,Ne=1)}function Wd(t){var e,r=t.ownerSVGElement,i=Rd("svg",r&&r.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=t.cloneNode(!0);n.style.display="block",i.appendChild(n),Be.appendChild(i);try{e=n.getBBox()}catch(t){}return i.removeChild(n),Be.removeChild(i),e}function Xd(t,e){for(var r=e.length;r--;)if(t.hasAttribute(e[r]))return t.getAttribute(e[r])}function Yd(e){var r,i;try{r=e.getBBox()}catch(t){r=Wd(e),i=1}return r&&(r.width||r.height)||i||(r=Wd(e)),!r||r.width||r.x||r.y?r:{x:+Xd(e,["x","cx","x1"])||0,y:+Xd(e,["y","cy","y1"])||0,width:0,height:0}}function Zd(t){return!(!t.getCTM||t.parentNode&&!t.ownerSVGElement||!Yd(t))}function $d(t,e){if(e){var r,i=t.style;e in ur&&e!==gr&&(e=mr),i.removeProperty?("ms"!==(r=e.substr(0,2))&&"webkit"!==e.substr(0,6)||(e="-"+e),i.removeProperty("--"===r?e:e.replace(cr,"-$1").toLowerCase())):i.removeAttribute(e)}}function _d(t,e,r,i,n,a){var s=new we(t._pt,e,r,0,1,a?Dd:Cd);return(t._pt=s).b=i,s.e=n,t._props.push(r),s}function ce(t,e,r,i){var n,a,s,o,u=parseFloat(r)||0,h=(r+"").trim().substr((u+"").length)||"px",l=Ue.style,f=dr.test(e),c="svg"===t.tagName.toLowerCase(),d=(c?"client":"offset")+(f?"Width":"Height"),p="px"===i,_="%"===i;if(i===h||!u||Tr[i]||Tr[h])return u;if("px"===h||p||(u=ce(t,e,r,"px")),o=t.getCTM&&Zd(t),(_||"%"===h)&&(ur[e]||~e.indexOf("adius")))return n=o?t.getBBox()[f?"width":"height"]:t[d],ka(_?u/n*100:u/100*n);if(l[f?"width":"height"]=100+(p?h:i),a="rem"!==i&&~e.indexOf("adius")||"em"===i&&t.appendChild&&!c?t:t.parentNode,o&&(a=(t.ownerSVGElement||{}).parentNode),a&&a!==Ie&&a.appendChild||(a=Ie.body),(s=a._gsap)&&_&&s.width&&f&&s.time===Lt.time&&!s.uncache)return ka(u/s.width*100);if(!_||"height"!==e&&"width"!==e)!_&&"%"!==h||br[Sd(a,"display")]||(l.position=Sd(t,"position")),a===t&&(l.position="static"),a.appendChild(Ue),n=Ue[d],a.removeChild(Ue),l.position="absolute";else{var m=t.style[e];t.style[e]=100+i,n=t[d],m?t.style[e]=m:$d(t,e)}return f&&_&&((s=ha(a)).time=Lt.time,s.width=a[d]),ka(p?n*u/100:n&&u?100/n*u:0)}function ee(t,e,r,i){if(!r||"none"===r){var n=yr(e,t,1),a=n&&Sd(t,n,1);a&&a!==r?(e=n,r=a):"borderColor"===e&&(r=Sd(t,"borderTopColor"))}var s,o,u,h,l,f,c,d,p,_,m,g=new we(this._pt,t.style,e,0,1,pe),v=0,y=0;if(g.b=r,g.e=i,r+="","var(--"===(i+="").substring(0,6)&&(i=Sd(t,i.substring(4,i.indexOf(")")))),"auto"===i&&(f=t.style[e],t.style[e]=i,i=Sd(t,e)||i,f?t.style[e]=f:$d(t,e)),Ib(s=[r,i]),i=s[1],u=(r=s[0]).match(nt)||[],(i.match(nt)||[]).length){for(;o=nt.exec(i);)c=o[0],p=i.substring(v,o.index),l?l=(l+1)%5:"rgba("!==p.substr(-5)&&"hsla("!==p.substr(-5)||(l=1),c!==(f=u[y++]||"")&&(h=parseFloat(f)||0,m=f.substr((h+"").length),"="===c.charAt(1)&&(c=ma(h,c)+m),d=parseFloat(c),_=c.substr((d+"").length),v=nt.lastIndex-_.length,_||(_=_||Y.units[e]||m,v===i.length&&(i+=_,g.e+=_)),m!==_&&(h=ce(t,e,f,_)||0),g._pt={_next:g._pt,p:p||1===y?p:",",s:h,c:d-h,m:l&&l<4||"zIndex"===e?Math.round:0});g.c=v<i.length?i.substring(v,i.length):""}else g.r="display"===e&&"none"===i?Dd:Cd;return st.test(i)&&(g.e=0),this._pt=g}function ge(t){var e=t.split(" "),r=e[0],i=e[1]||"50%";return"top"!==r&&"bottom"!==r&&"left"!==i&&"right"!==i||(t=r,r=i,i=t),e[0]=xr[r]||r,e[1]=xr[i]||i,e.join(" ")}function he(t,e){if(e.tween&&e.tween._time===e.tween._dur){var r,i,n,a=e.t,s=a.style,o=e.u,u=a._gsap;if("all"===o||!0===o)s.cssText="",i=1;else for(n=(o=o.split(",")).length;-1<--n;)r=o[n],ur[r]&&(i=1,r="transformOrigin"===r?gr:mr),$d(a,r);i&&($d(a,mr),u&&(u.svg&&a.removeAttribute("transform"),s.scale=s.rotate=s.translate="none",Cr(a,1),u.uncache=1,Nd(s)))}}function le(t){return"matrix(1, 0, 0, 1, 0, 0)"===t||"none"===t||!t}function me(t){var e=Sd(t,mr);return le(e)?Or:e.substr(7).match(it).map(ka)}function ne(t,e){var r,i,n,a,s=t._gsap||ha(t),o=t.style,u=me(t);return s.svg&&t.getAttribute("transform")?"1,0,0,1,0,0"===(u=[(n=t.transform.baseVal.consolidate().matrix).a,n.b,n.c,n.d,n.e,n.f]).join(",")?Or:u:(u!==Or||t.offsetParent||t===Be||s.svg||(n=o.display,o.display="block",(r=t.parentNode)&&(t.offsetParent||t.getBoundingClientRect().width)||(a=1,i=t.nextElementSibling,Be.appendChild(t)),u=me(t),n?o.display=n:$d(t,"display"),a&&(i?r.insertBefore(t,i):r?r.appendChild(t):Be.removeChild(t))),e&&6<u.length?[u[0],u[1],u[4],u[5],u[12],u[13]]:u)}function oe(t,e,r,i,n,a){var s,o,u,h=t._gsap,l=n||ne(t,!0),f=h.xOrigin||0,c=h.yOrigin||0,d=h.xOffset||0,p=h.yOffset||0,_=l[0],m=l[1],g=l[2],v=l[3],y=l[4],T=l[5],b=e.split(" "),w=parseFloat(b[0])||0,x=parseFloat(b[1])||0;r?l!==Or&&(o=_*v-m*g)&&(u=w*(-m/o)+x*(_/o)-(_*T-m*y)/o,w=w*(v/o)+x*(-g/o)+(g*T-v*y)/o,x=u):(w=(s=Yd(t)).x+(~b[0].indexOf("%")?w/100*s.width:w),x=s.y+(~(b[1]||b[0]).indexOf("%")?x/100*s.height:x)),i||!1!==i&&h.smooth?(y=w-f,T=x-c,h.xOffset=d+(y*_+T*g)-y,h.yOffset=p+(y*m+T*v)-T):h.xOffset=h.yOffset=0,h.xOrigin=w,h.yOrigin=x,h.smooth=!!i,h.origin=e,h.originIsAbsolute=!!r,t.style[gr]="0px 0px",a&&(_d(a,h,"xOrigin",f,w),_d(a,h,"yOrigin",c,x),_d(a,h,"xOffset",d,h.xOffset),_d(a,h,"yOffset",p,h.yOffset)),t.setAttribute("data-svg-origin",w+" "+x)}function re(t,e,r){var i=_a(e);return ka(parseFloat(e)+parseFloat(ce(t,"x",r+"px",i)))+i}function ye(t,e,i,n,a){var s,o,u=360,h=r(a),l=parseFloat(a)*(h&&~a.indexOf("rad")?hr:1)-n,f=n+l+"deg";return h&&("short"===(s=a.split("_")[1])&&(l%=u)!==l%180&&(l+=l<0?u:-u),"cw"===s&&l<0?l=(l+36e9)%u-~~(l/u)*u:"ccw"===s&&0<l&&(l=(l-36e9)%u-~~(l/u)*u)),t._pt=o=new we(t._pt,e,i,n,l,yd),o.e=f,o.u="deg",t._props.push(i),o}function ze(t,e){for(var r in e)t[r]=e[r];return t}function Ae(t,e,r){var i,n,a,s,o,u,h,l=ze({},r._gsap),f=r.style;for(n in l.svg?(a=r.getAttribute("transform"),r.setAttribute("transform",""),f[mr]=e,i=Cr(r,1),$d(r,mr),r.setAttribute("transform",a)):(a=getComputedStyle(r)[mr],f[mr]=e,i=Cr(r,1),f[mr]=a),ur)(a=l[n])!==(s=i[n])&&"perspective,force3D,transformOrigin,svgOrigin".indexOf(n)<0&&(o=_a(a)!==(h=_a(s))?ce(r,n,a,h):parseFloat(a),u=parseFloat(s),t._pt=new we(t._pt,i,n,o,u-o,xd),t._pt.u=h||0,t._props.push(n));ze(i,l)}var Le,Ie,Be,Ne,Ue,Ye,je,Ve,qe=Bt.Power0,Xe=Bt.Power1,Ge=Bt.Power2,Ze=Bt.Power3,We=Bt.Power4,He=Bt.Linear,$e=Bt.Quad,Qe=Bt.Cubic,Je=Bt.Quart,Ke=Bt.Quint,tr=Bt.Strong,er=Bt.Elastic,rr=Bt.Back,ir=Bt.SteppedEase,nr=Bt.Bounce,ar=Bt.Sine,sr=Bt.Expo,or=Bt.Circ,ur={},hr=180/Math.PI,lr=Math.PI/180,fr=Math.atan2,cr=/([A-Z])/g,dr=/(left|right|width|margin|padding|x)/i,pr=/[\s,\(]\S/,_r={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},mr="transform",gr=mr+"Origin",vr="O,Moz,ms,Ms,Webkit".split(","),yr=function _checkPropPrefix(t,e,r){var i=(e||Ue).style,n=5;if(t in i&&!r)return t;for(t=t.charAt(0).toUpperCase()+t.substr(1);n--&&!(vr[n]+t in i););return n<0?null:(3===n?"ms":0<=n?vr[n]:"")+t},Tr={deg:1,rad:1,turn:1},br={grid:1,flex:1},wr=function _get(t,e,r,i){var n;return Ne||Vd(),e in _r&&"transform"!==e&&~(e=_r[e]).indexOf(",")&&(e=e.split(",")[0]),ur[e]&&"transform"!==e?(n=Cr(t,i),n="transformOrigin"!==e?n[e]:n.svg?n.origin:Pr(Sd(t,gr))+" "+n.zOrigin+"px"):(n=t.style[e])&&"auto"!==n&&!i&&!~(n+"").indexOf("calc(")||(n=kr[e]&&kr[e](t,e,r)||Sd(t,e)||ia(t,e)||("opacity"===e?1:0)),r&&!~(n+"").trim().indexOf(" ")?ce(t,e,n,r)+r:n},xr={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},kr={clearProps:function clearProps(t,e,r,i,n){if("isFromStart"!==n.data){var a=t._pt=new we(t._pt,e,r,0,0,he);return a.u=i,a.pr=-10,a.tween=n,t._props.push(r),1}}},Or=[1,0,0,1,0,0],Mr={},Cr=function _parseTransform(t,e){var r=t._gsap||new qt(t);if("x"in r&&!e&&!r.uncache)return r;var i,n,a,s,o,u,h,l,f,c,d,p,_,m,g,v,y,T,b,w,x,k,O,M,C,P,S,A,D,z,R,E,F=t.style,L=r.scaleX<0,I="deg",B=getComputedStyle(t),N=Sd(t,gr)||"0";return i=n=a=u=h=l=f=c=d=0,s=o=1,r.svg=!(!t.getCTM||!Zd(t)),B.translate&&("none"===B.translate&&"none"===B.scale&&"none"===B.rotate||(F[mr]=("none"!==B.translate?"translate3d("+(B.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+("none"!==B.rotate?"rotate("+B.rotate+") ":"")+("none"!==B.scale?"scale("+B.scale.split(" ").join(",")+") ":"")+("none"!==B[mr]?B[mr]:"")),F.scale=F.rotate=F.translate="none"),m=ne(t,r.svg),r.svg&&(M=r.uncache?(C=t.getBBox(),N=r.xOrigin-C.x+"px "+(r.yOrigin-C.y)+"px",""):!e&&t.getAttribute("data-svg-origin"),oe(t,M||N,!!M||r.originIsAbsolute,!1!==r.smooth,m)),p=r.xOrigin||0,_=r.yOrigin||0,m!==Or&&(T=m[0],b=m[1],w=m[2],x=m[3],i=k=m[4],n=O=m[5],6===m.length?(s=Math.sqrt(T*T+b*b),o=Math.sqrt(x*x+w*w),u=T||b?fr(b,T)*hr:0,(f=w||x?fr(w,x)*hr+u:0)&&(o*=Math.abs(Math.cos(f*lr))),r.svg&&(i-=p-(p*T+_*w),n-=_-(p*b+_*x))):(E=m[6],z=m[7],S=m[8],A=m[9],D=m[10],R=m[11],i=m[12],n=m[13],a=m[14],h=(g=fr(E,D))*hr,g&&(M=k*(v=Math.cos(-g))+S*(y=Math.sin(-g)),C=O*v+A*y,P=E*v+D*y,S=k*-y+S*v,A=O*-y+A*v,D=E*-y+D*v,R=z*-y+R*v,k=M,O=C,E=P),l=(g=fr(-w,D))*hr,g&&(v=Math.cos(-g),R=x*(y=Math.sin(-g))+R*v,T=M=T*v-S*y,b=C=b*v-A*y,w=P=w*v-D*y),u=(g=fr(b,T))*hr,g&&(M=T*(v=Math.cos(g))+b*(y=Math.sin(g)),C=k*v+O*y,b=b*v-T*y,O=O*v-k*y,T=M,k=C),h&&359.9<Math.abs(h)+Math.abs(u)&&(h=u=0,l=180-l),s=ka(Math.sqrt(T*T+b*b+w*w)),o=ka(Math.sqrt(O*O+E*E)),g=fr(k,O),f=2e-4<Math.abs(g)?g*hr:0,d=R?1/(R<0?-R:R):0),r.svg&&(M=t.getAttribute("transform"),r.forceCSS=t.setAttribute("transform","")||!le(Sd(t,mr)),M&&t.setAttribute("transform",M))),90<Math.abs(f)&&Math.abs(f)<270&&(L?(s*=-1,f+=u<=0?180:-180,u+=u<=0?180:-180):(o*=-1,f+=f<=0?180:-180)),e=e||r.uncache,r.x=i-((r.xPercent=i&&(!e&&r.xPercent||(Math.round(t.offsetWidth/2)===Math.round(-i)?-50:0)))?t.offsetWidth*r.xPercent/100:0)+"px",r.y=n-((r.yPercent=n&&(!e&&r.yPercent||(Math.round(t.offsetHeight/2)===Math.round(-n)?-50:0)))?t.offsetHeight*r.yPercent/100:0)+"px",r.z=a+"px",r.scaleX=ka(s),r.scaleY=ka(o),r.rotation=ka(u)+I,r.rotationX=ka(h)+I,r.rotationY=ka(l)+I,r.skewX=f+I,r.skewY=c+I,r.transformPerspective=d+"px",(r.zOrigin=parseFloat(N.split(" ")[2])||!e&&r.zOrigin||0)&&(F[gr]=Pr(N)),r.xOffset=r.yOffset=0,r.force3D=Y.force3D,r.renderTransform=r.svg?Er:Ve?Rr:Sr,r.uncache=0,r},Pr=function _firstTwoOnly(t){return(t=t.split(" "))[0]+" "+t[1]},Sr=function _renderNon3DTransforms(t,e){e.z="0px",e.rotationY=e.rotationX="0deg",e.force3D=0,Rr(t,e)},Ar="0deg",Dr="0px",zr=") ",Rr=function _renderCSSTransforms(t,e){var r=e||this,i=r.xPercent,n=r.yPercent,a=r.x,s=r.y,o=r.z,u=r.rotation,h=r.rotationY,l=r.rotationX,f=r.skewX,c=r.skewY,d=r.scaleX,p=r.scaleY,_=r.transformPerspective,m=r.force3D,g=r.target,v=r.zOrigin,y="",T="auto"===m&&t&&1!==t||!0===m;if(v&&(l!==Ar||h!==Ar)){var b,w=parseFloat(h)*lr,x=Math.sin(w),k=Math.cos(w);w=parseFloat(l)*lr,b=Math.cos(w),a=re(g,a,x*b*-v),s=re(g,s,-Math.sin(w)*-v),o=re(g,o,k*b*-v+v)}_!==Dr&&(y+="perspective("+_+zr),(i||n)&&(y+="translate("+i+"%, "+n+"%) "),!T&&a===Dr&&s===Dr&&o===Dr||(y+=o!==Dr||T?"translate3d("+a+", "+s+", "+o+") ":"translate("+a+", "+s+zr),u!==Ar&&(y+="rotate("+u+zr),h!==Ar&&(y+="rotateY("+h+zr),l!==Ar&&(y+="rotateX("+l+zr),f===Ar&&c===Ar||(y+="skew("+f+", "+c+zr),1===d&&1===p||(y+="scale("+d+", "+p+zr),g.style[mr]=y||"translate(0, 0)"},Er=function _renderSVGTransforms(t,e){var r,i,n,a,s,o=e||this,u=o.xPercent,h=o.yPercent,l=o.x,f=o.y,c=o.rotation,d=o.skewX,p=o.skewY,_=o.scaleX,m=o.scaleY,g=o.target,v=o.xOrigin,y=o.yOrigin,T=o.xOffset,b=o.yOffset,w=o.forceCSS,x=parseFloat(l),k=parseFloat(f);c=parseFloat(c),d=parseFloat(d),(p=parseFloat(p))&&(d+=p=parseFloat(p),c+=p),c||d?(c*=lr,d*=lr,r=Math.cos(c)*_,i=Math.sin(c)*_,n=Math.sin(c-d)*-m,a=Math.cos(c-d)*m,d&&(p*=lr,s=Math.tan(d-p),n*=s=Math.sqrt(1+s*s),a*=s,p&&(s=Math.tan(p),r*=s=Math.sqrt(1+s*s),i*=s)),r=ka(r),i=ka(i),n=ka(n),a=ka(a)):(r=_,a=m,i=n=0),(x&&!~(l+"").indexOf("px")||k&&!~(f+"").indexOf("px"))&&(x=ce(g,"x",l,"px"),k=ce(g,"y",f,"px")),(v||y||T||b)&&(x=ka(x+v-(v*r+y*n)+T),k=ka(k+y-(v*i+y*a)+b)),(u||h)&&(s=g.getBBox(),x=ka(x+u/100*s.width),k=ka(k+h/100*s.height)),s="matrix("+r+","+i+","+n+","+a+","+x+","+k+")",g.setAttribute("transform",s),w&&(g.style[mr]=s)};ja("padding,margin,Width,Radius",function(e,r){var t="Right",i="Bottom",n="Left",o=(r<3?["Top",t,i,n]:["Top"+n,"Top"+t,i+t,i+n]).map(function(t){return r<2?e+t:"border"+t+e});kr[1<r?"border"+e:e]=function(e,t,r,i,n){var a,s;if(arguments.length<4)return a=o.map(function(t){return wr(e,t,r)}),5===(s=a.join(" ")).split(a[0]).length?a[0]:s;a=(i+"").split(" "),s={},o.forEach(function(t,e){return s[t]=a[e]=a[e]||a[(e-1)/2|0]}),e.init(t,s,n)}});var Fr,Lr,Ir,Br={name:"css",register:Vd,targetTest:function targetTest(t){return t.style&&t.nodeType},init:function init(t,e,i,n,a){var s,o,u,h,l,f,c,d,p,_,m,g,v,y,T,b,w,x=this._props,k=t.style,O=i.vars.startAt;for(c in Ne||Vd(),this.styles=this.styles||Pd(t),b=this.styles.props,this.tween=i,e)if("autoRound"!==c&&(o=e[c],!mt[c]||!cc(c,e,i,n,t,a)))if(l=typeof o,f=kr[c],"function"===l&&(l=typeof(o=o.call(i,n,t,a))),"string"===l&&~o.indexOf("random(")&&(o=rb(o)),f)f(this,t,c,o,i)&&(T=1);else if("--"===c.substr(0,2))s=(getComputedStyle(t).getPropertyValue(c)+"").trim(),o+="",Et.lastIndex=0,Et.test(s)||(d=_a(s),(p=_a(o))?d!==p&&(s=ce(t,c,s,p)+p):d&&(o+=d)),this.add(k,"setProperty",s,o,n,a,0,0,c),x.push(c),b.push(c,0,k[c]);else if("undefined"!==l){if(O&&c in O?(s="function"==typeof O[c]?O[c].call(i,n,t,a):O[c],r(s)&&~s.indexOf("random(")&&(s=rb(s)),_a(s+"")||"auto"===s||(s+=Y.units[c]||_a(wr(t,c))||""),"="===(s+"").charAt(1)&&(s=wr(t,c))):s=wr(t,c),h=parseFloat(s),(_="string"===l&&"="===o.charAt(1)&&o.substr(0,2))&&(o=o.substr(2)),u=parseFloat(o),c in _r&&("autoAlpha"===c&&(1===h&&"hidden"===wr(t,"visibility")&&u&&(h=0),b.push("visibility",0,k.visibility),_d(this,k,"visibility",h?"inherit":"hidden",u?"inherit":"hidden",!u)),"scale"!==c&&"transform"!==c&&~(c=_r[c]).indexOf(",")&&(c=c.split(",")[0])),m=c in ur){if(this.styles.save(c),w=o,"string"===l&&"var(--"===o.substring(0,6)){if("calc("===(o=Sd(t,o.substring(4,o.indexOf(")")))).substring(0,5)){var M=t.style.perspective;t.style.perspective=o,o=Sd(t,"perspective"),M?t.style.perspective=M:$d(t,"perspective")}u=parseFloat(o)}if(g||((v=t._gsap).renderTransform&&!e.parseTransform||Cr(t,e.parseTransform),y=!1!==e.smoothOrigin&&v.smooth,(g=this._pt=new we(this._pt,k,mr,0,1,v.renderTransform,v,0,-1)).dep=1),"scale"===c)this._pt=new we(this._pt,v,"scaleY",v.scaleY,(_?ma(v.scaleY,_+u):u)-v.scaleY||0,xd),this._pt.u=0,x.push("scaleY",c),c+="X";else{if("transformOrigin"===c){b.push(gr,0,k[gr]),o=ge(o),v.svg?oe(t,o,0,y,0,this):((p=parseFloat(o.split(" ")[2])||0)!==v.zOrigin&&_d(this,v,"zOrigin",v.zOrigin,p),_d(this,k,c,Pr(s),Pr(o)));continue}if("svgOrigin"===c){oe(t,o,1,y,0,this);continue}if(c in Mr){ye(this,v,c,h,_?ma(h,_+o):o);continue}if("smoothOrigin"===c){_d(this,v,"smooth",v.smooth,o);continue}if("force3D"===c){v[c]=o;continue}if("transform"===c){Ae(this,o,t);continue}}}else c in k||(c=yr(c)||c);if(m||(u||0===u)&&(h||0===h)&&!pr.test(o)&&c in k)u=u||0,(d=(s+"").substr((h+"").length))!==(p=_a(o)||(c in Y.units?Y.units[c]:d))&&(h=ce(t,c,s,p)),this._pt=new we(this._pt,m?v:k,c,h,(_?ma(h,_+u):u)-h,m||"px"!==p&&"zIndex"!==c||!1===e.autoRound?xd:Bd),this._pt.u=p||0,m&&w!==o?(this._pt.b=s,this._pt.e=w,this._pt.r=Ad):d!==p&&"%"!==p&&(this._pt.b=s,this._pt.r=zd);else if(c in k)ee.call(this,t,c,s,_?_+o:o);else if(c in t)this.add(t,c,s||t[c],_?_+o:o,n,a);else if("parseTransform"!==c){S(c,o);continue}m||(c in k?b.push(c,0,k[c]):"function"==typeof t[c]?b.push(c,2,t[c]()):b.push(c,1,s||t[c])),x.push(c)}T&&be(this)},render:function render(t,e){if(e.tween._time||!je())for(var r=e._pt;r;)r.r(t,r.d),r=r._next;else e.styles.revert()},get:wr,aliases:_r,getSetter:function getSetter(t,e,r){var i=_r[e];return i&&i.indexOf(",")<0&&(e=i),e in ur&&e!==gr&&(t._gsap.x||wr(t,"x"))?r&&Ye===r?"scale"===e?Hd:Gd:(Ye=r||{})&&("scale"===e?Id:Jd):t.style&&!u(t.style[e])?Ed:~e.indexOf("-")?Fd:ue(t,e)},core:{_removeProperty:$d,_getMatrix:ne}};Fe.utils.checkPrefix=yr,Fe.core.getStyleSaver=Pd,Ir=ja((Fr="x,y,z,scale,scaleX,scaleY,xPercent,yPercent")+","+(Lr="rotation,rotationX,rotationY,skewX,skewY")+",transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",function(t){ur[t]=1}),ja(Lr,function(t){Y.units[t]="deg",Mr[t]=1}),_r[Ir[13]]=Fr+","+Lr,ja("0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",function(t){var e=t.split(":");_r[e[1]]=Ir[e[0]]}),ja("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(t){Y.units[t]="px"}),Fe.registerPlugin(Br);var Nr=Fe.registerPlugin(Br)||Fe,Ur=Nr.core.Tween;e.Back=rr,e.Bounce=nr,e.CSSPlugin=Br,e.Circ=or,e.Cubic=Qe,e.Elastic=er,e.Expo=sr,e.Linear=He,e.Power0=qe,e.Power1=Xe,e.Power2=Ge,e.Power3=Ze,e.Power4=We,e.Quad=$e,e.Quart=Je,e.Quint=Ke,e.Sine=ar,e.SteppedEase=ir,e.Strong=tr,e.TimelineLite=Gt,e.TimelineMax=Gt,e.TweenLite=te,e.TweenMax=Ur,e.default=Nr,e.gsap=Nr;if (typeof(window)==="undefined"||window!==e){Object.defineProperty(e,"__esModule",{value:!0})} else {delete e.default}});



/* ================= ZzFX v1.4.0 (single-file, MIT) embedded ================= */
/*

ZzFX - Zuper Zmall Zound Zynth v1.4.0 by Frank Force
https://github.com/KilledByAPixel/ZzFX

ZzFX Features

- Tiny synth engine with 20 controllable parameters.
- Play sounds via code, no need for sound assed files!
- Compatible with most modern web browsers.
- Small code footprint, the micro version is under 1 kilobyte.
- Can produce a huge variety of sound effect types.
- Sounds can be played with a short call. zzfx(...[,,.1,,9])
- A small bit of randomness appied to sounds when played.
- Use ZZFX.GetNote to get frequencies on a standard diatonic scale.
- Sounds can be saved out as wav files for offline playback.
- No additional libraries or dependencies are required.

*/
/*

  ZzFX MIT License
  
  Copyright (c) 2019 - Frank Force
  
  Permission is hereby granted, free of charge, to any person obtaining a copy
  of this software and associated documentation files (the "Software"), to deal
  in the Software without restriction, including without limitation the rights
  to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
  copies of the Software, and to permit persons to whom the Software is
  furnished to do so, subject to the following conditions:
  
  The above copyright notice and this permission notice shall be included in all
  copies or substantial portions of the Software.
  
  THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
  IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
  FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
  AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
  LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
  OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
  SOFTWARE.
  
*/

/* (c) ZzFX by Frank Force, MIT License - https://github.com/KilledByAPixel/ZzFX */

// play a zzfx sound
function zzfx(...parameters) { return ZZFX.play(...parameters) }

///////////////////////////////////////////////////////////////////////////////
// ZZFX API for playing sounds
const ZZFX =
{
    // master volume scale
    volume: .3,
    
    // sample rate for audio
    sampleRate: 44100,
    
    // create shared audio context
    audioContext: new AudioContext,

    // play a sound from zzfx paramerters
    play: function(...parameters)
    {
        // build samples and start sound
        return this.playSamples([this.buildSamples(...parameters)]);
    },

    // play an array of samples
    playSamples: function(sampleChannels, volumeScale=1, rate=1, pan=0, loop=false)
    {
        // create buffer and source
        const channelCount = sampleChannels.length;
        const sampleLength = sampleChannels[0].length;
        const buffer = this.audioContext.createBuffer(channelCount, sampleLength, this.sampleRate);
        const source = this.audioContext.createBufferSource();

        // copy samples to buffer and setup source
        sampleChannels.forEach((c,i)=> buffer.getChannelData(i).set(c));
        source.buffer = buffer;
        source.playbackRate.value = rate;
        source.loop = loop;

        // create and connect gain node
        const gainNode = this.audioContext.createGain();
        gainNode.gain.value = this.volume*volumeScale;
        gainNode.connect(this.audioContext.destination);
        source.gainNode = gainNode; // expose so callers can adjust or fade

        // connect source to stereo panner and gain
        const pannerNode = new StereoPannerNode(this.audioContext, {'pan':pan});
        source.connect(pannerNode).connect(gainNode);
        source.start();

        // return sound
        return source;
    },

    // build an array of samples
    buildSamples: function
    (
        volume = 1, 
        randomness = .05,
        frequency = 220,
        attack = 0,
        sustain = 0,
        release = .1,
        shape = 0,
        shapeCurve = 1,
        slide = 0, 
        deltaSlide = 0, 
        pitchJump = 0, 
        pitchJumpTime = 0, 
        repeatTime = 0, 
        noise = 0,
        modulation = 0,
        bitCrush = 0,
        delay = 0,
        sustainVolume = 1,
        decay = 0,
        tremolo = 0,
        filter = 0
    )
    {
        // init parameters
        let sampleRate = this.sampleRate,
            PI2 = Math.PI*2, 
            abs = Math.abs, 
            sign = v => v<0?-1:1, 
            startSlide = slide *= 500 * PI2 / sampleRate / sampleRate,
            startFrequency = frequency *= 
                (1 + randomness*2*Math.random() - randomness) * PI2 / sampleRate,
            modOffset = 0, // modulation offset  
            repeat = 0,    // repeat offset
            crush = 0,     // bit crush offset
            jump = 1,      // pitch jump timer
            length,        // sample length
            b,             // sample buffer
            t = 0,         // sample time
            i = 0,         // sample index 
            s = 0,         // sample value
        f,             // wave frequency

        // biquad LP/HP filter
        quality = 2, w = PI2 * abs(filter) * 2 / sampleRate,
        cos = Math.cos(w), alpha = Math.sin(w) / 2 / quality,
        a0 = 1 + alpha, a1 = -2*cos / a0, a2 = (1 - alpha) / a0,
        b0 = (1 + sign(filter) * cos) / 2 / a0, 
        b1 = -(sign(filter) + cos) / a0, b2 = b0,
        x2 = 0, x1 = 0, y2 = 0, y1 = 0;

        // scale by sample rate
        const minAttack = 9; // prevent pop if attack is 0
        attack = attack * sampleRate || minAttack;
        decay *= sampleRate;
        sustain *= sampleRate;
        release *= sampleRate;
        delay *= sampleRate;
        deltaSlide *= 500 * PI2 / sampleRate**3;
        modulation *= PI2 / sampleRate;
        pitchJump *= PI2 / sampleRate;
        pitchJumpTime *= sampleRate;
        repeatTime = repeatTime * sampleRate | 0;

        // allocate the full sample buffer up front, much faster than growing an array
        length = attack + decay + sustain + release + delay | 0;
        b = new Float32Array(length > 0 ? length : 0);

        // generate waveform
        for(; i < length; b[i++] = s * volume)                 // sample
        {
            if (!(++crush%(bitCrush*100|0)))                   // bit crush
            {
                s = shape? shape>1? shape>2? shape>3? shape>4? // wave shape
                    (t/PI2%1 < shapeCurve/2? 1 : -1) :         // 5 square duty
                    Math.sin(t**3) :                           // 4 noise
                    Math.max(Math.min(Math.tan(t),1),-1):      // 3 tan
                    1-(2*t/PI2%2+2)%2:                         // 2 saw
                    1-4*abs(Math.round(t/PI2)-t/PI2):          // 1 triangle
                    Math.sin(t);                               // 0 sin

                s = (repeatTime ?
                        1 - tremolo + tremolo*Math.sin(PI2*i/repeatTime) // tremolo
                        : 1) *
                    (shape>4?s:sign(s)*abs(s)**shapeCurve) * // shape curve
                    (i < attack ? i/attack :                 // attack
                    i < attack + decay ?                     // decay
                    1-((i-attack)/decay)*(1-sustainVolume) : // decay falloff
                    i < attack  + decay + sustain ?          // sustain
                    sustainVolume :                          // sustain volume
                    i < length - delay ?                     // release
                    (length - i - delay)/release *           // release falloff
                    sustainVolume :                          // release volume
                    0);                                      // post release

                s = delay ? s/2 + (delay > i ? 0 :           // delay
                    (i<length-delay? 1 : (length-i)/delay) * // release delay 
                    b[i-delay|0]/2/volume) : s;              // sample delay

                if (filter)                                  // apply filter
                    s = y1 = b2*x2 + b1*(x2=x1) + b0*(x1=s) - a2*y2 - a1*(y2=y1);
            }

            f = (frequency += slide += deltaSlide) *// frequency
                Math.cos(modulation*modOffset++);   // modulation
            t += f + f*noise*(i*i*PI2%2-1);         // noise

            if (jump && ++jump > pitchJumpTime)     // pitch jump
            { 
                frequency += pitchJump;             // apply pitch jump
                startFrequency += pitchJump;        // also apply to start
                jump = 0;                           // stop pitch jump time
            } 

            if (repeatTime && !(++repeat % repeatTime)) // repeat
            { 
                frequency = startFrequency;   // reset frequency
                slide = startSlide;           // reset slide
                jump ||= 1;                   // reset pitch jump time
            }
        }

        return b; // return sample buffer
    },

    // get frequency of a musical note on a diatonic scale
    getNote: function(semitoneOffset=0, rootNoteFrequency=440)
    {
        return rootNoteFrequency * 2**(semitoneOffset/12);
    }
}

///////////////////////////////////////////////////////////////////////////////
// Sound object that can precache and play ZZFX sounds
class ZZFXSound
{
    constructor(zzfxSound=[])
    {
        this.zzfxSound = zzfxSound;
        
        // extract randomness parameter from zzfxSound
        this.randomness = zzfxSound[1] != undefined ? zzfxSound[1] : .05;
        zzfxSound[1] = 0; // generate without frequency randomness
        
        // cache the sound samples
        this.samples = ZZFX.buildSamples(...zzfxSound);
    }

    play(volume=1, pitch=1, randomnessScale=1, pan=0, loop=false)
    {
        if (!this.samples) return;

        // play the sound
        const playbackRate = pitch + pitch * this.randomness*randomnessScale*(Math.random()*2-1);
        this.source = ZZFX.playSamples([this.samples], volume, playbackRate, pan, loop);
        return this.source;
    }
}

/* ================= end ZzFX ================= */
var cv=document.getElementById('game'), ctx=cv.getContext('2d');
var W=960,H=540, GROUND=462;
ctx.imageSmoothingEnabled=false;
/* Fixed 16:9 stage: the logical resolution is locked to W=960 x H=540 and
   the stage is the largest 16:9 rect that fits the viewport, centred, with
   black bars filling the rest. fitCanvas publishes the stage rect as CSS
   variables (--stage-w/h/left/top/bottom) so the HUD, chips and touch
   controls all stay inside the stage; the canvas backing store matches the
   stage's on-screen size (x devicePixelRatio, capped at 2). Physics /
   GROUND / platform data never change. draw() applies viewScale per frame. */
var viewScale=1;
function fitCanvas(){
  var vw=window.innerWidth||960, vh=window.innerHeight||540;
  var dpr=Math.min(2,window.devicePixelRatio||1);
  var scale=Math.min(vw/960, vh/540);
  var sw=Math.max(160,Math.round(960*scale)), sh=Math.max(90,Math.round(540*scale));
  var sl=Math.round((vw-sw)/2), st=Math.round((vh-sh)/2), sb=Math.max(0,vh-st-sh);
  var rs=document.documentElement.style;
  rs.setProperty('--stage-w',sw+'px'); rs.setProperty('--stage-h',sh+'px');
  rs.setProperty('--stage-left',sl+'px'); rs.setProperty('--stage-top',st+'px');
  rs.setProperty('--stage-bottom',sb+'px');
  cv.width=Math.round(sw*dpr); cv.height=Math.round(sh*dpr);
  viewScale=cv.height/H;
  W=960;
}
fitCanvas();
window.addEventListener('resize',fitCanvas);
window.addEventListener('orientationchange',function(){ setTimeout(fitCanvas,80); });

/* ---------- utils ---------- */
function rnd(a,b){return a+srand()*(b-a)}
function irnd(a,b){return Math.floor(rnd(a,b+1))}
function pick(arr){return arr[Math.floor(srand()*arr.length)]}
function clamp(v,a,b){return v<a?a:(v>b?b:v)}
function overlap(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
/* ================= v2 plugin batch : seedrandom / WFC / EasyStar / GSAP / simplex-noise =================
   Libraries embedded above (no CDN): seedrandom (Math.seedrandom, MIT,
   David Bau), EasyStar.js 0.4.4 A* (MIT, Bryce Neal), GSAP core (menu/UI
   layer only). createNoise2D below is a JS port of Jonas Wagner's
   simplex-noise 2D algorithm (MIT). WFC generator is an original JS
   implementation of the WaveFunctionCollapse tiled-model idea (after
   mxgmn/WaveFunctionCollapse, SimpleTiledModel adjacency collapse). */

/* ---------- [1] seedrandom : seeded runs ----------
   Two independent seeded streams, both derived from the run seed:
   - GEN stream: every generation-side roll (terrain choice + layout,
     monster kinds/positions/levels, chest kinds, drops, chest rewards,
     3-choice upgrades, shop offers/star-ups). genStage / killEnemy /
     openChest / showUpgradeChoices / openShop run with _genPhase=true,
     so the SAME seed always produces the SAME generation sequence no
     matter how the player fights (combat rolls can't perturb it).
   - FX stream: combat-time rolls (damage variance, crits, AI jitter)
     and in-run visual jitter that goes through rnd/irnd/pick.
   NOT routed (documented exclusions): ZzFX audio randomness (its own
   Math.random inside the synth), the seed-string generator for random
   starts, and menu backdrop before a run starts. Everything else that
   decides gameplay outcomes goes through srand(). */
var runSeedStr='', _genGen=null, _fxGen=null, _genCalls=0, _fxCalls=0, _genPhase=false;
/* v6 fixed first stage: stage 1 of every run (incl. death restarts) is
   generated from this constant seed, so its terrain + monster layout are
   identical every time. Stages 2+ draw from the run seed as before. */
var FIRST_STAGE_SEED='长夜巡星:第一境:固定首图';
var pendingSeedStr=null, lastGenKind='legacy', lastFingerprint='';
var wfcStats={attempts:0,success:0,fallback:0};
var pathStats={computes:0,fails:0,stucks:0,fallbacks:0};
function makeSeededGen(str){
  try{ if(Math.seedrandom){ var _sr=Math.seedrandom; return _sr(String(str)); } }catch(e){} /* detached call: Math.seedrandom(x) as a method would replace Math.random and return the seed instead of a generator */
  var h=2166136261; str=String(str);
  for(var i=0;i<str.length;i++){ h^=str.charCodeAt(i); h=Math.imul(h,16777619); }
  var s=(h>>>0)||0x9e3779b9;
  return function(){ s=(Math.imul(s,1664525)+1013904223)>>>0; return s/4294967296; };
}
function srand(){
  if(_genPhase){ _genCalls++; return _genGen?_genGen():Math.random(); }
  _fxCalls++; return _fxGen?_fxGen():Math.random();
}
function setRunSeed(str, resumeGen, resumeFx){
  runSeedStr=String(str==null?'':str).slice(0,64)||'Long Night Star Patrol';
  _genGen=makeSeededGen(runSeedStr+':gen');
  _fxGen=makeSeededGen(runSeedStr+':fx');
  _genCalls=0; _fxCalls=0;
  var g=Math.min(Math.max(0,resumeGen|0),400000), f=Math.min(Math.max(0,resumeFx|0),400000), i;
  for(i=0;i<g;i++){ _genGen(); _genCalls++; }
  for(i=0;i<f;i++){ _fxGen(); _fxCalls++; }
  initStageNoise(); updateSeedUI(); updateV2Debug();
}
function randomSeedString(){ return 'R'+Date.now().toString(36).toUpperCase()+'-'+Math.floor(Math.random()*900000+100000); }
function dailySeedString(){ var d=new Date(); function p2(n){ return (n<10?'0':'')+n; } return 'DAILY-'+d.getFullYear()+'-'+p2(d.getMonth()+1)+'-'+p2(d.getDate()); }
function updateSeedUI(){
  var st=document.getElementById('seedText'); if(st){ st.textContent=runSeedStr.length>16?runSeedStr.slice(0,16)+'…':runSeedStr; st.title='Current seed:'+runSeedStr+'(tap copy beside the seed field on the start page to share it)'; }
  var cs=document.getElementById('curSeedTxt'); if(cs) cs.textContent=runSeedStr;
  var di=document.getElementById('dailySeedTxt'); if(di) di.textContent='Today\'s daily seed:'+dailySeedString();
}
function stageFingerprint(){
  var s='seed='+runSeedStr+'|stage='+stage+'|gen='+lastGenKind+'|';
  platforms.forEach(function(pl){ if(!pl.ground) s+=pl.x+','+pl.y+','+pl.w+';'; });
  s+='|';
  enemies.forEach(function(e){ s+=e.kind+'@'+Math.round(e.x)+','+e.lv+';'; });
  s+='|';
  if(typeof npcs!=='undefined'&&npcs) npcs.forEach(function(n){ s+=n.type+'@'+Math.round(n.x)+';'; });
  s+='|';
  chests.forEach(function(c){ s+=c.kind+'@'+Math.round(c.x)+';'; });
  var h=2166136261;
  for(var i=0;i<s.length;i++){ h^=s.charCodeAt(i); h=Math.imul(h,16777619); }
  return ('0000000'+(h>>>0).toString(16)).slice(-8);
}
function updateV2Debug(){
  try{
    window.__v2={seed:runSeedStr,genCalls:_genCalls,fxCalls:_fxCalls,genKind:lastGenKind,fingerprint:lastFingerprint,wfc:wfcStats,path:pathStats};
    window.__v2Test={makeSeededGen:makeSeededGen,wfcGenerate:wfcGenerate,platformsReachable:platformsReachable,createNoise2D:createNoise2D,stageFingerprint:function(){return lastFingerprint;},validateConnectivity:validateConnectivity,sceneFX:sceneFX,getPuzzle:function(){return puzzle;},getProps:function(){return {movers:movers.length,springs:springs.length,vents:vents.length,vines:vines.length,tpads:tpads.length,zips:zips.length,crackPlats:crackPlats.length,gatePlats:gatePlats.length,barrels:barrels.length,healWells:healWells.length,boostRings:boostRings.length,blocks:blocks.length,cloudPlats:cloudPlats.length,windZones:windZones.length,puddleZones:puddleZones.length};},sampleRun:sampleRunImpl,charAudit:(typeof charFrameAudit==='function'?charFrameAudit:null),animAudit:(typeof charAnimAudit==='function'?charAnimAudit:null)};
    /* live positions for automated regression steering (read-only getters) */
    Object.defineProperty(window.__v2,'foes',{configurable:true,get:function(){ return enemies.map(function(e){ return {k:e.kind,x:Math.round(e.x+e.w/2),y:Math.round(e.y)}; }); }});
    Object.defineProperty(window.__v2,'px',{configurable:true,get:function(){ return P?Math.round(P.x+P.w/2):0; }});
    Object.defineProperty(window.__v2,'py',{configurable:true,get:function(){ return P?Math.round(P.y):0; }});
  }catch(e){}
}

/* ---------- [5] simplex-noise : decoration layer only ----------
   Port of Jonas Wagner's simplex-noise createNoise2D (MIT). Used ONLY
   for visuals: star field placement, parallax hill silhouettes, fog
   blobs/drift. It never touches platforms, collision or gameplay data.
   The noise instance is re-seeded per (run seed, stage) from its own
   stream, so decoration is reproducible without consuming the GEN or
   FX gameplay streams. */
function createNoise2D(random){
  random=random||Math.random;
  var p=new Uint8Array(256), perm=new Uint8Array(512), i;
  for(i=0;i<256;i++) p[i]=i;
  for(i=255;i>0;i--){ var n=Math.floor(random()*(i+1)), q=p[i]; p[i]=p[n]; p[n]=q; }
  for(i=0;i<512;i++) perm[i]=p[i&255];
  var grad2=[[1,1],[-1,1],[1,-1],[-1,-1],[1,0],[-1,0],[0,1],[0,-1],[1,0],[-1,0],[0,1],[0,-1]];
  var pgx=new Float64Array(512), pgy=new Float64Array(512);
  for(i=0;i<512;i++){ var g=grad2[perm[i]%12]; pgx[i]=g[0]; pgy[i]=g[1]; }
  var F2=0.5*(Math.sqrt(3)-1), G2=(3-Math.sqrt(3))/6;
  return function(xin,yin){
    var n0=0,n1=0,n2=0;
    var s=(xin+yin)*F2, ii0=Math.floor(xin+s), jj0=Math.floor(yin+s);
    var t=(ii0+jj0)*G2, x0=xin-(ii0-t), y0=yin-(jj0-t);
    var i1,j1; if(x0>y0){ i1=1; j1=0; } else { i1=0; j1=1; }
    var x1=x0-i1+G2, y1=y0-j1+G2, x2=x0-1+2*G2, y2=y0-1+2*G2;
    var ii=ii0&255, jj=jj0&255, t0,t1,t2,idx;
    t0=0.5-x0*x0-y0*y0; if(t0>=0){ t0*=t0; idx=ii+perm[jj]; n0=t0*t0*(pgx[idx]*x0+pgy[idx]*y0); }
    t1=0.5-x1*x1-y1*y1; if(t1>=0){ t1*=t1; idx=ii+i1+perm[jj+j1]; n1=t1*t1*(pgx[idx]*x1+pgy[idx]*y1); }
    t2=0.5-x2*x2-y2*y2; if(t2>=0){ t2*=t2; idx=ii+1+perm[jj+1]; n2=t2*t2*(pgx[idx]*x2+pgy[idx]*y2); }
    return 70*(n0+n1+n2);
  };
}
var stageNoise=null, fogBlobs=[];
function initStageNoise(){
  try{ stageNoise=createNoise2D(makeSeededGen(runSeedStr+':deco:'+stage)); }catch(e){ stageNoise=null; }
  fogBlobs=[];
  if(stageNoise){
    for(var i=0;i<7;i++){
      var fx=stageNoise(i*1.73,4.2), fy=stageNoise(9.1,i*2.31);
      fogBlobs.push({bx:(i+0.5)/7+fx*0.05, y:110+((fy*0.5+0.5)*230), r:120+((stageNoise(i*0.91,7.7)*0.5+0.5)*150), ph:i*1.37});
    }
  }
}
function genStarsNoise(wW){
  var out=[];
  if(!stageNoise){ for(var i=0;i<26;i++) out.push({x:rnd(0,wW),y:rnd(10,180),s:irnd(1,3)}); return out; }
  var tries=0;
  while(out.length<26&&tries<160){
    tries++;
    var x=((tries*97)%Math.max(200,wW))+stageNoise(tries*0.37,1.1)*60;
    var y=14+((stageNoise(3.3,tries*0.53)*0.5+0.5)*160);
    if(stageNoise(x*0.006,8.8)<-0.25) continue; /* noise threshold carves clusters & voids */
    out.push({x:clamp(x,4,wW-4), y:clamp(y,8,190), s:stageNoise(tries*1.31,5.5)>0.45?3:(stageNoise(tries*0.77,6.1)>0?2:1)});
  }
  return out;
}

/* ---------- [2] WaveFunctionCollapse terrain (normal stages) ----------
   Tiled model: each row of the level is a strip of cells; a cell is one
   of E(empty) M(mid) L(left end) R(right end) S(single). Adjacency:
   L->M|R, M->M|R, R->E|L|S, E->E|L|S, S->E|L|S, and a row may not start
   with M or R. Collapse = repeatedly pick the lowest-entropy cell,
   choose a weighted tile from the GEN stream, then arc-consistency
   propagation; a contradiction fails the attempt. Rows sit at
   GROUND-126 / -252 / -378 (126px rises, inside the 150px single-jump
   standard). After generation, platformsReachable() must pass (BFS over
   platform nodes; an up-step needs rise<=150px and horizontal
   gap<=225px, drops are free; portal platform reachable AND >=70% of
   platforms reachable), otherwise re-roll (max 8 attempts per stage,
   continuing the GEN sequence), then fall back to the legacy generator.
   Boss stages never come here — they keep their LDtk arenas. */
var WFC_ROWS_Y=null; /* set per call from GROUND */
var WFC_RIGHT={0:[0,2,4],1:[1,3],2:[1,3],3:[0,2,4],4:[0,2,4]};
function wfcGenerate(wW){
  var cell=84, x0=420;
  var cols=Math.max(8,Math.floor((wW-560)/cell));
  var rowYs=[GROUND-126,GROUND-252,GROUND-378];
  var allPlats=[];
  for(var r=0;r<3;r++){
    /* v2.0: complexity scales with stage — early stages may skip the top
       row and run sparser; later stages run denser on all three rows. */
    if(r===2&&stage<3&&srand()<0.5) continue;
    var density=Math.min(0.85,((r===0)?0.62:(r===1?0.5:0.4))*(stage<3?0.8:(stage<8?1:1.15)));
    var weights=(r===2)?[54,15,11,11,9]:[40,20,14,14,12];
    var dom=[], c, t;
    for(c=0;c<cols;c++){ var d=[0,1,2,3,4]; if(c===0) d=[0,2,4]; dom.push(d); }
    var collapsed=new Array(cols), ci;
    for(ci=0;ci<cols;ci++) collapsed[ci]=-1;
    var fail=false, guard=0;
    while(!fail&&guard++<cols*4){
      var best=-1,bestSize=99;
      for(c=0;c<cols;c++){ if(collapsed[c]<0&&dom[c].length<bestSize){ bestSize=dom[c].length; best=c; } }
      if(best<0) break;
      if(bestSize===0){ fail=true; break; }
      var dmn=dom[best], tot=0, wi;
      for(wi=0;wi<dmn.length;wi++) tot+=weights[dmn[wi]];
      var roll=srand()*tot, chosen=dmn[0];
      for(wi=0;wi<dmn.length;wi++){ roll-=weights[dmn[wi]]; if(roll<=0){ chosen=dmn[wi]; break; } }
      /* keep the row near its target density: bias empties late if too dense */
      collapsed[best]=chosen;
      /* arc-consistency propagation (horizontal neighbours only);
         only already-collapsed cells constrain their neighbours */
      var queue=[best];
      while(queue.length){
        var cur=queue.shift(); if(collapsed[cur]<0) continue;
        [-1,1].forEach(function(off){
          var nb=cur+off; if(nb<0||nb>=cols||collapsed[nb]>=0) return;
          var nd=dom[nb].filter(function(tile){
            return off===1 ? (WFC_RIGHT[collapsed[cur]].indexOf(tile)>=0) : (WFC_RIGHT[tile].indexOf(collapsed[cur])>=0);
          });
          if(nd.length!==dom[nb].length){ dom[nb]=nd; if(nd.length===0) fail=true; else queue.push(nb); }
        });
      }
      /* also prune domains next to collapsed cells once more */
      for(c=0;c<cols;c++){
        if(collapsed[c]>=0) continue;
        var nd2=dom[c].filter(function(tile){
          if(c>0&&collapsed[c-1]>=0&&WFC_RIGHT[collapsed[c-1]].indexOf(tile)<0) return false;
          if(c<cols-1&&collapsed[c+1]>=0&&WFC_RIGHT[tile].indexOf(collapsed[c+1])<0) return false;
          return true;
        });
        if(nd2.length===0){ fail=true; break; }
        dom[c]=nd2;
      }
    }
    if(fail) return null;
    for(c=0;c<cols;c++) if(collapsed[c]<0) collapsed[c]=dom[c].length?dom[c][0]:0;
    /* density trim: if far above target, empty out random middles */
    var filled=0; for(c=0;c<cols;c++) if(collapsed[c]!==0) filled++;
    var target=Math.round(cols*density);
    var trimGuard=0;
    while(filled>target+3&&trimGuard++<cols*2){
      var tc=Math.floor(srand()*cols);
      if(collapsed[tc]===1){ collapsed[tc]=3; if(tc+1<cols&&collapsed[tc+1]===1) collapsed[tc+1]=2; filled--; }
    }
    /* build rects from runs; drop unterminated runs (ending in L or M) */
    var runStart=-1;
    for(c=0;c<=cols;c++){
      var tile=(c<cols)?collapsed[c]:0;
      if(tile!==0&&runStart<0) runStart=c;
      if((tile===0||c===cols)&&runStart>=0){
        var lastTile=collapsed[c-1];
        if(lastTile===3||lastTile===4){
          var rx=x0+runStart*cell, rw=(c-runStart)*cell;
          if(rw>=96) allPlats.push({x:rx,y:rowYs[r],w:rw,h:21,wfc:true});
        }
        runStart=-1;
      }
    }
  }
  return allPlats;
}
function platformsReachable(plats,wW,portalPlat){
  var nodes=[{x:-60,y:GROUND,w:wW+120,h:78,ground:true}].concat(plats);
  if(portalPlat) nodes.push(portalPlat);
  var n=nodes.length, vis=new Array(n), i, j;
  for(i=0;i<n;i++) vis[i]=false;
  vis[0]=true; var queue=[0];
  function gapX(a,b){ return Math.max(0, Math.max(a.x,b.x)-Math.min(a.x+a.w,b.x+b.w)); }
  while(queue.length){
    var cur=nodes[queue.shift()];
    for(j=0;j<n;j++){
      if(vis[j]) continue;
      var b=nodes[j], rise=cur.y-b.y; /* >0 when b is higher */
      if(rise>150) continue; /* up-step beyond single jump */
      if(gapX(cur,b)>225) continue;
      vis[j]=true; queue.push(j);
    }
  }
  var portalOk=portalPlat?vis[n-1]:true;
  var total=plats.length, reached=0;
  for(i=0;i<plats.length;i++) if(vis[i+1]) reached++;
  return portalOk&&(total===0||(reached/total)>=0.7);
}
function reachableSubset(plats,wW,portalPlat){
  /* BFS from the ground node; returns the reachable platforms (portal
     platform must be reachable) or null when too little survives. */
  var nodes=[{x:-60,y:GROUND,w:wW+120,h:78,ground:true}].concat(plats);
  if(portalPlat) nodes.push(portalPlat);
  var n=nodes.length, vis=new Array(n), i, j;
  for(i=0;i<n;i++) vis[i]=false;
  vis[0]=true; var queue=[0];
  function gapX(a,b){ return Math.max(0, Math.max(a.x,b.x)-Math.min(a.x+a.w,b.x+b.w)); }
  while(queue.length){
    var cur=nodes[queue.shift()];
    for(j=0;j<n;j++){
      if(vis[j]) continue;
      var b=nodes[j];
      if(cur.y-b.y>150) continue;
      if(gapX(cur,b)>225) continue;
      vis[j]=true; queue.push(j);
    }
  }
  if(portalPlat&&!vis[n-1]) return null;
  var kept=[];
  for(i=0;i<plats.length;i++) if(vis[i+1]) kept.push(plats[i]);
  if(kept.length<3||kept.length<Math.ceil(plats.length*0.5)) return null;
  return kept;
}
function tryWFCPlatforms(wW){
  var portalPlat={x:wW-300,y:GROUND-144,w:225,h:24};
  for(var a=0;a<8;a++){
    wfcStats.attempts++;
    var plats=null;
    try{ plats=wfcGenerate(wW); }catch(e){ plats=null; }
    if(plats&&plats.length>=3){
      var kept=reachableSubset(plats,wW,portalPlat);
      if(kept){
        wfcStats.success++;
        kept.push(portalPlat);
        return kept;
      }
    }
  }
  wfcStats.fallback++;
  return null;
}

/* ---------- [3] EasyStar A* monster pathfinding ----------
   The platform set is rasterised into a 45px grid: a cell is walkable
   when it is the standing cell of a platform top; the two edge columns
   of every platform are also walkable from that platform down to the
   ground row (jump/fall shafts — monsters jump up to ~150px and fall
   freely, matching their physics). EasyStar (embedded, sync mode)
   searches this grid. Steering is an OVERRIDE applied just before
   phys() in the ground/ranged branches, only while the enemy is on the
   ground and not mid special-move (charge/lunge phases keep their
   original logic), and only when a flat direct chase won't do (player
   on another level, or a gap between). Throttling: each enemy
   re-paths at most every 0.35-0.6s (staggered per enemy), at most 3
   path computations per frame, queue capped. Stuck detection: an
   aggroed ground enemy that moves <3px in 2s drops to the legacy
   chase for 1.5s and clears its path. Any failure (no grid, no path,
   exception) silently falls back to the original movement — monsters
   never freeze and no numbers/skills change. Bosses keep their
   original arena AI (charges + skills), flying monsters keep direct
   flight plus cover-pillar avoidance in their own branch. */
var NAVC=45, navGridArr=null, navCols=0, navRows=0, _es=null, pathQueue=[];
function buildNavGrid(){
  navGridArr=null; _es=null;
  try{
    navRows=Math.ceil(H/NAVC); navCols=Math.max(4,Math.ceil(worldW/NAVC));
    var g=[], r, c;
    for(r=0;r<navRows;r++){ var row=[]; for(c=0;c<navCols;c++) row.push(1); g.push(row); }
    var groundRow=Math.floor((GROUND-2)/NAVC);
    platforms.forEach(function(pl){
      var rr=Math.floor((pl.y-2)/NAVC); if(rr<0||rr>=navRows) return;
      var c0=Math.max(0,Math.floor(pl.x/NAVC)), c1=Math.min(navCols-1,Math.floor((pl.x+Math.max(1,pl.w)-1)/NAVC));
      for(c=c0;c<=c1;c++) g[rr][c]=0;
      [c0,c1].forEach(function(ec){ for(var r2=rr;r2<=groundRow;r2++) g[r2][ec]=0; });
    });
    navGridArr=g;
    if(typeof EasyStar!=='undefined'&&EasyStar&&EasyStar.js){
      _es=new EasyStar.js();
      _es.setGrid(g); _es.setAcceptableTiles([0]); _es.disableDiagonals();
      _es.setIterationsPerCalculation(4000); _es.enableSync();
    }
  }catch(e){ navGridArr=null; _es=null; }
}
function nearestWalkCell(gx,gy){
  if(!navGridArr) return null;
  gx=clamp(gx,0,navCols-1); gy=clamp(gy,0,navRows-1);
  if(navGridArr[gy][gx]===0) return {x:gx,y:gy};
  for(var rad=1;rad<=4;rad++){
    for(var dy=-rad;dy<=rad;dy++) for(var dx=-rad;dx<=rad;dx++){
      if(Math.max(Math.abs(dx),Math.abs(dy))!==rad) continue;
      var x=gx+dx, y=gy+dy;
      if(x>=0&&y>=0&&x<navCols&&y<navRows&&navGridArr[y][x]===0) return {x:x,y:y};
    }
  }
  return null;
}
function queuePathRequest(e,tx,ty){
  if(!_es||!navGridArr) return;
  for(var i=0;i<pathQueue.length;i++) if(pathQueue[i].e===e) return;
  if(pathQueue.length>=8) return;
  pathQueue.push({e:e,tx:tx,ty:ty});
}
function processPathQueue(){
  if(!_es||!navGridArr){ pathQueue.length=0; return; }
  var budget=3;
  while(pathQueue.length&&budget-->0){
    var q=pathQueue.shift(), e=q.e;
    if(!e||e.gone) continue;
    try{
      var sc=nearestWalkCell(Math.floor((e.x+e.w/2)/NAVC),Math.floor((e.y+e.h-2)/NAVC));
      var tc=nearestWalkCell(Math.floor(q.tx/NAVC),Math.floor((q.ty-2)/NAVC));
      if(!sc||!tc){ pathStats.fails++; e._pfOffT=Math.max(e._pfOffT||0,0.8); continue; }
      var done=false, result=null;
      _es.findPath(sc.x,sc.y,tc.x,tc.y,function(p){ done=true; result=p; });
      for(var k=0;k<3&&!done;k++) _es.calculate();
      pathStats.computes++;
      if(result&&result.length>1){
        e.path=result.map(function(n){ return {x:n.x*NAVC+NAVC/2, y:(n.y+1)*NAVC}; });
        e.pathI=1;
      } else { pathStats.fails++; e.path=null; e._pfOffT=Math.max(e._pfOffT||0,0.8); }
    }catch(err){ pathStats.fails++; e.path=null; }
  }
}
function pfSteer(e,dx,adx,dy,dt,ranged){
  if(e.kind==='boss'||!_es||!navGridArr) return null;
  if(e._pfOffT>0){ e._pfOffT-=dt; return null; }
  if(adx>645){ e.path=null; return null; }
  var feetY=e.y+e.h, pFeetY=P.y+P.h;
  if(!ranged&&Math.abs(dy)<69&&feetY>GROUND-51&&pFeetY>GROUND-51){ e.path=null; return null; } /* flat ground: direct chase is correct */
  if(ranged&&Math.abs(dy)<75&&adx>=225&&adx<=495){ e.path=null; return null; } /* already has a shooting position */
  if(e._stag===undefined) e._stag=(Math.abs(Math.round(e.x*0.37))%5)*0.07;
  e._pfT=(e._pfT||0)-dt;
  if(e._pfT<=0){ e._pfT=0.38+e._stag; queuePathRequest(e,P.x+P.w/2,pFeetY); }
  /* stuck detection */
  if(e.onGround){
    if(e._stuckX===undefined){ e._stuckX=e.x; e._stuckT=0; }
    if(Math.abs(e.x-e._stuckX)<5){ e._stuckT+=dt; } else { e._stuckX=e.x; e._stuckT=0; }
    if(e._stuckT>2){ e._stuckT=0; e._stuckX=e.x; e.path=null; e._pfOffT=1.5; pathStats.stucks++; pathStats.fallbacks++; return null; }
  }
  if(!e.path||e.pathI>=e.path.length) return null;
  var wp=e.path[e.pathI];
  var dxw=wp.x-(e.x+e.w/2), dyw=wp.y-feetY;
  if(Math.abs(dxw)<24&&Math.abs(dyw)<78){ e.pathI++; if(e.pathI>=e.path.length){ e.path=null; return null; } wp=e.path[e.pathI]; dxw=wp.x-(e.x+e.w/2); dyw=wp.y-feetY; }
  var dir=dxw>4?1:(dxw<-4?-1:(dx>0?1:-1));
  return {dir:dir, jump:dyw<-66};
}

/* ---------- [4] GSAP : menu/UI layer animation only ----------
   GSAP (embedded above) animates DOM panels, upgrade cards, coin
   numbers and button presses. The canvas combat loop never calls it.
   animOn honours prefers-reduced-motion by default and a manual toggle
   in the key-settings panel (persisted as pxRogue_anim_v1). When off
   (or if GSAP failed to load) every helper is a no-op and all UI keeps
   working — show() toggles visibility synchronously either way. */
var animOn=(function(){ try{ var v=localStorage.getItem('pxRogue_anim_v1'); if(v!==null) return v==='1'; }catch(e){} try{ return !(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e){ return true; } })();
function saveAnimPref(){ try{ localStorage.setItem('pxRogue_anim_v1',animOn?'1':'0'); }catch(e){} }
function uiPop(id){
  if(!animOn||!window.gsap) return;
  var el=document.getElementById(id); if(!el||el.classList.contains('hidden')) return;
  try{ gsap.fromTo(el,{opacity:0},{opacity:1,duration:0.2,ease:'power1.out',clearProps:'opacity'}); }catch(e){}
}
var _coinShown=null, _coinTween=null;
/* ================= end v2 plugin batch core ================= */


/* ---------- audio : ZzFX engine (MIT, github.com/KilledByAPixel/ZzFX) ----------
   All SFX are zzfx(...) parameter arrays: [volume, randomness, frequency, attack,
   sustain, release, shape, shapeCurve, slide, deltaSlide, pitchJump, pitchJumpTime,
   repeatTime, noise, modulation, bitCrush, delay, sustainVolume, decay, tremolo, filter]
   shape: 0 sine, 1 triangle, 2 saw, 3 tan, 4 noise, 5 square-duty.
   Hit sounds are LAYERED (2-3 zzfx calls per event) for a punchy impact feel. */
var soundOn=true;
ZZFX.volume=0.5;
function zzOK(){ if(!soundOn) return false; try{ if(ZZFX.audioContext.state==='suspended') ZZFX.audioContext.resume(); return true; }catch(e){ return false; } }
function Z(p,delayMs){ if(!zzOK()) return; var q=p.slice(); /* v1.7: every play gets a +-5% pitch/volume jitter so repeated hits never sound mechanical (audio randomness is outside the seed streams by design) */
  if(q[0]) q[0]=q[0]*(0.95+Math.random()*0.1);
  if(q[2]) q[2]=q[2]*(0.95+Math.random()*0.1);
  var play=function(){ try{ zzfx.apply(null,q); }catch(e){} }; if(delayMs) setTimeout(play,delayMs); else play(); }
/* compat shim: old beep(freq,dur,type,vol,slideHz) call sites now route through ZzFX */
function beep(f,d,type,v,slide){
  var shape=type==='sawtooth'?2:(type==='triangle'?1:(type==='sine'?0:5));
  Z([ (v||0.06)*9, .03, f, 0, d*0.55, d*0.45, shape, 1, slide? (slide/f)*1.1 : 0, 0,0,0,0, 0,0,0,0, 1, d*0.2 ]);
}
/* SFX refined pass (v3 audio): every preset re-tuned softer — high-frequency
   content pulled down (lower lowpass cutoffs, less bit-crush), sharp attack
   segments shortened, volumes trimmed ~15-25%, decay envelopes kept punchy
   but rounded. Trigger sites and the sound list are unchanged. */
var SFX={
  /* swing whoosh: filtered noise sweep down, cutoff lowered 1500->1150Hz base, LP tightened */
  swing:function(){ Z([1.25,.06,1150,0,.02,.11,4,1,-2.6,0,0,0,0,.85,0,0,0,1,.02,0,-900]); },
  heavySwing:function(){ Z([1.6,.05,780,0,.03,.17,4,1.3,-2,0,0,0,0,.95,0,.6,0,1,.03,0,-650]); Z([1,.04,170,0,.04,.12,2,1,-1.3],30); },
  bowShoot:function(){ Z([1.05,.08,700,0,.01,.08,4,1,-1.9,0,0,0,0,.7,0,0,0,1,.01,0,-1300]); },
  boltShoot:function(){ Z([1.3,.06,400,0,.01,.07,5,1.5,-1.1,0,0,0,0,.3,0,1.2,0,1,.01,0,-1500]); },
  magicShoot:function(){ Z([1.05,.04,620,0,.05,.15,0,1,1.5,0,300,.05,0,0,4,0,0,1,.04,0,-900]); },
  /* HIT (focus): noise crack (lightly crushed, lowpassed lower) + sine thump drop + soft click.
     Crit: crack kept distinct but tamed, deeper thump, delayed metallic ping at lower pitch/vol. */
  hit:function(crit){
    if(crit){
      Z([2.2,.08,270,0,.01,.09,4,1.6,-.6,0,0,0,0,.95,0,1.6,0,1,.01,0,1500]);
      Z([2.4,.04,205,0,.03,.15,0,1,-2.3]);
      Z([1.2,.05,500,0,0,.045,5,1,-1]);
      Z([1.25,.04,1180,0,.06,.15,5,1,-.5,0,590,.03],34);
      Z([.8,.05,2100,0,.02,.06,4,1,0,0,0,0,0,.7,0,0,0,1,0,0,2100],20);
    } else {
      Z([2,.1,195,0,.01,.085,4,1.8,-.9,0,0,0,0,.95,0,1.2,0,1,.01,0,820]);
      Z([2.2,.05,168,0,.03,.12,0,1,-2.1]);
      Z([1,.08,440,0,0,.035,5,1,-1.1]);
    }
  },
  whiff:function(){},
  hurt:function(){ Z([1.7,.07,145,0,.04,.16,2,1.15,-1.25]); Z([1.1,.09,280,0,.01,.07,4,1.4,-1,0,0,0,0,.85,0,0,0,1,0,0,520]); },
  coin:function(){ Z([1.15,.03,880,0,.05,.15,5,1,0,0,440,.055,0,0,0,0,0,1,.05,0,-2800]); },
  jump:function(){ Z([.95,.04,320,0,.04,.12,5,1,1.8,0,0,0,0,0,0,0,0,1,0,0,-2000]); },
  die:function(){ Z([1.8,.08,125,0,.04,.28,4,1.5,-1.5,0,0,0,0,.95,0,.6,0,1,.05,0,560]); Z([1,.04,500,0,.08,.22,2,1,-3.1],20); },
  up:function(){ Z([1,.03,523,0,.06,.12,5,1,0,0,0,0,0,0,0,0,0,1,0,0,-2600]); Z([1,.03,659,0,.06,.12,5,1,0,0,0,0,0,0,0,0,0,1,0,0,-2600],75); Z([1.1,.03,784,0,.08,.2,5,1,0,0,0,0,0,0,0,0,0,1,0,0,-2600],150); },
  portal:function(){ Z([1.2,.03,440,0,.14,.3,0,1,1.4,0,440,.13,0,0,3,0,.06,1,.06]); },
  boss:function(){ Z([2.3,.06,80,0,.22,.4,2,1.4,.7,0,0,0,0,.4,0,0,0,1,.08,0,-420]); Z([1.45,.04,190,0,.1,.28,5,1,-.4,0,0,0,0,0,0,0,0,1,0,0,-900],60); Z([1.45,.04,143,0,.1,.32,5,1,-.3,0,0,0,0,0,0,0,0,1,0,0,-900],210); },
  switchW:function(){ Z([.95,.05,600,0,.01,.05,5,1,1.1,0,0,0,0,0,0,0,0,1,0,0,-2400]); Z([.8,.05,900,0,.01,.06,5,1,.6,0,0,0,0,0,0,0,0,1,0,0,-2400],45); },
  pickupW:function(){ Z([1.1,.03,587,0,.06,.12,1,1]); Z([1.1,.03,880,0,.06,.14,1,1],70); Z([1.15,.03,1174,0,.09,.22,1,1],140); },
  save:function(){ Z([1,.03,784,0,.07,.16,0,1]); Z([1,.03,1046,0,.09,.24,0,1],80); },
  webHit:function(){ Z([.9,.07,480,0,.02,.11,4,1,-1,0,0,0,0,.75,0,0,0,1,0,0,-350]); },
  /* v1.7 layered pass: hit = transient crack + body resonance + tail.
     hitClass adds a per-weapon-family base layer on top of hit():
     metal (light sword) / blunt (great sword) / wood (bow & crossbow) /
     energy (staff). Crit adds one more high bright layer inside hit(). */
  hitClass:function(type,crit){
    this.hit(crit);
    if(type==='sword'){ Z([.7,.05,1560,0,.01,.05,5,1,-.8,0,0,0,0,0,0,0,0,1,0,0,-1800]); }
    else if(type==='great'){ Z([1.5,.05,92,0,.03,.16,0,1,-1.6]); Z([.8,.06,300,0,.01,.05,4,1,-1,0,0,0,0,.6,0,0,0,1,0,0,-700],10); }
    else if(type==='bow'||type==='crossbow'){ Z([1,.07,340,0,.01,.06,4,1.2,-1.2,0,0,0,0,.8,0,.8,0,1,.01,0,-900]); }
    else { Z([.8,.04,880,0,.02,.1,2,1,-2.2,0,0,0,0,0,3,0,0,1,.02,0,-1200]); }
    if(crit) Z([.55,.04,2350,0,.01,.05,5,1,-.4,0,0,0,0,0,0,0,0,1,0,0,2400],16);
  },
  skillCast:function(){ Z([.9,.04,392,0,.05,.14,5,1,.9,0,0,0,0,0,0,0,0,1,.03,0,-2000]); Z([.95,.04,587,0,.06,.16,5,1,.7,0,0,0,0,0,0,0,0,1,.03,0,-2000],60); Z([1,.04,880,0,.08,.22,0,1,.4,0,220,.06,0,0,2,0,0,1,.04],120); },
  npcTalk:function(){ Z([.8,.03,740,0,.04,.1,0,1]); Z([.8,.03,988,0,.05,.14,0,1],70); },
  drink:function(){ Z([.9,.05,300,0,.03,.07,0,1,-.8]); Z([.9,.05,360,0,.03,.08,0,1,-.6],85); Z([.85,.04,520,0,.05,.12,5,1,.5,0,0,0,0,0,0,0,0,1,.02,0,-2400],170); },
  tombBreak:function(){ Z([1.6,.09,240,0,.01,.12,4,1.4,-1.4,0,0,0,0,.95,0,1.8,0,1,.01,0,500]); Z([1.1,.06,130,0,.03,.18,0,1,-1.8]); Z([.7,.08,900,0,.01,.05,4,1,-2,0,0,0,0,.7,0,0,0,1,0,0,-600],25); },
  /* stone-block push feedback: short low gravel scrape (noise, lowpassed
     hard, quiet) retriggered while the block grinds along the ground, and
     a dull stone thud for hard landings after a fall off a ledge. */
  pushScrape:function(){ Z([.5,.09,175,0,.05,.13,4,1,-.5,0,0,0,0,.85,0,1.5,0,1,.04,0,-240]); },
  pushLand:function(){ Z([1.15,.04,92,0,.02,.13,0,1,-1.5]); Z([.7,.06,300,0,.01,.05,4,1,-1.4,0,0,0,0,.6,0,0,0,1,.01,0,-500],8); },
  uiClick:function(){ Z([.5,.04,1250,0,.005,.03,5,1,-.6,0,0,0,0,0,0,0,0,1,0,0,-2600]); },
  bossBeat:function(){ Z([1.5,.02,58,0,.02,.13,0,1,-.5]); Z([1.1,.02,52,0,.02,.11,0,1,-.5],170); }
};
/* ================= BGM : ZzFXM music sequencer (MIT) =================
   ZzFXM v2.0.3 renderer by Keith Clark & Frank Force (MIT,
   github.com/keithclark/ZzFXM) — embedded below, no CDN, no audio files.
   It renders a song (instruments + patterns + sequence + BPM) to stereo
   samples with zzfxG(); here zzfxG/zzfxR are adapted onto the embedded
   ZZFX engine above (ZZFX.buildSamples / ZZFX.sampleRate), so music and
   SFX share one AudioContext. The old setInterval note BGM is gone —
   this is the only BGM system.
   Songs are pure data (written for this game):
     menu  : BPM 100, 2 bars — soft triangle lead + round bass + sparse pluck arp
     field : BPM 132, 4 bars (Am F C G) — driving 8th bass, square lead, 16th arp, kick/hat/snare
     boss  : BPM 156, 4 bars (Am Am F E) — 16th saw bass (lowpassed), tense stabs
             with a flattened-fifth colour, four-on-the-floor kick
   Volume balance: SFX master ZZFX.volume = 0.50 and hit layers peak at
   ~2.0-2.4 (effective ~1.0-1.2); music plays through MUSIC_GAIN = 0.30,
   so the BGM sits at roughly 20% of the hit peak (about -14 dB under the
   combat sounds) — present, never competing. */
var zzfxR=ZZFX.sampleRate;
function zzfxG(){ return ZZFX.buildSamples.apply(ZZFX,arguments); }
/* ZzFXM renderer (MIT) — generates [left,right] sample arrays for a song */
var zzfxM = (instruments, patterns, sequence, BPM = 125) => {
  let instrumentParameters;
  let i;
  let j;
  let k;
  let note;
  let sample;
  let patternChannel;
  let notFirstBeat;
  let stop;
  let instrument;
  let pitch;
  let attenuation;
  let outSampleOffset;
  let isSequenceEnd;
  let sampleOffset = 0;
  let nextSampleOffset;
  let sampleBuffer = [];
  let leftChannelBuffer = [];
  let rightChannelBuffer = [];
  let channelIndex = 0;
  let panning = 0;
  let hasMore = 1;
  let sampleCache = {};
  let beatLength = zzfxR / BPM * 60 >> 2;
  for(; hasMore; channelIndex++) {
    sampleBuffer = [hasMore = notFirstBeat = pitch = outSampleOffset = 0];
    sequence.map((patternIndex, sequenceIndex) => {
      patternChannel = patterns[patternIndex][channelIndex] || [0, 0, 0];
      hasMore |= !!patterns[patternIndex][channelIndex];
      nextSampleOffset = outSampleOffset + (patterns[patternIndex][0].length - 2 - !notFirstBeat) * beatLength;
      isSequenceEnd = sequenceIndex == sequence.length - 1;
      for (i = 2, k = outSampleOffset; i < patternChannel.length + isSequenceEnd; notFirstBeat = ++i) {
        note = patternChannel[i];
        stop = i == patternChannel.length + isSequenceEnd - 1 && isSequenceEnd ||
            instrument != (patternChannel[0] || 0) | note | 0;
        for (j = 0; j < beatLength && notFirstBeat;
            j++ > beatLength - 99 && stop ? attenuation += (attenuation < 1) / 99 : 0
        ) {
          sample = (1 - attenuation) * sampleBuffer[sampleOffset++] / 2 || 0;
          leftChannelBuffer[k] = (leftChannelBuffer[k] || 0) - sample * panning + sample;
          rightChannelBuffer[k] = (rightChannelBuffer[k++] || 0) + sample * panning + sample;
        }
        if (note) {
          attenuation = note % 1;
          panning = patternChannel[1] || 0;
          if (note |= 0) {
            sampleBuffer = sampleCache[
              [
                instrument = patternChannel[sampleOffset = 0] || 0,
                note
              ]
            ] = sampleCache[[instrument, note]] || (
                instrumentParameters = [...instruments[instrument]],
                instrumentParameters[2] *= 2 ** ((note - 12) / 12),
                note > 0 ? zzfxG(...instrumentParameters) : []
            );
          }
        }
      }
      outSampleOffset = nextSampleOffset;
    });
  }
  return [leftChannelBuffer, rightChannelBuffer];
};
/* channel builder: CH(instrument, pan, {stepIndex:note}) -> 16-step channel (all patterns are 16 steps) */
function CH(inst,pan,map){ var a=[inst,pan]; for(var i=0;i<16;i++) a.push(map&&map[i]!==undefined?map[i]:undefined); return a; }
function ARP(inst,pan,tones){ var m={}; for(var i=0;i<16;i++) m[i]=tones[i%tones.length]; return CH(inst,pan,m); }
var SONGS={
  /* menu: light & short, A minor, triangle lead */
  menu:[
    [ [.5,0,220,.02,.3,.2,1,1,0,0,0,0,0,0,0,0,0,.85,.1,0,-1400],
      [.8,0,55,.01,.32,.16,1,1,0,0,0,0,0,0,0,0,0,.9,.08,0,-700],
      [.26,0,220,0,.05,.1,1,1,0,0,0,0,0,0,0,0,0,.9,.03,0,-2200],
      [.5,0,150,0,.01,.05,0,1,-2] ],
    [ [ CH(0,0,{0:24,4:27,8:26,12:24}), CH(1,0,{0:12,8:20}), CH(2,.25,{2:24,6:27,10:31,14:27}), CH(3,0,null) ],
      [ CH(0,0,{0:27,4:24,8:22,12:24}), CH(1,0,{0:15,8:22}), CH(2,-.25,{2:31,6:27,10:24,14:27}), CH(3,0,null) ] ],
    [0,1], 100 ],
  /* field: upbeat adventure, Am F C G */
  field:[
    [ [.9,0,55,.005,.1,.06,1,1,0,0,0,0,0,0,0,0,0,.95,.03,0,-650],
      [.4,0,220,.01,.1,.09,5,1.3,0,0,0,0,0,0,0,0,0,.9,.04,0,-1700],
      [.16,0,220,0,.04,.06,5,1,0,0,0,0,0,0,0,0,0,.9,.02,0,-2400],
      [1.15,0,160,0,.01,.11,0,1,-2.4,0,0,0,0,0,0,0,0,1,.02],
      [.42,0,1900,0,.01,.07,4,1.3,-.7,0,0,0,0,.7,0,0,0,1,.01,0,-1900],
      [.14,0,7000,0,.004,.028,4,1,0,0,0,0,0,.5,0,0,0,1,0,0,2600] ],
    [ [ CH(0,0,{0:12,2:12,4:12,6:24,8:12,10:12,12:12,14:19}), CH(1,0,{0:24,2:27,4:31,6:27,8:24,12:26,14:27}), ARP(2,.2,[24,27,31,36]), CH(3,0,{0:12,4:12,8:12,12:12}), CH(4,0,{4:12,12:12}), CH(5,0,{2:12,6:12,10:12,14:12}) ],
      [ CH(0,0,{0:8,2:8,4:8,6:20,8:8,10:8,12:8,14:15}), CH(1,0,{0:32,4:29,8:27,12:24}), ARP(2,-.2,[20,24,27,32]), CH(3,0,{0:12,4:12,8:12,12:12}), CH(4,0,{4:12,12:12}), CH(5,0,{2:12,6:12,10:12,14:12}) ],
      [ CH(0,0,{0:15,2:15,4:15,6:27,8:15,10:15,12:15,14:22}), CH(1,0,{0:27,4:31,8:34,12:31}), ARP(2,.2,[27,31,34,39]), CH(3,0,{0:12,4:12,8:12,12:12}), CH(4,0,{4:12,12:12}), CH(5,0,{2:12,6:12,10:12,14:12}) ],
      [ CH(0,0,{0:10,2:10,4:10,6:22,8:10,10:10,12:10,14:17}), CH(1,0,{0:34,4:31,8:29,12:26}), ARP(2,-.2,[22,26,29,34]), CH(3,0,{0:12,4:12,8:12,12:12}), CH(4,0,{4:12,12:12}), CH(5,0,{2:12,6:12,10:12,14:12}) ] ],
    [0,1,2,3], 132 ],
  /* boss: tense variation, Am Am F E, faster + heavier low end */
  boss:[
    [ [.75,0,55,.005,.07,.05,2,1.5,0,0,0,0,0,0,0,0,0,.95,.02,0,-520],
      [.38,0,220,.005,.07,.08,2,1.3,0,0,0,0,0,0,0,0,0,.9,.03,0,-1300],
      [.13,0,220,0,.03,.05,5,1,0,0,0,0,0,0,0,0,0,.9,.02,0,-2000],
      [1.25,0,150,0,.01,.12,0,1,-2.6,0,0,0,0,0,0,0,0,1,.02],
      [.5,0,1700,0,.01,.08,4,1.4,-.8,0,0,0,0,.75,0,0,0,1,.01,0,-1700],
      [.13,0,7500,0,.003,.024,4,1,0,0,0,0,0,.5,0,0,0,1,0,0,2800] ],
    [ [ CH(0,0,{0:12,1:12,2:12,3:12,4:12,5:12,6:12,7:24,8:12,9:12,10:12,11:12,12:12,13:12,14:12,15:24}), CH(1,0,{0:24,3:24,6:30,8:24,11:26,14:24}), ARP(2,.15,[24,27,31,36]), CH(3,0,{0:12,4:12,8:12,12:12,14:12}), CH(4,0,{4:12,12:12}), CH(5,0,{0:12,1:12.55,2:12,3:12.55,4:12,5:12.55,6:12,7:12.55,8:12,9:12.55,10:12,11:12.55,12:12,13:12.55,14:12,15:12.55}) ],
      [ CH(0,0,{0:12,1:12,2:12,3:12,4:12,5:12,6:12,7:24,8:12,9:12,10:12,11:12,12:14,13:15,14:17,15:19}), CH(1,0,{0:24,3:27,6:30,8:31,11:30,14:27}), ARP(2,-.15,[24,27,31,36]), CH(3,0,{0:12,4:12,8:12,12:12,14:12}), CH(4,0,{4:12,12:12}), CH(5,0,{0:12,1:12.55,2:12,3:12.55,4:12,5:12.55,6:12,7:12.55,8:12,9:12.55,10:12,11:12.55,12:12,13:12.55,14:12,15:12.55}) ],
      [ CH(0,0,{0:8,1:8,2:8,3:8,4:8,5:8,6:8,7:20,8:8,9:8,10:8,11:8,12:8,13:8,14:8,15:20}), CH(1,0,{0:29,3:29,6:27,8:24,11:27,14:29}), ARP(2,.15,[20,24,27,32]), CH(3,0,{0:12,4:12,8:12,12:12,14:12}), CH(4,0,{4:12,12:12}), CH(5,0,{0:12,1:12.55,2:12,3:12.55,4:12,5:12.55,6:12,7:12.55,8:12,9:12.55,10:12,11:12.55,12:12,13:12.55,14:12,15:12.55}) ],
      [ CH(0,0,{0:7,1:7,2:7,3:7,4:7,5:7,6:7,7:19,8:7,9:7,10:7,11:7,12:7,13:7,14:7,15:19}), CH(1,0,{0:26,3:26,6:31,8:35,11:31,14:29}), ARP(2,-.15,[19,23,26,31]), CH(3,0,{0:12,4:12,8:12,12:12,14:12}), CH(4,0,{4:12,12:12}), CH(5,0,{0:12,1:12.55,2:12,3:12.55,4:12,5:12.55,6:12,7:12.55,8:12,9:12.55,10:12,11:12.55,12:12,13:12.55,14:12,15:12.55}) ] ],
    [0,1,2,3], 156 ]
};
/* ---- v1.7 group songs (built on the same ZzFXM renderer) ----
   GS() builds a song pair from a compact spec: 6 instruments (bass /
   lead / arp pluck / kick / snare / hat), 4 bars of chord roots, lead
   lines as [step, offset-from-root] pairs and arp tone offsets. The
   explore arrangement empties the three drum channels; combat fills
   them. 'forest' reuses the old 'field' song (drums stripped for
   explore); 'boss_c' is the boss song with a denser hat layer. */
function GINST(leadShape,leadFreq,bassShape,arpFreq){
  return [
    [.9,0,55,.005,.1,.06,bassShape,1,0,0,0,0,0,0,0,0,0,.95,.03,0,-650],
    [.42,0,leadFreq,.01,.12,.1,leadShape,1.2,0,0,0,0,0,0,0,0,0,.9,.04,0,-1600],
    [.16,0,arpFreq||220,0,.04,.06,5,1,0,0,0,0,0,0,0,0,0,.9,.02,0,-2400],
    [1.15,0,160,0,.01,.11,0,1,-2.4,0,0,0,0,0,0,0,0,1,.02],
    [.42,0,1900,0,.01,.07,4,1.3,-.7,0,0,0,0,.7,0,0,0,1,.01,0,-1900],
    [.14,0,7000,0,.004,.028,4,1,0,0,0,0,0,.5,0,0,0,1,0,0,2600] ];
}
function GS(bpm,inst,roots,lead,arpT,half){
  function build(combat){
    return roots.map(function(r,i){
      var lm={}; (lead[i]||[]).forEach(function(pr){ lm[pr[0]]=r+pr[1]; });
      var bass={0:r,2:r,4:r,6:r+12,8:r,10:r,12:r,14:r+7};
      var arp=(arpT[i]||[12,15,19,24]).map(function(o){ return r+o; });
      var chs=[CH(0,0,bass),CH(1,0,lm),ARP(2,i%2?-.2:.2,arp)];
      if(combat){ chs.push(CH(3,0,half?{0:12,8:12}:{0:12,4:12,8:12,12:12})); chs.push(CH(4,0,{4:12,12:12})); chs.push(CH(5,0,{2:12,6:12,10:12,14:12})); }
      else { chs.push(CH(3,0,null)); chs.push(CH(4,0,null)); chs.push(CH(5,0,null)); }
      return chs;
    });
  }
  return {e:[inst,build(false),[0,1,2,3],bpm], c:[inst,build(true),[0,1,2,3],bpm]};
}
function stripDrums(song){
  var pats=song[1].map(function(p){ return p.map(function(ch,ci){ return ci>=3?CH(ch[0],ch[1],null):ch; }); });
  return [song[0],pats,song[2],song[3]];
}
function denserHats(song){
  var pats=song[1].map(function(p){ return p.map(function(ch,ci){ if(ci!==5) return ch; var m={}; for(var s2=0;s2<16;s2+=2) m[s2]=12; return CH(ch[0],ch[1],m); }); });
  return [song[0],pats,song[2],song[3]];
}
SONGS.forest=stripDrums(SONGS.field); SONGS.forest_c=SONGS.field;
var _gD=GS(108,GINST(2,196,1),[14,9,10,12],
  [[[0,24],[6,22],[10,19]],[[0,22],[6,19],[12,22]],[[0,24],[6,26],[10,24]],[[0,27],[6,24],[12,22]]],
  [[12,19,24,27],[12,17,22,26],[12,19,24,29],[12,19,24,27]],true);
SONGS.desert=_gD.e; SONGS.desert_c=_gD.c;
var _gS=GS(96,GINST(0,660,1),[12,15,8,10],
  [[[0,24],[4,27],[8,26],[12,24]],[[0,26],[6,24],[10,22]],[[0,24],[4,22],[8,24]],[[0,26],[6,29],[12,26]]],
  [[12,16,19,24],[12,15,19,24],[12,15,19,22],[12,16,19,26]],true);
SONGS.snow=_gS.e; SONGS.snow_c=_gS.c;
var _gN=GS(100,GINST(5,220,5),[12,12,7,10],
  [[[0,24],[3,23],[6,24],[10,19]],[[0,24],[6,22],[10,24]],[[0,22],[6,19],[10,22]],[[0,24],[6,26],[12,24]]],
  [[12,15,19,24],[12,15,19,22],[12,14,19,24],[12,15,19,26]],false);
SONGS.night=_gN.e; SONGS.night_c=_gN.c;
var _gSea=GS(112,GINST(1,262,1),[10,15,12,10],
  [[[0,24],[2,26],[4,28],[8,26],[12,24]],[[0,27],[4,26],[8,24],[12,22]],[[0,24],[4,27],[8,28],[12,26]],[[0,26],[4,24],[8,22],[12,24]]],
  [[12,16,19,24],[12,17,21,26],[12,16,19,24],[12,16,19,22]],false);
SONGS.sea=_gSea.e; SONGS.sea_c=_gSea.c;
var _gF=GS(140,GINST(2,147,2),[12,12,13,10],
  [[[0,24],[2,24],[4,27],[6,24],[8,24],[10,27],[12,29]],[[0,24],[4,24],[8,22],[12,24]],[[0,25],[4,24],[8,25],[12,27]],[[0,29],[4,27],[8,24],[12,22]]],
  [[12,15,19,24],[12,15,19,24],[12,16,19,25],[12,15,19,22]],false);
SONGS.fire=_gF.e; SONGS.fire_c=_gF.c;
var _gSky=GS(124,GINST(5,330,1),[15,12,17,14],
  [[[0,24],[4,28],[8,27],[12,28]],[[0,26],[4,24],[8,26],[12,29]],[[0,28],[4,27],[8,24],[12,26]],[[0,29],[4,28],[8,26],[12,24]]],
  [[12,16,19,24],[12,16,19,26],[12,17,21,28],[12,16,19,26]],false);
SONGS.sky=_gSky.e; SONGS.sky_c=_gSky.c;
var _gV=GS(118,GINST(2,165,2),[12,11,12,6],
  [[[0,24],[5,23],[10,24]],[[0,22],[5,24],[10,19]],[[0,24],[5,26],[10,24]],[[0,19],[5,22],[10,24]]],
  [[12,15,18,24],[12,14,18,22],[12,15,18,24],[12,13,18,19]],true);
SONGS.void=_gV.e; SONGS.void_c=_gV.c;
SONGS.boss_c=denserHats(SONGS.boss);
/* ---- ZzFXM playback controller ----
   Track rules (same spirit as the old BGM: music only sounds in menu /
   play states; panels pause it, resuming restarts the current loop):
     state menu / over -> 'menu' song
     state play        -> stage % 5 === 0 ? 'boss' : 'field'
     any panel state (pause / upgrade / shop / weapon / save / stats / keys)
                       -> music paused (stops, resumes on return to play)
   Switching crossfades (120ms out / 300ms in) — no clicks, never two
   songs at full volume. A 250ms poller catches every state/stage change;
   startBgm() (called by the existing start/continue handlers) applies
   changes immediately. Music starts only after the first user gesture. */
var MUSIC_GAIN=0.30;
var musicOn=true, musicUnlocked=false;
var musicDuck=1, _lastCombatMs=0, _bossBeatT=0; /* v1.7: ducking factor + combat-heat clock + boss heartbeat timer */
var musicBuffers={}, musicSrc=null, musicGainNode=null, musicTrack=null;
function renderSong(track){
  if(musicBuffers[track]) return musicBuffers[track];
  var s=SONGS[track]; if(!s) return null;
  try{
    var ch=zzfxM(s[0],s[1],s[2],s[3]);
    var buf=ZZFX.audioContext.createBuffer(2,ch[0].length,ZZFX.sampleRate);
    buf.getChannelData(0).set(ch[0]); buf.getChannelData(1).set(ch[1]);
    musicBuffers[track]=buf; return buf;
  }catch(e){ return null; }
}
function stopMusicSrc(fadeMs){
  if(!musicSrc) return;
  var src=musicSrc, g=musicGainNode; musicSrc=null; musicGainNode=null;
  try{
    var t=ZZFX.audioContext.currentTime;
    g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value,t);
    g.gain.linearRampToValueAtTime(0.0001,t+fadeMs/1000);
    setTimeout(function(){ try{ src.stop(); }catch(e){} try{ src.disconnect(); g.disconnect(); }catch(e){} },fadeMs+50);
  }catch(e){ try{ src.stop(); }catch(e){} }
}
function playMusic(track){
  var buf=renderSong(track); if(!buf) return;
  var ac=ZZFX.audioContext;
  var src=ac.createBufferSource(); src.buffer=buf; src.loop=true;
  var g=ac.createGain(); g.gain.value=0.0001;
  src.connect(g); g.connect(ac.destination);
  g.gain.exponentialRampToValueAtTime(MUSIC_GAIN*musicDuck,ac.currentTime+0.3);
  if(gameMode==='nightmare'&&(state==='play')){ try{ src.playbackRate.value=0.9; if('detune' in src) src.detune.value=-180; }catch(e){} }
  else if(gameMode==='endless'&&stage>=20){ try{ src.playbackRate.value=1.05; }catch(e){} }
  src.start();
  musicSrc=src; musicGainNode=g; musicTrack=track;
}
/* v1.7 scene-group BGM: the 20 themes fold into 8 music groups, each with
   its own chord roots / lead timbre / tempo, in TWO arrangements of the
   same song — explore (pad + bass + melody + arp) and combat (rhythm and
   percussion layers fade in). Switching happens only at stage entry /
   portal / state changes through the existing crossfade controller;
   combat heat (a live enemy within ~480px in the last 4s) flips the
   arrangement, clearing the stage lets it fall back. Nightmare forces
   the sparse explore arrangement and playMusic drops pitch/tempo;
   endless from stage 10 forces the denser combat arrangement. During
   story dialogs the track keeps playing, ducked (see the poller). */
var THEME_GROUP=['forest','night','fire','night','forest','desert','snow','forest','sky','sea','forest','night','sky','void','forest','sky','sea','sky','void','desert'];
function groupForStage(){ if(bossDefForStage(stage)) return 'boss'; return THEME_GROUP[themeIdx()]||'forest'; }
function combatHot(){ return (Date.now()-_lastCombatMs)<4000; }
function desiredTrack(){
  if(!musicOn||!musicUnlocked) return null;
  if(state==='menu'||state==='over') return 'menu';
  if(state==='story') return musicTrack; /* interlude / ending: keep playing, ducked */
  if(state==='play'){
    var g=groupForStage();
    if(g==='boss') return combatHot()?'boss_c':'boss';
    if(gameMode==='nightmare') return g;
    if(gameMode==='endless'&&stage>=10) return g+'_c';
    return combatHot()?(g+'_c'):g;
  }
  return null;
}
function updateMusic(){
  /* Fully isolated: music is decoration — any audio-stack failure (context
     closed, render error) is swallowed so it can never break the game flow,
     including the start handlers that call startBgm(). */
  try{
    var want=desiredTrack();
    if(want===musicTrack){ if(want&&!musicSrc) playMusic(want); return; }
    stopMusicSrc(120);
    musicTrack=want;
    if(want) playMusic(want);
  }catch(e){}
}
function unlockMusic(){
  if(musicUnlocked) return;
  musicUnlocked=true;
  try{ if(ZZFX.audioContext.state==='suspended') ZZFX.audioContext.resume(); }catch(e){}
  updateMusic();
}
document.addEventListener('pointerdown',unlockMusic);
document.addEventListener('pointerdown',function(){ if(typeof state!=='undefined'&&state==='play') nsEnable(); });
document.addEventListener('keydown',unlockMusic);
document.addEventListener('pointerdown',function(e){ var b=e.target&&e.target.closest?e.target.closest('button'):null; if(b){ try{ SFX.uiClick(); }catch(err){} } });
setInterval(function(){ if(!musicUnlocked) return; updateMusic();
  /* ducking: story dialogs (bubble queue / cinematic / story state) lower
     the music to ~35% and restore it when the dialog ends */
  var d=(_bubbleQ||cineActive||state==='story')?0.35:1;
  if(d!==musicDuck){ musicDuck=d; if(musicGainNode){ try{ musicGainNode.gain.setTargetAtTime(MUSIC_GAIN*musicDuck,ZZFX.audioContext.currentTime,0.15); }catch(e){} } }
},250);
/* compat: existing start/continue handlers call startBgm() */
function startBgm(){ unlockMusic(); updateMusic(); }
function stopBgm(){ stopMusicSrc(120); musicTrack=null; }


/* ---------- pixel sprites v6 (COARSE-pixel full redraw) ----------
   Each sprite: rows = strings of palette chars ('.' = transparent), pal = char->color.
   v6 redraws EVERY sprite on a deliberately coarse grid — heroes and normal
   monsters on 32x32, bosses on 48x48 — so each pixel lands on screen as a
   big chunky block (integer 3x / 2x blocks inside the 96px atlas cell,
   nearest-neighbour only, never smoothed). 76 sprites total: 5 heroes +
   57 monster kinds + 12 bosses + snowwolf/wasp now own theirs too; every
   kind/boss that used to share a fallback sprite (plaguerat, cinderbat,
   frostspider, emberfox, sandworm, tidepriest, stormhawk, mirrorwraith,
   bonegolem, voidmoth, stardevourer, moonwitch) has its own art now.
   Style lock (v5 direction): black-clad heroes, grim monsters, imposing
   bosses, dark outline + 3-tier shading + a single glow accent per sprite.
   This point data is the atlas source: it is packed into a single sprite
   sheet at load (see the atlas block below) and drawn from the sheet with
   smoothing off, so sprites stay crisp at any scale. */
var SPRITES={"hero":{"pal":{"a":"#0b0b11","b":"#2a2a36","c":"#15151e","d":"#c99b76","e":"#101018","f":"#8a4a3a","g":"#1e696f","h":"#35929b","i":"#96a8c6","j":"#3a3a48","k":"#1e1e28","l":"#5f6d84","m":"#101016","n":"#8a6248","o":"#0a0a10"},"rows":["................................","...........a.a..a.a.............","..........ababaababa............","..........acbcbbcbcba...........","..........accccccccca...........","..........accdddddcca...........","..........accdddddcca...........","..........accddddecca...........","..........adeddddedfa...........","..........adeddddedfa...........","..........aggggggggga...........","........aahgggggggggia..........",".......ajjgggkllkkkkkja.........",".......akkgggkllkkkkkka.........",".......akkgggkllkkkkkka.........",".......akkgggkllkkkkkka.........",".......akkkkkkllkkkkkka.........",".......akkkkkkkkkkkkkka.........",".......akkkkkkkkkkkkkka.........",".......akkkcccccccckkka.........",".......akkkcccccccckkka.........",".......adddkkkkmkkkddda.........",".......annnkkkkakkkdnna.........","........aaakkkkakkkkaa..........","..........akkkkakkkka...........","..........akkkkakkkka...........","..........akkkkakkkka...........","..........akkkkakkkka...........","..........accccbcccca...........","..........accccccccca...........","..........aoooooooooa...........","...........aaaaaaaaa............"]},"slime":{"pal":{"a":"#0b0b11","b":"#7cc254","c":"#4c8a38","d":"#101018","e":"#2e5c26"},"rows":["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","...............a................","..........aaaaabaaaaa...........",".........abbbbbcbbbbba..........",".......aabcccccccccccbaa........","......abbcccccccccccccbba.......",".....abcccccccccccccccccba......",".....accccccccccccccccccca......","....abcccccccccccccccccccba.....","....accccccccccccccccccccca.....","....accccccccccccccccccccca.....","...abcccccccccccccccccccccba....","....acccccddccccccddcccccca.....","....acccccddccccccddcccccca.....","....aecccccccccccccccccccea.....",".....accccccccccccccccccca......",".....acccccccddddcccccccca......","....abcccccccccccccccccccba.....","...abcccccccccccccccccccccba....","....aeeccccccccccccccccceea.....",".....aaeeeeeeeeeeeeeeeeeaa......"]},"mushroom":{"pal":{"a":"#0b0b11","b":"#d4687e","c":"#a73953","d":"#f2e3ba","e":"#6d2337","f":"#cdb488","g":"#101018","h":"#a08b62","i":"#8e6943","j":"#624429","k":"#3f2915"},"rows":["................................","................................","................................","...............a................",".........aaaaaabaaaaaa..........",".......aabbbbbbcddbbbbaa........",".....aabbcccccccccccccbbaa......","....abbccddcccccccccccccbba.....","...abccccccccccccccccddcccba....","...accccccccccccccccccccccca....","..abccccccccddcccccccccccccba...","..aecccccccccccccccddccccccea...","...aecccccccccccccccccccccea....","....aeeccccccccccccccccceea.....",".....aaeecfffffffffffceeaa......",".......aaefffffffffffeaa........",".........afffffffffffa..........",".........afffffffffffa..........",".........afffgfffgfffa..........",".........afffgfffgfffa..........",".........afffffffffffa..........",".........afffffffffffa..........",".........afffgggggfffa..........",".........afffffffffffa..........","........adfffffffffffda.........","........afffffhhhfffffa.........","........afffffaaafffffa.........","........ahffffa.affffha.........",".........affffa.affffa..........","........aijjjja.ajjjjia.........","........akkkkka.akkkkka.........",".........aaaaa...aaaaa.........."]},"bat":{"pal":{"a":"#0b0b11","b":"#3a3a48","c":"#5e4290","d":"#1e1e28","e":"#3c2257","f":"#101016","g":"#ff5a4a","h":"#ffffff","i":"#221333"},"rows":["................................","................................","................................","................................","................................",".....a...................a......","....aba.....a.....a.....aba.....","..aababaaaaaca...acaaaaababaa...",".abbdbdbbbbbea.a.aebbbbbdbdbba..","abdddddddddddaacaadddddddddddba.","afdddddddddddcceccdddddddddddfa.",".addddddddddeeeeeeedddddddddda..",".adddddddddeeeeeeeeeddddddddda..",".affdddddddeegeeegeedddddddffa..","..aadddddddeegeeegeedddddddaa...","...addddddeeeeeeeeeeedddddda....","...affffffdeeeeeeeeedffffffa....","....aaaaaafeeeheeheefaaaaaa.....","..........aieeeeeeeia...........","...........aieeeeeia............","............aeeeiea.............","............aeeiaeca............","............aiiaaiia............",".............aa..aa.............","................................","................................","................................","................................","................................","................................","................................","................................"]},"brute":{"pal":{"a":"#0b0b11","b":"#2a2a36","c":"#15151e","d":"#7cc254","e":"#4c8a38","f":"#ff5a4a","g":"#8a2432","h":"#ffffff","i":"#8e6943","j":"#624429","k":"#3f2915","l":"#2e5c26","m":"#0a0a10"},"rows":["..............aba...............",".............abcba..............",".............accca..............","............aacccaa.............","...........addcccdda............","..........adeeeeeeeda...........","..........aeeeeeeeeea...........","..........aeeeeeeeeea...........","..........aefeeeefeea...........","..........aefeeeefeea...........","........aaaeeghehgeeaaa.........","......aaiiijjjjjjjjjiiia........",".....aiijjjjjjjjjjjjjjjia.......",".....ajjjjjjjjjjjjjjjjjja.......",".....ajjjjjjjjjjjjjjjjjja.......",".....ajjjjjjjjjjjjjjjjjja.......",".....ajjjjjjjjjjjjjjjjjja.......",".....ajjjjjjjjjjjjjjjjjja.......",".....ajjjjjjjjjjjjjjjjjja.......",".....ajjjccccccccccccjjja.......",".....ajjjccccccccccccjjja.......",".....aeeejjjjkkkkkjjjeeea.......",".....allljjjjaaaaajjjella.......","......aaajjjja...ajjjjaa........","........ajjjja...ajjjja.........","........ajjjja...ajjjja.........","........ajjjja...ajjjja.........","........ajjjja...ajjjja.........","........accccba.abcccca.........","........accccca.accccca.........","........ammmmma.ammmmma.........",".........aaaaa...aaaaa.........."]},"skeleton":{"pal":{"a":"#0b0b11","b":"#f0ebda","c":"#c8c1aa","d":"#101018","e":"#4b475b","f":"#312e3c","g":"#624429","h":"#1d1b25","i":"#8d8471","j":"#15151e","k":"#2a2a36","l":"#0a0a10"},"rows":["................................","................................","................................","............aaaaaaa.............","...........abbbbbbba............","..........abcccccccba...........","..........accccccccca...........","..........acddcccddca...........","..........acddcccddca...........","..........accccccccca...........","..........accdcdcdcca...........","........aaefffffffffea..........",".......aeefffffffffffea.........",".......affffffffffffffa.........",".......affffffffffffffa.........",".......affffffffffffffa.........",".......affffffffffffffa.........",".......affffffffffffffa.........",".......affffffffffffffa.........",".......afffggggggggfffa.........",".......afffggggggggfffa.........",".......acccffffhfffccca.........",".......aiiiffffafffciia.........","........aaaffffaffffaa..........","..........affffaffffa...........","..........affffaffffa...........","..........affffaffffa...........","..........affffaffffa...........","..........ajjjjkjjjja...........","..........ajjjjjjjjja...........","..........allllllllla...........","...........aaaaaaaaa............"]},"goblin":{"pal":{"a":"#0b0b11","b":"#2a2a36","c":"#15151e","d":"#84cc5c","e":"#529438","f":"#2b5c28","g":"#101018","h":"#8e6943","i":"#624429","j":"#3f2915","k":"#0a0a10"},"rows":["..............aba...............",".............abcba..............",".............accca..............","............aacccaa.............","........a..addcccdda..a.........",".......adaadeeeeeeedaada........",".......afddeeeeeeeeeddfa........","........aaaegeeeegeeaaa.........","..........aegeeeegeea...........","..........aegeeeegeea...........","..........aeeeeeeeeea...........","........aahiiiiiiiiiha..........",".......ahhiiiiiiiiiiiha.........",".......aiiiiiiiiiiiiiia.........",".......aiiiiiiiiiiiiiia.........",".......aiiiiiiiiiiiiiia.........",".......aiiiiiiiiiiiiiia.........",".......aiiiiiiiiiiiiiia.........",".......aiiiiiiiiiiiiiia.........",".......aiiicccccccciiia.........",".......aiiicccccccciiia.........",".......aeeeiiiijiiieeea.........",".......afffiiiiaiiieffa.........","........aaaiiiiaiiiiaa..........","..........aiiiiaiiiia...........","..........aiiiiaiiiia...........","..........aiiiiaiiiia...........","..........aiiiiaiiiia...........","..........accccbcccca...........","..........accccccccca...........","..........akkkkkkkkka...........","...........aaaaaaaaa............"]},"spider":{"pal":{"a":"#0b0b11","b":"#5e4290","c":"#3c2257","d":"#ff5a4a","e":"#2a2a36","f":"#15151e","g":"#ffffff","h":"#0a0a10","i":"#221333"},"rows":["................................","................................","................................","................................","................................","................................","................................","................................","................................","...............a................","............aaabaaa.............","...........abbbcbbba............","......a...abccdcdccba...a.......",".....aea..acdcdcdcdca..aea......",".....afa.abcccccccccba.afa......",".....afeabcccccccccccbaefa......",".....afabcccccccccccccbafa......",".....afecccccgcccgcccccefa......",".....affcccccccccccccccffa......",".....afcccccccccccccccccfa......",".....affcccccccccccccccffa......",".....affcccccccccccccccffa......","....aefhicccccccccccccihfea.....","....affaaiccccccccccciaaffa.....","...aeffa.aicccccccccia.affea....","...afffa..aiiiiciiiia..afffa....","...ahffa...aaaaiaaaa...affha....","..aeaffa.......a.......affaea...","..afaffa...............affafa...","..ahahha...............ahhaha...","...a.aa.................aa.a....","................................"]},"ghost":{"pal":{"a":"#0b0b11","b":"#d3ebff","c":"#92b6d2","d":"#101018","e":"#5d7b97"},"rows":["................................","................................","................................","...............a................","............aaabaaa.............","..........aabbbcbbbaa...........",".........abbcccccccbba..........","........abcccccccccccba.........","........accccccccccccca.........",".......abcccccccccccccba........",".......accccccccccccccca........",".......accccddcccddcccca........","......abccccddcccddccccba.......","......accccccccccccccccca.......","......accccccccdcccccccca.......","......acccccccdddccccccca.......","......acccccccdddccccccca.......","......accccccdddddcccccca.......","......acccccccdddccccccca.......","......acccccccdddccccccca.......","......accccccccdcccccccca.......","......accccccccccccccccca.......","......accccccccccccccccca.......","......accccccccccccccccca.......","......accccccccccccccccca.......","......accccccccccccccccca.......","......aecceecceecceecceea.......",".......accaaccaaccaaccaa........",".......aeeaaeeaaeeaaeea.........","........aa..aa..aa..aa..........","................................","................................"]},"golem":{"pal":{"a":"#0b0b11","b":"#4b475b","c":"#312e3c","d":"#ffe97a","e":"#5f9c42","f":"#3e722b","g":"#777381","h":"#504e5b","i":"#32313b","j":"#1d1b25"},"rows":["................................","................................","................................","................................","............aaaaaaaa............","...........abbbbbbbba...........","...........acccccccca...........","...........acccccccca...........","...........acdcccdcca...........","........aaaacdcccdccaaaa........",".......aeeeeffccccccgggga.......","...aaaaaffffffhhhhhhffffeaaaa...","..aggggghhhhhhhhhhhhfffffgggga..","..ahfhhhhhhhhhhhhhhhhhhhhhhhha..","..ahhhhhhhhhhhhhhhhhhhhhhhhhha..","..ahhhhhhhhhhhhhhhhhhhhhhhhhha..","..ahhhhhhhhhhhhhhhhhhhhhhhhhha..","..ahhhhhhhhhhhhhhhhhhhhhhhhhha..","..ahhhhhhhhhhhhhhhhhhhhhhhhhha..","..ahhhhhhhhhhhhhhhhhhhhhhhhhha..","..ahhhhhhhhhhhhhhhhhhhhhhhhhha..","..ahhhhhhhhhhhhhhhhhhhhhhhhhha..","..ahhhhhhhhhhhhhhhhhhhhhhhhhha..","..ahhhhhhhhhhhhhhhhhhhhhhhhhha..","..ahhhhhhhhhhhhhhhhhhhhhhhhhha..","..ahhhhhhhhhhhhhhhhhhhhhhhhhha..","..acccccihhhhhhiihhhhhhiccccca..","..acccccaccccccaaccccccaccccca..","..acccccaccccccaaccccccaccccca..","..ajjjjjaccccccaaccccccajjjjja..","...aaaaaajjjjjjaajjjjjjaaaaaa...",".........aaaaaa..aaaaaa........."]},"imp":{"pal":{"a":"#0b0b11","b":"#f0ebda","c":"#d96a1e","d":"#92350e","e":"#5e4290","f":"#3c2257","g":"#fff3a0","h":"#221333","i":"#101018","j":"#ffffff","k":"#561e0b","l":"#2a2a36","m":"#15151e","n":"#0a0a10"},"rows":["................................","................................",".........a.....a.....a..........","........aba.aaacaaa.aba.........",".........abacccdcccaba..........","..........acdddddddca...........",".....a....addddddddda....a......","....aea...addddddddda...aea.....","....afea.acdgdddgdddca.aefa.....","....ahaeaaadgdddgdddaaaeaha.....",".....aeaeeadddddddddaeeaea......",".....afaaaediiiiiiddeaaafa......",".....afaa.afdjdddjdfa.aafa......",".....aheeaadddddddddaaeeha......","......aadcedddddddddecdaa.......",".......addadddddddddadda........",".......addadddddddddadda........",".......addadddddddddadda........",".......addadddddddddadda........",".......akkadddddddddakka........",".......aaaadddddddddaaa.........","......acaacddddddddda...........","......adacadddkkkddda...........","......adcaadddaaaddda...........",".....acka.addda.addda...........",".....aka..addda.addda...........","......a...addda.addda...........","..........addda.addda...........","..........addda.addda...........",".........almmma.ammmla..........",".........annnna.annnna..........","..........aaaa...aaaa..........."]},"witch":{"pal":{"a":"#0b0b11","b":"#5e4290","c":"#3c2257","d":"#bc8e2d","e":"#8a909d","f":"#5c616d","g":"#221333","h":"#c9bdc0","i":"#101018","j":"#492e7c","k":"#7756b8","l":"#2b1b4d","m":"#3b3f47","n":"#998e94"},"rows":["............abbbbba.............","............accccca.............","...........aadddddaa............","........aaaeeffcffeeaaa.........",".......abbbcccccccccbbba........",".......aggcccccccccccgga........","........aaffhhhhhhhffaa.........",".........affihhhhihffa..........",".........affihhhhihffa..........",".........affihhhhihffa..........",".........affhhhhhhhffa..........","........aaffjjjjjjjffa..........",".......akkffjjjjjjjffka.........",".......ajjffjjjjjjjffja.........",".......ajjfflljjjllffja.........",".......ajjfmaajjjaaffja.........",".......ajjfaakjjjkajfja.........",".......ajjjaajjjjjajjja.........",".......ajjjaajjjjjajjja.........",".......ajjjakjjjjjkjjja.........",".......ajjjajjjjjjjjjja.........",".......ahhhkjjjjjjjhhha.........",".......annnjjjjjjjjhnna.........","........aaajjjjjjjjjaa..........",".........akjjjjjjjjjka..........",".........ajjjjjjjjjjja..........","........akjjjjjjjjjjjka.........","........ajjjjjjjjjjjjja.........","........ajjjjjjjjjjjjja.........",".......akjjjjjjjjjjjjjka........",".......ajjjjjjjjjjjjjjja........","......aklllllllllllllllka......."]},"knight":{"pal":{"a":"#0b0b11","b":"#96a8c6","c":"#5f6d84","d":"#c99b76","e":"#101018","f":"#788196","g":"#484f5d","h":"#bc8e2d","i":"#15151e","j":"#39414f","k":"#8a6248","l":"#2a2a36","m":"#0a0a10"},"rows":["................................","................................","...........aaaaaaaaa............","..........abbbbbbbbba...........","..........accccccccca...........","..........accccccccca...........","..........accccccccca...........","..........adedccdedda...........","..........adedccdedda...........","..........adeddddedda...........","..........addddddddda...........","........aafgggggggggfa..........","......aabbccccggcccccba.........",".....abbccccccggcccccca.........",".....accccccccggcccccca.........",".....achhcccccggcccccca.........",".....achhcccccggcccccca.........",".....achhccccccccccccca.........",".....achhccccccccccccca.........",".....achhcciiiiiiiiccca.........",".....achhcciiiiiiiiccca.........",".....accccdccccjcccddda.........",".....ajjjjkggggagggdkka.........","......aaaaaggggaggggaa..........","..........aggggagggga...........","..........aggggagggga...........","..........aggggagggga...........","..........aggggagggga...........","..........aiiiiliiiia...........","..........aiiiiiiiiia...........","..........ammmmmmmmma...........","...........aaaaaaaaa............"]},"archer":{"pal":{"a":"#0b0b11","b":"#5f9c42","c":"#3e722b","d":"#8e6943","e":"#624429","f":"#c99b76","g":"#101018","h":"#264c1d","i":"#8a6248","j":"#15151e","k":"#2a2a36","l":"#0a0a10"},"rows":["................................","................................","..........aaaaaaaaaaa...........",".........abbbbbbbbbbba..........",".........acccccccccccda.........",".........acccccccccccea.........",".........acceffffffccea.........",".........accgffffgfccea.........",".........accgffffgfccea.........",".........accgffffgfccea.........",".........accfffffffccea.........","........aacccccccccccea.........",".......abbcccccccccceea.........",".......acccccccccccceea.........",".......acccccccccccceea.........",".......acccccccccccceea.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......accceeeeeeeeccca.........",".......accceeeeeeeeccca.........",".......afffcccchcccfffa.........",".......aiiiccccacccfiia.........","........aaaccccaccccaa..........","..........accccacccca...........","..........accccacccca...........","..........accccacccca...........","..........accccacccca...........","..........ajjjjkjjjja...........","..........ajjjjjjjjja...........","..........allllllllla...........","...........aaaaaaaaa............"]},"iceslime":{"pal":{"a":"#0b0b11","b":"#a4dbf5","c":"#619cc1","d":"#3e6c8e","e":"#d9f4ff","f":"#92c7dd","g":"#101018","h":"#5e92ac"},"rows":["................................","................................","................................","................................","................................","................................","................................","................................","..............aaaaaaa...........",".............abbbbbbba..........",".........aaaaaaccccca...........","........abbbbbadcccda...........",".........accca.acccaaaaa........",".........acccaaecccbbbbba.......",".........afcfeeffcffccca........",".......aaefcfffffcffccca........","......aeeffffffffffffcfea.......",".....aefffffffffffffffffea......",".....afffffffffffffffffffa......","....aefffffffffffffffffffea.....","....afffffffffffffffffffffa.....","....afffffffffffffffffffffa.....","...aefffffffffffffffffffffea....","....afffffggffffffggffffffa.....","....afffffggffffffggffffffa.....","....ahfffffffffffffffffffha.....",".....afffffffffffffffffffa......",".....afffffffggggffffffffa......","....aefffffffffffffffffffea.....","...aefffffffffffffffffffffea....","....ahhfffffffffffffffffhha.....",".....aahhhhhhhhhhhhhhhhhaa......"]},"fireslime":{"pal":{"a":"#0b0b11","b":"#d96a1e","c":"#ffab4a","d":"#92350e","e":"#561e0b","f":"#101018","g":"#ffffff"},"rows":["................................","................................","................................","................................","................................","................................","................................","................................","................................","...........aaaaa................","..........abbcbbaaaa............",".......aaaaadddebcbba...........","......abbcbbdddadddaaaaa........",".......adddadddbdddbbcbba.......",".......aeddbddddddddddea........",".......aadddddddddddddaa........","......abbdddddddddddddbba.......",".....abdddddddddddddddddba......",".....addddddddddddddddddda......","....abdddddddddddddddddddba.....","....addddddddddddddddddddda.....","....addddddddddddddddddddda.....","...abdddddddddddddddddddddba....","....adddddffddddddffdddddda.....","....adddddffddddddffdddddda.....","....aedddddddddddddddddddea.....",".....addddddddddddddddddda......",".....addddddffffffddddddda......","....abdddddddgdgdgdddddddba.....","...abdddddddddddddddddddddba....","....aeedddddddddddddddddeea.....",".....aaeeeeeeeeeeeeeeeeeaa......"]},"electroslime":{"pal":{"a":"#0b0b11","b":"#fff3a0","c":"#dfa93d","d":"#a7751d","e":"#101018","f":"#6d490f"},"rows":["................................","................................","................................","................................","................................","................................","................................","................................","...............a................","..............aba...............","............a..a..a.............","...........aba...aba............","...........aba.aaba..a..........","........a.aaabacabaaaba.........",".......abacccbcdbdccca..........",".......aacddddbddddddcaa........","......accdddddddddddddcca.......",".....acdddddddddddddddddca......",".....addddddddddddddddddda......","....acdddddddddddddddddddca.....","....addddddddddddddddddddda.....","....addddddddddddddddddddda.....","...acdddddddddddddddddddddca....","....adddddeeddddddeedddddda.....","....adddddeeddddddeedddddda.....","....afdddddddddddddddddddfa.....",".....addddddddddddddddddda......",".....adddddddeeeedddddddda......","....acdddddddddddddddddddca.....","...acdddddddddddddddddddddca....","....affdddddddddddddddddffa.....",".....aafffffffffffffffffaa......"]},"boar":{"pal":{"a":"#0b0b11","b":"#97764e","c":"#6d4f2e","d":"#8e6943","e":"#49351f","f":"#624429","g":"#101018","h":"#ffffff","i":"#15151e","j":"#0a0a10"},"rows":["................................","................................","................................","................................","................................","................................","....a................a...a......","...aba.............aabaaaba.....","...aca............addcddbcaa....","...aea............affcccccbba...","..aba............adfccccccccba..","..aea..........a.affccccccccca..","...aba....aaaaabaaffccccccgcca..","...aca..aabbbbbcbdfccccccccccba.","...aea.abbccccccccffccccccccccga","....ababccccccccccffccccccccccca",".....abcccccccccccffccccccccecea",".....acccccccccccccffcccccehaha.","....abcccccccccccccfffffceaa.a..",".....acccccccccccccccfccca......",".....aecccccccccccccccccea......","......aeccccccccccccccccaa......",".......accccccccccccccecbba.....",".......acccecccceeecccaccca.....",".......acccaccceaaacccaccca.....",".......acccaccca..acccaccca.....",".......acccaccca..acccaccca.....",".......acccaccca..acccaccca.....",".......aiiiaiiia..aiiiaiiia.....",".......ajjjajjja..ajjjajjja.....","........aaa.aaa....aaa.aaa......","................................"]},"treant":{"pal":{"a":"#0b0b11","b":"#5f9c42","c":"#3e722b","d":"#5e3f1f","e":"#3c2711","f":"#866339","g":"#264c1d","h":"#8affc1","i":"#101018"},"rows":["...............a................","..........aaaaabaaaaa...........","........aabbbbbcbbbbbaa.........",".......abbcccccccccccbba....a...","...a..abcccccccccccccccba..aba..","..abaabcccccccccccccccccba.ada..","..aeaaccccccccccccccccccca.aea..","...afbcccccccccccccccccccbafa...","...adcccccccccccccccccccccfa....","...adcccccccccccccccccccccda....","...agdcccccccccccccccccccdga....","....acdcccccccccccccccccdca.....","....agcddccdddddddddcccdcga.....",".....agggdcdedddddddgcegga......","......aaagededddddedaeaaa.......",".........aadedddddedfa..........","..........adedddddeda...........","..........adehdddheda...........","..........adehdddheda...........","..........adedddddeda...........","..........adedddddeda...........","..........addiiiiieda...........","..........adddddddeda...........","..........addddddddda...........",".........afdddddddddfa..........",".........addddddddddda..........",".........adeeeedeeeeda..........",".........aeaaaadaaaaea..........","........afa...ada...afa.........","........aea...ada...aea.........",".......afa....ada....afa........","......afa.....aea.....afa......."]},"assassin":{"pal":{"a":"#0b0b11","b":"#2a2a36","c":"#15151e","d":"#c99b76","e":"#ff5a4a","f":"#3a3a48","g":"#1e1e28","h":"#624429","i":"#101016","j":"#8a6248","k":"#0a0a10"},"rows":["................................","................................","..........aaaaaaaaaaa...........",".........abbbbbbbbbbba..........",".........accccccccccca..........",".........accccccccccca..........",".........accdddddddcca..........",".........accccccccccca..........",".........accecccceccca..........",".........accecccceccca..........",".........accdddddddcca..........","........aaccccccccccca..........",".......affgggggggggggfa.........",".......agggggggggggggga.........",".......agggggggggggggga.........",".......agggggggggggggga.........",".......agggggggggggggga.........",".......agggggggggggggga.........",".......agggggggggggggga.........",".......aggghhhhhhhhggga.........",".......aggghhhhhhhhggga.........",".......adddggggigggddda.........",".......ajjjggggagggdjja.........","........aaaggggaggggaa..........","..........aggggagggga...........","..........aggggagggga...........","..........aggggagggga...........","..........aggggagggga...........","..........accccbcccca...........","..........accccccccca...........","..........akkkkkkkkka...........","...........aaaaaaaaa............"]},"thundermage":{"pal":{"a":"#0b0b11","b":"#5484b8","c":"#2e5582","d":"#bc8e2d","e":"#ffffff","f":"#ccd2dd","g":"#1b3250","h":"#c99b76","i":"#101018","j":"#fff3a0","k":"#99a0ad","l":"#8a6248"},"rows":["............abbbbba.............","............accccca.............","...........aadddddaa............","........aaaeeffcffeeaaa.........",".......abbbcccccccccbbba........",".......aggcccccccccccgga........","........aaffhhhhhhhffaa.........",".........affihhhhihffa..........",".........affihhhhihffa..........",".........affihhhhihffa..........",".........affhhhhhhhffa..........","........aaffcccccccffa..........",".......abbffcccccccffba.........",".......accffcccccccffca.........",".......accffggcjcggffca.........",".......accfkaajjcaaffca.........",".......accfaabcjcbacfca.........",".......acccaacccccaccca.........",".......acccaacccccaccca.........",".......acccabcccccbccca.........",".......acccacccccccccca.........",".......ahhhbccccccchhha.........",".......alllcccccccchlla.........","........aaacccccccccaa..........",".........abcccccccccba..........",".........accccccccccca..........","........abcccccccccccba.........","........accccccccccccca.........","........accccccccccccca.........",".......abcccccccccccccba........",".......accccccccccccccca........","......abgggggggggggggggba......."]},"gargoyle":{"pal":{"a":"#0b0b11","b":"#4b475b","c":"#1d1b25","d":"#777381","e":"#504e5b","f":"#ffe97a","g":"#312e3c","h":"#624429","i":"#32313b","j":"#15151e","k":"#2a2a36","l":"#0a0a10"},"rows":["................................",".........a...........a..........","........aba.........aba.........","........acbaaaaaaaaabca.........",".........acadddddddaca..........","..........adeeeeeeeda...........","..........aeeeeeeeeea...........","..........aeeeeeeeeea...........","..........aefeeeefeea...........",".........aaefeeeefeeaa..........","........abaeeeeeeeeeaba.........",".......abgbgggggggggbgba........","......abgggggggggggggggba.......",".....abgggggggggggggggggba......","....abgggggggggggggggggcgba.....","...abgcggggggggggggggggacgba....","...agcaggggggggggggggggaacga....","..abcaagggggggggggggggga.acba...","...aa.agggggggggggggggga..aa....","......aggghhhhhhhhhhggga........","......aggghhhhhhhhhhggga........","......aeeeggggcccgggeeea........","......aiiiggggaaagggeiia........",".......aaagggga.aggggaa.........",".........agggga.agggga..........",".........agggga.agggga..........",".........agggga.agggga..........",".........agggga.agggga..........",".........ajjjjkakjjjja..........",".........ajjjjjajjjjja..........",".........alllllallllla..........","..........aaaaa.aaaaa..........."]},"wolf":{"pal":{"a":"#0b0b11","b":"#7e899d","c":"#555d6d","d":"#383d49","e":"#ffe97a","f":"#101018","g":"#ffffff","h":"#15151e","i":"#0a0a10"},"rows":["................................","................................","................................","................................","................................","................................","....a................a...a......","...aba..............aba.aba.....","...aca..............acaabcaa....","...ada..............acbbccbba...","..aba..............abcccccccba..","..ada..........a...accccccccca..","...aba....aaaaabaaaaccccccecca..","...aca..aabbbbbcbbbbcccccccccba.","...ada.abbccccccccccccccccccccfa","....ababccccccccccccccccccccccca",".....abccccccccccccccccccccccdda",".....accccccccccccccccccccddgaa.","....abcccccccccccccccccccdaaa...",".....accccccccccccccccccca......",".....adcccccccccccccccccda......","......adccccccccccccccccaa......",".......accccccccccccccdcbba.....",".......acccdccccdddcccaccca.....",".......acccacccdaaacccaccca.....",".......acccaccca..acccaccca.....",".......acccaccca..acccaccca.....",".......acccaccca..acccaccca.....",".......ahhhahhha..ahhhahhha.....",".......aiiiaiiia..aiiiaiiia.....","........aaa.aaa....aaa.aaa......","................................"]},"snowwolf":{"pal":{"a":"#0b0b11","b":"#eef4fa","c":"#c2ccd8","d":"#8a94a2","e":"#c8f4ff","f":"#101018","g":"#ffffff","h":"#15151e","i":"#0a0a10"},"rows":["................................","................................","................................","................................","................................","................................","....a................a...a......","...aba..............aba.aba.....","...aca..............acaabcaa....","...ada..............acbbccbba...","..aba..............abcccccccba..","..ada..........a...accccccccca..","...aba....aaaaabaaaaccccccecca..","...aca..aabbbbbcbbbbcccccccccba.","...ada.abbccccccccccccccccccccfa","....ababccccccccccccccccccccccca",".....abccccccccccccccccccccccdda",".....accccccccccccccccccccddgaa.","....abcccccccccccccccccccdaaa...",".....accccccccccccccccccca......",".....adcccccccccccccccccda......","......adccccccccccccccccaa......",".......accccccccccccccdcbba.....",".......acccdccccdddcccaccca.....",".......acccacccdaaacccaccca.....",".......acccaccca..acccaccca.....",".......acccaccca..acccaccca.....",".......acccaccca..acccaccca.....",".......ahhhahhha..ahhhahhha.....",".......aiiiaiiia..aiiiaiiia.....","........aaa.aaa....aaa.aaa......","................................"]},"scorpion":{"pal":{"a":"#0b0b11","b":"#dfa93d","c":"#a7751d","d":"#6d490f","e":"#ff5a4a","f":"#101018","g":"#15151e","h":"#0a0a10","i":"#2a2a36"},"rows":["................................","................................","...........a..a.................","..........abaaba................","........aabcbbcba...............",".......abbddaadda...............","......abcdaa..aaba..............",".......aca......aea.............",".......ada......ada.............",".a....aba........a..........a...","aba.aabcba...............a.aba..",".ababaada...............ababa...","..abcbaaba.............abcba....",".abcccbaca.....a......abcccba...",".acccccbcbaaaaabaaaa..accccca...","abcccccddaabbfbcbfbbaabcccccba..",".acccccaabbccfcccfccbbaccccca...",".adcccdabcccccccccccccbdcccda...","..adcdaacccccccccccccccadcda....","...adaabcccccccccccccccbada.....","....a..accccccccccccccca.a......",".......adcgcccccccccgcda........","........adgggcccccgggca.........",".........aghghccgghdgha.........",".........ahagahgghaahaia........","........aiaagiahhaaiaaga........","........agiihaiaaiigaaha........","........agaaaiaiaaaga.aia.......","........aha.ahaha.aha.aha.......",".........a...a.a...a...a........","................................","................................"]},"mummy":{"pal":{"a":"#0b0b11","b":"#f0ebda","c":"#c8c1aa","d":"#101018","e":"#624429","f":"#8d8471","g":"#bc9951","h":"#e8cb84","i":"#896b33"},"rows":["................................","................................","................................","............aaaaaaa.............","...........abbbbbbba............","..........abcccccccba...........","..........accccccccca...........","..........accccccccca...........","..........acdccccdcca...........","..........acdccccdcca...........","..........accccccccca...........","........aabcccccccccba..........",".......abbcccccccccccba.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......accceeeeeeeeccca.........",".......accceeeeeeeeccca.........",".......acccccccfcccccca.........",".......afffccccaccccffa.........","........aaaccccaccccaa..........","..........accccacccca...........","..........accccacccca...........","..........accccacccca...........","..........accccacccca...........","..........agggghgggga...........","..........aggggggggga...........","..........aiiiiiiiiia...........","...........aaaaaaaaa............"]},"frog":{"pal":{"a":"#0b0b11","b":"#7cc254","c":"#4c8a38","d":"#ffffff","e":"#101018","f":"#2e5c26","g":"#264c1d","h":"#cdb488","i":"#a08b62"},"rows":["................................","................................","................................","................................","................................","................................","................................","................................","................................",".........a...........a..........",".......aabaa.......aabaa........","......abbcbba.....abbcbba.......","......accdcca.....accdcca.......",".....abcceccba.a.abcceccba......","......acceccaaabaaaccecca.......","......afccccbbbcbbbccccfa.......",".......accccccccccccccca........","......abcccccccccccggccba.......",".....abcccggccccccccccccba......","....abccccccccggcccccccccba.....","....acccceeeeeeeeeeeeecccca.....","....acccccchhhhhhhhhcggccca.....","...abccccchhhhhhhhhhhcccccba....",".aabacccchhhhhhhhhhhhhccccabaa..","abbcbcccchhhhhhhhhhhhhccccbcbba.","accccccchhhhhhhhhhhhhhhccccccca.","bcccccfcchhhhhhhhhhhhhccfcccccba","acccccafchhhhhhhhhhhhhcfaccccca.","affcffaaffhhhhhhhhhhhffaaffcffa.",".aafaa..aafiiiihiiiifaa..aafaa..","...a......aaaaaiaaaaa......a....","...............a................"]},"crab":{"pal":{"a":"#0b0b11","b":"#c44c3c","c":"#932626","d":"#101018","e":"#5c1414","f":"#15151e","g":"#0a0a10","h":"#2a2a36"},"rows":["................................","................................","................................","................................","................................","................................",".....a....................a.....","...aaba..................abaa...","..abbcaa...aa.....a.....aacbba..",".abcccbba.adda...ada...abbcccba.","abccccccba.aca...aca..abccccccba",".accccccca.aca...aca..accccccca.",".accccccca.aea.a.aea..accccccca.","abcccccccbaaaaabaaaaaabcccccccba",".acccccccabbbbbcbbbbbaaccccccca.",".acccccccbcccccccccccbbccccccca.",".aeccccccccccccccccccccccccccea.","..aeecccccccccccccccccccceceea..","...aaccccccccccccccccccccaeaa...","....aecccccccccccccccccccba.....",".....acccccdddddddddccccca......",".....aecccccccccccccccccea......","......aeffcccccccccccffea.......",".......affffcccccccffffa........",".......afgcggffccfggcgfa........",".......afagaafgfffaafaga........",".......afaahhfaggfhhfaaha.......",".......afahgaghaaggaghafa.......",".......aghaahaa..aahaahga.......","........aa..a......a..aa........","................................","................................"]},"mechguard":{"pal":{"a":"#0b0b11","b":"#788196","c":"#484f5d","d":"#556478","e":"#38424d","f":"#7df0ff","g":"#5c6b7d","h":"#92a6ba","i":"#624429","j":"#222931","k":"#38424e","l":"#15151e","m":"#2a2a36","n":"#0a0a10"},"rows":["...................aba..........","..................aba...........","...........aaaaaaaaca...........","..........adddddddbea...........","..........aeeeeeeeeea...........","..........aeeeeeeeeea...........","..........aeeeeeeeeea...........","..........aeeeeeeeeea...........","..........aefeeeefeea...........","..........aefeeeefeea...........",".........aagggggggggaa..........",".......aahhggggggggghha.........","......addeeeeeggeeeeeeda........","......aeeeeeeeggeeeeeeea........","......aeeeeeeeggeeeeeeea........","......aeeeeeeeggeeeeeeea........","......aeeeeeeeggeeeeeeea........","......aeeeeeeeeeeeeeeeea........","......aeeeeeeeeeeeeeeeea........","......aeeeiiiiiiiiiieeea........","......aeeeiiiiiiiiiieeea........","......agggeeeejjjeeeggga........","......akkkeeeeaaaeeegkka........",".......aaaeeeea.aeeeeaa.........",".........aeeeea.aeeeea..........",".........aeeeea.aeeeea..........",".........aeeeea.aeeeea..........",".........aeeeea.aeeeea..........",".........allllmamlllla..........",".........alllllallllla..........",".........annnnnannnnna..........","..........aaaaa.aaaaa..........."]},"vampire":{"pal":{"a":"#0b0b11","b":"#2a2a36","c":"#15151e","d":"#c9bdc0","e":"#ff5a4a","f":"#8a2432","g":"#ffffff","h":"#f0cd68","i":"#bc8e2d","j":"#7e202f","k":"#624429","l":"#0a0a10"},"rows":["................................","...........a.a..a.a.............","..........ababaababa............","..........acbcbbcbcba...........","..........accccccccca...........","..........accdddddcca...........","..........accdddddcca...........","..........accdddddcca...........","..........adeddddedda...........","..........adeddddedda...........","........aaaddfgdgfddaa..........",".......abbhiiiiiiiiihba.........",".......ajjjjjjiijjjjjja.........","......abjjjjjjiijjjjjjba........","......acjjjjjjiijjjjjjca........","......acjjjjjjiijjjjjjca........","......acjjjjjjiijjjjjjca........","......acjjjjjjjjjjjjjjca........","......acjjjjjjjjjjjjjjca........","......acjjjkkkkkkkkjjjca........","......acjjjkkkkkkkkjjjca........","......acdddjjjjjjjjdddca........","......acdddjjjjcjjjdddca........","......accccjjjjcjjjjccca........","......accccjjjjcjjjjccca........","......accccjjjjcjjjjccca........","......alcccjjjjcjjjjccla........",".......acccjjjjcjjjjcca.........",".......acccccccccccccca.........",".......alllccccccccclla.........","........aaalllllllllaa..........","...........aaaaaaaaa............"]},"werewolf":{"pal":{"a":"#0b0b11","b":"#7e899d","c":"#555d6d","d":"#ffe97a","e":"#8a2432","f":"#ffffff","g":"#5e4290","h":"#3c2257","i":"#624429","j":"#221333","k":"#383d49","l":"#15151e","m":"#2a2a36","n":"#0a0a10"},"rows":["................................","...........a.a..a.a.............","..........ababaababa............","..........acbcbbcbcba...........","..........accccccccca...........","..........accccccccca...........","..........accccccccca...........","..........accccccccca...........","..........acdccccdcca...........","..........acdccccdcca...........",".........aaccefcfeccaa..........",".......aagghhhhhhhhhgga.........","......agghhhhhhhhhhhhhga........","......ahhhhhhhhhhhhhhhha........","......ahhhhhhhhhhhhhhhha........","......ahhhhhhhhhhhhhhhha........","......ahhhhhhhhhhhhhhhha........","......ahhhhhhhhhhhhhhhha........","......ahhhhhhhhhhhhhhhha........","......ahhhiiiiiiiiiihhha........","......ahhhiiiiiiiiiihhha........","......accchhhhjjjhhhccca........","......akkkhhhhaaahhhckka........",".......aaahhhha.ahhhhaa.........",".........ahhhha.ahhhha..........",".........ahhhha.ahhhha..........",".........ahhhha.ahhhha..........",".........ahhhha.ahhhha..........",".........allllmamlllla..........",".........alllllallllla..........",".........annnnnannnnna..........","..........aaaaa.aaaaa..........."]},"skeletonmage":{"pal":{"a":"#0b0b11","b":"#f0ebda","c":"#c8c1aa","d":"#101018","e":"#7756b8","f":"#492e7c","g":"#2b1b4d","h":"#b26bff","i":"#8d8471"},"rows":["................................","................................","................................","............aaaaaaa.............","...........abbbbbbba............","..........abcccccccba...........","..........accccccccca...........","..........acddcccddca...........","..........acddcccddca...........","..........accccccccca...........","..........accdcdcdcca...........","........aaefffffffffea..........",".......aeefffffffffffea.........",".......affffffffffffffa.........",".......afffgggfhfggfffa.........",".......afffaaahhfaafffa.........",".......afffaaefhfeafffa.........",".......afffaafffffafffa.........",".......afffaafffffafffa.........",".......afffaefffffefffa.........",".......afffaffffffffffa.........",".......acccefffffffccca.........",".......aiiiffffffffciia.........","........aaafffffffffaa..........",".........aefffffffffea..........",".........afffffffffffa..........","........aefffffffffffea.........","........afffffffffffffa.........","........afffffffffffffa.........",".......aefffffffffffffea........",".......afffffffffffffffa........","......aegggggggggggggggea......."]},"skeletonarcher":{"pal":{"a":"#0b0b11","b":"#8e6943","c":"#624429","d":"#c8c1aa","e":"#101018","f":"#3f2915","g":"#8d8471","h":"#312e3c","i":"#15151e","j":"#2a2a36","k":"#0a0a10"},"rows":["................................","................................","..........aaaaaaaaaaa...........",".........abbbbbbbbbbba..........",".........accccccccccca..........",".........accccccccccca..........",".........accdddddddcca..........",".........acceedddeecca..........",".........acceedddeecca..........",".........accdddddddcca..........",".........accdedededcca..........","........aaccccccccccca..........",".......abbcccccccccccba.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......adddccccfcccddda.........",".......aggghhhhahhhdgga.........","........aaahhhhahhhhaa..........","..........ahhhhahhhha...........","..........ahhhhahhhha...........","..........ahhhhahhhha...........","..........ahhhhahhhha...........","..........aiiiijiiiia...........","..........aiiiiiiiiia...........","..........akkkkkkkkka...........","...........aaaaaaaaa............"]},"goblinsaman":{"pal":{"a":"#0b0b11","b":"#ffffff","c":"#ccd2dd","d":"#84cc5c","e":"#529438","f":"#2b5c28","g":"#101018","h":"#35929b","i":"#1e696f","j":"#13414a","k":"#5ef2e0"},"rows":["...............a................",".............aabaa..............","...........aabbcbbaa............","..........abbcccccbba...........","........a.accccccccca.a.........",".......adaaeeeeeeeeeaada........",".......afddeeeeeeeeeddfa........","........aaaegeeeegeeaaa.........","..........aegeeeegeea...........","..........aegeeeegeea...........","..........aeeeeeeeeea...........","........aahiiiiiiiiiha..........",".......ahhiiiiiiiiiiiha.........",".......aiiiiiiiiiiiiiia.........",".......aiiijjjikijjiiia.........",".......aiiiaaakkiaaiiia.........",".......aiiiaahikihaiiia.........",".......aiiiaaiiiiiaiiia.........",".......aiiiaaiiiiiaiiia.........",".......aiiiahiiiiihiiia.........",".......aiiiaiiiiiiiiiia.........",".......aeeehiiiiiiieeea.........",".......afffiiiiiiiieffa.........","........aaaiiiiiiiiiaa..........",".........ahiiiiiiiiiha..........",".........aiiiiiiiiiiia..........","........ahiiiiiiiiiiiha.........","........aiiiiiiiiiiiiia.........","........aiiiiiiiiiiiiia.........",".......ahiiiiiiiiiiiiiha........",".......aiiiiiiiiiiiiiiia........","......ahjjjjjjjjjjjjjjjha......."]},"goblinbomber":{"pal":{"a":"#0b0b11","b":"#d96a1e","c":"#92350e","d":"#84cc5c","e":"#529438","f":"#2b5c28","g":"#101018","h":"#15151e","i":"#561e0b","j":"#2a2a36","k":"#0a0a10"},"rows":["..............aba...............",".............abcba..............",".............accca..............","............aacccaa.............","........a..addcccdda..a.........",".......adaadeeeeeeedaada........",".......afddeeeeeeeeeddfa........","........aaaegeeeegeeaaa.........","..........aegeeeegeea...........","..........aegeeeegeea...........","..........aeeeeeeeeea...........","........aabcccccccccba..........",".......abbcccccccccccba.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......acccccccccccccca.........",".......accchhhhhhhhccca.........",".......accchhhhhhhhccca.........",".......aeeecccciccceeea.........",".......afffccccaccceffa.........","........aaaccccaccccaa..........","..........accccacccca...........","..........accccacccca...........","..........accccacccca...........","..........accccacccca...........","..........ahhhhjhhhha...........","..........ahhhhhhhhha...........","..........akkkkkkkkka...........","...........aaaaaaaaa............"]},"bee":{"pal":{"a":"#0b0b11","b":"#101018","c":"#dfa93d","d":"#ffffff","e":"#a7751d","f":"#ccd2dd","g":"#99a0ad","h":"#15151e","i":"#6d490f"},"rows":["................................","..........a.........a...........",".........aba.......aba..........","..........aba.....aba...........","..........aba..a..aba...........",".........a.abaacaaba.a..........","......aaadaaacceccaaadaaa.......",".....adddfddcbeebecddfddda......","....adfffffeebeebeeefffffda.....","...adfffffffeeeeeeefffffffda....","....agffffffeeeeeeeffffffga.....",".....agggffeeeeeeeeeffggga......","......aaageeeeeeeeeeegaaa.......",".........aeeeeeeeeeeea..........","........aceeeeeeeeeeeca.........","........ahhhhhhhhhhhhha.........","........ahhhhhhhhhhhhha.........","........aeeeeeeeeeeeeea.........",".......aceeeeeeeeeeeeeca........","........ahhhhhhhhhhhhha.........","........ahhhhhhhhhhhhha.........","........aeeeeeeeeeeeeea.........","........aeeeeeeeeeeeeea.........","........ahhhhhhhhhhhhha.........","........ahhhhhhhhhhhhha.........",".........aaieeeeeeeiaa..........","...........aiiieiiia............","............aaaeaaa.............","..............aba...............","..............aba...............","...............a................","................................"]},"wasp":{"pal":{"a":"#0b0b11","b":"#101018","c":"#e8cb84","d":"#ffffff","e":"#bc9951","f":"#ccd2dd","g":"#99a0ad","h":"#3c2257","i":"#896b33"},"rows":["................................","..........a.........a...........",".........aba.......aba..........","..........aba.....aba...........","..........aba..a..aba...........",".........a.abaacaaba.a..........","......aaadaaacceccaaadaaa.......",".....adddfddcbeebecddfddda......","....adfffffeebeebeeefffffda.....","...adfffffffeeeeeeefffffffda....","....agffffffeeeeeeeffffffga.....",".....agggffeeeeeeeeeffggga......","......aaageeeeeeeeeeegaaa.......",".........aeeeeeeeeeeea..........","........aceeeeeeeeeeeca.........","........ahhhhhhhhhhhhha.........","........ahhhhhhhhhhhhha.........","........aeeeeeeeeeeeeea.........",".......aceeeeeeeeeeeeeca........","........ahhhhhhhhhhhhha.........","........ahhhhhhhhhhhhha.........","........aeeeeeeeeeeeeea.........","........aeeeeeeeeeeeeea.........","........ahhhhhhhhhhhhha.........","........ahhhhhhhhhhhhha.........",".........aaieeeeeeeiaa..........","...........aiiieiiia............","............aaaeaaa.............","..............aba...............","..............aba...............","...............a................","................................"]},"maneater":{"pal":{"a":"#0b0b11","b":"#eda3c0","c":"#264c1d","d":"#d4687e","e":"#5f9c42","f":"#a73953","g":"#ffffff","h":"#101018","i":"#ff5a4a","j":"#6d2337","k":"#3e722b"},"rows":["................................","................................","...a.......................a....","..aba..........a..........aba...","..aca.....aaaaadaaaaa.....aca...","...aea...adddddfddddda...aea....","...aca.aadfffffffffffdaa.aca....","....aeaddfffffffffffffddaea.....",".....aefffffffffffffffffea......",".....afffffffffffffffffffa......",".....afffffffffffffffffffa......","....adfgffgffgffgffgffgffda.....",".....ahhhhhhhhhhhhhhhhhhha......",".....ahhhhhhhhhihhhhhhhhha......",".....ahhhhhhhhhhhhhhhhhhha......","......agjfgffgffgffgffgja.......",".......aajfffffffffffjaa........",".........ajjjjfffjjjja..........","..........aaaakfkaaaa...........",".............akkka..............",".............akkka..............",".............akkka..............",".............akkka..............",".............akkka..............","........a....akkka..............","....aaaaeaaaaakkka.....a........","...aeeeekeeeeakkka.aaaaeaaaa....","..aekkkkkkkkkekkkaaeeeekeeeea...","...acccckccccakkkaekkkkkkkkkea..","....aaaacaaaaacccaacccckcccca...","........a.....aaa..aaaacaaaa....",".......................a........"]},"snowman":{"pal":{"a":"#0b0b11","b":"#eef4fa","c":"#c2ccd8","d":"#c8f4ff","e":"#a4dbf5","f":"#619cc1","g":"#624429","h":"#8a94a2","i":"#555d6d","j":"#7e899d","k":"#383d49"},"rows":["................................","...........a.a..a.a.............","..........ababaababa............","..........acbcbbcbcba...........","..........accccccccca...........","..........accccccccca...........","..........accccccccca...........","..........accccccccca...........","..........acdccccdcca...........","..........acdccccdcca...........","........aaacccccccccaaa.........","......aaeeefffffffffeeea........",".....abbccccccffcccccccba.......",".....accccccccffcccccccca.......",".....accccccccffcccccccca.......",".....accccccccffcccccccca.......",".....accccccccffcccccccca.......",".....acccccccccccccccccca.......",".....acccccccccccccccccca.......",".....acccggggggggggggccca.......",".....acccggggggggggggccca.......",".....accccccchhhhhcccccca.......",".....ahhhccccaaaaacccchha.......","......aaacccca...accccaa........","........acccca...acccca.........","........acccca...acccca.........","........acccca...acccca.........","........acccca...acccca.........","........aiiiija.ajiiiia.........","........aiiiiia.aiiiiia.........","........akkkkka.akkkkka.........",".........aaaaa...aaaaa.........."]},"lavadog":{"pal":{"a":"#0b0b11","b":"#d96a1e","c":"#92350e","d":"#fff3a0","e":"#ffab4a","f":"#4b475b","g":"#312e3c","h":"#1d1b25","i":"#561e0b","j":"#101018","k":"#ffffff","l":"#15151e","m":"#0a0a10"},"rows":["................................","................................","................................","................................","................................","................................",".....................a...a......","....................aba.aba.....","...a................acaabcaa....","..ada....a...a...a..acbbccbba...",".aea....afa.afa.afaabgccccccba..","..aea...aha.ahaaahaacgccccccca..","..aia....aaaaaabaaaaccccccecca..","...aba..aabbbbbcbbbbcccccccccba.","...aia.abbccccccccccccccccccccja","....ababccccccccccccccccccccccca","....aibcccccccccccccccccccccciia",".....acccccccccccccccccccciikaa.","....abccccccccccccccccccciaaa...",".....accccccccccccccccccca......",".....aicccccccccccccccccia......","......aiccccccccccccccccaa......",".......accccccccccccccicbba.....",".......acccicccciiicccaccca.....",".......acccaccciaaacccaccca.....",".......acccaccca..acccaccca.....",".......acccaccca..acccaccca.....",".......acccaccca..acccaccca.....",".......alllallla..alllallla.....",".......ammmammma..ammmammma.....","........aaa.aaa....aaa.aaa......","................................"]},"icefairy":{"pal":{"a":"#0b0b11","b":"#d9f4ff","c":"#92c7dd","d":"#c9bdc0","e":"#101018","f":"#c8f4ff","g":"#5e92ac","h":"#998e94"},"rows":["................................","................................","................................","...........aaaaaaaaa............","..........abbbbbbbbba...........","..........accccccccca...........","........a.accdddddcca.a.........",".....aaabaaccdddddccaabaaa......","...aabbbcbbcceddedccbbcbbbaa....","..abbcccccccceddedccccccccbba...","..acccccccccdddddddccfcccccca...",".abccccccccccdddddccccccccccba..","..accccccccccccdcccccccccccca...","..aggccccddcccccccccddccccgga...","...aagcccddccccfccccddcccgaa....",".....acccddcccgcgcccddccca......","....abcccddcccacacccddcccba.....","...abccccddcccbcbcccddccccba....","....agcccddccgcccgccddcccga.....",".....agggfgggacccagggcggga......","......aaagaaabcccbaaagaaa.......",".........a..accccca..a..........","...........abcccccba............","...........accccccca............","...........accccccca............","..........abcccccccba...........","..........accccccccca...........",".........abggccgccggba..........","..........aaaddaddaaa...........","............addadda.............","............ahhahha.............",".............aa.aa.............."]},"thunderelemental":{"pal":{"a":"#0b0b11","b":"#fff3a0","c":"#d3ebff","d":"#92b6d2","e":"#101018","f":"#ffffff","g":"#5d7b97"},"rows":["................................","................................","................................","................................","...............a................","..............aba...............","...............a......a.........","........a......a.....aba........",".......aba.aaaacaaaa..a.........","........a.accccdcccca...........","........aacdddddddddcaa.........",".......accdddddddddddcca........",".......addddeddddeddddda.a......","......acddddeddbdedddddcaba.....","......adddddddbbbdddddddaa......","......addddddbbfbbdddddda.......",".....acddddddbbbbbddddddca......","....acddddddbbbbbbbddddddca.....","....adbddddddbbbbbddddddbda.....","....abdddddddbbbbbdddddddba.....","...abdddddddddbbbdddddddddba....","...abddddddddddbddddddddddaba...","..abadddddddddddddddddddddba....","...abdddddddddddddddddddddba....","....abgggdddddddddddddgggba.....",".....aaaadddddddddddddaaaa......","........agdddddddddddga.........",".........agdddddddddga..........","..........aggggdgggga...........","...........aaaagaaaa............","...............a................","................................"]},"shadowgolem":{"pal":{"a":"#0b0b11","b":"#2a2a36","c":"#15151e","d":"#b26bff","e":"#4b475b","f":"#312e3c","g":"#1d1b25","h":"#0a0a10"},"rows":["................................","................................","................................","................................","............aaaaaaaa............","...........abbbbbbbba...........","...........acccccccca...........","...........acccccccca...........","...........acdcccdcca...........","........aaaacdcccdccaaaa........",".......aeeeecccccccceeeea.......","...aaaaaffffffffffffffffaaaaa...","..aeeeeeffffffffffffffffeeeeea..","..afffffffffffffffffdffffffffa..","..afffffffdfffffffffdffffffffa..","..afffffffdfffffffffdffffffffa..","..affffffffdfffffffdfffffffffa..","..affffffffdfffffffdfffffffffa..","..affdffffffdffffffdfffffffffa..","..afffffffffdffffffffffffffffa..","..afffffffffdfffffffffffffdffa..","..afffffffffdffdfffffffffffffa..","..affffffffdfffdfffffffffffffa..","..affffffffdffffdffffffffffffa..","..afffffffffffffdffffffffffffa..","..afffffffffffffdffffffffffffa..","..acccccgffffffggffffffgccccca..","..acccccaccccccaaccccccaccccca..","..acccccaccccccaaccccccaccccca..","..ahhhhhaccccccaaccccccahhhhha..","...aaaaaahhhhhhaahhhhhhaaaaaa...",".........aaaaaa..aaaaaa........."]},"sakurayoukai":{"pal":{"a":"#0b0b11","b":"#eda3c0","c":"#c06a8f","d":"#c9bdc0","e":"#101018","f":"#ccd2dd","g":"#e59db8","h":"#ac6380","i":"#7c4157","j":"#8a4462","k":"#998e94"},"rows":["................................","................................","...........aaaaaaaaa............","..........abbbbbbbbba...........",".........abcccccccccba..........",".........accdddddddcca..........",".........accdddddddcca..........",".........acceddddedcca..........",".........acceddddedcca..........",".........acceddddedcca..........",".........accdddddddcca..........","........aaccfffffffcca..........",".......aggcchhffhhhccga.........",".......ahhcchhffhhhccha.........",".......ahhcciiffhiiccha.........",".......ahhcjaaffhaaccha.........",".......ahhcaagffhgahcha.........",".......ahhhaahhhhhahhha.........",".......ahhhaahhhhhahhha.........",".......ahhhaghhhhhghhha.........",".......ahhhahhhhhhhhhha.........",".......adddghhhhhhhddda.........",".......akkkhhhhhhhhdkka.........","........aaahhhhhhhhhaa..........",".........aghhhhhhhhhga..........",".........ahhhhhhhhhhha..........","........aghhhhhhhhhhhga.........","........ahhhhhhhhhhhhha.........","........ahhhhhhhhhhhhha.........",".......aghhhhhhhhhhhhhga........",".......ahhhhhhhhhhhhhhha........","......agiiiiiiiiiiiiiiiga......."]},"starfairy":{"pal":{"a":"#0b0b11","b":"#f0cd68","c":"#bc8e2d","d":"#c9bdc0","e":"#ffffff","f":"#ccd2dd","g":"#101018","h":"#ffe97a","i":"#99a0ad","j":"#7c5a16","k":"#998e94"},"rows":["................................","................................","................................","...........aaaaaaaaa............","..........abbbbbbbbba...........","..........accccccccca...........","........a.accdddddcca.a.........",".....aaaeaaccdddddccaaeaaa......","...aaeeefeeccgddgdcceefeeeaa....","..aeeffffffccgddgdccffffffeea...","..afffffffffdddddddffhffffffa...",".aeffffffffffdddddffffffffffea..","..affffffffccccdccccffffffffa...","..aiiffffddcccccccccddffffiia...","...aaifffddcccchccccddfffiaa....",".....afffddcccjcjcccddfffa......","....aefffddfffacafffddfffea.....","...aeffffddfffbcbfffddffffea....","....aifffddfficcciffddfffia.....",".....aiiihiiiacccaiiifiiia......","......aaaiaaabcccbaaaiaaa.......",".........a..accccca..a..........","...........abcccccba............","...........accccccca............","...........accccccca............","..........abcccccccba...........","..........accccccccca...........",".........abjjccjccjjba..........","..........aaaddaddaaa...........","............addadda.............","............akkakka.............",".............aa.aa.............."]},"crystalscorpion":{"pal":{"a":"#0b0b11","b":"#a4dbf5","c":"#619cc1","d":"#3e6c8e","e":"#7df0ff","f":"#101018","g":"#15151e","h":"#0a0a10","i":"#2a2a36"},"rows":["................................","................................","...........a..a.................","..........abaaba................","........aabcbbcba...............",".......abbddaadda...............","......abcdaa..aaba..............",".......aca......aeaaa...........",".......ada.....abcbbba..........",".a....aba..aaaaaaccca.......a...","aba.aabcbaabbbbbaccca....a.aba..",".ababaada..acccaaccda...ababa...","..abcbaaba.adccbbdca...abcba....",".abcccbaca..accccada..abcccba...",".acccccbcbaaaccccaaa..accccca...","abcccccddaabbfcccfbbaabcccccba..",".acccccaabbccfcccfccbbaccccca...",".adcccdabcccccccccccccbdcccda...","..adcdaacccccccccccccccadcda....","...adaabcccccccccccccccbada.....","....a..accccccccccccccca.a......",".......adcgcccccccccgcda........","........adgggcccccgggca.........",".........aghghccgghdgha.........",".........ahagahgghaahaia........","........aiaagiahhaaiaaga........","........agiihaiaaiigaaha........","........agaaaiaiaaaga.aia.......","........aha.ahaha.aha.aha.......",".........a...a.a...a...a........","................................","................................"]},"voidwalker":{"pal":{"a":"#0b0b11","b":"#3c2257","c":"#231138","d":"#15151e","e":"#b26bff","f":"#150a25"},"rows":["................................","................................","..........aaaaaaaaaaa...........",".........abbbbbbbbbbba..........",".........accccccccccca..........",".........accccccccccca..........",".........accccccccccca..........",".........accdddddddcca..........",".........acceddddedcca..........",".........acceddddedcca..........",".........accccccccccca..........","........aaccccccccccca..........",".......abbcccccccccccba.........",".......acccccccccccccca.........",".......acccfffcccffccca.........",".......acccaaacccaaccca.........",".......acccaabcccbaccca.........",".......acccaacccccaccca.........",".......acccaacccccaccca.........",".......acccabcccccbccca.........",".......acccacccccccccca.........",".......acccbcccccccccca.........",".......afffcccccccccffa.........","........aaacccccccccaa..........",".........abcccccccccba..........",".........accccccccccca..........","........abcccccccccccba.........","........accccccccccccca.........","........accccccccccccca.........",".......abcccccccccccccba........",".......accccccccccccccca........","......abfffffffffffffffba......."]},"dragonborn":{"pal":{"a":"#0b0b11","b":"#f0ebda","c":"#8d8471","d":"#c44c3c","e":"#932626","f":"#ffe97a","g":"#b23c4c","h":"#312e3c","i":"#4b475b","j":"#7e202f","k":"#4a0e18","l":"#624429","m":"#1d1b25","n":"#5c1414","o":"#15151e","p":"#2a2a36","q":"#0a0a10"},"rows":["................................",".........a...........a..........","........aba.........aba.........","........acbaaaaaaaaabca.........",".........acadddddddaca..........","..........adeeeeeeeda...........","..........aeeeeeeeeea...........","..........aeeeeeeeeea...........","..........aefeeeefeea...........",".........aaefeeeefeeaa..........","........agaeeeeeeeeeaga.........",".......aghihhhhhhhhhihga........","......aihhhhhhhhhhhhhhhga.......",".....aghhhhhhhhhhhhhhhhjga......","....agjhhhhhhhhhhhhhhhhkjga.....","...agjkhhhhhhhhhhhhhhhhakjga....","...ajkahhhhhhhhhhhhhhhhaakja....","..agkaahhhhhhhhhhhhhhhha.akga...","...aa.ahhhhhhhhhhhhhhhha..aa....","......ahhhllllllllllhhha........","......aehhllllllllllhhha........",".....adeeehhhhmmmhhheeea........",".....annnnhhhhaaahhhenna........","....adaaaahhhha.ahhhhaa.........","...ada...ahhhha.ahhhha..........","...aea...ahhhha.ahhhha..........","...ana...ahhhha.ahhhha..........","....ada..ahhhha.ahhhha..........","....ana..aoooopapooooa..........",".....a...aoooooaoooooa..........",".........aqqqqqaqqqqqa..........","..........aaaaa.aaaaa..........."]},"magmagolem":{"pal":{"a":"#0b0b11","b":"#2a2a36","c":"#15151e","d":"#ffab4a","e":"#4b475b","f":"#312e3c","g":"#1d1b25","h":"#0a0a10"},"rows":["................................","................................","................................","................................","............aaaaaaaa............","...........abbbbbbbba...........","...........acccccccca...........","...........acccccccca...........","...........acdcccdcca...........","........aaaacdcccdccaaaa........",".......aeeeecccccccceeeea.......","...aaaaaffffffffffffffffaaaaa...","..aeeeeeffffffffffffffffeeeeea..","..afffffffffffffffffdffffffffa..","..afffffffdfffffffffdffffffffa..","..afffffffdffffdffffdffffffffa..","..affffffffdffddfffdfffffffffa..","..affffffffdfffdfffdfffffffffa..","..affdffffffdffffffdfffffffffa..","..afffffffffdffffffffffffffffa..","..afffffffffdfffffffffffffdffa..","..afffffffffdffdfffffffffffffa..","..affffffffdfffdfffffffffffffa..","..affffffffdffffdffffffffffffa..","..afffffffffffffdffffffffffffa..","..afffffffffffffdffffffffffffa..","..acccccgffffffggffffffgccccca..","..acccccaccccccaaccccccaccccca..","..acccccaccccccaaccccccaccccca..","..ahhhhhaccccccaaccccccahhhhha..","...aaaaaahhhhhhaahhhhhhaaaaaa...",".........aaaaaa..aaaaaa........."]},"phantombutterfly":{"pal":{"a":"#0b0b11","b":"#b26bff","c":"#2a2a36","d":"#15151e","e":"#5e4290","f":"#3c2257","g":"#492e7c","h":"#221333","i":"#0a0a10"},"rows":["...........a........a...........","..........aba......aba..........","...........aca....aca...........","............acaa.aca............",".............accaca.............",".......a.....addca.....a........","...aaaaeaaaaacdddcaaaaaeaaaa....","..aeeeefeeeeaadddaaeeeefeeeea...",".aefffffffffeadddaefffffffffea..","aefffffgfffffedddefffffgfffffea.","affffgggggffffdddffffgggggffffa.","efffgggggggfffdddfffgggggggfffea","affffgggggffffdddffffgggggffffa.","ahfffffgfffffhdddhfffffgfffffha.",".ahfffffffffhadddahfffffffffha..","..ahhhhffhhhaadddaahhhffhhhha...","...aaaaffaaa.addda.aaaffaaaa....","...aaeeffeeeaadddaaeeeffeeaa....","..aeefffffffeedddeefffffffeea...","..afffffffffffdddfffffffffffa...",".aeffffffbffffdddffffbffffffea..","..afffffffffffdddfffffffffffa...","..ahhfffffffhhdddhhfffffffhha...","...aahhhfhhhaaiiiaahhhfhhhaa....",".....aaahaaa..aaa..aaahaaa......","........a.............a.........","................................","................................","................................","................................","................................","................................"]},"slimeking":{"pal":{"a":"#0b0b11","b":"#f0cd68","c":"#bc8e2d","d":"#ff5a4a","e":"#7c5a16","f":"#35929b","g":"#1e696f","h":"#101018","i":"#7df0ff","j":"#ffffff","k":"#13414a"},"rows":["................................................","................................................","................aa....aa.....aa.................","...............abba..abba...abba................","...............acca..acca...acca................","...............accaaaaccaaaaacca................","...............accbbbbccbbbbbcca................","...............acccccccdccccccca................","...............acccccccdccccccca................","...............aeeeeeeeeeeeeeeea................","................aaaaaaaaaaaaaaa.................","................................................","................................................","................................................",".......................a........................",".................aaaaaafaaaaaa..................","...............aaffffffgffffffaa................",".............aaffgggggggggggggffaa..............","............affgggggggggggggggggffa.............","...........afgggggggggggggggggggggfa............","..........afgggggggggggggggggggggggfa...........",".........afgggggggggggggggggggggggggfa..........","........afgggggggggggggggggggggggggggfa.........",".......afgggggggggggggggggggggggggggggfa........",".......aggggggghhhgggggigggghhhgggggggga........","......afggggggghhhgggiiiiigghhhggggggggfa.......","......agggggggggggggiiiiiiiggggggggggggga.......","......aggggggggggggiiiijiiiigggggggggggga.......","......aggggggggggggiiiiiiiiigggggggggggga.......","......aggggggggggggiiiiiiiiigggggggggggga.......",".....afgggggggggggiiiiiiiiiiigggggggggggfa......","......aggggggggggggiiiiiiiiigggggggggggga.......","......aggggggggggggiiiiiiiiigggggggggggga.......","......aggggggggggggiiijiiiiigggggggggggga.......","......agggggggggghhhhhhhhhhhhggggggggggga.......","......agggggggggghhhhhhhhhhhhggggggggggga.......",".....afggggggggggggjgggjgggjggggggggggggfa......","......aggggggggggggjgggjgggjgggggggggggga.......","......aggggggggggggggggggggggggggggggggga.......","......akgggggggggggggggggggggggggggggggka.......",".......aggggggggggggggggggggggggggggggga........","......afgggggggggggggggggggggggggggggggfa.......",".....afgggggggggggggggggggggggggggggggggfa......","......akgggggggggggggggggggggggggggggggka.......",".......akkgggggggggggggggggggggggggggkka........","........aakkkgggggggggggggggggggggkkkaa.........","..........aaakkkkkkkkkkgkkkkkkkkkkaaa...........",".............aaaaaaaaaakaaaaaaaaaa.............."]},"skeletonemperor":{"pal":{"a":"#0b0b11","b":"#f0cd68","c":"#bc8e2d","d":"#b26bff","e":"#7c5a16","f":"#f0ebda","g":"#c8c1aa","h":"#101018","i":"#2a2a36","j":"#15151e","k":"#3c2257","l":"#0a0a10"},"rows":["................abbbbbbbbbbbbba.................","................accccccdcccccca.................","................aeeeeeeeeeeeeea.................",".................aaaaaaaaaaaaa..................","................afffffffffffffa.................","................aggggggggggggga.................","................aggggggggggggga.................","................aggggggggggggga.................","................agghhhgggghhhga.................","................agghhhgggghhhga.................","................aggggghhhggggga.................","................aggggghhhggggga.................","................aggghhhhhhhggga.................","............aaaaagggghghghggggaaaaa.............","...........aiiiiijjjjjjjjjjjjjiiiiia............","...........ajjjcccccccccccccccccjjja............","...........akkkccccccccccccccccckkka............","...........akkkkkkkkkkccckkkkkkkkkka............","...........akkkkkkkkkkccckkkkkkkkkka............","...........akkkkkkkkkkccckkkkkkkkkka............","...........akkkkkkkkkkccckkkkkkkkkka............","...........akkkkkkkkkkccckkkkkkkkkka............","...........akkkkkkkkkkccckkkkkkkkkka............","...........akkkkkkkkkkccckkkkkkkkkka............","...........akkkkkkkkkkccckkkkkkkkkka............","...........akkkkkkkkkkkkkkkkkkkkkkka............","...........akkkkkkkkkkkkkkkkkkkkkkka............","...........akkkkkkkkkkkkkkkkkkkkkkka............","...........akkkkkkkkkkkkkkkkkkkkkkka............","...........akkkkkkkkkkkkkkkkkkkkkkka............","...........aggggkkkkkkkkkkkkkkkgggga............","...........aggggkkkkkkkkkkkkkkkgggga............","...........aggggkkkkkkjjjkkkkkkgggga............","...........ajjjjkkkkkkjjjkkkkkkjjjja............","...........ajjjjkkkkkkjjjkkkkkkjjjja............","...........ajjjjkkkkkkjjjkkkkkkjjjja............","...........ajjjjkkkkkkjjjkkkkkkjjjja............","...........ajjjjkkkkkkjjjkkkkkkjjjja............","...........ajjjjkkkkkkjjjkkkkkkjjjja............","...........ajjjjkkkkkkjjjkkkkkkjjjja............","...........ajjjjkkkkkkjjjkkkkkkjjjja............","...........ajjjjkkkkkkjjjkkkkkkjjjja............","...........ajjjjjjjjjjjjjjjjjjjjjjja............","...........alllljjjjjjjljjjjjjjlllla............","............aaaajjjjjjjajjjjjjjaaaa.............","...............alllllllallllllla................","................aaaaaaa.aaaaaaa.................","................................................"]},"lavalord":{"pal":{"a":"#0b0b11","b":"#f0ebda","c":"#8d8471","d":"#4b475b","e":"#312e3c","f":"#c8c1aa","g":"#ffab4a","h":"#101018","i":"#ffffff","j":"#fff3a0","k":"#1d1b25","l":"#92350e","m":"#561e0b","n":"#2a2a36","o":"#15151e","p":"#0a0a10"},"rows":["...........aba...................aba............","..........ababa.................ababa...........","...........a.aba...............aba.a............",".............aca.aaaaaaaaaaaaaaaca..............","..............abaddddddddddddddba...............","...............abeeeeeeeeeeeeefa................","................aeeeeeeeeeeeeeea................","................aeeeeeeeeeeeeeea................","................aeeeeeeeeeeeeeea................","................aeeggeeeeeggeeea................","................aeeggeeeeeggeeea................","................aeeeeeeeeeeeeeea................","................aeeeeeeeeeeeeeea................","..........aaaaaaaeehhhhhhhhhheeaaaaaaa..........","......aaaadddddddeehhhhhhhhhheedddddddaaaa......",".....addddeeeeeeeeeeieeieeieeeeeeeeeeedddda.....",".....aeeeeeeeeeeeeeeieeieeieeeeeeeeeeeeeeea.....",".....aeeeeeeeeeeeeeeeeeeeeeeeeeeegeeeeeeeea.....",".....aeeeeeeegeeeeeeeeeeeeeeeeeeegeeeeeeeea.....",".....aeeeeeeegeeeeeeeeeeeeeeeeeegeeeeeeeeea.....",".....aeeeeeeeegeeeeeeeegeeeeeeeegeeeeeeeeea.....",".....aeeeeeeeegeeeeeeeegeeeeeeeegeeeeeeeeea.....",".....aeeeeeeeeegeeeeeegggeeeeeeegeeeeeeeeea.....",".....aeeeeeeeeegeeeeeegggeeeeeegeeeeeeeeeea.....",".....aeeeeeeeeeegeeeegggggeeeeegeeeeeeeeeea.....",".....aeeeeeeeeeegeeeeegggeeeeeeeeeeeeeeeeea.....",".....aeeeeeeeeeegeeeeegggeeeeeeeeeeeeeeeeea.....",".....aeeeeeeeeegeeeeeeeggeeeeeeeeeeeeeeeeea.....",".....aeeeeeeeeegeeeeeeeegeeeeeeeeeeeeeeeeea.....",".....aeeeeeeeeegeeeeeeejeeeeeeeeeeeeeeeeeea.....",".....aeeeeeeeegeeeeeeeeeeeeeeeeeeeeeeeeeeea.....",".....aeeeeeeeegeeeeeeeeeeeeeeeeeeeeeeeeeeea.....",".....aeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeea.....",".....aeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeeea.....",".....aeeeeeekkeeeeeeeekkkkeeeeeeeekkeeeeeea.....",".....allllllaaeeeeeeeeaaaaeeeeeeeeaalllllla.....",".....allllllaaeeeeeeeea..aeeeeeeeeaalllllla.....",".....allllllaaeeeeeeeea..aeeeeeeeeaalllllla.....",".....allllllaaeeeeeeeea..aeeeeeeeeaalllllla.....",".....allllllaaeeeeeeeea..aeeeeeeeeaalllllla.....",".....ammmmmmnnoooooooea..aeooooooonnmmmmmma.....","......aaaaaaoooooooooea..aeoooooooooaaaaaa......","...........aoooooooooea..aeoooooooooa...........","...........aoooooooooka..akoooooooooa...........","...........apppppppppa....apppppppppa...........","............aaaaaaaaa......aaaaaaaaa............","................................................","................................................"]},"seabeast":{"pal":{"a":"#0b0b11","b":"#f0ebda","c":"#8d8471","d":"#5484b8","e":"#eafbff","f":"#2e5582","g":"#7df0ff","h":"#1b3250","i":"#35929b","j":"#1e696f","k":"#ffffff","l":"#101018","m":"#13414a"},"rows":["................................................","................................................","................................................","................................................","....................a...........................","...................aba..........................","........aaaaaaa....aca.a........aaaaaaa.........",".......addddddda....a.aea.....aaddddddda........","........afffffa....aaaagaaaa.abaafffffa.........","........ahfffhba.aaiiiijiiiiaacaahfffha.........",".........afffacaaiijjjjjjjjjiia..afffa..........",".........afffaaaijjjjjjjjjjjjjia.afffa..........",".........ahfhaaijjjjjjjjjjjjjjjiaahfha..........","..........afaaijjjjjjjjjjjjjjjjjiaafa...........","..........ahaajjjjjjjjjjjjjjjjjjjaaha...........","...........a.ajjjggjjjjjjjjggjjjja.a............","............aijjjggjjjjjjjjggjjjjia.............","............aajjjjjjjjjjjjjjjjjjjaa.............","...........aiijjjjjjjjjjjjjjjjjjjiia............","..........aijjjjjjjjjjjjjjjjjjjjjjjia...........","..........ajjjjjjjjjjjjjjjjjjjjjjjjja...........",".........aijjjjjjjjjjjjjjjjjjjjjjjjjia..........","........aijjjjjjjjjjjjjjjjjjjjjjjjjjjia.........","........ajjjjjjjjkjjkjjkjjkjjkjjjjjjjja.........","........ajjjjjjjllllllllllllllljjjjjjja.........","........ajjjjjjjllllllllllllllljjjjjjja.........",".......aifjjjjjjllllllllllllllljjjjjjfia........","......aahjjjjjjjllllllllllllllljjjjjjjhaa.......",".....addajjjjjjjjkjjkjjkjjkjjkjjjjjjjjadda......","....adaaajjjjjjjjkjjkjjkjjkjjkjjjjjjjjaaada.....","...ada..amjjjjjjjjjjjjjjjjjjjjjjjjjjjma..ada....","....a....amjjjjjjjjjjjjjjjjjjjjjjjjjma....a.....","..........ajjjjjjjjjjjjjjjjjjjjjjjjja...........","........a.amjjjjjjjjjjjjjjjjjjjjjjjmaa..........",".......aia.ammjjjjjjjjjjjjjjjjjjjmmaaia.........",".......aja..aamjjjjjjjjjjjjjjjjjmaa.aja.........",".......ama....amjmjjjjjjjjjjjmmja...ama.........","......aia......ajammmjmjmmmmmaaja..aia..........","......aja......ajaaaajamaaaaa.aja..aja..........","......aja......aja..ajaa......aja..aja..........","......aja......aja..aja.......aja..aja..........","......ama......ama..ama.......ama..ama..........",".....aia........aiaaia.........aiaaia...........",".....aja........ajaaja.........ajaaja...........","....aijia......aijiijia.......aijiijia..........","...aijjjia....aijjjjjjia.....aijjjjjjia.........","....amjma......amjmmjma.......amjmmjma..........",".....ama........amaama.........amaama..........."]},"frostqueen":{"pal":{"a":"#0b0b11","b":"#d9f4ff","c":"#92c7dd","d":"#c9bdc0","e":"#101018","f":"#5484b8","g":"#2e5582","h":"#1b3250","i":"#c8f4ff","j":"#ffffff","k":"#998e94"},"rows":["................abaabaabaabaaba.................","................acaacaacaacaaca.................","................acbbcbbcbbcbbca.................","...............abcccccccccccccba................","...............accccccccccccccca................","...............accdddddddddddcca................","...............accdddddddddddcca................","...............accdddddddddddcca................","...............accdeedddddeedcca................","...............accdeedddddeedcca................","...............accdddddddddddcca................","...............accdddddddddddcca................","...............accdddddddddddcca................","...............accdddddddddddcca................","..............afccgggggggggggccfa...............","............aaacccccccccccccccccaaa.............","...........afffcccccccccccccccccfffa............","...........aggggggggggcccgggggggggga............","...........aggggggggggcccgggggggggga............","...........agggghhhhhgcccghhhhhgggga............","...........aggggaaaaagcccgaaaaagggga............","...........agggga...agcicga...agggga............","...........agggga...agijiga...agggga............","...........agggga..afgiiigfa..agggga............","...........agggga..agiiiiiga..agggga............","...........agggga.afggiiiggfa.agggga............","...........agggga.agggiiiggga.agggga............","...........agggga.aggggigggga.agggga............","...........aggggaafgggggggggfaagggga............","...........aggggaagggggggggggaagggga............","...........addddafgggggggggggfadddda............","...........addddagggggggggggggadddda............","...........akkkkfgggggggggggggfkkkka............","............aaaagggggggggggggggaaaa.............","...............aggggggggggggggga................","..............afgggggggggggggggfa...............","..............aggggggggggggggggga...............",".............afgggggggggggggggggfa..............",".............aggggggggggggggggggga..............",".............aggggggggggggggggggga..............","............afgggggggggggggggggggfa.............","............aggggggggggggggggggggga.............","...........afgggggggggggggggggggggfa............","...........aggggggggggggggggggggggga............","..........afhhhhhhhhhhhhhhhhhhhhhhhfa...........","...........aaaaaaaaaaaaaaaaaaaaaaaaa............","................................................","................................................"]},"shadowlord":{"pal":{"a":"#0b0b11","b":"#2a2a36","c":"#788196","d":"#484f5d","e":"#b26bff","f":"#2b2f38","g":"#15151e","h":"#c9bdc0","i":"#efe6ea","j":"#5e4290","k":"#3c2257","l":"#1e1e28","m":"#221333","n":"#0a0a10"},"rows":[".............abaacccccccccccccaaba..............","............ababaddddddeddddddababa.............",".............a.abdfffffffffffdba.a..............","................agaaaaaaaaaaaga.................","................ahiiiiiiiiiiiha.................","................ahhhhhhhhhhhhha.................","................ahhhhhhhhhhhhha.................","................ahhhhhhhhhhhhha.................","................ahheehhhhheehha.................","................ahheehhhhheehha.................","................ahhhhhhhhhhhhha.................","................ahhhhhhhhhhhhha.................","................ahhhhhhhhhhhhha.................","............aaaaahhhhhhhhhhhhhaaaaa.............","...........ajjjjjkkkkkkkkkkkkkjjjjja............","...........akkkkkkkkkkkkkkkkkkkkkkka............","...........alllkkkkkkkkkkkkkkkkkllla............","...........allllllllllkkklllllllllla............","...........allllllllllkkklllllllllla............","...........allllllllllkkklllllllllla............","...........allllllllllkkklllllllllla............","...........allllllllllkkklllllllllla............","...........allllllllllkkklllllllllla............","...........allllllllllkkklllllllllla............","...........allllllllllkkklllllllllla............","...........allllllllllllllllllllllla............","...........allllllllllllllllllllllla............","...........allllllllllllllllllllllla............","...........allllllllllllllllllllllla............","...........allllllllllllllllllllllla............","...........ahhhhlllllllllllllllhhhha............","...........ahhhhlllllllllllllllhhhha............","...........ahhhhllllllkkkllllllhhhha............","...........akkkkllllllkkkllllllkkkka............","...........akkkkllllllkkkllllllkkkka............","...........akkkkllllllkkkllllllkkkka............","...........akkkkllllllkkkllllllkkkka............","...........akkkkllllllkkkllllllkkkka............","...........akkkkllllllkkkllllllkkkka............","...........akkkkllllllkkkllllllkkkka............","...........akkkkllllllkkkllllllkkkka............","...........akkkkllllllkkkllllllkkkka............","...........akkkkgggggggkgggggggkkkka............","...........ammmmgggggggmgggggggmmmma............","............aaaagggggggagggggggaaaa.............","...............annnnnnnannnnnnna................","................aaaaaaa.aaaaaaa.................","................................................"]},"mechatyrant":{"pal":{"a":"#0b0b11","b":"#ff5a4a","c":"#556478","d":"#222931","e":"#38424d","f":"#fff3a0","g":"#92a6ba","h":"#5c6b7d","i":"#ffe97a","j":"#ffffff","k":"#ffab4a","l":"#38424e","m":"#2a2a36","n":"#15151e","o":"#0a0a10"},"rows":["...............................aba..............","..............................aca...............",".............................aca................","..................aaaaaaaaaaaada................","......a...a......acccccccccccca.......a...a.....",".....aba.aba.....aeeeeeeeeeeeea......aba.aba....","....acecaceca....aeeeeefeeeeeea.....acecaceca...","....aeeeaeeea....aeeeeeeeeeeeea.....aeeeaeeea...","....aeeeaeeea....aebbbbbbbbbbea.....aeeeaeeea...","....aeeeaeeea....aebbbbbbbbbbea.....aeeeaeeea...","...aceeeceeea....aeeeeeeeeeeeea....aceeeceeea...","...aeeeeeeeea....aeeeeeeeeeeeea....aeeeeeeeea...","...aeeeeeeeea....aeeeeeeeeeeeea....aeeeeeeeea...","...aeeeeeeeeaaaaaaeeeeeeeeeeeeaaaaaaeeeeeeeea...","...aeeeeeeeegggggghhhhhhhhhhhhggggggeeeeeeeea...","...aeeeeeeeehhhhhhhhhhhhhhhhhhhhhhhheeeeeeeea...","...aeeeeeeeehhhhhhhhhhhhhhhhhhhhhhhheeeeeeeea...","...aeeeeeeeehhhhhhhhhhhhhhhhhhhhhhhheeeeeeeea...","...aeeeeeeeehhhhhhhhhhhhhhhhhhhhhhhheeeeeeeea...","...adeeeeeeehhhhhhhhhhhhhhhhhhhhhhhheeeeeeeda...","....ahhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhha....","....ahhhhhhhhhhhhhhhhhhihhhhhhhhhhhhhhhhhhha....","....ahhhhhhhhhhhhhhhhhiiihhhhhhhhhhhhhhhhhha....","....ahhhhhhhhhhhhhhhhiijiihhhhhhhhhhhhhhhhha....","....ahhhhhhhhhhhhhhhhiiiiihhhhhhhhhhhhhhhhha....","....ahhhhhhhhhhhhhhhiiiiiiihhhhhhhhhhhhhhhha....","....ahhhhhhhhhhhhhhhhiiiiihhhhhhhhhhhhhhhhha....","....ahhhhhhhhhhhhhhhhiiiiihhhhhhhhhhhhhhhhha....","....ahhhhhhhhhhhhhhhhhiiihhhhhhhhhhhhhhhhhha....","....ahhhhhhhhhhhhhhhhhhihhhhhhhhhhhhhhhhhhha....","....ahhhhhhhheeeeeeeeeeeeeeeeeeeehhhhhhhhhha....","....ahhhhhhhheeeeeeeeeeeeeeeeeeeehhhhhhhhhha....","....ahhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhha....","....ahhhhhhhhhhkhhhhkhhhhhkhhhhkhhhhhhhhhhha....","....aeeeeeehhhhhhhhhhhhhhhhhhhhhhhhhheeeeeea....","....aeeeeeehhhhhhhhhhhhhhhhhhhhhhhhhheeeeeea....","....aeeeeeellhhhhhhhhhllllhhhhhhhhhlleeeeeea....","....aeeeeeeaaeeeeeeeeeaaaaeeeeeeeeeaaeeeeeea....","....addddddaaeeeeeeeeea..aeeeeeeeeeaadddddda....",".....aaaaaa.aeeeeeeeeea..aeeeeeeeeea.aaaaaa.....","............aeeeeeeeeea..aeeeeeeeeea............","............aeeeeeeeeea..aeeeeeeeeea............","...........aaeeeeeeeeea..aeeeeeeeeeaa...........","..........ammnnnnnnnnna..annnnnnnnnmma..........","..........annnnnnnnnnna..annnnnnnnnnna..........","..........annnnnnnnnnna..annnnnnnnnnna..........","..........aoooooooooooa..aoooooooooooa..........","...........aaaaaaaaaaa....aaaaaaaaaaa..........."]},"thunderdragon":{"pal":{"a":"#0b0b11","b":"#5e4290","c":"#3c2257","d":"#f0ebda","e":"#7756b8","f":"#492e7c","g":"#fff3a0","h":"#101018","i":"#2b1b4d","j":"#ffffff","k":"#221333","l":"#bc8e2d","m":"#7c5a16"},"rows":["................................................","................................................","................................................","..........a.....................................",".........aba....................................","........abcba...................a......a........","........acccba.................ada....ada.......","........accccba.................ada.a.aa........","........acccccba................aaaaeadaa.......","........accccccba..............aeeeefefeea......","........acccccccbaa...........aefffffffffea.....","........accccccccbba.........aefffffffffffea....",".......abccccccccccba........afffffffgfffffa....",".......accccccccccccba......aefffffffffffffeaa..",".......acccccccccccccba.....aaffffffffffffffeha.",".......accccccccccccccba...aeeffffffffffffffffa.",".......acccccccccccccccba.aefffffffffffffiifiia.",".......accccccccccccccccbaeffffffffifiiiiaajaa..",".......akkkkkkkkkkkkkkkkkbfffffffffaiaaaa..a....","........aaaaaaaaaaaaaaaaaafffffffffaa.....a.....","................aaaaeaaaaefffffffffea....aga....","..............aaeeeefeeeeafffffffffa.....aga....",".............aeefffffffffefffffffffa....aga.....","............aeffffffffffffffffffffia....aga.....","...........aeffffffffffffffffffffia....aga......","...........afffffffffffffffffffiia.....aggaa....","..........aeffffffffffffffffffiaa.......aagga...","..........afffffffffffffffffffa...........aga...",".........aefffffffffgfffffffffea.........aga....",".........affffffflllllllfffffffa.........aga....",".........afffffflllllllllffffffa........aga.....",".........affffflllllllllllfffffa........aga.....","........aefffflllllllllllllffffea........a......",".........afffflllllllllllllffffa................",".........afffflllllllllllllffffa................",".........afffflllllllllllllffffa................",".........aifflllllllllllllllffia................","..........affflllllllllllllfffa.................",".........aeifflllllllllllllffia.................",".......aaeaafflllllllllllllffa..................","......aeea.aifffffllllllfffffa..................",".....aeaa...afffffllllllfffffa..................","....aea.....afffffllllllfffffa..................",".....aea....afffffmmlmmmfffffa..................","......aeaa..afffffaamaaafffffa..................",".......aega.afififa.a..afififa..................","........aa..ajajaja....ajajaja..................",".............a.a.a......a.a.a..................."]},"sakuraqueen":{"pal":{"a":"#0b0b11","b":"#2a2a36","c":"#15151e","d":"#ac6380","e":"#e59db8","f":"#c9bdc0","g":"#101018","h":"#bc8e2d","i":"#7c4157","j":"#998e94"},"rows":["................................................",".................aaaaaaaaaaaaa..................","................abbbbbbbbbbbbba.................","...............abccccccddcccccba................","..............aedccccccccccccccaa...............","...............accfffffffffffcceea..............","...............accfffffffffffccaa...............","...............accfffffffffffcca................","...............accfggfffffggfcca................","..............aaccfggfffffggfcca................",".............aeeccfffffffffffccaaa..............","..............aaccfffffffffffccaeea.............","...............accfffffffffffccaaa..............","...............accfffffffffffcca................","..............aeccdddddddddddccea...............","............aaahcchhhhhhhhhhhcchaaa.............","...........aeeehcchhhhhhhhhhhccheeea............","...........addddddddddhhhdddddddddda............","...........addddddddddhhhdddddddddda............","...........addddiiiiidhhhdiiiiidddda...a........","...........addddaaaaadhhhdaaaaadddda..aea.......","...........adddda...adhhhda...adddda.aeda.......","...........adddda...adhhhda...adddda.adda.......","...........adddda..aedhhhdea..addddaaedda.......","...........adddda..addhhhdda..addddaeddda.......","...........adddda.aedddddddea.addddadddia.......","...........adddda.addddddddda.addddediia........","...........adddda.addddddddda.addddiiaa.........","...........addddaaedddddddddeaaddddaa...........","...........addddaadddddddddddaadddda............","...........affffaedddddddddddeaffffa............","...........affffadddddddddddddaffffa............","...........ajjjjedddddddddddddejjjja............","............aaaadddddddddddddddaaaa.............","...............addddddddddddddda................","..............aedddddddddddddddea...............","..............addddddddddddddddda...............",".............aedddddddddddddddddea..............",".............addddddddddddddddddda..............",".............addddddddddddddddddda..............","............aedddddddddddddddddddea.............","............addddddddddddddddddddda.............","...........aedddddddddddddddddddddea............","...........addddddddddddddddddddddda............","..........aeiiiiiiiiiiiiiiiiiiiiiiiea...........","...........aaaaaaaaaaaaaaaaaaaaaaaaa............","................................................","................................................"]},"voidmaster":{"pal":{"a":"#0b0b11","b":"#a4dbf5","c":"#619cc1","d":"#3c2257","e":"#231138","f":"#3e6c8e","g":"#c9bdc0","h":"#b26bff","i":"#ffffff","j":"#150a25"},"rows":["..............abbbaaba.aba.abaaaa...............","...............aca.acaadcaaacabbba..............","...............acaaacddecddacaaca...............","...............afaddceeeceedcaafa...............","................adeeeeegeeeeedaa................","................aeeeegggggeeeea.................","...............adeeegggggggeeeda................","...............aeeegggggggggeeea................","...............aeeeghggggghgeeea................","..............adeeegggggggggeeeda...............","...............aeegggggigggggeea................","...............aeeegggghggggeeea................","..............adeeegggggggggeeeda...............","..............aeeeegggggggggeeeea...............","...........aaaaeeeeeghggghgeeeeeaaaaa...........","..........addddeeeeeegggggeeeeeeadddda..........","..........aeeeeeeeeeeeegeeeeeeeeaeeeea..........","..........aeeeejjjjjjeeeeejjjjjjaeeeea..........","..........aeeeeaaaaaaeeeeeaaaaaaaeeeea..........","..........aeeeea....aeeeeea.....aeeeea..........","..........aeeeea....aeeeeea.....aeeeea..........","..........aeeeea...adeeheeda....aeeeea..........","..........aeehea...aeehiheea....aeeeea..........","..........aeeeea..adeehhheeda...aeeeea..........","..........aeeeea..aeehhhhheea...aheeea..........","..........aeeeea..aeeehhheeea...aeeeea..........","..........aeeeea.adeeehhheeeda..aeeeea..........","..........aeeeea.aeeeeeheeeeea..aeeeea..........","..........aeeeeaadeeeeeeeeeeeda.aeeeea..........","..........aeeeeaaeeeeeeeeeeeeea.aeeeea..........","..........aeeeeaaeeeeeeeeeeeeea.aeeeea..........","..........aeeeeadeeeeeeeeeeeeedaaeeeea..........","..........aejjjaeeeeeeeeeeeeeeeaajjeja..........","..........ajaaadeeeeeeeeeeeeeeedaaaja...........",".........ada..aeeheeeeeeeeeeeeeea..ada..........",".........aea..aeeeeeeeeeeeeeeeeea..aea..........","........adja.adeeeeeeeeeeeeeeeheda.ajda.........",".......adja..aeeeeeeeeeeeeeeeeeeea..ajda........",".......aja..adeeeeeeeeeeeeeeeeeeeda..aja........","......ada...aeeeeeeeeeeeeeeeeeeeeea...ada.......",".......a....aeeeeeeeeeeeeeeeeeeeeea....a........","...........adeeeeeeeeeeeeeeeeeeeeeda............","...........aeeeeeeeeeeeeeeeeeeeeeeea............","..........adeeeeeeeeeeeeeeeeeeeeeeeda...........","..........aeeeeeeeeeeeeeeeeeeeeeeeeea...........",".........adejjjjjjjejjjejjjjjjjejjejda..........","..........ajaaaaaaajaaajaaaaaaajaajaa...........",".........ada.......adada.......adda............."]},"hero2":{"pal":{"a":"#0b0b11","b":"#2a2a36","c":"#5e4290","d":"#3c2257","e":"#15151e","f":"#c99b76","g":"#b26bff","h":"#624429","i":"#221333","j":"#8a6248","k":"#1e1e28","l":"#0a0a10"},"rows":["................................","...........a.a..a.a.............","..........ababaababaa...........",".........acdcdccdcdcca..........",".........addddddddddda..........",".........addddddddddda..........",".........addefffffedda..........",".........addeeeeeeedda..........",".........addgeeeegedda..........",".........addgeeeegedda..........",".........addfffffffdda..........","........aaddddddddddda..........",".......accdddddddddddca.........",".......adddddddddddddda.........",".......adddddddddddddda.........",".......adddddddddddddda.........",".......adddddddddddddda.........",".......adddddddddddddda.........",".......adddddddddddddda.........",".......adddhhhhhhhhddda.........",".......adddhhhhhhhhddda.........",".......afffddddidddfffa.........",".......ajjjkkkkakkkfjja.........","........aaakkkkakkkkaa..........","..........akkkkakkkka...........","..........akkkkakkkka...........","..........akkkkakkkka...........","..........akkkkakkkka...........","..........aeeeebeeeea...........","..........aeeeeeeeeea...........","..........allllllllla...........","...........aaaaaaaaa............"]},"hero3":{"pal":{"a":"#0b0b11","b":"#8e6943","c":"#624429","d":"#eec9a3","e":"#c99b76","f":"#101018","g":"#f0cd68","h":"#bc8e2d","i":"#1e1e28","j":"#101016","k":"#8a6248","l":"#15151e","m":"#2a2a36","n":"#0a0a10"},"rows":["..............aba...............",".............abcba..............",".............accca..............","............aacccaa.............","...........addcccdda............","..........adeeeeeeeda...........","..........aeeeeeeeeea...........","..........aefeeeefeea...........","..........aefeeeefeea...........","..........aefeeeefeea...........","......aaaaaeeeeeeeeeaaaa........",".....aggggghhhhhhhhhgggga.......",".....ahhhhiiiihhiiiihhhha.......",".....ahhhhiiiihhiiiihhhha.......",".....aiiiiiiiihhiiiiiiiia.......",".....aiiiiiiiihhiiiiiiiia.......",".....aiiiiiiiihhiiiiiiiia.......",".....aiiiiiiiiiiiiiiiiiia.......",".....aiiiiiiiiiiiiiiiiiia.......",".....aiiiccccchhccccciiia.......",".....aiiiccccchhccccciiia.......",".....aeeeiiiijjjjjiiieeea.......",".....akkkiiiiaaaaaiiiekka.......","......aaaiiiia...aiiiiaa........","........aiiiia...aiiiia.........","........aiiiia...aiiiia.........","........aiiiia...aiiiia.........","........aiiiia...aiiiia.........","........allllma.amlllla.........","........allllla.allllla.........","........annnnna.annnnna.........",".........aaaaa...aaaaa.........."]},"hero4":{"pal":{"a":"#0b0b11","b":"#f0cd68","c":"#bc8e2d","d":"#c9bdc0","e":"#101018","f":"#6ec491","g":"#41936a","h":"#2b5d41","i":"#8affc1","j":"#7c5a16","k":"#998e94"},"rows":["................................","................................","...........aaaaaaaaa............","..........abbbbbbbbba...........",".........abcccccccccba..........",".........accdddddddcca..........",".........accdddddddcca..........",".........acceddddedcca..........",".........acceddddedcca..........",".........acceddddedcca..........",".........accdddddddcca..........","........aaccccccccccca..........",".......affccggccgggccfa.........",".......aggccggccgggccga.........",".......aggcchhcighhccga.........",".......aggcjaaiigaaccga.........",".......aggcaafcigfagcga.........",".......agggaagggggaggga.........",".......agggaagggggaggga.........",".......agggafgggggfggga.........",".......agggagggggggggga.........",".......adddfgggggggddda.........",".......akkkggggggggdkka.........","........aaagggggggggaa..........",".........afgggggggggfa..........",".........aggggggggggga..........","........afgggggggggggfa.........","........aggggggggggggga.........","........aggggggggggggga.........",".......afgggggggggggggfa........",".......aggggggggggggggga........","......afhhhhhhhhhhhhhhhfa......."]},"hero5":{"pal":{"a":"#0b0b11","b":"#d96a1e","c":"#92350e","d":"#c99b76","e":"#101018","f":"#8e6943","g":"#624429","h":"#a7751d","i":"#3f2915","j":"#8a6248","k":"#15151e","l":"#2a2a36","m":"#0a0a10"},"rows":["................................","................................","...........aaaaaaaaa............","..........abbbbbbbbbaa..........","..........acccccccccbba.........","..........accddddddccca.........","..........accddddddccca.........","..........adeddddedccca.........","..........adeddddedccca.........","..........adeddddedccca.........","..........accccccccccca.........","........aabccccccccccca.........",".......affcccghhggggcca.........",".......aggcccghhggggcca.........",".......aggcccghhggggcca.........",".......aggcccghhggggcca.........",".......agggggghhgggggga.........",".......agggggggggggggga.........",".......agggggggggggggga.........",".......agggggggggggggga.........",".......agggggggggggggga.........",".......adddggggigggddda.........",".......ajjjggggagggdjja.........","........aaaggggaggggaa..........","..........aggggagggga...........","..........aggggagggga...........","..........aggggagggga...........","..........aggggagggga...........","..........akkkklkkkka...........","..........akkkkkkkkka...........","..........ammmmmmmmma...........","...........aaaaaaaaa............"]},"plaguerat":{"pal":{"a":"#0b0b11","b":"#9c875a","c":"#74603a","d":"#8affc1","e":"#101018","f":"#4c3a20","g":"#b08a7a","h":"#15151e","i":"#0a0a10"},"rows":["................................","................................","................................","................................","................................","................................",".....................a...a......","....................aba.aba.....","....................acaabcaa....","....................acbbccbba...","...................abcccccccba..","...............a...accccccccca..","..........aaaaabaaaaccccccdcca..","........aabbbbbcbbbbcccccccccba.",".......abbccccccccccccccccccccea","......abccccccccccccccccccccccca",".....abcccccccccccccccccccccfffa",".....accccccccccccccccccccffaaa.","....abcccccccccccccccccccfaa....",".....accccccccccccccccccca......",".....accccccccccccccccccfa......","....aagfccccccccccccccccaa......","...aggaaccccccccccccccfcbba.....","..agaa.acccfccccfffcccaccca.....",".aga...acccacccfaaacccaccca.....",".aga...acccaccca..acccaccca.....",".aga...acccaccca..acccaccca.....","aga....acccaccca..acccaccca.....","aga....ahhhahhha..ahhhahhha.....",".a.....aiiiaiiia..aiiiaiiia.....","........aaa.aaa....aaa.aaa......","................................"]},"cinderbat":{"pal":{"a":"#0b0b11","b":"#4b475b","c":"#fff3a0","d":"#d96a1e","e":"#ffab4a","f":"#312e3c","g":"#92350e","h":"#1d1b25","i":"#ffffff","j":"#561e0b"},"rows":["................................","................................","................................","................................","................................",".....a.........a.........a......","....aba.....a.aca.a.....aba.....","..aababaaaaadaea.adaaaaababaa...",".abbfbfbbbbbgaaeaagbbbbbfbfbba..","abfffffffffffaagaafffffffffffba.","ahfffffffffffddgddfffffffffffha.",".affffffffffgggggggffffffffffa..",".afffffffffgggggggggfffffffffa..",".ahhfffffffggegggeggfffffffhha..","..aafffffffggegggeggfffffffaa...","...affffffgggggggggggffffffa....","...ahhhhhhfgggggggggfhhhhhha....","....aaaaaahgggiggigghaaaaaa.....","..........ajgggggggja...........","...........ajgggggja............","............agggjga.............","............aggjagda............","............ajjaajja............",".............aa..aa.............","................................","................................","................................","................................","................................","................................","................................","................................"]},"frostspider":{"pal":{"a":"#0b0b11","b":"#a4dbf5","c":"#619cc1","d":"#3e6c8e","e":"#d9f4ff","f":"#92c7dd","g":"#c8f4ff","h":"#5484b8","i":"#2e5582","j":"#ffffff","k":"#1b3250","l":"#5e92ac"},"rows":["................................","................................","................................","................................","................................","................................","...............aaaaa............","..............abbbbba...........","..........aaaaaaccca............",".........abbbbbadcda............","..........acccaeaca.............","..........acccefecea............","......a...afcfgfgffea...a.......",".....aha..afgfgfgfgfa..aha......",".....aia.aefffffffffea.aia......",".....aihaefffffffffffeahia......",".....aiaefffffffffffffeaia......",".....aihfffffjfffjfffffhia......",".....aiifffffffffffffffiia......",".....aifffffffffffffffffia......",".....aiifffffffffffffffiia......",".....aiifffffffffffffffiia......","....ahiklffffffffffffflkiha.....","....aiiaalffffffffffflaaiia.....","...ahiia.alfffffffffla.aiiha....","...aiiia..allllflllla..aiiia....","...akiia...aaaalaaaa...aiika....","..ahaiia.......a.......aiiaha...","..aiaiia...............aiiaia...","..akakka...............akkaka...","...a.aa.................aa.a....","................................"]},"emberfox":{"pal":{"a":"#0b0b11","b":"#d96a1e","c":"#92350e","d":"#ffffff","e":"#ccd2dd","f":"#ffab4a","g":"#101018","h":"#561e0b","i":"#15151e","j":"#0a0a10"},"rows":["................................","................................","................................","................................","................................","................................",".....................a...a......","....................aba.aba.....","....a...............acaabcaa....","...ada..............acbbccbba...","..adedaa...........abcccccccba..",".adeeedba......a...accccccccca..","..aeeecca.aaaaabaaaaccccccfcca..",".abcecccbabbbbbcbbbbcccccccccba.",".acccccccbccccccccccccccccccccga",".accccccccccccccccccccccccccccca","abcccccccccccccccccccccccccchhha",".acccccccccccccccccccccccchhaaa.",".accccccccccccccccccccccchaa....",".ahcccccccccccccccccccccca......","..acccccccccccccccccccccha......","..ahhchhccccccccccccccccaa......","...aahaacccccccccccccchcbba.....",".....a.accchcccchhhcccaccca.....",".......acccaccchaaacccaccca.....",".......acccaccca..acccaccca.....",".......acccaccca..acccaccca.....",".......acccaccca..acccaccca.....",".......aiiiaiiia..aiiiaiiia.....",".......ajjjajjja..ajjjajjja.....","........aaa.aaa....aaa.aaa......","................................"]},"sandworm":{"pal":{"a":"#0b0b11","b":"#e8cb84","c":"#8e6943","d":"#bc9951","e":"#624429","f":"#896b33","g":"#3f2915","h":"#ff5a4a","i":"#ffffff","j":"#74603a","k":"#9c875a","l":"#4c3a20"},"rows":["................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","................................","..............a....a............","............aabaaaacaa..........","...........abbdbbccecca.........",".........aabddddeeeeeecaa.......",".......aacadddddeeeeeeeabaa.....","......accebddddeeeeeeedbdbba....",".....aceeeedddddeeeeeddddddba...",".....aeeeeedddddeeeeeddddddda...","....aceeeeeedfdffggefddddddeba..","...aadeeeeeeeafaaaagaddddeeeeca.","..abbdeeeeeegaa....aafddeeeeeeca",".abddddeeegga........afdeeeeehea",".adddddddeaa..........ageeeeeeec","abdddddddfa............aeeeeeeea",".addddddda.............ageeeeeia",".adddddddaaaaaaaaaaaaaaaaeeeiga.",".ajjjjjjjkkkkkkkkkkkkkkkkjjjaa..",".alllllllllllllllllllllllllla...","..aaaaaaaaaaaaaaaaaaaaaaaaaa....","................................","................................"]},"tidepriest":{"pal":{"a":"#0b0b11","b":"#35929b","c":"#1e696f","d":"#c9bdc0","e":"#101018","f":"#5484b8","g":"#2e5582","h":"#1b3250","i":"#7df0ff","j":"#13414a","k":"#998e94"},"rows":["................................","................................","...........aaaaaaaaa............","..........abbbbbbbbba...........",".........abcccccccccba..........",".........accdddddddcca..........",".........accdddddddcca..........",".........acceddddedcca..........",".........acceddddedcca..........",".........acceddddedcca..........",".........accdddddddcca..........","........aaccccccccccca..........",".......affccggccgggccfa.........",".......aggccggccgggccga.........",".......aggcchhcighhccga.........",".......aggcjaaiigaaccga.........",".......aggcaafcigfagcga.........",".......agggaagggggaggga.........",".......agggaagggggaggga.........",".......agggafgggggfggga.........",".......agggagggggggggga.........",".......adddfgggggggddda.........",".......akkkggggggggdkka.........","........aaagggggggggaa..........",".........afgggggggggfa..........",".........aggggggggggga..........","........afgggggggggggfa.........","........aggggggggggggga.........","........aggggggggggggga.........",".......afgggggggggggggfa........",".......aggggggggggggggga........","......afhhhhhhhhhhhhhhhfa......."]},"stormhawk":{"pal":{"a":"#0b0b11","b":"#5e4290","c":"#3c2257","d":"#555d6d","e":"#7e899d","f":"#221333","g":"#fff3a0","h":"#a7751d","i":"#dfa93d","j":"#6d490f","k":"#383d49"},"rows":["................................","................................","................................","................................","..a.........................a...",".abaaaaaaaa.........aaaaaaaaba..",".acbbbbbbbba.......abbbbbbbbca..",".acaaccccca.......aadcccccaaca..",".acaaccccca......aeedddcccaaca..",".afaafcccca....aaeddddddccaafa..","..abaacccfaaaaaeaddddgdhhhiba...","..acaacccabbeeededdddddhhjjha...","..acaafcfaadddddddddddddjaaca...","..afa.aca.addddddddddddda.afa...","...a..afaaeddddddddddkkfa..a....",".......a.adddddddddddaaa........",".........addddddddddda..........","........aedddddddddddea.........",".........addddddddddda..........",".........addddddddddda..........","........aekdddddddddka..........",".......aeaaddddddddda...........","......aea.akdddddddka...........",".....aea...akdkdkkda............","....aeka....ajakaaha............",".....aaea..aia.a.aha............",".......a...aha...aja............","..........aaja....aia...........",".........aiia.....ajia..........","..........aa.......aa...........","................................","................................"]},"mirrorwraith":{"pal":{"a":"#0b0b11","b":"#ffffff","c":"#ccd2dd","d":"#cfd8ff","e":"#101018","f":"#99a0ad"},"rows":["................................","................................","................................","...............a................","............aaabaaa.............","..........aabbbcbbbaa...........",".........abbcccccccdba..........","........abccccccccdccba.........","........acccccccccdccca.........",".......abcccccccccdcccba........",".......acccccccccdccccca........",".......acccceecccedcccca........","......abcccceecccedccccba.......","......accccccccccccdcccca.......","......accccccccecccccccca.......","......accccccceeeccccccca.......","......accccccceeeccccccca.......","......acccccceeeeecccccca.......","......accccccceeeccccccca.......","......accccccceeeccccccca.......","......accccccccecccccccca.......","......accccccccccccccccca.......","......accccccccccccccccca.......","......accccccccccccccccca.......","......accccccccccccccccca.......","......accccccccccccccccca.......","......afccffccffccffccffa.......",".......accaaccaaccaaccaa........",".......affaaffaaffaaffa.........","........aa..aa..aa..aa..........","................................","................................"]},"bonegolem":{"pal":{"a":"#0b0b11","b":"#f0ebda","c":"#c8c1aa","d":"#5c616d","e":"#ff5a4a","f":"#8d8471","g":"#3b3f47"},"rows":["................................","................................","................................","................................","............aaaaaaaa............","...........abbbbbbbba...........","...........acccccccca...........","...........adddddddda...........","...........adedddedda...........","........aaaadedddeddaaaa........",".......abbbbddddddddbbbba.......","...aaaaaccccccccccccccccaaaaa...","..abbbbbccccccccccccccccbbbbba..","..acccccccccccccccccccccccccca..","..acccccccccccccccccccccccccca..","..acccccccccccccccccccccccccca..","..acccccccccccccccccccccccccca..","..acccccccccccccccccccccccccca..","..acccccccccccccccccccccccccca..","..acccccccccccccccccccccccccca..","..acccccccccccccccccccccccccca..","..acccccccccccccccccccccccccca..","..acccccccccccccccccccccccccca..","..acccccccccccccccccccccccccca..","..acccccccccccccccccccccccccca..","..acccccccccccccccccccccccccca..","..adddddfccccccffccccccfddddda..","..adddddaddddddaaddddddaddddda..","..adddddaddddddaaddddddaddddda..","..agggggaddddddaaddddddaggggga..","...aaaaaaggggggaaggggggaaaaaa...",".........aaaaaa..aaaaaa........."]},"voidmoth":{"pal":{"a":"#0b0b11","b":"#b26bff","c":"#2a2a36","d":"#15151e","e":"#3c2257","f":"#231138","g":"#150a25","h":"#0a0a10"},"rows":["...........a........a...........","..........aba......aba..........","...........aca....aca...........","............acaa.aca............",".............accaca.............",".......a.....addca.....a........","...aaaaeaaaaacdddcaaaaaeaaaa....","..aeeeefeeeeaadddaaeeeefeeeea...",".aefffffffffeadddaefffffffffea..","aefffffefffffedddefffffefffffea.","affffeeeeeffffdddffffeeeeeffffa.","efffeeeeeeefffdddfffeeeeeeefffea","affffeeeeeffffdddffffeeeeeffffa.","agfffffefffffgdddgfffffefffffga.",".agfffffffffgadddagfffffffffga..","..aggggffgggaadddaagggffgggga...","...aaaaffaaa.addda.aaaffaaaa....","...aaeeffeeeaadddaaeeeffeeaa....","..aeefffffffeedddeefffffffeea...","..afffffffffffdddfffffffffffa...",".aeffffffbffffdddffffbffffffea..","..afffffffffffdddfffffffffffa...","..aggfffffffggdddggfffffffgga...","...aagggfgggaahhhaagggfgggaa....",".....aaagaaa..aaa..aaagaaa......","........a.............a.........","................................","................................","................................","................................","................................","................................"]},"stardevourer":{"pal":{"a":"#0b0b11","b":"#f0ebda","c":"#8d8471","d":"#3c2257","e":"#231138","f":"#b26bff","g":"#c8c1aa","h":"#ffffff","i":"#101018","j":"#fff3a0","k":"#150a25","l":"#312e3c","m":"#4b475b","n":"#1d1b25"},"rows":["................................................","................................................",".....a...................................a......","....aba.................................aba.....",".....aba...............................aba......","......aba.............................aba.......","......aca.............................aca.......",".......aba...........................aba........",".......aca.............a.............aca........","........aba.......aaaaadaaaaa.......aba.........",".........aba....aadddddedddddaa....aba..........",".........aca..aaddeeeeeeeeeeeddaa..aca..........","..........abaaddeeeeeeeeeeeeeeeddaaba...........","...........aadeeeeeeeeefeeeeeeeeedaa............","....a......adeeeeeeeeeeeeeeeeeeeeeda......a.....","...aba....adeeeeeeeeeeeeeeeeeeeeeeeda....aba....","....aba..adeeefeeeeeeeeeeeeeeeeefeeeda..aba.....",".....abaadeeeeeeeeeeeeeeeeeeeeeeeeeeedaaba......",".....acaaeeeeeeeeeeeeeeeeeeeeeeeeeeeeeaaca......","......abdeeeeeeeeeeeeeeeeeeeeeeeeeeeeedba.......",".......ageeeeeeeeeeeeeeeeeeeeeeeeeeeeega........",".......aeeeeeeeheeeheeeheeeheeeheeeeeeea........",".......aeefeeeeeeeeiiiiiiiiieeeeeeeefeea........",".......aeeeeeeeeeiiiiiijiiiiiieeeeeeeeea........","......adeeeeeeeeiiiiiiiiiiiiiiieeeeeeeeda.......",".......aeeeeeeeiiijiiiiiiiiiiiiieeeeeeea........",".......aeeeeeeeiiiiiiiiiiiiijiiieeeeeeea........",".......aeeeeeeeiiiiiiiiiiiiiiiiieeeeeeea........",".......aeeeeeeiiiiiiiiihiiiiiiiiieeeeeea........",".......akeeeeeeiiiiiiiiiiiiiiiiieeeeeeka........","........aeeeeeeiiiiijiiiiiiiiiiieeeeeea.........","........akeeeeliiiiiiiiiiijiiiiileeeeka.........",".........akeellliiiiiiiiiiiiiiillleeka..........","..........akllllliiiiiiiiiiiiilllllka...........","...........allllllliiiiiiiiillllllla............","...........alllhlllhlllhlllhlllhllla............","..........amlllllllllllllllllllllllma...........","...........allllllllllllllllllllllla............","...........allllllllllllllllllllllla............","...........anlllllllllllllllllllllna............","............anlllllllllllllllllllna.............","............aannlllllllllllllllnna.a............","...........amaaannlllllllllllnnaa.ama...........","...........ala..aannlnnlnnnnlaa...ana...........","...........ana....aanaanaaaana.....ama..........","............ama.....amaa....ama....ala..........","............ana.....ana.....ana....ana..........",".............a.......a.......a......a..........."]},"moonwitch":{"pal":{"a":"#0b0b11","b":"#5e4290","c":"#ffe97a","d":"#3c2257","e":"#7756b8","f":"#492e7c","g":"#221333","h":"#c9bdc0","i":"#101018","j":"#bc8e2d","k":"#ffffff","l":"#998e94"},"rows":["...................abbba....acaa................",".................aaadddaaaaaaaaca...............",".............aaaaeeefdfeeeeeeeaaaa..............","............abbbbdddddddddddddbbcba.............","............agggddddddddddddddddgga.............",".............aaaffhhhhhhhhhhhffcaa..............","...............affhhhhhhhhhhhcfa................","...............affhhhhhhhhhhhffa................","...............affhiihhhhhiihffa................","...............affhiihhhhhiihffa................","...............affhhhhhhhhhhhffa................","...............affhhhhhhhhhhhffa................","...............affhhhhhhhhhhhffa................","...............affhhhhhhhhhhhffa................","..............abffdddddddddddffba...............","............aaajffjjjjjjjjjjjffjaaa.............","...........abbbjffjjjjjjjjjjjffjbbba............","...........addddddddddjjjdddddddddda............","...........addddddddddjjjdddddddddda............","...........addddgggggdjjjdgggggdddda............","...........addddaaaaadjjjdaaaaadddda............","...........adddda...adjcjda...adddda............","...........adddda...adckcda...adddda............","...........adddda..abdcccdba..adddda............","...........adddda..adcccccda..adddda............","...........adddda.abddcccddba.adddda............","...........adddda.adddcccddda.adddda............","...........adddda.addddcdddda.adddda............","...........addddaabdddddddddbaadddda............","...........addddaadddddddddddaadddda............","...........ahhhhabdddddddddddbahhhha............","...........ahhhhadddddddddddddahhhha............","...........allllbdddddddddddddblllla............","............aaaadddddddddddddddaaaa.............","...............addddddddddddddda................","..............abdddddddddddddddba...............","..............addddddddddddddddda...............",".............abdddddddddddddddddba..............",".............addddddddddddddddddda..............",".............addddddddddddddddddda..............","............abdddddddddddddddddddba.............","............addddddddddddddddddddda.............","...........abdddddddddddddddddddddba............","...........addddddddddddddddddddddda............","..........abgggggggggggggggggggggggba...........","...........aaaaaaaaaaaaaaaaaaaaaaaaa............","................................................","................................................"]}};
/* ---------- sprite atlas (fixed grid layout) ----------
   All 76 sprites are packed into ONE atlas with a fixed grid: 8 columns,
   96x96 cells, order = ATLAS_KEYS (row-major). Each cell holds ONE coarse
   sprite (32x32 grid x3 blocks, bosses 48x48 x2 blocks — always integer
   blocks, so pixels stay perfectly chunky). The same layout ships as
   assets/atlas_v6.png + assets/atlas_v6.json (this point data reproduces
   them pixel-by-pixel, verified at build time). At load, the point data is pre-rendered
   into a single offscreen sprite sheet (plus a white-tinted sheet for the
   hit-flash); the atlas PNG file is loaded in parallel and swapped in as
   the sheet source as soon as it arrives — identical layout, so the swap
   is invisible. Every sprite draw is now ONE drawImage with a source rect
   from the single sheet (no per-sprite canvases anymore). */
var ATLAS_KEYS=["hero","slime","mushroom","bat","brute","skeleton","goblin","spider","ghost","golem","imp","witch","knight","archer","iceslime","fireslime","electroslime","boar","treant","assassin","thundermage","gargoyle","wolf","snowwolf","scorpion","mummy","frog","crab","mechguard","vampire","werewolf","skeletonmage","skeletonarcher","goblinsaman","goblinbomber","bee","wasp","maneater","snowman","lavadog","icefairy","thunderelemental","shadowgolem","sakurayoukai","starfairy","crystalscorpion","voidwalker","dragonborn","magmagolem","phantombutterfly","slimeking","skeletonemperor","lavalord","seabeast","frostqueen","shadowlord","mechatyrant","thunderdragon","sakuraqueen","voidmaster","hero2","hero3","hero4","hero5","plaguerat","cinderbat","frostspider","emberfox","sandworm","tidepriest","stormhawk","mirrorwraith","bonegolem","voidmoth","stardevourer","moonwitch"];
var ATLAS_COLS=8, ATLAS_CELL=96;
var ATLAS_RECT={};
ATLAS_KEYS.forEach(function(k,i){ ATLAS_RECT[k]={x:(i%ATLAS_COLS)*ATLAS_CELL, y:Math.floor(i/ATLAS_COLS)*ATLAS_CELL}; });
function renderSpriteCell(g2,key,ox,oy,white){
  var sp=SPRITES[key]; if(!sp) return;
  /* v6 coarse grids: one point = one integer block of sheet pixels
     (32-wide grids -> 3px blocks, 48-wide boss grids -> 2px blocks). */
  var _bw=ATLAS_CELL/((sp.rows[0]||'').length||ATLAS_CELL), _bh=ATLAS_CELL/(sp.rows.length||ATLAS_CELL);
  for(var yy=0;yy<sp.rows.length;yy++){ var row=sp.rows[yy]||''; var xx=0;
    while(xx<row.length){ var ch=row.charAt(xx); if(ch==='.'||ch===' '){ xx++; continue; }
      var x2=xx+1;
      if(white){ while(x2<row.length&&row.charAt(x2)!=='.'&&row.charAt(x2)!==' ') x2++; g2.fillStyle='#ffffff'; }
      else { while(x2<row.length&&row.charAt(x2)===ch) x2++; g2.fillStyle=sp.pal[ch]||'#ff00ff'; }
      g2.fillRect(ox+xx*_bw,oy+yy*_bh,(x2-xx)*_bw,_bh); xx=x2; } }
}
function buildSheet(white){
  var rows=Math.ceil(ATLAS_KEYS.length/ATLAS_COLS);
  var c=document.createElement('canvas'); c.width=ATLAS_COLS*ATLAS_CELL; c.height=rows*ATLAS_CELL;
  var g2=c.getContext('2d');
  ATLAS_KEYS.forEach(function(k){ var r=ATLAS_RECT[k]; renderSpriteCell(g2,k,r.x,r.y,white); });
  return c;
}
var _sheetN=buildSheet(false), _sheetW=buildSheet(true), _sheetFile=null;
var _atlasImg=new Image();
_atlasImg.onload=function(){ if(_atlasImg.width===ATLAS_COLS*ATLAS_CELL) _sheetFile=_atlasImg; try{ paintCharThumbs(); paintCharPreview(); }catch(e){} };
_atlasImg.src='assets/atlas_v6.png';
/* Draw one sprite from the atlas sheet. Returns false only for unknown keys
   (the caller then uses its code-drawn fallback body). Flip / bob / flash
   are applied by the callers' transforms, exactly as before. */
function drawSpr(key,white,dx,dy,dw,dh){
  var r=ATLAS_RECT[key]; if(!r) return false;
  /* v9 hardening: a sprite whose point data is missing must NOT silently
     collapse to the caller's fallback when the atlas FILE sheet (which is
     packed independently) has its cell — draw from the file sheet. Only
     the white flash sheet truly needs the point data. (Root cause of the
     "every hero looks the same" bug: SPRITES.voidmaster was missing its
     closing brace, so hero2..hero5 parsed as ITS properties and
     SPRITES.hero2..5 were undefined; that brace is fixed, and this guard
     makes the failure mode impossible to repeat silently.) */
  if(white){ if(!SPRITES[key]) return false; ctx.drawImage(_sheetW,r.x,r.y,ATLAS_CELL,ATLAS_CELL,dx,dy,dw,dh); return true; }
  if(!SPRITES[key]&&!_sheetFile) return false;
  ctx.drawImage(_sheetFile||_sheetN,r.x,r.y,ATLAS_CELL,ATLAS_CELL,dx,dy,dw,dh);
  return true;
}
/* v9: per-colour tinted copy of the white sheet (alpha mask -> flat colour),
   cached. drawPlayer lays the hero's own cell from this sheet slightly
   larger BEHIND the real sprite = a signature-colour rim light, so each of
   the five heroes carries an unmistakable coloured outline in game. */
var _tintSheets={};
function tintSheetFor(col){
  if(_tintSheets[col]) return _tintSheets[col];
  var c=document.createElement('canvas'); c.width=_sheetW.width; c.height=_sheetW.height;
  var g=c.getContext('2d'); g.drawImage(_sheetW,0,0);
  g.globalCompositeOperation='source-in'; g.fillStyle=col; g.fillRect(0,0,c.width,c.height);
  _tintSheets[col]=c; return c;
}
/* ---------- weapon atlas v7 (99 sprites, 64x64) ----------
   90 weapons (ids = WEAPONS ids) + 9 special pieces (ids = SPECIALS ids;
   the dragon sword's weapon-slot id 'sp_dragon' maps to 'dragonSword').
   Packed as ONE grid atlas: 10 columns x 10 rows of 64px cells with
   explicit per-id rects (WPN_RECT, from weapons_index_v2.json; the 18
   v1.6 items ship as new_* cells mapped onto ls17..st19 / the 3 new
   specials), shipped as assets/atlas_weapons.png +
   assets/atlas_weapons.json. Same dual-insurance pattern
   as the v5 sprite atlas: the file image is loaded once and copied to
   an offscreen canvas on arrival; canvas draws use whichever is ready.
   DOM icons reuse the same file via CSS background positioning
   (wpnIconHTML). Any miss (atlas not loaded yet, unknown id) returns
   false / an emoji span, and callers fall back to the original
   procedural weapon drawing — never a blank. */
var WPN_COLS=10, WPN_CELL=64;
var WPN_RECT={"ls1":{"x":0,"y":0},"ls2":{"x":64,"y":0},"ls3":{"x":128,"y":0},"ls4":{"x":192,"y":0},"ls5":{"x":256,"y":0},"ls6":{"x":320,"y":0},"gs1":{"x":384,"y":0},"gs2":{"x":448,"y":0},"gs3":{"x":512,"y":0},"gs4":{"x":576,"y":0},"gs5":{"x":0,"y":64},"gs6":{"x":64,"y":64},"bw1":{"x":128,"y":64},"bw2":{"x":192,"y":64},"bw3":{"x":256,"y":64},"bw4":{"x":320,"y":64},"bw5":{"x":384,"y":64},"bw6":{"x":448,"y":64},"cb1":{"x":512,"y":64},"cb2":{"x":576,"y":64},"cb3":{"x":0,"y":128},"cb4":{"x":64,"y":128},"cb5":{"x":128,"y":128},"cb6":{"x":192,"y":128},"st1":{"x":256,"y":128},"st2":{"x":320,"y":128},"st3":{"x":384,"y":128},"st4":{"x":448,"y":128},"st5":{"x":512,"y":128},"st6":{"x":576,"y":128},"ls7":{"x":0,"y":192},"ls8":{"x":64,"y":192},"ls9":{"x":128,"y":192},"ls10":{"x":192,"y":192},"ls11":{"x":256,"y":192},"ls13":{"x":320,"y":192},"ls14":{"x":384,"y":192},"ls15":{"x":448,"y":192},"ls16":{"x":512,"y":192},"gs7":{"x":576,"y":192},"gs8":{"x":0,"y":256},"gs9":{"x":64,"y":256},"gs10":{"x":128,"y":256},"gs12":{"x":192,"y":256},"gs13":{"x":256,"y":256},"gs14":{"x":320,"y":256},"gs15":{"x":384,"y":256},"gs16":{"x":448,"y":256},"bw7":{"x":512,"y":256},"bw9":{"x":576,"y":256},"bw10":{"x":0,"y":320},"bw11":{"x":64,"y":320},"bw12":{"x":128,"y":320},"bw13":{"x":192,"y":320},"bw14":{"x":256,"y":320},"bw15":{"x":320,"y":320},"bw16":{"x":384,"y":320},"cb7":{"x":448,"y":320},"cb8":{"x":512,"y":320},"cb10":{"x":576,"y":320},"cb11":{"x":0,"y":384},"cb12":{"x":64,"y":384},"cb13":{"x":128,"y":384},"cb14":{"x":192,"y":384},"cb15":{"x":256,"y":384},"cb16":{"x":320,"y":384},"st8":{"x":384,"y":384},"st9":{"x":448,"y":384},"st10":{"x":512,"y":384},"st11":{"x":576,"y":384},"st12":{"x":0,"y":448},"st13":{"x":64,"y":448},"st14":{"x":128,"y":448},"st15":{"x":192,"y":448},"st16":{"x":256,"y":448},"dragonSword":{"x":320,"y":448},"hourglass":{"x":384,"y":448},"phoenixArmor":{"x":448,"y":448},"voidEye":{"x":512,"y":448},"sageStone":{"x":576,"y":448},"luckyCoinS":{"x":0,"y":512},"new_ls1":{"x":64,"y":512},"ls17":{"x":64,"y":512},"new_ls2":{"x":128,"y":512},"ls18":{"x":128,"y":512},"new_ls3":{"x":192,"y":512},"ls19":{"x":192,"y":512},"new_gs1":{"x":256,"y":512},"gs17":{"x":256,"y":512},"new_gs2":{"x":320,"y":512},"gs18":{"x":320,"y":512},"new_gs3":{"x":384,"y":512},"gs19":{"x":384,"y":512},"new_bw1":{"x":448,"y":512},"bw17":{"x":448,"y":512},"new_bw2":{"x":512,"y":512},"bw18":{"x":512,"y":512},"new_bw3":{"x":576,"y":512},"bw19":{"x":576,"y":512},"new_cb1":{"x":0,"y":576},"cb17":{"x":0,"y":576},"new_cb2":{"x":64,"y":576},"cb18":{"x":64,"y":576},"new_cb3":{"x":128,"y":576},"cb19":{"x":128,"y":576},"new_st1":{"x":192,"y":576},"st17":{"x":192,"y":576},"new_st2":{"x":256,"y":576},"st18":{"x":256,"y":576},"new_st3":{"x":320,"y":576},"st19":{"x":320,"y":576},"new_sp1":{"x":384,"y":576},"starCloak":{"x":384,"y":576},"new_sp2":{"x":448,"y":576},"echoBell":{"x":448,"y":576},"new_sp3":{"x":512,"y":576},"bloodRuby":{"x":512,"y":576},"sp_dragon":{"x":320,"y":448}};
var WPN_KEYS=Object.keys(WPN_RECT);
function wpnKeyForId(id){
  if(!id) return null;
  if(id==='sp_dragon') return 'dragonSword';
  return WPN_RECT[id]?id:null;
}
var _wpnImg=new Image(), _wpnSheet=null, _wpnReady=false;
_wpnImg.onload=function(){
  if(_wpnImg.width===WPN_COLS*WPN_CELL){
    try{ var c=document.createElement('canvas'); c.width=_wpnImg.width; c.height=_wpnImg.height; c.getContext('2d').drawImage(_wpnImg,0,0); _wpnSheet=c; }catch(e){ _wpnSheet=null; }
    _wpnReady=true;
  }
};
_wpnImg.src='assets/atlas_weapons.png';
function drawWpn(id,dx,dy,dw,dh){
  var k=wpnKeyForId(id); if(!k) return false;
  var r=WPN_RECT[k]; if(!r) return false;
  var src=_wpnSheet||((_wpnImg.complete&&_wpnImg.naturalWidth===WPN_COLS*WPN_CELL)?_wpnImg:null);
  if(!src) return false;
  ctx.imageSmoothingEnabled=false;
  ctx.drawImage(src,r.x,r.y,WPN_CELL,WPN_CELL,dx,dy,dw,dh);
  return true;
}
function wpnIconHTML(id,size,fallbackEmoji){
  var k=wpnKeyForId(id); size=size||28;
  if(!k) return '<span class="wic">'+(fallbackEmoji||'🗡️')+'</span>';
  var r=WPN_RECT[k], sc=size/WPN_CELL, bg=(WPN_COLS*WPN_CELL*sc);
  return '<span class="wicon" style="width:'+size+'px;height:'+size+'px;background-size:'+bg+'px '+bg+'px;background-position:'+(-r.x*sc)+'px '+(-r.y*sc)+'px" aria-hidden="true"></span>';
}
/* game kind -> v5 sprite key (names differ for 15 kinds); boss id -> v3 sprite key */
var KIND_SPR={mush:'mushroom',eleslime:'electroslime',toad:'frog',mech:'mechguard',skelmage:'skeletonmage',skelarcher:'skeletonarcher',gobshaman:'goblinsaman',gobbomber:'goblinbomber',yeti:'snowman',thunderelem:'thunderelemental',sakura:'sakurayoukai',crystalscorp:'crystalscorpion',dragonwarrior:'dragonborn',butterfly:'phantombutterfly',rat:'plaguerat'}; /* v6: snowwolf/wasp and the former fallback kinds now have their OWN sprite keys (same name as the kind), so they resolve directly */
var BOSS_SPR=['slimeking','skeletonemperor','lavalord','seabeast','frostqueen','shadowlord','mechatyrant','thunderdragon','sakuraqueen','stardevourer','moonwitch','voidmaster'];
/* v6: sprite keys reserved for art still in production; until the real
   sprites land, these fall back to a close existing sprite (never blank). */
var BOSS_SPR_FB={stardevourer:'thunderdragon',moonwitch:'sakuraqueen'};
var SPR_FB={plaguerat:'wolf',cinderbat:'bat',frostspider:'spider',emberfox:'wolf',sandworm:'scorpion',tidepriest:'witch',stormhawk:'thunderelemental',mirrorwraith:'ghost',bonegolem:'golem',voidmoth:'phantombutterfly',hero2:'hero',hero3:'hero',hero4:'hero',hero5:'hero'};
function enemySprKey(e){
  if(e.kind==='boss'){ var bk=BOSS_SPR[(e.bossId||1)-1]||'slimeking'; if(!SPRITES[bk]) bk=BOSS_SPR_FB[bk]||'voidmaster'; return bk; }
  var k=KIND_SPR[e.kind]||e.kind; if(!SPRITES[k]) k=SPR_FB[k]||k; return k;
}

/* ---------- themes ---------- */
var THEMES=[
  {name:'Verdant Forest', sky:['#6db3f2','#a8e063'], far:'#5b9e57', mid:'#3e7d3a', ground:'#5a3d1e', groundTop:'#3fae4a', plat:'#6b4a26', platTop:'#46b356', deco:'tree'},
  {name:'Gloomy Cavern', sky:['#1c2340','#3a2b5c'], far:'#2a2f52', mid:'#232742', ground:'#2c2c3e', groundTop:'#4a4a66', plat:'#3a3a52', platTop:'#5c5c80', deco:'crystal'},
  {name:'Lava Purgatory', sky:['#3d0f0f','#8a2a12'], far:'#5c1f14', mid:'#471812', ground:'#33150f', groundTop:'#c33d12', plat:'#4a2018', platTop:'#e05a1e', deco:'rock'},
  {name:'Twilight Castle', sky:['#2b2350','#7a4a8a'], far:'#453a75', mid:'#352c5e', ground:'#2e2a45', groundTop:'#6a5aa8', plat:'#403a63', platTop:'#7d6fc2', deco:'tower'},
  {name:'Sakura Bamboo Grove', sky:['#8ec9ee','#f9c5d5'], far:'#7ab87a', mid:'#5a9e6e', ground:'#4a3a28', groundTop:'#6abe6a', plat:'#5a6e3a', platTop:'#8ac74f', deco:'bamboo'},
  {name:'Desert Ruins', sky:['#f2c14e','#f7e08a'], far:'#d9a441', mid:'#b97f2e', ground:'#8a5f22', groundTop:'#e0aa3e', plat:'#9a7030', platTop:'#d9a441', deco:'cactus'},
  {name:'Snowbound Polar Land', sky:['#7ab8e6','#dff3ff'], far:'#a8cdea', mid:'#7aa8cc', ground:'#4a5a72', groundTop:'#eaf6ff', plat:'#5a7292', platTop:'#cfeaff', deco:'pineSnow'},
  {name:'Swamp Poison Mist', sky:['#2e4a2e','#5a7a3a'], far:'#3a5c2e', mid:'#2e4a24', ground:'#2a3018', groundTop:'#6a8a2e', plat:'#3a4020', platTop:'#7a9e3a', deco:'mushGiant'},
  {name:'Sky Islands', sky:['#5aa8f2','#bfe8ff'], far:'#8ac4ea', mid:'#6aa8d8', ground:'#5a6a4a', groundTop:'#7ac74f', plat:'#6a7a5a', platTop:'#9ad06a', deco:'cloud'},
  {name:'Abyssal Ruins', sky:['#0a2a4a','#1a6a7a'], far:'#123f5e', mid:'#0e324a', ground:'#14283a', groundTop:'#2a8a7a', plat:'#1c3a52', platTop:'#3aa88f', deco:'coral'},
  {name:'Autumn Maple Forest', sky:['#f28a4a','#f7c56a'], far:'#c95e2e', mid:'#a84a24', ground:'#4a2c18', groundTop:'#d96a2e', plat:'#5e341e', platTop:'#e07a3a', deco:'maple'},
  {name:'Shadow Graveyard', sky:['#1a1a2e','#3a3a5c'], far:'#2c2c48', mid:'#222238', ground:'#22222e', groundTop:'#4a4a6a', plat:'#2e2e42', platTop:'#5a5a82', deco:'tomb'},
  {name:'Star Crystal Plains', sky:['#120a2e','#3a1a6e'], far:'#2c1a5e', mid:'#20124a', ground:'#241840', groundTop:'#6a4ac2', plat:'#301e5e', platTop:'#8a6ae0', deco:'starCrystal'},
  {name:'Ruined Mech City', sky:['#3a4452','#7a8899'], far:'#525e6e', mid:'#3f4a58', ground:'#2c333e', groundTop:'#8a97a8', plat:'#39434f', platTop:'#a8b6c4', deco:'gear'},
  {name:'Bamboo Sea Vale', sky:['#3f7d5a','#bfe8c9'], far:'#4c8a5f', mid:'#38684a', ground:'#2e4630', groundTop:'#57b368', plat:'#3d5c3a', platTop:'#79c96a', deco:'bambooGrove'},
  {name:'Thunder Highlands', sky:['#3d3554','#8a7fa8'], far:'#574d75', mid:'#443c61', ground:'#332d47', groundTop:'#7a6fa0', plat:'#453d63', platTop:'#9a8fc2', deco:'thunderRock'},
  {name:'Dusk Harbor', sky:['#e2703a','#f7c56a'], far:'#b85c38', mid:'#96502f', ground:'#4a3220', groundTop:'#c98a4a', plat:'#5e4028', platTop:'#d9a45a', deco:'harborDeco'},
  {name:'Candy Dreamscape', sky:['#f7a8d8','#ffe3f2'], far:'#f28ac2', mid:'#e573b3', ground:'#a34a7d', groundTop:'#ff9ed2', plat:'#b95c94', platTop:'#ffc2e3', deco:'candyDeco'},
  {name:'Void Rift', sky:['#12061f','#3d1659'], far:'#2a1145', mid:'#1e0c33', ground:'#1c0b30', groundTop:'#7a3fd1', plat:'#2a1150', platTop:'#9a5fe8', deco:'voidDeco'},
  {name:'Dragonbone Wastes', sky:['#d9a441','#f2dd9a'], far:'#bd8c3a', mid:'#9c742e', ground:'#6e5222', groundTop:'#d9b45e', plat:'#7d5f28', platTop:'#e3c26e', deco:'boneDeco'}
];
/* ---------- bosses : 12, each bound to an exclusive stage theme ----------
   Rotation: every 5th stage is a boss stage, bosses cycle 1->12 in order;
   from the 11th boss onward the cycle repeats with a round multiplier on
   hp/atk (round 2 = x1.35, round 3 = x1.7, ...), reusing the normal boss
   growth curve instead of a separate inflated one. */
var BOSS_DEFS=[
  {id:1, name:'Slime King', theme:0,  themeName:'Verdant Forest · Throne Clearing', col:'#3ec6d8', skills:'Giant Bounce Crush / Split Mini-Slimes / Slime Rain'},
  {id:2, name:'Skeleton Emperor',   theme:11, themeName:'Shadow Cemetery · Imperial Tomb',   col:'#d8d8c8', skills:'Summon skeleton soldiers / bone-spear array / domain of the dead'},
  {id:3, name:'Magma Overlord',   theme:2,  themeName:'Lava Purgatory · Demon Lord\'s Throne', col:'#e8490f', skills:'Magma Eruption Pillars / Fireball Rain / Ground Lava Zones'},
  {id:4, name:'Abyssal Leviathan',   theme:9,  themeName:'Abyssal Ruins · Leviathan\'s Lair', col:'#2a7ab0', skills:'Giant Pincer Sweep / Skyward Water Pillar / Vortex Pull'},
  {id:5, name:'Frost Queen',   theme:6,  themeName:'Frozen Wastes · Frostcrown Court', col:'#aee9ff', skills:'Icicle Storm / Frozen Domain / Ice Crystal Clone'},
  {id:6, name:'Shadow Sovereign',   theme:11, themeName:'Shadow Cemetery · The Sovereign\'s Throne', col:'#5a3fd1', skills:'Shadow-assault blink chains / full-screen dark curtain / shadow-double siege'},
  {id:7, name:'Mecha Tyrant',   theme:13, themeName:'Mechanical Ruins · Tyrant\'s Factory', col:'#f2c14e', skills:'Missile Salvo / Laser Matrix / Overload Charge'},
  {id:8, name:'Thunder Dragon King',   theme:15, themeName:'Thunder Plateau · Dragon King\'s Altar', col:'#ffe97a', skills:'Multi-point lightning strikes / lightning breath / thundercloud domain'},
  {id:9, name:'Sakura Demon King',   theme:4,  themeName:'Sakura Bamboo Grove · Demon King\'s Flower Court', col:'#ff9ecb', skills:'Petal tornado / illusion double / full-screen petal barrage'},
  {id:10,name:'Starfall Devourer', theme:12, themeName:'Starlit Crystal Plains · Star-Devouring Throne', col:'#8ac4ea', skills:'Starfall rain / gravitational collapse / stardust breath'},
  {id:11,name:'Moonweaver Nightmare',   theme:3,  themeName:'Twilight Castle · Nightmare Court', col:'#c77dff', skills:'Lunar Eclipse Ray / Dream-Phantom Doubles / Dream Cage'},
  {id:12,name:'Void Sovereign',   theme:18, themeName:'Void Rift · Sovereign\'s Throne', col:'#b26bff', skills:'Void rifts / dimensional slash / summon Void Walkers'}
];
function bossIndexForStage(s){ return gameMode==='nightmare' ? (s-1) : Math.floor((s-1)/5); }
function bossDefForStage(s){ if(gameMode!=='nightmare'&&s%5!==0) return null; return BOSS_DEFS[bossIndexForStage(s)%BOSS_DEFS.length]; }
function bossRoundForStage(s){ return Math.floor(bossIndexForStage(s)/BOSS_DEFS.length)+1; }
function themeIdx(){ var bd=bossDefForStage(stage); if(bd) return bd.theme; return (stage-1)%THEMES.length; }
function themeName(){ var bd=bossDefForStage(stage); if(bd&&bd.themeName) return bd.themeName; return THEMES[themeIdx()].name; }

/* ================= story system (v4, data-driven, crash-proof) =================
   ALL boss story text lives in ONE table indexed by boss id — one row per
   boss: pre-battle line / defeat line / memory fragment. Adding a boss =
   adding a row (or nothing: rows that are missing fall back to the segment
   templates in STORY_FALLBACK, chosen by progress third). Every total in
   the text is a runtime variable: {N} = boss count (BOSS_DEFS.length),
   {n} = fragments collected so far — no total is ever hard-coded in a
   sentence. The ending hangs on the row flagged `final`, never on a
   hard-coded boss index or stage number. Act-entry lines anchor to
   fractions (0 / 25% / 50% / 75%) of the total stage count. */
var STORY_BOSS_TABLE={
 1:{pre:'The shard-light of this realm is mine to guard. The name of Star Patroller fell long ago, together with the river of stars.',post:'A hundred years…… So this is how light it feels, for the radiance to leave one\'s hands.',fragName:'Starfall Stele Inscription',frag:'The stele\'s inscription is but eight words — the star river fell into night, and the mortal world was blinded.'},
 2:{pre:'The Long Night is at peace — why do you come to disturb it? Withdraw, and I shall spare your life.',post:'Peace... it was only ever the Heart-Eater\'s excuse. Take it.',fragName:'Remnant Scroll of the Royal Court',frag:'In the year of the Shattered Stars, the royal court sent three thousand to seek the Star Cores. Eleven returned.'},
 3:{pre:'The Star Cores lie scattered across the realms. You, one person with one sword — can you reclaim them all?',post:'Endless to reclaim, yet reclaim I do. Heh — I find I have even come to admire you a little.',fragName:'Gatekeeper\'s Notes',frag:'On the third night after the radiance came into my hands, I began to hear it speak. It said: do not sleep — if you sleep, you will no longer be you.'},
 4:{pre:'The Heart-Eater\'s thralls never sleep. Guarding this afterglow, I have not closed my eyes in a hundred years.',post:'Sleepiness... it has been so long. Let me sleep for a while — even if it be an eternal slumber.',fragName:'Torn Liturgy Page',frag:'The liturgy of the long night says: The night is not the enemy. The enemy is that part of the human heart that refuses to wake.'},
 5:{pre:'Why are your eyes so clear? One untouched by the long night should not exist!',post:'Clear eyes…… Before the Starfall, everyone\'s eyes were like these.',fragName:'Chronicle of the Nameless Village',frag:'The folk of this village have forgotten what daylight looks like; their children take gray as the common color, and call the night "sky".'},
 6:{pre:'The guardians of the first five realms have all been defeated. Did you think I would bare my neck and await the blade?',post:'Losing to a Star Patroller is no disgrace. Go — deeper in, there are harder bones still.',fragName:'Halfway Stele',frag:'Beneath this stele lies a Star Patroller, who died midway through the journey. The stone bears no name, only a single footprint carved into it — may those who come after continue the march.'},
 7:{pre:'Half of the Star Cores have already been reclaimed by your hand. High above the vault of heaven, I can feel it trembling.',post:'Then shake. Shake this hundred-year Long Night to pieces.',fragName:'Lumi\'s Origins',frag:'The Star-Guide was once the last lone star in the vault of heaven. It asked to descend to the mortal world, to carry a lantern and light the Star Patroller\'s way.'},
 8:{pre:'The Long Night grants me eternal life, at the price of guarding this realm forever. What do you offer me in exchange?',post:'So eternal life is worth less than a single night of sound sleep. The Star Core is yours; I am free at last.',fragName:'Guardian\'s Last Notes',frag:'We did not betray you. We guarded the Star Core for a hundred years, awaiting only the one who would come to reclaim it — we waited too long, and our hearts corroded first.'},
 9:{pre:'{n} Star Cores have returned to their places. Star Patroller — is your grip on your sword still steady?',post:'Grip it tight. The two who lie ahead will not bandy words with you.',fragName:'Observatory Inscription',frag:'The river of stars needs no mending. So long as someone in the mortal world looks up at it, it heals itself.'},
 10:{pre:'On the night the stars fell, a Star Core plunged toward this place — I opened my mouth and caught it. For a hundred years it has burned in my belly, and I have raved within its light.',post:'It spat it out... So laying down a Star Core must be paid for with defeat. My belly is empty, yet my heart is full.',fragName:'Star Hunter\'s Notes',frag:'Some have seen the star-devouring behemoth, and say it wails at the firmament night after night — what it swallowed was not a Star Core, but a heaven it can never return to.'},
 11:{pre:'Hush — make no sound. The dreams of every Guardian of the realms are woven by me; the Heart-Eater\'s whispers, too, are threads I spin into those dreams.',post:'The dream has ended... So the one who wove the dreams was herself trapped within a dream for a hundred years. The thread is severed. How good that is.',fragName:'Inscription of the Dream Loom',frag:'Upon the loom, the remnant threads are still warm. The inscription reads: let the dream-weaver never weave her own dreams. This precept — the one who carved it was the first to break it.'},
 12:{final:true,pre:'I am the long night itself. On the night the river of stars fell, it was I who caught it.',post:'It caught hold of me…… and caged me for a hundred years. Morning light — so you were here all along.',fragName:'Mirror Inscription of the Expedition',frag:'A bronze mirror, small words engraved on its back: "This mirror marches with the Star Patroller. If the one in the mirror returns, they must be brighter than when they left."'}
};
/* Fallback lines for bosses without a dedicated row, by progress third
   (front / middle / back) — a new boss is never left without lines. */
var STORY_FALLBACK=[
 {pre:'Another warden. The glow of the fallen light shines through from behind it.',post:'As the Heart-Eater receded, its gaze regained a moment of clarity.',fragName:'Nameless Torn Page',frag:'The writing is blurred and washed away; one line alone can still be read — "Night watchman, wait for dawn."'},
 {pre:'Here the Long Night lies especially thick; the gatekeeper\'s silhouette has nearly melted into the darkness.',post:'The night has peeled back by a layer. Far away, something like an echo of morning light.',fragName:'Anonymous Notes',frag:'Gatekeepers are not cold by birth. A century of the Heart-Eater\'s corrosion, yet a thread of their original heart endures.'},
 {pre:'The nearer one draws to the heart of the Long Night, the more silent its heart-corroded guardians grow — silence is their final resistance.',post:'It gazed toward the firmament and nodded gently, as if in farewell.',fragName:'Broken Stele',frag:'The stele is about to crack, yet its inscription endures — "No night, however long, outlasts the stride of man."'}
];
var STORY_WORLD=[
 'On the night of the Starfall, the river of stars plunged from the vault of heaven, and {N} Star Cores scattered into the realms of the earth; from that night on, the mortal world has known a long night without light.',
 'The guardians who took up Star Cores were steeped in their radiance, then corroded by the Long Night; they hold their realms alone and suffer no living soul to draw near.',
 'You are the last heir of the Star Patroller line. Reclaim the Star Cores realm by realm — on the day all {N} Cores return to their place, the vault of heaven shines anew.'];
var STORY_INTRO=[
 'Star Patroller, awaken. The Long Night has endured a hundred years, and your sword, too, has slept a hundred years.',
 'Ahead lies the first realm; its Guardian holds a shard of light. Take it back, and the long night retreats by one measure.',
 'Even if you fall, the Star Patroller\'s footprints will not be erased by the night. Stand up, and walk farther than last time.',
 'Set forth. The heavens are above; all the stars are waiting for you.'];
var STORY_ACTS=[
 'The plants of this place still remember what morning light looked like.',
 'Here the night suddenly deepens. The Guardian\'s gaze is no longer that of the living.',
 'Halfway along the road. The gatekeepers, eaten hollow by the Heart-Eater, murmur in their sleep night after night, and what they speak of is still the old world before the Starfall.',
 'The end draws near. Lift your head and look — deep within the vault, a faint light already answers your footsteps.'];
var STORY_ENDING=[
 'Lumi: {N} Cores have returned — Star Patroller, look up!',
 'In the instant the final Star Core rose into the sky, the guardians of every realm opened their eyes at once; a century of the Heart-Eater\'s corrosion melted away like snow.',
 'Some gazed up at the sky, some covered their faces, and some, toward the vault of the Renewed Dawn, performed a salute a hundred years overdue.',
 'Lumi: The long night has receded. This journey — the heavens remember, the mortal world remembers, and I remember too.'];
var STORY_ENDLESS='If you wish to walk these realms again — now the road is lined with old acquaintances, and none will bar your way.';
var STORY_DEATH=[
 'Where the Star Patroller falls, the night itself gives ground by three measures. Rally your strength, and fight on.',
 'Lumi: The footprints are still here, the radiance unquenched. This time, we shall surely go farther.',
 'The long night stretches on, yet you have driven it back through several realms. When you return, continue the reclamation.'];
var STORY_SEED='Today\'s road was laid in advance by the stars. Star Patrollers of the world — walk it together.';
/* --- story runtime state --- */
var storyFrags=[], storyIntroSeen=false, storyEndingShown=false, storyPendingEndless=false, storySeedStart=false;
function storyBossTotal(){ return BOSS_DEFS.length; }
function storyCn(n){ var d=['Zero','One','Two','Three','Four','Five','Six','Seven','Eight','Nine']; if(n<10) return d[n]; if(n<20) return 'Ten'+(n%10?d[n%10]:''); if(n<100) return d[Math.floor(n/10)]+'Ten'+(n%10?d[n%10]:''); return ''+n; }
function storyFragsCount(){ var c=0; for(var i=0;i<storyFrags.length;i++) if(storyFrags[i]) c++; return c; }
function storyFill(t){ return String(t).split('{N}').join(storyCn(storyBossTotal())).split('{n}').join(storyCn(storyFragsCount())); }
function storyRowFor(bossId){
  var row=STORY_BOSS_TABLE[bossId]; if(row) return row;
  var total=Math.max(1,storyBossTotal());
  var seg=Math.min(2,Math.floor(((Math.max(1,bossId)-1)/total)*3));
  return STORY_FALLBACK[seg];
}
function storyFinalBossId(){
  for(var id in STORY_BOSS_TABLE){ if(STORY_BOSS_TABLE[id]&&STORY_BOSS_TABLE[id].final) return parseInt(id,10); }
  var last=BOSS_DEFS[BOSS_DEFS.length-1]; return last?last.id:0;
}
function storyFinalStage(){ var fid=storyFinalBossId(); for(var i=0;i<BOSS_DEFS.length;i++){ if(BOSS_DEFS[i].id===fid) return (i+1)*5; } return 0; }
/* Act entry stages: 0 / 25% / 50% / 75% of the total stage count (the theme
   rotation length); with 20 stages this lands on 1 / 6 / 11 / 16. */
function storyActStage(k){ var T=THEMES.length; return 1+Math.round([0,0.25,0.5,0.75][k]*T); }
function storyResetFrags(){ storyFrags=[]; for(var i=0;i<storyBossTotal();i++) storyFrags.push(false); }
storyResetFrags();
try{ var _storyLs=JSON.parse(localStorage.getItem('pxRogue_story_v4')||'{}'); if(_storyLs&&_storyLs.intro) storyIntroSeen=true; }catch(e){}
function storyMarkIntroSeen(){ storyIntroSeen=true; try{ localStorage.setItem('pxRogue_story_v4',JSON.stringify({intro:1})); }catch(e){} }
function storyResetRun(){ storyResetFrags(); storyEndingShown=false; storyPendingEndless=false; }
/* --- Lumi bubble: dialog mode (click to advance, skippable) + toast mode
   (auto-hides). It never pauses the game and never blocks the controls. --- */
var _bubbleQ=null,_bubbleIdx=0,_bubbleDone=null,_bubbleTimer=null;
var _dlgFreeze=false; /* a story dialog is up during play: world freezes, music ducks */
function storyBubbleShow(txt,clickable,name){
  var b=document.getElementById('storyBubble'); if(!b) return;
  document.getElementById('storyBubbleText').textContent=txt;
  var nm=document.getElementById('storyBubbleName'); if(nm&&name) nm.textContent=name;
  b.classList.toggle('clickable',!!clickable); b.classList.add('show');
}
function storyBubbleHide(){ var b=document.getElementById('storyBubble'); if(b){ b.classList.remove('show'); b.classList.remove('clickable'); } clearTimeout(_bubbleTimer); _bubbleQ=null; _bubbleDone=null; _dlgFreeze=false; }
function storyToast(txt,ms){ if(_bubbleQ) return; storyBubbleShow(txt,false); clearTimeout(_bubbleTimer); _bubbleTimer=setTimeout(storyBubbleHide,ms||3000); }
function speakerName(w){
  if(!w||w==='lumi') return '✦ Star Guide · Lumi';
  if(w==='hero') return '✦ '+(((typeof CHARACTERS!=='undefined'&&CHARACTERS[activeCharId()])||{}).name||'Star Patroller');
  if(String(w).indexOf('npc:')===0) return '✦ '+String(w).slice(4);
  return '✦ '+w;
}
/* Dialog entries are {w:'lumi'|'hero'|'npc:名字', t:'台词'}; plain strings
   passed to storyDialog are treated as Lumi lines (legacy callers). The
   dialog never blocks the touch controls, advances on bubble click, can be
   skipped wholesale, and freezes the world while it runs in play state. */
function storyDialogEx(lines,done){
  if(!lines||!lines.length){ if(done) done(); return; }
  _bubbleQ=lines.map(function(L){ return (typeof L==='string')?{t:storyFill(L),n:speakerName('lumi')}:{t:storyFill(L.t),n:speakerName(L.w)}; });
  _bubbleIdx=0; _bubbleDone=done||null;
  if(state==='play') _dlgFreeze=true;
  storyBubbleShow(_bubbleQ[0].t,true,_bubbleQ[0].n);
}
function storyDialog(lines,done){ storyDialogEx(lines,done); }
function storyBubbleAdvance(){
  if(!_bubbleQ) return;
  _bubbleIdx++;
  if(_bubbleIdx>=_bubbleQ.length){ var d=_bubbleDone; storyBubbleHide(); if(d) d(); }
  else storyBubbleShow(_bubbleQ[_bubbleIdx].t,true,_bubbleQ[_bubbleIdx].n);
}
function storyBubbleSkip(){ if(!_bubbleQ) return; var d=_bubbleDone; storyBubbleHide(); if(d) d(); }
/* --- v6 cinematic intro: the one-time Lumi prologue now plays on a black
   letterbox curtain — lines fade in/out on the black, click advances,
   skip fades straight into the game. Same lines, same play-once flag;
   only the presentation changed. While it plays the world is frozen
   (loop() skips update), so nothing can hit the player mid-prologue. --- */
var cineActive=false,_cineIdx=0,_cineLines=null,_cineTimer=null;
function playCineIntro(lines){
  var ov=document.getElementById('cineOverlay');
  var reduced=false; try{ reduced=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches); }catch(e){}
  if(!ov||reduced){ storyDialog(lines,null); return; }
  _cineLines=lines.slice(); _cineIdx=0; cineActive=true;
  ov.classList.remove('hidden'); ov.classList.remove('fadeout');
  cineShowLine();
  clearTimeout(_cineTimer); _cineTimer=setTimeout(cineAdvance,3400);
}
function cineShowLine(){ var t=document.getElementById('cineLine'); if(t) t.textContent=storyFill(_cineLines[_cineIdx]); var tx=document.getElementById('cineText'); if(tx) tx.classList.remove('dim'); }
function cineAdvance(){
  if(!cineActive) return;
  clearTimeout(_cineTimer);
  var tx=document.getElementById('cineText'); if(tx) tx.classList.add('dim');
  setTimeout(function(){
    if(!cineActive) return;
    _cineIdx++;
    if(_cineIdx>=_cineLines.length){ cineFinish(); return; }
    cineShowLine();
    clearTimeout(_cineTimer); _cineTimer=setTimeout(cineAdvance,3400);
  },460);
}
function cineFinish(){
  if(!cineActive) return;
  cineActive=false; clearTimeout(_cineTimer);
  var ov=document.getElementById('cineOverlay'); if(!ov) return;
  ov.classList.add('fadeout');
  setTimeout(function(){ ov.classList.add('hidden'); ov.classList.remove('fadeout'); },850);
}
/* Stage-entry lines: endless-mode follow-up first, then the act line whose
   proportional anchor matches this stage. */
function storyStageEnter(){
  if(storyPendingEndless){ storyPendingEndless=false; storyToast(STORY_ENDLESS,3600); return; }
  if(stage===1&&gameMode==='normal'&&deathActLine()){ storyToast(deathActLine(),3600); return; }
  for(var k=0;k<STORY_ACTS.length;k++){ if(stage===storyActStage(k)){ storyToast(STORY_ACTS[k],3000); return; } }
}
/* Run start: the intro dialog plays exactly once ever (persisted flag);
   seed / daily runs get their own atmosphere line; otherwise the stage-1
   act line applies. */
function storyIntroOrToast(){
  var seeded=storySeedStart; storySeedStart=false;
  var ci=takeCharIntro(); /* first run with this character: Lumi introduces them once */
  if(!storyIntroSeen){ storyMarkIntroSeen(); var _il=STORY_INTRO.slice(); if(ci) _il.push('Lumi:'+ci); playCineIntro(_il); return; }
  if(gameMode==='endless'||gameMode==='nightmare'){ storyToast(STORY_MODE_LINES[gameMode],3800); if(ci){ var _ci2=ci; setTimeout(function(){ storyToast('Lumi:'+_ci2,3600); },4000); } return; }
  if(gameMode==='normal'&&deathReturnDialog()){
    var _rl=deathReturnDialog().slice();
    if(ci) _rl.push({w:'lumi',t:ci});
    storyDialogEx(_rl,null);
    return;
  }
  if(ci){ storyToast('Lumi:'+ci,3800); return; }
  if(seeded){ storyToast(STORY_SEED,3000); return; }
  storyStageEnter();
}
/* Boss defeated: float the defeat line in Lumi's bubble and grant that
   boss's memory fragment (once), prompting on the banner. */
function storyBossDown(e){
  try{
    var bid=e.bossId||1, row=storyRowFor(bid);
    storyToast(row.post,3600);
    var idx=bid-1;
    if(idx>=0&&idx<storyFrags.length&&!storyFrags[idx]){
      storyFrags[idx]=true;
      setTimeout(function(){ showBanner('✦ Obtained Stardust Memory Fragment · '+storyCn(bid)+'（'+row.fragName+') —— tap the ✦ at the top right to look back'); },600);
      try{ autoSave(); }catch(e2){}
    }
  }catch(e){}
}
/* --- ending sequence (paged overlay, skippable) --- */
var _endingIdx=0,_endingDone=null,_endingLines=null;
function showEnding(done){
  _endingIdx=0; _endingDone=done||null; state='story';
  _endingLines=STORY_ENDING.slice(); var _ce=CHAR_STORY[activeCharId()]; if(_ce&&_ce.ending) _endingLines.push(_ce.ending);
  document.getElementById('endingText').textContent=storyFill(_endingLines[0]);
  document.getElementById('endingNextBtn').textContent='Continue ▸';
  show('endingScreen',true);
}
function endingAdvance(){
  _endingIdx++;
  var _el=_endingLines||STORY_ENDING;
  if(_endingIdx>=_el.length){ endingFinish(); return; }
  document.getElementById('endingText').textContent=storyFill(_el[_endingIdx]);
  if(_endingIdx===_el.length-1) document.getElementById('endingNextBtn').textContent='Enter the Endless ▸';
}
function endingFinish(){ show('endingScreen',false); var d=_endingDone; _endingDone=null; if(d) d(); }
/* --- story (world view) panel --- */
function openStory(){
  if(state!=='menu') return;
  show('startScreen',false); state='storyview';
  document.getElementById('storyBody').innerHTML=STORY_WORLD.map(function(t){ return '<p class="story-para">'+storyFill(t)+'</p>'; }).join('');
  show('storyScreen',true);
}
function closeStory(){ if(state!=='storyview') return; show('storyScreen',false); state='menu'; show('startScreen',true); }
/* --- memory (fragment collection) panel --- */
var memReturn='menu';
function openMemory(){
  if(state==='memory') return;
  if(state!=='play'&&state!=='pause'&&state!=='menu'&&state!=='stats') return;
  memReturn=state;
  if(state==='pause') show('pauseScreen',false);
  if(state==='menu') show('startScreen',false);
  if(state==='stats') show('statsScreen',false);
  state='memory'; renderMemory(); show('memoryScreen',true);
}
function closeMemory(){
  if(state!=='memory') return;
  show('memoryScreen',false); state=memReturn;
  if(state==='pause') show('pauseScreen',true);
  if(state==='menu') show('startScreen',true);
  if(state==='stats') show('statsScreen',true);
}
function renderMemory(){
  var total=storyBossTotal();
  document.getElementById('memSub').innerHTML='Defeating each Guardian drops a shard of stardust memory · Collected <b style="color:#f5c542">'+storyFragsCount()+'</b> / '+total;
  var html='';
  for(var i=1;i<=total;i++){
    var row=storyRowFor(i);
    if(storyFrags[i-1]) html+='<div class="save-slot"><div class="si"><div class="st">✦ Fragments · '+storyCn(i)+'（'+row.fragName+'）</div><div class="sd">'+row.frag+'</div></div></div>';
    else html+='<div class="save-slot"><div class="si"><div class="st mem-locked">✦ Fragment · '+storyCn(i)+'</div><div class="sd mem-locked">??? (Defeat the Guardian of Stage '+storyCn(i)+' for this to drop)</div></div></div>';
  }
  document.getElementById('memList').innerHTML=html;
}


/* ================= v1.7: interlude dialogs + map NPCs + death-cycle story =================
   Three data-driven systems, same crash-proof rules as the v4 story core:
   everything is indexed by id / node / tier, totals are runtime variables,
   and unknown keys fall back to generic atmosphere lines — never a crash,
   never a blank dialog. */

/* ---------- death count (PROFILE-level: persists across runs in its own
   localStorage key; NOT part of save slots, never reset by a run).
   COUNTING RULE (user-set): ONLY normal-mode deaths count. Endless and
   nightmare are limit-pushing challenge modes — deaths there never count
   and never change the story set. ---------- */
var deathCount=0;
try{ deathCount=Math.max(0,parseInt(localStorage.getItem('pxRogue_deaths_v1')||'0',10)||0); }catch(e){}
function saveDeathCount(){ try{ localStorage.setItem('pxRogue_deaths_v1',String(deathCount)); }catch(e){} }
/* ===== 逐死递进台词轮换制（覆盖旧五档取词） =====
   套号公式（d = 普通模式陨落次数，deathCount；仅普通模式计入）：
     d = 0        → 套 0（原版台词）
     d 在 1~10    → 套号 = d（每死一次换一套，共 10 套逐死全新）
     d 在 11~20   → 套号 = 10 + ceil((d-10)/3)（每死 3 次换一套）
     d 在 21~30   → 套号 = 13 + ceil((d-20)/4)（每死 4 次换一套）
     d 在 31 以上 → 套号 = 16 + ceil((d-30)/5)（每死 5 次换一套）
   写死套数 0~16 之外（套号 ≥17），用 STORY_DEEP_SETS 四套「深轮回」
   台词按 (套号-17)%4 轮转兜底，永不枯竭。模式门控不变：无限 / 噩梦
   的 deathSet() 恒为 0，那两个模式永远走自己的氛围句。 */
function deathSetIndexFor(d){
  d=Math.max(0,Math.floor(Number(d)||0));
  if(d<=0) return 0;
  if(d<=10) return d;
  if(d<=20) return 10+Math.ceil((d-10)/3);
  if(d<=30) return 13+Math.ceil((d-20)/4);
  return 16+Math.ceil((d-30)/5);
}
function deathSet(){ if(gameMode!=='normal') return 0; return deathSetIndexFor(deathCount); }
/* 旧名保留为别名（语义已换成套号），防漏改的引用拿到旧五档值 */
function deathTier(){ return deathSet(); }
/* 每套台词：open=开场白变体（重开第一句）/ greet=露米迎接对话（成段）/
   act=第一关入场句 / inter=幕间插入句。基调随套号递进：1~3 惊讶安慰 →
   4~6 察觉轮回 → 7~10 沉重宿命 → 11~16 传说与天命 → 深轮回麻木而温柔。 */
var STORY_SETS=[
 /* 套 0 · 从未陨落：原版台词（迎接对话为空，走原版黑幕开场与幕线） */
 {open:'',greet:null,act:'',inter:null},
 /* 套 1 · 第一次陨落 */
 {open:'Star Patroller, awaken — this awakening is unlike the one when you first set out.',
  greet:[{w:'lumi',t:'You are awake. Do not rush to rise — you truly did fall, just now. In the instant the night closed in, I spent every wisp of this faint light of mine to drag you back out of the darkness.'},{w:'hero',t:'I remember the weight of the blade as it left my hand, and I remember the warmth of your light falling upon my face.'},{w:'lumi',t:'Pain is the first seal the long night stamps upon you. Remember it, and do not fear it. The road of the first realm still waits where it was — go, and tread more firmly this time.'}],
  act:'Lumi: The green grass of the first realm is just as it was when you set out. It does not know you fell — it is enough that I know. Walk slowly, and find your breath first.',
  inter:[{w:'lumi',t:'That one time you fell — I have never dared dwell on it. If my light had been a thread slower that night... no, I will not speak of it. You are here. That outweighs everything.'}]},
 /* 套 2 · 第二次陨落 */
 {open:'This silence again. You opened your eyes faster than last time.',
  greet:[{w:'lumi',t:'The second time. Do not laugh — I mean no reproach. I have only noticed that when you open your eyes, the first thing you look for is not your wounds, but whether your sword is still at hand.'},{w:'hero',t:'While my sword remains, I can still walk. Wounds close on their own; roads do not shorten on their own.'},{w:'lumi',t:'"Well said — the road will not grow shorter." Then let us go. Standing in this night a second time, may you know more clearly than the first: to fall is not the end; to lie still is.'}],
  act:'Lumi: The same sea of forest, the same old path. But you are no longer the one who stepped in for the first time — your shadow is steadier than it was last time.',
  inter:[{w:'lumi',t:'Twice now. I am learning not to panic — each time you close your eyes, I raise the lamp a little higher; each time you open them, I know the panic was needless.'}]},
 /* 套 3 · 第三次陨落 */
 {open:'The third return to the starting point. The long night seems certain you will retreat in the face of hardship.',
  greet:[{w:'lumi',t:'Three times now, Star Patroller. I have been counting — not your defeats, but each time you push yourself up out of the dust, swifter with every rising.'},{w:'hero',t:'It put me down three times, and three times I stood back up. Sooner or later, this debt will be reclaimed — with interest.'},{w:'lumi',t:'Well said. Above the firmament the stars still wait; among the realms, thrones still stand unemptied. Go — one who sets out for the third time should have fire in their eyes.'}],
  act:'Lumi: The third time stepping into the first realm. Even the wind through the treetops sounds like an old acquaintance. Do not linger on the past — press on; nights you have never seen still lie ahead.',
  inter:[{w:'lumi',t:'Three departures, three times side by side. Sometimes I think the long night may have chosen the wrong opponent — it picked a man who grows braver the more he is beaten down.'}]},
 /* 套 4 · 第四次陨落 */
 {open:'Have you noticed — within this round of silence, echoes lie hidden.',
  greet:[{w:'lumi',t:'Wait — do not draw your sword yet. Listen: the footprints are old, the sword-marks are old; even the pacing of the Gatekeeper far away matches memory to the last beat.'},{w:'hero',t:'The long night is putting everything back in its place. It wants me to believe the roads I walked before counted for nothing.'},{w:'lumi',t:'It can lay out mountains, rivers, grasses, and trees, yet it cannot lay out your return. In the eyes of one who has made four journeys, something is no longer the same. Go — this round, we shall be more patient than it.'}],
  act:'Lumi: The fourth time standing at the forest\'s mouth. Old trees, the old road, distant mountains — all as it was. Only you are no longer the one who first came.',
  inter:[{w:'lumi',t:'This road — it feels as though we have walked it more than once. Footprints upon footprints, sword-marks over sword-marks — the long night replays old events, but we are not the people we were.'}]},
 /* 套 5 · 第五次陨落 */
 {open:'The fifth time opening your eyes. This time, even the wind recognized you first.',
  greet:[{w:'lumi',t:'Sit, sit down first. Five times now — every time you close your eyes, I fear this night will hide you somewhere I cannot find. I worried too much; you always wake in the same old place.'},{w:'hero',t:'It is not that the night showed mercy. Your light is too stubborn — it cannot hide me.'},{w:'lumi',t:'Then it is settled: you will rise after you fall, and I will keep the lamp lit for when you open your eyes. Go — on this fifth journey, we shall not skip a single step.'}],
  act:'Lumi: The mist of the first realm is thinner than it used to be. Five journeys back and forth, and your very presence has thinned the night of this wood.',
  inter:[{w:'lumi',t:'Five times. I have kept every one in my heart, not a single one missed. I remember not to grieve for you — but so that on the day of dawn, I can tell them to those who come after, stroke by stroke.'}]},
 /* 套 6 · 第六次陨落（NPC 自此开始认得出你） */
 {open:'The sixth return. This time, I may not be the only one to speak first.',
  greet:[{w:'lumi',t:'Before you woke, I heard folk outside the forest talking among themselves: the star-reclaimer has come back again, they said — six times now — and his sword grows steadier with every return.'},{w:'hero',t:'Even the people by the road are starting to remember my face.'},{w:'lumi',t:'The long night can reset mountains and rivers, but not the human heart. Every realm you have crossed has left eyes behind to bear witness for you. Go — the sixth time, let the legend move one step further.'}],
  act:'Lumi: The sixth time entering this sea of forest. Mind the people along the road — their gazes have changed, as if they look upon an old friend rather than a passerby.',
  inter:[{w:'lumi',t:'You noticed the way that passerby looked at you just now, did you not? Six journeys back and forth, and even strangers are beginning to find your face familiar — the traces of the cycles can no longer be hidden.'}]},
 /* 套 7 · 第七次陨落 */
 {open:'The seventh time. My lantern seems a shade dimmer than before.',
  greet:[{w:'lumi',t:'Do not hurry off just yet; hear me out. Seven times I have dragged you back out of the night, and this light of mine has worn a little thinner for it. Sometimes I am afraid — afraid that one time, I will reach out my hand and close upon nothing but emptiness.'},{w:'hero',t:'Then do not drag yourself alone. Before I fall, I will try to fall where there is light.'},{w:'lumi',t:'……You — down you go, and still you think of sparing me the effort. Very well, go. On this seventh road you walk ahead, and I will follow — thin as this lantern light has grown, it can still fall upon your back.'}],
  act:'Lumi: The first realm. The seventh time. The birds of this forest have turned over several generations; only this road still knows the sound of your steps.',
  inter:[{w:'lumi',t:'Seven times now. My light has thinned, but my courage has grown the bolder for it — once I feared your falling; now I only fear that when you fall, I will not be there.'}]},
 /* 套 8 · 第八次陨落 */
 {open:'By the eighth time you rose, there was no hesitation left in your movements.',
  greet:[{w:'lumi',t:'I watched you push yourself up, rise, and grip your sword in one unbroken motion, as if rehearsed a thousand times. Star Patroller, this is not numbness — it is your body learning, before your heart did, never to yield.'},{w:'hero',t:'Words of surrender should have been spoken at the first fall. Having dragged on to the eighth time, there is even less right to say them now.'},{w:'lumi',t:'Good. Then I will not speak words of despair either. Eight journeys back and forth — the Heart-Eater\'s debt to you has grown another layer. Go, to the next realm, and keep collecting.'}],
  act:'Lumi: The eighth time into the forest. Even the night birds startled by your footsteps have grown fewer — this forest has begun to treat you as one of its own.',
  inter:[{w:'hero',t:'Eight returns. The pain is still pain, but you rise faster with every return. This body of mine is more honest than my mouth.'},{w:'lumi',t:'It remembers every defeat on your behalf, and hoards every refusal to yield. Hoard enough, and it becomes the opening for victory.'}]},
 /* 套 9 · 第九次陨落 */
 {open:'The ninth time. Only one step remains to that round number.',
  greet:[{w:'lumi',t:'Nine times now. One more step, and the count reaches double digits. I suddenly hardly dare to think — the hundred-year night has trapped so many, yet no one before has ever walked the road back into a road of return.'},{w:'hero',t:'A road is made by walking. Many walkers make a road; I have walked this one nine times alone — it is nearly a road.'},{w:'lumi',t:'Then let us flatten the threshold of the tenth return as well. Go, Star Patroller — deep as the night may be, it is not deeper than one who has not died in nine returns.'}],
  act:'Lumi: The ninth time stepping into the first realm. Look up — the fissure in the vault seems a thread wider. Is it your imagination, or are the stars answering? Walk on, and you will know.',
  inter:[{w:'lumi',t:'Nine journeys, back and forth. I have a feeling that after the next one, the realms will look upon you entirely differently. Some thresholds, once crossed, open onto another world altogether.'}]},
 /* 套 10 · 第十次陨落 */
 {open:'Ten times. A number worthy of being remembered by the Long Night itself.',
  greet:[{w:'lumi',t:'Ten falls, ten returns. Ballads are already sung across the realms: of one in the dark night who cannot be killed — sword broken, armor shattered, yet never once bent.'},{w:'hero',t:'Ballads love to exaggerate. The pain — I have not been spared one bit of it.'},{w:'lumi',t:'Good — it should hurt. What the Heart-Eater fears most was never those who feel no pain, but those who, hurt ten times, still draw their sword the eleventh. Go now, and let the ballad grow another verse.'}],
  act:'Lumi: The tenth time standing here. Every tree in this forest has seen you fall, and seen you come back. Old place, new way of walking — go.',
  inter:[{w:'lumi',t:'Ten times now. You have likely heard the words the gatekeepers pass among themselves: the one who cannot be killed is coming this way again.'},{w:'hero',t:'Let them spread the word. The farther it travels, the better — each time the Heart-Eater hears it, its roots loosen by a fraction.'}]},
 /* 套 11 · 陨落 11~13 次 */
 {open:'After ten times, even the silence has changed its texture.',
  greet:[{w:'lumi',t:'Past ten crossings of this threshold, I no longer hurry you. Your return has become part of this long night — like the tides, like the phases of the moon; everyone knows you will come back.'},{w:'hero',t:'To turn defeat into a rhythm is also a kind of skill.'},{w:'lumi',t:'It is skill, and it is also deterrence. What the Heart-Eater now guards against is not your sword, but your 「next time」. Go — this journey, we walk it steady.'}],
  act:'Lumi: The morning mist of the first realm — oh, listen to me, saying "morning mist." After ten-odd journeys, you have walked a little brightness into this forest\'s night.',
  inter:[{w:'lumi',t:'After ten times, watching your back, I often recall the old teaching of the Observatory from before the Starfall: a star does not cease to be a star for having fallen.'}]},
 /* 套 12 · 陨落 14~16 次 */
 {open:'When I awoke this time, I heard an echo from within the vault of heaven.',
  greet:[{w:'lumi',t:'When you fell, the shards of light in your sleeve lit up all at once — they were answering you. The more Star Cores you reclaim, the deeper the pull between you and the stars grows; even your sinking can no longer sink you completely.'},{w:'hero',t:'That is why I can return every time. It is they who are pulling me up from above.'},{w:'lumi',t:'It is they — and it is yourself as well. Go — the river of stars pulls from above, the night road spreads beneath your feet; this time, we are one journey nearer the firmament.'}],
  act:'Lumi: Look up as you enter the forest. The shards glow warm in your sleeve, and the vault above answers — the road you walk is lit from above and below.',
  inter:[{w:'lumi',t:'The shards of light have been much quieter of late. It is as if they have decided: follow this person, and sooner or later they will go home. Your return is their anchor.'}]},
 /* 套 13 · 陨落 17~20 次 */
 {open:'Nearly twenty times now. The long night\'s patience will be the first to run dry.',
  greet:[{w:'lumi',t:'I have noticed the gatekeeper\'s whistle has changed its tune — once it was a show of force; now it sounds like word being passed along: he has come again, let every realm stand ready. The majesty the Heart-Eater cultivated for a hundred years, you alone have walked full of cracks.'},{w:'hero',t:'A crack will become a breach. It does its damming; I do my walking.'},{w:'lumi',t:'What spirit. Nearly twenty journeys back and forth have purchased this composure of yours. Go — let the next realm\'s whistles sharpen a few measures further.'}],
  act:'Lumi: The garrison of the first realm is larger than before. Do not worry — they are not guarding against tonight\'s you, but against the you of legend. That only proves you are on the right path.',
  inter:[{w:'lumi',t:'Their defenses tighten year by year, yet I can see it: what tightens is the formation; what panics is the heart. The Heart-Eater is still a heart — and a heart can panic.'}]},
 /* 套 14 · 陨落 21~24 次 */
 {open:'After twenty times, time itself seems to lose its measure upon you.',
  greet:[{w:'lumi',t:'More than twenty times now. Sometimes I cannot tell whether you are this generation\'s Star Patroller, or the one who has walked here all the way from the year the stars fell — too many cycles of shadow have settled in your eyes.'},{w:'hero',t:'However many the shadows may be, the sword is still this one blade, and the road still this one road.'},{w:'lumi',t:'Easier said than done. But this ease was bought with more than twenty falls, and no one can take it from you. Come — the road ahead is earned step by step.'}],
  act:'Lumi: Into the forest. More than twenty times now. Upon the stele at the forest\'s mouth, someone has carved a small line of words: A Star Patroller passed this way. — I did not carve it.',
  inter:[{w:'lumi',t:'The words on the stele — I asked the starwatcher, and he said several of the realms bear them. You are the only one walking this road, yet those who mark the way for you grow ever more numerous.'}]},
 /* 套 15 · 陨落 25~28 次 */
 {open:'This time, even the dreams knew of your return before I did.',
  greet:[{w:'lumi',t:'The star spirit called your name in a dream before I saw you open your eyes. After twenty-odd journeys back and forth, your existence has become a season of these realms — when you return, the night retreats an inch. It has become a law of things.'},{w:'hero',t:'Rules are made to be broken. When dawn comes, this rule is void.'},{w:'lumi',t:'I will wait for that day. Go — before it expires, push this night back one more inch.'}],
  act:'Lumi: The first realm. The flowers bloom earlier than memory recalls — the seasons of the Long Night truly have been thrown astray by your walking. And well astray they are; in disorder lies new life.',
  inter:[{w:'lumi',t:'The creatures of the realms have begun to arrange their days around the season of your return: in the months when you come, even the wild beasts are gentler. It sounds absurd, I know, but I believe it.'}]},
 /* 套 16 · 陨落 29 次起（写死套的最后一套） */
 {open:'Nearly thirty times. My store of words, too, is nearly spent.',
  greet:[{w:'lumi',t:'Words of comfort, words of encouragement, words of fate — I have turned them over and said them all. This time, I have only one honest sentence left: when you return, my heart is at ease; when you draw your sword, I follow.'},{w:'hero',t:'Enough. A thousand words are worth less than the lamp still burning.'},{w:'lumi',t:'Then let us speak no more. Go — even the long night has learned to listen for one who speaks with his footsteps.'}],
  act:'Lumi: The first realm. No words are needed — you know every stone, and every stone knows you. Go, old partner.',
  inter:[{w:'lumi',t:'My words run dry, but my feelings do not. In the journeys to come I will likely say these same few lines — yet every one of them has settled down from thirty returns.'}]}
];
/* 深轮回兜底：套号 ≥17（陨落 31 次起）按 (套号-17)%4 轮转，永不枯竭。
   基调：近乎麻木而温柔——话越来越短，情越来越沉。 */
var STORY_DEEP_SETS=[
 {open:'You are back. Mm — I knew you would be.',
  greet:[{w:'lumi',t:'Sit and rest a while; there is no hurry. Falling and returning have become as natural to you as breathing — the in-breath is night, the out-breath is light.'},{w:'hero',t:'Rested enough. The road still lies ahead; it will not change its face just because I rested.'},{w:'lumi',t:'Then let us go. As always: you walk in front, and I carry the lamp.'}],
  act:'Lumi: The first realm. Nothing needs to be said — go; your feet know this road even better than your memory does.',
  inter:[{w:'lumi',t:'(softly) Another leg of the journey done. Fewer words, but the road runs smoother. Some companionship, at its deepest, needs no sound.'}]},
 {open:'The lamp still burns. You see — I have been here all along.',
  greet:[{w:'lumi',t:'This time I did not call out to you; I let you wake on your own. After so many times I have come to understand: you do not need to be pulled — you only need, when you return, for one lantern to still be burning.'},{w:'hero',t:'As long as the lamp burns, I can find my direction. Nothing else matters.'},{w:'lumi',t:'Go. The night is still long, but we have patience to spare — it cannot outlast us.'}],
  act:'Lumi: Into the forest. The night birds are unstirred, the mist unparted — everything is familiar ground. Go, walk forward as though coming home.',
  inter:[{w:'lumi',t:'In the deep cycles, even the Heart-Eater no longer bothers with new tricks. It uses its old moves; we use our old answer: stand up, and walk through.'}]},
 {open:'Who can say how many times it has been. Numbers ceased to matter long ago.',
  greet:[{w:'lumi',t:'In the early years I still kept count of the times for you; later, I stopped. Not because I could not remember — but because the count upon you has grown too heavy for numbers to measure.'},{w:'hero',t:'Better not to keep count. Travel light, and you will travel far.'},{w:'lumi',t:'Go. The shard-light of the vault still waits; one piece short, and this night is not finished.'}],
  act:'Lumi: The wind of the first realm has swept the road clean for you. Go — it has waited for you longer than you have waited for it.',
  inter:[{w:'hero',t:'Having come this far, the hunger for victory has faded. What remains is only a task unfinished, and a promise unfulfilled.'},{w:'lumi',t:'Mm. Finish it, and we shall watch the dawn together.'}]},
 {open:'It is enough that you came back. Enough, that you came back.',
  greet:[{w:'lumi',t:'(gazes at you for a long while) ……No arm missing, no leg lost, and the light in your eyes has not scattered. Good, good. This is all the hope I have left in the world now.'},{w:'hero',t:'That hope is too small. When dawn breaks, I will wish you a bigger one.'},{w:'lumi',t:'It is agreed. Come — for that great hope ahead, let us walk this stretch steadily as well.'}],
  act:'Lumi: The first realm. Old place, old hour, old partner. Set out — we can skip the farewells altogether, since you will be coming back anyway.',
  inter:[{w:'lumi',t:'The greatest skill I have now is waiting. Waiting for you to fall, waiting for you to open your eyes, waiting for you to draw your sword. After waiting through so many returns, the waiting itself has grown dear to me.'}]}
];
function deathSetData(set){
  set=Math.max(0,Math.floor(Number(set)||0));
  if(set<=0) return STORY_SETS[0];
  if(set<STORY_SETS.length) return STORY_SETS[set];
  return STORY_DEEP_SETS[(set-STORY_SETS.length)%STORY_DEEP_SETS.length];
}
/* 当前套的迎接对话（开场白变体 + 迎接对话）；套 0 返回 null（走原版） */
function deathReturnDialog(){
  var s=deathSet(); if(s<=0) return null;
  var d=deathSetData(s), L=[];
  if(d.open) L.push({w:'lumi',t:d.open});
  if(d.greet) L=L.concat(d.greet);
  return L.length?L:null;
}
/* 当前套的第一关入场句；套 0 返回 null（走原版幕线） */
function deathActLine(){
  var s=deathSet(); if(s<=0) return null;
  var d=deathSetData(s); return (d&&d.act)?('Lumi:'+d.act.replace(/^露米：/,'')):null;
}
/* 当前套的幕间插入句；取不到专属插入句时，回落本套迎接对话的收尾句 */
function deathInterludeInsert(){
  var s=deathSet(); if(s<=0) return null;
  var d=deathSetData(s); if(!d) return null;
  if(d.inter&&d.inter.length) return d.inter.slice();
  if(d.greet&&d.greet.length) return [d.greet[d.greet.length-1]];
  return null;
}
/* 兼容旧引用名：按套号现算的视图（新代码请直接用上面的取词函数） */
var STORY_RETURN={}, STORY_ACT_TIER={}, STORY_INTERLUDE_TIER={};
for(var _ds=1;_ds<STORY_SETS.length;_ds++){
  (function(k){ var d=STORY_SETS[k], L=[]; if(d.open) L.push({w:'lumi',t:d.open}); if(d.greet) L=L.concat(d.greet); if(L.length) STORY_RETURN[k]=L; if(d.act) STORY_ACT_TIER[k]=d.act; if(d.inter) STORY_INTERLUDE_TIER[k]=d.inter; })(_ds);
}

/* ---------- interlude dialogs （幕间） ----------
   Trigger nodes: clearing stage 3 / 8 / 13 / 18 (the midpoints between
   boss stages), repeating at the same relative position of every boss
   cycle (cycle length = boss count x 5 stages). Set A = first cycle,
   main-plot advance; set B = cycle 2+ (and endless mode), atmosphere and
   heart. Nightmare mode never plays interludes. Flow order (fixed):
   clear stage -> interlude dialog (state 'story', world frozen) ->
   boss shop / 3-choice upgrade -> next stage. */
var STORY_INTERLUDE_NODES=[3,8,13,18];
var STORY_INTERLUDE={
 3:{a:[{w:'lumi',t:'Three realms crossed, and three motes of light already rest in your sleeve. Yet look at this night — it has not retreated. It is only waiting for us to walk farther away.'},
      {w:'hero',t:'From the first realm on, the gate wardens have never looked at me as an enemy. They look at me as one looks at... a debt collector.'},
      {w:'lumi',t:'For what you seek is, in truth, their very lives. On the Night of the Shattered Stars, the river of stars poured down from the ninth heaven, and {N} Star Cores fell into the realms. Those who gather the fallen light are bathed in it — and bitten back by it.'},
      {w:'lumi',t:'When radiance grows too fierce, it burns through the heart\'s gate; the long night slips in through the breach and takes root in the scorch marks — that is the Heart-Eater. It does not kill. It only makes a man guard the night until guarding the night becomes all he is.'},
      {w:'hero',t:'So they have guarded the Star Cores for a hundred years not out of greed, but because…… they forgot why they stood guard at all.'},
      {w:'lumi',t:'Forgetting is the Heart-Eater\'s first lesson; hatred, its second. Every shard of afterglow you seek to reclaim is locked inside a heart hollowed out by oblivion.'},
      {w:'hero',t:'Then we shall knock them open one by one. They have forgotten — I shall remember on their behalf.'},
      {w:'lumi',t:'Good. Remember those words of yours — when you reach the deepest place, they will serve you better than a sword.'}],
    b:[{w:'lumi',t:'Another stretch walked. Sit a while — the light-dust settles on your shoulders, like snow someone scattered long ago.'},
      {w:'hero',t:'Do you tire, too?'},
      {w:'lumi',t:'I am light; light does not tire. But walk the night road beside one person long enough, and even light learns to sigh.'},
      {w:'hero',t:'In a hundred years, how many Star Patrollers have you waited for?'},
      {w:'lumi',t:'You are not the first to stand before me, but you are the first to walk out of three realms and still turn back to speak with me. Those who came before saw only the throne.'},
      {w:'hero',t:'Upon the throne sits only a gate warden whose heart has been eaten away. This road, though — this road is not without interest.'},
      {w:'lumi',t:'Then walk slowly. However long the night may be, it cannot be longer than a man willing to walk.'}]},
 8:{a:[{w:'lumi',t:'The warden of the fifth realm has fallen; the lingering radiance surrendered by the first gate warden is brighter than all the previous realms combined. Can you feel it? The shards of light in your sleeve are growing warm.'},
      {w:'hero',t:'As if, even through the cloth of a robe, one could hear them calling to each other.'},
      {w:'lumi',t:'The Star Cores were once one whole. Scattered across the realms when they fell, divided by a thousand mountains, they still pull toward one another through the long night — the nearer they draw, the more urgent the call.'},
      {w:'lumi',t:'This is also what the Heart-Eater fears most. It spent a hundred years separating the Cores, turning every Gatekeeper into an island — all so they would never hear one another again.'},
      {w:'hero',t:'The fragment in the next gatekeeper\'s hands is likely larger still.'},
      {w:'lumi',t:'Far greater. Beneath the mausoleum guarded by the Skeleton Emperor lies the deepest-fallen dust of light from the year of the Starfall. Its Heart-Eater, too, is the heaviest.'},
      {w:'hero',t:'Before the battle, it said: the Long Night is at peace — why disturb it? It truly believed those words.'},
      {w:'lumi',t:'Words believed for a hundred years must be shattered by defeat before they can wake. Come — let us go and expose that lie on its behalf.'}],
    b:[{w:'lumi',t:'Another shard of light has joined those in your sleeve. Five gatekeepers, five defeats — have you noticed? Their eyes grow clearer with every one.'},
      {w:'hero',t:'I found it. The Slime King of the first realm, when he fell, looked as though a burden of a thousand jin had been lifted from him.'},
      {w:'lumi',t:'The Heart-Eater is the shackle; defeat is the key. The thing they guarded for a hundred years was, all along, the lock fastened around their own necks.'},
      {w:'hero',t:'Then do they hate me?'},
      {w:'lumi',t:'Perhaps they hated. But I would guess there was more gratitude. The hardest thing in the long night is not dying — it is having someone willing to come and tell you: you need not stand guard any longer.'},
      {w:'hero',t:'In the next mausoleum, the Skeleton Emperor still waits for its "peace".'},
      {w:'lumi',t:'Go. Let it hear, too, the sound of a lock springing open.'}]},
 13:{a:[{w:'lumi',t:'(humming softly) ...The stars fall down, the night\'s not done, the light-gatherer walks on and on —'},
      {w:'hero',t:'Lumi. That song you are humming — I have heard it in the gate wardens\' mutterings. When the Moonweaver Nightmare weaves its dreams, it spins this very tune.'},
      {w:'lumi',t:'Is that so. I... do not remember where I learned it. It has always been in my heart, like an old thing that is not mine.'},
      {w:'hero',t:'Do Starguiders dream too?'},
      {w:'lumi',t:'I have no dreams. I hold only something older than memory — on the night of the Starfall, when the firmament split open, I heard this song amid the falling light. The one who sang it stood at the very peak of the vault, watching the stars take their leave.'},
      {w:'hero',t:'Who is that person?'},
      {w:'lumi',t:'I do not know. I only know that with every Star Core reclaimed, that figure grows a fraction clearer. Perhaps, at the very end, I will remember before you do — what I truly am.'},
      {w:'hero',t:'Then walk to the very end. Be it a star or something else entirely, you are the one who carries the lamp for me.'},
      {w:'lumi',t:'…Mm. Go, Star Patroller. The night ahead is still long.'}],
    b:[{w:'lumi',t:'There is singing in tonight\'s wind. Not mine — it is the gatekeepers of the realms, humming in their dreams. Defeated at last, they can sleep.'},
      {w:'hero',t:'The Heart-Eater\'s thralls never sleep. To sleep is the beginning of their healing.'},
      {w:'lumi',t:'Sometimes I wonder what the first to awaken will see on the day the long night recedes at last. Perhaps a ground strewn with lingering radiance, like shells upon a beach after the tide has gone out.'},
      {w:'hero',t:'Perhaps it will be daylight. Perhaps nothing at all — only an ordinary morning.'},
      {w:'lumi',t:'An ordinary morning…… Before the Starfall, the mortal world had a hundred years of such mornings, and no one thought them anything special. Now, one must trade a life to buy a single one back.'},
      {w:'hero',t:'That is exactly why it is precious. Come, Lumi — while the night has not yet changed the road.'},
      {w:'lumi',t:'The road does not change. What changes is the one who walks it — you are far steadier than when you set out.'}]},
 18:{a:[{w:'lumi',t:'Fifteen realms broken. The Gatekeepers\' thrones stand empty one by one, yet here the long night grows thicker — like ink, like the deep sea.'},
      {w:'hero',t:'The next realm is the domain of the Abyssal Leviathan. I can hear water — deep underground, far away.'},
      {w:'lumi',t:'In the Year of the Starfall, a Star Core plunged into the vast sea and sank for a hundred years. Seawater can shut out the Heart-Eater\'s corrosion, yet it has also soaked that remnant radiance down to a single thread.'},
      {w:'lumi',t:'The great beast guards it not because of the Heart-Eater, but because of loneliness. For a hundred years it has spoken to that little light, until its throat went hoarse.'},
      {w:'hero',t:'The Heart-Eater\'s thralls never sleep; the light-keepers never have company. How many souls has this long night trapped, in the end?'},
      {w:'lumi',t:'It has ensnared everyone who ever gathered the light — the gate wardens, and... perhaps even me. Star Patroller, if one day the Heart-Eater seizes me too, you must wake me as you woke them.'},
      {w:'hero',t:'That day will never come. And if it does — I will knock.'},
      {w:'lumi',t:'Good — it is agreed. Listen: the sound of the sea draws near. Grip your sword tight; we go to keep an appointment a hundred years old.'}],
    b:[{w:'lumi',t:'The sound of the sea. At the end of this realm there is a sea — a sea within the long night, black as another sky hung upside down.'},
      {w:'hero',t:'The behemoth is waiting for us. That dust of light it guards, steeped in water for a hundred years — can it still be shining?'},
      {w:'lumi',t:'It is shining. Light, however deep it sinks, never truly goes out; at most, it grows quiet.'},
      {w:'hero',t:'Like you?'},
      {w:'lumi',t:'…I have grown talkative of late — I learned it from you. Before we set out I counted: in a hundred years I never spoke as much as I have on this one journey.'},
      {w:'hero',t:'Then when dawn comes, tell me slowly. I will be listening.'},
      {w:'lumi',t:'Agreed. Go — the deep sea below, the throne ahead. Win back the light of this realm.'}]}
};
var STORY_INTERLUDE_FALLBACK=[
 {w:'lumi',t:'Another stretch of road is behind us. The night closes in behind, like a page turned in a book.'},
 {w:'hero',t:'The book still has many pages left.'},
 {w:'lumi',t:'Thick is good. A thin book cannot hold the dawn within its pages. Come — the shard of light in the next realm awaits our knock.'}];
function interludeLinesFor(clearedStage){
  if(gameMode==='nightmare') return null;
  var cycle=Math.max(1,BOSS_DEFS.length)*5;
  var pos=((clearedStage-1)%cycle)+1;
  if(STORY_INTERLUDE_NODES.indexOf(pos)<0) return null;
  var round=Math.floor((clearedStage-1)/cycle)+1;
  var set=(gameMode==='endless'||round>=2)?'b':'a';
  var row=STORY_INTERLUDE[pos];
  var lines=row?((row[set]||row.a||STORY_INTERLUDE_FALLBACK).slice()):STORY_INTERLUDE_FALLBACK.slice();
  if(gameMode==='normal'){
    var ins=deathInterludeInsert();
    if(ins&&ins.length){ var at=Math.min(2,lines.length); lines=lines.slice(0,at).concat(ins,lines.slice(at)); }
  }
  return lines;
}

/* ---------- map NPCs ----------
   Spawn rule: normal stages only (never boss stages, never nightmare),
   0~2 per stage rolled on the GEN stream inside genStage, so a seed
   reproduces the same NPC layout. NPCs are NOT enemies: they never enter
   the enemies array, never block the portal check, take no damage, and
   block no movement. Rewards are per-stage, in-memory only (never saved).
   Sprite keys are reserved per type (npc_*); until real art lands they
   fall back to an existing sprite + tint (shade = ghost at low alpha). */
var NPC_DEFS={
  stargazer:{key:'npc_stargazer',name:'Wandering Stargazer',icon:'🔭',spr:'hero4',tint:'#7dd3fc',alpha:1},
  wounded:{key:'npc_wounded',name:'Wounded Star Patroller',icon:'🩹',spr:'hero',tint:'#ff8fa3',alpha:1},
  scavenger:{key:'npc_scavenger',name:'Scavenger',icon:'🎒',spr:'hero2',tint:'#e0aa3e',alpha:1},
  shade:{key:'npc_shade',name:'Watcher\'s Remnant',icon:'👁️',spr:'ghost',tint:'#b26bff',alpha:0.55},
  spirit:{key:'npc_spirit',name:'The Sleeping Star Spirit',icon:'✦',spr:'starfairy',tint:'#ffe97a',alpha:0.9}
};
var NPC_TYPES=['stargazer','wounded','scavenger','shade','spirit'];
var NPC_REPEAT={
  stargazer:'The legend is long yet, and so is the road. This old one guards the tales of this realm; you guard the whole road of star-reclaiming — each of us to our own charge.',
  wounded:'The medicine is yours. The road that remains — walk it to the end, for those of us who can no longer walk.',
  scavenger:'You again. No less battered, and not many friends to show for it either — in this long night, you are the only one left I can talk to.',
  shade:'...Go. The throne still waits. I have guarded a losing battle for a hundred years; I would like to see what winning looks like.',
  spirit:'(The star spirit turns over, its sleep-talk sinking lower) ……Stars…… don\'t run……'
};
/* set >= 6 (6+ falls): some NPCs recognise the one who keeps coming back */
var NPC_RECOG={
  stargazer:'Wait — let this old one look into your eyes…… Just as I thought. A gaze that so many cycles could not dull; this old one knows it well. This is not your first time coming to me, child.',
  shade:'That face…… In the losing battle I have guarded for a hundred years, I have seen you many times over. You have come again — good. The night has not won yet.',
  spirit:'(sleep-talking) You again… I have lost count of how many times… even the stars remember you…'
};
/* stargazer lore: 20 themes grouped into 8 legend cycles */
var NPC_LORE_GROUP=[0,3,5,3,0,1,2,0,6,4,0,3,6,7,1,6,4,6,7,1];
var NPC_LORE=[
 'Before the Starfall, this sea of forest was the first place in the mortal world to greet the morning light. On the night the river of stars came down, shattered light settled upon the canopy, and the whole woodland blazed through the night, as though the earth had raised a million lanterns to guide the stars home. Later, the Heart-Eater snuffed those lanterns out one by one, until only the legends stayed green. The forest wardens say the old tree in the forest\'s deepest heart still remembers the shape of light.',
 'The sand and bone beneath your feet were left behind by the Year of the Starfall. That night, half the firmament crashed into this land; cities turned to dust, and caravans to ash. A century of wind has passed, and only dragon bones and broken steles still remember: this was once the busiest post road in the mortal world — and when the Star Core fell, it stood first in line.',
 'In the far north, a Star Core fell and turned to snow. The Queen picked up the coldest shard of all, and from that day this realm has known only endless winter — freeze it fast, she said, and it can never be lost again. The folk of the observatory say this is the Heart-Eater\'s gentlest method of all: to freeze longing itself into eternity.',
 'This region is where the long night first set foot. On the Night of the Shattered Stars, shadows outran the light, and the entire royal court changed masters in its sleep. In life, most of the gate wardens were colleagues of the observatory; in death they still keep their old posts — keeping the night watch, until the watch made them servants of the night.',
 'The vast sea was once a mirror of the river of stars. On the night the stars fell, they plunged into the sea and its surface burned for three days, until the fishermen\'s fires and the starfire could no longer be told apart. The shard of afterglow that sank to the seabed is the quietest of all the Cores — it waits for one willing to dive to the very depths.',
 'Earthfire and starfire have warred here for a hundred years. The night the Magma Overlord took up the Core, the whole mountain burned red. It claimed that fire could burn away the Long Night — yet the fiercer the fire blazes, the longer the shadows stretch. Child, there is no light in this world that kindles itself by devouring another light.',
 'The nearer to the heavens, the finer the Night of the Shattered Stars was ground. Here the fallen light is small as dust, yet countless as the sands of the Ganges; the wardens have gathered it for a hundred years and still have not gathered it all. Some say the hole in the firmament lies right above this place — gaze up long enough, and you can hear the river of stars leaking wind.',
 'This is the place in the mortal world nearest the heart of the long night. The machines of the old civilization still patrol on behalf of their dead masters, and the void has taken root in the cracks of the walls. Here the Heart-Eater does not speak — it has no need to. It lives here.'];
var NPC_BOSS_MEMORY=[
 'I stood at the left hand of the throne in those days. When the Heart-Eater came in, it made no sound — like a draft through a hall, it snuffed out the candle flames first, and then the flames in men\'s hearts. That battle lasted three days; the throne was shattered twice; and we lost to the night within our own hearts.',
 'In the Year of the Starfall, I stood with the gatekeeper to meet the first wave of star-reclaimers. There was still something human in its eyes then, and it held back a measure of mercy in its strikes. Later, as the Heart-Eater\'s corrosion deepened year upon year, it began laying its defenses even in dreams — what you behold now is its final shape.',
 'I guarded its supply lines, its watchtowers, its dreams. What the Heart-Eater\'s corrosion gave it was not strength, but sleeplessness: for one who has not slept in a hundred years, however steady the hand, by the tenth move the weariness of the first will show.',
 'Its old sword is buried beneath the throne. The night the Heart-Eater seized it, it buried the sword with its own hands, vowing to defend and never attack — and you have seen how that ended: defense, defended into offense. Its techniques still bear the discipline of those days.'];
var NPC_BOSS_HINTS={
 1:'When it leaps, its shadow touches down first — where the shadow closes is where it will land. Do not linger fighting in the slime.',
 2:'Before it summons its bone spears, the mausoleum\'s candle flames dip. The bone-spear formation has gaps — fight close to the base of the throne.',
 3:'Before the earthfire erupts, white smoke rises first from the fissures. However scorching its domain may be, it cannot burn one who leaps.',
 4:'When the vortex rises, do not fight against the current head-on — ride its flow around behind its claw. That is the blind spot it cannot reach.',
 5:'Before she unleashes the ice-cone storm, she falls silent for a breath. In the frozen domain, do not greedily press the attack — shatter her ice-crystal doubles first.',
 6:'When the dark curtain falls, do not watch the shadows — listen for the footsteps. It blinks three times in a row; after the third, there must be an opening.',
 7:'The missile barrage has a reloading gap; after the laser matrix sweeps past, the factory\'s heart will be exposed.',
 8:'Before the lightning falls, a ring of light brightens upon the ground — the brighter the ring, the swifter the bolt. Do not linger long within the thundercloud\'s domain.',
 9:'When the petals are at their densest, one of them is surely a false body. When the phantom double shatters, the true body will stagger.',
 10:'Before it opens its maw for gravitational collapse, the stardust flows backward. The starfall rain casts shadows where it will land — watch the sky first, then move.',
 11:'Before the dream-cage closes, the moonlight will break for a single thread\'s breadth. Her rays travel only in straight lines — the pillars are your shield.',
 12:'When the rift opens, the dimensional slash follows close behind. Listen for the sound of it summoning the void walkers — that is when it is most distracted.'};
var npcs=[], npcNear=null, npcTalkQueued=false;
function genNPCs(){
  npcs=[]; npcNear=null;
  if(bossDefForStage(stage)||gameMode==='nightmare') return;
  var roll=srand();
  var count=roll<0.30?0:(roll<0.72?1:2);
  if(!count) return;
  var plats=platforms.filter(function(pl){ return !pl.ground&&pl.w>=90; });
  var used={};
  for(var i=0;i<count;i++){
    var type=pick(NPC_TYPES), guard=0;
    while(used[type]&&guard<6){ type=pick(NPC_TYPES); guard++; }
    if(used[type]) continue;
    used[type]=1;
    var x,y;
    if(plats.length&&srand()<0.55){ var pl=pick(plats); x=Math.round(pl.x+pl.w/2-15); y=pl.y-46; }
    else { x=Math.round(560+i*Math.max(300,(worldW-1300)/count)+irnd(-140,140)); if(x<380) x=380+irnd(0,120); if(x>worldW-420) x=worldW-420-irnd(0,120); y=GROUND-46; }
    npcs.push({type:type,x:x,y:y,w:30,h:46,face:srand()<0.5?-1:1,t:rnd(0,6),talked:false,rewarded:false});
  }
}
function npcNextBossDef(){ for(var s=stage;s<=stage+60;s++){ var bd=bossDefForStage(s); if(bd) return bd; } return null; }
function npcLinesFor(n){
  var def=NPC_DEFS[n.type], nm='npc:'+def.name, L=[];
  if(n.talked) return [{w:nm,t:NPC_REPEAT[n.type]||'……(TA gazes at the long night, and speaks no more.)'}];
  if(deathSet()>=6&&NPC_RECOG[n.type]) L.push({w:nm,t:NPC_RECOG[n.type]});
  if(n.type==='stargazer'){
    L.push({w:nm,t:'Traveler, stay a moment. This old one has watched the stars over this realm for forty years — since the sky lost its stars, what I watch is the legends strewn across this ground.'});
    L.push({w:nm,t:NPC_LORE[NPC_LORE_GROUP[themeIdx()]||0]});
    L.push({w:'hero',t:'Does anyone still remember these legends?'});
    L.push({w:nm,t:'Those who remembered have, one by one, become the legend itself. But you have come — the light on your sword is real. Go, star-seeker. This old one will stay here and guard the tale of this realm for you, one more time.'});
  } else if(n.type==='wounded'){
    L.push({w:nm,t:'D-don\'t come any closer — oh, it\'s the banner of a Star Patroller. These wounds were left by the Gatekeeper\'s scouts. They have been patrolling hard of late, as if searching for someone.'});
    L.push({w:'hero',t:'Find me. I am the one they are looking for. Your wounds — how are they?'});
    L.push({w:nm,t:'You will not die. Folk of the Star Patroller line all have stubborn lives. But you — scouts crowd the road ahead, and the Heart-Eater\'s whistles sound night after night. Here, take it: my last bottle of medicine.'});
    L.push({w:'lumi',t:'He pressed the small health vial into your hand, waved you off, and leaned back against the stone wall. In the long night, one who will give away his last share of medicine is a heart the darkness has not yet eaten through.'});
  } else if(n.type==='scavenger'){
    L.push({w:nm,t:'Hey, hey, don\'t draw your sword! I\'m just a scavenger — relics of the Long Night are all treasures, you know. Things the gatekeepers dropped while dozing, things no one gathered from the battlefields — I\'ve collected them all.'});
    L.push({w:'hero',t:'You dare touch the things of this realm? Does the Heart-Eater not come seeking you?'});
    L.push({w:nm,t:'It thinks nothing of me. The Heart-Eater chooses the great to devour — thrones, Star Cores, obsessions. My little schemes are not worth its trouble.'});
    L.push({w:nm,t:'I like the look of you, so take this. Do not refuse — in the long night, goodwill is worth more than gold. Keep it safe, and mind the road.'});
  } else if(n.type==='shade'){
    var bd=npcNextBossDef();
    L.push({w:nm,t:'……The wind has stopped. There is the scent of light upon you — faint, the kind that comes of reclaiming.'});
    L.push({w:nm,t:NPC_BOSS_MEMORY[bd?((bd.id-1)%NPC_BOSS_MEMORY.length):0]});
    L.push({w:'hero',t:'Do you still remember how it strikes?'});
    L.push({w:nm,t:bd?('The next Guardian is "'+bd.name+'」。'+(NPC_BOSS_HINTS[bd.id]||'Before a Gatekeeper strikes, there is always a breath\'s pause — the humanity left in them, hesitating. Seize that breath.')+'Remember: the words of one who has been defeated carry more truth than a victor\'s.'):'The throne on the road ahead is still far. Before a gatekeeper strikes, there is always a breath\'s pause — seize that breath.'});
    L.push({w:nm,t:'Go. I have stood here and watched a hundred years of losing battles — it is time I saw what it looks like when someone wins.'});
  } else if(n.type==='spirit'){
    var alive=0; enemies.forEach(function(e){ if(!e.gone) alive++; });
    var cntTxt=alive<=0?'Not a single one left… all cleaned out…':(alive<=2?'Only a little is left...':(alive<=7?'Only a few stragglers left…':(alive<=14?'Ten or so more……':'A dark, pressing mass...')));
    var chTxt='All the chests are opened; only empty boxes are left, dreaming.';
    if(chests.length){ var dirTxt=chests[0].x>n.x?'East':'West'; chTxt='The chest\'s dream… at '+dirTxt+'shore — the smell of wood and of gold...'; }
    L.push({w:nm,t:'(The star spirit curls within the light, sleeping soundly, yet its sleep-talk is crystal clear) Stars…… don\'t run…… I\'ve counted to nine hundred and ninety-nine……'});
    L.push({w:'lumi',t:'It is a star spirit, one of my own kind — we were once shards of light from the vault of heaven, fallen to the mortal world to bear lanterns for the Star Patrollers. This one has slept for a hundred years.'});
    L.push({w:nm,t:'(sleep-talking) The monsters of this realm……'+cntTxt+chTxt});
    L.push({w:'lumi',t:'In its dreams, it counts this realm for you. Go — do not wake it. Its dream is the cleanest place in all this Long Night.'});
  }
  return L;
}
function npcReward(n){
  if(n.rewarded) return;
  if(n.type!=='wounded'&&n.type!=='scavenger') return;
  n.rewarded=true;
  var _gp=_genPhase; _genPhase=true; /* rewards roll on the GEN stream, like drops */
  try{
    if(n.type==='wounded'){
      var heal=Math.max(1,Math.round(P.maxHp*0.10));
      P.hp=Math.min(P.maxHp,P.hp+heal);
      floatText(n.x+n.w/2,n.y-14,'🩹 +'+heal+' HP','#7CFC9A');
      burst(n.x+n.w/2,n.y+10,'#ff8fa3',10,110);
      try{ SFX.drink(); }catch(e){}
    } else {
      if(srand()<0.55){ var c=irnd(20,50); coins+=c; floatText(n.x+n.w/2,n.y-14,'+'+c+' 🪙','#ffd93d'); try{ SFX.coin(); }catch(e){} }
      else { var u=rollChestUpgrade(); if(u){ u.apply(P); showBanner('🎒 The Scavenger\'s Gift:'+u.icon+' '+u.name+'（'+u.desc+'）'); try{ SFX.up(); }catch(e){} } else { coins+=30; floatText(n.x+n.w/2,n.y-14,'+30 🪙','#ffd93d'); } }
    }
    updateHUD();
  }catch(e){}
  _genPhase=_gp;
}
function startNpcTalk(n){
  if(!n||_bubbleQ) return;
  var lines=npcLinesFor(n);
  n.talked=true;
  n.face=(P&&P.x<n.x)?-1:1;
  try{ SFX.npcTalk(); }catch(e){}
  storyDialogEx(lines,function(){ npcReward(n); });
}
function drawNPCs(){
  if(!npcs||!npcs.length) return;
  npcs.forEach(function(n){
    if(n.x+70<camX-40||n.x-40>camX+W+40) return;
    var def=NPC_DEFS[n.type]; if(!def) return;
    var cxp=n.x+n.w/2, baseY=n.y+n.h;
    /* v1.8 NPC life: breathing (scaleY swell + bob), a gentle sway, and an
       occasional idle turn-around (slow sine gate on a per-NPC phase) — when
       the player is near, the proximity facing from update() wins instead.
       The spirit floats higher, the wounded slumps, the shade flickers. */
    var _nb=Math.sin(time*2.3+n.t*1.7);
    var bobY=_nb*1.5+(n.type==='spirit'?Math.sin(time*1.7+n.t)*1.9:0)+(n.type==='wounded'?1.6:0);
    var _bf=(n.t>3?-1:1);
    var faceN=(npcNear===n)?(n.face||1):(_bf*(Math.sin(time*0.32+n.t*2.3)>0.45?-1:1));
    ctx.save(); ctx.globalAlpha=def.alpha*(n.type==='shade'?(0.85+0.15*Math.sin(time*3.1+n.t)):1);
    ctx.save(); ctx.translate(cxp,baseY-bobY); ctx.rotate(Math.sin(time*1.9+n.t)*0.02+(n.type==='wounded'?0.05:0)); ctx.scale(faceN*(1-_nb*0.006),1+_nb*0.016);
    if(!drawSpr(def.spr,false,-32,-64,64,64)){ /* v6: NPCs drawn 64px (was 54) to match the bigger cast */
      ctx.fillStyle=def.tint; ctx.fillRect(-13,-40,26,40);
      ctx.fillStyle='#e8d8c8'; ctx.fillRect(-7,-52,14,13);
    } else if(def.tint){ ctx.globalAlpha=def.alpha*0.20; ctx.fillStyle=def.tint; ctx.fillRect(-32,-64,64,64); }
    ctx.restore();
    ctx.globalAlpha=1;
    ctx.font='bold 10px sans-serif'; ctx.textAlign='center';
    var label=def.icon+' '+def.name, twd=ctx.measureText(label).width+10;
    ctx.fillStyle='rgba(0,0,0,0.55)'; ctx.fillRect(cxp-twd/2,baseY-90,twd,15);
    ctx.fillStyle=n.type==='shade'?'#d8c8ff':'#ffe9a8';
    ctx.fillText(label,cxp,baseY-79);
    ctx.restore();
    if(npcNear===n&&!_bubbleQ){
      ctx.font='bold 11px sans-serif'; ctx.textAlign='center';
      var pt='💬 Press E to talk', pw=ctx.measureText(pt).width+12;
      ctx.fillStyle='rgba(10,14,30,0.85)'; ctx.fillRect(cxp-pw/2,baseY-113,pw,17);
      ctx.fillStyle='#7dd3fc'; ctx.fillText(pt,cxp,baseY-100);
    }
  });
}

/* ---------- boss arenas : 12 LDtk-format levels (batch: LDtk arenas) ----------
   Each BOSS_ARENAS entry is an LDtk-style Level JSON (identifier / pxWid /
   fieldInstances / layerInstances with Entity instances), embedded in the
   page. Platforms, player spawn, boss spawn, portal and hazard zones are
   ALL driven by this data via loadArena(); normal stages keep the existing
   random generation, and boss stages keep their bound theme. Hazard zones
   are RESERVED positions + visual markers only (they line up with where
   each boss's skills land); they deal no damage and no boss value changes.
   Playability was validated at build time: every platform is reachable
   from the ground with a single jump (step-up <=100px, gap <=150px, the
   conservative no-double-jump standard), spawns/portal sit outside hazard
   spans, and the portal + boss shop flow are untouched. */
var BOSS_ARENAS={"1": {"__identifier": "Arena01_SlimeKing", "__type": "Level", "uid": 101, "iid": "arena-01", "pxWid": 2200, "pxHei": 540, "worldX": 0, "worldY": 0, "fieldInstances": [{"__identifier": "bossId", "__type": "Int", "__value": 1}, {"__identifier": "design", "__type": "String", "__value": "Split landing zone: two low, wide islets receive the split mini-slimes, and a high platform mid-way offers a perch for dealing damage; the slime pools on the ground mark out the split landing area, and neither the spawn point nor the portal presses upon the pools."}], "layerInstances": [{"__identifier": "Entities", "__type": "Entities", "entityInstances": [{"__identifier": "PlayerSpawn", "__grid": [5, 26], "px": [80, 422], "width": 30, "height": 40, "fieldInstances": []}, {"__identifier": "BossSpawn", "__grid": [98, 28], "px": [1580, 462], "width": 96, "height": 96, "fieldInstances": []}, {"__identifier": "Portal", "__grid": [128, 25], "px": [2052, 408], "width": 44, "height": 54, "fieldInstances": []}, {"__identifier": "HazardZone", "__grid": [20, 28], "px": [330, 460], "width": 300, "height": 16, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "slime"}, {"__identifier": "label", "__type": "String", "__value": "🧪 Slime Pool · Split Landing Zone"}]}, {"__identifier": "HazardZone", "__grid": [67, 28], "px": [1080, 460], "width": 340, "height": 16, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "slime"}, {"__identifier": "label", "__type": "String", "__value": "🧪 Slime Pool"}]}]}, {"__identifier": "Platforms", "__type": "Entities", "entityInstances": [{"__identifier": "Platform", "__grid": [21, 24], "px": [340, 392], "width": 170, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [40, 24], "px": [640, 392], "width": 170, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [30, 18], "px": [490, 300], "width": 140, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [71, 23], "px": [1150, 382], "width": 200, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [93, 23], "px": [1500, 372], "width": 180, "height": 16, "fieldInstances": []}]}]}, "2": {"__identifier": "Arena02_SkeletonEmperor", "__type": "Level", "uid": 102, "iid": "arena-02", "pxWid": 2200, "pxHei": 540, "worldX": 0, "worldY": 540, "fieldInstances": [{"__identifier": "bossId", "__type": "Int", "__value": 2}, {"__identifier": "design", "__type": "String", "__value": "Summoning circle clearing: the central ground is left open for a summoning circle (no platform sheltering it) where skeleton soldiers spawn; three bone-pillar platforms serve as cover against bone spears, with footboards linking the pillars."}], "layerInstances": [{"__identifier": "Entities", "__type": "Entities", "entityInstances": [{"__identifier": "PlayerSpawn", "__grid": [5, 26], "px": [80, 422], "width": 30, "height": 40, "fieldInstances": []}, {"__identifier": "BossSpawn", "__grid": [98, 28], "px": [1580, 462], "width": 96, "height": 96, "fieldInstances": []}, {"__identifier": "Portal", "__grid": [128, 25], "px": [2052, 408], "width": 44, "height": 54, "fieldInstances": []}, {"__identifier": "HazardZone", "__grid": [60, 28], "px": [960, 452], "width": 240, "height": 20, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "summon"}, {"__identifier": "label", "__type": "String", "__value": "💀 Summoning Circle · Domain of the Dead"}]}]}, {"__identifier": "Platforms", "__type": "Entities", "entityInstances": [{"__identifier": "Platform", "__grid": [26, 23], "px": [420, 372], "width": 64, "height": 16, "fieldInstances": [{"__identifier": "cover", "__type": "Bool", "__value": true}, {"__identifier": "tag", "__type": "String", "__value": "Bone-Spear Bunker"}]}, {"__identifier": "Platform", "__grid": [37, 24], "px": [600, 392], "width": 150, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [56, 23], "px": [900, 372], "width": 64, "height": 16, "fieldInstances": [{"__identifier": "cover", "__type": "Bool", "__value": true}, {"__identifier": "tag", "__type": "String", "__value": "Bone-Spear Bunker"}]}, {"__identifier": "Platform", "__grid": [70, 24], "px": [1120, 392], "width": 150, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [86, 23], "px": [1380, 372], "width": 64, "height": 16, "fieldInstances": [{"__identifier": "cover", "__type": "Bool", "__value": true}, {"__identifier": "tag", "__type": "String", "__value": "Bone-Spear Bunker"}]}, {"__identifier": "Platform", "__grid": [101, 24], "px": [1620, 392], "width": 150, "height": 16, "fieldInstances": []}]}]}, "3": {"__identifier": "Arena03_LavaLord", "__type": "Level", "uid": 103, "iid": "arena-03", "pxWid": 2200, "pxHei": 540, "worldX": 0, "worldY": 1080, "fieldInstances": [{"__identifier": "bossId", "__type": "Int", "__value": 3}, {"__identifier": "design", "__type": "String", "__value": "Magma zone and eruption pillars: a broad field of magma covers the left ground (visual marker), crossed above by a chain of three rock islets (spacing 90, rise ≤90); two eruption pillars sit between the islets, with high platforms for dodging the fireball rain."}], "layerInstances": [{"__identifier": "Entities", "__type": "Entities", "entityInstances": [{"__identifier": "PlayerSpawn", "__grid": [5, 26], "px": [80, 422], "width": 30, "height": 40, "fieldInstances": []}, {"__identifier": "BossSpawn", "__grid": [98, 28], "px": [1580, 462], "width": 96, "height": 96, "fieldInstances": []}, {"__identifier": "Portal", "__grid": [128, 25], "px": [2052, 408], "width": 44, "height": 54, "fieldInstances": []}, {"__identifier": "HazardZone", "__grid": [21, 28], "px": [340, 458], "width": 560, "height": 20, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "lava"}, {"__identifier": "label", "__type": "String", "__value": "🌋 Magma Zone"}]}, {"__identifier": "HazardZone", "__grid": [34, 18], "px": [545, 296], "width": 48, "height": 166, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "erupt"}, {"__identifier": "label", "__type": "String", "__value": "🌋 Eruption Pillar Spot"}]}, {"__identifier": "HazardZone", "__grid": [65, 18], "px": [1045, 296], "width": 48, "height": 166, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "erupt"}, {"__identifier": "label", "__type": "String", "__value": "🌋 Eruption Pillar Spot"}]}, {"__identifier": "HazardZone", "__grid": [73, 28], "px": [1180, 458], "width": 300, "height": 20, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "lava"}, {"__identifier": "label", "__type": "String", "__value": "🌋 Magma Zone"}]}]}, {"__identifier": "Platforms", "__type": "Entities", "entityInstances": [{"__identifier": "Platform", "__grid": [23, 23], "px": [380, 382], "width": 150, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [38, 23], "px": [620, 382], "width": 150, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [53, 23], "px": [860, 382], "width": 150, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [43, 18], "px": [700, 292], "width": 130, "height": 16, "fieldInstances": [{"__identifier": "tag", "__type": "String", "__value": "Fire-Shelter Heights"}]}, {"__identifier": "Platform", "__grid": [78, 23], "px": [1250, 372], "width": 170, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [97, 23], "px": [1560, 382], "width": 150, "height": 16, "fieldInstances": []}]}]}, "4": {"__identifier": "Arena04_SeaBeast", "__type": "Level", "uid": 104, "iid": "arena-04", "pxWid": 2200, "pxHei": 540, "worldX": 0, "worldY": 1620, "fieldInstances": [{"__identifier": "bossId", "__type": "Int", "__value": 4}, {"__identifier": "design", "__type": "String", "__value": "Water Column Chamber: two water columns surge straight up from the ground, linked by staggered dock platforms (height difference ≤40); the central vortex zone is left open, and the platforms can be circled around."}], "layerInstances": [{"__identifier": "Entities", "__type": "Entities", "entityInstances": [{"__identifier": "PlayerSpawn", "__grid": [5, 26], "px": [80, 422], "width": 30, "height": 40, "fieldInstances": []}, {"__identifier": "BossSpawn", "__grid": [98, 28], "px": [1580, 462], "width": 96, "height": 96, "fieldInstances": []}, {"__identifier": "Portal", "__grid": [128, 25], "px": [2052, 408], "width": 44, "height": 54, "fieldInstances": []}, {"__identifier": "HazardZone", "__grid": [36, 16], "px": [580, 270], "width": 52, "height": 192, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "water"}, {"__identifier": "label", "__type": "String", "__value": "🌊 Water Column"}]}, {"__identifier": "HazardZone", "__grid": [71, 16], "px": [1150, 270], "width": 52, "height": 192, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "water"}, {"__identifier": "label", "__type": "String", "__value": "🌊 Water Column"}]}, {"__identifier": "HazardZone", "__grid": [55, 28], "px": [880, 458], "width": 280, "height": 18, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "whirl"}, {"__identifier": "label", "__type": "String", "__value": "🌀 Vortex Zone"}]}]}, {"__identifier": "Platforms", "__type": "Entities", "entityInstances": [{"__identifier": "Platform", "__grid": [22, 24], "px": [360, 392], "width": 180, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [41, 22], "px": [660, 352], "width": 150, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [58, 24], "px": [930, 392], "width": 180, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [81, 22], "px": [1300, 362], "width": 160, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [101, 24], "px": [1620, 392], "width": 150, "height": 16, "fieldInstances": []}]}]}, "5": {"__identifier": "Arena05_FrostQueen", "__type": "Level", "uid": 105, "iid": "arena-05", "pxWid": 2200, "pxHei": 540, "worldX": 0, "worldY": 2160, "fieldInstances": [{"__identifier": "bossId", "__type": "Int", "__value": 5}, {"__identifier": "design", "__type": "String", "__value": "Ice field and clone spots: the symmetric high platforms on either side are ice-crystal clone spots (reachable by a single jump via the mid-tier stepping platforms); the frozen domain on the central ground is left open, and the staggered ice platforms make it easier to spread out the ice-cone storm."}], "layerInstances": [{"__identifier": "Entities", "__type": "Entities", "entityInstances": [{"__identifier": "PlayerSpawn", "__grid": [5, 26], "px": [80, 422], "width": 30, "height": 40, "fieldInstances": []}, {"__identifier": "BossSpawn", "__grid": [98, 28], "px": [1580, 462], "width": 96, "height": 96, "fieldInstances": []}, {"__identifier": "Portal", "__grid": [128, 25], "px": [2052, 408], "width": 44, "height": 54, "fieldInstances": []}, {"__identifier": "HazardZone", "__grid": [56, 28], "px": [900, 458], "width": 220, "height": 18, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "frost"}, {"__identifier": "label", "__type": "String", "__value": "❄️ Frozen Domain"}]}]}, {"__identifier": "Platforms", "__type": "Entities", "entityInstances": [{"__identifier": "Platform", "__grid": [25, 23], "px": [400, 382], "width": 150, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [40, 18], "px": [640, 302], "width": 130, "height": 16, "fieldInstances": [{"__identifier": "tag", "__type": "String", "__value": "❄️ Clone Spot"}]}, {"__identifier": "Platform", "__grid": [55, 23], "px": [880, 372], "width": 180, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [70, 23], "px": [1120, 382], "width": 150, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [83, 18], "px": [1330, 302], "width": 130, "height": 16, "fieldInstances": [{"__identifier": "tag", "__type": "String", "__value": "❄️ Clone Spot"}]}, {"__identifier": "Platform", "__grid": [97, 23], "px": [1560, 382], "width": 150, "height": 16, "fieldInstances": []}]}]}, "6": {"__identifier": "Arena06_ShadowLord", "__type": "Level", "uid": 106, "iid": "arena-06", "pxWid": 2200, "pxHei": 540, "worldX": 0, "worldY": 2700, "fieldInstances": [{"__identifier": "bossId", "__type": "Int", "__value": 6}, {"__identifier": "design", "__type": "String", "__value": "Dark Curtain Blink Space: three vertical dark-curtain zones are reserved for the Sovereign's blinks, with low platforms staggered between them so the player can reposition between platforms and ground to dodge the blink chains; the center stays open."}], "layerInstances": [{"__identifier": "Entities", "__type": "Entities", "entityInstances": [{"__identifier": "PlayerSpawn", "__grid": [5, 26], "px": [80, 422], "width": 30, "height": 40, "fieldInstances": []}, {"__identifier": "BossSpawn", "__grid": [98, 28], "px": [1580, 462], "width": 96, "height": 96, "fieldInstances": []}, {"__identifier": "Portal", "__grid": [128, 25], "px": [2052, 408], "width": 44, "height": 54, "fieldInstances": []}, {"__identifier": "HazardZone", "__grid": [32, 15], "px": [520, 240], "width": 90, "height": 222, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "veil"}, {"__identifier": "label", "__type": "String", "__value": "🌚 Dark Veil · Blink Space"}]}, {"__identifier": "HazardZone", "__grid": [67, 15], "px": [1080, 240], "width": 90, "height": 222, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "veil"}, {"__identifier": "label", "__type": "String", "__value": "🌚 Dark Veil · Blink Space"}]}, {"__identifier": "HazardZone", "__grid": [97, 15], "px": [1560, 240], "width": 90, "height": 222, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "veil"}, {"__identifier": "label", "__type": "String", "__value": "🌚 Dark Veil · Blink Space"}]}]}, {"__identifier": "Platforms", "__type": "Entities", "entityInstances": [{"__identifier": "Platform", "__grid": [22, 25], "px": [360, 402], "width": 130, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [38, 22], "px": [620, 352], "width": 120, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [56, 25], "px": [900, 402], "width": 130, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [73, 22], "px": [1180, 352], "width": 120, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [91, 25], "px": [1460, 402], "width": 130, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [106, 23], "px": [1700, 372], "width": 140, "height": 16, "fieldInstances": []}]}]}, "7": {"__identifier": "Arena07_MechTyrant", "__type": "Level", "uid": 107, "iid": "arena-07", "pxWid": 2200, "pxHei": 540, "worldX": 0, "worldY": 3240, "fieldInstances": [{"__identifier": "bossId", "__type": "Int", "__value": 7}, {"__identifier": "design", "__type": "String", "__value": "Missile Bunkers: three pillared bunker platforms block missile salvos and laser matrices, linked by footboards between the pillars; two missile impact points are marked on the ground — behind a bunker is safe ground."}], "layerInstances": [{"__identifier": "Entities", "__type": "Entities", "entityInstances": [{"__identifier": "PlayerSpawn", "__grid": [5, 26], "px": [80, 422], "width": 30, "height": 40, "fieldInstances": []}, {"__identifier": "BossSpawn", "__grid": [98, 28], "px": [1580, 462], "width": 96, "height": 96, "fieldInstances": []}, {"__identifier": "Portal", "__grid": [128, 25], "px": [2052, 408], "width": 44, "height": 54, "fieldInstances": []}, {"__identifier": "HazardZone", "__grid": [35, 28], "px": [560, 458], "width": 200, "height": 18, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "missile"}, {"__identifier": "label", "__type": "String", "__value": "🚀 Missile Impact Point"}]}, {"__identifier": "HazardZone", "__grid": [77, 28], "px": [1240, 458], "width": 200, "height": 18, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "missile"}, {"__identifier": "label", "__type": "String", "__value": "🚀 Missile Impact Point"}]}]}, {"__identifier": "Platforms", "__type": "Entities", "entityInstances": [{"__identifier": "Platform", "__grid": [26, 23], "px": [430, 372], "width": 70, "height": 16, "fieldInstances": [{"__identifier": "cover", "__type": "Bool", "__value": true}, {"__identifier": "tag", "__type": "String", "__value": "Missile Cover"}]}, {"__identifier": "Platform", "__grid": [40, 24], "px": [640, 392], "width": 140, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [59, 23], "px": [950, 372], "width": 70, "height": 16, "fieldInstances": [{"__identifier": "cover", "__type": "Bool", "__value": true}, {"__identifier": "tag", "__type": "String", "__value": "Missile Cover"}]}, {"__identifier": "Platform", "__grid": [72, 24], "px": [1160, 392], "width": 140, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [91, 23], "px": [1470, 372], "width": 70, "height": 16, "fieldInstances": [{"__identifier": "cover", "__type": "Bool", "__value": true}, {"__identifier": "tag", "__type": "String", "__value": "Missile Cover"}]}, {"__identifier": "Platform", "__grid": [105, 23], "px": [1680, 382], "width": 150, "height": 16, "fieldInstances": []}]}]}, "8": {"__identifier": "Arena08_ThunderDragon", "__type": "Level", "uid": 108, "iid": "arena-08", "pxWid": 2200, "pxHei": 540, "worldX": 0, "worldY": 3780, "fieldInstances": [{"__identifier": "bossId", "__type": "Int", "__value": 8}, {"__identifier": "design", "__type": "String", "__value": "Rise-and-fall platforms: five stepped platforms climb level by level (each drop ≤60, spacing ≤80) and then descend in turn, suiting the footwork demanded by multi-point lightning strikes; the ground lightning zone and one lightning pillar spot are left clear."}], "layerInstances": [{"__identifier": "Entities", "__type": "Entities", "entityInstances": [{"__identifier": "PlayerSpawn", "__grid": [5, 26], "px": [80, 422], "width": 30, "height": 40, "fieldInstances": []}, {"__identifier": "BossSpawn", "__grid": [98, 28], "px": [1580, 462], "width": 96, "height": 96, "fieldInstances": []}, {"__identifier": "Portal", "__grid": [128, 25], "px": [2052, 408], "width": 44, "height": 54, "fieldInstances": []}, {"__identifier": "HazardZone", "__grid": [60, 28], "px": [960, 458], "width": 180, "height": 18, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "thunder"}, {"__identifier": "label", "__type": "String", "__value": "⚡ Lightning Strike Zone"}]}, {"__identifier": "HazardZone", "__grid": [93, 13], "px": [1490, 210], "width": 44, "height": 252, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "thunder"}, {"__identifier": "label", "__type": "String", "__value": "⚡ Lightning Pillar Spot"}]}]}, {"__identifier": "Platforms", "__type": "Entities", "entityInstances": [{"__identifier": "Platform", "__grid": [20, 25], "px": [330, 402], "width": 150, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [35, 22], "px": [560, 352], "width": 150, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [49, 18], "px": [790, 302], "width": 150, "height": 16, "fieldInstances": [{"__identifier": "tag", "__type": "String", "__value": "Dragon King's Altar"}]}, {"__identifier": "Platform", "__grid": [67, 22], "px": [1080, 352], "width": 150, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [81, 18], "px": [1310, 302], "width": 150, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [96, 23], "px": [1540, 372], "width": 160, "height": 16, "fieldInstances": []}]}]}, "9": {"__identifier": "Arena09_SakuraQueen", "__type": "Level", "uid": 109, "iid": "arena-09", "pxWid": 2200, "pxHei": 540, "worldX": 0, "worldY": 4320, "fieldInstances": [{"__identifier": "bossId", "__type": "Int", "__value": 9}, {"__identifier": "design", "__type": "String", "__value": "Petal Barrage Corridor: two long platforms and the ground form a corridor, with the vertical petal-corridor zone sandwiched between the platforms; upper flower daises let you reposition while dodging the full-screen barrage."}], "layerInstances": [{"__identifier": "Entities", "__type": "Entities", "entityInstances": [{"__identifier": "PlayerSpawn", "__grid": [5, 26], "px": [80, 422], "width": 30, "height": 40, "fieldInstances": []}, {"__identifier": "BossSpawn", "__grid": [98, 28], "px": [1580, 462], "width": 96, "height": 96, "fieldInstances": []}, {"__identifier": "Portal", "__grid": [128, 25], "px": [2052, 408], "width": 44, "height": 54, "fieldInstances": []}, {"__identifier": "HazardZone", "__grid": [51, 18], "px": [820, 300], "width": 140, "height": 162, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "petal"}, {"__identifier": "label", "__type": "String", "__value": "🌸 Petal Corridor"}]}, {"__identifier": "HazardZone", "__grid": [37, 28], "px": [600, 458], "width": 300, "height": 18, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "petal"}, {"__identifier": "label", "__type": "String", "__value": "🌸 Petal Barrage Zone"}]}]}, {"__identifier": "Platforms", "__type": "Entities", "entityInstances": [{"__identifier": "Platform", "__grid": [23, 23], "px": [380, 372], "width": 420, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [61, 23], "px": [980, 372], "width": 420, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [35, 17], "px": [560, 282], "width": 140, "height": 16, "fieldInstances": [{"__identifier": "tag", "__type": "String", "__value": "Flower Terrace"}]}, {"__identifier": "Platform", "__grid": [72, 17], "px": [1160, 282], "width": 140, "height": 16, "fieldInstances": [{"__identifier": "tag", "__type": "String", "__value": "Flower Terrace"}]}]}]}, "10": {"__identifier": "Arena10_StarDevourer","__type": "Level","uid": 111,"iid": "arena-11","pxWid": 2200,"pxHei": 540,"worldX": 0,"worldY": 4860,"fieldInstances": [{"__identifier": "bossId","__type": "Int","__value": 10},{"__identifier": "design","__type": "String","__value": "Star-Devouring Throne: the central high platform is the landing zone for stardust breath; crystal steps rise on both sides (drops ≤90) for dodging the meteor rain; during gravity collapse, hug the edges — the stardust zones on the ground mark the breath's fan."}],"layerInstances": [{"__identifier": "Entities","__type": "Entities","entityInstances": [{"__identifier": "PlayerSpawn","__grid": [5,26],"px": [80,422],"width": 30,"height": 40,"fieldInstances": []},{"__identifier": "BossSpawn","__grid": [98,28],"px": [1580,462],"width": 96,"height": 96,"fieldInstances": []},{"__identifier": "Portal","__grid": [128,25],"px": [2052,408],"width": 44,"height": 54,"fieldInstances": []},{"__identifier": "HazardZone","__grid": [56,28],"px": [900,458],"width": 260,"height": 18,"fieldInstances": [{"__identifier": "kind","__type": "String","__value": "star"},{"__identifier": "label","__type": "String","__value": "✦ Stardust Breath Zone"}]},{"__identifier": "HazardZone","__grid": [32,15],"px": [520,250],"width": 70,"height": 212,"fieldInstances": [{"__identifier": "kind","__type": "String","__value": "star"},{"__identifier": "label","__type": "String","__value": "☄️ Meteor Impact Point"}]},{"__identifier": "HazardZone","__grid": [86,15],"px": [1380,250],"width": 70,"height": 212,"fieldInstances": [{"__identifier": "kind","__type": "String","__value": "star"},{"__identifier": "label","__type": "String","__value": "☄️ Meteor Impact Point"}]}]},{"__identifier": "Platforms","__type": "Entities","entityInstances": [{"__identifier": "Platform","__grid": [22,23],"px": [360,382],"width": 150,"height": 16,"fieldInstances": []},{"__identifier": "Platform","__grid": [38,20],"px": [620,322],"width": 130,"height": 16,"fieldInstances": [{"__identifier": "tag","__type": "String","__value": "Crystal Steps"}]},{"__identifier": "Platform","__grid": [55,23],"px": [880,382],"width": 170,"height": 16,"fieldInstances": []},{"__identifier": "Platform","__grid": [72,20],"px": [1150,322],"width": 130,"height": 16,"fieldInstances": [{"__identifier": "tag","__type": "String","__value": "Crystal Steps"}]},{"__identifier": "Platform","__grid": [88,23],"px": [1400,382],"width": 150,"height": 16,"fieldInstances": []},{"__identifier": "Platform","__grid": [104,23],"px": [1660,372],"width": 140,"height": 16,"fieldInstances": []}]}]}, "11": {"__identifier": "Arena11_MoonWitch","__type": "Level","uid": 112,"iid": "arena-12","pxWid": 2200,"pxHei": 540,"worldX": 0,"worldY": 5400,"fieldInstances": [{"__identifier": "bossId","__type": "Int","__value": 11},{"__identifier": "design","__type": "String","__value": "Nightmare Court: two vertical dream zones are where the dream doubles appear, with low platforms staggered between them so you can reposition to dodge the lunar-eclipse rays; the central dream-cage area is left open, and a flower dais marks where the Dreamweaver appears."}],"layerInstances": [{"__identifier": "Entities","__type": "Entities","entityInstances": [{"__identifier": "PlayerSpawn","__grid": [5,26],"px": [80,422],"width": 30,"height": 40,"fieldInstances": []},{"__identifier": "BossSpawn","__grid": [98,28],"px": [1580,462],"width": 96,"height": 96,"fieldInstances": []},{"__identifier": "Portal","__grid": [128,25],"px": [2052,408],"width": 44,"height": 54,"fieldInstances": []},{"__identifier": "HazardZone","__grid": [40,15],"px": [640,240],"width": 90,"height": 222,"fieldInstances": [{"__identifier": "kind","__type": "String","__value": "dream"},{"__identifier": "label","__type": "String","__value": "🌙 Dream · Clone Spot"}]},{"__identifier": "HazardZone","__grid": [75,15],"px": [1200,240],"width": 90,"height": 222,"fieldInstances": [{"__identifier": "kind","__type": "String","__value": "dream"},{"__identifier": "label","__type": "String","__value": "🌙 Dream · Clone Spot"}]},{"__identifier": "HazardZone","__grid": [56,28],"px": [900,458],"width": 240,"height": 18,"fieldInstances": [{"__identifier": "kind","__type": "String","__value": "moon"},{"__identifier": "label","__type": "String","__value": "🌘 Lunar Eclipse Ray Zone"}]}]},{"__identifier": "Platforms","__type": "Entities","entityInstances": [{"__identifier": "Platform","__grid": [22,25],"px": [360,402],"width": 130,"height": 16,"fieldInstances": []},{"__identifier": "Platform","__grid": [38,22],"px": [620,352],"width": 120,"height": 16,"fieldInstances": []},{"__identifier": "Platform","__grid": [56,25],"px": [900,402],"width": 130,"height": 16,"fieldInstances": []},{"__identifier": "Platform","__grid": [73,22],"px": [1180,352],"width": 120,"height": 16,"fieldInstances": []},{"__identifier": "Platform","__grid": [91,25],"px": [1460,402],"width": 130,"height": 16,"fieldInstances": []},{"__identifier": "Platform","__grid": [106,23],"px": [1700,372],"width": 140,"height": 16,"fieldInstances": [{"__identifier": "tag","__type": "String","__value": "Dream Platform"}]}]}]}, "12": {"__identifier": "Arena12_VoidMaster", "__type": "Level", "uid": 113, "iid": "arena-13", "pxWid": 2200, "pxHei": 540, "worldX": 0, "worldY": 4860, "fieldInstances": [{"__identifier": "bossId", "__type": "Int", "__value": 12}, {"__identifier": "design", "__type": "String", "__value": "Rift Safe Zone: two vertical void-rift zones cut across the field, with a safe zone marked on the central ground; floating islets are staggered (rise ≤60) so you can reposition between the rifts, and the ground before the portal stays open."}], "layerInstances": [{"__identifier": "Entities", "__type": "Entities", "entityInstances": [{"__identifier": "PlayerSpawn", "__grid": [5, 26], "px": [80, 422], "width": 30, "height": 40, "fieldInstances": []}, {"__identifier": "BossSpawn", "__grid": [98, 28], "px": [1580, 462], "width": 96, "height": 96, "fieldInstances": []}, {"__identifier": "Portal", "__grid": [128, 25], "px": [2052, 408], "width": 44, "height": 54, "fieldInstances": []}, {"__identifier": "HazardZone", "__grid": [32, 15], "px": [520, 250], "width": 70, "height": 212, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "void"}, {"__identifier": "label", "__type": "String", "__value": "🕳️ Void Rift"}]}, {"__identifier": "HazardZone", "__grid": [67, 15], "px": [1080, 250], "width": 70, "height": 212, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "void"}, {"__identifier": "label", "__type": "String", "__value": "🕳️ Void Rift"}]}, {"__identifier": "HazardZone", "__grid": [51, 28], "px": [820, 458], "width": 240, "height": 18, "fieldInstances": [{"__identifier": "kind", "__type": "String", "__value": "safe"}, {"__identifier": "label", "__type": "String", "__value": "🛡️ Rift Safe Zone"}]}]}, {"__identifier": "Platforms", "__type": "Entities", "entityInstances": [{"__identifier": "Platform", "__grid": [22, 23], "px": [360, 382], "width": 140, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [40, 20], "px": [640, 322], "width": 120, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [57, 23], "px": [920, 382], "width": 140, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [75, 20], "px": [1200, 322], "width": 120, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [92, 23], "px": [1480, 382], "width": 140, "height": 16, "fieldInstances": []}, {"__identifier": "Platform", "__grid": [107, 23], "px": [1720, 372], "width": 130, "height": 16, "fieldInstances": []}]}]}};
var arenaHazards=[], arenaActive=null;
var HZ_COL={star:'#ffe97a',moon:'#c9a8ff',dream:'#ff9ecb',tide:'#3ec6d8',slime:'#57cc4f',summon:'#c8c8b0',lava:'#ff5a1e',erupt:'#ff7a3c',water:'#3ec6d8',whirl:'#2a7ab0',frost:'#aee9ff',veil:'#7a3fd1',missile:'#f2c14e',thunder:'#ffe14a',petal:'#ff9ecb',void:'#7a3fd1',safe:'#2ed573'};
function loadArena(bossId){
  var lv=BOSS_ARENAS[bossId]; if(!lv) return null;
  var out={worldW:Math.round(lv.pxWid*1.5),platforms:[],hazards:[],playerX:120,bossX:null,portalX:null}; /* scale batch: arenas x1.5, y re-based on GROUND so rises scale with the new jump */
  lv.layerInstances.forEach(function(layer){ (layer.entityInstances||[]).forEach(function(en){
    var fx={}; (en.fieldInstances||[]).forEach(function(f){ fx[f.__identifier]=f.__value; });
    if(en.__identifier==='Platform') out.platforms.push({x:Math.round(en.px[0]*1.5),y:Math.round(GROUND-(GROUND-en.px[1])*1.5),w:Math.round(en.width*1.5),h:Math.round((en.height||16)*1.5),cover:!!fx.cover,tag:fx.tag||''});
    else if(en.__identifier==='HazardZone') out.hazards.push({x:Math.round(en.px[0]*1.5),y:Math.round(GROUND-(GROUND-en.px[1])*1.5),w:Math.round(en.width*1.5),h:Math.round((en.height||16)*1.5),kind:fx.kind,label:fx.label});
    else if(en.__identifier==='PlayerSpawn') out.playerX=Math.round(en.px[0]*1.5);
    else if(en.__identifier==='BossSpawn') out.bossX=Math.round(en.px[0]*1.5);
    else if(en.__identifier==='Portal') out.portalX=Math.round(en.px[0]*1.5);
  }); });
  return out;
}

/* ---------- upgrades pool ---------- */
var UPGRADES=[
  {id:'atk', icon:'⚔️', name:'Sharp Blade', rare:'c', desc:'ATK +4', apply:function(p){p.atk+=4}},
  {id:'atk2', icon:'🗡️', name:'Dragonslayer Greatsword', rare:'r', desc:'ATK +9, Attack Speed slightly reduced (downside)', apply:function(p){p.atk+=9; p.atkCdMax=Math.min(0.5,p.atkCdMax+0.04)}},
  {id:'hp', icon:'❤️', name:'Heart of Vitality', rare:'c', desc:'Max HP +25, and restores 25', apply:function(p){p.maxHp+=25; p.hp=Math.min(p.maxHp,p.hp+25)}},
  {id:'heal', icon:'💚', name:'Greater Heal', rare:'c', desc:'Immediately restores 50% HP', apply:function(p){p.hp=Math.min(p.maxHp,p.hp+p.maxHp*0.5)}},
  {id:'spd', icon:'👟', name:'Swiftwind Boots', rare:'c', desc:'Move Speed +12%', apply:function(p){p.speed=Math.min(630,p.speed*1.12)}},
  {id:'crit', icon:'🎯', name:'Weakness Insight', rare:'r', desc:'Crit Rate +12% (crits deal 2x damage, cap 60%)', apply:function(p){p.crit=Math.min(0.6,p.crit+0.12)}},
  {id:'aspd', icon:'⚡', name:'Combo Gloves', rare:'c', desc:'Attack Speed +18%', apply:function(p){p.atkCdMax=Math.max(0.16,p.atkCdMax*0.85)}},
  {id:'djump', icon:'🪽', name:'Lightfeather Wings', rare:'r', desc:'Gain a double jump (jump once more in mid-air)', apply:function(p){p.maxJumps=2}},
  {id:'vamp', icon:'🩸', name:'Bloodthirst Sigil', rare:'r', desc:'Restores 1 HP on every hit', apply:function(p){p.vamp=Math.min(3,p.vamp+1)}},
  {id:'def', icon:'🛡️', name:'Ironwall Armor', rare:'c', desc:'DEF +3 (reduces damage taken from every hit)', apply:function(p){p.def+=3}},
  {id:'dash', icon:'💨', name:'Shadowstep Mastery', rare:'c', desc:'Dash cooldown -35%, dash distance +15%', apply:function(p){p.dashCdMax=Math.max(0.45,p.dashCdMax*0.65); p.dashPow=Math.min(1020,p.dashPow*1.15)}},
  {id:'gold', icon:'🧲', name:'Fortune Magnet', rare:'c', desc:'Coin drops +40%, pickup range increased', apply:function(p){p.goldMul=Math.min(3,p.goldMul*1.4); p.magnet+=40}},
  {id:'thorn', icon:'🌵', name:'Thornmail', rare:'r', desc:'Reflects 8 damage when hit', apply:function(p){p.thorn+=8}},
  {id:'range', icon:'🌙', name:'Moon Arc Sword Aura', rare:'e', desc:'Attacks launch a ranged sword wave (70% of ATK as damage)', apply:function(p){p.wave=true}},
  {id:'giant', icon:'💪', name:'Titan Physique', rare:'e', desc:'Max HP +60, ATK +5, body size increased', apply:function(p){p.maxHp+=60; p.hp+=60; p.atk+=5; p.big=true}},
  {id:'regen', icon:'🌿', name:'Fountain of Life', rare:'e', desc:'Automatically restores 1.2 HP per second', apply:function(p){p.regen+=1.2}},
  {id:'shadowBlade', icon:'🌑', name:'Shadow Blade', rare:'r', desc:'ATK +6, Crit Rate +5%', apply:function(p){p.atk+=6; p.crit=Math.min(0.6,p.crit+0.05)}},
  {id:'titanHeart', icon:'🫀', name:'Titan Heart', rare:'r', desc:'Max HP +40, DEF +1', apply:function(p){p.maxHp+=40; p.hp+=40; p.def+=1}},
  {id:'phantomStep', icon:'👻', name:'Phantom Step', rare:'r', desc:'Move Speed +8%, Dodge +4% (cap 30%)', apply:function(p){p.speed=Math.min(630,p.speed*1.08); p.dodge=Math.min(0.3,p.dodge+0.04)}},
  {id:'eagleEye', icon:'🦅', name:'Eagle Eye', rare:'c', desc:'Crit Rate +8%, ATK +2', apply:function(p){p.crit=Math.min(0.6,p.crit+0.08); p.atk+=2}},
  {id:'furyGlove', icon:'🔥', name:'Fury Gloves', rare:'c', desc:'Attack Speed +12%, Move Speed +5%', apply:function(p){p.atkCdMax=Math.max(0.16,p.atkCdMax*0.89); p.speed=Math.min(630,p.speed*1.05)}},
  {id:'ironShield', icon:'⛨', name:'Darksteel Tower Shield', rare:'r', desc:'DEF +5, Max HP +15', apply:function(p){p.def+=5; p.maxHp+=15; p.hp+=15}},
  {id:'bloodMoon', icon:'🌕', name:'Blood Moon Sigil', rare:'r', desc:'+0.6 HP on hit, restores +0.4 HP/s', apply:function(p){p.vamp=Math.min(3,p.vamp+0.6); p.regen+=0.4}},
  {id:'windWalker', icon:'🍃', name:'Windrunner', rare:'c', desc:'Dash cooldown -20%, Move Speed +8%', apply:function(p){p.dashCdMax=Math.max(0.45,p.dashCdMax*0.8); p.speed=Math.min(630,p.speed*1.08)}},
  {id:'luckyCoin', icon:'🍀', name:'Lucky Coin', rare:'c', desc:'Luck +10% (better drops), Coins +30%', apply:function(p){p.luck=Math.min(0.4,p.luck+0.1); p.goldMul=Math.min(3,p.goldMul*1.3)}},
  {id:'lavaArmor', icon:'🌋', name:'Magma War Armor', rare:'r', desc:'Reflect +6, DEF +2', apply:function(p){p.thorn+=6; p.def+=2}},
  {id:'scholar', icon:'📜', name:'Scholar\'s Scroll', rare:'c', desc:'EXP gain +35% (level up faster, but monsters grow stronger with your level)', apply:function(p){p.xpMul=Math.min(2.2,p.xpMul*1.35)}},
  {id:'catAgility', icon:'🐱', name:'Spirit Cat\'s Agility', rare:'r', desc:'Dodge +7% (cap 30%)', apply:function(p){p.dodge=Math.min(0.3,p.dodge+0.07)}},
  {id:'flameRune', icon:'🔆', name:'Flame Rune', rare:'r', desc:'Hits deal 4 bonus fire damage', apply:function(p){p.burn=Math.min(14,p.burn+4)}},
  {id:'frostRune', icon:'❄️', name:'Frost Rune', rare:'r', desc:'Hits slow enemies by 45% for 1.2s', apply:function(p){p.frost=true}},
  {id:'holyShield', icon:'✨', name:'Holy Light Shield', rare:'e', desc:'Gain a 20-point regenerating shield (absorbs damage first)', apply:function(p){p.shieldMax+=20; p.shield=p.shieldMax}},
  {id:'phoenix', icon:'🪶', name:'Phoenix Feather', rare:'e', desc:'Revive once on death, restoring 50% HP (only one per run)', apply:function(p){p.revive+=1}},
  {id:'starCore', icon:'⭐', name:'Stardust Core', rare:'c', desc:'Pickup range +60, Coins +20%', apply:function(p){p.magnet+=60; p.goldMul=Math.min(3,p.goldMul*1.2)}},
  {id:'comboArt', icon:'🥋', name:'Combo Slash Secret', rare:'c', desc:'ATK +3, Attack Speed +10%', apply:function(p){p.atk+=3; p.atkCdMax=Math.max(0.16,p.atkCdMax*0.91)}},
  {id:'pierce', icon:'🏹', name:'Armor-Piercing Heart', rare:'r', desc:'All damage +8% (more noticeable against high-DEF enemies)', apply:function(p){p.pierce=Math.min(0.4,p.pierce+0.08)}},
  {id:'natureBless', icon:'🌱', name:'Nature\'s Blessing', rare:'r', desc:'Regen +0.7/s, Max HP +20', apply:function(p){p.regen+=0.7; p.maxHp+=20; p.hp+=20}},
  {id:'berserk', icon:'😤', name:'Berserker\'s Blood', rare:'r', desc:'ATK +7, but Max HP -10 (downside)', apply:function(p){p.atk+=7; p.maxHp=Math.max(50,p.maxHp-10); p.hp=Math.min(p.hp,p.maxHp)}},
  {id:'swiftStrike', icon:'💠', name:'Gale Combo Thrust', rare:'r', desc:'Attack Speed +22%, ATK -1 (speed over power)', apply:function(p){p.atkCdMax=Math.max(0.16,p.atkCdMax*0.82); p.atk=Math.max(5,p.atk-1)}},
  {id:'guardianSoul', icon:'🕊️', name:'Guardian\'s Soul', rare:'c', desc:'DEF +4, Regen +0.5/s', apply:function(p){p.def+=4; p.regen+=0.5}},
  {id:'treasureCompass', icon:'🧭', name:'Treasure Hunter\'s Compass', rare:'c', desc:'Luck +8%, EXP +20%', apply:function(p){p.luck=Math.min(0.4,p.luck+0.08); p.xpMul=Math.min(2.2,p.xpMul*1.2)}},
  {id:'thunder', icon:'🌩️', name:'Power of Thunder', rare:'e', desc:'Hits have a 20% chance to call down lightning for 12 bonus damage', apply:function(p){p.thunder=true}},
  {id:'vampireTouch', icon:'🦇', name:'Vampire\'s Touch', rare:'e', desc:'+1 HP on hit (within cap), Crit Rate +5%', apply:function(p){p.vamp=Math.min(3,p.vamp+1); p.crit=Math.min(0.6,p.crit+0.05)}},
  {id:'stoneSkin', icon:'🪨', name:'Stoneskin', rare:'c', desc:'DEF +4, HP +30, Move Speed -5% (downside)', apply:function(p){p.def+=4; p.maxHp+=30; p.hp+=30; p.speed*=0.95}},
  {id:'arcanePower', icon:'🔮', name:'Arcane Amplification', rare:'r', desc:'ATK +4; if you already have Sword Wave, its damage is further increased', apply:function(p){p.atk+=4; p.waveMul+=0.25}},
  {id:'warBanner', icon:'🚩', name:'War Banner', rare:'c', desc:'ATK +4, DEF +2', apply:function(p){p.atk+=4; p.def+=2}},
  {id:'elixir', icon:'🧪', name:'Life Elixir', rare:'c', desc:'Restores 35% HP, Max HP +10', apply:function(p){p.maxHp+=10; p.hp=Math.min(p.maxHp,p.hp+p.maxHp*0.35+10)}},
  {id:'agilityCloak', icon:'🧥', name:'Swiftwind Cloak', rare:'r', desc:'Dodge +5%, Move Speed +7%', apply:function(p){p.dodge=Math.min(0.3,p.dodge+0.05); p.speed=Math.min(630,p.speed*1.07)}},
  {id:'goldenTouch', icon:'👆', name:'Midas Touch', rare:'c', desc:'Coins +40%, ATK +2', apply:function(p){p.goldMul=Math.min(3,p.goldMul*1.4); p.atk+=2}},
  {id:'iceHeart', icon:'💙', name:'Frozen Heart', rare:'r', desc:'Gain frost slow, DEF +2', apply:function(p){p.frost=true; p.def+=2}},
  {id:'dragonBlood', icon:'🐉', name:'Dragonblood Essence', rare:'e', desc:'ATK +5, Max HP +30, restores +0.5 HP/s (small all-rounder)', apply:function(p){p.atk+=5; p.maxHp+=30; p.hp+=30; p.regen+=0.5}},
  {id:'powerBelt', icon:'🏋️', name:'Belt of Strength', rare:'c', desc:'ATK +5', apply:function(p){p.atk+=5}},
  {id:'agilityBoots', icon:'🥾', name:'Boots of Agility', rare:'r', desc:'Move Speed +10%, Dodge +3% (cap 30%)', apply:function(p){p.speed=Math.min(630,p.speed*1.10); p.dodge=Math.min(0.3,p.dodge+0.03)}},
  {id:'critLens', icon:'🔍', name:'Crit Lens', rare:'c', desc:'Crit Rate +10% (cap 60%)', apply:function(p){p.crit=Math.min(0.6,p.crit+0.10)}},
  {id:'critDmgRune', icon:'💥', name:'Crit DMG Rune', rare:'r', desc:'Crit DMG +30% (increases crit multiplier)', apply:function(p){p.critDmg+=0.3}},
  {id:'aspdGear', icon:'⚙️', name:'Attack Speed Spring', rare:'c', desc:'Attack Speed +14%', apply:function(p){p.atkCdMax=Math.max(0.16,p.atkCdMax*0.88)}},
  {id:'lifeOrb', icon:'🔮', name:'Life Orb', rare:'c', desc:'Max HP +35, and restores 35', apply:function(p){p.maxHp+=35; p.hp=Math.min(p.maxHp,p.hp+35)}},
  {id:'vampFang', icon:'🧛', name:'Vampiric Fang', rare:'r', desc:'Restores +0.8 HP on every hit (Lifesteal cap unchanged)', apply:function(p){p.vamp=Math.min(3,p.vamp+0.8)}},
  {id:'pierceArrow', icon:'➶', name:'Piercing Arrowhead', rare:'c', desc:'All damage gains +7% Armor Penetration (cap 40%)', apply:function(p){p.pierce=Math.min(0.4,p.pierce+0.07)}},
  {id:'xpOrb', icon:'🟢', name:'EXP Orb', rare:'c', desc:'EXP gain +30% (within cap)', apply:function(p){p.xpMul=Math.min(2.2,p.xpMul*1.3)}},
  {id:'luckCharm', icon:'🧧', name:'Lucky Charm', rare:'c', desc:'Luck +12% (better drops, cap 40%)', apply:function(p){p.luck=Math.min(0.4,p.luck+0.12)}},
  {id:'windWing', icon:'🪽', name:'Wind Wings', rare:'c', desc:'Move Speed +8%, dash cooldown -15%', apply:function(p){p.speed=Math.min(630,p.speed*1.08); p.dashCdMax=Math.max(0.45,p.dashCdMax*0.85)}},
  {id:'coinMagnet', icon:'🧲', name:'Coin Magnet', rare:'c', desc:'Coin drops +35%, pickup range +50', apply:function(p){p.goldMul=Math.min(3,p.goldMul*1.35); p.magnet+=50}},
  {id:'tripleJump', icon:'🦘', name:'Triple Jump', rare:'e', desc:'Jump becomes a triple jump (jump twice more in mid-air)', apply:function(p){p.maxJumps=3}},
  {id:'airDash', icon:'🌪️', name:'Air Dash', rare:'r', desc:'Dash once more in mid-air, dash cooldown -15%', apply:function(p){p.airDash=true; p.dashCdMax=Math.max(0.45,p.dashCdMax*0.85)}},
  {id:'perfectDodge', icon:'🌀', name:'Perfect Dodge', rare:'r', desc:'Dodge +4%, longer invincibility after a successful dodge', apply:function(p){p.perfectDodge=true; p.dodge=Math.min(0.3,p.dodge+0.04)}},
  {id:'counterStance', icon:'🥊', name:'Counter Stance', rare:'r', desc:'Reflects +10 damage when hit (counterattack)', apply:function(p){p.counter+=10; p.thorn+=10}},
  {id:'comboCounter', icon:'🔢', name:'Combo Counter', rare:'e', desc:'Consecutive hits build a combo; each stack grants +1% damage (max +50%); resets if no hit lands for 2 seconds', apply:function(p){p.comboOn=true}},
  {id:'killEnergy', icon:'🔋', name:'Kill Energy', rare:'r', desc:'Restores 4 HP on every kill (replenishes shield first if you have one)', apply:function(p){p.killEnergy+=4}},
  {id:'reflectShield', icon:'🪞', name:'Barrage Reflect Shield', rare:'e', desc:'Shield +15, and a 25% chance to outright block enemy projectiles', apply:function(p){p.shieldMax+=15; p.shield=p.shieldMax; p.reflect=0.25}},
  {id:'summonFairy', icon:'🧚', name:'Summon Sprite', rare:'e', desc:'A sprite companion automatically shoots the nearest enemy (40% ATK damage)', apply:function(p){p.fairy=true}},
  {id:'shadowClone', icon:'👥', name:'Shadow Clone', rare:'e', desc:'18% chance for a clone to copy your attack at 50% damage', apply:function(p){p.cloneChance=0.18}},
  {id:'timeSlow', icon:'⏳', name:'Time Dilation', rare:'e', desc:'When HP is below 30%, all enemies are slowed by 45%', apply:function(p){p.slowmo=true}},
  {id:'gravityBoots', icon:'👢', name:'Gravity Boots', rare:'r', desc:'Landing from a high-speed fall slams the ground, dealing 60% damage to nearby enemies', apply:function(p){p.gravitySlam=true}},
  {id:'glideCloak', icon:'🪂', name:'Glider Cloak', rare:'r', desc:'Fall speed greatly reduced; stay airborne longer to dodge projectiles more easily', apply:function(p){p.glide=true}},
  {id:'thornAura', icon:'🌹', name:'Thorns Aura', rare:'r', desc:'Deals 8 thorn damage per second to nearby enemies', apply:function(p){p.thornAura+=8}},
  {id:'reviveCross', icon:'✝️', name:'Revival Cross Mk. II', rare:'e', desc:'Revive once on death, restoring 50% HP (mutually exclusive with Phoenix Feather; only one per run)', apply:function(p){p.revive+=1}},
  {id:'flameHeart', icon:'❤️‍🔥', name:'Heart of Flames', rare:'r', desc:'Hits deal +5 bonus fire damage', apply:function(p){p.burn=Math.min(14,p.burn+5)}},
  {id:'frostHeart', icon:'💙', name:'Heart of Frost', rare:'r', desc:'Gain frost slow, DEF +1', apply:function(p){p.frost=true; p.def+=1}},
  {id:'thunderHeart', icon:'💛', name:'Heart of Thunder', rare:'e', desc:'Hits have a 20% chance to call down lightning for 12 bonus damage', apply:function(p){p.thunder=true}},
  {id:'poisonHeart', icon:'💜', name:'Venomous Heart', rare:'r', desc:'Each hit deals 3 bonus venom damage', apply:function(p){p.poisonHit+=3}},
  {id:'holyHeart', icon:'🤍', name:'Holy Light Heart', rare:'r', desc:'Regen +0.6/s, Shield +10', apply:function(p){p.regen+=0.6; p.shieldMax+=10; p.shield+=10}},
  {id:'flameReso', icon:'🔥', name:'Flame Resonance', rare:'e', desc:'Fire damage +4, ATK +3 (resonates when stacked with Flames)', apply:function(p){p.burn=Math.min(14,p.burn+4); p.atk+=3}},
  {id:'frostReso', icon:'❄️', name:'Frost Resonance', rare:'e', desc:'Gain frost slow, Shield +10', apply:function(p){p.frost=true; p.shieldMax+=10; p.shield+=10}},
  {id:'thunderReso', icon:'⚡', name:'Thunder Resonance', rare:'e', desc:'Gain lightning strikes, Crit Rate +5%', apply:function(p){p.thunder=true; p.crit=Math.min(0.6,p.crit+0.05)}},
  {id:'poisonReso', icon:'☠️', name:'Venom Resonance', rare:'e', desc:'Venom +4, heal 0.3 on hit', apply:function(p){p.poisonHit+=4; p.vamp=Math.min(3,p.vamp+0.3)}},
  {id:'elemRotate', icon:'🌈', name:'Elemental Rotation', rare:'e', desc:'Element cycles every 10s: Fire +4 / Ice slow / Lightning 20% strike / Venom +3', apply:function(p){p.elemRotate=true}},
  {id:'glassCannon', icon:'🍷', name:'Glass Cannon', rare:'e', desc:'ATK +12, Crit DMG +20%, but Max HP -20 (downside)', apply:function(p){p.atk+=12; p.critDmg+=0.2; p.maxHp=Math.max(50,p.maxHp-20); p.hp=Math.min(p.hp,p.maxHp)}},
  {id:'bloodPact', icon:'📜', name:'Bloodthirst Pact', rare:'e', desc:'Lifesteal +1, ATK +4, but Max HP -15 (downside)', apply:function(p){p.vamp=Math.min(3,p.vamp+1); p.atk+=4; p.maxHp=Math.max(50,p.maxHp-15); p.hp=Math.min(p.hp,p.maxHp)}},
  {id:'furyMask', icon:'🎭', name:'Frenzy Mask', rare:'r', desc:'ATK +6, Crit Rate +5%, but DEF -2 (downside)', apply:function(p){p.atk+=6; p.crit=Math.min(0.6,p.crit+0.05); p.def=Math.max(0,p.def-2)}},
  {id:'gambleDice', icon:'🎲', name:'Gambler\'s Dice', rare:'e', desc:'Each hit\'s damage randomly becomes 0.5x-2x (jackpot or tickle)', apply:function(p){p.gamble=true}},
  {id:'curseKey', icon:'🗝️', name:'Cursed Key', rare:'e', desc:'Chest Coins doubled, Luck +10%, but monster ATK +8% (downside)', apply:function(p){p.curseKey=true; p.luck=Math.min(0.4,p.luck+0.1)}},
  {id:'nearDeathFury', icon:'😡', name:'Near-Death Fury', rare:'r', desc:'Damage +30% while HP is below 30%', apply:function(p){p.furyLow=true}},
  {id:'sacrificeDagger', icon:'🗡️', name:'Sacrificial Dagger', rare:'r', desc:'ATK +7, but immediately sacrifice 20 current HP (downside)', apply:function(p){p.atk+=7; p.hp=Math.max(1,p.hp-20)}},
  {id:'greedEye', icon:'👁️', name:'Eye of Greed', rare:'r', desc:'Coins +60%, but EXP gain -40% (downside)', apply:function(p){p.goldMul=Math.min(3,p.goldMul*1.6); p.xpMul=Math.max(0.4,p.xpMul*0.6)}},
  {id:'curseThorn', icon:'🌵', name:'Thorncurse Armor', rare:'r', desc:'Reflect +12, but Move Speed -5% (downside)', apply:function(p){p.thorn+=12; p.speed*=0.95}},
  {id:'weakStone', icon:'🪨', name:'Weakening Stone', rare:'r', desc:'Damage taken from enemies -10%, but your Move Speed -8% (downside)', apply:function(p){p.weakStone=true; p.speed*=0.92}},
  {id:'growthSword', icon:'🌱', name:'Growing Sword Intent', rare:'e', desc:'Every 10 kills this run, ATK permanently +1 (grows within this run)', apply:function(p){p.growthSword=true}},
  {id:'killCounter', icon:'☠️', name:'Kill Counter', rare:'c', desc:'ATK +2, and kills grant +1 bonus Coin', apply:function(p){p.atk+=2; p.killCounter=true}},
  {id:'chestRadar', icon:'📡', name:'Chest Radar', rare:'c', desc:'Luck +5%; shows this stage\'s chest tier when you clear it', apply:function(p){p.chestRadar=true; p.luck=Math.min(0.4,p.luck+0.05)}},
  {id:'merchantPact', icon:'🤝', name:'Merchant\'s Contract', rare:'r', desc:'15% Coin cashback on all Boss Shop purchases', apply:function(p){p.merchant=0.15}},
  {id:'starCollector', icon:'🌟', name:'Stardust Collector', rare:'c', desc:'EXP +15%, pickup range +40', apply:function(p){p.xpMul=Math.min(2.2,p.xpMul*1.15); p.magnet+=40}},
  {id:'weaponAffinity', icon:'🎯', name:'Weapon Affinity', rare:'r', desc:'Weapon ATK bonus +8% (amplifies only the weapon portion)', apply:function(p){p.weaponAffinity+=0.08}},
  {id:'dualMastery', icon:'⚔️', name:'Dual Wield Mastery', rare:'e', desc:'50% of your secondary weapon\'s ATK counts toward total ATK (passive halving applies)', apply:function(p){p.dualMastery=true}},
  {id:'chestMastery', icon:'🎁', name:'Chest Mastery', rare:'e', desc:'Every chest opening grants one extra full chest draw (Coins/items/weapons use the original chest weights)', apply:function(p){p.chestMastery=true}},
  {id:'bossHunter', icon:'👑', name:'Boss Hunter', rare:'r', desc:'Damage to Bosses +12%', apply:function(p){p.bossHunter+=0.12}},
  {id:'eliteHunter', icon:'🎖️', name:'Elite Hunter', rare:'r', desc:'Damage to high-HP enemies +10%', apply:function(p){p.eliteHunter+=0.10}},
  {id:'survivalWill', icon:'🛡️', name:'Will to Survive', rare:'e', desc:'Once per stage: fatal damage leaves you at 1 HP (does not stack with Phoenix Feather; only one applies)', apply:function(p){p.survivalWill=true}},
  {id:'luckChain', icon:'⛓️', name:'Lucky Chain', rare:'c', desc:'Luck +8%, Coins +15%', apply:function(p){p.luck=Math.min(0.4,p.luck+0.08); p.goldMul=Math.min(3,p.goldMul*1.15)}}
];


/* One-copy / mutually-exclusive upgrades never re-enter the draw pools. */
function upBlocked(u){
  return (u.id==='djump'&&P.maxJumps>1)||(u.id==='tripleJump'&&P.maxJumps>=3)
    ||(u.id==='range'&&P.wave)||(u.id==='giant'&&P.big)
    ||((u.id==='phoenix'||u.id==='reviveCross')&&P.revive>0)
    ||((u.id==='frostRune'||u.id==='iceHeart'||u.id==='frostHeart'||u.id==='frostReso')&&P.frost)
    ||((u.id==='thunder'||u.id==='thunderHeart'||u.id==='thunderReso')&&P.thunder)
    ||(u.id==='summonFairy'&&P.fairy)||(u.id==='elemRotate'&&P.elemRotate)
    ||(u.id==='glideCloak'&&P.glide)||(u.id==='gravityBoots'&&P.gravitySlam)
    ||(u.id==='airDash'&&P.airDash)||(u.id==='survivalWill'&&P.survivalWill)
    ||(u.id==='dualMastery'&&P.dualMastery)||(u.id==='chestMastery'&&P.chestMastery)
    ||(u.id==='comboCounter'&&P.comboOn)||(u.id==='timeSlow'&&P.slowmo)
    ||(u.id==='gambleDice'&&P.gamble)||(u.id==='curseKey'&&P.curseKey)
    ||(u.id==='reflectShield'&&P.reflect>0)||(u.id==='shadowClone'&&P.cloneChance>0);
}
/* ---------- weapons : 5 classes x 18 = 90 ----------
   Balance (batch-3 audit): base DPS = (base atk 12 + weapon atk) x dmgMul / cd
   is equalized across classes at the same tier within +/-15% (audited per
   tier from the table below; see the audit note on the start screen).
   dmgMul values were re-fitted in the audit because the old multipliers put
   melee ~40-50% above ranged; classes now differ by mechanics (range,
   knockback, pierce, multi-projectile fans, AoE), not raw single-target DPS.
   Multi-arrow bows are counted per arrow: their fan usually lands one arrow
   per normal target, which is the ranged classes' spread trade-off. */
var WTYPE={
  light:{label:'Light Sword',icon:'🗡️',mode:'melee',cd:0.24,range:159,dmgMul:0.78,spd:0},
  great:{label:'Greatsword',icon:'⚔️',mode:'melee',cd:0.52,range:180,dmgMul:1.46,spd:0},
  bow:{label:'Bow',icon:'🏹',mode:'proj',cd:0.40,range:870,dmgMul:1.33,spd:870},
  crossbow:{label:'Crossbow',icon:'🎯',mode:'proj',cd:0.55,range:930,dmgMul:1.62,spd:1110},
  staff:{label:'Staff',icon:'🪄',mode:'proj',cd:0.46,range:810,dmgMul:1.49,spd:660}
};
var WEAPONS=[
  {id:'ls1',type:'light',tier:1,name:'Training Light Sword',atk:2,fx:'',fxName:'None',col:'#dfe6f5',desc:'A light, handy sword for beginners'},
  {id:'ls2',type:'light',tier:2,name:'Gale Short Sword',atk:5,fx:'crit',fxName:'Crit Rate +8%',col:'#aee9ff',desc:'Windborne blade, hunting only for weak points'},
  {id:'ls3',type:'light',tier:3,name:'Blooddrinker Rapier',atk:9,fx:'siphon',fxName:'On hit, siphons 6% of the damage back as HP',col:'#ff8fa0',desc:'A slender blade that drinks blood, braver with every battle'},
  {id:'ls4',type:'light',tier:4,name:'Twin Shadow Swords',atk:14,fx:'double',fxName:'25% chance to add a follow-up hit for 60% damage',col:'#c77dff',desc:'One blade drawn, swift as a shadow'},
  {id:'ls5',type:'light',tier:5,name:'Phantom Thousand Blades',atk:20,fx:'phantom',fxName:'Each swing also releases a phantom sword wave',col:'#ffe97a',desc:'A thousand blades unleashed as one — nowhere to hide'},
  {id:'ls6',type:'light',tier:6,name:'Shadowless Edge',atk:27,fx:'phantom2',fxName:'Twin phantom sword waves + Crit Rate +8%',col:'#fff3b0',desc:'A peerless, shadowless edge; every strike a dead end'},
  {id:'gs1',type:'great',tier:1,name:'Iron-Forged Greatsword',atk:3,fx:'knock',fxName:'Knockback greatly enhanced',col:'#c8ccd8',desc:'Heavy and steadfast, one man holding the pass'},
  {id:'gs2',type:'great',tier:2,name:'Groundquake Greatsword',atk:7,fx:'quake',fxName:'A landing slash kicks up a ground shockwave',col:'#e0aa3e',desc:'Where the sword falls, the earth splits three ways'},
  {id:'gs3',type:'great',tier:3,name:'Army-Breaker Greatsword',atk:12,fx:'break',fxName:'+30% damage to high-HP enemies',col:'#f28a4a',desc:'Made to slay thick-armored, high-HP brutes'},
  {id:'gs4',type:'great',tier:4,name:'Executioner\'s Blade',atk:18,fx:'execute',fxName:'+45% damage to enemies below 30% HP',col:'#ff6b7a',desc:'One cut ends the wounded'},
  {id:'gs5',type:'great',tier:5,name:'Skyfall Earthsplitter',atk:25,fx:'quake2',fxName:'Double shockwave + massive knockback + Armor Break',col:'#ffd93d',desc:'Heaven collapses and earth splits — whole armies give way'},
  {id:'gs6',type:'great',tier:6,name:'Heaven-Opening Divine Sword',atk:33,fx:'quake3',fxName:'Twin shockwaves + Armor Break + Execution + massive knockback',col:'#fff3b0',desc:'One stroke splits heaven, startling gods and ghosts'},
  {id:'bw1',type:'bow',tier:1,name:'Hunter\'s Shortbow',atk:2,fx:'',fxName:'None',col:'#c89a62',desc:'The hunter\'s companion — no arrow wasted'},
  {id:'bw2',type:'bow',tier:2,name:'Cloudpiercer Bow',atk:5,fx:'pierce1',fxName:'Arrows pierce 1 enemy',col:'#a8e063',desc:'One arrow pierces the clouds and passes clean through'},
  {id:'bw3',type:'bow',tier:3,name:'Twin-Star Bow',atk:9,fx:'double2',fxName:'Fires two arrows at once',col:'#7dd3fc',desc:'Twin stars rise, striking both ways'},
  {id:'bw4',type:'bow',tier:4,name:'Flame Longbow',atk:14,fx:'fire',fxName:'Rockets add 5 points of fire damage and ignite',col:'#ff9a3c',desc:'Arrows fly like fire, with the momentum of a prairie blaze'},
  {id:'bw5',type:'bow',tier:5,name:'Heavenly Bow of Fallen Stars',atk:19,fx:'triple',fxName:'Fires three arrows in a fan + piercing',col:'#ffe97a',desc:'Stars drawn down as arrows, a net over heaven and earth'},
  {id:'bw6',type:'bow',tier:6,name:'Yi\'s Sunfall Bow',atk:26,fx:'triplefire',fxName:'Three arrows loosed as one + piercing + flame bonus',col:'#fff3b0',desc:'Hou Yi\'s lost bow, before which nine suns fell'},
  {id:'cb1',type:'crossbow',tier:1,name:'Light Hand Crossbow',atk:3,fx:'pierce1',fxName:'Crossbow bolts pierce through 1 enemy',col:'#b8b8a4',desc:'Drawn and loosed — precise and ruthless'},
  {id:'cb2',type:'crossbow',tier:2,name:'Rapid-Fire Power Crossbow',atk:7,fx:'pierce2',fxName:'Bolts pierce 2 enemies',col:'#8ac74f',desc:'Mechanisms linked in motion, unstoppable as a blade through bamboo'},
  {id:'cb3',type:'crossbow',tier:3,name:'Burst Heavy Crossbow',atk:12,fx:'boom',fxName:'On hit, a small-area explosion (50% splash)',col:'#f2c14e',desc:'Thunder hides in the arrowhead, blooming where it lands'},
  {id:'cb4',type:'crossbow',tier:4,name:'Soulreaper Crossbow',atk:18,fx:'stun',fxName:'20% chance to stun enemies for 0.7s',col:'#bfe8ff',desc:'One arrow stills the soul; no foe can move'},
  {id:'cb5',type:'crossbow',tier:5,name:'Divine Sun-Piercing Crossbow',atk:24,fx:'pierceAll',fxName:'Infinite piercing + explosive splash',col:'#ffd93d',desc:'One arrow pierces the sun, ranks and all'},
  {id:'cb6',type:'crossbow',tier:6,name:'Ragnarok Crossbow',atk:31,fx:'doomsday',fxName:'Infinite pierce + explosion + 20% stun',col:'#fff3b0',desc:'When this crossbow looses — the twilight of the gods'},
  {id:'st1',type:'staff',tier:1,name:'Apprentice Staff',atk:2,fx:'',fxName:'None',col:'#c77dff',desc:'A faint glow at the staff\'s tip, first glimpse of the arcane'},
  {id:'st2',type:'staff',tier:2,name:'Frost Staff',atk:5,fx:'frostw',fxName:'Ice shots slow enemies by 45%',col:'#aee9ff',desc:'Where the frost reaches, every step is a struggle'},
  {id:'st3',type:'staff',tier:3,name:'Blazing Flame Staff',atk:10,fx:'fireball',fxName:'Fireballs explode, splashing 45% damage',col:'#ff7a3c',desc:'Explosive roar, area devastation'},
  {id:'st4',type:'staff',tier:4,name:'Staff of Thunder',atk:15,fx:'chain',fxName:'On hit, a lightning chain leaps to a nearby enemy (55%)',col:'#ffe97a',desc:'Thunder of overwhelming might, chaining the enemy host'},
  {id:'st5',type:'staff',tier:5,name:'Grand Staff of Starfall',atk:20,fx:'meteor',fxName:'Starfall explosion + lightning chain, dual effects',col:'#ffd93d',desc:'It calls down falling stars, heaven\'s judgment descending'},
  {id:'st6',type:'staff',tier:6,name:'Genesis Star Core Staff',atk:27,fx:'genesis',fxName:'Starfall explosion + lightning chain + frost slow',col:'#fff3b0',desc:'A Star Core for a heart, the light of creation'},
  {id:'ls7',type:'light',tier:1,name:'Gale Blade',atk:2,fx:'crit',fxName:'Crit Rate +8%',col:'#aee9ff',desc:'A swift sword leaves no trace; where the rushing wind passes, leaves fall in silence'},
  {id:'ls8',type:'light',tier:2,name:'Shadowstrike Dagger',atk:5,fx:'double',fxName:'25% chance to add a follow-up hit for 60% damage',col:'#9aa7ff',desc:'Moves with the shadow, strikes the unwary'},
  {id:'ls9',type:'light',tier:2,name:'Sakura Kodachi',atk:6,fx:'crit',fxName:'Crit Rate +8%',col:'#ffb7d5',desc:'Falling sakura for a blade — swift and keen'},
  {id:'ls10',type:'light',tier:3,name:'Thunderlight Rapier',atk:9,fx:'chain',fxName:'On hit, a lightning chain leaps to a nearby enemy (55%)',col:'#ffe97a',desc:'The rapier draws lightning, one line tearing the sky'},
  {id:'ls11',type:'light',tier:3,name:'Vampire\'s Touch',atk:10,fx:'siphon',fxName:'On hit, siphons 6% of the damage back as HP',col:'#ff8fa0',desc:'A fine thorn drinks blood, waking in the night'},
  {id:'ls13',type:'light',tier:4,name:'Moonlight Rapier',atk:14,fx:'holy',fxName:'30% chance for holy light to restore 3 HP',col:'#eaf6ff',desc:'Moonlight condensed into a blade, gentle as jade'},
  {id:'ls14',type:'light',tier:5,name:'Skyrend Dagger',atk:20,fx:'break',fxName:'+30% damage to high-HP enemies',col:'#ffd93d',desc:'A dagger through the air, bane of heavy armor'},
  {id:'ls15',type:'light',tier:6,name:'Phoenix Feather Sword',atk:27,fx:'phantom',fxName:'Each swing also releases a phantom sword wave',col:'#ff9a5a',desc:'Feather-flames for a blade, swinging forth phantoms'},
  {id:'ls16',type:'light',tier:6,name:'Blade of the Firmament',atk:26,fx:'phantom2',fxName:'Twin phantom sword waves + Crit Rate +8%',col:'#fff3b0',desc:'The ultimate edge, condensed from heaven\'s own light'},
  {id:'gs7',type:'great',tier:1,name:'Horse-Cleaver Blade',atk:3,fx:'knock',fxName:'Knockback greatly enhanced',col:'#c8ccd8',desc:'A long-hafted great blade that sweeps aside armies'},
  {id:'gs8',type:'great',tier:2,name:'Dragonbone Greatsword',atk:7,fx:'break',fxName:'+30% damage to high-HP enemies',col:'#e8dcc0',desc:'Dragonbone spine — heavy, majestic'},
  {id:'gs9',type:'great',tier:2,name:'Molten Heavy Sword',atk:8,fx:'quake',fxName:'A landing slash kicks up a ground shockwave',col:'#ff7a3c',desc:'A blade cast of molten fire, raising waves where it lands'},
  {id:'gs10',type:'great',tier:3,name:'Frostbound Royal Sword',atk:12,fx:'frostw',fxName:'Hits slow enemies by 45%',col:'#aee9ff',desc:'The king\'s blade seals frost, its chill pressing close'},
  {id:'gs12',type:'great',tier:4,name:'Blade of the Mountain',atk:18,fx:'quake2',fxName:'Twin shockwaves + massive knockback',col:'#e0aa3e',desc:'A mountain crashing down, unstoppable'},
  {id:'gs13',type:'great',tier:4,name:'Shadow Ripper',atk:19,fx:'break',fxName:'+30% damage to high-HP enemies',col:'#7a3fd1',desc:'Where shadow falls, armor splits'},
  {id:'gs14',type:'great',tier:5,name:'Judgment of Holy Light',atk:25,fx:'holy',fxName:'30% chance for holy light to restore 3 HP',col:'#fff3b0',desc:'The light of judgment, washing away all evil'},
  {id:'gs15',type:'great',tier:6,name:'Chaos Heavy Blade',atk:33,fx:'quake3',fxName:'Twin shockwaves + Armor Break + Execution + massive knockback',col:'#b26bff',desc:'Chaos is its edge; open or shut, all is calamity'},
  {id:'gs16',type:'great',tier:6,name:'Blade of Finality',atk:32,fx:'quake3',fxName:'Twin shockwaves + Armor Break + Execution + massive knockback',col:'#ffe97a',desc:'The end descends; one sword brings down the curtain'},
  {id:'bw7',type:'bow',tier:1,name:'Windhunter Longbow',atk:2,fx:'',fxName:'None',col:'#a8e063',desc:'Shoots riding the wind — light and handy'},
  {id:'bw9',type:'bow',tier:2,name:'Bow of Thorns',atk:5,fx:'venom',fxName:'Hits apply 4 points of deadly poison and a brief slow',col:'#7be382',desc:'Thorns twine the string; the arrows carry deadly venom'},
  {id:'bw10',type:'bow',tier:3,name:'Star Archer\'s Bow',atk:9,fx:'double2',fxName:'Fires two arrows at once',col:'#c9a8ff',desc:'Draw upon the power of the stars, and twin stars fly forth'},
  {id:'bw11',type:'bow',tier:3,name:'Venomvine Bow',atk:10,fx:'venom',fxName:'Hits apply 4 points of deadly poison and a brief slow',col:'#3f9e4d',desc:'A bow of poison vine, corroding bone and soul alike'},
  {id:'bw12',type:'bow',tier:4,name:'Glacial Condensation Bow',atk:14,fx:'frostw',fxName:'Ice arrows slow enemies by 45%',col:'#aee9ff',desc:'Chill condensed into arrows; those struck move haltingly'},
  {id:'bw13',type:'bow',tier:4,name:'Myriad Thunder Bow',atk:14,fx:'chain',fxName:'On hit, a lightning chain leaps to a nearby enemy (55%)',col:'#ffe97a',desc:'Draw the bow, call the thunder down'},
  {id:'bw14',type:'bow',tier:5,name:'Bow of the Elf King',atk:19,fx:'triple',fxName:'Fires three arrows in a fan + piercing',col:'#8ac74f',desc:'The heirloom longbow of the Elven Court'},
  {id:'bw15',type:'bow',tier:6,name:'Divine Sunfall Bow',atk:26,fx:'triplefire',fxName:'Three arrows loosed as one + piercing + flame bonus',col:'#ffb347',desc:'A divine bow condensed from the setting sun\'s afterglow'},
  {id:'bw16',type:'bow',tier:6,name:'Void Rift Bow',atk:25,fx:'pierceAll',fxName:'Infinite Piercing',col:'#b26bff',desc:'Arrows pass through void rifts; nothing can bar their way'},
  {id:'cb7',type:'crossbow',tier:1,name:'Repeating Hand Crossbow',atk:3,fx:'pierce1',fxName:'Crossbow bolts pierce through 1 enemy',col:'#b8b8a4',desc:'Small and rapid-fire, quick as lightning'},
  {id:'cb8',type:'crossbow',tier:2,name:'Armor-Piercing Heavy Crossbow',atk:7,fx:'pierce2',fxName:'Bolts pierce 2 enemies',col:'#8ac74f',desc:'Heavy bolts pierce armor and ranks alike'},
  {id:'cb10',type:'crossbow',tier:3,name:'Shadow Crossbow',atk:12,fx:'pierce2',fxName:'Bolts pierce 2 enemies',col:'#5a5f7a',desc:'Soundless and shadowless — the arrow flies and takes a life'},
  {id:'cb11',type:'crossbow',tier:3,name:'Golden Repeater Crossbow',atk:12,fx:'pierce1',fxName:'Crossbow bolts pierce through 1 enemy',col:'#ffd93d',desc:'Gilt mechanisms, arrows swift as strung pearls'},
  {id:'cb12',type:'crossbow',tier:4,name:'Frostspray Crossbow',atk:18,fx:'frostw',fxName:'The ice crossbow slows enemies by 45%',col:'#aee9ff',desc:'Frost erupts forth, freezing the enemy ranks through'},
  {id:'cb13',type:'crossbow',tier:4,name:'Electromagnetic Pulse Crossbow',atk:18,fx:'emp',fxName:'Chain lightning (50%) + 15% chance to stun for 0.5s',col:'#ffe14a',desc:'Electromagnetic pulse overloads their ranks'},
  {id:'cb14',type:'crossbow',tier:5,name:'Dragon-Breath Crossbow',atk:24,fx:'fire',fxName:'Bolts deal +5 fire damage and ignite',col:'#ff7a3c',desc:'Dragon\'s breath for arrows, flames trailing in their wake'},
  {id:'cb15',type:'crossbow',tier:6,name:'Crossbow of Fate\'s Judgment',atk:31,fx:'doomsday',fxName:'Infinite pierce + explosion + 20% stun',col:'#fff3b0',desc:'Fate sets down its pen; judgment has arrived'},
  {id:'cb16',type:'crossbow',tier:6,name:'Stardust Rapid Crossbow',atk:30,fx:'pierceAll',fxName:'Infinite Piercing',col:'#c9d6ff',desc:'Stardust for arrows, loosed swift as rain'},
  {id:'st8',type:'staff',tier:2,name:'Flame Grimoire Staff',atk:5,fx:'fireball',fxName:'Fireballs explode, splashing 45% damage',col:'#ff7a3c',desc:'A grimoire core; flame obeys'},
  {id:'st9',type:'staff',tier:2,name:'Frost Scepter',atk:6,fx:'frostw',fxName:'Ice shots slow enemies by 45%',col:'#aee9ff',desc:'Where the scepter points, all things freeze over with frost'},
  {id:'st10',type:'staff',tier:3,name:'Staff of Lightning',atk:10,fx:'chain',fxName:'On hit, a lightning chain leaps to a nearby enemy (55%)',col:'#ffe97a',desc:'Its tip draws thunder, lightning crisscrossing the field'},
  {id:'st11',type:'staff',tier:3,name:'Nature\'s Whisper',atk:10,fx:'holy',fxName:'30% chance for holy light to restore 3 HP',col:'#7be382',desc:'It listens to nature, and all things return to spring'},
  {id:'st12',type:'staff',tier:4,name:'Shadow Whisper Staff',atk:15,fx:'venom',fxName:'Hits apply 4 points of deadly poison and a brief slow',col:'#7a3fd1',desc:'Shadow whispers; hearts corrode in silence'},
  {id:'st13',type:'staff',tier:4,name:'Staff of Holy Hymn',atk:16,fx:'holy',fxName:'30% chance for holy light to restore 3 HP',col:'#fff3b0',desc:'Hymns praising the holy light, healing others and oneself alike'},
  {id:'st14',type:'staff',tier:5,name:'Spacetime Warp Staff',atk:20,fx:'emp',fxName:'Chain lightning (50%) + 15% chance to stun for 0.5s',col:'#7dd3fc',desc:'It twists time and space, thunder thrown out of place'},
  {id:'st15',type:'staff',tier:6,name:'Dragon-Tongue Wand',atk:27,fx:'meteor',fxName:'Starfall explosion + lightning chain, dual effects',col:'#ffd93d',desc:'When the dragon speaks, stars fall like rain'},
  {id:'st16',type:'staff',tier:6,name:'Genesis Star Staff',atk:26,fx:'genesis',fxName:'Starfall explosion + lightning chain + frost slow',col:'#fff3b0',desc:'The star staff creates; light falls from the ninth heaven'},
  {id:'ls17',type:'light',tier:3,name:'Flowing-Cloud Rapier',atk:10,fx:'double',fxName:'25% chance to add a follow-up hit for 60% damage',col:'#bfe8ff',desc:'The sword rides the flowing clouds, thrusting again and again without a trace'},
  {id:'ls18',type:'light',tier:5,name:'Stardust Rapier',atk:20,fx:'phantom',fxName:'Each swing also releases a phantom sword wave',col:'#c9d6ff',desc:'Stardust condensed to an edge, sword aura sweeping wide'},
  {id:'ls19',type:'light',tier:6,name:'Mark of Annihilation',atk:27,fx:'phantom2',fxName:'Twin phantom sword waves + Crit Rate +8%',col:'#e6dcff',desc:'One stroke of annihilation, and all sounds cease'},
  {id:'gs17',type:'great',tier:3,name:'Sky-Cleaving Battle Axe',atk:12,fx:'quake',fxName:'A landing slash kicks up a ground shockwave',col:'#d8b98a',desc:'An axe splits the sky; earth and mountains quake'},
  {id:'gs18',type:'great',tier:5,name:'Dragon-Remains Warhammer',atk:25,fx:'quake2',fxName:'Twin shockwaves + massive knockback',col:'#e8dcc0',desc:'Dragon bone for a hammer — a single blow of overwhelming weight'},
  {id:'gs19',type:'great',tier:6,name:'Azure Sky\'s Verdict',atk:33,fx:'quake3',fxName:'Twin shockwaves + Armor Break + Execution + massive knockback',col:'#ffe9a8',desc:'Beneath the firmament, guilt is judged without pardon'},
  {id:'bw17',type:'bow',tier:3,name:'Windchaser Volley Bow',atk:10,fx:'double2',fxName:'Fires two arrows at once',col:'#a8e063',desc:'A string of pearls chasing the wind; every arrow takes a life'},
  {id:'bw18',type:'bow',tier:5,name:'Phoenix Longbow',atk:19,fx:'triplefire',fxName:'Three arrows loosed as one + piercing + flame bonus',col:'#ff9a5a',desc:'The phoenix spreads its wings; three arrows set the plain ablaze'},
  {id:'bw19',type:'bow',tier:6,name:'Firmament Hunter',atk:26,fx:'triple',fxName:'Fires three arrows in a fan + piercing',col:'#fff3b0',desc:'Beneath the vault of heaven — nowhere to hide'},
  {id:'cb17',type:'crossbow',tier:3,name:'Bee-Sting Repeating Crossbow',atk:12,fx:'venom',fxName:'Hits apply 4 points of deadly poison and a brief slow',col:'#7be382',desc:'A bee\'s sting hiding poison; those struck rot to the bone'},
  {id:'cb18',type:'crossbow',tier:5,name:'Thunderstorm Heavy Crossbow',atk:24,fx:'emp',fxName:'Chain lightning (50%) + 15% chance to stun for 0.5s',col:'#ffe14a',desc:'The thunderstorm roars, and the enemy ranks overload'},
  {id:'cb19',type:'crossbow',tier:6,name:'Eternal Night Judgment',atk:31,fx:'doomsday',fxName:'Infinite pierce + explosion + 20% stun',col:'#b26bff',desc:'Eternal night passes judgment; the end has come'},
  {id:'st17',type:'staff',tier:3,name:'Tide Staff',atk:10,fx:'frostw',fxName:'Ice shots slow enemies by 45%',col:'#7ad7f0',desc:'The tides heed its command; cold currents surge'},
  {id:'st18',type:'staff',tier:5,name:'Scepter of Dragon\'s Breath',atk:20,fx:'meteor',fxName:'Starfall explosion + lightning chain, dual effects',col:'#ff7a3c',desc:'Where dragon\'s breath reaches, stars fall like rain'},
  {id:'st19',type:'staff',tier:6,name:'Myriad Star Core Staff',atk:27,fx:'genesis',fxName:'Starfall explosion + lightning chain + frost slow',col:'#fff3b0',desc:'All things return to one, with a Star Core for a heart'}
];
var WMAP={}; WEAPONS.forEach(function(w){ WMAP[w.id]=w; });
/* ---------- special equipment : 9 pieces, no stars ----------
   Granted at 6-star strength: stats sit only ~5-8% above the matching
   normal 6-star (dragon sword atk 28 vs 27) plus ONE unique passive each.
   Sources ONLY: boss gold chest at very low odds, or the boss shop at a
   high price (each piece unique; a duplicate converts to coins). Never in
   normal rolls, never star-uppable. Accessories/armor are always-on once
   owned; the dragon sword equips into a weapon slot from the special bar. */
var SPECIALS=[
  {id:'dragonSword', icon:'🗡️', name:'Dragonslayer\'s Broken Sword', slot:'Weapon · Light Sword', price:900, desc:'Attack +28 (six-star light sword +5%) · While equipped, +10% damage against Bosses and dragonkind · Tap in the special equipment bar below to fit it into the current weapon slot'},
  {id:'hourglass', icon:'⏳', name:'Hourglass of Time', slot:'Accessory', price:800, desc:'Attack interval -7% · roughly +7.5% DPS (takes effect automatically while held)'},
  {id:'phoenixArmor', icon:'🪶', name:'Phoenix Feather Garb', slot:'Armor', price:900, desc:'Once per stage: fatal damage leaves you at 1 HP and restores 30% (does not stack with Will to Survive; only one applies)'},
  {id:'voidEye', icon:'👁️', name:'Void Eye', slot:'Accessory', price:850, desc:'Crit Rate +6% · Crit Damage +15% · Each stage, hints at chest locations and tiers'},
  {id:'sageStone', icon:'🔮', name:'Sage\'s Stone', slot:'Accessory', price:800, desc:'XP +20% · Coins +20% (subject to the multiplier cap; takes effect automatically while held)'},
  {id:'luckyCoinS', icon:'🍀', name:'Lucky Coin', slot:'Accessory', price:800, desc:'Drop rate +15% · Raises the chance of high-tier chest loot (takes effect automatically while held)'},
  {id:'starCloak', icon:'🌟', name:'Starlight Cloak', slot:'Armor', price:850, desc:'Dodge rate +4% (counts toward the 30% cap) · Starlight ward; takes effect automatically while held', flavor:'Whoever wears it carries stars in their shadow.'},
  {id:'echoBell', icon:'🔔', name:'Echo Bell', slot:'Accessory', price:800, desc:'Active skill cooldown -20% · The bell\'s echo lingers; takes effect automatically while held', flavor:'Give it a shake, and you can hear the wind from before the Starfall.'},
  {id:'bloodRuby', icon:'🩸', name:'Blood-Marrow Ruby', slot:'Accessory', price:850, desc:'Restores 2 HP per kill · The blood marrow is warm and nourishing; takes effect automatically while held', flavor:'Sealed within the jade is a drop of blood that refuses to cool — still warm after a hundred years.'}
];
var SPECMAP={}; SPECIALS.forEach(function(sp){ SPECMAP[sp.id]=sp; });
WMAP['sp_dragon']={id:'sp_dragon',type:'light',tier:6,name:'Dragonslayer\'s Broken Sword',atk:28,fx:'phantom',fxName:'Phantom sword aura · +10% vs Bosses/dragonkind',col:'#ffd9a0',desc:'Special equipment · No star rank; settled as six stars'};
var specialsOwned={};
function hasSpecial(id){ return !!specialsOwned[id]; }
function effCrit(){ return Math.min(0.6, P.crit + (hasSpecial('voidEye')?0.06:0)); }
function critMul(){ return (P.critDmg||2) + (hasSpecial('voidEye')?0.15:0); }
function grantSpecial(id){
  if(pfxOn()&&!specialsOwned[id]&&typeof P!=='undefined'&&P){ pfxSpawn('pickups/power-star',P.x+P.w/2,P.y+P.h,{}); pfxSpawn('pickups/collect-burst',P.x+P.w/2,P.y+P.h/2,{}); }
  if(specialsOwned[id]){ coins+=300; showBanner('🎁 Special Equipment "'+SPECMAP[id].name+'」 already owned, automatically converted into 300 🪙'); return; }
  specialsOwned[id]=true;
  if(id==='sageStone'){ P.xpMul=Math.min(2.2,P.xpMul*1.2); P.goldMul=Math.min(3,P.goldMul*1.2); }
  if(id==='luckyCoinS'){ P.luck=Math.min(0.4,(P.luck||0)+0.15); }
  if(id==='starCloak'&&P){ P.dodge=Math.min(0.3,(P.dodge||0)+0.04); }
  SFX.up();
  if(SPECMAP[id]&&SPECMAP[id].flavor){ var _flN=SPECMAP[id].name, _flT=SPECMAP[id].flavor; setTimeout(function(){ try{ storyToast('✦ '+_flN+' —— '+_flT,3600); }catch(e){} },900); }
}
function curW(){ return WMAP[P.weapons[P.wSlot]]||WEAPONS[0]; }
function effAtk(){
  var w=curW(); var base=P.atk + w.atk*(1+(P.weaponAffinity||0));
  if(P.dualMastery){ var ow=WMAP[P.weapons[1-P.wSlot]]; if(ow&&ow!==w) base+=Math.floor(ow.atk*0.5); }
  return Math.round(base);
}
function weaponCd(){ var w=curW(); return Math.max(0.13, WTYPE[w.type].cd*(P.atkCdMax/0.32)*(hasSpecial('hourglass')?0.93:1)*((activeCharId()==='hero5'&&WTYPE[w.type].mode==='proj')?0.95:1)); } /* batch-3 audit fix: hourglass 0.855 gave ~+17% DPS, over the 5-8% special-equipment band; 0.93 = ~+7.5% DPS */
function weaponTierByStage(){
  var t=1+Math.floor((stage-1)/3)+(srand()<0.16?1:0);
  return clamp(t,1,5);
}
function rollWeaponId(){
  if(gameMode==='nightmare') return rollWeaponOfTier(6); /* nightmare: every weapon drop is 6-star */
  var t=weaponTierByStage();
  if(gameMode==='endless'&&srand()<0.35) t=clamp(t+1,1,6); /* endless: richer high-star drops */
  var pool=WEAPONS.filter(function(w){return w.tier===t});
  if(!pool.length) pool=WEAPONS;
  return pick(pool).id;
}
function rollWeaponOfTier(t){
  t=clamp(t,1,6);
  var pool=WEAPONS.filter(function(w){return w.tier===t});
  return pool.length?pick(pool).id:rollWeaponId();
}
function switchWeapon(slot){
  if(!P||P.dead) return;
  var ns=(typeof slot==='number')?slot:(P.wSlot+1)%2;
  if(ns===P.wSlot&&typeof slot==='number') return;
  P.wSlot=ns; P.atkCd=Math.max(P.atkCd,0.08); SFX.switchW();
  showBanner('🔀 Switch Weapon:'+curW().name+'（'+WTYPE[curW().type].label+'）');
  updateHUD();
}

/* ---------- state ---------- */
var state='health'; // health (compliance gate, first on every launch), menu, play, upgrade, levelup, over, pause
var stage=1, coins=0, kills=0, totalKillsRun=0, camX=0, shake=0, time=0;
var worldW=2600, platforms=[], enemies=[], items=[], parts=[], floats=[], shots=[], eshots=[], rings=[], portal=null, decos=[], stars=[], chests=[];
var pendingShots=[]; /* ranged shots held until their animation release frame (bow draw / crossbow trigger / staff chant) */
var warns=[], bossFlash=0, bossFlashCol='#000';
var vrings=[]; /* v6: visual-only shock rings (no damage), separate from combat rings */
var bestStage=0, bestKill=0;
var P=null;
/* Persistent level (in-memory for this page session): survives death / new run / stage change.
   Level-derived bonuses: +2 atk and +8 maxHp per level above 1. */
var metaLv=1, metaXp=0, metaXpNext=20, runCount=0;
/* Permanent growth bought in the boss shop with coins. Stored as purchase
   COUNTS; values derive from counts (atk +1 each, hp +10 each, def +1 each,
   speed +3% each). It is NOT wiped on death: each death decays every count
   to floor(n x 0.7). Travels with save files. */
var perm={atk:0,hp:0,def:0,spd:0};
var PERM_DEF={
  atk:{icon:'⚔️',name:'Permanent Attack',unit:'Attack +1',base:60,max:30,val:function(){return 'Current Attack +'+perm.atk}},
  hp:{icon:'❤️',name:'Permanent HP',unit:'Max HP +10',base:50,max:40,val:function(){return 'Current Max HP +'+(perm.hp*10)}},
  def:{icon:'🛡️',name:'Permanent Defense',unit:'DEF +1',base:90,max:15,val:function(){return 'Current defense +'+perm.def}},
  spd:{icon:'👟',name:'Permanent Gale',unit:'Movement speed +3%',base:70,max:10,val:function(){return 'Current move speed +'+(perm.spd*3)+'%'}}
};
function permPrice(k){ return Math.round(PERM_DEF[k].base*Math.pow(1.5,perm[k])/5)*5; }
function decayPerm(){
  var lost=[];
  ['atk','hp','def','spd'].forEach(function(k){
    var before=perm[k], after=Math.floor(before*0.7);
    if(before>after) lost.push(PERM_DEF[k].name+' '+(k==='hp'?('+' +(before*10)+'→+'+(after*10)):(k==='spd'?('+'+(before*3)+'%→+'+(after*3)+'%'):('+'+before+'→+'+after))));
    perm[k]=after;
  });
  return lost;
}
function syncMeta(){ if(!P) return; metaLv=P.lv; metaXp=P.xp; metaXpNext=P.xpNext; }
/* ---------- playable characters (v6) : 5 star-rangers, 3 male + 2 female ----------
   Each has ONE active skill (key L / touch skill button, with cooldown) and
   ONE small passive, applied inside newPlayer / weaponCd / the attack roll
   so the numbers stay inside the existing balance caps. Sprite keys hero2..
   hero5 are reserved for the incoming art; until then drawPlayer falls back
   to the hero sprite with a per-character tint overlay. Selection persists
   in localStorage (pxRogue_char_v1) and inside save files (field `char`). */
var CHARACTERS={
  hero1:{name:'Star Patroller',sex:'Male',emoji:'🗡️',spr:'hero',tint:'#3ec6d8',skill:'Starfall Slash',cd:20,skillDesc:'Unleashes a wide Starfall slash ahead for 250% ATK',passive:'Crit Rate +5%'},
  hero2:{name:'Shadowblade Ranger',sex:'Male',emoji:'🥷',spr:'hero2',tint:'#7a3fd1',skill:'Shadow Strike',cd:15,skillDesc:'Teleports behind the nearest enemy and unleashes a burst strike of 220% Attack',passive:'Move speed +8% · Evasion +5%'},
  hero3:{name:'Warhammer Warden',sex:'Male',emoji:'🔨',spr:'hero3',tint:'#e0aa3e',skill:'Earthshatter',cd:18,skillDesc:'Shocks surrounding enemies (150% Attack) and stuns them for 1.2 seconds',passive:'DEF +3 · Max HP +10%'},
  hero4:{name:'Starwhisper Priest',sex:'Female',emoji:'🔮',spr:'hero4',tint:'#7be382',skill:'Starlight',cd:30,skillDesc:'Bathed in starlight, instantly restore 25% HP',passive:'EXP gain +15%'},
  hero5:{name:'Emberbow Hunter',sex:'Female',emoji:'🏹',spr:'hero5',tint:'#ff7a3c',skill:'Arrow Rain',cd:22,skillDesc:'Summon 8 waves of arrow rain ahead in bombardment (each wave 60% attack)',passive:'Ranged weapon damage +8% · Ranged attack speed +5%'}
};
var CHAR_ORDER=['hero1','hero2','hero3','hero4','hero5'];
/* ===== v1.8 procedural body-animation parameters (per character) =====
   One shared animation system drives all five heroes; only the FEEL differs:
   breathSpd/breathAmp = idle breathing rate/depth; runTilt = forward lean at
   full speed (rad); bounceAmp = run bounce (local px); runFreq = stride-cycle
   speed multiplier (also drives footstep dust); landSquash = landing squash
   depth; acc = the flowing accessory strips drawn behind the sprite (cloak /
   hood-tail / ribbons / ponytail) with its own sway weight. The guard is
   heavy (slow stride, deep landing squash, small lean), the ranger light and
   quick, the priest small-amplitude and floaty, the hunter springy. */
/* v9 AMPLITUDE PASS (user feedback x2: "人物动态太小"): every value below is
   ~1.8-2.2x the v1.8 pass — run lean ~0.20 rad, bounce ~3.8 local px
   (~5.7 screen px), landing squash up to ~20% on the guard, breathing
   ~±2.4 local px. scaleX/scaleY give each hero a DIFFERENT SILHOUETTE in
   game (guard broad +16%, ranger crouched, priest slim) on top of their
   distinct atlas frames + signature rim light, so the five can never read
   as "the same model" again. Timing / hitboxes / physics untouched. */
var CHAR_ANIM={
  hero1:{breathSpd:2.7, breathAmp:1.9, runTilt:0.20, bounceAmp:3.8,runFreq:1.0, landSquash:0.17,scaleX:1.0, scaleY:1.0, acc:{x:7, y:23,n:3,w:3.4,len:19,col:'#26304f',col2:'#3ec6d8',sway:1.5}},
  hero2:{breathSpd:3.1, breathAmp:1.6, runTilt:0.24, bounceAmp:3.2,runFreq:1.24,landSquash:0.13,scaleX:0.97,scaleY:0.95,acc:{x:8, y:5, n:2,w:3.8,len:15,col:'#1d1030',col2:'#7a3fd1',sway:1.2}},
  hero3:{breathSpd:2.15,breathAmp:2.0, runTilt:0.13, bounceAmp:2.8,runFreq:0.78,landSquash:0.22,scaleX:1.16,scaleY:1.03,acc:{x:7, y:24,n:3,w:4.0,len:16,col:'#33270f',col2:'#e0aa3e',sway:0.9}},
  hero4:{breathSpd:1.95,breathAmp:2.3, runTilt:0.10, bounceAmp:2.2,runFreq:0.9, landSquash:0.11,scaleX:0.93,scaleY:1.0, acc:{x:8, y:15,n:2,w:2.8,len:23,col:'#17402c',col2:'#7be382',sway:2.1}},
  hero5:{breathSpd:2.9, breathAmp:1.8, runTilt:0.21, bounceAmp:3.6,runFreq:1.12,landSquash:0.15,scaleX:1.0, scaleY:1.0, acc:{x:10,y:1, n:2,w:3.6,len:18,col:'#8a2f0e',col2:'#ff7a3c',sway:1.6}}
};
/* ===== story v5 addendum: per-character story pack (bio / Lumi first-intro /
   death line / ending line), keyed by character id; mode atmosphere lines
   keyed by mode id; special-equipment flavor lives on SPECIALS entries. ===== */
var CHAR_STORY={
  hero1:{bio:'The last heir of the Star Patroller line. For a hundred years his order has passed down a single sentence: Where the Star Cores lie scattered, the Long Night does not retreat. His sword has slept for a century, only to be drawn this night.',intro:'He is this generation\'s Star Patroller. His swordsmanship descends from an old school of the days before the Shattered Stars; his Starfall Slash is the brightest light in all the long night.',death:'The Star Patroller\'s footprints are never erased by the night — for he never walks a road only once.',ending:'When the firmament blazes bright once more, the Star Patroller sheaths his sword. The words of his school — he has spoken them to the end, on behalf of those who came before.'},
  hero2:{bio:'Once a shadow guard of the Court of the Long Night, he did many deeds that never saw the light for the Heart-Eater\'s sovereign. One night he heard a Star Core weeping in its cage; he turned his blade and severed his own shadow register, and from then on he has sought the stars.',intro:'Mind his shadow — it always arrives a step before he does. Do not pry into the Shadowblade Ranger\'s past; in the long night, few are willing to look back at all.',death:'A shadow scattered can gather again. Where he fell, even the night dares not linger.',ending:'After the dawn came, the Shadowblade Ranger set his twin daggers into the threshold of the royal court\'s ruins. From then on, he walks with both light and shadow.'},
  hero3:{bio:'The last defending general at the royal city\'s gate. On the night the city fell, he barred the gatehouse alone with a heavy hammer for an entire night, while behind him three thousand souls fled the long night. A century later he still guards that gate — only behind it, no one remains.',intro:'The Warhammer Warden\'s earth-shaking strike can make the night itself tremble. Heavy as he looks, no gate he has ever guarded has fallen — not once.',death:'When the guard captain fell, he still faced the enemy lines. Where his hammerhead points — that is the direction of the city gate.',ending:'On the first morning of the Renewed Dawn, the Heavy Hammer Guardian returned to the old city gate, leaned his hammer against the gate, and slept the first full sleep he had known in a hundred years.'},
  hero4:{bio:'The last priestess of the Observatory, born able to hear the stars speak. After the Starfall the stars fell silent, and only at her ear does a single thread of their voice remain — she followed that faint sound for a hundred years, until she came before the Star Patroller\'s sword.',intro:'The Starvoice Priestess can hear the bearing of the Star Cores, and she can hear the heartbeats of the wounded. Wherever her starlight falls, the night there retreats by one measure.',death:'When the priest fell, the star-whispers at her ear did not cease — they are waiting for her to open her eyes again.',ending:'On the night the stars spoke again, the Starwhisper Priest wept upon the observatory. The first words she heard were: You have come back.'},
  hero5:{bio:'A daughter of the House of Orion. Most beasts of the Long Night have been claimed by the Heart-Eater\'s corrosion, and her arrows hunt those that can no longer turn back. Her quiver holds two kinds of arrows: one for beasts, and one for despair — the latter she has never yet used.',intro:'When the Emberbow Hunter\'s arrow-rain falls, it is like a rain of fire falling upward. She never aims at the beast, but at the heartrotted night behind it.',death:'The huntress fell, yet her bowstring still hums. Her arrows remain lodged in the throat of the long night.',ending:'After dawn came, the Emberbow Hunter hung her bow on the beam of the old house. The arrow in her quiver meant for despair — she took it out, and broke it.'}
};
var STORY_MODE_LINES={
  endless:'Lumi: This road has no end, and the Star Cores have no number — however far you walk is how far it counts. I will walk with you.',
  nightmare:'Lumi: Tonight there are no minions — only thrones. One guardian after another awaits you in the deepest night.'
};

function charById(id){ return CHARACTERS[id]||null; }
var selChar='hero1';
try{ var _cs=localStorage.getItem('pxRogue_char_v1'); if(_cs&&CHARACTERS[_cs]) selChar=_cs; }catch(e){}
function saveCharSel(){ try{ localStorage.setItem('pxRogue_char_v1',selChar); }catch(e){} }
/* The character actually IN the current run: locked onto P at creation
   (P.charId). All in-game consumers (sprite, skill, passives, HUD, stats)
   read THIS — never the mutable menu selection — so a run can never drift
   back to the default hero mid-flight. Menu selection is only the input
   that newPlayer() snapshots into P.charId at run start / save load. */
function activeCharId(){ return (typeof P!=='undefined'&&P&&P.charId&&CHARACTERS[P.charId])?P.charId:selChar; }
var charIntroSeen={}; try{ charIntroSeen=JSON.parse(localStorage.getItem('pxRogue_charIntro_v1')||'{}')||{}; }catch(e){ charIntroSeen={}; }
function takeCharIntro(){ var id=activeCharId(); var cs=CHAR_STORY[id]; if(!cs||charIntroSeen[id]) return null; charIntroSeen[id]=1; try{ localStorage.setItem('pxRogue_charIntro_v1',JSON.stringify(charIntroSeen)); }catch(e){} return cs.intro; }
function renderCharRow(){
  var el=document.getElementById('charRow'); if(!el) return;
  el.innerHTML=CHAR_ORDER.map(function(id){ var c=CHARACTERS[id]; return '<button type="button" class="char-card'+(id===selChar?' on':'')+'" data-char="'+id+'"><canvas class="cthumb" width="64" height="64" data-spr="'+c.spr+'"></canvas><div class="cn">'+c.emoji+' '+c.name+'</div><div class="cs">✦ '+c.skill+'(Cooldown '+c.cd+'s）</div><div class="cp">'+c.passive+'</div>'+((CHAR_STORY[id]&&CHAR_STORY[id].bio)?('<div class="cbio">'+CHAR_STORY[id].bio+'</div>'):'')+'</button>'; }).join('');
  paintCharThumbs();
  var bs=el.querySelectorAll('[data-char]');
  for(var i=0;i<bs.length;i++){ (function(b){ b.addEventListener('click',function(){ selChar=b.getAttribute('data-char'); saveCharSel(); renderCharRow(); showBanner('🧑 Selected:'+CHARACTERS[selChar].name+'（✦ '+CHARACTERS[selChar].skill+' · '+CHARACTERS[selChar].passive+') — active from the start of the run'); }); })(bs[i]); }
  var h=document.getElementById('charHint');
  if(h) h.innerHTML='Current: <b style="color:#ffe9a8">'+CHARACTERS[selChar].name+'</b>（'+CHARACTERS[selChar].sex+') · Active "'+CHARACTERS[selChar].skill+'」：'+CHARACTERS[selChar].skillDesc+' · Passive: '+CHARACTERS[selChar].passive+'. Skill key: keyboard <b>'+keyLabel(binds.skill)+'</b> / mobile ✦ skill button. The choice is saved on this device and in your save.';
  updateCharPreview();
}
/* ===== v9 character-model self-audit + selection preview =====
   charFrameAudit() walks the FULL chain the game itself uses —
   charId -> CHARACTERS[id].spr -> ATLAS_RECT[spr] (atlas cell) ->
   SPRITES[spr] point data (filled-pixel count + content hash) — and
   verifies all five heroes resolve to five DIFFERENT cells with five
   DIFFERENT pixel contents. Exposed as window.__v2Test.charAudit /
   window.__charAudit and summarised live on the selection screen. */
function charFrameAudit(){
  var out={}, seen={}, bad=false;
  CHAR_ORDER.forEach(function(id){
    var c=CHARACTERS[id], r=c?ATLAS_RECT[c.spr]:null, sp=c?SPRITES[c.spr]:null;
    var filled=0, hash=0;
    if(sp&&sp.rows){ for(var y=0;y<sp.rows.length;y++){ var row=sp.rows[y]||''; for(var x=0;x<row.length;x++){ var ch=row.charAt(x); if(ch!=='.'&&ch!==' '){ filled++; hash=(Math.imul(hash,31)+ch.charCodeAt(0)*7+((sp.pal[ch]||'').length))>>>0; } } } }
    /* a hero FAILS the audit if its frame is missing/empty (filled===0) —
       that is exactly the failure that once made every hero draw as hero1 */
    var missing=(!c||!r||!sp||!sp.rows||filled===0);
    if(missing) bad=true;
    var sig=c?((c.spr)+'@'+(r?r.x:-1)+','+(r?r.y:-1)+'#'+filled+'/'+hash.toString(16)):'missing';
    if(seen[sig]) bad=true; seen[sig]=id;
    out[id]={name:c?c.name:'?', spr:c?c.spr:'?', rect:r?{x:r.x,y:r.y}:null, filledPx:filled, hash:hash.toString(16), missing:missing, sig:sig};
  });
  return {ok:!bad, chars:out};
}
function paintCharThumbs(){
  var cs=document.querySelectorAll('#charRow canvas.cthumb');
  for(var i=0;i<cs.length;i++){ var cv=cs[i], key=cv.getAttribute('data-spr'), r=key?ATLAS_RECT[key]:null; if(!r) continue;
    var g=cv.getContext('2d'); if(!g) continue; g.clearRect(0,0,64,64);
    g.drawImage(_sheetFile||_sheetN,r.x,r.y,ATLAS_CELL,ATLAS_CELL,2,2,60,60); }
}
var _pvT0=Date.now();
function paintCharPreview(){
  var cv=document.getElementById('charPreviewCv'); if(!cv) return;
  var g=cv.getContext('2d'); if(!g) return;
  var W=cv.width,H=cv.height, c=CHARACTERS[selChar]; if(!c) return;
  var r=ATLAS_RECT[c.spr]; if(!r) return;
  g.clearRect(0,0,W,H);
  g.fillStyle='#0d1330'; g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,255,255,0.55)';
  for(var i=0;i<16;i++){ g.fillRect((i*61+23)%W,(i*37+13)%(H-46),2,2); }
  var t=(Date.now()-_pvT0)/1000, bob=Math.sin(t*2.6)*3.2;
  var dw=112,dh=112, dx=(W-dw)/2, dy=H-30-dh+bob;
  g.fillStyle='rgba(0,0,0,0.4)'; g.beginPath(); g.ellipse(W/2,H-17,50,8,0,0,6.29); g.fill();
  g.strokeStyle=c.tint; g.lineWidth=2; g.globalAlpha=0.85; g.beginPath(); g.ellipse(W/2,H-17,50,8,0,0,6.29); g.stroke(); g.globalAlpha=1;
  var rim=tintSheetFor(c.tint);
  g.globalAlpha=0.65; g.drawImage(rim,r.x,r.y,ATLAS_CELL,ATLAS_CELL,dx-4,dy-4,dw+8,dh+8); g.globalAlpha=1;
  g.drawImage(_sheetFile||_sheetN,r.x,r.y,ATLAS_CELL,ATLAS_CELL,dx,dy,dw,dh);
}
function updateCharPreview(){
  var c=CHARACTERS[selChar]; if(!c) return;
  var nm=document.getElementById('cpName'); if(nm) nm.textContent=c.emoji+' '+c.name+'（'+c.sex+') · In-game model preview';
  var ds=document.getElementById('cpDesc'); if(ds) ds.innerHTML='✦ '+c.skill+'：'+c.skillDesc+'<br/>Passive:'+c.passive+' · signature-color outline glow <span style="color:'+c.tint+'">■</span> '+c.tint;
  var au=document.getElementById('cpAudit');
  if(au){ try{ var a=charFrameAudit(), r=ATLAS_RECT[c.spr];
    au.textContent=a.ok?('✓ Model self-check passed: 5 characters = 5 distinct sprite frames · Current '+c.name+' uses frame '+c.spr+'(atlas '+r.x+','+r.y+') · this is the model used in game'):'⚠ Model self-check warning: duplicate character sprite frames detected';
    au.style.color=a.ok?'#7be382':'#ff8a8a'; }catch(e){ au.textContent=''; } }
  paintCharPreview();
}
/* machine-readable evidence for the delivery report / regression checks
   (also wired into window.__v2Test inside updateV2Debug) */
window.__charAudit=charFrameAudit;
/* ===== v6 full-atlas self-audit =====
   Extends the hero-only charFrameAudit to EVERY frame: each ATLAS_KEYS key
   must resolve to SPRITES point data AND an atlas rect, be a rectangular
   grid of the right class size (bosses 48x48, everything else 32x32), be
   non-empty, and be pixel-distinct from every other frame. This is the
   guard that makes the old "missing brace swallows four heroes" failure —
   and any silent fallback sharing — impossible to ship unnoticed. */
var BOSS_SPR_KEYS={slimeking:1,skeletonemperor:1,lavalord:1,seabeast:1,frostqueen:1,shadowlord:1,mechatyrant:1,thunderdragon:1,sakuraqueen:1,stardevourer:1,moonwitch:1,voidmaster:1};
function spriteFullAudit(){
  var bad=[], seen={}, per={hero:0,mob:0,boss:0};
  ATLAS_KEYS.forEach(function(k){
    var sp=SPRITES[k], r=ATLAS_RECT[k], exp=BOSS_SPR_KEYS[k]?48:32;
    if(!sp||!sp.rows||!r){ bad.push(k+':missing'); return; }
    var filled=0, hash=0, rect=true;
    for(var y=0;y<sp.rows.length;y++){ var row=sp.rows[y]||''; if(row.length!==exp) rect=false;
      for(var x=0;x<row.length;x++){ var ch=row.charAt(x); if(ch!=='.'&&ch!==' '){ filled++; hash=(Math.imul(hash,31)+ch.charCodeAt(0)*7+((sp.pal[ch]||'').length))>>>0; } } }
    if(sp.rows.length!==exp||!rect) bad.push(k+':grid '+(sp.rows[0]||'').length+'x'+sp.rows.length+' != '+exp);
    if(filled<80) bad.push(k+':near-empty '+filled);
    var sig=filled+'/'+hash.toString(16);
    if(seen[sig]) bad.push(k+':duplicate of '+seen[sig]); seen[sig]=k;
    if(BOSS_SPR_KEYS[k]) per.boss++; else if(k.indexOf('hero')===0) per.hero++; else per.mob++;
  });
  /* every spawnable kind and every boss id must land on a real frame */
  Object.keys(KIND_SPR).forEach(function(kind){ if(!SPRITES[KIND_SPR[kind]]) bad.push('kind '+kind+' -> missing sprite '+KIND_SPR[kind]); });
  BOSS_SPR.forEach(function(bk){ if(!SPRITES[bk]) bad.push('boss sprite missing: '+bk); });
  return {ok:bad.length===0, total:ATLAS_KEYS.length, counts:per, bad:bad};
}
window.__spriteAudit=spriteFullAudit;
try{ if(window.__v2Test) window.__v2Test.spriteAudit=spriteFullAudit; }catch(e){}
function charAnimAudit(){ return {
  note:'v9 amplitude pass; values are drawPlayer local units (x1.95 on screen since the v6 big-sprite pass) unless marked rad',
  runTiltRad:{before:0.088,after:0.20}, runBouncePx:{before:2.0,after:3.8},
  jumpStretch:{before:'108%',after:'115%'}, landSquashGuard:{before:'~8%',after:'~20%'},
  idleBreathBobPx:{before:1.05,after:2.4}, idleWeaponBobPx:{before:0.7,after:1.5},
  hurtTiltRad:{before:0.17,after:0.36}, dashTiltRad:{before:0.21,after:0.40},
  lightSlashArcDeg:{before:115,after:178}, greatArcDeg:{before:166,after:223},
  bowPullPx:{before:11,after:17}, crossbowRecoilPx:{before:5,after:10},
  staffRaiseRad:{before:-0.55,after:-1.15} }; }
function skillCdMax(){ return CHARACTERS[activeCharId()].cd*(hasSpecial('echoBell')?0.8:1); }
function castSkill(){
  if(!P||P.dead||state!=='play'||(P.skillCd||0)>0) return;
  var _ac=activeCharId(); var c=CHARACTERS[_ac]; P.skillCd=skillCdMax();
  var cx=P.x+P.w/2, cy=P.y+P.h/2;
  try{ SFX.skillCast(); }catch(e){}
  if(_ac==='hero1'){
    var dmg=Math.round(effAtk()*2.5), hitN=0;
    enemies.forEach(function(e){ if(e.gone) return; var ex=e.x+e.w/2; if(Math.abs(ex-cx)<265&&Math.abs((e.y+e.h/2)-cy)<175&&(Math.sign(ex-cx)===P.face||Math.abs(ex-cx)<75)){ damageEnemy(e,dmg,srand()<effCrit(),P.face); hitN++; } });
    vring(cx+P.face*95,cy,'#ffe97a',250); vring(cx+P.face*60,cy,'#ffffff',170);
    burst(cx+P.face*115,cy,'#ffe97a',30,330); burst(cx+P.face*115,cy,'#ffffff',12,220); burst(cx,cy,'#8ac4ea',10,180);
    if(pfxOn()) pfxSpawn('arcane/star-fall',cx+P.face*115,cy+30,{pal:'arcane'});
    shake=Math.max(shake,7); floatText(cx,P.y-32,'✦ Starfall Slash!','#ffe97a');
    showBanner('✦ '+c.name+' unleashes "Starfall Slash"'+(hitN?(', on hit '+hitN+' enemies!'):'！'));
  } else if(_ac==='hero2'){
    var best=null,bd=580;
    enemies.forEach(function(e){ if(e.gone) return; var d=Math.abs((e.x+e.w/2)-cx); if(d<bd){ bd=d; best=e; } });
    burst(cx,cy,'#7a3fd1',16,220);
    if(best){ var bx=best.x+best.w/2, behindDir=Math.sign(cx-bx)||1;
      P.x=clamp(bx+behindDir*(best.w/2+P.w/2+8)-P.w/2,0,worldW-P.w); P.y=Math.min(P.y,GROUND-P.h); P.face=-behindDir;
      P.invuln=Math.max(P.invuln,0.6);
      burst(P.x+P.w/2,cy,'#7a3fd1',20,260);
      if(pfxOn()) pfxSpawn('shadow/shadow-flames',P.x+P.w/2,P.y+P.h,{pal:'shadow'}); vring(P.x+P.w/2,cy,'#b26bff',150);
      damageEnemy(best,Math.round(effAtk()*2.2),srand()<effCrit(),P.face);
      floatText(P.x+P.w/2,P.y-32,'✦ Shadow Strike!','#b26bff'); showBanner('✦ '+c.name+' casts "Shadow Strike": slipped behind the enemy!');
    } else { P.x=clamp(P.x+P.face*210,0,worldW-P.w); P.invuln=Math.max(P.invuln,0.4); burst(P.x+P.w/2,cy,'#7a3fd1',14,220); floatText(cx,P.y-32,'✦ Shadow Strike (no target, shadowstep dash forward)','#b26bff'); }
  } else if(_ac==='hero3'){
    aoeDamage(cx,GROUND,205,1.5,null,P.face);
    enemies.forEach(function(e){ if(e.gone) return; if(Math.abs((e.x+e.w/2)-cx)<205&&Math.abs((e.y+e.h/2)-GROUND)<190){ e.stunT=Math.max(e.stunT||0,1.2); floatText(e.x+e.w/2,e.y-26,'💫 Stunned!','#ffe9a8'); } });
    rings.push({x:cx,y:GROUND,r:14,maxR:205,col:'#e0aa3e',dmg:0,done:true,ground:true});
    vring(cx,GROUND-10,'#e0aa3e',230);
    if(pfxOn()){ pfxSpawn('impacts/ground-slam',cx,GROUND,{}); pfxSpawn('impacts/ground-slam',cx-72,GROUND,{}); pfxSpawn('impacts/ground-slam',cx+72,GROUND,{}); } burst(cx,GROUND-8,'#e0aa3e',26,300); burst(cx,GROUND-8,'#ffffff',8,180);
    shake=Math.max(shake,8); floatText(cx,P.y-32,'✦ Earthshatter!','#ffe9a8'); showBanner('✦ '+c.name+' unleashes "Ground Slam": surrounding enemies are stunned!');
  } else if(_ac==='hero4'){
    var heal=Math.round(P.maxHp*0.25); P.hp=Math.min(P.maxHp,P.hp+heal);
    burst(cx,cy,'#7be382',24,240); burst(cx,cy,'#ffe97a',14,180); vring(cx,cy,'#7be382',160);
    if(pfxOn()) pfxSpawn('holy/resurrection',cx,P.y+P.h,{pal:'holy'});
    floatText(cx,P.y-32,'✦ Starlight +'+heal+' HP','#7CFC9A'); showBanner('✦ '+c.name+' casts "Starlight": restores '+heal+' HP!');
  } else if(_ac==='hero5'){
    P.rainN=8; P.rainT=0;
    if(pfxOn()) pfxSpawn('moves/arrow-shot',cx+P.face*40,cy-10,{flip:P.face<0});
    floatText(cx,P.y-32,'✦ Arrow Rain!','#ff9a3c'); showBanner('✦ '+c.name+' unleashes "Arrow Rain": the bombardment of the area ahead begins!');
  }
  updateHUD();
}
function newPlayer(){
  var lvBonusAtk=(metaLv-1)*2, lvBonusHp=(metaLv-1)*8;
  return {x:120,y:GROUND-90,w:52,h:70,vx:0,vy:0,face:1,onGround:false,jumps:0,maxJumps:1, /* v6 big-sprite pass: collision 45x60 -> 52x70 (visual grows +30%, box a touch less — visual slightly larger than the box, pixel-game convention) */
    hp:Math.round((100+lvBonusHp+perm.hp*10)*(selChar==='hero3'?1.1:1)),maxHp:Math.round((100+lvBonusHp+perm.hp*10)*(selChar==='hero3'?1.1:1)),atk:12+lvBonusAtk+perm.atk,def:perm.def+(selChar==='hero3'?3:0),speed:Math.round(375*(1+0.03*perm.spd)*(selChar==='hero2'?1.08:1)),crit:selChar==='hero1'?0.10:0.05,atkCd:0,atkCdMax:0.32,atkAnim:0,
    dashCd:0,dashCdMax:1.1,dashT:0,dashPow:780,vamp:0,thorn:0,wave:false,big:false,regen:0,
    goldMul:hasSpecial('sageStone')?1.2:1,magnet:105,invuln:0,lv:metaLv,xp:metaXp,xpNext:metaXpNext,dead:false,
    dodge:(selChar==='hero2'?0.05:0)+(hasSpecial('starCloak')?0.04:0),xpMul:(hasSpecial('sageStone')?1.2:1)*(selChar==='hero4'?1.15:1),luck:hasSpecial('luckyCoinS')?0.15:0,burn:0,frost:false,shield:0,shieldMax:0,revive:0,pierce:0,thunder:false,waveMul:1,shieldRegenT:0,weapons:['ls1','bw1'],wSlot:0,webT:0,poisonT:0,critDmg:2,poisonHit:0,comboOn:false,combo:0,comboT:0,fairy:false,fairyT:0,cloneChance:0,reflect:0,counter:0,perfectDodge:false,airDash:false,airDashed:false,glide:false,gravitySlam:false,thornAura:0,slowmo:false,killEnergy:0,killCounter:false,elemRotate:false,gamble:false,curseKey:false,furyLow:false,weakStone:false,growthSword:false,killStacks:0,chestRadar:false,merchant:0,weaponAffinity:0,dualMastery:false,chestMastery:false,bossHunter:0,eliteHunter:0,survivalWill:false,survivalUsed:false,phoenixUsed:false,skillCd:0,rainN:0,rainT:0,charId:selChar,_runPhase:0,_wasRun:false,_hurtAt:-9,_hurtPow:1,_landAt:-9,_landPow:0,_stopAt:-9,_deathAt:-9,_ghostAt:-9};
}
/* Enemy level tracks player level: normal mobs stay within -1..+2 of the player,
   bosses +2. A tiny stage term keeps late stages slightly ahead without runaway gaps. */
function enemyLevelFor(kind){
  var pl=P?P.lv:metaLv;
  if(kind==='boss') return pl+2;
  var stageNudge=stage>=10?1:0;
  var el=pl+irnd(-1,1)+stageNudge;
  if(el<pl-1) el=pl-1; if(el>pl+2) el=pl+2; if(el<1) el=1;
  return el;
}

/* ---------- stage gen ---------- */
var tombs=[];
function genStage(){
  pfxOnStage();
  _genPhase=true; /* whole stage generation draws from the GEN stream */
  /* v6: stage 1 (never a boss stage) swaps in the fixed-seed generator;
     the run stream object + call count are restored untouched afterwards,
     so stage 2+ of seeded / daily runs stay exactly reproducible. */
  var _fix1=(stage===1&&!bossDefForStage(stage));
  var _savedGen=_genGen, _savedCalls=_genCalls;
  if(_fix1) _genGen=makeSeededGen(FIRST_STAGE_SEED);
  initStageNoise();
  var th=THEMES[themeIdx()];
  /* boss stages load their LDtk arena (platforms / spawns / portal /
     hazards all data-driven); normal stages keep random generation */
  var bdA=bossDefForStage(stage);
  var arena=bdA?loadArena(bdA.id):null;
  arenaActive=arena; arenaHazards=arena?arena.hazards:[];
  worldW=arena?arena.worldW:(4560+stage*228+irnd(0,760)); /* scale batch: ~1.9x wider */
  platforms=[{x:-60,y:GROUND,w:worldW+120,h:H-GROUND+40,ground:true}];
  decos=[]; stars=genStarsNoise(worldW); /* [5] simplex-noise star field (visual only) */
  if(arena){
    arena.platforms.forEach(function(pl){ platforms.push(pl); });
    lastGenKind='arena';
  } else {
    /* [2] WFC vs legacy: alternate by stage, tilted by the GEN stream;
       WFC output must pass reachability or we fall back to legacy. */
    var useWFC=((stage%2===0)||srand()<0.4);
    var wfcPlats=useWFC?tryWFCPlatforms(worldW):null;
    if(wfcPlats){
      wfcPlats.forEach(function(pl){ platforms.push(pl); });
      lastGenKind='wfc';
    } else {
      genLegacyLayered(worldW); /* v2.0: 3 staggered rows + connectors, not a single line */
      lastGenKind='legacy';
    }
    /* v2.0 full-connectivity pass: stair connectors create loops (low road /
       high road through the same x-band), then repairConnectivity bridges
       or prunes anything the single-jump BFS cannot reach, so the finished
       map is fully connected BEFORE portal / chest / NPC placement. */
    addStairConnectors(worldW);
    repairConnectivity();
  }
  for(var d=0;d<Math.floor(worldW/260);d++) decos.push({x:d*260+irnd(0,120),type:th.deco,s:rnd(0.8,1.3)});
  /* v2.0: the portal no longer always sits at the far-right ground end —
     on about half of normal stages it stands on a reachable mid/high
     platform (loop centre, upper route), with an on-screen guidance arrow
     + light beacon once it activates so it is never hard to find. */
  if(arena&&arena.portalX!==null){ portal={x:arena.portalX,y:GROUND-81,w:66,h:81,active:false,t:0}; }
  else {
    var _pp=choosePortalPlatform();
    portal={x:Math.round(_pp.x+_pp.w/2-33),y:_pp.y-81,w:66,h:81,active:false,t:0};
  }
  /* one random chest per stage on a floating platform (ground fallback);
     boss stages add a bonus gold chest near the end */
  chests=[];
  var chestPlats=platforms.filter(function(pl){return !pl.ground&&pl.w>=80});
  var cp=chestPlats.length?pick(chestPlats):null;
  chests.push({x:cp?(cp.x+cp.w/2-22):Math.round(worldW/2),y:cp?(cp.y-39):GROUND-39,w:45,h:39,kind:chestKind(),t:rnd(0,6),opened:false});
  if(bossDefForStage(stage)) chests.push({x:worldW-495,y:GROUND-39,w:45,h:39,kind:'gold',t:0,opened:false});
  enemies=[]; items=[]; shots=[]; eshots=[]; floats=[]; rings=[]; warns=[]; vrings=[]; pendingShots=[];
  /* breakable tombstones in graveyard / dragon-bone themes: 3 per stage,
     placed on the GEN stream so seeds reproduce them; smashing one heals 4% */
  tombs=[];
  if(th&&(th.deco==='tomb'||th.deco==='boneDeco')){ for(var _ti=0;_ti<3;_ti++){ tombs.push({x:Math.round(worldW*(0.22+0.26*_ti)+irnd(-160,160)),y:GROUND-40,w:30,h:40,tilt:irnd(-3,3),gone:false}); } }
  genNPCs(); /* v1.7: 0~2 NPCs on the GEN stream (never on boss stages / nightmare; not enemies) */
  genInteractives(arena); /* v2.0: transit + environment props on the GEN stream (2-4 real connectors per normal stage) */
  genPuzzle(arena);       /* v2.0: ~50% of normal stages carry ONE puzzle guarding a side reward (main path never locked) */
  genSceneFeatures(arena);/* v2.0: per-theme weather / sky / environment interaction zones */
  var n=gameMode==='nightmare'?0:Math.min(5+stage*2,26); /* nightmare: boss only, no adds */
  var strongCap=stage<6?1:(stage<11?2:3), strongN=0;
  for(var e=0;e<n;e++){
    var ex=rnd(630,worldW-480);
    var pk=pickKind();
    if(STRONG_KINDS.indexOf(pk)>=0){ if(strongN>=strongCap) pk=pick(['slime','skeleton','goblin','mush']); else strongN++; }
    spawnEnemy(pk,ex);
  }
  if(bossDefForStage(stage)){ var bd=bossDefForStage(stage); spawnEnemy('boss',(arena&&arena.bossX!==null)?arena.bossX:worldW-930); showBanner('⚠️ Boss「'+(bd?bd.name:'')+'" descends!'+(bd?bd.skills:'')+(bossRoundForStage(stage)>1?(' · Stage '+bossRoundForStage(stage)+' cycles, strength increased'):'')+(bd?('　「'+storyRowFor(bd.id).pre+'」'):'')); SFX.boss(); bossFlash=0.7; bossFlashCol='#3a0d1e'; }
  P.x=arena?arena.playerX:120; P.y=GROUND-90; P.vx=0; P.vy=0; camX=0;
  P.survivalUsed=false; P.phoenixUsed=false;
  if(state!=='menu'&&(hasSpecial('voidEye')||P.chestRadar)&&chests.length){ setTimeout(function(){ showBanner('👁️ '+(hasSpecial('voidEye')?'Void Eye':'Chest Radar')+'Sensing: this stage has '+chests.length+' chests ('+chests.map(function(c){return chestLabel(c.kind)}).join(' · ')+'）'); },2600); }
  if(puzzle&&state!=='menu'){ var _pzHint=PUZZLE_HINTS[puzzle.type]; if(_pzHint) setTimeout(function(){ if(state==='play') showBanner(_pzHint); },1250); }
  document.getElementById('themeText').textContent=themeName();
  if(_fix1){ _genGen=_savedGen; _genCalls=_savedCalls; }
  _genPhase=false;
  buildNavGrid(); /* [3] rebuild the A* grid for the new platform set */
  lastFingerprint=stageFingerprint();
  updateV2Debug();
}

/* ================= v2.0 : layered maps / full connectivity / puzzles /
   transit props / per-scene features / tsParticles FX layer =================
   Design rules (hard constraints):
   - The MAIN path is never locked by a puzzle or a prop: puzzles guard
     side rewards only, and every platform (incl. puzzle reward platforms,
     counted with their gate OPEN) must be reachable from spawn under the
     single-jump standard (rise <= 150, horizontal gap <= 225) — no
     double-jump or unlockable ability is ever required.
   - Everything below rolls on the GEN stream inside genStage, so a seed
     reproduces the exact same map, puzzle and props. Puzzle / prop state
     is per-stage only and never enters the save file. */

/* ---------- connectivity ---------- */
function connBFS(plats,extra){
  var nodes=[{x:-60,y:GROUND,w:worldW+120,h:78,ground:true}].concat(plats);
  if(extra) for(var ei=0;ei<extra.length;ei++) nodes.push(extra[ei]);
  var n=nodes.length, vis=new Array(n), i;
  for(i=0;i<n;i++) vis[i]=false;
  vis[0]=true; var queue=[0];
  function gapX(a,b){ return Math.max(0, Math.max(a.x,b.x)-Math.min(a.x+a.w,b.x+b.w)); }
  while(queue.length){
    var cur=nodes[queue.shift()];
    for(var j=0;j<n;j++){
      if(vis[j]) continue;
      var b=nodes[j];
      if(cur.y-b.y>150) continue; /* up-step beyond a single jump */
      if(gapX(cur,b)>225) continue;
      vis[j]=true; queue.push(j);
    }
  }
  return {vis:vis,nodes:nodes};
}
function bridgeTo(src,bp,rest){
  var sx=src?(src.x+src.w/2):(bp.x+bp.w/2), sy=src?src.y:GROUND;
  var tx=bp.x+bp.w/2, ty=bp.y;
  var rise=sy-ty;
  var gap=src?Math.max(0,Math.max(src.x,bp.x)-Math.min(src.x+src.w,bp.x+bp.w)):0;
  var steps=Math.max(1,Math.ceil(Math.max(rise/126,gap/165)));
  for(var s=1;s<steps;s++){
    var f=s/steps;
    var np={x:Math.round(sx+(tx-sx)*f-55),y:Math.round(sy+(ty-sy)*f),w:110,h:20,bridge:true};
    rest.push(np); platforms.push(np);
  }
}
function repairConnectivity(){
  var rest=platforms.slice(1);
  for(var pass=0;pass<3;pass++){
    var res=connBFS(rest,null), bad=[];
    for(var i=0;i<rest.length;i++) if(!res.vis[i+1]) bad.push(rest[i]);
    if(!bad.length) return;
    bad.forEach(function(bp){
      var best=null,bd=1e12;
      for(var j=0;j<rest.length;j++){
        if(rest[j]===bp||!res.vis[j+1]) continue;
        var dx=Math.max(0,Math.max(rest[j].x,bp.x)-Math.min(rest[j].x+rest[j].w,bp.x+bp.w));
        var dy=rest[j].y-bp.y, d=dx*dx+dy*dy;
        if(d<bd){ bd=d; best=rest[j]; }
      }
      bridgeTo(best,bp,rest);
    });
  }
  var res2=connBFS(rest,null), kept=[platforms[0]];
  for(var k=0;k<rest.length;k++) if(res2.vis[k+1]) kept.push(rest[k]);
  if(kept.length>=5) platforms=kept; /* prune only when a healthy map remains */
}
function validateConnectivity(){
  var res=connBFS(platforms.slice(1),gatePlats); /* gates counted OPEN (post-solve state) */
  var total=platforms.length-1, reached=0, i;
  for(i=0;i<total;i++) if(res.vis[i+1]) reached++;
  return {total:total,reached:reached,all:(total===0||reached===total)};
}
function choosePortalPlatform(){
  var cands=platforms.filter(function(pl){ return !pl.ground&&pl.w>=104; });
  var endPlat=null;
  cands.forEach(function(pl){ if(pl.x>=worldW-360) endPlat=pl; });
  if(!endPlat){ endPlat={x:worldW-300,y:GROUND-144,w:225,h:24}; platforms.push(endPlat); cands.push(endPlat); }
  if(stage>1&&srand()<0.52){
    var pool=cands.filter(function(pl){ return pl.x+pl.w/2>worldW*0.30; });
    if(pool.length){
      var tot=0,i;
      for(i=0;i<pool.length;i++) tot+=(pool[i].x+pool[i].w/2)/worldW+(GROUND-pool[i].y)/300+0.3;
      var r=srand()*tot;
      for(i=0;i<pool.length;i++){ r-=(pool[i].x+pool[i].w/2)/worldW+(GROUND-pool[i].y)/300+0.3; if(r<=0) return pool[i]; }
      return pool[pool.length-1];
    }
  }
  return endPlat;
}

/* ---------- layered legacy generator + stair connectors ---------- */
function genLegacyLayered(wW){
  var rows=[GROUND-126,GROUND-252,GROUND-378];
  var density=stage<3?0.8:(stage<8?0.92:1.0);
  rows.forEach(function(ry,ri){
    if(ri===2&&stage<3&&srand()<0.5) return; /* early stages: sometimes two rows */
    var x=ri===1?300:430, endX=wW-(ri===1?430:360);
    while(x<endX){
      if(srand()<0.16+0.74*density) x+=irnd(120,220); /* seeded gap: forces vertical play */
      else { var w=irnd(140,300); platforms.push({x:x,y:ry+irnd(-14,14),w:w,h:22}); x+=w+irnd(60,190); }
    }
  });
  platforms.push({x:wW-300,y:GROUND-144,w:225,h:24});
}
function addStairConnectors(wW){
  /* ladder-like chains between layers at seeded x-bands: these are what
     turns three parallel rows into loops (climb here, cross high, drop
     back there) instead of three independent straight lines. */
  var nC=1+(stage>=4?1:0)+(stage>=9?1:0)+(srand()<0.5?1:0);
  for(var i=0;i<nC;i++){
    var bx=Math.round(wW*(0.16+0.66*((i+0.5)/nC))+irnd(-170,170));
    if(bx<240) bx=240; if(bx>wW-320) bx=wW-320;
    platforms.push({x:bx,y:GROUND-126,w:104,h:20,bridge:true});
    platforms.push({x:bx+irnd(120,180)*(srand()<0.5?-1:1),y:GROUND-252,w:104,h:20,bridge:true});
    if(stage>=6&&srand()<0.6) platforms.push({x:bx+irnd(-60,60),y:GROUND-378,w:104,h:20,bridge:true});
  }
}

/* ---------- shared placement helpers ---------- */
function platCx(pl){ return pl.x+pl.w/2; }
function surfBelow(x,fromY,exclude){
  var bestY=-1e9, best=null;
  platforms.forEach(function(pl){
    if(pl.ground||pl===exclude) return;
    if(x>=pl.x-2&&x<=pl.x+pl.w+2&&pl.y<=fromY&&pl.y>bestY){ bestY=pl.y; best=pl; }
  });
  return best?{y:bestY,pl:best}:{y:GROUND,pl:null};
}

/* ---------- transit + environment props ---------- */
var movers=[],springs=[],vents=[],vines=[],tpads=[],zips=[],crackPlats=[],gatePlats=[],barrels=[],healWells=[],boostRings=[],blocks=[],plates=[];
var nearLever=null,nearStele=null,nearZip=null;
function mkMover(x1,y1,x2,y2){
  var len=Math.max(1,Math.hypot(x2-x1,y2-y1));
  return {x1:x1,y1:y1,x2:x2,y2:y2,x:x1,y:y1,w:100,h:16,t:srand(),dir:1,speed:rnd(58,92),len:len,_dx:0,_dy:0,isMover:true};
}
function tryPlaceTransit(kind,plats){
  var i,A,B;
  if(kind==='mover'){
    for(i=0;i<8&&plats.length;i++){
      A=pick(plats); B=null;
      for(var j=0;j<plats.length;j++){ var q=plats[j]; if(q===A) continue; var dx=Math.abs(platCx(q)-platCx(A)), dy=Math.abs(q.y-A.y); if((dx>=150&&dx<=430&&dy<=60)||(dy>=95&&dy<=265&&dx<=330)){ B=q; break; } }
      if(B) break;
    }
    if(!B){ var bx=irnd(600,Math.max(700,worldW-1100)); movers.push(mkMover(bx,GROUND-118,bx+irnd(260,380),GROUND-118)); return true; }
    var dirx=platCx(B)>platCx(A)?1:-1;
    movers.push(mkMover(dirx>0?A.x+A.w-46:A.x-54, A.y, dirx>0?B.x-54:B.x+B.w-46, B.y));
    return true;
  }
  if(kind==='spring'){
    var cands=plats.filter(function(pl){ return pl.y<=GROUND-225; });
    if(!cands.length) return false;
    var tp=pick(cands), sx=Math.round(platCx(tp)+irnd(-30,30));
    var sf=surfBelow(sx,GROUND,tp), gap=sf.y-tp.y;
    if(gap<110||gap>360) return false;
    var power=-Math.round(Math.sqrt(2*2250*(gap+52)));
    springs.push({x:sx-17,y:sf.y,w:34,h:12,power:clamp(power,-1560,-1040),cd:0});
    return true;
  }
  if(kind==='vent'){
    var cands2=plats.filter(function(pl){ return pl.y<=GROUND-215; });
    if(!cands2.length) return false;
    var tp2=pick(cands2), vx=Math.round(platCx(tp2)+irnd(-26,26));
    var sf2=surfBelow(vx,GROUND,tp2), gap2=sf2.y-tp2.y;
    if(gap2<130||gap2>370) return false;
    vents.push({x:vx-25,y:tp2.y+6,w:50,bot:sf2.y,t:rnd(0,6)});
    return true;
  }
  if(kind==='vine'){
    var cands3=plats.filter(function(pl){ return pl.y<=GROUND-195&&pl.w>=90; });
    if(!cands3.length) return false;
    var tp3=pick(cands3), vx2=(srand()<0.5)?tp3.x+8:tp3.x+tp3.w-24;
    var sf3=surfBelow(vx2+8,GROUND,tp3);
    if(sf3.y-tp3.y<110) return false;
    vines.push({x:vx2,y:tp3.y,w:18,bot:sf3.y});
    return true;
  }
  if(kind==='tpads'){
    if(tpads.length||plats.length<2) return false;
    var best=null,bd=0;
    for(i=0;i<plats.length;i++) for(var j2=i+1;j2<plats.length;j2++){ var d=Math.abs(platCx(plats[i])-platCx(plats[j2])); if(d>bd){ bd=d; best=[plats[i],plats[j2]]; } }
    if(!best||bd<1050) return false;
    var col=pick(['#ff9ec4','#7dd3fc','#ffd94a','#7be382']);
    tpads.push({x:Math.round(platCx(best[0])-22),y:best[0].y-10,w:44,h:10,col:col,cd:0,link:1});
    tpads.push({x:Math.round(platCx(best[1])-22),y:best[1].y-10,w:44,h:10,col:col,cd:0,link:0});
    return true;
  }
  if(kind==='zip'){
    var cands4=plats.filter(function(pl){ return pl.y<=GROUND-245; });
    if(!cands4.length) return false;
    var tp4=pick(cands4), dirz=srand()<0.5?-1:1;
    var x1=Math.round(dirz>0?tp4.x+tp4.w-24:tp4.x+24), x2=x1+dirz*irnd(380,680);
    if(x2<80||x2>worldW-80){ dirz*=-1; x2=x1+dirz*irnd(380,680); if(x2<80||x2>worldW-80) return false; }
    var sf4=surfBelow(x2,GROUND,null);
    if(sf4.y-tp4.y<110) return false;
    zips.push({x1:x1,y1:tp4.y,x2:x2,y2:sf4.y});
    return true;
  }
  return false;
}
function genInteractives(arena){
  movers=[];springs=[];vents=[];vines=[];tpads=[];zips=[];crackPlats=[];gatePlats=[];barrels=[];healWells=[];boostRings=[];blocks=[];plates=[];
  nearLever=null; nearStele=null; nearZip=null;
  if(arena) return; /* boss arenas stay pure combat space */
  var plats=platforms.filter(function(pl){ return !pl.ground; });
  /* transit props: 2-4 REAL connectors per stage, placed at layer joints */
  var want=3+irnd(0,1)+(stage>=7?1:0);
  var kinds=['mover','spring','tpads','zip','vine','vent'];
  for(var si=kinds.length-1;si>0;si--){ var sj=Math.floor(srand()*(si+1)), tmp=kinds[si]; kinds[si]=kinds[sj]; kinds[sj]=tmp; }
  var placed=0, ki=0;
  while(placed<want&&ki<kinds.length+3){ if(tryPlaceTransit(kinds[ki%kinds.length],plats)) placed++; ki++; }
  /* breakable floor: a one-shot shortcut slab with loot underneath */
  if(srand()<0.65){
    var cxp=irnd(Math.round(worldW*0.25),Math.round(worldW*0.8));
    crackPlats.push({x:cxp,y:GROUND-126,w:118,h:16,intact:true,crackT:0,isCrack:true});
    items.push({type:'coin',x:cxp+24,y:GROUND-26,vx:0,vy:0,t:0});
    items.push({type:'coin',x:cxp+58,y:GROUND-26,vx:0,vy:0,t:0});
    items.push({type:'hpotion',x:cxp+92,y:GROUND-26,vx:0,vy:0,t:0});
  }
  /* exploding barrels: near routes / enemy ground, chain-reactive */
  var nb=irnd(2,3), bi;
  for(bi=0;bi<nb;bi++){
    if(plats.length&&srand()<0.4){ var bp2=pick(plats); barrels.push({x:Math.round(platCx(bp2)-13),y:bp2.y-30,w:26,h:30,gone:false}); }
    else barrels.push({x:irnd(500,worldW-500),y:GROUND-30,w:26,h:30,gone:false});
  }
  /* heal well: a quiet refill point (kept scarce on purpose) */
  if(srand()<0.4) healWells.push({x:Math.round(rnd(worldW*0.3,worldW*0.75)),y:GROUND,t:0,_ft:0});
  /* boost rings along jump arcs */
  var nr2=irnd(1,2), ri2;
  for(ri2=0;ri2<nr2;ri2++){
    var rx=irnd(500,worldW-500), ry=GROUND-irnd(120,185);
    if(plats.length&&srand()<0.5){ var rp=pick(plats); rx=Math.round(platCx(rp)); ry=rp.y-irnd(58,92); }
    boostRings.push({x:rx,y:ry,r:25,cd:0,t:rnd(0,6)});
  }
  /* pushable block + pressure plate (opens a small reward) */
  if(srand()<0.45){
    var bx3=irnd(700,Math.max(760,worldW-900));
    blocks.push({x:bx3,y:GROUND-36,w:34,h:34,vx:0,vy:0,onGround:false,_slideV:0,_pushVel:0,_tilt:0,_dustAcc:0,_lastSfx:0});
    var px3=bx3+irnd(220,420)*(srand()<0.5?-1:1);
    px3=clamp(px3,300,worldW-360);
    plates.push({x:px3,y:GROUND,w:54,h:8,on:false,done:false});
  }
}

/* ---------- puzzles (4 kinds; side rewards only, never the main path) ---------- */
var puzzle=null;
var PUZZLE_HINTS={
  lever:'🧩 This realm hides an ancient mechanism — a lever somewhere is still awake. Pull it, and the sleeping bridge of light will awaken.',
  torches:'🧩 Three extinguished torches sleep within the Long Night of this realm — kindle them anew, and the light will guide the treasure to rise.',
  wall:'🧩 On one wall of this realm, cracks spread like a spider\'s web — something sealed away by those who came before lies behind it.',
  stele:'🧩 In this realm stands a Star Stele, carved upon it a riddle — understand it, then decide which star statue to awaken with a knock.'
};
var RIDDLES=[
  {t:'"When the long night first fell, it was the first to go dark; the lamps of all the realms burn on borrowed embers of its former flame."',ans:'sun',hint:'Think: at every dusk, what is the first thing in the sky to go dark?'},
  {t:'"It shines not of itself, yet kept the sun\'s night watch for a hundred years; its fullness is its faith, its waning its wound."',ans:'moon',hint:'It is born of borrowed light — but whose light has it borrowed?'},
  {t:'"Once they studded the vault of heaven; now all have fallen. Only the smallest still keeps watch beside the Star Core."',ans:'star',hint:'Which kind of light does the riddle keep returning to?'},
  {t:'「It heeds the moon\'s words more faithfully than the sea\'s; twice each day, it advances and withdraws true to its word.」',ans:'tide',hint:'Between the ebb and the flow, who is it that pulls it along?'},
  {t:'「It feeds upon itself, growing brighter the more it devours; and the brighter it grows, the nearer it comes to going out.」',ans:'flame',hint:'What manner of thing lives by burning itself?'},
  {t:'"Born in the land of utmost cold, it died beneath the first sun; it never knew fire, yet it could freeze a throne until it cracked."',ans:'frost',hint:'What is the quietest killer in the depths of winter?'}
];
var STATUE_DEFS={sun:{ch:'Sun',col:'#ffd94a'},moon:{ch:'Moon',col:'#c9d6ff'},star:{ch:'Star',col:'#b48cff'},tide:{ch:'Tide',col:'#3ec6d8'},flame:{ch:'Flame',col:'#ff8a5a'},frost:{ch:'Frost',col:'#aee9ff'}};
function spawnPuzzleChest(cx,topY){
  chests.push({x:Math.round(cx-22),y:topY-39,w:45,h:39,kind:'puzzle',t:0,opened:false});
  burst(cx,topY-20,'#c9a8ff',16,180);
}
function genPuzzle(arena){
  puzzle=null;
  if(arena||gameMode==='nightmare') return;
  if(srand()>=0.5) return; /* ~half of normal stages carry one puzzle */
  var type=pick(['lever','torches','wall','stele']), ok=false;
  if(type==='lever') ok=buildLeverPuzzle();
  else if(type==='torches') ok=buildTorchPuzzle();
  else if(type==='wall') ok=buildWallPuzzle();
  else ok=buildStelePuzzle();
  if(!ok&&type!=='torches') ok=buildTorchPuzzle(); /* least placement-sensitive fallback */
  if(!ok) puzzle=null;
}
function buildLeverPuzzle(){
  var plats=platforms.filter(function(pl){ return !pl.ground; });
  if(!plats.length) return false;
  /* The reward platform must sit in a genuine horizontal pocket BETWEEN
     rows (y midway between row 2 and row 3): scan candidate x positions
     and keep the first one the single-jump BFS cannot reach at all —
     random placement almost always lands within a jump of some row
     platform, which is why the scan replaced it. */
  var ry=GROUND-315, rw=130, found=null;
  for(var rx=300;rx<worldW-460&&!found;rx+=60){
    var R={x:rx,y:ry,w:rw,h:20,puzzlePlat:true};
    var test=connBFS(plats.concat([R]),null);
    if(test.vis[1+plats.length]) continue; /* reachable without a gate: not a pocket */
    /* anchor: nearest platform BELOW the pocket (row 1 / row 2 level) */
    var A=null,bd=1e12;
    plats.forEach(function(pl){
      if(pl.y<=ry) return;
      var dx=Math.max(0,Math.max(pl.x,rx)-Math.min(pl.x+pl.w,rx+rw)), dy=pl.y-ry, d=dx*dx+dy*dy;
      if(d<bd){ bd=d; A=pl; }
    });
    if(!A) continue;
    var G={x:Math.round((A.x+A.w/2+rx+rw/2)/2-52),y:Math.round((A.y+ry)/2),w:104,h:16,active:false,anim:0,isGate:true};
    var test2=connBFS(plats.concat([R]),[G]);
    if(!test2.vis[1+plats.length]) continue; /* the gate must complete the path */
    found={R:R,G:G};
  }
  if(!found) return false;
  platforms.push(found.R); gatePlats.push(found.G);
  var lvx=irnd(Math.round(worldW*0.2),Math.round(worldW*0.72));
  var lsf=surfBelow(lvx,GROUND,null);
  puzzle={type:'lever',lever:{x:lvx,y:lsf.y,w:24,h:36,on:false},gate:found.G,done:false};
  chests.push({x:Math.round(found.R.x+rw/2-22),y:ry-39,w:45,h:39,kind:'puzzle',t:rnd(0,6),opened:false});
  return true;
}
function toggleLever(){
  if(!puzzle||puzzle.type!=='lever'||puzzle.done) return;
  puzzle.lever.on=true; puzzle.done=true; puzzle.gate.active=true;
  showBanner('⚙️ The lever swings round with a roar — a bridge of light awakens on high!');
  burst(puzzle.gate.x+52,puzzle.gate.y,'#7dd3fc',18,180);
  try{ SFX.up(); }catch(e){}
}
function buildTorchPuzzle(){
  var list=[], fr=[0.18,0.5,0.82];
  for(var i=0;i<3;i++){
    var tx=Math.round(worldW*fr[i]+irnd(-170,170));
    var sf=surfBelow(tx,GROUND,null);
    list.push({x:tx,y:sf.y,w:20,h:44,lit:false});
  }
  var px2=Math.round(worldW*0.5), psf=surfBelow(px2,GROUND,null);
  puzzle={type:'torches',list:list,done:false,plinthX:px2,plinthY:psf.y};
  return true;
}
function lightTorch(t){
  if(t.lit) return; t.lit=true;
  burst(t.x+10,t.y-40,'#ff9a3c',12,150); burst(t.x+10,t.y-40,'#ffd24a',6,110);
  try{ SFX.pickupW(); }catch(e){}
  if(puzzle&&puzzle.type==='torches'&&!puzzle.done){
    var litN=puzzle.list.filter(function(q){ return q.lit; }).length;
    floatText(t.x+10,t.y-58,'🔥 '+litN+' / 3','#ffd24a');
    if(litN>=3){ puzzle.done=true; spawnPuzzleChest(puzzle.plinthX,puzzle.plinthY); showBanner('🔥 All Three Torches Aflame — the chest rises from the depths of the Long Night!'); }
  }
}
function buildWallPuzzle(){
  var wx3=irnd(Math.round(worldW*0.3),Math.round(worldW*0.68));
  puzzle={type:'wall',wall:{x:wx3,y:GROUND-96,w:56,h:96,hp:3,broken:false},done:false};
  return true;
}
function hitWall(w){
  if(w.broken) return;
  w.hp--;
  burst(w.x+28,w.y+40,'#9aa3b2',9,150); shake=Math.max(shake,2);
  try{ SFX.tombBreak(); }catch(e){}
  if(w.hp<=0){
    w.broken=true; if(puzzle&&puzzle.type==='wall') puzzle.done=true;
    burst(w.x+28,w.y+44,'#8d99ae',22,230); burst(w.x+28,w.y+44,'#5f6b7a',12,170);
    for(var i=0;i<6;i++) items.push({type:'coin',x:w.x+28+rnd(-16,16),y:w.y+30,vx:rnd(-90,90),vy:rnd(-260,-120),t:0});
    items.push({type:'hpotion',x:w.x+28,y:w.y+24,vx:rnd(-30,30),vy:-210,t:0});
    if(srand()<0.5) items.push({type:'star',x:w.x+28,y:w.y+24,vx:rnd(-30,30),vy:-230,t:0});
    showBanner('🧱 The cracked wall crashes down — the sealed treasure in the cavern sees the light of day once more!');
  }
}
function buildStelePuzzle(){
  var sx2=irnd(Math.round(worldW*0.32),Math.round(worldW*0.6));
  var riddle=pick(RIDDLES);
  var others=Object.keys(STATUE_DEFS).filter(function(k){ return k!==riddle.ans; });
  for(var i=others.length-1;i>0;i--){ var j=Math.floor(srand()*(i+1)), t2=others[i]; others[i]=others[j]; others[j]=t2; }
  var keys=[riddle.ans,others[0],others[1]];
  for(var i2=keys.length-1;i2>0;i2--){ var j2=Math.floor(srand()*(i2+1)), t3=keys[i2]; keys[i2]=keys[j2]; keys[j2]=t3; }
  var statues=keys.map(function(k,ix){ return {key:k,x:sx2+(ix-1)*118-15,y:GROUND,w:30,h:54}; });
  puzzle={type:'stele',riddle:riddle,stele:{x:sx2-17,y:GROUND-66,w:34,h:66},statues:statues,solved:false,hintCd:0,done:false};
  return true;
}
function hitStatue(st){
  if(!puzzle||puzzle.type!=='stele'||puzzle.solved) return;
  if(st.key===puzzle.riddle.ans){
    puzzle.solved=true; puzzle.done=true;
    burst(st.x+15,st.y-8,'#ffd94a',22,230); vring(st.x+15,st.y-8,'#ffd94a',130);
    spawnPuzzleChest(puzzle.stele.x+17,GROUND);
    showBanner('✦ The star idol wakes in answer — the answer is "'+STATUE_DEFS[st.key].ch+'」, the chest has appeared!');
    try{ SFX.up(); }catch(e){}
  } else {
    burst(st.x+15,st.y-8,'#b48cff',14,170);
    P.vx=(P.x+P.w/2<st.x+15?-1:1)*250; P.vy=-170; /* gentle pushback, no damage */
    floatText(st.x+15,st.y-24,'✦ Not this statue……','#c9b8ff');
    if(time>(puzzle.hintCd||0)){ puzzle.hintCd=time+4; showBanner('✦ Lumi says softly:'+puzzle.riddle.hint); }
  }
}
function readStele(){
  if(!puzzle||puzzle.type!=='stele') return;
  var names=puzzle.statues.map(function(s){ return '「'+STATUE_DEFS[s.key].ch+'" Statue'; }).join('、');
  storyDialogEx([
    {w:'lumi',t:'This star stele has stood for who knows how many years. The words upon its face still glow — a riddle, and also a key.'},
    {w:'npc:Star Stele',t:puzzle.riddle.t},
    {w:'lumi',t:'Before the stele stand three star statues:'+names+'. Strike the one you believe is right — a wrong guess costs nothing; the stardust will only nudge you gently. The inscription hides a clue. Think carefully.'}
  ],null);
}
function explodeBarrel(b){
  if(b.gone) return; b.gone=true;
  var cx=b.x+b.w/2, cy=b.y+b.h/2;
  burst(cx,cy,'#ff7a3c',20,260); burst(cx,cy,'#ffd24a',10,190); vring(cx,cy,'#ff7a3c',105);
  shake=Math.max(shake,5);
  aoeDamage(cx,cy,102,0.95,null,P.face);
  if(puzzle&&puzzle.type==='wall'&&!puzzle.wall.broken){
    var w2=puzzle.wall, dxw=(w2.x+w2.w/2)-cx, dyw=(w2.y+w2.h/2)-cy;
    if(dxw*dxw+dyw*dyw<130*130){ w2.hp=Math.min(w2.hp,1); hitWall(w2); } /* a barrel blast cracks it open in one go */
  }
  barrels.forEach(function(o){ if(o!==b&&!o.gone){ var dx2=(o.x+o.w/2)-cx, dy2=(o.y+o.h/2)-cy; if(dx2*dx2+dy2*dy2<95*95) setTimeout(function(){ explodeBarrel(o); },90); } });
  try{ SFX.heavySwing(); }catch(e){}
}
function breakCrack(cp){
  if(!cp.intact) return; cp.intact=false;
  burst(cp.x+cp.w/2,cp.y+8,'#9aa3b2',14,190);
  try{ SFX.tombBreak(); }catch(e){}
}
/* world-object hit registration for melee arcs and projectiles */
function worldHitMelee(hb){
  barrels.forEach(function(b){ if(!b.gone&&overlap(hb,b)) explodeBarrel(b); });
  if(puzzle){
    if(puzzle.type==='torches') puzzle.list.forEach(function(t){ if(!t.lit&&overlap(hb,{x:t.x-4,y:t.y-t.h-10,w:t.w+8,h:t.h+10})) lightTorch(t); });
    if(puzzle.type==='wall'&&!puzzle.wall.broken&&overlap(hb,puzzle.wall)) hitWall(puzzle.wall);
    if(puzzle.type==='stele') puzzle.statues.forEach(function(s){ if(overlap(hb,s)) hitStatue(s); });
    if(puzzle.type==='lever'&&!puzzle.lever.on&&overlap(hb,{x:puzzle.lever.x-6,y:puzzle.lever.y-puzzle.lever.h,w:puzzle.lever.w+12,h:puzzle.lever.h})) toggleLever();
  }
  crackPlats.forEach(function(cp){ if(cp.intact&&overlap(hb,cp)) breakCrack(cp); });
}
function shotHitsWorld(sh){
  var pt={x:sh.x-3,y:sh.y-3,w:6,h:6}, hit=false;
  barrels.forEach(function(b){ if(!hit&&!b.gone&&overlap(pt,b)){ explodeBarrel(b); hit=true; } });
  if(hit) return true;
  if(puzzle){
    if(puzzle.type==='torches') puzzle.list.forEach(function(t){ if(!t.lit&&overlap(pt,{x:t.x-4,y:t.y-t.h-10,w:t.w+8,h:t.h+10})){ lightTorch(t); hit=true; } });
    if(!hit&&puzzle.type==='wall'&&!puzzle.wall.broken&&overlap(pt,puzzle.wall)){ hitWall(puzzle.wall); hit=true; }
    if(!hit&&puzzle.type==='stele') puzzle.statues.forEach(function(s){ if(!hit&&overlap(pt,s)){ hitStatue(s); hit=true; } });
    if(!hit&&puzzle.type==='lever'&&!puzzle.lever.on&&overlap(pt,{x:puzzle.lever.x-6,y:puzzle.lever.y-puzzle.lever.h,w:puzzle.lever.w+12,h:puzzle.lever.h})){ toggleLever(); hit=true; }
  }
  if(!hit) crackPlats.forEach(function(cp){ if(!hit&&cp.intact&&overlap(pt,cp)){ breakCrack(cp); hit=true; } });
  return hit;
}
/* Regression driver (used via window.__v2Test.sampleRun): generates a
   full 20-stage run for one seed and reports the v2.0 invariants —
   full connectivity, paired teleports, mover endpoints anchored,
   puzzle consistency, portal placement, scene-table coverage. */
function sampleRunImpl(seed,nStages){
  var out={stages:0,connFail:[],puzzles:{},transit:{},portalHigh:0,portalTotal:0,errors:[],sceneCovered:0};
  for(var ci=0;ci<SCENE_FX.length;ci++) if(SCENE_FX[ci]&&SCENE_FX[ci].wx&&SCENE_FX[ci].sky) out.sceneCovered++;
  var savedStage=stage, savedMode=gameMode;
  try{
    setRunSeed(seed);
    for(var s=1;s<=(nStages||20);s++){
      stage=s; gameMode='normal';
      try{ genStage(); }catch(e){ out.errors.push(s+':gen:'+e.message); continue; }
      out.stages++;
      if(bossDefForStage(s)) continue;
      var v=validateConnectivity();
      if(!v.all) out.connFail.push(s+':'+v.reached+'/'+v.total);
      var tr=movers.length+springs.length+vents.length+vines.length+(tpads.length?1:0)+zips.length;
      out.transit[tr]=(out.transit[tr]||0)+1;
      if(tpads.length%2) out.errors.push(s+':tpads odd');
      movers.forEach(function(m){ [[m.x1,m.y1],[m.x2,m.y2]].forEach(function(pt){ var okE=Math.abs(pt[1]-GROUND)<4; if(!okE) for(var qi=0;qi<platforms.length;qi++){ var pl=platforms[qi]; if(!pl.ground&&Math.abs(pl.y-pt[1])<4&&pt[0]>pl.x-130&&pt[0]<pl.x+pl.w+30){ okE=true; break; } } if(!okE) out.errors.push(s+':mover endpoint '+Math.round(pt[0])+','+Math.round(pt[1])); }); });
      var pz=puzzle, key=pz?pz.type:'none';
      out.puzzles[key]=(out.puzzles[key]||0)+1;
      if(pz&&pz.type==='stele'&&pz.statues.map(function(x){ return x.key; }).indexOf(pz.riddle.ans)<0) out.errors.push(s+':stele answer missing');
      if(pz&&pz.type==='torches'&&pz.list.length!==3) out.errors.push(s+':torch count');
      if(pz&&pz.type==='lever'&&(!pz.gate||gatePlats.indexOf(pz.gate)<0)) out.errors.push(s+':lever gate missing');
      out.portalTotal++;
      if(portal&&portal.y+81<=GROUND-200) out.portalHigh++;
      var onPlat=false;
      platforms.forEach(function(pl){ if(!pl.ground&&Math.abs((portal.y+81)-pl.y)<3&&portal.x+33>pl.x&&portal.x+33<pl.x+pl.w) onPlat=true; });
      if(!onPlat) out.errors.push(s+':portal not on platform');
    }
  }catch(e){ out.errors.push('fatal:'+e.message); }
  stage=savedStage; gameMode=savedMode;
  return out;
}
function tryWorldInteract(){
  if(nearLever){ toggleLever(); return true; }
  if(nearStele){ readStele(); return true; }
  if(nearZip){ startZip(nearZip); return true; }
  return false;
}
function startZip(z){
  P._zip={z:z,t:0,dur:Math.max(0.3,Math.hypot(z.x2-z.x1,z.y2-z.y1)/540)};
  P.vy=0;
  try{ SFX.jump(); }catch(e){}
}

/* ---------- per-scene features : theme table ---------- */
/* idx = themeIdx() (0..19). wx = weather kind; sky = day/dusk/night;
   moon = fixed phase 0..1 (else date-derived); wind = horizontal wind
   band direction; cloud = cloud platforms; puddle = slow shallows;
   snow = snowfield footing; heat = lava-edge glow (visual only). */
var SCENE_FX=[
  {wx:'leaves',   sky:'day'},                              /* 0  翠绿森林 */
  {wx:'motes',    sky:'night'},                            /* 1  幽暗洞穴 */
  {wx:'embers',   sky:'night', heat:true},                 /* 2  熔岩炼狱 */
  {wx:'fog',      sky:'dusk',  moon:0.85},                  /* 3  暮光城堡 */
  {wx:'petals',   sky:'day'},                              /* 4  樱花竹林 */
  {wx:'sand',     sky:'day',   wind:1},                     /* 5  沙漠遗迹 */
  {wx:'snow',     sky:'day',   snow:true},                  /* 6  冰雪极地 */
  {wx:'fog',      sky:'night', puddle:true},                /* 7  沼泽毒雾 */
  {wx:'none',     sky:'day',   cloud:true, wind:1},         /* 8  天空浮岛 */
  {wx:'bubbles',  sky:'night', puddle:true},                /* 9  深海遗迹 */
  {wx:'leaves',   sky:'dusk'},                             /* 10 秋日枫林 */
  {wx:'fireflies',sky:'night', moon:0.5},                   /* 11 暗影墓园 */
  {wx:'stardust', sky:'night', moon:0.3},                   /* 12 星空水晶原 */
  {wx:'rain',     sky:'night', puddle:true},                /* 13 机械废都 */
  {wx:'leaves',   sky:'day'},                              /* 14 竹海幽谷 */
  {wx:'rain',     sky:'night', cloud:true, wind:-1},        /* 15 雷电高原 */
  {wx:'fog',      sky:'dusk',  puddle:true},                /* 16 黄昏港口 */
  {wx:'petals',   sky:'day'},                              /* 17 糖果幻境 */
  {wx:'stardustUp',sky:'night',moon:0.65},                  /* 18 虚空裂隙 */
  {wx:'sand',     sky:'dusk',  wind:-1}                     /* 19 龙骨荒原 */
];
function sceneFX(){ return SCENE_FX[themeIdx()]||SCENE_FX[0]; }
function sceneSky(){
  var f=sceneFX();
  var ph=(f.moon!=null)?f.moon:(((themeIdx()*3+new Date().getDate())%8)/8);
  return {kind:f.sky,moon:ph};
}
var cloudPlats=[],windZones=[],puddleZones=[],footprints=[],wxParts=[],wxAcc=0;
function genSceneFeatures(arena){
  wxParts=[]; wxAcc=0; footprints=[]; cloudPlats=[]; windZones=[]; puddleZones=[];
  if(arena) return; /* boss arenas: weather + sky still apply via sceneFX(), zones stay out of the fight */
  var f=sceneFX(), i;
  if(f.cloud){
    var nc=irnd(2,4);
    for(i=0;i<nc;i++) cloudPlats.push({x:irnd(500,Math.max(560,worldW-600)),y:pick([GROUND-126,GROUND-252,GROUND-378])+irnd(-16,10),w:112,h:16,sink:0,standT:0,state:'idle',t:rnd(0,6),respawnT:0,isCloud:true,homeY:0});
    cloudPlats.forEach(function(c){ c.homeY=c.y; });
  }
  if(f.wind){ var nw=irnd(1,2); for(i=0;i<nw;i++) windZones.push({x:irnd(400,Math.max(460,worldW-1300)),y:GROUND-345,w:irnd(480,780),h:165,dir:f.wind,t:rnd(0,6)}); }
  if(f.puddle){ var np2=irnd(2,3); for(i=0;i<np2;i++) puddleZones.push({x:irnd(420,Math.max(480,worldW-700)),y:GROUND,w:irnd(130,250)}); }
}
/* ---------- weather (environment layer; capped, fxMul-throttled) ---------- */
var WX_RATE={snow:26,rain:70,leaves:12,petals:12,embers:16,fog:1.6,motes:7,stardust:10,stardustUp:12,sand:60,bubbles:10,fireflies:5};
function spawnWx(type){
  var x=camX+rnd(-30,W+30), p={x:x,y:0,vx:0,vy:0,life:rnd(2,4.5),t:0,size:rnd(1.6,3.4),col:'#ffffff',sway:rnd(6,26),swayF:rnd(0.7,1.6),ph:rnd(0,6.28),shape:'dot'};
  if(type==='snow'){ p.y=rnd(-16,40); p.vy=rnd(26,55); p.col='rgba(255,255,255,0.85)'; }
  else if(type==='rain'){ p.y=rnd(-16,30); p.vy=rnd(600,760); p.vx=-64; p.life=rnd(0.7,1.1); p.col='rgba(174,233,255,0.5)'; p.shape='streak'; }
  else if(type==='leaves'){ p.y=rnd(-16,50); p.vy=rnd(28,58); p.vx=rnd(-24,6); p.col=pick(['#7ac74f','#a8d06a','#d96a2e','#e0aa3e']); p.shape='leaf'; p.size=rnd(2.6,4.6); }
  else if(type==='petals'){ p.y=rnd(-16,50); p.vy=rnd(24,50); p.vx=rnd(-20,8); p.col=pick(['#ffb7d5','#ff9ec4','#ffd7ea']); p.shape='leaf'; p.size=rnd(2.4,4.2); }
  else if(type==='embers'){ p.y=GROUND-rnd(0,120); p.vy=rnd(-92,-38); p.vx=rnd(-12,12); p.col=pick(['#ff7a3c','#ffb35a','#ff5a3c']); p.life=rnd(1.4,3); p.shape='glow'; }
  else if(type==='fog'){ p.y=rnd(180,430); p.vx=rnd(6,20)*(srand()<0.5?-1:1); p.vy=rnd(-3,3); p.life=rnd(6,10); p.col='rgba(220,228,255,0.055)'; p.shape='fog'; p.size=rnd(60,130); p.sway=4; }
  else if(type==='motes'){ p.y=rnd(60,430); p.vx=rnd(-9,9); p.vy=rnd(-7,7); p.col='rgba(200,220,255,0.5)'; p.life=rnd(3,6); }
  else if(type==='stardust'){ p.y=rnd(-16,60); p.vy=rnd(14,34); p.col='rgba(200,180,255,0.8)'; p.shape='glow'; }
  else if(type==='stardustUp'){ p.y=GROUND-rnd(0,80); p.vy=rnd(-44,-20); p.vx=rnd(-8,8); p.col='rgba(196,74,255,0.75)'; p.shape='glow'; p.life=rnd(2.4,4.4); }
  else if(type==='sand'){ p.x=camX+(sceneFX().wind===-1?-30:W+30); p.y=rnd(30,430); p.vx=(sceneFX().wind||1)*rnd(240,380); p.vy=rnd(36,88); p.life=rnd(1.6,3); p.col='rgba(224,170,62,0.55)'; p.shape='streak'; }
  else if(type==='bubbles'){ p.y=GROUND-rnd(0,60); p.vy=rnd(-58,-28); p.vx=rnd(-7,7); p.col='rgba(126,216,255,0.6)'; p.shape='bubble'; p.life=rnd(2.4,4.4); }
  else if(type==='fireflies'){ p.y=rnd(200,440); p.vx=rnd(-14,14); p.vy=rnd(-9,9); p.col='rgba(190,255,150,0.85)'; p.shape='glow'; p.life=rnd(3.4,6); }
  wxParts.push(p);
}
function updateWeather(dt){
  if(pfxOn()&&PFX.weatherId) return; /* v2.3: pixelfx weather layer owns this scene kind */
  var f=sceneFX(), rate=WX_RATE[f.wx]||0;
  if(rate>0){ wxAcc+=rate*fxMul()*dt; var guard=0; while(wxAcc>=1&&wxParts.length<190&&guard++<8){ wxAcc--; spawnWx(f.wx); } if(wxAcc>3) wxAcc=3; }
  for(var i=wxParts.length-1;i>=0;i--){
    var p=wxParts[i]; p.t+=dt;
    if(p.t>p.life||p.y>H+160||p.x<camX-260||p.x>camX+W+260){ wxParts.splice(i,1); continue; }
    p.x+=p.vx*dt+Math.sin(time*p.swayF+p.ph)*p.sway*dt;
    p.y+=p.vy*dt;
  }
}
function drawWeather(){
  if(!wxParts.length) return;
  for(var i=0;i<wxParts.length;i++){
    var p=wxParts[i];
    if(p.x<camX-160||p.x>camX+W+160) continue;
    var fade=Math.min(1,p.t*3,(p.life-p.t)*1.4);
    ctx.globalAlpha=Math.max(0,fade);
    ctx.fillStyle=p.col;
    if(p.shape==='streak'){ ctx.fillRect(p.x,p.y,p.vx>200?9:2,p.vx>200?2:8); }
    else if(p.shape==='leaf'){ ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(Math.sin(time*2.2+p.ph)*0.9); ctx.fillRect(-p.size,-p.size*0.55,p.size*2,p.size*1.1); ctx.restore(); }
    else if(p.shape==='fog'){ ctx.beginPath(); ctx.ellipse(p.x,p.y,p.size,p.size*0.3,0,0,Math.PI*2); ctx.fill(); }
    else if(p.shape==='bubble'){ ctx.strokeStyle=p.col; ctx.lineWidth=1.2; ctx.beginPath(); ctx.arc(p.x,p.y,p.size+1.4,0,Math.PI*2); ctx.stroke(); }
    else if(p.shape==='glow'){ ctx.beginPath(); ctx.arc(p.x,p.y,p.size,0,Math.PI*2); ctx.fill(); ctx.globalAlpha*=0.35; ctx.beginPath(); ctx.arc(p.x,p.y,p.size*2.3,0,Math.PI*2); ctx.fill(); }
    else ctx.fillRect(p.x-p.size/2,p.y-p.size/2,p.size,p.size);
  }
  ctx.globalAlpha=1;
}
function drawMoon(ph){
  var mx=W-138, my=66, mr=23, blood=(gameMode==='nightmare');
  ctx.fillStyle=blood?'rgba(224,72,62,0.20)':'rgba(240,244,255,0.16)';
  ctx.beginPath(); ctx.arc(mx,my,mr+9,0,Math.PI*2); ctx.fill();
  ctx.fillStyle=blood?'#e0483e':'#eef2ff';
  ctx.beginPath(); ctx.arc(mx,my,mr,0,Math.PI*2); ctx.fill();
  var off=(0.5-ph)*2*mr*1.7;
  if(Math.abs(off)<mr*1.9){ ctx.fillStyle=blood?'rgba(60,10,16,0.55)':'rgba(14,18,40,0.52)'; ctx.beginPath(); ctx.arc(mx+off,my,mr*0.94,0,Math.PI*2); ctx.fill(); }
  ctx.fillStyle=blood?'rgba(255,170,160,0.5)':'rgba(190,205,240,0.4)';
  ctx.fillRect(mx-12,my-8,5,5); ctx.fillRect(mx+4,my+6,4,4);
}
function drawSkyClouds(kind){
  ctx.fillStyle=(kind==='dusk')?'rgba(255,190,140,0.45)':'rgba(255,255,255,0.5)';
  for(var i=0;i<5;i++){
    var cx=((i*263+time*(6+i*1.7))%(W+260))-130, cy=34+((i*47)%70);
    ctx.beginPath(); ctx.ellipse(cx,cy,52,13,0,0,Math.PI*2); ctx.ellipse(cx+30,cy+3,36,10,0,0,Math.PI*2); ctx.fill();
  }
}

/* ---------- interactive props: per-frame update ---------- */
/* Pushable-block solids: would the block, moved to x=nx, intersect a real
   obstacle? The test rect is shrunk 3px top/bottom so the floor the block
   STANDS on (its top exactly equals the block's bottom) never counts as a
   wall, while any platform side / step face / puzzle wall / sibling block
   whose vertical span truly overlaps the block's body does. World bounds
   count as walls. */
function blockBlockedAt(b,nx){
  if(nx<0||nx>worldW-b.w) return true;
  var r={x:nx,y:b.y+3,w:b.w,h:b.h-6};
  for(var i=0;i<platforms.length;i++){ if(overlap(r,platforms[i])) return true; }
  for(var j=0;j<blocks.length;j++){ var o=blocks[j]; if(o!==b&&overlap(r,o)) return true; }
  if(puzzle&&puzzle.type==='wall'&&!puzzle.wall.broken&&overlap(r,puzzle.wall)) return true;
  return false;
}
/* Largest distance (<= dist, 1px steps) the block can actually travel in
   direction dir before an obstacle stops it. Push distances per frame are
   small (<= ~20px even out of a dash), so the scan stays cheap. */
function blockMoveAllowed(b,dir,dist){
  var moved=0;
  while(moved<dist){
    var cand=Math.min(dist,moved+1);
    if(blockBlockedAt(b,b.x+dir*cand)) break;
    moved=cand;
  }
  return moved;
}
function landSpecial(dt){
  P._standObj=null;
  if(P._zip) return;
  var prevBottom=P.y+P.h-P.vy*dt;
  function tryLand(o){
    if(P.vy<0) return false;
    if(P.x+P.w>o.x+2&&P.x<o.x+o.w-2&&prevBottom<=o.y+16&&P.y+P.h>=o.y){
      P.y=o.y-P.h; P.vy=0; P.onGround=true; P._standObj=o; return true;
    }
    return false;
  }
  var i;
  for(i=0;i<movers.length;i++) if(tryLand(movers[i])) return;
  for(i=0;i<gatePlats.length;i++){ var g=gatePlats[i]; if(g.active&&g.anim>0.45&&tryLand(g)) return; }
  for(i=0;i<cloudPlats.length;i++){ var c=cloudPlats[i]; if(c.state!=='gone'&&tryLand(c)) return; }
  for(i=0;i<crackPlats.length;i++){ if(crackPlats[i].intact&&tryLand(crackPlats[i])) return; }
}
function updateInteractives(dt){
  var pcx=P.x+P.w/2, pbot=P.y+P.h, i;
  /* movers advance; a rider standing on one is carried by its delta */
  movers.forEach(function(m){
    var ox=m.x, oy=m.y;
    m.t+=m.dir*dt*m.speed/m.len;
    if(m.t>1){ m.t=1; m.dir=-1; } if(m.t<0){ m.t=0; m.dir=1; }
    m.x=m.x1+(m.x2-m.x1)*m.t; m.y=m.y1+(m.y2-m.y1)*m.t;
    m._dx=m.x-ox; m._dy=m.y-oy;
    if(P._standObj===m){ P.x+=m._dx; P.y+=m._dy; }
  });
  gatePlats.forEach(function(g){ if(g.active&&g.anim<1) g.anim=Math.min(1,g.anim+dt*1.6); });
  /* cloud platforms: sink under weight, dissolve, respawn */
  cloudPlats.forEach(function(c){
    c.t+=dt;
    if(c.state==='gone'){ c.respawnT-=dt; if(c.respawnT<=0){ c.state='idle'; c.sink=0; c.standT=0; c.y=c.homeY; } return; }
    if(P._standObj===c){
      c.standT+=dt; c.sink=Math.min(26,c.sink+dt*11);
      if(c.standT>2.3){ c.state='gone'; c.respawnT=3; c.standT=0; c.sink=0; burst(c.x+c.w/2,c.y+6,'#ffffff',10,90); if(P._standObj===c) P._standObj=null; }
    } else { c.standT=Math.max(0,c.standT-dt*2); c.sink=Math.max(0,c.sink-dt*16); }
    if(c.state!=='gone') c.y=c.homeY+c.sink+Math.sin(c.t*1.3)*2;
  });
  landSpecial(dt);
  /* breakable floor: standing cracks it in ~0.5s */
  crackPlats.forEach(function(cp){
    if(!cp.intact) return;
    if(P._standObj===cp){ cp.crackT+=dt; if(srand()<0.35) parts.push({x:cp.x+rnd(6,cp.w-6),y:cp.y+2,vx:rnd(-24,24),vy:rnd(8,44),life:0.3,t:0,col:'#8d99ae',size:2}); if(cp.crackT>0.5) breakCrack(cp); }
    else cp.crackT=Math.max(0,cp.crackT-dt*2);
  });
  /* springs */
  springs.forEach(function(s){
    s.cd=Math.max(0,s.cd-dt);
    if(s.cd<=0&&P.onGround&&P.vy>=0&&pcx>s.x-4&&pcx<s.x+s.w+4&&Math.abs(pbot-s.y)<14){
      P.vy=s.power; P.jumps=1; P.onGround=false; s.cd=0.35;
      burst(s.x+s.w/2,s.y-4,'#7be382',9,130); beep(660,0.09,'square',0.04,320);
    }
  });
  /* wind vents: a rising column under high platforms */
  vents.forEach(function(v){
    v.t+=dt;
    if(pcx>v.x-3&&pcx<v.x+v.w+3&&pbot>v.y&&P.y<v.bot){
      P.vy=Math.max(P.vy-2400*dt,-320); P.onGround=false;
      if(srand()<0.55&&parts.length<440) parts.push({x:v.x+rnd(6,v.w-6),y:v.bot-rnd(0,26),vx:rnd(-9,9),vy:rnd(-190,-130),life:rnd(0.3,0.55),t:0,col:'rgba(190,240,255,0.8)',size:3});
    }
  });
  /* vines: hold jump to climb, release to slide down slowly */
  vines.forEach(function(v){
    if(pcx>v.x-8&&pcx<v.x+v.w+8&&pbot>v.y+6&&P.y<v.bot-4){
      if(keys[binds.jump]||touch.jump){ P.vy=-175; P.jumps=1; P.onGround=false; if(srand()<0.2) parts.push({x:v.x+rnd(0,v.w),y:P.y+rnd(6,40),vx:rnd(-16,16),vy:rnd(-10,26),life:0.35,t:0,col:'#57b368',size:3}); }
      else if(P.vy>55) P.vy=55;
    }
  });
  /* paired star-gates */
  tpads.forEach(function(pd){ pd.cd=Math.max(0,pd.cd-dt); });
  for(i=0;i<tpads.length;i++){
    var pd2=tpads[i];
    if(pd2.cd<=0&&Math.abs(pcx-(pd2.x+pd2.w/2))<30&&Math.abs(pbot-pd2.y-10)<18){
      var other=tpads[pd2.link];
      burst(pcx,pbot-16,pd2.col,14,170);
      P.x=other.x+other.w/2-P.w/2; P.y=other.y+10-P.h; P.vy=0;
      pd2.cd=1.3; other.cd=1.3;
      burst(other.x+other.w/2,other.y-8,other.col,14,170);
      try{ SFX.portal(); }catch(e){}
      break;
    }
  }
  /* zipline: E at the anchor, dash-like invulnerability while sliding */
  nearZip=null;
  if(P._zip){
    var zp=P._zip; zp.t+=dt/zp.dur;
    var zf=Math.min(1,zp.t), ze=zf*zf*(3-2*zf);
    P.x=zp.z.x1+(zp.z.x2-zp.z.x1)*ze-P.w/2;
    P.y=(zp.z.y1-44)+((zp.z.y2-44)-(zp.z.y1-44))*ze+6;
    P.vy=0; P.vx=0; P.onGround=false; P.invuln=Math.max(P.invuln,0.12);
    if(srand()<0.5&&parts.length<440) parts.push({x:pcx,y:P.y+4,vx:rnd(-16,16),vy:rnd(-6,20),life:0.25,t:0,col:'#bfe8ff',size:3});
    if(zf>=1){ P._zip=null; P.jumps=0; burst(P.x+P.w/2,P.y+10,'#7dd3fc',8,120); }
  } else {
    for(i=0;i<zips.length;i++){ var z=zips[i]; if(Math.abs(pcx-z.x1)<58&&Math.abs(pbot-z.y1)<34){ nearZip=z; break; } }
  }
  /* interact proximity (lever / stele) */
  nearLever=null; nearStele=null;
  if(puzzle&&puzzle.type==='lever'&&!puzzle.lever.on){
    var lv=puzzle.lever;
    if(Math.abs(pcx-(lv.x+12))<66&&Math.abs(pbot-lv.y)<44) nearLever=lv;
  }
  if(puzzle&&puzzle.type==='stele'&&!puzzle.solved){
    var stl=puzzle.stele;
    if(Math.abs(pcx-(stl.x+17))<74&&Math.abs(pbot-GROUND)<44) nearStele=stl;
  }
  /* heal wells: slow refill while standing by (2.5% max HP / s) */
  healWells.forEach(function(wl){
    wl.t+=dt; wl._ft-=dt;
    if(Math.abs(pcx-wl.x)<54&&P.onGround&&P.hp<P.maxHp){
      P.hp=Math.min(P.maxHp,P.hp+P.maxHp*0.025*dt);
      if(srand()<0.3&&parts.length<440) parts.push({x:wl.x+rnd(-18,18),y:GROUND-rnd(2,20),vx:rnd(-8,8),vy:rnd(-52,-26),life:0.5,t:0,col:'#7CFC9A',size:3});
      if(wl._ft<=0){ wl._ft=1.4; floatText(wl.x,GROUND-64,'✚ Healing','#7CFC9A'); }
    }
  });
  /* boost rings */
  P._ringT=Math.max(0,(P._ringT||0)-dt);
  boostRings.forEach(function(r){
    r.cd=Math.max(0,r.cd-dt); r.t+=dt;
    if(r.cd<=0){ var dxr=pcx-r.x, dyr=(P.y+P.h/2)-r.y; if(dxr*dxr+dyr*dyr<(r.r+17)*(r.r+17)){ P._ringT=2.2; r.cd=3; burst(r.x,r.y,'#ffd94a',12,170); beep(880,0.1,'square',0.04,240); floatText(r.x,r.y-34,'💫 Gale!','#ffd94a'); } }
  });
  /* environment footing: puddle drag / snow settle / ring boost combine */
  var f=sceneFX(), spdMul=(P._ringT>0?1.45:1);
  P._inPuddle=false;
  if(f.puddle&&P.onGround){ for(i=0;i<puddleZones.length;i++){ if(pcx>puddleZones[i].x&&pcx<puddleZones[i].x+puddleZones[i].w){ P._inPuddle=true; break; } } }
  if(P._inPuddle){ spdMul*=0.82; if(Math.abs(P.vx)>60&&srand()<0.3&&parts.length<440) parts.push({x:pcx+rnd(-9,9),y:GROUND-2,vx:rnd(-40,40),vy:rnd(-70,-24),life:0.3,t:0,col:'rgba(160,220,255,0.85)',size:2}); }
  P._snowT=Math.max(0,(P._snowT||0)-dt);
  if(f.snow){
    if(!P.onGround) P._airT=true;
    else if(P._airT){ P._airT=false; P._snowT=0.4; if(parts.length<440) for(i=0;i<4;i++) parts.push({x:pcx+rnd(-12,12),y:GROUND-2,vx:rnd(-60,60),vy:rnd(-52,-14),life:0.32,t:0,col:'#eaf6ff',size:3}); }
    if(P._snowT>0) spdMul*=0.78;
    if(P.onGround&&Math.abs(P.vx)>40){ P._fpT=(P._fpT||0)+dt; if(P._fpT>0.17){ P._fpT=0; footprints.push({x:pcx,y:GROUND,t:0}); if(footprints.length>42) footprints.shift(); } }
  }
  for(i=footprints.length-1;i>=0;i--){ footprints[i].t+=dt; if(footprints[i].t>2.5) footprints.splice(i,1); }
  P._spdMul=spdMul;
  /* horizontal wind bands: gentle airborne drift + arrow drift (kept mild) */
  windZones.forEach(function(wz){
    wz.t+=dt;
    if(!P.onGround&&pcx>wz.x&&pcx<wz.x+wz.w&&P.y+P.h>wz.y&&P.y<wz.y+wz.h){
      P.x=clamp(P.x+wz.dir*55*dt,0,worldW-P.w);
      if(srand()<0.4&&parts.length<440) parts.push({x:pcx-wz.dir*rnd(20,70),y:P.y+rnd(0,44),vx:wz.dir*rnd(120,220),vy:rnd(-8,8),life:0.3,t:0,col:'rgba(220,245,255,0.7)',size:2});
    }
  });
  /* pushable blocks: CONTINUOUS contact pushing (rewritten — the old code
     only started moving the block AFTER the player had already walked
     into it, then crawled it at a flat 140px/s while the player ran at
     375+, so the block visibly lagged behind / the player sank through
     it: "箱子没有跟着走"). Now the block is a real solid:
       - gravity via phys() as before (pushed off a ledge it falls, and a
         fast fall still squashes foes); it can only be pushed while it
         rests on the ground (onGround), never mid-fall;
       - each frame the player's penetration into the block is measured
         and the block is moved by EXACTLY that amount (obstacle-checked),
         so block displacement == player displacement, gap pinned to 0 —
         the two move glued together at the player's (slowed) push speed;
       - update() caps the player's speed at x0.55 while P._pushing is
         set, which is what gives the push its heavy feel;
       - if the way ahead is blocked (wall / platform side / another
         block / world edge), the block moves only as far as it can and
         the PLAYER is pushed back to its face — nobody passes through;
       - releasing the push leaves a 2-4px inertia slide (velocity capped
         at 120px/s, ground friction 8000px/s^2), then it stops dead;
       - feedback: grinding dust at the base, a slight lean + tremble
         while it moves, a throttled low scrape sound, a landing thud,
         and the player's own body leans into the push (P._pushAnim is
         consumed by drawPlayer's CHAR_ANIM pose pass). */
  P._pushing=0;
  var _pmv=moveInput();
  blocks.forEach(function(b){
    if(b._slideV==null) b._slideV=0;
    if(b._pushVel==null) b._pushVel=0;
    if(b._tilt==null) b._tilt=0;
    var _bWasG=b.onGround, _bPrevVy=b.vy;
    b.vx=0; /* horizontal motion is solver-driven below, never free drift */
    phys(b,dt);
    if(!_bWasG&&b.onGround&&_bPrevVy>520){ /* hard landing after a ledge fall */
      burst(b.x+b.w/2,b.y+b.h,'#c8ccd4',8,130);
      try{ SFX.pushLand(); }catch(e){}
    }
    if(!b.onGround) b._slideV=0;
    /* inertia slide: the last of the push bleeding off */
    if(b._slideV&&b.onGround){
      var _sDir=b._slideV>0?1:-1, _sWant=Math.abs(b._slideV)*dt;
      var _sMoved=blockMoveAllowed(b,_sDir,_sWant);
      b.x+=_sDir*_sMoved;
      b._tilt+=((_sDir*0.03)-b._tilt)*Math.min(1,dt*10);
      if(_sMoved<_sWant*0.9) b._slideV=0;
      else { b._slideV-=_sDir*8000*dt; if((_sDir>0&&b._slideV<=0)||(_sDir<0&&b._slideV>=0)) b._slideV=0; }
    }
    /* falling squash (unchanged behaviour) */
    if(b.vy>240){
      enemies.forEach(function(e){
        if(!e.gone&&overlap(b,e)){ damageEnemy(e,Math.max(1,Math.round(effAtk()*1.1)),false,1); b.vy=-180; burst(b.x+b.w/2,b.y+b.h,'#c8ccd4',10,150); }
      });
    }
    /* continuous contact push */
    var _pushed=false, _tiltTgt=0;
    if(!P.dead&&P.onGround&&b.onGround){
      var _dir=((P.x+P.w/2)<(b.x+b.w/2))?1:-1;
      var _pen=_dir>0?(P.x+P.w)-b.x:(b.x+b.w)-P.x;
      var _vOver=(P.y+P.h>b.y+7)&&(P.y<b.y+b.h-7);
      if(_vOver&&_pen>-2&&_pen<P.w+4&&_pmv===_dir){
        _pushed=true; P._pushing=_dir; b._slideV=0;
        if(_pen>0){
          var _moved=blockMoveAllowed(b,_dir,_pen);
          b.x+=_dir*_moved;
          if(_moved<_pen){ /* blocked ahead: the player stops at its face */
            P.x-=_dir*(_pen-_moved); P.vx=0; if(P.dashT>0) P.dashT=0;
          }
          b._pushVel=_dir*(dt>0?_moved/dt:0);
          if(_moved>0.15){
            _tiltTgt=_dir*0.055+Math.sin(time*46+b.x*0.4)*0.012; /* lean + grind tremble */
            b._dustAcc=(b._dustAcc||0)+_moved;
            while(b._dustAcc>8){
              b._dustAcc-=8;
              if(parts.length<440) parts.push({x:b.x+(_dir>0?rnd(0,7):b.w-rnd(0,7)),y:b.y+b.h-2,vx:-_dir*rnd(14,54),vy:rnd(-52,-10),life:rnd(0.22,0.4),t:0,col:'#a8a294',size:rnd(2,3.4)});
            }
            if(time-(b._lastSfx||0)>0.23){ b._lastSfx=time; try{ SFX.pushScrape(); }catch(e){} }
          }
        } else b._pushVel=0;
      }
    }
    if(!_pushed&&b._wasPush){ /* push just released: keep a whisper of momentum */
      if(b.onGround&&Math.abs(b._pushVel)>30) b._slideV=clamp(b._pushVel,-120,120);
      b._pushVel=0;
    }
    b._wasPush=_pushed;
    b._tilt+=(_tiltTgt-b._tilt)*Math.min(1,dt*(_pushed?14:9));
    /* leftover overlap (jumped into its side, fell onto it, landed beside
       it): resolve along the smallest penetration axis so the block is
       solid from every direction, not just while pushing. A block above
       the player shoves the player out sideways, never down. */
    if(!P.dead&&overlap(P,b)){
      var _pL=(P.x+P.w)-b.x, _pR=(b.x+b.w)-P.x, _pT=(P.y+P.h)-b.y, _pB=(b.y+b.h)-P.y;
      var _m=Math.min(_pL,_pR,_pT,_pB);
      if(_m===_pT&&P.vy>=-40){ P.y=b.y-P.h; if(P.vy>0) P.vy=0; P.onGround=true; }
      else if(_m===_pL){ P.x=b.x-P.w; if(P.vx>0) P.vx=0; }
      else if(_m===_pR){ P.x=b.x+b.w; if(P.vx<0) P.vx=0; }
      else if(P.x+P.w/2<b.x+b.w/2){ P.x=b.x-P.w; if(P.vx>0) P.vx=0; }
      else { P.x=b.x+b.w; if(P.vx<0) P.vx=0; }
    }
  });
  /* push-pose blend for drawPlayer (shoulders-in lean while hauling) */
  var _pTgt=P._pushing?1:0;
  P._pushAnim=((P._pushAnim||0)+(_pTgt-(P._pushAnim||0))*Math.min(1,dt*9));
  if(!_pTgt&&P._pushAnim<0.01) P._pushAnim=0;
  plates.forEach(function(pl){
    var on=false;
    blocks.forEach(function(b){ if(b.onGround&&Math.abs((b.y+b.h)-pl.y)<9&&b.x+b.w>pl.x&&b.x<pl.x+pl.w) on=true; });
    if(P.onGround&&Math.abs(pbot-pl.y)<9&&pcx>pl.x&&pcx<pl.x+pl.w) on=true;
    pl.on=on;
    if(on&&!pl.done&&!pl._hinted){ var _bOn=false; blocks.forEach(function(b){ if(b.onGround&&Math.abs((b.y+b.h)-pl.y)<9&&b.x+b.w>pl.x&&b.x<pl.x+pl.w) _bOn=true; }); if(!_bOn){ pl._hinted=true; floatText(pl.x+pl.w/2,pl.y-54,'Push a stone block onto the pressure plate — the hidden compartment opens','#ffd93d'); } }
    if(on&&blocks.some(function(b){ return b.onGround&&Math.abs((b.y+b.h)-pl.y)<9&&b.x+b.w>pl.x&&b.x<pl.x+pl.w; })&&!pl.done){
      pl.done=true;
      for(var ci=0;ci<5;ci++) items.push({type:'coin',x:pl.x+pl.w/2+rnd(-14,14),y:pl.y-16,vx:rnd(-80,80),vy:rnd(-250,-130),t:0});
      items.push({type:'hpotion',x:pl.x+pl.w/2,y:pl.y-16,vx:0,vy:-210,t:0});
      showBanner('⚙️ The pressure plate is held down — a hidden compartment opens!');
      try{ SFX.up(); }catch(e){}
    }
  });
  /* lit torches breathe embers */
  if(puzzle&&puzzle.type==='torches') puzzle.list.forEach(function(t){ if(t.lit&&srand()<0.24&&parts.length<440) parts.push({x:t.x+10+rnd(-3,3),y:t.y-42,vx:rnd(-9,9),vy:rnd(-64,-30),life:0.4,t:0,col:'#ffb35a',size:2}); });
  updateWeather(dt);
}
/* ---------- interactive props: drawing ---------- */
function drawPrompt(x,y,txt){
  ctx.font='bold 11px sans-serif'; ctx.textAlign='center';
  var pw=ctx.measureText(txt).width+12;
  ctx.fillStyle='rgba(10,14,30,0.85)'; ctx.fillRect(x-pw/2,y-9,pw,17);
  ctx.fillStyle='#7dd3fc'; ctx.fillText(txt,x,y+3);
}
function drawInteractives(){
  var th=THEMES[themeIdx()], i;
  function vis(x,w){ return x+w>camX-60&&x<camX+W+60; }
  /* footprints (snow scenes) */
  footprints.forEach(function(fp){ ctx.globalAlpha=0.35*(1-fp.t/2.5); ctx.fillStyle='#b8d4ea'; ctx.fillRect(fp.x-4,fp.y-3,8,3); ctx.globalAlpha=1; });
  /* puddles */
  puddleZones.forEach(function(pz){ if(!vis(pz.x,pz.w)) return; ctx.fillStyle='rgba(140,200,255,0.30)'; ctx.beginPath(); ctx.ellipse(pz.x+pz.w/2,GROUND+2,pz.w/2,5,0,0,Math.PI*2); ctx.fill(); ctx.fillStyle='rgba(255,255,255,0.25)'; ctx.fillRect(pz.x+10,GROUND,26,2); });
  /* wind bands */
  windZones.forEach(function(wz){ if(!vis(wz.x,wz.w)) return; ctx.globalAlpha=0.10+0.04*Math.sin(time*2+wz.t); ctx.fillStyle='#cfeeff'; ctx.fillRect(wz.x,wz.y,wz.w,wz.h); ctx.globalAlpha=0.5; ctx.font='bold 15px sans-serif'; ctx.textAlign='center'; for(var a=0;a<3;a++){ var ax=wz.x+((time*90*wz.dir+a*wz.w/3)%(wz.w+80)); if(wz.dir<0) ax=wz.x+wz.w-((time*90+a*wz.w/3)%(wz.w+80)); ctx.fillText(wz.dir>0?'≫':'≪',ax,wz.y+wz.h/2); } ctx.globalAlpha=1; });
  /* gate platforms (lever bridges) */
  gatePlats.forEach(function(g){
    if(!vis(g.x,g.w)) return;
    if(g.active){ ctx.globalAlpha=0.35+0.55*g.anim; ctx.fillStyle='#57c8ff'; ctx.fillRect(g.x,g.y,g.w,g.h); ctx.globalAlpha=0.9; ctx.fillStyle='#dff6ff'; ctx.fillRect(g.x,g.y,g.w,4); ctx.globalAlpha=1; }
    else { ctx.globalAlpha=0.22+0.08*Math.sin(time*2.4); ctx.strokeStyle='#57c8ff'; ctx.lineWidth=2; ctx.setLineDash([6,5]); ctx.strokeRect(g.x,g.y,g.w,g.h); ctx.setLineDash([]); ctx.globalAlpha=1; }
  });
  /* crack floors */
  crackPlats.forEach(function(cp){
    if(!cp.intact||!vis(cp.x,cp.w)) return;
    ctx.fillStyle='#6e6257'; ctx.fillRect(cp.x,cp.y,cp.w,cp.h);
    ctx.fillStyle='#8d8073'; ctx.fillRect(cp.x,cp.y,cp.w,5);
    ctx.strokeStyle='rgba(20,14,10,0.8)'; ctx.lineWidth=1.4; ctx.beginPath();
    var cr=cp.crackT*22;
    ctx.moveTo(cp.x+16,cp.y+2); ctx.lineTo(cp.x+30+cr,cp.y+11); ctx.moveTo(cp.x+cp.w-20,cp.y+3); ctx.lineTo(cp.x+cp.w-38-cr,cp.y+12); ctx.stroke();
  });
  /* cloud platforms */
  cloudPlats.forEach(function(c){
    if(c.state==='gone'||!vis(c.x,c.w)) return;
    ctx.globalAlpha=c.state==='idle'?0.92:0.75;
    ctx.fillStyle='#ffffff';
    ctx.beginPath(); ctx.ellipse(c.x+c.w/2,c.y+8,c.w/2,11,0,0,Math.PI*2); ctx.ellipse(c.x+22,c.y+4,22,9,0,0,Math.PI*2); ctx.ellipse(c.x+c.w-22,c.y+4,22,9,0,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='rgba(160,200,240,0.5)'; ctx.fillRect(c.x+8,c.y+13,c.w-16,3);
    ctx.globalAlpha=1;
  });
  /* movers */
  movers.forEach(function(m){
    if(!vis(m.x,m.w)) return;
    ctx.strokeStyle='rgba(200,215,255,0.35)'; ctx.lineWidth=2; ctx.setLineDash([4,6]);
    ctx.beginPath(); ctx.moveTo(m.x1+m.w/2,m.y1+m.h/2); ctx.lineTo(m.x2+m.w/2,m.y2+m.h/2); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle='#4a5468'; ctx.fillRect(m.x,m.y,m.w,m.h+5);
    ctx.fillStyle='#ffd94a'; ctx.fillRect(m.x,m.y,m.w,5);
    ctx.fillStyle='rgba(0,0,0,0.3)'; ctx.fillRect(m.x+6,m.y+m.h,10,4); ctx.fillRect(m.x+m.w-16,m.y+m.h,10,4);
  });
  /* springs & vents */
  springs.forEach(function(s){
    if(!vis(s.x,s.w)) return;
    ctx.fillStyle='#3f9e4d'; ctx.fillRect(s.x,s.y-5,s.w,5);
    ctx.fillStyle='#7be382'; ctx.fillRect(s.x+3,s.y-9,s.w-6,4);
    ctx.fillStyle='#2c7a38'; ctx.fillRect(s.x+6,s.y-12,s.w-12,3);
    ctx.font='bold 10px sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#b6ff7a'; ctx.fillText('⬆ Bounce Spring',s.x+s.w/2,s.y-16);
  });
  vents.forEach(function(v){
    if(!vis(v.x,v.w)) return;
    ctx.fillStyle='rgba(160,230,255,0.13)';
    for(var s2=0;s2<3;s2++){ var ph=((time*0.7+v.t+s2*0.33)%1); ctx.globalAlpha=0.10*(1-ph); ctx.fillRect(v.x+4,v.bot-(v.bot-v.y)*ph,v.w-8,10); }
    ctx.globalAlpha=1;
    ctx.fillStyle='#54687a'; ctx.fillRect(v.x,v.bot-8,v.w,8);
    ctx.fillStyle='#2c3a48'; for(var g2=0;g2<4;g2++) ctx.fillRect(v.x+5+g2*11,v.bot-6,6,3);
  });
  /* vines */
  vines.forEach(function(v){
    if(!vis(v.x,v.w)) return;
    ctx.strokeStyle='#3f7d3a'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(v.x+v.w/2,v.y); ctx.lineTo(v.x+v.w/2,v.bot); ctx.stroke();
    ctx.fillStyle='#57b368';
    for(var ly=v.y+12;ly<v.bot-6;ly+=24){ ctx.fillRect(v.x+v.w/2-8,ly,7,4); ctx.fillRect(v.x+v.w/2+2,ly+9,7,4); }
    ctx.font='bold 10px sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#b6ff7a'; ctx.fillText(IS_TOUCH?'Vine · Hold ⬆ to climb':'Vines · Hold Jump to climb',v.x+v.w/2,v.y-8);
    if(Math.abs((P.x+P.w/2)-(v.x+v.w/2))<44&&(P.y+P.h)>v.y+10&&P.y<v.bot-6) drawPrompt(v.x+v.w/2,P.y-26,IS_TOUCH?'Hold ⬆ to climb the vine':'Hold Jump to climb the vine');
  });
  /* star-gate pads */
  tpads.forEach(function(pd){
    if(!vis(pd.x,pd.w)) return;
    var pu=0.6+0.4*Math.sin(time*4+pd.x);
    ctx.globalAlpha=0.35*pu; ctx.fillStyle=pd.col; ctx.fillRect(pd.x-4,pd.y-3,pd.w+8,pd.h+7);
    ctx.globalAlpha=1; ctx.fillStyle=pd.col; ctx.fillRect(pd.x,pd.y,pd.w,pd.h);
    ctx.fillStyle='#ffffff'; ctx.fillRect(pd.x+pd.w/2-3,pd.y+2,6,6);
    ctx.font='bold 10px sans-serif'; ctx.textAlign='center'; ctx.fillStyle=pd.col; ctx.fillText('✦ Star Gate',pd.x+pd.w/2,pd.y-7);
  });
  /* ziplines */
  zips.forEach(function(z){
    if(!vis(Math.min(z.x1,z.x2),Math.abs(z.x2-z.x1))) return;
    ctx.strokeStyle='rgba(230,240,255,0.75)'; ctx.lineWidth=2;
    ctx.beginPath(); ctx.moveTo(z.x1,z.y1-44); ctx.lineTo(z.x2,z.y2-44); ctx.stroke();
    ctx.fillStyle='#8a97a8'; ctx.fillRect(z.x1-5,z.y1-52,10,10);
    ctx.fillStyle='#ffd94a'; ctx.fillRect(z.x1-2,z.y1-49,4,4);
    if(nearZip===z&&!_bubbleQ) drawPrompt(z.x1,z.y1-66,IS_TOUCH?'🪂 Tap Interact to ride the zipline':'🪂 Press E to ride the zipline');
  });
  /* barrels */
  barrels.forEach(function(b){
    if(b.gone||!vis(b.x,b.w)) return;
    ctx.fillStyle='#8a5a28'; ctx.fillRect(b.x,b.y+3,b.w,b.h-3);
    ctx.fillStyle='#a8743c'; ctx.fillRect(b.x,b.y,b.w,6);
    ctx.fillStyle='#5e3c16'; ctx.fillRect(b.x,b.y+11,b.w,3); ctx.fillRect(b.x,b.y+b.h-8,b.w,3);
    ctx.fillStyle='#ff5a3c'; ctx.font='bold 11px sans-serif'; ctx.textAlign='center'; ctx.fillText('💥',b.x+b.w/2,b.y+22);
  });
  /* heal wells */
  healWells.forEach(function(wl){
    if(!vis(wl.x-30,60)) return;
    ctx.fillStyle='#4a5468'; ctx.fillRect(wl.x-24,GROUND-12,48,12);
    ctx.fillStyle='#3ec6d8'; ctx.fillRect(wl.x-19,GROUND-11,38,5);
    ctx.fillStyle='rgba(126,252,154,'+(0.4+0.2*Math.sin(time*3+wl.x))+')'; ctx.fillRect(wl.x-2,GROUND-24,4,10);
    ctx.font='bold 10px sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#7CFC9A'; ctx.fillText('✚ Star Spring',wl.x,GROUND-30);
  });
  /* boost rings */
  boostRings.forEach(function(r){
    if(!vis(r.x-r.r,r.r*2)) return;
    ctx.save(); ctx.translate(r.x,r.y); ctx.rotate(time*1.4+r.t);
    ctx.strokeStyle=r.cd>0?'rgba(255,217,74,0.3)':'#ffd94a'; ctx.lineWidth=4;
    ctx.setLineDash([10,7]); ctx.beginPath(); ctx.arc(0,0,r.r,0,Math.PI*2); ctx.stroke(); ctx.setLineDash([]);
    ctx.restore();
    ctx.fillStyle='#fff3b0'; ctx.font='bold 11px sans-serif'; ctx.textAlign='center'; ctx.fillText('💫',r.x,r.y+4);
  });
  /* blocks & plates (block leans/trembles around its base while pushed) */
  blocks.forEach(function(b){
    if(!vis(b.x,b.w)) return;
    ctx.save(); ctx.translate(b.x+b.w/2,b.y+b.h); ctx.rotate(b._tilt||0); ctx.translate(-b.w/2,-b.h);
    ctx.fillStyle='#6b7686'; ctx.fillRect(0,0,b.w,b.h);
    ctx.fillStyle='#8d99ae'; ctx.fillRect(3,3,b.w-6,7);
    ctx.strokeStyle='rgba(20,24,34,0.7)'; ctx.lineWidth=1.4; ctx.beginPath(); ctx.moveTo(6,b.h-8); ctx.lineTo(b.w-9,9); ctx.stroke();
    ctx.restore();
  });
  plates.forEach(function(pl){
    if(!vis(pl.x,pl.w)) return;
    ctx.fillStyle=pl.on?'#ffd94a':'#7a6a3a'; ctx.fillRect(pl.x,pl.y-(pl.on?3:6),pl.w,pl.on?3:6);
    ctx.font='bold 10px sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#ffe9a8'; ctx.fillText(pl.done?'⚙️ Pressure Plate (activated)':'⚙️ Mechanism Pad · Push a stone block onto it',pl.x+pl.w/2,pl.y-12);
  });
  /* puzzle objects */
  if(puzzle){
    if(puzzle.type==='lever'){
      var lv=puzzle.lever;
      if(vis(lv.x,lv.w)){
        ctx.fillStyle='#4a5468'; ctx.fillRect(lv.x-4,lv.y-8,lv.w+8,8);
        ctx.strokeStyle=lv.on?'#7be382':'#ffd94a'; ctx.lineWidth=5; ctx.beginPath();
        ctx.moveTo(lv.x+12,lv.y-6); ctx.lineTo(lv.x+12+(lv.on?13:-13),lv.y-32); ctx.stroke();
        ctx.fillStyle=lv.on?'#7be382':'#ffd94a'; ctx.beginPath(); ctx.arc(lv.x+12+(lv.on?13:-13),lv.y-32,6,0,Math.PI*2); ctx.fill();
        if(nearLever&&!_bubbleQ) drawPrompt(lv.x+12,lv.y-52,IS_TOUCH?'⚙️ Tap Interact to pull the lever':'⚙️ Press E to pull the mechanism');
      }
    } else if(puzzle.type==='torches'){
      puzzle.list.forEach(function(t){
        if(!vis(t.x,t.w)) return;
        ctx.fillStyle='#5e4630'; ctx.fillRect(t.x+7,t.y-26,6,26);
        ctx.fillStyle='#3a2c1c'; ctx.fillRect(t.x+2,t.y-32,16,8);
        if(t.lit){
          var fl=1+0.16*Math.sin(time*11+t.x);
          ctx.fillStyle='#ff7a3c'; ctx.beginPath(); ctx.arc(t.x+10,t.y-38,8*fl,0,Math.PI*2); ctx.fill();
          ctx.fillStyle='#ffd24a'; ctx.beginPath(); ctx.arc(t.x+10,t.y-37,4.4*fl,0,Math.PI*2); ctx.fill();
          ctx.fillStyle='rgba(255,150,60,0.16)'; ctx.beginPath(); ctx.arc(t.x+10,t.y-38,17,0,Math.PI*2); ctx.fill();
        } else { ctx.fillStyle='#23202c'; ctx.beginPath(); ctx.arc(t.x+10,t.y-37,5,0,Math.PI*2); ctx.fill(); ctx.font='bold 10px sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#9aa3b2'; ctx.fillText('Extinguished Torch',t.x+10,t.y-50); }
      });
    } else if(puzzle.type==='wall'){
      var wl2=puzzle.wall;
      if(!wl2.broken&&vis(wl2.x,wl2.w)){
        ctx.fillStyle='#6e6257'; ctx.fillRect(wl2.x,wl2.y,wl2.w,wl2.h);
        ctx.fillStyle='#7d7268'; ctx.fillRect(wl2.x,wl2.y,wl2.w,10); ctx.fillRect(wl2.x,wl2.y+34,wl2.w,7); ctx.fillRect(wl2.x,wl2.y+66,wl2.w,7);
        ctx.strokeStyle='rgba(16,12,10,0.85)'; ctx.lineWidth=1.6; ctx.beginPath();
        ctx.moveTo(wl2.x+8,wl2.y+4); ctx.lineTo(wl2.x+22,wl2.y+30); ctx.lineTo(wl2.x+14,wl2.y+52); ctx.lineTo(wl2.x+26,wl2.y+84);
        if(wl2.hp<3){ ctx.moveTo(wl2.x+44,wl2.y+8); ctx.lineTo(wl2.x+34,wl2.y+38); ctx.lineTo(wl2.x+46,wl2.y+70); }
        if(wl2.hp<2){ ctx.moveTo(wl2.x+4,wl2.y+60); ctx.lineTo(wl2.x+24,wl2.y+76); ctx.lineTo(wl2.x+52,wl2.y+88); }
        ctx.stroke();
        ctx.font='bold 10px sans-serif'; ctx.textAlign='center'; ctx.fillStyle='#d8cfc0'; ctx.fillText('🕸️ Cracked Wall',wl2.x+wl2.w/2,wl2.y-7);
      } else if(wl2.broken&&vis(wl2.x,wl2.w)){
        ctx.fillStyle='#0c0a12'; ctx.fillRect(wl2.x+3,wl2.y+16,wl2.w-6,wl2.h-16);
        ctx.fillStyle='#4c443a'; ctx.fillRect(wl2.x-3,wl2.y+wl2.h-9,20,9); ctx.fillRect(wl2.x+wl2.w-14,wl2.y+wl2.h-7,18,7);
      }
    } else if(puzzle.type==='stele'){
      var stl2=puzzle.stele;
      if(vis(stl2.x,stl2.w)){
        ctx.fillStyle='#3c4660'; ctx.fillRect(stl2.x,stl2.y,stl2.w,stl2.h);
        ctx.fillStyle='#57648a'; ctx.fillRect(stl2.x+3,stl2.y+3,stl2.w-6,stl2.h-6);
        ctx.fillStyle='#ffe97a'; ctx.font='bold 15px sans-serif'; ctx.textAlign='center'; ctx.fillText('✦',stl2.x+17,stl2.y+24);
        ctx.fillStyle='#c9d6ff'; ctx.font='bold 9px sans-serif'; ctx.fillText('Star Stele',stl2.x+17,stl2.y+42);
        if(nearStele&&!_bubbleQ) drawPrompt(stl2.x+17,stl2.y-14,IS_TOUCH?'📜 Tap Interact to read the stele':'📜 Press E to read the stele');
      }
      puzzle.statues.forEach(function(s){
        if(!vis(s.x,s.w)) return;
        var sd=STATUE_DEFS[s.key];
        ctx.fillStyle='#4c5468'; ctx.fillRect(s.x+3,GROUND-30,24,30);
        ctx.fillStyle='#626d84'; ctx.fillRect(s.x+8,GROUND-44,14,16);
        ctx.fillStyle=sd.col; ctx.beginPath(); ctx.arc(s.x+15,GROUND-52,8,0,Math.PI*2); ctx.fill();
        ctx.fillStyle='#10131f'; ctx.font='bold 11px sans-serif'; ctx.textAlign='center'; ctx.fillText(sd.ch,s.x+15,GROUND-48);
        ctx.fillStyle=sd.col; ctx.font='bold 10px sans-serif'; ctx.fillText(sd.ch+'Statue',s.x+15,GROUND-64);
      });
    }
  }
}

/* ---------- tsParticles FX layer (v2.0) ----------
   The local tsParticles slim bundle (MIT, embedded above) drives a
   second, engine-grade particle layer on a transparent canvas stacked
   over the game canvas. It owns MOTION + SHAPE only (star / square /
   circle shapes, gravity per element, twinkle, fade-out): spawn points
   come from the existing per-weapon WFX profiles, counts still scale
   with fxMul(), and a hard cap (650) plus fpsLimit 60 protect phones.
   If the engine fails to load, TSFX.ok stays false and the hand-rolled
   particle system simply carries on alone — nothing else changes. */
var TSFX={cont:null,ok:false,tried:false};
var TS_SHAPE={sq:'square',orb:'circle',shard:'star',spark:'star',petal:'circle'};
var TS_GRAV={fire:-46,poison:26,ice:34,bone:44,wind:-8,star:-16,light:-22,void:-30,shadow:-12,blood:38,thunder:-6,none:30};
function tsfxInit(){
  if(TSFX.tried) return; TSFX.tried=true;
  try{
    var el=document.getElementById('fxLayer');
    if(!window.tsParticles||!el) return;
    tsParticles.load({element:el,options:{
      fpsLimit:60, detectRetina:true, background:{color:{value:'transparent'}}, fullScreen:{enable:false},
      interactivity:{events:{onHover:{enable:false},onClick:{enable:false}}},
      particles:{number:{value:0},color:{value:'#ffffff'},shape:{type:'circle'},opacity:{value:1},size:{value:3},move:{enable:false},life:{duration:{value:0}}}
    }}).then(function(c){ if(c){ TSFX.cont=c; TSFX.ok=true; } }).catch(function(){ TSFX.ok=false; });
  }catch(e){ TSFX.ok=false; }
}
function tsSpawn(wx,wy,prof,n,opt){
  if(!TSFX.ok||!TSFX.cont||!prof) return;
  opt=opt||{};
  n=Math.max(1,Math.round(n*fxMul()));
  var cnt=TSFX.cont.particles.count;
  if(cnt>650) return; if(n>650-cnt) n=650-cnt;
  var cw=cv.clientWidth||960, ch=cv.clientHeight||540;
  var sx=(wx-camX)*(cw/960), sy=wy*(ch/540);
  var shape=opt.shape||TS_SHAPE[prof.shape]||'circle';
  var grav=(opt.gravity!=null)?opt.gravity:(TS_GRAV[prof.el]!=null?TS_GRAV[prof.el]:24);
  var spd=opt.spd||160;
  try{
    for(var i=0;i<n;i++){
      TSFX.cont.particles.addParticle({x:sx+rnd(-6,6),y:sy+rnd(-6,6)},{
        color:{value:(i%5===4?'#ffffff':(i%2?prof.col2:prof.col))},
        shape:{type:shape,options:{star:{sides:prof.shape==='shard'?4:5}}},
        size:{value:{min:opt.smin||2,max:opt.smax||5}},
        opacity:{value:{min:0.35,max:0.95},animation:{enable:true,speed:1.6,startValue:'max',destroy:'min'}},
        move:{enable:true,speed:{min:spd*0.35,max:spd},direction:'none',random:true,straight:false,outModes:{default:'destroy'},gravity:{enable:true,acceleration:grav,maxSpeed:spd*1.5}},
        life:{duration:{value:{min:(opt.life||0.55)*0.65,max:opt.life||0.55},sync:false}},
        rotate:{value:{min:0,max:360},animation:{enable:true,speed:120,direction:'random'}},
        twinkle:{particles:{enable:(prof.el==='star'||prof.el==='light'),frequency:0.6,opacity:1}}
      });
    }
  }catch(e){ TSFX.ok=false; }
}
tsfxInit();
/* Strong kinds are capped per stage in genStage so screens never stack tanks/casters. */
var STRONG_KINDS=['golem','knight','witch','thundermage','skelmage','mech','dragonwarrior','magmagolem','shadowgolem','vampire','crab','treant','gargoyle','voidwalker','bonegolem'];
function pickKind(){
  // Gradual unlock keeps early stages fair; weights keep tanks/ranged rare.
  // 57 regular kinds total (47 previous + 10 new in v6); the boss category is separate.
  var pool=[['slime',30],['mush',16],['bat',16]];
  if(stage>=2){ pool.push(['skeleton',13],['goblin',11],['brute',7],['iceslime',9],['boar',9]); }
  if(stage>=3){ pool.push(['spider',10],['archer',8],['fireslime',8],['snowwolf',8],['wasp',7]); }
  if(stage>=4){ pool.push(['ghost',8],['imp',7],['treant',5],['toad',8],['scorpion',7]); }
  if(stage>=5){ pool.push(['eleslime',7],['mummy',7],['maneater',4]); }
  if(stage>=6){ pool.push(['witch',5],['golem',4],['crab',5],['yeti',6],['lavadog',6]); }
  if(stage>=7){ pool.push(['assassin',5],['skelarcher',6],['gobbomber',6]); }
  if(stage>=8){ pool.push(['knight',5],['thundermage',4],['gargoyle',5],['icefairy',5]); }
  if(stage>=9){ pool.push(['skelmage',4],['gobshaman',4],['crystalscorp',5]); }
  if(stage>=10){ pool.push(['vampire',4],['mech',4]); }
  if(stage>=11){ pool.push(['werewolf',5],['thunderelem',4],['sakura',5]); }
  if(stage>=12){ pool.push(['shadowgolem',3],['starfairy',4]); }
  if(stage>=13){ pool.push(['voidwalker',3],['dragonwarrior',3]); }
  if(stage>=14){ pool.push(['magmagolem',3],['butterfly',4]); }
  if(stage>=2) pool.push(['rat',8]);
  if(stage>=3) pool.push(['cinderbat',7]);
  if(stage>=4) pool.push(['frostspider',7]);
  if(stage>=5) pool.push(['emberfox',6]);
  if(stage>=6) pool.push(['sandworm',6]);
  if(stage>=7) pool.push(['tidepriest',5]);
  if(stage>=8) pool.push(['stormhawk',5]);
  if(stage>=9) pool.push(['mirrorwraith',4]);
  if(stage>=10) pool.push(['bonegolem',3]);
  if(stage>=12) pool.push(['voidmoth',4]);
  var tot=0,i; for(i=0;i<pool.length;i++) tot+=pool[i][1];
  var r=srand()*tot;
  for(i=0;i<pool.length;i++){ r-=pool[i][1]; if(r<=0) return pool[i][0]; }
  return 'slime';
}
function spawnEnemy(kind,x){
  var el=enemyLevelFor(kind);
  /* Scale off enemy level (which follows the player), not raw stage, so a fresh
     stage 1 after death still fields level-appropriate mobs for a high-level player. */
  var s=1+(el-1)*0.15+(stage-1)*0.02;
  var base={
    slime:{w:36,h:26,hp:26,atk:8,spd:55,xp:8,coin:3,col:'#57cc4f'},
    mush:{w:34,h:40,hp:34,atk:10,spd:0,xp:11,coin:4,col:'#e0567a'},
    bat:{w:36,h:24,hp:20,atk:9,spd:95,xp:10,coin:4,col:'#8a6fe0'},
    brute:{w:46,h:54,hp:85,atk:16,spd:42,xp:22,coin:9,col:'#e08a3c'},
    skeleton:{w:32,h:44,hp:38,atk:11,spd:68,xp:12,coin:5,col:'#d8d8c8'},
    goblin:{w:30,h:34,hp:22,atk:9,spd:118,xp:10,coin:7,col:'#4fae5a'},
    spider:{w:42,h:26,hp:30,atk:11,spd:72,xp:12,coin:5,col:'#5a3a7a'},
    ghost:{w:34,h:40,hp:28,atk:10,spd:62,xp:13,coin:6,col:'#bfe8ff'},
    golem:{w:56,h:62,hp:150,atk:18,spd:26,xp:30,coin:12,col:'#8a8f9a'},
    imp:{w:32,h:30,hp:24,atk:11,spd:88,xp:13,coin:6,col:'#e05a2e'},
    witch:{w:34,h:46,hp:42,atk:13,spd:0,xp:18,coin:9,col:'#7a2e8a'},
    knight:{w:40,h:52,hp:95,atk:17,spd:58,xp:26,coin:11,col:'#3a4460'},
    archer:{w:32,h:44,hp:32,atk:11,spd:52,xp:14,coin:7,col:'#2e8a6a'},
    iceslime:{w:36,h:26,hp:28,atk:8,spd:52,xp:9,coin:3,col:'#7ad7f0'},
    fireslime:{w:36,h:26,hp:24,atk:9,spd:58,xp:9,coin:3,col:'#f0762e'},
    eleslime:{w:36,h:26,hp:26,atk:10,spd:56,xp:10,coin:4,col:'#f2e14a'},
    boar:{w:44,h:30,hp:40,atk:11,spd:74,xp:12,coin:5,col:'#8a5a34'},
    treant:{w:48,h:62,hp:120,atk:13,spd:0,xp:24,coin:9,col:'#4a7a34'},
    assassin:{w:32,h:44,hp:36,atk:13,spd:96,xp:16,coin:7,col:'#3a3f52'},
    thundermage:{w:34,h:46,hp:40,atk:13,spd:0,xp:18,coin:9,col:'#8a6fe0'},
    gargoyle:{w:40,h:34,hp:52,atk:13,spd:88,xp:17,coin:8,col:'#7d8494'},
    snowwolf:{w:44,h:30,hp:34,atk:11,spd:112,xp:12,coin:5,col:'#dfe9f2'},
    scorpion:{w:42,h:26,hp:36,atk:12,spd:64,xp:13,coin:6,col:'#c9862e'},
    mummy:{w:34,h:46,hp:56,atk:11,spd:38,xp:15,coin:7,col:'#d9cba3'},
    toad:{w:42,h:30,hp:38,atk:11,spd:44,xp:13,coin:5,col:'#5f9e3a'},
    crab:{w:52,h:34,hp:78,atk:13,spd:40,xp:19,coin:9,col:'#d95f43'},
    mech:{w:42,h:52,hp:88,atk:14,spd:44,xp:22,coin:10,col:'#9aa7b8'},
    vampire:{w:36,h:46,hp:58,atk:14,spd:78,xp:21,coin:10,col:'#8a2432'},
    werewolf:{w:44,h:50,hp:72,atk:15,spd:84,xp:20,coin:9,col:'#5c4a6e'},
    skelmage:{w:34,h:46,hp:44,atk:14,spd:0,xp:19,coin:9,col:'#4a3a6e'},
    skelarcher:{w:32,h:44,hp:34,atk:13,spd:46,xp:16,coin:8,col:'#c9c2a8'},
    gobshaman:{w:32,h:40,hp:36,atk:9,spd:40,xp:15,coin:8,col:'#3f9e6e'},
    gobbomber:{w:32,h:36,hp:30,atk:12,spd:54,xp:14,coin:7,col:'#b85c2e'},
    wasp:{w:30,h:22,hp:20,atk:11,spd:128,xp:12,coin:5,col:'#e8c832'},
    maneater:{w:44,h:44,hp:66,atk:15,spd:0,xp:17,coin:7,col:'#3f9e4d'},
    yeti:{w:50,h:58,hp:110,atk:15,spd:36,xp:24,coin:10,col:'#eef4fa'},
    lavadog:{w:44,h:32,hp:44,atk:13,spd:96,xp:15,coin:6,col:'#d9542e'},
    icefairy:{w:28,h:34,hp:30,atk:12,spd:82,xp:15,coin:7,col:'#bfeaff'},
    thunderelem:{w:30,h:38,hp:36,atk:13,spd:90,xp:16,coin:7,col:'#ffe14a'},
    shadowgolem:{w:54,h:60,hp:135,atk:16,spd:30,xp:27,coin:11,col:'#33294d'},
    sakura:{w:32,h:42,hp:38,atk:12,spd:60,xp:16,coin:8,col:'#f2a8c9'},
    starfairy:{w:28,h:34,hp:32,atk:13,spd:84,xp:16,coin:8,col:'#ffe97a'},
    crystalscorp:{w:42,h:28,hp:44,atk:13,spd:58,xp:15,coin:7,col:'#7ae0d4'},
    voidwalker:{w:34,h:48,hp:62,atk:15,spd:70,xp:22,coin:10,col:'#6a3fd1'},
    dragonwarrior:{w:42,h:54,hp:98,atk:16,spd:54,xp:25,coin:11,col:'#b03a2e'},
    magmagolem:{w:58,h:64,hp:165,atk:18,spd:24,xp:32,coin:13,col:'#8a3a22'},
    butterfly:{w:34,h:26,hp:26,atk:11,spd:92,xp:14,coin:7,col:'#d88ae8'},
    rat:{w:38,h:24,hp:22,atk:9,spd:126,xp:10,coin:5,col:'#6e5a3a'},
    cinderbat:{w:36,h:24,hp:22,atk:10,spd:102,xp:11,coin:5,col:'#e05a2e'},
    frostspider:{w:42,h:26,hp:34,atk:12,spd:70,xp:13,coin:6,col:'#7ad7f0'},
    emberfox:{w:42,h:30,hp:40,atk:12,spd:108,xp:14,coin:6,col:'#f0762e'},
    sandworm:{w:50,h:28,hp:58,atk:13,spd:48,xp:16,coin:7,col:'#c9862e'},
    tidepriest:{w:34,h:46,hp:40,atk:12,spd:0,xp:17,coin:8,col:'#2a7ab0'},
    stormhawk:{w:40,h:28,hp:36,atk:13,spd:106,xp:17,coin:8,col:'#8a7fd0'},
    mirrorwraith:{w:34,h:42,hp:34,atk:13,spd:72,xp:18,coin:9,col:'#cfd8ff'},
    bonegolem:{w:56,h:62,hp:140,atk:17,spd:28,xp:28,coin:12,col:'#e8e8e2'},
    voidmoth:{w:34,h:26,hp:30,atk:13,spd:96,xp:17,coin:8,col:'#7a3fd1'},
    boss:{w:92,h:72,hp:520,atk:22,spd:52,xp:120,coin:60,col:'#c93a5e'}
  }[kind];
  if(!base) base={w:34,h:40,hp:40,atk:11,spd:60,xp:12,coin:5,col:'#cccccc'};
  var bd=(kind==='boss')?bossDefForStage(stage):null;
  var roundMul=(kind==='boss')?(1+(bossRoundForStage(stage)-1)*0.35):1;
  var bcol=(bd&&kind==='boss')?bd.col:base.col;
  var bw=(kind==='boss')?((bd&&bd.id===1)?196:182):Math.round(base.w*1.72), bh=(kind==='boss')?((bd&&bd.id===1)?151:144):Math.round(base.h*1.72); /* v6 big-sprite pass: collision x1.72 normals (was x1.5), bosses 154x122 -> 182x144 / 166x128 -> 196x151; the DRAW size grows faster (see drawEnemy) so visuals outgrow the boxes by design */
  enemies.push({kind:kind,lv:el,x:x,y:GROUND-bh,w:bw,h:bh,vx:0,vy:0,
    hp:Math.round(base.hp*s*roundMul),maxHp:Math.round(base.hp*s*roundMul),atk:Math.round(base.atk*(1+(el-1)*0.08)*roundMul*((typeof P!=='undefined'&&P&&P.curseKey)?1.08:1)),
    spd:Math.round(base.spd*((kind==='boss')?1.6:1.5)),xp:Math.round(base.xp*(1+(el-1)*0.12)),coin:base.coin,col:bcol,dir:srand()<0.5?-1:1,
    t:rnd(0,6),shootCd:rnd(1,2.4),flash:0,onGround:false,chargeCd:2,phase:0,slowT:0,stunT:0,slamCd:rnd(1.5,3),specCd:rnd(1.2,2.6),lungeCd:rnd(1.2,2.4),skillIdx:0,shieldT:0,
    bossId:bd?bd.id:0,bossName:bd?bd.name:''});
}

/* ---------- input : custom key binds + touch config + long-press fix ---------- */
/* Storage keys are namespaced away from save slots:
   saves use pxRogue_save_0..2 / pxRogue_currentSlot; settings use
   pxRogue_keyBinds_v1 and pxRogue_touchCfg_v1 — no collision. */
var KEYBINDS_LS='pxRogue_keyBinds_v1', TOUCHCFG_LS='pxRogue_touchCfg_v1';
var DEFAULT_BINDS={left:'a',right:'d',jump:' ',attack:'j',dash:'k',switch:'q',skill:'l'};
var BIND_ACTIONS=[{id:'left',name:'◀ Move Left'},{id:'right',name:'▶ Move Right'},{id:'jump',name:'⬆ Jump'},{id:'attack',name:'⚔ Attack'},{id:'dash',name:'💨 Dash'},{id:'switch',name:'🔀 Switch Weapon'},{id:'skill',name:'✦ Character Skill'}];
var RESERVED_KEYS=['p','escape','enter','tab'];
function normKeyFromEvent(e){ var k=(e.key||'').toLowerCase(); if(k==='spacebar') k=' '; return k; }
function keyLabel(k){ if(k===' ') return 'Space'; if(k==='arrowleft') return '←'; if(k==='arrowright') return '→'; if(k==='arrowup') return '↑'; if(k==='arrowdown') return '↓'; if(k==='shift') return 'Shift'; if(k==='control') return 'Ctrl'; if(k==='alt') return 'Alt'; if(k&&k.length===1) return k.toUpperCase(); return k||'—'; }
function loadBinds(){ var b={}; for(var k in DEFAULT_BINDS) b[k]=DEFAULT_BINDS[k]; try{ var raw=localStorage.getItem(KEYBINDS_LS); if(raw){ var p=JSON.parse(raw); if(p&&typeof p==='object'){ for(var a in DEFAULT_BINDS){ if(typeof p[a]==='string'&&p[a]) b[a]=p[a].toLowerCase(); } } } }catch(e){} return b; }
var IS_TOUCH=(function(){ try{ if(window.matchMedia&&matchMedia('(pointer:coarse)').matches) return true; }catch(e){} return ('ontouchstart' in window)||(navigator.maxTouchPoints||0)>0; })();
try{ document.body.classList.add(IS_TOUCH?'is-touch':'is-pc'); }catch(e){}
var binds=loadBinds();
function saveBinds(){ try{ localStorage.setItem(KEYBINDS_LS,JSON.stringify(binds)); }catch(e){} }
var DEFAULT_TOUCH={size:1,opacity:1,leftDx:0,leftDy:0,rightDx:0,rightDy:0};
var TOUCH_BTN_KEYS=['left','right','jump','attack','dash','switch','skill'];
function loadTouchCfg(){ var c={}; for(var k in DEFAULT_TOUCH) c[k]=DEFAULT_TOUCH[k]; c.pos={}; try{ var raw=localStorage.getItem(TOUCHCFG_LS); if(raw){ var p=JSON.parse(raw); if(p&&typeof p==='object'){ if(typeof p.size==='number') c.size=clamp(p.size,0.8,1.3); if(typeof p.opacity==='number') c.opacity=clamp(p.opacity,0.3,1); if(typeof p.leftDx==='number') c.leftDx=p.leftDx; if(typeof p.leftDy==='number') c.leftDy=p.leftDy; if(typeof p.rightDx==='number') c.rightDx=p.rightDx; if(typeof p.rightDy==='number') c.rightDy=p.rightDy;
  if(p.pos&&typeof p.pos==='object'){ TOUCH_BTN_KEYS.forEach(function(kk){ var v=p.pos[kk]; if(v&&typeof v.x==='number'&&typeof v.y==='number') c.pos[kk]={x:clamp(Math.round(v.x),-320,320),y:clamp(Math.round(v.y),-320,320)}; }); }
  else { /* migrate the legacy whole-cluster offsets: left cluster -> the two
     move buttons, right cluster -> jump/attack/dash/switch/skill */
    TOUCH_BTN_KEYS.forEach(function(kk){ c.pos[kk]=(kk==='left'||kk==='right')?{x:c.leftDx,y:c.leftDy}:{x:c.rightDx,y:c.rightDy}; });
  }
} } }catch(e){}
  TOUCH_BTN_KEYS.forEach(function(kk){ if(!c.pos[kk]) c.pos[kk]={x:0,y:0}; });
  return c; }
var touchCfg=loadTouchCfg();
function saveTouchCfg(){ try{ localStorage.setItem(TOUCHCFG_LS,JSON.stringify(touchCfg)); }catch(e){} }
function applyTouchCfg(){
  var rs=document.documentElement.style; rs.setProperty('--ctl-scale',String(touchCfg.size)); rs.setProperty('--ctl-opacity',String(touchCfg.opacity));
  var gl=document.getElementById('ctlGroupLeft'), gr=document.getElementById('ctlGroupRight');
  if(gl) gl.style.transform=''; if(gr) gr.style.transform='';
  var _ctls=document.querySelectorAll('.ctl');
  for(var _wi=0;_wi<_ctls.length;_wi++){ var _bk=_ctls[_wi].getAttribute('data-k'); var _bp=(touchCfg.pos&&touchCfg.pos[_bk])||{x:0,y:0}; var _bw=_ctls[_wi].parentElement; if(_bw) _bw.style.transform='translate('+_bp.x+'px,'+_bp.y+'px)'; }
  var sr=document.getElementById('touchSizeRange'), or_=document.getElementById('touchOpacityRange');
  if(sr) sr.value=Math.round(touchCfg.size*100); if(or_) or_.value=Math.round(touchCfg.opacity*100);
  var sv=document.getElementById('touchSizeVal'), ov=document.getElementById('touchOpacityVal');
  if(sv) sv.textContent=Math.round(touchCfg.size*100)+'%'; if(ov) ov.textContent=Math.round(touchCfg.opacity*100)+'%';
  var seg=document.getElementById('touchSizeSeg'); if(seg){ var bs=seg.querySelectorAll('.seg-btn'); for(var i=0;i<bs.length;i++){ bs[i].classList.toggle('on',Math.abs(parseInt(bs[i].getAttribute('data-size'),10)-Math.round(touchCfg.size*100))<8); } }
}
function updateKeysHint(){
  var row=document.getElementById('keysHintRow');
  if(row){ row.innerHTML='<span class="key">'+keyLabel(binds.left)+' / '+keyLabel(binds.right)+' Move</span><span class="key">'+keyLabel(binds.jump)+' Jump (can be upgraded to a double jump)</span><span class="key">'+keyLabel(binds.attack)+' Attack</span><span class="key">'+keyLabel(binds.switch)+' Switch Weapon</span><span class="key">'+keyLabel(binds.dash)+' Dash</span><span class="key">'+keyLabel(binds.skill)+' Character Skill</span><span class="key">P Pause</span>'; }
  if(row){ row.innerHTML+='<span class="key">E Talk (when near an NPC)</span>'; }
  if(row&&IS_TOUCH){ row.innerHTML='<span class="key">◀ ▶ Move</span><span class="key">⬆ Jump / Climb</span><span class="key">⚔️ Attack</span><span class="key">💨 Dash</span><span class="key">✦ Skill</span><span class="key">💬 Talk / Interact</span>'; }
  var ls=document.getElementById('lblSwitch'); if(ls) ls.textContent=IS_TOUCH?'Switch':'Switch Weapon '+keyLabel(binds.switch);
  var ld=document.getElementById('lblDash'); if(ld) ld.textContent=IS_TOUCH?'Dash':'Dash '+keyLabel(binds.dash);
  var la=document.getElementById('lblAttack'); if(la) la.textContent=IS_TOUCH?'Attack':'Attack '+keyLabel(binds.attack);
  var lj=document.getElementById('lblJump'); if(lj) lj.textContent=IS_TOUCH?'Jump':'Jump '+keyLabel(binds.jump);
  var lk=document.getElementById('lblSkill'); if(lk) lk.textContent=IS_TOUCH?'Skill':'Skill '+keyLabel(binds.skill);
}
/* --- long-press "copy" / callout suppression (page level) ---
   Inputs / textareas / contenteditable are explicitly excluded so the
   save-file import and any text field keep normal selection behaviour. */
function isEditableTarget(t){ if(!t) return false; var tag=(t.tagName||'').toLowerCase(); return tag==='input'||tag==='textarea'||tag==='select'||!!t.isContentEditable; }
document.addEventListener('contextmenu',function(e){ if(isEditableTarget(e.target)) return; e.preventDefault(); },{passive:false});
document.addEventListener('selectstart',function(e){ if(isEditableTarget(e.target)) return; e.preventDefault(); });
document.addEventListener('dragstart',function(e){ if(isEditableTarget(e.target)) return; e.preventDefault(); });
document.addEventListener('gesturestart',function(e){ e.preventDefault(); },{passive:false});
/* Long-press timer: any press held >=450ms outside an editable field is
   swallowed at the contextmenu layer above; also cancel the synthetic
   contextmenu some WebViews fire on touchend by preventing it there. */
var _longPressTimer=null;
document.addEventListener('touchstart',function(e){ if(isEditableTarget(e.target)) return; clearTimeout(_longPressTimer); _longPressTimer=setTimeout(function(){ /* hold: selection/callout already disabled via CSS; nothing to show */ },450); },{passive:true});
document.addEventListener('touchend',function(){ clearTimeout(_longPressTimer); },{passive:true});
var keys={};
var touch={left:false,right:false,jump:false,attack:false,dash:false};
var jumpQueued=false, atkQueued=false, dashQueued=false, switchQueued=false, skillQueued=false;
var captureAction=null; /* when non-null, next keydown is a rebind capture */
function setCapture(actionId){ captureAction=actionId; renderKbList(); var h=document.getElementById('keySettingsHint'); if(h) h.innerHTML=actionId?('Rebinding: press any key to bind it to this action… <b>Esc</b> to cancel (P / Enter / Tab are reserved and cannot be bound)'):'Rebinding takes effect immediately and is saved on this device; long-pressing a direction key no longer opens the "Copy" menu.'; }
function finishCapture(newKey){
  var act=captureAction; if(!act) return;
  if(RESERVED_KEYS.indexOf(newKey)>=0){ var h=document.getElementById('keySettingsHint'); if(h) h.innerHTML='⚠️ 「'+keyLabel(newKey)+'」 is a reserved key (pause / confirm). Try another key — still waiting for a key press, Esc to cancel.'; return; }
  var old=binds[act]; var conflict=null; for(var a in binds){ if(a!==act&&binds[a]===newKey) conflict=a; }
  if(conflict){ binds[conflict]=old; /* auto-swap on conflict */ }
  binds[act]=newKey; captureAction=null; saveBinds(); updateKeysHint(); renderKbList();
  var h2=document.getElementById('keySettingsHint'); if(h2) h2.innerHTML=conflict?('Bound, and automatically swapped with the conflicting action. Now: '+keyLabel(binds[act])+'(the original key was swapped to the conflicting action)'):'Bound to "'+keyLabel(newKey)+'」, effective immediately.';
  keys={};
}
function renderKbList(){
  var el=document.getElementById('kbList'); if(!el) return; var html='';
  BIND_ACTIONS.forEach(function(a){ var cap=captureAction===a.id; html+='<div class="kb-row'+(cap?' capturing':'')+'"><span class="kb-name">'+a.name+'</span><span class="kb-key">'+(cap?'Press any key…':keyLabel(binds[a.id]))+'</span><button type="button" class="mini-btn'+(cap?'':' gold')+'" data-rebind="'+a.id+'">'+(cap?'Waiting for a key…':'Rebind')+'</button></div>'; });
  el.innerHTML=html;
  var bs=el.querySelectorAll('[data-rebind]'); for(var i=0;i<bs.length;i++){ (function(btn){ btn.addEventListener('click',function(){ setCapture(btn.getAttribute('data-rebind')); }); })(bs[i]); }
}
document.addEventListener('keydown',function(e){
  var k=normKeyFromEvent(e);
  /* Rebind capture takes priority over all game input */
  if(captureAction){ e.preventDefault(); if(k==='escape'){ captureAction=null; renderKbList(); var hh=document.getElementById('keySettingsHint'); if(hh) hh.textContent='Rebinding cancelled.'; } else if(!e.repeat){ finishCapture(k); } return; }
  if(isEditableTarget(e.target)) return;
  if(state==='keys'){ if(k==='p'||k==='escape'){ closeKeySettings(); } return; }
  if(state==='play') hideCtlHint();
  if([' ','arrowup','arrowdown','arrowleft','arrowright'].indexOf(k)>=0||k===binds.jump||k===binds.left||k===binds.right) e.preventDefault();
  if(!e.repeat){
    if(k===binds.jump) jumpQueued=true;
    if(k===binds.attack) atkQueued=true;
    if(k===binds.dash) dashQueued=true;
    if(k===binds.switch) switchQueued=true;
    if(k===binds.skill) skillQueued=true;
    if(k==='e'&&state==='play') npcTalkQueued=true;
    if(k==='1') switchWeapon(0);
    if(k==='2') switchWeapon(1);
    if(k==='p'||k==='escape'){ if(state==='play') pauseGame(); else if(state==='pause') resumeGame(); else if(state==='stats') closeStats(); else if(state==='keys') closeKeySettings(); else if(state==='memory') closeMemory(); else if(state==='storyview') closeStory(); }
    if(k==='enter'&&state==='menu') startRun();
  }
  keys[k]=true;
});
document.addEventListener('keyup',function(e){keys[normKeyFromEvent(e)]=false});
var dragMode=false;
function bindTouch(){
  var els=document.querySelectorAll('.ctl');
  for(var i=0;i<els.length;i++){
    (function(el){
      var k=el.getAttribute('data-k');
      el.addEventListener('contextmenu',function(e){ e.preventDefault(); return false; });
      function on(e){ if(dragMode) return; e.preventDefault(); el.classList.add('on'); hideCtlHint();
        if(k==='talk') npcTalkQueued=true; else if(k==='jump') jumpQueued=true; else if(k==='attack'){ atkQueued=true; touch.attack=true; } else if(k==='dash') dashQueued=true; else if(k==='switch') switchQueued=true; else if(k==='skill') skillQueued=true; else touch[k]=true;}
      function off(e){ if(dragMode) return; if(e&&e.preventDefault) e.preventDefault(); el.classList.remove('on'); if(touch[k]!==undefined) touch[k]=false; if(k==='attack') touch.attack=false;}
      el.addEventListener('touchstart',on,{passive:false}); el.addEventListener('touchend',off); el.addEventListener('touchcancel',off);
      el.addEventListener('pointerdown',on); el.addEventListener('pointerup',off); el.addEventListener('pointercancel',off);
      el.addEventListener('mousedown',on); el.addEventListener('mouseup',off); el.addEventListener('mouseleave',off);
    })(els[i]);
  }
  var cvEl=document.getElementById('game'); if(cvEl){ cvEl.addEventListener('contextmenu',function(e){ e.preventDefault(); return false; }); cvEl.addEventListener('touchstart',function(e){ if(e.cancelable) e.preventDefault(); },{passive:false}); }
}
bindTouch();
function moveInput(){
  var l=keys[binds.left]||touch.left, r=keys[binds.right]||touch.right;
  return (r?1:0)-(l?1:0);
}
/* --- touch dragging (v6: EVERY button drags individually) --- */
var dragSnapshot=null;
function bindClusterDrag(){
  var els=document.querySelectorAll('.ctl');
  for(var i=0;i<els.length;i++){
    (function(el){
      var k=el.getAttribute('data-k'); var wrap=el.parentElement; if(!wrap) return;
      var sx=0,sy=0,ox=0,oy=0,dragging=false;
      wrap.addEventListener('pointerdown',function(e){ if(!dragMode) return; e.preventDefault(); e.stopPropagation(); dragging=true; sx=e.clientX; sy=e.clientY; var pp=(touchCfg.pos&&touchCfg.pos[k])||{x:0,y:0}; ox=pp.x; oy=pp.y; try{ wrap.setPointerCapture(e.pointerId); }catch(err){} });
      wrap.addEventListener('pointermove',function(e){ if(!dragging||!dragMode) return; if(!touchCfg.pos) touchCfg.pos={}; touchCfg.pos[k]={x:Math.round(clamp(ox+(e.clientX-sx),-320,320)),y:Math.round(clamp(oy+(e.clientY-sy),-320,320))}; applyTouchCfg(); });
      function end(){ dragging=false; }
      wrap.addEventListener('pointerup',end); wrap.addEventListener('pointercancel',end);
    })(els[i]);
  }
}
function setDragMode(on){
  dragMode=!!on;
  var tc=document.getElementById('touchControls'); if(tc) tc.classList.toggle('drag-mode',dragMode);
  var bar=document.getElementById('dragBar'); if(bar) bar.classList.toggle('hidden',!dragMode);
  if(dragMode){ dragSnapshot=JSON.stringify(touchCfg); show('keySettingsScreen',false); }
  else { show('keySettingsScreen',true); }
}
bindClusterDrag();

/* ---------- fx ---------- */
/* v6 FX budget: particle counts scale DOWN automatically as the screen
   fills up (and hard-cap), so the upgraded effects stay smooth on phones.
   Damage numbers / hit detection are never touched by this layer. */
function fxMul(){ var load=parts.length+enemies.length*6; if(load>340) return 0.4; if(load>240) return 0.6; if(load>150) return 0.8; return 1; }
function burst(x,y,col,n,spd){
  n=Math.max(1,Math.round((n||8)*fxMul()));
  var room=460-parts.length; if(room<=0) return; if(n>room) n=room;
  for(var i=0;i<n;i++){var a=rnd(0,Math.PI*2),s=rnd(30,spd||160);
    parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-40,life:rnd(0.25,0.6),t:0,col:col,size:irnd(2,5)});}
}
function vring(x,y,col,maxR){ if(vrings.length>26) vrings.shift(); vrings.push({x:x,y:y,r:10,maxR:maxR||160,col:col}); }
function floatText(x,y,txt,col){floats.push({x:x,y:y,txt:txt,col:col||'#fff',t:0})}
var bannerTimer=null;
function showBanner(txt){
  var b=document.getElementById('banner'); b.textContent=txt; b.classList.add('show');
  clearTimeout(bannerTimer); bannerTimer=setTimeout(function(){b.classList.remove('show')},2200);
}
/* First-seconds control hint: shown when a run starts (touch / small screens
   only — desktops have the keyboard), fades after ~5s or on the first press. */
var ctlHintTimer=null;
function showCtlHint(){
  var coarse=false; try{ coarse=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches); }catch(e){}
  if(!coarse&&(window.innerWidth||9999)>1100) return;
  var h=document.getElementById('ctlHint'); if(!h) return;
  h.classList.add('show'); clearTimeout(ctlHintTimer);
  ctlHintTimer=setTimeout(hideCtlHint,5200);
}
function hideCtlHint(){ var h=document.getElementById('ctlHint'); if(h) h.classList.remove('show'); clearTimeout(ctlHintTimer); }

/* ---------- combat ---------- */
function hurtPlayer(dmg){
  if(P.invuln>0||P.dashT>0||P.dead) return;
  if(P.dodge>0&&srand()<P.dodge){ floatText(P.x+P.w/2,P.y-10,'Dodge!','#aee9ff'); P.invuln=P.perfectDodge?1.05:0.45; if(P.perfectDodge) floatText(P.x+P.w/2,P.y-26,'🌀 Perfect Dodge!','#aee9ff'); return; }
  if(P.weakStone) dmg=Math.max(1,Math.round(dmg*0.9));
  var real=Math.max(1,dmg-P.def);
  if(P.shield>0){ var absorbed=Math.min(P.shield,real); P.shield-=absorbed; real-=absorbed; floatText(P.x+P.w/2,P.y-16,'Shield -'+absorbed,'#7dd3fc'); if(real<=0){ P.invuln=0.5; P._hurtAt=time; P._hurtPow=0.45; return; } }
  P.hp-=real; P.invuln=0.7; P._hurtAt=time; P._hurtPow=clamp(real/30,0.5,1); shake=Math.max(shake,6); SFX.hurt();
  floatText(P.x+P.w/2,P.y-8,'-'+real,'#ff6b7a'); burst(P.x+P.w/2,P.y+P.h/2,'#ff4757',8,150);
  if(P.thorn>0){ /* thorn applied on contact check in enemy update via last toucher */ }
  if(P.hp<=0){
    /* per-stage lethal saves: phoenix armor (heals 30%) takes precedence over
       survival will (keeps 1 HP); owning both still yields only ONE save. */
    var armorAvail=hasSpecial('phoenixArmor')&&!P.phoenixUsed, willAvail=P.survivalWill&&!P.survivalUsed;
    if(armorAvail||willAvail){
      var armorSave=armorAvail;
      P.phoenixUsed=true; P.survivalUsed=true;
      P.hp=armorSave?Math.max(1,Math.round(P.maxHp*0.3)):1; P.invuln=2;
      showBanner(armorSave?'🪶 Phoenix Feather Robe: fatal damage blocked, restores 30% HP!':'🛡️ Will to Survive: fatal damage leaves you at 1 HP!');
      burst(P.x+P.w/2,P.y,'#ffd93d',24,230); SFX.up(); return;
    }
    if(P.revive>0){ P.revive--; P.hp=Math.round(P.maxHp*0.5); P.invuln=2; showBanner('🪶 Phoenix Feather: revived!'); burst(P.x+P.w/2,P.y,'#ffd93d',26,240); SFX.up(); return; }
    P.hp=0; P.dead=true; P.atkAnim=0; P._deathAt=time; gameOver();
  }
}
/* ---------- per-weapon FX identity (v6 rework) ----------
   Every weapon gets a deterministic visual profile hashed from its id:
   particle SHAPE (square / spark streak / orb / shard), burst PATTERN
   (radial / cross / star / fountain / spiral) and a hue-shifted secondary
   color — so no two weapons share the same hit show even within a family.
   Tier scales the layers: 1-2★ a single shaped burst; 3-4★ a bigger
   two-color pattern burst; 5★ + shock ring + afterimage orbs; 6★ (and the
   dragon-sword special) full spectacle — dual rings, star burst, rising
   pillar and a brief screen flash. All particles still flow through the
   global 460 cap + fxMul auto-degrade; damage numbers are untouched. */
var _wfxCache={}, wflash=null;
function shiftHue(hex,deg){
  var m=/^#?([0-9a-f]{6})$/i.exec(hex||''); if(!m) return '#ffffff';
  var n=parseInt(m[1],16), r=(n>>16&255)/255, g=(n>>8&255)/255, b=(n&255)/255;
  var mx=Math.max(r,g,b), mn=Math.min(r,g,b), d=mx-mn, h=0, sat=mx?d/mx:0, val=mx;
  if(d){ if(mx===r) h=((g-b)/d)%6; else if(mx===g) h=(b-r)/d+2; else h=(r-g)/d+4; h*=60; if(h<0) h+=360; }
  h=((h+deg)%360+360)%360;
  var c=val*sat, x=c*(1-Math.abs(((h/60)%2)-1)), mm=val-c, rr=0,gg=0,bb=0;
  if(h<60){rr=c;gg=x;} else if(h<120){rr=x;gg=c;} else if(h<180){gg=c;bb=x;} else if(h<240){gg=x;bb=c;} else if(h<300){rr=x;bb=c;} else {rr=c;bb=x;}
  function hx(v){ var s2=Math.round((v+mm)*255).toString(16); return s2.length<2?'0'+s2:s2; }
  return '#'+hx(rr)+hx(gg)+hx(bb);
}
/* ================= pixelfx 表现层 (v2.3) =================
   pixelfx 0.3.1 (MIT, patch-gg) runtime-drawn pixel VFX, mapped per
   长夜巡星-pixelfx特效对照单 (90 weapons + specials in PFX_WPN below).
   Renders into a 480x270 frame (half the 960x540 view; chunky 2x pixels
   match the v6 art) composited over the world; transitions and the crit
   impact-frame use a separate 320x180 screen frame. Presentation only:
   damage, judgement and balance are untouched. If the library failed to
   load, or the pipeline measures too slow on device, PFX switches itself
   off (PFX.dead) and the hand-rolled + tsParticles layers carry on. */
var PFX={ok:false,dead:false,list:[],slist:[],FW:480,FH:270,frame:null,img:null,off:null,octx:null,sf:null,simg:null,soff:null,soctx:null,weatherId:null,ema:0,badSec:0,coinN:0};
var PFX_PAL={none:'metal',wind:'leaf',blood:'blood',shadow:'shadow',star:'arcane',fire:'fire',ice:'ice',thunder:'volt',light:'holy',bone:'bone',poison:'poison',void:'shadow'};
var PFX_WPN={
 ls1:['impacts/hit-spark','impacts/hit-flash'],
 ls2:['nature/tornado','impacts/hit-spark'],
 ls3:['status/bleeding','shadow/life-steal'],
 ls4:['shadow/shadow-flames','shadow/void-orb'],
 ls5:['shadow/shadow-flames','shadow/void-orb'],
 ls6:['shadow/shadow-flames','shadow/void-orb'],
 ls7:['nature/tornado','impacts/hit-spark'],
 ls8:['shadow/shadow-flames','shadow/void-orb'],
 ls9:['status/bleeding','shadow/life-steal'],
 ls10:['lightning/zap-hit','lightning/chain-lightning'],
 ls11:['status/bleeding','shadow/life-steal'],
 ls13:['arcane/star-fall','arcane/arcane-orb'],
 ls14:['impacts/hit-spark','impacts/hit-flash'],
 ls15:['impacts/hit-spark','impacts/hit-flash'],
 ls16:['impacts/hit-spark','impacts/hit-flash'],
 ls17:['nature/tornado','impacts/hit-spark'],
 ls18:['status/bleeding','shadow/life-steal'],
 ls19:['arcane/star-fall','arcane/arcane-orb'],
 gs1:['impacts/hit-spark','impacts/hit-flash'],
 gs2:['impacts/hit-spark','impacts/hit-flash'],
 gs3:['impacts/hit-spark','impacts/hit-flash'],
 gs4:['impacts/hit-spark','impacts/hit-flash'],
 gs5:['impacts/hit-spark','impacts/hit-flash'],
 gs6:['impacts/hit-spark','impacts/hit-flash'],
 gs7:['impacts/hit-spark','impacts/hit-flash'],
 gs8:['shadow/necro-skulls','impacts/hit-spark'],
 gs9:['fire/fireball','fire/flame-pillar'],
 gs10:['ice/ice-lance','ice/frost-nova'],
 gs12:['impacts/hit-spark','impacts/hit-flash'],
 gs13:['shadow/shadow-flames','shadow/void-orb'],
 gs14:['holy/smite','holy/sunburst'],
 gs15:['shadow/black-hole','shadow/void-orb'],
 gs16:['impacts/hit-spark','impacts/hit-flash'],
 gs17:['ice/ice-lance','ice/frost-nova'],
 gs18:['lightning/zap-hit','lightning/chain-lightning'],
 gs19:['shadow/black-hole','shadow/void-orb'],
 bw1:['impacts/hit-spark','impacts/hit-flash'],
 bw2:['impacts/hit-spark','impacts/hit-flash'],
 bw3:['arcane/star-fall','arcane/arcane-orb'],
 bw4:['fire/fireball','fire/flame-pillar'],
 bw5:['arcane/star-fall','arcane/arcane-orb'],
 bw6:['holy/smite','holy/sunburst'],
 bw7:['nature/tornado','impacts/hit-spark'],
 bw9:['impacts/hit-spark','impacts/hit-flash'],
 bw10:['arcane/star-fall','arcane/arcane-orb'],
 bw11:['nature/poison-cloud','nature/acid-splash'],
 bw12:['ice/ice-lance','ice/frost-nova'],
 bw13:['lightning/zap-hit','lightning/chain-lightning'],
 bw14:['impacts/hit-spark','impacts/hit-flash'],
 bw15:['holy/smite','holy/sunburst'],
 bw16:['shadow/black-hole','shadow/void-orb'],
 bw17:['ice/ice-lance','ice/frost-nova'],
 bw18:['lightning/zap-hit','lightning/chain-lightning'],
 bw19:['arcane/star-fall','arcane/arcane-orb'],
 cb1:['impacts/hit-spark','impacts/hit-flash'],
 cb2:['impacts/hit-spark','impacts/hit-flash'],
 cb3:['impacts/hit-spark','impacts/hit-flash'],
 cb4:['impacts/hit-spark','impacts/hit-flash'],
 cb5:['holy/smite','holy/sunburst'],
 cb6:['impacts/hit-spark','impacts/hit-flash'],
 cb7:['impacts/hit-spark','impacts/hit-flash'],
 cb8:['impacts/hit-spark','impacts/hit-flash'],
 cb10:['shadow/shadow-flames','shadow/void-orb'],
 cb11:['impacts/hit-spark','impacts/hit-flash'],
 cb12:['ice/ice-lance','ice/frost-nova'],
 cb13:['lightning/zap-hit','lightning/chain-lightning'],
 cb14:['impacts/hit-spark','impacts/hit-flash'],
 cb15:['impacts/hit-spark','impacts/hit-flash'],
 cb16:['arcane/star-fall','arcane/arcane-orb'],
 cb17:['ice/ice-lance','ice/frost-nova'],
 cb18:['holy/smite','holy/sunburst'],
 cb19:['impacts/hit-spark','impacts/hit-flash'],
 st1:['impacts/hit-spark','impacts/hit-flash'],
 st2:['ice/ice-lance','ice/frost-nova'],
 st3:['fire/fireball','fire/flame-pillar'],
 st4:['lightning/zap-hit','lightning/chain-lightning'],
 st5:['arcane/star-fall','arcane/arcane-orb'],
 st6:['arcane/star-fall','arcane/arcane-orb'],
 st8:['fire/fireball','fire/flame-pillar'],
 st9:['ice/ice-lance','ice/frost-nova'],
 st10:['lightning/zap-hit','lightning/chain-lightning'],
 st11:['impacts/hit-spark','impacts/hit-flash'],
 st12:['shadow/shadow-flames','shadow/void-orb'],
 st13:['holy/smite','holy/sunburst'],
 st14:['impacts/hit-spark','impacts/hit-flash'],
 st15:['impacts/hit-spark','impacts/hit-flash'],
 st16:['arcane/star-fall','arcane/arcane-orb'],
 st17:['ice/ice-lance','ice/frost-nova'],
 st18:['fire/fireball','fire/flame-pillar'],
 st19:['lightning/zap-hit','lightning/chain-lightning'],
 sp_dragon:['melee/heavy-cleave','fire/fire-breath'],
 dragonSword:['melee/heavy-cleave','fire/fire-breath'],
 hourglass:['arcane/time-stop','arcane/rune-circle'],
 phoenixArmor:['holy/resurrection','fire/spirit-flame'],
 voidEye:['shadow/void-orb','shadow/black-hole'],
 sageStone:['arcane/rune-circle','arcane/mana-burst'],
 luckyCoinS:['pickups/coin-spin','pickups/collect-burst'],
 starCloak:['arcane/star-fall','arcane/arcane-orb'],
 echoBell:['shadow/shadow-flames','shadow/void-orb'],
 bloodRuby:['status/bleeding','shadow/life-steal']
};
var PFX_WXMAP={snow:'weather/snow',petals:'weather/cherry-blossoms',fireflies:'weather/fireflies',fog:'weather/fog'};
function pfxInit(){
  if(PFX.ok) return true;
  if(!window.PIXFX) return false;
  try{
    PFX.frame=PIXFX.createFrame(PFX.FW,PFX.FH);
    PFX.img=new ImageData(PFX.FW,PFX.FH);
    PFX.off=document.createElement('canvas'); PFX.off.width=PFX.FW; PFX.off.height=PFX.FH;
    PFX.octx=PFX.off.getContext('2d');
    PFX.sf=PIXFX.createFrame(320,180);
    PFX.simg=new ImageData(320,180);
    PFX.soff=document.createElement('canvas'); PFX.soff.width=320; PFX.soff.height=180;
    PFX.soctx=PFX.soff.getContext('2d');
    PFX.ok=true;
  }catch(e){ PFX.ok=false; }
  return PFX.ok;
}
function pfxOn(){ return !PFX.dead && pfxInit(); }
function pfxSpawn(id,wx,wy,o){
  if(!pfxOn()) return null;
  o=o||{};
  var mod=PIXFX.fx[id]; if(!mod) return null;
  if(!o.keep && PFX.list.length>=40) return null; /* concurrency budget: plain one-shots are droppable */
  var opts={x:wx/2,y:wy/2,seed:(Math.random()*999)|0};
  if(o.flip) opts.flip=true;
  if(o.angle) opts.angle=o.angle;
  if(o.light!==undefined) opts.light=o.light;
  if(o.text!==undefined){ opts.text=o.text; opts.label=o.label||''; }
  if(o.pal && mod.meta && mod.meta.options && ('palette' in mod.meta.options)) opts.palette=o.pal;
  var fx; try{ fx=PIXFX.createFx(mod,opts); }catch(e){ return null; }
  var en={fx:fx,anchor:o.anchor||null,check:o.check||null,onDead:o.onDead||null,frontOnly:!!o.frontOnly};
  PFX.list.push(en);
  return en;
}
function pfxKill(en){ if(en){ try{ en.fx.stop(); }catch(e){} } }
function pfxScreenFx(id){
  if(!pfxOn()||PFX.slist.length>=2) return;
  var mod=PIXFX.fx[id]; if(!mod) return;
  var og=(mod.meta&&mod.meta.origin)||[0,0];
  try{ PFX.slist.push({fx:PIXFX.createFx(mod,{x:og[0],y:og[1],seed:(Math.random()*999)|0})}); }catch(e){}
}
function pfxUpdate(dt){
  if(!PFX.ok||PFX.dead) return;
  if(dt<0) dt=0; else if(dt>0.05) dt=0.05;
  var i,en,a;
  for(i=PFX.list.length-1;i>=0;i--){ en=PFX.list[i];
    if(en.check&&!en.check()) pfxKill(en);
    if(en.anchor){ a=en.anchor(); en.fx.options.x=a[0]/2; en.fx.options.y=a[1]/2; }
    en.fx.update(dt);
    if(en.fx.done()){ PFX.list.splice(i,1); if(en.onDead) en.onDead(); }
  }
  for(i=PFX.slist.length-1;i>=0;i--){ en=PFX.slist[i]; en.fx.update(dt); if(en.fx.done()) PFX.slist.splice(i,1); }
}
function pfxDraw(){
  if(!PFX.ok||PFX.dead) return;
  if(!PFX.list.length&&!PFX.slist.length) return;
  var t0=performance.now(), i;
  if(PFX.list.length){
    var f=PFX.frame; f.ox=camX/2; f.oy=0;
    PIXFX.clearFrame(f);
    for(i=0;i<PFX.list.length;i++) if(!PFX.list[i].frontOnly) PFX.list[i].fx.draw(f,'back');
    for(i=0;i<PFX.list.length;i++) PFX.list[i].fx.draw(f,'front');
    PIXFX.composite(f,PFX.img.data,null);
    PFX.octx.putImageData(PFX.img,0,0);
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(PFX.off,0,0,960,540);
  }
  if(PFX.slist.length){
    var sf=PFX.sf; sf.ox=0; sf.oy=0;
    PIXFX.clearFrame(sf);
    for(i=0;i<PFX.slist.length;i++) PFX.slist[i].fx.draw(sf,'back');
    for(i=0;i<PFX.slist.length;i++) PFX.slist[i].fx.draw(sf,'front');
    PIXFX.composite(sf,PFX.simg.data,null);
    PFX.soctx.putImageData(PFX.simg,0,0);
    ctx.imageSmoothingEnabled=false;
    ctx.drawImage(PFX.soff,0,0,960,540);
  }
  var ms=performance.now()-t0;
  PFX.ema=PFX.ema?PFX.ema*0.92+ms*0.08:ms;
  if(PFX.ema>16){ PFX.badSec+=1/60; if(PFX.badSec>4){ PFX.dead=true; PFX.weatherId=null; PFX.list.length=0; PFX.slist.length=0; if(window.console) console.warn('[pixelfx] pipeline too slow on this device, layer disabled'); } }
  else PFX.badSec=Math.max(0,PFX.badSec-1/30);
}
function pfxPalFor(w){ var el=(typeof WFX_EL!=='undefined'&&WFX_EL[w.id])||'none'; return PIXFX.PAL[PFX_PAL[el]||'metal']; }
function pfxRow(w){ return PFX_WPN[w.id]||['impacts/hit-spark','impacts/hit-flash']; }
function pfxSwing(w){
  if(!pfxOn()) return;
  P._pfxSlam=0;
  var cx=P.x+P.w/2+P.face*30, feet=P.y+P.h, pal=pfxPalFor(w);
  if(w.type==='great'){ pfxSpawn('melee/heavy-cleave',cx,feet,{flip:P.face<0,pal:pal}); }
  else if(w.type==='light'){
    var now=performance.now();
    if(now-(P._pfxComboT||0)>1400) P._pfxCombo=0;
    P._pfxComboT=now; P._pfxCombo=(P._pfxCombo||0)+1;
    if(P._pfxCombo>=3){ P._pfxCombo=0; pfxSpawn('moves/sword-combo',cx,feet,{flip:P.face<0}); }
    else pfxSpawn('melee/sword-slash',cx,feet,{flip:P.face<0,angle:(P._swingAlt%2?-0.85:0),pal:pal});
  }
}
function pfxSlam(w,e){ pfxSpawn('impacts/ground-slam',e.x+e.w/2,GROUND,{pal:pfxPalFor(w)}); }
function pfxRelease(w){
  if(!pfxOn()) return;
  var cx=P.x+P.w/2+P.face*30, feet=P.y+P.h;
  if(w.type==='bow') pfxSpawn('moves/arrow-shot',cx,feet,{flip:P.face<0});
  else if(w.type==='staff') pfxSpawn('arcane/arcane-missiles',cx,feet,{flip:P.face<0,pal:pfxPalFor(w)});
}
function pfxShot(sh,w){
  if(!pfxOn()) return;
  var id=sh.kind==='arrow'?'projectiles/arrow':(sh.kind==='bolt'?'projectiles/bullet-tracer':(sh.kind==='magic'||sh.kind==='ice'||sh.kind==='fireball')?'projectiles/magic-missile':null);
  if(!id) return;
  var en=pfxSpawn(id,sh.x,sh.y,{flip:sh.vx<0,pal:pfxPalFor(w),
    anchor:function(){ return [sh.x,sh.y]; },
    check:function(){ return shots.indexOf(sh)>=0; },
    onDead:function(){ if(sh._pfx===en) sh._pfx=null; }});
  if(en) sh._pfx=en;
}
function pfxHit(w,e,crit){
  var row=pfxRow(w), el=(typeof WFX_EL!=='undefined'&&WFX_EL[w.id])||'none', tier=w.tier||1;
  var hx=e.x+e.w/2, hy=e.y+e.h/2, pal=pfxPalFor(w), q=fxMul();
  if(el==='fire') e._burnFxT=1.6; /* visual-only burn timer for status/burning */
  pfxSpawn(row[0],hx,hy,{pal:pal,light:tier<=2?0.8:1,flip:P.face<0});
  if(tier>=3&&q>0.25) pfxSpawn(row[1],hx,hy,{pal:pal,flip:P.face<0});
  if(tier>=5){
    vring(hx,hy,w.col||'#ffffff',110);
    if(tier>=6&&q>0.45){
      var fs=(el==='fire'||el==='void'||el==='shadow'||el==='none')?'explosions/big-explosion':'arcane/star-fall';
      pfxSpawn(fs,hx,hy,{pal:pal});
      pfxSpawn('impacts/ground-slam',hx,GROUND,{pal:pal});
      wflash={t:0.13,col:w.col||'#ffffff'};
      pfxScreenFx('impacts/impact-frame');
    }
  }
}
function pfxCrit(e,dmg){
  if(!pfxOn()) return;
  pfxSpawn('impacts/crit-hit',e.x+e.w/2,e.y+e.h/2,{});
  pfxSpawn('ui/crit-number',e.x+e.w/2,e.y-8,{text:String(dmg)+'!',label:'CRIT'});
  pfxScreenFx('impacts/impact-frame');
}
function pfxRamp(hex){
  var n=parseInt(hex.slice(1),16), r=(n>>16)&255, g=(n>>8)&255, b=n&255;
  function c(rr,gg,bb){ return '#'+((1<<24)+((rr&255)<<16)+((gg&255)<<8)+(bb&255)).toString(16).slice(1); }
  return [c(r>>2,g>>2,b>>2),c((r*0.6)|0,(g*0.6)|0,(b*0.6)|0),hex,c(Math.min(255,r+70),Math.min(255,g+70),Math.min(255,b+70)),'#ffffff'];
}
function pfxDeath(e){
  if(e._pfxSt){ pfxKill(e._pfxSt); e._pfxSt=null; e._pfxStId=null; }
  if(!pfxOn()) return;
  var hx=e.x+e.w/2, feet=e.y+e.h, ramp=null;
  if(e.col&&e.col.charAt(0)==='#'&&e.col.length>=7) ramp=pfxRamp(e.col);
  pfxSpawn('spawn/shatter-death',hx,feet,{pal:ramp,keep:true});
  pfxSpawn('spawn/soul-rise',hx,feet,{keep:true});
  if(e.kind==='boss') pfxSpawn('explosions/big-explosion',hx,e.y+e.h/2,{pal:PIXFX.PAL.gold,keep:true});
}
function pfxStatusSync(e,dt){
  if(e._burnFxT>0) e._burnFxT-=dt;
  if(!pfxOn()) return;
  var want=null;
  if(e.stunT>0) want='status/stunned';
  else if(e.dotT>0) want='status/poisoned';
  else if(e.slowT>0) want='status/frozen';
  else if(e._burnFxT>0) want='status/burning';
  if(want&&e.kind!=='boss'&&(e.w<34||e.h<40)) want=null; /* status art is actor-sized; tiny mobs keep the tint visuals */
  if(want===e._pfxStId) return;
  if(e._pfxSt){ pfxKill(e._pfxSt); e._pfxSt=null; }
  e._pfxStId=want;
  if(want){
    var en=pfxSpawn(want,e.x+e.w/2,e.y+e.h,{keep:true,
      anchor:function(){ return [e.x+e.w/2,e.y+e.h]; },
      check:function(){ return !e.gone; },
      onDead:function(){ if(e._pfxSt===en){ e._pfxSt=null; e._pfxStId=null; } }});
    e._pfxSt=en;
  }
}
function pfxItemAttach(it){
  it._pfxTried=true;
  if(!pfxOn()) return;
  var id=null;
  if(it.type==='weapon') id='pickups/loot-beam';
  else if(it.type==='star') id='pickups/power-star';
  else if(it.type==='coin'){ if(PFX.coinN>=6) return; id='pickups/coin-spin'; }
  if(!id) return;
  var en=pfxSpawn(id,it.x,it.y,{keep:true,
    anchor:function(){ return [it.x,it.type==='weapon'?it.y+14:it.y]; },
    check:function(){ return !it.got&&it.t<14; },
    onDead:function(){ if(it._pfx===en) it._pfx=null; if(it.type==='coin') PFX.coinN=Math.max(0,PFX.coinN-1); }});
  if(en){ it._pfx=en; if(it.type==='coin') PFX.coinN++; }
}
function pfxSetWeather(){
  PFX.weatherId=null;
  if(!pfxOn()) return;
  var wx=sceneFX().wx, id=PFX_WXMAP[wx];
  if(!id) return;
  PFX.weatherId=id;
  var offs=(wx==='snow'||wx==='fog')?[-320,320]:[0];
  for(var i=0;i<offs.length;i++){
    (function(off){
      pfxSpawn(id,camX+480+off,535,{keep:true,frontOnly:(wx!=='fog'),
        anchor:function(){ return [camX+480+off,535]; },
        check:function(){ return PFX.weatherId===id; }});
    })(offs[i]);
  }
}
function pfxOnStage(){
  for(var i=0;i<PFX.list.length;i++){ try{ PFX.list[i].fx.stop(); }catch(e){} }
  PFX.list.length=0; PFX.coinN=0;
  pfxSetWeather();
  pfxScreenFx('transitions/pixel-dissolve');
}

function wfxProfile(w){
  if(!w||!w.id) return {el:'none',col:'#dfe8f2',col2:'#ffffff',shape:'sq',pat:0,arc:0,tier:1};
  if(_wfxCache[w.id]) return _wfxCache[w.id];
  var el=WFX_EL[w.id]||'none'; var E=WFX_ELEM[el]||WFX_ELEM.none;
  var h=0; for(var i=0;i<w.id.length;i++) h=(h*31+w.id.charCodeAt(i))>>>0;
  var prof={el:el,col:E.col,col2:E.col2,shape:E.shape,pat:E.pat,arc:h%4,tier:(w.tier||1)};
  if(w.id==='ls9'){ prof.col='#ff9ec4'; prof.col2='#ffe3f1'; prof.shape='petal'; } /* 樱花小太刀: pink sakura arc + petals (user spec) */
  _wfxCache[w.id]=prof; return prof;
}
var WFX_ELEM={
 none:{col:'#dfe8f2',col2:'#ffffff',shape:'sq',pat:0},
 wind:{col:'#2fd6a3',col2:'#b8ffe9',shape:'spark',pat:4},
 blood:{col:'#e0344a',col2:'#ff9db0',shape:'orb',pat:0},
 shadow:{col:'#9a6bff',col2:'#4a2f8f',shape:'spark',pat:2},
 star:{col:'#ffd94a',col2:'#b48cff',shape:'orb',pat:2},
 fire:{col:'#ff7a2a',col2:'#ffd24a',shape:'sq',pat:3},
 ice:{col:'#6fdcff',col2:'#eafcff',shape:'shard',pat:1},
 thunder:{col:'#8f7bff',col2:'#d6e4ff',shape:'spark',pat:4},
 light:{col:'#ffcf4d',col2:'#fff3cf',shape:'orb',pat:2},
 bone:{col:'#b9e28c',col2:'#7dffce',shape:'shard',pat:0},
 poison:{col:'#7de04a',col2:'#d2ff9e',shape:'orb',pat:3},
 void:{col:'#c44aff',col2:'#ff4ad8',shape:'shard',pat:1}
};
/* element per weapon, from the v1.6 FX design table (99 items) */
var WFX_EL={ls1:'none',ls2:'wind',ls3:'blood',ls4:'shadow',ls5:'shadow',ls6:'shadow',ls7:'wind',ls8:'shadow',ls9:'blood',ls10:'thunder',ls11:'blood',ls13:'star',ls14:'none',ls15:'none',ls16:'none',ls17:'wind',ls18:'blood',ls19:'star',
gs1:'none',gs2:'none',gs3:'none',gs4:'none',gs5:'none',gs6:'none',gs7:'none',gs8:'bone',gs9:'fire',gs10:'ice',gs12:'none',gs13:'shadow',gs14:'light',gs15:'void',gs16:'none',gs17:'ice',gs18:'thunder',gs19:'void',
bw1:'none',bw2:'none',bw3:'star',bw4:'fire',bw5:'star',bw6:'light',bw7:'wind',bw9:'none',bw10:'star',bw11:'poison',bw12:'ice',bw13:'thunder',bw14:'none',bw15:'light',bw16:'void',bw17:'ice',bw18:'thunder',bw19:'star',
cb1:'none',cb2:'none',cb3:'none',cb4:'none',cb5:'light',cb6:'none',cb7:'none',cb8:'none',cb10:'shadow',cb11:'none',cb12:'ice',cb13:'thunder',cb14:'none',cb15:'none',cb16:'star',cb17:'ice',cb18:'light',cb19:'none',
st1:'none',st2:'ice',st3:'fire',st4:'thunder',st5:'star',st6:'star',st8:'fire',st9:'ice',st10:'thunder',st11:'none',st12:'shadow',st13:'light',st14:'none',st15:'none',st16:'star',st17:'ice',st18:'fire',st19:'thunder',
dragonSword:'none',sp_dragon:'none',hourglass:'none',phoenixArmor:'none',voidEye:'void',sageStone:'none',luckyCoinS:'none',starCloak:'star',echoBell:'shadow',bloodRuby:'blood'};
function drawSwingArc(w,sw){
  if(!w) return; if(pfxOn()) return; /* v2.3: pixelfx slash replaces the hand arc */
  var pr=wfxProfile(w), t=pr.tier;
  var R=(w.type==='great'?66:58)+t*2, a0=-1.05+sw*0.7, a1=0.55+sw*1.05, lw=(w.type==='great'?9:6)+t*0.9;
  ctx.lineCap='round';
  if(t>=5){ ctx.globalAlpha=0.30; ctx.strokeStyle=pr.col2; ctx.lineWidth=lw*1.8; ctx.beginPath(); ctx.arc(26,18,R+8,a0-0.15,a1-0.15); ctx.stroke(); ctx.globalAlpha=1; }
  if(pr.arc===2){ ctx.strokeStyle=pr.col; ctx.lineWidth=Math.max(3,lw*0.8); ctx.beginPath(); var N=9; for(var i=0;i<=N;i++){ var a=a0+(a1-a0)*i/N, rr=R+((i%2)?-7:7), px=26+Math.cos(a)*rr, py=18+Math.sin(a)*rr; if(i===0) ctx.moveTo(px,py); else ctx.lineTo(px,py); } ctx.stroke(); }
  else { ctx.strokeStyle=pr.col; ctx.lineWidth=lw; ctx.beginPath(); ctx.arc(26,18,R,a0,a1); ctx.stroke();
    if(pr.arc===1){ ctx.strokeStyle=pr.col2; ctx.lineWidth=lw*0.55; ctx.beginPath(); ctx.arc(26,18,R-11,a0+0.06,a1-0.02); ctx.stroke(); }
    if(pr.arc===3){ ctx.globalAlpha=0.40; ctx.strokeStyle=pr.col; ctx.lineWidth=lw*2.1; ctx.beginPath(); ctx.arc(26,18,R-4,a0+0.12,a1-0.12); ctx.stroke(); ctx.globalAlpha=1; } }
  ctx.strokeStyle='rgba(255,255,255,'+(t>=3?0.55:0.30)+')'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.arc(26,18,R-lw/2-2,a0+0.03,a1-0.03); ctx.stroke();
}
function burstP(x,y,prof,n,spd,lifeMul){
  n=Math.max(1,Math.round(n*fxMul()));
  var room=460-parts.length; if(room<=0) return; if(n>room) n=room;
  for(var i=0;i<n;i++){
    var a, sp=spd*rnd(0.45,1.05);
    if(prof.pat===1){ a=(i%4)*Math.PI/2+rnd(-0.22,0.22); }            /* cross */
    else if(prof.pat===2){ a=i*(Math.PI*2/5)+rnd(-0.15,0.15); sp=spd*((i%2)?0.62:1.05); } /* star */
    else if(prof.pat===3){ a=-Math.PI/2+rnd(-0.6,0.6); sp=spd*rnd(0.7,1.2); }             /* fountain */
    else if(prof.pat===4){ a=i*2.39996; sp=spd*(0.3+0.7*i/Math.max(1,n-1)); }             /* spiral */
    else a=rnd(0,Math.PI*2);                                          /* radial */
    parts.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-(prof.pat===3?60:30),life:rnd(0.28,0.55)*(lifeMul||1),t:0,col:(i%5===4?'#ffffff':(i%2?prof.col2:prof.col)),size:irnd(2,5),shape:prof.shape,rot:rnd(0,6.28)});
  }
}
function weaponHitFx(w,x,y,crit){
  if(!w) return;
  var prof=wfxProfile(w), t=w.tier||1;
  if(t<=2){ burstP(x,y,prof,7,155,0.85); return; }
  if(t<=4){ burstP(x,y,prof,13,205,1); return; }
  if(t===5){
    burstP(x,y,prof,17,240,1.1); vring(x,y,prof.col,118);
    for(var i5=0;i5<3;i5++){ if(parts.length<455) parts.push({x:x+rnd(-16,16),y:y+rnd(-12,12),vx:rnd(-24,24),vy:rnd(-34,-8),life:0.5,t:0,col:prof.col2,size:irnd(9,14),shape:'orb'}); }
    return;
  }
  /* tier 6 spectacle */
  burstP(x,y,prof,26,305,1.3);
  vring(x,y,prof.col,175); vring(x,y,'#ffffff',235); if(crit) vring(x,y,prof.col2,140);
  for(var i6=0;i6<7;i6++){ if(parts.length<455) parts.push({x:x+rnd(-26,26),y:y+8,vx:rnd(-30,30),vy:rnd(-400,-240),life:rnd(0.4,0.7),t:0,col:(i6%2?prof.col2:prof.col),size:irnd(3,6),shape:prof.shape,rot:rnd(0,6.28)}); }
  wflash={col:prof.col,t:0.13};
}
/* v2.0: tsParticles engine layer on top of every weapon hit — same WFX
   profile, but engine motion (per-element gravity, twinkle, spin, fade).
   Tier scales the emission; a 6-star crit also rains sparks across the
   whole screen. No-op when the engine failed to load (see TSFX). */
function weaponHitTs(w,x,y,crit){
  if(!w) return;
  var prof=wfxProfile(w), t=w.tier||1;
  if(t<=2) tsSpawn(x,y,prof,5,{spd:150});
  else if(t<=4) tsSpawn(x,y,prof,10,{spd:215});
  else if(t===5) tsSpawn(x,y,prof,16,{spd:265});
  else {
    tsSpawn(x,y,prof,30,{spd:335,life:0.8});
    tsSpawn(x,y,prof,12,{spd:120,life:1.05,gravity:-95,shape:'star'});
    if(crit){ for(var k=0;k<9;k++) tsSpawn(camX+rnd(50,W-50),rnd(36,190),prof,2,{spd:90,life:0.9,gravity:60}); }
  }
}

/* Weapon FX resolved on a successful hit (melee or projectile). Kept mechanic-
   based (chains, AoE, control) rather than raw multipliers, per balance pass. */
function aoeDamage(x,y,radius,mul,except,dir){
  enemies.forEach(function(o){
    if(o.gone||o===except) return;
    var cx=o.x+o.w/2, cy=o.y+o.h/2, ddx=cx-x, ddy=cy-y;
    if(ddx*ddx+ddy*ddy<radius*radius) damageEnemy(o,Math.max(1,Math.round(effAtk()*mul*rnd(0.85,1.1))),false,dir||P.face);
  });
}
function chainLightning(from,mul){
  var best=null,bd=190;
  enemies.forEach(function(o){ if(o.gone||o===from) return; var d=Math.abs((o.x+o.w/2)-(from.x+from.w/2))+Math.abs((o.y)-(from.y)); if(d<bd){bd=d;best=o;} });
  if(best){ parts.push({x:(from.x+from.w/2+best.x+best.w/2)/2,y:(from.y+best.y)/2-6,vx:0,vy:0,life:0.18,t:0,col:'#ffe97a',size:22,trail:true});
    floatText(best.x+best.w/2,best.y-20,'⚡Chain Lightning','#ffe97a'); damageEnemy(best,Math.max(1,Math.round(effAtk()*mul)),false,P.face); }
}
function applyWeaponFx(w,e,dmg,dir,sx,sy){
  if(!w) return;
  /* v6 flourish: 5-6 star weapons burst brighter on every effect trigger;
     6-star adds a shock ring. Visual only — damage paths unchanged. */
  var _tier=w.tier||1;
  if(_tier>=5){ burst(sx,sy,w.col||'#ffffff',_tier>=6?17:11,250); burst(sx,sy,'#ffffff',_tier>=6?6:3,170); if(_tier>=6) vring(sx,sy,w.col||'#ffd93d',125); }
  switch(w.fx){
    case 'siphon': P.hp=Math.min(P.maxHp,P.hp+dmg*0.06); break;
    case 'double': if(srand()<0.25){ floatText(e.x+e.w/2,e.y-24,'Shadow Strike!','#c77dff'); setTimeout(function(){ if(!e.gone) damageEnemy(e,Math.round(dmg*0.6),false,dir); },90); } break;
    case 'break': if(e.maxHp>=90){ e.hp-=Math.round(dmg*0.3); floatText(e.x+e.w/2,e.y-24,'Army Breaker +30%','#f28a4a'); } break;
    case 'execute': if(e.hp>0&&e.hp<e.maxHp*0.3){ e.hp-=Math.round(dmg*0.45); floatText(e.x+e.w/2,e.y-24,'Execution +45%','#ff6b7a'); } break;
    case 'quake': case 'quake2': break; /* handled on swing */
    case 'quake3': /* 6-star greatsword: break + execute on top of the quakes */
      if(e.maxHp>=90){ e.hp-=Math.round(dmg*0.3); floatText(e.x+e.w/2,e.y-24,'Army Breaker +30%','#f28a4a'); }
      if(e.hp>0&&e.hp<e.maxHp*0.3){ e.hp-=Math.round(dmg*0.45); floatText(e.x+e.w/2,e.y-32,'Execution +45%','#ff6b7a'); }
      break;
    case 'triplefire': /* 6-star bow: fire rider on each arrow */
      e.hp-=5; burst(e.x+e.w/2,e.y+e.h/2,'#ff9a3c',5,120); floatText(e.x+e.w/2,e.y-24,'🔥 +5','#ff9a3c'); break;
    case 'doomsday': /* 6-star crossbow: explosion + stun chance */
      burst(sx,sy,'#f2c14e',10,170); aoeDamage(sx,sy,52,0.5,e,dir);
      if(srand()<0.2){ e.stunT=Math.max(e.stunT||0,0.7); floatText(e.x+e.w/2,e.y-24,'💫 Stunned!','#bfe8ff'); }
      break;
    case 'genesis': /* 6-star staff: meteor + chain + frost */
      burst(sx,sy,'#ffd93d',16,230); aoeDamage(sx,sy,72,0.55,e,dir); chainLightning(e,0.5);
      e.slowT=Math.max(e.slowT||0,1.2); break;
    case 'frostw': e.slowT=Math.max(e.slowT||0,1.2); break;
    case 'venom': e.hp-=4; e.slowT=Math.max(e.slowT||0,0.7); e.dotT=2; e.dotDmg=2; burst(e.x+e.w/2,e.y+e.h/2,'#7be382',5,110); floatText(e.x+e.w/2,e.y-24,'☠️ Venom +4','#7be382'); break;
    case 'holy': if(srand()<0.3){ P.hp=Math.min(P.maxHp,P.hp+3); floatText(P.x+P.w/2,P.y-20,'✨ Holy Light +3','#fff3b0'); } break;
    case 'emp': chainLightning(e,0.5); if(srand()<0.15){ e.stunT=Math.max(e.stunT||0,0.5); floatText(e.x+e.w/2,e.y-24,'⚡ Pulse Shock Stun!','#ffe14a'); } break;
    case 'fire': e.hp-=5; burst(e.x+e.w/2,e.y+e.h/2,'#ff9a3c',5,120); floatText(e.x+e.w/2,e.y-24,'🔥 +5','#ff9a3c'); break;
    case 'boom': burst(sx,sy,'#f2c14e',10,170); aoeDamage(sx,sy,52,0.5,e,dir); break;
    case 'stun': if(srand()<0.2){ e.stunT=Math.max(e.stunT||0,0.7); floatText(e.x+e.w/2,e.y-24,'💫 Stunned!','#bfe8ff'); } break;
    case 'fireball': burst(sx,sy,'#ff7a3c',12,190); aoeDamage(sx,sy,58,0.45,e,dir); break;
    case 'chain': chainLightning(e,0.55); break;
    case 'meteor': burst(sx,sy,'#ffd93d',16,230); aoeDamage(sx,sy,72,0.55,e,dir); chainLightning(e,0.5); break;
  }
  if(e.hp<=0&&!e.gone) killEnemy(e);
}
function damageEnemy(e,dmg,crit,dir){
  dmg=Math.round(dmg*(1+(P.pierce||0))+(P.burn||0));
  if(P.gamble) dmg=Math.max(1,Math.round(dmg*rnd(0.5,2)));
  if(P.furyLow&&P.hp<P.maxHp*0.3) dmg=Math.round(dmg*1.3);
  if(e.kind==='boss'&&P.bossHunter) dmg=Math.round(dmg*(1+P.bossHunter));
  if(e.maxHp>=90&&P.eliteHunter) dmg=Math.round(dmg*(1+P.eliteHunter));
  if(curW().id==='sp_dragon'&&(e.kind==='boss'||e.kind==='dragonwarrior')) dmg=Math.round(dmg*1.10);
  if(P.poisonHit) dmg+=P.poisonHit;
  if(P.elemRotate){ var em=Math.floor(time/10)%4; if(em===0) dmg+=4; else if(em===1) e.slowT=Math.max(e.slowT||0,1.0); else if(em===2&&srand()<0.2) dmg+=10; else if(em===3) dmg+=3; }
  if(P.comboOn){ P.combo=(P.combo||0)+1; P.comboT=2; dmg=Math.round(dmg*(1+Math.min(0.5,(P.combo-1)*0.01))); }
  if(e.kind==='crab'&&(e.shieldT||0)>0){ dmg=Math.max(1,Math.round(dmg*0.35)); floatText(e.x+e.w/2,e.y-22,'🫧 Shield Mitigation','#7ad7f0'); }
  /* Impact feedback: one punchy hit sound per swing even on multi-hits; crit sounds distinct */
  var nowMs=performance.now();
  if(!P._lastHitSfx||nowMs-P._lastHitSfx>70){ P._lastHitSfx=nowMs; SFX.hitClass(curW().type,crit); if(crit) shake=Math.max(shake,4); }
  if(P.frost) e.slowT=1.2;
  if(P.thunder&&srand()<0.2){ dmg+=12; floatText(e.x+e.w/2,e.y-22,'⚡Lightning Strike +12','#ffe97a'); burst(e.x+e.w/2,e.y,'#ffe97a',6,140); }
  /* Strong knockback pushes mobs out of contact range so kills no longer require trading HP */
  e.hp-=dmg; e.flash=0.12; e.vx=(dir||P.face)*(crit?540:420); if(e.kind==='bat'||e.kind==='ghost'||e.kind==='imp') e.vy=-90;
  if(crit&&pfxOn()){ pfxCrit(e,dmg); } else { floatText(e.x+e.w/2+rnd(-8,8),e.y-6,(crit?'Crit ':'')+dmg,crit?'#ffd93d':'#fff'); }
  var _wfx=curW().fx, _ecol=e.col;
  if(_wfx==='fire'||_wfx==='fireball'||_wfx==='triplefire') _ecol='#ff7a3c';
  else if(_wfx==='frostw') _ecol='#aee9ff';
  else if(_wfx==='chain'||_wfx==='emp') _ecol='#ffe14a';
  else if(_wfx==='venom') _ecol='#7be382';
  else if(_wfx==='holy') _ecol='#fff3b0';
  else if(_wfx==='meteor'||_wfx==='genesis') _ecol='#ffd93d';
  else if(_wfx==='phantom'||_wfx==='phantom2') _ecol='#c77dff';
  burst(e.x+e.w/2,e.y+e.h/2,_ecol,crit?15:8,195); burst(e.x+e.w/2,e.y+e.h/2,'#ffffff',crit?5:2,135);
  if(crit) vring(e.x+e.w/2,e.y+e.h/2,'#ffd93d',95);
  if(pfxOn()){ pfxHit(curW(),e,crit); } else { weaponHitFx(curW(),e.x+e.w/2,e.y+e.h/2,crit); weaponHitTs(curW(),e.x+e.w/2,e.y+e.h/2,crit); } /* v2.3: pixelfx layer primary, old layers are the fallback */
  if(P.vamp>0&&P.hp>0) P.hp=Math.min(P.maxHp,P.hp+P.vamp);
  if(P.cloneChance>0&&srand()<P.cloneChance&&e.hp>0&&!e.gone){ var cdmg=Math.round(dmg*0.5); setTimeout(function(){ if(!e.gone){ e.hp-=cdmg; e.flash=0.12; floatText(e.x+e.w/2,e.y-30,'👥 Clone '+cdmg,'#c9d6ff'); burst(e.x+e.w/2,e.y+e.h/2,'#8fa8ff',5,120); if(e.hp<=0) killEnemy(e); } },110); }
  if(e.hp<=0) killEnemy(e);
}
function killEnemy(e){
  var _gpPrev=_genPhase; _genPhase=true; /* drops are generation-side rolls: GEN stream */
  e.gone=true; kills++; totalKillsRun++; SFX.die();
  if(e.kind==='fireslime'){ /* 死亡小爆炸 */
    burst(e.x+e.w/2,e.y+e.h/2,'#ff7a3c',16,220); floatText(e.x+e.w/2,e.y-16,'💥 Explosion!','#ff9a3c');
    if(Math.abs((P.x+P.w/2)-(e.x+e.w/2))<96&&Math.abs((P.y+P.h/2)-(e.y+e.h/2))<105) hurtPlayer(Math.round(e.atk*0.8));
  }
  if(pfxOn()){ pfxDeath(e); } else { burst(e.x+e.w/2,e.y+e.h/2,e.col,16,220); burst(e.x+e.w/2,e.y+e.h/2,'#ffffff',6,120); }
  if(P.killEnergy>0){ if(P.shieldMax>0&&P.shield<P.shieldMax) P.shield=Math.min(P.shieldMax,P.shield+P.killEnergy); else P.hp=Math.min(P.maxHp,P.hp+P.killEnergy); }
  if(P.killCounter) coins+=1;
  if(hasSpecial('bloodRuby')&&P.hp>0) P.hp=Math.min(P.maxHp,P.hp+2);
  if(P.growthSword){ P.killStacks=(P.killStacks||0)+1; if(P.killStacks%10===0){ P.atk+=1; floatText(P.x+P.w/2,P.y-24,'🌱 Growing Sword Intent: ATK +1','#7CFC9A'); } }
  gainXp(e.xp);
  var cn=Math.round(e.coin*P.goldMul*rnd(0.8,1.3));
  for(var i=0;i<Math.min(cn,10);i++) items.push({type:'coin',x:e.x+e.w/2+rnd(-14,14),y:e.y,vx:rnd(-90,90),vy:rnd(-260,-120),t:0});
  var luck=P.luck||0;
  if(srand()<0.08) items.push({type:'hpotion',x:e.x+e.w/2,y:e.y-6,vx:rnd(-40,40),vy:-200,t:0}); /* small HP potion: 8% */
  if(srand()<0.12+luck*0.3) items.push({type:'heart',x:e.x+e.w/2,y:e.y-6,vx:rnd(-40,40),vy:-200,t:0});
  else if(srand()<0.05+luck*0.15) items.push({type:'potion',x:e.x+e.w/2,y:e.y-6,vx:rnd(-40,40),vy:-200,t:0});
  else if(srand()<0.08) items.push({type:'star',x:e.x+e.w/2,y:e.y-6,vx:rnd(-40,40),vy:-200,t:0});
  if(e.kind==='boss'){ showBanner('🏆 Boss Defeated! The portal is open'); burst(e.x+e.w/2,e.y+e.h/2,'#ffd93d',36,300); storyBossDown(e); }
  /* weapon drops are RARE now (user feedback: drops every stage made the game
     too easy): normal mobs ~3%, boss 65%. Chests and the boss shop are the
     main weapon sources; normal-drop tiers cap at 5 stars. */
  var wDrop = e.kind==='boss' ? (srand()<(gameMode==='nightmare'?1:0.65)) : (srand()<((gameMode==='endless'?0.05:0.03)+(P.luck||0)*0.05));
  if(wDrop) items.push({type:'weapon',wid:rollWeaponId(),x:e.x+e.w/2,y:e.y-8,vx:rnd(-50,50),vy:-230,t:0});
  checkPortal();
  _genPhase=_gpPrev;
}
function gainXp(v){
  P.xp+=Math.round(v*(P.xpMul||1));
  while(P.xp>=P.xpNext){ P.xp-=P.xpNext; levelUp(); }
  syncMeta();
}
function levelUp(){
  P.lv++; P.xpNext=Math.round(P.xpNext*1.45); P.atk+=2; P.maxHp+=8; P.hp=Math.min(P.maxHp,P.hp+20);
  syncMeta();
  SFX.up(); showBanner('⬆️ Leveled up to '+P.lv+' ! ATK +2, HP +8 (level is kept and does not reset on death)');
  burst(P.x+P.w/2,P.y,'#2ed573',18,200);
}
function breakTomb(t){
  if(t.gone) return; t.gone=true;
  burst(t.x+t.w/2,t.y+t.h/2,'#9aa3b2',13,190); burst(t.x+t.w/2,t.y+t.h/2,'#5f6b7a',8,140);
  var heal=Math.max(1,Math.round(P.maxHp*0.04));
  P.hp=Math.min(P.maxHp,P.hp+heal);
  floatText(t.x+t.w/2,t.y-16,'🪦 +'+heal+' HP','#7CFC9A'); SFX.tombBreak();
}
function checkPortal(){
  var alive=enemies.some(function(e){return !e.gone});
  if(!alive&&portal&&!portal.active){ portal.active=true; SFX.portal(); showBanner('✨ All monsters cleared! Enter the portal to finish the stage (follow the skyward beam of light / the arrow at the screen edge)'); burst(portal.x+22,portal.y+27,'#7dd3fc',20,160); }
}

/* ---------- chests ----------
   Random chests: wood / silver / gold. Contents roll between coins, an
   upgrade item (applied immediately), or a weapon (goes through the normal
   pickup choice). Gold chests skew to weapons and can roll 6-star. */
function chestKind(){ var r=srand(); var g=hasSpecial('luckyCoinS')?0.15:0.08, sl=hasSpecial('luckyCoinS')?0.44:0.32; return r<g?'gold':(r<sl?'silver':'wood'); }
function chestLabel(k){ return k==='gold'?'Golden Chest':(k==='silver'?'Silver Chest':(k==='puzzle'?'Puzzle Chest':'Wooden Chest')); }
function rollChestUpgrade(){
  var pool=UPGRADES.filter(function(u){ return !upBlocked(u); });
  if(!pool.length) return null;
  var weighted=[]; pool.forEach(function(u){ var w=u.rare==='e'?1:(u.rare==='r'?3:6); for(var i=0;i<w;i++) weighted.push(u); });
  return pick(weighted);
}
var pendingChestExtra=null; /* 宝箱精通额外抽取排队：首抽开出武器时，等选槽界面关闭后再抽 */
/* One full chest reward draw: special-equipment roll (gold only), then
   weapon / upgrade / coins by the chest kind's weights. Curse-key coin
   doubling lives inside the coin branches, so every draw gets it. */
function drawChestReward(c,cxp,cyp){
  /* v2.0 puzzle chests: coins / upgrade items ONLY — never weapons, so the
     drop economy (chests & boss shop own weapon drops) stays untouched. */
  if(c.kind==='puzzle'){
    var _gpz=_genPhase; _genPhase=true;
    if(srand()<0.45){
      var _pu=rollChestUpgrade();
      if(_pu){ _pu.apply(P); showBanner('🧩 The puzzle chest yields an item:'+_pu.icon+' '+_pu.name+'（'+_pu.desc+'）'); burst(cxp,cyp-14,'#c9a8ff',12,150); _genPhase=_gpz; return; }
    }
    var _pamt=irnd(60,120)*(P.curseKey?2:1); coins+=_pamt; try{ SFX.coin(); }catch(e){}
    floatText(cxp,cyp-16,'+'+_pamt+' 🪙','#ffd93d');
    showBanner('🧩 The puzzle chest yields Coins +'+_pamt+' 🪙');
    _genPhase=_gpz; return;
  }
  /* special equipment: boss gold chests only, very low odds, unowned only */
  if(c.kind==='gold'&&srand()<(gameMode==='nightmare'?0.30:(gameMode==='endless'?0.10:0.06))){
    var un=SPECIALS.filter(function(sp){ return !specialsOwned[sp.id]; });
    if(un.length){ var gsp=pick(un); grantSpecial(gsp.id); showBanner('🎁✨ The Golden Chest yields special equipment:'+gsp.icon+' '+gsp.name+'（'+gsp.desc+'）'); updateHUD(); return; }
    coins+=300; showBanner('🎁 Special equipment set complete; the golden chest is converted into 300 🪙'); updateHUD(); return;
  }
  var roll=srand();
  var wChance=c.kind==='gold'?0.5:(c.kind==='silver'?0.3:0.15);
  var iChance=c.kind==='gold'?0.25:(c.kind==='silver'?0.35:0.3);
  if(roll<wChance){
    var wid;
    if(gameMode==='nightmare') wid=rollWeaponOfTier(6); /* nightmare: chest weapons are 6-star too */
    else if(c.kind==='gold'&&(stage>=6&&srand()<(gameMode==='endless'?0.35:0.22))) wid=rollWeaponOfTier(6);
    else if(c.kind==='gold') wid=rollWeaponOfTier(clamp(weaponTierByStage()+(srand()<0.5?1:0),1,5));
    else if(c.kind==='silver') wid=rollWeaponId();
    else wid=rollWeaponOfTier(clamp(weaponTierByStage()-(srand()<0.5?1:0),1,5));
    showBanner('🎁 '+chestLabel(c.kind)+'Weapon obtained:'+(WMAP[wid]?WMAP[wid].name:''));
    openWeaponPickup(wid);
  } else if(roll<wChance+iChance){
    var u=rollChestUpgrade();
    if(u){ u.apply(P); showBanner('🎁 '+chestLabel(c.kind)+'Yields an item:'+u.icon+' '+u.name+'（'+u.desc+'）'); burst(cxp,cyp-14,'#7CFC9A',10,130); }
    else { var fb=(c.kind==='gold'?90:(c.kind==='silver'?55:30))*(P.curseKey?2:1); coins+=fb; showBanner('🎁 '+chestLabel(c.kind)+'Yields Coins +'+fb+' 🪙'+(P.curseKey?'(Cursed Key doubled)':'')); }
  } else {
    var amt=(c.kind==='gold'?irnd(70,130):(c.kind==='silver'?irnd(35,70):irnd(15,35)))*(P.curseKey?2:1);
    coins+=amt; SFX.coin();
    floatText(cxp,cyp-16,'+'+amt+' 🪙','#ffd93d');
    showBanner('🎁 '+chestLabel(c.kind)+'Yields Coins +'+amt+' 🪙');
  }
}
function openChest(c){
  var _gpPrev2=_genPhase; _genPhase=true;
  var cxp=c.x+c.w/2, cyp=c.y+8;
  burst(cxp,cyp,c.kind==='gold'?'#ffd93d':(c.kind==='silver'?'#dfe8ff':'#d9a45a'),18,200); SFX.pickupW();
  drawChestReward(c,cxp,cyp);
  if(pfxOn()){ pfxSpawn('pickups/collect-burst',cxp,cyp+18,{}); if(c.kind==='gold') pfxSpawn('pickups/power-star',cxp,cyp+18,{}); else if(c.kind==='silver') pfxSpawn('pickups/coin-spin',cxp,cyp+18,{}); }
  /* 宝箱精通：每次开箱必定再完整抽取一次（与首抽完全相同的权重与规则）。
     若首抽开出武器、选槽界面已打开，额外抽取排队到界面关闭后再执行，
     避免第二次武器抽取被界面状态吞掉。 */
  if(P.chestMastery){
    floatText(cxp,cyp-34,'🎁 Chest Mastery: one extra draw!','#ffd93d');
    if(state==='play') drawChestReward(c,cxp,cyp);
    else pendingChestExtra=c.kind;
  }
  updateHUD();
  _genPhase=_gpPrev2;
}
function flushChestExtra(){
  if(!pendingChestExtra) return;
  var kind=pendingChestExtra; pendingChestExtra=null;
  drawChestReward({kind:kind},P.x+P.w/2,P.y);
  updateHUD();
}

/* ---------- telegraphed warnings + boss skills ----------
   Warns are ground/air telegraphs (red circle that fills up); when the timer
   completes the strike lands — damage only if the player is still inside.
   Boss skills rotate through each boss's 3 signature moves; every move uses
   big visuals (warns, rings, screen flash, barrages) far beyond mob scale. */
function addWarn(x,y,r,dur,kind,dmg){ warns.push({x:x,y:y,r:r,t:0,dur:dur,kind:kind,dmg:dmg}); }
function fireE(kind,x,y,vx,vy,r,dmg,extra){ var s={kind:kind,x:x,y:y,vx:vx,vy:vy,r:r,dmg:dmg}; if(extra){ for(var k in extra) s[k]=extra[k]; } eshots.push(s); }
function summonKind(kind,x,cap){
  var c=0; enemies.forEach(function(o){ if(!o.gone&&o.kind!=='boss') c++; });
  if(c>=(cap||22)) return;
  spawnEnemy(kind,x); var ne=enemies[enemies.length-1];
  if(ne){ ne.y=GROUND-ne.h; burst(ne.x+ne.w/2,ne.y+ne.h/2,'#b26bff',12,150); }
}
function bossSkill(e,dx,adx){
  var cx=e.x+e.w/2, dir=Math.sign(dx)||1, dmgS=Math.round(e.atk*0.85), idx=(e.skillIdx||0)%3; e.skillIdx=(e.skillIdx||0)+1;
  var px=P.x+P.w/2;
  shake=Math.max(shake,3);
  if(e.bossId===1){
    if(idx===0){ e.vy=-900; e.vx=dir*420; e.slamLand=true; floatText(cx,e.y-16,'💥 Giant Bounce Crush!','#ffd93d'); }
    else if(idx===1){ summonKind('slime',e.x-120,24); summonKind('slime',e.x+e.w+60,24); floatText(cx,e.y-16,'🫧 Split into mini slimes!','#7be382'); }
    else { for(var i=0;i<6;i++) fireE('acid',cx+rnd(-190,190),e.y-140,rnd(-30,30),30,6,dmgS); floatText(cx,e.y-16,'🌧️ Slime Rain!','#7be382'); }
  } else if(e.bossId===2){
    if(idx===0){ summonKind('skeleton',e.x-135,24); summonKind('skeleton',e.x+e.w+75,24); floatText(cx,e.y-16,'💀 Summon skeleton soldiers!','#e8e8e2'); }
    else if(idx===1){ for(var b=-2;b<=2;b++) fireE('bone',cx,e.y+14,dir*330,b*46,7,dmgS); floatText(cx,e.y-16,'🦴 Bone Spear Array!','#e8e8e2'); }
    else { rings.push({x:cx,y:e.y+e.h/2,r:12,maxR:210,col:'#b26bff',dmg:Math.round(e.atk*0.9),done:false}); bossFlash=0.5; bossFlashCol='#12081f'; floatText(cx,e.y-16,'🌑 Domain of the Dead!','#b26bff'); }
  } else if(e.bossId===3){
    if(idx===0){ for(var wI=-1;wI<=1;wI++) addWarn(px+wI*110,GROUND,52,0.85,'lava',Math.round(e.atk*1.05)); floatText(cx,e.y-16,'🌋 Magma Eruption Pillars!','#ff7a3c'); }
    else if(idx===1){ for(var f=0;f<6;f++) fireE('bossfire',cx+rnd(-220,220),e.y-160,rnd(-25,25),26,7,dmgS); floatText(cx,e.y-16,'☄️ Fireball Rain!','#ff7a3c'); }
    else { rings.push({x:cx,y:GROUND,r:12,maxR:185,col:'#ff5a1e',dmg:Math.round(e.atk*0.95),done:false,ground:true}); floatText(cx,e.y-16,'🔥 Ground Magma Zone!','#ff5a1e'); }
  } else if(e.bossId===4){
    if(idx===0){ fireE('slash',cx,e.y+20,dir*380,0,11,Math.round(e.atk*1.0)); fireE('slash',cx,e.y+40,dir*330,0,10,Math.round(e.atk*0.9)); floatText(cx,e.y-16,'🦀 Giant Pincer Sweep!','#7ad7f0'); }
    else if(idx===1){ for(var wJ=-1;wJ<=1;wJ++) addWarn(px+wJ*100,GROUND,50,0.85,'water',Math.round(e.atk*1.0)); floatText(cx,e.y-16,'🌊 Skyward Water Pillars!','#7ad7f0'); }
    else { e.vortexT=1.15; floatText(cx,e.y-16,'🌀 Vortex Pull!','#7ad7f0'); burst(cx,e.y+e.h/2,'#7ad7f0',18,200); }
  } else if(e.bossId===5){
    if(idx===0){ for(var sI=-3;sI<=3;sI++) fireE('iceshard',cx,e.y+10,dir*300+sI*36,sI*40,6,dmgS); floatText(cx,e.y-16,'❄️ Icicle Storm!','#aee9ff'); }
    else if(idx===1){ rings.push({x:cx,y:e.y+e.h/2,r:12,maxR:195,col:'#aee9ff',dmg:Math.round(e.atk*0.85),done:false}); if(adx<190){ P.webT=Math.max(P.webT,1.25); floatText(px,P.y-18,'🧊 Frozen Domain!','#aee9ff'); } }
    else { summonKind('icefairy',e.x-135,24); summonKind('icefairy',e.x+e.w+75,24); floatText(cx,e.y-16,'🔷 Ice Crystal Clones!','#aee9ff'); }
  } else if(e.bossId===6){
    if(idx===0){ e.x=clamp(P.x-dir*165,10,worldW-e.w-10); e.y=GROUND-e.h; fireE('slash',e.x+e.w/2,e.y+18,dir*360,0,9,dmgS); bossFlash=0.4; bossFlashCol='#0a0618'; burst(e.x+e.w/2,e.y+e.h/2,'#5a3fd1',16,200); floatText(e.x+e.w/2,e.y-16,'🗡️ Shadow Ambush!','#b26bff'); }
    else if(idx===1){ bossFlash=0.95; bossFlashCol='#07040f'; for(var dI=0;dI<4;dI++) fireE('shadowbolt',cx,e.y+8+rnd(-8,16),dir*rnd(200,290),rnd(-26,26),7,dmgS); floatText(cx,e.y-16,'🌚 Full-Screen Dark Veil!','#b26bff'); }
    else { summonKind('assassin',e.x-135,24); summonKind('assassin',e.x+e.w+75,24); floatText(cx,e.y-16,'👥 Shadow Clone Siege!','#b26bff'); }
  } else if(e.bossId===7){
    if(idx===0){ for(var mI=0;mI<6;mI++) fireE('missile',cx+rnd(-40,40),e.y-10,dir*rnd(120,240)+ (mI-2.5)*30,-260,6,dmgS); floatText(cx,e.y-16,'🚀 Missile Barrage!','#f2c14e'); }
    else if(idx===1){ for(var lI=-1;lI<=1;lI++) addWarn(px+lI*105,GROUND,48,0.8,'laser',Math.round(e.atk*1.05)); floatText(cx,e.y-16,'🔆 Laser Matrix!','#f2c14e'); }
    else { e.phase=2; e.phaseT=0.65; e.vx=dir*540; floatText(cx,e.y-16,'⚙️ Overload Charge!','#f2c14e'); shake=Math.max(shake,6); }
  } else if(e.bossId===8){
    if(idx===0){ for(var tI=-1;tI<=2;tI++) addWarn(px+tI*95+rnd(-16,16),GROUND,50,0.8,'thunder',Math.round(e.atk*1.05)); floatText(cx,e.y-16,'⚡ Multi-Strike Lightning!','#ffe97a'); }
    else if(idx===1){ for(var rI=-2;rI<=2;rI++) fireE('thunderbolt',cx,e.y+16,dir*340,rI*42,6,dmgS); floatText(cx,e.y-16,'🐉 Lightning Breath!','#ffe97a'); }
    else { rings.push({x:cx,y:e.y+e.h/2,r:12,maxR:200,col:'#ffe97a',dmg:Math.round(e.atk*0.9),done:false}); bossFlash=0.45; bossFlashCol='#23233f'; floatText(cx,e.y-16,'🌩️ Thundercloud Domain!','#ffe97a'); }
  } else if(e.bossId===9){
    if(idx===0){ rings.push({x:cx,y:e.y+e.h/2,r:12,maxR:180,col:'#ff9ecb',dmg:Math.round(e.atk*0.85),done:false}); for(var pI=0;pI<6;pI++) fireE('petal',cx,e.y+14,Math.cos(pI*1.05)*230,Math.sin(pI*1.05)*120,5,dmgS); floatText(cx,e.y-16,'🌸 Petal Tornado!','#ff9ecb'); }
    else if(idx===1){ summonKind('sakura',e.x+e.w+90,24); e.x=clamp(e.x+rnd(-260,260),10,worldW-e.w-10); burst(cx,e.y+e.h/2,'#ff9ecb',16,180); floatText(cx,e.y-16,'🎭 Illusion Substitute!','#ff9ecb'); }
    else { for(var bI=0;bI<10;bI++) fireE('petal',cx,e.y+rnd(0,26),dir*rnd(180,330),rnd(-95,95),5,dmgS); floatText(cx,e.y-16,'🌸 Full-Screen Petal Barrage!','#ff9ecb'); }
  } else if(e.bossId===10){
    if(idx===0){ for(var sI2=-2;sI2<=2;sI2++) addWarn(px+sI2*92+rnd(-14,14),GROUND,50,0.85,'thunder',Math.round(e.atk*1.05)); floatText(cx,e.y-16,'☄️ Meteor Rain!','#8ac4ea'); }
    else if(idx===1){ e.vortexT=1.25; rings.push({x:cx,y:e.y+e.h/2,r:12,maxR:205,col:'#8ac4ea',dmg:Math.round(e.atk*0.9),done:false}); bossFlash=0.5; bossFlashCol='#0a1428'; floatText(cx,e.y-16,'🌀 Gravity Collapse!','#8ac4ea'); }
    else { for(var sI3=-2;sI3<=2;sI3++) fireE('starshot',cx,e.y+14,dir*320,sI3*46,6,dmgS); floatText(cx,e.y-16,'✦ Stardust Breath!','#ffe97a'); }
  } else if(e.bossId===11){
    if(idx===0){ for(var mI2=-1;mI2<=1;mI2++) addWarn(px+mI2*105,GROUND,48,0.8,'laser',Math.round(e.atk*1.05)); floatText(cx,e.y-16,'🌘 Lunar Eclipse Rays!','#c77dff'); }
    else if(idx===1){ summonKind('butterfly',e.x-135,24); summonKind('butterfly',e.x+e.w+75,24); e.x=clamp(e.x+rnd(-240,240),10,worldW-e.w-10); burst(cx,e.y+e.h/2,'#c77dff',16,180); floatText(cx,e.y-16,'🎭 Dream Clone!','#c77dff'); }
    else { rings.push({x:cx,y:e.y+e.h/2,r:12,maxR:195,col:'#c77dff',dmg:Math.round(e.atk*0.9),done:false}); if(adx<200){ P.webT=Math.max(P.webT,1.3); floatText(px,P.y-18,'🕸️ Dream Cage!','#c77dff'); } bossFlash=0.5; bossFlashCol='#140a24'; floatText(cx,e.y-16,'🌙 Dream Cage!','#c77dff'); }
  } else if(e.bossId===12){
    if(idx===0){ for(var vI=-1;vI<=1;vI++) addWarn(px+vI*100,GROUND,54,0.9,'void',Math.round(e.atk*1.1)); floatText(cx,e.y-16,'🕳️ Void Rift!','#b26bff'); }
    else if(idx===1){ for(var dJ=0;dJ<3;dJ++) fireE('slash',cx,e.y+12+dJ*16,dir*(330+dJ*36),(dJ-1)*26,10,dmgS); floatText(cx,e.y-16,'⚔️ Dimension Slash!','#b26bff'); }
    else { summonKind('voidwalker',e.x-150,24); summonKind('voidwalker',e.x+e.w+90,24); floatText(cx,e.y-16,'👁️ Summon Void Walkers!','#b26bff'); }
  } else {
    for(var gI=-1;gI<=1;gI++) fireE('bossfire',cx,e.y+8,dir*250+gI*55,-50+gI*35,7,dmgS);
  }
}

/* ---------- update ---------- */
var last=0;
function loop(ts){
  requestAnimationFrame(loop);
  var dt=Math.min(0.033,(ts-last)/1000||0.016); last=ts; time+=dt;
  if(state==='play'&&!cineActive&&!_dlgFreeze) update(dt);
  draw();
}
requestAnimationFrame(loop);

function phys(ent,dt,oneWay){
  ent.vy+=2250*dt; if(ent.vy>1230) ent.vy=1230;
  ent.x+=ent.vx*dt; ent.y+=ent.vy*dt;
  ent.onGround=false;
  for(var i=0;i<platforms.length;i++){
    var pl=platforms[i];
    if(ent.x+ent.w>pl.x&&ent.x<pl.x+pl.w){
      var prevBottom=ent.y+ent.h-ent.vy*dt;
      if(ent.vy>=0&&prevBottom<=pl.y+21&&ent.y+ent.h>=pl.y){
        ent.y=pl.y-ent.h; ent.vy=0; ent.onGround=true;
      }
    }
  }
  if(ent.x<0) ent.x=0; if(ent.x>worldW-ent.w) ent.x=worldW-ent.w;
  if(ent.y>H+200){ ent.y=GROUND-ent.h; ent.vy=0; }
}

function update(dt){
  processPathQueue(); /* [3] at most 3 A* computations per frame */
  /* player move */
  var mv=moveInput();
  var dashing=P.dashT>0;
  if(dashing){ P.dashT-=dt; P.vx=P.face*P.dashPow; spawnTrail(); }
  else if(mv!==0){ P.face=mv; var _pushMul=(P._pushing&&mv===P._pushing)?0.55:1; P.vx=mv*P.speed*(P.webT>0?0.45:1)*(P._spdMul||1)*_pushMul; } /* v2.0: puddle / snow / boost-ring speed factor; hauling a stone block (P._pushing set by the block solver in updateInteractives) caps speed at x0.55 — the solver moves the block by exactly the player's penetration, so man and stone stay glued together */
  else P.vx*=Math.pow(0.0001,dt); // quick stop
  /* ===== v1.8 locomotion anim state: the run-cycle phase advances with
     ACTUAL distance travelled (stride frequency follows speed, per-character
     runFreq), each half-cycle plants a footstep-dust puff in the theme's
     ground colour, and a hard stop after a real run stamps _stopAt so
     drawPlayer can play the 1-2 frame braking squash. Dust is skipped when
     the FX budget is degraded (fxMul low / particle cap near). ===== */
  if(P.onGround&&Math.abs(P.vx)>36){
    var _phPrev=P._runPhase||0, _anF=(CHAR_ANIM[activeCharId()]||{}).runFreq||1;
    P._runPhase=_phPrev+Math.abs(P.vx)*dt*0.050*_anF;
    if(Math.floor(_phPrev/Math.PI)!==Math.floor(P._runPhase/Math.PI)&&fxMul()>0.45&&parts.length<432){
      var _dst=THEMES[themeIdx()], _dcid=activeCharId();
      parts.push({x:P.x+P.w/2-P.face*rnd(2,9),y:P.y+P.h-2,vx:-P.face*rnd(12,42),vy:rnd(-52,-16),life:rnd(0.2,0.38),t:0,col:(_dcid==='hero4'?'#c9f7dc':(_dcid==='hero5'?'#ffc9a3':_dst.groundTop)),size:(_dcid==='hero3'?4:3)});
      if(_dcid==='hero3'&&parts.length<436) parts.push({x:P.x+P.w/2+P.face*rnd(0,8),y:P.y+P.h-2,vx:P.face*rnd(8,30),vy:rnd(-40,-12),life:0.3,t:0,col:_dst.ground,size:3});
    }
    if(Math.abs(P.vx)>185) P._wasRun=true;
  } else if(P.onGround&&P._wasRun&&Math.abs(P.vx)<=36){ P._wasRun=false; P._stopAt=time; }
  if(jumpQueued){
    jumpQueued=false;
    if(P.onGround||P.jumps<P.maxJumps-0){ /* handled below */ }
    if(P.onGround){ P.vy=-960; P.jumps=1; P.onGround=false; SFX.jump(); burst(P.x+P.w/2,P.y+P.h,'#ffffff',4,70); }
    else if(P.jumps<P.maxJumps){ P.vy=-885; P.jumps++; SFX.jump(); burst(P.x+P.w/2,P.y+P.h,'#aee9ff',7,90); }
  }
  if(P.onGround) P.jumps=0;
  if(dashQueued){ dashQueued=false;
    if(P.dashCd<=0&&!dashing){ P.dashT=0.16; P.dashCd=P.dashCdMax; P.invuln=Math.max(P.invuln,0.2); beep(500,0.08,'sawtooth',0.03,-260); }
    else if(P.airDash&&!P.onGround&&!P.airDashed&&!dashing){ P.airDashed=true; P.dashT=0.16; P.invuln=Math.max(P.invuln,0.2); beep(500,0.08,'sawtooth',0.03,-260); floatText(P.x+P.w/2,P.y-18,'🌪️ Aerial Dash!','#aee9ff'); } }
  P.dashCd=Math.max(0,P.dashCd-dt); P.invuln=Math.max(0,P.invuln-dt);
  P.skillCd=Math.max(0,(P.skillCd||0)-dt);
  if(skillQueued){ skillQueued=false; castSkill(); }
  if(P.rainN>0){ P.rainT-=dt; if(P.rainT<=0){ P.rainT=0.09; P.rainN--;
    var _rx=P.x+P.w/2+P.face*rnd(70,430), _rt=null;
    enemies.forEach(function(e){ if(!e.gone&&Math.abs((e.x+e.w/2)-_rx)<95) _rt=e; });
    if(_rt) _rx=_rt.x+_rt.w/2;
    aoeDamage(_rx,GROUND-46,88,0.6,null,P.face);
    burst(_rx,GROUND-52,'#ff9a3c',14,240); burst(_rx,GROUND-52,'#ffe97a',7,170); vring(_rx,GROUND-46,'#ff9a3c',95);
    parts.push({x:_rx,y:60,vx:0,vy:520,life:0.32,t:0,col:'#ffd93d',size:6,trail:true});
  } }
  if(P.regen>0) P.hp=Math.min(P.maxHp,P.hp+P.regen*dt);
  if(P.shieldMax>0&&P.shield<P.shieldMax){ P.shieldRegenT+=dt; if(P.shieldRegenT>2.5){ P.shield=Math.min(P.shieldMax,P.shield+4*dt); } }

  /* attack : driven by the equipped weapon. Melee keeps the wide arc
     (reach from weapon class); ranged classes fire real projectiles.
     Damage = (base atk + weapon atk) x class multiplier. */
  if(switchQueued){ switchQueued=false; switchWeapon(); }
  if(P.webT>0) P.webT-=dt;
  if(P.comboT>0){ P.comboT-=dt; if(P.comboT<=0) P.combo=0; }
  if(P.fairy){ P.fairyT-=dt; if(P.fairyT<=0){ P.fairyT=1.1; var fe=null,fd=430; enemies.forEach(function(o){ if(o.gone) return; var dd=Math.abs((o.x+o.w/2)-(P.x+P.w/2)); if(dd<fd){fd=dd;fe=o;} }); if(fe){ shots.push({kind:'magic',x:P.x+P.w/2,y:P.y-16,vx:Math.sign((fe.x+fe.w/2)-(P.x+P.w/2)||1)*470,vy:clamp(((fe.y+fe.h/2)-(P.y-16))*1.6,-130,130),life:0.95,dmg:Math.round(effAtk()*0.4),fx:'',col:'#7CFC9A',hitList:[],pierce:0}); parts.push({x:P.x+P.w/2+14,y:P.y-16,vx:0,vy:0,life:0.25,t:0,col:'#7CFC9A',size:6}); } } }
  if(P.thornAura>0){ P._auraT=(P._auraT||0)+dt; if(P._auraT>=1){ P._auraT=0; enemies.forEach(function(o){ if(!o.gone&&Math.abs((o.x+o.w/2)-(P.x+P.w/2))<126&&Math.abs((o.y+o.h/2)-(P.y+P.h/2))<114) damageEnemy(o,P.thornAura,false,P.face); }); } }
  if(P.onGround) P.airDashed=false;
  if(P.poisonT>0){ P.poisonT-=dt; P._poiT=(P._poiT||0)+dt; if(P._poiT>0.5){ P._poiT=0; if(P.shield>0){ P.shield=Math.max(0,P.shield-2); } else { P.hp-=2; if(P.hp<=0){ P.hp=1; } } floatText(P.x+P.w/2,P.y-20,'☠️ Poisoned','#b6ff7a'); } }
  for(var _psi=pendingShots.length-1;_psi>=0;_psi--){ var _pso=pendingShots[_psi]; _pso.t-=dt; if(_pso.t<=0){ pendingShots.splice(_psi,1); _pso.fn(); } }
  P.atkCd-=dt;
  if((keys[binds.attack]||touch.attack||atkQueued)){
    atkQueued=false;
    if(P.atkCd<=0){
      var w=curW(), wt=WTYPE[w.type];
      P.atkCd=weaponCd(); P.atkAnim=0.20;
      var critBonus=(w.fx==='crit'||w.fx==='phantom2')?0.08:0;
      var baseDmg=Math.round(effAtk()*wt.dmgMul);
      if(activeCharId()==='hero5'&&wt.mode==='proj') baseDmg=Math.round(baseDmg*1.08); /* 炎弓猎手 passive: ranged only */
      if(wt.mode==='melee'){
        P._swingAlt=(P._swingAlt||0)+1; /* light-sword slash direction alternates per swing */
        if(w.type==='great') SFX.heavySwing(); else SFX.swing();
        pfxSwing(w);
        if(P.onGround) P.vx=P.face*Math.max(Math.abs(P.vx),190);
        var reach=wt.range+(P.big?24:0), hbH=P.h+51;
        var hb={x:P.face>0?P.x+P.w-12:P.x-reach+12, y:P.y-24, w:reach, h:hbH};
        P._swingBox=hb; P._swingT=0.12;
        var hitAny=false, kbMul=(w.fx==='knock'||w.fx==='quake2'||w.fx==='quake3')?1.9:1;
        enemies.forEach(function(e){
          if(!e.gone&&overlap(hb,e)){ hitAny=true; var crit=srand()<Math.min(0.6,effCrit()+critBonus); /* batch-3 audit fix: weapon crit bonus now also respects the global 60% crit cap (was 0.68) */ var dmg=Math.round(baseDmg*rnd(0.9,1.15)*(crit?critMul():1)); var kbSave=e.vx; damageEnemy(e,dmg,crit,P.face); e.vx=P.face*Math.abs(e.vx)*kbMul; applyWeaponFx(w,e,dmg,P.face,e.x+e.w/2,e.y+e.h/2); if(w.type==='great'&&!P._pfxSlam){ P._pfxSlam=1; pfxSlam(w,e); } }
        });
        tombs.forEach(function(t){ if(!t.gone&&overlap(hb,t)) breakTomb(t); });
        worldHitMelee(hb); /* v2.0: barrels / torches / cracked wall / statues / lever / crack floors */
        if(!hitAny) SFX.whiff();
        for(var _swp=0;_swp<7;_swp++){ var _sa=-0.9+_swp*0.3; if(parts.length<450) parts.push({x:P.x+P.w/2+P.face*Math.cos(_sa)*72,y:P.y+22+Math.sin(_sa)*56,vx:P.face*rnd(60,150),vy:rnd(-30,30),life:0.22,t:0,col:(_swp%3===2?wfxProfile(w).col2:(w.col||'#ffffff')),size:4,shape:wfxProfile(w).shape,rot:rnd(0,6.28)}); }
        if(w.fx==='quake'||w.fx==='quake2'||w.fx==='quake3'){
          shots.push({kind:'quake',x:P.x+P.w/2+P.face*39,y:GROUND-10,vx:P.face*495,life:0.55,dmg:Math.round(baseDmg*0.55),fx:w.fx,col:'#e0aa3e',hitList:[]});
          if(w.fx==='quake2'||w.fx==='quake3') shots.push({kind:'quake',x:P.x+P.w/2-P.face*39,y:GROUND-10,vx:-P.face*495,life:0.55,dmg:Math.round(baseDmg*0.55),fx:w.fx,col:'#e0aa3e',hitList:[]});
        }
        if(w.fx==='phantom') shots.push({kind:'wave',x:P.x+P.w/2+P.face*45,y:P.y+15,vx:P.face*810,life:0.6,dmg:Math.round(baseDmg*0.7),fx:'',col:'#c77dff',hitList:[]});
        if(w.fx==='phantom2'){ shots.push({kind:'wave',x:P.x+P.w/2+P.face*45,y:P.y+6,vx:P.face*840,vy:-69,life:0.6,dmg:Math.round(baseDmg*0.7),fx:'',col:'#fff3b0',hitList:[]}); shots.push({kind:'wave',x:P.x+P.w/2+P.face*45,y:P.y+27,vx:P.face*840,vy:69,life:0.6,dmg:Math.round(baseDmg*0.7),fx:'',col:'#ffe97a',hitList:[]}); }
        if(P.wave) shots.push({kind:'wave',x:P.x+P.w/2+P.face*45,y:P.y+15,vx:P.face*780,life:0.6,dmg:Math.round(P.atk*0.7*(P.waveMul||1)),fx:'',col:'#aee9ff',hitList:[]});
      } else {
        /* ranged: the projectile leaves at the animation's RELEASE frame —
           bow: nock->draw->release at 65% of the 0.20s anim (0.13s);
           crossbow: short trigger snap at 30% (0.06s); staff: chant->cast
           at 60% (0.12s). Damage/fx are captured at press time; cooldown,
           projectile speed, range and damage numbers are unchanged. */
        var spawnRanged=function(){
          var _pn0=shots.length; pfxRelease(w);
          var mk=function(vxOff,vy,kind){ return {kind:kind,x:P.x+P.w/2+P.face*36,y:P.y+12,vx:P.face*wt.spd+(vxOff||0),vy:vy||0,life:wt.range/wt.spd,dmg:baseDmg,fx:w.fx,col:w.col,hitList:[],wfx:wfxProfile(w),pierce:(w.fx==='pierce1'?1:(w.fx==='pierce2'?2:(w.fx==='pierceAll'||w.fx==='triple'||w.fx==='triplefire'||w.fx==='doomsday'?99:0)))}; };
          if(w.type==='bow'){ SFX.bowShoot();
            if(w.fx==='double2'){ shots.push(mk(0,-26,'arrow')); shots.push(mk(0,26,'arrow')); }
            else if(w.fx==='triple'||w.fx==='triplefire'){ var a1=mk(0,0,'arrow'); var a2=mk(-30,-95,'arrow'); var a3=mk(-30,95,'arrow'); shots.push(a1,a2,a3); }
            else shots.push(mk(0,0,'arrow'));
          } else if(w.type==='crossbow'){ SFX.boltShoot(); shots.push(mk(0,0,'bolt')); }
          else { SFX.magicShoot(); shots.push(mk(0,0, w.fx==='frostw'?'ice':(w.fx==='fireball'||w.fx==='meteor'||w.fx==='genesis')?'fireball':'magic')); }
          for(var _pi=_pn0;_pi<shots.length;_pi++) pfxShot(shots[_pi],w);
        };
        pendingShots.push({t:(w.type==='bow'?0.13:(w.type==='crossbow'?0.06:0.12)), fn:spawnRanged});
      }
    }
  }
  P._swingT=Math.max(0,(P._swingT||0)-dt);
  P.atkAnim=Math.max(0,P.atkAnim-dt);
  if(P.glide&&!P.onGround&&P.vy>235) P.vy=235;
  var prevVy=P.vy, _preG=P.onGround;
  phys(P,dt);
  if(!_preG&&P.onGround){ /* v1.8 landing: stamp the squash clock (strength = fall speed) + a dust ring on hard falls */
    P._landAt=time; P._landPow=clamp(prevVy/1150,0.3,1);
    if(prevVy>300&&parts.length<430){ var _lt=THEMES[themeIdx()]; for(var _li=0;_li<5;_li++) parts.push({x:P.x+P.w/2+rnd(-13,13),y:P.y+P.h-2,vx:rnd(-95,95),vy:rnd(-64,-14),life:rnd(0.2,0.36),t:0,col:_lt.groundTop,size:3}); }
  }
  if(P.gravitySlam&&P.onGround&&prevVy>930){ aoeDamage(P.x+P.w/2,GROUND,138,0.6,null,P.face); burst(P.x+P.w/2,GROUND-6,'#e0aa3e',14,200); shake=Math.max(shake,4); floatText(P.x+P.w/2,P.y-22,'💥 Gravity Slam!','#ffd93d'); }

  updateInteractives(dt); /* v2.0: movers / springs / vines / gates / weather / scene footing … */

  /* player shots : arrows / bolts / magic / waves / quakes, with pierce & fx */
  shots=shots.filter(function(sh){
    for(var _wz=0;_wz<windZones.length;_wz++){ var _wzz=windZones[_wz]; if(sh.x>_wzz.x&&sh.x<_wzz.x+_wzz.w&&sh.y>_wzz.y&&sh.y<_wzz.y+_wzz.h) sh.vx+=_wzz.dir*70*dt; } /* v2.0 wind bands bend arrows slightly */
    sh.x+=sh.vx*dt; sh.y+=(sh.vy||0)*dt;
    if(sh.kind==='arrow') sh.vy=(sh.vy||0)+260*dt;
    if(sh.kind==='fireball'&&srand()<0.5) parts.push({x:sh.x,y:sh.y,vx:rnd(-20,20),vy:rnd(-30,0),life:0.25,t:0,col:'#ff7a3c',size:4});
    if(sh.kind==='magic'&&srand()<0.4) parts.push({x:sh.x,y:sh.y,vx:0,vy:0,life:0.2,t:0,col:sh.col||'#c77dff',size:5,shape:sh.wfx?sh.wfx.shape:'sq',rot:rnd(0,6.28)});
    if((sh.kind==='arrow'||sh.kind==='bolt')&&srand()<0.7&&parts.length<440) parts.push({x:sh.x,y:sh.y,vx:rnd(-14,14),vy:rnd(-8,8),life:0.18,t:0,col:sh.col||'#ffe9a8',size:3,shape:(sh.wfx?sh.wfx.shape:'sq'),rot:rnd(0,6.28)});
    if(sh.kind==='wave'&&srand()<0.8&&parts.length<440) parts.push({x:sh.x,y:sh.y+rnd(-6,6),vx:0,vy:0,life:0.22,t:0,col:sh.col||'#aee9ff',size:6});
    if(sh.wfx&&(sh.wfx.tier||1)>=3) tsSpawn(sh.x,sh.y,sh.wfx,1,{spd:24,life:0.38,smin:2,smax:4}); /* v2.0 engine trail for 3-star+ projectiles */
    sh.life-=dt;
    var dead=false;
    enemies.forEach(function(e){
      if(dead||e.gone||sh.hitList.indexOf(e)>=0) return;
      var pad=sh.kind==='quake'?10:6;
      if(sh.x>e.x-pad&&sh.x<e.x+e.w+pad&&sh.y>e.y-10&&sh.y<e.y+e.h+10){
        sh.hitList.push(e);
        var c=srand()<effCrit(); var dmg=Math.round(sh.dmg*rnd(0.9,1.15)*(c?critMul():1));
        damageEnemy(e,dmg,c,Math.sign(sh.vx)||P.face);
        var wobj=WMAP[P.weapons[P.wSlot]];
        if(sh.fx) applyWeaponFx({fx:sh.fx},e,dmg,Math.sign(sh.vx)||P.face,sh.x,sh.y);
        if(sh.hitList.length> (sh.pierce||0)) dead=true;
      }
    });
    if(!dead){ for(var _tbi=0;_tbi<tombs.length;_tbi++){ var _tb=tombs[_tbi]; if(!_tb.gone&&sh.x>_tb.x-2&&sh.x<_tb.x+_tb.w+2&&sh.y>_tb.y-4&&sh.y<_tb.y+_tb.h+4){ breakTomb(_tb); dead=true; break; } } }
    if(!dead&&shotHitsWorld(sh)) dead=true; /* v2.0 world objects stop projectiles */
    return sh.life>0&&!dead&&sh.x>-40&&sh.x<worldW+40;
  });

  /* enemies */
  enemies.forEach(function(e){
    if(e.gone) return;
    e.t+=dt; e.flash=Math.max(0,e.flash-dt);
    if(e.dotT>0){ e.dotT-=dt; e._dotT=(e._dotT||0)+dt; if(e._dotT>=0.5){ e._dotT=0; e.hp-=(e.dotDmg||2); burst(e.x+e.w/2,e.y+e.h/2,'#7be382',3,80); if(e.hp<=0){ killEnemy(e); return; } } }
    pfxStatusSync(e,dt);
    if(e.stunT>0){ e.stunT-=dt; e.vx=0; if(e.kind!=='bat'&&e.kind!=='ghost'&&e.kind!=='imp') phys(e,dt); return; }
    var dx=(P.x+P.w/2)-(e.x+e.w/2), adx=Math.abs(dx), dy=(P.y)-(e.y);
    var slowMul=(e.slowT>0?0.55:1); if(P.slowmo&&P.hp<P.maxHp*0.3) slowMul*=0.55; e.slowT=Math.max(0,(e.slowT||0)-dt); e.shieldT=Math.max(0,(e.shieldT||0)-dt);
    if(e.kind==='slime'||e.kind==='iceslime'||e.kind==='fireslime'||e.kind==='eleslime'||e.kind==='brute'||e.kind==='boss'||e.kind==='skeleton'||e.kind==='goblin'||e.kind==='golem'||e.kind==='knight'||e.kind==='spider'||e.kind==='boar'||e.kind==='snowwolf'||e.kind==='scorpion'||e.kind==='mummy'||e.kind==='toad'||e.kind==='crab'||e.kind==='mech'||e.kind==='werewolf'||e.kind==='shadowgolem'||e.kind==='crystalscorp'||e.kind==='dragonwarrior'||e.kind==='magmagolem'||e.kind==='voidwalker'||e.kind==='assassin'||e.kind==='lavadog'||e.kind==='yeti'||e.kind==='rat'||e.kind==='frostspider'||e.kind==='emberfox'||e.kind==='sandworm'||e.kind==='bonegolem'){
      var aggro = adx<340&&Math.abs(dy)<130;
      if(e.kind==='boss'&&e.slamLand&&e.onGround){ e.slamLand=false; rings.push({x:e.x+e.w/2,y:GROUND,r:18,maxR:248,col:'#7be382',dmg:Math.round(e.atk*0.95),done:false,ground:true}); shake=Math.max(shake,8); burst(e.x+e.w/2,GROUND-6,'#7be382',20,240); }
      if(e.kind==='boss'&&(e.vortexT||0)>0){ e.vortexT-=dt; P.vx+=Math.sign((e.x+e.w/2)-(P.x+P.w/2))*620*dt; if(srand()<0.5) parts.push({x:P.x+P.w/2+rnd(-30,30),y:P.y+rnd(0,30),vx:Math.sign((e.x+e.w/2)-(P.x+P.w/2))*90,vy:-30,life:0.3,t:0,col:'#7ad7f0',size:4}); }
      if(e.kind==='boss'){
        e.chargeCd-=dt;
        if(e.phase===0&&aggro&&e.chargeCd<=0&&adx>90){ e.phase=1; e.phaseT=0.55; floatText(e.x+e.w/2,e.y-12,'!','#ffd93d'); }
        if(e.phase===1){ e.phaseT-=dt; e.vx=0; if(e.phaseT<=0){ e.phase=2; e.phaseT=0.7; e.vx=Math.sign(dx)*430; } }
        else if(e.phase===2){ e.phaseT-=dt; if(e.phaseT<=0){ e.phase=0; e.chargeCd=rnd(1.6,2.6); } }
        else e.vx=(aggro?Math.sign(dx):e.dir)*e.spd*slowMul;
      } else if(e.kind==='brute'){
        e.vx=(aggro?Math.sign(dx):e.dir)*(aggro?e.spd*1.9:e.spd)*slowMul;
      } else if(e.kind==='knight'){
        e.chargeCd-=dt;
        if(e.phase===0&&aggro&&e.chargeCd<=0&&adx>80){ e.phase=1; e.phaseT=0.4; floatText(e.x+e.w/2,e.y-12,'!','#ffd93d'); }
        if(e.phase===1){ e.phaseT-=dt; e.vx=0; if(e.phaseT<=0){ e.phase=2; e.phaseT=0.55; e.vx=Math.sign(dx)*360; eshots.push({kind:'slash',x:e.x+e.w/2,y:e.y+16,vx:Math.sign(dx)*340,vy:0,r:8,dmg:Math.round(e.atk*0.85)}); } }
        else if(e.phase===2){ e.phaseT-=dt; if(e.phaseT<=0){ e.phase=0; e.chargeCd=rnd(2,3.2); } }
        else e.vx=(aggro?Math.sign(dx):e.dir)*e.spd*slowMul;
      } else if(e.kind==='spider'||e.kind==='snowwolf'||e.kind==='lavadog'||e.kind==='frostspider'||e.kind==='emberfox'){
        e.lungeCd-=dt;
        if(aggro&&e.lungeCd<=0&&adx<345&&e.onGround){ e.vy=-645; e.vx=Math.sign(dx)*(e.kind==='snowwolf'?510:450); e.lungeCd=rnd(1.6,2.6); if(e.kind==='lavadog') burst(e.x+e.w/2,e.y+e.h,'#ff7a3c',6,110); if(e.kind==='emberfox') burst(e.x+e.w/2,e.y+e.h,'#f0762e',6,110); if(e.kind==='frostspider') burst(e.x+e.w/2,e.y+e.h,'#aee9ff',5,90); }
        else if(e.onGround) e.vx=(aggro?Math.sign(dx):e.dir)*e.spd*slowMul;
      } else if(e.kind==='boar'){
        e.chargeCd-=dt;
        if(e.phase===0&&aggro&&e.chargeCd<=0&&adx>70){ e.phase=1; e.phaseT=0.38; floatText(e.x+e.w/2,e.y-12,'!','#ffd93d'); }
        if(e.phase===1){ e.phaseT-=dt; e.vx=0; if(e.phaseT<=0){ e.phase=2; e.phaseT=0.6; e.vx=Math.sign(dx)*400; } }
        else if(e.phase===2){ e.phaseT-=dt; if(e.phaseT<=0){ e.phase=0; e.chargeCd=rnd(1.8,2.8); } }
        else e.vx=(aggro?Math.sign(dx):e.dir)*e.spd*slowMul;
      } else if(e.kind==='goblin'){
        e.vx=(aggro?Math.sign(dx):e.dir)*e.spd*slowMul;
        if(srand()<dt*0.9) e.dir*=-1;
      } else if(e.kind==='golem'){
        e.vx=(aggro?Math.sign(dx):e.dir)*e.spd*slowMul;
      } else {
        var rageMul=(e.kind==='werewolf'&&e.hp<e.maxHp*0.5)?1.55:1; /* 狼人残血狂暴加速 */
        e.vx=(aggro?Math.sign(dx):e.dir)*e.spd*slowMul*rageMul;
        if(!aggro&&srand()<dt*0.4) e.dir*=-1;
      }
      /* signature attacks: each kind has its own projectile / special */
      e.specCd-=dt;
      if(aggro&&e.specCd<=0){
        if(e.kind==='slime'&&adx>60&&adx<270){ e.specCd=rnd(2.2,3.2); eshots.push({kind:'acid',x:e.x+e.w/2,y:e.y+4,vx:Math.sign(dx)*rnd(150,210),vy:-190,r:6,dmg:Math.round(e.atk*0.85)}); burst(e.x+e.w/2,e.y+4,'#7be382',4,80); }
        else if(e.kind==='skeleton'&&adx<400){ e.specCd=rnd(2.1,3.0); eshots.push({kind:'bone',x:e.x+e.w/2,y:e.y+10,vx:Math.sign(dx)*290,vy:-30,r:6,dmg:Math.round(e.atk*0.9)}); }
        else if(e.kind==='goblin'&&adx<330){ e.specCd=rnd(1.9,2.7); eshots.push({kind:'dagger',x:e.x+e.w/2,y:e.y+12,vx:Math.sign(dx)*390,vy:0,r:4,dmg:Math.round(e.atk*0.8)}); }
        else if(e.kind==='spider'&&adx<300){ e.specCd=rnd(2.4,3.3); eshots.push({kind:'web',x:e.x+e.w/2,y:e.y+8,vx:Math.sign(dx)*250,vy:-20,r:6,dmg:Math.round(e.atk*0.5)}); }
        else if(e.kind==='golem'&&adx<430){ e.specCd=rnd(2.5,3.4); eshots.push({kind:'rock',x:e.x+e.w/2,y:e.y+2,vx:Math.sign(dx)*rnd(200,260),vy:-260,r:9,dmg:Math.round(e.atk*0.95)}); }
        else if(e.kind==='boss'&&adx<520){ e.specCd=rnd(2.4,3.2); bossSkill(e,dx,adx); }
        else if(e.kind==='iceslime'&&adx>50&&adx<260){ e.specCd=rnd(2.2,3.2); fireE('frostblob',e.x+e.w/2,e.y+4,Math.sign(dx)*rnd(150,200),-170,6,Math.round(e.atk*0.8)); burst(e.x+e.w/2,e.y+4,'#aee9ff',4,80); }
        else if(e.kind==='fireslime'&&adx<260){ e.specCd=rnd(2.4,3.3); fireE('fire',e.x+e.w/2,e.y+6,Math.sign(dx)*220,-30,6,Math.round(e.atk*0.85)); }
        else if(e.kind==='eleslime'&&adx<235){ e.specCd=rnd(2.3,3.2); parts.push({x:(e.x+e.w/2+P.x+P.w/2)/2,y:(e.y+P.y)/2,vx:0,vy:0,life:0.16,t:0,col:'#ffe14a',size:20,trail:true}); floatText(P.x+P.w/2,P.y-18,'⚡ Short Chain Lightning','#ffe14a'); hurtPlayer(Math.round(e.atk*0.55)); }
        else if(e.kind==='scorpion'&&adx<200){ e.specCd=rnd(1.9,2.7); fireE('sting',e.x+e.w/2,e.y+8,Math.sign(dx)*330,0,4,Math.round(e.atk*0.8)); }
        else if(e.kind==='mummy'&&adx<300){ e.specCd=rnd(2.4,3.3); fireE('bandage',e.x+e.w/2,e.y+12,Math.sign(dx)*240,-16,6,Math.round(e.atk*0.55)); }
        else if(e.kind==='toad'&&adx<300){ e.specCd=rnd(2.2,3.1); fireE('toadspit',e.x+e.w/2,e.y+6,Math.sign(dx)*rnd(170,220),-150,6,Math.round(e.atk*0.85)); }
        else if(e.kind==='crab'){ e.specCd=rnd(2.6,3.6); if((e.shieldT||0)<=0){ e.shieldT=2.6; floatText(e.x+e.w/2,e.y-14,'🫧 Bubble Shield!','#7ad7f0'); } else if(adx<225) fireE('slash',e.x+e.w/2,e.y+12,Math.sign(dx)*300,0,8,Math.round(e.atk*0.9)); }
        else if(e.kind==='mech'&&adx<430){ e.specCd=rnd(2.4,3.3); addWarn(P.x+P.w/2,GROUND,44,0.7,'laser',Math.round(e.atk*0.9)); fireE('laserbolt',e.x+e.w/2,e.y+14,Math.sign(dx)*520,0,4,Math.round(e.atk*0.8)); }
        else if(e.kind==='shadowgolem'&&adx<330){ e.specCd=rnd(2.4,3.3); fireE('shadowbolt',e.x+e.w/2,e.y+14,Math.sign(dx)*260,0,7,Math.round(e.atk*0.9)); burst(e.x+e.w/2,e.y+e.h/2,'#5a3fd1',6,110); floatText(e.x+e.w/2,e.y-14,'👤 Remnant','#b26bff'); }
        else if(e.kind==='crystalscorp'&&adx<380){ e.specCd=rnd(2.1,3.0); fireE('crystal',e.x+e.w/2,e.y+8,Math.sign(dx)*430,0,5,Math.round(e.atk*0.9)); }
        else if(e.kind==='dragonwarrior'&&adx<300){ e.specCd=rnd(2.5,3.4); for(var dwI=-1;dwI<=1;dwI++) fireE('fire',e.x+e.w/2,e.y+14,Math.sign(dx)*280,dwI*44,6,Math.round(e.atk*0.85)); floatText(e.x+e.w/2,e.y-14,'🔥 Dragon Breath Sweep!','#ff9a3c'); }
        else if(e.kind==='magmagolem'&&adx<430){ e.specCd=rnd(2.7,3.6); addWarn(P.x+P.w/2,GROUND,48,0.85,'lava',Math.round(e.atk*0.95)); fireE('rock',e.x+e.w/2,e.y+2,Math.sign(dx)*rnd(200,260),-260,9,Math.round(e.atk*0.9)); }
        else if(e.kind==='voidwalker'&&adx<420){ e.specCd=rnd(2.6,3.5); burst(e.x+e.w/2,e.y+e.h/2,'#6a3fd1',10,150); e.x=clamp(P.x-Math.sign(dx)*180,10,worldW-e.w-10); e.y=GROUND-e.h; burst(e.x+e.w/2,e.y+e.h/2,'#6a3fd1',10,150); fireE('voidbolt',e.x+e.w/2,e.y+14,Math.sign(dx)*280,0,6,Math.round(e.atk*0.9)); floatText(e.x+e.w/2,e.y-14,'🌀 Portal Jump!','#b26bff'); }
        else if(e.kind==='assassin'&&adx>90&&adx<430){ e.specCd=rnd(2.5,3.4); burst(e.x+e.w/2,e.y+e.h/2,'#3a3f52',10,140); e.x=clamp(P.x-Math.sign(dx)*96,10,worldW-e.w-10); e.y=GROUND-e.h; fireE('dagger',e.x+e.w/2,e.y+12,Math.sign(dx)*400,0,4,Math.round(e.atk*0.95)); floatText(e.x+e.w/2,e.y-14,'🗡️ Blink Backstab!','#c9d2e0'); }
        else if(e.kind==='lavadog'&&adx<280){ e.specCd=rnd(2.2,3.1); fireE('fire',e.x+e.w/2,e.y+8,Math.sign(dx)*250,0,6,Math.round(e.atk*0.85)); parts.push({x:e.x+e.w/2,y:GROUND-4,vx:0,vy:-20,life:0.5,t:0,col:'#ff7a3c',size:9}); }
        else if(e.kind==='rat'&&adx<210){ e.specCd=rnd(1.8,2.6); fireE('sting',e.x+e.w/2,e.y+6,Math.sign(dx)*360,0,4,Math.round(e.atk*0.8)); floatText(e.x+e.w/2,e.y-14,'🐀 Plagueclaw Ambush!','#b6ff7a'); }
        else if(e.kind==='frostspider'&&adx<310){ e.specCd=rnd(2.4,3.3); fireE('web',e.x+e.w/2,e.y+8,Math.sign(dx)*255,-16,6,Math.round(e.atk*0.5)); fireE('frostblob',e.x+e.w/2,e.y+4,Math.sign(dx)*rnd(150,200),-160,6,Math.round(e.atk*0.75)); }
        else if(e.kind==='emberfox'&&adx<290){ e.specCd=rnd(2.1,3.0); fireE('fire',e.x+e.w/2,e.y+8,Math.sign(dx)*265,0,6,Math.round(e.atk*0.85)); burst(e.x+e.w/2,e.y+e.h/2,'#f0762e',5,100); }
        else if(e.kind==='sandworm'&&adx<400){ e.specCd=rnd(2.4,3.3); fireE('rock',e.x+e.w/2,e.y+2,Math.sign(dx)*rnd(200,250),-240,8,Math.round(e.atk*0.9)); burst(e.x+e.w/2,GROUND-4,'#c9862e',7,110); floatText(e.x+e.w/2,e.y-14,'🪱 Earth-Burst Rock!','#e8c88a'); }
        else if(e.kind==='bonegolem'&&adx<390){ e.specCd=rnd(2.5,3.4); for(var bgI=-1;bgI<=1;bgI++) fireE('bone',e.x+e.w/2,e.y+12,Math.sign(dx)*300,bgI*42,7,Math.round(e.atk*0.85)); floatText(e.x+e.w/2,e.y-14,'🦴 Flying Bone Spear!','#e8e8e2'); }
        else if(e.kind==='yeti'&&adx<380){ e.specCd=rnd(2.3,3.2); fireE('snowball',e.x+e.w/2,e.y+8,Math.sign(dx)*rnd(210,260),-190,8,Math.round(e.atk*0.9)); }
      }
      e.slamCd-=dt;
      if((e.kind==='brute'||e.kind==='golem'||e.kind==='yeti'||e.kind==='magmagolem'||e.kind==='bonegolem')&&aggro&&adx<142&&e.slamCd<=0){ e.slamCd=rnd(2.6,3.6); rings.push({x:e.x+e.w/2,y:GROUND,r:10,maxR:e.kind==='golem'||e.kind==='magmagolem'||e.kind==='bonegolem'?202:168,col:e.kind==='magmagolem'?'#ff5a1e':(e.kind==='yeti'?'#dff3ff':(e.kind==='bonegolem'?'#e8e8e2':(e.kind==='golem'?'#aab4c8':'#f2a54a'))),dmg:Math.round(e.atk*0.9),done:false,ground:true}); floatText(e.x+e.w/2,e.y-14,'💥 Ground Slam!','#ffd93d'); shake=Math.max(shake,4); beep(90,0.18,'sine',0.09,-30); }
      var pfO=pfSteer(e,dx,adx,dy,dt,false); /* [3] A* steering override (ground, not mid-charge/lunge) */
      if(pfO&&e.onGround&&e.phase===0){ e.vx=pfO.dir*e.spd*slowMul; if(pfO.jump) e.vy=-848; }
      phys(e,dt);
      // turn at platform edge for patrollers (simple: bounce off world handled in phys)
    } else if(e.kind==='mush'||e.kind==='witch'||e.kind==='treant'||e.kind==='maneater'||e.kind==='thundermage'||e.kind==='skelmage'||e.kind==='tidepriest'){
      e.vx=0; phys(e,dt);
      e.shootCd-=dt;
      if(e.kind==='maneater'){ /* 定点咬合: stationary, snaps at anything close */
        if(e.shootCd<=0&&adx<111&&Math.abs(dy)<105){ e.shootCd=rnd(1.1,1.7); floatText(e.x+e.w/2,e.y-14,'🌺 Chomping Bite!','#7be382'); burst(e.x+e.w/2,e.y+10,'#3f9e4d',6,100); hurtPlayer(Math.round(e.atk*1.05)); }
      } else if(e.kind==='thundermage'){ /* 落雷预警圈 */
        if(e.shootCd<=0&&adx<460){ e.shootCd=rnd(2.2,3.1); addWarn(P.x+P.w/2,GROUND,52,0.8,'thunder',Math.round(e.atk*1.0)); addWarn(P.x+P.w/2+rnd(-90,90),GROUND,44,0.95,'thunder',Math.round(e.atk*0.9)); floatText(e.x+e.w/2,e.y-14,'⚡ Lightning Strike!','#ffe14a'); }
      } else if(e.kind==='treant'){ /* 藤蔓缠绕 */
        if(e.shootCd<=0&&adx<360&&Math.abs(dy)<170){ e.shootCd=rnd(2.0,2.8); fireE('vine',e.x+e.w/2,e.y+16,Math.sign(dx)*230,-24,6,Math.round(e.atk*0.6)); }
      } else if(e.kind==='skelmage'){ /* 暗影弹三连 */
        if(e.shootCd<=0&&adx<430&&Math.abs(dy)<190){ e.shootCd=rnd(2.0,2.8); for(var smI=0;smI<3;smI++) fireE('shadowbolt',e.x+e.w/2,e.y+8,Math.sign(dx)*(215+smI*36),(smI-1)*30,6,Math.round(e.atk*0.8)); beep(280,0.08,'square',0.025,-80); }
      } else if(e.kind==='tidepriest'){ /* 潮汐双弹: frost blobs that slow the player */
        if(e.shootCd<=0&&adx<430&&Math.abs(dy)<190){ e.shootCd=rnd(2.1,3.0); fireE('frostblob',e.x+e.w/2,e.y+8,Math.sign(dx)*230,-30,6,Math.round(e.atk*0.85)); fireE('frostblob',e.x+e.w/2,e.y+2,Math.sign(dx)*195,-120,6,Math.round(e.atk*0.75)); burst(e.x+e.w/2,e.y+8,'#3ec6d8',6,100); floatText(e.x+e.w/2,e.y-14,'🌊 Surging Tide!','#7ad7f0'); }
      } else {
        var range=e.kind==='witch'?430:380, cd=e.kind==='witch'?[1.4,2.0]:[1.7,2.5];
        if(e.shootCd<=0&&adx<range&&Math.abs(dy)<190){ e.shootCd=rnd(cd[0],cd[1]); var sp=e.kind==='witch'?205:170; eshots.push({kind:e.kind==='witch'?'curse':'spore',x:e.x+e.w/2,y:e.y+8,vx:Math.sign(dx)*sp,vy:-40,r:6,dmg:e.atk}); if(e.kind==='witch') eshots.push({kind:'curse',x:e.x+e.w/2,y:e.y+2,vx:Math.sign(dx)*sp*0.82,vy:-110,r:5,dmg:Math.max(4,e.atk-3)}); beep(300,0.08,'square',0.025,-80); }
      }
    } else if(e.kind==='archer'||e.kind==='skelarcher'||e.kind==='gobbomber'||e.kind==='gobshaman'){
      // keeps distance, shoots by kind
      if(adx<150) e.vx=-Math.sign(dx)*e.spd*slowMul; else if(adx>300) e.vx=Math.sign(dx)*e.spd*slowMul; else e.vx=0;
      var pfR=pfSteer(e,dx,adx,dy,dt,true); /* [3] ranged: path to a shooting platform when levels differ */
      if(pfR&&e.onGround){ e.vx=pfR.dir*e.spd*slowMul; if(pfR.jump) e.vy=-848; }
      phys(e,dt);
      e.shootCd-=dt;
      if(e.kind==='gobshaman'){ /* 图腾回血: heals the most-hurt ally in range */
        if(e.shootCd<=0&&adx<460){ e.shootCd=rnd(2.6,3.6); var worst=null,wr2=1;
          enemies.forEach(function(o){ if(!o.gone&&o!==e&&o.hp<o.maxHp){ var rr=o.hp/o.maxHp; if(rr<wr2){wr2=rr;worst=o;} } });
          if(worst){ worst.hp=Math.min(worst.maxHp,worst.hp+Math.round(worst.maxHp*0.14)); floatText(worst.x+worst.w/2,worst.y-18,'💚 Totem Healing','#7CFC9A'); burst(worst.x+worst.w/2,worst.y,'#2ed573',7,90); }
          else fireE('spore',e.x+e.w/2,e.y+8,Math.sign(dx)*190,-30,6,Math.round(e.atk*0.8)); }
      } else if(e.kind==='gobbomber'){ /* 抛物炸弹 */
        if(e.shootCd<=0&&adx<400&&Math.abs(dy)<180){ e.shootCd=rnd(1.9,2.7); fireE('bomb',e.x+e.w/2,e.y+4,Math.sign(dx)*rnd(210,270),-250,7,Math.round(e.atk*0.95)); }
      } else if(e.kind==='skelarcher'){ /* 高处狙击: faster, harder arrow */
        if(e.shootCd<=0&&adx<520&&Math.abs(dy)<220){ e.shootCd=rnd(1.9,2.6); fireE('arrow',e.x+e.w/2,e.y+10,Math.sign(dx)*470,0,5,Math.round(e.atk*1.05)); floatText(e.x+e.w/2,e.y-14,'🎯 Snipe!','#ffd93d'); beep(340,0.06,'square',0.02,-60); }
      } else {
        if(e.shootCd<=0&&adx<440&&Math.abs(dy)<160){ e.shootCd=rnd(1.5,2.2); eshots.push({kind:'arrow',x:e.x+e.w/2,y:e.y+10,vx:Math.sign(dx)*300,vy:0,r:5,dmg:e.atk,arrow:true}); beep(340,0.06,'square',0.02,-60); }
      }
    } else if(e.kind==='bat'||e.kind==='ghost'||e.kind==='imp'||e.kind==='gargoyle'||e.kind==='vampire'||e.kind==='icefairy'||e.kind==='thunderelem'||e.kind==='starfairy'||e.kind==='butterfly'||e.kind==='wasp'||e.kind==='sakura'||e.kind==='cinderbat'||e.kind==='stormhawk'||e.kind==='mirrorwraith'||e.kind==='voidmoth'){
      var tx=P.x+P.w/2, ty=P.y-30;
      var fly = adx<360;
      if(e.kind==='imp'){ // ranged flyer: hovers at distance and shoots
        var wantX=P.x+P.w/2+(dx>0?-170:170), wantY=P.y-110+Math.sin(e.t*2.2)*18;
        e.x+=clamp(wantX-(e.x+e.w/2),-e.spd*dt,e.spd*dt);
        e.y+=clamp(wantY-(e.y+e.h/2),-e.spd*0.8*dt,e.spd*0.8*dt);
        e.shootCd-=dt;
        if(e.shootCd<=0&&adx<400){ e.shootCd=rnd(1.8,2.6); eshots.push({kind:'fire',x:e.x+e.w/2,y:e.y+e.h/2,vx:Math.sign(dx)*230,vy:20,r:6,dmg:e.atk}); beep(300,0.08,'square',0.02,-80); }
      } else {
        var gx=fly?tx:(e.x+e.w/2+Math.sin(e.t*1.4)*80), gy=fly?ty:(GROUND-190+Math.sin(e.t*2)*24);
        if(e.kind==='ghost'){ gy=(fly?P.y-6:GROUND-170+Math.sin(e.t*1.7)*30); }
        if(e.kind==='wasp'&&fly){ gy=P.y+16; gx=tx; } /* 毒蜂贴身突刺 */
        if(e.kind==='gargoyle'&&fly){ gy=P.y-52+Math.sin(e.t*3)*10; }
        if((e.kind==='icefairy'||e.kind==='starfairy'||e.kind==='butterfly'||e.kind==='vampire'||e.kind==='sakura'||e.kind==='cinderbat'||e.kind==='stormhawk'||e.kind==='mirrorwraith'||e.kind==='voidmoth')&&fly){ gx=P.x+P.w/2+(dx>0?-180:180); gy=P.y-120+Math.sin(e.t*2.4)*16; }
        var sm=slowMul;
        e.x+=clamp(gx-(e.x+e.w/2),-e.spd*sm*dt,e.spd*sm*dt);
        e.y+=clamp(gy-(e.y+e.h/2),-e.spd*0.8*sm*dt,e.spd*0.8*sm*dt);
        e.specCd-=dt;
        if(e.kind==='bat'&&fly&&adx<145&&e.specCd<=0){ e.specCd=rnd(2.4,3.4); rings.push({x:e.x+e.w/2,y:e.y+e.h/2,r:10,maxR:118,col:'#c9a7ff',dmg:Math.round(e.atk*0.8),done:false}); floatText(e.x+e.w/2,e.y-14,'🔊 Sonic Wave!','#c9a7ff'); beep(1150,0.16,'sine',0.05,-500); }
        if(e.kind==='ghost'&&fly&&adx<390&&e.specCd<=0){ e.specCd=rnd(2.6,3.5); eshots.push({kind:'phantom',x:e.x+e.w/2,y:e.y+e.h/2,vx:Math.sign(dx)*175,vy:0,r:6,dmg:Math.round(e.atk*0.9)}); }
        if(e.kind==='wasp'&&fly&&adx<300&&e.specCd<=0){ e.specCd=rnd(1.9,2.7); fireE('sting',e.x+e.w/2,e.y+e.h/2,Math.sign(dx)*430,(P.y-e.y)*1.4,4,Math.round(e.atk*0.85)); floatText(e.x+e.w/2,e.y-14,'🐝 Poison Sting Thrust!','#e8c832'); }
        if(e.kind==='gargoyle'&&fly&&adx<330&&e.specCd<=0){ e.specCd=rnd(2.6,3.5); e.x+=Math.sign(dx)*195; e.y=Math.min(e.y+135,GROUND-e.h-45); burst(e.x+e.w/2,e.y+e.h/2,'#7d8494',8,130); floatText(e.x+e.w/2,e.y-14,'🗿 Petrifying Dive!','#c9d2e0'); if(Math.abs((P.x+P.w/2)-(e.x+e.w/2))<177&&Math.abs(P.y-e.y)<135) hurtPlayer(Math.round(e.atk*0.7)); }
        if(e.kind==='vampire'&&fly&&e.specCd<=0){ e.specCd=rnd(3.2,4.2); summonKind('bat',e.x-90,24); e.hp=Math.min(e.maxHp,e.hp+Math.round(e.maxHp*0.06)); floatText(e.x+e.w/2,e.y-14,'🦇 Vampire Bat Swarm!','#ff8fa0'); }
        if(e.kind==='icefairy'&&fly&&adx<390&&e.specCd<=0){ e.specCd=rnd(2.2,3.1); for(var ifI=-1;ifI<=1;ifI++) fireE('iceshard',e.x+e.w/2,e.y+e.h/2,Math.sign(dx)*265,ifI*52,5,Math.round(e.atk*0.8)); }
        if(e.kind==='starfairy'&&fly&&adx<410&&e.specCd<=0){ e.specCd=rnd(2.1,3.0); for(var sfI=-1;sfI<=1;sfI++) fireE('starshot',e.x+e.w/2,e.y+e.h/2,Math.sign(dx)*(240+Math.abs(sfI)*30),sfI*64,5,Math.round(e.atk*0.8)); }
        if(e.kind==='sakura'&&fly&&adx<380&&e.specCd<=0){ e.specCd=rnd(2.2,3.1); for(var pkI=-1;pkI<=1;pkI++) fireE('petal',e.x+e.w/2,e.y+e.h/2,Math.sign(dx)*235,pkI*58,5,Math.round(e.atk*0.8)); floatText(e.x+e.w/2,e.y-14,'🌸 Petal Whirlwind','#ff9ecb'); }
        if(e.kind==='cinderbat'&&fly&&adx<360&&e.specCd<=0){ e.specCd=rnd(2.2,3.1); fireE('fire',e.x+e.w/2,e.y+e.h/2,Math.sign(dx)*250,26,6,Math.round(e.atk*0.85)); burst(e.x+e.w/2,e.y+e.h/2,'#e05a2e',5,100); floatText(e.x+e.w/2,e.y-14,'🦇 Magma Breath!','#ff9a3c'); }
        if(e.kind==='stormhawk'&&fly&&adx<430&&e.specCd<=0){ e.specCd=rnd(2.4,3.3); fireE('thunderbolt',e.x+e.w/2,e.y+e.h/2,Math.sign(dx)*330,20,6,Math.round(e.atk*0.9)); floatText(e.x+e.w/2,e.y-14,'🦅 Thunderfeather Dive!','#ffe14a'); }
        if(e.kind==='mirrorwraith'&&fly&&adx<390&&e.specCd<=0){ e.specCd=rnd(2.5,3.4); fireE('phantom',e.x+e.w/2,e.y+e.h/2,Math.sign(dx)*190,0,6,Math.round(e.atk*0.9)); fireE('phantom',e.x+e.w/2,e.y+e.h/2,Math.sign(dx)*170,52,6,0,{fake:true}); floatText(e.x+e.w/2,e.y-14,'🪞 Mirror Twin!','#cfd8ff'); }
        if(e.kind==='voidmoth'&&fly&&adx<390&&e.specCd<=0){ e.specCd=rnd(2.3,3.2); fireE('voidbolt',e.x+e.w/2,e.y+e.h/2,Math.sign(dx)*265,0,6,Math.round(e.atk*0.9)); burst(e.x+e.w/2,e.y+e.h/2,'#7a3fd1',5,100); floatText(e.x+e.w/2,e.y-14,'🦋 Void Dust!','#b26bff'); }
        if(e.kind==='butterfly'&&fly&&adx<380&&e.specCd<=0){ e.specCd=rnd(2.4,3.3); fireE('phantom',e.x+e.w/2,e.y+e.h/2,Math.sign(dx)*185,-14,6,Math.round(e.atk*0.9)); fireE('phantom',e.x+e.w/2,e.y+e.h/2,Math.sign(dx)*165,44,6,0,{fake:true}); fireE('phantom',e.x+e.w/2,e.y+e.h/2,Math.sign(dx)*205,-64,6,0,{fake:true}); floatText(e.x+e.w/2,e.y-14,'🦋 Phantom Interference!','#d88ae8'); }
        if(e.kind==='thunderelem'&&fly&&e.specCd<=0){ e.specCd=rnd(2.5,3.4); burst(e.x+e.w/2,e.y+e.h/2,'#ffe14a',10,150); e.x=clamp(P.x-Math.sign(dx)*150+rnd(-40,40),10,worldW-e.w-10); e.y=Math.max(60,P.y-120); burst(e.x+e.w/2,e.y+e.h/2,'#ffe14a',10,150); if(adx<260){ floatText(P.x+P.w/2,P.y-18,'⚡ Blink Arc','#ffe14a'); hurtPlayer(Math.round(e.atk*0.6)); } }
      }
      /* [3] flyer wall avoidance: cover pillars are the only solid columns — lift & slide around them */
      for(var _pi=0;_pi<platforms.length;_pi++){ var _pl=platforms[_pi]; if(!_pl.cover) continue; var _px0=_pl.x+_pl.w/2-13, _px1=_pl.x+_pl.w/2+13; if(e.x+e.w>_px0&&e.x<_px1&&e.y+e.h>_pl.y+_pl.h&&e.y<GROUND){ e.y-=150*dt; e.x+=(((e.x+e.w/2)<(_pl.x+_pl.w/2))?-1:1)*60*dt; } }
      /* [3] flyer wall avoidance: cover pillars are the only solid columns — lift & slide around them */
      for(var _pi=0;_pi<platforms.length;_pi++){ var _pl=platforms[_pi]; if(!_pl.cover) continue; var _px0=_pl.x+_pl.w/2-13, _px1=_pl.x+_pl.w/2+13; if(e.x+e.w>_px0&&e.x<_px1&&e.y+e.h>_pl.y+_pl.h&&e.y<GROUND){ e.y-=150*dt; e.x+=(((e.x+e.w/2)<(_pl.x+_pl.w/2))?-1:1)*60*dt; } }
      e.vx=0; e.vy=0;
    }
    /* contact damage */
    if(!P.dead&&overlap(P,e)){
      var before=P.hp; hurtPlayer(e.atk);
      if(P.hp<before&&P.thorn>0){ damageEnemy(e,P.thorn,false,-P.face); }
      P.vx=(P.x<e.x?-1:1)*260; P.vy=-240;
    }
  });
  enemies=enemies.filter(function(e){return !e.gone});

  /* enemy shots */
  eshots=eshots.filter(function(s){
    s.x+=s.vx*dt; s.y+=s.vy*dt;
    var grav=(s.kind==='acid'||s.kind==='rock'||s.kind==='bossfire'||s.kind==='frostblob'||s.kind==='toadspit'||s.kind==='snowball')?560:((s.kind==='spore'||s.kind==='curse'||s.kind==='bone'||s.kind==='missile')?330:((s.kind==='bomb')?640:((s.kind==='arrow'||s.kind==='dagger')?110:0)));
    s.vy+=grav*dt;
    if(s.kind==='phantom'){ s.vy+=clamp((P.y+P.h/2)-s.y,-60,60)*1.6*dt; }
    if((s.kind==='fire'||s.kind==='bossfire')&&srand()<0.55) parts.push({x:s.x,y:s.y,vx:rnd(-15,15),vy:rnd(-25,5),life:0.22,t:0,col:'#ff7a3c',size:4});
    if(s.kind==='phantom'&&srand()<0.4) parts.push({x:s.x,y:s.y,vx:0,vy:0,life:0.2,t:0,col:'#9adbe8',size:5});
    if(s.fake){ /* 幻影蝶的假弹: passes through harmlessly */ }
    else if(overlap({x:s.x-s.r,y:s.y-s.r,w:s.r*2,h:s.r*2},P)){
      if(P.reflect>0&&srand()<P.reflect){ floatText(P.x+P.w/2,P.y-16,'🪞 Reflective Parry!','#dfe8ff'); burst(s.x,s.y,'#dfe8ff',7,130); return false; }
      if(s.kind==='web'){ P.webT=1.15; SFX.webHit(); floatText(P.x+P.w/2,P.y-14,'🕸️ Caught in a web!','#e8e8e8'); hurtPlayer(s.dmg); }
      else if(s.kind==='acid'){ P.poisonT=2.5; hurtPlayer(s.dmg); burst(s.x,s.y,'#7be382',6,110); }
      else if(s.kind==='frostblob'){ P.webT=Math.max(P.webT,1.0); hurtPlayer(s.dmg); burst(s.x,s.y,'#aee9ff',7,120); floatText(P.x+P.w/2,P.y-14,'🥶 Slowing Slime!','#aee9ff'); }
      else if(s.kind==='bandage'||s.kind==='vine'){ P.webT=Math.max(P.webT,1.3); SFX.webHit(); floatText(P.x+P.w/2,P.y-14,s.kind==='vine'?'🌿 Vine Snare!':'🧻 Bandage Wrap!','#b6ff7a'); hurtPlayer(s.dmg); }
      else if(s.kind==='sting'||s.kind==='toadspit'){ P.poisonT=Math.max(P.poisonT,2.2); hurtPlayer(s.dmg); burst(s.x,s.y,'#b6ff7a',6,110); floatText(P.x+P.w/2,P.y-14,'☠️ Poisoned!','#b6ff7a'); }
      else if(s.kind==='bomb'||s.kind==='missile'){ hurtPlayer(s.dmg); burst(s.x,s.y,'#ff9a3c',14,210); shake=Math.max(shake,4); floatText(s.x,s.y-14,'💥 Explosion!','#ff9a3c'); }
      else hurtPlayer(s.dmg);
      return false;
    }
    if((s.kind==='bomb'||s.kind==='missile')&&s.y>=GROUND-8){ burst(s.x,GROUND-6,'#ff9a3c',12,190); if(Math.abs((P.x+P.w/2)-s.x)<58&&P.y+P.h>GROUND-40) hurtPlayer(s.dmg); return false; }
    return s.y<H+30&&s.x>camX-60&&s.x<camX+W+60;
  });

  /* telegraphed warning strikes (thundermage / boss pillars / lasers / rifts) */
  warns.forEach(function(wn){
    wn.t+=dt;
    if(wn.t>=wn.dur&&!wn.done){
      wn.done=true;
      var pcx2=P.x+P.w/2, pcy2=P.y+P.h/2;
      var inside=Math.sqrt((pcx2-wn.x)*(pcx2-wn.x)+(pcy2-wn.y)*(pcy2-wn.y))<wn.r+16 || (Math.abs(pcx2-wn.x)<wn.r&&P.y+P.h>wn.y-30);
      var col=wn.kind==='lava'?'#ff5a1e':(wn.kind==='water'?'#7ad7f0':(wn.kind==='void'?'#b26bff':'#ffe14a'));
      burst(wn.x,wn.y-14,col,20,260); burst(wn.x,wn.y-40,'#ffffff',6,160);
      if(wn.kind==='thunder'||wn.kind==='laser'){ beep(1400,0.14,'sawtooth',0.05,-700); shake=Math.max(shake,4); }
      if(wn.kind==='lava') shake=Math.max(shake,5);
      floatText(wn.x,wn.y-64,wn.kind==='lava'?'🌋 Eruption!':(wn.kind==='water'?'🌊 Water Spout!':(wn.kind==='void'?'🕳️ Rift Tear!':(wn.kind==='laser'?'🔆 Laser!':'⚡ Lightning Strike!'))),col);
      if(inside) hurtPlayer(wn.dmg);
    }
  });
  warns=warns.filter(function(wn){return !wn.done});
  bossFlash=Math.max(0,bossFlash-dt);

  /* shockwave rings (brute/golem slam, bat screech) */
  rings.forEach(function(rg){
    rg.r+=250*dt;
    if(!rg.done){
      var pcx=P.x+P.w/2, pcy=P.y+P.h/2;
      if(rg.ground){ if(Math.abs(pcx-rg.x)<rg.r&&Math.abs(pcx-rg.x)>rg.r-42&&P.y+P.h>GROUND-26){ rg.done=true; hurtPlayer(rg.dmg); } }
      else { var dd=Math.sqrt((pcx-rg.x)*(pcx-rg.x)+(pcy-rg.y)*(pcy-rg.y)); if(Math.abs(dd-rg.r)<22){ rg.done=true; hurtPlayer(rg.dmg); } }
    }
  });
  rings=rings.filter(function(rg){return rg.r<rg.maxR});
  vrings.forEach(function(v){ v.r+=380*dt; });
  vrings=vrings.filter(function(v){ return v.r<v.maxR; });

  /* items */
  items.forEach(function(it){
    it.t+=dt; it.vy+=900*dt; it.x+=it.vx*dt; it.y+=it.vy*dt;
    if(it.y>GROUND-14){it.y=GROUND-14; it.vy*=-0.35; it.vx*=0.8; if(Math.abs(it.vy)<40) it.vy=0;}
    if(!it._pfxTried) pfxItemAttach(it);
    var cx=P.x+P.w/2, cy=P.y+P.h/2, ddx=cx-it.x, ddy=cy-it.y, dist=Math.sqrt(ddx*ddx+ddy*ddy);
    if(dist<P.magnet){ it.x+=ddx/dist*420*dt; it.y+=ddy/dist*420*dt; }
    if(dist<30&&!it.got){
      it.got=true;
      if(it._pfx){ pfxKill(it._pfx); it._pfx=null; } if(pfxOn()&&(it.type==='weapon'||it.type==='star'||it.type==='coin')) pfxSpawn('pickups/collect-burst',it.x,it.y,{});
      if(it.type==='weapon'){ openWeaponPickup(it.wid); }
      else if(it.type==='coin'){ coins++; SFX.coin(); floatText(it.x,it.y-10,'+1','#ffd93d'); }
      else if(it.type==='potion'){ P.hp=Math.min(P.maxHp,P.hp+40); SFX.drink(); floatText(it.x,it.y-10,'+40 HP','#7CFC9A'); burst(it.x,it.y,'#2ed573',8,90); }
      else if(it.type==='hpotion'){ var _ph=Math.min(15,Math.ceil(P.maxHp*0.12)); P.hp=Math.min(P.maxHp,P.hp+_ph); SFX.drink(); floatText(it.x,it.y-10,'🧪 +'+_ph+' HP','#ff8fa3'); burst(it.x,it.y,'#ff5b74',8,90); }
      else if(it.type==='star'){ gainXp(15); SFX.up(); floatText(it.x,it.y-10,'+15 XP','#ffe97a'); burst(it.x,it.y,'#ffe97a',8,90); }
      else { P.hp=Math.min(P.maxHp,P.hp+26); SFX.up(); floatText(it.x,it.y-10,'+26 HP','#7CFC9A'); burst(it.x,it.y,'#ff6b8a',8,90); }
    }
  });
  items=items.filter(function(it){return !it.got&&it.t<14});

  /* chests: touch to open */
  chests.forEach(function(c){ c.t+=dt; if(!c.opened&&overlap(P,c)){ c.opened=true; openChest(c); } });
  chests=chests.filter(function(c){return !c.opened});

  /* particles & floats */
  parts.forEach(function(p){p.t+=dt; if(p.shape==='petal'){ p.vy+=80*dt; p.vx+=Math.sin(p.t*7+p.y*0.045)*170*dt; p.rot=(p.rot||0)+dt*4.5; } else if(!p.ghost&&!p.trail) p.vy+=500*dt; p.x+=p.vx*dt;p.y+=p.vy*dt});
  parts=parts.filter(function(p){return p.t<p.life});
  if(wflash){ wflash.t-=dt; if(wflash.t<=0) wflash=null; }
  floats.forEach(function(f){f.t+=dt;f.y-=34*dt});
  floats=floats.filter(function(f){return f.t<0.9});
  pfxUpdate(dt);

  /* v1.7 NPC proximity: nearest NPC in range gets the talk prompt; the
     talk button (touch) mirrors it. NPCs never enter combat systems. */
  npcNear=null;
  if(!_bubbleQ){
    for(var _ni=0;_ni<npcs.length;_ni++){ var _nn=npcs[_ni]; if(Math.abs((P.x+P.w/2)-(_nn.x+_nn.w/2))<80&&Math.abs((P.y+P.h)-(_nn.y+_nn.h))<98){ npcNear=_nn; _nn.face=(P.x<_nn.x)?-1:1; break; } }
  }
  var _tw=document.getElementById('npcTalkWrap'); if(_tw){ var _showT=!!((npcNear||nearLever||nearStele||nearZip)&&!_bubbleQ); _tw.style.display=_showT?'':'none'; if(_showT){ var _mode=npcNear?'talk':'act'; if(_tw._mode!==_mode){ _tw._mode=_mode; var _tc=_tw.querySelector('.ctl'), _tl=_tw.querySelector('.ctl-label'); if(_tc) _tc.textContent=(npcNear?'💬':'🖐️'); if(_tl) _tl.textContent=(npcNear?'Talk':'Interact'); } } }
  if(npcTalkQueued&&!npcNear){ if(tryWorldInteract()) npcTalkQueued=false; } /* v2.0: E also works levers / steles / ziplines */
  if(npcTalkQueued){ npcTalkQueued=false; if(npcNear) startNpcTalk(npcNear); }
  /* music: combat heat (any live enemy nearby keeps the combat layer up
     for a few seconds) + boss heartbeat layer while a boss lives */
  for(var _ci=0;_ci<enemies.length;_ci++){ var _ce=enemies[_ci]; if(!_ce.gone&&Math.abs((_ce.x+_ce.w/2)-(P.x+P.w/2))<480){ _lastCombatMs=Date.now(); break; } }
  var _bossAlive=false; enemies.forEach(function(e){ if(!e.gone&&e.kind==='boss') _bossAlive=true; });
  if(_bossAlive){ _bossBeatT+=dt; if(_bossBeatT>=0.92){ _bossBeatT=0; try{ SFX.bossBeat(); }catch(e){} } } else _bossBeatT=0.45;

  /* portal */
  if(portal){ portal.t+=dt;
    if(portal.active&&overlap(P,portal)){ nextStage(); return; }
  }
  /* camera */
  var target=clamp(P.x+P.w/2-W/2,0,Math.max(0,worldW-W));
  camX+=(target-camX)*Math.min(1,dt*7);
  shake=Math.max(0,shake-dt*26);
  updateHUD();
}
function spawnTrail(){
  /* v1.8: dash afterimages are now GHOST SNAPSHOTS of the hero sprite in the
     dashing pose (feet-anchored, forward-tilted, fading) instead of a plain
     blue blob; throttled to ~30/s so a dash leaves ~5 ghosts. */
  if((typeof P._ghostAt!=='number'||time-P._ghostAt>0.032)&&parts.length<442){ P._ghostAt=time; parts.push({ghost:true,x:P.x+P.w/2,y:P.y+P.h,face:P.face,spr:CHARACTERS[activeCharId()].spr,tilt:0.36,vx:0,vy:0,life:0.26,t:0,col:'rgba(140,220,255,0.7)',size:16,trail:true}); }
  parts.push({x:P.x+P.w/2,y:P.y+P.h/2,vx:0,vy:0,life:0.16,t:0,col:'rgba(140,220,255,0.45)',size:10,trail:true});
}

/* ---------- draw ---------- */
function draw(){
  var th=THEMES[themeIdx()];
  var sx=shake?rnd(-shake,shake):0, sy=shake?rnd(-shake,shake):0;
  ctx.setTransform(viewScale,0,0,viewScale,0,0);
  ctx.save(); ctx.translate(sx,sy);
  var g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,th.sky[0]); g.addColorStop(1,th.sky[1]);
  ctx.fillStyle=g; ctx.fillRect(-10,-10,W+20,H+20);
  /* stars / sky deco — v2.0: driven by the per-scene sky table (day /
     dusk / night, moon phase per scene or date, blood moon in nightmare) */
  var _sky=sceneSky();
  if(_sky.kind!=='day'){
    ctx.fillStyle=(_sky.kind==='dusk')?'rgba(255,255,255,0.4)':'rgba(255,255,255,0.78)';
    stars.forEach(function(s){ var px=s.x-camX*0.25; if(px>-6&&px<W+6) ctx.fillRect(px,s.y,s.s,s.s); });
  }
  if(_sky.kind==='night'){ drawMoon(_sky.moon); }
  else if(_sky.kind==='dusk'){ ctx.fillStyle='#ffb347'; ctx.fillRect(W-196,96,64,64); ctx.fillStyle='rgba(255,179,71,0.22)'; ctx.fillRect(W-206,86,84,84); drawSkyClouds('dusk'); }
  else { ctx.fillStyle='#fff6c9'; ctx.fillRect(W-150,52,44,44); ctx.fillStyle='rgba(255,246,201,0.25)'; ctx.fillRect(W-158,44,60,60); drawSkyClouds('day'); }
  if(sceneFX().heat){ var hg=ctx.createLinearGradient(0,H-120,0,H); hg.addColorStop(0,'rgba(255,90,20,0)'); hg.addColorStop(1,'rgba(255,90,20,'+(0.10+0.03*Math.sin(time*2.4)).toFixed(3)+')'); ctx.fillStyle=hg; ctx.fillRect(0,H-120,W,120); } /* lava-edge glow: visual only, never damage */
  /* parallax hills : silhouettes sampled from simplex noise [5] (visual only) */
  ctx.fillStyle=th.far;
  for(var i=0;i<10;i++){ var hx=i*220-(camX*0.3%220); var hn1=stageNoise?stageNoise((hx+camX*0.3)*0.004,11.3):(((i*53)%70)/70-0.5); ctx.beginPath(); ctx.moveTo(hx-60,GROUND); ctx.lineTo(hx+50,GROUND-150-hn1*55); ctx.lineTo(hx+170,GROUND); ctx.fill(); }
  ctx.fillStyle=th.mid;
  for(var j=0;j<10;j++){ var hx2=j*260-(camX*0.55%260); var hn2=stageNoise?stageNoise((hx2+camX*0.55)*0.006,4.7):(((j*37)%46)/46-0.5); ctx.beginPath(); ctx.moveTo(hx2-60,GROUND); ctx.lineTo(hx2+70,GROUND-84-hn2*38); ctx.lineTo(hx2+200,GROUND); ctx.fill(); }
  /* drifting fog blobs from the same noise field [5] (visual only) */
  if(stageNoise&&fogBlobs.length){ ctx.fillStyle='#ffffff'; for(var fb2=0;fb2<fogBlobs.length;fb2++){ var fbb=fogBlobs[fb2]; var fx2=((fbb.bx*(W+420)-camX*0.15+Math.sin(time*0.07+fbb.ph)*26)%(W+340)); if(fx2<0) fx2+=W+340; fx2-=170; var fa2=0.045+0.03*(stageNoise(time*0.05+fbb.ph,7.7)*0.5+0.5); ctx.globalAlpha=fa2; ctx.beginPath(); ctx.ellipse(fx2,fbb.y+Math.sin(time*0.11+fbb.ph)*7,fbb.r,fbb.r*0.32,0,0,Math.PI*2); ctx.fill(); } ctx.globalAlpha=1; }

  ctx.save(); ctx.translate(-Math.round(camX),0);
  /* decos */
  decos.forEach(function(d){ drawDeco(d,th); });
  /* platforms */
  platforms.forEach(function(pl){
    if(pl.x+pl.w<camX-40||pl.x>camX+W+40) return;
    if(pl.ground){
      ctx.fillStyle=th.ground; ctx.fillRect(pl.x,pl.y,pl.w,pl.h);
      ctx.fillStyle=th.groundTop; ctx.fillRect(pl.x,pl.y,pl.w,14);
      ctx.fillStyle='rgba(0,0,0,0.18)';
      for(var gx=Math.floor(pl.x/46)*46; gx<pl.x+pl.w; gx+=46){ ctx.fillRect(gx,pl.y+26,22,6); var _hh=((gx*2654435761)>>>0)%100; ctx.fillStyle='rgba(255,255,255,0.07)'; ctx.fillRect(gx+6+(_hh%18),pl.y+46+(_hh%34),9,4); ctx.fillStyle=th.groundTop; if(_hh<55){ ctx.fillRect(gx+4+(_hh%30),pl.y-3,3,4); ctx.fillRect(gx+10+(_hh%22),pl.y-2,2,3); } ctx.fillStyle='rgba(0,0,0,0.18)'; }
    } else {
      ctx.fillStyle=th.plat; ctx.fillRect(pl.x,pl.y,pl.w,pl.h+6);
      ctx.fillStyle=th.platTop; ctx.fillRect(pl.x,pl.y,pl.w,7);
      ctx.fillStyle='rgba(0,0,0,0.15)'; for(var _qx=Math.floor(pl.x/38)*38; _qx<pl.x+pl.w; _qx+=38){ var _qh=((_qx*40503+((pl.y|0)*97))>>>0)%100; if(_qh<60) ctx.fillRect(_qx+5+(_qh%20),pl.y+10+(_qh%Math.max(4,pl.h-6)),8,3); }
      ctx.fillStyle=th.platTop; for(var _qx2=Math.floor(pl.x/26)*26; _qx2<pl.x+pl.w; _qx2+=26){ var _qh2=((_qx2*22695477+((pl.y|0)*31))>>>0)%100; if(_qh2<45) ctx.fillRect(_qx2+3+(_qh2%14),pl.y-2,2,3); }
      ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.fillRect(pl.x,pl.y+pl.h+2,pl.w,4);
      if(pl.cover){ /* arena cover pillar: solid column down to the ground */
        ctx.fillStyle=th.plat; ctx.fillRect(pl.x+pl.w/2-11,pl.y+pl.h,22,GROUND-pl.y-pl.h);
        ctx.fillStyle='rgba(0,0,0,0.3)'; ctx.fillRect(pl.x+pl.w/2-11,pl.y+pl.h,5,GROUND-pl.y-pl.h);
        ctx.fillStyle=th.platTop; ctx.fillRect(pl.x+pl.w/2-11,GROUND-8,22,8);
      }
      if(pl.tag){ ctx.fillStyle='rgba(0,0,0,0.55)'; ctx.font='bold 10px sans-serif'; ctx.textAlign='center'; ctx.fillText(pl.tag,pl.x+pl.w/2,pl.y-6); }
    }
  });
  drawWeather(); /* v2.0 environment weather layer */
  /* arena hazard zones: reserved skill positions, visual markers only
     (pulsing translucent zone + label); they deal no damage by design */
  arenaHazards.forEach(function(hz){
    if(hz.x+hz.w<camX-40||hz.x>camX+W+40) return;
    var col=HZ_COL[hz.kind]||'#ffffff';
    var pulse=0.16+0.07*Math.sin(time*3.2+hz.x*0.05);
    ctx.globalAlpha=pulse; ctx.fillStyle=col; ctx.fillRect(hz.x,hz.y,hz.w,hz.h); ctx.globalAlpha=1;
    ctx.strokeStyle=col; ctx.globalAlpha=0.75; ctx.lineWidth=2; ctx.setLineDash([7,5]); ctx.strokeRect(hz.x+1,hz.y+1,hz.w-2,hz.h-2); ctx.setLineDash([]); ctx.globalAlpha=1;
    ctx.font='bold 11px sans-serif'; ctx.textAlign='center';
    var tw=ctx.measureText(hz.label).width+12;
    ctx.fillStyle='rgba(0,0,0,0.6)'; ctx.fillRect(hz.x+hz.w/2-tw/2,Math.max(6,hz.y-22),tw,16);
    ctx.fillStyle='#fff'; ctx.fillText(hz.label,hz.x+hz.w/2,Math.max(18,hz.y-10));
  });
  /* portal */
  if(portal) drawPortal();
  if(portal&&portal.active){ /* v2.0 guidance: beacon + edge arrow so a high / mid-map portal is never lost */
    var _pcx=portal.x+33, _psy=portal.y+8;
    if(_pcx>camX-30&&_pcx<camX+W+30){
      var _bg2=ctx.createLinearGradient(0,_psy-190,0,_psy+70);
      _bg2.addColorStop(0,'rgba(125,211,252,0)'); _bg2.addColorStop(1,'rgba(125,211,252,'+(0.20+0.07*Math.sin(time*3)).toFixed(3)+')');
      ctx.fillStyle=_bg2; ctx.fillRect(_pcx-15,_psy-190,30,260);
    } else {
      var _dirA=_pcx<camX?-1:1, _ax=(_dirA<0?30:W-30)+camX, _ay=clamp(_psy,70,H-120); /* +camX: this block runs inside the world translate */
      ctx.fillStyle='rgba(10,14,30,0.85)'; ctx.beginPath(); ctx.arc(_ax,_ay,17,0,Math.PI*2); ctx.fill();
      ctx.fillStyle='#7dd3fc'; ctx.beginPath();
      ctx.moveTo(_ax+_dirA*9,_ay); ctx.lineTo(_ax-_dirA*6,_ay-7); ctx.lineTo(_ax-_dirA*6,_ay+7); ctx.closePath(); ctx.fill();
      ctx.font='bold 9px sans-serif'; ctx.textAlign='center'; ctx.fillText('Portal',_ax,_ay+26);
    }
  }
  /* items */
  items.forEach(function(it){
    var bob=Math.sin(time*5+it.x)*3;
    if(it.type==='weapon'){ var wob=WMAP[it.wid]; ctx.fillStyle='rgba(255,217,61,0.25)'; ctx.fillRect(it.x-19,it.y-19+bob,38,38); if(!drawWpn(it.wid,it.x-18,it.y-18+bob,36,36)){ ctx.font='19px sans-serif'; ctx.textAlign='center'; ctx.fillText(wob?WTYPE[wob.type].icon:'🗡️',it.x,it.y+7+bob); } ctx.fillStyle='#ffe97a'; ctx.font='bold 9px sans-serif'; ctx.textAlign='center'; ctx.fillText(wob?wob.name:'',it.x,it.y+28+bob); }
    else if(it.type==='coin'){ ctx.fillStyle='#ffd93d'; ctx.fillRect(it.x-6,it.y-6+bob,12,12); ctx.fillStyle='#f0a91e'; ctx.fillRect(it.x-3,it.y-3+bob,6,6); }
    else if(it.type==='potion'){ ctx.fillStyle='#2ed573'; ctx.fillRect(it.x-5,it.y-8+bob,10,16); ctx.fillStyle='#bff5d6'; ctx.fillRect(it.x-2,it.y-11+bob,4,4); ctx.fillStyle='#fff'; ctx.fillRect(it.x-1,it.y-3+bob,2,7); ctx.fillRect(it.x-3,it.y-1+bob,6,2); }
    else if(it.type==='hpotion'){ ctx.fillStyle='#d8b98a'; ctx.fillRect(it.x-2,it.y-12+bob,4,3); ctx.fillStyle='#7a1420'; ctx.fillRect(it.x-1,it.y-9+bob,2,3); ctx.fillStyle='#e63950'; ctx.fillRect(it.x-6,it.y-6+bob,12,14); ctx.fillStyle='#ff8fa3'; ctx.fillRect(it.x-3,it.y-3+bob,3,8); ctx.fillStyle='#fff'; ctx.fillRect(it.x-1,it.y-2+bob,2,6); ctx.fillRect(it.x-3,it.y,6,2); }
    else if(it.type==='star'){ ctx.fillStyle='#ffe97a'; ctx.fillRect(it.x-3,it.y-9+bob,6,18); ctx.fillRect(it.x-9,it.y-3+bob,18,6); ctx.fillStyle='#fff3b0'; ctx.fillRect(it.x-2,it.y-2+bob,4,4); }
    else { ctx.fillStyle='#ff4757'; ctx.fillRect(it.x-5,it.y-9+bob,10,16); ctx.fillRect(it.x-9,it.y-5+bob,18,9); ctx.fillStyle='#ff8fa0'; ctx.fillRect(it.x-2,it.y-7+bob,3,5); }
  });
  /* tombstones (breakable, graveyard themes) */
  tombs.forEach(function(t){
    if(t.gone) return;
    ctx.fillStyle='rgba(0,0,0,0.3)'; ctx.fillRect(t.x-2,t.y+t.h-3,t.w+4,4);
    ctx.fillStyle='#8d99ae'; ctx.fillRect(t.x,t.y+8,t.w,t.h-8);
    ctx.beginPath(); ctx.arc(t.x+t.w/2,t.y+8,t.w/2,Math.PI,0); ctx.fill();
    ctx.fillStyle='#6b7686'; ctx.fillRect(t.x+3,t.y+t.h-8,t.w-6,3);
    ctx.fillStyle='#454e5c'; ctx.fillRect(t.x+t.w/2-1,t.y+10,2,12); ctx.fillRect(t.x+t.w/2-4,t.y+14,8,2);
    ctx.fillStyle='rgba(255,255,255,0.20)'; ctx.fillRect(t.x+4,t.y+6,3,t.h-14);
  });
  /* chests */
  chests.forEach(function(c){
    var bobC=Math.sin(time*3+c.t)*1.5;
    var body=c.kind==='gold'?'#b97f16':(c.kind==='silver'?'#7e8ca3':(c.kind==='puzzle'?'#5a4a8a':'#7a4c1e'));
    var lid=c.kind==='gold'?'#f5c542':(c.kind==='silver'?'#c7d2e4':(c.kind==='puzzle'?'#9a7fe0':'#a8743c'));
    ctx.fillStyle='rgba(0,0,0,0.3)'; ctx.fillRect(c.x-2,c.y+24,34,4);
    ctx.fillStyle=body; ctx.fillRect(c.x,c.y+10+bobC,30,16);
    ctx.fillStyle=lid; ctx.fillRect(c.x-2,c.y+1+bobC,34,11);
    ctx.fillStyle='rgba(0,0,0,0.25)'; ctx.fillRect(c.x,c.y+10+bobC,30,3);
    ctx.fillStyle='#3a2c10'; ctx.fillRect(c.x+12,c.y+7+bobC,6,9);
    ctx.fillStyle='#ffe97a'; ctx.fillRect(c.x+13.5,c.y+9+bobC,3,4);
    if(Math.sin(time*4+c.t*3)>0.55){ ctx.fillStyle='#fff'; ctx.fillRect(c.x+4,c.y-4+bobC,3,3); ctx.fillRect(c.x+24,c.y-1+bobC,2,2); }
    ctx.fillStyle=c.kind==='gold'?'#ffd93d':(c.kind==='silver'?'#dfe8ff':'#e8c88a'); ctx.font='bold 10px sans-serif'; ctx.textAlign='center';
    ctx.fillText(chestLabel(c.kind),c.x+15,c.y-8+bobC);
  });
  drawNPCs();
  drawInteractives(); /* v2.0: props + puzzle objects */
  /* enemy shots */
  /* rings (world space) */
  rings.forEach(function(rg){ ctx.globalAlpha=clamp(1-rg.r/rg.maxR,0.15,0.9); ctx.strokeStyle=rg.col; ctx.lineWidth=5; ctx.beginPath(); if(rg.ground) ctx.arc(rg.x,rg.y,rg.r,Math.PI,2*Math.PI); else ctx.arc(rg.x,rg.y,rg.r,0,Math.PI*2); ctx.stroke(); ctx.globalAlpha=1; });
  /* v6 visual shock rings: expanding double ring, purely cosmetic */
  vrings.forEach(function(v){ var va=clamp(1-v.r/v.maxR,0,1); ctx.globalAlpha=va*0.85; ctx.strokeStyle=v.col; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(v.x,v.y,v.r,0,Math.PI*2); ctx.stroke(); ctx.globalAlpha=va*0.5; ctx.strokeStyle='#ffffff'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(v.x,v.y,Math.max(4,v.r*0.78),0,Math.PI*2); ctx.stroke(); ctx.globalAlpha=1; });
  /* telegraph warnings: red ring + filling inner circle = time left to move */
  warns.forEach(function(wn){ var pr=clamp(wn.t/wn.dur,0,1);
    ctx.globalAlpha=0.28+0.2*Math.sin(time*14); ctx.fillStyle='#ff2a3c'; ctx.beginPath(); ctx.arc(wn.x,wn.y,wn.r*pr,0,Math.PI*2); ctx.fill();
    ctx.globalAlpha=0.95; ctx.strokeStyle='#ff4757'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(wn.x,wn.y,wn.r,0,Math.PI*2); ctx.stroke();
    ctx.strokeStyle='#ffd93d'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(wn.x,wn.y-wn.r-8); ctx.lineTo(wn.x,wn.y+wn.r+8); ctx.stroke(); ctx.globalAlpha=1; });
  eshots.forEach(function(s){
    var k=s.kind||'spore';
    if(k==='arrow'||k==='dagger'){ ctx.fillStyle=k==='arrow'?'#c89a62':'#d8dde8'; ctx.fillRect(s.x-8,s.y-2,16,4); ctx.fillStyle='#fff'; ctx.fillRect(s.x+(s.vx>0?6:-9),s.y-3,3,6); }
    else if(k==='bone'){ ctx.fillStyle='#f2f2e8'; ctx.fillRect(s.x-7,s.y-3,14,6); ctx.fillRect(s.x-9,s.y-5,4,10); ctx.fillRect(s.x+5,s.y-5,4,10); }
    else if(k==='rock'){ ctx.fillStyle='#8a8f9a'; ctx.fillRect(s.x-9,s.y-8,18,16); ctx.fillStyle='#aab0bc'; ctx.fillRect(s.x-5,s.y-5,8,7); }
    else if(k==='fire'||k==='bossfire'){ ctx.fillStyle=k==='fire'?'#ff7a3c':'#ff5a3c'; ctx.fillRect(s.x-7,s.y-7,14,14); ctx.fillStyle='#ffd93d'; ctx.fillRect(s.x-3,s.y-3,6,6); }
    else if(k==='acid'){ ctx.fillStyle='#57cc4f'; ctx.fillRect(s.x-6,s.y-6,12,12); ctx.fillStyle='#b6ff7a'; ctx.fillRect(s.x-2,s.y-3,4,5); }
    else if(k==='web'){ ctx.fillStyle='#e8e8e8'; ctx.fillRect(s.x-7,s.y-7,14,14); ctx.fillStyle='#9aa3b8'; ctx.fillRect(s.x-5,s.y-1,10,2); ctx.fillRect(s.x-1,s.y-5,2,10); }
    else if(k==='phantom'){ ctx.globalAlpha=0.85; ctx.fillStyle='#9adbe8'; ctx.fillRect(s.x-6,s.y-6,12,12); ctx.fillStyle='#fff'; ctx.fillRect(s.x-2,s.y-2,4,4); ctx.globalAlpha=1; }
    else if(k==='slash'){ ctx.fillStyle='#aee9ff'; ctx.fillRect(s.x-4,s.y-11,8,22); ctx.fillStyle='#fff'; ctx.fillRect(s.x-2,s.y-7,4,14); }
    else if(k==='frostblob'){ ctx.fillStyle='#7ad7f0'; ctx.fillRect(s.x-6,s.y-6,12,12); ctx.fillStyle='#eafcff'; ctx.fillRect(s.x-2,s.y-3,4,5); }
    else if(k==='sting'){ ctx.fillStyle='#3a3a22'; ctx.fillRect(s.x-7,s.y-2,14,4); ctx.fillStyle='#b6ff7a'; ctx.fillRect(s.x+(s.vx>0?5:-8),s.y-1,3,2); }
    else if(k==='bandage'){ ctx.fillStyle='#f2ead2'; ctx.fillRect(s.x-8,s.y-4,16,8); ctx.fillStyle='#d9cba3'; ctx.fillRect(s.x-2,s.y-4,3,8); }
    else if(k==='vine'){ ctx.fillStyle='#3f9e4d'; ctx.fillRect(s.x-9,s.y-3,18,6); ctx.fillStyle='#7be382'; ctx.fillRect(s.x-4,s.y-6,5,4); ctx.fillRect(s.x+3,s.y+2,5,4); }
    else if(k==='toadspit'){ ctx.fillStyle='#8ee83e'; ctx.fillRect(s.x-6,s.y-6,12,12); ctx.fillStyle='#d8ffb0'; ctx.fillRect(s.x-2,s.y-2,4,4); }
    else if(k==='shadowbolt'){ ctx.fillStyle='#4a2a7a'; ctx.fillRect(s.x-7,s.y-7,14,14); ctx.fillStyle='#b26bff'; ctx.fillRect(s.x-3,s.y-3,6,6); }
    else if(k==='voidbolt'){ ctx.fillStyle='#2a1150'; ctx.fillRect(s.x-7,s.y-7,14,14); ctx.fillStyle='#b26bff'; ctx.fillRect(s.x-4,s.y-4,8,8); ctx.fillStyle='#fff'; ctx.fillRect(s.x-1,s.y-1,2,2); }
    else if(k==='crystal'){ ctx.fillStyle='#7ae0d4'; ctx.fillRect(s.x-8,s.y-3,16,6); ctx.fillStyle='#eafffb'; ctx.fillRect(s.x-3,s.y-1,6,2); }
    else if(k==='snowball'){ ctx.fillStyle='#eef6ff'; ctx.fillRect(s.x-8,s.y-8,16,16); ctx.fillStyle='#bfe0ff'; ctx.fillRect(s.x-4,s.y-4,6,6); }
    else if(k==='bomb'){ ctx.fillStyle='#2c2c34'; ctx.fillRect(s.x-7,s.y-7,14,14); ctx.fillStyle='#f2c14e'; ctx.fillRect(s.x-1,s.y-11,3,5); ctx.fillStyle='#ff7a3c'; ctx.fillRect(s.x-2,s.y-13,5,3); }
    else if(k==='missile'){ ctx.fillStyle='#c7d2e4'; ctx.fillRect(s.x-9,s.y-4,18,8); ctx.fillStyle='#ff5a3c'; ctx.fillRect(s.x-13,s.y-3,5,6); ctx.fillStyle='#ffd93d'; ctx.fillRect(s.x+(s.vx>0?8:-10),s.y-2,3,4); }
    else if(k==='laserbolt'){ ctx.fillStyle='#ffe14a'; ctx.fillRect(s.x-11,s.y-2,22,4); ctx.fillStyle='#fff'; ctx.fillRect(s.x-6,s.y-1,12,2); }
    else if(k==='thunderbolt'){ ctx.fillStyle='#ffe14a'; ctx.fillRect(s.x-3,s.y-8,6,16); ctx.fillRect(s.x-6,s.y-2,12,4); ctx.fillStyle='#fff'; ctx.fillRect(s.x-1,s.y-5,2,10); }
    else if(k==='iceshard'){ ctx.fillStyle='#aee9ff'; ctx.fillRect(s.x-7,s.y-3,14,6); ctx.fillStyle='#fff'; ctx.fillRect(s.x+(s.vx>0?4:-8),s.y-4,4,8); }
    else if(k==='starshot'){ ctx.fillStyle='#ffe97a'; ctx.fillRect(s.x-3,s.y-8,6,16); ctx.fillRect(s.x-8,s.y-3,16,6); ctx.fillStyle='#fff3b0'; ctx.fillRect(s.x-2,s.y-2,4,4); }
    else if(k==='petal'){ ctx.fillStyle='#ff9ecb'; ctx.fillRect(s.x-6,s.y-4,12,8); ctx.fillStyle='#ffd6ea'; ctx.fillRect(s.x-3,s.y-2,6,4); }
    else if(k==='curse'){ ctx.fillStyle='#b26bff'; ctx.fillRect(s.x-7,s.y-7,14,14); ctx.fillStyle='#efd6ff'; ctx.fillRect(s.x-3,s.y-3,6,6); }
    else { ctx.fillStyle='#c77dff'; ctx.fillRect(s.x-6,s.y-6,12,12); ctx.fillStyle='#efd6ff'; ctx.fillRect(s.x-2,s.y-2,4,4); }
  });
  /* enemies */
  enemies.forEach(function(e){ drawEnemy(e); });
  /* player shots */
  shots.forEach(function(sh){
    var dirS=sh.vx>=0?1:-1;
    if(sh.kind==='arrow'&&!sh._pfx){ var aw=sh.wfx; ctx.fillStyle=aw?aw.col:'#a8742c'; ctx.globalAlpha=0.35; ctx.fillRect(sh.x-13,sh.y-5,26,10); ctx.globalAlpha=1; ctx.fillStyle='#a8742c'; ctx.fillRect(sh.x-11,sh.y-2,22,4); ctx.fillStyle='#f4f7fa'; ctx.fillRect(sh.x+dirS*9,sh.y-4,5,8); ctx.fillStyle=aw?aw.col:'#ff6b7a'; ctx.fillRect(sh.x-dirS*13,sh.y-4,4,8); }
    else if(sh.kind==='bolt'&&!sh._pfx){ ctx.fillStyle='#8a93ad'; ctx.fillRect(sh.x-8,sh.y-3,16,6); ctx.fillStyle=sh.wfx?sh.wfx.col:'#ffd93d'; ctx.fillRect(sh.x+dirS*6,sh.y-4,4,8); }
    else if((sh.kind==='magic'||sh.kind==='ice'||sh.kind==='fireball')&&!sh._pfx){ var mc=sh.kind==='ice'?'#aee9ff':(sh.kind==='fireball'?'#ff7a3c':(sh.col||'#c77dff')); ctx.fillStyle=mc; ctx.fillRect(sh.x-7,sh.y-7,14,14); ctx.fillStyle='#fff'; ctx.fillRect(sh.x-3,sh.y-3,6,6); }
    else if(sh.kind==='quake'){ ctx.fillStyle=sh.col||'#e0aa3e'; ctx.fillRect(sh.x-14,GROUND-14,28,12); ctx.fillRect(sh.x-8,GROUND-20,16,8); ctx.fillStyle='#fff2c9'; ctx.fillRect(sh.x-3,GROUND-18,6,5); }
    else { ctx.fillStyle=sh.col||'#aee9ff'; ctx.fillRect(sh.x-14,sh.y-4,28,8); ctx.fillStyle='#fff'; ctx.fillRect(sh.x-6,sh.y-2,12,4); }
  });
  /* player */
  if(P&&state!=='menu') drawPlayer();
  if(P&&P.fairy&&state!=='menu'){ var fx2=P.x+P.w/2+Math.cos(time*2.6)*24, fy2=P.y-20+Math.sin(time*3.4)*6; ctx.fillStyle='#7CFC9A'; ctx.fillRect(fx2-3,fy2-3,6,6); ctx.fillStyle='#eaffea'; ctx.fillRect(fx2-1,fy2-1,2,2); ctx.fillStyle='rgba(255,255,255,0.8)'; ctx.fillRect(fx2-7,fy2-6,4,3); ctx.fillRect(fx2+3,fy2-6,4,3); }
  /* particles */
  parts.forEach(function(p){ var _pa=1-p.t/p.life; ctx.globalAlpha=_pa; ctx.fillStyle=p.col;
    if(p.ghost){ ctx.globalAlpha=_pa*0.42; ctx.save(); ctx.translate(p.x,p.y); ctx.rotate((p.tilt||0.2)*(p.face||1)); ctx.scale((p.face||1)*1.95,1.95); ctx.translate(-15,-40); drawSpr(p.spr,false,-5,0,40,40); ctx.restore(); } /* v6: afterimage matches the new x1.95 hero scale */
    else if(p.shape==='orb'){ ctx.beginPath(); ctx.arc(p.x,p.y,p.size/2,0,6.2832); ctx.fill(); }
    else if(p.shape==='petal'){ ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(p.rot||0); ctx.beginPath(); ctx.ellipse(0,0,p.size/2,p.size/4,0,0,6.2832); ctx.fill(); ctx.restore(); }
    else if(p.shape==='spark'){ ctx.strokeStyle=p.col; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(p.x-(p.vx||0)*0.032,p.y-(p.vy||0)*0.032); ctx.stroke(); }
    else if(p.shape==='shard'){ ctx.save(); ctx.translate(p.x,p.y); ctx.rotate((p.rot||0)+p.t*7); ctx.fillRect(-p.size/2,-p.size/4,p.size,p.size/2); ctx.restore(); }
    else ctx.fillRect(p.x-p.size/2,p.y-p.size/2,p.size,p.size); });
  ctx.globalAlpha=1;
  /* floats */
  ctx.font='bold 14px monospace'; ctx.textAlign='center';
  floats.forEach(function(f){ ctx.globalAlpha=1-f.t/0.9; ctx.fillStyle='#000'; ctx.fillText(f.txt,f.x+1,f.y+1); ctx.fillStyle=f.col; ctx.fillText(f.txt,f.x,f.y); });
  ctx.globalAlpha=1;
  ctx.restore(); ctx.restore();

  /* boss grand-effect full-screen flash (dark veil / domain / rift) */
  if(bossFlash>0){ ctx.globalAlpha=clamp(bossFlash,0,0.62); ctx.fillStyle=bossFlashCol; ctx.fillRect(0,0,W,H); ctx.globalAlpha=1; }
  if(wflash){ ctx.globalAlpha=0.16*Math.max(0,wflash.t/0.13); ctx.fillStyle=wflash.col; ctx.fillRect(0,0,W,H); ctx.globalAlpha=1; }
  pfxDraw();

  /* nightmare mode: permanent night veil over the world */
  if(gameMode==='nightmare'&&(state==='play'||state==='pause'||state==='weapon'||state==='shop'||state==='upgrade')){ ctx.fillStyle='rgba(9,11,46,0.34)'; ctx.fillRect(0,0,W,H); }

  /* stage label: bottom-center strip (top of the screen is the DOM HUD
     overlay now; bottom corners hold the touch keys, center stays free) */
  if(state==='play'||state==='pause'){
    ctx.font='bold 13px sans-serif'; ctx.textAlign='center';
    var lbl='Stage '+stage+' Stage · '+themeName()+' · Foes left '+enemies.length+' · You Lv.'+(P?P.lv:1)+' / Enemy Lv.'+Math.max(1,(P?P.lv:1)-1)+'~'+((P?P.lv:1)+2);
    var lw=ctx.measureText(lbl).width+22;
    ctx.fillStyle='rgba(0,0,0,0.55)'; ctx.fillRect(W/2-lw/2,H-32,lw,24);
    ctx.fillStyle='#fff'; ctx.fillText(lbl,W/2,H-15);
    if(P&&P.dashCd>0){ ctx.fillStyle='rgba(0,0,0,0.45)'; ctx.fillRect(W/2-55,H-58,110,18); ctx.fillStyle='#aee9ff'; ctx.font='11px sans-serif'; ctx.fillText('💨 Dash on cooldown',W/2,H-45); }
  }
}
function drawDeco(d,th){
  var x=d.x, base=GROUND;
  ctx.save(); ctx.translate(x,base); ctx.scale(d.s,d.s);
  if(th.deco==='tree'){
    ctx.fillStyle='#5a3d1e'; ctx.fillRect(-6,-64,12,64);
    ctx.fillStyle='#2e8b3e'; ctx.fillRect(-34,-118,68,44); ctx.fillRect(-24,-140,48,26); ctx.fillStyle='#46b356'; ctx.fillRect(-28,-110,20,14);
  } else if(th.deco==='crystal'){
    ctx.fillStyle='#7dd3fc'; ctx.fillRect(-5,-46,10,46); ctx.fillRect(-14,-26,7,26); ctx.fillRect(8,-32,8,32); ctx.fillStyle='#d6f3ff'; ctx.fillRect(-2,-42,3,30);
  } else if(th.deco==='rock'){
    ctx.fillStyle='#57281d'; ctx.fillRect(-22,-30,44,30); ctx.fillRect(-14,-46,26,18); ctx.fillStyle='#e05a1e'; ctx.fillRect(-16,-6,32,4);
  } else if(th.deco==='tower'){
    ctx.fillStyle='#3a3463'; ctx.fillRect(-20,-120,40,120); ctx.fillRect(-26,-132,52,14); ctx.fillStyle='#ffd93d'; ctx.fillRect(-6,-96,12,16); ctx.fillRect(-6,-58,12,16);
  } else if(th.deco==='bamboo'){
    ctx.fillStyle='#3a7a3a'; ctx.fillRect(-16,-110,7,110); ctx.fillRect(4,-130,7,130); ctx.fillRect(16,-90,6,90); ctx.fillStyle='#f9a8c0'; ctx.fillRect(-26,-128,16,10); ctx.fillRect(10,-142,18,10); ctx.fillStyle='#7ac74f'; ctx.fillRect(-14,-96,12,4); ctx.fillRect(6,-112,12,4);
  } else if(th.deco==='cactus'){
    ctx.fillStyle='#3a8a4a'; ctx.fillRect(-6,-70,12,70); ctx.fillRect(-20,-52,8,26); ctx.fillRect(-20,-52,14,7); ctx.fillRect(13,-62,8,32); ctx.fillRect(7,-62,14,7); ctx.fillStyle='#e8c86a'; ctx.fillRect(-24,-16,48,8);
  } else if(th.deco==='pineSnow'){
    ctx.fillStyle='#5a3d1e'; ctx.fillRect(-5,-40,10,40); ctx.fillStyle='#2e6a4a'; ctx.fillRect(-30,-96,60,22); ctx.fillRect(-22,-118,44,22); ctx.fillRect(-13,-136,26,20); ctx.fillStyle='#fff'; ctx.fillRect(-28,-98,56,5); ctx.fillRect(-11,-138,22,5);
  } else if(th.deco==='mushGiant'){
    ctx.fillStyle='#d8cbb0'; ctx.fillRect(-7,-44,14,44); ctx.fillStyle='#6a9e2e'; ctx.fillRect(-30,-72,60,20); ctx.fillRect(-20,-84,40,14); ctx.fillStyle='#c8f07a'; ctx.fillRect(-18,-64,10,7); ctx.fillRect(8,-66,9,7);
  } else if(th.deco==='cloud'){
    ctx.fillStyle='rgba(255,255,255,0.9)'; ctx.fillRect(-30,-96,60,16); ctx.fillRect(-20,-108,38,14); ctx.fillStyle='#ffd93d'; ctx.fillRect(-3,-124,6,16);
  } else if(th.deco==='coral'){
    ctx.fillStyle='#e07a9a'; ctx.fillRect(-4,-52,8,52); ctx.fillRect(-16,-34,7,20); ctx.fillRect(-16,-34,12,6); ctx.fillRect(10,-42,7,26); ctx.fillStyle='#3aa88f'; ctx.fillRect(-22,-12,44,6);
  } else if(th.deco==='maple'){
    ctx.fillStyle='#5a341e'; ctx.fillRect(-6,-70,12,70); ctx.fillStyle='#d9542e'; ctx.fillRect(-34,-122,68,42); ctx.fillRect(-22,-140,44,22); ctx.fillStyle='#f07a3a'; ctx.fillRect(-26,-108,18,12); ctx.fillRect(12,-96,14,10);
  } else if(th.deco==='tomb'){
    ctx.fillStyle='#6a6a82'; ctx.fillRect(-16,-52,32,52); ctx.fillRect(-16,-60,32,10); ctx.fillStyle='#3a3a4e'; ctx.fillRect(-8,-40,16,4); ctx.fillRect(-2,-46,4,14); ctx.fillStyle='#9ae07a'; ctx.fillRect(-24,-6,8,6); ctx.fillRect(16,-6,8,6);
  } else if(th.deco==='starCrystal'){
    ctx.fillStyle='#8a6ae0'; ctx.fillRect(-5,-58,10,58); ctx.fillRect(-15,-32,7,32); ctx.fillRect(9,-40,8,40); ctx.fillStyle='#e6dcff'; ctx.fillRect(-2,-52,3,36); ctx.fillStyle='#ffe97a'; ctx.fillRect(-20,-96,4,4); ctx.fillRect(14,-110,4,4);
  } else if(th.deco==='gear'){
    ctx.fillStyle='#7a8899'; ctx.fillRect(-18,-64,36,10); ctx.fillRect(-18,-28,36,10); ctx.fillRect(-5,-64,10,46); ctx.fillStyle='#f2c14e'; ctx.fillRect(-3,-46,6,6); ctx.fillStyle='#525e6e'; ctx.fillRect(-24,-10,48,10);
  } else if(th.deco==='bambooGrove'){
    ctx.fillStyle='#2e6b3e'; ctx.fillRect(-18,-124,7,124); ctx.fillRect(2,-140,7,140); ctx.fillRect(18,-104,6,104); ctx.fillStyle='#57b368'; ctx.fillRect(-16,-100,3,3); ctx.fillRect(4,-116,3,3); ctx.fillRect(20,-84,3,3); ctx.fillStyle='#8a93a5'; ctx.fillRect(-8,-30,16,30); ctx.fillStyle='#ffd93d'; ctx.fillRect(-4,-24,8,10); ctx.fillStyle='rgba(255,255,255,0.35)'; ctx.fillRect(-30,-70,60,8);
  } else if(th.deco==='thunderRock'){
    ctx.fillStyle='#574d75'; ctx.fillRect(-22,-52,44,52); ctx.fillRect(-12,-78,22,28); ctx.fillStyle='#ffe14a'; ctx.fillRect(-2,-96,4,20); ctx.fillRect(-8,-82,6,4); ctx.fillStyle='#443c61'; ctx.fillRect(-30,-8,60,8);
  } else if(th.deco==='harborDeco'){
    ctx.fillStyle='#6e4a22'; ctx.fillRect(-26,-16,52,10); ctx.fillRect(-4,-58,6,44); ctx.fillStyle='#f2e3c2'; ctx.fillRect(2,-56,20,26); ctx.fillStyle='#e8e8e8'; ctx.fillRect(-16,-108,10,108); ctx.fillStyle='#c93a3a'; ctx.fillRect(-16,-108,10,8); ctx.fillStyle='#ffd93d'; ctx.fillRect(-14,-96,6,8); ctx.fillStyle='#fff'; ctx.fillRect(16,-84,7,3); ctx.fillRect(26,-92,6,3);
  } else if(th.deco==='candyDeco'){
    ctx.fillStyle='#fff'; ctx.fillRect(-4,-64,8,64); ctx.fillStyle='#ff5a8a'; ctx.fillRect(-5,-64,3,64); ctx.fillStyle='#ff8ab5'; ctx.fillRect(-24,-96,48,32); ctx.fillStyle='#fff'; ctx.fillRect(-16,-88,10,10); ctx.fillRect(4,-80,12,8); ctx.fillStyle='#7ae0a3'; ctx.fillRect(-20,-10,40,8);
  } else if(th.deco==='voidDeco'){
    ctx.fillStyle='#3d1659'; ctx.fillRect(-18,-70,30,14); ctx.fillRect(-8,-52,16,10); ctx.fillStyle='#7a3fd1'; ctx.fillRect(-14,-66,8,5); ctx.fillStyle='#e6dcff'; ctx.fillRect(10,-96,3,3); ctx.fillRect(-22,-110,3,3); ctx.fillRect(18,-84,2,2); ctx.fillStyle='#b26bff'; ctx.fillRect(-2,-34,4,16);
  } else if(th.deco==='boneDeco'){
    ctx.fillStyle='#e8dcc0'; ctx.fillRect(-30,-26,60,10); ctx.fillRect(-26,-40,8,16); ctx.fillRect(18,-42,9,18); ctx.fillRect(-34,-30,8,8); ctx.fillRect(28,-32,8,8); ctx.fillStyle='#d9cba3'; ctx.fillRect(-6,-58,26,20); ctx.fillStyle='#6e5222'; ctx.fillRect(2,-50,5,5); ctx.fillRect(12,-50,5,5);
  } else {
    ctx.fillStyle='#3a3463'; ctx.fillRect(-20,-120,40,120); ctx.fillRect(-26,-132,52,14); ctx.fillStyle='#ffd93d'; ctx.fillRect(-6,-96,12,16); ctx.fillRect(-6,-58,12,16);
  }
  ctx.restore();
}
function drawPortal(){
  var p=portal, cxp=p.x+p.w/2;
  ctx.fillStyle='#22223a'; ctx.fillRect(p.x-6,p.y-8,10,p.h+8); ctx.fillRect(p.x+p.w-4,p.y-8,10,p.h+8); ctx.fillRect(p.x-6,p.y-12,p.w+12,10);
  if(p.active){
    var pu=0.75+Math.sin(time*6)*0.25;
    ctx.fillStyle='rgba(80,200,255,'+(0.5*pu)+')'; ctx.fillRect(p.x+4,p.y,p.w-8,p.h);
    ctx.fillStyle='rgba(190,240,255,'+(0.8*pu)+')'; ctx.fillRect(p.x+14,p.y+6,p.w-28,p.h-12);
    ctx.fillStyle='#fff'; ctx.font='bold 12px sans-serif'; ctx.textAlign='center'; ctx.fillText('Next Stage ▶',cxp,p.y-20);
  } else {
    ctx.fillStyle='rgba(90,90,120,0.5)'; ctx.fillRect(p.x+4,p.y,p.w-8,p.h);
    ctx.fillStyle='#cfd6ff'; ctx.font='bold 11px sans-serif'; ctx.textAlign='center'; ctx.fillText('🔒 Opens When Cleared',cxp,p.y-20);
  }
}
function drawEnemy(e){
  var flash=e.flash>0;
  var key=enemySprKey(e);
  var img=SPRITES[key]?key:null;
  var dh=Math.round(e.h*(e.kind==='boss'?1.24:1.22)), dw=dh; /* v6: draw height = collision h x1.22 (boss x1.24) — with the bigger boxes this lands at +25% visual for mobs, +~30% for bosses vs the v5 sizes */
  var bobY=0;
  if(e.kind==='slime') bobY=Math.abs(Math.sin(e.t*7))*3;
  else if(e.kind==='bat'||e.kind==='ghost'||e.kind==='imp') bobY=Math.sin(e.t*5+e.x*0.05)*2.5;
  else bobY=Math.sin(time*2.4+e.x*0.11)*1.2;
  var cxp=e.x+e.w/2;
  var dirSign=(P&&P.x+P.w/2<cxp)?-1:1;
  if(img){
    ctx.save(); ctx.translate(cxp,e.y+e.h-bobY); ctx.scale(dirSign,1);
    if(e.kind==='boss'){ ctx.globalAlpha=0.3+0.12*Math.sin(time*5); ctx.fillStyle=e.col; ctx.fillRect(-dw/2-9,-dh-9,dw+18,dh+14); ctx.globalAlpha=1; }
    drawSpr(key,flash,-dw/2,-dh,dw,dh);
    ctx.restore();
  } else {
    /* fallback body, only reached if a sprite key is missing (v5 set covers all kinds) */
    var by=e.y-bobY, bw2=e.w, bh2=e.h;
    ctx.save(); ctx.translate(cxp,by+bh2); ctx.scale(dirSign,1);
    if(e.kind==='boss'){ ctx.globalAlpha=0.3+0.12*Math.sin(time*5); ctx.fillStyle=e.col; ctx.fillRect(-bw2/2-9,-bh2-9,bw2+18,bh2+14); ctx.globalAlpha=1; }
    ctx.fillStyle=flash?'#ffffff':e.col; ctx.fillRect(-bw2/2,-bh2,bw2,bh2);
    ctx.fillStyle='rgba(0,0,0,0.28)'; ctx.fillRect(-bw2/2,-bh2*0.32,bw2,bh2*0.32);
    ctx.fillStyle='rgba(255,255,255,0.35)'; ctx.fillRect(-bw2/2+3,-bh2+3,Math.max(4,bw2*0.3),4);
    var ey=-bh2*0.62, ex1=bw2*0.16;
    ctx.fillStyle='#fff'; ctx.fillRect(ex1-4,ey-4,8,8); ctx.fillRect(-ex1-4,ey-4,8,8);
    ctx.fillStyle='#1d1428'; ctx.fillRect(ex1-2,ey-2,4,4); ctx.fillRect(-ex1-2,ey-2,4,4);
    ctx.fillStyle='#1d1428'; ctx.fillRect(-5,-bh2*0.3,10,3);
    if(e.kind==='boss'){ ctx.fillStyle='#f2b134'; ctx.fillRect(-bw2*0.3,-bh2-10,bw2*0.6,7); ctx.fillRect(-bw2*0.3,-bh2-15,6,6); ctx.fillRect(-3,-bh2-16,6,7); ctx.fillRect(bw2*0.3-6,-bh2-15,6,6); ctx.fillStyle='#d84040'; ctx.fillRect(-3,-bh2-8,6,4); }
    else if(e.kind==='treant'||e.kind==='maneater'){ ctx.fillStyle='#2e8b3e'; ctx.fillRect(-bw2/2-2,-bh2-8,bw2+4,8); }
    else if(e.kind==='wasp'||e.kind==='butterfly'||e.kind==='icefairy'||e.kind==='starfairy'){ ctx.fillStyle='rgba(255,255,255,0.75)'; var wf=Math.sin(time*22+e.x)*3; ctx.fillRect(-bw2/2-13,-bh2+2+wf,12,6); ctx.fillRect(bw2/2+1,-bh2+2-wf,12,6); }
    else if(e.kind==='crab'||e.kind==='scorpion'||e.kind==='crystalscorp'){ ctx.fillStyle=flash?'#fff':e.col; ctx.fillRect(-bw2/2-9,-bh2*0.5,9,7); ctx.fillRect(bw2/2,-bh2*0.5,9,7); ctx.fillRect(bw2/2-2,-bh2-8,5,10); }
    else if(e.kind==='boar'||e.kind==='snowwolf'||e.kind==='lavadog'||e.kind==='werewolf'){ ctx.fillStyle='#fff'; ctx.fillRect(ex1+2,-bh2*0.34,4,6); ctx.fillRect(ex1-5,-bh2*0.34,4,6); }
    else if(e.kind==='mech'||e.kind==='gargoyle'||e.kind==='shadowgolem'||e.kind==='magmagolem'){ ctx.fillStyle='rgba(0,0,0,0.35)'; ctx.fillRect(-bw2/2,-bh2,bw2,6); ctx.fillStyle='#ffd93d'; ctx.fillRect(-2,-bh2+1,4,4); }
    if((e.shieldT||0)>0){ ctx.strokeStyle='rgba(122,215,240,0.9)'; ctx.lineWidth=3; ctx.strokeRect(-bw2/2-5,-bh2-5,bw2+10,bh2+8); }
    ctx.restore();
  }
  if((e.shieldT||0)>0){ ctx.strokeStyle='rgba(122,215,240,0.9)'; ctx.lineWidth=3; ctx.strokeRect(e.x-5,e.y-bobY-5,e.w+10,e.h+8); }
  if(e.stunT>0){ ctx.fillStyle='#ffe97a'; ctx.font='12px sans-serif'; ctx.textAlign='center'; ctx.fillText('💫',cxp,e.y-24); }
  /* level tag: always visible so the follow-player scaling is readable */
  ctx.fillStyle='rgba(0,0,0,0.55)'; ctx.font='bold 10px sans-serif'; ctx.textAlign='center';
  var lvLabel='Lv.'+(e.lv||1);
  ctx.fillText(lvLabel,e.x+e.w/2,e.y-16);
  /* hp bar */
  if(e.hp<e.maxHp){
    var w=Math.max(e.w,44), bx=e.x+e.w/2-w/2;
    ctx.fillStyle='rgba(0,0,0,0.6)'; ctx.fillRect(bx,e.y-13,w,7);
    ctx.fillStyle='#ff4757'; ctx.fillRect(bx+1,e.y-12,(w-2)*clamp(e.hp/e.maxHp,0,1),5);
    if(e.kind==='boss'){ ctx.fillStyle='#fff'; ctx.font='bold 11px sans-serif'; ctx.textAlign='center'; ctx.fillText('👑 '+(e.bossName||'Slime King')+' · Lv.'+(e.lv||1),e.x+e.w/2,e.y-26); }
  }
}
function drawPlayer(){
  /* ===== v1.8 procedural body animation =====
     The hero used to be ONE static sticker (idle bob of 0.8px) with only the
     weapon moving. Now a single POSE — tilt / squash-stretch / bob / shift /
     alpha / white-flash — is computed from live state and applied to the
     WHOLE figure+weapon group around the FEET pivot, so body and weapon
     perform as one actor. No new sprite frames; all canvas transforms.
     States: idle breathing (y swell 1~2px + scale breath, weapon sways with
     the same sine), run (forward lean by speed, bounce + stride squash,
     weapon carried at the side swinging with the stride), jump/fall
     (stretch up to 108% rising, tucked forward lean falling), landing &
     hard-stop squash (stamped in update()), per-class attack body work
     synced to the SAME atkAnim progress the weapon choreography uses
     (light lunge, great raise->chop, bow side-turn + release recoil,
     crossbow recoil, staff chant lean-back -> cast lean-in), hurt
     (backward tilt + knockback shift + white flash, stamped in
     hurtPlayer()), dash (strong forward tilt + stretch), death (ease-out
     fall to ~-81 degrees + fade, clocked from _deathAt; update() is stopped
     by then, so the pose is purely time-based and still plays). */
  var _cidA=activeCharId(), _AN=CHAR_ANIM[_cidA]||CHAR_ANIM.hero1;
  var _anSeed=CHAR_ORDER.indexOf(_cidA)*1.37;
  var _hAge=time-((typeof P._hurtAt==='number')?P._hurtAt:-9), _anHurt=(_hAge>=0&&_hAge<0.30&&!P.dead);
  var blink=P.invuln>0&&P.dashT<=0&&!_anHurt&&!P.dead&&Math.floor(time*16)%2===0;
  if(blink) return;
  var s=P.big?1.22:1;
  var cxp=P.x+P.w/2, by=P.y+P.h;
  var _anSpdR=clamp(Math.abs(P.vx)/(P.speed||375),0,1.25);
  var _anMoving=P.onGround&&Math.abs(P.vx)>24;
  var _anRunPh=P._runPhase||0;
  var _anBr=Math.sin(time*_AN.breathSpd+_anSeed);
  var _anTilt=0,_anScX=1,_anScY=1,_anBob=0,_anX=0,_anAlpha=1,_anWhite=false,_anWpnBob=0,_anWpnSway=0;
  if(P.dead){
    var _dAge=time-((typeof P._deathAt==='number'&&P._deathAt>=0)?P._deathAt:time), _dp=clamp(_dAge/0.85,0,1), _de=1-(1-_dp)*(1-_dp);
    _anTilt=-1.52*_de; _anBob=3.2*_de; _anAlpha=_dp<0.45?1:Math.max(0.12,1-(_dp-0.45)/0.55*0.88);
  } else if(!P.onGround){
    var _vyR=clamp(P.vy/1150,-1,1);
    if(_vyR<0){ _anScY=1+(-_vyR)*0.15; _anScX=1-(-_vyR)*0.08; _anTilt=_vyR*0.13; } /* v9: rising stretch to ~115%, clear back lean */
    else { _anScY=1-_vyR*0.09; _anScX=1+_vyR*0.05; _anTilt=_vyR*0.16; if(P.glide) _anTilt*=0.5; } /* falling: tucked hard, strong forward lean */
    _anWpnSway=_vyR*0.11;
  } else if(_anMoving){
    var _bPh=Math.abs(Math.sin(_anRunPh)), _sPh=Math.sin(_anRunPh*2);
    _anBob=-_bPh*_AN.bounceAmp; _anScY=1+_sPh*0.04; _anScX=1-_sPh*0.02;
    _anTilt=_AN.runTilt*_anSpdR;
    _anWpnBob=Math.sin(_anRunPh*2)*1.6; _anWpnSway=Math.sin(_anRunPh)*0.14;
  } else {
    _anBob=-_anBr*1.25*_AN.breathAmp; if(_cidA==='hero4') _anBob+=Math.sin(time*1.25+_anSeed)*1.1; /* priest: extra slow float, doubled */
    _anScY=1+_anBr*0.032*_AN.breathAmp; _anScX=1-_anBr*0.016*_AN.breathAmp;
    _anTilt=_anBr*0.02*_AN.breathAmp;
    _anWpnBob=_anBr*1.5*_AN.breathAmp; _anWpnSway=_anBr*0.075*_AN.breathAmp;
  }
  if(!P.dead){
    var _lAge=(time-((typeof P._landAt==='number')?P._landAt:-9))/0.24;
    if(_lAge>=0&&_lAge<1&&P.onGround){ var _lk=Math.sin(_lAge*Math.PI)*(P._landPow||0.6), _ls=_AN.landSquash*Math.min(1,_lk*1.5); _anScY*=1-_ls; _anScX*=1+_ls*0.7; } /* v9: landing squash up to ~20% (guard) then rebound */
    var _sAge=(time-((typeof P._stopAt==='number')?P._stopAt:-9))/0.18;
    if(_sAge>=0&&_sAge<1&&P.onGround&&!_anMoving){ var _sk=Math.sin(_sAge*Math.PI); _anScY*=1-0.10*_sk; _anScX*=1+0.06*_sk; _anTilt-=0.07*_sk; } /* braking squash, doubled */
    if(P.atkAnim>0){ /* body work aligned to the weapon's own atkAnim progress + release frames (v9: ~2x) */
      var _ap=clamp((0.20-P.atkAnim)/0.20,0,1), _cwT=(curW()||{}).type||'light', _env=Math.sin(_ap*Math.PI);
      if(_cwT==='light'){ _anTilt+=_env*0.30; _anX+=_env*6.5; _anBob+=_env*2.2; } /* big lunge: whole torso twists into the slash */
      else if(_cwT==='great'){ if(_ap<0.58){ var _ge=_ap/0.58; _anTilt-=0.22*_ge; _anBob-=3.2*_ge; _anScY*=1+0.04*_ge; } else { var _ge2=(_ap-0.58)/0.42; _anTilt+=(-0.22+0.62*_ge2*_ge2); _anBob+=4.6*_ge2; _anX+=4.0*_ge2; _anScY*=1-0.05*_ge2; } } /* raise high overhead (hold) -> whole-body press down on the chop */
      else if(_cwT==='bow'){ var _bk=_ap<0.65?(_ap/0.65):1; _anScX*=1-0.16*Math.sin(_bk*Math.PI/2); _anTilt-=0.11*_bk; if(_ap>=0.65){ var _brc=Math.sin(((_ap-0.65)/0.35)*Math.PI); _anX+=3.4*_brc; _anTilt+=0.10*_brc; } } /* lean BACK at full draw -> body sends forward as the arrow leaves */
      else if(_cwT==='crossbow'){ if(_ap>=0.30){ var _crc=1-(_ap-0.30)/0.70; _anX-=5.5*_crc; _anTilt-=0.08*_crc; } } /* trigger snap recoil, doubled */
      else { if(_ap<0.60){ var _ck=_ap/0.60; _anTilt-=0.16*_ck; _anBob-=2.6*_ck; _anScY*=1+0.03*_ck; } else { var _ck2=(_ap-0.60)/0.40; _anTilt+=0.28*Math.sin(_ck2*Math.PI*0.5); _anX+=3.6*_ck2; } } /* staff: deep lean-back chant -> thrust forward to cast */
    }
    if(P._pushAnim>0.02){ _anTilt+=0.19*P._pushAnim; _anX+=1.8*P._pushAnim; _anScY*=1-0.03*P._pushAnim; } /* hauling the stone block: shoulders down, whole body leaning onto the push line (P._pushAnim eased by the block solver) */
    if(P.dashT>0){ _anTilt+=0.40; _anScX*=1.10; _anScY*=0.94; _anBob-=1.0; }
    if(_anHurt){ var _hk=(1-_hAge/0.30)*(P._hurtPow||1); _anTilt-=0.36*_hk; _anX-=7.0*_hk; _anBob+=1.6*_hk; _anWhite=_hAge<0.13; }
  }
  ctx.save(); ctx.translate(cxp,by);
  /* v9: signature-colour ground ring under the hero's feet (world space,
     before the facing scale) — your character's colour is visible even
     mid-run, mid-jump, in a crowd of enemies. */
  if(!P.dead){ var _tc9=CHARACTERS[_cidA].tint; ctx.globalAlpha=0.30*_anAlpha; ctx.fillStyle=_tc9; ctx.beginPath(); ctx.ellipse(0,1.5,26,6.5,0,0,6.29); ctx.fill(); ctx.globalAlpha=0.75*_anAlpha; ctx.strokeStyle=_tc9; ctx.lineWidth=1.6; ctx.beginPath(); ctx.ellipse(0,1.5,26,6.5,0,0,6.29); ctx.stroke(); ctx.globalAlpha=_anAlpha; }
  ctx.scale(P.face*s*1.95,s*1.95); ctx.translate(-15,-40); /* v6 big-sprite pass: hero cell drawn 40x40 local x1.95 = 78px world (was x1.5 = 60px, +30%); feet pivot / hand anchors unchanged (same local box) */
  /* pose group: pivot at the feet (local 15,40) so squash/lean never lift the feet off the ground.
     v9: per-character silhouette scale multiplies in here (guard broad, ranger crouched, priest slim). */
  ctx.translate(15+_anX,40+_anBob); ctx.rotate(_anTilt); ctx.scale(_anScX*(_AN.scaleX||1),_anScY*(_AN.scaleY||1)); ctx.translate(-15,-40);
  ctx.globalAlpha=_anAlpha;
  /* flowing accessory strips (cloak / hood-tail / ribbons / ponytail) drawn
     BEHIND the sprite: they sway with the breath, stream backwards with
     speed, and lag behind the body tilt — the cheapest readable "cloth". */
  if(_AN.acc){ var _ac=_AN.acc;
    for(var _ai=0;_ai<_ac.n;_ai++){ var _sw=Math.sin(time*(2.1+_ai*0.35)+_ai*1.15+_anSeed)*0.09*_ac.sway*(_anMoving?1.6:1)-_anSpdR*0.34+_anTilt*0.5, _ln=_ac.len-_ai*2.2;
      ctx.save(); ctx.translate(_ac.x+_ai*(_ac.w+1.1),_ac.y); ctx.rotate(_sw); ctx.globalAlpha=_anAlpha*0.88;
      ctx.fillStyle=_ac.col; ctx.fillRect(-_ac.w/2,0,_ac.w,_ln);
      ctx.fillStyle=_ac.col2; ctx.fillRect(-_ac.w/2,_ln-2.6,_ac.w,2.6);
      ctx.restore(); }
    ctx.globalAlpha=_anAlpha;
  }
  /* hero pixel sprite (v6 coarse atlas), bottom-anchored; white variant while the hurt flash lasts.
     v9: signature-colour RIM LIGHT first — the hero's own atlas cell rendered
     as a flat tint silhouette ~8% larger behind the sprite, so each hero is
     outlined in their colour (cyan / violet / gold / mint / ember) and the
     five models can never blur into one another on a small screen. */
  var _charSpr=CHARACTERS[activeCharId()].spr;
  if(!_anWhite){ var _rr9=ATLAS_RECT[_charSpr]; if(_rr9){ ctx.globalAlpha=0.55*_anAlpha; ctx.drawImage(tintSheetFor(CHARACTERS[_cidA].tint),_rr9.x,_rr9.y,ATLAS_CELL,ATLAS_CELL,-6.6,-1.6,43.2,43.2); ctx.globalAlpha=_anAlpha; } }
  if(!drawSpr(_charSpr,_anWhite,-5,0,40,40)){ drawSpr('hero',_anWhite,-5,0,40,40); ctx.globalAlpha=0.30*_anAlpha; ctx.fillStyle=CHARACTERS[activeCharId()].tint; ctx.fillRect(-5,0,40,40); ctx.globalAlpha=_anAlpha; }
  /* held weapon : v6 weapon atlas sprite by equipped id (grip = the
     sprite's bottom-left handle, aligned to the hand; the parent
     transform already mirrors everything when facing left, so facing
     is inherited). Attack swing keeps the original angle/timing maths
     (sw from atkAnim); the sprite's inherent diagonal (-45deg) is
     compensated in the rotation. If the atlas is not ready or the id
     has no sprite, wpnDrawn stays false and the ORIGINAL procedural
     per-class drawing below runs unchanged — never a blank hand. */
  var cw=curW(), cwt=cw?cw.type:'light';
  var wpnDrawn=false;
  if(P.atkAnim>0){
    /* Per-class attack performance (v7): the SAME 0.20s atkAnim window is
       choreographed per weapon class so the action reads —
       light: fast alternating slashes with afterimages;
       great: raise overhead (55%) -> heavy chop;
       bow:   nock -> draw (string pulls back) -> release at 65%;
       crossbow: aim -> trigger snap + recoil at 30%;
       staff: raise & chant (element glow gathers at the tip) -> cast at 60%.
       Ranged projectiles spawn on the release frame (pendingShots). */
    var swA=Math.sin((0.20-P.atkAnim)/0.20*Math.PI);
    var _p=(0.20-P.atkAnim)/0.20;
    var DSA=(cwt==='great'?52:(cwt==='light'?44:42));
    var _rel=(cwt==='bow'?0.65:(cwt==='crossbow'?0.30:(cwt==='staff'?0.60:1)));
    if(cwt==='light'){
      /* v9: the slash now sweeps 3.1 rad (~178°) around the shoulder pivot —
         up-back over the head, down through the front — instead of the old
         2.0 rad wrist flick. Afterimages trail the wider arc. */
      var _dir=((P._swingAlt||0)%2===0)?1:-1;
      var _base=_dir>0?(-1.95+swA*3.1):(2.75-swA*3.1);
      ctx.globalAlpha=0.16; ctx.save(); ctx.translate(25,20); ctx.rotate(_base-_dir*0.85); drawWpn(cw.id,-DSA*0.14,-DSA*0.88,DSA,DSA); ctx.restore();
      ctx.globalAlpha=0.28; ctx.save(); ctx.translate(25,20); ctx.rotate(_base-_dir*0.42); drawWpn(cw.id,-DSA*0.14,-DSA*0.88,DSA,DSA); ctx.restore();
      ctx.globalAlpha=1;
      ctx.save(); ctx.translate(25,20); ctx.rotate(_base);
      wpnDrawn=drawWpn(cw.id,-DSA*0.14,-DSA*0.88,DSA,DSA);
      ctx.restore();
    } else if(cwt==='great'){
      /* v9: raise to -2.55 rad (blade high overhead), HOLD a beat with a
         tremble (0.45-0.58), then chop through to +1.35 — 3.9 rad (~223°)
         of travel with the body's press-down synced in the pose block. */
      var _rotG;
      if(_p<0.45){ var _e1=_p/0.45; _rotG=0.22+(-2.55-0.22)*(1-Math.pow(1-_e1,2)); }
      else if(_p<0.58){ _rotG=-2.55+Math.sin(time*42)*0.025; }
      else { var _e2=(_p-0.58)/0.42; _rotG=-2.55+(1.35+2.55)*_e2*_e2; }
      ctx.save(); ctx.translate(25,20+(_p>=0.58?3.5:0)); ctx.rotate(_rotG);
      wpnDrawn=drawWpn(cw.id,-DSA*0.14,-DSA*0.88,DSA,DSA);
      ctx.restore();
    } else if(cwt==='bow'){
      var _bkB=_p<_rel?(_p/_rel):1;
      ctx.save(); ctx.translate(27,20); ctx.rotate(0.16+_bkB*0.36+(_p>=_rel?(0.20*(1-Math.min(1,(_p-_rel)/0.35))):0));
      wpnDrawn=drawWpn(cw.id,-DSA*0.14,-DSA*0.88,DSA,DSA);
      ctx.restore();
      /* bowstring + nocked arrow, drawn over the sprite: the string's V
         pulls back with the draw, the arrow sits on the string until the
         release frame, then both snap straight. */
      ctx.save(); ctx.translate(29,19);
      var _pull=_p<_rel?(_p/_rel)*17:0; /* v9: full draw pulls the string 17px (was 11) — the bow visibly strains */
      ctx.strokeStyle='rgba(240,240,255,0.92)'; ctx.lineWidth=1.4;
      ctx.beginPath(); ctx.moveTo(9,-14); ctx.lineTo(3-_pull,0); ctx.lineTo(9,14); ctx.stroke();
      if(_p<_rel){
        ctx.strokeStyle='#e8d9b0'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(3-_pull,0); ctx.lineTo(31,0); ctx.stroke();
        ctx.fillStyle='#cfd6e4'; ctx.beginPath(); ctx.moveTo(31,0); ctx.lineTo(25,-3); ctx.lineTo(25,3); ctx.closePath(); ctx.fill();
        ctx.fillStyle=cw.col||'#ff9ecb'; ctx.fillRect(-1-_pull,-3,4,6);
      }
      ctx.restore();
    } else if(cwt==='crossbow'){
      var _rec=_p>=_rel?(-10*(1-(_p-_rel)/(1-_rel))):0; /* v9: recoil doubled */
      ctx.save(); ctx.translate(25+_rec,20); ctx.rotate(0.5);
      wpnDrawn=drawWpn(cw.id,-DSA*0.14,-DSA*0.88,DSA,DSA);
      ctx.restore();
      if(_p<_rel){ /* loaded bolt resting on the rail until the trigger snaps */
        ctx.save(); ctx.translate(28,16); ctx.strokeStyle='#e8d9b0'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(-2,0); ctx.lineTo(24,0); ctx.stroke();
        ctx.fillStyle='#cfd6e4'; ctx.beginPath(); ctx.moveTo(24,0); ctx.lineTo(19,-2.6); ctx.lineTo(19,2.6); ctx.closePath(); ctx.fill(); ctx.restore();
      }
    } else { /* staff */
      /* v9: staff rises HIGH overhead (-1.15 rad) while the chant glow
         swells, then snaps forward to point at the enemy (+0.55) on the
         cast frame — raise-and-thrust, not a tilt. */
      var _ch=_p<_rel?(_p/_rel):1;
      var _rotS;
      if(_p<_rel){ _rotS=0.35+(-1.15-0.35)*Math.min(1,_ch*1.15); }
      else { var _ce3=Math.min(1,(_p-_rel)/0.18); _rotS=-1.15+(0.55+1.15)*_ce3; }
      ctx.save(); ctx.translate(25,18); ctx.rotate(_rotS);
      wpnDrawn=drawWpn(cw.id,-DSA*0.14,-DSA*0.88,DSA,DSA);
      ctx.restore();
      /* chant glow gathering at the staff tip; flashes on the cast frame */
      var _tipX=25+(DSA*0.8)*Math.sin(_rotS), _tipY=18-(DSA*0.8)*Math.cos(_rotS);
      var _gr=(3+_ch*9)*(_p>=_rel&&_p<0.8?1.6:1);
      ctx.globalAlpha=0.30; ctx.fillStyle=cw.col||'#c77dff'; ctx.beginPath(); ctx.arc(_tipX,_tipY,_gr*1.9,0,6.29); ctx.fill();
      ctx.globalAlpha=0.85; ctx.beginPath(); ctx.arc(_tipX,_tipY,_gr,0,6.29); ctx.fill(); ctx.globalAlpha=1;
      if(_ch>0.35&&_p<_rel&&parts.length<440&&Math.random()<0.5) parts.push({x:P.x+P.w/2+P.face*_tipX*1.5,y:P.y+P.h+(_tipY-40)*1.5,vx:rnd(-14,14),vy:rnd(-24,-6),life:0.22,t:0,col:cw.col||'#c77dff',size:3,shape:'star',rot:rnd(0,6.28)});
    }
    if(wpnDrawn){
      ctx.fillStyle='#ffd9b3'; ctx.fillRect(22,18,8,7);
      if(cwt==='light') drawSwingArc(cw,swA);
      else if(cwt==='great'&&_p>=0.58) drawSwingArc(cw,(_p-0.58)/0.42);
    }
  } else {
    var DSB=(cwt==='great'?40:(cwt==='light'?34:36));
    ctx.save(); ctx.translate(23,24+_anWpnBob); ctx.rotate(0.22+_anWpnSway); /* v1.8: carried weapon breathes / swings with the stride (same phase as the body) */
    wpnDrawn=drawWpn(cw.id,-DSB*0.14,-DSB*0.88,DSB,DSB);
    ctx.restore();
    if(wpnDrawn) ctx.fillStyle='#ffd9b3', ctx.fillRect(23,20,7,9);
  }
  if(!wpnDrawn&&P.atkAnim>0){
    var sw=Math.sin((0.20-P.atkAnim)/0.20*Math.PI);
    var _pf=(0.20-P.atkAnim)/0.20;
    if(cwt==='light'||cwt==='great'){
      var bl=cwt==='great'?54:38, bt=cwt==='great'?9:6;
      ctx.save(); ctx.translate(24,20); ctx.rotate(cwt==='great'?(-2.3+sw*3.6):(-1.9+sw*3.1)); /* v9: fallback blades sweep the same wide arcs */
      ctx.fillStyle='#ffd9b3'; ctx.fillRect(0,-3,9,6);
      ctx.fillStyle=cw.col; ctx.fillRect(8,-bt/2,bl,bt); ctx.fillStyle='rgba(255,255,255,0.65)'; ctx.fillRect(8,-1,bl,2);
      ctx.fillStyle='#f5c542'; ctx.fillRect(6,-4,4,8);
      ctx.restore();
      drawSwingArc(cw,sw);
    } else if(cwt==='bow'){
      ctx.save(); ctx.translate(26,20); ctx.rotate(-0.05);
      ctx.strokeStyle='#8a5a2e'; ctx.lineWidth=4; ctx.beginPath(); ctx.arc(6,0,17,-1.25,1.25); ctx.stroke();
      var _np=_pf<0.65?(_pf/0.65)*9:0, _tx=6+Math.cos(-1.25)*17, _ty=Math.sin(-1.25)*17, _bx=6+Math.cos(1.25)*17, _by=Math.sin(1.25)*17;
      ctx.strokeStyle='#e8e8e8'; ctx.lineWidth=1.5; ctx.beginPath(); ctx.moveTo(_tx,_ty); ctx.lineTo(4-_np,0); ctx.lineTo(_bx,_by); ctx.stroke();
      if(_pf<0.65){ ctx.strokeStyle='#e8d9b0'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(4-_np,0); ctx.lineTo(30,0); ctx.stroke(); ctx.fillStyle='#cfd6e4'; ctx.beginPath(); ctx.moveTo(30,0); ctx.lineTo(24,-3); ctx.lineTo(24,3); ctx.closePath(); ctx.fill(); }
      ctx.fillStyle='#ffd9b3'; ctx.fillRect(-2,-3,8,6);
      ctx.restore();
    } else if(cwt==='crossbow'){
      ctx.save(); ctx.translate(25+(_pf>=0.30?(-10*(1-(_pf-0.30)/0.70)):0),20); ctx.rotate(sw*0.22);
      ctx.fillStyle='#6e4a22'; ctx.fillRect(0,-3,26,6);
      ctx.strokeStyle='#4a3418'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(20,0,11,-1.2,1.2); ctx.stroke();
      ctx.fillStyle='#ffd9b3'; ctx.fillRect(-2,0,7,8);
      ctx.restore();
    } else {
      ctx.save(); ctx.translate(25,18); ctx.rotate(-1.1+sw*1.7);
      ctx.fillStyle='#6e4a8a'; ctx.fillRect(0,-3,30,5);
      ctx.fillStyle=cw.col; ctx.fillRect(28,-8,11,11); ctx.fillStyle='#fff'; ctx.fillRect(31,-5,5,5);
      if(_pf<0.60){ ctx.globalAlpha=0.4; ctx.fillStyle=cw.col; ctx.beginPath(); ctx.arc(33,-3,4+(_pf/0.60)*7,0,6.29); ctx.fill(); ctx.globalAlpha=1; }
      ctx.fillStyle='#ffd9b3'; ctx.fillRect(-2,-3,8,6);
      ctx.restore();
    }
  } else if(!wpnDrawn) {
    ctx.fillStyle='#ffd9b3'; ctx.fillRect(23,20,7,10);
    if(cwt==='light'){ ctx.fillStyle=cw.col; ctx.fillRect(27,26,17,4); ctx.fillStyle='#f5c542'; ctx.fillRect(25,24,4,8); }
    else if(cwt==='great'){ ctx.fillStyle=cw.col; ctx.fillRect(27,24,26,6); ctx.fillStyle='#f5c542'; ctx.fillRect(25,23,4,9); }
    else if(cwt==='bow'){ ctx.strokeStyle='#8a5a2e'; ctx.lineWidth=3.5; ctx.beginPath(); ctx.arc(31,22,13,-1.25,1.25); ctx.stroke(); }
    else if(cwt==='crossbow'){ ctx.fillStyle='#6e4a22'; ctx.fillRect(26,22,20,5); ctx.strokeStyle='#4a3418'; ctx.lineWidth=2.5; ctx.beginPath(); ctx.arc(42,24,8,-1.2,1.2); ctx.stroke(); }
    else { ctx.fillStyle='#6e4a8a'; ctx.fillRect(27,12,4,20); ctx.fillStyle=cw.col; ctx.fillRect(25,4,9,9); ctx.fillStyle='#fff'; ctx.fillRect(28,7,3,3); }
  }

  ctx.restore();
  /* dash cooldown mini bar */
  if(P.dashCd>0){ ctx.fillStyle='rgba(0,0,0,0.5)'; ctx.fillRect(P.x,P.y-10,P.w,4); ctx.fillStyle='#7dd3fc'; ctx.fillRect(P.x,P.y-10,P.w*(1-P.dashCd/P.dashCdMax),4); }
}

/* ---------- HUD ---------- */
function updateHUD(){
  if(!P) return;
  document.getElementById('hpBar').style.width=clamp(P.hp/P.maxHp*100,0,100)+'%';
  document.getElementById('hpText').textContent=Math.ceil(P.hp)+' / '+P.maxHp;
  document.getElementById('xpBar').style.width=clamp(P.xp/P.xpNext*100,0,100)+'%';
  document.getElementById('lvText').textContent='Lv.'+P.lv;
  document.getElementById('stageText').textContent=stage;
  var _ct=document.getElementById('coinText');
  if(animOn&&window.gsap&&_coinShown!==null&&_coinShown!==coins){ var _co={v:_coinShown}; _coinShown=coins; if(_coinTween) _coinTween.kill(); _coinTween=gsap.to(_co,{v:coins,duration:0.35,ease:'power1.out',overwrite:true,onUpdate:function(){ _ct.textContent=Math.round(_co.v); },onComplete:function(){ _ct.textContent=coins; }}); }
  else if(!(_coinTween&&_coinTween.isActive&&_coinTween.isActive())){ _coinShown=coins; _ct.textContent=coins; }
  document.getElementById('atkText').textContent=(P.weapons?effAtk():P.atk);
  var buffs=[];
  if(P.maxJumps>1) buffs.push('🪽 Double Jump');
  if(P.wave) buffs.push('🌙 Sword Aura');
  if(effCrit()>0.05||critMul()>2) buffs.push('🎯 CRIT '+Math.round(effCrit()*100)+'% · 💥 Crit DMG '+Math.round(critMul()*100)+'%');
  if(P.comboOn&&P.combo>1) buffs.push('🔢 Combo ×'+P.combo);
  if(P.fairy) buffs.push('🧚 Little Sprite');
  SPECIALS.forEach(function(sp){ if(specialsOwned[sp.id]) buffs.push(sp.icon+' '+sp.name); });
  if(P.vamp>0) buffs.push('🩸 Lifesteal '+P.vamp);
  if(P.thorn>0) buffs.push('🌵 Thorns '+P.thorn);
  if(P.regen>0) buffs.push('🌿 Restore');
  if(P.big) buffs.push('💪 Giant');
  if(P.dodge>0) buffs.push('💨 DODGE '+Math.round(P.dodge*100)+'%');
  if(P.shieldMax>0) buffs.push('✨ Shield '+Math.ceil(P.shield)+'/'+P.shieldMax);
  if(P.burn>0) buffs.push('🔆 Fire DMG '+P.burn);
  if(P.frost) buffs.push('❄️ Frost Slow');
  if(P.thunder) buffs.push('🌩️ Thunder');
  if(P.revive>0) buffs.push('🪶 Revive ×'+P.revive);
  if(P.webT>0) buffs.push('🕸️ Slowed by web');
  if(perm.atk+perm.hp+perm.def+perm.spd>0) buffs.push('🏛️ Permanent ATK +'+perm.atk+' HP+'+(perm.hp*10)+' DEF+'+perm.def);
  if(P.poisonT>0) buffs.push('☠️ Poisoned');
  if(P.xpMul>1) buffs.push('📜 XP ×'+P.xpMul.toFixed(2).replace(/0+$/,'').replace(/\.$/,''));
  document.getElementById('buffRow').innerHTML=buffs.map(function(b){return '<span class="buff">'+b+'</span>'}).join('');
  /* Only the weapon in hand gets a chip; tapping it switches to the other
     weapon (which then becomes the chip). Special equipment is NOT rendered
     in the HUD any more — renderStats() lists it in the stats panel. */
  var wr=document.getElementById('weaponRow');
  var wrSig=P.weapons?P.weapons.join(',')+'|'+P.wSlot:null;
  if(wr&&P.weapons&&P._wrSig!==wrSig){ P._wrSig=wrSig;
    var cw2=WMAP[P.weapons[P.wSlot]], tt2=cw2?WTYPE[cw2.type]:null;
    if(cw2&&tt2){ var stars=''; for(var st=0;st<cw2.tier;st++) stars+='★';
      wr.innerHTML='<button type="button" class="wchip" title="Tap to switch to the other weapon">'+wpnIconHTML(cw2.id,26,tt2.icon)+'<span>'+cw2.name+' '+stars+'</span><span class="chg">Tap me to switch weapon</span></button>';
      var chip=wr.querySelector('.wchip');
      if(chip) chip.addEventListener('click',function(){ switchWeapon(1-P.wSlot); });
    }
  }
  var _sb=document.getElementById('skillBtn');
  if(_sb){ var _cd=P.skillCd||0; _sb.textContent=_cd>0?('✦'+Math.ceil(_cd)):'✦'; _sb.classList.toggle('cd',_cd>0); _sb.title='Character skill 「'+CHARACTERS[activeCharId()].skill+'」（'+CHARACTERS[activeCharId()].name+' · Key '+keyLabel(binds.skill)+'）'+(_cd>0?(' · Cooldown '+_cd.toFixed(1)+'s'):' · Ready'); }
  var _sk=document.querySelector('.ctl[data-k="skill"]');
  if(_sk){ var _cov=_sk.querySelector('.cdov'); var _mx=skillCdMax(); if(_cov) _cov.style.height=(_mx>0?clamp((P.skillCd||0)/_mx*100,0,100):0)+'%'; _sk.classList.toggle('skill-ready',(P.skillCd||0)<=0&&state==='play'); }
}


/* ---------- save mode: browser-local persistent saves (localStorage) ----------
   Daily saving is ONE TAP: the gold HUD「💾 存档」button (and the pause-screen
   button) writes the full run into the current slot in localStorage right
   away, with a confirmation banner showing slot + time. Clearing a stage
   auto-saves into the same current slot (same call sites as before, now
   persisted). Saves survive closing the page IN THIS BROWSER ON THIS
   DEVICE; clearing browser data wipes them. Export/import of a JSON file
   remains only as a backup / cross-device path.
   Write/read symmetry: makeSave() writes SAVE_KEYS (all P stat fields incl.
   weapons/wSlot) + stage/coins/kills + perm + specials + when/ts, and
   applySave() reads back exactly those fields — nothing else is needed to
   resume a run. Normal (non-save) mode never writes: every write path is
   gated on saveMode, and quickSave() refuses in normal mode. */
var gameMode='normal'; /* 'normal' | 'endless' | 'nightmare' */
var saveMode=false, saveSlots=[null,null,null], saveCorrupt=[false,false,false], currentSlot=0, stateBeforeSave='menu', pendingWid=null, startWithSave=false;
var LS_PRE='pxRogue_save_', LS_CUR='pxRogue_currentSlot', lsFailWarned=false, lastSaveInfo='';
var SAVE_KEYS=['hp','maxHp','atk','def','speed','crit','atkCdMax','dashCdMax','dashPow','vamp','thorn','wave','big','regen','goldMul','magnet','lv','xp','xpNext','dodge','xpMul','luck','burn','frost','shield','shieldMax','revive','pierce','thunder','waveMul','maxJumps','weapons','wSlot','critDmg','poisonHit','comboOn','fairy','cloneChance','reflect','counter','perfectDodge','airDash','glide','gravitySlam','thornAura','slowmo','killEnergy','killCounter','elemRotate','gamble','curseKey','furyLow','weakStone','growthSword','chestRadar','merchant','weaponAffinity','dualMastery','chestMastery','bossHunter','eliteHunter','survivalWill'];
function lsKey(i){ return LS_PRE+i; }
function slotName(i){ return 'Save Slot '+(i+1); }
function isValidSave(sv){ return !!(sv&&sv.P&&Object.prototype.toString.call(sv.P.weapons)==='[object Array]'&&sv.P.weapons.length===2&&WMAP[sv.P.weapons[0]]&&WMAP[sv.P.weapons[1]]&&typeof sv.P.lv==='number'); }
function numOr(v,d){ var n=Number(v); return isFinite(n)?n:d; }
/* Sanitize any save that did NOT come from this page's own makeSave (imported
   files, older local data): every field is coerced to its expected type,
   the display timestamp is REGENERATED from the numeric ts (the file's own
   `when` string is never trusted), weapon ids are whitelist-checked, and
   anything of an unexpected type is dropped. Save-derived strings therefore
   can never carry markup into the innerHTML renderers below. */
function sanitizeSave(sv){
  var clean={v:1,scaleV:(sv.scaleV===2)?2:1,label:'Save',ts:0,when:'',stage:1,coins:0,kills:0,P:{},perm:{atk:0,hp:0,def:0,spd:0},specials:{},seed:null,genCalls:0,fxCalls:0};
  clean.char=(typeof sv.char==='string'&&CHARACTERS[sv.char])?sv.char:'hero1';
  clean.seed=(typeof sv.seed==='string'&&sv.seed)?sv.seed.slice(0,64):null; clean.genCalls=Math.max(0,Math.floor(numOr(sv.genCalls,0))); clean.fxCalls=Math.max(0,Math.floor(numOr(sv.fxCalls,0)));
  clean.ts=numOr(sv.ts,0); if(!(clean.ts>0)) clean.ts=Date.now();
  clean.when=new Date(clean.ts).toLocaleString('zh-CN');
  clean.stage=Math.min(9999,Math.max(1,Math.floor(numOr(sv.stage,1))));
  clean.coins=Math.max(0,Math.floor(numOr(sv.coins,0)));
  clean.kills=Math.max(0,Math.floor(numOr(sv.kills,0)));
  SAVE_KEYS.forEach(function(k){ var v=sv.P[k]; if(typeof v==='number'&&isFinite(v)) clean.P[k]=v; else if(typeof v==='boolean') clean.P[k]=v; });
  clean.P.weapons=[sv.P.weapons[0],sv.P.weapons[1]];
  clean.P.wSlot=(sv.P.wSlot===1)?1:0;
  clean.P.lv=Math.max(1,Math.floor(numOr(sv.P.lv,1)));
  if(sv.perm){ ['atk','hp','def','spd'].forEach(function(k){ clean.perm[k]=Math.max(0,Math.floor(numOr(sv.perm[k],0))); }); }
  if(sv.specials){ SPECIALS.forEach(function(sp){ if(sv.specials[sp.id]===true) clean.specials[sp.id]=true; }); }
  if(sv.frags&&Object.prototype.toString.call(sv.frags)==='[object Array]'){ clean.frags=[]; for(var fi=0;fi<storyBossTotal();fi++) clean.frags.push(sv.frags[fi]===true); }
  if(typeof sv.label==='string') clean.label=sv.label.slice(0,24);
  return clean;
}
function makeSave(label){
  var p={}; SAVE_KEYS.forEach(function(k){ p[k]=P[k]; });
  return {v:1,scaleV:2,char:((typeof P!=='undefined'&&P&&P.charId)?P.charId:selChar),seed:runSeedStr,genCalls:_genCalls,fxCalls:_fxCalls,label:label||'Manual Save',when:new Date().toLocaleString('zh-CN'),ts:Date.now(),stage:stage,coins:coins,kills:totalKillsRun,P:p,perm:{atk:perm.atk,hp:perm.hp,def:perm.def,spd:perm.spd},specials:(function(){var o={}; SPECIALS.forEach(function(sp){ o[sp.id]=!!specialsOwned[sp.id]; }); return o;})(),frags:storyFrags.slice()};
}
/* Persist one slot to localStorage. Memory copy is always kept, so a failed
   write never loses the in-session progress; the player is told clearly and
   pointed at the export-file fallback instead of failing silently. */
/* ---- v1.6 存档后端：localForage(IndexedDB) + lz-string 压缩；旧 localStorage 自动迁移（原键保留只读回退），后端失败回退 localStorage ---- */
var forageOK=!!(window.localforage&&window.LZString);
function packSave(sv){ try{ return 'LZ1:'+LZString.compressToUTF16(JSON.stringify(sv)); }catch(e){ return null; } }
function unpackSave(raw){
  try{
    if(typeof raw!=='string'||!raw) return null;
    var json=raw.indexOf('LZ1:')===0?LZString.decompressFromUTF16(raw.slice(4)):raw;
    if(!json) return null;
    var sv=JSON.parse(json);
    return isValidSave(sv)?sanitizeSave(sv):null;
  }catch(e){ return null; }
}
function persistForage(i,sv){
  var packed=packSave(sv);
  if(!packed){ legacyWriteSlot(i,sv); return; }
  localforage.setItem(lsKey(i),packed).then(function(){ return localforage.getItem(lsKey(i)); }).then(function(back){
    var chk=unpackSave(back);
    if(!chk||(chk.ts||0)!==(sv.ts||0)) legacyWriteSlot(i,sv); /* 写后校验不过：回退旧后端，绝不丢档 */
  }).catch(function(){ legacyWriteSlot(i,sv); });
}
function legacyWriteSlot(i,sv){
  try{ localStorage.setItem(lsKey(i), JSON.stringify(sv)); lastSaveInfo='✅ Saved to this device\'s browser (compatibility fallback):'+slotName(i)+' · '+sv.when+' · Lv.'+sv.P.lv+' · Stage '+sv.stage+' · Coins '+sv.coins; setSaveStatus(); refreshStartSaveUI(); }catch(e){}
}
function initForageSaves(){
  if(!forageOK) return;
  try{
    localforage.getItem(LS_CUR).then(function(cs){ var n=parseInt(cs,10); if(n>=0&&n<=2){ currentSlot=n; refreshStartSaveUI(); } }).catch(function(){});
    var jobs=[];
    for(var i=0;i<3;i++){ (function(i){
      jobs.push(localforage.getItem(lsKey(i)).then(function(raw){
        var sv=unpackSave(raw);
        if(sv){ if(!saveSlots[i]||(sv.ts||0)>=(saveSlots[i].ts||0)){ saveSlots[i]=sv; saveCorrupt[i]=false; } }
        else if(saveSlots[i]){ persistForage(i,saveSlots[i]); } /* 旧档迁移：转存新后端并写后校验；旧键保留不动 */
      }).catch(function(){ /* 新后端读取失败：已同步加载的旧档继续用，不丢档 */ }));
    })(i); }
    Promise.all(jobs).then(function(){ setSaveStatus(); refreshStartSaveUI(); if(state==='save') renderSaveList(); }).catch(function(){});
  }catch(e){}
}
function persistSlot(i,sv,auto){
  saveSlots[i]=sv; saveCorrupt[i]=false;
  if(forageOK){
    persistForage(i,sv); lsFailWarned=false;
    lastSaveInfo='✅ Saved (IndexedDB · lz-string compressed):'+slotName(i)+' · '+sv.when+' · Lv.'+sv.P.lv+' · Stage '+sv.stage+' · Coins '+sv.coins;
    setSaveStatus(); refreshStartSaveUI();
    return true;
  }
  var ok=true, errName='';
  try{ localStorage.setItem(lsKey(i), JSON.stringify(sv)); }
  catch(e){ ok=false; errName=(e&&e.name)||'Error'; }
  if(ok){ lsFailWarned=false; lastSaveInfo='✅ Saved to this browser:'+slotName(i)+' · '+sv.when+' · Lv.'+sv.P.lv+' · Stage '+sv.stage+' · Coins '+sv.coins; }
  else{
    lastSaveInfo='⚠️ Local save failed ('+errName+'): browser storage is unavailable or full. This session\'s progress is kept only within the current page — please back it up with "Export Save File" below, and do not close the page directly.';
    if(!auto||!lsFailWarned){ showBanner('⚠️ The save could not be written to the browser (storage unavailable / full). Please back it up with 「Export File」 in save management'); lsFailWarned=true; }
  }
  setSaveStatus(); refreshStartSaveUI();
  return ok;
}
function readLocalSlot(i){
  var raw=null;
  try{ raw=localStorage.getItem(lsKey(i)); }catch(e){ return {status:'unavailable'}; }
  if(raw===null||raw===undefined||raw==='') return {status:'empty'};
  try{ var sv=JSON.parse(raw); return isValidSave(sv)?{status:'ok',sv:sanitizeSave(sv)}:{status:'corrupt'}; }
  catch(e){ return {status:'corrupt'}; }
}
function refreshSlotsFromLS(){
  for(var i=0;i<3;i++){
    var r=readLocalSlot(i);
    if(r.status==='ok'){ if(!saveSlots[i]||(r.sv.ts||0)>=(saveSlots[i].ts||0)){ saveSlots[i]=r.sv; saveCorrupt[i]=false; } }
    else if(r.status==='corrupt'){ if(!saveSlots[i]) saveCorrupt[i]=true; }
  }
}
function setCurrentSlot(i){ currentSlot=i; try{ localStorage.setItem(LS_CUR,String(i)); }catch(e){} if(forageOK){ try{ localforage.setItem(LS_CUR,String(i)).catch(function(){}); }catch(e){} } }
function initLocalSaves(){
  try{ var c=parseInt(localStorage.getItem(LS_CUR),10); if(c>=0&&c<=2) currentSlot=c; }catch(e){}
  refreshSlotsFromLS();
  refreshStartSaveUI();
}
function setSaveStatus(){ var el=document.getElementById('saveStatus'); if(el) el.innerHTML=lastSaveInfo||'💾 Tap "Save" on any slot to store your current progress in this device\'s browser; clearing a stage auto-saves into the current slot. Everyday saves require no files.'; }
function autoSave(){ if(saveMode&&P&&P.weapons){ persistSlot(currentSlot, makeSave('Auto-Save'), true); } }
/* One-tap save from the HUD / pause screen: writes the current run to the
   current slot immediately. Normal mode is refused (its data must never
   land in a save slot). */
function quickSave(){
  if(!saveMode){ showBanner('⚪ '+(gameMode==='nightmare'?'Nightmare Mode':'Endless Mode')+'Cannot be saved; progress will not be stored'); return; }
  if(!P||!P.weapons||state==='menu'){ showBanner('⚠️ No run in progress yet — start a run before saving'); return; }
  if(state==='over'){ showBanner('💾 The progress at the end of this run has been auto-saved into'+slotName(currentSlot)+'(including permanent-growth decay)'); return; }
  var sv=makeSave('Manual Save');
  if(persistSlot(currentSlot,sv,false)){ SFX.save(); flashSaveBtn(); showBanner('✅ Saved!'+slotName(currentSlot)+' · Lv.'+sv.P.lv+' · Stage '+sv.stage+' Stage · '+sv.when); if(state==='save') renderSaveList(); }
}
function flashSaveBtn(){ var b=document.getElementById('saveBtn'); if(!b) return; var old=b.textContent; b.textContent='✅'; setTimeout(function(){ b.textContent=old; },1600); }
/* A fresh save-mode run should not silently overwrite an existing progress
   slot: prefer the current slot if free, else the first free slot, else the
   oldest save. */
function chooseNewRunSlot(){
  refreshSlotsFromLS();
  if(!saveSlots[currentSlot]&&!saveCorrupt[currentSlot]) return;
  for(var i=0;i<3;i++){ if(!saveSlots[i]&&!saveCorrupt[i]){ setCurrentSlot(i); return; } }
  var oldest=currentSlot, ots=Infinity;
  for(var j=0;j<3;j++){ if(saveSlots[j]){ var t=saveSlots[j].ts||0; if(t<ots){ ots=t; oldest=j; } } }
  setCurrentSlot(oldest);
}
function applySave(sv,slotIdx){
  if(!isValidSave(sv)){ showBanner('⚠️ Save invalid or corrupted'); return false; }
  sv=sanitizeSave(sv);
  if(sv.char&&CHARACTERS[sv.char]){ selChar=sv.char; saveCharSel(); } /* save's character wins — set BEFORE newPlayer() so passives/sprite/skill all build from it */
  P=newPlayer();
  SAVE_KEYS.forEach(function(k){ if(sv.P[k]!==undefined) P[k]=sv.P[k]; });
  if(sv.scaleV!==2){ /* pre-scale-batch save: body-relative stats were saved in old units */ P.speed=Math.min(690,Math.round((P.speed||375)*1.5)); P.dashPow=Math.round((P.dashPow||780)*1.5); P.magnet=Math.round((P.magnet||105)*1.5); }
  if(sv.perm){ ['atk','hp','def','spd'].forEach(function(k){ var v=parseInt(sv.perm[k],10); if(!isNaN(v)&&v>=0) perm[k]=Math.min(v,PERM_DEF[k].max); }); }
  specialsOwned={}; if(sv.specials){ SPECIALS.forEach(function(sp){ if(sv.specials[sp.id]) specialsOwned[sp.id]=true; }); }
  renderCharRow();
  storyFrags=(sv.frags&&sv.frags.length)?sv.frags.slice():[]; while(storyFrags.length<storyBossTotal()) storyFrags.push(false);
  storyEndingShown=(sv.stage||1)>storyFinalStage(); storyPendingEndless=false;
  stage=sv.stage||1; coins=sv.coins||0; kills=0; totalKillsRun=sv.kills||0;
  metaLv=P.lv; metaXp=P.xp; metaXpNext=P.xpNext;
  saveMode=true; gameMode='normal'; parts=[]; floats=[]; rings=[];
  if(typeof slotIdx==='number') setCurrentSlot(slotIdx);
  show('startScreen',false); show('overScreen',false); show('upgradeScreen',false); show('pauseScreen',false); show('saveScreen',false); show('weaponScreen',false); show('shopScreen',false);
  if(sv.seed) setRunSeed(sv.seed,sv.genCalls||0,sv.fxCalls||0); else setRunSeed(randomSeedString()); /* old saves without a seed get a fresh one */
  genStage();
  P.hp=sv.P.hp>0?Math.min(P.maxHp,sv.P.hp):Math.round(P.maxHp*0.5);
  state='play'; SFX.save(); startBgm(); showCtlHint(); try{ nsEnable(); }catch(e){}
  showBanner('📂 Save loaded: Stage '+stage+' Stage · Lv.'+P.lv+' · Dual weapons and upgrades restored (Save Mode · '+slotName(currentSlot)+'）');
  refreshMetaHint(); refreshStartSaveUI();
  try{ storyStageEnter(); }catch(e){}
  updateHUD(); return true;
}
function renderSaveList(){
  var el=document.getElementById('saveList'); if(!el) return;
  var html='';
  for(var i=0;i<3;i++){
    var sv=saveSlots[i], corrupt=saveCorrupt[i]&&!sv;
    var desc, storeLabel='Save';
    if(corrupt){ desc='⚠️ <b>This slot\'s save is corrupted</b> (data cannot be parsed). Click "Overwrite Save" to replace it with your current progress.'; storeLabel='Overwrite Save'; }
    else if(sv){ var wn=sv.P.weapons.map(function(id){ var w=WMAP[id]; return w?w.name:id; }).join(' + ');
      desc='Lv.'+sv.P.lv+' · Stage '+sv.stage+' · Coins '+sv.coins+' · Kills: '+sv.kills+'<br/>Weapon: '+wn+'<br/>🕐 '+sv.when; }
    else desc='(Empty) Click "Save" to store your current progress here';
    html+='<div class="save-slot"><div class="si"><div class="st">'+slotName(i)+(i===currentSlot?' <span style="color:#f5c542">· Current autosave slot</span>':'')+'</div><div class="sd">'+desc+'</div></div>'
      +'<button type="button" class="mini-btn gold" data-act="store" data-i="'+i+'">'+storeLabel+'</button>'
      +'<button type="button" class="mini-btn" data-act="load" data-i="'+i+'">Load</button>'
      +'<button type="button" class="mini-btn" data-act="del" data-i="'+i+'">Delete</button></div>';
  }
  el.innerHTML=html;
  var btns=el.querySelectorAll('button');
  for(var b=0;b<btns.length;b++){ (function(btn){ btn.addEventListener('click',function(){
    var i=parseInt(btn.getAttribute('data-i'),10), act=btn.getAttribute('data-act');
    if(act==='store'){
      if(stateBeforeSave==='menu'||!P||!P.weapons){ showBanner('⚠️ Start a run first (Save Mode), then save your progress to a slot'); return; }
      if(!saveMode){ showBanner('⚪ '+(gameMode==='nightmare'?'Nightmare Mode':'Endless Mode')+'Cannot be saved; nothing will be written to save slots'); return; }
      setCurrentSlot(i);
      var sv2=makeSave('Manual Save');
      if(persistSlot(i,sv2,false)){ SFX.save(); showBanner('✅ Saved to '+slotName(i)+': Stage '+stage+' Stage · Lv.'+P.lv+' · '+sv2.when); }
      renderSaveList();
    }
    else if(act==='del'){
      saveSlots[i]=null; saveCorrupt[i]=false;
      try{ localStorage.removeItem(lsKey(i)); }catch(e){}
      if(forageOK){ try{ localforage.removeItem(lsKey(i)).catch(function(){}); }catch(e){} }
      lastSaveInfo='🗑️ '+slotName(i)+' cleared.'; setSaveStatus(); refreshStartSaveUI();
      showBanner('🗑️ '+slotName(i)+' deleted'); renderSaveList();
    }
    else {
      if(saveCorrupt[i]&&!saveSlots[i]){ showBanner('⚠️ '+slotName(i)+'\'s save is corrupted and cannot be loaded; use your current progress and click "Overwrite Save"'); return; }
      if(!saveSlots[i]){ showBanner('⚠️ This slot is empty'); return; }
      if(applySave(saveSlots[i],i)){ stateBeforeSave='play'; }
    }
  }); })(btns[b]); }
  var ml=document.getElementById('saveModeLine');
  if(ml) ml.innerHTML=(saveMode?'🟢 <b>Normal Mode (saving enabled)</b>: click a slot\'s "Save" to save to this device immediately; clearing stages and switching weapons auto-save to the <b>current slot</b>.':'⚪ You are in <b>Endless / Nightmare Mode</b>: this mode cannot save; slots can only be loaded (loading any save returns you to Normal Mode).')+'<br/>Saves are stored in <b>this device\'s IndexedDB</b> (lz-string compressed; legacy localStorage saves are auto-migrated, with the original keys kept as fallback; valid only on the same device and browser — clearing browser data will erase them). Everyday saving <b>needs no file</b>; the export/import below is only for switching devices or long-term backup.';
  setSaveStatus();
}
/* Start-screen local-save summary + one-tap continue for the newest save. */
function refreshStartSaveUI(){
  var sum=document.getElementById('startSaveSummary'), bar=document.getElementById('continueBar');
  var latest=-1, latestTs=-1, lines=[];
  for(var i=0;i<3;i++){
    if(saveCorrupt[i]&&!saveSlots[i]) lines.push(slotName(i)+': ⚠️ Save corrupted (can be overwritten in Save Management)');
    else if(saveSlots[i]){ var sv=saveSlots[i]; lines.push(slotName(i)+'：Lv.'+sv.P.lv+' · Stage '+sv.stage+' Stage · 🪙 '+sv.coins+' · '+sv.when+(i===currentSlot?' · Current slot':'')); if((sv.ts||0)>=latestTs){ latestTs=sv.ts||0; latest=i; } }
    else lines.push(slotName(i)+': (Empty)');
  }
  if(sum) sum.innerHTML='💾 <b>Local saves (stored in this browser):</b><br/>'+lines.join('<br/>');
  if(bar){
    if(latest>=0){ var s2=saveSlots[latest];
      bar.style.display='flex';
      bar.innerHTML='<span>💾 Local save detected: <b>Lv.'+s2.P.lv+' · Stage '+s2.stage+' Stage · 🪙 '+s2.coins+'</b>（'+s2.when+')</span><button type="button" class="btn btn-hero btn-continue" id="continueBtn">▶ Continue</button>';
      var cb=document.getElementById('continueBtn');
      if(cb) cb.onclick=function(){ try{ tryLandscapeSafe(); }catch(e){} try{ if(applySave(saveSlots[latest],latest)){ stateBeforeSave='play'; } else { showBanner('⚠️ Failed to load save. Please check that slot in "Save Management"'); } }catch(e){ showBanner('⚠️ Failed to load save. Please check that slot in "Save Management"'); } };
    } else { bar.style.display='none'; bar.innerHTML=''; }
  }
}
function openSave(){
  if(state==='save') return;
  stateBeforeSave=state; state='save';
  if(stateBeforeSave==='pause') show('pauseScreen',false);
  refreshSlotsFromLS();
  renderSaveList(); show('saveScreen',true);
}
function closeSave(){
  show('saveScreen',false); state=stateBeforeSave;
  if(state==='pause') show('pauseScreen',true);
}
function exportSave(){
  var sv=null;
  if(stateBeforeSave!=='menu'&&P&&P.weapons) sv=makeSave('Export Save');
  else sv=saveSlots[currentSlot]||saveSlots[0]||saveSlots[1]||saveSlots[2];
  if(!sv){ showBanner('⚠️ No progress to export yet. Start a run first'); return; }
  try{
    var blob=new Blob([JSON.stringify(sv)],{type:'application/json'});
    var a=document.createElement('a'); a.href=URL.createObjectURL(blob);
    a.download='Long Night Star Patrol Save_Lv'+sv.P.lv+'_Stage '+sv.stage+'.json';
    document.body.appendChild(a); a.click();
    setTimeout(function(){ URL.revokeObjectURL(a.href); a.remove(); },400);
    SFX.save(); showBanner('⬇️ Save file exported (for backup). For everyday saving, just click "💾 Save" — no file needed');
  }catch(e){ showBanner('⚠️ Export failed, please try again'); }
}
function importSave(ev){
  var f=ev.target.files&&ev.target.files[0]; if(!f) return;
  var rd=new FileReader();
  rd.onload=function(){ try{ var sv=JSON.parse(rd.result); if(!isValidSave(sv)){ showBanner('⚠️ This file is not a valid save'); return; } sv=sanitizeSave(sv); if(applySave(sv)){ persistSlot(currentSlot,sv,false); stateBeforeSave='play'; showBanner('⬆️ Backup imported and saved to'+slotName(currentSlot)+', then just click "Continue" afterwards'); } }catch(e){ showBanner('⚠️ This file is not a valid save'); } };
  rd.readAsText(f); ev.target.value='';
}
/* weapon pickup choice */
function openWeaponPickup(wid){
  if(state!=='play') return;
  pendingWid=wid; state='weapon';
  var w=WMAP[wid]; if(!w){ state='play'; return; }
  var tt=WTYPE[w.type], stars=''; for(var st=0;st<w.tier;st++) stars+='★';
  document.getElementById('wpnNew').innerHTML='<div class="wt wpn-big">'+wpnIconHTML(w.id,52,tt.icon)+'<span>'+w.name+' '+stars+' · '+tt.label+'</span></div><div class="wd">'+w.desc+'<br/>ATK +'+w.atk+' · Attack Interval '+tt.cd+'s · '+(tt.mode==='melee'?('Attack Range '+tt.range):('Range '+tt.range))+' · Per-shot multiplier ×'+tt.dmgMul+'<br/>Signature effect: <b style="color:#ffd93d">'+w.fxName+'</b></div>';
  var btns=document.getElementById('wpnBtns'); btns.innerHTML='';
  [0,1].forEach(function(i){
    var cur=WMAP[P.weapons[i]];
    var b=document.createElement('button'); b.type='button'; b.className='btn ghost';
    b.innerHTML='Swap In '+(i+1)+' slot (current: '+(cur?wpnIconHTML(cur.id,22,'🗡️')+' '+cur.name:'None')+'）';
    b.onclick=function(){ P.weapons[i]=wid; pendingWid=null; show('weaponScreen',false); state='play'; SFX.pickupW(); showBanner('🗡️ Equipped: '+w.name); autoSave(); updateHUD(); flushChestExtra(); };
    btns.appendChild(b);
  });
  var d=document.createElement('button'); d.type='button'; d.className='btn ghost'; d.textContent='Discard (for 15 Coins)';
  d.onclick=function(){ coins+=15; pendingWid=null; show('weaponScreen',false); state='play'; SFX.coin(); updateHUD(); flushChestExtra(); };
  btns.appendChild(d);
  show('weaponScreen',true); SFX.up();
}

/* ---------- boss loot shop ----------
   Opens after clearing a boss stage (before the 3-choice upgrade).
   Coins buy: (1) one of 3 offered weapons, (2) star-ups for held weapons
   (star-up = swap to the same class one tier higher, 6 stars max),
   (3) permanent growth (see perm above; decays 30% per death, never wiped). */
var WPRICE=[0,50,90,150,230,340,500];
var STARUP_PRICE=[0,0,70,120,190,290,430];
var shopOffers=[], shopPendingBuy=-1;
function starStr(t){ var s=''; for(var i=0;i<t;i++) s+='★'; return s; }
function openShop(){
  var _gpPrev4=_genPhase; _genPhase=true;
  state='shop'; shopPendingBuy=-1;
  var base=weaponTierByStage();
  var tiers=[base,base,Math.min(6,base+1)];
  shopOffers=tiers.map(function(t){ return {wid:rollWeaponOfTier(t),sold:false}; });
  renderShop(); show('shopScreen',true);
  showBanner('🏆 Boss stage cleared! The loot shop is open — don\'t waste your Coins');
  _genPhase=_gpPrev4;
  _genPhase=_gpPrev4;
}
function renderShop(){
  var body=document.getElementById('shopBody'); if(!body) return;
  document.getElementById('shopSub').innerHTML='Current Coins <b style="color:#f5c542">'+coins+' 🪙</b> · Choose a slot to swap in when buying weapons or upgrading stars · Permanent growth decays by 30% on death, but never resets to zero';
  var html='';
  html+='<div class="shop-sec">🗡️ Exchange Weapons</div>';
  shopOffers.forEach(function(of,i){
    var w=WMAP[of.wid]; if(!w) return; var tt=WTYPE[w.type];
    var right;
    if(of.sold) right='<span style="color:#9aa3c7;font-size:12px;font-weight:700">Redeemed</span>';
    else if(shopPendingBuy===i) right='<button type="button" class="mini-btn gold" data-shop="slot" data-i="'+i+'" data-s="0">Equip to Slot 1</button><button type="button" class="mini-btn gold" data-shop="slot" data-i="'+i+'" data-s="1">Swap into Slot 2</button><button type="button" class="mini-btn" data-shop="cancelbuy">Cancel</button>';
    else right='<button type="button" class="mini-btn gold" data-shop="buy" data-i="'+i+'">Exchange · '+WPRICE[w.tier]+' 🪙</button>';
    html+='<div class="save-slot"><div class="si"><div class="st">'+wpnIconHTML(w.id,30,tt.icon)+' '+w.name+' <span style="color:#ffd93d">'+starStr(w.tier)+'</span></div><div class="sd">'+tt.label+' · ATK +'+w.atk+' · Effect: '+w.fxName+'</div></div>'+right+'</div>';
  });
  html+='<div class="shop-sec">⭐ Weapon Star-Up (becomes a same-type weapon one star higher)</div>';
  [0,1].forEach(function(i){
    var w=WMAP[P.weapons[i]]; if(!w) return;
    var right;
    if(w.tier>=6) right='<span style="color:#ffd93d;font-size:12px;font-weight:800">★ Maxed at 6 Stars</span>';
    else { var nw=pick(WEAPONS.filter(function(x){return x.type===w.type&&x.tier===w.tier+1}));
      right='<button type="button" class="mini-btn gold" data-shop="starup" data-i="'+i+'">Star-Up · '+STARUP_PRICE[w.tier+1]+' 🪙</button>';
      html+='<div class="save-slot"><div class="si"><div class="st">'+(i+1)+' slot · '+wpnIconHTML(w.id,26,'🗡️')+' '+w.name+' <span style="color:#ffd93d">'+starStr(w.tier)+'</span></div><div class="sd">After Star-Up → a random same-type '+starStr(w.tier+1)+' weapon (candidate example: '+(nw?wpnIconHTML(nw.id,22,'🗡️')+' '+nw.name:'')+', ATK +'+(nw?nw.atk:0)+' · '+(nw?nw.fxName:'')+'）</div></div>'+right+'</div>'; return; }
    html+='<div class="save-slot"><div class="si"><div class="st">'+(i+1)+' slot · '+wpnIconHTML(w.id,26,'🗡️')+' '+w.name+' <span style="color:#ffd93d">'+starStr(w.tier)+'</span></div><div class="sd">Already at max star level</div></div>'+right+'</div>';
  });
  html+='<div class="shop-sec">🏛️ Permanent Growth (decays 30% on death, never resets)</div>';
  ['atk','hp','def','spd'].forEach(function(k){
    var d=PERM_DEF[k], price=permPrice(k), maxed=perm[k]>=d.max;
    var right=maxed?'<span style="color:#ffd93d;font-size:12px;font-weight:800">Fully purchased</span>':'<button type="button" class="mini-btn gold" data-shop="perm" data-k="'+k+'">Buy · '+price+' 🪙</button>';
    html+='<div class="save-slot"><div class="si"><div class="st">'+d.icon+' '+d.name+' · '+d.unit+'</div><div class="sd">'+d.val()+' · Purchased '+perm[k]+' times'+(maxed?'':' · Next: '+price+' 🪙 (costs more each purchase)')+'</div></div>'+right+'</div>';
  });
  html+='<div class="shop-sec">👑 Special Equipment (limited · each unique · no star level, counts as 6-star on pickup · cannot be star-upgraded)</div>';
  SPECIALS.forEach(function(sp){
    var ownedS=!!specialsOwned[sp.id];
    var rightS=ownedS?'<span style="color:#b26bff;font-size:12px;font-weight:800">Owned · Active</span>':'<button type="button" class="mini-btn gold" data-shop="special" data-id="'+sp.id+'">Buy · '+sp.price+' 🪙</button>';
    html+='<div class="save-slot"><div class="si"><div class="st">'+wpnIconHTML(sp.id,30,sp.icon)+' '+sp.name+' <span style="color:#b26bff">Special</span></div><div class="sd">'+sp.slot+' · '+sp.desc+'</div></div>'+rightS+'</div>';
  });
  body.innerHTML=html;
  var btns=body.querySelectorAll('button');
  for(var b=0;b<btns.length;b++){ (function(btn){ btn.addEventListener('click',function(){
    var act=btn.getAttribute('data-shop');
    if(act==='buy'){ var i=parseInt(btn.getAttribute('data-i'),10); var w=WMAP[shopOffers[i].wid];
      if(coins<WPRICE[w.tier]){ showBanner('⚠️ Not enough Coins: '+w.name+' Requires '+WPRICE[w.tier]+' 🪙'); return; }
      shopPendingBuy=i; renderShop(); }
    else if(act==='cancelbuy'){ shopPendingBuy=-1; renderShop(); }
    else if(act==='slot'){ var i2=parseInt(btn.getAttribute('data-i'),10), s=parseInt(btn.getAttribute('data-s'),10); var w2=WMAP[shopOffers[i2].wid];
      if(coins<WPRICE[w2.tier]){ showBanner('⚠️ Not enough Coins'); shopPendingBuy=-1; renderShop(); return; }
      coins-=WPRICE[w2.tier]; if(P.merchant>0) coins+=Math.floor(WPRICE[w2.tier]*P.merchant); P.weapons[s]=w2.id; shopOffers[i2].sold=true; shopPendingBuy=-1;
      SFX.pickupW(); showBanner('🗡️ Redeemed and equipped: '+w2.name+' '+starStr(w2.tier)); autoSave(); updateHUD(); renderShop(); }
    else if(act==='starup'){ var i3=parseInt(btn.getAttribute('data-i'),10); var cur=WMAP[P.weapons[i3]];
      var price=STARUP_PRICE[cur.tier+1];
      if(coins<price){ showBanner('⚠️ Not enough Coins: star upgrade requires '+price+' 🪙'); return; }
      var nw=pick(WEAPONS.filter(function(x){return x.type===cur.type&&x.tier===cur.tier+1})); if(!nw) return;
      coins-=price; if(P.merchant>0) coins+=Math.floor(price*P.merchant); P.weapons[i3]=nw.id; SFX.up(); showBanner('⭐ Star-Up successful: '+cur.name+' → '+nw.name+' '+starStr(nw.tier)); autoSave(); updateHUD(); renderShop(); }
    else if(act==='perm'){ var k=btn.getAttribute('data-k'); var pr=permPrice(k);
      if(perm[k]>=PERM_DEF[k].max){ showBanner('⚠️ This permanent growth is fully purchased'); return; }
      if(coins<pr){ showBanner('⚠️ Not enough Coins: requires '+pr+' 🪙'); return; }
      coins-=pr; if(P.merchant>0) coins+=Math.floor(pr*P.merchant); perm[k]++;
      if(k==='atk') P.atk+=1; else if(k==='hp'){ P.maxHp+=10; P.hp+=10; } else if(k==='def') P.def+=1; else if(k==='spd') P.speed=Math.min(690,P.speed*1.03);
      SFX.up(); showBanner('🏛️ Permanent Growth: '+PERM_DEF[k].name+' '+PERM_DEF[k].unit+'（'+PERM_DEF[k].val()+'）'); autoSave(); updateHUD(); renderShop(); }
    else if(act==='special'){ var sp2=SPECMAP[btn.getAttribute('data-id')]; if(!sp2) return;
      if(specialsOwned[sp2.id]){ showBanner('⚠️ You already own this special equipment (each is unique)'); return; }
      if(coins<sp2.price){ showBanner('⚠️ Not enough Coins: '+sp2.name+' Requires '+sp2.price+' 🪙'); return; }
      coins-=sp2.price; if(P.merchant>0) coins+=Math.floor(sp2.price*P.merchant);
      grantSpecial(sp2.id); showBanner('👑 Special Equipment acquired: '+sp2.icon+' '+sp2.name+'（'+sp2.desc+'）'); autoSave(); updateHUD(); renderShop(); }
  }); })(btns[b]); }
}
function leaveShop(){
  show('shopScreen',false); shopPendingBuy=-1;
  showUpgradeChoices();
}

/* ---------- flow ---------- */
function show(id,on){ document.getElementById(id).classList.toggle('hidden',!on); if(on) uiPop(id); }
function startRun(){
  if(!CHARACTERS[selChar]) selChar='hero1';
  if(pendingSeedStr){ setRunSeed(pendingSeedStr); pendingSeedStr=null; }
  else setRunSeed(randomSeedString()); /* unseeded start = fresh random seed */
  var freshSaveStart=false;
  if(startWithSave){ saveMode=true; startWithSave=false; freshSaveStart=true; }
  syncMeta();
  runCount++;
  P=newPlayer(); stage=1; coins=0; kills=0; totalKillsRun=0; parts=[]; floats=[];
  try{ storyResetRun(); }catch(e){}
  genStage(); state='play';
  show('startScreen',false); show('modeScreen',false); show('noticeScreen',false); show('overScreen',false); show('upgradeScreen',false); show('pauseScreen',false);
  showBanner(runCount>1&&metaLv>1 ? ('Stage 1 · At Lv.'+metaLv+' set out again; monsters are also Lv.'+(metaLv-1)+'~'+(metaLv+2)) : ('Stage 1 · '+CHARACTERS[selChar].name+' enters battle (✦ '+CHARACTERS[selChar].skill+'）· '+THEMES[0].name+': Defeat all monsters!'));
  /* Non-core steps are isolated: a failure in SFX / BGM unlock / auto-save
     must never abort entering the game (the state switch above already ran). */
  try{ SFX.up(); }catch(e){}
  try{ startBgm(); }catch(e){}
  try{ nsEnable(); }catch(e){}
  if(saveMode){ try{ if(freshSaveStart) chooseNewRunSlot(); autoSave(); showBanner('💾 Save Mode: auto-saved to '+slotName(currentSlot)+', auto-updates on stage clear; tap 💾 in the top-right to open the save panel and save anytime'); }catch(e){} }
  updateHUD(); showCtlHint();
  try{ storyIntroOrToast(); }catch(e){}
}
function nextStage(){
  syncMeta(); /* level/xp carry across stages untouched */
  var clearedStage=stage;
  stage++;
  /* Story ending: clearing the stage of the boss whose table row carries
     the `final` flag plays the ending first (once per run), then the
     normal boss-shop flow resumes and the endless follow-up line is
     queued for the next stage. */
  var bdCleared=bossDefForStage(clearedStage);
  if(gameMode==='normal'&&bdCleared&&bdCleared.id===storyFinalBossId()&&bossRoundForStage(clearedStage)===1&&!storyEndingShown){
    storyEndingShown=true;
    showEnding(function(){ storyPendingEndless=true; openShop(); });
    return;
  }
  var proceed=function(){
    /* clearing a boss stage opens the loot shop first (buy weapons, star-up,
       permanent growth); the normal 3-choice upgrade comes after leaving */
    if(bossDefForStage(clearedStage)){ openShop(); return; }
    showUpgradeChoices();
  };
  /* v1.7 interlude: fixed order = clear -> interlude dialog (world frozen
     in 'story' state, skippable) -> shop / 3-choice -> next stage. */
  var il=(gameMode==='nightmare')?null:interludeLinesFor(clearedStage);
  if(il&&il.length){ state='story'; storyDialogEx(il,function(){ proceed(); }); return; }
  proceed();
}
function showUpgradeChoices(){
  var _gpPrev3=_genPhase; _genPhase=true;
  state='upgrade'; SFX.up();
  document.getElementById('upSub').textContent='About to enter Stage '+stage+' Stage · '+themeName()+' —— Choose one upgrade to take';
  var pool=UPGRADES.filter(function(u){ return !upBlocked(u); });
  // Balance: weight commons higher so epics stay rare in the 3-choice draw
  var weighted=[]; pool.forEach(function(u){ var w=u.rare==='e'?1:(u.rare==='r'?3:6); for(var wi=0;wi<w;wi++) weighted.push(u); });
  var picks=[]; var copy=weighted.slice();
  while(picks.length<3&&copy.length){ var cand=copy.splice(Math.floor(srand()*copy.length),1)[0]; if(picks.indexOf(cand)<0) picks.push(cand); }
  var grid=document.getElementById('upGrid'); grid.innerHTML='';
  picks.forEach(function(u){
    var b=document.createElement('button'); b.type='button'; b.className='up-card';
    b.innerHTML='<div class="up-icon">'+u.icon+'</div><div class="up-name">'+u.name+'</div><div class="up-desc">'+u.desc+'</div><span class="up-rare rare-'+u.rare+'">'+(u.rare==='e'?'Epic':u.rare==='r'?'Rare':'Common')+'</span>';
    b.onclick=function(){ u.apply(P); P.hp=Math.min(P.maxHp,P.hp+12); genStage(); state='play'; show('upgradeScreen',false); showBanner('Stage '+stage+' begins!'); autoSave(); updateHUD(); try{ storyStageEnter(); }catch(e){} };
    grid.appendChild(b);
  });
  show('upgradeScreen',true); updateHUD();
  _genPhase=_gpPrev3;
  if(animOn&&window.gsap){ try{ gsap.from('#upGrid .up-card',{y:18,opacity:0,duration:0.3,stagger:0.07,ease:'power2.out',clearProps:'all'}); }catch(e){} }
}
function gameOver(){
  if(P&&P.dead&&(typeof P._deathAt!=='number'||P._deathAt<0)) P._deathAt=time; /* death-fall animation clock (drawPlayer) */
  state='over'; nsDisable(); syncMeta();
  if(gameMode==='normal'){ deathCount++; saveDeathCount(); } /* counting rule: normal mode only; endless/nightmare deaths never count */
  var decayLost=decayPerm(); /* permanent growth decays 30% per death, never wiped */
  autoSave(); SFX.die(); shake=10;
  bestStage=Math.max(bestStage,stage); bestKill=Math.max(bestKill,totalKillsRun);
  document.getElementById('bestStage').textContent=bestStage;
  document.getElementById('bestKill').textContent=bestKill;
  document.getElementById('overStats').innerHTML=
    'Reached <b>Stage '+stage+' </b> · Level <b>Lv.'+P.lv+'</b><br/>Kills this run <b>'+totalKillsRun+'</b> monsters · Collect Coins <b>'+coins+'</b> 🪙<br/>⭐ <b>Level retained:</b> next run starts directly at <b>Lv.'+metaLv+'</b> start (includes ATK/HP bonuses from your level); monster levels scale with you and will not reset to Lv.1.'
    +(decayLost.length?('<br/>🏛️ <b>Permanent growth decays by 30%:</b>'+decayLost.join(' · ')+'(Not reset; still applies next run)'):'' )+(gameMode==='normal'?('<br/>💀 Times fallen <b>'+deathCount+'</b> (counted in Normal Mode only) — Lumi remembers every one, and so does the long night.'):'');
  var overStoryEl=document.getElementById('overStory');
  if(overStoryEl){ var _csd=CHAR_STORY[activeCharId()]; overStoryEl.textContent='✦ '+((_csd&&_csd.death)?_csd.death:STORY_DEATH[Math.floor(Math.random()*STORY_DEATH.length)]); }
  refreshMetaHint();
  setTimeout(function(){ show('overScreen',true); },650);
}
function refreshMetaHint(){
  var el=document.getElementById('metaHint');
  if(!el) return;
  var parts=[];
  if(metaLv>1) parts.push('⭐ Current retained level <b>Lv.'+metaLv+'</b> (EXP '+Math.floor(metaXp)+'/'+metaXpNext+') — dying and restarting doesn\'t drop your level, and monster levels stay within 2 of yours.');
  if(deathCount>0) parts.push('💀 Times Fallen <b>'+deathCount+'</b> (Normal Mode only; the more times you fall, the more Lumi\'s words change)');
  if(perm.atk+perm.hp+perm.def+perm.spd>0) parts.push('🏛️ Permanent Growth: ATK +'+perm.atk+' · HP +'+(perm.hp*10)+' · DEF +'+perm.def+' · Move Speed +'+(perm.spd*3)+'% (decays 30% on death, never resets)');
  el.innerHTML=parts.join('<br/>');
}
function pauseGame(){
  if(state!=='play') return; state='pause'; nsDisable();
  document.getElementById('pauseStats').innerHTML='Stage '+stage+' Stage · Lv.'+P.lv+' · ATK '+P.atk+' · DEF '+P.def+' · Crit '+Math.round(effCrit()*100)+'% · Crit DMG '+Math.round(critMul()*100)+'%<br/>Coins '+coins+' · Kills: '+totalKillsRun;
  show('pauseScreen',true);
}
function resumeGame(){ if(state!=='pause') return; state='play'; nsEnable(); show('pauseScreen',false); }

/* ---------- stats panel ----------
   Every number is read live from the same fields/functions combat uses
   (effAtk / effCrit / critMul / weaponCd / P.*), never hard-coded totals.
   P.atk / P.maxHp / P.def are cumulative fields, so their item share is the
   exact arithmetic residual: total - base - level bonus - permanent growth
   (- weapon share for attack, which effAtk adds on top of P.atk). */
var statsReturn='menu';
function pctTxt(x){ return Math.round(x*100)+'%'; }
function sgn(v){ return (v>0?'+':'')+(Math.round(v*100)/100); }
function renderStats(){
  if(!P) return;
  var w=curW(), wt=WTYPE[w.type];
  var lvAtk=(P.lv-1)*2, lvHp=(P.lv-1)*8;
  var wAtk=w.atk*(1+(P.weaponAffinity||0));
  var offW=WMAP[P.weapons[1-P.wSlot]];
  var dualAdd=(P.dualMastery&&offW&&offW!==w)?Math.floor(offW.atk*0.5):0;
  var atkItems=P.atk-12-lvAtk-perm.atk;
  var hpItems=P.maxHp-100-lvHp-perm.hp*10;
  var defItems=P.def-perm.def;
  var sageF=hasSpecial('sageStone')?1.2:1;
  var spdPermF=1+0.03*perm.spd;
  var spdResid=P.speed/(250*spdPermF);
  var cd=weaponCd();
  var elemBits=[], elemDet=[];
  if(P.burn>0){ elemBits.push('🔥+'+P.burn); elemDet.push('🔥 Item fire bonus <b>+'+P.burn+'</b> per hit (cap 14)'); }
  if(P.frost){ elemBits.push('❄️Slow'); elemDet.push('❄️ Item Frost: hits slow enemies by 45% for 1.2s'); }
  if(P.thunder){ elemBits.push('⚡Lightning Strike'); elemDet.push('⚡ Item Thunder: hits have a 20% chance to call lightning +12'); }
  if(P.poisonHit>0){ elemBits.push('☠️+'+P.poisonHit); elemDet.push('☠️ Item venom bonus <b>+'+P.poisonHit+'</b> per hit'); }
  if(P.elemRotate){ elemBits.push('🌈Rotation'); elemDet.push('🌈 Element Cycle: rotates every 10s — Fire +4 / Ice slow / Lightning 20% +10 / Venom +3'); }
  var wElem={'fire':'🔥 Current weapon: fire bonus +5/hit','fireball':'🔥 Current weapon: fireball explosion splashes 45%','triplefire':'🔥 Current weapon: triple-arrow fire bonus +5/hit','frostw':'❄️ Current weapon: hits slow by 45%','chain':'⚡ Current weapon: Chain Lightning 55% jumps to nearby enemies','meteor':'☄️ Current weapon: meteor explosion + chain lightning','genesis':'☄️ Current weapon: Meteor Explosion + Chain Lightning + Frost Slow','venom':'☠️ Current weapon: venom +4 and slow','emp':'⚡ Current weapon: Chain Lightning 50% + 15% stun','holy':'✨ Current weapon: 30% chance for Holy Light to restore 3 HP','siphon':'🩸 Current weapon: hits restore 6% of damage as HP'}[w.fx];
  if(wElem){ elemDet.push(wElem); elemBits.push(wElem.split('：')[0].replace(' Current weapon','')); }
  var rows=[
    {icon:CHARACTERS[activeCharId()].emoji,name:'Character · '+CHARACTERS[activeCharId()].name,val:'✦ '+CHARACTERS[activeCharId()].skill,det:'Active skill "<b>'+CHARACTERS[activeCharId()].skill+'</b>」：'+CHARACTERS[activeCharId()].skillDesc+'<br/>Cooldown <b>'+CHARACTERS[activeCharId()].cd+'s</b>'+(hasSpecial('echoBell')?'(Echo Bell -20% → actual '+skillCdMax().toFixed(1)+'s）':'')+' · Cast: keyboard <b>'+keyLabel(binds.skill)+'</b> / Mobile ✦ skill button<br/>Passive: <b>'+CHARACTERS[activeCharId()].passive+'</b> (already included in the stats below)<br/>To switch characters: on the start page, go to "Start Game" → the mode select page; takes effect next run'},
    {icon:'⚔️',name:'ATK',val:effAtk(),det:'Character base <b>12</b> · Level bonus <b>+'+lvAtk+'</b>（Lv.'+P.lv+', +2 per level)<br/>Permanent growth <b>+'+perm.atk+'</b> · Item upgrades and this run\'s growth <b>'+sgn(atkItems)+'</b><br/>Current weapon "'+w.name+'」<b>+'+(Math.round(wAtk*10)/10)+'</b> (weapon ATK '+w.atk+(P.weaponAffinity?' × Affinity ×'+(1+P.weaponAffinity).toFixed(2):'')+')<br/>Secondary weapon "'+(offW?offW.name:'None')+'」：'+(P.dualMastery?('<b>+'+dualAdd+'</b> (Dual Wield Mastery: off-hand weapon counts at 50% ATK)'):('Not counted toward ATK (requires the "Dual-Wield Mastery" item; once obtained, counts at 50%)'))+'<br/>Total (rounded) = <b>'+effAtk()+'</b> (matches the actual damage base used in combat)'},
    {icon:'🎯',name:'Crit Rate',val:pctTxt(effCrit()),det:'Base <b>5%</b> · Items <b>'+sgn((P.crit-0.05)*100)+'%</b>'+(hasSpecial('voidEye')?' · Special Equipment "Void Eye" <b>+6%</b>':' · Void Eye not owned (+6%)')+((w.fx==='crit'||w.fx==='phantom2')?'<br/>Current weapon affix: hit checks gain an extra <b>+8%</b> (combined with total Crit Rate)':'')+'<br/>Global cap <b>60%</b>; any excess has no effect'},
    {icon:'💥',name:'Crit DMG',val:Math.round(critMul()*100)+'%',det:'Base <b>200%</b> · Items <b>'+sgn((P.critDmg-2)*100)+'%</b>'+(hasSpecial('voidEye')?' · Special Equipment "Void Eye" <b>+15%</b>':' · Void Eye not owned (+15%)')},
    {icon:'⚡',name:'Attack Speed',val:(1/cd).toFixed(2)+' attacks/s',det:'Current weapon "'+wt.label+'" base interval <b>'+wt.cd+'s</b> · Per-shot multiplier <b>×'+wt.dmgMul+'</b><br/>Item Attack Speed multiplier <b>×'+(0.32/P.atkCdMax).toFixed(2)+'</b> (interval factor '+P.atkCdMax.toFixed(2)+' / 0.32）'+(hasSpecial('hourglass')?'<br/>Special equipment "Hourglass of Time": interval <b>×0.93</b>':'<br/>Hourglass of Time not owned (interval ×0.93)')+'<br/>Actual attack interval <b>'+cd.toFixed(2)+'s</b> = per second <b>'+(1/cd).toFixed(2)+'</b> times'},
    {icon:'👟',name:'Move Speed',val:Math.round(P.speed),det:'Base <b>375</b> · Permanent growth <b>×'+spdPermF.toFixed(2)+'</b> (+3% each × '+perm.spd+' times)<br/>Combined item & status multiplier <b>×'+spdResid.toFixed(2)+'</b><br/>Caps: item channel 630 · including permanent growth channel 690'+(P.webT>0?'<br/>⚠️ Currently slowed by a spider web (temporary status)':'')},
    {icon:'❤️',name:'HP',val:Math.ceil(P.hp)+' / '+P.maxHp,det:'Cap breakdown: Base <b>100</b> · Level bonus <b>+'+lvHp+'</b> (+8 per level)<br/>Permanent growth <b>+'+(perm.hp*10)+'</b> · Items <b>'+sgn(hpItems)+'</b><br/>Current HP <b>'+Math.ceil(P.hp)+'</b>'+(P.shieldMax>0?(' · Shield <b>'+Math.ceil(P.shield)+' / '+P.shieldMax+'</b> (absorbs damage first)'):' · No shield')+(P.regen>0?('<br/>HP Regen <b>+'+P.regen.toFixed(1)+' /s</b> (items)'):'')},
    {icon:'🛡️',name:'DEF',val:P.def,det:'Permanent growth <b>+'+perm.def+'</b> · Items <b>'+sgn(defItems)+'</b><br/>Each hit taken is reduced by a flat amount (minimum 1 damage)'},
    {icon:'💨',name:'Dodge Rate',val:pctTxt(P.dodge),det:'Item total <b>'+pctTxt(P.dodge)+'</b> (base 0%)<br/>Global cap <b>30%</b>'+(P.perfectDodge?'<br/>Learned "Perfect Dodge": invincibility lasts longer after a successful dodge':'')},
    {icon:'🩸',name:'Lifesteal',val:(Math.round(P.vamp*10)/10)+' / hit',det:'Item total <b>'+(Math.round(P.vamp*10)/10)+' HP / per hit</b> (cap 3)'+(w.fx==='siphon'?'<br/>Current weapon also has a blood-drinking effect: heal for <b>6%</b> of damage dealt':'')+(P.killEnergy>0?('<br/>Kill energy: each kill restores <b>'+P.killEnergy+'</b> (items)'):'')},
    {icon:'🏹',name:'Armor Penetration',val:pctTxt(P.pierce),det:'Item total <b>'+pctTxt(P.pierce)+'</b> (cap 40%)<br/>Actual effect: all damage ×(1 + Penetration); more beneficial against high-DEF enemies'},
    {icon:'🌈',name:'Elemental Bonus',val:elemBits.length?elemBits.join(' · '):'None',det:elemDet.length?elemDet.join('<br/>'):'No element attached: gain one from items (Flame/Frost/Thunder/Venom runes) or weapons with elemental effects'},
    {icon:'📜',name:'EXP Bonus',val:'×'+P.xpMul.toFixed(2),det:(hasSpecial('sageStone')?'Special Equipment "Sage\'s Stone" <b>×1.20</b> (included) · ':'Sage\'s Stone not owned (×1.20) · ')+'Item multiplier <b>×'+(P.xpMul/sageF).toFixed(2)+'</b><br/>Cap <b>×2.20</b> · Each level grants ATK +2, HP +8 (level is retained on death)'},
    {icon:'🪙',name:'Coin Bonus',val:'×'+P.goldMul.toFixed(2),det:(hasSpecial('sageStone')?'Special Equipment "Sage\'s Stone" <b>×1.20</b> (included) · ':'Sage\'s Stone not owned (×1.20) · ')+'Item multiplier <b>×'+(P.goldMul/sageF).toFixed(2)+'</b><br/>Cap <b>×3.00</b> · Applies to monster Coin drops'},
    {icon:'🍀',name:'Drop Rate Bonus (Luck)',val:pctTxt(P.luck),det:(hasSpecial('luckyCoinS')?'Special equipment "Lucky Coin" <b>+15%</b> (included) · Items <b>'+sgn((P.luck-0.15)*100)+'%</b>':'Lucky Coin not owned (+15%) · Item total <b>'+pctTxt(P.luck)+'</b>')+'<br/>Cap <b>40%</b> · Current effect: heart drop <b>'+Math.round((0.12+P.luck*0.3)*100)+'%</b> (base 12%) · Potion <b>'+Math.round((0.05+P.luck*0.15)*100)+'%</b> (base 5%) · Regular monster weapon drop <b>'+(3+P.luck*5).toFixed(1)+'%</b> (base 3%)'}
  ];
  document.getElementById('statsSub').innerHTML='Lv.'+P.lv+' · Stage '+stage+' · Current weapon: '+wpnIconHTML(w.id,24,'🗡️')+' '+w.name+'（'+wt.label+' '+w.tier+'★）'+(offW?(' · Off-hand weapon: '+wpnIconHTML(offW.id,24,'🗡️')+' '+offW.name):'')+' · Coins '+coins+'<br/>Values are read live from combat calculations; tap any row to expand its breakdown. The game pauses while this panel is open';
  var el=document.getElementById('statList'); var html='';
  rows.forEach(function(r,i){ html+='<button type="button" class="stat-row" data-si="'+i+'"><span class="sic">'+r.icon+'</span><span class="snm">'+r.name+'</span><span class="svl">'+r.val+'</span><span class="sarr">▾ Breakdown</span></button><div class="stat-det" id="statDet'+i+'">'+r.det+'</div>'; });
  el.innerHTML=html;
  var btns=el.querySelectorAll('.stat-row');
  for(var b=0;b<btns.length;b++){ (function(btn){ btn.addEventListener('click',function(){ var d=document.getElementById('statDet'+btn.getAttribute('data-si')); if(d) d.classList.toggle('open'); }); })(btns[b]); }
  /* Special equipment lives here now (it used to crowd the HUD): every piece
     with its owned state; the dragon sword keeps its one-tap equip action. */
  var sl=document.getElementById('specList');
  if(sl){ var sh='';
    SPECIALS.forEach(function(sp){ var owned=!!specialsOwned[sp.id]; var equipped=sp.id==='dragonSword'&&(P.weapons[0]==='sp_dragon'||P.weapons[1]==='sp_dragon');
      var status=owned?(sp.id==='dragonSword'?(equipped?'Equipped ✓':'Owned · Can equip'):'Active ✓'):'Not obtained';
      sh+='<div class="stat-row" style="cursor:default;'+(owned?'border-color:#b26bff':'opacity:.6')+'"><span class="sic">'+wpnIconHTML(sp.id,30,sp.icon)+'</span><span class="snm">'+sp.name+'</span><span class="svl" style="font-size:12px">'+status+'</span></div>'
        +'<div class="stat-det open">'+sp.slot+' · '+sp.desc+(sp.flavor?'<br/>✦ '+sp.flavor:'')+(owned?'':' · Source: very low chance from Boss Golden Chests / limited purchase in the Boss Shop ('+sp.price+' 🪙）')
        +(sp.id==='dragonSword'&&owned&&!equipped?'<br/><button type="button" class="mini-btn gold" id="specEquipBtn" style="min-height:34px;margin-top:6px">🗡️ Equip to current weapon slot</button>':'')
        +'</div>';
    });
    sl.innerHTML=sh;
    var eb=document.getElementById('specEquipBtn');
    if(eb) eb.addEventListener('click',function(){ P.weapons[P.wSlot]='sp_dragon'; P._wrSig=null; SFX.pickupW(); showBanner('🗡️ Special Equipment equipped: Dragonslayer\'s Broken Sword (current weapon slot)'); autoSave(); updateHUD(); renderStats(); });
  }
}
function openStats(){
  if(state==='stats'||!P) return;
  if(state!=='play'&&state!=='pause'&&state!=='menu') return;
  statsReturn=state;
  if(state==='pause') show('pauseScreen',false);
  if(state==='menu') show('startScreen',false);
  state='stats'; renderStats(); show('statsScreen',true);
}
function closeStats(){
  if(state!=='stats') return;
  show('statsScreen',false); state=statsReturn;
  if(state==='pause') show('pauseScreen',true);
  if(state==='menu') show('startScreen',true);
}
/* ---------- key settings panel ---------- */
var keysReturn='menu';
function openKeySettings(){
  if(state==='keys') return;
  if(state!=='pause'&&state!=='menu') return;
  keysReturn=state; captureAction=null;
  if(state==='pause') show('pauseScreen',false);
  if(state==='menu') show('startScreen',false);
  state='keys'; renderKbList(); applyTouchCfg(); updateKeysHint(); show('keySettingsScreen',true);
}
function closeKeySettings(){
  if(state!=='keys') return;
  if(dragMode) setDragMode(false);
  captureAction=null;
  show('keySettingsScreen',false); state=keysReturn;
  if(state==='pause') show('pauseScreen',true);
  if(state==='menu') show('startScreen',true);
}

/* Landscape-first on phones: when a run starts, try fullscreen +
   screen.orientation.lock('landscape') (best effort, inside the tap gesture).
   Every failure path is swallowed — unsupported browsers / iOS / permission
   denials just fall back to the portrait rotate hint + manual rotation. */
/* ===== NoSleep 防息屏：游玩中启用，暂停/结束/回菜单停用 ===== */
var _noSleep=null, _nsOn=false, _nsDenied=false, _nsGesture=false;
document.addEventListener('pointerdown',function(){ _nsGesture=true; },true);
document.addEventListener('keydown',function(){ _nsGesture=true; },true);
function nsEnable(){
  try{
    if(!window.NoSleep||_nsOn||_nsDenied) return;
    /* Wake Lock 只在真实手势之后、页面可见时申请：无手势/未激活时浏览器必拒，
       且 NoSleep 库内部会把拒绝打进 console.error —— 提前闸门避免无谓申请与日志污染 */
    if(!_nsGesture) return;
    if(document.visibilityState&&document.visibilityState!=='visible') return;
    if(navigator.userActivation&&!navigator.userActivation.hasBeenActive) return;
    if(!_noSleep) _noSleep=new NoSleep();
    _nsOn=true;
    /* 申请窗口内过滤库内部那行 Wake Lock 拒绝日志（仅按关键词，不影响其他报错） */
    var _ce=console.error, _filtered=true;
    console.error=function(){ var a=Array.prototype.join.call(arguments,' '); if(/Wake Lock|NotAllowedError/.test(a)) return; return _ce.apply(console,arguments); };
    var pr=_noSleep.enable();
    function settle(ok){ if(!ok){ _nsOn=false; _nsDenied=true; } if(_filtered){ _filtered=false; console.error=_ce; } }
    if(pr&&pr.then) pr.then(function(){ settle(true); },function(){ settle(false); });
    setTimeout(function(){ settle(_nsOn); },400);
  }catch(e){ _nsOn=false; }
}
function nsDisable(){ try{ if(_noSleep&&_nsOn){ _nsOn=false; _noSleep.disable(); } }catch(e){} }
function tryLandscape(){
  /* touch devices only — desktop clicks must not be hijacked into fullscreen */
  var coarse=false; try{ coarse=!!(window.matchMedia&&matchMedia('(pointer:coarse)').matches); }catch(e){}
  if(!coarse&&Math.min(window.innerWidth||9999,window.innerHeight||9999)>520) return;
  function lock(){ try{ if(window.screen&&screen.orientation&&screen.orientation.lock){ var r=screen.orientation.lock('landscape'); if(r&&r.catch) r.catch(function(){}); } }catch(e){} }
  try{
    var el=document.documentElement;
    if(window.screenfull&&screenfull.isEnabled){
      var rp=null; try{ rp=screenfull.request(el); }catch(e3){}
      if(rp&&rp.then) rp.then(lock,function(){ lock(); }); else lock();
    }
    else if(el.requestFullscreen){ var p=el.requestFullscreen(); if(p&&p.then) p.then(lock,function(){ lock(); }); else lock(); }
    else if(el.webkitRequestFullscreen){ el.webkitRequestFullscreen(); lock(); }
    else lock();
  }catch(e){ lock(); }
}
document.getElementById('rotateDismiss').onclick=function(){ document.getElementById('rotateHint').classList.add('dismissed'); };
/* Entry handlers: fullscreen/orientation is best-effort decoration — it is
   wrapped so even an unexpected throw there can never block startRun(). */
function tryLandscapeSafe(){ try{ tryLandscape(); }catch(e){} }
/* Last-resort guard: even if startRun() itself ever throws, the player is
   still taken into the game (menu backdrop stage) instead of being stuck
   on the start screen with dead buttons. */
function guardEnter(fn){ return function(){ try{ fn(); }catch(err){ try{ show('startScreen',false); show('overScreen',false); show('upgradeScreen',false); show('pauseScreen',false); state='play'; updateHUD(); showBanner('Entered the game (a few add-on features malfunctioned and were skipped automatically)'); }catch(e2){} } }; }

/* v7 pages: main menu -> mode page (mode + character + seed) and the
   notice/guide panel. Both are ordinary overlays with their own states so
   the blank-backdrop tap and the close buttons share one exit path. */
var selMode='normal';
var modeStep=1;
var MODE_LABELS={normal:'🗡️ Normal Mode',endless:'♾️ Endless Mode',nightmare:'🌙 Nightmare Mode'};
function renderModeCards(){ var cs=document.querySelectorAll('#modeCards .mode-card'); for(var i=0;i<cs.length;i++) cs[i].classList.toggle('on',cs[i].getAttribute('data-mode')===selMode); }
function updateModeSummary(){ var el=document.getElementById('modeSummary'); if(!el) return; var c=CHARACTERS[selChar]; el.innerHTML='Mode: <b>'+(MODE_LABELS[selMode]||selMode)+'</b> · Star Patroller: <b>'+c.name+'</b>（'+c.sex+') · Skill ✦ <b>'+c.skill+'</b> (cooldown '+c.cd+'s) · Passive: '+c.passive; }
function showModeStep(n){ modeStep=n; var s1=document.getElementById('modeStep1'),s2=document.getElementById('modeStep2'),s3=document.getElementById('modeStep3'); if(s1) s1.classList.toggle('hidden',n!==1); if(s2) s2.classList.toggle('hidden',n!==2); if(s3) s3.classList.toggle('hidden',n!==3); if(n===2) renderCharRow(); if(n===3) updateModeSummary(); var ms=document.getElementById('modeScreen'); if(ms) ms.scrollTop=0; }
function openModePage(){ if(state!=='menu') return; show('startScreen',false); state='modepage'; renderModeCards(); renderCharRow(); showModeStep(1); show('modeScreen',true); }
function closeModePage(){ if(state!=='modepage') return; show('modeScreen',false); state='menu'; show('startScreen',true); }
function openNotice(){ if(state!=='menu') return; show('startScreen',false); state='noticeview'; show('noticeScreen',true); }
function closeNotice(){ if(state!=='noticeview') return; show('noticeScreen',false); state='menu'; show('startScreen',true); }
/* TapTap compliance gate: health advice + age rating is the first screen on
   every launch (no persistence, no countdown); the button is live at once. */
function enterFromHealth(){ if(state!=='health') return; show('healthScreen',false); state='menu'; show('startScreen',true); }
function openPrivacy(){ if(state!=='menu') return; show('startScreen',false); state='privacyview'; show('privacyScreen',true); }
function closePrivacy(){ if(state!=='privacyview') return; show('privacyScreen',false); state='menu'; show('startScreen',true); }
function startSelectedMode(){
  pendingSeedStr=null;
  if(selMode==='endless'){ gameMode='endless'; saveMode=false; startWithSave=false; tryLandscapeSafe(); startRun(); showBanner('♾️ Endless Mode: stages advance endlessly with richer high-star drops — this mode cannot save'); }
  else if(selMode==='nightmare'){ gameMode='nightmare'; saveMode=false; startWithSave=false; tryLandscapeSafe(); startRun(); showBanner('🌙 Nightmare Mode: under the night, every stage is a Boss — dropped weapons are all 6-star, special equipment chances greatly increased; saving is disabled in this mode'); }
  else { gameMode='normal'; startWithSave=true; tryLandscapeSafe(); startRun(); }
}
document.getElementById('startBtn').onclick=function(){ openModePage(); };
document.getElementById('modeStartBtn').onclick=guardEnter(function(){ startSelectedMode(); });
document.getElementById('modeBackBtn').onclick=function(){ closeModePage(); };
document.getElementById('modeNext1Btn').onclick=function(){ showModeStep(2); };
document.getElementById('modePrev2Btn').onclick=function(){ showModeStep(1); };
document.getElementById('modeNext2Btn').onclick=function(){ showModeStep(3); };
document.getElementById('modePrev3Btn').onclick=function(){ showModeStep(2); };
document.getElementById('modeBackBtn3').onclick=function(){ closeModePage(); };
(function(){ var cs=document.querySelectorAll('#modeCards .mode-card'); for(var i=0;i<cs.length;i++){ (function(c){ c.addEventListener('click',function(){ selMode=c.getAttribute('data-mode')||'normal'; renderModeCards(); }); })(cs[i]); } renderModeCards(); })();
/* endless/nightmare entries moved into the mode page (mode cards) */
document.getElementById('seedStartBtn').onclick=guardEnter(function(){ var v=(document.getElementById('seedInput').value||'').trim(); if(!v){ showBanner('⚠️ Enter a seed in the seed box first (any text/numbers), or just tap "Start Game" for a random run'); return; } pendingSeedStr=v; gameMode='normal'; startWithSave=true; storySeedStart=true; tryLandscapeSafe(); startRun(); });
document.getElementById('dailyBtn').onclick=guardEnter(function(){ var ds=dailySeedString(); pendingSeedStr=ds; gameMode='normal'; startWithSave=true; storySeedStart=true; tryLandscapeSafe(); startRun(); showBanner('📅 Daily Challenge: today\'s seed '+ds+'(The same run for everyone)'); });
document.getElementById('noticeBtn').onclick=function(){ openNotice(); };
document.getElementById('noticeCloseBtn').onclick=function(){ closeNotice(); };
document.getElementById('healthEnterBtn').onclick=function(){ enterFromHealth(); };
document.getElementById('privacyBtn').onclick=function(){ openPrivacy(); };
document.getElementById('privacyCloseBtn').onclick=function(){ closePrivacy(); };
document.getElementById('copySeedBtn').onclick=function(){ var done=function(){ showBanner('📋 Seed copied: '+runSeedStr); }; if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(runSeedStr).then(done,function(){ showBanner('🌱 Current seed: '+runSeedStr); }); } else showBanner('🌱 Current seed: '+runSeedStr); };
(function(){ var ab=document.getElementById('animToggleBtn'); function syncAnimBtn(){ if(ab) ab.textContent='🎬 UI Animations: '+(animOn?'On':'Stage'); } if(ab) ab.onclick=function(){ animOn=!animOn; saveAnimPref(); syncAnimBtn(); showBanner(animOn?'🎬 UI animations on (menus/UI only)':'🎬 UI animations are off; UI functions are unaffected'); }; syncAnimBtn(); })();
document.addEventListener('pointerdown',function(e){ if(!animOn||!window.gsap) return; var b=e.target&&e.target.closest?e.target.closest('button'):null; if(!b) return; try{ gsap.fromTo(b,{scale:0.94},{scale:1,duration:0.18,ease:'power2.out',clearProps:'scale'}); }catch(err){} });
document.getElementById('menuSaveBtn').onclick=function(){ openSave(); };
document.getElementById('saveBtn').onclick=function(){ if(gameMode!=='normal'&&(state==='play'||state==='pause')){ showBanner('⚪ '+(gameMode==='nightmare'?'Nightmare Mode':'Endless Mode')+'Saving disabled'); return; } if(state==='play'||state==='pause'||state==='menu') openSave(); };
document.getElementById('pauseSaveBtn').onclick=function(){ quickSave(); };
document.getElementById('pauseManageBtn').onclick=function(){ openSave(); };
document.getElementById('saveCloseBtn').onclick=function(){ closeSave(); };
document.getElementById('exportBtn').onclick=function(){ exportSave(); };
document.getElementById('importBtn').onclick=function(){ document.getElementById('importFile').click(); };
document.getElementById('importFile').addEventListener('change',importSave);
document.getElementById('retryBtn').onclick=function(){ try{ tryLandscape(); }catch(e){} show('overScreen',false); startRun(); };
document.getElementById('resumeBtn').onclick=resumeGame;
document.getElementById('statsBtn').onclick=function(){ openStats(); };
document.getElementById('pauseStatsBtn').onclick=function(){ openStats(); };
document.getElementById('statsCloseBtn').onclick=function(){ closeStats(); };
document.getElementById('memBtn').onclick=function(){ openMemory(); };
document.getElementById('pauseMemBtn').onclick=function(){ openMemory(); };
document.getElementById('statsMemBtn').onclick=function(){ openMemory(); };
document.getElementById('memCloseBtn').onclick=function(){ closeMemory(); };
document.getElementById('storyBtn').onclick=function(){ openStory(); };
document.getElementById('storyCloseBtn').onclick=function(){ closeStory(); };
document.getElementById('endingNextBtn').onclick=function(){ endingAdvance(); };
document.getElementById('endingSkipBtn').onclick=function(){ endingFinish(); };
document.getElementById('storyBubble').addEventListener('click',function(){ if(_bubbleQ) storyBubbleAdvance(); });
document.getElementById('cineOverlay').addEventListener('click',function(){ cineAdvance(); });
document.getElementById('cineSkipBtn').addEventListener('click',function(e){ e.stopPropagation(); cineFinish(); });
document.getElementById('storySkipBtn').addEventListener('click',function(e){ e.stopPropagation(); storyBubbleSkip(); });
document.getElementById('quitBtn').onclick=function(){ nsDisable(); syncMeta(); refreshMetaHint(); show('pauseScreen',false); state='menu'; show('startScreen',true); };
document.getElementById('pauseBtn').onclick=function(){ if(state==='play') pauseGame(); else if(state==='pause') resumeGame(); };
document.getElementById('shopLeaveBtn').onclick=function(){ if(state==='shop') leaveShop(); };
document.getElementById('skillBtn').onclick=function(){ if(state==='play') skillQueued=true; };
document.getElementById('soundBtn').onclick=function(){ soundOn=!soundOn; this.textContent=soundOn?'🔊':'🔇'; if(soundOn){ unlockMusic(); SFX.coin(); } };
document.getElementById('musicBtn').onclick=function(){ musicOn=!musicOn; this.textContent=musicOn?'🎵':'🔕'; unlockMusic(); updateMusic(); };
document.getElementById('menuKeysBtn').onclick=function(){ openKeySettings(); };
document.getElementById('pauseKeysBtn').onclick=function(){ openKeySettings(); };
document.getElementById('keySettingsCloseBtn').onclick=function(){ closeKeySettings(); };
document.getElementById('kbResetBtn').onclick=function(){ binds={}; for(var k in DEFAULT_BINDS) binds[k]=DEFAULT_BINDS[k]; captureAction=null; saveBinds(); updateKeysHint(); renderKbList(); var h=document.getElementById('keySettingsHint'); if(h) h.textContent='Restored to defaults: A / D move · Space jump · J attack · K dash · Q switch weapon · L character skill.'; keys={}; };
(function(){
  var sr=document.getElementById('touchSizeRange'), orr=document.getElementById('touchOpacityRange');
  if(sr) sr.addEventListener('input',function(){ touchCfg.size=clamp(parseInt(sr.value,10)/100,0.8,1.3); applyTouchCfg(); saveTouchCfg(); });
  if(orr) orr.addEventListener('input',function(){ touchCfg.opacity=clamp(parseInt(orr.value,10)/100,0.3,1); applyTouchCfg(); saveTouchCfg(); });
  var seg=document.getElementById('touchSizeSeg'); if(seg){ var bs=seg.querySelectorAll('.seg-btn'); for(var i=0;i<bs.length;i++){ (function(b){ b.addEventListener('click',function(){ touchCfg.size=clamp(parseInt(b.getAttribute('data-size'),10)/100,0.8,1.3); applyTouchCfg(); saveTouchCfg(); }); })(bs[i]); } }
  var db=document.getElementById('touchDragBtn'); if(db) db.onclick=function(){ setDragMode(true); };
  var rp=document.getElementById('touchPosResetBtn'); if(rp) rp.onclick=function(){ touchCfg.leftDx=0; touchCfg.leftDy=0; touchCfg.rightDx=0; touchCfg.rightDy=0; touchCfg.pos={}; TOUCH_BTN_KEYS.forEach(function(kk){ touchCfg.pos[kk]={x:0,y:0}; }); applyTouchCfg(); saveTouchCfg(); showBanner('↩ Virtual buttons restored to default positions'); };
  var done=document.getElementById('dragDoneBtn'); if(done) done.onclick=function(){ saveTouchCfg(); setDragMode(false); showBanner('✅ Button positions saved'); };
  var cancel=document.getElementById('dragCancelBtn'); if(cancel) cancel.onclick=function(){ if(dragSnapshot){ try{ touchCfg=JSON.parse(dragSnapshot); }catch(e){} } applyTouchCfg(); setDragMode(false); };
})();

/* v6: tap the blank backdrop of a closable panel to go back — no more
   hunting for the return button. Forced-choice dialogs (upgrade picks,
   weapon pickup, ending sequence) are deliberately excluded so a stray
   tap can never throw away a choice. */
[['noticeScreen',function(){ closeNotice(); }],['privacyScreen',function(){ closePrivacy(); }],['modeScreen',function(){ closeModePage(); }],['statsScreen',function(){ closeStats(); }],['saveScreen',function(){ closeSave(); }],['keySettingsScreen',function(){ closeKeySettings(); }],['storyScreen',function(){ closeStory(); }],['memoryScreen',function(){ closeMemory(); }],['pauseScreen',function(){ resumeGame(); }],['shopScreen',function(){ if(state==='shop') leaveShop(); }]].forEach(function(pair){
  var el=document.getElementById(pair[0]); if(!el) return;
  el.addEventListener('click',function(e){ if(e.target===el) pair[1](); });
});
/* init menu backdrop stage */
applyTouchCfg(); updateKeysHint(); renderKbList(); renderCharRow();
/* v9: keep the selection preview breathing (idle bob) while step 2 is open */
(function(){ function _pvLoop(){ try{ var ms=document.getElementById('modeScreen'), s2=document.getElementById('modeStep2'); if(ms&&s2&&!ms.classList.contains('hidden')&&!s2.classList.contains('hidden')) paintCharPreview(); }catch(e){} requestAnimationFrame(_pvLoop); } requestAnimationFrame(_pvLoop); })();
setRunSeed('Long Night Star Patrol'); /* deterministic menu backdrop; startRun replaces it */
P=newPlayer(); genStage();
for(var i=0;i<enemies.length;i++) enemies[i].gone=true; enemies=[];
updateHUD();
initLocalSaves(); setSaveStatus(); initForageSaves();
})();
