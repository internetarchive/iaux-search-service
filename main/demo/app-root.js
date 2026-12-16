const dt=function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerpolicy&&(s.referrerPolicy=r.referrerpolicy),r.crossorigin==="use-credentials"?s.credentials="include":r.crossorigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}};dt();/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */function l(n,e,t,i){var r=arguments.length,s=r<3?e:i===null?i=Object.getOwnPropertyDescriptor(e,t):i,a;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")s=Reflect.decorate(n,e,t,i);else for(var u=n.length-1;u>=0;u--)(a=n[u])&&(s=(r<3?a(s):r>3?a(e,t,s):a(e,t))||s);return r>3&&s&&Object.defineProperty(e,t,s),s}/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const le=window,Ce=le.ShadowRoot&&(le.ShadyCSS===void 0||le.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Pe=Symbol(),Ve=new WeakMap;class tt{constructor(e,t,i){if(this._$cssResult$=!0,i!==Pe)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o;const t=this.t;if(Ce&&e===void 0){const i=t!==void 0&&t.length===1;i&&(e=Ve.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Ve.set(t,e))}return e}toString(){return this.cssText}}const ut=n=>new tt(typeof n=="string"?n:n+"",void 0,Pe),it=(n,...e)=>{const t=n.length===1?n[0]:e.reduce((i,r,s)=>i+(a=>{if(a._$cssResult$===!0)return a.cssText;if(typeof a=="number")return a;throw Error("Value passed to 'css' function must be a 'css' function result: "+a+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+n[s+1],n[0]);return new tt(t,n,Pe)},ct=(n,e)=>{Ce?n.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet):e.forEach(t=>{const i=document.createElement("style"),r=le.litNonce;r!==void 0&&i.setAttribute("nonce",r),i.textContent=t.cssText,n.appendChild(i)})},Le=Ce?n=>n:n=>n instanceof CSSStyleSheet?(e=>{let t="";for(const i of e.cssRules)t+=i.cssText;return ut(t)})(n):n;/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var me;const oe=window,He=oe.trustedTypes,ht=He?He.emptyScript:"",qe=oe.reactiveElementPolyfillSupport,Ee={toAttribute(n,e){switch(e){case Boolean:n=n?ht:null;break;case Object:case Array:n=n==null?n:JSON.stringify(n)}return n},fromAttribute(n,e){let t=n;switch(e){case Boolean:t=n!==null;break;case Number:t=n===null?null:Number(n);break;case Object:case Array:try{t=JSON.parse(n)}catch{t=null}}return t}},rt=(n,e)=>e!==n&&(e==e||n==n),we={attribute:!0,type:String,converter:Ee,reflect:!1,hasChanged:rt};class q extends HTMLElement{constructor(){super(),this._$Ei=new Map,this.isUpdatePending=!1,this.hasUpdated=!1,this._$El=null,this.u()}static addInitializer(e){var t;(t=this.h)!==null&&t!==void 0||(this.h=[]),this.h.push(e)}static get observedAttributes(){this.finalize();const e=[];return this.elementProperties.forEach((t,i)=>{const r=this._$Ep(i,t);r!==void 0&&(this._$Ev.set(r,i),e.push(r))}),e}static createProperty(e,t=we){if(t.state&&(t.attribute=!1),this.finalize(),this.elementProperties.set(e,t),!t.noAccessor&&!this.prototype.hasOwnProperty(e)){const i=typeof e=="symbol"?Symbol():"__"+e,r=this.getPropertyDescriptor(e,i,t);r!==void 0&&Object.defineProperty(this.prototype,e,r)}}static getPropertyDescriptor(e,t,i){return{get(){return this[t]},set(r){const s=this[e];this[t]=r,this.requestUpdate(e,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)||we}static finalize(){if(this.hasOwnProperty("finalized"))return!1;this.finalized=!0;const e=Object.getPrototypeOf(this);if(e.finalize(),this.elementProperties=new Map(e.elementProperties),this._$Ev=new Map,this.hasOwnProperty("properties")){const t=this.properties,i=[...Object.getOwnPropertyNames(t),...Object.getOwnPropertySymbols(t)];for(const r of i)this.createProperty(r,t[r])}return this.elementStyles=this.finalizeStyles(this.styles),!0}static finalizeStyles(e){const t=[];if(Array.isArray(e)){const i=new Set(e.flat(1/0).reverse());for(const r of i)t.unshift(Le(r))}else e!==void 0&&t.push(Le(e));return t}static _$Ep(e,t){const i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}u(){var e;this._$E_=new Promise(t=>this.enableUpdating=t),this._$AL=new Map,this._$Eg(),this.requestUpdate(),(e=this.constructor.h)===null||e===void 0||e.forEach(t=>t(this))}addController(e){var t,i;((t=this._$ES)!==null&&t!==void 0?t:this._$ES=[]).push(e),this.renderRoot!==void 0&&this.isConnected&&((i=e.hostConnected)===null||i===void 0||i.call(e))}removeController(e){var t;(t=this._$ES)===null||t===void 0||t.splice(this._$ES.indexOf(e)>>>0,1)}_$Eg(){this.constructor.elementProperties.forEach((e,t)=>{this.hasOwnProperty(t)&&(this._$Ei.set(t,this[t]),delete this[t])})}createRenderRoot(){var e;const t=(e=this.shadowRoot)!==null&&e!==void 0?e:this.attachShadow(this.constructor.shadowRootOptions);return ct(t,this.constructor.elementStyles),t}connectedCallback(){var e;this.renderRoot===void 0&&(this.renderRoot=this.createRenderRoot()),this.enableUpdating(!0),(e=this._$ES)===null||e===void 0||e.forEach(t=>{var i;return(i=t.hostConnected)===null||i===void 0?void 0:i.call(t)})}enableUpdating(e){}disconnectedCallback(){var e;(e=this._$ES)===null||e===void 0||e.forEach(t=>{var i;return(i=t.hostDisconnected)===null||i===void 0?void 0:i.call(t)})}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$EO(e,t,i=we){var r;const s=this.constructor._$Ep(e,i);if(s!==void 0&&i.reflect===!0){const a=(((r=i.converter)===null||r===void 0?void 0:r.toAttribute)!==void 0?i.converter:Ee).toAttribute(t,i.type);this._$El=e,a==null?this.removeAttribute(s):this.setAttribute(s,a),this._$El=null}}_$AK(e,t){var i;const r=this.constructor,s=r._$Ev.get(e);if(s!==void 0&&this._$El!==s){const a=r.getPropertyOptions(s),u=typeof a.converter=="function"?{fromAttribute:a.converter}:((i=a.converter)===null||i===void 0?void 0:i.fromAttribute)!==void 0?a.converter:Ee;this._$El=s,this[s]=u.fromAttribute(t,a.type),this._$El=null}}requestUpdate(e,t,i){let r=!0;e!==void 0&&(((i=i||this.constructor.getPropertyOptions(e)).hasChanged||rt)(this[e],t)?(this._$AL.has(e)||this._$AL.set(e,t),i.reflect===!0&&this._$El!==e&&(this._$EC===void 0&&(this._$EC=new Map),this._$EC.set(e,i))):r=!1),!this.isUpdatePending&&r&&(this._$E_=this._$Ej())}async _$Ej(){this.isUpdatePending=!0;try{await this._$E_}catch(t){Promise.reject(t)}const e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){var e;if(!this.isUpdatePending)return;this.hasUpdated,this._$Ei&&(this._$Ei.forEach((r,s)=>this[s]=r),this._$Ei=void 0);let t=!1;const i=this._$AL;try{t=this.shouldUpdate(i),t?(this.willUpdate(i),(e=this._$ES)===null||e===void 0||e.forEach(r=>{var s;return(s=r.hostUpdate)===null||s===void 0?void 0:s.call(r)}),this.update(i)):this._$Ek()}catch(r){throw t=!1,this._$Ek(),r}t&&this._$AE(i)}willUpdate(e){}_$AE(e){var t;(t=this._$ES)===null||t===void 0||t.forEach(i=>{var r;return(r=i.hostUpdated)===null||r===void 0?void 0:r.call(i)}),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$Ek(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$E_}shouldUpdate(e){return!0}update(e){this._$EC!==void 0&&(this._$EC.forEach((t,i)=>this._$EO(i,this[i],t)),this._$EC=void 0),this._$Ek()}updated(e){}firstUpdated(e){}}q.finalized=!0,q.elementProperties=new Map,q.elementStyles=[],q.shadowRootOptions={mode:"open"},qe==null||qe({ReactiveElement:q}),((me=oe.reactiveElementVersions)!==null&&me!==void 0?me:oe.reactiveElementVersions=[]).push("1.4.1");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var ye;const de=window,B=de.trustedTypes,ze=B?B.createPolicy("lit-html",{createHTML:n=>n}):void 0,O=`lit$${(Math.random()+"").slice(9)}$`,nt="?"+O,pt=`<${nt}>`,j=document,te=(n="")=>j.createComment(n),ie=n=>n===null||typeof n!="object"&&typeof n!="function",st=Array.isArray,gt=n=>st(n)||typeof(n==null?void 0:n[Symbol.iterator])=="function",X=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Be=/-->/g,je=/>/g,F=RegExp(`>|[ 	
\f\r](?:([^\\s"'>=/]+)([ 	
\f\r]*=[ 	
\f\r]*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Je=/'/g,We=/"/g,at=/^(?:script|style|textarea|title)$/i,ft=n=>(e,...t)=>({_$litType$:n,strings:e,values:t}),y=ft(1),J=Symbol.for("lit-noChange"),w=Symbol.for("lit-nothing"),Ge=new WeakMap,_t=(n,e,t)=>{var i,r;const s=(i=t==null?void 0:t.renderBefore)!==null&&i!==void 0?i:e;let a=s._$litPart$;if(a===void 0){const u=(r=t==null?void 0:t.renderBefore)!==null&&r!==void 0?r:null;s._$litPart$=a=new ae(e.insertBefore(te(),u),u,void 0,t!=null?t:{})}return a._$AI(n),a},z=j.createTreeWalker(j,129,null,!1),vt=(n,e)=>{const t=n.length-1,i=[];let r,s=e===2?"<svg>":"",a=X;for(let d=0;d<t;d++){const p=n[d];let v,h,f=-1,_=0;for(;_<p.length&&(a.lastIndex=_,h=a.exec(p),h!==null);)_=a.lastIndex,a===X?h[1]==="!--"?a=Be:h[1]!==void 0?a=je:h[2]!==void 0?(at.test(h[2])&&(r=RegExp("</"+h[2],"g")),a=F):h[3]!==void 0&&(a=F):a===F?h[0]===">"?(a=r!=null?r:X,f=-1):h[1]===void 0?f=-2:(f=a.lastIndex-h[2].length,v=h[1],a=h[3]===void 0?F:h[3]==='"'?We:Je):a===We||a===Je?a=F:a===Be||a===je?a=X:(a=F,r=void 0);const m=a===F&&n[d+1].startsWith("/>")?" ":"";s+=a===X?p+pt:f>=0?(i.push(v),p.slice(0,f)+"$lit$"+p.slice(f)+O+m):p+O+(f===-2?(i.push(void 0),d):m)}const u=s+(n[t]||"<?>")+(e===2?"</svg>":"");if(!Array.isArray(n)||!n.hasOwnProperty("raw"))throw Error("invalid template strings array");return[ze!==void 0?ze.createHTML(u):u,i]};class re{constructor({strings:e,_$litType$:t},i){let r;this.parts=[];let s=0,a=0;const u=e.length-1,d=this.parts,[p,v]=vt(e,t);if(this.el=re.createElement(p,i),z.currentNode=this.el.content,t===2){const h=this.el.content,f=h.firstChild;f.remove(),h.append(...f.childNodes)}for(;(r=z.nextNode())!==null&&d.length<u;){if(r.nodeType===1){if(r.hasAttributes()){const h=[];for(const f of r.getAttributeNames())if(f.endsWith("$lit$")||f.startsWith(O)){const _=v[a++];if(h.push(f),_!==void 0){const m=r.getAttribute(_.toLowerCase()+"$lit$").split(O),A=/([.?@])?(.*)/.exec(_);d.push({type:1,index:s,name:A[2],strings:m,ctor:A[1]==="."?wt:A[1]==="?"?bt:A[1]==="@"?$t:pe})}else d.push({type:6,index:s})}for(const f of h)r.removeAttribute(f)}if(at.test(r.tagName)){const h=r.textContent.split(O),f=h.length-1;if(f>0){r.textContent=B?B.emptyScript:"";for(let _=0;_<f;_++)r.append(h[_],te()),z.nextNode(),d.push({type:2,index:++s});r.append(h[f],te())}}}else if(r.nodeType===8)if(r.data===nt)d.push({type:2,index:s});else{let h=-1;for(;(h=r.data.indexOf(O,h+1))!==-1;)d.push({type:7,index:s}),h+=O.length-1}s++}}static createElement(e,t){const i=j.createElement("template");return i.innerHTML=e,i}}function W(n,e,t=n,i){var r,s,a,u;if(e===J)return e;let d=i!==void 0?(r=t._$Cl)===null||r===void 0?void 0:r[i]:t._$Cu;const p=ie(e)?void 0:e._$litDirective$;return(d==null?void 0:d.constructor)!==p&&((s=d==null?void 0:d._$AO)===null||s===void 0||s.call(d,!1),p===void 0?d=void 0:(d=new p(n),d._$AT(n,t,i)),i!==void 0?((a=(u=t)._$Cl)!==null&&a!==void 0?a:u._$Cl=[])[i]=d:t._$Cu=d),d!==void 0&&(e=W(n,d._$AS(n,e.values),d,i)),e}class mt{constructor(e,t){this.v=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}p(e){var t;const{el:{content:i},parts:r}=this._$AD,s=((t=e==null?void 0:e.creationScope)!==null&&t!==void 0?t:j).importNode(i,!0);z.currentNode=s;let a=z.nextNode(),u=0,d=0,p=r[0];for(;p!==void 0;){if(u===p.index){let v;p.type===2?v=new ae(a,a.nextSibling,this,e):p.type===1?v=new p.ctor(a,p.name,p.strings,this,e):p.type===6&&(v=new Mt(a,this,e)),this.v.push(v),p=r[++d]}u!==(p==null?void 0:p.index)&&(a=z.nextNode(),u++)}return s}m(e){let t=0;for(const i of this.v)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}}class ae{constructor(e,t,i,r){var s;this.type=2,this._$AH=w,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=i,this.options=r,this._$C_=(s=r==null?void 0:r.isConnected)===null||s===void 0||s}get _$AU(){var e,t;return(t=(e=this._$AM)===null||e===void 0?void 0:e._$AU)!==null&&t!==void 0?t:this._$C_}get parentNode(){let e=this._$AA.parentNode;const t=this._$AM;return t!==void 0&&e.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=W(this,e,t),ie(e)?e===w||e==null||e===""?(this._$AH!==w&&this._$AR(),this._$AH=w):e!==this._$AH&&e!==J&&this.$(e):e._$litType$!==void 0?this.T(e):e.nodeType!==void 0?this.k(e):gt(e)?this.O(e):this.$(e)}S(e,t=this._$AB){return this._$AA.parentNode.insertBefore(e,t)}k(e){this._$AH!==e&&(this._$AR(),this._$AH=this.S(e))}$(e){this._$AH!==w&&ie(this._$AH)?this._$AA.nextSibling.data=e:this.k(j.createTextNode(e)),this._$AH=e}T(e){var t;const{values:i,_$litType$:r}=e,s=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=re.createElement(r.h,this.options)),r);if(((t=this._$AH)===null||t===void 0?void 0:t._$AD)===s)this._$AH.m(i);else{const a=new mt(s,this),u=a.p(this.options);a.m(i),this.k(u),this._$AH=a}}_$AC(e){let t=Ge.get(e.strings);return t===void 0&&Ge.set(e.strings,t=new re(e)),t}O(e){st(this._$AH)||(this._$AH=[],this._$AR());const t=this._$AH;let i,r=0;for(const s of e)r===t.length?t.push(i=new ae(this.S(te()),this.S(te()),this,this.options)):i=t[r],i._$AI(s),r++;r<t.length&&(this._$AR(i&&i._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){var i;for((i=this._$AP)===null||i===void 0||i.call(this,!1,!0,t);e&&e!==this._$AB;){const r=e.nextSibling;e.remove(),e=r}}setConnected(e){var t;this._$AM===void 0&&(this._$C_=e,(t=this._$AP)===null||t===void 0||t.call(this,e))}}class pe{constructor(e,t,i,r,s){this.type=1,this._$AH=w,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=s,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=w}get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}_$AI(e,t=this,i,r){const s=this.strings;let a=!1;if(s===void 0)e=W(this,e,t,0),a=!ie(e)||e!==this._$AH&&e!==J,a&&(this._$AH=e);else{const u=e;let d,p;for(e=s[0],d=0;d<s.length-1;d++)p=W(this,u[i+d],t,d),p===J&&(p=this._$AH[d]),a||(a=!ie(p)||p!==this._$AH[d]),p===w?e=w:e!==w&&(e+=(p!=null?p:"")+s[d+1]),this._$AH[d]=p}a&&!r&&this.P(e)}P(e){e===w?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e!=null?e:"")}}class wt extends pe{constructor(){super(...arguments),this.type=3}P(e){this.element[this.name]=e===w?void 0:e}}const yt=B?B.emptyScript:"";class bt extends pe{constructor(){super(...arguments),this.type=4}P(e){e&&e!==w?this.element.setAttribute(this.name,yt):this.element.removeAttribute(this.name)}}class $t extends pe{constructor(e,t,i,r,s){super(e,t,i,r,s),this.type=5}_$AI(e,t=this){var i;if((e=(i=W(this,e,t,0))!==null&&i!==void 0?i:w)===J)return;const r=this._$AH,s=e===w&&r!==w||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,a=e!==w&&(r===w||s);s&&this.element.removeEventListener(this.name,this,r),a&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){var t,i;typeof this._$AH=="function"?this._$AH.call((i=(t=this.options)===null||t===void 0?void 0:t.host)!==null&&i!==void 0?i:this.element,e):this._$AH.handleEvent(e)}}class Mt{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){W(this,e)}}const Qe=de.litHtmlPolyfillSupport;Qe==null||Qe(re,ae),((ye=de.litHtmlVersions)!==null&&ye!==void 0?ye:de.litHtmlVersions=[]).push("2.3.1");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var be,$e;class I extends q{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){var e,t;const i=super.createRenderRoot();return(e=(t=this.renderOptions).renderBefore)!==null&&e!==void 0||(t.renderBefore=i.firstChild),i}update(e){const t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=_t(t,this.renderRoot,this.renderOptions)}connectedCallback(){var e;super.connectedCallback(),(e=this._$Do)===null||e===void 0||e.setConnected(!0)}disconnectedCallback(){var e;super.disconnectedCallback(),(e=this._$Do)===null||e===void 0||e.setConnected(!1)}render(){return J}}I.finalized=!0,I._$litElement$=!0,(be=globalThis.litElementHydrateSupport)===null||be===void 0||be.call(globalThis,{LitElement:I});const Ke=globalThis.litElementPolyfillSupport;Ke==null||Ke({LitElement:I});(($e=globalThis.litElementVersions)!==null&&$e!==void 0?$e:globalThis.litElementVersions=[]).push("3.2.2");/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Te=n=>e=>typeof e=="function"?((t,i)=>(customElements.define(t,i),i))(n,e):((t,i)=>{const{kind:r,elements:s}=i;return{kind:r,elements:s,finisher(a){customElements.define(t,a)}}})(n,e);/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const St=(n,e)=>e.kind==="method"&&e.descriptor&&!("value"in e.descriptor)?{...e,finisher(t){t.createProperty(e.key,n)}}:{kind:"field",key:Symbol(),placement:"own",descriptor:{},originalKey:e.key,initializer(){typeof e.initializer=="function"&&(this[e.key]=e.initializer.call(this))},finisher(t){t.createProperty(e.key,n)}};function ge(n){return(e,t)=>t!==void 0?((i,r,s)=>{r.constructor.createProperty(s,i)})(n,e,t):St(n,e)}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function S(n){return ge({...n,state:!0})}/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const At=({finisher:n,descriptor:e})=>(t,i)=>{var r;if(i===void 0){const s=(r=t.originalKey)!==null&&r!==void 0?r:t.key,a=e!=null?{kind:"method",placement:"prototype",key:s,descriptor:e(t.key)}:{...t,key:s};return n!=null&&(a.finisher=function(u){n(u,s)}),a}{const s=t.constructor;e!==void 0&&Object.defineProperty(t,i,e(i)),n==null||n(s,i)}};/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function T(n,e){return At({descriptor:t=>{const i={get(){var r,s;return(s=(r=this.renderRoot)===null||r===void 0?void 0:r.querySelector(n))!==null&&s!==void 0?s:null},enumerable:!0,configurable:!0};if(e){const r=typeof t=="symbol"?Symbol():"__"+t;i.get=function(){var s,a;return this[r]===void 0&&(this[r]=(a=(s=this.renderRoot)===null||s===void 0?void 0:s.querySelector(n))!==null&&a!==void 0?a:null),this[r]}}return i}})}/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */var Me;((Me=window.HTMLSlotElement)===null||Me===void 0?void 0:Me.prototype.assignedElements)!=null;/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const Et=(n,e,t)=>{for(const i of e)if(i[0]===n)return(0,i[1])();return t==null?void 0:t()};function o(n){let e,t,i;return typeof n=="object"?(e=n.hashFunction,t=n.expiring,i=n.tags):e=n,(r,s,a)=>{if(a.value!=null)a.value=Ze(a.value,e,t,i);else if(a.get!=null)a.get=Ze(a.get,e,t,i);else throw"Only put a Memoize() decorator on a method or get accessor."}}const Se=new Map;function Ze(n,e,t=0,i){const r=Symbol("__memoized_map__");return function(...s){let a;this.hasOwnProperty(r)||Object.defineProperty(this,r,{configurable:!1,enumerable:!1,writable:!1,value:new Map});let u=this[r];if(Array.isArray(i))for(const d of i)Se.has(d)?Se.get(d).push(u):Se.set(d,[u]);if(e||s.length>0||t>0){let d;e===!0?d=s.map(h=>h.toString()).join("!"):e?d=e.apply(this,s):d=s[0];const p=`${d}__timestamp`;let v=!1;if(t>0)if(!u.has(p))v=!0;else{let h=u.get(p);v=Date.now()-h>t}u.has(d)&&!v?a=u.get(d):(a=n.apply(this,s),u.set(d,a),t>0&&u.set(p,Date.now()))}else{const d=this;u.has(d)?a=u.get(d):(a=n.apply(this,s),u.set(d,a))}return a}}var Y;(function(n){n[n.COUNT=0]="COUNT",n[n.ALPHABETICAL=1]="ALPHABETICAL",n[n.NUMERIC=2]="NUMERIC"})(Y||(Y={}));class lt{constructor(e){this.buckets=e.buckets,this.first_bucket_key=e.first_bucket_key,this.last_bucket_key=e.last_bucket_key,this.number_buckets=e.number_buckets,this.interval=e.interval,this.first_bucket_year=e.first_bucket_year,this.first_bucket_month=e.first_bucket_month,this.last_bucket_year=e.last_bucket_year,this.last_bucket_month=e.last_bucket_month,this.interval_in_months=e.interval_in_months}getSortedBuckets(e){const t=[...this.buckets];if(this.isRawNumberBuckets(t))return t;const i=new Intl.Collator;switch(e){case Y.ALPHABETICAL:return t.sort((r,s)=>i.compare(r.key.toString(),s.key.toString()));case Y.NUMERIC:return t.sort((r,s)=>Number(s.key)-Number(r.key));case Y.COUNT:default:return t}}isRawNumberBuckets(e){return typeof e[0]=="number"}}l([o()],lt.prototype,"getSortedBuckets",null);class ke{parseValue(e){return typeof e=="string"&&(e==="false"||e==="0")?!1:Boolean(e)}}ke.shared=new ke;class U{parseValue(e){if(typeof e=="number")return e;if(typeof e=="boolean")return;const t=parseFloat(e);if(!Number.isNaN(t))return t}}U.shared=new U;class ue{parseValue(e){return U.shared.parseValue(e)}}ue.shared=new ue;class ne{parseValue(e){return this.parseJSDate(e)||this.parseBracketDate(e)}parseBracketDate(e){if(typeof e!="string")return;const t=e.match(/\[([0-9]{4})\]/);if(!(!t||t.length<2))return this.parseJSDate(t[1])}parseJSDate(e){if(typeof e!="string")return;let t=e;t.match(/^[0-9]{4}-[0-9]{2}-[0-9]{2}\s{1}[0-9]{2}:[0-9]{2}:[0-9]{2}$/)&&(t=t.replace(" ","T"));const i=Date.parse(t);if(Number.isNaN(i))return;let r=new Date(t);return(t.match(/^[0-9]{4}$/)||t.match(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/))&&(r=new Date(r.getTime()+r.getTimezoneOffset()*1e3*60)),r}}ne.shared=new ne;class ce{parseValue(e){if(typeof e=="number")return e;if(typeof e=="boolean")return;const t=e.split(":");let i;return t.length===1?i=this.parseNumberFormat(t[0]):i=this.parseColonSeparatedFormat(t),i}parseNumberFormat(e){let t=parseFloat(e);return Number.isNaN(t)&&(t=void 0),t}parseColonSeparatedFormat(e){let t=!1;const i=e.map((r,s)=>{const a=parseFloat(r);if(Number.isNaN(a))return t=!0,0;const u=e.length-1-s,d=60**u;return a*Math.floor(d)}).reduce((r,s)=>r+s,0);return t?void 0:i}}ce.shared=new ce;class xe{parseValue(e){if(typeof e=="string")return e}}xe.shared=new xe;class kt{constructor(e,t){this.separators=[";",","],this.parser=e,t&&t.separators&&(this.separators=t.separators)}parseValue(e){const t=String(e);let i=[];for(const r of this.separators)if(i=t.split(r),i.length>1)break;return this.parseListValues(i)}parseListValues(e){const i=e.map(s=>s.trim()).map(s=>this.parser.parseValue(s)),r=[];return i.forEach(s=>{s!==void 0&&r.push(s)}),r}}class Re{parseValue(e){if(typeof e=="string")return e}}Re.shared=new Re;class he{parseValue(e){return String(e)}}he.shared=new he;class K{get name(){return this.rawValue.name}get source(){return this.rawValue.source}get btih(){return this.rawValue.btih}get md5(){return this.rawValue.md5}get format(){return this.rawValue.format}get mtime(){if(this.rawValue.mtime==null)return;const e=U.shared.parseValue(this.rawValue.mtime);if(e)return new Date(e*1e3)}get crc32(){return this.rawValue.crc32}get sha1(){return this.rawValue.sha1}get original(){return this.rawValue.original}get size(){return this.rawValue.size!=null?ue.shared.parseValue(this.rawValue.size):void 0}get title(){return this.rawValue.title}get length(){return this.rawValue.length!=null?ce.shared.parseValue(this.rawValue.length):void 0}get height(){return this.rawValue.height!=null?U.shared.parseValue(this.rawValue.height):void 0}get width(){return this.rawValue.width!=null?U.shared.parseValue(this.rawValue.width):void 0}get track(){return this.rawValue.track!=null?U.shared.parseValue(this.rawValue.track):void 0}get external_identifier(){return this.rawValue.external_identifier}get creator(){return this.rawValue.creator}get album(){return this.rawValue.album}constructor(e={}){this.rawValue=e}}l([o()],K.prototype,"mtime",null);l([o()],K.prototype,"size",null);l([o()],K.prototype,"length",null);l([o()],K.prototype,"height",null);l([o()],K.prototype,"width",null);l([o()],K.prototype,"track",null);class C{get values(){return this.parseRawValue()}get value(){return this.values[0]}constructor(e,t){this.parser=e,this.rawValue=t}parseRawValue(){const e=Array.isArray(this.rawValue)?this.rawValue:[this.rawValue],t=[];return e.forEach(i=>{const r=this.parser.parseValue(i);Array.isArray(r)?t.push(...r):r!==void 0&&t.push(r)}),t}}l([o()],C.prototype,"values",null);l([o()],C.prototype,"value",null);class V extends C{constructor(e){super(ke.shared,e)}}class E extends C{constructor(e){super(ne.shared,e)}}class Ae extends C{constructor(e){super(ce.shared,e)}}class M extends C{constructor(e){super(U.shared,e)}}class g extends C{constructor(e){super(he.shared,e)}}class xt extends C{constructor(e){super(Re.shared,e)}}class Xe extends C{constructor(e){super(ue.shared,e)}}class ot extends C{constructor(e){super(xe.shared,e)}}class Rt extends C{constructor(e,t){super(t,e)}}class Ct extends Rt{constructor(e){const t=new kt(he.shared);super(e,t)}}class c{get identifier(){return this.rawMetadata.identifier}get addeddate(){return this.rawMetadata.addeddate!=null?new E(this.rawMetadata.addeddate):void 0}get audio_codec(){return this.rawMetadata.audio_codec!=null?new g(this.rawMetadata.audio_codec):void 0}get audio_sample_rate(){return this.rawMetadata.audio_sample_rate!=null?new M(this.rawMetadata.audio_sample_rate):void 0}get avg_rating(){return this.rawMetadata.avg_rating!=null?new M(this.rawMetadata.avg_rating):void 0}get collection(){return this.rawMetadata.collection!=null?new g(this.rawMetadata.collection):void 0}get collections_raw(){return this.rawMetadata.collections_raw!=null?new g(this.rawMetadata.collections_raw):void 0}get collection_size(){return this.rawMetadata.collection_size!=null?new Xe(this.rawMetadata.collection_size):void 0}get contact(){return this.rawMetadata.contact!=null?new g(this.rawMetadata.contact):void 0}get contributor(){return this.rawMetadata.contributor!=null?new g(this.rawMetadata.contributor):void 0}get coverage(){return this.rawMetadata.coverage!=null?new g(this.rawMetadata.coverage):void 0}get creator(){return this.rawMetadata.creator!=null?new g(this.rawMetadata.creator):void 0}get creator_alt_script(){return this.rawMetadata["creator-alt-script"]!=null?new g(this.rawMetadata["creator-alt-script"]):void 0}get credits(){return this.rawMetadata.credits!=null?new g(this.rawMetadata.credits):void 0}get collection_layout(){return this.rawMetadata.collection_layout!=null?new g(this.rawMetadata.collection_layout):void 0}get date(){return this.rawMetadata.date!=null?new E(this.rawMetadata.date):void 0}get description(){return this.rawMetadata.description!=null?new g(this.rawMetadata.description):void 0}get downloads(){return this.rawMetadata.downloads!=null?new M(this.rawMetadata.downloads):void 0}get duration(){return this.rawMetadata.duration!=null?new Ae(this.rawMetadata.duration):void 0}get external_identifier(){return this.rawMetadata["external-identifier"]!=null?new g(this.rawMetadata["external-identifier"]):void 0}get external_link(){return this.rawMetadata["external-link"]!=null?new g(this.rawMetadata["external-link"]):void 0}get files_count(){return this.rawMetadata.files_count!=null?new M(this.rawMetadata.files_count):void 0}get indexdate(){return this.rawMetadata.indexdate!=null?new E(this.rawMetadata.indexdate):void 0}get isbn(){return this.rawMetadata.isbn!=null?new g(this.rawMetadata.isbn):void 0}get issue(){return this.rawMetadata.issue!=null?new g(this.rawMetadata.issue):void 0}get item_count(){return this.rawMetadata.item_count!=null?new M(this.rawMetadata.item_count):void 0}get item_size(){return this.rawMetadata.item_size!=null?new Xe(this.rawMetadata.item_size):void 0}get language(){return this.rawMetadata.language!=null?new g(this.rawMetadata.language):void 0}get length(){return this.rawMetadata.length!=null?new Ae(this.rawMetadata.length):void 0}get licenseurl(){return this.rawMetadata.licenseurl!=null?new g(this.rawMetadata.licenseurl):void 0}get lineage(){return this.rawMetadata.lineage!=null?new g(this.rawMetadata.lineage):void 0}get month(){return this.rawMetadata.month!=null?new M(this.rawMetadata.month):void 0}get mediatype(){return this.rawMetadata.mediatype!=null?new ot(this.rawMetadata.mediatype):void 0}get noindex(){return this.rawMetadata.noindex!=null?new V(this.rawMetadata.noindex):void 0}get notes(){return this.rawMetadata.notes!=null?new g(this.rawMetadata.notes):void 0}get num_favorites(){return this.rawMetadata.num_favorites!=null?new M(this.rawMetadata.num_favorites):void 0}get num_reviews(){return this.rawMetadata.num_reviews!=null?new M(this.rawMetadata.num_reviews):void 0}get openlibrary_edition(){return this.rawMetadata.openlibrary_edition!=null?new g(this.rawMetadata.openlibrary_edition):void 0}get openlibrary_work(){return this.rawMetadata.openlibrary_work!=null?new g(this.rawMetadata.openlibrary_work):void 0}get page_progression(){return this.rawMetadata.page_progression!=null?new xt(this.rawMetadata.page_progression):void 0}get paginated(){return this.rawMetadata.paginated!=null?new V(this.rawMetadata.paginated):void 0}get partner(){return this.rawMetadata.partner!=null?new g(this.rawMetadata.partner):void 0}get post_text(){return this.rawMetadata.post_text!=null?new g(this.rawMetadata.post_text):void 0}get ppi(){return this.rawMetadata.ppi!=null?new M(this.rawMetadata.ppi):void 0}get publicdate(){return this.rawMetadata.publicdate!=null?new E(this.rawMetadata.publicdate):void 0}get publisher(){return this.rawMetadata.publisher!=null?new g(this.rawMetadata.publisher):void 0}get reviewdate(){return this.rawMetadata.reviewdate!=null?new E(this.rawMetadata.reviewdate):void 0}get rights(){return this.rawMetadata.rights!=null?new g(this.rawMetadata.rights):void 0}get rights_holder(){var e;const t=(e=this.rawMetadata["rights-holder"])!==null&&e!==void 0?e:this.rawMetadata.rights_holder;return t!=null?new g(t):void 0}get runtime(){return this.rawMetadata.runtime!=null?new Ae(this.rawMetadata.runtime):void 0}get scanner(){return this.rawMetadata.scanner!=null?new g(this.rawMetadata.scanner):void 0}get segments(){return this.rawMetadata.segments!=null?new g(this.rawMetadata.segments):void 0}get shotlist(){return this.rawMetadata.shotlist!=null?new g(this.rawMetadata.shotlist):void 0}get source(){return this.rawMetadata.source!=null?new g(this.rawMetadata.source):void 0}get sponsor(){return this.rawMetadata.sponsor!=null?new g(this.rawMetadata.sponsor):void 0}get start_localtime(){return this.rawMetadata.start_localtime!=null?new E(this.rawMetadata.start_localtime):void 0}get start_time(){return this.rawMetadata.start_time!=null?new E(this.rawMetadata.start_time):void 0}get stop_time(){return this.rawMetadata.stop_time!=null?new E(this.rawMetadata.stop_time):void 0}get subject(){return this.rawMetadata.subject!=null?new Ct(this.rawMetadata.subject):void 0}get taper(){return this.rawMetadata.taper!=null?new g(this.rawMetadata.taper):void 0}get title(){return this.rawMetadata.title!=null?new g(this.rawMetadata.title):void 0}get title_alt_script(){return this.rawMetadata["title-alt-script"]!=null?new g(this.rawMetadata["title-alt-script"]):void 0}get transferer(){return this.rawMetadata.transferer!=null?new g(this.rawMetadata.transferer):void 0}get track(){return this.rawMetadata.track!=null?new M(this.rawMetadata.track):void 0}get type(){return this.rawMetadata.type!=null?new g(this.rawMetadata.type):void 0}get uploader(){return this.rawMetadata.uploader!=null?new g(this.rawMetadata.uploader):void 0}get utc_offset(){return this.rawMetadata.utc_offset!=null?new M(this.rawMetadata.utc_offset):void 0}get venue(){return this.rawMetadata.venue!=null?new g(this.rawMetadata.venue):void 0}get volume(){return this.rawMetadata.volume!=null?new g(this.rawMetadata.volume):void 0}get week(){return this.rawMetadata.week!=null?new M(this.rawMetadata.week):void 0}get year(){return this.rawMetadata.year!=null?new M(this.rawMetadata.year):void 0}constructor(e={}){this.rawMetadata=e}}l([o()],c.prototype,"addeddate",null);l([o()],c.prototype,"audio_codec",null);l([o()],c.prototype,"audio_sample_rate",null);l([o()],c.prototype,"avg_rating",null);l([o()],c.prototype,"collection",null);l([o()],c.prototype,"collections_raw",null);l([o()],c.prototype,"collection_size",null);l([o()],c.prototype,"contact",null);l([o()],c.prototype,"contributor",null);l([o()],c.prototype,"coverage",null);l([o()],c.prototype,"creator",null);l([o()],c.prototype,"creator_alt_script",null);l([o()],c.prototype,"credits",null);l([o()],c.prototype,"collection_layout",null);l([o()],c.prototype,"date",null);l([o()],c.prototype,"description",null);l([o()],c.prototype,"downloads",null);l([o()],c.prototype,"duration",null);l([o()],c.prototype,"external_identifier",null);l([o()],c.prototype,"external_link",null);l([o()],c.prototype,"files_count",null);l([o()],c.prototype,"indexdate",null);l([o()],c.prototype,"isbn",null);l([o()],c.prototype,"issue",null);l([o()],c.prototype,"item_count",null);l([o()],c.prototype,"item_size",null);l([o()],c.prototype,"language",null);l([o()],c.prototype,"length",null);l([o()],c.prototype,"licenseurl",null);l([o()],c.prototype,"lineage",null);l([o()],c.prototype,"month",null);l([o()],c.prototype,"mediatype",null);l([o()],c.prototype,"noindex",null);l([o()],c.prototype,"notes",null);l([o()],c.prototype,"num_favorites",null);l([o()],c.prototype,"num_reviews",null);l([o()],c.prototype,"openlibrary_edition",null);l([o()],c.prototype,"openlibrary_work",null);l([o()],c.prototype,"page_progression",null);l([o()],c.prototype,"paginated",null);l([o()],c.prototype,"partner",null);l([o()],c.prototype,"post_text",null);l([o()],c.prototype,"ppi",null);l([o()],c.prototype,"publicdate",null);l([o()],c.prototype,"publisher",null);l([o()],c.prototype,"reviewdate",null);l([o()],c.prototype,"rights",null);l([o()],c.prototype,"rights_holder",null);l([o()],c.prototype,"runtime",null);l([o()],c.prototype,"scanner",null);l([o()],c.prototype,"segments",null);l([o()],c.prototype,"shotlist",null);l([o()],c.prototype,"source",null);l([o()],c.prototype,"sponsor",null);l([o()],c.prototype,"start_localtime",null);l([o()],c.prototype,"start_time",null);l([o()],c.prototype,"stop_time",null);l([o()],c.prototype,"subject",null);l([o()],c.prototype,"taper",null);l([o()],c.prototype,"title",null);l([o()],c.prototype,"title_alt_script",null);l([o()],c.prototype,"transferer",null);l([o()],c.prototype,"track",null);l([o()],c.prototype,"type",null);l([o()],c.prototype,"uploader",null);l([o()],c.prototype,"utc_offset",null);l([o()],c.prototype,"venue",null);l([o()],c.prototype,"volume",null);l([o()],c.prototype,"week",null);l([o()],c.prototype,"year",null);class fe{get reviewbody(){return this.rawValue.reviewbody}get reviewtitle(){return this.rawValue.reviewtitle}get reviewer(){return this.rawValue.reviewer}get reviewer_itemname(){return this.rawValue.reviewer_itemname}get reviewdate(){return this.rawValue.reviewdate!=null?ne.shared.parseValue(this.rawValue.reviewdate):void 0}get createdate(){return this.rawValue.createdate!=null?ne.shared.parseValue(this.rawValue.createdate):void 0}get stars(){return this.rawValue.stars!=null?U.shared.parseValue(this.rawValue.stars):void 0}constructor(e={}){this.rawValue=e}}l([o()],fe.prototype,"reviewdate",null);l([o()],fe.prototype,"createdate",null);l([o()],fe.prototype,"stars",null);class Ue extends fe{get reviewer_account_status(){var e;return(e=this.account_status)===null||e===void 0?void 0:e.status}get reviewer_account_status_reason(){var e;return(e=this.account_status)===null||e===void 0?void 0:e.reason}get __href__(){return this.rawValue.__href__}get account_status(){const e=this.rawValue.reviewer_account_status;if(!e)return;let t="unknown",i;e.startsWith("ok")&&(t="ok"),e.startsWith("locked")&&(t="locked");const r=e.split("__");return r.length>1&&(i=r.slice(1).join("__")),{status:t,reason:i}}}l([o()],Ue.prototype,"account_status",null);const Pt=["loans","waitlist","loan_history"];function Tt(n){const e=n.slice(0,4),t=n.slice(4,6),i=n.slice(6,8),r=n.slice(8,10),s=n.slice(10,12),a=n.slice(12,14);return`${e}-${t}-${i}T${r}:${s}:${a}Z`}function Ut(n){var e;const t=[];for(const i of n){if(!(!((e=i.captures)===null||e===void 0)&&e.length))continue;const r=`https://web.archive.org/web/${i.captures[0]}/${i.url}`;t.push({hit_type:"web_archive",fields:{url:i.url,capture_dates:i.captures.map(s=>Tt(s)),__href__:r}})}return t}class $ extends c{get created_on(){return this.rawMetadata.created_on!=null?new E(this.rawMetadata.created_on):void 0}get file_creation_mtime(){return this.rawMetadata.file_creation_mtime!=null?new M(this.rawMetadata.file_creation_mtime):void 0}get filename(){return this.rawMetadata.filename!=null?new g(this.rawMetadata.filename):void 0}get file_basename(){return this.rawMetadata.file_basename!=null?new g(this.rawMetadata.file_basename):void 0}get result_in_subfile(){return this.rawMetadata.result_in_subfile!=null?new V(this.rawMetadata.result_in_subfile):void 0}get query(){return this.rawMetadata.query!=null?new g(this.rawMetadata.query):void 0}get date_favorited(){return this.rawMetadata.date_favorited!=null?new E(this.rawMetadata.date_favorited):void 0}get updated_on(){return this.rawMetadata.updated_on!=null?new E(this.rawMetadata.updated_on):void 0}get ad_id(){return this.rawMetadata.ad_id!=null?new g(this.rawMetadata.ad_id):void 0}get factcheck(){return this.rawMetadata.factcheck!=null?new g(this.rawMetadata.factcheck):void 0}get is_clip(){return this.rawMetadata.clip!=null?new V(this.rawMetadata.clip):void 0}get num_clips(){return this.rawMetadata.nclips!=null?new M(this.rawMetadata.nclips):void 0}get __href__(){return this.rawMetadata.__href__!=null?new g(this.rawMetadata.__href__):void 0}get __img__(){return this.rawMetadata.__img__!=null?new g(this.rawMetadata.__img__):void 0}}l([o()],$.prototype,"created_on",null);l([o()],$.prototype,"file_creation_mtime",null);l([o()],$.prototype,"filename",null);l([o()],$.prototype,"file_basename",null);l([o()],$.prototype,"result_in_subfile",null);l([o()],$.prototype,"query",null);l([o()],$.prototype,"date_favorited",null);l([o()],$.prototype,"updated_on",null);l([o()],$.prototype,"ad_id",null);l([o()],$.prototype,"factcheck",null);l([o()],$.prototype,"is_clip",null);l([o()],$.prototype,"num_clips",null);l([o()],$.prototype,"__href__",null);l([o()],$.prototype,"__img__",null);class R{constructor(e){var t;this.rawMetadata=e,this.fields=new $((t=e.fields)!==null&&t!==void 0?t:{})}get identifier(){return this.fields.identifier}get addeddate(){return this.fields.addeddate}get avg_rating(){return this.fields.avg_rating}get collection(){return this.fields.collection}get collection_files_count(){var e;return((e=this.rawMetadata.fields)===null||e===void 0?void 0:e.collection_files_count)!=null?new M(this.rawMetadata.fields.collection_files_count):void 0}get collection_size(){return this.fields.collection_size}get creator(){return this.fields.creator}get date(){return this.fields.date}get description(){return this.fields.description}get downloads(){return this.fields.downloads}get files_count(){return this.fields.files_count}get genre(){var e;return((e=this.rawMetadata.fields)===null||e===void 0?void 0:e.genre)!=null?new g(this.rawMetadata.fields.genre):void 0}get indexflag(){var e;return((e=this.rawMetadata.fields)===null||e===void 0?void 0:e.indexflag)!=null?new g(this.rawMetadata.fields.indexflag):void 0}get issue(){return this.fields.issue}get item_count(){return this.fields.item_count}get item_size(){return this.fields.item_size}get language(){return this.fields.language}get lending___available_to_borrow(){var e;return((e=this.rawMetadata.fields)===null||e===void 0?void 0:e.lending___available_to_borrow)!=null?new V(this.rawMetadata.fields.lending___available_to_borrow):void 0}get lending___available_to_browse(){var e;return((e=this.rawMetadata.fields)===null||e===void 0?void 0:e.lending___available_to_browse)!=null?new V(this.rawMetadata.fields.lending___available_to_browse):void 0}get lending___available_to_waitlist(){var e;return((e=this.rawMetadata.fields)===null||e===void 0?void 0:e.lending___available_to_waitlist)!=null?new V(this.rawMetadata.fields.lending___available_to_waitlist):void 0}get lending___status(){var e;return((e=this.rawMetadata.fields)===null||e===void 0?void 0:e.lending___status)!=null?new g(this.rawMetadata.fields.lending___status):void 0}get licenseurl(){var e;return((e=this.rawMetadata.fields)===null||e===void 0?void 0:e.licenseurl)!=null?new g(this.rawMetadata.fields.licenseurl):void 0}get mediatype(){return this.fields.mediatype}get month(){return this.fields.month}get noindex(){return this.fields.noindex}get num_favorites(){return this.fields.num_favorites}get num_reviews(){return this.fields.num_reviews}get publicdate(){return this.fields.publicdate}get reviewdate(){return this.fields.reviewdate}get review(){const e=this.rawMetadata.review;return e?new Ue(e):void 0}get source(){return this.fields.source}get subject(){return this.fields.subject}get title(){return this.fields.title}get type(){return this.fields.type}get volume(){return this.fields.volume}get week(){return this.fields.week}get year(){return this.fields.year}}l([o()],R.prototype,"collection_files_count",null);l([o()],R.prototype,"genre",null);l([o()],R.prototype,"indexflag",null);l([o()],R.prototype,"lending___available_to_borrow",null);l([o()],R.prototype,"lending___available_to_browse",null);l([o()],R.prototype,"lending___available_to_waitlist",null);l([o()],R.prototype,"lending___status",null);l([o()],R.prototype,"licenseurl",null);l([o()],R.prototype,"review",null);class Oe{constructor(e){var t;this.rawMetadata=e,this.fields=new $((t=e.fields)!==null&&t!==void 0?t:{})}get identifier(){return this.fields.identifier}get highlight(){var e;return!((e=this.rawMetadata.highlight)===null||e===void 0)&&e.text?new g(this.rawMetadata.highlight.text):void 0}get addeddate(){return this.fields.addeddate}get avg_rating(){return this.fields.avg_rating}get collection(){return this.fields.collection}get created_on(){return this.fields.created_on}get creator(){return this.fields.creator}get date(){return this.fields.date}get description(){return this.fields.description}get downloads(){return this.fields.downloads}get filename(){return this.fields.filename}get file_basename(){return this.fields.file_basename}get file_creation_mtime(){return this.fields.file_creation_mtime}get issue(){return this.fields.issue}get mediatype(){return this.fields.mediatype}get page_num(){var e;return((e=this.rawMetadata.fields)===null||e===void 0?void 0:e.page_num)!=null?new M(this.rawMetadata.fields.page_num):void 0}get publicdate(){return this.fields.publicdate}get result_in_subfile(){return this.fields.result_in_subfile}get reviewdate(){return this.fields.reviewdate}get source(){return this.fields.source}get subject(){return this.fields.subject}get title(){return this.fields.title}get updated_on(){return this.fields.updated_on}get year(){return this.fields.year}get __href__(){return this.fields.__href__}}l([o()],Oe.prototype,"highlight",null);l([o()],Oe.prototype,"page_num",null);class Ot{constructor(e){var t;this.rawMetadata=e,this.fields=new $((t=e.fields)!==null&&t!==void 0?t:{})}get identifier(){var e;return(e=this.fields.query)===null||e===void 0?void 0:e.value}get title(){return this.fields.title}get query(){return this.fields.query}get date_favorited(){return this.fields.date_favorited}get __href__(){return this.fields.__href__}}class Ne{constructor(e){var t;this.rawMetadata=e,this.fields=new $((t=e.fields)!==null&&t!==void 0?t:{})}get identifier(){var e;return(e=this.rawMetadata.fields)===null||e===void 0?void 0:e.url}get mediatype(){return new ot("web")}get title(){var e,t;return!((e=this.rawMetadata.fields)===null||e===void 0)&&e.url?new g((t=this.rawMetadata.fields)===null||t===void 0?void 0:t.url):void 0}get capture_dates(){var e,t;return!((e=this.rawMetadata.fields)===null||e===void 0)&&e.capture_dates?new E((t=this.rawMetadata.fields)===null||t===void 0?void 0:t.capture_dates):void 0}get __href__(){return this.fields.__href__}}l([o()],Ne.prototype,"title",null);l([o()],Ne.prototype,"capture_dates",null);class De{constructor(e){var t;this.rawMetadata=e,this.fields=new $((t=e.fields)!==null&&t!==void 0?t:{})}get identifier(){return this.fields.identifier}get highlight(){var e;return!((e=this.rawMetadata.highlight)===null||e===void 0)&&e.text?new g(this.rawMetadata.highlight.text):void 0}get addeddate(){return this.fields.addeddate}get ad_id(){return this.fields.ad_id}get avg_rating(){return this.fields.avg_rating}get collection(){return this.fields.collection}get created_on(){return this.fields.created_on}get creator(){return this.fields.creator}get date(){return this.fields.date}get description(){return this.fields.description}get downloads(){return this.fields.downloads}get factcheck(){return this.fields.factcheck}get filename(){return this.fields.filename}get file_basename(){return this.fields.file_basename}get file_creation_mtime(){return this.fields.file_creation_mtime}get files_count(){return this.fields.files_count}get is_clip(){return this.fields.is_clip}get issue(){return this.fields.issue}get item_count(){return this.fields.item_count}get item_size(){return this.fields.item_size}get language(){return this.fields.language}get mediatype(){return this.fields.mediatype}get num_clips(){return this.fields.num_clips}get num_favorites(){return this.fields.num_favorites}get publicdate(){return this.fields.publicdate}get result_in_subfile(){return this.fields.result_in_subfile}get reviewdate(){return this.fields.reviewdate}get source(){return this.fields.source}get subject(){return this.fields.subject}get title(){return this.fields.title}get updated_on(){return this.fields.updated_on}get week(){return this.fields.week}get year(){return this.fields.year}get start(){var e;return((e=this.rawMetadata.fields)===null||e===void 0?void 0:e.start)!=null?new g(this.rawMetadata.fields.start):void 0}get __href__(){return this.fields.__href__}get __img__(){return this.fields.__img__}}l([o()],De.prototype,"highlight",null);l([o()],De.prototype,"start",null);class Fe{constructor(e){this.rawResponse=e}get item_size(){return this.rawResponse.item_size}get files_count(){return this.rawResponse.files_count}get month(){return this.rawResponse.month}get week(){return this.rawResponse.week}get downloads(){return this.rawResponse.downloads}get num_favorites(){return this.rawResponse.num_favorites}get title_message(){return this.rawResponse.title_message}get primary_collection(){return this.rawResponse.primary_collection}get thumbnail_url(){return this.rawResponse.thumbnail_url}get num_reviews(){return this.rawResponse.num_reviews}get uploader_details(){return this.rawResponse.uploader_details}get public_metadata(){if(!!this.rawResponse.public_metadata)return new c(this.rawResponse.public_metadata)}get part_of(){return this.rawResponse.part_of}get speech_vs_music_asr_metadata(){return this.rawResponse.speech_vs_music_asr_metadata}get reviews_metadata(){var e;return((e=this.rawResponse.reviews_metadata)!==null&&e!==void 0?e:[]).map(i=>new Ue(i))}}l([o()],Fe.prototype,"public_metadata",null);l([o()],Fe.prototype,"reviews_metadata",null);class Ie{constructor(e,t){var i,r,s,a,u,d,p,v,h,f,_,m,A,D,_e;this.extraInfo=null,this.schema=t,this.schemaHitType=t==null?void 0:t.hit_type;let k;e!=null&&e.page_elements&&(this.pageElements=e.page_elements,k=Object.values(this.pageElements)[0]);let P=(i=e==null?void 0:e.hits)===null||i===void 0?void 0:i.hits;this.totalResults=(s=(r=e==null?void 0:e.hits)===null||r===void 0?void 0:r.total)!==null&&s!==void 0?s:0,this.returnedCount=(u=(a=e==null?void 0:e.hits)===null||a===void 0?void 0:a.returned)!==null&&u!==void 0?u:0,!(P!=null&&P.length)&&((d=this.pageElements)===null||d===void 0?void 0:d.service___fts)?(this.totalResults=0,this.returnedCount=0,this.handleFederatedPageElements()):!(P!=null&&P.length)&&((p=k==null?void 0:k.hits)===null||p===void 0?void 0:p.hits)?(P=k.hits.hits,this.totalResults=(v=k.hits.total)!==null&&v!==void 0?v:0,this.returnedCount=(h=k.hits.returned)!==null&&h!==void 0?h:0):!((f=this.pageElements)===null||f===void 0)&&f.lending?P=this.handleLendingPageElement():!((_=this.pageElements)===null||_===void 0)&&_.web_archives&&(P=this.handleWebArchivesPageElement()),this.results=this.formatHits(P);let ve=e==null?void 0:e.aggregations;!(this.aggregations&&Object.keys(this.aggregations).length>0)&&(k==null?void 0:k.aggregations)&&(ve=k.aggregations),ve&&this.buildAggregations(ve),e!=null&&e.collection_titles&&(this.collectionTitles=(m=e.collection_titles)!==null&&m!==void 0?m:{}),e!=null&&e.tv_channel_aliases&&(this.tvChannelAliases=(A=e.tv_channel_aliases)!==null&&A!==void 0?A:{}),e!=null&&e.collection_extra_info&&(this.collectionExtraInfo=(D=e.collection_extra_info)!==null&&D!==void 0?D:null),e!=null&&e.account_extra_info&&(this.accountExtraInfo=(_e=e.account_extra_info)!==null&&_e!==void 0?_e:null),e!=null&&e.extra_info&&(this.extraInfo=new Fe(e.extra_info))}formatHits(e){var t;return(t=e==null?void 0:e.map(i=>{var r;return Ie.createResult((r=i.hit_type)!==null&&r!==void 0?r:this.schemaHitType,i)}))!==null&&t!==void 0?t:[]}buildAggregations(e){this.aggregations=Object.entries(e).reduce((t,[i,r])=>(t[i]=new lt(r),t),{})}handleLendingPageElement(){var e,t;const i=(e=this.pageElements)===null||e===void 0?void 0:e.lending,r=(t=i.loans)!==null&&t!==void 0?t:[];this.totalResults=r.length,this.returnedCount=this.totalResults;for(const s of Pt)i[s]=this.formatHits(i[s]);return r}handleWebArchivesPageElement(){var e;const t=Ut((e=this.pageElements)===null||e===void 0?void 0:e.web_archives);return this.totalResults=t.length,this.returnedCount=this.totalResults,t}handleFederatedPageElements(){var e,t,i,r;const s=["service___fts","service___tvs","service___rcs","service___whisper","metadata___mediatype___texts","metadata___mediatype___movies","metadata___mediatype___audio","metadata___mediatype___software","metadata___mediatype___image","metadata___mediatype___etree"];for(const a of s){const u=this.removePageElementPrefix(a);this.federatedResults?this.federatedResults[a]=[]:this.federatedResults={[u]:[]};const d=(t=(e=this.pageElements)===null||e===void 0?void 0:e[a])===null||t===void 0?void 0:t.hits;d!=null&&d.hits&&(this.federatedResults[u]=this.formatHits(d==null?void 0:d.hits)),this.totalResults+=(i=d==null?void 0:d.total)!==null&&i!==void 0?i:0,this.returnedCount+=(r=d==null?void 0:d.returned)!==null&&r!==void 0?r:0}}removePageElementPrefix(e){return e.split("___").pop()}static createResult(e,t){switch(e){case"item":return new R(t);case"text":case"asr_text":return new Oe(t);case"favorited_search":return new Ot(t);case"web_archive":return new Ne(t);case"tv_clip":return new De(t);default:return new R(t)}}}class Nt{constructor(e){this.clientParameters=e.client_parameters,this.backendRequests=e.backend_requests,this.kind=e.kind}}class Dt{constructor(e){var t,i,r;this.rawResponse=e,this.request=new Nt(e.request),this.responseHeader=(t=e.response)===null||t===void 0?void 0:t.header,this.sessionContext=e.session_context,this.response=new Ie((i=e.response)===null||i===void 0?void 0:i.body,(r=e.response)===null||r===void 0?void 0:r.hit_schema)}}var x;(function(n){n[n.DEFAULT=0]="DEFAULT",n[n.METADATA=1]="METADATA",n[n.FULLTEXT=2]="FULLTEXT",n[n.TV=3]="TV",n[n.RADIO=4]="RADIO",n[n.FEDERATED=5]="FEDERATED"})(x||(x={}));class N{static aggregateSearchParamsAsString(e){if(e.omit)return"false";if(e.advancedParams){const t=e.advancedParams.map(r=>({terms:r}));return JSON.stringify(t)}if(e.simpleParams)return e.simpleParams.join(",")}static sortParamsAsString(e){return`${e.field}:${e.direction}`}static filterParamsAsString(e){return JSON.stringify(e)}static generateURLSearchParams(e){const t=new URLSearchParams;if(e.query&&t.append("user_query",e.query),e.pageType&&t.append("page_type",String(e.pageType)),e.pageTarget&&t.append("page_target",String(e.pageTarget)),e.pageElements&&e.pageElements.length>0){const s=`[${e.pageElements.map(a=>`"${a}"`).join(",")}]`;t.append("page_elements",s)}if(e.rows!=null&&t.append("hits_per_page",String(e.rows)),e.page!=null&&t.append("page",String(e.page)),e.fields&&e.fields.length>0&&t.append("fields",e.fields.join(",")),e.filters&&Object.keys(e.filters).length>0){const r=this.filterParamsAsString(e.filters);r&&r!=="{}"&&t.append("filter_map",r)}if(e.sort&&e.sort.length>0){const r=e.sort.map(s=>this.sortParamsAsString(s));t.append("sort",r.join(","))}const i=e.aggregations;if(i){const r=this.aggregateSearchParamsAsString(i);r&&t.append("aggregations",r)}if(e.aggregationsSize!=null&&t.append("aggregations_size",String(e.aggregationsSize)),e.debugging&&t.append("debugging","true"),e.uid&&t.append("uid",e.uid),e.includeClientUrl!==!1){const r=e.query==null,s=e.query&&e.query.length<=1e3;if(r||s){const u=window.location.href.slice(0,400);t.append("client_url",u)}}return t}}var ee;(function(n){n.networkError="SearchService.NetworkError",n.itemNotFound="SearchService.ItemNotFound",n.decodingError="SearchService.DecodingError",n.searchEngineError="SearchService.SearchEngineError"})(ee||(ee={}));class Ft extends Error{constructor(e,t,i){super(t),this.name=e,this.type=e,this.details=i}}const Ye={reCache:JSON.stringify({recompute:!0}),noCache:JSON.stringify({bypass:!0}),dontCache:JSON.stringify({no_compute:!0})},It=["item_details","account_details"];class Z{constructor(e){var t,i;this.baseUrl=(t=e==null?void 0:e.baseUrl)!==null&&t!==void 0?t:"archive.org",(e==null?void 0:e.includeCredentials)!==void 0?this.includeCredentials=e.includeCredentials:this.includeCredentials=window.location.href.match(/^https?:\/\/.*archive\.org(:[0-9]+)?/)!==null;const r=new URL(window.location.href).searchParams,s=r.get("scope"),a=r.get("verbose"),u=r.get("debugging"),d=r.get("cacheDebug");let p="";for(const v of Object.keys(Ye))if(r.get(v)){p=Ye[v];break}p=(i=r.get("caching"))!==null&&i!==void 0?i:p,(e==null?void 0:e.caching)!==void 0?this.cachingFlags=e.caching:p&&(this.cachingFlags=p),(e==null?void 0:e.debuggingEnabled)!==void 0?this.debuggingEnabled=e.debuggingEnabled:(u||d)&&(this.debuggingEnabled=!0),(e==null?void 0:e.scope)!==void 0?this.requestScope=e.scope:s&&(this.requestScope=s),(e==null?void 0:e.verbose)!==void 0?this.verbose=e.verbose:a&&(this.verbose=!!a)}async fetchUrl(e,t){var i,r,s;const a=new URL(e),u=(i=/[?&]page_type=([^&]*)/.exec(a.search))===null||i===void 0?void 0:i[1];[a.searchParams.get("page_type"),u].some(h=>typeof h=="string"&&It.includes(h))?a.searchParams.delete("scope"):this.requestScope&&a.searchParams.set("scope",this.requestScope),this.cachingFlags&&a.searchParams.set("caching",this.cachingFlags);let v;try{const h=(r=t==null?void 0:t.requestOptions)!==null&&r!==void 0?r:{credentials:this.includeCredentials?"include":"same-origin"};v=await fetch(a.href,h)}catch(h){const f=h instanceof Error?h.message:typeof h=="string"?h:"Unknown error";return this.getErrorResult(ee.networkError,f)}try{const h=await v.json();this.verbose&&this.printResponse(h),h.debugging&&this.printDebuggingInfo(h);const f=(s=h.response)===null||s===void 0?void 0:s.error;return f?this.getErrorResult(ee.searchEngineError,f.message,f.forensics):{success:h}}catch(h){const f=h instanceof Error?h.message:typeof h=="string"?h:"Unknown error";return this.getErrorResult(ee.decodingError,f)}}getErrorResult(e,t,i){return{error:new Ft(e,t,i)}}printResponse(e){var t,i,r,s,a;try{const u=JSON.parse(JSON.stringify(e)),d=(r=(i=(t=u==null?void 0:u.response)===null||t===void 0?void 0:t.body)===null||i===void 0?void 0:i.hits)===null||r===void 0?void 0:r.hits;if(Array.isArray(d)&&d.length>1){const v=[];v.push(d[0]),v.push(`*** ${d.length-1} hits omitted ***`),u.response.body.hits.hits=v}const p=(a=(s=u==null?void 0:u.response)===null||s===void 0?void 0:s.body)===null||a===void 0?void 0:a.aggregations;p&&Object.entries(p).forEach(([v,h])=>{var f,_,m,A;if(((_=(f=h)===null||f===void 0?void 0:f.buckets)===null||_===void 0?void 0:_.length)>0){const D=JSON.parse(JSON.stringify(h));D.buckets=`*** ${(A=(m=D.buckets)===null||m===void 0?void 0:m.length)!==null&&A!==void 0?A:0} buckets omitted ***`,u.response.body.aggregations[v]=D}}),console.log("***** RESPONSE RECEIVED *****"),console.groupCollapsed("Response"),console.log(JSON.stringify(u,null,2)),console.groupEnd()}catch(u){console.error("Error printing search response:",u)}}printDebuggingInfo(e){var t,i;const r=e.debugging,s=(t=r.messages)!==null&&t!==void 0?t:[],a=(i=r.data)!==null&&i!==void 0?i:{};console.log("***** BEGIN DEBUGGING *****"),console.log("Full response:"),console.log(JSON.stringify(e,null,2)),console.group("Debug messages");for(const u of s)console.log(u);console.groupEnd(),console.group("Debug data");for(const[u,d]of Object.entries(a))console.log(u,d);console.groupEnd(),console.log("***** END DEBUGGING *****")}}class Vt extends Z{constructor(e){var t;super(e),this.servicePath=(t=e==null?void 0:e.servicePath)!==null&&t!==void 0?t:"/services/search/beta/page_production"}async performSearch(e){this.debuggingEnabled&&e.debugging===void 0&&(e.debugging=!0);const i=N.generateURLSearchParams(e).toString(),r=`https://${this.baseUrl}${this.servicePath}/?service_backend=fts&${i}`;return this.fetchUrl(r)}}class Lt extends Z{constructor(e){var t;super(e),this.servicePath=(t=e==null?void 0:e.servicePath)!==null&&t!==void 0?t:"/services/search/beta/page_production"}async performSearch(e){this.debuggingEnabled&&e.debugging===void 0&&(e.debugging=!0);const i=N.generateURLSearchParams(e).toString(),r=`https://${this.baseUrl}${this.servicePath}/?service_backend=metadata&${i}`;return this.fetchUrl(r)}}class Ht extends Z{constructor(e){var t;super(e),this.servicePath=(t=e==null?void 0:e.servicePath)!==null&&t!==void 0?t:"/services/search/beta/page_production"}async performSearch(e){this.debuggingEnabled&&e.debugging===void 0&&(e.debugging=!0);const i=N.generateURLSearchParams(e).toString(),r=`https://${this.baseUrl}${this.servicePath}/?service_backend=tvs&${i}`;return this.fetchUrl(r)}}class qt extends Z{constructor(e){var t;super(e),this.servicePath=(t=e==null?void 0:e.servicePath)!==null&&t!==void 0?t:"/services/search/beta/page_production"}async performSearch(e){this.debuggingEnabled&&e.debugging===void 0&&(e.debugging=!0);const i=N.generateURLSearchParams(e).toString(),r=`https://${this.baseUrl}${this.servicePath}/?service_backend=rcs&${i}`;return this.fetchUrl(r)}}class zt extends Z{constructor(e){var t;super(e),this.servicePath=(t=e==null?void 0:e.servicePath)!==null&&t!==void 0?t:"/services/search/beta/page_production"}async performSearch(e){this.debuggingEnabled&&e.debugging===void 0&&(e.debugging=!0);const i=N.generateURLSearchParams(e).toString(),r=`https://${this.baseUrl}${this.servicePath}/?page_type=simple_federation&${i}`;return this.fetchUrl(r)}}class Bt extends Z{constructor(e){var t;super(e),this.servicePath=(t=e==null?void 0:e.servicePath)!==null&&t!==void 0?t:"/services/search/beta/page_production"}async performSearch(e){this.debuggingEnabled&&e.debugging===void 0&&(e.debugging=!0);const i=N.generateURLSearchParams(e).toString(),r=`https://${this.baseUrl}${this.servicePath}/?${i}`,{pageType:s,identifiers:a}=e,d=s==="client_document_fetch"&&!!(a!=null&&a.length)?{requestOptions:{method:"POST",body:JSON.stringify({doc_ids:a}),credentials:"include"}}:void 0;return this.fetchUrl(r,d)}}class G{constructor(e={}){this.backendOptions=e}async search(e,t=x.METADATA){const r=await G.getBackendForSearchType(t,this.backendOptions).performSearch(e);return r.error?r:{success:new Dt(r.success)}}itemDetails(e){const t={pageType:"item_details",pageTarget:e};return this.search(t,x.DEFAULT)}static getBackendForSearchType(e,t={}){switch(e){case x.METADATA:return new Lt(t);case x.FULLTEXT:return new Vt(t);case x.RADIO:return new qt(t);case x.TV:return new Ht(t);case x.FEDERATED:return new zt(t);default:return new Bt(t)}}}G.default=new G;l([o((n,e={})=>{const{includeCredentials:t=!1,verbose:i=!1,scope:r="",baseUrl:s=""}=e;return`${n};${t};${i};${r};${s}`})],G,"getBackendForSearchType",null);let Q=class extends I{constructor(){super(...arguments),this.isSearching=!1}get itemResults(){var e;return(e=this.response)===null||e===void 0?void 0:e.response.extraInfo}render(){return y`
      <fieldset>
        <legend>Item Query</legend>
        <form>
          <label for="item-input">Item ID: </label>
          <input type="text" id="item-input" placeholder="Enter Item ID" />
          <input type="submit" value="Go" @click=${this.search} />
        </form>
      </fieldset>

      ${this.isSearching?y`<p>Searching...</p>`:w}
      ${this.itemResults?y`
            <h3>Item Details:</h3>
            <pre>${JSON.stringify(this.itemResults,null,2)}</pre>
          `:w}
      ${this.error?y`
            <h3>Error:</h3>
            <pre>${this.error}</pre>
          `:w}
    `}async search(e){var t,i,r;e.preventDefault();const s=(i=(t=this.shadowRoot)===null||t===void 0?void 0:t.getElementById("item-input"))===null||i===void 0?void 0:i.value;this.error=void 0,this.response=void 0,this.isSearching=!0;const a=await((r=this.searchService)===null||r===void 0?void 0:r.itemDetails(s));this.response=a==null?void 0:a.success,this.error=a==null?void 0:a.error,this.isSearching=!1}};l([ge({type:Object})],Q.prototype,"searchService",void 0);l([S()],Q.prototype,"isSearching",void 0);l([S()],Q.prototype,"response",void 0);l([S()],Q.prototype,"error",void 0);Q=l([Te("item-detail-query")],Q);/**
 * @license
 * Copyright 2021 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function*jt(n,e){if(n!==void 0){let t=0;for(const i of n)yield e(i,t++)}}const L=n=>n==="__proto__",H=(n,e)=>Object.prototype.hasOwnProperty.call(n,e);class et{constructor(){this.filterMap={}}addFilter(e,t,i){if(L(e)||L(t))return this;if(H(this.filterMap,e)||(this.filterMap[e]={}),H(this.filterMap[e],t)){const r=[].concat(this.filterMap[e][t],i);this.filterMap[e][t]=Array.from(new Set(r))}else this.filterMap[e][t]=i;return this}removeSingleFilter(e,t,i){if(L(e)||L(t))return this;if(!H(this.filterMap,e)||!H(this.filterMap[e],t))return this;const r=[].concat(this.filterMap[e][t]),s=r.indexOf(i);return s>=0&&r.splice(s,1),this.filterMap[e][t]=r.length===1?r[0]:r,r.length===0&&delete this.filterMap[e][t],this.deleteFieldIfEmpty(e),this}removeFilters(e,t){return L(e)||L(t)?this:H(this.filterMap,e)?(delete this.filterMap[e][t],this.deleteFieldIfEmpty(e),this):this}deleteFieldIfEmpty(e){if(!H(this.filterMap,e))return;const t=this.filterMap[e];Object.keys(t).length===0&&delete this.filterMap[e]}setFilterMap(e){return this.filterMap={},this.mergeFilterMap(e)}mergeFilterMap(e){for(const[t,i]of Object.entries(e))for(const[r,s]of Object.entries(i))if(Array.isArray(s))for(const a of s)this.addFilter(t,r,a);else this.addFilter(t,r,s);return this}build(){return this.filterMap}}let b=class extends I{constructor(){super(...arguments),this.debuggingEnabled=!1,this.filterMap={},this.loadingSearchResults=!1,this.loadingAggregations=!1,this.defaultAggregationsChecked=!0,this.fullSearchResultsShown=!1}get searchResults(){var e;return(e=this.searchResponse)===null||e===void 0?void 0:e.response.results}get searchAggregations(){var e;return(e=this.aggregationsResponse)===null||e===void 0?void 0:e.response.aggregations}render(){return y`
      <fieldset>
        <legend>Search options</legend>
        <form>
          <label for="search-input">Query: </label>
          <input
            type="text"
            id="search-input"
            placeholder="Search Term or identifier"
          />
          <input type="submit" value="Go" @click=${this.search} />

          <span class="input-with-label">
            <input type="checkbox" id="search-within-check" />
            <label for="search-input-check">Search within collection</label>
          </span>

          <span class="input-with-label">
            <input
              type="checkbox"
              id="debug-info-check"
              ?checked=${this.debuggingEnabled}
            />
            <label for="debug-info-check">Include debugging info</label>
          </span>

          <fieldset class="search-options">
            <legend>Search type:</legend>
            <span class="input-with-label">
              <input
                type="radio"
                id="mds"
                name="search-type"
                value="mds"
                checked
              />
              <label for="mds"> &nbsp;Metadata </label>
            </span>
            <span class="input-with-label">
              <input type="radio" id="fts" name="search-type" value="fts" />
              <label for="fts"> &nbsp;Full text </label>
            </span>
          </fieldset>

          <fieldset class="search-options">
            <legend>Search size:</legend>
            <div class="field-row">
              <label for="num-rows">Number of result rows:</label>
              <input type="number" id="num-rows" value="10" min="0" max="999" />
            </div>
            <div class="field-row">
              <label for="num-aggs">Number of aggregation buckets:</label>
              <input type="number" id="num-aggs" value="6" min="0" max="999" />
            </div>
          </fieldset>

          <fieldset class="search-options">
            <legend>Sort by title:</legend>
            <span class="input-with-label">
              <input
                type="radio"
                id="sort-none"
                name="sort"
                value="none"
                checked
              />
              <label for="sort-none"> &nbsp;None </label>
            </span>
            <span class="input-with-label">
              <input type="radio" id="sort-asc" name="sort" value="asc" />
              <label for="sort-asc"> &nbsp;Ascending </label>
            </span>
            <span class="input-with-label">
              <input type="radio" id="sort-desc" name="sort" value="desc" />
              <label for="sort-desc"> &nbsp;Descending </label>
            </span>
          </fieldset>

          <fieldset class="search-options">
            <legend>Filters:</legend>
            <select id="filter-field" @change=${this.filterFieldChanged}>
              <option value="mediatype">Mediatype</option>
              <option value="year" data-numeric="true">Year</option>
              <option value="subject">Subject</option>
              <option value="language">Language</option>
              <option value="creator">Creator</option>
              <option value="collection">Collection</option>
              <option value="lending___status">Lending status</option>
            </select>
            <select id="filter-constraint">
              <option value="inc">includes</option>
              <option value="exc">excludes</option>
              <option value="gt" data-numeric="true" hidden>&gt;</option>
              <option value="gte" data-numeric="true" hidden>&gt;=</option>
              <option value="lt" data-numeric="true" hidden>&lt;</option>
              <option value="lte" data-numeric="true" hidden>&lt;=</option>
            </select>
            <input type="text" id="filter-value" />
            <button type="button" @click=${this.addFilterClicked}>
              Add filter
            </button>
            <div id="applied-filters">${this.appliedFiltersTemplate}</div>
          </fieldset>

          <fieldset class="search-options">
            <legend>Include aggregations for:</legend>
            <span class="input-with-label">
              <input
                type="checkbox"
                id="aggs-default"
                checked
                @change=${this.toggleDefaultAggregations}
              />
              <label for="aggs-default">Default (all) </label>
            </span>
            ${this.aggregationCheckboxTemplate("mediatype","Mediatype")}
            ${this.aggregationCheckboxTemplate("year","Year")}
            ${this.aggregationCheckboxTemplate("subject","Subject")}
            ${this.aggregationCheckboxTemplate("language","Language")}
            ${this.aggregationCheckboxTemplate("creator","Creator")}
            ${this.aggregationCheckboxTemplate("collection","Collection")}
            ${this.aggregationCheckboxTemplate("lending___status","Lending")}
          </fieldset>
        </form>
      </fieldset>

      ${this.searchResults||this.loadingSearchResults?this.resultsTemplate:w}
    `}filterFieldChanged(e){var t,i;const s=!!e.target.selectedOptions[0].dataset.numeric,a=(i=(t=this.shadowRoot)===null||t===void 0?void 0:t.querySelectorAll("#filter-constraint option"))!==null&&i!==void 0?i:[];for(const u of a)u.toggleAttribute("hidden",!s&&!!u.dataset.numeric)}addFilterClicked(){const e=this.filterFieldInput.selectedOptions[0].value,t=this.filterValueInput.value,i=this.filterConstraintInput.selectedOptions[0].value;!e||!i||!t||(this.filterMap=new et().setFilterMap(this.filterMap).addFilter(e,t,i).build(),this.filterValueInput.value="")}removeFilterClicked(e){const t=e.target,{field:i,value:r,constraint:s}=t.dataset;i&&r&&s&&(this.filterMap=new et().setFilterMap(this.filterMap).removeSingleFilter(i,r,s).build())}get appliedFiltersTemplate(){const e=[];for(const[i,r]of Object.entries(this.filterMap))for(const[s,a]of Object.entries(r))if(Array.isArray(a))for(const u of a)e.push({field:i,value:s,constraint:u});else e.push({field:i,value:s,constraint:a});if(e.length===0)return y`<span>(no filters applied)</span>`;const t={inc:"includes",exc:"excludes",gt:">",gte:">=",lt:"<",lte:"<="};return jt(e,({field:i,value:r,constraint:s})=>y`
        <span class="filter">
          <span class="filter-text"
            >'${i}' ${t[s]} '${r}'</span
          >
          <button
            type="button"
            class="remove-filter"
            data-field=${i}
            data-value=${r}
            data-constraint=${s}
            @click=${this.removeFilterClicked}
          >
            x
          </button>
        </span>
      `)}aggregationCheckboxTemplate(e,t){const i=`aggs-${e}`;return y`
      <span class="input-with-label">
        <input
          type="checkbox"
          id=${i}
          name="aggs"
          value=${e}
          checked
          ?disabled=${this.defaultAggregationsChecked}
        />
        <label for=${i}>${t} </label>
      </span>
    `}get resultsTemplate(){return y`
      <details>
        <summary>PPS URL params</summary>
        ${this.lastSearchParams?y`<div>
              Last search params:
              <pre class="params">${this.lastSearchParams}</pre>
            </div>`:w}
        ${this.lastAggregationParams?y`<div>
              Last aggregation params:
              <pre class="params">${this.lastAggregationParams}</pre>
            </div>`:w}
      </details>
      ${this.loadingSearchResults?y`<h3>Loading search results...</h3>`:[this.minimalSearchResultsTemplate,this.fullSearchResultsTemplate]}
      ${this.loadingAggregations?y`<h3>Loading aggregations...</h3>`:this.aggregationsTemplate}
    `}get minimalSearchResultsTemplate(){var e;return y`
      <h2>Search Results</h2>
      <table>
        <thead>
          <tr>
            <th>Identifier</th>
            <th>Title</th>
            ${this.snippetsHeaderTemplate}
          </tr>
        </thead>
        <tbody>
          ${(e=this.searchResults)===null||e===void 0?void 0:e.map(t=>{var i,r;return y`
              <tr>
                <td>${t.identifier}</td>
                <td>${(r=(i=t.title)===null||i===void 0?void 0:i.value)!==null&&r!==void 0?r:"(Untitled)"}</td>
                ${this.snippetTemplate(t)}
              </tr>
            `})}
        </tbody>
      </table>
    `}get fullSearchResultsTemplate(){return y`
      <button @click=${this.toggleFullSearchResults}>
        ${this.fullSearchResultsShown?"Hide":"Show"} all search results
      </button>
      ${this.fullSearchResultsShown?y`<pre>
            ${JSON.stringify(this.searchResults,null,2)}
          </pre
          >`:w}
    `}get aggregationsTemplate(){var e;return y`
      <div>
        <h2>Aggregations</h2>
        ${Object.entries((e=this.searchAggregations)!==null&&e!==void 0?e:{}).map(([t,i])=>y`
            <h3>${t}</h3>
            <p>
              ${i.buckets.map(r=>typeof r=="number"?r:`${r.key} (${r.doc_count})`).join(", ")}
            </p>
          `)}
      </div>
    `}get snippetsHeaderTemplate(){var e;return!((e=this.searchResults)===null||e===void 0)&&e.some(t=>t.highlight)?y`<th>Snippets</th>`:y`${w}`}snippetTemplate(e){return e.highlight?y`<td>${e.highlight.value}</td>`:y`${w}`}toggleDefaultAggregations(){var e;this.defaultAggregationsChecked=(e=this.defaultAggregationsCheckbox)===null||e===void 0?void 0:e.checked}toggleFullSearchResults(){this.fullSearchResultsShown=!this.fullSearchResultsShown}async search(e){var t;e.preventDefault();const i=this.searchInput.value,r=(t=this.shadowRoot)===null||t===void 0?void 0:t.querySelector("input[name='search-type']:checked"),s=(r==null?void 0:r.value)==="fts"?x.FULLTEXT:x.METADATA;this.fetchSearchResults(i,s),this.fetchAggregations(i,s)}async fetchSearchResults(e,t){var i,r,s,a,u,d,p;const v=((i=this.checkedSort)===null||i===void 0?void 0:i.value)==="none"?void 0:[{field:"title",direction:(r=this.checkedSort)===null||r===void 0?void 0:r.value}],h=Number((s=this.rowsInput)===null||s===void 0?void 0:s.value),f=(a=this.debugCheck)===null||a===void 0?void 0:a.checked,_={query:e,rows:h,sort:v,filters:this.filterMap,aggregations:{omit:!0},debugging:f,uid:"demo"};!((u=this.searchWithinCheck)===null||u===void 0)&&u.checked&&(_.pageTarget=e,_.pageType="collection_details"),this.lastSearchParams=decodeURIComponent(N.generateURLSearchParams(_).toString()),this.loadingSearchResults=!0;const m=await((d=this.searchService)===null||d===void 0?void 0:d.search(_,t));this.loadingSearchResults=!1,m!=null&&m.success?this.searchResponse=m==null?void 0:m.success:(alert(`Oh noes: ${(p=m==null?void 0:m.error)===null||p===void 0?void 0:p.message}`),console.error("Error searching",m==null?void 0:m.error))}async fetchAggregations(e,t){var i,r,s,a,u;const d=(i=this.shadowRoot)===null||i===void 0?void 0:i.querySelectorAll("input[name='aggs']:checked"),p={simpleParams:d?[...d].map(m=>m.value):void 0},v=Number((r=this.numAggsInput)===null||r===void 0?void 0:r.value),h=(s=this.debugCheck)===null||s===void 0?void 0:s.checked,f={query:e,rows:0,filters:this.filterMap,aggregationsSize:v,debugging:h,uid:"demo"};this.defaultAggregationsChecked||(f.aggregations=p),this.lastAggregationParams=decodeURIComponent(N.generateURLSearchParams(f).toString()),this.loadingAggregations=!0;const _=await((a=this.searchService)===null||a===void 0?void 0:a.search(f,t));this.loadingAggregations=!1,_!=null&&_.success?this.aggregationsResponse=_==null?void 0:_.success:(alert(`Oh noes: ${(u=_==null?void 0:_.error)===null||u===void 0?void 0:u.message}`),console.error("Error searching",_==null?void 0:_.error))}static get styles(){return it`
      :host {
        font-size: 1.3rem;
      }

      .search-options {
        margin-top: 0.6rem;
      }

      .field-row {
        margin: 0.3rem 0;
      }

      fieldset {
        margin-bottom: 0.5rem;
      }

      #search-input {
        min-width: 220px;
      }

      #applied-filters {
        margin-top: 6px;
      }

      .filter {
        display: inline-block;
        margin-bottom: 3px;
        font-size: 1.1rem;
        font-family: sans-serif;
      }

      .filter-text {
        padding: 3px 3px 3px 6px;
        border-radius: 3px 0 0 3px;
        background: #ccc;
      }

      .remove-filter {
        all: unset;
        padding: 3px 6px;
        border-radius: 0 3px 3px 0;
        background: #ccc;
        cursor: pointer;
      }
      .remove-filter:hover {
        background: #999;
      }
      .remove-filter:active {
        background: #888;
      }

      .input-with-label {
        display: inline-flex;
        align-items: center;
        margin-right: 8px;
      }

      .params {
        white-space: pre-wrap;
      }
    `}};l([ge({type:Object})],b.prototype,"searchService",void 0);l([ge({type:Boolean})],b.prototype,"debuggingEnabled",void 0);l([T("#search-input")],b.prototype,"searchInput",void 0);l([T("#search-within-check")],b.prototype,"searchWithinCheck",void 0);l([T("#debug-info-check")],b.prototype,"debugCheck",void 0);l([T("#num-rows")],b.prototype,"rowsInput",void 0);l([T("#num-aggs")],b.prototype,"numAggsInput",void 0);l([T("input[name='sort']:checked")],b.prototype,"checkedSort",void 0);l([T("#filter-field")],b.prototype,"filterFieldInput",void 0);l([T("#filter-constraint")],b.prototype,"filterConstraintInput",void 0);l([T("#filter-value")],b.prototype,"filterValueInput",void 0);l([T("#aggs-default")],b.prototype,"defaultAggregationsCheckbox",void 0);l([S()],b.prototype,"filterMap",void 0);l([S()],b.prototype,"loadingSearchResults",void 0);l([S()],b.prototype,"loadingAggregations",void 0);l([S()],b.prototype,"lastSearchParams",void 0);l([S()],b.prototype,"lastAggregationParams",void 0);l([S()],b.prototype,"defaultAggregationsChecked",void 0);l([S()],b.prototype,"fullSearchResultsShown",void 0);l([S()],b.prototype,"searchResponse",void 0);l([S()],b.prototype,"aggregationsResponse",void 0);b=l([Te("search-query")],b);let se=class extends I{constructor(){super(...arguments),this.searchServiceUrlOptions=this.initSearchServiceUrlOptions(),this.queryType="search",this.searchService=new G(this.searchServiceUrlOptions)}initSearchServiceUrlOptions(){var e,t;const i=new URL(window.location.href).searchParams;return{baseUrl:(e=i.get("search_base_url"))!==null&&e!==void 0?e:"archive.org",servicePath:(t=i.get("search_service_path"))!==null&&t!==void 0?t:void 0,debuggingEnabled:!!i.get("debugging")}}render(){return y`
      <fieldset>
        <legend>Query Type</legend>
        <input
          type="radio"
          id="search"
          name="query-type"
          value="search"
          ?checked=${this.queryType==="search"}
          @change=${this.onQueryTypeChange}
        />
        <label for="search">Search</label>
        <input
          type="radio"
          id="item"
          name="query-type"
          value="item"
          ?checked=${this.queryType==="item"}
          @change=${this.onQueryTypeChange}
        />
        <label for="item">Item</label>
      </fieldset>
      ${Et(this.queryType,[["search",()=>this.searchTemplate],["item",()=>this.itemTemplate]])}
    `}onQueryTypeChange(e){const t=e.target;this.queryType=t.value}get itemTemplate(){return y`
      <item-detail-query
        .searchService=${this.searchService}
      ></item-detail-query>
    `}get searchTemplate(){var e;return y` <search-query
      .searchService=${this.searchService}
      ?debuggingEnabled=${(e=this.searchServiceUrlOptions)===null||e===void 0?void 0:e.debuggingEnabled}
    ></search-query>`}static get styles(){return it`
      :host {
        font-size: 1.3rem;
      }

      .search-options {
        margin-top: 0.6rem;
      }

      .field-row {
        margin: 0.3rem 0;
      }

      fieldset {
        margin-bottom: 0.5rem;
      }

      #search-input {
        min-width: 220px;
      }

      #applied-filters {
        margin-top: 6px;
      }

      .filter {
        display: inline-block;
        margin-bottom: 3px;
        font-size: 1.1rem;
        font-family: sans-serif;
      }

      .filter-text {
        padding: 3px 3px 3px 6px;
        border-radius: 3px 0 0 3px;
        background: #ccc;
      }

      .remove-filter {
        all: unset;
        padding: 3px 6px;
        border-radius: 0 3px 3px 0;
        background: #ccc;
        cursor: pointer;
      }
      .remove-filter:hover {
        background: #999;
      }
      .remove-filter:active {
        background: #888;
      }

      .input-with-label {
        display: inline-flex;
        align-items: center;
        margin-right: 8px;
      }

      .params {
        white-space: pre-wrap;
      }
    `}};l([S()],se.prototype,"searchServiceUrlOptions",void 0);l([S()],se.prototype,"queryType",void 0);l([S()],se.prototype,"searchService",void 0);se=l([Te("app-root")],se);
