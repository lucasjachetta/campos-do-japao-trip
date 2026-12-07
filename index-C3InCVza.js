(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))t(i);new MutationObserver(i=>{for(const o of i)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&t(l)}).observe(document,{childList:!0,subtree:!0});function n(i){const o={};return i.integrity&&(o.integrity=i.integrity),i.referrerPolicy&&(o.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?o.credentials="include":i.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function t(i){if(i.ep)return;i.ep=!0;const o=n(i);fetch(i.href,o)}})();var tc={exports:{}},Oo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sf=Symbol.for("react.transitional.element"),rf=Symbol.for("react.fragment");function ic(a,e,n){var t=null;if(n!==void 0&&(t=""+n),e.key!==void 0&&(t=""+e.key),"key"in e){n={};for(var i in e)i!=="key"&&(n[i]=e[i])}else n=e;return e=n.ref,{$$typeof:sf,type:a,key:t,ref:e!==void 0?e:null,props:n}}Oo.Fragment=rf;Oo.jsx=ic;Oo.jsxs=ic;tc.exports=Oo;var r=tc.exports,oc={exports:{}},C={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Au=Symbol.for("react.transitional.element"),cf=Symbol.for("react.portal"),df=Symbol.for("react.fragment"),mf=Symbol.for("react.strict_mode"),ff=Symbol.for("react.profiler"),hf=Symbol.for("react.consumer"),pf=Symbol.for("react.context"),gf=Symbol.for("react.forward_ref"),yf=Symbol.for("react.suspense"),vf=Symbol.for("react.memo"),lc=Symbol.for("react.lazy"),Es=Symbol.iterator;function bf(a){return a===null||typeof a!="object"?null:(a=Es&&a[Es]||a["@@iterator"],typeof a=="function"?a:null)}var uc={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},sc=Object.assign,rc={};function tt(a,e,n){this.props=a,this.context=e,this.refs=rc,this.updater=n||uc}tt.prototype.isReactComponent={};tt.prototype.setState=function(a,e){if(typeof a!="object"&&typeof a!="function"&&a!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,e,"setState")};tt.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate")};function cc(){}cc.prototype=tt.prototype;function Ou(a,e,n){this.props=a,this.context=e,this.refs=rc,this.updater=n||uc}var ju=Ou.prototype=new cc;ju.constructor=Ou;sc(ju,tt.prototype);ju.isPureReactComponent=!0;var Ns=Array.isArray,F={H:null,A:null,T:null,S:null,V:null},dc=Object.prototype.hasOwnProperty;function Mu(a,e,n,t,i,o){return n=o.ref,{$$typeof:Au,type:a,key:e,ref:n!==void 0?n:null,props:o}}function Sf(a,e){return Mu(a.type,e,void 0,void 0,void 0,a.props)}function Eu(a){return typeof a=="object"&&a!==null&&a.$$typeof===Au}function Tf(a){var e={"=":"=0",":":"=2"};return"$"+a.replace(/[=:]/g,function(n){return e[n]})}var Ds=/\/+/g;function Xo(a,e){return typeof a=="object"&&a!==null&&a.key!=null?Tf(""+a.key):e.toString(36)}function zs(){}function kf(a){switch(a.status){case"fulfilled":return a.value;case"rejected":throw a.reason;default:switch(typeof a.status=="string"?a.then(zs,zs):(a.status="pending",a.then(function(e){a.status==="pending"&&(a.status="fulfilled",a.value=e)},function(e){a.status==="pending"&&(a.status="rejected",a.reason=e)})),a.status){case"fulfilled":return a.value;case"rejected":throw a.reason}}throw a}function bn(a,e,n,t,i){var o=typeof a;(o==="undefined"||o==="boolean")&&(a=null);var l=!1;if(a===null)l=!0;else switch(o){case"bigint":case"string":case"number":l=!0;break;case"object":switch(a.$$typeof){case Au:case cf:l=!0;break;case lc:return l=a._init,bn(l(a._payload),e,n,t,i)}}if(l)return i=i(a),l=t===""?"."+Xo(a,0):t,Ns(i)?(n="",l!=null&&(n=l.replace(Ds,"$&/")+"/"),bn(i,e,n,"",function(d){return d})):i!=null&&(Eu(i)&&(i=Sf(i,n+(i.key==null||a&&a.key===i.key?"":(""+i.key).replace(Ds,"$&/")+"/")+l)),e.push(i)),1;l=0;var u=t===""?".":t+":";if(Ns(a))for(var s=0;s<a.length;s++)t=a[s],o=u+Xo(t,s),l+=bn(t,e,n,o,i);else if(s=bf(a),typeof s=="function")for(a=s.call(a),s=0;!(t=a.next()).done;)t=t.value,o=u+Xo(t,s++),l+=bn(t,e,n,o,i);else if(o==="object"){if(typeof a.then=="function")return bn(kf(a),e,n,t,i);throw e=String(a),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return l}function yi(a,e,n){if(a==null)return a;var t=[],i=0;return bn(a,t,"","",function(o){return e.call(n,o,i++)}),t}function Af(a){if(a._status===-1){var e=a._result;e=e(),e.then(function(n){(a._status===0||a._status===-1)&&(a._status=1,a._result=n)},function(n){(a._status===0||a._status===-1)&&(a._status=2,a._result=n)}),a._status===-1&&(a._status=0,a._result=e)}if(a._status===1)return a._result.default;throw a._result}var Cs=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)};function Of(){}C.Children={map:yi,forEach:function(a,e,n){yi(a,function(){e.apply(this,arguments)},n)},count:function(a){var e=0;return yi(a,function(){e++}),e},toArray:function(a){return yi(a,function(e){return e})||[]},only:function(a){if(!Eu(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};C.Component=tt;C.Fragment=df;C.Profiler=ff;C.PureComponent=Ou;C.StrictMode=mf;C.Suspense=yf;C.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F;C.__COMPILER_RUNTIME={__proto__:null,c:function(a){return F.H.useMemoCache(a)}};C.cache=function(a){return function(){return a.apply(null,arguments)}};C.cloneElement=function(a,e,n){if(a==null)throw Error("The argument must be a React element, but you passed "+a+".");var t=sc({},a.props),i=a.key,o=void 0;if(e!=null)for(l in e.ref!==void 0&&(o=void 0),e.key!==void 0&&(i=""+e.key),e)!dc.call(e,l)||l==="key"||l==="__self"||l==="__source"||l==="ref"&&e.ref===void 0||(t[l]=e[l]);var l=arguments.length-2;if(l===1)t.children=n;else if(1<l){for(var u=Array(l),s=0;s<l;s++)u[s]=arguments[s+2];t.children=u}return Mu(a.type,i,void 0,void 0,o,t)};C.createContext=function(a){return a={$$typeof:pf,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null},a.Provider=a,a.Consumer={$$typeof:hf,_context:a},a};C.createElement=function(a,e,n){var t,i={},o=null;if(e!=null)for(t in e.key!==void 0&&(o=""+e.key),e)dc.call(e,t)&&t!=="key"&&t!=="__self"&&t!=="__source"&&(i[t]=e[t]);var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){for(var u=Array(l),s=0;s<l;s++)u[s]=arguments[s+2];i.children=u}if(a&&a.defaultProps)for(t in l=a.defaultProps,l)i[t]===void 0&&(i[t]=l[t]);return Mu(a,o,void 0,void 0,null,i)};C.createRef=function(){return{current:null}};C.forwardRef=function(a){return{$$typeof:gf,render:a}};C.isValidElement=Eu;C.lazy=function(a){return{$$typeof:lc,_payload:{_status:-1,_result:a},_init:Af}};C.memo=function(a,e){return{$$typeof:vf,type:a,compare:e===void 0?null:e}};C.startTransition=function(a){var e=F.T,n={};F.T=n;try{var t=a(),i=F.S;i!==null&&i(n,t),typeof t=="object"&&t!==null&&typeof t.then=="function"&&t.then(Of,Cs)}catch(o){Cs(o)}finally{F.T=e}};C.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()};C.use=function(a){return F.H.use(a)};C.useActionState=function(a,e,n){return F.H.useActionState(a,e,n)};C.useCallback=function(a,e){return F.H.useCallback(a,e)};C.useContext=function(a){return F.H.useContext(a)};C.useDebugValue=function(){};C.useDeferredValue=function(a,e){return F.H.useDeferredValue(a,e)};C.useEffect=function(a,e,n){var t=F.H;if(typeof n=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return t.useEffect(a,e)};C.useId=function(){return F.H.useId()};C.useImperativeHandle=function(a,e,n){return F.H.useImperativeHandle(a,e,n)};C.useInsertionEffect=function(a,e){return F.H.useInsertionEffect(a,e)};C.useLayoutEffect=function(a,e){return F.H.useLayoutEffect(a,e)};C.useMemo=function(a,e){return F.H.useMemo(a,e)};C.useOptimistic=function(a,e){return F.H.useOptimistic(a,e)};C.useReducer=function(a,e,n){return F.H.useReducer(a,e,n)};C.useRef=function(a){return F.H.useRef(a)};C.useState=function(a){return F.H.useState(a)};C.useSyncExternalStore=function(a,e,n){return F.H.useSyncExternalStore(a,e,n)};C.useTransition=function(){return F.H.useTransition()};C.version="19.1.0";oc.exports=C;var oa=oc.exports,mc={exports:{}},jo={},fc={exports:{}},hc={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(a){function e(O,G){var R=O.length;O.push(G);a:for(;0<R;){var na=R-1>>>1,da=O[na];if(0<i(da,G))O[na]=G,O[R]=da,R=na;else break a}}function n(O){return O.length===0?null:O[0]}function t(O){if(O.length===0)return null;var G=O[0],R=O.pop();if(R!==G){O[0]=R;a:for(var na=0,da=O.length,hi=da>>>1;na<hi;){var pi=2*(na+1)-1,Qo=O[pi],Je=pi+1,gi=O[Je];if(0>i(Qo,R))Je<da&&0>i(gi,Qo)?(O[na]=gi,O[Je]=R,na=Je):(O[na]=Qo,O[pi]=R,na=pi);else if(Je<da&&0>i(gi,R))O[na]=gi,O[Je]=R,na=Je;else break a}}return G}function i(O,G){var R=O.sortIndex-G.sortIndex;return R!==0?R:O.id-G.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var o=performance;a.unstable_now=function(){return o.now()}}else{var l=Date,u=l.now();a.unstable_now=function(){return l.now()-u}}var s=[],d=[],y=1,g=null,f=3,p=!1,S=!1,A=!1,z=!1,m=typeof setTimeout=="function"?setTimeout:null,c=typeof clearTimeout=="function"?clearTimeout:null,h=typeof setImmediate<"u"?setImmediate:null;function v(O){for(var G=n(d);G!==null;){if(G.callback===null)t(d);else if(G.startTime<=O)t(d),G.sortIndex=G.expirationTime,e(s,G);else break;G=n(d)}}function T(O){if(A=!1,v(O),!S)if(n(s)!==null)S=!0,E||(E=!0,D());else{var G=n(d);G!==null&&Yo(T,G.startTime-O)}}var E=!1,k=-1,M=5,W=-1;function U(){return z?!0:!(a.unstable_now()-W<M)}function Ta(){if(z=!1,E){var O=a.unstable_now();W=O;var G=!0;try{a:{S=!1,A&&(A=!1,c(k),k=-1),p=!0;var R=f;try{e:{for(v(O),g=n(s);g!==null&&!(g.expirationTime>O&&U());){var na=g.callback;if(typeof na=="function"){g.callback=null,f=g.priorityLevel;var da=na(g.expirationTime<=O);if(O=a.unstable_now(),typeof da=="function"){g.callback=da,v(O),G=!0;break e}g===n(s)&&t(s),v(O)}else t(s);g=n(s)}if(g!==null)G=!0;else{var hi=n(d);hi!==null&&Yo(T,hi.startTime-O),G=!1}}break a}finally{g=null,f=R,p=!1}G=void 0}}finally{G?D():E=!1}}}var D;if(typeof h=="function")D=function(){h(Ta)};else if(typeof MessageChannel<"u"){var ea=new MessageChannel,gn=ea.port2;ea.port1.onmessage=Ta,D=function(){gn.postMessage(null)}}else D=function(){m(Ta,0)};function Yo(O,G){k=m(function(){O(a.unstable_now())},G)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(O){O.callback=null},a.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):M=0<O?Math.floor(1e3/O):5},a.unstable_getCurrentPriorityLevel=function(){return f},a.unstable_next=function(O){switch(f){case 1:case 2:case 3:var G=3;break;default:G=f}var R=f;f=G;try{return O()}finally{f=R}},a.unstable_requestPaint=function(){z=!0},a.unstable_runWithPriority=function(O,G){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var R=f;f=O;try{return G()}finally{f=R}},a.unstable_scheduleCallback=function(O,G,R){var na=a.unstable_now();switch(typeof R=="object"&&R!==null?(R=R.delay,R=typeof R=="number"&&0<R?na+R:na):R=na,O){case 1:var da=-1;break;case 2:da=250;break;case 5:da=1073741823;break;case 4:da=1e4;break;default:da=5e3}return da=R+da,O={id:y++,callback:G,priorityLevel:O,startTime:R,expirationTime:da,sortIndex:-1},R>na?(O.sortIndex=R,e(d,O),n(s)===null&&O===n(d)&&(A?(c(k),k=-1):A=!0,Yo(T,R-na))):(O.sortIndex=da,e(s,O),S||p||(S=!0,E||(E=!0,D()))),O},a.unstable_shouldYield=U,a.unstable_wrapCallback=function(O){var G=f;return function(){var R=f;f=G;try{return O.apply(this,arguments)}finally{f=R}}}})(hc);fc.exports=hc;var jf=fc.exports,pc={exports:{}},Oa={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mf=oa;function gc(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Te(){}var Aa={d:{f:Te,r:function(){throw Error(gc(522))},D:Te,C:Te,L:Te,m:Te,X:Te,S:Te,M:Te},p:0,findDOMNode:null},Ef=Symbol.for("react.portal");function Nf(a,e,n){var t=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ef,key:t==null?null:""+t,children:a,containerInfo:e,implementation:n}}var kt=Mf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Mo(a,e){if(a==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Oa.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Aa;Oa.createPortal=function(a,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(gc(299));return Nf(a,e,null,n)};Oa.flushSync=function(a){var e=kt.T,n=Aa.p;try{if(kt.T=null,Aa.p=2,a)return a()}finally{kt.T=e,Aa.p=n,Aa.d.f()}};Oa.preconnect=function(a,e){typeof a=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Aa.d.C(a,e))};Oa.prefetchDNS=function(a){typeof a=="string"&&Aa.d.D(a)};Oa.preinit=function(a,e){if(typeof a=="string"&&e&&typeof e.as=="string"){var n=e.as,t=Mo(n,e.crossOrigin),i=typeof e.integrity=="string"?e.integrity:void 0,o=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?Aa.d.S(a,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:t,integrity:i,fetchPriority:o}):n==="script"&&Aa.d.X(a,{crossOrigin:t,integrity:i,fetchPriority:o,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Oa.preinitModule=function(a,e){if(typeof a=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=Mo(e.as,e.crossOrigin);Aa.d.M(a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Aa.d.M(a)};Oa.preload=function(a,e){if(typeof a=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,t=Mo(n,e.crossOrigin);Aa.d.L(a,n,{crossOrigin:t,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Oa.preloadModule=function(a,e){if(typeof a=="string")if(e){var n=Mo(e.as,e.crossOrigin);Aa.d.m(a,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Aa.d.m(a)};Oa.requestFormReset=function(a){Aa.d.r(a)};Oa.unstable_batchedUpdates=function(a,e){return a(e)};Oa.useFormState=function(a,e,n){return kt.H.useFormState(a,e,n)};Oa.useFormStatus=function(){return kt.H.useHostTransitionStatus()};Oa.version="19.1.0";function yc(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(yc)}catch(a){console.error(a)}}yc(),pc.exports=Oa;var Df=pc.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ca=jf,vc=oa,zf=Df;function b(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function bc(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function Wt(a){var e=a,n=a;if(a.alternate)for(;e.return;)e=e.return;else{a=e;do e=a,e.flags&4098&&(n=e.return),a=e.return;while(a)}return e.tag===3?n:null}function Sc(a){if(a.tag===13){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function xs(a){if(Wt(a)!==a)throw Error(b(188))}function Cf(a){var e=a.alternate;if(!e){if(e=Wt(a),e===null)throw Error(b(188));return e!==a?null:a}for(var n=a,t=e;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(t=i.return,t!==null){n=t;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return xs(i),a;if(o===t)return xs(i),e;o=o.sibling}throw Error(b(188))}if(n.return!==t.return)n=i,t=o;else{for(var l=!1,u=i.child;u;){if(u===n){l=!0,n=i,t=o;break}if(u===t){l=!0,t=i,n=o;break}u=u.sibling}if(!l){for(u=o.child;u;){if(u===n){l=!0,n=o,t=i;break}if(u===t){l=!0,t=o,n=i;break}u=u.sibling}if(!l)throw Error(b(189))}}if(n.alternate!==t)throw Error(b(190))}if(n.tag!==3)throw Error(b(188));return n.stateNode.current===n?a:e}function Tc(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a;for(a=a.child;a!==null;){if(e=Tc(a),e!==null)return e;a=a.sibling}return null}var w=Object.assign,xf=Symbol.for("react.element"),vi=Symbol.for("react.transitional.element"),vt=Symbol.for("react.portal"),An=Symbol.for("react.fragment"),kc=Symbol.for("react.strict_mode"),Ml=Symbol.for("react.profiler"),Uf=Symbol.for("react.provider"),Ac=Symbol.for("react.consumer"),re=Symbol.for("react.context"),Nu=Symbol.for("react.forward_ref"),El=Symbol.for("react.suspense"),Nl=Symbol.for("react.suspense_list"),Du=Symbol.for("react.memo"),Oe=Symbol.for("react.lazy"),Dl=Symbol.for("react.activity"),Rf=Symbol.for("react.memo_cache_sentinel"),Us=Symbol.iterator;function ct(a){return a===null||typeof a!="object"?null:(a=Us&&a[Us]||a["@@iterator"],typeof a=="function"?a:null)}var Gf=Symbol.for("react.client.reference");function zl(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===Gf?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case An:return"Fragment";case Ml:return"Profiler";case kc:return"StrictMode";case El:return"Suspense";case Nl:return"SuspenseList";case Dl:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case vt:return"Portal";case re:return(a.displayName||"Context")+".Provider";case Ac:return(a._context.displayName||"Context")+".Consumer";case Nu:var e=a.render;return a=a.displayName,a||(a=e.displayName||e.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case Du:return e=a.displayName||null,e!==null?e:zl(a.type)||"Memo";case Oe:e=a._payload,a=a._init;try{return zl(a(e))}catch{}}return null}var bt=Array.isArray,N=vc.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_=zf.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ie={pending:!1,data:null,method:null,action:null},Cl=[],On=-1;function te(a){return{current:a}}function pa(a){0>On||(a.current=Cl[On],Cl[On]=null,On--)}function P(a,e){On++,Cl[On]=a.current,a.current=e}var ae=te(null),Bt=te(null),Re=te(null),Zi=te(null);function wi(a,e){switch(P(Re,e),P(Bt,a),P(ae,null),e.nodeType){case 9:case 11:a=(a=e.documentElement)&&(a=a.namespaceURI)?Hr(a):0;break;default:if(a=e.tagName,e=e.namespaceURI)e=Hr(e),a=_m(e,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}pa(ae),P(ae,a)}function Xn(){pa(ae),pa(Bt),pa(Re)}function xl(a){a.memoizedState!==null&&P(Zi,a);var e=ae.current,n=_m(e,a.type);e!==n&&(P(Bt,a),P(ae,n))}function Ji(a){Bt.current===a&&(pa(ae),pa(Bt)),Zi.current===a&&(pa(Zi),wt._currentValue=Ie)}var Ul=Object.prototype.hasOwnProperty,zu=ca.unstable_scheduleCallback,Vo=ca.unstable_cancelCallback,qf=ca.unstable_shouldYield,Bf=ca.unstable_requestPaint,ee=ca.unstable_now,Hf=ca.unstable_getCurrentPriorityLevel,Oc=ca.unstable_ImmediatePriority,jc=ca.unstable_UserBlockingPriority,Fi=ca.unstable_NormalPriority,Kf=ca.unstable_LowPriority,Mc=ca.unstable_IdlePriority,_f=ca.log,Lf=ca.unstable_setDisableYieldValue,$t=null,Ra=null;function ze(a){if(typeof _f=="function"&&Lf(a),Ra&&typeof Ra.setStrictMode=="function")try{Ra.setStrictMode($t,a)}catch{}}var Ga=Math.clz32?Math.clz32:Xf,Yf=Math.log,Qf=Math.LN2;function Xf(a){return a>>>=0,a===0?32:31-(Yf(a)/Qf|0)|0}var bi=256,Si=4194304;function Pe(a){var e=a&42;if(e!==0)return e;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function Eo(a,e,n){var t=a.pendingLanes;if(t===0)return 0;var i=0,o=a.suspendedLanes,l=a.pingedLanes;a=a.warmLanes;var u=t&134217727;return u!==0?(t=u&~o,t!==0?i=Pe(t):(l&=u,l!==0?i=Pe(l):n||(n=u&~a,n!==0&&(i=Pe(n))))):(u=t&~o,u!==0?i=Pe(u):l!==0?i=Pe(l):n||(n=t&~a,n!==0&&(i=Pe(n)))),i===0?0:e!==0&&e!==i&&!(e&o)&&(o=i&-i,n=e&-e,o>=n||o===32&&(n&4194048)!==0)?e:i}function It(a,e){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&e)===0}function Vf(a,e){switch(a){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ec(){var a=bi;return bi<<=1,!(bi&4194048)&&(bi=256),a}function Nc(){var a=Si;return Si<<=1,!(Si&62914560)&&(Si=4194304),a}function Zo(a){for(var e=[],n=0;31>n;n++)e.push(a);return e}function ai(a,e){a.pendingLanes|=e,e!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function Zf(a,e,n,t,i,o){var l=a.pendingLanes;a.pendingLanes=n,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=n,a.entangledLanes&=n,a.errorRecoveryDisabledLanes&=n,a.shellSuspendCounter=0;var u=a.entanglements,s=a.expirationTimes,d=a.hiddenUpdates;for(n=l&~n;0<n;){var y=31-Ga(n),g=1<<y;u[y]=0,s[y]=-1;var f=d[y];if(f!==null)for(d[y]=null,y=0;y<f.length;y++){var p=f[y];p!==null&&(p.lane&=-536870913)}n&=~g}t!==0&&Dc(a,t,0),o!==0&&i===0&&a.tag!==0&&(a.suspendedLanes|=o&~(l&~e))}function Dc(a,e,n){a.pendingLanes|=e,a.suspendedLanes&=~e;var t=31-Ga(e);a.entangledLanes|=e,a.entanglements[t]=a.entanglements[t]|1073741824|n&4194090}function zc(a,e){var n=a.entangledLanes|=e;for(a=a.entanglements;n;){var t=31-Ga(n),i=1<<t;i&e|a[t]&e&&(a[t]|=e),n&=~i}}function Cu(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function xu(a){return a&=-a,2<a?8<a?a&134217727?32:268435456:8:2}function Cc(){var a=_.p;return a!==0?a:(a=window.event,a===void 0?32:Pm(a.type))}function wf(a,e){var n=_.p;try{return _.p=a,e()}finally{_.p=n}}var Ze=Math.random().toString(36).slice(2),ba="__reactFiber$"+Ze,Na="__reactProps$"+Ze,it="__reactContainer$"+Ze,Rl="__reactEvents$"+Ze,Jf="__reactListeners$"+Ze,Ff="__reactHandles$"+Ze,Rs="__reactResources$"+Ze,ei="__reactMarker$"+Ze;function Uu(a){delete a[ba],delete a[Na],delete a[Rl],delete a[Jf],delete a[Ff]}function jn(a){var e=a[ba];if(e)return e;for(var n=a.parentNode;n;){if(e=n[it]||n[ba]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(a=Lr(a);a!==null;){if(n=a[ba])return n;a=Lr(a)}return e}a=n,n=a.parentNode}return null}function ot(a){if(a=a[ba]||a[it]){var e=a.tag;if(e===5||e===6||e===13||e===26||e===27||e===3)return a}return null}function St(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a.stateNode;throw Error(b(33))}function Gn(a){var e=a[Rs];return e||(e=a[Rs]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function fa(a){a[ei]=!0}var xc=new Set,Uc={};function mn(a,e){Vn(a,e),Vn(a+"Capture",e)}function Vn(a,e){for(Uc[a]=e,a=0;a<e.length;a++)xc.add(e[a])}var Pf=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Gs={},qs={};function Wf(a){return Ul.call(qs,a)?!0:Ul.call(Gs,a)?!1:Pf.test(a)?qs[a]=!0:(Gs[a]=!0,!1)}function Ui(a,e,n){if(Wf(e))if(n===null)a.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":a.removeAttribute(e);return;case"boolean":var t=e.toLowerCase().slice(0,5);if(t!=="data-"&&t!=="aria-"){a.removeAttribute(e);return}}a.setAttribute(e,""+n)}}function Ti(a,e,n){if(n===null)a.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttribute(e,""+n)}}function oe(a,e,n,t){if(t===null)a.removeAttribute(n);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(n);return}a.setAttributeNS(e,n,""+t)}}var wo,Bs;function Sn(a){if(wo===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);wo=e&&e[1]||"",Bs=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+wo+a+Bs}var Jo=!1;function Fo(a,e){if(!a||Jo)return"";Jo=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var t={DetermineComponentFrameRoot:function(){try{if(e){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(p){var f=p}Reflect.construct(a,[],g)}else{try{g.call()}catch(p){f=p}a.call(g.prototype)}}else{try{throw Error()}catch(p){f=p}(g=a())&&typeof g.catch=="function"&&g.catch(function(){})}}catch(p){if(p&&f&&typeof p.stack=="string")return[p.stack,f.stack]}return[null,null]}};t.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(t.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(t.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=t.DetermineComponentFrameRoot(),l=o[0],u=o[1];if(l&&u){var s=l.split(`
`),d=u.split(`
`);for(i=t=0;t<s.length&&!s[t].includes("DetermineComponentFrameRoot");)t++;for(;i<d.length&&!d[i].includes("DetermineComponentFrameRoot");)i++;if(t===s.length||i===d.length)for(t=s.length-1,i=d.length-1;1<=t&&0<=i&&s[t]!==d[i];)i--;for(;1<=t&&0<=i;t--,i--)if(s[t]!==d[i]){if(t!==1||i!==1)do if(t--,i--,0>i||s[t]!==d[i]){var y=`
`+s[t].replace(" at new "," at ");return a.displayName&&y.includes("<anonymous>")&&(y=y.replace("<anonymous>",a.displayName)),y}while(1<=t&&0<=i);break}}}finally{Jo=!1,Error.prepareStackTrace=n}return(n=a?a.displayName||a.name:"")?Sn(n):""}function $f(a){switch(a.tag){case 26:case 27:case 5:return Sn(a.type);case 16:return Sn("Lazy");case 13:return Sn("Suspense");case 19:return Sn("SuspenseList");case 0:case 15:return Fo(a.type,!1);case 11:return Fo(a.type.render,!1);case 1:return Fo(a.type,!0);case 31:return Sn("Activity");default:return""}}function Hs(a){try{var e="";do e+=$f(a),a=a.return;while(a);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function _a(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function Rc(a){var e=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function If(a){var e=Rc(a)?"checked":"value",n=Object.getOwnPropertyDescriptor(a.constructor.prototype,e),t=""+a[e];if(!a.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,o=n.set;return Object.defineProperty(a,e,{configurable:!0,get:function(){return i.call(this)},set:function(l){t=""+l,o.call(this,l)}}),Object.defineProperty(a,e,{enumerable:n.enumerable}),{getValue:function(){return t},setValue:function(l){t=""+l},stopTracking:function(){a._valueTracker=null,delete a[e]}}}}function Pi(a){a._valueTracker||(a._valueTracker=If(a))}function Gc(a){if(!a)return!1;var e=a._valueTracker;if(!e)return!0;var n=e.getValue(),t="";return a&&(t=Rc(a)?a.checked?"true":"false":a.value),a=t,a!==n?(e.setValue(a),!0):!1}function Wi(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var ah=/[\n"\\]/g;function Qa(a){return a.replace(ah,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Gl(a,e,n,t,i,o,l,u){a.name="",l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"?a.type=l:a.removeAttribute("type"),e!=null?l==="number"?(e===0&&a.value===""||a.value!=e)&&(a.value=""+_a(e)):a.value!==""+_a(e)&&(a.value=""+_a(e)):l!=="submit"&&l!=="reset"||a.removeAttribute("value"),e!=null?ql(a,l,_a(e)):n!=null?ql(a,l,_a(n)):t!=null&&a.removeAttribute("value"),i==null&&o!=null&&(a.defaultChecked=!!o),i!=null&&(a.checked=i&&typeof i!="function"&&typeof i!="symbol"),u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"?a.name=""+_a(u):a.removeAttribute("name")}function qc(a,e,n,t,i,o,l,u){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(a.type=o),e!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||e!=null))return;n=n!=null?""+_a(n):"",e=e!=null?""+_a(e):n,u||e===a.value||(a.value=e),a.defaultValue=e}t=t??i,t=typeof t!="function"&&typeof t!="symbol"&&!!t,a.checked=u?a.checked:!!t,a.defaultChecked=!!t,l!=null&&typeof l!="function"&&typeof l!="symbol"&&typeof l!="boolean"&&(a.name=l)}function ql(a,e,n){e==="number"&&Wi(a.ownerDocument)===a||a.defaultValue===""+n||(a.defaultValue=""+n)}function qn(a,e,n,t){if(a=a.options,e){e={};for(var i=0;i<n.length;i++)e["$"+n[i]]=!0;for(n=0;n<a.length;n++)i=e.hasOwnProperty("$"+a[n].value),a[n].selected!==i&&(a[n].selected=i),i&&t&&(a[n].defaultSelected=!0)}else{for(n=""+_a(n),e=null,i=0;i<a.length;i++){if(a[i].value===n){a[i].selected=!0,t&&(a[i].defaultSelected=!0);return}e!==null||a[i].disabled||(e=a[i])}e!==null&&(e.selected=!0)}}function Bc(a,e,n){if(e!=null&&(e=""+_a(e),e!==a.value&&(a.value=e),n==null)){a.defaultValue!==e&&(a.defaultValue=e);return}a.defaultValue=n!=null?""+_a(n):""}function Hc(a,e,n,t){if(e==null){if(t!=null){if(n!=null)throw Error(b(92));if(bt(t)){if(1<t.length)throw Error(b(93));t=t[0]}n=t}n==null&&(n=""),e=n}n=_a(e),a.defaultValue=n,t=a.textContent,t===n&&t!==""&&t!==null&&(a.value=t)}function Zn(a,e){if(e){var n=a.firstChild;if(n&&n===a.lastChild&&n.nodeType===3){n.nodeValue=e;return}}a.textContent=e}var eh=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ks(a,e,n){var t=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?t?a.setProperty(e,""):e==="float"?a.cssFloat="":a[e]="":t?a.setProperty(e,n):typeof n!="number"||n===0||eh.has(e)?e==="float"?a.cssFloat=n:a[e]=(""+n).trim():a[e]=n+"px"}function Kc(a,e,n){if(e!=null&&typeof e!="object")throw Error(b(62));if(a=a.style,n!=null){for(var t in n)!n.hasOwnProperty(t)||e!=null&&e.hasOwnProperty(t)||(t.indexOf("--")===0?a.setProperty(t,""):t==="float"?a.cssFloat="":a[t]="");for(var i in e)t=e[i],e.hasOwnProperty(i)&&n[i]!==t&&Ks(a,i,t)}else for(var o in e)e.hasOwnProperty(o)&&Ks(a,o,e[o])}function Ru(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var nh=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),th=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Ri(a){return th.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}var Bl=null;function Gu(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var Mn=null,Bn=null;function _s(a){var e=ot(a);if(e&&(a=e.stateNode)){var n=a[Na]||null;a:switch(a=e.stateNode,e.type){case"input":if(Gl(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=a;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Qa(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var t=n[e];if(t!==a&&t.form===a.form){var i=t[Na]||null;if(!i)throw Error(b(90));Gl(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<n.length;e++)t=n[e],t.form===a.form&&Gc(t)}break a;case"textarea":Bc(a,n.value,n.defaultValue);break a;case"select":e=n.value,e!=null&&qn(a,!!n.multiple,e,!1)}}}var Po=!1;function _c(a,e,n){if(Po)return a(e,n);Po=!0;try{var t=a(e);return t}finally{if(Po=!1,(Mn!==null||Bn!==null)&&(Bo(),Mn&&(e=Mn,a=Bn,Bn=Mn=null,_s(e),a)))for(e=0;e<a.length;e++)_s(a[e])}}function Ht(a,e){var n=a.stateNode;if(n===null)return null;var t=n[Na]||null;if(t===null)return null;n=t[e];a:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(t=!t.disabled)||(a=a.type,t=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!t;break a;default:a=!1}if(a)return null;if(n&&typeof n!="function")throw Error(b(231,e,typeof n));return n}var ge=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Hl=!1;if(ge)try{var dt={};Object.defineProperty(dt,"passive",{get:function(){Hl=!0}}),window.addEventListener("test",dt,dt),window.removeEventListener("test",dt,dt)}catch{Hl=!1}var Ce=null,qu=null,Gi=null;function Lc(){if(Gi)return Gi;var a,e=qu,n=e.length,t,i="value"in Ce?Ce.value:Ce.textContent,o=i.length;for(a=0;a<n&&e[a]===i[a];a++);var l=n-a;for(t=1;t<=l&&e[n-t]===i[o-t];t++);return Gi=i.slice(a,1<t?1-t:void 0)}function qi(a){var e=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&e===13&&(a=13)):a=e,a===10&&(a=13),32<=a||a===13?a:0}function ki(){return!0}function Ls(){return!1}function Da(a){function e(n,t,i,o,l){this._reactName=n,this._targetInst=i,this.type=t,this.nativeEvent=o,this.target=l,this.currentTarget=null;for(var u in a)a.hasOwnProperty(u)&&(n=a[u],this[u]=n?n(o):o[u]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?ki:Ls,this.isPropagationStopped=Ls,this}return w(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ki)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ki)},persist:function(){},isPersistent:ki}),e}var fn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},No=Da(fn),ni=w({},fn,{view:0,detail:0}),ih=Da(ni),Wo,$o,mt,Do=w({},ni,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Bu,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==mt&&(mt&&a.type==="mousemove"?(Wo=a.screenX-mt.screenX,$o=a.screenY-mt.screenY):$o=Wo=0,mt=a),Wo)},movementY:function(a){return"movementY"in a?a.movementY:$o}}),Ys=Da(Do),oh=w({},Do,{dataTransfer:0}),lh=Da(oh),uh=w({},ni,{relatedTarget:0}),Io=Da(uh),sh=w({},fn,{animationName:0,elapsedTime:0,pseudoElement:0}),rh=Da(sh),ch=w({},fn,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),dh=Da(ch),mh=w({},fn,{data:0}),Qs=Da(mh),fh={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hh={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ph={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gh(a){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(a):(a=ph[a])?!!e[a]:!1}function Bu(){return gh}var yh=w({},ni,{key:function(a){if(a.key){var e=fh[a.key]||a.key;if(e!=="Unidentified")return e}return a.type==="keypress"?(a=qi(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?hh[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Bu,charCode:function(a){return a.type==="keypress"?qi(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?qi(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),vh=Da(yh),bh=w({},Do,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xs=Da(bh),Sh=w({},ni,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Bu}),Th=Da(Sh),kh=w({},fn,{propertyName:0,elapsedTime:0,pseudoElement:0}),Ah=Da(kh),Oh=w({},Do,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),jh=Da(Oh),Mh=w({},fn,{newState:0,oldState:0}),Eh=Da(Mh),Nh=[9,13,27,32],Hu=ge&&"CompositionEvent"in window,At=null;ge&&"documentMode"in document&&(At=document.documentMode);var Dh=ge&&"TextEvent"in window&&!At,Yc=ge&&(!Hu||At&&8<At&&11>=At),Vs=" ",Zs=!1;function Qc(a,e){switch(a){case"keyup":return Nh.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Xc(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var En=!1;function zh(a,e){switch(a){case"compositionend":return Xc(e);case"keypress":return e.which!==32?null:(Zs=!0,Vs);case"textInput":return a=e.data,a===Vs&&Zs?null:a;default:return null}}function Ch(a,e){if(En)return a==="compositionend"||!Hu&&Qc(a,e)?(a=Lc(),Gi=qu=Ce=null,En=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Yc&&e.locale!=="ko"?null:e.data;default:return null}}var xh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ws(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e==="input"?!!xh[a.type]:e==="textarea"}function Vc(a,e,n,t){Mn?Bn?Bn.push(t):Bn=[t]:Mn=t,e=go(e,"onChange"),0<e.length&&(n=new No("onChange","change",null,n,t),a.push({event:n,listeners:e}))}var Ot=null,Kt=null;function Uh(a){Bm(a,0)}function zo(a){var e=St(a);if(Gc(e))return a}function Js(a,e){if(a==="change")return e}var Zc=!1;if(ge){var al;if(ge){var el="oninput"in document;if(!el){var Fs=document.createElement("div");Fs.setAttribute("oninput","return;"),el=typeof Fs.oninput=="function"}al=el}else al=!1;Zc=al&&(!document.documentMode||9<document.documentMode)}function Ps(){Ot&&(Ot.detachEvent("onpropertychange",wc),Kt=Ot=null)}function wc(a){if(a.propertyName==="value"&&zo(Kt)){var e=[];Vc(e,Kt,a,Gu(a)),_c(Uh,e)}}function Rh(a,e,n){a==="focusin"?(Ps(),Ot=e,Kt=n,Ot.attachEvent("onpropertychange",wc)):a==="focusout"&&Ps()}function Gh(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return zo(Kt)}function qh(a,e){if(a==="click")return zo(e)}function Bh(a,e){if(a==="input"||a==="change")return zo(e)}function Hh(a,e){return a===e&&(a!==0||1/a===1/e)||a!==a&&e!==e}var Ha=typeof Object.is=="function"?Object.is:Hh;function _t(a,e){if(Ha(a,e))return!0;if(typeof a!="object"||a===null||typeof e!="object"||e===null)return!1;var n=Object.keys(a),t=Object.keys(e);if(n.length!==t.length)return!1;for(t=0;t<n.length;t++){var i=n[t];if(!Ul.call(e,i)||!Ha(a[i],e[i]))return!1}return!0}function Ws(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function $s(a,e){var n=Ws(a);a=0;for(var t;n;){if(n.nodeType===3){if(t=a+n.textContent.length,a<=e&&t>=e)return{node:n,offset:e-a};a=t}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Ws(n)}}function Jc(a,e){return a&&e?a===e?!0:a&&a.nodeType===3?!1:e&&e.nodeType===3?Jc(a,e.parentNode):"contains"in a?a.contains(e):a.compareDocumentPosition?!!(a.compareDocumentPosition(e)&16):!1:!1}function Fc(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var e=Wi(a.document);e instanceof a.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)a=e.contentWindow;else break;e=Wi(a.document)}return e}function Ku(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e&&(e==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||e==="textarea"||a.contentEditable==="true")}var Kh=ge&&"documentMode"in document&&11>=document.documentMode,Nn=null,Kl=null,jt=null,_l=!1;function Is(a,e,n){var t=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;_l||Nn==null||Nn!==Wi(t)||(t=Nn,"selectionStart"in t&&Ku(t)?t={start:t.selectionStart,end:t.selectionEnd}:(t=(t.ownerDocument&&t.ownerDocument.defaultView||window).getSelection(),t={anchorNode:t.anchorNode,anchorOffset:t.anchorOffset,focusNode:t.focusNode,focusOffset:t.focusOffset}),jt&&_t(jt,t)||(jt=t,t=go(Kl,"onSelect"),0<t.length&&(e=new No("onSelect","select",null,e,n),a.push({event:e,listeners:t}),e.target=Nn)))}function Fe(a,e){var n={};return n[a.toLowerCase()]=e.toLowerCase(),n["Webkit"+a]="webkit"+e,n["Moz"+a]="moz"+e,n}var Dn={animationend:Fe("Animation","AnimationEnd"),animationiteration:Fe("Animation","AnimationIteration"),animationstart:Fe("Animation","AnimationStart"),transitionrun:Fe("Transition","TransitionRun"),transitionstart:Fe("Transition","TransitionStart"),transitioncancel:Fe("Transition","TransitionCancel"),transitionend:Fe("Transition","TransitionEnd")},nl={},Pc={};ge&&(Pc=document.createElement("div").style,"AnimationEvent"in window||(delete Dn.animationend.animation,delete Dn.animationiteration.animation,delete Dn.animationstart.animation),"TransitionEvent"in window||delete Dn.transitionend.transition);function hn(a){if(nl[a])return nl[a];if(!Dn[a])return a;var e=Dn[a],n;for(n in e)if(e.hasOwnProperty(n)&&n in Pc)return nl[a]=e[n];return a}var Wc=hn("animationend"),$c=hn("animationiteration"),Ic=hn("animationstart"),_h=hn("transitionrun"),Lh=hn("transitionstart"),Yh=hn("transitioncancel"),ad=hn("transitionend"),ed=new Map,Ll="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ll.push("scrollEnd");function Pa(a,e){ed.set(a,e),mn(e,[a])}var ar=new WeakMap;function Xa(a,e){if(typeof a=="object"&&a!==null){var n=ar.get(a);return n!==void 0?n:(e={value:a,source:e,stack:Hs(e)},ar.set(a,e),e)}return{value:a,source:e,stack:Hs(e)}}var Ka=[],zn=0,_u=0;function Co(){for(var a=zn,e=_u=zn=0;e<a;){var n=Ka[e];Ka[e++]=null;var t=Ka[e];Ka[e++]=null;var i=Ka[e];Ka[e++]=null;var o=Ka[e];if(Ka[e++]=null,t!==null&&i!==null){var l=t.pending;l===null?i.next=i:(i.next=l.next,l.next=i),t.pending=i}o!==0&&nd(n,i,o)}}function xo(a,e,n,t){Ka[zn++]=a,Ka[zn++]=e,Ka[zn++]=n,Ka[zn++]=t,_u|=t,a.lanes|=t,a=a.alternate,a!==null&&(a.lanes|=t)}function Lu(a,e,n,t){return xo(a,e,n,t),$i(a)}function lt(a,e){return xo(a,null,null,e),$i(a)}function nd(a,e,n){a.lanes|=n;var t=a.alternate;t!==null&&(t.lanes|=n);for(var i=!1,o=a.return;o!==null;)o.childLanes|=n,t=o.alternate,t!==null&&(t.childLanes|=n),o.tag===22&&(a=o.stateNode,a===null||a._visibility&1||(i=!0)),a=o,o=o.return;return a.tag===3?(o=a.stateNode,i&&e!==null&&(i=31-Ga(n),a=o.hiddenUpdates,t=a[i],t===null?a[i]=[e]:t.push(e),e.lane=n|536870912),o):null}function $i(a){if(50<Gt)throw Gt=0,su=null,Error(b(185));for(var e=a.return;e!==null;)a=e,e=a.return;return a.tag===3?a.stateNode:null}var Cn={};function Qh(a,e,n,t){this.tag=a,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=t,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ua(a,e,n,t){return new Qh(a,e,n,t)}function Yu(a){return a=a.prototype,!(!a||!a.isReactComponent)}function he(a,e){var n=a.alternate;return n===null?(n=Ua(a.tag,e,a.key,a.mode),n.elementType=a.elementType,n.type=a.type,n.stateNode=a.stateNode,n.alternate=a,a.alternate=n):(n.pendingProps=e,n.type=a.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=a.flags&65011712,n.childLanes=a.childLanes,n.lanes=a.lanes,n.child=a.child,n.memoizedProps=a.memoizedProps,n.memoizedState=a.memoizedState,n.updateQueue=a.updateQueue,e=a.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=a.sibling,n.index=a.index,n.ref=a.ref,n.refCleanup=a.refCleanup,n}function td(a,e){a.flags&=65011714;var n=a.alternate;return n===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,a.type=n.type,e=n.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a}function Bi(a,e,n,t,i,o){var l=0;if(t=a,typeof a=="function")Yu(a)&&(l=1);else if(typeof a=="string")l=Vp(a,n,ae.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case Dl:return a=Ua(31,n,e,i),a.elementType=Dl,a.lanes=o,a;case An:return an(n.children,i,o,e);case kc:l=8,i|=24;break;case Ml:return a=Ua(12,n,e,i|2),a.elementType=Ml,a.lanes=o,a;case El:return a=Ua(13,n,e,i),a.elementType=El,a.lanes=o,a;case Nl:return a=Ua(19,n,e,i),a.elementType=Nl,a.lanes=o,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case Uf:case re:l=10;break a;case Ac:l=9;break a;case Nu:l=11;break a;case Du:l=14;break a;case Oe:l=16,t=null;break a}l=29,n=Error(b(130,a===null?"null":typeof a,"")),t=null}return e=Ua(l,n,e,i),e.elementType=a,e.type=t,e.lanes=o,e}function an(a,e,n,t){return a=Ua(7,a,t,e),a.lanes=n,a}function tl(a,e,n){return a=Ua(6,a,null,e),a.lanes=n,a}function il(a,e,n){return e=Ua(4,a.children!==null?a.children:[],a.key,e),e.lanes=n,e.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},e}var xn=[],Un=0,Ii=null,ao=0,La=[],Ya=0,en=null,ce=1,de="";function We(a,e){xn[Un++]=ao,xn[Un++]=Ii,Ii=a,ao=e}function id(a,e,n){La[Ya++]=ce,La[Ya++]=de,La[Ya++]=en,en=a;var t=ce;a=de;var i=32-Ga(t)-1;t&=~(1<<i),n+=1;var o=32-Ga(e)+i;if(30<o){var l=i-i%5;o=(t&(1<<l)-1).toString(32),t>>=l,i-=l,ce=1<<32-Ga(e)+i|n<<i|t,de=o+a}else ce=1<<o|n<<i|t,de=a}function Qu(a){a.return!==null&&(We(a,1),id(a,1,0))}function Xu(a){for(;a===Ii;)Ii=xn[--Un],xn[Un]=null,ao=xn[--Un],xn[Un]=null;for(;a===en;)en=La[--Ya],La[Ya]=null,de=La[--Ya],La[Ya]=null,ce=La[--Ya],La[Ya]=null}var ka=null,I=null,K=!1,nn=null,$a=!1,Yl=Error(b(519));function sn(a){var e=Error(b(418,""));throw Lt(Xa(e,a)),Yl}function er(a){var e=a.stateNode,n=a.type,t=a.memoizedProps;switch(e[ba]=a,e[Na]=t,n){case"dialog":q("cancel",e),q("close",e);break;case"iframe":case"object":case"embed":q("load",e);break;case"video":case"audio":for(n=0;n<Xt.length;n++)q(Xt[n],e);break;case"source":q("error",e);break;case"img":case"image":case"link":q("error",e),q("load",e);break;case"details":q("toggle",e);break;case"input":q("invalid",e),qc(e,t.value,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name,!0),Pi(e);break;case"select":q("invalid",e);break;case"textarea":q("invalid",e),Hc(e,t.value,t.defaultValue,t.children),Pi(e)}n=t.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||t.suppressHydrationWarning===!0||Km(e.textContent,n)?(t.popover!=null&&(q("beforetoggle",e),q("toggle",e)),t.onScroll!=null&&q("scroll",e),t.onScrollEnd!=null&&q("scrollend",e),t.onClick!=null&&(e.onclick=_o),e=!0):e=!1,e||sn(a)}function nr(a){for(ka=a.return;ka;)switch(ka.tag){case 5:case 13:$a=!1;return;case 27:case 3:$a=!0;return;default:ka=ka.return}}function ft(a){if(a!==ka)return!1;if(!K)return nr(a),K=!0,!1;var e=a.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=a.type,n=!(n!=="form"&&n!=="button")||hu(a.type,a.memoizedProps)),n=!n),n&&I&&sn(a),nr(a),e===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(b(317));a:{for(a=a.nextSibling,e=0;a;){if(a.nodeType===8)if(n=a.data,n==="/$"){if(e===0){I=Fa(a.nextSibling);break a}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++;a=a.nextSibling}I=null}}else e===27?(e=I,we(a.type)?(a=yu,yu=null,I=a):I=e):I=ka?Fa(a.stateNode.nextSibling):null;return!0}function ti(){I=ka=null,K=!1}function tr(){var a=nn;return a!==null&&(Ea===null?Ea=a:Ea.push.apply(Ea,a),nn=null),a}function Lt(a){nn===null?nn=[a]:nn.push(a)}var Ql=te(null),pn=null,me=null;function Me(a,e,n){P(Ql,e._currentValue),e._currentValue=n}function pe(a){a._currentValue=Ql.current,pa(Ql)}function Xl(a,e,n){for(;a!==null;){var t=a.alternate;if((a.childLanes&e)!==e?(a.childLanes|=e,t!==null&&(t.childLanes|=e)):t!==null&&(t.childLanes&e)!==e&&(t.childLanes|=e),a===n)break;a=a.return}}function Vl(a,e,n,t){var i=a.child;for(i!==null&&(i.return=a);i!==null;){var o=i.dependencies;if(o!==null){var l=i.child;o=o.firstContext;a:for(;o!==null;){var u=o;o=i;for(var s=0;s<e.length;s++)if(u.context===e[s]){o.lanes|=n,u=o.alternate,u!==null&&(u.lanes|=n),Xl(o.return,n,a),t||(l=null);break a}o=u.next}}else if(i.tag===18){if(l=i.return,l===null)throw Error(b(341));l.lanes|=n,o=l.alternate,o!==null&&(o.lanes|=n),Xl(l,n,a),l=null}else l=i.child;if(l!==null)l.return=i;else for(l=i;l!==null;){if(l===a){l=null;break}if(i=l.sibling,i!==null){i.return=l.return,l=i;break}l=l.return}i=l}}function ii(a,e,n,t){a=null;for(var i=e,o=!1;i!==null;){if(!o){if(i.flags&524288)o=!0;else if(i.flags&262144)break}if(i.tag===10){var l=i.alternate;if(l===null)throw Error(b(387));if(l=l.memoizedProps,l!==null){var u=i.type;Ha(i.pendingProps.value,l.value)||(a!==null?a.push(u):a=[u])}}else if(i===Zi.current){if(l=i.alternate,l===null)throw Error(b(387));l.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(a!==null?a.push(wt):a=[wt])}i=i.return}a!==null&&Vl(e,a,n,t),e.flags|=262144}function eo(a){for(a=a.firstContext;a!==null;){if(!Ha(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function rn(a){pn=a,me=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function Sa(a){return od(pn,a)}function Ai(a,e){return pn===null&&rn(a),od(a,e)}function od(a,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},me===null){if(a===null)throw Error(b(308));me=e,a.dependencies={lanes:0,firstContext:e},a.flags|=524288}else me=me.next=e;return n}var Xh=typeof AbortController<"u"?AbortController:function(){var a=[],e=this.signal={aborted:!1,addEventListener:function(n,t){a.push(t)}};this.abort=function(){e.aborted=!0,a.forEach(function(n){return n()})}},Vh=ca.unstable_scheduleCallback,Zh=ca.unstable_NormalPriority,sa={$$typeof:re,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Vu(){return{controller:new Xh,data:new Map,refCount:0}}function oi(a){a.refCount--,a.refCount===0&&Vh(Zh,function(){a.controller.abort()})}var Mt=null,Zl=0,wn=0,Hn=null;function wh(a,e){if(Mt===null){var n=Mt=[];Zl=0,wn=hs(),Hn={status:"pending",value:void 0,then:function(t){n.push(t)}}}return Zl++,e.then(ir,ir),e}function ir(){if(--Zl===0&&Mt!==null){Hn!==null&&(Hn.status="fulfilled");var a=Mt;Mt=null,wn=0,Hn=null;for(var e=0;e<a.length;e++)(0,a[e])()}}function Jh(a,e){var n=[],t={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return a.then(function(){t.status="fulfilled",t.value=e;for(var i=0;i<n.length;i++)(0,n[i])(e)},function(i){for(t.status="rejected",t.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),t}var or=N.S;N.S=function(a,e){typeof e=="object"&&e!==null&&typeof e.then=="function"&&wh(a,e),or!==null&&or(a,e)};var tn=te(null);function Zu(){var a=tn.current;return a!==null?a:Z.pooledCache}function Hi(a,e){e===null?P(tn,tn.current):P(tn,e.pool)}function ld(){var a=Zu();return a===null?null:{parent:sa._currentValue,pool:a}}var li=Error(b(460)),ud=Error(b(474)),Uo=Error(b(542)),wl={then:function(){}};function lr(a){return a=a.status,a==="fulfilled"||a==="rejected"}function Oi(){}function sd(a,e,n){switch(n=a[n],n===void 0?a.push(e):n!==e&&(e.then(Oi,Oi),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,sr(a),a;default:if(typeof e.status=="string")e.then(Oi,Oi);else{if(a=Z,a!==null&&100<a.shellSuspendCounter)throw Error(b(482));a=e,a.status="pending",a.then(function(t){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=t}},function(t){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=t}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,sr(a),a}throw Et=e,li}}var Et=null;function ur(){if(Et===null)throw Error(b(459));var a=Et;return Et=null,a}function sr(a){if(a===li||a===Uo)throw Error(b(483))}var je=!1;function wu(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Jl(a,e){a=a.updateQueue,e.updateQueue===a&&(e.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function Ge(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function qe(a,e,n){var t=a.updateQueue;if(t===null)return null;if(t=t.shared,Y&2){var i=t.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e,e=$i(a),nd(a,null,n),e}return xo(a,t,e,n),$i(a)}function Nt(a,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var t=e.lanes;t&=a.pendingLanes,n|=t,e.lanes=n,zc(a,n)}}function ol(a,e){var n=a.updateQueue,t=a.alternate;if(t!==null&&(t=t.updateQueue,n===t)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var l={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?i=o=l:o=o.next=l,n=n.next}while(n!==null);o===null?i=o=e:o=o.next=e}else i=o=e;n={baseState:t.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:t.shared,callbacks:t.callbacks},a.updateQueue=n;return}a=n.lastBaseUpdate,a===null?n.firstBaseUpdate=e:a.next=e,n.lastBaseUpdate=e}var Fl=!1;function Dt(){if(Fl){var a=Hn;if(a!==null)throw a}}function zt(a,e,n,t){Fl=!1;var i=a.updateQueue;je=!1;var o=i.firstBaseUpdate,l=i.lastBaseUpdate,u=i.shared.pending;if(u!==null){i.shared.pending=null;var s=u,d=s.next;s.next=null,l===null?o=d:l.next=d,l=s;var y=a.alternate;y!==null&&(y=y.updateQueue,u=y.lastBaseUpdate,u!==l&&(u===null?y.firstBaseUpdate=d:u.next=d,y.lastBaseUpdate=s))}if(o!==null){var g=i.baseState;l=0,y=d=s=null,u=o;do{var f=u.lane&-536870913,p=f!==u.lane;if(p?(H&f)===f:(t&f)===f){f!==0&&f===wn&&(Fl=!0),y!==null&&(y=y.next={lane:0,tag:u.tag,payload:u.payload,callback:null,next:null});a:{var S=a,A=u;f=e;var z=n;switch(A.tag){case 1:if(S=A.payload,typeof S=="function"){g=S.call(z,g,f);break a}g=S;break a;case 3:S.flags=S.flags&-65537|128;case 0:if(S=A.payload,f=typeof S=="function"?S.call(z,g,f):S,f==null)break a;g=w({},g,f);break a;case 2:je=!0}}f=u.callback,f!==null&&(a.flags|=64,p&&(a.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:u.tag,payload:u.payload,callback:u.callback,next:null},y===null?(d=y=p,s=g):y=y.next=p,l|=f;if(u=u.next,u===null){if(u=i.shared.pending,u===null)break;p=u,u=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(!0);y===null&&(s=g),i.baseState=s,i.firstBaseUpdate=d,i.lastBaseUpdate=y,o===null&&(i.shared.lanes=0),Xe|=l,a.lanes=l,a.memoizedState=g}}function rd(a,e){if(typeof a!="function")throw Error(b(191,a));a.call(e)}function cd(a,e){var n=a.callbacks;if(n!==null)for(a.callbacks=null,a=0;a<n.length;a++)rd(n[a],e)}var Jn=te(null),no=te(0);function rr(a,e){a=be,P(no,a),P(Jn,e),be=a|e.baseLanes}function Pl(){P(no,be),P(Jn,Jn.current)}function Ju(){be=no.current,pa(Jn),pa(no)}var Ye=0,x=null,X=null,la=null,to=!1,Kn=!1,cn=!1,io=0,Yt=0,_n=null,Fh=0;function ta(){throw Error(b(321))}function Fu(a,e){if(e===null)return!1;for(var n=0;n<e.length&&n<a.length;n++)if(!Ha(a[n],e[n]))return!1;return!0}function Pu(a,e,n,t,i,o){return Ye=o,x=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,N.H=a===null||a.memoizedState===null?Ld:Yd,cn=!1,o=n(t,i),cn=!1,Kn&&(o=md(e,n,t,i)),dd(a),o}function dd(a){N.H=oo;var e=X!==null&&X.next!==null;if(Ye=0,la=X=x=null,to=!1,Yt=0,_n=null,e)throw Error(b(300));a===null||ha||(a=a.dependencies,a!==null&&eo(a)&&(ha=!0))}function md(a,e,n,t){x=a;var i=0;do{if(Kn&&(_n=null),Yt=0,Kn=!1,25<=i)throw Error(b(301));if(i+=1,la=X=null,a.updateQueue!=null){var o=a.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}N.H=np,o=e(n,t)}while(Kn);return o}function Ph(){var a=N.H,e=a.useState()[0];return e=typeof e.then=="function"?ui(e):e,a=a.useState()[0],(X!==null?X.memoizedState:null)!==a&&(x.flags|=1024),e}function Wu(){var a=io!==0;return io=0,a}function $u(a,e,n){e.updateQueue=a.updateQueue,e.flags&=-2053,a.lanes&=~n}function Iu(a){if(to){for(a=a.memoizedState;a!==null;){var e=a.queue;e!==null&&(e.pending=null),a=a.next}to=!1}Ye=0,la=X=x=null,Kn=!1,Yt=io=0,_n=null}function ja(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return la===null?x.memoizedState=la=a:la=la.next=a,la}function ua(){if(X===null){var a=x.alternate;a=a!==null?a.memoizedState:null}else a=X.next;var e=la===null?x.memoizedState:la.next;if(e!==null)la=e,X=a;else{if(a===null)throw x.alternate===null?Error(b(467)):Error(b(310));X=a,a={memoizedState:X.memoizedState,baseState:X.baseState,baseQueue:X.baseQueue,queue:X.queue,next:null},la===null?x.memoizedState=la=a:la=la.next=a}return la}function as(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ui(a){var e=Yt;return Yt+=1,_n===null&&(_n=[]),a=sd(_n,a,e),e=x,(la===null?e.memoizedState:la.next)===null&&(e=e.alternate,N.H=e===null||e.memoizedState===null?Ld:Yd),a}function Ro(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return ui(a);if(a.$$typeof===re)return Sa(a)}throw Error(b(438,String(a)))}function es(a){var e=null,n=x.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var t=x.alternate;t!==null&&(t=t.updateQueue,t!==null&&(t=t.memoCache,t!=null&&(e={data:t.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=as(),x.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(a),t=0;t<a;t++)n[t]=Rf;return e.index++,n}function ye(a,e){return typeof e=="function"?e(a):e}function Ki(a){var e=ua();return ns(e,X,a)}function ns(a,e,n){var t=a.queue;if(t===null)throw Error(b(311));t.lastRenderedReducer=n;var i=a.baseQueue,o=t.pending;if(o!==null){if(i!==null){var l=i.next;i.next=o.next,o.next=l}e.baseQueue=i=o,t.pending=null}if(o=a.baseState,i===null)a.memoizedState=o;else{e=i.next;var u=l=null,s=null,d=e,y=!1;do{var g=d.lane&-536870913;if(g!==d.lane?(H&g)===g:(Ye&g)===g){var f=d.revertLane;if(f===0)s!==null&&(s=s.next={lane:0,revertLane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),g===wn&&(y=!0);else if((Ye&f)===f){d=d.next,f===wn&&(y=!0);continue}else g={lane:0,revertLane:d.revertLane,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},s===null?(u=s=g,l=o):s=s.next=g,x.lanes|=f,Xe|=f;g=d.action,cn&&n(o,g),o=d.hasEagerState?d.eagerState:n(o,g)}else f={lane:g,revertLane:d.revertLane,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null},s===null?(u=s=f,l=o):s=s.next=f,x.lanes|=g,Xe|=g;d=d.next}while(d!==null&&d!==e);if(s===null?l=o:s.next=u,!Ha(o,a.memoizedState)&&(ha=!0,y&&(n=Hn,n!==null)))throw n;a.memoizedState=o,a.baseState=l,a.baseQueue=s,t.lastRenderedState=o}return i===null&&(t.lanes=0),[a.memoizedState,t.dispatch]}function ll(a){var e=ua(),n=e.queue;if(n===null)throw Error(b(311));n.lastRenderedReducer=a;var t=n.dispatch,i=n.pending,o=e.memoizedState;if(i!==null){n.pending=null;var l=i=i.next;do o=a(o,l.action),l=l.next;while(l!==i);Ha(o,e.memoizedState)||(ha=!0),e.memoizedState=o,e.baseQueue===null&&(e.baseState=o),n.lastRenderedState=o}return[o,t]}function fd(a,e,n){var t=x,i=ua(),o=K;if(o){if(n===void 0)throw Error(b(407));n=n()}else n=e();var l=!Ha((X||i).memoizedState,n);l&&(i.memoizedState=n,ha=!0),i=i.queue;var u=gd.bind(null,t,i,a);if(si(2048,8,u,[a]),i.getSnapshot!==e||l||la!==null&&la.memoizedState.tag&1){if(t.flags|=2048,Fn(9,Go(),pd.bind(null,t,i,n,e),null),Z===null)throw Error(b(349));o||Ye&124||hd(t,e,n)}return n}function hd(a,e,n){a.flags|=16384,a={getSnapshot:e,value:n},e=x.updateQueue,e===null?(e=as(),x.updateQueue=e,e.stores=[a]):(n=e.stores,n===null?e.stores=[a]:n.push(a))}function pd(a,e,n,t){e.value=n,e.getSnapshot=t,yd(e)&&vd(a)}function gd(a,e,n){return n(function(){yd(e)&&vd(a)})}function yd(a){var e=a.getSnapshot;a=a.value;try{var n=e();return!Ha(a,n)}catch{return!0}}function vd(a){var e=lt(a,2);e!==null&&Ba(e,a,2)}function Wl(a){var e=ja();if(typeof a=="function"){var n=a;if(a=n(),cn){ze(!0);try{n()}finally{ze(!1)}}}return e.memoizedState=e.baseState=a,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ye,lastRenderedState:a},e}function bd(a,e,n,t){return a.baseState=n,ns(a,X,typeof t=="function"?t:ye)}function Wh(a,e,n,t,i){if(qo(a))throw Error(b(485));if(a=e.action,a!==null){var o={payload:i,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(l){o.listeners.push(l)}};N.T!==null?n(!0):o.isTransition=!1,t(o),n=e.pending,n===null?(o.next=e.pending=o,Sd(e,o)):(o.next=n.next,e.pending=n.next=o)}}function Sd(a,e){var n=e.action,t=e.payload,i=a.state;if(e.isTransition){var o=N.T,l={};N.T=l;try{var u=n(i,t),s=N.S;s!==null&&s(l,u),cr(a,e,u)}catch(d){$l(a,e,d)}finally{N.T=o}}else try{o=n(i,t),cr(a,e,o)}catch(d){$l(a,e,d)}}function cr(a,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(t){dr(a,e,t)},function(t){return $l(a,e,t)}):dr(a,e,n)}function dr(a,e,n){e.status="fulfilled",e.value=n,Td(e),a.state=n,e=a.pending,e!==null&&(n=e.next,n===e?a.pending=null:(n=n.next,e.next=n,Sd(a,n)))}function $l(a,e,n){var t=a.pending;if(a.pending=null,t!==null){t=t.next;do e.status="rejected",e.reason=n,Td(e),e=e.next;while(e!==t)}a.action=null}function Td(a){a=a.listeners;for(var e=0;e<a.length;e++)(0,a[e])()}function kd(a,e){return e}function mr(a,e){if(K){var n=Z.formState;if(n!==null){a:{var t=x;if(K){if(I){e:{for(var i=I,o=$a;i.nodeType!==8;){if(!o){i=null;break e}if(i=Fa(i.nextSibling),i===null){i=null;break e}}o=i.data,i=o==="F!"||o==="F"?i:null}if(i){I=Fa(i.nextSibling),t=i.data==="F!";break a}}sn(t)}t=!1}t&&(e=n[0])}}return n=ja(),n.memoizedState=n.baseState=e,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:kd,lastRenderedState:e},n.queue=t,n=Hd.bind(null,x,t),t.dispatch=n,t=Wl(!1),o=ls.bind(null,x,!1,t.queue),t=ja(),i={state:e,dispatch:null,action:a,pending:null},t.queue=i,n=Wh.bind(null,x,i,o,n),i.dispatch=n,t.memoizedState=a,[e,n,!1]}function fr(a){var e=ua();return Ad(e,X,a)}function Ad(a,e,n){if(e=ns(a,e,kd)[0],a=Ki(ye)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var t=ui(e)}catch(l){throw l===li?Uo:l}else t=e;e=ua();var i=e.queue,o=i.dispatch;return n!==e.memoizedState&&(x.flags|=2048,Fn(9,Go(),$h.bind(null,i,n),null)),[t,o,a]}function $h(a,e){a.action=e}function hr(a){var e=ua(),n=X;if(n!==null)return Ad(e,n,a);ua(),e=e.memoizedState,n=ua();var t=n.queue.dispatch;return n.memoizedState=a,[e,t,!1]}function Fn(a,e,n,t){return a={tag:a,create:n,deps:t,inst:e,next:null},e=x.updateQueue,e===null&&(e=as(),x.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=a.next=a:(t=n.next,n.next=a,a.next=t,e.lastEffect=a),a}function Go(){return{destroy:void 0,resource:void 0}}function Od(){return ua().memoizedState}function _i(a,e,n,t){var i=ja();t=t===void 0?null:t,x.flags|=a,i.memoizedState=Fn(1|e,Go(),n,t)}function si(a,e,n,t){var i=ua();t=t===void 0?null:t;var o=i.memoizedState.inst;X!==null&&t!==null&&Fu(t,X.memoizedState.deps)?i.memoizedState=Fn(e,o,n,t):(x.flags|=a,i.memoizedState=Fn(1|e,o,n,t))}function pr(a,e){_i(8390656,8,a,e)}function jd(a,e){si(2048,8,a,e)}function Md(a,e){return si(4,2,a,e)}function Ed(a,e){return si(4,4,a,e)}function Nd(a,e){if(typeof e=="function"){a=a();var n=e(a);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return a=a(),e.current=a,function(){e.current=null}}function Dd(a,e,n){n=n!=null?n.concat([a]):null,si(4,4,Nd.bind(null,e,a),n)}function ts(){}function zd(a,e){var n=ua();e=e===void 0?null:e;var t=n.memoizedState;return e!==null&&Fu(e,t[1])?t[0]:(n.memoizedState=[a,e],a)}function Cd(a,e){var n=ua();e=e===void 0?null:e;var t=n.memoizedState;if(e!==null&&Fu(e,t[1]))return t[0];if(t=a(),cn){ze(!0);try{a()}finally{ze(!1)}}return n.memoizedState=[t,e],t}function is(a,e,n){return n===void 0||Ye&1073741824?a.memoizedState=e:(a.memoizedState=n,a=Tm(),x.lanes|=a,Xe|=a,n)}function xd(a,e,n,t){return Ha(n,e)?n:Jn.current!==null?(a=is(a,n,t),Ha(a,e)||(ha=!0),a):Ye&42?(a=Tm(),x.lanes|=a,Xe|=a,e):(ha=!0,a.memoizedState=n)}function Ud(a,e,n,t,i){var o=_.p;_.p=o!==0&&8>o?o:8;var l=N.T,u={};N.T=u,ls(a,!1,e,n);try{var s=i(),d=N.S;if(d!==null&&d(u,s),s!==null&&typeof s=="object"&&typeof s.then=="function"){var y=Jh(s,t);Ct(a,e,y,qa(a))}else Ct(a,e,t,qa(a))}catch(g){Ct(a,e,{then:function(){},status:"rejected",reason:g},qa())}finally{_.p=o,N.T=l}}function Ih(){}function Il(a,e,n,t){if(a.tag!==5)throw Error(b(476));var i=Rd(a).queue;Ud(a,i,e,Ie,n===null?Ih:function(){return Gd(a),n(t)})}function Rd(a){var e=a.memoizedState;if(e!==null)return e;e={memoizedState:Ie,baseState:Ie,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ye,lastRenderedState:Ie},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ye,lastRenderedState:n},next:null},a.memoizedState=e,a=a.alternate,a!==null&&(a.memoizedState=e),e}function Gd(a){var e=Rd(a).next.queue;Ct(a,e,{},qa())}function os(){return Sa(wt)}function qd(){return ua().memoizedState}function Bd(){return ua().memoizedState}function ap(a){for(var e=a.return;e!==null;){switch(e.tag){case 24:case 3:var n=qa();a=Ge(n);var t=qe(e,a,n);t!==null&&(Ba(t,e,n),Nt(t,e,n)),e={cache:Vu()},a.payload=e;return}e=e.return}}function ep(a,e,n){var t=qa();n={lane:t,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},qo(a)?Kd(e,n):(n=Lu(a,e,n,t),n!==null&&(Ba(n,a,t),_d(n,e,t)))}function Hd(a,e,n){var t=qa();Ct(a,e,n,t)}function Ct(a,e,n,t){var i={lane:t,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(qo(a))Kd(e,i);else{var o=a.alternate;if(a.lanes===0&&(o===null||o.lanes===0)&&(o=e.lastRenderedReducer,o!==null))try{var l=e.lastRenderedState,u=o(l,n);if(i.hasEagerState=!0,i.eagerState=u,Ha(u,l))return xo(a,e,i,0),Z===null&&Co(),!1}catch{}finally{}if(n=Lu(a,e,i,t),n!==null)return Ba(n,a,t),_d(n,e,t),!0}return!1}function ls(a,e,n,t){if(t={lane:2,revertLane:hs(),action:t,hasEagerState:!1,eagerState:null,next:null},qo(a)){if(e)throw Error(b(479))}else e=Lu(a,n,t,2),e!==null&&Ba(e,a,2)}function qo(a){var e=a.alternate;return a===x||e!==null&&e===x}function Kd(a,e){Kn=to=!0;var n=a.pending;n===null?e.next=e:(e.next=n.next,n.next=e),a.pending=e}function _d(a,e,n){if(n&4194048){var t=e.lanes;t&=a.pendingLanes,n|=t,e.lanes=n,zc(a,n)}}var oo={readContext:Sa,use:Ro,useCallback:ta,useContext:ta,useEffect:ta,useImperativeHandle:ta,useLayoutEffect:ta,useInsertionEffect:ta,useMemo:ta,useReducer:ta,useRef:ta,useState:ta,useDebugValue:ta,useDeferredValue:ta,useTransition:ta,useSyncExternalStore:ta,useId:ta,useHostTransitionStatus:ta,useFormState:ta,useActionState:ta,useOptimistic:ta,useMemoCache:ta,useCacheRefresh:ta},Ld={readContext:Sa,use:Ro,useCallback:function(a,e){return ja().memoizedState=[a,e===void 0?null:e],a},useContext:Sa,useEffect:pr,useImperativeHandle:function(a,e,n){n=n!=null?n.concat([a]):null,_i(4194308,4,Nd.bind(null,e,a),n)},useLayoutEffect:function(a,e){return _i(4194308,4,a,e)},useInsertionEffect:function(a,e){_i(4,2,a,e)},useMemo:function(a,e){var n=ja();e=e===void 0?null:e;var t=a();if(cn){ze(!0);try{a()}finally{ze(!1)}}return n.memoizedState=[t,e],t},useReducer:function(a,e,n){var t=ja();if(n!==void 0){var i=n(e);if(cn){ze(!0);try{n(e)}finally{ze(!1)}}}else i=e;return t.memoizedState=t.baseState=i,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:i},t.queue=a,a=a.dispatch=ep.bind(null,x,a),[t.memoizedState,a]},useRef:function(a){var e=ja();return a={current:a},e.memoizedState=a},useState:function(a){a=Wl(a);var e=a.queue,n=Hd.bind(null,x,e);return e.dispatch=n,[a.memoizedState,n]},useDebugValue:ts,useDeferredValue:function(a,e){var n=ja();return is(n,a,e)},useTransition:function(){var a=Wl(!1);return a=Ud.bind(null,x,a.queue,!0,!1),ja().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,e,n){var t=x,i=ja();if(K){if(n===void 0)throw Error(b(407));n=n()}else{if(n=e(),Z===null)throw Error(b(349));H&124||hd(t,e,n)}i.memoizedState=n;var o={value:n,getSnapshot:e};return i.queue=o,pr(gd.bind(null,t,o,a),[a]),t.flags|=2048,Fn(9,Go(),pd.bind(null,t,o,n,e),null),n},useId:function(){var a=ja(),e=Z.identifierPrefix;if(K){var n=de,t=ce;n=(t&~(1<<32-Ga(t)-1)).toString(32)+n,e="«"+e+"R"+n,n=io++,0<n&&(e+="H"+n.toString(32)),e+="»"}else n=Fh++,e="«"+e+"r"+n.toString(32)+"»";return a.memoizedState=e},useHostTransitionStatus:os,useFormState:mr,useActionState:mr,useOptimistic:function(a){var e=ja();e.memoizedState=e.baseState=a;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=ls.bind(null,x,!0,n),n.dispatch=e,[a,e]},useMemoCache:es,useCacheRefresh:function(){return ja().memoizedState=ap.bind(null,x)}},Yd={readContext:Sa,use:Ro,useCallback:zd,useContext:Sa,useEffect:jd,useImperativeHandle:Dd,useInsertionEffect:Md,useLayoutEffect:Ed,useMemo:Cd,useReducer:Ki,useRef:Od,useState:function(){return Ki(ye)},useDebugValue:ts,useDeferredValue:function(a,e){var n=ua();return xd(n,X.memoizedState,a,e)},useTransition:function(){var a=Ki(ye)[0],e=ua().memoizedState;return[typeof a=="boolean"?a:ui(a),e]},useSyncExternalStore:fd,useId:qd,useHostTransitionStatus:os,useFormState:fr,useActionState:fr,useOptimistic:function(a,e){var n=ua();return bd(n,X,a,e)},useMemoCache:es,useCacheRefresh:Bd},np={readContext:Sa,use:Ro,useCallback:zd,useContext:Sa,useEffect:jd,useImperativeHandle:Dd,useInsertionEffect:Md,useLayoutEffect:Ed,useMemo:Cd,useReducer:ll,useRef:Od,useState:function(){return ll(ye)},useDebugValue:ts,useDeferredValue:function(a,e){var n=ua();return X===null?is(n,a,e):xd(n,X.memoizedState,a,e)},useTransition:function(){var a=ll(ye)[0],e=ua().memoizedState;return[typeof a=="boolean"?a:ui(a),e]},useSyncExternalStore:fd,useId:qd,useHostTransitionStatus:os,useFormState:hr,useActionState:hr,useOptimistic:function(a,e){var n=ua();return X!==null?bd(n,X,a,e):(n.baseState=a,[a,n.queue.dispatch])},useMemoCache:es,useCacheRefresh:Bd},Ln=null,Qt=0;function ji(a){var e=Qt;return Qt+=1,Ln===null&&(Ln=[]),sd(Ln,a,e)}function ht(a,e){e=e.props.ref,a.ref=e!==void 0?e:null}function Mi(a,e){throw e.$$typeof===xf?Error(b(525)):(a=Object.prototype.toString.call(e),Error(b(31,a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)))}function gr(a){var e=a._init;return e(a._payload)}function Qd(a){function e(m,c){if(a){var h=m.deletions;h===null?(m.deletions=[c],m.flags|=16):h.push(c)}}function n(m,c){if(!a)return null;for(;c!==null;)e(m,c),c=c.sibling;return null}function t(m){for(var c=new Map;m!==null;)m.key!==null?c.set(m.key,m):c.set(m.index,m),m=m.sibling;return c}function i(m,c){return m=he(m,c),m.index=0,m.sibling=null,m}function o(m,c,h){return m.index=h,a?(h=m.alternate,h!==null?(h=h.index,h<c?(m.flags|=67108866,c):h):(m.flags|=67108866,c)):(m.flags|=1048576,c)}function l(m){return a&&m.alternate===null&&(m.flags|=67108866),m}function u(m,c,h,v){return c===null||c.tag!==6?(c=tl(h,m.mode,v),c.return=m,c):(c=i(c,h),c.return=m,c)}function s(m,c,h,v){var T=h.type;return T===An?y(m,c,h.props.children,v,h.key):c!==null&&(c.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Oe&&gr(T)===c.type)?(c=i(c,h.props),ht(c,h),c.return=m,c):(c=Bi(h.type,h.key,h.props,null,m.mode,v),ht(c,h),c.return=m,c)}function d(m,c,h,v){return c===null||c.tag!==4||c.stateNode.containerInfo!==h.containerInfo||c.stateNode.implementation!==h.implementation?(c=il(h,m.mode,v),c.return=m,c):(c=i(c,h.children||[]),c.return=m,c)}function y(m,c,h,v,T){return c===null||c.tag!==7?(c=an(h,m.mode,v,T),c.return=m,c):(c=i(c,h),c.return=m,c)}function g(m,c,h){if(typeof c=="string"&&c!==""||typeof c=="number"||typeof c=="bigint")return c=tl(""+c,m.mode,h),c.return=m,c;if(typeof c=="object"&&c!==null){switch(c.$$typeof){case vi:return h=Bi(c.type,c.key,c.props,null,m.mode,h),ht(h,c),h.return=m,h;case vt:return c=il(c,m.mode,h),c.return=m,c;case Oe:var v=c._init;return c=v(c._payload),g(m,c,h)}if(bt(c)||ct(c))return c=an(c,m.mode,h,null),c.return=m,c;if(typeof c.then=="function")return g(m,ji(c),h);if(c.$$typeof===re)return g(m,Ai(m,c),h);Mi(m,c)}return null}function f(m,c,h,v){var T=c!==null?c.key:null;if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return T!==null?null:u(m,c,""+h,v);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case vi:return h.key===T?s(m,c,h,v):null;case vt:return h.key===T?d(m,c,h,v):null;case Oe:return T=h._init,h=T(h._payload),f(m,c,h,v)}if(bt(h)||ct(h))return T!==null?null:y(m,c,h,v,null);if(typeof h.then=="function")return f(m,c,ji(h),v);if(h.$$typeof===re)return f(m,c,Ai(m,h),v);Mi(m,h)}return null}function p(m,c,h,v,T){if(typeof v=="string"&&v!==""||typeof v=="number"||typeof v=="bigint")return m=m.get(h)||null,u(c,m,""+v,T);if(typeof v=="object"&&v!==null){switch(v.$$typeof){case vi:return m=m.get(v.key===null?h:v.key)||null,s(c,m,v,T);case vt:return m=m.get(v.key===null?h:v.key)||null,d(c,m,v,T);case Oe:var E=v._init;return v=E(v._payload),p(m,c,h,v,T)}if(bt(v)||ct(v))return m=m.get(h)||null,y(c,m,v,T,null);if(typeof v.then=="function")return p(m,c,h,ji(v),T);if(v.$$typeof===re)return p(m,c,h,Ai(c,v),T);Mi(c,v)}return null}function S(m,c,h,v){for(var T=null,E=null,k=c,M=c=0,W=null;k!==null&&M<h.length;M++){k.index>M?(W=k,k=null):W=k.sibling;var U=f(m,k,h[M],v);if(U===null){k===null&&(k=W);break}a&&k&&U.alternate===null&&e(m,k),c=o(U,c,M),E===null?T=U:E.sibling=U,E=U,k=W}if(M===h.length)return n(m,k),K&&We(m,M),T;if(k===null){for(;M<h.length;M++)k=g(m,h[M],v),k!==null&&(c=o(k,c,M),E===null?T=k:E.sibling=k,E=k);return K&&We(m,M),T}for(k=t(k);M<h.length;M++)W=p(k,m,M,h[M],v),W!==null&&(a&&W.alternate!==null&&k.delete(W.key===null?M:W.key),c=o(W,c,M),E===null?T=W:E.sibling=W,E=W);return a&&k.forEach(function(Ta){return e(m,Ta)}),K&&We(m,M),T}function A(m,c,h,v){if(h==null)throw Error(b(151));for(var T=null,E=null,k=c,M=c=0,W=null,U=h.next();k!==null&&!U.done;M++,U=h.next()){k.index>M?(W=k,k=null):W=k.sibling;var Ta=f(m,k,U.value,v);if(Ta===null){k===null&&(k=W);break}a&&k&&Ta.alternate===null&&e(m,k),c=o(Ta,c,M),E===null?T=Ta:E.sibling=Ta,E=Ta,k=W}if(U.done)return n(m,k),K&&We(m,M),T;if(k===null){for(;!U.done;M++,U=h.next())U=g(m,U.value,v),U!==null&&(c=o(U,c,M),E===null?T=U:E.sibling=U,E=U);return K&&We(m,M),T}for(k=t(k);!U.done;M++,U=h.next())U=p(k,m,M,U.value,v),U!==null&&(a&&U.alternate!==null&&k.delete(U.key===null?M:U.key),c=o(U,c,M),E===null?T=U:E.sibling=U,E=U);return a&&k.forEach(function(D){return e(m,D)}),K&&We(m,M),T}function z(m,c,h,v){if(typeof h=="object"&&h!==null&&h.type===An&&h.key===null&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case vi:a:{for(var T=h.key;c!==null;){if(c.key===T){if(T=h.type,T===An){if(c.tag===7){n(m,c.sibling),v=i(c,h.props.children),v.return=m,m=v;break a}}else if(c.elementType===T||typeof T=="object"&&T!==null&&T.$$typeof===Oe&&gr(T)===c.type){n(m,c.sibling),v=i(c,h.props),ht(v,h),v.return=m,m=v;break a}n(m,c);break}else e(m,c);c=c.sibling}h.type===An?(v=an(h.props.children,m.mode,v,h.key),v.return=m,m=v):(v=Bi(h.type,h.key,h.props,null,m.mode,v),ht(v,h),v.return=m,m=v)}return l(m);case vt:a:{for(T=h.key;c!==null;){if(c.key===T)if(c.tag===4&&c.stateNode.containerInfo===h.containerInfo&&c.stateNode.implementation===h.implementation){n(m,c.sibling),v=i(c,h.children||[]),v.return=m,m=v;break a}else{n(m,c);break}else e(m,c);c=c.sibling}v=il(h,m.mode,v),v.return=m,m=v}return l(m);case Oe:return T=h._init,h=T(h._payload),z(m,c,h,v)}if(bt(h))return S(m,c,h,v);if(ct(h)){if(T=ct(h),typeof T!="function")throw Error(b(150));return h=T.call(h),A(m,c,h,v)}if(typeof h.then=="function")return z(m,c,ji(h),v);if(h.$$typeof===re)return z(m,c,Ai(m,h),v);Mi(m,h)}return typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint"?(h=""+h,c!==null&&c.tag===6?(n(m,c.sibling),v=i(c,h),v.return=m,m=v):(n(m,c),v=tl(h,m.mode,v),v.return=m,m=v),l(m)):n(m,c)}return function(m,c,h,v){try{Qt=0;var T=z(m,c,h,v);return Ln=null,T}catch(k){if(k===li||k===Uo)throw k;var E=Ua(29,k,null,m.mode);return E.lanes=v,E.return=m,E}finally{}}}var Pn=Qd(!0),Xd=Qd(!1),Za=te(null),ne=null;function Ee(a){var e=a.alternate;P(ra,ra.current&1),P(Za,a),ne===null&&(e===null||Jn.current!==null||e.memoizedState!==null)&&(ne=a)}function Vd(a){if(a.tag===22){if(P(ra,ra.current),P(Za,a),ne===null){var e=a.alternate;e!==null&&e.memoizedState!==null&&(ne=a)}}else Ne()}function Ne(){P(ra,ra.current),P(Za,Za.current)}function fe(a){pa(Za),ne===a&&(ne=null),pa(ra)}var ra=te(0);function lo(a){for(var e=a;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||gu(n)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}function ul(a,e,n,t){e=a.memoizedState,n=n(t,e),n=n==null?e:w({},e,n),a.memoizedState=n,a.lanes===0&&(a.updateQueue.baseState=n)}var au={enqueueSetState:function(a,e,n){a=a._reactInternals;var t=qa(),i=Ge(t);i.payload=e,n!=null&&(i.callback=n),e=qe(a,i,t),e!==null&&(Ba(e,a,t),Nt(e,a,t))},enqueueReplaceState:function(a,e,n){a=a._reactInternals;var t=qa(),i=Ge(t);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=qe(a,i,t),e!==null&&(Ba(e,a,t),Nt(e,a,t))},enqueueForceUpdate:function(a,e){a=a._reactInternals;var n=qa(),t=Ge(n);t.tag=2,e!=null&&(t.callback=e),e=qe(a,t,n),e!==null&&(Ba(e,a,n),Nt(e,a,n))}};function yr(a,e,n,t,i,o,l){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(t,o,l):e.prototype&&e.prototype.isPureReactComponent?!_t(n,t)||!_t(i,o):!0}function vr(a,e,n,t){a=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,t),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,t),e.state!==a&&au.enqueueReplaceState(e,e.state,null)}function dn(a,e){var n=e;if("ref"in e){n={};for(var t in e)t!=="ref"&&(n[t]=e[t])}if(a=a.defaultProps){n===e&&(n=w({},n));for(var i in a)n[i]===void 0&&(n[i]=a[i])}return n}var uo=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)};function Zd(a){uo(a)}function wd(a){console.error(a)}function Jd(a){uo(a)}function so(a,e){try{var n=a.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(t){setTimeout(function(){throw t})}}function br(a,e,n){try{var t=a.onCaughtError;t(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function eu(a,e,n){return n=Ge(n),n.tag=3,n.payload={element:null},n.callback=function(){so(a,e)},n}function Fd(a){return a=Ge(a),a.tag=3,a}function Pd(a,e,n,t){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var o=t.value;a.payload=function(){return i(o)},a.callback=function(){br(e,n,t)}}var l=n.stateNode;l!==null&&typeof l.componentDidCatch=="function"&&(a.callback=function(){br(e,n,t),typeof i!="function"&&(Be===null?Be=new Set([this]):Be.add(this));var u=t.stack;this.componentDidCatch(t.value,{componentStack:u!==null?u:""})})}function tp(a,e,n,t,i){if(n.flags|=32768,t!==null&&typeof t=="object"&&typeof t.then=="function"){if(e=n.alternate,e!==null&&ii(e,n,i,!0),n=Za.current,n!==null){switch(n.tag){case 13:return ne===null?ru():n.alternate===null&&aa===0&&(aa=3),n.flags&=-257,n.flags|=65536,n.lanes=i,t===wl?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([t]):e.add(t),vl(a,t,i)),!1;case 22:return n.flags|=65536,t===wl?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([t])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([t]):n.add(t)),vl(a,t,i)),!1}throw Error(b(435,n.tag))}return vl(a,t,i),ru(),!1}if(K)return e=Za.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=i,t!==Yl&&(a=Error(b(422),{cause:t}),Lt(Xa(a,n)))):(t!==Yl&&(e=Error(b(423),{cause:t}),Lt(Xa(e,n))),a=a.current.alternate,a.flags|=65536,i&=-i,a.lanes|=i,t=Xa(t,n),i=eu(a.stateNode,t,i),ol(a,i),aa!==4&&(aa=2)),!1;var o=Error(b(520),{cause:t});if(o=Xa(o,n),Rt===null?Rt=[o]:Rt.push(o),aa!==4&&(aa=2),e===null)return!0;t=Xa(t,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,a=i&-i,n.lanes|=a,a=eu(n.stateNode,t,a),ol(n,a),!1;case 1:if(e=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Be===null||!Be.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=Fd(i),Pd(i,a,n,t),ol(n,i),!1}n=n.return}while(n!==null);return!1}var Wd=Error(b(461)),ha=!1;function ga(a,e,n,t){e.child=a===null?Xd(e,null,n,t):Pn(e,a.child,n,t)}function Sr(a,e,n,t,i){n=n.render;var o=e.ref;if("ref"in t){var l={};for(var u in t)u!=="ref"&&(l[u]=t[u])}else l=t;return rn(e),t=Pu(a,e,n,l,o,i),u=Wu(),a!==null&&!ha?($u(a,e,i),ve(a,e,i)):(K&&u&&Qu(e),e.flags|=1,ga(a,e,t,i),e.child)}function Tr(a,e,n,t,i){if(a===null){var o=n.type;return typeof o=="function"&&!Yu(o)&&o.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=o,$d(a,e,o,t,i)):(a=Bi(n.type,null,t,e,e.mode,i),a.ref=e.ref,a.return=e,e.child=a)}if(o=a.child,!us(a,i)){var l=o.memoizedProps;if(n=n.compare,n=n!==null?n:_t,n(l,t)&&a.ref===e.ref)return ve(a,e,i)}return e.flags|=1,a=he(o,t),a.ref=e.ref,a.return=e,e.child=a}function $d(a,e,n,t,i){if(a!==null){var o=a.memoizedProps;if(_t(o,t)&&a.ref===e.ref)if(ha=!1,e.pendingProps=t=o,us(a,i))a.flags&131072&&(ha=!0);else return e.lanes=a.lanes,ve(a,e,i)}return nu(a,e,n,t,i)}function Id(a,e,n){var t=e.pendingProps,i=t.children,o=a!==null?a.memoizedState:null;if(t.mode==="hidden"){if(e.flags&128){if(t=o!==null?o.baseLanes|n:n,a!==null){for(i=e.child=a.child,o=0;i!==null;)o=o|i.lanes|i.childLanes,i=i.sibling;e.childLanes=o&~t}else e.childLanes=0,e.child=null;return kr(a,e,t,n)}if(n&536870912)e.memoizedState={baseLanes:0,cachePool:null},a!==null&&Hi(e,o!==null?o.cachePool:null),o!==null?rr(e,o):Pl(),Vd(e);else return e.lanes=e.childLanes=536870912,kr(a,e,o!==null?o.baseLanes|n:n,n)}else o!==null?(Hi(e,o.cachePool),rr(e,o),Ne(),e.memoizedState=null):(a!==null&&Hi(e,null),Pl(),Ne());return ga(a,e,i,n),e.child}function kr(a,e,n,t){var i=Zu();return i=i===null?null:{parent:sa._currentValue,pool:i},e.memoizedState={baseLanes:n,cachePool:i},a!==null&&Hi(e,null),Pl(),Vd(e),a!==null&&ii(a,e,t,!0),null}function Li(a,e){var n=e.ref;if(n===null)a!==null&&a.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(b(284));(a===null||a.ref!==n)&&(e.flags|=4194816)}}function nu(a,e,n,t,i){return rn(e),n=Pu(a,e,n,t,void 0,i),t=Wu(),a!==null&&!ha?($u(a,e,i),ve(a,e,i)):(K&&t&&Qu(e),e.flags|=1,ga(a,e,n,i),e.child)}function Ar(a,e,n,t,i,o){return rn(e),e.updateQueue=null,n=md(e,t,n,i),dd(a),t=Wu(),a!==null&&!ha?($u(a,e,o),ve(a,e,o)):(K&&t&&Qu(e),e.flags|=1,ga(a,e,n,o),e.child)}function Or(a,e,n,t,i){if(rn(e),e.stateNode===null){var o=Cn,l=n.contextType;typeof l=="object"&&l!==null&&(o=Sa(l)),o=new n(t,o),e.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=au,e.stateNode=o,o._reactInternals=e,o=e.stateNode,o.props=t,o.state=e.memoizedState,o.refs={},wu(e),l=n.contextType,o.context=typeof l=="object"&&l!==null?Sa(l):Cn,o.state=e.memoizedState,l=n.getDerivedStateFromProps,typeof l=="function"&&(ul(e,n,l,t),o.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(l=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),l!==o.state&&au.enqueueReplaceState(o,o.state,null),zt(e,t,o,i),Dt(),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308),t=!0}else if(a===null){o=e.stateNode;var u=e.memoizedProps,s=dn(n,u);o.props=s;var d=o.context,y=n.contextType;l=Cn,typeof y=="object"&&y!==null&&(l=Sa(y));var g=n.getDerivedStateFromProps;y=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function",u=e.pendingProps!==u,y||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(u||d!==l)&&vr(e,o,t,l),je=!1;var f=e.memoizedState;o.state=f,zt(e,t,o,i),Dt(),d=e.memoizedState,u||f!==d||je?(typeof g=="function"&&(ul(e,n,g,t),d=e.memoizedState),(s=je||yr(e,n,s,t,f,d,l))?(y||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=t,e.memoizedState=d),o.props=t,o.state=d,o.context=l,t=s):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),t=!1)}else{o=e.stateNode,Jl(a,e),l=e.memoizedProps,y=dn(n,l),o.props=y,g=e.pendingProps,f=o.context,d=n.contextType,s=Cn,typeof d=="object"&&d!==null&&(s=Sa(d)),u=n.getDerivedStateFromProps,(d=typeof u=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==g||f!==s)&&vr(e,o,t,s),je=!1,f=e.memoizedState,o.state=f,zt(e,t,o,i),Dt();var p=e.memoizedState;l!==g||f!==p||je||a!==null&&a.dependencies!==null&&eo(a.dependencies)?(typeof u=="function"&&(ul(e,n,u,t),p=e.memoizedState),(y=je||yr(e,n,y,t,f,p,s)||a!==null&&a.dependencies!==null&&eo(a.dependencies))?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(t,p,s),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(t,p,s)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===a.memoizedProps&&f===a.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===a.memoizedProps&&f===a.memoizedState||(e.flags|=1024),e.memoizedProps=t,e.memoizedState=p),o.props=t,o.state=p,o.context=s,t=y):(typeof o.componentDidUpdate!="function"||l===a.memoizedProps&&f===a.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===a.memoizedProps&&f===a.memoizedState||(e.flags|=1024),t=!1)}return o=t,Li(a,e),t=(e.flags&128)!==0,o||t?(o=e.stateNode,n=t&&typeof n.getDerivedStateFromError!="function"?null:o.render(),e.flags|=1,a!==null&&t?(e.child=Pn(e,a.child,null,i),e.child=Pn(e,null,n,i)):ga(a,e,n,i),e.memoizedState=o.state,a=e.child):a=ve(a,e,i),a}function jr(a,e,n,t){return ti(),e.flags|=256,ga(a,e,n,t),e.child}var sl={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function rl(a){return{baseLanes:a,cachePool:ld()}}function cl(a,e,n){return a=a!==null?a.childLanes&~n:0,e&&(a|=Va),a}function am(a,e,n){var t=e.pendingProps,i=!1,o=(e.flags&128)!==0,l;if((l=o)||(l=a!==null&&a.memoizedState===null?!1:(ra.current&2)!==0),l&&(i=!0,e.flags&=-129),l=(e.flags&32)!==0,e.flags&=-33,a===null){if(K){if(i?Ee(e):Ne(),K){var u=I,s;if(s=u){a:{for(s=u,u=$a;s.nodeType!==8;){if(!u){u=null;break a}if(s=Fa(s.nextSibling),s===null){u=null;break a}}u=s}u!==null?(e.memoizedState={dehydrated:u,treeContext:en!==null?{id:ce,overflow:de}:null,retryLane:536870912,hydrationErrors:null},s=Ua(18,null,null,0),s.stateNode=u,s.return=e,e.child=s,ka=e,I=null,s=!0):s=!1}s||sn(e)}if(u=e.memoizedState,u!==null&&(u=u.dehydrated,u!==null))return gu(u)?e.lanes=32:e.lanes=536870912,null;fe(e)}return u=t.children,t=t.fallback,i?(Ne(),i=e.mode,u=ro({mode:"hidden",children:u},i),t=an(t,i,n,null),u.return=e,t.return=e,u.sibling=t,e.child=u,i=e.child,i.memoizedState=rl(n),i.childLanes=cl(a,l,n),e.memoizedState=sl,t):(Ee(e),tu(e,u))}if(s=a.memoizedState,s!==null&&(u=s.dehydrated,u!==null)){if(o)e.flags&256?(Ee(e),e.flags&=-257,e=dl(a,e,n)):e.memoizedState!==null?(Ne(),e.child=a.child,e.flags|=128,e=null):(Ne(),i=t.fallback,u=e.mode,t=ro({mode:"visible",children:t.children},u),i=an(i,u,n,null),i.flags|=2,t.return=e,i.return=e,t.sibling=i,e.child=t,Pn(e,a.child,null,n),t=e.child,t.memoizedState=rl(n),t.childLanes=cl(a,l,n),e.memoizedState=sl,e=i);else if(Ee(e),gu(u)){if(l=u.nextSibling&&u.nextSibling.dataset,l)var d=l.dgst;l=d,t=Error(b(419)),t.stack="",t.digest=l,Lt({value:t,source:null,stack:null}),e=dl(a,e,n)}else if(ha||ii(a,e,n,!1),l=(n&a.childLanes)!==0,ha||l){if(l=Z,l!==null&&(t=n&-n,t=t&42?1:Cu(t),t=t&(l.suspendedLanes|n)?0:t,t!==0&&t!==s.retryLane))throw s.retryLane=t,lt(a,t),Ba(l,a,t),Wd;u.data==="$?"||ru(),e=dl(a,e,n)}else u.data==="$?"?(e.flags|=192,e.child=a.child,e=null):(a=s.treeContext,I=Fa(u.nextSibling),ka=e,K=!0,nn=null,$a=!1,a!==null&&(La[Ya++]=ce,La[Ya++]=de,La[Ya++]=en,ce=a.id,de=a.overflow,en=e),e=tu(e,t.children),e.flags|=4096);return e}return i?(Ne(),i=t.fallback,u=e.mode,s=a.child,d=s.sibling,t=he(s,{mode:"hidden",children:t.children}),t.subtreeFlags=s.subtreeFlags&65011712,d!==null?i=he(d,i):(i=an(i,u,n,null),i.flags|=2),i.return=e,t.return=e,t.sibling=i,e.child=t,t=i,i=e.child,u=a.child.memoizedState,u===null?u=rl(n):(s=u.cachePool,s!==null?(d=sa._currentValue,s=s.parent!==d?{parent:d,pool:d}:s):s=ld(),u={baseLanes:u.baseLanes|n,cachePool:s}),i.memoizedState=u,i.childLanes=cl(a,l,n),e.memoizedState=sl,t):(Ee(e),n=a.child,a=n.sibling,n=he(n,{mode:"visible",children:t.children}),n.return=e,n.sibling=null,a!==null&&(l=e.deletions,l===null?(e.deletions=[a],e.flags|=16):l.push(a)),e.child=n,e.memoizedState=null,n)}function tu(a,e){return e=ro({mode:"visible",children:e},a.mode),e.return=a,a.child=e}function ro(a,e){return a=Ua(22,a,null,e),a.lanes=0,a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},a}function dl(a,e,n){return Pn(e,a.child,null,n),a=tu(e,e.pendingProps.children),a.flags|=2,e.memoizedState=null,a}function Mr(a,e,n){a.lanes|=e;var t=a.alternate;t!==null&&(t.lanes|=e),Xl(a.return,e,n)}function ml(a,e,n,t,i){var o=a.memoizedState;o===null?a.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:t,tail:n,tailMode:i}:(o.isBackwards=e,o.rendering=null,o.renderingStartTime=0,o.last=t,o.tail=n,o.tailMode=i)}function em(a,e,n){var t=e.pendingProps,i=t.revealOrder,o=t.tail;if(ga(a,e,t.children,n),t=ra.current,t&2)t=t&1|2,e.flags|=128;else{if(a!==null&&a.flags&128)a:for(a=e.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&Mr(a,n,e);else if(a.tag===19)Mr(a,n,e);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break a;for(;a.sibling===null;){if(a.return===null||a.return===e)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}t&=1}switch(P(ra,t),i){case"forwards":for(n=e.child,i=null;n!==null;)a=n.alternate,a!==null&&lo(a)===null&&(i=n),n=n.sibling;n=i,n===null?(i=e.child,e.child=null):(i=n.sibling,n.sibling=null),ml(e,!1,i,n,o);break;case"backwards":for(n=null,i=e.child,e.child=null;i!==null;){if(a=i.alternate,a!==null&&lo(a)===null){e.child=i;break}a=i.sibling,i.sibling=n,n=i,i=a}ml(e,!0,n,null,o);break;case"together":ml(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ve(a,e,n){if(a!==null&&(e.dependencies=a.dependencies),Xe|=e.lanes,!(n&e.childLanes))if(a!==null){if(ii(a,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(a!==null&&e.child!==a.child)throw Error(b(153));if(e.child!==null){for(a=e.child,n=he(a,a.pendingProps),e.child=n,n.return=e;a.sibling!==null;)a=a.sibling,n=n.sibling=he(a,a.pendingProps),n.return=e;n.sibling=null}return e.child}function us(a,e){return a.lanes&e?!0:(a=a.dependencies,!!(a!==null&&eo(a)))}function ip(a,e,n){switch(e.tag){case 3:wi(e,e.stateNode.containerInfo),Me(e,sa,a.memoizedState.cache),ti();break;case 27:case 5:xl(e);break;case 4:wi(e,e.stateNode.containerInfo);break;case 10:Me(e,e.type,e.memoizedProps.value);break;case 13:var t=e.memoizedState;if(t!==null)return t.dehydrated!==null?(Ee(e),e.flags|=128,null):n&e.child.childLanes?am(a,e,n):(Ee(e),a=ve(a,e,n),a!==null?a.sibling:null);Ee(e);break;case 19:var i=(a.flags&128)!==0;if(t=(n&e.childLanes)!==0,t||(ii(a,e,n,!1),t=(n&e.childLanes)!==0),i){if(t)return em(a,e,n);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),P(ra,ra.current),t)break;return null;case 22:case 23:return e.lanes=0,Id(a,e,n);case 24:Me(e,sa,a.memoizedState.cache)}return ve(a,e,n)}function nm(a,e,n){if(a!==null)if(a.memoizedProps!==e.pendingProps)ha=!0;else{if(!us(a,n)&&!(e.flags&128))return ha=!1,ip(a,e,n);ha=!!(a.flags&131072)}else ha=!1,K&&e.flags&1048576&&id(e,ao,e.index);switch(e.lanes=0,e.tag){case 16:a:{a=e.pendingProps;var t=e.elementType,i=t._init;if(t=i(t._payload),e.type=t,typeof t=="function")Yu(t)?(a=dn(t,a),e.tag=1,e=Or(null,e,t,a,n)):(e.tag=0,e=nu(null,e,t,a,n));else{if(t!=null){if(i=t.$$typeof,i===Nu){e.tag=11,e=Sr(null,e,t,a,n);break a}else if(i===Du){e.tag=14,e=Tr(null,e,t,a,n);break a}}throw e=zl(t)||t,Error(b(306,e,""))}}return e;case 0:return nu(a,e,e.type,e.pendingProps,n);case 1:return t=e.type,i=dn(t,e.pendingProps),Or(a,e,t,i,n);case 3:a:{if(wi(e,e.stateNode.containerInfo),a===null)throw Error(b(387));t=e.pendingProps;var o=e.memoizedState;i=o.element,Jl(a,e),zt(e,t,null,n);var l=e.memoizedState;if(t=l.cache,Me(e,sa,t),t!==o.cache&&Vl(e,[sa],n,!0),Dt(),t=l.element,o.isDehydrated)if(o={element:t,isDehydrated:!1,cache:l.cache},e.updateQueue.baseState=o,e.memoizedState=o,e.flags&256){e=jr(a,e,t,n);break a}else if(t!==i){i=Xa(Error(b(424)),e),Lt(i),e=jr(a,e,t,n);break a}else{switch(a=e.stateNode.containerInfo,a.nodeType){case 9:a=a.body;break;default:a=a.nodeName==="HTML"?a.ownerDocument.body:a}for(I=Fa(a.firstChild),ka=e,K=!0,nn=null,$a=!0,n=Xd(e,null,t,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(ti(),t===i){e=ve(a,e,n);break a}ga(a,e,t,n)}e=e.child}return e;case 26:return Li(a,e),a===null?(n=Qr(e.type,null,e.pendingProps,null))?e.memoizedState=n:K||(n=e.type,a=e.pendingProps,t=yo(Re.current).createElement(n),t[ba]=e,t[Na]=a,va(t,n,a),fa(t),e.stateNode=t):e.memoizedState=Qr(e.type,a.memoizedProps,e.pendingProps,a.memoizedState),null;case 27:return xl(e),a===null&&K&&(t=e.stateNode=Ym(e.type,e.pendingProps,Re.current),ka=e,$a=!0,i=I,we(e.type)?(yu=i,I=Fa(t.firstChild)):I=i),ga(a,e,e.pendingProps.children,n),Li(a,e),a===null&&(e.flags|=4194304),e.child;case 5:return a===null&&K&&((i=t=I)&&(t=xp(t,e.type,e.pendingProps,$a),t!==null?(e.stateNode=t,ka=e,I=Fa(t.firstChild),$a=!1,i=!0):i=!1),i||sn(e)),xl(e),i=e.type,o=e.pendingProps,l=a!==null?a.memoizedProps:null,t=o.children,hu(i,o)?t=null:l!==null&&hu(i,l)&&(e.flags|=32),e.memoizedState!==null&&(i=Pu(a,e,Ph,null,null,n),wt._currentValue=i),Li(a,e),ga(a,e,t,n),e.child;case 6:return a===null&&K&&((a=n=I)&&(n=Up(n,e.pendingProps,$a),n!==null?(e.stateNode=n,ka=e,I=null,a=!0):a=!1),a||sn(e)),null;case 13:return am(a,e,n);case 4:return wi(e,e.stateNode.containerInfo),t=e.pendingProps,a===null?e.child=Pn(e,null,t,n):ga(a,e,t,n),e.child;case 11:return Sr(a,e,e.type,e.pendingProps,n);case 7:return ga(a,e,e.pendingProps,n),e.child;case 8:return ga(a,e,e.pendingProps.children,n),e.child;case 12:return ga(a,e,e.pendingProps.children,n),e.child;case 10:return t=e.pendingProps,Me(e,e.type,t.value),ga(a,e,t.children,n),e.child;case 9:return i=e.type._context,t=e.pendingProps.children,rn(e),i=Sa(i),t=t(i),e.flags|=1,ga(a,e,t,n),e.child;case 14:return Tr(a,e,e.type,e.pendingProps,n);case 15:return $d(a,e,e.type,e.pendingProps,n);case 19:return em(a,e,n);case 31:return t=e.pendingProps,n=e.mode,t={mode:t.mode,children:t.children},a===null?(n=ro(t,n),n.ref=e.ref,e.child=n,n.return=e,e=n):(n=he(a.child,t),n.ref=e.ref,e.child=n,n.return=e,e=n),e;case 22:return Id(a,e,n);case 24:return rn(e),t=Sa(sa),a===null?(i=Zu(),i===null&&(i=Z,o=Vu(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),e.memoizedState={parent:t,cache:i},wu(e),Me(e,sa,i)):(a.lanes&n&&(Jl(a,e),zt(e,null,null,n),Dt()),i=a.memoizedState,o=e.memoizedState,i.parent!==t?(i={parent:t,cache:t},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),Me(e,sa,t)):(t=o.cache,Me(e,sa,t),t!==i.cache&&Vl(e,[sa],n,!0))),ga(a,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(b(156,e.tag))}function le(a){a.flags|=4}function Er(a,e){if(e.type!=="stylesheet"||e.state.loading&4)a.flags&=-16777217;else if(a.flags|=16777216,!Vm(e)){if(e=Za.current,e!==null&&((H&4194048)===H?ne!==null:(H&62914560)!==H&&!(H&536870912)||e!==ne))throw Et=wl,ud;a.flags|=8192}}function Ei(a,e){e!==null&&(a.flags|=4),a.flags&16384&&(e=a.tag!==22?Nc():536870912,a.lanes|=e,Wn|=e)}function pt(a,e){if(!K)switch(a.tailMode){case"hidden":e=a.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?a.tail=null:n.sibling=null;break;case"collapsed":n=a.tail;for(var t=null;n!==null;)n.alternate!==null&&(t=n),n=n.sibling;t===null?e||a.tail===null?a.tail=null:a.tail.sibling=null:t.sibling=null}}function $(a){var e=a.alternate!==null&&a.alternate.child===a.child,n=0,t=0;if(e)for(var i=a.child;i!==null;)n|=i.lanes|i.childLanes,t|=i.subtreeFlags&65011712,t|=i.flags&65011712,i.return=a,i=i.sibling;else for(i=a.child;i!==null;)n|=i.lanes|i.childLanes,t|=i.subtreeFlags,t|=i.flags,i.return=a,i=i.sibling;return a.subtreeFlags|=t,a.childLanes=n,e}function op(a,e,n){var t=e.pendingProps;switch(Xu(e),e.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $(e),null;case 1:return $(e),null;case 3:return n=e.stateNode,t=null,a!==null&&(t=a.memoizedState.cache),e.memoizedState.cache!==t&&(e.flags|=2048),pe(sa),Xn(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(a===null||a.child===null)&&(ft(e)?le(e):a===null||a.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,tr())),$(e),null;case 26:return n=e.memoizedState,a===null?(le(e),n!==null?($(e),Er(e,n)):($(e),e.flags&=-16777217)):n?n!==a.memoizedState?(le(e),$(e),Er(e,n)):($(e),e.flags&=-16777217):(a.memoizedProps!==t&&le(e),$(e),e.flags&=-16777217),null;case 27:Ji(e),n=Re.current;var i=e.type;if(a!==null&&e.stateNode!=null)a.memoizedProps!==t&&le(e);else{if(!t){if(e.stateNode===null)throw Error(b(166));return $(e),null}a=ae.current,ft(e)?er(e):(a=Ym(i,t,n),e.stateNode=a,le(e))}return $(e),null;case 5:if(Ji(e),n=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==t&&le(e);else{if(!t){if(e.stateNode===null)throw Error(b(166));return $(e),null}if(a=ae.current,ft(e))er(e);else{switch(i=yo(Re.current),a){case 1:a=i.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:a=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":a=i.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":a=i.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":a=i.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof t.is=="string"?i.createElement("select",{is:t.is}):i.createElement("select"),t.multiple?a.multiple=!0:t.size&&(a.size=t.size);break;default:a=typeof t.is=="string"?i.createElement(n,{is:t.is}):i.createElement(n)}}a[ba]=e,a[Na]=t;a:for(i=e.child;i!==null;){if(i.tag===5||i.tag===6)a.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===e)break a;for(;i.sibling===null;){if(i.return===null||i.return===e)break a;i=i.return}i.sibling.return=i.return,i=i.sibling}e.stateNode=a;a:switch(va(a,n,t),n){case"button":case"input":case"select":case"textarea":a=!!t.autoFocus;break a;case"img":a=!0;break a;default:a=!1}a&&le(e)}}return $(e),e.flags&=-16777217,null;case 6:if(a&&e.stateNode!=null)a.memoizedProps!==t&&le(e);else{if(typeof t!="string"&&e.stateNode===null)throw Error(b(166));if(a=Re.current,ft(e)){if(a=e.stateNode,n=e.memoizedProps,t=null,i=ka,i!==null)switch(i.tag){case 27:case 5:t=i.memoizedProps}a[ba]=e,a=!!(a.nodeValue===n||t!==null&&t.suppressHydrationWarning===!0||Km(a.nodeValue,n)),a||sn(e)}else a=yo(a).createTextNode(t),a[ba]=e,e.stateNode=a}return $(e),null;case 13:if(t=e.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(i=ft(e),t!==null&&t.dehydrated!==null){if(a===null){if(!i)throw Error(b(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(b(317));i[ba]=e}else ti(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;$(e),i=!1}else i=tr(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(fe(e),e):(fe(e),null)}if(fe(e),e.flags&128)return e.lanes=n,e;if(n=t!==null,a=a!==null&&a.memoizedState!==null,n){t=e.child,i=null,t.alternate!==null&&t.alternate.memoizedState!==null&&t.alternate.memoizedState.cachePool!==null&&(i=t.alternate.memoizedState.cachePool.pool);var o=null;t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(o=t.memoizedState.cachePool.pool),o!==i&&(t.flags|=2048)}return n!==a&&n&&(e.child.flags|=8192),Ei(e,e.updateQueue),$(e),null;case 4:return Xn(),a===null&&ps(e.stateNode.containerInfo),$(e),null;case 10:return pe(e.type),$(e),null;case 19:if(pa(ra),i=e.memoizedState,i===null)return $(e),null;if(t=(e.flags&128)!==0,o=i.rendering,o===null)if(t)pt(i,!1);else{if(aa!==0||a!==null&&a.flags&128)for(a=e.child;a!==null;){if(o=lo(a),o!==null){for(e.flags|=128,pt(i,!1),a=o.updateQueue,e.updateQueue=a,Ei(e,a),e.subtreeFlags=0,a=n,n=e.child;n!==null;)td(n,a),n=n.sibling;return P(ra,ra.current&1|2),e.child}a=a.sibling}i.tail!==null&&ee()>mo&&(e.flags|=128,t=!0,pt(i,!1),e.lanes=4194304)}else{if(!t)if(a=lo(o),a!==null){if(e.flags|=128,t=!0,a=a.updateQueue,e.updateQueue=a,Ei(e,a),pt(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!K)return $(e),null}else 2*ee()-i.renderingStartTime>mo&&n!==536870912&&(e.flags|=128,t=!0,pt(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(a=i.last,a!==null?a.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=ee(),e.sibling=null,a=ra.current,P(ra,t?a&1|2:a&1),e):($(e),null);case 22:case 23:return fe(e),Ju(),t=e.memoizedState!==null,a!==null?a.memoizedState!==null!==t&&(e.flags|=8192):t&&(e.flags|=8192),t?n&536870912&&!(e.flags&128)&&($(e),e.subtreeFlags&6&&(e.flags|=8192)):$(e),n=e.updateQueue,n!==null&&Ei(e,n.retryQueue),n=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(e.flags|=2048),a!==null&&pa(tn),null;case 24:return n=null,a!==null&&(n=a.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),pe(sa),$(e),null;case 25:return null;case 30:return null}throw Error(b(156,e.tag))}function lp(a,e){switch(Xu(e),e.tag){case 1:return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 3:return pe(sa),Xn(),a=e.flags,a&65536&&!(a&128)?(e.flags=a&-65537|128,e):null;case 26:case 27:case 5:return Ji(e),null;case 13:if(fe(e),a=e.memoizedState,a!==null&&a.dehydrated!==null){if(e.alternate===null)throw Error(b(340));ti()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 19:return pa(ra),null;case 4:return Xn(),null;case 10:return pe(e.type),null;case 22:case 23:return fe(e),Ju(),a!==null&&pa(tn),a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 24:return pe(sa),null;case 25:return null;default:return null}}function tm(a,e){switch(Xu(e),e.tag){case 3:pe(sa),Xn();break;case 26:case 27:case 5:Ji(e);break;case 4:Xn();break;case 13:fe(e);break;case 19:pa(ra);break;case 10:pe(e.type);break;case 22:case 23:fe(e),Ju(),a!==null&&pa(tn);break;case 24:pe(sa)}}function ri(a,e){try{var n=e.updateQueue,t=n!==null?n.lastEffect:null;if(t!==null){var i=t.next;n=i;do{if((n.tag&a)===a){t=void 0;var o=n.create,l=n.inst;t=o(),l.destroy=t}n=n.next}while(n!==i)}}catch(u){V(e,e.return,u)}}function Qe(a,e,n){try{var t=e.updateQueue,i=t!==null?t.lastEffect:null;if(i!==null){var o=i.next;t=o;do{if((t.tag&a)===a){var l=t.inst,u=l.destroy;if(u!==void 0){l.destroy=void 0,i=e;var s=n,d=u;try{d()}catch(y){V(i,s,y)}}}t=t.next}while(t!==o)}}catch(y){V(e,e.return,y)}}function im(a){var e=a.updateQueue;if(e!==null){var n=a.stateNode;try{cd(e,n)}catch(t){V(a,a.return,t)}}}function om(a,e,n){n.props=dn(a.type,a.memoizedProps),n.state=a.memoizedState;try{n.componentWillUnmount()}catch(t){V(a,e,t)}}function xt(a,e){try{var n=a.ref;if(n!==null){switch(a.tag){case 26:case 27:case 5:var t=a.stateNode;break;case 30:t=a.stateNode;break;default:t=a.stateNode}typeof n=="function"?a.refCleanup=n(t):n.current=t}}catch(i){V(a,e,i)}}function Ia(a,e){var n=a.ref,t=a.refCleanup;if(n!==null)if(typeof t=="function")try{t()}catch(i){V(a,e,i)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){V(a,e,i)}else n.current=null}function lm(a){var e=a.type,n=a.memoizedProps,t=a.stateNode;try{a:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&t.focus();break a;case"img":n.src?t.src=n.src:n.srcSet&&(t.srcset=n.srcSet)}}catch(i){V(a,a.return,i)}}function fl(a,e,n){try{var t=a.stateNode;Ep(t,a.type,n,e),t[Na]=e}catch(i){V(a,a.return,i)}}function um(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&we(a.type)||a.tag===4}function hl(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||um(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&we(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function iu(a,e,n){var t=a.tag;if(t===5||t===6)a=a.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(a),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=_o));else if(t!==4&&(t===27&&we(a.type)&&(n=a.stateNode,e=null),a=a.child,a!==null))for(iu(a,e,n),a=a.sibling;a!==null;)iu(a,e,n),a=a.sibling}function co(a,e,n){var t=a.tag;if(t===5||t===6)a=a.stateNode,e?n.insertBefore(a,e):n.appendChild(a);else if(t!==4&&(t===27&&we(a.type)&&(n=a.stateNode),a=a.child,a!==null))for(co(a,e,n),a=a.sibling;a!==null;)co(a,e,n),a=a.sibling}function sm(a){var e=a.stateNode,n=a.memoizedProps;try{for(var t=a.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);va(e,t,n),e[ba]=a,e[Na]=n}catch(o){V(a,a.return,o)}}var se=!1,ia=!1,pl=!1,Nr=typeof WeakSet=="function"?WeakSet:Set,ma=null;function up(a,e){if(a=a.containerInfo,mu=To,a=Fc(a),Ku(a)){if("selectionStart"in a)var n={start:a.selectionStart,end:a.selectionEnd};else a:{n=(n=a.ownerDocument)&&n.defaultView||window;var t=n.getSelection&&n.getSelection();if(t&&t.rangeCount!==0){n=t.anchorNode;var i=t.anchorOffset,o=t.focusNode;t=t.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var l=0,u=-1,s=-1,d=0,y=0,g=a,f=null;e:for(;;){for(var p;g!==n||i!==0&&g.nodeType!==3||(u=l+i),g!==o||t!==0&&g.nodeType!==3||(s=l+t),g.nodeType===3&&(l+=g.nodeValue.length),(p=g.firstChild)!==null;)f=g,g=p;for(;;){if(g===a)break e;if(f===n&&++d===i&&(u=l),f===o&&++y===t&&(s=l),(p=g.nextSibling)!==null)break;g=f,f=g.parentNode}g=p}n=u===-1||s===-1?null:{start:u,end:s}}else n=null}n=n||{start:0,end:0}}else n=null;for(fu={focusedElem:a,selectionRange:n},To=!1,ma=e;ma!==null;)if(e=ma,a=e.child,(e.subtreeFlags&1024)!==0&&a!==null)a.return=e,ma=a;else for(;ma!==null;){switch(e=ma,o=e.alternate,a=e.flags,e.tag){case 0:break;case 11:case 15:break;case 1:if(a&1024&&o!==null){a=void 0,n=e,i=o.memoizedProps,o=o.memoizedState,t=n.stateNode;try{var S=dn(n.type,i,n.elementType===n.type);a=t.getSnapshotBeforeUpdate(S,o),t.__reactInternalSnapshotBeforeUpdate=a}catch(A){V(n,n.return,A)}}break;case 3:if(a&1024){if(a=e.stateNode.containerInfo,n=a.nodeType,n===9)pu(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":pu(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(a&1024)throw Error(b(163))}if(a=e.sibling,a!==null){a.return=e.return,ma=a;break}ma=e.return}}function rm(a,e,n){var t=n.flags;switch(n.tag){case 0:case 11:case 15:ke(a,n),t&4&&ri(5,n);break;case 1:if(ke(a,n),t&4)if(a=n.stateNode,e===null)try{a.componentDidMount()}catch(l){V(n,n.return,l)}else{var i=dn(n.type,e.memoizedProps);e=e.memoizedState;try{a.componentDidUpdate(i,e,a.__reactInternalSnapshotBeforeUpdate)}catch(l){V(n,n.return,l)}}t&64&&im(n),t&512&&xt(n,n.return);break;case 3:if(ke(a,n),t&64&&(a=n.updateQueue,a!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{cd(a,e)}catch(l){V(n,n.return,l)}}break;case 27:e===null&&t&4&&sm(n);case 26:case 5:ke(a,n),e===null&&t&4&&lm(n),t&512&&xt(n,n.return);break;case 12:ke(a,n);break;case 13:ke(a,n),t&4&&mm(a,n),t&64&&(a=n.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(n=gp.bind(null,n),Rp(a,n))));break;case 22:if(t=n.memoizedState!==null||se,!t){e=e!==null&&e.memoizedState!==null||ia,i=se;var o=ia;se=t,(ia=e)&&!o?Ae(a,n,(n.subtreeFlags&8772)!==0):ke(a,n),se=i,ia=o}break;case 30:break;default:ke(a,n)}}function cm(a){var e=a.alternate;e!==null&&(a.alternate=null,cm(e)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(e=a.stateNode,e!==null&&Uu(e)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var J=null,Ma=!1;function ue(a,e,n){for(n=n.child;n!==null;)dm(a,e,n),n=n.sibling}function dm(a,e,n){if(Ra&&typeof Ra.onCommitFiberUnmount=="function")try{Ra.onCommitFiberUnmount($t,n)}catch{}switch(n.tag){case 26:ia||Ia(n,e),ue(a,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ia||Ia(n,e);var t=J,i=Ma;we(n.type)&&(J=n.stateNode,Ma=!1),ue(a,e,n),qt(n.stateNode),J=t,Ma=i;break;case 5:ia||Ia(n,e);case 6:if(t=J,i=Ma,J=null,ue(a,e,n),J=t,Ma=i,J!==null)if(Ma)try{(J.nodeType===9?J.body:J.nodeName==="HTML"?J.ownerDocument.body:J).removeChild(n.stateNode)}catch(o){V(n,e,o)}else try{J.removeChild(n.stateNode)}catch(o){V(n,e,o)}break;case 18:J!==null&&(Ma?(a=J,_r(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.stateNode),Pt(a)):_r(J,n.stateNode));break;case 4:t=J,i=Ma,J=n.stateNode.containerInfo,Ma=!0,ue(a,e,n),J=t,Ma=i;break;case 0:case 11:case 14:case 15:ia||Qe(2,n,e),ia||Qe(4,n,e),ue(a,e,n);break;case 1:ia||(Ia(n,e),t=n.stateNode,typeof t.componentWillUnmount=="function"&&om(n,e,t)),ue(a,e,n);break;case 21:ue(a,e,n);break;case 22:ia=(t=ia)||n.memoizedState!==null,ue(a,e,n),ia=t;break;default:ue(a,e,n)}}function mm(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{Pt(a)}catch(n){V(e,e.return,n)}}function sp(a){switch(a.tag){case 13:case 19:var e=a.stateNode;return e===null&&(e=a.stateNode=new Nr),e;case 22:return a=a.stateNode,e=a._retryCache,e===null&&(e=a._retryCache=new Nr),e;default:throw Error(b(435,a.tag))}}function gl(a,e){var n=sp(a);e.forEach(function(t){var i=yp.bind(null,a,t);n.has(t)||(n.add(t),t.then(i,i))})}function za(a,e){var n=e.deletions;if(n!==null)for(var t=0;t<n.length;t++){var i=n[t],o=a,l=e,u=l;a:for(;u!==null;){switch(u.tag){case 27:if(we(u.type)){J=u.stateNode,Ma=!1;break a}break;case 5:J=u.stateNode,Ma=!1;break a;case 3:case 4:J=u.stateNode.containerInfo,Ma=!0;break a}u=u.return}if(J===null)throw Error(b(160));dm(o,l,i),J=null,Ma=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(e.subtreeFlags&13878)for(e=e.child;e!==null;)fm(e,a),e=e.sibling}var Ja=null;function fm(a,e){var n=a.alternate,t=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:za(e,a),Ca(a),t&4&&(Qe(3,a,a.return),ri(3,a),Qe(5,a,a.return));break;case 1:za(e,a),Ca(a),t&512&&(ia||n===null||Ia(n,n.return)),t&64&&se&&(a=a.updateQueue,a!==null&&(t=a.callbacks,t!==null&&(n=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:var i=Ja;if(za(e,a),Ca(a),t&512&&(ia||n===null||Ia(n,n.return)),t&4){var o=n!==null?n.memoizedState:null;if(t=a.memoizedState,n===null)if(t===null)if(a.stateNode===null){a:{t=a.type,n=a.memoizedProps,i=i.ownerDocument||i;e:switch(t){case"title":o=i.getElementsByTagName("title")[0],(!o||o[ei]||o[ba]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=i.createElement(t),i.head.insertBefore(o,i.querySelector("head > title"))),va(o,t,n),o[ba]=a,fa(o),t=o;break a;case"link":var l=Vr("link","href",i).get(t+(n.href||""));if(l){for(var u=0;u<l.length;u++)if(o=l[u],o.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&o.getAttribute("rel")===(n.rel==null?null:n.rel)&&o.getAttribute("title")===(n.title==null?null:n.title)&&o.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){l.splice(u,1);break e}}o=i.createElement(t),va(o,t,n),i.head.appendChild(o);break;case"meta":if(l=Vr("meta","content",i).get(t+(n.content||""))){for(u=0;u<l.length;u++)if(o=l[u],o.getAttribute("content")===(n.content==null?null:""+n.content)&&o.getAttribute("name")===(n.name==null?null:n.name)&&o.getAttribute("property")===(n.property==null?null:n.property)&&o.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute("charset")===(n.charSet==null?null:n.charSet)){l.splice(u,1);break e}}o=i.createElement(t),va(o,t,n),i.head.appendChild(o);break;default:throw Error(b(468,t))}o[ba]=a,fa(o),t=o}a.stateNode=t}else Zr(i,a.type,a.stateNode);else a.stateNode=Xr(i,t,a.memoizedProps);else o!==t?(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,t===null?Zr(i,a.type,a.stateNode):Xr(i,t,a.memoizedProps)):t===null&&a.stateNode!==null&&fl(a,a.memoizedProps,n.memoizedProps)}break;case 27:za(e,a),Ca(a),t&512&&(ia||n===null||Ia(n,n.return)),n!==null&&t&4&&fl(a,a.memoizedProps,n.memoizedProps);break;case 5:if(za(e,a),Ca(a),t&512&&(ia||n===null||Ia(n,n.return)),a.flags&32){i=a.stateNode;try{Zn(i,"")}catch(p){V(a,a.return,p)}}t&4&&a.stateNode!=null&&(i=a.memoizedProps,fl(a,i,n!==null?n.memoizedProps:i)),t&1024&&(pl=!0);break;case 6:if(za(e,a),Ca(a),t&4){if(a.stateNode===null)throw Error(b(162));t=a.memoizedProps,n=a.stateNode;try{n.nodeValue=t}catch(p){V(a,a.return,p)}}break;case 3:if(Xi=null,i=Ja,Ja=vo(e.containerInfo),za(e,a),Ja=i,Ca(a),t&4&&n!==null&&n.memoizedState.isDehydrated)try{Pt(e.containerInfo)}catch(p){V(a,a.return,p)}pl&&(pl=!1,hm(a));break;case 4:t=Ja,Ja=vo(a.stateNode.containerInfo),za(e,a),Ca(a),Ja=t;break;case 12:za(e,a),Ca(a);break;case 13:za(e,a),Ca(a),a.child.flags&8192&&a.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(ms=ee()),t&4&&(t=a.updateQueue,t!==null&&(a.updateQueue=null,gl(a,t)));break;case 22:i=a.memoizedState!==null;var s=n!==null&&n.memoizedState!==null,d=se,y=ia;if(se=d||i,ia=y||s,za(e,a),ia=y,se=d,Ca(a),t&8192)a:for(e=a.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,i&&(n===null||s||se||ia||$e(a)),n=null,e=a;;){if(e.tag===5||e.tag===26){if(n===null){s=n=e;try{if(o=s.stateNode,i)l=o.style,typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none";else{u=s.stateNode;var g=s.memoizedProps.style,f=g!=null&&g.hasOwnProperty("display")?g.display:null;u.style.display=f==null||typeof f=="boolean"?"":(""+f).trim()}}catch(p){V(s,s.return,p)}}}else if(e.tag===6){if(n===null){s=e;try{s.stateNode.nodeValue=i?"":s.memoizedProps}catch(p){V(s,s.return,p)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===a)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break a;for(;e.sibling===null;){if(e.return===null||e.return===a)break a;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}t&4&&(t=a.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,gl(a,n))));break;case 19:za(e,a),Ca(a),t&4&&(t=a.updateQueue,t!==null&&(a.updateQueue=null,gl(a,t)));break;case 30:break;case 21:break;default:za(e,a),Ca(a)}}function Ca(a){var e=a.flags;if(e&2){try{for(var n,t=a.return;t!==null;){if(um(t)){n=t;break}t=t.return}if(n==null)throw Error(b(160));switch(n.tag){case 27:var i=n.stateNode,o=hl(a);co(a,o,i);break;case 5:var l=n.stateNode;n.flags&32&&(Zn(l,""),n.flags&=-33);var u=hl(a);co(a,u,l);break;case 3:case 4:var s=n.stateNode.containerInfo,d=hl(a);iu(a,d,s);break;default:throw Error(b(161))}}catch(y){V(a,a.return,y)}a.flags&=-3}e&4096&&(a.flags&=-4097)}function hm(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var e=a;hm(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),a=a.sibling}}function ke(a,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)rm(a,e.alternate,e),e=e.sibling}function $e(a){for(a=a.child;a!==null;){var e=a;switch(e.tag){case 0:case 11:case 14:case 15:Qe(4,e,e.return),$e(e);break;case 1:Ia(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&om(e,e.return,n),$e(e);break;case 27:qt(e.stateNode);case 26:case 5:Ia(e,e.return),$e(e);break;case 22:e.memoizedState===null&&$e(e);break;case 30:$e(e);break;default:$e(e)}a=a.sibling}}function Ae(a,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var t=e.alternate,i=a,o=e,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ae(i,o,n),ri(4,o);break;case 1:if(Ae(i,o,n),t=o,i=t.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(d){V(t,t.return,d)}if(t=o,i=t.updateQueue,i!==null){var u=t.stateNode;try{var s=i.shared.hiddenCallbacks;if(s!==null)for(i.shared.hiddenCallbacks=null,i=0;i<s.length;i++)rd(s[i],u)}catch(d){V(t,t.return,d)}}n&&l&64&&im(o),xt(o,o.return);break;case 27:sm(o);case 26:case 5:Ae(i,o,n),n&&t===null&&l&4&&lm(o),xt(o,o.return);break;case 12:Ae(i,o,n);break;case 13:Ae(i,o,n),n&&l&4&&mm(i,o);break;case 22:o.memoizedState===null&&Ae(i,o,n),xt(o,o.return);break;case 30:break;default:Ae(i,o,n)}e=e.sibling}}function ss(a,e){var n=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==n&&(a!=null&&a.refCount++,n!=null&&oi(n))}function rs(a,e){a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&oi(a))}function Wa(a,e,n,t){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)pm(a,e,n,t),e=e.sibling}function pm(a,e,n,t){var i=e.flags;switch(e.tag){case 0:case 11:case 15:Wa(a,e,n,t),i&2048&&ri(9,e);break;case 1:Wa(a,e,n,t);break;case 3:Wa(a,e,n,t),i&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&oi(a)));break;case 12:if(i&2048){Wa(a,e,n,t),a=e.stateNode;try{var o=e.memoizedProps,l=o.id,u=o.onPostCommit;typeof u=="function"&&u(l,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(s){V(e,e.return,s)}}else Wa(a,e,n,t);break;case 13:Wa(a,e,n,t);break;case 23:break;case 22:o=e.stateNode,l=e.alternate,e.memoizedState!==null?o._visibility&2?Wa(a,e,n,t):Ut(a,e):o._visibility&2?Wa(a,e,n,t):(o._visibility|=2,Tn(a,e,n,t,(e.subtreeFlags&10256)!==0)),i&2048&&ss(l,e);break;case 24:Wa(a,e,n,t),i&2048&&rs(e.alternate,e);break;default:Wa(a,e,n,t)}}function Tn(a,e,n,t,i){for(i=i&&(e.subtreeFlags&10256)!==0,e=e.child;e!==null;){var o=a,l=e,u=n,s=t,d=l.flags;switch(l.tag){case 0:case 11:case 15:Tn(o,l,u,s,i),ri(8,l);break;case 23:break;case 22:var y=l.stateNode;l.memoizedState!==null?y._visibility&2?Tn(o,l,u,s,i):Ut(o,l):(y._visibility|=2,Tn(o,l,u,s,i)),i&&d&2048&&ss(l.alternate,l);break;case 24:Tn(o,l,u,s,i),i&&d&2048&&rs(l.alternate,l);break;default:Tn(o,l,u,s,i)}e=e.sibling}}function Ut(a,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=a,t=e,i=t.flags;switch(t.tag){case 22:Ut(n,t),i&2048&&ss(t.alternate,t);break;case 24:Ut(n,t),i&2048&&rs(t.alternate,t);break;default:Ut(n,t)}e=e.sibling}}var Tt=8192;function yn(a){if(a.subtreeFlags&Tt)for(a=a.child;a!==null;)gm(a),a=a.sibling}function gm(a){switch(a.tag){case 26:yn(a),a.flags&Tt&&a.memoizedState!==null&&wp(Ja,a.memoizedState,a.memoizedProps);break;case 5:yn(a);break;case 3:case 4:var e=Ja;Ja=vo(a.stateNode.containerInfo),yn(a),Ja=e;break;case 22:a.memoizedState===null&&(e=a.alternate,e!==null&&e.memoizedState!==null?(e=Tt,Tt=16777216,yn(a),Tt=e):yn(a));break;default:yn(a)}}function ym(a){var e=a.alternate;if(e!==null&&(a=e.child,a!==null)){e.child=null;do e=a.sibling,a.sibling=null,a=e;while(a!==null)}}function gt(a){var e=a.deletions;if(a.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var t=e[n];ma=t,bm(t,a)}ym(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)vm(a),a=a.sibling}function vm(a){switch(a.tag){case 0:case 11:case 15:gt(a),a.flags&2048&&Qe(9,a,a.return);break;case 3:gt(a);break;case 12:gt(a);break;case 22:var e=a.stateNode;a.memoizedState!==null&&e._visibility&2&&(a.return===null||a.return.tag!==13)?(e._visibility&=-3,Yi(a)):gt(a);break;default:gt(a)}}function Yi(a){var e=a.deletions;if(a.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var t=e[n];ma=t,bm(t,a)}ym(a)}for(a=a.child;a!==null;){switch(e=a,e.tag){case 0:case 11:case 15:Qe(8,e,e.return),Yi(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,Yi(e));break;default:Yi(e)}a=a.sibling}}function bm(a,e){for(;ma!==null;){var n=ma;switch(n.tag){case 0:case 11:case 15:Qe(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var t=n.memoizedState.cachePool.pool;t!=null&&t.refCount++}break;case 24:oi(n.memoizedState.cache)}if(t=n.child,t!==null)t.return=n,ma=t;else a:for(n=a;ma!==null;){t=ma;var i=t.sibling,o=t.return;if(cm(t),t===n){ma=null;break a}if(i!==null){i.return=o,ma=i;break a}ma=o}}}var rp={getCacheForType:function(a){var e=Sa(sa),n=e.data.get(a);return n===void 0&&(n=a(),e.data.set(a,n)),n}},cp=typeof WeakMap=="function"?WeakMap:Map,Y=0,Z=null,B=null,H=0,L=0,xa=null,xe=!1,ut=!1,cs=!1,be=0,aa=0,Xe=0,on=0,ds=0,Va=0,Wn=0,Rt=null,Ea=null,ou=!1,ms=0,mo=1/0,fo=null,Be=null,ya=0,He=null,$n=null,Yn=0,lu=0,uu=null,Sm=null,Gt=0,su=null;function qa(){if(Y&2&&H!==0)return H&-H;if(N.T!==null){var a=wn;return a!==0?a:hs()}return Cc()}function Tm(){Va===0&&(Va=!(H&536870912)||K?Ec():536870912);var a=Za.current;return a!==null&&(a.flags|=32),Va}function Ba(a,e,n){(a===Z&&(L===2||L===9)||a.cancelPendingCommit!==null)&&(In(a,0),Ue(a,H,Va,!1)),ai(a,n),(!(Y&2)||a!==Z)&&(a===Z&&(!(Y&2)&&(on|=n),aa===4&&Ue(a,H,Va,!1)),ie(a))}function km(a,e,n){if(Y&6)throw Error(b(327));var t=!n&&(e&124)===0&&(e&a.expiredLanes)===0||It(a,e),i=t?fp(a,e):yl(a,e,!0),o=t;do{if(i===0){ut&&!t&&Ue(a,e,0,!1);break}else{if(n=a.current.alternate,o&&!dp(n)){i=yl(a,e,!1),o=!1;continue}if(i===2){if(o=e,a.errorRecoveryDisabledLanes&o)var l=0;else l=a.pendingLanes&-536870913,l=l!==0?l:l&536870912?536870912:0;if(l!==0){e=l;a:{var u=a;i=Rt;var s=u.current.memoizedState.isDehydrated;if(s&&(In(u,l).flags|=256),l=yl(u,l,!1),l!==2){if(cs&&!s){u.errorRecoveryDisabledLanes|=o,on|=o,i=4;break a}o=Ea,Ea=i,o!==null&&(Ea===null?Ea=o:Ea.push.apply(Ea,o))}i=l}if(o=!1,i!==2)continue}}if(i===1){In(a,0),Ue(a,e,0,!0);break}a:{switch(t=a,o=i,o){case 0:case 1:throw Error(b(345));case 4:if((e&4194048)!==e)break;case 6:Ue(t,e,Va,!xe);break a;case 2:Ea=null;break;case 3:case 5:break;default:throw Error(b(329))}if((e&62914560)===e&&(i=ms+300-ee(),10<i)){if(Ue(t,e,Va,!xe),Eo(t,0,!0)!==0)break a;t.timeoutHandle=Lm(Dr.bind(null,t,n,Ea,fo,ou,e,Va,on,Wn,xe,o,2,-0,0),i);break a}Dr(t,n,Ea,fo,ou,e,Va,on,Wn,xe,o,0,-0,0)}}break}while(!0);ie(a)}function Dr(a,e,n,t,i,o,l,u,s,d,y,g,f,p){if(a.timeoutHandle=-1,g=e.subtreeFlags,(g&8192||(g&16785408)===16785408)&&(Zt={stylesheets:null,count:0,unsuspend:Zp},gm(e),g=Jp(),g!==null)){a.cancelPendingCommit=g(Cr.bind(null,a,e,o,n,t,i,l,u,s,y,1,f,p)),Ue(a,o,l,!d);return}Cr(a,e,o,n,t,i,l,u,s)}function dp(a){for(var e=a;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var t=0;t<n.length;t++){var i=n[t],o=i.getSnapshot;i=i.value;try{if(!Ha(o(),i))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ue(a,e,n,t){e&=~ds,e&=~on,a.suspendedLanes|=e,a.pingedLanes&=~e,t&&(a.warmLanes|=e),t=a.expirationTimes;for(var i=e;0<i;){var o=31-Ga(i),l=1<<o;t[o]=-1,i&=~l}n!==0&&Dc(a,n,e)}function Bo(){return Y&6?!0:(ci(0),!1)}function fs(){if(B!==null){if(L===0)var a=B.return;else a=B,me=pn=null,Iu(a),Ln=null,Qt=0,a=B;for(;a!==null;)tm(a.alternate,a),a=a.return;B=null}}function In(a,e){var n=a.timeoutHandle;n!==-1&&(a.timeoutHandle=-1,Dp(n)),n=a.cancelPendingCommit,n!==null&&(a.cancelPendingCommit=null,n()),fs(),Z=a,B=n=he(a.current,null),H=e,L=0,xa=null,xe=!1,ut=It(a,e),cs=!1,Wn=Va=ds=on=Xe=aa=0,Ea=Rt=null,ou=!1,e&8&&(e|=e&32);var t=a.entangledLanes;if(t!==0)for(a=a.entanglements,t&=e;0<t;){var i=31-Ga(t),o=1<<i;e|=a[i],t&=~o}return be=e,Co(),n}function Am(a,e){x=null,N.H=oo,e===li||e===Uo?(e=ur(),L=3):e===ud?(e=ur(),L=4):L=e===Wd?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,xa=e,B===null&&(aa=1,so(a,Xa(e,a.current)))}function Om(){var a=N.H;return N.H=oo,a===null?oo:a}function jm(){var a=N.A;return N.A=rp,a}function ru(){aa=4,xe||(H&4194048)!==H&&Za.current!==null||(ut=!0),!(Xe&134217727)&&!(on&134217727)||Z===null||Ue(Z,H,Va,!1)}function yl(a,e,n){var t=Y;Y|=2;var i=Om(),o=jm();(Z!==a||H!==e)&&(fo=null,In(a,e)),e=!1;var l=aa;a:do try{if(L!==0&&B!==null){var u=B,s=xa;switch(L){case 8:fs(),l=6;break a;case 3:case 2:case 9:case 6:Za.current===null&&(e=!0);var d=L;if(L=0,xa=null,Rn(a,u,s,d),n&&ut){l=0;break a}break;default:d=L,L=0,xa=null,Rn(a,u,s,d)}}mp(),l=aa;break}catch(y){Am(a,y)}while(!0);return e&&a.shellSuspendCounter++,me=pn=null,Y=t,N.H=i,N.A=o,B===null&&(Z=null,H=0,Co()),l}function mp(){for(;B!==null;)Mm(B)}function fp(a,e){var n=Y;Y|=2;var t=Om(),i=jm();Z!==a||H!==e?(fo=null,mo=ee()+500,In(a,e)):ut=It(a,e);a:do try{if(L!==0&&B!==null){e=B;var o=xa;e:switch(L){case 1:L=0,xa=null,Rn(a,e,o,1);break;case 2:case 9:if(lr(o)){L=0,xa=null,zr(e);break}e=function(){L!==2&&L!==9||Z!==a||(L=7),ie(a)},o.then(e,e);break a;case 3:L=7;break a;case 4:L=5;break a;case 7:lr(o)?(L=0,xa=null,zr(e)):(L=0,xa=null,Rn(a,e,o,7));break;case 5:var l=null;switch(B.tag){case 26:l=B.memoizedState;case 5:case 27:var u=B;if(!l||Vm(l)){L=0,xa=null;var s=u.sibling;if(s!==null)B=s;else{var d=u.return;d!==null?(B=d,Ho(d)):B=null}break e}}L=0,xa=null,Rn(a,e,o,5);break;case 6:L=0,xa=null,Rn(a,e,o,6);break;case 8:fs(),aa=6;break a;default:throw Error(b(462))}}hp();break}catch(y){Am(a,y)}while(!0);return me=pn=null,N.H=t,N.A=i,Y=n,B!==null?0:(Z=null,H=0,Co(),aa)}function hp(){for(;B!==null&&!qf();)Mm(B)}function Mm(a){var e=nm(a.alternate,a,be);a.memoizedProps=a.pendingProps,e===null?Ho(a):B=e}function zr(a){var e=a,n=e.alternate;switch(e.tag){case 15:case 0:e=Ar(n,e,e.pendingProps,e.type,void 0,H);break;case 11:e=Ar(n,e,e.pendingProps,e.type.render,e.ref,H);break;case 5:Iu(e);default:tm(n,e),e=B=td(e,be),e=nm(n,e,be)}a.memoizedProps=a.pendingProps,e===null?Ho(a):B=e}function Rn(a,e,n,t){me=pn=null,Iu(e),Ln=null,Qt=0;var i=e.return;try{if(tp(a,i,e,n,H)){aa=1,so(a,Xa(n,a.current)),B=null;return}}catch(o){if(i!==null)throw B=i,o;aa=1,so(a,Xa(n,a.current)),B=null;return}e.flags&32768?(K||t===1?a=!0:ut||H&536870912?a=!1:(xe=a=!0,(t===2||t===9||t===3||t===6)&&(t=Za.current,t!==null&&t.tag===13&&(t.flags|=16384))),Em(e,a)):Ho(e)}function Ho(a){var e=a;do{if(e.flags&32768){Em(e,xe);return}a=e.return;var n=op(e.alternate,e,be);if(n!==null){B=n;return}if(e=e.sibling,e!==null){B=e;return}B=e=a}while(e!==null);aa===0&&(aa=5)}function Em(a,e){do{var n=lp(a.alternate,a);if(n!==null){n.flags&=32767,B=n;return}if(n=a.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(a=a.sibling,a!==null)){B=a;return}B=a=n}while(a!==null);aa=6,B=null}function Cr(a,e,n,t,i,o,l,u,s){a.cancelPendingCommit=null;do Ko();while(ya!==0);if(Y&6)throw Error(b(327));if(e!==null){if(e===a.current)throw Error(b(177));if(o=e.lanes|e.childLanes,o|=_u,Zf(a,n,o,l,u,s),a===Z&&(B=Z=null,H=0),$n=e,He=a,Yn=n,lu=o,uu=i,Sm=t,e.subtreeFlags&10256||e.flags&10256?(a.callbackNode=null,a.callbackPriority=0,vp(Fi,function(){return xm(),null})):(a.callbackNode=null,a.callbackPriority=0),t=(e.flags&13878)!==0,e.subtreeFlags&13878||t){t=N.T,N.T=null,i=_.p,_.p=2,l=Y,Y|=4;try{up(a,e,n)}finally{Y=l,_.p=i,N.T=t}}ya=1,Nm(),Dm(),zm()}}function Nm(){if(ya===1){ya=0;var a=He,e=$n,n=(e.flags&13878)!==0;if(e.subtreeFlags&13878||n){n=N.T,N.T=null;var t=_.p;_.p=2;var i=Y;Y|=4;try{fm(e,a);var o=fu,l=Fc(a.containerInfo),u=o.focusedElem,s=o.selectionRange;if(l!==u&&u&&u.ownerDocument&&Jc(u.ownerDocument.documentElement,u)){if(s!==null&&Ku(u)){var d=s.start,y=s.end;if(y===void 0&&(y=d),"selectionStart"in u)u.selectionStart=d,u.selectionEnd=Math.min(y,u.value.length);else{var g=u.ownerDocument||document,f=g&&g.defaultView||window;if(f.getSelection){var p=f.getSelection(),S=u.textContent.length,A=Math.min(s.start,S),z=s.end===void 0?A:Math.min(s.end,S);!p.extend&&A>z&&(l=z,z=A,A=l);var m=$s(u,A),c=$s(u,z);if(m&&c&&(p.rangeCount!==1||p.anchorNode!==m.node||p.anchorOffset!==m.offset||p.focusNode!==c.node||p.focusOffset!==c.offset)){var h=g.createRange();h.setStart(m.node,m.offset),p.removeAllRanges(),A>z?(p.addRange(h),p.extend(c.node,c.offset)):(h.setEnd(c.node,c.offset),p.addRange(h))}}}}for(g=[],p=u;p=p.parentNode;)p.nodeType===1&&g.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof u.focus=="function"&&u.focus(),u=0;u<g.length;u++){var v=g[u];v.element.scrollLeft=v.left,v.element.scrollTop=v.top}}To=!!mu,fu=mu=null}finally{Y=i,_.p=t,N.T=n}}a.current=e,ya=2}}function Dm(){if(ya===2){ya=0;var a=He,e=$n,n=(e.flags&8772)!==0;if(e.subtreeFlags&8772||n){n=N.T,N.T=null;var t=_.p;_.p=2;var i=Y;Y|=4;try{rm(a,e.alternate,e)}finally{Y=i,_.p=t,N.T=n}}ya=3}}function zm(){if(ya===4||ya===3){ya=0,Bf();var a=He,e=$n,n=Yn,t=Sm;e.subtreeFlags&10256||e.flags&10256?ya=5:(ya=0,$n=He=null,Cm(a,a.pendingLanes));var i=a.pendingLanes;if(i===0&&(Be=null),xu(n),e=e.stateNode,Ra&&typeof Ra.onCommitFiberRoot=="function")try{Ra.onCommitFiberRoot($t,e,void 0,(e.current.flags&128)===128)}catch{}if(t!==null){e=N.T,i=_.p,_.p=2,N.T=null;try{for(var o=a.onRecoverableError,l=0;l<t.length;l++){var u=t[l];o(u.value,{componentStack:u.stack})}}finally{N.T=e,_.p=i}}Yn&3&&Ko(),ie(a),i=a.pendingLanes,n&4194090&&i&42?a===su?Gt++:(Gt=0,su=a):Gt=0,ci(0)}}function Cm(a,e){(a.pooledCacheLanes&=e)===0&&(e=a.pooledCache,e!=null&&(a.pooledCache=null,oi(e)))}function Ko(a){return Nm(),Dm(),zm(),xm()}function xm(){if(ya!==5)return!1;var a=He,e=lu;lu=0;var n=xu(Yn),t=N.T,i=_.p;try{_.p=32>n?32:n,N.T=null,n=uu,uu=null;var o=He,l=Yn;if(ya=0,$n=He=null,Yn=0,Y&6)throw Error(b(331));var u=Y;if(Y|=4,vm(o.current),pm(o,o.current,l,n),Y=u,ci(0,!1),Ra&&typeof Ra.onPostCommitFiberRoot=="function")try{Ra.onPostCommitFiberRoot($t,o)}catch{}return!0}finally{_.p=i,N.T=t,Cm(a,e)}}function xr(a,e,n){e=Xa(n,e),e=eu(a.stateNode,e,2),a=qe(a,e,2),a!==null&&(ai(a,2),ie(a))}function V(a,e,n){if(a.tag===3)xr(a,a,n);else for(;e!==null;){if(e.tag===3){xr(e,a,n);break}else if(e.tag===1){var t=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof t.componentDidCatch=="function"&&(Be===null||!Be.has(t))){a=Xa(n,a),n=Fd(2),t=qe(e,n,2),t!==null&&(Pd(n,t,e,a),ai(t,2),ie(t));break}}e=e.return}}function vl(a,e,n){var t=a.pingCache;if(t===null){t=a.pingCache=new cp;var i=new Set;t.set(e,i)}else i=t.get(e),i===void 0&&(i=new Set,t.set(e,i));i.has(n)||(cs=!0,i.add(n),a=pp.bind(null,a,e,n),e.then(a,a))}function pp(a,e,n){var t=a.pingCache;t!==null&&t.delete(e),a.pingedLanes|=a.suspendedLanes&n,a.warmLanes&=~n,Z===a&&(H&n)===n&&(aa===4||aa===3&&(H&62914560)===H&&300>ee()-ms?!(Y&2)&&In(a,0):ds|=n,Wn===H&&(Wn=0)),ie(a)}function Um(a,e){e===0&&(e=Nc()),a=lt(a,e),a!==null&&(ai(a,e),ie(a))}function gp(a){var e=a.memoizedState,n=0;e!==null&&(n=e.retryLane),Um(a,n)}function yp(a,e){var n=0;switch(a.tag){case 13:var t=a.stateNode,i=a.memoizedState;i!==null&&(n=i.retryLane);break;case 19:t=a.stateNode;break;case 22:t=a.stateNode._retryCache;break;default:throw Error(b(314))}t!==null&&t.delete(e),Um(a,n)}function vp(a,e){return zu(a,e)}var ho=null,kn=null,cu=!1,po=!1,bl=!1,ln=0;function ie(a){a!==kn&&a.next===null&&(kn===null?ho=kn=a:kn=kn.next=a),po=!0,cu||(cu=!0,Sp())}function ci(a,e){if(!bl&&po){bl=!0;do for(var n=!1,t=ho;t!==null;){if(a!==0){var i=t.pendingLanes;if(i===0)var o=0;else{var l=t.suspendedLanes,u=t.pingedLanes;o=(1<<31-Ga(42|a)+1)-1,o&=i&~(l&~u),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,Ur(t,o))}else o=H,o=Eo(t,t===Z?o:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),!(o&3)||It(t,o)||(n=!0,Ur(t,o));t=t.next}while(n);bl=!1}}function bp(){Rm()}function Rm(){po=cu=!1;var a=0;ln!==0&&(Np()&&(a=ln),ln=0);for(var e=ee(),n=null,t=ho;t!==null;){var i=t.next,o=Gm(t,e);o===0?(t.next=null,n===null?ho=i:n.next=i,i===null&&(kn=n)):(n=t,(a!==0||o&3)&&(po=!0)),t=i}ci(a)}function Gm(a,e){for(var n=a.suspendedLanes,t=a.pingedLanes,i=a.expirationTimes,o=a.pendingLanes&-62914561;0<o;){var l=31-Ga(o),u=1<<l,s=i[l];s===-1?(!(u&n)||u&t)&&(i[l]=Vf(u,e)):s<=e&&(a.expiredLanes|=u),o&=~u}if(e=Z,n=H,n=Eo(a,a===e?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),t=a.callbackNode,n===0||a===e&&(L===2||L===9)||a.cancelPendingCommit!==null)return t!==null&&t!==null&&Vo(t),a.callbackNode=null,a.callbackPriority=0;if(!(n&3)||It(a,n)){if(e=n&-n,e===a.callbackPriority)return e;switch(t!==null&&Vo(t),xu(n)){case 2:case 8:n=jc;break;case 32:n=Fi;break;case 268435456:n=Mc;break;default:n=Fi}return t=qm.bind(null,a),n=zu(n,t),a.callbackPriority=e,a.callbackNode=n,e}return t!==null&&t!==null&&Vo(t),a.callbackPriority=2,a.callbackNode=null,2}function qm(a,e){if(ya!==0&&ya!==5)return a.callbackNode=null,a.callbackPriority=0,null;var n=a.callbackNode;if(Ko()&&a.callbackNode!==n)return null;var t=H;return t=Eo(a,a===Z?t:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),t===0?null:(km(a,t,e),Gm(a,ee()),a.callbackNode!=null&&a.callbackNode===n?qm.bind(null,a):null)}function Ur(a,e){if(Ko())return null;km(a,e,!0)}function Sp(){zp(function(){Y&6?zu(Oc,bp):Rm()})}function hs(){return ln===0&&(ln=Ec()),ln}function Rr(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:Ri(""+a)}function Gr(a,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,a.id&&n.setAttribute("form",a.id),e.parentNode.insertBefore(n,e),a=new FormData(a),n.parentNode.removeChild(n),a}function Tp(a,e,n,t,i){if(e==="submit"&&n&&n.stateNode===i){var o=Rr((i[Na]||null).action),l=t.submitter;l&&(e=(e=l[Na]||null)?Rr(e.formAction):l.getAttribute("formAction"),e!==null&&(o=e,l=null));var u=new No("action","action",null,t,i);a.push({event:u,listeners:[{instance:null,listener:function(){if(t.defaultPrevented){if(ln!==0){var s=l?Gr(i,l):new FormData(i);Il(n,{pending:!0,data:s,method:i.method,action:o},null,s)}}else typeof o=="function"&&(u.preventDefault(),s=l?Gr(i,l):new FormData(i),Il(n,{pending:!0,data:s,method:i.method,action:o},o,s))},currentTarget:i}]})}}for(var Sl=0;Sl<Ll.length;Sl++){var Tl=Ll[Sl],kp=Tl.toLowerCase(),Ap=Tl[0].toUpperCase()+Tl.slice(1);Pa(kp,"on"+Ap)}Pa(Wc,"onAnimationEnd");Pa($c,"onAnimationIteration");Pa(Ic,"onAnimationStart");Pa("dblclick","onDoubleClick");Pa("focusin","onFocus");Pa("focusout","onBlur");Pa(_h,"onTransitionRun");Pa(Lh,"onTransitionStart");Pa(Yh,"onTransitionCancel");Pa(ad,"onTransitionEnd");Vn("onMouseEnter",["mouseout","mouseover"]);Vn("onMouseLeave",["mouseout","mouseover"]);Vn("onPointerEnter",["pointerout","pointerover"]);Vn("onPointerLeave",["pointerout","pointerover"]);mn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));mn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));mn("onBeforeInput",["compositionend","keypress","textInput","paste"]);mn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));mn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));mn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Xt="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Op=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Xt));function Bm(a,e){e=(e&4)!==0;for(var n=0;n<a.length;n++){var t=a[n],i=t.event;t=t.listeners;a:{var o=void 0;if(e)for(var l=t.length-1;0<=l;l--){var u=t[l],s=u.instance,d=u.currentTarget;if(u=u.listener,s!==o&&i.isPropagationStopped())break a;o=u,i.currentTarget=d;try{o(i)}catch(y){uo(y)}i.currentTarget=null,o=s}else for(l=0;l<t.length;l++){if(u=t[l],s=u.instance,d=u.currentTarget,u=u.listener,s!==o&&i.isPropagationStopped())break a;o=u,i.currentTarget=d;try{o(i)}catch(y){uo(y)}i.currentTarget=null,o=s}}}}function q(a,e){var n=e[Rl];n===void 0&&(n=e[Rl]=new Set);var t=a+"__bubble";n.has(t)||(Hm(e,a,2,!1),n.add(t))}function kl(a,e,n){var t=0;e&&(t|=4),Hm(n,a,t,e)}var Ni="_reactListening"+Math.random().toString(36).slice(2);function ps(a){if(!a[Ni]){a[Ni]=!0,xc.forEach(function(n){n!=="selectionchange"&&(Op.has(n)||kl(n,!1,a),kl(n,!0,a))});var e=a.nodeType===9?a:a.ownerDocument;e===null||e[Ni]||(e[Ni]=!0,kl("selectionchange",!1,e))}}function Hm(a,e,n,t){switch(Pm(e)){case 2:var i=Wp;break;case 8:i=$p;break;default:i=bs}n=i.bind(null,e,n,a),i=void 0,!Hl||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),t?i!==void 0?a.addEventListener(e,n,{capture:!0,passive:i}):a.addEventListener(e,n,!0):i!==void 0?a.addEventListener(e,n,{passive:i}):a.addEventListener(e,n,!1)}function Al(a,e,n,t,i){var o=t;if(!(e&1)&&!(e&2)&&t!==null)a:for(;;){if(t===null)return;var l=t.tag;if(l===3||l===4){var u=t.stateNode.containerInfo;if(u===i)break;if(l===4)for(l=t.return;l!==null;){var s=l.tag;if((s===3||s===4)&&l.stateNode.containerInfo===i)return;l=l.return}for(;u!==null;){if(l=jn(u),l===null)return;if(s=l.tag,s===5||s===6||s===26||s===27){t=o=l;continue a}u=u.parentNode}}t=t.return}_c(function(){var d=o,y=Gu(n),g=[];a:{var f=ed.get(a);if(f!==void 0){var p=No,S=a;switch(a){case"keypress":if(qi(n)===0)break a;case"keydown":case"keyup":p=vh;break;case"focusin":S="focus",p=Io;break;case"focusout":S="blur",p=Io;break;case"beforeblur":case"afterblur":p=Io;break;case"click":if(n.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":p=Ys;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":p=lh;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":p=Th;break;case Wc:case $c:case Ic:p=rh;break;case ad:p=Ah;break;case"scroll":case"scrollend":p=ih;break;case"wheel":p=jh;break;case"copy":case"cut":case"paste":p=dh;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":p=Xs;break;case"toggle":case"beforetoggle":p=Eh}var A=(e&4)!==0,z=!A&&(a==="scroll"||a==="scrollend"),m=A?f!==null?f+"Capture":null:f;A=[];for(var c=d,h;c!==null;){var v=c;if(h=v.stateNode,v=v.tag,v!==5&&v!==26&&v!==27||h===null||m===null||(v=Ht(c,m),v!=null&&A.push(Vt(c,v,h))),z)break;c=c.return}0<A.length&&(f=new p(f,S,null,n,y),g.push({event:f,listeners:A}))}}if(!(e&7)){a:{if(f=a==="mouseover"||a==="pointerover",p=a==="mouseout"||a==="pointerout",f&&n!==Bl&&(S=n.relatedTarget||n.fromElement)&&(jn(S)||S[it]))break a;if((p||f)&&(f=y.window===y?y:(f=y.ownerDocument)?f.defaultView||f.parentWindow:window,p?(S=n.relatedTarget||n.toElement,p=d,S=S?jn(S):null,S!==null&&(z=Wt(S),A=S.tag,S!==z||A!==5&&A!==27&&A!==6)&&(S=null)):(p=null,S=d),p!==S)){if(A=Ys,v="onMouseLeave",m="onMouseEnter",c="mouse",(a==="pointerout"||a==="pointerover")&&(A=Xs,v="onPointerLeave",m="onPointerEnter",c="pointer"),z=p==null?f:St(p),h=S==null?f:St(S),f=new A(v,c+"leave",p,n,y),f.target=z,f.relatedTarget=h,v=null,jn(y)===d&&(A=new A(m,c+"enter",S,n,y),A.target=h,A.relatedTarget=z,v=A),z=v,p&&S)e:{for(A=p,m=S,c=0,h=A;h;h=vn(h))c++;for(h=0,v=m;v;v=vn(v))h++;for(;0<c-h;)A=vn(A),c--;for(;0<h-c;)m=vn(m),h--;for(;c--;){if(A===m||m!==null&&A===m.alternate)break e;A=vn(A),m=vn(m)}A=null}else A=null;p!==null&&qr(g,f,p,A,!1),S!==null&&z!==null&&qr(g,z,S,A,!0)}}a:{if(f=d?St(d):window,p=f.nodeName&&f.nodeName.toLowerCase(),p==="select"||p==="input"&&f.type==="file")var T=Js;else if(ws(f))if(Zc)T=Bh;else{T=Gh;var E=Rh}else p=f.nodeName,!p||p.toLowerCase()!=="input"||f.type!=="checkbox"&&f.type!=="radio"?d&&Ru(d.elementType)&&(T=Js):T=qh;if(T&&(T=T(a,d))){Vc(g,T,n,y);break a}E&&E(a,f,d),a==="focusout"&&d&&f.type==="number"&&d.memoizedProps.value!=null&&ql(f,"number",f.value)}switch(E=d?St(d):window,a){case"focusin":(ws(E)||E.contentEditable==="true")&&(Nn=E,Kl=d,jt=null);break;case"focusout":jt=Kl=Nn=null;break;case"mousedown":_l=!0;break;case"contextmenu":case"mouseup":case"dragend":_l=!1,Is(g,n,y);break;case"selectionchange":if(Kh)break;case"keydown":case"keyup":Is(g,n,y)}var k;if(Hu)a:{switch(a){case"compositionstart":var M="onCompositionStart";break a;case"compositionend":M="onCompositionEnd";break a;case"compositionupdate":M="onCompositionUpdate";break a}M=void 0}else En?Qc(a,n)&&(M="onCompositionEnd"):a==="keydown"&&n.keyCode===229&&(M="onCompositionStart");M&&(Yc&&n.locale!=="ko"&&(En||M!=="onCompositionStart"?M==="onCompositionEnd"&&En&&(k=Lc()):(Ce=y,qu="value"in Ce?Ce.value:Ce.textContent,En=!0)),E=go(d,M),0<E.length&&(M=new Qs(M,a,null,n,y),g.push({event:M,listeners:E}),k?M.data=k:(k=Xc(n),k!==null&&(M.data=k)))),(k=Dh?zh(a,n):Ch(a,n))&&(M=go(d,"onBeforeInput"),0<M.length&&(E=new Qs("onBeforeInput","beforeinput",null,n,y),g.push({event:E,listeners:M}),E.data=k)),Tp(g,a,d,n,y)}Bm(g,e)})}function Vt(a,e,n){return{instance:a,listener:e,currentTarget:n}}function go(a,e){for(var n=e+"Capture",t=[];a!==null;){var i=a,o=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||o===null||(i=Ht(a,n),i!=null&&t.unshift(Vt(a,i,o)),i=Ht(a,e),i!=null&&t.push(Vt(a,i,o))),a.tag===3)return t;a=a.return}return[]}function vn(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function qr(a,e,n,t,i){for(var o=e._reactName,l=[];n!==null&&n!==t;){var u=n,s=u.alternate,d=u.stateNode;if(u=u.tag,s!==null&&s===t)break;u!==5&&u!==26&&u!==27||d===null||(s=d,i?(d=Ht(n,o),d!=null&&l.unshift(Vt(n,d,s))):i||(d=Ht(n,o),d!=null&&l.push(Vt(n,d,s)))),n=n.return}l.length!==0&&a.push({event:e,listeners:l})}var jp=/\r\n?/g,Mp=/\u0000|\uFFFD/g;function Br(a){return(typeof a=="string"?a:""+a).replace(jp,`
`).replace(Mp,"")}function Km(a,e){return e=Br(e),Br(a)===e}function _o(){}function Q(a,e,n,t,i,o){switch(n){case"children":typeof t=="string"?e==="body"||e==="textarea"&&t===""||Zn(a,t):(typeof t=="number"||typeof t=="bigint")&&e!=="body"&&Zn(a,""+t);break;case"className":Ti(a,"class",t);break;case"tabIndex":Ti(a,"tabindex",t);break;case"dir":case"role":case"viewBox":case"width":case"height":Ti(a,n,t);break;case"style":Kc(a,t,o);break;case"data":if(e!=="object"){Ti(a,"data",t);break}case"src":case"href":if(t===""&&(e!=="a"||n!=="href")){a.removeAttribute(n);break}if(t==null||typeof t=="function"||typeof t=="symbol"||typeof t=="boolean"){a.removeAttribute(n);break}t=Ri(""+t),a.setAttribute(n,t);break;case"action":case"formAction":if(typeof t=="function"){a.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(e!=="input"&&Q(a,e,"name",i.name,i,null),Q(a,e,"formEncType",i.formEncType,i,null),Q(a,e,"formMethod",i.formMethod,i,null),Q(a,e,"formTarget",i.formTarget,i,null)):(Q(a,e,"encType",i.encType,i,null),Q(a,e,"method",i.method,i,null),Q(a,e,"target",i.target,i,null)));if(t==null||typeof t=="symbol"||typeof t=="boolean"){a.removeAttribute(n);break}t=Ri(""+t),a.setAttribute(n,t);break;case"onClick":t!=null&&(a.onclick=_o);break;case"onScroll":t!=null&&q("scroll",a);break;case"onScrollEnd":t!=null&&q("scrollend",a);break;case"dangerouslySetInnerHTML":if(t!=null){if(typeof t!="object"||!("__html"in t))throw Error(b(61));if(n=t.__html,n!=null){if(i.children!=null)throw Error(b(60));a.innerHTML=n}}break;case"multiple":a.multiple=t&&typeof t!="function"&&typeof t!="symbol";break;case"muted":a.muted=t&&typeof t!="function"&&typeof t!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(t==null||typeof t=="function"||typeof t=="boolean"||typeof t=="symbol"){a.removeAttribute("xlink:href");break}n=Ri(""+t),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":t!=null&&typeof t!="function"&&typeof t!="symbol"?a.setAttribute(n,""+t):a.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":t&&typeof t!="function"&&typeof t!="symbol"?a.setAttribute(n,""):a.removeAttribute(n);break;case"capture":case"download":t===!0?a.setAttribute(n,""):t!==!1&&t!=null&&typeof t!="function"&&typeof t!="symbol"?a.setAttribute(n,t):a.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":t!=null&&typeof t!="function"&&typeof t!="symbol"&&!isNaN(t)&&1<=t?a.setAttribute(n,t):a.removeAttribute(n);break;case"rowSpan":case"start":t==null||typeof t=="function"||typeof t=="symbol"||isNaN(t)?a.removeAttribute(n):a.setAttribute(n,t);break;case"popover":q("beforetoggle",a),q("toggle",a),Ui(a,"popover",t);break;case"xlinkActuate":oe(a,"http://www.w3.org/1999/xlink","xlink:actuate",t);break;case"xlinkArcrole":oe(a,"http://www.w3.org/1999/xlink","xlink:arcrole",t);break;case"xlinkRole":oe(a,"http://www.w3.org/1999/xlink","xlink:role",t);break;case"xlinkShow":oe(a,"http://www.w3.org/1999/xlink","xlink:show",t);break;case"xlinkTitle":oe(a,"http://www.w3.org/1999/xlink","xlink:title",t);break;case"xlinkType":oe(a,"http://www.w3.org/1999/xlink","xlink:type",t);break;case"xmlBase":oe(a,"http://www.w3.org/XML/1998/namespace","xml:base",t);break;case"xmlLang":oe(a,"http://www.w3.org/XML/1998/namespace","xml:lang",t);break;case"xmlSpace":oe(a,"http://www.w3.org/XML/1998/namespace","xml:space",t);break;case"is":Ui(a,"is",t);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=nh.get(n)||n,Ui(a,n,t))}}function du(a,e,n,t,i,o){switch(n){case"style":Kc(a,t,o);break;case"dangerouslySetInnerHTML":if(t!=null){if(typeof t!="object"||!("__html"in t))throw Error(b(61));if(n=t.__html,n!=null){if(i.children!=null)throw Error(b(60));a.innerHTML=n}}break;case"children":typeof t=="string"?Zn(a,t):(typeof t=="number"||typeof t=="bigint")&&Zn(a,""+t);break;case"onScroll":t!=null&&q("scroll",a);break;case"onScrollEnd":t!=null&&q("scrollend",a);break;case"onClick":t!=null&&(a.onclick=_o);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Uc.hasOwnProperty(n))a:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),e=n.slice(2,i?n.length-7:void 0),o=a[Na]||null,o=o!=null?o[n]:null,typeof o=="function"&&a.removeEventListener(e,o,i),typeof t=="function")){typeof o!="function"&&o!==null&&(n in a?a[n]=null:a.hasAttribute(n)&&a.removeAttribute(n)),a.addEventListener(e,t,i);break a}n in a?a[n]=t:t===!0?a.setAttribute(n,""):Ui(a,n,t)}}}function va(a,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":q("error",a),q("load",a);var t=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var l=n[o];if(l!=null)switch(o){case"src":t=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(b(137,e));default:Q(a,e,o,l,n,null)}}i&&Q(a,e,"srcSet",n.srcSet,n,null),t&&Q(a,e,"src",n.src,n,null);return;case"input":q("invalid",a);var u=o=l=i=null,s=null,d=null;for(t in n)if(n.hasOwnProperty(t)){var y=n[t];if(y!=null)switch(t){case"name":i=y;break;case"type":l=y;break;case"checked":s=y;break;case"defaultChecked":d=y;break;case"value":o=y;break;case"defaultValue":u=y;break;case"children":case"dangerouslySetInnerHTML":if(y!=null)throw Error(b(137,e));break;default:Q(a,e,t,y,n,null)}}qc(a,o,u,s,d,l,i,!1),Pi(a);return;case"select":q("invalid",a),t=l=o=null;for(i in n)if(n.hasOwnProperty(i)&&(u=n[i],u!=null))switch(i){case"value":o=u;break;case"defaultValue":l=u;break;case"multiple":t=u;default:Q(a,e,i,u,n,null)}e=o,n=l,a.multiple=!!t,e!=null?qn(a,!!t,e,!1):n!=null&&qn(a,!!t,n,!0);return;case"textarea":q("invalid",a),o=i=t=null;for(l in n)if(n.hasOwnProperty(l)&&(u=n[l],u!=null))switch(l){case"value":t=u;break;case"defaultValue":i=u;break;case"children":o=u;break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(b(91));break;default:Q(a,e,l,u,n,null)}Hc(a,t,i,o),Pi(a);return;case"option":for(s in n)if(n.hasOwnProperty(s)&&(t=n[s],t!=null))switch(s){case"selected":a.selected=t&&typeof t!="function"&&typeof t!="symbol";break;default:Q(a,e,s,t,n,null)}return;case"dialog":q("beforetoggle",a),q("toggle",a),q("cancel",a),q("close",a);break;case"iframe":case"object":q("load",a);break;case"video":case"audio":for(t=0;t<Xt.length;t++)q(Xt[t],a);break;case"image":q("error",a),q("load",a);break;case"details":q("toggle",a);break;case"embed":case"source":case"link":q("error",a),q("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(d in n)if(n.hasOwnProperty(d)&&(t=n[d],t!=null))switch(d){case"children":case"dangerouslySetInnerHTML":throw Error(b(137,e));default:Q(a,e,d,t,n,null)}return;default:if(Ru(e)){for(y in n)n.hasOwnProperty(y)&&(t=n[y],t!==void 0&&du(a,e,y,t,n,void 0));return}}for(u in n)n.hasOwnProperty(u)&&(t=n[u],t!=null&&Q(a,e,u,t,n,null))}function Ep(a,e,n,t){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,o=null,l=null,u=null,s=null,d=null,y=null;for(p in n){var g=n[p];if(n.hasOwnProperty(p)&&g!=null)switch(p){case"checked":break;case"value":break;case"defaultValue":s=g;default:t.hasOwnProperty(p)||Q(a,e,p,null,t,g)}}for(var f in t){var p=t[f];if(g=n[f],t.hasOwnProperty(f)&&(p!=null||g!=null))switch(f){case"type":o=p;break;case"name":i=p;break;case"checked":d=p;break;case"defaultChecked":y=p;break;case"value":l=p;break;case"defaultValue":u=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(b(137,e));break;default:p!==g&&Q(a,e,f,p,t,g)}}Gl(a,l,u,s,d,y,o,i);return;case"select":p=l=u=f=null;for(o in n)if(s=n[o],n.hasOwnProperty(o)&&s!=null)switch(o){case"value":break;case"multiple":p=s;default:t.hasOwnProperty(o)||Q(a,e,o,null,t,s)}for(i in t)if(o=t[i],s=n[i],t.hasOwnProperty(i)&&(o!=null||s!=null))switch(i){case"value":f=o;break;case"defaultValue":u=o;break;case"multiple":l=o;default:o!==s&&Q(a,e,i,o,t,s)}e=u,n=l,t=p,f!=null?qn(a,!!n,f,!1):!!t!=!!n&&(e!=null?qn(a,!!n,e,!0):qn(a,!!n,n?[]:"",!1));return;case"textarea":p=f=null;for(u in n)if(i=n[u],n.hasOwnProperty(u)&&i!=null&&!t.hasOwnProperty(u))switch(u){case"value":break;case"children":break;default:Q(a,e,u,null,t,i)}for(l in t)if(i=t[l],o=n[l],t.hasOwnProperty(l)&&(i!=null||o!=null))switch(l){case"value":f=i;break;case"defaultValue":p=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(b(91));break;default:i!==o&&Q(a,e,l,i,t,o)}Bc(a,f,p);return;case"option":for(var S in n)if(f=n[S],n.hasOwnProperty(S)&&f!=null&&!t.hasOwnProperty(S))switch(S){case"selected":a.selected=!1;break;default:Q(a,e,S,null,t,f)}for(s in t)if(f=t[s],p=n[s],t.hasOwnProperty(s)&&f!==p&&(f!=null||p!=null))switch(s){case"selected":a.selected=f&&typeof f!="function"&&typeof f!="symbol";break;default:Q(a,e,s,f,t,p)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var A in n)f=n[A],n.hasOwnProperty(A)&&f!=null&&!t.hasOwnProperty(A)&&Q(a,e,A,null,t,f);for(d in t)if(f=t[d],p=n[d],t.hasOwnProperty(d)&&f!==p&&(f!=null||p!=null))switch(d){case"children":case"dangerouslySetInnerHTML":if(f!=null)throw Error(b(137,e));break;default:Q(a,e,d,f,t,p)}return;default:if(Ru(e)){for(var z in n)f=n[z],n.hasOwnProperty(z)&&f!==void 0&&!t.hasOwnProperty(z)&&du(a,e,z,void 0,t,f);for(y in t)f=t[y],p=n[y],!t.hasOwnProperty(y)||f===p||f===void 0&&p===void 0||du(a,e,y,f,t,p);return}}for(var m in n)f=n[m],n.hasOwnProperty(m)&&f!=null&&!t.hasOwnProperty(m)&&Q(a,e,m,null,t,f);for(g in t)f=t[g],p=n[g],!t.hasOwnProperty(g)||f===p||f==null&&p==null||Q(a,e,g,f,t,p)}var mu=null,fu=null;function yo(a){return a.nodeType===9?a:a.ownerDocument}function Hr(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function _m(a,e){if(a===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&e==="foreignObject"?0:a}function hu(a,e){return a==="textarea"||a==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Ol=null;function Np(){var a=window.event;return a&&a.type==="popstate"?a===Ol?!1:(Ol=a,!0):(Ol=null,!1)}var Lm=typeof setTimeout=="function"?setTimeout:void 0,Dp=typeof clearTimeout=="function"?clearTimeout:void 0,Kr=typeof Promise=="function"?Promise:void 0,zp=typeof queueMicrotask=="function"?queueMicrotask:typeof Kr<"u"?function(a){return Kr.resolve(null).then(a).catch(Cp)}:Lm;function Cp(a){setTimeout(function(){throw a})}function we(a){return a==="head"}function _r(a,e){var n=e,t=0,i=0;do{var o=n.nextSibling;if(a.removeChild(n),o&&o.nodeType===8)if(n=o.data,n==="/$"){if(0<t&&8>t){n=t;var l=a.ownerDocument;if(n&1&&qt(l.documentElement),n&2&&qt(l.body),n&4)for(n=l.head,qt(n),l=n.firstChild;l;){var u=l.nextSibling,s=l.nodeName;l[ei]||s==="SCRIPT"||s==="STYLE"||s==="LINK"&&l.rel.toLowerCase()==="stylesheet"||n.removeChild(l),l=u}}if(i===0){a.removeChild(o),Pt(e);return}i--}else n==="$"||n==="$?"||n==="$!"?i++:t=n.charCodeAt(0)-48;else t=0;n=o}while(n);Pt(e)}function pu(a){var e=a.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":pu(n),Uu(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}a.removeChild(n)}}function xp(a,e,n,t){for(;a.nodeType===1;){var i=n;if(a.nodeName.toLowerCase()!==e.toLowerCase()){if(!t&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(t){if(!a[ei])switch(e){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(o=a.getAttribute("rel"),o==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(o!==i.rel||a.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||a.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||a.getAttribute("title")!==(i.title==null?null:i.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(o=a.getAttribute("src"),(o!==(i.src==null?null:i.src)||a.getAttribute("type")!==(i.type==null?null:i.type)||a.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&o&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(e==="input"&&a.type==="hidden"){var o=i.name==null?null:""+i.name;if(i.type==="hidden"&&a.getAttribute("name")===o)return a}else return a;if(a=Fa(a.nextSibling),a===null)break}return null}function Up(a,e,n){if(e==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!n||(a=Fa(a.nextSibling),a===null))return null;return a}function gu(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState==="complete"}function Rp(a,e){var n=a.ownerDocument;if(a.data!=="$?"||n.readyState==="complete")e();else{var t=function(){e(),n.removeEventListener("DOMContentLoaded",t)};n.addEventListener("DOMContentLoaded",t),a._reactRetry=t}}function Fa(a){for(;a!=null;a=a.nextSibling){var e=a.nodeType;if(e===1||e===3)break;if(e===8){if(e=a.data,e==="$"||e==="$!"||e==="$?"||e==="F!"||e==="F")break;if(e==="/$")return null}}return a}var yu=null;function Lr(a){a=a.previousSibling;for(var e=0;a;){if(a.nodeType===8){var n=a.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return a;e--}else n==="/$"&&e++}a=a.previousSibling}return null}function Ym(a,e,n){switch(e=yo(n),a){case"html":if(a=e.documentElement,!a)throw Error(b(452));return a;case"head":if(a=e.head,!a)throw Error(b(453));return a;case"body":if(a=e.body,!a)throw Error(b(454));return a;default:throw Error(b(451))}}function qt(a){for(var e=a.attributes;e.length;)a.removeAttributeNode(e[0]);Uu(a)}var wa=new Map,Yr=new Set;function vo(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var Se=_.d;_.d={f:Gp,r:qp,D:Bp,C:Hp,L:Kp,m:_p,X:Yp,S:Lp,M:Qp};function Gp(){var a=Se.f(),e=Bo();return a||e}function qp(a){var e=ot(a);e!==null&&e.tag===5&&e.type==="form"?Gd(e):Se.r(a)}var st=typeof document>"u"?null:document;function Qm(a,e,n){var t=st;if(t&&typeof e=="string"&&e){var i=Qa(e);i='link[rel="'+a+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),Yr.has(i)||(Yr.add(i),a={rel:a,crossOrigin:n,href:e},t.querySelector(i)===null&&(e=t.createElement("link"),va(e,"link",a),fa(e),t.head.appendChild(e)))}}function Bp(a){Se.D(a),Qm("dns-prefetch",a,null)}function Hp(a,e){Se.C(a,e),Qm("preconnect",a,e)}function Kp(a,e,n){Se.L(a,e,n);var t=st;if(t&&a&&e){var i='link[rel="preload"][as="'+Qa(e)+'"]';e==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+Qa(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+Qa(n.imageSizes)+'"]')):i+='[href="'+Qa(a)+'"]';var o=i;switch(e){case"style":o=at(a);break;case"script":o=rt(a)}wa.has(o)||(a=w({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:a,as:e},n),wa.set(o,a),t.querySelector(i)!==null||e==="style"&&t.querySelector(di(o))||e==="script"&&t.querySelector(mi(o))||(e=t.createElement("link"),va(e,"link",a),fa(e),t.head.appendChild(e)))}}function _p(a,e){Se.m(a,e);var n=st;if(n&&a){var t=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+Qa(t)+'"][href="'+Qa(a)+'"]',o=i;switch(t){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=rt(a)}if(!wa.has(o)&&(a=w({rel:"modulepreload",href:a},e),wa.set(o,a),n.querySelector(i)===null)){switch(t){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(mi(o)))return}t=n.createElement("link"),va(t,"link",a),fa(t),n.head.appendChild(t)}}}function Lp(a,e,n){Se.S(a,e,n);var t=st;if(t&&a){var i=Gn(t).hoistableStyles,o=at(a);e=e||"default";var l=i.get(o);if(!l){var u={loading:0,preload:null};if(l=t.querySelector(di(o)))u.loading=5;else{a=w({rel:"stylesheet",href:a,"data-precedence":e},n),(n=wa.get(o))&&gs(a,n);var s=l=t.createElement("link");fa(s),va(s,"link",a),s._p=new Promise(function(d,y){s.onload=d,s.onerror=y}),s.addEventListener("load",function(){u.loading|=1}),s.addEventListener("error",function(){u.loading|=2}),u.loading|=4,Qi(l,e,t)}l={type:"stylesheet",instance:l,count:1,state:u},i.set(o,l)}}}function Yp(a,e){Se.X(a,e);var n=st;if(n&&a){var t=Gn(n).hoistableScripts,i=rt(a),o=t.get(i);o||(o=n.querySelector(mi(i)),o||(a=w({src:a,async:!0},e),(e=wa.get(i))&&ys(a,e),o=n.createElement("script"),fa(o),va(o,"link",a),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},t.set(i,o))}}function Qp(a,e){Se.M(a,e);var n=st;if(n&&a){var t=Gn(n).hoistableScripts,i=rt(a),o=t.get(i);o||(o=n.querySelector(mi(i)),o||(a=w({src:a,async:!0,type:"module"},e),(e=wa.get(i))&&ys(a,e),o=n.createElement("script"),fa(o),va(o,"link",a),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},t.set(i,o))}}function Qr(a,e,n,t){var i=(i=Re.current)?vo(i):null;if(!i)throw Error(b(446));switch(a){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=at(n.href),n=Gn(i).hoistableStyles,t=n.get(e),t||(t={type:"style",instance:null,count:0,state:null},n.set(e,t)),t):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){a=at(n.href);var o=Gn(i).hoistableStyles,l=o.get(a);if(l||(i=i.ownerDocument||i,l={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(a,l),(o=i.querySelector(di(a)))&&!o._p&&(l.instance=o,l.state.loading=5),wa.has(a)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},wa.set(a,n),o||Xp(i,a,n,l.state))),e&&t===null)throw Error(b(528,""));return l}if(e&&t!==null)throw Error(b(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=rt(n),n=Gn(i).hoistableScripts,t=n.get(e),t||(t={type:"script",instance:null,count:0,state:null},n.set(e,t)),t):{type:"void",instance:null,count:0,state:null};default:throw Error(b(444,a))}}function at(a){return'href="'+Qa(a)+'"'}function di(a){return'link[rel="stylesheet"]['+a+"]"}function Xm(a){return w({},a,{"data-precedence":a.precedence,precedence:null})}function Xp(a,e,n,t){a.querySelector('link[rel="preload"][as="style"]['+e+"]")?t.loading=1:(e=a.createElement("link"),t.preload=e,e.addEventListener("load",function(){return t.loading|=1}),e.addEventListener("error",function(){return t.loading|=2}),va(e,"link",n),fa(e),a.head.appendChild(e))}function rt(a){return'[src="'+Qa(a)+'"]'}function mi(a){return"script[async]"+a}function Xr(a,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var t=a.querySelector('style[data-href~="'+Qa(n.href)+'"]');if(t)return e.instance=t,fa(t),t;var i=w({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return t=(a.ownerDocument||a).createElement("style"),fa(t),va(t,"style",i),Qi(t,n.precedence,a),e.instance=t;case"stylesheet":i=at(n.href);var o=a.querySelector(di(i));if(o)return e.state.loading|=4,e.instance=o,fa(o),o;t=Xm(n),(i=wa.get(i))&&gs(t,i),o=(a.ownerDocument||a).createElement("link"),fa(o);var l=o;return l._p=new Promise(function(u,s){l.onload=u,l.onerror=s}),va(o,"link",t),e.state.loading|=4,Qi(o,n.precedence,a),e.instance=o;case"script":return o=rt(n.src),(i=a.querySelector(mi(o)))?(e.instance=i,fa(i),i):(t=n,(i=wa.get(o))&&(t=w({},n),ys(t,i)),a=a.ownerDocument||a,i=a.createElement("script"),fa(i),va(i,"link",t),a.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(b(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(t=e.instance,e.state.loading|=4,Qi(t,n.precedence,a));return e.instance}function Qi(a,e,n){for(var t=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=t.length?t[t.length-1]:null,o=i,l=0;l<t.length;l++){var u=t[l];if(u.dataset.precedence===e)o=u;else if(o!==i)break}o?o.parentNode.insertBefore(a,o.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(a,e.firstChild))}function gs(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.title==null&&(a.title=e.title)}function ys(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.integrity==null&&(a.integrity=e.integrity)}var Xi=null;function Vr(a,e,n){if(Xi===null){var t=new Map,i=Xi=new Map;i.set(n,t)}else i=Xi,t=i.get(n),t||(t=new Map,i.set(n,t));if(t.has(a))return t;for(t.set(a,null),n=n.getElementsByTagName(a),i=0;i<n.length;i++){var o=n[i];if(!(o[ei]||o[ba]||a==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var l=o.getAttribute(e)||"";l=a+l;var u=t.get(l);u?u.push(o):t.set(l,[o])}}return t}function Zr(a,e,n){a=a.ownerDocument||a,a.head.insertBefore(n,e==="title"?a.querySelector("head > title"):null)}function Vp(a,e,n){if(n===1||e.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return a=e.disabled,typeof e.precedence=="string"&&a==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Vm(a){return!(a.type==="stylesheet"&&!(a.state.loading&3))}var Zt=null;function Zp(){}function wp(a,e,n){if(Zt===null)throw Error(b(475));var t=Zt;if(e.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&!(e.state.loading&4)){if(e.instance===null){var i=at(n.href),o=a.querySelector(di(i));if(o){a=o._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(t.count++,t=bo.bind(t),a.then(t,t)),e.state.loading|=4,e.instance=o,fa(o);return}o=a.ownerDocument||a,n=Xm(n),(i=wa.get(i))&&gs(n,i),o=o.createElement("link"),fa(o);var l=o;l._p=new Promise(function(u,s){l.onload=u,l.onerror=s}),va(o,"link",n),e.instance=o}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(e,a),(a=e.state.preload)&&!(e.state.loading&3)&&(t.count++,e=bo.bind(t),a.addEventListener("load",e),a.addEventListener("error",e))}}function Jp(){if(Zt===null)throw Error(b(475));var a=Zt;return a.stylesheets&&a.count===0&&vu(a,a.stylesheets),0<a.count?function(e){var n=setTimeout(function(){if(a.stylesheets&&vu(a,a.stylesheets),a.unsuspend){var t=a.unsuspend;a.unsuspend=null,t()}},6e4);return a.unsuspend=e,function(){a.unsuspend=null,clearTimeout(n)}}:null}function bo(){if(this.count--,this.count===0){if(this.stylesheets)vu(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var So=null;function vu(a,e){a.stylesheets=null,a.unsuspend!==null&&(a.count++,So=new Map,e.forEach(Fp,a),So=null,bo.call(a))}function Fp(a,e){if(!(e.state.loading&4)){var n=So.get(a);if(n)var t=n.get(null);else{n=new Map,So.set(a,n);for(var i=a.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<i.length;o++){var l=i[o];(l.nodeName==="LINK"||l.getAttribute("media")!=="not all")&&(n.set(l.dataset.precedence,l),t=l)}t&&n.set(null,t)}i=e.instance,l=i.getAttribute("data-precedence"),o=n.get(l)||t,o===t&&n.set(null,i),n.set(l,i),this.count++,t=bo.bind(this),i.addEventListener("load",t),i.addEventListener("error",t),o?o.parentNode.insertBefore(i,o.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(i,a.firstChild)),e.state.loading|=4}}var wt={$$typeof:re,Provider:null,Consumer:null,_currentValue:Ie,_currentValue2:Ie,_threadCount:0};function Pp(a,e,n,t,i,o,l,u){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Zo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zo(0),this.hiddenUpdates=Zo(null),this.identifierPrefix=t,this.onUncaughtError=i,this.onCaughtError=o,this.onRecoverableError=l,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=u,this.incompleteTransitions=new Map}function Zm(a,e,n,t,i,o,l,u,s,d,y,g){return a=new Pp(a,e,n,l,u,s,d,g),e=1,o===!0&&(e|=24),o=Ua(3,null,null,e),a.current=o,o.stateNode=a,e=Vu(),e.refCount++,a.pooledCache=e,e.refCount++,o.memoizedState={element:t,isDehydrated:n,cache:e},wu(o),a}function wm(a){return a?(a=Cn,a):Cn}function Jm(a,e,n,t,i,o){i=wm(i),t.context===null?t.context=i:t.pendingContext=i,t=Ge(e),t.payload={element:n},o=o===void 0?null:o,o!==null&&(t.callback=o),n=qe(a,t,e),n!==null&&(Ba(n,a,e),Nt(n,a,e))}function wr(a,e){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var n=a.retryLane;a.retryLane=n!==0&&n<e?n:e}}function vs(a,e){wr(a,e),(a=a.alternate)&&wr(a,e)}function Fm(a){if(a.tag===13){var e=lt(a,67108864);e!==null&&Ba(e,a,67108864),vs(a,67108864)}}var To=!0;function Wp(a,e,n,t){var i=N.T;N.T=null;var o=_.p;try{_.p=2,bs(a,e,n,t)}finally{_.p=o,N.T=i}}function $p(a,e,n,t){var i=N.T;N.T=null;var o=_.p;try{_.p=8,bs(a,e,n,t)}finally{_.p=o,N.T=i}}function bs(a,e,n,t){if(To){var i=bu(t);if(i===null)Al(a,e,t,ko,n),Jr(a,t);else if(ag(i,a,e,n,t))t.stopPropagation();else if(Jr(a,t),e&4&&-1<Ip.indexOf(a)){for(;i!==null;){var o=ot(i);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var l=Pe(o.pendingLanes);if(l!==0){var u=o;for(u.pendingLanes|=2,u.entangledLanes|=2;l;){var s=1<<31-Ga(l);u.entanglements[1]|=s,l&=~s}ie(o),!(Y&6)&&(mo=ee()+500,ci(0))}}break;case 13:u=lt(o,2),u!==null&&Ba(u,o,2),Bo(),vs(o,2)}if(o=bu(t),o===null&&Al(a,e,t,ko,n),o===i)break;i=o}i!==null&&t.stopPropagation()}else Al(a,e,t,null,n)}}function bu(a){return a=Gu(a),Ss(a)}var ko=null;function Ss(a){if(ko=null,a=jn(a),a!==null){var e=Wt(a);if(e===null)a=null;else{var n=e.tag;if(n===13){if(a=Sc(e),a!==null)return a;a=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;a=null}else e!==a&&(a=null)}}return ko=a,null}function Pm(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Hf()){case Oc:return 2;case jc:return 8;case Fi:case Kf:return 32;case Mc:return 268435456;default:return 32}default:return 32}}var Su=!1,Ke=null,_e=null,Le=null,Jt=new Map,Ft=new Map,De=[],Ip="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Jr(a,e){switch(a){case"focusin":case"focusout":Ke=null;break;case"dragenter":case"dragleave":_e=null;break;case"mouseover":case"mouseout":Le=null;break;case"pointerover":case"pointerout":Jt.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ft.delete(e.pointerId)}}function yt(a,e,n,t,i,o){return a===null||a.nativeEvent!==o?(a={blockedOn:e,domEventName:n,eventSystemFlags:t,nativeEvent:o,targetContainers:[i]},e!==null&&(e=ot(e),e!==null&&Fm(e)),a):(a.eventSystemFlags|=t,e=a.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),a)}function ag(a,e,n,t,i){switch(e){case"focusin":return Ke=yt(Ke,a,e,n,t,i),!0;case"dragenter":return _e=yt(_e,a,e,n,t,i),!0;case"mouseover":return Le=yt(Le,a,e,n,t,i),!0;case"pointerover":var o=i.pointerId;return Jt.set(o,yt(Jt.get(o)||null,a,e,n,t,i)),!0;case"gotpointercapture":return o=i.pointerId,Ft.set(o,yt(Ft.get(o)||null,a,e,n,t,i)),!0}return!1}function Wm(a){var e=jn(a.target);if(e!==null){var n=Wt(e);if(n!==null){if(e=n.tag,e===13){if(e=Sc(n),e!==null){a.blockedOn=e,wf(a.priority,function(){if(n.tag===13){var t=qa();t=Cu(t);var i=lt(n,t);i!==null&&Ba(i,n,t),vs(n,t)}});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){a.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}a.blockedOn=null}function Vi(a){if(a.blockedOn!==null)return!1;for(var e=a.targetContainers;0<e.length;){var n=bu(a.nativeEvent);if(n===null){n=a.nativeEvent;var t=new n.constructor(n.type,n);Bl=t,n.target.dispatchEvent(t),Bl=null}else return e=ot(n),e!==null&&Fm(e),a.blockedOn=n,!1;e.shift()}return!0}function Fr(a,e,n){Vi(a)&&n.delete(e)}function eg(){Su=!1,Ke!==null&&Vi(Ke)&&(Ke=null),_e!==null&&Vi(_e)&&(_e=null),Le!==null&&Vi(Le)&&(Le=null),Jt.forEach(Fr),Ft.forEach(Fr)}function Di(a,e){a.blockedOn===e&&(a.blockedOn=null,Su||(Su=!0,ca.unstable_scheduleCallback(ca.unstable_NormalPriority,eg)))}var zi=null;function Pr(a){zi!==a&&(zi=a,ca.unstable_scheduleCallback(ca.unstable_NormalPriority,function(){zi===a&&(zi=null);for(var e=0;e<a.length;e+=3){var n=a[e],t=a[e+1],i=a[e+2];if(typeof t!="function"){if(Ss(t||n)===null)continue;break}var o=ot(n);o!==null&&(a.splice(e,3),e-=3,Il(o,{pending:!0,data:i,method:n.method,action:t},t,i))}}))}function Pt(a){function e(s){return Di(s,a)}Ke!==null&&Di(Ke,a),_e!==null&&Di(_e,a),Le!==null&&Di(Le,a),Jt.forEach(e),Ft.forEach(e);for(var n=0;n<De.length;n++){var t=De[n];t.blockedOn===a&&(t.blockedOn=null)}for(;0<De.length&&(n=De[0],n.blockedOn===null);)Wm(n),n.blockedOn===null&&De.shift();if(n=(a.ownerDocument||a).$$reactFormReplay,n!=null)for(t=0;t<n.length;t+=3){var i=n[t],o=n[t+1],l=i[Na]||null;if(typeof o=="function")l||Pr(n);else if(l){var u=null;if(o&&o.hasAttribute("formAction")){if(i=o,l=o[Na]||null)u=l.formAction;else if(Ss(i)!==null)continue}else u=l.action;typeof u=="function"?n[t+1]=u:(n.splice(t,3),t-=3),Pr(n)}}}function Ts(a){this._internalRoot=a}Lo.prototype.render=Ts.prototype.render=function(a){var e=this._internalRoot;if(e===null)throw Error(b(409));var n=e.current,t=qa();Jm(n,t,a,e,null,null)};Lo.prototype.unmount=Ts.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var e=a.containerInfo;Jm(a.current,2,null,a,null,null),Bo(),e[it]=null}};function Lo(a){this._internalRoot=a}Lo.prototype.unstable_scheduleHydration=function(a){if(a){var e=Cc();a={blockedOn:null,target:a,priority:e};for(var n=0;n<De.length&&e!==0&&e<De[n].priority;n++);De.splice(n,0,a),n===0&&Wm(a)}};var Wr=vc.version;if(Wr!=="19.1.0")throw Error(b(527,Wr,"19.1.0"));_.findDOMNode=function(a){var e=a._reactInternals;if(e===void 0)throw typeof a.render=="function"?Error(b(188)):(a=Object.keys(a).join(","),Error(b(268,a)));return a=Cf(e),a=a!==null?Tc(a):null,a=a===null?null:a.stateNode,a};var ng={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:N,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Ci=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Ci.isDisabled&&Ci.supportsFiber)try{$t=Ci.inject(ng),Ra=Ci}catch{}}jo.createRoot=function(a,e){if(!bc(a))throw Error(b(299));var n=!1,t="",i=Zd,o=wd,l=Jd,u=null;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(t=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(o=e.onCaughtError),e.onRecoverableError!==void 0&&(l=e.onRecoverableError),e.unstable_transitionCallbacks!==void 0&&(u=e.unstable_transitionCallbacks)),e=Zm(a,1,!1,null,null,n,t,i,o,l,u,null),a[it]=e.current,ps(a),new Ts(e)};jo.hydrateRoot=function(a,e,n){if(!bc(a))throw Error(b(299));var t=!1,i="",o=Zd,l=wd,u=Jd,s=null,d=null;return n!=null&&(n.unstable_strictMode===!0&&(t=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(l=n.onCaughtError),n.onRecoverableError!==void 0&&(u=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(s=n.unstable_transitionCallbacks),n.formState!==void 0&&(d=n.formState)),e=Zm(a,1,!0,e,n??null,t,i,o,l,u,s,d),e.context=wm(null),n=e.current,t=qa(),t=Cu(t),i=Ge(t),i.callback=null,qe(n,i,t),n=t,e.current.lanes=n,ai(e,n),ie(e),a[it]=e.current,ps(a),new Lo(e)};jo.version="19.1.0";function $m(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($m)}catch(a){console.error(a)}}$m(),mc.exports=jo;var tg=mc.exports;const ig=[{id:9,title:"Chegada em Osaka à noite",city:"Osaka",stops:[{name:"Osaka Amazing Pass",category:"Transporte",description:"🍜 Comprar o Osaka pass (sem fila e desconto) oferece acesso gratuito e ilimitado ao transporte público (metrô, ônibus e algumas ferrovias) e entrada gratuita em cerca de 40 atrações, como o Castelo de Osaka e o Umeda Sky Building.",maps:[]},{name:"Chegada em Osaka",category:"Transporte",description:"Chegada ao aeroporto de Osaka. Chegaremos tarde.",maps:[]},{name:"Hospedagem em Nipponbashi",category:"Hospedagem",description:`Check-in no Airbnb
Descansar da viagem`,maps:["4-chōme-2-20 Nipponbashi, Naniwa Ward, Osaka, Osaka 556-0005, Japão"]}],route:"",summary:"📅 09/12 – QUARTA – DIA 1 – Chegada em Osaka à noite"},{id:10,title:"Explorando Osaka (compras na Uniqlo e BIC Camera)",city:"Osaka",stops:[{name:"Doguyasuji",category:"Rua comercial",description:"Sennichimae Doguyasuji Shopping Street (ir a pé - funcionamento 10h às 18h - loja de faca Sakai Ichimonji Mitsuhide)",maps:["Sennichimae Doguyasuji Shopping Street Osaka","Sakai Ichimonji Mitsuhide Osaka"],when:"Manhã e tarde"},{name:"Mercado Kuromon",category:"Mercado",description:"Kuromon Market (Não deixe de provar pratos típicos, como o takoyaki e o okonomiyaki)",maps:["Kuromon Ichiba Market Osaka"]},{name:"Shinsaibashi-suji",category:"Rua comercial",description:"Shinsaibashi-suji shopping street: maior rua de compras de Osaka - grande variedade de lojas - Glanta (loja alianças)",maps:["Shinsaibashi-suji Osaka","Glänta Shinsaibashi Osaka"],savedAs:"Shinsaibashi"},{name:"Rikuro’s cheesecake",category:"Café",description:"Rikuro’s cheesecake",maps:["Rikuro Namba Osaka"]},{name:"Midosuji Illumination",category:"Evento",description:"Midosuji Illumination – avenida toda iluminada (17h à 1h - começar por Quartz Shinsaibashi e finalizar na Dotonbori Bridge)",maps:["Quartz Shinsaibashi Osaka","Dotonbori Bridge Osaka"],when:"Fim de tarde e noite"},{name:"Dotonbori",category:"Bairro",description:"Passeio em Dotonbori, karaokê e comidas de rua (takoyaki, okonomiyaki, kushikatsu). Loja: object osaka. Olhar lista de comidas.",maps:["Dotonbori Osaka","Object Osaka"]},{name:"Cross Hotel ou Giraffe Osaka",category:"Vida noturna",description:"Vida noturna: bar rooftop no Cross Hotel ou Clube Giraffe Osaka.",maps:["Cross Hotel Osaka","Giraffe Osaka"]}],route:`10/12 — Doguyasuji, Kuromon, Shinsaibashi e Dotonbori
Airbnb → Doguyasuji
Caminhem até Ebisucho.
Peguem a Sakaisuji Line, sentido Tenjimbashisuji 6-chome, até Nippombashi (日本橋) — 1 parada.
Caminhem até Doguyasuji; a rua fica na área de Namba e pode ser acessada a pé a partir de Nippombashi/Namba.

Para a loja Sakai Ichimonji Mitsuhide, confirmem o endereço/pino exato antes de sair, pois a área tem várias lojas de utensílios.
Doguyasuji → Kuromon Market
Caminhada; o mercado fica próximo da estação Nippombashi.
Se preferirem metrô: retornem a Nippombashi e usem a saída indicada para o mercado; a saída 10 é frequentemente indicada para Kuromon.

Kuromon → Shinsaibashi-suji / Glänta / Rikuro’s
Caminhem para Namba e sigam pela região comercial em direção a Shinsaibashi. É uma sequência de bairros próximos, então provavelmente será mais simples fazer esse trecho a pé do que entrar e sair do metrô.
A ordem entre Glänta e Rikuro’s depende das filiais/endereço que vocês escolherem; há mais de uma unidade de algumas lojas.
Iluminação Midosuji → Dotonbori → bar/karaokê
Percorram Midosuji a pé em direção a Dotonbori; terminem na ponte de Dotonbori e na área de restaurantes.
Para voltar: caminhem até Namba ou Nippombashi. De Nippombashi, peguem a Sakaisuji Line sentido Tengachaya até Ebisucho.
Se o último local ficar mais perto de Namba, pode ser mais fácil voltar de táxi ou caminhar; confiram o ponto final do bar antes de decidir.`,unplaced:["Uniqlo Shinsaibashi Osaka","Bic Camera Namba Osaka"],summary:"📅 10/12 – QUINTA – DIA 2 – Explorando Osaka (compras na Uniqlo e BIC Camera)"},{id:11,title:"Explorando Osaka",city:"Osaka",stops:[{name:"Castelo de Osaka",category:"Castelo",description:"9h – Castelo de Osaka e parque ao redor. Chegar cedo para visitar com calma.",maps:["Osaka Castle Park"],when:"9h"},{name:"Umeda",category:"Bairro",description:"Deslocamento para Umeda",maps:["Umeda Osaka"]},{name:"A Happy Pancake",category:"Café",description:"Comer: happy pancake (tradicional)",maps:["A Happy Pancake Umeda"]},{name:"Grand Front Osaka e Pokémon Center",category:"Compras",description:"Shopping Grand Front Osaka. (mari/rafa ir primeiro na loja JINS south 4 andar do óculos ou zoff north 2 andar e depois Pokémon Center Osaka antigo)",maps:["Grand Front Osaka","Pokémon Center Osaka Umeda"]},{name:"Umeda Sky Building",category:"Mirante",description:"Umeda Sky Building – Osaka",maps:["Umeda Sky Building"]},{name:"Christmas Market de Umeda",category:"Evento",description:"Christmas Market (Umeda Sky Building)",maps:["Umeda Sky Building Osaka"]},{name:"Umeda Ice Rink Tsurun Tsurun",category:"Patinação",description:"Umeda Ice Rink Tsurun Tsurun - Entrada até 8:00 p.m. Levar luva!",maps:["UmeKita Plaza Grand Front Osaka"]}],route:`11/12 — Castelo de Osaka e Umeda
Airbnb → Osaka Castle
Ebisucho → Sakaisuji Line, sentido Tenroku/Kita-Senri, até Sakaisuji-Hommachi.
Troquem para a Chuo Line, sentido Nagata, e desçam em Tanimachi 4-chome.
Para o castelo, usem a saída indicada para Osaka Castle Park; a caminhada dentro do parque é considerável.
Castelo → Umeda
Voltem à estação Tanimachi 4-chome.
Peguem a Tanimachi Line, sentido Dainichi, até Higashi-Umeda.
Sigam as placas para a área de Umeda/Osaka Station e Grand Front Osaka. A região é um complexo de passagens e centros comerciais; deixem margem para caminhar entre as estações e atrações.
Umeda Sky Building / mercado / pista
Façam o trecho entre Grand Front, Umeda Sky Building e as atrações de Natal a pé, usando os mapas locais.
Para retornar ao Airbnb, sigam até Umeda e peguem a Midosuji Line, sentido Nakamozu, até Dobutsuen-mae; troquem para a Sakaisuji Line, sentido Tenjimbashisuji 6-chome, e desçam em Ebisucho.
Alternativa: táxi direto de Umeda pode ser conveniente se estiverem cansados ou carregando compras.`,intro:"Usar o Osaka Pass.",summary:"📅 11/12 – SEXTA – DIA 3 – Explorando Osaka"},{id:12,title:"Explorando Osaka",city:"Osaka",stops:[{name:"Tsutenkaku",category:"Mirante",description:"Tsutenkaku (torre)",maps:["Tsutenkaku Osaka"]},{name:"Tower Slider",category:"Experiência",description:"Tower slider (escorregador da torre)",maps:["Tsutenkaku Tower Slider Osaka"]},{name:"Kura Sushi",category:"Restaurante",description:"Almoço ou janta: Kura sushi esteira (Endereço: 2-6-3 Ebisuhigashi, Naniwa-ku, 2F )",maps:["Kura Sushi Shinsekai 2-6-3 Ebisuhigashi Osaka"]},{name:"TAPTAP LAB",category:"Experiência",description:"TAPTAP LAB (experiência dos anéis de moeda - souvenir)",maps:["TAPTAP LAB Osaka"]},{name:"Christmas Market de Tenshiba",category:"Evento",description:"Christmas Market de Tenshiba (parque tennoji)",maps:["Tenshiba Osaka"]},{name:"Parque Tennoji",category:"Parque",description:"Parque Tennoji (tem pista de patinação tbm se não tiver ido no dia anterior)- Levar luva!",maps:["Tennoji Park Osaka"],savedAs:"Tennoji"}],route:`12/12 — Tsutenkaku, Shinsekai e Tennoji
Airbnb → Tsutenkaku
Caminhem até Ebisucho.
Saiam pela saída 3, indicada para Shinsekai/Tsutenkaku; a torre fica a poucos minutos a pé.

Façam Tsutenkaku e Tower Slider; depois caminhem até Kura Sushi, conferindo o endereço que você anotou.
Shinsekai → TAPTAP LAB → Tennoji/Tenshiba
A pé, seguindo em direção a Tennoji Park / Tenshiba.
Para voltar ao Airbnb, podem caminhar de volta até Ebisucho. Se terminarem em Tennoji e preferirem metrô: Tanimachi Line, sentido Dainichi, até Tanimachi 9-chome; troquem para a Sennichimae Line, sentido Namba, até Nippombashi; depois Sakaisuji Line, sentido Tengachaya, uma parada até Ebisucho.
Essa rota tem duas baldeações; se estiverem perto de Shin-Imamiya, a caminhada ou um táxi curto pode ser mais simples.`,summary:"📅 12/12 – SÁBADO – DIA 4 – Explorando Osaka"},{id:13,title:"Bate e volta Kyoto",city:"Kyoto",stops:[{name:"Fushimi Inari Taisha",category:"Santuário",description:`Fushimi Inari Taisha (os mil portões vermelhos). Vá MUITO cedo (tipo 7h)
Não pegar ônibus, pegar trem para sair de Fushimi e caminhadas no restante do percurso tendem a ser mais previsíveis. Para grupo de 8, consideraria um táxi de Fushimi Inari para Kiyomizudera.`,maps:["Fushimi Inari Taisha Kyoto"],when:"Manhã · por volta das 7h",savedAs:"Fushimi Inari"},{name:"Kiyomizudera",category:"Templo",description:"Kiyomizudera (templo, a varanda de madeira e a vista panorâmica.)",maps:["Kiyomizu-dera Kyoto"]},{name:"Sannenzaka e Ninenzaka",category:"Rua histórica",description:"Sannenzaka e Ninenzaka (Desçam as ruas históricas, aproveitem as lojas, doces)",maps:["Sannenzaka Kyoto","Ninenzaka Kyoto"]},{name:"Chao Chao Sanjo",category:"Restaurante",description:"Almoço: Chao chao sanjo (comer famosos gyozas)",maps:["Chao Chao Sanjo Kiyamachi Kyoto"],when:"Almoço"},{name:"Mercado Nishiki",category:"Mercado",description:"Mercado Nishiki (provar comidas típicas e lembranças - próximo do restaurante. Aproveitem para conhecer as lojas- não deixaria para depois das 17h).",maps:["Nishiki Market Kyoto"]},{name:"Gion",category:"Bairro",description:`Jantar em Gion (bairro tradicional, chance de ver gueixas).
Experiência gastronômica: Gion Kappa Restaurant ou Ishibekoji Kamikura ou gyukatsu kyoto`,maps:["Gion Kyoto","Gion Kappa Kyoto","Ishibekoji Kamikura Kyoto"],when:"Jantar"}],route:`13/12 — Kyoto: Fushimi Inari, Kiyomizudera, Higashiyama e Gion
Para sair cedo e chegar a Fushimi Inari por volta das 7h, a opção mais direta desde a região de Namba é geralmente a Keihan:
Airbnb → Fushimi Inari
Vão até Nippombashi e peguem a Sennichimae Line, sentido Nodahanshin, até Namba.
Em Namba, troquem para a Midosuji Line no sentido de Umeda até Yodoyabashi. Sigam as placas da Keihan Main Line para Kyoto.
Desçam em Fushimi-Inari. Não peguem Limited Express se ele não parar nessa estação; confirmem no painel que o trem para em Fushimi-Inari.

Fushimi Inari → Kiyomizudera
Voltem à Keihan Fushimi-Inari e peguem um trem sentido Demachiyanagi até Kiyomizu-Gojo.
Caminhem em subida até Kiyomizudera; é uma caminhada íngreme. Depois façam Sannenzaka e Ninenzaka a pé.
Higashiyama → Nishiki Market
Caminhem até uma estação Keihan conveniente, como Gion-Shijo, e peguem o trem sentido Demachiyanagi até Sanjo.
Para Nishiki, caminhem em direção à área central; dependendo de onde estiverem no mercado, pode ser mais prático usar o metrô Karasuma Line até Shijo.
Nishiki → Gion
Caminhada até Gion; escolham o restaurante conforme a reserva/local exato.
Volta a Osaka: o roteiro sugere chegar a Kyoto-Kawaramachi até 22h30. Confiram o último serviço Hankyu para Osaka-Umeda e a conexão de metrô para Namba na data da visita.
2ªopção: de Gion-Shijo, Keihan sentido Yodoyabashi até Yodoyabashi; troquem para Midosuji Line, sentido Nakamozu, até Namba; depois Sennichimae Line, sentido Minami-Tatsumi, até Nippombashi, e Sakaisuji Line uma parada até Ebisucho. Se estiverem em grupo e voltarem tarde, comparem com o custo de táxi.`,summary:"📅 13/12 – DOMINGO – DIA 5 – Bate e volta Kyoto"},{id:14,title:"Nara",city:"Nara",stops:[{name:"Templo Todai-ji e Parque dos Cervos",category:"Templo",description:"Nara (45 min) – Templo Todai-ji, Parque dos Cervos e retorno.",maps:["Todai-ji Nara","Nara Park"],savedAs:"Nara"},{name:"Dotonbori e Retro Bar Space Station",category:"Vida noturna",description:"Dotonbori com jantar de comidas de rua (olhar lista de sugestões) e depois bar PC and Retro Bar Space Station",maps:["Dotonbori Osaka","PC and Retro Bar Space Station Osaka"],when:"Noite",savedAs:"Dotonbori"}],route:`14/12 — Nara e noite em Dotonbori
Airbnb → Nara
Caminhem até Nippombashi.
Peguem a Sennichimae Line no sentido de Nodahanshin por uma parada até Namba. Sigam as placas para Osaka-Namba (Kintetsu).
Na estação Osaka-Namba, peguem a Kintetsu Nara Line, sentido Kintetsu-Nara, até o terminal Kintetsu-Nara.
A partir da estação, caminhem para Nara Park, Todaiji e os cervos.
Nara → Dotonbori
Voltem pela Kintetsu Nara Line, sentido Osaka-Namba, até Osaka-Namba.
Dotonbori fica a uma caminhada curta.
Para voltar ao Airbnb, usem Nippombashi → Sakaisuji Line sentido Tengachaya → Ebisucho, ou caminhem/táxi conforme o local onde terminarem.`,summary:"📅 14/12 – SEGUNDA – DIA 6 – Nara"},{id:15,title:"Universal Studios",city:"Osaka",stops:[{name:"Universal Studios Japan",category:"Parque temático",description:`🎢 Universal Studios Japan
Dia inteiro no parque! Dica: chegue na abertura e foque no Super Nintendo World e Harry Potter World.`,maps:["Universal Studios Japan Osaka"],when:"Dia inteiro"}],route:`15/12 — Universal Studios Japan
Opção ferroviária prática
Caminhem até Shin-Imamiya (ou usem táxi curto se preferirem).
Peguem a JR Osaka Loop Line, sentido Nishikujo/Osaka, até Nishikujo.
Troquem para a JR Yumesaki Line, sentido Sakurajima, e desçam em Universal-City.
Caminhem pela área de Universal City até a entrada do parque. A rota por Shin-Imamiya e Nishikujo é uma das opções ferroviárias listadas para chegar ao parque.

Volta
Universal-City → JR Yumesaki Line sentido Nishikujo → troquem para JR Osaka Loop Line até Shin-Imamiya.
Caminhem ou peguem táxi até o Airbnb. Depois de um dia inteiro no parque, táxi pode valer a pena para o grupo.`,summary:"📅 15/12 – TERÇA – DIA 7 – Universal Studios"},{id:16,title:"Bate e volta Kyoto",city:"Kyoto",stops:[{name:"Floresta de bambu de Nishikyo-ku",category:"Natureza",description:"Nishikyo-ku bamboo forest (esse é o vazio)",maps:["Nishikyo-ku bamboo forest Kyoto"]},{name:"Floresta de bambu de Arashiyama",category:"Natureza",description:"Floresta de bambu arashiyama (esse é o lotado se ainda quiser ver bambu)",maps:["Arashiyama Bamboo Forest Kyoto"],when:"Opcional",savedAs:"Arashiyama"},{name:"Ponte Togetsukyo",category:"Ponte",description:"ponte togetsukyo",maps:["Togetsukyo Bridge Kyoto"]},{name:"Kinkaku-ji",category:"Templo",description:"Kinkaku-ji (Pavilhão Dourado)",maps:["Kinkaku-ji Kyoto"],savedAs:"Kinkakuji"},{name:"Tenryu-ji e rio Katsura",category:"Templo",description:"Tenryu-ji Temple e passeio pelo rio Katsura.",maps:["Tenryu-ji Kyoto","Katsura River Arashiyama Kyoto"]},{name:"Pontocho",category:"Bairro",description:"Jantar descontraído em Pontocho Alley (kyoto) - ótima para grupos, cheia de bares e restaurantes charmosos",maps:["Pontocho Alley Kyoto"],when:"Noite"}],route:`16/12 — Kyoto oeste: Arashiyama, Kinkakuji e Pontocho
Esse dia envolve pontos espalhados; não recomendo tentar fazer todos os deslocamentos só de metrô. A melhor ordem e os trechos finais dependem dos pinos exatos da floresta de bambu mais tranquila, do restaurante e do ponto junto ao rio.
Osaka → Arashiyama
Vão até Namba e peguem a Midosuji Line, sentido Esaka, até Umeda.
Caminhem até Osaka Station e peguem JR para Kyoto.
Em Kyoto, troquem para a JR Sagano Line, sentido Sonobe, e desçam em Saga-Arashiyama.
Caminhem para a área da floresta de bambu e Tenryuji.
Arashiyama → Kinkakuji
Para esse trecho, ônibus ou táxi costuma evitar uma combinação de linhas com caminhada. O ônibus depende do ponto exato e do serviço do dia; confirmem no mapa local antes de embarcar.
De Kinkakuji, sigam para Katsura River/Arashiyama somente se o pino do roteiro confirmar que faz sentido geograficamente; os locais citados ficam em áreas diferentes de Kyoto.
Kyoto → Pontocho → Osaka
De Pontocho, a Keihan sai de Gion-Shijo para Yodoyabashi. Se forem até Kyoto-Kawaramachi, a alternativa é a Hankyu para Osaka-Umeda.
A partir de Yodoyabashi ou Umeda, peguem a Midosuji Line até Namba. De lá, Sennichimae Line até Nippombashi e Sakaisuji Line por uma parada até Ebisucho.`,summary:"📅 16/12 – QUARTA – DIA 8 – Bate e volta Kyoto"},{id:17,title:"Explorando Osaka",city:"Osaka",stops:[{name:"Katsuoji",category:"Templo",description:"Katsuoji temple (bichinho de pintar olho - Pegar papel de carimbo na entrada)",maps:["Katsuo-ji Temple Minoh"]},{name:"Minoh Falls",category:"Natureza",description:"Minoh falls & park",maps:["Minoh Falls Osaka"]},{name:"Kankandou",category:"Restaurante",description:"Comer Kankandou",maps:["Kankandou Minoh Osaka"]},{name:"Osaka Castle Illuminage",category:"Evento",description:"Osaka Castle Illuminage",maps:["Osaka Castle Nishinomaru Garden"]}],route:`17/12 — Katsuoji, Minoh Falls e Osaka Castle Illuminage
Katsuoji
De Umeda, sigam pela Midosuji Line em um serviço que continue pela Kita-Osaka Kyuko até Minoh-kayano. Lá, usem o ônibus para Katsuo-ji.
Confiram os horários de ida e volta antes de subir ao templo. Acesso oficial: https://katsuo-ji-temple.or.jp/access/index.php
Katsuoji → Minoh Falls
- Recomendo táxi entre Katsuoji e a área de Minoh Falls, se o orçamento permitir. O transporte público pode exigir retorno e baldeações, e a caminhada até a cachoeira também leva tempo.
Minoh → Osaka Castle Illuminage
Voltem à região de Umeda e sigam de metrô até Tanimachi 4-chome.
O evento fica no Nishinomaru Garden; a saída 1-B de Tanimachi 4-chome fica a cerca de 10 minutos a pé.

Para voltar: Tanimachi Line, sentido Yaominami, até Tanimachi 9-chome; troquem para Sennichimae Line, sentido Namba, até Nippombashi; depois Sakaisuji Line, sentido Tengachaya, uma parada até Ebisucho.`,summary:"📅 17/12 – QUINTA – DIA 9 – Explorando Osaka"},{id:18,title:"Shinkansen para Tokyo",city:"Tóquio",stops:[{name:"Shinkansen para Tóquio",category:"Transporte",description:"🚄 Shinkansen Osaka → Tokyo",maps:["Shin-Osaka Station","Tokyo Station Marunouchi"]},{name:"Projeção no Governo Metropolitano",category:"Evento",description:"Show de luzes Tokyo Metropolitan Government Building (dura 15min - a cada 30min - das 17h30 Às 21h30) https://tokyoprojectionmappingproject.jp/en/",maps:["Tokyo Metropolitan Government Building Shinjuku"],when:"Sugestões para a noite"},{name:"Ramen em Shinjuku",category:"Restaurante",description:"Sugestão: jantar ramen em Shinjuku — escolham Ramen Hiro ou Shinjuku-tei",maps:["Ramen Hiro Shinjuku","Shinjuku-tei Shinjuku Tokyo"]},{name:"Kabukicho",category:"Bairro",description:"Kabukicho – O bairro da luz vermelha de Tóquio. (cabeça do Godzilla)",maps:["Godzilla Head Kabukicho Shinjuku"],savedAs:"Shinjuku"}],route:`18/12 — Osaka → Tóquio
Do Airbnb, sigam para Shin-Osaka com margem para localizar a plataforma e embarcar com as malas.
Uma rota simples é Ebisucho → Sakaisuji Line sentido Tenroku/Kita-Senri → Sakaisuji-Hommachi → Chuo Line sentido Cosmosquare → Hommachi → Midosuji Line sentido Esaka → Shin-Osaka.
Em Shin-Osaka, peguem o Shinkansen reservado para Tokyo.
Se descerem em Tokyo Station, sigam as instruções de chegada abaixo.

18/12 — Chegada a Tóquio, Governo Metropolitano e Kabukicho
Tokyo Station → Airbnb
Ao descer do Shinkansen, sigam as placas “Marunouchi Exit” — não as de Yaesu.
Já na área de Marunouchi, sigam as placas “Otemachi Station” e depois “Tozai Line (T)”. É uma caminhada subterrânea; não precisam pegar a Marunouchi Line.
Na Tozai Line, embarquem no trem sentido Nakano.
Desçam em Kagurazaka (T05). São quatro paradas a partir de Otemachi.
Na estação, procurem a saída com elevador e sigam a pé até o Airbnb. A estação Kagurazaka é atendida pela Tozai Line.

Atenção: os corredores entre Tokyo Station e Otemachi são extensos e podem confundir. Sigam sempre as placas azuis da Tozai Line / T; se não encontrarem, perguntem a um funcionário: “Tozai Line, Otemachi?” A viagem de metrô até Kagurazaka leva cerca de 9 minutos, mas reservem mais tempo para a caminhada dentro das estações e até o Airbnb
Airbnb → Tokyo Metropolitan Government Building
Caminhem até Kagurazaka Station.
Peguem a Tozai Line sentido Nishi-Funabashi por 1 parada, até Iidabashi.
Em Iidabashi, sigam as placas para a Toei Oedo Line.
Peguem a Oedo Line sentido Tochomae e desçam em Tochomae.
Sigam as placas para o Tokyo Metropolitan Government Building e o show de luzes. A saída A6 fica a cerca de 3 minutos a pé do prédio.
Governo Metropolitano → Kabukicho / Ramen Hiro
Caminhem para o restaurante/Kabukicho
De volta para o Airbnb
De Kabukicho ou Omoide Yokocho, caminhem até a estação JR Shinjuku — procurem as placas para a saída oeste ou a linha JR Chuo-Sobu.
Peguem a JR Chuo-Sobu Line local, sentido Chiba / Akihabara.
Desçam em Iidabashi — são cerca de 12 minutos de trem.
De Iidabashi, caminhem até o Airbnb. Calculem aproximadamente 10–15 minutos a pé, dependendo da saída e do caminho.`,summary:"📅 18/12 – SEXTA – DIA 10 – Shinkansen para Tokyo"},{id:19,title:"Shibuya + Harajuku + Omotesando",city:"Tóquio",stops:[{name:"Meiji Jingu",category:"Santuário",description:"Meiji Shrine – Importante santuário xintoísta dentro de uma floresta.",maps:["Meiji Jingu Tokyo"],when:"Manhã"},{name:"Harajuku e Takeshita Street",category:"Bairro",description:"Takeshita Street/bairro Harajuku (moda jovem e exótica)",maps:["Takeshita Street Harajuku Tokyo"],savedAs:"Harajuku"},{name:"Menchirashi",category:"Restaurante",description:"Almoço no Menchirashi",maps:["Menchirashi Harajuku Tokyo"],when:"Almoço"},{name:"Omotesando",category:"Bairro",description:"Omotesando (lojas de luxo e arquitetura moderna).",maps:["Omotesando Tokyo"]},{name:"Shibuya PARCO e Pokémon Center",category:"Compras",description:'Pokémon Center Shibuya - O 6º andar do Shibuya PARCO é conhecido como "Cyberspace Shibuya" e abriga várias lojas de personagens populares de jogos, mangás e animes, incluindo a Nintendo Tokyo, a Pokémon Center Shibuya e a Capcom Store Tokyo.',maps:["Pokémon Center Shibuya PARCO Tokyo"],when:"Tarde",savedAs:"Shibuya"},{name:"Shibuya Sky",category:"Mirante",description:`Fim de tarde no Shibuya Sky (mirante panorâmico da cidade).
(se precisar voltar ao pokémon center - fecha às 21h)`,maps:["Shibuya Sky Tokyo"],when:"Fim de tarde"},{name:"Shibuya Crossing",category:"Bairro",description:"Shibuya Crossing",maps:["Shibuya Scramble Crossing Tokyo"]},{name:"Estátua de Hachiko",category:"Monumento",description:"Foto na estátua dog Hachiko",maps:["Hachiko Memorial Statue Shibuya Tokyo"]},{name:"Nonbei Yokocho ou Shibuya Stream",category:"Vida noturna",description:"Bar crawl em Shibuya – Nonbei Yokocho ou Shibuya Stream.",maps:["Nonbei Yokocho Shibuya","Shibuya Stream Tokyo"],when:"Noite"}],route:`19/12 — Meiji Jingu, Takeshita, Omotesando e Shibuya
Airbnb → Meiji Jingu
Kagurazaka → Tozai Line, sentido Nishi-Funabashi, até Iidabashi.
Troquem para a JR Chuo-Sobu Line, sentido Shinjuku/Mitaka, até Yoyogi.
Caminhem até Meiji Jingu. A entrada que escolherem pode alterar bastante a caminhada dentro do santuário.
Meiji Jingu → Takeshita Street
- Caminhem até Harajuku Station e sigam para Takeshita Street.
Takeshita → Omotesando → Shibuya PARCO
Caminhem por Omotesando em direção a Shibuya.
Para Shibuya PARCO, sigam as placas da região central de Shibuya; a caminhada desde Omotesando é possível, mas contem tempo para as lojas.
Shibuya Sky / cruzamento / Hachiko
Façam o trecho a pé; Shibuya Sky fica junto ao complexo da estação.
Para Nonbei Yokocho ou Shibuya Stream, caminhem a partir da estação conforme o local escolhido.
Volta
De Shibuya, peguem a JR Yamanote Line, sentido Shinjuku/Ikebukuro, até Shinjuku; troquem para a JR Chuo-Sobu Line local, sentido Ochanomizu/Chiba, até Iidabashi; depois Tozai Line, sentido Nakano, uma parada até Kagurazaka.
Alternativa: Tozai Line desde Shibuya não existe; por isso, usem JR/Metro conforme o ponto de partida e confiram a rota no aplicativo.`,summary:"📅 19/12 – SÁBADO – DIA 11 – Shibuya + Harajuku + Omotesando"},{id:20,title:"Ginza (Uniqlo)",city:"Tóquio",stops:[{name:"Ginza",category:"Bairro",description:"Ginza (moda e luxo – ir na loja Itoya papelaria e Uniqlo e mitsukoshi)",maps:["Ginza Itoya Tokyo","Uniqlo Ginza Tokyo","Ginza Mitsukoshi Tokyo"]},{name:"Pokémon Center Skytree",category:"Compras",description:"Pokémon Center Skytree",maps:["Pokémon Center Skytree Town Tokyo"]},{name:"Shinjuku-tei",category:"Restaurante",description:"Sugestão almoço: Shinjuku-tei Lamen de wagyu",maps:["Shinjuku-tei Ginza Tokyo"],when:"Sugestão de almoço"},{name:"Tokyo Skytree e Solamachi",category:"Mirante",description:"Tokyo sky tree (Solamachi) - fim de tarde. Visita gratuita: entrar no Tokyo Solamachi pela entrada com a Zara na esquina, seguir para os elevadores do East Yard, subir ao 31ºandar (área de observação gratuita das 11h às 23h)",maps:["Tokyo Solamachi East Yard Tokyo"],when:"Fim de tarde",savedAs:"Tokyo Skytree"},{name:"Toranomon 3206",category:"Café",description:"comer sanduíche da Toranomon 3206",maps:["Toranomon 3206 Tokyo"]},{name:"Feira de Natal na Sky Arena",category:"Evento",description:"Ficar pra feirinha de natal (das 11h às 22h). A feira ocupa a praça externa Sky Arena (4º andar) do Tokyo Solamachi, aos pés da Tokyo Skytree, e tem acesso livre sem cobrança de ingresso.",maps:["Tokyo Skytree Town Sky Arena"]}],route:`20/12 — Ginza, Skytree e Christmas Market
Airbnb → Ginza / Itoya / Uniqlo
Kagurazaka → Tozai Line, sentido Nishi-Funabashi, até Nihombashi.
Troquem para a Ginza Line, sentido Shibuya, e desçam em Ginza.
Façam Itoya e Uniqlo a pé.
Ginza → Tokyo Skytree / Solamachi / Pokémon Center
De Ginza, peguem a Ginza Line, sentido Asakusa, até Asakusa.
Troquem para a Tobu Skytree Line, sentido Tōbu-Dōbutsu-Kōen, e desçam em Tokyo Skytree; ou caminhem de Asakusa se quiserem aproveitar a área.
Solamachi e Skytree ficam conectados à estação.
Skytree → Toranomon 3206 / Christmas Market
Voltem a Asakusa e peguem a Ginza Line, sentido Shibuya, até Toranomon.
Para Toranomon 3206, confirmem o endereço da unidade e a saída mais próxima.
Para o mercado de Natal na área de Sky Arena, verifiquem o local e a entrada exatos no anúncio do evento.
Volta
- Se terminarem na feira da Sky Arena, voltem ao metrô pela região do Skytree. Se terminarem em Toranomon, peguem a Ginza Line, sentido Asakusa, até Nihombashi; troquem para Tozai Line, sentido Nakano, até Kagurazaka.`,summary:"📅 20/12 – DOMINGO – DIA 12 – Ginza (Uniqlo)"},{id:21,title:"DisneySea",city:"Tóquio",stops:[{name:"Tokyo DisneySea",category:"Parque temático",description:"🎡 Tóquio DisneySea",maps:["Tokyo DisneySea Urayasu"]}],route:`21/12 — DisneySea
Airbnb → Tokyo DisneySea
Em Kagurazaka, peguem a Tozai Line até Nishi-Funabashi. Confiram no painel se o trem chega até lá.
Peguem um serviço JR Musashino/Keiyo em direção a Tokyo que pare em Maihama. Confiram o destino no painel.
Em Maihama, sigam para a estação do Disney Resort Line e desçam em Tokyo DisneySea Station.
Volta
DisneySea Station → Resort Line até Resort Gateway → caminhem para Maihama.
JR Keiyo Line até Nishi-Funabashi; Tozai Line sentido Nakano, até Kagurazaka.
Como a Keiyo Line em Tokyo Station exige uma caminhada longa até outras linhas, a conexão via Nishi-Funabashi costuma ser mais simples para essa base.`,summary:"📅 21/12 – SEGUNDA – DIA 13 – DisneySea"},{id:22,title:"Compras (Tokyo Station + Akihabara)",city:"Tóquio",stops:[{name:"Hekkerun Coffee & Pudding",category:"Café",description:"Hekkerun Coffee & Pudding (ir cedo porque o pudim acaba)",maps:["Hekkelun Coffee Shimbashi Tokyo"],when:"Cedo"},{name:"Tokyo Station e Character Street",category:"Estação",description:"Manhã: Tokyo Station + Tokyo Character Street (loja de Harry Potter).",maps:["Tokyo Character Street Tokyo Station"],when:"Manhã",savedAs:"Tokyo Station"},{name:"Akasaka",category:"Bairro",description:"Início da tarde: Akasaka station, para conhecer a área temática de Harry Potter.",maps:["Harry Potter Akasaka Tokyo"],when:"Início da tarde"},{name:"Akihabara",category:"Bairro",description:"Fim da tarde: Akihabara, para compras e eletrônicos. (sugestões de lojas: retrogamecamp, hirose entertainment yard se quiser arcade)",maps:["Retro Game Camp Akihabara","Hirose Entertainment Yard Akihabara"],when:"Fim da tarde"},{name:"Roppongi",category:"Bairro",description:"Janta: Roppongi (zona mais animada de Tóquio e está repleta de lugares como restaurantes, bares e discotecas",maps:["Roppongi Tokyo"],when:"Jantar"}],route:`22/12 — Hekkerun Coffee, Tokyo Station, Harry Potter e Akihabara
Airbnb → Hekkerun Coffee & Pudding
Abram o mapa do Hekkerun Coffee & Pudding na primeira parada do dia para conferir a entrada antes de sair.
Tokyo Station / Character Street
Depois do café, tracem o caminho para Tokyo Station. Para quem sair diretamente da hospedagem, Kagurazaka → Tozai Line, sentido Nishi-Funabashi, até Otemachi.
Sigam as placas subterrâneas para Tokyo Station e Character Street. Reservem tempo para a caminhada interna entre Otemachi e Tokyo Station.
Tokyo Station → Akasaka
- Peguem a Marunouchi Line, sentido Ogikubo, até Akasaka-Mitsuke; caminhem até a área de Harry Potter conforme o ponto exato.
Akasaka → Akihabara
Caminhem até Akasaka Station e peguem a Chiyoda Line, sentido Ayase, até Shin-Ochanomizu.
Caminhem até Akihabara; a conexão subterrânea e a caminhada variam conforme o local que forem visitar.
Akihabara → Roppongi
Da região de Akihabara, peguem a Hibiya Line, sentido Naka-Meguro, até Roppongi.
Para voltar ao Airbnb: Hibiya Line até Kayabacho e, na mesma estação, troquem para a Tozai Line, sentido Nakano, até Kagurazaka. Se estiverem perto de outra estação, a rota pode ser diferente.`,summary:"📅 22/12 – TERÇA – DIA 14 – Compras (Tokyo Station + Akihabara)"},{id:23,title:"Disneyland",city:"Tóquio",stops:[{name:"Tokyo Disneyland",category:"Parque temático",description:"🌸 Tóquio Disneyland",maps:["Tokyo Disneyland Urayasu"]}],route:`23/12 — Disneyland
A rota é a mesma de DisneySea:
Kagurazaka → Tozai Line até Nishi-Funabashi.
Serviço JR Musashino/Keiyo em direção a Tokyo que pare em Maihama.
Caminhem até Disneyland; não é necessário pegar o Resort Line para o parque principal.
Volta: Maihama → JR Keiyo Line até Nishi-Funabashi → Tozai Line sentido Nakano → Kagurazaka.`,summary:"📅 23/12 – QUARTA – DIA 15 – Disneyland"},{id:24,title:"Shinjuku",city:"Yokohama",stops:[{name:"Yokohama Chinatown",category:"Bairro",description:`Chinatown:
Caminhar até Kagurazaka Station. Pegar a linha Tozai até Otemachi. Fazer conexão com Tokyo Station. Pegar a JR Tokaido Line até Yokohama. Em Yokohama, pegar a Minatomirai Line até Motomachi-Chukagai.`,maps:["Yokohama Chinatown Motomachi-Chukagai"]},{name:"Shinjuku",category:"Bairro",description:`Voltar pra shinjuku
Passeio pelo bairro de Shinjuku – ruas iluminadas, lojinhas e izakayas (bares japoneses). gatinho 3D`,maps:["Cross Shinjuku Vision Tokyo"]},{name:"Ramen Hiro ou Shinjuku-tei",category:"Restaurante",description:"Sugestão: comer ramen no Ramen Hiro ou Shinjuku-tei (lamen wagyu)",maps:["Ramen Hiro Shinjuku","Shinjuku-tei Shinjuku Tokyo"]},{name:"Show de luzes do Governo Metropolitano",category:"Evento",description:"Show de luzes no Tokyo Metropolitan Government Building (dura 15min - tem a cada meia hora - das 17h30 Às 21h30)",maps:["Tokyo Metropolitan Government Building Shinjuku"]},{name:"Kabukicho",category:"Bairro",description:"Kabukicho – Bairro da luz vermelha de Tóquio. (Godzilla Head - nunca siga cambistas)",maps:["Godzilla Head Kabukicho Shinjuku"]},{name:"Omoide Yokocho",category:"Restaurante",description:"Jantar comida japonesa autêntica, como yakitori e ramen, na viela nostálgica de Omoide Yokocho. Sugestão:",maps:["Omoide Yokocho Shinjuku Tokyo"],when:"Jantar"}],route:`24/12 — Yokohama Chinatown e noite em Shinjuku
Airbnb → Yokohama Chinatown
Kagurazaka → Tozai Line, sentido Nishi-Funabashi, até Otemachi.
Caminhem dentro do complexo até Tokyo Station e peguem a JR Tokaido Line, sentido Atami/Odawara, até Yokohama.
Troquem para a Minatomirai Line, sentido Motomachi-Chukagai, e desçam no terminal Motomachi-Chukagai.
Chinatown fica a poucos minutos a pé.
Volta → Shinjuku
Motomachi-Chukagai → Minatomirai Line, sentido Shibuya, até Yokohama.
Peguem a JR Shonan-Shinjuku Line, sentido Shinjuku/Omiya, até Shinjuku. Confiram no painel que o trem para em Shinjuku.
Ramen Hiro, Governo Metropolitano, Kabukicho e Omoide Yokocho podem ser feitos a pé, dependendo da ordem e dos endereços.
Shinjuku → Airbnb
De Shinjuku, peguem a JR Chuo-Sobu Line local, sentido Ochanomizu/Chiba, até Iidabashi.
Troquem para a Tozai Line, sentido Nakano, uma parada até Kagurazaka.`,summary:"📅 24/12 – QUINTA – DIA 16 – Shinjuku"},{id:25,title:"Tsukiji + TeamLab + Odaiba",city:"Tóquio",stops:[{name:"Tsukiji Uogashi",category:"Mercado",description:"Tsukiji Uogashi market (mais barato e menos pega turista que o tsukiji Outer)",maps:["Tsukiji Uogashi Tokyo"],when:"Manhã · 8h a 10h"},{name:"Tsukiji Outer Market",category:"Mercado",description:"Tsukiji Outer Market – frutos do mar frescos – comer o bluefin atum mais caro do mundo – barraca ao lado esquerdo da Tamag. e WAGYU SUSHI and SANDWICH Tsukiji Wine Stand 88",maps:["Tsukiji Outer Market Tokyo","Tsukiji Wine Stand 88 Tokyo"],savedAs:"Mercado Tsukiji"},{name:"Tsukiji Masamoto ou Sugimoto Hamono",category:"Compras",description:"Loja de faca: Tsukiji Masamoto e/ou Sugimoto Hamono",maps:["Tsukiji Masamoto Tokyo","Sugimoto Hamono Tsukiji Tokyo"]},{name:"teamLab Planets",category:"Experiência imersiva",description:"TeamLab Planets (ingresso já comprado)",maps:["teamLab Planets Toyosu Tokyo"]},{name:"Odaiba",category:"Bairro",description:"Depois, explore Odaiba (vista da Rainbow Bridge, shopping e estátua da Liberdade).",maps:["Statue of Liberty Odaiba Tokyo"],when:"Fim de tarde"},{name:"Gonpachi Nishi-Azabu ou Uobei Sushi",category:"Restaurante",description:"Jantar no Gonpachi Nishi-Azabu (onde filmaram Kill Bill) ou Uobei Sushi (sushi na esteira, divertido e barato).",maps:["Gonpachi Nishi-Azabu Tokyo","Uobei Sushi Tokyo"],when:"Noite"}],route:`25/12 — Tsukiji, TeamLab Planets e Odaiba
Airbnb → Tsukiji Outer Market
Kagurazaka → Tozai Line, sentido Nishi-Funabashi, até Iidabashi.
Troquem para a Toei Oedo Line. Confiram no painel o trajeto para Tsukijishijo pela região de Ryogoku e Tsukishima.
Sigam as placas para o mercado externo. Para as lojas de facas, confirme os endereços das unidades de Tsukiji Masamoto e Sugimoto Hamono antes de decidir a ordem.
Tsukiji → TeamLab Planets
Caminhem até Shintomicho e peguem a Yurakucho Line, sentido Shin-Kiba, até Toyosu.
Troquem para a Yurikamome no sentido de Shimbashi e desçam na parada seguinte, Shin-Toyosu, a estação mais próxima do TeamLab Planets.
Confiram o horário do ingresso comprado e deixem margem para deslocamento e fila.
TeamLab → Odaiba
Peguem a Yurikamome, sentido Shimbashi, até Daiba para a área da Estátua da Liberdade e Rainbow Bridge.
A caminhada exata depende de onde quiserem ver a ponte e tirar fotos.
Volta
Yurikamome até Shimbashi.
Troquem para a Ginza Line, sentido Asakusa, até Nihombashi.
Tozai Line, sentido Nakano, até Kagurazaka.`,summary:"📅 25/12 – SEXTA – DIA 17 – Tsukiji + TeamLab + Odaiba",intro:"Cultura e tecnologia. O roteiro recomenda visitar os dois mercados de Tsukiji entre 8h e 10h e deixar Odaiba para o fim da tarde."},{id:26,title:"Monte Fuji",city:"Monte Fuji",stops:[{name:"Pagode Chureito",category:"Mirante",description:`1. 8h30 — Pagode Chureito
Comecem pelo mirante mais icônico, com o pagode vermelho e o Monte Fuji ao fundo. É a parada que eu menos gostaria de retirar. Contem com uma subida de escadas.`,maps:["Chureito Pagoda Fujiyoshida"],when:"8h30"},{name:"Lawson Kawaguchiko Station",category:"Parada para fotos",description:"2. 10h30 — Lawson Kawaguchiko Station (parada rápida para fotos)",maps:["Lawson Kawaguchiko Station Fujikawaguchiko"],when:"10h30"},{name:"Lago Kawaguchi",category:"Natureza",description:`3. 11h — Lago Kawaguchi
Aproveitem a margem do lago para tirar fotos e admirar o Fuji de outro ângulo. Essa vista é diferente da do pagode e vale muito a pena.`,maps:["Lake Kawaguchi Fujikawaguchiko"],when:"11h",savedAs:"Kawaguchiko"},{name:"Oishi Park e Hana Terrace",category:"Café",description:`4. 12h — Café crawl no Oishi Park e Hana Terrace
Aqui vocês podem tomar café, experimentar doces, visitar lojinhas e fazer fotos bonitas com a montanha ao fundo. Eu faria a primeira comemoração de aniversário aqui.`,maps:["Oishi Park Kawaguchiko","Fujioishi Hana Terrace"],when:"12h"},{name:"Teleférico panorâmico",category:"Mirante",description:`5. 14h — Teleférico panorâmico
Se o tempo estiver aberto e a fila estiver razoável, subam para ver o lago e o Fuji de uma perspectiva mais elevada.`,maps:["Mt Fuji Panoramic Ropeway Kawaguchiko"],when:"14h"},{name:"Último café e sobremesa",category:"Café",description:`6. 15h30 — Último café e sobremesa
Encerrem com café, bolo e fotos de aniversário. Depois, voltem para Tóquio sem marcar compromissos apertados à noite.`,maps:[],when:"15h30"}],route:`26/12 — Monte Fuji
A logística depende de como vocês vão fazer o passeio:
Excursão: o ponto de encontro e o horário do ônibus definem a rota; não é seguro presumir que sairá de Shinjuku.
Por conta própria: o programa começa às 8h30 no Pagode Chureito, em Fujiyoshida, e continua na região de Kawaguchiko. Confiram a chegada ao pagode e a partida da volta antes de fechar os bilhetes. O meio de transporte está a confirmar.`,summary:"📅 26/12 – SÁBADO – DIA 18 – Monte Fuji"},{id:27,title:"Asakusa + Senso-ji",city:"Tóquio",stops:[{name:"Senso-ji e Nakamise-dori",category:"Templo",description:"Templo Senso-ji (Asakusa) e passeio pela rua Nakamise-dori.",maps:["Senso-ji Asakusa Tokyo","Nakamise-dori Asakusa Tokyo"],savedAs:"Asakusa"},{name:"Fabricação de anel",category:"Experiência",description:"Anel fabricação agendado 13h - O pagamento automático de R$ 738,00 está agendado para Quinta-feira, 24 de dezembro de 2026 ou cancelar!",maps:[],when:"13h"},{name:"Ameya Yokocho",category:"Mercado",description:"ameya yokocho",maps:["Ameyoko Ueno Tokyo"]},{name:"Han no Daidokoro Bettei",category:"Restaurante",description:"Jantar no Han no Daidokoro Bettei (churrasco japonês wagyu excelente para grupo).- Muito caro!",maps:["Han no Daidokoro Bettei Tokyo"],when:"Jantar"}],route:`27/12 — Senso-ji, Nakamise, anel às 13h e Ameya Yokocho
Airbnb → Senso-ji / Nakamise
Kagurazaka → Tozai Line, sentido Nishi-Funabashi, até Nihombashi.
Troquem para a Ginza Line, sentido Asakusa, até o terminal Asakusa.
Sigam as placas para Senso-ji e Nakamise.
Senso-ji → reserva de confecção de anel às 13h
Usem o endereço do ateliê indicado na confirmação da reserva das 13h. Saiam do templo com margem para o deslocamento.
Ateliê → Ameya Yokocho
Se o ateliê ficar na região de Asakusa, a rota pode ser pela Ginza Line até Ueno.
Ameya Yokocho fica entre Ueno e Okachimachi; escolham a estação conforme o ponto final do ateliê.
Jantar Han no Daidokoro Bettei
- Confirmem qual unidade foi escolhida. O nome tem mais de uma unidade e a estação mais conveniente muda.
Volta ao Airbnb
De Ueno: Ginza Line, sentido Shibuya, até Nihombashi; Tozai Line sentido Nakano até Kagurazaka.
De Okachimachi: caminhem até Ueno ou usem a rota indicada pelo mapa conforme a unidade do jantar.`,summary:"📅 27/12 – DOMINGO – DIA 19 – Asakusa + Senso-ji"},{id:28,title:"Retorno ao Brasil (Aeroporto de Tokyo)",city:"Tóquio",stops:[{name:"Retorno ao Brasil",category:"Transporte",description:"✈️ Retorno ao Brasil- Saída do Airbnb e deslocamento para o aeroporto de Tóquio.",maps:[]}],route:"",summary:"📅 28/12 – SEGUNDA – DIA 20 – Retorno ao Brasil (Aeroporto de Tokyo)"}],og=`RESTAURANTES IMPERDIVEIS OSAKA
Kura Sushi (famosa rede de sushi de esteira/giratório) possui unidades tanto em Tóquio quanto em Osaka
Rikuro’s cheesecake
Dotonbori: 
Takoyaki Juhachiban: para comer takoyaki (bolinho de polvo)
Osaka Ohsho: para comer gyoza (dica: pedir sem maionese tbm)
Cheese coin pancake (Daiou cheese)
Deka-san (sando- sanduiche)
Cremia (excelsior caffe - sorvete)

 
RESTAURANTES IMPERDIVEIS TOKYO
Kura Sushi (famosa rede de sushi de esteira/giratório) possui unidades tanto em Tóquio quanto em Osaka
Han no Daidokoro Bettei (churrasco japonês wagyu excelente para grupo).
comer ramen no Ramen Hiro
Tsukiji Outer Market: king crab, atum, ostra
Menchirashi (carbonara udon)
Hekkerun Coffee & Pudding  está aberto entre as 9 e as 15 horas, exceto quarta-feira, ao sábado e ao domingo.
Bongen Coffee (ginza)
Izumo Ikebukuro (unagi, enguia grelhada)- aquele do pote enorme que falamos no insta (também em tokyo)
Han no Daidokoro Bettei (churrasco japonês wagyu, excelente para grupo)- que está no roteiro no dia 27
Lamen de wagyu - unidades: https://www.halal-shinjukutei.com/store-list
Ginza: 2F, Unit K, Ura Corridor, 1-6-6 Uchisaiwaicho, Chiyoda-ku, Tokyo 
SHINJUKU: B103 Eclair Shinjuku, 3-11-6 Shinjuku, Shinjuku-ku, Tokyo 
Shibuya: B1F DIX Jinnan Bldg., 1-17-2 Jinnan, Shibuya-ku, Tokyo 


Restaurantes instagram tokyo:
ichiran ramen
torikizoku (izakaya): pedir negima (frango c alho poró), tsukune (almondega de frango) e espetinho com queijo
coco ichibanya (curry): sugestão katsu curry ou curry de frutos do mar
sushi azabu - omakase - tem que reservar
coco nemaru ginza (wagyo churrasco)

restaurante kyoto:
eat ramen from Michelin guide food in Kyoto, Japan for under $10? 
 They actually have two locations:
- One where you can write your name down, reserve a time slot, and come back later
- Another just around the corner where you wait in line outside
Waiting time is usually around 20 minutes but 100% worth it (hanare)🙌
📍 Men-ya Inoichi
📍 Men-ya Inoichi Hanare 
 comentário: This ramen was recommended to me by a ramen chef from a ramen workshop I did back in my home country!`,lg=`Vídeo comendo os emojis:🍥🍙🍜🍡🍦🥟🍣🍤🥞
Bebidas:
 
Roles standby

Cervejaria Yebisu Tokyo  (A entrada para a área de exposição e o taproom é gratuita)  - não abre de terça!
ROUND1 STADIUM Sennichimae, em Osaka (jogo de tenis gigante)`,ug=`LOCALIZAÇÃO AIRBNBS
OSAKA
4-chōme-2-20 Nipponbashi, Naniwa Ward, Osaka, Osaka 556-0005, Japão 

TOKYO
162-0812
3-6 Nishigoken-cho, Shinjuku-ku, Tóquio Hatago kagurazaka 2F
★ O quarto fica no segundo andar.`,sg=`Osaka — logística dia a dia
Base: Airbnb em 4-chōme-2-20 Nipponbashi, Naniwa-ku. Para os deslocamentos abaixo, considere Ebisucho (恵美須町), linha Sakaisuji, como estação-base. A saída 1-B atende a região de Nipponbashi 4-chome; para Tsutenkaku, use a saída 3.
Os sentidos indicados são pelo destino final escrito na placa do trem. Confiram a plataforma e o próximo trem nos painéis, pois podem variar conforme o serviço.`,rg=`Tóquio — logística dia a dia
Base: Nishigokencho はたご神楽坂, Shinjuku-ku. Vou usar Kagurazaka (神楽坂), linha Tozai, como estação-base. Para alguns destinos, Iidabashi pode ser mais conveniente; caminhar até ela também pode ser útil dependendo de onde vocês estiverem no bairro.`,cg="Nos dias 13, 16 e 17, confiram na véspera os horários dos trens e ônibus intermunicipais, especialmente a última conexão da volta.",un={days:ig,restaurants:og,extras:lg,lodging:ug,osakaBase:sg,tokyoBase:rg,travelNote:cg},j=(a,e,n,t,i)=>({name:a,category:e,region:n,days:t,description:i}),fi=[j("Game Tanteidan","Games retrô","Nipponbashi, Osaka",[10,17],"Cartuchos, consoles japoneses e jogos clássicos."),j("Surugaya Osaka Nipponbashi","Games retrô","Den Den Town, Osaka",[10,17],"Jogos usados, consoles, figures e colecionáveis."),j("Super Potato Ota Road","Games retrô","Den Den Town, Osaka",[10,17],"Game Boy, Super Famicom, Nintendo 64 e outras raridades."),j("Super Potato Showacho","Games retrô","Tennoji / Showacho, Osaka",[12],"Garimpo de games usados; desvio opcional."),j("Surugaya Kyoto Teramachi","Games retrô","Teramachi, Kyoto",[13,16],"Games, figures e colecionáveis."),j("Surugaya Akihabara Game-kan","Games retrô","Akihabara, Tóquio",[22],"Jogos, consoles e acessórios retrô."),j("Trader","Games retrô","Akihabara, Tóquio",[22],"Games usados e comparação de preços."),j("HARD OFF","Games retrô","Akihabara / Osaka",[10,17,22],"Consoles, eletrônicos usados e itens JUNK."),j("Retro Game Camp","Games retrô","Akihabara, Tóquio",[22],"Cartuchos e consoles clássicos."),j("BEEP","Games retrô","Akihabara, Tóquio",[22],"Raridades, arcades e computadores antigos."),j("Super Potato Akihabara","Games retrô","Akihabara, Tóquio",[22],"Games clássicos e arcade retrô."),j("BOOKOFF","Games retrô","Osaka, Kyoto e Tóquio",[10,12,13,14,16,17,18,19,22,24,27],"Jogos, mangás e livros usados. Busquem a unidade próxima."),j("Bic Camera","Tecnologia","Namba, Shinjuku e Yurakucho",[10,18,20,24],"Celulares, áudio, câmeras, informática e acessórios."),j("Yodobashi Camera","Tecnologia","Umeda, Shinjuku e Akihabara",[11,18,22,24],"Eletrônicos, câmeras, carregadores e acessórios."),j("Sofmap","Tecnologia","Namba / Akihabara",[10,22],"Computadores, eletrônicos, games e acessórios."),j("Apple","Tecnologia","Shinsaibashi, Ginza, Shibuya e Shinjuku",[10,18,19,20,24],"Produtos Apple e acessórios; conferir a unidade mais próxima."),j("Joshin Super Kids Land","Tecnologia","Nipponbashi, Osaka",[10],"Hobby, modelismo, eletrônicos e kits."),j("Pokémon Center / Pokémon Store","Anime e TCG","Umeda, Kyoto, Shibuya, Skytree e Tokyo Station",[11,13,16,19,20,22],"Produtos oficiais, pelúcias, cards e exclusivos."),j("Nintendo Osaka / Nintendo Tokyo","Anime e TCG","Umeda e Shibuya PARCO",[11,19],"Produtos oficiais e exclusivos de franquias Nintendo."),j("Jump Shop","Anime e TCG","Shibuya, Skytree e Tokyo Station",[19,20,22],"Produtos de One Piece, Dragon Ball e outras franquias."),j("Animate","Anime e TCG","Nipponbashi, Kyoto e Akihabara",[10,13,16,22],"Mangás novos, figures e produtos oficiais."),j("Mandarake","Anime e TCG","Nipponbashi, Shibuya e Akihabara",[10,19,22],"Mangás antigos e itens colecionáveis."),j("Dragon Star / Card Lab","Anime e TCG","Nipponbashi e Akihabara",[10,22],"Cartas avulsas, boosters e outros produtos TCG."),j("Card Rush / Hareruya 2","Anime e TCG","Akihabara",[22],"Cartas Pokémon e outros TCG."),j("Capcom Store Tokyo","Anime e TCG","Shibuya PARCO",[19],"Produtos oficiais de franquias Capcom."),j("The Gundam Base Tokyo","Anime e TCG","Odaiba",[25],"Kits Gunpla e produtos de Gundam."),j("Lashinbang / K-BOOKS","Anime e TCG","Nipponbashi, Kyoto e Akihabara",[10,13,16,22],"Colecionáveis e produtos de personagens usados."),j("Kiddy Land","Presentes e variedades","Harajuku",[19],"Presentes, personagens, Sanrio e produtos fofos."),j("Donguri Republic","Presentes e variedades","Skytree / Tokyo Station",[20,22],"Presentes e produtos Studio Ghibli."),j("Daiso","Presentes e variedades","Osaka, Kyoto e Tóquio",[10,11,12,13,16,17,18,19,20,22,24,25,27],"Organizadores, papelaria, itens de viagem, cozinha e lembranças acessíveis."),j("Seria","Presentes e variedades","Lojas de bairro",[10,11,19,20,24,27],"Artigos de variedade, decoração, embalagem e papelaria."),j("Can Do","Presentes e variedades","Osaka e Tóquio",[10,19,20,24,27],"Variedades, itens domésticos e acessórios pequenos."),j("Don Quijote","Presentes e variedades","Dotonbori, Shinjuku, Shibuya e Asakusa",[10,14,17,18,19,24,27],"Variedade de cosméticos, doces, eletrônicos e lembranças."),j("Loft","Beleza e skincare","Umeda, Shibuya e Ginza",[11,19,20],"Maquiagens, skincare, papelaria e produtos de design."),j("@cosme STORE / @cosme TOKYO","Beleza e skincare","Harajuku e grandes centros comerciais",[11,19,20,24],"Cosméticos japoneses, skincare, protetores solares e produtos populares."),j("PLAZA","Beleza e skincare","Centros comerciais de Osaka e Tóquio",[11,19,20,24],"Maquiagem, acessórios, produtos de beleza e presentes."),j("Hands","Beleza e skincare","Umeda, Shibuya e Shinjuku",[11,18,19,24],"Cosméticos, cuidados pessoais, acessórios e utensílios."),j("Matsumoto Kiyoshi","Farmácias","Shinsaibashi, Shibuya, Ginza, Shinjuku e Ueno",[10,19,20,24,27],"Drogaria com skincare, maquiagem, protetor solar e higiene."),j("Sundrug","Farmácias","Namba, Shinjuku e outros bairros",[10,17,18,24],"Cosméticos, cuidados pessoais e produtos de drogaria."),j("Sugi Drug","Farmácias","Osaka e Kyoto",[10,12,13,16,17],"Drogaria, cuidados pessoais e produtos de beleza."),j("Welcia / Cocokara Fine","Farmácias","Osaka e Tóquio",[10,11,19,20,24,27],"Drogarias para comparar produtos de beleza e higiene."),j("Uniqlo","Moda e acessórios","Shinsaibashi, Ginza e grandes centros",[10,11,19,20,24],"Roupas casuais, Heattech e peças básicas."),j("GU","Moda e acessórios","Shinsaibashi, Ginza e Shinjuku",[10,19,20,24],"Moda casual e tendências com preços variados."),j("MUJI","Moda e acessórios","Ginza e centros comerciais",[11,19,20,24],"Roupas, utilidades, papelaria e cuidados pessoais."),j("2nd Street","Moda e acessórios","Osaka, Shibuya e Shinjuku",[10,17,19,24],"Roupas, bolsas e acessórios de segunda mão."),j("ABC-MART Grand Stage","Tênis e esportes","Shinsaibashi, Shibuya e Shinjuku",[10,19,24,27],"Tênis e calçados de diferentes marcas."),j("Onitsuka Tiger","Tênis e esportes","Omotesando / Ginza",[19,20],"Tênis de estilo japonês."),j("Alpen Tokyo","Tênis e esportes","Shinjuku",[18,24],"Tênis, roupas esportivas e equipamentos."),j("Itoya","Papelaria e casa","Ginza",[20],"Papelaria japonesa, cadernos, canetas e presentes."),j("Doguyasuji","Papelaria e casa","Namba, Osaka",[10],"Utensílios de cozinha, louças e artigos de casa."),j("1-UP Factory / Mario Motors","Presentes e variedades","USJ",[15],"Produtos exclusivos do Super Nintendo World."),j("Lojas dos parques Disney","Presentes e variedades","DisneySea / Disneyland",[21,23],"Produtos exclusivos dos parques e lembranças."),j("Otakara Soko / Ojamakan / GEO","Games retrô","Osaka — unidades a consultar",[12,17],"Redes de usados e garimpo; consultem a unidade antes de se deslocar."),j("BOOKOFF SUPER BAZAAR","Games retrô","Osaka / Machida",[17],"Grandes lojas de usados, incluindo games, livros, roupas e brinquedos."),j("AmiAmi / Kotobukiya / Gamers","Anime e TCG","Akihabara",[22],"Figures, colecionáveis, kits e mercadorias de anime."),j("Yellow Submarine","Anime e TCG","Akihabara",[22],"Cards, jogos e colecionáveis."),j("Radio Kaikan","Anime e TCG","Akihabara",[22],"Prédio com várias lojas geek em um só local."),j("Kirby Café Store / Ultraman World M78","Presentes e variedades","Tokyo Character Street",[22],"Produtos oficiais de personagens."),j("Nakano Broadway","Anime e TCG","Nakano, Tóquio",[18,24],"Região extra opcional para mangás, brinquedos vintage e colecionáveis; exige deslocamento."),j("Sanrio","Presentes e variedades","Shibuya, Ginza e outros bairros",[19,20],"Produtos de Hello Kitty, Cinnamoroll, Kuromi e presentes."),j("Shiseido","Beleza e skincare","Ginza e lojas de departamento",[20],"Maquiagem e skincare japonês; procure balcões ou lojas da marca."),j("FANCL","Beleza e skincare","Ginza e grandes centros comerciais",[20,24],"Skincare, limpeza facial e cosméticos."),j("Isetan / Mitsukoshi / Takashimaya","Moda e acessórios","Shinjuku, Ginza e Namba",[10,18,20,24],"Lojas de departamento com moda, bolsas, cosméticos, presentes e alimentação."),j("EDION / LABI Yamada Denki","Tecnologia","Namba e grandes estações de Tóquio",[10,18,22,24],"Eletrodomésticos, eletrônicos, acessórios e tecnologia em geral.")],Im=[...new Set(fi.map(a=>a.category))],dg=[{name:"Han no Daidokoro Bettei",region:"Tóquio",type:"Yakiniku",description:"Churrasco japonês para compartilhar. O roteiro recomenda reserva para o grupo."},{name:"Gonpachi",region:"Tóquio",type:"Restaurante japonês",description:"Opção de refeição em grupo; reservar e confirmar a unidade."},{name:"Gion Kappa",region:"Gion, Kyoto",type:"Izakaya",description:"Comida japonesa em ambiente tradicional. Confirmar disponibilidade para oito pessoas."},{name:"Kura Sushi",region:"Osaka / Tóquio",type:"Sushi",description:"Sushi de esteira; possibilidade de reserva pelo aplicativo."},{name:"Gyukatsu",region:"Osaka / Kyoto / Tóquio",type:"Prato típico",description:"Carne bovina empanada; costuma ter fila sem reserva."},{name:"Ramen",region:"Osaka / Kyoto / Tóquio",type:"Prato típico",description:"Macarrão em caldo japonês; filas podem ocorrer em restaurantes populares."},{name:"Hekkerun Coffee & Pudding",region:"Tóquio",type:"Café e sobremesa",description:"Café e pudim japonês do roteiro de 22/12. Chegar cedo."}],mg={Início:"M3 10 12 3l9 7v10H15v-6H9v6H3z",Roteiro:"M3 6h18v15H3z M7 3v6 M17 3v6 M3 11h18 M7 15h3 M14 15h3",Compras:"M4 8h16l1 13H3z M8 9V7a4 4 0 018 0v2",Explorar:"M22 12a10 10 0 11-20 0 10 10 0 0120 0z M16 8l-3 5-5 3 3-5z",Mais:"M4 6h16 M4 12h16 M4 18h16"};function fg({name:a}){return r.jsx("svg",{width:"22",height:"22",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:r.jsx("path",{d:mg[a]})})}const ks="Asia/Tokyo",hg=new Intl.DateTimeFormat("en-US",{timeZone:ks,year:"numeric",month:"2-digit",day:"2-digit"}),af=new Intl.DateTimeFormat("pt-BR",{timeZone:ks,weekday:"long",day:"numeric",month:"long"}),pg=new Intl.DateTimeFormat("pt-BR",{timeZone:ks,weekday:"short"}),$r=864e5,jl="2026-12-09",Ir="2026-12-28";function Tu(a=new Date){const e=hg.formatToParts(a),n=s=>e.find(d=>d.type===s).value,t=[n("year"),n("month"),n("day")].join("-"),i=t<jl?"before":t>Ir?"after":"during",o=i==="before"?jl:i==="after"?Ir:t,l=Math.max(0,(Date.parse(jl)-Date.parse(t))/$r),u=Date.parse(t+"T00:00:00+09:00")+$r;return{iso:t,status:i,day:Number(o.slice(-2)),remaining:l,nextMidnight:u,label:af.format(a)}}function As(a,e=!1){const n=new Date(Date.UTC(2026,11,a));return(e?pg:af).format(n).replace(/\.$/,"")}function ef(a){const e=a.status==="during";return{calendar:a,tab:e?"Roteiro":"Início",selected:a.day,detail:e,sub:"Roteiro"}}function gg(a,e,n){return e.iso!==a.calendar.iso||n&&e.status==="during"?ef(e):a}const Ve=un.days,et=Ve.length,Os=Ve[0].id,yg=Ve[et-1].id,js=a=>a-Os+1,nf=a=>Ve.find(e=>e.id===a),tf=a=>a.savedAs??a.name,Ao=a=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(a+" Japão"),nt=a=>a.normalize("NFD").replace(new RegExp("\\p{Diacritic}","gu"),"").toLocaleLowerCase("pt-BR").trim();function vg(a,e){const n=[a.summary,a.city,a.intro,a.route,...a.unplaced??[],...a.stops.flatMap(t=>[t.name,t.category,t.description,...t.maps])];return nt(n.join(" ")).includes(nt(e))}const bg={9:"Antes de sair do aeroporto, deixem o endereço de Nipponbashi salvo no celular e confiram a última conexão. Combinem onde se reencontrar depois da retirada das malas.",10:"Na Doguyasuji, deixem espaço na mochila para embalar louças. Antes da iluminação de Midosuji, combinem um ponto de encontro na ponte de Dotonbori.",11:"Levem luvas para a pista de patinação. Em Grand Front Osaka, anotem se a loja fica no prédio North ou South para facilitar o reencontro.",12:"Confiram as condições do Amazing Pass para a torre e o Tower Slider. Guardem as luvas para a pista do Parque Tennoji.",13:"Para chegar ao Fushimi Inari por volta das 7h, confiram a primeira conexão na véspera. Em Gion, observem as placas sobre acesso e fotografia.",14:"Na volta de Nara, salvem o nome da estação de chegada em Osaka. Combinem um ponto em Dotonbori antes de se dividirem entre as barracas.",15:"Cadastrem os Studio Passes dos oito viajantes no app da USJ antes de entrar. Já no parque, consultem a entrada com horário para o Super Nintendo World.",16:"Salvem separadamente os pinos das duas florestas de bambu. Antes de jantar em Pontocho, consultem a última conexão para Osaka.",17:"Peguem o papel de carimbos na entrada do Katsuoji. Salvem o horário do ônibus da volta antes de seguir para a cachoeira.",18:"Procurem Shin-Osaka no bilhete do trem-bala. Guardem no celular o número do trem, vagão e assento de cada pessoa e deixem o endereço de Kagurazaka à mão.",19:"As lojas de games do Shibuya PARCO ficam juntas no 6º andar. Confiram a hora do ingresso de Shibuya Sky antes de entrar nas lojas.",20:"No Solamachi, salvem dois pontos de encontro diferentes: o East Yard para a vista e a Sky Arena para a feira de Natal.",21:"No app Tokyo Disney Resort, criem o grupo de 21/12 para compartilhar ingressos e planos. Em Maihama, sigam as placas do Resort Line para DisneySea.",22:"Cheguem cedo para o pudim do Hekkerun. Salvem Tokyo Character Street e a estação Akasaka como duas paradas distintas para as visitas de Harry Potter.",23:"Criem um grupo para 23/12 no app da Disney. Os grupos valem por dia. Da estação Maihama, sigam as placas da passarela para a Disneyland.",24:"Usem Motomachi-Chukagai para a visita a Chinatown. Em Shinjuku, marquem o ponto de encontro no mapa antes do show de luzes.",25:"No teamLab Planets, parte da visita é descalça e a água pode chegar aos joelhos. Prefiram uma calça que dê para dobrar. Confiram o horário do ingresso ao sair de Tsukiji.",26:"O primeiro horário é 8h30 no pagode. Salvem a passagem de volta antes de sair de Tóquio e consultem a operação do teleférico antes da parada das 14h.",27:"Guardem o endereço do ateliê a partir da reserva. Calculem a saída de Nakamise-dori de trás para a frente a partir do compromisso das 13h.",28:"Confiram no bilhete o aeroporto e o terminal. Mantenham as compras tax-free acessíveis até a conferência da alfândega, antes de despachar a mala."},Sg=[{title:"Metrô em grupo",text:"Anotem o nome e o número da estação e combinem uma saída específica antes de se separar. Na plataforma, confiram o sentido pelo terminal indicado. Em estações grandes, reservem tempo para caminhar da catraca até a rua.",link:["Saídas e conexões no Tokyo Metro","https://www.tokyometro.jp/en/tips/after.html"]},{title:"Cartão IC e dinheiro",text:"Cada viajante deve usar o próprio cartão ou celular e usar o mesmo na entrada e na saída. Suica e ICOCA funcionam nas redes compatíveis de Osaka e Tóquio. Levem alguns ienes para recargas, mercados e pequenos restaurantes.",link:["Guia de cartões IC da JNTO","https://www.japan.travel/pt/plan/ic-card/"]},{title:"Castelo, Umeda e Tsutenkaku · 11 e 12/12",text:"Antes de ativar o Osaka Amazing Pass, consultem as condições de cada atração. Confiram no dia o horário coberto no mirante de Umeda e as regras da torre e do Tower Slider.",link:["Atrações do Osaka Amazing Pass","https://osaka-amazing-pass.com/en/service_free.html"]},{title:"Bagagem no Shinkansen · 18/12",text:"Para o Tokaido Shinkansen, somem altura, largura e profundidade de cada mala. Acima de 160 cm e até 250 cm, reservem um assento com espaço para bagagem grande. Se enviarem malas por transportadora, confirmem quem pode recebê-las na hospedagem.",link:["Regras de bagagem da JR Central","https://global.jr-central.co.jp/en/info/oversized-baggage/"]},{title:"Super Nintendo World · 15/12",text:"No app oficial da USJ, registrem antecipadamente o QR de cada Studio Pass. Dentro do parque, se houver entrada com horário, selecionem juntos os ingressos de quem vai entrar na mesma faixa.",link:["Entrada com horário na USJ","https://www.usj.co.jp/web/en/us/enjoy/numbered-ticket/timed-entry-ticket"]},{title:"DisneySea e Disneyland · 21 e 23/12",text:"Exibam os ingressos no app Tokyo Disney Resort e usem Create Group para compartilhar ingressos e planos. Criem um grupo para cada data. Confirmem o nome do parque antes de entrar na fila.",link:["Como criar o grupo na Disney","https://www.tokyodisneyresort.jp/en/tdr/app/group"]},{title:"Restaurantes para oito",text:"Ao reservar, confirmem a filial, o número de pessoas e o horário. Guardem o nome em japonês ou uma captura do mapa. Para um balcão pequeno de ramen, combinem antes se o grupo aceita sentar em mesas separadas."},{title:"Compras retrô, mangá e cards",text:"Antes de pagar, peçam para ver o estado do cartucho ou das cartas. Em consoles usados, confiram alimentação, cabos e teste de funcionamento. Em boxes de mangá, anotem o volume inicial e o final para saber se a coleção está completa."},{title:"teamLab Planets · 25/12",text:"Separem roupas que possam subir até o joelho para a área com água. Há pisos espelhados. Confiram a entrada de Toyosu no ingresso e o horário reservado antes de deixar o mercado.",link:["Informações de visita do teamLab Planets","https://teamlabplanets.dmm.com/en/help"]},{title:"Frio e visibilidade no Fuji · 26/12",text:"Preparem luvas, camadas extras e calçados para a escadaria do Chureito. Antes de ir ao teleférico das 14h, consultem se está operando. Mantenham os dados da volta salvos no celular.",link:["Operação do teleférico de Kawaguchiko","https://www.mtfujiropeway.jp/en/"]},{title:"Tax-free em dezembro de 2026",text:"Apresentem o passaporte na loja participante. Para compras elegíveis a partir de ¥5.000 sem imposto por loja no mesmo dia, vocês pagam com imposto. Confirmem com a loja como receberão a devolução. Na saída do Japão, façam a conferência da alfândega antes de despachar as malas e tenham os produtos à mão.",link:["Procedimento da alfândega japonesa","https://www.customs.go.jp/kaigairyoko/taxrefund.htm"]},{title:"Documentos e reservas offline",text:"Antes de sair da hospedagem, abram o guia com Wi-Fi, salvem as confirmações no celular e combinem um ponto de reencontro. Em Mais → Instalar aplicativo, confiram se o roteiro está disponível offline. Links externos e informações ao vivo precisam de conexão."},{title:"Chegada e último dia",text:"Salvem o QR de entrada e tenham o passaporte à mão. Para o retorno de 28/12, usem o aeroporto e o terminal que aparecem no bilhete. Haneda e Narita exigem trajetos diferentes.",link:["Visit Japan Web oficial","https://www.vjw.digital.go.jp/"]}];function Qn({value:a}){return r.jsx("div",{className:"originalNotes",children:a.split(`
`).filter(e=>e.trim()).map((e,n)=>r.jsx("p",{children:e.trim().split(/(https?:\/\/[^\s]+)/g).map((t,i)=>t.startsWith("http")?r.jsxs("a",{href:t,rel:"noreferrer",target:"_blank",children:[new URL(t).hostname," ↗"]},i):t)},n))})}function of({value:a}){return r.jsx("div",{className:"document",children:a.split(`
`).filter(e=>e.trim()).map((e,n)=>{const t=e.replace(/^>\s*/,"").replace(/\\([.+])/g,"$1").replace(/\*\*/g,"").trim(),i=t.match(/^\*?\s*\[([^\]]+)\]\((https?:[^)]+)\)/);return i?r.jsxs("a",{href:i[2],target:"_blank",rel:"noreferrer",children:[i[1]," ↗"]},n):t.startsWith("#")?r.jsx("h3",{children:t.replace(/^#+\s*/,"")},n):r.jsx("p",{children:t},n)})})}const Tg=[[15,"Universal Studios Japan","Ingresso comprado"],[19,"Shibuya Sky","Reserva a confirmar"],[21,"Tokyo DisneySea","Ingresso comprado"],[23,"Tokyo Disneyland","Ingresso comprado"],[25,"teamLab Planets","Ingresso comprado · conferir o horário no bilhete"],[27,"Fabricação de anel","Agendada para as 13h · conferir endereço na reserva"]];function kg(a){const{active:e,setActive:n,favorites:t,toggleFavorite:i,done:o,toggleDone:l,notes:u,addNote:s,cacheStatus:d,openDay:y}=a,[g,f]=oa.useState("");function p(S,A,z){const m=e===S;return r.jsxs("section",{className:"morePanel",children:[r.jsx("h2",{children:r.jsxs("button",{id:"more-toggle-"+S,"aria-expanded":m,"aria-controls":"more-panel-"+S,onClick:()=>n(m?"":S),children:[A,r.jsx("span",{className:"chevron","aria-hidden":"true",children:m?"⌄":"›"})]})}),r.jsx("div",{id:"more-panel-"+S,role:"region","aria-labelledby":"more-toggle-"+S,className:"moreBody",hidden:!m,children:m&&z()})]})}return r.jsxs(r.Fragment,{children:[r.jsx("h1",{children:"Mais informações"}),p("dicas","Logística e dicas",()=>r.jsx("div",{className:"tipList",children:Sg.map(S=>r.jsxs("article",{children:[r.jsx("h3",{children:S.title}),r.jsx("p",{children:S.text}),S.link&&r.jsxs("a",{href:S.link[1],target:"_blank",rel:"noreferrer",children:[S.link[0]," ↗"]})]},S.title))})),p("comer","Onde comer",()=>r.jsxs(r.Fragment,{children:[r.jsx(Qn,{value:un.restaurants}),r.jsx("h3",{children:"Localizar no mapa"}),dg.map(S=>r.jsxs("article",{className:"storeCard",children:[r.jsx("span",{className:"badge",children:S.type}),r.jsx("strong",{children:S.name}),r.jsx("small",{children:S.region}),r.jsx("p",{children:S.description}),r.jsx("a",{href:Ao(S.name+" "+S.region),target:"_blank",rel:"noreferrer",children:"↗ Google Maps"})]},S.name))]})),p("opcionais","Passeios opcionais",()=>r.jsx(Qn,{value:un.extras})),p("reservas","Reservas",()=>Tg.map(([S,A,z])=>r.jsxs("article",{className:"storeCard",children:[r.jsxs("small",{children:[S,"/12"]}),r.jsx("strong",{children:A}),r.jsx("p",{children:z}),r.jsxs("button",{className:"inlineLink",onClick:()=>y(S),children:["Ver dia ",S,"/12 →"]})]},S))),p("favoritos","Favoritos",()=>t.length?t.map(S=>r.jsxs("div",{className:"savedItem",children:[r.jsx("span",{children:S}),r.jsx("button",{onClick:()=>i(S),"aria-label":"Remover "+S,children:"Remover"})]},S)):r.jsx("p",{children:"Toque na estrela de um passeio ou loja para encontrá-lo aqui."})),p("checklist","Checklist",()=>r.jsxs(r.Fragment,{children:[r.jsxs("form",{className:"addItem",onSubmit:S=>{S.preventDefault();const A=g.trim();A&&(s(A),f(""))},children:[r.jsx("input",{value:g,onChange:S=>f(S.target.value),"aria-label":"Novo item do checklist",placeholder:"Adicionar item"}),r.jsx("button",{type:"submit",disabled:!g.trim(),children:"Adicionar"})]}),[...new Set(["Passaporte","Visit Japan Web","Cartão IC","Ingressos","Carregador","Organizar malas",...u])].map(S=>r.jsxs("label",{className:"checklist",children:[r.jsx("input",{type:"checkbox",checked:o.includes("list-"+S),onChange:()=>l("list-"+S)}),S]},S))]})),p("instalar","Instalar aplicativo",()=>r.jsxs(r.Fragment,{children:[r.jsx("p",{role:"status",className:"cacheStatus",children:d}),r.jsx("h3",{children:"iPhone"}),r.jsx("p",{children:"No Safari, abra Compartilhar e selecione Adicionar à Tela de Início."}),r.jsx("h3",{children:"Android"}),r.jsx("p",{children:"No Chrome, abra o menu e escolha Instalar aplicativo ou Adicionar à tela inicial."}),r.jsx("p",{children:"Ao abrir pelo ícone pela primeira vez, mantenha a internet ligada até aparecer “Guia disponível offline”. O roteiro, as dicas, os favoritos e o checklist funcionam no aparelho. Mapas externos e horários ao vivo precisam de internet."})]})),p("hospedagem","Hospedagem",()=>r.jsx(Qn,{value:un.lodging}))]})}const Ag=[{days:[10],title:"10/12 — Den Den Town, Namba e Dotonbori",body:`Este provavelmente será um dos melhores dias de compras da sua viagem.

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
`}],Og=`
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
`,ku={shoppingDays:Ag,shopping:Og},lf=(a,e)=>nt([a.name,a.region,a.category,a.description].join(" ")).includes(nt(e));function Ms({list:a,day:e,expand:n,favorites:t,done:i,toggleFavorite:o,toggleDone:l}){return a.length?r.jsx("div",{className:"storeGroups",children:Im.map(u=>{const s=a.filter(d=>d.category===u);return s.length?r.jsxs("details",{className:"panel categoryGroup",open:n||void 0,children:[r.jsxs("summary",{children:[u,r.jsx("span",{className:"count",children:s.length})]}),s.map(d=>{const y=i.includes("store-"+d.name),g=e===24?d.region:e?nf(e).city:d.region;return r.jsxs("article",{className:"storeCard",children:[r.jsxs("div",{className:"storeTop",children:[r.jsx("span",{className:"badge",children:u}),r.jsx("button",{"aria-label":"Favoritar "+d.name,"aria-pressed":t.includes(d.name),onClick:()=>o(d.name),children:t.includes(d.name)?"★":"☆"})]}),r.jsx("strong",{children:d.name}),r.jsx("small",{children:d.region}),r.jsx("p",{children:d.description}),r.jsxs("div",{className:"actions",children:[r.jsx("a",{href:Ao(d.name+" "+g),target:"_blank",rel:"noreferrer",children:"↗ Google Maps"}),r.jsx("button",{"aria-pressed":y,onClick:()=>l("store-"+d.name),children:y?"✓ Visitada":"Marcar visita"})]}),!e&&r.jsxs("small",{children:["Dias sugeridos · ",d.days.map(f=>f+"/12").join(" · ")]})]},d.name)})]},u):null})}):r.jsx("p",{children:"Nenhuma loja encontrada."})}function uf({list:a}){return r.jsx(r.Fragment,{children:a.map(e=>r.jsxs("details",{className:"panel",children:[r.jsx("summary",{children:e.title}),r.jsx(of,{value:e.body})]},e.title))})}function ac({day:a,...e}){const n=fi.filter(i=>i.days.includes(a)),t=ku.shoppingDays.filter(i=>i.days.includes(a));return!n.length&&!t.length?r.jsx("p",{children:"O guia não indica lojas próximas para este dia."}):r.jsxs(r.Fragment,{children:[n.length>0&&r.jsx(Ms,{list:n,day:a,...e}),r.jsx(uf,{list:t})]})}function jg(a){const[e,n]=oa.useState(""),[t,i]=oa.useState("Todos"),o=fi.filter(l=>(t==="Todos"||l.category===t)&&lf(l,e));return r.jsxs(r.Fragment,{children:[r.jsx("h1",{children:"Guia de compras"}),r.jsx("p",{children:"Lojas próximas aos passeios do grupo."}),r.jsxs("aside",{className:"panel dayTip",children:[r.jsx("b",{children:"Dicas de compras"}),r.jsx("p",{children:"Levem o passaporte e confirmem as condições de tax-free na unidade antes de pagar. As orientações de reembolso estão em Mais → Logística e dicas."})]}),r.jsx("h2",{children:"Recomendadas para o grupo"}),r.jsx("div",{className:"tabs filters",children:[["Farmácia","Matsumoto Kiyoshi"],["@cosme","@cosme"],["Don Quijote","Don Quijote"],["Itoya · papelaria","Itoya"]].map(([l,u])=>r.jsx("button",{className:e===u?"chosen":"",onClick:()=>{i("Todos"),n(e===u?"":u)},children:l},u))}),r.jsx("input",{type:"search","aria-label":"Buscar lojas",placeholder:"Buscar loja, região ou produto…",value:e,onChange:l=>n(l.target.value)}),r.jsx("div",{className:"tabs filters",children:["Todos",...Im].map(l=>r.jsx("button",{className:t===l?"chosen":"",onClick:()=>i(l),children:l},l))}),r.jsx(Ms,{list:o,expand:!!e||t!=="Todos",...a}),t==="Todos"&&r.jsxs(r.Fragment,{children:[r.jsx("h2",{children:"Rotas de compras por dia"}),r.jsx(uf,{list:ku.shoppingDays.filter(l=>nt(l.title+" "+l.body).includes(nt(e)))}),r.jsxs("details",{className:"panel",children:[r.jsx("summary",{children:"Guia completo, comparativos e regiões extras"}),r.jsx(of,{value:ku.shopping})]})]})]})}function xi(a,e){const n="japan-v1-"+a,[t,i]=oa.useState(()=>{try{const o=JSON.parse(localStorage.getItem(n)??"null");return Array.isArray(e)?Array.isArray(o)&&o.every(l=>typeof l=="string")?o:e:typeof o==typeof e?o:e}catch{return e}});return oa.useEffect(()=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}},[n,t]),[t,i]}function Mg(){const[a,e]=oa.useState(()=>ef(Tu()));return oa.useEffect(()=>{let n,t=document.visibilityState==="hidden";function i(s=!1){const d=new Date,y=Tu(d);e(g=>gg(g,y,s)),window.clearTimeout(n),n=window.setTimeout(()=>i(),y.nextMidnight-d.getTime()+1)}function o(){if(document.visibilityState==="hidden"){t=!0;return}i(t),t=!1}const l=s=>i(s.persisted),u=()=>i();return i(),document.addEventListener("visibilitychange",o),window.addEventListener("pageshow",l),window.addEventListener("focus",u),()=>{window.clearTimeout(n),document.removeEventListener("visibilitychange",o),window.removeEventListener("pageshow",l),window.removeEventListener("focus",u)}},[]),[a,e]}function Eg(){const[a,e]=oa.useState(navigator.onLine),[n,t]=oa.useState(!1),[i,o]=oa.useState(!1);oa.useEffect(()=>{const u=()=>e(navigator.onLine);return window.addEventListener("online",u),window.addEventListener("offline",u),()=>{window.removeEventListener("online",u),window.removeEventListener("offline",u)}},[]),oa.useEffect(()=>{if(!("serviceWorker"in navigator))return;let u=!0;const s=navigator.serviceWorker;return s.controller&&t(!0),s.register("./sw.js",{updateViaCache:"none"}).then(()=>s.ready).then(()=>{u&&(t(!0),o(!1))}).catch(()=>{u&&o(!0)}),()=>{u=!1}},[a]);const l=n?"Guia disponível offline":i||!("serviceWorker"in navigator)?"Armazenamento offline indisponível neste navegador. Abra o guia com internet.":a?"Preparando o guia para uso offline…":"Conecte-se para salvar o guia neste aparelho.";return{online:a,ready:n,status:l}}function Ng({selected:a,onSelect:e}){const n=oa.useRef(null);return oa.useEffect(()=>{const t=n.current,i=t==null?void 0:t.querySelector('[aria-pressed="true"]');t&&i&&(t.scrollLeft+=i.getBoundingClientRect().left-t.getBoundingClientRect().left-(t.clientWidth-i.offsetWidth)/2)},[a]),r.jsx("div",{className:"dates",role:"group","aria-label":"Selecionar dia da viagem",ref:n,children:Ve.map(t=>r.jsxs("button",{"aria-label":t.id+" de dezembro","aria-pressed":t.id===a,className:t.id===a?"active":"",onClick:()=>e(t.id),children:[r.jsx("small",{children:As(t.id,!0)}),r.jsx("b",{children:t.id})]},t.id))})}function ec({day:a,home:e,calendar:n}){const t=n.status==="during"&&n.day===a.id,i=a.city==="Kyoto"?"京都":a.city==="Nara"?"奈良":a.city==="Monte Fuji"?"富士山":a.city==="Yokohama"?"横浜":a.id<18?"大阪":"東京",o=e?n.status==="before"?"O Japão nos espera.":n.status==="after"?"Memórias do Japão":"Hoje no Japão":a.title;return r.jsxs("section",{className:"hero",children:[r.jsxs("div",{className:"art "+(a.id<18?"osaka":"tokyo"),"aria-hidden":"true",children:[r.jsx("span",{className:"kanji",children:i}),r.jsx("div",{className:"sun"}),r.jsx("div",{className:"mountain"})]}),r.jsxs("div",{className:"heroText",children:[r.jsx("small",{children:e?"09 — 28 de dezembro":(t?"Hoje · ":"")+As(a.id)}),r.jsx("h1",{children:o}),r.jsx("p",{children:e?et+" dias · 8 viajantes":a.city+" · Dia "+js(a.id)+" de "+et})]})]})}function nc({day:a,saved:e}){return r.jsxs("section",{className:"program",children:[r.jsx("h2",{children:"Programa do dia"}),a.intro&&r.jsx("p",{children:a.intro}),r.jsx("div",{className:"timeline",children:a.stops.map((n,t)=>{const i=tf(n),o=e.done.includes(a.id+"-"+i),l=e.favorites.includes(i);return r.jsxs("article",{className:"activity",children:[r.jsx("button",{className:"check "+(o?"checked":""),"aria-pressed":o,"aria-label":"Marcar "+n.name,onClick:()=>e.toggleDone(a.id+"-"+i),children:o?"✓":t+1}),r.jsxs("div",{className:"activityBody",children:[r.jsxs("div",{className:"stopTags",children:[n.when&&r.jsx("span",{className:"period",children:n.when}),r.jsx("span",{className:"badge",children:n.category})]}),r.jsx("h3",{children:n.name}),r.jsx(Qn,{value:n.description}),r.jsxs("div",{className:"actions",children:[n.maps.map(u=>r.jsxs("a",{href:Ao(u),target:"_blank",rel:"noreferrer",children:["↗ ",n.maps.length===1?"Google Maps":u]},u)),r.jsxs("button",{"aria-pressed":l,"aria-label":"Favoritar "+n.name,onClick:()=>e.toggleFavorite(i),children:[l?"★":"☆"," Favorito"]})]})]})]},n.name)})}),a.unplaced&&r.jsxs("aside",{className:"panel",children:[r.jsx("h3",{children:"Compras previstas, sem horário marcado"}),r.jsx("div",{className:"actions",children:a.unplaced.map(n=>r.jsxs("a",{href:Ao(n),target:"_blank",rel:"noreferrer",children:["↗ ",n]},n))})]})]})}function Dg({day:a}){const e=[...a.id<=18?[un.osakaBase]:[],...a.id>=18?[un.tokyoBase]:[]];return r.jsxs(r.Fragment,{children:[r.jsxs("h2",{children:["Deslocamentos de ",a.id,"/12"]}),a.route?r.jsx(Qn,{value:a.route}):r.jsx("p",{children:a.id===Os?"Chegada à noite ao aeroporto de Osaka. Confiram o aeroporto no bilhete e a última conexão até Nipponbashi.":"Saída da hospedagem para o aeroporto de Tóquio. Confiram no bilhete se o embarque será em Haneda ou Narita e qual é o terminal."}),r.jsxs("details",{className:"panel",children:[r.jsx("summary",{children:"Estações-base e dicas de conexão"}),r.jsx(Qn,{value:[...e,un.travelNote].join(`
`)})]})]})}function zg({done:a,openDay:e}){const[n,t]=oa.useState("Todos");return r.jsxs(r.Fragment,{children:[r.jsx("h1",{children:"Nosso roteiro"}),r.jsxs("p",{children:[et," dias pelo Japão · 9 a 28 de dezembro de 2026"]}),r.jsx("div",{className:"tabs filters",children:["Todos",...new Set(Ve.map(i=>i.city))].map(i=>r.jsx("button",{className:n===i?"chosen":"","aria-pressed":n===i,onClick:()=>t(i),children:i},i))}),Ve.filter(i=>n==="Todos"||i.city===n).map(i=>r.jsxs("button",{className:"dayCard",onClick:()=>e(i.id),children:[r.jsxs("div",{className:"dayNum",children:[r.jsx("small",{children:"DEZ"}),r.jsx("b",{children:i.id})]}),r.jsxs("div",{children:[r.jsxs("small",{children:["Dia ",js(i.id)," · ",i.city]}),r.jsx("strong",{children:i.title}),r.jsxs("small",{children:[i.stops.filter(o=>a.includes(i.id+"-"+tf(o))).length,"/",i.stops.length," atividades concluídas"]})]}),r.jsx("span",{"aria-hidden":"true",children:"›"})]},i.id))]})}function Cg({saved:a,openDay:e}){const[n,t]=oa.useState(""),i=Ve.filter(l=>vg(l,n)),o=n.trim()?fi.filter(l=>lf(l,n)):[];return r.jsxs(r.Fragment,{children:[r.jsx("h1",{children:"Explore o Japão"}),r.jsx("input",{type:"search","aria-label":"Buscar no guia",placeholder:"Buscar atrações, lojas ou bairros",value:n,onChange:l=>t(l.target.value)}),i.map(l=>r.jsxs("button",{className:"dayCard",onClick:()=>e(l.id),children:[r.jsxs("div",{children:[r.jsxs("small",{children:[l.city," · ",l.id,"/12"]}),r.jsx("strong",{children:l.title})]}),r.jsx("span",{"aria-hidden":"true",children:"›"})]},l.id)),!i.length&&!o.length&&r.jsxs("p",{children:["Nenhum resultado para “",n,"”."]}),o.length>0&&r.jsx(Ms,{list:o,expand:!0,...a})]})}function xg(){const[a,e]=Mg(),{tab:n,selected:t,detail:i,sub:o,calendar:l}=a,[u,s]=xi("theme","dark"),[d,y]=xi("done",[]),[g,f]=xi("fav",[]),[p,S]=xi("notes",[]),[A,z]=oa.useState(""),m=Eg(),c=nf(t),h=l.day,v=l.status==="before"?"Primeiro dia":l.status==="after"?"Último dia":"Dia de hoje",T={done:d,favorites:g,toggleDone:D=>y(ea=>E(ea,D)),toggleFavorite:D=>f(ea=>E(ea,D))};function E(D,ea){return D.includes(ea)?D.filter(gn=>gn!==ea):[...D,ea]}oa.useEffect(()=>{document.documentElement.dataset.theme=u},[u]),oa.useEffect(()=>{window.scrollTo(0,0)},[n,i,t,l.iso]);function k(D){e(ea=>({...ea,selected:D,tab:"Roteiro",detail:!0,sub:"Roteiro"})),window.scrollTo(0,0)}function M(D){const ea=Tu();e(gn=>({...gn,calendar:ea,tab:D,detail:!1,selected:D==="Início"?ea.day:gn.selected,sub:"Roteiro"})),z(""),window.scrollTo(0,0)}function W(){M("Mais"),z("dicas")}const U=r.jsx(Ng,{selected:t,onSelect:D=>e(ea=>({...ea,selected:D}))}),Ta=r.jsxs("aside",{className:"panel dayTip",children:[r.jsx("b",{children:"Dica do dia"}),r.jsx("p",{children:bg[c.id]}),r.jsx("button",{className:"inlineLink",onClick:W,children:"Ver dicas da viagem →"})]});return r.jsxs(r.Fragment,{children:[r.jsxs("main",{children:[r.jsxs("header",{children:[r.jsxs("div",{children:[r.jsxs("small",{children:[l.label," · Japão"]}),r.jsxs("h2",{children:["Japan Trip ",r.jsx("span",{children:"🇯🇵"})]})]}),r.jsx("button",{className:"icon",onClick:()=>s(u==="dark"?"light":"dark"),"aria-label":"Alternar tema",children:u==="dark"?"☀":"☾"})]}),!m.online&&r.jsx("p",{className:"online",role:"status",children:m.ready?"● Offline · guia disponível":"● Sem conexão"}),n==="Início"&&r.jsxs(r.Fragment,{children:[r.jsx(ec,{day:c,home:!0,calendar:l}),r.jsxs("div",{className:"stats",children:[r.jsxs("div",{className:"panel",children:[r.jsx("small",{children:l.remaining?"Contagem regressiva":"Nossa viagem"}),r.jsx("h2",{children:l.remaining?l.remaining+(l.remaining===1?" dia":" dias"):l.status==="after"?et+" dias":"Dia "+js(h)+"/"+et}),r.jsx("small",{children:l.remaining?"Até a chegada":"9 a 28 de dezembro"})]}),r.jsxs("div",{className:"panel",children:[r.jsx("small",{children:"Destino selecionado"}),r.jsx("h2",{children:c.city}),r.jsx("small",{children:As(c.id)})]})]}),r.jsxs("div",{className:"sectionTitle",children:[r.jsx("h2",{children:"Dias da viagem"}),r.jsxs("button",{onClick:()=>k(h),children:[v," →"]})]}),U,r.jsxs("div",{className:"sectionTitle",children:[r.jsx("h2",{children:c.title}),r.jsx("button",{onClick:()=>k(c.id),children:"Ver dia →"})]}),Ta,r.jsx(nc,{day:c,saved:T}),fi.some(D=>D.days.includes(c.id))&&r.jsxs(r.Fragment,{children:[r.jsx("h2",{children:"Compras próximas"}),r.jsx("p",{children:"Sugestões opcionais para o grupo."}),r.jsx(ac,{day:c.id,...T})]})]}),n==="Roteiro"&&(i?r.jsxs(r.Fragment,{children:[r.jsxs("div",{className:"dayControls",children:[r.jsx("button",{className:"back",onClick:()=>e(D=>({...D,detail:!1})),children:"← Todos os dias"}),t!==h&&r.jsx("button",{className:"inlineLink",onClick:()=>k(h),children:v})]}),r.jsx(ec,{day:c,calendar:l}),U,r.jsx("div",{className:"tabs",children:["Roteiro","Compras","Transporte"].map(D=>r.jsx("button",{"aria-pressed":o===D,className:o===D?"chosen":"",onClick:()=>e(ea=>({...ea,sub:D})),children:D},D))}),o==="Roteiro"?r.jsxs(r.Fragment,{children:[Ta,r.jsx(nc,{day:c,saved:T})]}):o==="Transporte"?r.jsx(Dg,{day:c}):r.jsxs(r.Fragment,{children:[r.jsx("p",{children:"Opções próximas aos passeios deste dia."}),r.jsx(ac,{day:c.id,...T})]}),r.jsxs("div",{className:"sectionTitle",children:[r.jsx("button",{disabled:t===Os,onClick:()=>k(t-1),children:"← Dia anterior"}),r.jsx("button",{disabled:t===yg,onClick:()=>k(t+1),children:"Próximo dia →"})]})]}):r.jsx(zg,{done:d,openDay:k})),n==="Compras"&&r.jsx(jg,{...T}),n==="Explorar"&&r.jsx(Cg,{saved:T,openDay:k}),n==="Mais"&&r.jsx(kg,{...T,active:A,setActive:z,notes:p,addNote:D=>S(ea=>[...new Set([...ea,D])]),cacheStatus:m.status,openDay:k})]}),r.jsx("nav",{"aria-label":"Navegação principal",children:["Início","Roteiro","Compras","Explorar","Mais"].map(D=>r.jsxs("button",{className:n===D?"current":"","aria-current":n===D?"page":void 0,onClick:()=>M(D),children:[r.jsx(fg,{name:D}),D]},D))})]})}tg.createRoot(document.getElementById("root")).render(r.jsx(xg,{}));
