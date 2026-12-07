/*! Third-party licences: LICENSES.txt beside this file. */
(()=>{var Jr=Object.defineProperty;var Qr=(e,t)=>{for(var i in t)Jr(e,i,{get:t[i],enumerable:!0})};var Un={};Qr(Un,{FILE_REJECT_REASONS:()=>Od,MINNOW_COMPARISON_ORIENTATIONS:()=>hl,MinnowAccordion:()=>et,MinnowAccordionItem:()=>Ht,MinnowAlert:()=>it,MinnowAlertDialog:()=>nn,MinnowBreadcrumb:()=>Kt,MinnowBreadcrumbItem:()=>nt,MinnowButton:()=>U,MinnowCard:()=>Qe,MinnowCarousel:()=>S,MinnowCarouselSlide:()=>xt,MinnowCheckbox:()=>gt,MinnowCombobox:()=>ne,MinnowComparison:()=>_e,MinnowCopyButton:()=>B,MinnowDialog:()=>pi,MinnowDisclosure:()=>Me,MinnowFeed:()=>ke,MinnowFileUpload:()=>F,MinnowInput:()=>W,MinnowLink:()=>$e,MinnowListbox:()=>Se,MinnowMenu:()=>Ie,MinnowMenuButton:()=>qe,MinnowMenuGroup:()=>mi,MinnowMenuItem:()=>q,MinnowMenubar:()=>yt,MinnowMeter:()=>j,MinnowMultiThumbSlider:()=>z,MinnowOption:()=>M,MinnowOptionGroup:()=>ie,MinnowProgress:()=>ce,MinnowRadio:()=>ze,MinnowRadioGroup:()=>Ce,MinnowRandomContent:()=>ue,MinnowSelect:()=>Je,MinnowSlider:()=>D,MinnowSpinbutton:()=>Y,MinnowSwitch:()=>Nt,MinnowTab:()=>Fe,MinnowTabPanel:()=>ci,MinnowTable:()=>ot,MinnowTabs:()=>tt,MinnowTag:()=>oe,MinnowTagGroup:()=>Ct,MinnowTextarea:()=>X,MinnowToolbar:()=>wt,MinnowTooltip:()=>ye,MinnowTree:()=>kt,MinnowTreeItem:()=>P,MinnowTreegrid:()=>zt,MinnowTreegridCell:()=>_t,MinnowTreegridRow:()=>L,MinnowWindowSplitter:()=>I,PROGRESS_SHAPES:()=>Cr,RANDOM_CONTENT_ANIMATIONS:()=>Yr,RANDOM_CONTENT_MODES:()=>Xr,TABS_ACTIVATIONS:()=>gr,TABS_ORIENTATIONS:()=>fr,TAG_VARIANTS:()=>ln,registerTranslation:()=>Gs});var ri=globalThis,dn=ri.ShadowRoot&&(ri.ShadyCSS===void 0||ri.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,hn=Symbol(),Bn=new WeakMap,No=class{constructor(e,t,i){if(this._$cssResult$=!0,i!==hn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(dn&&e===void 0){let i=t!==void 0&&t.length===1;i&&(e=Bn.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),i&&Bn.set(t,e))}return e}toString(){return this.cssText}},es=e=>new No(typeof e=="string"?e:e+"",void 0,hn),v=(e,...t)=>{let i=e.length===1?e[0]:t.reduce((n,o,r)=>n+(s=>{if(s._$cssResult$===!0)return s.cssText;if(typeof s=="number")return s;throw Error("Value passed to 'css' function must be a 'css' function result: "+s+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(o)+e[r+1],e[0]);return new No(i,e,hn)},ts=(e,t)=>{if(dn)e.adoptedStyleSheets=t.map(i=>i instanceof CSSStyleSheet?i:i.styleSheet);else for(let i of t){let n=document.createElement("style"),o=ri.litNonce;o!==void 0&&n.setAttribute("nonce",o),n.textContent=i.cssText,e.appendChild(n)}},jn=dn?e=>e:e=>e instanceof CSSStyleSheet?(t=>{let i="";for(let n of t.cssRules)i+=n.cssText;return es(i)})(e):e,{is,defineProperty:ns,getOwnPropertyDescriptor:os,getOwnPropertyNames:rs,getOwnPropertySymbols:ss,getPrototypeOf:as}=Object,gi=globalThis,Nn=gi.trustedTypes,ls=Nn?Nn.emptyScript:"",ds=gi.reactiveElementPolyfillSupport,Ut=(e,t)=>e,li={toAttribute(e,t){switch(t){case Boolean:e=e?ls:null;break;case Object:case Array:e=e==null?e:JSON.stringify(e)}return e},fromAttribute(e,t){let i=e;switch(t){case Boolean:i=e!==null;break;case Number:i=e===null?null:Number(e);break;case Object:case Array:try{i=JSON.parse(e)}catch{i=null}}return i}},cn=(e,t)=>!is(e,t),Vn={attribute:!0,type:String,converter:li,reflect:!1,useDefault:!1,hasChanged:cn};Symbol.metadata??=Symbol("metadata"),gi.litPropertyMetadata??=new WeakMap;var Ge=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Vn){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let i=Symbol(),n=this.getPropertyDescriptor(e,i,t);n!==void 0&&ns(this.prototype,e,n)}}static getPropertyDescriptor(e,t,i){let{get:n,set:o}=os(this.prototype,e)??{get(){return this[t]},set(r){this[t]=r}};return{get:n,set(r){let s=n?.call(this);o?.call(this,r),this.requestUpdate(e,s,i)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Vn}static _$Ei(){if(this.hasOwnProperty(Ut("elementProperties")))return;let e=as(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(Ut("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ut("properties"))){let t=this.properties,i=[...rs(t),...ss(t)];for(let n of i)this.createProperty(n,t[n])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[i,n]of t)this.elementProperties.set(i,n)}this._$Eh=new Map;for(let[t,i]of this.elementProperties){let n=this._$Eu(t,i);n!==void 0&&this._$Eh.set(n,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let i=new Set(e.flat(1/0).reverse());for(let n of i)t.unshift(jn(n))}else e!==void 0&&t.push(jn(e));return t}static _$Eu(e,t){let i=t.attribute;return i===!1?void 0:typeof i=="string"?i:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let i of t.keys())this.hasOwnProperty(i)&&(e.set(i,this[i]),delete this[i]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return ts(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,i){this._$AK(e,i)}_$ET(e,t){let i=this.constructor.elementProperties.get(e),n=this.constructor._$Eu(e,i);if(n!==void 0&&i.reflect===!0){let o=(i.converter?.toAttribute!==void 0?i.converter:li).toAttribute(t,i.type);this._$Em=e,o==null?this.removeAttribute(n):this.setAttribute(n,o),this._$Em=null}}_$AK(e,t){let i=this.constructor,n=i._$Eh.get(e);if(n!==void 0&&this._$Em!==n){let o=i.getPropertyOptions(n),r=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:li;this._$Em=n;let s=r.fromAttribute(t,o.type);this[n]=s??this._$Ej?.get(n)??s,this._$Em=null}}requestUpdate(e,t,i,n=!1,o){if(e!==void 0){let r=this.constructor;if(n===!1&&(o=this[e]),i??=r.getPropertyOptions(e),!((i.hasChanged??cn)(o,t)||i.useDefault&&i.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(r._$Eu(e,i))))return;this.C(e,t,i)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:i,reflect:n,wrapped:o},r){i&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,r??t??this[e]),o!==!0||r!==void 0)||(this._$AL.has(e)||(this.hasUpdated||i||(t=void 0),this._$AL.set(e,t)),n===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,o]of this._$Ep)this[n]=o;this._$Ep=void 0}let i=this.constructor.elementProperties;if(i.size>0)for(let[n,o]of i){let{wrapped:r}=o,s=this[n];r!==!0||this._$AL.has(n)||s===void 0||this.C(n,void 0,o,s)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(i=>i.hostUpdate?.()),this.update(t)):this._$EM()}catch(i){throw e=!1,this._$EM(),i}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};Ge.elementStyles=[],Ge.shadowRootOptions={mode:"open"},Ge[Ut("elementProperties")]=new Map,Ge[Ut("finalized")]=new Map,ds?.({ReactiveElement:Ge}),(gi.reactiveElementVersions??=[]).push("2.1.2");var un=globalThis,Hn=e=>e,di=un.trustedTypes,Kn=di?di.createPolicy("lit-html",{createHTML:e=>e}):void 0,pn="$lit$",fe=`lit$${Math.random().toFixed(9).slice(2)}$`,mn="?"+fe,hs=`<${mn}>`,Ye=document,Bt=()=>Ye.createComment(""),jt=e=>e===null||typeof e!="object"&&typeof e!="function",bn=Array.isArray,Vo=e=>bn(e)||typeof e?.[Symbol.iterator]=="function",Di=`[ 	
\f\r]`,Ot=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Gn=/-->/g,Wn=/>/g,Ve=RegExp(`>|${Di}(?:([^\\s"'>=/]+)(${Di}*=${Di}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Xn=/'/g,Yn=/"/g,Ho=/^(?:script|style|textarea|title)$/i,vn=e=>(t,...i)=>({_$litType$:e,strings:t,values:i}),u=vn(1),k=vn(2),cs=vn(3),G=Symbol.for("lit-noChange"),h=Symbol.for("lit-nothing"),Zn=new WeakMap,We=Ye.createTreeWalker(Ye,129);function Ko(e,t){if(!bn(e)||!e.hasOwnProperty("raw"))throw Error("invalid template strings array");return Kn!==void 0?Kn.createHTML(t):t}var Go=(e,t)=>{let i=e.length-1,n=[],o,r=t===2?"<svg>":t===3?"<math>":"",s=Ot;for(let a=0;a<i;a++){let d=e[a],c,g,p=-1,w=0;for(;w<d.length&&(s.lastIndex=w,g=s.exec(d),g!==null);)w=s.lastIndex,s===Ot?g[1]==="!--"?s=Gn:g[1]!==void 0?s=Wn:g[2]!==void 0?(Ho.test(g[2])&&(o=RegExp("</"+g[2],"g")),s=Ve):g[3]!==void 0&&(s=Ve):s===Ve?g[0]===">"?(s=o??Ot,p=-1):g[1]===void 0?p=-2:(p=s.lastIndex-g[2].length,c=g[1],s=g[3]===void 0?Ve:g[3]==='"'?Yn:Xn):s===Yn||s===Xn?s=Ve:s===Gn||s===Wn?s=Ot:(s=Ve,o=void 0);let b=s===Ve&&e[a+1].startsWith("/>")?" ":"";r+=s===Ot?d+hs:p>=0?(n.push(c),d.slice(0,p)+pn+d.slice(p)+fe+b):d+fe+(p===-2?a:b)}return[Ko(e,r+(e[i]||"<?>")+(t===2?"</svg>":t===3?"</math>":"")),n]},Zi=class Wo{constructor({strings:t,_$litType$:i},n){let o;this.parts=[];let r=0,s=0,a=t.length-1,d=this.parts,[c,g]=Go(t,i);if(this.el=Wo.createElement(c,n),We.currentNode=this.el.content,i===2||i===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(o=We.nextNode())!==null&&d.length<a;){if(o.nodeType===1){if(o.hasAttributes())for(let p of o.getAttributeNames())if(p.endsWith(pn)){let w=g[s++],b=o.getAttribute(p).split(fe),x=/([.?@])?(.*)/.exec(w);d.push({type:1,index:r,name:x[2],strings:b,ctor:x[1]==="."?Zo:x[1]==="?"?Jo:x[1]==="@"?Qo:Gt}),o.removeAttribute(p)}else p.startsWith(fe)&&(d.push({type:6,index:r}),o.removeAttribute(p));if(Ho.test(o.tagName)){let p=o.textContent.split(fe),w=p.length-1;if(w>0){o.textContent=di?di.emptyScript:"";for(let b=0;b<w;b++)o.append(p[b],Bt()),We.nextNode(),d.push({type:2,index:++r});o.append(p[w],Bt())}}}else if(o.nodeType===8)if(o.data===mn)d.push({type:2,index:r});else{let p=-1;for(;(p=o.data.indexOf(fe,p+1))!==-1;)d.push({type:7,index:r}),p+=fe.length-1}r++}}static createElement(t,i){let n=Ye.createElement("template");return n.innerHTML=t,n}};function Ze(e,t,i=e,n){if(t===G)return t;let o=n!==void 0?i._$Co?.[n]:i._$Cl,r=jt(t)?void 0:t._$litDirective$;return o?.constructor!==r&&(o?._$AO?.(!1),r===void 0?o=void 0:(o=new r(e),o._$AT(e,i,n)),n!==void 0?(i._$Co??=[])[n]=o:i._$Cl=o),o!==void 0&&(t=Ze(e,o._$AS(e,t.values),o,n)),t}var Xo=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:i}=this._$AD,n=(e?.creationScope??Ye).importNode(t,!0);We.currentNode=n;let o=We.nextNode(),r=0,s=0,a=i[0];for(;a!==void 0;){if(r===a.index){let d;a.type===2?d=new fi(o,o.nextSibling,this,e):a.type===1?d=new a.ctor(o,a.name,a.strings,this,e):a.type===6&&(d=new er(o,this,e)),this._$AV.push(d),a=i[++s]}r!==a?.index&&(o=We.nextNode(),r++)}return We.currentNode=Ye,n}p(e){let t=0;for(let i of this._$AV)i!==void 0&&(i.strings!==void 0?(i._$AI(e,i,t),t+=i.strings.length-2):i._$AI(e[t])),t++}},fi=class Yo{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,n,o){this.type=2,this._$AH=h,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=n,this.options=o,this._$Cv=o?.isConnected??!0}get parentNode(){let t=this._$AA.parentNode,i=this._$AM;return i!==void 0&&t?.nodeType===11&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=Ze(this,t,i),jt(t)?t===h||t==null||t===""?(this._$AH!==h&&this._$AR(),this._$AH=h):t!==this._$AH&&t!==G&&this._(t):t._$litType$!==void 0?this.$(t):t.nodeType!==void 0?this.T(t):Vo(t)?this.k(t):this._(t)}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t))}_(t){this._$AH!==h&&jt(this._$AH)?this._$AA.nextSibling.data=t:this.T(Ye.createTextNode(t)),this._$AH=t}$(t){let{values:i,_$litType$:n}=t,o=typeof n=="number"?this._$AC(t):(n.el===void 0&&(n.el=Zi.createElement(Ko(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===o)this._$AH.p(i);else{let r=new Xo(o,this),s=r.u(this.options);r.p(i),this.T(s),this._$AH=r}}_$AC(t){let i=Zn.get(t.strings);return i===void 0&&Zn.set(t.strings,i=new Zi(t)),i}k(t){bn(this._$AH)||(this._$AH=[],this._$AR());let i=this._$AH,n,o=0;for(let r of t)o===i.length?i.push(n=new Yo(this.O(Bt()),this.O(Bt()),this,this.options)):n=i[o],n._$AI(r),o++;o<i.length&&(this._$AR(n&&n._$AB.nextSibling,o),i.length=o)}_$AR(t=this._$AA.nextSibling,i){for(this._$AP?.(!1,!0,i);t!==this._$AB;){let n=Hn(t).nextSibling;Hn(t).remove(),t=n}}setConnected(t){this._$AM===void 0&&(this._$Cv=t,this._$AP?.(t))}},Gt=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,i,n,o){this.type=1,this._$AH=h,this._$AN=void 0,this.element=e,this.name=t,this._$AM=n,this.options=o,i.length>2||i[0]!==""||i[1]!==""?(this._$AH=Array(i.length-1).fill(new String),this.strings=i):this._$AH=h}_$AI(e,t=this,i,n){let o=this.strings,r=!1;if(o===void 0)e=Ze(this,e,t,0),r=!jt(e)||e!==this._$AH&&e!==G,r&&(this._$AH=e);else{let s=e,a,d;for(e=o[0],a=0;a<o.length-1;a++)d=Ze(this,s[i+a],t,a),d===G&&(d=this._$AH[a]),r||=!jt(d)||d!==this._$AH[a],d===h?e=h:e!==h&&(e+=(d??"")+o[a+1]),this._$AH[a]=d}r&&!n&&this.j(e)}j(e){e===h?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},Zo=class extends Gt{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===h?void 0:e}},Jo=class extends Gt{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==h)}},Qo=class extends Gt{constructor(e,t,i,n,o){super(e,t,i,n,o),this.type=5}_$AI(e,t=this){if((e=Ze(this,e,t,0)??h)===G)return;let i=this._$AH,n=e===h&&i!==h||e.capture!==i.capture||e.once!==i.once||e.passive!==i.passive,o=e!==h&&(i===h||n);n&&this.element.removeEventListener(this.name,this,i),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},er=class{constructor(e,t,i){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=i}get _$AU(){return this._$AM._$AU}_$AI(e){Ze(this,e)}},us={M:pn,P:fe,A:mn,C:1,L:Go,R:Xo,D:Vo,V:Ze,I:fi,H:Gt,N:Jo,U:Qo,B:Zo,F:er},ps=un.litHtmlPolyfillSupport;ps?.(Zi,fi),(un.litHtmlVersions??=[]).push("3.3.3");var ms=(e,t,i)=>{let n=i?.renderBefore??t,o=n._$litPart$;if(o===void 0){let r=i?.renderBefore??null;n._$litPart$=o=new fi(t.insertBefore(Bt(),r),r,void 0,i??{})}return o._$AI(e),o},gn=globalThis,m=class extends Ge{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=ms(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return G}};m._$litElement$=!0,m.finalized=!0,gn.litElementHydrateSupport?.({LitElement:m});var bs=gn.litElementPolyfillSupport;bs?.({LitElement:m});(gn.litElementVersions??=[]).push("4.2.2");var f=e=>(t,i)=>{i!==void 0?i.addInitializer(()=>{customElements.define(e,t)}):customElements.define(e,t)},vs={attribute:!0,type:String,converter:li,reflect:!1,hasChanged:cn},gs=(e=vs,t,i)=>{let{kind:n,metadata:o}=i,r=globalThis.litPropertyMetadata.get(o);if(r===void 0&&globalThis.litPropertyMetadata.set(o,r=new Map),n==="setter"&&((e=Object.create(e)).wrapped=!0),r.set(i.name,e),n==="accessor"){let{name:s}=i;return{set(a){let d=t.get.call(this);t.set.call(this,a),this.requestUpdate(s,d,e,!0,a)},init(a){return a!==void 0&&this.C(s,void 0,e,a),a}}}if(n==="setter"){let{name:s}=i;return function(a){let d=this[s];t.call(this,a),this.requestUpdate(s,d,e,!0,a)}}throw Error("Unsupported decorator location: "+n)};function l(e){return(t,i)=>typeof i=="object"?gs(e,t,i):((n,o,r)=>{let s=o.hasOwnProperty(r);return o.constructor.createProperty(r,n),s?Object.getOwnPropertyDescriptor(o,r):void 0})(e,t,i)}function _(e){return l({...e,state:!0,attribute:!1})}var Jn=(e,t,i)=>(i.configurable=!0,i.enumerable=!0,Reflect.decorate&&typeof t!="object"&&Object.defineProperty(e,t,i),i);function fs(e,t){return(i,n,o)=>{let r=s=>s.renderRoot?.querySelector(e)??null;if(t){let{get:s,set:a}=typeof n=="object"?i:o??(()=>{let d=Symbol();return{get(){return this[d]},set(c){this[d]=c}}})();return Jn(i,n,{get(){let d=s.call(this);return d===void 0&&(d=r(this),(d!==null||this.hasUpdated)&&a.call(this,d)),d}})}return Jn(i,n,{get(){return r(this)}})}}function tr(e){for(let t=e.parentElement?.closest("fieldset");t;t=t.parentElement?.closest("fieldset"))if(t.disabled&&!t.querySelector(":scope > legend")?.contains(e))return!0;return!1}var Qn=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function fn(e){class t extends e{constructor(){super(...arguments),this.internals=this.attachInternals(),this.formDisabled=!1,this.disabled=!1,this.name="",this.suppressClickWhenDisabled=n=>{this.isDisabled&&(n.preventDefault(),n.stopImmediatePropagation())}}static{this.formAssociated=!0}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.suppressClickWhenDisabled,{capture:!0})}get form(){return this.internals.form}get isDisabled(){return this.disabled||this.formDisabled}formDisabledCallback(){this.requestUpdate()}formResetCallback(){}formStateRestoreCallback(){}setCustomState(n,o){o?this.internals.states.add(n):this.internals.states.delete(n)}willUpdate(n){super.willUpdate(n),this.formDisabled=tr(this)}updated(n){super.updated(n),this.setCustomState("disabled",this.isDisabled)}}return Qn([l({type:Boolean,reflect:!0})],t.prototype,"disabled",void 0),Qn([l({reflect:!0,useDefault:!0})],t.prototype,"name",void 0),t}function ws(e,t,i){let n=e.form;if(!n)return;let o=t!=="";o&&e.setFormValue(i);try{n.requestSubmit()}finally{o&&e.setFormValue(null)}}function ys(e){e.form?.reset()}var E=Symbol("minnow.descriptionTarget");function xs(e){let t=e;if(typeof t[E]!="function")return[e];let i=t[E]();return i?Array.isArray(i)?[...i]:[i]:[]}var ir=e=>"ariaDescribedByElements"in e;function eo(e,t){let i=xs(e);for(let n of i)if(ir(n)){let o=n.ariaDescribedByElements??[];o.includes(t)||(n.ariaDescribedByElements=[...o,t])}else n.ariaDescription=t.textContent?.trim()||null;return i}function ks(e,t){if(ir(e)){let i=(e.ariaDescribedByElements??[]).filter(n=>n!==t);e.ariaDescribedByElements=i.length?i:null}else e.ariaDescription=null}var nr=["outlined","filled","underlined"],Xe=["end","start"],to=new Set;function wi(e,t,i,n,o="variant"){let r=`${e} ${o}`;to.has(r)||(to.add(r),console.warn(`<${e}>: unknown ${o} "${t}". Use ${i.map(s=>`"${s}"`).join(", ")}; showing "${n}".`))}function wn(e,t,i){return e.includes(t)?t:i}function Z(e,t,i,n="variant"){return{fromAttribute:o=>(o!==null&&!t.includes(o)&&wi(e,o,t,i,n),wn(t,o,i)),toAttribute:o=>o}}function yi(e,t,i){t.composedPath()[0]===e&&(t.stopImmediatePropagation(),i()?.click())}function Pe(e,t){let i=!1,n=()=>{i||(i=!0,window.removeEventListener("click",o),e.defaultPrevented||t())},o=r=>{r===e&&n()};window.addEventListener("click",o),setTimeout(n)}var or=v`
  :host {
    display: inline-block;
    --_minnow-button-tone-bg: var(--minnow-color-neutral-solid-bg);
    --_minnow-button-tone-bg-hover: var(--minnow-color-neutral-solid-bg-hover);
    --_minnow-button-tone-bg-pressed: var(--minnow-color-neutral-solid-bg-pressed);
    --_minnow-button-tone-fg: var(--minnow-color-neutral-solid-fg);
    --_minnow-button-size-block: var(--minnow-size-control-min);
    --_minnow-button-size-padding-inline: var(--minnow-space-4);
    --_minnow-button-size-padding-block: var(--minnow-space-1);
    --_minnow-button-size-gap: var(--minnow-space-2);
    /* initial at m: the var() below is then invalid, so font-size inherits the page's. */
    --_minnow-button-size-font-size: initial;
  }

  :host([variant='primary']) {
    --_minnow-button-tone-bg: var(--minnow-color-action-bg);
    --_minnow-button-tone-bg-hover: var(--minnow-color-action-bg-hover);
    --_minnow-button-tone-bg-pressed: var(--minnow-color-action-bg-pressed);
    --_minnow-button-tone-fg: var(--minnow-color-action-fg);
  }

  :host([variant='success']) {
    --_minnow-button-tone-bg: var(--minnow-color-success-solid-bg);
    --_minnow-button-tone-bg-hover: var(--minnow-color-success-solid-bg-hover);
    --_minnow-button-tone-bg-pressed: var(--minnow-color-success-solid-bg-pressed);
    --_minnow-button-tone-fg: var(--minnow-color-success-solid-fg);
  }

  :host([variant='warning']) {
    --_minnow-button-tone-bg: var(--minnow-color-warning-solid-bg);
    --_minnow-button-tone-bg-hover: var(--minnow-color-warning-solid-bg-hover);
    --_minnow-button-tone-bg-pressed: var(--minnow-color-warning-solid-bg-pressed);
    --_minnow-button-tone-fg: var(--minnow-color-warning-solid-fg);
  }

  :host([variant='danger']) {
    --_minnow-button-tone-bg: var(--minnow-color-danger-solid-bg);
    --_minnow-button-tone-bg-hover: var(--minnow-color-danger-solid-bg-hover);
    --_minnow-button-tone-bg-pressed: var(--minnow-color-danger-solid-bg-pressed);
    --_minnow-button-tone-fg: var(--minnow-color-danger-solid-fg);
  }

  :host([size='xs']) {
    --_minnow-button-size-block: var(--minnow-size-control-xs);
    --_minnow-button-size-padding-inline: var(--minnow-space-2);
    /* 12px text at a 1.25 line height and a 1px border leave no room for padding in 24px. */
    --_minnow-button-size-padding-block: var(--minnow-space-0);
    --_minnow-button-size-gap: var(--minnow-space-1);
    --_minnow-button-size-font-size: var(--minnow-font-size-xs);
  }

  :host([size='s']),
  :host([size='small']) {
    --_minnow-button-size-block: var(--minnow-size-control-sm);
    --_minnow-button-size-padding-inline: var(--minnow-space-3);
    --_minnow-button-size-gap: var(--minnow-space-1);
    --_minnow-button-size-font-size: var(--minnow-font-size-sm);
  }

  :host([size='l']),
  :host([size='large']) {
    --_minnow-button-size-block: var(--minnow-size-control-lg);
    --_minnow-button-size-padding-inline: var(--minnow-space-5);
    --_minnow-button-size-font-size: var(--minnow-font-size-lg);
  }

  :host([size='xl']) {
    --_minnow-button-size-block: var(--minnow-size-control-xl);
    --_minnow-button-size-padding-inline: var(--minnow-space-6);
    --_minnow-button-size-gap: var(--minnow-space-3);
    --_minnow-button-size-font-size: var(--minnow-font-size-xl);
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--minnow-button-gap, var(--_minnow-button-size-gap));
    box-sizing: border-box;
    min-inline-size: var(--minnow-button-min-size, var(--_minnow-button-size-block));
    min-block-size: var(--minnow-button-min-size, var(--_minnow-button-size-block));
    margin: var(--minnow-space-0);
    padding-block: var(--minnow-button-padding-block, var(--_minnow-button-size-padding-block));
    padding-inline: var(--minnow-button-padding-inline, var(--_minnow-button-size-padding-inline));
    border-width: var(--minnow-button-border-width, var(--minnow-border-width));
    border-style: solid;
    border-color: var(--minnow-button-border-color, transparent);
    border-radius: var(--minnow-button-radius, var(--minnow-radius-button));
    background-color: var(--minnow-button-bg, var(--_minnow-button-tone-bg));
    box-shadow: var(--minnow-button-shadow, none);
    color: var(--minnow-button-fg, var(--_minnow-button-tone-fg));
    font: inherit;
    font-size: var(--minnow-button-font-size, var(--_minnow-button-size-font-size));
    line-height: var(--minnow-button-line-height, var(--minnow-type-label-md-line-height));
    font-weight: var(--minnow-button-font-weight, var(--minnow-font-weight-medium));
    letter-spacing: inherit;
    text-align: center;
    cursor: pointer;
    transition-property: background-color, border-color, color, box-shadow;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  [part='start'],
  [part='label'],
  [part='end'] {
    display: inline-flex;
    align-items: center;
  }

  [part='start'][hidden],
  [part='end'][hidden] {
    display: none;
  }

  /* Pill: fully rounded ends, whatever the radius token says (the attribute is the explicit
     request). */
  :host([pill]) [part='base'] {
    border-radius: var(--minnow-radius-full);
  }

  /* Hover only on devices that hover, so touch does not leave a sticky hover color. */
  @media (hover: hover) {
    [part='base']:hover {
      background-color: var(--minnow-button-bg-hover, var(--_minnow-button-tone-bg-hover));
    }
  }

  [part='base']:active {
    background-color: var(--minnow-button-bg-active, var(--_minnow-button-tone-bg-pressed));
    box-shadow: var(--minnow-button-shadow-active, none);
  }

  /* Pressed toggle: the pressed background and an inner ring (the border, which every button has
     at the same width, so nothing moves), so state is not color alone. */
  :host([toggle][pressed]) [part='base'] {
    border-color: var(--minnow-button-border-color-pressed, var(--_minnow-button-tone-fg));
    background-color: var(--minnow-button-bg-pressed, var(--_minnow-button-tone-bg-pressed));
    box-shadow: var(--minnow-button-shadow-active, none);
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='base']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-button-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-button-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-button-focus-ring-offset, var(--minnow-focus-ring-offset));
  }

  [part='base']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /* Disabled: own attribute or a disabled ancestor (the inner button carries both). The second
     selector outranks the pressed rule above (0,4,0), so a disabled pressed toggle looks disabled
     instead of showing the pressed fill under disabled text (1.19:1, found in the 2026-12-05
     audit). It keeps its inner ring, in the disabled text color, so pressed still shows. */
  [part='base']:disabled,
  :host([toggle][pressed]) [part='base']:disabled {
    background-color: var(--minnow-button-bg-disabled, var(--minnow-color-disabled-bg));
    color: var(--minnow-button-fg-disabled, var(--minnow-color-disabled-fg));
    box-shadow: none;
    cursor: not-allowed;
  }

  :host([toggle][pressed]) [part='base']:disabled {
    border-color: var(--minnow-button-fg-disabled, var(--minnow-color-disabled-fg));
  }

  /*
   * Forced colors: the native button already gets ButtonText / ButtonFace. Give it a visible
   * edge, show pressed with Highlight, and use GrayText on ButtonFace for disabled (a disabled
 * pressed toggle too, with a GrayText ring, not Highlight). System colors are set only
   * as token values (CLAUDE.md section 4). The key shadow is removed directly, not through a
   * token an author can override (CLAUDE.md section 5, Forced colors row).
   */
  @media (forced-colors: active) {
    :host {
      --minnow-button-border-color: ButtonBorder;
      --minnow-button-bg-disabled: ButtonFace;
      --minnow-button-fg-disabled: GrayText;
    }

    [part='base'],
    :host([toggle][pressed]) [part='base'] {
      box-shadow: none;
    }

    :host([toggle][pressed]) {
      --minnow-button-bg-pressed: Highlight;
      --minnow-button-fg: HighlightText;
    }
  }
`,rr=["default","primary","success","warning","danger"],sr=["xs","s","m","l","xl","small","medium","large"],re=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},_s=["submit","reset","button"];function ar(e){let t=e?.toLowerCase();return t!==void 0&&_s.includes(t)?t:"button"}var zs={fromAttribute:e=>ar(e),toAttribute:e=>e},U=class extends fn(m){constructor(){super(...arguments),this.hasStart=!1,this.hasEnd=!1,this.typeValue="button",this.value="",this.toggle=!1,this.pressed=!1,this.variant="default",this.size="m",this.pill=!1,this.forwardHostClick=e=>{yi(this,e,()=>this.renderRoot?.querySelector('[part="base"]'))},this.handleClick=e=>{Pe(e,()=>this.activate())},this.handleSlotChange=e=>{let t=e.target,i=t.assignedNodes({flatten:!0}).length>0;t.name==="start"?this.hasStart=i:t.name==="end"&&(this.hasEnd=i)}}static{this.styles=or}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}get type(){return this.typeValue}set type(e){this.typeValue=ar(e)}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.forwardHostClick,{capture:!0})}activate(){this.isDisabled||(this.toggle&&(this.pressed=!this.pressed,this.dispatchEvent(new CustomEvent("minnow-toggle",{detail:{pressed:this.pressed},bubbles:!0,composed:!0}))),this.type==="submit"?ws(this.internals,this.name,this.value):this.type==="reset"&&ys(this.internals))}[E](){return this.renderRoot?.querySelector('[part="base"]')??null}render(){return u`
      <button
        part="base"
        type="button"
        ?disabled=${this.isDisabled}
        aria-label=${this.label||h}
        aria-pressed=${this.toggle?String(this.pressed):h}
        @click=${this.handleClick}
      >
        <span part="start" ?hidden=${!this.hasStart}>
          <slot name="start" @slotchange=${this.handleSlotChange}></slot>
        </span>
        <span part="label"><slot></slot></span>
        <span part="end" ?hidden=${!this.hasEnd}>
          <slot name="end" @slotchange=${this.handleSlotChange}></slot>
        </span>
      </button>
    `}};re([_()],U.prototype,"hasStart",void 0);re([_()],U.prototype,"hasEnd",void 0);re([l({reflect:!0,useDefault:!0,converter:zs})],U.prototype,"type",null);re([l({reflect:!0,useDefault:!0})],U.prototype,"value",void 0);re([l()],U.prototype,"label",void 0);re([l({type:Boolean,reflect:!0})],U.prototype,"toggle",void 0);re([l({type:Boolean,reflect:!0})],U.prototype,"pressed",void 0);re([l({reflect:!0,useDefault:!0,converter:Z("minnow-button",rr,"default")})],U.prototype,"variant",void 0);re([l({reflect:!0,useDefault:!0,converter:Z("minnow-button",sr,"m","size")})],U.prototype,"size",void 0);re([l({type:Boolean,reflect:!0})],U.prototype,"pill",void 0);U=re([f("minnow-button")],U);var De={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},yn=e=>(...t)=>({_$litDirective$:e,values:t}),xn=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,i){this._$Ct=e,this._$AM=t,this._$Ci=i}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}},{I:Cs}=us,io=e=>e,Ss=e=>e.strings===void 0,no=()=>document.createComment(""),Rt=(e,t,i)=>{let n=e._$AA.parentNode,o=t===void 0?e._$AB:t._$AA;if(i===void 0){let r=n.insertBefore(no(),o),s=n.insertBefore(no(),o);i=new Cs(r,s,e,e.options)}else{let r=i._$AB.nextSibling,s=i._$AM,a=s!==e;if(a){let d;i._$AQ?.(e),i._$AM=e,i._$AP!==void 0&&(d=e._$AU)!==s._$AU&&i._$AP(d)}if(r!==o||a){let d=i._$AA;for(;d!==r;){let c=io(d).nextSibling;io(n).insertBefore(d,o),d=c}}}return i},He=(e,t,i=e)=>(e._$AI(t,i),e),$s={},lr=(e,t=$s)=>e._$AH=t,Ts=e=>e._$AH,Ii=e=>{e._$AR(),e._$AA.remove()},he=yn(class extends xn{constructor(e){if(super(e),e.type!==De.PROPERTY&&e.type!==De.ATTRIBUTE&&e.type!==De.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!Ss(e))throw Error("`live` bindings can only contain a single expression")}render(e){return e}update(e,[t]){if(t===G||t===h)return t;let i=e.element,n=e.name;if(e.type===De.PROPERTY){if(t===i[n])return G}else if(e.type===De.BOOLEAN_ATTRIBUTE){if(!!t===i.hasAttribute(n))return G}else if(e.type===De.ATTRIBUTE&&i.getAttribute(n)===t+"")return G;return lr(e),t}});function se(e){class t extends fn(e){constructor(){super(...arguments),this.customValidityMessage=""}get labels(){return this.internals.labels}get validity(){return this.syncFormState(),this.internals.validity}get validationMessage(){return this.syncFormState(),this.internals.validationMessage}get willValidate(){return this.internals.willValidate}checkValidity(){return this.syncFormState(),this.internals.checkValidity()}reportValidity(){return this.syncFormState(),this.internals.reportValidity()}setCustomValidity(n){this.customValidityMessage=String(n),this.syncFormState()}formValue(){return{value:null}}validationTarget(){return null}validationAnchor(n){return n}syncFormState(){let{value:n,state:o}=this.formValue();this.internals.setFormValue(n,o);let r=this.validationTarget();r&&(r.setCustomValidity(this.customValidityMessage),!r.willValidate||r.validity.valid?this.internals.setValidity({}):this.internals.setValidity(r.validity,r.validationMessage,this.validationAnchor(r)))}updated(n){super.updated(n),this.syncFormState()}}return t}var ti=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function dr(e){class t extends se(e){constructor(){super(...arguments),this.checkedValue=!1,this.defaultCheckedValue=!1,this.checkedDirty=!1,this.checkedPendingRender=!1,this.required=!1,this.value="on"}get checked(){return(this.checkedPendingRender?null:this.liveChecked())??this.checkedValue}set checked(n){let o=this.checked;this.checkedValue=!!n,this.checkedDirty=!0,this.checkedPendingRender=!0,this.requestUpdate("checked",o),this.requestUpdate(),this.syncFormState()}get defaultChecked(){return this.defaultCheckedValue}set defaultChecked(n){let o=this.defaultCheckedValue;this.defaultCheckedValue=!!n,this.requestUpdate("defaultChecked",o),this.checkedDirty||this.applyDefaultChecked()}liveChecked(){return null}formResetCallback(){this.checkedDirty=!1,this.applyDefaultChecked()}formStateRestoreCallback(n){this.checked=n==="on"}formValue(){return this.checked?{value:this.value,state:"on"}:{value:null,state:"off"}}updated(n){this.checkedPendingRender=!1,super.updated(n),this.setCustomState("checked",this.checked)}applyDefaultChecked(){let n=this.checked;this.checkedValue=this.defaultCheckedValue,this.checkedPendingRender=!0,this.requestUpdate("checked",n),this.requestUpdate(),this.syncFormState()}}return ti([l({attribute:!1})],t.prototype,"checked",null),ti([l({type:Boolean,attribute:"checked",reflect:!0})],t.prototype,"defaultChecked",null),ti([l({type:Boolean,reflect:!0})],t.prototype,"required",void 0),ti([l({reflect:!0})],t.prototype,"value",void 0),t}var Es=v`
  :host {
    display: inline-block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: inline-grid;
    grid-template-areas: 'control label';
    align-items: center;
    column-gap: var(--minnow-checkbox-gap, var(--minnow-space-2));
    box-sizing: border-box;
    min-inline-size: var(--minnow-checkbox-min-size, var(--minnow-target-size-min));
    min-block-size: var(--minnow-checkbox-min-size, var(--minnow-target-size-min));
    color: var(--minnow-checkbox-fg, var(--minnow-color-text));
    cursor: pointer;
  }

  [part='control'],
  [part='indicator'] {
    grid-area: control;
    justify-self: center;
    inline-size: var(--minnow-checkbox-size, var(--minnow-size-check));
    block-size: var(--minnow-checkbox-size, var(--minnow-size-check));
  }

  [part='control'] {
    appearance: none;
    box-sizing: border-box;
    margin: var(--minnow-space-0);
    border-width: var(--minnow-checkbox-border-width, var(--minnow-border-width));
    border-style: solid;
    border-color: var(--minnow-checkbox-border-color, var(--minnow-color-border));
    border-radius: var(--minnow-checkbox-radius, var(--minnow-radius-box));
    background-color: var(--minnow-checkbox-bg, var(--minnow-color-surface));
    cursor: inherit;
    transition-property: background-color, border-color;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  /* Clicks pass through the indicator to the input. */
  [part='indicator'] {
    display: block;
    pointer-events: none;
    color: var(--minnow-checkbox-indicator-color, var(--minnow-color-action-fg));
  }

  [part='indicator'] svg {
    display: block;
    inline-size: inherit;
    block-size: inherit;
    forced-color-adjust: auto;
  }

  [part='label'] {
    grid-area: label;
  }

  /* Indicator: checkmark when checked, dash when indeterminate (which takes precedence). */
  .check,
  .dash {
    display: none;
  }

  :host(:state(checked)) .check {
    display: inline;
  }

  /* The checkmark's path is about 13.5 units long; a 14-unit dash hides it completely. */
  .check {
    stroke-dasharray: 14;
    stroke-dashoffset: 0;
    transition-property: stroke-dashoffset;
    transition-duration: var(--minnow-motion-duration-medium);
    transition-timing-function: var(--minnow-motion-easing);
  }

  /*
   * Draw only while the user is acting on it (pointer over it or keyboard focus inside), so a
   * checkbox that renders already checked does not animate on page load.
   */
  @starting-style {
    :host(:state(checked)) [part='base']:is(:hover, :focus-within) .check {
      stroke-dashoffset: 14;
    }
  }

  :host(:state(indeterminate)) .check {
    display: none;
  }

  :host(:state(indeterminate)) .dash {
    display: inline;
  }

  :host(:state(checked)) [part='control'],
  :host(:state(indeterminate)) [part='control'] {
    border-color: var(--minnow-checkbox-bg-checked, var(--minnow-color-action-bg));
    background-color: var(--minnow-checkbox-bg-checked, var(--minnow-color-action-bg));
  }

  /* Hover only on devices that hover, so touch does not leave a sticky hover color. */
  /* hide-label: the label stays the accessible name but isn't shown (CLAUDE.md section 6, Labels).
     1px is part of the visually-hidden technique, not a theme value (as Copy Button's status). */
  :host([hide-label]) [part='label'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  @media (hover: hover) {
    [part='base']:hover [part='control'] {
      border-color: var(--minnow-checkbox-border-color-hover, var(--minnow-color-action-bg));
    }

    :host(:state(checked)) [part='base']:hover [part='control'],
    :host(:state(indeterminate)) [part='base']:hover [part='control'] {
      border-color: var(--minnow-checkbox-bg-checked-hover, var(--minnow-color-action-bg-hover));
      background-color: var(
        --minnow-checkbox-bg-checked-hover,
        var(--minnow-color-action-bg-hover)
      );
    }
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='control']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-checkbox-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-checkbox-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-checkbox-focus-ring-offset, var(--minnow-focus-ring-offset));
  }

  [part='control']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /* Disabled: own attribute or a disabled ancestor. After the checked rules, so it wins. */
  :host(:state(disabled)) [part='base'] {
    color: var(--minnow-checkbox-fg-disabled, var(--minnow-color-disabled-fg));
    cursor: not-allowed;
  }

  :host(:state(disabled)) [part='control'],
  :host(:state(disabled)) [part='base']:hover [part='control'] {
    border-color: var(--minnow-checkbox-border-color-disabled, var(--minnow-color-disabled-fg));
    background-color: var(--minnow-checkbox-bg-disabled, var(--minnow-color-disabled-bg));
  }

  :host(:state(disabled)) [part='indicator'] {
    color: var(--minnow-checkbox-fg-disabled, var(--minnow-color-disabled-fg));
  }

  /*
   * Forced colors: give the box a ButtonText edge on Canvas, draw the indicator in CanvasText
   * (checked keeps the Canvas background, so state is shown by the mark, not by fill), and use
   * GrayText for disabled. System colors are set only as token values (CLAUDE.md section 4).
   */
  @media (forced-colors: active) {
    :host {
      --minnow-checkbox-border-color: ButtonText;
      --minnow-checkbox-border-color-hover: ButtonText;
      --minnow-checkbox-bg: Canvas;
      --minnow-checkbox-bg-checked: Canvas;
      --minnow-checkbox-bg-checked-hover: Canvas;
      --minnow-checkbox-indicator-color: CanvasText;
      --minnow-checkbox-border-color-disabled: GrayText;
      --minnow-checkbox-bg-disabled: Canvas;
      --minnow-checkbox-fg-disabled: GrayText;
    }

    /* The checked rule paints the border with the checked background; keep the edge. */
    :host(:state(checked):not(:state(disabled))) [part='control'],
    :host(:state(indeterminate):not(:state(disabled))) [part='control'] {
      border-color: var(--minnow-checkbox-border-color);
    }
  }
`,xi=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},gt=class extends dr(m){constructor(){super(...arguments),this.indeterminateValue=!1,this.indeterminatePendingRender=!1,this.hideLabel=!1,this.forwardHostClick=e=>{e.composedPath()[0]===this&&(e.stopImmediatePropagation(),this.input?.click())},this.handleLabelClick=e=>{e.composedPath()[0]!==this.input&&e.stopPropagation()},this.handleInput=e=>{let t=e.target;this.checked=t.checked,this.indeterminate=t.indeterminate},this.handleChange=()=>{this.dispatchEvent(new Event("change",{bubbles:!0}))}}static{this.styles=Es}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}get indeterminate(){let e=this.input;return e&&!this.indeterminatePendingRender?e.indeterminate:this.indeterminateValue}set indeterminate(e){let t=this.indeterminate;this.indeterminateValue=!!e,this.indeterminatePendingRender=!0,this.requestUpdate("indeterminate",t),this.requestUpdate()}get input(){return this.renderRoot?.querySelector('[part="control"]')??null}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.forwardHostClick,{capture:!0})}updated(e){this.indeterminatePendingRender=!1,super.updated(e),this.setCustomState("indeterminate",this.indeterminate)}liveChecked(){return this.input?.checked??null}validationTarget(){let e=this.input;return e?(this.checkedPendingRender&&(e.checked=this.checked),e.required=this.required,e):null}[E](){return this.input}render(){return u`
      <label part="base" @click=${this.handleLabelClick}>
        <input
          part="control"
          type="checkbox"
          .checked=${he(this.checked)}
          .indeterminate=${he(this.indeterminate)}
          ?disabled=${this.isDisabled}
          ?required=${this.required}
          @input=${this.handleInput}
          @change=${this.handleChange}
        />
        <span part="indicator" aria-hidden="true">
          <svg
            viewBox="0 0 16 16"
            focusable="false"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <polyline class="check" points="3.5 8.5 6.5 11.5 12.5 4.5"></polyline>
            <line class="dash" x1="4" y1="8" x2="12" y2="8"></line>
          </svg>
        </span>
        <span part="label"><slot>${this.label??""}</slot></span>
      </label>
    `}};xi([l({type:Boolean})],gt.prototype,"indeterminate",null);xi([l()],gt.prototype,"label",void 0);xi([l({type:Boolean,reflect:!0,attribute:"hide-label"})],gt.prototype,"hideLabel",void 0);gt=xi([f("minnow-checkbox")],gt);var J=Symbol("minnow.toolbarItem");function vt(e){return typeof e[J]=="function"}function kn(e,t){let i,n;try{i=e.selectionStart,n=e.selectionEnd}catch{return!0}return i===null||n===null?!0:i!==n?!1:t<0?i===0:n===e.value.length}var As=v`
  :host {
    display: inline-block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: inline-grid;
    grid-template-areas: 'track label';
    align-items: center;
    column-gap: var(--minnow-switch-gap, var(--minnow-space-2));
    box-sizing: border-box;
    min-inline-size: var(--minnow-switch-min-size, var(--minnow-target-size-min));
    min-block-size: var(--minnow-switch-min-size, var(--minnow-target-size-min));
    color: var(--minnow-switch-fg, var(--minnow-color-text));
    cursor: pointer;
  }

  [part='track'] {
    grid-area: track;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    box-sizing: border-box;
    inline-size: var(--minnow-switch-track-inline-size, var(--minnow-size-switch-inline));
    block-size: var(--minnow-switch-track-block-size, var(--minnow-size-switch-block));
    /* Keeps the thumb off the border at both ends, as it is above and below. */
    padding-inline: var(--minnow-switch-border-width, var(--minnow-border-width));
    border-width: var(--minnow-switch-border-width, var(--minnow-border-width));
    border-style: solid;
    border-color: var(--minnow-switch-border-color, var(--minnow-color-border));
    border-radius: var(--minnow-switch-radius, var(--minnow-radius-full));
    background-color: var(--minnow-switch-track-bg, var(--minnow-color-surface));
    transition-property: background-color, border-color;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  [part='thumb'] {
    flex: none;
    inline-size: var(--minnow-switch-thumb-size, var(--minnow-size-switch-thumb));
    block-size: var(--minnow-switch-thumb-size, var(--minnow-size-switch-thumb));
    margin-inline-start: var(--minnow-space-0);
    border-radius: var(--minnow-switch-radius, var(--minnow-radius-full));
    background-color: var(--minnow-switch-thumb-bg, var(--minnow-color-border));
    transition-property: margin-inline-start, background-color;
    transition-duration: var(--minnow-motion-duration-medium);
    transition-timing-function: var(--minnow-motion-easing);
  }

  [part='label'] {
    grid-area: label;
  }

  /* On: the thumb moves to inline-end (left in RTL) and the track fills. */
  :host(:state(checked)) [part='track'] {
    border-color: var(--minnow-switch-track-bg-checked, var(--minnow-color-action-bg));
    background-color: var(--minnow-switch-track-bg-checked, var(--minnow-color-action-bg));
  }

  /* Travel = track width minus the thumb, both borders, and both inline paddings. */
  :host(:state(checked)) [part='thumb'] {
    margin-inline-start: calc(
      var(--minnow-switch-track-inline-size, var(--minnow-size-switch-inline)) - var(
          --minnow-switch-thumb-size,
          var(--minnow-size-switch-thumb)
        ) -
        4 * var(--minnow-switch-border-width, var(--minnow-border-width))
    );
    background-color: var(--minnow-switch-thumb-bg-checked, var(--minnow-color-action-fg));
  }

  /* Hover only on devices that hover, so touch does not leave a sticky hover color. */
  /* hide-label: the label stays the accessible name but isn't shown (CLAUDE.md section 6, Labels).
     1px is part of the visually-hidden technique, not a theme value (as Copy Button's status). */
  :host([hide-label]) [part='label'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  @media (hover: hover) {
    [part='base']:hover [part='track'] {
      border-color: var(--minnow-switch-border-color-hover, var(--minnow-color-action-bg));
    }

    :host(:state(checked)) [part='base']:hover [part='track'] {
      border-color: var(
        --minnow-switch-track-bg-checked-hover,
        var(--minnow-color-action-bg-hover)
      );
      background-color: var(
        --minnow-switch-track-bg-checked-hover,
        var(--minnow-color-action-bg-hover)
      );
    }
  }

  /* Focus: the host is the focus target; the ring goes around track and label. */
  :host(:focus-visible) {
    outline-style: solid;
    outline-width: var(--minnow-switch-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-switch-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-switch-focus-ring-offset, var(--minnow-focus-ring-offset));
  }

  :host(:focus:not(:focus-visible)) {
    outline-style: none;
  }

  /* Disabled: own attribute or a disabled ancestor. After the on and hover rules, so it wins. */
  :host(:state(disabled)) [part='base'] {
    color: var(--minnow-switch-fg-disabled, var(--minnow-color-disabled-fg));
    cursor: not-allowed;
  }

  :host(:state(disabled)) [part='track'],
  :host(:state(disabled)) [part='base']:hover [part='track'] {
    border-color: var(--minnow-switch-fg-disabled, var(--minnow-color-disabled-fg));
    background-color: var(--minnow-switch-bg-disabled, var(--minnow-color-disabled-bg));
  }

  :host(:state(disabled)) [part='thumb'] {
    background-color: var(--minnow-switch-fg-disabled, var(--minnow-color-disabled-fg));
  }

  /*
   * Forced colors: browsers give an ARIA role no system colors, so set them all. The track has
   * a ButtonText edge; the thumb is ButtonText on Canvas when off and HighlightText on
   * Highlight when on; disabled uses GrayText. The thumb's position still shows the state.
   * System colors are set only as token values (CLAUDE.md section 4).
   */
  @media (forced-colors: active) {
    :host {
      --minnow-switch-border-color: ButtonText;
      --minnow-switch-border-color-hover: ButtonText;
      --minnow-switch-track-bg: Canvas;
      --minnow-switch-track-bg-checked: Highlight;
      --minnow-switch-track-bg-checked-hover: Highlight;
      --minnow-switch-thumb-bg: ButtonText;
      --minnow-switch-thumb-bg-checked: HighlightText;
      --minnow-switch-bg-disabled: Canvas;
      --minnow-switch-fg-disabled: GrayText;
    }
  }
`,_n=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function Os(e){e.role="switch"}var Nt=class extends dr(m){static{this.styles=As}constructor(){super(),this.hideLabel=!1,this.userValidity=!1,this.spaceDown=!1,this.inToolbar=!1,this.handleClick=e=>{e.defaultPrevented||this.isDisabled||(this.checked=!this.checked,this.userValidity=!0,this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleKeydown=e=>{this.isOwnKey(e)&&(e.key===" "?(e.preventDefault(),this.spaceDown=!0):e.key==="Enter"&&(e.preventDefault(),e.repeat||this.click()))},this.handleKeyup=e=>{e.key!==" "||!this.spaceDown||(this.spaceDown=!1,this.isOwnKey(e)&&(e.preventDefault(),this.click()))},this.handleBlur=()=>{this.spaceDown=!1},this.handleInvalid=()=>{this.userValidity||(this.userValidity=!0,this.requestUpdate())},Os(this.internals),this.addEventListener("invalid",this.handleInvalid),this.addEventListener("click",this.handleClick),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("keyup",this.handleKeyup),this.addEventListener("blur",this.handleBlur)}get validationInput(){return this.renderRoot?.querySelector("input")??null}updated(e){super.updated(e);let t=this.internals;t.ariaChecked=String(this.checked),t.ariaDisabled=this.isDisabled?"true":null,t.ariaRequired=this.required?"true":null,t.ariaInvalid=String(this.userValidity&&!t.validity.valid),this.isDisabled?(this.removeAttribute("tabindex"),this.matches(":focus")&&this.blur()):this.inToolbar||this.setAttribute("tabindex","0")}[J](){return this.inToolbar=!0,{setStop:e=>{this.isDisabled?this.removeAttribute("tabindex"):this.setAttribute("tabindex",e?"0":"-1")},leave:()=>{this.inToolbar=!1,this.requestUpdate()}}}formResetCallback(){this.userValidity=!1,super.formResetCallback()}validationTarget(){let e=this.validationInput;return e?(e.checked=this.checked,e.required=this.required,e.disabled=this.isDisabled,e):null}validationAnchor(){return this}isOwnKey(e){return e.composedPath()[0]===this&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!this.isDisabled}render(){return u`
      <span part="base">
        <span part="track" aria-hidden="true"><span part="thumb"></span></span>
        <span part="label"><slot>${this.label??""}</slot></span>
        <input type="checkbox" hidden tabindex="-1" aria-hidden="true" />
      </span>
    `}};_n([l()],Nt.prototype,"label",void 0);_n([l({type:Boolean,reflect:!0,attribute:"hide-label"})],Nt.prototype,"hideLabel",void 0);Nt=_n([f("minnow-switch")],Nt);var hr=Symbol.for(""),Rs=e=>{if(e?.r===hr)return e?._$litStatic$},zn=e=>({_$litStatic$:e,r:hr}),oo=new Map,Cn=e=>(t,...i)=>{let n=i.length,o,r,s=[],a=[],d,c=0,g=!1;for(;c<n;){for(d=t[c];c<n&&(r=i[c],(o=Rs(r))!==void 0);)d+=o+t[++c],g=!0;c!==n&&a.push(r),s.push(d),c++}if(c===n&&s.push(t[n]),g){let p=s.join("$$lit$$");(t=oo.get(p))===void 0&&(s.raw=s,oo.set(p,t=s)),i=a}return e(t,...i)},ro=Cn(u),eh=Cn(k),th=Cn(cs),Ls=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function Ji(e,t,i,n){let o={open:i};return e.dispatchEvent(new CustomEvent(t,{detail:o,bubbles:!0,composed:!0,cancelable:n}))}function Te(e){class t extends e{constructor(){super(...arguments),this.open=!1}show(){this.open=!0}hide(){this.open=!1}toggle(n){return this.open=n??!this.open,this.open}requestOpen(n,o=!0,r){return n===this.open||!Ji(this,n?"minnow-before-open":"minnow-before-close",n,o)?!1:(this.open=n,this.performUpdate(),r?.(),Ji(this,n?"minnow-open":"minnow-close",n,!1),!0)}}return Ls([l({type:Boolean,reflect:!0})],t.prototype,"open",void 0),t}var Ds=v`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  /* The heading only carries semantics: the button inside it keeps its own look. */
  [part='heading'] {
    margin: var(--minnow-space-0);
    font: inherit;
    letter-spacing: inherit;
  }

  [part='button'] {
    display: flex;
    align-items: center;
    gap: var(--minnow-disclosure-gap, var(--minnow-space-2));
    box-sizing: border-box;
    /* A button sizes to its content even as a flex container; an accordion sets 100%. */
    inline-size: var(--minnow-disclosure-button-inline-size, auto);
    min-block-size: var(--minnow-disclosure-min-size, var(--minnow-target-size-min));
    min-inline-size: var(--minnow-disclosure-min-size, var(--minnow-target-size-min));
    margin: var(--minnow-space-0);
    padding-block: var(--minnow-disclosure-padding-block, var(--minnow-space-2));
    padding-inline: var(--minnow-disclosure-padding-inline, var(--minnow-space-2));
    border-style: none;
    border-radius: var(--minnow-disclosure-radius, var(--minnow-radius-button));
    background-color: var(--minnow-disclosure-bg, transparent);
    color: var(--minnow-disclosure-fg, var(--minnow-color-text));
    font: inherit;
    font-weight: var(--minnow-disclosure-font-weight, var(--minnow-font-weight-strong));
    letter-spacing: inherit;
    text-align: start;
    cursor: pointer;
    transition-property: background-color;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  [part='icon'] {
    display: inline-flex;
    flex: none;
    inline-size: var(--minnow-disclosure-icon-size, var(--minnow-control-size));
    block-size: var(--minnow-disclosure-icon-size, var(--minnow-control-size));
  }

  [part='icon'] svg {
    display: block;
    inline-size: inherit;
    block-size: inherit;
    forced-color-adjust: auto;
  }

  /* icon-placement="end" (accordion.spec.md, amendment P5): the icon moves after the summary in
     the button's flex row, and the summary takes the free space, so the icon sits at the
     button's end. The DOM order is unchanged; the icon is aria-hidden. Logical, so it mirrors. */
  :host([icon-placement='end']) [part='icon'] {
    order: 1;
  }
  :host([icon-placement='end']) [part='summary'] {
    flex: 1 1 auto;
  }
  .closed-rtl,
  .open {
    display: none;
  }

  :host(:dir(rtl)) .closed-ltr {
    display: none;
  }

  :host(:dir(rtl)) .closed-rtl {
    display: inline;
  }

  :host([open]) .closed-ltr,
  :host([open]) .closed-rtl {
    display: none;
  }

  :host([open]) .open {
    display: inline;
  }

  /* Hover only on devices that hover, so touch does not leave a sticky hover color. */
  @media (hover: hover) {
    [part='button']:hover {
      background-color: var(--minnow-disclosure-bg-hover, var(--minnow-color-surface-hover));
    }
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='button']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-disclosure-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-disclosure-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-disclosure-focus-ring-offset, var(--minnow-focus-ring-offset));
  }

  [part='button']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /* Opening and closing (M1–M7). */
  [part='content'] {
    --_motion: var(--minnow-disclosure-motion-duration, var(--minnow-motion-duration-medium));
    opacity: 1;
    transition-property: opacity, padding, block-size, content-visibility;
    transition-duration: var(--_motion);
    transition-timing-function: var(--minnow-disclosure-motion-easing, var(--minnow-motion-easing));
    transition-behavior: allow-discrete;
  }

  :host([open]) [part='content'] {
    padding: var(--minnow-disclosure-content-padding, var(--minnow-space-2));
  }

  :host(:not([open])) [part='content'] {
    opacity: 0;
  }

  /* Height to and from auto: Chromium only (M4); other engines fade. */
  @supports (interpolate-size: allow-keywords) {
    [part='content'] {
      interpolate-size: allow-keywords;
      block-size: auto;
      overflow: clip;
      overflow-clip-margin: calc(var(--minnow-focus-ring-width) + var(--minnow-focus-ring-offset));
    }

    :host(:not([open])) [part='content'] {
      block-size: 0;
    }
  }

  /* A region's <section> is a new element on opening: give it a start (M6). */
  @starting-style {
    :host([open]) section[part='content'][data-enter] {
      opacity: 0;
      padding-block: 0;
    }
  }

  @supports (interpolate-size: allow-keywords) {
    @starting-style {
      :host([open]) section[part='content'][data-enter] {
        block-size: 0;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    [part='content'] {
      --_motion: 0s;
    }
  }

  @media (forced-colors: active) {
    [part='content'] {
      transition: none;
    }
  }
`,Wt=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},Is=zn("div"),Ps=zn("section"),Ms=new Map([1,2,3,4,5,6].map(e=>[e,zn(`h${e}`)])),Me=class extends Te(m){constructor(){super(...arguments),this.region=!1,this.focusWasInContent=!1,this.handleClick=()=>{this.requestOpen(!this.open)},this.handleBeforeMatch=e=>{!this.requestOpen(!0)&&!this.open&&e.currentTarget.setAttribute("hidden","until-found")}}static{this.styles=Ds}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}get defaultIconPlacement(){return"start"}willUpdate(e){super.willUpdate(e);let t=this.iconPlacement;e.has("iconPlacement")&&t!==void 0&&!Xe.includes(t)&&wi(this.localName,String(t),Xe,this.defaultIconPlacement,"icon-placement"),this.focusWasInContent=e.has("open")&&e.get("open")===!0&&!this.open&&this.focusIsInContent()}updated(e){super.updated(e),this.focusWasInContent&&(this.focusWasInContent=!1,this.renderRoot.querySelector('[part="button"]')?.focus())}focusIsInContent(){let e=document.activeElement;if(!e||e===this||!this.contains(e))return!1;for(let t=e;t&&t!==this;t=t.parentElement)if(t.parentElement===this)return t.getAttribute("slot")!=="summary";return!1}render(){let e=u`
      <button
        part="button"
        id="button"
        type="button"
        aria-expanded=${String(this.open)}
        aria-controls="content"
        aria-label=${this.label||h}
        @click=${this.handleClick}
      >
        <span part="icon" aria-hidden="true">
          <svg viewBox="0 0 16 16" focusable="false" fill="currentColor">
            <path class="closed-ltr" d="M6 3.5 10.5 8 6 12.5z"></path>
            <path class="closed-rtl" d="M10 3.5 5.5 8 10 12.5z"></path>
            <path class="open" d="M3.5 6 8 10.5 12.5 6z"></path>
          </svg>
        </span>
        <span part="summary"><slot name="summary"></slot></span>
      </button>
    `,t=this.headingLevel===void 0?void 0:Ms.get(this.headingLevel),i=t?ro`<${t} part="heading">${e}</${t}>`:e,n=this.region&&this.open,o=n?Ps:Is;return u`
      <div part="base">
        ${i}
        ${ro`<${o}
          part="content"
          id="content"
          aria-labelledby=${n?"button":h}
          hidden=${this.open?h:"until-found"}
          data-enter=${n&&this.hasUpdated?"":h}
          @beforematch=${this.handleBeforeMatch}
        >
          <slot></slot>
        </${o}>`}
      </div>
    `}};Wt([l()],Me.prototype,"label",void 0);Wt([l({type:Number,attribute:"heading-level"})],Me.prototype,"headingLevel",void 0);Wt([l({type:Boolean,reflect:!0})],Me.prototype,"region",void 0);Wt([l({attribute:"icon-placement",reflect:!0})],Me.prototype,"iconPlacement",void 0);Me=Wt([f("minnow-disclosure")],Me);function ki(e,t){e.matches(":popover-open")||e.showPopover({source:t})}function _i(e){e.matches(":popover-open")&&e.hidePopover()}var zi=v`
  [popover] {
    position-anchor: auto;
    position-try-fallbacks: flip-block, flip-inline;
    position-visibility: anchors-visible;
    inset: auto;
    margin: 0;
  }

  [popover][data-placement='block-start'] {
    position-area: self-block-start;
    justify-self: anchor-center;
  }

  [popover][data-placement='block-end'] {
    position-area: self-block-end;
    justify-self: anchor-center;
  }

  [popover][data-placement='inline-start'] {
    position-area: self-inline-start;
    align-self: anchor-center;
  }

  [popover][data-placement='inline-end'] {
    position-area: self-inline-end;
    align-self: anchor-center;
  }

  /*
   * Opt-in for list popups (Select; Menu Button and Combobox next), select.spec.md decision P.
   * data-align="start": aligned with the anchor's inline-start edge, growing toward inline-end
   * (like a native select), instead of centred. Only the block-end side is built (Select).
   */
  [popover][data-placement='block-end'][data-align='start'] {
    position-area: self-block-end span-self-inline-end;
    justify-self: self-start;
  }

  /* data-match-anchor-width: at least as wide as the anchor. */
  [popover][data-match-anchor-width] {
    min-inline-size: anchor-size(self-inline);
  }

  /*
   * data-scroll: scrolls within a maximum height that never exceeds the space available on its
   * side (in a position-area, 100% is that space). The component sets the maximum through the
   * private --_minnow-popup-max-block-size; the default is the semantic popup token. The side
   * with more room is tried first, so a long list opens where it has space instead of shrinking.
   * Known defect: WebKit reports support for position-try-order but ignores it, so there a
   * list near the bottom of the viewport stays below, squeezed into the space left (measured in
   * Select's Stage 6; accepted 2026-11-12).
   */
  [popover][data-scroll] {
    max-block-size: min(
      var(--_minnow-popup-max-block-size, var(--minnow-popup-max-block-size)),
      100%
    );
    overflow-y: auto;
    position-try-order: most-block-size;
  }
`,Fs=v`
  :host {
    display: inline;
  }

  :host(:not([open])),
  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    box-sizing: border-box;
    max-inline-size: var(--minnow-tooltip-max-inline-size, var(--minnow-popup-max-inline-size));
    overflow: visible;
    padding-block: var(--minnow-tooltip-padding-block, var(--minnow-space-1));
    padding-inline: var(--minnow-tooltip-padding-inline, var(--minnow-space-2));
    border-style: solid;
    border-width: var(--minnow-tooltip-border-width, var(--minnow-border-width));
    border-color: var(--minnow-tooltip-border-color, var(--minnow-color-surface-inverse));
    border-radius: var(--minnow-tooltip-radius, var(--minnow-radius-box));
    background-color: var(--minnow-tooltip-bg, var(--minnow-color-surface-inverse));
    color: var(--minnow-tooltip-fg, var(--minnow-color-text-inverse));
    box-shadow: var(--minnow-tooltip-shadow, var(--minnow-shadow-raised));
    font: inherit;
    letter-spacing: inherit;
    overflow-wrap: break-word;
  }

  [part='base'][data-placement='block-start'] {
    margin-block-end: var(--minnow-tooltip-offset, var(--minnow-space-1));
  }

  [part='base'][data-placement='block-end'] {
    margin-block-start: var(--minnow-tooltip-offset, var(--minnow-space-1));
  }

  [part='base'][data-placement='inline-start'] {
    margin-inline-end: var(--minnow-tooltip-offset, var(--minnow-space-1));
  }

  [part='base'][data-placement='inline-end'] {
    margin-inline-start: var(--minnow-tooltip-offset, var(--minnow-space-1));
  }

  @media (forced-colors: active) {
    :host {
      --minnow-tooltip-bg: Canvas;
      --minnow-tooltip-fg: CanvasText;
      --minnow-tooltip-border-color: CanvasText;
      --minnow-tooltip-shadow: none;
    }
  }
`,rt=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function qs(e){e.role="tooltip"}var Oe={open:null};function Us(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}function so(e){return e.matches(":disabled")||e.disabled===!0}var ye=class extends Te(m){static{this.styles=[zi,Fs]}constructor(){super(),this.internals=this.attachInternals(),this.explicitTrigger=null,this.linkedTrigger=null,this.linkedTargets=[],this.pointerOnTrigger=!1,this.pointerOnTooltip=!1,this.keyboardFocused=!1,this.dismissed=!1,this.observer=null,this.htmlFor="",this.placement="block-start",this.hoverDelay=500,this.focusDelay=0,this.closeDelay=150,this.handleTriggerPointerEnter=e=>{e.pointerType!=="touch"&&(this.pointerOnTrigger=!0,this.scheduleOpen(this.hoverDelay))},this.handleTriggerPointerLeave=e=>{e.pointerType!=="touch"&&(this.pointerOnTrigger=!1,this.scheduleClose())},this.handleTooltipPointerEnter=()=>{this.pointerOnTooltip=!0,clearTimeout(this.closeTimer)},this.handleTooltipPointerLeave=()=>{this.pointerOnTooltip=!1,this.scheduleClose()},this.handleTriggerFocusIn=()=>{Us()?.matches(":focus-visible")&&(this.keyboardFocused=!0,this.scheduleOpen(this.focusDelay))},this.handleTriggerFocusOut=()=>{this.keyboardFocused&&(this.keyboardFocused=!1,!(this.pointerOnTrigger||this.pointerOnTooltip)&&(this.clearTimers(),this.dismissed=!1,this.open&&this.requestOpen(!1)))},this.handleDocumentKeydown=e=>{e.key!=="Escape"||!this.open||(e.preventDefault(),e.stopPropagation(),this.clearTimers(),this.dismissed=!0,this.requestOpen(!1,!1))},qs(this.internals)}get trigger(){return this.explicitTrigger?this.explicitTrigger:this.htmlFor?this.getRootNode().getElementById?.(this.htmlFor)??null:null}set trigger(e){let t=this.trigger;this.explicitTrigger=e,this.requestUpdate("trigger",t)}connectedCallback(){super.connectedCallback(),!this.trigger&&document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",()=>this.requestUpdate(),{once:!0})}disconnectedCallback(){super.disconnectedCallback(),this.clearTimers(),this.stopWatchingWhileOpen(),this.unlinkTrigger(),Oe.open===this&&(Oe.open=null)}show(){this.trigger&&super.show()}toggle(e){return this.trigger?super.toggle(e):!1}willUpdate(e){super.willUpdate(e),this.open&&!this.trigger&&(this.open=!1)}updated(e){if(super.updated(e),(this.trigger!==this.linkedTrigger||!this.linkedTargets.length)&&this.linkTrigger(),e.has("open")){let t=this.renderRoot.querySelector('[part="base"]');this.open&&this.trigger instanceof HTMLElement?(Oe.open&&Oe.open!==this&&Oe.open.closeForAnother(),Oe.open=this,ki(t,this.trigger),this.watchWhileOpen()):(_i(t),this.stopWatchingWhileOpen(),Oe.open===this&&(Oe.open=null))}}closeForAnother(){this.clearTimers(),this.requestOpen(!1)}clearTimers(){clearTimeout(this.openTimer),clearTimeout(this.closeTimer),this.openTimer=void 0,this.closeTimer=void 0}watchWhileOpen(){document.addEventListener("keydown",this.handleDocumentKeydown,{capture:!0}),this.observer||(this.observer=new MutationObserver(()=>{let e=this.linkedTrigger;this.open&&(!e?.isConnected||so(e))&&this.hide()}),this.observer.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["disabled"]}))}stopWatchingWhileOpen(){document.removeEventListener("keydown",this.handleDocumentKeydown,{capture:!0}),this.observer?.disconnect(),this.observer=null}scheduleOpen(e){if(clearTimeout(this.closeTimer),this.open||this.dismissed||this.openTimer!==void 0)return;let t=this.linkedTrigger;if(!t||so(t))return;let i=()=>{this.openTimer=void 0,(this.pointerOnTrigger||this.keyboardFocused)&&this.requestOpen(!0)};e<=0?i():this.openTimer=setTimeout(i,e)}scheduleClose(){this.pointerOnTrigger||this.pointerOnTooltip||this.keyboardFocused||(clearTimeout(this.openTimer),this.openTimer=void 0,this.dismissed=!1,this.open&&(clearTimeout(this.closeTimer),this.closeTimer=setTimeout(()=>{this.closeTimer=void 0,!this.pointerOnTrigger&&!this.pointerOnTooltip&&!this.keyboardFocused&&this.requestOpen(!1)},this.closeDelay)))}linkTrigger(){this.unlinkTrigger();let e=this.trigger;if(!e||!this.isConnected)return;this.linkedTrigger=e,e.addEventListener("pointerenter",this.handleTriggerPointerEnter),e.addEventListener("pointerleave",this.handleTriggerPointerLeave),e.addEventListener("focusin",this.handleTriggerFocusIn),e.addEventListener("focusout",this.handleTriggerFocusOut),this.linkedTargets=eo(e,this);let t=e.updateComplete;!this.linkedTargets.length&&t&&t.then(()=>{this.linkedTrigger===e&&!this.linkedTargets.length&&this.isConnected&&(this.linkedTargets=eo(e,this))})}unlinkTrigger(){let e=this.linkedTrigger;e&&(e.removeEventListener("pointerenter",this.handleTriggerPointerEnter),e.removeEventListener("pointerleave",this.handleTriggerPointerLeave),e.removeEventListener("focusin",this.handleTriggerFocusIn),e.removeEventListener("focusout",this.handleTriggerFocusOut)),this.pointerOnTrigger=!1,this.keyboardFocused=!1;for(let t of this.linkedTargets)ks(t,this);this.linkedTrigger=null,this.linkedTargets=[]}render(){return u`
      <div
        part="base"
        popover="manual"
        data-placement=${this.placement}
        @pointerenter=${this.handleTooltipPointerEnter}
        @pointerleave=${this.handleTooltipPointerLeave}
      >
        <slot></slot>
      </div>
    `}};rt([l({attribute:"for",reflect:!0})],ye.prototype,"htmlFor",void 0);rt([l({attribute:!1})],ye.prototype,"trigger",null);rt([l({reflect:!0})],ye.prototype,"placement",void 0);rt([l({type:Number,attribute:"hover-delay"})],ye.prototype,"hoverDelay",void 0);rt([l({type:Number,attribute:"focus-delay"})],ye.prototype,"focusDelay",void 0);rt([l({type:Number,attribute:"close-delay"})],ye.prototype,"closeDelay",void 0);ye=rt([f("minnow-tooltip")],ye);var te=class{constructor(e=500){this.timeout=e,this.search=""}static isTypeAheadKey(e){return e.key.length===1&&e.key!==" "&&!e.altKey&&!e.ctrlKey&&!e.metaKey}type(e,t,i,n=()=>!1){clearTimeout(this.timer),this.timer=setTimeout(()=>this.reset(),this.timeout),this.search+=e.toLowerCase();let o=i+1,r=t.map((d,c)=>(o+c)%t.length),s=d=>r.find(c=>!n(c)&&t[c].toLowerCase().startsWith(d))??-1,a=s(this.search);return a<0&&[...this.search].every(d=>d===this.search[0])&&(a=s(this.search[0])),a<0&&this.reset(),a}reset(){clearTimeout(this.timer),this.timer=void 0,this.search=""}};function ct(e,t,i){for(let n=0;n<e;n++){let o=i==="first"?n:e-1-n;if(!t(o))return o}return-1}function Mt(e,t,i,n){for(let o=i+n;o>=0&&o<e;o+=n)if(!t(o))return o;return i}function hi(e,t,i,n,o=10){let r=Math.min(Math.max(i+n*o,0),e-1);for(;r!==i&&t(r);)r-=n;return r}function Sn(e){e?.scrollIntoView({block:"nearest",inline:"nearest"})}var $n=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},ft="minnow-internal-option-change";function Pi(e,t){e.parentElement?.dispatchEvent(new CustomEvent(ft,{detail:{option:e,selectedSet:t}}))}function R(e){return(e.textContent??"").replace(/[\t\n\f\r ]+/g," ").trim()}var C={setSelectedness(e,t){e.selectedness=t},resetToDefault(e){e.selectedness=e.defaultSelected,e.dirtiness=!1}},M=class extends m{constructor(){super(...arguments),this.disabled=!1,this.defaultSelectedValue=!1,this.selectedness=!1,this.dirtiness=!1,this.observer=new MutationObserver(()=>Pi(this,!1))}get defaultSelected(){return this.defaultSelectedValue}set defaultSelected(e){let t=this.defaultSelectedValue;this.defaultSelectedValue=e,this.requestUpdate("defaultSelected",t),!this.dirtiness&&e!==t&&(this.selectedness=e,Pi(this,!0))}get selected(){return this.selectedness}set selected(e){this.selectedness=!!e,this.dirtiness=!0,Pi(this,!0)}get value(){return this.getAttribute("value")??R(this)}set value(e){this.setAttribute("value",String(e))}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["value","disabled"]})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}render(){return h}};$n([l({type:Boolean,reflect:!0})],M.prototype,"disabled",void 0);$n([l({type:Boolean,attribute:"selected",reflect:!0})],M.prototype,"defaultSelected",null);M=$n([f("minnow-option")],M);var Bs=v`
  :host {
    display: inline-block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: inline-flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--minnow-select-gap, var(--minnow-space-2));
    color: var(--minnow-select-fg, var(--minnow-color-text));
  }

  [part='label'] {
    font-weight: var(--minnow-font-weight-medium);
  }

  [part='label'][hidden] {
    display: none;
  }

  /* hide-label: the label stays the accessible name but isn't shown (CLAUDE.md section 6, Labels).
     1px is part of the visually-hidden technique, not a theme value (as Copy Button's status). */
  :host([hide-label]) [part='label'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  [part='trigger'] {
    display: flex;
    align-items: center;
    gap: var(--minnow-select-gap, var(--minnow-space-2));
    box-sizing: border-box;
    min-block-size: var(--minnow-select-min-size, var(--minnow-size-control-min));
    min-inline-size: var(--minnow-select-min-size, var(--minnow-target-size-min));
    padding-block: var(--minnow-select-padding-block, var(--minnow-space-1));
    padding-inline: var(--minnow-select-padding-inline, var(--minnow-space-3));
    border-style: solid;
    border-width: var(--minnow-select-border-width, var(--minnow-border-width));
    border-color: var(--minnow-select-border-color, var(--minnow-color-border));
    border-radius: var(--minnow-select-radius, var(--minnow-radius-control));
    background-color: var(--minnow-select-bg, var(--minnow-color-surface));
    color: var(--minnow-select-fg, var(--minnow-color-text));
    cursor: pointer;
    user-select: none;
    transition-property: border-color;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  [part='value'] {
    flex: 1;
    min-inline-size: var(--minnow-space-0);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  [part='icon'] {
    display: inline-flex;
    flex: none;
    inline-size: var(--minnow-select-icon-size, var(--minnow-control-size));
    block-size: var(--minnow-select-icon-size, var(--minnow-control-size));
  }

  [part='icon'] svg {
    display: block;
    inline-size: inherit;
    block-size: inherit;
  }

  /* Hover only on devices that hover, so touch does not leave a sticky hover color. */
  @media (hover: hover) {
    :host(:not(:state(disabled))) [part='trigger']:hover {
      border-color: var(--minnow-select-border-color-hover, var(--minnow-color-action-bg));
    }

    [part~='option']:not([part~='option-disabled']):hover {
      outline-style: solid;
      outline-width: var(--minnow-select-border-width, var(--minnow-border-width));
      outline-color: var(--minnow-select-border-color-hover, var(--minnow-color-action-bg));
      outline-offset: calc(-1 * var(--minnow-select-border-width, var(--minnow-border-width)));
    }
  }

  :host([open]) [part='trigger'] {
    border-color: var(--minnow-select-border-color-hover, var(--minnow-color-action-bg));
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='trigger']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-select-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-select-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-select-focus-ring-offset, var(--minnow-focus-ring-offset));
  }

  [part='trigger']:focus:not(:focus-visible) {
    outline-style: none;
  }

  :host(:state(disabled)) [part='trigger'] {
    border-color: var(--minnow-select-fg-disabled, var(--minnow-color-disabled-fg));
    background-color: var(--minnow-select-bg-disabled, var(--minnow-color-disabled-bg));
    color: var(--minnow-select-fg-disabled, var(--minnow-color-disabled-fg));
    cursor: default;
  }

  :host(:state(disabled)) [part='label'] {
    color: var(--minnow-select-fg-disabled, var(--minnow-color-disabled-fg));
  }

  [part='listbox'] {
    --_minnow-popup-max-block-size: var(
      --minnow-select-listbox-max-block-size,
      var(--minnow-popup-max-block-size)
    );
    box-sizing: border-box;
    margin-block-start: var(--minnow-select-listbox-offset, var(--minnow-space-1));
    padding: var(--minnow-select-listbox-padding, var(--minnow-space-1));
    border-style: solid;
    border-width: var(--minnow-select-border-width, var(--minnow-border-width));
    border-color: var(--minnow-select-listbox-border-color, var(--minnow-color-border-subtle));
    border-radius: var(--minnow-select-listbox-radius, var(--minnow-radius-popup));
    background-color: var(--minnow-select-listbox-bg, var(--minnow-color-surface));
    color: var(--minnow-select-fg, var(--minnow-color-text));
    box-shadow: var(--minnow-select-listbox-shadow, var(--minnow-shadow-raised));
    font: inherit;
    letter-spacing: inherit;
  }

  [part~='option'] {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--minnow-select-gap, var(--minnow-space-2));
    box-sizing: border-box;
    min-block-size: var(--minnow-select-min-size, var(--minnow-target-size-min));
    padding-block: var(--minnow-select-padding-block, var(--minnow-space-2));
    padding-inline: var(--minnow-select-padding-inline, var(--minnow-space-3));
    border-radius: var(--minnow-select-option-radius, var(--minnow-radius-control));
    cursor: pointer;
  }

  [part~='option-selected']::after {
    content: '✓' / '';
    flex: none;
    color: currentColor;
  }

  [part~='option-active'] {
    background-color: var(--minnow-select-option-bg-active, var(--minnow-color-selected-bg));
    color: var(--minnow-select-option-fg-active, var(--minnow-color-selected-fg));
  }

  /* The indicator bar: inset from the option's block edges, rounded, at inline-start. */
  [part~='option-active']::before {
    content: '';
    position: absolute;
    inset-block: var(--minnow-space-2);
    inset-inline-start: var(--minnow-space-0);
    inline-size: var(--minnow-select-option-indicator-width, var(--minnow-indicator-width));
    border-radius: var(--minnow-radius-full);
    background-color: var(--minnow-select-option-indicator-color, var(--minnow-color-action-bg));
  }

  [part~='option-disabled'] {
    color: var(--minnow-select-fg-disabled, var(--minnow-color-disabled-fg));
    cursor: default;
  }

  /* System colors are set only as token values (CLAUDE.md section 4). */
  @media (forced-colors: active) {
    :host {
      --minnow-select-border-color: ButtonText;
      --minnow-select-border-color-hover: ButtonText;
      --minnow-select-option-bg-active: Highlight;
      --minnow-select-option-fg-active: HighlightText;
      --minnow-select-option-indicator-color: HighlightText;
      --minnow-select-listbox-border-color: CanvasText;
      --minnow-select-fg-disabled: GrayText;
      --minnow-select-listbox-shadow: none;
    }
  }
`,Xt=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function js(e){e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),e.dispatchEvent(new Event("change",{bubbles:!0}))}function Ns(e){return Array.from(e.children).filter(t=>t instanceof M)}var Je=class extends Te(se(m)){static{this.styles=[zi,Bs]}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}constructor(){super(),this.required=!1,this.hideLabel=!1,this.activeIndex=-1,this.userValidity=!1,this.hasLabel=!1,this.typeAhead=new te,this.scrolledIndex=-1,this.handleOptionChange=e=>{let{option:t,selectedSet:i}=e.detail;if(i)if(t.selected)for(let n of this.options)n!==t&&C.setSelectedness(n,!1);else this.resetSelectedness();this.requestUpdate()},this.handleSlotChange=()=>{this.resetSelectedness(),this.requestUpdate()},this.handleInvalid=()=>{this.userValidity||(this.userValidity=!0,this.requestUpdate())},this.toolbarOrientation=void 0,this.handleKeydown=e=>{if(this.isDisabled||e.ctrlKey||e.metaKey)return;let{key:t,altKey:i}=e,n=this.toolbarOrientation==="vertical";if(!this.open&&n&&(t==="ArrowUp"||t==="ArrowDown"))return;if(!this.open){if(t==="ArrowDown"||t==="Enter"||t===" ")e.preventDefault(),this.openAt(this.initialActiveIndex());else if(t==="ArrowUp"||t==="Home")e.preventDefault(),this.openAt(this.edgeEnabledIndex("first"));else if(t==="End")e.preventDefault(),this.openAt(this.edgeEnabledIndex("last"));else if(te.isTypeAheadKey(e)){let r=this.initialActiveIndex(),s=this.typeAheadMatch(e,r);this.openAt(s>=0?s:r)}return}let o=this.activeIndex;switch(t){case"ArrowDown":e.preventDefault(),this.setActive(this.nextEnabled(o,1));return;case"ArrowUp":e.preventDefault(),i?this.commit(o,!1):this.setActive(this.nextEnabled(o,-1));return;case"Home":e.preventDefault(),this.setActive(this.edgeEnabledIndex("first"));return;case"End":e.preventDefault(),this.setActive(this.edgeEnabledIndex("last"));return;case"PageUp":e.preventDefault(),this.setActive(this.pageFrom(o,-1));return;case"PageDown":e.preventDefault(),this.setActive(this.pageFrom(o,1));return;case"Enter":case" ":e.preventDefault(),this.commit(o,!1);return;case"Escape":e.preventDefault(),e.stopPropagation(),this.requestOpen(!1);return;case"Tab":this.commit(o,!0);return}te.isTypeAheadKey(e)&&this.setActive(this.typeAheadMatch(e,o))},this.handleBlur=()=>{this.open&&this.commit(this.activeIndex,!0)},this.handleTriggerClick=()=>{this.isDisabled||(this.open?this.requestOpen(!1):this.openAt(this.initialActiveIndex()))},this.handleListboxMousedown=e=>{e.preventDefault()},this.handleLabelSlotChange=e=>{this.hasLabel=e.target.assignedNodes().length>0},this.handleLabelClick=()=>{this.trigger?.focus()},this.addEventListener(ft,this.handleOptionChange),this.addEventListener("invalid",this.handleInvalid)}get value(){return this.options[this.selectedIndex]?.value??""}set value(e){let t=this.options;for(let n of t)C.setSelectedness(n,!1);let i=t.find(n=>n.value===String(e));i&&(i.selected=!0),this.requestUpdate()}get options(){return Ns(this)}get selectedIndex(){return this.options.findIndex(e=>e.selected)}get trigger(){return this.renderRoot?.querySelector('[part="trigger"]')??null}get listbox(){return this.renderRoot?.querySelector('[part="listbox"]')??null}get validationSelect(){return this.renderRoot?.querySelector("select")??null}[E](){return this.trigger}resetSelectedness(){let e=this.options,t=e.filter(i=>i.selected);if(t.length>1)for(let i of t.slice(0,-1))C.setSelectedness(i,!1);else if(t.length===0){let i=e.find(n=>!n.disabled);i&&C.setSelectedness(i,!0)}}edgeEnabledIndex(e){let t=this.options;return ct(t.length,i=>t[i].disabled,e)}initialActiveIndex(){let e=this.selectedIndex;return e>=0?e:this.edgeEnabledIndex("first")}connectedCallback(){super.connectedCallback(),this.resetSelectedness()}disconnectedCallback(){super.disconnectedCallback(),this.typeAhead.reset()}formResetCallback(){this.userValidity=!1;for(let e of this.options)C.resetToDefault(e);this.resetSelectedness(),this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&this.options.some(t=>t.value===e)&&(this.value=e)}formValue(){if(this.selectedIndex<0)return{value:null};let e=this.value;return{value:e,state:e}}validationTarget(){let e=this.validationSelect;return e?(e.required=this.required,e.disabled=this.isDisabled,e.selectedIndex=this.selectedIndex,e):null}validationAnchor(){return this.trigger??this}show(){this.isDisabled||super.show()}toggle(e){return this.isDisabled?!1:super.toggle(e)}willUpdate(e){super.willUpdate(e),this.open&&this.isDisabled&&(this.open=!1),this.open?this.activeIndex<0&&(this.activeIndex=this.initialActiveIndex()):this.activeIndex=-1}updated(e){super.updated(e),this.syncPopover(),this.scrollActiveIntoView();let t=this.trigger,i=this.userValidity&&!this.internals.validity.valid;this.internals.ariaInvalid=String(i),i?t?.setAttribute("aria-invalid","true"):t?.removeAttribute("aria-invalid"),this.isDisabled&&t&&this.shadowRoot?.activeElement===t&&t.blur()}setActive(e){e<0||e===this.activeIndex||(this.activeIndex=e,this.requestUpdate())}nextEnabled(e,t){let i=this.options;return Mt(i.length,n=>i[n].disabled,e,t)}pageFrom(e,t){let i=this.options;return hi(i.length,n=>i[n].disabled,e,t)}openAt(e){if(this.isDisabled)return!1;this.activeIndex=e;let t=this.requestOpen(!0);return t||(this.activeIndex=-1,this.typeAhead.reset()),t}commit(e,t){this.requestOpen(!1,!t,()=>{this.userValidity=!0;let i=this.options[e],n=i!==void 0&&!i.disabled&&!i.selected;n&&(i.selected=!0),this.requestUpdate(),this.performUpdate(),n&&js(this)})}typeAheadMatch(e,t){let i=this.options;return this.typeAhead.type(e.key,i.map(n=>R(n)),t,n=>i[n].disabled)}[J](e){return this.toolbarOrientation=e.orientation,{keeps:({step:t})=>this.open||t===0,leave:()=>{this.toolbarOrientation=void 0}}}handleOptionClick(e){this.options[e]?.disabled||this.commit(e,!1)}render(){let e=this.options,t=this.selectedIndex,i=this.open?this.activeIndex:-1,n=this.isDisabled,o=this.hasLabel||!!this.label;return u`
      <div part="base">
        <label part="label" id="label" ?hidden=${!o} @click=${this.handleLabelClick}
          ><slot name="label" @slotchange=${this.handleLabelSlotChange}
            >${this.label??""}</slot
          ></label
        >
        <div
          part="trigger"
          id="trigger"
          role="combobox"
          tabindex=${n?h:"0"}
          aria-labelledby=${o?"label":h}
          aria-controls="listbox"
          aria-expanded=${this.open?"true":"false"}
          aria-haspopup="listbox"
          aria-activedescendant=${i>=0?`option-${i}`:h}
          aria-disabled=${n?"true":h}
          aria-required=${this.required?"true":h}
          @keydown=${this.handleKeydown}
          @click=${this.handleTriggerClick}
          @blur=${this.handleBlur}
        >
          <span part="value">${t>=0?R(e[t]):""}</span>
          <span part="icon" aria-hidden="true">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M4 6l4 4 4-4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </span>
        </div>
        <div
          part="listbox"
          id="listbox"
          role="listbox"
          popover="manual"
          data-placement="block-end"
          data-align="start"
          data-match-anchor-width
          data-scroll
          @mousedown=${this.handleListboxMousedown}
          aria-labelledby=${o?"label":h}
        >
          ${e.map((r,s)=>{let a=["option",s===i?"option-active":"",s===t?"option-selected":"",r.disabled?"option-disabled":""].filter(Boolean).join(" ");return u`<div
              part=${a}
              id="option-${s}"
              role="option"
              aria-selected=${s===i?"true":"false"}
              aria-disabled=${r.disabled?"true":h}
              @click=${()=>this.handleOptionClick(s)}
            >
              ${R(r)}
            </div>`})}
        </div>
        <slot hidden @slotchange=${this.handleSlotChange}></slot>
        <select hidden tabindex="-1" aria-hidden="true">
          ${e.map(r=>u`<option .value=${r.value}></option>`)}
        </select>
      </div>
    `}scrollActiveIntoView(){if(!this.open||this.activeIndex<0){this.scrolledIndex=-1;return}this.activeIndex!==this.scrolledIndex&&(this.scrolledIndex=this.activeIndex,Sn(this.renderRoot.querySelector(`#option-${this.activeIndex}`)))}syncPopover(){let e=this.listbox,t=this.trigger;!e||!t||(this.open&&this.isConnected?ki(e,t):_i(e))}};Xt([l({type:Boolean,reflect:!0})],Je.prototype,"required",void 0);Xt([l()],Je.prototype,"label",void 0);Xt([l({type:Boolean,reflect:!0,attribute:"hide-label"})],Je.prototype,"hideLabel",void 0);Xt([_()],Je.prototype,"hasLabel",void 0);Je=Xt([f("minnow-select")],Je);var Vs=v`
  :host {
    display: block;
    position: relative;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: flex;
    flex-direction: column;
    gap: var(--minnow-card-gap, var(--minnow-space-3));
    box-sizing: border-box;
    block-size: 100%;
    padding: var(--minnow-card-padding, var(--minnow-space-6));
    border-style: solid;
    border-width: var(--minnow-card-border-width, var(--minnow-border-width));
    border-color: var(--minnow-card-border-color, var(--minnow-color-border-subtle));
    border-radius: var(--minnow-card-radius, var(--minnow-radius-panel));
    background-color: var(--minnow-card-bg, var(--minnow-color-surface));
    color: var(--minnow-card-fg, var(--minnow-color-text));
    box-shadow: var(--minnow-card-shadow, none);
  }

  [part='heading'],
  [part='media'],
  [part='body'],
  [part='actions'] {
    min-inline-size: var(--minnow-space-0);
  }

  /* Empty sections take no space (and no gap). Beats each part's own display. */
  [part][hidden] {
    display: none;
  }

  /* The author's heading keeps its own level and size; only the browser's margins go. */
  [part='heading'] ::slotted(*) {
    margin: var(--minnow-space-0);
  }

  /* Media first visually, edge to edge: it cancels the card's padding on three sides. */
  [part='media'] {
    order: -1;
    margin-block-start: calc(-1 * var(--minnow-card-padding, var(--minnow-space-6)));
    margin-inline: calc(-1 * var(--minnow-card-padding, var(--minnow-space-6)));
    /* Inside the card's border, so the inner corner is the radius minus the border. */
    border-start-start-radius: calc(
      var(--minnow-card-radius, var(--minnow-radius-panel)) - var(
          --minnow-card-border-width,
          var(--minnow-border-width)
        )
    );
    border-start-end-radius: calc(
      var(--minnow-card-radius, var(--minnow-radius-panel)) - var(
          --minnow-card-border-width,
          var(--minnow-border-width)
        )
    );
    overflow: hidden;
  }

  [part='media'] ::slotted(*) {
    display: block;
    inline-size: 100%;
    max-inline-size: 100%;
    block-size: auto;
  }

  [part='body'] ::slotted(:first-child) {
    margin-block-start: var(--minnow-space-0);
  }

  [part='body'] ::slotted(:last-child) {
    margin-block-end: var(--minnow-space-0);
  }

  [part='actions'] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--minnow-card-gap, var(--minnow-space-3));
    margin-block-start: auto;
  }

  /*
   * Focus ring (feed.spec.md, decision H): a card is focusable in a <minnow-feed> (or when an
   * author adds tabindex), and a focused article must show where the reader is (CLAUDE.md 3.5).
   * Drawn on the base so it follows the card's corners. Only on :focus-visible, so a click that
   * focuses a card shows no ring.
   */
  :host(:focus-visible) {
    outline: none;
  }

  :host(:focus-visible) [part='base'] {
    outline-style: solid;
    outline-width: var(--minnow-card-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-card-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-card-focus-ring-offset, var(--minnow-focus-ring-offset));
  }

  @media (forced-colors: active) {
    :host {
      --minnow-card-border-color: CanvasText;
      --minnow-card-focus-ring-color: Highlight;
    }

    /*
     * CSS Color Adjustment computes box-shadow to none here, and Chromium and Firefox do so, but
     * WebKit keeps an author's --minnow-card-shadow (measured, Stage 6). Removed directly, so no
     * token value can bring it back; the border carries the edge.
     */
    [part='base'] {
      box-shadow: none;
    }
  }
`,Tn=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},Hs=':is(h1, h2, h3, h4, h5, h6, [role="heading"])';function Ks(e,t){e.role=t}var Qi=Symbol("minnow.feedArticle"),Mi={heading:!1},Qe=class extends m{constructor(){super(...arguments),this.internals=this.attachInternals(),this.contentObserver=new MutationObserver(()=>this.handleContentChange()),this.article=!1,this.feedState=null,this.feedSetTabindex=!1,this.filled={heading:!1,media:!1,body:!1,actions:!1},this.handleSlotChange=e=>{let t=e.target,i=t.assignedNodes({flatten:!0}).some(o=>o.nodeType===Node.ELEMENT_NODE||o.textContent?.trim()),n=t.name||"body";this.filled[n]!==i&&(this.filled={...this.filled,[n]:i})}}static{this.styles=Vs}[Qi](e){this.feedState=e,e&&!this.hasAttribute("tabindex")?(this.tabIndex=0,this.feedSetTabindex=!0):!e&&this.feedSetTabindex&&(this.removeAttribute("tabindex"),this.feedSetTabindex=!1),this.syncArticle()}connectedCallback(){super.connectedCallback(),this.contentObserver.observe(this,{childList:!0,subtree:!0}),this.handleContentChange()}disconnectedCallback(){super.disconnectedCallback(),this.contentObserver.disconnect()}updated(e){e.has("article")&&this.syncArticle()}render(){return u`
      <div part="base">
        <div part="heading" ?hidden=${!this.filled.heading}>
          <slot name="heading" @slotchange=${this.handleSlotChange}></slot>
        </div>
        <div part="media" ?hidden=${!this.filled.media}>
          <slot name="media" @slotchange=${this.handleSlotChange}></slot>
        </div>
        <div part="body" ?hidden=${!this.filled.body}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </div>
        <div part="actions" ?hidden=${!this.filled.actions}>
          <slot name="actions" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </div>
    `}get heading(){return this.querySelector(Hs)}handleContentChange(){this.syncArticle(),this.scheduleHeadingCheck()}syncArticle(){let e=this.article||this.feedState!==null,t=e?this.heading:null;Ks(this.internals,e?"article":null),this.internals.ariaLabelledByElements=t?[t]:null;let i=this.feedState;this.internals.ariaPosInSet=i?String(i.posinset):null,this.internals.ariaSetSize=i?String(i.setsize):null;let n=i?[...this.children].filter(o=>!o.hasAttribute("slot")||o.getAttribute("slot")===""):[];this.internals.ariaDescribedByElements=n.length?n:null}scheduleHeadingCheck(){Mi.heading||(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>this.warnIfNoHeading(),{once:!0}):setTimeout(()=>this.warnIfNoHeading()))}warnIfNoHeading(){Mi.heading||!this.isConnected||this.heading||!this.textContent?.trim()&&!this.children.length||(Mi.heading=!0,console.warn(`minnow-card: this card has no heading. Put an h1\u2013h6 in the "heading" slot, at the level that fits where the cards sit on the page, so each card is in the page's heading outline.`,this))}};Tn([l({type:Boolean,reflect:!0})],Qe.prototype,"article",void 0);Tn([_()],Qe.prototype,"filled",void 0);Qe=Tn([f("minnow-card")],Qe);var cr={$code:"en",$name:"English",breadcrumb:"Breadcrumb",carousel:"carousel",slide:"slide",previousSlide:"Previous slide",nextSlide:"Next slide",startSlideShow:"Start automatic slide show",stopSlideShow:"Stop automatic slide show",chooseSlide:"Choose slide to display",slideOf:(e,t)=>`${e} of ${t}`,chooseFromList:"Choose an option from the list.",suggestions:e=>e===0?"No suggestions":e===1?"1 suggestion":`${e} suggestions`,copy:"Copy",copied:"Copied",copyFailed:"Couldn't copy",close:"Close",showPassword:"Show password",clear:"Clear",opensInNewTab:"(opens in a new tab)",externalSite:"(external site)",download:"(download)",minimum:"Minimum",maximum:"Maximum",increase:"Increase",decrease:"Decrease",sortedBy:(e,t)=>`Sorted by ${e}, ${t}`,characterCount:(e,t)=>`${e} of ${t} characters`,charactersLeft:e=>e<=0?"No characters left":e===1?"1 character left":`${e} characters left`,comparisonDivider:"Comparison divider",comparisonBefore:"Before",comparisonAfter:"After",comparisonValue:(e,t,i,n)=>`${i} ${e}%, ${n} ${t}%`,loading:"Loading",chooseFiles:e=>e?"Choose files":"Choose file",replaceFile:"Replace file",dropFiles:e=>e?"Drop files here":"Drop a file here",dropToAdd:e=>e===void 0?"Drop to add files":e===1?"Drop to add 1 file":`Drop to add ${e} files`,noFileChosen:e=>e?"No files chosen":"No file chosen",filesChosen:e=>e===1?"1 file chosen":`${e} files chosen`,chosenFiles:"Chosen files",removeFile:e=>`Remove ${e}`,filesAdded:e=>e===1?"1 file added":`${e} files added`,fileRemoved:e=>`${e} removed`,fileAlreadyChosen:e=>`${e} is already chosen`,fileRejected:(e,t,i)=>t==="type"?`${e} wasn't added: not an accepted file type`:t==="size"?`${e} wasn't added: larger than ${i}`:`${e} wasn't added: no more than ${i} files`,removeTag:e=>`Remove ${e}`,tagRemoved:e=>`${e} removed`},ao=Symbol.for("minnow.translations");function Vt(){let e=globalThis;return e[ao]??={translations:new Map([["en",cr]]),hosts:new Set},e[ao]}function ur(){for(let e of Vt().hosts)e.requestUpdate()}function Gs(...e){let{translations:t}=Vt();for(let i of e){let n=i.$code.toLowerCase();t.set(n,{...t.get(n),...i,$code:n})}ur()}function Ws(e){for(let t=e;t;){if(t instanceof Element&&t.hasAttribute("lang")){let i=t.getAttribute("lang").trim();if(i)return i.toLowerCase()}t=t.parentNode??(t instanceof ShadowRoot?t.host:null)}return(document.documentElement.lang||"en").toLowerCase()}function Xs(e,t){let{translations:i}=Vt(),n=i.get(e)?.[t];if(n!==void 0)return n;let o=i.get(e.split("-")[0])?.[t];return o!==void 0?o:i.get("en")?.[t]??cr[t]}var A=class{constructor(e){this.host=e,e.addController(this)}hostConnected(){let e=Vt();e.hosts.add(this.host),e.observer||(e.observer=new MutationObserver(ur),e.observer.observe(document.documentElement,{attributes:!0,attributeFilter:["lang"]}))}hostDisconnected(){Vt().hosts.delete(this.host)}get lang(){return Ws(this.host)}term(e,...t){let i=Xs(this.lang,e);return typeof i=="function"?i(...t):i}},Ys=v`
  :host {
    display: inline-block;
  }

  [part='base'] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--minnow-copy-button-gap, var(--minnow-space-2));
    box-sizing: border-box;
    min-inline-size: var(--minnow-copy-button-min-size, var(--minnow-target-size-min));
    min-block-size: var(--minnow-copy-button-min-size, var(--minnow-target-size-min));
    margin: var(--minnow-space-0);
    padding-block: var(--minnow-copy-button-padding-block, var(--minnow-space-1));
    padding-inline: var(--minnow-copy-button-padding-inline, var(--minnow-space-3));
    border-width: var(--minnow-copy-button-border-width, var(--minnow-border-width));
    border-style: solid;
    border-color: var(--minnow-copy-button-border-color, var(--minnow-color-border-subtle));
    border-radius: var(--minnow-copy-button-radius, var(--minnow-radius-button));
    background-color: var(--minnow-copy-button-bg, var(--minnow-color-surface-key));
    box-shadow: var(--minnow-copy-button-shadow, none);
    color: var(--minnow-copy-button-fg, var(--minnow-color-text));
    font: inherit;
    letter-spacing: inherit;
    line-height: inherit;
    text-align: center;
    cursor: pointer;
    transition-property: background-color, border-color, color, box-shadow;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  /* Icon only: block padding on every side, so the button is square. */
  [part='base']:has([part='label'][hidden]) {
    padding-inline: var(--minnow-copy-button-padding-block, var(--minnow-space-1));
  }

  [part='icon'],
  [part='label'] {
    display: inline-flex;
    align-items: center;
  }

  [data-icon] {
    display: inline-flex;
  }

  [part='icon'] svg,
  [part='icon'] ::slotted(*) {
    display: block;
    inline-size: var(--minnow-copy-button-icon-size, 1em);
    block-size: var(--minnow-copy-button-icon-size, 1em);
  }

  /* The result icon fades in; the copy icon returns without one. */
  :host(:state(copied)) [data-icon='success'],
  :host(:state(error)) [data-icon='error'] {
    animation: minnow-copy-button-arrive var(--minnow-motion-duration-short)
      var(--minnow-motion-easing);
  }

  @keyframes minnow-copy-button-arrive {
    from {
      opacity: 0;
    }
  }

  /* Hover only on devices that hover, so touch does not leave a sticky hover color. */
  @media (hover: hover) {
    [part='base']:hover:not(:disabled) {
      background-color: var(--minnow-copy-button-bg-hover, var(--minnow-color-surface-hover));
    }
  }

  [part='base']:active:not(:disabled) {
    box-shadow: var(--minnow-copy-button-shadow-active, none);
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='base']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-focus-ring-width);
    outline-color: var(--minnow-copy-button-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-focus-ring-offset);
  }

  [part='base']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /* Disabled: own attribute or a disabled ancestor fieldset (the inner button carries both). */
  [part='base']:disabled {
    color: var(--minnow-copy-button-fg-disabled, var(--minnow-color-disabled-fg));
    box-shadow: none;
    cursor: not-allowed;
  }

  /*
   * The live region: out of sight, still in the accessibility tree (decision 2). The 1px box is
   * the visually-hidden technique (some screen readers skip a zero-size element), not a theme
   * value, so it has no token.
   */
  [part='status'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /*
   * Forced colors: the native button already gets ButtonText / ButtonFace, and the icons follow
   * through currentColor. Give it a ButtonBorder edge and GrayText when disabled. System colors
   * are set only as token values (CLAUDE.md section 4); the key shadow is removed directly
   * (CLAUDE.md section 5, Forced colors row).
   */
  @media (forced-colors: active) {
    :host {
      --minnow-copy-button-border-color: ButtonBorder;
      --minnow-copy-button-fg-disabled: GrayText;
    }

    [part='base'] {
      box-shadow: none;
    }
  }

  /* Last, so it wins over the display rules above. */
  :host([hidden]),
  [hidden] {
    display: none;
  }
`,ae=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},Fi={name:!1},En=e=>u`<svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    focusable="false"
  >
    ${e}
  </svg>`,Zs=En(k`<rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5V3a.5.5 0 0 0-.5-.5H3a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5h.5" />`),Js=En(k`<path d="m3 8.5 3.25 3.25L13 5" />`),Qs=En(k`<circle cx="8" cy="8" r="5.75" /><path d="M8 5v3.5" /><circle cx="8" cy="11" r=".25" />`);function ea(e){return e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.localName==="minnow-input"&&typeof e.value=="string"}var B=class extends fn(m){constructor(){super(...arguments),this.value="",this.from="",this.fromElement=null,this.feedbackDuration=2e3,this.localize=new A(this),this.feedback="idle",this.statusText="",this.hasLabel=!1,this.attempt=0,this.handleSlotChange=e=>{let t=e.target;this.hasLabel=t.assignedNodes({flatten:!0}).some(i=>i.nodeType===Node.ELEMENT_NODE||i.textContent?.trim())},this.forwardHostClick=e=>{yi(this,e,()=>this.renderRoot?.querySelector('[part="base"]'))},this.handleClick=e=>{Pe(e,()=>this.copy())}}static{this.styles=Ys}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}[E](){return this.renderRoot?.querySelector('[part="base"]')??null}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.forwardHostClick,{capture:!0}),this.scheduleNameCheck()}disconnectedCallback(){super.disconnectedCallback(),this.endFeedback()}formResetCallback(){this.endFeedback()}updated(e){super.updated(e),this.setCustomState("copied",this.feedback==="copied"),this.setCustomState("error",this.feedback==="error")}render(){let e=this.label||(this.hasLabel?void 0:this.localize.term("copy"));return u`
      <button
        part="base"
        type="button"
        ?disabled=${this.isDisabled}
        aria-label=${e??h}
        @click=${this.handleClick}
      >
        <span part="icon" aria-hidden="true">
          <span data-icon="copy" ?hidden=${this.feedback!=="idle"}>
            <slot name="copy-icon">${Zs}</slot>
          </span>
          <span data-icon="success" ?hidden=${this.feedback!=="copied"}>
            <slot name="success-icon">${Js}</slot>
          </span>
          <span data-icon="error" ?hidden=${this.feedback!=="error"}>
            <slot name="error-icon">${Qs}</slot>
          </span>
        </span>
        <span part="label" ?hidden=${!this.hasLabel}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </span>
      </button>
      <span part="status" role="status">${this.statusText}</span>
    `}copy(){if(this.isDisabled)return;let e=++this.attempt,t=this.textToCopy();if(!t){this.fail(e,new Error("minnow-copy-button: there is nothing to copy."));return}if(!navigator.clipboard?.writeText){this.fail(e,new Error("minnow-copy-button: the clipboard is not available here."));return}navigator.clipboard.writeText(t).then(()=>this.succeed(e,t),i=>this.fail(e,i))}textToCopy(){if(this.value)return this.value;let e=this.getRootNode(),t=this.fromElement??(this.from?e.getElementById?.(this.from):null);return t?ea(t)?t.value:t.textContent??"":""}succeed(e,t){e===this.attempt&&(this.showFeedback(e,"copied",this.copiedLabel??this.localize.term("copied")),this.dispatchEvent(new CustomEvent("minnow-copy",{detail:{value:t},bubbles:!0,composed:!0})))}fail(e,t){e===this.attempt&&(this.showFeedback(e,"error",this.errorLabel??this.localize.term("copyFailed")),this.dispatchEvent(new CustomEvent("minnow-copy-error",{detail:{error:t},bubbles:!0,composed:!0})))}showFeedback(e,t,i){clearTimeout(this.feedbackTimer),this.feedback=t,this.statusText="",requestAnimationFrame(()=>{e===this.attempt&&(this.statusText=i,this.feedbackTimer=setTimeout(()=>{e===this.attempt&&this.endFeedback()},this.feedbackDuration))})}endFeedback(){clearTimeout(this.feedbackTimer),this.attempt++,this.feedback="idle",this.statusText=""}scheduleNameCheck(){Fi.name||(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>this.warnIfNoName(),{once:!0}):setTimeout(()=>this.warnIfNoName()))}warnIfNoName(){Fi.name||!this.isConnected||this.label||this.hasLabel||(Fi.name=!0,console.warn('minnow-copy-button: this button has no text and no label, so it is called just "Copy". Add text, or a label that says what it copies ("Copy install command").',this))}};ae([l()],B.prototype,"value",void 0);ae([l()],B.prototype,"from",void 0);ae([l({attribute:!1})],B.prototype,"fromElement",void 0);ae([l()],B.prototype,"label",void 0);ae([l({type:Number,attribute:"feedback-duration"})],B.prototype,"feedbackDuration",void 0);ae([l({attribute:"copied-label"})],B.prototype,"copiedLabel",void 0);ae([l({attribute:"error-label"})],B.prototype,"errorLabel",void 0);ae([_()],B.prototype,"feedback",void 0);ae([_()],B.prototype,"statusText",void 0);ae([_()],B.prototype,"hasLabel",void 0);B=ae([f("minnow-copy-button")],B);var ta=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},pr=Symbol("minnow.accordion.siblingOpened"),Ht=class extends Me{get defaultIconPlacement(){let e=this.parentElement;return e?.localName!=="minnow-accordion"||e.iconPlacement==="start"?"start":"end"}requestOpen(e,t,i){let n=super.requestOpen(e,t,i);return n&&e&&this.parentElement?.[pr]?.(this),n}closeForSibling(){this.open&&(this.open=!1,this.performUpdate(),Ji(this,"minnow-close",!1,!1))}};Ht=ta([f("minnow-accordion-item")],Ht);var ia=v`
  :host {
    display: block;
    /* Internal: the box's radius minus its edge, for the outer headers' corners. */
    --_minnow-accordion-inner-radius: calc(
      var(--minnow-accordion-radius, var(--minnow-radius-box)) - var(
          --minnow-accordion-border-width,
          var(--minnow-border-width)
        )
    );
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    border-width: var(--minnow-accordion-border-width, var(--minnow-border-width));
    border-style: solid;
    border-color: var(--minnow-accordion-border-color, var(--minnow-color-border-subtle));
    border-radius: var(--minnow-accordion-radius, var(--minnow-radius-box));
    background-color: var(--minnow-accordion-bg, var(--minnow-color-surface));
  }

  ::slotted(minnow-accordion-item) {
    --minnow-disclosure-button-inline-size: 100%;
    --minnow-disclosure-padding-block: var(--minnow-space-3);
    --minnow-disclosure-padding-inline: var(--minnow-space-4);
    --minnow-disclosure-content-padding: var(--minnow-space-4);
    --minnow-disclosure-radius: var(--minnow-radius-none);
    --minnow-disclosure-focus-ring-offset: calc(
      -1 * (var(--minnow-focus-ring-width) + var(--minnow-focus-ring-offset))
    );
  }

  /*
   * The outer headers follow the box's rounded corners (its radius minus its edge), so the hover
   * color stays inside them without clipping the panels. Both sides round equally, so the
   * physical corner order of the shorthand mirrors correctly in RTL.
   */
  ::slotted(minnow-accordion-item:first-child) {
    --minnow-disclosure-radius: var(--_minnow-accordion-inner-radius)
      var(--_minnow-accordion-inner-radius) var(--minnow-radius-none) var(--minnow-radius-none);
  }

  ::slotted(minnow-accordion-item:last-child:not([open])) {
    --minnow-disclosure-radius: var(--minnow-radius-none) var(--minnow-radius-none)
      var(--_minnow-accordion-inner-radius) var(--_minnow-accordion-inner-radius);
  }

  ::slotted(minnow-accordion-item:only-child:not([open])) {
    --minnow-disclosure-radius: var(--_minnow-accordion-inner-radius);
  }

  /* A divider above every item but the first. */
  ::slotted(minnow-accordion-item:not(:first-child)) {
    border-block-start-width: var(--minnow-accordion-border-width, var(--minnow-border-width));
    border-block-start-style: solid;
    border-block-start-color: var(
      --minnow-accordion-border-color,
      var(--minnow-color-border-subtle)
    );
  }

  @media (forced-colors: active) {
    :host {
      --minnow-accordion-border-color: CanvasText;
    }
  }
`,Yt=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},na=[1,2,3,4,5,6],et=class extends m{constructor(){super(...arguments),this.headingLevel=3,this.exclusive=!1,this.regions=!1,this.iconPlacement="end",this.regionsApplied=new WeakSet,this.placementApplied=new WeakMap,this.observer=new MutationObserver(e=>this.handleMutations(e))}static{this.styles=ia}connectedCallback(){super.connectedCallback(),customElements.upgrade(this),this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["open","heading-level","region","icon-placement"]}),this.syncItems()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}updated(e){super.updated(e),this.syncItems()}render(){return u`<div part="base"><slot></slot></div>`}get items(){return[...this.children].filter(e=>e instanceof Ht)}syncItems(e){let t=this.items,i=na.includes(this.headingLevel)?this.headingLevel:3,n=wn(Xe,this.iconPlacement,"end");for(let s of t){let a=s.getAttribute("icon-placement"),d=a!==null&&Xe.includes(a)&&a!==this.placementApplied.get(s);a!==null&&!Xe.includes(a)&&wi(s.localName,a,Xe,n,"icon-placement"),d?this.placementApplied.delete(s):s.iconPlacement!==n&&(s.iconPlacement=n,this.placementApplied.set(s,n)),!s.hasAttribute("heading-level")&&s.headingLevel!==i&&(s.headingLevel=i);let c=s.hasAttribute("region")&&!this.regionsApplied.has(s);this.regions&&!c&&!s.region?(s.region=!0,this.regionsApplied.add(s)):!this.regions&&this.regionsApplied.has(s)&&(this.regionsApplied.delete(s),s.region=!1)}if(!this.exclusive)return;let o=t.filter(s=>s.open);if(o.length<2)return;let r=e&&e.open?e:o[0];for(let s of o)s!==r&&(s.open=!1)}handleMutations(e){let t;for(let i of e){let n=i.target;i.type==="attributes"&&i.attributeName==="open"&&n instanceof Ht&&n.parentElement===this&&n.open&&i.oldValue===null&&(t=n)}this.syncItems(t)}[pr](e){if(!(!this.exclusive||e.parentElement!==this))for(let t of this.items)t!==e&&t.closeForSibling()}};Yt([l({type:Number,attribute:"heading-level"})],et.prototype,"headingLevel",void 0);Yt([l({type:Boolean,reflect:!0})],et.prototype,"exclusive",void 0);Yt([l({type:Boolean,reflect:!0})],et.prototype,"regions",void 0);Yt([l({attribute:"icon-placement",converter:Z("minnow-accordion",Xe,"end","icon-placement")})],et.prototype,"iconPlacement",void 0);et=Yt([f("minnow-accordion")],et);var oa=v`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='tablist'] {
    display: flex;
    flex-wrap: wrap;
    box-sizing: border-box;
    inline-size: fit-content;
    max-inline-size: 100%;
    gap: var(--minnow-tabs-gap, var(--minnow-space-1));
    padding: var(--minnow-tabs-padding, var(--minnow-space-1));
    border: var(--minnow-tabs-border-width, var(--minnow-border-width)) solid
      var(--minnow-tabs-border-color, var(--minnow-color-border-subtle));
    /* Concentric with the tabs: their radius plus the track's padding. */
    border-radius: var(
      --minnow-tabs-radius,
      calc(
        var(--minnow-tab-radius, var(--minnow-radius-tab)) +
          var(--minnow-tabs-padding, var(--minnow-space-1))
      )
    );
    background-color: var(--minnow-tabs-bg, var(--minnow-color-surface-raised));
    /* As tall as a button or text field; the tabs stretch to fill it. */
    min-block-size: var(--minnow-size-control-min);
  }

  /* Vertical: the track is a column beside the panels. */
  :host([orientation='vertical']) [part='base'] {
    display: flex;
    align-items: flex-start;
    gap: var(--minnow-tabs-gap, var(--minnow-space-1));
  }

  :host([orientation='vertical']) [part='tablist'] {
    flex-direction: column;
    flex-wrap: nowrap;
    align-items: stretch;
  }

  :host([orientation='vertical']) [part='panels'] {
    flex: 1 1 auto;
    min-inline-size: var(--minnow-space-0);
  }

  @media (forced-colors: active) {
    :host {
      --minnow-tabs-border-color: CanvasText;
    }
  }
`,ra=v`
  :host {
    display: inline-flex;
    box-sizing: border-box;
    min-inline-size: var(--minnow-tab-min-size, var(--minnow-target-size-min));
    min-block-size: var(--minnow-tab-min-size, var(--minnow-target-size-min));
    align-items: center;
    padding-block: var(--minnow-tab-padding-block, var(--minnow-space-0));
    padding-inline: var(--minnow-tab-padding-inline, var(--minnow-space-3));
    border-style: solid;
    border-color: transparent;
    border-width: var(
      --_minnow-tab-edge,
      var(--minnow-tab-indicator-width, var(--minnow-border-width))
    );
    border-radius: var(--minnow-tab-radius, var(--minnow-radius-tab));
    color: var(--minnow-tab-fg, var(--minnow-color-text-subtle));
    font-weight: var(--minnow-tab-font-weight, var(--minnow-font-weight-medium));
    cursor: pointer;
    user-select: none;
    transition-property: background-color, border-color, color, box-shadow;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: inline-flex;
    align-items: center;
    gap: var(--minnow-space-2);
  }

  :host(:state(selected)) {
    border-color: var(--minnow-tab-indicator-color, var(--minnow-color-border));
    background-color: var(--minnow-tab-bg-selected, var(--minnow-color-surface-key));
    box-shadow: var(--minnow-tab-shadow-selected, var(--minnow-shadow-control));
    color: var(--minnow-tab-fg-selected, var(--minnow-color-text));
  }

  /* Hover only on devices that hover, so touch doesn't leave a sticky hover color. The selected
     key keeps its own background. */
  @media (hover: hover) {
    :host(:hover:not(:state(disabled)):not(:state(selected))) {
      background-color: var(--minnow-tab-bg-hover, var(--minnow-color-surface-hover));
    }
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  :host(:focus-visible) {
    outline-style: solid;
    outline-width: var(--minnow-focus-ring-width);
    outline-color: var(--minnow-tab-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-focus-ring-offset);
  }

  :host(:focus:not(:focus-visible)) {
    outline-style: none;
  }

  :host(:state(disabled)) {
    color: var(--minnow-tab-fg-disabled, var(--minnow-color-disabled-fg));
    cursor: not-allowed;
  }

  /* Forced colors: a 2px Highlight edge on the selected tab (every tab gets the 2px width, so
     nothing shifts), no shadow, GrayText when disabled (token values only, except the shadow). */
  @media (forced-colors: active) {
    :host {
      --_minnow-tab-edge: var(--minnow-border-width-strong);
      --minnow-tab-indicator-color: Highlight;
      --minnow-tab-fg-disabled: GrayText;
      box-shadow: none;
    }

    :host(:state(selected)) {
      box-shadow: none;
    }
  }
`,sa=v`
  :host {
    display: block;
    padding: var(--minnow-tab-panel-padding, var(--minnow-space-4));
  }

  :host([hidden]) {
    display: none;
  }

  /* A panel is shown only while its tab is selected (set by minnow-tabs). */
  :host(:not(:state(selected))) {
    display: none;
  }

  /* The panel is in the Tab order (APG), so it gets the same visible focus as the tabs. */
  :host(:focus-visible) {
    outline-style: solid;
    outline-width: var(--minnow-focus-ring-width);
    outline-color: var(--minnow-tab-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: calc(-1 * var(--minnow-focus-ring-width));
  }

  :host(:focus:not(:focus-visible)) {
    outline-style: none;
  }
`,Ci=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function aa(e){e.role="tab"}var mr=Symbol("minnow.tabs.linkPanel"),en=Symbol("minnow.tabs.applyTabState"),Fe=class extends m{static{this.styles=ra}constructor(){super(),this.internals=this.attachInternals(),this.selected=!1,this.disabled=!1,aa(this.internals)}[mr](e){this.internals.ariaControlsElements=e?[e]:null}updated(e){super.updated(e),this[en]()}[en](){this.internals.ariaSelected=String(this.selected),this.internals.ariaDisabled=this.disabled?"true":null,this.internals.ariaLabel=this.label||null,this.setState("selected",this.selected),this.setState("disabled",this.disabled)}setState(e,t){t?this.internals.states.add(e):this.internals.states.delete(e)}render(){return u`<span part="base"
      ><slot name="start"></slot><slot></slot><slot name="end"></slot
    ></span>`}};Ci([l({type:Boolean,reflect:!0})],Fe.prototype,"selected",void 0);Ci([l({type:Boolean,reflect:!0})],Fe.prototype,"disabled",void 0);Ci([l()],Fe.prototype,"label",void 0);Fe=Ci([f("minnow-tab")],Fe);var la=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function da(e){e.role="tabpanel"}var br=Symbol("minnow.tabs.linkTab"),vr=Symbol("minnow.tabs.showPanel"),ci=class extends m{static{this.styles=sa}constructor(){super(),this.internals=this.attachInternals(),da(this.internals)}[br](e){this.internals.ariaLabelledByElements=e?[e]:null}[vr](e){e?this.internals.states.add("selected"):this.internals.states.delete("selected"),e?this.setAttribute("tabindex","0"):this.removeAttribute("tabindex")}render(){return u`<div part="base"><slot></slot></div>`}};ci=la([f("minnow-tab-panel")],ci);function ui(e,t,i,{orientation:n,rtl:o=!1,wrap:r=!0}){if(i===0)return-1;let s=0;if(n==="horizontal"?e==="ArrowRight"?s=o?-1:1:e==="ArrowLeft"&&(s=o?1:-1):e==="ArrowDown"?s=1:e==="ArrowUp"&&(s=-1),e==="Home")return 0;if(e==="End")return i-1;if(s===0)return-1;let a=(t<0?s>0?-1:i:t)+s;return r?(a+i)%i:Math.min(Math.max(a,0),i-1)}function we(e,t){for(let i of e){let n=i===t?"0":"-1";i.getAttribute("tabindex")!==n&&i.setAttribute("tabindex",n)}}function xe(e=document){let t=e.activeElement;for(;t?.shadowRoot?.activeElement;)t=t.shadowRoot.activeElement;return t}var Zt=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},gr=["automatic","manual"],fr=["horizontal","vertical"],Lt={name:!1,pairing:!1};function lo(e,t,i){return e.dispatchEvent(new CustomEvent(t,{detail:i,bubbles:!0,composed:!0,cancelable:t==="minnow-before-select"}))}var tt=class extends m{constructor(){super(...arguments),this.activation="automatic",this.orientation="horizontal",this.lastTabs=[],this.observer=new MutationObserver(e=>this.handleMutations(e)),this.handleClick=e=>{let t=this.tabFrom(e);t&&Pe(e,()=>this.userSelect(t))},this.handleKeydown=e=>{let t=this.tabFrom(e);if(!t||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let i=this.tabs;if(e.key==="Enter"||e.key===" "){e.preventDefault(),this.userSelect(t);return}let n=ui(e.key,i.indexOf(t),i.length,{orientation:this.orientation==="vertical"?"vertical":"horizontal",rtl:this.matches(":dir(rtl)")});if(n<0)return;e.preventDefault();let o=i[n];we(i,o),o.focus(),this.activation!=="manual"&&this.userSelect(o)},this.handleFocusIn=e=>{let t=this.tabFrom(e);t&&(this.focusedTab=t,we(this.tabs,t))},this.handleFocusOut=e=>{let t=this.tabs;if(t.includes(e.relatedTarget))return;let i=t.find(n=>n.selected);i&&we(t,i)}}static{this.styles=oa}get selectedIndex(){return this.tabs.findIndex(e=>e.selected)}connectedCallback(){super.connectedCallback(),customElements.upgrade(this),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("click",this.handleClick),this.addEventListener("focusin",this.handleFocusIn),this.addEventListener("focusout",this.handleFocusOut),this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["selected","disabled"]}),this.sync(),this.scheduleNameCheck()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this.handleKeydown),this.removeEventListener("click",this.handleClick),this.removeEventListener("focusin",this.handleFocusIn),this.removeEventListener("focusout",this.handleFocusOut),this.observer.disconnect()}updated(e){super.updated(e);let t=this.renderRoot.querySelector('[part="tablist"]');if(t){let i=this.getRootNode(),n=this.labelledby?i.getElementById?.(this.labelledby):null;t.ariaLabelledByElements=n?[n]:null}}render(){return u`
      <div part="base">
        <div
          part="tablist"
          role="tablist"
          aria-label=${this.label||h}
          aria-orientation=${this.orientation==="vertical"?"vertical":h}
        >
          <slot name="tab" @slotchange=${()=>this.sync()}></slot>
        </div>
        <div part="panels"><slot @slotchange=${()=>this.sync()}></slot></div>
      </div>
    `}get tabs(){return[...this.children].filter(e=>e instanceof Fe)}get panels(){return[...this.children].filter(e=>e instanceof ci)}sync(e){let t=this.tabs,i=this.panels;for(let s of t)s.slot!=="tab"&&(s.slot="tab");t.forEach((s,a)=>s[mr](i[a]??null)),i.forEach((s,a)=>s[br](t[a]??null)),t.length!==i.length&&t.length&&i.length&&this.warnPairing();let n=e?.selected&&t.includes(e)?e:t.find(s=>s.selected);if(!n){let s=this.lastTabs.findIndex(a=>a.selected&&!t.includes(a));n=(s>=0?[...t.slice(s),...t.slice(0,s).reverse()]:t).find(a=>!a.disabled)??t[0]}for(let s of t){let a=s===n;s.selected!==a&&(s.selected=a),s[en]()}i.forEach((s,a)=>s[vr](t[a]===n));let o=xe(),r=t.find(s=>s===o);we(t,r??n),this.focusedTab&&!t.includes(this.focusedTab)&&(!o||o===document.body)&&(this.focusedTab=void 0,n?.focus()),this.lastTabs=t}handleMutations(e){let t;for(let i of e){let n=i.target;i.type==="attributes"&&i.attributeName==="selected"&&n instanceof Fe&&n.parentElement===this&&n.selected&&i.oldValue===null&&(t=n)}this.sync(t)}userSelect(e){if(e.disabled||e.selected)return;let t=this.tabs.indexOf(e);lo(this,"minnow-before-select",{tab:e,index:t})&&(e.selected=!0,this.sync(e),lo(this,"minnow-select",{tab:e,index:t}))}tabFrom(e){let t=this.tabs;return e.composedPath().find(i=>t.includes(i))}scheduleNameCheck(){Lt.name||(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>this.warnIfNoName(),{once:!0}):setTimeout(()=>this.warnIfNoName()))}warnIfNoName(){Lt.name||!this.isConnected||this.label||this.labelledby||(Lt.name=!0,console.warn("minnow-tabs: this tablist has no name. Set label, or labelledby to the ID of a visible heading, so screen readers say what the tabs are for.",this))}warnPairing(){Lt.pairing||(Lt.pairing=!0,console.warn("minnow-tabs: the number of tabs and panels differs. Tabs and panels are paired by order; extra ones are left unlinked.",this))}};Zt([l({reflect:!0,converter:Z("minnow-tabs",gr,"automatic","activation")})],tt.prototype,"activation",void 0);Zt([l({reflect:!0,converter:Z("minnow-tabs",fr,"horizontal","orientation")})],tt.prototype,"orientation",void 0);Zt([l()],tt.prototype,"label",void 0);Zt([l()],tt.prototype,"labelledby",void 0);tt=Zt([f("minnow-tabs")],tt);var ha=v`
  :host {
    display: contents;
  }

  :host([hidden]) {
    display: none;
  }

  [part='dialog'] {
    box-sizing: border-box;
    inline-size: min(
      100% - 2 * var(--minnow-space-4),
      var(--minnow-dialog-inline-size, var(--minnow-size-dialog))
    );
    max-inline-size: none;
    max-block-size: min(
      100dvh - 2 * var(--minnow-space-6),
      var(--minnow-dialog-max-block-size, 100dvh - 2 * var(--minnow-space-6))
    );
    margin: auto;
    padding: var(--minnow-space-0);
    border: var(--minnow-border-width) solid var(--minnow-dialog-border-color, transparent);
    border-radius: var(--minnow-dialog-radius, var(--minnow-radius-popup));
    background-color: var(--minnow-dialog-bg, var(--minnow-color-surface));
    color: var(--minnow-dialog-fg, var(--minnow-color-text));
    box-shadow: var(--minnow-dialog-shadow, var(--minnow-shadow-raised));
    overflow: hidden;
  }

  [part='dialog'][open] {
    display: flex;
    flex-direction: column;
  }

  [part='dialog']::backdrop {
    background-color: var(--minnow-dialog-backdrop, var(--minnow-color-backdrop));
  }

  [part='header'] {
    display: flex;
    align-items: flex-start;
    gap: var(--minnow-dialog-gap, var(--minnow-space-4));
    padding: var(--minnow-dialog-padding, var(--minnow-space-6));
    padding-block-end: var(--minnow-space-0);
  }

  [part='heading'] {
    flex: 1 1 auto;
    min-inline-size: var(--minnow-space-0);
  }

  /* The author's heading keeps its level and size; only the browser's margins go. */
  [part='heading'] ::slotted(*) {
    margin: var(--minnow-space-0);
  }

  [part='close-button'] {
    display: inline-grid;
    place-items: center;
    flex: none;
    box-sizing: border-box;
    min-inline-size: var(--minnow-target-size-min);
    min-block-size: var(--minnow-target-size-min);
    margin-block-start: calc(-1 * var(--minnow-space-1));
    margin-inline-end: calc(-1 * var(--minnow-space-1));
    padding: var(--minnow-space-1);
    border: none;
    border-radius: var(--minnow-radius-button);
    background-color: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
    transition-property: background-color;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  [part='close-button'] svg {
    display: block;
    inline-size: var(--minnow-control-size);
    block-size: var(--minnow-control-size);
  }

  @media (hover: hover) {
    [part='close-button']:hover {
      background-color: var(--minnow-color-surface-hover);
    }
  }

  [part='close-button']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-focus-ring-width);
    outline-color: var(--minnow-dialog-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-focus-ring-offset);
  }

  [part='close-button']:focus:not(:focus-visible) {
    outline-style: none;
  }

  [part='body'] {
    flex: 1 1 auto;
    min-block-size: var(--minnow-space-0);
    overflow: auto;
    padding-block: var(--minnow-dialog-gap, var(--minnow-space-4));
    padding-inline: var(--minnow-dialog-padding, var(--minnow-space-6));
  }

  /* The body is focusable only while it scrolls (keyboard scrolling); inset ring, since the
     dialog clips overflow. */
  [part='body']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-focus-ring-width);
    outline-color: var(--minnow-dialog-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: calc(-1 * var(--minnow-focus-ring-width));
  }

  [part='body']:focus:not(:focus-visible) {
    outline-style: none;
  }

  [part='body'] ::slotted(:first-child) {
    margin-block-start: var(--minnow-space-0);
  }

  [part='body'] ::slotted(:last-child) {
    margin-block-end: var(--minnow-space-0);
  }

  [part='footer'] {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--minnow-space-2);
    padding: var(--minnow-dialog-padding, var(--minnow-space-6));
    padding-block-start: var(--minnow-space-0);
  }

  /* An empty header or footer takes no space; the body then takes the full padding there. */
  [part='header'][hidden],
  [part='footer'][hidden] {
    display: none;
  }

  [part='header'][hidden] + [part='body'] {
    padding-block-start: var(--minnow-dialog-padding, var(--minnow-space-6));
  }

  [part='body']:has(+ [part='footer'][hidden]) {
    padding-block-end: var(--minnow-dialog-padding, var(--minnow-space-6));
  }

  @media (forced-colors: active) {
    [part='dialog'] {
      border-color: CanvasText;
      box-shadow: none;
    }
  }
`,St=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},ca='a[href], area[href], button, input:not([type="hidden"]), select, textarea, summary, iframe, [contenteditable=""], [contenteditable="true"], [tabindex]';function ua(e){return e.getAttribute("tabindex")==="-1"?!1:e.matches(ca)?!e.disabled:e.shadowRoot?.delegatesFocus===!0}var qi=new Set;function Ui(e,t,i,n){return e.dispatchEvent(new CustomEvent(t,{detail:{open:!1,returnValue:i},bubbles:!0,composed:!0,cancelable:n}))}var Be=class extends Te(m){constructor(){super(...arguments),this.localize=new A(this),this.noCloseButton=!1,this.returnValue="",this.hasHeading=!1,this.hasFooter=!1,this.bodyScrolls=!1,this.resizeObserver=typeof ResizeObserver>"u"?null:new ResizeObserver(()=>this.measureBody()),this.closingForRemoval=!1,this.observeBody=()=>{let e=this.renderRoot.querySelector('[part="body"]'),t=e?.querySelector("slot");if(!(!e||!t||!this.resizeObserver)){this.resizeObserver.disconnect(),this.resizeObserver.observe(e);for(let i of t.assignedElements())this.resizeObserver.observe(i);this.measureBody()}},this.handleCancel=e=>{e.cancelable&&e.preventDefault(),this.userClose("",e.cancelable)},this.handleClose=()=>{if(this.closingForRemoval){this.closingForRemoval=!1;return}this.open&&(this.returnValue=this.dialog?.returnValue??"",this.open=!1,Ui(this,"minnow-close",this.returnValue,!1))},this.handleSubmit=e=>{let t=e.target,i=e.submitter;(i?.getAttribute("formmethod")??t.getAttribute("method")??"").toLowerCase()==="dialog"&&(e.preventDefault(),this.userClose(i?.value??"",!0))},this.handleSlotChange=()=>{this.requestUpdate()}}static{this.styles=ha}closedByValue(){return"closerequest"}get dialogRole(){}get describedByBody(){return!1}get initialFocusSlots(){return["","footer"]}get dialog(){return this.renderRoot?.querySelector("dialog")??null}connectedCallback(){super.connectedCallback(),this.addEventListener("submit",this.handleSubmit),this.requestUpdate(),this.scheduleNameCheck()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("submit",this.handleSubmit),this.resizeObserver?.disconnect(),this.dialog?.open&&(this.closingForRemoval=!0,this.dialog.close())}updated(e){super.updated(e);let t=this.dialog;!t||!this.isConnected||(this.open&&!t.open?(t.showModal(),this.observeBody(),this.focusInitial()):!this.open&&t.open&&t.close())}measureBody(){let e=this.renderRoot.querySelector('[part="body"]');e&&(this.bodyScrolls=e.scrollHeight>e.clientHeight+1)}focusInitial(e=!1){let t=[],i=this.querySelector("[autofocus]");i&&t.push(i);let n=s=>[...this.children].filter(a=>(a.getAttribute("slot")??"")===s);for(let s of this.initialFocusSlots.flatMap(n))for(let a of[s,...s.querySelectorAll("*")])ua(a)&&t.push(a);let o=this.renderRoot.querySelector('[part="close-button"]');o&&t.push(o);for(let s of t)if(s.focus({preventScroll:!1}),this.focusIsInside(s))return;if(e)return;let r=[];for(let s of t){let a=s;a.hasUpdated===!1&&a.updateComplete&&r.push(a.updateComplete)}r.length!==0&&Promise.all(r).then(()=>{let s=this.dialog;if(!this.open||!s?.open)return;let a=(this.renderRoot instanceof ShadowRoot?this.renderRoot.activeElement:null)===s,d=document.activeElement===null||document.activeElement===document.body;(a||d)&&this.focusInitial(!0)})}focusIsInside(e){let t=document.activeElement;for(;t;){if(t===e)return!0;t=t.shadowRoot?.activeElement??null}return this.renderRoot instanceof ShadowRoot&&this.renderRoot.activeElement===e}requestClose(e){this.userClose(e??"",!0)}userClose(e,t){this.open&&Ui(this,"minnow-before-close",e,t)&&(this.returnValue=e,this.open=!1,this.performUpdate(),Ui(this,"minnow-close",e,!1))}readSlotContent(){let e=t=>[...this.children].some(i=>i.slot===t);this.hasHeading=e("heading"),this.hasFooter=e("footer")}willUpdate(e){super.willUpdate(e),this.readSlotContent()}scheduleNameCheck(){qi.has(this.localName)||(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>this.warnIfNoName(),{once:!0}):setTimeout(()=>this.warnIfNoName()))}warnIfNoName(){qi.has(this.localName)||!this.isConnected||this.label||this.hasHeading||(qi.add(this.localName),console.warn(`${this.localName}: this dialog has no name. Put a heading in the "heading" slot, or set label, so screen readers announce what the dialog is for.`,this))}render(){let e=!this.label&&this.hasHeading?"heading":h;return u`
      <dialog
        part="dialog"
        aria-labelledby=${e}
        aria-label=${this.label||h}
        aria-describedby=${this.describedByBody?"body":h}
        role=${this.dialogRole??h}
        closedby=${this.closedByValue()}
        @cancel=${this.handleCancel}
        @close=${this.handleClose}
      >
        <div part="header" ?hidden=${!this.hasHeading&&this.noCloseButton}>
          <div part="heading" id="heading">
            <slot name="heading" @slotchange=${this.handleSlotChange}></slot>
          </div>
          ${this.noCloseButton?h:u`<button
                  part="close-button"
                  type="button"
                  aria-label=${this.closeLabel??this.localize.term("close")}
                  @click=${()=>this.userClose("",!0)}
                >
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    focusable="false"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.75"
                    stroke-linecap="round"
                  >
                    <path d="M4 4l8 8M12 4l-8 8" />
                  </svg>
                </button>`}
        </div>
        <div part="body" id="body" tabindex=${this.bodyScrolls?"0":h}>
          <slot @slotchange=${this.observeBody}></slot>
        </div>
        <div part="footer" ?hidden=${!this.hasFooter}>
          <slot name="footer" @slotchange=${this.handleSlotChange}></slot>
        </div>
      </dialog>
    `}};St([l()],Be.prototype,"label",void 0);St([l({attribute:"close-label"})],Be.prototype,"closeLabel",void 0);St([l({type:Boolean,reflect:!0,attribute:"no-close-button"})],Be.prototype,"noCloseButton",void 0);St([_()],Be.prototype,"hasHeading",void 0);St([_()],Be.prototype,"hasFooter",void 0);St([_()],Be.prototype,"bodyScrolls",void 0);var wr=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},pi=class extends Be{constructor(){super(...arguments),this.lightDismiss=!1}closedByValue(){return this.lightDismiss?"any":"closerequest"}};wr([l({type:Boolean,reflect:!0,attribute:"light-dismiss"})],pi.prototype,"lightDismiss",void 0);pi=wr([f("minnow-dialog")],pi);function yr(e){return[...e.childNodes].filter(t=>!(t instanceof Element&&t.hasAttribute("slot"))).map(t=>t.textContent??"").join("").trim()}function pa(e,t,i){if(e.type==="checkbox"){e.checked=!e.checked;return}if(e.type!=="radio")return;let n=e.closest("minnow-menu-group")??i;for(let o of t)o.type==="radio"&&(o.closest("minnow-menu-group")??i)===n&&(o.checked=o===e)}function ma(e,t){e.dispatchEvent(new CustomEvent("minnow-select",{detail:{item:t,value:t.value,checked:t.checked},bubbles:!0,composed:!0}))}function xr(e,t,i,n,o){Pe(o,()=>{pa(t,i,n),ma(e,t)})}var ba=v`
  [part='indicator'] {
    /* Follows the size's text (decision O); at m that property is the guaranteed-invalid
       initial value, so the chevron keeps the control size. */
    --_minnow-menu-button-indicator-size: var(
      --_minnow-button-size-font-size,
      var(--minnow-control-size)
    );
    flex: none;
    inline-size: var(--_minnow-menu-button-indicator-size);
    block-size: var(--_minnow-menu-button-indicator-size);
    margin-inline-end: calc(-1 * var(--minnow-space-1));
  }

  :host([open]) [part='indicator'] {
    transform: scaleY(-1);
  }

  [part='menu'] {
    /* Default: the space available (the anchored popup caps it there), not the 20rem popup
       token, which suits a listbox but cuts most menus short (spec, Stage 6). */
    --_minnow-popup-max-block-size: var(--minnow-menu-max-block-size, 100dvh);
    box-sizing: border-box;
    margin-block-start: var(--minnow-menu-offset, var(--minnow-space-1));
    padding: var(--minnow-menu-padding, var(--minnow-space-1));
    border-style: solid;
    border-width: var(--minnow-border-width);
    border-color: var(--minnow-menu-border-color, var(--minnow-color-border-subtle));
    border-radius: var(--minnow-menu-radius, var(--minnow-radius-popup));
    background-color: var(--minnow-menu-bg, var(--minnow-color-surface));
    color: var(--minnow-menu-fg, var(--minnow-color-text));
    box-shadow: var(--minnow-menu-shadow, none);
    font: inherit;
    font-weight: var(--minnow-font-weight-normal);
    letter-spacing: inherit;
    text-align: start;
  }

  /* A slotted <hr> is the separator (native role). */
  [part='menu'] ::slotted(hr) {
    margin-block: var(--minnow-space-1);
    margin-inline: var(--minnow-space-0);
    border: none;
    border-block-start: var(--minnow-border-width) solid
      var(--minnow-menu-separator-color, var(--minnow-color-border-subtle));
  }

  @media (forced-colors: active) {
    :host {
      --minnow-menu-border-color: CanvasText;
      --minnow-menu-separator-color: CanvasText;
    }

    [part='menu'] {
      box-shadow: none;
    }
  }
`,va=v`
  :host {
    position: relative;
    display: block;
    box-sizing: border-box;
    min-block-size: var(--minnow-target-size-min);
    padding-block: var(--minnow-menu-item-padding-block, var(--minnow-space-2));
    padding-inline: var(--minnow-menu-item-padding-inline, var(--minnow-space-3));
    border-radius: var(--minnow-menu-item-radius, var(--minnow-radius-control));
    color: var(--minnow-menu-fg, var(--minnow-color-text));
    cursor: pointer;
    user-select: none;
    outline: none;
    transition-property: background-color, color;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: flex;
    align-items: center;
    gap: var(--minnow-space-2);
  }

  /* The check mark's box is always there on checkbox and radio items, so their labels align. */
  [part='check'] {
    display: inline-grid;
    place-items: center;
    flex: none;
    inline-size: var(--minnow-control-size);
    block-size: var(--minnow-control-size);
  }

  [part='check'] svg {
    inline-size: 100%;
    block-size: 100%;
  }

  [part='end'] {
    margin-inline-start: auto;
    padding-inline-start: var(--minnow-space-4);
    color: var(--minnow-menu-item-hint-fg, var(--minnow-color-text-subtle));
  }

  @media (hover: hover) {
    :host(:hover:not([disabled])) {
      background-color: var(--minnow-menu-item-bg-hover, var(--minnow-color-surface-hover));
    }
  }

  /* Focus: the selected colors and an indicator bar, inset from the block edges. */
  :host(:focus) {
    background-color: var(--minnow-menu-item-bg-focus, var(--minnow-color-selected-bg));
    color: var(--minnow-menu-item-fg-focus, var(--minnow-color-selected-fg));
  }

  :host(:focus) [part='end'] {
    color: inherit;
  }

  :host(:focus)::before {
    content: '';
    position: absolute;
    inset-block: var(--minnow-space-2);
    inset-inline-start: var(--minnow-space-0);
    inline-size: var(--minnow-menu-item-indicator-width, var(--minnow-indicator-width));
    border-radius: var(--minnow-radius-full);
    background-color: var(--minnow-menu-item-indicator-color, var(--minnow-color-action-bg));
  }

  /*
   * In a menubar (menubar.spec.md, Stage 6): an item whose menu is open keeps a background while
   * focus is in its menu; a menubar item in a row has its focus bar along its block end, not its
   * inline start. The submenu chevron points to the inline end (mirrored in right-to-left), and
   * down on a menubar item in a row, where its menu opens below.
   */
  :host(:state(expanded):not(:focus)) {
    background-color: var(--minnow-menubar-item-bg-open, var(--minnow-color-surface-hover));
  }

  :host(:state(in-row):focus)::before {
    inset-block: auto var(--minnow-space-0);
    inset-inline: var(--minnow-space-2);
    inline-size: auto;
    block-size: var(--minnow-menu-item-indicator-width, var(--minnow-indicator-width));
  }

  [part='submenu-indicator'] {
    display: inline-flex;
    flex: none;
    margin-inline-start: auto;
    inline-size: var(--minnow-control-size);
    block-size: var(--minnow-control-size);
  }

  :host(:state(in-bar)) [part='submenu-indicator'] {
    margin-inline-start: var(--minnow-space-0);
  }

  [part='submenu-indicator'] svg {
    inline-size: 100%;
    block-size: 100%;
  }

  :host(:dir(rtl)) [part='submenu-indicator'] svg {
    transform: scaleX(-1);
  }

  :host(:state(in-row)) [part='submenu-indicator'] svg {
    transform: rotate(90deg);
  }

  :host([disabled]) {
    color: var(--minnow-menu-item-fg-disabled, var(--minnow-color-disabled-fg));
    cursor: default;
  }

  /* A focused disabled item keeps the disabled text color, so it still reads as unavailable. */
  :host([disabled]:focus) {
    color: var(--minnow-menu-item-fg-disabled, var(--minnow-color-disabled-fg));
  }

  @media (forced-colors: active) {
    :host {
      --minnow-menu-item-bg-focus: Highlight;
      --minnow-menu-item-fg-focus: HighlightText;
      --minnow-menu-item-indicator-color: HighlightText;
      --minnow-menu-item-fg-disabled: GrayText;
      --minnow-menu-item-hint-fg: CanvasText;
    }

    /* An open parent item is outlined, since backgrounds are forced. */
    :host(:state(expanded):not(:focus)) {
      outline: var(--minnow-border-width) solid CanvasText;
      outline-offset: calc(-1 * var(--minnow-border-width));
    }
  }
`,ga=v`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='label'] {
    padding-block: var(--minnow-space-2) var(--minnow-space-1);
    padding-inline: var(--minnow-menu-item-padding-inline, var(--minnow-space-3));
    color: var(--minnow-menu-group-label-fg, var(--minnow-color-text-subtle));
    font-weight: var(--minnow-font-weight-strong);
  }

  @media (forced-colors: active) {
    :host {
      --minnow-menu-group-label-fg: CanvasText;
    }
  }
`,$t=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},ho,co={normal:"menuitem",checkbox:"menuitemcheckbox",radio:"menuitemradio"};function Bi(e,t){let i=co[e.type]?e.type:"normal";t.role=co[i],t.ariaChecked=i==="normal"?null:String(e.checked),t.ariaDisabled=e.disabled?"true":null,t.ariaKeyShortcuts=e.keyshortcuts||null;let n=e[Ft];t.ariaHasPopup=n?"menu":null,t.ariaExpanded=n?String(n.open):null,t.ariaControlsElements=n?[n.menu]:null,n?.open?t.states.add("expanded"):t.states.delete("expanded")}var tn=Symbol("minnow.barPlacement"),si=Symbol("minnow.submenuLink"),Ft=Symbol("minnow.submenuState"),q=class extends m{static{this.styles=va}[(ho=Ft,tn)](e){let t=this.internals.states;e?t.add("in-bar"):t.delete("in-bar"),e==="row"?t.add("in-row"):t.delete("in-row")}[si](e){let t=this[Ft];t?.menu===e?.menu&&t?.open===e?.open||(this[Ft]=e,Bi(this,this.internals),this.requestUpdate())}constructor(){super(),this.internals=this.attachInternals(),this.type="normal",this.checked=!1,this.disabled=!1,this.value="",this.keyshortcuts="",this[ho]=null,Bi(this,this.internals)}willUpdate(e){super.willUpdate(e),Bi(this,this.internals)}render(){let e=this.type==="checkbox"||this.type==="radio";return u`
      <div part="base">
        ${e?u`<span part="check" aria-hidden="true">
                ${this.checked?u`<svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        ${this.type==="radio"?k`<circle cx="8" cy="8" r="3" fill="currentColor" stroke="none" />`:k`<path
                                d="M3.5 8.5l3 3 6-7"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />`}
                      </svg>`:h}
              </span>`:u`<slot name="start"></slot>`}
        <slot></slot>
        <span part="end" aria-hidden="true"><slot name="end"></slot></span>
        ${this[Ft]?u`<span part="submenu-indicator" aria-hidden="true"
                ><svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M6 3.5l4.5 4.5L6 12.5" /></svg
              ></span>`:h}
      </div>
    `}};$t([l({reflect:!0,useDefault:!0})],q.prototype,"type",void 0);$t([l({type:Boolean,reflect:!0})],q.prototype,"checked",void 0);$t([l({type:Boolean,reflect:!0})],q.prototype,"disabled",void 0);$t([l()],q.prototype,"value",void 0);$t([l()],q.prototype,"keyshortcuts",void 0);q=$t([f("minnow-menu-item")],q);var kr=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function uo(e,t){e.role="group",e.ariaLabel=t||null}var mi=class extends m{static{this.styles=ga}constructor(){super(),this.internals=this.attachInternals(),this.label="",uo(this.internals,this.label)}willUpdate(){uo(this.internals,this.label)}render(){return u`
      <div part="base">
        ${this.label?u`<div part="label" aria-hidden="true">${this.label}</div>`:h}
        <slot></slot>
      </div>
    `}};kr([l()],mi.prototype,"label",void 0);mi=kr([f("minnow-menu-group")],mi);var Tt=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},qe=class extends Te(m){static{this.styles=[zi,or,ba]}static{this.formAssociated=!0}get form(){return this.internals.form}formDisabledCallback(){this.requestUpdate()}get isDisabled(){return this.disabled||this.fieldsetDisabled}constructor(){super(),this.internals=this.attachInternals(),this.fieldsetDisabled=!1,this.disabled=!1,this.variant="default",this.size="m",this.pill=!1,this.typeAhead=new te,this.closingFromOutside=!1,this.restoreFocus=!1,this.keepOpen=!1,this.outsideListening=!1,this.handleOutsidePointerdown=e=>{if(!(!this.open||e.composedPath().includes(this))){this.closingFromOutside=!0;try{this.close(!1)}finally{this.closingFromOutside=!1}}},this.handleFocusout=e=>{if(!this.open)return;let t=e.relatedTarget;if(!(t===null||t===this||this.contains(t))&&!this.renderRoot.contains(t)){this.closingFromOutside=!0;try{this.close(!1)}finally{this.closingFromOutside=!1}}},this.forwardHostClick=e=>{yi(this,e,()=>this.button)},this.handleButtonClick=e=>{Pe(e,()=>{this.isDisabled||(this.open?this.close(!0):this.openAndFocus("first"))})},this.handleButtonKeydown=e=>{if(!(this.isDisabled||this.toolbarOrientation==="vertical"&&(e.key==="ArrowUp"||e.key==="ArrowDown")))switch(e.key){case"ArrowDown":e.preventDefault(),this.openAndFocus("first");return;case"ArrowUp":e.preventDefault(),this.openAndFocus("last");return;case"Escape":if(!this.open)return;e.preventDefault(),e.stopPropagation(),this.close(!0);return}},this.toolbarOrientation=void 0,this.handleMenuKeydown=e=>{let t=this.items,i=xe(),n=t.findIndex(s=>s===i||s.contains(i)),o=t[n];if(e.altKey||e.ctrlKey||e.metaKey)return;let r=ui(e.key,n,t.length,{orientation:"vertical"});if(r>=0){e.preventDefault(),this.focusItem(r);return}switch(e.key){case"Enter":e.preventDefault(),o&&o.click();return;case" ":if(e.preventDefault(),!o)return;this.keepOpen=o.type==="checkbox"||o.type==="radio";try{o.click()}finally{this.keepOpen=!1}return;case"Escape":e.preventDefault(),e.stopPropagation(),this.close(!0);return;case"Tab":this.button?.focus(),this.close(!1);return}if(te.isTypeAheadKey(e)){let s=this.typeAhead.type(e.key,t.map(yr),n);s>=0&&this.focusItem(s)}},this.handleMenuMousedown=e=>{e.preventDefault()},this.handleItemClickCapture=e=>{let t=this.itemFromEvent(e);if(t){if(t.disabled||!this.open){e.stopImmediatePropagation(),e.preventDefault();return}xr(this,t,this.items,this,e),this.keepOpen||this.close(!1)}},this.addEventListener("click",this.handleItemClickCapture,{capture:!0}),this.addEventListener("click",this.forwardHostClick,{capture:!0}),this.addEventListener("focusout",this.handleFocusout)}get items(){return[...this.querySelectorAll("minnow-menu-item")].filter(e=>!e.hidden&&e.closest("minnow-menu-button")===this)}get button(){return this.renderRoot?.querySelector('[part="base"]')??null}focus(e){this.button?.focus(e)}get menu(){return this.renderRoot?.querySelector('[part="menu"]')??null}[E](){return this.button}willUpdate(e){if(super.willUpdate(e),this.fieldsetDisabled=tr(this),this.open&&this.isDisabled&&(this.open=!1),e.has("open")&&!this.open){let t=xe();this.restoreFocus=!this.closingFromOutside&&t!==null&&this.items.some(i=>i===t||i.contains(t)),this.typeAhead.reset(),this.removeOutsideListener()}}updated(e){if(super.updated(e),this.syncPopover(),this.open){for(let t of this.items)t.setAttribute("tabindex","-1");this.addOutsideListener()}this.restoreFocus&&(this.restoreFocus=!1,this.button?.focus())}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.syncPopover()}disconnectedCallback(){super.disconnectedCallback(),this.removeOutsideListener(),this.typeAhead.reset()}openAndFocus(e){if(this.isDisabled||!this.open&&!this.requestOpen(!0))return;let t=this.items;this.focusItem(e==="first"?0:t.length-1)}close(e){return this.requestOpen(!1,e)}focusItem(e){let t=this.items[e];t&&(t.setAttribute("tabindex","-1"),t.focus())}addOutsideListener(){this.outsideListening||(this.outsideListening=!0,document.addEventListener("pointerdown",this.handleOutsidePointerdown,!0))}removeOutsideListener(){this.outsideListening&&(this.outsideListening=!1,document.removeEventListener("pointerdown",this.handleOutsidePointerdown,!0))}[J](e){return this.toolbarOrientation=e.orientation,{keeps:()=>this.open,leave:()=>{this.toolbarOrientation=void 0}}}itemFromEvent(e){for(let t of e.composedPath()){if(t===this)return null;if(t instanceof Element&&t.localName==="minnow-menu-item"){let i=t;return this.items.includes(i)?i:null}}return null}syncPopover(){let e=this.menu,t=this.button;!e||!t||(this.open&&this.isConnected?ki(e,t):_i(e))}render(){return u`
      <button
        part="base"
        id="button"
        type="button"
        aria-haspopup="menu"
        aria-expanded=${this.open?"true":"false"}
        aria-controls="menu"
        aria-label=${this.label||h}
        ?disabled=${this.isDisabled}
        @click=${this.handleButtonClick}
        @keydown=${this.handleButtonKeydown}
      >
        <slot name="button"></slot>
        <svg
          part="indicator"
          aria-hidden="true"
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        >
          <path d="M4 6l4 4 4-4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </button>
      <div
        part="menu"
        id="menu"
        role="menu"
        aria-labelledby="button"
        popover="manual"
        data-placement="block-end"
        data-align="start"
        data-match-anchor-width
        data-scroll
        @keydown=${this.handleMenuKeydown}
        @mousedown=${this.handleMenuMousedown}
      >
        <slot></slot>
      </div>
    `}};Tt([l({type:Boolean,reflect:!0})],qe.prototype,"disabled",void 0);Tt([l()],qe.prototype,"label",void 0);Tt([l({reflect:!0,useDefault:!0,converter:Z("minnow-menu-button",rr,"default")})],qe.prototype,"variant",void 0);Tt([l({reflect:!0,useDefault:!0,converter:Z("minnow-menu-button",sr,"m","size")})],qe.prototype,"size",void 0);Tt([l({type:Boolean,reflect:!0})],qe.prototype,"pill",void 0);qe=Tt([f("minnow-menu-button")],qe);var fa=v`
  :host {
    --_minnow-alert-tone-bg: var(--minnow-color-info-bg);
    --_minnow-alert-tone-fg: var(--minnow-color-info-fg);
    --_minnow-alert-tone-border: var(--minnow-color-info-border);
    --_minnow-alert-tone-icon: var(--minnow-color-info-icon);
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  :host([variant='success']) {
    --_minnow-alert-tone-bg: var(--minnow-color-success-bg);
    --_minnow-alert-tone-fg: var(--minnow-color-success-fg);
    --_minnow-alert-tone-border: var(--minnow-color-success-border);
    --_minnow-alert-tone-icon: var(--minnow-color-success-icon);
  }

  :host([variant='warning']) {
    --_minnow-alert-tone-bg: var(--minnow-color-warning-bg);
    --_minnow-alert-tone-fg: var(--minnow-color-warning-fg);
    --_minnow-alert-tone-border: var(--minnow-color-warning-border);
    --_minnow-alert-tone-icon: var(--minnow-color-warning-icon);
  }

  :host([variant='danger']) {
    --_minnow-alert-tone-bg: var(--minnow-color-danger-bg);
    --_minnow-alert-tone-fg: var(--minnow-color-danger-fg);
    --_minnow-alert-tone-border: var(--minnow-color-danger-border);
    --_minnow-alert-tone-icon: var(--minnow-color-danger-icon);
  }

  [part='base'] {
    display: flex;
    align-items: flex-start;
    gap: var(--minnow-alert-gap, var(--minnow-space-3));
    box-sizing: border-box;
    padding: var(--minnow-alert-padding, var(--minnow-space-4));
    border: var(--minnow-border-width) solid
      var(--minnow-alert-border-color, var(--_minnow-alert-tone-border));
    border-radius: var(--minnow-alert-radius, var(--minnow-radius-panel));
    background-color: var(--minnow-alert-bg, var(--_minnow-alert-tone-bg));
    color: var(--minnow-alert-fg, var(--_minnow-alert-tone-fg));
  }

  /* The icon sits on the first line of text: its box is one line tall. */
  [part='icon'] {
    display: inline-grid;
    place-items: center;
    flex: none;
    block-size: 1lh;
    color: var(--minnow-alert-icon-color, var(--_minnow-alert-tone-icon));
  }

  [part='icon'] svg,
  [part='icon'] ::slotted(svg) {
    display: block;
    inline-size: var(--minnow-control-size);
    block-size: var(--minnow-control-size);
  }

  [part='content'] {
    flex: 1 1 auto;
    min-inline-size: var(--minnow-space-0);
  }

  [part='content'][hidden],
  [part='heading'][hidden] {
    display: none;
  }

  [part='heading'] {
    font-weight: var(--minnow-font-weight-strong);
  }

  @media (forced-colors: active) {
    :host {
      --minnow-alert-border-color: CanvasText;
      --minnow-alert-icon-color: CanvasText;
    }
  }
`,Jt=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},_r=["info","success","warning","danger"],wa={info:k`<circle cx="8" cy="8" r="6.25" /><path d="M8 7.25v4" /><circle cx="8" cy="4.75" r="0.75" fill="currentColor" stroke="none" />`,success:k`<circle cx="8" cy="8" r="6.25" /><path d="M5.25 8.25l1.75 1.75 3.75-4" />`,warning:k`<path d="M8 2.25l6.25 11H1.75z" stroke-linejoin="round" /><path d="M8 6.5v3" /><circle cx="8" cy="11.5" r="0.75" fill="currentColor" stroke="none" />`,danger:k`<path d="M5.5 1.75h5l3.75 3.75v5l-3.75 3.75h-5L1.75 10.5v-5z" stroke-linejoin="round" /><path d="M6 6l4 4M10 6l-4 4" />`};function po(e,t){e.role=t?"status":"alert"}var it=class extends m{static{this.styles=fa}constructor(){super(),this.internals=this.attachInternals(),this.variant="info",this.polite=!1,this.hasHeading=!1,this.concealed=!1,this.revealId=0,this.handleHeadingChange=e=>{let t=e.target;this.hasHeading=t.assignedNodes({flatten:!0}).some(i=>i.nodeType===Node.ELEMENT_NODE||i.textContent?.trim())},po(this.internals,this.polite)}connectedCallback(){super.connectedCallback(),document.readyState!=="loading"&&this.reveal()}disconnectedCallback(){super.disconnectedCallback(),this.revealId++,this.concealed=!1}announce(){this.isConnected&&this.reveal()}reveal(){let e=++this.revealId;this.concealed=!0,requestAnimationFrame(()=>{requestAnimationFrame(()=>{e===this.revealId&&(this.concealed=!1)})})}willUpdate(e){super.willUpdate(e),e.has("polite")&&po(this.internals,this.polite)}render(){let e=wn(_r,this.variant,"info");return u`
      <div part="base">
        <span part="icon" aria-hidden="true">
          <slot name="icon">
            <svg
              viewBox="0 0 16 16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.5"
              stroke-linecap="round"
            >
              ${wa[e]}
            </svg>
          </slot>
        </span>
        <div part="content" ?hidden=${this.concealed}>
          <div part="heading" ?hidden=${!this.hasHeading}>
            <slot name="heading" @slotchange=${this.handleHeadingChange}></slot>
          </div>
          <div part="message"><slot></slot></div>
        </div>
      </div>
    `}};Jt([l({reflect:!0,converter:Z("minnow-alert",_r,"info")})],it.prototype,"variant",void 0);Jt([l({type:Boolean,reflect:!0})],it.prototype,"polite",void 0);Jt([_()],it.prototype,"hasHeading",void 0);Jt([_()],it.prototype,"concealed",void 0);it=Jt([f("minnow-alert")],it);var ya=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},nn=class extends Be{get dialogRole(){return"alertdialog"}get describedByBody(){return!0}get initialFocusSlots(){return["footer",""]}};nn=ya([f("minnow-alert-dialog")],nn);var xa=v`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='list'] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    margin: var(--minnow-space-0);
    padding: var(--minnow-space-0);
    list-style: none;
  }

  [part~='item'] {
    display: inline-flex;
    align-items: center;
  }

  [part='separator'] {
    flex: none;
    box-sizing: border-box;
    inline-size: var(--minnow-breadcrumb-separator-size, var(--minnow-space-2));
    block-size: var(--minnow-breadcrumb-separator-size, var(--minnow-space-2));
    margin-inline: var(--minnow-breadcrumb-gap, var(--minnow-space-2));
    border-block-start: var(--minnow-border-width) solid
      var(--minnow-breadcrumb-separator-color, var(--minnow-color-text-subtle));
    border-inline-end: var(--minnow-border-width) solid
      var(--minnow-breadcrumb-separator-color, var(--minnow-color-text-subtle));
    transform: rotate(45deg);
  }

  :host(:dir(rtl)) [part='separator'] {
    transform: rotate(-45deg);
  }

  @media (forced-colors: active) {
    :host {
      --minnow-breadcrumb-separator-color: CanvasText;
      --minnow-breadcrumb-link-color: LinkText;
      --minnow-breadcrumb-current-color: CanvasText;
    }
  }
`,ka=v`
  :host {
    display: inline-flex;
    align-items: center;
  }

  :host([hidden]) {
    display: none;
  }

  [part='link']:focus:not(:focus-visible) {
    outline-style: none;
  }

  [part='link'] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-inline-size: var(--minnow-target-size-min);
    min-block-size: var(--minnow-target-size-min);
    border-radius: var(--minnow-radius-control);
    color: var(--minnow-breadcrumb-link-color, var(--minnow-color-text));
    text-decoration-line: none;
    transition-property: color;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  @media (hover: hover) {
    [part='link']:hover {
      text-decoration-line: underline;
    }
  }

  [part='link']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-focus-ring-width);
    outline-color: var(--minnow-breadcrumb-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-focus-ring-offset);
  }

  /* The current page: a link marked current, or a text crumb. */
  [aria-current],
  [part='text'] {
    color: var(--minnow-breadcrumb-current-color, var(--minnow-color-text-subtle));
  }
`,Si=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},zr=Symbol("minnow.breadcrumb.setImpliedCurrent"),nt=class extends m{constructor(){super(...arguments),this.current=!1,this.impliedCurrent=!1}static{this.styles=ka}[zr](e){this.impliedCurrent=e}render(){let e=this.current||this.impliedCurrent?"page":h;return this.href!==void 0&&this.href!==null?u`<a part="link" href=${this.href} aria-current=${e}><slot></slot></a>`:u`<span part="text" aria-current=${e}><slot></slot></span>`}};Si([l()],nt.prototype,"href",void 0);Si([l({type:Boolean,reflect:!0})],nt.prototype,"current",void 0);Si([_()],nt.prototype,"impliedCurrent",void 0);nt=Si([f("minnow-breadcrumb-item")],nt);var An=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},mo=e=>`crumb-${e}`,Kt=class extends m{constructor(){super(...arguments),this.localize=new A(this),this.count=0,this.observer=new MutationObserver(()=>this.requestUpdate())}static{this.styles=xa}connectedCallback(){super.connectedCallback(),customElements.upgrade(this),this.observer.observe(this,{childList:!0,attributes:!0,subtree:!0,attributeFilter:["current","slot"]}),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}get items(){return[...this.children].filter(e=>e instanceof nt)}willUpdate(){let e=this.items;e.forEach((i,n)=>{let o=mo(n);i.slot!==o&&(i.slot=o)}),this.count=e.length;let t=e.some(i=>i.current);e.forEach((i,n)=>i[zr](!t&&n===e.length-1)),this.observer.takeRecords()}render(){let e=Array.from({length:this.count},(t,i)=>i);return u`
      <nav part="base" aria-label=${(this.label??this.localize.term("breadcrumb"))||h}>
        <ol part="list">
          ${e.map(t=>u`<li part="item">
                ${t>0?u`<span part="separator" aria-hidden="true"></span>`:h}
                <slot name=${mo(t)}></slot>
              </li>`)}
        </ol>
      </nav>
    `}};An([l()],Kt.prototype,"label",void 0);An([_()],Kt.prototype,"count",void 0);Kt=An([f("minnow-breadcrumb")],Kt);var _a=v`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    position: relative;
    display: grid;
    /* The value text takes at most 40% of the width and wraps, so a long text never squeezes
       the bar (found in Stage 8); a layout proportion, not a theme value. */
    grid-template-columns: 1fr fit-content(40%);
    align-items: center;
    column-gap: var(--minnow-meter-gap, var(--minnow-space-2));
    row-gap: var(--minnow-meter-gap, var(--minnow-space-1));
  }

  [part='label'] {
    grid-column: 1 / -1;
    font-weight: var(--minnow-font-weight-medium);
  }

  [part='label'][hidden] {
    display: none;
  }

  [part='track'] {
    box-sizing: border-box;
    /* A drawn bar has no width of its own; without this, a meter in a shrink-to-fit container
       (a flex row, a centered canvas) collapsed to its label's width (found in Stage 8). */
    min-inline-size: var(--minnow-meter-min-inline-size, var(--minnow-size-meter));
    block-size: var(--minnow-meter-block-size, var(--minnow-space-2));
    overflow: hidden;
    border: var(--minnow-border-width) solid
      var(--minnow-meter-track-border, var(--minnow-color-border));
    border-radius: var(--minnow-meter-radius, var(--minnow-radius-full));
    background-color: var(--minnow-meter-track-bg, var(--minnow-color-surface-hover));
  }

  [part~='fill'] {
    block-size: 100%;
    background-color: var(--minnow-meter-fill, var(--minnow-color-text));
    transition-property: inline-size, background-color;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  [part~='fill-good'] {
    background-color: var(--minnow-meter-fill-good, var(--minnow-color-success-border));
  }

  [part~='fill-fair'] {
    background-color: var(--minnow-meter-fill-fair, var(--minnow-color-warning-border));
  }

  [part~='fill-poor'] {
    background-color: var(--minnow-meter-fill-poor, var(--minnow-color-danger-border));
  }

  [part='value'] {
    font-variant-numeric: tabular-nums;
  }

  /* The native meter stays in the accessibility tree but out of sight (decision B); the same
     technique as Copy Button's status region. */
  [part='native'] {
    appearance: none;
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    margin: var(--minnow-space-0);
    padding: var(--minnow-space-0);
    border: none;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* hide-label: the label stays the accessible name but isn't shown (CLAUDE.md section 6, Labels).
     1px is part of the visually-hidden technique, not a theme value (as Copy Button's status). */
  :host([hide-label]) [part='label'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  @media (forced-colors: active) {
    :host {
      --minnow-meter-track-border: CanvasText;
      --minnow-meter-fill: CanvasText;
      --minnow-meter-fill-good: CanvasText;
      --minnow-meter-fill-fair: CanvasText;
      --minnow-meter-fill-poor: CanvasText;
    }

    [part~='fill'] {
      forced-color-adjust: none;
    }
  }
`,le=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},j=class extends m{constructor(){super(...arguments),this.value=0,this.min=0,this.max=1,this.hideLabel=!1,this.hasLabel=!1,this.handleLabelChange=()=>{this.requestUpdate()}}static{this.styles=_a}willUpdate(){this.hasLabel=[...this.children].some(e=>e.slot==="label")}get range(){let e=Number.isFinite(this.min)?this.min:0,t=Number.isFinite(this.max)?Math.max(this.max,e):Math.max(1,e),i=Number.isFinite(this.value)?this.value:0;return{min:e,max:t,value:Math.min(Math.max(i,e),t)}}get region(){if(this.low===void 0&&this.high===void 0&&this.optimum===void 0)return"none";let{min:e,max:t,value:i}=this.range,n=a=>a!==void 0&&Number.isFinite(a)?a:void 0,o=Math.min(Math.max(n(this.low)??e,e),t),r=Math.min(Math.max(n(this.high)??t,o),t),s=Math.min(Math.max(n(this.optimum)??(e+t)/2,e),t);return s<o?i<=o?"good":i<=r?"fair":"poor":s>r?i>=r?"good":i>=o?"fair":"poor":i>=o&&i<=r?"good":"fair"}get percent(){let{min:e,max:t,value:i}=this.range;return t>e?(i-e)/(t-e)*100:0}render(){let{min:e,max:t,value:i}=this.range,n=this.hasLabel||!!this.label;return u`
      <div part="base">
        <span part="label" id="label" ?hidden=${!n}
          ><slot name="label" @slotchange=${this.handleLabelChange}>${this.label??""}</slot></span
        >
        <meter
          part="native"
          .value=${i}
          min=${e}
          max=${t}
          low=${this.low??h}
          high=${this.high??h}
          optimum=${this.optimum??h}
          aria-labelledby=${n?"label":h}
          aria-valuetext=${this.valueText||h}
        ></meter>
        <div part="track" aria-hidden="true">
          <div
            part="fill ${this.region==="none"?"":`fill-${this.region}`}"
            style="inline-size: ${this.percent}%"
          ></div>
        </div>
        ${this.valueText?u`<span part="value" aria-hidden="true">${this.valueText}</span>`:h}
      </div>
    `}};le([l({type:Number})],j.prototype,"value",void 0);le([l({type:Number})],j.prototype,"min",void 0);le([l({type:Number})],j.prototype,"max",void 0);le([l({type:Number})],j.prototype,"low",void 0);le([l({type:Number})],j.prototype,"high",void 0);le([l({type:Number})],j.prototype,"optimum",void 0);le([l()],j.prototype,"label",void 0);le([l({type:Boolean,reflect:!0,attribute:"hide-label"})],j.prototype,"hideLabel",void 0);le([l({attribute:"value-text"})],j.prototype,"valueText",void 0);le([_()],j.prototype,"hasLabel",void 0);j=le([f("minnow-meter")],j);var za=v`
  :host {
    --_fill: var(--minnow-progress-fill, var(--minnow-color-action-bg));
    --_track-bg: var(--minnow-progress-track-bg, var(--minnow-color-surface-hover));
    --_track-border: var(--minnow-progress-track-border, var(--minnow-color-border));
    --_ring-track: var(--_track-bg);
    --_ring-size: var(--minnow-progress-ring-size, var(--minnow-control-size));
    --_ring-width: var(--minnow-progress-ring-width, var(--minnow-border-width-strong));
    --_duration: var(--minnow-progress-duration, var(--minnow-motion-duration-loop));
    /* +1 sweeps toward the right; -1 in right-to-left, so the segment leaves the inline start. */
    --_dir: 1;
    display: block;
  }

  :host(:dir(rtl)) {
    --_dir: -1;
  }

  :host([shape='ring']) {
    display: inline-block;
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    position: relative;
    display: grid;
    /* As Meter: the value text takes at most 40% of the width and wraps; a layout proportion. */
    grid-template-columns: 1fr fit-content(40%);
    align-items: center;
    column-gap: var(--minnow-progress-gap, var(--minnow-space-2));
    row-gap: var(--minnow-progress-gap, var(--minnow-space-1));
  }

  [part='label'] {
    grid-column: 1 / -1;
    font-weight: var(--minnow-font-weight-medium);
  }

  :host([shape='ring']) [part='base'] {
    display: flex;
    align-items: center;
    gap: var(--minnow-progress-gap, var(--minnow-space-2));
  }

  /* Ring: the indicator first, then the label and the value text beside it. */
  :host([shape='ring']) .ring {
    order: -1;
  }

  [part='label'][hidden] {
    display: none;
  }

  /* ------------------------------------------------------------ bar */

  [part='track'] {
    box-sizing: border-box;
    position: relative;
    /* As Meter: a drawn bar has no width of its own, so it would collapse in a shrink-to-fit box. */
    min-inline-size: var(--minnow-progress-min-inline-size, var(--minnow-size-meter));
    block-size: var(--minnow-progress-block-size, var(--minnow-space-2));
    overflow: hidden;
    border: var(--minnow-border-width) solid var(--_track-border);
    border-radius: var(--minnow-progress-radius, var(--minnow-radius-full));
    background-color: var(--_track-bg);
  }

  div[part='fill'] {
    block-size: 100%;
    inline-size: calc(var(--_value, 0) * 1%);
    background-color: var(--_fill);
    transition-property: inline-size;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  /* Indeterminate: a segment, 40% of the track, sweeps from just before the inline start to
     just past the end (translate percentages are the segment's own width: 100% / 40% = 250%). */
  :host(:state(indeterminate)) div[part='fill'] {
    inline-size: 40%;
    border-radius: inherit;
    transition: none;
    animation: minnow-progress-sweep var(--_duration) linear infinite;
  }

  @keyframes minnow-progress-sweep {
    from {
      translate: calc(var(--_dir) * -100%) 0;
    }
    to {
      translate: calc(var(--_dir) * 250%) 0;
    }
  }

  /* ----------------------------------------------------------- ring */

  .ring {
    display: block;
    flex: none;
    inline-size: var(--_ring-size);
    block-size: var(--_ring-size);
    /* The fill starts at the top. */
    rotate: -90deg;
    overflow: visible;
  }

  /* Right-to-left: the fill runs counter-clockwise from the top. */
  :host(:dir(rtl)) .ring {
    scale: -1 1;
    rotate: 90deg;
  }

  circle {
    cx: 50%;
    cy: 50%;
    /* 50% is half the side of a square box (the normalized diagonal); inset by half a stroke. */
    r: calc(50% - var(--_ring-width) / 2);
    fill: none;
    stroke-width: var(--_ring-width);
  }

  circle[part='track'] {
    stroke: var(--_ring-track);
  }

  circle[part='fill'] {
    stroke: var(--_fill);
    stroke-linecap: round;
    stroke-dasharray: calc(var(--_value, 0) * 1px) 100px;
    transition-property: stroke-dasharray;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  /* At 0 the round cap would still draw a dot, so the fill shows only above 0 (any value above 0
     gives 1). */
  circle[part='fill'] {
    stroke-opacity: clamp(0, var(--_value, 0) * 1000, 1);
  }

  :host(:state(indeterminate)) circle[part='fill'] {
    stroke-dasharray: 25px 100px;
    stroke-opacity: 1;
    transition: none;
  }

  :host(:state(indeterminate)) .ring {
    animation: minnow-progress-turn var(--_duration) linear infinite;
  }

  :host(:state(indeterminate):dir(rtl)) .ring {
    animation-direction: reverse;
  }

  @keyframes minnow-progress-turn {
    from {
      rotate: -90deg;
    }
    to {
      rotate: 270deg;
    }
  }

  [part='value'] {
    font-variant-numeric: tabular-nums;
  }

  /* --------------------------------------------------------- hidden */

  /* The native progress bar stays in the accessibility tree but out of sight (decision B), with
     Meter's rule for native controls (CLAUDE.md section 5); 1px is part of the technique. */
  [part='native'] {
    appearance: none;
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    margin: var(--minnow-space-0);
    padding: var(--minnow-space-0);
    border: none;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* hide-label: the label stays the accessible name but isn't shown (CLAUDE.md section 6, Labels). */
  :host([hide-label]) [part='label'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* Reduced motion (decision H): nothing moves; the segment and the arc stay at the inline start
     (the ring's at the top) and fade in and out. */
  @media (prefers-reduced-motion: reduce) {
    :host(:state(indeterminate)) div[part='fill'],
    :host(:state(indeterminate)) .ring {
      translate: none;
      animation: minnow-progress-fade var(--_duration) ease-in-out infinite alternate;
    }

    :host(:state(indeterminate):dir(rtl)) .ring {
      animation-direction: alternate;
    }
  }

  @keyframes minnow-progress-fade {
    from {
      opacity: 1;
    }
    to {
      opacity: 0.4;
    }
  }

  @media (forced-colors: active) {
    :host {
      --_track-border: CanvasText;
      --_fill: CanvasText;
      --_ring-track: GrayText;
    }

    div[part='fill'],
    .ring {
      forced-color-adjust: none;
    }
  }
`,je=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},Cr=["bar","ring"],bo=!1,Ca={fromAttribute(e){return e===null?"bar":Cr.includes(e)?e:(bo||(bo=!0,console.warn(`<minnow-progress>: unknown shape "${e}". Use "bar", "ring"; showing "bar".`)),"bar")},toAttribute:e=>e},Sa={fromAttribute:e=>e===null?void 0:Number(e)},ce=class extends m{constructor(){super(...arguments),this.internals=this.attachInternals(),this.localize=new A(this),this.max=1,this.shape="bar",this.hideLabel=!1,this.hasLabel=!1,this.handleLabelChange=()=>{this.requestUpdate()}}static{this.styles=za}get indeterminate(){return this.value===void 0||this.value===null}get range(){let e=Number.isFinite(this.max)&&this.max>0?this.max:1,t=Number.isFinite(this.value)?this.value:0;return{max:e,value:Math.min(Math.max(t,0),e)}}get percent(){let{max:e,value:t}=this.range;return t/e*100}willUpdate(){this.hasLabel=[...this.children].some(e=>e.slot==="label"),this.indeterminate?this.internals.states.add("indeterminate"):this.internals.states.delete("indeterminate")}renderIndicator(){let e=this.indeterminate?h:`--_value: ${this.percent}`;return this.shape==="ring"?u`<svg class="ring" aria-hidden="true" style=${e}>
        ${k`<circle part="track" pathLength="100"></circle>
          <circle part="fill" pathLength="100"></circle>`}
      </svg>`:u`<div part="track" aria-hidden="true">
      <div part="fill" style=${e}></div>
    </div>`}render(){let{max:e,value:t}=this.range,i=this.hasLabel||!!this.label;return u`
      <div part="base">
        <span part="label" id="label" ?hidden=${!i}
          ><slot name="label" @slotchange=${this.handleLabelChange}>${this.label??""}</slot></span
        >
        <progress
          part="native"
          value=${this.indeterminate?h:t}
          max=${e}
          aria-labelledby=${i?"label":h}
          aria-label=${i?h:this.localize.term("loading")}
          aria-valuetext=${this.valueText||h}
        ></progress>
        ${this.renderIndicator()}
        ${this.valueText?u`<span part="value" aria-hidden="true">${this.valueText}</span>`:h}
      </div>
    `}};je([l({converter:Sa})],ce.prototype,"value",void 0);je([l({type:Number})],ce.prototype,"max",void 0);je([l({reflect:!0,converter:Ca})],ce.prototype,"shape",void 0);je([l()],ce.prototype,"label",void 0);je([l({type:Boolean,reflect:!0,attribute:"hide-label"})],ce.prototype,"hideLabel",void 0);je([l({attribute:"value-text"})],ce.prototype,"valueText",void 0);je([_()],ce.prototype,"hasLabel",void 0);ce=je([f("minnow-progress")],ce);var Dt=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},On=k`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="8" r="6.25"/><path d="M8 4.75V8.5"/><path d="M8 11.1v.15"/></svg>`,Ue={fromAttribute:e=>e??"",toAttribute:e=>e===""?null:e};function Sr(e){class t extends e{constructor(){super(...arguments),this.required=!1,this.hideLabel=!1,this.error="",this.userValidity=!1,this.authorValidity="",this.hasLabel=!1,this.hasHint=!1,this.handleInvalid=()=>{this.userValidity||(this.userValidity=!0,this.requestUpdate())},this.handleSlotChange=()=>{this.requestUpdate()}}connectedCallback(){super.connectedCallback(),this.addEventListener("invalid",this.handleInvalid)}get describedControl(){return null}get validationSuppressed(){return this.isDisabled}extraDescription(){return[]}setCustomValidity(n){this.authorValidity=String(n),super.setCustomValidity(this.error||this.authorValidity)}formResetCallback(){super.formResetCallback(),this.userValidity=!1}willUpdate(n){super.willUpdate(n);let o=r=>[...this.children].some(s=>s.getAttribute("slot")===r);this.hasLabel=o("label"),this.hasHint=o("hint")||!!this.hint,n.has("error")&&super.setCustomValidity(this.error||this.authorValidity)}get shownError(){return this.error?this.error:!this.userValidity||this.validationSuppressed?"":this.internals.validationMessage}updated(n){super.updated(n);let o=this.describedControl;if(!o)return;let r=this.shownError,s=this.renderRoot.querySelector('[part="error"]'),a=this.renderRoot.querySelector('[part="error"] [data-text]');s&&a&&a.textContent!==r&&(a.textContent=r,s.hidden=!r);let d=r!=="";o.setAttribute("aria-invalid",String(d)),this.internals.ariaInvalid=String(d),this.setCustomState("user-invalid",d),this.syncDescription(o,s&&r?s:null)}syncDescription(n,o){let r=this.renderRoot.querySelector('[part="hint"]'),s=this.extraDescription(),a=[r,...s.map(([w])=>w),this.renderRoot.querySelector('[part="error"]')],d=[this.hasHint?r:null,...s.map(([w,b])=>b?w:null),o].filter(w=>w!==null),c=(n.ariaDescribedByElements??[]).filter(w=>!a.includes(w)),g=[...d,...c],p=n.ariaDescribedByElements??[];(g.length!==p.length||g.some((w,b)=>w!==p[b]))&&(n.ariaDescribedByElements=g.length?g:null)}renderError(){return u`<div part="error" hidden>
        <span part="error-icon" aria-hidden="true">${On}</span><span data-text></span>
      </div>`}}return Dt([l({type:Boolean,reflect:!0})],t.prototype,"required",void 0),Dt([l()],t.prototype,"label",void 0),Dt([l()],t.prototype,"hint",void 0),Dt([l({type:Boolean,reflect:!0,attribute:"hide-label"})],t.prototype,"hideLabel",void 0),Dt([l({converter:Ue,reflect:!0})],t.prototype,"error",void 0),t}var ji=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},on=Symbol("minnow.blocksImplicitSubmission");function Rn(e,t){window.addEventListener("keydown",i=>{i===e&&!i.defaultPrevented&&t()},{once:!0})}function Ln(e){let t=n=>n.form===e,i=[...e.ownerDocument.querySelectorAll('button, input[type="submit" i], input[type="image" i], minnow-button')].find(n=>t(n)?n instanceof HTMLButtonElement?n.type==="submit":n instanceof HTMLInputElement?!0:n.getAttribute("type")==="submit":!1);return i?(i.disabled===!0||i.matches(":disabled")||i.click(),!0):!1}function $i(e){class t extends Sr(e){constructor(){super(...arguments),this.readOnly=!1,this.placeholder="",this.autocomplete="",this.hasStart=!1,this.hasEnd=!1,this.handleFieldPointerdown=n=>{let o=this.nativeField;if(!o||this.isDisabled||n.button!==0)return;let r=n.currentTarget;n.composedPath().some(s=>s instanceof HTMLElement&&s!==r&&s.matches("input, button, a[href], select, textarea, [tabindex], [contenteditable]"))||(n.preventDefault(),o.focus())},this.keepFocus=n=>{n.button===0&&this.shadowRoot?.activeElement===this.nativeField&&n.preventDefault()}}get[on](){return!0}get nativeField(){return this.renderRoot?.querySelector('[part="input"]')??null}get fieldInput(){let n=this.nativeField;return n instanceof HTMLInputElement?n:null}get describedControl(){return this.nativeField}get validationSuppressed(){return super.validationSuppressed||this.readOnly}willUpdate(n){super.willUpdate(n);let o=r=>[...this.children].some(s=>s.getAttribute("slot")===r);this.hasStart=o("start"),this.hasEnd=o("end")}handleFieldEnter(n){return n.key!=="Enter"||n.isComposing||n.repeat?!1:(Rn(n,()=>this.implicitSubmit()),!0)}implicitSubmit(){let n=this.form;!n||Ln(n)||[...n.elements].filter(o=>o[on]===!0||o instanceof HTMLInputElement&&/^(text|search|url|tel|email|password|date|month|week|time|datetime-local|number)$/.test(o.type)).length===1&&n.requestSubmit()}}return ji([l({type:Boolean,reflect:!0,attribute:"readonly"})],t.prototype,"readOnly",void 0),ji([l({converter:Ue,reflect:!0})],t.prototype,"placeholder",void 0),ji([l({converter:Ue,reflect:!0})],t.prototype,"autocomplete",void 0),t}var Ti=v`
  :host {
    display: block;
    --_field-edge-block-start: var(--_border-width);
    --_field-edge-inline: var(--_border-width);
    --_field-edge-block-end: var(--_border-width);
    --_field-bg: var(--_bg);
    --_field-radius-start: var(--_radius);
    --_field-radius-end: var(--_radius);
    --_field-padding-inline: var(--_padding-inline);
  }

  :host([hidden]) {
    display: none;
  }

  /* Two attribute selectors, so a part's own display rule never shows a hidden part. */
  [part][hidden] {
    display: none;
  }

  [part='base'] {
    display: flex;
    flex-direction: column;
    gap: var(--_gap);
    color: var(--_fg);
  }

  [part='label'] {
    align-self: start;
    cursor: default;
    font-weight: var(--minnow-font-weight-medium);
  }

  /* hide-label: the label stays the accessible name but isn't shown (CLAUDE.md section 6, Labels).
     1px is part of the visually-hidden technique, not a theme value (as Copy Button's status). */
  :host([hide-label]) [part='label'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  [part='field'] {
    display: flex;
    align-items: center;
    gap: var(--_gap);
    box-sizing: border-box;
    min-block-size: var(--_control-min-size);
    padding-block: var(--_padding-block);
    padding-inline: var(--_field-padding-inline);
    border-style: solid;
    border-block-start-width: var(--_field-edge-block-start);
    border-inline-width: var(--_field-edge-inline);
    border-block-end-width: var(--_field-edge-block-end);
    border-color: var(--_border-color);
    border-start-start-radius: var(--_field-radius-start);
    border-start-end-radius: var(--_field-radius-start);
    border-end-start-radius: var(--_field-radius-end);
    border-end-end-radius: var(--_field-radius-end);
    background-color: var(--_field-bg);
    cursor: text;
    transition-property: border-color;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  [part='input'] {
    flex: 1;
    min-inline-size: var(--minnow-space-0);
    margin: var(--minnow-space-0);
    padding: var(--minnow-space-0);
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    /* Never below 16px, even if the token is set smaller: Safari on iOS zooms in on smaller
       text when the field takes focus (input.spec.md, Flagged risks). */
    font-size: max(var(--minnow-scale-font-16), var(--_font-size));
    letter-spacing: inherit;
    appearance: none;
  }

  [part='input']::placeholder {
    color: var(--_placeholder-fg);
    opacity: 1;
  }

  /* The field draws the ring instead (below), so the input's own outline is not needed. */
  [part='input']:focus {
    outline: none;
  }

  [part='field']:has([part='input']:focus) {
    outline-style: solid;
    outline-width: var(--_ring-width);
    outline-color: var(--_ring-color);
    outline-offset: var(--_ring-offset);
  }

  [part='start'],
  [part='end'] {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: var(--_gap);
    color: var(--_hint-fg);
  }

  .field-button {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-inline-size: var(--_min-size);
    min-block-size: var(--_min-size);
    margin-block: calc(-1 * var(--minnow-space-1));
    padding: var(--minnow-space-0);
    border: none;
    border-radius: var(--_button-radius, var(--minnow-radius-button));
    background: none;
    color: var(--_hint-fg);
    font: inherit;
    cursor: pointer;
  }

  .field-button svg,
  [part='error-icon'] svg {
    display: block;
    inline-size: var(--_icon-size);
    block-size: var(--_icon-size);
  }

  .field-button:focus-visible {
    outline-style: solid;
    outline-width: var(--_ring-width);
    outline-color: var(--_ring-color);
    outline-offset: var(--minnow-space-0);
  }

  .field-button:focus:not(:focus-visible) {
    outline-style: none;
  }

  @media (hover: hover) {
    :host(:not(:state(disabled)):not([readonly])) [part='field']:hover {
      border-color: var(--_border-color-hover);
    }

    .field-button:not(:disabled):not([aria-disabled='true']):hover {
      background-color: var(--_button-bg-hover);
      color: var(--_fg);
    }
  }

  [part='hint'] {
    color: var(--_hint-fg);
  }

  [part='error'] {
    display: flex;
    align-items: start;
    gap: var(--minnow-space-1);
    color: var(--_error-fg);
  }

  /* The icon sits on the first line of the message. */
  [part='error-icon'] {
    display: inline-flex;
    flex: none;
    margin-block-start: calc((1lh - var(--_icon-size)) / 2);
  }

  :host(:state(user-invalid)) [part='field'] {
    border-color: var(--_border-color-invalid);
  }

  :host([readonly]) [part='field'] {
    background-color: var(--_bg-readonly);
    cursor: default;
  }

  :host(:state(disabled)) [part='field'] {
    border-color: var(--_fg-disabled);
    background-color: var(--_bg-disabled);
    color: var(--_fg-disabled);
    cursor: default;
  }

  :host(:state(disabled)) [part='label'],
  :host(:state(disabled)) [part='hint'],
  :host(:state(disabled)) [part='start'],
  :host(:state(disabled)) [part='end'],
  :host(:state(disabled)) .field-button {
    color: var(--_fg-disabled);
  }

  :host(:state(disabled)) .field-button {
    cursor: default;
  }

  @media (forced-colors: active) {
    :host {
      --_bg: Field;
      --_fg: FieldText;
      --_border-color: ButtonText;
      --_border-color-hover: Highlight;
      --_border-color-invalid: CanvasText;
      --_error-fg: CanvasText;
      --_hint-fg: CanvasText;
      --_placeholder-fg: GrayText;
      --_bg-readonly: Field;
      --_bg-disabled: Field;
      --_fg-disabled: GrayText;
      --_ring-color: Highlight;
      --_button-bg-hover: Field;
    }

    [part='field'] {
      box-shadow: none;
    }
  }
`,$r=v`
  :host([variant='filled']) {
    --_field-edge-block-start: var(--minnow-space-0);
    --_field-edge-inline: var(--minnow-space-0);
    --_field-edge-block-end: var(--_underline-width);
    --_field-bg: var(--_filled-bg);
    --_field-radius-end: var(--minnow-radius-none);
  }

  :host([variant='underlined']) {
    --_field-edge-block-start: var(--minnow-space-0);
    --_field-edge-inline: var(--minnow-space-0);
    --_field-edge-block-end: var(--_underline-width);
    --_field-bg: transparent;
    --_field-radius-start: var(--minnow-radius-none);
    --_field-radius-end: var(--minnow-radius-none);
    --_field-padding-inline: var(--minnow-space-0);
  }

  @media (forced-colors: active) {
    :host([variant='filled']) {
      --_field-bg: Field;
    }
  }
`,$a=v`
  :host {
    --_gap: var(--minnow-input-gap, var(--minnow-space-2));
    --_fg: var(--minnow-input-fg, var(--minnow-color-text));
    --_bg: var(--minnow-input-bg, var(--minnow-color-surface));
    --_bg-readonly: var(--minnow-input-bg-readonly, var(--minnow-color-surface-raised));
    --_bg-disabled: var(--minnow-input-bg-disabled, var(--minnow-color-disabled-bg));
    --_fg-disabled: var(--minnow-input-fg-disabled, var(--minnow-color-disabled-fg));
    --_placeholder-fg: var(--minnow-input-placeholder-fg, var(--minnow-color-text-subtle));
    --_hint-fg: var(--minnow-input-hint-fg, var(--minnow-color-text-subtle));
    --_error-fg: var(--minnow-input-error-fg, var(--minnow-color-danger-icon));
    --_border-width: var(--minnow-input-border-width, var(--minnow-border-width));
    --_border-color: var(--minnow-input-border-color, var(--minnow-color-border));
    --_border-color-hover: var(--minnow-input-border-color-hover, var(--minnow-color-action-bg));
    --_border-color-invalid: var(
      --minnow-input-border-color-invalid,
      var(--minnow-color-danger-border)
    );
    --_radius: var(--minnow-input-radius, var(--minnow-radius-control));
    /* The buttons inside the field (clear, show password, step) are 6px buttons until a theme
       sets the field's own radius; then they follow it. */
    --_button-radius: var(--minnow-input-radius, var(--minnow-radius-button));
    --_padding-inline: var(--minnow-input-padding-inline, var(--minnow-space-3));
    --_padding-block: var(--minnow-input-padding-block, var(--minnow-space-1));
    --_min-size: var(--minnow-input-min-size, var(--minnow-target-size-min));
    --_control-min-size: var(--minnow-input-min-size, var(--minnow-size-control-min));
    --_font-size: var(--minnow-input-font-size, var(--minnow-font-size-md));
    --_icon-size: var(--minnow-input-icon-size, var(--minnow-control-size));
    --_button-bg-hover: var(--minnow-input-button-bg-hover, var(--minnow-color-surface-hover));
    --_ring-color: var(--minnow-input-focus-ring-color, var(--minnow-focus-ring-color));
    --_ring-width: var(--minnow-input-focus-ring-width, var(--minnow-focus-ring-width));
    --_ring-offset: var(--minnow-input-focus-ring-offset, var(--minnow-focus-ring-offset));
    --_filled-bg: var(--minnow-input-filled-bg, var(--minnow-color-surface-raised));
    --_underline-width: var(--minnow-input-underline-width, var(--minnow-border-width-strong));
  }
`,Ta=v`
  /* One clear and one reveal button: the engines' own are hidden (decisions E and F). */
  [part='input']::-webkit-search-cancel-button,
  [part='input']::-webkit-search-decoration {
    appearance: none;
    display: none;
  }

  [part='input']::-ms-reveal,
  [part='input']::-ms-clear {
    display: none;
  }

  [part='clear-button'],
  [part='reveal-button'] {
    margin-inline-end: calc(-1 * var(--minnow-space-1));
  }

  [part='reveal-button'][aria-pressed='true'] {
    color: var(--_fg);
  }
`,Ea=[$a,Ti,$r,Ta],pe=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},Aa=["text","email","url","tel","password","search"];function Oa(e){let t=typeof e=="string"?e.toLowerCase():"";return Aa.includes(t)?t:"text"}var Tr={fromAttribute:e=>{let t=e===null?NaN:Number.parseInt(e,10);return Number.isFinite(t)&&t>=0?t:-1},toAttribute:e=>e>=0?String(e):null},vo=["inputmode","enterkeyhint","spellcheck","autocapitalize","autocorrect"],Ra=k`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>`,La=k`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 8C3.3 4.7 5.6 3 8 3s4.7 1.7 6.5 5c-1.8 3.3-4.1 5-6.5 5S3.3 11.3 1.5 8Z"/><circle cx="8" cy="8" r="2"/></svg>`,W=class extends $i(se(m)){constructor(){super(...arguments),this.typeValue="text",this.defaultValue="",this.valueValue="",this.dirty=!1,this.minLength=-1,this.maxLength=-1,this.pattern="",this.variant="outlined",this.noReveal=!1,this.localize=new A(this),this.revealed=!1,this.handleInput=e=>{let t=e.target;this.valueValue=t.value,this.dirty=!0,this.requestUpdate("value")},this.handleChange=()=>{this.userValidity=!0,this.requestUpdate(),this.dispatchEvent(new Event("change",{bubbles:!0}))},this.pendingSelection=null,this.toggleReveal=()=>{let e=this.input;e&&(this.pendingSelection=[e.selectionStart,e.selectionEnd]),this.revealed=!this.revealed,this.requestUpdate()},this.handleKeydown=e=>{this.handleFieldEnter(e)||e.key==="Escape"&&this.type==="search"&&this.value!==""&&!this.readOnly&&!this.isDisabled&&(e.preventDefault(),this.clear())},this.clear=()=>{let e=this.input;!e||this.value===""||(this.value="",e.value="",e.focus(),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0})))}}static{this.styles=Ea}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}get type(){return this.typeValue}set type(e){let t=this.typeValue;this.typeValue=Oa(e),this.requestUpdate("type",t)}get value(){return this.dirty?this.valueValue:this.defaultValue}set value(e){let t=this.value;this.valueValue=e==null?"":String(e),this.dirty=!0,this.requestUpdate("value",t)}static get observedAttributes(){return[...super.observedAttributes,...vo]}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),vo.includes(e)&&this.requestUpdate()}get input(){return this.fieldInput}[E](){return this.input}select(){this.input?.select()}setSelectionRange(e,t,i){this.input?.setSelectionRange(e,t,i)}setRangeText(e,t,i,n){let o=this.input;o&&(t===void 0||i===void 0?o.setRangeText(e):o.setRangeText(e,t,i,n),this.value=o.value)}get selectionStart(){return this.input?.selectionStart??null}set selectionStart(e){this.input&&(this.input.selectionStart=e)}get selectionEnd(){return this.input?.selectionEnd??null}set selectionEnd(e){this.input&&(this.input.selectionEnd=e)}get selectionDirection(){return this.input?.selectionDirection??null}set selectionDirection(e){this.input&&(this.input.selectionDirection=e)}formResetCallback(){super.formResetCallback(),this.dirty=!1,this.valueValue="",this.revealed=!1,this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&(this.value=e)}formValue(){let e=this.value;return{value:e,state:e}}validationTarget(){let e=this.input;return e?(e.value!==this.value&&(e.value=this.value),e.required=this.required,e.readOnly=this.readOnly,e.disabled=this.isDisabled,this.pattern?e.pattern=this.pattern:e.removeAttribute("pattern"),this.minLength>=0?e.minLength=this.minLength:e.removeAttribute("minlength"),this.maxLength>=0?e.maxLength=this.maxLength:e.removeAttribute("maxlength"),e):null}willUpdate(e){super.willUpdate(e),e.has("type")&&this.type!=="password"&&(this.revealed=!1)}updated(e){super.updated(e);let t=this.input;if(t&&this.pendingSelection){let[i,n]=this.pendingSelection;this.pendingSelection=null,this.shadowRoot?.activeElement===t&&t.setSelectionRange(i,n)}}[J](){return{keeps:({step:e})=>{let t=this.input;return e===0||t!==null&&!kn(t,e)}}}render(){let e=this.isDisabled,t=this.type==="password"&&!this.noReveal,i=this.type==="search"&&this.value!==""&&!e&&!this.readOnly,n=o=>this.getAttribute(o)??h;return u`<div part="base">
      <label part="label" for="input" ?hidden=${!this.hasLabel&&!this.label}>
        <slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot>
      </label>
      <div part="field" @pointerdown=${this.handleFieldPointerdown}>
        <span part="start" ?hidden=${!this.hasStart}>
          <slot name="start" @slotchange=${this.handleSlotChange}></slot>
        </span>
        <input
          part="input"
          id="input"
          type=${t&&this.revealed?"text":this.type}
          .value=${he(this.value)}
          ?disabled=${e}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          minlength=${this.minLength>=0?this.minLength:h}
          maxlength=${this.maxLength>=0?this.maxLength:h}
          pattern=${this.pattern||h}
          placeholder=${this.placeholder||h}
          autocomplete=${this.autocomplete||h}
          inputmode=${n("inputmode")}
          enterkeyhint=${n("enterkeyhint")}
          spellcheck=${n("spellcheck")}
          autocapitalize=${n("autocapitalize")}
          autocorrect=${n("autocorrect")}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @keydown=${this.handleKeydown}
        />
        <span part="end" ?hidden=${!this.hasEnd}>
          <slot name="end" @slotchange=${this.handleSlotChange}></slot>
        </span>
        ${i?u`<button
                part="clear-button"
                class="field-button"
                type="button"
                tabindex="-1"
                aria-label=${this.clearLabel??this.localize.term("clear")}
                @pointerdown=${this.keepFocus}
                @click=${this.clear}
              >
                ${Ra}
              </button>`:h}
        ${t?u`<button
                part="reveal-button"
                class="field-button"
                type="button"
                aria-label=${this.revealLabel??this.localize.term("showPassword")}
                aria-pressed=${String(this.revealed)}
                ?disabled=${e}
                @pointerdown=${this.keepFocus}
                @click=${this.toggleReveal}
              >
                ${La}
              </button>`:h}
      </div>
      <div part="hint" ?hidden=${!this.hasHint}>
        <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
      </div>
      ${this.renderError()}
    </div>`}};pe([l({reflect:!0})],W.prototype,"type",null);pe([l({attribute:"value",converter:Ue,reflect:!0})],W.prototype,"defaultValue",void 0);pe([l({attribute:"minlength",converter:Tr,reflect:!0})],W.prototype,"minLength",void 0);pe([l({attribute:"maxlength",converter:Tr,reflect:!0})],W.prototype,"maxLength",void 0);pe([l({converter:Ue,reflect:!0})],W.prototype,"pattern",void 0);pe([l({reflect:!0,converter:Z("minnow-input",nr,"outlined")})],W.prototype,"variant",void 0);pe([l({type:Boolean,reflect:!0,attribute:"no-reveal"})],W.prototype,"noReveal",void 0);pe([l({attribute:"reveal-label"})],W.prototype,"revealLabel",void 0);pe([l({attribute:"clear-label"})],W.prototype,"clearLabel",void 0);W=pe([f("minnow-input")],W);var Er="important",Da=" !"+Er,Ia=yn(class extends xn{constructor(e){if(super(e),e.type!==De.ATTRIBUTE||e.name!=="style"||e.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(e){return Object.keys(e).reduce((t,i)=>{let n=e[i];return n==null?t:t+`${i=i.includes("-")?i:i.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${n};`},"")}update(e,[t]){let{style:i}=e.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(t)),this.render(t);for(let n of this.ft)t[n]==null&&(this.ft.delete(n),n.includes("-")?i.removeProperty(n):i[n]=null);for(let n in t){let o=t[n];if(o!=null){this.ft.add(n);let r=typeof o=="string"&&o.endsWith(Da);n.includes("-")||r?i.setProperty(n,r?o.slice(0,-11):o,r?Er:""):i[n]=o}}return G}}),Pa=v`
  :host {
    --_gap: var(--minnow-textarea-gap, var(--minnow-space-2));
    --_fg: var(--minnow-textarea-fg, var(--minnow-color-text));
    --_bg: var(--minnow-textarea-bg, var(--minnow-color-surface));
    --_bg-readonly: var(--minnow-textarea-bg-readonly, var(--minnow-color-surface-raised));
    --_bg-disabled: var(--minnow-textarea-bg-disabled, var(--minnow-color-disabled-bg));
    --_fg-disabled: var(--minnow-textarea-fg-disabled, var(--minnow-color-disabled-fg));
    --_placeholder-fg: var(--minnow-textarea-placeholder-fg, var(--minnow-color-text-subtle));
    --_hint-fg: var(--minnow-textarea-hint-fg, var(--minnow-color-text-subtle));
    --_error-fg: var(--minnow-textarea-error-fg, var(--minnow-color-danger-icon));
    --_border-width: var(--minnow-textarea-border-width, var(--minnow-border-width));
    --_border-color: var(--minnow-textarea-border-color, var(--minnow-color-border));
    --_border-color-hover: var(--minnow-textarea-border-color-hover, var(--minnow-color-action-bg));
    --_border-color-invalid: var(
      --minnow-textarea-border-color-invalid,
      var(--minnow-color-danger-border)
    );
    --_radius: var(--minnow-textarea-radius, var(--minnow-radius-control));
    /* The buttons inside the field (clear, show password, step) are 6px buttons until a theme
       sets the field's own radius; then they follow it. */
    --_button-radius: var(--minnow-textarea-radius, var(--minnow-radius-button));
    --_padding-inline: var(--minnow-textarea-padding-inline, var(--minnow-space-3));
    --_padding-block: var(--minnow-textarea-padding-block, var(--minnow-space-2));
    --_min-size: var(--minnow-textarea-min-size, var(--minnow-target-size-min));
    --_control-min-size: var(--minnow-textarea-min-size, var(--minnow-size-control-min));
    --_font-size: var(--minnow-textarea-font-size, var(--minnow-font-size-md));
    --_icon-size: var(--minnow-textarea-icon-size, var(--minnow-control-size));
    --_ring-color: var(--minnow-textarea-focus-ring-color, var(--minnow-focus-ring-color));
    --_ring-width: var(--minnow-textarea-focus-ring-width, var(--minnow-focus-ring-width));
    --_ring-offset: var(--minnow-textarea-focus-ring-offset, var(--minnow-focus-ring-offset));
    --_filled-bg: var(--minnow-textarea-filled-bg, var(--minnow-color-surface-raised));
    --_underline-width: var(--minnow-textarea-underline-width, var(--minnow-border-width-strong));
    --_count-fg: var(--minnow-textarea-count-fg, var(--minnow-color-text-subtle));
    --_count-fg-limit: var(--minnow-textarea-count-fg-limit, var(--minnow-color-danger-icon));
    --_max-block-size: var(--minnow-textarea-max-block-size, none);
  }
`,Ma=v`
  :host {
    /* The count is secondary text: the body-sm type role (CLAUDE.md section 4). */
    --_count-font-size: var(
      --minnow-textarea-count-font-size,
      var(--minnow-type-body-sm-font-size)
    );
    --_count-line-height: var(
      --minnow-textarea-count-line-height,
      var(--minnow-type-body-sm-line-height)
    );
    --_count-font-weight: var(
      --minnow-textarea-count-font-weight,
      var(--minnow-type-body-sm-font-weight)
    );
    --_count-letter-spacing: var(
      --minnow-textarea-count-letter-spacing,
      var(--minnow-type-body-sm-letter-spacing)
    );
  }

  /* Adornments sit beside the first line, not the middle of a tall field (spec, Slots). */
  [part='field'] {
    align-items: start;
  }

  [part='start'],
  [part='end'] {
    min-block-size: 1lh;
  }

  /*
   * The textarea: rows lines tall at least (decision C). The field draws the padding, so the
   * textarea's own box is its lines (content-box); --_rows and --_max-rows come from the element.
   */
  [part='input'] {
    display: block;
    box-sizing: content-box;
    min-block-size: calc(var(--_rows) * 1lh);
    resize: none;
    overflow-wrap: break-word;
  }

  /* auto: grows with its content up to max-rows lines (or the token cap), then scrolls. */
  :host(:not([resize='vertical']):not([resize='none'])) [part='input'] {
    field-sizing: content;
    max-block-size: var(--_max-rows-size, var(--_max-block-size));
  }

  /* vertical: rows lines, with a resize handle; none: rows lines, fixed. Both scroll. */
  :host([resize='vertical']) [part='input'],
  :host([resize='none']) [part='input'] {
    block-size: calc(var(--_rows) * 1lh);
  }

  :host([resize='vertical']) [part='input'] {
    resize: vertical;
  }

  /* Read-only and disabled fields can't be resized (native: still resizable, but nothing to edit). */
  :host([readonly]) [part='input'],
  :host(:state(disabled)) [part='input'] {
    resize: none;
  }

  /* Below the field, at the inline end (decision B). */
  [part='count'] {
    align-self: end;
    color: var(--_count-fg);
    font-size: var(--_count-font-size);
    line-height: var(--_count-line-height);
    font-weight: var(--_count-font-weight);
    letter-spacing: var(--_count-letter-spacing);
    font-variant-numeric: tabular-nums;
    cursor: text;
  }

  :host(:state(at-limit)) [part='count'] {
    color: var(--_count-fg-limit);
  }

  :host(:state(disabled)) [part='count'] {
    color: var(--_fg-disabled);
    cursor: default;
  }

  /* The count's described form and the announcement: read, not shown (decision B). 1px is part
     of the visually-hidden technique, not a theme value (as Copy Button's status). */
  .visually-hidden,
  [part='status'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  @media (forced-colors: active) {
    :host {
      --_count-fg: CanvasText;
      --_count-fg-limit: CanvasText;
    }
  }
`,Fa=[Pa,Ti,$r,Ma],me=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},qa=["auto","vertical","none"];function Ua(e){let t=typeof e=="string"?e.toLowerCase():"";return qa.includes(t)?t:"auto"}var Ba=Symbol("minnow.textarea.statusTick"),ja=1e3,Na=.1,Ar={fromAttribute:e=>{let t=e===null?NaN:Number.parseInt(e,10);return Number.isFinite(t)&&t>=0?t:-1},toAttribute:e=>e>=0?String(e):null},Va={fromAttribute:e=>{let t=e===null?NaN:Number.parseInt(e,10);return Number.isFinite(t)&&t>0?t:3},toAttribute:e=>String(e)},Ha={fromAttribute:e=>{let t=e===null?NaN:Number.parseInt(e,10);return Number.isFinite(t)&&t>0?t:void 0},toAttribute:e=>e===void 0?null:String(e)},go=["inputmode","enterkeyhint","spellcheck","autocapitalize","autocorrect"],X=class extends $i(se(m)){constructor(){super(...arguments),this.defaultValue="",this.valueValue="",this.dirty=!1,this.minLength=-1,this.maxLength=-1,this.rows=3,this.resizeValue="auto",this.hideCount=!1,this.variant="outlined",this.localize=new A(this),this.statusText="",this.handleInput=e=>{this.valueValue=e.target.value,this.dirty=!0,this.requestUpdate("value"),this.showCount&&this.scheduleStatus()},this.handleBlur=()=>{clearTimeout(this.statusTimer),this.statusText&&this.setStatus("")},this.handleChange=()=>{this.userValidity=!0,this.requestUpdate(),this.dispatchEvent(new Event("change",{bubbles:!0}))}}static{this.styles=Fa}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}get value(){return this.dirty?this.valueValue:this.defaultValue}set value(e){let t=this.value;this.valueValue=e==null?"":String(e),this.dirty=!0,this.requestUpdate("value",t)}get resize(){return this.resizeValue}set resize(e){let t=this.resizeValue;this.resizeValue=Ua(e),this.requestUpdate("resize",t)}get[on](){return!1}static get observedAttributes(){return[...super.observedAttributes,...go]}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),go.includes(e)&&this.requestUpdate()}get textarea(){let e=this.nativeField;return e instanceof HTMLTextAreaElement?e:null}get showCount(){return this.maxLength>=0&&!this.hideCount}countText(){let e=this.value.length,t=this.maxLength,i=Math.max(0,t-e);return this.countFormatter?this.countFormatter(e,t,i):{visible:`${e} / ${t}`,described:this.localize.term("characterCount",e,t),announced:this.localize.term("charactersLeft",i)}}[E](){return this.textarea}[J](){return{keeps:()=>!0}}extraDescription(){return[[this.renderRoot.querySelector('[part="count"] [data-described]'),this.showCount]]}select(){this.textarea?.select()}setSelectionRange(e,t,i){this.textarea?.setSelectionRange(e,t,i)}setRangeText(e,t,i,n){let o=this.textarea;o&&(t===void 0||i===void 0?o.setRangeText(e):o.setRangeText(e,t,i,n),this.value=o.value)}get selectionStart(){return this.textarea?.selectionStart??null}set selectionStart(e){this.textarea&&(this.textarea.selectionStart=e??0)}get selectionEnd(){return this.textarea?.selectionEnd??null}set selectionEnd(e){this.textarea&&(this.textarea.selectionEnd=e??0)}get selectionDirection(){return this.textarea?.selectionDirection??null}set selectionDirection(e){this.textarea&&e&&(this.textarea.selectionDirection=e)}formResetCallback(){super.formResetCallback(),this.dirty=!1,this.valueValue="",this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&(this.value=e)}formValue(){let e=this.value;return{value:e,state:e}}validationTarget(){let e=this.textarea;return e?(e.value!==this.value&&(e.value=this.value),e.required=this.required,e.readOnly=this.readOnly,e.disabled=this.isDisabled,this.minLength>=0?e.minLength=this.minLength:e.removeAttribute("minlength"),this.maxLength>=0?e.maxLength=this.maxLength:e.removeAttribute("maxlength"),e):null}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.statusTimer)}setStatus(e){this.statusText="",this.requestUpdate(),e!==""&&requestAnimationFrame(()=>{this.statusText=e,this.requestUpdate()})}get nearLimit(){return this.showCount&&this.maxLength-this.value.length<=this.maxLength*Na}updated(e){super.updated(e),this.setCustomState("at-limit",this.maxLength>=0&&this.value.length>=this.maxLength)}scheduleStatus(){clearTimeout(this.statusTimer),this.statusTimer=setTimeout(()=>{!this.matches(":focus-within")||!this.nearLimit||this.setStatus(this.countText().announced)},ja)}[Ba](){clearTimeout(this.statusTimer),this.nearLimit&&(this.statusText=this.countText().announced,this.requestUpdate())}render(){let e=n=>this.getAttribute(n)??h,t=this.showCount,i=t?this.countText():null;return u`<div part="base">
      <label part="label" for="input" ?hidden=${!this.hasLabel&&!this.label}>
        <slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot>
      </label>
      <div part="field" @pointerdown=${this.handleFieldPointerdown}>
        <span part="start" ?hidden=${!this.hasStart}>
          <slot name="start" @slotchange=${this.handleSlotChange}></slot>
        </span>
        <textarea
          part="input"
          id="input"
          rows=${this.rows}
          style=${Ia({"--_rows":String(this.rows),"--_max-rows-size":this.maxRows===void 0?void 0:`${this.maxRows}lh`})}
          .value=${he(this.value)}
          ?disabled=${this.isDisabled}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          minlength=${this.minLength>=0?this.minLength:h}
          maxlength=${this.maxLength>=0?this.maxLength:h}
          placeholder=${this.placeholder||h}
          autocomplete=${this.autocomplete||h}
          inputmode=${e("inputmode")}
          enterkeyhint=${e("enterkeyhint")}
          spellcheck=${e("spellcheck")}
          autocapitalize=${e("autocapitalize")}
          autocorrect=${e("autocorrect")}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @blur=${this.handleBlur}
        ></textarea>
        <span part="end" ?hidden=${!this.hasEnd}>
          <slot name="end" @slotchange=${this.handleSlotChange}></slot>
        </span>
      </div>
      <div part="hint" ?hidden=${!this.hasHint}>
        <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
      </div>
      <div part="count" ?hidden=${!t} @pointerdown=${this.handleFieldPointerdown}>
        <span aria-hidden="true" dir=${this.countFormatter?h:"ltr"}
          >${i?.visible??""}</span
        ><span class="visually-hidden" data-described>${i?.described??""}</span>
      </div>
      ${this.renderError()}
      <div part="status" role="status">${this.statusText}</div>
    </div>`}};me([l({attribute:"value",converter:Ue,reflect:!0})],X.prototype,"defaultValue",void 0);me([l({attribute:"minlength",converter:Ar,reflect:!0})],X.prototype,"minLength",void 0);me([l({attribute:"maxlength",converter:Ar,reflect:!0})],X.prototype,"maxLength",void 0);me([l({converter:Va,reflect:!0})],X.prototype,"rows",void 0);me([l({attribute:"max-rows",converter:Ha,reflect:!0})],X.prototype,"maxRows",void 0);me([l({reflect:!0})],X.prototype,"resize",null);me([l({type:Boolean,reflect:!0,attribute:"hide-count"})],X.prototype,"hideCount",void 0);me([l({attribute:!1})],X.prototype,"countFormatter",void 0);me([l({reflect:!0,converter:Z("minnow-textarea",nr,"outlined")})],X.prototype,"variant",void 0);X=me([f("minnow-textarea")],X);function Dn(e,t,i){let n=Number.isFinite(e)?e:0,o=Number.isFinite(t)?t:100,r=o<n?n:o,s=Number.isFinite(i)&&i>0?i:1;return{min:n,max:r,step:s}}function Or(e,t){let i=(String(t).split(".")[1]??"").length;return Number(e.toFixed(Math.min(i+2,15)))}function K(e,t){let{min:i,max:n,step:o}=t;if(!Number.isFinite(e))return Rr(t);let r=Math.min(Math.max(e,i),n),s=i+Math.round((r-i)/o)*o;return s>n&&(s-=o),Or(Math.max(s,i),o)}function Rr(e){let{min:t,max:i}=e;return K(i<t?t:t+(i-t)/2,{...e})}function Lr(e){let{min:t,max:i,step:n}=e,o=Math.max(1,Math.round((i-t)/10/n));return Or(o*n,n)}function ut(e,t){let{min:i,max:n}=t;return n>i?(e-i)/(n-i):0}var be={fromAttribute:e=>{if(e===null||e.trim()==="")return;let t=Number(e);return Number.isFinite(t)?t:void 0},toAttribute:e=>e===void 0?null:String(e)},Q=e=>({fromAttribute:t=>{let i=t===null||t.trim()===""?NaN:Number(t);return Number.isFinite(i)?i:e},toAttribute:t=>String(t)});function In(e,t){switch(e){case"PageUp":return t.pageStep;case"PageDown":return-t.pageStep;case"ArrowRight":case"ArrowLeft":return e==="ArrowRight"!==t.rightToLeft?t.step:-t.step;default:return null}}var Ka=v`
  :host {
    display: block;
    --_thumb: var(--minnow-slider-thumb-size, var(--minnow-control-size));
    --_track: var(--minnow-slider-track-size, var(--minnow-space-1));
    --_fill-color: var(--minnow-slider-fill, var(--minnow-color-action-bg));
    --_track-color: var(--minnow-slider-track-bg, var(--minnow-color-surface-hover));
    --_edge: var(--minnow-slider-track-border-color, var(--minnow-color-border));
    --_thumb-bg: var(--minnow-slider-thumb-bg, var(--minnow-color-surface));
    --_thumb-edge: var(--minnow-slider-thumb-border-color, var(--minnow-color-action-bg));
    --_thumb-edge-width: var(
      --minnow-slider-thumb-border-width,
      var(--minnow-scale-border-width-2)
    );
    --_fill-direction: to right;
  }

  :host([hidden]) {
    display: none;
  }

  /* Two attribute selectors, so a part's own display rule never shows a hidden part. */
  [part][hidden] {
    display: none;
  }

  :host(:dir(rtl)) {
    --_fill-direction: to left;
  }

  :host([orientation='vertical']) {
    --_fill-direction: to top;
  }

  [part='base'] {
    display: flex;
    flex-direction: column;
    gap: var(--minnow-slider-gap, var(--minnow-space-2));
  }

  [part='header'] {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--minnow-slider-gap, var(--minnow-space-2));
  }

  [part='label'] {
    font-weight: var(--minnow-font-weight-medium);
  }

  /* hide-label: the label stays the accessible name but isn't shown (CLAUDE.md section 6, Labels).
     1px is part of the visually-hidden technique, not a theme value (as Copy Button's status). */
  :host([hide-label]) [part='label'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  [part='value'] {
    margin-inline-start: auto;
    color: var(--minnow-slider-value-fg, var(--minnow-color-text));
    font-variant-numeric: tabular-nums;
  }

  [part='track'] {
    display: flex;
    align-items: center;
    gap: var(--minnow-slider-gap, var(--minnow-space-2));
  }

  [part='start'],
  [part='end'] {
    display: inline-flex;
    flex: none;
    align-items: center;
    color: var(--minnow-slider-hint-fg, var(--minnow-color-text-subtle));
  }

  [part='hint'] {
    color: var(--minnow-slider-hint-fg, var(--minnow-color-text-subtle));
  }

  /* The native input, drawn by Minnow. */
  [part='input'] {
    flex: 1;
    box-sizing: border-box;
    min-inline-size: var(--minnow-slider-min-inline-size, var(--minnow-size-meter));
    block-size: var(--minnow-slider-min-size, var(--minnow-target-size-min));
    margin: var(--minnow-space-0);
    padding: var(--minnow-space-0);
    background: none;
    border-radius: var(--minnow-radius-full);
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
  }

  /* Track: an edge, the fill up to the thumb's centre, then the unfilled colour. */
  [part='input']::-webkit-slider-runnable-track {
    box-sizing: border-box;
    block-size: var(--_track);
    border: var(--minnow-border-width) solid var(--_edge);
    border-radius: var(--minnow-radius-full);
    background: linear-gradient(
      var(--_fill-direction),
      var(--_fill-color) calc(var(--_thumb) / 2 + (100% - var(--_thumb)) * var(--_fill)),
      var(--_track-color) 0
    );
  }

  [part='input']::-moz-range-track {
    box-sizing: border-box;
    block-size: var(--_track);
    border: var(--minnow-border-width) solid var(--_edge);
    border-radius: var(--minnow-radius-full);
    background: linear-gradient(
      var(--_fill-direction),
      var(--_fill-color) calc(var(--_thumb) / 2 + (100% - var(--_thumb)) * var(--_fill)),
      var(--_track-color) 0
    );
  }

  /* Thumb: centred on the track (WebKit places it at the track's top edge). */
  [part='input']::-webkit-slider-thumb {
    box-sizing: border-box;
    inline-size: var(--_thumb);
    block-size: var(--_thumb);
    margin-block-start: calc((var(--_track) - var(--_thumb)) / 2 - var(--minnow-border-width));
    border: var(--_thumb-edge-width) solid var(--_thumb-edge);
    border-radius: var(--minnow-radius-full);
    background: var(--_thumb-bg);
    -webkit-appearance: none;
    appearance: none;
  }

  [part='input']::-moz-range-thumb {
    box-sizing: border-box;
    inline-size: var(--_thumb);
    block-size: var(--_thumb);
    border: var(--_thumb-edge-width) solid var(--_thumb-edge);
    border-radius: var(--minnow-radius-full);
    background: var(--_thumb-bg);
  }

  /* Vertical: the input's inline axis runs bottom to top. */
  :host([orientation='vertical']) [part='track'] {
    flex-direction: column-reverse;
    align-items: start;
  }

  :host([orientation='vertical']) [part='input'] {
    flex: none;
    writing-mode: vertical-lr;
    direction: rtl;
    min-inline-size: var(--minnow-slider-vertical-block-size, var(--minnow-size-meter));
    inline-size: var(--minnow-slider-vertical-block-size, var(--minnow-size-meter));
    block-size: var(--minnow-slider-min-size, var(--minnow-target-size-min));
  }

  /* In a vertical writing mode the block axis is horizontal: the thumb's centring margin above
     still applies, and Chromium puts the track at the block start, so centre it in the 24px box. */
  :host([orientation='vertical']) [part='input']::-webkit-slider-runnable-track {
    margin-block-start: calc(
      (var(--minnow-slider-min-size, var(--minnow-target-size-min)) - var(--_track)) / 2
    );
  }

  /* Focus: a ring around the slider (CLAUDE.md 3.5). */
  [part='input']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-slider-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-slider-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-slider-focus-ring-offset, var(--minnow-focus-ring-offset));
  }

  [part='input']:focus:not(:focus-visible) {
    outline-style: none;
  }

  :host(:state(disabled)) {
    --_fill-color: var(--minnow-slider-fg-disabled, var(--minnow-color-disabled-fg));
    --_edge: var(--minnow-slider-fg-disabled, var(--minnow-color-disabled-fg));
    --_thumb-edge: var(--minnow-slider-fg-disabled, var(--minnow-color-disabled-fg));
  }

  :host(:state(disabled)) [part='input'] {
    cursor: default;
  }

  :host(:state(disabled)) [part='base'] {
    color: var(--minnow-slider-fg-disabled, var(--minnow-color-disabled-fg));
  }

  :host(:state(disabled)) [part='value'],
  :host(:state(disabled)) [part='hint'],
  :host(:state(disabled)) [part='start'],
  :host(:state(disabled)) [part='end'] {
    color: var(--minnow-slider-fg-disabled, var(--minnow-color-disabled-fg));
  }

  @media (forced-colors: active) {
    :host {
      --_track-color: Canvas;
      --_edge: ButtonText;
      --_fill-color: Highlight;
      --_thumb-bg: Highlight;
      --_thumb-edge: CanvasText;
      --minnow-slider-focus-ring-color: Highlight;
    }

    :host(:state(disabled)) {
      --_fill-color: GrayText;
      --_edge: GrayText;
      --_thumb-bg: GrayText;
      --_thumb-edge: GrayText;
    }

    [part='input'] {
      forced-color-adjust: none;
      box-shadow: none;
    }
  }
`,N=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},D=class extends se(m){constructor(){super(...arguments),this.min=0,this.max=100,this.step=1,this.defaultValue=void 0,this.pageStep=void 0,this.orientation="horizontal",this.hideValue=!1,this.hideLabel=!1,this.valueValue=0,this.dirty=!1,this.hasLabel=!1,this.hasHint=!1,this.hasStart=!1,this.hasEnd=!1,this.handleInput=e=>{let t=e.target;this.inputSinceChange=!0,this.valueValue=Number(t.value),this.dirty=!0,this.requestUpdate("value")},this.inputSinceChange=!1,this.handleChange=()=>{this.inputSinceChange&&(this.inputSinceChange=!1,this.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleKeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey||this.isDisabled)return;let t=e.currentTarget,i=In(e.key,{step:this.bounds.step,pageStep:this.effectivePageStep,rightToLeft:this.orientation==="horizontal"&&getComputedStyle(t).direction==="rtl"});if(i===null)return;e.preventDefault();let n=K(this.value+i,this.bounds);n!==this.value&&(t.value=String(n),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleSlotChange=()=>{this.requestUpdate()}}static{this.styles=Ka}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}get bounds(){return Dn(this.min,this.max,this.step)}get value(){let e=this.bounds;return this.dirty?K(this.valueValue,e):this.defaultValue===void 0?Rr(e):K(this.defaultValue,e)}set value(e){let t=this.value;this.valueValue=Number(e),this.dirty=!0,this.requestUpdate("value",t)}get effectivePageStep(){let e=this.bounds,t=this.pageStep;return t!==void 0&&t>0?t:Lr(e)}get input(){return this.renderRoot?.querySelector('[part="input"]')??null}[E](){return this.input}get currentValueText(){if(this.valueText)return this.valueText;let e=this.valueFormatter?.(this.value);return e?String(e):void 0}stepUp(e=1){this.value=this.value+e*this.bounds.step}stepDown(e=1){this.value=this.value-e*this.bounds.step}formResetCallback(){this.dirty=!1,this.valueValue=0,this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&e.trim()!==""&&Number.isFinite(Number(e))&&(this.value=Number(e))}formValue(){let e=String(this.value);return{value:e,state:e}}validationTarget(){let e=this.input;if(!e)return null;let{min:t,max:i,step:n}=this.bounds;return e.min=String(t),e.max=String(i),e.step=String(n),e.value=String(this.value),e.disabled=this.isDisabled,e}willUpdate(e){super.willUpdate(e);let t=i=>[...this.children].some(n=>n.getAttribute("slot")===i);this.hasLabel=t("label"),this.hasHint=t("hint")||!!this.hint,this.hasStart=t("start"),this.hasEnd=t("end")}updated(e){super.updated(e);let t=this.input;if(!t)return;let i=this.renderRoot.querySelector('[part="hint"]'),n=(t.ariaDescribedByElements??[]).filter(s=>s!==i),o=[...this.hasHint&&i?[i]:[],...n],r=t.ariaDescribedByElements??[];(o.length!==r.length||o.some((s,a)=>s!==r[a]))&&(t.ariaDescribedByElements=o.length?o:null)}[J](){return{keeps:({event:e})=>/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key)}}render(){let{min:e,max:t,step:i}=this.bounds,n=this.value,o=this.currentValueText,r=this.orientation==="vertical",s=this.hasLabel||!!this.label,a=o??String(n);return u`<div part="base">
      <div part="header" ?hidden=${(!s||this.hideLabel)&&this.hideValue}>
        <label part="label" for="input" ?hidden=${!s}>
          <slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot>
        </label>
        <output part="value" aria-hidden="true" ?hidden=${this.hideValue}>${a}</output>
      </div>
      <div part="track">
        <span part="start" ?hidden=${!this.hasStart}>
          <slot name="start" @slotchange=${this.handleSlotChange}></slot>
        </span>
        <input
          part="input"
          id="input"
          type="range"
          min=${e}
          max=${t}
          step=${i}
          .value=${he(String(n))}
          ?disabled=${this.isDisabled}
          aria-valuetext=${o??h}
          aria-orientation=${r?"vertical":h}
          style=${`--_fill: ${ut(n,this.bounds)}`}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @keydown=${this.handleKeydown}
        />
        <span part="end" ?hidden=${!this.hasEnd}>
          <slot name="end" @slotchange=${this.handleSlotChange}></slot>
        </span>
      </div>
      <div part="hint" ?hidden=${!this.hasHint}>
        <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
      </div>
    </div>`}};N([l({converter:Q(0),reflect:!0})],D.prototype,"min",void 0);N([l({converter:Q(100),reflect:!0})],D.prototype,"max",void 0);N([l({converter:Q(1),reflect:!0})],D.prototype,"step",void 0);N([l({attribute:"value",converter:be,reflect:!0})],D.prototype,"defaultValue",void 0);N([l({attribute:"page-step",converter:be})],D.prototype,"pageStep",void 0);N([l({reflect:!0})],D.prototype,"orientation",void 0);N([l({attribute:"value-text"})],D.prototype,"valueText",void 0);N([l({attribute:!1})],D.prototype,"valueFormatter",void 0);N([l({type:Boolean,reflect:!0,attribute:"hide-value"})],D.prototype,"hideValue",void 0);N([l()],D.prototype,"label",void 0);N([l()],D.prototype,"hint",void 0);N([l({type:Boolean,reflect:!0,attribute:"hide-label"})],D.prototype,"hideLabel",void 0);D=N([f("minnow-slider")],D);var Ga=v`
  :host {
    display: block;
    --_thumb: var(
      --minnow-multi-thumb-slider-thumb-size,
      var(--minnow-slider-thumb-size, var(--minnow-control-size))
    );
    --_track: var(
      --minnow-multi-thumb-slider-track-size,
      var(--minnow-slider-track-size, var(--minnow-space-1))
    );
    --_size: var(
      --minnow-multi-thumb-slider-min-size,
      var(--minnow-slider-min-size, var(--minnow-target-size-min))
    );
    --_gap: var(--minnow-multi-thumb-slider-gap, var(--minnow-slider-gap, var(--minnow-space-2)));
    --_fill-color: var(
      --minnow-multi-thumb-slider-fill,
      var(--minnow-slider-fill, var(--minnow-color-action-bg))
    );
    --_track-color: var(
      --minnow-multi-thumb-slider-track-bg,
      var(--minnow-slider-track-bg, var(--minnow-color-surface-hover))
    );
    --_edge: var(
      --minnow-multi-thumb-slider-track-border-color,
      var(--minnow-slider-track-border-color, var(--minnow-color-border))
    );
    --_thumb-bg: var(
      --minnow-multi-thumb-slider-thumb-bg,
      var(--minnow-slider-thumb-bg, var(--minnow-color-surface))
    );
    --_thumb-edge: var(
      --minnow-multi-thumb-slider-thumb-border-color,
      var(--minnow-slider-thumb-border-color, var(--minnow-color-action-bg))
    );
    --_thumb-edge-width: var(
      --minnow-multi-thumb-slider-thumb-border-width,
      var(--minnow-slider-thumb-border-width, var(--minnow-scale-border-width-2))
    );
    --_fill-direction: to right;
  }

  :host([hidden]) {
    display: none;
  }

  /* Two attribute selectors, so a part's own display rule never shows a hidden part. */
  [part][hidden],
  [hidden] {
    display: none !important;
  }

  :host(:dir(rtl)) {
    --_fill-direction: to left;
  }

  [part='base'] {
    display: flex;
    flex-direction: column;
    gap: var(--_gap);
    min-inline-size: 0;
    margin: var(--minnow-space-0);
    padding: var(--minnow-space-0);
    border: 0;
  }

  /* The legend row: the label, and the visible values at its end (as Slider's header). */
  [part='label'] {
    display: flex;
    align-items: baseline;
    font-weight: var(--minnow-font-weight-medium);
    justify-content: space-between;
    gap: var(--_gap);
    box-sizing: border-box;
    inline-size: 100%;
    padding: var(--minnow-space-0);
  }

  [part='value'] {
    margin-inline-start: auto;
    color: var(
      --minnow-multi-thumb-slider-value-fg,
      var(--minnow-slider-value-fg, var(--minnow-color-text))
    );
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  [part='hint'],
  [part='start'],
  [part='end'] {
    color: var(
      --minnow-multi-thumb-slider-hint-fg,
      var(--minnow-slider-hint-fg, var(--minnow-color-text-subtle))
    );
  }

  /*
   * The \`label\` attribute's text: in the legend for its name, not shown. 1px is part of the
   * visually-hidden technique (some screen readers skip a zero-size element), not a theme
   * value, so it has no token (as Copy Button's status).
   */
  .visually-hidden {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  [part='track'] {
    display: flex;
    align-items: center;
    gap: var(--_gap);
  }

  [part='start'],
  [part='end'] {
    display: inline-flex;
    flex: none;
    align-items: center;
  }

  /* The rail: the whole track's box; the inputs are stacked on it. */
  [part='rail'] {
    position: relative;
    flex: 1;
    min-inline-size: var(
      --minnow-multi-thumb-slider-min-inline-size,
      var(--minnow-slider-min-inline-size, var(--minnow-size-meter))
    );
    block-size: var(--_size);
    touch-action: pan-y;
    cursor: pointer;
  }

  /* The drawn track: an edge, the fill between the thumbs' centres, the unfilled colour. */
  [part='rail']::before {
    content: '';
    position: absolute;
    inset-inline: 0;
    inset-block-start: calc((var(--_size) - var(--_track)) / 2);
    box-sizing: border-box;
    block-size: var(--_track);
    border: var(--minnow-border-width) solid var(--_edge);
    border-radius: var(--minnow-radius-full);
    background: linear-gradient(
      var(--_fill-direction),
      var(--_track-color) calc(var(--_thumb) / 2 + (100% - var(--_thumb)) * var(--_lo)),
      var(--_fill-color) 0,
      var(--_fill-color) calc(var(--_thumb) / 2 + (100% - var(--_thumb)) * var(--_hi)),
      var(--_track-color) 0
    );
  }

  /* Measures the thumb size in pixels for the pointer math (no part: not public). */
  .thumb-size {
    position: absolute;
    inline-size: var(--_thumb);
    block-size: 0;
    visibility: hidden;
    pointer-events: none;
  }

  [part='lower'],
  [part='upper'] {
    position: absolute;
    inset-block-start: 0;
    box-sizing: border-box;
    block-size: var(--_size);
    margin: var(--minnow-space-0);
    padding: var(--minnow-space-0);
    background: none;
    pointer-events: none;
    appearance: none;
    -webkit-appearance: none;
  }

  [part='lower'] {
    inset-inline-start: 0;
    inline-size: calc(var(--_thumb) + (100% - var(--_thumb)) * var(--_lo-max));
  }

  [part='upper'] {
    inset-inline-start: calc((100% - var(--_thumb)) * var(--_up-min));
    inline-size: calc(var(--_thumb) + (100% - var(--_thumb)) * (1 - var(--_up-min)));
  }

  [part='lower']::-webkit-slider-runnable-track,
  [part='upper']::-webkit-slider-runnable-track {
    block-size: var(--_track);
    background: none;
    border: 0;
  }

  [part='lower']::-moz-range-track,
  [part='upper']::-moz-range-track {
    block-size: var(--_track);
    background: none;
    border: 0;
  }

  /* Thumbs take the pointer; centred on the track (WebKit places them at its top edge). */
  [part='lower']::-webkit-slider-thumb,
  [part='upper']::-webkit-slider-thumb {
    box-sizing: border-box;
    inline-size: var(--_thumb);
    block-size: var(--_thumb);
    margin-block-start: calc((var(--_track) - var(--_thumb)) / 2);
    border: var(--_thumb-edge-width) solid var(--_thumb-edge);
    border-radius: var(--minnow-radius-full);
    background: var(--_thumb-bg);
    pointer-events: auto;
    cursor: pointer;
    -webkit-appearance: none;
    appearance: none;
  }

  [part='lower']::-moz-range-thumb,
  [part='upper']::-moz-range-thumb {
    box-sizing: border-box;
    inline-size: var(--_thumb);
    block-size: var(--_thumb);
    border: var(--_thumb-edge-width) solid var(--_thumb-edge);
    border-radius: var(--minnow-radius-full);
    background: var(--_thumb-bg);
    pointer-events: auto;
    cursor: pointer;
  }

  /* Focus: a ring around the focused thumb, not its whole input (APG: around the thumb;
     CLAUDE.md 3.5). The input itself draws no outline. */
  [part='lower'],
  [part='upper'] {
    outline: none;
    --_ring-width: var(
      --minnow-multi-thumb-slider-focus-ring-width,
      var(--minnow-slider-focus-ring-width, var(--minnow-focus-ring-width))
    );
    --_ring-color: var(
      --minnow-multi-thumb-slider-focus-ring-color,
      var(--minnow-slider-focus-ring-color, var(--minnow-focus-ring-color))
    );
    --_ring-offset: var(
      --minnow-multi-thumb-slider-focus-ring-offset,
      var(--minnow-slider-focus-ring-offset, var(--minnow-focus-ring-offset))
    );
  }

  [part='lower']:focus-visible::-webkit-slider-thumb,
  [part='upper']:focus-visible::-webkit-slider-thumb {
    outline: var(--_ring-width) solid var(--_ring-color);
    outline-offset: var(--_ring-offset);
  }

  [part='lower']:focus-visible::-moz-range-thumb,
  [part='upper']:focus-visible::-moz-range-thumb {
    outline: var(--_ring-width) solid var(--_ring-color);
    outline-offset: var(--_ring-offset);
  }

  /* The focused thumb is drawn above the other, so its ring is never hidden. */
  [part='lower']:focus,
  [part='upper']:focus {
    z-index: 1;
  }

  /* Disabled (the shared mixin's state). */
  :host(:state(disabled)) {
    --_disabled: var(
      --minnow-multi-thumb-slider-fg-disabled,
      var(--minnow-slider-fg-disabled, var(--minnow-color-disabled-fg))
    );
    --_fill-color: var(--_disabled);
    --_edge: var(--_disabled);
    --_thumb-edge: var(--_disabled);
  }

  :host(:state(disabled)) [part='base'],
  :host(:state(disabled)) [part='value'],
  :host(:state(disabled)) [part='hint'],
  :host(:state(disabled)) [part='start'],
  :host(:state(disabled)) [part='end'] {
    color: var(--_disabled);
  }

  :host(:state(disabled)) [part='rail'],
  :host(:state(disabled)) [part='lower']::-webkit-slider-thumb,
  :host(:state(disabled)) [part='upper']::-webkit-slider-thumb {
    cursor: default;
  }

  :host(:state(disabled)) [part='lower']::-moz-range-thumb,
  :host(:state(disabled)) [part='upper']::-moz-range-thumb {
    cursor: default;
  }

  @media (forced-colors: active) {
    :host {
      --_track-color: Canvas;
      --_edge: ButtonText;
      --_fill-color: Highlight;
      --_thumb-bg: Highlight;
      --_thumb-edge: CanvasText;
      --minnow-multi-thumb-slider-focus-ring-color: Highlight;
    }

    :host(:state(disabled)) {
      --_fill-color: GrayText;
      --_edge: GrayText;
      --_thumb-bg: GrayText;
      --_thumb-edge: GrayText;
    }

    [part='rail'],
    [part='lower'],
    [part='upper'] {
      forced-color-adjust: none;
      box-shadow: none;
    }
  }
`,T=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},z=class extends se(m){constructor(){super(...arguments),this.min=0,this.max=100,this.step=1,this.defaultLowerValue=void 0,this.defaultUpperValue=void 0,this.pageStep=void 0,this.minGap=0,this.localize=new A(this),this.hideValue=!1,this.hideLabel=!1,this.lowerRaw=void 0,this.upperRaw=void 0,this.hasLabel=!1,this.hasHint=!1,this.hasStart=!1,this.hasEnd=!1,this.handleInput=e=>{let t=e.target;this.inputSinceChange.add(t);let i=Number(t.value);t.getAttribute("part")==="lower"?this.lowerValue=i:this.upperValue=i},this.inputSinceChange=new WeakSet,this.handleChange=e=>{let t=e.target;this.inputSinceChange.has(t)&&(this.inputSinceChange.delete(t),this.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleSlotChange=()=>{this.requestUpdate()},this.handleKeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey||this.isDisabled)return;let t=e.currentTarget,i=In(e.key,{step:this.bounds.step,pageStep:this.effectivePageStep,rightToLeft:getComputedStyle(t).direction==="rtl"});i!==null&&(e.preventDefault(),this.moveThumb(t,Number(t.value)+i)&&t.dispatchEvent(new Event("change",{bubbles:!0})))},this.drag=null,this.handlePointerDown=e=>{if(this.isDisabled||e.button!==0||!e.isPrimary)return;let t=e.target.localName==="input",i=this.overBothThumbs(e.clientX);if(t&&!i)return;e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId);let n=this.valueAt(e.clientX);if(i){this.drag={pointerId:e.pointerId,thumb:null,startValue:n,changed:!1},(t?e.target:this.thumbInput("upper"))?.focus({preventScroll:!0});return}let[o,r]=this.pair,s=Math.abs(n-o),a=Math.abs(n-r),d=s<a?"lower":a<s?"upper":n<o?"lower":"upper",c=this.thumbInput(d);c&&(c.focus({preventScroll:!0}),this.drag={pointerId:e.pointerId,thumb:d,startValue:n,changed:this.moveThumb(c,n)})},this.handlePointerMove=e=>{let t=this.drag;if(!t||e.pointerId!==t.pointerId)return;let i=this.valueAt(e.clientX);if(t.thumb===null){if(i===t.startValue)return;t.thumb=i<t.startValue?"lower":"upper",this.thumbInput(t.thumb)?.focus({preventScroll:!0})}let n=this.thumbInput(t.thumb);n&&this.moveThumb(n,i)&&(t.changed=!0)},this.handlePointerUp=e=>{let t=this.drag;!t||e.pointerId!==t.pointerId||(this.drag=null,t.changed&&t.thumb&&this.thumbInput(t.thumb)?.dispatchEvent(new Event("change",{bubbles:!0})))}}static{this.styles=Ga}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}get bounds(){return Dn(this.min,this.max,this.step)}get effectiveGap(){let{min:e,max:t,step:i}=this.bounds,n=Number.isFinite(this.minGap)?Math.max(0,this.minGap):0,o=K(t,this.bounds);return Math.min(Math.ceil(n/i-1e-9)*i,o-e)}get pair(){let e=this.bounds,t=K(e.max,e),i=K(this.lowerRaw??this.defaultLowerValue??e.min,e),n=K(this.upperRaw??this.defaultUpperValue??t,e);n<i&&([i,n]=[n,i]);let o=this.effectiveGap;return n-i<o&&(n=Math.min(i+o,t),i=Math.max(n-o,e.min)),[i,n]}get lowerValue(){return this.pair[0]}set lowerValue(e){let[t,i]=this.pair,n=this.bounds,o=i-this.effectiveGap;this.lowerRaw=Math.min(K(Number(e),n),o),this.upperRaw=i,this.requestUpdate("lowerValue",t)}get upperValue(){return this.pair[1]}set upperValue(e){let[t,i]=this.pair,n=this.bounds,o=t+this.effectiveGap;this.upperRaw=Math.max(K(Number(e),n),o),this.lowerRaw=t,this.requestUpdate("upperValue",i)}setValues(e,t){let[i,n]=this.pair;this.lowerRaw=Number(e),this.upperRaw=Number(t),this.requestUpdate("lowerValue",i),this.requestUpdate("upperValue",n)}get effectivePageStep(){let e=this.pageStep;return e!==void 0&&e>0?e:Lr(this.bounds)}stepUp(e,t=1){let{step:i}=this.bounds;e==="lower"?this.lowerValue=this.lowerValue+t*i:this.upperValue=this.upperValue+t*i}stepDown(e,t=1){this.stepUp(e,-t)}formResetCallback(){this.lowerRaw=void 0,this.upperRaw=void 0,this.requestUpdate()}formStateRestoreCallback(e){if(typeof e!="string")return;let[t,i]=e.split(",").map(Number);Number.isFinite(t)&&Number.isFinite(i)&&this.setValues(t,i)}formValue(){let[e,t]=this.pair,i=new FormData,n=this.lowerName||this.name,o=this.upperName||this.name;return n&&i.append(n,String(e)),o&&i.append(o,String(t)),{value:i,state:`${e},${t}`}}thumbInput(e){return this.renderRoot?.querySelector(`[part="${e}"]`)??null}[E](){let e=this.thumbInput("lower"),t=this.thumbInput("upper");return e&&t?[e,t]:null}valueTextFor(e){let t=e==="lower"?this.lowerValue:this.upperValue,i=this.valueFormatter?.(t,e);return i?String(i):void 0}validationTarget(){let e=this.thumbInput("lower");if(!e)return null;let[t,i]=this.pair,{min:n,step:o}=this.bounds;return e.min=String(n),e.max=String(i-this.effectiveGap),e.step=String(o),e.value=String(t),e.disabled=this.isDisabled,e}willUpdate(e){super.willUpdate(e);let t=i=>[...this.children].some(n=>n.getAttribute("slot")===i);this.hasLabel=t("label"),this.hasHint=t("hint")||!!this.hint,this.hasStart=t("start"),this.hasEnd=t("end")}updated(e){super.updated(e);let t=this.renderRoot.querySelector('[part="hint"]');for(let i of["lower","upper"]){let n=this.thumbInput(i);if(!n)continue;let o=(n.ariaDescribedByElements??[]).filter(a=>a!==t),r=[...this.hasHint&&t?[t]:[],...o],s=n.ariaDescribedByElements??[];(r.length!==s.length||r.some((a,d)=>a!==s[d]))&&(n.ariaDescribedByElements=r.length?r:null)}}get rail(){return this.renderRoot?.querySelector('[part="rail"]')??null}moveThumb(e,t){let i=e.value;return e.value=String(t),e.value===i?!1:(e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),!0)}railGeometry(){let e=this.rail,t=this.renderRoot?.querySelector(".thumb-size");if(!e||!t)return null;let i=e.getBoundingClientRect(),n=t.getBoundingClientRect().width,o=getComputedStyle(e).direction==="rtl";return{start:o?i.right:i.left,travel:i.width-n,thumb:n,rtl:o}}valueAt(e){let t=this.railGeometry(),{min:i,max:n}=this.bounds;if(!t||t.travel<=0)return i;let o=t.rtl?t.start-e:e-t.start,r=Math.min(Math.max((o-t.thumb/2)/t.travel,0),1);return i+r*(n-i)}overBothThumbs(e){let t=this.railGeometry();if(!t)return!1;let[i,n]=this.pair,o=t.rtl?t.start-e:e-t.start,r=s=>t.thumb/2+t.travel*ut(s,this.bounds);return Math.abs(o-r(i))<=t.thumb/2&&Math.abs(o-r(n))<=t.thumb/2}render(){let e=this.bounds,{min:t,max:i,step:n}=e,[o,r]=this.pair,s=this.effectiveGap,a=this.valueTextFor("lower"),d=this.valueTextFor("upper"),c=`${a??o} \u2013 ${d??r}`,g=this.label!==void 0&&this.label!=="",p=(w,b,x,y,$)=>u`<input
        part=${w}
        type="range"
        min=${x}
        max=${y}
        step=${n}
        .value=${he(String(b))}
        ?disabled=${this.isDisabled}
        aria-labelledby=${`legend ${w}-word`}
        aria-valuetext=${$??h}
        @input=${this.handleInput}
        @change=${this.handleChange}
        @keydown=${this.handleKeydown}
      />`;return u`<fieldset
      part="base"
      ?disabled=${this.isDisabled}
      style=${[`--_lo: ${ut(o,e)}`,`--_hi: ${ut(r,e)}`,`--_lo-max: ${ut(r-s,e)}`,`--_up-min: ${ut(o+s,e)}`].join("; ")}
    >
      <legend part="label" id="legend" ?hidden=${!g&&!this.hasLabel&&this.hideValue}>
        <span class="label-text ${this.hideLabel?"visually-hidden":""}"
          ><slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot></span
        >
        <output part="value" aria-hidden="true" ?hidden=${this.hideValue}>${c}</output>
      </legend>
      <span id="lower-word" hidden>${this.lowerLabel??this.localize.term("minimum")}</span>
      <span id="upper-word" hidden>${this.upperLabel??this.localize.term("maximum")}</span>
      <div part="track">
        <span part="start" ?hidden=${!this.hasStart}>
          <slot name="start" @slotchange=${this.handleSlotChange}></slot>
        </span>
        <div
          part="rail"
          @pointerdown=${this.handlePointerDown}
          @pointermove=${this.handlePointerMove}
          @pointerup=${this.handlePointerUp}
          @pointercancel=${this.handlePointerUp}
        >
          <span class="thumb-size" aria-hidden="true"></span>
          ${p("lower",o,t,r-s,a)}
          ${p("upper",r,o+s,i,d)}
        </div>
        <span part="end" ?hidden=${!this.hasEnd}>
          <slot name="end" @slotchange=${this.handleSlotChange}></slot>
        </span>
      </div>
      <div part="hint" ?hidden=${!this.hasHint}>
        <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
      </div>
    </fieldset>`}};T([l({converter:Q(0),reflect:!0})],z.prototype,"min",void 0);T([l({converter:Q(100),reflect:!0})],z.prototype,"max",void 0);T([l({converter:Q(1),reflect:!0})],z.prototype,"step",void 0);T([l({attribute:"lower-value",converter:be,reflect:!0})],z.prototype,"defaultLowerValue",void 0);T([l({attribute:"upper-value",converter:be,reflect:!0})],z.prototype,"defaultUpperValue",void 0);T([l({attribute:"page-step",converter:be})],z.prototype,"pageStep",void 0);T([l({attribute:"min-gap",converter:Q(0),reflect:!0})],z.prototype,"minGap",void 0);T([l({attribute:"lower-label"})],z.prototype,"lowerLabel",void 0);T([l({attribute:"upper-label"})],z.prototype,"upperLabel",void 0);T([l({attribute:!1})],z.prototype,"valueFormatter",void 0);T([l({type:Boolean,reflect:!0,attribute:"hide-value"})],z.prototype,"hideValue",void 0);T([l()],z.prototype,"label",void 0);T([l()],z.prototype,"hint",void 0);T([l({type:Boolean,reflect:!0,attribute:"hide-label"})],z.prototype,"hideLabel",void 0);T([l({attribute:"lower-name"})],z.prototype,"lowerName",void 0);T([l({attribute:"upper-name"})],z.prototype,"upperName",void 0);z=T([f("minnow-multi-thumb-slider")],z);var Wa=v`
  :host {
    --_gap: var(--minnow-spinbutton-gap, var(--minnow-input-gap, var(--minnow-space-2)));
    --_fg: var(--minnow-spinbutton-fg, var(--minnow-input-fg, var(--minnow-color-text)));
    --_bg: var(--minnow-spinbutton-bg, var(--minnow-input-bg, var(--minnow-color-surface)));
    --_bg-readonly: var(
      --minnow-spinbutton-bg-readonly,
      var(--minnow-input-bg-readonly, var(--minnow-color-surface-raised))
    );
    --_bg-disabled: var(
      --minnow-spinbutton-bg-disabled,
      var(--minnow-input-bg-disabled, var(--minnow-color-disabled-bg))
    );
    --_fg-disabled: var(
      --minnow-spinbutton-fg-disabled,
      var(--minnow-input-fg-disabled, var(--minnow-color-disabled-fg))
    );
    --_placeholder-fg: var(
      --minnow-spinbutton-placeholder-fg,
      var(--minnow-input-placeholder-fg, var(--minnow-color-text-subtle))
    );
    --_hint-fg: var(
      --minnow-spinbutton-hint-fg,
      var(--minnow-input-hint-fg, var(--minnow-color-text-subtle))
    );
    --_error-fg: var(
      --minnow-spinbutton-error-fg,
      var(--minnow-input-error-fg, var(--minnow-color-danger-icon))
    );
    --_border-width: var(
      --minnow-spinbutton-border-width,
      var(--minnow-input-border-width, var(--minnow-border-width))
    );
    --_border-color: var(
      --minnow-spinbutton-border-color,
      var(--minnow-input-border-color, var(--minnow-color-border))
    );
    --_border-color-hover: var(
      --minnow-spinbutton-border-color-hover,
      var(--minnow-input-border-color-hover, var(--minnow-color-action-bg))
    );
    --_border-color-invalid: var(
      --minnow-spinbutton-border-color-invalid,
      var(--minnow-input-border-color-invalid, var(--minnow-color-danger-border))
    );
    --_radius: var(
      --minnow-spinbutton-radius,
      var(--minnow-input-radius, var(--minnow-radius-control))
    );
    /* The buttons inside the field (clear, show password, step) are 6px buttons until a theme
       sets the field's own radius; then they follow it. */
    --_button-radius: var(
      --minnow-spinbutton-radius,
      var(--minnow-input-radius, var(--minnow-radius-button))
    );
    --_padding-inline: var(
      --minnow-spinbutton-padding-inline,
      var(--minnow-input-padding-inline, var(--minnow-space-3))
    );
    --_padding-block: var(
      --minnow-spinbutton-padding-block,
      var(--minnow-input-padding-block, var(--minnow-space-1))
    );
    --_min-size: var(
      --minnow-spinbutton-min-size,
      var(--minnow-input-min-size, var(--minnow-target-size-min))
    );
    --_control-min-size: var(
      --minnow-spinbutton-min-size,
      var(--minnow-input-min-size, var(--minnow-size-control-min))
    );
    --_font-size: var(
      --minnow-spinbutton-font-size,
      var(--minnow-input-font-size, var(--minnow-font-size-md))
    );
    --_icon-size: var(
      --minnow-spinbutton-icon-size,
      var(--minnow-input-icon-size, var(--minnow-control-size))
    );
    --_button-bg-hover: var(
      --minnow-spinbutton-button-bg-hover,
      var(--minnow-input-button-bg-hover, var(--minnow-color-surface-hover))
    );
    --_ring-color: var(
      --minnow-spinbutton-focus-ring-color,
      var(--minnow-input-focus-ring-color, var(--minnow-focus-ring-color))
    );
    --_ring-width: var(
      --minnow-spinbutton-focus-ring-width,
      var(--minnow-input-focus-ring-width, var(--minnow-focus-ring-width))
    );
    --_ring-offset: var(
      --minnow-spinbutton-focus-ring-offset,
      var(--minnow-input-focus-ring-offset, var(--minnow-focus-ring-offset))
    );
    --_button-fg: var(
      --minnow-spinbutton-button-fg,
      var(--minnow-input-fg, var(--minnow-color-text))
    );
  }
`,Xa=v`
  /* The engines' own spin arrows are hidden: Minnow draws named buttons (decision E). */
  [part='input']::-webkit-inner-spin-button,
  [part='input']::-webkit-outer-spin-button {
    appearance: none;
    margin: var(--minnow-space-0);
  }

  [part='input'] {
    -moz-appearance: textfield;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  /* The field keeps a number's width (a few digits and both buttons), never wider than its
     container; the label and hint above and below it keep the full width. */
  [part='field'] {
    inline-size: var(--minnow-spinbutton-inline-size, var(--minnow-size-spinbutton));
    max-inline-size: 100%;
  }

  /* The buttons are the main controls here, so they use the text color, not the hint's. */
  .field-button {
    color: var(--_button-fg);
  }

  /* At a limit, or read-only: shown unavailable, still discoverable (aria-disabled). */
  .field-button[aria-disabled='true'] {
    color: var(--_fg-disabled);
    cursor: default;
  }

  /* Drawn first, at the inline start; after the input in the DOM, so delegated focus lands on
     the input (spinbutton.ts, render). */
  [part='decrement-button'] {
    order: -2;
    margin-inline-start: calc(-1 * var(--minnow-space-1));
  }

  [part='start'] {
    order: -1;
  }

  [part='increment-button'] {
    margin-inline-end: calc(-1 * var(--minnow-space-1));
  }

  @media (forced-colors: active) {
    :host {
      --_button-fg: ButtonText;
    }
  }

  /* The status region announces button presses; it is read, not seen. 1px is part of the
     visually-hidden technique, not a theme value (as Copy Button's status). */
  .status {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`,Ya=[Wa,Ti,Xa],ve=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},fo=["inputmode","enterkeyhint"],Za=k`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3.5 8h9"/></svg>`,Ja=k`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3.5 8h9M8 3.5v9"/></svg>`,Qa={fromAttribute:e=>be.fromAttribute(e)??null,toAttribute:e=>e===null?null:String(e)},el={fromAttribute:e=>{if(e!==null&&e.trim().toLowerCase()==="any")return"any";let t=be.fromAttribute(e);return t!==void 0&&t>0?t:1},toAttribute:e=>String(e)};function Ni(e){return e===null||!Number.isFinite(e)?"":String(e)}var Y=class extends $i(se(m)){constructor(){super(...arguments),this.defaultValueValue=void 0,this.min=void 0,this.max=void 0,this.step=1,this.pageStep=void 0,this.localize=new A(this),this.noButtons=!1,this.text=void 0,this.handleInput=e=>{let t=e.target;this.text=t.value,this.inputSinceChange=!0,this.requestUpdate("value")},this.inputSinceChange=!1,this.handleChange=()=>{this.userValidity=!0,this.requestUpdate(),this.inputSinceChange&&(this.inputSinceChange=!1,this.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleKeydown=e=>{if(this.handleFieldEnter(e)||e.altKey||e.ctrlKey||e.metaKey||this.isDisabled||this.readOnly)return;let t;switch(e.key){case"Home":if(this.min===void 0||e.shiftKey)return;t=this.clampToLimits(this.min);break;case"End":if(this.max===void 0||e.shiftKey)return;t=this.clampToLimits(this.max);break;case"PageUp":t=this.stepped(this.effectivePageStep);break;case"PageDown":t=this.stepped(-this.effectivePageStep);break;default:return}e.preventDefault(),this.commit(t)},this.handleWheel=e=>{let t=e.currentTarget;t.readOnly||this.shadowRoot?.activeElement!==t||(t.readOnly=!0,setTimeout(()=>{t.readOnly=this.readOnly}))},this.handleButtonPointerdown=e=>{e.button!==0||e.pointerType!=="mouse"||this.isDisabled||(e.preventDefault(),this.input?.focus({preventScroll:!0}))}}static{this.styles=Ya}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}get defaultValue(){return this.defaultValueValue??null}set defaultValue(e){let t=this.defaultValueValue;this.defaultValueValue=e==null?null:Number(e),this.requestUpdate("defaultValue",t)}get value(){if(this.text===void 0)return this.defaultValue;let e=this.text.trim()===""?NaN:Number(this.text);return Number.isFinite(e)?e:null}set value(e){let t=this.value;this.text=Ni(e===null?null:Number(e)),this.requestUpdate("value",t),this.syncFormState()}get effectivePageStep(){if(this.pageStep!==void 0&&this.pageStep>0)return this.pageStep;let e=this.step==="any"?1:this.step;return this.min!==void 0&&this.max!==void 0&&this.max>this.min?Math.max(1,Math.round((this.max-this.min)/10/e))*e:10*e}static get observedAttributes(){return[...super.observedAttributes,...fo]}attributeChangedCallback(e,t,i){super.attributeChangedCallback(e,t,i),fo.includes(e)&&this.requestUpdate()}get input(){return this.fieldInput}[E](){return this.input}get valueText(){let e=this.value;if(e===null)return;let t=this.valueFormatter?.(e);return t?String(t):void 0}get fieldText(){return this.text??this.defaultText}get defaultText(){let e=this.getAttribute("value");return e!==null&&e.trim()!==""&&Number(e)===this.defaultValue?e.trim():Ni(this.defaultValue)}atLimit(e){let t=this.value;return t===null?!1:e>0?this.max!==void 0&&t>=this.max:this.min!==void 0&&t<=this.min}get keyboard(){let e=this.getAttribute("inputmode");if(e!==null)return e;let t=i=>i==="any"||typeof i=="number"&&!Number.isInteger(i);return t(this.step)||t(this.min)?"decimal":"numeric"}formResetCallback(){super.formResetCallback(),this.text=void 0,this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&(this.text=e,this.requestUpdate())}formValue(){let e=this.fieldText;return{value:e,state:e}}validationTarget(){let e=this.input;if(!e)return null;let t=(i,n)=>{n===void 0?e.removeAttribute(i):e.setAttribute(i,String(n))};return t("min",this.min),t("max",this.max),t("step",this.step),!e.validity.badInput&&e.value!==this.fieldText&&(e.value=this.fieldText),e.required=this.required,e.readOnly=this.readOnly,e.disabled=this.isDisabled,e}get stepSize(){return this.step==="any"?1:this.step}tidy(e){let t=n=>(String(n??"").split(".")[1]??"").length,i=Math.max(t(this.stepSize),t(this.min));return Number(e.toFixed(Math.min(i+2,15)))}clampToLimits(e){let t=this.step==="any"?0:this.stepSize,i=this.min??0,n=e;if(this.min!==void 0&&n<this.min&&(n=this.min),this.max!==void 0){let o=t>0?i+Math.floor(this.tidy((this.max-i)/t))*t:this.max;n>o&&(n=o)}return this.tidy(n)}stepped(e){let t=this.step==="any"?0:this.stepSize,i=this.min??0,n=(this.value??0)+e;return t>0&&(n=i+Math.round(this.tidy((n-i)/t))*t),this.clampToLimits(n)}select(){this.input?.select()}stepUp(e=1){this.value=this.stepped(e*this.stepSize)}stepDown(e=1){this.value=this.stepped(-e*this.stepSize)}commit(e){let t=this.input;if(!t)return!1;let i=Ni(e);return t.value===i&&!t.validity.badInput?!1:(t.value=i,t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})),!0)}press(e){this.isDisabled||this.readOnly||this.atLimit(e)||this.commit(this.stepped(e*this.stepSize))&&this.shadowRoot?.activeElement!==this.input&&this.announce()}announce(){let e=this.renderRoot.querySelector(".status");if(!e)return;let t=this.value,i=t===null?"":this.valueText??String(t);e.textContent="",requestAnimationFrame(()=>{e.textContent=i})}[J](){return{keeps:({step:e})=>e===0}}render(){let e=this.isDisabled,t=o=>this.readOnly||this.atLimit(o),i=o=>this.getAttribute(o)??h,n=o=>{let r=o>0;return u`<button
        part=${r?"increment-button":"decrement-button"}
        class="field-button"
        type="button"
        tabindex="-1"
        aria-label=${r?this.incrementLabel??this.localize.term("increase"):this.decrementLabel??this.localize.term("decrease")}
        aria-controls="input"
        aria-disabled=${t(o)?"true":"false"}
        ?disabled=${e}
        ?hidden=${this.noButtons}
        @pointerdown=${this.handleButtonPointerdown}
        @click=${()=>this.press(o)}
      >
        ${r?Ja:Za}
      </button>`};return u`<div part="base">
      <label part="label" for="input" ?hidden=${!this.hasLabel&&!this.label}>
        <slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot>
      </label>
      <div part="field" @pointerdown=${this.handleFieldPointerdown}>
        <span part="start" ?hidden=${!this.hasStart}>
          <slot name="start" @slotchange=${this.handleSlotChange}></slot>
        </span>
        <input
          part="input"
          id="input"
          type="number"
          min=${this.min??h}
          max=${this.max??h}
          step=${String(this.step)}
          .value=${he(this.fieldText)}
          ?disabled=${e}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          placeholder=${this.placeholder||h}
          autocomplete=${this.autocomplete||h}
          aria-valuetext=${this.valueText??h}
          inputmode=${this.keyboard}
          enterkeyhint=${i("enterkeyhint")}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @keydown=${this.handleKeydown}
          @wheel=${this.handleWheel}
        />
        <span part="end" ?hidden=${!this.hasEnd}>
          <slot name="end" @slotchange=${this.handleSlotChange}></slot>
        </span>
        ${n(-1)} ${n(1)}
      </div>
      <div part="hint" ?hidden=${!this.hasHint}>
        <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
      </div>
      ${this.renderError()}
      <span class="status" role="status"></span>
    </div>`}};ve([l({attribute:"value",converter:Qa,reflect:!0})],Y.prototype,"defaultValue",null);ve([l({converter:be,reflect:!0})],Y.prototype,"min",void 0);ve([l({converter:be,reflect:!0})],Y.prototype,"max",void 0);ve([l({converter:el,reflect:!0})],Y.prototype,"step",void 0);ve([l({attribute:"page-step",converter:be})],Y.prototype,"pageStep",void 0);ve([l({attribute:!1})],Y.prototype,"valueFormatter",void 0);ve([l({attribute:"increment-label"})],Y.prototype,"incrementLabel",void 0);ve([l({attribute:"decrement-label"})],Y.prototype,"decrementLabel",void 0);ve([l({type:Boolean,reflect:!0,attribute:"no-buttons"})],Y.prototype,"noButtons",void 0);Y=ve([f("minnow-spinbutton")],Y);var tl=v`
  :host {
    display: block;
    block-size: 100%;
    --_size: var(--minnow-window-splitter-size, var(--minnow-target-size-min));
    --_line-width: var(--minnow-window-splitter-line-width, var(--minnow-border-width));
    --_line: var(--minnow-window-splitter-line-color, var(--minnow-color-border));
    --_line-active: var(--minnow-window-splitter-line-color-hover, var(--minnow-color-action-bg));
  }

  :host([hidden]) {
    display: none;
  }

  [part][hidden] {
    display: none;
  }

  [part='base'] {
    /* --_value is set on this element by the component, so the track is computed here. */
    --_primary: calc((100% - var(--_size)) * var(--_value) / 100);
    display: grid;
    block-size: 100%;
    min-block-size: 0;
    grid-template-columns: var(--_primary) var(--_size) minmax(0, 1fr);
    grid-template-rows: minmax(0, 1fr);
    grid-template-areas: 'primary splitter secondary';
  }

  :host([primary-position='end']) [part='base'] {
    grid-template-columns: minmax(0, 1fr) var(--_size) var(--_primary);
    grid-template-areas: 'secondary splitter primary';
  }

  :host([orientation='horizontal']) [part='base'] {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: var(--_primary) var(--_size) minmax(0, 1fr);
    grid-template-areas: 'primary' 'splitter' 'secondary';
  }

  :host([orientation='horizontal'][primary-position='end']) [part='base'] {
    grid-template-rows: minmax(0, 1fr) var(--_size) var(--_primary);
    grid-template-areas: 'secondary' 'splitter' 'primary';
  }

  /* Named areas, so a hidden (collapsed) primary pane doesn't move the others. */
  [part='primary'] {
    grid-area: primary;
  }

  [part='secondary'] {
    grid-area: secondary;
  }

  [part='splitter'] {
    grid-area: splitter;
  }

  [part='primary'],
  [part='secondary'] {
    min-inline-size: 0;
    min-block-size: 0;
    overflow: auto;
  }

  [part='splitter'] {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: col-resize;
    touch-action: none;
  }

  :host([orientation='horizontal']) [part='splitter'] {
    cursor: row-resize;
  }

  :host([fixed]) [part='splitter'] {
    cursor: pointer;
  }

  :host([disabled]) [part='splitter'] {
    cursor: default;
  }

  /* While dragging, text in the panes isn't selected by the moving pointer. */
  [part='base'][data-dragging] {
    user-select: none;
  }

  /* The visible line, centred across the hit area. */
  [part='handle'] {
    box-sizing: border-box;
    block-size: 100%;
    inline-size: 0;
    border-inline-start: var(--_line-width) solid var(--_line);
    pointer-events: none;
  }

  :host([orientation='horizontal']) [part='handle'] {
    block-size: 0;
    inline-size: 100%;
    border-inline-start: none;
    border-block-start: var(--_line-width) solid var(--_line);
  }

  @media (hover: hover) {
    :host(:not([disabled])) [part='splitter']:hover [part='handle'] {
      border-color: var(--_line-active);
    }
  }

  [part='base'][data-dragging] [part='handle'],
  [part='splitter']:focus-visible [part='handle'] {
    border-color: var(--_line-active);
  }

  /* Focus: a ring around the hit area, inside it so a pane's edge doesn't clip it (CLAUDE.md 3.5). */
  [part='splitter']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-window-splitter-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-window-splitter-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: calc(
      -1 * var(--minnow-window-splitter-focus-ring-width, var(--minnow-focus-ring-width))
    );
  }

  /* A pane that scrolls with nothing focusable inside takes focus so it can be scrolled. */
  [part='primary']:focus-visible,
  [part='secondary']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-window-splitter-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-window-splitter-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: calc(
      -1 * var(--minnow-window-splitter-focus-ring-width, var(--minnow-focus-ring-width))
    );
  }

  [part='splitter']:focus:not(:focus-visible) {
    outline-style: none;
  }

  :host([disabled]) [part='handle'] {
    border-color: var(--minnow-window-splitter-fg-disabled, var(--minnow-color-disabled-fg));
  }

  @media (forced-colors: active) {
    :host {
      --_line: CanvasText;
      --_line-active: Highlight;
      --minnow-window-splitter-focus-ring-color: Highlight;
      --minnow-window-splitter-fg-disabled: GrayText;
    }

    [part='handle'] {
      forced-color-adjust: none;
    }

    [part='splitter'] {
      box-shadow: none;
    }
  }
`,wo='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable]:not([contenteditable="false"]), summary, iframe';function il(e){return e.matches(wo)||e.shadowRoot?.delegatesFocus||e.querySelector(wo)?!0:[...e.querySelectorAll("*")].some(t=>t.shadowRoot?.delegatesFocus===!0)}function nl(e){return e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1}function Dr(e,t){let i=nl(e)&&!e.hidden&&!t.some(il);return i?e.tabIndex=0:e.removeAttribute("tabindex"),i}var V=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},rn,I=class extends m{constructor(){super(...arguments),this.defaultValue=50,this.min=0,this.max=100,this.step=5,this.orientation="vertical",this.primaryPosition="start",this.collapsed=!1,this.fixed=!1,this.disabled=!1,this.valueRaw=void 0,this.focusLeavingPane=!1,this.handleSlotChange=()=>{this.requestUpdate(),this.observePanes()},this.resizeObserver=typeof ResizeObserver>"u"?null:new ResizeObserver(()=>this.syncPaneFocus()),this.handleKeydown=e=>{if(this.disabled||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==="Enter"){e.preventDefault(),this.userSet({collapsed:!this.collapsed});return}if(this.fixed)return;let t=this.orientation!=="horizontal",i=t?"ArrowLeft":"ArrowUp",n=t?"ArrowRight":"ArrowDown",{min:o,max:r}=this.bounds,s;if(e.key===i||e.key===n){let a=e.key===n===this.primaryBeforeSplitter;if(this.collapsed){if(!a)return;s=Math.max(o,this.step)}else s=this.value+(a?this.step:-this.step)}else if(e.key==="Home")s=o;else if(e.key==="End")s=r;else return;e.preventDefault(),this.userSet({value:s})},this.drag=null,this.handlePointerDown=e=>{if(this.disabled||e.button!==0||!e.isPrimary)return;let t=e.currentTarget;e.preventDefault(),t.focus({preventScroll:!0});try{t.setPointerCapture(e.pointerId)}catch{}this.drag={pointerId:e.pointerId,x:e.clientX,y:e.clientY,moved:!1}},this.handlePointerMove=e=>{let t=this.drag;if(!(!t||e.pointerId!==t.pointerId)){if(!t.moved){if(Math.hypot(e.clientX-t.x,e.clientY-t.y)<rn.dragThreshold||this.fixed)return;t.moved=!0,this.renderRoot.querySelector('[part="base"]')?.setAttribute("data-dragging","")}this.userSet({value:this.valueAt(e.clientX,e.clientY)})}},this.handlePointerUp=e=>{let t=this.drag;!t||e.pointerId!==t.pointerId||(this.drag=null,this.renderRoot.querySelector('[part="base"]')?.removeAttribute("data-dragging"),!t.moved&&e.type==="pointerup"&&this.userSet({collapsed:!this.collapsed}))}}static{rn=this}static{this.styles=tl}get bounds(){return Dn(this.min,this.max,.01)}get value(){return this.collapsed?0:K(this.valueRaw??this.defaultValue,this.bounds)}set value(e){let t=this.value;this.valueRaw=Number(e),this.requestUpdate("value",t)}collapse(){this.collapsed=!0}expand(){this.collapsed=!1}toggle(e){this.collapsed=e??!this.collapsed}get valueText(){let e=this.valueFormatter?.(this.value,this.collapsed);return e?String(e):void 0}get splitter(){return this.renderRoot?.querySelector('[part="splitter"]')??null}get primaryPane(){return[...this.children].find(e=>e.getAttribute("slot")==="primary")??null}get labelElement(){return this.labelledby?this.getRootNode().getElementById?.(this.labelledby)??null:null}willUpdate(e){if(super.willUpdate(e),e.has("collapsed")&&this.collapsed){let t=this.renderRoot?.querySelector('[part="primary"]'),i=document.activeElement;for(;i?.shadowRoot?.activeElement;)i=i.shadowRoot.activeElement;let n=i!==null&&(this.primaryPane?.contains(i)===!0||t?.contains(i)===!0);this.focusLeavingPane=n}}updated(e){super.updated(e);let t=this.splitter;if(!t)return;(e.has("collapsed")||e.has("value"))&&this.syncPaneFocus(),this.focusLeavingPane&&(this.focusLeavingPane=!1,t.focus());let i=this.primaryPane,n=t.ariaControlsElements??[];(n.length!==(i?1:0)||n[0]!==i)&&(t.ariaControlsElements=i?[i]:null);let o=this.labelElement,r=t.ariaLabelledByElements??[];(r.length!==(o?1:0)||r[0]!==o)&&(t.ariaLabelledByElements=o?[o]:null)}observePanes(){let e=this.resizeObserver;if(e){e.disconnect();for(let t of["primary","secondary"]){let i=this.renderRoot?.querySelector(`[part="${t}"]`);if(!i)continue;e.observe(i);let n=i.querySelector("slot");for(let o of n?.assignedElements({flatten:!0})??[])e.observe(o)}this.syncPaneFocus()}}syncPaneFocus(){for(let e of["primary","secondary"]){let t=this.renderRoot?.querySelector(`[part="${e}"]`);if(!t)continue;let i=t.querySelector("slot");Dr(t,i?.assignedElements({flatten:!0})??[])}}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.observePanes()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect()}firstUpdated(){this.observePanes()}emitResize(){this.dispatchEvent(new CustomEvent("minnow-resize",{detail:{value:this.value,collapsed:this.collapsed},bubbles:!0,composed:!0}))}userSet(e){let t=`${this.value}|${this.collapsed}`;e.value!==void 0&&(this.valueRaw=K(e.value,this.bounds),this.collapsed=!1),e.collapsed!==void 0&&(this.collapsed=e.collapsed),`${this.value}|${this.collapsed}`!==t&&(this.requestUpdate(),this.emitResize())}get primaryBeforeSplitter(){let e=this.primaryPosition!=="end";if(this.orientation==="horizontal")return e;let t=getComputedStyle(this).direction==="rtl";return e!==t}static{this.dragThreshold=3}valueAt(e,t){let i=this.renderRoot.querySelector('[part="base"]'),n=this.splitter,o=i.getBoundingClientRect(),r=this.orientation!=="horizontal",s=r?o.width:o.height,a=r?n.offsetWidth:n.offsetHeight,d=s-a;if(d<=0)return this.value;let c=this.primaryBeforeSplitter;return((r?c?e-o.left:o.right-e:c?t-o.top:o.bottom-t)-a/2)/d*100}render(){let e=this.value,t=this.valueText,i=!!(this.labelledby&&this.labelElement),n=u`<div part="primary" ?hidden=${this.collapsed} ?inert=${this.collapsed}>
      <slot name="primary" @slotchange=${this.handleSlotChange}></slot>
    </div>`,o=u`<div part="secondary">
      <slot name="secondary"></slot>
    </div>`,r=u`<div
      part="splitter"
      role="separator"
      tabindex=${this.disabled?h:"0"}
      aria-orientation=${this.orientation==="horizontal"?"horizontal":"vertical"}
      aria-valuenow=${String(e)}
      aria-valuemin="0"
      aria-valuemax=${String(this.bounds.max)}
      aria-valuetext=${t??h}
      aria-label=${!i&&this.label?this.label:h}
      aria-disabled=${this.disabled?"true":h}
      @keydown=${this.handleKeydown}
      @pointerdown=${this.handlePointerDown}
      @pointermove=${this.handlePointerMove}
      @pointerup=${this.handlePointerUp}
      @pointercancel=${this.handlePointerUp}
    >
      <span part="handle" aria-hidden="true"></span>
    </div>`,s=this.primaryPosition!=="end";return u`<div part="base" style=${`--_value: ${e}`}>
      ${s?n:o} ${r} ${s?o:n}
    </div>`}};V([l({attribute:"value",converter:Q(50),reflect:!0})],I.prototype,"defaultValue",void 0);V([l({converter:Q(0),reflect:!0})],I.prototype,"min",void 0);V([l({converter:Q(100),reflect:!0})],I.prototype,"max",void 0);V([l({converter:Q(5),reflect:!0})],I.prototype,"step",void 0);V([l({reflect:!0})],I.prototype,"orientation",void 0);V([l({attribute:"primary-position",reflect:!0})],I.prototype,"primaryPosition",void 0);V([l({type:Boolean,reflect:!0})],I.prototype,"collapsed",void 0);V([l({type:Boolean,reflect:!0})],I.prototype,"fixed",void 0);V([l()],I.prototype,"label",void 0);V([l()],I.prototype,"labelledby",void 0);V([l({attribute:!1})],I.prototype,"valueFormatter",void 0);V([l({type:Boolean,reflect:!0})],I.prototype,"disabled",void 0);I=rn=V([f("minnow-window-splitter")],I);var ol=v`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: flex;
    flex-direction: column;
    gap: var(--minnow-feed-gap, var(--minnow-space-4));
  }
`,st=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},sn;function rl(e){e.role="feed"}var sl={fromAttribute:e=>{if(e===null||e.trim()==="")return;let t=Number(e);return Number.isFinite(t)?t:void 0},toAttribute:e=>e===void 0?null:String(e)},al='input, textarea, select, [contenteditable]:not([contenteditable="false"])';function Ir(e){return!(e instanceof HTMLElement)||e.closest("[inert]")||e.hidden||"disabled"in e&&e.disabled===!0||typeof e.checkVisibility=="function"&&!e.checkVisibility()?!1:e.shadowRoot?.delegatesFocus?[...e.shadowRoot.querySelectorAll("*")].some(t=>t instanceof HTMLElement&&t.tabIndex>=0&&Ir(t)):e.tabIndex>=0}function ll(e,t){let i=[...(e.ownerDocument.body??e.ownerDocument.documentElement).querySelectorAll("*")].filter(o=>!e.contains(o)&&o!==e),n=o=>!!(e.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_FOLLOWING);return(t==="after"?i.filter(n):i.filter(o=>!n(o)).reverse()).find(Ir)??null}var yo={nonCard:!1},ke=class extends m{static{sn=this}static{this.styles=ol}constructor(){super(),this.internals=this.attachInternals(),this.total=void 0,this.complete=!1,this.busy=!1,this.loadThreshold=2,this.managed=new Set,this.childObserver=new MutationObserver(e=>{this.recoverFocus(e),this.requestUpdate()}),this.focusedArticle=null,this.focusedIndex=-1,this.userScrolled=!1,this.handleScroll=()=>{this.userScrolled||(this.userScrolled=!0,this.observeEnd(this.articles))},this.loadedAtLastLoad=-1,this.endObserver=typeof IntersectionObserver=="function"?new IntersectionObserver(e=>{this.userScrolled&&e.some(t=>t.isIntersecting)&&this.maybeLoad()}):null,this.handleKeydown=e=>{if(e.defaultPrevented||e.altKey||e.metaKey)return;let t=e.composedPath(),i=this.articleIndexOf(t[0]??null);if(i<0)return;let n=this.articles;if((e.key==="PageDown"||e.key==="PageUp")&&!e.ctrlKey&&!e.shiftKey){let o=t[0];if(o instanceof Element&&o.matches(al))return;let r=n[i+(e.key==="PageDown"?1:-1)];if(!r){e.key==="PageDown"&&this.maybeLoad();return}e.preventDefault(),r.focus();return}if((e.key==="End"||e.key==="Home")&&e.ctrlKey&&!e.shiftKey){let o=ll(this,e.key==="End"?"after":"before");if(!o)return;e.preventDefault(),o.focus()}},this.handleFocusin=e=>{let t=this.articleIndexOf(e.composedPath()[0]??null);t<0||(this.focusedArticle=this.articles[t],this.focusedIndex=t,t>=this.articles.length-Math.max(1,this.loadThreshold)&&this.maybeLoad())},rl(this.internals)}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.childObserver.observe(this,{childList:!0}),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("focusin",this.handleFocusin);for(let e of["scroll","wheel","touchmove"])window.addEventListener(e,this.handleScroll,{capture:!0,passive:!0});this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.childObserver.disconnect(),this.endObserver?.disconnect(),this.removeEventListener("keydown",this.handleKeydown),this.removeEventListener("focusin",this.handleFocusin);for(let e of["scroll","wheel","touchmove"])window.removeEventListener(e,this.handleScroll,{capture:!0})}get setSize(){return this.total!==void 0&&this.total>=0?this.total:this.complete?this.articles.length:-1}updated(e){super.updated(e),this.syncName(),this.internals.ariaBusy=String(this.busy),this.syncArticles()}syncName(){let e=this.getRootNode(),t=this.labelledby?e.getElementById?.(this.labelledby):null;this.internals.ariaLabelledByElements=t?[t]:null,this.internals.ariaLabel=t?null:this.label??null}syncArticles(){let e=this.articles,t=this.setSize;e.forEach((i,n)=>i[Qi]({posinset:n+1,setsize:t}));for(let i of this.managed)!e.includes(i)&&!(i.parentElement instanceof sn)&&i[Qi](null);this.managed=new Set(e),this.observeEnd(e),!yo.nonCard&&[...this.children].some(i=>!(i instanceof Qe))&&(yo.nonCard=!0,console.warn("minnow-feed: a feed holds only <minnow-card> articles. Other children are not numbered or reachable with Page Down; put the content in a card, and the feed title before the feed (labelledby).",this))}get articles(){return[...this.children].filter(e=>e instanceof Qe)}async updateArticles(e){this.busy=!0;try{await e()}finally{this.busy=!1}}articleIndexOf(e){let t=this.articles;return e instanceof Node?t.findIndex(i=>i===e||i.contains(e)):-1}maybeLoad(){let e=this.articles.length;this.busy||this.complete||e===this.loadedAtLastLoad||(this.loadedAtLastLoad=e,this.dispatchEvent(new CustomEvent("minnow-load",{detail:{loaded:e},bubbles:!0,composed:!0})))}observeEnd(e){let t=this.endObserver;if(t&&(t.disconnect(),!this.complete))for(let i of e.slice(-Math.max(1,this.loadThreshold)))t.observe(i)}recoverFocus(e){let t=this.focusedArticle;if(!t||this.contains(t)||!e.some(o=>[...o.removedNodes].includes(t)))return;this.focusedArticle=null;let i=document.activeElement;if(i&&i!==document.body&&i!==document.documentElement)return;let n=this.articles;n[Math.min(this.focusedIndex,n.length-1)]?.focus()}render(){return u`<div part="base"><slot></slot></div>`}};st([l()],ke.prototype,"label",void 0);st([l()],ke.prototype,"labelledby",void 0);st([l({converter:sl})],ke.prototype,"total",void 0);st([l({type:Boolean,reflect:!0})],ke.prototype,"complete",void 0);st([l({type:Boolean,reflect:!0})],ke.prototype,"busy",void 0);st([l({type:Number,attribute:"load-threshold"})],ke.prototype,"loadThreshold",void 0);ke=sn=st([f("minnow-feed")],ke);var dl=v`
  :host {
    --_line: var(--minnow-comparison-divider-width, var(--minnow-border-width));
    --_line-color: var(--minnow-comparison-divider-color, var(--minnow-color-surface));
    --_edge: var(--minnow-comparison-divider-edge-color, var(--minnow-color-text));
    --_handle: var(--minnow-comparison-handle-size, var(--minnow-target-size-min));
    --_handle-bg: var(--minnow-comparison-handle-bg, var(--minnow-color-surface));
    --_handle-fg: var(--minnow-comparison-handle-fg, var(--minnow-color-text));
    --_label-bg: var(--minnow-comparison-label-bg, var(--minnow-color-surface-inverse));
    --_label-fg: var(--minnow-comparison-label-fg, var(--minnow-color-text-inverse));
    --_ring-color: var(--minnow-comparison-focus-ring-color, var(--minnow-focus-ring-color));
    --_ring-width: var(--minnow-comparison-focus-ring-width, var(--minnow-focus-ring-width));
    --_ring-offset: var(--minnow-comparison-focus-ring-offset, var(--minnow-focus-ring-offset));
    --_ring-inner: var(--minnow-comparison-focus-ring-inner-color, var(--minnow-color-surface));
    --_motion: var(--minnow-comparison-motion-duration, var(--minnow-motion-duration-short));
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    position: relative;
    overflow: hidden;
    isolation: isolate;
    inline-size: fit-content;
    max-inline-size: 100%;
    border-radius: var(--minnow-comparison-radius, var(--minnow-radius-none));
  }

  [part='before'] ::slotted(*) {
    display: block;
    max-inline-size: 100%;
    block-size: auto;
  }

  [part='after'] {
    position: absolute;
    inset: 0;
    clip-path: inset(0 0 0 var(--_position));
  }

  :host(:dir(rtl)) [part='after'] {
    clip-path: inset(0 var(--_position) 0 0);
  }

  :host([orientation='vertical']) [part='after'] {
    clip-path: inset(var(--_position) 0 0 0);
  }

  [part='after'] ::slotted(*) {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
  }

  /* Captions */
  [part='before-label'],
  [part='after-label'] {
    position: absolute;
    z-index: 1;
    inset-block-start: var(--minnow-comparison-label-inset, var(--minnow-space-2));
    padding-block: var(--minnow-comparison-label-padding, var(--minnow-space-1));
    padding-inline: var(--minnow-comparison-label-padding, var(--minnow-space-2));
    border-radius: var(--minnow-comparison-label-radius, var(--minnow-radius-sm));
    background: var(--_label-bg);
    color: var(--_label-fg);
    font-size: var(--minnow-comparison-label-font-size, var(--minnow-type-label-sm-font-size));
    line-height: var(
      --minnow-comparison-label-line-height,
      var(--minnow-type-label-sm-line-height)
    );
    font-weight: var(
      --minnow-comparison-label-font-weight,
      var(--minnow-type-label-sm-font-weight)
    );
    letter-spacing: var(
      --minnow-comparison-label-letter-spacing,
      var(--minnow-type-label-sm-letter-spacing)
    );
    pointer-events: none;
    transition: opacity var(--_motion);
  }

  [part='before-label'][hidden],
  [part='after-label'][hidden] {
    display: none;
  }

  [part='before-label'] {
    inset-inline-start: var(--minnow-comparison-label-inset, var(--minnow-space-2));
  }

  [part='after-label'] {
    inset-inline-end: var(--minnow-comparison-label-inset, var(--minnow-space-2));
  }

  :host([orientation='vertical']) [part='after-label'] {
    inset-block: auto var(--minnow-comparison-label-inset, var(--minnow-space-2));
    inset-inline: var(--minnow-comparison-label-inset, var(--minnow-space-2)) auto;
  }

  [data-faded] {
    opacity: 0;
  }

  @media (prefers-reduced-motion: reduce) {
    [part='before-label'],
    [part='after-label'] {
      transition-duration: 0s;
    }
  }

  /* The range: transparent, over the frame, overhanging by half a thumb at each end. */
  [part='input'] {
    position: absolute;
    z-index: 2;
    inset-block: 0;
    inset-inline: calc(var(--_handle) / -2);
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    cursor: ew-resize;
    touch-action: pan-y;
    -webkit-tap-highlight-color: transparent;
    appearance: none;
    -webkit-appearance: none;
  }

  /* Logical insets follow the range's own writing mode: in vertical-lr its inline axis is
     vertical, so the overhang is \`inset-inline\` (top and bottom of the frame). */
  :host([orientation='vertical']) [part='input'] {
    inset-block: 0;
    inset-inline: calc(var(--_handle) / -2);
    writing-mode: vertical-lr;
    direction: ltr;
    cursor: ns-resize;
    touch-action: pan-x;
  }

  [part='input']:focus {
    outline: none;
  }

  [part='input']::-webkit-slider-runnable-track {
    block-size: 100%;
    background: transparent;
  }

  [part='input']::-moz-range-track {
    block-size: 100%;
    background: transparent;
  }

  [part='input']::-webkit-slider-thumb {
    inline-size: var(--_handle);
    block-size: 100%;
    border: 0;
    background: transparent;
    -webkit-appearance: none;
    appearance: none;
  }

  [part='input']::-moz-range-thumb {
    inline-size: var(--_handle);
    block-size: 100%;
    border: 0;
    border-radius: 0;
    background: transparent;
  }

  [part='input']::-moz-range-progress {
    background: transparent;
  }

  /* The divider: a line with a contrasting edge each side, the handle centred on it. */
  [part='divider'] {
    position: absolute;
    z-index: 1;
    inset-block: 0;
    inset-inline-start: var(--_position);
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: content-box;
    inline-size: var(--_line);
    margin-inline-start: calc(var(--_line) / -2 - var(--minnow-border-width));
    border-inline: var(--minnow-border-width) solid var(--_edge);
    background: var(--_line-color);
    pointer-events: none;
  }

  :host([orientation='vertical']) [part='divider'] {
    inset-block: var(--_position) auto;
    inset-inline: 0;
    inline-size: auto;
    block-size: var(--_line);
    margin-inline-start: 0;
    margin-block-start: calc(var(--_line) / -2 - var(--minnow-border-width));
    border-inline: 0;
    border-block: var(--minnow-border-width) solid var(--_edge);
  }

  [part='handle'] {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    inline-size: var(--_handle);
    block-size: var(--_handle);
    border: var(--minnow-border-width) solid var(--_handle-fg);
    border-radius: var(--minnow-radius-full);
    background: var(--_handle-bg);
    color: var(--_handle-fg);
  }

  :host([orientation='vertical']) [part='handle'] svg {
    rotate: 90deg;
  }

  /* Focus: the ring on the handle, two-tone (CLAUDE.md 3.5). */
  [part='input']:focus-visible + [part='divider'] [part='handle'] {
    outline: var(--_ring-width) solid var(--_ring-color);
    outline-offset: var(--_ring-offset);
    box-shadow: 0 0 0 var(--_ring-offset) var(--_ring-inner);
  }

  @media (forced-colors: active) {
    :host {
      --_line-color: CanvasText;
      --_edge: Canvas;
      --_handle-bg: Canvas;
      --_handle-fg: CanvasText;
      --_label-bg: Canvas;
      --_label-fg: CanvasText;
      --_ring-color: Highlight;
    }

    [part='before-label'],
    [part='after-label'] {
      border: var(--minnow-border-width) solid CanvasText;
    }

    [part='handle'],
    [part='input']:focus-visible + [part='divider'] [part='handle'] {
      box-shadow: none;
    }

    [part='input'] {
      forced-color-adjust: none;
    }
  }
`,at=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},hl=["horizontal","vertical"],cl={fromAttribute:e=>e==="vertical"?"vertical":"horizontal",toAttribute:e=>e};function Vi(e){let t=Number(e);return Number.isFinite(t)?Math.min(100,Math.max(0,Math.round(t))):50}var ul=k`<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>`,_e=class extends m{constructor(){super(...arguments),this.position=50,this.orientation="horizontal",this.localize=new A(this),this.handleInput=e=>{let t=e.target;this.inputSinceChange=!0,this.position=Vi(Number(t.value))},this.inputSinceChange=!1,this.handleChange=()=>{this.inputSinceChange&&(this.inputSinceChange=!1,this.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleKeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;let t=e.currentTarget,i=this.orientation==="vertical",n;if(i&&(e.key==="ArrowUp"||e.key==="ArrowDown")?n=e.key==="ArrowDown"?1:-1:n=In(e.key,{step:1,pageStep:10,rightToLeft:!i&&getComputedStyle(t).direction==="rtl"}),n===null)return;e.preventDefault();let o=Vi(this.position+n);o!==this.position&&(t.value=String(o),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleSlotChange=()=>{this.requestUpdate()}}static{this.styles=dl}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}get input(){return this.renderRoot?.querySelector('[part="input"]')??null}[E](){return this.input}get beforeCaption(){return this.beforeSlotText||this.beforeLabel||this.localize.term("comparisonBefore")}get afterCaption(){return this.afterSlotText||this.afterLabel||this.localize.term("comparisonAfter")}get currentValueText(){let e=this.position,t=this.valueFormatter?.(e);return t?String(t):this.localize.term("comparisonValue",e,100-e,this.beforeCaption,this.afterCaption)}willUpdate(e){super.willUpdate(e);let t=Vi(this.position);t!==this.position&&(this.position=t);let i=n=>{let o=[...this.children].filter(r=>r.getAttribute("slot")===n);if(o.length)return o.map(r=>r.textContent??"").join(" ").replace(/\s+/g," ").trim()};this.beforeSlotText=i("before-label"),this.afterSlotText=i("after-label")}render(){let e=this.position,t=this.orientation==="vertical",i=this.beforeSlotText!==void 0||!!this.beforeLabel,n=this.afterSlotText!==void 0||!!this.afterLabel;return u`<div part="base" style=${`--_position: ${e}%`}>
      <span part="before-label" ?hidden=${!i} ?data-faded=${e<10}>
        <slot name="before-label" @slotchange=${this.handleSlotChange}
          >${this.beforeLabel??""}</slot
        >
      </span>
      <div part="before"><slot name="before"></slot></div>
      <span part="after-label" ?hidden=${!n} ?data-faded=${e>90}>
        <slot name="after-label" @slotchange=${this.handleSlotChange}
          >${this.afterLabel??""}</slot
        >
      </span>
      <div part="after"><slot name="after"></slot></div>
      <input
        part="input"
        type="range"
        min="0"
        max="100"
        step="1"
        .value=${he(String(e))}
        aria-label=${this.label||this.localize.term("comparisonDivider")}
        aria-valuetext=${this.currentValueText}
        aria-orientation=${t?"vertical":h}
        @input=${this.handleInput}
        @change=${this.handleChange}
        @keydown=${this.handleKeydown}
      />
      <div part="divider" aria-hidden="true">
        <div part="handle"><slot name="handle">${ul}</slot></div>
      </div>
    </div>`}};at([l({converter:Q(50),reflect:!0})],_e.prototype,"position",void 0);at([l({converter:cl,reflect:!0})],_e.prototype,"orientation",void 0);at([l({attribute:"before-label"})],_e.prototype,"beforeLabel",void 0);at([l({attribute:"after-label"})],_e.prototype,"afterLabel",void 0);at([l()],_e.prototype,"label",void 0);at([l({attribute:!1})],_e.prototype,"valueFormatter",void 0);_e=at([f("minnow-comparison")],_e);var Et=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},Pr="minnow-internal-radio-change";function pl(e){e.parentElement?.dispatchEvent(new Event(Pr))}var ze=class extends Ge{constructor(){super(...arguments),this.value="",this.checked=!1,this.disabled=!1}createRenderRoot(){return this}updated(){pl(this)}};Et([l({reflect:!0})],ze.prototype,"value",void 0);Et([l({type:Boolean,reflect:!0})],ze.prototype,"checked",void 0);Et([l({type:Boolean,reflect:!0})],ze.prototype,"disabled",void 0);Et([l()],ze.prototype,"label",void 0);Et([l()],ze.prototype,"hint",void 0);ze=Et([f("minnow-radio")],ze);var ml=v`
  :host {
    display: block;
    --_size: var(
      --minnow-radio-group-control-size,
      var(--minnow-checkbox-size, var(--minnow-size-check))
    );
    --_dot: var(--minnow-radio-group-indicator-size, calc(var(--_size) / 2));
    --_border-width: var(
      --minnow-radio-group-border-width,
      var(--minnow-checkbox-border-width, var(--minnow-border-width))
    );
    --_border: var(
      --minnow-radio-group-border-color,
      var(--minnow-checkbox-border-color, var(--minnow-color-border))
    );
    --_border-hover: var(
      --minnow-radio-group-border-color-hover,
      var(--minnow-checkbox-border-color-hover, var(--minnow-color-action-bg))
    );
    --_bg: var(--minnow-radio-group-bg, var(--minnow-checkbox-bg, var(--minnow-color-surface)));
    --_bg-checked: var(
      --minnow-radio-group-bg-checked,
      var(--minnow-checkbox-bg-checked, var(--minnow-color-action-bg))
    );
    --_bg-checked-hover: var(
      --minnow-radio-group-bg-checked-hover,
      var(--minnow-checkbox-bg-checked-hover, var(--minnow-color-action-bg-hover))
    );
    --_indicator: var(
      --minnow-radio-group-indicator-color,
      var(--minnow-checkbox-indicator-color, var(--minnow-color-action-fg))
    );
    --_fg: var(--minnow-radio-group-fg, var(--minnow-checkbox-fg, var(--minnow-color-text)));
    --_border-disabled: var(
      --minnow-radio-group-border-color-disabled,
      var(--minnow-checkbox-border-color-disabled, var(--minnow-color-disabled-fg))
    );
    --_bg-disabled: var(
      --minnow-radio-group-bg-disabled,
      var(--minnow-checkbox-bg-disabled, var(--minnow-color-disabled-bg))
    );
    --_fg-disabled: var(
      --minnow-radio-group-fg-disabled,
      var(--minnow-checkbox-fg-disabled, var(--minnow-color-disabled-fg))
    );
    --_gap: var(--minnow-radio-group-gap, var(--minnow-checkbox-gap, var(--minnow-space-2)));
    --_row-gap: var(--minnow-radio-group-row-gap, var(--minnow-space-2));
    --_min-size: var(
      --minnow-radio-group-min-size,
      var(--minnow-checkbox-min-size, var(--minnow-target-size-min))
    );
    --_hint-fg: var(--minnow-radio-group-hint-fg, var(--minnow-color-text-subtle));
    --_error-fg: var(--minnow-radio-group-error-fg, var(--minnow-color-danger-icon));
    --_ring-color: var(
      --minnow-radio-group-focus-ring-color,
      var(--minnow-checkbox-focus-ring-color, var(--minnow-focus-ring-color))
    );
    --_ring-width: var(
      --minnow-radio-group-focus-ring-width,
      var(--minnow-checkbox-focus-ring-width, var(--minnow-focus-ring-width))
    );
    --_ring-offset: var(
      --minnow-radio-group-focus-ring-offset,
      var(--minnow-checkbox-focus-ring-offset, var(--minnow-focus-ring-offset))
    );
  }

  :host([hidden]) {
    display: none;
  }

  /* Two attribute selectors, so a part's own display rule never shows a hidden part. */
  [part][hidden] {
    display: none;
  }

  [part='base'] {
    display: flex;
    flex-direction: column;
    gap: var(--_gap);
    min-inline-size: 0;
    margin: var(--minnow-space-0);
    padding: var(--minnow-space-0);
    border: 0;
    color: var(--_fg);
  }

  [part='label'] {
    padding: var(--minnow-space-0);
  }

  /*
   * hide-label: the label stays the group's name. 1px is part of the visually-hidden technique
   * (some screen readers skip a zero-size element), not a theme value, so it has no token.
   */
  .visually-hidden {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* A legend holding only the hidden label takes no row. */
  :host([hide-label]) [part='label'] {
    position: absolute;
  }

  [part='hint'],
  [part='radio-hint'] {
    color: var(--_hint-fg);
  }

  [part='radios'] {
    display: flex;
    flex-direction: column;
    align-items: start;
    gap: var(--_row-gap);
  }

  :host([orientation='horizontal']) [part='radios'] {
    flex-direction: row;
    flex-wrap: wrap;
  }

  [part='radio'] {
    display: grid;
    grid-template-columns: var(--_min-size) auto;
    grid-template-areas:
      'control label'
      '. hint';
    align-items: center;
    column-gap: var(--_gap);
    box-sizing: border-box;
    min-block-size: var(--_min-size);
    padding-inline-end: var(--_gap);
    border-radius: var(--minnow-radius-box);
    cursor: pointer;
  }

  [part='control'],
  [part='indicator'] {
    grid-area: control;
    justify-self: center;
  }

  [part='control'] {
    appearance: none;
    box-sizing: border-box;
    inline-size: var(--_size);
    block-size: var(--_size);
    margin: var(--minnow-space-0);
    border-width: var(--_border-width);
    border-style: solid;
    border-color: var(--_border);
    border-radius: var(--minnow-radius-full);
    background-color: var(--_bg);
    cursor: inherit;
    transition-property: background-color, border-color;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  /* The dot, over the circle; clicks pass through it to the input. */
  [part='indicator'] {
    display: none;
    inline-size: var(--_dot);
    block-size: var(--_dot);
    border-radius: var(--minnow-radius-full);
    background-color: var(--_indicator);
    pointer-events: none;
  }

  [part='control']:checked {
    border-color: var(--_bg-checked);
    background-color: var(--_bg-checked);
  }

  [part='control']:checked + [part='indicator'] {
    display: block;
  }

  [part='radio-label'] {
    grid-area: label;
  }

  [part='radio-hint'] {
    grid-area: hint;
  }

  /* Hover only on devices that hover, so touch doesn't leave a sticky hover color. */
  @media (hover: hover) {
    [part='radio']:hover [part='control']:not(:disabled) {
      border-color: var(--_border-hover);
    }

    [part='radio']:hover [part='control']:checked:not(:disabled) {
      border-color: var(--_bg-checked-hover);
      background-color: var(--_bg-checked-hover);
    }
  }

  /* Focus: a ring around the radio and its label (APG's example), replacing the UA ring. */
  [part='radio']:has([part='control']:focus-visible) {
    outline-style: solid;
    outline-width: var(--_ring-width);
    outline-color: var(--_ring-color);
    outline-offset: var(--_ring-offset);
  }

  [part='control']:focus {
    outline-style: none;
  }

  /* Disabled: a radio, or every radio when the group is. After the checked rules, so it wins. */
  [part='radio']:has([part='control']:disabled) {
    color: var(--_fg-disabled);
    cursor: not-allowed;
  }

  [part='radio']:has([part='control']:disabled) [part='radio-hint'],
  :host(:state(disabled)) [part='label'],
  :host(:state(disabled)) [part='hint'] {
    color: var(--_fg-disabled);
  }

  [part='control']:disabled {
    border-color: var(--_border-disabled);
    background-color: var(--_bg-disabled);
  }

  [part='control']:disabled + [part='indicator'] {
    background-color: var(--_fg-disabled);
  }

  [part='error'] {
    display: flex;
    align-items: start;
    gap: var(--minnow-space-1);
    color: var(--_error-fg);
  }

  /* The icon sits on the first line of the message. */
  [part='error-icon'] {
    display: inline-flex;
    flex: none;
    margin-block-start: calc((1lh - var(--_size)) / 2);
  }

  [part='error-icon'] svg {
    display: block;
    inline-size: var(--_size);
    block-size: var(--_size);
  }

  /* System colors only, as token values (CLAUDE.md section 4). */
  @media (forced-colors: active) {
    :host {
      --_border: ButtonText;
      --_border-hover: Highlight;
      --_bg: Canvas;
      --_bg-checked: Canvas;
      --_bg-checked-hover: Canvas;
      --_indicator: CanvasText;
      --_border-disabled: GrayText;
      --_bg-disabled: Canvas;
      --_fg-disabled: GrayText;
      --_hint-fg: CanvasText;
      --_error-fg: CanvasText;
      --_ring-color: Highlight;
    }

    /* The checked rule paints the edge with the checked fill; keep the edge. */
    [part='control']:checked:not(:disabled) {
      border-color: var(--_border);
    }

    [part='indicator'] {
      forced-color-adjust: none;
    }
  }
`,lt=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function bl(e){return[...e.childNodes].some(t=>t.nodeType===Node.ELEMENT_NODE||t.nodeType===Node.TEXT_NODE&&(t.textContent??"").trim()!=="")}function vl(e){e.dispatchEvent(new Event("change",{bubbles:!0}))}var Ce=class extends se(m){constructor(){super(...arguments),this.required=!1,this.orientation="vertical",this.hideLabel=!1,this.error="",this.liveValue=void 0,this.userValidity=!1,this.authorValidity="",this.radioList=[],this.hasLabel=!1,this.hasHint=!1,this.observer=new MutationObserver(()=>this.requestUpdate()),this.focusedIndex=-1,this.handleHostClick=e=>{e.composedPath()[0]!==this||this.isDisabled||this.focus()},this.handleKeydown=e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;let t=e.target;if(this.toolbarOrientation){this.handleToolbarKeydown(e,t);return}if(e.key==="Enter"){if(e.repeat)return;Rn(e,()=>{let s=this.form;s&&Ln(s)});return}let i=getComputedStyle(t).direction==="rtl",n={ArrowDown:1,ArrowUp:-1,ArrowRight:i?-1:1,ArrowLeft:i?1:-1}[e.key];if(!n)return;e.preventDefault();let o=this.inputs,r=o.indexOf(t);for(let s=1;s<o.length;s++){let a=o[(r+n*s+o.length*s)%o.length];if(!a.disabled){a.focus(),a.click();return}}},this.toolbarOrientation=void 0,this.toolbarStop=!0,this.handleRadioChange=()=>{this.requestUpdate()},this.handleInvalid=()=>{this.userValidity||(this.userValidity=!0,this.requestUpdate())},this.handleInput=e=>{let t=this.inputs.indexOf(e.target),i=this.radioList[t];i&&(this.liveValue=i.value,this.userValidity=!0,this.requestUpdate())},this.handleChange=e=>{e.stopPropagation(),vl(this)},this.handleSlotChange=()=>{this.requestUpdate()}}static{this.styles=ml}static{this.shadowRootOptions={...m.shadowRootOptions,slotAssignment:"manual"}}get radios(){return[...this.children].filter(e=>e instanceof ze)}get checkedRadio(){let e=this.radios;if(this.liveValue!==void 0)return e.find(t=>t.value===this.liveValue)??null;for(let t=e.length-1;t>=0;t--)if(e[t].checked)return e[t];return null}get value(){return this.checkedRadio?.value??""}set value(e){let t=this.value;this.liveValue=String(e??""),this.requestUpdate("value",t)}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.addEventListener(Pr,this.handleRadioChange),this.addEventListener("invalid",this.handleInvalid),this.addEventListener("click",this.handleHostClick),this.observer.observe(this,{subtree:!0,childList:!0,characterData:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}focus(e){this.focusTarget()?.focus(e)}blur(){let e=this.shadowRoot?.activeElement;e instanceof HTMLElement&&e.blur()}focusTarget(){let e=this.inputs;return e.find(t=>t.checked&&!t.disabled)??e.find(t=>!t.disabled)??null}setCustomValidity(e){this.authorValidity=String(e),super.setCustomValidity(this.error||this.authorValidity)}formResetCallback(){this.liveValue=void 0,this.userValidity=!1,this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&(this.value=e)}formValue(){let e=this.checkedRadio;return e?{value:e.value,state:e.value}:{value:null}}get inputs(){return[...this.renderRoot?.querySelectorAll('[part="control"]')??[]]}validationTarget(){let e=this.inputs,t=this.checkedRadio,i=this.radios;return e.length===0||e.length!==i.length?null:(e.forEach((n,o)=>{n.required=this.required,n.disabled=this.isDisabled||i[o].disabled,n.checked=i[o]===t}),e.find(n=>!n.disabled)??e[0])}get shownError(){return this.error?this.error:!this.userValidity||this.isDisabled?"":this.internals.validationMessage}willUpdate(e){super.willUpdate(e);let t=this.shadowRoot?.activeElement;this.focusedIndex=t instanceof HTMLInputElement?this.inputs.indexOf(t):-1,this.radioList=this.radios;let i=n=>[...this.children].some(o=>o.getAttribute("slot")===n);this.hasLabel=i("label"),this.hasHint=i("hint")||!!this.hint,e.has("error")&&super.setCustomValidity(this.error||this.authorValidity)}updated(e){super.updated(e),this.assignSlots(),this.toolbarStop||this.syncToolbarStop(),this.keepFocus();let t=this.shownError,i=this.renderRoot.querySelector('[part="error"]'),n=this.renderRoot.querySelector('[part="error"] [data-text]');i&&n&&n.textContent!==t&&(n.textContent=t,i.hidden=!t);let o=this.renderRoot.querySelector('[part="base"]');if(o){let r=t!=="";o.setAttribute("aria-invalid",String(r));for(let a of this.inputs)a.setAttribute("aria-invalid",String(r));let s=[this.hasHint?"hint":"",r?"error":""].filter(Boolean);s.length?o.setAttribute("aria-describedby",s.join(" ")):o.removeAttribute("aria-describedby"),this.internals.ariaInvalid=String(r),this.setCustomState("user-invalid",r)}}assignSlots(){let e=this.renderRoot,t=n=>e.querySelector(`slot[name="${n}"]`),i=[...this.children];t("label")?.assign(...i.filter(n=>n.getAttribute("slot")==="label")),t("hint")?.assign(...i.filter(n=>n.getAttribute("slot")==="hint")),this.radioList.forEach((n,o)=>{let r=t(`radio-${o}`);r&&(bl(n)?r.assign(n):r.assign())})}keepFocus(){let e=this.focusedIndex;if(this.focusedIndex=-1,e<0||this.shadowRoot?.activeElement)return;let t=this.inputs;if(e<t.length)return;let i=t[t.length-1];i&&!i.disabled&&i.focus()}[J](e){return this.toolbarOrientation=e.orientation,{stops:()=>this.inputs,keeps:()=>!1,setStop:t=>{this.toolbarStop=t,this.syncToolbarStop()},leave:()=>{this.toolbarOrientation=void 0,this.toolbarStop=!0,this.syncToolbarStop()}}}syncToolbarStop(){for(let e of this.inputs)this.toolbarStop?e.removeAttribute("tabindex"):e.getAttribute("tabindex")!=="-1"&&e.setAttribute("tabindex","-1")}handleToolbarKeydown(e,t){let i=this.toolbarOrientation==="horizontal";if(e.key==="Enter"){if(e.repeat)return;e.preventDefault(),t.checked||t.click();return}if((i?["ArrowLeft","ArrowRight"]:["ArrowUp","ArrowDown"]).includes(e.key)){e.preventDefault();return}let n=getComputedStyle(t).direction==="rtl",o=(i?{ArrowDown:1,ArrowUp:-1}:{ArrowRight:n?-1:1,ArrowLeft:n?1:-1})[e.key];if(!o)return;e.preventDefault();let r=this.inputs,s=r.indexOf(t);for(let a=1;a<r.length;a++){let d=r[(s+o*a+r.length*a)%r.length];if(!d.disabled){d.focus();return}}}render(){let e=this.checkedRadio,t=this.isDisabled;return u`<fieldset
      part="base"
      role="radiogroup"
      aria-required=${this.required?"true":h}
      ?disabled=${t}
    >
      <legend part="label">
        <span class=${this.hideLabel?"visually-hidden":""}
          ><slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot></span
        >
      </legend>
      <div part="hint" id="hint" ?hidden=${!this.hasHint}>
        <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
      </div>
      <div part="radios">
        ${this.radioList.map((i,n)=>u`<label part="radio">
              <input
                part="control"
                type="radio"
                name="radio"
                .value=${i.value}
                .checked=${he(i===e)}
                ?disabled=${t||i.disabled}
                ?required=${this.required}
                aria-labelledby=${`radio-label-${n}`}
                aria-describedby=${i.hint?`radio-hint-${n}`:h}
                @input=${this.handleInput}
                @change=${this.handleChange}
                @keydown=${this.handleKeydown}
              /><span part="indicator" aria-hidden="true"></span>
              <span part="radio-label" id=${`radio-label-${n}`}
                ><slot name=${`radio-${n}`}>${i.label??""}</slot></span
              >
              ${i.hint?u`<span part="radio-hint" id=${`radio-hint-${n}`}>${i.hint}</span>`:h}
            </label>`)}
      </div>
      <div part="error" id="error" hidden>
        <span part="error-icon" aria-hidden="true">${On}</span><span data-text></span>
      </div>
    </fieldset>`}};lt([l({type:Boolean,reflect:!0})],Ce.prototype,"required",void 0);lt([l({reflect:!0})],Ce.prototype,"orientation",void 0);lt([l()],Ce.prototype,"label",void 0);lt([l()],Ce.prototype,"hint",void 0);lt([l({type:Boolean,reflect:!0,attribute:"hide-label"})],Ce.prototype,"hideLabel",void 0);lt([l({converter:Ue,reflect:!0})],Ce.prototype,"error",void 0);Ce=lt([f("minnow-radio-group")],Ce);var gl=v`
  :host {
    display: block;
    --_gap: var(--minnow-toolbar-gap, var(--minnow-space-2));
    --_padding: var(--minnow-toolbar-padding, var(--minnow-space-1));
    --_bg: var(--minnow-toolbar-bg, var(--minnow-color-surface));
    --_border-color: var(--minnow-toolbar-border-color, var(--minnow-color-border));
    --_border-width: var(--minnow-toolbar-border-width, var(--minnow-border-width));
    --_radius: var(--minnow-toolbar-radius, var(--minnow-radius-box));
    --_separator: var(--minnow-toolbar-separator-color, var(--minnow-color-border));
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--_gap);
    box-sizing: border-box;
    padding: var(--_padding);
    border: var(--_border-width) solid var(--_border-color);
    border-radius: var(--_radius);
    background-color: var(--_bg);
  }

  :host([orientation='vertical']) [part='base'] {
    flex-direction: column;
    flex-wrap: nowrap;
    align-items: stretch;
  }

  /* A separator between groups: a line across the row, drawn by a border. */
  ::slotted([role='separator']) {
    align-self: stretch;
    box-sizing: border-box;
    inline-size: 0;
    margin: var(--minnow-space-0);
    border: none;
    border-inline-start: var(--_border-width) solid var(--_separator);
  }

  :host([orientation='vertical']) ::slotted([role='separator']) {
    inline-size: auto;
    block-size: 0;
    border-inline-start: none;
    border-block-start: var(--_border-width) solid var(--_separator);
  }

  @media (forced-colors: active) {
    :host {
      --_border-color: CanvasText;
      --_separator: CanvasText;
      --_bg: Canvas;
    }
  }
`,Ei=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function fl(e){e.role="toolbar"}var wl='a[href], area[href], button, input:not([type="hidden" i]), select, textarea, iframe, [contenteditable]:not([contenteditable="false" i]), [tabindex]',yl=/^(text|search|url|tel|email|password)$/i,xl=/^(checkbox|radio|button|submit|reset|image|color|file|number)$/i;function kl(e){return!(e instanceof HTMLElement)||e.getAttribute("role")==="separator"?!1:vt(e)||e.shadowRoot?.delegatesFocus===!0||e.matches(wl)}function _l(e){return e.disabled===!0||e.matches(":disabled")||e.closest("[inert]")?!1:e.getClientRects().length>0}function zl(e,t){for(let i=t;i;i=i.parentNode??(i instanceof ShadowRoot?i.host:null))if(i===e)return!0;return!1}function Cl(e,{event:t,step:i}){return e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable?!0:e instanceof HTMLInputElement?yl.test(e.type)?i===0||!kn(e,i):e.type==="range"?/^(ArrowLeft|ArrowRight|Home|End)$/.test(t.key):!xl.test(e.type):!1}var wt=class extends m{static{this.styles=gl}constructor(){super(),this.internals=this.attachInternals(),this.orientation="horizontal",this.handles=new Map,this.ownTabindex=new WeakMap,this.stopItem=null,this.focusedItem=null,this.focusedIndex=-1,this.observer=new MutationObserver(e=>{this.recoverFocus(e),this.sync()}),this.handleFocusin=e=>{let t=e.composedPath(),i=this.items,n=i.findIndex(o=>t.includes(o));if(!(n<0)&&(this.focusedItem=i[n],this.focusedIndex=n,this.stopItem!==i[n])){this.stopItem=i[n];for(let o of i)this.handles.has(o)&&this.setStop(o,o===this.stopItem)}},this.handleKeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.isComposing)return;let t=this.stepFor(e.key);if(t===null)return;this.sync();let i=this.items,n=e.composedPath(),o=i.find(p=>n.includes(p));if(!o)return;let r=this.handles.get(o),s={event:e,step:t};if(r?.keeps){if(r.keeps(s))return}else if(e.defaultPrevented||Cl(o,s))return;let a=this.stopsOf(i);if(a.length===0)return;let d=xe(),c=a.findIndex(p=>zl(p.el,d));c<0&&(c=a.findIndex(p=>p.item===o));let g;e.key==="Home"?g=0:e.key==="End"?g=a.length-1:g=(c+t+a.length)%a.length,e.preventDefault(),g!==c&&a[g].el.focus()},fl(this.internals)}get items(){let e=[];for(let t of this.querySelectorAll("*"))kl(t)&&t.parentElement?.closest("minnow-toolbar")===this&&(e.some(i=>i.contains(t))||e.push(t));return e}focus(e){this.sync();let t=this.stopsOf(this.items);(t.find(i=>i.item===this.stopItem)??t[0])?.el.focus(e)}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("focusin",this.handleFocusin),this.observer.observe(this,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["disabled","hidden","inert","href","type","contenteditable","role"]});for(let e of this.querySelectorAll(":not(:defined)"))customElements.whenDefined(e.localName).then(()=>this.sync())}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect();for(let e of[...this.handles.keys()])this.release(e)}updated(e){if(super.updated(e),this.syncName(),this.internals.ariaOrientation=this.orientation==="vertical"?"vertical":null,e.has("orientation")&&e.get("orientation")!==void 0)for(let t of[...this.handles.keys()])this.release(t);this.sync()}sync(){if(!this.isConnected)return;let e=this.items;for(let i of[...this.handles.keys()])e.includes(i)||this.release(i);for(let i of e){if(this.handles.has(i))continue;this.ownTabindex.set(i,i.getAttribute("tabindex"));let n=vt(i)?i[J]({orientation:this.orientation}):{};this.handles.set(i,n)}let t=this.stopsOf(e);t.some(i=>i.item===this.stopItem)||(this.stopItem=this.nearestStop(e,t));for(let i of e)this.setStop(i,i===this.stopItem)}release(e){this.handles.get(e)?.leave?.(),this.handles.delete(e);let t=this.ownTabindex.get(e);t==null?e.removeAttribute("tabindex"):e.setAttribute("tabindex",t)}setStop(e,t){let i=this.handles.get(e);if(i?.setStop){i.setStop(t);return}let n=t?"0":"-1";e.getAttribute("tabindex")!==n&&e.setAttribute("tabindex",n)}stopsOf(e){return e.flatMap(t=>(this.handles.get(t)?.stops?.()??[t]).filter(_l).map(i=>({el:i,item:t})))}nearestStop(e,t){let i=e.filter(s=>t.some(a=>a.item===s));if(i.length===0)return null;let n=this.focusedIndex;if(n<0)return i[0];let o=e.slice(n).find(s=>i.includes(s)),r=e.slice(0,n).reverse().find(s=>i.includes(s));return o??r??i[0]}recoverFocus(e){let t=this.focusedItem;if(!t||this.contains(t)||!e.some(r=>r.removedNodes.length>0))return;this.focusedItem=null;let i=document.activeElement;if(i&&i!==document.body&&i!==document.documentElement)return;let n=this.items,o=this.stopsOf(n);this.stopItem=this.nearestStop(n,o),o.find(r=>r.item===this.stopItem)?.el.focus()}stepFor(e){if(e==="Home"||e==="End")return 0;if(this.orientation==="vertical")return e==="ArrowDown"?1:e==="ArrowUp"?-1:null;let t=getComputedStyle(this).direction==="rtl";return e==="ArrowRight"?t?-1:1:e==="ArrowLeft"?t?1:-1:null}syncName(){let e=this.getRootNode(),t=this.labelledby?e.getElementById?.(this.labelledby):null;this.internals.ariaLabelledByElements=t?[t]:null,this.internals.ariaLabel=t?null:this.label??null}render(){return u`<div part="base"><slot></slot></div>`}};Ei([l()],wt.prototype,"label",void 0);Ei([l()],wt.prototype,"labelledby",void 0);Ei([l({reflect:!0})],wt.prototype,"orientation",void 0);wt=Ei([f("minnow-toolbar")],wt);var Sl=v`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--minnow-menubar-gap, var(--minnow-space-1));
    box-sizing: border-box;
    padding: var(--minnow-menubar-padding, var(--minnow-space-1));
    border: var(--minnow-menubar-border-width, var(--minnow-border-width)) solid
      var(--minnow-menubar-border-color, var(--minnow-color-border));
    border-radius: var(--minnow-menubar-radius, var(--minnow-radius-box));
    background-color: var(--minnow-menubar-bg, var(--minnow-color-surface));
    color: var(--minnow-menu-fg, var(--minnow-color-text));
  }

  :host([orientation='vertical']) [part='base'] {
    flex-direction: column;
    flex-wrap: nowrap;
    align-items: stretch;
  }

  @media (forced-colors: active) {
    :host {
      --minnow-menubar-border-color: CanvasText;
      --minnow-menubar-bg: Canvas;
    }
  }
`,$l=v`
  :host {
    display: block;
    box-sizing: border-box;
    max-block-size: min(var(--minnow-menu-max-block-size, 100dvh), 100%);
    overflow-y: auto;
    position-anchor: auto;
    position-try-fallbacks: flip-block, flip-inline;
    position-area: self-block-end span-self-inline-end;
    justify-self: self-start;
    inset: auto;
    margin: 0;
    margin-block-start: var(--minnow-menu-offset, var(--minnow-space-1));
    padding: var(--minnow-menu-padding, var(--minnow-space-1));
    border: var(--minnow-border-width) solid
      var(--minnow-menu-border-color, var(--minnow-color-border-subtle));
    border-radius: var(--minnow-menu-radius, var(--minnow-radius-popup));
    background-color: var(--minnow-menu-bg, var(--minnow-color-surface));
    color: var(--minnow-menu-fg, var(--minnow-color-text));
    box-shadow: var(--minnow-menu-shadow, none);
    font: inherit;
    font-weight: var(--minnow-font-weight-normal);
    text-align: start;
  }

  :host(:state(side)) {
    position-area: self-inline-end span-self-block-end;
    justify-self: auto;
    align-self: self-start;
    margin-block-start: 0;
    margin-inline-start: var(--minnow-menu-offset, var(--minnow-space-1));
  }

  :host(:not([open])),
  :host([hidden]) {
    display: none;
  }

  /* A slotted <hr> is the separator (native role), as in Menu Button. */
  ::slotted(hr) {
    margin-block: var(--minnow-space-1);
    margin-inline: var(--minnow-space-0);
    border: none;
    border-block-start: var(--minnow-border-width) solid
      var(--minnow-menu-separator-color, var(--minnow-color-border-subtle));
  }

  @media (forced-colors: active) {
    :host {
      --minnow-menu-border-color: CanvasText;
      --minnow-menu-separator-color: CanvasText;
      box-shadow: none;
    }
  }
`,Mr=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function Tl(e){e.role="menu"}var Ke=Symbol("minnow.menuControl");function El(e,t){for(let i=t;i;i=i.parentNode??(i instanceof ShadowRoot?i.host:null))if(i===e)return!0;return!1}var Ie=class extends Te(m){static{this.styles=$l}constructor(){super(),this.internals=this.attachInternals(),this.parentItem=null,this.quiet=!1,this.restoreFocus=!1,Tl(this.internals)}[Ke](e,t={}){if(this.open===e)return!1;this.quiet=t.quiet??!1;try{return this.requestOpen(e,t.cancelable??!0)}finally{this.quiet=!1}}get trigger(){let e=this.previousElementSibling;return e instanceof q?e:null}connectedCallback(){super.connectedCallback(),this.hasAttribute("popover")||this.setAttribute("popover","manual"),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.parentItem?.[si](null),this.parentItem=null}willUpdate(e){super.willUpdate(e),e.has("open")&&!this.open&&e.get("open")===!0&&(this.restoreFocus=!this.quiet&&El(this,xe()))}updated(e){super.updated(e),this.syncParent(),e.has("open")&&this.syncOpen(),this.restoreFocus&&(this.restoreFocus=!1,this.trigger?.focus())}syncParent(){let e=this.trigger;this.parentItem&&this.parentItem!==e&&this.parentItem[si](null),this.parentItem=e,e?.[si]({menu:this,open:this.open}),this.internals.ariaLabelledByElements=e&&!this.label?[e]:null,this.internals.ariaLabel=this.label||null}syncOpen(){if(this.isConnected)if(this.open){let e=this.parentElement?.closest("minnow-menu");if(e&&!e.open){e.open=!0,e.updateComplete.then(()=>this.showSelf());return}this.showSelf()}else{for(let e of[...this.querySelectorAll("minnow-menu")].reverse())e.open=!1,e.matches(":popover-open")&&e.hidePopover();this.matches(":popover-open")&&this.hidePopover()}}showSelf(){if(!this.open||!this.isConnected||this.matches(":popover-open"))return;let e=this.trigger,t=e?.parentElement?.closest("minnow-menu, minnow-menubar");t?.localName==="minnow-menu"||t?.getAttribute("orientation")==="vertical"?this.internals.states.add("side"):this.internals.states.delete("side"),e?this.showPopover({source:e}):this.showPopover()}render(){return u`<div part="base"><slot></slot></div>`}};Mr([l()],Ie.prototype,"label",void 0);Ie=Mr([f("minnow-menu")],Ie);var Ai=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function Al(e){e.role="menubar"}var yt=class extends m{static{this.styles=Sl}constructor(){super(),this.internals=this.attachInternals(),this.orientation="horizontal",this.observer=new MutationObserver(()=>{for(let e of this.querySelectorAll("minnow-menu"))e.requestUpdate();this.syncTabindex()}),this.stopItem=null,this.keepOpen=!1,this.typeAhead=new te,this.typeAheadContainer=null,this.handleKeydown=e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;let t=this.itemFromEvent(e),i=t?this.containerOf(t):null;if(!t||!i)return;if(e.key==="Tab"){this.topItemOf(t).focus(),this.closeMenus({cancelable:!1,quiet:!0});return}if(e.shiftKey)return;let n=getComputedStyle(this).direction==="rtl",o=n?"ArrowLeft":"ArrowRight",r=n?"ArrowRight":"ArrowLeft";i===this?this.handleBarKey(e,t,o):this.handleMenuKey(e,t,i,o,r)},this.handleClickCapture=e=>{let t=this.itemFromEvent(e);if(!t)return;if(t.disabled){e.stopImmediatePropagation(),e.preventDefault();return}let i=this.containerOf(t);if(!i)return;let n=this.menuOf(t);if(n){i===this?n.open?(t.focus(),this.closeMenus()):(this.closeOthers(t),this.openMenu(t,"none")):n.open||(this.closeSubmenusOf(i,t),this.openMenu(t,"none"));return}xr(this,t,this.itemsOf(i),i,e),!(this.keepOpen||i===this)&&(this.topItemOf(t).focus(),this.closeMenus({cancelable:!1}))},this.handlePointerover=e=>{let t=this.itemFromEvent(e),i=t?this.containerOf(t):null;if(!(!t||!i)){if(i===this){let n=this.items.find(o=>this.menuOf(o)?.open);if(!n||n===t)return;t.focus(),this.closeMenus(),this.openMenu(t,"none");return}i.open&&(xe()!==t&&t.focus(),this.closeSubmenusOf(i,t),this.menuOf(t)&&!this.menuOf(t)?.open&&this.openMenu(t,"none"))}},this.handleMousedown=e=>{e.composedPath().some(t=>t instanceof Ie)&&!this.itemFromEvent(e)&&e.preventDefault()},this.handleOutsidePointerdown=e=>{this.openMenus.length===0||e.composedPath().includes(this)||this.closeMenus({cancelable:!1,quiet:!0})},this.handleFocusin=e=>{let t=this.itemFromEvent(e);if(!t)return;let i=this.topItemOf(t);this.stopItem!==i&&(this.stopItem=i,we(this.items,i))},this.handleFocusout=e=>{let t=e.relatedTarget;t===null||this.contains(t)||this.closeMenus({cancelable:!1,quiet:!0})},Al(this.internals)}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.observer.observe(this,{subtree:!0,childList:!0}),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("click",this.handleClickCapture,{capture:!0}),this.addEventListener("focusin",this.handleFocusin),this.addEventListener("focusout",this.handleFocusout),this.addEventListener("pointerover",this.handlePointerover),this.addEventListener("mousedown",this.handleMousedown),document.addEventListener("pointerdown",this.handleOutsidePointerdown,!0)}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),document.removeEventListener("pointerdown",this.handleOutsidePointerdown,!0),this.typeAhead.reset()}focus(e){let t=this.items;(t.find(i=>i===this.stopItem)??t[0])?.focus(e)}updated(e){super.updated(e),this.syncTabindex(),this.syncName(),this.internals.ariaOrientation=this.orientation==="vertical"?"vertical":null}syncName(){let e=this.getRootNode(),t=this.labelledby?e.getElementById?.(this.labelledby):null;this.internals.ariaLabelledByElements=t?[t]:null,this.internals.ariaLabel=t?null:this.label??null}get items(){return[...this.children].filter(e=>e instanceof q&&!e.hidden)}syncTabindex(){let e=this.items;(!this.stopItem||!e.includes(this.stopItem))&&(this.stopItem=e[0]??null),we(e,this.stopItem??void 0);let t=this.orientation==="vertical"?"column":"row";for(let i of e)i[tn](t);for(let i of this.querySelectorAll("minnow-menu minnow-menu-item"))i[tn](null),i.getAttribute("tabindex")!=="-1"&&i.setAttribute("tabindex","-1")}menuOf(e){let t=e.nextElementSibling;return t instanceof Ie?t:null}containerOf(e){let t=e.parentElement?.closest("minnow-menu, minnow-menubar");return t instanceof Ie?t:t===this?this:null}itemsOf(e){return e===this?this.items:[...e.querySelectorAll("minnow-menu-item")].filter(t=>!t.hidden&&this.containerOf(t)===e)}topItemOf(e){let t=e;for(let i=this.containerOf(t);i instanceof Ie;){let n=i.previousElementSibling;if(!(n instanceof q))break;t=n,i=this.containerOf(t)}return t}itemFromEvent(e){for(let t of e.composedPath()){if(t===this)return null;if(t instanceof q)return t.closest("minnow-menubar")===this?t:null}return null}get openMenus(){return[...this.querySelectorAll("minnow-menu")].filter(e=>e.open)}openMenu(e,t){let i=this.menuOf(e);if(!i||e.disabled||!i.open&&!i[Ke](!0))return!1;if(t!=="none"){let n=this.itemsOf(i);n[t==="first"?0:n.length-1]?.focus()}return!0}closeMenus(e={}){for(let t of this.openMenus.reverse())t[Ke](!1,e)}closeSubmenusOf(e,t){for(let i of this.itemsOf(e)){let n=this.menuOf(i);n?.open&&i!==t&&n[Ke](!1)}}moveInBar(e){let t=this.items[e];if(!t)return;let i=this.openMenus.length>0;t.focus(),this.closeMenus(),i&&this.openMenu(t,"none")}handleBarKey(e,t,i){let n=this.items,o=this.orientation==="vertical",r=ui(e.key,n.indexOf(t),n.length,{orientation:this.orientation,rtl:i==="ArrowLeft"});if(r>=0){e.preventDefault(),this.moveInBar(r);return}let s=this.menuOf(t)!==null,a=o?i:"ArrowDown";switch(e.key){case a:if(!s)return;e.preventDefault(),this.closeOthers(t),this.openMenu(t,"first");return;case"ArrowUp":if(o||!s)return;e.preventDefault(),this.closeOthers(t),this.openMenu(t,"last");return;case"Enter":case" ":e.preventDefault(),s?(this.closeOthers(t),this.openMenu(t,"first")):t.disabled||this.activateByKey(t,e.key===" ");return;case"Escape":if(this.openMenus.length===0)return;e.preventDefault(),e.stopPropagation(),this.closeMenus();return}this.typeAheadIn(e,this,t)}closeOthers(e){for(let t of this.openMenus.reverse())t!==this.menuOf(e)&&t[Ke](!1)}handleMenuKey(e,t,i,n,o){let r=this.itemsOf(i),s=ui(e.key,r.indexOf(t),r.length,{orientation:"vertical"});if(s>=0){e.preventDefault(),r[s].focus();return}let a=this.menuOf(t)!==null,d=this.orientation==="horizontal",c=i.previousElementSibling,g=c instanceof q&&this.containerOf(c)===this;switch(e.key){case n:e.preventDefault(),a?this.openMenu(t,"first"):d&&this.moveFromMenu(t,1);return;case o:e.preventDefault(),g&&d?this.moveFromMenu(t,-1):i[Ke](!1);return;case"Enter":e.preventDefault(),a?this.openMenu(t,"first"):t.disabled||this.activateByKey(t,!1);return;case" ":e.preventDefault(),a?this.openMenu(t,"first"):t.disabled||this.activateByKey(t,!0);return;case"Escape":e.preventDefault(),e.stopPropagation(),i[Ke](!1);return}this.typeAheadIn(e,i,t)}moveFromMenu(e,t){let i=this.items,n=this.topItemOf(e),o=i.indexOf(n);o<0||this.moveInBar((o+t+i.length)%i.length)}activateByKey(e,t){this.keepOpen=t&&(e.type==="checkbox"||e.type==="radio");try{e.click()}finally{this.keepOpen=!1}}typeAheadIn(e,t,i){if(!te.isTypeAheadKey(e))return;this.typeAheadContainer!==t&&(this.typeAhead.reset(),this.typeAheadContainer=t);let n=this.itemsOf(t),o=this.typeAhead.type(e.key,n.map(yr),n.indexOf(i));o>=0&&(e.preventDefault(),t===this?this.moveInBar(o):n[o].focus())}closeAll(){for(let e of[...this.querySelectorAll("minnow-menu")].reverse())e.hide()}render(){return u`<div part="base"><slot></slot></div>`}};Ai([l()],yt.prototype,"label",void 0);Ai([l()],yt.prototype,"labelledby",void 0);Ai([l({reflect:!0})],yt.prototype,"orientation",void 0);yt=Ai([f("minnow-menubar")],yt);var Fr=Symbol("minnow.rotationTick"),Ol=2e3;function Rl(e,t){for(let i=t;i;i=i.parentNode??(i instanceof ShadowRoot?i.host:null))if(i===e)return!0;return!1}var qr=class{constructor(e,t){this.host=e,this.options=t,this.stopped=!1,this.forced=!1,this.focusStopped=!1,this.focusInside=!1,this.hovered=!1,this.pageHidden=!1,this.started=!1,this.timer=void 0,this.handleFocusin=()=>{this.options.focus==="stop"?this.forced||(this.focusStopped=!0):this.focusInside=!0,this.host.requestUpdate()},this.handleFocusout=i=>{this.options.focus==="pause"&&(Rl(this.host,i.relatedTarget)||(this.focusInside=!1,this.host.requestUpdate()))},this.handlePointermove=i=>{i.pointerType==="touch"||this.hovered||(this.hovered=!0,this.host.requestUpdate())},this.handlePointerleave=()=>{this.hovered&&(this.hovered=!1,this.host.requestUpdate())},this.handleVisibility=()=>{this.pageHidden=document.hidden,this.host.requestUpdate()},e.addController(this)}hostConnected(){this.host.addEventListener("focusin",this.handleFocusin),this.host.addEventListener("focusout",this.handleFocusout),this.host.addEventListener("pointermove",this.handlePointermove),this.host.addEventListener("pointerleave",this.handlePointerleave),document.addEventListener("visibilitychange",this.handleVisibility),this.pageHidden=document.hidden,this.started||(this.started=!0,this.stopped=matchMedia("(prefers-reduced-motion: reduce)").matches)}hostDisconnected(){this.host.removeEventListener("focusin",this.handleFocusin),this.host.removeEventListener("focusout",this.handleFocusout),this.host.removeEventListener("pointermove",this.handlePointermove),this.host.removeEventListener("pointerleave",this.handlePointerleave),document.removeEventListener("visibilitychange",this.handleVisibility),this.hovered=!1,this.focusInside=!1,this.clearTimer()}hostUpdated(){if(this.clearTimer(),!this.playing)return;let e=Number.isFinite(this.host.interval)?this.host.interval:0;this.timer=setTimeout(()=>this.tick(),Math.max(Ol,e))}get on(){return this.host.autoplay&&!this.stopped&&(this.forced||!this.focusStopped)}get playing(){return this.on&&(this.forced||!this.hovered&&!this.focusInside)&&!this.pageHidden&&this.host.isConnected&&this.options.canRotate()}tick(){this.playing&&this.options.advance()}play(){this.stopped=!1,this.forced=!0,this.focusStopped=!1,this.host.requestUpdate()}pause(){this.stopped=!0,this.forced=!1,this.host.requestUpdate()}clearTimer(){this.timer!==void 0&&clearTimeout(this.timer),this.timer=void 0}},Ll=v`
  :host {
    display: block;
    --_gap: var(--minnow-carousel-gap, var(--minnow-space-2));
    --_tab-size: var(--minnow-carousel-tab-size, var(--minnow-space-3));
    --_tab-color: var(--minnow-carousel-tab-color, var(--minnow-color-border));
    --_tab-selected: var(--minnow-carousel-tab-color-selected, var(--minnow-color-action-bg));
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: flex;
    flex-direction: column;
    gap: var(--_gap);
  }

  [part='controls'] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--_gap);
  }

  [part='rotation'],
  [part='previous'],
  [part='next'] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    min-inline-size: var(--minnow-button-min-size, var(--minnow-target-size-min));
    min-block-size: var(--minnow-button-min-size, var(--minnow-target-size-min));
    margin: var(--minnow-space-0);
    padding: var(--minnow-space-2);
    border-width: var(--minnow-button-border-width, var(--minnow-border-width));
    border-style: solid;
    border-color: var(--minnow-button-border-color, transparent);
    border-radius: var(--minnow-button-radius, var(--minnow-radius-button));
    background-color: var(--minnow-button-bg, var(--minnow-color-neutral-solid-bg));
    color: var(--minnow-button-fg, var(--minnow-color-neutral-solid-fg));
    font: inherit;
    cursor: pointer;
    transition-property: background-color, border-color, color;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  [part='rotation'] svg,
  [part='previous'] svg,
  [part='next'] svg {
    display: block;
    inline-size: var(--minnow-control-size);
    block-size: var(--minnow-control-size);
  }

  :host(:dir(rtl)) [part='previous'] svg,
  :host(:dir(rtl)) [part='next'] svg {
    transform: scaleX(-1);
  }

  @media (hover: hover) {
    [part='rotation']:hover,
    [part='previous']:hover,
    [part='next']:hover {
      background-color: var(--minnow-button-bg-hover, var(--minnow-color-neutral-solid-bg-hover));
    }
  }

  [part='rotation']:active,
  [part='previous']:active,
  [part='next']:active {
    background-color: var(--minnow-button-bg-active, var(--minnow-color-neutral-solid-bg-pressed));
  }

  [part='rotation']:focus-visible,
  [part='previous']:focus-visible,
  [part='next']:focus-visible,
  [part='tab']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-button-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-button-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-button-focus-ring-offset, var(--minnow-focus-ring-offset));
  }

  :is([part='rotation'], [part='previous'], [part='next'], [part='tab']):focus:not(:focus-visible) {
    outline-style: none;
  }

  [part='picker'] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
  }

  /* A 24px target with the dot drawn inside it (WCAG 2.5.8). */
  [part='tab'] {
    display: inline-grid;
    place-items: center;
    box-sizing: border-box;
    min-inline-size: var(--minnow-target-size-min);
    min-block-size: var(--minnow-target-size-min);
    margin: var(--minnow-space-0);
    padding: var(--minnow-space-0);
    border: none;
    border-radius: var(--minnow-radius-full);
    background: none;
    cursor: pointer;
  }

  [part='tab']::before {
    content: '';
    inline-size: var(--_tab-size);
    block-size: var(--_tab-size);
    box-sizing: border-box;
    border-radius: var(--minnow-radius-full);
    border: var(--minnow-border-width) solid var(--_tab-color);
    background-color: transparent;
  }

  [part='tab'][aria-selected='true']::before {
    inline-size: calc(var(--_tab-size) * 1.5);
    block-size: calc(var(--_tab-size) * 1.5);
    border-color: var(--_tab-selected);
    background-color: var(--_tab-selected);
  }

  @media (forced-colors: active) {
    :host {
      --minnow-button-border-color: ButtonBorder;
      --_tab-color: ButtonText;
      --_tab-selected: Highlight;
    }

    [part='tab']::before {
      forced-color-adjust: none;
    }
  }
`,Dl=v`
  :host {
    display: block;
    transition-property: opacity;
    transition-duration: var(--minnow-carousel-transition, var(--minnow-motion-duration-medium));
    transition-timing-function: var(--minnow-motion-easing);
  }

  :host([hidden]) {
    display: none;
  }

  /* Only the shown slide renders (decision E). */
  :host(:not(:state(shown))) {
    display: none;
  }

  /* A newly shown slide fades in (decision H); the token is 0s under reduced motion. */
  @starting-style {
    :host(:state(shown)) {
      opacity: 0;
    }
  }
`,Pn=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function Il(e){e.role="group"}var bi=Symbol("minnow.slideState"),Ur="minnow-internal-slide-change";function Pl(e){e.parentElement?.dispatchEvent(new Event(Ur))}var xt=class extends m{static{this.styles=Dl}constructor(){super(),this.internals=this.attachInternals(),this.state=null,Il(this.internals)}[bi](e){this.state=e;let t=this.internals;t.role=e?.role??"group",t.ariaRoleDescription=e?.roleDescription??null;let i=this.labelElement();t.ariaLabelledByElements=i?[i]:null,t.ariaLabel=i?null:e?.name??this.label??null,!e||e.shown?t.states.add("shown"):t.states.delete("shown")}labelElement(){if(!this.labelledby)return null;let e=this.getRootNode().getElementById?.(this.labelledby)??null;return e&&this.contains(e)?e:null}updated(){Pl(this),this.state||this[bi](null)}render(){return u`<div part="base"><slot></slot></div>`}};Pn([l()],xt.prototype,"label",void 0);Pn([l()],xt.prototype,"labelledby",void 0);xt=Pn([f("minnow-carousel-slide")],xt);var O=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},ii={previous:k`<path d="M10 3.5L5.5 8l4.5 4.5" />`,next:k`<path d="M6 3.5L10.5 8 6 12.5" />`,play:k`<path d="M5 3.5v9l7-4.5z" fill="currentColor" stroke="none" />`,pause:k`<path d="M5.5 3.5v9M10.5 3.5v9" />`},Hi=e=>u`<svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    ${e}
  </svg>`;function xo(e,t){e.dispatchEvent(new CustomEvent("minnow-select",{detail:t,bubbles:!0,composed:!0}))}function Ml(e,t){e.dispatchEvent(new CustomEvent("minnow-toggle",{detail:{pressed:t},bubbles:!0,composed:!0}))}function Fl(e,t){for(let i=t;i;i=i.parentNode??(i instanceof ShadowRoot?i.host:null))if(i===e)return!0;return!1}function ko(e,t){e.role=t?"group":"region"}var S=class extends m{static{this.styles=Ll}constructor(){super(),this.internals=this.attachInternals(),this.index=0,this.autoplay=!1,this.interval=6e3,this.picker="none",this.group=!1,this.localize=new A(this),this.observer=new MutationObserver(()=>this.requestUpdate()),this.managed=new Set,this.rotation=new qr(this,{canRotate:()=>this.slides.length>1,advance:()=>this.advanceRotation(),focus:"stop"}),this.focusedSlide=null,this.handleRotationClick=()=>{this.rotationOn?this.pause():this.play(),this.updateComplete.then(()=>Ml(this,this.rotationOn))},this.handleFocusin=e=>{let t=this.slides.find(i=>e.composedPath().includes(i));this.focusedSlide=t??null},this.handleSlideChange=()=>{this.requestUpdate()},this.refocus=!1,this.handlePickerKeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let t=this.slides.length,i=getComputedStyle(this).direction==="rtl",n=-1;e.key==="Home"?n=0:e.key==="End"?n=t-1:e.key===(i?"ArrowLeft":"ArrowRight")?n=this.index+1:e.key===(i?"ArrowRight":"ArrowLeft")&&(n=this.index-1),!(n<0&&e.key!=="ArrowLeft"&&e.key!=="ArrowRight")&&t!==0&&(e.preventDefault(),this.userShow(n),this.updateComplete.then(()=>{this.renderRoot.querySelectorAll('[part~="tab"]')[this.index]?.focus()}))},ko(this.internals,!1)}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.observer.observe(this,{childList:!0}),this.addEventListener(Ur,this.handleSlideChange),this.addEventListener("focusin",this.handleFocusin)}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}get rotationOn(){return this.rotation.on}get playing(){return this.rotation.playing}[Fr](){this.rotation.tick()}advanceRotation(){this.goTo(this.index+1);let e=this.index,t=this.slides[e];this.updateComplete.then(()=>{t&&xo(this,{slide:t,index:e,cause:"rotation"})})}slideName(e,t,i){return e.label||(this.slideLabelFormatter?this.slideLabelFormatter(t+1,i):this.localize.term("slideOf",t+1,i))}willUpdate(e){super.willUpdate(e);let t=xe(),i=this.focusedSlide;i&&Fl(i,t)?this.slides[this.index]!==i&&(this.refocus=!0):i&&!this.contains(i)&&((!t||t===document.body)&&(this.refocus=!0),this.focusedSlide=null);let n=this.slides.length;n>0&&(this.index<0||this.index>=n||!Number.isInteger(this.index))&&(this.index=(Math.trunc(this.index)%n+n)%n)}updated(e){super.updated(e),ko(this.internals,this.group),this.internals.ariaRoleDescription=(this.roleDescription??this.localize.term("carousel"))||null,this.syncName(),this.syncSlides(),this.refocus&&(this.refocus=!1,this.focusedSlide=null,this.renderRoot.querySelector('[part~="next"]')?.focus())}syncName(){let e=this.getRootNode(),t=this.labelledby?e.getElementById?.(this.labelledby):null;this.internals.ariaLabelledByElements=t?[t]:null,this.internals.ariaLabel=t?null:this.label??null}syncSlides(){let e=this.slides,t=this.picker==="tabs";e.forEach((i,n)=>i[bi]({role:t?"tabpanel":"group",roleDescription:t?null:(this.slideRoleDescription??this.localize.term("slide"))||null,name:this.slideName(i,n,e.length),shown:n===this.index}));for(let i of this.managed)e.includes(i)||i[bi](null);this.managed=new Set(e),[...this.renderRoot?.querySelectorAll('[part~="tab"]')??[]].forEach((i,n)=>{i.ariaControlsElements=e[n]?[e[n]]:null})}userShow(e){let t=this.index;if(this.goTo(e),this.index===t)return;let i=this.index,n=this.slides[i];this.updateComplete.then(()=>{n&&xo(this,{slide:n,index:i,cause:"user"})})}get slides(){return[...this.children].filter(e=>e instanceof xt)}next(){this.goTo(this.index+1)}previous(){this.goTo(this.index-1)}goTo(e){let t=this.slides.length;t!==0&&(this.index=(Math.trunc(e)%t+t)%t)}play(){this.rotation.play()}pause(){this.rotation.pause()}render(){let e=this.slides,t=this.rotationOn;return u`<div part="base">
      <div part="controls">
        ${this.autoplay?u`<button
                part="rotation"
                type="button"
                aria-label=${t?this.stopLabel??this.localize.term("stopSlideShow"):this.startLabel??this.localize.term("startSlideShow")}
                @click=${this.handleRotationClick}
              >
                ${Hi(t?ii.pause:ii.play)}
              </button>`:h}
        <button
          part="previous"
          type="button"
          aria-label=${this.previousLabel??this.localize.term("previousSlide")}
          @click=${()=>this.userShow(this.index-1)}
        >
          ${Hi(ii.previous)}
        </button>
        <button
          part="next"
          type="button"
          aria-label=${this.nextLabel??this.localize.term("nextSlide")}
          @click=${()=>this.userShow(this.index+1)}
        >
          ${Hi(ii.next)}
        </button>
        ${this.picker==="tabs"?u`<div
                part="picker"
                role="tablist"
                aria-label=${this.pickerLabel??this.localize.term("chooseSlide")}
                @keydown=${this.handlePickerKeydown}
              >
                ${e.map((i,n)=>u`<button
                      part="tab"
                      type="button"
                      role="tab"
                      aria-selected=${n===this.index?"true":"false"}
                      tabindex=${n===this.index?"0":"-1"}
                      aria-label=${this.slideName(i,n,e.length)}
                      @click=${()=>this.userShow(n)}
                    ></button>`)}
              </div>`:h}
      </div>
      <div part="slides" aria-live=${t?"off":"polite"} aria-atomic="false">
        <slot></slot>
      </div>
    </div>`}};O([l()],S.prototype,"label",void 0);O([l()],S.prototype,"labelledby",void 0);O([l({type:Number})],S.prototype,"index",void 0);O([l({type:Boolean,reflect:!0})],S.prototype,"autoplay",void 0);O([l({type:Number})],S.prototype,"interval",void 0);O([l({reflect:!0})],S.prototype,"picker",void 0);O([l({type:Boolean,reflect:!0})],S.prototype,"group",void 0);O([l({attribute:"role-description"})],S.prototype,"roleDescription",void 0);O([l({attribute:"slide-role-description"})],S.prototype,"slideRoleDescription",void 0);O([l({attribute:"previous-label"})],S.prototype,"previousLabel",void 0);O([l({attribute:"next-label"})],S.prototype,"nextLabel",void 0);O([l({attribute:"start-label"})],S.prototype,"startLabel",void 0);O([l({attribute:"stop-label"})],S.prototype,"stopLabel",void 0);O([l({attribute:"picker-label"})],S.prototype,"pickerLabel",void 0);O([l({attribute:!1})],S.prototype,"slideLabelFormatter",void 0);S=O([f("minnow-carousel")],S);var Mn=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},Fn="minnow-internal-option-group-change";function _o(e){e.parentElement?.dispatchEvent(new CustomEvent(Fn))}var ie=class extends m{constructor(){super(),this.label="",this.disabled=!1,this.observer=new MutationObserver(()=>_o(this)),this.addEventListener(ft,(e=>{e.target===this&&this.parentElement?.dispatchEvent(new CustomEvent(ft,{detail:e.detail}))}))}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}updated(){_o(this)}render(){return h}};Mn([l()],ie.prototype,"label",void 0);Mn([l({type:Boolean,reflect:!0})],ie.prototype,"disabled",void 0);ie=Mn([f("minnow-option-group")],ie);var ql=v`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--minnow-listbox-gap, var(--minnow-space-2));
    color: var(--minnow-listbox-fg, var(--minnow-color-text));
  }

  [part='label'] {
    font-weight: var(--minnow-font-weight-medium);
  }

  [part='label'][hidden] {
    display: none;
  }

  /* hide-label: the label stays the accessible name but isn't shown (CLAUDE.md section 6, Labels).
     1px is part of the visually-hidden technique, not a theme value (as Select). */
  :host([hide-label]) [part='label'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  [part='listbox'] {
    box-sizing: border-box;
    max-block-size: var(--minnow-listbox-max-block-size, var(--minnow-size-listbox));
    overflow-y: auto;
    padding: var(--minnow-listbox-padding, var(--minnow-space-1));
    border-style: solid;
    border-width: var(--minnow-listbox-border-width, var(--minnow-border-width));
    border-color: var(--minnow-listbox-border-color, var(--minnow-color-border));
    border-radius: var(--minnow-listbox-radius, var(--minnow-radius-control));
    background-color: var(--minnow-listbox-bg, var(--minnow-color-surface));
    color: var(--minnow-listbox-fg, var(--minnow-color-text));
    user-select: none;
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='listbox']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-listbox-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-listbox-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-listbox-focus-ring-offset, var(--minnow-focus-ring-offset));
  }

  [part='listbox']:focus:not(:focus-visible) {
    outline-style: none;
  }

  [part='group-label'] {
    padding-block: var(--minnow-listbox-option-padding-block, var(--minnow-space-2));
    padding-inline: var(--minnow-listbox-option-padding-inline, var(--minnow-space-3));
    color: var(--minnow-listbox-group-label-fg, var(--minnow-color-text-subtle));
    font-size: var(--minnow-font-size-sm);
    font-weight: var(--minnow-font-weight-strong);
  }

  [part~='option'] {
    display: grid;
    grid-template-columns: var(--minnow-control-size) 1fr;
    align-items: center;
    column-gap: var(--minnow-space-2);
    box-sizing: border-box;
    min-block-size: var(--minnow-listbox-option-min-size, var(--minnow-target-size-min));
    padding-block: var(--minnow-listbox-option-padding-block, var(--minnow-space-2));
    padding-inline: var(--minnow-listbox-option-padding-inline, var(--minnow-space-3));
    border-radius: var(--minnow-listbox-radius, var(--minnow-radius-control));
    cursor: pointer;
  }

  /* Text sits in the second column whether or not the check mark is there. */
  [part~='option'] > span:not([part]) {
    grid-column: 2;
    min-inline-size: var(--minnow-space-0);
    overflow-wrap: anywhere;
  }

  [part='check'] {
    grid-column: 1;
    display: inline-flex;
  }

  [part='check'] svg {
    display: block;
    inline-size: var(--minnow-control-size);
    block-size: var(--minnow-control-size);
  }

  [part~='option-selected'] {
    background-color: var(--minnow-listbox-option-bg-selected, var(--minnow-color-selected-bg));
    color: var(--minnow-listbox-option-fg-selected, var(--minnow-color-selected-fg));
  }

  /* Hover only on devices that hover, so touch does not leave a sticky outline. */
  @media (hover: hover) {
    :host(:not(:state(disabled))) [part~='option']:not([part~='option-disabled']):hover {
      outline-style: solid;
      outline-width: var(--minnow-listbox-border-width, var(--minnow-border-width));
      outline-color: var(--minnow-listbox-border-color-hover, var(--minnow-color-action-bg));
      outline-offset: calc(-1 * var(--minnow-listbox-border-width, var(--minnow-border-width)));
    }
  }

  /* The active option, while the listbox has focus: drawn after hover so it wins. */
  [part='listbox']:focus [part~='option-active'] {
    outline-style: solid;
    outline-width: var(--minnow-listbox-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-listbox-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: calc(
      -1 * var(--minnow-listbox-focus-ring-width, var(--minnow-focus-ring-width))
    );
  }

  [part~='option-disabled'] {
    color: var(--minnow-listbox-fg-disabled, var(--minnow-color-disabled-fg));
    cursor: default;
  }

  :host(:state(disabled)) [part='listbox'] {
    border-color: var(--minnow-listbox-fg-disabled, var(--minnow-color-disabled-fg));
    background-color: var(--minnow-listbox-bg-disabled, var(--minnow-color-disabled-bg));
    color: var(--minnow-listbox-fg-disabled, var(--minnow-color-disabled-fg));
  }

  :host(:state(disabled)) [part~='option'],
  :host(:state(disabled)) [part='label'],
  :host(:state(disabled)) [part='group-label'] {
    color: var(--minnow-listbox-fg-disabled, var(--minnow-color-disabled-fg));
    cursor: default;
  }

  /* System colors are set only as token values (CLAUDE.md section 4). */
  @media (forced-colors: active) {
    :host {
      --minnow-listbox-border-color: CanvasText;
      --minnow-listbox-border-color-hover: CanvasText;
      --minnow-listbox-option-bg-selected: Highlight;
      --minnow-listbox-option-fg-selected: HighlightText;
      --minnow-listbox-focus-ring-color: CanvasText;
      --minnow-listbox-fg-disabled: GrayText;
    }

    /* The active outline sits on a Highlight background when the option is also selected. */
    /* Drawn a ring's width further in, so it sits inside a selected option's Highlight
       background (contrast with Highlight) rather than at its edge against Canvas. */
    [part='listbox']:focus [part~='option-active'] {
      outline-offset: calc(
        -2 * var(--minnow-listbox-focus-ring-width, var(--minnow-focus-ring-width))
      );
    }
  }
`,dt=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function Ul(e){let t=[];for(let i of e.children)if(i instanceof M)t.push(i);else if(i instanceof ie)for(let n of i.children)n instanceof M&&t.push(n);return t}function ge(e){let t=e.parentElement;return e.disabled||t instanceof ie&&t.disabled}function Bl(e){e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),e.dispatchEvent(new Event("change",{bubbles:!0}))}var jl=u`<span part="check" aria-hidden="true"
  ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
    <path d="M3.5 8.5l3 3 6-7" stroke-linecap="round" stroke-linejoin="round" /></svg
></span>`,Se=class extends se(m){static{this.styles=ql}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}constructor(){super(),this.multiple=!1,this.activation="automatic",this.required=!1,this.hideLabel=!1,this.activeOption=null,this.lastActiveIndex=-1,this.anchorOption=null,this.scrolledOption=null,this.typeAhead=new te,this.userValidity=!1,this.hasLabel=!1,this.handleOptionChange=e=>{let{option:t,selectedSet:i}=e.detail;if(i&&t.selected&&!this.multiple)for(let n of this.options)n!==t&&C.setSelectedness(n,!1);this.requestUpdate()},this.isOptionDisabled=e=>{let t=this.options[e];return t===void 0||ge(t)},this.pointerPressed=!1,this.handlePointerdown=()=>{this.pointerPressed=!0,setTimeout(()=>this.pointerPressed=!1)},this.handleFocus=()=>{this.pointerPressed||(this.activeIndex=this.initialActiveIndex(),this.requestUpdate())},this.handleKeydown=e=>{if(this.isDisabled||e.altKey)return;let{key:t,shiftKey:i}=e,n=e.ctrlKey||e.metaKey,o=this.options.length,r=this.activeIndex,s=this.multiple,a=!s&&this.activation==="automatic",d=-1;if(!n)switch(t){case"ArrowDown":d=Mt(o,this.isOptionDisabled,r,1);break;case"ArrowUp":d=r<0?ct(o,this.isOptionDisabled,"first"):Mt(o,this.isOptionDisabled,r,-1);break;case"Home":d=ct(o,this.isOptionDisabled,"first");break;case"End":d=ct(o,this.isOptionDisabled,"last");break;case"PageDown":d=hi(o,this.isOptionDisabled,Math.max(r,0),1);break;case"PageUp":d=hi(o,this.isOptionDisabled,Math.max(r,0),-1);break}if(d>=0||!n&&/^(Arrow(Up|Down)|Home|End|Page(Up|Down))$/.test(t)){if(e.preventDefault(),d<0)return;s&&i&&(t==="ArrowDown"||t==="ArrowUp")?this.userChange(()=>{this.moveTo(d,!1),d!==r&&this.selectRange(d,d),this.anchorOption=this.options[d]}):a?this.userChange(()=>this.moveTo(d,!0)):this.moveTo(d,!1);return}if(t===" "&&!n){if(e.preventDefault(),r<0)return;s?i?this.userChange(()=>this.selectRange(this.anchorIndex(),r)):this.userChange(()=>this.toggleOption(r)):this.userChange(()=>this.selectOnly(r));return}if(t==="Enter"&&!n&&!i){if(!s&&this.activation==="manual"&&r>=0){e.preventDefault(),this.userChange(()=>this.selectOnly(r));return}Rn(e,()=>{let c=this.form;c&&Ln(c)});return}if(s&&n&&i&&(t==="Home"||t==="End")){e.preventDefault();let c=ct(o,this.isOptionDisabled,t==="Home"?"first":"last");if(c<0||r<0)return;this.userChange(()=>{this.selectRange(r,c),this.anchorOption=this.options[r],this.moveTo(c,!1)});return}if(s&&n&&!i&&t.toLowerCase()==="a"){e.preventDefault();let c=this.options.filter(p=>!ge(p)),g=c.length>0&&c.every(p=>p.selected);this.userChange(()=>{for(let p of c)C.setSelectedness(p,!g)});return}if(te.isTypeAheadKey(e)){let c=this.typeAheadMatch(e);if(c<0)return;a?this.userChange(()=>this.moveTo(c,!0)):this.moveTo(c,!1)}},this.handleClick=e=>{if(this.isDisabled)return;let t=e.target.closest('[role="option"]');if(!t)return;let i=Number(t.id.replace("option-",""));this.isOptionDisabled(i)||(this.multiple?e.shiftKey?this.userChange(()=>{this.selectRange(this.anchorIndex(),i),this.moveTo(i,!1)}):this.userChange(()=>{this.toggleOption(i),this.moveTo(i,!1)}):this.userChange(()=>this.moveTo(i,!0)))},this.handleChildrenChange=()=>{this.resetSelectedness(),this.requestUpdate()},this.handleInvalid=()=>{this.userValidity||(this.userValidity=!0,this.requestUpdate())},this.handleLabelSlotChange=()=>{this.requestUpdate()},this.addEventListener(ft,this.handleOptionChange),this.addEventListener(Fn,this.handleChildrenChange),this.addEventListener("invalid",this.handleInvalid)}get options(){return Ul(this)}get selectedOptions(){return this.options.filter(e=>e.selected)}get value(){return this.selectedOptions[0]?.value??""}set value(e){let t=this.options;for(let n of t)C.setSelectedness(n,!1);let i=t.find(n=>n.value===String(e));i&&C.setSelectedness(i,!0),this.requestUpdate()}selectAll(){if(this.multiple){for(let e of this.options)ge(e)||C.setSelectedness(e,!0);this.requestUpdate()}}deselectAll(){for(let e of this.options)C.setSelectedness(e,!1);this.requestUpdate()}get activeIndex(){return this.activeOption?this.options.indexOf(this.activeOption):-1}set activeIndex(e){this.activeOption=this.options[e]??null}get listbox(){return this.renderRoot?.querySelector('[part="listbox"]')??null}get validationSelect(){return this.renderRoot?.querySelector("select")??null}[E](){return this.listbox}resetSelectedness(){if(this.multiple)return;let e=this.selectedOptions;for(let t of e.slice(0,-1))C.setSelectedness(t,!1)}initialActiveIndex(){let e=this.options,t=e.findIndex(i=>i.selected&&!ge(i));return t>=0?t:ct(e.length,this.isOptionDisabled,"first")}moveTo(e,t){e<0||(this.activeIndex=e,t&&this.selectOnly(e),this.requestUpdate())}selectOnly(e){let t=this.options;if(!ge(t[e])){for(let[i,n]of t.entries())C.setSelectedness(n,i===e);this.anchorOption=t[e]}}selectRange(e,t){let i=this.options;for(let n=Math.min(e,t);n<=Math.max(e,t);n++)ge(i[n])||C.setSelectedness(i[n],!0)}toggleOption(e){let t=this.options[e];!t||ge(t)||(C.setSelectedness(t,!t.selected),t.selected&&(this.anchorOption=t))}anchorIndex(){let e=this.anchorOption?this.options.indexOf(this.anchorOption):-1;return e>=0?e:this.activeIndex}userChange(e){let t=this.options.map(i=>i.selected).join();e(),this.userValidity=!0,this.requestUpdate(),this.options.map(i=>i.selected).join()!==t&&(this.performUpdate(),Bl(this))}typeAheadMatch(e){let t=this.options;return this.typeAhead.type(e.key,t.map(i=>R(i)),this.activeIndex,this.isOptionDisabled)}disconnectedCallback(){super.disconnectedCallback(),this.typeAhead.reset()}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.resetSelectedness()}formResetCallback(){this.userValidity=!1;for(let e of this.options)C.resetToDefault(e);this.resetSelectedness(),this.requestUpdate()}formStateRestoreCallback(e){let t=e instanceof FormData?e.getAll(this.name).map(String):typeof e=="string"?[e]:[],i=this.options;if(t.some(n=>i.some(o=>o.value===n))){for(let n of i)C.setSelectedness(n,!1);for(let n of this.multiple?t:t.slice(0,1)){let o=i.find(r=>r.value===n);o&&C.setSelectedness(o,!0)}this.requestUpdate()}}formValue(){let e=this.selectedOptions;if(e.length===0)return{value:null};if(!this.multiple)return{value:e[0].value,state:e[0].value};if(!this.name)return{value:null};let t=new FormData;for(let i of e)t.append(this.name,i.value);return{value:t,state:t}}validationTarget(){let e=this.validationSelect;if(!e)return null;e.multiple=this.multiple,e.size=2,e.required=this.required,e.disabled=this.isDisabled;let t=this.options;for(let i=0;i<e.options.length;i++)e.options[i].selected=t[i]?.selected??!1;return e}validationAnchor(){return this.listbox??this}willUpdate(e){super.willUpdate(e),this.hasLabel=Array.from(this.children).some(t=>t.slot==="label"),e.has("multiple")&&!this.multiple&&this.resetSelectedness(),this.keepActiveOption()}keepActiveOption(){let e=this.options,t=this.activeIndex;if(this.activeOption&&t<0&&(t=Math.min(this.lastActiveIndex,e.length-1),this.activeOption=e[t]??null),t>=0&&ge(e[t])){let i=Mt(e.length,this.isOptionDisabled,t,1),n=i!==t?i:Mt(e.length,this.isOptionDisabled,t,-1);t=n!==t?n:-1,this.activeOption=e[t]??null}this.lastActiveIndex=t}updated(e){super.updated(e);let t=this.listbox,i=this.userValidity&&!this.internals.validity.valid;if(this.internals.ariaInvalid=String(i),i?t?.setAttribute("aria-invalid","true"):t?.removeAttribute("aria-invalid"),this.isDisabled&&t&&this.shadowRoot?.activeElement===t&&t.blur(),this.activeOption!==this.scrolledOption){this.scrolledOption=this.activeOption;let n=this.activeIndex;n>=0&&Sn(this.renderRoot.querySelector(`#option-${n}`))}}renderOption(e,t){let i=ge(e),n=e.selected,o=["option",e===this.activeOption?"option-active":"",n?"option-selected":"",i?"option-disabled":""].filter(Boolean).join(" ");return u`<div
      part=${o}
      id="option-${t}"
      role="option"
      aria-selected=${n?"true":"false"}
      aria-disabled=${i?"true":h}
    >
      ${n?jl:h}<span>${R(e)}</span>
    </div>`}renderItems(){let e=[],t=0,i=0;for(let n of this.children)if(n instanceof M)e.push(this.renderOption(n,t++));else if(n instanceof ie){let o=`group-label-${i++}`,r=Array.from(n.children).filter(s=>s instanceof M);e.push(u`<div part="group" role="group" aria-labelledby=${o}>
            <div part="group-label" id=${o}>${n.label}</div>
            ${r.map(s=>this.renderOption(s,t++))}
          </div>`)}return e}render(){let e=this.isDisabled,t=this.hasLabel||!!this.label,i=this.activeIndex;return this.lastActiveIndex=i,u`<div part="base">
      <label part="label" id="label" ?hidden=${!t}
        ><slot name="label" @slotchange=${this.handleLabelSlotChange}
          >${this.label??""}</slot
        ></label
      >
      <div
        part="listbox"
        role="listbox"
        tabindex=${e?h:"0"}
        aria-labelledby=${t?"label":h}
        aria-multiselectable=${this.multiple?"true":h}
        aria-activedescendant=${i>=0&&!e?`option-${i}`:h}
        aria-required=${this.required?"true":h}
        aria-disabled=${e?"true":h}
        @pointerdown=${this.handlePointerdown}
        @focus=${this.handleFocus}
        @keydown=${this.handleKeydown}
        @click=${this.handleClick}
      >
        ${this.renderItems()}
      </div>
      <slot hidden @slotchange=${this.handleChildrenChange}></slot>
      <select hidden tabindex="-1" aria-hidden="true">
        ${this.options.map(n=>u`<option .value=${n.value}></option>`)}
      </select>
    </div>`}};dt([l({type:Boolean,reflect:!0})],Se.prototype,"multiple",void 0);dt([l({reflect:!0})],Se.prototype,"activation",void 0);dt([l({type:Boolean,reflect:!0})],Se.prototype,"required",void 0);dt([l()],Se.prototype,"label",void 0);dt([l({type:Boolean,reflect:!0,attribute:"hide-label"})],Se.prototype,"hideLabel",void 0);dt([_()],Se.prototype,"hasLabel",void 0);Se=dt([f("minnow-listbox")],Se);var Nl=v`
  :host {
    --_gap: var(--minnow-combobox-gap, var(--minnow-input-gap, var(--minnow-space-2)));
    --_fg: var(--minnow-combobox-fg, var(--minnow-input-fg, var(--minnow-color-text)));
    --_bg: var(--minnow-combobox-bg, var(--minnow-input-bg, var(--minnow-color-surface)));
    --_bg-readonly: var(
      --minnow-combobox-bg-readonly,
      var(--minnow-input-bg-readonly, var(--minnow-color-surface-raised))
    );
    --_bg-disabled: var(
      --minnow-combobox-bg-disabled,
      var(--minnow-input-bg-disabled, var(--minnow-color-disabled-bg))
    );
    --_fg-disabled: var(
      --minnow-combobox-fg-disabled,
      var(--minnow-input-fg-disabled, var(--minnow-color-disabled-fg))
    );
    --_placeholder-fg: var(
      --minnow-combobox-placeholder-fg,
      var(--minnow-input-placeholder-fg, var(--minnow-color-text-subtle))
    );
    --_hint-fg: var(
      --minnow-combobox-hint-fg,
      var(--minnow-input-hint-fg, var(--minnow-color-text-subtle))
    );
    --_error-fg: var(
      --minnow-combobox-error-fg,
      var(--minnow-input-error-fg, var(--minnow-color-danger-icon))
    );
    --_border-width: var(
      --minnow-combobox-border-width,
      var(--minnow-input-border-width, var(--minnow-border-width))
    );
    --_border-color: var(
      --minnow-combobox-border-color,
      var(--minnow-input-border-color, var(--minnow-color-border))
    );
    --_border-color-hover: var(
      --minnow-combobox-border-color-hover,
      var(--minnow-input-border-color-hover, var(--minnow-color-action-bg))
    );
    --_border-color-invalid: var(
      --minnow-combobox-border-color-invalid,
      var(--minnow-input-border-color-invalid, var(--minnow-color-danger-border))
    );
    --_radius: var(
      --minnow-combobox-radius,
      var(--minnow-input-radius, var(--minnow-radius-control))
    );
    /* The buttons inside the field (clear, show password, step) are 6px buttons until a theme
       sets the field's own radius; then they follow it. */
    --_button-radius: var(
      --minnow-combobox-radius,
      var(--minnow-input-radius, var(--minnow-radius-button))
    );
    --_padding-inline: var(
      --minnow-combobox-padding-inline,
      var(--minnow-input-padding-inline, var(--minnow-space-3))
    );
    --_padding-block: var(
      --minnow-combobox-padding-block,
      var(--minnow-input-padding-block, var(--minnow-space-1))
    );
    /* Options and group labels keep the roomier padding; the field's height comes from
       --_control-min-size. */
    --_option-padding-block: var(
      --minnow-combobox-padding-block,
      var(--minnow-input-padding-block, var(--minnow-space-2))
    );
    --_min-size: var(
      --minnow-combobox-min-size,
      var(--minnow-input-min-size, var(--minnow-target-size-min))
    );
    --_control-min-size: var(
      --minnow-combobox-min-size,
      var(--minnow-input-min-size, var(--minnow-size-control-min))
    );
    --_font-size: var(
      --minnow-combobox-font-size,
      var(--minnow-input-font-size, var(--minnow-font-size-md))
    );
    --_icon-size: var(
      --minnow-combobox-icon-size,
      var(--minnow-input-icon-size, var(--minnow-control-size))
    );
    --_button-bg-hover: var(
      --minnow-combobox-button-bg-hover,
      var(--minnow-input-button-bg-hover, var(--minnow-color-surface-hover))
    );
    --_ring-color: var(
      --minnow-combobox-focus-ring-color,
      var(--minnow-input-focus-ring-color, var(--minnow-focus-ring-color))
    );
    --_ring-width: var(
      --minnow-combobox-focus-ring-width,
      var(--minnow-input-focus-ring-width, var(--minnow-focus-ring-width))
    );
    --_ring-offset: var(
      --minnow-combobox-focus-ring-offset,
      var(--minnow-input-focus-ring-offset, var(--minnow-focus-ring-offset))
    );
    --_button-fg: var(
      --minnow-combobox-button-fg,
      var(--minnow-input-fg, var(--minnow-color-text))
    );
  }
`,Vl=v`
  /* The Open button is a main control here: the text color, as Spinbutton's buttons. */
  .field-button {
    color: var(--_button-fg);
  }

  [part='icon'] {
    display: inline-flex;
  }

  [part='icon'] svg {
    display: block;
    inline-size: var(--_icon-size);
    block-size: var(--_icon-size);
  }

  :host([open]) [part='field'] {
    border-color: var(--_border-color-hover);
  }

  [part='listbox'] {
    --_minnow-popup-max-block-size: var(
      --minnow-combobox-listbox-max-block-size,
      var(--minnow-popup-max-block-size)
    );
    box-sizing: border-box;
    margin-block-start: var(--minnow-combobox-listbox-offset, var(--minnow-space-1));
    padding: var(--minnow-combobox-listbox-padding, var(--minnow-space-1));
    border-style: solid;
    border-width: var(--_border-width);
    border-color: var(--minnow-combobox-listbox-border-color, var(--minnow-color-border-subtle));
    border-radius: var(--minnow-combobox-listbox-radius, var(--minnow-radius-popup));
    background-color: var(--minnow-combobox-listbox-bg, var(--minnow-color-surface));
    color: var(--_fg);
    box-shadow: var(--minnow-combobox-listbox-shadow, var(--minnow-shadow-raised));
    font: inherit;
    letter-spacing: inherit;
  }

  [part='group-label'] {
    padding-block: var(--_option-padding-block);
    padding-inline: var(--_padding-inline);
    color: var(--minnow-combobox-group-label-fg, var(--minnow-color-text-subtle));
    font-size: var(--minnow-font-size-sm);
    font-weight: var(--minnow-font-weight-strong);
  }

  [part~='option'] {
    position: relative;
    display: flex;
    align-items: center;
    box-sizing: border-box;
    min-block-size: var(--_min-size);
    padding-block: var(--_option-padding-block);
    padding-inline: var(--_padding-inline);
    border-radius: var(--_radius);
    overflow-wrap: anywhere;
    cursor: pointer;
  }

  @media (hover: hover) {
    [part~='option']:not([part~='option-disabled']):hover {
      outline-style: solid;
      outline-width: var(--_border-width);
      outline-color: var(--_border-color-hover);
      outline-offset: calc(-1 * var(--_border-width));
    }
  }

  [part~='option-active'] {
    background-color: var(--minnow-combobox-option-bg-active, var(--minnow-color-selected-bg));
    color: var(--minnow-combobox-option-fg-active, var(--minnow-color-selected-fg));
  }

  /* The indicator bar: inset from the option's block edges, rounded, at inline-start. */
  [part~='option-active']::before {
    content: '';
    position: absolute;
    inset-block: var(--minnow-space-2);
    inset-inline-start: var(--minnow-space-0);
    inline-size: var(--minnow-combobox-option-indicator-width, var(--minnow-indicator-width));
    border-radius: var(--minnow-radius-full);
    background-color: var(--minnow-combobox-option-indicator-color, var(--minnow-color-action-bg));
  }

  [part~='option-disabled'] {
    color: var(--_fg-disabled);
    cursor: default;
  }

  /* The live region: out of sight, still in the accessibility tree. The 1px box is the
     visually-hidden technique, not a theme value (as Copy Button's status). */
  [part='status'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* System colors are set only as token values (CLAUDE.md section 4). */
  @media (forced-colors: active) {
    :host {
      --minnow-combobox-option-bg-active: Highlight;
      --minnow-combobox-option-fg-active: HighlightText;
      --minnow-combobox-option-indicator-color: HighlightText;
      --minnow-combobox-listbox-border-color: CanvasText;
      --minnow-combobox-listbox-shadow: none;
    }

    /* Set directly, not through a token (CLAUDE.md 5, forced colors row). */
    [part='listbox'] {
      box-shadow: none;
    }
  }
`,Hl=[Nl,Ti,Vl],Ee=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function Ki(e){e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}function zo(e){e.dispatchEvent(new Event("change",{bubbles:!0}))}function Kl(e,t){e.dispatchEvent(new CustomEvent("minnow-select",{detail:{option:t},bubbles:!0,composed:!0}))}var Gl=Symbol("minnow.combobox.statusTick"),Wl=1e3;function Xl(e){return e==="both"||e==="none"?e:"list"}var ai=new Intl.Collator(void 0,{sensitivity:"base",usage:"search"}),Yl=/(?:^|[\s\-\u2013\u2014(),./&+])(?=\S)/g;function Zl(e,t){let i=t.trim();if(i==="")return!0;for(let n of e.matchAll(Yl)){let o=n.index+n[0].length;if(ai.compare(e.slice(o,o+i.length),i)===0)return!0}return!1}function Re(e){let t=e.parentElement;return e.disabled||t instanceof ie&&t.disabled}function Jl(e){let t=[];for(let i of e.children)if(i instanceof M)t.push(i);else if(i instanceof ie)for(let n of i.children)n instanceof M&&t.push(n);return t}var ne=class extends Te($i(se(m))){static{this.styles=[zi,...Hl]}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}get completion(){return this.completionValue}set completion(e){let t=this.completionValue;this.completionValue=Xl(e),this.requestUpdate("completion",t)}resultsText(e){return this.resultsFormatter?this.resultsFormatter(e):this.localize.term("suggestions",e)}get value(){return this.dirty?this.valueValue:this.defaultValue}set value(e){let t=this.value;this.valueValue=e==null?"":String(e),this.dirty=!0,this.typed=null,this.requestUpdate("value",t)}get options(){return Jl(this)}get selectedOption(){let e=this.value;if(e==="")return null;let t=this.acceptedOption;return t&&t.isConnected&&R(t)===e?t:this.options.find(i=>!Re(i)&&R(i)===e)??null}get matchingOptions(){let e=this.options,t=this.typed??this.value;if(this.completion==="none"||this.filter===null||t==="")return e;let i=this.filter??Zl;return e.filter(n=>i(R(n),t))}[E](){return this.fieldInput}show(){!this.isDisabled&&!this.readOnly&&super.show()}toggle(e){return this.isDisabled||this.readOnly?!1:super.toggle(e)}select(){this.fieldInput?.select()}formValue(){let e=this.value;return{value:this.selectedOption?.value??e,state:e}}validationTarget(){let e=this.fieldInput;return e?(e.value!==this.value&&(e.value=this.value),e.required=this.required,e.readOnly=this.readOnly,e.disabled=this.isDisabled,e):null}syncFormState(){super.syncFormState();let e=this.fieldInput;if(!this.restrict||!e||this.isDisabled||this.readOnly||!this.internals.validity.valid)return;let t=this.value.trim();t!==""&&(this.options.some(i=>!Re(i)&&ai.compare(R(i),t)===0)||this.internals.setValidity({badInput:!0},this.restrictMessage??this.localize.term("chooseFromList"),e))}formResetCallback(){super.formResetCallback(),this.dirty=!1,this.valueValue="",this.acceptedOption=null,this.activeOption=null,this.typed=null,this.open=!1,this.setStatus(""),this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&(this.value=e)}constructor(){super(),this.completionValue="list",this.autoSelect=!1,this.restrict=!1,this.defaultValue="",this.filter=void 0,this.localize=new A(this),this.activeOption=null,this.acceptedOption=null,this.typed=null,this.autoActive=!1,this.committedValue="",this.composing=!1,this.statusText="",this.valueValue="",this.dirty=!1,this.handleInput=e=>{let t=e.target;if(this.valueValue=t.value,this.dirty=!0,this.typed=t.value,this.acceptedOption=null,this.setStatus(""),this.composing){this.requestUpdate("value");return}this.afterTyping(e)},this.handleCompositionStart=()=>{this.composing=!0},this.handleCompositionEnd=()=>{this.composing=!1,this.afterTyping(null)},this.handleKeydown=e=>{if(this.composing||e.isComposing||this.isDisabled)return;let{key:t,altKey:i}=e,n=e.ctrlKey||e.metaKey;if((t==="ArrowDown"||t==="ArrowUp")&&!n){if(this.readOnly)return;if(e.preventDefault(),i){if(t==="ArrowDown"){this.userOpen();return}this.setActive(null),this.userClose();return}if(!this.userOpen())return;this.setActive(this.step(t==="ArrowDown"?1:-1));return}if(t==="Enter"&&!n&&!i){if(this.open&&this.activeOption){e.preventDefault(),this.accept(this.activeOption);return}if(this.open){e.preventDefault(),this.setActive(null),this.userClose();return}if(e.repeat)return;this.commitText(),this.handleFieldEnter(e);return}if(t==="Escape"){if(this.open){e.preventDefault(),e.stopPropagation(),this.setActive(null),this.dropCompletion(),this.userClose();return}this.value!==""&&!this.readOnly&&(e.preventDefault(),this.clearText());return}this.activeOption&&!this.autoActive&&(t.length===1||/^(ArrowLeft|ArrowRight|Home|End|Backspace|Delete)$/.test(t))&&this.setActive(null)},this.handleFocusIn=()=>{this.hasFocusInside||(this.hasFocusInside=!0,this.committedValue=this.value)},this.hasFocusInside=!1,this.handleFocusOut=e=>{let t=e.relatedTarget;if(t&&(t===this||this.contains(t)||this.shadowRoot?.contains(t)))return;this.hasFocusInside=!1,clearTimeout(this.statusTimer);let i=this.activeOption;if(this.open&&i&&this.autoSelecting&&this.autoActive){this.accept(i,!0);return}if(this.setActive(null),this.userClose(!0),this.restrict&&this.value.trim()!==""){let n=this.options.find(o=>!Re(o)&&ai.compare(R(o),this.value.trim())===0);if(n&&R(n)!==this.value){this.accept(n,!0);return}}this.commitText()},this.handleListboxPointerdown=e=>{e.preventDefault()},this.handleListboxClick=e=>{let t=e.target.closest('[role="option"]');if(!t)return;let i=this.options[Number(t.id.replace("option-",""))];i&&!Re(i)&&this.accept(i)},this.handleButtonClick=()=>{this.isDisabled||this.readOnly||(this.fieldInput?.focus(),this.open?(this.setActive(null),this.userClose()):(this.typed=this.selectedOption?"":this.typed,this.userOpen()))},this.handleChildrenChange=()=>{this.requestUpdate(),!(!this.hasFocusInside||this.typed===null||this.typed===""||this.composing)&&(this.matchingOptions.length===0?this.open&&(this.setActive(null),this.userClose()):!this.open&&this.userOpen()&&this.autoSelecting&&this.setActive(this.navigable[0]??null,!0),this.scheduleStatus())},this.addEventListener("focusin",this.handleFocusIn),this.addEventListener("focusout",this.handleFocusOut),this.addEventListener(ft,this.handleChildrenChange),this.addEventListener(Fn,this.handleChildrenChange)}connectedCallback(){customElements.upgrade(this),super.connectedCallback()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.statusTimer)}[J](){return{keeps:({event:e,step:t})=>{if(e.key==="ArrowUp"||e.key==="ArrowDown")return!0;let i=this.fieldInput;return t===0||i!==null&&!kn(i,t)}}}get navigable(){return this.matchingOptions.filter(e=>!Re(e))}setActive(e,t=!1){this.activeOption=e,this.autoActive=e!==null&&t,this.requestUpdate()}get autoSelecting(){return this.completion==="both"||this.completion==="list"&&this.autoSelect}userOpen(){return this.isDisabled||this.readOnly||this.matchingOptions.length===0?!1:this.open?!0:this.requestOpen(!0)}userClose(e=!1,t){return this.open?this.requestOpen(!1,!e,t):(t?.(),!0)}setStatus(e){clearTimeout(this.statusTimer),this.statusText="",this.requestUpdate(),e!==""&&requestAnimationFrame(()=>{this.statusText=e,this.requestUpdate()})}scheduleStatus(){clearTimeout(this.statusTimer),this.statusTimer=setTimeout(()=>{!this.matches(":focus-within")||this.completion==="none"||!this.open&&(this.value===""||this.matchingOptions.length>0)||this.setStatus(this.resultsText(this.navigable.length))},Wl)}[Gl](){clearTimeout(this.statusTimer),(this.open||this.value!==""&&this.matchingOptions.length===0)&&(this.statusText=this.resultsText(this.navigable.length),this.requestUpdate())}accept(e,t=!1){Re(e)||this.userClose(t,()=>{let i=R(e),n=i!==this.value;this.valueValue=i,this.dirty=!0,this.typed=null,this.acceptedOption=e,this.activeOption=null,this.autoActive=!1,this.userValidity=!0,this.requestUpdate(),this.performUpdate();let o=this.fieldInput;o&&this.shadowRoot?.activeElement===o&&o.setSelectionRange(i.length,i.length),n&&Ki(this),(n||this.committedValue!==i)&&(this.committedValue=i,zo(this)),Kl(this,e)})}commitText(){this.value!==this.committedValue&&(this.committedValue=this.value,this.userValidity=!0,this.requestUpdate(),zo(this))}afterTyping(e){let t=this.fieldInput;if(!t)return;let i=t.value;if(this.requestUpdate("value"),i===""||this.readOnly){this.setActive(null),this.userClose(),this.scheduleStatus();return}let n=this.navigable[0]??null;this.matchingOptions.length===0?(this.setActive(null),this.userClose()):this.userOpen()&&this.autoSelecting?this.setActive(n,!0):this.setActive(null);let o=e===null||(e.inputType??"").startsWith("insert"),r=t.selectionStart===i.length&&t.selectionEnd===i.length;if(this.completion==="both"&&this.open&&n&&o&&r){let s=R(n);if(s.length>i.length&&ai.compare(s.slice(0,i.length),i)===0){let a=i+s.slice(i.length);t.value=a,t.setSelectionRange(i.length,a.length,"backward"),this.valueValue=a,this.requestUpdate("value")}}this.scheduleStatus()}step(e){let t=this.navigable;if(t.length===0)return null;let i=this.activeOption?t.indexOf(this.activeOption):-1;return i<0?e===1?t[0]:t[t.length-1]:t[(i+e+t.length)%t.length]}dropCompletion(){let e=this.fieldInput;!e||this.completion!=="both"||this.typed===null||e.value!==this.typed&&(e.value=this.typed,this.valueValue=this.typed,this.requestUpdate("value"),Ki(this))}clearText(){this.valueValue="",this.dirty=!0,this.typed=null,this.acceptedOption=null;let e=this.fieldInput;e&&(e.value=""),this.requestUpdate("value"),Ki(this),this.commitText()}willUpdate(e){super.willUpdate(e),this.open&&(this.isDisabled||this.readOnly)&&(this.open=!1);let t=this.activeOption;t&&(!this.open||Re(t)||!this.matchingOptions.includes(t))&&(this.activeOption=null)}updated(e){super.updated(e),this.syncPopover();let t=this.activeOption;t&&this.open&&Sn(this.renderRoot.querySelector(`#option-${this.options.indexOf(t)}`))}syncPopover(){let e=this.renderRoot.querySelector('[part="listbox"]'),t=this.renderRoot.querySelector('[part="field"]');!e||!t||(this.open&&this.isConnected?ki(e,t):_i(e))}renderOption(e,t){let i=e===this.activeOption,n=Re(e),o=["option",i?"option-active":"",n?"option-disabled":""].filter(Boolean).join(" ");return u`<div
      part=${o}
      id="option-${t}"
      role="option"
      aria-selected=${i?"true":"false"}
      aria-disabled=${n?"true":h}
    >
      ${R(e)}
    </div>`}renderItems(){let e=this.options,t=new Set(this.matchingOptions),i=[],n=0;for(let o of this.children)if(o instanceof M)t.has(o)&&i.push(this.renderOption(o,e.indexOf(o)));else if(o instanceof ie){let r=`group-label-${n++}`,s=[...o.children].filter(a=>a instanceof M&&t.has(a));if(s.length===0)continue;i.push(u`<div part="group" role="group" aria-labelledby=${r}>
            <div part="group-label" id=${r}>${o.label}</div>
            ${s.map(a=>this.renderOption(a,e.indexOf(a)))}
          </div>`)}return i}render(){let e=this.isDisabled,t=this.hasLabel||!!this.label,i=this.open&&this.activeOption?this.options.indexOf(this.activeOption):-1;return u`<div part="base">
      <label part="label" for="input" id="label" ?hidden=${!t}>
        <slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot>
      </label>
      <div part="field" @pointerdown=${this.handleFieldPointerdown}>
        <span part="start" ?hidden=${!this.hasStart}>
          <slot name="start" @slotchange=${this.handleSlotChange}></slot>
        </span>
        <input
          part="input"
          id="input"
          type="text"
          role="combobox"
          aria-autocomplete=${this.completion}
          aria-expanded=${this.open?"true":"false"}
          aria-controls="listbox"
          aria-activedescendant=${i>=0?`option-${i}`:h}
          .value=${he(this.value)}
          ?disabled=${e}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          placeholder=${this.placeholder||h}
          autocomplete=${this.autocomplete||"off"}
          @input=${this.handleInput}
          @keydown=${this.handleKeydown}
          @compositionstart=${this.handleCompositionStart}
          @compositionend=${this.handleCompositionEnd}
        />
        <button
          part="button"
          class="field-button"
          type="button"
          tabindex="-1"
          aria-controls="listbox"
          aria-expanded=${this.open?"true":"false"}
          aria-label=${this.buttonLabel||h}
          aria-labelledby=${!this.buttonLabel&&t?"label":h}
          ?disabled=${e}
          @pointerdown=${this.keepFocus}
          @click=${this.handleButtonClick}
        >
          <span part="icon" aria-hidden="true"
            ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
              <path d="M4 6l4 4 4-4" stroke-linecap="round" stroke-linejoin="round" /></svg
          ></span>
        </button>
      </div>
      <div part="hint" ?hidden=${!this.hasHint}>
        <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
      </div>
      ${this.renderError()}
      <div
        part="listbox"
        id="listbox"
        role="listbox"
        popover="manual"
        data-placement="block-end"
        data-align="start"
        data-match-anchor-width
        data-scroll
        aria-labelledby=${t?"label":h}
        @pointerdown=${this.handleListboxPointerdown}
        @click=${this.handleListboxClick}
      >
        ${this.renderItems()}
      </div>
      <div part="status" role="status">${this.statusText}</div>
      <slot hidden @slotchange=${this.handleChildrenChange}></slot>
    </div>`}};Ee([l({reflect:!0})],ne.prototype,"completion",null);Ee([l({type:Boolean,reflect:!0,attribute:"auto-select"})],ne.prototype,"autoSelect",void 0);Ee([l({type:Boolean,reflect:!0})],ne.prototype,"restrict",void 0);Ee([l({attribute:"restrict-message"})],ne.prototype,"restrictMessage",void 0);Ee([l({attribute:"button-label"})],ne.prototype,"buttonLabel",void 0);Ee([l({attribute:"value",converter:Ue,reflect:!0})],ne.prototype,"defaultValue",void 0);Ee([l({attribute:!1})],ne.prototype,"filter",void 0);Ee([l({attribute:!1})],ne.prototype,"resultsFormatter",void 0);ne=Ee([f("minnow-combobox")],ne);var Ql=v`
  :host {
    display: block;
    --_mt-fg: var(--minnow-table-fg, var(--minnow-color-text));
    --_mt-bg: var(--minnow-table-bg, var(--minnow-color-surface));
    --_mt-header-fg: var(--minnow-table-header-fg, var(--minnow-color-text));
    --_mt-header-bg: var(--minnow-table-header-bg, var(--minnow-color-surface-raised));
    --_mt-stripe-bg: var(--minnow-table-stripe-bg, var(--minnow-color-surface-raised));
    --_mt-caption-fg: var(--minnow-table-caption-fg, var(--minnow-color-text));
    --_mt-border-color: var(--minnow-table-border-color, var(--minnow-color-border-subtle));
    --_mt-border-width: var(--minnow-table-border-width, var(--minnow-border-width));
    --_mt-pad-block: var(--minnow-table-cell-padding-block, var(--minnow-space-2));
    --_mt-pad-inline: var(--minnow-table-cell-padding-inline, var(--minnow-space-3));
    --_mt-icon-size: var(--minnow-table-sort-icon-size, var(--minnow-control-size));
    --_mt-ring-color: var(--minnow-table-focus-ring-color, var(--minnow-focus-ring-color));
    --_mt-ring-width: var(--minnow-table-focus-ring-width, var(--minnow-focus-ring-width));
    --_mt-ring-offset: var(--minnow-table-focus-ring-offset, var(--minnow-focus-ring-offset));
    --_mt-target: var(--minnow-target-size-min);
  }

  :host([compact]) {
    --_mt-pad-block: var(--minnow-table-cell-padding-block, var(--minnow-space-1));
    --_mt-pad-inline: var(--minnow-table-cell-padding-inline, var(--minnow-space-2));
  }

  :host([hidden]) {
    display: none;
  }

  /* The scroll container (decision H). A ring while it is a Tab stop and has keyboard focus. */
  [part='scroller'] {
    overflow: auto;
    border-radius: var(--minnow-table-radius, var(--minnow-radius-control));
  }

  [part='scroller']:focus-visible {
    outline-style: solid;
    outline-width: var(--_mt-ring-width);
    outline-color: var(--_mt-ring-color);
    outline-offset: var(--_mt-ring-offset);
  }

  [part='scroller']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /* sticky-header: the container scrolls in both directions under a height cap (decision I). */
  :host([sticky-header]) [part='scroller'] {
    max-block-size: var(--minnow-table-max-block-size, var(--minnow-size-table));
  }

  /* The status: out of sight, still in the accessibility tree. The 1px box is the
     visually-hidden technique, not a theme value (as Copy Button's status). */
  [part='status'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* System colors are set only as token values (CLAUDE.md section 4). */
  @media (forced-colors: active) {
    :host {
      --minnow-table-border-color: CanvasText;
      --minnow-table-header-bg: Canvas;
      --minnow-table-header-fg: CanvasText;
      --minnow-table-stripe-bg: Canvas;
      --minnow-table-focus-ring-color: Highlight;
    }
  }
`,ed=v`
  :where(minnow-table > table) {
    inline-size: 100%;
    border-collapse: collapse;
    color: var(--_mt-fg);
    background-color: var(--_mt-bg);
    font: inherit;
  }

  :where(minnow-table > table > caption) {
    padding-block: var(--_mt-pad-block);
    color: var(--_mt-caption-fg);
    font-weight: var(--minnow-font-weight-strong);
    text-align: start;
  }

  :where(minnow-table > table) :where(th, td) {
    padding-block: var(--_mt-pad-block);
    padding-inline: var(--_mt-pad-inline);
    border-block-end: var(--_mt-border-width) solid var(--_mt-border-color);
    text-align: start;
    vertical-align: top;
  }

  :where(minnow-table > table > thead) :where(th) {
    color: var(--_mt-header-fg);
    background-color: var(--_mt-header-bg);
    font-weight: var(--minnow-font-weight-strong);
    vertical-align: bottom;
  }

  :where(minnow-table[striped] > table > tbody > tr:nth-child(even)) {
    background-color: var(--_mt-stripe-bg);
  }

  /* sticky-header: the header cells stick to the top of the scroll container (decision I). */
  :where(minnow-table[sticky-header] > table > thead) :where(th) {
    position: sticky;
    inset-block-start: var(--minnow-space-0);
    z-index: 1;
  }

  /* A sortable header: the button fills the cell, so the whole header is the target (APG). */
  :where(minnow-table > table) :where(th[data-sort]) {
    padding: var(--minnow-space-0);
  }

  :where(minnow-table .mn-table-sort) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--minnow-space-2);
    box-sizing: border-box;
    inline-size: 100%;
    min-block-size: var(--_mt-target);
    margin: var(--minnow-space-0);
    padding-block: var(--_mt-pad-block);
    padding-inline: var(--_mt-pad-inline);
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  :where(minnow-table .mn-table-sort:focus-visible) {
    outline-style: solid;
    outline-width: var(--_mt-ring-width);
    outline-color: var(--_mt-ring-color);
    outline-offset: calc(-1 * var(--_mt-ring-width));
  }

  :where(minnow-table .mn-table-sort:focus:not(:focus-visible)) {
    outline-style: none;
  }

  @media (hover: hover) {
    :where(minnow-table .mn-table-sort:hover) {
      text-decoration: underline;
      text-underline-offset: var(--minnow-space-1);
    }
  }

  :where(minnow-table .mn-table-sort-icon) {
    display: inline-flex;
    flex: none;
  }

  :where(minnow-table .mn-table-sort-icon svg) {
    display: block;
    inline-size: var(--_mt-icon-size);
    block-size: var(--_mt-icon-size);
  }

  /* Unsorted columns: the two-chevron shape (decision C); a subtler color is extra, not the cue. */
  :where(minnow-table .mn-table-sort-icon[data-state='none']) {
    color: var(--minnow-color-text-subtle);
  }

  @media (forced-colors: active) {
    :where(minnow-table .mn-table-sort-icon[data-state='none']) {
      color: inherit;
    }
  }
`,Qt=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},td={ascending:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3"/><path d="M4 7l4-4 4 4"/></svg>',descending:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v10"/><path d="M4 9l4 4 4-4"/></svg>',none:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6l3-3 3 3"/><path d="M5 10l3 3 3-3"/></svg>'},Co=new WeakSet,ni=null;function id(e){(e instanceof Document||e instanceof ShadowRoot)&&(Co.has(e)||(Co.add(e),ni||(ni=new CSSStyleSheet,ni.replaceSync(ed.cssText)),e.adoptedStyleSheets=[...e.adoptedStyleSheets,ni]))}var So=new Set;function Gi(e,t){So.has(e)||(So.add(e),console.warn(t))}function $o(e){let t=e.tHead;return t&&t.rows.length>0?t.rows[t.rows.length-1]:e.rows[0]??null}function nd(e){return e?(e.dataset.sortValue??e.textContent??"").trim():""}function od(e){let t=e.replace(/[\s,_'\u2019\u00a0\u202f]/g,"");if(t==="")return null;let i=Number(t);return Number.isNaN(i)?null:i}function To(e,t,i){return e.dispatchEvent(new CustomEvent(t,{detail:i,bubbles:!0,composed:!0,cancelable:t==="minnow-before-sort"}))}function Eo(){let e=document.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}var ot=class extends m{static{this.styles=Ql}get sortColumn(){return this.sortedColumn}get sortDirection(){return this.sortedDirection}get table(){return this.querySelector(":scope > table")}sort(e,t="ascending"){this.sortTouched=!0,this.sortedColumn=e,this.sortedDirection=t,this.sortRows(e,t),this.syncHeaders()}clearSort(){this.sortTouched=!0,this.sortedColumn=-1,this.sortedDirection="none",this.syncHeaders()}get language(){return this.table?.closest("[lang]")?.getAttribute("lang")||void 0}sortRows(e,t){let i=this.table;if(!i)return;let n=$o(i)?.cells[e]?.getAttribute("data-sort")==="number",o=new Intl.Collator(this.language,{numeric:!0,sensitivity:"base"}),r=t==="ascending"?1:-1,s=Eo();for(let a of i.tBodies){let d=[...a.rows];if(d.some(b=>[...b.cells].some(x=>x.rowSpan>1))){Gi("rowspan","minnow-table: a <tbody> with a cell spanning rows (rowspan) is not sorted.");continue}let c=d.map(b=>{let x=nd(b.cells[e]);return{row:b,value:x,number:n?od(x):null}}),g=b=>n?b.number===null:b.value==="",p=[...c].sort((b,x)=>{let y=g(b),$=g(x);return y||$?y===$?0:y?1:-1:(n?b.number-x.number:o.compare(b.value,x.value))*r});if(p.every((b,x)=>b.row===d[x]))continue;let w=a;for(let{row:b}of p)typeof w.moveBefore=="function"?w.moveBefore(b,null):a.append(b)}s instanceof HTMLElement&&s.isConnected&&Eo()!==s&&s.focus({preventScroll:!0})}announce(e){this.statusText="",this.requestUpdate(),requestAnimationFrame(()=>{this.statusText=e,this.requestUpdate()})}get sortableHeaders(){let e=this.table?$o(this.table):null;return e?[...e.cells].filter(t=>t.localName==="th"&&t.hasAttribute("data-sort")):[]}get scroller(){return this.renderRoot?.querySelector('[part="scroller"]')??null}constructor(){super(),this.striped=!1,this.compact=!1,this.stickyHeader=!1,this.localize=new A(this),this.sortedColumn=-1,this.sortedDirection="none",this.sortTouched=!1,this.watchedTable=null,this.mutationObserver=new MutationObserver(()=>this.syncTable()),this.resizeObserver=typeof ResizeObserver>"u"?null:new ResizeObserver(()=>this.syncScroller()),this.statusText="",this.handleClick=e=>{let t=e.target.closest?.("button.mn-table-sort");if(!t)return;let i=t.parentElement;if(!i||!this.sortableHeaders.includes(i))return;let n=i.cellIndex,o=this.sortedColumn===n&&this.sortedDirection==="ascending"?"descending":"ascending",r={column:n,header:i,direction:o};if(!To(this,"minnow-before-sort",r))return;this.sort(n,o),To(this,"minnow-sort",r);let s=i.textContent?.trim()??"";this.announce(this.sortFormatter?this.sortFormatter(s,o):this.localize.term("sortedBy",s,o))},this.handleSlotChange=()=>{this.syncTable()},this.addEventListener("click",this.handleClick)}connectedCallback(){super.connectedCallback(),id(this.getRootNode()),this.hasUpdated&&this.syncTable()}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver.disconnect(),this.resizeObserver?.disconnect(),this.watchedTable=null}firstUpdated(){this.syncTable()}syncTable(){let e=this.table;if(e!==this.watchedTable){this.mutationObserver.disconnect(),this.resizeObserver?.disconnect(),this.watchedTable=e,e&&(this.mutationObserver.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-sort"]}),this.resizeObserver?.observe(e));let t=this.scroller;t&&this.resizeObserver?.observe(t)}e?!e.caption&&!e.hasAttribute("aria-label")&&!e.hasAttribute("aria-labelledby")&&Gi("no-name","minnow-table: give the table a <caption> (or aria-label / aria-labelledby) so it has a name."):Gi("no-table","minnow-table: put one native <table> inside <minnow-table>."),this.readMarkupSort(),this.syncHeaders(),this.syncScroller()}readMarkupSort(){if(this.sortTouched)return;let e=this.sortableHeaders.find(t=>["ascending","descending"].includes(t.getAttribute("aria-sort")??""));e&&(this.sortedColumn=e.cellIndex,this.sortedDirection=e.getAttribute("aria-sort"))}syncHeaders(){for(let e of this.sortableHeaders){let t=e.querySelector(":scope > button.mn-table-sort");if(!t){t=document.createElement("button"),t.type="button",t.className="mn-table-sort",t.append(...e.childNodes);let r=document.createElement("span");r.className="mn-table-sort-icon",r.setAttribute("aria-hidden","true"),t.append(r),e.append(t)}let i=e.cellIndex===this.sortedColumn&&this.sortedDirection!=="none",n=i?this.sortedDirection:"none",o=t.querySelector(":scope > .mn-table-sort-icon");o&&o.dataset.state!==n&&(o.dataset.state=n,o.innerHTML=td[n]),i?e.getAttribute("aria-sort")!==n&&e.setAttribute("aria-sort",n):e.hasAttribute("aria-sort")&&e.removeAttribute("aria-sort")}}syncScroller(){let e=this.scroller;if(!e)return;let t=this.table;if(!Dr(e,t?[t]:[])||!t){e.removeAttribute("role"),e.ariaLabel=null,e.ariaLabelledByElements=null;return}e.setAttribute("role","region");let i=t.caption;if(i){e.ariaLabel=null;let s=e.ariaLabelledByElements??[];(s.length!==1||s[0]!==i)&&(e.ariaLabelledByElements=[i]);return}let n=t.getAttribute("aria-label");if(n){e.ariaLabelledByElements=null,e.ariaLabel=n;return}let o=t.getRootNode(),r=(t.getAttribute("aria-labelledby")??"").split(/\s+/).filter(Boolean).map(s=>o.getElementById(s)).filter(s=>s!==null);e.ariaLabel=null,e.ariaLabelledByElements=r.length?r:null}render(){return u`<div part="scroller"><slot @slotchange=${this.handleSlotChange}></slot></div>
      <div part="status" role="status">${this.statusText}</div>`}};Qt([l({type:Boolean,reflect:!0})],ot.prototype,"striped",void 0);Qt([l({type:Boolean,reflect:!0})],ot.prototype,"compact",void 0);Qt([l({type:Boolean,reflect:!0,attribute:"sticky-header"})],ot.prototype,"stickyHeader",void 0);Qt([l({attribute:!1})],ot.prototype,"sortFormatter",void 0);ot=Qt([f("minnow-table")],ot);var rd=v`
  :host {
    display: block;
    color: var(--minnow-tree-fg, var(--minnow-color-text));
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: block;
  }
`,sd=v`
  :host {
    display: block;
    --_indent: var(--minnow-tree-indent, var(--minnow-space-6));
    --_fg: var(--minnow-tree-fg, var(--minnow-color-text));
    --_bg-hover: var(--minnow-tree-bg-hover, var(--minnow-color-surface-hover));
    --_bg-selected: var(--minnow-tree-bg-selected, var(--minnow-color-selected-bg));
    --_fg-selected: var(--minnow-tree-fg-selected, var(--minnow-color-selected-fg));
    --_indicator-color: var(--minnow-tree-indicator-color, var(--minnow-color-action-bg));
    --_indicator-width: var(--minnow-tree-indicator-width, var(--minnow-indicator-width));
    --_fg-disabled: var(--minnow-tree-fg-disabled, var(--minnow-color-disabled-fg));
    --_chevron-size: var(--minnow-tree-chevron-size, var(--minnow-control-size));
    --_radius: var(--minnow-tree-radius, var(--minnow-radius-control));
    --_ring-color: var(--minnow-tree-focus-ring-color, var(--minnow-focus-ring-color));
    --_ring-width: var(--minnow-tree-focus-ring-width, var(--minnow-focus-ring-width));
    --_ring-offset: var(--minnow-tree-focus-ring-offset, var(--minnow-focus-ring-offset));
    outline: none;
  }

  :host([hidden]) {
    display: none;
  }

  [part='group'][hidden] {
    display: none;
  }

  [part='row'] {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--minnow-space-1);
    box-sizing: border-box;
    min-block-size: var(--minnow-tree-item-min-size, var(--minnow-target-size-min));
    padding-block: var(--minnow-tree-item-padding-block, var(--minnow-space-1));
    padding-inline-end: var(--minnow-tree-item-padding-inline, var(--minnow-space-2));
    padding-inline-start: calc(
      var(--minnow-tree-item-padding-inline, var(--minnow-space-2)) + var(--_indent) *
        var(--_depth, 0)
    );
    border-radius: var(--_radius);
    color: var(--_fg);
    cursor: pointer;
    user-select: none;
  }

  [part='chevron'],
  [part='spacer'] {
    display: inline-flex;
    flex: none;
    inline-size: var(--_chevron-size);
    block-size: var(--_chevron-size);
  }

  [part='chevron'] svg,
  [part='busy'] svg {
    display: block;
    inline-size: 100%;
    block-size: 100%;
  }

  [part='chevron'] {
    transition-property: transform;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  :host(:dir(rtl)) [part='chevron'] {
    transform: scaleX(-1);
  }

  :host([open]) [part='chevron'] {
    transform: rotate(90deg);
  }

  [part='label'] {
    min-inline-size: var(--minnow-space-0);
    overflow-wrap: anywhere;
  }

  [part='busy'] {
    display: inline-flex;
    flex: none;
    inline-size: var(--_chevron-size);
    block-size: var(--_chevron-size);
    color: var(--minnow-color-text-subtle);
  }

  @media (hover: hover) {
    [part='row']:hover {
      background-color: var(--_bg-hover);
    }
  }

  /* Selected, only while the tree has selection (the item's selectable state). */
  :host(:state(selectable)[selected]) [part='row'] {
    background-color: var(--_bg-selected);
    color: var(--_fg-selected);
  }

  :host(:state(selectable)[selected]) [part='row']::before {
    content: '';
    position: absolute;
    inset-block: var(--minnow-space-1);
    inset-inline-start: var(--minnow-space-0);
    inline-size: var(--_indicator-width);
    border-radius: var(--minnow-radius-full);
    background-color: var(--_indicator-color);
  }

  /* Keyboard focus: an outline on the row only, not around the item's open subtree. */
  :host(:focus-visible) [part='row'] {
    outline-style: solid;
    outline-width: var(--_ring-width);
    outline-color: var(--_ring-color);
    outline-offset: calc(-1 * var(--_ring-width));
  }

  :host([disabled]) [part='row'] {
    color: var(--_fg-disabled);
    cursor: default;
  }

  /* System colors are set only as token values (CLAUDE.md section 4). */
  @media (forced-colors: active) {
    :host {
      --minnow-tree-bg-selected: Highlight;
      --minnow-tree-fg-selected: HighlightText;
      --minnow-tree-indicator-color: HighlightText;
      --minnow-tree-focus-ring-color: CanvasText;
      --minnow-tree-fg-disabled: GrayText;
    }

    /* Chromium paints its text backplate (Canvas) behind the selected row's HighlightText,
       hiding the label; the row's colors are already system colors, so opt the row out. */
    :host(:state(selectable)[selected]) [part='row'] {
      forced-color-adjust: none;
    }
  }
`,ei=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},pt;function ad(e){e.role="treeitem"}var Br=Symbol("minnow.treeItemState"),mt=Symbol("minnow.treeItemRequestOpen"),jr="minnow-internal-tree-item-select";function ld(e){e.dispatchEvent(new Event(jr,{bubbles:!0}))}var P=class extends Te(m){static{pt=this}static{this.styles=sd}static{this.shadowRootOptions={...m.shadowRootOptions,slotAssignment:"manual"}}[Br](e){let t=this.internals,i=String(e.level),n=String(e.posInSet),o=String(e.setSize);t.ariaLevel!==i&&(t.ariaLevel=i),t.ariaPosInSet!==n&&(t.ariaPosInSet=n),t.ariaSetSize!==o&&(t.ariaSetSize=o),this.selectable!==e.selectable&&(this.selectable=e.selectable,e.selectable?t.states.add("selectable"):t.states.delete("selectable"),this.requestUpdate()),this.depth!==e.level-1&&(this.depth=e.level-1,this.requestUpdate())}constructor(){super(),this.selected=!1,this.disabled=!1,this.branch=!1,this.busy=!1,this.internals=this.attachInternals(),this.selectable=!1,this.depth=0,this.observer=new MutationObserver(()=>{this.assignSlots(),this.requestUpdate()}),this.focusInsideClosing=!1,ad(this.internals)}[mt](e){return this.isParent?this.requestOpen(e):!1}get labelText(){return[...this.childNodes].filter(e=>!(e instanceof pt)).map(e=>e.textContent??"").join("").replace(/\s+/g," ").trim()}get items(){return[...this.children].filter(e=>e instanceof pt)}get level(){let e=1;for(let t=this.parentElement;t instanceof pt;t=t.parentElement)e++;return e}get isParent(){return this.branch||this.items.length>0}assignSlots(){let e=this.shadowRoot;if(!e)return;let t=e.querySelector('slot[name="label"]'),i=e.querySelector('slot[name="items"]'),n=[...this.childNodes];t?.assign(...n.filter(o=>o instanceof Text||o instanceof Element&&!(o instanceof pt))),i?.assign(...this.items)}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}willUpdate(e){if(super.willUpdate(e),e.has("open")&&!this.open&&e.get("open")===!0){let t=document.activeElement;this.focusInsideClosing=t!==null&&t!==this&&this.contains(t)}}updated(e){super.updated(e),this.assignSlots();let t=this.internals;t.ariaExpanded=this.isParent?String(this.open):null,t.ariaSelected=this.selectable?String(this.selected):null,t.ariaDisabled=this.disabled?"true":null,t.ariaBusy=this.busy?"true":null,e.has("selected")&&this.selected&&e.get("selected")===!1&&ld(this),this.focusInsideClosing&&(this.focusInsideClosing=!1,this.focus())}render(){let e=this.isParent;return u`<div part="row" style="--_depth: ${this.depth}">
        ${e?u`<span part="chevron" aria-hidden="true"
                ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M6 4l4 4-4 4" stroke-linecap="round" stroke-linejoin="round" /></svg
              ></span>`:u`<span part="spacer" aria-hidden="true"></span>`}
        <span part="label"><slot name="label"></slot></span>
        ${this.busy?u`<span part="busy" aria-hidden="true"
                ><svg viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="3" cy="8" r="1.5" />
                  <circle cx="8" cy="8" r="1.5" />
                  <circle cx="13" cy="8" r="1.5" /></svg
              ></span>`:h}
      </div>
      ${e?u`<div part="group" role="group" ?hidden=${!this.open}>
              <slot name="items"></slot>
            </div>`:h}`}};ei([l({type:Boolean,reflect:!0})],P.prototype,"selected",void 0);ei([l({type:Boolean,reflect:!0})],P.prototype,"disabled",void 0);ei([l({type:Boolean,reflect:!0})],P.prototype,"branch",void 0);ei([l({type:Boolean,reflect:!0})],P.prototype,"busy",void 0);P=pt=ei([f("minnow-tree-item")],P);var Oi=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function dd(e){e.role="tree"}function Ao(e,t,i){e.dispatchEvent(new CustomEvent(t,{detail:{item:i},bubbles:!0,composed:!0}))}function hd(e){return e==="single"||e==="multiple"?e:"none"}function cd(e){let t=[],i=n=>{for(let o of n.children)o instanceof P&&(t.push(o),i(o))};return i(e),t}var kt=class extends m{static{this.styles=rd}get selection(){return this.selectionValue}set selection(e){let t=this.selectionValue;this.selectionValue=hd(e),this.requestUpdate("selection",t)}constructor(){super(),this.selectionValue="none",this.internals=this.attachInternals(),this.observer=new MutationObserver(()=>{this.syncItems(),this.syncStop()}),this.stopItem=null,this.stopIndex=0,this.anchorItem=null,this.typeAhead=new te,this.handleBranchChange=()=>{this.syncStop()},this.handleFocusIn=e=>{let t=e.target;!(t instanceof P)||t===this.stopItem||(this.stopItem=t,this.stopIndex=this.visibleItems.indexOf(t),we(this.items,t))},this.handleKeydown=e=>{let t=this.itemOf(e);if(!t||e.altKey)return;let{key:i,shiftKey:n}=e,o=e.ctrlKey||e.metaKey,r=this.visibleItems,s=r.indexOf(t),a=this.selection==="multiple",d=()=>e.preventDefault();if(!o&&(i==="ArrowDown"||i==="ArrowUp")){d();let c=r[s+(i==="ArrowDown"?1:-1)];if(!c)return;this.focusItem(c),a&&n&&!c.disabled&&this.userSelect(c,()=>{c.selected=!0,this.anchorItem=c});return}if(!o&&!n&&i==="ArrowRight"){if(d(),!t.isParent)return;t.open?this.focusItem(t.items.find(c=>!c.hidden)):t[mt](!0);return}if(!o&&!n&&i==="ArrowLeft"){d(),t.isParent&&t.open?t[mt](!1):this.focusItem(this.parentOf(t)??void 0);return}if(i==="Home"||i==="End"){d();let c=i==="Home"?r[0]:r[r.length-1];a&&o&&n&&c&&this.userSelect(t,()=>{this.selectRange(t,c),this.anchorItem=t}),(!o||n)&&this.focusItem(c);return}if(i==="Enter"&&!o){d(),this.activate(t,()=>{this.selection==="single"&&this.selectOnly(t)});return}if(i===" "&&!o){if(d(),this.selection==="single")this.userSelect(t,()=>this.selectOnly(t));else if(a&&n){let c=this.anchorItem&&r.includes(this.anchorItem)?this.anchorItem:t;this.userSelect(t,()=>this.selectRange(c,t))}else a&&this.userSelect(t,()=>this.toggleSelected(t));return}if(a&&o&&!n&&i.toLowerCase()==="a"){d();let c=this.items.filter(p=>!p.disabled),g=c.length>0&&c.every(p=>p.selected);this.userSelect(t,()=>{for(let p of c)p.selected=!g});return}if(i==="*"&&!o){d();let c=t.parentElement,g=c?[...c.children]:[];for(let p of g)p instanceof P&&p.isParent&&!p.open&&p[mt](!0);return}if(te.isTypeAheadKey(e)){let c=this.typeAhead.type(e.key,r.map(g=>g.labelText),s);c>=0&&(d(),this.focusItem(r[c]))}},this.handleClick=e=>{let t=this.itemOf(e);if(!t)return;let i=e.composedPath();if(!i.some(o=>o instanceof HTMLElement&&o.getAttribute("part")==="row"&&o.getRootNode()===t.shadowRoot))return;if(i.some(o=>o instanceof HTMLElement&&o.getAttribute("part")==="chevron")){t[mt](!t.open);return}let n=this.selection==="multiple";this.activate(t,()=>{this.selection==="single"?this.selectOnly(t):n&&e.shiftKey&&this.anchorItem?this.selectRange(this.anchorItem,t):n&&this.toggleSelected(t)})},this.handleItemSelected=e=>{if(this.selection!=="single")return;let t=e.target;for(let i of this.items)i!==t&&i.selected&&(i.selected=!1)},dd(this.internals),this.addEventListener(jr,this.handleItemSelected),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("click",this.handleClick),this.addEventListener("focusin",this.handleFocusIn),this.addEventListener("minnow-open",this.handleBranchChange),this.addEventListener("minnow-close",this.handleBranchChange)}get visibleItems(){let e=[],t=i=>{for(let n of i.children)!(n instanceof P)||n.hidden||(e.push(n),n.open&&t(n))};return t(this),e}syncStop(){let e=this.visibleItems,t=this.stopItem,i=t!==null&&!e.includes(t);if(!t||i){let n=e.find(o=>o.selected);t=i?e[Math.min(this.stopIndex,e.length-1)]??null:n??e[0]??null}this.stopItem=t,this.stopIndex=t?e.indexOf(t):0,we(this.items,t??void 0),i&&t&&(document.activeElement===document.body||!document.activeElement)&&t.focus()}focusItem(e){e&&(this.stopItem=e,this.stopIndex=this.visibleItems.indexOf(e),we(this.items,e),e.focus())}itemOf(e){return e.composedPath().find(t=>t instanceof P)??null}parentOf(e){let t=e.parentElement;return t instanceof P?t:null}userSelect(e,t){let i=this.items.map(n=>n.selected).join();t(),this.items.map(n=>n.selected).join()!==i&&Ao(this,"minnow-select",e)}selectOnly(e){if(!e.disabled){for(let t of this.items)t!==e&&t.selected&&(t.selected=!1);e.selected=!0,this.anchorItem=e}}toggleSelected(e){e.disabled||(e.selected=!e.selected,e.selected&&(this.anchorItem=e))}selectRange(e,t){let i=this.visibleItems,n=i.indexOf(e),o=i.indexOf(t);if(!(n<0||o<0))for(let r of i.slice(Math.min(n,o),Math.max(n,o)+1))r.disabled||(r.selected=!0)}activate(e,t){this.selection!=="none"&&this.userSelect(e,t),e.isParent?e[mt](!e.open):e.disabled||Ao(this,"minnow-activate",e)}syncItems(){let e=this.selection!=="none",t=(i,n)=>{let o=[...i.children].filter(r=>r instanceof P);o.forEach((r,s)=>{r[Br]({level:n,posInSet:s+1,setSize:o.length,selectable:e}),t(r,n+1)})};if(t(this,1),this.selection==="single"){let i=this.selectedItems;for(let n of i.slice(0,-1))n.selected=!1}}syncName(){let e=this.labelledby,t=this.getRootNode(),i=e?t.getElementById?.(e):null;if(i){this.internals.ariaLabel=null;let n=this.internals.ariaLabelledByElements??[];(n.length!==1||n[0]!==i)&&(this.internals.ariaLabelledByElements=[i])}else this.internals.ariaLabelledByElements=null,this.internals.ariaLabel=this.label??null;this.internals.ariaMultiSelectable=this.selection==="multiple"?"true":null}get items(){return cd(this)}get selectedItems(){return this.items.filter(e=>e.selected)}expandAll(){for(let e of this.items)e.isParent&&e.show()}collapseAll(){for(let e of this.items)e.hide()}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.observer.observe(this,{childList:!0,subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),this.typeAhead.reset()}updated(){this.syncName(),this.syncItems(),this.syncStop()}render(){return u`<div part="base"><slot></slot></div>`}};Oi([l()],kt.prototype,"label",void 0);Oi([l()],kt.prototype,"labelledby",void 0);Oi([l({reflect:!0})],kt.prototype,"selection",null);kt=Oi([f("minnow-tree")],kt);var ud=v`
  :host {
    display: block;
    --_tg-fg: var(--minnow-treegrid-fg, var(--minnow-color-text));
    --_tg-bg: var(--minnow-treegrid-bg, var(--minnow-color-surface));
    --_tg-header-fg: var(--minnow-treegrid-header-fg, var(--minnow-color-text));
    --_tg-header-bg: var(--minnow-treegrid-header-bg, var(--minnow-color-surface-raised));
    --_tg-border-color: var(--minnow-treegrid-border-color, var(--minnow-color-border-subtle));
    --_tg-border-width: var(--minnow-treegrid-border-width, var(--minnow-border-width));
    --_tg-bg-hover: var(--minnow-treegrid-bg-hover, var(--minnow-color-surface-hover));
    --_tg-bg-selected: var(--minnow-treegrid-bg-selected, var(--minnow-color-selected-bg));
    --_tg-fg-selected: var(--minnow-treegrid-fg-selected, var(--minnow-color-selected-fg));
    --_tg-indicator-color: var(--minnow-treegrid-indicator-color, var(--minnow-color-action-bg));
    --_tg-indicator-width: var(--minnow-treegrid-indicator-width, var(--minnow-indicator-width));
    --_tg-fg-disabled: var(--minnow-treegrid-fg-disabled, var(--minnow-color-disabled-fg));
    --_tg-indent: var(--minnow-treegrid-indent, var(--minnow-space-6));
    --_tg-pad-block: var(--minnow-treegrid-cell-padding-block, var(--minnow-space-2));
    --_tg-pad-inline: var(--minnow-treegrid-cell-padding-inline, var(--minnow-space-3));
    --_tg-row-min: var(--minnow-treegrid-row-min-size, var(--minnow-target-size-min));
    --_tg-chevron-size: var(--minnow-treegrid-chevron-size, var(--minnow-control-size));
    --_tg-ring-color: var(--minnow-treegrid-focus-ring-color, var(--minnow-focus-ring-color));
    --_tg-ring-width: var(--minnow-treegrid-focus-ring-width, var(--minnow-focus-ring-width));
    --_tg-ring-offset: var(--minnow-treegrid-focus-ring-offset, var(--minnow-focus-ring-offset));
    color: var(--_tg-fg);
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: grid;
    grid-template-columns: var(--minnow-treegrid-columns, var(--_columns));
    max-block-size: var(--minnow-treegrid-max-block-size, none);
    overflow: auto;
    background-color: var(--_tg-bg);
    border-radius: var(--minnow-treegrid-radius, var(--minnow-radius-control));
  }

  /* System colors are set only as token values (CLAUDE.md section 4). */
  @media (forced-colors: active) {
    :host {
      --minnow-treegrid-bg: Canvas;
      --minnow-treegrid-fg: CanvasText;
      --minnow-treegrid-header-bg: Canvas;
      --minnow-treegrid-header-fg: CanvasText;
      --minnow-treegrid-border-color: CanvasText;
      --minnow-treegrid-bg-selected: Highlight;
      --minnow-treegrid-fg-selected: HighlightText;
      --minnow-treegrid-indicator-color: HighlightText;
      --minnow-treegrid-focus-ring-color: CanvasText;
      --minnow-treegrid-fg-disabled: GrayText;
    }
  }
`,pd=v`
  :host,
  [part='base'],
  [part='group'] {
    display: contents;
  }

  :host([hidden]),
  [part='group'][hidden] {
    display: none;
  }

  [part='row'] {
    position: relative;
    display: grid;
    grid-column: 1 / -1;
    grid-template-columns: subgrid;
    min-block-size: var(--_tg-row-min);
    border-block-end: var(--_tg-border-width) solid var(--_tg-border-color);
    color: var(--_tg-fg);
    outline: none;
  }

  /* The header row (decision J): a custom state, since header counts on the first row only. */
  :host(:state(header)) [part='row'] {
    color: var(--_tg-header-fg);
    background-color: var(--_tg-header-bg);
    font-weight: var(--minnow-font-weight-strong);
  }

  @media (hover: hover) {
    :host(:not(:state(header))) [part='row']:hover {
      background-color: var(--_tg-bg-hover);
    }
  }

  /* Selected, only while the treegrid has selection (the row's selectable state). */
  :host(:state(selectable)[selected]) [part='row'] {
    background-color: var(--_tg-bg-selected);
    color: var(--_tg-fg-selected);
  }

  :host(:state(selectable)[selected]) [part='row']::before {
    content: '';
    position: absolute;
    inset-block: var(--minnow-space-1);
    inset-inline-start: var(--minnow-space-0);
    inline-size: var(--_tg-indicator-width);
    border-radius: var(--minnow-radius-full);
    background-color: var(--_tg-indicator-color);
  }

  /* Keyboard focus on the row: an outline around the whole row, inside its box. */
  [part='row']:focus-visible {
    outline-style: solid;
    outline-width: var(--_tg-ring-width);
    outline-color: var(--_tg-ring-color);
    outline-offset: calc(-1 * var(--_tg-ring-width));
  }

  :host([disabled]) [part='row'] {
    color: var(--_tg-fg-disabled);
  }

  @media (forced-colors: active) {
    /* Chromium paints its text backplate (Canvas) behind a selected row's HighlightText, hiding
       the text; the row's colors are already system colors, so opt the row out (Treeview). */
    :host(:state(selectable)[selected]) [part='row'] {
      forced-color-adjust: none;
    }
  }
`,md=v`
  :host {
    display: block;
    box-sizing: border-box;
    padding-block: var(--_tg-pad-block);
    padding-inline: var(--_tg-pad-inline);
    outline: none;
  }

  :host([hidden]) {
    display: none;
  }

  /* The first cell draws the row's indent, then the chevron or spacer (decision L). */
  [part='base'] {
    display: flex;
    align-items: center;
    gap: var(--minnow-space-1);
    min-block-size: 100%;
    padding-inline-start: calc(var(--_tg-indent) * var(--_depth, 0));
  }

  /* Words stay whole, so a narrow viewport scrolls the grid sideways (a data grid is exempt from
     reflow, WCAG 1.4.10) rather than breaking words letter by letter. */
  [part='content'] {
    min-inline-size: var(--minnow-space-0);
    overflow-wrap: break-word;
  }

  /* The chevron's box is a 24px target (WCAG 2.5.8); the drawing is the chevron size. */
  [part='toggle'],
  [part='spacer'] {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    inline-size: var(--minnow-target-size-min);
    block-size: var(--minnow-target-size-min);
    margin-block: calc(-1 * var(--_tg-pad-block));
    margin-inline-start: calc(-1 * var(--minnow-space-1));
  }

  [part='toggle'] {
    cursor: pointer;
  }

  [part='toggle'] svg,
  [part='busy'] svg {
    display: block;
    inline-size: var(--_tg-chevron-size);
    block-size: var(--_tg-chevron-size);
  }

  [part='toggle'] svg {
    transition-property: transform;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  :host(:dir(rtl)) [part='toggle'] svg {
    transform: scaleX(-1);
  }

  :host(:state(open)) [part='toggle'] svg {
    transform: rotate(90deg);
  }

  [part='busy'] {
    display: inline-flex;
    flex: none;
    color: var(--minnow-color-text-subtle);
  }

  /* Keyboard focus on a cell: a ring inside the cell, so it differs from the row's outline. */
  :host(:focus-visible) {
    outline-style: solid;
    outline-width: var(--_tg-ring-width);
    outline-color: var(--_tg-ring-color);
    outline-offset: calc(-1 * (var(--_tg-ring-width) + var(--_tg-ring-offset)));
  }
`,Nr=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function Oo(e,t){e.role!==t&&(e.role=t)}var Vr=Symbol("minnow.treegridCellState"),bd={header:!1,first:!1,depth:0,parent:!1,open:!1,busy:!1},_t=class extends m{static{this.styles=md}[Vr](e){let t=this.state;t.header===e.header&&t.first===e.first&&t.depth===e.depth&&t.parent===e.parent&&t.open===e.open&&t.busy===e.busy||(this.state=e,e.first&&e.open?this.internals.states.add("open"):this.internals.states.delete("open"),this.requestUpdate())}constructor(){super(),this.rowHeader=!1,this.internals=this.attachInternals(),this.state=bd,Oo(this.internals,"gridcell")}updated(){let e=this.state.header?"columnheader":this.rowHeader?"rowheader":"gridcell";Oo(this.internals,e)}render(){let{header:e,first:t,depth:i,parent:n,busy:o}=this.state,r=t&&!e;return u`<div part="base" style=${r?`--_depth: ${i}`:h}>
      ${r?n?u`<span part="toggle" aria-hidden="true"
                ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M6 4l4 4-4 4" stroke-linecap="round" stroke-linejoin="round" /></svg
              ></span>`:u`<span part="spacer" aria-hidden="true"></span>`:h}
      <span part="content"><slot></slot></span>
      ${r&&o?u`<span part="busy" aria-hidden="true"
              ><svg viewBox="0 0 16 16" fill="currentColor">
                <circle cx="3" cy="8" r="1.5" />
                <circle cx="8" cy="8" r="1.5" />
                <circle cx="13" cy="8" r="1.5" /></svg
            ></span>`:h}
    </div>`}};Nr([l({type:Boolean,reflect:!0,attribute:"row-header"})],_t.prototype,"rowHeader",void 0);_t=Nr([f("minnow-treegrid-cell")],_t);var Le=e=>e??h,At=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},bt,an=Symbol("minnow.treegridRowState"),Hr="minnow-internal-treegrid-row-select",Kr=Symbol("minnow.treegridRowStop"),qt=Symbol("minnow.treegridRowRequestOpen");function vd(e){e.dispatchEvent(new Event(Hr,{bubbles:!0}))}var L=class extends Te(m){constructor(){super(...arguments),this.selected=!1,this.disabled=!1,this.branch=!1,this.busy=!1,this.header=!1,this.state=null,this.internals=this.attachInternals(),this.rowStop=!1,this.observer=new MutationObserver(()=>{this.assignSlots(),this.requestUpdate()}),this.focusInsideClosing=!1}static{bt=this}static{this.styles=pd}static{this.shadowRootOptions={...m.shadowRootOptions,slotAssignment:"manual"}}[an](e){let t=this.state;t!==null&&e!==null&&t.level===e.level&&t.posInSet===e.posInSet&&t.setSize===e.setSize&&t.selectable===e.selectable||t===null&&e===null||(this.state=e,e?.selectable?this.internals.states.add("selectable"):this.internals.states.delete("selectable"),this.requestUpdate())}[Kr](e){this.rowStop=e;let t=this.rowElement;t&&!this.isHeader&&t.setAttribute("tabindex",e?"0":"-1")}[qt](e){return this.isParent?this.requestOpen(e):!1}get rowElement(){return this.shadowRoot?.querySelector('[part="row"]')??null}focus(e){this.isHeader||this.rowElement?.focus(e)}get isHeader(){return!this.header||this.parentElement instanceof bt?!1:[...this.parentElement?.children??[]].find(e=>e instanceof bt)===this}get rows(){return[...this.children].filter(e=>e instanceof bt)}get cells(){return[...this.children].filter(e=>e instanceof _t)}get level(){let e=1;for(let t=this.parentElement;t instanceof bt;t=t.parentElement)e++;return e}get isParent(){return!this.isHeader&&(this.branch||this.rows.length>0)}assignSlots(){let e=this.shadowRoot;e&&(e.querySelector('slot[name="cells"]')?.assign(...this.cells),e.querySelector('slot[name="rows"]')?.assign(...this.rows))}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}willUpdate(e){if(super.willUpdate(e),e.has("open")&&!this.open&&e.get("open")===!0){let t=document.activeElement;this.focusInsideClosing=t!==null&&this.rows.some(i=>i===t||i.contains(t))}}updated(e){super.updated(e),this.assignSlots(),this.focusInsideClosing&&(this.focusInsideClosing=!1,this.focus()),e.has("selected")&&this.selected&&e.get("selected")===!1&&vd(this);let t=this.isHeader,i=this.isParent;t?this.internals.states.add("header"):this.internals.states.delete("header"),this.cells.forEach((n,o)=>{n[Vr]({header:t,first:o===0,depth:t?0:this.level-1,parent:i,open:i&&this.open,busy:this.busy})})}render(){let e=this.isHeader?null:this.state,t=this.isParent;return u`<div part="base">
      <div
        part="row"
        role="row"
        tabindex=${Le(this.isHeader?void 0:this.rowStop?"0":"-1")}
        aria-level=${Le(e?.level)}
        aria-posinset=${Le(e?.posInSet)}
        aria-setsize=${Le(e?.setSize)}
        aria-expanded=${Le(t?String(this.open):void 0)}
        aria-selected=${Le(e?.selectable?String(this.selected):void 0)}
        aria-disabled=${Le(this.disabled?"true":void 0)}
        aria-busy=${Le(this.busy?"true":void 0)}
      >
        <slot name="cells"></slot>
      </div>
      <div part="group" ?hidden=${!this.isParent||!this.open}><slot name="rows"></slot></div>
    </div>`}};At([l({type:Boolean,reflect:!0})],L.prototype,"selected",void 0);At([l({type:Boolean,reflect:!0})],L.prototype,"disabled",void 0);At([l({type:Boolean,reflect:!0})],L.prototype,"branch",void 0);At([l({type:Boolean,reflect:!0})],L.prototype,"busy",void 0);At([l({type:Boolean,reflect:!0})],L.prototype,"header",void 0);L=bt=At([f("minnow-treegrid-row")],L);var Ri=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function gd(e){e.role="treegrid"}function fd(e,t){e.dispatchEvent(new CustomEvent("minnow-select",{detail:{row:t},bubbles:!0,composed:!0}))}function wd(e,t,i){e.dispatchEvent(new CustomEvent("minnow-activate",{detail:{row:t,cell:i},bubbles:!0,composed:!0}))}var yd='a[href], area[href], button, input:not([type="hidden"]), select, textarea, iframe, summary, [contenteditable]:not([contenteditable="false"])';function xd(e){return e==="single"||e==="multiple"?e:"none"}function Ro(e,t){let i=[],n=o=>{for(let r of o.children)!(r instanceof L)||r.isHeader||t&&r.hidden||(i.push(r),(!t||r.open)&&n(r))};return n(e),i}var zt=class extends m{static{this.styles=ud}get selection(){return this.selectionValue}set selection(e){let t=this.selectionValue;this.selectionValue=xd(e),this.requestUpdate("selection",t)}constructor(){super(),this.selectionValue="none",this.internals=this.attachInternals(),this.observer=new MutationObserver(()=>this.requestUpdate()),this.stop=null,this.stopIndex=0,this.anchorRow=null,this.ownTabindex=new Map,this.handles=new Map,this.handleBranchChange=()=>{this.syncStop()},this.handleFocusIn=e=>{let t=this.stopOf(e);!t||t.row===this.stop?.row&&t.cell===this.stop?.cell||(this.stop=t,this.stopIndex=this.visibleRows.indexOf(t.row),this.applyStop())},this.handleKeydown=e=>{if(e.defaultPrevented||e.altKey)return;let t=this.stopOf(e);if(!t)return;let{row:i,cell:n}=t,{shiftKey:o}=e,r=e.ctrlKey||e.metaKey,s=n!==null&&e.composedPath()[0]!==n,a=getComputedStyle(this).direction==="rtl",d=e.key==="ArrowRight"&&a?"ArrowLeft":e.key==="ArrowLeft"&&a?"ArrowRight":e.key,c=this.visibleRows,g=c.indexOf(i),p=n?i.cells.indexOf(n):-1,w=this.selection==="multiple",b=()=>e.preventDefault(),x=y=>y?{row:y,cell:n?y.cells[Math.min(p,y.cells.length-1)]??null:null}:null;if(!r&&(d==="ArrowDown"||d==="ArrowUp")){b();let y=c[g+(d==="ArrowDown"?1:-1)];if(!y)return;this.focusStop(x(y)),w&&o&&!n&&!y.disabled&&this.userSelect(y,()=>{y.selected=!0,this.anchorRow=y});return}if(!r&&!o&&d==="ArrowRight"){if(b(),n){let y=i.cells[p+1];y&&this.focusStop({row:i,cell:y})}else i.isParent&&!i.open?i[qt](!0):i.cells[0]&&this.focusStop({row:i,cell:i.cells[0]});return}if(!r&&!o&&d==="ArrowLeft"){if(b(),n)this.focusStop({row:i,cell:i.cells[p-1]??null});else if(i.isParent&&i.open)i[qt](!1);else{let y=this.parentOf(i);y&&this.focusStop({row:y,cell:null})}return}if(!r&&(d==="PageDown"||d==="PageUp")){b();let y=d==="PageDown"?1:-1,$=hi(c.length,()=>!1,g,y,this.pageSize(i));$!==g&&this.focusStop(x(c[$]));return}if(d==="Home"||d==="End"){b();let y=d==="Home";if(n&&!r){let H=i.cells;this.focusStop({row:i,cell:y?H[0]:H[H.length-1]});return}let $=y?c[0]:c[c.length-1];w&&r&&o&&!n&&$&&this.userSelect(i,()=>{this.selectRange(i,$),this.anchorRow=i}),this.focusStop(x($));return}if(!s){if(d==="Enter"&&!r){b(),this.activate(i,n);return}if(d===" "&&!r){b(),this.spaceSelect(i,o,n!==null);return}if(w&&r&&!o&&d.toLowerCase()==="a"){b();let y=this.rows.filter(H=>!H.disabled),$=y.length>0&&y.every(H=>H.selected);this.userSelect(i,()=>{for(let H of y)H.selected=!$})}}},this.handleClick=e=>{let t=this.stopOf(e);if(!t)return;let{row:i,cell:n}=t,o=e.composedPath();if(o.some(s=>s instanceof HTMLElement&&s.getAttribute("part")==="toggle")){i[qt](!i.open);return}if(n){let s=this.widgetsIn(n);if(o.some(d=>d instanceof HTMLElement&&s.includes(d)))return;let a=this.targetOf({row:i,cell:n});o.includes(a)||this.focusStop({row:i,cell:n})}let r=this.selection==="multiple";if(this.selection==="single")this.userSelect(i,()=>this.selectOnly(i));else if(r&&e.shiftKey&&this.anchorRow){let s=this.anchorRow;this.userSelect(i,()=>this.selectRange(s,i))}else r&&this.userSelect(i,()=>this.toggleSelected(i))},this.handleRowSelected=e=>{if(this.selection!=="single")return;let t=e.target;for(let i of this.rows)i!==t&&i.selected&&(i.selected=!1)},gd(this.internals),this.addEventListener(Hr,this.handleRowSelected),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("click",this.handleClick),this.addEventListener("focusin",this.handleFocusIn),this.addEventListener("minnow-open",this.handleBranchChange),this.addEventListener("minnow-close",this.handleBranchChange)}widgetsIn(e){let t=[],i=n=>{for(let o of n.children){if(!(o instanceof HTMLElement))continue;let r=this.ownTabindex.has(o)?this.ownTabindex.get(o):o.getAttribute("tabindex");(vt(o)||o.shadowRoot?.delegatesFocus===!0||r!=null&&Number(r)>=0||o.matches(yd))&&!o.matches(":disabled")?t.push(o):i(o)}};return i(e),t}targetOf(e){if(!e.cell)return e.row;let t=this.widgetsIn(e.cell);if(t.length!==1)return e.cell;let i=t[0];return(vt(i)?this.handleOf(i).stops?.()[0]:void 0)??i}handleOf(e){let t=this.handles.get(e);return t||(t=vt(e)?e[J]({orientation:"horizontal"}):{},this.handles.set(e,t)),t}setWidgetTabbable(e,t){if(vt(e)){let n=this.handleOf(e);if(n.setStop){n.setStop(t);return}}this.ownTabindex.has(e)||this.ownTabindex.set(e,e.getAttribute("tabindex"));let i=this.ownTabindex.get(e)??null;t?i===null?e.removeAttribute("tabindex"):e.setAttribute("tabindex",i):e.getAttribute("tabindex")!=="-1"&&e.setAttribute("tabindex","-1")}releaseWidgets(e){for(let[t,i]of this.ownTabindex)e.has(t)||(this.ownTabindex.delete(t),i===null?t.removeAttribute("tabindex"):t.setAttribute("tabindex",i));for(let[t,i]of this.handles)e.has(t)||(this.handles.delete(t),i.leave?.())}syncStop(){let e=this.visibleRows,t=this.stop,i=t!==null&&!e.includes(t.row);if(t&&t.cell&&t.cell.parentElement!==t.row&&(t={row:t.row,cell:null}),!t||i){let n=null;if(t&&i&&this.contains(t.row)){for(let o=t.row.parentElement;o instanceof L;o=o.parentElement)if(e.includes(o)){n=o;break}}n??=i?e[Math.min(this.stopIndex,e.length-1)]??null:e.find(o=>o.selected)??e[0]??null,t=n?{row:n,cell:null}:null}this.stop=t,this.stopIndex=t?e.indexOf(t.row):0,this.applyStop(),i&&t&&(document.activeElement===document.body||!document.activeElement)&&this.targetOf(t).focus()}applyStop(){let e=this.stop,t=new Set;for(let i of this.rows){i[Kr](e!==null&&e.row===i&&e.cell===null);let n=e!==null&&e.row===i;for(let o of i.cells){let r=this.widgetsIn(o),s=r.length===1?null:e?.cell===o?"0":n&&r.length>1?null:"-1";s===null?o.removeAttribute("tabindex"):o.getAttribute("tabindex")!==s&&o.setAttribute("tabindex",s);for(let a of r)t.add(a),this.setWidgetTabbable(a,n)}}this.releaseWidgets(t)}focusStop(e){e&&(this.stop=e,this.stopIndex=this.visibleRows.indexOf(e.row),this.applyStop(),this.targetOf(e).focus())}stopOf(e){let t=e.composedPath(),i=t.find(o=>o instanceof L);if(!i||i.isHeader||!this.contains(i))return null;let n=t.find(o=>o instanceof _t)??null;return{row:i,cell:n&&n.parentElement===i?n:null}}parentOf(e){let t=e.parentElement;return t instanceof L?t:null}userSelect(e,t){let i=this.rows.map(n=>n.selected).join();t(),this.rows.map(n=>n.selected).join()!==i&&fd(this,e)}selectOnly(e){if(!e.disabled){for(let t of this.rows)t!==e&&t.selected&&(t.selected=!1);e.selected=!0,this.anchorRow=e}}toggleSelected(e){e.disabled||(e.selected=!e.selected,e.selected&&(this.anchorRow=e))}selectRange(e,t){let i=this.visibleRows,n=i.indexOf(e),o=i.indexOf(t);if(!(n<0||o<0))for(let r of i.slice(Math.min(n,o),Math.max(n,o)+1))r.disabled||(r.selected=!0)}spaceSelect(e,t,i){if(this.selection==="single")this.userSelect(e,()=>this.selectOnly(e));else if(this.selection==="multiple"&&t&&i)this.userSelect(e,()=>{e.disabled||(e.selected=!0,this.anchorRow=e)});else if(this.selection==="multiple"&&t){let n=this.visibleRows,o=this.anchorRow&&n.includes(this.anchorRow)?this.anchorRow:e;this.userSelect(e,()=>this.selectRange(o,e))}else this.selection==="multiple"&&this.userSelect(e,()=>this.toggleSelected(e))}activate(e,t){if(e.isParent){e[qt](!e.open);return}e.disabled||(this.selection==="single"&&this.userSelect(e,()=>this.selectOnly(e)),wd(this,e,t))}pageSize(e){let t=this.shadowRoot?.querySelector('[part="base"]'),i=t&&t.scrollHeight>t.clientHeight?t.clientHeight:window.innerHeight,n=e.rowElement?.getBoundingClientRect().height||1;return Math.max(1,Math.floor(i/n)-1)}syncName(){let e=this.labelledby,t=this.getRootNode(),i=e?t.getElementById?.(e):null;if(i){this.internals.ariaLabel=null;let n=this.internals.ariaLabelledByElements??[];(n.length!==1||n[0]!==i)&&(this.internals.ariaLabelledByElements=[i])}else this.internals.ariaLabelledByElements=null,this.internals.ariaLabel=this.label??null;this.internals.ariaMultiSelectable=this.selection==="multiple"?"true":null}syncRows(){let e=this.selection!=="none",t=(i,n)=>{let o=[...i.children].filter(a=>a instanceof L),r=o.find(a=>a.isHeader);r?.[an](null);let s=o.filter(a=>a!==r);s.forEach((a,d)=>{a[an]({level:n,posInSet:d+1,setSize:s.length,selectable:e}),t(a,n+1)})};if(t(this,1),this.selection==="single")for(let i of this.selectedRows.slice(0,-1))i.selected=!1}get rows(){return Ro(this,!1)}get visibleRows(){return Ro(this,!0)}get selectedRows(){return this.rows.filter(e=>e.selected)}expandAll(){for(let e of this.rows)e.isParent&&e.show()}collapseAll(){for(let e of this.rows)e.hide()}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.observer.observe(this,{childList:!0,subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),this.releaseWidgets(new Set)}get columnCount(){let e=[...this.children].find(t=>t instanceof L);return Math.max(1,e instanceof L?e.cells.length:1)}updated(){this.syncName(),this.syncRows(),this.syncStop()}render(){return u`<div part="base" style="--_columns: repeat(${this.columnCount}, auto)">
      <slot></slot>
    </div>`}};Ri([l()],zt.prototype,"label",void 0);Ri([l()],zt.prototype,"labelledby",void 0);Ri([l({reflect:!0})],zt.prototype,"selection",null);zt=Ri([f("minnow-treegrid")],zt);var kd=v`
  :host {
    display: inline;
    --_color: var(--minnow-link-color, var(--minnow-color-link));
    --_color-visited: var(--minnow-link-color-visited, var(--minnow-color-link-visited));
    --_color-hover: var(--minnow-link-color-hover, var(--minnow-color-link));
    --_color-current: var(--minnow-link-color-current, var(--minnow-color-text));
    --_thickness: var(--minnow-link-underline-thickness, var(--minnow-border-width));
    --_thickness-hover: var(
      --minnow-link-underline-thickness-hover,
      var(--minnow-focus-ring-width)
    );
    --_offset: var(--minnow-link-underline-offset, var(--minnow-space-1));
    --_ring-color: var(--minnow-link-focus-ring-color, var(--minnow-focus-ring-color));
    --_ring-width: var(--minnow-link-focus-ring-width, var(--minnow-focus-ring-width));
    --_ring-offset: var(--minnow-link-focus-ring-offset, var(--minnow-focus-ring-offset));
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: inline;
  }

  ::slotted(a) {
    color: var(--_color);
    text-decoration-line: underline;
    text-decoration-thickness: var(--_thickness);
    text-underline-offset: var(--_offset);
    border-radius: var(--minnow-radius-sm);
  }

  ::slotted(a:visited) {
    color: var(--_color-visited);
  }

  @media (hover: hover) {
    ::slotted(a:hover) {
      color: var(--_color-hover);
      text-decoration-thickness: var(--_thickness-hover);
    }
  }

  ::slotted(a[aria-current]) {
    color: var(--_color-current);
    font-weight: var(--minnow-font-weight-strong);
  }

  ::slotted(a:focus-visible) {
    outline-style: solid;
    outline-width: var(--_ring-width);
    outline-color: var(--_ring-color);
    outline-offset: var(--_ring-offset);
  }

  /* System colors are set only as token values (CLAUDE.md section 4). The current link keeps the
     link color here: weight and aria-current mark it, so it still reads as a link. */
  @media (forced-colors: active) {
    :host {
      --minnow-link-color: LinkText;
      --minnow-link-color-visited: VisitedText;
      --minnow-link-color-hover: LinkText;
      --minnow-link-color-current: LinkText;
      --minnow-link-focus-ring-color: CanvasText;
    }
  }
`,ht=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},_d=new Set(["page","step","location","date","time","true"]);function zd(e,t){let i=[],n=(e.getAttribute("target")??"").trim().toLowerCase();return n!==""&&!["_self","_parent","_top"].includes(n)&&i.push("new-tab"),t&&i.push("external"),e.hasAttribute("download")&&i.push("download"),i}function Cd(e){if(!e.hasAttribute("href"))return!1;let t;try{t=new URL(e.href)}catch{return!1}let i=n=>n.length>1?n.replace(/\/$/,""):n;return t.origin===location.origin&&i(t.pathname)===i(location.pathname)}var Gr="http://www.w3.org/2000/svg";function Sd(e){return{"new-tab":["M9 2.5h4.5V7","M13.5 2.5 7.5 8.5","M11.5 9.5v3a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3"],external:["M4.5 11.5l7-7","M5.5 4.5h6v6"],download:["M8 2.5v8","M4.5 7 8 10.5 11.5 7","M2.5 13.5h11"]}[e].map(t=>{let i=document.createElementNS(Gr,"path");return i.setAttribute("d",t),i})}function $d(){let e=document.createElement("span");e.dataset.minnowLinkHint="",e.style.whiteSpace="nowrap";let t=document.createElementNS(Gr,"svg");t.setAttribute("aria-hidden","true"),t.setAttribute("focusable","false"),t.setAttribute("viewBox","0 0 16 16"),t.setAttribute("fill","none"),t.setAttribute("stroke","currentColor"),t.setAttribute("stroke-width","1.5"),t.setAttribute("stroke-linecap","round"),t.setAttribute("stroke-linejoin","round"),Object.assign(t.style,{display:"inline-block",inlineSize:"var(--minnow-link-icon-size, var(--minnow-size-icon-inline))",blockSize:"var(--minnow-link-icon-size, var(--minnow-size-icon-inline))",marginInlineStart:"var(--minnow-link-icon-gap, var(--minnow-space-icon-inline))"});let i=document.createElement("span");return i.dataset.minnowLinkHintText="",Object.assign(i.style,{position:"absolute",inlineSize:"1px",blockSize:"1px",margin:"-1px",padding:"0",border:"0",overflow:"hidden",clipPath:"inset(50%)",whiteSpace:"nowrap"}),e.append(t,i),e}var Lo={noLink:!1};function Td(e){Lo.noLink||(Lo.noLink=!0,console.warn("<minnow-link> needs exactly one <a href> child; it adds nothing to anything else.",e))}var $e=class extends m{constructor(){super(...arguments),this.external=!1,this.localize=new A(this),this.written=null,this.wroteCurrent=!1,this.observer=new MutationObserver(()=>this.sync()),this.handleLocation=()=>this.sync()}static{this.styles=kd}get link(){let e=[...this.children].filter(t=>t instanceof HTMLAnchorElement);return e.length===1?e[0]:null}checkCurrent(){this.sync()}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["href","target","download","aria-current"]}),window.addEventListener("popstate",this.handleLocation),window.addEventListener("hashchange",this.handleLocation),this.sync()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),window.removeEventListener("popstate",this.handleLocation),window.removeEventListener("hashchange",this.handleLocation),this.release()}updated(){this.sync()}sync(){let e=this.link;if(e!==this.written&&this.release(),!e){this.isConnected&&this.children.length>0&&Td(this);return}this.written=e,this.syncCurrent(e),this.syncHint(e),this.observer.takeRecords()}syncCurrent(e){let t=this.current==="auto"?Cd(e)?"page":null:this.current&&_d.has(this.current)?this.current:null;t?(e.getAttribute("aria-current")!==t&&e.setAttribute("aria-current",t),this.wroteCurrent=!0):this.wroteCurrent&&(e.removeAttribute("aria-current"),this.wroteCurrent=!1)}syncHint(e){let t=zd(e,this.external),i=t.map(c=>c==="new-tab"?this.newTabLabel??this.localize.term("opensInNewTab"):c==="external"?this.externalLabel??this.localize.term("externalSite"):this.fileInfo?`${this.downloadLabel??this.localize.term("download")} (${this.fileInfo})`:this.downloadLabel??this.localize.term("download")),n=e.querySelector(":scope > [data-minnow-link-hint]");if(i.length===0){n?.remove();return}n||(n=$d()),(n!==e.lastElementChild||e.lastChild!==n)&&e.append(n);let o=t.includes("download")?"download":t.includes("external")?"external":"new-tab",r=n.querySelector("svg");r.dataset.icon!==o&&(r.dataset.icon=o,r.replaceChildren(...Sd(o)));let s=o!=="download"&&getComputedStyle(e).direction==="rtl"?"scaleX(-1)":"";r.style.transform!==s&&(r.style.transform=s);let a=n.querySelector("[data-minnow-link-hint-text]"),d=` ${i.join(" ")}`;a.textContent!==d&&(a.textContent=d)}release(){let e=this.written;e&&(e.querySelector(":scope > [data-minnow-link-hint]")?.remove(),this.wroteCurrent&&e.removeAttribute("aria-current"),this.wroteCurrent=!1,this.written=null)}render(){return u`<span part="base"><slot></slot></span>`}};ht([l({reflect:!0})],$e.prototype,"current",void 0);ht([l({type:Boolean,reflect:!0})],$e.prototype,"external",void 0);ht([l({attribute:"file-info"})],$e.prototype,"fileInfo",void 0);ht([l({attribute:"new-tab-label"})],$e.prototype,"newTabLabel",void 0);ht([l({attribute:"external-label"})],$e.prototype,"externalLabel",void 0);ht([l({attribute:"download-label"})],$e.prototype,"downloadLabel",void 0);$e=ht([f("minnow-link")],$e);var Do=(e,t,i)=>{let n=new Map;for(let o=t;o<=i;o++)n.set(e[o],o);return n},Ed=yn(class extends xn{constructor(e){if(super(e),e.type!==De.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let n;i===void 0?i=t:t!==void 0&&(n=t);let o=[],r=[],s=0;for(let a of e)o[s]=n?n(a,s):s,r[s]=i(a,s),s++;return{values:r,keys:o}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,n]){let o=Ts(e),{values:r,keys:s}=this.dt(t,i,n);if(!Array.isArray(o))return this.ut=s,r;let a=this.ut??=[],d=[],c,g,p=0,w=o.length-1,b=0,x=r.length-1;for(;p<=w&&b<=x;)if(o[p]===null)p++;else if(o[w]===null)w--;else if(a[p]===s[b])d[b]=He(o[p],r[b]),p++,b++;else if(a[w]===s[x])d[x]=He(o[w],r[x]),w--,x--;else if(a[p]===s[x])d[x]=He(o[p],r[x]),Rt(e,d[x+1],o[p]),p++,x--;else if(a[w]===s[b])d[b]=He(o[w],r[b]),Rt(e,o[p],o[w]),w--,b++;else if(c===void 0&&(c=Do(s,b,x),g=Do(a,p,w)),c.has(a[p]))if(c.has(a[w])){let y=g.get(s[b]),$=y!==void 0?o[y]:null;if($===null){let H=Rt(e,o[p]);He(H,r[b]),d[b]=H}else d[b]=He($,r[b]),Rt(e,o[p],$),o[y]=null;b++}else Ii(o[w]),w--;else Ii(o[p]),p++;for(;b<=x;){let y=Rt(e,d[x+1]);He(y,r[b]),d[b++]=y}for(;p<=w;){let y=o[p++];y!==null&&Ii(y)}return this.ut=s,lr(e,d),G}}),Ad=v`
  :host {
    display: block;
    container: minnow-file-upload / inline-size;
    /* Inline-size containment gives the host no width of its own, so a shrink-to-fit parent
       (a centred flex column) made it 0px wide: keep a minimum, capped by the container. */
    min-inline-size: min(
      var(--minnow-file-upload-min-inline-size, var(--minnow-size-file-upload)),
      100%
    );
    --_gap: var(--minnow-file-upload-gap, var(--minnow-space-2));
    --_fg: var(--minnow-color-text);
    --_hint-fg: var(--minnow-color-text-subtle);
    --_error-fg: var(--minnow-color-danger-fg);
    --_error-icon: var(--minnow-color-danger-border);
    --_fg-disabled: var(--minnow-color-disabled-fg);
    --_zone-bg: var(--minnow-file-upload-zone-bg, var(--minnow-color-surface));
    --_zone-bg-dragover: var(
      --minnow-file-upload-zone-bg-dragover,
      var(--minnow-color-selected-bg)
    );
    --_zone-bg-disabled: var(--minnow-color-disabled-bg);
    --_zone-border-color: var(--minnow-file-upload-zone-border-color, var(--minnow-color-border));
    --_zone-border-color-hover: var(
      --minnow-file-upload-zone-border-color-hover,
      var(--minnow-color-action-bg)
    );
    --_zone-border-color-dragover: var(
      --minnow-file-upload-zone-border-color-dragover,
      var(--minnow-color-action-bg)
    );
    --_zone-border-color-invalid: var(--minnow-color-danger-border);
    --_zone-border-color-disabled: var(--minnow-color-border-subtle);
    --_zone-border-width: var(--minnow-file-upload-zone-border-width, var(--minnow-border-width));
    --_zone-border-width-strong: var(--minnow-border-width-strong);
    --_zone-border-style: var(--minnow-file-upload-zone-border-style, solid);
    --_zone-radius: var(--minnow-file-upload-zone-radius, var(--minnow-radius-box));
    --_zone-padding-block: var(--minnow-file-upload-zone-padding-block, var(--minnow-space-4));
    --_zone-padding-inline: var(--minnow-file-upload-zone-padding-inline, var(--minnow-space-4));
    --_inner-gap: var(--minnow-space-3);
    --_icon-bg: var(--minnow-file-upload-icon-bg, var(--minnow-color-selected-bg));
    --_icon-color: var(--minnow-file-upload-icon-color, var(--minnow-color-selected-fg));
    --_icon-tile-size: var(--minnow-file-upload-icon-tile-size, var(--minnow-size-control-min));
    --_icon-size: var(--minnow-file-upload-icon-size, var(--minnow-scale-size-24));
    --_drop-text-color: var(--minnow-file-upload-drop-text-color, var(--minnow-color-text));
    --_drop-text-color-dragover: var(
      --minnow-file-upload-drop-text-color-dragover,
      var(--minnow-color-selected-fg)
    );
    --_divider: var(--minnow-file-upload-item-divider-color, var(--minnow-color-border-subtle));
    --_item-padding-block: var(--minnow-file-upload-item-padding-block, var(--minnow-space-2));
    --_item-padding-inline: var(--minnow-file-upload-item-padding-inline, var(--minnow-space-4));
    --_type-bg: var(--minnow-file-upload-type-bg, var(--minnow-color-surface-raised));
    --_type-color: var(--minnow-file-upload-type-color, var(--minnow-color-text-subtle));
    --_type-tile-size: var(--minnow-size-control-sm);
    --_size-color: var(--minnow-file-upload-file-size-color, var(--minnow-color-text-subtle));
    --_rejection-bg: var(--minnow-file-upload-rejection-bg, var(--minnow-color-danger-bg));
    --_remove-size: var(--minnow-size-control-xs);
    --_remove-bg-hover: var(--minnow-color-surface-hover);
    --_small-icon-size: var(--minnow-scale-size-16);
    --_tile-edge: transparent;
    --_ring-color: var(--minnow-focus-ring-color);
    --_ring-width: var(--minnow-focus-ring-width);
    --_ring-offset: var(--minnow-focus-ring-offset);
    --_ring-gap: var(--minnow-color-surface);
    --_duration: var(--minnow-motion-duration-short);
    --_easing: var(--minnow-motion-easing);
    color: var(--_fg);
  }

  :host([hidden]) {
    display: none;
  }

  [hidden] {
    display: none !important;
  }

  [part='base'] {
    display: flex;
    flex-direction: column;
    gap: var(--_gap);
  }

  [part='label'] {
    align-self: start;
    font-weight: var(--minnow-font-weight-medium);
  }

  /* hide-label keeps the label as the trigger's name, and the status region is read, not seen.
     1px is part of the visually-hidden technique, not a theme value (as Copy Button's status). */
  :host([hide-label]) [part='label'],
  [part='status'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* Padding and gaps are grid tracks: [pad] icon [gap] text/hint [gap] button [pad]. */
  [part='drop-zone'] {
    --_strong-extra: calc(var(--_zone-border-width-strong) - var(--_zone-border-width));
    display: grid;
    grid-template-columns:
      var(--_zone-padding-inline) auto var(--_inner-gap) minmax(0, 1fr) var(--_inner-gap)
      auto var(--_zone-padding-inline);
    grid-template-rows: var(--_zone-padding-block) auto auto var(--_zone-padding-block) auto auto;
    grid-template-areas:
      '. . . . . . .'
      '. icon . text . button .'
      '. icon . hint . button .'
      '. . . . . . .'
      'list list list list list list list'
      'rejections rejections rejections rejections rejections rejections rejections';
    overflow: hidden;
    border-width: var(--_zone-border-width);
    border-style: var(--_zone-border-style);
    border-color: var(--_zone-border-color);
    border-radius: var(--_zone-radius);
    /* The strong states thicken the edge with an outline just inside the border, so nothing
       moves (and no layout change is animated). */
    outline: var(--_strong-extra) solid transparent;
    outline-offset: calc(-1 * var(--_zone-border-width-strong));
    background-color: var(--_zone-bg);
    cursor: pointer;
    transition-property: background-color, border-color, outline-color;
    transition-duration: var(--_duration);
    transition-timing-function: var(--_easing);
  }

  @container minnow-file-upload (inline-size < 30rem) {
    [part='drop-zone'] {
      grid-template-columns:
        var(--_zone-padding-inline) auto var(--_inner-gap) minmax(0, 1fr)
        var(--_zone-padding-inline);
      grid-template-rows:
        var(--_zone-padding-block) auto auto var(--_inner-gap) auto var(--_zone-padding-block)
        auto auto;
      grid-template-areas:
        '. . . . .'
        '. icon . text .'
        '. icon . hint .'
        '. . . . .'
        '. button button button .'
        '. . . . .'
        'list list list list list'
        'rejections rejections rejections rejections rejections';
    }

    [part='button'] {
      justify-self: stretch;
      white-space: normal;
    }
  }

  @media (hover: hover) {
    :host(:not(:state(disabled)):not(:state(dragover))) [part='drop-zone']:hover {
      border-color: var(--_zone-border-color-hover);
    }
  }

  :host(:state(user-invalid)) [part='drop-zone'] {
    border-color: var(--_zone-border-color-invalid);
    outline-color: var(--_zone-border-color-invalid);
  }

  :host(:state(dragover)) [part='drop-zone'] {
    border-color: var(--_zone-border-color-dragover);
    outline-color: var(--_zone-border-color-dragover);
    background-color: var(--_zone-bg-dragover);
  }

  :host(:state(disabled)) [part='drop-zone'] {
    border-color: var(--_zone-border-color-disabled);
    outline-color: transparent;
    background-color: var(--_zone-bg-disabled);
    cursor: default;
  }

  [part='icon'] {
    grid-area: icon;
    align-self: center;
    display: grid;
    place-items: center;
    inline-size: var(--_icon-tile-size);
    block-size: var(--_icon-tile-size);
    border-radius: var(--_zone-radius);
    outline: var(--minnow-border-width) solid var(--_tile-edge);
    outline-offset: calc(-1 * var(--minnow-border-width));
    background-color: var(--_icon-bg);
    color: var(--_icon-color);
    transition-property: background-color;
    transition-duration: var(--_duration);
    transition-timing-function: var(--_easing);
  }

  [part='icon'] svg {
    display: block;
    inline-size: var(--_icon-size);
    block-size: var(--_icon-size);
  }

  :host(:state(dragover)) [part='icon'] {
    background-color: var(--_zone-bg);
  }

  [part='drop-text'] {
    grid-area: text;
    align-self: end;
    color: var(--_drop-text-color);
    font-weight: var(--minnow-type-label-md-font-weight);
    line-height: var(--minnow-type-label-md-line-height);
    overflow-wrap: anywhere;
  }

  /* With no hint, the status line takes both rows and centres on the icon. */
  [part='drop-zone']:has([part='hint'][hidden]) [part='drop-text'] {
    grid-row: 2 / 4;
    align-self: center;
  }

  :host(:state(dragover)) [part='drop-text'] {
    color: var(--_drop-text-color-dragover);
  }

  /* On touch the empty status line says "No files chosen" instead of the drop text. */
  .coarse {
    display: none;
  }

  @media (pointer: coarse) {
    .fine {
      display: none;
    }

    .coarse {
      display: inline;
    }
  }

  [part='hint'] {
    grid-area: hint;
    align-self: start;
    color: var(--_hint-fg);
    font-size: var(--minnow-file-upload-hint-font-size, var(--minnow-type-body-sm-font-size));
    line-height: var(--minnow-file-upload-hint-line-height, var(--minnow-type-body-sm-line-height));
    font-weight: var(--minnow-file-upload-hint-font-weight, var(--minnow-type-body-sm-font-weight));
    letter-spacing: var(
      --minnow-file-upload-hint-letter-spacing,
      var(--minnow-type-body-sm-letter-spacing)
    );
  }

  /* "Choose files": Button's primary variant, through Button's tokens. */
  [part='button'] {
    grid-area: button;
    align-self: center;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--minnow-button-gap, var(--minnow-space-2));
    box-sizing: border-box;
    min-inline-size: var(--minnow-button-min-size, var(--minnow-size-control-min));
    min-block-size: var(--minnow-button-min-size, var(--minnow-size-control-min));
    margin: var(--minnow-space-0);
    padding-block: var(--minnow-button-padding-block, var(--minnow-space-1));
    padding-inline: var(--minnow-button-padding-inline, var(--minnow-space-4));
    border-width: var(--minnow-button-border-width, var(--minnow-border-width));
    border-style: solid;
    border-color: var(--minnow-button-border-color, transparent);
    border-radius: var(--minnow-button-radius, var(--minnow-radius-button));
    background-color: var(--minnow-button-bg, var(--minnow-color-action-bg));
    box-shadow: var(--minnow-button-shadow, none);
    color: var(--minnow-button-fg, var(--minnow-color-action-fg));
    font: inherit;
    font-size: var(--minnow-button-font-size, inherit);
    line-height: var(--minnow-button-line-height, var(--minnow-type-label-md-line-height));
    font-weight: var(--minnow-button-font-weight, var(--minnow-font-weight-medium));
    letter-spacing: inherit;
    text-align: center;
    white-space: nowrap;
    cursor: pointer;
    transition-property: background-color, border-color, color, box-shadow;
    transition-duration: var(--_duration);
    transition-timing-function: var(--_easing);
  }

  @media (hover: hover) {
    [part='button']:not(:disabled):hover {
      background-color: var(--minnow-button-bg-hover, var(--minnow-color-action-bg-hover));
    }
  }

  [part='button']:not(:disabled):active {
    background-color: var(--minnow-button-bg-active, var(--minnow-color-action-bg-pressed));
    box-shadow: var(--minnow-button-shadow-active, none);
  }

  [part='button']:disabled {
    background-color: var(--minnow-button-bg-disabled, var(--minnow-color-disabled-bg));
    color: var(--minnow-button-fg-disabled, var(--minnow-color-disabled-fg));
    box-shadow: none;
    cursor: not-allowed;
  }

  /* Replaced only where a ring is drawn (CLAUDE.md 3.5). */
  [part='button']:focus-visible,
  [part='remove']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-button-focus-ring-width, var(--_ring-width));
    outline-color: var(--minnow-button-focus-ring-color, var(--_ring-color));
    outline-offset: var(--minnow-button-focus-ring-offset, var(--_ring-offset));
    box-shadow: 0 0 0 var(--_ring-offset) var(--_ring-gap);
  }

  [part='button']:focus:not(:focus-visible),
  [part='remove']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /* role="list" in the markup keeps these lists in Safari, which drops list semantics from a
     list without markers (utilities.spec.md, reset lists). */
  [part='list'],
  [part='rejections'] {
    margin: var(--minnow-space-0);
    padding: var(--minnow-space-0);
    list-style: none;
    cursor: auto;
  }

  [part='list'] {
    grid-area: list;
  }

  [part='rejections'] {
    grid-area: rejections;
  }

  [part='item'],
  [part='rejections'] > li {
    display: grid;
    align-items: center;
    column-gap: var(--_inner-gap);
    box-sizing: border-box;
    min-block-size: var(--minnow-size-control-min);
    padding-block: var(--_item-padding-block);
    padding-inline: var(--_item-padding-inline);
    border-block-start: var(--minnow-border-width) solid var(--_divider);
  }

  [part='item'] {
    grid-template-columns: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'type name remove'
      'type size remove';
  }

  [part='file-type'] {
    grid-area: type;
    display: grid;
    place-items: center;
    box-sizing: border-box;
    min-inline-size: var(--_type-tile-size);
    min-block-size: var(--_type-tile-size);
    padding-inline: var(--minnow-space-1);
    border-radius: var(--minnow-radius-md);
    outline: var(--minnow-border-width) solid var(--_tile-edge);
    outline-offset: calc(-1 * var(--minnow-border-width));
    background-color: var(--_type-bg);
    color: var(--_type-color);
    font-size: var(--minnow-type-caption-font-size);
    line-height: var(--minnow-type-caption-line-height);
    font-weight: var(--minnow-font-weight-strong);
    letter-spacing: var(--minnow-type-caption-letter-spacing);
  }

  [part='file-name'] {
    grid-area: name;
    overflow-wrap: anywhere;
  }

  [part='file-size'] {
    grid-area: size;
    color: var(--_size-color);
    font-size: var(--minnow-file-upload-file-size-font-size, var(--minnow-type-caption-font-size));
    line-height: var(
      --minnow-file-upload-file-size-line-height,
      var(--minnow-type-caption-line-height)
    );
    font-weight: var(
      --minnow-file-upload-file-size-font-weight,
      var(--minnow-type-caption-font-weight)
    );
    letter-spacing: var(
      --minnow-file-upload-file-size-letter-spacing,
      var(--minnow-type-caption-letter-spacing)
    );
  }

  [part='remove'] {
    grid-area: remove;
    display: grid;
    place-items: center;
    inline-size: var(--_remove-size);
    block-size: var(--_remove-size);
    margin: var(--minnow-space-0);
    padding: var(--minnow-space-0);
    border: none;
    border-radius: var(--minnow-radius-md);
    background: none;
    color: var(--_hint-fg);
    cursor: pointer;
    transition-property: background-color, color;
    transition-duration: var(--_duration);
    transition-timing-function: var(--_easing);
  }

  [part='remove'] svg,
  [part='error-icon'] svg,
  .rejection-icon svg {
    display: block;
    inline-size: var(--_small-icon-size);
    block-size: var(--_small-icon-size);
  }

  @media (hover: hover) {
    [part='remove']:not(:disabled):hover {
      background-color: var(--_remove-bg-hover);
      color: var(--_fg);
    }
  }

  [part='remove']:disabled {
    cursor: default;
  }

  /* Rejections and the error: body-sm through the error tokens, an icon on the first line. */
  [part='rejections'] > li,
  [part='error'] {
    color: var(--_error-fg);
    font-size: var(--minnow-file-upload-error-font-size, var(--minnow-type-body-sm-font-size));
    line-height: var(
      --minnow-file-upload-error-line-height,
      var(--minnow-type-body-sm-line-height)
    );
    font-weight: var(
      --minnow-file-upload-error-font-weight,
      var(--minnow-type-body-sm-font-weight)
    );
    letter-spacing: var(
      --minnow-file-upload-error-letter-spacing,
      var(--minnow-type-body-sm-letter-spacing)
    );
    overflow-wrap: anywhere;
  }

  [part='rejections'] > li {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: start;
    column-gap: var(--minnow-space-1);
    background-color: var(--_rejection-bg);
  }

  [part='error'] {
    display: flex;
    align-items: start;
    gap: var(--minnow-space-1);
  }

  [part='error-icon'],
  .rejection-icon {
    display: inline-flex;
    flex: none;
    margin-block-start: calc((1lh - var(--_small-icon-size)) / 2);
    color: var(--_error-icon);
  }

  :host(:state(disabled)) [part='label'],
  :host(:state(disabled)) [part='drop-text'],
  :host(:state(disabled)) [part='hint'],
  :host(:state(disabled)) [part='icon'],
  :host(:state(disabled)) [part='file-name'],
  :host(:state(disabled)) [part='file-size'],
  :host(:state(disabled)) [part='file-type'],
  :host(:state(disabled)) [part='remove'] {
    color: var(--_fg-disabled);
  }

  @media (forced-colors: active) {
    :host {
      --_fg: CanvasText;
      --_hint-fg: CanvasText;
      --_error-fg: CanvasText;
      --_error-icon: CanvasText;
      --_fg-disabled: GrayText;
      --_zone-bg: Canvas;
      --_zone-bg-dragover: Canvas;
      --_zone-bg-disabled: Canvas;
      --_zone-border-color: ButtonText;
      --_zone-border-color-hover: Highlight;
      --_zone-border-color-dragover: Highlight;
      --_zone-border-color-invalid: CanvasText;
      --_zone-border-color-disabled: GrayText;
      --_icon-bg: Canvas;
      --_icon-color: CanvasText;
      --_drop-text-color: CanvasText;
      --_drop-text-color-dragover: CanvasText;
      --_divider: CanvasText;
      --_type-bg: Canvas;
      --_type-color: CanvasText;
      --_size-color: CanvasText;
      --_rejection-bg: Canvas;
      --_remove-bg-hover: Canvas;
      --_tile-edge: CanvasText;
      --_ring-color: Highlight;
      --_ring-gap: Canvas;
      --minnow-button-border-color: ButtonBorder;
      --minnow-button-fg-disabled: GrayText;
    }

    [part='button'],
    [part='remove'],
    [part='button']:focus-visible,
    [part='remove']:focus-visible {
      box-shadow: none;
    }
  }
`,ee=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},Od=["type","size","count"],Wr={fromAttribute(e){if(e===null)return;let t=Number(e);return Number.isFinite(t)&&t>0?t:void 0}},Rd={fromAttribute:e=>e==="user"||e==="environment"?e:void 0,toAttribute:e=>e??null},Io=Symbol("minnow.fileUpload.statusTick");function Ld(e,t){let i=e.split(",").map(r=>r.trim().toLowerCase()).filter(Boolean);if(!i.length)return!0;let n=t.name.toLowerCase(),o=t.type.toLowerCase();return i.some(r=>r.startsWith(".")?n.endsWith(r):o?r.endsWith("/*")?o.startsWith(r.slice(0,-1)):o===r:!1)}var Dd=(e,t)=>e.name===t.name&&e.size===t.size&&e.lastModified===t.lastModified,Id=e=>{let t=new DataTransfer;for(let i of e)t.items.add(i);return t.files},oi=e=>[...e.dataTransfer?.types??[]].includes("Files"),Wi=()=>new DataTransfer().files,Pd=()=>new File([],"",{type:"application/octet-stream"}),Md=e=>{let t=e.lastIndexOf(".");return t>0&&t<e.length-1?e.slice(t+1).toUpperCase():""},Po=["byte","kilobyte","megabyte","gigabyte","terabyte"],Mo=(e,t)=>{let i=0,n=e;for(;n>=1e3&&i<Po.length-1;)n/=1e3,i+=1;return new Intl.NumberFormat(t,{style:"unit",unit:Po[i],unitDisplay:i===0?"long":"short",maximumFractionDigits:i===0?0:1}).format(n)},Fd=k`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4"/><path d="m7.5 8.5 4.5-4.5 4.5 4.5"/><path d="M4.5 14.5v3.25c0 1.24 1 2.25 2.25 2.25h10.5c1.24 0 2.25-1 2.25-2.25V14.5"/></svg>`,qd=k`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="m4.5 4.5 7 7"/><path d="m11.5 4.5-7 7"/></svg>`,F=class extends Sr(se(m)){constructor(){super(...arguments),this.chosen=Wi(),this.accept="",this.multiple=!1,this.maxFileSize=void 0,this.maxFiles=void 0,this.capture=void 0,this.localize=new A(this),this.rejections=[],this.statusText="",this.pendingStatus=null,this.statusFrame=0,this.dragging=!1,this.dragDepth=0,this.dragCount=void 0,this.focusAfterRender=null,this.forwardHostClick=e=>{yi(this,e,()=>this.describedControl)},this.handleButtonClick=e=>{Pe(e,()=>this.openPicker())},this.handleZoneClick=e=>{this.isDisabled||e.defaultPrevented||e.composedPath().some(t=>t instanceof Element&&(["a","button","input","select","textarea"].includes(t.localName)||t.getAttribute("part")==="list"))||(this.describedControl?.focus(),this.openPicker())},this.stopInnerEvent=e=>{e.stopPropagation()},this.handlePicked=e=>{e.stopPropagation();let t=[...e.target.files??[]];t.length&&this.addFiles(t,[])},this.handleCancel=e=>{e.stopPropagation(),this.dispatchEvent(new Event("cancel",{bubbles:!0}))},this.handleRemoveClick=e=>{let t=e.currentTarget,i=this.shadowRoot?.activeElement===t,n=[...this.renderRoot.querySelectorAll('[part="remove"]')].indexOf(t);Pe(e,()=>this.removeAt(n,i))},this.handleDragEnter=e=>{if(!oi(e)||(e.preventDefault(),this.dragDepth+=1,this.isDisabled||this.dragging))return;let t=[...e.dataTransfer?.items??[]].filter(i=>i.kind==="file");this.dragCount=t.length||void 0,this.dragging=!0},this.handleDragOver=e=>{oi(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=this.isDisabled?"none":"copy"))},this.handleDragLeave=e=>{oi(e)&&(this.dragDepth=Math.max(0,this.dragDepth-1),this.dragDepth===0&&this.endDrag())},this.handleDrop=e=>{if(!oi(e)||(e.preventDefault(),this.endDrag(),this.isDisabled||!e.dataTransfer))return;let t=[],i=[],n=[...e.dataTransfer.items].filter(o=>o.kind==="file");if(n.length)for(let o of n){let r=o.getAsFile();r&&(o.webkitGetAsEntry?.()?.isDirectory?i:t).push(r)}else t.push(...e.dataTransfer.files);(t.length||i.length)&&this.addFiles(t,i)}}static{this.styles=Ad}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}get files(){return this.chosen}set files(e){this.chosen=e,this.requestUpdate()}get value(){let e=this.chosen[0];return e?`C:\\fakepath\\${e.name}`:""}set value(e){e===""&&(this.files=Wi())}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.forwardHostClick,{capture:!0})}disconnectedCallback(){super.disconnectedCallback(),cancelAnimationFrame(this.statusFrame),this.pendingStatus=null,this.endDrag()}showPicker(){let e=this.validationTarget();if(!e)throw new DOMException("Not rendered yet","InvalidStateError");e.showPicker()}get describedControl(){return this.renderRoot.querySelector('[part="button"]')}[E](){return this.describedControl}extraDescription(){return[[this.renderRoot.querySelector("[data-selection]"),!0]]}formValue(){if(!this.name)return{value:null};let e=new FormData,t=this.chosen.length?[...this.chosen]:[Pd()];for(let i of t)e.append(this.name,i);return{value:e,state:null}}validationTarget(){let e=this.renderRoot.querySelector('[part="input"]');return e?(e.files!==this.chosen&&(e.files=this.chosen),e.required=this.required,e.disabled=this.isDisabled,e):null}validationAnchor(){return this.describedControl??this}formResetCallback(){super.formResetCallback(),this.rejections=[],this.files=Wi()}updated(e){if(super.updated(e),this.setCustomState("has-files",this.chosen.length>0),this.setCustomState("dragover",this.dragging),this.focusAfterRender!==null){let t=this.focusAfterRender;this.focusAfterRender=null,(this.renderRoot.querySelectorAll('[part="remove"]')[t]??this.describedControl)?.focus()}}[Io](){this.pendingStatus!==null&&(cancelAnimationFrame(this.statusFrame),this.statusText=this.pendingStatus,this.pendingStatus=null)}openPicker(){this.isDisabled||this.validationTarget()?.click()}removeAt(e,t){let i=this.chosen[e];if(this.isDisabled||!i)return;let n=[...this.chosen].filter((o,r)=>r!==e);t&&(this.focusAfterRender=n.length?Math.min(e,n.length-1):-1),this.rejections=[],this.commit(n),this.announce(this.statusOf({kind:"removed",name:i.name}))}addFiles(e,t){let i=t.map(s=>({file:s,reason:"type"})),n=[],o=[];if(!this.multiple&&e.length>1)for(let s of e)i.push({file:s,reason:"count"});else{let s=this.multiple?[...this.chosen]:[],a=this.multiple?this.maxFiles:1;for(let d of e)Ld(this.accept,d)?this.maxFileSize!==void 0&&d.size>this.maxFileSize?i.push({file:d,reason:"size"}):[...s,...n].some(c=>Dd(c,d))?o.push(d):a!==void 0&&s.length+n.length>=a?i.push({file:d,reason:"count"}):n.push(d):i.push({file:d,reason:"type"});n.length&&this.commit([...s,...n])}this.rejections=i;let r=[n.length?this.statusOf({kind:"added",count:n.length}):"",...o.map(s=>this.statusOf({kind:"duplicate",name:s.name})),...i.map(s=>this.rejectionText(s.file,s.reason))].filter(Boolean);r.length&&this.announce(r.join(". ")),i.length&&this.dispatchEvent(new CustomEvent("minnow-reject",{detail:{rejected:i},bubbles:!0,composed:!0}))}commit(e){this.files=Id(e),this.userValidity=!0,this.syncFormState(),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0}))}announce(e){cancelAnimationFrame(this.statusFrame),this.statusText="",this.pendingStatus=e,this.statusFrame=requestAnimationFrame(()=>this[Io]())}statusOf(e){return this.statusFormatter?this.statusFormatter(e):e.kind==="added"?this.localize.term("filesAdded",e.count):e.kind==="removed"?this.localize.term("fileRemoved",e.name):this.localize.term("fileAlreadyChosen",e.name)}rejectionText(e,t){let i=this.localize.lang,n=t==="size"&&this.maxFileSize!==void 0?Mo(this.maxFileSize,i):t==="count"?new Intl.NumberFormat(i).format(this.multiple?this.maxFiles??1:1):"";return this.rejectionFormatter?this.rejectionFormatter(e,t,n):this.localize.term("fileRejected",e.name,t,n)}endDrag(){this.dragDepth=0,this.dragCount=void 0,this.dragging=!1}selectionText(){let e=this.chosen.length;return this.selectionFormatter?this.selectionFormatter(e,this.multiple):e?this.localize.term("filesChosen",e):this.localize.term("noFileChosen",this.multiple)}render(){let e=this.isDisabled,t=[...this.chosen],i=t.length>0,n=this.localize.lang,o=i&&!this.multiple?this.localize.term("replaceFile"):this.localize.term("chooseFiles",this.multiple);return u`<div part="base">
      <span part="label" id="label" ?hidden=${!this.hasLabel&&!this.label}>
        <slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot>
      </span>
      <div
        part="drop-zone"
        @click=${this.handleZoneClick}
        @dragenter=${this.handleDragEnter}
        @dragover=${this.handleDragOver}
        @dragleave=${this.handleDragLeave}
        @drop=${this.handleDrop}
      >
        <span part="icon" aria-hidden="true">${Fd}</span>
        <span part="drop-text">
          ${this.dragging?this.localize.term("dropToAdd",this.dragCount):i?this.localize.term("filesChosen",t.length):u`<span class="fine"
                      ><slot name="drop-text"
                        >${this.localize.term("dropFiles",this.multiple)}</slot
                      ></span
                    ><span class="coarse"
                      >${this.localize.term("noFileChosen",this.multiple)}</span
                    >`}
        </span>
        <div part="hint" ?hidden=${!this.hasHint}>
          <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
        </div>
        <button
          part="button"
          type="button"
          aria-labelledby="label button-text"
          ?disabled=${e}
          @click=${this.handleButtonClick}
        >
          <span id="button-text"><slot name="button">${o}</slot></span>
        </button>
        ${i?u`<ul part="list" role="list" aria-label=${this.localize.term("chosenFiles")}>
                ${Ed(t,r=>r,r=>u`<li part="item">
                      <span part="file-type" aria-hidden="true">${Md(r.name)}</span>
                      <span part="file-name">${r.name}</span>
                      <span part="file-size">${Mo(r.size,n)}</span>
                      <button
                        part="remove"
                        type="button"
                        aria-label=${this.localize.term("removeFile",r.name)}
                        ?disabled=${e}
                        @click=${this.handleRemoveClick}
                      >
                        <span aria-hidden="true">${qd}</span>
                      </button>
                    </li>`)}
              </ul>`:h}
        ${this.rejections.length?u`<ul part="rejections" role="list">
                ${this.rejections.map(r=>u`<li>
                      <span class="rejection-icon" aria-hidden="true">${On}</span
                      ><span>${this.rejectionText(r.file,r.reason)}</span>
                    </li>`)}
              </ul>`:h}
      </div>
      ${this.renderError()}
      <span data-selection hidden>${this.selectionText()}</span>
      <div part="status" role="status">${this.statusText}</div>
      <input
        part="input"
        type="file"
        tabindex="-1"
        hidden
        accept=${this.accept||h}
        capture=${this.capture??h}
        ?multiple=${this.multiple}
        ?required=${this.required}
        ?disabled=${e}
        @input=${this.stopInnerEvent}
        @change=${this.handlePicked}
        @cancel=${this.handleCancel}
      />
    </div>`}};ee([l({reflect:!0})],F.prototype,"accept",void 0);ee([l({type:Boolean,reflect:!0})],F.prototype,"multiple",void 0);ee([l({attribute:"max-file-size",converter:Wr})],F.prototype,"maxFileSize",void 0);ee([l({attribute:"max-files",converter:Wr})],F.prototype,"maxFiles",void 0);ee([l({reflect:!0,converter:Rd})],F.prototype,"capture",void 0);ee([l({attribute:!1})],F.prototype,"selectionFormatter",void 0);ee([l({attribute:!1})],F.prototype,"statusFormatter",void 0);ee([l({attribute:!1})],F.prototype,"rejectionFormatter",void 0);ee([_()],F.prototype,"rejections",void 0);ee([_()],F.prototype,"statusText",void 0);ee([_()],F.prototype,"dragging",void 0);F=ee([f("minnow-file-upload")],F);var Ud=v`
  :host {
    display: contents;
    --_minnow-random-content-animation-duration: var(
      --minnow-random-content-animation-duration,
      var(--minnow-motion-duration-medium)
    );
    --_minnow-random-content-animation-easing: var(
      --minnow-random-content-animation-easing,
      var(--minnow-motion-easing)
    );
    --_minnow-random-content-animation-distance: var(
      --minnow-random-content-animation-distance,
      var(--minnow-space-2)
    );
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: contents;
  }
`,Ne=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},Xr=["unique","random","sequence"],Yr=["none","fade","fade-up","fade-down","fade-start","fade-end"],Bd='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable]:not([contenteditable="false"]), summary, iframe, audio[controls], video[controls]';function Fo(e,t){for(let i=t;i;i=i.parentNode??(i instanceof ShadowRoot?i.host:null))if(i===e)return!0;return!1}function jd(e){let t=/^(-?[\d.]+)(ms|s)$/.exec(e.trim());return t?Number(t[1])*(t[2]==="s"?1e3:1):Number.NaN}function Nd(e,t,i){let n=`calc(-1 * ${t})`;switch(e){case"fade-up":return`0 ${t}`;case"fade-down":return`0 ${n}`;case"fade-start":return i?`${t} 0`:`${n} 0`;case"fade-end":return i?`${n} 0`:`${t} 0`;default:return null}}function de(e){return Array.from(e.children).filter(t=>!["template","script","style"].includes(t.localName))}function It(e,t,i){return Array.from({length:i},(n,o)=>e[(t+o)%e.length])}function Xi(e,t){return e.filter(i=>t.includes(i))}function Vd(e,t){return e.length===t.length&&e.every(i=>t.includes(i))}function Pt(e,t,i){i?e.states.add(t):e.states.delete(t)}var vi={index:!1,count:!1};function qo(e,t){vi.index||(vi.index=!0,console.warn(`<minnow-random-content>: selected-index ${e} is out of range (${t} items); ignored.`))}function Hd(e){vi.count||(vi.count=!0,console.warn(`<minnow-random-content>: count "${String(e)}" is not a number; showing 1.`))}function Uo(e,t){e.dispatchEvent(new CustomEvent("minnow-select",{detail:t,bubbles:!0,composed:!0}))}var ue=class extends m{constructor(){super(...arguments),this.count=1,this.mode="unique",this.autoplay=!1,this.interval=6e3,this.animation="none",this.random=Math.random,this.internals=this.attachInternals(),this.childObserver=new MutationObserver(()=>this.requestUpdate()),this.shown=[],this.lastStart=0,this.chosen=!1,this.initialPending=!1,this.rotation=new qr(this,{canRotate:()=>{let e=de(this);return this.chosen&&e.length>this.sizeFor(e)},advance:()=>this.advanceRotation(),focus:"pause"}),this.focusedItem=null,this.refocus=!1,this.shownOnce=!1,this.running=new Set,this.handleFocusin=e=>{let t=e.composedPath();this.focusedItem=de(this).find(i=>t.includes(i))??null}}static{this.styles=Ud}static{this.shadowRootOptions={...m.shadowRootOptions,slotAssignment:"manual"}}get selectedIndex(){return this.shown.length?de(this).indexOf(this.shown[0]):this.chosen?-1:this.requestedIndex??-1}set selectedIndex(e){if(e==null||!Number.isFinite(Number(e)))return;let t=Math.trunc(Number(e));if(!this.chosen){this.requestedIndex=t;return}let i=de(this);if(t<0||t>=i.length){qo(t,i.length);return}this.setShown(It(i,t,this.sizeFor(i)))}get playing(){return this.rotation.playing}get items(){return de(this)}get selectedItems(){return Xi(de(this),this.shown)}next(){let e=de(this);if(!this.chosen||e.length===0)return[];let t=this.sizeFor(e),i=new Set(this.shown),n;if(this.mode==="sequence"){let o=this.shown.length?e.indexOf(this.shown[0]):this.lastStart,r=this.shown.length||t;n=It(e,(o+r)%e.length,t)}else n=this.randomSet(e,t,[],this.mode==="unique"?this.shown:null);return this.setShown(n),Xi(e,n.filter(o=>!i.has(o)))}play(){this.rotation.play()}pause(){this.rotation.pause()}[Fr](){this.rotation.tick()}advanceRotation(){let e=this.next();if(e.length===0)return;let t=de(this).indexOf(e[0]);this.updateComplete.then(()=>Uo(this,{items:e,index:t,cause:"rotation"}))}connectedCallback(){super.connectedCallback(),this.childObserver.observe(this,{childList:!0}),this.addEventListener("focusin",this.handleFocusin),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.childObserver.disconnect();let e=[...this.running];this.running.clear();for(let t of e)t.finish();Pt(this.internals,"entering",!1)}willUpdate(e){e.has("count")&&!Number.isFinite(this.count)&&Hd(this.count);let t=de(this);if(!this.chosen)t.length&&this.chooseFirst(t);else{let n=this.shown.filter(o=>t.includes(o));(n.length!==this.shown.length||this.shown.length===0&&t.length)&&(this.shown=this.refill(t,n))}this.shown.length&&(this.lastStart=t.indexOf(this.shown[0]));let i=this.focusedItem;if(i){let n=xe();t.includes(i)?Fo(i,n)&&!this.shown.includes(i)&&(this.refocus=!0):((!n||n===document.body)&&(this.refocus=!0),this.focusedItem=null)}}updated(){let e=this.renderRoot.querySelector("slot");if(e){let t=this.selectedItems,i=e.assignedElements();if(i.length!==t.length||i.some((n,o)=>n!==t[o])){e.assign(...t);for(let o of[...this.running])o.finish();let n=t.filter(o=>!i.includes(o));this.shownOnce&&n.length&&this.playEntrance(n)}t.length&&(this.shownOnce=!0)}Pt(this.internals,"empty",de(this).length===0),Pt(this.internals,"playing",this.rotation.playing),this.refocus&&(this.refocus=!1,this.focusedItem=null,this.focusIncoming()),this.initialPending&&this.shown.length&&(this.initialPending=!1,Uo(this,{items:this.selectedItems,index:this.selectedIndex,cause:"initial"}))}focusIncoming(){let e=this.selectedItems;for(let i of e)for(let n of[i,...i.querySelectorAll("*")])if(n instanceof HTMLElement&&!(!n.matches(Bd)&&!n.shadowRoot?.delegatesFocus)&&(n.focus(),Fo(n,xe())))return;let t=e[0];(t instanceof HTMLElement||t instanceof SVGElement)&&(t.hasAttribute("tabindex")||(t.setAttribute("tabindex","-1"),t.addEventListener("blur",()=>t.removeAttribute("tabindex"),{once:!0})),t.focus())}playEntrance(e){if(this.animation==="none"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=getComputedStyle(this),i=jd(t.getPropertyValue("--_minnow-random-content-animation-duration"));if(!(i>0))return;let n=t.getPropertyValue("--_minnow-random-content-animation-easing").trim()||"ease",o=t.getPropertyValue("--_minnow-random-content-animation-distance").trim()||"0px";for(let r of e){let s=getComputedStyle(r),a={offset:0,opacity:0};if(s.display!=="inline"){let g=Nd(this.animation,o,s.direction==="rtl");g&&(a.translate=g)}let d;try{d=r.animate([a],{duration:i,easing:n})}catch{d=r.animate([a],{duration:i})}this.running.add(d);let c=()=>{this.running.delete(d),Pt(this.internals,"entering",this.running.size>0)};d.finished.then(c,c)}Pt(this.internals,"entering",this.running.size>0)}sizeFor(e){let t=Number.isFinite(this.count)?Math.trunc(this.count):1;return Math.max(1,Math.min(t,e.length))}setShown(e){this.shown=e,this.requestUpdate()}chooseFirst(e){this.chosen=!0,this.initialPending=!0;let t=this.sizeFor(e),i=this.requestedIndex;if(this.requestedIndex=void 0,i!==void 0){if(i>=0&&i<e.length){this.shown=It(e,i,t);return}qo(i,e.length)}this.shown=this.mode==="sequence"?It(e,0,t):this.randomSet(e,t,[],null)}refill(e,t){if(e.length===0)return[];let i=this.sizeFor(e);if(this.mode==="sequence"){let n=t.length?e.indexOf(t[0]):this.lastStart%e.length;return It(e,n,i)}return this.randomSet(e,i,t,null)}randomSet(e,t,i,n){let o=e.filter(s=>!i.includes(s)),r=[...i];for(;r.length<t&&o.length;)r.push(o.splice(this.pick(o.length),1)[0]);if(n&&Vd(r,n)&&e.length>t){let s=e.filter(a=>!r.includes(a));r.splice(this.pick(r.length),1,s[this.pick(s.length)])}return Xi(e,r)}pick(e){let t=Number(this.random()),i=Math.floor((Number.isFinite(t)?t:0)*e);return Math.max(0,Math.min(e-1,i))}render(){return u`<div part="base"><slot></slot></div>`}};Ne([l({type:Number})],ue.prototype,"count",void 0);Ne([l({reflect:!0,useDefault:!0,converter:Z("minnow-random-content",Xr,"unique","mode")})],ue.prototype,"mode",void 0);Ne([l({type:Boolean,reflect:!0})],ue.prototype,"autoplay",void 0);Ne([l({type:Number})],ue.prototype,"interval",void 0);Ne([l({reflect:!0,useDefault:!0,converter:Z("minnow-random-content",Yr,"none","animation")})],ue.prototype,"animation",void 0);Ne([l({type:Number,attribute:"selected-index"})],ue.prototype,"selectedIndex",null);Ne([l({attribute:!1})],ue.prototype,"random",void 0);ue=Ne([f("minnow-random-content")],ue);var qn=Symbol("minnow.tagItem"),Zr=Symbol("minnow.tagLabel");function Yi(e){return e instanceof HTMLElement&&typeof e[qn]=="function"}var Kd=v`
  :host {
    display: inline-flex;
    max-inline-size: 100%;
    vertical-align: middle;
    --_minnow-tag-tone-bg: var(--minnow-color-surface-raised);
    --_minnow-tag-tone-fg: var(--minnow-color-text);
    --_minnow-tag-tone-border: var(--minnow-color-border);
  }

  :host([hidden]) {
    display: none;
  }

  :host([variant='info']) {
    --_minnow-tag-tone-bg: var(--minnow-color-info-bg);
    --_minnow-tag-tone-fg: var(--minnow-color-info-fg);
    --_minnow-tag-tone-border: var(--minnow-color-info-border);
  }

  :host([variant='success']) {
    --_minnow-tag-tone-bg: var(--minnow-color-success-bg);
    --_minnow-tag-tone-fg: var(--minnow-color-success-fg);
    --_minnow-tag-tone-border: var(--minnow-color-success-border);
  }

  :host([variant='warning']) {
    --_minnow-tag-tone-bg: var(--minnow-color-warning-bg);
    --_minnow-tag-tone-fg: var(--minnow-color-warning-fg);
    --_minnow-tag-tone-border: var(--minnow-color-warning-border);
  }

  :host([variant='danger']) {
    --_minnow-tag-tone-bg: var(--minnow-color-danger-bg);
    --_minnow-tag-tone-fg: var(--minnow-color-danger-fg);
    --_minnow-tag-tone-border: var(--minnow-color-danger-border);
  }

  [part='base'] {
    --_minnow-tag-bg: var(--minnow-tag-bg, var(--_minnow-tag-tone-bg));
    --_minnow-tag-fg: var(--minnow-tag-fg, var(--_minnow-tag-tone-fg));
    --_minnow-tag-border-width: var(--minnow-tag-border-width, var(--minnow-border-width));
    display: inline-flex;
    align-items: center;
    gap: var(--minnow-tag-gap, var(--minnow-space-1));
    box-sizing: border-box;
    min-inline-size: 0;
    max-inline-size: 100%;
    min-block-size: var(--minnow-tag-min-block-size, var(--minnow-size-control-xs));
    padding-inline: var(--minnow-tag-padding-inline, var(--minnow-space-2));
    border: var(--_minnow-tag-border-width) solid
      var(--minnow-tag-border-color, var(--_minnow-tag-tone-border));
    /* Half the minimum height: a pill on one line, a rounded box when the text wraps, so wrapped
       lines don't run into round ends (Stage 6; radius-full clipped them). */
    border-radius: var(
      --minnow-tag-radius,
      calc(var(--minnow-tag-min-block-size, var(--minnow-size-control-xs)) / 2)
    );
    background-color: var(--_minnow-tag-bg);
    color: var(--_minnow-tag-fg);
    font-size: var(--minnow-tag-font-size, var(--minnow-type-label-sm-font-size));
    line-height: var(--minnow-tag-line-height, var(--minnow-type-label-sm-line-height));
    font-weight: var(--minnow-tag-font-weight, var(--minnow-type-label-sm-font-weight));
    letter-spacing: var(--minnow-tag-letter-spacing, var(--minnow-type-label-sm-letter-spacing));
  }

  :host([removable]) [part='base'] {
    padding-inline-end: 0;
  }

  [part='start'] {
    display: inline-flex;
    align-items: center;
    flex: none;
  }

  [part='start'][hidden] {
    display: none;
  }

  /* A label longer than the row wraps inside the tag (reflow, WCAG 1.4.10). */
  [part='label'] {
    min-inline-size: 0;
    padding-block: calc(var(--minnow-space-1) / 2);
    overflow-wrap: anywhere;
  }

  [part='remove'] {
    --_minnow-tag-remove-size: max(
      var(--minnow-tag-remove-size, var(--minnow-size-control-xs)),
      var(--minnow-size-control-xs)
    );
    display: inline-grid;
    place-items: center;
    flex: none;
    box-sizing: border-box;
    inline-size: var(--_minnow-tag-remove-size);
    block-size: var(--_minnow-tag-remove-size);
    margin-block: calc(-1 * var(--_minnow-tag-border-width));
    margin-inline: 0 calc(-1 * var(--_minnow-tag-border-width));
    padding: 0;
    border: 0;
    border-radius: var(--minnow-tag-remove-radius, var(--minnow-radius-full));
    background-color: transparent;
    color: var(--minnow-tag-remove-color, var(--_minnow-tag-fg));
    font: inherit;
    cursor: pointer;
    appearance: none;
    transition-property: background-color, color;
    transition-duration: var(--minnow-motion-duration-short);
    transition-timing-function: var(--minnow-motion-easing);
  }

  [part='remove-icon'] {
    inline-size: var(--minnow-size-icon-inline);
    block-size: var(--minnow-size-icon-inline);
  }

  /* Hover only on devices that hover, so touch doesn't leave a sticky fill. */
  @media (hover: hover) {
    [part='remove']:hover:not(:disabled) {
      background-color: var(--minnow-tag-remove-bg-hover, var(--_minnow-tag-fg));
      color: var(--minnow-tag-remove-color-hover, var(--_minnow-tag-bg));
    }
  }

  [part='remove']:active:not(:disabled) {
    background-color: var(--minnow-tag-remove-bg-hover, var(--_minnow-tag-fg));
    color: var(--minnow-tag-remove-color-hover, var(--_minnow-tag-bg));
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='remove']:focus-visible {
    outline-style: solid;
    outline-width: var(--minnow-tag-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-tag-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-tag-focus-ring-offset, var(--minnow-focus-ring-offset));
  }

  [part='remove']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /* Disabled: the tone is dropped, and the edge takes the disabled text color. */
  :host([disabled]) [part='base'] {
    --_minnow-tag-bg: var(--minnow-tag-disabled-bg, var(--minnow-color-disabled-bg));
    --_minnow-tag-fg: var(--minnow-tag-disabled-fg, var(--minnow-color-disabled-fg));
    border-color: var(--_minnow-tag-fg);
  }

  :host([disabled]) [part='remove'] {
    color: var(--_minnow-tag-fg);
    cursor: not-allowed;
  }

  /*
   * Forced colors, after the tone blocks: tones collapse to Canvas / CanvasText with a CanvasText
   * edge at least the border token's width; the × is ButtonText, its hover Highlight /
   * HighlightText, and disabled GrayText. System colors are set only as token values (CLAUDE.md
   * section 4). No shadow is drawn, so there is none to remove.
   */
  @media (forced-colors: active) {
    :host {
      --minnow-tag-bg: Canvas;
      --minnow-tag-fg: CanvasText;
      --minnow-tag-border-color: CanvasText;
      --minnow-tag-remove-color: ButtonText;
      --minnow-tag-remove-bg-hover: Highlight;
      --minnow-tag-remove-color-hover: HighlightText;
      --minnow-tag-disabled-bg: Canvas;
      --minnow-tag-disabled-fg: GrayText;
    }

    [part='base'] {
      --_minnow-tag-border-width: max(
        var(--minnow-tag-border-width, var(--minnow-border-width)),
        var(--minnow-border-width)
      );
    }
  }
`,Gd=v`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--minnow-tag-group-gap, var(--minnow-space-2));
    min-block-size: var(--minnow-tag-min-block-size, var(--minnow-size-control-xs));
    border-radius: var(--minnow-tag-group-radius, var(--minnow-radius-box));
  }

  /* The host takes focus only through its temporary tabindex; the ring is drawn on base. */
  :host(:focus) {
    outline: none;
  }

  :host(:focus-visible) [part='base'] {
    outline-style: solid;
    outline-width: var(--minnow-tag-focus-ring-width, var(--minnow-focus-ring-width));
    outline-color: var(--minnow-tag-focus-ring-color, var(--minnow-focus-ring-color));
    outline-offset: var(--minnow-tag-focus-ring-offset, var(--minnow-focus-ring-offset));
  }

  /* The removal status is read, not shown (decision F). 1px is part of the visually-hidden
     technique, not a theme value (as Copy Button's and File Upload's status). */
  .status {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`,Li=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r};function Wd(e){e.role="list"}function Xd(){let e=document.activeElement;return e===null||e===document.body}var Ct=class extends m{static{this.styles=Gd}constructor(){super(),this.internals=this.attachInternals(),this.localize=new A(this),this.statusText="",this.pending=new Map,this.childObserver=new MutationObserver(e=>this.handleMutations(e)),this.statusFrame=0,this.label="",Wd(this.internals),this.addEventListener("minnow-remove",e=>this.handleRemove(e))}connectedCallback(){super.connectedCallback(),this.childObserver.observe(this,{childList:!0})}disconnectedCallback(){super.disconnectedCallback(),this.childObserver.disconnect(),this.pending.clear(),cancelAnimationFrame(this.statusFrame)}willUpdate(e){e.has("label")&&(this.internals.ariaLabel=this.label===""?null:this.label)}handleRemove(e){let t=e.target;if(!(t instanceof Node)||!Yi(t))return;let i=e.composedPath(),n=i.slice(i.indexOf(t)+1,i.indexOf(this));if(!(t.parentNode===this||t.parentNode===null&&i.includes(this)&&n.every(s=>s===this.shadowRoot||s.getRootNode?.()===this.shadowRoot)))return;let o=[...this.children],r=o.indexOf(t);this.pending.set(t,{label:t[Zr](),after:r<0?[]:o.slice(r+1),before:r<0?[]:o.slice(0,r).reverse()})}handleMutations(e){let t;for(let i of e)for(let n of i.removedNodes){if(!Yi(n))continue;let o=this.pending.get(n);o&&(this.pending.delete(n),!n.isConnected&&(Xd()&&this.focusAfterRemoval([...this.walk(i.nextSibling,"nextSibling"),...o.after,...this.walk(i.previousSibling,"previousSibling"),...o.before]),t=o.label))}t!==void 0&&this.announce(t)}walk(e,t){let i=[];for(let n=e;n&&n.parentNode===this;n=n[t])i.push(n);return i}focusAfterRemoval(e){for(let t of e){if(t.parentNode!==this||!Yi(t))continue;let i=t[qn]();if(i&&(i.focus(),i.getRootNode().activeElement===i))return}this.hasAttribute("tabindex")||(this.setAttribute("tabindex","-1"),this.addEventListener("blur",()=>this.removeAttribute("tabindex"),{once:!0})),this.focus()}announce(e){this.statusText="",cancelAnimationFrame(this.statusFrame),this.statusFrame=requestAnimationFrame(()=>{this.statusText=this.statusFormatter?.(e)??this.localize.term("tagRemoved",e).trim()})}render(){return u`<div part="base"><slot></slot></div>
      <span class="status" role="status">${this.statusText}</span>`}};Li([_()],Ct.prototype,"statusText",void 0);Li([l()],Ct.prototype,"label",void 0);Li([l({attribute:!1})],Ct.prototype,"statusFormatter",void 0);Ct=Li([f("minnow-tag-group")],Ct);var Ae=function(e,t,i,n){var o=arguments.length,r=o<3?t:n===null?n=Object.getOwnPropertyDescriptor(t,i):n,s;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")r=Reflect.decorate(e,t,i,n);else for(var a=e.length-1;a>=0;a--)(s=e[a])&&(r=(o<3?s(r):o>3?s(t,i,r):s(t,i))||r);return o>3&&r&&Object.defineProperty(t,i,r),r},ln=["info","success","warning","danger"],Yd={fromAttribute(e){if(e!==null){if(ln.includes(e))return e;wi("minnow-tag",e,ln,"neutral")}},toAttribute(e){return e??null}},Zd=k`<svg part="remove-icon" aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>`;function Bo(e,t){e.role=t?"listitem":null}var jo={empty:!1};function Jd(e,t){e.dispatchEvent(new CustomEvent("minnow-remove",{bubbles:!0,composed:!0,detail:{value:t}}))}var oe=class extends m{constructor(){super(...arguments),this.internals=this.attachInternals(),this.localize=new A(this),this.text="",this.hasStart=!1,this.textObserver=new MutationObserver(()=>this.requestUpdate()),this.removable=!1,this.disabled=!1,this.value="",this.handleRemoveClick=e=>{Pe(e,()=>{this.disabled||!this.removable||Jd(this,this.value)})}}static{this.styles=Kd}static{this.shadowRootOptions={...m.shadowRootOptions,delegatesFocus:!0}}[Zr](){return this.readText()}[qn](){return this.removable&&!this.disabled?this.removeButton:null}connectedCallback(){super.connectedCallback();let e=this.parentElement?.localName==="minnow-tag-group";Bo(this.internals,e),e?this.internals.states.add("in-group"):this.internals.states.delete("in-group"),this.observeText()}disconnectedCallback(){super.disconnectedCallback(),Bo(this.internals,!1),this.internals.states.delete("in-group"),this.textObserver.disconnect()}willUpdate(e){this.text=this.readText(),this.hasStart=this.querySelector(':scope > [slot="start"]')!==null,e.has("removable")&&this.observeText()}updated(){this.text===""&&!jo.empty&&(jo.empty=!0,console.warn('<minnow-tag>: a tag has no text. Its remove button is named "Remove" alone; give every tag a short label.'))}readText(){let e="";for(let t of this.childNodes)t instanceof Element&&t.hasAttribute("slot")||(e+=t.textContent??"");return e.replace(/\s+/g," ").trim()}observeText(){this.textObserver.disconnect(),this.removable&&this.isConnected&&this.textObserver.observe(this,{childList:!0,characterData:!0,subtree:!0})}removeName(){return this.removeLabel??this.localize.term("removeTag",this.text).trim()}render(){return u`<span part="base"
      ><span part="start" ?hidden=${!this.hasStart}
        ><slot name="start" @slotchange=${()=>this.requestUpdate()}></slot></span
      ><span part="label"><slot @slotchange=${()=>this.requestUpdate()}></slot></span>${this.removable?u`<button
              part="remove"
              type="button"
              aria-label=${this.removeName()}
              ?disabled=${this.disabled}
              @click=${this.handleRemoveClick}
            >
              ${Zd}
            </button>`:h}</span
    >`}};Ae([_()],oe.prototype,"text",void 0);Ae([_()],oe.prototype,"hasStart",void 0);Ae([fs('[part="remove"]')],oe.prototype,"removeButton",void 0);Ae([l({type:Boolean,reflect:!0})],oe.prototype,"removable",void 0);Ae([l({type:Boolean,reflect:!0})],oe.prototype,"disabled",void 0);Ae([l({reflect:!0,converter:Yd})],oe.prototype,"variant",void 0);Ae([l()],oe.prototype,"value",void 0);Ae([l({attribute:"remove-label"})],oe.prototype,"removeLabel",void 0);oe=Ae([f("minnow-tag")],oe);globalThis.__dsnativeLibrary=Un;})();
