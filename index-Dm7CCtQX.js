(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))t(l);new MutationObserver(l=>{for(const i of l)if(i.type==="childList")for(const u of i.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&t(u)}).observe(document,{childList:!0,subtree:!0});function n(l){const i={};return l.integrity&&(i.integrity=l.integrity),l.referrerPolicy&&(i.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?i.credentials="include":l.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function t(l){if(l.ep)return;l.ep=!0;const i=n(l);fetch(l.href,i)}})();var Wc={exports:{}},zi={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jd=Symbol.for("react.transitional.element"),wd=Symbol.for("react.fragment");function $c(a,e,n){var t=null;if(n!==void 0&&(t=""+n),e.key!==void 0&&(t=""+e.key),"key"in e){n={};for(var l in e)l!=="key"&&(n[l]=e[l])}else n=e;return e=n.ref,{$$typeof:Jd,type:a,key:t,ref:e!==void 0?e:null,props:n}}zi.Fragment=wd;zi.jsx=$c;zi.jsxs=$c;Wc.exports=zi;var f=Wc.exports,Pc={exports:{}},q={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ao=Symbol.for("react.transitional.element"),Fd=Symbol.for("react.portal"),Wd=Symbol.for("react.fragment"),$d=Symbol.for("react.strict_mode"),Pd=Symbol.for("react.profiler"),Id=Symbol.for("react.consumer"),am=Symbol.for("react.context"),em=Symbol.for("react.forward_ref"),nm=Symbol.for("react.suspense"),tm=Symbol.for("react.memo"),Ic=Symbol.for("react.lazy"),As=Symbol.iterator;function lm(a){return a===null||typeof a!="object"?null:(a=As&&a[As]||a["@@iterator"],typeof a=="function"?a:null)}var ar={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},er=Object.assign,nr={};function ut(a,e,n){this.props=a,this.context=e,this.refs=nr,this.updater=n||ar}ut.prototype.isReactComponent={};ut.prototype.setState=function(a,e){if(typeof a!="object"&&typeof a!="function"&&a!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,e,"setState")};ut.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate")};function tr(){}tr.prototype=ut.prototype;function jo(a,e,n){this.props=a,this.context=e,this.refs=nr,this.updater=n||ar}var Eo=jo.prototype=new tr;Eo.constructor=jo;er(Eo,ut.prototype);Eo.isPureReactComponent=!0;var js=Array.isArray,I={H:null,A:null,T:null,S:null,V:null},lr=Object.prototype.hasOwnProperty;function Mo(a,e,n,t,l,i){return n=i.ref,{$$typeof:Ao,type:a,key:e,ref:n!==void 0?n:null,props:i}}function im(a,e){return Mo(a.type,e,void 0,void 0,void 0,a.props)}function zo(a){return typeof a=="object"&&a!==null&&a.$$typeof===Ao}function um(a){var e={"=":"=0",":":"=2"};return"$"+a.replace(/[=:]/g,function(n){return e[n]})}var Es=/\/+/g;function Zi(a,e){return typeof a=="object"&&a!==null&&a.key!=null?um(""+a.key):e.toString(36)}function Ms(){}function om(a){switch(a.status){case"fulfilled":return a.value;case"rejected":throw a.reason;default:switch(typeof a.status=="string"?a.then(Ms,Ms):(a.status="pending",a.then(function(e){a.status==="pending"&&(a.status="fulfilled",a.value=e)},function(e){a.status==="pending"&&(a.status="rejected",a.reason=e)})),a.status){case"fulfilled":return a.value;case"rejected":throw a.reason}}throw a}function En(a,e,n,t,l){var i=typeof a;(i==="undefined"||i==="boolean")&&(a=null);var u=!1;if(a===null)u=!0;else switch(i){case"bigint":case"string":case"number":u=!0;break;case"object":switch(a.$$typeof){case Ao:case Fd:u=!0;break;case Ic:return u=a._init,En(u(a._payload),e,n,t,l)}}if(u)return l=l(a),u=t===""?"."+Zi(a,0):t,js(l)?(n="",u!=null&&(n=u.replace(Es,"$&/")+"/"),En(l,e,n,"",function(m){return m})):l!=null&&(zo(l)&&(l=im(l,n+(l.key==null||a&&a.key===l.key?"":(""+l.key).replace(Es,"$&/")+"/")+u)),e.push(l)),1;u=0;var o=t===""?".":t+":";if(js(a))for(var s=0;s<a.length;s++)t=a[s],i=o+Zi(t,s),u+=En(t,e,n,i,l);else if(s=lm(a),typeof s=="function")for(a=s.call(a),s=0;!(t=a.next()).done;)t=t.value,i=o+Zi(t,s++),u+=En(t,e,n,i,l);else if(i==="object"){if(typeof a.then=="function")return En(om(a),e,n,t,l);throw e=String(a),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return u}function yl(a,e,n){if(a==null)return a;var t=[],l=0;return En(a,t,"","",function(i){return e.call(n,i,l++)}),t}function sm(a){if(a._status===-1){var e=a._result;e=e(),e.then(function(n){(a._status===0||a._status===-1)&&(a._status=1,a._result=n)},function(n){(a._status===0||a._status===-1)&&(a._status=2,a._result=n)}),a._status===-1&&(a._status=0,a._result=e)}if(a._status===1)return a._result.default;throw a._result}var zs=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)};function cm(){}q.Children={map:yl,forEach:function(a,e,n){yl(a,function(){e.apply(this,arguments)},n)},count:function(a){var e=0;return yl(a,function(){e++}),e},toArray:function(a){return yl(a,function(e){return e})||[]},only:function(a){if(!zo(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};q.Component=ut;q.Fragment=Wd;q.Profiler=Pd;q.PureComponent=jo;q.StrictMode=$d;q.Suspense=nm;q.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=I;q.__COMPILER_RUNTIME={__proto__:null,c:function(a){return I.H.useMemoCache(a)}};q.cache=function(a){return function(){return a.apply(null,arguments)}};q.cloneElement=function(a,e,n){if(a==null)throw Error("The argument must be a React element, but you passed "+a+".");var t=er({},a.props),l=a.key,i=void 0;if(e!=null)for(u in e.ref!==void 0&&(i=void 0),e.key!==void 0&&(l=""+e.key),e)!lr.call(e,u)||u==="key"||u==="__self"||u==="__source"||u==="ref"&&e.ref===void 0||(t[u]=e[u]);var u=arguments.length-2;if(u===1)t.children=n;else if(1<u){for(var o=Array(u),s=0;s<u;s++)o[s]=arguments[s+2];t.children=o}return Mo(a.type,l,void 0,void 0,i,t)};q.createContext=function(a){return a={$$typeof:am,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null},a.Provider=a,a.Consumer={$$typeof:Id,_context:a},a};q.createElement=function(a,e,n){var t,l={},i=null;if(e!=null)for(t in e.key!==void 0&&(i=""+e.key),e)lr.call(e,t)&&t!=="key"&&t!=="__self"&&t!=="__source"&&(l[t]=e[t]);var u=arguments.length-2;if(u===1)l.children=n;else if(1<u){for(var o=Array(u),s=0;s<u;s++)o[s]=arguments[s+2];l.children=o}if(a&&a.defaultProps)for(t in u=a.defaultProps,u)l[t]===void 0&&(l[t]=u[t]);return Mo(a,i,void 0,void 0,null,l)};q.createRef=function(){return{current:null}};q.forwardRef=function(a){return{$$typeof:em,render:a}};q.isValidElement=zo;q.lazy=function(a){return{$$typeof:Ic,_payload:{_status:-1,_result:a},_init:sm}};q.memo=function(a,e){return{$$typeof:tm,type:a,compare:e===void 0?null:e}};q.startTransition=function(a){var e=I.T,n={};I.T=n;try{var t=a(),l=I.S;l!==null&&l(n,t),typeof t=="object"&&t!==null&&typeof t.then=="function"&&t.then(cm,zs)}catch(i){zs(i)}finally{I.T=e}};q.unstable_useCacheRefresh=function(){return I.H.useCacheRefresh()};q.use=function(a){return I.H.use(a)};q.useActionState=function(a,e,n){return I.H.useActionState(a,e,n)};q.useCallback=function(a,e){return I.H.useCallback(a,e)};q.useContext=function(a){return I.H.useContext(a)};q.useDebugValue=function(){};q.useDeferredValue=function(a,e){return I.H.useDeferredValue(a,e)};q.useEffect=function(a,e,n){var t=I.H;if(typeof n=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return t.useEffect(a,e)};q.useId=function(){return I.H.useId()};q.useImperativeHandle=function(a,e,n){return I.H.useImperativeHandle(a,e,n)};q.useInsertionEffect=function(a,e){return I.H.useInsertionEffect(a,e)};q.useLayoutEffect=function(a,e){return I.H.useLayoutEffect(a,e)};q.useMemo=function(a,e){return I.H.useMemo(a,e)};q.useOptimistic=function(a,e){return I.H.useOptimistic(a,e)};q.useReducer=function(a,e,n){return I.H.useReducer(a,e,n)};q.useRef=function(a){return I.H.useRef(a)};q.useState=function(a){return I.H.useState(a)};q.useSyncExternalStore=function(a,e,n){return I.H.useSyncExternalStore(a,e,n)};q.useTransition=function(){return I.H.useTransition()};q.version="19.1.0";Pc.exports=q;var Sa=Pc.exports,ir={exports:{}},Di={},ur={exports:{}},or={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(a){function e(O,k){var G=O.length;O.push(k);a:for(;0<G;){var F=G-1>>>1,la=O[F];if(0<l(la,k))O[F]=k,O[G]=la,G=F;else break a}}function n(O){return O.length===0?null:O[0]}function t(O){if(O.length===0)return null;var k=O[0],G=O.pop();if(G!==k){O[0]=G;a:for(var F=0,la=O.length,ze=la>>>1;F<ze;){var an=2*(F+1)-1,d=O[an],D=an+1,ia=O[D];if(0>l(d,G))D<la&&0>l(ia,d)?(O[F]=ia,O[D]=G,F=D):(O[F]=d,O[an]=G,F=an);else if(D<la&&0>l(ia,G))O[F]=ia,O[D]=G,F=D;else break a}}return k}function l(O,k){var G=O.sortIndex-k.sortIndex;return G!==0?G:O.id-k.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var i=performance;a.unstable_now=function(){return i.now()}}else{var u=Date,o=u.now();a.unstable_now=function(){return u.now()-o}}var s=[],m=[],g=1,y=null,h=3,v=!1,M=!1,z=!1,R=!1,r=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;function S(O){for(var k=n(m);k!==null;){if(k.callback===null)t(m);else if(k.startTime<=O)t(m),k.sortIndex=k.expirationTime,e(s,k);else break;k=n(m)}}function T(O){if(z=!1,S(O),!M)if(n(s)!==null)M=!0,U||(U=!0,ee());else{var k=n(m);k!==null&&Tn(T,k.startTime-O)}}var U=!1,j=-1,A=5,$=-1;function N(){return R?!0:!(a.unstable_now()-$<A)}function ra(){if(R=!1,U){var O=a.unstable_now();$=O;var k=!0;try{a:{M=!1,z&&(z=!1,c(j),j=-1),v=!0;var G=h;try{e:{for(S(O),y=n(s);y!==null&&!(y.expirationTime>O&&N());){var F=y.callback;if(typeof F=="function"){y.callback=null,h=y.priorityLevel;var la=F(y.expirationTime<=O);if(O=a.unstable_now(),typeof la=="function"){y.callback=la,S(O),k=!0;break e}y===n(s)&&t(s),S(O)}else t(s);y=n(s)}if(y!==null)k=!0;else{var ze=n(m);ze!==null&&Tn(T,ze.startTime-O),k=!1}}break a}finally{y=null,h=G,v=!1}k=void 0}}finally{k?ee():U=!1}}}var ee;if(typeof p=="function")ee=function(){p(ra)};else if(typeof MessageChannel<"u"){var re=new MessageChannel,gl=re.port2;re.port1.onmessage=ra,ee=function(){gl.postMessage(null)}}else ee=function(){r(ra,0)};function Tn(O,k){j=r(function(){O(a.unstable_now())},k)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(O){O.callback=null},a.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<O?Math.floor(1e3/O):5},a.unstable_getCurrentPriorityLevel=function(){return h},a.unstable_next=function(O){switch(h){case 1:case 2:case 3:var k=3;break;default:k=h}var G=h;h=k;try{return O()}finally{h=G}},a.unstable_requestPaint=function(){R=!0},a.unstable_runWithPriority=function(O,k){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var G=h;h=O;try{return k()}finally{h=G}},a.unstable_scheduleCallback=function(O,k,G){var F=a.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?F+G:F):G=F,O){case 1:var la=-1;break;case 2:la=250;break;case 5:la=1073741823;break;case 4:la=1e4;break;default:la=5e3}return la=G+la,O={id:g++,callback:k,priorityLevel:O,startTime:G,expirationTime:la,sortIndex:-1},G>F?(O.sortIndex=G,e(m,O),n(s)===null&&O===n(m)&&(z?(c(j),j=-1):z=!0,Tn(T,G-F))):(O.sortIndex=la,e(s,O),M||v||(M=!0,U||(U=!0,ee()))),O},a.unstable_shouldYield=N,a.unstable_wrapCallback=function(O){var k=h;return function(){var G=h;h=k;try{return O.apply(this,arguments)}finally{h=G}}}})(or);ur.exports=or;var rm=ur.exports,sr={exports:{}},za={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var fm=Sa;function cr(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function De(){}var Ma={d:{f:De,r:function(){throw Error(cr(522))},D:De,C:De,L:De,m:De,X:De,S:De,M:De},p:0,findDOMNode:null},dm=Symbol.for("react.portal");function mm(a,e,n){var t=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:dm,key:t==null?null:""+t,children:a,containerInfo:e,implementation:n}}var Mt=fm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Ci(a,e){if(a==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}za.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ma;za.createPortal=function(a,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(cr(299));return mm(a,e,null,n)};za.flushSync=function(a){var e=Mt.T,n=Ma.p;try{if(Mt.T=null,Ma.p=2,a)return a()}finally{Mt.T=e,Ma.p=n,Ma.d.f()}};za.preconnect=function(a,e){typeof a=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Ma.d.C(a,e))};za.prefetchDNS=function(a){typeof a=="string"&&Ma.d.D(a)};za.preinit=function(a,e){if(typeof a=="string"&&e&&typeof e.as=="string"){var n=e.as,t=Ci(n,e.crossOrigin),l=typeof e.integrity=="string"?e.integrity:void 0,i=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?Ma.d.S(a,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:t,integrity:l,fetchPriority:i}):n==="script"&&Ma.d.X(a,{crossOrigin:t,integrity:l,fetchPriority:i,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};za.preinitModule=function(a,e){if(typeof a=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=Ci(e.as,e.crossOrigin);Ma.d.M(a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Ma.d.M(a)};za.preload=function(a,e){if(typeof a=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,t=Ci(n,e.crossOrigin);Ma.d.L(a,n,{crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};za.preloadModule=function(a,e){if(typeof a=="string")if(e){var n=Ci(e.as,e.crossOrigin);Ma.d.m(a,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Ma.d.m(a)};za.requestFormReset=function(a){Ma.d.r(a)};za.unstable_batchedUpdates=function(a,e){return a(e)};za.useFormState=function(a,e,n){return Mt.H.useFormState(a,e,n)};za.useFormStatus=function(){return Mt.H.useHostTransitionStatus()};za.version="19.1.0";function rr(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(rr)}catch(a){console.error(a)}}rr(),sr.exports=za;var hm=sr.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ma=rm,fr=Sa,pm=hm;function b(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function dr(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function el(a){var e=a,n=a;if(a.alternate)for(;e.return;)e=e.return;else{a=e;do e=a,e.flags&4098&&(n=e.return),a=e.return;while(a)}return e.tag===3?n:null}function mr(a){if(a.tag===13){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function Ds(a){if(el(a)!==a)throw Error(b(188))}function vm(a){var e=a.alternate;if(!e){if(e=el(a),e===null)throw Error(b(188));return e!==a?null:a}for(var n=a,t=e;;){var l=n.return;if(l===null)break;var i=l.alternate;if(i===null){if(t=l.return,t!==null){n=t;continue}break}if(l.child===i.child){for(i=l.child;i;){if(i===n)return Ds(l),a;if(i===t)return Ds(l),e;i=i.sibling}throw Error(b(188))}if(n.return!==t.return)n=l,t=i;else{for(var u=!1,o=l.child;o;){if(o===n){u=!0,n=l,t=i;break}if(o===t){u=!0,t=l,n=i;break}o=o.sibling}if(!u){for(o=i.child;o;){if(o===n){u=!0,n=i,t=l;break}if(o===t){u=!0,t=i,n=l;break}o=o.sibling}if(!u)throw Error(b(189))}}if(n.alternate!==t)throw Error(b(190))}if(n.tag!==3)throw Error(b(188));return n.stateNode.current===n?a:e}function hr(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a;for(a=a.child;a!==null;){if(e=hr(a),e!==null)return e;a=a.sibling}return null}var W=Object.assign,gm=Symbol.for("react.element"),Sl=Symbol.for("react.transitional.element"),Tt=Symbol.for("react.portal"),Cn=Symbol.for("react.fragment"),pr=Symbol.for("react.strict_mode"),zu=Symbol.for("react.profiler"),ym=Symbol.for("react.provider"),vr=Symbol.for("react.consumer"),pe=Symbol.for("react.context"),Do=Symbol.for("react.forward_ref"),Du=Symbol.for("react.suspense"),Cu=Symbol.for("react.suspense_list"),Co=Symbol.for("react.memo"),xe=Symbol.for("react.lazy"),Nu=Symbol.for("react.activity"),Sm=Symbol.for("react.memo_cache_sentinel"),Cs=Symbol.iterator;function mt(a){return a===null||typeof a!="object"?null:(a=Cs&&a[Cs]||a["@@iterator"],typeof a=="function"?a:null)}var bm=Symbol.for("react.client.reference");function xu(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===bm?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case Cn:return"Fragment";case zu:return"Profiler";case pr:return"StrictMode";case Du:return"Suspense";case Cu:return"SuspenseList";case Nu:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case Tt:return"Portal";case pe:return(a.displayName||"Context")+".Provider";case vr:return(a._context.displayName||"Context")+".Consumer";case Do:var e=a.render;return a=a.displayName,a||(a=e.displayName||e.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case Co:return e=a.displayName||null,e!==null?e:xu(a.type)||"Memo";case xe:e=a._payload,a=a._init;try{return xu(a(e))}catch{}}return null}var Ot=Array.isArray,x=fr.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,L=pm.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,un={pending:!1,data:null,method:null,action:null},Uu=[],Nn=-1;function se(a){return{current:a}}function ya(a){0>Nn||(a.current=Uu[Nn],Uu[Nn]=null,Nn--)}function aa(a,e){Nn++,Uu[Nn]=a.current,a.current=e}var ie=se(null),Kt=se(null),Ke=se(null),Wl=se(null);function $l(a,e){switch(aa(Ke,e),aa(Kt,a),aa(ie,null),e.nodeType){case 9:case 11:a=(a=e.documentElement)&&(a=a.namespaceURI)?kc(a):0;break;default:if(a=e.tagName,e=e.namespaceURI)e=kc(e),a=kd(e,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}ya(ie),aa(ie,a)}function Fn(){ya(ie),ya(Kt),ya(Ke)}function Ru(a){a.memoizedState!==null&&aa(Wl,a);var e=ie.current,n=kd(e,a.type);e!==n&&(aa(Kt,a),aa(ie,n))}function Pl(a){Kt.current===a&&(ya(ie),ya(Kt)),Wl.current===a&&(ya(Wl),$t._currentValue=un)}var ku=Object.prototype.hasOwnProperty,No=ma.unstable_scheduleCallback,Vi=ma.unstable_cancelCallback,Tm=ma.unstable_shouldYield,Om=ma.unstable_requestPaint,ue=ma.unstable_now,Am=ma.unstable_getCurrentPriorityLevel,gr=ma.unstable_ImmediatePriority,yr=ma.unstable_UserBlockingPriority,Il=ma.unstable_NormalPriority,jm=ma.unstable_LowPriority,Sr=ma.unstable_IdlePriority,Em=ma.log,Mm=ma.unstable_setDisableYieldValue,nl=null,_a=null;function Be(a){if(typeof Em=="function"&&Mm(a),_a&&typeof _a.setStrictMode=="function")try{_a.setStrictMode(nl,a)}catch{}}var Ha=Math.clz32?Math.clz32:Cm,zm=Math.log,Dm=Math.LN2;function Cm(a){return a>>>=0,a===0?32:31-(zm(a)/Dm|0)|0}var bl=256,Tl=4194304;function nn(a){var e=a&42;if(e!==0)return e;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function Ni(a,e,n){var t=a.pendingLanes;if(t===0)return 0;var l=0,i=a.suspendedLanes,u=a.pingedLanes;a=a.warmLanes;var o=t&134217727;return o!==0?(t=o&~i,t!==0?l=nn(t):(u&=o,u!==0?l=nn(u):n||(n=o&~a,n!==0&&(l=nn(n))))):(o=t&~i,o!==0?l=nn(o):u!==0?l=nn(u):n||(n=t&~a,n!==0&&(l=nn(n)))),l===0?0:e!==0&&e!==l&&!(e&i)&&(i=l&-l,n=e&-e,i>=n||i===32&&(n&4194048)!==0)?e:l}function tl(a,e){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&e)===0}function Nm(a,e){switch(a){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function br(){var a=bl;return bl<<=1,!(bl&4194048)&&(bl=256),a}function Tr(){var a=Tl;return Tl<<=1,!(Tl&62914560)&&(Tl=4194304),a}function Ji(a){for(var e=[],n=0;31>n;n++)e.push(a);return e}function ll(a,e){a.pendingLanes|=e,e!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function xm(a,e,n,t,l,i){var u=a.pendingLanes;a.pendingLanes=n,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=n,a.entangledLanes&=n,a.errorRecoveryDisabledLanes&=n,a.shellSuspendCounter=0;var o=a.entanglements,s=a.expirationTimes,m=a.hiddenUpdates;for(n=u&~n;0<n;){var g=31-Ha(n),y=1<<g;o[g]=0,s[g]=-1;var h=m[g];if(h!==null)for(m[g]=null,g=0;g<h.length;g++){var v=h[g];v!==null&&(v.lane&=-536870913)}n&=~y}t!==0&&Or(a,t,0),i!==0&&l===0&&a.tag!==0&&(a.suspendedLanes|=i&~(u&~e))}function Or(a,e,n){a.pendingLanes|=e,a.suspendedLanes&=~e;var t=31-Ha(e);a.entangledLanes|=e,a.entanglements[t]=a.entanglements[t]|1073741824|n&4194090}function Ar(a,e){var n=a.entangledLanes|=e;for(a=a.entanglements;n;){var t=31-Ha(n),l=1<<t;l&e|a[t]&e&&(a[t]|=e),n&=~l}}function xo(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function Uo(a){return a&=-a,2<a?8<a?a&134217727?32:268435456:8:2}function jr(){var a=L.p;return a!==0?a:(a=window.event,a===void 0?32:Xd(a.type))}function Um(a,e){var n=L.p;try{return L.p=a,e()}finally{L.p=n}}var Pe=Math.random().toString(36).slice(2),Aa="__reactFiber$"+Pe,Ua="__reactProps$"+Pe,ot="__reactContainer$"+Pe,Gu="__reactEvents$"+Pe,Rm="__reactListeners$"+Pe,km="__reactHandles$"+Pe,Ns="__reactResources$"+Pe,il="__reactMarker$"+Pe;function Ro(a){delete a[Aa],delete a[Ua],delete a[Gu],delete a[Rm],delete a[km]}function xn(a){var e=a[Aa];if(e)return e;for(var n=a.parentNode;n;){if(e=n[ot]||n[Aa]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(a=Bc(a);a!==null;){if(n=a[Aa])return n;a=Bc(a)}return e}a=n,n=a.parentNode}return null}function st(a){if(a=a[Aa]||a[ot]){var e=a.tag;if(e===5||e===6||e===13||e===26||e===27||e===3)return a}return null}function At(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a.stateNode;throw Error(b(33))}function Kn(a){var e=a[Ns];return e||(e=a[Ns]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function va(a){a[il]=!0}var Er=new Set,Mr={};function gn(a,e){Wn(a,e),Wn(a+"Capture",e)}function Wn(a,e){for(Mr[a]=e,a=0;a<e.length;a++)Er.add(e[a])}var Gm=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),xs={},Us={};function qm(a){return ku.call(Us,a)?!0:ku.call(xs,a)?!1:Gm.test(a)?Us[a]=!0:(xs[a]=!0,!1)}function Bl(a,e,n){if(qm(e))if(n===null)a.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":a.removeAttribute(e);return;case"boolean":var t=e.toLowerCase().slice(0,5);if(t!=="data-"&&t!=="aria-"){a.removeAttribute(e);return}}a.setAttribute(e,""+n)}}function Ol(a,e,n){if(n===null)a.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttribute(e,""+n)}}function fe(a,e,n,t){if(t===null)a.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(n);return}a.setAttributeNS(e,n,""+t)}}var wi,Rs;function Mn(a){if(wi===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);wi=e&&e[1]||"",Rs=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+wi+a+Rs}var Fi=!1;function Wi(a,e){if(!a||Fi)return"";Fi=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var t={DetermineComponentFrameRoot:function(){try{if(e){var y=function(){throw Error()};if(Object.defineProperty(y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(y,[])}catch(v){var h=v}Reflect.construct(a,[],y)}else{try{y.call()}catch(v){h=v}a.call(y.prototype)}}else{try{throw Error()}catch(v){h=v}(y=a())&&typeof y.catch=="function"&&y.catch(function(){})}}catch(v){if(v&&h&&typeof v.stack=="string")return[v.stack,h.stack]}return[null,null]}};t.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(t.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(t.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var i=t.DetermineComponentFrameRoot(),u=i[0],o=i[1];if(u&&o){var s=u.split(`
`),m=o.split(`
`);for(l=t=0;t<s.length&&!s[t].includes("DetermineComponentFrameRoot");)t++;for(;l<m.length&&!m[l].includes("DetermineComponentFrameRoot");)l++;if(t===s.length||l===m.length)for(t=s.length-1,l=m.length-1;1<=t&&0<=l&&s[t]!==m[l];)l--;for(;1<=t&&0<=l;t--,l--)if(s[t]!==m[l]){if(t!==1||l!==1)do if(t--,l--,0>l||s[t]!==m[l]){var g=`
`+s[t].replace(" at new "," at ");return a.displayName&&g.includes("<anonymous>")&&(g=g.replace("<anonymous>",a.displayName)),g}while(1<=t&&0<=l);break}}}finally{Fi=!1,Error.prepareStackTrace=n}return(n=a?a.displayName||a.name:"")?Mn(n):""}function Bm(a){switch(a.tag){case 26:case 27:case 5:return Mn(a.type);case 16:return Mn("Lazy");case 13:return Mn("Suspense");case 19:return Mn("SuspenseList");case 0:case 15:return Wi(a.type,!1);case 11:return Wi(a.type.render,!1);case 1:return Wi(a.type,!0);case 31:return Mn("Activity");default:return""}}function ks(a){try{var e="";do e+=Bm(a),a=a.return;while(a);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function Xa(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function zr(a){var e=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function _m(a){var e=zr(a)?"checked":"value",n=Object.getOwnPropertyDescriptor(a.constructor.prototype,e),t=""+a[e];if(!a.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var l=n.get,i=n.set;return Object.defineProperty(a,e,{configurable:!0,get:function(){return l.call(this)},set:function(u){t=""+u,i.call(this,u)}}),Object.defineProperty(a,e,{enumerable:n.enumerable}),{getValue:function(){return t},setValue:function(u){t=""+u},stopTracking:function(){a._valueTracker=null,delete a[e]}}}}function ai(a){a._valueTracker||(a._valueTracker=_m(a))}function Dr(a){if(!a)return!1;var e=a._valueTracker;if(!e)return!0;var n=e.getValue(),t="";return a&&(t=zr(a)?a.checked?"true":"false":a.value),a=t,a!==n?(e.setValue(a),!0):!1}function ei(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var Hm=/[\n"\\]/g;function Ja(a){return a.replace(Hm,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function qu(a,e,n,t,l,i,u,o){a.name="",u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?a.type=u:a.removeAttribute("type"),e!=null?u==="number"?(e===0&&a.value===""||a.value!=e)&&(a.value=""+Xa(e)):a.value!==""+Xa(e)&&(a.value=""+Xa(e)):u!=="submit"&&u!=="reset"||a.removeAttribute("value"),e!=null?Bu(a,u,Xa(e)):n!=null?Bu(a,u,Xa(n)):t!=null&&a.removeAttribute("value"),l==null&&i!=null&&(a.defaultChecked=!!i),l!=null&&(a.checked=l&&typeof l!="function"&&typeof l!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?a.name=""+Xa(o):a.removeAttribute("name")}function Cr(a,e,n,t,l,i,u,o){if(i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(a.type=i),e!=null||n!=null){if(!(i!=="submit"&&i!=="reset"||e!=null))return;n=n!=null?""+Xa(n):"",e=e!=null?""+Xa(e):n,o||e===a.value||(a.value=e),a.defaultValue=e}t=t??l,t=typeof t!="function"&&typeof t!="symbol"&&!!t,a.checked=o?a.checked:!!t,a.defaultChecked=!!t,u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(a.name=u)}function Bu(a,e,n){e==="number"&&ei(a.ownerDocument)===a||a.defaultValue===""+n||(a.defaultValue=""+n)}function Ln(a,e,n,t){if(a=a.options,e){e={};for(var l=0;l<n.length;l++)e["$"+n[l]]=!0;for(n=0;n<a.length;n++)l=e.hasOwnProperty("$"+a[n].value),a[n].selected!==l&&(a[n].selected=l),l&&t&&(a[n].defaultSelected=!0)}else{for(n=""+Xa(n),e=null,l=0;l<a.length;l++){if(a[l].value===n){a[l].selected=!0,t&&(a[l].defaultSelected=!0);return}e!==null||a[l].disabled||(e=a[l])}e!==null&&(e.selected=!0)}}function Nr(a,e,n){if(e!=null&&(e=""+Xa(e),e!==a.value&&(a.value=e),n==null)){a.defaultValue!==e&&(a.defaultValue=e);return}a.defaultValue=n!=null?""+Xa(n):""}function xr(a,e,n,t){if(e==null){if(t!=null){if(n!=null)throw Error(b(92));if(Ot(t)){if(1<t.length)throw Error(b(93));t=t[0]}n=t}n==null&&(n=""),e=n}n=Xa(e),a.defaultValue=n,t=a.textContent,t===n&&t!==""&&t!==null&&(a.value=t)}function $n(a,e){if(e){var n=a.firstChild;if(n&&n===a.lastChild&&n.nodeType===3){n.nodeValue=e;return}}a.textContent=e}var Ym=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Gs(a,e,n){var t=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?t?a.setProperty(e,""):e==="float"?a.cssFloat="":a[e]="":t?a.setProperty(e,n):typeof n!="number"||n===0||Ym.has(e)?e==="float"?a.cssFloat=n:a[e]=(""+n).trim():a[e]=n+"px"}function Ur(a,e,n){if(e!=null&&typeof e!="object")throw Error(b(62));if(a=a.style,n!=null){for(var t in n)!n.hasOwnProperty(t)||e!=null&&e.hasOwnProperty(t)||(t.indexOf("--")===0?a.setProperty(t,""):t==="float"?a.cssFloat="":a[t]="");for(var l in e)t=e[l],e.hasOwnProperty(l)&&n[l]!==t&&Gs(a,l,t)}else for(var i in e)e.hasOwnProperty(i)&&Gs(a,i,e[i])}function ko(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Km=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Lm=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function _l(a){return Lm.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}var _u=null;function Go(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var Un=null,Qn=null;function qs(a){var e=st(a);if(e&&(a=e.stateNode)){var n=a[Ua]||null;a:switch(a=e.stateNode,e.type){case"input":if(qu(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=a;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Ja(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var t=n[e];if(t!==a&&t.form===a.form){var l=t[Ua]||null;if(!l)throw Error(b(90));qu(t,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<n.length;e++)t=n[e],t.form===a.form&&Dr(t)}break a;case"textarea":Nr(a,n.value,n.defaultValue);break a;case"select":e=n.value,e!=null&&Ln(a,!!n.multiple,e,!1)}}}var $i=!1;function Rr(a,e,n){if($i)return a(e,n);$i=!0;try{var t=a(e);return t}finally{if($i=!1,(Un!==null||Qn!==null)&&(Yi(),Un&&(e=Un,a=Qn,Qn=Un=null,qs(e),a)))for(e=0;e<a.length;e++)qs(a[e])}}function Lt(a,e){var n=a.stateNode;if(n===null)return null;var t=n[Ua]||null;if(t===null)return null;n=t[e];a:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(t=!t.disabled)||(a=a.type,t=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!t;break a;default:a=!1}if(a)return null;if(n&&typeof n!="function")throw Error(b(231,e,typeof n));return n}var Oe=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hu=!1;if(Oe)try{var ht={};Object.defineProperty(ht,"passive",{get:function(){Hu=!0}}),window.addEventListener("test",ht,ht),window.removeEventListener("test",ht,ht)}catch{Hu=!1}var _e=null,qo=null,Hl=null;function kr(){if(Hl)return Hl;var a,e=qo,n=e.length,t,l="value"in _e?_e.value:_e.textContent,i=l.length;for(a=0;a<n&&e[a]===l[a];a++);var u=n-a;for(t=1;t<=u&&e[n-t]===l[i-t];t++);return Hl=l.slice(a,1<t?1-t:void 0)}function Yl(a){var e=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&e===13&&(a=13)):a=e,a===10&&(a=13),32<=a||a===13?a:0}function Al(){return!0}function Bs(){return!1}function Ra(a){function e(n,t,l,i,u){this._reactName=n,this._targetInst=l,this.type=t,this.nativeEvent=i,this.target=u,this.currentTarget=null;for(var o in a)a.hasOwnProperty(o)&&(n=a[o],this[o]=n?n(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Al:Bs,this.isPropagationStopped=Bs,this}return W(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Al)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Al)},persist:function(){},isPersistent:Al}),e}var yn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xi=Ra(yn),ul=W({},yn,{view:0,detail:0}),Qm=Ra(ul),Pi,Ii,pt,Ui=W({},ul,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bo,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==pt&&(pt&&a.type==="mousemove"?(Pi=a.screenX-pt.screenX,Ii=a.screenY-pt.screenY):Ii=Pi=0,pt=a),Pi)},movementY:function(a){return"movementY"in a?a.movementY:Ii}}),_s=Ra(Ui),Xm=W({},Ui,{dataTransfer:0}),Zm=Ra(Xm),Vm=W({},ul,{relatedTarget:0}),au=Ra(Vm),Jm=W({},yn,{animationName:0,elapsedTime:0,pseudoElement:0}),wm=Ra(Jm),Fm=W({},yn,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),Wm=Ra(Fm),$m=W({},yn,{data:0}),Hs=Ra($m),Pm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Im={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ah={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function eh(a){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(a):(a=ah[a])?!!e[a]:!1}function Bo(){return eh}var nh=W({},ul,{key:function(a){if(a.key){var e=Pm[a.key]||a.key;if(e!=="Unidentified")return e}return a.type==="keypress"?(a=Yl(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?Im[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bo,charCode:function(a){return a.type==="keypress"?Yl(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?Yl(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),th=Ra(nh),lh=W({},Ui,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Ys=Ra(lh),ih=W({},ul,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bo}),uh=Ra(ih),oh=W({},yn,{propertyName:0,elapsedTime:0,pseudoElement:0}),sh=Ra(oh),ch=W({},Ui,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),rh=Ra(ch),fh=W({},yn,{newState:0,oldState:0}),dh=Ra(fh),mh=[9,13,27,32],_o=Oe&&"CompositionEvent"in window,zt=null;Oe&&"documentMode"in document&&(zt=document.documentMode);var hh=Oe&&"TextEvent"in window&&!zt,Gr=Oe&&(!_o||zt&&8<zt&&11>=zt),Ks=" ",Ls=!1;function qr(a,e){switch(a){case"keyup":return mh.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Br(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var Rn=!1;function ph(a,e){switch(a){case"compositionend":return Br(e);case"keypress":return e.which!==32?null:(Ls=!0,Ks);case"textInput":return a=e.data,a===Ks&&Ls?null:a;default:return null}}function vh(a,e){if(Rn)return a==="compositionend"||!_o&&qr(a,e)?(a=kr(),Hl=qo=_e=null,Rn=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Gr&&e.locale!=="ko"?null:e.data;default:return null}}var gh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Qs(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e==="input"?!!gh[a.type]:e==="textarea"}function _r(a,e,n,t){Un?Qn?Qn.push(t):Qn=[t]:Un=t,e=Si(e,"onChange"),0<e.length&&(n=new xi("onChange","change",null,n,t),a.push({event:n,listeners:e}))}var Dt=null,Qt=null;function yh(a){xd(a,0)}function Ri(a){var e=At(a);if(Dr(e))return a}function Xs(a,e){if(a==="change")return e}var Hr=!1;if(Oe){var eu;if(Oe){var nu="oninput"in document;if(!nu){var Zs=document.createElement("div");Zs.setAttribute("oninput","return;"),nu=typeof Zs.oninput=="function"}eu=nu}else eu=!1;Hr=eu&&(!document.documentMode||9<document.documentMode)}function Vs(){Dt&&(Dt.detachEvent("onpropertychange",Yr),Qt=Dt=null)}function Yr(a){if(a.propertyName==="value"&&Ri(Qt)){var e=[];_r(e,Qt,a,Go(a)),Rr(yh,e)}}function Sh(a,e,n){a==="focusin"?(Vs(),Dt=e,Qt=n,Dt.attachEvent("onpropertychange",Yr)):a==="focusout"&&Vs()}function bh(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return Ri(Qt)}function Th(a,e){if(a==="click")return Ri(e)}function Oh(a,e){if(a==="input"||a==="change")return Ri(e)}function Ah(a,e){return a===e&&(a!==0||1/a===1/e)||a!==a&&e!==e}var La=typeof Object.is=="function"?Object.is:Ah;function Xt(a,e){if(La(a,e))return!0;if(typeof a!="object"||a===null||typeof e!="object"||e===null)return!1;var n=Object.keys(a),t=Object.keys(e);if(n.length!==t.length)return!1;for(t=0;t<n.length;t++){var l=n[t];if(!ku.call(e,l)||!La(a[l],e[l]))return!1}return!0}function Js(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function ws(a,e){var n=Js(a);a=0;for(var t;n;){if(n.nodeType===3){if(t=a+n.textContent.length,a<=e&&t>=e)return{node:n,offset:e-a};a=t}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Js(n)}}function Kr(a,e){return a&&e?a===e?!0:a&&a.nodeType===3?!1:e&&e.nodeType===3?Kr(a,e.parentNode):"contains"in a?a.contains(e):a.compareDocumentPosition?!!(a.compareDocumentPosition(e)&16):!1:!1}function Lr(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var e=ei(a.document);e instanceof a.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)a=e.contentWindow;else break;e=ei(a.document)}return e}function Ho(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e&&(e==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||e==="textarea"||a.contentEditable==="true")}var jh=Oe&&"documentMode"in document&&11>=document.documentMode,kn=null,Yu=null,Ct=null,Ku=!1;function Fs(a,e,n){var t=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ku||kn==null||kn!==ei(t)||(t=kn,"selectionStart"in t&&Ho(t)?t={start:t.selectionStart,end:t.selectionEnd}:(t=(t.ownerDocument&&t.ownerDocument.defaultView||window).getSelection(),t={anchorNode:t.anchorNode,anchorOffset:t.anchorOffset,focusNode:t.focusNode,focusOffset:t.focusOffset}),Ct&&Xt(Ct,t)||(Ct=t,t=Si(Yu,"onSelect"),0<t.length&&(e=new xi("onSelect","select",null,e,n),a.push({event:e,listeners:t}),e.target=kn)))}function en(a,e){var n={};return n[a.toLowerCase()]=e.toLowerCase(),n["Webkit"+a]="webkit"+e,n["Moz"+a]="moz"+e,n}var Gn={animationend:en("Animation","AnimationEnd"),animationiteration:en("Animation","AnimationIteration"),animationstart:en("Animation","AnimationStart"),transitionrun:en("Transition","TransitionRun"),transitionstart:en("Transition","TransitionStart"),transitioncancel:en("Transition","TransitionCancel"),transitionend:en("Transition","TransitionEnd")},tu={},Qr={};Oe&&(Qr=document.createElement("div").style,"AnimationEvent"in window||(delete Gn.animationend.animation,delete Gn.animationiteration.animation,delete Gn.animationstart.animation),"TransitionEvent"in window||delete Gn.transitionend.transition);function Sn(a){if(tu[a])return tu[a];if(!Gn[a])return a;var e=Gn[a],n;for(n in e)if(e.hasOwnProperty(n)&&n in Qr)return tu[a]=e[n];return a}var Xr=Sn("animationend"),Zr=Sn("animationiteration"),Vr=Sn("animationstart"),Eh=Sn("transitionrun"),Mh=Sn("transitionstart"),zh=Sn("transitioncancel"),Jr=Sn("transitionend"),wr=new Map,Lu="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Lu.push("scrollEnd");function ae(a,e){wr.set(a,e),gn(e,[a])}var Ws=new WeakMap;function wa(a,e){if(typeof a=="object"&&a!==null){var n=Ws.get(a);return n!==void 0?n:(e={value:a,source:e,stack:ks(e)},Ws.set(a,e),e)}return{value:a,source:e,stack:ks(e)}}var Qa=[],qn=0,Yo=0;function ki(){for(var a=qn,e=Yo=qn=0;e<a;){var n=Qa[e];Qa[e++]=null;var t=Qa[e];Qa[e++]=null;var l=Qa[e];Qa[e++]=null;var i=Qa[e];if(Qa[e++]=null,t!==null&&l!==null){var u=t.pending;u===null?l.next=l:(l.next=u.next,u.next=l),t.pending=l}i!==0&&Fr(n,l,i)}}function Gi(a,e,n,t){Qa[qn++]=a,Qa[qn++]=e,Qa[qn++]=n,Qa[qn++]=t,Yo|=t,a.lanes|=t,a=a.alternate,a!==null&&(a.lanes|=t)}function Ko(a,e,n,t){return Gi(a,e,n,t),ni(a)}function ct(a,e){return Gi(a,null,null,e),ni(a)}function Fr(a,e,n){a.lanes|=n;var t=a.alternate;t!==null&&(t.lanes|=n);for(var l=!1,i=a.return;i!==null;)i.childLanes|=n,t=i.alternate,t!==null&&(t.childLanes|=n),i.tag===22&&(a=i.stateNode,a===null||a._visibility&1||(l=!0)),a=i,i=i.return;return a.tag===3?(i=a.stateNode,l&&e!==null&&(l=31-Ha(n),a=i.hiddenUpdates,t=a[l],t===null?a[l]=[e]:t.push(e),e.lane=n|536870912),i):null}function ni(a){if(50<Ht)throw Ht=0,co=null,Error(b(185));for(var e=a.return;e!==null;)a=e,e=a.return;return a.tag===3?a.stateNode:null}var Bn={};function Dh(a,e,n,t){this.tag=a,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=t,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ba(a,e,n,t){return new Dh(a,e,n,t)}function Lo(a){return a=a.prototype,!(!a||!a.isReactComponent)}function be(a,e){var n=a.alternate;return n===null?(n=Ba(a.tag,e,a.key,a.mode),n.elementType=a.elementType,n.type=a.type,n.stateNode=a.stateNode,n.alternate=a,a.alternate=n):(n.pendingProps=e,n.type=a.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=a.flags&65011712,n.childLanes=a.childLanes,n.lanes=a.lanes,n.child=a.child,n.memoizedProps=a.memoizedProps,n.memoizedState=a.memoizedState,n.updateQueue=a.updateQueue,e=a.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=a.sibling,n.index=a.index,n.ref=a.ref,n.refCleanup=a.refCleanup,n}function Wr(a,e){a.flags&=65011714;var n=a.alternate;return n===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,a.type=n.type,e=n.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a}function Kl(a,e,n,t,l,i){var u=0;if(t=a,typeof a=="function")Lo(a)&&(u=1);else if(typeof a=="string")u=Np(a,n,ie.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case Nu:return a=Ba(31,n,e,l),a.elementType=Nu,a.lanes=i,a;case Cn:return on(n.children,l,i,e);case pr:u=8,l|=24;break;case zu:return a=Ba(12,n,e,l|2),a.elementType=zu,a.lanes=i,a;case Du:return a=Ba(13,n,e,l),a.elementType=Du,a.lanes=i,a;case Cu:return a=Ba(19,n,e,l),a.elementType=Cu,a.lanes=i,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case ym:case pe:u=10;break a;case vr:u=9;break a;case Do:u=11;break a;case Co:u=14;break a;case xe:u=16,t=null;break a}u=29,n=Error(b(130,a===null?"null":typeof a,"")),t=null}return e=Ba(u,n,e,l),e.elementType=a,e.type=t,e.lanes=i,e}function on(a,e,n,t){return a=Ba(7,a,t,e),a.lanes=n,a}function lu(a,e,n){return a=Ba(6,a,null,e),a.lanes=n,a}function iu(a,e,n){return e=Ba(4,a.children!==null?a.children:[],a.key,e),e.lanes=n,e.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},e}var _n=[],Hn=0,ti=null,li=0,Za=[],Va=0,sn=null,ve=1,ge="";function tn(a,e){_n[Hn++]=li,_n[Hn++]=ti,ti=a,li=e}function $r(a,e,n){Za[Va++]=ve,Za[Va++]=ge,Za[Va++]=sn,sn=a;var t=ve;a=ge;var l=32-Ha(t)-1;t&=~(1<<l),n+=1;var i=32-Ha(e)+l;if(30<i){var u=l-l%5;i=(t&(1<<u)-1).toString(32),t>>=u,l-=u,ve=1<<32-Ha(e)+l|n<<l|t,ge=i+a}else ve=1<<i|n<<l|t,ge=a}function Qo(a){a.return!==null&&(tn(a,1),$r(a,1,0))}function Xo(a){for(;a===ti;)ti=_n[--Hn],_n[Hn]=null,li=_n[--Hn],_n[Hn]=null;for(;a===sn;)sn=Za[--Va],Za[Va]=null,ge=Za[--Va],Za[Va]=null,ve=Za[--Va],Za[Va]=null}var Ea=null,na=null,K=!1,cn=null,te=!1,Qu=Error(b(519));function mn(a){var e=Error(b(418,""));throw Zt(wa(e,a)),Qu}function $s(a){var e=a.stateNode,n=a.type,t=a.memoizedProps;switch(e[Aa]=a,e[Ua]=t,n){case"dialog":_("cancel",e),_("close",e);break;case"iframe":case"object":case"embed":_("load",e);break;case"video":case"audio":for(n=0;n<wt.length;n++)_(wt[n],e);break;case"source":_("error",e);break;case"img":case"image":case"link":_("error",e),_("load",e);break;case"details":_("toggle",e);break;case"input":_("invalid",e),Cr(e,t.value,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name,!0),ai(e);break;case"select":_("invalid",e);break;case"textarea":_("invalid",e),xr(e,t.value,t.defaultValue,t.children),ai(e)}n=t.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||t.suppressHydrationWarning===!0||Rd(e.textContent,n)?(t.popover!=null&&(_("beforetoggle",e),_("toggle",e)),t.onScroll!=null&&_("scroll",e),t.onScrollEnd!=null&&_("scrollend",e),t.onClick!=null&&(e.onclick=Qi),e=!0):e=!1,e||mn(a)}function Ps(a){for(Ea=a.return;Ea;)switch(Ea.tag){case 5:case 13:te=!1;return;case 27:case 3:te=!0;return;default:Ea=Ea.return}}function vt(a){if(a!==Ea)return!1;if(!K)return Ps(a),K=!0,!1;var e=a.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=a.type,n=!(n!=="form"&&n!=="button")||vo(a.type,a.memoizedProps)),n=!n),n&&na&&mn(a),Ps(a),e===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(b(317));a:{for(a=a.nextSibling,e=0;a;){if(a.nodeType===8)if(n=a.data,n==="/$"){if(e===0){na=Ia(a.nextSibling);break a}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++;a=a.nextSibling}na=null}}else e===27?(e=na,Ie(a.type)?(a=So,So=null,na=a):na=e):na=Ea?Ia(a.stateNode.nextSibling):null;return!0}function ol(){na=Ea=null,K=!1}function Is(){var a=cn;return a!==null&&(xa===null?xa=a:xa.push.apply(xa,a),cn=null),a}function Zt(a){cn===null?cn=[a]:cn.push(a)}var Xu=se(null),bn=null,ye=null;function Re(a,e,n){aa(Xu,e._currentValue),e._currentValue=n}function Te(a){a._currentValue=Xu.current,ya(Xu)}function Zu(a,e,n){for(;a!==null;){var t=a.alternate;if((a.childLanes&e)!==e?(a.childLanes|=e,t!==null&&(t.childLanes|=e)):t!==null&&(t.childLanes&e)!==e&&(t.childLanes|=e),a===n)break;a=a.return}}function Vu(a,e,n,t){var l=a.child;for(l!==null&&(l.return=a);l!==null;){var i=l.dependencies;if(i!==null){var u=l.child;i=i.firstContext;a:for(;i!==null;){var o=i;i=l;for(var s=0;s<e.length;s++)if(o.context===e[s]){i.lanes|=n,o=i.alternate,o!==null&&(o.lanes|=n),Zu(i.return,n,a),t||(u=null);break a}i=o.next}}else if(l.tag===18){if(u=l.return,u===null)throw Error(b(341));u.lanes|=n,i=u.alternate,i!==null&&(i.lanes|=n),Zu(u,n,a),u=null}else u=l.child;if(u!==null)u.return=l;else for(u=l;u!==null;){if(u===a){u=null;break}if(l=u.sibling,l!==null){l.return=u.return,u=l;break}u=u.return}l=u}}function sl(a,e,n,t){a=null;for(var l=e,i=!1;l!==null;){if(!i){if(l.flags&524288)i=!0;else if(l.flags&262144)break}if(l.tag===10){var u=l.alternate;if(u===null)throw Error(b(387));if(u=u.memoizedProps,u!==null){var o=l.type;La(l.pendingProps.value,u.value)||(a!==null?a.push(o):a=[o])}}else if(l===Wl.current){if(u=l.alternate,u===null)throw Error(b(387));u.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(a!==null?a.push($t):a=[$t])}l=l.return}a!==null&&Vu(e,a,n,t),e.flags|=262144}function ii(a){for(a=a.firstContext;a!==null;){if(!La(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function hn(a){bn=a,ye=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function ja(a){return Pr(bn,a)}function jl(a,e){return bn===null&&hn(a),Pr(a,e)}function Pr(a,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},ye===null){if(a===null)throw Error(b(308));ye=e,a.dependencies={lanes:0,firstContext:e},a.flags|=524288}else ye=ye.next=e;return n}var Ch=typeof AbortController<"u"?AbortController:function(){var a=[],e=this.signal={aborted:!1,addEventListener:function(n,t){a.push(t)}};this.abort=function(){e.aborted=!0,a.forEach(function(n){return n()})}},Nh=ma.unstable_scheduleCallback,xh=ma.unstable_NormalPriority,fa={$$typeof:pe,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Zo(){return{controller:new Ch,data:new Map,refCount:0}}function cl(a){a.refCount--,a.refCount===0&&Nh(xh,function(){a.controller.abort()})}var Nt=null,Ju=0,Pn=0,Xn=null;function Uh(a,e){if(Nt===null){var n=Nt=[];Ju=0,Pn=hs(),Xn={status:"pending",value:void 0,then:function(t){n.push(t)}}}return Ju++,e.then(ac,ac),e}function ac(){if(--Ju===0&&Nt!==null){Xn!==null&&(Xn.status="fulfilled");var a=Nt;Nt=null,Pn=0,Xn=null;for(var e=0;e<a.length;e++)(0,a[e])()}}function Rh(a,e){var n=[],t={status:"pending",value:null,reason:null,then:function(l){n.push(l)}};return a.then(function(){t.status="fulfilled",t.value=e;for(var l=0;l<n.length;l++)(0,n[l])(e)},function(l){for(t.status="rejected",t.reason=l,l=0;l<n.length;l++)(0,n[l])(void 0)}),t}var ec=x.S;x.S=function(a,e){typeof e=="object"&&e!==null&&typeof e.then=="function"&&Uh(a,e),ec!==null&&ec(a,e)};var rn=se(null);function Vo(){var a=rn.current;return a!==null?a:w.pooledCache}function Ll(a,e){e===null?aa(rn,rn.current):aa(rn,e.pool)}function Ir(){var a=Vo();return a===null?null:{parent:fa._currentValue,pool:a}}var rl=Error(b(460)),af=Error(b(474)),qi=Error(b(542)),wu={then:function(){}};function nc(a){return a=a.status,a==="fulfilled"||a==="rejected"}function El(){}function ef(a,e,n){switch(n=a[n],n===void 0?a.push(e):n!==e&&(e.then(El,El),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,lc(a),a;default:if(typeof e.status=="string")e.then(El,El);else{if(a=w,a!==null&&100<a.shellSuspendCounter)throw Error(b(482));a=e,a.status="pending",a.then(function(t){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=t}},function(t){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=t}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,lc(a),a}throw xt=e,rl}}var xt=null;function tc(){if(xt===null)throw Error(b(459));var a=xt;return xt=null,a}function lc(a){if(a===rl||a===qi)throw Error(b(483))}var Ue=!1;function Jo(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Fu(a,e){a=a.updateQueue,e.updateQueue===a&&(e.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function Le(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function Qe(a,e,n){var t=a.updateQueue;if(t===null)return null;if(t=t.shared,X&2){var l=t.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),t.pending=e,e=ni(a),Fr(a,null,n),e}return Gi(a,t,e,n),ni(a)}function Ut(a,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var t=e.lanes;t&=a.pendingLanes,n|=t,e.lanes=n,Ar(a,n)}}function uu(a,e){var n=a.updateQueue,t=a.alternate;if(t!==null&&(t=t.updateQueue,n===t)){var l=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var u={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};i===null?l=i=u:i=i.next=u,n=n.next}while(n!==null);i===null?l=i=e:i=i.next=e}else l=i=e;n={baseState:t.baseState,firstBaseUpdate:l,lastBaseUpdate:i,shared:t.shared,callbacks:t.callbacks},a.updateQueue=n;return}a=n.lastBaseUpdate,a===null?n.firstBaseUpdate=e:a.next=e,n.lastBaseUpdate=e}var Wu=!1;function Rt(){if(Wu){var a=Xn;if(a!==null)throw a}}function kt(a,e,n,t){Wu=!1;var l=a.updateQueue;Ue=!1;var i=l.firstBaseUpdate,u=l.lastBaseUpdate,o=l.shared.pending;if(o!==null){l.shared.pending=null;var s=o,m=s.next;s.next=null,u===null?i=m:u.next=m,u=s;var g=a.alternate;g!==null&&(g=g.updateQueue,o=g.lastBaseUpdate,o!==u&&(o===null?g.firstBaseUpdate=m:o.next=m,g.lastBaseUpdate=s))}if(i!==null){var y=l.baseState;u=0,g=m=s=null,o=i;do{var h=o.lane&-536870913,v=h!==o.lane;if(v?(Y&h)===h:(t&h)===h){h!==0&&h===Pn&&(Wu=!0),g!==null&&(g=g.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});a:{var M=a,z=o;h=e;var R=n;switch(z.tag){case 1:if(M=z.payload,typeof M=="function"){y=M.call(R,y,h);break a}y=M;break a;case 3:M.flags=M.flags&-65537|128;case 0:if(M=z.payload,h=typeof M=="function"?M.call(R,y,h):M,h==null)break a;y=W({},y,h);break a;case 2:Ue=!0}}h=o.callback,h!==null&&(a.flags|=64,v&&(a.flags|=8192),v=l.callbacks,v===null?l.callbacks=[h]:v.push(h))}else v={lane:h,tag:o.tag,payload:o.payload,callback:o.callback,next:null},g===null?(m=g=v,s=y):g=g.next=v,u|=h;if(o=o.next,o===null){if(o=l.shared.pending,o===null)break;v=o,o=v.next,v.next=null,l.lastBaseUpdate=v,l.shared.pending=null}}while(!0);g===null&&(s=y),l.baseState=s,l.firstBaseUpdate=m,l.lastBaseUpdate=g,i===null&&(l.shared.lanes=0),$e|=u,a.lanes=u,a.memoizedState=y}}function nf(a,e){if(typeof a!="function")throw Error(b(191,a));a.call(e)}function tf(a,e){var n=a.callbacks;if(n!==null)for(a.callbacks=null,a=0;a<n.length;a++)nf(n[a],e)}var In=se(null),ui=se(0);function ic(a,e){a=Ee,aa(ui,a),aa(In,e),Ee=a|e.baseLanes}function $u(){aa(ui,Ee),aa(In,In.current)}function wo(){Ee=ui.current,ya(In),ya(ui)}var Fe=0,B=null,V=null,sa=null,oi=!1,Zn=!1,pn=!1,si=0,Vt=0,Vn=null,kh=0;function ua(){throw Error(b(321))}function Fo(a,e){if(e===null)return!1;for(var n=0;n<e.length&&n<a.length;n++)if(!La(a[n],e[n]))return!1;return!0}function Wo(a,e,n,t,l,i){return Fe=i,B=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,x.H=a===null||a.memoizedState===null?Gf:qf,pn=!1,i=n(t,l),pn=!1,Zn&&(i=uf(e,n,t,l)),lf(a),i}function lf(a){x.H=ci;var e=V!==null&&V.next!==null;if(Fe=0,sa=V=B=null,oi=!1,Vt=0,Vn=null,e)throw Error(b(300));a===null||ga||(a=a.dependencies,a!==null&&ii(a)&&(ga=!0))}function uf(a,e,n,t){B=a;var l=0;do{if(Zn&&(Vn=null),Vt=0,Zn=!1,25<=l)throw Error(b(301));if(l+=1,sa=V=null,a.updateQueue!=null){var i=a.updateQueue;i.lastEffect=null,i.events=null,i.stores=null,i.memoCache!=null&&(i.memoCache.index=0)}x.H=Kh,i=e(n,t)}while(Zn);return i}function Gh(){var a=x.H,e=a.useState()[0];return e=typeof e.then=="function"?fl(e):e,a=a.useState()[0],(V!==null?V.memoizedState:null)!==a&&(B.flags|=1024),e}function $o(){var a=si!==0;return si=0,a}function Po(a,e,n){e.updateQueue=a.updateQueue,e.flags&=-2053,a.lanes&=~n}function Io(a){if(oi){for(a=a.memoizedState;a!==null;){var e=a.queue;e!==null&&(e.pending=null),a=a.next}oi=!1}Fe=0,sa=V=B=null,Zn=!1,Vt=si=0,Vn=null}function Ca(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sa===null?B.memoizedState=sa=a:sa=sa.next=a,sa}function ca(){if(V===null){var a=B.alternate;a=a!==null?a.memoizedState:null}else a=V.next;var e=sa===null?B.memoizedState:sa.next;if(e!==null)sa=e,V=a;else{if(a===null)throw B.alternate===null?Error(b(467)):Error(b(310));V=a,a={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},sa===null?B.memoizedState=sa=a:sa=sa.next=a}return sa}function as(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function fl(a){var e=Vt;return Vt+=1,Vn===null&&(Vn=[]),a=ef(Vn,a,e),e=B,(sa===null?e.memoizedState:sa.next)===null&&(e=e.alternate,x.H=e===null||e.memoizedState===null?Gf:qf),a}function Bi(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return fl(a);if(a.$$typeof===pe)return ja(a)}throw Error(b(438,String(a)))}function es(a){var e=null,n=B.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var t=B.alternate;t!==null&&(t=t.updateQueue,t!==null&&(t=t.memoCache,t!=null&&(e={data:t.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=as(),B.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(a),t=0;t<a;t++)n[t]=Sm;return e.index++,n}function Ae(a,e){return typeof e=="function"?e(a):e}function Ql(a){var e=ca();return ns(e,V,a)}function ns(a,e,n){var t=a.queue;if(t===null)throw Error(b(311));t.lastRenderedReducer=n;var l=a.baseQueue,i=t.pending;if(i!==null){if(l!==null){var u=l.next;l.next=i.next,i.next=u}e.baseQueue=l=i,t.pending=null}if(i=a.baseState,l===null)a.memoizedState=i;else{e=l.next;var o=u=null,s=null,m=e,g=!1;do{var y=m.lane&-536870913;if(y!==m.lane?(Y&y)===y:(Fe&y)===y){var h=m.revertLane;if(h===0)s!==null&&(s=s.next={lane:0,revertLane:0,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null}),y===Pn&&(g=!0);else if((Fe&h)===h){m=m.next,h===Pn&&(g=!0);continue}else y={lane:0,revertLane:m.revertLane,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},s===null?(o=s=y,u=i):s=s.next=y,B.lanes|=h,$e|=h;y=m.action,pn&&n(i,y),i=m.hasEagerState?m.eagerState:n(i,y)}else h={lane:y,revertLane:m.revertLane,action:m.action,hasEagerState:m.hasEagerState,eagerState:m.eagerState,next:null},s===null?(o=s=h,u=i):s=s.next=h,B.lanes|=y,$e|=y;m=m.next}while(m!==null&&m!==e);if(s===null?u=i:s.next=o,!La(i,a.memoizedState)&&(ga=!0,g&&(n=Xn,n!==null)))throw n;a.memoizedState=i,a.baseState=u,a.baseQueue=s,t.lastRenderedState=i}return l===null&&(t.lanes=0),[a.memoizedState,t.dispatch]}function ou(a){var e=ca(),n=e.queue;if(n===null)throw Error(b(311));n.lastRenderedReducer=a;var t=n.dispatch,l=n.pending,i=e.memoizedState;if(l!==null){n.pending=null;var u=l=l.next;do i=a(i,u.action),u=u.next;while(u!==l);La(i,e.memoizedState)||(ga=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,t]}function of(a,e,n){var t=B,l=ca(),i=K;if(i){if(n===void 0)throw Error(b(407));n=n()}else n=e();var u=!La((V||l).memoizedState,n);u&&(l.memoizedState=n,ga=!0),l=l.queue;var o=rf.bind(null,t,l,a);if(dl(2048,8,o,[a]),l.getSnapshot!==e||u||sa!==null&&sa.memoizedState.tag&1){if(t.flags|=2048,at(9,_i(),cf.bind(null,t,l,n,e),null),w===null)throw Error(b(349));i||Fe&124||sf(t,e,n)}return n}function sf(a,e,n){a.flags|=16384,a={getSnapshot:e,value:n},e=B.updateQueue,e===null?(e=as(),B.updateQueue=e,e.stores=[a]):(n=e.stores,n===null?e.stores=[a]:n.push(a))}function cf(a,e,n,t){e.value=n,e.getSnapshot=t,ff(e)&&df(a)}function rf(a,e,n){return n(function(){ff(e)&&df(a)})}function ff(a){var e=a.getSnapshot;a=a.value;try{var n=e();return!La(a,n)}catch{return!0}}function df(a){var e=ct(a,2);e!==null&&Ka(e,a,2)}function Pu(a){var e=Ca();if(typeof a=="function"){var n=a;if(a=n(),pn){Be(!0);try{n()}finally{Be(!1)}}}return e.memoizedState=e.baseState=a,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ae,lastRenderedState:a},e}function mf(a,e,n,t){return a.baseState=n,ns(a,V,typeof t=="function"?t:Ae)}function qh(a,e,n,t,l){if(Hi(a))throw Error(b(485));if(a=e.action,a!==null){var i={payload:l,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(u){i.listeners.push(u)}};x.T!==null?n(!0):i.isTransition=!1,t(i),n=e.pending,n===null?(i.next=e.pending=i,hf(e,i)):(i.next=n.next,e.pending=n.next=i)}}function hf(a,e){var n=e.action,t=e.payload,l=a.state;if(e.isTransition){var i=x.T,u={};x.T=u;try{var o=n(l,t),s=x.S;s!==null&&s(u,o),uc(a,e,o)}catch(m){Iu(a,e,m)}finally{x.T=i}}else try{i=n(l,t),uc(a,e,i)}catch(m){Iu(a,e,m)}}function uc(a,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(t){oc(a,e,t)},function(t){return Iu(a,e,t)}):oc(a,e,n)}function oc(a,e,n){e.status="fulfilled",e.value=n,pf(e),a.state=n,e=a.pending,e!==null&&(n=e.next,n===e?a.pending=null:(n=n.next,e.next=n,hf(a,n)))}function Iu(a,e,n){var t=a.pending;if(a.pending=null,t!==null){t=t.next;do e.status="rejected",e.reason=n,pf(e),e=e.next;while(e!==t)}a.action=null}function pf(a){a=a.listeners;for(var e=0;e<a.length;e++)(0,a[e])()}function vf(a,e){return e}function sc(a,e){if(K){var n=w.formState;if(n!==null){a:{var t=B;if(K){if(na){e:{for(var l=na,i=te;l.nodeType!==8;){if(!i){l=null;break e}if(l=Ia(l.nextSibling),l===null){l=null;break e}}i=l.data,l=i==="F!"||i==="F"?l:null}if(l){na=Ia(l.nextSibling),t=l.data==="F!";break a}}mn(t)}t=!1}t&&(e=n[0])}}return n=Ca(),n.memoizedState=n.baseState=e,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:vf,lastRenderedState:e},n.queue=t,n=Uf.bind(null,B,t),t.dispatch=n,t=Pu(!1),i=us.bind(null,B,!1,t.queue),t=Ca(),l={state:e,dispatch:null,action:a,pending:null},t.queue=l,n=qh.bind(null,B,l,i,n),l.dispatch=n,t.memoizedState=a,[e,n,!1]}function cc(a){var e=ca();return gf(e,V,a)}function gf(a,e,n){if(e=ns(a,e,vf)[0],a=Ql(Ae)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var t=fl(e)}catch(u){throw u===rl?qi:u}else t=e;e=ca();var l=e.queue,i=l.dispatch;return n!==e.memoizedState&&(B.flags|=2048,at(9,_i(),Bh.bind(null,l,n),null)),[t,i,a]}function Bh(a,e){a.action=e}function rc(a){var e=ca(),n=V;if(n!==null)return gf(e,n,a);ca(),e=e.memoizedState,n=ca();var t=n.queue.dispatch;return n.memoizedState=a,[e,t,!1]}function at(a,e,n,t){return a={tag:a,create:n,deps:t,inst:e,next:null},e=B.updateQueue,e===null&&(e=as(),B.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=a.next=a:(t=n.next,n.next=a,a.next=t,e.lastEffect=a),a}function _i(){return{destroy:void 0,resource:void 0}}function yf(){return ca().memoizedState}function Xl(a,e,n,t){var l=Ca();t=t===void 0?null:t,B.flags|=a,l.memoizedState=at(1|e,_i(),n,t)}function dl(a,e,n,t){var l=ca();t=t===void 0?null:t;var i=l.memoizedState.inst;V!==null&&t!==null&&Fo(t,V.memoizedState.deps)?l.memoizedState=at(e,i,n,t):(B.flags|=a,l.memoizedState=at(1|e,i,n,t))}function fc(a,e){Xl(8390656,8,a,e)}function Sf(a,e){dl(2048,8,a,e)}function bf(a,e){return dl(4,2,a,e)}function Tf(a,e){return dl(4,4,a,e)}function Of(a,e){if(typeof e=="function"){a=a();var n=e(a);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return a=a(),e.current=a,function(){e.current=null}}function Af(a,e,n){n=n!=null?n.concat([a]):null,dl(4,4,Of.bind(null,e,a),n)}function ts(){}function jf(a,e){var n=ca();e=e===void 0?null:e;var t=n.memoizedState;return e!==null&&Fo(e,t[1])?t[0]:(n.memoizedState=[a,e],a)}function Ef(a,e){var n=ca();e=e===void 0?null:e;var t=n.memoizedState;if(e!==null&&Fo(e,t[1]))return t[0];if(t=a(),pn){Be(!0);try{a()}finally{Be(!1)}}return n.memoizedState=[t,e],t}function ls(a,e,n){return n===void 0||Fe&1073741824?a.memoizedState=e:(a.memoizedState=n,a=pd(),B.lanes|=a,$e|=a,n)}function Mf(a,e,n,t){return La(n,e)?n:In.current!==null?(a=ls(a,n,t),La(a,e)||(ga=!0),a):Fe&42?(a=pd(),B.lanes|=a,$e|=a,e):(ga=!0,a.memoizedState=n)}function zf(a,e,n,t,l){var i=L.p;L.p=i!==0&&8>i?i:8;var u=x.T,o={};x.T=o,us(a,!1,e,n);try{var s=l(),m=x.S;if(m!==null&&m(o,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var g=Rh(s,t);Gt(a,e,g,Ya(a))}else Gt(a,e,t,Ya(a))}catch(y){Gt(a,e,{then:function(){},status:"rejected",reason:y},Ya())}finally{L.p=i,x.T=u}}function _h(){}function ao(a,e,n,t){if(a.tag!==5)throw Error(b(476));var l=Df(a).queue;zf(a,l,e,un,n===null?_h:function(){return Cf(a),n(t)})}function Df(a){var e=a.memoizedState;if(e!==null)return e;e={memoizedState:un,baseState:un,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ae,lastRenderedState:un},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ae,lastRenderedState:n},next:null},a.memoizedState=e,a=a.alternate,a!==null&&(a.memoizedState=e),e}function Cf(a){var e=Df(a).next.queue;Gt(a,e,{},Ya())}function is(){return ja($t)}function Nf(){return ca().memoizedState}function xf(){return ca().memoizedState}function Hh(a){for(var e=a.return;e!==null;){switch(e.tag){case 24:case 3:var n=Ya();a=Le(n);var t=Qe(e,a,n);t!==null&&(Ka(t,e,n),Ut(t,e,n)),e={cache:Zo()},a.payload=e;return}e=e.return}}function Yh(a,e,n){var t=Ya();n={lane:t,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},Hi(a)?Rf(e,n):(n=Ko(a,e,n,t),n!==null&&(Ka(n,a,t),kf(n,e,t)))}function Uf(a,e,n){var t=Ya();Gt(a,e,n,t)}function Gt(a,e,n,t){var l={lane:t,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(Hi(a))Rf(e,l);else{var i=a.alternate;if(a.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var u=e.lastRenderedState,o=i(u,n);if(l.hasEagerState=!0,l.eagerState=o,La(o,u))return Gi(a,e,l,0),w===null&&ki(),!1}catch{}finally{}if(n=Ko(a,e,l,t),n!==null)return Ka(n,a,t),kf(n,e,t),!0}return!1}function us(a,e,n,t){if(t={lane:2,revertLane:hs(),action:t,hasEagerState:!1,eagerState:null,next:null},Hi(a)){if(e)throw Error(b(479))}else e=Ko(a,n,t,2),e!==null&&Ka(e,a,2)}function Hi(a){var e=a.alternate;return a===B||e!==null&&e===B}function Rf(a,e){Zn=oi=!0;var n=a.pending;n===null?e.next=e:(e.next=n.next,n.next=e),a.pending=e}function kf(a,e,n){if(n&4194048){var t=e.lanes;t&=a.pendingLanes,n|=t,e.lanes=n,Ar(a,n)}}var ci={readContext:ja,use:Bi,useCallback:ua,useContext:ua,useEffect:ua,useImperativeHandle:ua,useLayoutEffect:ua,useInsertionEffect:ua,useMemo:ua,useReducer:ua,useRef:ua,useState:ua,useDebugValue:ua,useDeferredValue:ua,useTransition:ua,useSyncExternalStore:ua,useId:ua,useHostTransitionStatus:ua,useFormState:ua,useActionState:ua,useOptimistic:ua,useMemoCache:ua,useCacheRefresh:ua},Gf={readContext:ja,use:Bi,useCallback:function(a,e){return Ca().memoizedState=[a,e===void 0?null:e],a},useContext:ja,useEffect:fc,useImperativeHandle:function(a,e,n){n=n!=null?n.concat([a]):null,Xl(4194308,4,Of.bind(null,e,a),n)},useLayoutEffect:function(a,e){return Xl(4194308,4,a,e)},useInsertionEffect:function(a,e){Xl(4,2,a,e)},useMemo:function(a,e){var n=Ca();e=e===void 0?null:e;var t=a();if(pn){Be(!0);try{a()}finally{Be(!1)}}return n.memoizedState=[t,e],t},useReducer:function(a,e,n){var t=Ca();if(n!==void 0){var l=n(e);if(pn){Be(!0);try{n(e)}finally{Be(!1)}}}else l=e;return t.memoizedState=t.baseState=l,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:l},t.queue=a,a=a.dispatch=Yh.bind(null,B,a),[t.memoizedState,a]},useRef:function(a){var e=Ca();return a={current:a},e.memoizedState=a},useState:function(a){a=Pu(a);var e=a.queue,n=Uf.bind(null,B,e);return e.dispatch=n,[a.memoizedState,n]},useDebugValue:ts,useDeferredValue:function(a,e){var n=Ca();return ls(n,a,e)},useTransition:function(){var a=Pu(!1);return a=zf.bind(null,B,a.queue,!0,!1),Ca().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,e,n){var t=B,l=Ca();if(K){if(n===void 0)throw Error(b(407));n=n()}else{if(n=e(),w===null)throw Error(b(349));Y&124||sf(t,e,n)}l.memoizedState=n;var i={value:n,getSnapshot:e};return l.queue=i,fc(rf.bind(null,t,i,a),[a]),t.flags|=2048,at(9,_i(),cf.bind(null,t,i,n,e),null),n},useId:function(){var a=Ca(),e=w.identifierPrefix;if(K){var n=ge,t=ve;n=(t&~(1<<32-Ha(t)-1)).toString(32)+n,e="«"+e+"R"+n,n=si++,0<n&&(e+="H"+n.toString(32)),e+="»"}else n=kh++,e="«"+e+"r"+n.toString(32)+"»";return a.memoizedState=e},useHostTransitionStatus:is,useFormState:sc,useActionState:sc,useOptimistic:function(a){var e=Ca();e.memoizedState=e.baseState=a;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=us.bind(null,B,!0,n),n.dispatch=e,[a,e]},useMemoCache:es,useCacheRefresh:function(){return Ca().memoizedState=Hh.bind(null,B)}},qf={readContext:ja,use:Bi,useCallback:jf,useContext:ja,useEffect:Sf,useImperativeHandle:Af,useInsertionEffect:bf,useLayoutEffect:Tf,useMemo:Ef,useReducer:Ql,useRef:yf,useState:function(){return Ql(Ae)},useDebugValue:ts,useDeferredValue:function(a,e){var n=ca();return Mf(n,V.memoizedState,a,e)},useTransition:function(){var a=Ql(Ae)[0],e=ca().memoizedState;return[typeof a=="boolean"?a:fl(a),e]},useSyncExternalStore:of,useId:Nf,useHostTransitionStatus:is,useFormState:cc,useActionState:cc,useOptimistic:function(a,e){var n=ca();return mf(n,V,a,e)},useMemoCache:es,useCacheRefresh:xf},Kh={readContext:ja,use:Bi,useCallback:jf,useContext:ja,useEffect:Sf,useImperativeHandle:Af,useInsertionEffect:bf,useLayoutEffect:Tf,useMemo:Ef,useReducer:ou,useRef:yf,useState:function(){return ou(Ae)},useDebugValue:ts,useDeferredValue:function(a,e){var n=ca();return V===null?ls(n,a,e):Mf(n,V.memoizedState,a,e)},useTransition:function(){var a=ou(Ae)[0],e=ca().memoizedState;return[typeof a=="boolean"?a:fl(a),e]},useSyncExternalStore:of,useId:Nf,useHostTransitionStatus:is,useFormState:rc,useActionState:rc,useOptimistic:function(a,e){var n=ca();return V!==null?mf(n,V,a,e):(n.baseState=a,[a,n.queue.dispatch])},useMemoCache:es,useCacheRefresh:xf},Jn=null,Jt=0;function Ml(a){var e=Jt;return Jt+=1,Jn===null&&(Jn=[]),ef(Jn,a,e)}function gt(a,e){e=e.props.ref,a.ref=e!==void 0?e:null}function zl(a,e){throw e.$$typeof===gm?Error(b(525)):(a=Object.prototype.toString.call(e),Error(b(31,a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)))}function dc(a){var e=a._init;return e(a._payload)}function Bf(a){function e(r,c){if(a){var p=r.deletions;p===null?(r.deletions=[c],r.flags|=16):p.push(c)}}function n(r,c){if(!a)return null;for(;c!==null;)e(r,c),c=c.sibling;return null}function t(r){for(var c=new Map;r!==null;)r.key!==null?c.set(r.key,r):c.set(r.index,r),r=r.sibling;return c}function l(r,c){return r=be(r,c),r.index=0,r.sibling=null,r}function i(r,c,p){return r.index=p,a?(p=r.alternate,p!==null?(p=p.index,p<c?(r.flags|=67108866,c):p):(r.flags|=67108866,c)):(r.flags|=1048576,c)}function u(r){return a&&r.alternate===null&&(r.flags|=67108866),r}function o(r,c,p,S){return c===null||c.tag!==6?(c=lu(p,r.mode,S),c.return=r,c):(c=l(c,p),c.return=r,c)}function s(r,c,p,S){var T=p.type;return T===Cn?g(r,c,p.props.children,S,p.key):c!==null&&(c.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===xe&&dc(T)===c.type)?(c=l(c,p.props),gt(c,p),c.return=r,c):(c=Kl(p.type,p.key,p.props,null,r.mode,S),gt(c,p),c.return=r,c)}function m(r,c,p,S){return c===null||c.tag!==4||c.stateNode.containerInfo!==p.containerInfo||c.stateNode.implementation!==p.implementation?(c=iu(p,r.mode,S),c.return=r,c):(c=l(c,p.children||[]),c.return=r,c)}function g(r,c,p,S,T){return c===null||c.tag!==7?(c=on(p,r.mode,S,T),c.return=r,c):(c=l(c,p),c.return=r,c)}function y(r,c,p){if(typeof c=="string"&&c!==""||typeof c=="number"||typeof c=="bigint")return c=lu(""+c,r.mode,p),c.return=r,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case Sl:return p=Kl(c.type,c.key,c.props,null,r.mode,p),gt(p,c),p.return=r,p;case Tt:return c=iu(c,r.mode,p),c.return=r,c;case xe:var S=c._init;return c=S(c._payload),y(r,c,p)}if(Ot(c)||mt(c))return c=on(c,r.mode,p,null),c.return=r,c;if(typeof c.then=="function")return y(r,Ml(c),p);if(c.$$typeof===pe)return y(r,jl(r,c),p);zl(r,c)}return null}function h(r,c,p,S){var T=c!==null?c.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return T!==null?null:o(r,c,""+p,S);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Sl:return p.key===T?s(r,c,p,S):null;case Tt:return p.key===T?m(r,c,p,S):null;case xe:return T=p._init,p=T(p._payload),h(r,c,p,S)}if(Ot(p)||mt(p))return T!==null?null:g(r,c,p,S,null);if(typeof p.then=="function")return h(r,c,Ml(p),S);if(p.$$typeof===pe)return h(r,c,jl(r,p),S);zl(r,p)}return null}function v(r,c,p,S,T){if(typeof S=="string"&&S!==""||typeof S=="number"||typeof S=="bigint")return r=r.get(p)||null,o(c,r,""+S,T);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case Sl:return r=r.get(S.key===null?p:S.key)||null,s(c,r,S,T);case Tt:return r=r.get(S.key===null?p:S.key)||null,m(c,r,S,T);case xe:var U=S._init;return S=U(S._payload),v(r,c,p,S,T)}if(Ot(S)||mt(S))return r=r.get(p)||null,g(c,r,S,T,null);if(typeof S.then=="function")return v(r,c,p,Ml(S),T);if(S.$$typeof===pe)return v(r,c,p,jl(c,S),T);zl(c,S)}return null}function M(r,c,p,S){for(var T=null,U=null,j=c,A=c=0,$=null;j!==null&&A<p.length;A++){j.index>A?($=j,j=null):$=j.sibling;var N=h(r,j,p[A],S);if(N===null){j===null&&(j=$);break}a&&j&&N.alternate===null&&e(r,j),c=i(N,c,A),U===null?T=N:U.sibling=N,U=N,j=$}if(A===p.length)return n(r,j),K&&tn(r,A),T;if(j===null){for(;A<p.length;A++)j=y(r,p[A],S),j!==null&&(c=i(j,c,A),U===null?T=j:U.sibling=j,U=j);return K&&tn(r,A),T}for(j=t(j);A<p.length;A++)$=v(j,r,A,p[A],S),$!==null&&(a&&$.alternate!==null&&j.delete($.key===null?A:$.key),c=i($,c,A),U===null?T=$:U.sibling=$,U=$);return a&&j.forEach(function(ra){return e(r,ra)}),K&&tn(r,A),T}function z(r,c,p,S){if(p==null)throw Error(b(151));for(var T=null,U=null,j=c,A=c=0,$=null,N=p.next();j!==null&&!N.done;A++,N=p.next()){j.index>A?($=j,j=null):$=j.sibling;var ra=h(r,j,N.value,S);if(ra===null){j===null&&(j=$);break}a&&j&&ra.alternate===null&&e(r,j),c=i(ra,c,A),U===null?T=ra:U.sibling=ra,U=ra,j=$}if(N.done)return n(r,j),K&&tn(r,A),T;if(j===null){for(;!N.done;A++,N=p.next())N=y(r,N.value,S),N!==null&&(c=i(N,c,A),U===null?T=N:U.sibling=N,U=N);return K&&tn(r,A),T}for(j=t(j);!N.done;A++,N=p.next())N=v(j,r,A,N.value,S),N!==null&&(a&&N.alternate!==null&&j.delete(N.key===null?A:N.key),c=i(N,c,A),U===null?T=N:U.sibling=N,U=N);return a&&j.forEach(function(ee){return e(r,ee)}),K&&tn(r,A),T}function R(r,c,p,S){if(typeof p=="object"&&p!==null&&p.type===Cn&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Sl:a:{for(var T=p.key;c!==null;){if(c.key===T){if(T=p.type,T===Cn){if(c.tag===7){n(r,c.sibling),S=l(c,p.props.children),S.return=r,r=S;break a}}else if(c.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===xe&&dc(T)===c.type){n(r,c.sibling),S=l(c,p.props),gt(S,p),S.return=r,r=S;break a}n(r,c);break}else e(r,c);c=c.sibling}p.type===Cn?(S=on(p.props.children,r.mode,S,p.key),S.return=r,r=S):(S=Kl(p.type,p.key,p.props,null,r.mode,S),gt(S,p),S.return=r,r=S)}return u(r);case Tt:a:{for(T=p.key;c!==null;){if(c.key===T)if(c.tag===4&&c.stateNode.containerInfo===p.containerInfo&&c.stateNode.implementation===p.implementation){n(r,c.sibling),S=l(c,p.children||[]),S.return=r,r=S;break a}else{n(r,c);break}else e(r,c);c=c.sibling}S=iu(p,r.mode,S),S.return=r,r=S}return u(r);case xe:return T=p._init,p=T(p._payload),R(r,c,p,S)}if(Ot(p))return M(r,c,p,S);if(mt(p)){if(T=mt(p),typeof T!="function")throw Error(b(150));return p=T.call(p),z(r,c,p,S)}if(typeof p.then=="function")return R(r,c,Ml(p),S);if(p.$$typeof===pe)return R(r,c,jl(r,p),S);zl(r,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,c!==null&&c.tag===6?(n(r,c.sibling),S=l(c,p),S.return=r,r=S):(n(r,c),S=lu(p,r.mode,S),S.return=r,r=S),u(r)):n(r,c)}return function(r,c,p,S){try{Jt=0;var T=R(r,c,p,S);return Jn=null,T}catch(j){if(j===rl||j===qi)throw j;var U=Ba(29,j,null,r.mode);return U.lanes=S,U.return=r,U}finally{}}}var et=Bf(!0),_f=Bf(!1),Wa=se(null),oe=null;function ke(a){var e=a.alternate;aa(da,da.current&1),aa(Wa,a),oe===null&&(e===null||In.current!==null||e.memoizedState!==null)&&(oe=a)}function Hf(a){if(a.tag===22){if(aa(da,da.current),aa(Wa,a),oe===null){var e=a.alternate;e!==null&&e.memoizedState!==null&&(oe=a)}}else Ge()}function Ge(){aa(da,da.current),aa(Wa,Wa.current)}function Se(a){ya(Wa),oe===a&&(oe=null),ya(da)}var da=se(0);function ri(a){for(var e=a;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||yo(n)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}function su(a,e,n,t){e=a.memoizedState,n=n(t,e),n=n==null?e:W({},e,n),a.memoizedState=n,a.lanes===0&&(a.updateQueue.baseState=n)}var eo={enqueueSetState:function(a,e,n){a=a._reactInternals;var t=Ya(),l=Le(t);l.payload=e,n!=null&&(l.callback=n),e=Qe(a,l,t),e!==null&&(Ka(e,a,t),Ut(e,a,t))},enqueueReplaceState:function(a,e,n){a=a._reactInternals;var t=Ya(),l=Le(t);l.tag=1,l.payload=e,n!=null&&(l.callback=n),e=Qe(a,l,t),e!==null&&(Ka(e,a,t),Ut(e,a,t))},enqueueForceUpdate:function(a,e){a=a._reactInternals;var n=Ya(),t=Le(n);t.tag=2,e!=null&&(t.callback=e),e=Qe(a,t,n),e!==null&&(Ka(e,a,n),Ut(e,a,n))}};function mc(a,e,n,t,l,i,u){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(t,i,u):e.prototype&&e.prototype.isPureReactComponent?!Xt(n,t)||!Xt(l,i):!0}function hc(a,e,n,t){a=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,t),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,t),e.state!==a&&eo.enqueueReplaceState(e,e.state,null)}function vn(a,e){var n=e;if("ref"in e){n={};for(var t in e)t!=="ref"&&(n[t]=e[t])}if(a=a.defaultProps){n===e&&(n=W({},n));for(var l in a)n[l]===void 0&&(n[l]=a[l])}return n}var fi=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)};function Yf(a){fi(a)}function Kf(a){console.error(a)}function Lf(a){fi(a)}function di(a,e){try{var n=a.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(t){setTimeout(function(){throw t})}}function pc(a,e,n){try{var t=a.onCaughtError;t(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function no(a,e,n){return n=Le(n),n.tag=3,n.payload={element:null},n.callback=function(){di(a,e)},n}function Qf(a){return a=Le(a),a.tag=3,a}function Xf(a,e,n,t){var l=n.type.getDerivedStateFromError;if(typeof l=="function"){var i=t.value;a.payload=function(){return l(i)},a.callback=function(){pc(e,n,t)}}var u=n.stateNode;u!==null&&typeof u.componentDidCatch=="function"&&(a.callback=function(){pc(e,n,t),typeof l!="function"&&(Xe===null?Xe=new Set([this]):Xe.add(this));var o=t.stack;this.componentDidCatch(t.value,{componentStack:o!==null?o:""})})}function Lh(a,e,n,t,l){if(n.flags|=32768,t!==null&&typeof t=="object"&&typeof t.then=="function"){if(e=n.alternate,e!==null&&sl(e,n,l,!0),n=Wa.current,n!==null){switch(n.tag){case 13:return oe===null?ro():n.alternate===null&&ta===0&&(ta=3),n.flags&=-257,n.flags|=65536,n.lanes=l,t===wu?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([t]):e.add(t),Su(a,t,l)),!1;case 22:return n.flags|=65536,t===wu?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([t])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([t]):n.add(t)),Su(a,t,l)),!1}throw Error(b(435,n.tag))}return Su(a,t,l),ro(),!1}if(K)return e=Wa.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=l,t!==Qu&&(a=Error(b(422),{cause:t}),Zt(wa(a,n)))):(t!==Qu&&(e=Error(b(423),{cause:t}),Zt(wa(e,n))),a=a.current.alternate,a.flags|=65536,l&=-l,a.lanes|=l,t=wa(t,n),l=no(a.stateNode,t,l),uu(a,l),ta!==4&&(ta=2)),!1;var i=Error(b(520),{cause:t});if(i=wa(i,n),_t===null?_t=[i]:_t.push(i),ta!==4&&(ta=2),e===null)return!0;t=wa(t,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,a=l&-l,n.lanes|=a,a=no(n.stateNode,t,a),uu(n,a),!1;case 1:if(e=n.type,i=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||i!==null&&typeof i.componentDidCatch=="function"&&(Xe===null||!Xe.has(i))))return n.flags|=65536,l&=-l,n.lanes|=l,l=Qf(l),Xf(l,a,n,t),uu(n,l),!1}n=n.return}while(n!==null);return!1}var Zf=Error(b(461)),ga=!1;function ba(a,e,n,t){e.child=a===null?_f(e,null,n,t):et(e,a.child,n,t)}function vc(a,e,n,t,l){n=n.render;var i=e.ref;if("ref"in t){var u={};for(var o in t)o!=="ref"&&(u[o]=t[o])}else u=t;return hn(e),t=Wo(a,e,n,u,i,l),o=$o(),a!==null&&!ga?(Po(a,e,l),je(a,e,l)):(K&&o&&Qo(e),e.flags|=1,ba(a,e,t,l),e.child)}function gc(a,e,n,t,l){if(a===null){var i=n.type;return typeof i=="function"&&!Lo(i)&&i.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=i,Vf(a,e,i,t,l)):(a=Kl(n.type,null,t,e,e.mode,l),a.ref=e.ref,a.return=e,e.child=a)}if(i=a.child,!os(a,l)){var u=i.memoizedProps;if(n=n.compare,n=n!==null?n:Xt,n(u,t)&&a.ref===e.ref)return je(a,e,l)}return e.flags|=1,a=be(i,t),a.ref=e.ref,a.return=e,e.child=a}function Vf(a,e,n,t,l){if(a!==null){var i=a.memoizedProps;if(Xt(i,t)&&a.ref===e.ref)if(ga=!1,e.pendingProps=t=i,os(a,l))a.flags&131072&&(ga=!0);else return e.lanes=a.lanes,je(a,e,l)}return to(a,e,n,t,l)}function Jf(a,e,n){var t=e.pendingProps,l=t.children,i=a!==null?a.memoizedState:null;if(t.mode==="hidden"){if(e.flags&128){if(t=i!==null?i.baseLanes|n:n,a!==null){for(l=e.child=a.child,i=0;l!==null;)i=i|l.lanes|l.childLanes,l=l.sibling;e.childLanes=i&~t}else e.childLanes=0,e.child=null;return yc(a,e,t,n)}if(n&536870912)e.memoizedState={baseLanes:0,cachePool:null},a!==null&&Ll(e,i!==null?i.cachePool:null),i!==null?ic(e,i):$u(),Hf(e);else return e.lanes=e.childLanes=536870912,yc(a,e,i!==null?i.baseLanes|n:n,n)}else i!==null?(Ll(e,i.cachePool),ic(e,i),Ge(),e.memoizedState=null):(a!==null&&Ll(e,null),$u(),Ge());return ba(a,e,l,n),e.child}function yc(a,e,n,t){var l=Vo();return l=l===null?null:{parent:fa._currentValue,pool:l},e.memoizedState={baseLanes:n,cachePool:l},a!==null&&Ll(e,null),$u(),Hf(e),a!==null&&sl(a,e,t,!0),null}function Zl(a,e){var n=e.ref;if(n===null)a!==null&&a.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(b(284));(a===null||a.ref!==n)&&(e.flags|=4194816)}}function to(a,e,n,t,l){return hn(e),n=Wo(a,e,n,t,void 0,l),t=$o(),a!==null&&!ga?(Po(a,e,l),je(a,e,l)):(K&&t&&Qo(e),e.flags|=1,ba(a,e,n,l),e.child)}function Sc(a,e,n,t,l,i){return hn(e),e.updateQueue=null,n=uf(e,t,n,l),lf(a),t=$o(),a!==null&&!ga?(Po(a,e,i),je(a,e,i)):(K&&t&&Qo(e),e.flags|=1,ba(a,e,n,i),e.child)}function bc(a,e,n,t,l){if(hn(e),e.stateNode===null){var i=Bn,u=n.contextType;typeof u=="object"&&u!==null&&(i=ja(u)),i=new n(t,i),e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=eo,e.stateNode=i,i._reactInternals=e,i=e.stateNode,i.props=t,i.state=e.memoizedState,i.refs={},Jo(e),u=n.contextType,i.context=typeof u=="object"&&u!==null?ja(u):Bn,i.state=e.memoizedState,u=n.getDerivedStateFromProps,typeof u=="function"&&(su(e,n,u,t),i.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(u=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),u!==i.state&&eo.enqueueReplaceState(i,i.state,null),kt(e,t,i,l),Rt(),i.state=e.memoizedState),typeof i.componentDidMount=="function"&&(e.flags|=4194308),t=!0}else if(a===null){i=e.stateNode;var o=e.memoizedProps,s=vn(n,o);i.props=s;var m=i.context,g=n.contextType;u=Bn,typeof g=="object"&&g!==null&&(u=ja(g));var y=n.getDerivedStateFromProps;g=typeof y=="function"||typeof i.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,g||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(o||m!==u)&&hc(e,i,t,u),Ue=!1;var h=e.memoizedState;i.state=h,kt(e,t,i,l),Rt(),m=e.memoizedState,o||h!==m||Ue?(typeof y=="function"&&(su(e,n,y,t),m=e.memoizedState),(s=Ue||mc(e,n,s,t,h,m,u))?(g||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount()),typeof i.componentDidMount=="function"&&(e.flags|=4194308)):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=t,e.memoizedState=m),i.props=t,i.state=m,i.context=u,t=s):(typeof i.componentDidMount=="function"&&(e.flags|=4194308),t=!1)}else{i=e.stateNode,Fu(a,e),u=e.memoizedProps,g=vn(n,u),i.props=g,y=e.pendingProps,h=i.context,m=n.contextType,s=Bn,typeof m=="object"&&m!==null&&(s=ja(m)),o=n.getDerivedStateFromProps,(m=typeof o=="function"||typeof i.getSnapshotBeforeUpdate=="function")||typeof i.UNSAFE_componentWillReceiveProps!="function"&&typeof i.componentWillReceiveProps!="function"||(u!==y||h!==s)&&hc(e,i,t,s),Ue=!1,h=e.memoizedState,i.state=h,kt(e,t,i,l),Rt();var v=e.memoizedState;u!==y||h!==v||Ue||a!==null&&a.dependencies!==null&&ii(a.dependencies)?(typeof o=="function"&&(su(e,n,o,t),v=e.memoizedState),(g=Ue||mc(e,n,g,t,h,v,s)||a!==null&&a.dependencies!==null&&ii(a.dependencies))?(m||typeof i.UNSAFE_componentWillUpdate!="function"&&typeof i.componentWillUpdate!="function"||(typeof i.componentWillUpdate=="function"&&i.componentWillUpdate(t,v,s),typeof i.UNSAFE_componentWillUpdate=="function"&&i.UNSAFE_componentWillUpdate(t,v,s)),typeof i.componentDidUpdate=="function"&&(e.flags|=4),typeof i.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof i.componentDidUpdate!="function"||u===a.memoizedProps&&h===a.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===a.memoizedProps&&h===a.memoizedState||(e.flags|=1024),e.memoizedProps=t,e.memoizedState=v),i.props=t,i.state=v,i.context=s,t=g):(typeof i.componentDidUpdate!="function"||u===a.memoizedProps&&h===a.memoizedState||(e.flags|=4),typeof i.getSnapshotBeforeUpdate!="function"||u===a.memoizedProps&&h===a.memoizedState||(e.flags|=1024),t=!1)}return i=t,Zl(a,e),t=(e.flags&128)!==0,i||t?(i=e.stateNode,n=t&&typeof n.getDerivedStateFromError!="function"?null:i.render(),e.flags|=1,a!==null&&t?(e.child=et(e,a.child,null,l),e.child=et(e,null,n,l)):ba(a,e,n,l),e.memoizedState=i.state,a=e.child):a=je(a,e,l),a}function Tc(a,e,n,t){return ol(),e.flags|=256,ba(a,e,n,t),e.child}var cu={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ru(a){return{baseLanes:a,cachePool:Ir()}}function fu(a,e,n){return a=a!==null?a.childLanes&~n:0,e&&(a|=Fa),a}function wf(a,e,n){var t=e.pendingProps,l=!1,i=(e.flags&128)!==0,u;if((u=i)||(u=a!==null&&a.memoizedState===null?!1:(da.current&2)!==0),u&&(l=!0,e.flags&=-129),u=(e.flags&32)!==0,e.flags&=-33,a===null){if(K){if(l?ke(e):Ge(),K){var o=na,s;if(s=o){a:{for(s=o,o=te;s.nodeType!==8;){if(!o){o=null;break a}if(s=Ia(s.nextSibling),s===null){o=null;break a}}o=s}o!==null?(e.memoizedState={dehydrated:o,treeContext:sn!==null?{id:ve,overflow:ge}:null,retryLane:536870912,hydrationErrors:null},s=Ba(18,null,null,0),s.stateNode=o,s.return=e,e.child=s,Ea=e,na=null,s=!0):s=!1}s||mn(e)}if(o=e.memoizedState,o!==null&&(o=o.dehydrated,o!==null))return yo(o)?e.lanes=32:e.lanes=536870912,null;Se(e)}return o=t.children,t=t.fallback,l?(Ge(),l=e.mode,o=mi({mode:"hidden",children:o},l),t=on(t,l,n,null),o.return=e,t.return=e,o.sibling=t,e.child=o,l=e.child,l.memoizedState=ru(n),l.childLanes=fu(a,u,n),e.memoizedState=cu,t):(ke(e),lo(e,o))}if(s=a.memoizedState,s!==null&&(o=s.dehydrated,o!==null)){if(i)e.flags&256?(ke(e),e.flags&=-257,e=du(a,e,n)):e.memoizedState!==null?(Ge(),e.child=a.child,e.flags|=128,e=null):(Ge(),l=t.fallback,o=e.mode,t=mi({mode:"visible",children:t.children},o),l=on(l,o,n,null),l.flags|=2,t.return=e,l.return=e,t.sibling=l,e.child=t,et(e,a.child,null,n),t=e.child,t.memoizedState=ru(n),t.childLanes=fu(a,u,n),e.memoizedState=cu,e=l);else if(ke(e),yo(o)){if(u=o.nextSibling&&o.nextSibling.dataset,u)var m=u.dgst;u=m,t=Error(b(419)),t.stack="",t.digest=u,Zt({value:t,source:null,stack:null}),e=du(a,e,n)}else if(ga||sl(a,e,n,!1),u=(n&a.childLanes)!==0,ga||u){if(u=w,u!==null&&(t=n&-n,t=t&42?1:xo(t),t=t&(u.suspendedLanes|n)?0:t,t!==0&&t!==s.retryLane))throw s.retryLane=t,ct(a,t),Ka(u,a,t),Zf;o.data==="$?"||ro(),e=du(a,e,n)}else o.data==="$?"?(e.flags|=192,e.child=a.child,e=null):(a=s.treeContext,na=Ia(o.nextSibling),Ea=e,K=!0,cn=null,te=!1,a!==null&&(Za[Va++]=ve,Za[Va++]=ge,Za[Va++]=sn,ve=a.id,ge=a.overflow,sn=e),e=lo(e,t.children),e.flags|=4096);return e}return l?(Ge(),l=t.fallback,o=e.mode,s=a.child,m=s.sibling,t=be(s,{mode:"hidden",children:t.children}),t.subtreeFlags=s.subtreeFlags&65011712,m!==null?l=be(m,l):(l=on(l,o,n,null),l.flags|=2),l.return=e,t.return=e,t.sibling=l,e.child=t,t=l,l=e.child,o=a.child.memoizedState,o===null?o=ru(n):(s=o.cachePool,s!==null?(m=fa._currentValue,s=s.parent!==m?{parent:m,pool:m}:s):s=Ir(),o={baseLanes:o.baseLanes|n,cachePool:s}),l.memoizedState=o,l.childLanes=fu(a,u,n),e.memoizedState=cu,t):(ke(e),n=a.child,a=n.sibling,n=be(n,{mode:"visible",children:t.children}),n.return=e,n.sibling=null,a!==null&&(u=e.deletions,u===null?(e.deletions=[a],e.flags|=16):u.push(a)),e.child=n,e.memoizedState=null,n)}function lo(a,e){return e=mi({mode:"visible",children:e},a.mode),e.return=a,a.child=e}function mi(a,e){return a=Ba(22,a,null,e),a.lanes=0,a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},a}function du(a,e,n){return et(e,a.child,null,n),a=lo(e,e.pendingProps.children),a.flags|=2,e.memoizedState=null,a}function Oc(a,e,n){a.lanes|=e;var t=a.alternate;t!==null&&(t.lanes|=e),Zu(a.return,e,n)}function mu(a,e,n,t,l){var i=a.memoizedState;i===null?a.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:t,tail:n,tailMode:l}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=t,i.tail=n,i.tailMode=l)}function Ff(a,e,n){var t=e.pendingProps,l=t.revealOrder,i=t.tail;if(ba(a,e,t.children,n),t=da.current,t&2)t=t&1|2,e.flags|=128;else{if(a!==null&&a.flags&128)a:for(a=e.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&Oc(a,n,e);else if(a.tag===19)Oc(a,n,e);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break a;for(;a.sibling===null;){if(a.return===null||a.return===e)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}t&=1}switch(aa(da,t),l){case"forwards":for(n=e.child,l=null;n!==null;)a=n.alternate,a!==null&&ri(a)===null&&(l=n),n=n.sibling;n=l,n===null?(l=e.child,e.child=null):(l=n.sibling,n.sibling=null),mu(e,!1,l,n,i);break;case"backwards":for(n=null,l=e.child,e.child=null;l!==null;){if(a=l.alternate,a!==null&&ri(a)===null){e.child=l;break}a=l.sibling,l.sibling=n,n=l,l=a}mu(e,!0,n,null,i);break;case"together":mu(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function je(a,e,n){if(a!==null&&(e.dependencies=a.dependencies),$e|=e.lanes,!(n&e.childLanes))if(a!==null){if(sl(a,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(a!==null&&e.child!==a.child)throw Error(b(153));if(e.child!==null){for(a=e.child,n=be(a,a.pendingProps),e.child=n,n.return=e;a.sibling!==null;)a=a.sibling,n=n.sibling=be(a,a.pendingProps),n.return=e;n.sibling=null}return e.child}function os(a,e){return a.lanes&e?!0:(a=a.dependencies,!!(a!==null&&ii(a)))}function Qh(a,e,n){switch(e.tag){case 3:$l(e,e.stateNode.containerInfo),Re(e,fa,a.memoizedState.cache),ol();break;case 27:case 5:Ru(e);break;case 4:$l(e,e.stateNode.containerInfo);break;case 10:Re(e,e.type,e.memoizedProps.value);break;case 13:var t=e.memoizedState;if(t!==null)return t.dehydrated!==null?(ke(e),e.flags|=128,null):n&e.child.childLanes?wf(a,e,n):(ke(e),a=je(a,e,n),a!==null?a.sibling:null);ke(e);break;case 19:var l=(a.flags&128)!==0;if(t=(n&e.childLanes)!==0,t||(sl(a,e,n,!1),t=(n&e.childLanes)!==0),l){if(t)return Ff(a,e,n);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),aa(da,da.current),t)break;return null;case 22:case 23:return e.lanes=0,Jf(a,e,n);case 24:Re(e,fa,a.memoizedState.cache)}return je(a,e,n)}function Wf(a,e,n){if(a!==null)if(a.memoizedProps!==e.pendingProps)ga=!0;else{if(!os(a,n)&&!(e.flags&128))return ga=!1,Qh(a,e,n);ga=!!(a.flags&131072)}else ga=!1,K&&e.flags&1048576&&$r(e,li,e.index);switch(e.lanes=0,e.tag){case 16:a:{a=e.pendingProps;var t=e.elementType,l=t._init;if(t=l(t._payload),e.type=t,typeof t=="function")Lo(t)?(a=vn(t,a),e.tag=1,e=bc(null,e,t,a,n)):(e.tag=0,e=to(null,e,t,a,n));else{if(t!=null){if(l=t.$$typeof,l===Do){e.tag=11,e=vc(null,e,t,a,n);break a}else if(l===Co){e.tag=14,e=gc(null,e,t,a,n);break a}}throw e=xu(t)||t,Error(b(306,e,""))}}return e;case 0:return to(a,e,e.type,e.pendingProps,n);case 1:return t=e.type,l=vn(t,e.pendingProps),bc(a,e,t,l,n);case 3:a:{if($l(e,e.stateNode.containerInfo),a===null)throw Error(b(387));t=e.pendingProps;var i=e.memoizedState;l=i.element,Fu(a,e),kt(e,t,null,n);var u=e.memoizedState;if(t=u.cache,Re(e,fa,t),t!==i.cache&&Vu(e,[fa],n,!0),Rt(),t=u.element,i.isDehydrated)if(i={element:t,isDehydrated:!1,cache:u.cache},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){e=Tc(a,e,t,n);break a}else if(t!==l){l=wa(Error(b(424)),e),Zt(l),e=Tc(a,e,t,n);break a}else{switch(a=e.stateNode.containerInfo,a.nodeType){case 9:a=a.body;break;default:a=a.nodeName==="HTML"?a.ownerDocument.body:a}for(na=Ia(a.firstChild),Ea=e,K=!0,cn=null,te=!0,n=_f(e,null,t,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(ol(),t===l){e=je(a,e,n);break a}ba(a,e,t,n)}e=e.child}return e;case 26:return Zl(a,e),a===null?(n=Hc(e.type,null,e.pendingProps,null))?e.memoizedState=n:K||(n=e.type,a=e.pendingProps,t=bi(Ke.current).createElement(n),t[Aa]=e,t[Ua]=a,Oa(t,n,a),va(t),e.stateNode=t):e.memoizedState=Hc(e.type,a.memoizedProps,e.pendingProps,a.memoizedState),null;case 27:return Ru(e),a===null&&K&&(t=e.stateNode=qd(e.type,e.pendingProps,Ke.current),Ea=e,te=!0,l=na,Ie(e.type)?(So=l,na=Ia(t.firstChild)):na=l),ba(a,e,e.pendingProps.children,n),Zl(a,e),a===null&&(e.flags|=4194304),e.child;case 5:return a===null&&K&&((l=t=na)&&(t=gp(t,e.type,e.pendingProps,te),t!==null?(e.stateNode=t,Ea=e,na=Ia(t.firstChild),te=!1,l=!0):l=!1),l||mn(e)),Ru(e),l=e.type,i=e.pendingProps,u=a!==null?a.memoizedProps:null,t=i.children,vo(l,i)?t=null:u!==null&&vo(l,u)&&(e.flags|=32),e.memoizedState!==null&&(l=Wo(a,e,Gh,null,null,n),$t._currentValue=l),Zl(a,e),ba(a,e,t,n),e.child;case 6:return a===null&&K&&((a=n=na)&&(n=yp(n,e.pendingProps,te),n!==null?(e.stateNode=n,Ea=e,na=null,a=!0):a=!1),a||mn(e)),null;case 13:return wf(a,e,n);case 4:return $l(e,e.stateNode.containerInfo),t=e.pendingProps,a===null?e.child=et(e,null,t,n):ba(a,e,t,n),e.child;case 11:return vc(a,e,e.type,e.pendingProps,n);case 7:return ba(a,e,e.pendingProps,n),e.child;case 8:return ba(a,e,e.pendingProps.children,n),e.child;case 12:return ba(a,e,e.pendingProps.children,n),e.child;case 10:return t=e.pendingProps,Re(e,e.type,t.value),ba(a,e,t.children,n),e.child;case 9:return l=e.type._context,t=e.pendingProps.children,hn(e),l=ja(l),t=t(l),e.flags|=1,ba(a,e,t,n),e.child;case 14:return gc(a,e,e.type,e.pendingProps,n);case 15:return Vf(a,e,e.type,e.pendingProps,n);case 19:return Ff(a,e,n);case 31:return t=e.pendingProps,n=e.mode,t={mode:t.mode,children:t.children},a===null?(n=mi(t,n),n.ref=e.ref,e.child=n,n.return=e,e=n):(n=be(a.child,t),n.ref=e.ref,e.child=n,n.return=e,e=n),e;case 22:return Jf(a,e,n);case 24:return hn(e),t=ja(fa),a===null?(l=Vo(),l===null&&(l=w,i=Zo(),l.pooledCache=i,i.refCount++,i!==null&&(l.pooledCacheLanes|=n),l=i),e.memoizedState={parent:t,cache:l},Jo(e),Re(e,fa,l)):(a.lanes&n&&(Fu(a,e),kt(e,null,null,n),Rt()),l=a.memoizedState,i=e.memoizedState,l.parent!==t?(l={parent:t,cache:t},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Re(e,fa,t)):(t=i.cache,Re(e,fa,t),t!==l.cache&&Vu(e,[fa],n,!0))),ba(a,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(b(156,e.tag))}function de(a){a.flags|=4}function Ac(a,e){if(e.type!=="stylesheet"||e.state.loading&4)a.flags&=-16777217;else if(a.flags|=16777216,!Hd(e)){if(e=Wa.current,e!==null&&((Y&4194048)===Y?oe!==null:(Y&62914560)!==Y&&!(Y&536870912)||e!==oe))throw xt=wu,af;a.flags|=8192}}function Dl(a,e){e!==null&&(a.flags|=4),a.flags&16384&&(e=a.tag!==22?Tr():536870912,a.lanes|=e,nt|=e)}function yt(a,e){if(!K)switch(a.tailMode){case"hidden":e=a.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?a.tail=null:n.sibling=null;break;case"collapsed":n=a.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e||a.tail===null?a.tail=null:a.tail.sibling=null:t.sibling=null}}function ea(a){var e=a.alternate!==null&&a.alternate.child===a.child,n=0,t=0;if(e)for(var l=a.child;l!==null;)n|=l.lanes|l.childLanes,t|=l.subtreeFlags&65011712,t|=l.flags&65011712,l.return=a,l=l.sibling;else for(l=a.child;l!==null;)n|=l.lanes|l.childLanes,t|=l.subtreeFlags,t|=l.flags,l.return=a,l=l.sibling;return a.subtreeFlags|=t,a.childLanes=n,e}function Xh(a,e,n){var t=e.pendingProps;switch(Xo(e),e.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ea(e),null;case 1:return ea(e),null;case 3:return n=e.stateNode,t=null,a!==null&&(t=a.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),Te(fa),Fn(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(a===null||a.child===null)&&(vt(e)?de(e):a===null||a.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Is())),ea(e),null;case 26:return n=e.memoizedState,a===null?(de(e),n!==null?(ea(e),Ac(e,n)):(ea(e),e.flags&=-16777217)):n?n!==a.memoizedState?(de(e),ea(e),Ac(e,n)):(ea(e),e.flags&=-16777217):(a.memoizedProps!==t&&de(e),ea(e),e.flags&=-16777217),null;case 27:Pl(e),n=Ke.current;var l=e.type;if(a!==null&&e.stateNode!=null)a.memoizedProps!==t&&de(e);else{if(!t){if(e.stateNode===null)throw Error(b(166));return ea(e),null}a=ie.current,vt(e)?$s(e):(a=qd(l,t,n),e.stateNode=a,de(e))}return ea(e),null;case 5:if(Pl(e),n=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==t&&de(e);else{if(!t){if(e.stateNode===null)throw Error(b(166));return ea(e),null}if(a=ie.current,vt(e))$s(e);else{switch(l=bi(Ke.current),a){case 1:a=l.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:a=l.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":a=l.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":a=l.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":a=l.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof t.is=="string"?l.createElement("select",{is:t.is}):l.createElement("select"),t.multiple?a.multiple=!0:t.size&&(a.size=t.size);break;default:a=typeof t.is=="string"?l.createElement(n,{is:t.is}):l.createElement(n)}}a[Aa]=e,a[Ua]=t;a:for(l=e.child;l!==null;){if(l.tag===5||l.tag===6)a.appendChild(l.stateNode);else if(l.tag!==4&&l.tag!==27&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===e)break a;for(;l.sibling===null;){if(l.return===null||l.return===e)break a;l=l.return}l.sibling.return=l.return,l=l.sibling}e.stateNode=a;a:switch(Oa(a,n,t),n){case"button":case"input":case"select":case"textarea":a=!!t.autoFocus;break a;case"img":a=!0;break a;default:a=!1}a&&de(e)}}return ea(e),e.flags&=-16777217,null;case 6:if(a&&e.stateNode!=null)a.memoizedProps!==t&&de(e);else{if(typeof t!="string"&&e.stateNode===null)throw Error(b(166));if(a=Ke.current,vt(e)){if(a=e.stateNode,n=e.memoizedProps,t=null,l=Ea,l!==null)switch(l.tag){case 27:case 5:t=l.memoizedProps}a[Aa]=e,a=!!(a.nodeValue===n||t!==null&&t.suppressHydrationWarning===!0||Rd(a.nodeValue,n)),a||mn(e)}else a=bi(a).createTextNode(t),a[Aa]=e,e.stateNode=a}return ea(e),null;case 13:if(t=e.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(l=vt(e),t!==null&&t.dehydrated!==null){if(a===null){if(!l)throw Error(b(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(b(317));l[Aa]=e}else ol(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;ea(e),l=!1}else l=Is(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(Se(e),e):(Se(e),null)}if(Se(e),e.flags&128)return e.lanes=n,e;if(n=t!==null,a=a!==null&&a.memoizedState!==null,n){t=e.child,l=null,t.alternate!==null&&t.alternate.memoizedState!==null&&t.alternate.memoizedState.cachePool!==null&&(l=t.alternate.memoizedState.cachePool.pool);var i=null;t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),i!==l&&(t.flags|=2048)}return n!==a&&n&&(e.child.flags|=8192),Dl(e,e.updateQueue),ea(e),null;case 4:return Fn(),a===null&&ps(e.stateNode.containerInfo),ea(e),null;case 10:return Te(e.type),ea(e),null;case 19:if(ya(da),l=e.memoizedState,l===null)return ea(e),null;if(t=(e.flags&128)!==0,i=l.rendering,i===null)if(t)yt(l,!1);else{if(ta!==0||a!==null&&a.flags&128)for(a=e.child;a!==null;){if(i=ri(a),i!==null){for(e.flags|=128,yt(l,!1),a=i.updateQueue,e.updateQueue=a,Dl(e,a),e.subtreeFlags=0,a=n,n=e.child;n!==null;)Wr(n,a),n=n.sibling;return aa(da,da.current&1|2),e.child}a=a.sibling}l.tail!==null&&ue()>pi&&(e.flags|=128,t=!0,yt(l,!1),e.lanes=4194304)}else{if(!t)if(a=ri(i),a!==null){if(e.flags|=128,t=!0,a=a.updateQueue,e.updateQueue=a,Dl(e,a),yt(l,!0),l.tail===null&&l.tailMode==="hidden"&&!i.alternate&&!K)return ea(e),null}else 2*ue()-l.renderingStartTime>pi&&n!==536870912&&(e.flags|=128,t=!0,yt(l,!1),e.lanes=4194304);l.isBackwards?(i.sibling=e.child,e.child=i):(a=l.last,a!==null?a.sibling=i:e.child=i,l.last=i)}return l.tail!==null?(e=l.tail,l.rendering=e,l.tail=e.sibling,l.renderingStartTime=ue(),e.sibling=null,a=da.current,aa(da,t?a&1|2:a&1),e):(ea(e),null);case 22:case 23:return Se(e),wo(),t=e.memoizedState!==null,a!==null?a.memoizedState!==null!==t&&(e.flags|=8192):t&&(e.flags|=8192),t?n&536870912&&!(e.flags&128)&&(ea(e),e.subtreeFlags&6&&(e.flags|=8192)):ea(e),n=e.updateQueue,n!==null&&Dl(e,n.retryQueue),n=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(e.flags|=2048),a!==null&&ya(rn),null;case 24:return n=null,a!==null&&(n=a.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Te(fa),ea(e),null;case 25:return null;case 30:return null}throw Error(b(156,e.tag))}function Zh(a,e){switch(Xo(e),e.tag){case 1:return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 3:return Te(fa),Fn(),a=e.flags,a&65536&&!(a&128)?(e.flags=a&-65537|128,e):null;case 26:case 27:case 5:return Pl(e),null;case 13:if(Se(e),a=e.memoizedState,a!==null&&a.dehydrated!==null){if(e.alternate===null)throw Error(b(340));ol()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 19:return ya(da),null;case 4:return Fn(),null;case 10:return Te(e.type),null;case 22:case 23:return Se(e),wo(),a!==null&&ya(rn),a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 24:return Te(fa),null;case 25:return null;default:return null}}function $f(a,e){switch(Xo(e),e.tag){case 3:Te(fa),Fn();break;case 26:case 27:case 5:Pl(e);break;case 4:Fn();break;case 13:Se(e);break;case 19:ya(da);break;case 10:Te(e.type);break;case 22:case 23:Se(e),wo(),a!==null&&ya(rn);break;case 24:Te(fa)}}function ml(a,e){try{var n=e.updateQueue,t=n!==null?n.lastEffect:null;if(t!==null){var l=t.next;n=l;do{if((n.tag&a)===a){t=void 0;var i=n.create,u=n.inst;t=i(),u.destroy=t}n=n.next}while(n!==l)}}catch(o){J(e,e.return,o)}}function We(a,e,n){try{var t=e.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var i=l.next;t=i;do{if((t.tag&a)===a){var u=t.inst,o=u.destroy;if(o!==void 0){u.destroy=void 0,l=e;var s=n,m=o;try{m()}catch(g){J(l,s,g)}}}t=t.next}while(t!==i)}}catch(g){J(e,e.return,g)}}function Pf(a){var e=a.updateQueue;if(e!==null){var n=a.stateNode;try{tf(e,n)}catch(t){J(a,a.return,t)}}}function If(a,e,n){n.props=vn(a.type,a.memoizedProps),n.state=a.memoizedState;try{n.componentWillUnmount()}catch(t){J(a,e,t)}}function qt(a,e){try{var n=a.ref;if(n!==null){switch(a.tag){case 26:case 27:case 5:var t=a.stateNode;break;case 30:t=a.stateNode;break;default:t=a.stateNode}typeof n=="function"?a.refCleanup=n(t):n.current=t}}catch(l){J(a,e,l)}}function le(a,e){var n=a.ref,t=a.refCleanup;if(n!==null)if(typeof t=="function")try{t()}catch(l){J(a,e,l)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(l){J(a,e,l)}else n.current=null}function ad(a){var e=a.type,n=a.memoizedProps,t=a.stateNode;try{a:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&t.focus();break a;case"img":n.src?t.src=n.src:n.srcSet&&(t.srcset=n.srcSet)}}catch(l){J(a,a.return,l)}}function hu(a,e,n){try{var t=a.stateNode;dp(t,a.type,n,e),t[Ua]=e}catch(l){J(a,a.return,l)}}function ed(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&Ie(a.type)||a.tag===4}function pu(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||ed(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&Ie(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function io(a,e,n){var t=a.tag;if(t===5||t===6)a=a.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(a),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Qi));else if(t!==4&&(t===27&&Ie(a.type)&&(n=a.stateNode,e=null),a=a.child,a!==null))for(io(a,e,n),a=a.sibling;a!==null;)io(a,e,n),a=a.sibling}function hi(a,e,n){var t=a.tag;if(t===5||t===6)a=a.stateNode,e?n.insertBefore(a,e):n.appendChild(a);else if(t!==4&&(t===27&&Ie(a.type)&&(n=a.stateNode),a=a.child,a!==null))for(hi(a,e,n),a=a.sibling;a!==null;)hi(a,e,n),a=a.sibling}function nd(a){var e=a.stateNode,n=a.memoizedProps;try{for(var t=a.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Oa(e,t,n),e[Aa]=a,e[Ua]=n}catch(i){J(a,a.return,i)}}var he=!1,oa=!1,vu=!1,jc=typeof WeakSet=="function"?WeakSet:Set,pa=null;function Vh(a,e){if(a=a.containerInfo,ho=ji,a=Lr(a),Ho(a)){if("selectionStart"in a)var n={start:a.selectionStart,end:a.selectionEnd};else a:{n=(n=a.ownerDocument)&&n.defaultView||window;var t=n.getSelection&&n.getSelection();if(t&&t.rangeCount!==0){n=t.anchorNode;var l=t.anchorOffset,i=t.focusNode;t=t.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break a}var u=0,o=-1,s=-1,m=0,g=0,y=a,h=null;e:for(;;){for(var v;y!==n||l!==0&&y.nodeType!==3||(o=u+l),y!==i||t!==0&&y.nodeType!==3||(s=u+t),y.nodeType===3&&(u+=y.nodeValue.length),(v=y.firstChild)!==null;)h=y,y=v;for(;;){if(y===a)break e;if(h===n&&++m===l&&(o=u),h===i&&++g===t&&(s=u),(v=y.nextSibling)!==null)break;y=h,h=y.parentNode}y=v}n=o===-1||s===-1?null:{start:o,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(po={focusedElem:a,selectionRange:n},ji=!1,pa=e;pa!==null;)if(e=pa,a=e.child,(e.subtreeFlags&1024)!==0&&a!==null)a.return=e,pa=a;else for(;pa!==null;){switch(e=pa,i=e.alternate,a=e.flags,e.tag){case 0:break;case 11:case 15:break;case 1:if(a&1024&&i!==null){a=void 0,n=e,l=i.memoizedProps,i=i.memoizedState,t=n.stateNode;try{var M=vn(n.type,l,n.elementType===n.type);a=t.getSnapshotBeforeUpdate(M,i),t.__reactInternalSnapshotBeforeUpdate=a}catch(z){J(n,n.return,z)}}break;case 3:if(a&1024){if(a=e.stateNode.containerInfo,n=a.nodeType,n===9)go(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":go(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(a&1024)throw Error(b(163))}if(a=e.sibling,a!==null){a.return=e.return,pa=a;break}pa=e.return}}function td(a,e,n){var t=n.flags;switch(n.tag){case 0:case 11:case 15:Ce(a,n),t&4&&ml(5,n);break;case 1:if(Ce(a,n),t&4)if(a=n.stateNode,e===null)try{a.componentDidMount()}catch(u){J(n,n.return,u)}else{var l=vn(n.type,e.memoizedProps);e=e.memoizedState;try{a.componentDidUpdate(l,e,a.__reactInternalSnapshotBeforeUpdate)}catch(u){J(n,n.return,u)}}t&64&&Pf(n),t&512&&qt(n,n.return);break;case 3:if(Ce(a,n),t&64&&(a=n.updateQueue,a!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{tf(a,e)}catch(u){J(n,n.return,u)}}break;case 27:e===null&&t&4&&nd(n);case 26:case 5:Ce(a,n),e===null&&t&4&&ad(n),t&512&&qt(n,n.return);break;case 12:Ce(a,n);break;case 13:Ce(a,n),t&4&&ud(a,n),t&64&&(a=n.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(n=ep.bind(null,n),Sp(a,n))));break;case 22:if(t=n.memoizedState!==null||he,!t){e=e!==null&&e.memoizedState!==null||oa,l=he;var i=oa;he=t,(oa=e)&&!i?Ne(a,n,(n.subtreeFlags&8772)!==0):Ce(a,n),he=l,oa=i}break;case 30:break;default:Ce(a,n)}}function ld(a){var e=a.alternate;e!==null&&(a.alternate=null,ld(e)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(e=a.stateNode,e!==null&&Ro(e)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var P=null,Na=!1;function me(a,e,n){for(n=n.child;n!==null;)id(a,e,n),n=n.sibling}function id(a,e,n){if(_a&&typeof _a.onCommitFiberUnmount=="function")try{_a.onCommitFiberUnmount(nl,n)}catch{}switch(n.tag){case 26:oa||le(n,e),me(a,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:oa||le(n,e);var t=P,l=Na;Ie(n.type)&&(P=n.stateNode,Na=!1),me(a,e,n),Yt(n.stateNode),P=t,Na=l;break;case 5:oa||le(n,e);case 6:if(t=P,l=Na,P=null,me(a,e,n),P=t,Na=l,P!==null)if(Na)try{(P.nodeType===9?P.body:P.nodeName==="HTML"?P.ownerDocument.body:P).removeChild(n.stateNode)}catch(i){J(n,e,i)}else try{P.removeChild(n.stateNode)}catch(i){J(n,e,i)}break;case 18:P!==null&&(Na?(a=P,qc(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.stateNode),al(a)):qc(P,n.stateNode));break;case 4:t=P,l=Na,P=n.stateNode.containerInfo,Na=!0,me(a,e,n),P=t,Na=l;break;case 0:case 11:case 14:case 15:oa||We(2,n,e),oa||We(4,n,e),me(a,e,n);break;case 1:oa||(le(n,e),t=n.stateNode,typeof t.componentWillUnmount=="function"&&If(n,e,t)),me(a,e,n);break;case 21:me(a,e,n);break;case 22:oa=(t=oa)||n.memoizedState!==null,me(a,e,n),oa=t;break;default:me(a,e,n)}}function ud(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{al(a)}catch(n){J(e,e.return,n)}}function Jh(a){switch(a.tag){case 13:case 19:var e=a.stateNode;return e===null&&(e=a.stateNode=new jc),e;case 22:return a=a.stateNode,e=a._retryCache,e===null&&(e=a._retryCache=new jc),e;default:throw Error(b(435,a.tag))}}function gu(a,e){var n=Jh(a);e.forEach(function(t){var l=np.bind(null,a,t);n.has(t)||(n.add(t),t.then(l,l))})}function ka(a,e){var n=e.deletions;if(n!==null)for(var t=0;t<n.length;t++){var l=n[t],i=a,u=e,o=u;a:for(;o!==null;){switch(o.tag){case 27:if(Ie(o.type)){P=o.stateNode,Na=!1;break a}break;case 5:P=o.stateNode,Na=!1;break a;case 3:case 4:P=o.stateNode.containerInfo,Na=!0;break a}o=o.return}if(P===null)throw Error(b(160));id(i,u,l),P=null,Na=!1,i=l.alternate,i!==null&&(i.return=null),l.return=null}if(e.subtreeFlags&13878)for(e=e.child;e!==null;)od(e,a),e=e.sibling}var Pa=null;function od(a,e){var n=a.alternate,t=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:ka(e,a),Ga(a),t&4&&(We(3,a,a.return),ml(3,a),We(5,a,a.return));break;case 1:ka(e,a),Ga(a),t&512&&(oa||n===null||le(n,n.return)),t&64&&he&&(a=a.updateQueue,a!==null&&(t=a.callbacks,t!==null&&(n=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:var l=Pa;if(ka(e,a),Ga(a),t&512&&(oa||n===null||le(n,n.return)),t&4){var i=n!==null?n.memoizedState:null;if(t=a.memoizedState,n===null)if(t===null)if(a.stateNode===null){a:{t=a.type,n=a.memoizedProps,l=l.ownerDocument||l;e:switch(t){case"title":i=l.getElementsByTagName("title")[0],(!i||i[il]||i[Aa]||i.namespaceURI==="http://www.w3.org/2000/svg"||i.hasAttribute("itemprop"))&&(i=l.createElement(t),l.head.insertBefore(i,l.querySelector("head > title"))),Oa(i,t,n),i[Aa]=a,va(i),t=i;break a;case"link":var u=Kc("link","href",l).get(t+(n.href||""));if(u){for(var o=0;o<u.length;o++)if(i=u[o],i.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&i.getAttribute("rel")===(n.rel==null?null:n.rel)&&i.getAttribute("title")===(n.title==null?null:n.title)&&i.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){u.splice(o,1);break e}}i=l.createElement(t),Oa(i,t,n),l.head.appendChild(i);break;case"meta":if(u=Kc("meta","content",l).get(t+(n.content||""))){for(o=0;o<u.length;o++)if(i=u[o],i.getAttribute("content")===(n.content==null?null:""+n.content)&&i.getAttribute("name")===(n.name==null?null:n.name)&&i.getAttribute("property")===(n.property==null?null:n.property)&&i.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&i.getAttribute("charset")===(n.charSet==null?null:n.charSet)){u.splice(o,1);break e}}i=l.createElement(t),Oa(i,t,n),l.head.appendChild(i);break;default:throw Error(b(468,t))}i[Aa]=a,va(i),t=i}a.stateNode=t}else Lc(l,a.type,a.stateNode);else a.stateNode=Yc(l,t,a.memoizedProps);else i!==t?(i===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):i.count--,t===null?Lc(l,a.type,a.stateNode):Yc(l,t,a.memoizedProps)):t===null&&a.stateNode!==null&&hu(a,a.memoizedProps,n.memoizedProps)}break;case 27:ka(e,a),Ga(a),t&512&&(oa||n===null||le(n,n.return)),n!==null&&t&4&&hu(a,a.memoizedProps,n.memoizedProps);break;case 5:if(ka(e,a),Ga(a),t&512&&(oa||n===null||le(n,n.return)),a.flags&32){l=a.stateNode;try{$n(l,"")}catch(v){J(a,a.return,v)}}t&4&&a.stateNode!=null&&(l=a.memoizedProps,hu(a,l,n!==null?n.memoizedProps:l)),t&1024&&(vu=!0);break;case 6:if(ka(e,a),Ga(a),t&4){if(a.stateNode===null)throw Error(b(162));t=a.memoizedProps,n=a.stateNode;try{n.nodeValue=t}catch(v){J(a,a.return,v)}}break;case 3:if(wl=null,l=Pa,Pa=Ti(e.containerInfo),ka(e,a),Pa=l,Ga(a),t&4&&n!==null&&n.memoizedState.isDehydrated)try{al(e.containerInfo)}catch(v){J(a,a.return,v)}vu&&(vu=!1,sd(a));break;case 4:t=Pa,Pa=Ti(a.stateNode.containerInfo),ka(e,a),Ga(a),Pa=t;break;case 12:ka(e,a),Ga(a);break;case 13:ka(e,a),Ga(a),a.child.flags&8192&&a.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(ds=ue()),t&4&&(t=a.updateQueue,t!==null&&(a.updateQueue=null,gu(a,t)));break;case 22:l=a.memoizedState!==null;var s=n!==null&&n.memoizedState!==null,m=he,g=oa;if(he=m||l,oa=g||s,ka(e,a),oa=g,he=m,Ga(a),t&8192)a:for(e=a.stateNode,e._visibility=l?e._visibility&-2:e._visibility|1,l&&(n===null||s||he||oa||ln(a)),n=null,e=a;;){if(e.tag===5||e.tag===26){if(n===null){s=n=e;try{if(i=s.stateNode,l)u=i.style,typeof u.setProperty=="function"?u.setProperty("display","none","important"):u.display="none";else{o=s.stateNode;var y=s.memoizedProps.style,h=y!=null&&y.hasOwnProperty("display")?y.display:null;o.style.display=h==null||typeof h=="boolean"?"":(""+h).trim()}}catch(v){J(s,s.return,v)}}}else if(e.tag===6){if(n===null){s=e;try{s.stateNode.nodeValue=l?"":s.memoizedProps}catch(v){J(s,s.return,v)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===a)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break a;for(;e.sibling===null;){if(e.return===null||e.return===a)break a;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}t&4&&(t=a.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,gu(a,n))));break;case 19:ka(e,a),Ga(a),t&4&&(t=a.updateQueue,t!==null&&(a.updateQueue=null,gu(a,t)));break;case 30:break;case 21:break;default:ka(e,a),Ga(a)}}function Ga(a){var e=a.flags;if(e&2){try{for(var n,t=a.return;t!==null;){if(ed(t)){n=t;break}t=t.return}if(n==null)throw Error(b(160));switch(n.tag){case 27:var l=n.stateNode,i=pu(a);hi(a,i,l);break;case 5:var u=n.stateNode;n.flags&32&&($n(u,""),n.flags&=-33);var o=pu(a);hi(a,o,u);break;case 3:case 4:var s=n.stateNode.containerInfo,m=pu(a);io(a,m,s);break;default:throw Error(b(161))}}catch(g){J(a,a.return,g)}a.flags&=-3}e&4096&&(a.flags&=-4097)}function sd(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var e=a;sd(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),a=a.sibling}}function Ce(a,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)td(a,e.alternate,e),e=e.sibling}function ln(a){for(a=a.child;a!==null;){var e=a;switch(e.tag){case 0:case 11:case 14:case 15:We(4,e,e.return),ln(e);break;case 1:le(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&If(e,e.return,n),ln(e);break;case 27:Yt(e.stateNode);case 26:case 5:le(e,e.return),ln(e);break;case 22:e.memoizedState===null&&ln(e);break;case 30:ln(e);break;default:ln(e)}a=a.sibling}}function Ne(a,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var t=e.alternate,l=a,i=e,u=i.flags;switch(i.tag){case 0:case 11:case 15:Ne(l,i,n),ml(4,i);break;case 1:if(Ne(l,i,n),t=i,l=t.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(m){J(t,t.return,m)}if(t=i,l=t.updateQueue,l!==null){var o=t.stateNode;try{var s=l.shared.hiddenCallbacks;if(s!==null)for(l.shared.hiddenCallbacks=null,l=0;l<s.length;l++)nf(s[l],o)}catch(m){J(t,t.return,m)}}n&&u&64&&Pf(i),qt(i,i.return);break;case 27:nd(i);case 26:case 5:Ne(l,i,n),n&&t===null&&u&4&&ad(i),qt(i,i.return);break;case 12:Ne(l,i,n);break;case 13:Ne(l,i,n),n&&u&4&&ud(l,i);break;case 22:i.memoizedState===null&&Ne(l,i,n),qt(i,i.return);break;case 30:break;default:Ne(l,i,n)}e=e.sibling}}function ss(a,e){var n=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==n&&(a!=null&&a.refCount++,n!=null&&cl(n))}function cs(a,e){a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&cl(a))}function ne(a,e,n,t){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)cd(a,e,n,t),e=e.sibling}function cd(a,e,n,t){var l=e.flags;switch(e.tag){case 0:case 11:case 15:ne(a,e,n,t),l&2048&&ml(9,e);break;case 1:ne(a,e,n,t);break;case 3:ne(a,e,n,t),l&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&cl(a)));break;case 12:if(l&2048){ne(a,e,n,t),a=e.stateNode;try{var i=e.memoizedProps,u=i.id,o=i.onPostCommit;typeof o=="function"&&o(u,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(s){J(e,e.return,s)}}else ne(a,e,n,t);break;case 13:ne(a,e,n,t);break;case 23:break;case 22:i=e.stateNode,u=e.alternate,e.memoizedState!==null?i._visibility&2?ne(a,e,n,t):Bt(a,e):i._visibility&2?ne(a,e,n,t):(i._visibility|=2,zn(a,e,n,t,(e.subtreeFlags&10256)!==0)),l&2048&&ss(u,e);break;case 24:ne(a,e,n,t),l&2048&&cs(e.alternate,e);break;default:ne(a,e,n,t)}}function zn(a,e,n,t,l){for(l=l&&(e.subtreeFlags&10256)!==0,e=e.child;e!==null;){var i=a,u=e,o=n,s=t,m=u.flags;switch(u.tag){case 0:case 11:case 15:zn(i,u,o,s,l),ml(8,u);break;case 23:break;case 22:var g=u.stateNode;u.memoizedState!==null?g._visibility&2?zn(i,u,o,s,l):Bt(i,u):(g._visibility|=2,zn(i,u,o,s,l)),l&&m&2048&&ss(u.alternate,u);break;case 24:zn(i,u,o,s,l),l&&m&2048&&cs(u.alternate,u);break;default:zn(i,u,o,s,l)}e=e.sibling}}function Bt(a,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=a,t=e,l=t.flags;switch(t.tag){case 22:Bt(n,t),l&2048&&ss(t.alternate,t);break;case 24:Bt(n,t),l&2048&&cs(t.alternate,t);break;default:Bt(n,t)}e=e.sibling}}var jt=8192;function On(a){if(a.subtreeFlags&jt)for(a=a.child;a!==null;)rd(a),a=a.sibling}function rd(a){switch(a.tag){case 26:On(a),a.flags&jt&&a.memoizedState!==null&&Up(Pa,a.memoizedState,a.memoizedProps);break;case 5:On(a);break;case 3:case 4:var e=Pa;Pa=Ti(a.stateNode.containerInfo),On(a),Pa=e;break;case 22:a.memoizedState===null&&(e=a.alternate,e!==null&&e.memoizedState!==null?(e=jt,jt=16777216,On(a),jt=e):On(a));break;default:On(a)}}function fd(a){var e=a.alternate;if(e!==null&&(a=e.child,a!==null)){e.child=null;do e=a.sibling,a.sibling=null,a=e;while(a!==null)}}function St(a){var e=a.deletions;if(a.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var t=e[n];pa=t,md(t,a)}fd(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)dd(a),a=a.sibling}function dd(a){switch(a.tag){case 0:case 11:case 15:St(a),a.flags&2048&&We(9,a,a.return);break;case 3:St(a);break;case 12:St(a);break;case 22:var e=a.stateNode;a.memoizedState!==null&&e._visibility&2&&(a.return===null||a.return.tag!==13)?(e._visibility&=-3,Vl(a)):St(a);break;default:St(a)}}function Vl(a){var e=a.deletions;if(a.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var t=e[n];pa=t,md(t,a)}fd(a)}for(a=a.child;a!==null;){switch(e=a,e.tag){case 0:case 11:case 15:We(8,e,e.return),Vl(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Vl(e));break;default:Vl(e)}a=a.sibling}}function md(a,e){for(;pa!==null;){var n=pa;switch(n.tag){case 0:case 11:case 15:We(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var t=n.memoizedState.cachePool.pool;t!=null&&t.refCount++}break;case 24:cl(n.memoizedState.cache)}if(t=n.child,t!==null)t.return=n,pa=t;else a:for(n=a;pa!==null;){t=pa;var l=t.sibling,i=t.return;if(ld(t),t===n){pa=null;break a}if(l!==null){l.return=i,pa=l;break a}pa=i}}}var wh={getCacheForType:function(a){var e=ja(fa),n=e.data.get(a);return n===void 0&&(n=a(),e.data.set(a,n)),n}},Fh=typeof WeakMap=="function"?WeakMap:Map,X=0,w=null,H=null,Y=0,Q=0,qa=null,He=!1,rt=!1,rs=!1,Ee=0,ta=0,$e=0,fn=0,fs=0,Fa=0,nt=0,_t=null,xa=null,uo=!1,ds=0,pi=1/0,vi=null,Xe=null,Ta=0,Ze=null,tt=null,wn=0,oo=0,so=null,hd=null,Ht=0,co=null;function Ya(){if(X&2&&Y!==0)return Y&-Y;if(x.T!==null){var a=Pn;return a!==0?a:hs()}return jr()}function pd(){Fa===0&&(Fa=!(Y&536870912)||K?br():536870912);var a=Wa.current;return a!==null&&(a.flags|=32),Fa}function Ka(a,e,n){(a===w&&(Q===2||Q===9)||a.cancelPendingCommit!==null)&&(lt(a,0),Ye(a,Y,Fa,!1)),ll(a,n),(!(X&2)||a!==w)&&(a===w&&(!(X&2)&&(fn|=n),ta===4&&Ye(a,Y,Fa,!1)),ce(a))}function vd(a,e,n){if(X&6)throw Error(b(327));var t=!n&&(e&124)===0&&(e&a.expiredLanes)===0||tl(a,e),l=t?Ph(a,e):yu(a,e,!0),i=t;do{if(l===0){rt&&!t&&Ye(a,e,0,!1);break}else{if(n=a.current.alternate,i&&!Wh(n)){l=yu(a,e,!1),i=!1;continue}if(l===2){if(i=e,a.errorRecoveryDisabledLanes&i)var u=0;else u=a.pendingLanes&-536870913,u=u!==0?u:u&536870912?536870912:0;if(u!==0){e=u;a:{var o=a;l=_t;var s=o.current.memoizedState.isDehydrated;if(s&&(lt(o,u).flags|=256),u=yu(o,u,!1),u!==2){if(rs&&!s){o.errorRecoveryDisabledLanes|=i,fn|=i,l=4;break a}i=xa,xa=l,i!==null&&(xa===null?xa=i:xa.push.apply(xa,i))}l=u}if(i=!1,l!==2)continue}}if(l===1){lt(a,0),Ye(a,e,0,!0);break}a:{switch(t=a,i=l,i){case 0:case 1:throw Error(b(345));case 4:if((e&4194048)!==e)break;case 6:Ye(t,e,Fa,!He);break a;case 2:xa=null;break;case 3:case 5:break;default:throw Error(b(329))}if((e&62914560)===e&&(l=ds+300-ue(),10<l)){if(Ye(t,e,Fa,!He),Ni(t,0,!0)!==0)break a;t.timeoutHandle=Gd(Ec.bind(null,t,n,xa,vi,uo,e,Fa,fn,nt,He,i,2,-0,0),l);break a}Ec(t,n,xa,vi,uo,e,Fa,fn,nt,He,i,0,-0,0)}}break}while(!0);ce(a)}function Ec(a,e,n,t,l,i,u,o,s,m,g,y,h,v){if(a.timeoutHandle=-1,y=e.subtreeFlags,(y&8192||(y&16785408)===16785408)&&(Wt={stylesheets:null,count:0,unsuspend:xp},rd(e),y=Rp(),y!==null)){a.cancelPendingCommit=y(zc.bind(null,a,e,i,n,t,l,u,o,s,g,1,h,v)),Ye(a,i,u,!m);return}zc(a,e,i,n,t,l,u,o,s)}function Wh(a){for(var e=a;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var t=0;t<n.length;t++){var l=n[t],i=l.getSnapshot;l=l.value;try{if(!La(i(),l))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ye(a,e,n,t){e&=~fs,e&=~fn,a.suspendedLanes|=e,a.pingedLanes&=~e,t&&(a.warmLanes|=e),t=a.expirationTimes;for(var l=e;0<l;){var i=31-Ha(l),u=1<<i;t[i]=-1,l&=~u}n!==0&&Or(a,n,e)}function Yi(){return X&6?!0:(hl(0),!1)}function ms(){if(H!==null){if(Q===0)var a=H.return;else a=H,ye=bn=null,Io(a),Jn=null,Jt=0,a=H;for(;a!==null;)$f(a.alternate,a),a=a.return;H=null}}function lt(a,e){var n=a.timeoutHandle;n!==-1&&(a.timeoutHandle=-1,hp(n)),n=a.cancelPendingCommit,n!==null&&(a.cancelPendingCommit=null,n()),ms(),w=a,H=n=be(a.current,null),Y=e,Q=0,qa=null,He=!1,rt=tl(a,e),rs=!1,nt=Fa=fs=fn=$e=ta=0,xa=_t=null,uo=!1,e&8&&(e|=e&32);var t=a.entangledLanes;if(t!==0)for(a=a.entanglements,t&=e;0<t;){var l=31-Ha(t),i=1<<l;e|=a[l],t&=~i}return Ee=e,ki(),n}function gd(a,e){B=null,x.H=ci,e===rl||e===qi?(e=tc(),Q=3):e===af?(e=tc(),Q=4):Q=e===Zf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,qa=e,H===null&&(ta=1,di(a,wa(e,a.current)))}function yd(){var a=x.H;return x.H=ci,a===null?ci:a}function Sd(){var a=x.A;return x.A=wh,a}function ro(){ta=4,He||(Y&4194048)!==Y&&Wa.current!==null||(rt=!0),!($e&134217727)&&!(fn&134217727)||w===null||Ye(w,Y,Fa,!1)}function yu(a,e,n){var t=X;X|=2;var l=yd(),i=Sd();(w!==a||Y!==e)&&(vi=null,lt(a,e)),e=!1;var u=ta;a:do try{if(Q!==0&&H!==null){var o=H,s=qa;switch(Q){case 8:ms(),u=6;break a;case 3:case 2:case 9:case 6:Wa.current===null&&(e=!0);var m=Q;if(Q=0,qa=null,Yn(a,o,s,m),n&&rt){u=0;break a}break;default:m=Q,Q=0,qa=null,Yn(a,o,s,m)}}$h(),u=ta;break}catch(g){gd(a,g)}while(!0);return e&&a.shellSuspendCounter++,ye=bn=null,X=t,x.H=l,x.A=i,H===null&&(w=null,Y=0,ki()),u}function $h(){for(;H!==null;)bd(H)}function Ph(a,e){var n=X;X|=2;var t=yd(),l=Sd();w!==a||Y!==e?(vi=null,pi=ue()+500,lt(a,e)):rt=tl(a,e);a:do try{if(Q!==0&&H!==null){e=H;var i=qa;e:switch(Q){case 1:Q=0,qa=null,Yn(a,e,i,1);break;case 2:case 9:if(nc(i)){Q=0,qa=null,Mc(e);break}e=function(){Q!==2&&Q!==9||w!==a||(Q=7),ce(a)},i.then(e,e);break a;case 3:Q=7;break a;case 4:Q=5;break a;case 7:nc(i)?(Q=0,qa=null,Mc(e)):(Q=0,qa=null,Yn(a,e,i,7));break;case 5:var u=null;switch(H.tag){case 26:u=H.memoizedState;case 5:case 27:var o=H;if(!u||Hd(u)){Q=0,qa=null;var s=o.sibling;if(s!==null)H=s;else{var m=o.return;m!==null?(H=m,Ki(m)):H=null}break e}}Q=0,qa=null,Yn(a,e,i,5);break;case 6:Q=0,qa=null,Yn(a,e,i,6);break;case 8:ms(),ta=6;break a;default:throw Error(b(462))}}Ih();break}catch(g){gd(a,g)}while(!0);return ye=bn=null,x.H=t,x.A=l,X=n,H!==null?0:(w=null,Y=0,ki(),ta)}function Ih(){for(;H!==null&&!Tm();)bd(H)}function bd(a){var e=Wf(a.alternate,a,Ee);a.memoizedProps=a.pendingProps,e===null?Ki(a):H=e}function Mc(a){var e=a,n=e.alternate;switch(e.tag){case 15:case 0:e=Sc(n,e,e.pendingProps,e.type,void 0,Y);break;case 11:e=Sc(n,e,e.pendingProps,e.type.render,e.ref,Y);break;case 5:Io(e);default:$f(n,e),e=H=Wr(e,Ee),e=Wf(n,e,Ee)}a.memoizedProps=a.pendingProps,e===null?Ki(a):H=e}function Yn(a,e,n,t){ye=bn=null,Io(e),Jn=null,Jt=0;var l=e.return;try{if(Lh(a,l,e,n,Y)){ta=1,di(a,wa(n,a.current)),H=null;return}}catch(i){if(l!==null)throw H=l,i;ta=1,di(a,wa(n,a.current)),H=null;return}e.flags&32768?(K||t===1?a=!0:rt||Y&536870912?a=!1:(He=a=!0,(t===2||t===9||t===3||t===6)&&(t=Wa.current,t!==null&&t.tag===13&&(t.flags|=16384))),Td(e,a)):Ki(e)}function Ki(a){var e=a;do{if(e.flags&32768){Td(e,He);return}a=e.return;var n=Xh(e.alternate,e,Ee);if(n!==null){H=n;return}if(e=e.sibling,e!==null){H=e;return}H=e=a}while(e!==null);ta===0&&(ta=5)}function Td(a,e){do{var n=Zh(a.alternate,a);if(n!==null){n.flags&=32767,H=n;return}if(n=a.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(a=a.sibling,a!==null)){H=a;return}H=a=n}while(a!==null);ta=6,H=null}function zc(a,e,n,t,l,i,u,o,s){a.cancelPendingCommit=null;do Li();while(Ta!==0);if(X&6)throw Error(b(327));if(e!==null){if(e===a.current)throw Error(b(177));if(i=e.lanes|e.childLanes,i|=Yo,xm(a,n,i,u,o,s),a===w&&(H=w=null,Y=0),tt=e,Ze=a,wn=n,oo=i,so=l,hd=t,e.subtreeFlags&10256||e.flags&10256?(a.callbackNode=null,a.callbackPriority=0,tp(Il,function(){return Md(),null})):(a.callbackNode=null,a.callbackPriority=0),t=(e.flags&13878)!==0,e.subtreeFlags&13878||t){t=x.T,x.T=null,l=L.p,L.p=2,u=X,X|=4;try{Vh(a,e,n)}finally{X=u,L.p=l,x.T=t}}Ta=1,Od(),Ad(),jd()}}function Od(){if(Ta===1){Ta=0;var a=Ze,e=tt,n=(e.flags&13878)!==0;if(e.subtreeFlags&13878||n){n=x.T,x.T=null;var t=L.p;L.p=2;var l=X;X|=4;try{od(e,a);var i=po,u=Lr(a.containerInfo),o=i.focusedElem,s=i.selectionRange;if(u!==o&&o&&o.ownerDocument&&Kr(o.ownerDocument.documentElement,o)){if(s!==null&&Ho(o)){var m=s.start,g=s.end;if(g===void 0&&(g=m),"selectionStart"in o)o.selectionStart=m,o.selectionEnd=Math.min(g,o.value.length);else{var y=o.ownerDocument||document,h=y&&y.defaultView||window;if(h.getSelection){var v=h.getSelection(),M=o.textContent.length,z=Math.min(s.start,M),R=s.end===void 0?z:Math.min(s.end,M);!v.extend&&z>R&&(u=R,R=z,z=u);var r=ws(o,z),c=ws(o,R);if(r&&c&&(v.rangeCount!==1||v.anchorNode!==r.node||v.anchorOffset!==r.offset||v.focusNode!==c.node||v.focusOffset!==c.offset)){var p=y.createRange();p.setStart(r.node,r.offset),v.removeAllRanges(),z>R?(v.addRange(p),v.extend(c.node,c.offset)):(p.setEnd(c.node,c.offset),v.addRange(p))}}}}for(y=[],v=o;v=v.parentNode;)v.nodeType===1&&y.push({element:v,left:v.scrollLeft,top:v.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<y.length;o++){var S=y[o];S.element.scrollLeft=S.left,S.element.scrollTop=S.top}}ji=!!ho,po=ho=null}finally{X=l,L.p=t,x.T=n}}a.current=e,Ta=2}}function Ad(){if(Ta===2){Ta=0;var a=Ze,e=tt,n=(e.flags&8772)!==0;if(e.subtreeFlags&8772||n){n=x.T,x.T=null;var t=L.p;L.p=2;var l=X;X|=4;try{td(a,e.alternate,e)}finally{X=l,L.p=t,x.T=n}}Ta=3}}function jd(){if(Ta===4||Ta===3){Ta=0,Om();var a=Ze,e=tt,n=wn,t=hd;e.subtreeFlags&10256||e.flags&10256?Ta=5:(Ta=0,tt=Ze=null,Ed(a,a.pendingLanes));var l=a.pendingLanes;if(l===0&&(Xe=null),Uo(n),e=e.stateNode,_a&&typeof _a.onCommitFiberRoot=="function")try{_a.onCommitFiberRoot(nl,e,void 0,(e.current.flags&128)===128)}catch{}if(t!==null){e=x.T,l=L.p,L.p=2,x.T=null;try{for(var i=a.onRecoverableError,u=0;u<t.length;u++){var o=t[u];i(o.value,{componentStack:o.stack})}}finally{x.T=e,L.p=l}}wn&3&&Li(),ce(a),l=a.pendingLanes,n&4194090&&l&42?a===co?Ht++:(Ht=0,co=a):Ht=0,hl(0)}}function Ed(a,e){(a.pooledCacheLanes&=e)===0&&(e=a.pooledCache,e!=null&&(a.pooledCache=null,cl(e)))}function Li(a){return Od(),Ad(),jd(),Md()}function Md(){if(Ta!==5)return!1;var a=Ze,e=oo;oo=0;var n=Uo(wn),t=x.T,l=L.p;try{L.p=32>n?32:n,x.T=null,n=so,so=null;var i=Ze,u=wn;if(Ta=0,tt=Ze=null,wn=0,X&6)throw Error(b(331));var o=X;if(X|=4,dd(i.current),cd(i,i.current,u,n),X=o,hl(0,!1),_a&&typeof _a.onPostCommitFiberRoot=="function")try{_a.onPostCommitFiberRoot(nl,i)}catch{}return!0}finally{L.p=l,x.T=t,Ed(a,e)}}function Dc(a,e,n){e=wa(n,e),e=no(a.stateNode,e,2),a=Qe(a,e,2),a!==null&&(ll(a,2),ce(a))}function J(a,e,n){if(a.tag===3)Dc(a,a,n);else for(;e!==null;){if(e.tag===3){Dc(e,a,n);break}else if(e.tag===1){var t=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof t.componentDidCatch=="function"&&(Xe===null||!Xe.has(t))){a=wa(n,a),n=Qf(2),t=Qe(e,n,2),t!==null&&(Xf(n,t,e,a),ll(t,2),ce(t));break}}e=e.return}}function Su(a,e,n){var t=a.pingCache;if(t===null){t=a.pingCache=new Fh;var l=new Set;t.set(e,l)}else l=t.get(e),l===void 0&&(l=new Set,t.set(e,l));l.has(n)||(rs=!0,l.add(n),a=ap.bind(null,a,e,n),e.then(a,a))}function ap(a,e,n){var t=a.pingCache;t!==null&&t.delete(e),a.pingedLanes|=a.suspendedLanes&n,a.warmLanes&=~n,w===a&&(Y&n)===n&&(ta===4||ta===3&&(Y&62914560)===Y&&300>ue()-ds?!(X&2)&&lt(a,0):fs|=n,nt===Y&&(nt=0)),ce(a)}function zd(a,e){e===0&&(e=Tr()),a=ct(a,e),a!==null&&(ll(a,e),ce(a))}function ep(a){var e=a.memoizedState,n=0;e!==null&&(n=e.retryLane),zd(a,n)}function np(a,e){var n=0;switch(a.tag){case 13:var t=a.stateNode,l=a.memoizedState;l!==null&&(n=l.retryLane);break;case 19:t=a.stateNode;break;case 22:t=a.stateNode._retryCache;break;default:throw Error(b(314))}t!==null&&t.delete(e),zd(a,n)}function tp(a,e){return No(a,e)}var gi=null,Dn=null,fo=!1,yi=!1,bu=!1,dn=0;function ce(a){a!==Dn&&a.next===null&&(Dn===null?gi=Dn=a:Dn=Dn.next=a),yi=!0,fo||(fo=!0,ip())}function hl(a,e){if(!bu&&yi){bu=!0;do for(var n=!1,t=gi;t!==null;){if(a!==0){var l=t.pendingLanes;if(l===0)var i=0;else{var u=t.suspendedLanes,o=t.pingedLanes;i=(1<<31-Ha(42|a)+1)-1,i&=l&~(u&~o),i=i&201326741?i&201326741|1:i?i|2:0}i!==0&&(n=!0,Cc(t,i))}else i=Y,i=Ni(t,t===w?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),!(i&3)||tl(t,i)||(n=!0,Cc(t,i));t=t.next}while(n);bu=!1}}function lp(){Dd()}function Dd(){yi=fo=!1;var a=0;dn!==0&&(mp()&&(a=dn),dn=0);for(var e=ue(),n=null,t=gi;t!==null;){var l=t.next,i=Cd(t,e);i===0?(t.next=null,n===null?gi=l:n.next=l,l===null&&(Dn=n)):(n=t,(a!==0||i&3)&&(yi=!0)),t=l}hl(a)}function Cd(a,e){for(var n=a.suspendedLanes,t=a.pingedLanes,l=a.expirationTimes,i=a.pendingLanes&-62914561;0<i;){var u=31-Ha(i),o=1<<u,s=l[u];s===-1?(!(o&n)||o&t)&&(l[u]=Nm(o,e)):s<=e&&(a.expiredLanes|=o),i&=~o}if(e=w,n=Y,n=Ni(a,a===e?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),t=a.callbackNode,n===0||a===e&&(Q===2||Q===9)||a.cancelPendingCommit!==null)return t!==null&&t!==null&&Vi(t),a.callbackNode=null,a.callbackPriority=0;if(!(n&3)||tl(a,n)){if(e=n&-n,e===a.callbackPriority)return e;switch(t!==null&&Vi(t),Uo(n)){case 2:case 8:n=yr;break;case 32:n=Il;break;case 268435456:n=Sr;break;default:n=Il}return t=Nd.bind(null,a),n=No(n,t),a.callbackPriority=e,a.callbackNode=n,e}return t!==null&&t!==null&&Vi(t),a.callbackPriority=2,a.callbackNode=null,2}function Nd(a,e){if(Ta!==0&&Ta!==5)return a.callbackNode=null,a.callbackPriority=0,null;var n=a.callbackNode;if(Li()&&a.callbackNode!==n)return null;var t=Y;return t=Ni(a,a===w?t:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),t===0?null:(vd(a,t,e),Cd(a,ue()),a.callbackNode!=null&&a.callbackNode===n?Nd.bind(null,a):null)}function Cc(a,e){if(Li())return null;vd(a,e,!0)}function ip(){pp(function(){X&6?No(gr,lp):Dd()})}function hs(){return dn===0&&(dn=br()),dn}function Nc(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:_l(""+a)}function xc(a,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,a.id&&n.setAttribute("form",a.id),e.parentNode.insertBefore(n,e),a=new FormData(a),n.parentNode.removeChild(n),a}function up(a,e,n,t,l){if(e==="submit"&&n&&n.stateNode===l){var i=Nc((l[Ua]||null).action),u=t.submitter;u&&(e=(e=u[Ua]||null)?Nc(e.formAction):u.getAttribute("formAction"),e!==null&&(i=e,u=null));var o=new xi("action","action",null,t,l);a.push({event:o,listeners:[{instance:null,listener:function(){if(t.defaultPrevented){if(dn!==0){var s=u?xc(l,u):new FormData(l);ao(n,{pending:!0,data:s,method:l.method,action:i},null,s)}}else typeof i=="function"&&(o.preventDefault(),s=u?xc(l,u):new FormData(l),ao(n,{pending:!0,data:s,method:l.method,action:i},i,s))},currentTarget:l}]})}}for(var Tu=0;Tu<Lu.length;Tu++){var Ou=Lu[Tu],op=Ou.toLowerCase(),sp=Ou[0].toUpperCase()+Ou.slice(1);ae(op,"on"+sp)}ae(Xr,"onAnimationEnd");ae(Zr,"onAnimationIteration");ae(Vr,"onAnimationStart");ae("dblclick","onDoubleClick");ae("focusin","onFocus");ae("focusout","onBlur");ae(Eh,"onTransitionRun");ae(Mh,"onTransitionStart");ae(zh,"onTransitionCancel");ae(Jr,"onTransitionEnd");Wn("onMouseEnter",["mouseout","mouseover"]);Wn("onMouseLeave",["mouseout","mouseover"]);Wn("onPointerEnter",["pointerout","pointerover"]);Wn("onPointerLeave",["pointerout","pointerover"]);gn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));gn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));gn("onBeforeInput",["compositionend","keypress","textInput","paste"]);gn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));gn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));gn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var wt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),cp=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(wt));function xd(a,e){e=(e&4)!==0;for(var n=0;n<a.length;n++){var t=a[n],l=t.event;t=t.listeners;a:{var i=void 0;if(e)for(var u=t.length-1;0<=u;u--){var o=t[u],s=o.instance,m=o.currentTarget;if(o=o.listener,s!==i&&l.isPropagationStopped())break a;i=o,l.currentTarget=m;try{i(l)}catch(g){fi(g)}l.currentTarget=null,i=s}else for(u=0;u<t.length;u++){if(o=t[u],s=o.instance,m=o.currentTarget,o=o.listener,s!==i&&l.isPropagationStopped())break a;i=o,l.currentTarget=m;try{i(l)}catch(g){fi(g)}l.currentTarget=null,i=s}}}}function _(a,e){var n=e[Gu];n===void 0&&(n=e[Gu]=new Set);var t=a+"__bubble";n.has(t)||(Ud(e,a,2,!1),n.add(t))}function Au(a,e,n){var t=0;e&&(t|=4),Ud(n,a,t,e)}var Cl="_reactListening"+Math.random().toString(36).slice(2);function ps(a){if(!a[Cl]){a[Cl]=!0,Er.forEach(function(n){n!=="selectionchange"&&(cp.has(n)||Au(n,!1,a),Au(n,!0,a))});var e=a.nodeType===9?a:a.ownerDocument;e===null||e[Cl]||(e[Cl]=!0,Au("selectionchange",!1,e))}}function Ud(a,e,n,t){switch(Xd(e)){case 2:var l=qp;break;case 8:l=Bp;break;default:l=Ss}n=l.bind(null,e,n,a),l=void 0,!Hu||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),t?l!==void 0?a.addEventListener(e,n,{capture:!0,passive:l}):a.addEventListener(e,n,!0):l!==void 0?a.addEventListener(e,n,{passive:l}):a.addEventListener(e,n,!1)}function ju(a,e,n,t,l){var i=t;if(!(e&1)&&!(e&2)&&t!==null)a:for(;;){if(t===null)return;var u=t.tag;if(u===3||u===4){var o=t.stateNode.containerInfo;if(o===l)break;if(u===4)for(u=t.return;u!==null;){var s=u.tag;if((s===3||s===4)&&u.stateNode.containerInfo===l)return;u=u.return}for(;o!==null;){if(u=xn(o),u===null)return;if(s=u.tag,s===5||s===6||s===26||s===27){t=i=u;continue a}o=o.parentNode}}t=t.return}Rr(function(){var m=i,g=Go(n),y=[];a:{var h=wr.get(a);if(h!==void 0){var v=xi,M=a;switch(a){case"keypress":if(Yl(n)===0)break a;case"keydown":case"keyup":v=th;break;case"focusin":M="focus",v=au;break;case"focusout":M="blur",v=au;break;case"beforeblur":case"afterblur":v=au;break;case"click":if(n.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=_s;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=Zm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=uh;break;case Xr:case Zr:case Vr:v=wm;break;case Jr:v=sh;break;case"scroll":case"scrollend":v=Qm;break;case"wheel":v=rh;break;case"copy":case"cut":case"paste":v=Wm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=Ys;break;case"toggle":case"beforetoggle":v=dh}var z=(e&4)!==0,R=!z&&(a==="scroll"||a==="scrollend"),r=z?h!==null?h+"Capture":null:h;z=[];for(var c=m,p;c!==null;){var S=c;if(p=S.stateNode,S=S.tag,S!==5&&S!==26&&S!==27||p===null||r===null||(S=Lt(c,r),S!=null&&z.push(Ft(c,S,p))),R)break;c=c.return}0<z.length&&(h=new v(h,M,null,n,g),y.push({event:h,listeners:z}))}}if(!(e&7)){a:{if(h=a==="mouseover"||a==="pointerover",v=a==="mouseout"||a==="pointerout",h&&n!==_u&&(M=n.relatedTarget||n.fromElement)&&(xn(M)||M[ot]))break a;if((v||h)&&(h=g.window===g?g:(h=g.ownerDocument)?h.defaultView||h.parentWindow:window,v?(M=n.relatedTarget||n.toElement,v=m,M=M?xn(M):null,M!==null&&(R=el(M),z=M.tag,M!==R||z!==5&&z!==27&&z!==6)&&(M=null)):(v=null,M=m),v!==M)){if(z=_s,S="onMouseLeave",r="onMouseEnter",c="mouse",(a==="pointerout"||a==="pointerover")&&(z=Ys,S="onPointerLeave",r="onPointerEnter",c="pointer"),R=v==null?h:At(v),p=M==null?h:At(M),h=new z(S,c+"leave",v,n,g),h.target=R,h.relatedTarget=p,S=null,xn(g)===m&&(z=new z(r,c+"enter",M,n,g),z.target=p,z.relatedTarget=R,S=z),R=S,v&&M)e:{for(z=v,r=M,c=0,p=z;p;p=An(p))c++;for(p=0,S=r;S;S=An(S))p++;for(;0<c-p;)z=An(z),c--;for(;0<p-c;)r=An(r),p--;for(;c--;){if(z===r||r!==null&&z===r.alternate)break e;z=An(z),r=An(r)}z=null}else z=null;v!==null&&Uc(y,h,v,z,!1),M!==null&&R!==null&&Uc(y,R,M,z,!0)}}a:{if(h=m?At(m):window,v=h.nodeName&&h.nodeName.toLowerCase(),v==="select"||v==="input"&&h.type==="file")var T=Xs;else if(Qs(h))if(Hr)T=Oh;else{T=bh;var U=Sh}else v=h.nodeName,!v||v.toLowerCase()!=="input"||h.type!=="checkbox"&&h.type!=="radio"?m&&ko(m.elementType)&&(T=Xs):T=Th;if(T&&(T=T(a,m))){_r(y,T,n,g);break a}U&&U(a,h,m),a==="focusout"&&m&&h.type==="number"&&m.memoizedProps.value!=null&&Bu(h,"number",h.value)}switch(U=m?At(m):window,a){case"focusin":(Qs(U)||U.contentEditable==="true")&&(kn=U,Yu=m,Ct=null);break;case"focusout":Ct=Yu=kn=null;break;case"mousedown":Ku=!0;break;case"contextmenu":case"mouseup":case"dragend":Ku=!1,Fs(y,n,g);break;case"selectionchange":if(jh)break;case"keydown":case"keyup":Fs(y,n,g)}var j;if(_o)a:{switch(a){case"compositionstart":var A="onCompositionStart";break a;case"compositionend":A="onCompositionEnd";break a;case"compositionupdate":A="onCompositionUpdate";break a}A=void 0}else Rn?qr(a,n)&&(A="onCompositionEnd"):a==="keydown"&&n.keyCode===229&&(A="onCompositionStart");A&&(Gr&&n.locale!=="ko"&&(Rn||A!=="onCompositionStart"?A==="onCompositionEnd"&&Rn&&(j=kr()):(_e=g,qo="value"in _e?_e.value:_e.textContent,Rn=!0)),U=Si(m,A),0<U.length&&(A=new Hs(A,a,null,n,g),y.push({event:A,listeners:U}),j?A.data=j:(j=Br(n),j!==null&&(A.data=j)))),(j=hh?ph(a,n):vh(a,n))&&(A=Si(m,"onBeforeInput"),0<A.length&&(U=new Hs("onBeforeInput","beforeinput",null,n,g),y.push({event:U,listeners:A}),U.data=j)),up(y,a,m,n,g)}xd(y,e)})}function Ft(a,e,n){return{instance:a,listener:e,currentTarget:n}}function Si(a,e){for(var n=e+"Capture",t=[];a!==null;){var l=a,i=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||i===null||(l=Lt(a,n),l!=null&&t.unshift(Ft(a,l,i)),l=Lt(a,e),l!=null&&t.push(Ft(a,l,i))),a.tag===3)return t;a=a.return}return[]}function An(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function Uc(a,e,n,t,l){for(var i=e._reactName,u=[];n!==null&&n!==t;){var o=n,s=o.alternate,m=o.stateNode;if(o=o.tag,s!==null&&s===t)break;o!==5&&o!==26&&o!==27||m===null||(s=m,l?(m=Lt(n,i),m!=null&&u.unshift(Ft(n,m,s))):l||(m=Lt(n,i),m!=null&&u.push(Ft(n,m,s)))),n=n.return}u.length!==0&&a.push({event:e,listeners:u})}var rp=/\r\n?/g,fp=/\u0000|\uFFFD/g;function Rc(a){return(typeof a=="string"?a:""+a).replace(rp,`
`).replace(fp,"")}function Rd(a,e){return e=Rc(e),Rc(a)===e}function Qi(){}function Z(a,e,n,t,l,i){switch(n){case"children":typeof t=="string"?e==="body"||e==="textarea"&&t===""||$n(a,t):(typeof t=="number"||typeof t=="bigint")&&e!=="body"&&$n(a,""+t);break;case"className":Ol(a,"class",t);break;case"tabIndex":Ol(a,"tabindex",t);break;case"dir":case"role":case"viewBox":case"width":case"height":Ol(a,n,t);break;case"style":Ur(a,t,i);break;case"data":if(e!=="object"){Ol(a,"data",t);break}case"src":case"href":if(t===""&&(e!=="a"||n!=="href")){a.removeAttribute(n);break}if(t==null||typeof t=="function"||typeof t=="symbol"||typeof t=="boolean"){a.removeAttribute(n);break}t=_l(""+t),a.setAttribute(n,t);break;case"action":case"formAction":if(typeof t=="function"){a.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof i=="function"&&(n==="formAction"?(e!=="input"&&Z(a,e,"name",l.name,l,null),Z(a,e,"formEncType",l.formEncType,l,null),Z(a,e,"formMethod",l.formMethod,l,null),Z(a,e,"formTarget",l.formTarget,l,null)):(Z(a,e,"encType",l.encType,l,null),Z(a,e,"method",l.method,l,null),Z(a,e,"target",l.target,l,null)));if(t==null||typeof t=="symbol"||typeof t=="boolean"){a.removeAttribute(n);break}t=_l(""+t),a.setAttribute(n,t);break;case"onClick":t!=null&&(a.onclick=Qi);break;case"onScroll":t!=null&&_("scroll",a);break;case"onScrollEnd":t!=null&&_("scrollend",a);break;case"dangerouslySetInnerHTML":if(t!=null){if(typeof t!="object"||!("__html"in t))throw Error(b(61));if(n=t.__html,n!=null){if(l.children!=null)throw Error(b(60));a.innerHTML=n}}break;case"multiple":a.multiple=t&&typeof t!="function"&&typeof t!="symbol";break;case"muted":a.muted=t&&typeof t!="function"&&typeof t!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(t==null||typeof t=="function"||typeof t=="boolean"||typeof t=="symbol"){a.removeAttribute("xlink:href");break}n=_l(""+t),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":t!=null&&typeof t!="function"&&typeof t!="symbol"?a.setAttribute(n,""+t):a.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":t&&typeof t!="function"&&typeof t!="symbol"?a.setAttribute(n,""):a.removeAttribute(n);break;case"capture":case"download":t===!0?a.setAttribute(n,""):t!==!1&&t!=null&&typeof t!="function"&&typeof t!="symbol"?a.setAttribute(n,t):a.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":t!=null&&typeof t!="function"&&typeof t!="symbol"&&!isNaN(t)&&1<=t?a.setAttribute(n,t):a.removeAttribute(n);break;case"rowSpan":case"start":t==null||typeof t=="function"||typeof t=="symbol"||isNaN(t)?a.removeAttribute(n):a.setAttribute(n,t);break;case"popover":_("beforetoggle",a),_("toggle",a),Bl(a,"popover",t);break;case"xlinkActuate":fe(a,"http://www.w3.org/1999/xlink","xlink:actuate",t);break;case"xlinkArcrole":fe(a,"http://www.w3.org/1999/xlink","xlink:arcrole",t);break;case"xlinkRole":fe(a,"http://www.w3.org/1999/xlink","xlink:role",t);break;case"xlinkShow":fe(a,"http://www.w3.org/1999/xlink","xlink:show",t);break;case"xlinkTitle":fe(a,"http://www.w3.org/1999/xlink","xlink:title",t);break;case"xlinkType":fe(a,"http://www.w3.org/1999/xlink","xlink:type",t);break;case"xmlBase":fe(a,"http://www.w3.org/XML/1998/namespace","xml:base",t);break;case"xmlLang":fe(a,"http://www.w3.org/XML/1998/namespace","xml:lang",t);break;case"xmlSpace":fe(a,"http://www.w3.org/XML/1998/namespace","xml:space",t);break;case"is":Bl(a,"is",t);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=Km.get(n)||n,Bl(a,n,t))}}function mo(a,e,n,t,l,i){switch(n){case"style":Ur(a,t,i);break;case"dangerouslySetInnerHTML":if(t!=null){if(typeof t!="object"||!("__html"in t))throw Error(b(61));if(n=t.__html,n!=null){if(l.children!=null)throw Error(b(60));a.innerHTML=n}}break;case"children":typeof t=="string"?$n(a,t):(typeof t=="number"||typeof t=="bigint")&&$n(a,""+t);break;case"onScroll":t!=null&&_("scroll",a);break;case"onScrollEnd":t!=null&&_("scrollend",a);break;case"onClick":t!=null&&(a.onclick=Qi);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Mr.hasOwnProperty(n))a:{if(n[0]==="o"&&n[1]==="n"&&(l=n.endsWith("Capture"),e=n.slice(2,l?n.length-7:void 0),i=a[Ua]||null,i=i!=null?i[n]:null,typeof i=="function"&&a.removeEventListener(e,i,l),typeof t=="function")){typeof i!="function"&&i!==null&&(n in a?a[n]=null:a.hasAttribute(n)&&a.removeAttribute(n)),a.addEventListener(e,t,l);break a}n in a?a[n]=t:t===!0?a.setAttribute(n,""):Bl(a,n,t)}}}function Oa(a,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_("error",a),_("load",a);var t=!1,l=!1,i;for(i in n)if(n.hasOwnProperty(i)){var u=n[i];if(u!=null)switch(i){case"src":t=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(b(137,e));default:Z(a,e,i,u,n,null)}}l&&Z(a,e,"srcSet",n.srcSet,n,null),t&&Z(a,e,"src",n.src,n,null);return;case"input":_("invalid",a);var o=i=u=l=null,s=null,m=null;for(t in n)if(n.hasOwnProperty(t)){var g=n[t];if(g!=null)switch(t){case"name":l=g;break;case"type":u=g;break;case"checked":s=g;break;case"defaultChecked":m=g;break;case"value":i=g;break;case"defaultValue":o=g;break;case"children":case"dangerouslySetInnerHTML":if(g!=null)throw Error(b(137,e));break;default:Z(a,e,t,g,n,null)}}Cr(a,i,o,s,m,u,l,!1),ai(a);return;case"select":_("invalid",a),t=u=i=null;for(l in n)if(n.hasOwnProperty(l)&&(o=n[l],o!=null))switch(l){case"value":i=o;break;case"defaultValue":u=o;break;case"multiple":t=o;default:Z(a,e,l,o,n,null)}e=i,n=u,a.multiple=!!t,e!=null?Ln(a,!!t,e,!1):n!=null&&Ln(a,!!t,n,!0);return;case"textarea":_("invalid",a),i=l=t=null;for(u in n)if(n.hasOwnProperty(u)&&(o=n[u],o!=null))switch(u){case"value":t=o;break;case"defaultValue":l=o;break;case"children":i=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(b(91));break;default:Z(a,e,u,o,n,null)}xr(a,t,l,i),ai(a);return;case"option":for(s in n)if(n.hasOwnProperty(s)&&(t=n[s],t!=null))switch(s){case"selected":a.selected=t&&typeof t!="function"&&typeof t!="symbol";break;default:Z(a,e,s,t,n,null)}return;case"dialog":_("beforetoggle",a),_("toggle",a),_("cancel",a),_("close",a);break;case"iframe":case"object":_("load",a);break;case"video":case"audio":for(t=0;t<wt.length;t++)_(wt[t],a);break;case"image":_("error",a),_("load",a);break;case"details":_("toggle",a);break;case"embed":case"source":case"link":_("error",a),_("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(m in n)if(n.hasOwnProperty(m)&&(t=n[m],t!=null))switch(m){case"children":case"dangerouslySetInnerHTML":throw Error(b(137,e));default:Z(a,e,m,t,n,null)}return;default:if(ko(e)){for(g in n)n.hasOwnProperty(g)&&(t=n[g],t!==void 0&&mo(a,e,g,t,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(t=n[o],t!=null&&Z(a,e,o,t,n,null))}function dp(a,e,n,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,i=null,u=null,o=null,s=null,m=null,g=null;for(v in n){var y=n[v];if(n.hasOwnProperty(v)&&y!=null)switch(v){case"checked":break;case"value":break;case"defaultValue":s=y;default:t.hasOwnProperty(v)||Z(a,e,v,null,t,y)}}for(var h in t){var v=t[h];if(y=n[h],t.hasOwnProperty(h)&&(v!=null||y!=null))switch(h){case"type":i=v;break;case"name":l=v;break;case"checked":m=v;break;case"defaultChecked":g=v;break;case"value":u=v;break;case"defaultValue":o=v;break;case"children":case"dangerouslySetInnerHTML":if(v!=null)throw Error(b(137,e));break;default:v!==y&&Z(a,e,h,v,t,y)}}qu(a,u,o,s,m,g,i,l);return;case"select":v=u=o=h=null;for(i in n)if(s=n[i],n.hasOwnProperty(i)&&s!=null)switch(i){case"value":break;case"multiple":v=s;default:t.hasOwnProperty(i)||Z(a,e,i,null,t,s)}for(l in t)if(i=t[l],s=n[l],t.hasOwnProperty(l)&&(i!=null||s!=null))switch(l){case"value":h=i;break;case"defaultValue":o=i;break;case"multiple":u=i;default:i!==s&&Z(a,e,l,i,t,s)}e=o,n=u,t=v,h!=null?Ln(a,!!n,h,!1):!!t!=!!n&&(e!=null?Ln(a,!!n,e,!0):Ln(a,!!n,n?[]:"",!1));return;case"textarea":v=h=null;for(o in n)if(l=n[o],n.hasOwnProperty(o)&&l!=null&&!t.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Z(a,e,o,null,t,l)}for(u in t)if(l=t[u],i=n[u],t.hasOwnProperty(u)&&(l!=null||i!=null))switch(u){case"value":h=l;break;case"defaultValue":v=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(b(91));break;default:l!==i&&Z(a,e,u,l,t,i)}Nr(a,h,v);return;case"option":for(var M in n)if(h=n[M],n.hasOwnProperty(M)&&h!=null&&!t.hasOwnProperty(M))switch(M){case"selected":a.selected=!1;break;default:Z(a,e,M,null,t,h)}for(s in t)if(h=t[s],v=n[s],t.hasOwnProperty(s)&&h!==v&&(h!=null||v!=null))switch(s){case"selected":a.selected=h&&typeof h!="function"&&typeof h!="symbol";break;default:Z(a,e,s,h,t,v)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var z in n)h=n[z],n.hasOwnProperty(z)&&h!=null&&!t.hasOwnProperty(z)&&Z(a,e,z,null,t,h);for(m in t)if(h=t[m],v=n[m],t.hasOwnProperty(m)&&h!==v&&(h!=null||v!=null))switch(m){case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(b(137,e));break;default:Z(a,e,m,h,t,v)}return;default:if(ko(e)){for(var R in n)h=n[R],n.hasOwnProperty(R)&&h!==void 0&&!t.hasOwnProperty(R)&&mo(a,e,R,void 0,t,h);for(g in t)h=t[g],v=n[g],!t.hasOwnProperty(g)||h===v||h===void 0&&v===void 0||mo(a,e,g,h,t,v);return}}for(var r in n)h=n[r],n.hasOwnProperty(r)&&h!=null&&!t.hasOwnProperty(r)&&Z(a,e,r,null,t,h);for(y in t)h=t[y],v=n[y],!t.hasOwnProperty(y)||h===v||h==null&&v==null||Z(a,e,y,h,t,v)}var ho=null,po=null;function bi(a){return a.nodeType===9?a:a.ownerDocument}function kc(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function kd(a,e){if(a===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&e==="foreignObject"?0:a}function vo(a,e){return a==="textarea"||a==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Eu=null;function mp(){var a=window.event;return a&&a.type==="popstate"?a===Eu?!1:(Eu=a,!0):(Eu=null,!1)}var Gd=typeof setTimeout=="function"?setTimeout:void 0,hp=typeof clearTimeout=="function"?clearTimeout:void 0,Gc=typeof Promise=="function"?Promise:void 0,pp=typeof queueMicrotask=="function"?queueMicrotask:typeof Gc<"u"?function(a){return Gc.resolve(null).then(a).catch(vp)}:Gd;function vp(a){setTimeout(function(){throw a})}function Ie(a){return a==="head"}function qc(a,e){var n=e,t=0,l=0;do{var i=n.nextSibling;if(a.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(0<t&&8>t){n=t;var u=a.ownerDocument;if(n&1&&Yt(u.documentElement),n&2&&Yt(u.body),n&4)for(n=u.head,Yt(n),u=n.firstChild;u;){var o=u.nextSibling,s=u.nodeName;u[il]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&u.rel.toLowerCase()==="stylesheet"||n.removeChild(u),u=o}}if(l===0){a.removeChild(i),al(e);return}l--}else n==="$"||n==="$?"||n==="$!"?l++:t=n.charCodeAt(0)-48;else t=0;n=i}while(n);al(e)}function go(a){var e=a.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":go(n),Ro(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}a.removeChild(n)}}function gp(a,e,n,t){for(;a.nodeType===1;){var l=n;if(a.nodeName.toLowerCase()!==e.toLowerCase()){if(!t&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(t){if(!a[il])switch(e){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(i=a.getAttribute("rel"),i==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(i!==l.rel||a.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||a.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||a.getAttribute("title")!==(l.title==null?null:l.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(i=a.getAttribute("src"),(i!==(l.src==null?null:l.src)||a.getAttribute("type")!==(l.type==null?null:l.type)||a.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&i&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(e==="input"&&a.type==="hidden"){var i=l.name==null?null:""+l.name;if(l.type==="hidden"&&a.getAttribute("name")===i)return a}else return a;if(a=Ia(a.nextSibling),a===null)break}return null}function yp(a,e,n){if(e==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!n||(a=Ia(a.nextSibling),a===null))return null;return a}function yo(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState==="complete"}function Sp(a,e){var n=a.ownerDocument;if(a.data!=="$?"||n.readyState==="complete")e();else{var t=function(){e(),n.removeEventListener("DOMContentLoaded",t)};n.addEventListener("DOMContentLoaded",t),a._reactRetry=t}}function Ia(a){for(;a!=null;a=a.nextSibling){var e=a.nodeType;if(e===1||e===3)break;if(e===8){if(e=a.data,e==="$"||e==="$!"||e==="$?"||e==="F!"||e==="F")break;if(e==="/$")return null}}return a}var So=null;function Bc(a){a=a.previousSibling;for(var e=0;a;){if(a.nodeType===8){var n=a.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return a;e--}else n==="/$"&&e++}a=a.previousSibling}return null}function qd(a,e,n){switch(e=bi(n),a){case"html":if(a=e.documentElement,!a)throw Error(b(452));return a;case"head":if(a=e.head,!a)throw Error(b(453));return a;case"body":if(a=e.body,!a)throw Error(b(454));return a;default:throw Error(b(451))}}function Yt(a){for(var e=a.attributes;e.length;)a.removeAttributeNode(e[0]);Ro(a)}var $a=new Map,_c=new Set;function Ti(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var Me=L.d;L.d={f:bp,r:Tp,D:Op,C:Ap,L:jp,m:Ep,X:zp,S:Mp,M:Dp};function bp(){var a=Me.f(),e=Yi();return a||e}function Tp(a){var e=st(a);e!==null&&e.tag===5&&e.type==="form"?Cf(e):Me.r(a)}var ft=typeof document>"u"?null:document;function Bd(a,e,n){var t=ft;if(t&&typeof e=="string"&&e){var l=Ja(e);l='link[rel="'+a+'"][href="'+l+'"]',typeof n=="string"&&(l+='[crossorigin="'+n+'"]'),_c.has(l)||(_c.add(l),a={rel:a,crossOrigin:n,href:e},t.querySelector(l)===null&&(e=t.createElement("link"),Oa(e,"link",a),va(e),t.head.appendChild(e)))}}function Op(a){Me.D(a),Bd("dns-prefetch",a,null)}function Ap(a,e){Me.C(a,e),Bd("preconnect",a,e)}function jp(a,e,n){Me.L(a,e,n);var t=ft;if(t&&a&&e){var l='link[rel="preload"][as="'+Ja(e)+'"]';e==="image"&&n&&n.imageSrcSet?(l+='[imagesrcset="'+Ja(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(l+='[imagesizes="'+Ja(n.imageSizes)+'"]')):l+='[href="'+Ja(a)+'"]';var i=l;switch(e){case"style":i=it(a);break;case"script":i=dt(a)}$a.has(i)||(a=W({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:a,as:e},n),$a.set(i,a),t.querySelector(l)!==null||e==="style"&&t.querySelector(pl(i))||e==="script"&&t.querySelector(vl(i))||(e=t.createElement("link"),Oa(e,"link",a),va(e),t.head.appendChild(e)))}}function Ep(a,e){Me.m(a,e);var n=ft;if(n&&a){var t=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+Ja(t)+'"][href="'+Ja(a)+'"]',i=l;switch(t){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":i=dt(a)}if(!$a.has(i)&&(a=W({rel:"modulepreload",href:a},e),$a.set(i,a),n.querySelector(l)===null)){switch(t){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(vl(i)))return}t=n.createElement("link"),Oa(t,"link",a),va(t),n.head.appendChild(t)}}}function Mp(a,e,n){Me.S(a,e,n);var t=ft;if(t&&a){var l=Kn(t).hoistableStyles,i=it(a);e=e||"default";var u=l.get(i);if(!u){var o={loading:0,preload:null};if(u=t.querySelector(pl(i)))o.loading=5;else{a=W({rel:"stylesheet",href:a,"data-precedence":e},n),(n=$a.get(i))&&vs(a,n);var s=u=t.createElement("link");va(s),Oa(s,"link",a),s._p=new Promise(function(m,g){s.onload=m,s.onerror=g}),s.addEventListener("load",function(){o.loading|=1}),s.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Jl(u,e,t)}u={type:"stylesheet",instance:u,count:1,state:o},l.set(i,u)}}}function zp(a,e){Me.X(a,e);var n=ft;if(n&&a){var t=Kn(n).hoistableScripts,l=dt(a),i=t.get(l);i||(i=n.querySelector(vl(l)),i||(a=W({src:a,async:!0},e),(e=$a.get(l))&&gs(a,e),i=n.createElement("script"),va(i),Oa(i,"link",a),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},t.set(l,i))}}function Dp(a,e){Me.M(a,e);var n=ft;if(n&&a){var t=Kn(n).hoistableScripts,l=dt(a),i=t.get(l);i||(i=n.querySelector(vl(l)),i||(a=W({src:a,async:!0,type:"module"},e),(e=$a.get(l))&&gs(a,e),i=n.createElement("script"),va(i),Oa(i,"link",a),n.head.appendChild(i)),i={type:"script",instance:i,count:1,state:null},t.set(l,i))}}function Hc(a,e,n,t){var l=(l=Ke.current)?Ti(l):null;if(!l)throw Error(b(446));switch(a){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=it(n.href),n=Kn(l).hoistableStyles,t=n.get(e),t||(t={type:"style",instance:null,count:0,state:null},n.set(e,t)),t):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){a=it(n.href);var i=Kn(l).hoistableStyles,u=i.get(a);if(u||(l=l.ownerDocument||l,u={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},i.set(a,u),(i=l.querySelector(pl(a)))&&!i._p&&(u.instance=i,u.state.loading=5),$a.has(a)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},$a.set(a,n),i||Cp(l,a,n,u.state))),e&&t===null)throw Error(b(528,""));return u}if(e&&t!==null)throw Error(b(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=dt(n),n=Kn(l).hoistableScripts,t=n.get(e),t||(t={type:"script",instance:null,count:0,state:null},n.set(e,t)),t):{type:"void",instance:null,count:0,state:null};default:throw Error(b(444,a))}}function it(a){return'href="'+Ja(a)+'"'}function pl(a){return'link[rel="stylesheet"]['+a+"]"}function _d(a){return W({},a,{"data-precedence":a.precedence,precedence:null})}function Cp(a,e,n,t){a.querySelector('link[rel="preload"][as="style"]['+e+"]")?t.loading=1:(e=a.createElement("link"),t.preload=e,e.addEventListener("load",function(){return t.loading|=1}),e.addEventListener("error",function(){return t.loading|=2}),Oa(e,"link",n),va(e),a.head.appendChild(e))}function dt(a){return'[src="'+Ja(a)+'"]'}function vl(a){return"script[async]"+a}function Yc(a,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var t=a.querySelector('style[data-href~="'+Ja(n.href)+'"]');if(t)return e.instance=t,va(t),t;var l=W({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return t=(a.ownerDocument||a).createElement("style"),va(t),Oa(t,"style",l),Jl(t,n.precedence,a),e.instance=t;case"stylesheet":l=it(n.href);var i=a.querySelector(pl(l));if(i)return e.state.loading|=4,e.instance=i,va(i),i;t=_d(n),(l=$a.get(l))&&vs(t,l),i=(a.ownerDocument||a).createElement("link"),va(i);var u=i;return u._p=new Promise(function(o,s){u.onload=o,u.onerror=s}),Oa(i,"link",t),e.state.loading|=4,Jl(i,n.precedence,a),e.instance=i;case"script":return i=dt(n.src),(l=a.querySelector(vl(i)))?(e.instance=l,va(l),l):(t=n,(l=$a.get(i))&&(t=W({},n),gs(t,l)),a=a.ownerDocument||a,l=a.createElement("script"),va(l),Oa(l,"link",t),a.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(b(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(t=e.instance,e.state.loading|=4,Jl(t,n.precedence,a));return e.instance}function Jl(a,e,n){for(var t=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=t.length?t[t.length-1]:null,i=l,u=0;u<t.length;u++){var o=t[u];if(o.dataset.precedence===e)i=o;else if(i!==l)break}i?i.parentNode.insertBefore(a,i.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(a,e.firstChild))}function vs(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.title==null&&(a.title=e.title)}function gs(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.integrity==null&&(a.integrity=e.integrity)}var wl=null;function Kc(a,e,n){if(wl===null){var t=new Map,l=wl=new Map;l.set(n,t)}else l=wl,t=l.get(n),t||(t=new Map,l.set(n,t));if(t.has(a))return t;for(t.set(a,null),n=n.getElementsByTagName(a),l=0;l<n.length;l++){var i=n[l];if(!(i[il]||i[Aa]||a==="link"&&i.getAttribute("rel")==="stylesheet")&&i.namespaceURI!=="http://www.w3.org/2000/svg"){var u=i.getAttribute(e)||"";u=a+u;var o=t.get(u);o?o.push(i):t.set(u,[i])}}return t}function Lc(a,e,n){a=a.ownerDocument||a,a.head.insertBefore(n,e==="title"?a.querySelector("head > title"):null)}function Np(a,e,n){if(n===1||e.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return a=e.disabled,typeof e.precedence=="string"&&a==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Hd(a){return!(a.type==="stylesheet"&&!(a.state.loading&3))}var Wt=null;function xp(){}function Up(a,e,n){if(Wt===null)throw Error(b(475));var t=Wt;if(e.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&!(e.state.loading&4)){if(e.instance===null){var l=it(n.href),i=a.querySelector(pl(l));if(i){a=i._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(t.count++,t=Oi.bind(t),a.then(t,t)),e.state.loading|=4,e.instance=i,va(i);return}i=a.ownerDocument||a,n=_d(n),(l=$a.get(l))&&vs(n,l),i=i.createElement("link"),va(i);var u=i;u._p=new Promise(function(o,s){u.onload=o,u.onerror=s}),Oa(i,"link",n),e.instance=i}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(e,a),(a=e.state.preload)&&!(e.state.loading&3)&&(t.count++,e=Oi.bind(t),a.addEventListener("load",e),a.addEventListener("error",e))}}function Rp(){if(Wt===null)throw Error(b(475));var a=Wt;return a.stylesheets&&a.count===0&&bo(a,a.stylesheets),0<a.count?function(e){var n=setTimeout(function(){if(a.stylesheets&&bo(a,a.stylesheets),a.unsuspend){var t=a.unsuspend;a.unsuspend=null,t()}},6e4);return a.unsuspend=e,function(){a.unsuspend=null,clearTimeout(n)}}:null}function Oi(){if(this.count--,this.count===0){if(this.stylesheets)bo(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var Ai=null;function bo(a,e){a.stylesheets=null,a.unsuspend!==null&&(a.count++,Ai=new Map,e.forEach(kp,a),Ai=null,Oi.call(a))}function kp(a,e){if(!(e.state.loading&4)){var n=Ai.get(a);if(n)var t=n.get(null);else{n=new Map,Ai.set(a,n);for(var l=a.querySelectorAll("link[data-precedence],style[data-precedence]"),i=0;i<l.length;i++){var u=l[i];(u.nodeName==="LINK"||u.getAttribute("media")!=="not all")&&(n.set(u.dataset.precedence,u),t=u)}t&&n.set(null,t)}l=e.instance,u=l.getAttribute("data-precedence"),i=n.get(u)||t,i===t&&n.set(null,l),n.set(u,l),this.count++,t=Oi.bind(this),l.addEventListener("load",t),l.addEventListener("error",t),i?i.parentNode.insertBefore(l,i.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(l,a.firstChild)),e.state.loading|=4}}var $t={$$typeof:pe,Provider:null,Consumer:null,_currentValue:un,_currentValue2:un,_threadCount:0};function Gp(a,e,n,t,l,i,u,o){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ji(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ji(0),this.hiddenUpdates=Ji(null),this.identifierPrefix=t,this.onUncaughtError=l,this.onCaughtError=i,this.onRecoverableError=u,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function Yd(a,e,n,t,l,i,u,o,s,m,g,y){return a=new Gp(a,e,n,u,o,s,m,y),e=1,i===!0&&(e|=24),i=Ba(3,null,null,e),a.current=i,i.stateNode=a,e=Zo(),e.refCount++,a.pooledCache=e,e.refCount++,i.memoizedState={element:t,isDehydrated:n,cache:e},Jo(i),a}function Kd(a){return a?(a=Bn,a):Bn}function Ld(a,e,n,t,l,i){l=Kd(l),t.context===null?t.context=l:t.pendingContext=l,t=Le(e),t.payload={element:n},i=i===void 0?null:i,i!==null&&(t.callback=i),n=Qe(a,t,e),n!==null&&(Ka(n,a,e),Ut(n,a,e))}function Qc(a,e){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var n=a.retryLane;a.retryLane=n!==0&&n<e?n:e}}function ys(a,e){Qc(a,e),(a=a.alternate)&&Qc(a,e)}function Qd(a){if(a.tag===13){var e=ct(a,67108864);e!==null&&Ka(e,a,67108864),ys(a,67108864)}}var ji=!0;function qp(a,e,n,t){var l=x.T;x.T=null;var i=L.p;try{L.p=2,Ss(a,e,n,t)}finally{L.p=i,x.T=l}}function Bp(a,e,n,t){var l=x.T;x.T=null;var i=L.p;try{L.p=8,Ss(a,e,n,t)}finally{L.p=i,x.T=l}}function Ss(a,e,n,t){if(ji){var l=To(t);if(l===null)ju(a,e,t,Ei,n),Xc(a,t);else if(Hp(l,a,e,n,t))t.stopPropagation();else if(Xc(a,t),e&4&&-1<_p.indexOf(a)){for(;l!==null;){var i=st(l);if(i!==null)switch(i.tag){case 3:if(i=i.stateNode,i.current.memoizedState.isDehydrated){var u=nn(i.pendingLanes);if(u!==0){var o=i;for(o.pendingLanes|=2,o.entangledLanes|=2;u;){var s=1<<31-Ha(u);o.entanglements[1]|=s,u&=~s}ce(i),!(X&6)&&(pi=ue()+500,hl(0))}}break;case 13:o=ct(i,2),o!==null&&Ka(o,i,2),Yi(),ys(i,2)}if(i=To(t),i===null&&ju(a,e,t,Ei,n),i===l)break;l=i}l!==null&&t.stopPropagation()}else ju(a,e,t,null,n)}}function To(a){return a=Go(a),bs(a)}var Ei=null;function bs(a){if(Ei=null,a=xn(a),a!==null){var e=el(a);if(e===null)a=null;else{var n=e.tag;if(n===13){if(a=mr(e),a!==null)return a;a=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;a=null}else e!==a&&(a=null)}}return Ei=a,null}function Xd(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Am()){case gr:return 2;case yr:return 8;case Il:case jm:return 32;case Sr:return 268435456;default:return 32}default:return 32}}var Oo=!1,Ve=null,Je=null,we=null,Pt=new Map,It=new Map,qe=[],_p="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Xc(a,e){switch(a){case"focusin":case"focusout":Ve=null;break;case"dragenter":case"dragleave":Je=null;break;case"mouseover":case"mouseout":we=null;break;case"pointerover":case"pointerout":Pt.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":It.delete(e.pointerId)}}function bt(a,e,n,t,l,i){return a===null||a.nativeEvent!==i?(a={blockedOn:e,domEventName:n,eventSystemFlags:t,nativeEvent:i,targetContainers:[l]},e!==null&&(e=st(e),e!==null&&Qd(e)),a):(a.eventSystemFlags|=t,e=a.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),a)}function Hp(a,e,n,t,l){switch(e){case"focusin":return Ve=bt(Ve,a,e,n,t,l),!0;case"dragenter":return Je=bt(Je,a,e,n,t,l),!0;case"mouseover":return we=bt(we,a,e,n,t,l),!0;case"pointerover":var i=l.pointerId;return Pt.set(i,bt(Pt.get(i)||null,a,e,n,t,l)),!0;case"gotpointercapture":return i=l.pointerId,It.set(i,bt(It.get(i)||null,a,e,n,t,l)),!0}return!1}function Zd(a){var e=xn(a.target);if(e!==null){var n=el(e);if(n!==null){if(e=n.tag,e===13){if(e=mr(n),e!==null){a.blockedOn=e,Um(a.priority,function(){if(n.tag===13){var t=Ya();t=xo(t);var l=ct(n,t);l!==null&&Ka(l,n,t),ys(n,t)}});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){a.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}a.blockedOn=null}function Fl(a){if(a.blockedOn!==null)return!1;for(var e=a.targetContainers;0<e.length;){var n=To(a.nativeEvent);if(n===null){n=a.nativeEvent;var t=new n.constructor(n.type,n);_u=t,n.target.dispatchEvent(t),_u=null}else return e=st(n),e!==null&&Qd(e),a.blockedOn=n,!1;e.shift()}return!0}function Zc(a,e,n){Fl(a)&&n.delete(e)}function Yp(){Oo=!1,Ve!==null&&Fl(Ve)&&(Ve=null),Je!==null&&Fl(Je)&&(Je=null),we!==null&&Fl(we)&&(we=null),Pt.forEach(Zc),It.forEach(Zc)}function Nl(a,e){a.blockedOn===e&&(a.blockedOn=null,Oo||(Oo=!0,ma.unstable_scheduleCallback(ma.unstable_NormalPriority,Yp)))}var xl=null;function Vc(a){xl!==a&&(xl=a,ma.unstable_scheduleCallback(ma.unstable_NormalPriority,function(){xl===a&&(xl=null);for(var e=0;e<a.length;e+=3){var n=a[e],t=a[e+1],l=a[e+2];if(typeof t!="function"){if(bs(t||n)===null)continue;break}var i=st(n);i!==null&&(a.splice(e,3),e-=3,ao(i,{pending:!0,data:l,method:n.method,action:t},t,l))}}))}function al(a){function e(s){return Nl(s,a)}Ve!==null&&Nl(Ve,a),Je!==null&&Nl(Je,a),we!==null&&Nl(we,a),Pt.forEach(e),It.forEach(e);for(var n=0;n<qe.length;n++){var t=qe[n];t.blockedOn===a&&(t.blockedOn=null)}for(;0<qe.length&&(n=qe[0],n.blockedOn===null);)Zd(n),n.blockedOn===null&&qe.shift();if(n=(a.ownerDocument||a).$$reactFormReplay,n!=null)for(t=0;t<n.length;t+=3){var l=n[t],i=n[t+1],u=l[Ua]||null;if(typeof i=="function")u||Vc(n);else if(u){var o=null;if(i&&i.hasAttribute("formAction")){if(l=i,u=i[Ua]||null)o=u.formAction;else if(bs(l)!==null)continue}else o=u.action;typeof o=="function"?n[t+1]=o:(n.splice(t,3),t-=3),Vc(n)}}}function Ts(a){this._internalRoot=a}Xi.prototype.render=Ts.prototype.render=function(a){var e=this._internalRoot;if(e===null)throw Error(b(409));var n=e.current,t=Ya();Ld(n,t,a,e,null,null)};Xi.prototype.unmount=Ts.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var e=a.containerInfo;Ld(a.current,2,null,a,null,null),Yi(),e[ot]=null}};function Xi(a){this._internalRoot=a}Xi.prototype.unstable_scheduleHydration=function(a){if(a){var e=jr();a={blockedOn:null,target:a,priority:e};for(var n=0;n<qe.length&&e!==0&&e<qe[n].priority;n++);qe.splice(n,0,a),n===0&&Zd(a)}};var Jc=fr.version;if(Jc!=="19.1.0")throw Error(b(527,Jc,"19.1.0"));L.findDOMNode=function(a){var e=a._reactInternals;if(e===void 0)throw typeof a.render=="function"?Error(b(188)):(a=Object.keys(a).join(","),Error(b(268,a)));return a=vm(e),a=a!==null?hr(a):null,a=a===null?null:a.stateNode,a};var Kp={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:x,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ul=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ul.isDisabled&&Ul.supportsFiber)try{nl=Ul.inject(Kp),_a=Ul}catch{}}Di.createRoot=function(a,e){if(!dr(a))throw Error(b(299));var n=!1,t="",l=Yf,i=Kf,u=Lf,o=null;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(t=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(u=e.onRecoverableError),e.unstable_transitionCallbacks!==void 0&&(o=e.unstable_transitionCallbacks)),e=Yd(a,1,!1,null,null,n,t,l,i,u,o,null),a[ot]=e.current,ps(a),new Ts(e)};Di.hydrateRoot=function(a,e,n){if(!dr(a))throw Error(b(299));var t=!1,l="",i=Yf,u=Kf,o=Lf,s=null,m=null;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(l=n.identifierPrefix),n.onUncaughtError!==void 0&&(i=n.onUncaughtError),n.onCaughtError!==void 0&&(u=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(s=n.unstable_transitionCallbacks),n.formState!==void 0&&(m=n.formState)),e=Yd(a,1,!0,e,n??null,t,l,i,u,o,s,m),e.context=Kd(null),n=e.current,t=Ya(),t=xo(t),l=Le(t),l.callback=null,Qe(n,l,t),n=t,e.current.lanes=n,ll(e,n),ce(e),a[ot]=e.current,ps(a),new Xi(e)};Di.version="19.1.0";function Vd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Vd)}catch(a){console.error(a)}}Vd(),ir.exports=Di;var Lp=ir.exports;const Qp=[{id:9,title:"Chegada em Osaka à noite",city:"Osaka"},{id:10,title:"Doguyasuji, Kuromon, Shinsaibashi e Dotonbori",city:"Osaka"},{id:11,title:"Castelo de Osaka e Umeda",city:"Osaka"},{id:12,title:"Shinsekai, Tsutenkaku e Tennoji",city:"Osaka"},{id:13,title:"Kyoto, Fushimi Inari, Kiyomizudera, Nishiki e Gion",city:"Kyoto"},{id:14,title:"Nara e Dotonbori",city:"Nara"},{id:15,title:"Universal Studios Japan",city:"Osaka"},{id:16,title:"Kyoto, Arashiyama, Kinkakuji e Pontocho",city:"Kyoto"},{id:17,title:"Katsuoji, Minoh Falls e Osaka Castle Illuminage",city:"Osaka"},{id:18,title:"Shinkansen para Tóquio e Shinjuku",city:"Tóquio"},{id:19,title:"Shibuya, Harajuku e Omotesando",city:"Tóquio"},{id:20,title:"Ginza e Tokyo Skytree",city:"Tóquio"},{id:21,title:"DisneySea",city:"Tóquio"},{id:22,title:"Hekkerun Coffee, Tokyo Station, Akasaka, Akihabara e Roppongi",city:"Tóquio"},{id:23,title:"Disneyland",city:"Tóquio"},{id:24,title:"Yokohama Chinatown e Shinjuku",city:"Yokohama"},{id:25,title:"Tsukiji, TeamLab Planets e Odaiba",city:"Tóquio"},{id:26,title:"Monte Fuji e Kawaguchiko",city:"Monte Fuji"},{id:27,title:"Asakusa, fabricação de anel e Ameya Yokocho",city:"Tóquio"},{id:28,title:"Retorno ao Brasil",city:"Tóquio"}],Xp=[{days:[10],title:"10/12 — Den Den Town, Namba e Dotonbori",body:`Este provavelmente será um dos melhores dias de compras da sua viagem.

Den Den Town é o equivalente de Osaka a Akihabara. Como o grupo estará hospedado na região, também poderá voltar às lojas em outros dias sem precisar deslocar todo o grupo.

Osaka Manga & Anime Sets 2026! 8 Pilgrimage Places for Otaku
Super Potato, Osaka, Japan | Time Extension
Retro Game Store Reviews: Osaka Edition – Namba Surugaya | The Japan Hobbyist
Melhores lojas de games retrô
ゲーム探偵団 - 大阪市浪速区日本橋/おもちゃ店 | Yahoo!マップ
1. Game Tanteidan (Game Detectives)

Especializada em games antigos. Excelente para procurar consoles japoneses, cartuchos e itens menos comuns.

5-7-18 Nipponbashi
Google Maps

去趣 - <大阪>兩天一夜(快散)規劃@跟著旅遊控走
2. Surugaya Osaka Nipponbashi Main Store

Uma opção recomendada. Boa variedade de jogos usados, consoles, figures e colecionáveis.

4-11-3 Nipponbashi · 10h–21h
Google Maps

Super potato Japan | Trip.com Japan
3. Super Potato Ota Road

Game Boy, Super Famicom, Nintendo 64, Sega Saturn e outros consoles clássicos. Imperdível pela experiência, mas compare os preços.

3-8-18 Nipponbashi · 11h–20h durante a semana
Google Maps

まんだらけグランドカオス｜オオサカマニア｜Osaka Metroが届ける大阪のお出かけサイト
4. Mandarake Grand Chaos

Excelente para mangás antigos, brinquedos vintage, cards e colecionáveis. Tem seis andares.

4-12-6 Nipponbashi · 12h–20h
Google Maps

大阪のおもちゃ屋＆模型店を巡って2025 ～ まんだらけに空想的機械館！ 6年ぶりのオタロード - おもちゃ屋＆ホビーショップ散策
5. Sofmap Namba

Eletrônicos, videogames, acessórios, figures e produtos de informática.

3-6-18 Nipponbashi · 11h–20h
Google Maps

Os endereços e horários dessas lojas constam em guias atualizados em 2026. A Surugaya também abriu uma nova unidade em Den Den Town em outubro de 2026, que vale procurar durante a caminhada. 

OTAKU COMPASS
+2

Ordem sugerida na região
Use two fingers to move the mapUse ⌘ + scroll to zoom the map
Reserve aproximadamente 2 a 4 horas para garimpar com calma. Se não der tempo no primeiro dia, divida as lojas entre os dias em Osaka.

Mangás, animes e TCG na mesma região
Loja

O que procurar

Animate Osaka Nipponbashi

Mangás novos e produtos oficiais

Lashinbang

Figures e produtos de anime usados

K-BOOKS

Colecionáveis de personagens

Mandarake

Mangás antigos e raridades

Dragon Star

Pokémon e One Piece TCG

Card Lab

Cards avulsos e boosters

Joshin Super Kids Land

Gunpla e kits de montagem

BOOKOFF

Mangás usados, jogos e boxes

Compras convencionais em Namba
Aproveite também:

Bic Camera Namba: AirPods Pro, carregadores, acessórios Apple e eletrônicos.

Uniqlo Shinsaibashi: Heattech, camisetas, calças e roupas casuais.

Don Quijote Dotonbori: doces, cosméticos e lembranças.

`},{days:[11],title:"11/12 — Umeda",body:`Nesse dia, concentre as compras nas proximidades da Osaka Station.

Loja

O que comprar

Pokémon Center Osaka

TCG, pelúcias e exclusivos

Nintendo Osaka

Produtos oficiais Nintendo

Yodobashi Camera Multimedia Umeda

Eletrônicos e acessórios gamer

LINKS UMEDA

Roupas e acessórios

O Pokémon Center fica no 13º andar do complexo LUCUA SOUTH, no endereço 3-1-1 Umeda, e funciona normalmente das 10h às 20h. 

Pokémon Center Official Website

Ordem sugerida: Pokémon Center → Nintendo Osaka → Yodobashi Camera → Grand Front Osaka.

Aproveite a Yodobashi para comparar os preços que encontrou na Bic Camera no dia anterior.
`},{days:[12],title:"12/12 — Shinsekai e Tennoji",body:`Aqui você tem uma oportunidade de procurar produtos fora do circuito mais turístico de Den Den Town.

Super Potato Showacho Branch in Osaka - Ask AI | mindtrip
Super Potato Showacho

Uma unidade menos famosa da rede, interessante para comparar preços e procurar jogos antigos.

Google Maps

Outras opções para procurar na região são BOOKOFF, GEO e lojas de segunda mão. Showacho exige um pequeno deslocamento adicional a partir de Tennoji, portanto não é uma parada obrigatória.
`},{days:[13,16],title:"13/12 e 16/12 — Kyoto",body:`Não faria grandes deslocamentos exclusivamente para compras em Kyoto. Entretanto, existe uma região interessante muito próxima do Mercado Nishiki e de Pontocho.

Teramachi e Kawaramachi
Surugaya Kyoto Teramachi-Shop in Kyoto, Kyoto, Japan - Apple Maps
Surugaya Kyoto Teramachi

Minha principal recomendação em Kyoto. O primeiro andar é dedicado a games, o segundo a figures e o terceiro a colecionáveis.

Domingo: 10h–22h · Dias úteis: 12h–22h
Google Maps

A loja fica a aproximadamente três minutos da estação Kyoto-Kawaramachi, segundo seu site oficial. 

中古・新品通販の駿河屋

Outras lojas para aproveitar nas proximidades:

Loja

Especialidade

BOOKOFF Kyoto Sanjo

Mangás usados e games

Animate Kyoto

Mangás e animes

Pokémon Center Kyoto

Produtos oficiais Pokémon

Lashinbang Kyoto

Colecionáveis usados

Melhor dia: 13/12, quando vocês já estarão perto do Mercado Nishiki.
`},{days:[14],title:"14/12 — Nara",body:`Não reservaria tempo específico para compras em Nara. Caso encontre um BOOKOFF ou GEO no caminho, vale entrar, mas não faria um desvio grande.

Na volta para Osaka, aproveite para revisitar alguma loja de Den Den Town que tenha ficado pendente.
`},{days:[15],title:"15/12 — Universal Studios Japan",body:`Seu foco deve ser nos produtos exclusivos do parque, especialmente do Super Nintendo World.

Procure a 1-UP Factory e a Mario Motors. Dê preferência a produtos que você não encontrará nas lojas Nintendo de Osaka e Tóquio.
`},{days:[17],title:"17/12 — Último dia completo em Osaka",body:`Utilize eventuais horários livres para comprar os itens que você pesquisou durante a semana.

Lojas de garimpo fora do centro
Caso você consiga algumas horas livres em Osaka, procure por estas redes:

Rede

Melhor para

HARD OFF

Consoles, eletrônicos e seção JUNK

BOOKOFF SUPER BAZAAR

Games, mangás, roupas e brinquedos

Otakara Soko

Games retrô e colecionáveis

Ojamakan

Jogos e consoles usados

GEO

Jogos e eletrônicos usados

2nd Street

Roupas, acessórios e produtos usados

Outra rede para pesquisar é a Otakara Soko (お宝創庫).

Não escolheria uma unidade distante sem antes verificar o tamanho da loja e se ela realmente possui uma seção de videogames.
`},{days:[18],title:"18/12 — Shinjuku",body:`Como será o dia do Shinkansen, faria apenas compras rápidas, caso sobre tempo.

Yodobashi Camera Shinjuku West

Bic Camera Shinjuku

BOOKOFF Shinjuku

Você terá outra oportunidade de explorar Shinjuku no dia 24.
`},{days:[19],title:"19/12 — Shibuya, Harajuku e Omotesando",body:`Shibuya PARCO — 6º andar
任天堂「Nintendo FUKUOKA」2025年末　福岡市にオープン　東京・大阪・京都に次ぎ4店舗目　ゲーム体験などできる直営公式ストア｜福岡TNCニュース
Nintendo Tokyo

Produtos oficiais, roupas, decoração, acessórios e itens de franquias Nintendo.

Pokémon Center Shibuya (Shibuya|Other Shopping) - LIVE JAPAN
Pokémon Center Shibuya

TCG, pelúcias e produtos exclusivos. Vale visitar mesmo que já tenha ido ao de Osaka.

6F CYBERSPACE SHIBUYA│感性に響く、ワンアンドオンリーな日本の“聖地”へ feature | 渋谷PARCO-パルコ-
Capcom Store Tokyo

Produtos de Resident Evil, Monster Hunter, Street Fighter e Mega Man.

Shibuya PARCO, Udagawacho: лучшие советы перед посещением - Tripadvisor
Jump Shop

Produtos de One Piece, Dragon Ball, Naruto e outras franquias da Shonen Jump.

Google Maps — Shibuya PARCO

Outras lojas em Shibuya
Loja

O que procurar

Mandarake Shibuya

Mangás, brinquedos antigos e raridades

BOOKOFF Shibuya

Mangás usados e games

ABC-MART Grand Stage

Tênis

Kiddy Land Harajuku

Produtos de personagens

Onitsuka Tiger Omotesando

Tênis japoneses

Ordem sugerida: Kiddy Land → Onitsuka Tiger → Shibuya PARCO → Mandarake → BOOKOFF → ABC-MART.
`},{days:[20],title:"20/12 — Ginza e Tokyo Skytree",body:`Ginza
The Power of Clothing No.26: Finding safety and a new life in far-away Japan | UNIQLO TODAY | UNIQLO EU
Uniqlo Ginza

Loja de 12 andares. Eu deixaria para finalizar aqui a renovação do seu guarda-roupa, depois de experimentar algumas peças em Osaka.

Google Maps

Outras lojas interessantes:

Loja

Especialidade

GU

Roupas casuais mais econômicas

MUJI Ginza

Roupas e acessórios minimalistas

Itoya

Papelaria japonesa

Bic Camera Yurakucho

Eletrônicos

Tokyo Solamachi — Skytree
Aproveite para visitar as lojas do próprio shopping, sem deslocamentos adicionais:

Pokémon Center Skytree Town.

Jump Shop.

Donguri Republic (Studio Ghibli).

Lojas de personagens e colecionáveis.

Google Maps — Tokyo Solamachi
`},{days:[22],title:"22/12 — Akihabara e Tokyo Station",body:`O principal dia de compras de games retrô em Tóquio.

Seu roteiro prevê Akihabara no fim da tarde. Como muitas lojas fecham às 20h, sugiro reservar pelo menos três horas para compras, se possível, sem comprometer os demais passeios.

Tokyo Station — Character Street
Aproveite as lojas oficiais antes de ir para Akihabara.

Loja

Produtos

Pokémon Store

Pokémon

Jump Shop

One Piece e outros animes

Kirby Café Store

Produtos Kirby

Donguri Republic

Studio Ghibli

Ultraman World M78

Ultraman

Harry Potter

Produtos temáticos

Google Maps — Tokyo Character Street

Akihabara — lojas de games retrô
駿河屋 秋葉原ゲーム館 | 秋葉原DAYS - 秋葉原のおすすめショップのまとめ
Surugaya Akihabara Game-kan

Minha primeira escolha para pesquisar jogos específicos, consoles, revistas antigas e acessórios.

11h–21h · 3-15-4 Sotokanda, 2º andar
Google Maps

One Day In Akihabara, Tokyo As A Retro Gamer
Trader Main Store

Boa para comparar preços de jogos usados. Nintendo no primeiro andar e PlayStation, Xbox e retrô no segundo.

11h–20h · 4-2-1 Sotokanda
Google Maps

HARD OFF Akihabara

Uma opção para garimpo de eletrônicos. Procure consoles antigos, controles, eletrônicos e produtos JUNK.

Horário de referência: 11h–20h
Google Maps

Retro Game Camp

Especializada em consoles clássicos e cartuchos. A loja informa que testa os jogos comercializados.

11h–20h · 3-14-7 Sotokanda
Google Maps

「アキハバラ＠BEEP、懐かしいレトロPC・中古ゲーム店《第188回》」 :: リユース経済新聞
BEEP

Excelente para raridades, computadores japoneses antigos, arcades e consoles menos convencionais.

12h–20h · SEEKBASE · Fecha às quartas
Google Maps

Super Potato Akihabara Branch | Travel Guide | TravelPal
Super Potato Akihabara

Imperdível pela experiência. Três andares, jogos antigos e arcade retrô no último piso. Não compraria nada caro sem comparar.

11h–20h · 1-11-2 Sotokanda, 3º ao 5º andar
Google Maps

BOOK OFF Akihabara Station-front-Shop - Apple Maps
BOOKOFF Akihabara

Excelente para mangás usados, jogos baratos e garimpo de produtos variados.

Horário de referência: 10h–22h
Google Maps

Atenção: a BEEP mudou de endereço em junho de 2026, e a Surugaya Game-kan mudou em setembro de 2026. Muitos vídeos e guias antigos ainda mostram os endereços anteriores. 

Retro Game Index
+3

Mapa das principais lojas de Akihabara
Use two fingers to move the mapUse ⌘ + scroll to zoom the map
Ordem de prioridade caso tenha pouco tempo
Tempo disponível

Lojas

1 hora

Surugaya e Trader

2 horas

Surugaya, Trader, HARD OFF e Retro Game Camp

3 horas

Acrescente BEEP e Super Potato

4 horas ou mais

Todas, incluindo mangás e TCG

Deixe Surugaya e BOOKOFF para mais tarde, caso necessário, pois normalmente fecham depois das outras.

Lojas de anime em Akihabara
Loja

Especialidade

Mandarake Complex

Colecionáveis e raridades

Animate

Mangás e produtos novos

Kotobukiya

Figures e kits

Lashinbang

Figures usadas

AmiAmi

Figures novas e usadas

Radio Kaikan

Prédio com diversas lojas geeks

Gamers

Produtos de anime

Lojas de TCG em Akihabara
Loja

O que procurar

Card Rush

Cartas avulsas

Hareruya 2

Pokémon TCG

Dragon Star

Pokémon e One Piece

Card Lab

Diversos TCG

Yellow Submarine

Cards e colecionáveis

`},{days:[24],title:"24/12 — Yokohama e Shinjuku",body:`Yokohama
Como vocês já estarão em Chinatown, pode valer a pena procurar uma unidade do BOOKOFF ou Surugaya na região central de Yokohama, caso sobre tempo.

Não faria um desvio longo, porque Shinjuku também oferece boas oportunidades.

Shinjuku — roupas esportivas e eletrônicos
新宿にできた大注目ショップ「Alpen TOKYO」を探検！ ニューバランス「THE CITY」も十分な品揃え!! (2022年4月15日掲載) - ライブドアニュース
Alpen Tokyo

Loja de referência para roupas esportivas e tênis. Procure New Balance, Asics, Nike, Adidas e Mizuno.

Google Maps


Loja

O que procurar

Alpen Tokyo

Tênis e roupas esportivas

ABC-MART

Tênis casuais

Yodobashi Camera

Eletrônicos

Bic Camera

Eletrônicos e acessórios

BOOKOFF

Mangás e games usados

2nd Street

Roupas usadas de marcas

Ordem sugerida: Alpen Tokyo → ABC-MART → BOOKOFF → Bic Camera → Yodobashi.
`},{days:[25],title:"25/12 — Odaiba",body:`実物大ユニコーンガンダム立像 THE LIFE-SIZED UNICORN GUNDAM STATUE｜Journeyman(ジャニ)🍑と🥟/元B2Bマーケ兼PRなSE #まとめ職人
The Gundam Base Tokyo

Mesmo que você não seja um grande fã de Gundam, vale conhecer a loja e a estátua gigante do lado de fora.

Google Maps

Aproveite o shopping DiverCity Tokyo Plaza para visitar lojas de personagens, roupas e produtos japoneses.
`},{days:[27],title:"27/12 — Asakusa e Ueno",body:`Último dia de compras antes da volta.

Aproveite Ameya Yokocho para procurar tênis, roupas, doces e lembranças. Também vale pesquisar lojas de usados próximas a Ueno e Okachimachi.

Se ainda estiver faltando algum game, Akihabara fica próxima de Okachimachi e pode ser revisitada rapidamente.

Eu deixaria esse dia principalmente para finalizar compras e organizar as malas.
`}],Zp=`
Guia de compras no Japão — 09 a 28 de dezembro de 2026
Vou utilizar seu roteiro como referência, sem modificar os passeios do grupo. A ideia é que você tenha um guia paralelo de compras, podendo aproveitar cada região conforme o tempo disponível.


Games retrô, consoles antigos e edições japonesas.

Produtos difíceis de encontrar no Brasil.

Mangás, boxes e colecionáveis.


Eletrônicos e acessórios gamer.

Renovação do guarda-roupa na Uniqlo.

Tênis e roupas esportivas.

Uma grande vantagem da sua viagem é que a hospedagem em Osaka fica dentro da região de Den Den Town, um dos principais polos de games e eletrônicos usados do Japão. Eu aproveitaria bastante Osaka para pesquisar preços antes de chegar a Akihabara.

1. Calendário de compras por dia
Estes são os dias que eu aproveitaria para fazer compras, considerando os bairros que vocês já visitarão.

Data

Região

Foco das compras

Prioridade

10/12

Nipponbashi, Namba e Dotonbori

Games retrô, TCG, Uniqlo e eletrônicos

Muito alta

11/12

Umeda

Pokémon, Nintendo e eletrônicos

Alta

12/12

Shinsekai e Tennoji

Games usados e garimpo

Alta

13/12

Kyoto, Nishiki e Teramachi

Games, mangás e souvenirs

Média

14/12

Nara e Dotonbori

Garimpo de usados

Opcional

15/12

Universal Studios

Produtos exclusivos Nintendo

Específica

16/12

Kyoto e Pontocho

Lojas não visitadas no dia 13

Opcional

17/12

Osaka

Últimas oportunidades de compra

Opcional

18/12

Shinjuku

Eletrônicos e usados

Média

19/12

Shibuya e Harajuku

Nintendo, Pokémon, mangás e roupas

Alta

20/12

Ginza e Skytree

Uniqlo, Pokémon e Jump Shop

Alta

21/12

DisneySea

Produtos exclusivos Disney

Específica

22/12

Akihabara e Tokyo Station

Games retrô, TCG, animes

Muito alta

23/12

Disneyland

Produtos exclusivos Disney

Específica

24/12

Yokohama e Shinjuku

Alpen, games usados e eletrônicos

Alta

25/12

Odaiba

Gundam e produtos geeks

Média

26/12

Monte Fuji

Não priorizaria compras

Baixa

27/12

Asakusa e Ueno

Últimas compras e garimpo

Média

2. Osaka
10/12 — Den Den Town, Namba e Dotonbori
Este provavelmente será um dos melhores dias de compras da sua viagem.

Den Den Town é o equivalente de Osaka a Akihabara. Como o grupo estará hospedado na região, também poderá voltar às lojas em outros dias sem precisar deslocar todo o grupo.

Osaka Manga & Anime Sets 2026! 8 Pilgrimage Places for Otaku
Super Potato, Osaka, Japan | Time Extension
Retro Game Store Reviews: Osaka Edition – Namba Surugaya | The Japan Hobbyist
Melhores lojas de games retrô
ゲーム探偵団 - 大阪市浪速区日本橋/おもちゃ店 | Yahoo!マップ
1. Game Tanteidan (Game Detectives)

Especializada em games antigos. Excelente para procurar consoles japoneses, cartuchos e itens menos comuns.

5-7-18 Nipponbashi
Google Maps

去趣 - <大阪>兩天一夜(快散)規劃@跟著旅遊控走
2. Surugaya Osaka Nipponbashi Main Store

Uma opção recomendada. Boa variedade de jogos usados, consoles, figures e colecionáveis.

4-11-3 Nipponbashi · 10h–21h
Google Maps

Super potato Japan | Trip.com Japan
3. Super Potato Ota Road

Game Boy, Super Famicom, Nintendo 64, Sega Saturn e outros consoles clássicos. Imperdível pela experiência, mas compare os preços.

3-8-18 Nipponbashi · 11h–20h durante a semana
Google Maps

まんだらけグランドカオス｜オオサカマニア｜Osaka Metroが届ける大阪のお出かけサイト
4. Mandarake Grand Chaos

Excelente para mangás antigos, brinquedos vintage, cards e colecionáveis. Tem seis andares.

4-12-6 Nipponbashi · 12h–20h
Google Maps

大阪のおもちゃ屋＆模型店を巡って2025 ～ まんだらけに空想的機械館！ 6年ぶりのオタロード - おもちゃ屋＆ホビーショップ散策
5. Sofmap Namba

Eletrônicos, videogames, acessórios, figures e produtos de informática.

3-6-18 Nipponbashi · 11h–20h
Google Maps

Os endereços e horários dessas lojas constam em guias atualizados em 2026. A Surugaya também abriu uma nova unidade em Den Den Town em outubro de 2026, que vale procurar durante a caminhada. 

OTAKU COMPASS
+2

Ordem sugerida na região
Use two fingers to move the mapUse ⌘ + scroll to zoom the map
Reserve aproximadamente 2 a 4 horas para garimpar com calma. Se não der tempo no primeiro dia, divida as lojas entre os dias em Osaka.

Mangás, animes e TCG na mesma região
Loja

O que procurar

Animate Osaka Nipponbashi

Mangás novos e produtos oficiais

Lashinbang

Figures e produtos de anime usados

K-BOOKS

Colecionáveis de personagens

Mandarake

Mangás antigos e raridades

Dragon Star

Pokémon e One Piece TCG

Card Lab

Cards avulsos e boosters

Joshin Super Kids Land

Gunpla e kits de montagem

BOOKOFF

Mangás usados, jogos e boxes

Compras convencionais em Namba
Aproveite também:

Bic Camera Namba: AirPods Pro, carregadores, acessórios Apple e eletrônicos.

Uniqlo Shinsaibashi: Heattech, camisetas, calças e roupas casuais.

Don Quijote Dotonbori: doces, cosméticos e lembranças.


11/12 — Umeda
Nesse dia, concentre as compras nas proximidades da Osaka Station.

Loja

O que comprar

Pokémon Center Osaka

TCG, pelúcias e exclusivos

Nintendo Osaka

Produtos oficiais Nintendo

Yodobashi Camera Multimedia Umeda

Eletrônicos e acessórios gamer

LINKS UMEDA

Roupas e acessórios

O Pokémon Center fica no 13º andar do complexo LUCUA SOUTH, no endereço 3-1-1 Umeda, e funciona normalmente das 10h às 20h. 

Pokémon Center Official Website

Ordem sugerida: Pokémon Center → Nintendo Osaka → Yodobashi Camera → Grand Front Osaka.

Aproveite a Yodobashi para comparar os preços que encontrou na Bic Camera no dia anterior.

12/12 — Shinsekai e Tennoji
Aqui você tem uma oportunidade de procurar produtos fora do circuito mais turístico de Den Den Town.

Super Potato Showacho Branch in Osaka - Ask AI | mindtrip
Super Potato Showacho

Uma unidade menos famosa da rede, interessante para comparar preços e procurar jogos antigos.

Google Maps

Outras opções para procurar na região são BOOKOFF, GEO e lojas de segunda mão. Showacho exige um pequeno deslocamento adicional a partir de Tennoji, portanto não é uma parada obrigatória.

13/12 e 16/12 — Kyoto
Não faria grandes deslocamentos exclusivamente para compras em Kyoto. Entretanto, existe uma região interessante muito próxima do Mercado Nishiki e de Pontocho.

Teramachi e Kawaramachi
Surugaya Kyoto Teramachi-Shop in Kyoto, Kyoto, Japan - Apple Maps
Surugaya Kyoto Teramachi

Minha principal recomendação em Kyoto. O primeiro andar é dedicado a games, o segundo a figures e o terceiro a colecionáveis.

Domingo: 10h–22h · Dias úteis: 12h–22h
Google Maps

A loja fica a aproximadamente três minutos da estação Kyoto-Kawaramachi, segundo seu site oficial. 

中古・新品通販の駿河屋

Outras lojas para aproveitar nas proximidades:

Loja

Especialidade

BOOKOFF Kyoto Sanjo

Mangás usados e games

Animate Kyoto

Mangás e animes

Pokémon Center Kyoto

Produtos oficiais Pokémon

Lashinbang Kyoto

Colecionáveis usados

Melhor dia: 13/12, quando vocês já estarão perto do Mercado Nishiki.

14/12 — Nara
Não reservaria tempo específico para compras em Nara. Caso encontre um BOOKOFF ou GEO no caminho, vale entrar, mas não faria um desvio grande.

Na volta para Osaka, aproveite para revisitar alguma loja de Den Den Town que tenha ficado pendente.

15/12 — Universal Studios Japan
Seu foco deve ser nos produtos exclusivos do parque, especialmente do Super Nintendo World.

Procure a 1-UP Factory e a Mario Motors. Dê preferência a produtos que você não encontrará nas lojas Nintendo de Osaka e Tóquio.

17/12 — Último dia completo em Osaka
Utilize eventuais horários livres para comprar os itens que você pesquisou durante a semana.

Lojas de garimpo fora do centro
Caso você consiga algumas horas livres em Osaka, procure por estas redes:

Rede

Melhor para

HARD OFF

Consoles, eletrônicos e seção JUNK

BOOKOFF SUPER BAZAAR

Games, mangás, roupas e brinquedos

Otakara Soko

Games retrô e colecionáveis

Ojamakan

Jogos e consoles usados

GEO

Jogos e eletrônicos usados

2nd Street

Roupas, acessórios e produtos usados

Outra rede para pesquisar é a Otakara Soko (お宝創庫).

Não escolheria uma unidade distante sem antes verificar o tamanho da loja e se ela realmente possui uma seção de videogames.

3. Tóquio
18/12 — Shinjuku
Como será o dia do Shinkansen, faria apenas compras rápidas, caso sobre tempo.

Yodobashi Camera Shinjuku West

Bic Camera Shinjuku

BOOKOFF Shinjuku

Você terá outra oportunidade de explorar Shinjuku no dia 24.

19/12 — Shibuya, Harajuku e Omotesando
Shibuya PARCO — 6º andar
任天堂「Nintendo FUKUOKA」2025年末　福岡市にオープン　東京・大阪・京都に次ぎ4店舗目　ゲーム体験などできる直営公式ストア｜福岡TNCニュース
Nintendo Tokyo

Produtos oficiais, roupas, decoração, acessórios e itens de franquias Nintendo.

Pokémon Center Shibuya (Shibuya|Other Shopping) - LIVE JAPAN
Pokémon Center Shibuya

TCG, pelúcias e produtos exclusivos. Vale visitar mesmo que já tenha ido ao de Osaka.

6F CYBERSPACE SHIBUYA│感性に響く、ワンアンドオンリーな日本の“聖地”へ feature | 渋谷PARCO-パルコ-
Capcom Store Tokyo

Produtos de Resident Evil, Monster Hunter, Street Fighter e Mega Man.

Shibuya PARCO, Udagawacho: лучшие советы перед посещением - Tripadvisor
Jump Shop

Produtos de One Piece, Dragon Ball, Naruto e outras franquias da Shonen Jump.

Google Maps — Shibuya PARCO

Outras lojas em Shibuya
Loja

O que procurar

Mandarake Shibuya

Mangás, brinquedos antigos e raridades

BOOKOFF Shibuya

Mangás usados e games

ABC-MART Grand Stage

Tênis

Kiddy Land Harajuku

Produtos de personagens

Onitsuka Tiger Omotesando

Tênis japoneses

Ordem sugerida: Kiddy Land → Onitsuka Tiger → Shibuya PARCO → Mandarake → BOOKOFF → ABC-MART.

20/12 — Ginza e Tokyo Skytree
Ginza
The Power of Clothing No.26: Finding safety and a new life in far-away Japan | UNIQLO TODAY | UNIQLO EU
Uniqlo Ginza

Loja de 12 andares. Eu deixaria para finalizar aqui a renovação do seu guarda-roupa, depois de experimentar algumas peças em Osaka.

Google Maps

Outras lojas interessantes:

Loja

Especialidade

GU

Roupas casuais mais econômicas

MUJI Ginza

Roupas e acessórios minimalistas

Itoya

Papelaria japonesa

Bic Camera Yurakucho

Eletrônicos

Tokyo Solamachi — Skytree
Aproveite para visitar as lojas do próprio shopping, sem deslocamentos adicionais:

Pokémon Center Skytree Town.

Jump Shop.

Donguri Republic (Studio Ghibli).

Lojas de personagens e colecionáveis.

Google Maps — Tokyo Solamachi

22/12 — Akihabara e Tokyo Station
O principal dia de compras de games retrô em Tóquio.

Seu roteiro prevê Akihabara no fim da tarde. Como muitas lojas fecham às 20h, sugiro reservar pelo menos três horas para compras, se possível, sem comprometer os demais passeios.

Tokyo Station — Character Street
Aproveite as lojas oficiais antes de ir para Akihabara.

Loja

Produtos

Pokémon Store

Pokémon

Jump Shop

One Piece e outros animes

Kirby Café Store

Produtos Kirby

Donguri Republic

Studio Ghibli

Ultraman World M78

Ultraman

Harry Potter

Produtos temáticos

Google Maps — Tokyo Character Street

Akihabara — lojas de games retrô
駿河屋 秋葉原ゲーム館 | 秋葉原DAYS - 秋葉原のおすすめショップのまとめ
Surugaya Akihabara Game-kan

Minha primeira escolha para pesquisar jogos específicos, consoles, revistas antigas e acessórios.

11h–21h · 3-15-4 Sotokanda, 2º andar
Google Maps

One Day In Akihabara, Tokyo As A Retro Gamer
Trader Main Store

Boa para comparar preços de jogos usados. Nintendo no primeiro andar e PlayStation, Xbox e retrô no segundo.

11h–20h · 4-2-1 Sotokanda
Google Maps

HARD OFF Akihabara

Uma opção para garimpo de eletrônicos. Procure consoles antigos, controles, eletrônicos e produtos JUNK.

Horário de referência: 11h–20h
Google Maps

Retro Game Camp

Especializada em consoles clássicos e cartuchos. A loja informa que testa os jogos comercializados.

11h–20h · 3-14-7 Sotokanda
Google Maps

「アキハバラ＠BEEP、懐かしいレトロPC・中古ゲーム店《第188回》」 :: リユース経済新聞
BEEP

Excelente para raridades, computadores japoneses antigos, arcades e consoles menos convencionais.

12h–20h · SEEKBASE · Fecha às quartas
Google Maps

Super Potato Akihabara Branch | Travel Guide | TravelPal
Super Potato Akihabara

Imperdível pela experiência. Três andares, jogos antigos e arcade retrô no último piso. Não compraria nada caro sem comparar.

11h–20h · 1-11-2 Sotokanda, 3º ao 5º andar
Google Maps

BOOK OFF Akihabara Station-front-Shop - Apple Maps
BOOKOFF Akihabara

Excelente para mangás usados, jogos baratos e garimpo de produtos variados.

Horário de referência: 10h–22h
Google Maps

Atenção: a BEEP mudou de endereço em junho de 2026, e a Surugaya Game-kan mudou em setembro de 2026. Muitos vídeos e guias antigos ainda mostram os endereços anteriores. 

Retro Game Index
+3

Mapa das principais lojas de Akihabara
Use two fingers to move the mapUse ⌘ + scroll to zoom the map
Ordem de prioridade caso tenha pouco tempo
Tempo disponível

Lojas

1 hora

Surugaya e Trader

2 horas

Surugaya, Trader, HARD OFF e Retro Game Camp

3 horas

Acrescente BEEP e Super Potato

4 horas ou mais

Todas, incluindo mangás e TCG

Deixe Surugaya e BOOKOFF para mais tarde, caso necessário, pois normalmente fecham depois das outras.

Lojas de anime em Akihabara
Loja

Especialidade

Mandarake Complex

Colecionáveis e raridades

Animate

Mangás e produtos novos

Kotobukiya

Figures e kits

Lashinbang

Figures usadas

AmiAmi

Figures novas e usadas

Radio Kaikan

Prédio com diversas lojas geeks

Gamers

Produtos de anime

Lojas de TCG em Akihabara
Loja

O que procurar

Card Rush

Cartas avulsas

Hareruya 2

Pokémon TCG

Dragon Star

Pokémon e One Piece

Card Lab

Diversos TCG

Yellow Submarine

Cards e colecionáveis


24/12 — Yokohama e Shinjuku
Yokohama
Como vocês já estarão em Chinatown, pode valer a pena procurar uma unidade do BOOKOFF ou Surugaya na região central de Yokohama, caso sobre tempo.

Não faria um desvio longo, porque Shinjuku também oferece boas oportunidades.

Shinjuku — roupas esportivas e eletrônicos
新宿にできた大注目ショップ「Alpen TOKYO」を探検！ ニューバランス「THE CITY」も十分な品揃え!! (2022年4月15日掲載) - ライブドアニュース
Alpen Tokyo

Loja de referência para roupas esportivas e tênis. Procure New Balance, Asics, Nike, Adidas e Mizuno.

Google Maps


Loja

O que procurar

Alpen Tokyo

Tênis e roupas esportivas

ABC-MART

Tênis casuais

Yodobashi Camera

Eletrônicos

Bic Camera

Eletrônicos e acessórios

BOOKOFF

Mangás e games usados

2nd Street

Roupas usadas de marcas

Ordem sugerida: Alpen Tokyo → ABC-MART → BOOKOFF → Bic Camera → Yodobashi.

25/12 — Odaiba
実物大ユニコーンガンダム立像 THE LIFE-SIZED UNICORN GUNDAM STATUE｜Journeyman(ジャニ)🍑と🥟/元B2Bマーケ兼PRなSE #まとめ職人
The Gundam Base Tokyo

Mesmo que você não seja um grande fã de Gundam, vale conhecer a loja e a estátua gigante do lado de fora.

Google Maps

Aproveite o shopping DiverCity Tokyo Plaza para visitar lojas de personagens, roupas e produtos japoneses.

27/12 — Asakusa e Ueno
Último dia de compras antes da volta.

Aproveite Ameya Yokocho para procurar tênis, roupas, doces e lembranças. Também vale pesquisar lojas de usados próximas a Ueno e Okachimachi.

Se ainda estiver faltando algum game, Akihabara fica próxima de Okachimachi e pode ser revisitada rapidamente.

Eu deixaria esse dia principalmente para finalizar compras e organizar as malas.

4. Regiões extras que valem muito a pena
Estas regiões não estão no seu roteiro. Só visitaria caso você consiga algum tempo livre ou decida se separar do grupo por algumas horas.

まんだらけ(中野店ギャラクシー)。　来ちゃいました(^^♪。 | (^-^)/ たくみのブログ ＜レトロゲームを求めて旅を続ける・・・→ ジャンクハンター(笑) ☆彡＞
Nakano Broadway

Minha principal recomendação extra. Um shopping inteiro voltado para colecionadores, com brinquedos antigos, mangás raros, games e produtos vintage.

Procure especialmente a Mandarake Galaxy, no segundo andar.

Melhor dia: 18 ou 24/12, pela proximidade com Shinjuku.

Google Maps

町田中央通り | ブックオフスキスキ天国
Machida

Região menos turística, interessante para garimpar produtos usados.

Procure o BOOKOFF SUPER BAZAAR Machida Chuo-dori e outras lojas de segunda mão.

Desvantagem: exige um deslocamento maior. Reservaria pelo menos meio dia.

Google Maps

포켓몬부터 산리오까지. 이케부쿠로 선샤인 시티의 캐릭터 상품 전문점 소개
Ikebukuro

Excelente para mangás, animes e colecionáveis. Possui Pokémon Center Mega Tokyo, Animate, K-BOOKS e Super Potato.

Melhor para: produtos de anime e mangás.

Google Maps

Entre essas três regiões, escolheria Nakano Broadway, principalmente pelo seu interesse em produtos antigos e difíceis de encontrar no Brasil.

5. Comparativo das redes de lojas
Loja

Games retrô

Preços

Garimpo

HARD OFF

Excelente

Econômicos a variados

Excelente

BOOKOFF

Bom

Econômicos a variados

Excelente

Otakara Soko

Bom

Geralmente competitivos

Excelente

Surugaya

Excelente

Variados

Excelente

Trader

Muito bom

Competitivos

Muito bom

Ojamakan

Muito bom

Variados

Muito bom

Retro Game Camp

Excelente

Intermediários

Bom

Game Tanteidan

Excelente

Variados

Muito bom

BEEP

Excelente

Dependem da raridade

Excelente

Mandarake

Muito bom

Dependem da raridade

Excelente

Super Potato

Excelente

Tendem a ser elevados

Bom

GEO

Razoável

Competitivos

Bom
`,Vp=`# **Japão 2026: logística, compras e ingressos**

Viagem de 09/12 a 28/12/2026, com Osaka primeiro e Tóquio depois. Airbnbs, ingressos dos parques (USJ, DisneySea e Disneyland) e TeamLab já estão resolvidos. Este documento cruza o roteiro com o calendário de 2026 (09/12 cai numa quarta) e com informações atuais de novembro de 2026\\.

## **1\\. Ajustes no roteiro**

> * **Fuji em 26/12:** é um sábado e já é fim de ano. Se puder, deixe flexível para trocar com o dia livre de Ginza (20/12), caso a previsão esteja ruim.

## **2\\. Prazos para agir agora**

> 1. **Visit Japan Web:** faça o cadastro antes do embarque. Você recebe um QR code para a fila rápida nos aeroportos.  
> 2. **Shibuya Sky (19/12):** os ingressos online abrem 28 dias antes, à meia-noite no horário do Japão, o que daria 21/11 para o seu dia. Uma fonte fala em 2 semanas, então confirme no site oficial. O pôr do sol em dezembro é por volta de 16h30, então escolha um horário um pouco antes. Os horários de pôr do sol esgotam rápido.  
> 3. **Osaka Amazing Pass:** é vendido de 25/03/2026 a 31/03/2027, então não há pressa. Dá para comprar online (agora só em QR code).  
> 4. **Restaurantes:** reserve os de grupo, como Han no Daidokoro Bettei, Gonpachi e Gion Kappa. O Kura Sushi aceita reserva pelo app.

## **3\\. Transporte**

### **Osaka Amazing Pass**

> * Custa ¥3.500 por 1 dia e ¥5.000 por 2 dias. Inclui metrô e ônibus da cidade e compensa se você visitar 3 ou mais atrações pagas no mesmo dia.  
> * USJ e Kaiyukan não entram, e as linhas JR não são cobertas.  
> * Sugestão: concentre Castelo de Osaka, Umeda Sky, Tsutenkaku e Dotonbori em 1 ou 2 dias seguidos, por exemplo 11 e 12/12, e 17/12 (que já tem Umeda Sky). Some o preço das atrações antes de decidir.  
> * Para Kyoto e Nara, use JR ou Kintetsu, que ficam fora do passe.

### **Cartão IC**

> * ICOCA ou Suica funcionam em todo o país. O ICOCA custa ¥2.000, com ¥500 de depósito reembolsável. No iPhone dá para adicionar ao Wallet.

### **Shinkansen Osaka para Tóquio (18/12)**

> * Malas entre 160 e 250 cm (comprimento \\+ largura \\+ altura) exigem reserva de assento com espaço para bagagem. A reserva é gratuita e feita junto com o assento.  
> * Sem a reserva, a multa é de ¥1.000 por mala, e esses assentos acabam rápido.  
> * Alternativa: enviar as malas por takkyubin (Yamato). Entre Tóquio e Kyoto custa cerca de ¥2.500, e a entrega costuma levar um dia. Dá para despachar do Airbnb em Osaka direto para o de Tóquio e viajar só com mochila.

### **Kyoto, Nara e USJ**

> * Saia de Osaka por JR (Kyoto e Nara) ou Kintetsu (Nara). Para o USJ, use a JR Yumesaki Line até Universal City. Chegar antes da abertura faz diferença.

### **Monte Fuji (26/12)**

> * O ônibus direto de Shinjuku é o jeito mais simples: cerca de 2 horas por aproximadamente ¥2.000. Existe também o trem Fuji Excursion.  
> * O Pagode Chureito é gratuito. Em dezembro faz frio, então leve camadas extras, porque Kawaguchiko é bem mais frio que Tóquio.  
> * O teleférico panorâmico tem fechamento planejado de 7 a 18 de dezembro de 2026, o que não pega o seu dia. Confira no site do teleférico, porque paradas de manutenção podem mudar.  
> * Para chegar ao Chureito às 8h30, é preciso sair de Tóquio muito cedo (ônibus por volta de 6h). Reserve a ida e a volta e anote o último ônibus de retorno.

### **Aeroporto de saída (28/12)**

> * O roteiro diz só "Aeroporto de Tóquio". Confirme se é Haneda ou Narita, porque o tempo de deslocamento muda bastante.  
> * Veja o tax-free na seção 5 e chegue com folga.

## **4\\. Ingressos e reservas**

> * **Já resolvidos:** USJ, DisneySea, Disneyland e TeamLab.  
> * **USJ:** veja no app oficial como funciona a entrada no Super Nintendo World (acesso cronometrado) no dia.  
> * **Disney:** baixe o app oficial e veja como pegar horários de atrações populares.  
> * **Shibuya Sky:** veja o item 2 da seção 2\\.  
> * **Umeda Sky, Tsutenkaku e Castelo de Osaka:** entram no Amazing Pass. O Tower Slider do Tsutenkaku tem custo à parte, e não foi confirmado se está incluído.  
> * **Kura Sushi, Gonpachi, Han no Daidokoro Bettei e Gion Kappa:** reserve. Gyukatsu e ramen costumam ter fila sem reserva.  
> * **Hekkerun Coffee & Pudding:** no roteiro está aberto das 9h às 15h, exceto quarta, sábado e domingo. Em 2026, 24 e 25/12 caem na quinta e na sexta, então os dois dias servem, mas vá cedo porque o pudim acaba.

## **5\\. Compras e tax-free (regra nova)**

O sistema mudou em 1º de novembro de 2026\\. Antes o desconto era imediato. Agora você paga o preço com imposto e pede a devolução na alfândega, antes do check-in do voo. A devolução pode ser menor do que antes.

### **Na prática**

> * Leve o passaporte em todas as compras e guarde os recibos organizados por loja.  
> * Não use nem consuma os itens consumíveis, se quiser o reembolso.  
> * Os itens da mesma loja somam para atingir o valor mínimo.  
> * Como é preciso passar pela alfândega antes do check-in, deixe as compras tax-free numa bolsa de fácil acesso, antes de despachar a mala.  
> * Nos primeiros meses podem ocorrer filas, enquanto todos se acostumam. Chegue ao aeroporto bem cedo em 28/12.  
> * O envio direto pela loja para o exterior continua disponível.

### **Onde comprar, segundo o roteiro**

> * **Osaka:** Uniqlo e BIC Camera, Shinsaibashi, Pokémon Center.  
> * **Tóquio:** Uniqlo e Itoya em Ginza; Shibuya Parco (Pokémon Center, Nintendo Tokyo, Capcom); Takeshita e Harajuku; Akihabara.  
> * **Suvenires e drogaria:** Don Quijote e Daiso.

> 

## **6\\. Fim de ano**

> * **Tsukiji (25/12):** o mercado externo pediu que grupos guiados evitem dezembro por causa do excesso de gente. Vá bem cedo (8h às 10h, como o próprio roteiro sugere) e tenha um plano B.  
> * **Ameyoko:** as compras de fim de ano começam por volta de 28/12, então em 27/12 o lugar já deve estar mais cheio.  
> * Como o Natal cai numa sexta (25/12), espere mais gente nas atrações e nos restaurantes.

## **7\\. Clima, dinheiro e itens úteis**

> * **Dinheiro:** leve algum yen em espécie. Fora das grandes cidades o Japão ainda usa bastante dinheiro.  
> * **Gion:** respeite as regras locais de fotografia nas vielas privadas.

## **Fontes**

> * [Japan's Tax-Free Shopping Reform from November 2026](https://www.gltjp.com/en/article/item/21542/)  
> * [Japan.travel: changes to tax-free shopping](https://www.japan.travel/en/ca/news/changes-are-coming-to-japans-tax-free-shopping/)  
> * [Executive Traveller: new tax-free rules](https://www.executivetraveller.com/news/japan-tourist-tax-free-shopping-refund)  
> * [Tokyo Cheapo: tax-free change](https://tokyocheapo.com/shopping-2/japan-tax-free-shopping-change/)  
> * [Travel Classroom: new tax-free guide](https://www.travelclassroom.net/eng/japan-duty-free.html)  
> * [GoAsia: refund method](https://goasia.cc/en/news/japan-tax-free-shopping-refund-method-2026)  
> * [Osaka Amazing Pass: informações oficiais](https://osaka-amazing-pass.com/en/info.html)  
> * [Osaka Amazing Pass vs ICOCA](https://explore.osaka/osaka-amazing-pass-vs-icoca-card/)  
> * [Japan Travel Kit: passes de Osaka](https://www.japan-travel-kit.com/guides/attractions/osaka-attractions-pass)  
> * [Japan Travel: Amazing Pass](https://en.japantravel.com/permalink/71920)  
> * [JRPass: regras de bagagem no Shinkansen](https://www.jrpass.com/blog/shinkansen-luggage-rules-size-limits-oversized-bags-and-reservations-explained)  
> * [Japan Bullet Train: tamanho de bagagem](https://www.japan-bullettrain.com/es/articles/blog/shinkansen-luggage-size)  
> * [JapanTrain: bagagem grande](https://japantrain.net/guide/shinkansen-oversized-baggage)  
> * [Travelynn: bate e volta a Kawaguchiko](https://travelynn.journoportfolio.com/asia/japan/articles/an-easy-day-trip-to-mt-fuji-things-to-do-at-kawaguchiko-japan/)  
> * [JRailPass: Pagode Chureito](https://www.jrailpass.com/blog/chureito-pagoda-travel-guide)  
> * [Tedasuke Lab: bate e volta ao Fuji](https://tedasuke-lab.vercel.app/day-trip-mt-fuji)  
> * [Hidden Japan Gems: roteiro do Fuji](https://hiddenjapan-gems.com/fuji-five-lakes-2-day-itinerary/)  
> * [Magical Trip: guia de sumô](https://www.magical-trip.com/media/tokyo-sumo-grand-tournament-guide-2025-complete-guide-for-foreign-visitors/)  
> * [Magical Trip: visitas a estábulos de sumô](https://www.magical-trip.com/media/experience-authentic-sumo-stable-tours-in-tokyo-exclusive-2025-activities-and-insights/)  
> * [Eventos de dezembro em Tóquio](https://yumemakura.travel.coocan.jp/December.html)  
> * [Malay Mail: Tsukiji no fim de ano](https://www.malaymail.com/news/life/2025/12/19/tokyos-famed-tsukiji-outer-market-urges-tour-groups-to-avoid-december-visits-heres-why/202485)  
> * [Fun Japan: feriados de fim de ano](https://www.fun-japan.jp/en/articles/13863)  
> * [Tabimania: guia do Shibuya Sky](https://tabimaniajapan.com/?p=8438)  
> * [Trvlogue: reserva do Shibuya Sky](https://www.trvlogue.com/en/shibuya-sky-tickets-booking)  
> * [Entrybrief: entrada no Japão](https://entrybrief.com/br-passport/jp/)
`,Da={days:Qp,shoppingDays:Xp,shopping:Zp,logistics:Vp},C=(a,e,n,t,l)=>({name:a,category:e,description:n,note:t,location:l}),Rl={9:[C("Chegada em Osaka","Transporte","Chegada ao Japão à noite e deslocamento para a hospedagem.","Organizar os cartões de transporte e descansar."),C("Hospedagem em Nipponbashi","Hospedagem","Base do grupo em Osaka, próxima à estação Ebisucho.")],10:[C("Doguyasuji","Rua comercial","Galeria de utensílios de cozinha, louças e artigos para restaurantes japoneses."),C("Mercado Kuromon","Mercado","Mercado tradicional de Osaka, com peixes, frutos do mar e lanches."),C("Shinsaibashi","Bairro","Passeio por uma das principais áreas de compras da cidade, com moda, cosméticos e galerias."),C("Dotonbori","Bairro","Canal, letreiros luminosos e gastronomia típica de Osaka; ótimo para passear e jantar.")],11:[C("Castelo de Osaka","Castelo","Monumento histórico cercado por um parque amplo e muralhas.","Verificar cobertura do Osaka Amazing Pass."),C("Umeda","Bairro","Região de Osaka Station, centros comerciais e arquitetura moderna."),C("Umeda Sky Building","Mirante","Observatório elevado com vista panorâmica da cidade.","Verificar condições do Amazing Pass.")],12:[C("Shinsekai","Bairro","Região retrô conhecida pela culinária, letreiros e atmosfera antiga de Osaka."),C("Tsutenkaku","Mirante","Torre histórica de Shinsekai, com vista sobre a região.","Tower Slider pode ter custo à parte."),C("Tennoji","Bairro","Área de parques, comércio, restaurantes e estações de transporte.")],13:[C("Kyoto","Cidade","Bate-volta para a antiga capital japonesa.","Utilizar JR a partir de Osaka."),C("Fushimi Inari","Santuário","Santuário conhecido pelos milhares de portões torii vermelhos ao longo da montanha."),C("Kiyomizudera","Templo","Templo histórico com varanda elevada e vista sobre Kyoto."),C("Mercado Nishiki","Mercado","Corredor gastronômico com produtos locais e especialidades japonesas."),C("Gion","Bairro","Bairro histórico de casas tradicionais e ruas estreitas.","Respeitar as restrições de fotografia nas vielas privadas.")],14:[C("Nara","Cidade","Bate-volta à cidade histórica conhecida por templos e cervos no parque.","JR ou Kintetsu; o passe de Osaka não cobre o trajeto."),C("Dotonbori","Bairro","Retorno a Osaka para aproveitar a gastronomia e a região iluminada à noite.")],15:[C("Universal Studios Japan","Parque temático","Dia dedicado às atrações, shows e áreas temáticas da Universal.","Ingresso resolvido. Verificar acesso cronometrado ao Super Nintendo World no app oficial. Chegar antes da abertura.")],16:[C("Kyoto","Cidade","Segundo bate-volta a Kyoto."),C("Arashiyama","Bairro","Região cênica conhecida pelo bosque de bambu, rio e paisagens montanhosas."),C("Kinkakuji","Templo","O Pavilhão Dourado, famoso por sua arquitetura revestida de ouro junto ao lago."),C("Pontocho","Bairro","Viela tradicional com restaurantes e pequenas construções junto ao rio Kamo.")],17:[C("Katsuoji","Templo","Templo nas montanhas de Minoh conhecido pelos darumas, associados à perseverança e sorte."),C("Minoh Falls","Natureza","Trilha arborizada até uma cachoeira na região de Minoh."),C("Osaka Castle Illuminage","Evento","Iluminação sazonal no entorno do Castelo de Osaka.","Conferir horário e necessidade de ingresso.")],18:[C("Shinkansen para Tóquio","Transporte","Viagem de trem-bala de Osaka para Tóquio.","Malas grandes podem exigir assento com espaço reservado; considerar envio de bagagens."),C("Hospedagem em Tóquio","Hospedagem","Base do grupo na região de Kagurazaka."),C("Shinjuku","Bairro","Distrito de vida urbana, lojas, restaurantes e estações movimentadas.")],19:[C("Shibuya","Bairro","Região do famoso cruzamento, moda, restaurantes e cultura urbana."),C("Shibuya Sky","Mirante","Observatório panorâmico sobre a cidade; o pôr do sol é uma opção popular.","Reserva a confirmar; conferir disponibilidade."),C("Harajuku","Bairro","Moda, cultura jovem, lojas de personagens e a famosa Takeshita Street."),C("Omotesando","Bairro","Avenida arborizada conhecida por boutiques, arquitetura e cafés.")],20:[C("Ginza","Bairro","Região de compras que reúne lojas de departamento, moda, papelaria e gastronomia."),C("Tokyo Skytree","Mirante","Torre de observação junto ao complexo comercial Tokyo Solamachi.")],21:[C("Tokyo DisneySea","Parque temático","Parque Disney inspirado em portos e aventuras marítimas.","Ingresso resolvido; usar o aplicativo oficial para horários e atrações.")],22:[C("Hekkerun Coffee & Pudding","Café","Café japonês tradicional conhecido pelo pudim.","Chegar cedo: o pudim pode acabar. Horário de referência: 9h–15h; confirmar funcionamento."),C("Tokyo Station","Estação","Estação central com arquitetura histórica e galerias comerciais, incluindo Character Street."),C("Akasaka","Bairro","Região de cafés, restaurantes e atrações temáticas de Harry Potter."),C("Akihabara","Bairro","Polo de tecnologia, games retrô, anime, mangás e cultura geek."),C("Roppongi","Bairro","Distrito de museus, gastronomia e vida noturna.")],23:[C("Tokyo Disneyland","Parque temático","Parque clássico da Disney, com castelo, atrações e apresentações.","Ingresso resolvido; usar o aplicativo oficial.")],24:[C("Yokohama Chinatown","Bairro","Uma das principais Chinatowns do Japão, com restaurantes, lanches e comércio.",void 0,"Yokohama"),C("Shinjuku","Bairro","Retorno a Tóquio para aproveitar lojas, restaurantes e a região central.",void 0,"Tóquio")],25:[C("Mercado Tsukiji","Mercado","Mercado externo de Tóquio, ideal para experimentar frutos do mar e produtos japoneses.","Ir cedo, de preferência entre 8h e 10h, por causa do movimento de fim de ano."),C("teamLab Planets","Experiência imersiva","Instalações de arte digital e ambientes interativos.","Ingresso resolvido; confira o horário reservado."),C("Odaiba","Bairro","Ilha artificial com passeios à beira-mar, centros comerciais e atrações modernas.")],26:[C("Monte Fuji","Natureza","Dia dedicado à região da montanha mais emblemática do Japão.","Conferir previsão, reservar ida e volta e levar camadas extras."),C("Pagode Chureito","Mirante","Pagode com vista clássica do Monte Fuji quando o céu está aberto.","Visita prevista cedo; transporte a confirmar."),C("Kawaguchiko","Natureza","Região lacustre com vistas do Fuji e opções de passeio."),C("Teleférico panorâmico","Mirante","Possibilidade de contemplar a região de Kawaguchiko de cima.","Conferir operação no dia.")],27:[C("Asakusa","Bairro","Região tradicional de Tóquio, com templos, comércio e ruas históricas."),C("Fabricação de anel","Experiência","Atividade de criação de anéis personalizados.","13h · compromisso do roteiro."),C("Ameya Yokocho","Mercado","Mercado de rua entre Ueno e Okachimachi, com comida, roupas e lembranças.","Pode estar mais movimentado no fim do ano.")],28:[C("Aeroporto de Tóquio","Transporte","Deslocamento para o aeroporto e procedimentos de embarque.","Confirmar Haneda ou Narita e chegar com folga para os procedimentos tax-free."),C("Retorno ao Brasil","Transporte","Encerramento da viagem e embarque de retorno.")]},Jp={9:"Prepare o cartão ICOCA ou Suica e organize os documentos.",10:"As compras são opcionais; aproveitem os bairros já previstos e comparem preços.",11:"Somem os valores das atrações antes de decidir pelo Amazing Pass.",12:"Confiram se atividades extras, como Tower Slider, estão incluídas no passe.",13:"Respeitem a etiqueta de fotografia em Gion. Reservem refeições para oito pessoas quando possível.",14:"Confiram a linha e o último trem de retorno a Osaka.",15:"Cheguem antes da abertura e consultem o aplicativo do parque.",16:"Planejem a volta de Kyoto com atenção ao último trem.",17:"Roupas confortáveis e quentes para a trilha; confirmem horário da iluminação.",18:"Confiram a regra de bagagem do Shinkansen antes do embarque.",19:"Confirmem a reserva do Shibuya Sky. Pôr do sol por volta de 16h30, segundo o guia.",20:"Aproveitem Ginza e Solamachi sem desviar dos passeios.",21:"Consultem o aplicativo Disney e os horários reservados.",22:"Cheguem cedo ao café; parte do comércio de Akihabara fecha à noite.",23:"Consultem o aplicativo Disney e os horários reservados.",24:"Verifiquem o trajeto de volta de Yokohama e aproveitem Shinjuku.",25:"Mercado cedo e atenção ao ingresso reservado do teamLab.",26:"Reservem transporte, confiram previsão do tempo e levem roupas extras. Não alteramos o dia do roteiro.",27:"Atenção ao compromisso de fabricação de anel às 13h e ao movimento de fim de ano.",28:"Deixem as compras tax-free acessíveis e confirmem o aeroporto com antecedência."},E=(a,e,n,t,l)=>({name:a,category:e,region:n,days:t,description:l}),Et=[E("Game Tanteidan","Games retrô","Nipponbashi, Osaka",[10,17],"Cartuchos, consoles japoneses e jogos clássicos."),E("Surugaya Osaka Nipponbashi","Games retrô","Den Den Town, Osaka",[10,17],"Jogos usados, consoles, figures e colecionáveis."),E("Super Potato Ota Road","Games retrô","Den Den Town, Osaka",[10,17],"Game Boy, Super Famicom, Nintendo 64 e outras raridades."),E("Super Potato Showacho","Games retrô","Tennoji / Showacho, Osaka",[12],"Garimpo de games usados; desvio opcional."),E("Surugaya Kyoto Teramachi","Games retrô","Teramachi, Kyoto",[13,16],"Games, figures e colecionáveis."),E("Surugaya Akihabara Game-kan","Games retrô","Akihabara, Tóquio",[22],"Jogos, consoles e acessórios retrô."),E("Trader","Games retrô","Akihabara, Tóquio",[22],"Games usados e comparação de preços."),E("HARD OFF","Games retrô","Akihabara / Osaka",[10,17,22],"Consoles, eletrônicos usados e itens JUNK."),E("Retro Game Camp","Games retrô","Akihabara, Tóquio",[22],"Cartuchos e consoles clássicos."),E("BEEP","Games retrô","Akihabara, Tóquio",[22],"Raridades, arcades e computadores antigos."),E("Super Potato Akihabara","Games retrô","Akihabara, Tóquio",[22],"Games clássicos e arcade retrô."),E("BOOKOFF","Games retrô","Osaka, Kyoto e Tóquio",[10,12,13,14,16,17,18,19,22,24,27],"Jogos, mangás e livros usados. Busquem a unidade próxima."),E("Bic Camera","Tecnologia","Namba, Shinjuku e Yurakucho",[10,18,20,24],"Celulares, áudio, câmeras, informática e acessórios."),E("Yodobashi Camera","Tecnologia","Umeda, Shinjuku e Akihabara",[11,18,22,24],"Eletrônicos, câmeras, carregadores e acessórios."),E("Sofmap","Tecnologia","Namba / Akihabara",[10,22],"Computadores, eletrônicos, games e acessórios."),E("Apple","Tecnologia","Shinsaibashi, Ginza, Shibuya e Shinjuku",[10,18,19,20,24],"Produtos Apple e acessórios; conferir a unidade mais próxima."),E("Joshin Super Kids Land","Tecnologia","Nipponbashi, Osaka",[10],"Hobby, modelismo, eletrônicos e kits."),E("Pokémon Center / Pokémon Store","Anime e TCG","Umeda, Kyoto, Shibuya, Skytree e Tokyo Station",[11,13,16,19,20,22],"Produtos oficiais, pelúcias, cards e exclusivos."),E("Nintendo Osaka / Nintendo Tokyo","Anime e TCG","Umeda e Shibuya PARCO",[11,19],"Produtos oficiais e exclusivos de franquias Nintendo."),E("Jump Shop","Anime e TCG","Shibuya, Skytree e Tokyo Station",[19,20,22],"Produtos de One Piece, Dragon Ball e outras franquias."),E("Animate","Anime e TCG","Nipponbashi, Kyoto e Akihabara",[10,13,16,22],"Mangás novos, figures e produtos oficiais."),E("Mandarake","Anime e TCG","Nipponbashi, Shibuya e Akihabara",[10,19,22],"Mangás antigos e itens colecionáveis."),E("Dragon Star / Card Lab","Anime e TCG","Nipponbashi e Akihabara",[10,22],"Cartas avulsas, boosters e outros produtos TCG."),E("Card Rush / Hareruya 2","Anime e TCG","Akihabara",[22],"Cartas Pokémon e outros TCG."),E("Capcom Store Tokyo","Anime e TCG","Shibuya PARCO",[19],"Produtos oficiais de franquias Capcom."),E("The Gundam Base Tokyo","Anime e TCG","Odaiba",[25],"Kits Gunpla e produtos de Gundam."),E("Lashinbang / K-BOOKS","Anime e TCG","Nipponbashi, Kyoto e Akihabara",[10,13,16,22],"Colecionáveis e produtos de personagens usados."),E("Kiddy Land","Presentes e variedades","Harajuku",[19],"Presentes, personagens, Sanrio e produtos fofos."),E("Donguri Republic","Presentes e variedades","Skytree / Tokyo Station",[20,22],"Presentes e produtos Studio Ghibli."),E("Daiso","Presentes e variedades","Osaka, Kyoto e Tóquio",[10,11,12,13,16,17,18,19,20,22,24,25,27],"Organizadores, papelaria, itens de viagem, cozinha e lembranças acessíveis."),E("Seria","Presentes e variedades","Lojas de bairro",[10,11,19,20,24,27],"Artigos de variedade, decoração, embalagem e papelaria."),E("Can Do","Presentes e variedades","Osaka e Tóquio",[10,19,20,24,27],"Variedades, itens domésticos e acessórios pequenos."),E("Don Quijote","Presentes e variedades","Dotonbori, Shinjuku, Shibuya e Asakusa",[10,14,17,18,19,24,27],"Variedade de cosméticos, doces, eletrônicos e lembranças."),E("Loft","Beleza e skincare","Umeda, Shibuya e Ginza",[11,19,20],"Maquiagens, skincare, papelaria e produtos de design."),E("@cosme STORE / @cosme TOKYO","Beleza e skincare","Harajuku e grandes centros comerciais",[11,19,20,24],"Cosméticos japoneses, skincare, protetores solares e produtos populares."),E("PLAZA","Beleza e skincare","Centros comerciais de Osaka e Tóquio",[11,19,20,24],"Maquiagem, acessórios, produtos de beleza e presentes."),E("Hands","Beleza e skincare","Umeda, Shibuya e Shinjuku",[11,18,19,24],"Cosméticos, cuidados pessoais, acessórios e utensílios."),E("Matsumoto Kiyoshi","Farmácias","Shinsaibashi, Shibuya, Ginza, Shinjuku e Ueno",[10,19,20,24,27],"Drogaria com skincare, maquiagem, protetor solar e higiene."),E("Sundrug","Farmácias","Namba, Shinjuku e outros bairros",[10,17,18,24],"Cosméticos, cuidados pessoais e produtos de drogaria."),E("Sugi Drug","Farmácias","Osaka e Kyoto",[10,12,13,16,17],"Drogaria, cuidados pessoais e produtos de beleza."),E("Welcia / Cocokara Fine","Farmácias","Osaka e Tóquio",[10,11,19,20,24,27],"Drogarias para comparar produtos de beleza e higiene."),E("Uniqlo","Moda e acessórios","Shinsaibashi, Ginza e grandes centros",[10,11,19,20,24],"Roupas casuais, Heattech e peças básicas."),E("GU","Moda e acessórios","Shinsaibashi, Ginza e Shinjuku",[10,19,20,24],"Moda casual e tendências com preços variados."),E("MUJI","Moda e acessórios","Ginza e centros comerciais",[11,19,20,24],"Roupas, utilidades, papelaria e cuidados pessoais."),E("2nd Street","Moda e acessórios","Osaka, Shibuya e Shinjuku",[10,17,19,24],"Roupas, bolsas e acessórios de segunda mão."),E("ABC-MART Grand Stage","Tênis e esportes","Shinsaibashi, Shibuya e Shinjuku",[10,19,24,27],"Tênis e calçados de diferentes marcas."),E("Onitsuka Tiger","Tênis e esportes","Omotesando / Ginza",[19,20],"Tênis de estilo japonês."),E("Alpen Tokyo","Tênis e esportes","Shinjuku",[18,24],"Tênis, roupas esportivas e equipamentos."),E("Itoya","Papelaria e casa","Ginza",[20],"Papelaria japonesa, cadernos, canetas e presentes."),E("Doguyasuji","Papelaria e casa","Namba, Osaka",[10],"Utensílios de cozinha, louças e artigos de casa."),E("1-UP Factory / Mario Motors","Presentes e variedades","USJ",[15],"Produtos exclusivos do Super Nintendo World."),E("Lojas dos parques Disney","Presentes e variedades","DisneySea / Disneyland",[21,23],"Produtos exclusivos dos parques e lembranças."),E("Otakara Soko / Ojamakan / GEO","Games retrô","Osaka — unidades a consultar",[12,17],"Redes de usados e garimpo; consultem a unidade antes de se deslocar."),E("BOOKOFF SUPER BAZAAR","Games retrô","Osaka / Machida",[17],"Grandes lojas de usados, incluindo games, livros, roupas e brinquedos."),E("AmiAmi / Kotobukiya / Gamers","Anime e TCG","Akihabara",[22],"Figures, colecionáveis, kits e mercadorias de anime."),E("Yellow Submarine","Anime e TCG","Akihabara",[22],"Cards, jogos e colecionáveis."),E("Radio Kaikan","Anime e TCG","Akihabara",[22],"Prédio com várias lojas geek em um só local."),E("Kirby Café Store / Ultraman World M78","Presentes e variedades","Tokyo Character Street",[22],"Produtos oficiais de personagens."),E("Nakano Broadway","Anime e TCG","Nakano, Tóquio",[18,24],"Região extra opcional para mangás, brinquedos vintage e colecionáveis; exige deslocamento."),E("Sanrio","Presentes e variedades","Shibuya, Ginza e outros bairros",[19,20],"Produtos de Hello Kitty, Cinnamoroll, Kuromi e presentes."),E("Shiseido","Beleza e skincare","Ginza e lojas de departamento",[20],"Maquiagem e skincare japonês; procure balcões ou lojas da marca."),E("FANCL","Beleza e skincare","Ginza e grandes centros comerciais",[20,24],"Skincare, limpeza facial e cosméticos."),E("Isetan / Mitsukoshi / Takashimaya","Moda e acessórios","Shinjuku, Ginza e Namba",[10,18,20,24],"Lojas de departamento com moda, bolsas, cosméticos, presentes e alimentação."),E("EDION / LABI Yamada Denki","Tecnologia","Namba e grandes estações de Tóquio",[10,18,22,24],"Eletrodomésticos, eletrônicos, acessórios e tecnologia em geral.")],wc=[...new Set(Et.map(a=>a.category))],wp=[{name:"Han no Daidokoro Bettei",region:"Tóquio",type:"Yakiniku",description:"Churrasco japonês para compartilhar. O roteiro recomenda reserva para o grupo."},{name:"Gonpachi",region:"Tóquio",type:"Restaurante japonês",description:"Opção de refeição em grupo; reservar e confirmar a unidade."},{name:"Gion Kappa",region:"Gion, Kyoto",type:"Izakaya",description:"Comida japonesa em ambiente tradicional. Confirmar disponibilidade para oito pessoas."},{name:"Kura Sushi",region:"Osaka / Tóquio",type:"Sushi",description:"Sushi de esteira; possibilidade de reserva pelo aplicativo."},{name:"Gyukatsu",region:"Osaka / Kyoto / Tóquio",type:"Prato típico",description:"Carne bovina empanada; costuma ter fila sem reserva."},{name:"Ramen",region:"Osaka / Kyoto / Tóquio",type:"Prato típico",description:"Macarrão em caldo japonês; filas podem ocorrer em restaurantes populares."},{name:"Hekkerun Coffee & Pudding",region:"Tóquio",type:"Café e sobremesa",description:"Café e pudim japonês do roteiro de 22/12. Chegar cedo."}],Fp={Início:"M3 10 12 3l9 7v10H15v-6H9v6H3z",Roteiro:"M3 6h18v15H3z M7 3v6 M17 3v6 M3 11h18 M7 15h3 M14 15h3",Compras:"M4 8h16l1 13H3z M8 9V7a4 4 0 018 0v2",Explorar:"M22 12a10 10 0 11-20 0 10 10 0 0120 0z M16 8l-3 5-5 3 3-5z",Mais:"M4 6h16 M4 12h16 M4 18h16"};function Wp({name:a}){return f.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:f.jsx("path",{d:Fp[a]})})}const Os=a=>new Date(Date.UTC(2026,11,a)),Fc=a=>Os(a).toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}),Mu=a=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(a+" Japão"),$p=Number(new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo",day:"numeric"}).format(new Date)),Mi=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date),kl=Mi<"2026-12-09"?9:Mi>"2026-12-28"?28:$p,jn=Math.max(0,Math.ceil((Os(9).getTime()-Date.parse(Mi))/864e5)),Pp={Bairro:"⌂","Parque temático":"★",Mercado:"▤",Transporte:"↗",Templo:"⛩",Santuário:"⛩",Natureza:"♧",Mirante:"◉",Café:"☕",Experiência:"✧","Experiência imersiva":"✧",Hospedagem:"⌂",Castelo:"♜","Rua comercial":"▤",Evento:"✦",Estação:"↗",Cidade:"⌂"};function Gl(a,e){const[n,t]=Sa.useState(()=>{try{return JSON.parse(localStorage.getItem("japan-v1-"+a)||"null")??e}catch{return e}});return Sa.useEffect(()=>{localStorage.setItem("japan-v1-"+a,JSON.stringify(n))},[n,a]),[n,t]}function ql({value:a}){return f.jsx("div",{className:"document",children:a.split(`
`).filter(e=>e.trim()).map((e,n)=>{const t=e.replace(/^>\s*/,"").replace(/\\([.+])/g,"$1").replace(/\*\*/g,"").trim(),l=t.match(/^\*?\s*\[([^\]]+)\]\((https?:[^)]+)\)/);return l?f.jsxs("a",{href:l[2],target:"_blank",rel:"noreferrer",children:[l[1]," ↗"]},n):t.startsWith("#")?f.jsx("h3",{children:t.replace(/^#+\s*/,"")},n):f.jsx("p",{children:t},n)})})}function Ip(){var an;const[a,e]=Sa.useState("Início"),[n,t]=Sa.useState(kl),[l,i]=Sa.useState(!1),[u,o]=Sa.useState("Roteiro"),[s,m]=Sa.useState(""),[g,y]=Sa.useState("Todos"),[h,v]=Gl("theme","dark"),[M,z]=Gl("done",[]),[R,r]=Gl("fav",[]),[c,p]=Gl("notes",[]),[S,T]=Sa.useState(""),[U,j]=Sa.useState(navigator.onLine),[A,$]=Sa.useState("");Sa.useEffect(()=>{document.documentElement.dataset.theme=h},[h]),Sa.useEffect(()=>{const d=()=>j(navigator.onLine);return window.addEventListener("online",d),window.addEventListener("offline",d),()=>{window.removeEventListener("online",d),window.removeEventListener("offline",d)}},[]),Sa.useEffect(()=>{var d;A&&((d=document.getElementById("more-content"))==null||d.scrollIntoView({block:"start"}))},[A]);const N=Da.days.find(d=>d.id===n);Da.shoppingDays.filter(d=>d.days.includes(n));const ra=(d,D,ia)=>ia(D.includes(d)?D.filter(ha=>ha!==d):[...D,d]),ee=d=>{e(d),d==="Início"&&t(kl),i(!1),$(""),m(""),y("Todos"),window.scrollTo(0,0)},re=d=>{t(d),e("Roteiro"),i(!0),o("Roteiro"),window.scrollTo(0,0)},gl=(d,D=!1)=>f.jsxs("section",{className:"hero",children:[f.jsxs("div",{className:"art "+(d.id<18?"osaka":"tokyo"),children:[f.jsx("span",{className:"kanji",children:d.city==="Kyoto"?"京都":d.city==="Monte Fuji"?"富士山":d.id<18?"大阪":"東京"}),f.jsx("div",{className:"sun"}),f.jsx("div",{className:"mountain"}),f.jsx("span",{className:"artlabel",children:"日本 · 2026"})]}),f.jsxs("div",{className:"heroText",children:[f.jsx("small",{children:D?"09 — 28 DE DEZEMBRO":Fc(d.id)}),f.jsx("h1",{children:D?jn?"O Japão nos espera.":Mi>"2026-12-28"?"Memórias do Japão":"Hoje no Japão":d.title}),f.jsx("p",{children:D?"20 dias · 8 viajantes":d.city+" · Dia "+(d.id-8)+" de 20"})]})]}),Tn=d=>f.jsx("div",{className:"timeline",children:Rl[d.id].map((D,ia)=>{const ha=d.id+"-"+D.name;return f.jsxs("article",{className:"activity",children:[f.jsx("button",{className:"check "+(M.includes(ha)?"checked":""),onClick:()=>ra(ha,M,z),"aria-label":"Marcar "+D.name,children:M.includes(ha)?"✓":ia+1}),f.jsxs("div",{className:"activityBody",children:[f.jsxs("span",{className:"badge",children:[Pp[D.category]||"•"," ",D.category]}),f.jsx("strong",{children:D.name}),f.jsx("p",{className:"activityDesc",children:D.description}),D.note&&f.jsxs("p",{className:"activityNote",children:["✦ ",D.note]}),f.jsxs("div",{className:"actions",children:[f.jsx("a",{href:Mu(D.name+" "+(D.location||d.city)),target:"_blank",rel:"noreferrer",children:"↗ Google Maps"}),f.jsxs("button",{onClick:()=>ra(D.name,R,r),children:[R.includes(D.name)?"★":"☆"," Favorito"]})]})]})]},ha)})});Sa.useEffect(()=>{const d=document.querySelector(".dates"),D=d==null?void 0:d.querySelector(".active");d&&D&&(d.scrollLeft+=D.getBoundingClientRect().left-d.getBoundingClientRect().left-d.clientWidth/2+D.clientWidth/2)},[n,a,l]);const O=f.jsx("div",{className:"dates",children:Da.days.map(d=>f.jsxs("button",{className:d.id===n?"active":"",onClick:()=>t(d.id),children:[f.jsx("small",{children:Os(d.id).toLocaleDateString("pt-BR",{weekday:"short",timeZone:"UTC"}).replace(".","")}),f.jsx("b",{children:d.id})]},d.id))}),k=d=>f.jsx("div",{className:"stack",children:d.map(D=>f.jsxs("details",{className:"panel",children:[f.jsx("summary",{children:D.title}),f.jsx(ql,{value:D.body})]},D.title))}),G=(d,D)=>{var ia;return f.jsxs("article",{className:"storeCard",children:[f.jsxs("div",{className:"storeTop",children:[f.jsx("span",{className:"badge",children:d.category}),f.jsx("button",{"aria-label":"Favoritar "+d.name,onClick:()=>ra(d.name,R,r),children:R.includes(d.name)?"★":"☆"})]}),f.jsx("strong",{children:d.name}),f.jsx("small",{children:d.region}),f.jsx("p",{children:d.description}),f.jsxs("div",{className:"actions",children:[f.jsx("a",{href:Mu(d.name+" "+(D?(ia=Da.days.find(ha=>ha.id===D))==null?void 0:ia.city:d.region)),target:"_blank",rel:"noreferrer",children:"↗ Google Maps"}),f.jsx("button",{onClick:()=>ra("store-"+d.name,M,z),children:M.includes("store-"+d.name)?"✓ Visitada":"Marcar visita"})]}),!D&&f.jsxs("small",{children:["Dias sugeridos: ",d.days.map(ha=>ha+"/12").join(" · ")]})]},d.name)},F=(d,D)=>f.jsxs("div",{className:"storeGroups",children:[wc.filter(ia=>d.some(ha=>ha.category===ia)).map(ia=>f.jsxs("details",{className:"panel categoryGroup",open:!!s||g===ia,children:[f.jsxs("summary",{children:[ia,f.jsx("span",{className:"count",children:d.filter(ha=>ha.category===ia).length})]}),d.filter(ha=>ha.category===ia).map(ha=>G(ha,D))]},ia)),d.length===0&&f.jsx("p",{children:"Nenhuma loja encontrada."})]}),la=d=>f.jsxs(f.Fragment,{children:[F(Et.filter(D=>D.days.includes(d)),d),k(Da.shoppingDays.filter(D=>D.days.includes(d)))]}),ze=d=>f.jsxs("div",{className:"panel dayTip",children:[f.jsx("b",{children:"✦ Dica do dia"}),f.jsx("p",{children:Jp[d]})]});return f.jsxs(f.Fragment,{children:[f.jsxs("main",{children:[f.jsxs("header",{children:[f.jsxs("div",{children:[f.jsxs("small",{children:[new Date().toLocaleDateString("pt-BR",{timeZone:"Asia/Tokyo",weekday:"long",day:"numeric",month:"long"})," · Japão"]}),f.jsxs("h2",{children:["Japan Trip ",f.jsx("span",{children:"🇯🇵"})]})]}),f.jsx("button",{className:"icon",onClick:()=>v(h==="dark"?"light":"dark"),"aria-label":"Alternar tema",children:h==="dark"?"☀":"☾"})]}),!U&&f.jsx("p",{className:"online",children:"● Offline · guia disponível"}),a==="Início"&&f.jsxs(f.Fragment,{children:[gl(N,!0),f.jsxs("div",{className:"stats",children:[f.jsxs("div",{className:"panel",children:[f.jsx("small",{children:jn?"Contagem regressiva":"Nossa viagem"}),f.jsx("h2",{children:jn?jn+" dias":"Dia "+(kl-8)+"/20"}),f.jsx("small",{children:jn?"Até a chegada":"Explore o roteiro"})]}),f.jsxs("div",{className:"panel",children:[f.jsx("small",{children:"Destino"}),f.jsx("h2",{children:N.city}),f.jsx("small",{children:Fc(N.id)})]})]}),f.jsxs("div",{className:"sectionTitle",children:[f.jsx("h2",{children:"Dias da viagem"}),f.jsxs("button",{onClick:()=>re(kl),children:[jn?"Primeiro dia":"Dia atual"," →"]})]}),O,f.jsxs("div",{className:"sectionTitle",children:[f.jsxs("h2",{children:["Dia ",N.id-8," — ",N.city]}),f.jsx("button",{onClick:()=>re(N.id),children:"Ver dia →"})]}),ze(N.id),Tn(N),Et.some(d=>d.days.includes(N.id))&&f.jsxs(f.Fragment,{children:[f.jsx("h2",{children:"Compras próximas"}),f.jsx("p",{children:"Sugestões opcionais para o grupo."}),la(N.id)]})]}),a==="Roteiro"&&(l?f.jsxs(f.Fragment,{children:[f.jsx("button",{className:"back",onClick:()=>i(!1),children:"← Todos os dias"}),gl(N),O,f.jsx("div",{className:"tabs",children:["Roteiro","Compras","Transporte"].map(d=>f.jsx("button",{className:u===d?"chosen":"",onClick:()=>o(d),children:d},d))}),u==="Roteiro"?f.jsxs(f.Fragment,{children:[ze(N.id),Tn(N)]}):u==="Compras"?f.jsxs(f.Fragment,{children:[f.jsx("p",{children:"Opções próximas, sem alterar os passeios."}),la(N.id)]}):f.jsxs(f.Fragment,{children:[ze(N.id),f.jsx(ql,{value:((an=Da.logistics.split("## **3")[1])==null?void 0:an.split("## **4")[0])||Da.logistics})]}),f.jsxs("div",{className:"sectionTitle",children:[f.jsx("button",{disabled:n===9,onClick:()=>re(n-1),children:"← Dia anterior"}),f.jsx("button",{disabled:n===28,onClick:()=>re(n+1),children:"Próximo dia →"})]})]}):f.jsxs(f.Fragment,{children:[f.jsx("h1",{children:"Nosso roteiro"}),f.jsx("p",{children:"20 dias pelo Japão, na ordem original."}),f.jsx("div",{className:"tabs filters",children:["Todos",...new Set(Da.days.map(d=>d.city))].map(d=>f.jsx("button",{className:g===d?"chosen":"",onClick:()=>y(d),children:d},d))}),Da.days.filter(d=>g==="Todos"||d.city===g).map(d=>f.jsxs("button",{className:"dayCard",onClick:()=>re(d.id),children:[f.jsxs("div",{className:"dayNum",children:[f.jsx("small",{children:"DEZ"}),f.jsx("b",{children:d.id})]}),f.jsxs("div",{children:[f.jsxs("small",{children:["Dia ",d.id-8," · ",d.city]}),f.jsx("strong",{children:d.title}),f.jsxs("small",{children:[Rl[d.id].filter(D=>M.includes(d.id+"-"+D.name)).length,"/",Rl[d.id].length," locais concluídos"]})]}),f.jsx("span",{children:"›"})]},d.id))]})),a==="Compras"&&f.jsxs(f.Fragment,{children:[f.jsx("h1",{children:"Guia de compras"}),f.jsx("p",{children:"Para todos os gostos. Escolham lojas perto do roteiro, sem alterar os passeios do grupo."}),f.jsxs("div",{className:"panel dayTip",children:[f.jsx("b",{children:"✦ Dicas de compras"}),f.jsx("p",{children:"Levem o passaporte, comparem preços e confirmem horários, unidades e condições de tax-free. As lojas são sugestões opcionais."})]}),f.jsx("input",{"aria-label":"Buscar lojas",type:"search",placeholder:"Buscar loja, região ou produto…",value:s,onChange:d=>m(d.target.value)}),f.jsx("div",{className:"tabs filters",children:["Todos",...wc].map(d=>f.jsx("button",{className:g===d?"chosen":"",onClick:()=>y(d),children:d},d))}),F(Et.filter(d=>(g==="Todos"||d.category===g)&&(d.name+" "+d.region+" "+d.description+" "+d.category).toLocaleLowerCase().includes(s.toLocaleLowerCase()))),g==="Todos"&&f.jsxs(f.Fragment,{children:[f.jsx("h2",{children:"Rotas de compras por dia"}),k(Da.shoppingDays.filter(d=>(d.title+d.body).toLocaleLowerCase().includes(s.toLocaleLowerCase()))),f.jsxs("details",{className:"panel",children:[f.jsx("summary",{children:"Guia completo, comparativos e regiões extras"}),f.jsx(ql,{value:Da.shopping})]})]})]}),a==="Explorar"&&f.jsxs(f.Fragment,{children:[f.jsx("h1",{children:"Explore o Japão"}),f.jsx("input",{"aria-label":"Buscar no guia",type:"search",placeholder:"Buscar atrações, lojas ou bairros",value:s,onChange:d=>m(d.target.value)}),Da.days.filter(d=>(d.title+d.city+Rl[d.id].map(D=>D.name+D.category+D.description).join(" ")).toLowerCase().includes(s.toLowerCase())).map(d=>f.jsxs("button",{className:"dayCard",onClick:()=>re(d.id),children:[f.jsxs("div",{children:[f.jsxs("small",{children:[d.city," · ",d.id,"/12"]}),f.jsx("strong",{children:d.title})]}),f.jsx("span",{children:"›"})]},d.id)),s&&F(Et.filter(d=>(d.name+d.region+d.description+d.category).toLowerCase().includes(s.toLowerCase())))]}),a==="Mais"&&f.jsxs(f.Fragment,{children:[f.jsx("h1",{children:"Mais informações"}),["Logística e dicas","Onde comer","Reservas","Favoritos","Checklist","Instalar aplicativo","Hospedagem"].map(d=>f.jsxs("button",{className:"dayCard","aria-expanded":A===d,onClick:()=>$(A===d?"":d),children:[f.jsx("strong",{children:d}),f.jsx("span",{children:A===d?"⌄":"›"})]},d)),f.jsx("div",{id:"more-content"}),A==="Favoritos"&&!R.length&&f.jsx("p",{children:"Toque na estrela de um passeio ou loja para encontrá-lo aqui."}),A==="Logística e dicas"&&f.jsx(ql,{value:Da.logistics}),A==="Onde comer"&&f.jsxs(f.Fragment,{children:[f.jsx("p",{children:"Opções do documento para refeições em grupo; confirmar unidade, horário e disponibilidade."}),wp.map(d=>f.jsxs("article",{className:"storeCard",children:[f.jsx("span",{className:"badge",children:d.type}),f.jsx("strong",{children:d.name}),f.jsx("small",{children:d.region}),f.jsx("p",{children:d.description}),f.jsx("a",{href:Mu(d.name+" "+d.region),target:"_blank",rel:"noreferrer",children:"↗ Google Maps"})]},d.name))]}),A==="Reservas"&&[15,19,21,23,25,27].map(d=>{var D;return f.jsxs("div",{className:"panel",children:[f.jsxs("b",{children:[d,"/12 · ",(D=Da.days.find(ia=>ia.id===d))==null?void 0:D.title]}),f.jsx("p",{children:d===27?"Fabricação de anel · 13h":d===19?"Shibuya Sky · reserva a confirmar":"Ingresso resolvido"})]},d)}),A==="Favoritos"&&R.map(d=>f.jsxs("div",{className:"panel",children:[d," ",f.jsx("button",{onClick:()=>ra(d,R,r),children:"Remover"})]},d)),A==="Checklist"&&f.jsxs(f.Fragment,{children:[f.jsx("form",{onSubmit:d=>{d.preventDefault(),S.trim()&&(p([...c,S.trim()]),T(""))},children:f.jsx("input",{placeholder:"Adicionar item",value:S,onChange:d=>T(d.target.value)})}),["Passaporte","Visit Japan Web","Cartão IC","Ingressos","Carregador","Organizar malas",...c].map((d,D)=>f.jsxs("label",{className:"panel checklist",children:[f.jsx("input",{type:"checkbox",checked:M.includes("list-"+d),onChange:()=>ra("list-"+d,M,z)}),d]},D))]}),A==="Instalar aplicativo"&&f.jsxs("div",{className:"panel",children:[f.jsx("h3",{children:"iPhone"}),f.jsx("p",{children:"Abra no Safari, toque em Compartilhar e depois em Adicionar à Tela de Início."}),f.jsx("h3",{children:"Android"}),f.jsx("p",{children:"Abra no Chrome e escolha Instalar aplicativo no menu. Aguarde o primeiro carregamento completo para uso offline."})]}),A==="Hospedagem"&&f.jsxs("div",{className:"panel",children:[f.jsx("p",{children:"09–18/12 · Osaka · Nipponbashi · estação Ebisucho"}),f.jsx("p",{children:"18–28/12 · Tóquio · Kagurazaka"}),f.jsx("small",{children:"Endereços completos omitidos da versão pública."})]})]})]}),f.jsx("nav",{children:["Início","Roteiro","Compras","Explorar","Mais"].map(d=>f.jsxs("button",{className:a===d?"current":"","aria-current":a===d?"page":void 0,onClick:()=>ee(d),children:[f.jsx(Wp,{name:d}),d]},d))})]})}Lp.createRoot(document.getElementById("root")).render(f.jsx(Ip,{}));"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js"));
