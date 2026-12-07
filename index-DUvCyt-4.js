(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))l(t);new MutationObserver(t=>{for(const u of t)if(u.type==="childList")for(const i of u.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&l(i)}).observe(document,{childList:!0,subtree:!0});function n(t){const u={};return t.integrity&&(u.integrity=t.integrity),t.referrerPolicy&&(u.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?u.credentials="include":t.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function l(t){if(t.ep)return;t.ep=!0;const u=n(t);fetch(t.href,u)}})();var Qs={exports:{}},bu={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kd=Symbol.for("react.transitional.element"),Kd=Symbol.for("react.fragment");function Xs(a,e,n){var l=null;if(n!==void 0&&(l=""+n),e.key!==void 0&&(l=""+e.key),"key"in e){n={};for(var t in e)t!=="key"&&(n[t]=e[t])}else n=e;return e=n.ref,{$$typeof:kd,type:a,key:l,ref:e!==void 0?e:null,props:n}}bu.Fragment=Kd;bu.jsx=Xs;bu.jsxs=Xs;Qs.exports=bu;var v=Qs.exports,Zs={exports:{}},x={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var po=Symbol.for("react.transitional.element"),Ld=Symbol.for("react.portal"),Qd=Symbol.for("react.fragment"),Xd=Symbol.for("react.strict_mode"),Zd=Symbol.for("react.profiler"),Vd=Symbol.for("react.consumer"),Jd=Symbol.for("react.context"),wd=Symbol.for("react.forward_ref"),Fd=Symbol.for("react.suspense"),Wd=Symbol.for("react.memo"),Vs=Symbol.for("react.lazy"),pc=Symbol.iterator;function $d(a){return a===null||typeof a!="object"?null:(a=pc&&a[pc]||a["@@iterator"],typeof a=="function"?a:null)}var Js={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ws=Object.assign,Fs={};function el(a,e,n){this.props=a,this.context=e,this.refs=Fs,this.updater=n||Js}el.prototype.isReactComponent={};el.prototype.setState=function(a,e){if(typeof a!="object"&&typeof a!="function"&&a!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,a,e,"setState")};el.prototype.forceUpdate=function(a){this.updater.enqueueForceUpdate(this,a,"forceUpdate")};function Ws(){}Ws.prototype=el.prototype;function yo(a,e,n){this.props=a,this.context=e,this.refs=Fs,this.updater=n||Js}var go=yo.prototype=new Ws;go.constructor=yo;ws(go,el.prototype);go.isPureReactComponent=!0;var yc=Array.isArray,$={H:null,A:null,T:null,S:null,V:null},$s=Object.prototype.hasOwnProperty;function So(a,e,n,l,t,u){return n=u.ref,{$$typeof:po,type:a,key:e,ref:n!==void 0?n:null,props:u}}function Pd(a,e){return So(a.type,e,void 0,void 0,void 0,a.props)}function bo(a){return typeof a=="object"&&a!==null&&a.$$typeof===po}function Id(a){var e={"=":"=0",":":"=2"};return"$"+a.replace(/[=:]/g,function(n){return e[n]})}var gc=/\/+/g;function Hu(a,e){return typeof a=="object"&&a!==null&&a.key!=null?Id(""+a.key):e.toString(36)}function Sc(){}function am(a){switch(a.status){case"fulfilled":return a.value;case"rejected":throw a.reason;default:switch(typeof a.status=="string"?a.then(Sc,Sc):(a.status="pending",a.then(function(e){a.status==="pending"&&(a.status="fulfilled",a.value=e)},function(e){a.status==="pending"&&(a.status="rejected",a.reason=e)})),a.status){case"fulfilled":return a.value;case"rejected":throw a.reason}}throw a}function bn(a,e,n,l,t){var u=typeof a;(u==="undefined"||u==="boolean")&&(a=null);var i=!1;if(a===null)i=!0;else switch(u){case"bigint":case"string":case"number":i=!0;break;case"object":switch(a.$$typeof){case po:case Ld:i=!0;break;case Vs:return i=a._init,bn(i(a._payload),e,n,l,t)}}if(i)return t=t(a),i=l===""?"."+Hu(a,0):l,yc(t)?(n="",i!=null&&(n=i.replace(gc,"$&/")+"/"),bn(t,e,n,"",function(r){return r})):t!=null&&(bo(t)&&(t=Pd(t,n+(t.key==null||a&&a.key===t.key?"":(""+t.key).replace(gc,"$&/")+"/")+i)),e.push(t)),1;i=0;var o=l===""?".":l+":";if(yc(a))for(var c=0;c<a.length;c++)l=a[c],u=o+Hu(l,c),i+=bn(l,e,n,u,t);else if(c=$d(a),typeof c=="function")for(a=c.call(a),c=0;!(l=a.next()).done;)l=l.value,u=o+Hu(l,c++),i+=bn(l,e,n,u,t);else if(u==="object"){if(typeof a.then=="function")return bn(am(a),e,n,l,t);throw e=String(a),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return i}function mt(a,e,n){if(a==null)return a;var l=[],t=0;return bn(a,l,"","",function(u){return e.call(n,u,t++)}),l}function em(a){if(a._status===-1){var e=a._result;e=e(),e.then(function(n){(a._status===0||a._status===-1)&&(a._status=1,a._result=n)},function(n){(a._status===0||a._status===-1)&&(a._status=2,a._result=n)}),a._status===-1&&(a._status=0,a._result=e)}if(a._status===1)return a._result.default;throw a._result}var bc=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)};function nm(){}x.Children={map:mt,forEach:function(a,e,n){mt(a,function(){e.apply(this,arguments)},n)},count:function(a){var e=0;return mt(a,function(){e++}),e},toArray:function(a){return mt(a,function(e){return e})||[]},only:function(a){if(!bo(a))throw Error("React.Children.only expected to receive a single React element child.");return a}};x.Component=el;x.Fragment=Qd;x.Profiler=Zd;x.PureComponent=yo;x.StrictMode=Xd;x.Suspense=Fd;x.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=$;x.__COMPILER_RUNTIME={__proto__:null,c:function(a){return $.H.useMemoCache(a)}};x.cache=function(a){return function(){return a.apply(null,arguments)}};x.cloneElement=function(a,e,n){if(a==null)throw Error("The argument must be a React element, but you passed "+a+".");var l=ws({},a.props),t=a.key,u=void 0;if(e!=null)for(i in e.ref!==void 0&&(u=void 0),e.key!==void 0&&(t=""+e.key),e)!$s.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(l[i]=e[i]);var i=arguments.length-2;if(i===1)l.children=n;else if(1<i){for(var o=Array(i),c=0;c<i;c++)o[c]=arguments[c+2];l.children=o}return So(a.type,t,void 0,void 0,u,l)};x.createContext=function(a){return a={$$typeof:Jd,_currentValue:a,_currentValue2:a,_threadCount:0,Provider:null,Consumer:null},a.Provider=a,a.Consumer={$$typeof:Vd,_context:a},a};x.createElement=function(a,e,n){var l,t={},u=null;if(e!=null)for(l in e.key!==void 0&&(u=""+e.key),e)$s.call(e,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(t[l]=e[l]);var i=arguments.length-2;if(i===1)t.children=n;else if(1<i){for(var o=Array(i),c=0;c<i;c++)o[c]=arguments[c+2];t.children=o}if(a&&a.defaultProps)for(l in i=a.defaultProps,i)t[l]===void 0&&(t[l]=i[l]);return So(a,u,void 0,void 0,null,t)};x.createRef=function(){return{current:null}};x.forwardRef=function(a){return{$$typeof:wd,render:a}};x.isValidElement=bo;x.lazy=function(a){return{$$typeof:Vs,_payload:{_status:-1,_result:a},_init:em}};x.memo=function(a,e){return{$$typeof:Wd,type:a,compare:e===void 0?null:e}};x.startTransition=function(a){var e=$.T,n={};$.T=n;try{var l=a(),t=$.S;t!==null&&t(n,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(nm,bc)}catch(u){bc(u)}finally{$.T=e}};x.unstable_useCacheRefresh=function(){return $.H.useCacheRefresh()};x.use=function(a){return $.H.use(a)};x.useActionState=function(a,e,n){return $.H.useActionState(a,e,n)};x.useCallback=function(a,e){return $.H.useCallback(a,e)};x.useContext=function(a){return $.H.useContext(a)};x.useDebugValue=function(){};x.useDeferredValue=function(a,e){return $.H.useDeferredValue(a,e)};x.useEffect=function(a,e,n){var l=$.H;if(typeof n=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return l.useEffect(a,e)};x.useId=function(){return $.H.useId()};x.useImperativeHandle=function(a,e,n){return $.H.useImperativeHandle(a,e,n)};x.useInsertionEffect=function(a,e){return $.H.useInsertionEffect(a,e)};x.useLayoutEffect=function(a,e){return $.H.useLayoutEffect(a,e)};x.useMemo=function(a,e){return $.H.useMemo(a,e)};x.useOptimistic=function(a,e){return $.H.useOptimistic(a,e)};x.useReducer=function(a,e,n){return $.H.useReducer(a,e,n)};x.useRef=function(a){return $.H.useRef(a)};x.useState=function(a){return $.H.useState(a)};x.useSyncExternalStore=function(a,e,n){return $.H.useSyncExternalStore(a,e,n)};x.useTransition=function(){return $.H.useTransition()};x.version="19.1.0";Zs.exports=x;var Sa=Zs.exports,Ps={exports:{}},Ou={},Is={exports:{}},af={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(a){function e(T,R){var U=T.length;T.push(R);a:for(;0<U;){var F=U-1>>>1,S=T[F];if(0<t(S,R))T[F]=R,T[U]=S,U=F;else break a}}function n(T){return T.length===0?null:T[0]}function l(T){if(T.length===0)return null;var R=T[0],U=T.pop();if(U!==R){T[0]=U;a:for(var F=0,S=T.length,H=S>>>1;F<H;){var wa=2*(F+1)-1,Pa=T[wa],We=wa+1,dt=T[We];if(0>t(Pa,U))We<S&&0>t(dt,Pa)?(T[F]=dt,T[We]=U,F=We):(T[F]=Pa,T[wa]=U,F=wa);else if(We<S&&0>t(dt,U))T[F]=dt,T[We]=U,F=We;else break a}}return R}function t(T,R){var U=T.sortIndex-R.sortIndex;return U!==0?U:T.id-R.id}if(a.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;a.unstable_now=function(){return u.now()}}else{var i=Date,o=i.now();a.unstable_now=function(){return i.now()-o}}var c=[],r=[],p=1,y=null,d=3,h=!1,M=!1,j=!1,_=!1,f=typeof setTimeout=="function"?setTimeout:null,s=typeof clearTimeout=="function"?clearTimeout:null,m=typeof setImmediate<"u"?setImmediate:null;function g(T){for(var R=n(r);R!==null;){if(R.callback===null)l(r);else if(R.startTime<=T)l(r),R.sortIndex=R.expirationTime,e(c,R);else break;R=n(r)}}function O(T){if(j=!1,g(T),!M)if(n(c)!==null)M=!0,D||(D=!0,Da());else{var R=n(r);R!==null&&yn(O,R.startTime-T)}}var D=!1,A=-1,E=5,w=-1;function N(){return _?!0:!(a.unstable_now()-w<E)}function ma(){if(_=!1,D){var T=a.unstable_now();w=T;var R=!0;try{a:{M=!1,j&&(j=!1,s(A),A=-1),h=!0;var U=d;try{e:{for(g(T),y=n(c);y!==null&&!(y.expirationTime>T&&N());){var F=y.callback;if(typeof F=="function"){y.callback=null,d=y.priorityLevel;var S=F(y.expirationTime<=T);if(T=a.unstable_now(),typeof S=="function"){y.callback=S,g(T),R=!0;break e}y===n(c)&&l(c),g(T)}else l(c);y=n(c)}if(y!==null)R=!0;else{var H=n(r);H!==null&&yn(O,H.startTime-T),R=!1}}break a}finally{y=null,d=U,h=!1}R=void 0}}finally{R?Da():D=!1}}}var Da;if(typeof m=="function")Da=function(){m(ma)};else if(typeof MessageChannel<"u"){var rt=new MessageChannel,Fe=rt.port2;rt.port1.onmessage=ma,Da=function(){Fe.postMessage(null)}}else Da=function(){f(ma,0)};function yn(T,R){A=f(function(){T(a.unstable_now())},R)}a.unstable_IdlePriority=5,a.unstable_ImmediatePriority=1,a.unstable_LowPriority=4,a.unstable_NormalPriority=3,a.unstable_Profiling=null,a.unstable_UserBlockingPriority=2,a.unstable_cancelCallback=function(T){T.callback=null},a.unstable_forceFrameRate=function(T){0>T||125<T?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<T?Math.floor(1e3/T):5},a.unstable_getCurrentPriorityLevel=function(){return d},a.unstable_next=function(T){switch(d){case 1:case 2:case 3:var R=3;break;default:R=d}var U=d;d=R;try{return T()}finally{d=U}},a.unstable_requestPaint=function(){_=!0},a.unstable_runWithPriority=function(T,R){switch(T){case 1:case 2:case 3:case 4:case 5:break;default:T=3}var U=d;d=T;try{return R()}finally{d=U}},a.unstable_scheduleCallback=function(T,R,U){var F=a.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?F+U:F):U=F,T){case 1:var S=-1;break;case 2:S=250;break;case 5:S=1073741823;break;case 4:S=1e4;break;default:S=5e3}return S=U+S,T={id:p++,callback:R,priorityLevel:T,startTime:U,expirationTime:S,sortIndex:-1},U>F?(T.sortIndex=U,e(r,T),n(c)===null&&T===n(r)&&(j?(s(A),A=-1):j=!0,yn(O,U-F))):(T.sortIndex=S,e(c,T),M||h||(M=!0,D||(D=!0,Da()))),T},a.unstable_shouldYield=N,a.unstable_wrapCallback=function(T){var R=d;return function(){var U=d;d=R;try{return T.apply(this,arguments)}finally{d=U}}}})(af);Is.exports=af;var lm=Is.exports,ef={exports:{}},Ta={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tm=Sa;function nf(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Ae(){}var Oa={d:{f:Ae,r:function(){throw Error(nf(522))},D:Ae,C:Ae,L:Ae,m:Ae,X:Ae,S:Ae,M:Ae},p:0,findDOMNode:null},um=Symbol.for("react.portal");function im(a,e,n){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:um,key:l==null?null:""+l,children:a,containerInfo:e,implementation:n}}var bl=tm.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Tu(a,e){if(a==="font")return"";if(typeof e=="string")return e==="use-credentials"?e:""}Ta.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Oa;Ta.createPortal=function(a,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)throw Error(nf(299));return im(a,e,null,n)};Ta.flushSync=function(a){var e=bl.T,n=Oa.p;try{if(bl.T=null,Oa.p=2,a)return a()}finally{bl.T=e,Oa.p=n,Oa.d.f()}};Ta.preconnect=function(a,e){typeof a=="string"&&(e?(e=e.crossOrigin,e=typeof e=="string"?e==="use-credentials"?e:"":void 0):e=null,Oa.d.C(a,e))};Ta.prefetchDNS=function(a){typeof a=="string"&&Oa.d.D(a)};Ta.preinit=function(a,e){if(typeof a=="string"&&e&&typeof e.as=="string"){var n=e.as,l=Tu(n,e.crossOrigin),t=typeof e.integrity=="string"?e.integrity:void 0,u=typeof e.fetchPriority=="string"?e.fetchPriority:void 0;n==="style"?Oa.d.S(a,typeof e.precedence=="string"?e.precedence:void 0,{crossOrigin:l,integrity:t,fetchPriority:u}):n==="script"&&Oa.d.X(a,{crossOrigin:l,integrity:t,fetchPriority:u,nonce:typeof e.nonce=="string"?e.nonce:void 0})}};Ta.preinitModule=function(a,e){if(typeof a=="string")if(typeof e=="object"&&e!==null){if(e.as==null||e.as==="script"){var n=Tu(e.as,e.crossOrigin);Oa.d.M(a,{crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0})}}else e==null&&Oa.d.M(a)};Ta.preload=function(a,e){if(typeof a=="string"&&typeof e=="object"&&e!==null&&typeof e.as=="string"){var n=e.as,l=Tu(n,e.crossOrigin);Oa.d.L(a,n,{crossOrigin:l,integrity:typeof e.integrity=="string"?e.integrity:void 0,nonce:typeof e.nonce=="string"?e.nonce:void 0,type:typeof e.type=="string"?e.type:void 0,fetchPriority:typeof e.fetchPriority=="string"?e.fetchPriority:void 0,referrerPolicy:typeof e.referrerPolicy=="string"?e.referrerPolicy:void 0,imageSrcSet:typeof e.imageSrcSet=="string"?e.imageSrcSet:void 0,imageSizes:typeof e.imageSizes=="string"?e.imageSizes:void 0,media:typeof e.media=="string"?e.media:void 0})}};Ta.preloadModule=function(a,e){if(typeof a=="string")if(e){var n=Tu(e.as,e.crossOrigin);Oa.d.m(a,{as:typeof e.as=="string"&&e.as!=="script"?e.as:void 0,crossOrigin:n,integrity:typeof e.integrity=="string"?e.integrity:void 0})}else Oa.d.m(a)};Ta.requestFormReset=function(a){Oa.d.r(a)};Ta.unstable_batchedUpdates=function(a,e){return a(e)};Ta.useFormState=function(a,e,n){return bl.H.useFormState(a,e,n)};Ta.useFormStatus=function(){return bl.H.useHostTransitionStatus()};Ta.version="19.1.0";function lf(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lf)}catch(a){console.error(a)}}lf(),ef.exports=Ta;var om=ef.exports;/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ca=lm,tf=Sa,cm=om;function b(a){var e="https://react.dev/errors/"+a;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+a+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function uf(a){return!(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)}function Fl(a){var e=a,n=a;if(a.alternate)for(;e.return;)e=e.return;else{a=e;do e=a,e.flags&4098&&(n=e.return),a=e.return;while(a)}return e.tag===3?n:null}function of(a){if(a.tag===13){var e=a.memoizedState;if(e===null&&(a=a.alternate,a!==null&&(e=a.memoizedState)),e!==null)return e.dehydrated}return null}function Oc(a){if(Fl(a)!==a)throw Error(b(188))}function sm(a){var e=a.alternate;if(!e){if(e=Fl(a),e===null)throw Error(b(188));return e!==a?null:a}for(var n=a,l=e;;){var t=n.return;if(t===null)break;var u=t.alternate;if(u===null){if(l=t.return,l!==null){n=l;continue}break}if(t.child===u.child){for(u=t.child;u;){if(u===n)return Oc(t),a;if(u===l)return Oc(t),e;u=u.sibling}throw Error(b(188))}if(n.return!==l.return)n=t,l=u;else{for(var i=!1,o=t.child;o;){if(o===n){i=!0,n=t,l=u;break}if(o===l){i=!0,l=t,n=u;break}o=o.sibling}if(!i){for(o=u.child;o;){if(o===n){i=!0,n=u,l=t;break}if(o===l){i=!0,l=u,n=t;break}o=o.sibling}if(!i)throw Error(b(189))}}if(n.alternate!==l)throw Error(b(190))}if(n.tag!==3)throw Error(b(188));return n.stateNode.current===n?a:e}function cf(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a;for(a=a.child;a!==null;){if(e=cf(a),e!==null)return e;a=a.sibling}return null}var J=Object.assign,fm=Symbol.for("react.element"),ht=Symbol.for("react.transitional.element"),pl=Symbol.for("react.portal"),En=Symbol.for("react.fragment"),sf=Symbol.for("react.strict_mode"),Si=Symbol.for("react.profiler"),rm=Symbol.for("react.provider"),ff=Symbol.for("react.consumer"),re=Symbol.for("react.context"),Oo=Symbol.for("react.forward_ref"),bi=Symbol.for("react.suspense"),Oi=Symbol.for("react.suspense_list"),To=Symbol.for("react.memo"),je=Symbol.for("react.lazy"),Ti=Symbol.for("react.activity"),dm=Symbol.for("react.memo_cache_sentinel"),Tc=Symbol.iterator;function cl(a){return a===null||typeof a!="object"?null:(a=Tc&&a[Tc]||a["@@iterator"],typeof a=="function"?a:null)}var mm=Symbol.for("react.client.reference");function Ai(a){if(a==null)return null;if(typeof a=="function")return a.$$typeof===mm?null:a.displayName||a.name||null;if(typeof a=="string")return a;switch(a){case En:return"Fragment";case Si:return"Profiler";case sf:return"StrictMode";case bi:return"Suspense";case Oi:return"SuspenseList";case Ti:return"Activity"}if(typeof a=="object")switch(a.$$typeof){case pl:return"Portal";case re:return(a.displayName||"Context")+".Provider";case ff:return(a._context.displayName||"Context")+".Consumer";case Oo:var e=a.render;return a=a.displayName,a||(a=e.displayName||e.name||"",a=a!==""?"ForwardRef("+a+")":"ForwardRef"),a;case To:return e=a.displayName||null,e!==null?e:Ai(a.type)||"Memo";case je:e=a._payload,a=a._init;try{return Ai(a(e))}catch{}}return null}var yl=Array.isArray,z=tf.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=cm.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,en={pending:!1,data:null,method:null,action:null},Ei=[],Mn=-1;function ue(a){return{current:a}}function da(a){0>Mn||(a.current=Ei[Mn],Ei[Mn]=null,Mn--)}function P(a,e){Mn++,Ei[Mn]=a.current,a.current=e}var ne=ue(null),Gl=ue(null),qe=ue(null),Xt=ue(null);function Zt(a,e){switch(P(qe,e),P(Gl,a),P(ne,null),e.nodeType){case 9:case 11:a=(a=e.documentElement)&&(a=a.namespaceURI)?zs(a):0;break;default:if(a=e.tagName,e=e.namespaceURI)e=zs(e),a=zd(e,a);else switch(a){case"svg":a=1;break;case"math":a=2;break;default:a=0}}da(ne),P(ne,a)}function Xn(){da(ne),da(Gl),da(qe)}function Mi(a){a.memoizedState!==null&&P(Xt,a);var e=ne.current,n=zd(e,a.type);e!==n&&(P(Gl,a),P(ne,n))}function Vt(a){Gl.current===a&&(da(ne),da(Gl)),Xt.current===a&&(da(Xt),Zl._currentValue=en)}var ji=Object.prototype.hasOwnProperty,Ao=ca.unstable_scheduleCallback,Yu=ca.unstable_cancelCallback,hm=ca.unstable_shouldYield,vm=ca.unstable_requestPaint,le=ca.unstable_now,pm=ca.unstable_getCurrentPriorityLevel,rf=ca.unstable_ImmediatePriority,df=ca.unstable_UserBlockingPriority,Jt=ca.unstable_NormalPriority,ym=ca.unstable_LowPriority,mf=ca.unstable_IdlePriority,gm=ca.log,Sm=ca.unstable_setDisableYieldValue,Wl=null,_a=null;function xe(a){if(typeof gm=="function"&&Sm(a),_a&&typeof _a.setStrictMode=="function")try{_a.setStrictMode(Wl,a)}catch{}}var Ga=Math.clz32?Math.clz32:Tm,bm=Math.log,Om=Math.LN2;function Tm(a){return a>>>=0,a===0?32:31-(bm(a)/Om|0)|0}var vt=256,pt=4194304;function Pe(a){var e=a&42;if(e!==0)return e;switch(a&-a){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return a&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return a}}function Au(a,e,n){var l=a.pendingLanes;if(l===0)return 0;var t=0,u=a.suspendedLanes,i=a.pingedLanes;a=a.warmLanes;var o=l&134217727;return o!==0?(l=o&~u,l!==0?t=Pe(l):(i&=o,i!==0?t=Pe(i):n||(n=o&~a,n!==0&&(t=Pe(n))))):(o=l&~u,o!==0?t=Pe(o):i!==0?t=Pe(i):n||(n=l&~a,n!==0&&(t=Pe(n)))),t===0?0:e!==0&&e!==t&&!(e&u)&&(u=t&-t,n=e&-e,u>=n||u===32&&(n&4194048)!==0)?e:t}function $l(a,e){return(a.pendingLanes&~(a.suspendedLanes&~a.pingedLanes)&e)===0}function Am(a,e){switch(a){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function hf(){var a=vt;return vt<<=1,!(vt&4194048)&&(vt=256),a}function vf(){var a=pt;return pt<<=1,!(pt&62914560)&&(pt=4194304),a}function ku(a){for(var e=[],n=0;31>n;n++)e.push(a);return e}function Pl(a,e){a.pendingLanes|=e,e!==268435456&&(a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0)}function Em(a,e,n,l,t,u){var i=a.pendingLanes;a.pendingLanes=n,a.suspendedLanes=0,a.pingedLanes=0,a.warmLanes=0,a.expiredLanes&=n,a.entangledLanes&=n,a.errorRecoveryDisabledLanes&=n,a.shellSuspendCounter=0;var o=a.entanglements,c=a.expirationTimes,r=a.hiddenUpdates;for(n=i&~n;0<n;){var p=31-Ga(n),y=1<<p;o[p]=0,c[p]=-1;var d=r[p];if(d!==null)for(r[p]=null,p=0;p<d.length;p++){var h=d[p];h!==null&&(h.lane&=-536870913)}n&=~y}l!==0&&pf(a,l,0),u!==0&&t===0&&a.tag!==0&&(a.suspendedLanes|=u&~(i&~e))}function pf(a,e,n){a.pendingLanes|=e,a.suspendedLanes&=~e;var l=31-Ga(e);a.entangledLanes|=e,a.entanglements[l]=a.entanglements[l]|1073741824|n&4194090}function yf(a,e){var n=a.entangledLanes|=e;for(a=a.entanglements;n;){var l=31-Ga(n),t=1<<l;t&e|a[l]&e&&(a[l]|=e),n&=~t}}function Eo(a){switch(a){case 2:a=1;break;case 8:a=4;break;case 32:a=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:a=128;break;case 268435456:a=134217728;break;default:a=0}return a}function Mo(a){return a&=-a,2<a?8<a?a&134217727?32:268435456:8:2}function gf(){var a=k.p;return a!==0?a:(a=window.event,a===void 0?32:Bd(a.type))}function Mm(a,e){var n=k.p;try{return k.p=a,e()}finally{k.p=n}}var Je=Math.random().toString(36).slice(2),ya="__reactFiber$"+Je,ja="__reactProps$"+Je,nl="__reactContainer$"+Je,zi="__reactEvents$"+Je,jm="__reactListeners$"+Je,zm="__reactHandles$"+Je,Ac="__reactResources$"+Je,Il="__reactMarker$"+Je;function jo(a){delete a[ya],delete a[ja],delete a[zi],delete a[jm],delete a[zm]}function jn(a){var e=a[ya];if(e)return e;for(var n=a.parentNode;n;){if(e=n[nl]||n[ya]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(a=Us(a);a!==null;){if(n=a[ya])return n;a=Us(a)}return e}a=n,n=a.parentNode}return null}function ll(a){if(a=a[ya]||a[nl]){var e=a.tag;if(e===5||e===6||e===13||e===26||e===27||e===3)return a}return null}function gl(a){var e=a.tag;if(e===5||e===26||e===27||e===6)return a.stateNode;throw Error(b(33))}function qn(a){var e=a[Ac];return e||(e=a[Ac]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function fa(a){a[Il]=!0}var Sf=new Set,bf={};function mn(a,e){Zn(a,e),Zn(a+"Capture",e)}function Zn(a,e){for(bf[a]=e,a=0;a<e.length;a++)Sf.add(e[a])}var Dm=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Ec={},Mc={};function Nm(a){return ji.call(Mc,a)?!0:ji.call(Ec,a)?!1:Dm.test(a)?Mc[a]=!0:(Ec[a]=!0,!1)}function Rt(a,e,n){if(Nm(e))if(n===null)a.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":a.removeAttribute(e);return;case"boolean":var l=e.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){a.removeAttribute(e);return}}a.setAttribute(e,""+n)}}function yt(a,e,n){if(n===null)a.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(e);return}a.setAttribute(e,""+n)}}function oe(a,e,n,l){if(l===null)a.removeAttribute(n);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":a.removeAttribute(n);return}a.setAttributeNS(e,n,""+l)}}var Ku,jc;function On(a){if(Ku===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Ku=e&&e[1]||"",jc=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ku+a+jc}var Lu=!1;function Qu(a,e){if(!a||Lu)return"";Lu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(e){var y=function(){throw Error()};if(Object.defineProperty(y.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(y,[])}catch(h){var d=h}Reflect.construct(a,[],y)}else{try{y.call()}catch(h){d=h}a.call(y.prototype)}}else{try{throw Error()}catch(h){d=h}(y=a())&&typeof y.catch=="function"&&y.catch(function(){})}}catch(h){if(h&&d&&typeof h.stack=="string")return[h.stack,d.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var t=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");t&&t.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=l.DetermineComponentFrameRoot(),i=u[0],o=u[1];if(i&&o){var c=i.split(`
`),r=o.split(`
`);for(t=l=0;l<c.length&&!c[l].includes("DetermineComponentFrameRoot");)l++;for(;t<r.length&&!r[t].includes("DetermineComponentFrameRoot");)t++;if(l===c.length||t===r.length)for(l=c.length-1,t=r.length-1;1<=l&&0<=t&&c[l]!==r[t];)t--;for(;1<=l&&0<=t;l--,t--)if(c[l]!==r[t]){if(l!==1||t!==1)do if(l--,t--,0>t||c[l]!==r[t]){var p=`
`+c[l].replace(" at new "," at ");return a.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",a.displayName)),p}while(1<=l&&0<=t);break}}}finally{Lu=!1,Error.prepareStackTrace=n}return(n=a?a.displayName||a.name:"")?On(n):""}function Um(a){switch(a.tag){case 26:case 27:case 5:return On(a.type);case 16:return On("Lazy");case 13:return On("Suspense");case 19:return On("SuspenseList");case 0:case 15:return Qu(a.type,!1);case 11:return Qu(a.type.render,!1);case 1:return Qu(a.type,!0);case 31:return On("Activity");default:return""}}function zc(a){try{var e="";do e+=Um(a),a=a.return;while(a);return e}catch(n){return`
Error generating stack: `+n.message+`
`+n.stack}}function ka(a){switch(typeof a){case"bigint":case"boolean":case"number":case"string":case"undefined":return a;case"object":return a;default:return""}}function Of(a){var e=a.type;return(a=a.nodeName)&&a.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Rm(a){var e=Of(a)?"checked":"value",n=Object.getOwnPropertyDescriptor(a.constructor.prototype,e),l=""+a[e];if(!a.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var t=n.get,u=n.set;return Object.defineProperty(a,e,{configurable:!0,get:function(){return t.call(this)},set:function(i){l=""+i,u.call(this,i)}}),Object.defineProperty(a,e,{enumerable:n.enumerable}),{getValue:function(){return l},setValue:function(i){l=""+i},stopTracking:function(){a._valueTracker=null,delete a[e]}}}}function wt(a){a._valueTracker||(a._valueTracker=Rm(a))}function Tf(a){if(!a)return!1;var e=a._valueTracker;if(!e)return!0;var n=e.getValue(),l="";return a&&(l=Of(a)?a.checked?"true":"false":a.value),a=l,a!==n?(e.setValue(a),!0):!1}function Ft(a){if(a=a||(typeof document<"u"?document:void 0),typeof a>"u")return null;try{return a.activeElement||a.body}catch{return a.body}}var xm=/[\n"\\]/g;function Qa(a){return a.replace(xm,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Di(a,e,n,l,t,u,i,o){a.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?a.type=i:a.removeAttribute("type"),e!=null?i==="number"?(e===0&&a.value===""||a.value!=e)&&(a.value=""+ka(e)):a.value!==""+ka(e)&&(a.value=""+ka(e)):i!=="submit"&&i!=="reset"||a.removeAttribute("value"),e!=null?Ni(a,i,ka(e)):n!=null?Ni(a,i,ka(n)):l!=null&&a.removeAttribute("value"),t==null&&u!=null&&(a.defaultChecked=!!u),t!=null&&(a.checked=t&&typeof t!="function"&&typeof t!="symbol"),o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"?a.name=""+ka(o):a.removeAttribute("name")}function Af(a,e,n,l,t,u,i,o){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(a.type=u),e!=null||n!=null){if(!(u!=="submit"&&u!=="reset"||e!=null))return;n=n!=null?""+ka(n):"",e=e!=null?""+ka(e):n,o||e===a.value||(a.value=e),a.defaultValue=e}l=l??t,l=typeof l!="function"&&typeof l!="symbol"&&!!l,a.checked=o?a.checked:!!l,a.defaultChecked=!!l,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(a.name=i)}function Ni(a,e,n){e==="number"&&Ft(a.ownerDocument)===a||a.defaultValue===""+n||(a.defaultValue=""+n)}function Bn(a,e,n,l){if(a=a.options,e){e={};for(var t=0;t<n.length;t++)e["$"+n[t]]=!0;for(n=0;n<a.length;n++)t=e.hasOwnProperty("$"+a[n].value),a[n].selected!==t&&(a[n].selected=t),t&&l&&(a[n].defaultSelected=!0)}else{for(n=""+ka(n),e=null,t=0;t<a.length;t++){if(a[t].value===n){a[t].selected=!0,l&&(a[t].defaultSelected=!0);return}e!==null||a[t].disabled||(e=a[t])}e!==null&&(e.selected=!0)}}function Ef(a,e,n){if(e!=null&&(e=""+ka(e),e!==a.value&&(a.value=e),n==null)){a.defaultValue!==e&&(a.defaultValue=e);return}a.defaultValue=n!=null?""+ka(n):""}function Mf(a,e,n,l){if(e==null){if(l!=null){if(n!=null)throw Error(b(92));if(yl(l)){if(1<l.length)throw Error(b(93));l=l[0]}n=l}n==null&&(n=""),e=n}n=ka(e),a.defaultValue=n,l=a.textContent,l===n&&l!==""&&l!==null&&(a.value=l)}function Vn(a,e){if(e){var n=a.firstChild;if(n&&n===a.lastChild&&n.nodeType===3){n.nodeValue=e;return}}a.textContent=e}var Cm=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Dc(a,e,n){var l=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?l?a.setProperty(e,""):e==="float"?a.cssFloat="":a[e]="":l?a.setProperty(e,n):typeof n!="number"||n===0||Cm.has(e)?e==="float"?a.cssFloat=n:a[e]=(""+n).trim():a[e]=n+"px"}function jf(a,e,n){if(e!=null&&typeof e!="object")throw Error(b(62));if(a=a.style,n!=null){for(var l in n)!n.hasOwnProperty(l)||e!=null&&e.hasOwnProperty(l)||(l.indexOf("--")===0?a.setProperty(l,""):l==="float"?a.cssFloat="":a[l]="");for(var t in e)l=e[t],e.hasOwnProperty(t)&&n[t]!==l&&Dc(a,t,l)}else for(var u in e)e.hasOwnProperty(u)&&Dc(a,u,e[u])}function zo(a){if(a.indexOf("-")===-1)return!1;switch(a){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var _m=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Gm=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function xt(a){return Gm.test(""+a)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":a}var Ui=null;function Do(a){return a=a.target||a.srcElement||window,a.correspondingUseElement&&(a=a.correspondingUseElement),a.nodeType===3?a.parentNode:a}var zn=null,Hn=null;function Nc(a){var e=ll(a);if(e&&(a=e.stateNode)){var n=a[ja]||null;a:switch(a=e.stateNode,e.type){case"input":if(Di(a,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=a;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+Qa(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var l=n[e];if(l!==a&&l.form===a.form){var t=l[ja]||null;if(!t)throw Error(b(90));Di(l,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name)}}for(e=0;e<n.length;e++)l=n[e],l.form===a.form&&Tf(l)}break a;case"textarea":Ef(a,n.value,n.defaultValue);break a;case"select":e=n.value,e!=null&&Bn(a,!!n.multiple,e,!1)}}}var Xu=!1;function zf(a,e,n){if(Xu)return a(e,n);Xu=!0;try{var l=a(e);return l}finally{if(Xu=!1,(zn!==null||Hn!==null)&&(Cu(),zn&&(e=zn,a=Hn,Hn=zn=null,Nc(e),a)))for(e=0;e<a.length;e++)Nc(a[e])}}function ql(a,e){var n=a.stateNode;if(n===null)return null;var l=n[ja]||null;if(l===null)return null;n=l[e];a:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(a=a.type,l=!(a==="button"||a==="input"||a==="select"||a==="textarea")),a=!l;break a;default:a=!1}if(a)return null;if(n&&typeof n!="function")throw Error(b(231,e,typeof n));return n}var ge=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ri=!1;if(ge)try{var sl={};Object.defineProperty(sl,"passive",{get:function(){Ri=!0}}),window.addEventListener("test",sl,sl),window.removeEventListener("test",sl,sl)}catch{Ri=!1}var Ce=null,No=null,Ct=null;function Df(){if(Ct)return Ct;var a,e=No,n=e.length,l,t="value"in Ce?Ce.value:Ce.textContent,u=t.length;for(a=0;a<n&&e[a]===t[a];a++);var i=n-a;for(l=1;l<=i&&e[n-l]===t[u-l];l++);return Ct=t.slice(a,1<l?1-l:void 0)}function _t(a){var e=a.keyCode;return"charCode"in a?(a=a.charCode,a===0&&e===13&&(a=13)):a=e,a===10&&(a=13),32<=a||a===13?a:0}function gt(){return!0}function Uc(){return!1}function za(a){function e(n,l,t,u,i){this._reactName=n,this._targetInst=t,this.type=l,this.nativeEvent=u,this.target=i,this.currentTarget=null;for(var o in a)a.hasOwnProperty(o)&&(n=a[o],this[o]=n?n(u):u[o]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?gt:Uc,this.isPropagationStopped=Uc,this}return J(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=gt)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=gt)},persist:function(){},isPersistent:gt}),e}var hn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(a){return a.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Eu=za(hn),at=J({},hn,{view:0,detail:0}),qm=za(at),Zu,Vu,fl,Mu=J({},at,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Uo,button:0,buttons:0,relatedTarget:function(a){return a.relatedTarget===void 0?a.fromElement===a.srcElement?a.toElement:a.fromElement:a.relatedTarget},movementX:function(a){return"movementX"in a?a.movementX:(a!==fl&&(fl&&a.type==="mousemove"?(Zu=a.screenX-fl.screenX,Vu=a.screenY-fl.screenY):Vu=Zu=0,fl=a),Zu)},movementY:function(a){return"movementY"in a?a.movementY:Vu}}),Rc=za(Mu),Bm=J({},Mu,{dataTransfer:0}),Hm=za(Bm),Ym=J({},at,{relatedTarget:0}),Ju=za(Ym),km=J({},hn,{animationName:0,elapsedTime:0,pseudoElement:0}),Km=za(km),Lm=J({},hn,{clipboardData:function(a){return"clipboardData"in a?a.clipboardData:window.clipboardData}}),Qm=za(Lm),Xm=J({},hn,{data:0}),xc=za(Xm),Zm={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Vm={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Jm={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function wm(a){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(a):(a=Jm[a])?!!e[a]:!1}function Uo(){return wm}var Fm=J({},at,{key:function(a){if(a.key){var e=Zm[a.key]||a.key;if(e!=="Unidentified")return e}return a.type==="keypress"?(a=_t(a),a===13?"Enter":String.fromCharCode(a)):a.type==="keydown"||a.type==="keyup"?Vm[a.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Uo,charCode:function(a){return a.type==="keypress"?_t(a):0},keyCode:function(a){return a.type==="keydown"||a.type==="keyup"?a.keyCode:0},which:function(a){return a.type==="keypress"?_t(a):a.type==="keydown"||a.type==="keyup"?a.keyCode:0}}),Wm=za(Fm),$m=J({},Mu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Cc=za($m),Pm=J({},at,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Uo}),Im=za(Pm),ah=J({},hn,{propertyName:0,elapsedTime:0,pseudoElement:0}),eh=za(ah),nh=J({},Mu,{deltaX:function(a){return"deltaX"in a?a.deltaX:"wheelDeltaX"in a?-a.wheelDeltaX:0},deltaY:function(a){return"deltaY"in a?a.deltaY:"wheelDeltaY"in a?-a.wheelDeltaY:"wheelDelta"in a?-a.wheelDelta:0},deltaZ:0,deltaMode:0}),lh=za(nh),th=J({},hn,{newState:0,oldState:0}),uh=za(th),ih=[9,13,27,32],Ro=ge&&"CompositionEvent"in window,Ol=null;ge&&"documentMode"in document&&(Ol=document.documentMode);var oh=ge&&"TextEvent"in window&&!Ol,Nf=ge&&(!Ro||Ol&&8<Ol&&11>=Ol),_c=" ",Gc=!1;function Uf(a,e){switch(a){case"keyup":return ih.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rf(a){return a=a.detail,typeof a=="object"&&"data"in a?a.data:null}var Dn=!1;function ch(a,e){switch(a){case"compositionend":return Rf(e);case"keypress":return e.which!==32?null:(Gc=!0,_c);case"textInput":return a=e.data,a===_c&&Gc?null:a;default:return null}}function sh(a,e){if(Dn)return a==="compositionend"||!Ro&&Uf(a,e)?(a=Df(),Ct=No=Ce=null,Dn=!1,a):null;switch(a){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Nf&&e.locale!=="ko"?null:e.data;default:return null}}var fh={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function qc(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e==="input"?!!fh[a.type]:e==="textarea"}function xf(a,e,n,l){zn?Hn?Hn.push(l):Hn=[l]:zn=l,e=mu(e,"onChange"),0<e.length&&(n=new Eu("onChange","change",null,n,l),a.push({event:n,listeners:e}))}var Tl=null,Bl=null;function rh(a){Ed(a,0)}function ju(a){var e=gl(a);if(Tf(e))return a}function Bc(a,e){if(a==="change")return e}var Cf=!1;if(ge){var wu;if(ge){var Fu="oninput"in document;if(!Fu){var Hc=document.createElement("div");Hc.setAttribute("oninput","return;"),Fu=typeof Hc.oninput=="function"}wu=Fu}else wu=!1;Cf=wu&&(!document.documentMode||9<document.documentMode)}function Yc(){Tl&&(Tl.detachEvent("onpropertychange",_f),Bl=Tl=null)}function _f(a){if(a.propertyName==="value"&&ju(Bl)){var e=[];xf(e,Bl,a,Do(a)),zf(rh,e)}}function dh(a,e,n){a==="focusin"?(Yc(),Tl=e,Bl=n,Tl.attachEvent("onpropertychange",_f)):a==="focusout"&&Yc()}function mh(a){if(a==="selectionchange"||a==="keyup"||a==="keydown")return ju(Bl)}function hh(a,e){if(a==="click")return ju(e)}function vh(a,e){if(a==="input"||a==="change")return ju(e)}function ph(a,e){return a===e&&(a!==0||1/a===1/e)||a!==a&&e!==e}var Ha=typeof Object.is=="function"?Object.is:ph;function Hl(a,e){if(Ha(a,e))return!0;if(typeof a!="object"||a===null||typeof e!="object"||e===null)return!1;var n=Object.keys(a),l=Object.keys(e);if(n.length!==l.length)return!1;for(l=0;l<n.length;l++){var t=n[l];if(!ji.call(e,t)||!Ha(a[t],e[t]))return!1}return!0}function kc(a){for(;a&&a.firstChild;)a=a.firstChild;return a}function Kc(a,e){var n=kc(a);a=0;for(var l;n;){if(n.nodeType===3){if(l=a+n.textContent.length,a<=e&&l>=e)return{node:n,offset:e-a};a=l}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=kc(n)}}function Gf(a,e){return a&&e?a===e?!0:a&&a.nodeType===3?!1:e&&e.nodeType===3?Gf(a,e.parentNode):"contains"in a?a.contains(e):a.compareDocumentPosition?!!(a.compareDocumentPosition(e)&16):!1:!1}function qf(a){a=a!=null&&a.ownerDocument!=null&&a.ownerDocument.defaultView!=null?a.ownerDocument.defaultView:window;for(var e=Ft(a.document);e instanceof a.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)a=e.contentWindow;else break;e=Ft(a.document)}return e}function xo(a){var e=a&&a.nodeName&&a.nodeName.toLowerCase();return e&&(e==="input"&&(a.type==="text"||a.type==="search"||a.type==="tel"||a.type==="url"||a.type==="password")||e==="textarea"||a.contentEditable==="true")}var yh=ge&&"documentMode"in document&&11>=document.documentMode,Nn=null,xi=null,Al=null,Ci=!1;function Lc(a,e,n){var l=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ci||Nn==null||Nn!==Ft(l)||(l=Nn,"selectionStart"in l&&xo(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Al&&Hl(Al,l)||(Al=l,l=mu(xi,"onSelect"),0<l.length&&(e=new Eu("onSelect","select",null,e,n),a.push({event:e,listeners:l}),e.target=Nn)))}function $e(a,e){var n={};return n[a.toLowerCase()]=e.toLowerCase(),n["Webkit"+a]="webkit"+e,n["Moz"+a]="moz"+e,n}var Un={animationend:$e("Animation","AnimationEnd"),animationiteration:$e("Animation","AnimationIteration"),animationstart:$e("Animation","AnimationStart"),transitionrun:$e("Transition","TransitionRun"),transitionstart:$e("Transition","TransitionStart"),transitioncancel:$e("Transition","TransitionCancel"),transitionend:$e("Transition","TransitionEnd")},Wu={},Bf={};ge&&(Bf=document.createElement("div").style,"AnimationEvent"in window||(delete Un.animationend.animation,delete Un.animationiteration.animation,delete Un.animationstart.animation),"TransitionEvent"in window||delete Un.transitionend.transition);function vn(a){if(Wu[a])return Wu[a];if(!Un[a])return a;var e=Un[a],n;for(n in e)if(e.hasOwnProperty(n)&&n in Bf)return Wu[a]=e[n];return a}var Hf=vn("animationend"),Yf=vn("animationiteration"),kf=vn("animationstart"),gh=vn("transitionrun"),Sh=vn("transitionstart"),bh=vn("transitioncancel"),Kf=vn("transitionend"),Lf=new Map,_i="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");_i.push("scrollEnd");function $a(a,e){Lf.set(a,e),mn(e,[a])}var Qc=new WeakMap;function Xa(a,e){if(typeof a=="object"&&a!==null){var n=Qc.get(a);return n!==void 0?n:(e={value:a,source:e,stack:zc(e)},Qc.set(a,e),e)}return{value:a,source:e,stack:zc(e)}}var Ya=[],Rn=0,Co=0;function zu(){for(var a=Rn,e=Co=Rn=0;e<a;){var n=Ya[e];Ya[e++]=null;var l=Ya[e];Ya[e++]=null;var t=Ya[e];Ya[e++]=null;var u=Ya[e];if(Ya[e++]=null,l!==null&&t!==null){var i=l.pending;i===null?t.next=t:(t.next=i.next,i.next=t),l.pending=t}u!==0&&Qf(n,t,u)}}function Du(a,e,n,l){Ya[Rn++]=a,Ya[Rn++]=e,Ya[Rn++]=n,Ya[Rn++]=l,Co|=l,a.lanes|=l,a=a.alternate,a!==null&&(a.lanes|=l)}function _o(a,e,n,l){return Du(a,e,n,l),Wt(a)}function tl(a,e){return Du(a,null,null,e),Wt(a)}function Qf(a,e,n){a.lanes|=n;var l=a.alternate;l!==null&&(l.lanes|=n);for(var t=!1,u=a.return;u!==null;)u.childLanes|=n,l=u.alternate,l!==null&&(l.childLanes|=n),u.tag===22&&(a=u.stateNode,a===null||a._visibility&1||(t=!0)),a=u,u=u.return;return a.tag===3?(u=a.stateNode,t&&e!==null&&(t=31-Ga(n),a=u.hiddenUpdates,l=a[t],l===null?a[t]=[e]:l.push(e),e.lane=n|536870912),u):null}function Wt(a){if(50<Cl)throw Cl=0,eo=null,Error(b(185));for(var e=a.return;e!==null;)a=e,e=a.return;return a.tag===3?a.stateNode:null}var xn={};function Oh(a,e,n,l){this.tag=a,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ca(a,e,n,l){return new Oh(a,e,n,l)}function Go(a){return a=a.prototype,!(!a||!a.isReactComponent)}function pe(a,e){var n=a.alternate;return n===null?(n=Ca(a.tag,e,a.key,a.mode),n.elementType=a.elementType,n.type=a.type,n.stateNode=a.stateNode,n.alternate=a,a.alternate=n):(n.pendingProps=e,n.type=a.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=a.flags&65011712,n.childLanes=a.childLanes,n.lanes=a.lanes,n.child=a.child,n.memoizedProps=a.memoizedProps,n.memoizedState=a.memoizedState,n.updateQueue=a.updateQueue,e=a.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=a.sibling,n.index=a.index,n.ref=a.ref,n.refCleanup=a.refCleanup,n}function Xf(a,e){a.flags&=65011714;var n=a.alternate;return n===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,a.type=n.type,e=n.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),a}function Gt(a,e,n,l,t,u){var i=0;if(l=a,typeof a=="function")Go(a)&&(i=1);else if(typeof a=="string")i=Av(a,n,ne.current)?26:a==="html"||a==="head"||a==="body"?27:5;else a:switch(a){case Ti:return a=Ca(31,n,e,t),a.elementType=Ti,a.lanes=u,a;case En:return nn(n.children,t,u,e);case sf:i=8,t|=24;break;case Si:return a=Ca(12,n,e,t|2),a.elementType=Si,a.lanes=u,a;case bi:return a=Ca(13,n,e,t),a.elementType=bi,a.lanes=u,a;case Oi:return a=Ca(19,n,e,t),a.elementType=Oi,a.lanes=u,a;default:if(typeof a=="object"&&a!==null)switch(a.$$typeof){case rm:case re:i=10;break a;case ff:i=9;break a;case Oo:i=11;break a;case To:i=14;break a;case je:i=16,l=null;break a}i=29,n=Error(b(130,a===null?"null":typeof a,"")),l=null}return e=Ca(i,n,e,t),e.elementType=a,e.type=l,e.lanes=u,e}function nn(a,e,n,l){return a=Ca(7,a,l,e),a.lanes=n,a}function $u(a,e,n){return a=Ca(6,a,null,e),a.lanes=n,a}function Pu(a,e,n){return e=Ca(4,a.children!==null?a.children:[],a.key,e),e.lanes=n,e.stateNode={containerInfo:a.containerInfo,pendingChildren:null,implementation:a.implementation},e}var Cn=[],_n=0,$t=null,Pt=0,Ka=[],La=0,ln=null,de=1,me="";function Ie(a,e){Cn[_n++]=Pt,Cn[_n++]=$t,$t=a,Pt=e}function Zf(a,e,n){Ka[La++]=de,Ka[La++]=me,Ka[La++]=ln,ln=a;var l=de;a=me;var t=32-Ga(l)-1;l&=~(1<<t),n+=1;var u=32-Ga(e)+t;if(30<u){var i=t-t%5;u=(l&(1<<i)-1).toString(32),l>>=i,t-=i,de=1<<32-Ga(e)+t|n<<t|l,me=u+a}else de=1<<u|n<<t|l,me=a}function qo(a){a.return!==null&&(Ie(a,1),Zf(a,1,0))}function Bo(a){for(;a===$t;)$t=Cn[--_n],Cn[_n]=null,Pt=Cn[--_n],Cn[_n]=null;for(;a===ln;)ln=Ka[--La],Ka[La]=null,me=Ka[--La],Ka[La]=null,de=Ka[--La],Ka[La]=null}var ba=null,aa=null,Y=!1,tn=null,ae=!1,Gi=Error(b(519));function sn(a){var e=Error(b(418,""));throw Yl(Xa(e,a)),Gi}function Xc(a){var e=a.stateNode,n=a.type,l=a.memoizedProps;switch(e[ya]=a,e[ja]=l,n){case"dialog":G("cancel",e),G("close",e);break;case"iframe":case"object":case"embed":G("load",e);break;case"video":case"audio":for(n=0;n<Ll.length;n++)G(Ll[n],e);break;case"source":G("error",e);break;case"img":case"image":case"link":G("error",e),G("load",e);break;case"details":G("toggle",e);break;case"input":G("invalid",e),Af(e,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0),wt(e);break;case"select":G("invalid",e);break;case"textarea":G("invalid",e),Mf(e,l.value,l.defaultValue,l.children),wt(e)}n=l.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||l.suppressHydrationWarning===!0||jd(e.textContent,n)?(l.popover!=null&&(G("beforetoggle",e),G("toggle",e)),l.onScroll!=null&&G("scroll",e),l.onScrollEnd!=null&&G("scrollend",e),l.onClick!=null&&(e.onclick=qu),e=!0):e=!1,e||sn(a)}function Zc(a){for(ba=a.return;ba;)switch(ba.tag){case 5:case 13:ae=!1;return;case 27:case 3:ae=!0;return;default:ba=ba.return}}function rl(a){if(a!==ba)return!1;if(!Y)return Zc(a),Y=!0,!1;var e=a.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=a.type,n=!(n!=="form"&&n!=="button")||oo(a.type,a.memoizedProps)),n=!n),n&&aa&&sn(a),Zc(a),e===13){if(a=a.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(b(317));a:{for(a=a.nextSibling,e=0;a;){if(a.nodeType===8)if(n=a.data,n==="/$"){if(e===0){aa=Wa(a.nextSibling);break a}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++;a=a.nextSibling}aa=null}}else e===27?(e=aa,we(a.type)?(a=fo,fo=null,aa=a):aa=e):aa=ba?Wa(a.stateNode.nextSibling):null;return!0}function et(){aa=ba=null,Y=!1}function Vc(){var a=tn;return a!==null&&(Ma===null?Ma=a:Ma.push.apply(Ma,a),tn=null),a}function Yl(a){tn===null?tn=[a]:tn.push(a)}var qi=ue(null),pn=null,he=null;function De(a,e,n){P(qi,e._currentValue),e._currentValue=n}function ye(a){a._currentValue=qi.current,da(qi)}function Bi(a,e,n){for(;a!==null;){var l=a.alternate;if((a.childLanes&e)!==e?(a.childLanes|=e,l!==null&&(l.childLanes|=e)):l!==null&&(l.childLanes&e)!==e&&(l.childLanes|=e),a===n)break;a=a.return}}function Hi(a,e,n,l){var t=a.child;for(t!==null&&(t.return=a);t!==null;){var u=t.dependencies;if(u!==null){var i=t.child;u=u.firstContext;a:for(;u!==null;){var o=u;u=t;for(var c=0;c<e.length;c++)if(o.context===e[c]){u.lanes|=n,o=u.alternate,o!==null&&(o.lanes|=n),Bi(u.return,n,a),l||(i=null);break a}u=o.next}}else if(t.tag===18){if(i=t.return,i===null)throw Error(b(341));i.lanes|=n,u=i.alternate,u!==null&&(u.lanes|=n),Bi(i,n,a),i=null}else i=t.child;if(i!==null)i.return=t;else for(i=t;i!==null;){if(i===a){i=null;break}if(t=i.sibling,t!==null){t.return=i.return,i=t;break}i=i.return}t=i}}function nt(a,e,n,l){a=null;for(var t=e,u=!1;t!==null;){if(!u){if(t.flags&524288)u=!0;else if(t.flags&262144)break}if(t.tag===10){var i=t.alternate;if(i===null)throw Error(b(387));if(i=i.memoizedProps,i!==null){var o=t.type;Ha(t.pendingProps.value,i.value)||(a!==null?a.push(o):a=[o])}}else if(t===Xt.current){if(i=t.alternate,i===null)throw Error(b(387));i.memoizedState.memoizedState!==t.memoizedState.memoizedState&&(a!==null?a.push(Zl):a=[Zl])}t=t.return}a!==null&&Hi(e,a,n,l),e.flags|=262144}function It(a){for(a=a.firstContext;a!==null;){if(!Ha(a.context._currentValue,a.memoizedValue))return!0;a=a.next}return!1}function fn(a){pn=a,he=null,a=a.dependencies,a!==null&&(a.firstContext=null)}function ga(a){return Vf(pn,a)}function St(a,e){return pn===null&&fn(a),Vf(a,e)}function Vf(a,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},he===null){if(a===null)throw Error(b(308));he=e,a.dependencies={lanes:0,firstContext:e},a.flags|=524288}else he=he.next=e;return n}var Th=typeof AbortController<"u"?AbortController:function(){var a=[],e=this.signal={aborted:!1,addEventListener:function(n,l){a.push(l)}};this.abort=function(){e.aborted=!0,a.forEach(function(n){return n()})}},Ah=ca.unstable_scheduleCallback,Eh=ca.unstable_NormalPriority,ia={$$typeof:re,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ho(){return{controller:new Th,data:new Map,refCount:0}}function lt(a){a.refCount--,a.refCount===0&&Ah(Eh,function(){a.controller.abort()})}var El=null,Yi=0,Jn=0,Yn=null;function Mh(a,e){if(El===null){var n=El=[];Yi=0,Jn=oc(),Yn={status:"pending",value:void 0,then:function(l){n.push(l)}}}return Yi++,e.then(Jc,Jc),e}function Jc(){if(--Yi===0&&El!==null){Yn!==null&&(Yn.status="fulfilled");var a=El;El=null,Jn=0,Yn=null;for(var e=0;e<a.length;e++)(0,a[e])()}}function jh(a,e){var n=[],l={status:"pending",value:null,reason:null,then:function(t){n.push(t)}};return a.then(function(){l.status="fulfilled",l.value=e;for(var t=0;t<n.length;t++)(0,n[t])(e)},function(t){for(l.status="rejected",l.reason=t,t=0;t<n.length;t++)(0,n[t])(void 0)}),l}var wc=z.S;z.S=function(a,e){typeof e=="object"&&e!==null&&typeof e.then=="function"&&Mh(a,e),wc!==null&&wc(a,e)};var un=ue(null);function Yo(){var a=un.current;return a!==null?a:V.pooledCache}function qt(a,e){e===null?P(un,un.current):P(un,e.pool)}function Jf(){var a=Yo();return a===null?null:{parent:ia._currentValue,pool:a}}var tt=Error(b(460)),wf=Error(b(474)),Nu=Error(b(542)),ki={then:function(){}};function Fc(a){return a=a.status,a==="fulfilled"||a==="rejected"}function bt(){}function Ff(a,e,n){switch(n=a[n],n===void 0?a.push(e):n!==e&&(e.then(bt,bt),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,$c(a),a;default:if(typeof e.status=="string")e.then(bt,bt);else{if(a=V,a!==null&&100<a.shellSuspendCounter)throw Error(b(482));a=e,a.status="pending",a.then(function(l){if(e.status==="pending"){var t=e;t.status="fulfilled",t.value=l}},function(l){if(e.status==="pending"){var t=e;t.status="rejected",t.reason=l}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw a=e.reason,$c(a),a}throw Ml=e,tt}}var Ml=null;function Wc(){if(Ml===null)throw Error(b(459));var a=Ml;return Ml=null,a}function $c(a){if(a===tt||a===Nu)throw Error(b(483))}var ze=!1;function ko(a){a.updateQueue={baseState:a.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ki(a,e){a=a.updateQueue,e.updateQueue===a&&(e.updateQueue={baseState:a.baseState,firstBaseUpdate:a.firstBaseUpdate,lastBaseUpdate:a.lastBaseUpdate,shared:a.shared,callbacks:null})}function Be(a){return{lane:a,tag:0,payload:null,callback:null,next:null}}function He(a,e,n){var l=a.updateQueue;if(l===null)return null;if(l=l.shared,L&2){var t=l.pending;return t===null?e.next=e:(e.next=t.next,t.next=e),l.pending=e,e=Wt(a),Qf(a,null,n),e}return Du(a,l,e,n),Wt(a)}function jl(a,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var l=e.lanes;l&=a.pendingLanes,n|=l,e.lanes=n,yf(a,n)}}function Iu(a,e){var n=a.updateQueue,l=a.alternate;if(l!==null&&(l=l.updateQueue,n===l)){var t=null,u=null;if(n=n.firstBaseUpdate,n!==null){do{var i={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};u===null?t=u=i:u=u.next=i,n=n.next}while(n!==null);u===null?t=u=e:u=u.next=e}else t=u=e;n={baseState:l.baseState,firstBaseUpdate:t,lastBaseUpdate:u,shared:l.shared,callbacks:l.callbacks},a.updateQueue=n;return}a=n.lastBaseUpdate,a===null?n.firstBaseUpdate=e:a.next=e,n.lastBaseUpdate=e}var Li=!1;function zl(){if(Li){var a=Yn;if(a!==null)throw a}}function Dl(a,e,n,l){Li=!1;var t=a.updateQueue;ze=!1;var u=t.firstBaseUpdate,i=t.lastBaseUpdate,o=t.shared.pending;if(o!==null){t.shared.pending=null;var c=o,r=c.next;c.next=null,i===null?u=r:i.next=r,i=c;var p=a.alternate;p!==null&&(p=p.updateQueue,o=p.lastBaseUpdate,o!==i&&(o===null?p.firstBaseUpdate=r:o.next=r,p.lastBaseUpdate=c))}if(u!==null){var y=t.baseState;i=0,p=r=c=null,o=u;do{var d=o.lane&-536870913,h=d!==o.lane;if(h?(B&d)===d:(l&d)===d){d!==0&&d===Jn&&(Li=!0),p!==null&&(p=p.next={lane:0,tag:o.tag,payload:o.payload,callback:null,next:null});a:{var M=a,j=o;d=e;var _=n;switch(j.tag){case 1:if(M=j.payload,typeof M=="function"){y=M.call(_,y,d);break a}y=M;break a;case 3:M.flags=M.flags&-65537|128;case 0:if(M=j.payload,d=typeof M=="function"?M.call(_,y,d):M,d==null)break a;y=J({},y,d);break a;case 2:ze=!0}}d=o.callback,d!==null&&(a.flags|=64,h&&(a.flags|=8192),h=t.callbacks,h===null?t.callbacks=[d]:h.push(d))}else h={lane:d,tag:o.tag,payload:o.payload,callback:o.callback,next:null},p===null?(r=p=h,c=y):p=p.next=h,i|=d;if(o=o.next,o===null){if(o=t.shared.pending,o===null)break;h=o,o=h.next,h.next=null,t.lastBaseUpdate=h,t.shared.pending=null}}while(!0);p===null&&(c=y),t.baseState=c,t.firstBaseUpdate=r,t.lastBaseUpdate=p,u===null&&(t.shared.lanes=0),Ve|=i,a.lanes=i,a.memoizedState=y}}function Wf(a,e){if(typeof a!="function")throw Error(b(191,a));a.call(e)}function $f(a,e){var n=a.callbacks;if(n!==null)for(a.callbacks=null,a=0;a<n.length;a++)Wf(n[a],e)}var wn=ue(null),au=ue(0);function Pc(a,e){a=Oe,P(au,a),P(wn,e),Oe=a|e.baseLanes}function Qi(){P(au,Oe),P(wn,wn.current)}function Ko(){Oe=au.current,da(wn),da(au)}var Xe=0,C=null,X=null,ta=null,eu=!1,kn=!1,rn=!1,nu=0,kl=0,Kn=null,zh=0;function na(){throw Error(b(321))}function Lo(a,e){if(e===null)return!1;for(var n=0;n<e.length&&n<a.length;n++)if(!Ha(a[n],e[n]))return!1;return!0}function Qo(a,e,n,l,t,u){return Xe=u,C=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,z.H=a===null||a.memoizedState===null?Dr:Nr,rn=!1,u=n(l,t),rn=!1,kn&&(u=If(e,n,l,t)),Pf(a),u}function Pf(a){z.H=lu;var e=X!==null&&X.next!==null;if(Xe=0,ta=X=C=null,eu=!1,kl=0,Kn=null,e)throw Error(b(300));a===null||ra||(a=a.dependencies,a!==null&&It(a)&&(ra=!0))}function If(a,e,n,l){C=a;var t=0;do{if(kn&&(Kn=null),kl=0,kn=!1,25<=t)throw Error(b(301));if(t+=1,ta=X=null,a.updateQueue!=null){var u=a.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}z.H=_h,u=e(n,l)}while(kn);return u}function Dh(){var a=z.H,e=a.useState()[0];return e=typeof e.then=="function"?ut(e):e,a=a.useState()[0],(X!==null?X.memoizedState:null)!==a&&(C.flags|=1024),e}function Xo(){var a=nu!==0;return nu=0,a}function Zo(a,e,n){e.updateQueue=a.updateQueue,e.flags&=-2053,a.lanes&=~n}function Vo(a){if(eu){for(a=a.memoizedState;a!==null;){var e=a.queue;e!==null&&(e.pending=null),a=a.next}eu=!1}Xe=0,ta=X=C=null,kn=!1,kl=nu=0,Kn=null}function Aa(){var a={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ta===null?C.memoizedState=ta=a:ta=ta.next=a,ta}function ua(){if(X===null){var a=C.alternate;a=a!==null?a.memoizedState:null}else a=X.next;var e=ta===null?C.memoizedState:ta.next;if(e!==null)ta=e,X=a;else{if(a===null)throw C.alternate===null?Error(b(467)):Error(b(310));X=a,a={memoizedState:X.memoizedState,baseState:X.baseState,baseQueue:X.baseQueue,queue:X.queue,next:null},ta===null?C.memoizedState=ta=a:ta=ta.next=a}return ta}function Jo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function ut(a){var e=kl;return kl+=1,Kn===null&&(Kn=[]),a=Ff(Kn,a,e),e=C,(ta===null?e.memoizedState:ta.next)===null&&(e=e.alternate,z.H=e===null||e.memoizedState===null?Dr:Nr),a}function Uu(a){if(a!==null&&typeof a=="object"){if(typeof a.then=="function")return ut(a);if(a.$$typeof===re)return ga(a)}throw Error(b(438,String(a)))}function wo(a){var e=null,n=C.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var l=C.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(e={data:l.data.map(function(t){return t.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=Jo(),C.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(a),l=0;l<a;l++)n[l]=dm;return e.index++,n}function Se(a,e){return typeof e=="function"?e(a):e}function Bt(a){var e=ua();return Fo(e,X,a)}function Fo(a,e,n){var l=a.queue;if(l===null)throw Error(b(311));l.lastRenderedReducer=n;var t=a.baseQueue,u=l.pending;if(u!==null){if(t!==null){var i=t.next;t.next=u.next,u.next=i}e.baseQueue=t=u,l.pending=null}if(u=a.baseState,t===null)a.memoizedState=u;else{e=t.next;var o=i=null,c=null,r=e,p=!1;do{var y=r.lane&-536870913;if(y!==r.lane?(B&y)===y:(Xe&y)===y){var d=r.revertLane;if(d===0)c!==null&&(c=c.next={lane:0,revertLane:0,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null}),y===Jn&&(p=!0);else if((Xe&d)===d){r=r.next,d===Jn&&(p=!0);continue}else y={lane:0,revertLane:r.revertLane,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},c===null?(o=c=y,i=u):c=c.next=y,C.lanes|=d,Ve|=d;y=r.action,rn&&n(u,y),u=r.hasEagerState?r.eagerState:n(u,y)}else d={lane:y,revertLane:r.revertLane,action:r.action,hasEagerState:r.hasEagerState,eagerState:r.eagerState,next:null},c===null?(o=c=d,i=u):c=c.next=d,C.lanes|=y,Ve|=y;r=r.next}while(r!==null&&r!==e);if(c===null?i=u:c.next=o,!Ha(u,a.memoizedState)&&(ra=!0,p&&(n=Yn,n!==null)))throw n;a.memoizedState=u,a.baseState=i,a.baseQueue=c,l.lastRenderedState=u}return t===null&&(l.lanes=0),[a.memoizedState,l.dispatch]}function ai(a){var e=ua(),n=e.queue;if(n===null)throw Error(b(311));n.lastRenderedReducer=a;var l=n.dispatch,t=n.pending,u=e.memoizedState;if(t!==null){n.pending=null;var i=t=t.next;do u=a(u,i.action),i=i.next;while(i!==t);Ha(u,e.memoizedState)||(ra=!0),e.memoizedState=u,e.baseQueue===null&&(e.baseState=u),n.lastRenderedState=u}return[u,l]}function ar(a,e,n){var l=C,t=ua(),u=Y;if(u){if(n===void 0)throw Error(b(407));n=n()}else n=e();var i=!Ha((X||t).memoizedState,n);i&&(t.memoizedState=n,ra=!0),t=t.queue;var o=lr.bind(null,l,t,a);if(it(2048,8,o,[a]),t.getSnapshot!==e||i||ta!==null&&ta.memoizedState.tag&1){if(l.flags|=2048,Fn(9,Ru(),nr.bind(null,l,t,n,e),null),V===null)throw Error(b(349));u||Xe&124||er(l,e,n)}return n}function er(a,e,n){a.flags|=16384,a={getSnapshot:e,value:n},e=C.updateQueue,e===null?(e=Jo(),C.updateQueue=e,e.stores=[a]):(n=e.stores,n===null?e.stores=[a]:n.push(a))}function nr(a,e,n,l){e.value=n,e.getSnapshot=l,tr(e)&&ur(a)}function lr(a,e,n){return n(function(){tr(e)&&ur(a)})}function tr(a){var e=a.getSnapshot;a=a.value;try{var n=e();return!Ha(a,n)}catch{return!0}}function ur(a){var e=tl(a,2);e!==null&&Ba(e,a,2)}function Xi(a){var e=Aa();if(typeof a=="function"){var n=a;if(a=n(),rn){xe(!0);try{n()}finally{xe(!1)}}}return e.memoizedState=e.baseState=a,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Se,lastRenderedState:a},e}function ir(a,e,n,l){return a.baseState=n,Fo(a,X,typeof l=="function"?l:Se)}function Nh(a,e,n,l,t){if(xu(a))throw Error(b(485));if(a=e.action,a!==null){var u={payload:t,action:a,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){u.listeners.push(i)}};z.T!==null?n(!0):u.isTransition=!1,l(u),n=e.pending,n===null?(u.next=e.pending=u,or(e,u)):(u.next=n.next,e.pending=n.next=u)}}function or(a,e){var n=e.action,l=e.payload,t=a.state;if(e.isTransition){var u=z.T,i={};z.T=i;try{var o=n(t,l),c=z.S;c!==null&&c(i,o),Ic(a,e,o)}catch(r){Zi(a,e,r)}finally{z.T=u}}else try{u=n(t,l),Ic(a,e,u)}catch(r){Zi(a,e,r)}}function Ic(a,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(l){as(a,e,l)},function(l){return Zi(a,e,l)}):as(a,e,n)}function as(a,e,n){e.status="fulfilled",e.value=n,cr(e),a.state=n,e=a.pending,e!==null&&(n=e.next,n===e?a.pending=null:(n=n.next,e.next=n,or(a,n)))}function Zi(a,e,n){var l=a.pending;if(a.pending=null,l!==null){l=l.next;do e.status="rejected",e.reason=n,cr(e),e=e.next;while(e!==l)}a.action=null}function cr(a){a=a.listeners;for(var e=0;e<a.length;e++)(0,a[e])()}function sr(a,e){return e}function es(a,e){if(Y){var n=V.formState;if(n!==null){a:{var l=C;if(Y){if(aa){e:{for(var t=aa,u=ae;t.nodeType!==8;){if(!u){t=null;break e}if(t=Wa(t.nextSibling),t===null){t=null;break e}}u=t.data,t=u==="F!"||u==="F"?t:null}if(t){aa=Wa(t.nextSibling),l=t.data==="F!";break a}}sn(l)}l=!1}l&&(e=n[0])}}return n=Aa(),n.memoizedState=n.baseState=e,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:sr,lastRenderedState:e},n.queue=l,n=Mr.bind(null,C,l),l.dispatch=n,l=Xi(!1),u=Io.bind(null,C,!1,l.queue),l=Aa(),t={state:e,dispatch:null,action:a,pending:null},l.queue=t,n=Nh.bind(null,C,t,u,n),t.dispatch=n,l.memoizedState=a,[e,n,!1]}function ns(a){var e=ua();return fr(e,X,a)}function fr(a,e,n){if(e=Fo(a,e,sr)[0],a=Bt(Se)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var l=ut(e)}catch(i){throw i===tt?Nu:i}else l=e;e=ua();var t=e.queue,u=t.dispatch;return n!==e.memoizedState&&(C.flags|=2048,Fn(9,Ru(),Uh.bind(null,t,n),null)),[l,u,a]}function Uh(a,e){a.action=e}function ls(a){var e=ua(),n=X;if(n!==null)return fr(e,n,a);ua(),e=e.memoizedState,n=ua();var l=n.queue.dispatch;return n.memoizedState=a,[e,l,!1]}function Fn(a,e,n,l){return a={tag:a,create:n,deps:l,inst:e,next:null},e=C.updateQueue,e===null&&(e=Jo(),C.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=a.next=a:(l=n.next,n.next=a,a.next=l,e.lastEffect=a),a}function Ru(){return{destroy:void 0,resource:void 0}}function rr(){return ua().memoizedState}function Ht(a,e,n,l){var t=Aa();l=l===void 0?null:l,C.flags|=a,t.memoizedState=Fn(1|e,Ru(),n,l)}function it(a,e,n,l){var t=ua();l=l===void 0?null:l;var u=t.memoizedState.inst;X!==null&&l!==null&&Lo(l,X.memoizedState.deps)?t.memoizedState=Fn(e,u,n,l):(C.flags|=a,t.memoizedState=Fn(1|e,u,n,l))}function ts(a,e){Ht(8390656,8,a,e)}function dr(a,e){it(2048,8,a,e)}function mr(a,e){return it(4,2,a,e)}function hr(a,e){return it(4,4,a,e)}function vr(a,e){if(typeof e=="function"){a=a();var n=e(a);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return a=a(),e.current=a,function(){e.current=null}}function pr(a,e,n){n=n!=null?n.concat([a]):null,it(4,4,vr.bind(null,e,a),n)}function Wo(){}function yr(a,e){var n=ua();e=e===void 0?null:e;var l=n.memoizedState;return e!==null&&Lo(e,l[1])?l[0]:(n.memoizedState=[a,e],a)}function gr(a,e){var n=ua();e=e===void 0?null:e;var l=n.memoizedState;if(e!==null&&Lo(e,l[1]))return l[0];if(l=a(),rn){xe(!0);try{a()}finally{xe(!1)}}return n.memoizedState=[l,e],l}function $o(a,e,n){return n===void 0||Xe&1073741824?a.memoizedState=e:(a.memoizedState=n,a=cd(),C.lanes|=a,Ve|=a,n)}function Sr(a,e,n,l){return Ha(n,e)?n:wn.current!==null?(a=$o(a,n,l),Ha(a,e)||(ra=!0),a):Xe&42?(a=cd(),C.lanes|=a,Ve|=a,e):(ra=!0,a.memoizedState=n)}function br(a,e,n,l,t){var u=k.p;k.p=u!==0&&8>u?u:8;var i=z.T,o={};z.T=o,Io(a,!1,e,n);try{var c=t(),r=z.S;if(r!==null&&r(o,c),c!==null&&typeof c=="object"&&typeof c.then=="function"){var p=jh(c,l);Nl(a,e,p,qa(a))}else Nl(a,e,l,qa(a))}catch(y){Nl(a,e,{then:function(){},status:"rejected",reason:y},qa())}finally{k.p=u,z.T=i}}function Rh(){}function Vi(a,e,n,l){if(a.tag!==5)throw Error(b(476));var t=Or(a).queue;br(a,t,e,en,n===null?Rh:function(){return Tr(a),n(l)})}function Or(a){var e=a.memoizedState;if(e!==null)return e;e={memoizedState:en,baseState:en,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Se,lastRenderedState:en},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Se,lastRenderedState:n},next:null},a.memoizedState=e,a=a.alternate,a!==null&&(a.memoizedState=e),e}function Tr(a){var e=Or(a).next.queue;Nl(a,e,{},qa())}function Po(){return ga(Zl)}function Ar(){return ua().memoizedState}function Er(){return ua().memoizedState}function xh(a){for(var e=a.return;e!==null;){switch(e.tag){case 24:case 3:var n=qa();a=Be(n);var l=He(e,a,n);l!==null&&(Ba(l,e,n),jl(l,e,n)),e={cache:Ho()},a.payload=e;return}e=e.return}}function Ch(a,e,n){var l=qa();n={lane:l,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null},xu(a)?jr(e,n):(n=_o(a,e,n,l),n!==null&&(Ba(n,a,l),zr(n,e,l)))}function Mr(a,e,n){var l=qa();Nl(a,e,n,l)}function Nl(a,e,n,l){var t={lane:l,revertLane:0,action:n,hasEagerState:!1,eagerState:null,next:null};if(xu(a))jr(e,t);else{var u=a.alternate;if(a.lanes===0&&(u===null||u.lanes===0)&&(u=e.lastRenderedReducer,u!==null))try{var i=e.lastRenderedState,o=u(i,n);if(t.hasEagerState=!0,t.eagerState=o,Ha(o,i))return Du(a,e,t,0),V===null&&zu(),!1}catch{}finally{}if(n=_o(a,e,t,l),n!==null)return Ba(n,a,l),zr(n,e,l),!0}return!1}function Io(a,e,n,l){if(l={lane:2,revertLane:oc(),action:l,hasEagerState:!1,eagerState:null,next:null},xu(a)){if(e)throw Error(b(479))}else e=_o(a,n,l,2),e!==null&&Ba(e,a,2)}function xu(a){var e=a.alternate;return a===C||e!==null&&e===C}function jr(a,e){kn=eu=!0;var n=a.pending;n===null?e.next=e:(e.next=n.next,n.next=e),a.pending=e}function zr(a,e,n){if(n&4194048){var l=e.lanes;l&=a.pendingLanes,n|=l,e.lanes=n,yf(a,n)}}var lu={readContext:ga,use:Uu,useCallback:na,useContext:na,useEffect:na,useImperativeHandle:na,useLayoutEffect:na,useInsertionEffect:na,useMemo:na,useReducer:na,useRef:na,useState:na,useDebugValue:na,useDeferredValue:na,useTransition:na,useSyncExternalStore:na,useId:na,useHostTransitionStatus:na,useFormState:na,useActionState:na,useOptimistic:na,useMemoCache:na,useCacheRefresh:na},Dr={readContext:ga,use:Uu,useCallback:function(a,e){return Aa().memoizedState=[a,e===void 0?null:e],a},useContext:ga,useEffect:ts,useImperativeHandle:function(a,e,n){n=n!=null?n.concat([a]):null,Ht(4194308,4,vr.bind(null,e,a),n)},useLayoutEffect:function(a,e){return Ht(4194308,4,a,e)},useInsertionEffect:function(a,e){Ht(4,2,a,e)},useMemo:function(a,e){var n=Aa();e=e===void 0?null:e;var l=a();if(rn){xe(!0);try{a()}finally{xe(!1)}}return n.memoizedState=[l,e],l},useReducer:function(a,e,n){var l=Aa();if(n!==void 0){var t=n(e);if(rn){xe(!0);try{n(e)}finally{xe(!1)}}}else t=e;return l.memoizedState=l.baseState=t,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:a,lastRenderedState:t},l.queue=a,a=a.dispatch=Ch.bind(null,C,a),[l.memoizedState,a]},useRef:function(a){var e=Aa();return a={current:a},e.memoizedState=a},useState:function(a){a=Xi(a);var e=a.queue,n=Mr.bind(null,C,e);return e.dispatch=n,[a.memoizedState,n]},useDebugValue:Wo,useDeferredValue:function(a,e){var n=Aa();return $o(n,a,e)},useTransition:function(){var a=Xi(!1);return a=br.bind(null,C,a.queue,!0,!1),Aa().memoizedState=a,[!1,a]},useSyncExternalStore:function(a,e,n){var l=C,t=Aa();if(Y){if(n===void 0)throw Error(b(407));n=n()}else{if(n=e(),V===null)throw Error(b(349));B&124||er(l,e,n)}t.memoizedState=n;var u={value:n,getSnapshot:e};return t.queue=u,ts(lr.bind(null,l,u,a),[a]),l.flags|=2048,Fn(9,Ru(),nr.bind(null,l,u,n,e),null),n},useId:function(){var a=Aa(),e=V.identifierPrefix;if(Y){var n=me,l=de;n=(l&~(1<<32-Ga(l)-1)).toString(32)+n,e="«"+e+"R"+n,n=nu++,0<n&&(e+="H"+n.toString(32)),e+="»"}else n=zh++,e="«"+e+"r"+n.toString(32)+"»";return a.memoizedState=e},useHostTransitionStatus:Po,useFormState:es,useActionState:es,useOptimistic:function(a){var e=Aa();e.memoizedState=e.baseState=a;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=Io.bind(null,C,!0,n),n.dispatch=e,[a,e]},useMemoCache:wo,useCacheRefresh:function(){return Aa().memoizedState=xh.bind(null,C)}},Nr={readContext:ga,use:Uu,useCallback:yr,useContext:ga,useEffect:dr,useImperativeHandle:pr,useInsertionEffect:mr,useLayoutEffect:hr,useMemo:gr,useReducer:Bt,useRef:rr,useState:function(){return Bt(Se)},useDebugValue:Wo,useDeferredValue:function(a,e){var n=ua();return Sr(n,X.memoizedState,a,e)},useTransition:function(){var a=Bt(Se)[0],e=ua().memoizedState;return[typeof a=="boolean"?a:ut(a),e]},useSyncExternalStore:ar,useId:Ar,useHostTransitionStatus:Po,useFormState:ns,useActionState:ns,useOptimistic:function(a,e){var n=ua();return ir(n,X,a,e)},useMemoCache:wo,useCacheRefresh:Er},_h={readContext:ga,use:Uu,useCallback:yr,useContext:ga,useEffect:dr,useImperativeHandle:pr,useInsertionEffect:mr,useLayoutEffect:hr,useMemo:gr,useReducer:ai,useRef:rr,useState:function(){return ai(Se)},useDebugValue:Wo,useDeferredValue:function(a,e){var n=ua();return X===null?$o(n,a,e):Sr(n,X.memoizedState,a,e)},useTransition:function(){var a=ai(Se)[0],e=ua().memoizedState;return[typeof a=="boolean"?a:ut(a),e]},useSyncExternalStore:ar,useId:Ar,useHostTransitionStatus:Po,useFormState:ls,useActionState:ls,useOptimistic:function(a,e){var n=ua();return X!==null?ir(n,X,a,e):(n.baseState=a,[a,n.queue.dispatch])},useMemoCache:wo,useCacheRefresh:Er},Ln=null,Kl=0;function Ot(a){var e=Kl;return Kl+=1,Ln===null&&(Ln=[]),Ff(Ln,a,e)}function dl(a,e){e=e.props.ref,a.ref=e!==void 0?e:null}function Tt(a,e){throw e.$$typeof===fm?Error(b(525)):(a=Object.prototype.toString.call(e),Error(b(31,a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)))}function us(a){var e=a._init;return e(a._payload)}function Ur(a){function e(f,s){if(a){var m=f.deletions;m===null?(f.deletions=[s],f.flags|=16):m.push(s)}}function n(f,s){if(!a)return null;for(;s!==null;)e(f,s),s=s.sibling;return null}function l(f){for(var s=new Map;f!==null;)f.key!==null?s.set(f.key,f):s.set(f.index,f),f=f.sibling;return s}function t(f,s){return f=pe(f,s),f.index=0,f.sibling=null,f}function u(f,s,m){return f.index=m,a?(m=f.alternate,m!==null?(m=m.index,m<s?(f.flags|=67108866,s):m):(f.flags|=67108866,s)):(f.flags|=1048576,s)}function i(f){return a&&f.alternate===null&&(f.flags|=67108866),f}function o(f,s,m,g){return s===null||s.tag!==6?(s=$u(m,f.mode,g),s.return=f,s):(s=t(s,m),s.return=f,s)}function c(f,s,m,g){var O=m.type;return O===En?p(f,s,m.props.children,g,m.key):s!==null&&(s.elementType===O||typeof O=="object"&&O!==null&&O.$$typeof===je&&us(O)===s.type)?(s=t(s,m.props),dl(s,m),s.return=f,s):(s=Gt(m.type,m.key,m.props,null,f.mode,g),dl(s,m),s.return=f,s)}function r(f,s,m,g){return s===null||s.tag!==4||s.stateNode.containerInfo!==m.containerInfo||s.stateNode.implementation!==m.implementation?(s=Pu(m,f.mode,g),s.return=f,s):(s=t(s,m.children||[]),s.return=f,s)}function p(f,s,m,g,O){return s===null||s.tag!==7?(s=nn(m,f.mode,g,O),s.return=f,s):(s=t(s,m),s.return=f,s)}function y(f,s,m){if(typeof s=="string"&&s!==""||typeof s=="number"||typeof s=="bigint")return s=$u(""+s,f.mode,m),s.return=f,s;if(typeof s=="object"&&s!==null){switch(s.$$typeof){case ht:return m=Gt(s.type,s.key,s.props,null,f.mode,m),dl(m,s),m.return=f,m;case pl:return s=Pu(s,f.mode,m),s.return=f,s;case je:var g=s._init;return s=g(s._payload),y(f,s,m)}if(yl(s)||cl(s))return s=nn(s,f.mode,m,null),s.return=f,s;if(typeof s.then=="function")return y(f,Ot(s),m);if(s.$$typeof===re)return y(f,St(f,s),m);Tt(f,s)}return null}function d(f,s,m,g){var O=s!==null?s.key:null;if(typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint")return O!==null?null:o(f,s,""+m,g);if(typeof m=="object"&&m!==null){switch(m.$$typeof){case ht:return m.key===O?c(f,s,m,g):null;case pl:return m.key===O?r(f,s,m,g):null;case je:return O=m._init,m=O(m._payload),d(f,s,m,g)}if(yl(m)||cl(m))return O!==null?null:p(f,s,m,g,null);if(typeof m.then=="function")return d(f,s,Ot(m),g);if(m.$$typeof===re)return d(f,s,St(f,m),g);Tt(f,m)}return null}function h(f,s,m,g,O){if(typeof g=="string"&&g!==""||typeof g=="number"||typeof g=="bigint")return f=f.get(m)||null,o(s,f,""+g,O);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case ht:return f=f.get(g.key===null?m:g.key)||null,c(s,f,g,O);case pl:return f=f.get(g.key===null?m:g.key)||null,r(s,f,g,O);case je:var D=g._init;return g=D(g._payload),h(f,s,m,g,O)}if(yl(g)||cl(g))return f=f.get(m)||null,p(s,f,g,O,null);if(typeof g.then=="function")return h(f,s,m,Ot(g),O);if(g.$$typeof===re)return h(f,s,m,St(s,g),O);Tt(s,g)}return null}function M(f,s,m,g){for(var O=null,D=null,A=s,E=s=0,w=null;A!==null&&E<m.length;E++){A.index>E?(w=A,A=null):w=A.sibling;var N=d(f,A,m[E],g);if(N===null){A===null&&(A=w);break}a&&A&&N.alternate===null&&e(f,A),s=u(N,s,E),D===null?O=N:D.sibling=N,D=N,A=w}if(E===m.length)return n(f,A),Y&&Ie(f,E),O;if(A===null){for(;E<m.length;E++)A=y(f,m[E],g),A!==null&&(s=u(A,s,E),D===null?O=A:D.sibling=A,D=A);return Y&&Ie(f,E),O}for(A=l(A);E<m.length;E++)w=h(A,f,E,m[E],g),w!==null&&(a&&w.alternate!==null&&A.delete(w.key===null?E:w.key),s=u(w,s,E),D===null?O=w:D.sibling=w,D=w);return a&&A.forEach(function(ma){return e(f,ma)}),Y&&Ie(f,E),O}function j(f,s,m,g){if(m==null)throw Error(b(151));for(var O=null,D=null,A=s,E=s=0,w=null,N=m.next();A!==null&&!N.done;E++,N=m.next()){A.index>E?(w=A,A=null):w=A.sibling;var ma=d(f,A,N.value,g);if(ma===null){A===null&&(A=w);break}a&&A&&ma.alternate===null&&e(f,A),s=u(ma,s,E),D===null?O=ma:D.sibling=ma,D=ma,A=w}if(N.done)return n(f,A),Y&&Ie(f,E),O;if(A===null){for(;!N.done;E++,N=m.next())N=y(f,N.value,g),N!==null&&(s=u(N,s,E),D===null?O=N:D.sibling=N,D=N);return Y&&Ie(f,E),O}for(A=l(A);!N.done;E++,N=m.next())N=h(A,f,E,N.value,g),N!==null&&(a&&N.alternate!==null&&A.delete(N.key===null?E:N.key),s=u(N,s,E),D===null?O=N:D.sibling=N,D=N);return a&&A.forEach(function(Da){return e(f,Da)}),Y&&Ie(f,E),O}function _(f,s,m,g){if(typeof m=="object"&&m!==null&&m.type===En&&m.key===null&&(m=m.props.children),typeof m=="object"&&m!==null){switch(m.$$typeof){case ht:a:{for(var O=m.key;s!==null;){if(s.key===O){if(O=m.type,O===En){if(s.tag===7){n(f,s.sibling),g=t(s,m.props.children),g.return=f,f=g;break a}}else if(s.elementType===O||typeof O=="object"&&O!==null&&O.$$typeof===je&&us(O)===s.type){n(f,s.sibling),g=t(s,m.props),dl(g,m),g.return=f,f=g;break a}n(f,s);break}else e(f,s);s=s.sibling}m.type===En?(g=nn(m.props.children,f.mode,g,m.key),g.return=f,f=g):(g=Gt(m.type,m.key,m.props,null,f.mode,g),dl(g,m),g.return=f,f=g)}return i(f);case pl:a:{for(O=m.key;s!==null;){if(s.key===O)if(s.tag===4&&s.stateNode.containerInfo===m.containerInfo&&s.stateNode.implementation===m.implementation){n(f,s.sibling),g=t(s,m.children||[]),g.return=f,f=g;break a}else{n(f,s);break}else e(f,s);s=s.sibling}g=Pu(m,f.mode,g),g.return=f,f=g}return i(f);case je:return O=m._init,m=O(m._payload),_(f,s,m,g)}if(yl(m))return M(f,s,m,g);if(cl(m)){if(O=cl(m),typeof O!="function")throw Error(b(150));return m=O.call(m),j(f,s,m,g)}if(typeof m.then=="function")return _(f,s,Ot(m),g);if(m.$$typeof===re)return _(f,s,St(f,m),g);Tt(f,m)}return typeof m=="string"&&m!==""||typeof m=="number"||typeof m=="bigint"?(m=""+m,s!==null&&s.tag===6?(n(f,s.sibling),g=t(s,m),g.return=f,f=g):(n(f,s),g=$u(m,f.mode,g),g.return=f,f=g),i(f)):n(f,s)}return function(f,s,m,g){try{Kl=0;var O=_(f,s,m,g);return Ln=null,O}catch(A){if(A===tt||A===Nu)throw A;var D=Ca(29,A,null,f.mode);return D.lanes=g,D.return=f,D}finally{}}}var Wn=Ur(!0),Rr=Ur(!1),Va=ue(null),te=null;function Ne(a){var e=a.alternate;P(oa,oa.current&1),P(Va,a),te===null&&(e===null||wn.current!==null||e.memoizedState!==null)&&(te=a)}function xr(a){if(a.tag===22){if(P(oa,oa.current),P(Va,a),te===null){var e=a.alternate;e!==null&&e.memoizedState!==null&&(te=a)}}else Ue()}function Ue(){P(oa,oa.current),P(Va,Va.current)}function ve(a){da(Va),te===a&&(te=null),da(oa)}var oa=ue(0);function tu(a){for(var e=a;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||so(n)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}function ei(a,e,n,l){e=a.memoizedState,n=n(l,e),n=n==null?e:J({},e,n),a.memoizedState=n,a.lanes===0&&(a.updateQueue.baseState=n)}var Ji={enqueueSetState:function(a,e,n){a=a._reactInternals;var l=qa(),t=Be(l);t.payload=e,n!=null&&(t.callback=n),e=He(a,t,l),e!==null&&(Ba(e,a,l),jl(e,a,l))},enqueueReplaceState:function(a,e,n){a=a._reactInternals;var l=qa(),t=Be(l);t.tag=1,t.payload=e,n!=null&&(t.callback=n),e=He(a,t,l),e!==null&&(Ba(e,a,l),jl(e,a,l))},enqueueForceUpdate:function(a,e){a=a._reactInternals;var n=qa(),l=Be(n);l.tag=2,e!=null&&(l.callback=e),e=He(a,l,n),e!==null&&(Ba(e,a,n),jl(e,a,n))}};function is(a,e,n,l,t,u,i){return a=a.stateNode,typeof a.shouldComponentUpdate=="function"?a.shouldComponentUpdate(l,u,i):e.prototype&&e.prototype.isPureReactComponent?!Hl(n,l)||!Hl(t,u):!0}function os(a,e,n,l){a=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,l),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,l),e.state!==a&&Ji.enqueueReplaceState(e,e.state,null)}function dn(a,e){var n=e;if("ref"in e){n={};for(var l in e)l!=="ref"&&(n[l]=e[l])}if(a=a.defaultProps){n===e&&(n=J({},n));for(var t in a)n[t]===void 0&&(n[t]=a[t])}return n}var uu=typeof reportError=="function"?reportError:function(a){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof a=="object"&&a!==null&&typeof a.message=="string"?String(a.message):String(a),error:a});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",a);return}console.error(a)};function Cr(a){uu(a)}function _r(a){console.error(a)}function Gr(a){uu(a)}function iu(a,e){try{var n=a.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(l){setTimeout(function(){throw l})}}function cs(a,e,n){try{var l=a.onCaughtError;l(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(t){setTimeout(function(){throw t})}}function wi(a,e,n){return n=Be(n),n.tag=3,n.payload={element:null},n.callback=function(){iu(a,e)},n}function qr(a){return a=Be(a),a.tag=3,a}function Br(a,e,n,l){var t=n.type.getDerivedStateFromError;if(typeof t=="function"){var u=l.value;a.payload=function(){return t(u)},a.callback=function(){cs(e,n,l)}}var i=n.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(a.callback=function(){cs(e,n,l),typeof t!="function"&&(Ye===null?Ye=new Set([this]):Ye.add(this));var o=l.stack;this.componentDidCatch(l.value,{componentStack:o!==null?o:""})})}function Gh(a,e,n,l,t){if(n.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(e=n.alternate,e!==null&&nt(e,n,t,!0),n=Va.current,n!==null){switch(n.tag){case 13:return te===null?no():n.alternate===null&&ea===0&&(ea=3),n.flags&=-257,n.flags|=65536,n.lanes=t,l===ki?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([l]):e.add(l),di(a,l,t)),!1;case 22:return n.flags|=65536,l===ki?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([l])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([l]):n.add(l)),di(a,l,t)),!1}throw Error(b(435,n.tag))}return di(a,l,t),no(),!1}if(Y)return e=Va.current,e!==null?(!(e.flags&65536)&&(e.flags|=256),e.flags|=65536,e.lanes=t,l!==Gi&&(a=Error(b(422),{cause:l}),Yl(Xa(a,n)))):(l!==Gi&&(e=Error(b(423),{cause:l}),Yl(Xa(e,n))),a=a.current.alternate,a.flags|=65536,t&=-t,a.lanes|=t,l=Xa(l,n),t=wi(a.stateNode,l,t),Iu(a,t),ea!==4&&(ea=2)),!1;var u=Error(b(520),{cause:l});if(u=Xa(u,n),xl===null?xl=[u]:xl.push(u),ea!==4&&(ea=2),e===null)return!0;l=Xa(l,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,a=t&-t,n.lanes|=a,a=wi(n.stateNode,l,a),Iu(n,a),!1;case 1:if(e=n.type,u=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Ye===null||!Ye.has(u))))return n.flags|=65536,t&=-t,n.lanes|=t,t=qr(t),Br(t,a,n,l),Iu(n,t),!1}n=n.return}while(n!==null);return!1}var Hr=Error(b(461)),ra=!1;function ha(a,e,n,l){e.child=a===null?Rr(e,null,n,l):Wn(e,a.child,n,l)}function ss(a,e,n,l,t){n=n.render;var u=e.ref;if("ref"in l){var i={};for(var o in l)o!=="ref"&&(i[o]=l[o])}else i=l;return fn(e),l=Qo(a,e,n,i,u,t),o=Xo(),a!==null&&!ra?(Zo(a,e,t),be(a,e,t)):(Y&&o&&qo(e),e.flags|=1,ha(a,e,l,t),e.child)}function fs(a,e,n,l,t){if(a===null){var u=n.type;return typeof u=="function"&&!Go(u)&&u.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=u,Yr(a,e,u,l,t)):(a=Gt(n.type,null,l,e,e.mode,t),a.ref=e.ref,a.return=e,e.child=a)}if(u=a.child,!ac(a,t)){var i=u.memoizedProps;if(n=n.compare,n=n!==null?n:Hl,n(i,l)&&a.ref===e.ref)return be(a,e,t)}return e.flags|=1,a=pe(u,l),a.ref=e.ref,a.return=e,e.child=a}function Yr(a,e,n,l,t){if(a!==null){var u=a.memoizedProps;if(Hl(u,l)&&a.ref===e.ref)if(ra=!1,e.pendingProps=l=u,ac(a,t))a.flags&131072&&(ra=!0);else return e.lanes=a.lanes,be(a,e,t)}return Fi(a,e,n,l,t)}function kr(a,e,n){var l=e.pendingProps,t=l.children,u=a!==null?a.memoizedState:null;if(l.mode==="hidden"){if(e.flags&128){if(l=u!==null?u.baseLanes|n:n,a!==null){for(t=e.child=a.child,u=0;t!==null;)u=u|t.lanes|t.childLanes,t=t.sibling;e.childLanes=u&~l}else e.childLanes=0,e.child=null;return rs(a,e,l,n)}if(n&536870912)e.memoizedState={baseLanes:0,cachePool:null},a!==null&&qt(e,u!==null?u.cachePool:null),u!==null?Pc(e,u):Qi(),xr(e);else return e.lanes=e.childLanes=536870912,rs(a,e,u!==null?u.baseLanes|n:n,n)}else u!==null?(qt(e,u.cachePool),Pc(e,u),Ue(),e.memoizedState=null):(a!==null&&qt(e,null),Qi(),Ue());return ha(a,e,t,n),e.child}function rs(a,e,n,l){var t=Yo();return t=t===null?null:{parent:ia._currentValue,pool:t},e.memoizedState={baseLanes:n,cachePool:t},a!==null&&qt(e,null),Qi(),xr(e),a!==null&&nt(a,e,l,!0),null}function Yt(a,e){var n=e.ref;if(n===null)a!==null&&a.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(b(284));(a===null||a.ref!==n)&&(e.flags|=4194816)}}function Fi(a,e,n,l,t){return fn(e),n=Qo(a,e,n,l,void 0,t),l=Xo(),a!==null&&!ra?(Zo(a,e,t),be(a,e,t)):(Y&&l&&qo(e),e.flags|=1,ha(a,e,n,t),e.child)}function ds(a,e,n,l,t,u){return fn(e),e.updateQueue=null,n=If(e,l,n,t),Pf(a),l=Xo(),a!==null&&!ra?(Zo(a,e,u),be(a,e,u)):(Y&&l&&qo(e),e.flags|=1,ha(a,e,n,u),e.child)}function ms(a,e,n,l,t){if(fn(e),e.stateNode===null){var u=xn,i=n.contextType;typeof i=="object"&&i!==null&&(u=ga(i)),u=new n(l,u),e.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Ji,e.stateNode=u,u._reactInternals=e,u=e.stateNode,u.props=l,u.state=e.memoizedState,u.refs={},ko(e),i=n.contextType,u.context=typeof i=="object"&&i!==null?ga(i):xn,u.state=e.memoizedState,i=n.getDerivedStateFromProps,typeof i=="function"&&(ei(e,n,i,l),u.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(i=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),i!==u.state&&Ji.enqueueReplaceState(u,u.state,null),Dl(e,l,u,t),zl(),u.state=e.memoizedState),typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!0}else if(a===null){u=e.stateNode;var o=e.memoizedProps,c=dn(n,o);u.props=c;var r=u.context,p=n.contextType;i=xn,typeof p=="object"&&p!==null&&(i=ga(p));var y=n.getDerivedStateFromProps;p=typeof y=="function"||typeof u.getSnapshotBeforeUpdate=="function",o=e.pendingProps!==o,p||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(o||r!==i)&&os(e,u,l,i),ze=!1;var d=e.memoizedState;u.state=d,Dl(e,l,u,t),zl(),r=e.memoizedState,o||d!==r||ze?(typeof y=="function"&&(ei(e,n,y,l),r=e.memoizedState),(c=ze||is(e,n,c,l,d,r,i))?(p||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(e.flags|=4194308)):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=l,e.memoizedState=r),u.props=l,u.state=r,u.context=i,l=c):(typeof u.componentDidMount=="function"&&(e.flags|=4194308),l=!1)}else{u=e.stateNode,Ki(a,e),i=e.memoizedProps,p=dn(n,i),u.props=p,y=e.pendingProps,d=u.context,r=n.contextType,c=xn,typeof r=="object"&&r!==null&&(c=ga(r)),o=n.getDerivedStateFromProps,(r=typeof o=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(i!==y||d!==c)&&os(e,u,l,c),ze=!1,d=e.memoizedState,u.state=d,Dl(e,l,u,t),zl();var h=e.memoizedState;i!==y||d!==h||ze||a!==null&&a.dependencies!==null&&It(a.dependencies)?(typeof o=="function"&&(ei(e,n,o,l),h=e.memoizedState),(p=ze||is(e,n,p,l,d,h,c)||a!==null&&a.dependencies!==null&&It(a.dependencies))?(r||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(l,h,c),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(l,h,c)),typeof u.componentDidUpdate=="function"&&(e.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof u.componentDidUpdate!="function"||i===a.memoizedProps&&d===a.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===a.memoizedProps&&d===a.memoizedState||(e.flags|=1024),e.memoizedProps=l,e.memoizedState=h),u.props=l,u.state=h,u.context=c,l=p):(typeof u.componentDidUpdate!="function"||i===a.memoizedProps&&d===a.memoizedState||(e.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===a.memoizedProps&&d===a.memoizedState||(e.flags|=1024),l=!1)}return u=l,Yt(a,e),l=(e.flags&128)!==0,u||l?(u=e.stateNode,n=l&&typeof n.getDerivedStateFromError!="function"?null:u.render(),e.flags|=1,a!==null&&l?(e.child=Wn(e,a.child,null,t),e.child=Wn(e,null,n,t)):ha(a,e,n,t),e.memoizedState=u.state,a=e.child):a=be(a,e,t),a}function hs(a,e,n,l){return et(),e.flags|=256,ha(a,e,n,l),e.child}var ni={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function li(a){return{baseLanes:a,cachePool:Jf()}}function ti(a,e,n){return a=a!==null?a.childLanes&~n:0,e&&(a|=Za),a}function Kr(a,e,n){var l=e.pendingProps,t=!1,u=(e.flags&128)!==0,i;if((i=u)||(i=a!==null&&a.memoizedState===null?!1:(oa.current&2)!==0),i&&(t=!0,e.flags&=-129),i=(e.flags&32)!==0,e.flags&=-33,a===null){if(Y){if(t?Ne(e):Ue(),Y){var o=aa,c;if(c=o){a:{for(c=o,o=ae;c.nodeType!==8;){if(!o){o=null;break a}if(c=Wa(c.nextSibling),c===null){o=null;break a}}o=c}o!==null?(e.memoizedState={dehydrated:o,treeContext:ln!==null?{id:de,overflow:me}:null,retryLane:536870912,hydrationErrors:null},c=Ca(18,null,null,0),c.stateNode=o,c.return=e,e.child=c,ba=e,aa=null,c=!0):c=!1}c||sn(e)}if(o=e.memoizedState,o!==null&&(o=o.dehydrated,o!==null))return so(o)?e.lanes=32:e.lanes=536870912,null;ve(e)}return o=l.children,l=l.fallback,t?(Ue(),t=e.mode,o=ou({mode:"hidden",children:o},t),l=nn(l,t,n,null),o.return=e,l.return=e,o.sibling=l,e.child=o,t=e.child,t.memoizedState=li(n),t.childLanes=ti(a,i,n),e.memoizedState=ni,l):(Ne(e),Wi(e,o))}if(c=a.memoizedState,c!==null&&(o=c.dehydrated,o!==null)){if(u)e.flags&256?(Ne(e),e.flags&=-257,e=ui(a,e,n)):e.memoizedState!==null?(Ue(),e.child=a.child,e.flags|=128,e=null):(Ue(),t=l.fallback,o=e.mode,l=ou({mode:"visible",children:l.children},o),t=nn(t,o,n,null),t.flags|=2,l.return=e,t.return=e,l.sibling=t,e.child=l,Wn(e,a.child,null,n),l=e.child,l.memoizedState=li(n),l.childLanes=ti(a,i,n),e.memoizedState=ni,e=t);else if(Ne(e),so(o)){if(i=o.nextSibling&&o.nextSibling.dataset,i)var r=i.dgst;i=r,l=Error(b(419)),l.stack="",l.digest=i,Yl({value:l,source:null,stack:null}),e=ui(a,e,n)}else if(ra||nt(a,e,n,!1),i=(n&a.childLanes)!==0,ra||i){if(i=V,i!==null&&(l=n&-n,l=l&42?1:Eo(l),l=l&(i.suspendedLanes|n)?0:l,l!==0&&l!==c.retryLane))throw c.retryLane=l,tl(a,l),Ba(i,a,l),Hr;o.data==="$?"||no(),e=ui(a,e,n)}else o.data==="$?"?(e.flags|=192,e.child=a.child,e=null):(a=c.treeContext,aa=Wa(o.nextSibling),ba=e,Y=!0,tn=null,ae=!1,a!==null&&(Ka[La++]=de,Ka[La++]=me,Ka[La++]=ln,de=a.id,me=a.overflow,ln=e),e=Wi(e,l.children),e.flags|=4096);return e}return t?(Ue(),t=l.fallback,o=e.mode,c=a.child,r=c.sibling,l=pe(c,{mode:"hidden",children:l.children}),l.subtreeFlags=c.subtreeFlags&65011712,r!==null?t=pe(r,t):(t=nn(t,o,n,null),t.flags|=2),t.return=e,l.return=e,l.sibling=t,e.child=l,l=t,t=e.child,o=a.child.memoizedState,o===null?o=li(n):(c=o.cachePool,c!==null?(r=ia._currentValue,c=c.parent!==r?{parent:r,pool:r}:c):c=Jf(),o={baseLanes:o.baseLanes|n,cachePool:c}),t.memoizedState=o,t.childLanes=ti(a,i,n),e.memoizedState=ni,l):(Ne(e),n=a.child,a=n.sibling,n=pe(n,{mode:"visible",children:l.children}),n.return=e,n.sibling=null,a!==null&&(i=e.deletions,i===null?(e.deletions=[a],e.flags|=16):i.push(a)),e.child=n,e.memoizedState=null,n)}function Wi(a,e){return e=ou({mode:"visible",children:e},a.mode),e.return=a,a.child=e}function ou(a,e){return a=Ca(22,a,null,e),a.lanes=0,a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},a}function ui(a,e,n){return Wn(e,a.child,null,n),a=Wi(e,e.pendingProps.children),a.flags|=2,e.memoizedState=null,a}function vs(a,e,n){a.lanes|=e;var l=a.alternate;l!==null&&(l.lanes|=e),Bi(a.return,e,n)}function ii(a,e,n,l,t){var u=a.memoizedState;u===null?a.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:l,tail:n,tailMode:t}:(u.isBackwards=e,u.rendering=null,u.renderingStartTime=0,u.last=l,u.tail=n,u.tailMode=t)}function Lr(a,e,n){var l=e.pendingProps,t=l.revealOrder,u=l.tail;if(ha(a,e,l.children,n),l=oa.current,l&2)l=l&1|2,e.flags|=128;else{if(a!==null&&a.flags&128)a:for(a=e.child;a!==null;){if(a.tag===13)a.memoizedState!==null&&vs(a,n,e);else if(a.tag===19)vs(a,n,e);else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break a;for(;a.sibling===null;){if(a.return===null||a.return===e)break a;a=a.return}a.sibling.return=a.return,a=a.sibling}l&=1}switch(P(oa,l),t){case"forwards":for(n=e.child,t=null;n!==null;)a=n.alternate,a!==null&&tu(a)===null&&(t=n),n=n.sibling;n=t,n===null?(t=e.child,e.child=null):(t=n.sibling,n.sibling=null),ii(e,!1,t,n,u);break;case"backwards":for(n=null,t=e.child,e.child=null;t!==null;){if(a=t.alternate,a!==null&&tu(a)===null){e.child=t;break}a=t.sibling,t.sibling=n,n=t,t=a}ii(e,!0,n,null,u);break;case"together":ii(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function be(a,e,n){if(a!==null&&(e.dependencies=a.dependencies),Ve|=e.lanes,!(n&e.childLanes))if(a!==null){if(nt(a,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(a!==null&&e.child!==a.child)throw Error(b(153));if(e.child!==null){for(a=e.child,n=pe(a,a.pendingProps),e.child=n,n.return=e;a.sibling!==null;)a=a.sibling,n=n.sibling=pe(a,a.pendingProps),n.return=e;n.sibling=null}return e.child}function ac(a,e){return a.lanes&e?!0:(a=a.dependencies,!!(a!==null&&It(a)))}function qh(a,e,n){switch(e.tag){case 3:Zt(e,e.stateNode.containerInfo),De(e,ia,a.memoizedState.cache),et();break;case 27:case 5:Mi(e);break;case 4:Zt(e,e.stateNode.containerInfo);break;case 10:De(e,e.type,e.memoizedProps.value);break;case 13:var l=e.memoizedState;if(l!==null)return l.dehydrated!==null?(Ne(e),e.flags|=128,null):n&e.child.childLanes?Kr(a,e,n):(Ne(e),a=be(a,e,n),a!==null?a.sibling:null);Ne(e);break;case 19:var t=(a.flags&128)!==0;if(l=(n&e.childLanes)!==0,l||(nt(a,e,n,!1),l=(n&e.childLanes)!==0),t){if(l)return Lr(a,e,n);e.flags|=128}if(t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null,t.lastEffect=null),P(oa,oa.current),l)break;return null;case 22:case 23:return e.lanes=0,kr(a,e,n);case 24:De(e,ia,a.memoizedState.cache)}return be(a,e,n)}function Qr(a,e,n){if(a!==null)if(a.memoizedProps!==e.pendingProps)ra=!0;else{if(!ac(a,n)&&!(e.flags&128))return ra=!1,qh(a,e,n);ra=!!(a.flags&131072)}else ra=!1,Y&&e.flags&1048576&&Zf(e,Pt,e.index);switch(e.lanes=0,e.tag){case 16:a:{a=e.pendingProps;var l=e.elementType,t=l._init;if(l=t(l._payload),e.type=l,typeof l=="function")Go(l)?(a=dn(l,a),e.tag=1,e=ms(null,e,l,a,n)):(e.tag=0,e=Fi(null,e,l,a,n));else{if(l!=null){if(t=l.$$typeof,t===Oo){e.tag=11,e=ss(null,e,l,a,n);break a}else if(t===To){e.tag=14,e=fs(null,e,l,a,n);break a}}throw e=Ai(l)||l,Error(b(306,e,""))}}return e;case 0:return Fi(a,e,e.type,e.pendingProps,n);case 1:return l=e.type,t=dn(l,e.pendingProps),ms(a,e,l,t,n);case 3:a:{if(Zt(e,e.stateNode.containerInfo),a===null)throw Error(b(387));l=e.pendingProps;var u=e.memoizedState;t=u.element,Ki(a,e),Dl(e,l,null,n);var i=e.memoizedState;if(l=i.cache,De(e,ia,l),l!==u.cache&&Hi(e,[ia],n,!0),zl(),l=i.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:i.cache},e.updateQueue.baseState=u,e.memoizedState=u,e.flags&256){e=hs(a,e,l,n);break a}else if(l!==t){t=Xa(Error(b(424)),e),Yl(t),e=hs(a,e,l,n);break a}else{switch(a=e.stateNode.containerInfo,a.nodeType){case 9:a=a.body;break;default:a=a.nodeName==="HTML"?a.ownerDocument.body:a}for(aa=Wa(a.firstChild),ba=e,Y=!0,tn=null,ae=!0,n=Rr(e,null,l,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(et(),l===t){e=be(a,e,n);break a}ha(a,e,l,n)}e=e.child}return e;case 26:return Yt(a,e),a===null?(n=xs(e.type,null,e.pendingProps,null))?e.memoizedState=n:Y||(n=e.type,a=e.pendingProps,l=hu(qe.current).createElement(n),l[ya]=e,l[ja]=a,pa(l,n,a),fa(l),e.stateNode=l):e.memoizedState=xs(e.type,a.memoizedProps,e.pendingProps,a.memoizedState),null;case 27:return Mi(e),a===null&&Y&&(l=e.stateNode=Nd(e.type,e.pendingProps,qe.current),ba=e,ae=!0,t=aa,we(e.type)?(fo=t,aa=Wa(l.firstChild)):aa=t),ha(a,e,e.pendingProps.children,n),Yt(a,e),a===null&&(e.flags|=4194304),e.child;case 5:return a===null&&Y&&((t=l=aa)&&(l=fv(l,e.type,e.pendingProps,ae),l!==null?(e.stateNode=l,ba=e,aa=Wa(l.firstChild),ae=!1,t=!0):t=!1),t||sn(e)),Mi(e),t=e.type,u=e.pendingProps,i=a!==null?a.memoizedProps:null,l=u.children,oo(t,u)?l=null:i!==null&&oo(t,i)&&(e.flags|=32),e.memoizedState!==null&&(t=Qo(a,e,Dh,null,null,n),Zl._currentValue=t),Yt(a,e),ha(a,e,l,n),e.child;case 6:return a===null&&Y&&((a=n=aa)&&(n=rv(n,e.pendingProps,ae),n!==null?(e.stateNode=n,ba=e,aa=null,a=!0):a=!1),a||sn(e)),null;case 13:return Kr(a,e,n);case 4:return Zt(e,e.stateNode.containerInfo),l=e.pendingProps,a===null?e.child=Wn(e,null,l,n):ha(a,e,l,n),e.child;case 11:return ss(a,e,e.type,e.pendingProps,n);case 7:return ha(a,e,e.pendingProps,n),e.child;case 8:return ha(a,e,e.pendingProps.children,n),e.child;case 12:return ha(a,e,e.pendingProps.children,n),e.child;case 10:return l=e.pendingProps,De(e,e.type,l.value),ha(a,e,l.children,n),e.child;case 9:return t=e.type._context,l=e.pendingProps.children,fn(e),t=ga(t),l=l(t),e.flags|=1,ha(a,e,l,n),e.child;case 14:return fs(a,e,e.type,e.pendingProps,n);case 15:return Yr(a,e,e.type,e.pendingProps,n);case 19:return Lr(a,e,n);case 31:return l=e.pendingProps,n=e.mode,l={mode:l.mode,children:l.children},a===null?(n=ou(l,n),n.ref=e.ref,e.child=n,n.return=e,e=n):(n=pe(a.child,l),n.ref=e.ref,e.child=n,n.return=e,e=n),e;case 22:return kr(a,e,n);case 24:return fn(e),l=ga(ia),a===null?(t=Yo(),t===null&&(t=V,u=Ho(),t.pooledCache=u,u.refCount++,u!==null&&(t.pooledCacheLanes|=n),t=u),e.memoizedState={parent:l,cache:t},ko(e),De(e,ia,t)):(a.lanes&n&&(Ki(a,e),Dl(e,null,null,n),zl()),t=a.memoizedState,u=e.memoizedState,t.parent!==l?(t={parent:l,cache:l},e.memoizedState=t,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=t),De(e,ia,l)):(l=u.cache,De(e,ia,l),l!==t.cache&&Hi(e,[ia],n,!0))),ha(a,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(b(156,e.tag))}function ce(a){a.flags|=4}function ps(a,e){if(e.type!=="stylesheet"||e.state.loading&4)a.flags&=-16777217;else if(a.flags|=16777216,!xd(e)){if(e=Va.current,e!==null&&((B&4194048)===B?te!==null:(B&62914560)!==B&&!(B&536870912)||e!==te))throw Ml=ki,wf;a.flags|=8192}}function At(a,e){e!==null&&(a.flags|=4),a.flags&16384&&(e=a.tag!==22?vf():536870912,a.lanes|=e,$n|=e)}function ml(a,e){if(!Y)switch(a.tailMode){case"hidden":e=a.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?a.tail=null:n.sibling=null;break;case"collapsed":n=a.tail;for(var l=null;n!==null;)n.alternate!==null&&(l=n),n=n.sibling;l===null?e||a.tail===null?a.tail=null:a.tail.sibling=null:l.sibling=null}}function I(a){var e=a.alternate!==null&&a.alternate.child===a.child,n=0,l=0;if(e)for(var t=a.child;t!==null;)n|=t.lanes|t.childLanes,l|=t.subtreeFlags&65011712,l|=t.flags&65011712,t.return=a,t=t.sibling;else for(t=a.child;t!==null;)n|=t.lanes|t.childLanes,l|=t.subtreeFlags,l|=t.flags,t.return=a,t=t.sibling;return a.subtreeFlags|=l,a.childLanes=n,e}function Bh(a,e,n){var l=e.pendingProps;switch(Bo(e),e.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return I(e),null;case 1:return I(e),null;case 3:return n=e.stateNode,l=null,a!==null&&(l=a.memoizedState.cache),e.memoizedState.cache!==l&&(e.flags|=2048),ye(ia),Xn(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(a===null||a.child===null)&&(rl(e)?ce(e):a===null||a.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,Vc())),I(e),null;case 26:return n=e.memoizedState,a===null?(ce(e),n!==null?(I(e),ps(e,n)):(I(e),e.flags&=-16777217)):n?n!==a.memoizedState?(ce(e),I(e),ps(e,n)):(I(e),e.flags&=-16777217):(a.memoizedProps!==l&&ce(e),I(e),e.flags&=-16777217),null;case 27:Vt(e),n=qe.current;var t=e.type;if(a!==null&&e.stateNode!=null)a.memoizedProps!==l&&ce(e);else{if(!l){if(e.stateNode===null)throw Error(b(166));return I(e),null}a=ne.current,rl(e)?Xc(e):(a=Nd(t,l,n),e.stateNode=a,ce(e))}return I(e),null;case 5:if(Vt(e),n=e.type,a!==null&&e.stateNode!=null)a.memoizedProps!==l&&ce(e);else{if(!l){if(e.stateNode===null)throw Error(b(166));return I(e),null}if(a=ne.current,rl(e))Xc(e);else{switch(t=hu(qe.current),a){case 1:a=t.createElementNS("http://www.w3.org/2000/svg",n);break;case 2:a=t.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;default:switch(n){case"svg":a=t.createElementNS("http://www.w3.org/2000/svg",n);break;case"math":a=t.createElementNS("http://www.w3.org/1998/Math/MathML",n);break;case"script":a=t.createElement("div"),a.innerHTML="<script><\/script>",a=a.removeChild(a.firstChild);break;case"select":a=typeof l.is=="string"?t.createElement("select",{is:l.is}):t.createElement("select"),l.multiple?a.multiple=!0:l.size&&(a.size=l.size);break;default:a=typeof l.is=="string"?t.createElement(n,{is:l.is}):t.createElement(n)}}a[ya]=e,a[ja]=l;a:for(t=e.child;t!==null;){if(t.tag===5||t.tag===6)a.appendChild(t.stateNode);else if(t.tag!==4&&t.tag!==27&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;t=t.return}t.sibling.return=t.return,t=t.sibling}e.stateNode=a;a:switch(pa(a,n,l),n){case"button":case"input":case"select":case"textarea":a=!!l.autoFocus;break a;case"img":a=!0;break a;default:a=!1}a&&ce(e)}}return I(e),e.flags&=-16777217,null;case 6:if(a&&e.stateNode!=null)a.memoizedProps!==l&&ce(e);else{if(typeof l!="string"&&e.stateNode===null)throw Error(b(166));if(a=qe.current,rl(e)){if(a=e.stateNode,n=e.memoizedProps,l=null,t=ba,t!==null)switch(t.tag){case 27:case 5:l=t.memoizedProps}a[ya]=e,a=!!(a.nodeValue===n||l!==null&&l.suppressHydrationWarning===!0||jd(a.nodeValue,n)),a||sn(e)}else a=hu(a).createTextNode(l),a[ya]=e,e.stateNode=a}return I(e),null;case 13:if(l=e.memoizedState,a===null||a.memoizedState!==null&&a.memoizedState.dehydrated!==null){if(t=rl(e),l!==null&&l.dehydrated!==null){if(a===null){if(!t)throw Error(b(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(b(317));t[ya]=e}else et(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;I(e),t=!1}else t=Vc(),a!==null&&a.memoizedState!==null&&(a.memoizedState.hydrationErrors=t),t=!0;if(!t)return e.flags&256?(ve(e),e):(ve(e),null)}if(ve(e),e.flags&128)return e.lanes=n,e;if(n=l!==null,a=a!==null&&a.memoizedState!==null,n){l=e.child,t=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(t=l.alternate.memoizedState.cachePool.pool);var u=null;l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),u!==t&&(l.flags|=2048)}return n!==a&&n&&(e.child.flags|=8192),At(e,e.updateQueue),I(e),null;case 4:return Xn(),a===null&&cc(e.stateNode.containerInfo),I(e),null;case 10:return ye(e.type),I(e),null;case 19:if(da(oa),t=e.memoizedState,t===null)return I(e),null;if(l=(e.flags&128)!==0,u=t.rendering,u===null)if(l)ml(t,!1);else{if(ea!==0||a!==null&&a.flags&128)for(a=e.child;a!==null;){if(u=tu(a),u!==null){for(e.flags|=128,ml(t,!1),a=u.updateQueue,e.updateQueue=a,At(e,a),e.subtreeFlags=0,a=n,n=e.child;n!==null;)Xf(n,a),n=n.sibling;return P(oa,oa.current&1|2),e.child}a=a.sibling}t.tail!==null&&le()>su&&(e.flags|=128,l=!0,ml(t,!1),e.lanes=4194304)}else{if(!l)if(a=tu(u),a!==null){if(e.flags|=128,l=!0,a=a.updateQueue,e.updateQueue=a,At(e,a),ml(t,!0),t.tail===null&&t.tailMode==="hidden"&&!u.alternate&&!Y)return I(e),null}else 2*le()-t.renderingStartTime>su&&n!==536870912&&(e.flags|=128,l=!0,ml(t,!1),e.lanes=4194304);t.isBackwards?(u.sibling=e.child,e.child=u):(a=t.last,a!==null?a.sibling=u:e.child=u,t.last=u)}return t.tail!==null?(e=t.tail,t.rendering=e,t.tail=e.sibling,t.renderingStartTime=le(),e.sibling=null,a=oa.current,P(oa,l?a&1|2:a&1),e):(I(e),null);case 22:case 23:return ve(e),Ko(),l=e.memoizedState!==null,a!==null?a.memoizedState!==null!==l&&(e.flags|=8192):l&&(e.flags|=8192),l?n&536870912&&!(e.flags&128)&&(I(e),e.subtreeFlags&6&&(e.flags|=8192)):I(e),n=e.updateQueue,n!==null&&At(e,n.retryQueue),n=null,a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),l=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(l=e.memoizedState.cachePool.pool),l!==n&&(e.flags|=2048),a!==null&&da(un),null;case 24:return n=null,a!==null&&(n=a.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),ye(ia),I(e),null;case 25:return null;case 30:return null}throw Error(b(156,e.tag))}function Hh(a,e){switch(Bo(e),e.tag){case 1:return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 3:return ye(ia),Xn(),a=e.flags,a&65536&&!(a&128)?(e.flags=a&-65537|128,e):null;case 26:case 27:case 5:return Vt(e),null;case 13:if(ve(e),a=e.memoizedState,a!==null&&a.dehydrated!==null){if(e.alternate===null)throw Error(b(340));et()}return a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 19:return da(oa),null;case 4:return Xn(),null;case 10:return ye(e.type),null;case 22:case 23:return ve(e),Ko(),a!==null&&da(un),a=e.flags,a&65536?(e.flags=a&-65537|128,e):null;case 24:return ye(ia),null;case 25:return null;default:return null}}function Xr(a,e){switch(Bo(e),e.tag){case 3:ye(ia),Xn();break;case 26:case 27:case 5:Vt(e);break;case 4:Xn();break;case 13:ve(e);break;case 19:da(oa);break;case 10:ye(e.type);break;case 22:case 23:ve(e),Ko(),a!==null&&da(un);break;case 24:ye(ia)}}function ot(a,e){try{var n=e.updateQueue,l=n!==null?n.lastEffect:null;if(l!==null){var t=l.next;n=t;do{if((n.tag&a)===a){l=void 0;var u=n.create,i=n.inst;l=u(),i.destroy=l}n=n.next}while(n!==t)}}catch(o){Z(e,e.return,o)}}function Ze(a,e,n){try{var l=e.updateQueue,t=l!==null?l.lastEffect:null;if(t!==null){var u=t.next;l=u;do{if((l.tag&a)===a){var i=l.inst,o=i.destroy;if(o!==void 0){i.destroy=void 0,t=e;var c=n,r=o;try{r()}catch(p){Z(t,c,p)}}}l=l.next}while(l!==u)}}catch(p){Z(e,e.return,p)}}function Zr(a){var e=a.updateQueue;if(e!==null){var n=a.stateNode;try{$f(e,n)}catch(l){Z(a,a.return,l)}}}function Vr(a,e,n){n.props=dn(a.type,a.memoizedProps),n.state=a.memoizedState;try{n.componentWillUnmount()}catch(l){Z(a,e,l)}}function Ul(a,e){try{var n=a.ref;if(n!==null){switch(a.tag){case 26:case 27:case 5:var l=a.stateNode;break;case 30:l=a.stateNode;break;default:l=a.stateNode}typeof n=="function"?a.refCleanup=n(l):n.current=l}}catch(t){Z(a,e,t)}}function ee(a,e){var n=a.ref,l=a.refCleanup;if(n!==null)if(typeof l=="function")try{l()}catch(t){Z(a,e,t)}finally{a.refCleanup=null,a=a.alternate,a!=null&&(a.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(t){Z(a,e,t)}else n.current=null}function Jr(a){var e=a.type,n=a.memoizedProps,l=a.stateNode;try{a:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&l.focus();break a;case"img":n.src?l.src=n.src:n.srcSet&&(l.srcset=n.srcSet)}}catch(t){Z(a,a.return,t)}}function oi(a,e,n){try{var l=a.stateNode;uv(l,a.type,n,e),l[ja]=e}catch(t){Z(a,a.return,t)}}function wr(a){return a.tag===5||a.tag===3||a.tag===26||a.tag===27&&we(a.type)||a.tag===4}function ci(a){a:for(;;){for(;a.sibling===null;){if(a.return===null||wr(a.return))return null;a=a.return}for(a.sibling.return=a.return,a=a.sibling;a.tag!==5&&a.tag!==6&&a.tag!==18;){if(a.tag===27&&we(a.type)||a.flags&2||a.child===null||a.tag===4)continue a;a.child.return=a,a=a.child}if(!(a.flags&2))return a.stateNode}}function $i(a,e,n){var l=a.tag;if(l===5||l===6)a=a.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(a,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(a),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=qu));else if(l!==4&&(l===27&&we(a.type)&&(n=a.stateNode,e=null),a=a.child,a!==null))for($i(a,e,n),a=a.sibling;a!==null;)$i(a,e,n),a=a.sibling}function cu(a,e,n){var l=a.tag;if(l===5||l===6)a=a.stateNode,e?n.insertBefore(a,e):n.appendChild(a);else if(l!==4&&(l===27&&we(a.type)&&(n=a.stateNode),a=a.child,a!==null))for(cu(a,e,n),a=a.sibling;a!==null;)cu(a,e,n),a=a.sibling}function Fr(a){var e=a.stateNode,n=a.memoizedProps;try{for(var l=a.type,t=e.attributes;t.length;)e.removeAttributeNode(t[0]);pa(e,l,n),e[ya]=a,e[ja]=n}catch(u){Z(a,a.return,u)}}var fe=!1,la=!1,si=!1,ys=typeof WeakSet=="function"?WeakSet:Set,sa=null;function Yh(a,e){if(a=a.containerInfo,uo=gu,a=qf(a),xo(a)){if("selectionStart"in a)var n={start:a.selectionStart,end:a.selectionEnd};else a:{n=(n=a.ownerDocument)&&n.defaultView||window;var l=n.getSelection&&n.getSelection();if(l&&l.rangeCount!==0){n=l.anchorNode;var t=l.anchorOffset,u=l.focusNode;l=l.focusOffset;try{n.nodeType,u.nodeType}catch{n=null;break a}var i=0,o=-1,c=-1,r=0,p=0,y=a,d=null;e:for(;;){for(var h;y!==n||t!==0&&y.nodeType!==3||(o=i+t),y!==u||l!==0&&y.nodeType!==3||(c=i+l),y.nodeType===3&&(i+=y.nodeValue.length),(h=y.firstChild)!==null;)d=y,y=h;for(;;){if(y===a)break e;if(d===n&&++r===t&&(o=i),d===u&&++p===l&&(c=i),(h=y.nextSibling)!==null)break;y=d,d=y.parentNode}y=h}n=o===-1||c===-1?null:{start:o,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(io={focusedElem:a,selectionRange:n},gu=!1,sa=e;sa!==null;)if(e=sa,a=e.child,(e.subtreeFlags&1024)!==0&&a!==null)a.return=e,sa=a;else for(;sa!==null;){switch(e=sa,u=e.alternate,a=e.flags,e.tag){case 0:break;case 11:case 15:break;case 1:if(a&1024&&u!==null){a=void 0,n=e,t=u.memoizedProps,u=u.memoizedState,l=n.stateNode;try{var M=dn(n.type,t,n.elementType===n.type);a=l.getSnapshotBeforeUpdate(M,u),l.__reactInternalSnapshotBeforeUpdate=a}catch(j){Z(n,n.return,j)}}break;case 3:if(a&1024){if(a=e.stateNode.containerInfo,n=a.nodeType,n===9)co(a);else if(n===1)switch(a.nodeName){case"HEAD":case"HTML":case"BODY":co(a);break;default:a.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(a&1024)throw Error(b(163))}if(a=e.sibling,a!==null){a.return=e.return,sa=a;break}sa=e.return}}function Wr(a,e,n){var l=n.flags;switch(n.tag){case 0:case 11:case 15:Ee(a,n),l&4&&ot(5,n);break;case 1:if(Ee(a,n),l&4)if(a=n.stateNode,e===null)try{a.componentDidMount()}catch(i){Z(n,n.return,i)}else{var t=dn(n.type,e.memoizedProps);e=e.memoizedState;try{a.componentDidUpdate(t,e,a.__reactInternalSnapshotBeforeUpdate)}catch(i){Z(n,n.return,i)}}l&64&&Zr(n),l&512&&Ul(n,n.return);break;case 3:if(Ee(a,n),l&64&&(a=n.updateQueue,a!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{$f(a,e)}catch(i){Z(n,n.return,i)}}break;case 27:e===null&&l&4&&Fr(n);case 26:case 5:Ee(a,n),e===null&&l&4&&Jr(n),l&512&&Ul(n,n.return);break;case 12:Ee(a,n);break;case 13:Ee(a,n),l&4&&Ir(a,n),l&64&&(a=n.memoizedState,a!==null&&(a=a.dehydrated,a!==null&&(n=wh.bind(null,n),dv(a,n))));break;case 22:if(l=n.memoizedState!==null||fe,!l){e=e!==null&&e.memoizedState!==null||la,t=fe;var u=la;fe=l,(la=e)&&!u?Me(a,n,(n.subtreeFlags&8772)!==0):Ee(a,n),fe=t,la=u}break;case 30:break;default:Ee(a,n)}}function $r(a){var e=a.alternate;e!==null&&(a.alternate=null,$r(e)),a.child=null,a.deletions=null,a.sibling=null,a.tag===5&&(e=a.stateNode,e!==null&&jo(e)),a.stateNode=null,a.return=null,a.dependencies=null,a.memoizedProps=null,a.memoizedState=null,a.pendingProps=null,a.stateNode=null,a.updateQueue=null}var W=null,Ea=!1;function se(a,e,n){for(n=n.child;n!==null;)Pr(a,e,n),n=n.sibling}function Pr(a,e,n){if(_a&&typeof _a.onCommitFiberUnmount=="function")try{_a.onCommitFiberUnmount(Wl,n)}catch{}switch(n.tag){case 26:la||ee(n,e),se(a,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:la||ee(n,e);var l=W,t=Ea;we(n.type)&&(W=n.stateNode,Ea=!1),se(a,e,n),_l(n.stateNode),W=l,Ea=t;break;case 5:la||ee(n,e);case 6:if(l=W,t=Ea,W=null,se(a,e,n),W=l,Ea=t,W!==null)if(Ea)try{(W.nodeType===9?W.body:W.nodeName==="HTML"?W.ownerDocument.body:W).removeChild(n.stateNode)}catch(u){Z(n,e,u)}else try{W.removeChild(n.stateNode)}catch(u){Z(n,e,u)}break;case 18:W!==null&&(Ea?(a=W,Ns(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.stateNode),wl(a)):Ns(W,n.stateNode));break;case 4:l=W,t=Ea,W=n.stateNode.containerInfo,Ea=!0,se(a,e,n),W=l,Ea=t;break;case 0:case 11:case 14:case 15:la||Ze(2,n,e),la||Ze(4,n,e),se(a,e,n);break;case 1:la||(ee(n,e),l=n.stateNode,typeof l.componentWillUnmount=="function"&&Vr(n,e,l)),se(a,e,n);break;case 21:se(a,e,n);break;case 22:la=(l=la)||n.memoizedState!==null,se(a,e,n),la=l;break;default:se(a,e,n)}}function Ir(a,e){if(e.memoizedState===null&&(a=e.alternate,a!==null&&(a=a.memoizedState,a!==null&&(a=a.dehydrated,a!==null))))try{wl(a)}catch(n){Z(e,e.return,n)}}function kh(a){switch(a.tag){case 13:case 19:var e=a.stateNode;return e===null&&(e=a.stateNode=new ys),e;case 22:return a=a.stateNode,e=a._retryCache,e===null&&(e=a._retryCache=new ys),e;default:throw Error(b(435,a.tag))}}function fi(a,e){var n=kh(a);e.forEach(function(l){var t=Fh.bind(null,a,l);n.has(l)||(n.add(l),l.then(t,t))})}function Na(a,e){var n=e.deletions;if(n!==null)for(var l=0;l<n.length;l++){var t=n[l],u=a,i=e,o=i;a:for(;o!==null;){switch(o.tag){case 27:if(we(o.type)){W=o.stateNode,Ea=!1;break a}break;case 5:W=o.stateNode,Ea=!1;break a;case 3:case 4:W=o.stateNode.containerInfo,Ea=!0;break a}o=o.return}if(W===null)throw Error(b(160));Pr(u,i,t),W=null,Ea=!1,u=t.alternate,u!==null&&(u.return=null),t.return=null}if(e.subtreeFlags&13878)for(e=e.child;e!==null;)ad(e,a),e=e.sibling}var Fa=null;function ad(a,e){var n=a.alternate,l=a.flags;switch(a.tag){case 0:case 11:case 14:case 15:Na(e,a),Ua(a),l&4&&(Ze(3,a,a.return),ot(3,a),Ze(5,a,a.return));break;case 1:Na(e,a),Ua(a),l&512&&(la||n===null||ee(n,n.return)),l&64&&fe&&(a=a.updateQueue,a!==null&&(l=a.callbacks,l!==null&&(n=a.shared.hiddenCallbacks,a.shared.hiddenCallbacks=n===null?l:n.concat(l))));break;case 26:var t=Fa;if(Na(e,a),Ua(a),l&512&&(la||n===null||ee(n,n.return)),l&4){var u=n!==null?n.memoizedState:null;if(l=a.memoizedState,n===null)if(l===null)if(a.stateNode===null){a:{l=a.type,n=a.memoizedProps,t=t.ownerDocument||t;e:switch(l){case"title":u=t.getElementsByTagName("title")[0],(!u||u[Il]||u[ya]||u.namespaceURI==="http://www.w3.org/2000/svg"||u.hasAttribute("itemprop"))&&(u=t.createElement(l),t.head.insertBefore(u,t.querySelector("head > title"))),pa(u,l,n),u[ya]=a,fa(u),l=u;break a;case"link":var i=_s("link","href",t).get(l+(n.href||""));if(i){for(var o=0;o<i.length;o++)if(u=i[o],u.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&u.getAttribute("rel")===(n.rel==null?null:n.rel)&&u.getAttribute("title")===(n.title==null?null:n.title)&&u.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){i.splice(o,1);break e}}u=t.createElement(l),pa(u,l,n),t.head.appendChild(u);break;case"meta":if(i=_s("meta","content",t).get(l+(n.content||""))){for(o=0;o<i.length;o++)if(u=i[o],u.getAttribute("content")===(n.content==null?null:""+n.content)&&u.getAttribute("name")===(n.name==null?null:n.name)&&u.getAttribute("property")===(n.property==null?null:n.property)&&u.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&u.getAttribute("charset")===(n.charSet==null?null:n.charSet)){i.splice(o,1);break e}}u=t.createElement(l),pa(u,l,n),t.head.appendChild(u);break;default:throw Error(b(468,l))}u[ya]=a,fa(u),l=u}a.stateNode=l}else Gs(t,a.type,a.stateNode);else a.stateNode=Cs(t,l,a.memoizedProps);else u!==l?(u===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):u.count--,l===null?Gs(t,a.type,a.stateNode):Cs(t,l,a.memoizedProps)):l===null&&a.stateNode!==null&&oi(a,a.memoizedProps,n.memoizedProps)}break;case 27:Na(e,a),Ua(a),l&512&&(la||n===null||ee(n,n.return)),n!==null&&l&4&&oi(a,a.memoizedProps,n.memoizedProps);break;case 5:if(Na(e,a),Ua(a),l&512&&(la||n===null||ee(n,n.return)),a.flags&32){t=a.stateNode;try{Vn(t,"")}catch(h){Z(a,a.return,h)}}l&4&&a.stateNode!=null&&(t=a.memoizedProps,oi(a,t,n!==null?n.memoizedProps:t)),l&1024&&(si=!0);break;case 6:if(Na(e,a),Ua(a),l&4){if(a.stateNode===null)throw Error(b(162));l=a.memoizedProps,n=a.stateNode;try{n.nodeValue=l}catch(h){Z(a,a.return,h)}}break;case 3:if(Lt=null,t=Fa,Fa=vu(e.containerInfo),Na(e,a),Fa=t,Ua(a),l&4&&n!==null&&n.memoizedState.isDehydrated)try{wl(e.containerInfo)}catch(h){Z(a,a.return,h)}si&&(si=!1,ed(a));break;case 4:l=Fa,Fa=vu(a.stateNode.containerInfo),Na(e,a),Ua(a),Fa=l;break;case 12:Na(e,a),Ua(a);break;case 13:Na(e,a),Ua(a),a.child.flags&8192&&a.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(uc=le()),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,fi(a,l)));break;case 22:t=a.memoizedState!==null;var c=n!==null&&n.memoizedState!==null,r=fe,p=la;if(fe=r||t,la=p||c,Na(e,a),la=p,fe=r,Ua(a),l&8192)a:for(e=a.stateNode,e._visibility=t?e._visibility&-2:e._visibility|1,t&&(n===null||c||fe||la||an(a)),n=null,e=a;;){if(e.tag===5||e.tag===26){if(n===null){c=n=e;try{if(u=c.stateNode,t)i=u.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none";else{o=c.stateNode;var y=c.memoizedProps.style,d=y!=null&&y.hasOwnProperty("display")?y.display:null;o.style.display=d==null||typeof d=="boolean"?"":(""+d).trim()}}catch(h){Z(c,c.return,h)}}}else if(e.tag===6){if(n===null){c=e;try{c.stateNode.nodeValue=t?"":c.memoizedProps}catch(h){Z(c,c.return,h)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===a)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break a;for(;e.sibling===null;){if(e.return===null||e.return===a)break a;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}l&4&&(l=a.updateQueue,l!==null&&(n=l.retryQueue,n!==null&&(l.retryQueue=null,fi(a,n))));break;case 19:Na(e,a),Ua(a),l&4&&(l=a.updateQueue,l!==null&&(a.updateQueue=null,fi(a,l)));break;case 30:break;case 21:break;default:Na(e,a),Ua(a)}}function Ua(a){var e=a.flags;if(e&2){try{for(var n,l=a.return;l!==null;){if(wr(l)){n=l;break}l=l.return}if(n==null)throw Error(b(160));switch(n.tag){case 27:var t=n.stateNode,u=ci(a);cu(a,u,t);break;case 5:var i=n.stateNode;n.flags&32&&(Vn(i,""),n.flags&=-33);var o=ci(a);cu(a,o,i);break;case 3:case 4:var c=n.stateNode.containerInfo,r=ci(a);$i(a,r,c);break;default:throw Error(b(161))}}catch(p){Z(a,a.return,p)}a.flags&=-3}e&4096&&(a.flags&=-4097)}function ed(a){if(a.subtreeFlags&1024)for(a=a.child;a!==null;){var e=a;ed(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),a=a.sibling}}function Ee(a,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)Wr(a,e.alternate,e),e=e.sibling}function an(a){for(a=a.child;a!==null;){var e=a;switch(e.tag){case 0:case 11:case 14:case 15:Ze(4,e,e.return),an(e);break;case 1:ee(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&Vr(e,e.return,n),an(e);break;case 27:_l(e.stateNode);case 26:case 5:ee(e,e.return),an(e);break;case 22:e.memoizedState===null&&an(e);break;case 30:an(e);break;default:an(e)}a=a.sibling}}function Me(a,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var l=e.alternate,t=a,u=e,i=u.flags;switch(u.tag){case 0:case 11:case 15:Me(t,u,n),ot(4,u);break;case 1:if(Me(t,u,n),l=u,t=l.stateNode,typeof t.componentDidMount=="function")try{t.componentDidMount()}catch(r){Z(l,l.return,r)}if(l=u,t=l.updateQueue,t!==null){var o=l.stateNode;try{var c=t.shared.hiddenCallbacks;if(c!==null)for(t.shared.hiddenCallbacks=null,t=0;t<c.length;t++)Wf(c[t],o)}catch(r){Z(l,l.return,r)}}n&&i&64&&Zr(u),Ul(u,u.return);break;case 27:Fr(u);case 26:case 5:Me(t,u,n),n&&l===null&&i&4&&Jr(u),Ul(u,u.return);break;case 12:Me(t,u,n);break;case 13:Me(t,u,n),n&&i&4&&Ir(t,u);break;case 22:u.memoizedState===null&&Me(t,u,n),Ul(u,u.return);break;case 30:break;default:Me(t,u,n)}e=e.sibling}}function ec(a,e){var n=null;a!==null&&a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(n=a.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==n&&(a!=null&&a.refCount++,n!=null&&lt(n))}function nc(a,e){a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&lt(a))}function Ia(a,e,n,l){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)nd(a,e,n,l),e=e.sibling}function nd(a,e,n,l){var t=e.flags;switch(e.tag){case 0:case 11:case 15:Ia(a,e,n,l),t&2048&&ot(9,e);break;case 1:Ia(a,e,n,l);break;case 3:Ia(a,e,n,l),t&2048&&(a=null,e.alternate!==null&&(a=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==a&&(e.refCount++,a!=null&&lt(a)));break;case 12:if(t&2048){Ia(a,e,n,l),a=e.stateNode;try{var u=e.memoizedProps,i=u.id,o=u.onPostCommit;typeof o=="function"&&o(i,e.alternate===null?"mount":"update",a.passiveEffectDuration,-0)}catch(c){Z(e,e.return,c)}}else Ia(a,e,n,l);break;case 13:Ia(a,e,n,l);break;case 23:break;case 22:u=e.stateNode,i=e.alternate,e.memoizedState!==null?u._visibility&2?Ia(a,e,n,l):Rl(a,e):u._visibility&2?Ia(a,e,n,l):(u._visibility|=2,Tn(a,e,n,l,(e.subtreeFlags&10256)!==0)),t&2048&&ec(i,e);break;case 24:Ia(a,e,n,l),t&2048&&nc(e.alternate,e);break;default:Ia(a,e,n,l)}}function Tn(a,e,n,l,t){for(t=t&&(e.subtreeFlags&10256)!==0,e=e.child;e!==null;){var u=a,i=e,o=n,c=l,r=i.flags;switch(i.tag){case 0:case 11:case 15:Tn(u,i,o,c,t),ot(8,i);break;case 23:break;case 22:var p=i.stateNode;i.memoizedState!==null?p._visibility&2?Tn(u,i,o,c,t):Rl(u,i):(p._visibility|=2,Tn(u,i,o,c,t)),t&&r&2048&&ec(i.alternate,i);break;case 24:Tn(u,i,o,c,t),t&&r&2048&&nc(i.alternate,i);break;default:Tn(u,i,o,c,t)}e=e.sibling}}function Rl(a,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=a,l=e,t=l.flags;switch(l.tag){case 22:Rl(n,l),t&2048&&ec(l.alternate,l);break;case 24:Rl(n,l),t&2048&&nc(l.alternate,l);break;default:Rl(n,l)}e=e.sibling}}var Sl=8192;function gn(a){if(a.subtreeFlags&Sl)for(a=a.child;a!==null;)ld(a),a=a.sibling}function ld(a){switch(a.tag){case 26:gn(a),a.flags&Sl&&a.memoizedState!==null&&Mv(Fa,a.memoizedState,a.memoizedProps);break;case 5:gn(a);break;case 3:case 4:var e=Fa;Fa=vu(a.stateNode.containerInfo),gn(a),Fa=e;break;case 22:a.memoizedState===null&&(e=a.alternate,e!==null&&e.memoizedState!==null?(e=Sl,Sl=16777216,gn(a),Sl=e):gn(a));break;default:gn(a)}}function td(a){var e=a.alternate;if(e!==null&&(a=e.child,a!==null)){e.child=null;do e=a.sibling,a.sibling=null,a=e;while(a!==null)}}function hl(a){var e=a.deletions;if(a.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var l=e[n];sa=l,id(l,a)}td(a)}if(a.subtreeFlags&10256)for(a=a.child;a!==null;)ud(a),a=a.sibling}function ud(a){switch(a.tag){case 0:case 11:case 15:hl(a),a.flags&2048&&Ze(9,a,a.return);break;case 3:hl(a);break;case 12:hl(a);break;case 22:var e=a.stateNode;a.memoizedState!==null&&e._visibility&2&&(a.return===null||a.return.tag!==13)?(e._visibility&=-3,kt(a)):hl(a);break;default:hl(a)}}function kt(a){var e=a.deletions;if(a.flags&16){if(e!==null)for(var n=0;n<e.length;n++){var l=e[n];sa=l,id(l,a)}td(a)}for(a=a.child;a!==null;){switch(e=a,e.tag){case 0:case 11:case 15:Ze(8,e,e.return),kt(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,kt(e));break;default:kt(e)}a=a.sibling}}function id(a,e){for(;sa!==null;){var n=sa;switch(n.tag){case 0:case 11:case 15:Ze(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var l=n.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:lt(n.memoizedState.cache)}if(l=n.child,l!==null)l.return=n,sa=l;else a:for(n=a;sa!==null;){l=sa;var t=l.sibling,u=l.return;if($r(l),l===n){sa=null;break a}if(t!==null){t.return=u,sa=t;break a}sa=u}}}var Kh={getCacheForType:function(a){var e=ga(ia),n=e.data.get(a);return n===void 0&&(n=a(),e.data.set(a,n)),n}},Lh=typeof WeakMap=="function"?WeakMap:Map,L=0,V=null,q=null,B=0,K=0,xa=null,_e=!1,ul=!1,lc=!1,Oe=0,ea=0,Ve=0,on=0,tc=0,Za=0,$n=0,xl=null,Ma=null,Pi=!1,uc=0,su=1/0,fu=null,Ye=null,va=0,ke=null,Pn=null,Qn=0,Ii=0,ao=null,od=null,Cl=0,eo=null;function qa(){if(L&2&&B!==0)return B&-B;if(z.T!==null){var a=Jn;return a!==0?a:oc()}return gf()}function cd(){Za===0&&(Za=!(B&536870912)||Y?hf():536870912);var a=Va.current;return a!==null&&(a.flags|=32),Za}function Ba(a,e,n){(a===V&&(K===2||K===9)||a.cancelPendingCommit!==null)&&(In(a,0),Ge(a,B,Za,!1)),Pl(a,n),(!(L&2)||a!==V)&&(a===V&&(!(L&2)&&(on|=n),ea===4&&Ge(a,B,Za,!1)),ie(a))}function sd(a,e,n){if(L&6)throw Error(b(327));var l=!n&&(e&124)===0&&(e&a.expiredLanes)===0||$l(a,e),t=l?Zh(a,e):ri(a,e,!0),u=l;do{if(t===0){ul&&!l&&Ge(a,e,0,!1);break}else{if(n=a.current.alternate,u&&!Qh(n)){t=ri(a,e,!1),u=!1;continue}if(t===2){if(u=e,a.errorRecoveryDisabledLanes&u)var i=0;else i=a.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){e=i;a:{var o=a;t=xl;var c=o.current.memoizedState.isDehydrated;if(c&&(In(o,i).flags|=256),i=ri(o,i,!1),i!==2){if(lc&&!c){o.errorRecoveryDisabledLanes|=u,on|=u,t=4;break a}u=Ma,Ma=t,u!==null&&(Ma===null?Ma=u:Ma.push.apply(Ma,u))}t=i}if(u=!1,t!==2)continue}}if(t===1){In(a,0),Ge(a,e,0,!0);break}a:{switch(l=a,u=t,u){case 0:case 1:throw Error(b(345));case 4:if((e&4194048)!==e)break;case 6:Ge(l,e,Za,!_e);break a;case 2:Ma=null;break;case 3:case 5:break;default:throw Error(b(329))}if((e&62914560)===e&&(t=uc+300-le(),10<t)){if(Ge(l,e,Za,!_e),Au(l,0,!0)!==0)break a;l.timeoutHandle=Dd(gs.bind(null,l,n,Ma,fu,Pi,e,Za,on,$n,_e,u,2,-0,0),t);break a}gs(l,n,Ma,fu,Pi,e,Za,on,$n,_e,u,0,-0,0)}}break}while(!0);ie(a)}function gs(a,e,n,l,t,u,i,o,c,r,p,y,d,h){if(a.timeoutHandle=-1,y=e.subtreeFlags,(y&8192||(y&16785408)===16785408)&&(Xl={stylesheets:null,count:0,unsuspend:Ev},ld(e),y=jv(),y!==null)){a.cancelPendingCommit=y(bs.bind(null,a,e,u,n,l,t,i,o,c,p,1,d,h)),Ge(a,u,i,!r);return}bs(a,e,u,n,l,t,i,o,c)}function Qh(a){for(var e=a;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var l=0;l<n.length;l++){var t=n[l],u=t.getSnapshot;t=t.value;try{if(!Ha(u(),t))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===a)break;for(;e.sibling===null;){if(e.return===null||e.return===a)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ge(a,e,n,l){e&=~tc,e&=~on,a.suspendedLanes|=e,a.pingedLanes&=~e,l&&(a.warmLanes|=e),l=a.expirationTimes;for(var t=e;0<t;){var u=31-Ga(t),i=1<<u;l[u]=-1,t&=~i}n!==0&&pf(a,n,e)}function Cu(){return L&6?!0:(ct(0),!1)}function ic(){if(q!==null){if(K===0)var a=q.return;else a=q,he=pn=null,Vo(a),Ln=null,Kl=0,a=q;for(;a!==null;)Xr(a.alternate,a),a=a.return;q=null}}function In(a,e){var n=a.timeoutHandle;n!==-1&&(a.timeoutHandle=-1,ov(n)),n=a.cancelPendingCommit,n!==null&&(a.cancelPendingCommit=null,n()),ic(),V=a,q=n=pe(a.current,null),B=e,K=0,xa=null,_e=!1,ul=$l(a,e),lc=!1,$n=Za=tc=on=Ve=ea=0,Ma=xl=null,Pi=!1,e&8&&(e|=e&32);var l=a.entangledLanes;if(l!==0)for(a=a.entanglements,l&=e;0<l;){var t=31-Ga(l),u=1<<t;e|=a[t],l&=~u}return Oe=e,zu(),n}function fd(a,e){C=null,z.H=lu,e===tt||e===Nu?(e=Wc(),K=3):e===wf?(e=Wc(),K=4):K=e===Hr?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,xa=e,q===null&&(ea=1,iu(a,Xa(e,a.current)))}function rd(){var a=z.H;return z.H=lu,a===null?lu:a}function dd(){var a=z.A;return z.A=Kh,a}function no(){ea=4,_e||(B&4194048)!==B&&Va.current!==null||(ul=!0),!(Ve&134217727)&&!(on&134217727)||V===null||Ge(V,B,Za,!1)}function ri(a,e,n){var l=L;L|=2;var t=rd(),u=dd();(V!==a||B!==e)&&(fu=null,In(a,e)),e=!1;var i=ea;a:do try{if(K!==0&&q!==null){var o=q,c=xa;switch(K){case 8:ic(),i=6;break a;case 3:case 2:case 9:case 6:Va.current===null&&(e=!0);var r=K;if(K=0,xa=null,Gn(a,o,c,r),n&&ul){i=0;break a}break;default:r=K,K=0,xa=null,Gn(a,o,c,r)}}Xh(),i=ea;break}catch(p){fd(a,p)}while(!0);return e&&a.shellSuspendCounter++,he=pn=null,L=l,z.H=t,z.A=u,q===null&&(V=null,B=0,zu()),i}function Xh(){for(;q!==null;)md(q)}function Zh(a,e){var n=L;L|=2;var l=rd(),t=dd();V!==a||B!==e?(fu=null,su=le()+500,In(a,e)):ul=$l(a,e);a:do try{if(K!==0&&q!==null){e=q;var u=xa;e:switch(K){case 1:K=0,xa=null,Gn(a,e,u,1);break;case 2:case 9:if(Fc(u)){K=0,xa=null,Ss(e);break}e=function(){K!==2&&K!==9||V!==a||(K=7),ie(a)},u.then(e,e);break a;case 3:K=7;break a;case 4:K=5;break a;case 7:Fc(u)?(K=0,xa=null,Ss(e)):(K=0,xa=null,Gn(a,e,u,7));break;case 5:var i=null;switch(q.tag){case 26:i=q.memoizedState;case 5:case 27:var o=q;if(!i||xd(i)){K=0,xa=null;var c=o.sibling;if(c!==null)q=c;else{var r=o.return;r!==null?(q=r,_u(r)):q=null}break e}}K=0,xa=null,Gn(a,e,u,5);break;case 6:K=0,xa=null,Gn(a,e,u,6);break;case 8:ic(),ea=6;break a;default:throw Error(b(462))}}Vh();break}catch(p){fd(a,p)}while(!0);return he=pn=null,z.H=l,z.A=t,L=n,q!==null?0:(V=null,B=0,zu(),ea)}function Vh(){for(;q!==null&&!hm();)md(q)}function md(a){var e=Qr(a.alternate,a,Oe);a.memoizedProps=a.pendingProps,e===null?_u(a):q=e}function Ss(a){var e=a,n=e.alternate;switch(e.tag){case 15:case 0:e=ds(n,e,e.pendingProps,e.type,void 0,B);break;case 11:e=ds(n,e,e.pendingProps,e.type.render,e.ref,B);break;case 5:Vo(e);default:Xr(n,e),e=q=Xf(e,Oe),e=Qr(n,e,Oe)}a.memoizedProps=a.pendingProps,e===null?_u(a):q=e}function Gn(a,e,n,l){he=pn=null,Vo(e),Ln=null,Kl=0;var t=e.return;try{if(Gh(a,t,e,n,B)){ea=1,iu(a,Xa(n,a.current)),q=null;return}}catch(u){if(t!==null)throw q=t,u;ea=1,iu(a,Xa(n,a.current)),q=null;return}e.flags&32768?(Y||l===1?a=!0:ul||B&536870912?a=!1:(_e=a=!0,(l===2||l===9||l===3||l===6)&&(l=Va.current,l!==null&&l.tag===13&&(l.flags|=16384))),hd(e,a)):_u(e)}function _u(a){var e=a;do{if(e.flags&32768){hd(e,_e);return}a=e.return;var n=Bh(e.alternate,e,Oe);if(n!==null){q=n;return}if(e=e.sibling,e!==null){q=e;return}q=e=a}while(e!==null);ea===0&&(ea=5)}function hd(a,e){do{var n=Hh(a.alternate,a);if(n!==null){n.flags&=32767,q=n;return}if(n=a.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(a=a.sibling,a!==null)){q=a;return}q=a=n}while(a!==null);ea=6,q=null}function bs(a,e,n,l,t,u,i,o,c){a.cancelPendingCommit=null;do Gu();while(va!==0);if(L&6)throw Error(b(327));if(e!==null){if(e===a.current)throw Error(b(177));if(u=e.lanes|e.childLanes,u|=Co,Em(a,n,u,i,o,c),a===V&&(q=V=null,B=0),Pn=e,ke=a,Qn=n,Ii=u,ao=t,od=l,e.subtreeFlags&10256||e.flags&10256?(a.callbackNode=null,a.callbackPriority=0,Wh(Jt,function(){return Sd(),null})):(a.callbackNode=null,a.callbackPriority=0),l=(e.flags&13878)!==0,e.subtreeFlags&13878||l){l=z.T,z.T=null,t=k.p,k.p=2,i=L,L|=4;try{Yh(a,e,n)}finally{L=i,k.p=t,z.T=l}}va=1,vd(),pd(),yd()}}function vd(){if(va===1){va=0;var a=ke,e=Pn,n=(e.flags&13878)!==0;if(e.subtreeFlags&13878||n){n=z.T,z.T=null;var l=k.p;k.p=2;var t=L;L|=4;try{ad(e,a);var u=io,i=qf(a.containerInfo),o=u.focusedElem,c=u.selectionRange;if(i!==o&&o&&o.ownerDocument&&Gf(o.ownerDocument.documentElement,o)){if(c!==null&&xo(o)){var r=c.start,p=c.end;if(p===void 0&&(p=r),"selectionStart"in o)o.selectionStart=r,o.selectionEnd=Math.min(p,o.value.length);else{var y=o.ownerDocument||document,d=y&&y.defaultView||window;if(d.getSelection){var h=d.getSelection(),M=o.textContent.length,j=Math.min(c.start,M),_=c.end===void 0?j:Math.min(c.end,M);!h.extend&&j>_&&(i=_,_=j,j=i);var f=Kc(o,j),s=Kc(o,_);if(f&&s&&(h.rangeCount!==1||h.anchorNode!==f.node||h.anchorOffset!==f.offset||h.focusNode!==s.node||h.focusOffset!==s.offset)){var m=y.createRange();m.setStart(f.node,f.offset),h.removeAllRanges(),j>_?(h.addRange(m),h.extend(s.node,s.offset)):(m.setEnd(s.node,s.offset),h.addRange(m))}}}}for(y=[],h=o;h=h.parentNode;)h.nodeType===1&&y.push({element:h,left:h.scrollLeft,top:h.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<y.length;o++){var g=y[o];g.element.scrollLeft=g.left,g.element.scrollTop=g.top}}gu=!!uo,io=uo=null}finally{L=t,k.p=l,z.T=n}}a.current=e,va=2}}function pd(){if(va===2){va=0;var a=ke,e=Pn,n=(e.flags&8772)!==0;if(e.subtreeFlags&8772||n){n=z.T,z.T=null;var l=k.p;k.p=2;var t=L;L|=4;try{Wr(a,e.alternate,e)}finally{L=t,k.p=l,z.T=n}}va=3}}function yd(){if(va===4||va===3){va=0,vm();var a=ke,e=Pn,n=Qn,l=od;e.subtreeFlags&10256||e.flags&10256?va=5:(va=0,Pn=ke=null,gd(a,a.pendingLanes));var t=a.pendingLanes;if(t===0&&(Ye=null),Mo(n),e=e.stateNode,_a&&typeof _a.onCommitFiberRoot=="function")try{_a.onCommitFiberRoot(Wl,e,void 0,(e.current.flags&128)===128)}catch{}if(l!==null){e=z.T,t=k.p,k.p=2,z.T=null;try{for(var u=a.onRecoverableError,i=0;i<l.length;i++){var o=l[i];u(o.value,{componentStack:o.stack})}}finally{z.T=e,k.p=t}}Qn&3&&Gu(),ie(a),t=a.pendingLanes,n&4194090&&t&42?a===eo?Cl++:(Cl=0,eo=a):Cl=0,ct(0)}}function gd(a,e){(a.pooledCacheLanes&=e)===0&&(e=a.pooledCache,e!=null&&(a.pooledCache=null,lt(e)))}function Gu(a){return vd(),pd(),yd(),Sd()}function Sd(){if(va!==5)return!1;var a=ke,e=Ii;Ii=0;var n=Mo(Qn),l=z.T,t=k.p;try{k.p=32>n?32:n,z.T=null,n=ao,ao=null;var u=ke,i=Qn;if(va=0,Pn=ke=null,Qn=0,L&6)throw Error(b(331));var o=L;if(L|=4,ud(u.current),nd(u,u.current,i,n),L=o,ct(0,!1),_a&&typeof _a.onPostCommitFiberRoot=="function")try{_a.onPostCommitFiberRoot(Wl,u)}catch{}return!0}finally{k.p=t,z.T=l,gd(a,e)}}function Os(a,e,n){e=Xa(n,e),e=wi(a.stateNode,e,2),a=He(a,e,2),a!==null&&(Pl(a,2),ie(a))}function Z(a,e,n){if(a.tag===3)Os(a,a,n);else for(;e!==null;){if(e.tag===3){Os(e,a,n);break}else if(e.tag===1){var l=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ye===null||!Ye.has(l))){a=Xa(n,a),n=qr(2),l=He(e,n,2),l!==null&&(Br(n,l,e,a),Pl(l,2),ie(l));break}}e=e.return}}function di(a,e,n){var l=a.pingCache;if(l===null){l=a.pingCache=new Lh;var t=new Set;l.set(e,t)}else t=l.get(e),t===void 0&&(t=new Set,l.set(e,t));t.has(n)||(lc=!0,t.add(n),a=Jh.bind(null,a,e,n),e.then(a,a))}function Jh(a,e,n){var l=a.pingCache;l!==null&&l.delete(e),a.pingedLanes|=a.suspendedLanes&n,a.warmLanes&=~n,V===a&&(B&n)===n&&(ea===4||ea===3&&(B&62914560)===B&&300>le()-uc?!(L&2)&&In(a,0):tc|=n,$n===B&&($n=0)),ie(a)}function bd(a,e){e===0&&(e=vf()),a=tl(a,e),a!==null&&(Pl(a,e),ie(a))}function wh(a){var e=a.memoizedState,n=0;e!==null&&(n=e.retryLane),bd(a,n)}function Fh(a,e){var n=0;switch(a.tag){case 13:var l=a.stateNode,t=a.memoizedState;t!==null&&(n=t.retryLane);break;case 19:l=a.stateNode;break;case 22:l=a.stateNode._retryCache;break;default:throw Error(b(314))}l!==null&&l.delete(e),bd(a,n)}function Wh(a,e){return Ao(a,e)}var ru=null,An=null,lo=!1,du=!1,mi=!1,cn=0;function ie(a){a!==An&&a.next===null&&(An===null?ru=An=a:An=An.next=a),du=!0,lo||(lo=!0,Ph())}function ct(a,e){if(!mi&&du){mi=!0;do for(var n=!1,l=ru;l!==null;){if(a!==0){var t=l.pendingLanes;if(t===0)var u=0;else{var i=l.suspendedLanes,o=l.pingedLanes;u=(1<<31-Ga(42|a)+1)-1,u&=t&~(i&~o),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(n=!0,Ts(l,u))}else u=B,u=Au(l,l===V?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),!(u&3)||$l(l,u)||(n=!0,Ts(l,u));l=l.next}while(n);mi=!1}}function $h(){Od()}function Od(){du=lo=!1;var a=0;cn!==0&&(iv()&&(a=cn),cn=0);for(var e=le(),n=null,l=ru;l!==null;){var t=l.next,u=Td(l,e);u===0?(l.next=null,n===null?ru=t:n.next=t,t===null&&(An=n)):(n=l,(a!==0||u&3)&&(du=!0)),l=t}ct(a)}function Td(a,e){for(var n=a.suspendedLanes,l=a.pingedLanes,t=a.expirationTimes,u=a.pendingLanes&-62914561;0<u;){var i=31-Ga(u),o=1<<i,c=t[i];c===-1?(!(o&n)||o&l)&&(t[i]=Am(o,e)):c<=e&&(a.expiredLanes|=o),u&=~o}if(e=V,n=B,n=Au(a,a===e?n:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),l=a.callbackNode,n===0||a===e&&(K===2||K===9)||a.cancelPendingCommit!==null)return l!==null&&l!==null&&Yu(l),a.callbackNode=null,a.callbackPriority=0;if(!(n&3)||$l(a,n)){if(e=n&-n,e===a.callbackPriority)return e;switch(l!==null&&Yu(l),Mo(n)){case 2:case 8:n=df;break;case 32:n=Jt;break;case 268435456:n=mf;break;default:n=Jt}return l=Ad.bind(null,a),n=Ao(n,l),a.callbackPriority=e,a.callbackNode=n,e}return l!==null&&l!==null&&Yu(l),a.callbackPriority=2,a.callbackNode=null,2}function Ad(a,e){if(va!==0&&va!==5)return a.callbackNode=null,a.callbackPriority=0,null;var n=a.callbackNode;if(Gu()&&a.callbackNode!==n)return null;var l=B;return l=Au(a,a===V?l:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),l===0?null:(sd(a,l,e),Td(a,le()),a.callbackNode!=null&&a.callbackNode===n?Ad.bind(null,a):null)}function Ts(a,e){if(Gu())return null;sd(a,e,!0)}function Ph(){cv(function(){L&6?Ao(rf,$h):Od()})}function oc(){return cn===0&&(cn=hf()),cn}function As(a){return a==null||typeof a=="symbol"||typeof a=="boolean"?null:typeof a=="function"?a:xt(""+a)}function Es(a,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,a.id&&n.setAttribute("form",a.id),e.parentNode.insertBefore(n,e),a=new FormData(a),n.parentNode.removeChild(n),a}function Ih(a,e,n,l,t){if(e==="submit"&&n&&n.stateNode===t){var u=As((t[ja]||null).action),i=l.submitter;i&&(e=(e=i[ja]||null)?As(e.formAction):i.getAttribute("formAction"),e!==null&&(u=e,i=null));var o=new Eu("action","action",null,l,t);a.push({event:o,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(cn!==0){var c=i?Es(t,i):new FormData(t);Vi(n,{pending:!0,data:c,method:t.method,action:u},null,c)}}else typeof u=="function"&&(o.preventDefault(),c=i?Es(t,i):new FormData(t),Vi(n,{pending:!0,data:c,method:t.method,action:u},u,c))},currentTarget:t}]})}}for(var hi=0;hi<_i.length;hi++){var vi=_i[hi],av=vi.toLowerCase(),ev=vi[0].toUpperCase()+vi.slice(1);$a(av,"on"+ev)}$a(Hf,"onAnimationEnd");$a(Yf,"onAnimationIteration");$a(kf,"onAnimationStart");$a("dblclick","onDoubleClick");$a("focusin","onFocus");$a("focusout","onBlur");$a(gh,"onTransitionRun");$a(Sh,"onTransitionStart");$a(bh,"onTransitionCancel");$a(Kf,"onTransitionEnd");Zn("onMouseEnter",["mouseout","mouseover"]);Zn("onMouseLeave",["mouseout","mouseover"]);Zn("onPointerEnter",["pointerout","pointerover"]);Zn("onPointerLeave",["pointerout","pointerover"]);mn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));mn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));mn("onBeforeInput",["compositionend","keypress","textInput","paste"]);mn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));mn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));mn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ll="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nv=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ll));function Ed(a,e){e=(e&4)!==0;for(var n=0;n<a.length;n++){var l=a[n],t=l.event;l=l.listeners;a:{var u=void 0;if(e)for(var i=l.length-1;0<=i;i--){var o=l[i],c=o.instance,r=o.currentTarget;if(o=o.listener,c!==u&&t.isPropagationStopped())break a;u=o,t.currentTarget=r;try{u(t)}catch(p){uu(p)}t.currentTarget=null,u=c}else for(i=0;i<l.length;i++){if(o=l[i],c=o.instance,r=o.currentTarget,o=o.listener,c!==u&&t.isPropagationStopped())break a;u=o,t.currentTarget=r;try{u(t)}catch(p){uu(p)}t.currentTarget=null,u=c}}}}function G(a,e){var n=e[zi];n===void 0&&(n=e[zi]=new Set);var l=a+"__bubble";n.has(l)||(Md(e,a,2,!1),n.add(l))}function pi(a,e,n){var l=0;e&&(l|=4),Md(n,a,l,e)}var Et="_reactListening"+Math.random().toString(36).slice(2);function cc(a){if(!a[Et]){a[Et]=!0,Sf.forEach(function(n){n!=="selectionchange"&&(nv.has(n)||pi(n,!1,a),pi(n,!0,a))});var e=a.nodeType===9?a:a.ownerDocument;e===null||e[Et]||(e[Et]=!0,pi("selectionchange",!1,e))}}function Md(a,e,n,l){switch(Bd(e)){case 2:var t=Nv;break;case 8:t=Uv;break;default:t=dc}n=t.bind(null,e,n,a),t=void 0,!Ri||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(t=!0),l?t!==void 0?a.addEventListener(e,n,{capture:!0,passive:t}):a.addEventListener(e,n,!0):t!==void 0?a.addEventListener(e,n,{passive:t}):a.addEventListener(e,n,!1)}function yi(a,e,n,l,t){var u=l;if(!(e&1)&&!(e&2)&&l!==null)a:for(;;){if(l===null)return;var i=l.tag;if(i===3||i===4){var o=l.stateNode.containerInfo;if(o===t)break;if(i===4)for(i=l.return;i!==null;){var c=i.tag;if((c===3||c===4)&&i.stateNode.containerInfo===t)return;i=i.return}for(;o!==null;){if(i=jn(o),i===null)return;if(c=i.tag,c===5||c===6||c===26||c===27){l=u=i;continue a}o=o.parentNode}}l=l.return}zf(function(){var r=u,p=Do(n),y=[];a:{var d=Lf.get(a);if(d!==void 0){var h=Eu,M=a;switch(a){case"keypress":if(_t(n)===0)break a;case"keydown":case"keyup":h=Wm;break;case"focusin":M="focus",h=Ju;break;case"focusout":M="blur",h=Ju;break;case"beforeblur":case"afterblur":h=Ju;break;case"click":if(n.button===2)break a;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":h=Rc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":h=Hm;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":h=Im;break;case Hf:case Yf:case kf:h=Km;break;case Kf:h=eh;break;case"scroll":case"scrollend":h=qm;break;case"wheel":h=lh;break;case"copy":case"cut":case"paste":h=Qm;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":h=Cc;break;case"toggle":case"beforetoggle":h=uh}var j=(e&4)!==0,_=!j&&(a==="scroll"||a==="scrollend"),f=j?d!==null?d+"Capture":null:d;j=[];for(var s=r,m;s!==null;){var g=s;if(m=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||m===null||f===null||(g=ql(s,f),g!=null&&j.push(Ql(s,g,m))),_)break;s=s.return}0<j.length&&(d=new h(d,M,null,n,p),y.push({event:d,listeners:j}))}}if(!(e&7)){a:{if(d=a==="mouseover"||a==="pointerover",h=a==="mouseout"||a==="pointerout",d&&n!==Ui&&(M=n.relatedTarget||n.fromElement)&&(jn(M)||M[nl]))break a;if((h||d)&&(d=p.window===p?p:(d=p.ownerDocument)?d.defaultView||d.parentWindow:window,h?(M=n.relatedTarget||n.toElement,h=r,M=M?jn(M):null,M!==null&&(_=Fl(M),j=M.tag,M!==_||j!==5&&j!==27&&j!==6)&&(M=null)):(h=null,M=r),h!==M)){if(j=Rc,g="onMouseLeave",f="onMouseEnter",s="mouse",(a==="pointerout"||a==="pointerover")&&(j=Cc,g="onPointerLeave",f="onPointerEnter",s="pointer"),_=h==null?d:gl(h),m=M==null?d:gl(M),d=new j(g,s+"leave",h,n,p),d.target=_,d.relatedTarget=m,g=null,jn(p)===r&&(j=new j(f,s+"enter",M,n,p),j.target=m,j.relatedTarget=_,g=j),_=g,h&&M)e:{for(j=h,f=M,s=0,m=j;m;m=Sn(m))s++;for(m=0,g=f;g;g=Sn(g))m++;for(;0<s-m;)j=Sn(j),s--;for(;0<m-s;)f=Sn(f),m--;for(;s--;){if(j===f||f!==null&&j===f.alternate)break e;j=Sn(j),f=Sn(f)}j=null}else j=null;h!==null&&Ms(y,d,h,j,!1),M!==null&&_!==null&&Ms(y,_,M,j,!0)}}a:{if(d=r?gl(r):window,h=d.nodeName&&d.nodeName.toLowerCase(),h==="select"||h==="input"&&d.type==="file")var O=Bc;else if(qc(d))if(Cf)O=vh;else{O=mh;var D=dh}else h=d.nodeName,!h||h.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?r&&zo(r.elementType)&&(O=Bc):O=hh;if(O&&(O=O(a,r))){xf(y,O,n,p);break a}D&&D(a,d,r),a==="focusout"&&r&&d.type==="number"&&r.memoizedProps.value!=null&&Ni(d,"number",d.value)}switch(D=r?gl(r):window,a){case"focusin":(qc(D)||D.contentEditable==="true")&&(Nn=D,xi=r,Al=null);break;case"focusout":Al=xi=Nn=null;break;case"mousedown":Ci=!0;break;case"contextmenu":case"mouseup":case"dragend":Ci=!1,Lc(y,n,p);break;case"selectionchange":if(yh)break;case"keydown":case"keyup":Lc(y,n,p)}var A;if(Ro)a:{switch(a){case"compositionstart":var E="onCompositionStart";break a;case"compositionend":E="onCompositionEnd";break a;case"compositionupdate":E="onCompositionUpdate";break a}E=void 0}else Dn?Uf(a,n)&&(E="onCompositionEnd"):a==="keydown"&&n.keyCode===229&&(E="onCompositionStart");E&&(Nf&&n.locale!=="ko"&&(Dn||E!=="onCompositionStart"?E==="onCompositionEnd"&&Dn&&(A=Df()):(Ce=p,No="value"in Ce?Ce.value:Ce.textContent,Dn=!0)),D=mu(r,E),0<D.length&&(E=new xc(E,a,null,n,p),y.push({event:E,listeners:D}),A?E.data=A:(A=Rf(n),A!==null&&(E.data=A)))),(A=oh?ch(a,n):sh(a,n))&&(E=mu(r,"onBeforeInput"),0<E.length&&(D=new xc("onBeforeInput","beforeinput",null,n,p),y.push({event:D,listeners:E}),D.data=A)),Ih(y,a,r,n,p)}Ed(y,e)})}function Ql(a,e,n){return{instance:a,listener:e,currentTarget:n}}function mu(a,e){for(var n=e+"Capture",l=[];a!==null;){var t=a,u=t.stateNode;if(t=t.tag,t!==5&&t!==26&&t!==27||u===null||(t=ql(a,n),t!=null&&l.unshift(Ql(a,t,u)),t=ql(a,e),t!=null&&l.push(Ql(a,t,u))),a.tag===3)return l;a=a.return}return[]}function Sn(a){if(a===null)return null;do a=a.return;while(a&&a.tag!==5&&a.tag!==27);return a||null}function Ms(a,e,n,l,t){for(var u=e._reactName,i=[];n!==null&&n!==l;){var o=n,c=o.alternate,r=o.stateNode;if(o=o.tag,c!==null&&c===l)break;o!==5&&o!==26&&o!==27||r===null||(c=r,t?(r=ql(n,u),r!=null&&i.unshift(Ql(n,r,c))):t||(r=ql(n,u),r!=null&&i.push(Ql(n,r,c)))),n=n.return}i.length!==0&&a.push({event:e,listeners:i})}var lv=/\r\n?/g,tv=/\u0000|\uFFFD/g;function js(a){return(typeof a=="string"?a:""+a).replace(lv,`
`).replace(tv,"")}function jd(a,e){return e=js(e),js(a)===e}function qu(){}function Q(a,e,n,l,t,u){switch(n){case"children":typeof l=="string"?e==="body"||e==="textarea"&&l===""||Vn(a,l):(typeof l=="number"||typeof l=="bigint")&&e!=="body"&&Vn(a,""+l);break;case"className":yt(a,"class",l);break;case"tabIndex":yt(a,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":yt(a,n,l);break;case"style":jf(a,l,u);break;case"data":if(e!=="object"){yt(a,"data",l);break}case"src":case"href":if(l===""&&(e!=="a"||n!=="href")){a.removeAttribute(n);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){a.removeAttribute(n);break}l=xt(""+l),a.setAttribute(n,l);break;case"action":case"formAction":if(typeof l=="function"){a.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(n==="formAction"?(e!=="input"&&Q(a,e,"name",t.name,t,null),Q(a,e,"formEncType",t.formEncType,t,null),Q(a,e,"formMethod",t.formMethod,t,null),Q(a,e,"formTarget",t.formTarget,t,null)):(Q(a,e,"encType",t.encType,t,null),Q(a,e,"method",t.method,t,null),Q(a,e,"target",t.target,t,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){a.removeAttribute(n);break}l=xt(""+l),a.setAttribute(n,l);break;case"onClick":l!=null&&(a.onclick=qu);break;case"onScroll":l!=null&&G("scroll",a);break;case"onScrollEnd":l!=null&&G("scrollend",a);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(b(61));if(n=l.__html,n!=null){if(t.children!=null)throw Error(b(60));a.innerHTML=n}}break;case"multiple":a.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":a.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){a.removeAttribute("xlink:href");break}n=xt(""+l),a.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(n,""+l):a.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(n,""):a.removeAttribute(n);break;case"capture":case"download":l===!0?a.setAttribute(n,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?a.setAttribute(n,l):a.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?a.setAttribute(n,l):a.removeAttribute(n);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?a.removeAttribute(n):a.setAttribute(n,l);break;case"popover":G("beforetoggle",a),G("toggle",a),Rt(a,"popover",l);break;case"xlinkActuate":oe(a,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":oe(a,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":oe(a,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":oe(a,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":oe(a,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":oe(a,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":oe(a,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":oe(a,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":oe(a,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Rt(a,"is",l);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=_m.get(n)||n,Rt(a,n,l))}}function to(a,e,n,l,t,u){switch(n){case"style":jf(a,l,u);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(b(61));if(n=l.__html,n!=null){if(t.children!=null)throw Error(b(60));a.innerHTML=n}}break;case"children":typeof l=="string"?Vn(a,l):(typeof l=="number"||typeof l=="bigint")&&Vn(a,""+l);break;case"onScroll":l!=null&&G("scroll",a);break;case"onScrollEnd":l!=null&&G("scrollend",a);break;case"onClick":l!=null&&(a.onclick=qu);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!bf.hasOwnProperty(n))a:{if(n[0]==="o"&&n[1]==="n"&&(t=n.endsWith("Capture"),e=n.slice(2,t?n.length-7:void 0),u=a[ja]||null,u=u!=null?u[n]:null,typeof u=="function"&&a.removeEventListener(e,u,t),typeof l=="function")){typeof u!="function"&&u!==null&&(n in a?a[n]=null:a.hasAttribute(n)&&a.removeAttribute(n)),a.addEventListener(e,l,t);break a}n in a?a[n]=l:l===!0?a.setAttribute(n,""):Rt(a,n,l)}}}function pa(a,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":G("error",a),G("load",a);var l=!1,t=!1,u;for(u in n)if(n.hasOwnProperty(u)){var i=n[u];if(i!=null)switch(u){case"src":l=!0;break;case"srcSet":t=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(b(137,e));default:Q(a,e,u,i,n,null)}}t&&Q(a,e,"srcSet",n.srcSet,n,null),l&&Q(a,e,"src",n.src,n,null);return;case"input":G("invalid",a);var o=u=i=t=null,c=null,r=null;for(l in n)if(n.hasOwnProperty(l)){var p=n[l];if(p!=null)switch(l){case"name":t=p;break;case"type":i=p;break;case"checked":c=p;break;case"defaultChecked":r=p;break;case"value":u=p;break;case"defaultValue":o=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(b(137,e));break;default:Q(a,e,l,p,n,null)}}Af(a,u,o,c,r,i,t,!1),wt(a);return;case"select":G("invalid",a),l=i=u=null;for(t in n)if(n.hasOwnProperty(t)&&(o=n[t],o!=null))switch(t){case"value":u=o;break;case"defaultValue":i=o;break;case"multiple":l=o;default:Q(a,e,t,o,n,null)}e=u,n=i,a.multiple=!!l,e!=null?Bn(a,!!l,e,!1):n!=null&&Bn(a,!!l,n,!0);return;case"textarea":G("invalid",a),u=t=l=null;for(i in n)if(n.hasOwnProperty(i)&&(o=n[i],o!=null))switch(i){case"value":l=o;break;case"defaultValue":t=o;break;case"children":u=o;break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(b(91));break;default:Q(a,e,i,o,n,null)}Mf(a,l,t,u),wt(a);return;case"option":for(c in n)if(n.hasOwnProperty(c)&&(l=n[c],l!=null))switch(c){case"selected":a.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Q(a,e,c,l,n,null)}return;case"dialog":G("beforetoggle",a),G("toggle",a),G("cancel",a),G("close",a);break;case"iframe":case"object":G("load",a);break;case"video":case"audio":for(l=0;l<Ll.length;l++)G(Ll[l],a);break;case"image":G("error",a),G("load",a);break;case"details":G("toggle",a);break;case"embed":case"source":case"link":G("error",a),G("load",a);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(r in n)if(n.hasOwnProperty(r)&&(l=n[r],l!=null))switch(r){case"children":case"dangerouslySetInnerHTML":throw Error(b(137,e));default:Q(a,e,r,l,n,null)}return;default:if(zo(e)){for(p in n)n.hasOwnProperty(p)&&(l=n[p],l!==void 0&&to(a,e,p,l,n,void 0));return}}for(o in n)n.hasOwnProperty(o)&&(l=n[o],l!=null&&Q(a,e,o,l,n,null))}function uv(a,e,n,l){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var t=null,u=null,i=null,o=null,c=null,r=null,p=null;for(h in n){var y=n[h];if(n.hasOwnProperty(h)&&y!=null)switch(h){case"checked":break;case"value":break;case"defaultValue":c=y;default:l.hasOwnProperty(h)||Q(a,e,h,null,l,y)}}for(var d in l){var h=l[d];if(y=n[d],l.hasOwnProperty(d)&&(h!=null||y!=null))switch(d){case"type":u=h;break;case"name":t=h;break;case"checked":r=h;break;case"defaultChecked":p=h;break;case"value":i=h;break;case"defaultValue":o=h;break;case"children":case"dangerouslySetInnerHTML":if(h!=null)throw Error(b(137,e));break;default:h!==y&&Q(a,e,d,h,l,y)}}Di(a,i,o,c,r,p,u,t);return;case"select":h=i=o=d=null;for(u in n)if(c=n[u],n.hasOwnProperty(u)&&c!=null)switch(u){case"value":break;case"multiple":h=c;default:l.hasOwnProperty(u)||Q(a,e,u,null,l,c)}for(t in l)if(u=l[t],c=n[t],l.hasOwnProperty(t)&&(u!=null||c!=null))switch(t){case"value":d=u;break;case"defaultValue":o=u;break;case"multiple":i=u;default:u!==c&&Q(a,e,t,u,l,c)}e=o,n=i,l=h,d!=null?Bn(a,!!n,d,!1):!!l!=!!n&&(e!=null?Bn(a,!!n,e,!0):Bn(a,!!n,n?[]:"",!1));return;case"textarea":h=d=null;for(o in n)if(t=n[o],n.hasOwnProperty(o)&&t!=null&&!l.hasOwnProperty(o))switch(o){case"value":break;case"children":break;default:Q(a,e,o,null,l,t)}for(i in l)if(t=l[i],u=n[i],l.hasOwnProperty(i)&&(t!=null||u!=null))switch(i){case"value":d=t;break;case"defaultValue":h=t;break;case"children":break;case"dangerouslySetInnerHTML":if(t!=null)throw Error(b(91));break;default:t!==u&&Q(a,e,i,t,l,u)}Ef(a,d,h);return;case"option":for(var M in n)if(d=n[M],n.hasOwnProperty(M)&&d!=null&&!l.hasOwnProperty(M))switch(M){case"selected":a.selected=!1;break;default:Q(a,e,M,null,l,d)}for(c in l)if(d=l[c],h=n[c],l.hasOwnProperty(c)&&d!==h&&(d!=null||h!=null))switch(c){case"selected":a.selected=d&&typeof d!="function"&&typeof d!="symbol";break;default:Q(a,e,c,d,l,h)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var j in n)d=n[j],n.hasOwnProperty(j)&&d!=null&&!l.hasOwnProperty(j)&&Q(a,e,j,null,l,d);for(r in l)if(d=l[r],h=n[r],l.hasOwnProperty(r)&&d!==h&&(d!=null||h!=null))switch(r){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(b(137,e));break;default:Q(a,e,r,d,l,h)}return;default:if(zo(e)){for(var _ in n)d=n[_],n.hasOwnProperty(_)&&d!==void 0&&!l.hasOwnProperty(_)&&to(a,e,_,void 0,l,d);for(p in l)d=l[p],h=n[p],!l.hasOwnProperty(p)||d===h||d===void 0&&h===void 0||to(a,e,p,d,l,h);return}}for(var f in n)d=n[f],n.hasOwnProperty(f)&&d!=null&&!l.hasOwnProperty(f)&&Q(a,e,f,null,l,d);for(y in l)d=l[y],h=n[y],!l.hasOwnProperty(y)||d===h||d==null&&h==null||Q(a,e,y,d,l,h)}var uo=null,io=null;function hu(a){return a.nodeType===9?a:a.ownerDocument}function zs(a){switch(a){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function zd(a,e){if(a===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return a===1&&e==="foreignObject"?0:a}function oo(a,e){return a==="textarea"||a==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var gi=null;function iv(){var a=window.event;return a&&a.type==="popstate"?a===gi?!1:(gi=a,!0):(gi=null,!1)}var Dd=typeof setTimeout=="function"?setTimeout:void 0,ov=typeof clearTimeout=="function"?clearTimeout:void 0,Ds=typeof Promise=="function"?Promise:void 0,cv=typeof queueMicrotask=="function"?queueMicrotask:typeof Ds<"u"?function(a){return Ds.resolve(null).then(a).catch(sv)}:Dd;function sv(a){setTimeout(function(){throw a})}function we(a){return a==="head"}function Ns(a,e){var n=e,l=0,t=0;do{var u=n.nextSibling;if(a.removeChild(n),u&&u.nodeType===8)if(n=u.data,n==="/$"){if(0<l&&8>l){n=l;var i=a.ownerDocument;if(n&1&&_l(i.documentElement),n&2&&_l(i.body),n&4)for(n=i.head,_l(n),i=n.firstChild;i;){var o=i.nextSibling,c=i.nodeName;i[Il]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&i.rel.toLowerCase()==="stylesheet"||n.removeChild(i),i=o}}if(t===0){a.removeChild(u),wl(e);return}t--}else n==="$"||n==="$?"||n==="$!"?t++:l=n.charCodeAt(0)-48;else l=0;n=u}while(n);wl(e)}function co(a){var e=a.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":co(n),jo(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}a.removeChild(n)}}function fv(a,e,n,l){for(;a.nodeType===1;){var t=n;if(a.nodeName.toLowerCase()!==e.toLowerCase()){if(!l&&(a.nodeName!=="INPUT"||a.type!=="hidden"))break}else if(l){if(!a[Il])switch(e){case"meta":if(!a.hasAttribute("itemprop"))break;return a;case"link":if(u=a.getAttribute("rel"),u==="stylesheet"&&a.hasAttribute("data-precedence"))break;if(u!==t.rel||a.getAttribute("href")!==(t.href==null||t.href===""?null:t.href)||a.getAttribute("crossorigin")!==(t.crossOrigin==null?null:t.crossOrigin)||a.getAttribute("title")!==(t.title==null?null:t.title))break;return a;case"style":if(a.hasAttribute("data-precedence"))break;return a;case"script":if(u=a.getAttribute("src"),(u!==(t.src==null?null:t.src)||a.getAttribute("type")!==(t.type==null?null:t.type)||a.getAttribute("crossorigin")!==(t.crossOrigin==null?null:t.crossOrigin))&&u&&a.hasAttribute("async")&&!a.hasAttribute("itemprop"))break;return a;default:return a}}else if(e==="input"&&a.type==="hidden"){var u=t.name==null?null:""+t.name;if(t.type==="hidden"&&a.getAttribute("name")===u)return a}else return a;if(a=Wa(a.nextSibling),a===null)break}return null}function rv(a,e,n){if(e==="")return null;for(;a.nodeType!==3;)if((a.nodeType!==1||a.nodeName!=="INPUT"||a.type!=="hidden")&&!n||(a=Wa(a.nextSibling),a===null))return null;return a}function so(a){return a.data==="$!"||a.data==="$?"&&a.ownerDocument.readyState==="complete"}function dv(a,e){var n=a.ownerDocument;if(a.data!=="$?"||n.readyState==="complete")e();else{var l=function(){e(),n.removeEventListener("DOMContentLoaded",l)};n.addEventListener("DOMContentLoaded",l),a._reactRetry=l}}function Wa(a){for(;a!=null;a=a.nextSibling){var e=a.nodeType;if(e===1||e===3)break;if(e===8){if(e=a.data,e==="$"||e==="$!"||e==="$?"||e==="F!"||e==="F")break;if(e==="/$")return null}}return a}var fo=null;function Us(a){a=a.previousSibling;for(var e=0;a;){if(a.nodeType===8){var n=a.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return a;e--}else n==="/$"&&e++}a=a.previousSibling}return null}function Nd(a,e,n){switch(e=hu(n),a){case"html":if(a=e.documentElement,!a)throw Error(b(452));return a;case"head":if(a=e.head,!a)throw Error(b(453));return a;case"body":if(a=e.body,!a)throw Error(b(454));return a;default:throw Error(b(451))}}function _l(a){for(var e=a.attributes;e.length;)a.removeAttributeNode(e[0]);jo(a)}var Ja=new Map,Rs=new Set;function vu(a){return typeof a.getRootNode=="function"?a.getRootNode():a.nodeType===9?a:a.ownerDocument}var Te=k.d;k.d={f:mv,r:hv,D:vv,C:pv,L:yv,m:gv,X:bv,S:Sv,M:Ov};function mv(){var a=Te.f(),e=Cu();return a||e}function hv(a){var e=ll(a);e!==null&&e.tag===5&&e.type==="form"?Tr(e):Te.r(a)}var il=typeof document>"u"?null:document;function Ud(a,e,n){var l=il;if(l&&typeof e=="string"&&e){var t=Qa(e);t='link[rel="'+a+'"][href="'+t+'"]',typeof n=="string"&&(t+='[crossorigin="'+n+'"]'),Rs.has(t)||(Rs.add(t),a={rel:a,crossOrigin:n,href:e},l.querySelector(t)===null&&(e=l.createElement("link"),pa(e,"link",a),fa(e),l.head.appendChild(e)))}}function vv(a){Te.D(a),Ud("dns-prefetch",a,null)}function pv(a,e){Te.C(a,e),Ud("preconnect",a,e)}function yv(a,e,n){Te.L(a,e,n);var l=il;if(l&&a&&e){var t='link[rel="preload"][as="'+Qa(e)+'"]';e==="image"&&n&&n.imageSrcSet?(t+='[imagesrcset="'+Qa(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(t+='[imagesizes="'+Qa(n.imageSizes)+'"]')):t+='[href="'+Qa(a)+'"]';var u=t;switch(e){case"style":u=al(a);break;case"script":u=ol(a)}Ja.has(u)||(a=J({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:a,as:e},n),Ja.set(u,a),l.querySelector(t)!==null||e==="style"&&l.querySelector(st(u))||e==="script"&&l.querySelector(ft(u))||(e=l.createElement("link"),pa(e,"link",a),fa(e),l.head.appendChild(e)))}}function gv(a,e){Te.m(a,e);var n=il;if(n&&a){var l=e&&typeof e.as=="string"?e.as:"script",t='link[rel="modulepreload"][as="'+Qa(l)+'"][href="'+Qa(a)+'"]',u=t;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=ol(a)}if(!Ja.has(u)&&(a=J({rel:"modulepreload",href:a},e),Ja.set(u,a),n.querySelector(t)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(ft(u)))return}l=n.createElement("link"),pa(l,"link",a),fa(l),n.head.appendChild(l)}}}function Sv(a,e,n){Te.S(a,e,n);var l=il;if(l&&a){var t=qn(l).hoistableStyles,u=al(a);e=e||"default";var i=t.get(u);if(!i){var o={loading:0,preload:null};if(i=l.querySelector(st(u)))o.loading=5;else{a=J({rel:"stylesheet",href:a,"data-precedence":e},n),(n=Ja.get(u))&&sc(a,n);var c=i=l.createElement("link");fa(c),pa(c,"link",a),c._p=new Promise(function(r,p){c.onload=r,c.onerror=p}),c.addEventListener("load",function(){o.loading|=1}),c.addEventListener("error",function(){o.loading|=2}),o.loading|=4,Kt(i,e,l)}i={type:"stylesheet",instance:i,count:1,state:o},t.set(u,i)}}}function bv(a,e){Te.X(a,e);var n=il;if(n&&a){var l=qn(n).hoistableScripts,t=ol(a),u=l.get(t);u||(u=n.querySelector(ft(t)),u||(a=J({src:a,async:!0},e),(e=Ja.get(t))&&fc(a,e),u=n.createElement("script"),fa(u),pa(u,"link",a),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(t,u))}}function Ov(a,e){Te.M(a,e);var n=il;if(n&&a){var l=qn(n).hoistableScripts,t=ol(a),u=l.get(t);u||(u=n.querySelector(ft(t)),u||(a=J({src:a,async:!0,type:"module"},e),(e=Ja.get(t))&&fc(a,e),u=n.createElement("script"),fa(u),pa(u,"link",a),n.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(t,u))}}function xs(a,e,n,l){var t=(t=qe.current)?vu(t):null;if(!t)throw Error(b(446));switch(a){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=al(n.href),n=qn(t).hoistableStyles,l=n.get(e),l||(l={type:"style",instance:null,count:0,state:null},n.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){a=al(n.href);var u=qn(t).hoistableStyles,i=u.get(a);if(i||(t=t.ownerDocument||t,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(a,i),(u=t.querySelector(st(a)))&&!u._p&&(i.instance=u,i.state.loading=5),Ja.has(a)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},Ja.set(a,n),u||Tv(t,a,n,i.state))),e&&l===null)throw Error(b(528,""));return i}if(e&&l!==null)throw Error(b(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=ol(n),n=qn(t).hoistableScripts,l=n.get(e),l||(l={type:"script",instance:null,count:0,state:null},n.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(b(444,a))}}function al(a){return'href="'+Qa(a)+'"'}function st(a){return'link[rel="stylesheet"]['+a+"]"}function Rd(a){return J({},a,{"data-precedence":a.precedence,precedence:null})}function Tv(a,e,n,l){a.querySelector('link[rel="preload"][as="style"]['+e+"]")?l.loading=1:(e=a.createElement("link"),l.preload=e,e.addEventListener("load",function(){return l.loading|=1}),e.addEventListener("error",function(){return l.loading|=2}),pa(e,"link",n),fa(e),a.head.appendChild(e))}function ol(a){return'[src="'+Qa(a)+'"]'}function ft(a){return"script[async]"+a}function Cs(a,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var l=a.querySelector('style[data-href~="'+Qa(n.href)+'"]');if(l)return e.instance=l,fa(l),l;var t=J({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return l=(a.ownerDocument||a).createElement("style"),fa(l),pa(l,"style",t),Kt(l,n.precedence,a),e.instance=l;case"stylesheet":t=al(n.href);var u=a.querySelector(st(t));if(u)return e.state.loading|=4,e.instance=u,fa(u),u;l=Rd(n),(t=Ja.get(t))&&sc(l,t),u=(a.ownerDocument||a).createElement("link"),fa(u);var i=u;return i._p=new Promise(function(o,c){i.onload=o,i.onerror=c}),pa(u,"link",l),e.state.loading|=4,Kt(u,n.precedence,a),e.instance=u;case"script":return u=ol(n.src),(t=a.querySelector(ft(u)))?(e.instance=t,fa(t),t):(l=n,(t=Ja.get(u))&&(l=J({},n),fc(l,t)),a=a.ownerDocument||a,t=a.createElement("script"),fa(t),pa(t,"link",l),a.head.appendChild(t),e.instance=t);case"void":return null;default:throw Error(b(443,e.type))}else e.type==="stylesheet"&&!(e.state.loading&4)&&(l=e.instance,e.state.loading|=4,Kt(l,n.precedence,a));return e.instance}function Kt(a,e,n){for(var l=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),t=l.length?l[l.length-1]:null,u=t,i=0;i<l.length;i++){var o=l[i];if(o.dataset.precedence===e)u=o;else if(u!==t)break}u?u.parentNode.insertBefore(a,u.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(a,e.firstChild))}function sc(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.title==null&&(a.title=e.title)}function fc(a,e){a.crossOrigin==null&&(a.crossOrigin=e.crossOrigin),a.referrerPolicy==null&&(a.referrerPolicy=e.referrerPolicy),a.integrity==null&&(a.integrity=e.integrity)}var Lt=null;function _s(a,e,n){if(Lt===null){var l=new Map,t=Lt=new Map;t.set(n,l)}else t=Lt,l=t.get(n),l||(l=new Map,t.set(n,l));if(l.has(a))return l;for(l.set(a,null),n=n.getElementsByTagName(a),t=0;t<n.length;t++){var u=n[t];if(!(u[Il]||u[ya]||a==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var i=u.getAttribute(e)||"";i=a+i;var o=l.get(i);o?o.push(u):l.set(i,[u])}}return l}function Gs(a,e,n){a=a.ownerDocument||a,a.head.insertBefore(n,e==="title"?a.querySelector("head > title"):null)}function Av(a,e,n){if(n===1||e.itemProp!=null)return!1;switch(a){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return a=e.disabled,typeof e.precedence=="string"&&a==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function xd(a){return!(a.type==="stylesheet"&&!(a.state.loading&3))}var Xl=null;function Ev(){}function Mv(a,e,n){if(Xl===null)throw Error(b(475));var l=Xl;if(e.type==="stylesheet"&&(typeof n.media!="string"||matchMedia(n.media).matches!==!1)&&!(e.state.loading&4)){if(e.instance===null){var t=al(n.href),u=a.querySelector(st(t));if(u){a=u._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(l.count++,l=pu.bind(l),a.then(l,l)),e.state.loading|=4,e.instance=u,fa(u);return}u=a.ownerDocument||a,n=Rd(n),(t=Ja.get(t))&&sc(n,t),u=u.createElement("link"),fa(u);var i=u;i._p=new Promise(function(o,c){i.onload=o,i.onerror=c}),pa(u,"link",n),e.instance=u}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(e,a),(a=e.state.preload)&&!(e.state.loading&3)&&(l.count++,e=pu.bind(l),a.addEventListener("load",e),a.addEventListener("error",e))}}function jv(){if(Xl===null)throw Error(b(475));var a=Xl;return a.stylesheets&&a.count===0&&ro(a,a.stylesheets),0<a.count?function(e){var n=setTimeout(function(){if(a.stylesheets&&ro(a,a.stylesheets),a.unsuspend){var l=a.unsuspend;a.unsuspend=null,l()}},6e4);return a.unsuspend=e,function(){a.unsuspend=null,clearTimeout(n)}}:null}function pu(){if(this.count--,this.count===0){if(this.stylesheets)ro(this,this.stylesheets);else if(this.unsuspend){var a=this.unsuspend;this.unsuspend=null,a()}}}var yu=null;function ro(a,e){a.stylesheets=null,a.unsuspend!==null&&(a.count++,yu=new Map,e.forEach(zv,a),yu=null,pu.call(a))}function zv(a,e){if(!(e.state.loading&4)){var n=yu.get(a);if(n)var l=n.get(null);else{n=new Map,yu.set(a,n);for(var t=a.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<t.length;u++){var i=t[u];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(n.set(i.dataset.precedence,i),l=i)}l&&n.set(null,l)}t=e.instance,i=t.getAttribute("data-precedence"),u=n.get(i)||l,u===l&&n.set(null,t),n.set(i,t),this.count++,l=pu.bind(this),t.addEventListener("load",l),t.addEventListener("error",l),u?u.parentNode.insertBefore(t,u.nextSibling):(a=a.nodeType===9?a.head:a,a.insertBefore(t,a.firstChild)),e.state.loading|=4}}var Zl={$$typeof:re,Provider:null,Consumer:null,_currentValue:en,_currentValue2:en,_threadCount:0};function Dv(a,e,n,l,t,u,i,o){this.tag=1,this.containerInfo=a,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ku(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ku(0),this.hiddenUpdates=ku(null),this.identifierPrefix=l,this.onUncaughtError=t,this.onCaughtError=u,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.incompleteTransitions=new Map}function Cd(a,e,n,l,t,u,i,o,c,r,p,y){return a=new Dv(a,e,n,i,o,c,r,y),e=1,u===!0&&(e|=24),u=Ca(3,null,null,e),a.current=u,u.stateNode=a,e=Ho(),e.refCount++,a.pooledCache=e,e.refCount++,u.memoizedState={element:l,isDehydrated:n,cache:e},ko(u),a}function _d(a){return a?(a=xn,a):xn}function Gd(a,e,n,l,t,u){t=_d(t),l.context===null?l.context=t:l.pendingContext=t,l=Be(e),l.payload={element:n},u=u===void 0?null:u,u!==null&&(l.callback=u),n=He(a,l,e),n!==null&&(Ba(n,a,e),jl(n,a,e))}function qs(a,e){if(a=a.memoizedState,a!==null&&a.dehydrated!==null){var n=a.retryLane;a.retryLane=n!==0&&n<e?n:e}}function rc(a,e){qs(a,e),(a=a.alternate)&&qs(a,e)}function qd(a){if(a.tag===13){var e=tl(a,67108864);e!==null&&Ba(e,a,67108864),rc(a,67108864)}}var gu=!0;function Nv(a,e,n,l){var t=z.T;z.T=null;var u=k.p;try{k.p=2,dc(a,e,n,l)}finally{k.p=u,z.T=t}}function Uv(a,e,n,l){var t=z.T;z.T=null;var u=k.p;try{k.p=8,dc(a,e,n,l)}finally{k.p=u,z.T=t}}function dc(a,e,n,l){if(gu){var t=mo(l);if(t===null)yi(a,e,l,Su,n),Bs(a,l);else if(xv(t,a,e,n,l))l.stopPropagation();else if(Bs(a,l),e&4&&-1<Rv.indexOf(a)){for(;t!==null;){var u=ll(t);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var i=Pe(u.pendingLanes);if(i!==0){var o=u;for(o.pendingLanes|=2,o.entangledLanes|=2;i;){var c=1<<31-Ga(i);o.entanglements[1]|=c,i&=~c}ie(u),!(L&6)&&(su=le()+500,ct(0))}}break;case 13:o=tl(u,2),o!==null&&Ba(o,u,2),Cu(),rc(u,2)}if(u=mo(l),u===null&&yi(a,e,l,Su,n),u===t)break;t=u}t!==null&&l.stopPropagation()}else yi(a,e,l,null,n)}}function mo(a){return a=Do(a),mc(a)}var Su=null;function mc(a){if(Su=null,a=jn(a),a!==null){var e=Fl(a);if(e===null)a=null;else{var n=e.tag;if(n===13){if(a=of(e),a!==null)return a;a=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;a=null}else e!==a&&(a=null)}}return Su=a,null}function Bd(a){switch(a){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(pm()){case rf:return 2;case df:return 8;case Jt:case ym:return 32;case mf:return 268435456;default:return 32}default:return 32}}var ho=!1,Ke=null,Le=null,Qe=null,Vl=new Map,Jl=new Map,Re=[],Rv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Bs(a,e){switch(a){case"focusin":case"focusout":Ke=null;break;case"dragenter":case"dragleave":Le=null;break;case"mouseover":case"mouseout":Qe=null;break;case"pointerover":case"pointerout":Vl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Jl.delete(e.pointerId)}}function vl(a,e,n,l,t,u){return a===null||a.nativeEvent!==u?(a={blockedOn:e,domEventName:n,eventSystemFlags:l,nativeEvent:u,targetContainers:[t]},e!==null&&(e=ll(e),e!==null&&qd(e)),a):(a.eventSystemFlags|=l,e=a.targetContainers,t!==null&&e.indexOf(t)===-1&&e.push(t),a)}function xv(a,e,n,l,t){switch(e){case"focusin":return Ke=vl(Ke,a,e,n,l,t),!0;case"dragenter":return Le=vl(Le,a,e,n,l,t),!0;case"mouseover":return Qe=vl(Qe,a,e,n,l,t),!0;case"pointerover":var u=t.pointerId;return Vl.set(u,vl(Vl.get(u)||null,a,e,n,l,t)),!0;case"gotpointercapture":return u=t.pointerId,Jl.set(u,vl(Jl.get(u)||null,a,e,n,l,t)),!0}return!1}function Hd(a){var e=jn(a.target);if(e!==null){var n=Fl(e);if(n!==null){if(e=n.tag,e===13){if(e=of(n),e!==null){a.blockedOn=e,Mm(a.priority,function(){if(n.tag===13){var l=qa();l=Eo(l);var t=tl(n,l);t!==null&&Ba(t,n,l),rc(n,l)}});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){a.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}a.blockedOn=null}function Qt(a){if(a.blockedOn!==null)return!1;for(var e=a.targetContainers;0<e.length;){var n=mo(a.nativeEvent);if(n===null){n=a.nativeEvent;var l=new n.constructor(n.type,n);Ui=l,n.target.dispatchEvent(l),Ui=null}else return e=ll(n),e!==null&&qd(e),a.blockedOn=n,!1;e.shift()}return!0}function Hs(a,e,n){Qt(a)&&n.delete(e)}function Cv(){ho=!1,Ke!==null&&Qt(Ke)&&(Ke=null),Le!==null&&Qt(Le)&&(Le=null),Qe!==null&&Qt(Qe)&&(Qe=null),Vl.forEach(Hs),Jl.forEach(Hs)}function Mt(a,e){a.blockedOn===e&&(a.blockedOn=null,ho||(ho=!0,ca.unstable_scheduleCallback(ca.unstable_NormalPriority,Cv)))}var jt=null;function Ys(a){jt!==a&&(jt=a,ca.unstable_scheduleCallback(ca.unstable_NormalPriority,function(){jt===a&&(jt=null);for(var e=0;e<a.length;e+=3){var n=a[e],l=a[e+1],t=a[e+2];if(typeof l!="function"){if(mc(l||n)===null)continue;break}var u=ll(n);u!==null&&(a.splice(e,3),e-=3,Vi(u,{pending:!0,data:t,method:n.method,action:l},l,t))}}))}function wl(a){function e(c){return Mt(c,a)}Ke!==null&&Mt(Ke,a),Le!==null&&Mt(Le,a),Qe!==null&&Mt(Qe,a),Vl.forEach(e),Jl.forEach(e);for(var n=0;n<Re.length;n++){var l=Re[n];l.blockedOn===a&&(l.blockedOn=null)}for(;0<Re.length&&(n=Re[0],n.blockedOn===null);)Hd(n),n.blockedOn===null&&Re.shift();if(n=(a.ownerDocument||a).$$reactFormReplay,n!=null)for(l=0;l<n.length;l+=3){var t=n[l],u=n[l+1],i=t[ja]||null;if(typeof u=="function")i||Ys(n);else if(i){var o=null;if(u&&u.hasAttribute("formAction")){if(t=u,i=u[ja]||null)o=i.formAction;else if(mc(t)!==null)continue}else o=i.action;typeof o=="function"?n[l+1]=o:(n.splice(l,3),l-=3),Ys(n)}}}function hc(a){this._internalRoot=a}Bu.prototype.render=hc.prototype.render=function(a){var e=this._internalRoot;if(e===null)throw Error(b(409));var n=e.current,l=qa();Gd(n,l,a,e,null,null)};Bu.prototype.unmount=hc.prototype.unmount=function(){var a=this._internalRoot;if(a!==null){this._internalRoot=null;var e=a.containerInfo;Gd(a.current,2,null,a,null,null),Cu(),e[nl]=null}};function Bu(a){this._internalRoot=a}Bu.prototype.unstable_scheduleHydration=function(a){if(a){var e=gf();a={blockedOn:null,target:a,priority:e};for(var n=0;n<Re.length&&e!==0&&e<Re[n].priority;n++);Re.splice(n,0,a),n===0&&Hd(a)}};var ks=tf.version;if(ks!=="19.1.0")throw Error(b(527,ks,"19.1.0"));k.findDOMNode=function(a){var e=a._reactInternals;if(e===void 0)throw typeof a.render=="function"?Error(b(188)):(a=Object.keys(a).join(","),Error(b(268,a)));return a=sm(e),a=a!==null?cf(a):null,a=a===null?null:a.stateNode,a};var _v={bundleType:0,version:"19.1.0",rendererPackageName:"react-dom",currentDispatcherRef:z,reconcilerVersion:"19.1.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var zt=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zt.isDisabled&&zt.supportsFiber)try{Wl=zt.inject(_v),_a=zt}catch{}}Ou.createRoot=function(a,e){if(!uf(a))throw Error(b(299));var n=!1,l="",t=Cr,u=_r,i=Gr,o=null;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(l=e.identifierPrefix),e.onUncaughtError!==void 0&&(t=e.onUncaughtError),e.onCaughtError!==void 0&&(u=e.onCaughtError),e.onRecoverableError!==void 0&&(i=e.onRecoverableError),e.unstable_transitionCallbacks!==void 0&&(o=e.unstable_transitionCallbacks)),e=Cd(a,1,!1,null,null,n,l,t,u,i,o,null),a[nl]=e.current,cc(a),new hc(e)};Ou.hydrateRoot=function(a,e,n){if(!uf(a))throw Error(b(299));var l=!1,t="",u=Cr,i=_r,o=Gr,c=null,r=null;return n!=null&&(n.unstable_strictMode===!0&&(l=!0),n.identifierPrefix!==void 0&&(t=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(i=n.onCaughtError),n.onRecoverableError!==void 0&&(o=n.onRecoverableError),n.unstable_transitionCallbacks!==void 0&&(c=n.unstable_transitionCallbacks),n.formState!==void 0&&(r=n.formState)),e=Cd(a,1,!0,e,n??null,l,t,u,i,o,c,r),e.context=_d(null),n=e.current,l=qa(),l=Eo(l),t=Be(l),t.callback=null,He(n,t,l),n=l,e.current.lanes=n,Pl(e,n),ie(e),a[nl]=e.current,cc(a),new Bu(e)};Ou.version="19.1.0";function Yd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Yd)}catch(a){console.error(a)}}Yd(),Ps.exports=Ou;var Gv=Ps.exports;const qv=[{id:9,title:"Chegada em Osaka à noite",city:"Osaka"},{id:10,title:"Doguyasuji, Kuromon, Shinsaibashi e Dotonbori",city:"Osaka"},{id:11,title:"Castelo de Osaka e Umeda",city:"Osaka"},{id:12,title:"Shinsekai, Tsutenkaku e Tennoji",city:"Osaka"},{id:13,title:"Kyoto, Fushimi Inari, Kiyomizudera, Nishiki e Gion",city:"Kyoto"},{id:14,title:"Nara e Dotonbori",city:"Nara"},{id:15,title:"Universal Studios Japan",city:"Osaka"},{id:16,title:"Kyoto, Arashiyama, Kinkakuji e Pontocho",city:"Kyoto"},{id:17,title:"Katsuoji, Minoh Falls e Osaka Castle Illuminage",city:"Osaka"},{id:18,title:"Shinkansen para Tóquio e Shinjuku",city:"Tóquio"},{id:19,title:"Shibuya, Harajuku e Omotesando",city:"Tóquio"},{id:20,title:"Ginza e Tokyo Skytree",city:"Tóquio"},{id:21,title:"DisneySea",city:"Tóquio"},{id:22,title:"Hekkerun Coffee, Tokyo Station, Akasaka, Akihabara e Roppongi",city:"Tóquio"},{id:23,title:"Disneyland",city:"Tóquio"},{id:24,title:"Yokohama Chinatown e Shinjuku",city:"Yokohama"},{id:25,title:"Tsukiji, TeamLab Planets e Odaiba",city:"Tóquio"},{id:26,title:"Monte Fuji e Kawaguchiko",city:"Monte Fuji"},{id:27,title:"Asakusa, fabricação de anel e Ameya Yokocho",city:"Tóquio"},{id:28,title:"Retorno ao Brasil",city:"Tóquio"}],Bv=[{days:[10],title:"10/12 — Den Den Town, Namba e Dotonbori",body:`Este provavelmente será um dos melhores dias de compras da sua viagem.

Den Den Town é o equivalente de Osaka a Akihabara. Como você estará hospedado dentro do bairro, também poderá voltar às lojas em outros dias sem precisar deslocar todo o grupo.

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

Uma das minhas prioridades para você. Boa variedade de jogos usados, consoles, figures e colecionáveis.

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

Ordem sugerida saindo do Airbnb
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

Os R$ 1.275 dos AirPods são uma referência das suas anotações, não um preço confirmado para dezembro.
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

A loja que você anotou como Takarasoko provavelmente é a Otakara Soko (お宝創庫).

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

Uma das lojas mais interessantes para seu perfil. Procure consoles antigos, controles, eletrônicos e produtos JUNK.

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

Com seu limite de R$ 800, priorizaria cartas avulsas que você realmente queira colecionar, produtos comemorativos e exclusivos japoneses, em vez de gastar tudo em boosters aleatórios.
`},{days:[24],title:"24/12 — Yokohama e Shinjuku",body:`Yokohama
Como vocês já estarão em Chinatown, pode valer a pena procurar uma unidade do BOOKOFF ou Surugaya na região central de Yokohama, caso sobre tempo.

Não faria um desvio longo, porque Shinjuku também oferece boas oportunidades.

Shinjuku — roupas esportivas e eletrônicos
新宿にできた大注目ショップ「Alpen TOKYO」を探検！ ニューバランス「THE CITY」も十分な品揃え!! (2022年4月15日掲載) - ライブドアニュース
Alpen Tokyo

Principal loja da sua lista para roupas esportivas e tênis. Procure New Balance, Asics, Nike, Adidas e Mizuno.

Prioridade muito alta para você
Google Maps

O New Balance 530 por R$ 260 que você anotou seria uma excelente compra, mas trate esse valor como referência, não como preço garantido.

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
`}],Hv=`
Guia de compras no Japão — 09 a 28 de dezembro de 2026
Vou utilizar seu roteiro como referência, sem modificar os passeios do grupo. A ideia é que você tenha um guia paralelo de compras, podendo aproveitar cada região conforme o tempo disponível.

Considerando seus gostos e os R$ 13 mil destinados à alimentação e compras, vou priorizar:

Games retrô, consoles antigos e edições japonesas.

Produtos difíceis de encontrar no Brasil.

Mangás, boxes e colecionáveis.

TCG Pokémon e One Piece (limite de R$ 800).

Eletrônicos e acessórios gamer.

Renovação do guarda-roupa na Uniqlo.

Tênis e roupas esportivas.

Uma grande vantagem da sua viagem é que seu Airbnb em Osaka fica dentro da região de Den Den Town, um dos principais polos de games e eletrônicos usados do Japão. Eu aproveitaria bastante Osaka para pesquisar preços antes de chegar a Akihabara.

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

Den Den Town é o equivalente de Osaka a Akihabara. Como você estará hospedado dentro do bairro, também poderá voltar às lojas em outros dias sem precisar deslocar todo o grupo.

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

Uma das minhas prioridades para você. Boa variedade de jogos usados, consoles, figures e colecionáveis.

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

Ordem sugerida saindo do Airbnb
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

Os R$ 1.275 dos AirPods são uma referência das suas anotações, não um preço confirmado para dezembro.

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

A loja que você anotou como Takarasoko provavelmente é a Otakara Soko (お宝創庫).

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

Uma das lojas mais interessantes para seu perfil. Procure consoles antigos, controles, eletrônicos e produtos JUNK.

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

Com seu limite de R$ 800, priorizaria cartas avulsas que você realmente queira colecionar, produtos comemorativos e exclusivos japoneses, em vez de gastar tudo em boosters aleatórios.

24/12 — Yokohama e Shinjuku
Yokohama
Como vocês já estarão em Chinatown, pode valer a pena procurar uma unidade do BOOKOFF ou Surugaya na região central de Yokohama, caso sobre tempo.

Não faria um desvio longo, porque Shinjuku também oferece boas oportunidades.

Shinjuku — roupas esportivas e eletrônicos
新宿にできた大注目ショップ「Alpen TOKYO」を探検！ ニューバランス「THE CITY」も十分な品揃え!! (2022年4月15日掲載) - ライブドアニュース
Alpen Tokyo

Principal loja da sua lista para roupas esportivas e tênis. Procure New Balance, Asics, Nike, Adidas e Mizuno.

Prioridade muito alta para você
Google Maps

O New Balance 530 por R$ 260 que você anotou seria uma excelente compra, mas trate esse valor como referência, não como preço garantido.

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
`,Yv=`# **Japão 2026: logística, compras e ingressos**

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
`,Ra={days:qv,shoppingDays:Bv,shopping:Hv,logistics:Yv},vc=a=>new Date(Date.UTC(2026,11,a)),Ks=a=>vc(a).toLocaleDateString("pt-BR",{weekday:"long",day:"numeric",month:"long",timeZone:"UTC"}),kv=a=>"https://www.google.com/maps/search/?api=1&query="+encodeURIComponent(a+" Japão"),Kv=Number(new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo",day:"numeric"}).format(new Date)),vo=new Intl.DateTimeFormat("sv-SE",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date),Ls=vo<"2026-12-09"?9:vo>"2026-12-28"?28:Kv,Dt=Math.max(0,Math.ceil((vc(9).getTime()-Date.parse(vo))/864e5)),Lv=a=>a.replace(/ e /g,", ").split(", ").filter(Boolean);function Nt(a,e){const[n,l]=Sa.useState(()=>{try{return JSON.parse(localStorage.getItem("japan-v1-"+a)||"null")??e}catch{return e}});return Sa.useEffect(()=>{localStorage.setItem("japan-v1-"+a,JSON.stringify(n))},[n,a]),[n,l]}function Ut({value:a}){return v.jsx("div",{className:"document",children:a.split(`
`).filter(e=>e.trim()).map((e,n)=>{const l=e.replace(/^>\s*/,"").replace(/\\([.+])/g,"$1").replace(/\*\*/g,"").trim(),t=l.match(/^\*?\s*\[([^\]]+)\]\((https?:[^)]+)\)/);return t?v.jsxs("a",{href:t[2],target:"_blank",rel:"noreferrer",children:[t[1]," ↗"]},n):l.startsWith("#")?v.jsx("h3",{children:l.replace(/^#+\s*/,"")},n):v.jsx("p",{children:l},n)})})}function Qv(){var F;const[a,e]=Sa.useState("Início"),[n,l]=Sa.useState(Ls),[t,u]=Sa.useState(!1),[i,o]=Sa.useState("Roteiro"),[c,r]=Sa.useState(""),[p,y]=Sa.useState("Todos"),[d,h]=Nt("theme","dark"),[M,j]=Nt("done",[]),[_,f]=Nt("fav",[]),[s,m]=Nt("notes",[]),[g,O]=Sa.useState(""),[D,A]=Sa.useState(navigator.onLine),[E,w]=Sa.useState("");Sa.useEffect(()=>{document.documentElement.dataset.theme=d},[d]),Sa.useEffect(()=>{const S=()=>A(navigator.onLine);return window.addEventListener("online",S),window.addEventListener("offline",S),()=>{window.removeEventListener("online",S),window.removeEventListener("offline",S)}},[]);const N=Ra.days.find(S=>S.id===n),ma=Ra.shoppingDays.filter(S=>S.days.includes(n)),Da=(S,H,wa)=>wa(H.includes(S)?H.filter(Pa=>Pa!==S):[...H,S]),rt=S=>{e(S),u(!1),w(""),r(""),y("Todos"),window.scrollTo(0,0)},Fe=S=>{l(S),e("Roteiro"),u(!0),o("Roteiro"),window.scrollTo(0,0)},yn=(S,H=!1)=>v.jsxs("section",{className:"hero",children:[v.jsxs("div",{className:"art "+(S.id<18?"osaka":"tokyo"),children:[v.jsx("span",{className:"kanji",children:S.city==="Kyoto"?"京都":S.city==="Monte Fuji"?"富士山":S.id<18?"大阪":"東京"}),v.jsx("div",{className:"sun"}),v.jsx("div",{className:"mountain"}),v.jsx("span",{className:"artlabel",children:"日本 · 2026"})]}),v.jsxs("div",{className:"heroText",children:[v.jsx("small",{children:H?"09 — 28 DE DEZEMBRO":Ks(S.id)}),v.jsx("h1",{children:H?"O Japão nos espera.":S.title}),v.jsx("p",{children:H?"20 dias · 8 viajantes · Muitas descobertas":S.city+" · Dia "+(S.id-8)+" de 20"})]})]}),T=S=>v.jsx("div",{className:"timeline",children:Lv(S.title).map((H,wa)=>{const Pa=S.id+"-"+wa;return v.jsxs("article",{className:"activity",children:[v.jsx("button",{className:"check "+(M.includes(Pa)?"checked":""),onClick:()=>Da(Pa,M,j),"aria-label":"Marcar atividade",children:M.includes(Pa)?"✓":wa+1}),v.jsxs("div",{className:"activityBody",children:[v.jsx("strong",{children:H}),v.jsx("small",{children:S.city}),v.jsxs("div",{className:"actions",children:[v.jsx("a",{href:kv(H+" "+S.city),target:"_blank",rel:"noreferrer",children:"↗ Google Maps"}),v.jsxs("button",{onClick:()=>Da(H,_,f),children:[_.includes(H)?"★":"☆"," Favorito"]})]})]})]},Pa)})}),R=v.jsx("div",{className:"dates",children:Ra.days.map(S=>v.jsxs("button",{className:S.id===n?"active":"",onClick:()=>l(S.id),children:[v.jsx("small",{children:vc(S.id).toLocaleDateString("pt-BR",{weekday:"short",timeZone:"UTC"}).replace(".","")}),v.jsx("b",{children:S.id})]},S.id))}),U=S=>v.jsx("div",{className:"stack",children:S.map(H=>v.jsxs("details",{className:"panel",children:[v.jsx("summary",{children:H.title}),v.jsx(Ut,{value:H.body})]},H.title))});return v.jsxs(v.Fragment,{children:[v.jsxs("main",{children:[v.jsxs("header",{children:[v.jsxs("div",{children:[v.jsxs("small",{children:[new Date().toLocaleDateString("pt-BR",{timeZone:"Asia/Tokyo",weekday:"long",day:"numeric",month:"long"})," · Japão"]}),v.jsxs("h2",{children:["Japan Trip ",v.jsx("span",{children:"🇯🇵"})]})]}),v.jsx("button",{className:"icon",onClick:()=>h(d==="dark"?"light":"dark"),"aria-label":"Alternar tema",children:d==="dark"?"☀":"☾"})]}),!D&&v.jsx("p",{className:"online",children:"● Offline · guia disponível"}),a==="Início"&&v.jsxs(v.Fragment,{children:[yn(N,!0),v.jsxs("div",{className:"stats",children:[v.jsxs("div",{className:"panel",children:[v.jsx("small",{children:Dt?"Contagem regressiva":"Sua viagem"}),v.jsx("h2",{children:Dt?Dt+" dias":"Dia "+(Ls-8)+"/20"}),v.jsx("small",{children:Dt?"Até a chegada":"Explore o roteiro"})]}),v.jsxs("div",{className:"panel",children:[v.jsx("small",{children:"Destino"}),v.jsx("h2",{children:N.city}),v.jsx("small",{children:Ks(N.id)})]})]}),v.jsx("h2",{children:"Próximos dias"}),R,v.jsxs("div",{className:"sectionTitle",children:[v.jsxs("h2",{children:["Dia ",N.id-8," — ",N.city]}),v.jsx("button",{onClick:()=>Fe(N.id),children:"Ver dia →"})]}),T(N),ma.length>0&&v.jsxs(v.Fragment,{children:[v.jsx("h2",{children:"Compras próximas"}),U(ma)]}),v.jsxs("div",{className:"panel",children:[v.jsx("b",{children:"💡 Dica do dia"}),v.jsx("p",{children:"Leve o passaporte e confira horários e reservas antes de sair."})]})]}),a==="Roteiro"&&(t?v.jsxs(v.Fragment,{children:[v.jsx("button",{className:"back",onClick:()=>u(!1),children:"← Todos os dias"}),yn(N),R,v.jsx("div",{className:"tabs",children:["Roteiro","Compras","Transporte"].map(S=>v.jsx("button",{className:i===S?"chosen":"",onClick:()=>o(S),children:S},S))}),i==="Roteiro"?T(N):i==="Compras"?ma.length?U(ma):v.jsx("p",{children:"Sem compras programadas."}):v.jsx(Ut,{value:((F=Ra.logistics.split("## **3")[1])==null?void 0:F.split("## **4")[0])||Ra.logistics}),v.jsxs("div",{className:"sectionTitle",children:[v.jsx("button",{disabled:n===9,onClick:()=>Fe(n-1),children:"← Dia anterior"}),v.jsx("button",{disabled:n===28,onClick:()=>Fe(n+1),children:"Próximo dia →"})]})]}):v.jsxs(v.Fragment,{children:[v.jsx("h1",{children:"Seu roteiro"}),v.jsx("p",{children:"20 dias pelo Japão, na ordem original."}),v.jsx("div",{className:"tabs filters",children:["Todos",...new Set(Ra.days.map(S=>S.city))].map(S=>v.jsx("button",{className:p===S?"chosen":"",onClick:()=>y(S),children:S},S))}),Ra.days.filter(S=>p==="Todos"||S.city===p).map(S=>v.jsxs("button",{className:"dayCard",onClick:()=>Fe(S.id),children:[v.jsxs("div",{className:"dayNum",children:[v.jsx("small",{children:"DEZ"}),v.jsx("b",{children:S.id})]}),v.jsxs("div",{children:[v.jsxs("small",{children:["Dia ",S.id-8," · ",S.city]}),v.jsx("strong",{children:S.title})]}),v.jsx("span",{children:"›"})]},S.id))]})),a==="Compras"&&v.jsxs(v.Fragment,{children:[v.jsx("h1",{children:"Guia de compras"}),v.jsx("p",{children:"Garimpe sem alterar os passeios do grupo."}),v.jsxs("div",{className:"panel",children:[v.jsx("strong",{children:"Games retrô · TCG · Eletrônicos · Roupas"}),v.jsx("p",{children:"Leve passaporte e compare preços. TCG: limite pessoal de R$ 800."})]}),v.jsx("input",{placeholder:"Buscar loja, região ou produto...",value:c,onChange:S=>r(S.target.value)}),U(Ra.shoppingDays.filter(S=>(S.title+S.body).toLocaleLowerCase().includes(c.toLocaleLowerCase()))),v.jsxs("details",{className:"panel",children:[v.jsx("summary",{children:"Guia completo, comparativos e regiões extras"}),v.jsx(Ut,{value:Ra.shopping})]})]}),a==="Explorar"&&v.jsxs(v.Fragment,{children:[v.jsx("h1",{children:"Explore o Japão"}),v.jsx("input",{placeholder:"Buscar atrações ou bairros",value:c,onChange:S=>r(S.target.value)}),Ra.days.filter(S=>(S.title+S.city).toLowerCase().includes(c.toLowerCase())).map(S=>v.jsxs("button",{className:"dayCard",onClick:()=>Fe(S.id),children:[v.jsxs("div",{children:[v.jsxs("small",{children:[S.city," · ",S.id,"/12"]}),v.jsx("strong",{children:S.title})]}),v.jsx("span",{children:"›"})]},S.id)),U(Ra.shoppingDays.filter(S=>c&&(S.title+S.body).toLowerCase().includes(c.toLowerCase())))]}),a==="Mais"&&v.jsxs(v.Fragment,{children:[v.jsx("h1",{children:"Mais informações"}),["Logística e dicas","Reservas","Favoritos","Checklist","Instalar aplicativo","Hospedagem"].map(S=>v.jsxs("button",{className:"dayCard",onClick:()=>w(E===S?"":S),children:[v.jsx("strong",{children:S}),v.jsx("span",{children:E===S?"⌄":"›"})]},S)),E==="Logística e dicas"&&v.jsx(Ut,{value:Ra.logistics}),E==="Reservas"&&[15,21,23,25,27].map(S=>{var H;return v.jsxs("div",{className:"panel",children:[v.jsxs("b",{children:[S,"/12 · ",(H=Ra.days.find(wa=>wa.id===S))==null?void 0:H.title]}),v.jsx("p",{children:S===27?"Fabricação de anel · 13h":"Ingresso resolvido"})]},S)}),E==="Favoritos"&&_.map(S=>v.jsxs("div",{className:"panel",children:[S," ",v.jsx("button",{onClick:()=>Da(S,_,f),children:"Remover"})]},S)),E==="Checklist"&&v.jsxs(v.Fragment,{children:[v.jsx("form",{onSubmit:S=>{S.preventDefault(),g.trim()&&(m([...s,g.trim()]),O(""))},children:v.jsx("input",{placeholder:"Adicionar item",value:g,onChange:S=>O(S.target.value)})}),["Passaporte","Visit Japan Web","Cartão IC","Ingressos","Carregador","Organizar malas",...s].map((S,H)=>v.jsxs("label",{className:"panel checklist",children:[v.jsx("input",{type:"checkbox",checked:M.includes("list-"+S),onChange:()=>Da("list-"+S,M,j)}),S]},H))]}),E==="Instalar aplicativo"&&v.jsxs("div",{className:"panel",children:[v.jsx("h3",{children:"iPhone"}),v.jsx("p",{children:"Abra no Safari, toque em Compartilhar e depois em Adicionar à Tela de Início."}),v.jsx("h3",{children:"Android"}),v.jsx("p",{children:"Abra no Chrome e escolha Instalar aplicativo no menu. Aguarde o primeiro carregamento completo para uso offline."})]}),E==="Hospedagem"&&v.jsxs("div",{className:"panel",children:[v.jsx("p",{children:"09–18/12 · Osaka · Nipponbashi · estação Ebisucho"}),v.jsx("p",{children:"18–28/12 · Tóquio · Kagurazaka"}),v.jsx("small",{children:"Endereços completos omitidos da versão pública."})]})]})]}),v.jsx("nav",{children:[["⌂","Início"],["▦","Roteiro"],["♧","Compras"],["◎","Explorar"],["☰","Mais"]].map(([S,H])=>v.jsxs("button",{className:a===H?"current":"",onClick:()=>rt(H),children:[v.jsx("span",{children:S}),H]},H))})]})}Gv.createRoot(document.getElementById("root")).render(v.jsx(Qv,{}));"serviceWorker"in navigator&&window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js"));
