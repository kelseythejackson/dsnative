/*! Third-party licences: LICENSES.txt beside this file. */
(()=>{var xh=Object.defineProperty;var kh=(s,e)=>{for(var t in e)xh(s,t,{get:e[t],enumerable:!0})};var Ta={};kh(Ta,{AVATAR_LOADINGS:()=>ha,AVATAR_SHAPES:()=>da,BADGE_ATTENTIONS:()=>ca,BADGE_VARIANTS:()=>la,COLOR_PICKER_FORMATS:()=>Yn,DRAWER_PLACEMENTS:()=>na,FILE_REJECT_REASONS:()=>td,GS_COMPARISON_ORIENTATIONS:()=>pc,GsAccordion:()=>It,GsAccordionItem:()=>pr,GsAlert:()=>br,GsAlertDialog:()=>Mi,GsAvatar:()=>be,GsBadge:()=>ne,GsBreadcrumb:()=>Xr,GsBreadcrumbItem:()=>yt,GsButton:()=>ce,GsCard:()=>mt,GsCarousel:()=>N,GsCarouselSlide:()=>Ht,GsCheckbox:()=>qr,GsColorPicker:()=>V,GsCombobox:()=>De,GsCommandPalette:()=>te,GsCommandPaletteGroup:()=>pt,GsCommandPaletteItem:()=>qe,GsComparison:()=>nt,GsCopyButton:()=>ue,GsDialog:()=>Es,GsDisclosure:()=>Qe,GsDrawer:()=>ls,GsFeed:()=>ot,GsFileUpload:()=>ie,GsIcon:()=>Tt,GsInput:()=>xe,GsLink:()=>ct,GsListbox:()=>Kt,GsMenu:()=>lt,GsMenuButton:()=>vt,GsMenuGroup:()=>Os,GsMenuItem:()=>Y,GsMenubar:()=>xr,GsMeter:()=>pe,GsMultiThumbSlider:()=>F,GsOption:()=>B,GsOptionGroup:()=>fe,GsPagination:()=>j,GsPopover:()=>St,GsProgress:()=>He,GsRadio:()=>Ke,GsRadioGroup:()=>Vt,GsRandomContent:()=>We,GsSelect:()=>Ur,GsSlider:()=>Ce,GsSpinbutton:()=>ze,GsStep:()=>me,GsSteps:()=>le,GsSwitch:()=>_s,GsTab:()=>Je,GsTabPanel:()=>Vr,GsTable:()=>Yt,GsTabs:()=>Dt,GsTag:()=>Pe,GsTagGroup:()=>$r,GsTextarea:()=>ke,GsTimeline:()=>Zt,GsTimelineItem:()=>Ct,GsToast:()=>Fe,GsToastRegion:()=>ut,GsToolbar:()=>at,GsTooltip:()=>Ze,GsTree:()=>_r,GsTreeItem:()=>ee,GsTreegrid:()=>Cr,GsTreegridCell:()=>kt,GsTreegridRow:()=>K,GsWindowSplitter:()=>Z,ICON_NAMES:()=>qi,POPOVER_CLOSE_CAUSES:()=>qd,POPOVER_PLACEMENTS:()=>ia,PROGRESS_SHAPES:()=>hn,RADIO_GROUP_VARIANTS:()=>vn,RANDOM_CONTENT_ANIMATIONS:()=>Dn,RANDOM_CONTENT_MODES:()=>In,STEPS_ORIENTATIONS:()=>xa,STEP_STATUSES:()=>ds,TABS_ACTIVATIONS:()=>tn,TABS_ORIENTATIONS:()=>rn,TAG_VARIANTS:()=>co,TIMELINE_ITEM_VARIANTS:()=>js,TIMELINE_LAYOUTS:()=>Zn,TIMELINE_MARKER_ALIGNMENTS:()=>Jn,TIMELINE_ORIENTATIONS:()=>Qn,TOAST_PLACEMENTS:()=>po,TOAST_VARIANTS:()=>go,announce:()=>za,clearAnnouncements:()=>Sa,formatBytes:()=>Mn,formatDate:()=>Pn,formatDuration:()=>Nn,formatList:()=>qn,formatNumber:()=>Tr,formatRelativeTime:()=>Fn,registerIconLibrary:()=>th,registerTranslation:()=>Ko,unregisterIconLibrary:()=>rh});var si=globalThis,ii=si.ShadowRoot&&(si.ShadyCSS===void 0||si.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,$o=Symbol(),Ea=new WeakMap,gs=class{constructor(e,t,r){if(this._$cssResult$=!0,r!==$o)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(ii&&e===void 0){let r=t!==void 0&&t.length===1;r&&(e=Ea.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),r&&Ea.set(t,e))}return e}toString(){return this.cssText}},oi=s=>new gs(typeof s=="string"?s:s+"",void 0,$o),m=(s,...e)=>{let t=s.length===1?s[0]:e.reduce((r,i,o)=>r+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(i)+s[o+1],s[0]);return new gs(t,s,$o)},$a=(s,e)=>{if(ii)s.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let r=document.createElement("style"),i=si.litNonce;i!==void 0&&r.setAttribute("nonce",i),r.textContent=t.cssText,s.appendChild(r)}},Ao=ii?s=>s:s=>s instanceof CSSStyleSheet?(e=>{let t="";for(let r of e.cssRules)t+=r.cssText;return oi(t)})(s):s;var{is:_h,defineProperty:Ch,getOwnPropertyDescriptor:zh,getOwnPropertyNames:Sh,getOwnPropertySymbols:Th,getPrototypeOf:Eh}=Object,ni=globalThis,Aa=ni.trustedTypes,$h=Aa?Aa.emptyScript:"",Ah=ni.reactiveElementPolyfillSupport,fs=(s,e)=>s,bs={toAttribute(s,e){switch(e){case Boolean:s=s?$h:null;break;case Object:case Array:s=s==null?s:JSON.stringify(s)}return s},fromAttribute(s,e){let t=s;switch(e){case Boolean:t=s!==null;break;case Number:t=s===null?null:Number(s);break;case Object:case Array:try{t=JSON.parse(s)}catch{t=null}}return t}},ai=(s,e)=>!_h(s,e),Oa={attribute:!0,type:String,converter:bs,reflect:!1,useDefault:!1,hasChanged:ai};Symbol.metadata??=Symbol("metadata"),ni.litPropertyMetadata??=new WeakMap;var Be=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=Oa){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let r=Symbol(),i=this.getPropertyDescriptor(e,r,t);i!==void 0&&Ch(this.prototype,e,i)}}static getPropertyDescriptor(e,t,r){let{get:i,set:o}=zh(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:i,set(n){let a=i?.call(this);o?.call(this,n),this.requestUpdate(e,a,r)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??Oa}static _$Ei(){if(this.hasOwnProperty(fs("elementProperties")))return;let e=Eh(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(fs("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(fs("properties"))){let t=this.properties,r=[...Sh(t),...Th(t)];for(let i of r)this.createProperty(i,t[i])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[r,i]of t)this.elementProperties.set(r,i)}this._$Eh=new Map;for(let[t,r]of this.elementProperties){let i=this._$Eu(t,r);i!==void 0&&this._$Eh.set(i,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let r=new Set(e.flat(1/0).reverse());for(let i of r)t.unshift(Ao(i))}else e!==void 0&&t.push(Ao(e));return t}static _$Eu(e,t){let r=t.attribute;return r===!1?void 0:typeof r=="string"?r:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let r of t.keys())this.hasOwnProperty(r)&&(e.set(r,this[r]),delete this[r]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return $a(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,r){this._$AK(e,r)}_$ET(e,t){let r=this.constructor.elementProperties.get(e),i=this.constructor._$Eu(e,r);if(i!==void 0&&r.reflect===!0){let o=(r.converter?.toAttribute!==void 0?r.converter:bs).toAttribute(t,r.type);this._$Em=e,o==null?this.removeAttribute(i):this.setAttribute(i,o),this._$Em=null}}_$AK(e,t){let r=this.constructor,i=r._$Eh.get(e);if(i!==void 0&&this._$Em!==i){let o=r.getPropertyOptions(i),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:bs;this._$Em=i;let a=n.fromAttribute(t,o.type);this[i]=a??this._$Ej?.get(i)??a,this._$Em=null}}requestUpdate(e,t,r,i=!1,o){if(e!==void 0){let n=this.constructor;if(i===!1&&(o=this[e]),r??=n.getPropertyOptions(e),!((r.hasChanged??ai)(o,t)||r.useDefault&&r.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,r))))return;this.C(e,t,r)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:r,reflect:i,wrapped:o},n){r&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),o!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||r||(t=void 0),this._$AL.set(e,t)),i===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[i,o]of this._$Ep)this[i]=o;this._$Ep=void 0}let r=this.constructor.elementProperties;if(r.size>0)for(let[i,o]of r){let{wrapped:n}=o,a=this[i];n!==!0||this._$AL.has(i)||a===void 0||this.C(i,void 0,o,a)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(r=>r.hostUpdate?.()),this.update(t)):this._$EM()}catch(r){throw e=!1,this._$EM(),r}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};Be.elementStyles=[],Be.shadowRootOptions={mode:"open"},Be[fs("elementProperties")]=new Map,Be[fs("finalized")]=new Map,Ah?.({ReactiveElement:Be}),(ni.reactiveElementVersions??=[]).push("2.1.2");var Ro=globalThis,Ra=s=>s,li=Ro.trustedTypes,La=li?li.createPolicy("lit-html",{createHTML:s=>s}):void 0,Lo="$lit$",ft=`lit$${Math.random().toFixed(9).slice(2)}$`,Io="?"+ft,Oh=`<${Io}>`,ir=document,vs=()=>ir.createComment(""),ys=s=>s===null||typeof s!="object"&&typeof s!="function",Do=Array.isArray,Na=s=>Do(s)||typeof s?.[Symbol.iterator]=="function",Oo=`[ 	
\f\r]`,ms=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Ia=/-->/g,Da=/>/g,rr=RegExp(`>|${Oo}(?:([^\\s"'>=/]+)(${Oo}*=${Oo}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Ma=/'/g,Pa=/"/g,qa=/^(?:script|style|textarea|title)$/i,Mo=s=>(e,...t)=>({_$litType$:s,strings:e,values:t}),h=Mo(1),w=Mo(2),Ua=Mo(3),q=Symbol.for("lit-noChange"),u=Symbol.for("lit-nothing"),Fa=new WeakMap,sr=ir.createTreeWalker(ir,129);function Ba(s,e){if(!Do(s)||!s.hasOwnProperty("raw"))throw Error("invalid template strings array");return La!==void 0?La.createHTML(e):e}var Va=(s,e)=>{let t=s.length-1,r=[],i,o=e===2?"<svg>":e===3?"<math>":"",n=ms;for(let a=0;a<t;a++){let c=s[a],d,p,b=-1,v=0;for(;v<c.length&&(n.lastIndex=v,p=n.exec(c),p!==null);)v=n.lastIndex,n===ms?p[1]==="!--"?n=Ia:p[1]!==void 0?n=Da:p[2]!==void 0?(qa.test(p[2])&&(i=RegExp("</"+p[2],"g")),n=rr):p[3]!==void 0&&(n=rr):n===rr?p[0]===">"?(n=i??ms,b=-1):p[1]===void 0?b=-2:(b=n.lastIndex-p[2].length,d=p[1],n=p[3]===void 0?rr:p[3]==='"'?Pa:Ma):n===Pa||n===Ma?n=rr:n===Ia||n===Da?n=ms:(n=rr,i=void 0);let y=n===rr&&s[a+1].startsWith("/>")?" ":"";o+=n===ms?c+Oh:b>=0?(r.push(d),c.slice(0,b)+Lo+c.slice(b)+ft+y):c+ft+(b===-2?a:y)}return[Ba(s,o+(s[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),r]},ws=class s{constructor({strings:e,_$litType$:t},r){let i;this.parts=[];let o=0,n=0,a=e.length-1,c=this.parts,[d,p]=Va(e,t);if(this.el=s.createElement(d,r),sr.currentNode=this.el.content,t===2||t===3){let b=this.el.content.firstChild;b.replaceWith(...b.childNodes)}for(;(i=sr.nextNode())!==null&&c.length<a;){if(i.nodeType===1){if(i.hasAttributes())for(let b of i.getAttributeNames())if(b.endsWith(Lo)){let v=p[n++],y=i.getAttribute(b).split(ft),x=/([.?@])?(.*)/.exec(v);c.push({type:1,index:o,name:x[2],strings:y,ctor:x[1]==="."?di:x[1]==="?"?hi:x[1]==="@"?ui:nr}),i.removeAttribute(b)}else b.startsWith(ft)&&(c.push({type:6,index:o}),i.removeAttribute(b));if(qa.test(i.tagName)){let b=i.textContent.split(ft),v=b.length-1;if(v>0){i.textContent=li?li.emptyScript:"";for(let y=0;y<v;y++)i.append(b[y],vs()),sr.nextNode(),c.push({type:2,index:++o});i.append(b[v],vs())}}}else if(i.nodeType===8)if(i.data===Io)c.push({type:2,index:o});else{let b=-1;for(;(b=i.data.indexOf(ft,b+1))!==-1;)c.push({type:7,index:o}),b+=ft.length-1}o++}}static createElement(e,t){let r=ir.createElement("template");return r.innerHTML=e,r}};function or(s,e,t=s,r){if(e===q)return e;let i=r!==void 0?t._$Co?.[r]:t._$Cl,o=ys(e)?void 0:e._$litDirective$;return i?.constructor!==o&&(i?._$AO?.(!1),o===void 0?i=void 0:(i=new o(s),i._$AT(s,t,r)),r!==void 0?(t._$Co??=[])[r]=i:t._$Cl=i),i!==void 0&&(e=or(s,i._$AS(s,e.values),i,r)),e}var ci=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:r}=this._$AD,i=(e?.creationScope??ir).importNode(t,!0);sr.currentNode=i;let o=sr.nextNode(),n=0,a=0,c=r[0];for(;c!==void 0;){if(n===c.index){let d;c.type===2?d=new Ir(o,o.nextSibling,this,e):c.type===1?d=new c.ctor(o,c.name,c.strings,this,e):c.type===6&&(d=new pi(o,this,e)),this._$AV.push(d),c=r[++a]}n!==c?.index&&(o=sr.nextNode(),n++)}return sr.currentNode=ir,i}p(e){let t=0;for(let r of this._$AV)r!==void 0&&(r.strings!==void 0?(r._$AI(e,r,t),t+=r.strings.length-2):r._$AI(e[t])),t++}},Ir=class s{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,r,i){this.type=2,this._$AH=u,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=r,this.options=i,this._$Cv=i?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=or(this,e,t),ys(e)?e===u||e==null||e===""?(this._$AH!==u&&this._$AR(),this._$AH=u):e!==this._$AH&&e!==q&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Na(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==u&&ys(this._$AH)?this._$AA.nextSibling.data=e:this.T(ir.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:r}=e,i=typeof r=="number"?this._$AC(e):(r.el===void 0&&(r.el=ws.createElement(Ba(r.h,r.h[0]),this.options)),r);if(this._$AH?._$AD===i)this._$AH.p(t);else{let o=new ci(i,this),n=o.u(this.options);o.p(t),this.T(n),this._$AH=o}}_$AC(e){let t=Fa.get(e.strings);return t===void 0&&Fa.set(e.strings,t=new ws(e)),t}k(e){Do(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,r,i=0;for(let o of e)i===t.length?t.push(r=new s(this.O(vs()),this.O(vs()),this,this.options)):r=t[i],r._$AI(o),i++;i<t.length&&(this._$AR(r&&r._$AB.nextSibling,i),t.length=i)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let r=Ra(e).nextSibling;Ra(e).remove(),e=r}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},nr=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,r,i,o){this.type=1,this._$AH=u,this._$AN=void 0,this.element=e,this.name=t,this._$AM=i,this.options=o,r.length>2||r[0]!==""||r[1]!==""?(this._$AH=Array(r.length-1).fill(new String),this.strings=r):this._$AH=u}_$AI(e,t=this,r,i){let o=this.strings,n=!1;if(o===void 0)e=or(this,e,t,0),n=!ys(e)||e!==this._$AH&&e!==q,n&&(this._$AH=e);else{let a=e,c,d;for(e=o[0],c=0;c<o.length-1;c++)d=or(this,a[r+c],t,c),d===q&&(d=this._$AH[c]),n||=!ys(d)||d!==this._$AH[c],d===u?e=u:e!==u&&(e+=(d??"")+o[c+1]),this._$AH[c]=d}n&&!i&&this.j(e)}j(e){e===u?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},di=class extends nr{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===u?void 0:e}},hi=class extends nr{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==u)}},ui=class extends nr{constructor(e,t,r,i,o){super(e,t,r,i,o),this.type=5}_$AI(e,t=this){if((e=or(this,e,t,0)??u)===q)return;let r=this._$AH,i=e===u&&r!==u||e.capture!==r.capture||e.once!==r.once||e.passive!==r.passive,o=e!==u&&(r===u||i);i&&this.element.removeEventListener(this.name,this,r),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},pi=class{constructor(e,t,r){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=r}get _$AU(){return this._$AM._$AU}_$AI(e){or(this,e)}},ja={M:Lo,P:ft,A:Io,C:1,L:Va,R:ci,D:Na,V:or,I:Ir,H:nr,N:hi,U:ui,B:di,F:pi},Rh=Ro.litHtmlPolyfillSupport;Rh?.(ws,Ir),(Ro.litHtmlVersions??=[]).push("3.3.3");var Ga=(s,e,t)=>{let r=t?.renderBefore??e,i=r._$litPart$;if(i===void 0){let o=t?.renderBefore??null;r._$litPart$=i=new Ir(e.insertBefore(vs(),o),o,void 0,t??{})}return i._$AI(s),i};var Po=globalThis,g=class extends Be{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Ga(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return q}};g._$litElement$=!0,g.finalized=!0,Po.litElementHydrateSupport?.({LitElement:g});var Lh=Po.litElementPolyfillSupport;Lh?.({LitElement:g});(Po.litElementVersions??=[]).push("4.2.2");var Ih={attribute:!0,type:String,converter:bs,reflect:!1,hasChanged:ai},Dh=(s=Ih,e,t)=>{let{kind:r,metadata:i}=t,o=globalThis.litPropertyMetadata.get(i);if(o===void 0&&globalThis.litPropertyMetadata.set(i,o=new Map),r==="setter"&&((s=Object.create(s)).wrapped=!0),o.set(t.name,s),r==="accessor"){let{name:n}=t;return{set(a){let c=e.get.call(this);e.set.call(this,a),this.requestUpdate(n,c,s,!0,a)},init(a){return a!==void 0&&this.C(n,void 0,s,a),a}}}if(r==="setter"){let{name:n}=t;return function(a){let c=this[n];e.call(this,a),this.requestUpdate(n,c,s,!0,a)}}throw Error("Unsupported decorator location: "+r)};function l(s){return(e,t)=>typeof t=="object"?Dh(s,e,t):((r,i,o)=>{let n=i.hasOwnProperty(o);return i.constructor.createProperty(o,r),n?Object.getOwnPropertyDescriptor(i,o):void 0})(s,e,t)}function k(s){return l({...s,state:!0,attribute:!1})}var ar=(s,e,t)=>(t.configurable=!0,t.enumerable=!0,Reflect.decorate&&typeof e!="object"&&Object.defineProperty(s,e,t),t);function gi(s,e){return(t,r,i)=>{let o=n=>n.renderRoot?.querySelector(s)??null;if(e){let{get:n,set:a}=typeof r=="object"?t:i??(()=>{let c=Symbol();return{get(){return this[c]},set(d){this[c]=d}}})();return ar(t,r,{get(){let c=n.call(this);return c===void 0&&(c=o(this),(c!==null||this.hasUpdated)&&a.call(this,c)),c}})}return ar(t,r,{get(){return o(this)}})}}var Ha=!1;function Mh(s,e){let t=customElements.get(s);if(t===void 0){customElements.define(s,e);return}t===e||Ha||(Ha=!0,console.warn(`Gesso: <${s}> is already defined, so this copy of Gesso didn't register its elements. The page loads Gesso more than once (for example the CDN build and a bundled copy): load one copy, so \`instanceof\` checks and every element come from the same version.`))}function f(s){return e=>Mh(s,e)}function fi(s){for(let e=s.parentElement?.closest("fieldset");e;e=e.parentElement?.closest("fieldset")){if(!e.disabled)continue;if(!e.querySelector(":scope > legend")?.contains(s))return!0}return!1}var Ka=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function Dr(s){class e extends s{constructor(){super(...arguments),this.internals=this.attachInternals(),this.formDisabled=!1,this.disabled=!1,this.name="",this.suppressClickWhenDisabled=r=>{this.isDisabled&&(r.preventDefault(),r.stopImmediatePropagation())}}static{this.formAssociated=!0}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.suppressClickWhenDisabled,{capture:!0})}get form(){return this.internals.form}get isDisabled(){return this.disabled||this.formDisabled}formDisabledCallback(){this.requestUpdate()}formResetCallback(){}formStateRestoreCallback(){}setCustomState(r,i){i?this.internals.states.add(r):this.internals.states.delete(r)}willUpdate(r){super.willUpdate(r),this.formDisabled=fi(this)}updated(r){super.updated(r),this.setCustomState("disabled",this.isDisabled)}}return Ka([l({type:Boolean,reflect:!0})],e.prototype,"disabled",void 0),Ka([l({reflect:!0,useDefault:!0})],e.prototype,"name",void 0),e}function Wa(s,e,t){let r=s.form;if(!r)return;let i=e!=="";i&&s.setFormValue(t);try{r.requestSubmit()}finally{i&&s.setFormValue(null)}}function Ya(s){s.form?.reset()}var E=Symbol("gesso.ariaTarget"),xs=Symbol("gesso.descriptionSink"),Xa=s=>typeof s[xs]=="function"?s:null;function Qa(s){let e=s;if(typeof e[E]!="function")return[s];let t=e[E]();return t?Array.isArray(t)?[...t]:[t]:[]}function Za(s){return Qa(s)[0]??null}var Ja=s=>"ariaDescribedByElements"in s;function Fo(s,e){let t=Qa(s);for(let r of t){let i=Xa(r);if(i)i[xs](e,!0);else if(Ja(r)){let o=r.ariaDescribedByElements??[];o.includes(e)||(r.ariaDescribedByElements=[...o,e])}else r.ariaDescription=e.textContent?.trim()||null}return t}function el(s,e){let t=Xa(s);if(t)t[xs](e,!1);else if(Ja(s)){let r=(s.ariaDescribedByElements??[]).filter(i=>i!==e);s.ariaDescribedByElements=r.length?r:null}else s.ariaDescription=null}var bi=["outlined","filled","underlined"],bt=["end","start"],tl=new Set;function re(s,e,t,r,i="variant"){let o=`${s} ${i}`;tl.has(o)||(tl.add(o),console.warn(`<${s}>: unknown ${i} "${e}". Use ${t.map(n=>`"${n}"`).join(", ")}; showing "${r}".`))}function ks(s,e,t){return s.includes(e)?e:t}function S(s,e,t,r="variant"){return{fromAttribute:i=>(i!==null&&!e.includes(i)&&re(s,i,e,t,r),ks(e,i,t)),toAttribute:i=>i}}function Et(s,e,t){e.composedPath()[0]===s&&(e.stopImmediatePropagation(),t()?.click())}function A(s,e){let t=!1,r=()=>{t||(t=!0,window.removeEventListener("click",i),s.defaultPrevented||e())},i=o=>{o===s&&r()};window.addEventListener("click",i),setTimeout(r)}var O=Symbol("gesso.toolbarItem");function $t(s){return typeof s[O]=="function"}function Mr(s,e){let t,r;try{t=s.selectionStart,r=s.selectionEnd}catch{return!0}return t===null||r===null?!0:t!==r?!1:e<0?t===0:r===s.value.length}var mi=m`
  :host {
    display: inline-block;
    --_gs-button-tone-bg: var(--gs-color-neutral-solid-bg);
    --_gs-button-tone-bg-hover: var(--gs-color-neutral-solid-bg-hover);
    --_gs-button-tone-bg-pressed: var(--gs-color-neutral-solid-bg-pressed);
    --_gs-button-tone-fg: var(--gs-color-neutral-solid-fg);
    /* Pressed toggle text and the :active fill: the variant's, unless the quiet look sets them. */
    --_gs-button-tone-fg-pressed: var(--gs-button-fg, var(--_gs-button-tone-fg));
    --_gs-button-tone-bg-active: var(--_gs-button-tone-bg-pressed);
    --_gs-button-size-block: var(--gs-size-control-min);
    --_gs-button-size-padding-inline: var(--gs-space-4);
    --_gs-button-size-padding-block: var(--gs-space-1);
    --_gs-button-size-gap: var(--gs-space-2);
    /* initial at m: the var() below is then invalid, so font-size inherits the page's. */
    --_gs-button-size-font-size: initial;
  }

  :host([variant='primary']) {
    --_gs-button-tone-bg: var(--gs-color-action-bg);
    --_gs-button-tone-bg-hover: var(--gs-color-action-bg-hover);
    --_gs-button-tone-bg-pressed: var(--gs-color-action-bg-pressed);
    --_gs-button-tone-fg: var(--gs-color-action-fg);
  }

  :host([variant='success']) {
    --_gs-button-tone-bg: var(--gs-color-success-solid-bg);
    --_gs-button-tone-bg-hover: var(--gs-color-success-solid-bg-hover);
    --_gs-button-tone-bg-pressed: var(--gs-color-success-solid-bg-pressed);
    --_gs-button-tone-fg: var(--gs-color-success-solid-fg);
  }

  :host([variant='warning']) {
    --_gs-button-tone-bg: var(--gs-color-warning-solid-bg);
    --_gs-button-tone-bg-hover: var(--gs-color-warning-solid-bg-hover);
    --_gs-button-tone-bg-pressed: var(--gs-color-warning-solid-bg-pressed);
    --_gs-button-tone-fg: var(--gs-color-warning-solid-fg);
  }

  :host([variant='danger']) {
    --_gs-button-tone-bg: var(--gs-color-danger-solid-bg);
    --_gs-button-tone-bg-hover: var(--gs-color-danger-solid-bg-hover);
    --_gs-button-tone-bg-pressed: var(--gs-color-danger-solid-bg-pressed);
    --_gs-button-tone-fg: var(--gs-color-danger-solid-fg);
  }

  /*
   * Quiet (toolbar.spec.md decision M): a button with no variant inside a <gs-toolbar> (the
   * toolbar hook sets :state(in-toolbar)). No fill at rest, the hover background on hover, a
   * pressed toggle in the solid action colors (decision N), icons in the subtle text color. An
   * explicit variant keeps its own look. Declared before the sizes so a size attribute wins.
   */
  :host(:state(in-toolbar):not([variant])) {
    --_gs-button-tone-bg: transparent;
    --_gs-button-tone-bg-hover: var(--gs-color-surface-hover);
    --_gs-button-tone-bg-active: var(--gs-color-border-subtle);
    --_gs-button-tone-bg-pressed: var(--gs-color-action-bg);
    --_gs-button-tone-fg: var(--gs-color-text);
    --_gs-button-tone-fg-pressed: var(--gs-color-action-fg);
    --_gs-button-size-padding-inline: var(--gs-space-3);
  }

  :host([size='xs']) {
    --_gs-button-size-block: var(--gs-size-control-xs);
    --_gs-button-size-padding-inline: var(--gs-space-2);
    /* 12px text at a 1.25 line height and a 1px border leave no room for padding in 24px. */
    --_gs-button-size-padding-block: var(--gs-space-0);
    --_gs-button-size-gap: var(--gs-space-1);
    --_gs-button-size-font-size: var(--gs-font-size-xs);
  }

  :host([size='s']),
  :host([size='small']) {
    --_gs-button-size-block: var(--gs-size-control-sm);
    --_gs-button-size-padding-inline: var(--gs-space-3);
    --_gs-button-size-gap: var(--gs-space-1);
    --_gs-button-size-font-size: var(--gs-font-size-sm);
  }

  :host([size='l']),
  :host([size='large']) {
    --_gs-button-size-block: var(--gs-size-control-lg);
    --_gs-button-size-padding-inline: var(--gs-space-5);
    --_gs-button-size-font-size: var(--gs-font-size-lg);
  }

  :host([size='xl']) {
    --_gs-button-size-block: var(--gs-size-control-xl);
    --_gs-button-size-padding-inline: var(--gs-space-6);
    --_gs-button-size-gap: var(--gs-space-3);
    --_gs-button-size-font-size: var(--gs-font-size-xl);
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--gs-button-gap, var(--_gs-button-size-gap));
    box-sizing: border-box;
    min-inline-size: var(--gs-button-min-size, var(--_gs-button-size-block));
    min-block-size: var(--gs-button-min-size, var(--_gs-button-size-block));
    margin: var(--gs-space-0);
    padding-block: var(--gs-button-padding-block, var(--_gs-button-size-padding-block));
    padding-inline: var(--gs-button-padding-inline, var(--_gs-button-size-padding-inline));
    border-width: var(--gs-button-border-width, var(--gs-border-width));
    border-style: solid;
    border-color: var(--gs-button-border-color, transparent);
    border-radius: var(--gs-button-radius, var(--gs-radius-button));
    background-color: var(--gs-button-bg, var(--_gs-button-tone-bg));
    box-shadow: var(--gs-button-shadow, none);
    color: var(--gs-button-fg, var(--_gs-button-tone-fg));
    font: inherit;
    font-size: var(--gs-button-font-size, var(--_gs-button-size-font-size));
    line-height: var(--gs-button-line-height, var(--gs-type-label-md-line-height));
    font-weight: var(--gs-button-font-weight, var(--gs-font-weight-medium));
    letter-spacing: inherit;
    text-align: center;
    cursor: pointer;
    transition-property: background-color, border-color, color, box-shadow;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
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
    border-radius: var(--gs-radius-full);
  }

  /* Hover only on devices that hover, so touch does not leave a sticky hover color. */
  @media (hover: hover) {
    [part='base']:hover {
      background-color: var(--gs-button-bg-hover, var(--_gs-button-tone-bg-hover));
    }
  }

  [part='base']:active {
    background-color: var(--gs-button-bg-active, var(--_gs-button-tone-bg-active));
    box-shadow: var(--gs-button-shadow-active, none);
  }

  /* Pressed toggle: the pressed background and an inner ring (the border, which every button has
     at the same width, so nothing moves), so state is not color alone. */
  :host([toggle][pressed]) [part='base'] {
    border-color: var(--gs-button-border-color-pressed, var(--_gs-button-tone-fg));
    background-color: var(--gs-button-bg-pressed, var(--_gs-button-tone-bg-pressed));
    box-shadow: var(--gs-button-shadow-active, none);
    color: var(--gs-button-fg-pressed, var(--_gs-button-tone-fg-pressed));
  }

  /* A quiet pressed toggle is a solid fill: its ring is the fill's own color (no inner ring). */
  :host(:state(in-toolbar):not([variant])[toggle][pressed]) [part='base'] {
    border-color: var(--gs-button-border-color-pressed, var(--_gs-button-tone-bg-pressed));
  }

  /* Quiet icons (the start and end slots) are the subtle text color, except on a pressed fill and
     when disabled, where they follow the text. */
  :host(:state(in-toolbar):not([variant]):not([toggle][pressed]))
    [part='base']:not(:disabled)
    :is([part='start'], [part='end']) {
    color: var(--gs-color-text-subtle);
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='base']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-button-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-button-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-button-focus-ring-offset, var(--gs-focus-ring-offset));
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
    background-color: var(--gs-button-bg-disabled, var(--gs-color-disabled-bg));
    color: var(--gs-button-fg-disabled, var(--gs-color-disabled-fg));
    box-shadow: none;
    cursor: not-allowed;
  }

  :host([toggle][pressed]) [part='base']:disabled {
    border-color: var(--gs-button-fg-disabled, var(--gs-color-disabled-fg));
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
      --gs-button-border-color: ButtonBorder;
      --gs-button-bg-disabled: ButtonFace;
      --gs-button-fg-disabled: GrayText;
    }

    [part='base'],
    :host([toggle][pressed]) [part='base'] {
      box-shadow: none;
    }

    :host([toggle][pressed]) {
      --gs-button-bg-pressed: Highlight;
      --gs-button-fg: HighlightText;
      --gs-button-fg-pressed: HighlightText;
    }

    /* Quiet icons follow the forced text color. */
    :host(:state(in-toolbar)) [part='base'] :is([part='start'], [part='end']) {
      color: inherit;
    }
  }
`;var vi=["default","primary","success","warning","danger"],yi=["xs","s","m","l","xl","small","medium","large"];var Ve=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Ph=["submit","reset","button"];function rl(s){let e=s?.toLowerCase();return e!==void 0&&Ph.includes(e)?e:"button"}var Fh={fromAttribute:s=>rl(s),toAttribute:s=>s};var ce=class extends Dr(g){constructor(){super(...arguments),this.hasStart=!1,this.hasEnd=!1,this.typeValue="button",this.value="",this.toggle=!1,this.pressed=!1,this.variant="default",this.size="m",this.pill=!1,this.forwardHostClick=e=>{Et(this,e,()=>this.renderRoot?.querySelector('[part="base"]'))},this.handleClick=e=>{A(e,()=>this.activate())},this.handleSlotChange=e=>{let t=e.target,r=t.assignedNodes({flatten:!0}).length>0;t.name==="start"?this.hasStart=r:t.name==="end"&&(this.hasEnd=r)}}static{this.styles=mi}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}get type(){return this.typeValue}set type(e){this.typeValue=rl(e)}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.forwardHostClick,{capture:!0})}activate(){this.isDisabled||(this.toggle&&(this.pressed=!this.pressed,this.dispatchEvent(new CustomEvent("gs-toggle",{detail:{pressed:this.pressed},bubbles:!0,composed:!0}))),this.type==="submit"?Wa(this.internals,this.name,this.value):this.type==="reset"&&Ya(this.internals))}[E](){return this.renderRoot?.querySelector('[part="base"]')??null}[O](){return this.internals.states.add("in-toolbar"),{leave:()=>this.internals.states.delete("in-toolbar")}}render(){return h`
      <button
        part="base"
        type="button"
        ?disabled=${this.isDisabled}
        aria-label=${this.label||u}
        aria-pressed=${this.toggle?String(this.pressed):u}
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
    `}};Ve([k()],ce.prototype,"hasStart",void 0);Ve([k()],ce.prototype,"hasEnd",void 0);Ve([l({reflect:!0,useDefault:!0,converter:Fh})],ce.prototype,"type",null);Ve([l({reflect:!0,useDefault:!0})],ce.prototype,"value",void 0);Ve([l()],ce.prototype,"label",void 0);Ve([l({type:Boolean,reflect:!0})],ce.prototype,"toggle",void 0);Ve([l({type:Boolean,reflect:!0})],ce.prototype,"pressed",void 0);Ve([l({reflect:!0,useDefault:!0,converter:S("gs-button",vi,"default")})],ce.prototype,"variant",void 0);Ve([l({reflect:!0,useDefault:!0,converter:S("gs-button",yi,"m","size")})],ce.prototype,"size",void 0);Ve([l({type:Boolean,reflect:!0})],ce.prototype,"pill",void 0);ce=Ve([f("gs-button")],ce);var ve={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Xe=s=>(...e)=>({_$litDirective$:s,values:e}),$e=class{constructor(e){}get _$AU(){return this._$AM._$AU}_$AT(e,t,r){this._$Ct=e,this._$AM=t,this._$Ci=r}_$AS(e,t){return this.update(e,t)}update(e,t){return this.render(...t)}};var{I:Nh}=ja,sl=s=>s;var ol=s=>s.strings===void 0,il=()=>document.createComment(""),Pr=(s,e,t)=>{let r=s._$AA.parentNode,i=e===void 0?s._$AB:e._$AA;if(t===void 0){let o=r.insertBefore(il(),i),n=r.insertBefore(il(),i);t=new Nh(o,n,s,s.options)}else{let o=t._$AB.nextSibling,n=t._$AM,a=n!==s;if(a){let c;t._$AQ?.(s),t._$AM=s,t._$AP!==void 0&&(c=s._$AU)!==n._$AU&&t._$AP(c)}if(o!==i||a){let c=t._$AA;for(;c!==o;){let d=sl(c).nextSibling;sl(r).insertBefore(c,i),c=d}}}return t},At=(s,e,t=s)=>(s._$AI(e,t),s),qh={},Fr=(s,e=qh)=>s._$AH=e,nl=s=>s._$AH,wi=s=>{s._$AR(),s._$AA.remove()};var R=Xe(class extends $e{constructor(s){if(super(s),s.type!==ve.PROPERTY&&s.type!==ve.ATTRIBUTE&&s.type!==ve.BOOLEAN_ATTRIBUTE)throw Error("The `live` directive is not allowed on child or event bindings");if(!ol(s))throw Error("`live` bindings can only contain a single expression")}render(s){return s}update(s,[e]){if(e===q||e===u)return e;let t=s.element,r=s.name;if(s.type===ve.PROPERTY){if(e===t[r])return q}else if(s.type===ve.BOOLEAN_ATTRIBUTE){if(!!e===t.hasAttribute(r))return q}else if(s.type===ve.ATTRIBUTE&&t.getAttribute(r)===e+"")return q;return Fr(s),e}});function L(s){class e extends Dr(s){constructor(){super(...arguments),this.customValidityMessage=""}get labels(){return this.internals.labels}get validity(){return this.syncFormState(),this.internals.validity}get validationMessage(){return this.syncFormState(),this.internals.validationMessage}get willValidate(){return this.internals.willValidate}checkValidity(){return this.syncFormState(),this.internals.checkValidity()}reportValidity(){return this.syncFormState(),this.internals.reportValidity()}setCustomValidity(r){this.customValidityMessage=String(r),this.syncFormState()}formValue(){return{value:null}}validationTarget(){return null}validationAnchor(r){return r}syncFormState(){let{value:r,state:i}=this.formValue();this.internals.setFormValue(r,i);let o=this.validationTarget();o&&(o.setCustomValidity(this.customValidityMessage),!o.willValidate||o.validity.valid?this.internals.setValidity({}):this.internals.setValidity(o.validity,o.validationMessage,this.validationAnchor(o)))}updated(r){super.updated(r),this.syncFormState()}}return e}var xi=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function ki(s){class e extends L(s){constructor(){super(...arguments),this.checkedValue=!1,this.defaultCheckedValue=!1,this.checkedDirty=!1,this.checkedPendingRender=!1,this.required=!1,this.value="on"}get checked(){return(this.checkedPendingRender?null:this.liveChecked())??this.checkedValue}set checked(r){let i=this.checked;this.checkedValue=!!r,this.checkedDirty=!0,this.checkedPendingRender=!0,this.requestUpdate("checked",i),this.requestUpdate(),this.syncFormState()}get defaultChecked(){return this.defaultCheckedValue}set defaultChecked(r){let i=this.defaultCheckedValue;this.defaultCheckedValue=!!r,this.requestUpdate("defaultChecked",i),this.checkedDirty||this.applyDefaultChecked()}liveChecked(){return null}formResetCallback(){this.checkedDirty=!1,this.applyDefaultChecked()}formStateRestoreCallback(r){this.checked=r==="on"}formValue(){return this.checked?{value:this.value,state:"on"}:{value:null,state:"off"}}updated(r){this.checkedPendingRender=!1,super.updated(r),this.setCustomState("checked",this.checked)}applyDefaultChecked(){let r=this.checked;this.checkedValue=this.defaultCheckedValue,this.checkedPendingRender=!0,this.requestUpdate("checked",r),this.requestUpdate(),this.syncFormState()}}return xi([l({attribute:!1})],e.prototype,"checked",null),xi([l({type:Boolean,attribute:"checked",reflect:!0})],e.prototype,"defaultChecked",null),xi([l({type:Boolean,reflect:!0})],e.prototype,"required",void 0),xi([l({reflect:!0,useDefault:!0})],e.prototype,"value",void 0),e}var Nr=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},lr=w`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><circle cx="8" cy="8" r="6.25"/><path d="M8 4.75V8.5"/><path d="M8 11.1v.15"/></svg>`,Ae={fromAttribute:s=>s??"",toAttribute:s=>s===""?null:s};function P(s){class e extends s{constructor(){super(...arguments),this.required=!1,this.hideLabel=!1,this.error="",this.userValidity=!1,this.authorValidity="",this.hasLabel=!1,this.hasHint=!1,this.handleInvalid=()=>{this.userValidity||(this.userValidity=!0,this.requestUpdate())},this.handleSlotChange=()=>{this.requestUpdate()}}connectedCallback(){super.connectedCallback(),this.addEventListener("invalid",this.handleInvalid)}get describedControl(){return null}get describedControls(){let r=this.describedControl;return r?[r]:[]}readDescription(r){return r.ariaDescribedByElements??[]}writeDescription(r,i){r.ariaDescribedByElements=i.length?i:null}applyInvalid(r,i){r.setAttribute("aria-invalid",String(i)),this.internals.ariaInvalid=String(i)}get validationSuppressed(){return this.isDisabled}extraDescription(){return[]}setCustomValidity(r){this.authorValidity=String(r),super.setCustomValidity(this.error||this.authorValidity)}formResetCallback(){super.formResetCallback(),this.userValidity=!1}willUpdate(r){super.willUpdate(r);let i=o=>[...this.children].some(n=>n.getAttribute("slot")===o);this.hasLabel=i("label"),this.hasHint=i("hint")||!!this.hint,r.has("error")&&super.setCustomValidity(this.error||this.authorValidity)}get shownError(){return this.error?this.error:!this.userValidity||this.validationSuppressed?"":this.internals.validationMessage}updated(r){super.updated(r);let i=this.describedControls;if(i.length===0)return;let o=this.shownError,n=this.renderRoot.querySelector('[part="error"]'),a=this.renderRoot.querySelector('[part="error"] [data-text]');n&&a&&a.textContent!==o&&(a.textContent=o,n.hidden=!o);let c=o!=="";for(let d of i)this.applyInvalid(d,c),this.syncDescription(d,n&&o?n:null);this.setCustomState("user-invalid",c)}syncDescription(r,i){let o=this.renderRoot.querySelector('[part="hint"]'),n=this.extraDescription(),a=[o,...n.map(([v])=>v),this.renderRoot.querySelector('[part="error"]')],c=[this.hasHint?o:null,...n.map(([v,y])=>y?v:null),i].filter(v=>v!==null),d=this.readDescription(r),p=d.filter(v=>!a.includes(v)),b=[...c,...p];(b.length!==d.length||b.some((v,y)=>v!==d[y]))&&this.writeDescription(r,b)}renderError(r=!1){return r?h`<span part="error" hidden
            ><span part="error-icon" aria-hidden="true">${lr}</span><span data-text></span
          ></span>`:h`<div part="error" hidden>
            <span part="error-icon" aria-hidden="true">${lr}</span><span data-text></span>
          </div>`}}return Nr([l({type:Boolean,reflect:!0})],e.prototype,"required",void 0),Nr([l()],e.prototype,"label",void 0),Nr([l()],e.prototype,"hint",void 0),Nr([l({type:Boolean,reflect:!0,attribute:"hide-label"})],e.prototype,"hideLabel",void 0),Nr([l({converter:Ae,reflect:!0})],e.prototype,"error",void 0),e}function de(s){class e extends s{constructor(){super(...arguments),this.readOnlyValue=!1}get readOnly(){return this.readOnlyValue}set readOnly(r){let i=this.readOnlyValue,o=!!r;this.readOnlyValue=o,this.hasAttribute("readonly")!==o&&this.toggleAttribute("readonly",o),this.requestUpdate("readOnly",i)}get validationSuppressed(){return super.validationSuppressed||this.readOnly}applyReadOnly(r,i){i?r.setAttribute("aria-readonly","true"):r.removeAttribute("aria-readonly")}updated(r){super.updated(r);let i=this.readOnly&&!this.isDisabled;for(let o of this.describedControls)this.applyReadOnly(o,i)}}return Nr([l({type:Boolean,attribute:"readonly",noAccessor:!0})],e.prototype,"readOnly",null),e}var al=m`
  :host {
    display: inline-block;
    --_gs-field-hint-fg: var(--gs-checkbox-hint-fg, var(--gs-color-text-subtle));
    --_gs-field-error-fg: var(--gs-checkbox-error-fg, var(--gs-color-danger-icon));
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: inline-grid;
    /* The hint and error stack under the label text, in its column (field-parity.visual.md). */
    grid-template-areas:
      'control label'
      '. hint'
      '. error';
    align-items: center;
    column-gap: var(--gs-checkbox-gap, var(--gs-space-2));
    box-sizing: border-box;
    min-inline-size: var(--gs-checkbox-min-size, var(--gs-target-size-min));
    min-block-size: var(--gs-checkbox-min-size, var(--gs-target-size-min));
    color: var(--gs-checkbox-fg, var(--gs-color-text));
    cursor: pointer;
  }

  [part='control'],
  [part='indicator'] {
    grid-area: control;
    justify-self: center;
    inline-size: var(--gs-checkbox-size, var(--gs-size-check));
    block-size: var(--gs-checkbox-size, var(--gs-size-check));
  }

  [part='control'] {
    appearance: none;
    box-sizing: border-box;
    margin: var(--gs-space-0);
    border-width: var(--gs-checkbox-border-width, var(--gs-border-width));
    border-style: solid;
    border-color: var(--gs-checkbox-border-color, var(--gs-color-border));
    border-radius: var(--gs-checkbox-radius, var(--gs-radius-box));
    background-color: var(--gs-checkbox-bg, var(--gs-color-surface));
    cursor: inherit;
    transition-property: background-color, border-color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  /* Clicks pass through the indicator to the input. */
  [part='indicator'] {
    display: block;
    pointer-events: none;
    color: var(--gs-checkbox-indicator-color, var(--gs-color-action-fg));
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

  [part='hint'] {
    grid-area: hint;
  }

  [part='error'] {
    grid-area: error;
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
    transition-duration: var(--gs-motion-duration-medium);
    transition-timing-function: var(--gs-motion-easing);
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
    border-color: var(--gs-checkbox-bg-checked, var(--gs-color-action-bg));
    background-color: var(--gs-checkbox-bg-checked, var(--gs-color-action-bg));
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
      border-color: var(--gs-checkbox-border-color-hover, var(--gs-color-action-bg));
    }

    :host(:state(checked)) [part='base']:hover [part='control'],
    :host(:state(indeterminate)) [part='base']:hover [part='control'] {
      border-color: var(--gs-checkbox-bg-checked-hover, var(--gs-color-action-bg-hover));
      background-color: var(--gs-checkbox-bg-checked-hover, var(--gs-color-action-bg-hover));
    }
  }

  /*
   * Read-only (field-parity.spec.md, decision G; visual spec, open item 1): a raised fill, and a
   * neutral fill with a surface mark when checked, so it reads as fixed without looking disabled.
   * No hover change. Disabled wins, so none of this applies while disabled.
   */
  :host([readonly]:not(:state(disabled))) [part='base'] {
    cursor: default;
  }

  :host([readonly]:not(:state(disabled))) [part='control'],
  :host([readonly]:not(:state(disabled))) [part='base']:hover [part='control'] {
    border-color: var(--gs-checkbox-border-color, var(--gs-color-border));
    background-color: var(--gs-checkbox-bg-readonly, var(--gs-color-surface-raised));
  }

  :host([readonly]:not(:state(disabled)):state(checked)) [part='control'],
  :host([readonly]:not(:state(disabled)):state(checked)) [part='base']:hover [part='control'],
  :host([readonly]:not(:state(disabled)):state(indeterminate)) [part='control'],
  :host([readonly]:not(:state(disabled)):state(indeterminate))
    [part='base']:hover
    [part='control'] {
    border-color: var(--gs-checkbox-bg-checked-readonly, var(--gs-color-text-subtle));
    background-color: var(--gs-checkbox-bg-checked-readonly, var(--gs-color-text-subtle));
  }

  :host([readonly]:not(:state(disabled))) [part='indicator'] {
    color: var(--gs-checkbox-indicator-color, var(--gs-color-surface));
  }

  /* User-invalid: a danger edge on the box, after the checked, hover, and read-only rules. */
  :host(:state(user-invalid)) [part='control'],
  :host(:state(user-invalid)) [part='base']:hover [part='control'] {
    border-color: var(--gs-checkbox-border-color-invalid, var(--gs-color-danger-border));
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='control']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-checkbox-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-checkbox-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-checkbox-focus-ring-offset, var(--gs-focus-ring-offset));
  }

  [part='control']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /* Disabled: own attribute or a disabled ancestor. After the checked rules, so it wins. */
  :host(:state(disabled)) [part='base'] {
    color: var(--gs-checkbox-fg-disabled, var(--gs-color-disabled-fg));
    cursor: not-allowed;
  }

  :host(:state(disabled)) [part='control'],
  :host(:state(disabled)) [part='base']:hover [part='control'] {
    border-color: var(--gs-checkbox-border-color-disabled, var(--gs-color-disabled-fg));
    background-color: var(--gs-checkbox-bg-disabled, var(--gs-color-disabled-bg));
  }

  :host(:state(disabled)) [part='hint'] {
    color: var(--gs-checkbox-fg-disabled, var(--gs-color-disabled-fg));
  }

  :host(:state(disabled)) [part='indicator'] {
    color: var(--gs-checkbox-fg-disabled, var(--gs-color-disabled-fg));
  }

  /*
   * Forced colors: give the box a ButtonText edge on Canvas, draw the indicator in CanvasText
   * (checked keeps the Canvas background, so state is shown by the mark, not by fill), and use
   * GrayText for disabled. System colors are set only as token values (CLAUDE.md section 4).
   */
  @media (forced-colors: active) {
    :host {
      --gs-checkbox-border-color: ButtonText;
      --gs-checkbox-border-color-hover: ButtonText;
      --gs-checkbox-bg: Canvas;
      --gs-checkbox-bg-checked: Canvas;
      --gs-checkbox-bg-checked-hover: Canvas;
      --gs-checkbox-indicator-color: CanvasText;
      --gs-checkbox-border-color-disabled: GrayText;
      --gs-checkbox-bg-disabled: Canvas;
      --gs-checkbox-fg-disabled: GrayText;
      --gs-checkbox-bg-readonly: Canvas;
      --gs-checkbox-bg-checked-readonly: Canvas;
      --gs-checkbox-border-color-invalid: CanvasText;
      --gs-checkbox-hint-fg: CanvasText;
      --gs-checkbox-error-fg: CanvasText;
    }

    /* The checked rule paints the border with the checked background; keep the edge, hovered
       too (the hover rules are more specific; found in Stage 10). */
    :host(:state(checked):not(:state(disabled))) [part='control'],
    :host(:state(checked):not(:state(disabled))) [part='base']:hover [part='control'],
    :host(:state(indeterminate):not(:state(disabled))) [part='control'],
    :host(:state(indeterminate):not(:state(disabled))) [part='base']:hover [part='control'],
    :host([readonly]:not(:state(disabled)):state(checked)) [part='control'],
    :host([readonly]:not(:state(disabled)):state(checked)) [part='base']:hover [part='control'],
    :host([readonly]:not(:state(disabled)):state(indeterminate)) [part='control'],
    :host([readonly]:not(:state(disabled)):state(indeterminate))
      [part='base']:hover
      [part='control'] {
      border-color: var(--gs-checkbox-border-color);
    }

    :host(:state(user-invalid)) [part='control'] {
      border-color: var(--gs-checkbox-border-color-invalid);
    }
  }
`;var he=m`
  :host {
    --_gs-field-icon-size: var(--gs-control-size);
  }

  [part='hint'][hidden],
  [part='error'][hidden] {
    display: none;
  }

  [part='hint'] {
    color: var(--_gs-field-hint-fg);
  }

  [part='error'] {
    display: flex;
    align-items: start;
    gap: var(--gs-space-1);
    color: var(--_gs-field-error-fg);
  }

  /* The icon sits on the first line of the message. */
  [part='error-icon'] {
    display: inline-flex;
    flex: none;
    margin-block-start: calc((1lh - var(--_gs-field-icon-size)) / 2);
  }

  [part='error-icon'] svg {
    display: block;
    inline-size: var(--_gs-field-icon-size);
    block-size: var(--_gs-field-icon-size);
  }
`;var No=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},qr=class extends de(P(ki(g))){constructor(){super(...arguments),this.indeterminateValue=!1,this.indeterminatePendingRender=!1,this.cancelReadOnlyClick=e=>{this.readOnly&&!this.isDisabled&&e.composedPath()[0]===this.input&&e.preventDefault()},this.forwardHostClick=e=>{e.composedPath()[0]===this&&(e.stopImmediatePropagation(),this.input?.click())},this.handleLabelClick=e=>{e.composedPath()[0]!==this.input&&e.stopPropagation()},this.handleInput=e=>{let t=e.target;this.checked=t.checked,this.indeterminate=t.indeterminate,this.userValidity=!0},this.handleChange=()=>{this.dispatchEvent(new Event("change",{bubbles:!0}))}}static{this.styles=[he,al]}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}get indeterminate(){let e=this.input;return e&&!this.indeterminatePendingRender?e.indeterminate:this.indeterminateValue}set indeterminate(e){let t=this.indeterminate;this.indeterminateValue=!!e,this.indeterminatePendingRender=!0,this.requestUpdate("indeterminate",t),this.requestUpdate()}get describedControl(){return this.input}get input(){return this.renderRoot?.querySelector('[part="control"]')??null}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.forwardHostClick,{capture:!0}),this.addEventListener("click",this.cancelReadOnlyClick,{capture:!0})}updated(e){this.indeterminatePendingRender=!1,super.updated(e),this.setCustomState("indeterminate",this.indeterminate)}liveChecked(){return this.input?.checked??null}validationTarget(){let e=this.input;return e?(this.checkedPendingRender&&(e.checked=this.checked),e.required=this.required,e):null}[E](){return this.input}render(){return h`
      <label part="base" @click=${this.handleLabelClick}>
        <input
          part="control"
          type="checkbox"
          .checked=${R(this.checked)}
          .indeterminate=${R(this.indeterminate)}
          ?disabled=${this.isDisabled}
          ?required=${this.required}
          aria-labelledby="label"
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
        <span part="label" id="label"><slot>${this.label??""}</slot></span>
        <span part="hint" ?hidden=${!this.hasHint}
          ><slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot></span
        >
        ${this.renderError(!0)}
      </label>
    `}};No([l({type:Boolean})],qr.prototype,"indeterminate",null);No([l()],qr.prototype,"label",void 0);qr=No([f("gs-checkbox")],qr);var ll=m`
  :host {
    display: inline-block;
    --_gs-field-hint-fg: var(--gs-switch-hint-fg, var(--gs-color-text-subtle));
    --_gs-field-error-fg: var(--gs-switch-error-fg, var(--gs-color-danger-icon));
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: inline-grid;
    /* The hint and error stack under the label text, in its column (field-parity.visual.md). */
    grid-template-areas:
      'track label'
      '. hint'
      '. error';
    align-items: center;
    column-gap: var(--gs-switch-gap, var(--gs-space-2));
    box-sizing: border-box;
    min-inline-size: var(--gs-switch-min-size, var(--gs-target-size-min));
    min-block-size: var(--gs-switch-min-size, var(--gs-target-size-min));
    color: var(--gs-switch-fg, var(--gs-color-text));
    cursor: pointer;
  }

  [part='track'] {
    grid-area: track;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    box-sizing: border-box;
    inline-size: var(--gs-switch-track-inline-size, var(--gs-size-switch-inline));
    block-size: var(--gs-switch-track-block-size, var(--gs-size-switch-block));
    /* Keeps the thumb off the border at both ends, as it is above and below. */
    padding-inline: var(--gs-switch-border-width, var(--gs-border-width));
    border-width: var(--gs-switch-border-width, var(--gs-border-width));
    border-style: solid;
    border-color: var(--gs-switch-border-color, var(--gs-color-border));
    border-radius: var(--gs-switch-radius, var(--gs-radius-full));
    background-color: var(--gs-switch-track-bg, var(--gs-color-surface));
    transition-property: background-color, border-color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part='thumb'] {
    flex: none;
    inline-size: var(--gs-switch-thumb-size, var(--gs-size-switch-thumb));
    block-size: var(--gs-switch-thumb-size, var(--gs-size-switch-thumb));
    margin-inline-start: var(--gs-space-0);
    border-radius: var(--gs-switch-radius, var(--gs-radius-full));
    background-color: var(--gs-switch-thumb-bg, var(--gs-color-border));
    transition-property: margin-inline-start, background-color;
    transition-duration: var(--gs-motion-duration-medium);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part='label'] {
    grid-area: label;
  }

  [part='hint'] {
    grid-area: hint;
  }

  [part='error'] {
    grid-area: error;
  }

  /* On: the thumb moves to inline-end (left in RTL) and the track fills. */
  :host(:state(checked)) [part='track'] {
    border-color: var(--gs-switch-track-bg-checked, var(--gs-color-action-bg));
    background-color: var(--gs-switch-track-bg-checked, var(--gs-color-action-bg));
  }

  /* Travel = track width minus the thumb, both borders, and both inline paddings. */
  :host(:state(checked)) [part='thumb'] {
    margin-inline-start: calc(
      var(--gs-switch-track-inline-size, var(--gs-size-switch-inline)) - var(
          --gs-switch-thumb-size,
          var(--gs-size-switch-thumb)
        ) -
        4 * var(--gs-switch-border-width, var(--gs-border-width))
    );
    background-color: var(--gs-switch-thumb-bg-checked, var(--gs-color-action-fg));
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
      border-color: var(--gs-switch-border-color-hover, var(--gs-color-action-bg));
    }

    :host(:state(checked)) [part='base']:hover [part='track'] {
      border-color: var(--gs-switch-track-bg-checked-hover, var(--gs-color-action-bg-hover));
      background-color: var(--gs-switch-track-bg-checked-hover, var(--gs-color-action-bg-hover));
    }
  }

  /*
   * Read-only (field-parity.spec.md, decision G; visual spec, open item 1): a raised track when
   * off; a neutral track with a surface thumb when on. No hover change. Disabled wins.
   */
  :host([readonly]:not(:state(disabled))) [part='base'] {
    cursor: default;
  }

  :host([readonly]:not(:state(disabled))) [part='track'],
  :host([readonly]:not(:state(disabled))) [part='base']:hover [part='track'] {
    border-color: var(--gs-switch-border-color, var(--gs-color-border));
    background-color: var(--gs-switch-bg-readonly, var(--gs-color-surface-raised));
  }

  :host([readonly]:not(:state(disabled)):state(checked)) [part='track'],
  :host([readonly]:not(:state(disabled)):state(checked)) [part='base']:hover [part='track'] {
    border-color: var(--gs-switch-bg-checked-readonly, var(--gs-color-text-subtle));
    background-color: var(--gs-switch-bg-checked-readonly, var(--gs-color-text-subtle));
  }

  :host([readonly]:not(:state(disabled)):state(checked)) [part='thumb'] {
    background-color: var(--gs-switch-thumb-bg-checked, var(--gs-color-surface));
  }

  /* User-invalid: a danger edge on the track, after the on, hover, and read-only rules. */
  :host(:state(user-invalid)) [part='track'],
  :host(:state(user-invalid)) [part='base']:hover [part='track'] {
    border-color: var(--gs-switch-border-color-invalid, var(--gs-color-danger-border));
  }

  /* Focus: the host is the focus target; the ring goes around track and label. */
  :host(:focus-visible) {
    outline-style: solid;
    outline-width: var(--gs-switch-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-switch-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-switch-focus-ring-offset, var(--gs-focus-ring-offset));
  }

  :host(:focus:not(:focus-visible)) {
    outline-style: none;
  }

  /* Disabled: own attribute or a disabled ancestor. After the on and hover rules, so it wins. */
  :host(:state(disabled)) [part='base'] {
    color: var(--gs-switch-fg-disabled, var(--gs-color-disabled-fg));
    cursor: not-allowed;
  }

  :host(:state(disabled)) [part='track'],
  :host(:state(disabled)) [part='base']:hover [part='track'] {
    border-color: var(--gs-switch-fg-disabled, var(--gs-color-disabled-fg));
    background-color: var(--gs-switch-bg-disabled, var(--gs-color-disabled-bg));
  }

  :host(:state(disabled)) [part='hint'] {
    color: var(--gs-switch-fg-disabled, var(--gs-color-disabled-fg));
  }

  :host(:state(disabled)) [part='thumb'] {
    background-color: var(--gs-switch-fg-disabled, var(--gs-color-disabled-fg));
  }

  /*
   * Forced colors: browsers give an ARIA role no system colors, so set them all. The track has
   * a ButtonText edge; the thumb is ButtonText on Canvas when off and HighlightText on
   * Highlight when on; disabled uses GrayText. The thumb's position still shows the state.
   * System colors are set only as token values (CLAUDE.md section 4).
   */
  @media (forced-colors: active) {
    :host {
      --gs-switch-border-color: ButtonText;
      --gs-switch-border-color-hover: ButtonText;
      --gs-switch-track-bg: Canvas;
      --gs-switch-track-bg-checked: Highlight;
      --gs-switch-track-bg-checked-hover: Highlight;
      --gs-switch-thumb-bg: ButtonText;
      --gs-switch-thumb-bg-checked: HighlightText;
      --gs-switch-bg-disabled: Canvas;
      --gs-switch-fg-disabled: GrayText;
      --gs-switch-bg-readonly: Canvas;
      --gs-switch-bg-checked-readonly: Highlight;
      --gs-switch-border-color-invalid: CanvasText;
      --gs-switch-hint-fg: CanvasText;
      --gs-switch-error-fg: CanvasText;
    }
  }
`;var cl=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function Uh(s){s.role="switch"}var _s=class extends de(P(ki(g))){static{this.styles=[he,ll]}constructor(){super(),this.spaceDown=!1,this.description=[],this.inToolbar=!1,this.handleClick=e=>{e.defaultPrevented||this.isDisabled||this.readOnly||(this.checked=!this.checked,this.userValidity=!0,this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleKeydown=e=>{this.isOwnKey(e)&&(e.key===" "?(e.preventDefault(),this.spaceDown=!0):e.key==="Enter"&&(e.preventDefault(),e.repeat||this.click()))},this.handleKeyup=e=>{e.key!==" "||!this.spaceDown||(this.spaceDown=!1,this.isOwnKey(e)&&(e.preventDefault(),this.click()))},this.handleBlur=()=>{this.spaceDown=!1},Uh(this.internals),this.addEventListener("click",this.handleClick),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("keyup",this.handleKeyup),this.addEventListener("blur",this.handleBlur)}get validationInput(){return this.renderRoot?.querySelector("input")??null}updated(e){super.updated(e);let t=this.internals;t.ariaChecked=String(this.checked),t.ariaDisabled=this.isDisabled?"true":null,t.ariaRequired=this.required?"true":null;let r=this.renderRoot.querySelector('[part="label"]');r&&t.ariaLabelledByElements?.[0]!==r&&(t.ariaLabelledByElements=[r]),this.isDisabled?(this.removeAttribute("tabindex"),this.matches(":focus")&&this.blur()):this.inToolbar||this.setAttribute("tabindex","0")}applyInvalid(e,t){this.internals.ariaInvalid=String(t)}get describedControl(){return this.hasUpdated?this:null}readDescription(){return this.description}writeDescription(e,t){this.description=t,this.internals.ariaDescribedByElements=t.length?t:null}[xs](e,t){let r=this.description.filter(i=>i!==e);this.writeDescription(this,t?[...r,e]:r)}applyReadOnly(e,t){this.internals.ariaReadOnly=t?"true":null}[O](){return this.inToolbar=!0,{setStop:e=>{this.isDisabled?this.removeAttribute("tabindex"):this.setAttribute("tabindex",e?"0":"-1")},leave:()=>{this.inToolbar=!1,this.requestUpdate()}}}validationTarget(){let e=this.validationInput;return e?(e.checked=this.checked,e.required=this.required,e.disabled=this.isDisabled,e):null}validationAnchor(){return this}isOwnKey(e){return e.composedPath()[0]===this&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!this.isDisabled}render(){return h`
      <span part="base">
        <span part="track" aria-hidden="true"><span part="thumb"></span></span>
        <span part="label"><slot>${this.label??""}</slot></span>
        <span part="hint" ?hidden=${!this.hasHint}
          ><slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot></span
        >
        ${this.renderError(!0)}
        <input type="checkbox" hidden tabindex="-1" aria-hidden="true" />
      </span>
    `}};cl([l()],_s.prototype,"label",void 0);_s=cl([f("gs-switch")],_s);var hl=Symbol.for(""),Bh=s=>{if(s?.r===hl)return s?._$litStatic$},_i=s=>({_$litStatic$:s,r:hl});var dl=new Map,qo=s=>(e,...t)=>{let r=t.length,i,o,n=[],a=[],c,d=0,p=!1;for(;d<r;){for(c=e[d];d<r&&(o=t[d],(i=Bh(o))!==void 0);)c+=i+e[++d],p=!0;d!==r&&a.push(o),n.push(c),d++}if(d===r&&n.push(e[r]),p){let b=n.join("$$lit$$");(e=dl.get(b))===void 0&&(n.raw=n,dl.set(b,e=n)),t=a}return s(e,...t)},Uo=qo(h),Nm=qo(w),qm=qo(Ua);var Vh=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function cr(s,e,t,r,i){let o={...i,open:t};return s.dispatchEvent(new CustomEvent(e,{detail:o,bubbles:!0,composed:!0,cancelable:r}))}function I(s){class e extends s{constructor(){super(...arguments),this.open=!1}show(){this.open=!0}hide(){this.open=!1}toggle(r){return this.open=r??!this.open,this.open}requestOpen(r,i=!0,o){return r===this.open||!cr(this,r?"gs-before-open":"gs-before-close",r,i)?!1:(this.open=r,this.performUpdate(),o?.(),cr(this,r?"gs-open":"gs-close",r,!1),!0)}}return Vh([l({type:Boolean,reflect:!0})],e.prototype,"open",void 0),e}var ul=m`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  /* The heading only carries semantics: the button inside it keeps its own look. */
  [part='heading'] {
    margin: var(--gs-space-0);
    font: inherit;
    letter-spacing: inherit;
  }

  [part='button'] {
    display: flex;
    align-items: center;
    gap: var(--gs-disclosure-gap, var(--gs-space-2));
    box-sizing: border-box;
    /* A button sizes to its content even as a flex container; an accordion sets 100%. */
    inline-size: var(--gs-disclosure-button-inline-size, auto);
    min-block-size: var(--gs-disclosure-min-size, var(--gs-target-size-min));
    min-inline-size: var(--gs-disclosure-min-size, var(--gs-target-size-min));
    margin: var(--gs-space-0);
    padding-block: var(--gs-disclosure-padding-block, var(--gs-space-2));
    padding-inline: var(--gs-disclosure-padding-inline, var(--gs-space-2));
    border-style: none;
    border-radius: var(--gs-disclosure-radius, var(--gs-radius-button));
    background-color: var(--gs-disclosure-bg, transparent);
    color: var(--gs-disclosure-fg, var(--gs-color-text));
    font: inherit;
    font-weight: var(--gs-disclosure-font-weight, var(--gs-font-weight-strong));
    letter-spacing: inherit;
    text-align: start;
    cursor: pointer;
    transition-property: background-color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part='icon'] {
    display: inline-flex;
    flex: none;
    inline-size: var(--gs-disclosure-icon-size, var(--gs-control-size));
    block-size: var(--gs-disclosure-icon-size, var(--gs-control-size));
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
      background-color: var(--gs-disclosure-bg-hover, var(--gs-color-surface-hover));
    }
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='button']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-disclosure-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-disclosure-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-disclosure-focus-ring-offset, var(--gs-focus-ring-offset));
  }

  [part='button']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /* Opening and closing (M1–M7). */
  [part='content'] {
    --_motion: var(--gs-disclosure-motion-duration, var(--gs-motion-duration-medium));
    opacity: 1;
    transition-property: opacity, padding, block-size, content-visibility;
    transition-duration: var(--_motion);
    transition-timing-function: var(--gs-disclosure-motion-easing, var(--gs-motion-easing));
    transition-behavior: allow-discrete;
  }

  :host([open]) [part='content'] {
    padding: var(--gs-disclosure-content-padding, var(--gs-space-2));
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
      overflow-clip-margin: calc(var(--gs-focus-ring-width) + var(--gs-focus-ring-offset));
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
`;var Cs=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},jh=_i("div"),Gh=_i("section"),Hh=new Map([1,2,3,4,5,6].map(s=>[s,_i(`h${s}`)])),Qe=class extends I(g){constructor(){super(...arguments),this.region=!1,this.focusWasInContent=!1,this.handleClick=()=>{this.requestOpen(!this.open)},this.handleBeforeMatch=e=>{!this.requestOpen(!0)&&!this.open&&e.currentTarget.setAttribute("hidden","until-found")}}static{this.styles=ul}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}get defaultIconPlacement(){return"start"}willUpdate(e){super.willUpdate(e);let t=this.iconPlacement;e.has("iconPlacement")&&t!==void 0&&!bt.includes(t)&&re(this.localName,String(t),bt,this.defaultIconPlacement,"icon-placement"),this.focusWasInContent=e.has("open")&&e.get("open")===!0&&!this.open&&this.focusIsInContent()}updated(e){super.updated(e),this.focusWasInContent&&(this.focusWasInContent=!1,this.renderRoot.querySelector('[part="button"]')?.focus())}focusIsInContent(){let e=document.activeElement;if(!e||e===this||!this.contains(e))return!1;for(let t=e;t&&t!==this;t=t.parentElement)if(t.parentElement===this)return t.getAttribute("slot")!=="summary";return!1}render(){let e=h`
      <button
        part="button"
        id="button"
        type="button"
        aria-expanded=${String(this.open)}
        aria-controls="content"
        aria-label=${this.label||u}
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
    `,t=this.headingLevel===void 0?void 0:Hh.get(this.headingLevel),r=t?Uo`<${t} part="heading">${e}</${t}>`:e,i=this.region&&this.open,o=i?Gh:jh;return h`
      <div part="base">
        ${r}
        ${Uo`<${o}
          part="content"
          id="content"
          aria-labelledby=${i?"button":u}
          hidden=${this.open?u:"until-found"}
          data-enter=${i&&this.hasUpdated?"":u}
          @beforematch=${this.handleBeforeMatch}
        >
          <slot></slot>
        </${o}>`}
      </div>
    `}};Cs([l()],Qe.prototype,"label",void 0);Cs([l({type:Number,attribute:"heading-level"})],Qe.prototype,"headingLevel",void 0);Cs([l({type:Boolean,reflect:!0})],Qe.prototype,"region",void 0);Cs([l({attribute:"icon-placement",reflect:!0})],Qe.prototype,"iconPlacement",void 0);Qe=Cs([f("gs-disclosure")],Qe);function Oe(s,e){s.matches(":popover-open")||s.showPopover({source:e})}var pl={top:"block-start",bottom:"block-end",start:"inline-start",end:"inline-end"};function Ci(s,e){return pl[s]??pl[e]}function ye(s){s.matches(":popover-open")&&s.hidePopover()}var Kh=typeof CSS>"u"||CSS.supports("position-visibility","anchor-visible")?"anchor-visible":"anchors-visible",Re=m`
  /*
   * Motion: the popup fades in and grows from --gs-motion-overlay-scale as it opens, and fades
   * and shrinks back as it closes. A component sets the duration through the private
   * --_gs-popup-motion-duration from its own token (default: the short motion duration).
   * \`overlay\` and \`display\` are transitioned so the closing fade shows where the engine can
   * transition them (Chromium; WebKit for all but the last popup; Firefox not at all: CLAUDE.md
   * section 5, Toast); elsewhere the popup goes at once. Nothing waits for the transition, so
   * focus and events are unchanged. Reduced motion zeroes the duration (tokens.css).
   */
  [popover] {
    transition-property: opacity, scale, overlay, display;
    transition-duration: var(--_gs-popup-motion-duration, var(--gs-motion-duration-short));
    transition-timing-function: var(--gs-motion-easing);
    transition-behavior: allow-discrete;
  }

  [popover]:not(:popover-open) {
    opacity: 0;
    scale: var(--gs-motion-overlay-scale);
  }

  @starting-style {
    [popover]:popover-open {
      opacity: 0;
      scale: var(--gs-motion-overlay-scale);
    }
  }

  [popover] {
    position-anchor: auto;
    position-try-fallbacks: flip-block, flip-inline;
    position-visibility: ${oi(Kh)};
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
   * (like a native select), instead of centered. Only the block-end side is built (Select).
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
   * private --_gs-popup-max-block-size; the default is the semantic popup token. The side
   * with more room is tried first, so a long list opens where it has space instead of shrinking.
   * Known defect: WebKit reports support for position-try-order but ignores it, so there a
   * list near the bottom of the viewport stays below, squeezed into the space left (measured in
   * Select's Stage 6; accepted 2026-11-12).
   */
  [popover][data-scroll] {
    max-block-size: min(var(--_gs-popup-max-block-size, var(--gs-popup-max-block-size)), 100%);
    overflow-y: auto;
    position-try-order: most-block-size;
  }
`;var gl=m`
  /*
   * The tooltip is drawn in the top layer, placed from its trigger, so the host needs no place
   * in the page. Out of flow, it takes no flex or grid slot and adds no gap when it opens: in a
   * flex row with a gap, an open host moved its neighbors (found 2026-12-14). It is \`display:
   * none\` while closed, so its description still resolves (CLAUDE.md section 5, Tooltip).
   */
  :host {
    display: inline;
    position: absolute;
    transition-property: display;
    transition-duration: var(--_gs-popup-motion-duration);
    transition-behavior: allow-discrete;
    --_gs-popup-motion-duration: var(--gs-tooltip-motion-duration, var(--gs-motion-duration-short));
  }

  :host(:not([open])),
  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    box-sizing: border-box;
    max-inline-size: var(--gs-tooltip-max-inline-size, var(--gs-popup-max-inline-size));
    overflow: visible;
    padding-block: var(--gs-tooltip-padding-block, var(--gs-space-1));
    padding-inline: var(--gs-tooltip-padding-inline, var(--gs-space-2));
    border-style: solid;
    border-width: var(--gs-tooltip-border-width, var(--gs-border-width));
    border-color: var(--gs-tooltip-border-color, var(--gs-color-surface-inverse));
    border-radius: var(--gs-tooltip-radius, var(--gs-radius-box));
    background-color: var(--gs-tooltip-bg, var(--gs-color-surface-inverse));
    color: var(--gs-tooltip-fg, var(--gs-color-text-inverse));
    box-shadow: var(--gs-tooltip-shadow, var(--gs-shadow-raised));
    font: inherit;
    letter-spacing: inherit;
    overflow-wrap: break-word;
  }

  [part='base'][data-placement='block-start'] {
    margin-block-end: var(--gs-tooltip-offset, var(--gs-space-1));
  }

  [part='base'][data-placement='block-end'] {
    margin-block-start: var(--gs-tooltip-offset, var(--gs-space-1));
  }

  [part='base'][data-placement='inline-start'] {
    margin-inline-end: var(--gs-tooltip-offset, var(--gs-space-1));
  }

  [part='base'][data-placement='inline-end'] {
    margin-inline-start: var(--gs-tooltip-offset, var(--gs-space-1));
  }

  @media (forced-colors: active) {
    :host {
      --gs-tooltip-bg: Canvas;
      --gs-tooltip-fg: CanvasText;
      --gs-tooltip-border-color: CanvasText;
      --gs-tooltip-shadow: none;
    }
  }
`;var dr=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function Wh(s){s.role="tooltip"}var Ot={open:null};function Yh(){let s=document.activeElement;for(;s?.shadowRoot?.activeElement;)s=s.shadowRoot.activeElement;return s}function fl(s){return s.matches(":disabled")||s.disabled===!0}var Ze=class extends I(g){static{this.styles=[Re,gl]}constructor(){super(),this.internals=this.attachInternals(),this.explicitTrigger=null,this.linkedTrigger=null,this.linkedTargets=[],this.pointerOnTrigger=!1,this.pointerOnTooltip=!1,this.keyboardFocused=!1,this.dismissed=!1,this.observer=null,this.htmlFor="",this.placement="top",this.hoverDelay=500,this.focusDelay=0,this.closeDelay=150,this.handleTriggerPointerEnter=e=>{e.pointerType!=="touch"&&(this.pointerOnTrigger=!0,this.scheduleOpen(this.hoverDelay))},this.handleTriggerPointerLeave=e=>{e.pointerType!=="touch"&&(this.pointerOnTrigger=!1,this.scheduleClose())},this.handleTooltipPointerEnter=()=>{this.pointerOnTooltip=!0,clearTimeout(this.closeTimer)},this.handleTooltipPointerLeave=()=>{this.pointerOnTooltip=!1,this.scheduleClose()},this.handleTriggerFocusIn=()=>{Yh()?.matches(":focus-visible")&&(this.keyboardFocused=!0,this.scheduleOpen(this.focusDelay))},this.handleTriggerFocusOut=()=>{this.keyboardFocused&&(this.keyboardFocused=!1,!(this.pointerOnTrigger||this.pointerOnTooltip)&&(this.clearTimers(),this.dismissed=!1,this.open&&this.requestOpen(!1)))},this.handleDocumentKeydown=e=>{e.key!=="Escape"||!this.open||(e.preventDefault(),e.stopPropagation(),this.clearTimers(),this.dismissed=!0,this.requestOpen(!1,!1))},Wh(this.internals)}get trigger(){return this.explicitTrigger?this.explicitTrigger:this.htmlFor?this.getRootNode().getElementById?.(this.htmlFor)??null:null}set trigger(e){let t=this.trigger;this.explicitTrigger=e,this.requestUpdate("trigger",t)}connectedCallback(){super.connectedCallback(),!this.trigger&&document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",()=>this.requestUpdate(),{once:!0})}disconnectedCallback(){super.disconnectedCallback(),this.clearTimers(),this.stopWatchingWhileOpen(),this.unlinkTrigger(),Ot.open===this&&(Ot.open=null)}show(){this.trigger&&super.show()}toggle(e){return this.trigger?super.toggle(e):!1}willUpdate(e){super.willUpdate(e),this.open&&!this.trigger&&(this.open=!1)}updated(e){if(super.updated(e),(this.trigger!==this.linkedTrigger||!this.linkedTargets.length)&&this.linkTrigger(),e.has("open")){let t=this.renderRoot.querySelector('[part="base"]');this.open&&this.trigger instanceof HTMLElement?(Ot.open&&Ot.open!==this&&Ot.open.closeForAnother(),Ot.open=this,Oe(t,this.anchorElement(this.trigger)),this.watchWhileOpen()):(ye(t),this.stopWatchingWhileOpen(),Ot.open===this&&(Ot.open=null))}}anchorElement(e){let[t,...r]=this.linkedTargets;return!r.length&&t instanceof HTMLElement&&t.getClientRects().length?t:e}closeForAnother(){this.clearTimers(),this.requestOpen(!1)}clearTimers(){clearTimeout(this.openTimer),clearTimeout(this.closeTimer),this.openTimer=void 0,this.closeTimer=void 0}watchWhileOpen(){document.addEventListener("keydown",this.handleDocumentKeydown,{capture:!0}),this.observer||(this.observer=new MutationObserver(()=>{let e=this.linkedTrigger;this.open&&(!e?.isConnected||fl(e))&&this.hide()}),this.observer.observe(document,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["disabled"]}))}stopWatchingWhileOpen(){document.removeEventListener("keydown",this.handleDocumentKeydown,{capture:!0}),this.observer?.disconnect(),this.observer=null}scheduleOpen(e){if(clearTimeout(this.closeTimer),this.open||this.dismissed||this.openTimer!==void 0)return;let t=this.linkedTrigger;if(!t||fl(t))return;let r=()=>{this.openTimer=void 0,(this.pointerOnTrigger||this.keyboardFocused)&&this.requestOpen(!0)};e<=0?r():this.openTimer=setTimeout(r,e)}scheduleClose(){this.pointerOnTrigger||this.pointerOnTooltip||this.keyboardFocused||(clearTimeout(this.openTimer),this.openTimer=void 0,this.dismissed=!1,this.open&&(clearTimeout(this.closeTimer),this.closeTimer=setTimeout(()=>{this.closeTimer=void 0,!this.pointerOnTrigger&&!this.pointerOnTooltip&&!this.keyboardFocused&&this.requestOpen(!1)},this.closeDelay)))}linkTrigger(){this.unlinkTrigger();let e=this.trigger;if(!e||!this.isConnected)return;if(e.localName.startsWith("gs-")&&!customElements.get(e.localName)){customElements.whenDefined(e.localName).then(()=>{this.isConnected&&this.trigger===e&&this.linkedTrigger!==e&&this.linkTrigger()});return}this.linkedTrigger=e,e.addEventListener("pointerenter",this.handleTriggerPointerEnter),e.addEventListener("pointerleave",this.handleTriggerPointerLeave),e.addEventListener("focusin",this.handleTriggerFocusIn),e.addEventListener("focusout",this.handleTriggerFocusOut),this.linkedTargets=Fo(e,this);let t=e.updateComplete;!this.linkedTargets.length&&t&&t.then(()=>{this.linkedTrigger===e&&!this.linkedTargets.length&&this.isConnected&&(this.linkedTargets=Fo(e,this))})}unlinkTrigger(){let e=this.linkedTrigger;e&&(e.removeEventListener("pointerenter",this.handleTriggerPointerEnter),e.removeEventListener("pointerleave",this.handleTriggerPointerLeave),e.removeEventListener("focusin",this.handleTriggerFocusIn),e.removeEventListener("focusout",this.handleTriggerFocusOut)),this.pointerOnTrigger=!1,this.keyboardFocused=!1;for(let t of this.linkedTargets)el(t,this);this.linkedTrigger=null,this.linkedTargets=[]}render(){return h`
      <div
        part="base"
        popover="manual"
        data-placement=${Ci(this.placement,"top")}
        @pointerenter=${this.handleTooltipPointerEnter}
        @pointerleave=${this.handleTooltipPointerLeave}
      >
        <slot></slot>
      </div>
    `}};dr([l({attribute:"for",reflect:!0,useDefault:!0})],Ze.prototype,"htmlFor",void 0);dr([l({attribute:!1})],Ze.prototype,"trigger",null);dr([l({reflect:!0,useDefault:!0})],Ze.prototype,"placement",void 0);dr([l({type:Number,attribute:"hover-delay"})],Ze.prototype,"hoverDelay",void 0);dr([l({type:Number,attribute:"focus-delay"})],Ze.prototype,"focusDelay",void 0);dr([l({type:Number,attribute:"close-delay"})],Ze.prototype,"closeDelay",void 0);Ze=dr([f("gs-tooltip")],Ze);var U=class{constructor(e=500){this.timeout=e,this.search=""}static isTypeAheadKey(e){return e.key.length===1&&e.key!==" "&&!e.altKey&&!e.ctrlKey&&!e.metaKey}type(e,t,r,i=()=>!1){clearTimeout(this.timer),this.timer=setTimeout(()=>this.reset(),this.timeout),this.search+=e.toLowerCase();let o=r+1,n=t.map((d,p)=>(o+p)%t.length),a=d=>n.find(p=>!i(p)&&t[p].toLowerCase().startsWith(d))??-1,c=a(this.search);return c<0&&[...this.search].every(d=>d===this.search[0])&&(c=a(this.search[0])),c<0&&this.reset(),c}reset(){clearTimeout(this.timer),this.timer=void 0,this.search=""}};function Rt(s,e,t){for(let r=0;r<s;r++){let i=t==="first"?r:s-1-r;if(!e(i))return i}return-1}function hr(s,e,t,r){for(let i=t+r;i>=0&&i<s;i+=r)if(!e(i))return i;return t}function ur(s,e,t,r,i=10){let o=Math.min(Math.max(t+r*i,0),s-1);for(;o!==t&&e(o);)o-=r;return o}function Lt(s){s?.scrollIntoView({block:"nearest",inline:"nearest"})}var Vo=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},we="gs-internal-option-change";function Bo(s,e){s.parentElement?.dispatchEvent(new CustomEvent(we,{detail:{option:s,selectedSet:e}}))}function M(s){return(s.textContent??"").replace(/[\t\n\f\r ]+/g," ").trim()}var D={setSelectedness(s,e){s.selectedness=e},resetToDefault(s){s.selectedness=s.defaultSelected,s.dirtiness=!1}},B=class extends g{constructor(){super(...arguments),this.disabled=!1,this.defaultSelectedValue=!1,this.selectedness=!1,this.dirtiness=!1,this.observer=new MutationObserver(()=>Bo(this,!1))}get defaultSelected(){return this.defaultSelectedValue}set defaultSelected(e){let t=this.defaultSelectedValue;this.defaultSelectedValue=e,this.requestUpdate("defaultSelected",t),!this.dirtiness&&e!==t&&(this.selectedness=e,Bo(this,!0))}get selected(){return this.selectedness}set selected(e){this.selectedness=!!e,this.dirtiness=!0,Bo(this,!0)}get value(){return this.getAttribute("value")??M(this)}set value(e){this.setAttribute("value",String(e))}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["value","disabled"]})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}render(){return u}};Vo([l({type:Boolean,reflect:!0})],B.prototype,"disabled",void 0);Vo([l({type:Boolean,attribute:"selected",reflect:!0})],B.prototype,"defaultSelected",null);B=Vo([f("gs-option")],B);var bl=m`
  :host {
    display: inline-block;
    --_gs-field-hint-fg: var(--gs-select-hint-fg, var(--gs-color-text-subtle));
    --_gs-field-error-fg: var(--gs-select-error-fg, var(--gs-color-danger-icon));
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: inline-flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--gs-select-gap, var(--gs-space-2));
    color: var(--gs-select-fg, var(--gs-color-text));
  }

  [part='label'] {
    font-weight: var(--gs-font-weight-medium);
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
    gap: var(--gs-select-gap, var(--gs-space-2));
    box-sizing: border-box;
    min-block-size: var(--gs-select-min-size, var(--gs-size-control-min));
    min-inline-size: var(--gs-select-min-size, var(--gs-target-size-min));
    padding-block: var(--gs-select-padding-block, var(--gs-space-1));
    padding-inline: var(--gs-select-padding-inline, var(--gs-space-3));
    border-style: solid;
    border-width: var(--gs-select-border-width, var(--gs-border-width));
    border-color: var(--gs-select-border-color, var(--gs-color-border));
    border-radius: var(--gs-select-radius, var(--gs-radius-control));
    background-color: var(--gs-select-bg, var(--gs-color-surface));
    color: var(--gs-select-fg, var(--gs-color-text));
    cursor: pointer;
    user-select: none;
    transition-property: border-color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part='value'] {
    flex: 1;
    min-inline-size: var(--gs-space-0);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  [part='icon'] {
    display: inline-flex;
    flex: none;
    inline-size: var(--gs-select-icon-size, var(--gs-control-size));
    block-size: var(--gs-select-icon-size, var(--gs-control-size));
  }

  [part='icon'] svg {
    display: block;
    inline-size: inherit;
    block-size: inherit;
  }

  /* Hover only on devices that hover, so touch does not leave a sticky hover color. */
  @media (hover: hover) {
    :host(:not(:state(disabled)):not([readonly])) [part='trigger']:hover {
      border-color: var(--gs-select-border-color-hover, var(--gs-color-action-bg));
    }

    [part~='option']:not([part~='option-disabled']):hover {
      outline-style: solid;
      outline-width: var(--gs-select-border-width, var(--gs-border-width));
      outline-color: var(--gs-select-border-color-hover, var(--gs-color-action-bg));
      outline-offset: calc(-1 * var(--gs-select-border-width, var(--gs-border-width)));
    }
  }

  :host([open]) [part='trigger'] {
    border-color: var(--gs-select-border-color-hover, var(--gs-color-action-bg));
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='trigger']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-select-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-select-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-select-focus-ring-offset, var(--gs-focus-ring-offset));
  }

  [part='trigger']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /*
   * Read-only (field-parity.spec.md, decision H; visual spec, open item 2): a raised fill and no
   * chevron, since the list never opens. Disabled wins.
   */
  :host([readonly]:not(:state(disabled))) [part='trigger'] {
    background-color: var(--gs-select-bg-readonly, var(--gs-color-surface-raised));
    cursor: default;
  }

  :host([readonly]:not(:state(disabled))) [part='icon'] {
    display: none;
  }

  /* User-invalid: a danger edge on the trigger. */
  :host(:state(user-invalid)) [part='trigger'] {
    border-color: var(--gs-select-border-color-invalid, var(--gs-color-danger-border));
  }

  :host(:state(disabled)) [part='trigger'] {
    border-color: var(--gs-select-fg-disabled, var(--gs-color-disabled-fg));
    background-color: var(--gs-select-bg-disabled, var(--gs-color-disabled-bg));
    color: var(--gs-select-fg-disabled, var(--gs-color-disabled-fg));
    cursor: default;
  }

  :host(:state(disabled)) [part='label'],
  :host(:state(disabled)) [part='hint'] {
    color: var(--gs-select-fg-disabled, var(--gs-color-disabled-fg));
  }

  [part='listbox'] {
    --_gs-popup-motion-duration: var(--gs-select-motion-duration, var(--gs-motion-duration-short));
    --_gs-popup-max-block-size: var(
      --gs-select-listbox-max-block-size,
      var(--gs-popup-max-block-size)
    );
    box-sizing: border-box;
    margin-block-start: var(--gs-select-listbox-offset, var(--gs-space-1));
    padding: var(--gs-select-listbox-padding, var(--gs-space-1));
    border-style: solid;
    border-width: var(--gs-select-border-width, var(--gs-border-width));
    border-color: var(--gs-select-listbox-border-color, var(--gs-color-border-subtle));
    border-radius: var(--gs-select-listbox-radius, var(--gs-radius-popup));
    background-color: var(--gs-select-listbox-bg, var(--gs-color-surface));
    color: var(--gs-select-fg, var(--gs-color-text));
    box-shadow: var(--gs-select-listbox-shadow, var(--gs-shadow-raised));
    font: inherit;
    letter-spacing: inherit;
  }

  [part~='option'] {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--gs-select-gap, var(--gs-space-2));
    box-sizing: border-box;
    min-block-size: var(--gs-select-min-size, var(--gs-target-size-min));
    padding-block: var(--gs-select-padding-block, var(--gs-space-2));
    padding-inline: var(--gs-select-padding-inline, var(--gs-space-3));
    border-radius: var(--gs-select-option-radius, var(--gs-radius-control));
    cursor: pointer;
  }

  [part~='option-selected']::after {
    content: '✓' / '';
    flex: none;
    color: currentColor;
  }

  /* The active option: a solid highlight in the action colors, 3:1 or more against the list. */
  [part~='option-active'] {
    background-color: var(--gs-select-option-bg-active, var(--gs-color-action-bg));
    color: var(--gs-select-option-fg-active, var(--gs-color-action-fg));
  }

  [part~='option-disabled'] {
    color: var(--gs-select-fg-disabled, var(--gs-color-disabled-fg));
    cursor: default;
  }

  /* System colors are set only as token values (CLAUDE.md section 4). */
  @media (forced-colors: active) {
    :host {
      --gs-select-border-color: ButtonText;
      --gs-select-border-color-hover: ButtonText;
      --gs-select-option-bg-active: Highlight;
      --gs-select-option-fg-active: HighlightText;
      --gs-select-listbox-border-color: CanvasText;
      --gs-select-fg-disabled: GrayText;
      --gs-select-listbox-shadow: none;
      --gs-select-bg-readonly: Canvas;
      --gs-select-border-color-invalid: CanvasText;
      --gs-select-hint-fg: CanvasText;
      --gs-select-error-fg: CanvasText;
    }
  }
`;var jo=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function Xh(s){s.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),s.dispatchEvent(new Event("change",{bubbles:!0}))}function Qh(s){return Array.from(s.children).filter(e=>e instanceof B)}var Zh=new Set(["ArrowDown","ArrowUp","Home","End","Enter"," "]),Ur=class extends de(P(I(L(g)))){static{this.styles=[Re,he,bl]}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}constructor(){super(),this.required=!1,this.activeIndex=-1,this.typeAhead=new U,this.scrolledIndex=-1,this.keptValue=null,this.handleOptionChange=e=>{let{option:t,selectedSet:r}=e.detail;if(r)if(this.keptValue=null,t.selected)for(let i of this.options)i!==t&&D.setSelectedness(i,!1);else this.resetSelectedness();else this.applyKeptValue();this.requestUpdate()},this.handleOptionsSlotChange=()=>{this.resetSelectedness(),this.requestUpdate()},this.toolbarOrientation=void 0,this.handleKeydown=e=>{if(this.isDisabled||e.ctrlKey||e.metaKey)return;let{key:t,altKey:r}=e,i=this.toolbarOrientation==="vertical";if(!this.open&&i&&(t==="ArrowUp"||t==="ArrowDown"))return;if(this.readOnly){Zh.has(t)&&e.preventDefault();return}if(!this.open){if(t==="ArrowDown"||t==="Enter"||t===" ")e.preventDefault(),this.openAt(this.initialActiveIndex());else if(t==="ArrowUp"||t==="Home")e.preventDefault(),this.openAt(this.edgeEnabledIndex("first"));else if(t==="End")e.preventDefault(),this.openAt(this.edgeEnabledIndex("last"));else if(U.isTypeAheadKey(e)){let n=this.initialActiveIndex(),a=this.typeAheadMatch(e,n);this.openAt(a>=0?a:n)}return}let o=this.activeIndex;switch(t){case"ArrowDown":e.preventDefault(),this.setActive(this.nextEnabled(o,1));return;case"ArrowUp":e.preventDefault(),r?this.commit(o,!1):this.setActive(this.nextEnabled(o,-1));return;case"Home":e.preventDefault(),this.setActive(this.edgeEnabledIndex("first"));return;case"End":e.preventDefault(),this.setActive(this.edgeEnabledIndex("last"));return;case"PageUp":e.preventDefault(),this.setActive(this.pageFrom(o,-1));return;case"PageDown":e.preventDefault(),this.setActive(this.pageFrom(o,1));return;case"Enter":case" ":e.preventDefault(),this.commit(o,!1);return;case"Escape":e.preventDefault(),e.stopPropagation(),this.requestOpen(!1);return;case"Tab":this.commit(o,!0);return}U.isTypeAheadKey(e)&&this.setActive(this.typeAheadMatch(e,o))},this.handleBlur=()=>{this.open&&this.commit(this.activeIndex,!0)},this.handleTriggerClick=()=>{this.cannotOpen||(this.open?this.requestOpen(!1):this.openAt(this.initialActiveIndex()))},this.handleListboxMousedown=e=>{e.preventDefault()},this.handleLabelClick=()=>{this.trigger?.focus()},this.addEventListener(we,this.handleOptionChange)}get value(){return this.options[this.selectedIndex]?.value??""}set value(e){let t=String(e),r=this.options;for(let o of r)D.setSelectedness(o,!1);let i=r.find(o=>o.value===t);i&&(i.selected=!0),this.keptValue=i?null:t,this.requestUpdate()}applyKeptValue(){if(this.keptValue===null)return!1;let e=this.options,t=e.find(r=>r.value===this.keptValue);if(!t)return!1;for(let r of e)D.setSelectedness(r,r===t);return this.keptValue=null,!0}get options(){return Qh(this)}get selectedIndex(){return this.options.findIndex(e=>e.selected)}get describedControl(){return this.trigger}get trigger(){return this.renderRoot?.querySelector('[part="trigger"]')??null}get listbox(){return this.renderRoot?.querySelector('[part="listbox"]')??null}get validationSelect(){return this.renderRoot?.querySelector("select")??null}[E](){return this.trigger}resetSelectedness(){if(this.applyKeptValue())return;let e=this.options,t=e.filter(r=>r.selected);if(t.length>1)for(let r of t.slice(0,-1))D.setSelectedness(r,!1);else if(t.length===0){let r=e.find(i=>!i.disabled);r&&D.setSelectedness(r,!0)}}edgeEnabledIndex(e){let t=this.options;return Rt(t.length,r=>t[r].disabled,e)}initialActiveIndex(){let e=this.selectedIndex;return e>=0?e:this.edgeEnabledIndex("first")}connectedCallback(){super.connectedCallback(),this.resetSelectedness()}disconnectedCallback(){super.disconnectedCallback(),this.typeAhead.reset()}formResetCallback(){this.userValidity=!1,this.keptValue=null;for(let e of this.options)D.resetToDefault(e);this.resetSelectedness(),this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&this.options.some(t=>t.value===e)&&(this.value=e)}formValue(){if(this.selectedIndex<0)return{value:null};let t=this.value;return{value:t,state:t}}validationTarget(){let e=this.validationSelect;return e?(e.required=this.required,e.disabled=this.isDisabled,e.selectedIndex=this.selectedIndex,e):null}validationAnchor(){return this.trigger??this}get cannotOpen(){return this.isDisabled||this.readOnly}show(){this.cannotOpen||super.show()}toggle(e){return this.cannotOpen?!1:super.toggle(e)}willUpdate(e){super.willUpdate(e),this.open&&this.cannotOpen&&(this.open=!1),this.open?this.activeIndex<0&&(this.activeIndex=this.initialActiveIndex()):this.activeIndex=-1}updated(e){super.updated(e),this.syncPopover(),this.scrollActiveIntoView();let t=this.trigger;this.isDisabled&&t&&this.shadowRoot?.activeElement===t&&t.blur()}setActive(e){e<0||e===this.activeIndex||(this.activeIndex=e,this.requestUpdate())}nextEnabled(e,t){let r=this.options;return hr(r.length,i=>r[i].disabled,e,t)}pageFrom(e,t){let r=this.options;return ur(r.length,i=>r[i].disabled,e,t)}openAt(e){if(this.cannotOpen)return!1;this.activeIndex=e;let t=this.requestOpen(!0);return t||(this.activeIndex=-1,this.typeAhead.reset()),t}commit(e,t){this.requestOpen(!1,!t,()=>{this.userValidity=!0;let r=this.options[e],i=r!==void 0&&!r.disabled&&!r.selected;i&&(r.selected=!0),this.requestUpdate(),this.performUpdate(),i&&Xh(this)})}typeAheadMatch(e,t){let r=this.options;return this.typeAhead.type(e.key,r.map(i=>M(i)),t,i=>r[i].disabled)}[O](e){return this.toolbarOrientation=e.orientation,{keeps:({step:t})=>this.open||t===0,leave:()=>{this.toolbarOrientation=void 0}}}handleOptionClick(e){this.options[e]?.disabled||this.commit(e,!1)}render(){let e=this.options,t=this.selectedIndex,r=this.open?this.activeIndex:-1,i=this.isDisabled,o=this.hasLabel||!!this.label;return h`
      <div part="base">
        <label part="label" id="label" ?hidden=${!o} @click=${this.handleLabelClick}
          ><slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot></label
        >
        <div
          part="trigger"
          id="trigger"
          role="combobox"
          tabindex=${i?u:"0"}
          aria-labelledby=${o?"label":u}
          aria-controls="listbox"
          aria-expanded=${this.open?"true":"false"}
          aria-haspopup="listbox"
          aria-activedescendant=${r>=0?`option-${r}`:u}
          aria-disabled=${i?"true":u}
          aria-required=${this.required?"true":u}
          @keydown=${this.handleKeydown}
          @click=${this.handleTriggerClick}
          @blur=${this.handleBlur}
        >
          <span part="value">${t>=0?M(e[t]):""}</span>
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
          aria-labelledby=${o?"label":u}
        >
          ${e.map((n,a)=>{let c=["option",a===r?"option-active":"",a===t?"option-selected":"",n.disabled?"option-disabled":""].filter(Boolean).join(" ");return h`<div
              part=${c}
              id="option-${a}"
              role="option"
              aria-selected=${a===r?"true":"false"}
              aria-disabled=${n.disabled?"true":u}
              @click=${()=>this.handleOptionClick(a)}
            >
              ${M(n)}
            </div>`})}
        </div>
        <div part="hint" ?hidden=${!this.hasHint}>
          <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
        </div>
        ${this.renderError()}
        <slot hidden @slotchange=${this.handleOptionsSlotChange}></slot>
        <select hidden tabindex="-1" aria-hidden="true">
          ${e.map(n=>h`<option .value=${n.value}></option>`)}
        </select>
      </div>
    `}scrollActiveIntoView(){if(!this.open||this.activeIndex<0){this.scrolledIndex=-1;return}this.activeIndex!==this.scrolledIndex&&(this.scrolledIndex=this.activeIndex,Lt(this.renderRoot.querySelector(`#option-${this.activeIndex}`)))}syncPopover(){let e=this.listbox,t=this.trigger;!e||!t||(this.open&&this.isConnected?Oe(e,t):ye(e))}};jo([l({type:Boolean,reflect:!0})],Ur.prototype,"required",void 0);jo([l()],Ur.prototype,"label",void 0);Ur=jo([f("gs-select")],Ur);var ml=m`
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
    gap: var(--gs-card-gap, var(--gs-space-3));
    box-sizing: border-box;
    block-size: 100%;
    padding: var(--gs-card-padding, var(--gs-space-6));
    border-style: solid;
    border-width: var(--gs-card-border-width, var(--gs-border-width));
    border-color: var(--gs-card-border-color, var(--gs-color-border-subtle));
    border-radius: var(--gs-card-radius, var(--gs-radius-panel));
    background-color: var(--gs-card-bg, var(--gs-color-surface));
    color: var(--gs-card-fg, var(--gs-color-text));
    box-shadow: var(--gs-card-shadow, none);
  }

  [part='heading'],
  [part='media'],
  [part='body'],
  [part='actions'] {
    min-inline-size: var(--gs-space-0);
  }

  /* Empty sections take no space (and no gap). Beats each part's own display. */
  [part][hidden] {
    display: none;
  }

  /* The author's heading keeps its own level and size; only the browser's margins go. */
  [part='heading'] ::slotted(*) {
    margin: var(--gs-space-0);
  }

  /* Media first visually, edge to edge: it cancels the card's padding on three sides. */
  [part='media'] {
    order: -1;
    margin-block-start: calc(-1 * var(--gs-card-padding, var(--gs-space-6)));
    margin-inline: calc(-1 * var(--gs-card-padding, var(--gs-space-6)));
    /* Inside the card's border, so the inner corner is the radius minus the border. */
    border-start-start-radius: calc(
      var(--gs-card-radius, var(--gs-radius-panel)) - var(
          --gs-card-border-width,
          var(--gs-border-width)
        )
    );
    border-start-end-radius: calc(
      var(--gs-card-radius, var(--gs-radius-panel)) - var(
          --gs-card-border-width,
          var(--gs-border-width)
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
    margin-block-start: var(--gs-space-0);
  }

  [part='body'] ::slotted(:last-child) {
    margin-block-end: var(--gs-space-0);
  }

  [part='actions'] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--gs-card-gap, var(--gs-space-3));
    margin-block-start: auto;
  }

  /*
   * Focus ring (feed.spec.md, decision H): a card is focusable in a <gs-feed> (or when an
   * author adds tabindex), and a focused article must show where the reader is (CLAUDE.md 3.5).
   * Drawn on the base so it follows the card's corners. Only on :focus-visible, so a click that
   * focuses a card shows no ring.
   */
  :host(:focus-visible) {
    outline: none;
  }

  :host(:focus-visible) [part='base'] {
    outline-style: solid;
    outline-width: var(--gs-card-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-card-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-card-focus-ring-offset, var(--gs-focus-ring-offset));
  }

  @media (forced-colors: active) {
    :host {
      --gs-card-border-color: CanvasText;
      --gs-card-focus-ring-color: Highlight;
    }

    /*
     * CSS Color Adjustment computes box-shadow to none here, and Chromium and Firefox do so, but
     * WebKit keeps an author's --gs-card-shadow (measured, Stage 6). Removed directly, so no
     * token value can bring it back; the border carries the edge.
     */
    [part='base'] {
      box-shadow: none;
    }
  }
`;var Ho=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Jh=':is(h1, h2, h3, h4, h5, h6, [role="heading"])';function eu(s,e){s.role=e}var zi=Symbol("gesso.feedArticle"),Go={heading:!1},mt=class extends g{constructor(){super(...arguments),this.internals=this.attachInternals(),this.contentObserver=new MutationObserver(()=>this.handleContentChange()),this.article=!1,this.feedState=null,this.feedSetTabindex=!1,this.filled={heading:!1,media:!1,body:!1,actions:!1},this.handleSlotChange=e=>{let t=e.target,r=t.assignedNodes({flatten:!0}).some(o=>o.nodeType===Node.ELEMENT_NODE||o.textContent?.trim()),i=t.name||"body";this.filled[i]!==r&&(this.filled={...this.filled,[i]:r})}}static{this.styles=ml}[zi](e){this.feedState=e,e&&!this.hasAttribute("tabindex")?(this.tabIndex=0,this.feedSetTabindex=!0):!e&&this.feedSetTabindex&&(this.removeAttribute("tabindex"),this.feedSetTabindex=!1),this.syncArticle()}connectedCallback(){super.connectedCallback(),this.contentObserver.observe(this,{childList:!0,subtree:!0}),this.handleContentChange()}disconnectedCallback(){super.disconnectedCallback(),this.contentObserver.disconnect()}updated(e){e.has("article")&&this.syncArticle()}render(){return h`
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
    `}get heading(){return this.querySelector(Jh)}handleContentChange(){this.syncArticle(),this.scheduleHeadingCheck()}syncArticle(){let e=this.article||this.feedState!==null,t=e?this.heading:null;eu(this.internals,e?"article":null),this.internals.ariaLabelledByElements=t?[t]:null;let r=this.feedState;this.internals.ariaPosInSet=r?String(r.posinset):null,this.internals.ariaSetSize=r?String(r.setsize):null;let i=r?[...this.children].filter(o=>!o.hasAttribute("slot")||o.getAttribute("slot")===""):[];this.internals.ariaDescribedByElements=i.length?i:null}scheduleHeadingCheck(){Go.heading||(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>this.warnIfNoHeading(),{once:!0}):setTimeout(()=>this.warnIfNoHeading()))}warnIfNoHeading(){Go.heading||!this.isConnected||this.heading||!this.textContent?.trim()&&!this.children.length||(Go.heading=!0,console.warn(`gs-card: this card has no heading. Put an h1\u2013h6 in the "heading" slot, at the level that fits where the cards sit on the page, so each card is in the page's heading outline.`,this))}};Ho([l({type:Boolean,reflect:!0})],mt.prototype,"article",void 0);Ho([k()],mt.prototype,"filled",void 0);mt=Ho([f("gs-card")],mt);var yl={$code:"en",$name:"English",breadcrumb:"Breadcrumb",carousel:"carousel",slide:"slide",previousSlide:"Previous slide",nextSlide:"Next slide",startSlideShow:"Start automatic slide show",stopSlideShow:"Stop automatic slide show",chooseSlide:"Choose slide to display",slideOf:(s,e)=>`${s} of ${e}`,chooseFromList:"Choose an option from the list.",suggestions:s=>s===0?"No suggestions":s===1?"1 suggestion":`${s} suggestions`,copy:"Copy",copied:"Copied",copyFailed:"Couldn't copy",close:"Close",showPassword:"Show password",clear:"Clear",opensInNewTab:"(opens in a new tab)",externalSite:"(external site)",download:"(download)",minimum:"Minimum",maximum:"Maximum",increase:"Increase",decrease:"Decrease",sortedBy:(s,e)=>`Sorted by ${s}, ${e}`,characterCount:(s,e)=>`${s} of ${e} characters`,charactersLeft:s=>s<=0?"No characters left":s===1?"1 character left":`${s} characters left`,comparisonDivider:"Comparison divider",comparisonBefore:"Before",comparisonAfter:"After",comparisonValue:(s,e,t,r)=>`${t} ${s}%, ${r} ${e}%`,loading:"Loading",chooseFiles:s=>s?"Choose files":"Choose file",replaceFile:"Replace file",dropFiles:s=>s?"Drop files here":"Drop a file here",dropToAdd:s=>s===void 0?"Drop to add files":s===1?"Drop to add 1 file":`Drop to add ${s} files`,noFileChosen:s=>s?"No files chosen":"No file chosen",filesChosen:s=>s===1?"1 file chosen":`${s} files chosen`,chosenFiles:"Chosen files",removeFile:s=>`Remove ${s}`,filesAdded:s=>s===1?"1 file added":`${s} files added`,fileRemoved:s=>`${s} removed`,fileAlreadyChosen:s=>`${s} is already chosen`,fileRejected:(s,e,t)=>e==="type"?`${s} wasn't added: not an accepted file type`:e==="size"?`${s} wasn't added: larger than ${t}`:`${s} wasn't added: no more than ${t} files`,removeTag:s=>`Remove ${s}`,tagRemoved:s=>`${s} removed`,notifications:s=>s?`Notifications (${s})`:"Notifications",closeToast:s=>`Close: ${s}`,badgeOverflow:s=>`${s}+`,pagination:"Pagination",page:s=>`Page ${s}`,previous:"Previous",next:"Next",previousPage:"Previous page",nextPage:"Next page",pageOf:(s,e)=>`Page ${s} of ${e}`,commandPalette:"Command palette",searchCommands:"Search commands\u2026",noResults:"No results",results:s=>s===0?"No results":s===1?"1 result":`${s} results`,moreControls:"More controls",chooseColor:"Choose color",colorSaturation:"Saturation",colorBrightness:"Brightness",colorHue:"Hue",colorOpacity:"Opacity",colorSwatches:"Swatches",pickFromScreen:"Pick a color from the screen",colorInvalid:"Enter a color, such as #1e40af",steps:"Progress",stepComplete:"Completed",stepIncomplete:"Not completed",stepError:"Has errors",stepOf:(s,e,t)=>`Step ${s} of ${e}: ${t}`},vl=Symbol.for("gesso.translations");function Br(){let s=globalThis;return s[vl]??={translations:new Map([["en",yl]]),hosts:new Set},s[vl]}function wl(){for(let s of Br().hosts)s.requestUpdate()}function Ko(...s){let{translations:e}=Br();for(let t of s){let r=t.$code.toLowerCase();e.set(r,{...e.get(r),...t,$code:r})}wl()}function Wo(s){for(let t=s;t;){if(t.nodeType===Node.ELEMENT_NODE&&t.hasAttribute("lang")){let r=t.getAttribute("lang").trim();if(r)return r.toLowerCase()}t=t.parentNode??(t.nodeType===Node.DOCUMENT_FRAGMENT_NODE&&"host"in t?t.host:null)}return((s.ownerDocument??document).documentElement.lang||"en").toLowerCase()}function tu(s,e){let{translations:t}=Br(),r=t.get(s)?.[e];if(r!==void 0)return r;let i=t.get(s.split("-")[0])?.[e];return i!==void 0?i:t.get("en")?.[e]??yl[e]}function ru(s,e){let{translations:t}=Br();if(t.get(s)?.[e]!==void 0)return s;let r=s.split("-")[0];return t.get(r)?.[e]!==void 0?r:"en"}var su=new Set(["Adlm","Arab","Hebr","Mand","Nkoo","Rohg","Samr","Syrc","Thaa"]);function iu(s){try{let e=new Intl.Locale(s).maximize().script;return e&&su.has(e)?"rtl":"ltr"}catch{return"ltr"}}var C=class{constructor(e){this.host=e,e.addController(this)}hostConnected(){let e=Br();e.hosts.add(this.host),e.observer||(e.observer=new MutationObserver(wl),e.observer.observe(document.documentElement,{attributes:!0,attributeFilter:["lang"]}))}hostDisconnected(){Br().hosts.delete(this.host)}get lang(){return Wo(this.host)}term(e,...t){let r=tu(this.lang,e);return typeof r=="function"?r(...t):r}termDirection(e){return iu(ru(this.lang,e))}};var xl=m`
  :host {
    display: inline-block;
    --_gs-copy-button-bg: var(--gs-color-surface-key);
    --_gs-copy-button-border-color: var(--gs-color-border-subtle);
    --_gs-copy-button-min-size: var(--gs-target-size-min);
  }

  :host(:state(in-toolbar)) {
    --_gs-copy-button-bg: transparent;
    --_gs-copy-button-border-color: transparent;
    --_gs-copy-button-min-size: var(--gs-size-control-min);
  }

  /* Quiet: the icon follows the label, as the toolbar's Buttons (drawn order only; it is
     aria-hidden), in the subtle text color unless disabled. */
  :host(:state(in-toolbar)) [part='icon'] {
    order: 1;
  }

  :host(:state(in-toolbar)) [part='base']:not(:disabled) [part='icon'] {
    color: var(--gs-color-text-subtle);
  }

  [part='base'] {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--gs-copy-button-gap, var(--gs-space-2));
    box-sizing: border-box;
    min-inline-size: var(--gs-copy-button-min-size, var(--_gs-copy-button-min-size));
    min-block-size: var(--gs-copy-button-min-size, var(--_gs-copy-button-min-size));
    margin: var(--gs-space-0);
    padding-block: var(--gs-copy-button-padding-block, var(--gs-space-1));
    padding-inline: var(--gs-copy-button-padding-inline, var(--gs-space-3));
    border-width: var(--gs-copy-button-border-width, var(--gs-border-width));
    border-style: solid;
    border-color: var(--gs-copy-button-border-color, var(--_gs-copy-button-border-color));
    border-radius: var(--gs-copy-button-radius, var(--gs-radius-button));
    background-color: var(--gs-copy-button-bg, var(--_gs-copy-button-bg));
    box-shadow: var(--gs-copy-button-shadow, none);
    color: var(--gs-copy-button-fg, var(--gs-color-text));
    font: inherit;
    letter-spacing: inherit;
    line-height: inherit;
    text-align: center;
    cursor: pointer;
    transition-property: background-color, border-color, color, box-shadow;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  /* Icon only: block padding on every side, so the button is square. */
  [part='base']:has([part='label'][hidden]) {
    padding-inline: var(--gs-copy-button-padding-block, var(--gs-space-1));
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
    inline-size: var(--gs-copy-button-icon-size, 1em);
    block-size: var(--gs-copy-button-icon-size, 1em);
  }

  /* The result icon fades in; the copy icon returns without one. */
  :host(:state(copied)) [data-icon='success'],
  :host(:state(error)) [data-icon='error'] {
    animation: gs-copy-button-arrive var(--gs-motion-duration-short) var(--gs-motion-easing);
  }

  @keyframes gs-copy-button-arrive {
    from {
      opacity: 0;
    }
  }

  /* Hover only on devices that hover, so touch does not leave a sticky hover color. */
  @media (hover: hover) {
    [part='base']:hover:not(:disabled) {
      background-color: var(--gs-copy-button-bg-hover, var(--gs-color-surface-hover));
    }
  }

  [part='base']:active:not(:disabled) {
    box-shadow: var(--gs-copy-button-shadow-active, none);
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='base']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-focus-ring-width);
    outline-color: var(--gs-copy-button-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-focus-ring-offset);
  }

  [part='base']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /* Disabled: own attribute or a disabled ancestor fieldset (the inner button carries both). */
  [part='base']:disabled {
    color: var(--gs-copy-button-fg-disabled, var(--gs-color-disabled-fg));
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
      --gs-copy-button-border-color: ButtonBorder;
      --gs-copy-button-fg-disabled: GrayText;
    }

    [part='base'] {
      box-shadow: none;
    }

    :host(:state(in-toolbar)) [part='base'] [part='icon'] {
      color: inherit;
    }
  }

  /* Last, so it wins over the display rules above. */
  :host([hidden]),
  [hidden] {
    display: none;
  }
`;var je=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Yo={name:!1},Xo=s=>h`<svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
    stroke-linejoin="round"
    focusable="false"
  >
    ${s}
  </svg>`,ou=Xo(w`<rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5V3a.5.5 0 0 0-.5-.5H3a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5h.5" />`),nu=Xo(w`<path d="m3 8.5 3.25 3.25L13 5" />`),au=Xo(w`<circle cx="8" cy="8" r="5.75" /><path d="M8 5v3.5" /><circle cx="8" cy="11" r=".25" />`);function lu(s){return s instanceof HTMLInputElement||s instanceof HTMLTextAreaElement||s instanceof HTMLSelectElement||s.localName==="gs-input"&&typeof s.value=="string"}var ue=class extends Dr(g){constructor(){super(...arguments),this.value="",this.from="",this.fromElement=null,this.feedbackDuration=2e3,this.localize=new C(this),this.feedback="idle",this.statusText="",this.hasLabel=!1,this.attempt=0,this.handleSlotChange=e=>{let t=e.target;this.hasLabel=t.assignedNodes({flatten:!0}).some(r=>r.nodeType===Node.ELEMENT_NODE||r.textContent?.trim())},this.forwardHostClick=e=>{Et(this,e,()=>this.renderRoot?.querySelector('[part="base"]'))},this.handleClick=e=>{A(e,()=>this.copy())}}static{this.styles=xl}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}[E](){return this.renderRoot?.querySelector('[part="base"]')??null}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.forwardHostClick,{capture:!0}),this.scheduleNameCheck()}disconnectedCallback(){super.disconnectedCallback(),this.endFeedback()}formResetCallback(){this.endFeedback()}updated(e){super.updated(e),this.setCustomState("copied",this.feedback==="copied"),this.setCustomState("error",this.feedback==="error")}[O](){return this.internals.states.add("in-toolbar"),{leave:()=>this.internals.states.delete("in-toolbar")}}render(){let e=this.label||(this.hasLabel?void 0:this.localize.term("copy"));return h`
      <button
        part="base"
        type="button"
        ?disabled=${this.isDisabled}
        aria-label=${e??u}
        @click=${this.handleClick}
      >
        <span part="icon" aria-hidden="true">
          <span data-icon="copy" ?hidden=${this.feedback!=="idle"}>
            <slot name="copy-icon">${ou}</slot>
          </span>
          <span data-icon="success" ?hidden=${this.feedback!=="copied"}>
            <slot name="success-icon">${nu}</slot>
          </span>
          <span data-icon="error" ?hidden=${this.feedback!=="error"}>
            <slot name="error-icon">${au}</slot>
          </span>
        </span>
        <span part="label" ?hidden=${!this.hasLabel}>
          <slot @slotchange=${this.handleSlotChange}></slot>
        </span>
      </button>
      <span part="status" role="status">${this.statusText}</span>
    `}copy(){if(this.isDisabled)return;let e=++this.attempt,t=this.textToCopy();if(!t){this.fail(e,new Error("gs-copy-button: there is nothing to copy."));return}if(!navigator.clipboard?.writeText){this.fail(e,new Error("gs-copy-button: the clipboard is not available here."));return}navigator.clipboard.writeText(t).then(()=>this.succeed(e,t),r=>this.fail(e,r))}textToCopy(){if(this.value)return this.value;let e=this.getRootNode(),t=this.fromElement??(this.from?e.getElementById?.(this.from):null);return t?lu(t)?t.value:t.textContent??"":""}succeed(e,t){e===this.attempt&&(this.showFeedback(e,"copied",this.copiedLabel??this.localize.term("copied")),this.dispatchEvent(new CustomEvent("gs-copy",{detail:{value:t},bubbles:!0,composed:!0})))}fail(e,t){e===this.attempt&&(this.showFeedback(e,"error",this.errorLabel??this.localize.term("copyFailed")),this.dispatchEvent(new CustomEvent("gs-copy-error",{detail:{error:t},bubbles:!0,composed:!0})))}showFeedback(e,t,r){clearTimeout(this.feedbackTimer),this.feedback=t,this.statusText="",requestAnimationFrame(()=>{e===this.attempt&&(this.statusText=r,this.feedbackTimer=setTimeout(()=>{e===this.attempt&&this.endFeedback()},this.feedbackDuration))})}endFeedback(){clearTimeout(this.feedbackTimer),this.attempt++,this.feedback="idle",this.statusText=""}scheduleNameCheck(){Yo.name||(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>this.warnIfNoName(),{once:!0}):setTimeout(()=>this.warnIfNoName()))}warnIfNoName(){Yo.name||!this.isConnected||this.label||this.hasLabel||(Yo.name=!0,console.warn('gs-copy-button: this button has no text and no label, so it is called just "Copy". Add text, or a label that says what it copies ("Copy install command").',this))}};je([l()],ue.prototype,"value",void 0);je([l()],ue.prototype,"from",void 0);je([l({attribute:!1})],ue.prototype,"fromElement",void 0);je([l()],ue.prototype,"label",void 0);je([l({type:Number,attribute:"feedback-duration"})],ue.prototype,"feedbackDuration",void 0);je([l({attribute:"copied-label"})],ue.prototype,"copiedLabel",void 0);je([l({attribute:"error-label"})],ue.prototype,"errorLabel",void 0);je([k()],ue.prototype,"feedback",void 0);je([k()],ue.prototype,"statusText",void 0);je([k()],ue.prototype,"hasLabel",void 0);ue=je([f("gs-copy-button")],ue);var cu=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Qo=Symbol("gesso.accordion.siblingOpened"),pr=class extends Qe{get defaultIconPlacement(){let e=this.parentElement;return e?.localName!=="gs-accordion"||e.iconPlacement==="start"?"start":"end"}requestOpen(e,t,r){let i=super.requestOpen(e,t,r);return i&&e&&this.parentElement?.[Qo]?.(this),i}closeForSibling(){this.open&&(this.open=!1,this.performUpdate(),cr(this,"gs-close",!1,!1))}};pr=cu([f("gs-accordion-item")],pr);var kl=m`
  :host {
    display: block;
    /* Internal: the box's radius minus its edge, for the outer headers' corners. */
    --_gs-accordion-inner-radius: calc(
      var(--gs-accordion-radius, var(--gs-radius-box)) - var(
          --gs-accordion-border-width,
          var(--gs-border-width)
        )
    );
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    border-width: var(--gs-accordion-border-width, var(--gs-border-width));
    border-style: solid;
    border-color: var(--gs-accordion-border-color, var(--gs-color-border-subtle));
    border-radius: var(--gs-accordion-radius, var(--gs-radius-box));
    background-color: var(--gs-accordion-bg, var(--gs-color-surface));
  }

  ::slotted(gs-accordion-item) {
    --gs-disclosure-button-inline-size: 100%;
    --gs-disclosure-padding-block: var(--gs-space-3);
    --gs-disclosure-padding-inline: var(--gs-space-4);
    --gs-disclosure-content-padding: var(--gs-space-4);
    --gs-disclosure-radius: var(--gs-radius-none);
    --gs-disclosure-focus-ring-offset: calc(
      -1 * (var(--gs-focus-ring-width) + var(--gs-focus-ring-offset))
    );
  }

  /*
   * The outer headers follow the box's rounded corners (its radius minus its edge), so the hover
   * color stays inside them without clipping the panels. Both sides round equally, so the
   * physical corner order of the shorthand mirrors correctly in RTL.
   */
  ::slotted(gs-accordion-item:first-child) {
    --gs-disclosure-radius: var(--_gs-accordion-inner-radius) var(--_gs-accordion-inner-radius)
      var(--gs-radius-none) var(--gs-radius-none);
  }

  ::slotted(gs-accordion-item:last-child:not([open])) {
    --gs-disclosure-radius: var(--gs-radius-none) var(--gs-radius-none)
      var(--_gs-accordion-inner-radius) var(--_gs-accordion-inner-radius);
  }

  ::slotted(gs-accordion-item:only-child:not([open])) {
    --gs-disclosure-radius: var(--_gs-accordion-inner-radius);
  }

  /* A divider above every item but the first. */
  ::slotted(gs-accordion-item:not(:first-child)) {
    border-block-start-width: var(--gs-accordion-border-width, var(--gs-border-width));
    border-block-start-style: solid;
    border-block-start-color: var(--gs-accordion-border-color, var(--gs-color-border-subtle));
  }

  @media (forced-colors: active) {
    :host {
      --gs-accordion-border-color: CanvasText;
    }
  }
`;var zs=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},du=[1,2,3,4,5,6],It=class extends g{constructor(){super(...arguments),this.headingLevel=3,this.exclusive=!1,this.regions=!1,this.iconPlacement="end",this.regionsApplied=new WeakSet,this.placementApplied=new WeakMap,this.observer=new MutationObserver(e=>this.handleMutations(e))}static{this.styles=kl}connectedCallback(){super.connectedCallback(),customElements.upgrade(this),this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["open","heading-level","region","icon-placement"]}),this.syncItems()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}updated(e){super.updated(e),this.syncItems()}render(){return h`<div part="base"><slot></slot></div>`}get items(){return[...this.children].filter(e=>e instanceof pr)}syncItems(e){let t=this.items,r=du.includes(this.headingLevel)?this.headingLevel:3,i=ks(bt,this.iconPlacement,"end");for(let a of t){let c=a.getAttribute("icon-placement"),d=c!==null&&bt.includes(c)&&c!==this.placementApplied.get(a);c!==null&&!bt.includes(c)&&re(a.localName,c,bt,i,"icon-placement"),d?this.placementApplied.delete(a):a.iconPlacement!==i&&(a.iconPlacement=i,this.placementApplied.set(a,i)),!a.hasAttribute("heading-level")&&a.headingLevel!==r&&(a.headingLevel=r);let p=a.hasAttribute("region")&&!this.regionsApplied.has(a);this.regions&&!p&&!a.region?(a.region=!0,this.regionsApplied.add(a)):!this.regions&&this.regionsApplied.has(a)&&(this.regionsApplied.delete(a),a.region=!1)}if(!this.exclusive)return;let o=t.filter(a=>a.open);if(o.length<2)return;let n=e&&e.open?e:o[0];for(let a of o)a!==n&&(a.open=!1)}handleMutations(e){let t;for(let r of e){let i=r.target;r.type==="attributes"&&r.attributeName==="open"&&i instanceof pr&&i.parentElement===this&&i.open&&r.oldValue===null&&(t=i)}this.syncItems(t)}[Qo](e){if(!(!this.exclusive||e.parentElement!==this))for(let t of this.items)t!==e&&t.closeForSibling()}};zs([l({type:Number,attribute:"heading-level"})],It.prototype,"headingLevel",void 0);zs([l({type:Boolean,reflect:!0})],It.prototype,"exclusive",void 0);zs([l({type:Boolean,reflect:!0})],It.prototype,"regions",void 0);zs([l({attribute:"icon-placement",converter:S("gs-accordion",bt,"end","icon-placement")})],It.prototype,"iconPlacement",void 0);It=zs([f("gs-accordion")],It);var _l=m`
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
    gap: var(--gs-tabs-gap, var(--gs-space-1));
    padding: var(--gs-tabs-padding, var(--gs-space-1));
    border: var(--gs-tabs-border-width, var(--gs-border-width)) solid
      var(--gs-tabs-border-color, var(--gs-color-border-subtle));
    /* Concentric with the tabs: their radius plus the track's padding. */
    border-radius: var(
      --gs-tabs-radius,
      calc(var(--gs-tab-radius, var(--gs-radius-tab)) + var(--gs-tabs-padding, var(--gs-space-1)))
    );
    background-color: var(--gs-tabs-bg, var(--gs-color-surface-raised));
    /* As tall as a button or text field; the tabs stretch to fill it. */
    min-block-size: var(--gs-size-control-min);
  }

  /* Vertical: the track is a column beside the panels. */
  :host([orientation='vertical']) [part='base'] {
    display: flex;
    align-items: flex-start;
    gap: var(--gs-tabs-gap, var(--gs-space-1));
  }

  :host([orientation='vertical']) [part='tablist'] {
    flex-direction: column;
    flex-wrap: nowrap;
    align-items: stretch;
  }

  :host([orientation='vertical']) [part='panels'] {
    flex: 1 1 auto;
    min-inline-size: var(--gs-space-0);
  }

  @media (forced-colors: active) {
    :host {
      --gs-tabs-border-color: CanvasText;
    }
  }
`,Cl=m`
  :host {
    display: inline-flex;
    box-sizing: border-box;
    min-inline-size: var(--gs-tab-min-size, var(--gs-target-size-min));
    min-block-size: var(--gs-tab-min-size, var(--gs-target-size-min));
    align-items: center;
    padding-block: var(--gs-tab-padding-block, var(--gs-space-0));
    padding-inline: var(--gs-tab-padding-inline, var(--gs-space-3));
    border-style: solid;
    border-color: transparent;
    border-width: var(--_gs-tab-edge, var(--gs-tab-indicator-width, var(--gs-border-width)));
    border-radius: var(--gs-tab-radius, var(--gs-radius-tab));
    color: var(--gs-tab-fg, var(--gs-color-text-subtle));
    font-weight: var(--gs-tab-font-weight, var(--gs-font-weight-medium));
    cursor: pointer;
    user-select: none;
    transition-property: background-color, border-color, color, box-shadow;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: inline-flex;
    align-items: center;
    gap: var(--gs-space-2);
  }

  :host(:state(selected)) {
    border-color: var(--gs-tab-indicator-color, var(--gs-color-border));
    background-color: var(--gs-tab-bg-selected, var(--gs-color-surface-key));
    box-shadow: var(--gs-tab-shadow-selected, var(--gs-shadow-control));
    color: var(--gs-tab-fg-selected, var(--gs-color-text));
  }

  /* Hover only on devices that hover, so touch doesn't leave a sticky hover color. The selected
     key keeps its own background. */
  @media (hover: hover) {
    :host(:hover:not(:state(disabled)):not(:state(selected))) {
      background-color: var(--gs-tab-bg-hover, var(--gs-color-surface-hover));
    }
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  :host(:focus-visible) {
    outline-style: solid;
    outline-width: var(--gs-focus-ring-width);
    outline-color: var(--gs-tab-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-focus-ring-offset);
  }

  :host(:focus:not(:focus-visible)) {
    outline-style: none;
  }

  :host(:state(disabled)) {
    color: var(--gs-tab-fg-disabled, var(--gs-color-disabled-fg));
    cursor: not-allowed;
  }

  /* Forced colors: a 2px Highlight edge on the selected tab (every tab gets the 2px width, so
     nothing shifts), no shadow, GrayText when disabled (token values only, except the shadow). */
  @media (forced-colors: active) {
    :host {
      --_gs-tab-edge: var(--gs-border-width-strong);
      --gs-tab-indicator-color: Highlight;
      --gs-tab-fg-disabled: GrayText;
      box-shadow: none;
    }

    :host(:state(selected)) {
      box-shadow: none;
    }
  }
`,zl=m`
  :host {
    display: block;
    padding: var(--gs-tab-panel-padding, var(--gs-space-4));
  }

  :host([hidden]) {
    display: none;
  }

  /* A panel is shown only while its tab is selected (set by gs-tabs). */
  :host(:not(:state(selected))) {
    display: none;
  }

  /* The panel is in the Tab order (APG), so it gets the same visible focus as the tabs. */
  :host(:focus-visible) {
    outline-style: solid;
    outline-width: var(--gs-focus-ring-width);
    outline-color: var(--gs-tab-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: calc(-1 * var(--gs-focus-ring-width));
  }

  :host(:focus:not(:focus-visible)) {
    outline-style: none;
  }
`;var Ti=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function hu(s){s.role="tab"}var Zo=Symbol("gesso.tabs.linkPanel"),Si=Symbol("gesso.tabs.applyTabState"),Je=class extends g{static{this.styles=Cl}constructor(){super(),this.internals=this.attachInternals(),this.selected=!1,this.disabled=!1,hu(this.internals)}[Zo](e){this.internals.ariaControlsElements=e?[e]:null}updated(e){super.updated(e),this[Si]()}[Si](){this.internals.ariaSelected=String(this.selected),this.internals.ariaDisabled=this.disabled?"true":null,this.internals.ariaLabel=this.label||null,this.setState("selected",this.selected),this.setState("disabled",this.disabled)}setState(e,t){t?this.internals.states.add(e):this.internals.states.delete(e)}render(){return h`<span part="base"
      ><slot name="start"></slot><slot></slot><slot name="end"></slot
    ></span>`}};Ti([l({type:Boolean,reflect:!0})],Je.prototype,"selected",void 0);Ti([l({type:Boolean,reflect:!0})],Je.prototype,"disabled",void 0);Ti([l()],Je.prototype,"label",void 0);Je=Ti([f("gs-tab")],Je);var uu=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function pu(s){s.role="tabpanel"}var Jo=Symbol("gesso.tabs.linkTab"),en=Symbol("gesso.tabs.showPanel"),Vr=class extends g{static{this.styles=zl}constructor(){super(),this.internals=this.attachInternals(),pu(this.internals)}[Jo](e){this.internals.ariaLabelledByElements=e?[e]:null}[en](e){e?this.internals.states.add("selected"):this.internals.states.delete("selected"),e?this.setAttribute("tabindex","0"):this.removeAttribute("tabindex")}render(){return h`<div part="base"><slot></slot></div>`}};Vr=uu([f("gs-tab-panel")],Vr);function gr(s,e,t,{orientation:r,rtl:i=!1,wrap:o=!0}){if(t===0)return-1;let n=0;if(r==="horizontal"?s==="ArrowRight"?n=i?-1:1:s==="ArrowLeft"&&(n=i?1:-1):s==="ArrowDown"?n=1:s==="ArrowUp"&&(n=-1),s==="Home")return 0;if(s==="End")return t-1;if(n===0)return-1;let c=(e<0?n>0?-1:t:e)+n;return o?(c+t)%t:Math.min(Math.max(c,0),t-1)}function Le(s,e){for(let t of s){let r=t===e?"0":"-1";t.getAttribute("tabindex")!==r&&t.setAttribute("tabindex",r)}}function T(s=document){let e=s.activeElement;for(;e?.shadowRoot?.activeElement;)e=e.shadowRoot.activeElement;return e}var Ts=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},tn=["automatic","manual"],rn=["horizontal","vertical"],Ss={name:!1,pairing:!1};function Sl(s,e,t){return s.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:e==="gs-before-select"}))}var Dt=class extends g{constructor(){super(...arguments),this.activation="automatic",this.orientation="horizontal",this.lastTabs=[],this.observer=new MutationObserver(e=>this.handleMutations(e)),this.handleClick=e=>{let t=this.tabFrom(e);t&&A(e,()=>this.userSelect(t))},this.handleKeydown=e=>{let t=this.tabFrom(e);if(!t||e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let r=this.tabs;if(e.key==="Enter"||e.key===" "){e.preventDefault(),this.userSelect(t);return}let i=gr(e.key,r.indexOf(t),r.length,{orientation:this.orientation==="vertical"?"vertical":"horizontal",rtl:this.matches(":dir(rtl)")});if(i<0)return;e.preventDefault();let o=r[i];Le(r,o),o.focus(),this.activation!=="manual"&&this.userSelect(o)},this.handleFocusIn=e=>{let t=this.tabFrom(e);t&&(this.focusedTab=t,Le(this.tabs,t))},this.handleFocusOut=e=>{let t=this.tabs;if(t.includes(e.relatedTarget))return;let r=t.find(i=>i.selected);r&&Le(t,r)}}static{this.styles=_l}get selectedIndex(){return this.tabs.findIndex(e=>e.selected)}connectedCallback(){super.connectedCallback(),customElements.upgrade(this),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("click",this.handleClick),this.addEventListener("focusin",this.handleFocusIn),this.addEventListener("focusout",this.handleFocusOut),this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeOldValue:!0,attributeFilter:["selected","disabled"]}),this.sync(),this.scheduleNameCheck()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("keydown",this.handleKeydown),this.removeEventListener("click",this.handleClick),this.removeEventListener("focusin",this.handleFocusIn),this.removeEventListener("focusout",this.handleFocusOut),this.observer.disconnect()}updated(e){super.updated(e);let t=this.renderRoot.querySelector('[part="tablist"]');if(t){let r=this.getRootNode(),i=this.labelledby?r.getElementById?.(this.labelledby):null;t.ariaLabelledByElements=i?[i]:null}}render(){return h`
      <div part="base">
        <div
          part="tablist"
          role="tablist"
          aria-label=${this.label||u}
          aria-orientation=${this.orientation==="vertical"?"vertical":u}
        >
          <slot name="tab" @slotchange=${()=>this.sync()}></slot>
        </div>
        <div part="panels"><slot @slotchange=${()=>this.sync()}></slot></div>
      </div>
    `}get tabs(){return[...this.children].filter(e=>e instanceof Je)}get panels(){return[...this.children].filter(e=>e instanceof Vr)}sync(e){let t=this.tabs,r=this.panels;for(let a of t)a.slot!=="tab"&&(a.slot="tab");t.forEach((a,c)=>a[Zo](r[c]??null)),r.forEach((a,c)=>a[Jo](t[c]??null)),t.length!==r.length&&t.length&&r.length&&this.warnPairing();let i=e?.selected&&t.includes(e)?e:t.find(a=>a.selected);if(!i){let a=this.lastTabs.findIndex(d=>d.selected&&!t.includes(d));i=(a>=0?[...t.slice(a),...t.slice(0,a).reverse()]:t).find(d=>!d.disabled)??t[0]}for(let a of t){let c=a===i;a.selected!==c&&(a.selected=c),a[Si]()}r.forEach((a,c)=>a[en](t[c]===i));let o=T(),n=t.find(a=>a===o);Le(t,n??i),this.focusedTab&&!t.includes(this.focusedTab)&&(!o||o===document.body)&&(this.focusedTab=void 0,i?.focus()),this.lastTabs=t}handleMutations(e){let t;for(let r of e){let i=r.target;r.type==="attributes"&&r.attributeName==="selected"&&i instanceof Je&&i.parentElement===this&&i.selected&&r.oldValue===null&&(t=i)}this.sync(t)}userSelect(e){if(e.disabled||e.selected)return;let t=this.tabs.indexOf(e);Sl(this,"gs-before-select",{tab:e,index:t})&&(e.selected=!0,this.sync(e),Sl(this,"gs-select",{tab:e,index:t}))}tabFrom(e){let t=this.tabs;return e.composedPath().find(r=>t.includes(r))}scheduleNameCheck(){Ss.name||(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>this.warnIfNoName(),{once:!0}):setTimeout(()=>this.warnIfNoName()))}warnIfNoName(){Ss.name||!this.isConnected||this.label||this.labelledby||(Ss.name=!0,console.warn("gs-tabs: this tablist has no name. Set label, or labelledby to the ID of a visible heading, so screen readers say what the tabs are for.",this))}warnPairing(){Ss.pairing||(Ss.pairing=!0,console.warn("gs-tabs: the number of tabs and panels differs. Tabs and panels are paired by order; extra ones are left unlinked.",this))}};Ts([l({reflect:!0,useDefault:!0,converter:S("gs-tabs",tn,"automatic","activation")})],Dt.prototype,"activation",void 0);Ts([l({reflect:!0,useDefault:!0,converter:S("gs-tabs",rn,"horizontal","orientation")})],Dt.prototype,"orientation",void 0);Ts([l()],Dt.prototype,"label",void 0);Ts([l()],Dt.prototype,"labelledby",void 0);Dt=Ts([f("gs-tabs")],Dt);var fr=new Map,Tl=0,jr=new Set,sn=new Set;function El(){for(let s of[...sn])s()}function $l(s){jr.has(s)||(jr.add(s),fr.set(s,++Tl),El())}function on(s){jr.delete(s)&&(fr.delete(s),El())}function Ei(s){return sn.add(s),()=>sn.delete(s)}function $i(){for(let t of document.querySelectorAll("dialog")){let r=t.open&&t.matches(":modal");r&&!fr.has(t)?fr.set(t,++Tl):!r&&!jr.has(t)&&fr.delete(t)}let s=null,e=-1;for(let[t,r]of fr){if(!(jr.has(t)||t.isConnected&&t.matches("dialog:modal"))){fr.delete(t);continue}r>e&&(s=t,e=r)}return s?{container:s,slot:jr.has(s)?"layer":null}:null}var gu='a[href], area[href], button, input:not([type="hidden"]), select, textarea, summary, iframe, [contenteditable=""], [contenteditable="true"], [tabindex]';function Ai(s){return s.getAttribute("tabindex")==="-1"?!1:s.matches(gu)?!s.disabled:s.shadowRoot?.delegatesFocus===!0}var Gr=m`
  :host {
    display: contents;
  }

  :host([hidden]) {
    display: none;
  }

  [part='dialog'] {
    box-sizing: border-box;
    inline-size: min(
      100% - 2 * var(--gs-space-4),
      var(--gs-dialog-inline-size, var(--gs-size-dialog))
    );
    max-inline-size: none;
    max-block-size: min(
      100dvh - 2 * var(--gs-space-6),
      var(--gs-dialog-max-block-size, 100dvh - 2 * var(--gs-space-6))
    );
    margin: auto;
    padding: var(--gs-space-0);
    border: var(--gs-border-width) solid var(--gs-dialog-border-color, transparent);
    border-radius: var(--gs-dialog-radius, var(--gs-radius-popup));
    background-color: var(--gs-dialog-bg, var(--gs-color-surface));
    color: var(--gs-dialog-fg, var(--gs-color-text));
    box-shadow: var(--gs-dialog-shadow, var(--gs-shadow-raised));
    overflow: hidden;
  }

  [part='dialog'][open] {
    display: flex;
    flex-direction: column;
  }

  [part='dialog'] {
    --_gs-dialog-duration: var(--gs-dialog-motion-duration, var(--gs-motion-duration-medium));
    transition-property: opacity, scale, overlay, display;
    transition-duration: var(--_gs-dialog-duration);
    transition-timing-function: var(--gs-motion-easing);
    transition-behavior: allow-discrete;
  }

  [part='dialog']:not([open]) {
    opacity: 0;
    scale: var(--gs-motion-overlay-scale);
  }

  @starting-style {
    [part='dialog'][open] {
      opacity: 0;
      scale: var(--gs-motion-overlay-scale);
    }
  }

  [part='dialog']::backdrop {
    background-color: var(--gs-dialog-backdrop, var(--gs-color-backdrop));
    transition-property: opacity, overlay, display;
    transition-duration: var(--_gs-dialog-duration);
    transition-timing-function: var(--gs-motion-easing);
    transition-behavior: allow-discrete;
  }

  [part='dialog']:not([open])::backdrop {
    opacity: 0;
  }

  @starting-style {
    [part='dialog'][open]::backdrop {
      opacity: 0;
    }
  }

  [part='header'] {
    display: flex;
    align-items: flex-start;
    gap: var(--gs-dialog-gap, var(--gs-space-4));
    padding: var(--gs-dialog-padding, var(--gs-space-6));
    padding-block-end: var(--gs-space-0);
  }

  [part='heading'] {
    flex: 1 1 auto;
    min-inline-size: var(--gs-space-0);
  }

  /* The author's heading keeps its level and size; only the browser's margins go. */
  [part='heading'] ::slotted(*) {
    margin: var(--gs-space-0);
  }

  [part='close-button'] {
    display: inline-grid;
    place-items: center;
    flex: none;
    box-sizing: border-box;
    min-inline-size: var(--gs-target-size-min);
    min-block-size: var(--gs-target-size-min);
    margin-block-start: calc(-1 * var(--gs-space-1));
    margin-inline-end: calc(-1 * var(--gs-space-1));
    padding: var(--gs-space-1);
    border: none;
    border-radius: var(--gs-radius-button);
    background-color: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
    transition-property: background-color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part='close-button'] svg {
    display: block;
    inline-size: var(--gs-control-size);
    block-size: var(--gs-control-size);
  }

  @media (hover: hover) {
    [part='close-button']:hover {
      background-color: var(--gs-color-surface-hover);
    }
  }

  [part='close-button']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-focus-ring-width);
    outline-color: var(--gs-dialog-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-focus-ring-offset);
  }

  [part='close-button']:focus:not(:focus-visible) {
    outline-style: none;
  }

  [part='body'] {
    flex: 1 1 auto;
    min-block-size: var(--gs-space-0);
    overflow: auto;
    padding-block: var(--gs-dialog-gap, var(--gs-space-4));
    padding-inline: var(--gs-dialog-padding, var(--gs-space-6));
  }

  /* The body is focusable only while it scrolls (keyboard scrolling); inset ring, since the
     dialog clips overflow. */
  [part='body']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-focus-ring-width);
    outline-color: var(--gs-dialog-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: calc(-1 * var(--gs-focus-ring-width));
  }

  [part='body']:focus:not(:focus-visible) {
    outline-style: none;
  }

  [part='body'] ::slotted(:first-child) {
    margin-block-start: var(--gs-space-0);
  }

  [part='body'] ::slotted(:last-child) {
    margin-block-end: var(--gs-space-0);
  }

  [part='footer'] {
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-end;
    gap: var(--gs-space-2);
    padding: var(--gs-dialog-padding, var(--gs-space-6));
    padding-block-start: var(--gs-space-0);
  }

  /* An empty header or footer takes no space; the body then takes the full padding there. */
  [part='header'][hidden],
  [part='footer'][hidden] {
    display: none;
  }

  [part='header'][hidden] + [part='body'] {
    padding-block-start: var(--gs-dialog-padding, var(--gs-space-6));
  }

  [part='body']:has(+ [part='footer'][hidden]) {
    padding-block-end: var(--gs-dialog-padding, var(--gs-space-6));
  }

  @media (forced-colors: active) {
    [part='dialog'] {
      border-color: CanvasText;
      box-shadow: none;
    }
  }
`;var Hr=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},nn=new Set;function an(s,e,t,r){return s.dispatchEvent(new CustomEvent(e,{detail:{open:!1,returnValue:t},bubbles:!0,composed:!0,cancelable:r}))}var W=class extends I(g){constructor(){super(...arguments),this.localize=new C(this),this.noCloseButton=!1,this.returnValue="",this.hasHeading=!1,this.hasFooter=!1,this.bodyScrolls=!1,this.resizeObserver=typeof ResizeObserver>"u"?null:new ResizeObserver(()=>this.measureBody()),this.closingForRemoval=!1,this.observeBody=()=>{let e=this.renderRoot.querySelector('[part="body"]'),t=e?.querySelector("slot");if(!(!e||!t||!this.resizeObserver)){this.resizeObserver.disconnect(),this.resizeObserver.observe(e);for(let r of t.assignedElements())this.resizeObserver.observe(r);this.measureBody()}},this.handleCancel=e=>{e.cancelable&&e.preventDefault(),this.userClose("",e.cancelable)},this.handleClose=()=>{if(this.closingForRemoval){this.closingForRemoval=!1;return}!this.open||this.dialog?.open||(this.returnValue=this.dialog?.returnValue??"",this.open=!1,an(this,"gs-close",this.returnValue,!1))},this.handleSubmit=e=>{let t=e.target,r=e.submitter;(r?.getAttribute("formmethod")??t.getAttribute("method")??"").toLowerCase()==="dialog"&&(e.preventDefault(),this.userClose(r?.value??"",!0))},this.handleSlotChange=()=>{this.requestUpdate()}}static{this.styles=Gr}closedByValue(){return"closerequest"}get dialogRole(){}get describedByBody(){return!1}initialFocusTarget(){return null}get initialFocusSlots(){return["","footer"]}get dialogName(){return this.label?{label:this.label}:this.hasHeading?{labelledBy:"heading"}:{}}renderContent(){return this.renderSections()}get dialog(){return this.renderRoot?.querySelector("dialog")??null}connectedCallback(){super.connectedCallback(),this.addEventListener("submit",this.handleSubmit),this.requestUpdate(),this.scheduleNameCheck()}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("submit",this.handleSubmit),this.resizeObserver?.disconnect(),on(this),this.dialog?.open&&(this.closingForRemoval=!0,this.dialog.close())}updated(e){super.updated(e);let t=this.dialog;!t||!this.isConnected||(this.open&&!t.open?(t.showModal(),this.observeBody(),this.focusInitial()):!this.open&&t.open&&t.close(),t.open?$l(this):on(this))}measureBody(){let e=this.renderRoot.querySelector('[part="body"]');e&&(this.bodyScrolls=e.scrollHeight>e.clientHeight+1)}focusInitial(e=!1){let t=this.initialFocusTarget();if(t&&(t.focus(),this.focusIsInside(t)))return;let r=[],i=this.querySelector("[autofocus]");i&&r.push(i);let o=c=>[...this.children].filter(d=>(d.getAttribute("slot")??"")===c);for(let c of this.initialFocusSlots.flatMap(o))for(let d of[c,...c.querySelectorAll("*")])Ai(d)&&r.push(d);let n=this.renderRoot.querySelector('[part="close-button"]');n&&r.push(n);for(let c of r)if(c.focus({preventScroll:!1}),this.focusIsInside(c))return;if(e)return;let a=[];for(let c of r){let d=c;d.hasUpdated===!1&&d.updateComplete&&a.push(d.updateComplete)}a.length!==0&&Promise.all(a).then(()=>{let c=this.dialog;if(!this.open||!c?.open)return;let p=(this.renderRoot instanceof ShadowRoot?this.renderRoot.activeElement:null)===c,b=document.activeElement===null||document.activeElement===document.body;(p||b)&&this.focusInitial(!0)})}focusIsInside(e){let t=document.activeElement;for(;t;){if(t===e)return!0;t=t.shadowRoot?.activeElement??null}return this.renderRoot instanceof ShadowRoot&&this.renderRoot.activeElement===e}requestClose(e){this.userClose(e??"",!0)}userClose(e,t){this.open&&an(this,"gs-before-close",e,t)&&(this.returnValue=e,this.open=!1,this.performUpdate(),an(this,"gs-close",e,!1))}readSlotContent(){let e=t=>[...this.children].some(r=>r.slot===t);this.hasHeading=e("heading"),this.hasFooter=e("footer")}willUpdate(e){super.willUpdate(e),this.readSlotContent()}scheduleNameCheck(){nn.has(this.localName)||(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>this.warnIfNoName(),{once:!0}):setTimeout(()=>this.warnIfNoName()))}warnIfNoName(){let e=this.dialogName;nn.has(this.localName)||!this.isConnected||e.label||e.labelledBy||(nn.add(this.localName),console.warn(`${this.localName}: this dialog has no name. Put a heading in the "heading" slot, or set label, so screen readers announce what the dialog is for.`,this))}render(){let e=this.dialogName;return h`
      <dialog
        part="dialog"
        aria-labelledby=${e.labelledBy??u}
        aria-label=${e.label||u}
        aria-describedby=${this.describedByBody?"body":u}
        role=${this.dialogRole??u}
        closedby=${this.closedByValue()}
        @cancel=${this.handleCancel}
        @close=${this.handleClose}
      >
        ${this.renderContent()}
        <slot name="layer"></slot>
      </dialog>
    `}renderSections(){return h`
      <div part="header" ?hidden=${!this.hasHeading&&this.noCloseButton}>
        <div part="heading" id="heading">
          <slot name="heading" @slotchange=${this.handleSlotChange}></slot>
        </div>
        ${this.noCloseButton?u:h`<button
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
      <div part="body" id="body" tabindex=${this.bodyScrolls?"0":u}>
        <slot @slotchange=${this.observeBody}></slot>
      </div>
      <div part="footer" ?hidden=${!this.hasFooter}>
        <slot name="footer" @slotchange=${this.handleSlotChange}></slot>
      </div>
    `}};Hr([l()],W.prototype,"label",void 0);Hr([l({attribute:"close-label"})],W.prototype,"closeLabel",void 0);Hr([l({type:Boolean,reflect:!0,attribute:"no-close-button"})],W.prototype,"noCloseButton",void 0);Hr([k()],W.prototype,"hasHeading",void 0);Hr([k()],W.prototype,"hasFooter",void 0);Hr([k()],W.prototype,"bodyScrolls",void 0);var Al=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Es=class extends W{constructor(){super(...arguments),this.lightDismiss=!1}closedByValue(){return this.lightDismiss?"any":"closerequest"}};Al([l({type:Boolean,reflect:!0,attribute:"light-dismiss"})],Es.prototype,"lightDismiss",void 0);Es=Al([f("gs-dialog")],Es);function Oi(s){return[...s.childNodes].filter(e=>!(e instanceof Element&&e.hasAttribute("slot"))).map(e=>e.textContent??"").join("").trim()}function fu(s,e,t){if(s.type==="checkbox"){s.checked=!s.checked;return}if(s.type!=="radio")return;let r=s.closest("gs-menu-group")??t;for(let i of e)i.type==="radio"&&(i.closest("gs-menu-group")??t)===r&&(i.checked=i===s)}function bu(s,e){s.dispatchEvent(new CustomEvent("gs-select",{detail:{item:e,value:e.value,checked:e.checked},bubbles:!0,composed:!0}))}function Ri(s,e,t,r,i){A(i,()=>{fu(e,t,r),bu(s,e)})}var Ol=m`
  [part='indicator'] {
    /* Follows the size's text (decision O); at m that property is the guaranteed-invalid
       initial value, so the chevron keeps the control size. */
    --_gs-menu-button-indicator-size: var(--_gs-button-size-font-size, var(--gs-control-size));
    flex: none;
    inline-size: var(--_gs-menu-button-indicator-size);
    block-size: var(--_gs-menu-button-indicator-size);
    margin-inline-end: calc(-1 * var(--gs-space-1));
  }

  :host([open]) [part='indicator'] {
    transform: scaleY(-1);
  }

  [part='menu'] {
    /* Default: the space available (the anchored popup caps it there), not the 20rem popup
       token, which suits a listbox but cuts most menus short (spec, Stage 6). */
    --_gs-popup-max-block-size: var(--gs-menu-max-block-size, 100dvh);
    --_gs-popup-motion-duration: var(--gs-menu-motion-duration, var(--gs-motion-duration-short));
    box-sizing: border-box;
    margin-block-start: var(--gs-menu-offset, var(--gs-space-1));
    padding: var(--gs-menu-padding, var(--gs-space-1));
    border-style: solid;
    border-width: var(--gs-border-width);
    border-color: var(--gs-menu-border-color, var(--gs-color-border-subtle));
    border-radius: var(--gs-menu-radius, var(--gs-radius-popup));
    background-color: var(--gs-menu-bg, var(--gs-color-surface));
    color: var(--gs-menu-fg, var(--gs-color-text));
    box-shadow: var(--gs-menu-shadow, none);
    font: inherit;
    font-weight: var(--gs-font-weight-normal);
    letter-spacing: inherit;
    text-align: start;
  }

  /* A slotted <hr> is the separator (native role). */
  [part='menu'] ::slotted(hr) {
    margin-block: var(--gs-space-1);
    margin-inline: var(--gs-space-0);
    border: none;
    border-block-start: var(--gs-border-width) solid
      var(--gs-menu-separator-color, var(--gs-color-border-subtle));
  }

  @media (forced-colors: active) {
    :host {
      --gs-menu-border-color: CanvasText;
      --gs-menu-separator-color: CanvasText;
    }

    [part='menu'] {
      box-shadow: none;
    }
  }
`,Rl=m`
  :host {
    position: relative;
    display: block;
    box-sizing: border-box;
    min-block-size: var(--gs-target-size-min);
    padding-block: var(--gs-menu-item-padding-block, var(--gs-space-2));
    padding-inline: var(--gs-menu-item-padding-inline, var(--gs-space-3));
    border-radius: var(--gs-menu-item-radius, var(--gs-radius-control));
    color: var(--gs-menu-fg, var(--gs-color-text));
    cursor: pointer;
    user-select: none;
    outline: none;
    transition-property: background-color, color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: flex;
    align-items: center;
    gap: var(--gs-space-2);
  }

  /* The check mark's box is always there on checkbox and radio items, so their labels align. */
  [part='check'] {
    display: inline-grid;
    place-items: center;
    flex: none;
    inline-size: var(--gs-control-size);
    block-size: var(--gs-control-size);
  }

  [part='check'] svg {
    inline-size: 100%;
    block-size: 100%;
  }

  [part='end'] {
    margin-inline-start: auto;
    padding-inline-start: var(--gs-space-4);
    color: var(--gs-menu-item-hint-fg, var(--gs-color-text-subtle));
  }

  @media (hover: hover) {
    :host(:hover:not([disabled])) {
      background-color: var(--gs-menu-item-bg-hover, var(--gs-color-surface-hover));
    }
  }

  /* Focus: a solid highlight in the action colors, 3:1 or more against the menu. */
  :host(:focus) {
    background-color: var(--gs-menu-item-bg-focus, var(--gs-color-action-bg));
    color: var(--gs-menu-item-fg-focus, var(--gs-color-action-fg));
  }

  :host(:focus) [part='end'] {
    color: inherit;
  }

  /*
   * In a menubar (menubar.spec.md, Stage 6): an item whose menu is open keeps a background while
   * focus is in its menu. The submenu chevron points to the inline end (mirrored in right-to-left), and
   * down on a menubar item in a row, where its menu opens below.
   */
  :host(:state(expanded):not(:focus)) {
    background-color: var(--gs-menubar-item-bg-open, var(--gs-color-surface-hover));
  }

  [part='submenu-indicator'] {
    display: inline-flex;
    flex: none;
    margin-inline-start: auto;
    inline-size: var(--gs-control-size);
    block-size: var(--gs-control-size);
  }

  :host(:state(in-bar)) [part='submenu-indicator'] {
    margin-inline-start: var(--gs-space-0);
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
    color: var(--gs-menu-item-fg-disabled, var(--gs-color-disabled-fg));
    cursor: default;
  }

  /* A focused disabled item keeps the disabled text color, so it still reads as unavailable, and
     shows focus with a ring inside its edge instead of the highlight. */
  :host([disabled]:focus) {
    background-color: transparent;
    color: var(--gs-menu-item-fg-disabled, var(--gs-color-disabled-fg));
    outline: var(--gs-focus-ring-width) solid var(--gs-focus-ring-color);
    outline-offset: calc(-1 * var(--gs-focus-ring-width));
  }

  @media (forced-colors: active) {
    :host {
      --gs-menu-item-bg-focus: Highlight;
      --gs-menu-item-fg-focus: HighlightText;
      --gs-menu-item-fg-disabled: GrayText;
      --gs-menu-item-hint-fg: CanvasText;
    }

    /* An open parent item is outlined, since backgrounds are forced. */
    :host(:state(expanded):not(:focus)) {
      outline: var(--gs-border-width) solid CanvasText;
      outline-offset: calc(-1 * var(--gs-border-width));
    }
  }
`,Ll=m`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='label'] {
    padding-block: var(--gs-space-2) var(--gs-space-1);
    padding-inline: var(--gs-menu-item-padding-inline, var(--gs-space-3));
    color: var(--gs-menu-group-label-fg, var(--gs-color-text-subtle));
    font-weight: var(--gs-font-weight-strong);
  }

  @media (forced-colors: active) {
    :host {
      --gs-menu-group-label-fg: CanvasText;
    }
  }
`;var Kr=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Il,Dl={normal:"menuitem",checkbox:"menuitemcheckbox",radio:"menuitemradio"};function ln(s,e){let t=Dl[s.type]?s.type:"normal";e.role=Dl[t],e.ariaChecked=t==="normal"?null:String(s.checked),e.ariaDisabled=s.disabled?"true":null,e.ariaKeyShortcuts=s.keyshortcuts||null;let r=s[$s];e.ariaHasPopup=r?"menu":null,e.ariaExpanded=r?String(r.open):null,e.ariaControlsElements=r?[r.menu]:null,r?.open?e.states.add("expanded"):e.states.delete("expanded")}var Li=Symbol("gesso.barPlacement"),As=Symbol("gesso.submenuLink"),$s=Symbol("gesso.submenuState"),Y=class extends g{static{this.styles=Rl}[(Il=$s,Li)](e){let t=this.internals.states;e?t.add("in-bar"):t.delete("in-bar"),e==="row"?t.add("in-row"):t.delete("in-row")}[As](e){let t=this[$s];t?.menu===e?.menu&&t?.open===e?.open||(this[$s]=e,ln(this,this.internals),this.requestUpdate())}constructor(){super(),this.internals=this.attachInternals(),this.type="normal",this.checked=!1,this.disabled=!1,this.value="",this.keyshortcuts="",this[Il]=null,ln(this,this.internals)}willUpdate(e){super.willUpdate(e),ln(this,this.internals)}render(){let e=this.type==="checkbox"||this.type==="radio";return h`
      <div part="base">
        ${e?h`<span part="check" aria-hidden="true">
                ${this.checked?h`<svg
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        stroke-width="2"
                      >
                        ${this.type==="radio"?w`<circle cx="8" cy="8" r="3" fill="currentColor" stroke="none" />`:w`<path
                                d="M3.5 8.5l3 3 6-7"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />`}
                      </svg>`:u}
              </span>`:h`<slot name="start"></slot>`}
        <slot></slot>
        <span part="end" aria-hidden="true"><slot name="end"></slot></span>
        ${this[$s]?h`<span part="submenu-indicator" aria-hidden="true"
                ><svg
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M6 3.5l4.5 4.5L6 12.5" /></svg
              ></span>`:u}
      </div>
    `}};Kr([l({reflect:!0,useDefault:!0})],Y.prototype,"type",void 0);Kr([l({type:Boolean,reflect:!0})],Y.prototype,"checked",void 0);Kr([l({type:Boolean,reflect:!0})],Y.prototype,"disabled",void 0);Kr([l()],Y.prototype,"value",void 0);Kr([l()],Y.prototype,"keyshortcuts",void 0);Y=Kr([f("gs-menu-item")],Y);var Pl=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function Ml(s,e){s.role="group",s.ariaLabel=e||null}var Os=class extends g{static{this.styles=Ll}constructor(){super(),this.internals=this.attachInternals(),this.label="",Ml(this.internals,this.label)}willUpdate(){Ml(this.internals,this.label)}render(){return h`
      <div part="base">
        ${this.label?h`<div part="label" aria-hidden="true">${this.label}</div>`:u}
        <slot></slot>
      </div>
    `}};Pl([l()],Os.prototype,"label",void 0);Os=Pl([f("gs-menu-group")],Os);var Wr=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},vt=class extends I(g){static{this.styles=[Re,mi,Ol]}static{this.formAssociated=!0}get form(){return this.internals.form}formDisabledCallback(){this.requestUpdate()}get isDisabled(){return this.disabled||this.fieldsetDisabled}constructor(){super(),this.internals=this.attachInternals(),this.fieldsetDisabled=!1,this.disabled=!1,this.variant="default",this.size="m",this.pill=!1,this.typeAhead=new U,this.closingFromOutside=!1,this.restoreFocus=!1,this.keepOpen=!1,this.outsideListening=!1,this.handleOutsidePointerdown=e=>{if(!(!this.open||e.composedPath().includes(this))){this.closingFromOutside=!0;try{this.close(!1)}finally{this.closingFromOutside=!1}}},this.handleFocusout=e=>{if(!this.open)return;let t=e.relatedTarget;if(!(t===null||t===this||this.contains(t))&&!this.renderRoot.contains(t)){this.closingFromOutside=!0;try{this.close(!1)}finally{this.closingFromOutside=!1}}},this.forwardHostClick=e=>{Et(this,e,()=>this.button)},this.handleButtonClick=e=>{A(e,()=>{this.isDisabled||(this.open?this.close(!0):this.openAndFocus("first"))})},this.handleButtonKeydown=e=>{if(!(this.isDisabled||this.toolbarOrientation==="vertical"&&(e.key==="ArrowUp"||e.key==="ArrowDown")))switch(e.key){case"ArrowDown":e.preventDefault(),this.openAndFocus("first");return;case"ArrowUp":e.preventDefault(),this.openAndFocus("last");return;case"Escape":if(!this.open)return;e.preventDefault(),e.stopPropagation(),this.close(!0);return}},this.toolbarOrientation=void 0,this.handleMenuKeydown=e=>{let t=this.items,r=T(),i=t.findIndex(a=>a===r||a.contains(r)),o=t[i];if(e.altKey||e.ctrlKey||e.metaKey)return;let n=gr(e.key,i,t.length,{orientation:"vertical"});if(n>=0){e.preventDefault(),this.focusItem(n);return}switch(e.key){case"Enter":e.preventDefault(),o&&o.click();return;case" ":if(e.preventDefault(),!o)return;this.keepOpen=o.type==="checkbox"||o.type==="radio";try{o.click()}finally{this.keepOpen=!1}return;case"Escape":e.preventDefault(),e.stopPropagation(),this.close(!0);return;case"Tab":this.button?.focus(),this.close(!1);return}if(U.isTypeAheadKey(e)){let a=this.typeAhead.type(e.key,t.map(Oi),i);a>=0&&this.focusItem(a)}},this.handleMenuMousedown=e=>{e.preventDefault()},this.handleItemClickCapture=e=>{let t=this.itemFromEvent(e);if(t){if(t.disabled||!this.open){e.stopImmediatePropagation(),e.preventDefault();return}Ri(this,t,this.items,this,e),this.keepOpen||this.close(!1)}},this.addEventListener("click",this.handleItemClickCapture,{capture:!0}),this.addEventListener("click",this.forwardHostClick,{capture:!0}),this.addEventListener("focusout",this.handleFocusout)}get items(){return[...this.querySelectorAll("gs-menu-item")].filter(e=>!e.hidden&&e.closest("gs-menu-button")===this)}get button(){return this.renderRoot?.querySelector('[part="base"]')??null}focus(e){this.button?.focus(e)}get menu(){return this.renderRoot?.querySelector('[part="menu"]')??null}[E](){return this.button}willUpdate(e){if(super.willUpdate(e),this.fieldsetDisabled=fi(this),this.open&&this.isDisabled&&(this.open=!1),e.has("open")&&!this.open){let t=T();this.restoreFocus=!this.closingFromOutside&&t!==null&&this.items.some(r=>r===t||r.contains(t)),this.typeAhead.reset(),this.removeOutsideListener()}}updated(e){if(super.updated(e),this.syncPopover(),this.open){for(let t of this.items)t.setAttribute("tabindex","-1");this.addOutsideListener()}this.restoreFocus&&(this.restoreFocus=!1,this.button?.focus())}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.syncPopover()}disconnectedCallback(){super.disconnectedCallback(),this.removeOutsideListener(),this.typeAhead.reset()}openAndFocus(e){if(this.isDisabled||!this.open&&!this.requestOpen(!0))return;let t=this.items;this.focusItem(e==="first"?0:t.length-1)}close(e){return this.requestOpen(!1,e)}focusItem(e){let t=this.items[e];t&&(t.setAttribute("tabindex","-1"),t.focus())}addOutsideListener(){this.outsideListening||(this.outsideListening=!0,document.addEventListener("pointerdown",this.handleOutsidePointerdown,!0))}removeOutsideListener(){this.outsideListening&&(this.outsideListening=!1,document.removeEventListener("pointerdown",this.handleOutsidePointerdown,!0))}[O](e){return this.toolbarOrientation=e.orientation,this.internals.states.add("in-toolbar"),{keeps:()=>this.open,leave:()=>{this.toolbarOrientation=void 0,this.internals.states.delete("in-toolbar")}}}itemFromEvent(e){for(let t of e.composedPath()){if(t===this)return null;if(t instanceof Element&&t.localName==="gs-menu-item"){let r=t;return this.items.includes(r)?r:null}}return null}syncPopover(){let e=this.menu,t=this.button;!e||!t||(this.open&&this.isConnected?Oe(e,t):ye(e))}render(){return h`
      <button
        part="base"
        id="button"
        type="button"
        aria-haspopup="menu"
        aria-expanded=${this.open?"true":"false"}
        aria-controls="menu"
        aria-label=${this.label||u}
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
    `}};Wr([l({type:Boolean,reflect:!0})],vt.prototype,"disabled",void 0);Wr([l()],vt.prototype,"label",void 0);Wr([l({reflect:!0,useDefault:!0,converter:S("gs-menu-button",vi,"default")})],vt.prototype,"variant",void 0);Wr([l({reflect:!0,useDefault:!0,converter:S("gs-menu-button",yi,"m","size")})],vt.prototype,"size",void 0);Wr([l({type:Boolean,reflect:!0})],vt.prototype,"pill",void 0);vt=Wr([f("gs-menu-button")],vt);var Fl=m`
  :host {
    --_gs-alert-tone-bg: var(--gs-color-info-bg);
    --_gs-alert-tone-fg: var(--gs-color-info-fg);
    --_gs-alert-tone-border: var(--gs-color-info-border);
    --_gs-alert-tone-icon: var(--gs-color-info-icon);
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  :host([variant='success']) {
    --_gs-alert-tone-bg: var(--gs-color-success-bg);
    --_gs-alert-tone-fg: var(--gs-color-success-fg);
    --_gs-alert-tone-border: var(--gs-color-success-border);
    --_gs-alert-tone-icon: var(--gs-color-success-icon);
  }

  :host([variant='warning']) {
    --_gs-alert-tone-bg: var(--gs-color-warning-bg);
    --_gs-alert-tone-fg: var(--gs-color-warning-fg);
    --_gs-alert-tone-border: var(--gs-color-warning-border);
    --_gs-alert-tone-icon: var(--gs-color-warning-icon);
  }

  :host([variant='danger']) {
    --_gs-alert-tone-bg: var(--gs-color-danger-bg);
    --_gs-alert-tone-fg: var(--gs-color-danger-fg);
    --_gs-alert-tone-border: var(--gs-color-danger-border);
    --_gs-alert-tone-icon: var(--gs-color-danger-icon);
  }

  [part='base'] {
    display: flex;
    align-items: flex-start;
    gap: var(--gs-alert-gap, var(--gs-space-3));
    box-sizing: border-box;
    padding: var(--gs-alert-padding, var(--gs-space-4));
    border: var(--gs-border-width) solid var(--gs-alert-border-color, var(--_gs-alert-tone-border));
    border-radius: var(--gs-alert-radius, var(--gs-radius-panel));
    background-color: var(--gs-alert-bg, var(--_gs-alert-tone-bg));
    color: var(--gs-alert-fg, var(--_gs-alert-tone-fg));
  }

  /* The icon sits on the first line of text: its box is one line tall. */
  [part='icon'] {
    display: inline-grid;
    place-items: center;
    flex: none;
    block-size: 1lh;
    color: var(--gs-alert-icon-color, var(--_gs-alert-tone-icon));
  }

  [part='icon'] svg,
  [part='icon'] ::slotted(svg) {
    display: block;
    inline-size: var(--gs-control-size);
    block-size: var(--gs-control-size);
  }

  [part='content'] {
    flex: 1 1 auto;
    min-inline-size: var(--gs-space-0);
  }

  [part='content'][hidden],
  [part='heading'][hidden] {
    display: none;
  }

  [part='heading'] {
    font-weight: var(--gs-font-weight-strong);
  }

  @media (forced-colors: active) {
    :host {
      --gs-alert-border-color: CanvasText;
      --gs-alert-icon-color: CanvasText;
    }
  }
`;var Yr=class{constructor(e){this.host=e,this.concealed=!1,this.revealId=0,e.addController(this)}reveal(){let e=++this.revealId;this.set(!0),requestAnimationFrame(()=>{requestAnimationFrame(()=>{e===this.revealId&&this.set(!1)})})}cancel(){this.revealId++,this.set(!1)}hostDisconnected(){this.cancel()}set(e){this.concealed!==e&&(this.concealed=e,this.host.requestUpdate())}};var mu={info:w`<circle cx="8" cy="8" r="6.25" /><path d="M8 7.25v4" /><circle cx="8" cy="4.75" r="0.75" fill="currentColor" stroke="none" />`,success:w`<circle cx="8" cy="8" r="6.25" /><path d="M5.25 8.25l1.75 1.75 3.75-4" />`,warning:w`<path d="M8 2.25l6.25 11H1.75z" stroke-linejoin="round" /><path d="M8 6.5v3" /><circle cx="8" cy="11.5" r="0.75" fill="currentColor" stroke="none" />`,danger:w`<path d="M5.5 1.75h5l3.75 3.75v5l-3.75 3.75h-5L1.75 10.5v-5z" stroke-linejoin="round" /><path d="M6 6l4 4M10 6l-4 4" />`};function Ii(s){return h`<svg
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="round"
  >
    ${mu[s]}
  </svg>`}var Di=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},ql=["info","success","warning","danger"];function Nl(s,e){s.role=e?"status":"alert"}var br=class extends g{static{this.styles=Fl}constructor(){super(),this.internals=this.attachInternals(),this.variant="info",this.polite=!1,this.hasHeading=!1,this.revealer=new Yr(this),this.handleHeadingChange=e=>{let t=e.target;this.hasHeading=t.assignedNodes({flatten:!0}).some(r=>r.nodeType===Node.ELEMENT_NODE||r.textContent?.trim())},Nl(this.internals,this.polite)}connectedCallback(){super.connectedCallback(),document.readyState!=="loading"&&this.reveal()}announce(){this.isConnected&&this.reveal()}reveal(){this.revealer.reveal()}willUpdate(e){super.willUpdate(e),e.has("polite")&&Nl(this.internals,this.polite)}render(){let e=ks(ql,this.variant,"info");return h`
      <div part="base">
        <span part="icon" aria-hidden="true">
          <slot name="icon">${Ii(e)}</slot>
        </span>
        <div part="content" ?hidden=${this.revealer.concealed}>
          <div part="heading" ?hidden=${!this.hasHeading}>
            <slot name="heading" @slotchange=${this.handleHeadingChange}></slot>
          </div>
          <div part="message"><slot></slot></div>
        </div>
      </div>
    `}};Di([l({reflect:!0,useDefault:!0,converter:S("gs-alert",ql,"info")})],br.prototype,"variant",void 0);Di([l({type:Boolean,reflect:!0})],br.prototype,"polite",void 0);Di([k()],br.prototype,"hasHeading",void 0);br=Di([f("gs-alert")],br);var vu=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Mi=class extends W{get dialogRole(){return"alertdialog"}get describedByBody(){return!0}get initialFocusSlots(){return["footer",""]}};Mi=vu([f("gs-alert-dialog")],Mi);var Ul=m`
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
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    list-style: none;
  }

  [part~='item'] {
    display: inline-flex;
    align-items: center;
  }

  [part='separator'] {
    flex: none;
    box-sizing: border-box;
    inline-size: var(--gs-breadcrumb-separator-size, var(--gs-space-2));
    block-size: var(--gs-breadcrumb-separator-size, var(--gs-space-2));
    margin-inline: var(--gs-breadcrumb-gap, var(--gs-space-2));
    border-block-start: var(--gs-border-width) solid
      var(--gs-breadcrumb-separator-color, var(--gs-color-text-subtle));
    border-inline-end: var(--gs-border-width) solid
      var(--gs-breadcrumb-separator-color, var(--gs-color-text-subtle));
    transform: rotate(45deg);
  }

  :host(:dir(rtl)) [part='separator'] {
    transform: rotate(-45deg);
  }

  @media (forced-colors: active) {
    :host {
      --gs-breadcrumb-separator-color: CanvasText;
      --gs-breadcrumb-link-color: LinkText;
      --gs-breadcrumb-current-color: CanvasText;
    }
  }
`,Bl=m`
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
    min-inline-size: var(--gs-target-size-min);
    min-block-size: var(--gs-target-size-min);
    border-radius: var(--gs-radius-control);
    color: var(--gs-breadcrumb-link-color, var(--gs-color-text));
    text-decoration-line: none;
    transition-property: color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  @media (hover: hover) {
    [part='link']:hover {
      text-decoration-line: underline;
    }
  }

  [part='link']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-focus-ring-width);
    outline-color: var(--gs-breadcrumb-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-focus-ring-offset);
  }

  /* The current page: a link marked current, or a text crumb. */
  [aria-current],
  [part='text'] {
    color: var(--gs-breadcrumb-current-color, var(--gs-color-text-subtle));
  }
`;var Pi=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},cn=Symbol("gesso.breadcrumb.setImpliedCurrent"),yt=class extends g{constructor(){super(...arguments),this.current=!1,this.impliedCurrent=!1}static{this.styles=Bl}[cn](e){this.impliedCurrent=e}render(){let e=this.current||this.impliedCurrent?"page":u;return this.href!==void 0&&this.href!==null?h`<a part="link" href=${this.href} aria-current=${e}><slot></slot></a>`:h`<span part="text" aria-current=${e}><slot></slot></span>`}};Pi([l()],yt.prototype,"href",void 0);Pi([l({type:Boolean,reflect:!0})],yt.prototype,"current",void 0);Pi([k()],yt.prototype,"impliedCurrent",void 0);yt=Pi([f("gs-breadcrumb-item")],yt);var dn=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Vl=s=>`crumb-${s}`,Xr=class extends g{constructor(){super(...arguments),this.localize=new C(this),this.count=0,this.observer=new MutationObserver(()=>this.requestUpdate())}static{this.styles=Ul}connectedCallback(){super.connectedCallback(),customElements.upgrade(this),this.observer.observe(this,{childList:!0,attributes:!0,subtree:!0,attributeFilter:["current","slot"]}),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}get items(){return[...this.children].filter(e=>e instanceof yt)}willUpdate(){let e=this.items;e.forEach((r,i)=>{let o=Vl(i);r.slot!==o&&(r.slot=o)}),this.count=e.length;let t=e.some(r=>r.current);e.forEach((r,i)=>r[cn](!t&&i===e.length-1)),this.observer.takeRecords()}render(){let e=Array.from({length:this.count},(t,r)=>r);return h`
      <nav part="base" aria-label=${(this.label??this.localize.term("breadcrumb"))||u}>
        <ol part="list">
          ${e.map(t=>h`<li part="item">
                ${t>0?h`<span part="separator" aria-hidden="true"></span>`:u}
                <slot name=${Vl(t)}></slot>
              </li>`)}
        </ol>
      </nav>
    `}};dn([l()],Xr.prototype,"label",void 0);dn([k()],Xr.prototype,"count",void 0);Xr=dn([f("gs-breadcrumb")],Xr);var jl=m`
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
    column-gap: var(--gs-meter-gap, var(--gs-space-2));
    row-gap: var(--gs-meter-gap, var(--gs-space-1));
  }

  [part='label'] {
    grid-column: 1 / -1;
    font-weight: var(--gs-font-weight-medium);
  }

  [part='label'][hidden] {
    display: none;
  }

  [part='track'] {
    box-sizing: border-box;
    /* A drawn bar has no width of its own; without this, a meter in a shrink-to-fit container
       (a flex row, a centered canvas) collapsed to its label's width (found in Stage 8). */
    min-inline-size: var(--gs-meter-min-inline-size, var(--gs-size-meter));
    block-size: var(--gs-meter-block-size, var(--gs-space-2));
    overflow: hidden;
    border: var(--gs-border-width) solid var(--gs-meter-track-border, var(--gs-color-border));
    border-radius: var(--gs-meter-radius, var(--gs-radius-full));
    background-color: var(--gs-meter-track-bg, var(--gs-color-surface-hover));
  }

  [part~='fill'] {
    block-size: 100%;
    background-color: var(--gs-meter-fill, var(--gs-color-text));
    transition-property: inline-size, background-color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part~='fill-good'] {
    background-color: var(--gs-meter-fill-good, var(--gs-color-success-border));
  }

  [part~='fill-fair'] {
    background-color: var(--gs-meter-fill-fair, var(--gs-color-warning-border));
  }

  [part~='fill-poor'] {
    background-color: var(--gs-meter-fill-poor, var(--gs-color-danger-border));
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
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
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
      --gs-meter-track-border: CanvasText;
      --gs-meter-fill: CanvasText;
      --gs-meter-fill-good: CanvasText;
      --gs-meter-fill-fair: CanvasText;
      --gs-meter-fill-poor: CanvasText;
    }

    [part~='fill'] {
      forced-color-adjust: none;
    }
  }
`;var Ge=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},pe=class extends g{constructor(){super(...arguments),this.value=0,this.min=0,this.max=1,this.hideLabel=!1,this.hasLabel=!1,this.handleLabelChange=()=>{this.requestUpdate()}}static{this.styles=jl}willUpdate(){this.hasLabel=[...this.children].some(e=>e.slot==="label")}get range(){let e=Number.isFinite(this.min)?this.min:0,t=Number.isFinite(this.max)?Math.max(this.max,e):Math.max(1,e),r=Number.isFinite(this.value)?this.value:0;return{min:e,max:t,value:Math.min(Math.max(r,e),t)}}get region(){if(this.low===void 0&&this.high===void 0&&this.optimum===void 0)return"none";let{min:e,max:t,value:r}=this.range,i=c=>c!==void 0&&Number.isFinite(c)?c:void 0,o=Math.min(Math.max(i(this.low)??e,e),t),n=Math.min(Math.max(i(this.high)??t,o),t),a=Math.min(Math.max(i(this.optimum)??(e+t)/2,e),t);return a<o?r<=o?"good":r<=n?"fair":"poor":a>n?r>=n?"good":r>=o?"fair":"poor":r>=o&&r<=n?"good":"fair"}get percent(){let{min:e,max:t,value:r}=this.range;return t>e?(r-e)/(t-e)*100:0}render(){let{min:e,max:t,value:r}=this.range,i=this.hasLabel||!!this.label;return h`
      <div part="base">
        <span part="label" id="label" ?hidden=${!i}
          ><slot name="label" @slotchange=${this.handleLabelChange}>${this.label??""}</slot></span
        >
        <meter
          part="native"
          .value=${r}
          min=${e}
          max=${t}
          low=${this.low??u}
          high=${this.high??u}
          optimum=${this.optimum??u}
          aria-labelledby=${i?"label":u}
          aria-valuetext=${this.valueText||u}
        ></meter>
        <div part="track" aria-hidden="true">
          <div
            part="fill ${this.region==="none"?"":`fill-${this.region}`}"
            style="inline-size: ${this.percent}%"
          ></div>
        </div>
        ${this.valueText?h`<span part="value" aria-hidden="true">${this.valueText}</span>`:u}
      </div>
    `}};Ge([l({type:Number})],pe.prototype,"value",void 0);Ge([l({type:Number})],pe.prototype,"min",void 0);Ge([l({type:Number})],pe.prototype,"max",void 0);Ge([l({type:Number})],pe.prototype,"low",void 0);Ge([l({type:Number})],pe.prototype,"high",void 0);Ge([l({type:Number})],pe.prototype,"optimum",void 0);Ge([l()],pe.prototype,"label",void 0);Ge([l({type:Boolean,reflect:!0,attribute:"hide-label"})],pe.prototype,"hideLabel",void 0);Ge([l({attribute:"value-text"})],pe.prototype,"valueText",void 0);Ge([k()],pe.prototype,"hasLabel",void 0);pe=Ge([f("gs-meter")],pe);var Gl=m`
  :host {
    --_fill: var(--gs-progress-fill, var(--gs-color-action-bg));
    --_track-bg: var(--gs-progress-track-bg, var(--gs-color-surface-hover));
    --_track-border: var(--gs-progress-track-border, var(--gs-color-border));
    --_ring-track: var(--_track-bg);
    --_ring-size: var(--gs-progress-ring-size, var(--gs-control-size));
    --_ring-width: var(--gs-progress-ring-width, var(--gs-border-width-strong));
    --_duration: var(--gs-progress-duration, var(--gs-motion-duration-loop));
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
    column-gap: var(--gs-progress-gap, var(--gs-space-2));
    row-gap: var(--gs-progress-gap, var(--gs-space-1));
  }

  [part='label'] {
    grid-column: 1 / -1;
    font-weight: var(--gs-font-weight-medium);
  }

  :host([shape='ring']) [part='base'] {
    display: flex;
    align-items: center;
    gap: var(--gs-progress-gap, var(--gs-space-2));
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
    min-inline-size: var(--gs-progress-min-inline-size, var(--gs-size-meter));
    block-size: var(--gs-progress-block-size, var(--gs-space-2));
    overflow: hidden;
    border: var(--gs-border-width) solid var(--_track-border);
    border-radius: var(--gs-progress-radius, var(--gs-radius-full));
    background-color: var(--_track-bg);
  }

  div[part='fill'] {
    block-size: 100%;
    inline-size: calc(var(--_value, 0) * 1%);
    background-color: var(--_fill);
    transition-property: inline-size;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  /* Indeterminate: a segment, 40% of the track, sweeps from just before the inline start to
     just past the end (translate percentages are the segment's own width: 100% / 40% = 250%). */
  :host(:state(indeterminate)) div[part='fill'] {
    inline-size: 40%;
    border-radius: inherit;
    transition: none;
    animation: gs-progress-sweep var(--_duration) linear infinite;
  }

  @keyframes gs-progress-sweep {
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
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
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
    animation: gs-progress-turn var(--_duration) linear infinite;
  }

  :host(:state(indeterminate):dir(rtl)) .ring {
    animation-direction: reverse;
  }

  @keyframes gs-progress-turn {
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
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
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
      animation: gs-progress-fade var(--_duration) ease-in-out infinite alternate;
    }

    :host(:state(indeterminate):dir(rtl)) .ring {
      animation-direction: alternate;
    }
  }

  @keyframes gs-progress-fade {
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
`;var Mt=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},hn=["bar","ring"],Hl=!1;var yu={fromAttribute(s){return s===null?"bar":hn.includes(s)?s:(Hl||(Hl=!0,console.warn(`<gs-progress>: unknown shape "${s}". Use "bar", "ring"; showing "bar".`)),"bar")},toAttribute:s=>s},wu={fromAttribute:s=>s===null?void 0:Number(s)},He=class extends g{constructor(){super(...arguments),this.internals=this.attachInternals(),this.localize=new C(this),this.max=1,this.shape="bar",this.hideLabel=!1,this.hasLabel=!1,this.handleLabelChange=()=>{this.requestUpdate()}}static{this.styles=Gl}get indeterminate(){return this.value===void 0||this.value===null}get range(){let e=Number.isFinite(this.max)&&this.max>0?this.max:1,t=Number.isFinite(this.value)?this.value:0;return{max:e,value:Math.min(Math.max(t,0),e)}}get percent(){let{max:e,value:t}=this.range;return t/e*100}willUpdate(){this.hasLabel=[...this.children].some(e=>e.slot==="label"),this.indeterminate?this.internals.states.add("indeterminate"):this.internals.states.delete("indeterminate")}renderIndicator(){let e=this.indeterminate?u:`--_value: ${this.percent}`;return this.shape==="ring"?h`<svg class="ring" aria-hidden="true" style=${e}>
        ${w`<circle part="track" pathLength="100"></circle>
          <circle part="fill" pathLength="100"></circle>`}
      </svg>`:h`<div part="track" aria-hidden="true">
      <div part="fill" style=${e}></div>
    </div>`}render(){let{max:e,value:t}=this.range,r=this.hasLabel||!!this.label;return h`
      <div part="base">
        <span part="label" id="label" ?hidden=${!r}
          ><slot name="label" @slotchange=${this.handleLabelChange}>${this.label??""}</slot></span
        >
        <progress
          part="native"
          value=${this.indeterminate?u:t}
          max=${e}
          aria-labelledby=${r?"label":u}
          aria-label=${r?u:this.localize.term("loading")}
          aria-valuetext=${this.valueText||u}
        ></progress>
        ${this.renderIndicator()}
        ${this.valueText?h`<span part="value" aria-hidden="true">${this.valueText}</span>`:u}
      </div>
    `}};Mt([l({converter:wu})],He.prototype,"value",void 0);Mt([l({type:Number})],He.prototype,"max",void 0);Mt([l({reflect:!0,useDefault:!0,converter:yu})],He.prototype,"shape",void 0);Mt([l()],He.prototype,"label",void 0);Mt([l({type:Boolean,reflect:!0,attribute:"hide-label"})],He.prototype,"hideLabel",void 0);Mt([l({attribute:"value-text"})],He.prototype,"valueText",void 0);Mt([k()],He.prototype,"hasLabel",void 0);He=Mt([f("gs-progress")],He);var Kl=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},mr=Symbol("gesso.blocksImplicitSubmission");function Pt(s,e){window.addEventListener("keydown",t=>{t===s&&!t.defaultPrevented&&e()},{once:!0})}function Ft(s){let e=i=>i.form===s,t=[...s.ownerDocument.querySelectorAll('button, input[type="submit" i], input[type="image" i], gs-button')].find(i=>e(i)?i instanceof HTMLButtonElement?i.type==="submit":i instanceof HTMLInputElement?!0:i.getAttribute("type")==="submit":!1);return t?(t.disabled===!0||t.matches(":disabled")||t.click(),!0):!1}function Nt(s){class e extends de(P(s)){constructor(){super(...arguments),this.placeholder="",this.autocomplete="",this.hasStart=!1,this.hasEnd=!1,this.handleFieldPointerdown=r=>{let i=this.nativeField;if(!i||this.isDisabled||r.button!==0)return;let o=r.currentTarget;r.composedPath().some(a=>a instanceof HTMLElement&&a!==o&&a.matches("input, button, a[href], select, textarea, [tabindex], [contenteditable]"))||(r.preventDefault(),i.focus())},this.keepFocus=r=>{r.button===0&&this.shadowRoot?.activeElement===this.nativeField&&r.preventDefault()}}get[mr](){return!0}get nativeField(){return this.renderRoot?.querySelector('[part="input"]')??null}get fieldInput(){let r=this.nativeField;return r instanceof HTMLInputElement?r:null}applyReadOnly(){}get describedControl(){return this.nativeField}willUpdate(r){super.willUpdate(r);let i=o=>[...this.children].some(n=>n.getAttribute("slot")===o);this.hasStart=i("start"),this.hasEnd=i("end")}handleFieldEnter(r){return r.key!=="Enter"||r.isComposing||r.repeat?!1:(Pt(r,()=>this.implicitSubmit()),!0)}implicitSubmit(){let r=this.form;if(!r||Ft(r))return;[...r.elements].filter(o=>o[mr]===!0||o instanceof HTMLInputElement&&/^(text|search|url|tel|email|password|date|month|week|time|datetime-local|number)$/.test(o.type)).length===1&&r.requestSubmit()}}return Kl([l({converter:Ae,reflect:!0})],e.prototype,"placeholder",void 0),Kl([l({converter:Ae,reflect:!0})],e.prototype,"autocomplete",void 0),e}var et=m`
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
    font-weight: var(--gs-font-weight-medium);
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
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part='input'] {
    flex: 1;
    min-inline-size: var(--gs-space-0);
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    /* Never below 16px, even if the token is set smaller: Safari on iOS zooms in on smaller
       text when the field takes focus (input.spec.md, Flagged risks). */
    font-size: max(var(--gs-scale-font-16), var(--_font-size));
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
    margin-block: calc(-1 * var(--gs-space-1));
    padding: var(--gs-space-0);
    border: none;
    border-radius: var(--_button-radius, var(--gs-radius-button));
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
    outline-offset: var(--gs-space-0);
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
    gap: var(--gs-space-1);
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
`,Fi=m`
  :host([variant='filled']) {
    --_field-edge-block-start: var(--gs-space-0);
    --_field-edge-inline: var(--gs-space-0);
    --_field-edge-block-end: var(--_underline-width);
    --_field-bg: var(--_filled-bg);
    --_field-radius-end: var(--gs-radius-none);
  }

  :host([variant='underlined']) {
    --_field-edge-block-start: var(--gs-space-0);
    --_field-edge-inline: var(--gs-space-0);
    --_field-edge-block-end: var(--_underline-width);
    --_field-bg: transparent;
    --_field-radius-start: var(--gs-radius-none);
    --_field-radius-end: var(--gs-radius-none);
    --_field-padding-inline: var(--gs-space-0);
  }

  @media (forced-colors: active) {
    :host([variant='filled']) {
      --_field-bg: Field;
    }
  }
`;var xu=m`
  :host {
    --_gap: var(--gs-input-gap, var(--gs-space-2));
    --_fg: var(--gs-input-fg, var(--gs-color-text));
    --_bg: var(--gs-input-bg, var(--gs-color-surface));
    --_bg-readonly: var(--gs-input-bg-readonly, var(--gs-color-surface-raised));
    --_bg-disabled: var(--gs-input-bg-disabled, var(--gs-color-disabled-bg));
    --_fg-disabled: var(--gs-input-fg-disabled, var(--gs-color-disabled-fg));
    --_placeholder-fg: var(--gs-input-placeholder-fg, var(--gs-color-text-subtle));
    --_hint-fg: var(--gs-input-hint-fg, var(--gs-color-text-subtle));
    --_error-fg: var(--gs-input-error-fg, var(--gs-color-danger-icon));
    --_border-width: var(--gs-input-border-width, var(--gs-border-width));
    --_border-color: var(--gs-input-border-color, var(--gs-color-border));
    --_border-color-hover: var(--gs-input-border-color-hover, var(--gs-color-action-bg));
    --_border-color-invalid: var(--gs-input-border-color-invalid, var(--gs-color-danger-border));
    --_radius: var(--gs-input-radius, var(--gs-radius-control));
    /* The buttons inside the field (clear, show password, step) are 6px buttons until a theme
       sets the field's own radius; then they follow it. */
    --_button-radius: var(--gs-input-radius, var(--gs-radius-button));
    --_padding-inline: var(--gs-input-padding-inline, var(--gs-space-3));
    --_padding-block: var(--gs-input-padding-block, var(--gs-space-1));
    --_min-size: var(--gs-input-min-size, var(--gs-target-size-min));
    --_control-min-size: var(--gs-input-min-size, var(--gs-size-control-min));
    --_font-size: var(--gs-input-font-size, var(--gs-font-size-md));
    --_icon-size: var(--gs-input-icon-size, var(--gs-control-size));
    --_button-bg-hover: var(--gs-input-button-bg-hover, var(--gs-color-surface-hover));
    --_ring-color: var(--gs-input-focus-ring-color, var(--gs-focus-ring-color));
    --_ring-width: var(--gs-input-focus-ring-width, var(--gs-focus-ring-width));
    --_ring-offset: var(--gs-input-focus-ring-offset, var(--gs-focus-ring-offset));
    --_filled-bg: var(--gs-input-filled-bg, var(--gs-color-surface-raised));
    --_underline-width: var(--gs-input-underline-width, var(--gs-border-width-strong));
  }
`,ku=m`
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
    margin-inline-end: calc(-1 * var(--gs-space-1));
  }

  [part='reveal-button'][aria-pressed='true'] {
    color: var(--_fg);
  }
`,Wl=[xu,et,Fi,ku];var tt=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},_u=["text","email","url","tel","password","search"];function Cu(s){let e=typeof s=="string"?s.toLowerCase():"";return _u.includes(e)?e:"text"}var Xl={fromAttribute:s=>{let e=s===null?NaN:Number.parseInt(s,10);return Number.isFinite(e)&&e>=0?e:-1},toAttribute:s=>s>=0?String(s):null},Yl=["inputmode","enterkeyhint","spellcheck","autocapitalize","autocorrect"],zu=w`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>`,Su=w`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M1.5 8C3.3 4.7 5.6 3 8 3s4.7 1.7 6.5 5c-1.8 3.3-4.1 5-6.5 5S3.3 11.3 1.5 8Z"/><circle cx="8" cy="8" r="2"/></svg>`,xe=class extends Nt(L(g)){constructor(){super(...arguments),this.typeValue="text",this.defaultValue="",this.valueValue="",this.dirty=!1,this.minLength=-1,this.maxLength=-1,this.pattern="",this.variant="outlined",this.noReveal=!1,this.localize=new C(this),this.revealed=!1,this.handleInput=e=>{let t=e.target;this.valueValue=t.value,this.dirty=!0,this.requestUpdate("value")},this.handleChange=()=>{this.userValidity=!0,this.requestUpdate(),this.dispatchEvent(new Event("change",{bubbles:!0}))},this.pendingSelection=null,this.toggleReveal=()=>{let e=this.input;e&&(this.pendingSelection=[e.selectionStart,e.selectionEnd]),this.revealed=!this.revealed,this.requestUpdate()},this.handleKeydown=e=>{this.handleFieldEnter(e)||e.key==="Escape"&&this.type==="search"&&this.value!==""&&!this.readOnly&&!this.isDisabled&&(e.preventDefault(),this.clear())},this.clear=()=>{let e=this.input;!e||this.value===""||(this.value="",e.value="",e.focus(),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0})))}}static{this.styles=Wl}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}get type(){return this.typeValue}set type(e){let t=this.typeValue;this.typeValue=Cu(e),this.requestUpdate("type",t)}get value(){return this.dirty?this.valueValue:this.defaultValue}set value(e){let t=this.value;this.valueValue=e==null?"":String(e),this.dirty=!0,this.requestUpdate("value",t)}static get observedAttributes(){return[...super.observedAttributes,...Yl]}attributeChangedCallback(e,t,r){super.attributeChangedCallback(e,t,r),Yl.includes(e)&&this.requestUpdate()}get input(){return this.fieldInput}[E](){return this.input}select(){this.input?.select()}setSelectionRange(e,t,r){this.input?.setSelectionRange(e,t,r)}setRangeText(e,t,r,i){let o=this.input;o&&(t===void 0||r===void 0?o.setRangeText(e):o.setRangeText(e,t,r,i),this.value=o.value)}get selectionStart(){return this.input?.selectionStart??null}set selectionStart(e){this.input&&(this.input.selectionStart=e)}get selectionEnd(){return this.input?.selectionEnd??null}set selectionEnd(e){this.input&&(this.input.selectionEnd=e)}get selectionDirection(){return this.input?.selectionDirection??null}set selectionDirection(e){this.input&&(this.input.selectionDirection=e)}formResetCallback(){super.formResetCallback(),this.dirty=!1,this.valueValue="",this.revealed=!1,this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&(this.value=e)}formValue(){let e=this.value;return{value:e,state:e}}validationTarget(){let e=this.input;return e?(e.value!==this.value&&(e.value=this.value),e.required=this.required,e.readOnly=this.readOnly,e.disabled=this.isDisabled,this.pattern?e.pattern=this.pattern:e.removeAttribute("pattern"),this.minLength>=0?e.minLength=this.minLength:e.removeAttribute("minlength"),this.maxLength>=0?e.maxLength=this.maxLength:e.removeAttribute("maxlength"),e):null}willUpdate(e){super.willUpdate(e),e.has("type")&&this.type!=="password"&&(this.revealed=!1)}updated(e){super.updated(e);let t=this.input;if(t&&this.pendingSelection){let[r,i]=this.pendingSelection;this.pendingSelection=null,this.shadowRoot?.activeElement===t&&t.setSelectionRange(r,i)}}[O](){return{keeps:({step:e})=>{let t=this.input;return e===0||t!==null&&!Mr(t,e)}}}render(){let e=this.isDisabled,t=this.type==="password"&&!this.noReveal,r=this.type==="search"&&this.value!==""&&!e&&!this.readOnly,i=o=>this.getAttribute(o)??u;return h`<div part="base">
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
          .value=${R(this.value)}
          ?disabled=${e}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          minlength=${this.minLength>=0?this.minLength:u}
          maxlength=${this.maxLength>=0?this.maxLength:u}
          pattern=${this.pattern||u}
          placeholder=${this.placeholder||u}
          autocomplete=${this.autocomplete||u}
          inputmode=${i("inputmode")}
          enterkeyhint=${i("enterkeyhint")}
          spellcheck=${i("spellcheck")}
          autocapitalize=${i("autocapitalize")}
          autocorrect=${i("autocorrect")}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @keydown=${this.handleKeydown}
        />
        <span part="end" ?hidden=${!this.hasEnd}>
          <slot name="end" @slotchange=${this.handleSlotChange}></slot>
        </span>
        ${r?h`<button
                part="clear-button"
                class="field-button"
                type="button"
                tabindex="-1"
                aria-label=${this.clearLabel??this.localize.term("clear")}
                @pointerdown=${this.keepFocus}
                @click=${this.clear}
              >
                ${zu}
              </button>`:u}
        ${t?h`<button
                part="reveal-button"
                class="field-button"
                type="button"
                aria-label=${this.revealLabel??this.localize.term("showPassword")}
                aria-pressed=${String(this.revealed)}
                ?disabled=${e}
                @pointerdown=${this.keepFocus}
                @click=${this.toggleReveal}
              >
                ${Su}
              </button>`:u}
      </div>
      <div part="hint" ?hidden=${!this.hasHint}>
        <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
      </div>
      ${this.renderError()}
    </div>`}};tt([l({reflect:!0,useDefault:!0})],xe.prototype,"type",null);tt([l({attribute:"value",converter:Ae,reflect:!0})],xe.prototype,"defaultValue",void 0);tt([l({attribute:"minlength",converter:Xl,reflect:!0})],xe.prototype,"minLength",void 0);tt([l({attribute:"maxlength",converter:Xl,reflect:!0})],xe.prototype,"maxLength",void 0);tt([l({converter:Ae,reflect:!0})],xe.prototype,"pattern",void 0);tt([l({reflect:!0,useDefault:!0,converter:S("gs-input",bi,"outlined")})],xe.prototype,"variant",void 0);tt([l({type:Boolean,reflect:!0,attribute:"no-reveal"})],xe.prototype,"noReveal",void 0);tt([l({attribute:"reveal-label"})],xe.prototype,"revealLabel",void 0);tt([l({attribute:"clear-label"})],xe.prototype,"clearLabel",void 0);xe=tt([f("gs-input")],xe);var Ql="important",Tu=" !"+Ql,Zl=Xe(class extends $e{constructor(s){if(super(s),s.type!==ve.ATTRIBUTE||s.name!=="style"||s.strings?.length>2)throw Error("The `styleMap` directive must be used in the `style` attribute and must be the only part in the attribute.")}render(s){return Object.keys(s).reduce((e,t)=>{let r=s[t];return r==null?e:e+`${t=t.includes("-")?t:t.replace(/(?:^(webkit|moz|ms|o)|)(?=[A-Z])/g,"-$&").toLowerCase()}:${r};`},"")}update(s,[e]){let{style:t}=s.element;if(this.ft===void 0)return this.ft=new Set(Object.keys(e)),this.render(e);for(let r of this.ft)e[r]==null&&(this.ft.delete(r),r.includes("-")?t.removeProperty(r):t[r]=null);for(let r in e){let i=e[r];if(i!=null){this.ft.add(r);let o=typeof i=="string"&&i.endsWith(Tu);r.includes("-")||o?t.setProperty(r,o?i.slice(0,-11):i,o?Ql:""):t[r]=i}}return q}});var Eu=m`
  :host {
    --_gap: var(--gs-textarea-gap, var(--gs-space-2));
    --_fg: var(--gs-textarea-fg, var(--gs-color-text));
    --_bg: var(--gs-textarea-bg, var(--gs-color-surface));
    --_bg-readonly: var(--gs-textarea-bg-readonly, var(--gs-color-surface-raised));
    --_bg-disabled: var(--gs-textarea-bg-disabled, var(--gs-color-disabled-bg));
    --_fg-disabled: var(--gs-textarea-fg-disabled, var(--gs-color-disabled-fg));
    --_placeholder-fg: var(--gs-textarea-placeholder-fg, var(--gs-color-text-subtle));
    --_hint-fg: var(--gs-textarea-hint-fg, var(--gs-color-text-subtle));
    --_error-fg: var(--gs-textarea-error-fg, var(--gs-color-danger-icon));
    --_border-width: var(--gs-textarea-border-width, var(--gs-border-width));
    --_border-color: var(--gs-textarea-border-color, var(--gs-color-border));
    --_border-color-hover: var(--gs-textarea-border-color-hover, var(--gs-color-action-bg));
    --_border-color-invalid: var(--gs-textarea-border-color-invalid, var(--gs-color-danger-border));
    --_radius: var(--gs-textarea-radius, var(--gs-radius-control));
    /* The buttons inside the field (clear, show password, step) are 6px buttons until a theme
       sets the field's own radius; then they follow it. */
    --_button-radius: var(--gs-textarea-radius, var(--gs-radius-button));
    --_padding-inline: var(--gs-textarea-padding-inline, var(--gs-space-3));
    --_padding-block: var(--gs-textarea-padding-block, var(--gs-space-2));
    --_min-size: var(--gs-textarea-min-size, var(--gs-target-size-min));
    --_control-min-size: var(--gs-textarea-min-size, var(--gs-size-control-min));
    --_font-size: var(--gs-textarea-font-size, var(--gs-font-size-md));
    --_icon-size: var(--gs-textarea-icon-size, var(--gs-control-size));
    --_ring-color: var(--gs-textarea-focus-ring-color, var(--gs-focus-ring-color));
    --_ring-width: var(--gs-textarea-focus-ring-width, var(--gs-focus-ring-width));
    --_ring-offset: var(--gs-textarea-focus-ring-offset, var(--gs-focus-ring-offset));
    --_filled-bg: var(--gs-textarea-filled-bg, var(--gs-color-surface-raised));
    --_underline-width: var(--gs-textarea-underline-width, var(--gs-border-width-strong));
    --_count-fg: var(--gs-textarea-count-fg, var(--gs-color-text-subtle));
    --_count-fg-limit: var(--gs-textarea-count-fg-limit, var(--gs-color-danger-icon));
    --_max-block-size: var(--gs-textarea-max-block-size, none);
  }
`,$u=m`
  :host {
    /* The count is secondary text: the body-sm type role (CLAUDE.md section 4). */
    --_count-font-size: var(--gs-textarea-count-font-size, var(--gs-type-body-sm-font-size));
    --_count-line-height: var(--gs-textarea-count-line-height, var(--gs-type-body-sm-line-height));
    --_count-font-weight: var(--gs-textarea-count-font-weight, var(--gs-type-body-sm-font-weight));
    --_count-letter-spacing: var(
      --gs-textarea-count-letter-spacing,
      var(--gs-type-body-sm-letter-spacing)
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

  /* One row below the field: the hint, then the count at the inline end, with or without a hint
     (decision B). Hidden while it has neither, so the base's gap isn't doubled. */
  .below {
    display: flex;
    align-items: baseline;
    gap: var(--_gap);
  }

  .below[hidden] {
    display: none;
  }

  [part='count'] {
    margin-inline-start: auto;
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
`,Jl=[Eu,et,Fi,$u];var rt=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Au=["auto","vertical","none"];function Ou(s){let e=typeof s=="string"?s.toLowerCase():"";return Au.includes(e)?e:"auto"}var Ru=Symbol("gesso.textarea.statusTick"),Lu=1e3,Iu=.1,tc={fromAttribute:s=>{let e=s===null?NaN:Number.parseInt(s,10);return Number.isFinite(e)&&e>=0?e:-1},toAttribute:s=>s>=0?String(s):null},Du={fromAttribute:s=>{let e=s===null?NaN:Number.parseInt(s,10);return Number.isFinite(e)&&e>0?e:3},toAttribute:s=>String(s)},Mu={fromAttribute:s=>{let e=s===null?NaN:Number.parseInt(s,10);return Number.isFinite(e)&&e>0?e:void 0},toAttribute:s=>s===void 0?null:String(s)},ec=["inputmode","enterkeyhint","spellcheck","autocapitalize","autocorrect"],ke=class extends Nt(L(g)){constructor(){super(...arguments),this.defaultValue="",this.valueValue="",this.dirty=!1,this.minLength=-1,this.maxLength=-1,this.rows=3,this.resizeValue="auto",this.hideCount=!1,this.variant="outlined",this.localize=new C(this),this.statusText="",this.handleInput=e=>{this.valueValue=e.target.value,this.dirty=!0,this.requestUpdate("value"),this.showCount&&this.scheduleStatus()},this.handleBlur=()=>{clearTimeout(this.statusTimer),this.statusText&&this.setStatus("")},this.handleChange=()=>{this.userValidity=!0,this.requestUpdate(),this.dispatchEvent(new Event("change",{bubbles:!0}))}}static{this.styles=Jl}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}get value(){return this.dirty?this.valueValue:this.defaultValue}set value(e){let t=this.value;this.valueValue=e==null?"":String(e),this.dirty=!0,this.requestUpdate("value",t)}get resize(){return this.resizeValue}set resize(e){let t=this.resizeValue;this.resizeValue=Ou(e),this.requestUpdate("resize",t)}get[mr](){return!1}static get observedAttributes(){return[...super.observedAttributes,...ec]}attributeChangedCallback(e,t,r){super.attributeChangedCallback(e,t,r),ec.includes(e)&&this.requestUpdate()}get textarea(){let e=this.nativeField;return e instanceof HTMLTextAreaElement?e:null}get showCount(){return this.maxLength>=0&&!this.hideCount}countText(){let e=this.value.length,t=this.maxLength,r=Math.max(0,t-e);return this.countFormatter?this.countFormatter(e,t,r):{visible:`${e} / ${t}`,described:this.localize.term("characterCount",e,t),announced:this.localize.term("charactersLeft",r)}}[E](){return this.textarea}[O](){return{keeps:()=>!0}}extraDescription(){return[[this.renderRoot.querySelector('[part="count"] [data-described]'),this.showCount]]}select(){this.textarea?.select()}setSelectionRange(e,t,r){this.textarea?.setSelectionRange(e,t,r)}setRangeText(e,t,r,i){let o=this.textarea;o&&(t===void 0||r===void 0?o.setRangeText(e):o.setRangeText(e,t,r,i),this.value=o.value)}get selectionStart(){return this.textarea?.selectionStart??null}set selectionStart(e){this.textarea&&(this.textarea.selectionStart=e??0)}get selectionEnd(){return this.textarea?.selectionEnd??null}set selectionEnd(e){this.textarea&&(this.textarea.selectionEnd=e??0)}get selectionDirection(){return this.textarea?.selectionDirection??null}set selectionDirection(e){this.textarea&&e&&(this.textarea.selectionDirection=e)}formResetCallback(){super.formResetCallback(),this.dirty=!1,this.valueValue="",this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&(this.value=e)}formValue(){let e=this.value;return{value:e,state:e}}validationTarget(){let e=this.textarea;return e?(e.value!==this.value&&(e.value=this.value),e.required=this.required,e.readOnly=this.readOnly,e.disabled=this.isDisabled,this.minLength>=0?e.minLength=this.minLength:e.removeAttribute("minlength"),this.maxLength>=0?e.maxLength=this.maxLength:e.removeAttribute("maxlength"),e):null}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.statusTimer)}setStatus(e){this.statusText="",this.requestUpdate(),e!==""&&requestAnimationFrame(()=>{this.statusText=e,this.requestUpdate()})}get nearLimit(){return this.showCount&&this.maxLength-this.value.length<=this.maxLength*Iu}updated(e){super.updated(e),this.setCustomState("at-limit",this.maxLength>=0&&this.value.length>=this.maxLength)}scheduleStatus(){clearTimeout(this.statusTimer),this.statusTimer=setTimeout(()=>{!this.matches(":focus-within")||!this.nearLimit||this.setStatus(this.countText().announced)},Lu)}[Ru](){clearTimeout(this.statusTimer),this.nearLimit&&(this.statusText=this.countText().announced,this.requestUpdate())}render(){let e=i=>this.getAttribute(i)??u,t=this.showCount,r=t?this.countText():null;return h`<div part="base">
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
          style=${Zl({"--_rows":String(this.rows),"--_max-rows-size":this.maxRows===void 0?void 0:`${this.maxRows}lh`})}
          .value=${R(this.value)}
          ?disabled=${this.isDisabled}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          minlength=${this.minLength>=0?this.minLength:u}
          maxlength=${this.maxLength>=0?this.maxLength:u}
          placeholder=${this.placeholder||u}
          autocomplete=${this.autocomplete||u}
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
      <div class="below" ?hidden=${!this.hasHint&&!t}>
        <span part="hint" ?hidden=${!this.hasHint}>
          <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
        </span>
        <span part="count" ?hidden=${!t} @pointerdown=${this.handleFieldPointerdown}>
          <span aria-hidden="true" dir=${this.countFormatter?u:"ltr"}
            >${r?.visible??""}</span
          ><span class="visually-hidden" data-described>${r?.described??""}</span>
        </span>
      </div>
      ${this.renderError()}
      <div part="status" role="status">${this.statusText}</div>
    </div>`}};rt([l({attribute:"value",converter:Ae,reflect:!0})],ke.prototype,"defaultValue",void 0);rt([l({attribute:"minlength",converter:tc,reflect:!0})],ke.prototype,"minLength",void 0);rt([l({attribute:"maxlength",converter:tc,reflect:!0})],ke.prototype,"maxLength",void 0);rt([l({converter:Du,reflect:!0,useDefault:!0})],ke.prototype,"rows",void 0);rt([l({attribute:"max-rows",converter:Mu,reflect:!0})],ke.prototype,"maxRows",void 0);rt([l({reflect:!0,useDefault:!0})],ke.prototype,"resize",null);rt([l({type:Boolean,reflect:!0,attribute:"hide-count"})],ke.prototype,"hideCount",void 0);rt([l({attribute:!1})],ke.prototype,"countFormatter",void 0);rt([l({reflect:!0,useDefault:!0,converter:S("gs-textarea",bi,"outlined")})],ke.prototype,"variant",void 0);ke=rt([f("gs-textarea")],ke);function Qr(s,e,t){let r=Number.isFinite(s)?s:0,i=Number.isFinite(e)?e:100,o=i<r?r:i,n=Number.isFinite(t)&&t>0?t:1;return{min:r,max:o,step:n}}function rc(s,e){let t=(String(e).split(".")[1]??"").length;return Number(s.toFixed(Math.min(t+2,15)))}function se(s,e){let{min:t,max:r,step:i}=e;if(!Number.isFinite(s))return un(e);let o=Math.min(Math.max(s,t),r),n=t+Math.round((o-t)/i)*i;return n>r&&(n-=i),rc(Math.max(n,t),i)}function un(s){let{min:e,max:t}=s;return se(t<e?e:e+(t-e)/2,{...s})}function Ni(s){let{min:e,max:t,step:r}=s,i=Math.max(1,Math.round((t-e)/10/r));return rc(i*r,r)}function qt(s,e){let{min:t,max:r}=e;return r>t?(s-t)/(r-t):0}var _e={fromAttribute:s=>{if(s===null||s.trim()==="")return;let e=Number(s);return Number.isFinite(e)?e:void 0},toAttribute:s=>s===void 0?null:String(s)},X=s=>({fromAttribute:e=>{let t=e===null||e.trim()===""?NaN:Number(e);return Number.isFinite(t)?t:s},toAttribute:e=>String(e)});function Ut(s,e){switch(s){case"PageUp":return e.pageStep;case"PageDown":return-e.pageStep;case"ArrowRight":case"ArrowLeft":return s==="ArrowRight"!==e.rightToLeft?e.step:-e.step;default:return null}}var sc=m`
  :host {
    display: block;
    --_gs-field-error-fg: var(--gs-slider-error-fg, var(--gs-color-danger-icon));
    --_thumb: var(--gs-slider-thumb-size, var(--gs-control-size));
    --_track: var(--gs-slider-track-size, var(--gs-space-1));
    --_fill-color: var(--gs-slider-fill, var(--gs-color-action-bg));
    --_track-color: var(--gs-slider-track-bg, var(--gs-color-surface-hover));
    --_edge: var(--gs-slider-track-border-color, var(--gs-color-border));
    --_thumb-bg: var(--gs-slider-thumb-bg, var(--gs-color-surface));
    --_thumb-edge: var(--gs-slider-thumb-border-color, var(--gs-color-action-bg));
    --_thumb-edge-width: var(--gs-slider-thumb-border-width, var(--gs-scale-border-width-2));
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
    gap: var(--gs-slider-gap, var(--gs-space-2));
  }

  [part='header'] {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: var(--gs-slider-gap, var(--gs-space-2));
  }

  [part='label'] {
    font-weight: var(--gs-font-weight-medium);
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
    color: var(--gs-slider-value-fg, var(--gs-color-text));
    font-variant-numeric: tabular-nums;
  }

  [part='track'] {
    display: flex;
    align-items: center;
    gap: var(--gs-slider-gap, var(--gs-space-2));
  }

  [part='start'],
  [part='end'] {
    display: inline-flex;
    flex: none;
    align-items: center;
    color: var(--gs-slider-hint-fg, var(--gs-color-text-subtle));
  }

  [part='hint'] {
    color: var(--gs-slider-hint-fg, var(--gs-color-text-subtle));
  }

  /* The native input, drawn by Gesso. */
  [part='input'] {
    flex: 1;
    box-sizing: border-box;
    min-inline-size: var(--gs-slider-min-inline-size, var(--gs-size-meter));
    block-size: var(--gs-slider-min-size, var(--gs-target-size-min));
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    background: none;
    border-radius: var(--gs-radius-full);
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
  }

  /* Track: an edge, the fill up to the thumb's center, then the unfilled color. */
  [part='input']::-webkit-slider-runnable-track {
    box-sizing: border-box;
    block-size: var(--_track);
    border: var(--gs-border-width) solid var(--_edge);
    border-radius: var(--gs-radius-full);
    background: linear-gradient(
      var(--_fill-direction),
      var(--_fill-color) calc(var(--_thumb) / 2 + (100% - var(--_thumb)) * var(--_fill)),
      var(--_track-color) 0
    );
  }

  [part='input']::-moz-range-track {
    box-sizing: border-box;
    block-size: var(--_track);
    border: var(--gs-border-width) solid var(--_edge);
    border-radius: var(--gs-radius-full);
    background: linear-gradient(
      var(--_fill-direction),
      var(--_fill-color) calc(var(--_thumb) / 2 + (100% - var(--_thumb)) * var(--_fill)),
      var(--_track-color) 0
    );
  }

  /* Thumb: centered on the track (WebKit places it at the track's top edge). */
  [part='input']::-webkit-slider-thumb {
    box-sizing: border-box;
    inline-size: var(--_thumb);
    block-size: var(--_thumb);
    margin-block-start: calc((var(--_track) - var(--_thumb)) / 2 - var(--gs-border-width));
    border: var(--_thumb-edge-width) solid var(--_thumb-edge);
    border-radius: var(--gs-radius-full);
    background: var(--_thumb-bg);
    -webkit-appearance: none;
    appearance: none;
  }

  [part='input']::-moz-range-thumb {
    box-sizing: border-box;
    inline-size: var(--_thumb);
    block-size: var(--_thumb);
    border: var(--_thumb-edge-width) solid var(--_thumb-edge);
    border-radius: var(--gs-radius-full);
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
    min-inline-size: var(--gs-slider-vertical-block-size, var(--gs-size-meter));
    inline-size: var(--gs-slider-vertical-block-size, var(--gs-size-meter));
    block-size: var(--gs-slider-min-size, var(--gs-target-size-min));
  }

  /* In a vertical writing mode the block axis is horizontal: the thumb's centering margin above
     still applies, and Chromium puts the track at the block start, so center it in the 24px box. */
  :host([orientation='vertical']) [part='input']::-webkit-slider-runnable-track {
    margin-block-start: calc(
      (var(--gs-slider-min-size, var(--gs-target-size-min)) - var(--_track)) / 2
    );
  }

  /* Focus: a ring around the slider (CLAUDE.md 3.5). */
  [part='input']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-slider-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-slider-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-slider-focus-ring-offset, var(--gs-focus-ring-offset));
  }

  [part='input']:focus:not(:focus-visible) {
    outline-style: none;
  }

  :host(:state(disabled)) {
    --_fill-color: var(--gs-slider-fg-disabled, var(--gs-color-disabled-fg));
    --_edge: var(--gs-slider-fg-disabled, var(--gs-color-disabled-fg));
    --_thumb-edge: var(--gs-slider-fg-disabled, var(--gs-color-disabled-fg));
  }

  :host(:state(disabled)) [part='input'] {
    cursor: default;
  }

  :host(:state(disabled)) [part='base'] {
    color: var(--gs-slider-fg-disabled, var(--gs-color-disabled-fg));
  }

  :host(:state(disabled)) [part='value'],
  :host(:state(disabled)) [part='hint'],
  :host(:state(disabled)) [part='start'],
  :host(:state(disabled)) [part='end'] {
    color: var(--gs-slider-fg-disabled, var(--gs-color-disabled-fg));
  }

  @media (forced-colors: active) {
    :host {
      --_track-color: Canvas;
      --_edge: ButtonText;
      --_fill-color: Highlight;
      --_thumb-bg: Highlight;
      --_thumb-edge: CanvasText;
      --gs-slider-focus-ring-color: Highlight;
      --gs-slider-error-fg: CanvasText;
      --gs-slider-hint-fg: CanvasText;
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
`;var st=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Ce=class extends P(L(g)){constructor(){super(...arguments),this.min=0,this.max=100,this.step=1,this.defaultValue=void 0,this.pageStep=void 0,this.orientation="horizontal",this.hideValue=!1,this.valueValue=0,this.dirty=!1,this.hasStart=!1,this.hasEnd=!1,this.handleInput=e=>{let t=e.target;this.inputSinceChange=!0,this.valueValue=Number(t.value),this.dirty=!0,this.requestUpdate("value")},this.inputSinceChange=!1,this.handleChange=()=>{this.inputSinceChange&&(this.inputSinceChange=!1,this.userValidity=!0,this.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleKeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey||this.isDisabled)return;let t=e.currentTarget,r=Ut(e.key,{step:this.bounds.step,pageStep:this.effectivePageStep,rightToLeft:this.orientation==="horizontal"&&getComputedStyle(t).direction==="rtl"});if(r===null)return;e.preventDefault();let i=se(this.value+r,this.bounds);i!==this.value&&(t.value=String(i),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})))}}static{this.styles=[he,sc]}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}get bounds(){return Qr(this.min,this.max,this.step)}get value(){let e=this.bounds;return this.dirty?se(this.valueValue,e):this.defaultValue===void 0?un(e):se(this.defaultValue,e)}set value(e){let t=this.value;this.valueValue=Number(e),this.dirty=!0,this.requestUpdate("value",t)}get effectivePageStep(){let e=this.bounds,t=this.pageStep;return t!==void 0&&t>0?t:Ni(e)}get input(){return this.renderRoot?.querySelector('[part="input"]')??null}[E](){return this.input}get currentValueText(){if(this.valueText)return this.valueText;let e=this.valueFormatter?.(this.value);return e?String(e):void 0}stepUp(e=1){this.value=this.value+e*this.bounds.step}stepDown(e=1){this.value=this.value-e*this.bounds.step}formResetCallback(){super.formResetCallback(),this.dirty=!1,this.valueValue=0,this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&e.trim()!==""&&Number.isFinite(Number(e))&&(this.value=Number(e))}formValue(){let e=String(this.value);return{value:e,state:e}}validationTarget(){let e=this.input;if(!e)return null;let{min:t,max:r,step:i}=this.bounds;return e.min=String(t),e.max=String(r),e.step=String(i),e.value=String(this.value),e.disabled=this.isDisabled,e}willUpdate(e){super.willUpdate(e);let t=r=>[...this.children].some(i=>i.getAttribute("slot")===r);this.hasStart=t("start"),this.hasEnd=t("end")}get describedControl(){return this.input}[O](){return{keeps:({event:e})=>/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key)}}render(){let{min:e,max:t,step:r}=this.bounds,i=this.value,o=this.currentValueText,n=this.orientation==="vertical",a=this.hasLabel||!!this.label,c=o??String(i);return h`<div part="base">
      <div part="header" ?hidden=${(!a||this.hideLabel)&&this.hideValue}>
        <label part="label" for="input" ?hidden=${!a}>
          <slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot>
        </label>
        <output part="value" aria-hidden="true" ?hidden=${this.hideValue}>${c}</output>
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
          step=${r}
          .value=${R(String(i))}
          ?disabled=${this.isDisabled}
          aria-valuetext=${o??u}
          aria-orientation=${n?"vertical":u}
          style=${`--_fill: ${qt(i,this.bounds)}`}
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
      ${this.renderError()}
    </div>`}};st([l({converter:X(0),reflect:!0,useDefault:!0})],Ce.prototype,"min",void 0);st([l({converter:X(100),reflect:!0,useDefault:!0})],Ce.prototype,"max",void 0);st([l({converter:X(1),reflect:!0,useDefault:!0})],Ce.prototype,"step",void 0);st([l({attribute:"value",converter:_e,reflect:!0})],Ce.prototype,"defaultValue",void 0);st([l({attribute:"page-step",converter:_e})],Ce.prototype,"pageStep",void 0);st([l({reflect:!0,useDefault:!0})],Ce.prototype,"orientation",void 0);st([l({attribute:"value-text"})],Ce.prototype,"valueText",void 0);st([l({attribute:!1})],Ce.prototype,"valueFormatter",void 0);st([l({type:Boolean,reflect:!0,attribute:"hide-value"})],Ce.prototype,"hideValue",void 0);Ce=st([f("gs-slider")],Ce);var ic=m`
  :host {
    display: block;
    --_gs-field-error-fg: var(--gs-multi-thumb-slider-error-fg, var(--gs-color-danger-icon));
    --_thumb: var(
      --gs-multi-thumb-slider-thumb-size,
      var(--gs-slider-thumb-size, var(--gs-control-size))
    );
    --_track: var(
      --gs-multi-thumb-slider-track-size,
      var(--gs-slider-track-size, var(--gs-space-1))
    );
    --_size: var(
      --gs-multi-thumb-slider-min-size,
      var(--gs-slider-min-size, var(--gs-target-size-min))
    );
    --_gap: var(--gs-multi-thumb-slider-gap, var(--gs-slider-gap, var(--gs-space-2)));
    --_fill-color: var(
      --gs-multi-thumb-slider-fill,
      var(--gs-slider-fill, var(--gs-color-action-bg))
    );
    --_track-color: var(
      --gs-multi-thumb-slider-track-bg,
      var(--gs-slider-track-bg, var(--gs-color-surface-hover))
    );
    --_edge: var(
      --gs-multi-thumb-slider-track-border-color,
      var(--gs-slider-track-border-color, var(--gs-color-border))
    );
    --_thumb-bg: var(
      --gs-multi-thumb-slider-thumb-bg,
      var(--gs-slider-thumb-bg, var(--gs-color-surface))
    );
    --_thumb-edge: var(
      --gs-multi-thumb-slider-thumb-border-color,
      var(--gs-slider-thumb-border-color, var(--gs-color-action-bg))
    );
    --_thumb-edge-width: var(
      --gs-multi-thumb-slider-thumb-border-width,
      var(--gs-slider-thumb-border-width, var(--gs-scale-border-width-2))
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
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    border: 0;
  }

  /* The legend row: the label, and the visible values at its end (as Slider's header). */
  [part='label'] {
    display: flex;
    align-items: baseline;
    font-weight: var(--gs-font-weight-medium);
    justify-content: space-between;
    gap: var(--_gap);
    box-sizing: border-box;
    inline-size: 100%;
    padding: var(--gs-space-0);
  }

  [part='value'] {
    margin-inline-start: auto;
    color: var(--gs-multi-thumb-slider-value-fg, var(--gs-slider-value-fg, var(--gs-color-text)));
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
  }

  [part='hint'],
  [part='start'],
  [part='end'] {
    color: var(
      --gs-multi-thumb-slider-hint-fg,
      var(--gs-slider-hint-fg, var(--gs-color-text-subtle))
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
      --gs-multi-thumb-slider-min-inline-size,
      var(--gs-slider-min-inline-size, var(--gs-size-meter))
    );
    block-size: var(--_size);
    touch-action: pan-y;
    cursor: pointer;
  }

  /* The drawn track: an edge, the fill between the thumbs' centers, the unfilled color. */
  [part='rail']::before {
    content: '';
    position: absolute;
    inset-inline: 0;
    inset-block-start: calc((var(--_size) - var(--_track)) / 2);
    box-sizing: border-box;
    block-size: var(--_track);
    border: var(--gs-border-width) solid var(--_edge);
    border-radius: var(--gs-radius-full);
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
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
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

  /* Thumbs take the pointer; centered on the track (WebKit places them at its top edge). */
  [part='lower']::-webkit-slider-thumb,
  [part='upper']::-webkit-slider-thumb {
    box-sizing: border-box;
    inline-size: var(--_thumb);
    block-size: var(--_thumb);
    margin-block-start: calc((var(--_track) - var(--_thumb)) / 2);
    border: var(--_thumb-edge-width) solid var(--_thumb-edge);
    border-radius: var(--gs-radius-full);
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
    border-radius: var(--gs-radius-full);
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
      --gs-multi-thumb-slider-focus-ring-width,
      var(--gs-slider-focus-ring-width, var(--gs-focus-ring-width))
    );
    --_ring-color: var(
      --gs-multi-thumb-slider-focus-ring-color,
      var(--gs-slider-focus-ring-color, var(--gs-focus-ring-color))
    );
    --_ring-offset: var(
      --gs-multi-thumb-slider-focus-ring-offset,
      var(--gs-slider-focus-ring-offset, var(--gs-focus-ring-offset))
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
      --gs-multi-thumb-slider-fg-disabled,
      var(--gs-slider-fg-disabled, var(--gs-color-disabled-fg))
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
      --gs-multi-thumb-slider-focus-ring-color: Highlight;
      --gs-multi-thumb-slider-error-fg: CanvasText;
      --gs-multi-thumb-slider-hint-fg: CanvasText;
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
`;var Q=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},F=class extends P(L(g)){constructor(){super(...arguments),this.min=0,this.max=100,this.step=1,this.defaultLowerValue=void 0,this.defaultUpperValue=void 0,this.pageStep=void 0,this.minGap=0,this.localize=new C(this),this.hideValue=!1,this.hideLabel=!1,this.lowerRaw=void 0,this.upperRaw=void 0,this.hasStart=!1,this.hasEnd=!1,this.handleInput=e=>{let t=e.target;this.inputSinceChange.add(t);let r=Number(t.value);t.getAttribute("part")==="lower"?this.lowerValue=r:this.upperValue=r},this.inputSinceChange=new WeakSet,this.handleChange=e=>{let t=e.target;this.inputSinceChange.has(t)&&(this.inputSinceChange.delete(t),this.userValidity=!0,this.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleKeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey||this.isDisabled)return;let t=e.currentTarget,r=Ut(e.key,{step:this.bounds.step,pageStep:this.effectivePageStep,rightToLeft:getComputedStyle(t).direction==="rtl"});r!==null&&(e.preventDefault(),this.moveThumb(t,Number(t.value)+r)&&t.dispatchEvent(new Event("change",{bubbles:!0})))},this.drag=null,this.handlePointerDown=e=>{if(this.isDisabled||e.button!==0||!e.isPrimary)return;let t=e.target.localName==="input",r=this.overBothThumbs(e.clientX);if(t&&!r)return;e.preventDefault(),e.currentTarget.setPointerCapture(e.pointerId);let o=this.valueAt(e.clientX);if(r){this.drag={pointerId:e.pointerId,thumb:null,startValue:o,changed:!1},(t?e.target:this.thumbInput("upper"))?.focus({preventScroll:!0});return}let[n,a]=this.pair,c=Math.abs(o-n),d=Math.abs(o-a),p=c<d?"lower":d<c?"upper":o<n?"lower":"upper",b=this.thumbInput(p);b&&(b.focus({preventScroll:!0}),this.drag={pointerId:e.pointerId,thumb:p,startValue:o,changed:this.moveThumb(b,o)})},this.handlePointerMove=e=>{let t=this.drag;if(!t||e.pointerId!==t.pointerId)return;let r=this.valueAt(e.clientX);if(t.thumb===null){if(r===t.startValue)return;t.thumb=r<t.startValue?"lower":"upper",this.thumbInput(t.thumb)?.focus({preventScroll:!0})}let i=this.thumbInput(t.thumb);i&&this.moveThumb(i,r)&&(t.changed=!0)},this.handlePointerUp=e=>{let t=this.drag;!t||e.pointerId!==t.pointerId||(this.drag=null,t.changed&&t.thumb&&this.thumbInput(t.thumb)?.dispatchEvent(new Event("change",{bubbles:!0})))}}static{this.styles=[he,ic]}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}get bounds(){return Qr(this.min,this.max,this.step)}get effectiveGap(){let{min:e,max:t,step:r}=this.bounds,i=Number.isFinite(this.minGap)?Math.max(0,this.minGap):0,o=se(t,this.bounds);return Math.min(Math.ceil(i/r-1e-9)*r,o-e)}get pair(){let e=this.bounds,t=se(e.max,e),r=se(this.lowerRaw??this.defaultLowerValue??e.min,e),i=se(this.upperRaw??this.defaultUpperValue??t,e);i<r&&([r,i]=[i,r]);let o=this.effectiveGap;return i-r<o&&(i=Math.min(r+o,t),r=Math.max(i-o,e.min)),[r,i]}get lowerValue(){return this.pair[0]}set lowerValue(e){let[t,r]=this.pair,i=this.bounds,o=r-this.effectiveGap;this.lowerRaw=Math.min(se(Number(e),i),o),this.upperRaw=r,this.requestUpdate("lowerValue",t)}get upperValue(){return this.pair[1]}set upperValue(e){let[t,r]=this.pair,i=this.bounds,o=t+this.effectiveGap;this.upperRaw=Math.max(se(Number(e),i),o),this.lowerRaw=t,this.requestUpdate("upperValue",r)}setValues(e,t){let[r,i]=this.pair;this.lowerRaw=Number(e),this.upperRaw=Number(t),this.requestUpdate("lowerValue",r),this.requestUpdate("upperValue",i)}get effectivePageStep(){let e=this.pageStep;return e!==void 0&&e>0?e:Ni(this.bounds)}stepUp(e,t=1){let{step:r}=this.bounds;e==="lower"?this.lowerValue=this.lowerValue+t*r:this.upperValue=this.upperValue+t*r}stepDown(e,t=1){this.stepUp(e,-t)}formResetCallback(){super.formResetCallback(),this.lowerRaw=void 0,this.upperRaw=void 0,this.requestUpdate()}formStateRestoreCallback(e){if(typeof e!="string")return;let[t,r]=e.split(",").map(Number);Number.isFinite(t)&&Number.isFinite(r)&&this.setValues(t,r)}formValue(){let[e,t]=this.pair,r=new FormData,i=this.lowerName||this.name,o=this.upperName||this.name;return i&&r.append(i,String(e)),o&&r.append(o,String(t)),{value:r,state:`${e},${t}`}}thumbInput(e){return this.renderRoot?.querySelector(`[part="${e}"]`)??null}[E](){let e=this.thumbInput("lower"),t=this.thumbInput("upper");return e&&t?[e,t]:null}valueTextFor(e){let t=e==="lower"?this.lowerValue:this.upperValue,r=this.valueFormatter?.(t,e);return r?String(r):void 0}validationTarget(){let e=this.thumbInput("lower");if(!e)return null;let[t,r]=this.pair,{min:i,step:o}=this.bounds;return e.min=String(i),e.max=String(r-this.effectiveGap),e.step=String(o),e.value=String(t),e.disabled=this.isDisabled,e}willUpdate(e){super.willUpdate(e);let t=r=>[...this.children].some(i=>i.getAttribute("slot")===r);this.hasStart=t("start"),this.hasEnd=t("end")}get describedControls(){return[this.thumbInput("lower"),this.thumbInput("upper")].filter(e=>e!==null)}get rail(){return this.renderRoot?.querySelector('[part="rail"]')??null}moveThumb(e,t){let r=e.value;return e.value=String(t),e.value===r?!1:(e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),!0)}railGeometry(){let e=this.rail,t=this.renderRoot?.querySelector(".thumb-size");if(!e||!t)return null;let r=e.getBoundingClientRect(),i=t.getBoundingClientRect().width,o=getComputedStyle(e).direction==="rtl";return{start:o?r.right:r.left,travel:r.width-i,thumb:i,rtl:o}}valueAt(e){let t=this.railGeometry(),{min:r,max:i}=this.bounds;if(!t||t.travel<=0)return r;let o=t.rtl?t.start-e:e-t.start,n=Math.min(Math.max((o-t.thumb/2)/t.travel,0),1);return r+n*(i-r)}overBothThumbs(e){let t=this.railGeometry();if(!t)return!1;let[r,i]=this.pair,o=t.rtl?t.start-e:e-t.start,n=a=>t.thumb/2+t.travel*qt(a,this.bounds);return Math.abs(o-n(r))<=t.thumb/2&&Math.abs(o-n(i))<=t.thumb/2}render(){let e=this.bounds,{min:t,max:r,step:i}=e,[o,n]=this.pair,a=this.effectiveGap,c=this.valueTextFor("lower"),d=this.valueTextFor("upper"),p=`${c??o} \u2013 ${d??n}`,b=this.label!==void 0&&this.label!=="",v=(y,x,z,_,$)=>h`<input
        part=${y}
        type="range"
        min=${z}
        max=${_}
        step=${i}
        .value=${R(String(x))}
        ?disabled=${this.isDisabled}
        aria-labelledby=${`legend ${y}-word`}
        aria-valuetext=${$??u}
        @input=${this.handleInput}
        @change=${this.handleChange}
        @keydown=${this.handleKeydown}
      />`;return h`<fieldset
      part="base"
      ?disabled=${this.isDisabled}
      style=${[`--_lo: ${qt(o,e)}`,`--_hi: ${qt(n,e)}`,`--_lo-max: ${qt(n-a,e)}`,`--_up-min: ${qt(o+a,e)}`].join("; ")}
    >
      <legend part="label" id="legend" ?hidden=${!b&&!this.hasLabel&&this.hideValue}>
        <span class="label-text ${this.hideLabel?"visually-hidden":""}"
          ><slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot></span
        >
        <output part="value" aria-hidden="true" ?hidden=${this.hideValue}>${p}</output>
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
          ${v("lower",o,t,n-a,c)}
          ${v("upper",n,o+a,r,d)}
        </div>
        <span part="end" ?hidden=${!this.hasEnd}>
          <slot name="end" @slotchange=${this.handleSlotChange}></slot>
        </span>
      </div>
      <div part="hint" ?hidden=${!this.hasHint}>
        <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
      </div>
      ${this.renderError()}
    </fieldset>`}};Q([l({converter:X(0),reflect:!0,useDefault:!0})],F.prototype,"min",void 0);Q([l({converter:X(100),reflect:!0,useDefault:!0})],F.prototype,"max",void 0);Q([l({converter:X(1),reflect:!0,useDefault:!0})],F.prototype,"step",void 0);Q([l({attribute:"lower-value",converter:_e,reflect:!0})],F.prototype,"defaultLowerValue",void 0);Q([l({attribute:"upper-value",converter:_e,reflect:!0})],F.prototype,"defaultUpperValue",void 0);Q([l({attribute:"page-step",converter:_e})],F.prototype,"pageStep",void 0);Q([l({attribute:"min-gap",converter:X(0),reflect:!0,useDefault:!0})],F.prototype,"minGap",void 0);Q([l({attribute:"lower-label"})],F.prototype,"lowerLabel",void 0);Q([l({attribute:"upper-label"})],F.prototype,"upperLabel",void 0);Q([l({attribute:!1})],F.prototype,"valueFormatter",void 0);Q([l({type:Boolean,reflect:!0,attribute:"hide-value"})],F.prototype,"hideValue",void 0);Q([l()],F.prototype,"label",void 0);Q([l({type:Boolean,reflect:!0,attribute:"hide-label"})],F.prototype,"hideLabel",void 0);Q([l({attribute:"lower-name"})],F.prototype,"lowerName",void 0);Q([l({attribute:"upper-name"})],F.prototype,"upperName",void 0);F=Q([f("gs-multi-thumb-slider")],F);var Pu=m`
  :host {
    --_gap: var(--gs-spinbutton-gap, var(--gs-input-gap, var(--gs-space-2)));
    --_fg: var(--gs-spinbutton-fg, var(--gs-input-fg, var(--gs-color-text)));
    --_bg: var(--gs-spinbutton-bg, var(--gs-input-bg, var(--gs-color-surface)));
    --_bg-readonly: var(
      --gs-spinbutton-bg-readonly,
      var(--gs-input-bg-readonly, var(--gs-color-surface-raised))
    );
    --_bg-disabled: var(
      --gs-spinbutton-bg-disabled,
      var(--gs-input-bg-disabled, var(--gs-color-disabled-bg))
    );
    --_fg-disabled: var(
      --gs-spinbutton-fg-disabled,
      var(--gs-input-fg-disabled, var(--gs-color-disabled-fg))
    );
    --_placeholder-fg: var(
      --gs-spinbutton-placeholder-fg,
      var(--gs-input-placeholder-fg, var(--gs-color-text-subtle))
    );
    --_hint-fg: var(--gs-spinbutton-hint-fg, var(--gs-input-hint-fg, var(--gs-color-text-subtle)));
    --_error-fg: var(
      --gs-spinbutton-error-fg,
      var(--gs-input-error-fg, var(--gs-color-danger-icon))
    );
    --_border-width: var(
      --gs-spinbutton-border-width,
      var(--gs-input-border-width, var(--gs-border-width))
    );
    --_border-color: var(
      --gs-spinbutton-border-color,
      var(--gs-input-border-color, var(--gs-color-border))
    );
    --_border-color-hover: var(
      --gs-spinbutton-border-color-hover,
      var(--gs-input-border-color-hover, var(--gs-color-action-bg))
    );
    --_border-color-invalid: var(
      --gs-spinbutton-border-color-invalid,
      var(--gs-input-border-color-invalid, var(--gs-color-danger-border))
    );
    --_radius: var(--gs-spinbutton-radius, var(--gs-input-radius, var(--gs-radius-control)));
    /* The buttons inside the field (clear, show password, step) are 6px buttons until a theme
       sets the field's own radius; then they follow it. */
    --_button-radius: var(--gs-spinbutton-radius, var(--gs-input-radius, var(--gs-radius-button)));
    --_padding-inline: var(
      --gs-spinbutton-padding-inline,
      var(--gs-input-padding-inline, var(--gs-space-3))
    );
    --_padding-block: var(
      --gs-spinbutton-padding-block,
      var(--gs-input-padding-block, var(--gs-space-1))
    );
    --_min-size: var(--gs-spinbutton-min-size, var(--gs-input-min-size, var(--gs-target-size-min)));
    --_control-min-size: var(
      --gs-spinbutton-min-size,
      var(--gs-input-min-size, var(--gs-size-control-min))
    );
    --_font-size: var(--gs-spinbutton-font-size, var(--gs-input-font-size, var(--gs-font-size-md)));
    --_icon-size: var(--gs-spinbutton-icon-size, var(--gs-input-icon-size, var(--gs-control-size)));
    --_button-bg-hover: var(
      --gs-spinbutton-button-bg-hover,
      var(--gs-input-button-bg-hover, var(--gs-color-surface-hover))
    );
    --_ring-color: var(
      --gs-spinbutton-focus-ring-color,
      var(--gs-input-focus-ring-color, var(--gs-focus-ring-color))
    );
    --_ring-width: var(
      --gs-spinbutton-focus-ring-width,
      var(--gs-input-focus-ring-width, var(--gs-focus-ring-width))
    );
    --_ring-offset: var(
      --gs-spinbutton-focus-ring-offset,
      var(--gs-input-focus-ring-offset, var(--gs-focus-ring-offset))
    );
    --_button-fg: var(--gs-spinbutton-button-fg, var(--gs-input-fg, var(--gs-color-text)));
  }
`,Fu=m`
  /* The engines' own spin arrows are hidden: Gesso draws named buttons (decision E). */
  [part='input']::-webkit-inner-spin-button,
  [part='input']::-webkit-outer-spin-button {
    appearance: none;
    margin: var(--gs-space-0);
  }

  [part='input'] {
    -moz-appearance: textfield;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  /* The field keeps a number's width (a few digits and both buttons), never wider than its
     container; the label and hint above and below it keep the full width. */
  [part='field'] {
    inline-size: var(--gs-spinbutton-inline-size, var(--gs-size-spinbutton));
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
    margin-inline-start: calc(-1 * var(--gs-space-1));
  }

  [part='start'] {
    order: -1;
  }

  [part='increment-button'] {
    margin-inline-end: calc(-1 * var(--gs-space-1));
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
`,oc=[Pu,et,Fu];var it=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},nc=["inputmode","enterkeyhint"],Nu=w`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3.5 8h9"/></svg>`,qu=w`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M3.5 8h9M8 3.5v9"/></svg>`,Uu={fromAttribute:s=>_e.fromAttribute(s)??null,toAttribute:s=>s===null?null:String(s)},Bu={fromAttribute:s=>{if(s!==null&&s.trim().toLowerCase()==="any")return"any";let e=_e.fromAttribute(s);return e!==void 0&&e>0?e:1},toAttribute:s=>String(s)};function pn(s){return s===null||!Number.isFinite(s)?"":String(s)}var ze=class extends Nt(L(g)){constructor(){super(...arguments),this.defaultValueValue=void 0,this.min=void 0,this.max=void 0,this.step=1,this.pageStep=void 0,this.localize=new C(this),this.noButtons=!1,this.text=void 0,this.handleInput=e=>{let t=e.target;this.text=t.value,this.inputSinceChange=!0,this.requestUpdate("value")},this.inputSinceChange=!1,this.handleChange=()=>{this.userValidity=!0,this.requestUpdate(),this.inputSinceChange&&(this.inputSinceChange=!1,this.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleKeydown=e=>{if(this.handleFieldEnter(e)||e.altKey||e.ctrlKey||e.metaKey||this.isDisabled||this.readOnly)return;let t;switch(e.key){case"Home":if(this.min===void 0||e.shiftKey)return;t=this.clampToLimits(this.min);break;case"End":if(this.max===void 0||e.shiftKey)return;t=this.clampToLimits(this.max);break;case"PageUp":t=this.stepped(this.effectivePageStep);break;case"PageDown":t=this.stepped(-this.effectivePageStep);break;default:return}e.preventDefault(),this.commit(t)},this.handleWheel=e=>{let t=e.currentTarget;t.readOnly||this.shadowRoot?.activeElement!==t||(t.readOnly=!0,setTimeout(()=>{t.readOnly=this.readOnly}))},this.handleButtonPointerdown=e=>{e.button!==0||e.pointerType!=="mouse"||this.isDisabled||(e.preventDefault(),this.input?.focus({preventScroll:!0}))}}static{this.styles=oc}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}get defaultValue(){return this.defaultValueValue??null}set defaultValue(e){let t=this.defaultValueValue;this.defaultValueValue=e==null?null:Number(e),this.requestUpdate("defaultValue",t)}get value(){if(this.text===void 0)return this.defaultValue;let e=this.text.trim()===""?NaN:Number(this.text);return Number.isFinite(e)?e:null}set value(e){let t=this.value;this.text=pn(e===null?null:Number(e)),this.requestUpdate("value",t),this.syncFormState()}get effectivePageStep(){if(this.pageStep!==void 0&&this.pageStep>0)return this.pageStep;let e=this.step==="any"?1:this.step;return this.min!==void 0&&this.max!==void 0&&this.max>this.min?Math.max(1,Math.round((this.max-this.min)/10/e))*e:10*e}static get observedAttributes(){return[...super.observedAttributes,...nc]}attributeChangedCallback(e,t,r){super.attributeChangedCallback(e,t,r),nc.includes(e)&&this.requestUpdate()}get input(){return this.fieldInput}[E](){return this.input}get valueText(){let e=this.value;if(e===null)return;let t=this.valueFormatter?.(e);return t?String(t):void 0}get fieldText(){return this.text??this.defaultText}get defaultText(){let e=this.getAttribute("value");return e!==null&&e.trim()!==""&&Number(e)===this.defaultValue?e.trim():pn(this.defaultValue)}atLimit(e){let t=this.value;return t===null?!1:e>0?this.max!==void 0&&t>=this.max:this.min!==void 0&&t<=this.min}get keyboard(){let e=this.getAttribute("inputmode");if(e!==null)return e;let t=r=>r==="any"||typeof r=="number"&&!Number.isInteger(r);return t(this.step)||t(this.min)?"decimal":"numeric"}formResetCallback(){super.formResetCallback(),this.text=void 0,this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&(this.text=e,this.requestUpdate())}formValue(){let e=this.fieldText;return{value:e,state:e}}validationTarget(){let e=this.input;if(!e)return null;let t=(r,i)=>{i===void 0?e.removeAttribute(r):e.setAttribute(r,String(i))};return t("min",this.min),t("max",this.max),t("step",this.step),!e.validity.badInput&&e.value!==this.fieldText&&(e.value=this.fieldText),e.required=this.required,e.readOnly=this.readOnly,e.disabled=this.isDisabled,e}get stepSize(){return this.step==="any"?1:this.step}tidy(e){let t=i=>(String(i??"").split(".")[1]??"").length,r=Math.max(t(this.stepSize),t(this.min));return Number(e.toFixed(Math.min(r+2,15)))}clampToLimits(e){let t=this.step==="any"?0:this.stepSize,r=this.min??0,i=e;if(this.min!==void 0&&i<this.min&&(i=this.min),this.max!==void 0){let o=t>0?r+Math.floor(this.tidy((this.max-r)/t))*t:this.max;i>o&&(i=o)}return this.tidy(i)}stepped(e){let t=this.step==="any"?0:this.stepSize,r=this.min??0,i=(this.value??0)+e;return t>0&&(i=r+Math.round(this.tidy((i-r)/t))*t),this.clampToLimits(i)}select(){this.input?.select()}stepUp(e=1){this.value=this.stepped(e*this.stepSize)}stepDown(e=1){this.value=this.stepped(-e*this.stepSize)}commit(e){let t=this.input;if(!t)return!1;let r=pn(e);return t.value===r&&!t.validity.badInput?!1:(t.value=r,t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})),!0)}press(e){this.isDisabled||this.readOnly||this.atLimit(e)||this.commit(this.stepped(e*this.stepSize))&&this.shadowRoot?.activeElement!==this.input&&this.announce()}announce(){let e=this.renderRoot.querySelector(".status");if(!e)return;let t=this.value,r=t===null?"":this.valueText??String(t);e.textContent="",requestAnimationFrame(()=>{e.textContent=r})}[O](){return{keeps:({step:e})=>e===0}}render(){let e=this.isDisabled,t=o=>this.readOnly||this.atLimit(o),r=o=>this.getAttribute(o)??u,i=o=>{let n=o>0;return h`<button
        part=${n?"increment-button":"decrement-button"}
        class="field-button"
        type="button"
        tabindex="-1"
        aria-label=${n?this.incrementLabel??this.localize.term("increase"):this.decrementLabel??this.localize.term("decrease")}
        aria-controls="input"
        aria-disabled=${t(o)?"true":"false"}
        ?disabled=${e}
        ?hidden=${this.noButtons}
        @pointerdown=${this.handleButtonPointerdown}
        @click=${()=>this.press(o)}
      >
        ${n?qu:Nu}
      </button>`};return h`<div part="base">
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
          min=${this.min??u}
          max=${this.max??u}
          step=${String(this.step)}
          .value=${R(this.fieldText)}
          ?disabled=${e}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          placeholder=${this.placeholder||u}
          autocomplete=${this.autocomplete||u}
          aria-valuetext=${this.valueText??u}
          inputmode=${this.keyboard}
          enterkeyhint=${r("enterkeyhint")}
          @input=${this.handleInput}
          @change=${this.handleChange}
          @keydown=${this.handleKeydown}
          @wheel=${this.handleWheel}
        />
        <span part="end" ?hidden=${!this.hasEnd}>
          <slot name="end" @slotchange=${this.handleSlotChange}></slot>
        </span>
        ${i(-1)} ${i(1)}
      </div>
      <div part="hint" ?hidden=${!this.hasHint}>
        <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
      </div>
      ${this.renderError()}
      <span class="status" role="status"></span>
    </div>`}};it([l({attribute:"value",converter:Uu,reflect:!0})],ze.prototype,"defaultValue",null);it([l({converter:_e,reflect:!0})],ze.prototype,"min",void 0);it([l({converter:_e,reflect:!0})],ze.prototype,"max",void 0);it([l({converter:Bu,reflect:!0,useDefault:!0})],ze.prototype,"step",void 0);it([l({attribute:"page-step",converter:_e})],ze.prototype,"pageStep",void 0);it([l({attribute:!1})],ze.prototype,"valueFormatter",void 0);it([l({attribute:"increment-label"})],ze.prototype,"incrementLabel",void 0);it([l({attribute:"decrement-label"})],ze.prototype,"decrementLabel",void 0);it([l({type:Boolean,reflect:!0,attribute:"no-buttons"})],ze.prototype,"noButtons",void 0);ze=it([f("gs-spinbutton")],ze);var ac=m`
  :host {
    display: block;
    block-size: 100%;
    --_size: var(--gs-window-splitter-size, var(--gs-target-size-min));
    --_line-width: var(--gs-window-splitter-line-width, var(--gs-border-width));
    --_line: var(--gs-window-splitter-line-color, var(--gs-color-border));
    --_line-active: var(--gs-window-splitter-line-color-hover, var(--gs-color-action-bg));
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

  /* The visible line, centered across the hit area. */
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
    outline-width: var(--gs-window-splitter-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-window-splitter-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: calc(
      -1 * var(--gs-window-splitter-focus-ring-width, var(--gs-focus-ring-width))
    );
  }

  /* A pane that scrolls with nothing focusable inside takes focus so it can be scrolled. */
  [part='primary']:focus-visible,
  [part='secondary']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-window-splitter-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-window-splitter-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: calc(
      -1 * var(--gs-window-splitter-focus-ring-width, var(--gs-focus-ring-width))
    );
  }

  [part='splitter']:focus:not(:focus-visible) {
    outline-style: none;
  }

  :host([disabled]) [part='handle'] {
    border-color: var(--gs-window-splitter-fg-disabled, var(--gs-color-disabled-fg));
  }

  @media (forced-colors: active) {
    :host {
      --_line: CanvasText;
      --_line-active: Highlight;
      --gs-window-splitter-focus-ring-color: Highlight;
      --gs-window-splitter-fg-disabled: GrayText;
    }

    [part='handle'] {
      forced-color-adjust: none;
    }

    [part='splitter'] {
      box-shadow: none;
    }
  }
`;var lc='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable]:not([contenteditable="false"]), summary, iframe';function Vu(s){return s.matches(lc)||s.shadowRoot?.delegatesFocus||s.querySelector(lc)?!0:[...s.querySelectorAll("*")].some(e=>e.shadowRoot?.delegatesFocus===!0)}function ju(s){return s.scrollHeight>s.clientHeight+1||s.scrollWidth>s.clientWidth+1}function Bt(s,e){let t=ju(s)&&!s.hidden&&!e.some(Vu);return t?s.tabIndex=0:s.removeAttribute("tabindex"),t}var Se=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},gn,Z=class extends g{constructor(){super(...arguments),this.defaultValue=50,this.min=0,this.max=100,this.step=5,this.orientation="vertical",this.primaryPosition="start",this.collapsed=!1,this.fixed=!1,this.disabled=!1,this.valueRaw=void 0,this.focusLeavingPane=!1,this.handleSlotChange=()=>{this.requestUpdate(),this.observePanes()},this.resizeObserver=typeof ResizeObserver>"u"?null:new ResizeObserver(()=>this.syncPaneFocus()),this.handleKeydown=e=>{if(this.disabled||e.altKey||e.ctrlKey||e.metaKey)return;if(e.key==="Enter"){e.preventDefault(),this.userSet({collapsed:!this.collapsed});return}if(this.fixed)return;let t=this.orientation!=="horizontal",r=t?"ArrowLeft":"ArrowUp",i=t?"ArrowRight":"ArrowDown",{min:o,max:n}=this.bounds,a;if(e.key===r||e.key===i){let c=e.key===i===this.primaryBeforeSplitter;if(this.collapsed){if(!c)return;a=Math.max(o,this.step)}else a=this.value+(c?this.step:-this.step)}else if(e.key==="Home")a=o;else if(e.key==="End")a=n;else return;e.preventDefault(),this.userSet({value:a})},this.drag=null,this.handlePointerDown=e=>{if(this.disabled||e.button!==0||!e.isPrimary)return;let t=e.currentTarget;e.preventDefault(),t.focus({preventScroll:!0});try{t.setPointerCapture(e.pointerId)}catch{}this.drag={pointerId:e.pointerId,x:e.clientX,y:e.clientY,moved:!1}},this.handlePointerMove=e=>{let t=this.drag;if(!(!t||e.pointerId!==t.pointerId)){if(!t.moved){if(Math.hypot(e.clientX-t.x,e.clientY-t.y)<gn.dragThreshold||this.fixed)return;t.moved=!0,this.renderRoot.querySelector('[part="base"]')?.setAttribute("data-dragging","")}this.userSet({value:this.valueAt(e.clientX,e.clientY)})}},this.handlePointerUp=e=>{let t=this.drag;!t||e.pointerId!==t.pointerId||(this.drag=null,this.renderRoot.querySelector('[part="base"]')?.removeAttribute("data-dragging"),!t.moved&&e.type==="pointerup"&&this.userSet({collapsed:!this.collapsed}))}}static{gn=this}static{this.styles=ac}get bounds(){return Qr(this.min,this.max,.01)}get value(){return this.collapsed?0:se(this.valueRaw??this.defaultValue,this.bounds)}set value(e){let t=this.value;this.valueRaw=Number(e),this.requestUpdate("value",t)}collapse(){this.collapsed=!0}expand(){this.collapsed=!1}toggle(e){this.collapsed=e??!this.collapsed}get valueText(){let e=this.valueFormatter?.(this.value,this.collapsed);return e?String(e):void 0}get splitter(){return this.renderRoot?.querySelector('[part="splitter"]')??null}get primaryPane(){return[...this.children].find(e=>e.getAttribute("slot")==="primary")??null}get labelElement(){return this.labelledby?this.getRootNode().getElementById?.(this.labelledby)??null:null}willUpdate(e){if(super.willUpdate(e),e.has("collapsed")&&this.collapsed){let t=this.renderRoot?.querySelector('[part="primary"]'),r=document.activeElement;for(;r?.shadowRoot?.activeElement;)r=r.shadowRoot.activeElement;let i=r!==null&&(this.primaryPane?.contains(r)===!0||t?.contains(r)===!0);this.focusLeavingPane=i}}updated(e){super.updated(e);let t=this.splitter;if(!t)return;(e.has("collapsed")||e.has("value"))&&this.syncPaneFocus(),this.focusLeavingPane&&(this.focusLeavingPane=!1,t.focus());let r=this.primaryPane,i=t.ariaControlsElements??[];(i.length!==(r?1:0)||i[0]!==r)&&(t.ariaControlsElements=r?[r]:null);let o=this.labelElement,n=t.ariaLabelledByElements??[];(n.length!==(o?1:0)||n[0]!==o)&&(t.ariaLabelledByElements=o?[o]:null)}observePanes(){let e=this.resizeObserver;if(e){e.disconnect();for(let t of["primary","secondary"]){let r=this.renderRoot?.querySelector(`[part="${t}"]`);if(!r)continue;e.observe(r);let i=r.querySelector("slot");for(let o of i?.assignedElements({flatten:!0})??[])e.observe(o)}this.syncPaneFocus()}}syncPaneFocus(){for(let e of["primary","secondary"]){let t=this.renderRoot?.querySelector(`[part="${e}"]`);if(!t)continue;let r=t.querySelector("slot");Bt(t,r?.assignedElements({flatten:!0})??[])}}connectedCallback(){super.connectedCallback(),this.hasUpdated&&this.observePanes()}disconnectedCallback(){super.disconnectedCallback(),this.resizeObserver?.disconnect()}firstUpdated(){this.observePanes()}emitResize(){this.dispatchEvent(new CustomEvent("gs-resize",{detail:{value:this.value,collapsed:this.collapsed},bubbles:!0,composed:!0}))}userSet(e){let t=`${this.value}|${this.collapsed}`;e.value!==void 0&&(this.valueRaw=se(e.value,this.bounds),this.collapsed=!1),e.collapsed!==void 0&&(this.collapsed=e.collapsed),`${this.value}|${this.collapsed}`!==t&&(this.requestUpdate(),this.emitResize())}get primaryBeforeSplitter(){let e=this.primaryPosition!=="end";if(this.orientation==="horizontal")return e;let t=getComputedStyle(this).direction==="rtl";return e!==t}static{this.dragThreshold=3}valueAt(e,t){let r=this.renderRoot.querySelector('[part="base"]'),i=this.splitter,o=r.getBoundingClientRect(),n=this.orientation!=="horizontal",a=n?o.width:o.height,c=n?i.offsetWidth:i.offsetHeight,d=a-c;if(d<=0)return this.value;let p=this.primaryBeforeSplitter;return((n?p?e-o.left:o.right-e:p?t-o.top:o.bottom-t)-c/2)/d*100}render(){let e=this.value,t=this.valueText,r=!!(this.labelledby&&this.labelElement),i=h`<div part="primary" ?hidden=${this.collapsed} ?inert=${this.collapsed}>
      <slot name="primary" @slotchange=${this.handleSlotChange}></slot>
    </div>`,o=h`<div part="secondary">
      <slot name="secondary"></slot>
    </div>`,n=h`<div
      part="splitter"
      role="separator"
      tabindex=${this.disabled?u:"0"}
      aria-orientation=${this.orientation==="horizontal"?"horizontal":"vertical"}
      aria-valuenow=${String(e)}
      aria-valuemin="0"
      aria-valuemax=${String(this.bounds.max)}
      aria-valuetext=${t??u}
      aria-label=${!r&&this.label?this.label:u}
      aria-disabled=${this.disabled?"true":u}
      @keydown=${this.handleKeydown}
      @pointerdown=${this.handlePointerDown}
      @pointermove=${this.handlePointerMove}
      @pointerup=${this.handlePointerUp}
      @pointercancel=${this.handlePointerUp}
    >
      <span part="handle" aria-hidden="true"></span>
    </div>`,a=this.primaryPosition!=="end";return h`<div part="base" style=${`--_value: ${e}`}>
      ${a?i:o} ${n} ${a?o:i}
    </div>`}};Se([l({attribute:"value",converter:X(50),reflect:!0,useDefault:!0})],Z.prototype,"defaultValue",void 0);Se([l({converter:X(0),reflect:!0,useDefault:!0})],Z.prototype,"min",void 0);Se([l({converter:X(100),reflect:!0,useDefault:!0})],Z.prototype,"max",void 0);Se([l({converter:X(5),reflect:!0,useDefault:!0})],Z.prototype,"step",void 0);Se([l({reflect:!0,useDefault:!0})],Z.prototype,"orientation",void 0);Se([l({attribute:"primary-position",reflect:!0,useDefault:!0})],Z.prototype,"primaryPosition",void 0);Se([l({type:Boolean,reflect:!0})],Z.prototype,"collapsed",void 0);Se([l({type:Boolean,reflect:!0})],Z.prototype,"fixed",void 0);Se([l()],Z.prototype,"label",void 0);Se([l()],Z.prototype,"labelledby",void 0);Se([l({attribute:!1})],Z.prototype,"valueFormatter",void 0);Se([l({type:Boolean,reflect:!0})],Z.prototype,"disabled",void 0);Z=gn=Se([f("gs-window-splitter")],Z);var cc=m`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: flex;
    flex-direction: column;
    gap: var(--gs-feed-gap, var(--gs-space-4));
  }
`;var vr=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},fn;function Gu(s){s.role="feed"}var Hu={fromAttribute:s=>{if(s===null||s.trim()==="")return;let e=Number(s);return Number.isFinite(e)?e:void 0},toAttribute:s=>s===void 0?null:String(s)},Ku='input, textarea, select, [contenteditable]:not([contenteditable="false"])';function hc(s){return!(s instanceof HTMLElement)||s.closest("[inert]")||s.hidden||"disabled"in s&&s.disabled===!0||typeof s.checkVisibility=="function"&&!s.checkVisibility()?!1:s.shadowRoot?.delegatesFocus?[...s.shadowRoot.querySelectorAll("*")].some(e=>e instanceof HTMLElement&&e.tabIndex>=0&&hc(e)):s.tabIndex>=0}function Wu(s,e){let r=[...(s.ownerDocument.body??s.ownerDocument.documentElement).querySelectorAll("*")].filter(n=>!s.contains(n)&&n!==s),i=n=>!!(s.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_FOLLOWING);return(e==="after"?r.filter(i):r.filter(n=>!i(n)).reverse()).find(hc)??null}var dc={nonCard:!1},ot=class extends g{static{fn=this}static{this.styles=cc}constructor(){super(),this.internals=this.attachInternals(),this.total=void 0,this.complete=!1,this.busy=!1,this.loadThreshold=2,this.managed=new Set,this.childObserver=new MutationObserver(e=>{this.recoverFocus(e),this.requestUpdate()}),this.focusedArticle=null,this.focusedIndex=-1,this.userScrolled=!1,this.handleScroll=()=>{this.userScrolled||(this.userScrolled=!0,this.observeEnd(this.articles))},this.loadedAtLastLoad=-1,this.endObserver=typeof IntersectionObserver=="function"?new IntersectionObserver(e=>{this.userScrolled&&e.some(t=>t.isIntersecting)&&this.maybeLoad()}):null,this.handleKeydown=e=>{if(e.defaultPrevented||e.altKey||e.metaKey)return;let t=e.composedPath(),r=this.articleIndexOf(t[0]??null);if(r<0)return;let i=this.articles;if((e.key==="PageDown"||e.key==="PageUp")&&!e.ctrlKey&&!e.shiftKey){let o=t[0];if(o instanceof Element&&o.matches(Ku))return;let n=i[r+(e.key==="PageDown"?1:-1)];if(!n){e.key==="PageDown"&&this.maybeLoad();return}e.preventDefault(),n.focus();return}if((e.key==="End"||e.key==="Home")&&e.ctrlKey&&!e.shiftKey){let o=Wu(this,e.key==="End"?"after":"before");if(!o)return;e.preventDefault(),o.focus()}},this.handleFocusin=e=>{let t=this.articleIndexOf(e.composedPath()[0]??null);t<0||(this.focusedArticle=this.articles[t],this.focusedIndex=t,t>=this.articles.length-Math.max(1,this.loadThreshold)&&this.maybeLoad())},Gu(this.internals)}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.childObserver.observe(this,{childList:!0}),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("focusin",this.handleFocusin);for(let e of["scroll","wheel","touchmove"])window.addEventListener(e,this.handleScroll,{capture:!0,passive:!0});this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.childObserver.disconnect(),this.endObserver?.disconnect(),this.removeEventListener("keydown",this.handleKeydown),this.removeEventListener("focusin",this.handleFocusin);for(let e of["scroll","wheel","touchmove"])window.removeEventListener(e,this.handleScroll,{capture:!0})}get setSize(){return this.total!==void 0&&this.total>=0?this.total:this.complete?this.articles.length:-1}updated(e){super.updated(e),this.syncName(),this.internals.ariaBusy=String(this.busy),this.syncArticles()}syncName(){let e=this.getRootNode(),t=this.labelledby?e.getElementById?.(this.labelledby):null;this.internals.ariaLabelledByElements=t?[t]:null,this.internals.ariaLabel=t?null:this.label??null}syncArticles(){let e=this.articles,t=this.setSize;e.forEach((r,i)=>r[zi]({posinset:i+1,setsize:t}));for(let r of this.managed)!e.includes(r)&&!(r.parentElement instanceof fn)&&r[zi](null);this.managed=new Set(e),this.observeEnd(e),!dc.nonCard&&[...this.children].some(r=>!(r instanceof mt))&&(dc.nonCard=!0,console.warn("gs-feed: a feed holds only <gs-card> articles. Other children are not numbered or reachable with Page Down; put the content in a card, and the feed title before the feed (labelledby).",this))}get articles(){return[...this.children].filter(e=>e instanceof mt)}async updateArticles(e){this.busy=!0;try{await e()}finally{this.busy=!1}}articleIndexOf(e){let t=this.articles;return e instanceof Node?t.findIndex(r=>r===e||r.contains(e)):-1}maybeLoad(){let e=this.articles.length;this.busy||this.complete||e===this.loadedAtLastLoad||(this.loadedAtLastLoad=e,this.dispatchEvent(new CustomEvent("gs-load",{detail:{loaded:e},bubbles:!0,composed:!0})))}observeEnd(e){let t=this.endObserver;if(t&&(t.disconnect(),!this.complete))for(let r of e.slice(-Math.max(1,this.loadThreshold)))t.observe(r)}recoverFocus(e){let t=this.focusedArticle;if(!t||this.contains(t)||!e.some(a=>[...a.removedNodes].includes(t)))return;this.focusedArticle=null;let i=document.activeElement;if(i&&i!==document.body&&i!==document.documentElement)return;let o=this.articles;o[Math.min(this.focusedIndex,o.length-1)]?.focus()}render(){return h`<div part="base"><slot></slot></div>`}};vr([l()],ot.prototype,"label",void 0);vr([l()],ot.prototype,"labelledby",void 0);vr([l({converter:Hu})],ot.prototype,"total",void 0);vr([l({type:Boolean,reflect:!0})],ot.prototype,"complete",void 0);vr([l({type:Boolean,reflect:!0})],ot.prototype,"busy",void 0);vr([l({type:Number,attribute:"load-threshold"})],ot.prototype,"loadThreshold",void 0);ot=fn=vr([f("gs-feed")],ot);var uc=m`
  :host {
    --_line: var(--gs-comparison-divider-width, var(--gs-border-width));
    --_line-color: var(--gs-comparison-divider-color, var(--gs-color-surface));
    --_edge: var(--gs-comparison-divider-edge-color, var(--gs-color-text));
    --_handle: var(--gs-comparison-handle-size, var(--gs-target-size-min));
    --_handle-bg: var(--gs-comparison-handle-bg, var(--gs-color-surface));
    --_handle-fg: var(--gs-comparison-handle-fg, var(--gs-color-text));
    --_label-bg: var(--gs-comparison-label-bg, var(--gs-color-surface-inverse));
    --_label-fg: var(--gs-comparison-label-fg, var(--gs-color-text-inverse));
    --_ring-color: var(--gs-comparison-focus-ring-color, var(--gs-focus-ring-color));
    --_ring-width: var(--gs-comparison-focus-ring-width, var(--gs-focus-ring-width));
    --_ring-offset: var(--gs-comparison-focus-ring-offset, var(--gs-focus-ring-offset));
    --_ring-inner: var(--gs-comparison-focus-ring-inner-color, var(--gs-color-surface));
    --_motion: var(--gs-comparison-motion-duration, var(--gs-motion-duration-short));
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
    border-radius: var(--gs-comparison-radius, var(--gs-radius-none));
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
    inset-block-start: var(--gs-comparison-label-inset, var(--gs-space-2));
    padding-block: var(--gs-comparison-label-padding, var(--gs-space-1));
    padding-inline: var(--gs-comparison-label-padding, var(--gs-space-2));
    border-radius: var(--gs-comparison-label-radius, var(--gs-radius-sm));
    background: var(--_label-bg);
    color: var(--_label-fg);
    font-size: var(--gs-comparison-label-font-size, var(--gs-type-label-sm-font-size));
    line-height: var(--gs-comparison-label-line-height, var(--gs-type-label-sm-line-height));
    font-weight: var(--gs-comparison-label-font-weight, var(--gs-type-label-sm-font-weight));
    letter-spacing: var(
      --gs-comparison-label-letter-spacing,
      var(--gs-type-label-sm-letter-spacing)
    );
    pointer-events: none;
    transition: opacity var(--_motion);
  }

  [part='before-label'][hidden],
  [part='after-label'][hidden] {
    display: none;
  }

  [part='before-label'] {
    inset-inline-start: var(--gs-comparison-label-inset, var(--gs-space-2));
  }

  [part='after-label'] {
    inset-inline-end: var(--gs-comparison-label-inset, var(--gs-space-2));
  }

  :host([orientation='vertical']) [part='after-label'] {
    inset-block: auto var(--gs-comparison-label-inset, var(--gs-space-2));
    inset-inline: var(--gs-comparison-label-inset, var(--gs-space-2)) auto;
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

  /* The divider: a line with a contrasting edge each side, the handle centered on it. */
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
    margin-inline-start: calc(var(--_line) / -2 - var(--gs-border-width));
    border-inline: var(--gs-border-width) solid var(--_edge);
    background: var(--_line-color);
    pointer-events: none;
  }

  :host([orientation='vertical']) [part='divider'] {
    inset-block: var(--_position) auto;
    inset-inline: 0;
    inline-size: auto;
    block-size: var(--_line);
    margin-inline-start: 0;
    margin-block-start: calc(var(--_line) / -2 - var(--gs-border-width));
    border-inline: 0;
    border-block: var(--gs-border-width) solid var(--_edge);
  }

  [part='handle'] {
    display: flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    inline-size: var(--_handle);
    block-size: var(--_handle);
    border: var(--gs-border-width) solid var(--_handle-fg);
    border-radius: var(--gs-radius-full);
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
      border: var(--gs-border-width) solid CanvasText;
    }

    [part='handle'],
    [part='input']:focus-visible + [part='divider'] [part='handle'] {
      box-shadow: none;
    }

    [part='input'] {
      forced-color-adjust: none;
    }
  }
`;var yr=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},pc=["horizontal","vertical"],Yu={fromAttribute:s=>s==="vertical"?"vertical":"horizontal",toAttribute:s=>s};function bn(s){let e=Number(s);return Number.isFinite(e)?Math.min(100,Math.max(0,Math.round(e))):50}var Xu=w`<svg viewBox="0 0 24 24" width="1em" height="1em" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" focusable="false"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" /></svg>`,nt=class extends g{constructor(){super(...arguments),this.position=50,this.orientation="horizontal",this.localize=new C(this),this.handleInput=e=>{let t=e.target;this.inputSinceChange=!0,this.position=bn(Number(t.value))},this.inputSinceChange=!1,this.handleChange=()=>{this.inputSinceChange&&(this.inputSinceChange=!1,this.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleKeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey)return;let t=e.currentTarget,r=this.orientation==="vertical",i;if(r&&(e.key==="ArrowUp"||e.key==="ArrowDown")?i=e.key==="ArrowDown"?1:-1:i=Ut(e.key,{step:1,pageStep:10,rightToLeft:!r&&getComputedStyle(t).direction==="rtl"}),i===null)return;e.preventDefault();let o=bn(this.position+i);o!==this.position&&(t.value=String(o),t.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),t.dispatchEvent(new Event("change",{bubbles:!0})))},this.handleSlotChange=()=>{this.requestUpdate()}}static{this.styles=uc}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}get input(){return this.renderRoot?.querySelector('[part="input"]')??null}[E](){return this.input}get beforeCaption(){return this.beforeSlotText||this.beforeLabel||this.localize.term("comparisonBefore")}get afterCaption(){return this.afterSlotText||this.afterLabel||this.localize.term("comparisonAfter")}get currentValueText(){let e=this.position,t=this.valueFormatter?.(e);return t?String(t):this.localize.term("comparisonValue",e,100-e,this.beforeCaption,this.afterCaption)}willUpdate(e){super.willUpdate(e);let t=bn(this.position);t!==this.position&&(this.position=t);let r=i=>{let o=[...this.children].filter(n=>n.getAttribute("slot")===i);if(o.length)return o.map(n=>n.textContent??"").join(" ").replace(/\s+/g," ").trim()};this.beforeSlotText=r("before-label"),this.afterSlotText=r("after-label")}render(){let e=this.position,t=this.orientation==="vertical",r=this.beforeSlotText!==void 0||!!this.beforeLabel,i=this.afterSlotText!==void 0||!!this.afterLabel;return h`<div part="base" style=${`--_position: ${e}%`}>
      <span part="before-label" ?hidden=${!r} ?data-faded=${e<10}>
        <slot name="before-label" @slotchange=${this.handleSlotChange}
          >${this.beforeLabel??""}</slot
        >
      </span>
      <div part="before"><slot name="before"></slot></div>
      <span part="after-label" ?hidden=${!i} ?data-faded=${e>90}>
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
        .value=${R(String(e))}
        aria-label=${this.label||this.localize.term("comparisonDivider")}
        aria-valuetext=${this.currentValueText}
        aria-orientation=${t?"vertical":u}
        @input=${this.handleInput}
        @change=${this.handleChange}
        @keydown=${this.handleKeydown}
      />
      <div part="divider" aria-hidden="true">
        <div part="handle"><slot name="handle">${Xu}</slot></div>
      </div>
    </div>`}};yr([l({converter:X(50),reflect:!0,useDefault:!0})],nt.prototype,"position",void 0);yr([l({converter:Yu,reflect:!0,useDefault:!0})],nt.prototype,"orientation",void 0);yr([l({attribute:"before-label"})],nt.prototype,"beforeLabel",void 0);yr([l({attribute:"after-label"})],nt.prototype,"afterLabel",void 0);yr([l()],nt.prototype,"label",void 0);yr([l({attribute:!1})],nt.prototype,"valueFormatter",void 0);nt=yr([f("gs-comparison")],nt);var Zr=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},mn="gs-internal-radio-change";function Qu(s){s.parentElement?.dispatchEvent(new Event(mn))}var Ke=class extends Be{constructor(){super(...arguments),this.value="",this.checked=!1,this.disabled=!1}createRenderRoot(){return this}updated(){Qu(this)}};Zr([l({reflect:!0,useDefault:!0})],Ke.prototype,"value",void 0);Zr([l({type:Boolean,reflect:!0})],Ke.prototype,"checked",void 0);Zr([l({type:Boolean,reflect:!0})],Ke.prototype,"disabled",void 0);Zr([l()],Ke.prototype,"label",void 0);Zr([l()],Ke.prototype,"hint",void 0);Ke=Zr([f("gs-radio")],Ke);var gc=m`
  :host {
    display: block;
    --_size: var(--gs-radio-group-control-size, var(--gs-checkbox-size, var(--gs-size-check)));
    --_dot: var(--gs-radio-group-indicator-size, calc(var(--_size) / 2));
    --_border-width: var(
      --gs-radio-group-border-width,
      var(--gs-checkbox-border-width, var(--gs-border-width))
    );
    --_border: var(
      --gs-radio-group-border-color,
      var(--gs-checkbox-border-color, var(--gs-color-border))
    );
    --_border-hover: var(
      --gs-radio-group-border-color-hover,
      var(--gs-checkbox-border-color-hover, var(--gs-color-action-bg))
    );
    --_bg: var(--gs-radio-group-bg, var(--gs-checkbox-bg, var(--gs-color-surface)));
    --_bg-checked: var(
      --gs-radio-group-bg-checked,
      var(--gs-checkbox-bg-checked, var(--gs-color-action-bg))
    );
    --_bg-checked-hover: var(
      --gs-radio-group-bg-checked-hover,
      var(--gs-checkbox-bg-checked-hover, var(--gs-color-action-bg-hover))
    );
    --_indicator: var(
      --gs-radio-group-indicator-color,
      var(--gs-checkbox-indicator-color, var(--gs-color-action-fg))
    );
    --_fg: var(--gs-radio-group-fg, var(--gs-checkbox-fg, var(--gs-color-text)));
    --_bg-readonly: var(
      --gs-radio-group-bg-readonly,
      var(--gs-checkbox-bg-readonly, var(--gs-color-surface-raised))
    );
    --_bg-checked-readonly: var(
      --gs-radio-group-bg-checked-readonly,
      var(--gs-checkbox-bg-checked-readonly, var(--gs-color-text-subtle))
    );
    --_indicator-readonly: var(
      --gs-radio-group-indicator-color,
      var(--gs-checkbox-indicator-color, var(--gs-color-surface))
    );
    --_border-disabled: var(
      --gs-radio-group-border-color-disabled,
      var(--gs-checkbox-border-color-disabled, var(--gs-color-disabled-fg))
    );
    --_bg-disabled: var(
      --gs-radio-group-bg-disabled,
      var(--gs-checkbox-bg-disabled, var(--gs-color-disabled-bg))
    );
    --_fg-disabled: var(
      --gs-radio-group-fg-disabled,
      var(--gs-checkbox-fg-disabled, var(--gs-color-disabled-fg))
    );
    --_gap: var(--gs-radio-group-gap, var(--gs-checkbox-gap, var(--gs-space-2)));
    --_row-gap: var(--gs-radio-group-row-gap, var(--gs-space-2));
    --_min-size: var(
      --gs-radio-group-min-size,
      var(--gs-checkbox-min-size, var(--gs-target-size-min))
    );
    --_hint-fg: var(--gs-radio-group-hint-fg, var(--gs-color-text-subtle));
    --_error-fg: var(--gs-radio-group-error-fg, var(--gs-color-danger-icon));
    --_ring-color: var(
      --gs-radio-group-focus-ring-color,
      var(--gs-checkbox-focus-ring-color, var(--gs-focus-ring-color))
    );
    --_ring-width: var(
      --gs-radio-group-focus-ring-width,
      var(--gs-checkbox-focus-ring-width, var(--gs-focus-ring-width))
    );
    --_ring-offset: var(
      --gs-radio-group-focus-ring-offset,
      var(--gs-checkbox-focus-ring-offset, var(--gs-focus-ring-offset))
    );
    --_seg-bg: var(--gs-radio-group-segment-bg, var(--gs-color-surface));
    --_seg-fg: var(--gs-radio-group-segment-fg, var(--gs-color-text));
    --_seg-bg-hover: var(--gs-radio-group-segment-bg-hover, var(--gs-color-surface-raised));
    --_seg-radius: var(--gs-radio-group-segment-radius, var(--gs-radius-button));
    --_seg-padding-inline: var(--gs-radio-group-segment-padding-inline, var(--gs-space-4));
    --_halo: var(--gs-color-surface);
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
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    border: 0;
    color: var(--_fg);
  }

  [part='label'] {
    padding: var(--gs-space-0);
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
    border-radius: var(--gs-radius-box);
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
    margin: var(--gs-space-0);
    border-width: var(--_border-width);
    border-style: solid;
    border-color: var(--_border);
    border-radius: var(--gs-radius-full);
    background-color: var(--_bg);
    cursor: inherit;
    transition-property: background-color, border-color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  /* The dot, over the circle; clicks pass through it to the input. */
  [part='indicator'] {
    display: none;
    inline-size: var(--_dot);
    block-size: var(--_dot);
    border-radius: var(--gs-radius-full);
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
    :host(:not([readonly])) [part='radio']:hover [part='control']:not(:disabled) {
      border-color: var(--_border-hover);
    }

    :host(:not([readonly])) [part='radio']:hover [part='control']:checked:not(:disabled) {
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

  /*
   * Read-only (field-parity.spec.md, decisions G and I; visual spec, open item 1): raised
   * circles, and a neutral fill with a surface dot on the checked one. No hover change. A
   * disabled radio, or a disabled group, keeps the disabled look.
   */
  :host([readonly]) [part='radio'] {
    cursor: default;
  }

  :host([readonly]) [part='control']:not(:disabled) {
    background-color: var(--_bg-readonly);
  }

  :host([readonly]) [part='control']:checked:not(:disabled) {
    border-color: var(--_bg-checked-readonly);
    background-color: var(--_bg-checked-readonly);
  }

  :host([readonly]) [part='control']:checked:not(:disabled) + [part='indicator'] {
    background-color: var(--_indicator-readonly);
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

  /* ---- Segmented (amendment V1) ---- */

  :host([variant='segmented']) [part='radios'] {
    flex-wrap: nowrap;
    align-items: stretch;
    gap: var(--gs-space-0);
  }

  /* A column (vertical) is as wide as its widest segment; a stacked row fills the width. */
  :host([variant='segmented']:not([orientation='horizontal'])) [part='radios'] {
    align-self: start;
  }

  :host([variant='segmented'][orientation='horizontal']:state(stacked)) [part='radios'] {
    flex-direction: column;
  }

  :host([variant='segmented']) [part='radio'] {
    position: relative;
    grid-template-columns: auto;
    grid-template-areas:
      'label'
      'hint';
    align-content: center;
    justify-items: start;
    column-gap: var(--gs-space-0);
    min-block-size: var(--gs-size-control-min);
    padding-block: var(--gs-space-2);
    padding-inline: var(--_seg-padding-inline);
    border-width: var(--_border-width);
    border-style: solid;
    border-color: var(--_border);
    border-radius: var(--gs-radius-none);
    background-color: var(--_seg-bg);
    color: var(--_seg-fg);
    line-height: var(--gs-type-label-md-line-height);
    text-align: start;
    transition-property: background-color, border-color, color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  /* The joined row: segments as wide as their content, labels centered on one line. */
  :host([variant='segmented'][orientation='horizontal']:not(:state(stacked))) [part='radio'] {
    flex: none;
    justify-items: center;
    text-align: center;
    white-space: nowrap;
  }

  /* Neighbors share one edge. */
  :host([variant='segmented'][orientation='horizontal']:not(:state(stacked)))
    [part='radio']
    + [part='radio'] {
    margin-inline-start: calc(-1 * var(--_border-width));
  }

  :host([variant='segmented']:not([orientation='horizontal'])) [part='radio'] + [part='radio'],
  :host([variant='segmented'][orientation='horizontal']:state(stacked))
    [part='radio']
    + [part='radio'] {
    margin-block-start: calc(-1 * var(--_border-width));
  }

  /* Outer corners: the row's inline ends, the column's block ends. */
  :host([variant='segmented'][orientation='horizontal']:not(:state(stacked)))
    [part='radio']:first-child {
    border-start-start-radius: var(--_seg-radius);
    border-end-start-radius: var(--_seg-radius);
  }

  :host([variant='segmented'][orientation='horizontal']:not(:state(stacked)))
    [part='radio']:last-child {
    border-start-end-radius: var(--_seg-radius);
    border-end-end-radius: var(--_seg-radius);
  }

  :host([variant='segmented']:not([orientation='horizontal'])) [part='radio']:first-child,
  :host([variant='segmented'][orientation='horizontal']:state(stacked)) [part='radio']:first-child {
    border-start-start-radius: var(--_seg-radius);
    border-start-end-radius: var(--_seg-radius);
  }

  :host([variant='segmented']:not([orientation='horizontal'])) [part='radio']:last-child,
  :host([variant='segmented'][orientation='horizontal']:state(stacked)) [part='radio']:last-child {
    border-end-start-radius: var(--_seg-radius);
    border-end-end-radius: var(--_seg-radius);
  }

  /* The native radio covers its segment, transparent: the focus and touch target. No dot. */
  :host([variant='segmented']) [part='control'] {
    position: absolute;
    inset: 0;
    grid-area: auto;
    /* A form control keeps its own size when absolutely positioned: stretch it explicitly. */
    inline-size: 100%;
    block-size: 100%;
    border: 0;
    opacity: 0;
  }

  :host([variant='segmented']) [part='control'] + [part='indicator'] {
    display: none;
  }

  :host([variant='segmented']) [part='radio-hint'] {
    color: inherit;
  }

  :host([variant='segmented'])
    [part='radio']:not(:has([part='control']:checked))
    [part='radio-hint'] {
    color: var(--_hint-fg);
  }

  /* Checked: the checked fill and edge, the indicator color for the text (V4); above its neighbors. */
  :host([variant='segmented']) [part='radio']:has([part='control']:checked) {
    z-index: 1;
    border-color: var(--_bg-checked);
    background-color: var(--_bg-checked);
    color: var(--_indicator);
  }

  @media (hover: hover) {
    :host([variant='segmented']:not([readonly]))
      [part='radio']:hover:has([part='control']:not(:disabled)) {
      background-color: var(--_seg-bg-hover);
    }

    :host([variant='segmented']:not([readonly]))
      [part='radio']:hover:has([part='control']:checked:not(:disabled)) {
      border-color: var(--_bg-checked-hover);
      background-color: var(--_bg-checked-hover);
    }
  }

  /* Focus: the ring outside, its offset filled by a surface halo, above every neighbor (V3). */
  :host([variant='segmented']) [part='radio']:has([part='control']:focus-visible) {
    z-index: 2;
    box-shadow: 0 0 0 var(--_ring-offset) var(--_halo);
  }

  :host([variant='segmented'][readonly]) [part='radio']:has([part='control']:not(:disabled)) {
    background-color: var(--_bg-readonly);
  }

  :host([variant='segmented'][readonly])
    [part='radio']:has([part='control']:checked:not(:disabled)) {
    border-color: var(--_bg-checked-readonly);
    background-color: var(--_bg-checked-readonly);
    color: var(--_indicator-readonly);
  }

  /* Disabled, after the checked and read-only rules so it wins. */
  :host([variant='segmented']) [part='radio']:has([part='control']:disabled) {
    border-color: var(--_border-disabled);
    background-color: var(--_bg-disabled);
    color: var(--_fg-disabled);
  }

  :host([variant='segmented']) [part='radio']:has([part='control']:disabled) [part='radio-hint'] {
    color: inherit;
  }

  /* A disabled checked segment keeps its state visible: the disabled colors swapped. */
  :host([variant='segmented']) [part='radio']:has([part='control']:checked:disabled) {
    border-color: var(--_fg-disabled);
    background-color: var(--_fg-disabled);
    color: var(--_bg-disabled);
  }

  [part='error'] {
    display: flex;
    align-items: start;
    gap: var(--gs-space-1);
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
      --_bg-readonly: Canvas;
      --_bg-checked-readonly: Canvas;
      --_indicator-readonly: CanvasText;
      --_ring-color: Highlight;
    }

    /* The checked rule paints the edge with the checked fill; keep the edge. */
    [part='control']:checked:not(:disabled),
    :host([readonly]) [part='control']:checked:not(:disabled) {
      border-color: var(--_border);
    }

    [part='indicator'] {
      forced-color-adjust: none;
    }

    /*
     * Segmented (V11): the segment opts out, so every color it draws is a system color here. The
     * checked segment is Highlight; a disabled checked one GrayText with a Canvas label; no halo.
     */
    :host([variant='segmented']) {
      --_seg-bg: Canvas;
      --_seg-fg: CanvasText;
      --_seg-bg-hover: Canvas;
      --_bg-readonly: Canvas;
      --_bg-checked: Highlight;
      --_bg-checked-hover: Highlight;
      --_bg-checked-readonly: Highlight;
      --_indicator: HighlightText;
      --_indicator-readonly: HighlightText;
      --_bg-disabled: Canvas;
    }

    :host([variant='segmented']) [part='radio'] {
      forced-color-adjust: none;
    }

    :host([variant='segmented']) [part='radio']:has([part='control']:focus-visible) {
      box-shadow: none;
    }
  }
`;var Rs=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};var vn=["default","segmented"];function Zu(s){return[...s.childNodes].some(e=>e.nodeType===Node.ELEMENT_NODE||e.nodeType===Node.TEXT_NODE&&(e.textContent??"").trim()!=="")}function Ju(s){s.dispatchEvent(new Event("change",{bubbles:!0}))}var Vt=class extends de(P(L(g))){constructor(){super(...arguments),this.required=!1,this.orientation="vertical",this.variant="default",this.liveValue=void 0,this.radioList=[],this.observer=new MutationObserver(()=>this.requestUpdate()),this.layoutObserver=null,this.measureFrame=0,this.focusedIndex=-1,this.handleHostClick=e=>{e.composedPath()[0]!==this||this.isDisabled||this.focus()},this.handleKeydown=e=>{let t=e.key.startsWith("Arrow");if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing){this.readOnly&&t&&e.preventDefault();return}let r=e.target;if(this.toolbarOrientation){this.handleToolbarKeydown(e,r);return}if(e.key==="Enter"){if(e.repeat)return;Pt(e,()=>{let d=this.form;d&&Ft(d)});return}let i=getComputedStyle(r).direction==="rtl",n={ArrowDown:1,ArrowUp:-1,ArrowRight:i?-1:1,ArrowLeft:i?1:-1}[e.key];if(!n)return;e.preventDefault();let a=this.inputs,c=a.indexOf(r);for(let d=1;d<a.length;d++){let p=a[(c+n*d+a.length*d)%a.length];if(!p.disabled){p.focus(),this.readOnly||p.click();return}}},this.cancelReadOnlyClick=e=>{if(!this.readOnly||this.isDisabled)return;let t=e.composedPath()[0];t instanceof HTMLInputElement&&this.inputs.includes(t)&&e.preventDefault()},this.toolbarOrientation=void 0,this.toolbarStop=!0,this.handleRadioChange=()=>{this.requestUpdate()},this.handleInput=e=>{let t=this.inputs.indexOf(e.target),r=this.radioList[t];r&&(this.liveValue=r.value,this.userValidity=!0,this.requestUpdate())},this.handleChange=e=>{e.stopPropagation(),Ju(this)}}static{this.styles=gc}static{this.shadowRootOptions={...g.shadowRootOptions,slotAssignment:"manual"}}get radios(){return[...this.children].filter(e=>e instanceof Ke)}get checkedRadio(){let e=this.radios;if(this.liveValue!==void 0)return e.find(t=>t.value===this.liveValue)??null;for(let t=e.length-1;t>=0;t--)if(e[t].checked)return e[t];return null}get value(){return this.checkedRadio?.value??""}set value(e){let t=this.value;this.liveValue=String(e??""),this.requestUpdate("value",t)}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.addEventListener(mn,this.handleRadioChange),this.addEventListener("click",this.handleHostClick),this.addEventListener("click",this.cancelReadOnlyClick,{capture:!0}),this.observer.observe(this,{subtree:!0,childList:!0,characterData:!0}),this.hasUpdated&&this.observeLayout()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),this.layoutObserver?.disconnect(),cancelAnimationFrame(this.measureFrame),this.measureFrame=0}observeLayout(){this.layoutObserver?.disconnect();let e=this.renderRoot?.querySelector('[part="radios"]');if(this.variant!=="segmented"||this.orientation!=="horizontal"||!e){cancelAnimationFrame(this.measureFrame),this.measureFrame=0,this.setCustomState("stacked",!1);return}this.layoutObserver??=new ResizeObserver(()=>this.scheduleMeasure()),this.layoutObserver.observe(e);for(let t of e.querySelectorAll('[part="radio"]'))this.layoutObserver.observe(t)}scheduleMeasure(){this.measureFrame||!this.isConnected||(this.measureFrame=requestAnimationFrame(()=>{this.measureFrame=0,this.measureRow()}))}measureRow(){let e=this.renderRoot?.querySelector('[part="radios"]');if(!e||this.variant!=="segmented"||this.orientation!=="horizontal")return;this.setCustomState("stacked",!1);let t=e.getBoundingClientRect(),i=[...e.querySelectorAll('[part="radio"]')].map(o=>o.getBoundingClientRect()).every(o=>o.left>=t.left-.5&&o.right<=t.right+.5);this.setCustomState("stacked",!i)}focus(e){this.focusTarget()?.focus(e)}blur(){let e=this.shadowRoot?.activeElement;e instanceof HTMLElement&&e.blur()}focusTarget(){let e=this.inputs;return e.find(r=>r.checked&&!r.disabled)??e.find(r=>!r.disabled)??null}formResetCallback(){this.liveValue=void 0,this.userValidity=!1,this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&(this.value=e)}formValue(){let e=this.checkedRadio;return e?{value:e.value,state:e.value}:{value:null}}get inputs(){return[...this.renderRoot?.querySelectorAll('[part="control"]')??[]]}validationTarget(){let e=this.inputs,t=this.checkedRadio,r=this.radios;return e.length===0||e.length!==r.length?null:(e.forEach((i,o)=>{i.required=this.required,i.disabled=this.isDisabled||r[o].disabled,i.checked=r[o]===t}),e.find(i=>!i.disabled)??e[0])}willUpdate(e){super.willUpdate(e);let t=this.shadowRoot?.activeElement;this.focusedIndex=t instanceof HTMLInputElement?this.inputs.indexOf(t):-1,this.radioList=this.radios}updated(e){super.updated(e),this.assignSlots(),this.toolbarStop||this.syncToolbarStop(),this.keepFocus(),this.observeLayout()}get describedControl(){return this.renderRoot?.querySelector('[part="base"]')??null}applyInvalid(e,t){super.applyInvalid(e,t);for(let r of this.inputs)r.setAttribute("aria-invalid",String(t))}[E](){return this.describedControl}assignSlots(){let e=this.renderRoot,t=i=>e.querySelector(`slot[name="${i}"]`),r=[...this.children];t("label")?.assign(...r.filter(i=>i.getAttribute("slot")==="label")),t("hint")?.assign(...r.filter(i=>i.getAttribute("slot")==="hint")),this.radioList.forEach((i,o)=>{let n=t(`radio-${o}`);n&&(Zu(i)?n.assign(i):n.assign())})}keepFocus(){let e=this.focusedIndex;if(this.focusedIndex=-1,e<0||this.shadowRoot?.activeElement)return;let t=this.inputs;if(e<t.length)return;let r=t[t.length-1];r&&!r.disabled&&r.focus()}[O](e){return this.toolbarOrientation=e.orientation,{stops:()=>this.inputs,keeps:()=>!1,setStop:t=>{this.toolbarStop=t,this.syncToolbarStop()},leave:()=>{this.toolbarOrientation=void 0,this.toolbarStop=!0,this.syncToolbarStop()}}}syncToolbarStop(){for(let e of this.inputs)this.toolbarStop?e.removeAttribute("tabindex"):e.getAttribute("tabindex")!=="-1"&&e.setAttribute("tabindex","-1")}handleToolbarKeydown(e,t){let r=this.toolbarOrientation==="horizontal";if(e.key==="Enter"){if(e.repeat)return;e.preventDefault(),t.checked||t.click();return}if((r?["ArrowLeft","ArrowRight"]:["ArrowUp","ArrowDown"]).includes(e.key)){e.preventDefault();return}let o=getComputedStyle(t).direction==="rtl",a=(r?{ArrowDown:1,ArrowUp:-1}:{ArrowRight:o?-1:1,ArrowLeft:o?1:-1})[e.key];if(!a)return;e.preventDefault();let c=this.inputs,d=c.indexOf(t);for(let p=1;p<c.length;p++){let b=c[(d+a*p+c.length*p)%c.length];if(!b.disabled){b.focus();return}}}render(){let e=this.checkedRadio,t=this.isDisabled;return h`<fieldset
      part="base"
      role="radiogroup"
      aria-required=${this.required?"true":u}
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
        ${this.radioList.map((r,i)=>h`<label part="radio">
              <input
                part="control"
                type="radio"
                name="radio"
                .value=${r.value}
                .checked=${R(r===e)}
                ?disabled=${t||r.disabled}
                ?required=${this.required}
                aria-labelledby=${`radio-label-${i}`}
                aria-describedby=${r.hint?`radio-hint-${i}`:u}
                @input=${this.handleInput}
                @change=${this.handleChange}
                @keydown=${this.handleKeydown}
              /><span part="indicator" aria-hidden="true"></span>
              <span part="radio-label" id=${`radio-label-${i}`}
                ><slot name=${`radio-${i}`}>${r.label??""}</slot></span
              >
              ${r.hint?h`<span part="radio-hint" id=${`radio-hint-${i}`}>${r.hint}</span>`:u}
            </label>`)}
      </div>
      <div part="error" id="error" hidden>
        <span part="error-icon" aria-hidden="true">${lr}</span><span data-text></span>
      </div>
    </fieldset>`}};Rs([l({type:Boolean,reflect:!0})],Vt.prototype,"required",void 0);Rs([l({reflect:!0,useDefault:!0})],Vt.prototype,"orientation",void 0);Rs([l({reflect:!0,useDefault:!0,converter:S("gs-radio-group",vn,"default")})],Vt.prototype,"variant",void 0);Rs([l()],Vt.prototype,"label",void 0);Vt=Rs([f("gs-radio-group")],Vt);var H=s=>s??u;var qi=["check","close","plus","minus","chevron-up","chevron-down","chevron-start","chevron-end","arrow-up","arrow-down","arrow-start","arrow-end","sort","info","success","warning","danger","copy","download","upload","external","new-tab","eye","eye-off","person","more","grip","play","pause","eyedropper"],bc=new Set(["chevron-start","chevron-end","arrow-start","arrow-end","external","new-tab"]);function yn(s){return qi.includes(s)}var fc=w`<path d="M1.5 8C3.3 4.7 5.6 3 8 3s4.7 1.7 6.5 5c-1.8 3.3-4.1 5-6.5 5S3.3 11.3 1.5 8z" /><circle cx="8" cy="8" r="2" />`,ep={check:w`<path d="M3.5 8.5l3 3 6-7" />`,close:w`<path d="M4.5 4.5l7 7M11.5 4.5l-7 7" />`,plus:w`<path d="M3.5 8h9M8 3.5v9" />`,minus:w`<path d="M3.5 8h9" />`,"chevron-up":w`<path d="M4 10l4-4 4 4" />`,"chevron-down":w`<path d="M4 6l4 4 4-4" />`,"chevron-start":w`<path d="M10 4L6 8l4 4" />`,"chevron-end":w`<path d="M6 4l4 4-4 4" />`,"arrow-up":w`<path d="M8 13V3" /><path d="M4 7l4-4 4 4" />`,"arrow-down":w`<path d="M8 3v10" /><path d="M4 9l4 4 4-4" />`,"arrow-start":w`<path d="M13 8H3" /><path d="M7 4L3 8l4 4" />`,"arrow-end":w`<path d="M3 8h10" /><path d="M9 4l4 4-4 4" />`,sort:w`<path d="M5 6l3-3 3 3" /><path d="M5 10l3 3 3-3" />`,info:w`<circle cx="8" cy="8" r="6.25" /><path d="M8 7.25v4" /><circle cx="8" cy="4.75" r="0.75" fill="currentColor" stroke="none" />`,success:w`<circle cx="8" cy="8" r="6.25" /><path d="M5.25 8.25l1.75 1.75 3.75-4" />`,warning:w`<path d="M8 2.25l6.25 11H1.75z" /><path d="M8 6.5v3" /><circle cx="8" cy="11.5" r="0.75" fill="currentColor" stroke="none" />`,danger:w`<path d="M5.5 1.75h5l3.75 3.75v5l-3.75 3.75h-5L1.75 10.5v-5z" /><path d="M6 6l4 4M10 6l-4 4" />`,copy:w`<rect x="5.5" y="5.5" width="8" height="8" rx="1.5" /><path d="M10.5 3.5V3a.5.5 0 0 0-.5-.5H3a.5.5 0 0 0-.5.5v7a.5.5 0 0 0 .5.5h.5" />`,download:w`<path d="M8 2.5v8" /><path d="M4.5 7L8 10.5 11.5 7" /><path d="M2.5 13.5h11" />`,upload:w`<path d="M8 10.5v-8" /><path d="M4.5 6L8 2.5 11.5 6" /><path d="M2.5 13.5h11" />`,external:w`<path d="M4.5 11.5l7-7" /><path d="M5.5 4.5h6v6" />`,"new-tab":w`<path d="M9 2.5h4.5V7" /><path d="M13.5 2.5l-6 6" /><path d="M11.5 9.5v3a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3" />`,eye:fc,"eye-off":w`${fc}<path d="M2.5 2.5l11 11" />`,person:w`<circle cx="8" cy="5.5" r="2.5" /><path d="M3 13.5c0-2.6 2.2-4.25 5-4.25s5 1.65 5 4.25" />`,more:w`<circle cx="3" cy="8" r="1.25" fill="currentColor" stroke="none" /><circle cx="8" cy="8" r="1.25" fill="currentColor" stroke="none" /><circle cx="13" cy="8" r="1.25" fill="currentColor" stroke="none" />`,grip:w`<path d="M6 4L2 8l4 4" /><path d="M10 4l4 4-4 4" />`,play:w`<path d="M5 3.5v9l7-4.5z" fill="currentColor" />`,pause:w`<path d="M5.5 3.5v9M10.5 3.5v9" />`,eyedropper:w`<path d="M8.25 3.75l4 4" /><path d="M9.75 5.25l1.5-1.5a1.41 1.41 0 0 1 2 2l-1.5 1.5" /><path d="M9.25 5.75l-5.5 5.5-.75 2.25 2.25-.75 5.5-5.5" />`};function Ie(s,e={}){return h`<svg
    part=${H(e.part)}
    aria-hidden="true"
    focusable="false"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width=${e.strokeWidth??1.5}
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    ${ep[s]}
  </svg>`}var mc=m`
  :host {
    display: block;
    --_gap: var(--gs-toolbar-gap, var(--gs-space-1));
    --_padding: var(--gs-toolbar-padding, var(--gs-space-1) var(--gs-space-2));
    --_bg: var(--gs-toolbar-bg, var(--gs-color-surface-raised));
    --_border-color: var(--gs-toolbar-border-color, var(--gs-color-border));
    --_border-width: var(--gs-toolbar-border-width, var(--gs-space-0));
    --_radius: var(--gs-toolbar-radius, var(--gs-radius-box));
    --_separator: var(--gs-toolbar-separator-color, var(--gs-color-border-subtle));
    --_toggle-bg-open: var(--gs-toolbar-toggle-bg-open, var(--gs-color-border-subtle));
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

  [part='row'] {
    display: contents;
  }

  [part='overflow'][hidden],
  [part='toggle'][hidden] {
    display: none;
  }

  :host([orientation='vertical']) [part='base'] {
    flex-direction: column;
    flex-wrap: nowrap;
    align-items: stretch;
  }

  /* overflow="expand" (decisions P and S): one row, then the overflow rows. */
  :host([overflow='expand']:not([orientation='vertical'])) [part='base'] {
    flex-direction: column;
    flex-wrap: nowrap;
    align-items: stretch;
  }

  :host([overflow='expand']:not([orientation='vertical'])) [part='row'] {
    display: flex;
    flex-wrap: nowrap;
    align-items: center;
    gap: var(--_gap);
    min-inline-size: var(--gs-space-0);
  }

  /* Children keep their own width on the row, so the measured widths are their real ones. */
  :host([overflow='expand']:not([orientation='vertical'])) [part='row'] ::slotted(*) {
    flex: none;
  }

  [part='overflow'] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--_gap);
  }

  /* The "More controls" button: quiet, as the toolbar's Buttons, at the row's inline end. */
  [part='toggle'] {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    inline-size: var(--gs-size-control-min);
    block-size: var(--gs-size-control-min);
    margin: var(--gs-space-0);
    margin-inline-start: auto;
    padding: var(--gs-space-0);
    border: var(--gs-border-width) solid transparent;
    border-radius: var(--gs-radius-control);
    background-color: transparent;
    color: var(--gs-color-text-subtle);
    font: inherit;
    cursor: pointer;
  }

  [part='toggle'] svg {
    inline-size: var(--gs-control-size);
    block-size: var(--gs-control-size);
  }

  @media (hover: hover) {
    [part='toggle']:hover {
      background-color: var(--gs-color-surface-hover);
    }
  }

  [part='toggle'][aria-expanded='true'] {
    background-color: var(--_toggle-bg-open);
  }

  [part='toggle']:focus-visible {
    outline: var(--gs-focus-ring-width) solid var(--gs-focus-ring-color);
    outline-offset: var(--gs-focus-ring-offset);
  }

  [part='toggle']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /* A separator between groups: a line across the row, drawn by a border, 8px short of the row's
     edges (decision O). */
  ::slotted([role='separator']) {
    align-self: stretch;
    box-sizing: border-box;
    inline-size: 0;
    margin: var(--gs-space-2) var(--gs-space-0);
    border: none;
    border-inline-start: var(--gs-border-width) solid var(--_separator);
  }

  :host([orientation='vertical']) ::slotted([role='separator']) {
    inline-size: auto;
    block-size: 0;
    margin: var(--gs-space-0) var(--gs-space-2);
    border-inline-start: none;
    border-block-start: var(--gs-border-width) solid var(--_separator);
  }

  @media (forced-colors: active) {
    :host {
      --_border-color: CanvasText;
      --_border-width: var(--gs-border-width);
      --_separator: CanvasText;
      --_bg: Canvas;
    }

    [part='toggle'] {
      color: ButtonText;
    }
  }
`;var wr=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},vc=!1;function yc(s){return s.getAttribute("role")==="separator"}function tp(s){s.role="toolbar"}var rp='a[href], area[href], button, input:not([type="hidden" i]), select, textarea, iframe, [contenteditable]:not([contenteditable="false" i]), [tabindex]',sp=/^(text|search|url|tel|email|password)$/i,ip=/^(checkbox|radio|button|submit|reset|image|color|file|number)$/i;function op(s){return!(s instanceof HTMLElement)||s.getAttribute("role")==="separator"?!1:$t(s)||s.shadowRoot?.delegatesFocus===!0||s.matches(rp)}function np(s){return s.disabled===!0||s.matches(":disabled")||s.closest("[inert]")?!1:s.getClientRects().length>0}function Ui(s,e){for(let t=e;t;t=t.parentNode??(t instanceof ShadowRoot?t.host:null))if(t===s)return!0;return!1}function ap(s,{event:e,step:t}){return s instanceof HTMLTextAreaElement||s instanceof HTMLSelectElement||s.isContentEditable?!0:s instanceof HTMLInputElement?sp.test(s.type)?t===0||!Mr(s,t):s.type==="range"?/^(ArrowLeft|ArrowRight|Home|End)$/.test(e.key):!ip.test(s.type):!1}var at=class extends I(g){static{this.styles=mc}static{this.shadowRootOptions={...g.shadowRootOptions,slotAssignment:"manual"}}get overflowing(){return this.isOverflowing}constructor(){super(),this.internals=this.attachInternals(),this.localize=new C(this),this.orientation="horizontal",this.overflow="wrap",this.isOverflowing=!1,this.overflowed=new Set,this.keptForFocus=!1,this.measureFrame=0,this.resizeObserver=new ResizeObserver(()=>this.scheduleMeasure()),this.handles=new Map,this.ownTabindex=new WeakMap,this.stopItem=null,this.focusedItem=null,this.focusedIndex=-1,this.observer=new MutationObserver(e=>{e.some(t=>t.type==="childList"&&t.target===this)&&this.measure(),this.recoverFocus(e),this.sync()}),this.focusInsideClosing=!1,this.hasMeasured=!1,this.handleFocusout=()=>{this.keptForFocus&&this.scheduleMeasure()},this.handleToggleClick=()=>{this.requestOpen(!this.open)},this.handleFocusin=e=>{let t=e.composedPath(),r=this.stopItems(),i=r.findIndex(o=>t.includes(o));if(!(i<0)&&(this.focusedItem=r[i],this.focusedIndex=i,this.stopItem!==r[i])){this.stopItem=r[i];for(let o of r)this.handles.has(o)&&this.setStop(o,o===this.stopItem)}},this.handleKeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.isComposing)return;let t=this.stepFor(e.key);if(t===null)return;this.sync();let r=this.stopItems(),i=e.composedPath(),o=r.find(v=>i.includes(v));if(!o)return;let n=this.handles.get(o),a={event:e,step:t};if(n?.keeps){if(n.keeps(a))return}else if(e.defaultPrevented||ap(o,a))return;let c=this.stopsOf(r);if(c.length===0)return;let d=T(),p=c.findIndex(v=>Ui(v.el,d));p<0&&(p=c.findIndex(v=>v.item===o));let b;e.key==="Home"?b=0:e.key==="End"?b=c.length-1:b=(p+t+c.length)%c.length,e.preventDefault(),b!==p&&c[b].el.focus()},tp(this.internals)}get expanding(){return this.overflow==="expand"&&this.orientation!=="vertical"}get toggleButton(){return this.shadowRoot?.querySelector('[part="toggle"]')??null}topChild(e){let t=e;for(;t.parentElement&&t.parentElement!==this;)t=t.parentElement;return t}stopItems(){let e=this.items,t=this.toggleButton;if(!t||!this.isOverflowing)return e;let r=e.findIndex(i=>this.overflowed.has(this.topChild(i)));return r<0?[...e,t]:[...e.slice(0,r),t,...e.slice(r)]}get items(){let e=[];for(let t of this.querySelectorAll("*"))op(t)&&t.parentElement?.closest("gs-toolbar")===this&&(e.some(r=>r.contains(t))||e.push(t));return e}focus(e){this.sync();let t=this.stopsOf(this.stopItems());(t.find(r=>r.item===this.stopItem)??t[0])?.el.focus(e)}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("focusin",this.handleFocusin),this.observer.observe(this,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["disabled","hidden","inert","href","type","contenteditable","role"]});for(let e of this.querySelectorAll(":not(:defined)"))customElements.whenDefined(e.localName).then(()=>{this.sync(),this.scheduleMeasure()});this.addEventListener("focusout",this.handleFocusout),this.resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),this.resizeObserver.disconnect(),cancelAnimationFrame(this.measureFrame),this.measureFrame=0;for(let e of[...this.handles.keys()])this.release(e)}willUpdate(e){if(super.willUpdate(e),e.has("open")&&!this.open&&e.get("open")===!0){let t=T();this.focusInsideClosing=t!==null&&[...this.overflowed].some(r=>Ui(r,t))}}updated(e){if(super.updated(e),(!this.hasMeasured||e.has("overflow")||e.has("orientation")&&e.get("orientation")!==void 0)&&(this.hasMeasured=!0,this.measure()),this.overflow==="expand"&&this.orientation==="vertical"&&!vc&&(vc=!0,console.warn('gs-toolbar: overflow="expand" applies only to horizontal toolbars; a vertical toolbar wraps.')),this.internals.states[this.isOverflowing?"add":"delete"]("overflowing"),this.focusInsideClosing&&(this.focusInsideClosing=!1,this.toggleButton?.focus()),this.syncName(),this.internals.ariaOrientation=this.orientation==="vertical"?"vertical":null,e.has("orientation")&&e.get("orientation")!==void 0)for(let t of[...this.handles.keys()])this.release(t);this.sync()}scheduleMeasure(){this.measureFrame||!this.isConnected||(this.measureFrame=requestAnimationFrame(()=>{this.measureFrame=0,this.measure(),this.sync()}))}measure(){let e=this.shadowRoot,t=e?.querySelector('slot[name="row"]'),r=e?.querySelector('slot[name="overflow"]'),i=e?.querySelector('[part="row"]'),o=this.toggleButton;if(!t||!r||!i||!o)return;let n=[...this.childNodes].filter(y=>y instanceof Element||y instanceof Text),a=n.filter(y=>y instanceof Element),c=n.filter(y=>y instanceof Text);t.assign(...n),r.assign();for(let y of a)this.resizeObserver.observe(y);let d=a.length,p=null;if(this.keptForFocus=!1,this.expanding&&a.length>0){let y=o.hidden;o.hidden=!1;let x=i.getBoundingClientRect().width,z=parseFloat(getComputedStyle(i).columnGap)||0,_=o.getBoundingClientRect().width;o.hidden=y;let $=a.map(gt=>gt.getBoundingClientRect().width),G=gt=>{let er=0,Lr=0;for(let tr=0;tr<a.length;tr++){if($[tr]===0)continue;let ri=er+(Lr>0?z:0)+$[tr];if(ri>gt+.5)return tr;er=ri,Lr++}return a.length};if(G(x)<a.length){d=G(x-_-z);let gt=T(),er=gt?a.findIndex(Lr=>Ui(Lr,gt)):-1;!this.open&&er>=d&&(d=er+1,this.keptForFocus=!0),d<a.length&&(d>0&&yc(a[d-1])?p=a[--d]:yc(a[d])&&(p=a[d]))}}let b=a.slice(0,d),v=a.slice(d).filter(y=>y!==p);t.assign(...c,...b),r.assign(...v),this.overflowed=new Set(v),this.isOverflowing=this.expanding&&v.length>0}sync(){if(!this.isConnected)return;let e=this.stopItems();for(let r of[...this.handles.keys()])e.includes(r)||this.release(r);for(let r of e){if(this.handles.has(r))continue;this.ownTabindex.set(r,r.getAttribute("tabindex"));let i=$t(r)?r[O]({orientation:this.orientation}):{};this.handles.set(r,i)}let t=this.stopsOf(e);t.some(r=>r.item===this.stopItem)||(this.stopItem=this.nearestStop(e,t));for(let r of e)this.setStop(r,r===this.stopItem)}release(e){this.handles.get(e)?.leave?.(),this.handles.delete(e);let t=this.ownTabindex.get(e);t==null?e.removeAttribute("tabindex"):e.setAttribute("tabindex",t)}setStop(e,t){let r=this.handles.get(e);if(r?.setStop){r.setStop(t);return}let i=t?"0":"-1";e.getAttribute("tabindex")!==i&&e.setAttribute("tabindex",i)}stopsOf(e){return e.flatMap(t=>(this.handles.get(t)?.stops?.()??[t]).filter(np).map(r=>({el:r,item:t})))}nearestStop(e,t){let r=e.filter(a=>t.some(c=>c.item===a));if(r.length===0)return null;let i=this.focusedIndex;if(i<0)return r[0];let o=e.slice(i).find(a=>r.includes(a)),n=e.slice(0,i).reverse().find(a=>r.includes(a));return o??n??r[0]}recoverFocus(e){let t=this.focusedItem;if(!t||Ui(this,t)||!e.some(n=>n.removedNodes.length>0))return;this.focusedItem=null;let r=document.activeElement;if(r&&r!==document.body&&r!==document.documentElement)return;let i=this.stopItems(),o=this.stopsOf(i);this.stopItem=this.nearestStop(i,o),o.find(n=>n.item===this.stopItem)?.el.focus()}stepFor(e){if(e==="Home"||e==="End")return 0;if(this.orientation==="vertical")return e==="ArrowDown"?1:e==="ArrowUp"?-1:null;let t=getComputedStyle(this).direction==="rtl";return e==="ArrowRight"?t?-1:1:e==="ArrowLeft"?t?1:-1:null}syncName(){let e=this.getRootNode(),t=this.labelledby?e.getElementById?.(this.labelledby):null;this.internals.ariaLabelledByElements=t?[t]:null,this.internals.ariaLabel=t?null:this.label??null}render(){let e=this.expanding,t=this.moreLabel??this.localize.term("moreControls");return h`<div part="base">
      <div part="row">
        <slot name="row"></slot>
        <button
          part="toggle"
          type="button"
          aria-label=${t}
          aria-controls="overflow"
          aria-expanded=${this.open?"true":"false"}
          ?hidden=${!(e&&this.isOverflowing)}
          @click=${this.handleToggleClick}
        >
          ${Ie(this.open?"chevron-up":"chevron-down")}
        </button>
      </div>
      <div part="overflow" id="overflow" ?hidden=${!(e&&this.open&&this.isOverflowing)}>
        <slot name="overflow"></slot>
      </div>
    </div>`}};wr([l()],at.prototype,"label",void 0);wr([l()],at.prototype,"labelledby",void 0);wr([l({reflect:!0,useDefault:!0})],at.prototype,"orientation",void 0);wr([l({reflect:!0,useDefault:!0})],at.prototype,"overflow",void 0);wr([l({attribute:"more-label"})],at.prototype,"moreLabel",void 0);wr([k()],at.prototype,"isOverflowing",void 0);at=wr([f("gs-toolbar")],at);var wc=m`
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
    gap: var(--gs-menubar-gap, var(--gs-space-1));
    box-sizing: border-box;
    padding: var(--gs-menubar-padding, var(--gs-space-1));
    border: var(--gs-menubar-border-width, var(--gs-border-width)) solid
      var(--gs-menubar-border-color, var(--gs-color-border));
    border-radius: var(--gs-menubar-radius, var(--gs-radius-box));
    background-color: var(--gs-menubar-bg, var(--gs-color-surface));
    color: var(--gs-menu-fg, var(--gs-color-text));
  }

  :host([orientation='vertical']) [part='base'] {
    flex-direction: column;
    flex-wrap: nowrap;
    align-items: stretch;
  }

  @media (forced-colors: active) {
    :host {
      --gs-menubar-border-color: CanvasText;
      --gs-menubar-bg: Canvas;
    }
  }
`,xc=m`
  :host {
    display: block;
    box-sizing: border-box;
    max-block-size: min(var(--gs-menu-max-block-size, 100dvh), 100%);
    overflow-y: auto;
    position-anchor: auto;
    position-try-fallbacks: flip-block, flip-inline;
    position-area: self-block-end span-self-inline-end;
    justify-self: self-start;
    inset: auto;
    margin: 0;
    margin-block-start: var(--gs-menu-offset, var(--gs-space-1));
    padding: var(--gs-menu-padding, var(--gs-space-1));
    border: var(--gs-border-width) solid var(--gs-menu-border-color, var(--gs-color-border-subtle));
    border-radius: var(--gs-menu-radius, var(--gs-radius-popup));
    background-color: var(--gs-menu-bg, var(--gs-color-surface));
    color: var(--gs-menu-fg, var(--gs-color-text));
    box-shadow: var(--gs-menu-shadow, none);
    font: inherit;
    font-weight: var(--gs-font-weight-normal);
    text-align: start;
    /* Motion: Menu Button's popup fade and scale (anchored-popup.ts), on the host, which is the
       popover; reduced motion zeroes the duration. */
    transition-property: opacity, scale, overlay, display;
    transition-duration: var(--gs-menu-motion-duration, var(--gs-motion-duration-short));
    transition-timing-function: var(--gs-motion-easing);
    transition-behavior: allow-discrete;
  }

  :host(:not(:popover-open)) {
    opacity: 0;
    scale: var(--gs-motion-overlay-scale);
  }

  @starting-style {
    :host(:popover-open) {
      opacity: 0;
      scale: var(--gs-motion-overlay-scale);
    }
  }

  :host(:state(side)) {
    position-area: self-inline-end span-self-block-end;
    justify-self: auto;
    align-self: self-start;
    margin-block-start: 0;
    margin-inline-start: var(--gs-menu-offset, var(--gs-space-1));
  }

  :host(:not([open])),
  :host([hidden]) {
    display: none;
  }

  /* A slotted <hr> is the separator (native role), as in Menu Button. */
  ::slotted(hr) {
    margin-block: var(--gs-space-1);
    margin-inline: var(--gs-space-0);
    border: none;
    border-block-start: var(--gs-border-width) solid
      var(--gs-menu-separator-color, var(--gs-color-border-subtle));
  }

  @media (forced-colors: active) {
    :host {
      --gs-menu-border-color: CanvasText;
      --gs-menu-separator-color: CanvasText;
      box-shadow: none;
    }
  }
`;var kc=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function lp(s){s.role="menu"}var jt=Symbol("gesso.menuControl");function cp(s,e){for(let t=e;t;t=t.parentNode??(t instanceof ShadowRoot?t.host:null))if(t===s)return!0;return!1}var lt=class extends I(g){static{this.styles=xc}constructor(){super(),this.internals=this.attachInternals(),this.parentItem=null,this.quiet=!1,this.restoreFocus=!1,lp(this.internals)}[jt](e,t={}){if(this.open===e)return!1;this.quiet=t.quiet??!1;try{return this.requestOpen(e,t.cancelable??!0)}finally{this.quiet=!1}}get trigger(){let e=this.previousElementSibling;return e instanceof Y?e:null}connectedCallback(){super.connectedCallback(),this.hasAttribute("popover")||this.setAttribute("popover","manual"),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.parentItem?.[As](null),this.parentItem=null}willUpdate(e){super.willUpdate(e),e.has("open")&&!this.open&&e.get("open")===!0&&(this.restoreFocus=!this.quiet&&cp(this,T()))}updated(e){super.updated(e),this.syncParent(),e.has("open")&&this.syncOpen(),this.restoreFocus&&(this.restoreFocus=!1,this.trigger?.focus())}syncParent(){let e=this.trigger;this.parentItem&&this.parentItem!==e&&this.parentItem[As](null),this.parentItem=e,e?.[As]({menu:this,open:this.open}),this.internals.ariaLabelledByElements=e&&!this.label?[e]:null,this.internals.ariaLabel=this.label||null}syncOpen(){if(this.isConnected)if(this.open){let e=this.parentElement?.closest("gs-menu");if(e&&!e.open){e.open=!0,e.updateComplete.then(()=>this.showSelf());return}this.showSelf()}else{for(let e of[...this.querySelectorAll("gs-menu")].reverse())e.open=!1,e.matches(":popover-open")&&e.hidePopover();this.matches(":popover-open")&&this.hidePopover()}}showSelf(){if(!this.open||!this.isConnected||this.matches(":popover-open"))return;let e=this.trigger,t=e?.parentElement?.closest("gs-menu, gs-menubar");t?.localName==="gs-menu"||t?.getAttribute("orientation")==="vertical"?this.internals.states.add("side"):this.internals.states.delete("side"),e?this.showPopover({source:e}):this.showPopover()}render(){return h`<div part="base"><slot></slot></div>`}};kc([l()],lt.prototype,"label",void 0);lt=kc([f("gs-menu")],lt);var Bi=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function dp(s){s.role="menubar"}var xr=class extends g{static{this.styles=wc}constructor(){super(),this.internals=this.attachInternals(),this.orientation="horizontal",this.observer=new MutationObserver(()=>{for(let e of this.querySelectorAll("gs-menu"))e.requestUpdate();this.syncTabindex()}),this.stopItem=null,this.keepOpen=!1,this.typeAhead=new U,this.typeAheadContainer=null,this.handleKeydown=e=>{if(e.ctrlKey||e.altKey||e.metaKey||e.isComposing)return;let t=this.itemFromEvent(e),r=t?this.containerOf(t):null;if(!t||!r)return;if(e.key==="Tab"){this.topItemOf(t).focus(),this.closeMenus({cancelable:!1,quiet:!0});return}if(e.shiftKey)return;let i=getComputedStyle(this).direction==="rtl",o=i?"ArrowLeft":"ArrowRight",n=i?"ArrowRight":"ArrowLeft";r===this?this.handleBarKey(e,t,o):this.handleMenuKey(e,t,r,o,n)},this.handleClickCapture=e=>{let t=this.itemFromEvent(e);if(!t)return;if(t.disabled){e.stopImmediatePropagation(),e.preventDefault();return}let r=this.containerOf(t);if(!r)return;let i=this.menuOf(t);if(i){r===this?i.open?(t.focus(),this.closeMenus()):(this.closeOthers(t),this.openMenu(t,"none")):i.open||(this.closeSubmenusOf(r,t),this.openMenu(t,"none"));return}Ri(this,t,this.itemsOf(r),r,e),!(this.keepOpen||r===this)&&(this.topItemOf(t).focus(),this.closeMenus({cancelable:!1}))},this.handlePointerover=e=>{let t=this.itemFromEvent(e),r=t?this.containerOf(t):null;if(!(!t||!r)){if(r===this){let i=this.items.find(o=>this.menuOf(o)?.open);if(!i||i===t)return;t.focus(),this.closeMenus(),this.openMenu(t,"none");return}r.open&&(T()!==t&&t.focus(),this.closeSubmenusOf(r,t),this.menuOf(t)&&!this.menuOf(t)?.open&&this.openMenu(t,"none"))}},this.handleMousedown=e=>{e.composedPath().some(r=>r instanceof lt)&&!this.itemFromEvent(e)&&e.preventDefault()},this.handleOutsidePointerdown=e=>{this.openMenus.length===0||e.composedPath().includes(this)||this.closeMenus({cancelable:!1,quiet:!0})},this.handleFocusin=e=>{let t=this.itemFromEvent(e);if(!t)return;let r=this.topItemOf(t);this.stopItem!==r&&(this.stopItem=r,Le(this.items,r))},this.handleFocusout=e=>{let t=e.relatedTarget;t===null||this.contains(t)||this.closeMenus({cancelable:!1,quiet:!0})},dp(this.internals)}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.observer.observe(this,{subtree:!0,childList:!0}),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("click",this.handleClickCapture,{capture:!0}),this.addEventListener("focusin",this.handleFocusin),this.addEventListener("focusout",this.handleFocusout),this.addEventListener("pointerover",this.handlePointerover),this.addEventListener("mousedown",this.handleMousedown),document.addEventListener("pointerdown",this.handleOutsidePointerdown,!0)}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),document.removeEventListener("pointerdown",this.handleOutsidePointerdown,!0),this.typeAhead.reset()}focus(e){let t=this.items;(t.find(r=>r===this.stopItem)??t[0])?.focus(e)}updated(e){super.updated(e),this.syncTabindex(),this.syncName(),this.internals.ariaOrientation=this.orientation==="vertical"?"vertical":null}syncName(){let e=this.getRootNode(),t=this.labelledby?e.getElementById?.(this.labelledby):null;this.internals.ariaLabelledByElements=t?[t]:null,this.internals.ariaLabel=t?null:this.label??null}get items(){return[...this.children].filter(e=>e instanceof Y&&!e.hidden)}syncTabindex(){let e=this.items;(!this.stopItem||!e.includes(this.stopItem))&&(this.stopItem=e[0]??null),Le(e,this.stopItem??void 0);let t=this.orientation==="vertical"?"column":"row";for(let r of e)r[Li](t);for(let r of this.querySelectorAll("gs-menu gs-menu-item"))r[Li](null),r.getAttribute("tabindex")!=="-1"&&r.setAttribute("tabindex","-1")}menuOf(e){let t=e.nextElementSibling;return t instanceof lt?t:null}containerOf(e){let t=e.parentElement?.closest("gs-menu, gs-menubar");return t instanceof lt?t:t===this?this:null}itemsOf(e){return e===this?this.items:[...e.querySelectorAll("gs-menu-item")].filter(t=>!t.hidden&&this.containerOf(t)===e)}topItemOf(e){let t=e;for(let r=this.containerOf(t);r instanceof lt;){let i=r.previousElementSibling;if(!(i instanceof Y))break;t=i,r=this.containerOf(t)}return t}itemFromEvent(e){for(let t of e.composedPath()){if(t===this)return null;if(t instanceof Y)return t.closest("gs-menubar")===this?t:null}return null}get openMenus(){return[...this.querySelectorAll("gs-menu")].filter(e=>e.open)}openMenu(e,t){let r=this.menuOf(e);if(!r||e.disabled||!r.open&&!r[jt](!0))return!1;if(t!=="none"){let i=this.itemsOf(r);i[t==="first"?0:i.length-1]?.focus()}return!0}closeMenus(e={}){for(let t of this.openMenus.reverse())t[jt](!1,e)}closeSubmenusOf(e,t){for(let r of this.itemsOf(e)){let i=this.menuOf(r);i?.open&&r!==t&&i[jt](!1)}}moveInBar(e){let r=this.items[e];if(!r)return;let i=this.openMenus.length>0;r.focus(),this.closeMenus(),i&&this.openMenu(r,"none")}handleBarKey(e,t,r){let i=this.items,o=this.orientation==="vertical",n=gr(e.key,i.indexOf(t),i.length,{orientation:this.orientation,rtl:r==="ArrowLeft"});if(n>=0){e.preventDefault(),this.moveInBar(n);return}let a=this.menuOf(t)!==null,c=o?r:"ArrowDown";switch(e.key){case c:if(!a)return;e.preventDefault(),this.closeOthers(t),this.openMenu(t,"first");return;case"ArrowUp":if(o||!a)return;e.preventDefault(),this.closeOthers(t),this.openMenu(t,"last");return;case"Enter":case" ":e.preventDefault(),a?(this.closeOthers(t),this.openMenu(t,"first")):t.disabled||this.activateByKey(t,e.key===" ");return;case"Escape":if(this.openMenus.length===0)return;e.preventDefault(),e.stopPropagation(),this.closeMenus();return}this.typeAheadIn(e,this,t)}closeOthers(e){for(let t of this.openMenus.reverse())t!==this.menuOf(e)&&t[jt](!1)}handleMenuKey(e,t,r,i,o){let n=this.itemsOf(r),a=gr(e.key,n.indexOf(t),n.length,{orientation:"vertical"});if(a>=0){e.preventDefault(),n[a].focus();return}let c=this.menuOf(t)!==null,d=this.orientation==="horizontal",p=r.previousElementSibling,b=p instanceof Y&&this.containerOf(p)===this;switch(e.key){case i:e.preventDefault(),c?this.openMenu(t,"first"):d&&this.moveFromMenu(t,1);return;case o:e.preventDefault(),b&&d?this.moveFromMenu(t,-1):r[jt](!1);return;case"Enter":e.preventDefault(),c?this.openMenu(t,"first"):t.disabled||this.activateByKey(t,!1);return;case" ":e.preventDefault(),c?this.openMenu(t,"first"):t.disabled||this.activateByKey(t,!0);return;case"Escape":e.preventDefault(),e.stopPropagation(),r[jt](!1);return}this.typeAheadIn(e,r,t)}moveFromMenu(e,t){let r=this.items,i=this.topItemOf(e),o=r.indexOf(i);o<0||this.moveInBar((o+t+r.length)%r.length)}activateByKey(e,t){this.keepOpen=t&&(e.type==="checkbox"||e.type==="radio");try{e.click()}finally{this.keepOpen=!1}}typeAheadIn(e,t,r){if(!U.isTypeAheadKey(e))return;this.typeAheadContainer!==t&&(this.typeAhead.reset(),this.typeAheadContainer=t);let i=this.itemsOf(t),o=this.typeAhead.type(e.key,i.map(Oi),i.indexOf(r));o>=0&&(e.preventDefault(),t===this?this.moveInBar(o):i[o].focus())}closeAll(){for(let e of[...this.querySelectorAll("gs-menu")].reverse())e.hide()}render(){return h`<div part="base"><slot></slot></div>`}};Bi([l()],xr.prototype,"label",void 0);Bi([l()],xr.prototype,"labelledby",void 0);Bi([l({reflect:!0,useDefault:!0})],xr.prototype,"orientation",void 0);xr=Bi([f("gs-menubar")],xr);function ge(s,e){for(let t=e;t;t=t.parentNode??(t instanceof ShadowRoot?t.host:null))if(t===s)return!0;return!1}var Gt=class{constructor(e){this.options=e,this.hovered=!1,this.focusInside=!1,this.pageHidden=!1,this.target=null,this.handleFocusin=()=>{this.focusInside=!0,this.options.onFocusEnter?.(),this.options.onChange("focus")},this.handleFocusout=t=>{this.target&&ge(this.target,t.relatedTarget)||(this.focusInside=!1,this.options.onChange("focus"))},this.handlePointermove=t=>{t.pointerType==="touch"||this.hovered||(this.hovered=!0,this.options.onChange("hover"))},this.handlePointerleave=()=>{this.hovered&&(this.hovered=!1,this.options.onChange("hover"))},this.handleVisibility=()=>{this.pageHidden=document.hidden,this.options.onChange("page")}}get paused(){return this.hovered||this.focusInside||this.pageHidden}connect(e){this.target!==e&&(this.disconnect(),this.target=e,e.addEventListener("focusin",this.handleFocusin),e.addEventListener("focusout",this.handleFocusout),e.addEventListener("pointermove",this.handlePointermove),e.addEventListener("pointerleave",this.handlePointerleave),document.addEventListener("visibilitychange",this.handleVisibility),this.pageHidden=document.hidden)}disconnect(){let e=this.target;e&&(this.target=null,e.removeEventListener("focusin",this.handleFocusin),e.removeEventListener("focusout",this.handleFocusout),e.removeEventListener("pointermove",this.handlePointermove),e.removeEventListener("pointerleave",this.handlePointerleave),document.removeEventListener("visibilitychange",this.handleVisibility),this.hovered=!1,this.focusInside=!1)}};var Vi=Symbol("gesso.rotationTick"),hp=2e3,Jr=class{constructor(e,t){this.host=e,this.options=t,this.stopped=!1,this.forced=!1,this.focusStopped=!1,this.pauses=new Gt({onChange:r=>{(r!=="focus"||this.options.focus==="pause")&&this.host.requestUpdate()},onFocusEnter:()=>{this.options.focus==="stop"&&(this.forced||(this.focusStopped=!0),this.host.requestUpdate())}}),this.started=!1,this.timer=void 0,e.addController(this)}hostConnected(){this.pauses.connect(this.host),this.started||(this.started=!0,this.stopped=matchMedia("(prefers-reduced-motion: reduce)").matches)}hostDisconnected(){this.pauses.disconnect(),this.clearTimer()}hostUpdated(){if(this.clearTimer(),!this.playing)return;let e=Number.isFinite(this.host.interval)?this.host.interval:0;this.timer=setTimeout(()=>this.tick(),Math.max(hp,e))}get on(){return this.host.autoplay&&!this.stopped&&(this.forced||!this.focusStopped)}get playing(){return this.on&&(this.forced||!this.pauses.hovered&&(this.options.focus==="stop"||!this.pauses.focusInside))&&!this.pauses.pageHidden&&this.host.isConnected&&this.options.canRotate()}tick(){this.playing&&this.options.advance()}play(){this.stopped=!1,this.forced=!0,this.focusStopped=!1,this.host.requestUpdate()}pause(){this.stopped=!0,this.forced=!1,this.host.requestUpdate()}clearTimer(){this.timer!==void 0&&clearTimeout(this.timer),this.timer=void 0}};var _c=m`
  :host {
    display: block;
    --_gap: var(--gs-carousel-gap, var(--gs-space-2));
    --_tab-size: var(--gs-carousel-tab-size, var(--gs-space-3));
    --_tab-color: var(--gs-carousel-tab-color, var(--gs-color-border));
    --_tab-selected: var(--gs-carousel-tab-color-selected, var(--gs-color-action-bg));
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
    min-inline-size: var(--gs-button-min-size, var(--gs-target-size-min));
    min-block-size: var(--gs-button-min-size, var(--gs-target-size-min));
    margin: var(--gs-space-0);
    padding: var(--gs-space-2);
    border-width: var(--gs-button-border-width, var(--gs-border-width));
    border-style: solid;
    border-color: var(--gs-button-border-color, transparent);
    border-radius: var(--gs-button-radius, var(--gs-radius-button));
    background-color: var(--gs-button-bg, var(--gs-color-neutral-solid-bg));
    color: var(--gs-button-fg, var(--gs-color-neutral-solid-fg));
    font: inherit;
    cursor: pointer;
    transition-property: background-color, border-color, color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part='rotation'] svg,
  [part='previous'] svg,
  [part='next'] svg {
    display: block;
    inline-size: var(--gs-control-size);
    block-size: var(--gs-control-size);
  }

  :host(:dir(rtl)) [part='previous'] svg,
  :host(:dir(rtl)) [part='next'] svg {
    transform: scaleX(-1);
  }

  @media (hover: hover) {
    [part='rotation']:hover,
    [part='previous']:hover,
    [part='next']:hover {
      background-color: var(--gs-button-bg-hover, var(--gs-color-neutral-solid-bg-hover));
    }
  }

  [part='rotation']:active,
  [part='previous']:active,
  [part='next']:active {
    background-color: var(--gs-button-bg-active, var(--gs-color-neutral-solid-bg-pressed));
  }

  [part='rotation']:focus-visible,
  [part='previous']:focus-visible,
  [part='next']:focus-visible,
  [part='tab']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-button-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-button-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-button-focus-ring-offset, var(--gs-focus-ring-offset));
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
    min-inline-size: var(--gs-target-size-min);
    min-block-size: var(--gs-target-size-min);
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    border: none;
    border-radius: var(--gs-radius-full);
    background: none;
    cursor: pointer;
  }

  [part='tab']::before {
    content: '';
    inline-size: var(--_tab-size);
    block-size: var(--_tab-size);
    box-sizing: border-box;
    border-radius: var(--gs-radius-full);
    border: var(--gs-border-width) solid var(--_tab-color);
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
      --gs-button-border-color: ButtonBorder;
      --_tab-color: ButtonText;
      --_tab-selected: Highlight;
    }

    [part='tab']::before {
      forced-color-adjust: none;
    }
  }
`,Cc=m`
  :host {
    display: block;
    transition-property: opacity;
    transition-duration: var(--gs-carousel-transition, var(--gs-motion-duration-medium));
    transition-timing-function: var(--gs-motion-easing);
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
`;var wn=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function up(s){s.role="group"}var Ls=Symbol("gesso.slideState"),xn="gs-internal-slide-change";function pp(s){s.parentElement?.dispatchEvent(new Event(xn))}var Ht=class extends g{static{this.styles=Cc}constructor(){super(),this.internals=this.attachInternals(),this.state=null,up(this.internals)}[Ls](e){this.state=e;let t=this.internals;t.role=e?.role??"group",t.ariaRoleDescription=e?.roleDescription??null;let r=this.labelElement();t.ariaLabelledByElements=r?[r]:null,t.ariaLabel=r?null:e?.name??this.label??null,!e||e.shown?t.states.add("shown"):t.states.delete("shown")}labelElement(){if(!this.labelledby)return null;let t=this.getRootNode().getElementById?.(this.labelledby)??null;return t&&this.contains(t)?t:null}updated(){pp(this),this.state||this[Ls](null)}render(){return h`<div part="base"><slot></slot></div>`}};wn([l()],Ht.prototype,"label",void 0);wn([l()],Ht.prototype,"labelledby",void 0);Ht=wn([f("gs-carousel-slide")],Ht);var J=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};var ji={previous:w`<path d="M10 3.5L5.5 8l4.5 4.5" />`,next:w`<path d="M6 3.5L10.5 8 6 12.5" />`,play:w`<path d="M5 3.5v9l7-4.5z" fill="currentColor" stroke="none" />`,pause:w`<path d="M5.5 3.5v9M10.5 3.5v9" />`},kn=s=>h`<svg
    aria-hidden="true"
    viewBox="0 0 16 16"
    fill="none"
    stroke="currentColor"
    stroke-width="1.75"
    stroke-linecap="round"
    stroke-linejoin="round"
  >
    ${s}
  </svg>`;function zc(s,e){s.dispatchEvent(new CustomEvent("gs-select",{detail:e,bubbles:!0,composed:!0}))}function gp(s,e){s.dispatchEvent(new CustomEvent("gs-toggle",{detail:{pressed:e},bubbles:!0,composed:!0}))}function fp(s,e){for(let t=e;t;t=t.parentNode??(t instanceof ShadowRoot?t.host:null))if(t===s)return!0;return!1}function Sc(s,e){s.role=e?"group":"region"}var N=class extends g{static{this.styles=_c}constructor(){super(),this.internals=this.attachInternals(),this.index=0,this.autoplay=!1,this.interval=6e3,this.picker="none",this.group=!1,this.localize=new C(this),this.observer=new MutationObserver(()=>this.requestUpdate()),this.managed=new Set,this.rotation=new Jr(this,{canRotate:()=>this.slides.length>1,advance:()=>this.advanceRotation(),focus:"stop"}),this.focusedSlide=null,this.handleRotationClick=()=>{this.rotationOn?this.pause():this.play(),this.updateComplete.then(()=>gp(this,this.rotationOn))},this.handleFocusin=e=>{let t=this.slides.find(r=>e.composedPath().includes(r));this.focusedSlide=t??null},this.handleSlideChange=()=>{this.requestUpdate()},this.refocus=!1,this.handlePickerKeydown=e=>{if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;let t=this.slides.length,r=getComputedStyle(this).direction==="rtl",i=-1;e.key==="Home"?i=0:e.key==="End"?i=t-1:e.key===(r?"ArrowLeft":"ArrowRight")?i=this.index+1:e.key===(r?"ArrowRight":"ArrowLeft")&&(i=this.index-1),!(i<0&&e.key!=="ArrowLeft"&&e.key!=="ArrowRight")&&t!==0&&(e.preventDefault(),this.userShow(i),this.updateComplete.then(()=>{this.renderRoot.querySelectorAll('[part~="tab"]')[this.index]?.focus()}))},Sc(this.internals,!1)}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.observer.observe(this,{childList:!0}),this.addEventListener(xn,this.handleSlideChange),this.addEventListener("focusin",this.handleFocusin)}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}get rotationOn(){return this.rotation.on}get playing(){return this.rotation.playing}[Vi](){this.rotation.tick()}advanceRotation(){this.goTo(this.index+1);let e=this.index,t=this.slides[e];this.updateComplete.then(()=>{t&&zc(this,{slide:t,index:e,cause:"rotation"})})}slideName(e,t,r){return e.label||(this.slideLabelFormatter?this.slideLabelFormatter(t+1,r):this.localize.term("slideOf",t+1,r))}willUpdate(e){super.willUpdate(e);let t=T(),r=this.focusedSlide;r&&fp(r,t)?this.slides[this.index]!==r&&(this.refocus=!0):r&&!this.contains(r)&&((!t||t===document.body)&&(this.refocus=!0),this.focusedSlide=null);let i=this.slides.length;i>0&&(this.index<0||this.index>=i||!Number.isInteger(this.index))&&(this.index=(Math.trunc(this.index)%i+i)%i)}updated(e){super.updated(e),Sc(this.internals,this.group),this.internals.ariaRoleDescription=(this.roleDescription??this.localize.term("carousel"))||null,this.syncName(),this.syncSlides(),this.refocus&&(this.refocus=!1,this.focusedSlide=null,this.renderRoot.querySelector('[part~="next"]')?.focus())}syncName(){let e=this.getRootNode(),t=this.labelledby?e.getElementById?.(this.labelledby):null;this.internals.ariaLabelledByElements=t?[t]:null,this.internals.ariaLabel=t?null:this.label??null}syncSlides(){let e=this.slides,t=this.picker==="tabs";e.forEach((i,o)=>i[Ls]({role:t?"tabpanel":"group",roleDescription:t?null:(this.slideRoleDescription??this.localize.term("slide"))||null,name:this.slideName(i,o,e.length),shown:o===this.index}));for(let i of this.managed)e.includes(i)||i[Ls](null);this.managed=new Set(e),[...this.renderRoot?.querySelectorAll('[part~="tab"]')??[]].forEach((i,o)=>{i.ariaControlsElements=e[o]?[e[o]]:null})}userShow(e){let t=this.index;if(this.goTo(e),this.index===t)return;let r=this.index,i=this.slides[r];this.updateComplete.then(()=>{i&&zc(this,{slide:i,index:r,cause:"user"})})}get slides(){return[...this.children].filter(e=>e instanceof Ht)}next(){this.goTo(this.index+1)}previous(){this.goTo(this.index-1)}goTo(e){let t=this.slides.length;t!==0&&(this.index=(Math.trunc(e)%t+t)%t)}play(){this.rotation.play()}pause(){this.rotation.pause()}render(){let e=this.slides,t=this.rotationOn;return h`<div part="base">
      <div part="controls">
        ${this.autoplay?h`<button
                part="rotation"
                type="button"
                aria-label=${t?this.stopLabel??this.localize.term("stopSlideShow"):this.startLabel??this.localize.term("startSlideShow")}
                @click=${this.handleRotationClick}
              >
                ${kn(t?ji.pause:ji.play)}
              </button>`:u}
        <button
          part="previous"
          type="button"
          aria-label=${this.previousLabel??this.localize.term("previousSlide")}
          @click=${()=>this.userShow(this.index-1)}
        >
          ${kn(ji.previous)}
        </button>
        <button
          part="next"
          type="button"
          aria-label=${this.nextLabel??this.localize.term("nextSlide")}
          @click=${()=>this.userShow(this.index+1)}
        >
          ${kn(ji.next)}
        </button>
        ${this.picker==="tabs"?h`<div
                part="picker"
                role="tablist"
                aria-label=${this.pickerLabel??this.localize.term("chooseSlide")}
                @keydown=${this.handlePickerKeydown}
              >
                ${e.map((r,i)=>h`<button
                      part="tab"
                      type="button"
                      role="tab"
                      aria-selected=${i===this.index?"true":"false"}
                      tabindex=${i===this.index?"0":"-1"}
                      aria-label=${this.slideName(r,i,e.length)}
                      @click=${()=>this.userShow(i)}
                    ></button>`)}
              </div>`:u}
      </div>
      <div part="slides" aria-live=${t?"off":"polite"} aria-atomic="false">
        <slot></slot>
      </div>
    </div>`}};J([l()],N.prototype,"label",void 0);J([l()],N.prototype,"labelledby",void 0);J([l({type:Number})],N.prototype,"index",void 0);J([l({type:Boolean,reflect:!0})],N.prototype,"autoplay",void 0);J([l({type:Number})],N.prototype,"interval",void 0);J([l({reflect:!0,useDefault:!0})],N.prototype,"picker",void 0);J([l({type:Boolean,reflect:!0})],N.prototype,"group",void 0);J([l({attribute:"role-description"})],N.prototype,"roleDescription",void 0);J([l({attribute:"slide-role-description"})],N.prototype,"slideRoleDescription",void 0);J([l({attribute:"previous-label"})],N.prototype,"previousLabel",void 0);J([l({attribute:"next-label"})],N.prototype,"nextLabel",void 0);J([l({attribute:"start-label"})],N.prototype,"startLabel",void 0);J([l({attribute:"stop-label"})],N.prototype,"stopLabel",void 0);J([l({attribute:"picker-label"})],N.prototype,"pickerLabel",void 0);J([l({attribute:!1})],N.prototype,"slideLabelFormatter",void 0);N=J([f("gs-carousel")],N);var _n=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Is="gs-internal-option-group-change";function Tc(s){s.parentElement?.dispatchEvent(new CustomEvent(Is))}var fe=class extends g{constructor(){super(),this.label="",this.disabled=!1,this.observer=new MutationObserver(()=>Tc(this)),this.addEventListener(we,(e=>{e.target===this&&this.parentElement?.dispatchEvent(new CustomEvent(we,{detail:e.detail}))}))}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}updated(){Tc(this)}render(){return u}};_n([l()],fe.prototype,"label",void 0);_n([l({type:Boolean,reflect:!0})],fe.prototype,"disabled",void 0);fe=_n([f("gs-option-group")],fe);var Ec=m`
  :host {
    display: block;
    --_gs-field-hint-fg: var(--gs-listbox-hint-fg, var(--gs-color-text-subtle));
    --_gs-field-error-fg: var(--gs-listbox-error-fg, var(--gs-color-danger-icon));
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--gs-listbox-gap, var(--gs-space-2));
    color: var(--gs-listbox-fg, var(--gs-color-text));
  }

  [part='label'] {
    font-weight: var(--gs-font-weight-medium);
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
    max-block-size: var(--gs-listbox-max-block-size, var(--gs-size-listbox));
    overflow-y: auto;
    padding: var(--gs-listbox-padding, var(--gs-space-1));
    border-style: solid;
    border-width: var(--gs-listbox-border-width, var(--gs-border-width));
    border-color: var(--gs-listbox-border-color, var(--gs-color-border));
    border-radius: var(--gs-listbox-radius, var(--gs-radius-control));
    background-color: var(--gs-listbox-bg, var(--gs-color-surface));
    color: var(--gs-listbox-fg, var(--gs-color-text));
    user-select: none;
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='listbox']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-listbox-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-listbox-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-listbox-focus-ring-offset, var(--gs-focus-ring-offset));
  }

  [part='listbox']:focus:not(:focus-visible) {
    outline-style: none;
  }

  [part='group-label'] {
    padding-block: var(--gs-listbox-option-padding-block, var(--gs-space-2));
    padding-inline: var(--gs-listbox-option-padding-inline, var(--gs-space-3));
    color: var(--gs-listbox-group-label-fg, var(--gs-color-text-subtle));
    font-size: var(--gs-font-size-sm);
    font-weight: var(--gs-font-weight-strong);
  }

  [part~='option'] {
    display: grid;
    grid-template-columns: var(--gs-control-size) 1fr;
    align-items: center;
    column-gap: var(--gs-space-2);
    box-sizing: border-box;
    min-block-size: var(--gs-listbox-option-min-size, var(--gs-target-size-min));
    padding-block: var(--gs-listbox-option-padding-block, var(--gs-space-2));
    padding-inline: var(--gs-listbox-option-padding-inline, var(--gs-space-3));
    border-radius: var(--gs-listbox-radius, var(--gs-radius-control));
    cursor: pointer;
  }

  /* Text sits in the second column whether or not the check mark is there. */
  [part~='option'] > span:not([part]) {
    grid-column: 2;
    min-inline-size: var(--gs-space-0);
    overflow-wrap: anywhere;
  }

  [part='check'] {
    grid-column: 1;
    display: inline-flex;
  }

  [part='check'] svg {
    display: block;
    inline-size: var(--gs-control-size);
    block-size: var(--gs-control-size);
  }

  [part~='option-selected'] {
    background-color: var(--gs-listbox-option-bg-selected, var(--gs-color-selected-bg));
    color: var(--gs-listbox-option-fg-selected, var(--gs-color-selected-fg));
  }

  /* Hover only on devices that hover, so touch does not leave a sticky outline. */
  @media (hover: hover) {
    :host(:not(:state(disabled)):not([readonly]))
      [part~='option']:not([part~='option-disabled']):hover {
      outline-style: solid;
      outline-width: var(--gs-listbox-border-width, var(--gs-border-width));
      outline-color: var(--gs-listbox-border-color-hover, var(--gs-color-action-bg));
      outline-offset: calc(-1 * var(--gs-listbox-border-width, var(--gs-border-width)));
    }
  }

  /* The active option, while the listbox has focus: drawn after hover so it wins. */
  [part='listbox']:focus [part~='option-active'] {
    outline-style: solid;
    outline-width: var(--gs-listbox-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-listbox-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: calc(-1 * var(--gs-listbox-focus-ring-width, var(--gs-focus-ring-width)));
  }

  [part~='option-disabled'] {
    color: var(--gs-listbox-fg-disabled, var(--gs-color-disabled-fg));
    cursor: default;
  }

  /*
   * Read-only (field-parity.spec.md, decision J): a raised fill; selected options keep their
   * selected look; no hover outline. Disabled wins.
   */
  :host([readonly]:not(:state(disabled))) [part='listbox'] {
    background-color: var(--gs-listbox-bg-readonly, var(--gs-color-surface-raised));
  }

  :host([readonly]:not(:state(disabled))) [part~='option'] {
    cursor: default;
  }

  /* User-invalid: a danger edge on the list. */
  :host(:state(user-invalid)) [part='listbox'] {
    border-color: var(--gs-listbox-border-color-invalid, var(--gs-color-danger-border));
  }

  :host(:state(disabled)) [part='listbox'] {
    border-color: var(--gs-listbox-fg-disabled, var(--gs-color-disabled-fg));
    background-color: var(--gs-listbox-bg-disabled, var(--gs-color-disabled-bg));
    color: var(--gs-listbox-fg-disabled, var(--gs-color-disabled-fg));
  }

  :host(:state(disabled)) [part~='option'],
  :host(:state(disabled)) [part='label'],
  :host(:state(disabled)) [part='hint'],
  :host(:state(disabled)) [part='group-label'] {
    color: var(--gs-listbox-fg-disabled, var(--gs-color-disabled-fg));
    cursor: default;
  }

  /* System colors are set only as token values (CLAUDE.md section 4). */
  @media (forced-colors: active) {
    :host {
      --gs-listbox-border-color: CanvasText;
      --gs-listbox-border-color-hover: CanvasText;
      --gs-listbox-option-bg-selected: Highlight;
      --gs-listbox-option-fg-selected: HighlightText;
      --gs-listbox-focus-ring-color: CanvasText;
      --gs-listbox-fg-disabled: GrayText;
      --gs-listbox-bg-readonly: Canvas;
      --gs-listbox-border-color-invalid: CanvasText;
      --gs-listbox-hint-fg: CanvasText;
      --gs-listbox-error-fg: CanvasText;
    }

    /* The active outline sits on a Highlight background when the option is also selected. */
    /* Drawn a ring's width further in, so it sits inside a selected option's Highlight
       background (contrast with Highlight) rather than at its edge against Canvas. */
    [part='listbox']:focus [part~='option-active'] {
      outline-offset: calc(-2 * var(--gs-listbox-focus-ring-width, var(--gs-focus-ring-width)));
    }
  }
`;var Ds=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function bp(s){let e=[];for(let t of s.children)if(t instanceof B)e.push(t);else if(t instanceof fe)for(let r of t.children)r instanceof B&&e.push(r);return e}function wt(s){let e=s.parentElement;return s.disabled||e instanceof fe&&e.disabled}function mp(s){s.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),s.dispatchEvent(new Event("change",{bubbles:!0}))}var vp=h`<span part="check" aria-hidden="true"
  ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
    <path d="M3.5 8.5l3 3 6-7" stroke-linecap="round" stroke-linejoin="round" /></svg
></span>`,Kt=class extends de(P(L(g))){static{this.styles=[he,Ec]}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}constructor(){super(),this.multiple=!1,this.activation="automatic",this.required=!1,this.activeOption=null,this.lastActiveIndex=-1,this.anchorOption=null,this.scrolledOption=null,this.typeAhead=new U,this.keptValue=null,this.handleOptionChange=e=>{let{option:t,selectedSet:r}=e.detail;if(r?this.keptValue=null:this.applyKeptValue(),r&&t.selected&&!this.multiple)for(let i of this.options)i!==t&&D.setSelectedness(i,!1);this.requestUpdate()},this.isOptionDisabled=e=>{let t=this.options[e];return t===void 0||wt(t)},this.pointerPressed=!1,this.handlePointerdown=()=>{this.pointerPressed=!0,setTimeout(()=>this.pointerPressed=!1)},this.handleFocus=()=>{this.pointerPressed||(this.activeIndex=this.initialActiveIndex(),this.requestUpdate())},this.handleKeydown=e=>{if(this.isDisabled||e.altKey)return;let{key:t,shiftKey:r}=e,i=e.ctrlKey||e.metaKey,o=this.options.length,n=this.activeIndex,a=this.multiple,c=this.readOnly,d=!a&&this.activation==="automatic"&&!c,p=-1;if(!i)switch(t){case"ArrowDown":p=hr(o,this.isOptionDisabled,n,1);break;case"ArrowUp":p=n<0?Rt(o,this.isOptionDisabled,"first"):hr(o,this.isOptionDisabled,n,-1);break;case"Home":p=Rt(o,this.isOptionDisabled,"first");break;case"End":p=Rt(o,this.isOptionDisabled,"last");break;case"PageDown":p=ur(o,this.isOptionDisabled,Math.max(n,0),1);break;case"PageUp":p=ur(o,this.isOptionDisabled,Math.max(n,0),-1);break}if(p>=0||!i&&/^(Arrow(Up|Down)|Home|End|Page(Up|Down))$/.test(t)){if(e.preventDefault(),p<0)return;if(a&&r&&(t==="ArrowDown"||t==="ArrowUp")){if(c)return;this.userChange(()=>{this.moveTo(p,!1),p!==n&&this.selectRange(p,p),this.anchorOption=this.options[p]})}else d?this.userChange(()=>this.moveTo(p,!0)):this.moveTo(p,!1);return}if(t===" "&&!i){if(e.preventDefault(),n<0||c)return;a?r?this.userChange(()=>this.selectRange(this.anchorIndex(),n)):this.userChange(()=>this.toggleOption(n)):this.userChange(()=>this.selectOnly(n));return}if(t==="Enter"&&!i&&!r){if(!a&&this.activation==="manual"&&n>=0&&!c){e.preventDefault(),this.userChange(()=>this.selectOnly(n));return}Pt(e,()=>{let b=this.form;b&&Ft(b)});return}if(a&&i&&r&&(t==="Home"||t==="End")){e.preventDefault();let b=Rt(o,this.isOptionDisabled,t==="Home"?"first":"last");if(b<0||n<0||c)return;this.userChange(()=>{this.selectRange(n,b),this.anchorOption=this.options[n],this.moveTo(b,!1)});return}if(a&&i&&!r&&t.toLowerCase()==="a"){if(e.preventDefault(),c)return;let b=this.options.filter(y=>!wt(y)),v=b.length>0&&b.every(y=>y.selected);this.userChange(()=>{for(let y of b)D.setSelectedness(y,!v)});return}if(U.isTypeAheadKey(e)){let b=this.typeAheadMatch(e);if(b<0)return;d?this.userChange(()=>this.moveTo(b,!0)):this.moveTo(b,!1)}},this.handleClick=e=>{if(this.isDisabled)return;let t=e.target.closest('[role="option"]');if(!t)return;let r=Number(t.id.replace("option-",""));this.isOptionDisabled(r)||(this.readOnly?this.moveTo(r,!1):this.multiple?e.shiftKey?this.userChange(()=>{this.selectRange(this.anchorIndex(),r),this.moveTo(r,!1)}):this.userChange(()=>{this.toggleOption(r),this.moveTo(r,!1)}):this.userChange(()=>this.moveTo(r,!0)))},this.handleChildrenChange=()=>{this.resetSelectedness(),this.requestUpdate()},this.addEventListener(we,this.handleOptionChange),this.addEventListener(Is,this.handleChildrenChange)}get options(){return bp(this)}get selectedOptions(){return this.options.filter(e=>e.selected)}get value(){return this.selectedOptions[0]?.value??""}set value(e){let t=String(e),r=this.options;for(let o of r)D.setSelectedness(o,!1);let i=r.find(o=>o.value===t);i&&D.setSelectedness(i,!0),this.keptValue=i?null:t,this.requestUpdate()}applyKeptValue(){if(this.keptValue===null)return!1;let e=this.options,t=e.find(r=>r.value===this.keptValue);if(!t)return!1;for(let r of e)D.setSelectedness(r,r===t);return this.keptValue=null,!0}selectAll(){if(this.multiple){this.keptValue=null;for(let e of this.options)wt(e)||D.setSelectedness(e,!0);this.requestUpdate()}}deselectAll(){this.keptValue=null;for(let e of this.options)D.setSelectedness(e,!1);this.requestUpdate()}get activeIndex(){return this.activeOption?this.options.indexOf(this.activeOption):-1}set activeIndex(e){this.activeOption=this.options[e]??null}get describedControl(){return this.listbox}get listbox(){return this.renderRoot?.querySelector('[part="listbox"]')??null}get validationSelect(){return this.renderRoot?.querySelector("select")??null}[E](){return this.listbox}resetSelectedness(){if(this.applyKeptValue()||this.multiple)return;let e=this.selectedOptions;for(let t of e.slice(0,-1))D.setSelectedness(t,!1)}initialActiveIndex(){let e=this.options,t=e.findIndex(r=>r.selected&&!wt(r));return t>=0?t:Rt(e.length,this.isOptionDisabled,"first")}moveTo(e,t){e<0||(this.activeIndex=e,t&&this.selectOnly(e),this.requestUpdate())}selectOnly(e){let t=this.options;if(!wt(t[e])){for(let[r,i]of t.entries())D.setSelectedness(i,r===e);this.anchorOption=t[e]}}selectRange(e,t){let r=this.options;for(let i=Math.min(e,t);i<=Math.max(e,t);i++)wt(r[i])||D.setSelectedness(r[i],!0)}toggleOption(e){let t=this.options[e];!t||wt(t)||(D.setSelectedness(t,!t.selected),t.selected&&(this.anchorOption=t))}anchorIndex(){let e=this.anchorOption?this.options.indexOf(this.anchorOption):-1;return e>=0?e:this.activeIndex}userChange(e){let t=this.options.map(r=>r.selected).join();e(),this.userValidity=!0,this.requestUpdate(),this.options.map(r=>r.selected).join()!==t&&(this.keptValue=null,this.performUpdate(),mp(this))}typeAheadMatch(e){let t=this.options;return this.typeAhead.type(e.key,t.map(r=>M(r)),this.activeIndex,this.isOptionDisabled)}disconnectedCallback(){super.disconnectedCallback(),this.typeAhead.reset()}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.resetSelectedness()}formResetCallback(){this.userValidity=!1,this.keptValue=null;for(let e of this.options)D.resetToDefault(e);this.resetSelectedness(),this.requestUpdate()}formStateRestoreCallback(e){let t=e instanceof FormData?e.getAll(this.name).map(String):typeof e=="string"?[e]:[],r=this.options;if(t.some(i=>r.some(o=>o.value===i))){this.keptValue=null;for(let i of r)D.setSelectedness(i,!1);for(let i of this.multiple?t:t.slice(0,1)){let o=r.find(n=>n.value===i);o&&D.setSelectedness(o,!0)}this.requestUpdate()}}formValue(){let e=this.selectedOptions;if(e.length===0)return{value:null};if(!this.multiple)return{value:e[0].value,state:e[0].value};if(!this.name)return{value:null};let t=new FormData;for(let r of e)t.append(this.name,r.value);return{value:t,state:t}}validationTarget(){let e=this.validationSelect;if(!e)return null;e.multiple=this.multiple,e.size=2,e.required=this.required,e.disabled=this.isDisabled;let t=this.options;for(let r=0;r<e.options.length;r++)e.options[r].selected=t[r]?.selected??!1;return e}validationAnchor(){return this.listbox??this}willUpdate(e){super.willUpdate(e),e.has("multiple")&&!this.multiple&&this.resetSelectedness(),this.keepActiveOption()}keepActiveOption(){let e=this.options,t=this.activeIndex;if(this.activeOption&&t<0&&(t=Math.min(this.lastActiveIndex,e.length-1),this.activeOption=e[t]??null),t>=0&&wt(e[t])){let r=hr(e.length,this.isOptionDisabled,t,1),i=r!==t?r:hr(e.length,this.isOptionDisabled,t,-1);t=i!==t?i:-1,this.activeOption=e[t]??null}this.lastActiveIndex=t}updated(e){super.updated(e);let t=this.listbox;if(this.isDisabled&&t&&this.shadowRoot?.activeElement===t&&t.blur(),this.activeOption!==this.scrolledOption){this.scrolledOption=this.activeOption;let r=this.activeIndex;r>=0&&Lt(this.renderRoot.querySelector(`#option-${r}`))}}renderOption(e,t){let r=wt(e),i=e.selected,o=["option",e===this.activeOption?"option-active":"",i?"option-selected":"",r?"option-disabled":""].filter(Boolean).join(" ");return h`<div
      part=${o}
      id="option-${t}"
      role="option"
      aria-selected=${i?"true":"false"}
      aria-disabled=${r?"true":u}
    >
      ${i?vp:u}<span>${M(e)}</span>
    </div>`}renderItems(){let e=[],t=0,r=0;for(let i of this.children)if(i instanceof B)e.push(this.renderOption(i,t++));else if(i instanceof fe){let o=`group-label-${r++}`,n=Array.from(i.children).filter(a=>a instanceof B);e.push(h`<div part="group" role="group" aria-labelledby=${o}>
            <div part="group-label" id=${o}>${i.label}</div>
            ${n.map(a=>this.renderOption(a,t++))}
          </div>`)}return e}render(){let e=this.isDisabled,t=this.hasLabel||!!this.label,r=this.activeIndex;return this.lastActiveIndex=r,h`<div part="base">
      <label part="label" id="label" ?hidden=${!t}
        ><slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot></label
      >
      <div
        part="listbox"
        role="listbox"
        tabindex=${e?u:"0"}
        aria-labelledby=${t?"label":u}
        aria-multiselectable=${this.multiple?"true":u}
        aria-activedescendant=${r>=0&&!e?`option-${r}`:u}
        aria-required=${this.required?"true":u}
        aria-disabled=${e?"true":u}
        @pointerdown=${this.handlePointerdown}
        @focus=${this.handleFocus}
        @keydown=${this.handleKeydown}
        @click=${this.handleClick}
      >
        ${this.renderItems()}
      </div>
      <div part="hint" ?hidden=${!this.hasHint}>
        <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
      </div>
      ${this.renderError()}
      <slot hidden @slotchange=${this.handleChildrenChange}></slot>
      <select hidden tabindex="-1" aria-hidden="true">
        ${this.options.map(i=>h`<option .value=${i.value}></option>`)}
      </select>
    </div>`}};Ds([l({type:Boolean,reflect:!0})],Kt.prototype,"multiple",void 0);Ds([l({reflect:!0,useDefault:!0})],Kt.prototype,"activation",void 0);Ds([l({type:Boolean,reflect:!0})],Kt.prototype,"required",void 0);Ds([l()],Kt.prototype,"label",void 0);Kt=Ds([f("gs-listbox")],Kt);var yp=new Intl.Collator(void 0,{sensitivity:"base",usage:"search"}),wp=/(?:^|[\s\-–—(),./&+])(?=\S)/g;function Ms(s,e){let t=e.trim();if(t==="")return!0;for(let r of s.matchAll(wp)){let i=r.index+r[0].length;if(yp.compare(s.slice(i,i+t.length),t)===0)return!0}return!1}var xp=m`
  :host {
    --_gap: var(--gs-combobox-gap, var(--gs-input-gap, var(--gs-space-2)));
    --_fg: var(--gs-combobox-fg, var(--gs-input-fg, var(--gs-color-text)));
    --_bg: var(--gs-combobox-bg, var(--gs-input-bg, var(--gs-color-surface)));
    --_bg-readonly: var(
      --gs-combobox-bg-readonly,
      var(--gs-input-bg-readonly, var(--gs-color-surface-raised))
    );
    --_bg-disabled: var(
      --gs-combobox-bg-disabled,
      var(--gs-input-bg-disabled, var(--gs-color-disabled-bg))
    );
    --_fg-disabled: var(
      --gs-combobox-fg-disabled,
      var(--gs-input-fg-disabled, var(--gs-color-disabled-fg))
    );
    --_placeholder-fg: var(
      --gs-combobox-placeholder-fg,
      var(--gs-input-placeholder-fg, var(--gs-color-text-subtle))
    );
    --_hint-fg: var(--gs-combobox-hint-fg, var(--gs-input-hint-fg, var(--gs-color-text-subtle)));
    --_error-fg: var(--gs-combobox-error-fg, var(--gs-input-error-fg, var(--gs-color-danger-icon)));
    --_border-width: var(
      --gs-combobox-border-width,
      var(--gs-input-border-width, var(--gs-border-width))
    );
    --_border-color: var(
      --gs-combobox-border-color,
      var(--gs-input-border-color, var(--gs-color-border))
    );
    --_border-color-hover: var(
      --gs-combobox-border-color-hover,
      var(--gs-input-border-color-hover, var(--gs-color-action-bg))
    );
    --_border-color-invalid: var(
      --gs-combobox-border-color-invalid,
      var(--gs-input-border-color-invalid, var(--gs-color-danger-border))
    );
    --_radius: var(--gs-combobox-radius, var(--gs-input-radius, var(--gs-radius-control)));
    /* The buttons inside the field (clear, show password, step) are 6px buttons until a theme
       sets the field's own radius; then they follow it. */
    --_button-radius: var(--gs-combobox-radius, var(--gs-input-radius, var(--gs-radius-button)));
    --_padding-inline: var(
      --gs-combobox-padding-inline,
      var(--gs-input-padding-inline, var(--gs-space-3))
    );
    --_padding-block: var(
      --gs-combobox-padding-block,
      var(--gs-input-padding-block, var(--gs-space-1))
    );
    /* Options and group labels keep the roomier padding; the field's height comes from
       --_control-min-size. */
    --_option-padding-block: var(
      --gs-combobox-padding-block,
      var(--gs-input-padding-block, var(--gs-space-2))
    );
    --_min-size: var(--gs-combobox-min-size, var(--gs-input-min-size, var(--gs-target-size-min)));
    --_control-min-size: var(
      --gs-combobox-min-size,
      var(--gs-input-min-size, var(--gs-size-control-min))
    );
    --_font-size: var(--gs-combobox-font-size, var(--gs-input-font-size, var(--gs-font-size-md)));
    --_icon-size: var(--gs-combobox-icon-size, var(--gs-input-icon-size, var(--gs-control-size)));
    --_button-bg-hover: var(
      --gs-combobox-button-bg-hover,
      var(--gs-input-button-bg-hover, var(--gs-color-surface-hover))
    );
    --_ring-color: var(
      --gs-combobox-focus-ring-color,
      var(--gs-input-focus-ring-color, var(--gs-focus-ring-color))
    );
    --_ring-width: var(
      --gs-combobox-focus-ring-width,
      var(--gs-input-focus-ring-width, var(--gs-focus-ring-width))
    );
    --_ring-offset: var(
      --gs-combobox-focus-ring-offset,
      var(--gs-input-focus-ring-offset, var(--gs-focus-ring-offset))
    );
    --_button-fg: var(--gs-combobox-button-fg, var(--gs-input-fg, var(--gs-color-text)));
  }
`,kp=m`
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
    --_gs-popup-motion-duration: var(
      --gs-combobox-motion-duration,
      var(--gs-motion-duration-short)
    );
    --_gs-popup-max-block-size: var(
      --gs-combobox-listbox-max-block-size,
      var(--gs-popup-max-block-size)
    );
    box-sizing: border-box;
    margin-block-start: var(--gs-combobox-listbox-offset, var(--gs-space-1));
    padding: var(--gs-combobox-listbox-padding, var(--gs-space-1));
    border-style: solid;
    border-width: var(--_border-width);
    border-color: var(--gs-combobox-listbox-border-color, var(--gs-color-border-subtle));
    border-radius: var(--gs-combobox-listbox-radius, var(--gs-radius-popup));
    background-color: var(--gs-combobox-listbox-bg, var(--gs-color-surface));
    color: var(--_fg);
    box-shadow: var(--gs-combobox-listbox-shadow, var(--gs-shadow-raised));
    font: inherit;
    letter-spacing: inherit;
  }

  [part='group-label'] {
    padding-block: var(--_option-padding-block);
    padding-inline: var(--_padding-inline);
    color: var(--gs-combobox-group-label-fg, var(--gs-color-text-subtle));
    font-size: var(--gs-font-size-sm);
    font-weight: var(--gs-font-weight-strong);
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

  /* The active option: a solid highlight in the action colors, 3:1 or more against the list. */
  [part~='option-active'] {
    background-color: var(--gs-combobox-option-bg-active, var(--gs-color-action-bg));
    color: var(--gs-combobox-option-fg-active, var(--gs-color-action-fg));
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
      --gs-combobox-option-bg-active: Highlight;
      --gs-combobox-option-fg-active: HighlightText;
      --gs-combobox-listbox-border-color: CanvasText;
      --gs-combobox-listbox-shadow: none;
    }

    /* Set directly, not through a token (CLAUDE.md 5, forced colors row). */
    [part='listbox'] {
      box-shadow: none;
    }
  }
`,$c=[xp,et,kp];var xt=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function Cn(s){s.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}function Ac(s){s.dispatchEvent(new Event("change",{bubbles:!0}))}function _p(s,e){s.dispatchEvent(new CustomEvent("gs-select",{detail:{option:e},bubbles:!0,composed:!0}))}var Cp=Symbol("gesso.combobox.statusTick"),zp=1e3;function Sp(s){return s==="both"||s==="none"?s:"list"}var zn=new Intl.Collator(void 0,{sensitivity:"base",usage:"search"});function Wt(s){let e=s.parentElement;return s.disabled||e instanceof fe&&e.disabled}function Tp(s){let e=[];for(let t of s.children)if(t instanceof B)e.push(t);else if(t instanceof fe)for(let r of t.children)r instanceof B&&e.push(r);return e}var De=class extends I(Nt(L(g))){static{this.styles=[Re,...$c]}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}get completion(){return this.completionValue}set completion(e){let t=this.completionValue;this.completionValue=Sp(e),this.requestUpdate("completion",t)}resultsText(e){return this.resultsFormatter?this.resultsFormatter(e):this.localize.term("suggestions",e)}get value(){return this.dirty?this.valueValue:this.defaultValue}set value(e){let t=this.value;this.valueValue=e==null?"":String(e),this.dirty=!0,this.typed=null,this.requestUpdate("value",t)}get options(){return Tp(this)}get selectedOption(){let e=this.value;if(e==="")return null;let t=this.acceptedOption;return t&&t.isConnected&&M(t)===e?t:this.options.find(r=>!Wt(r)&&M(r)===e)??null}get matchingOptions(){let e=this.options,t=this.typed??this.value;if(this.completion==="none"||this.filter===null||t==="")return e;let r=this.filter??Ms;return e.filter(i=>r(M(i),t))}[E](){return this.fieldInput}show(){!this.isDisabled&&!this.readOnly&&super.show()}toggle(e){return this.isDisabled||this.readOnly?!1:super.toggle(e)}select(){this.fieldInput?.select()}formValue(){let e=this.value;return{value:this.selectedOption?.value??e,state:e}}validationTarget(){let e=this.fieldInput;return e?(e.value!==this.value&&(e.value=this.value),e.required=this.required,e.readOnly=this.readOnly,e.disabled=this.isDisabled,e):null}syncFormState(){super.syncFormState();let e=this.fieldInput;if(!this.restrict||!e||this.isDisabled||this.readOnly||!this.internals.validity.valid)return;let t=this.value.trim();if(t==="")return;this.options.some(i=>!Wt(i)&&zn.compare(M(i),t)===0)||this.internals.setValidity({badInput:!0},this.restrictMessage??this.localize.term("chooseFromList"),e)}formResetCallback(){super.formResetCallback(),this.dirty=!1,this.valueValue="",this.acceptedOption=null,this.activeOption=null,this.typed=null,this.open=!1,this.setStatus(""),this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&(this.value=e)}constructor(){super(),this.completionValue="list",this.autoSelect=!1,this.restrict=!1,this.defaultValue="",this.filter=void 0,this.localize=new C(this),this.activeOption=null,this.acceptedOption=null,this.typed=null,this.autoActive=!1,this.committedValue="",this.composing=!1,this.statusText="",this.valueValue="",this.dirty=!1,this.handleInput=e=>{let t=e.target;if(this.valueValue=t.value,this.dirty=!0,this.typed=t.value,this.acceptedOption=null,this.setStatus(""),this.composing){this.requestUpdate("value");return}this.afterTyping(e)},this.handleCompositionStart=()=>{this.composing=!0},this.handleCompositionEnd=()=>{this.composing=!1,this.afterTyping(null)},this.handleKeydown=e=>{if(this.composing||e.isComposing||this.isDisabled)return;let{key:t,altKey:r}=e,i=e.ctrlKey||e.metaKey;if((t==="ArrowDown"||t==="ArrowUp")&&!i){if(this.readOnly)return;if(e.preventDefault(),r){if(t==="ArrowDown"){this.userOpen();return}this.setActive(null),this.userClose();return}if(!this.userOpen())return;this.setActive(this.step(t==="ArrowDown"?1:-1));return}if(t==="Enter"&&!i&&!r){if(this.open&&this.activeOption){e.preventDefault(),this.accept(this.activeOption);return}if(this.open){e.preventDefault(),this.setActive(null),this.userClose();return}if(e.repeat)return;this.commitText(),this.handleFieldEnter(e);return}if(t==="Escape"){if(this.open){e.preventDefault(),e.stopPropagation(),this.setActive(null),this.dropCompletion(),this.userClose();return}this.value!==""&&!this.readOnly&&(e.preventDefault(),this.clearText());return}this.activeOption&&!this.autoActive&&(t.length===1||/^(ArrowLeft|ArrowRight|Home|End|Backspace|Delete)$/.test(t))&&this.setActive(null)},this.handleFocusIn=()=>{this.hasFocusInside||(this.hasFocusInside=!0,this.committedValue=this.value)},this.hasFocusInside=!1,this.handleFocusOut=e=>{let t=e.relatedTarget;if(t&&(t===this||this.contains(t)||this.shadowRoot?.contains(t)))return;this.hasFocusInside=!1,clearTimeout(this.statusTimer);let r=this.activeOption;if(this.open&&r&&this.autoSelecting&&this.autoActive){this.accept(r,!0);return}if(this.setActive(null),this.userClose(!0),this.restrict&&this.value.trim()!==""){let i=this.options.find(o=>!Wt(o)&&zn.compare(M(o),this.value.trim())===0);if(i&&M(i)!==this.value){this.accept(i,!0);return}}this.commitText()},this.handleListboxPointerdown=e=>{e.preventDefault()},this.handleListboxClick=e=>{let t=e.target.closest('[role="option"]');if(!t)return;let r=this.options[Number(t.id.replace("option-",""))];r&&!Wt(r)&&this.accept(r)},this.handleButtonClick=()=>{this.isDisabled||this.readOnly||(this.fieldInput?.focus(),this.open?(this.setActive(null),this.userClose()):(this.typed=this.selectedOption?"":this.typed,this.userOpen()))},this.handleChildrenChange=()=>{this.requestUpdate(),!(!this.hasFocusInside||this.typed===null||this.typed===""||this.composing)&&(this.matchingOptions.length===0?this.open&&(this.setActive(null),this.userClose()):!this.open&&this.userOpen()&&this.autoSelecting&&this.setActive(this.navigable[0]??null,!0),this.scheduleStatus())},this.addEventListener("focusin",this.handleFocusIn),this.addEventListener("focusout",this.handleFocusOut),this.addEventListener(we,this.handleChildrenChange),this.addEventListener(Is,this.handleChildrenChange)}connectedCallback(){customElements.upgrade(this),super.connectedCallback()}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.statusTimer)}[O](){return{keeps:({event:e,step:t})=>{if(e.key==="ArrowUp"||e.key==="ArrowDown")return!0;let r=this.fieldInput;return t===0||r!==null&&!Mr(r,t)}}}get navigable(){return this.matchingOptions.filter(e=>!Wt(e))}setActive(e,t=!1){this.activeOption=e,this.autoActive=e!==null&&t,this.requestUpdate()}get autoSelecting(){return this.completion==="both"||this.completion==="list"&&this.autoSelect}userOpen(){return this.isDisabled||this.readOnly||this.matchingOptions.length===0?!1:this.open?!0:this.requestOpen(!0)}userClose(e=!1,t){return this.open?this.requestOpen(!1,!e,t):(t?.(),!0)}setStatus(e){clearTimeout(this.statusTimer),this.statusText="",this.requestUpdate(),e!==""&&requestAnimationFrame(()=>{this.statusText=e,this.requestUpdate()})}scheduleStatus(){clearTimeout(this.statusTimer),this.statusTimer=setTimeout(()=>{!this.matches(":focus-within")||this.completion==="none"||!this.open&&(this.value===""||this.matchingOptions.length>0)||this.setStatus(this.resultsText(this.navigable.length))},zp)}[Cp](){clearTimeout(this.statusTimer),(this.open||this.value!==""&&this.matchingOptions.length===0)&&(this.statusText=this.resultsText(this.navigable.length),this.requestUpdate())}accept(e,t=!1){Wt(e)||this.userClose(t,()=>{let r=M(e),i=r!==this.value;this.valueValue=r,this.dirty=!0,this.typed=null,this.acceptedOption=e,this.activeOption=null,this.autoActive=!1,this.userValidity=!0,this.requestUpdate(),this.performUpdate();let o=this.fieldInput;o&&this.shadowRoot?.activeElement===o&&o.setSelectionRange(r.length,r.length),i&&Cn(this),(i||this.committedValue!==r)&&(this.committedValue=r,Ac(this)),_p(this,e)})}commitText(){this.value!==this.committedValue&&(this.committedValue=this.value,this.userValidity=!0,this.requestUpdate(),Ac(this))}afterTyping(e){let t=this.fieldInput;if(!t)return;let r=t.value;if(this.requestUpdate("value"),r===""||this.readOnly){this.setActive(null),this.userClose(),this.scheduleStatus();return}let i=this.navigable[0]??null;this.matchingOptions.length===0?(this.setActive(null),this.userClose()):this.userOpen()&&this.autoSelecting?this.setActive(i,!0):this.setActive(null);let o=e===null||(e.inputType??"").startsWith("insert"),n=t.selectionStart===r.length&&t.selectionEnd===r.length;if(this.completion==="both"&&this.open&&i&&o&&n){let a=M(i);if(a.length>r.length&&zn.compare(a.slice(0,r.length),r)===0){let c=r+a.slice(r.length);t.value=c,t.setSelectionRange(r.length,c.length,"backward"),this.valueValue=c,this.requestUpdate("value")}}this.scheduleStatus()}step(e){let t=this.navigable;if(t.length===0)return null;let r=this.activeOption?t.indexOf(this.activeOption):-1;return r<0?e===1?t[0]:t[t.length-1]:t[(r+e+t.length)%t.length]}dropCompletion(){let e=this.fieldInput;!e||this.completion!=="both"||this.typed===null||e.value!==this.typed&&(e.value=this.typed,this.valueValue=this.typed,this.requestUpdate("value"),Cn(this))}clearText(){this.valueValue="",this.dirty=!0,this.typed=null,this.acceptedOption=null;let e=this.fieldInput;e&&(e.value=""),this.requestUpdate("value"),Cn(this),this.commitText()}willUpdate(e){super.willUpdate(e),this.open&&(this.isDisabled||this.readOnly)&&(this.open=!1);let t=this.activeOption;t&&(!this.open||Wt(t)||!this.matchingOptions.includes(t))&&(this.activeOption=null)}updated(e){super.updated(e),this.syncPopover();let t=this.activeOption;t&&this.open&&Lt(this.renderRoot.querySelector(`#option-${this.options.indexOf(t)}`))}syncPopover(){let e=this.renderRoot.querySelector('[part="listbox"]'),t=this.renderRoot.querySelector('[part="field"]');!e||!t||(this.open&&this.isConnected?Oe(e,t):ye(e))}renderOption(e,t){let r=e===this.activeOption,i=Wt(e),o=["option",r?"option-active":"",i?"option-disabled":""].filter(Boolean).join(" ");return h`<div
      part=${o}
      id="option-${t}"
      role="option"
      aria-selected=${r?"true":"false"}
      aria-disabled=${i?"true":u}
    >
      ${M(e)}
    </div>`}renderItems(){let e=this.options,t=new Set(this.matchingOptions),r=[],i=0;for(let o of this.children)if(o instanceof B)t.has(o)&&r.push(this.renderOption(o,e.indexOf(o)));else if(o instanceof fe){let n=`group-label-${i++}`,a=[...o.children].filter(c=>c instanceof B&&t.has(c));if(a.length===0)continue;r.push(h`<div part="group" role="group" aria-labelledby=${n}>
            <div part="group-label" id=${n}>${o.label}</div>
            ${a.map(c=>this.renderOption(c,e.indexOf(c)))}
          </div>`)}return r}render(){let e=this.isDisabled,t=this.hasLabel||!!this.label,r=this.open&&this.activeOption?this.options.indexOf(this.activeOption):-1;return h`<div part="base">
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
          aria-activedescendant=${r>=0?`option-${r}`:u}
          .value=${R(this.value)}
          ?disabled=${e}
          ?readonly=${this.readOnly}
          ?required=${this.required}
          placeholder=${this.placeholder||u}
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
          aria-label=${this.buttonLabel||u}
          aria-labelledby=${!this.buttonLabel&&t?"label":u}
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
        aria-labelledby=${t?"label":u}
        @pointerdown=${this.handleListboxPointerdown}
        @click=${this.handleListboxClick}
      >
        ${this.renderItems()}
      </div>
      <div part="status" role="status">${this.statusText}</div>
      <slot hidden @slotchange=${this.handleChildrenChange}></slot>
    </div>`}};xt([l({reflect:!0,useDefault:!0})],De.prototype,"completion",null);xt([l({type:Boolean,reflect:!0,attribute:"auto-select"})],De.prototype,"autoSelect",void 0);xt([l({type:Boolean,reflect:!0})],De.prototype,"restrict",void 0);xt([l({attribute:"restrict-message"})],De.prototype,"restrictMessage",void 0);xt([l({attribute:"button-label"})],De.prototype,"buttonLabel",void 0);xt([l({attribute:"value",converter:Ae,reflect:!0})],De.prototype,"defaultValue",void 0);xt([l({attribute:!1})],De.prototype,"filter",void 0);xt([l({attribute:!1})],De.prototype,"resultsFormatter",void 0);De=xt([f("gs-combobox")],De);var Oc=m`
  :host {
    display: block;
    --_mt-fg: var(--gs-table-fg, var(--gs-color-text));
    --_mt-bg: var(--gs-table-bg, var(--gs-color-surface));
    --_mt-header-fg: var(--gs-table-header-fg, var(--gs-color-text));
    --_mt-header-bg: var(--gs-table-header-bg, var(--gs-color-surface-raised));
    --_mt-stripe-bg: var(--gs-table-stripe-bg, var(--gs-color-surface-raised));
    --_mt-caption-fg: var(--gs-table-caption-fg, var(--gs-color-text));
    --_mt-border-color: var(--gs-table-border-color, var(--gs-color-border-subtle));
    --_mt-border-width: var(--gs-table-border-width, var(--gs-border-width));
    --_mt-pad-block: var(--gs-table-cell-padding-block, var(--gs-space-2));
    --_mt-pad-inline: var(--gs-table-cell-padding-inline, var(--gs-space-3));
    --_mt-icon-size: var(--gs-table-sort-icon-size, var(--gs-control-size));
    --_mt-ring-color: var(--gs-table-focus-ring-color, var(--gs-focus-ring-color));
    --_mt-ring-width: var(--gs-table-focus-ring-width, var(--gs-focus-ring-width));
    --_mt-ring-offset: var(--gs-table-focus-ring-offset, var(--gs-focus-ring-offset));
    --_mt-target: var(--gs-target-size-min);
  }

  :host([compact]) {
    --_mt-pad-block: var(--gs-table-cell-padding-block, var(--gs-space-1));
    --_mt-pad-inline: var(--gs-table-cell-padding-inline, var(--gs-space-2));
  }

  :host([hidden]) {
    display: none;
  }

  /* The scroll container (decision H). A ring while it is a Tab stop and has keyboard focus. */
  [part='scroller'] {
    overflow: auto;
    border-radius: var(--gs-table-radius, var(--gs-radius-control));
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
    max-block-size: var(--gs-table-max-block-size, var(--gs-size-table));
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
      --gs-table-border-color: CanvasText;
      --gs-table-header-bg: Canvas;
      --gs-table-header-fg: CanvasText;
      --gs-table-stripe-bg: Canvas;
      --gs-table-focus-ring-color: Highlight;
    }
  }
`,Rc=m`
  :where(gs-table > table) {
    inline-size: 100%;
    border-collapse: collapse;
    color: var(--_mt-fg);
    background-color: var(--_mt-bg);
    font: inherit;
  }

  :where(gs-table > table > caption) {
    padding-block: var(--_mt-pad-block);
    color: var(--_mt-caption-fg);
    font-weight: var(--gs-font-weight-strong);
    text-align: start;
  }

  :where(gs-table > table) :where(th, td) {
    padding-block: var(--_mt-pad-block);
    padding-inline: var(--_mt-pad-inline);
    border-block-end: var(--_mt-border-width) solid var(--_mt-border-color);
    text-align: start;
    vertical-align: top;
  }

  :where(gs-table > table > thead) :where(th) {
    color: var(--_mt-header-fg);
    background-color: var(--_mt-header-bg);
    font-weight: var(--gs-font-weight-strong);
    vertical-align: bottom;
  }

  :where(gs-table[striped] > table > tbody > tr:nth-child(even)) {
    background-color: var(--_mt-stripe-bg);
  }

  /* sticky-header: the header cells stick to the top of the scroll container (decision I). */
  :where(gs-table[sticky-header] > table > thead) :where(th) {
    position: sticky;
    inset-block-start: var(--gs-space-0);
    z-index: 1;
  }

  /* A sortable header: the button fills the cell, so the whole header is the target (APG). */
  :where(gs-table > table) :where(th[data-sort]) {
    padding: var(--gs-space-0);
  }

  :where(gs-table .gs-table-sort) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--gs-space-2);
    box-sizing: border-box;
    inline-size: 100%;
    min-block-size: var(--_mt-target);
    margin: var(--gs-space-0);
    padding-block: var(--_mt-pad-block);
    padding-inline: var(--_mt-pad-inline);
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }

  :where(gs-table .gs-table-sort:focus-visible) {
    outline-style: solid;
    outline-width: var(--_mt-ring-width);
    outline-color: var(--_mt-ring-color);
    outline-offset: calc(-1 * var(--_mt-ring-width));
  }

  :where(gs-table .gs-table-sort:focus:not(:focus-visible)) {
    outline-style: none;
  }

  @media (hover: hover) {
    :where(gs-table .gs-table-sort:hover) {
      text-decoration: underline;
      text-underline-offset: var(--gs-space-1);
    }
  }

  :where(gs-table .gs-table-sort-icon) {
    display: inline-flex;
    flex: none;
  }

  :where(gs-table .gs-table-sort-icon svg) {
    display: block;
    inline-size: var(--_mt-icon-size);
    block-size: var(--_mt-icon-size);
  }

  /* Unsorted columns: the two-chevron shape (decision C); a subtler color is extra, not the cue. */
  :where(gs-table .gs-table-sort-icon[data-state='none']) {
    color: var(--gs-color-text-subtle);
  }

  @media (forced-colors: active) {
    :where(gs-table .gs-table-sort-icon[data-state='none']) {
      color: inherit;
    }
  }
`;var Ps=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Ep={ascending:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V3"/><path d="M4 7l4-4 4 4"/></svg>',descending:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v10"/><path d="M4 9l4 4 4-4"/></svg>',none:'<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 6l3-3 3 3"/><path d="M5 10l3 3 3-3"/></svg>'},Lc=new WeakSet,Gi=null;function $p(s){(s instanceof Document||s instanceof ShadowRoot)&&(Lc.has(s)||(Lc.add(s),Gi||(Gi=new CSSStyleSheet,Gi.replaceSync(Rc.cssText)),s.adoptedStyleSheets=[...s.adoptedStyleSheets,Gi]))}var Ic=new Set;function Sn(s,e){Ic.has(s)||(Ic.add(s),console.warn(e))}function Dc(s){let e=s.tHead;return e&&e.rows.length>0?e.rows[e.rows.length-1]:s.rows[0]??null}function Ap(s){return s?(s.dataset.sortValue??s.textContent??"").trim():""}function Op(s){let e=s.replace(/[\s,_'\u2019\u00a0\u202f]/g,"");if(e==="")return null;let t=Number(e);return Number.isNaN(t)?null:t}function Mc(s,e,t){return s.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:e==="gs-before-sort"}))}function Pc(){let s=document.activeElement;for(;s?.shadowRoot?.activeElement;)s=s.shadowRoot.activeElement;return s}var Yt=class extends g{static{this.styles=Oc}get sortColumn(){return this.sortedColumn}get sortDirection(){return this.sortedDirection}get table(){return this.querySelector(":scope > table")}sort(e,t="ascending"){this.sortTouched=!0,this.sortedColumn=e,this.sortedDirection=t,this.sortRows(e,t),this.syncHeaders()}clearSort(){this.sortTouched=!0,this.sortedColumn=-1,this.sortedDirection="none",this.syncHeaders()}get language(){return this.table?.closest("[lang]")?.getAttribute("lang")||void 0}sortRows(e,t){let r=this.table;if(!r)return;let o=Dc(r)?.cells[e]?.getAttribute("data-sort")==="number",n=new Intl.Collator(this.language,{numeric:!0,sensitivity:"base"}),a=t==="ascending"?1:-1,c=Pc();for(let d of r.tBodies){let p=[...d.rows];if(p.some(z=>[...z.cells].some(_=>_.rowSpan>1))){Sn("rowspan","gs-table: a <tbody> with a cell spanning rows (rowspan) is not sorted.");continue}let b=p.map(z=>{let _=Ap(z.cells[e]);return{row:z,value:_,number:o?Op(_):null}}),v=z=>o?z.number===null:z.value==="",y=[...b].sort((z,_)=>{let $=v(z),G=v(_);return $||G?$===G?0:$?1:-1:(o?z.number-_.number:n.compare(z.value,_.value))*a});if(y.every((z,_)=>z.row===p[_]))continue;let x=d;for(let{row:z}of y)typeof x.moveBefore=="function"?x.moveBefore(z,null):d.append(z)}c instanceof HTMLElement&&c.isConnected&&Pc()!==c&&c.focus({preventScroll:!0})}announce(e){this.statusText="",this.requestUpdate(),requestAnimationFrame(()=>{this.statusText=e,this.requestUpdate()})}get sortableHeaders(){let e=this.table?Dc(this.table):null;return e?[...e.cells].filter(t=>t.localName==="th"&&t.hasAttribute("data-sort")):[]}get scroller(){return this.renderRoot?.querySelector('[part="scroller"]')??null}constructor(){super(),this.striped=!1,this.compact=!1,this.stickyHeader=!1,this.localize=new C(this),this.sortedColumn=-1,this.sortedDirection="none",this.sortTouched=!1,this.watchedTable=null,this.mutationObserver=new MutationObserver(()=>this.syncTable()),this.resizeObserver=typeof ResizeObserver>"u"?null:new ResizeObserver(()=>this.syncScroller()),this.statusText="",this.handleClick=e=>{let t=e.target.closest?.("button.gs-table-sort");if(!t)return;let r=t.parentElement;if(!r||!this.sortableHeaders.includes(r))return;let i=r.cellIndex,o=this.sortedColumn===i&&this.sortedDirection==="ascending"?"descending":"ascending",n={column:i,header:r,direction:o};if(!Mc(this,"gs-before-sort",n))return;this.sort(i,o),Mc(this,"gs-sort",n);let a=r.textContent?.trim()??"";this.announce(this.sortFormatter?this.sortFormatter(a,o):this.localize.term("sortedBy",a,o))},this.handleSlotChange=()=>{this.syncTable()},this.addEventListener("click",this.handleClick)}connectedCallback(){super.connectedCallback(),$p(this.getRootNode()),this.hasUpdated&&this.syncTable()}disconnectedCallback(){super.disconnectedCallback(),this.mutationObserver.disconnect(),this.resizeObserver?.disconnect(),this.watchedTable=null}firstUpdated(){this.syncTable()}syncTable(){let e=this.table;if(e!==this.watchedTable){this.mutationObserver.disconnect(),this.resizeObserver?.disconnect(),this.watchedTable=e,e&&(this.mutationObserver.observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["data-sort"]}),this.resizeObserver?.observe(e));let t=this.scroller;t&&this.resizeObserver?.observe(t)}e?!e.caption&&!e.hasAttribute("aria-label")&&!e.hasAttribute("aria-labelledby")&&Sn("no-name","gs-table: give the table a <caption> (or aria-label / aria-labelledby) so it has a name."):Sn("no-table","gs-table: put one native <table> inside <gs-table>."),this.readMarkupSort(),this.syncHeaders(),this.syncScroller()}readMarkupSort(){if(this.sortTouched)return;let e=this.sortableHeaders.find(t=>["ascending","descending"].includes(t.getAttribute("aria-sort")??""));e&&(this.sortedColumn=e.cellIndex,this.sortedDirection=e.getAttribute("aria-sort"))}syncHeaders(){for(let e of this.sortableHeaders){let t=e.querySelector(":scope > button.gs-table-sort");if(!t){t=document.createElement("button"),t.type="button",t.className="gs-table-sort",t.append(...e.childNodes);let n=document.createElement("span");n.className="gs-table-sort-icon",n.setAttribute("aria-hidden","true"),t.append(n),e.append(t)}let r=e.cellIndex===this.sortedColumn&&this.sortedDirection!=="none",i=r?this.sortedDirection:"none",o=t.querySelector(":scope > .gs-table-sort-icon");o&&o.dataset.state!==i&&(o.dataset.state=i,o.innerHTML=Ep[i]),r?e.getAttribute("aria-sort")!==i&&e.setAttribute("aria-sort",i):e.hasAttribute("aria-sort")&&e.removeAttribute("aria-sort")}}syncScroller(){let e=this.scroller;if(!e)return;let t=this.table;if(!Bt(e,t?[t]:[])||!t){e.removeAttribute("role"),e.ariaLabel=null,e.ariaLabelledByElements=null;return}e.setAttribute("role","region");let i=t.caption;if(i){e.ariaLabel=null;let d=e.ariaLabelledByElements??[];(d.length!==1||d[0]!==i)&&(e.ariaLabelledByElements=[i]);return}let o=t.getAttribute("aria-label");if(o){e.ariaLabelledByElements=null,e.ariaLabel=o;return}let n=t.getRootNode(),c=(t.getAttribute("aria-labelledby")??"").split(/\s+/).filter(Boolean).map(d=>n.getElementById(d)).filter(d=>d!==null);e.ariaLabel=null,e.ariaLabelledByElements=c.length?c:null}render(){return h`<div part="scroller"><slot @slotchange=${this.handleSlotChange}></slot></div>
      <div part="status" role="status">${this.statusText}</div>`}};Ps([l({type:Boolean,reflect:!0})],Yt.prototype,"striped",void 0);Ps([l({type:Boolean,reflect:!0})],Yt.prototype,"compact",void 0);Ps([l({type:Boolean,reflect:!0,attribute:"sticky-header"})],Yt.prototype,"stickyHeader",void 0);Ps([l({attribute:!1})],Yt.prototype,"sortFormatter",void 0);Yt=Ps([f("gs-table")],Yt);var Fc=m`
  :host {
    display: block;
    color: var(--gs-tree-fg, var(--gs-color-text));
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: block;
  }
`,Nc=m`
  :host {
    display: block;
    --_indent: var(--gs-tree-indent, var(--gs-space-6));
    --_fg: var(--gs-tree-fg, var(--gs-color-text));
    --_bg-hover: var(--gs-tree-bg-hover, var(--gs-color-surface-hover));
    --_bg-selected: var(--gs-tree-bg-selected, var(--gs-color-action-bg));
    --_fg-selected: var(--gs-tree-fg-selected, var(--gs-color-action-fg));
    --_fg-disabled: var(--gs-tree-fg-disabled, var(--gs-color-disabled-fg));
    --_chevron-size: var(--gs-tree-chevron-size, var(--gs-control-size));
    --_radius: var(--gs-tree-radius, var(--gs-radius-control));
    --_ring-color: var(--gs-tree-focus-ring-color, var(--gs-focus-ring-color));
    --_ring-width: var(--gs-tree-focus-ring-width, var(--gs-focus-ring-width));
    --_ring-offset: var(--gs-tree-focus-ring-offset, var(--gs-focus-ring-offset));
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
    gap: var(--gs-space-1);
    box-sizing: border-box;
    min-block-size: var(--gs-tree-item-min-size, var(--gs-target-size-min));
    padding-block: var(--gs-tree-item-padding-block, var(--gs-space-1));
    padding-inline-end: var(--gs-tree-item-padding-inline, var(--gs-space-2));
    padding-inline-start: calc(
      var(--gs-tree-item-padding-inline, var(--gs-space-2)) + var(--_indent) * var(--_depth, 0)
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
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  :host(:dir(rtl)) [part='chevron'] {
    transform: scaleX(-1);
  }

  :host([open]) [part='chevron'] {
    transform: rotate(90deg);
  }

  [part='label'] {
    min-inline-size: var(--gs-space-0);
    overflow-wrap: anywhere;
  }

  [part='busy'] {
    display: inline-flex;
    flex: none;
    inline-size: var(--_chevron-size);
    block-size: var(--_chevron-size);
    color: var(--gs-color-text-subtle);
  }

  @media (hover: hover) {
    [part='row']:hover {
      background-color: var(--_bg-hover);
    }
  }

  /* Selected, only while the tree has selection (the item's selectable state): a solid
     highlight in the action colors, 3:1 or more against the tree. */
  :host(:state(selectable)[selected]) [part='row'] {
    background-color: var(--_bg-selected);
    color: var(--_fg-selected);
  }

  /* Keyboard focus: an outline on the row only, not around the item's open subtree. */
  :host(:focus-visible) [part='row'] {
    outline-style: solid;
    outline-width: var(--_ring-width);
    outline-color: var(--_ring-color);
    outline-offset: calc(-1 * var(--_ring-width));
  }

  /* On a selected row the ring is the row's text color: the focus color would match the fill. */
  :host(:state(selectable)[selected]:focus-visible) [part='row'] {
    outline-color: var(--_fg-selected);
  }

  :host([disabled]) [part='row'] {
    color: var(--_fg-disabled);
    cursor: default;
  }

  /* System colors are set only as token values (CLAUDE.md section 4). */
  @media (forced-colors: active) {
    :host {
      --gs-tree-bg-selected: Highlight;
      --gs-tree-fg-selected: HighlightText;
      --gs-tree-focus-ring-color: CanvasText;
      --gs-tree-fg-disabled: GrayText;
    }

    /* Chromium paints its text backplate (Canvas) behind the selected row's HighlightText,
       hiding the label; the row's colors are already system colors, so opt the row out. */
    :host(:state(selectable)[selected]) [part='row'] {
      forced-color-adjust: none;
    }
  }
`;var Fs=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},es;function Rp(s){s.role="treeitem"}var Tn=Symbol("gesso.treeItemState"),kr=Symbol("gesso.treeItemRequestOpen"),En="gs-internal-tree-item-select";function Lp(s){s.dispatchEvent(new Event(En,{bubbles:!0}))}var ee=class extends I(g){static{es=this}static{this.styles=Nc}static{this.shadowRootOptions={...g.shadowRootOptions,slotAssignment:"manual"}}[Tn](e){let t=this.internals,r=String(e.level),i=String(e.posInSet),o=String(e.setSize);t.ariaLevel!==r&&(t.ariaLevel=r),t.ariaPosInSet!==i&&(t.ariaPosInSet=i),t.ariaSetSize!==o&&(t.ariaSetSize=o),this.selectable!==e.selectable&&(this.selectable=e.selectable,e.selectable?t.states.add("selectable"):t.states.delete("selectable"),this.requestUpdate()),this.depth!==e.level-1&&(this.depth=e.level-1,this.requestUpdate())}constructor(){super(),this.selected=!1,this.disabled=!1,this.branch=!1,this.busy=!1,this.internals=this.attachInternals(),this.selectable=!1,this.depth=0,this.observer=new MutationObserver(()=>{this.assignSlots(),this.requestUpdate()}),this.focusInsideClosing=!1,Rp(this.internals)}[kr](e){return this.isParent?this.requestOpen(e):!1}get labelText(){return[...this.childNodes].filter(e=>!(e instanceof es)).map(e=>e.textContent??"").join("").replace(/\s+/g," ").trim()}get items(){return[...this.children].filter(e=>e instanceof es)}get level(){let e=1;for(let t=this.parentElement;t instanceof es;t=t.parentElement)e++;return e}get isParent(){return this.branch||this.items.length>0}assignSlots(){let e=this.shadowRoot;if(!e)return;let t=e.querySelector('slot[name="label"]'),r=e.querySelector('slot[name="items"]'),i=[...this.childNodes];t?.assign(...i.filter(o=>o instanceof Text||o instanceof Element&&!(o instanceof es))),r?.assign(...this.items)}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}willUpdate(e){if(super.willUpdate(e),e.has("open")&&!this.open&&e.get("open")===!0){let t=document.activeElement;this.focusInsideClosing=t!==null&&t!==this&&this.contains(t)}}updated(e){super.updated(e),this.assignSlots();let t=this.internals;t.ariaExpanded=this.isParent?String(this.open):null,t.ariaSelected=this.selectable?String(this.selected):null,t.ariaDisabled=this.disabled?"true":null,t.ariaBusy=this.busy?"true":null,e.has("selected")&&this.selected&&e.get("selected")===!1&&Lp(this),this.focusInsideClosing&&(this.focusInsideClosing=!1,this.focus())}render(){let e=this.isParent;return h`<div part="row" style="--_depth: ${this.depth}">
        ${e?h`<span part="chevron" aria-hidden="true"
                ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M6 4l4 4-4 4" stroke-linecap="round" stroke-linejoin="round" /></svg
              ></span>`:h`<span part="spacer" aria-hidden="true"></span>`}
        <span part="label"><slot name="label"></slot></span>
        ${this.busy?h`<span part="busy" aria-hidden="true"
                ><svg viewBox="0 0 16 16" fill="currentColor">
                  <circle cx="3" cy="8" r="1.5" />
                  <circle cx="8" cy="8" r="1.5" />
                  <circle cx="13" cy="8" r="1.5" /></svg
              ></span>`:u}
      </div>
      ${e?h`<div part="group" role="group" ?hidden=${!this.open}>
              <slot name="items"></slot>
            </div>`:u}`}};Fs([l({type:Boolean,reflect:!0})],ee.prototype,"selected",void 0);Fs([l({type:Boolean,reflect:!0})],ee.prototype,"disabled",void 0);Fs([l({type:Boolean,reflect:!0})],ee.prototype,"branch",void 0);Fs([l({type:Boolean,reflect:!0})],ee.prototype,"busy",void 0);ee=es=Fs([f("gs-tree-item")],ee);var Hi=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function Ip(s){s.role="tree"}function qc(s,e,t){s.dispatchEvent(new CustomEvent(e,{detail:{item:t},bubbles:!0,composed:!0}))}function Dp(s){return s==="single"||s==="multiple"?s:"none"}function Mp(s){let e=[],t=r=>{for(let i of r.children)i instanceof ee&&(e.push(i),t(i))};return t(s),e}var _r=class extends g{static{this.styles=Fc}get selection(){return this.selectionValue}set selection(e){let t=this.selectionValue;this.selectionValue=Dp(e),this.requestUpdate("selection",t)}constructor(){super(),this.selectionValue="none",this.internals=this.attachInternals(),this.observer=new MutationObserver(()=>{this.syncItems(),this.syncStop()}),this.stopItem=null,this.stopIndex=0,this.anchorItem=null,this.typeAhead=new U,this.handleBranchChange=()=>{this.syncStop()},this.handleFocusIn=e=>{let t=e.target;!(t instanceof ee)||t===this.stopItem||(this.stopItem=t,this.stopIndex=this.visibleItems.indexOf(t),Le(this.items,t))},this.handleKeydown=e=>{let t=this.itemOf(e);if(!t||e.altKey)return;let{key:r,shiftKey:i}=e,o=e.ctrlKey||e.metaKey,n=this.visibleItems,a=n.indexOf(t),c=this.selection==="multiple",d=()=>e.preventDefault();if(!o&&(r==="ArrowDown"||r==="ArrowUp")){d();let p=n[a+(r==="ArrowDown"?1:-1)];if(!p)return;this.focusItem(p),c&&i&&!p.disabled&&this.userSelect(p,()=>{p.selected=!0,this.anchorItem=p});return}if(!o&&!i&&r==="ArrowRight"){if(d(),!t.isParent)return;t.open?this.focusItem(t.items.find(p=>!p.hidden)):t[kr](!0);return}if(!o&&!i&&r==="ArrowLeft"){d(),t.isParent&&t.open?t[kr](!1):this.focusItem(this.parentOf(t)??void 0);return}if(r==="Home"||r==="End"){d();let p=r==="Home"?n[0]:n[n.length-1];c&&o&&i&&p&&this.userSelect(t,()=>{this.selectRange(t,p),this.anchorItem=t}),(!o||i)&&this.focusItem(p);return}if(r==="Enter"&&!o){d(),this.activate(t,()=>{this.selection==="single"&&this.selectOnly(t)});return}if(r===" "&&!o){if(d(),this.selection==="single")this.userSelect(t,()=>this.selectOnly(t));else if(c&&i){let p=this.anchorItem&&n.includes(this.anchorItem)?this.anchorItem:t;this.userSelect(t,()=>this.selectRange(p,t))}else c&&this.userSelect(t,()=>this.toggleSelected(t));return}if(c&&o&&!i&&r.toLowerCase()==="a"){d();let p=this.items.filter(v=>!v.disabled),b=p.length>0&&p.every(v=>v.selected);this.userSelect(t,()=>{for(let v of p)v.selected=!b});return}if(r==="*"&&!o){d();let p=t.parentElement,b=p?[...p.children]:[];for(let v of b)v instanceof ee&&v.isParent&&!v.open&&v[kr](!0);return}if(U.isTypeAheadKey(e)){let p=this.typeAhead.type(e.key,n.map(b=>b.labelText),a);p>=0&&(d(),this.focusItem(n[p]))}},this.handleClick=e=>{let t=this.itemOf(e);if(!t)return;let r=e.composedPath();if(!r.some(a=>a instanceof HTMLElement&&a.getAttribute("part")==="row"&&a.getRootNode()===t.shadowRoot))return;if(r.some(a=>a instanceof HTMLElement&&a.getAttribute("part")==="chevron")){t[kr](!t.open);return}let n=this.selection==="multiple";this.activate(t,()=>{this.selection==="single"?this.selectOnly(t):n&&e.shiftKey&&this.anchorItem?this.selectRange(this.anchorItem,t):n&&this.toggleSelected(t)})},this.handleItemSelected=e=>{if(this.selection!=="single")return;let t=e.target;for(let r of this.items)r!==t&&r.selected&&(r.selected=!1)},Ip(this.internals),this.addEventListener(En,this.handleItemSelected),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("click",this.handleClick),this.addEventListener("focusin",this.handleFocusIn),this.addEventListener("gs-open",this.handleBranchChange),this.addEventListener("gs-close",this.handleBranchChange)}get visibleItems(){let e=[],t=r=>{for(let i of r.children)!(i instanceof ee)||i.hidden||(e.push(i),i.open&&t(i))};return t(this),e}syncStop(){let e=this.visibleItems,t=this.stopItem,r=t!==null&&!e.includes(t);if(!t||r){let i=e.find(o=>o.selected);t=r?e[Math.min(this.stopIndex,e.length-1)]??null:i??e[0]??null}this.stopItem=t,this.stopIndex=t?e.indexOf(t):0,Le(this.items,t??void 0),r&&t&&(document.activeElement===document.body||!document.activeElement)&&t.focus()}focusItem(e){e&&(this.stopItem=e,this.stopIndex=this.visibleItems.indexOf(e),Le(this.items,e),e.focus())}itemOf(e){return e.composedPath().find(t=>t instanceof ee)??null}parentOf(e){let t=e.parentElement;return t instanceof ee?t:null}userSelect(e,t){let r=this.items.map(i=>i.selected).join();t(),this.items.map(i=>i.selected).join()!==r&&qc(this,"gs-select",e)}selectOnly(e){if(!e.disabled){for(let t of this.items)t!==e&&t.selected&&(t.selected=!1);e.selected=!0,this.anchorItem=e}}toggleSelected(e){e.disabled||(e.selected=!e.selected,e.selected&&(this.anchorItem=e))}selectRange(e,t){let r=this.visibleItems,i=r.indexOf(e),o=r.indexOf(t);if(!(i<0||o<0))for(let n of r.slice(Math.min(i,o),Math.max(i,o)+1))n.disabled||(n.selected=!0)}activate(e,t){this.selection!=="none"&&this.userSelect(e,t),e.isParent?e[kr](!e.open):e.disabled||qc(this,"gs-activate",e)}syncItems(){let e=this.selection!=="none",t=(r,i)=>{let o=[...r.children].filter(n=>n instanceof ee);o.forEach((n,a)=>{n[Tn]({level:i,posInSet:a+1,setSize:o.length,selectable:e}),t(n,i+1)})};if(t(this,1),this.selection==="single"){let r=this.selectedItems;for(let i of r.slice(0,-1))i.selected=!1}}syncName(){let e=this.labelledby,t=this.getRootNode(),r=e?t.getElementById?.(e):null;if(r){this.internals.ariaLabel=null;let i=this.internals.ariaLabelledByElements??[];(i.length!==1||i[0]!==r)&&(this.internals.ariaLabelledByElements=[r])}else this.internals.ariaLabelledByElements=null,this.internals.ariaLabel=this.label??null;this.internals.ariaMultiSelectable=this.selection==="multiple"?"true":null}get items(){return Mp(this)}get selectedItems(){return this.items.filter(e=>e.selected)}expandAll(){for(let e of this.items)e.isParent&&e.show()}collapseAll(){for(let e of this.items)e.hide()}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.observer.observe(this,{childList:!0,subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),this.typeAhead.reset()}updated(){this.syncName(),this.syncItems(),this.syncStop()}render(){return h`<div part="base"><slot></slot></div>`}};Hi([l()],_r.prototype,"label",void 0);Hi([l()],_r.prototype,"labelledby",void 0);Hi([l({reflect:!0,useDefault:!0})],_r.prototype,"selection",null);_r=Hi([f("gs-tree")],_r);var Uc=m`
  :host {
    display: block;
    --_tg-fg: var(--gs-treegrid-fg, var(--gs-color-text));
    --_tg-bg: var(--gs-treegrid-bg, var(--gs-color-surface));
    --_tg-header-fg: var(--gs-treegrid-header-fg, var(--gs-color-text));
    --_tg-header-bg: var(--gs-treegrid-header-bg, var(--gs-color-surface-raised));
    --_tg-border-color: var(--gs-treegrid-border-color, var(--gs-color-border-subtle));
    --_tg-border-width: var(--gs-treegrid-border-width, var(--gs-border-width));
    --_tg-bg-hover: var(--gs-treegrid-bg-hover, var(--gs-color-surface-hover));
    --_tg-bg-selected: var(--gs-treegrid-bg-selected, var(--gs-color-action-bg));
    --_tg-fg-selected: var(--gs-treegrid-fg-selected, var(--gs-color-action-fg));
    --_tg-fg-disabled: var(--gs-treegrid-fg-disabled, var(--gs-color-disabled-fg));
    --_tg-indent: var(--gs-treegrid-indent, var(--gs-space-6));
    --_tg-pad-block: var(--gs-treegrid-cell-padding-block, var(--gs-space-2));
    --_tg-pad-inline: var(--gs-treegrid-cell-padding-inline, var(--gs-space-3));
    --_tg-row-min: var(--gs-treegrid-row-min-size, var(--gs-target-size-min));
    --_tg-chevron-size: var(--gs-treegrid-chevron-size, var(--gs-control-size));
    --_tg-ring-color: var(--gs-treegrid-focus-ring-color, var(--gs-focus-ring-color));
    --_tg-ring-width: var(--gs-treegrid-focus-ring-width, var(--gs-focus-ring-width));
    --_tg-ring-offset: var(--gs-treegrid-focus-ring-offset, var(--gs-focus-ring-offset));
    color: var(--_tg-fg);
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: grid;
    grid-template-columns: var(--gs-treegrid-columns, var(--_columns));
    max-block-size: var(--gs-treegrid-max-block-size, none);
    overflow: auto;
    background-color: var(--_tg-bg);
    border-radius: var(--gs-treegrid-radius, var(--gs-radius-control));
  }

  /* System colors are set only as token values (CLAUDE.md section 4). */
  @media (forced-colors: active) {
    :host {
      --gs-treegrid-bg: Canvas;
      --gs-treegrid-fg: CanvasText;
      --gs-treegrid-header-bg: Canvas;
      --gs-treegrid-header-fg: CanvasText;
      --gs-treegrid-border-color: CanvasText;
      --gs-treegrid-bg-selected: Highlight;
      --gs-treegrid-fg-selected: HighlightText;
      --gs-treegrid-focus-ring-color: CanvasText;
      --gs-treegrid-fg-disabled: GrayText;
    }
  }
`,Bc=m`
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
    font-weight: var(--gs-font-weight-strong);
  }

  @media (hover: hover) {
    :host(:not(:state(header))) [part='row']:hover {
      background-color: var(--_tg-bg-hover);
    }
  }

  /* Selected, only while the treegrid has selection (the row's selectable state): a solid
     highlight in the action colors, 3:1 or more against the grid. On a selected row, focus rings
     (the row's and its cells', which inherit this) are the row's text color: the focus color
     would match the fill. */
  :host(:state(selectable)[selected]) {
    --_tg-ring-color: var(--_tg-fg-selected);
  }

  :host(:state(selectable)[selected]) [part='row'] {
    background-color: var(--_tg-bg-selected);
    color: var(--_tg-fg-selected);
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
`,Vc=m`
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
    gap: var(--gs-space-1);
    min-block-size: 100%;
    padding-inline-start: calc(var(--_tg-indent) * var(--_depth, 0));
  }

  /* Words stay whole, so a narrow viewport scrolls the grid sideways (a data grid is exempt from
     reflow, WCAG 1.4.10) rather than breaking words letter by letter. */
  [part='content'] {
    min-inline-size: var(--gs-space-0);
    overflow-wrap: break-word;
  }

  /* The chevron's box is a 24px target (WCAG 2.5.8); the drawing is the chevron size. */
  [part='toggle'],
  [part='spacer'] {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    inline-size: var(--gs-target-size-min);
    block-size: var(--gs-target-size-min);
    margin-block: calc(-1 * var(--_tg-pad-block));
    margin-inline-start: calc(-1 * var(--gs-space-1));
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
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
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
    color: var(--gs-color-text-subtle);
  }

  /* Keyboard focus on a cell: a ring inside the cell, so it differs from the row's outline. */
  :host(:focus-visible) {
    outline-style: solid;
    outline-width: var(--_tg-ring-width);
    outline-color: var(--_tg-ring-color);
    outline-offset: calc(-1 * (var(--_tg-ring-width) + var(--_tg-ring-offset)));
  }
`;var Gc=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function jc(s,e){s.role!==e&&(s.role=e)}var $n=Symbol("gesso.treegridCellState"),Pp={header:!1,first:!1,depth:0,parent:!1,open:!1,busy:!1},kt=class extends g{static{this.styles=Vc}[$n](e){let t=this.state;t.header===e.header&&t.first===e.first&&t.depth===e.depth&&t.parent===e.parent&&t.open===e.open&&t.busy===e.busy||(this.state=e,e.first&&e.open?this.internals.states.add("open"):this.internals.states.delete("open"),this.requestUpdate())}constructor(){super(),this.rowHeader=!1,this.internals=this.attachInternals(),this.state=Pp,jc(this.internals,"gridcell")}updated(){let e=this.state.header?"columnheader":this.rowHeader?"rowheader":"gridcell";jc(this.internals,e)}render(){let{header:e,first:t,depth:r,parent:i,busy:o}=this.state,n=t&&!e;return h`<div part="base" style=${n?`--_depth: ${r}`:u}>
      ${n?i?h`<span part="toggle" aria-hidden="true"
                ><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5">
                  <path d="M6 4l4 4-4 4" stroke-linecap="round" stroke-linejoin="round" /></svg
              ></span>`:h`<span part="spacer" aria-hidden="true"></span>`:u}
      <span part="content"><slot></slot></span>
      ${n&&o?h`<span part="busy" aria-hidden="true"
              ><svg viewBox="0 0 16 16" fill="currentColor">
                <circle cx="3" cy="8" r="1.5" />
                <circle cx="8" cy="8" r="1.5" />
                <circle cx="13" cy="8" r="1.5" /></svg
            ></span>`:u}
    </div>`}};Gc([l({type:Boolean,reflect:!0,attribute:"row-header"})],kt.prototype,"rowHeader",void 0);kt=Gc([f("gs-treegrid-cell")],kt);var rs=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},ts,Ki=Symbol("gesso.treegridRowState"),An="gs-internal-treegrid-row-select",On=Symbol("gesso.treegridRowStop"),ss=Symbol("gesso.treegridRowRequestOpen");function Fp(s){s.dispatchEvent(new Event(An,{bubbles:!0}))}var K=class extends I(g){constructor(){super(...arguments),this.selected=!1,this.disabled=!1,this.branch=!1,this.busy=!1,this.header=!1,this.state=null,this.internals=this.attachInternals(),this.rowStop=!1,this.observer=new MutationObserver(()=>{this.assignSlots(),this.requestUpdate()}),this.focusInsideClosing=!1}static{ts=this}static{this.styles=Bc}static{this.shadowRootOptions={...g.shadowRootOptions,slotAssignment:"manual"}}[Ki](e){let t=this.state;t!==null&&e!==null&&t.level===e.level&&t.posInSet===e.posInSet&&t.setSize===e.setSize&&t.selectable===e.selectable||t===null&&e===null||(this.state=e,e?.selectable?this.internals.states.add("selectable"):this.internals.states.delete("selectable"),this.requestUpdate())}[On](e){this.rowStop=e;let t=this.rowElement;t&&!this.isHeader&&t.setAttribute("tabindex",e?"0":"-1")}[ss](e){return this.isParent?this.requestOpen(e):!1}get rowElement(){return this.shadowRoot?.querySelector('[part="row"]')??null}focus(e){this.isHeader||this.rowElement?.focus(e)}get isHeader(){return!this.header||this.parentElement instanceof ts?!1:[...this.parentElement?.children??[]].find(t=>t instanceof ts)===this}get rows(){return[...this.children].filter(e=>e instanceof ts)}get cells(){return[...this.children].filter(e=>e instanceof kt)}get level(){let e=1;for(let t=this.parentElement;t instanceof ts;t=t.parentElement)e++;return e}get isParent(){return!this.isHeader&&(this.branch||this.rows.length>0)}assignSlots(){let e=this.shadowRoot;e&&(e.querySelector('slot[name="cells"]')?.assign(...this.cells),e.querySelector('slot[name="rows"]')?.assign(...this.rows))}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}willUpdate(e){if(super.willUpdate(e),e.has("open")&&!this.open&&e.get("open")===!0){let t=document.activeElement;this.focusInsideClosing=t!==null&&this.rows.some(r=>r===t||r.contains(t))}}updated(e){super.updated(e),this.assignSlots(),this.focusInsideClosing&&(this.focusInsideClosing=!1,this.focus()),e.has("selected")&&this.selected&&e.get("selected")===!1&&Fp(this);let t=this.isHeader,r=this.isParent;t?this.internals.states.add("header"):this.internals.states.delete("header"),this.cells.forEach((i,o)=>{i[$n]({header:t,first:o===0,depth:t?0:this.level-1,parent:r,open:r&&this.open,busy:this.busy})})}render(){let e=this.isHeader?null:this.state,t=this.isParent;return h`<div part="base">
      <div
        part="row"
        role="row"
        tabindex=${H(this.isHeader?void 0:this.rowStop?"0":"-1")}
        aria-level=${H(e?.level)}
        aria-posinset=${H(e?.posInSet)}
        aria-setsize=${H(e?.setSize)}
        aria-expanded=${H(t?String(this.open):void 0)}
        aria-selected=${H(e?.selectable?String(this.selected):void 0)}
        aria-disabled=${H(this.disabled?"true":void 0)}
        aria-busy=${H(this.busy?"true":void 0)}
      >
        <slot name="cells"></slot>
      </div>
      <div part="group" ?hidden=${!this.isParent||!this.open}><slot name="rows"></slot></div>
    </div>`}};rs([l({type:Boolean,reflect:!0})],K.prototype,"selected",void 0);rs([l({type:Boolean,reflect:!0})],K.prototype,"disabled",void 0);rs([l({type:Boolean,reflect:!0})],K.prototype,"branch",void 0);rs([l({type:Boolean,reflect:!0})],K.prototype,"busy",void 0);rs([l({type:Boolean,reflect:!0})],K.prototype,"header",void 0);K=ts=rs([f("gs-treegrid-row")],K);var Wi=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function Np(s){s.role="treegrid"}function qp(s,e){s.dispatchEvent(new CustomEvent("gs-select",{detail:{row:e},bubbles:!0,composed:!0}))}function Up(s,e,t){s.dispatchEvent(new CustomEvent("gs-activate",{detail:{row:e,cell:t},bubbles:!0,composed:!0}))}var Bp='a[href], area[href], button, input:not([type="hidden"]), select, textarea, iframe, summary, [contenteditable]:not([contenteditable="false"])';function Vp(s){return s==="single"||s==="multiple"?s:"none"}function Hc(s,e){let t=[],r=i=>{for(let o of i.children)!(o instanceof K)||o.isHeader||e&&o.hidden||(t.push(o),(!e||o.open)&&r(o))};return r(s),t}var Cr=class extends g{static{this.styles=Uc}get selection(){return this.selectionValue}set selection(e){let t=this.selectionValue;this.selectionValue=Vp(e),this.requestUpdate("selection",t)}constructor(){super(),this.selectionValue="none",this.internals=this.attachInternals(),this.observer=new MutationObserver(()=>this.requestUpdate()),this.stop=null,this.stopIndex=0,this.anchorRow=null,this.ownTabindex=new Map,this.handles=new Map,this.handleBranchChange=()=>{this.syncStop()},this.handleFocusIn=e=>{let t=this.stopOf(e);!t||t.row===this.stop?.row&&t.cell===this.stop?.cell||(this.stop=t,this.stopIndex=this.visibleRows.indexOf(t.row),this.applyStop())},this.handleKeydown=e=>{if(e.defaultPrevented||e.altKey)return;let t=this.stopOf(e);if(!t)return;let{row:r,cell:i}=t,{shiftKey:o}=e,n=e.ctrlKey||e.metaKey,a=i!==null&&e.composedPath()[0]!==i,c=getComputedStyle(this).direction==="rtl",d=e.key==="ArrowRight"&&c?"ArrowLeft":e.key==="ArrowLeft"&&c?"ArrowRight":e.key,p=this.visibleRows,b=p.indexOf(r),v=i?r.cells.indexOf(i):-1,y=this.selection==="multiple",x=()=>e.preventDefault(),z=_=>_?{row:_,cell:i?_.cells[Math.min(v,_.cells.length-1)]??null:null}:null;if(!n&&(d==="ArrowDown"||d==="ArrowUp")){x();let _=p[b+(d==="ArrowDown"?1:-1)];if(!_)return;this.focusStop(z(_)),y&&o&&!i&&!_.disabled&&this.userSelect(_,()=>{_.selected=!0,this.anchorRow=_});return}if(!n&&!o&&d==="ArrowRight"){if(x(),i){let _=r.cells[v+1];_&&this.focusStop({row:r,cell:_})}else r.isParent&&!r.open?r[ss](!0):r.cells[0]&&this.focusStop({row:r,cell:r.cells[0]});return}if(!n&&!o&&d==="ArrowLeft"){if(x(),i)this.focusStop({row:r,cell:r.cells[v-1]??null});else if(r.isParent&&r.open)r[ss](!1);else{let _=this.parentOf(r);_&&this.focusStop({row:_,cell:null})}return}if(!n&&(d==="PageDown"||d==="PageUp")){x();let _=d==="PageDown"?1:-1,$=ur(p.length,()=>!1,b,_,this.pageSize(r));$!==b&&this.focusStop(z(p[$]));return}if(d==="Home"||d==="End"){x();let _=d==="Home";if(i&&!n){let G=r.cells;this.focusStop({row:r,cell:_?G[0]:G[G.length-1]});return}let $=_?p[0]:p[p.length-1];y&&n&&o&&!i&&$&&this.userSelect(r,()=>{this.selectRange(r,$),this.anchorRow=r}),this.focusStop(z($));return}if(!a){if(d==="Enter"&&!n){x(),this.activate(r,i);return}if(d===" "&&!n){x(),this.spaceSelect(r,o,i!==null);return}if(y&&n&&!o&&d.toLowerCase()==="a"){x();let _=this.rows.filter(G=>!G.disabled),$=_.length>0&&_.every(G=>G.selected);this.userSelect(r,()=>{for(let G of _)G.selected=!$})}}},this.handleClick=e=>{let t=this.stopOf(e);if(!t)return;let{row:r,cell:i}=t,o=e.composedPath();if(o.some(c=>c instanceof HTMLElement&&c.getAttribute("part")==="toggle")){r[ss](!r.open);return}if(i){let c=this.widgetsIn(i);if(o.some(p=>p instanceof HTMLElement&&c.includes(p)))return;let d=this.targetOf({row:r,cell:i});o.includes(d)||this.focusStop({row:r,cell:i})}let a=this.selection==="multiple";if(this.selection==="single")this.userSelect(r,()=>this.selectOnly(r));else if(a&&e.shiftKey&&this.anchorRow){let c=this.anchorRow;this.userSelect(r,()=>this.selectRange(c,r))}else a&&this.userSelect(r,()=>this.toggleSelected(r))},this.handleRowSelected=e=>{if(this.selection!=="single")return;let t=e.target;for(let r of this.rows)r!==t&&r.selected&&(r.selected=!1)},Np(this.internals),this.addEventListener(An,this.handleRowSelected),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("click",this.handleClick),this.addEventListener("focusin",this.handleFocusIn),this.addEventListener("gs-open",this.handleBranchChange),this.addEventListener("gs-close",this.handleBranchChange)}widgetsIn(e){let t=[],r=i=>{for(let o of i.children){if(!(o instanceof HTMLElement))continue;let n=this.ownTabindex.has(o)?this.ownTabindex.get(o):o.getAttribute("tabindex");($t(o)||o.shadowRoot?.delegatesFocus===!0||n!=null&&Number(n)>=0||o.matches(Bp))&&!o.matches(":disabled")?t.push(o):r(o)}};return r(e),t}targetOf(e){if(!e.cell)return e.row;let t=this.widgetsIn(e.cell);if(t.length!==1)return e.cell;let r=t[0];return($t(r)?this.handleOf(r).stops?.()[0]:void 0)??r}handleOf(e){let t=this.handles.get(e);return t||(t=$t(e)?e[O]({orientation:"horizontal"}):{},this.handles.set(e,t)),t}setWidgetTabbable(e,t){if($t(e)){let i=this.handleOf(e);if(i.setStop){i.setStop(t);return}}this.ownTabindex.has(e)||this.ownTabindex.set(e,e.getAttribute("tabindex"));let r=this.ownTabindex.get(e)??null;t?r===null?e.removeAttribute("tabindex"):e.setAttribute("tabindex",r):e.getAttribute("tabindex")!=="-1"&&e.setAttribute("tabindex","-1")}releaseWidgets(e){for(let[t,r]of this.ownTabindex)e.has(t)||(this.ownTabindex.delete(t),r===null?t.removeAttribute("tabindex"):t.setAttribute("tabindex",r));for(let[t,r]of this.handles)e.has(t)||(this.handles.delete(t),r.leave?.())}syncStop(){let e=this.visibleRows,t=this.stop,r=t!==null&&!e.includes(t.row);if(t&&t.cell&&t.cell.parentElement!==t.row&&(t={row:t.row,cell:null}),!t||r){let i=null;if(t&&r&&this.contains(t.row)){for(let o=t.row.parentElement;o instanceof K;o=o.parentElement)if(e.includes(o)){i=o;break}}i??=r?e[Math.min(this.stopIndex,e.length-1)]??null:e.find(o=>o.selected)??e[0]??null,t=i?{row:i,cell:null}:null}this.stop=t,this.stopIndex=t?e.indexOf(t.row):0,this.applyStop(),r&&t&&(document.activeElement===document.body||!document.activeElement)&&this.targetOf(t).focus()}applyStop(){let e=this.stop,t=new Set;for(let r of this.rows){r[On](e!==null&&e.row===r&&e.cell===null);let i=e!==null&&e.row===r;for(let o of r.cells){let n=this.widgetsIn(o),a=n.length===1?null:e?.cell===o?"0":i&&n.length>1?null:"-1";a===null?o.removeAttribute("tabindex"):o.getAttribute("tabindex")!==a&&o.setAttribute("tabindex",a);for(let c of n)t.add(c),this.setWidgetTabbable(c,i)}}this.releaseWidgets(t)}focusStop(e){e&&(this.stop=e,this.stopIndex=this.visibleRows.indexOf(e.row),this.applyStop(),this.targetOf(e).focus())}stopOf(e){let t=e.composedPath(),r=t.find(o=>o instanceof K);if(!r||r.isHeader||!this.contains(r))return null;let i=t.find(o=>o instanceof kt)??null;return{row:r,cell:i&&i.parentElement===r?i:null}}parentOf(e){let t=e.parentElement;return t instanceof K?t:null}userSelect(e,t){let r=this.rows.map(i=>i.selected).join();t(),this.rows.map(i=>i.selected).join()!==r&&qp(this,e)}selectOnly(e){if(!e.disabled){for(let t of this.rows)t!==e&&t.selected&&(t.selected=!1);e.selected=!0,this.anchorRow=e}}toggleSelected(e){e.disabled||(e.selected=!e.selected,e.selected&&(this.anchorRow=e))}selectRange(e,t){let r=this.visibleRows,i=r.indexOf(e),o=r.indexOf(t);if(!(i<0||o<0))for(let n of r.slice(Math.min(i,o),Math.max(i,o)+1))n.disabled||(n.selected=!0)}spaceSelect(e,t,r){if(this.selection==="single")this.userSelect(e,()=>this.selectOnly(e));else if(this.selection==="multiple"&&t&&r)this.userSelect(e,()=>{e.disabled||(e.selected=!0,this.anchorRow=e)});else if(this.selection==="multiple"&&t){let i=this.visibleRows,o=this.anchorRow&&i.includes(this.anchorRow)?this.anchorRow:e;this.userSelect(e,()=>this.selectRange(o,e))}else this.selection==="multiple"&&this.userSelect(e,()=>this.toggleSelected(e))}activate(e,t){if(e.isParent){e[ss](!e.open);return}e.disabled||(this.selection==="single"&&this.userSelect(e,()=>this.selectOnly(e)),Up(this,e,t))}pageSize(e){let t=this.shadowRoot?.querySelector('[part="base"]'),r=t&&t.scrollHeight>t.clientHeight?t.clientHeight:window.innerHeight,i=e.rowElement?.getBoundingClientRect().height||1;return Math.max(1,Math.floor(r/i)-1)}syncName(){let e=this.labelledby,t=this.getRootNode(),r=e?t.getElementById?.(e):null;if(r){this.internals.ariaLabel=null;let i=this.internals.ariaLabelledByElements??[];(i.length!==1||i[0]!==r)&&(this.internals.ariaLabelledByElements=[r])}else this.internals.ariaLabelledByElements=null,this.internals.ariaLabel=this.label??null;this.internals.ariaMultiSelectable=this.selection==="multiple"?"true":null}syncRows(){let e=this.selection!=="none",t=(r,i)=>{let o=[...r.children].filter(c=>c instanceof K),n=o.find(c=>c.isHeader);n?.[Ki](null);let a=o.filter(c=>c!==n);a.forEach((c,d)=>{c[Ki]({level:i,posInSet:d+1,setSize:a.length,selectable:e}),t(c,i+1)})};if(t(this,1),this.selection==="single")for(let r of this.selectedRows.slice(0,-1))r.selected=!1}get rows(){return Hc(this,!1)}get visibleRows(){return Hc(this,!0)}get selectedRows(){return this.rows.filter(e=>e.selected)}expandAll(){for(let e of this.rows)e.isParent&&e.show()}collapseAll(){for(let e of this.rows)e.hide()}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.observer.observe(this,{childList:!0,subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),this.releaseWidgets(new Set)}get columnCount(){let e=[...this.children].find(t=>t instanceof K);return Math.max(1,e instanceof K?e.cells.length:1)}updated(){this.syncName(),this.syncRows(),this.syncStop()}render(){return h`<div part="base" style="--_columns: repeat(${this.columnCount}, auto)">
      <slot></slot>
    </div>`}};Wi([l()],Cr.prototype,"label",void 0);Wi([l()],Cr.prototype,"labelledby",void 0);Wi([l({reflect:!0,useDefault:!0})],Cr.prototype,"selection",null);Cr=Wi([f("gs-treegrid")],Cr);var Kc=m`
  :host {
    display: inline;
    --_color: var(--gs-link-color, var(--gs-color-link));
    --_color-visited: var(--gs-link-color-visited, var(--gs-color-link-visited));
    --_color-hover: var(--gs-link-color-hover, var(--gs-color-link));
    --_color-current: var(--gs-link-color-current, var(--gs-color-text));
    --_thickness: var(--gs-link-underline-thickness, var(--gs-border-width));
    --_thickness-hover: var(--gs-link-underline-thickness-hover, var(--gs-focus-ring-width));
    --_offset: var(--gs-link-underline-offset, var(--gs-space-1));
    --_ring-color: var(--gs-link-focus-ring-color, var(--gs-focus-ring-color));
    --_ring-width: var(--gs-link-focus-ring-width, var(--gs-focus-ring-width));
    --_ring-offset: var(--gs-link-focus-ring-offset, var(--gs-focus-ring-offset));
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
    border-radius: var(--gs-radius-sm);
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
    font-weight: var(--gs-font-weight-strong);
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
      --gs-link-color: LinkText;
      --gs-link-color-visited: VisitedText;
      --gs-link-color-hover: LinkText;
      --gs-link-color-current: LinkText;
      --gs-link-focus-ring-color: CanvasText;
    }
  }
`;var zr=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},jp=new Set(["page","step","location","date","time","true"]);function Gp(s,e){let t=[],r=(s.getAttribute("target")??"").trim().toLowerCase();return r!==""&&!["_self","_parent","_top"].includes(r)&&t.push("new-tab"),e&&t.push("external"),s.hasAttribute("download")&&t.push("download"),t}function Hp(s){if(!s.hasAttribute("href"))return!1;let e;try{e=new URL(s.href)}catch{return!1}let t=r=>r.length>1?r.replace(/\/$/,""):r;return e.origin===location.origin&&t(e.pathname)===t(location.pathname)}var Yc="http://www.w3.org/2000/svg";function Kp(s){return{"new-tab":["M9 2.5h4.5V7","M13.5 2.5 7.5 8.5","M11.5 9.5v3a1 1 0 0 1-1 1h-7a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3"],external:["M4.5 11.5l7-7","M5.5 4.5h6v6"],download:["M8 2.5v8","M4.5 7 8 10.5 11.5 7","M2.5 13.5h11"]}[s].map(t=>{let r=document.createElementNS(Yc,"path");return r.setAttribute("d",t),r})}function Wp(){let s=document.createElement("span");s.dataset.gsLinkHint="",s.style.whiteSpace="nowrap";let e=document.createElementNS(Yc,"svg");e.setAttribute("aria-hidden","true"),e.setAttribute("focusable","false"),e.setAttribute("viewBox","0 0 16 16"),e.setAttribute("fill","none"),e.setAttribute("stroke","currentColor"),e.setAttribute("stroke-width","1.5"),e.setAttribute("stroke-linecap","round"),e.setAttribute("stroke-linejoin","round"),Object.assign(e.style,{display:"inline-block",inlineSize:"var(--gs-link-icon-size, var(--gs-size-icon-inline))",blockSize:"var(--gs-link-icon-size, var(--gs-size-icon-inline))",marginInlineStart:"var(--gs-link-icon-gap, var(--gs-space-icon-inline))"});let t=document.createElement("span");return t.dataset.gsLinkHintText="",Object.assign(t.style,{position:"absolute",inlineSize:"1px",blockSize:"1px",margin:"-1px",padding:"0",border:"0",overflow:"hidden",clipPath:"inset(50%)",whiteSpace:"nowrap"}),s.append(e,t),s}var Wc={noLink:!1};function Yp(s){Wc.noLink||(Wc.noLink=!0,console.warn("<gs-link> needs exactly one <a href> child; it adds nothing to anything else.",s))}var ct=class extends g{constructor(){super(...arguments),this.external=!1,this.localize=new C(this),this.written=null,this.wroteCurrent=!1,this.ownHint=null,this.observer=new MutationObserver(()=>this.sync()),this.handleLocation=()=>this.sync()}static{this.styles=Kc}get link(){let e=[...this.children].filter(t=>t instanceof HTMLAnchorElement);return e.length===1?e[0]:null}checkCurrent(){this.sync()}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["href","target","download","aria-current"]}),window.addEventListener("popstate",this.handleLocation),window.addEventListener("hashchange",this.handleLocation),this.sync()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),window.removeEventListener("popstate",this.handleLocation),window.removeEventListener("hashchange",this.handleLocation),this.release()}updated(){this.sync()}sync(){let e=this.link;if(e!==this.written&&this.release(),!e){this.isConnected&&this.children.length>0&&Yp(this);return}this.written=e,this.syncCurrent(e),this.syncHint(e),this.observer.takeRecords()}syncCurrent(e){let t=this.current==="auto"?Hp(e)?"page":null:this.current&&jp.has(this.current)?this.current:null;t?(e.getAttribute("aria-current")!==t&&e.setAttribute("aria-current",t),this.wroteCurrent=!0):this.wroteCurrent&&(e.removeAttribute("aria-current"),this.wroteCurrent=!1)}syncHint(e){if([...e.children].some(v=>v!==this.ownHint&&v.hasAttribute("data-gs-link-hint"))){this.removeOwnHint();return}let r=Gp(e,this.external),i=r.map(v=>v==="new-tab"?this.newTabLabel??this.localize.term("opensInNewTab"):v==="external"?this.externalLabel??this.localize.term("externalSite"):this.fileInfo?`${this.downloadLabel??this.localize.term("download")} (${this.fileInfo})`:this.downloadLabel??this.localize.term("download"));if(i.length===0){this.removeOwnHint();return}let o=this.ownHint??=Wp();(o!==e.lastElementChild||e.lastChild!==o)&&e.append(o);let n=r.includes("download")?"download":r.includes("external")?"external":"new-tab",a=o.querySelector("svg");a.dataset.icon!==n&&(a.dataset.icon=n,a.replaceChildren(...Kp(n)));let d=n!=="download"&&getComputedStyle(e).direction==="rtl"?"scaleX(-1)":"";a.style.transform!==d&&(a.style.transform=d);let p=o.querySelector("[data-gs-link-hint-text]"),b=` ${i.join(" ")}`;p.textContent!==b&&(p.textContent=b)}removeOwnHint(){this.ownHint?.remove(),this.ownHint=null}release(){let e=this.written;e&&(this.removeOwnHint(),this.wroteCurrent&&e.removeAttribute("aria-current"),this.wroteCurrent=!1,this.written=null)}render(){return h`<span part="base"><slot></slot></span>`}};zr([l({reflect:!0})],ct.prototype,"current",void 0);zr([l({type:Boolean,reflect:!0})],ct.prototype,"external",void 0);zr([l({attribute:"file-info"})],ct.prototype,"fileInfo",void 0);zr([l({attribute:"new-tab-label"})],ct.prototype,"newTabLabel",void 0);zr([l({attribute:"external-label"})],ct.prototype,"externalLabel",void 0);zr([l({attribute:"download-label"})],ct.prototype,"downloadLabel",void 0);ct=zr([f("gs-link")],ct);var Xc=(s,e,t)=>{let r=new Map;for(let i=e;i<=t;i++)r.set(s[i],i);return r},Yi=Xe(class extends $e{constructor(s){if(super(s),s.type!==ve.CHILD)throw Error("repeat() can only be used in text expressions")}dt(s,e,t){let r;t===void 0?t=e:e!==void 0&&(r=e);let i=[],o=[],n=0;for(let a of s)i[n]=r?r(a,n):n,o[n]=t(a,n),n++;return{values:o,keys:i}}render(s,e,t){return this.dt(s,e,t).values}update(s,[e,t,r]){let i=nl(s),{values:o,keys:n}=this.dt(e,t,r);if(!Array.isArray(i))return this.ut=n,o;let a=this.ut??=[],c=[],d,p,b=0,v=i.length-1,y=0,x=o.length-1;for(;b<=v&&y<=x;)if(i[b]===null)b++;else if(i[v]===null)v--;else if(a[b]===n[y])c[y]=At(i[b],o[y]),b++,y++;else if(a[v]===n[x])c[x]=At(i[v],o[x]),v--,x--;else if(a[b]===n[x])c[x]=At(i[b],o[x]),Pr(s,c[x+1],i[b]),b++,x--;else if(a[v]===n[y])c[y]=At(i[v],o[y]),Pr(s,i[b],i[v]),v--,y++;else if(d===void 0&&(d=Xc(n,y,x),p=Xc(a,b,v)),d.has(a[b]))if(d.has(a[v])){let z=p.get(n[y]),_=z!==void 0?i[z]:null;if(_===null){let $=Pr(s,i[b]);At($,o[y]),c[y]=$}else c[y]=At(_,o[y]),Pr(s,i[b],_),i[z]=null;y++}else wi(i[v]),v--;else wi(i[b]),b++;for(;y<=x;){let z=Pr(s,c[x+1]);At(z,o[y]),c[y++]=z}for(;b<=v;){let z=i[b++];z!==null&&wi(z)}return this.ut=n,Fr(s,c),q}});var Qc=m`
  :host {
    display: block;
    container: gs-file-upload / inline-size;
    /* Inline-size containment gives the host no width of its own, so a shrink-to-fit parent
       (a centered flex column) made it 0px wide: keep a minimum, capped by the container. */
    min-inline-size: min(var(--gs-file-upload-min-inline-size, var(--gs-size-file-upload)), 100%);
    --_gap: var(--gs-file-upload-gap, var(--gs-space-2));
    --_fg: var(--gs-color-text);
    --_hint-fg: var(--gs-color-text-subtle);
    --_error-fg: var(--gs-color-danger-fg);
    --_error-icon: var(--gs-color-danger-border);
    --_fg-disabled: var(--gs-color-disabled-fg);
    --_zone-bg: var(--gs-file-upload-zone-bg, var(--gs-color-surface));
    --_zone-bg-dragover: var(--gs-file-upload-zone-bg-dragover, var(--gs-color-selected-bg));
    --_zone-bg-disabled: var(--gs-color-disabled-bg);
    --_zone-border-color: var(--gs-file-upload-zone-border-color, var(--gs-color-border));
    --_zone-border-color-hover: var(
      --gs-file-upload-zone-border-color-hover,
      var(--gs-color-action-bg)
    );
    --_zone-border-color-dragover: var(
      --gs-file-upload-zone-border-color-dragover,
      var(--gs-color-action-bg)
    );
    --_zone-border-color-invalid: var(--gs-color-danger-border);
    --_zone-border-color-disabled: var(--gs-color-border-subtle);
    --_zone-border-width: var(--gs-file-upload-zone-border-width, var(--gs-border-width));
    --_zone-border-width-strong: var(--gs-border-width-strong);
    --_zone-border-style: var(--gs-file-upload-zone-border-style, solid);
    --_zone-radius: var(--gs-file-upload-zone-radius, var(--gs-radius-box));
    --_zone-padding-block: var(--gs-file-upload-zone-padding-block, var(--gs-space-4));
    --_zone-padding-inline: var(--gs-file-upload-zone-padding-inline, var(--gs-space-4));
    --_inner-gap: var(--gs-space-3);
    --_icon-bg: var(--gs-file-upload-icon-bg, var(--gs-color-selected-bg));
    --_icon-color: var(--gs-file-upload-icon-color, var(--gs-color-selected-fg));
    --_icon-tile-size: var(--gs-file-upload-icon-tile-size, var(--gs-size-control-min));
    --_icon-size: var(--gs-file-upload-icon-size, var(--gs-scale-size-24));
    --_drop-text-color: var(--gs-file-upload-drop-text-color, var(--gs-color-text));
    --_drop-text-color-dragover: var(
      --gs-file-upload-drop-text-color-dragover,
      var(--gs-color-selected-fg)
    );
    --_divider: var(--gs-file-upload-item-divider-color, var(--gs-color-border-subtle));
    --_item-padding-block: var(--gs-file-upload-item-padding-block, var(--gs-space-2));
    --_item-padding-inline: var(--gs-file-upload-item-padding-inline, var(--gs-space-4));
    --_type-bg: var(--gs-file-upload-type-bg, var(--gs-color-surface-raised));
    --_type-color: var(--gs-file-upload-type-color, var(--gs-color-text-subtle));
    --_type-tile-size: var(--gs-size-control-sm);
    --_size-color: var(--gs-file-upload-file-size-color, var(--gs-color-text-subtle));
    --_rejection-bg: var(--gs-file-upload-rejection-bg, var(--gs-color-danger-bg));
    --_remove-size: var(--gs-size-control-xs);
    --_remove-bg-hover: var(--gs-color-surface-hover);
    --_small-icon-size: var(--gs-scale-size-16);
    --_tile-edge: transparent;
    --_ring-color: var(--gs-focus-ring-color);
    --_ring-width: var(--gs-focus-ring-width);
    --_ring-offset: var(--gs-focus-ring-offset);
    --_ring-gap: var(--gs-color-surface);
    --_duration: var(--gs-motion-duration-short);
    --_easing: var(--gs-motion-easing);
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
    font-weight: var(--gs-font-weight-medium);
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

  @container gs-file-upload (inline-size < 30rem) {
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
    outline: var(--gs-border-width) solid var(--_tile-edge);
    outline-offset: calc(-1 * var(--gs-border-width));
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
    font-weight: var(--gs-type-label-md-font-weight);
    line-height: var(--gs-type-label-md-line-height);
    overflow-wrap: anywhere;
  }

  /* With no hint, the status line takes both rows and centers on the icon. */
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
    font-size: var(--gs-file-upload-hint-font-size, var(--gs-type-body-sm-font-size));
    line-height: var(--gs-file-upload-hint-line-height, var(--gs-type-body-sm-line-height));
    font-weight: var(--gs-file-upload-hint-font-weight, var(--gs-type-body-sm-font-weight));
    letter-spacing: var(
      --gs-file-upload-hint-letter-spacing,
      var(--gs-type-body-sm-letter-spacing)
    );
  }

  /* "Choose files": Button's primary variant, through Button's tokens. */
  [part='button'] {
    grid-area: button;
    align-self: center;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--gs-button-gap, var(--gs-space-2));
    box-sizing: border-box;
    min-inline-size: var(--gs-button-min-size, var(--gs-size-control-min));
    min-block-size: var(--gs-button-min-size, var(--gs-size-control-min));
    margin: var(--gs-space-0);
    padding-block: var(--gs-button-padding-block, var(--gs-space-1));
    padding-inline: var(--gs-button-padding-inline, var(--gs-space-4));
    border-width: var(--gs-button-border-width, var(--gs-border-width));
    border-style: solid;
    border-color: var(--gs-button-border-color, transparent);
    border-radius: var(--gs-button-radius, var(--gs-radius-button));
    background-color: var(--gs-button-bg, var(--gs-color-action-bg));
    box-shadow: var(--gs-button-shadow, none);
    color: var(--gs-button-fg, var(--gs-color-action-fg));
    font: inherit;
    font-size: var(--gs-button-font-size, inherit);
    line-height: var(--gs-button-line-height, var(--gs-type-label-md-line-height));
    font-weight: var(--gs-button-font-weight, var(--gs-font-weight-medium));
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
      background-color: var(--gs-button-bg-hover, var(--gs-color-action-bg-hover));
    }
  }

  [part='button']:not(:disabled):active {
    background-color: var(--gs-button-bg-active, var(--gs-color-action-bg-pressed));
    box-shadow: var(--gs-button-shadow-active, none);
  }

  [part='button']:disabled {
    background-color: var(--gs-button-bg-disabled, var(--gs-color-disabled-bg));
    color: var(--gs-button-fg-disabled, var(--gs-color-disabled-fg));
    box-shadow: none;
    cursor: not-allowed;
  }

  /* Replaced only where a ring is drawn (CLAUDE.md 3.5). */
  [part='button']:focus-visible,
  [part='remove']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-button-focus-ring-width, var(--_ring-width));
    outline-color: var(--gs-button-focus-ring-color, var(--_ring-color));
    outline-offset: var(--gs-button-focus-ring-offset, var(--_ring-offset));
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
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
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
    min-block-size: var(--gs-size-control-min);
    padding-block: var(--_item-padding-block);
    padding-inline: var(--_item-padding-inline);
    border-block-start: var(--gs-border-width) solid var(--_divider);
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
    padding-inline: var(--gs-space-1);
    border-radius: var(--gs-radius-md);
    outline: var(--gs-border-width) solid var(--_tile-edge);
    outline-offset: calc(-1 * var(--gs-border-width));
    background-color: var(--_type-bg);
    color: var(--_type-color);
    font-size: var(--gs-type-caption-font-size);
    line-height: var(--gs-type-caption-line-height);
    font-weight: var(--gs-font-weight-strong);
    letter-spacing: var(--gs-type-caption-letter-spacing);
  }

  [part='file-name'] {
    grid-area: name;
    overflow-wrap: anywhere;
  }

  [part='file-size'] {
    grid-area: size;
    color: var(--_size-color);
    font-size: var(--gs-file-upload-file-size-font-size, var(--gs-type-caption-font-size));
    line-height: var(--gs-file-upload-file-size-line-height, var(--gs-type-caption-line-height));
    font-weight: var(--gs-file-upload-file-size-font-weight, var(--gs-type-caption-font-weight));
    letter-spacing: var(
      --gs-file-upload-file-size-letter-spacing,
      var(--gs-type-caption-letter-spacing)
    );
  }

  [part='remove'] {
    grid-area: remove;
    display: grid;
    place-items: center;
    inline-size: var(--_remove-size);
    block-size: var(--_remove-size);
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    border: none;
    border-radius: var(--gs-radius-md);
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
    font-size: var(--gs-file-upload-error-font-size, var(--gs-type-body-sm-font-size));
    line-height: var(--gs-file-upload-error-line-height, var(--gs-type-body-sm-line-height));
    font-weight: var(--gs-file-upload-error-font-weight, var(--gs-type-body-sm-font-weight));
    letter-spacing: var(
      --gs-file-upload-error-letter-spacing,
      var(--gs-type-body-sm-letter-spacing)
    );
    overflow-wrap: anywhere;
  }

  [part='rejections'] > li {
    grid-template-columns: auto minmax(0, 1fr);
    align-items: start;
    column-gap: var(--gs-space-1);
    background-color: var(--_rejection-bg);
  }

  [part='error'] {
    display: flex;
    align-items: start;
    gap: var(--gs-space-1);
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
      --gs-button-border-color: ButtonBorder;
      --gs-button-fg-disabled: GrayText;
    }

    [part='button'],
    [part='remove'],
    [part='button']:focus-visible,
    [part='remove']:focus-visible {
      box-shadow: none;
    }
  }
`;var Me=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},td=["type","size","count"],rd={fromAttribute(s){if(s===null)return;let e=Number(s);return Number.isFinite(e)&&e>0?e:void 0}},Xp={fromAttribute:s=>s==="user"||s==="environment"?s:void 0,toAttribute:s=>s??null},Zc=Symbol("gesso.fileUpload.statusTick");function Qp(s,e){let t=s.split(",").map(o=>o.trim().toLowerCase()).filter(Boolean);if(!t.length)return!0;let r=e.name.toLowerCase(),i=e.type.toLowerCase();return t.some(o=>o.startsWith(".")?r.endsWith(o):i?o.endsWith("/*")?i.startsWith(o.slice(0,-1)):i===o:!1)}var Zp=(s,e)=>s.name===e.name&&s.size===e.size&&s.lastModified===e.lastModified,Jp=s=>{let e=new DataTransfer;for(let t of s)e.items.add(t);return e.files},Xi=s=>[...s.dataTransfer?.types??[]].includes("Files"),Rn=()=>new DataTransfer().files,eg=()=>new File([],"",{type:"application/octet-stream"}),tg=s=>{let e=s.lastIndexOf(".");return e>0&&e<s.length-1?s.slice(e+1).toUpperCase():""},Jc=["byte","kilobyte","megabyte","gigabyte","terabyte"],ed=(s,e)=>{let t=0,r=s;for(;r>=1e3&&t<Jc.length-1;)r/=1e3,t+=1;return new Intl.NumberFormat(e,{style:"unit",unit:Jc[t],unitDisplay:t===0?"long":"short",maximumFractionDigits:t===0?0:1}).format(r)},rg=w`<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M12 15V4"/><path d="m7.5 8.5 4.5-4.5 4.5 4.5"/><path d="M4.5 14.5v3.25c0 1.24 1 2.25 2.25 2.25h10.5c1.24 0 2.25-1 2.25-2.25V14.5"/></svg>`,sg=w`<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="m4.5 4.5 7 7"/><path d="m11.5 4.5-7 7"/></svg>`,ie=class extends P(L(g)){constructor(){super(...arguments),this.chosen=Rn(),this.accept="",this.multiple=!1,this.maxFileSize=void 0,this.maxFiles=void 0,this.capture=void 0,this.localize=new C(this),this.rejections=[],this.statusText="",this.pendingStatus=null,this.statusFrame=0,this.dragging=!1,this.dragDepth=0,this.dragCount=void 0,this.focusAfterRender=null,this.forwardHostClick=e=>{Et(this,e,()=>this.describedControl)},this.handleButtonClick=e=>{A(e,()=>this.openPicker())},this.handleZoneClick=e=>{this.isDisabled||e.defaultPrevented||e.composedPath().some(r=>r instanceof Element&&(["a","button","input","select","textarea"].includes(r.localName)||r.getAttribute("part")==="list"))||(this.describedControl?.focus(),this.openPicker())},this.stopInnerEvent=e=>{e.stopPropagation()},this.handlePicked=e=>{e.stopPropagation();let r=[...e.target.files??[]];r.length&&this.addFiles(r,[])},this.handleCancel=e=>{e.stopPropagation(),this.dispatchEvent(new Event("cancel",{bubbles:!0}))},this.handleRemoveClick=e=>{let t=e.currentTarget,r=this.shadowRoot?.activeElement===t,i=[...this.renderRoot.querySelectorAll('[part="remove"]')].indexOf(t);A(e,()=>this.removeAt(i,r))},this.handleDragEnter=e=>{if(!Xi(e)||(e.preventDefault(),this.dragDepth+=1,this.isDisabled||this.dragging))return;let t=[...e.dataTransfer?.items??[]].filter(r=>r.kind==="file");this.dragCount=t.length||void 0,this.dragging=!0},this.handleDragOver=e=>{Xi(e)&&(e.preventDefault(),e.dataTransfer&&(e.dataTransfer.dropEffect=this.isDisabled?"none":"copy"))},this.handleDragLeave=e=>{Xi(e)&&(this.dragDepth=Math.max(0,this.dragDepth-1),this.dragDepth===0&&this.endDrag())},this.handleDrop=e=>{if(!Xi(e)||(e.preventDefault(),this.endDrag(),this.isDisabled||!e.dataTransfer))return;let t=[],r=[],i=[...e.dataTransfer.items].filter(o=>o.kind==="file");if(i.length)for(let o of i){let n=o.getAsFile();if(!n)continue;(o.webkitGetAsEntry?.()?.isDirectory?r:t).push(n)}else t.push(...e.dataTransfer.files);(t.length||r.length)&&this.addFiles(t,r)}}static{this.styles=Qc}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}get files(){return this.chosen}set files(e){this.chosen=e,this.requestUpdate()}get value(){let e=this.chosen[0];return e?`C:\\fakepath\\${e.name}`:""}set value(e){e===""&&(this.files=Rn())}connectedCallback(){super.connectedCallback(),this.addEventListener("click",this.forwardHostClick,{capture:!0})}disconnectedCallback(){super.disconnectedCallback(),cancelAnimationFrame(this.statusFrame),this.pendingStatus=null,this.endDrag()}showPicker(){let e=this.validationTarget();if(!e)throw new DOMException("Not rendered yet","InvalidStateError");e.showPicker()}get describedControl(){return this.renderRoot.querySelector('[part="button"]')}[E](){return this.describedControl}extraDescription(){return[[this.renderRoot.querySelector("[data-selection]"),!0]]}formValue(){if(!this.name)return{value:null};let e=new FormData,t=this.chosen.length?[...this.chosen]:[eg()];for(let r of t)e.append(this.name,r);return{value:e,state:null}}validationTarget(){let e=this.renderRoot.querySelector('[part="input"]');return e?(e.files!==this.chosen&&(e.files=this.chosen),e.required=this.required,e.disabled=this.isDisabled,e):null}validationAnchor(){return this.describedControl??this}formResetCallback(){super.formResetCallback(),this.rejections=[],this.files=Rn()}updated(e){if(super.updated(e),this.setCustomState("has-files",this.chosen.length>0),this.setCustomState("dragover",this.dragging),this.focusAfterRender!==null){let t=this.focusAfterRender;this.focusAfterRender=null,(this.renderRoot.querySelectorAll('[part="remove"]')[t]??this.describedControl)?.focus()}}[Zc](){this.pendingStatus!==null&&(cancelAnimationFrame(this.statusFrame),this.statusText=this.pendingStatus,this.pendingStatus=null)}openPicker(){this.isDisabled||this.validationTarget()?.click()}removeAt(e,t){let r=this.chosen[e];if(this.isDisabled||!r)return;let i=[...this.chosen].filter((o,n)=>n!==e);t&&(this.focusAfterRender=i.length?Math.min(e,i.length-1):-1),this.rejections=[],this.commit(i),this.announce(this.statusOf({kind:"removed",name:r.name}))}addFiles(e,t){let r=t.map(a=>({file:a,reason:"type"})),i=[],o=[];if(!this.multiple&&e.length>1)for(let a of e)r.push({file:a,reason:"count"});else{let a=this.multiple?[...this.chosen]:[],c=this.multiple?this.maxFiles:1;for(let d of e)Qp(this.accept,d)?this.maxFileSize!==void 0&&d.size>this.maxFileSize?r.push({file:d,reason:"size"}):[...a,...i].some(p=>Zp(p,d))?o.push(d):c!==void 0&&a.length+i.length>=c?r.push({file:d,reason:"count"}):i.push(d):r.push({file:d,reason:"type"});i.length&&this.commit([...a,...i])}this.rejections=r;let n=[i.length?this.statusOf({kind:"added",count:i.length}):"",...o.map(a=>this.statusOf({kind:"duplicate",name:a.name})),...r.map(a=>this.rejectionText(a.file,a.reason))].filter(Boolean);n.length&&this.announce(n.join(". ")),r.length&&this.dispatchEvent(new CustomEvent("gs-reject",{detail:{rejected:r},bubbles:!0,composed:!0}))}commit(e){this.files=Jp(e),this.userValidity=!0,this.syncFormState(),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0}))}announce(e){cancelAnimationFrame(this.statusFrame),this.statusText="",this.pendingStatus=e,this.statusFrame=requestAnimationFrame(()=>this[Zc]())}statusOf(e){return this.statusFormatter?this.statusFormatter(e):e.kind==="added"?this.localize.term("filesAdded",e.count):e.kind==="removed"?this.localize.term("fileRemoved",e.name):this.localize.term("fileAlreadyChosen",e.name)}rejectionText(e,t){let r=this.localize.lang,i=t==="size"&&this.maxFileSize!==void 0?ed(this.maxFileSize,r):t==="count"?new Intl.NumberFormat(r).format(this.multiple?this.maxFiles??1:1):"";return this.rejectionFormatter?this.rejectionFormatter(e,t,i):this.localize.term("fileRejected",e.name,t,i)}endDrag(){this.dragDepth=0,this.dragCount=void 0,this.dragging=!1}selectionText(){let e=this.chosen.length;return this.selectionFormatter?this.selectionFormatter(e,this.multiple):e?this.localize.term("filesChosen",e):this.localize.term("noFileChosen",this.multiple)}render(){let e=this.isDisabled,t=[...this.chosen],r=t.length>0,i=this.localize.lang,o=r&&!this.multiple?this.localize.term("replaceFile"):this.localize.term("chooseFiles",this.multiple);return h`<div part="base">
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
        <span part="icon" aria-hidden="true">${rg}</span>
        <span part="drop-text">
          ${this.dragging?this.localize.term("dropToAdd",this.dragCount):r?this.localize.term("filesChosen",t.length):h`<span class="fine"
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
        ${r?h`<ul part="list" role="list" aria-label=${this.localize.term("chosenFiles")}>
                ${Yi(t,n=>n,n=>h`<li part="item">
                      <span part="file-type" aria-hidden="true">${tg(n.name)}</span>
                      <span part="file-name">${n.name}</span>
                      <span part="file-size">${ed(n.size,i)}</span>
                      <button
                        part="remove"
                        type="button"
                        aria-label=${this.localize.term("removeFile",n.name)}
                        ?disabled=${e}
                        @click=${this.handleRemoveClick}
                      >
                        <span aria-hidden="true">${sg}</span>
                      </button>
                    </li>`)}
              </ul>`:u}
        ${this.rejections.length?h`<ul part="rejections" role="list">
                ${this.rejections.map(n=>h`<li>
                      <span class="rejection-icon" aria-hidden="true">${lr}</span
                      ><span>${this.rejectionText(n.file,n.reason)}</span>
                    </li>`)}
              </ul>`:u}
      </div>
      ${this.renderError()}
      <span data-selection hidden>${this.selectionText()}</span>
      <div part="status" role="status">${this.statusText}</div>
      <input
        part="input"
        type="file"
        tabindex="-1"
        hidden
        accept=${this.accept||u}
        capture=${this.capture??u}
        ?multiple=${this.multiple}
        ?required=${this.required}
        ?disabled=${e}
        @input=${this.stopInnerEvent}
        @change=${this.handlePicked}
        @cancel=${this.handleCancel}
      />
    </div>`}};Me([l({reflect:!0,useDefault:!0})],ie.prototype,"accept",void 0);Me([l({type:Boolean,reflect:!0})],ie.prototype,"multiple",void 0);Me([l({attribute:"max-file-size",converter:rd})],ie.prototype,"maxFileSize",void 0);Me([l({attribute:"max-files",converter:rd})],ie.prototype,"maxFiles",void 0);Me([l({reflect:!0,converter:Xp})],ie.prototype,"capture",void 0);Me([l({attribute:!1})],ie.prototype,"selectionFormatter",void 0);Me([l({attribute:!1})],ie.prototype,"statusFormatter",void 0);Me([l({attribute:!1})],ie.prototype,"rejectionFormatter",void 0);Me([k()],ie.prototype,"rejections",void 0);Me([k()],ie.prototype,"statusText",void 0);Me([k()],ie.prototype,"dragging",void 0);ie=Me([f("gs-file-upload")],ie);var sd=m`
  :host {
    display: contents;
    --_gs-random-content-animation-duration: var(
      --gs-random-content-animation-duration,
      var(--gs-motion-duration-medium)
    );
    --_gs-random-content-animation-easing: var(
      --gs-random-content-animation-easing,
      var(--gs-motion-easing)
    );
    --_gs-random-content-animation-distance: var(
      --gs-random-content-animation-distance,
      var(--gs-space-2)
    );
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: contents;
  }
`;var Xt=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};var In=["unique","random","sequence"],Dn=["none","fade","fade-up","fade-down","fade-start","fade-end"],ig='a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable]:not([contenteditable="false"]), summary, iframe, audio[controls], video[controls]';function id(s,e){for(let t=e;t;t=t.parentNode??(t instanceof ShadowRoot?t.host:null))if(t===s)return!0;return!1}function og(s){let e=/^(-?[\d.]+)(ms|s)$/.exec(s.trim());return e?Number(e[1])*(e[2]==="s"?1e3:1):Number.NaN}function ng(s,e,t){let r=`calc(-1 * ${e})`;switch(s){case"fade-up":return`0 ${e}`;case"fade-down":return`0 ${r}`;case"fade-start":return t?`${e} 0`:`${r} 0`;case"fade-end":return t?`${r} 0`:`${e} 0`;default:return null}}function dt(s){return Array.from(s.children).filter(e=>!["template","script","style"].includes(e.localName))}function Ns(s,e,t){return Array.from({length:t},(r,i)=>s[(e+i)%s.length])}function Ln(s,e){return s.filter(t=>e.includes(t))}function ag(s,e){return s.length===e.length&&s.every(t=>e.includes(t))}function qs(s,e,t){t?s.states.add(e):s.states.delete(e)}var Qi={index:!1,count:!1};function od(s,e){Qi.index||(Qi.index=!0,console.warn(`<gs-random-content>: selected-index ${s} is out of range (${e} items); ignored.`))}function lg(s){Qi.count||(Qi.count=!0,console.warn(`<gs-random-content>: count "${String(s)}" is not a number; showing 1.`))}function nd(s,e){s.dispatchEvent(new CustomEvent("gs-select",{detail:e,bubbles:!0,composed:!0}))}var We=class extends g{constructor(){super(...arguments),this.count=1,this.mode="unique",this.autoplay=!1,this.interval=6e3,this.animation="none",this.random=Math.random,this.internals=this.attachInternals(),this.childObserver=new MutationObserver(()=>this.requestUpdate()),this.shown=[],this.lastStart=0,this.chosen=!1,this.initialPending=!1,this.rotation=new Jr(this,{canRotate:()=>{let e=dt(this);return this.chosen&&e.length>this.sizeFor(e)},advance:()=>this.advanceRotation(),focus:"pause"}),this.focusedItem=null,this.refocus=!1,this.shownOnce=!1,this.running=new Set,this.handleFocusin=e=>{let t=e.composedPath();this.focusedItem=dt(this).find(r=>t.includes(r))??null}}static{this.styles=sd}static{this.shadowRootOptions={...g.shadowRootOptions,slotAssignment:"manual"}}get selectedIndex(){return this.shown.length?dt(this).indexOf(this.shown[0]):this.chosen?-1:this.requestedIndex??-1}set selectedIndex(e){if(e==null||!Number.isFinite(Number(e)))return;let t=Math.trunc(Number(e));if(!this.chosen){this.requestedIndex=t;return}let r=dt(this);if(t<0||t>=r.length){od(t,r.length);return}this.setShown(Ns(r,t,this.sizeFor(r)))}get playing(){return this.rotation.playing}get items(){return dt(this)}get selectedItems(){return Ln(dt(this),this.shown)}next(){let e=dt(this);if(!this.chosen||e.length===0)return[];let t=this.sizeFor(e),r=new Set(this.shown),i;if(this.mode==="sequence"){let o=this.shown.length?e.indexOf(this.shown[0]):this.lastStart,n=this.shown.length||t;i=Ns(e,(o+n)%e.length,t)}else i=this.randomSet(e,t,[],this.mode==="unique"?this.shown:null);return this.setShown(i),Ln(e,i.filter(o=>!r.has(o)))}play(){this.rotation.play()}pause(){this.rotation.pause()}[Vi](){this.rotation.tick()}advanceRotation(){let e=this.next();if(e.length===0)return;let t=dt(this).indexOf(e[0]);this.updateComplete.then(()=>nd(this,{items:e,index:t,cause:"rotation"}))}connectedCallback(){super.connectedCallback(),this.childObserver.observe(this,{childList:!0}),this.addEventListener("focusin",this.handleFocusin),this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),this.childObserver.disconnect();let e=[...this.running];this.running.clear();for(let t of e)t.finish();qs(this.internals,"entering",!1)}willUpdate(e){e.has("count")&&!Number.isFinite(this.count)&&lg(this.count);let t=dt(this);if(!this.chosen)t.length&&this.chooseFirst(t);else{let i=this.shown.filter(o=>t.includes(o));(i.length!==this.shown.length||this.shown.length===0&&t.length)&&(this.shown=this.refill(t,i))}this.shown.length&&(this.lastStart=t.indexOf(this.shown[0]));let r=this.focusedItem;if(r){let i=T();t.includes(r)?id(r,i)&&!this.shown.includes(r)&&(this.refocus=!0):((!i||i===document.body)&&(this.refocus=!0),this.focusedItem=null)}}updated(){let e=this.renderRoot.querySelector("slot");if(e){let t=this.selectedItems,r=e.assignedElements();if(r.length!==t.length||r.some((i,o)=>i!==t[o])){e.assign(...t);for(let o of[...this.running])o.finish();let i=t.filter(o=>!r.includes(o));this.shownOnce&&i.length&&this.playEntrance(i)}t.length&&(this.shownOnce=!0)}qs(this.internals,"empty",dt(this).length===0),qs(this.internals,"playing",this.rotation.playing),this.refocus&&(this.refocus=!1,this.focusedItem=null,this.focusIncoming()),this.initialPending&&this.shown.length&&(this.initialPending=!1,nd(this,{items:this.selectedItems,index:this.selectedIndex,cause:"initial"}))}focusIncoming(){let e=this.selectedItems;for(let r of e)for(let i of[r,...r.querySelectorAll("*")])if(i instanceof HTMLElement&&!(!i.matches(ig)&&!i.shadowRoot?.delegatesFocus)&&(i.focus(),id(i,T())))return;let t=e[0];(t instanceof HTMLElement||t instanceof SVGElement)&&(t.hasAttribute("tabindex")||(t.setAttribute("tabindex","-1"),t.addEventListener("blur",()=>t.removeAttribute("tabindex"),{once:!0})),t.focus())}playEntrance(e){if(this.animation==="none"||matchMedia("(prefers-reduced-motion: reduce)").matches)return;let t=getComputedStyle(this),r=og(t.getPropertyValue("--_gs-random-content-animation-duration"));if(!(r>0))return;let i=t.getPropertyValue("--_gs-random-content-animation-easing").trim()||"ease",o=t.getPropertyValue("--_gs-random-content-animation-distance").trim()||"0px";for(let n of e){let a=getComputedStyle(n),c={offset:0,opacity:0};if(a.display!=="inline"){let b=ng(this.animation,o,a.direction==="rtl");b&&(c.translate=b)}let d;try{d=n.animate([c],{duration:r,easing:i})}catch{d=n.animate([c],{duration:r})}this.running.add(d);let p=()=>{this.running.delete(d),qs(this.internals,"entering",this.running.size>0)};d.finished.then(p,p)}qs(this.internals,"entering",this.running.size>0)}sizeFor(e){let t=Number.isFinite(this.count)?Math.trunc(this.count):1;return Math.max(1,Math.min(t,e.length))}setShown(e){this.shown=e,this.requestUpdate()}chooseFirst(e){this.chosen=!0,this.initialPending=!0;let t=this.sizeFor(e),r=this.requestedIndex;if(this.requestedIndex=void 0,r!==void 0){if(r>=0&&r<e.length){this.shown=Ns(e,r,t);return}od(r,e.length)}this.shown=this.mode==="sequence"?Ns(e,0,t):this.randomSet(e,t,[],null)}refill(e,t){if(e.length===0)return[];let r=this.sizeFor(e);if(this.mode==="sequence"){let i=t.length?e.indexOf(t[0]):this.lastStart%e.length;return Ns(e,i,r)}return this.randomSet(e,r,t,null)}randomSet(e,t,r,i){let o=e.filter(a=>!r.includes(a)),n=[...r];for(;n.length<t&&o.length;)n.push(o.splice(this.pick(o.length),1)[0]);if(i&&ag(n,i)&&e.length>t){let a=e.filter(c=>!n.includes(c));n.splice(this.pick(n.length),1,a[this.pick(a.length)])}return Ln(e,n)}pick(e){let t=Number(this.random()),r=Math.floor((Number.isFinite(t)?t:0)*e);return Math.max(0,Math.min(e-1,r))}render(){return h`<div part="base"><slot></slot></div>`}};Xt([l({type:Number})],We.prototype,"count",void 0);Xt([l({reflect:!0,useDefault:!0,converter:S("gs-random-content",In,"unique","mode")})],We.prototype,"mode",void 0);Xt([l({type:Boolean,reflect:!0})],We.prototype,"autoplay",void 0);Xt([l({type:Number})],We.prototype,"interval",void 0);Xt([l({reflect:!0,useDefault:!0,converter:S("gs-random-content",Dn,"none","animation")})],We.prototype,"animation",void 0);Xt([l({type:Number,attribute:"selected-index"})],We.prototype,"selectedIndex",null);Xt([l({attribute:!1})],We.prototype,"random",void 0);We=Xt([f("gs-random-content")],We);function ad(s){try{return Intl.getCanonicalLocales(s),!0}catch{return!1}}var ld=new Set;function Sr(s){let e=typeof s=="string"?s.trim():Wo(s??document.documentElement);if(e&&ad(e))return e;let t=e.split(/[^a-z0-9]/i)[0],i=((typeof s=="object"?s.ownerDocument:document).documentElement.getAttribute("lang")??"").trim(),o=[t,i].find(n=>n&&ad(n));return ld.has(e)||(ld.add(e),console.warn(`Gesso: "${e}" isn't a language tag Intl accepts; formatting in ${o?`"${o}"`:"the browser's default language"} instead.`)),o}var cg=100,Qt=new Map;function dg(s){if(!s)return"";let e=Object.entries(s).filter(([,t])=>t!==void 0).sort(([t],[r])=>t<r?-1:t>r?1:0);return JSON.stringify(e)}function Us(s,e,t,r){let i=`${s}|${e??""}|${dg(t)}`;if(Qt.has(i)){let n=Qt.get(i);return Qt.delete(i),Qt.set(i,n),n}let o=r();return Qt.set(i,o),Qt.size>cg&&Qt.delete(Qt.keys().next().value),o}function Tr(s,e,t){let r=Sr(t);return Us("number",r,e,()=>new Intl.NumberFormat(r,e)).format(s)}var cd=["byte","kilobyte","megabyte","gigabyte","terabyte","petabyte"];function Mn(s,e={},t){let r=0,i=s;for(;Math.abs(i)>=1e3&&r<cd.length-1;)i/=1e3,r+=1;return Tr(i,{style:"unit",unit:cd[r],unitDisplay:r===0?"long":e.unitDisplay??"short",maximumFractionDigits:r===0?0:e.maximumFractionDigits??1},t)}function Pn(s,e,t){let r=s instanceof Date?s:new Date(s),i=Sr(t);return Us("date",i,e,()=>new Intl.DateTimeFormat(i,e)).format(r)}function Fn(s,e,t,r){let i=Sr(r);return Us("relative",i,t,()=>new Intl.RelativeTimeFormat(i,t)).format(s,e)}function Nn(s,e,t){let r=Intl.DurationFormat,i=Sr(t);return Us("duration",i,e,()=>new r(i,e)).format(s)}function qn(s,e,t){let r=Sr(t);return Us("list",r,e,()=>new Intl.ListFormat(r,e)).format(s)}var hg=`
  aliceblue f0f8ff antiquewhite faebd7 aqua 00ffff aquamarine 7fffd4 azure f0ffff beige f5f5dc
  bisque ffe4c4 black 000000 blanchedalmond ffebcd blue 0000ff blueviolet 8a2be2 brown a52a2a
  burlywood deb887 cadetblue 5f9ea0 chartreuse 7fff00 chocolate d2691e coral ff7f50
  cornflowerblue 6495ed cornsilk fff8dc crimson dc143c cyan 00ffff darkblue 00008b darkcyan
  008b8b darkgoldenrod b8860b darkgray a9a9a9 darkgreen 006400 darkgrey a9a9a9 darkkhaki bdb76b
  darkmagenta 8b008b darkolivegreen 556b2f darkorange ff8c00 darkorchid 9932cc darkred 8b0000
  darksalmon e9967a darkseagreen 8fbc8f darkslateblue 483d8b darkslategray 2f4f4f darkslategrey
  2f4f4f darkturquoise 00ced1 darkviolet 9400d3 deeppink ff1493 deepskyblue 00bfff dimgray 696969
  dimgrey 696969 dodgerblue 1e90ff firebrick b22222 floralwhite fffaf0 forestgreen 228b22 fuchsia
  ff00ff gainsboro dcdcdc ghostwhite f8f8ff gold ffd700 goldenrod daa520 gray 808080 green 008000
  greenyellow adff2f grey 808080 honeydew f0fff0 hotpink ff69b4 indianred cd5c5c indigo 4b0082
  ivory fffff0 khaki f0e68c lavender e6e6fa lavenderblush fff0f5 lawngreen 7cfc00 lemonchiffon
  fffacd lightblue add8e6 lightcoral f08080 lightcyan e0ffff lightgoldenrodyellow fafad2
  lightgray d3d3d3 lightgreen 90ee90 lightgrey d3d3d3 lightpink ffb6c1 lightsalmon ffa07a
  lightseagreen 20b2aa lightskyblue 87cefa lightslategray 778899 lightslategrey 778899
  lightsteelblue b0c4de lightyellow ffffe0 lime 00ff00 limegreen 32cd32 linen faf0e6 magenta
  ff00ff maroon 800000 mediumaquamarine 66cdaa mediumblue 0000cd mediumorchid ba55d3 mediumpurple
  9370db mediumseagreen 3cb371 mediumslateblue 7b68ee mediumspringgreen 00fa9a mediumturquoise
  48d1cc mediumvioletred c71585 midnightblue 191970 mintcream f5fffa mistyrose ffe4e1 moccasin
  ffe4b5 navajowhite ffdead navy 000080 oldlace fdf5e6 olive 808000 olivedrab 6b8e23 orange
  ffa500 orangered ff4500 orchid da70d6 palegoldenrod eee8aa palegreen 98fb98 paleturquoise
  afeeee palevioletred db7093 papayawhip ffefd5 peachpuff ffdab9 peru cd853f pink ffc0cb plum
  dda0dd powderblue b0e0e6 purple 800080 rebeccapurple 663399 red ff0000 rosybrown bc8f8f
  royalblue 4169e1 saddlebrown 8b4513 salmon fa8072 sandybrown f4a460 seagreen 2e8b57 seashell
  fff5ee sienna a0522d silver c0c0c0 skyblue 87ceeb slateblue 6a5acd slategray 708090 slategrey
  708090 snow fffafa springgreen 00ff7f steelblue 4682b4 tan d2b48c teal 008080 thistle d8bfd8
  tomato ff6347 turquoise 40e0d0 violet ee82ee wheat f5deb3 white ffffff whitesmoke f5f5f5 yellow
  ffff00 yellowgreen 9acd32
`,Zi;function ug(){if(!Zi){let s=hg.trim().split(/\s+/);Zi=new Map;for(let e=0;e<s.length;e+=2)Zi.set(s[e],s[e+1])}return Zi}var Te=(s,e=0,t=1)=>Math.min(t,Math.max(e,s));function eo(s){if(/^[+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?$/i.test(s))return Number(s)}function is(s,e){if(s.endsWith("%")){let t=eo(s.slice(0,-1));return t===void 0?void 0:t/100*e}return eo(s)}function dd(s){if(!s.endsWith("%"))return;let e=eo(s.slice(0,-1));return e===void 0?void 0:e/100}function hd(s){let e=/^(.*?)(deg|grad|rad|turn)?$/i.exec(s);if(!e)return;let t=eo(e[1]);if(t===void 0)return;let r=(e[2]??"deg").toLowerCase();return((r==="grad"?t*.9:r==="rad"?t*180/Math.PI:r==="turn"?t*360:t)%360+360)%360}function Un(s){if(s===void 0)return 1;let e=is(s,1);return e===void 0?void 0:Te(e)}function Bn(s,e){let t=s.trim();if(t.includes(",")){if(!e)return;let c=t.split(",").map(d=>d.trim());return c.length<3||c.length>4||c.some(d=>d===""||/\s/.test(d))?void 0:[c.slice(0,3),c[3]]}let[r,i,o]=t.split("/").map(c=>c.trim());if(o!==void 0||i==="")return;let n=r.split(/\s+/);if(n.length!==3)return;let a=c=>c.toLowerCase()==="none"?"0":c;return[n.map(a),i===void 0?void 0:a(i)]}function ud(s){if(!/^[0-9a-f]+$/i.test(s)||![3,4,6,8].includes(s.length))return null;let e=s.length<=4?[...s].map(r=>r+r).join(""):s,t=r=>parseInt(e.slice(r,r+2),16)/255;return{r:t(0),g:t(2),b:t(4),a:e.length===8?t(6):1}}function pd(s,e,t){let r=i=>{let o=(i+s/30)%12;return t-e*Math.min(t,1-t)*Math.max(-1,Math.min(o-3,9-o,1))};return[r(0),r(8),r(4)]}function pg(s,e,t){let r=Math.max(s,e,t),i=Math.min(s,e,t),o=(r+i)/2,n=r-i;if(n===0)return[0,0,o];let a=n/(1-Math.abs(2*o-1));return[bd(s,e,t,r,n),a,o]}function bd(s,e,t,r,i){return((r===s?(e-t)/i%6:r===e?(t-s)/i+2:(s-e)/i+4)*60+360)%360}function to({h:s,s:e,v:t}){let r=i=>{let o=(i+s/60)%6;return t-t*e*Math.max(0,Math.min(o,4-o,1))};return[r(5),r(3),r(1)]}function md(s,e,t,r=0,i=0){let o=Math.max(s,e,t),n=o-Math.min(s,e,t);return{h:n===0?r:bd(s,e,t,o,n),s:o===0?i:n/o,v:o}}var Er=s=>s<=.04045?s/12.92:((s+.055)/1.055)**2.4,Vn=s=>Math.abs(s)<=.0031308?12.92*s:Math.sign(s)*(1.055*Math.abs(s)**(1/2.4)-.055);function jn(s,e,t){let r=e*Math.cos(t*Math.PI/180),i=e*Math.sin(t*Math.PI/180),o=(s+.3963377774*r+.2158037573*i)**3,n=(s-.1055613458*r-.0638541728*i)**3,a=(s-.0894841775*r-1.291485548*i)**3;return[Vn(4.0767416621*o-3.3077115913*n+.2309699292*a),Vn(-1.2684380046*o+2.6097574011*n-.3413193965*a),Vn(-.0041960863*o-.7034186147*n+1.707614701*a)]}function gg(s,e,t){let[r,i,o]=[Er(s),Er(e),Er(t)],n=Math.cbrt(.4122214708*r+.5363325363*i+.0514459929*o),a=Math.cbrt(.2119034982*r+.6806995451*i+.1073969566*o),c=Math.cbrt(.0883024619*r+.2817188376*i+.6299787005*o);return[.2104542553*n+.793617785*a-.0040720468*c,1.9779984951*n-2.428592205*a+.4505937099*c,.0259040371*n+.7827717662*a-.808675766*c]}function fg(s,e,t){let[r,i,o]=gg(s,e,t),n=Math.hypot(i,o),a=n<1e-4?0:(Math.atan2(o,i)*180/Math.PI+360)%360;return[r,n,a]}var gd=s=>s.every(e=>e>=-1e-6&&e<=1+1e-6);function bg(s,e,t){if(s>=1)return[1,1,1];if(s<=0)return[0,0,0];let r=jn(s,e,t);if(gd(r))return r.map(p=>Te(p));let i=.02,o=p=>p.map(b=>Te(b)),n=(p,b)=>{let[v,y,x]=fd(p),[z,_,$]=fd(b);return Math.hypot(v-z,y-_,x-$)},a=0,c=e,d=o(r);if(n(d,r)<i)return d;for(;c-a>1e-4;){let p=(a+c)/2,b=jn(s,p,t);if(gd(b)){a=p;continue}d=o(b);let v=n(d,b);if(v<i){if(i-v<1e-4)return d;a=p}else c=p}return o(jn(s,a,t))}function fd([s,e,t]){let r=p=>Math.sign(p)*Er(Math.abs(p)),[i,o,n]=[r(s),r(e),r(t)],a=Math.cbrt(.4122214708*i+.5363325363*o+.0514459929*n),c=Math.cbrt(.2119034982*i+.6806995451*o+.1073969566*n),d=Math.cbrt(.0883024619*i+.2817188376*o+.6299787005*n);return[.2104542553*a+.793617785*c-.0040720468*d,1.9779984951*a-2.428592205*c+.4505937099*d,.0259040371*a+.7827717662*c-.808675766*d]}function ht(s){let e=String(s).trim().toLowerCase();if(e==="")return null;if(e.startsWith("#"))return ud(e.slice(1));if(e==="transparent")return{r:0,g:0,b:0,a:0};let t=ug().get(e);if(t)return ud(t);let r=/^([a-z]+)\((.*)\)$/.exec(e);if(!r)return null;let[,i,o]=r;if(i==="rgb"||i==="rgba"){let n=Bn(o,!0);if(!n)return null;let[a,c]=n;if(o.includes(",")&&new Set(a.map(x=>x.endsWith("%"))).size>1)return null;let d=a.map(x=>is(x,255)),p=Un(c);if(d.some(x=>x===void 0)||p===void 0)return null;let[b,v,y]=d.map(x=>Te(x/255));return{r:b,g:v,b:y,a:p}}if(i==="hsl"||i==="hsla"||i==="hwb"){let n=Bn(o,i!=="hwb");if(!n)return null;let[[a,c,d],p]=n,b=o.includes(","),v=hd(a),y=b?dd(c):is(c,100),x=b?dd(d):is(d,100),z=Un(p);if(v===void 0||y===void 0||x===void 0||z===void 0)return null;let _=Te(b?y:y/100),$=Te(b?x:x/100);if(i==="hwb"){if(_+$>=1){let ps=_/(_+$);return{r:ps,g:ps,b:ps,a:z}}let[Lr,tr,ri]=pd(v,1,.5).map(ps=>ps*(1-_-$)+_);return{r:Lr,g:tr,b:ri,a:z}}let[G,gt,er]=pd(v,_,$);return{r:G,g:gt,b:er,a:z}}if(i==="oklch"){let n=Bn(o,!1);if(!n)return null;let[[a,c,d],p]=n,b=is(a,1),v=is(c,.4),y=hd(d),x=Un(p);if(b===void 0||v===void 0||y===void 0||x===void 0)return null;let[z,_,$]=bg(Te(b),Math.max(0,v),y);return{r:z,g:_,b:$,a:x}}return null}var Ji=s=>Math.round(Te(s)*255);function Gn(s){return String(Math.round(Te(s)*100)/100)}function Bs(s){return"#"+[s.r,s.g,s.b,s.a].map(e=>Hn(Ji(e))).join("")}var Hn=s=>s.toString(16).padStart(2,"0");function Kn(s,e,t){let r=t?Math.round(Te(s.a)*100)/100:1,i=r<1;if(e==="rgb"){let[a,c,d]=[s.r,s.g,s.b].map(Ji);return i?`rgba(${a}, ${c}, ${d}, ${Gn(r)})`:`rgb(${a}, ${c}, ${d})`}if(e==="hsl"){let[a,c,d]=pg(Te(s.r),Te(s.g),Te(s.b)),p=`${Math.round(a)%360}, ${Math.round(c*100)}%, ${Math.round(d*100)}%`;return i?`hsla(${p}, ${Gn(r)})`:`hsl(${p})`}if(e==="oklch"){let[a,c,d]=fg(s.r,s.g,s.b),p=(v,y)=>String(Number(v.toFixed(y))),b=`${p(a,3)} ${p(c,3)} ${Number(d.toFixed(1))%360}`;return i?`oklch(${b} / ${Gn(r)})`:`oklch(${b})`}let o="#"+[s.r,s.g,s.b].map(a=>Hn(Ji(a))).join(""),n=t?Ji(s.a):255;return n<255?o+Hn(n):o}function ro({r:s,g:e,b:t}){return .2126*Er(s)+.7152*Er(e)+.0722*Er(t)}function so(s,e){let[t,r]=s>e?[s,e]:[e,s];return(t+.05)/(r+.05)}var mg=m`
  :host {
    /* The field: Input's tokens (spec, Tokens). */
    --_fg: var(--gs-input-fg, var(--gs-color-text));
    --_bg: var(--gs-input-bg, var(--gs-color-surface));
    --_bg-readonly: var(--gs-input-bg-readonly, var(--gs-color-surface-raised));
    --_bg-disabled: var(--gs-input-bg-disabled, var(--gs-color-disabled-bg));
    --_fg-disabled: var(--gs-input-fg-disabled, var(--gs-color-disabled-fg));
    --_border-width: var(--gs-input-border-width, var(--gs-border-width));
    --_border-color: var(--gs-input-border-color, var(--gs-color-border));
    --_border-color-hover: var(--gs-input-border-color-hover, var(--gs-color-action-bg));
    --_border-color-invalid: var(--gs-input-border-color-invalid, var(--gs-color-danger-border));
    --_radius: var(--gs-input-radius, var(--gs-radius-control));
    --_button-radius: var(--gs-input-radius, var(--gs-radius-button));
    --_padding-inline: var(--gs-input-padding-inline, var(--gs-space-3));
    --_padding-block: var(--gs-input-padding-block, var(--gs-space-1));
    --_control-min-size: var(--gs-input-min-size, var(--gs-size-control-min));
    --_font-size: var(--gs-input-font-size, var(--gs-font-size-md));
    --_label-gap: var(--gs-input-gap, var(--gs-space-2));
    --_button-bg-hover: var(--gs-input-button-bg-hover, var(--gs-color-surface-hover));

    /* The picker's own (spec, Tokens). */
    --_gap: var(--gs-color-picker-gap, var(--gs-space-3));
    --_area-inline: var(--gs-color-picker-area-inline-size, var(--gs-size-color-area));
    --_area-block: var(--gs-color-picker-area-block-size, var(--gs-size-color-area-block));
    --_area-radius: var(--gs-color-picker-area-radius, var(--gs-radius-box));
    --_thumb: var(--gs-color-picker-thumb-size, var(--gs-control-size));
    --_thumb-ring: var(--gs-border-width-strong);
    --_thumb-inner: var(--gs-color-picker-thumb-inner-color, var(--gs-color-gray-0));
    --_thumb-outer: var(--gs-color-picker-thumb-outer-color, var(--gs-color-gray-950));
    /* The swatches' check mark: the thumbs' colors, chosen per swatch (data-mark). */
    --_mark-light: var(--_thumb-inner);
    --_mark-dark: var(--_thumb-outer);
    --_track: var(--gs-color-picker-track-size, var(--gs-space-3));
    --_edge: var(--gs-color-picker-track-border-color, var(--gs-color-border));
    --_checker-light: var(--gs-color-picker-checker-light, var(--gs-color-gray-0));
    --_checker-dark: var(--gs-color-picker-checker-dark, var(--gs-color-gray-200));
    --_checker-size: var(--gs-color-picker-checker-size, var(--gs-space-2));
    --_swatch: var(--gs-color-picker-swatch-size, var(--gs-size-control-sm));
    --_swatch-radius: var(--gs-color-picker-swatch-radius, var(--gs-radius-sm));
    --_swatch-edge: var(--gs-color-picker-swatch-border-color, var(--gs-color-border));
    --_swatch-edge-hover: var(--gs-color-text);
    --_checked: var(--gs-color-picker-swatch-checked-color, var(--gs-color-action-bg));
    --_button: var(--gs-size-control-sm);
    --_icon: var(--gs-control-size);
    --_panel-padding: var(--gs-color-picker-panel-padding, var(--gs-space-4));
    --_ring-color: var(--gs-color-picker-focus-ring-color, var(--gs-focus-ring-color));
    --_ring-width: var(--gs-color-picker-focus-ring-width, var(--gs-focus-ring-width));
    --_ring-offset: var(--gs-color-picker-focus-ring-offset, var(--gs-focus-ring-offset));
    --_gs-field-hint-fg: var(--gs-color-picker-hint-fg, var(--gs-color-text-subtle));
    --_gs-field-error-fg: var(--gs-color-picker-error-fg, var(--gs-color-danger-icon));

    /* Left to right, or right to left (saturation, hue, and opacity mirror; brightness doesn't). */
    --_across: to right;
    /* The checkerboard under translucent colors: one tile is two squares each way. */
    --_checker: repeating-conic-gradient(var(--_checker-dark) 0 25%, var(--_checker-light) 0 50%) 0
      0 / calc(2 * var(--_checker-size)) calc(2 * var(--_checker-size));
  }

  :host(:dir(rtl)) {
    --_across: to left;
  }

  :host(:state(disabled)) {
    --_edge: var(--_fg-disabled);
    --_swatch-edge: var(--_fg-disabled);
    --_thumb-outer: var(--_fg-disabled);
    --_thumb-inner: var(--_bg-disabled);
    --_checked: var(--_fg-disabled);
  }
`,vg=m`
  :host {
    display: block;
    /* The picker's natural width is the area's (assumption 3): a shrink-to-fit parent (a flex
       row) gives the host none of its own, and the field has none (CLAUDE.md section 5,
       inline-size containers). Never wider than its container. */
    min-inline-size: min(var(--_area-inline), 100%);
    color: var(--_fg);
  }

  :host([hidden]) {
    display: none;
  }

  /* Two attribute selectors, so a part's own display rule never shows a hidden part. */
  [part][hidden] {
    display: none;
  }

  /*
   * Swatch names, and the label with hide-label. 1px is part of the visually-hidden technique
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

  [part='base'] {
    display: flex;
    flex-direction: column;
    gap: var(--_label-gap);
  }

  [part='label'] {
    align-self: start;
    cursor: default;
    font-weight: var(--gs-font-weight-medium);
  }

  /* Inline: a fieldset, the controls in one column as wide as the area (assumption 7). */
  :host([inline]) [part='base'] {
    box-sizing: border-box;
    inline-size: min(var(--_area-inline), 100%);
    min-inline-size: var(--gs-space-0);
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    border: none;
    gap: var(--_gap);
  }

  :host([inline]) [part='label'] {
    padding: var(--gs-space-0);
    margin-block-end: var(--_label-gap);
  }

  /* The panel: Popover's look, the controls in one column (assumption 7). */
  [part='panel'] {
    box-sizing: border-box;
    flex-direction: column;
    gap: var(--_gap);
    inline-size: calc(
      var(--_area-inline) + 2 * var(--_panel-padding) + 2 *
        var(--gs-popover-border-width, var(--gs-border-width))
    );
    max-inline-size: min(
      var(--gs-popover-max-inline-size, var(--gs-popup-max-inline-size)),
      100vw - 2 * var(--gs-space-4)
    );
    /* The space on the panel's side (in a position area, 100%): the controls are taller than the
       popup token's 20rem, so the panel scrolls only where the viewport is short (200% zoom). */
    max-block-size: 100%;
    overflow: auto;
    padding: var(--_panel-padding);
    border-style: solid;
    border-width: var(--gs-popover-border-width, var(--gs-border-width));
    border-color: var(
      --gs-color-picker-panel-border-color,
      var(--gs-popover-border-color, var(--gs-color-border))
    );
    border-radius: var(
      --gs-color-picker-panel-radius,
      var(--gs-popover-radius, var(--gs-radius-popup))
    );
    background-color: var(
      --gs-color-picker-panel-bg,
      var(--gs-popover-bg, var(--gs-color-surface-raised))
    );
    color: var(--_fg);
    box-shadow: var(
      --gs-color-picker-panel-shadow,
      var(--gs-popover-shadow, var(--gs-shadow-raised))
    );
    font: inherit;
    letter-spacing: inherit;
    /* Aligned to the field's box, not the trigger: both are in this shadow root, so the name
       resolves (CLAUDE.md section 5, anchored popups: anchor-name is tree-scoped). */
    position-anchor: --_gs-color-picker-field;
  }

  [part='panel']:popover-open {
    display: flex;
  }

  [part='panel'][data-placement='block-end'] {
    margin-block-start: var(--gs-popover-offset, var(--gs-space-1));
  }

  [part='panel'][data-placement='block-start'] {
    margin-block-end: var(--gs-popover-offset, var(--gs-space-1));
  }
`,yg=m`
  [part='field-box'] {
    display: flex;
    align-items: center;
    gap: var(--gs-space-1);
    box-sizing: border-box;
    min-block-size: var(--_control-min-size);
    padding-block: var(--_padding-block);
    padding-inline: var(--_padding-inline) var(--gs-space-1);
    anchor-name: --_gs-color-picker-field;
    cursor: text;
  }

  /* The box: the popup's field-box, or the inline field itself (it has no trigger beside it). */
  [part='field-box'],
  :host([inline]) [part='field'] {
    border: var(--_border-width) solid var(--_border-color);
    border-radius: var(--_radius);
    background-color: var(--_bg);
    transition-property: border-color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part='field'] {
    flex: 1;
    box-sizing: border-box;
    /* No intrinsic width (Firefox gives a text input one), so the picker never overflows a
       narrow container; it grows into the box. */
    inline-size: var(--gs-space-0);
    min-inline-size: var(--gs-space-0);
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    border: none;
    background: none;
    color: inherit;
    font: inherit;
    /* Never below 16px: Safari on iOS zooms in on smaller text (CLAUDE.md section 4). */
    font-size: max(var(--gs-scale-font-16), var(--_font-size));
    letter-spacing: inherit;
    appearance: none;
  }

  /* Color values are code, written left to right; the text lines up with the page (6.4). */
  :host(:dir(rtl)) [part='field'] {
    text-align: end;
  }

  :host([inline]) [part='field'] {
    flex: none;
    inline-size: 100%;
    min-block-size: var(--_control-min-size);
    padding-block: var(--_padding-block);
    padding-inline: var(--_padding-inline);
  }

  /* The box draws the ring instead, so the field's own outline isn't needed (CLAUDE.md 3.5). */
  [part='field']:focus {
    outline: none;
  }

  [part='field-box']:has([part='field']:focus),
  :host([inline]) [part='field']:focus {
    outline: var(--_ring-width) solid var(--_ring-color);
    outline-offset: var(--_ring-offset);
  }

  @media (hover: hover) {
    :host(:not(:state(disabled)):not([readonly])) [part='field-box']:hover,
    :host([inline]:not(:state(disabled)):not([readonly])) [part='field']:hover {
      border-color: var(--_border-color-hover);
    }
  }

  :host(:state(user-invalid)) [part='field-box'],
  :host([inline]:state(user-invalid)) [part='field'] {
    border-color: var(--_border-color-invalid);
  }

  :host([readonly]) [part='field-box'],
  :host([inline][readonly]) [part='field'] {
    background-color: var(--_bg-readonly);
    cursor: default;
  }

  :host(:state(disabled)) [part='field-box'],
  :host([inline]:state(disabled)) [part='field'] {
    border-color: var(--_fg-disabled);
    background-color: var(--_bg-disabled);
    cursor: default;
  }

  :host(:state(disabled)) [part='field'],
  :host(:state(disabled)) [part='label'],
  :host(:state(disabled)) [part='hint'] {
    color: var(--_fg-disabled);
  }

  /* The trigger: inside the field's box at its inline end (assumption 6). */
  [part='trigger'],
  [part='eyedropper'] {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    inline-size: var(--_button);
    block-size: var(--_button);
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    border: none;
    border-radius: var(--_button-radius);
    background: none;
    color: var(--_fg);
    font: inherit;
    cursor: pointer;
  }

  [part='trigger']:focus-visible,
  [part='eyedropper']:focus-visible {
    outline: var(--_ring-width) solid var(--_ring-color);
    outline-offset: var(--gs-space-0);
  }

  [part='trigger']:focus:not(:focus-visible),
  [part='eyedropper']:focus:not(:focus-visible) {
    outline: none;
  }

  :host([open]) [part='trigger'] {
    background-color: var(--_button-bg-hover);
  }

  @media (hover: hover) {
    [part='trigger']:not(:disabled):hover,
    [part='eyedropper']:not(:disabled):hover {
      background-color: var(--_button-bg-hover);
    }
  }

  [part='trigger']:disabled,
  [part='eyedropper']:disabled {
    color: var(--_fg-disabled);
    cursor: default;
  }

  [part='trigger-swatch'] {
    display: block;
    box-sizing: border-box;
    inline-size: var(--gs-size-control-xs);
    block-size: var(--gs-size-control-xs);
    border: var(--gs-border-width) solid var(--_edge);
    border-radius: var(--_swatch-radius);
    background: linear-gradient(var(--_gs-cp-color), var(--_gs-cp-color)), var(--_checker);
  }

  [part='eyedropper'] {
    align-self: start;
  }

  /* Into the box's block padding, as Input's buttons, so the field stays 40px tall. */
  [part='trigger'] {
    margin-block: calc(-1 * var(--gs-space-1));
  }

  [part='eyedropper'] svg {
    display: block;
    inline-size: var(--_icon);
    block-size: var(--_icon);
  }
`,wg=m`
  /* The area: white to the hue across, transparent to black down (spec, Tokens). */
  [part='area'] {
    position: relative;
    box-sizing: border-box;
    inline-size: 100%;
    block-size: var(--_area-block);
    flex: none;
    border: var(--gs-border-width) solid var(--_edge);
    border-radius: var(--_area-radius);
    background:
      linear-gradient(to top, rgb(0 0 0), rgb(0 0 0 / 0)),
      linear-gradient(var(--_across), rgb(255 255 255), var(--_gs-cp-hue));
    cursor: crosshair;
    /* The component handles the pointer for both axes at once (Stage 5), so its two ranges
       take none, and a drag on a touch screen doesn't scroll the page. */
    touch-action: none;
  }

  /* Each range covers half the square, saturation the block-start half and brightness the
     block-end half, so touch screen readers find both (Flagged risks, touch screen readers). */
  [part='area'] input {
    position: absolute;
    inset-inline: var(--gs-space-0);
    inline-size: 100%;
    block-size: 50%;
    margin: var(--gs-space-0);
    opacity: 0;
    appearance: none;
    pointer-events: none;
  }

  [part='saturation'] {
    inset-block-start: var(--gs-space-0);
  }

  [part='brightness'] {
    inset-block-end: var(--gs-space-0);
  }

  [part='area-thumb'] {
    position: absolute;
    box-sizing: border-box;
    inline-size: var(--_thumb);
    block-size: var(--_thumb);
    inset-inline-start: calc(var(--_gs-cp-s) * 100%);
    inset-block-start: calc((1 - var(--_gs-cp-v)) * 100%);
    margin-inline-start: calc(var(--_thumb) / -2);
    margin-block-start: calc(var(--_thumb) / -2);
    border: var(--gs-border-width) solid var(--_thumb-outer);
    border-radius: var(--gs-radius-full);
    background: radial-gradient(
      closest-side,
      var(--_gs-cp-solid) calc(100% - var(--_thumb-ring)),
      var(--_thumb-inner) 0
    );
    pointer-events: none;
  }

  [part='area']:has(input:focus-visible) [part='area-thumb'] {
    outline: var(--_ring-width) solid var(--_ring-color);
    outline-offset: var(--_ring-offset);
  }

  /* Hue and opacity: native ranges drawn by the picker (Slider's technique). */
  [part='hue'],
  [part='alpha'] {
    display: block;
    flex: none;
    box-sizing: border-box;
    inline-size: 100%;
    /* At least 24px tall: a 24 × 24 target around the thumb (WCAG 2.5.8). */
    block-size: var(--gs-target-size-min);
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    background: none;
    border-radius: var(--gs-radius-full);
    cursor: pointer;
    appearance: none;
    -webkit-appearance: none;
  }

  /* The ramp's stops run between the thumb's centers at each end, so the thumb sits on its hue. */
  [part='hue'] {
    --_t: calc(var(--_thumb) / 2);
    --_s: calc((100% - var(--_thumb)) / 6);
    --_fill: linear-gradient(
      var(--_across),
      rgb(255 0 0) var(--_t),
      rgb(255 255 0) calc(var(--_t) + var(--_s)),
      rgb(0 255 0) calc(var(--_t) + 2 * var(--_s)),
      rgb(0 255 255) calc(var(--_t) + 3 * var(--_s)),
      rgb(0 0 255) calc(var(--_t) + 4 * var(--_s)),
      rgb(255 0 255) calc(var(--_t) + 5 * var(--_s)),
      rgb(255 0 0) calc(100% - var(--_t))
    );
  }

  [part='alpha'] {
    --_fill:
      linear-gradient(
        var(--_across),
        var(--_gs-cp-clear) calc(var(--_thumb) / 2),
        var(--_gs-cp-solid) calc(100% - var(--_thumb) / 2)
      ),
      var(--_checker);
  }

  [part='hue']::-webkit-slider-runnable-track,
  [part='alpha']::-webkit-slider-runnable-track {
    box-sizing: border-box;
    block-size: var(--_track);
    border: var(--gs-border-width) solid var(--_edge);
    border-radius: var(--gs-radius-full);
    background: var(--_fill);
  }

  [part='hue']::-moz-range-track,
  [part='alpha']::-moz-range-track {
    box-sizing: border-box;
    block-size: var(--_track);
    border: var(--gs-border-width) solid var(--_edge);
    border-radius: var(--gs-radius-full);
    background: var(--_fill);
  }

  /* Thumbs: the ring around the color (assumption 8), centered on the track. */
  [part='hue']::-webkit-slider-thumb,
  [part='alpha']::-webkit-slider-thumb {
    box-sizing: border-box;
    inline-size: var(--_thumb);
    block-size: var(--_thumb);
    margin-block-start: calc((var(--_track) - var(--_thumb)) / 2 - var(--gs-border-width));
    border: var(--gs-border-width) solid var(--_thumb-outer);
    border-radius: var(--gs-radius-full);
    background: radial-gradient(
      closest-side,
      var(--_thumb-fill) calc(100% - var(--_thumb-ring)),
      var(--_thumb-inner) 0
    );
    -webkit-appearance: none;
    appearance: none;
  }

  [part='hue']::-moz-range-thumb,
  [part='alpha']::-moz-range-thumb {
    box-sizing: border-box;
    inline-size: var(--_thumb);
    block-size: var(--_thumb);
    border: var(--gs-border-width) solid var(--_thumb-outer);
    border-radius: var(--gs-radius-full);
    background: radial-gradient(
      closest-side,
      var(--_thumb-fill) calc(100% - var(--_thumb-ring)),
      var(--_thumb-inner) 0
    );
  }

  [part='hue'] {
    --_thumb-fill: var(--_gs-cp-hue);
  }

  [part='alpha'] {
    --_thumb-fill: var(--_gs-cp-color);
  }

  [part='hue']:focus-visible,
  [part='alpha']:focus-visible {
    outline: var(--_ring-width) solid var(--_ring-color);
    outline-offset: var(--_ring-offset);
  }

  [part='hue']:focus:not(:focus-visible),
  [part='alpha']:focus:not(:focus-visible) {
    outline: none;
  }

  /* Swatches: 32px squares in rows (assumption 10), the native radios over them. */
  [part='swatches'] {
    display: flex;
    flex-wrap: wrap;
    gap: var(--gs-space-2);
    min-inline-size: var(--gs-space-0);
    margin: var(--gs-space-0);
    /* Room for the checked and focus rings, which sit outside the swatches. */
    padding: var(--gs-space-0);
    border: none;
  }

  [part='swatch'] {
    position: relative;
    display: block;
    box-sizing: border-box;
    inline-size: var(--_swatch);
    block-size: var(--_swatch);
    border: var(--gs-border-width) solid var(--_swatch-edge);
    border-radius: var(--_swatch-radius);
    background: linear-gradient(var(--_gs-cp-swatch), var(--_gs-cp-swatch)), var(--_checker);
    cursor: pointer;
  }

  [part='swatch'] input {
    position: absolute;
    inset: var(--gs-space-0);
    inline-size: 100%;
    block-size: 100%;
    margin: var(--gs-space-0);
    opacity: 0;
    appearance: none;
    cursor: inherit;
  }

  /* The check mark: the state isn't shown by the ring's color alone (assumption 9). */
  [part='swatch'] svg {
    position: absolute;
    inset: var(--gs-space-0);
    display: none;
    inline-size: var(--_icon);
    block-size: var(--_icon);
    margin: auto;
    color: var(--_mark-light);
    pointer-events: none;
  }

  [part='swatch'][data-mark='dark'] svg {
    color: var(--_mark-dark);
  }

  [part='swatch']:has(input:checked) svg {
    display: block;
  }

  /* The checked ring: 2px, 2px outside the swatch's edge. */
  [part='swatch']:has(input:checked)::before {
    content: '';
    position: absolute;
    inset: calc(
      -1 * (var(--gs-border-width) + var(--_ring-offset) + var(--gs-border-width-strong))
    );
    border: var(--gs-border-width-strong) solid var(--_checked);
    border-radius: calc(var(--_swatch-radius) + var(--gs-space-1));
    pointer-events: none;
  }

  [part='swatch']:has(input:focus-visible) {
    outline: var(--_ring-width) solid var(--_ring-color);
    outline-offset: var(--_ring-offset);
  }

  /* Focus on the checked swatch: outside the checked ring, so the move is still seen. */
  [part='swatch']:has(input:focus-visible:checked) {
    outline-offset: calc(2 * var(--_ring-offset) + var(--gs-border-width-strong));
  }

  @media (hover: hover) {
    :host(:not([readonly])) [part='swatch']:has(input:not(:disabled)):hover {
      border-color: var(--_swatch-edge-hover);
    }
  }

  [part='swatch']:has(input:disabled) {
    border-color: var(--_fg-disabled);
    cursor: default;
  }

  /* Read-only and disabled: no pointer cues on the drawn controls (assumptions 12, 13). */
  :host([readonly]) [part='area'],
  :host([readonly]) [part='swatch'] {
    cursor: default;
  }

  :host(:state(disabled)) [part='area'] {
    background: var(--_bg-disabled);
    cursor: default;
  }

  :host(:state(disabled)) [part='area-thumb'] {
    background: var(--_fg-disabled);
  }

  :host(:state(disabled)) [part='hue'],
  :host(:state(disabled)) [part='alpha'] {
    --_fill: var(--_bg-disabled);
    --_thumb-fill: var(--_fg-disabled);
    cursor: default;
  }
`,xg=m`
  @media (forced-colors: active) {
    :host {
      --_fg: FieldText;
      --_bg: Field;
      --_bg-readonly: Field;
      --_bg-disabled: Field;
      --_fg-disabled: GrayText;
      --_border-color: ButtonText;
      --_border-color-hover: Highlight;
      --_border-color-invalid: CanvasText;
      --_button-bg-hover: Field;
      --_edge: CanvasText;
      --_swatch-edge: CanvasText;
      --_swatch-edge-hover: Highlight;
      --_thumb-inner: Canvas;
      --_thumb-outer: CanvasText;
      /* The swatches keep their own colors, so the mark keeps the light or dark color chosen
         for each one, not the theme's (a dark theme's CanvasText is white). */
      --_mark-light: var(--gs-color-picker-thumb-inner-color, var(--gs-color-gray-0));
      --_mark-dark: var(--gs-color-picker-thumb-outer-color, var(--gs-color-gray-950));
      --_checked: Highlight;
      --_ring-color: Highlight;
      --gs-color-picker-hint-fg: CanvasText;
      --gs-color-picker-error-fg: CanvasText;
    }

    :host(:state(disabled)) {
      --_edge: GrayText;
      --_swatch-edge: GrayText;
      --_thumb-outer: GrayText;
    }

    /* The colors are the content: kept, with system-colored edges and rings (6.4). */
    [part='area'],
    [part='area-thumb'],
    [part='hue'],
    [part='alpha'],
    [part='trigger-swatch'],
    [part='swatch'] {
      forced-color-adjust: none;
    }

    [part='panel'] {
      --gs-color-picker-panel-bg: Canvas;
      --gs-color-picker-panel-border-color: CanvasText;
      color: CanvasText;
      /* Set directly, not through a token (CLAUDE.md section 5, Forced colors). */
      box-shadow: none;
    }
  }
`,vd=[mg,vg,yg,wg,xg];var oe=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Yn=["hex","rgb","hsl","oklch"],yd="#000000",io={r:0,g:0,b:0,a:1},wd=new Set;function oo(s,e){wd.has(s)||(wd.add(s),console.warn(e))}function xd(s,e){s.dispatchEvent(new Event(e,{bubbles:!0,composed:e==="input"}))}function kg(s){return s.parentNode instanceof ShadowRoot?s.parentNode.host:s.parentNode}function Wn(s,e){for(let t=e;t;t=kg(t))if(t===s)return!0;return!1}var kd=s=>Kn(s,"rgb",!0);function _g(s){let e=i=>i*s.a+(1-s.a),t=ro({r:e(s.r),g:e(s.g),b:e(s.b)}),r=ro({r:23/255,g:21/255,b:36/255});return so(t,r)>=so(t,1)}var os=s=>s.altKey||s.ctrlKey||s.metaKey;function _d(s){let e=ht(s);return e||(oo(`value:${s}`,`gs-color-picker: "${s}" is not a color it reads, so it uses #000000. Use hex, rgb(), hsl(), hwb(), oklch(), or a color name.`),io)}var V=class extends de(P(I(L(g)))){constructor(){super(...arguments),this.defaultValue=yd,this.format="hex",this.alpha=!1,this.inline=!1,this.eyedropper=!1,this.localize=new C(this),this.colorValue=io,this.dirty=!1,this.hsv={h:0,s:0,v:0},this.hsvKey="",this.typed=null,this.options=[],this.observer=new MutationObserver(()=>this.requestUpdate()),this.handleHostClick=e=>{e.composedPath()[0]!==this||this.isDisabled||this.focus()},this.closeCause=null,this.focusAfterUpdate=null,this.handleDocumentPointerDown=e=>{!this.open||e.composedPath().includes(this)||this.userClose(!0,"outside")},this.handleFocusOut=e=>{if(!this.open)return;let t=e.relatedTarget;!t||Wn(this,t)||this.userClose(!1,"focus")},this.handleBaseKeydown=e=>{e.key!=="Escape"||!this.open||e.defaultPrevented||os(e)||e.shiftKey||(e.preventDefault(),e.stopPropagation(),this.userClose())},this.handleAreaKeydown=e=>{if(os(e)||this.isDisabled)return;let t=e.currentTarget,r=t.dataset.axis,i=getComputedStyle(t).direction==="rtl",n={ArrowRight:["saturation",i?-1:1],ArrowLeft:["saturation",i?1:-1],ArrowUp:["brightness",1],ArrowDown:["brightness",-1],PageUp:[r,10],PageDown:[r,-10]}[e.key];if(!n)return;let[a,c]=n,d=this.area(a);d&&(d!==t&&(d.tabIndex=0,t.tabIndex=-1,d.focus()),!this.readOnly&&(e.preventDefault(),this.stepRange(d,Number(d.value)+c)))},this.handleAreaFocusOut=e=>{let t=e.relatedTarget,r=e.currentTarget;if(t&&r.contains(t))return;let i=this.area("saturation"),o=this.area("brightness");i&&(i.tabIndex=0),o&&(o.tabIndex=-1)},this.handleSliderKeydown=e=>{if(os(e)||this.isDisabled)return;let t=e.currentTarget,r=Number(t.max),i=Ut(e.key,{step:1,pageStep:Math.round((r+1)/10),rightToLeft:getComputedStyle(t).direction==="rtl"});i!==null&&(this.readOnly||(e.preventDefault(),this.stepRange(t,Number(t.value)+i)))},this.drag=null,this.handleAreaPointerDown=e=>{if(e.button!==0||this.isDisabled||os(e))return;let t=e.currentTarget;if(e.preventDefault(),this.area("saturation")?.focus(),!this.readOnly){try{t.setPointerCapture(e.pointerId)}catch{}this.drag={pointerId:e.pointerId},this.moveToPointer(t,e)}},this.handleAreaPointerMove=e=>{!this.drag||e.pointerId!==this.drag.pointerId||this.moveToPointer(e.currentTarget,e)},this.handleAreaPointerUp=e=>{!this.drag||e.pointerId!==this.drag.pointerId||(this.drag=null,this.fireChange())},this.handleFieldKeydown=e=>{if(!(e.isComposing||os(e))){if(e.key==="Enter"){if(e.repeat)return;if(this.typed!==null){this.commitTyped();return}Pt(e,()=>this.implicitSubmit());return}e.key==="Escape"&&this.typed!==null&&(e.preventDefault(),e.stopPropagation(),this.typed=null,this.requestUpdate())}},this.handleSwatchKeydown=e=>{let t=e.key.startsWith("Arrow");if(os(e)||e.isComposing){this.readOnly&&t&&e.preventDefault();return}let r=e.target;if(e.key==="Enter"){if(e.repeat)return;Pt(e,()=>{let d=this.form;d&&Ft(d)});return}let i=getComputedStyle(r).direction==="rtl",n={ArrowDown:1,ArrowUp:-1,ArrowRight:i?-1:1,ArrowLeft:i?1:-1}[e.key];if(!n)return;e.preventDefault();let a=[...this.renderRoot.querySelectorAll('[part="swatches"] input')],c=a.indexOf(r);for(let d=1;d<a.length;d++){let p=a[(c+n*d+a.length*d)%a.length];if(!p.disabled){p.focus(),this.readOnly||p.click();return}}},this.changePending=!1,this.handleRangeChange=e=>{e.stopPropagation(),this.fireChange()},this.handleOptionChange=e=>{e.stopPropagation(),this.requestUpdate()},this.stopInner=e=>{e.stopPropagation()},this.handleRangeInput=e=>{e.stopPropagation();let t=e.target,r=Number(t.value);if(this.readOnly){this.requestUpdate();return}let i=t.dataset.axis;if(i==="alpha"){this.commitColor({...this.currentColor,a:r/100},{commit:!1});return}let o={...this.hsv};i==="saturation"?o.s=r/100:i==="brightness"?o.v=r/100:o.h=r,this.hsv=o;let[n,a,c]=to(o);this.commitColor({r:n,g:a,b:c,a:this.currentColor.a},{fromHsv:!0,commit:!1})},this.handleFieldInput=e=>{e.stopPropagation(),this.typed=e.target.value},this.handleFieldChange=e=>{e.stopPropagation(),this.commitTyped()},this.handleSwatchClick=e=>{this.readOnly&&e.preventDefault()},this.handleSwatchChange=e=>{e.stopPropagation();let t=Number(e.target.dataset.index),r=this.options[t],i=r?ht(this.optionValue(r)):null;i&&this.commitColor(i)},this.handleTriggerClick=e=>{A(e,()=>{this.isDisabled||this.readOnly||this.inline||(this.open?this.userClose():this.userOpen())})},this.handleEyedropperClick=async()=>{let e=window.EyeDropper;if(!e||this.readOnly||this.isDisabled)return;this.eyedropperAbort?.abort();let t=new AbortController;this.eyedropperAbort=t;try{let{sRGBHex:r}=await new e().open({signal:t.signal}),i=ht(r);i&&this.commitColor({...i,a:this.currentColor.a})}catch{}}}static{this.styles=[Re,he,vd]}get value(){return Kn(this.currentColor,this.format,this.alpha)}set value(e){let t=this.value;this.colorValue=_d(e==null?yd:String(e)),this.dirty=!0,this.typed=null,this.requestUpdate("value",t)}get currentColor(){let e=this.dirty?this.colorValue:ht(this.defaultValue)??io;return this.alpha?e:{...e,a:1}}get field(){return this.renderRoot?.querySelector('[part="field"]')??null}get trigger(){return this.renderRoot?.querySelector('[part="trigger"]')??null}get panel(){return this.renderRoot?.querySelector('[part="panel"]')??null}connectedCallback(){super.connectedCallback(),customElements.upgrade(this),this.observer.observe(this,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["value","disabled"]}),this.addEventListener(we,this.handleOptionChange),this.addEventListener("click",this.handleHostClick),this.hasUpdated&&this.open&&!this.inline&&(this.watchWhileOpen(),this.requestUpdate())}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),this.removeEventListener(we,this.handleOptionChange),this.eyedropperAbort?.abort(),this.stopWatchingWhileOpen(),this.drag=null}blur(){let e=this.shadowRoot?.activeElement;e instanceof HTMLElement&&e.blur()}focus(e){this.field?.focus(e)}[E](){return this.field}show(){!this.inline&&!this.isDisabled&&!this.readOnly&&super.show()}toggle(e){return this.inline||this.isDisabled||this.readOnly?!1:super.toggle(e)}formResetCallback(){super.formResetCallback(),this.dirty=!1,this.colorValue=io,this.typed=null,this.requestUpdate()}formStateRestoreCallback(e){typeof e=="string"&&ht(e)&&(this.value=e)}formValue(){let e=this.value;return{value:e,state:e}}validationTarget(){let e=this.field;return e?(e.readOnly=this.readOnly,e.disabled=this.isDisabled,e):null}syncFormState(){super.syncFormState();let e=this.field;!e||this.typed===null||this.isDisabled||this.readOnly||!this.internals.validity.valid||ht(this.typed)||this.internals.setValidity({badInput:!0},this.invalidMessage??this.localize.term("colorInvalid"),e)}applyReadOnly(){}get describedControl(){return this.field}willUpdate(e){super.willUpdate(e),this.options=[...this.children].filter(n=>{if(n.localName==="gs-option")return!0;let a=n.getAttribute("slot");return a!=="label"&&a!=="hint"&&oo("children","gs-color-picker: only gs-option children (swatches) and label and hint slots are used; other content is ignored."),!1}),e.has("alpha")&&!this.alpha&&this.dirty&&this.colorValue.a<1&&(this.colorValue={...this.colorValue,a:1}),this.inline&&this.open&&(this.open=!1);let t=T(),r=n=>{let a=this.renderRoot?.querySelector(`[part="${n}"]`);return!!(a&&t&&Wn(a,t))};e.has("inline")&&e.get("inline")!==void 0&&r("base")?this.focusAfterUpdate="field":e.has("open")&&!this.open&&this.closeCause!=="focus"&&r("panel")?this.focusAfterUpdate=this.closeCause==="outside"?"after-press":"trigger":this.options.length===0&&r("swatches")?this.focusAfterUpdate="field":e.has("alpha")&&!this.alpha&&r("alpha")?this.focusAfterUpdate="field":e.has("eyedropper")&&!this.eyedropper&&r("eyedropper")&&(this.focusAfterUpdate="field"),e.has("defaultValue")&&!ht(this.defaultValue)&&_d(this.defaultValue);let i=Bs({...this.currentColor,a:1});if(i!==this.hsvKey){let{r:n,g:a,b:c}=this.currentColor;this.hsv=md(n,a,c,this.hsv.h,this.hsv.s),this.hsvKey=i}let o=so(ro(this.currentColor),1);this.setCustomState("light",o<4.5),this.setCustomState("dark",o>=4.5)}updated(e){super.updated(e);let t=this.panel,r=this.trigger;t&&r&&(this.open?Oe(t,r):ye(t)),e.has("open")&&(this.open&&!this.inline?this.watchWhileOpen():this.stopWatchingWhileOpen());let i=this.focusAfterUpdate;this.focusAfterUpdate=null,i==="trigger"?this.trigger?.focus():i==="field"?this.field?.focus():i==="after-press"&&setTimeout(()=>{let o=T();this.open||(!o||o===document.body||Wn(this,o))&&this.trigger?.focus()}),!this.hasLabel&&!this.label&&oo("label",'gs-color-picker: it has no label, so its field and sliders have no name. Set label, or put the label in the "label" slot.')}get[mr](){return!0}watchWhileOpen(){document.addEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0})}stopWatchingWhileOpen(){document.removeEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0})}userOpen(){this.requestOpen(!0,!0,()=>this.area("saturation")?.focus())}userClose(e=!0,t=null){this.closeCause=t;try{this.requestOpen(!1,e)}finally{this.closeCause=null}}area(e){return this.renderRoot?.querySelector(`[part="${e}"]`)??null}stepRange(e,t){let r=Number(e.max),i=Math.min(r,Math.max(0,Math.round(t)));i!==Number(e.value)&&(e.value=String(i),e.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),e.dispatchEvent(new Event("change",{bubbles:!0})))}moveToPointer(e,t){let r=e.getBoundingClientRect();if(r.width===0||r.height===0)return;let i=b=>Math.min(1,Math.max(0,b)),o=i((t.clientX-r.left)/r.width);getComputedStyle(e).direction==="rtl"&&(o=1-o);let n=i((t.clientY-r.top)/r.height),a={...this.hsv,s:Math.round(o*100)/100,v:Math.round((1-n)*100)/100};if(a.s===this.hsv.s&&a.v===this.hsv.v)return;this.hsv=a;let[c,d,p]=to(a);this.commitColor({r:c,g:d,b:p,a:this.currentColor.a},{fromHsv:!0,commit:!1})}implicitSubmit(){let e=this.form;if(!e||Ft(e))return;[...e.elements].filter(r=>r[mr]===!0||r instanceof HTMLInputElement&&/^(text|search|url|tel|email|password|date|month|week|time|datetime-local|number)$/.test(r.type)).length===1&&e.requestSubmit()}commitColor(e,{fromHsv:t=!1,commit:r=!0}={}){let i=this.value;this.colorValue=e,this.dirty=!0,this.typed=null,t&&(this.hsvKey=Bs({...this.currentColor,a:1})),this.userValidity=!0,this.requestUpdate(),this.value!==i&&(xd(this,"input"),this.changePending=!0),r&&this.fireChange()}fireChange(){this.changePending&&(this.changePending=!1,xd(this,"change"))}commitTyped(){if(this.typed===null||this.readOnly)return;let e=ht(this.typed);if(!e){this.userValidity=!0,this.requestUpdate();return}this.commitColor(e)}optionValue(e){return e.getAttribute("value")??M(e)}valueText(e,t){let r=this.valueFormatter?.(e,t);return r!==void 0?r:t==="hue"?Tr(e,{style:"unit",unit:"degree",unitDisplay:"narrow",maximumFractionDigits:0},this):Tr(e/100,{style:"percent",maximumFractionDigits:0},this)}renderRange(e,t,r,i){let o=this.isDisabled;return h`<input
      part=${e}
      type="range"
      data-axis=${e}
      min="0"
      max=${r}
      step="1"
      .value=${R(String(t))}
      tabindex=${e==="brightness"?"-1":u}
      ?disabled=${o}
      aria-labelledby=${`label-text ${i}`}
      aria-valuetext=${this.valueText(t,e)}
      aria-readonly=${this.readOnly&&!o?"true":u}
      @input=${this.handleRangeInput}
      @change=${this.handleRangeChange}
      @keydown=${e==="saturation"||e==="brightness"?this.handleAreaKeydown:this.handleSliderKeydown}
    />`}colorStyle(){let e=c=>Math.round(c*255),[t,r,i]=[this.currentColor.r,this.currentColor.g,this.currentColor.b].map(e),[o,n,a]=to({h:this.hsv.h,s:1,v:1}).map(e);return[`--_gs-cp-color: ${kd(this.currentColor)}`,`--_gs-cp-solid: rgb(${t} ${r} ${i})`,`--_gs-cp-clear: rgb(${t} ${r} ${i} / 0)`,`--_gs-cp-hue: rgb(${o} ${n} ${a})`,`--_gs-cp-s: ${Math.round(this.hsv.s*100)/100}`,`--_gs-cp-v: ${Math.round(this.hsv.v*100)/100}`].join("; ")}renderControls(){let e=Math.round(this.hsv.s*100),t=Math.round(this.hsv.v*100),r=Math.round(this.hsv.h)%360,i=Math.round(this.currentColor.a*100);return h`<div
        part="area"
        @pointerdown=${this.handleAreaPointerDown}
        @pointermove=${this.handleAreaPointerMove}
        @pointerup=${this.handleAreaPointerUp}
        @pointercancel=${this.handleAreaPointerUp}
        @focusout=${this.handleAreaFocusOut}
      >
        ${this.renderRange("saturation",e,100,"saturation-name")}
        ${this.renderRange("brightness",t,100,"brightness-name")}
        <div part="area-thumb" aria-hidden="true"></div>
      </div>
      ${this.renderRange("hue",r,359,"hue-name")}
      ${this.alpha?this.renderRange("alpha",i,100,"alpha-name"):u}`}renderSwatches(){if(this.options.length===0)return u;let e=Bs(this.currentColor),t=this.isDisabled;return h`<fieldset
      part="swatches"
      role="radiogroup"
      aria-labelledby="label-text swatches-name"
      aria-readonly=${this.readOnly&&!t?"true":u}
      ?disabled=${t}
    >
      ${this.options.map((r,i)=>{let o=ht(this.optionValue(r)),n=o?Bs(this.alpha?o:{...o,a:1}):"",a=o&&_g(o)?"dark":"light";return h`<label
          part="swatch"
          data-mark=${a}
          style=${o?`--_gs-cp-swatch: ${kd(o)}`:u}
        >
          <input
            type="radio"
            name="swatch"
            data-index=${i}
            .checked=${R(n===e)}
            ?disabled=${t||r.hasAttribute("disabled")||!o}
            @click=${this.handleSwatchClick}
            @input=${this.stopInner}
            @change=${this.handleSwatchChange}
            @keydown=${this.handleSwatchKeydown}
          />${Ie("check")}<span class="visually-hidden">${this.swatchName(r)}</span>
        </label>`})}
    </fieldset>`}swatchName(e){let t=M(e).trim();return t||(oo("swatch-name","gs-color-picker: a gs-option has no text, so its swatch is named by its value. Give each swatch a name people know it by."),this.optionValue(e))}renderEyedropper(){return!this.eyedropper||!("EyeDropper"in window)?u:h`<button
      part="eyedropper"
      type="button"
      aria-label=${this.eyedropperLabel??this.localize.term("pickFromScreen")}
      ?disabled=${this.isDisabled}
      @click=${this.handleEyedropperClick}
    >
      ${Ie("eyedropper")}
    </button>`}renderField(){let e=this.isDisabled;return h`<input
      part="field"
      id="field"
      type="text"
      dir="ltr"
      autocomplete="off"
      spellcheck="false"
      .value=${R(this.typed??this.value)}
      ?readonly=${this.readOnly}
      ?disabled=${e}
      aria-labelledby="label-text"
      @input=${this.handleFieldInput}
      @change=${this.handleFieldChange}
      @keydown=${this.handleFieldKeydown}
    />`}renderNames(){let e=this.localize.term.bind(this.localize);return h`<span hidden id="trigger-name">${this.triggerLabel??e("chooseColor")}</span>
      <span hidden id="saturation-name">${this.saturationLabel??e("colorSaturation")}</span>
      <span hidden id="brightness-name">${this.brightnessLabel??e("colorBrightness")}</span>
      <span hidden id="hue-name">${this.hueLabel??e("colorHue")}</span>
      <span hidden id="alpha-name">${this.alphaLabel??e("colorOpacity")}</span>
      <span hidden id="swatches-name">${this.swatchesLabel??e("colorSwatches")}</span>`}renderLabelText(){return h`<span id="label-text" class=${this.hideLabel?"visually-hidden":""}
      ><slot name="label" @slotchange=${this.handleSlotChange}>${this.label??""}</slot></span
    >`}renderMessages(){return h`<div part="hint" id="hint" ?hidden=${!this.hasHint}>
        <slot name="hint" @slotchange=${this.handleSlotChange}>${this.hint??""}</slot>
      </div>
      ${this.renderError()}`}render(){let e=this.isDisabled;return this.inline?h`<fieldset part="base" style=${this.colorStyle()} ?disabled=${e}>
        <legend part="label">${this.renderLabelText()}</legend>
        ${this.renderNames()} ${this.renderControls()} ${this.renderField()}
        ${this.renderMessages()} ${this.renderSwatches()} ${this.renderEyedropper()}
      </fieldset>`:h`<div
      part="base"
      style=${this.colorStyle()}
      @keydown=${this.handleBaseKeydown}
      @focusout=${this.handleFocusOut}
    >
      <label part="label" for="field">${this.renderLabelText()}</label>
      ${this.renderNames()}
      <div part="field-box">
        ${this.renderField()}
        <button
          part="trigger"
          type="button"
          aria-haspopup="dialog"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="panel"
          aria-labelledby="label-text trigger-name"
          ?disabled=${e}
          @click=${this.handleTriggerClick}
        >
          <span part="trigger-swatch" aria-hidden="true"></span>
        </button>
      </div>
      ${this.renderMessages()}
      <div
        part="panel"
        id="panel"
        role="dialog"
        popover="manual"
        data-placement="block-end"
        data-align="start"
        aria-labelledby="label-text"
      >
        ${this.renderControls()} ${this.renderSwatches()} ${this.renderEyedropper()}
      </div>
    </div>`}};oe([l({attribute:"value",reflect:!0,useDefault:!0})],V.prototype,"defaultValue",void 0);oe([l({reflect:!0,useDefault:!0,converter:S("gs-color-picker",Yn,"hex","format")})],V.prototype,"format",void 0);oe([l({type:Boolean,reflect:!0})],V.prototype,"alpha",void 0);oe([l({type:Boolean,reflect:!0})],V.prototype,"inline",void 0);oe([l({type:Boolean,reflect:!0})],V.prototype,"eyedropper",void 0);oe([l({attribute:"trigger-label"})],V.prototype,"triggerLabel",void 0);oe([l({attribute:"saturation-label"})],V.prototype,"saturationLabel",void 0);oe([l({attribute:"brightness-label"})],V.prototype,"brightnessLabel",void 0);oe([l({attribute:"hue-label"})],V.prototype,"hueLabel",void 0);oe([l({attribute:"alpha-label"})],V.prototype,"alphaLabel",void 0);oe([l({attribute:"swatches-label"})],V.prototype,"swatchesLabel",void 0);oe([l({attribute:"eyedropper-label"})],V.prototype,"eyedropperLabel",void 0);oe([l({attribute:"invalid-message"})],V.prototype,"invalidMessage",void 0);oe([l({attribute:!1})],V.prototype,"valueFormatter",void 0);V=oe([f("gs-color-picker")],V);var Vs=Symbol("gesso.tagItem"),no=Symbol("gesso.tagLabel");function ao(s){return s instanceof HTMLElement&&typeof s[Vs]=="function"}var Cd=m`
  :host {
    display: inline-flex;
    max-inline-size: 100%;
    vertical-align: middle;
    --_gs-tag-tone-bg: var(--gs-color-surface-raised);
    --_gs-tag-tone-fg: var(--gs-color-text);
    --_gs-tag-tone-border: var(--gs-color-border);
  }

  :host([hidden]) {
    display: none;
  }

  :host([variant='info']) {
    --_gs-tag-tone-bg: var(--gs-color-info-bg);
    --_gs-tag-tone-fg: var(--gs-color-info-fg);
    --_gs-tag-tone-border: var(--gs-color-info-border);
  }

  :host([variant='success']) {
    --_gs-tag-tone-bg: var(--gs-color-success-bg);
    --_gs-tag-tone-fg: var(--gs-color-success-fg);
    --_gs-tag-tone-border: var(--gs-color-success-border);
  }

  :host([variant='warning']) {
    --_gs-tag-tone-bg: var(--gs-color-warning-bg);
    --_gs-tag-tone-fg: var(--gs-color-warning-fg);
    --_gs-tag-tone-border: var(--gs-color-warning-border);
  }

  :host([variant='danger']) {
    --_gs-tag-tone-bg: var(--gs-color-danger-bg);
    --_gs-tag-tone-fg: var(--gs-color-danger-fg);
    --_gs-tag-tone-border: var(--gs-color-danger-border);
  }

  [part='base'] {
    --_gs-tag-bg: var(--gs-tag-bg, var(--_gs-tag-tone-bg));
    --_gs-tag-fg: var(--gs-tag-fg, var(--_gs-tag-tone-fg));
    --_gs-tag-border-width: var(--gs-tag-border-width, var(--gs-border-width));
    display: inline-flex;
    align-items: center;
    gap: var(--gs-tag-gap, var(--gs-space-1));
    box-sizing: border-box;
    min-inline-size: 0;
    max-inline-size: 100%;
    min-block-size: var(--gs-tag-min-block-size, var(--gs-size-control-xs));
    padding-inline: var(--gs-tag-padding-inline, var(--gs-space-2));
    border: var(--_gs-tag-border-width) solid var(--gs-tag-border-color, var(--_gs-tag-tone-border));
    /* Half the minimum height: a pill on one line, a rounded box when the text wraps, so wrapped
       lines don't run into round ends (Stage 6; radius-full clipped them). */
    border-radius: var(
      --gs-tag-radius,
      calc(var(--gs-tag-min-block-size, var(--gs-size-control-xs)) / 2)
    );
    background-color: var(--_gs-tag-bg);
    color: var(--_gs-tag-fg);
    font-size: var(--gs-tag-font-size, var(--gs-type-label-sm-font-size));
    line-height: var(--gs-tag-line-height, var(--gs-type-label-sm-line-height));
    font-weight: var(--gs-tag-font-weight, var(--gs-type-label-sm-font-weight));
    letter-spacing: var(--gs-tag-letter-spacing, var(--gs-type-label-sm-letter-spacing));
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
    padding-block: calc(var(--gs-space-1) / 2);
    overflow-wrap: anywhere;
  }

  [part='remove'] {
    --_gs-tag-remove-size: max(
      var(--gs-tag-remove-size, var(--gs-size-control-xs)),
      var(--gs-size-control-xs)
    );
    display: inline-grid;
    place-items: center;
    flex: none;
    box-sizing: border-box;
    inline-size: var(--_gs-tag-remove-size);
    block-size: var(--_gs-tag-remove-size);
    margin-block: calc(-1 * var(--_gs-tag-border-width));
    margin-inline: 0 calc(-1 * var(--_gs-tag-border-width));
    padding: 0;
    border: 0;
    border-radius: var(--gs-tag-remove-radius, var(--gs-radius-full));
    background-color: transparent;
    color: var(--gs-tag-remove-color, var(--_gs-tag-fg));
    font: inherit;
    cursor: pointer;
    appearance: none;
    transition-property: background-color, color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part='remove-icon'] {
    inline-size: var(--gs-size-icon-inline);
    block-size: var(--gs-size-icon-inline);
  }

  /* Hover only on devices that hover, so touch doesn't leave a sticky fill. */
  @media (hover: hover) {
    [part='remove']:hover:not(:disabled) {
      background-color: var(--gs-tag-remove-bg-hover, var(--_gs-tag-fg));
      color: var(--gs-tag-remove-color-hover, var(--_gs-tag-bg));
    }
  }

  [part='remove']:active:not(:disabled) {
    background-color: var(--gs-tag-remove-bg-hover, var(--_gs-tag-fg));
    color: var(--gs-tag-remove-color-hover, var(--_gs-tag-bg));
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='remove']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-tag-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-tag-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-tag-focus-ring-offset, var(--gs-focus-ring-offset));
  }

  [part='remove']:focus:not(:focus-visible) {
    outline-style: none;
  }

  /* Disabled: the tone is dropped, and the edge takes the disabled text color. */
  :host([disabled]) [part='base'] {
    --_gs-tag-bg: var(--gs-tag-disabled-bg, var(--gs-color-disabled-bg));
    --_gs-tag-fg: var(--gs-tag-disabled-fg, var(--gs-color-disabled-fg));
    border-color: var(--_gs-tag-fg);
  }

  :host([disabled]) [part='remove'] {
    color: var(--_gs-tag-fg);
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
      --gs-tag-bg: Canvas;
      --gs-tag-fg: CanvasText;
      --gs-tag-border-color: CanvasText;
      --gs-tag-remove-color: ButtonText;
      --gs-tag-remove-bg-hover: Highlight;
      --gs-tag-remove-color-hover: HighlightText;
      --gs-tag-disabled-bg: Canvas;
      --gs-tag-disabled-fg: GrayText;
    }

    [part='base'] {
      --_gs-tag-border-width: max(
        var(--gs-tag-border-width, var(--gs-border-width)),
        var(--gs-border-width)
      );
    }
  }
`,zd=m`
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
    gap: var(--gs-tag-group-gap, var(--gs-space-2));
    min-block-size: var(--gs-tag-min-block-size, var(--gs-size-control-xs));
    border-radius: var(--gs-tag-group-radius, var(--gs-radius-box));
  }

  /* The host takes focus only through its temporary tabindex; the ring is drawn on base. */
  :host(:focus) {
    outline: none;
  }

  :host(:focus-visible) [part='base'] {
    outline-style: solid;
    outline-width: var(--gs-tag-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-tag-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-tag-focus-ring-offset, var(--gs-focus-ring-offset));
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
`;var lo=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function Cg(s){s.role="list"}function zg(){let s=document.activeElement;return s===null||s===document.body}var $r=class extends g{static{this.styles=zd}constructor(){super(),this.internals=this.attachInternals(),this.localize=new C(this),this.statusText="",this.pending=new Map,this.childObserver=new MutationObserver(e=>this.handleMutations(e)),this.statusFrame=0,this.label="",Cg(this.internals),this.addEventListener("gs-remove",e=>this.handleRemove(e))}connectedCallback(){super.connectedCallback(),this.childObserver.observe(this,{childList:!0})}disconnectedCallback(){super.disconnectedCallback(),this.childObserver.disconnect(),this.pending.clear(),cancelAnimationFrame(this.statusFrame)}willUpdate(e){e.has("label")&&(this.internals.ariaLabel=this.label===""?null:this.label)}handleRemove(e){let t=e.target;if(!(t instanceof Node)||!ao(t))return;let r=e.composedPath(),i=r.slice(r.indexOf(t)+1,r.indexOf(this));if(!(t.parentNode===this||t.parentNode===null&&r.includes(this)&&i.every(c=>c===this.shadowRoot||c.getRootNode?.()===this.shadowRoot)))return;let n=[...this.children],a=n.indexOf(t);this.pending.set(t,{label:t[no](),after:a<0?[]:n.slice(a+1),before:a<0?[]:n.slice(0,a).reverse()})}handleMutations(e){let t;for(let r of e)for(let i of r.removedNodes){if(!ao(i))continue;let o=this.pending.get(i);o&&(this.pending.delete(i),!i.isConnected&&(zg()&&this.focusAfterRemoval([...this.walk(r.nextSibling,"nextSibling"),...o.after,...this.walk(r.previousSibling,"previousSibling"),...o.before]),t=o.label))}t!==void 0&&this.announce(t)}walk(e,t){let r=[];for(let i=e;i&&i.parentNode===this;i=i[t])r.push(i);return r}focusAfterRemoval(e){for(let t of e){if(t.parentNode!==this||!ao(t))continue;let r=t[Vs]();if(r&&(r.focus(),r.getRootNode().activeElement===r))return}this.hasAttribute("tabindex")||(this.setAttribute("tabindex","-1"),this.addEventListener("blur",()=>this.removeAttribute("tabindex"),{once:!0})),this.focus()}announce(e){this.statusText="",cancelAnimationFrame(this.statusFrame),this.statusFrame=requestAnimationFrame(()=>{this.statusText=this.statusFormatter?.(e)??this.localize.term("tagRemoved",e).trim()})}render(){return h`<div part="base"><slot></slot></div>
      <span class="status" role="status">${this.statusText}</span>`}};lo([k()],$r.prototype,"statusText",void 0);lo([l()],$r.prototype,"label",void 0);lo([l({attribute:!1})],$r.prototype,"statusFormatter",void 0);$r=lo([f("gs-tag-group")],$r);var _t=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},co=["info","success","warning","danger"],Sg={fromAttribute(s){if(s!==null){if(co.includes(s))return s;re("gs-tag",s,co,"neutral")}},toAttribute(s){return s??null}},Tg=w`<svg part="remove-icon" aria-hidden="true" viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M4.5 4.5l7 7M11.5 4.5l-7 7"/></svg>`;function Sd(s,e){s.role=e?"listitem":null}var Td={empty:!1};function Eg(s,e){s.dispatchEvent(new CustomEvent("gs-remove",{bubbles:!0,composed:!0,detail:{value:e}}))}var Pe=class extends g{constructor(){super(...arguments),this.internals=this.attachInternals(),this.localize=new C(this),this.text="",this.hasStart=!1,this.textObserver=new MutationObserver(()=>this.requestUpdate()),this.removable=!1,this.disabled=!1,this.value="",this.handleRemoveClick=e=>{A(e,()=>{this.disabled||!this.removable||Eg(this,this.value)})}}static{this.styles=Cd}static{this.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0}}[no](){return this.readText()}[Vs](){return this.removable&&!this.disabled?this.removeButton:null}connectedCallback(){super.connectedCallback();let e=this.parentElement?.localName==="gs-tag-group";Sd(this.internals,e),e?this.internals.states.add("in-group"):this.internals.states.delete("in-group"),this.observeText()}disconnectedCallback(){super.disconnectedCallback(),Sd(this.internals,!1),this.internals.states.delete("in-group"),this.textObserver.disconnect()}willUpdate(e){this.text=this.readText(),this.hasStart=this.querySelector(':scope > [slot="start"]')!==null,e.has("removable")&&this.observeText()}updated(){this.text===""&&!Td.empty&&(Td.empty=!0,console.warn('<gs-tag>: a tag has no text. Its remove button is named "Remove" alone; give every tag a short label.'))}readText(){let e="";for(let t of this.childNodes)t instanceof Element&&t.hasAttribute("slot")||(e+=t.textContent??"");return e.replace(/\s+/g," ").trim()}observeText(){this.textObserver.disconnect(),this.removable&&this.isConnected&&this.textObserver.observe(this,{childList:!0,characterData:!0,subtree:!0})}removeName(){return this.removeLabel??this.localize.term("removeTag",this.text).trim()}render(){return h`<span part="base"
      ><span part="start" ?hidden=${!this.hasStart}
        ><slot name="start" @slotchange=${()=>this.requestUpdate()}></slot></span
      ><span part="label"><slot @slotchange=${()=>this.requestUpdate()}></slot></span>${this.removable?h`<button
              part="remove"
              type="button"
              aria-label=${this.removeName()}
              ?disabled=${this.disabled}
              @click=${this.handleRemoveClick}
            >
              ${Tg}
            </button>`:u}</span
    >`}};_t([k()],Pe.prototype,"text",void 0);_t([k()],Pe.prototype,"hasStart",void 0);_t([gi('[part="remove"]')],Pe.prototype,"removeButton",void 0);_t([l({type:Boolean,reflect:!0})],Pe.prototype,"removable",void 0);_t([l({type:Boolean,reflect:!0})],Pe.prototype,"disabled",void 0);_t([l({reflect:!0,converter:Sg})],Pe.prototype,"variant",void 0);_t([l()],Pe.prototype,"value",void 0);_t([l({attribute:"remove-label"})],Pe.prototype,"removeLabel",void 0);Pe=_t([f("gs-tag")],Pe);var Ed=m`
  :host {
    display: block;
    /* The narrowest it gets when nothing gives it a width, never wider than its container. */
    min-inline-size: min(var(--gs-timeline-min-inline-size, var(--gs-size-timeline)), 100%);
    /* Private: shared by the list's tracks and each item's marker column. */
    --_gs-timeline-axis-size: var(
      --gs-timeline-marker-icon-size,
      calc(var(--gs-size-icon) + 2 * var(--gs-space-1))
    );
  }

  :host([hidden]) {
    display: none;
  }

  /* The scroller's ring is drawn inside it, so an ancestor's overflow can't clip it (visual spec,
     assumption 9). Only a Tab stop while horizontal, overflowing, and holding nothing focusable. */
  [part='base']:focus-visible {
    outline: var(--gs-focus-ring-width) solid var(--gs-focus-ring-color);
    outline-offset: calc(-1 * var(--gs-focus-ring-width));
  }

  /* Measures the timeline's inline size for the narrow fallback (timeline.ts, measure()). */
  .sizer {
    block-size: 0;
  }

  [part='list'] {
    display: grid;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  [part='item'] {
    display: grid;
  }

  /* Vertical: columns. The opposite column is as wide as its widest content in start and end. */
  .vertical {
    grid-template-columns:
      [before-start] var(--gs-timeline-opposite-inline-size, auto)
      [before-end axis-start] var(--_gs-timeline-axis-size)
      [axis-end after-start] minmax(0, 1fr)
      [after-end];
  }

  .vertical.end {
    grid-template-columns:
      [before-start] minmax(0, 1fr)
      [before-end axis-start] var(--_gs-timeline-axis-size)
      [axis-end after-start] var(--gs-timeline-opposite-inline-size, auto)
      [after-end];
  }

  .vertical.alternate {
    grid-template-columns:
      [before-start] minmax(0, 1fr)
      [before-end axis-start] var(--_gs-timeline-axis-size)
      [axis-end after-start] minmax(0, 1fr)
      [after-end];
  }

  /* Stacked: the opposite moves into the event's column (decision E), so the before track is empty. */
  .vertical.stacked {
    grid-template-columns:
      [before-start] 0
      [before-end axis-start] var(--_gs-timeline-axis-size)
      [axis-end after-start] minmax(0, 1fr)
      [after-end];
  }

  .vertical [part='item'] {
    grid-column: before-start / after-end;
    grid-template-columns: subgrid;
  }

  /* Horizontal: rows, opposite above the axis and the event below (visual spec, assumption 7);
     items in a row, each at least --gs-timeline-item-min-inline-size wide (amendment V1), so a long
     timeline scrolls inside base instead of squeezing. */
  :host([orientation='horizontal']) [part='base'] {
    overflow-x: auto;
  }

  .horizontal {
    grid-auto-flow: column;
    grid-auto-columns: minmax(
      var(--gs-timeline-item-min-inline-size, var(--gs-size-timeline)),
      1fr
    );
    grid-template-rows:
      [before-start] auto
      [before-end axis-start] var(--_gs-timeline-axis-size)
      [axis-end after-start] auto
      [after-end];
  }

  .horizontal [part='item'] {
    grid-row: before-start / after-end;
    grid-template-rows: subgrid;
  }

  @media (forced-colors: active) {
    [part='base']:focus-visible {
      outline-color: Highlight;
    }
  }
`,$d=m`
  :host {
    /* The item's base is the grid item of the timeline's list item (see styles, above). */
    display: contents;
    --_gs-timeline-tone-marker: var(--gs-color-text-subtle);
    --_gs-timeline-tone-status: var(--gs-color-text);
  }

  :host([hidden]),
  [hidden] {
    display: none;
  }

  :host([variant='info']) {
    --_gs-timeline-tone-marker: var(--gs-color-info-icon);
    --_gs-timeline-tone-status: var(--gs-color-info-fg);
  }

  :host([variant='success']) {
    --_gs-timeline-tone-marker: var(--gs-color-success-icon);
    --_gs-timeline-tone-status: var(--gs-color-success-fg);
  }

  :host([variant='warning']) {
    --_gs-timeline-tone-marker: var(--gs-color-warning-icon);
    --_gs-timeline-tone-status: var(--gs-color-warning-fg);
  }

  :host([variant='danger']) {
    --_gs-timeline-tone-marker: var(--gs-color-danger-icon);
    --_gs-timeline-tone-status: var(--gs-color-danger-fg);
  }

  [part='base'] {
    --_gap: var(--gs-timeline-gap, var(--gs-space-6));
    --_axis-gap: var(--gs-timeline-axis-gap, var(--gs-space-3));
    --_axis-size: var(
      --gs-timeline-marker-icon-size,
      calc(var(--gs-size-icon) + 2 * var(--gs-space-1))
    );
    --_dot-size: var(--gs-timeline-marker-size, var(--gs-space-3));
    --_line: var(--gs-timeline-connector-width, var(--gs-border-width-strong));
    --_line-color: var(--gs-timeline-connector-color, var(--gs-color-border));
    --_line-gap: var(--gs-timeline-connector-gap, var(--gs-space-1));
    display: grid;
  }

  /* Vertical: a subgrid of the list's columns (alone, outside a timeline: its own three). */
  .vertical {
    grid-template-columns: subgrid;
    grid-template-rows: auto;
    grid-column: before-start / after-end;
  }

  .vertical.stacked {
    grid-template-rows: auto 1fr;
  }

  .vertical [part='axis'] {
    grid-column: axis;
    grid-row: 1 / -1;
  }

  .vertical.content-after [part='content'],
  .vertical.content-before [part='opposite'] {
    grid-column: after;
    grid-row: 1;
    padding-inline-start: var(--_axis-gap);
    text-align: start;
  }

  .vertical.content-before [part='content'],
  .vertical.content-after [part='opposite'] {
    grid-column: before;
    grid-row: 1;
    padding-inline-end: var(--_axis-gap);
    text-align: end;
  }

  /* Stacked: the opposite sits above the status and event in the after column, as it is read. */
  .vertical.stacked [part='opposite'] {
    grid-column: after;
    grid-row: 1;
    padding-inline: var(--_axis-gap) 0;
    text-align: start;
  }

  .vertical.stacked [part='content'] {
    grid-row: 2;
  }

  /* Space to the next item: inside the event's column, so the axis stretches through it. */
  .vertical [part='content'] {
    padding-block-end: var(--_gap);
  }

  /* Horizontal: a subgrid of the list's rows. */
  .horizontal {
    grid-template-rows: subgrid;
    grid-row: before-start / after-end;
  }

  .horizontal [part='opposite'] {
    grid-row: before;
    padding-block-end: var(--_axis-gap);
  }

  .horizontal [part='axis'] {
    grid-row: axis;
  }

  .horizontal [part='content'] {
    grid-row: after;
    padding-block-start: var(--_axis-gap);
  }

  .horizontal [part='opposite'],
  .horizontal [part='content'] {
    padding-inline-end: var(--_gap);
  }

  :host(:state(last)) [part='content'],
  :host(:state(last)) [part='opposite'] {
    padding-block-end: 0;
  }

  .horizontal [part='content'],
  .horizontal [part='opposite'] {
    padding-block-end: 0;
  }

  :host(:state(last)) .horizontal [part='content'],
  :host(:state(last)) .horizontal [part='opposite'] {
    padding-inline-end: 0;
  }

  [part='content'],
  [part='opposite'] {
    min-inline-size: 0;
    overflow-wrap: break-word;
  }

  [part='opposite'] {
    color: var(--gs-timeline-opposite-fg, var(--gs-color-text-subtle));
  }

  [part='status'] {
    color: var(--gs-timeline-status-fg, var(--_gs-timeline-tone-status));
    font-size: var(--gs-timeline-status-font-size, var(--gs-type-label-sm-font-size));
    line-height: var(--gs-timeline-status-line-height, var(--gs-type-label-sm-line-height));
    font-weight: var(--gs-timeline-status-font-weight, var(--gs-type-label-sm-font-weight));
    letter-spacing: var(
      --gs-timeline-status-letter-spacing,
      var(--gs-type-label-sm-letter-spacing)
    );
  }

  /* hide-status: the status is still read but isn't shown (decision C). 1px is part of the
     visually-hidden technique, not a theme value (as Input's hide-label). */
  :host([hide-status]) [part='status'] {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* The axis: the marker on the first line, then the connector to the next item. */
  [part='axis'] {
    display: flex;
    align-items: center;
  }

  .vertical [part='axis'] {
    flex-direction: column;
  }

  [part='marker'] {
    flex: none;
    display: grid;
    place-items: center;
    box-sizing: border-box;
    border-radius: var(--gs-radius-full);
    background: var(--gs-timeline-marker-bg, var(--_gs-timeline-tone-marker));
    color: var(--gs-timeline-marker-fg, var(--gs-color-text-inverse));
  }

  [part='marker'].dot {
    inline-size: var(--_dot-size);
    block-size: var(--_dot-size);
    --_marker-size: var(--_dot-size);
  }

  [part='marker'].icon {
    inline-size: var(--_axis-size);
    block-size: var(--_axis-size);
    --_marker-size: var(--_axis-size);
  }

  [part='marker'] ::slotted(*) {
    inline-size: var(--gs-size-icon);
    block-size: var(--gs-size-icon);
  }

  /* On the item's first line (amendment V2): half of one line minus the marker, never negative. */
  .vertical [part='marker'] {
    margin-block-start: var(
      --gs-timeline-marker-offset,
      max(0px, calc((1lh - var(--_marker-size)) / 2))
    );
  }

  .horizontal [part='marker'] {
    margin-inline-start: calc((var(--_axis-size) - var(--_marker-size)) / 2);
  }

  [part='connector'] {
    flex: 1 1 auto;
    background: var(--_line-color);
  }

  .vertical [part='connector'] {
    inline-size: var(--_line);
    margin-block-start: var(--_line-gap);
  }

  .horizontal [part='connector'] {
    block-size: var(--_line);
    margin-inline-start: var(--_line-gap);
  }

  :host(:state(last)) [part='connector'] {
    visibility: hidden;
  }

  /* marker-alignment="center": a line before the marker as well, so it sits mid-item. */
  .center [part='axis']::before {
    content: '';
    flex: 1 1 auto;
    background: var(--_line-color);
  }

  .center.vertical [part='axis']::before {
    inline-size: var(--_line);
    margin-block-end: var(--_line-gap);
  }

  .center.horizontal [part='axis']::before {
    block-size: var(--_line);
    margin-inline-end: var(--_line-gap);
  }

  .center [part='marker'] {
    margin: 0;
  }

  :host(:state(first)) .center [part='axis']::before {
    visibility: hidden;
  }

  @media (forced-colors: active) {
    :host {
      --gs-timeline-marker-bg: CanvasText;
      --gs-timeline-marker-fg: Canvas;
      --gs-timeline-connector-color: CanvasText;
      --gs-timeline-status-fg: CanvasText;
      --gs-timeline-opposite-fg: CanvasText;
    }

    /* Backgrounds would be forced to Canvas: the marker and lines draw in system colors already. */
    [part='marker'],
    [part='connector'],
    [part='axis']::before {
      forced-color-adjust: none;
    }
  }
`;var ho=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},js=["info","success","warning","danger"],$g={fromAttribute(s){if(s!==null){if(js.includes(s))return s;re("gs-timeline-item",s,js,"neutral")}},toAttribute(s){return s??null}},Ag={first:!0,last:!0,oppositeSide:!1,orientation:"vertical",contentSide:"after",stacked:!1,center:!1},Xn=Symbol("gesso.timelineItemState"),Ct=class extends g{constructor(){super(...arguments),this.internals=this.attachInternals(),this.hideStatus=!1,this.drawn=Ag,this.hasStatus=!1,this.hasOpposite=!1,this.hasIcon=!1,this.handleSlotChange=()=>{this.requestUpdate()}}static{this.styles=$d}[Xn](e){let t=this.internals.states,r=(o,n)=>n?t.add(o):t.delete(o);r("first",e.first),r("last",e.last),r("opposite-side",e.oppositeSide);let i=this.drawn;(i.orientation!==e.orientation||i.contentSide!==e.contentSide||i.stacked!==e.stacked||i.center!==e.center)&&(this.drawn=e,this.requestUpdate())}willUpdate(){this.hasStatus=!!this.status||this.querySelector(':scope > [slot="status"]')!==null,this.hasOpposite=this.querySelector(':scope > [slot="opposite"]')!==null,this.hasIcon=this.querySelector(':scope > [slot="marker"]')!==null}render(){return h`
      <div part="base" class=${this.layoutClasses()}>
        <div part="opposite" ?hidden=${!this.hasOpposite}>
          <slot name="opposite" @slotchange=${this.handleSlotChange}></slot>
        </div>
        <div part="axis" aria-hidden="true">
          <span part="marker" class=${this.hasIcon?"icon":"dot"}
            ><slot name="marker" @slotchange=${this.handleSlotChange}></slot
          ></span>
          <span part="connector"></span>
        </div>
        <div part="content">
          <div part="status" ?hidden=${!this.hasStatus}>
            <slot name="status" @slotchange=${this.handleSlotChange}
              >${this.status??u}</slot
            >
          </div>
          <slot></slot>
        </div>
      </div>
    `}layoutClasses(){let e=this.drawn;return[e.orientation,`content-${e.contentSide}`,e.stacked?"stacked":"",e.center?"center":""].filter(Boolean).join(" ")}};ho([l({reflect:!0,converter:$g})],Ct.prototype,"variant",void 0);ho([l()],Ct.prototype,"status",void 0);ho([l({type:Boolean,reflect:!0,attribute:"hide-status"})],Ct.prototype,"hideStatus",void 0);Ct=ho([f("gs-timeline-item")],Ct);var Gs=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};var Qn=["vertical","horizontal"],Zn=["start","end","alternate"],Jn=["start","center"],Ad=new Set;function Od(s,e){Ad.has(s)||(Ad.add(s),console.warn(e))}var Zt=class extends g{constructor(){super(...arguments),this.orientation="vertical",this.layout="start",this.markerAlignment="start",this.internals=this.attachInternals(),this.narrow=!1,this.items=[],this.childObserver=new MutationObserver(()=>this.requestUpdate()),this.resizeObserver=typeof ResizeObserver>"u"?null:new ResizeObserver(e=>{for(let t of e)t.target.classList.contains("sizer")&&this.measure(t);this.syncScroller()})}static{this.styles=Ed}static{this.shadowRootOptions={...g.shadowRootOptions,slotAssignment:"manual"}}measure(e){let t=e.contentBoxSize?.[0]?.inlineSize??e.contentRect.width,r=parseFloat(getComputedStyle(document.documentElement).fontSize)||16,i=t>0&&t<30*r;i!==this.narrow&&(this.narrow=i,i?this.internals.states.add("stacked"):this.internals.states.delete("stacked"),this.requestUpdate())}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.childObserver.observe(this,{childList:!0,subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.childObserver.disconnect(),this.resizeObserver?.disconnect()}firstUpdated(){for(let e of[".sizer",'[part="list"]']){let t=this.renderRoot.querySelector(e);t&&this.resizeObserver?.observe(t)}}willUpdate(){this.items=Array.from(this.children).filter(r=>r instanceof Ct),this.items.length<this.children.length&&Od("children","<gs-timeline>: only <gs-timeline-item> children are shown; other children are left out.");let{orientation:e,layout:t}=this.drawn();this.items.forEach((r,i)=>{let o=t==="alternate"&&i%2===1;r[Xn]({first:i===0,last:i===this.items.length-1,oppositeSide:o,orientation:e,contentSide:t==="end"||o?"before":"after",stacked:this.narrow,center:this.markerAlignment==="center"})})}drawn(){return this.narrow?{orientation:"vertical",layout:"start"}:this.orientation==="horizontal"?{orientation:"horizontal",layout:"start"}:{orientation:"vertical",layout:this.layout}}render(){return h`
      <div class="sizer" aria-hidden="true"></div>
      <div part="base">
        <ol
          part="list"
          role="list"
          aria-label=${this.label||u}
          class=${`${this.drawn().orientation} ${this.drawn().layout}${this.narrow?" stacked":""}`}
        >
          ${this.items.map(()=>h`<li part="item"><slot></slot></li>`)}
        </ol>
      </div>
    `}updated(){this.renderRoot.querySelectorAll('[part="item"] > slot').forEach((t,r)=>{let i=this.items[r];i&&t.assignedNodes()[0]!==i&&t.assign(i)}),this.syncScroller()}syncScroller(){let e=this.renderRoot.querySelector('[part="base"]');if(!e)return;if(!(this.drawn().orientation==="horizontal"&&Bt(e,this.items))){e.removeAttribute("tabindex"),e.removeAttribute("role"),e.removeAttribute("aria-label");return}this.label?(e.setAttribute("role","region"),e.setAttribute("aria-label",this.label)):(e.removeAttribute("role"),e.removeAttribute("aria-label"),Od("scroller-name","<gs-timeline>: a scrolling horizontal timeline is a Tab stop; give it a label to name it."))}};Gs([l()],Zt.prototype,"label",void 0);Gs([l({reflect:!0,useDefault:!0,converter:S("gs-timeline",Qn,"vertical","orientation")})],Zt.prototype,"orientation",void 0);Gs([l({reflect:!0,useDefault:!0,converter:S("gs-timeline",Zn,"start","layout")})],Zt.prototype,"layout",void 0);Gs([l({attribute:"marker-alignment",reflect:!0,useDefault:!0,converter:S("gs-timeline",Jn,"start","marker-alignment")})],Zt.prototype,"markerAlignment",void 0);Zt=Gs([f("gs-timeline")],Zt);var Hs=Symbol("gesso.toastQueued"),Ks=Symbol("gesso.toastPaused"),Jt=Symbol("gesso.toastShown"),Ws=Symbol("gesso.toastRemoveOnClose"),Ys=Symbol("gesso.toastChanged"),uo=Symbol("gesso.toastHotkeyOrigin"),Rd=Symbol("gesso.toastTimer"),Ld=Symbol("gesso.toastTimeout");function Ar(s){return s instanceof HTMLElement&&Hs in s}function ea(s){return s instanceof HTMLElement&&Ys in s}var ns={active:!1};var Id=m`
  :host {
    --_gs-toast-tone-bg: var(--gs-color-surface-raised);
    --_gs-toast-tone-fg: var(--gs-color-text);
    --_gs-toast-tone-border: var(--gs-color-border);
    --_gs-toast-tone-icon: var(--gs-color-text);
    display: block;
    transition-property: opacity, translate, display;
    transition-duration: var(--gs-toast-motion-duration, var(--gs-motion-duration-medium));
    transition-timing-function: var(--gs-motion-easing);
    transition-behavior: allow-discrete;
  }

  :host(:not([open])),
  :host(:state(queued)),
  :host([hidden]) {
    display: none;
    opacity: 0;
  }

  @starting-style {
    :host([open]) {
      opacity: 0;
      translate: 0 var(--_gs-toast-enter-offset, var(--gs-space-4));
    }
  }

  :host([variant='info']) {
    --_gs-toast-tone-bg: var(--gs-color-info-bg);
    --_gs-toast-tone-fg: var(--gs-color-info-fg);
    --_gs-toast-tone-border: var(--gs-color-info-border);
    --_gs-toast-tone-icon: var(--gs-color-info-icon);
  }

  :host([variant='success']) {
    --_gs-toast-tone-bg: var(--gs-color-success-bg);
    --_gs-toast-tone-fg: var(--gs-color-success-fg);
    --_gs-toast-tone-border: var(--gs-color-success-border);
    --_gs-toast-tone-icon: var(--gs-color-success-icon);
  }

  :host([variant='warning']) {
    --_gs-toast-tone-bg: var(--gs-color-warning-bg);
    --_gs-toast-tone-fg: var(--gs-color-warning-fg);
    --_gs-toast-tone-border: var(--gs-color-warning-border);
    --_gs-toast-tone-icon: var(--gs-color-warning-icon);
  }

  :host([variant='danger']) {
    --_gs-toast-tone-bg: var(--gs-color-danger-bg);
    --_gs-toast-tone-fg: var(--gs-color-danger-fg);
    --_gs-toast-tone-border: var(--gs-color-danger-border);
    --_gs-toast-tone-icon: var(--gs-color-danger-icon);
  }

  [part='base'] {
    --_gs-toast-bg: var(--gs-toast-bg, var(--_gs-toast-tone-bg));
    --_gs-toast-fg: var(--gs-toast-fg, var(--_gs-toast-tone-fg));
    --_gs-toast-gap: var(--gs-toast-gap, var(--gs-space-3));
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas:
      'message close'
      'actions .';
    align-items: start;
    column-gap: var(--_gs-toast-gap);
    box-sizing: border-box;
    padding: var(--gs-toast-padding, var(--gs-space-4));
    border: var(--gs-border-width) solid var(--gs-toast-border-color, var(--_gs-toast-tone-border));
    border-radius: var(--gs-toast-radius, var(--gs-radius-panel));
    background-color: var(--_gs-toast-bg);
    color: var(--_gs-toast-fg);
    box-shadow: var(--gs-toast-shadow, var(--gs-shadow-raised));
  }

  [part='base'][data-icon] {
    grid-template-columns: auto minmax(0, 1fr) auto;
    grid-template-areas:
      'icon message close'
      '. actions .';
  }

  /* The first line is the heading's when there is one. */
  [part='base'][data-heading] [part='icon'],
  [part='base'][data-heading] [part='close'] {
    line-height: var(--gs-toast-heading-line-height, var(--gs-type-label-md-line-height));
  }

  [part='icon'] {
    grid-area: icon;
    display: inline-grid;
    place-items: center;
    block-size: 1lh;
    color: var(--gs-toast-icon-color, var(--_gs-toast-tone-icon));
  }

  [part='icon'] svg,
  [part='icon'] ::slotted(svg) {
    display: block;
    inline-size: var(--gs-control-size);
    block-size: var(--gs-control-size);
  }

  [part='message'] {
    grid-area: message;
    display: flex;
    flex-direction: column;
    gap: var(--gs-space-1);
    min-inline-size: var(--gs-space-0);
    /* A long word wraps instead of widening the toast (reflow, WCAG 1.4.10). */
    overflow-wrap: anywhere;
  }

  [part='heading'] {
    font-size: var(--gs-toast-heading-font-size, var(--gs-type-label-md-font-size));
    line-height: var(--gs-toast-heading-line-height, var(--gs-type-label-md-line-height));
    font-weight: var(--gs-toast-heading-font-weight, var(--gs-type-label-md-font-weight));
    letter-spacing: var(--gs-toast-heading-letter-spacing, var(--gs-type-label-md-letter-spacing));
  }

  [part='actions'] {
    grid-area: actions;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--gs-space-2);
    margin-block-start: var(--_gs-toast-gap);
  }

  [part='close'] {
    --_gs-toast-close-size: max(
      var(--gs-toast-close-size, var(--gs-target-size-min)),
      var(--gs-target-size-min)
    );
    grid-area: close;
    display: inline-grid;
    place-items: center;
    box-sizing: border-box;
    inline-size: var(--_gs-toast-close-size);
    block-size: var(--_gs-toast-close-size);
    /* Centered on the first line; pulled into the inline-end padding (visual spec, assumption 6). */
    margin-block-start: calc((1lh - var(--_gs-toast-close-size)) / 2);
    margin-inline-end: calc(-1 * var(--gs-space-1));
    padding: 0;
    border: 0;
    border-radius: var(--gs-radius-button);
    background-color: transparent;
    color: var(--gs-toast-close-color, var(--_gs-toast-fg));
    font: inherit;
    line-height: inherit;
    cursor: pointer;
    appearance: none;
    transition-property: background-color, color;
    transition-duration: var(--gs-motion-duration-short);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part='close'] svg {
    display: block;
    inline-size: var(--gs-control-size);
    block-size: var(--gs-control-size);
  }

  /* Hover only on devices that hover, so touch doesn't leave a sticky fill. */
  @media (hover: hover) {
    [part='close']:hover {
      background-color: var(--gs-toast-close-bg-hover, var(--_gs-toast-fg));
      color: var(--gs-toast-close-color-hover, var(--_gs-toast-bg));
    }
  }

  [part='close']:active {
    background-color: var(--gs-toast-close-bg-hover, var(--_gs-toast-fg));
    color: var(--gs-toast-close-color-hover, var(--_gs-toast-bg));
  }

  /* Focus: replace the UA ring only where a visible replacement is drawn (CLAUDE.md 3.5). */
  [part='close']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-focus-ring-width);
    outline-color: var(--gs-toast-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-focus-ring-offset);
  }

  [part='close']:focus:not(:focus-visible) {
    outline-style: none;
  }

  [hidden] {
    display: none;
  }

  /*
   * Forced colors, after the tone blocks: tones collapse to Canvas / CanvasText; the icon shape
   * carries the tone. The × is ButtonText, its hover Highlight / HighlightText. The shadow is
   * removed directly, not through a token (CLAUDE.md section 5, Forced colors).
   */
  @media (forced-colors: active) {
    :host {
      --gs-toast-bg: Canvas;
      --gs-toast-fg: CanvasText;
      --gs-toast-border-color: CanvasText;
      --gs-toast-icon-color: CanvasText;
      --gs-toast-close-color: ButtonText;
      --gs-toast-close-bg-hover: Highlight;
      --gs-toast-close-color-hover: HighlightText;
    }

    [part='base'] {
      box-shadow: none;
    }
  }
`,Dd=m`
  :host {
    display: contents;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    --_gs-toast-region-inset: var(--gs-toast-region-inset, var(--gs-space-4));
    /* Toasts slide in from the region's edge: up from below at bottom placements. */
    --_gs-toast-enter-offset: var(--gs-space-4);
    position: fixed;
    inset: auto;
    box-sizing: border-box;
    inline-size: min(
      var(--gs-toast-inline-size, var(--gs-size-toast)),
      100% - 2 * var(--_gs-toast-region-inset)
    );
    block-size: auto;
    max-block-size: none;
    margin: 0;
    padding: 0;
    border: 0;
    overflow: visible;
    background: transparent;
    color: inherit;
    /* Stays in the top layer while its last toast fades out, where the engine supports it. */
    transition-property: display, overlay;
    transition-duration: var(--gs-toast-motion-duration, var(--gs-motion-duration-medium));
    transition-behavior: allow-discrete;
  }

  [part='base']:popover-open {
    display: flex;
    flex-direction: column;
    gap: var(--gs-toast-region-gap, var(--gs-space-2));
  }

  [part='base'][data-block='bottom'] {
    inset-block-end: var(--_gs-toast-region-inset);
  }

  [part='base'][data-block='top'] {
    --_gs-toast-enter-offset: calc(-1 * var(--gs-space-4));
    inset-block-start: var(--_gs-toast-region-inset);
  }

  [part='base'][data-inline='start'] {
    inset-inline-start: var(--_gs-toast-region-inset);
  }

  [part='base'][data-inline='end'] {
    inset-inline-end: var(--_gs-toast-region-inset);
  }

  [part='base'][data-inline='center'] {
    inset-inline: 0;
    margin-inline: auto;
  }

  /* Narrow layout: every placement spans the width at its edge. */
  @media (width < 40em) {
    [part='base'][data-inline] {
      inset-inline: var(--_gs-toast-region-inset);
      inline-size: auto;
      margin-inline: 0;
    }
  }
`;var Or=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},po=["top-start","top-center","top-end","bottom-start","bottom-center","bottom-end"],Md={characterKey:!1},ut=class extends g{static{this.styles=Dd}constructor(){super(),this.internals=this.attachInternals(),this.localize=new C(this),this.shownCount=0,this.layer=null,this.home=null,this.moving=!1,this.unsubscribe=null,this.hotkeyOrigin=null,this.pauses=new Gt({onChange:()=>this.syncPaused()}),this.hotkeyListening=!1,this.lastFocused=null,this.refocus=null,this.flipped=!1,this.coverFrame=0,this.coverWatching=!1,this.coverResize=new ResizeObserver(()=>this.scheduleCoverCheck()),this.handleFocusin=e=>{let t=e.composedPath()[0];t instanceof HTMLElement&&(this.lastFocused=t)},this.handleDocumentFocusin=e=>{let t=e.composedPath()[0];t instanceof Node&&!ge(this,t)&&(this.lastFocused=null)},this.placement="bottom-end",this.max=3,this.hotkey="F8",this.handleHotkey=e=>{let t=this.activeHotkey();if(!t||e.key!==t||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;let i=[...this.children].filter(n=>Ar(n)&&n[Jt]()).at(-1);if(!i||!Ar(i))return;e.preventDefault();let o=T();o&&o!==document.body&&!ge(this,o)&&(this.hotkeyOrigin=o),i.focus()},this.handleLayerChange=()=>{this.requestUpdate()},this.scheduleCoverCheck=()=>{this.coverFrame||(this.coverFrame=requestAnimationFrame(()=>{this.coverFrame=0;let e=this.shouldFlip();e!==this.flipped&&(this.flipped=e)}))},this.addEventListener("focusin",this.handleFocusin)}connectedCallback(){super.connectedCallback(),customElements.upgrade(this),this.unsubscribe??=Ei(this.handleLayerChange),this.hotkeyListening||(document.addEventListener("keydown",this.handleHotkey),document.addEventListener("focusin",this.handleDocumentFocusin),this.hotkeyListening=!0),this.moving||this.requestUpdate()}disconnectedCallback(){super.disconnectedCallback(),!this.moving&&(this.unsubscribe?.(),this.unsubscribe=null,document.removeEventListener("keydown",this.handleHotkey),document.removeEventListener("focusin",this.handleDocumentFocusin),this.hotkeyListening=!1,this.lastFocused=null,this.hotkeyOrigin=null,this.watchCover(!1),this.home?.marker.remove(),this.home=null,this.layer=null)}firstUpdated(){this.base&&this.pauses.connect(this.base)}connectedMoveCallback(){}[Ys](){this.requestUpdate()}[uo](){return this.hotkeyOrigin?.isConnected?this.hotkeyOrigin:null}activeHotkey(){let e=this.hotkey??"";return[...e].length===1?(Md.characterKey||(Md.characterKey=!0,console.warn(`<gs-toast-region>: hotkey="${e}" is a character key, which would fire while someone types (WCAG 2.1.4). Use a key such as F8; the hotkey is off.`)),""):e}syncPaused(){for(let e of this.children)Ar(e)&&e[Ks](this.pauses.paused)}updated(){this.syncToasts(),(this.shownCount>0||this.layer)&&this.placeInLayer(),this.syncPopover();let e=this.refocus;this.refocus=null,e?.isConnected&&T()!==e&&e.focus({preventScroll:!0}),this.layer?this.internals.states.add("in-dialog"):this.internals.states.delete("in-dialog"),this.flipped?this.internals.states.add("flipped"):this.internals.states.delete("flipped"),this.watchCover(this.shownCount>0),this.scheduleCoverCheck()}watchCover(e){if(e===this.coverWatching)return;this.coverWatching=e;let t=e?"addEventListener":"removeEventListener";document[t]("focusin",this.scheduleCoverCheck),document[t]("focusout",this.scheduleCoverCheck),document[t]("scroll",this.scheduleCoverCheck,{capture:!0,passive:!0}),window[t]("resize",this.scheduleCoverCheck),e&&this.base?this.coverResize.observe(this.base):this.coverResize.disconnect()}shouldFlip(){let e=this.base;if(!e||!this.isConnected||!e.matches(":popover-open"))return!1;let t=T();if(!t||t===document.body||t===document.documentElement)return!1;if(ge(this,t))return this.flipped;let r=document.documentElement.clientWidth,i=document.documentElement.clientHeight,o=t.getBoundingClientRect(),n={top:Math.max(o.top,0),bottom:Math.min(o.bottom,i),left:Math.max(o.left,0),right:Math.min(o.right,r)};if(n.bottom<=n.top||n.right<=n.left)return!1;let a=e.getBoundingClientRect(),c={top:a.top,bottom:a.bottom},d={top:i-a.bottom,bottom:i-a.top},p=y=>y.top<=n.top+.5&&y.bottom>=n.bottom-.5&&a.left<=n.left+.5&&a.right>=n.right-.5,[b,v]=this.flipped?[d,c]:[c,d];return p(b)&&!p(v)}syncToasts(){let e=Math.max(1,Math.floor(Number(this.max))||1),t=0;for(let r of this.children){if(!Ar(r))continue;let i=r.open&&t>=e;r.open&&!i&&t++,r[Hs](i),r[Ks](this.pauses.paused)}this.shownCount=t}syncPopover(){let e=this.base;if(!e||!this.isConnected)return;let t=e.matches(":popover-open");this.shownCount>0&&!t?e.showPopover():this.shownCount===0&&t&&e.hidePopover()}placeInLayer(){let e=$i();if((e?.container??null)!==this.layer){if(e){if(!this.home){let t=document.createComment(" gs-toast-region ");this.before(t),this.home={marker:t,slot:this.getAttribute("slot")}}this.layer?.localName==="dialog"&&this.layer.removeEventListener("close",this.handleLayerChange),e.slot?this.setAttribute("slot",e.slot):this.removeAttribute("slot"),this.move(e.container,null),this.layer=e.container,this.layer.localName==="dialog"&&this.layer.addEventListener("close",this.handleLayerChange)}else if(this.home){let{marker:t,slot:r}=this.home;this.layer?.localName==="dialog"&&this.layer.removeEventListener("close",this.handleLayerChange),r===null?this.removeAttribute("slot"):this.setAttribute("slot",r),t.parentNode&&this.move(t.parentNode,t),t.remove(),this.home=null,this.layer=null}}}move(e,t){let r=e,i=T(),o=i instanceof HTMLElement&&ge(this,i);this.moving=!0,ns.active=!0;try{let a=!1;if(typeof r.moveBefore=="function")try{r.moveBefore(this,t),a=!0}catch{}a||e.insertBefore(this,t)}finally{this.moving=!1,ns.active=!1}let n=this.lastFocused;if(o&&T()!==i)this.refocus=i;else if(!o&&n&&ge(this,n)){let a=T();(a===null||a===document.body)&&(this.refocus=n)}}toast(e,t={}){let r=document.createElement("gs-toast");if(r.textContent=e,t.heading!==void 0){let i=document.createElement("span");i.slot="heading",i.textContent=t.heading,r.append(i)}return t.variant!==void 0&&(r.variant=t.variant),t.assertive!==void 0&&(r.assertive=t.assertive),t.duration!==void 0&&(r.duration=t.duration),r[Ws]=!0,this.append(r),r.show(),r}regionName(){return this.label??this.localize.term("notifications",this.activeHotkey()).trim()}render(){let[e,t]=(po.includes(this.placement)?this.placement:"bottom-end").split("-"),r=this.flipped?e==="top"?"bottom":"top":e;return h`<section
      part="base"
      popover="manual"
      aria-label=${this.regionName()}
      data-block=${r}
      data-inline=${t}
    >
      <slot @slotchange=${()=>this.requestUpdate()}></slot>
    </section>`}};Or([gi('[part="base"]')],ut.prototype,"base",void 0);Or([k()],ut.prototype,"flipped",void 0);Or([l()],ut.prototype,"label",void 0);Or([l({reflect:!0,useDefault:!0,converter:S("gs-toast-region",po,"bottom-end","placement")})],ut.prototype,"placement",void 0);Or([l({type:Number})],ut.prototype,"max",void 0);Or([l()],ut.prototype,"hotkey",void 0);ut=Or([f("gs-toast-region")],ut);var zt=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Pd,go=["info","success","warning","danger"],Og={fromAttribute(s){if(s!==null){if(go.includes(s))return s;re("gs-toast",s,go,"neutral")}},toAttribute(s){return s??null}},Rg=5e3,Lg=1e3;function Fd(s,e,t){return s.dispatchEvent(new CustomEvent(e,{detail:{open:!1,cause:t},bubbles:!0,composed:!0,cancelable:e==="gs-before-close"}))}var Ig='a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';function Dg(s){return s.getAttribute("tabindex")==="-1"?!1:s.matches(Ig)?!s.disabled:s.shadowRoot?.delegatesFocus===!0}var Mg=h`<svg
  aria-hidden="true"
  viewBox="0 0 16 16"
  focusable="false"
  fill="none"
  stroke="currentColor"
  stroke-width="1.75"
  stroke-linecap="round"
>
  <path d="M4 4l8 8M12 4l-8 8" />
</svg>`,Fe=class extends g{constructor(){super(...arguments),this.internals=this.attachInternals(),this.localize=new C(this),this.hasHeading=!1,this.hasActions=!1,this.hasIcon=!1,this.queued=!1,this.revealer=new Yr(this),this.textObserver=new MutationObserver(()=>this.requestUpdate()),this.regionPaused=!1,this.pauses=new Gt({onChange:()=>this.syncTimer()}),this.remaining=void 0,this.countdownStart=0,this.countdown=void 0,this.focusOrigin=null,this.focusAfterClose=null,this[Pd]=!1,this.open=!1,this.assertive=!1,this.duration=6e3,this.handleCloseClick=e=>{A(e,()=>this.requestClose("close-button"))},this.handleKeydown=e=>{e.key!=="Escape"||e.defaultPrevented||e.isComposing||this[Jt]()&&this.requestClose("escape")&&(e.preventDefault(),e.stopPropagation())},this.handleFocusin=e=>{let t=e.relatedTarget;t&&!ge(this,t)&&(this.focusOrigin=t)},this.handleTimeout=()=>{this.countdown=void 0,this.remaining=void 0,this.requestClose("timeout")||this.syncTimer()}}static{this.styles=Id}show(){this.open&&this.isConnected&&!this.queued&&(this.revealer.reveal(),this.restartTimer()),this.open=!0}hide(){this.open=!1}toggle(e){return this.open=e??!this.open,this.open}focus(e){if(this[Jt]()){for(let t of this.querySelectorAll(':scope > [slot="actions"]'))for(let r of[t,...t.querySelectorAll("*")])if(Dg(r)&&(r.focus(e),ge(r,T())))return;this.closeButton()?.focus(e)}}[(Pd=Ws,Jt)](){return this.open&&!this.queued&&this.isConnected}[Ks](e){e!==this.regionPaused&&(this.regionPaused=e,this.syncTimer())}[Rd](){let e=this.countdown!==void 0;return{remaining:this.remaining===void 0?void 0:e?Math.max(0,this.remaining-(performance.now()-this.countdownStart)):this.remaining,running:e}}[Ld](){this.handleTimeout()}[Hs](e){e!==this.queued&&(this.queued=e,e?this.internals.states.add("queued"):this.internals.states.delete("queued"),!e&&this.open&&this.revealer.reveal(),this.restartTimer())}connectedMoveCallback(){}connectedCallback(){super.connectedCallback(),this.textObserver.observe(this,{childList:!0,characterData:!0,subtree:!0}),this.pauses.connect(this),this.addEventListener("keydown",this.handleKeydown),this.addEventListener("focusin",this.handleFocusin),this.hasUpdated&&this.open&&!ns.active&&this.announceIfShown()}disconnectedCallback(){super.disconnectedCallback(),this.textObserver.disconnect(),this.pauses.disconnect(),this.removeEventListener("keydown",this.handleKeydown),this.removeEventListener("focusin",this.handleFocusin),this.stopCountdown(),ns.active||(this.remaining=void 0)}willUpdate(e){if(this.hasHeading=this.querySelector(':scope > [slot="heading"]')!==null,this.hasActions=this.querySelector(':scope > [slot="actions"]')!==null,this.hasIcon=this.querySelector(':scope > [slot="icon"]')!==null,e.has("open")){this.open?this.announceIfShown():(this.revealer.cancel(),this.prepareFocusAfterClose());let t=this.parentElement;ea(t)&&t[Ys]()}}updated(e){if(e.has("open")||e.has("duration")?this.restartTimer():this.syncTimer(),this.focusAfterClose){let t=this.focusAfterClose;this.focusAfterClose=null,t()}e.has("open")&&!this.open&&this[Ws]&&queueMicrotask(()=>{this.open||this.remove()})}closeButton(){return this.renderRoot?.querySelector('[part="close"]')??null}requestClose(e){return this.open?Fd(this,"gs-before-close",e)?(this.open=!1,this.performUpdate(),Fd(this,"gs-close",e),!0):(this.restartTimer(),!1):!1}prepareFocusAfterClose(){if(!ge(this,T()))return;let e=this.parentElement,t=e?[...e.children].filter(Ar):[],r=t.indexOf(this),i=d=>d!==this&&d[Jt](),o=t.slice(r+1).find(i),n=t.slice(0,Math.max(0,r)).reverse().find(i),a=ea(e)?e[uo]():null,c=[];for(let d of[o,n])d&&c.push(()=>(d.focus(),ge(d,T())));for(let d of[a,this.focusOrigin])d?.isConnected&&d instanceof HTMLElement&&c.push(()=>(d.focus(),ge(d,T())));this.focusAfterClose=()=>{for(let p of c)if(p())return;let d=T();d instanceof HTMLElement&&ge(this,d)&&d.blur()}}effectiveDuration(){let e=Number(this.duration);return!Number.isFinite(e)||e<0?6e3:e===0?0:Math.max(Rg,e)}isTimed(){return this[Jt]()&&this.effectiveDuration()>0&&!this.hasActions}restartTimer(){this.stopCountdown(),this.remaining=void 0,this.syncTimer()}syncTimer(){let e=this.isTimed(),t=this.regionPaused||this.pauses.paused;if(!e){this.stopCountdown(),this.remaining=void 0,this.internals.states.delete("paused");return}if(this.remaining??=this.effectiveDuration(),t){this.stopCountdown(),this.internals.states.add("paused");return}this.internals.states.delete("paused"),this.countdown===void 0&&(this.remaining=Math.max(Lg,this.remaining),this.countdownStart=performance.now(),this.countdown=setTimeout(this.handleTimeout,this.remaining))}stopCountdown(){this.countdown!==void 0&&(clearTimeout(this.countdown),this.countdown=void 0,this.remaining!==void 0&&(this.remaining=Math.max(0,this.remaining-(performance.now()-this.countdownStart))))}announceIfShown(){!this.queued&&this.isConnected&&document.readyState!=="loading"&&this.revealer.reveal()}readText(){let e=this.querySelector(':scope > [slot="heading"]');if(e){let r=(e.textContent??"").replace(/\s+/g," ").trim();if(r)return r}let t="";for(let r of this.childNodes)r instanceof Element&&r.hasAttribute("slot")||(t+=r.textContent??"");return t.replace(/\s+/g," ").trim()}closeName(){let e=this.readText();return this.closeFormatter?.(e)??this.localize.term("closeToast",e).trim()}render(){let e=()=>this.requestUpdate(),t=this.revealer.concealed,r=!!this.variant||this.hasIcon;return h`<div part="base" ?data-icon=${r} ?data-heading=${this.hasHeading}>
      <span part="icon" aria-hidden="true" ?hidden=${!r}
        ><slot name="icon" @slotchange=${e}
          >${this.variant?Ii(this.variant):u}</slot
        ></span
      >
      <div part="message" role=${this.assertive?"alert":"status"}>
        <div part="heading" ?hidden=${!this.hasHeading||t}>
          <slot name="heading" @slotchange=${e}></slot>
        </div>
        <div part="content" ?hidden=${t}><slot @slotchange=${e}></slot></div>
      </div>
      <div part="actions" ?hidden=${!this.hasActions}>
        <slot name="actions" @slotchange=${e}></slot>
      </div>
      <button
        part="close"
        type="button"
        aria-label=${this.closeName()}
        @click=${this.handleCloseClick}
      >
        ${Mg}
      </button>
    </div>`}};zt([k()],Fe.prototype,"hasHeading",void 0);zt([k()],Fe.prototype,"hasActions",void 0);zt([k()],Fe.prototype,"hasIcon",void 0);zt([l({type:Boolean,reflect:!0})],Fe.prototype,"open",void 0);zt([l({reflect:!0,converter:Og})],Fe.prototype,"variant",void 0);zt([l({type:Boolean,reflect:!0})],Fe.prototype,"assertive",void 0);zt([l({type:Number})],Fe.prototype,"duration",void 0);zt([l({attribute:!1})],Fe.prototype,"closeFormatter",void 0);Fe=zt([f("gs-toast")],Fe);var Nd=m`
  :host {
    display: contents;
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    --_gs-popover-padding: var(--gs-popover-padding, var(--gs-space-4));
    --_gs-popover-ring-color: var(--gs-popover-focus-ring-color, var(--gs-focus-ring-color));
    box-sizing: border-box;
    flex-direction: column;
    /* Amendment V1: never wider than the viewport less the page margin on each side. */
    max-inline-size: min(
      var(--gs-popover-max-inline-size, var(--gs-popup-max-inline-size)),
      100vw - 2 * var(--gs-space-4)
    );
    /* In a position-area, 100% is the space on the panel's side; the body scrolls past it. */
    max-block-size: min(var(--gs-popover-max-block-size, var(--gs-popup-max-block-size)), 100%);
    overflow: hidden;
    padding: 0;
    border-style: solid;
    border-width: var(--gs-popover-border-width, var(--gs-border-width));
    border-color: var(--gs-popover-border-color, var(--gs-color-border));
    border-radius: var(--gs-popover-radius, var(--gs-radius-popup));
    background-color: var(--gs-popover-bg, var(--gs-color-surface-raised));
    color: var(--gs-popover-fg, var(--gs-color-text));
    box-shadow: var(--gs-popover-shadow, var(--gs-shadow-raised));
    font: inherit;
    letter-spacing: inherit;
    overflow-wrap: break-word;
    outline: none;
    --_gs-popup-motion-duration: var(--gs-popover-motion-duration, var(--gs-motion-duration-short));
  }

  [part='base']:popover-open {
    display: flex;
  }

  /*
   * Amendment V1: the panel is centered on the trigger, and the engines shift a centered panel
   * that would cross the viewport's edge back inside it (anchor-center). Insetting the cross axis
   * of the position area by the page margin keeps it that far from the edge.
   */
  [part='base'][data-placement^='block'] {
    inset-inline: var(--gs-space-4);
  }

  [part='base'][data-placement^='inline'] {
    inset-block: var(--gs-space-4);
  }

  /* The gap from the trigger, on the anchor side; flipping swaps it with the panel. */
  [part='base'][data-placement='block-start'] {
    margin-block-end: var(--gs-popover-offset, var(--gs-space-1));
  }

  [part='base'][data-placement='block-end'] {
    margin-block-start: var(--gs-popover-offset, var(--gs-space-1));
  }

  [part='base'][data-placement='inline-start'] {
    margin-inline-end: var(--gs-popover-offset, var(--gs-space-1));
  }

  [part='base'][data-placement='inline-end'] {
    margin-inline-start: var(--gs-popover-offset, var(--gs-space-1));
  }

  /* The panel's own ring (decision E's last fallback), outside its edge, on the page. */
  [part='base']:focus-visible {
    outline: var(--gs-focus-ring-width) solid var(--_gs-popover-ring-color);
    outline-offset: var(--gs-focus-ring-offset);
  }

  [part='header'] {
    flex: none;
    padding-block: var(--_gs-popover-padding) 0;
    padding-inline: var(--_gs-popover-padding);
  }

  [part='header'][hidden] {
    display: none;
  }

  /* The heading is the author's element: only the browser's margins are removed (Dialog). */
  [part='header'] ::slotted(*) {
    margin: 0;
  }

  [part='body'] {
    flex: 1 1 auto;
    min-block-size: 0;
    overflow: auto;
    padding: var(--_gs-popover-padding);
  }

  [part='header']:not([hidden]) + [part='body'] {
    padding-block-start: var(--gs-popover-gap, var(--gs-space-2));
  }

  /* A scrolling body with nothing focusable is a Tab stop (scroll-region.ts); ring inside it. */
  [part='body']:focus {
    outline: none;
  }

  [part='body']:focus-visible {
    outline: var(--gs-focus-ring-width) solid var(--_gs-popover-ring-color);
    outline-offset: calc(-1 * var(--gs-focus-ring-width));
  }

  @media (forced-colors: active) {
    [part='base'] {
      --gs-popover-bg: Canvas;
      --gs-popover-fg: CanvasText;
      --gs-popover-border-color: CanvasText;
      --gs-popover-focus-ring-color: Highlight;
      /* Set directly, not through a token (CLAUDE.md section 5, Forced colors). */
      box-shadow: none;
    }
  }
`;var as=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},ia=["bottom","top","start","end"],qd=["trigger","escape","outside","focus"],ra=new Set;function ta(s,e,t){ra.has(s)||(ra.add(s),console.warn(`gs-popover: ${e}`,t))}var fo=new Set;function sa(s){return s.parentNode instanceof ShadowRoot?s.parentNode.host:s.parentNode}function Rr(s,e){for(let t=e;t;t=sa(t))if(t===s)return!0;return!1}function Pg(s){for(let e=sa(s);e;e=sa(e))if(e instanceof HTMLDialogElement&&e.matches(":modal"))return e;return null}var St=class extends I(g){static{this.styles=[Re,Nd]}get trigger(){return this.explicitTrigger?this.explicitTrigger:!this.htmlFor||!this.isConnected?null:this.getRootNode().getElementById?.(this.htmlFor)??null}set trigger(e){let t=this.trigger;this.explicitTrigger=e,this.requestUpdate("trigger",t)}constructor(){super(),this.explicitTrigger=null,this.linkedTrigger=null,this.linkedTarget=null,this.wroteExpanded=!1,this.hasHeading=!1,this.pendingCause=null,this.focusWasInside=!1,this.observer=null,this.resizeObserver=null,this.htmlFor="",this.placement="bottom",this.handleBaseBlur=()=>{this.base?.removeAttribute("tabindex")},this.handleKeydown=e=>{e.key!=="Escape"||!this.open||e.defaultPrevented||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||(e.preventDefault(),e.stopPropagation(),this.userToggle(!1,"escape"))},this.handleTriggerClick=e=>{A(e,()=>this.userToggle(!this.open,"trigger"))},this.handleFocusOut=e=>{if(!this.open)return;let t=e.relatedTarget;if(!t||Rr(this,t))return;let r=this.linkedTrigger;r&&Rr(r,t)||this.userToggle(!1,"focus")},this.handleDocumentPointerDown=e=>{if(!this.open)return;let t=e.composedPath();t.includes(this)||this.linkedTrigger&&t.includes(this.linkedTrigger)||this.userToggle(!1,"outside")},this.handleSlotChange=()=>{if(this.requestUpdate(),this.open){for(let e of this.children)this.resizeObserver?.observe(e);this.syncBodyScroll()}},this.addEventListener("keydown",this.handleKeydown),this.addEventListener("focusout",this.handleFocusOut)}connectedCallback(){super.connectedCallback(),!this.trigger&&document.readyState==="loading"&&document.addEventListener("DOMContentLoaded",()=>this.requestUpdate(),{once:!0}),this.requestUpdate(),this.scheduleNameCheck()}disconnectedCallback(){super.disconnectedCallback();let e=this.base;e&&ye(e),this.open=!1,this.stopWatchingWhileOpen(),fo.delete(this),this.unlinkTrigger()}show(){this.trigger&&super.show()}toggle(e){return this.trigger?super.toggle(e):!1}focus(e){this.open&&this.base?.matches(":popover-open")&&this.focusInitial(e)}get base(){return this.renderRoot?.querySelector('[part="base"]')??null}willUpdate(e){super.willUpdate(e),this.hasHeading=[...this.children].some(t=>t.slot==="heading"),this.open&&!this.trigger&&(this.open=!1),e.has("open")&&!this.open&&(this.focusWasInside=Rr(this,T()))}updated(e){if(super.updated(e),(this.trigger!==this.linkedTrigger||!this.linkedTarget)&&this.linkTrigger(),!e.has("open"))return;let t=this.base,r=this.linkedTarget??this.trigger,i=this.pendingCause;this.open&&r instanceof HTMLElement?(this.closeOthers(i!==null),fo.add(this),Oe(t,r),this.watchWhileOpen(),this.warnIfOutsideModal(r),i&&this.focusInitial()):(ye(t),this.stopWatchingWhileOpen(),fo.delete(this),t.removeAttribute("tabindex"),this.returnFocus(i)),this.writeExpanded()}userToggle(e,t){if(e===this.open||e&&!this.trigger)return!1;let r={cause:t};if(!cr(this,e?"gs-before-open":"gs-before-close",e,!0,r))return!1;this.pendingCause=t,this.open=e;try{this.performUpdate()}finally{this.pendingCause=null}return cr(this,e?"gs-open":"gs-close",e,!1,r),!0}closeOthers(e){for(let t of[...fo])t===this||Rr(t,this)||(e?t.userToggle(!1,"outside"):t.hide())}returnFocus(e){let t=this.focusWasInside;if(this.focusWasInside=!1,!t||e==="focus")return;let r=this.linkedTarget;if(e!=="outside"){r?.focus();return}setTimeout(()=>{let i=T();this.open||(!i||i===document.body||Rr(this,i))&&r?.focus()})}focusInitial(e,t=!1){let r=this.base;if(!r)return;let i=[],o=this.querySelector("[autofocus]");o&&i.push(o);for(let n of this.querySelectorAll("*"))Ai(n)&&i.push(n);for(let n of i)if(n.focus(e),Rr(n,T()))return;if(!t){let n=[];for(let a of i){let c=a;c.hasUpdated===!1&&c.updateComplete&&n.push(c.updateComplete)}n.length&&Promise.all(n).then(()=>{if(!this.open)return;let a=T();(a===r||!a||a===document.body)&&this.focusInitial(e,!0)})}r.setAttribute("tabindex","-1"),r.focus(e)}syncBodyScroll(){let e=this.renderRoot.querySelector('[part="body"]'),t=e?.querySelector("slot");e&&Bt(e,t?.assignedElements({flatten:!0})??[])}watchWhileOpen(){if(this.syncBodyScroll(),!this.resizeObserver&&typeof ResizeObserver<"u"){this.resizeObserver=new ResizeObserver(()=>this.syncBodyScroll());let e=this.renderRoot.querySelector('[part="body"]');e&&this.resizeObserver.observe(e);for(let t of this.children)this.resizeObserver.observe(t)}document.addEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0}),this.base?.addEventListener("blur",this.handleBaseBlur),this.observer||(this.observer=new MutationObserver(()=>{this.open&&!this.linkedTrigger?.isConnected&&this.hide()}),this.observer.observe(document,{subtree:!0,childList:!0}))}stopWatchingWhileOpen(){this.resizeObserver?.disconnect(),this.resizeObserver=null,document.removeEventListener("pointerdown",this.handleDocumentPointerDown,{capture:!0}),this.base?.removeEventListener("blur",this.handleBaseBlur),this.observer?.disconnect(),this.observer=null}warnIfOutsideModal(e){let t=Pg(e);t&&!Rr(t,this)&&ta("modal","the trigger is inside a modal dialog but the popover is not, so the panel cannot be used. Place the popover next to its trigger, inside the dialog.",this)}linkTrigger(){this.unlinkTrigger();let e=this.trigger;if(!e||!this.isConnected)return;this.linkedTrigger=e,e.addEventListener("click",this.handleTriggerClick),e.addEventListener("keydown",this.handleKeydown),e.addEventListener("focusout",this.handleFocusOut);let t=Za(e);if(!t){e.updateComplete?.then(()=>{this.linkedTrigger===e&&!this.linkedTarget&&this.isConnected&&this.linkTrigger()});return}this.linkedTarget=t;let r=t.ariaControlsElements??[];r.includes(this)||(t.ariaControlsElements=[...r,this]),t.hasAttribute("aria-expanded")?ta("expanded","the trigger already has aria-expanded, so the popover leaves it alone. Remove it and the popover keeps it in step with the panel.",e):this.wroteExpanded=!0,this.writeExpanded()}writeExpanded(){this.wroteExpanded&&this.linkedTarget?.setAttribute("aria-expanded",String(this.open))}unlinkTrigger(){let e=this.linkedTrigger;e&&(e.removeEventListener("click",this.handleTriggerClick),e.removeEventListener("keydown",this.handleKeydown),e.removeEventListener("focusout",this.handleFocusOut));let t=this.linkedTarget;if(t){let r=(t.ariaControlsElements??[]).filter(i=>i!==this);t.ariaControlsElements=r.length?r:null,this.wroteExpanded&&t.removeAttribute("aria-expanded")}this.wroteExpanded=!1,this.linkedTrigger=null,this.linkedTarget=null}scheduleNameCheck(){ra.has("name")||(document.readyState==="loading"?document.addEventListener("DOMContentLoaded",()=>this.warnIfNoName(),{once:!0}):setTimeout(()=>this.warnIfNoName()))}warnIfNoName(){!this.isConnected||this.label||this.hasHeading||ta("name",'this popover has no name. Put a heading in the "heading" slot, or set label, so screen readers announce what the panel is for.',this)}render(){return h`<div
      part="base"
      role="dialog"
      popover="manual"
      data-placement=${Ci(this.placement,"bottom")}
      aria-labelledby=${this.hasHeading?"header":u}
      aria-label=${this.label||u}
    >
      <div part="header" id="header" ?hidden=${!this.hasHeading}>
        <slot name="heading" @slotchange=${this.handleSlotChange}></slot>
      </div>
      <div part="body"><slot @slotchange=${this.handleSlotChange}></slot></div>
    </div>`}};as([k()],St.prototype,"hasHeading",void 0);as([l({attribute:"for"})],St.prototype,"htmlFor",void 0);as([l({attribute:!1})],St.prototype,"trigger",null);as([l()],St.prototype,"label",void 0);as([l({reflect:!0,useDefault:!0,converter:S("gs-popover",ia,"bottom","placement")})],St.prototype,"placement",void 0);St=as([f("gs-popover")],St);var Ud=m`
  :host([hidden]) {
    display: none;
  }

  [part='dialog'] {
    --_gs-drawer-size: min(100% - var(--gs-space-8), var(--gs-drawer-size, var(--gs-size-drawer)));
    /* Beyond the edge, with room for the shadow, so nothing shows before the slide starts. */
    --_gs-drawer-away: calc(100% + var(--gs-space-8));
    --_gs-drawer-offset: var(--_gs-drawer-away) 0;
    --_gs-drawer-duration: var(--gs-drawer-motion-duration, var(--gs-motion-duration-medium));

    /* Dialog's rules for the parts inside read these. */
    --gs-dialog-padding: var(--gs-drawer-padding, var(--gs-space-6));
    --gs-dialog-gap: var(--gs-drawer-gap, var(--gs-space-4));
    --gs-dialog-focus-ring-color: var(--gs-drawer-focus-ring-color, var(--gs-focus-ring-color));

    position: fixed;
    inset: auto;
    inset-block: var(--gs-space-0);
    inset-inline-end: var(--gs-space-0);
    inline-size: var(--_gs-drawer-size);
    block-size: auto;
    max-inline-size: none;
    max-block-size: none;
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    padding-block: env(safe-area-inset-top, var(--gs-space-0))
      env(safe-area-inset-bottom, var(--gs-space-0));
    padding-inline-end: env(safe-area-inset-right, var(--gs-space-0));
    border-style: solid;
    border-width: var(--gs-space-0);
    border-inline-start-width: var(--gs-border-width);
    border-color: var(--gs-drawer-border-color, var(--gs-color-border));
    border-radius: var(--gs-space-0);
    border-start-start-radius: var(--gs-drawer-radius, var(--gs-radius-popup));
    border-end-start-radius: var(--gs-drawer-radius, var(--gs-radius-popup));
    background-color: var(--gs-drawer-bg, var(--gs-color-surface));
    color: var(--gs-drawer-fg, var(--gs-color-text));
    box-shadow: var(--gs-drawer-shadow, var(--gs-shadow-raised));
    translate: var(--_gs-drawer-offset);
    transition-property: translate, display, overlay;
    transition-duration: var(--_gs-drawer-duration);
    transition-timing-function: var(--gs-motion-easing);
    transition-behavior: allow-discrete;
  }

  [part='dialog'][open] {
    translate: 0 0;
  }

  /* The drawer slides instead of Dialog's fade and scale, so the panel stays opaque and full
     size whether open, opening, or closing. */
  [part='dialog'],
  [part='dialog']:not([open]) {
    opacity: 1;
    scale: none;
  }

  @starting-style {
    [part='dialog'][open] {
      translate: var(--_gs-drawer-offset);
      opacity: 1;
      scale: none;
    }
  }

  [part='dialog']::backdrop {
    background-color: var(--gs-drawer-backdrop, var(--gs-color-backdrop));
    opacity: 0;
    transition-property: opacity, display, overlay;
    transition-duration: var(--_gs-drawer-duration);
    transition-timing-function: var(--gs-motion-easing);
    transition-behavior: allow-discrete;
  }

  [part='dialog'][open]::backdrop {
    opacity: 1;
  }

  @starting-style {
    [part='dialog'][open]::backdrop {
      opacity: 0;
    }
  }

  /* start: the other inline edge. */
  :host([placement='start']) [part='dialog'] {
    --_gs-drawer-offset: calc(-1 * var(--_gs-drawer-away)) 0;
    inset-inline-end: auto;
    inset-inline-start: var(--gs-space-0);
    padding-inline-end: var(--gs-space-0);
    padding-inline-start: env(safe-area-inset-left, var(--gs-space-0));
    border-inline-start-width: var(--gs-space-0);
    border-inline-end-width: var(--gs-border-width);
    border-start-start-radius: var(--gs-space-0);
    border-end-start-radius: var(--gs-space-0);
    border-start-end-radius: var(--gs-drawer-radius, var(--gs-radius-popup));
    border-end-end-radius: var(--gs-drawer-radius, var(--gs-radius-popup));
  }

  /* top and bottom: the full width, as tall as the content up to the size. */
  :host([placement='top']) [part='dialog'],
  :host([placement='bottom']) [part='dialog'] {
    inset-block: auto;
    inset-inline: var(--gs-space-0);
    inline-size: auto;
    max-block-size: var(--_gs-drawer-size);
    padding-inline: env(safe-area-inset-left, var(--gs-space-0))
      env(safe-area-inset-right, var(--gs-space-0));
    border-inline-start-width: var(--gs-space-0);
    border-start-start-radius: var(--gs-space-0);
    border-end-start-radius: var(--gs-space-0);
  }

  :host([placement='top']) [part='dialog'] {
    --_gs-drawer-offset: 0 calc(-1 * var(--_gs-drawer-away));
    inset-block-start: var(--gs-space-0);
    padding-block-end: var(--gs-space-0);
    border-block-end-width: var(--gs-border-width);
    border-end-start-radius: var(--gs-drawer-radius, var(--gs-radius-popup));
    border-end-end-radius: var(--gs-drawer-radius, var(--gs-radius-popup));
  }

  :host([placement='bottom']) [part='dialog'] {
    --_gs-drawer-offset: 0 var(--_gs-drawer-away);
    inset-block-end: var(--gs-space-0);
    padding-block-start: var(--gs-space-0);
    border-block-start-width: var(--gs-border-width);
    border-start-start-radius: var(--gs-drawer-radius, var(--gs-radius-popup));
    border-start-end-radius: var(--gs-drawer-radius, var(--gs-radius-popup));
  }

  /* Right-to-left: the physical slide and safe-area sides swap. */
  :host(:dir(rtl)) [part='dialog'] {
    --_gs-drawer-offset: calc(-1 * var(--_gs-drawer-away)) 0;
    padding-inline-end: env(safe-area-inset-left, var(--gs-space-0));
  }

  :host([placement='start']:dir(rtl)) [part='dialog'] {
    --_gs-drawer-offset: var(--_gs-drawer-away) 0;
    padding-inline-end: var(--gs-space-0);
    padding-inline-start: env(safe-area-inset-right, var(--gs-space-0));
  }

  :host([placement='top']:dir(rtl)) [part='dialog'],
  :host([placement='bottom']:dir(rtl)) [part='dialog'] {
    padding-inline: env(safe-area-inset-right, var(--gs-space-0))
      env(safe-area-inset-left, var(--gs-space-0));
  }

  :host([placement='top']:dir(rtl)) [part='dialog'] {
    --_gs-drawer-offset: 0 calc(-1 * var(--_gs-drawer-away));
  }

  :host([placement='bottom']:dir(rtl)) [part='dialog'] {
    --_gs-drawer-offset: 0 var(--_gs-drawer-away);
  }

  @media (forced-colors: active) {
    [part='dialog'] {
      border-color: CanvasText;
      box-shadow: none;
    }
  }
`;var oa=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},na=["start","end","top","bottom"],ls=class extends W{constructor(){super(...arguments),this.placement="end",this.lightDismiss=!1}static{this.styles=[Gr,Ud]}closedByValue(){return this.lightDismiss?"any":"closerequest"}};oa([l({reflect:!0,useDefault:!0,converter:S("gs-drawer",na,"end","placement")})],ls.prototype,"placement",void 0);oa([l({type:Boolean,reflect:!0,attribute:"light-dismiss"})],ls.prototype,"lightDismiss",void 0);ls=oa([f("gs-drawer")],ls);var Bd=m`
  :host {
    display: inline-flex;
    max-inline-size: 100%;
    vertical-align: middle;
    --_gs-badge-tone-bg: var(--gs-color-surface-hover);
    --_gs-badge-tone-fg: var(--gs-color-text);
    --_gs-badge-tone-solid-bg: var(--gs-color-neutral-solid-bg);
    --_gs-badge-tone-solid-fg: var(--gs-color-neutral-solid-fg);
    --_gs-badge-tone-ring: var(--gs-color-border);
  }

  :host([hidden]),
  :host(:state(empty)) {
    display: none;
  }

  :host([variant='info']) {
    --_gs-badge-tone-bg: var(--gs-color-info-bg);
    --_gs-badge-tone-fg: var(--gs-color-info-fg);
    --_gs-badge-tone-solid-bg: var(--gs-color-info-border);
    --_gs-badge-tone-solid-fg: var(--gs-color-text-inverse);
    --_gs-badge-tone-ring: var(--gs-color-info-border);
  }

  :host([variant='success']) {
    --_gs-badge-tone-bg: var(--gs-color-success-bg);
    --_gs-badge-tone-fg: var(--gs-color-success-fg);
    --_gs-badge-tone-solid-bg: var(--gs-color-success-solid-bg);
    --_gs-badge-tone-solid-fg: var(--gs-color-success-solid-fg);
    --_gs-badge-tone-ring: var(--gs-color-success-border);
  }

  :host([variant='warning']) {
    --_gs-badge-tone-bg: var(--gs-color-warning-bg);
    --_gs-badge-tone-fg: var(--gs-color-warning-fg);
    --_gs-badge-tone-solid-bg: var(--gs-color-warning-solid-bg);
    --_gs-badge-tone-solid-fg: var(--gs-color-warning-solid-fg);
    --_gs-badge-tone-ring: var(--gs-color-warning-border);
  }

  :host([variant='danger']) {
    --_gs-badge-tone-bg: var(--gs-color-danger-bg);
    --_gs-badge-tone-fg: var(--gs-color-danger-fg);
    --_gs-badge-tone-solid-bg: var(--gs-color-danger-solid-bg);
    --_gs-badge-tone-solid-fg: var(--gs-color-danger-solid-fg);
    --_gs-badge-tone-ring: var(--gs-color-danger-border);
  }

  :host([solid]),
  :host([dot]) {
    --_gs-badge-tone-bg: var(--_gs-badge-tone-solid-bg);
    --_gs-badge-tone-fg: var(--_gs-badge-tone-solid-fg);
  }

  [part='base'] {
    --_gs-badge-border-width: var(--gs-badge-border-width, var(--gs-border-width));
    --_gs-badge-ring-offset: var(--gs-badge-ring-offset, var(--gs-focus-ring-offset));
    --_gs-badge-ring-width: calc(2 * var(--gs-border-width));
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--gs-badge-gap, var(--gs-space-1));
    box-sizing: border-box;
    min-inline-size: calc(1lh + 2 * var(--_gs-badge-border-width));
    max-inline-size: 100%;
    padding-block: 0;
    padding-inline: var(--gs-badge-padding-inline, var(--gs-space-1));
    border: var(--_gs-badge-border-width) solid var(--gs-badge-border-color, transparent);
    border-radius: var(--gs-badge-radius, calc((1lh + 2 * var(--_gs-badge-border-width)) / 2));
    background-color: var(--gs-badge-bg, var(--_gs-badge-tone-bg));
    color: var(--gs-badge-fg, var(--_gs-badge-tone-fg));
    font-size: var(--gs-badge-font-size, var(--gs-type-label-sm-font-size));
    line-height: var(--gs-badge-line-height, var(--gs-type-label-sm-line-height));
    font-weight: var(--gs-badge-font-weight, var(--gs-type-label-sm-font-weight));
    letter-spacing: var(--gs-badge-letter-spacing, var(--gs-type-label-sm-letter-spacing));
    font-variant-numeric: tabular-nums;
  }

  /* A long status wraps inside the badge (reflow, WCAG 1.4.10; amendment V1). */
  .text {
    min-inline-size: 0;
    overflow-wrap: anywhere;
  }

  /* Counts never wrap. */
  .count {
    white-space: nowrap;
  }

  ::slotted([slot='start']),
  ::slotted([slot='end']) {
    flex: none;
  }

  .read {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* Dot: a small solid circle; its text is read, not shown (decision C). */
  :host([dot]) [part='base'] {
    inline-size: var(--gs-badge-dot-size, var(--gs-space-2));
    block-size: var(--gs-badge-dot-size, var(--gs-space-2));
    min-inline-size: 0;
    padding: 0;
    border-radius: var(--gs-radius-full);
  }

  :host([dot]) ::slotted([slot='start']),
  :host([dot]) ::slotted([slot='end']) {
    display: none;
  }

  /* Corner (decision L): centered on the containing block's block-start, inline-end corner, outlined
     in the page color so it separates from what it overlaps (amendment V2). */
  :host([corner]) {
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    z-index: 1;
    translate: 50% -50%;
    pointer-events: none;
  }

  :host([corner]:dir(rtl)) {
    translate: -50% -50%;
  }

  :host([corner]) [part='base'] {
    outline: var(--gs-badge-corner-outline-width, calc(2 * var(--gs-border-width))) solid
      var(--gs-badge-corner-outline-color, var(--gs-color-surface));
    outline-offset: 0;
  }

  /* The attention ring sits outside the badge by the ring offset (amendment V3). */
  [part='ring'] {
    --_gs-badge-ring-outset: calc(
      var(--_gs-badge-border-width) + var(--_gs-badge-ring-offset) + var(--_gs-badge-ring-width)
    );
    position: absolute;
    inset: calc(-1 * var(--_gs-badge-ring-outset));
    box-sizing: border-box;
    border: var(--_gs-badge-ring-width) solid
      var(--gs-badge-pulse-color, var(--_gs-badge-tone-ring));
    border-radius: var(--gs-radius-full);
    opacity: 0;
    pointer-events: none;
  }

  :host([attention='pulse']) [part='ring'] {
    animation: gs-badge-pulse var(--gs-motion-duration-loop) var(--gs-motion-easing) 3;
  }

  :host([attention='bounce']) [part='base'] {
    animation: gs-badge-bounce var(--gs-motion-duration-loop) 3;
  }

  @keyframes gs-badge-pulse {
    from {
      scale: 1;
      opacity: 0.6;
    }
    to {
      scale: 1.6;
      opacity: 0;
    }
  }

  /* Up with the motion easing, down with ease-in, still for the last third of each run. */
  @keyframes gs-badge-bounce {
    0% {
      transform: translateY(0);
      animation-timing-function: var(--gs-motion-easing);
    }
    33% {
      transform: translateY(calc(-1 * var(--gs-badge-bounce-distance, var(--gs-space-1))));
      animation-timing-function: ease-in;
    }
    66%,
    100% {
      transform: translateY(0);
    }
  }

  @keyframes gs-badge-fade {
    0%,
    100% {
      opacity: 0;
    }
    50% {
      opacity: 0.8;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    :host([attention]) [part='base'] {
      animation: none;
    }

    :host([attention]) [part='ring'] {
      animation: gs-badge-fade var(--gs-motion-duration-loop) ease-in-out 3;
    }
  }

  @media (forced-colors: active) {
    [part='base'] {
      --gs-badge-bg: Canvas;
      --gs-badge-fg: CanvasText;
      --gs-badge-border-color: CanvasText;
      --gs-badge-pulse-color: CanvasText;
      --gs-badge-corner-outline-color: Canvas;
      box-shadow: none;
    }

    :host([dot]) [part='base'] {
      --gs-badge-bg: CanvasText;
      forced-color-adjust: none;
    }
  }
`;var Ne=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},la=["info","success","warning","danger"],ca=["pulse","bounce"],Vd=99;function Hd(s,e,t){return{fromAttribute(r){if(r!==null){if(s.includes(r))return r;re("gs-badge",r,s,t,e)}},toAttribute(r){return r??null}}}function aa(s){if(s==null||s==="")return;let e=typeof s=="number"?s:Number(s);if(!(!Number.isFinite(e)||e<0))return Math.floor(e)}var Fg={fromAttribute:s=>aa(s),toAttribute:s=>s===void 0?null:String(s)},jd={textless:!1},Gd="read",ne=class extends g{constructor(){super(...arguments),this.internals=this.attachInternals(),this.localize=new C(this),this.slottedText="",this.textObserver=new MutationObserver(()=>this.requestUpdate()),this.solid=!1,this.dot=!1,this.corner=!1,this.max=Vd,this.showZero=!1}static{this.styles=Bd}replayAttention(){if(!(!this.attention||!this.shadowRoot))for(let e of this.shadowRoot.querySelectorAll("[part]"))for(let t of e.getAnimations())t.cancel(),t.play()}get countValue(){return aa(this.count)}get maxValue(){return aa(this.max)??Vd}format(e){try{return new Intl.NumberFormat(this.localize.lang).format(e)}catch{return new Intl.NumberFormat().format(e)}}connectedCallback(){super.connectedCallback(),this.observeText()}disconnectedCallback(){super.disconnectedCallback(),this.textObserver.disconnect()}observeText(){this.textObserver.disconnect(),this.isConnected&&this.label!==void 0&&this.count===void 0&&this.textObserver.observe(this,{childList:!0,characterData:!0,subtree:!0})}willUpdate(e){(e.has("label")||e.has("count"))&&this.observeText(),this.slottedText=this.label===void 0?"":this.readSlottedText().replace(/\s+/g," ");let t=this.countValue,r=t===0&&!this.showZero,i=t!==void 0&&t>this.maxValue;this.toggleState("empty",r),this.toggleState("capped",i)}updated(e){e.has("attention")&&e.get("attention")!==void 0&&this.replayAttention(),this.dot&&this.label===void 0&&this.countValue===void 0&&this.readSlottedText()===""&&!jd.textless&&(jd.textless=!0,console.warn("<gs-badge>: a dot has no text. Give it a label or slotted text, so its meaning is not color alone (WCAG 1.4.1)."))}toggleState(e,t){t?this.internals.states.add(e):this.internals.states.delete(e)}readSlottedText(){let e="";for(let t of this.childNodes)t instanceof Element&&t.hasAttribute("slot")||(e+=t.textContent??"");return e.trim()}render(){let e=this.countValue,t=e!==void 0&&e>this.maxValue,r=t&&!this.overflowFormatter?this.localize.termDirection("badgeOverflow"):void 0,i=this.label===void 0?h`<slot @slotchange=${()=>this.requestUpdate()}></slot>`:this.slottedText;e!==void 0&&(i=t?(this.overflowFormatter??(a=>this.localize.term("badgeOverflow",a)))(this.format(this.maxValue)):this.format(e));let o=this.label??(t?this.format(e):void 0),n=`text${e===void 0?"":" count"}${this.dot?` ${Gd}`:""}`;return h`<span part="base"
      >${this.attention?h`<span part="ring" aria-hidden="true"></span>`:u}<slot
        name="start"
      ></slot
      ><span
        class=${n}
        dir=${r??u}
        aria-hidden=${o===void 0?u:"true"}
        >${i}</span
      >${o===void 0?u:h`<span class=${Gd}>${o}</span>`}<slot
        name="end"
      ></slot
    ></span>`}};Ne([k()],ne.prototype,"slottedText",void 0);Ne([l({reflect:!0,converter:Hd(la,"variant","neutral")})],ne.prototype,"variant",void 0);Ne([l({type:Boolean,reflect:!0})],ne.prototype,"solid",void 0);Ne([l({type:Boolean,reflect:!0})],ne.prototype,"dot",void 0);Ne([l({type:Boolean,reflect:!0})],ne.prototype,"corner",void 0);Ne([l({reflect:!0,converter:Hd(ca,"attention","none")})],ne.prototype,"attention",void 0);Ne([l({converter:Fg})],ne.prototype,"count",void 0);Ne([l({type:Number,useDefault:!0})],ne.prototype,"max",void 0);Ne([l({type:Boolean,attribute:"show-zero"})],ne.prototype,"showZero",void 0);Ne([l()],ne.prototype,"label",void 0);Ne([l({attribute:!1})],ne.prototype,"overflowFormatter",void 0);ne=Ne([f("gs-badge")],ne);var Kd=Xe(class extends $e{constructor(){super(...arguments),this.key=u}render(s,e){return this.key=s,e}update(s,[e,t]){return e!==this.key&&(Fr(s),this.key=e),t}});var Wd=m`
  :host {
    --_gs-avatar-size: var(--gs-avatar-size, var(--gs-size-avatar));
    --_gs-avatar-radius: var(--gs-avatar-radius, var(--gs-radius-full));
    display: inline-block;
    position: relative;
    flex-shrink: 0;
    inline-size: var(--_gs-avatar-size);
    block-size: var(--_gs-avatar-size);
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none;
  }

  :host([shape='square']) {
    --_gs-avatar-radius: var(--gs-avatar-radius, var(--gs-radius-box));
  }

  [part='base'] {
    display: grid;
    place-items: center;
    box-sizing: border-box;
    inline-size: 100%;
    block-size: 100%;
    overflow: hidden;
    border-radius: var(--_gs-avatar-radius);
    background: var(--gs-avatar-bg, var(--gs-color-surface-hover));
    color: var(--gs-avatar-fg, var(--gs-color-text));
    outline: var(--gs-avatar-border-width, var(--gs-border-width)) solid
      var(--gs-avatar-border-color, transparent);
    outline-offset: calc(-1 * var(--gs-avatar-border-width, var(--gs-border-width)));
  }

  /* Fallback and image share one grid cell; the image covers the fallback once it loads. */
  [part='base'] > * {
    grid-area: 1 / 1;
  }

  [part='initials'] {
    font-family: inherit;
    font-size: var(
      --gs-avatar-font-size,
      max(calc(var(--_gs-avatar-size) * 0.4), var(--gs-type-caption-font-size))
    );
    font-weight: var(--gs-avatar-font-weight, var(--gs-type-label-md-font-weight));
    font-style: normal;
    line-height: 1;
    letter-spacing: normal;
    white-space: nowrap;
    user-select: none;
  }

  [part='icon'] {
    display: grid;
    inline-size: var(--gs-avatar-icon-size, calc(var(--_gs-avatar-size) * 0.6));
    block-size: var(--gs-avatar-icon-size, calc(var(--_gs-avatar-size) * 0.6));
  }

  [part='icon'] svg,
  [part='icon'] ::slotted(*) {
    inline-size: 100%;
    block-size: 100%;
  }

  [part='image'] {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
    opacity: 0;
    transition: opacity var(--gs-avatar-motion-duration, var(--gs-motion-duration-short))
      var(--gs-motion-easing);
  }

  :host(:state(loaded)) [part='image'] {
    opacity: 1;
  }

  /* The badge's center sits on the shape's edge at 45° (amendment V3): 14.64% in from the end
     edges of a circle's box; on a square, the corner arc's 45° point (0.2929 × the radius in).
     An outline in the page color separates it from the photo (amendment V1). */
  [part='badge'] {
    position: absolute;
    inset-block-end: calc(var(--_gs-avatar-size) * 0.1464);
    inset-inline-end: calc(var(--_gs-avatar-size) * 0.1464);
    display: flex;
    translate: 50% 50%;
    line-height: 0;
    border-radius: var(--gs-radius-full);
    outline: var(--gs-avatar-badge-outline-width, calc(2 * var(--gs-border-width))) solid
      var(--gs-avatar-badge-outline-color, var(--gs-color-surface));
  }

  :host(:dir(rtl)) [part='badge'] {
    translate: -50% 50%;
  }

  :host([shape='square']) [part='badge'] {
    inset-block-end: calc(var(--_gs-avatar-radius) * 0.2929);
    inset-inline-end: calc(var(--_gs-avatar-radius) * 0.2929);
  }

  [part='badge'][hidden] {
    display: none;
  }

  @media (forced-colors: active) {
    :host {
      --gs-avatar-bg: Canvas;
      --gs-avatar-fg: CanvasText;
      --gs-avatar-border-color: CanvasText;
      --gs-avatar-badge-outline-color: Canvas;
    }

    [part='base'],
    [part='badge'] {
      box-shadow: none;
    }
  }
`;var Ye=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},da=["circle","square"],ha=["eager","lazy"];function Ng(s,e){let t=s.trim().split(/\s+/u).filter(Boolean);if(t.length===0)return"";let r=new Intl.Segmenter(e,{granularity:"grapheme"}),i=n=>r.segment(n)[Symbol.iterator]().next().value?.segment??"",o=t.length>1?i(t[0])+i(t[t.length-1]):i(t[0]);try{return o.toLocaleUpperCase(e)}catch{return o.toUpperCase()}}var qg=w`<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="5.5" r="2.5"></circle><path d="M3 13.5c0-2.6 2.2-4.25 5-4.25s5 1.65 5 4.25"></path></svg>`;function Ug(s){s.dispatchEvent(new Event("load"))}function Bg(s){s.dispatchEvent(new Event("error"))}var Vg=["empty","loading","loaded","error"],be=class extends g{constructor(){super(...arguments),this.internals=this.attachInternals(),this.localize=new C(this),this.loadState="loading",this.imageKey="",this.hasBadge=!1,this.hasIcon=!1,this.childObserver=new MutationObserver(()=>this.requestUpdate()),this.loading="eager",this.shape="circle",this.onImageLoad=e=>{e.target.dataset.key===this.imageKey&&(this.loadState="loaded",Ug(this))},this.onImageError=e=>{e.target.dataset.key===this.imageKey&&(this.loadState="error",Bg(this))}}static{this.styles=Wd}get status(){return this.hasImage?this.loadState:"empty"}get hasImage(){return!!(this.src||this.srcset)}get name(){return this.label?.trim()??""}get shownInitials(){let e=this.initials?.trim();return e||(this.hasIcon?"":this.name?Ng(this.name,this.localize.lang):"")}connectedCallback(){super.connectedCallback(),this.childObserver.observe(this,{childList:!0,attributes:!0,attributeFilter:["slot"],subtree:!0})}disconnectedCallback(){super.disconnectedCallback(),this.childObserver.disconnect()}willUpdate(e){if(e.has("src")||e.has("srcset")){let t=`${this.src??""}
${this.srcset??""}`;t!==this.imageKey&&(this.imageKey=t,this.loadState="loading")}this.hasBadge=[...this.children].some(t=>t.slot==="badge"),this.hasIcon=[...this.children].some(t=>t.slot==="icon")}updated(){for(let e of Vg)e===this.status?this.internals.states.add(e):this.internals.states.delete(e)}render(){let e=this.name,t=this.shownInitials,r=t?h`<span part="initials" aria-hidden="true">${t}</span>`:h`<span part="icon" aria-hidden="true"><slot name="icon">${qg}</slot></span>`,i=this.hasImage&&this.loadState!=="error"?Kd(this.imageKey,h`<img
              part="image"
              alt=""
              data-key=${this.imageKey}
              src=${H(this.src||void 0)}
              srcset=${H(this.srcset||void 0)}
              loading=${this.loading}
              referrerpolicy=${H(this.referrerPolicy||void 0)}
              @load=${this.onImageLoad}
              @error=${this.onImageError}
            />`):u;return h`<span
        part="base"
        role=${H(e?"img":void 0)}
        aria-label=${H(e||void 0)}
        >${r}${i}</span
      ><span part="badge" ?hidden=${!this.hasBadge}
        ><slot name="badge" @slotchange=${()=>this.requestUpdate()}></slot
      ></span>`}};Ye([k()],be.prototype,"loadState",void 0);Ye([k()],be.prototype,"hasBadge",void 0);Ye([k()],be.prototype,"hasIcon",void 0);Ye([l()],be.prototype,"label",void 0);Ye([l({reflect:!0})],be.prototype,"src",void 0);Ye([l({reflect:!0})],be.prototype,"srcset",void 0);Ye([l({reflect:!0,useDefault:!0,converter:S("gs-avatar",ha,"eager","loading")})],be.prototype,"loading",void 0);Ye([l({attribute:"referrerpolicy",reflect:!0})],be.prototype,"referrerPolicy",void 0);Ye([l()],be.prototype,"initials",void 0);Ye([l({reflect:!0,useDefault:!0,converter:S("gs-avatar",da,"circle","shape")})],be.prototype,"shape",void 0);be=Ye([f("gs-avatar")],be);var Yd=Xe(class extends $e{constructor(s){if(super(s),s.type!==ve.ATTRIBUTE||s.name!=="class"||s.strings?.length>2)throw Error("`classMap()` can only be used in the `class` attribute and must be the only part in the attribute.")}render(s){return" "+Object.keys(s).filter(e=>s[e]).join(" ")+" "}update(s,[e]){if(this.st===void 0){this.st=new Set,s.strings!==void 0&&(this.nt=new Set(s.strings.join(" ").split(/\s/).filter(r=>r!=="")));for(let r in e)e[r]&&!this.nt?.has(r)&&this.st.add(r);return this.render(e)}let t=s.element.classList;for(let r of this.st)r in e||(t.remove(r),this.st.delete(r));for(let r in e){let i=!!e[r];i===this.st.has(r)||this.nt?.has(r)||(i?(t.add(r),this.st.add(r)):(t.remove(r),this.st.delete(r)))}return q}});var Xd=m`
  :host {
    --_gs-icon-size: var(--gs-icon-size, var(--gs-size-icon));
    display: inline-block;
    flex-shrink: 0;
    inline-size: var(--_gs-icon-size);
    block-size: var(--_gs-icon-size);
    color: var(--gs-icon-color, currentColor);
    vertical-align: var(--gs-icon-vertical-align, var(--gs-space-icon-baseline));
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'] {
    display: block;
    inline-size: 100%;
    block-size: 100%;
  }

  [part='svg'],
  ::slotted(svg) {
    display: block;
    inline-size: 100%;
    block-size: 100%;
  }

  /* Built-in drawings only: files keep their own stroke (decision K). */
  .builtin [part='svg'] {
    stroke-width: var(--gs-icon-stroke-width, var(--gs-stroke-width-icon));
  }

  :host(:dir(rtl)[mirror]) [part='base'],
  :host(:dir(rtl)) .directional {
    scale: -1 1;
  }
`;var cs=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},Qd="gesso",yo=new Map,Qs=new Set,mo=Symbol("resolveAgain");function eh(s){for(let e of Qs)e.library===s&&e[mo]()}function th(s,e){if(s===Qd)throw new Error(`gs-icon: "${Qd}" is the built-in set and can't be registered.`);yo.set(s,e),eh(s)}function rh(s){yo.delete(s)&&eh(s)}var Zd=new Set;function vo(s,e){Zd.has(s)||(Zd.add(s),console.warn(`gs-icon: ${e}`))}var Jd=new Set;function jg(s){if(Jd.has(s))return;Jd.add(s);let e=()=>{setTimeout(()=>{yo.has(s)||vo(`library:${s}`,`the icon library "${s}" isn't registered. Call registerIconLibrary("${s}", \u2026).`)},1e3)};document.readyState==="complete"?e():window.addEventListener("load",e,{once:!0})}var sh="http://www.w3.org/2000/svg",Gg=new Set(["svg","g","path","circle","ellipse","line","polyline","polygon","rect","defs","symbol","use","lineargradient","radialgradient","stop","clippath","mask","pattern"]),Hg=/url\(\s*(?!['"]?#)/i;function Kg(s){let e=s.name.toLowerCase(),t=s.value.trim();return e.startsWith("on")||e==="style"||/^\s*(javascript|data|vbscript):/i.test(t)||/javascript:/i.test(t)?!1:e==="href"||e==="xlink:href"?t.startsWith("#"):!Hg.test(t)}function ih(s){for(let e of[...s.children])e.namespaceURI!==sh||!Gg.has(e.localName.toLowerCase())?e.remove():ih(e);for(let e of[...s.attributes])Kg(e)||s.removeAttributeNode(e)}var Xs;function Wg(s){if(Xs===void 0){let e=globalThis.trustedTypes;try{Xs=e?e.createPolicy("gs-icon",{createHTML:t=>t}):null}catch{Xs=null}}return Xs?Xs.createHTML(s):s}function Yg(s){let e=new DOMParser().parseFromString(Wg(s),"image/svg+xml"),t=e.documentElement;if(t.namespaceURI!==sh||t.localName!=="svg"||e.getElementsByTagName("parsererror").length>0||(ih(t),t.childElementCount===0))return null;let r=document.importNode(t,!0);return r.setAttribute("aria-hidden","true"),r.setAttribute("focusable","false"),r.setAttribute("part","svg"),r}var bo=new Map;function Xg(s){let e=bo.get(s);return e||(e=(async()=>{let t;try{let r=await fetch(s,{mode:"cors",credentials:"same-origin"});if(!r.ok)return r.status>=500&&bo.delete(s),null;t=await r.text()}catch{return bo.delete(s),null}try{return Yg(t)}catch{return null}})(),bo.set(s,e)),e}function Qg(s){s.dispatchEvent(new Event("load"))}function Zg(s){s.dispatchEvent(new Event("error"))}function Jg(s,e){s.role=e===void 0?null:"img",s.ariaLabel=e??null}var wo={fromAttribute:s=>s??void 0},ef=s=>s.nodeType===Node.TEXT_NODE&&(s.textContent??"").trim()!=="",Tt=class extends g{constructor(){super(...arguments),this.mirror=!1,this.internals=this.attachInternals(),this.slotted=null,this.drawing=null,this.status="empty",this.request=0,this.stale=!0,this.pendingEvent=null,this.children$=new MutationObserver(()=>{([...this.childNodes].find(t=>t instanceof SVGSVGElement)??null)!==this.slotted&&this[mo]()})}static{this.styles=Xd}static{this.shadowRootOptions={...g.shadowRootOptions,slotAssignment:"manual"}}[mo](){this.stale=!0,this.requestUpdate()}connectedCallback(){super.connectedCallback(),this.children$.observe(this,{childList:!0}),this.library!==void 0&&Qs.add(this),this.status==="loading"&&this[mo](),this.hasUpdated&&this.syncMirrored()}disconnectedCallback(){super.disconnectedCallback(),this.children$.disconnect(),Qs.delete(this),this.status==="loading"&&(this.request+=1)}get named(){return(this.label??"").trim()!==""}willUpdate(e){e.has("library")&&(this.library!==void 0&&this.isConnected?Qs.add(this):Qs.delete(this)),(this.stale||e.has("name")||e.has("library")||e.has("src"))&&(this.stale=!1,this.resolveSource()),Jg(this.internals,this.named?this.label.trim():void 0),this.setState("labeled",this.named),this.setState("loading",this.status==="loading"),this.setState("error",this.status==="error")}resolveSource(){let e=[...this.childNodes],t=e.find(i=>i instanceof SVGSVGElement)??null;if(e.some(i=>i instanceof Element&&i!==t||ef(i))&&vo("content","only one child <svg> is shown; other content is ignored."),[t!==null,this.src!==void 0,this.name!==void 0].filter(Boolean).length>1&&vo("sources","more than one source is set; a slotted <svg> wins, then src, then name."),this.slotted=t,t){this.request+=1,this.drawing=null,this.status="slotted";return}if(this.src!==void 0)this.load(this.src);else if(this.library!==void 0&&this.name!==void 0){let i=yo.get(this.library);if(!i){this.request+=1,this.drawing=null,this.status="empty",jg(this.library);return}let o;try{o=i.resolve(this.name)}catch{o=void 0}o===void 0?this.fail():this.load(o,i.mutate?n=>i.mutate(n):void 0)}else this.name!==void 0&&this.library===void 0?(this.request+=1,this.drawing=null,yn(this.name)?this.status="builtin":(vo(`name:${this.name}`,`"${this.name}" isn't a built-in icon.`),this.fail())):(this.request+=1,this.drawing=null,this.status="empty")}fail(){this.request+=1,this.drawing=null,this.status="error",this.pendingEvent="error"}load(e,t){let r=++this.request;this.drawing=null,this.status="loading",Xg(e).then(i=>{if(r!==this.request)return;let o=i?i.cloneNode(!0):null;if(o&&t)try{t(o)}catch{o=null}this.drawing=o,this.status=o?"loaded":"error",this.pendingEvent=o?"load":"error",this.requestUpdate()})}setState(e,t){try{t?this.internals.states.add(e):this.internals.states.delete(e)}catch{}}updated(){this.syncMirrored();let e=this.shadowRoot.querySelector("slot");this.slotted?e.assign(this.slotted):e.assign();let t=this.pendingEvent;this.pendingEvent=null,t==="load"?Qg(this):t==="error"&&Zg(this)}drawn(){return this.status==="builtin"&&this.name!==void 0&&yn(this.name)?Ie(this.name,{part:"svg"}):this.status==="loaded"&&this.drawing?this.drawing:u}get builtin(){return this.status==="builtin"}get directional(){return this.builtin&&bc.has(this.name)}syncMirrored(){this.setState("mirrored",(this.mirror||this.directional)&&this.matches(":dir(rtl)"))}render(){return h`<span
      part="base"
      class=${Yd({builtin:this.builtin,directional:this.directional})}
      ><slot></slot>${this.drawn()}</span
    >`}};cs([l({converter:wo})],Tt.prototype,"name",void 0);cs([l({converter:wo})],Tt.prototype,"library",void 0);cs([l({converter:wo})],Tt.prototype,"src",void 0);cs([l({converter:wo})],Tt.prototype,"label",void 0);cs([l({type:Boolean,reflect:!0})],Tt.prototype,"mirror",void 0);Tt=cs([f("gs-icon")],Tt);function ua(s,e){let t=[];for(let r=s;r<=e;r+=1)t.push(r);return t}function Zs(s,e,t,r){let i=Number.isFinite(s)?Math.floor(s):r;return Math.min(Math.max(i,e),t)}function oh(s,e,t,r){let i=r,o=t,n=ua(1,Math.min(i,e)),a=ua(Math.max(e-i+1,i+1),e),c=Math.max(Math.min(s-o,e-i-2*o-1),i+2),d=Math.min(Math.max(s+o,i+2*o+2),a.length>0?a[0]-2:e-1),p=[...n];return c>i+2?p.push("ellipsis"):i+1<e-i&&p.push(i+1),p.push(...ua(c,d)),d<e-i-1?p.push("ellipsis"):e-i>i&&p.push(e-i),p.push(...a),p}var nh=m`
  :host {
    display: block;
    container: gs-pagination / inline-size;
    /* A size container has no width of its own in a shrink-to-fit parent (CLAUDE.md section 5,
       All (inline-size containers)). */
    min-inline-size: min(var(--gs-pagination-min-inline-size, var(--gs-size-pagination)), 100%);
  }

  :host([hidden]) {
    display: none;
  }

  [part='base'],
  [part='list'] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--gs-pagination-gap, var(--gs-space-1));
  }

  [part='list'] {
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    list-style: none;
  }

  [part~='item'] {
    display: flex;
  }

  /* Every item box: pages, Previous, Next (and their placeholders), and the ellipsis. */
  [part~='page'],
  [part='previous'],
  [part='next'],
  [part~='ellipsis'] {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-inline-size: var(--gs-pagination-item-size, var(--gs-size-control-min));
    min-block-size: var(--gs-pagination-item-size, var(--gs-size-control-min));
    line-height: var(--gs-pagination-line-height, var(--gs-type-label-md-line-height));
    font-weight: var(--gs-pagination-font-weight, var(--gs-type-label-md-font-weight));
  }

  /* The controls. Link and button modes look the same (visual spec, assumption 5). */
  [part~='page'],
  [part='previous'],
  [part='next'] {
    /* The visually hidden names sit inside their control. */
    position: relative;
    gap: var(--gs-space-1);
    margin: var(--gs-space-0);
    padding-block: var(--gs-space-0);
    padding-inline: var(--gs-pagination-item-padding-inline, var(--gs-space-2));
    border-width: var(--gs-space-0);
    border-radius: var(--gs-pagination-item-radius, var(--gs-radius-control));
    background-color: var(--gs-pagination-item-bg, transparent);
    color: var(--gs-pagination-item-color, var(--gs-color-text));
    font-family: inherit;
    font-size: inherit;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
    text-decoration-line: none;
    transition-property: background-color, border-color, color;
    transition-duration: var(--gs-pagination-motion-duration, var(--gs-motion-duration-short));
    transition-timing-function: var(--gs-motion-easing);
  }

  @media (hover: hover) {
    [part~='page']:hover,
    a[part='previous']:hover,
    a[part='next']:hover,
    button[part='previous']:hover,
    button[part='next']:hover {
      background-color: var(--gs-pagination-item-bg-hover, var(--gs-color-surface-hover));
    }
  }

  [part~='page']:active,
  a[part='previous']:active,
  a[part='next']:active,
  button[part='previous']:active,
  button[part='next']:active {
    background-color: var(--gs-pagination-item-bg-hover, var(--gs-color-surface-hover));
  }

  /* Only the current page has an edge (visual spec 2.4), so the others keep their measured width. */
  [part~='current'] {
    border: var(--gs-border-width) solid;
    border-color: var(--gs-pagination-current-border-color, var(--gs-color-action-bg));
    background-color: var(--gs-pagination-current-bg, var(--gs-color-action-bg));
    color: var(--gs-pagination-current-color, var(--gs-color-action-fg));
    font-weight: var(--gs-pagination-current-font-weight, var(--gs-font-weight-strong));
  }

  @media (hover: hover) {
    [part~='current']:hover {
      background-color: var(--gs-pagination-current-bg-hover, var(--gs-color-action-bg-hover));
    }
  }

  [part~='current']:active {
    background-color: var(--gs-pagination-current-bg-pressed, var(--gs-color-action-bg-pressed));
  }

  [part~='page']:focus:not(:focus-visible),
  [part='previous']:focus:not(:focus-visible),
  [part='next']:focus:not(:focus-visible) {
    outline-style: none;
  }

  [part~='page']:focus-visible,
  [part='previous']:focus-visible,
  [part='next']:focus-visible {
    outline-style: solid;
    outline-width: var(--gs-pagination-focus-ring-width, var(--gs-focus-ring-width));
    outline-color: var(--gs-pagination-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-pagination-focus-ring-offset, var(--gs-focus-ring-offset));
  }

  [part='icon'] {
    flex: none;
    inline-size: 1em;
    block-size: 1em;
  }

  /* Previous on the first page, Next on the last: space kept, hidden from everyone. */
  .placeholder {
    visibility: hidden;
  }

  /* The chevrons point the way they lead (MIRRORED_ICONS); a flip has no logical form. */
  :host(:dir(rtl)) [part='icon'] {
    transform: scaleX(-1);
  }

  [part~='ellipsis'] {
    color: var(--gs-pagination-ellipsis-color, var(--gs-color-text-subtle));
  }

  /* The full layout shows the list; the compact one shows the summary instead. */
  [part='summary'] {
    display: none;
    font-size: var(--gs-pagination-summary-font-size, var(--gs-type-label-md-font-size));
    line-height: var(--gs-pagination-line-height, var(--gs-type-label-md-line-height));
    font-weight: var(--gs-pagination-font-weight, var(--gs-type-label-md-font-weight));
    font-variant-numeric: tabular-nums;
    color: var(--gs-pagination-summary-color, var(--gs-color-text-subtle));
  }

  :host([compact]) [part='list'] {
    display: none;
  }

  :host([compact]) [part='summary'] {
    display: inline;
  }

  @container gs-pagination (inline-size < 33rem) {
    [part='list'] {
      display: none;
    }

    [part='summary'] {
      display: inline;
    }
  }

  .read {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /*
   * Forced colors: items in LinkText (link mode) or ButtonText, the current page in Highlight and
   * HighlightText with a HighlightText edge, the ring and ellipsis in CanvasText. System colors
   * only as token values (CLAUDE.md section 4). The current page draws its own Highlight fill
   * (forced-color-adjust: none), or Chromium's text backplate hides its HighlightText (CLAUDE.md
   * section 5, Forced colors). No shadow is drawn, so there is none to remove.
   */
  @media (forced-colors: active) {
    :host {
      --gs-pagination-item-color: ButtonText;
      --gs-pagination-item-bg: ButtonFace;
      --gs-pagination-current-bg: Highlight;
      --gs-pagination-current-bg-hover: Highlight;
      --gs-pagination-current-bg-pressed: Highlight;
      --gs-pagination-current-color: HighlightText;
      --gs-pagination-current-border-color: HighlightText;
      --gs-pagination-ellipsis-color: CanvasText;
      --gs-pagination-focus-ring-color: CanvasText;
    }

    :host(:state(link)) {
      --gs-pagination-item-color: LinkText;
      --gs-pagination-item-bg: Canvas;
    }

    [part~='current'] {
      forced-color-adjust: none;
    }
  }
`;var ae=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},ko={fromAttribute:s=>s??void 0},xo="read",ah={template:!1};function pa(s,e,t){return s.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:e==="gs-before-select"}))}function tf(s){return s.button!==0||s.ctrlKey||s.metaKey||s.shiftKey||s.altKey}var j=class extends g{constructor(){super(...arguments),this.page=1,this.totalPages=0,this.siblingCount=1,this.boundaryCount=1,this.compact=!1,this.quiet=!1,this.internals=this.attachInternals(),this.localize=new C(this),this.statusText="",this.statusFrame=0,this.focusedBefore=null,this.userChange=!1}static{this.styles=nh}get total(){return Zs(this.totalPages,0,Number.MAX_SAFE_INTEGER,0)}get current(){return Zs(this.page,1,Math.max(this.total,1),1)}get linkMode(){return this.hrefFormatter!==void 0||this.href!==void 0}hrefOf(e){if(this.hrefFormatter)return this.hrefFormatter(e);let t=this.href??"";return!t.includes("{page}")&&!ah.template&&(ah.template=!0,console.warn("gs-pagination: `href` has no `{page}`, so every page links to the same URL. Add `{page}` where the number goes, or set `hrefFormatter`.")),t.replaceAll("{page}",String(e))}format(e){try{return new Intl.NumberFormat(this.localize.lang).format(e)}catch{return new Intl.NumberFormat().format(e)}}setState(e,t){t?this.internals.states.add(e):this.internals.states.delete(e)}disconnectedCallback(){super.disconnectedCallback(),cancelAnimationFrame(this.statusFrame),this.statusFrame=0}willUpdate(e){this.focusedBefore=this.shadowRoot?.activeElement??null,e.has("page")&&!this.userChange&&this.statusText!==""&&(cancelAnimationFrame(this.statusFrame),this.statusFrame=0,this.statusText="")}updated(){let e=this.focusedBefore;this.focusedBefore=null,e&&!e.isConnected&&this.shadowRoot?.querySelector('[aria-current="page"]')?.focus();let t=this.total,r=this.current;this.setState("link",this.linkMode),this.setState("first",t>=2&&r===1),this.setState("last",t>=2&&r===t)}pageTemplate(e,t){let r=this.format(e),i=(this.pageFormatter??(a=>this.localize.term("page",a)))(r),o=t?"page current":"page",n=h`<span class=${xo}>${i}</span
      ><span aria-hidden="true">${r}</span>`;return this.linkMode?h`<a
          part=${o}
          href=${this.hrefOf(e)}
          aria-current=${t?"page":u}
          data-page=${e}
          >${n}</a
        >`:h`<button
          part=${o}
          type="button"
          aria-current=${t?"page":u}
          data-page=${e}
        >
          ${n}
        </button>`}sideTemplate(e,t,r){let i=e==="previous",o=i?this.previousLabel??this.localize.term("previousPage"):this.nextLabel??this.localize.term("nextPage"),n=this.localize.term(e),a=Ie(i?"chevron-start":"chevron-end",{part:"icon"}),c=i?h`${a}<span class=${xo}>${o}</span><span aria-hidden="true">${n}</span>`:h`<span class=${xo}>${o}</span><span aria-hidden="true">${n}</span>${a}`;return t<1||t>r?h`<span part=${e} class="placeholder">${c}</span>`:this.linkMode?h`<a
          part=${e}
          href=${this.hrefOf(t)}
          rel=${i?"prev":"next"}
          data-page=${t}
          >${c}</a
        >`:h`<button part=${e} type="button" data-page=${t}>${c}</button>`}summaryText(){let e=this.format(this.current),t=this.format(this.total);return this.summaryFormatter?this.summaryFormatter(e,t):this.localize.term("pageOf",e,t)}onClick(e){let t=e.composedPath().find(a=>a instanceof HTMLElement&&"page"in a.dataset);if(!t||tf(e))return;let r=Number(t.dataset.page),i=this.current;if(r===i)return;let o=this.linkMode,n=o?t.getAttribute("href")??void 0:void 0;A(e,()=>{if(o&&e.eventPhase===Event.NONE)return;let a={page:r,previousPage:i,href:n};if(!pa(this,"gs-before-select",a)){o&&e.preventDefault();return}if(o){pa(this,"gs-select",a);return}this.userChange=!0,this.page=r;try{this.performUpdate()}finally{this.userChange=!1}pa(this,"gs-select",a),this.announce()})}announce(){this.quiet||(cancelAnimationFrame(this.statusFrame),this.statusText="",this.statusFrame=requestAnimationFrame(()=>{this.statusFrame=0,!this.quiet&&!this.linkMode&&(this.statusText=this.summaryText())}))}itemTemplate(e,t){return e==="ellipsis"?h`<li part="item ellipsis" aria-hidden="true">…</li>`:h`<li part="item">${this.pageTemplate(e,e===t)}</li>`}render(){let e=this.total;if(e<2)return u;let t=this.current,r=oh(t,e,Zs(this.siblingCount,0,5,1),Zs(this.boundaryCount,1,5,1)),i=(a,c)=>a==="ellipsis"?`ellipsis-${r.indexOf(t)>c?"start":"end"}`:a,o=this.summaryText(),n=this.summaryFormatter?void 0:this.localize.termDirection("pageOf");return h`<nav
      part="base"
      @click=${a=>this.onClick(a)}
      aria-label=${(this.label??this.localize.term("pagination"))||u}
    >
      ${this.sideTemplate("previous",t-1,e)}
      <ul part="list">
        ${Yi(r,i,a=>this.itemTemplate(a,t))}
      </ul>
      <span part="summary" dir=${n??u}>${o}</span>
      ${this.sideTemplate("next",t+1,e)}
      ${this.linkMode?u:h`<div part="status" class=${xo} role="status">${this.statusText}</div>`}
    </nav>`}};ae([l({type:Number,useDefault:!0})],j.prototype,"page",void 0);ae([l({type:Number,attribute:"total-pages",useDefault:!0})],j.prototype,"totalPages",void 0);ae([l({type:Number,attribute:"sibling-count",useDefault:!0})],j.prototype,"siblingCount",void 0);ae([l({type:Number,attribute:"boundary-count",useDefault:!0})],j.prototype,"boundaryCount",void 0);ae([l({converter:ko})],j.prototype,"href",void 0);ae([l({attribute:!1})],j.prototype,"hrefFormatter",void 0);ae([l({converter:ko})],j.prototype,"label",void 0);ae([l({type:Boolean,reflect:!0})],j.prototype,"compact",void 0);ae([l({attribute:"previous-label",converter:ko})],j.prototype,"previousLabel",void 0);ae([l({attribute:"next-label",converter:ko})],j.prototype,"nextLabel",void 0);ae([l({attribute:!1})],j.prototype,"pageFormatter",void 0);ae([l({attribute:!1})],j.prototype,"summaryFormatter",void 0);ae([l({type:Boolean})],j.prototype,"quiet",void 0);ae([k()],j.prototype,"statusText",void 0);j=ae([f("gs-pagination")],j);var rf=m`
  :host {
    --_gap: var(--gs-input-gap, var(--gs-space-2));
    --_fg: var(--gs-command-palette-field-fg, var(--gs-input-fg, var(--gs-color-text)));
    --_bg: var(--gs-command-palette-field-bg, var(--gs-input-bg, var(--gs-color-surface)));
    --_bg-readonly: var(--gs-input-bg-readonly, var(--gs-color-surface-raised));
    --_bg-disabled: var(--gs-input-bg-disabled, var(--gs-color-disabled-bg));
    --_fg-disabled: var(--gs-input-fg-disabled, var(--gs-color-disabled-fg));
    --_placeholder-fg: var(
      --gs-command-palette-field-placeholder-fg,
      var(--gs-input-placeholder-fg, var(--gs-color-text-subtle))
    );
    --_hint-fg: var(--gs-input-hint-fg, var(--gs-color-text-subtle));
    --_error-fg: var(--gs-input-error-fg, var(--gs-color-danger-icon));
    --_border-width: var(--gs-input-border-width, var(--gs-border-width));
    --_border-color: var(
      --gs-command-palette-field-border-color,
      var(--gs-input-border-color, var(--gs-color-border))
    );
    --_border-color-hover: var(
      --gs-command-palette-field-border-color-hover,
      var(--gs-input-border-color-hover, var(--gs-color-action-bg))
    );
    --_border-color-invalid: var(--gs-input-border-color-invalid, var(--gs-color-danger-border));
    --_radius: var(
      --gs-command-palette-field-radius,
      var(--gs-input-radius, var(--gs-radius-control))
    );
    --_button-radius: var(--gs-input-radius, var(--gs-radius-button));
    --_padding-inline: var(--gs-input-padding-inline, var(--gs-space-3));
    --_padding-block: var(--gs-input-padding-block, var(--gs-space-1));
    --_min-size: var(--gs-input-min-size, var(--gs-target-size-min));
    --_control-min-size: var(--gs-input-min-size, var(--gs-size-control-min));
    --_font-size: var(--gs-input-font-size, var(--gs-font-size-md));
    --_icon-size: var(--gs-input-icon-size, var(--gs-control-size));
    --_button-bg-hover: var(--gs-input-button-bg-hover, var(--gs-color-surface-hover));
    --_ring-color: var(
      --gs-command-palette-field-focus-ring-color,
      var(--gs-input-focus-ring-color, var(--gs-focus-ring-color))
    );
    --_ring-width: var(--gs-input-focus-ring-width, var(--gs-focus-ring-width));
    --_ring-offset: var(--gs-input-focus-ring-offset, var(--gs-focus-ring-offset));

    --_box-padding: var(--gs-command-palette-padding, var(--gs-space-3));
    --_subtle-fg: var(--gs-color-text-subtle);
    --_line: var(--gs-color-action-bg);
    --_footer-line: var(--gs-color-border-subtle);
    --_dir: 1;
  }

  :host(:dir(rtl)) {
    --_dir: -1;
  }
`,sf=m`
  /* Dialog's host rule: the shared text field's display: block doesn't apply to a palette, whose
     only content is in the top layer. */
  :host {
    display: contents;
  }

  :host([hidden]) {
    display: none;
  }

  [part='dialog'] {
    inline-size: min(
      100% - 2 * var(--gs-space-4),
      var(--gs-command-palette-inline-size, var(--gs-size-dialog))
    );
    margin-block: var(--gs-command-palette-offset-block-start, var(--gs-space-8)) auto;
    margin-inline: auto;
    border-color: var(
      --gs-command-palette-border-color,
      var(--gs-dialog-border-color, var(--gs-color-border))
    );
    border-radius: var(
      --gs-command-palette-radius,
      var(--gs-dialog-radius, var(--gs-radius-popup))
    );
    background-color: var(--gs-command-palette-bg, var(--gs-dialog-bg, var(--gs-color-surface)));
    color: var(--gs-command-palette-fg, var(--gs-dialog-fg, var(--gs-color-text)));
    box-shadow: var(--gs-command-palette-shadow, var(--gs-dialog-shadow, var(--gs-shadow-raised)));
  }

  [part='dialog']::backdrop {
    background-color: var(
      --gs-command-palette-backdrop,
      var(--gs-dialog-backdrop, var(--gs-color-backdrop))
    );
  }

  [part='base'] {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    gap: var(--_box-padding);
    min-block-size: var(--gs-space-0);
    padding: var(--_box-padding);
  }

  /* With show-label, the label sits above the field, closer to it than the list is. */
  [part='label'] {
    margin-block-end: calc(var(--gs-space-2) - var(--_box-padding));
  }

  [part='field'] {
    flex: none;
  }

  [part='listbox'] {
    flex: 0 1 auto;
    min-block-size: var(--gs-space-0);
    max-block-size: var(
      --gs-command-palette-listbox-max-block-size,
      var(--gs-popup-max-block-size)
    );
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  [part='empty'] {
    padding-block: var(--gs-space-6);
    color: var(--gs-command-palette-empty-fg, var(--_subtle-fg));
    font-size: var(--gs-type-body-sm-font-size);
    line-height: var(--gs-type-body-sm-line-height);
    text-align: center;
  }

  /* Takes no space of its own: it sits in the gap under the field, half the gap below it. */
  [part='progress'] {
    position: relative;
    flex: none;
    block-size: var(--gs-indicator-width);
    margin-block: calc(-1 * (var(--_box-padding) + var(--gs-indicator-width)) / 2);
    overflow: hidden;
    border-radius: var(--gs-radius-full);
  }

  [part='progress']::before {
    content: '';
    position: absolute;
    inset-block: var(--gs-space-0);
    inset-inline-start: var(--gs-space-0);
    inline-size: 40%;
    border-radius: inherit;
    background-color: var(--_line);
    animation: gs-command-palette-sweep
      var(--gs-command-palette-motion-duration, var(--gs-motion-duration-loop)) linear infinite;
  }

  @keyframes gs-command-palette-sweep {
    from {
      translate: calc(var(--_dir) * -100%) 0;
    }
    to {
      translate: calc(var(--_dir) * 250%) 0;
    }
  }

  /* Reduced motion: nothing moves; the segment stays at the inline start and fades. */
  @media (prefers-reduced-motion: reduce) {
    [part='progress']::before {
      translate: none;
      animation: gs-command-palette-fade
        var(--gs-command-palette-motion-duration, var(--gs-motion-duration-loop)) ease-in-out
        infinite alternate;
    }
  }

  @keyframes gs-command-palette-fade {
    from {
      opacity: 1;
    }
    to {
      opacity: 0.4;
    }
  }

  /* The footer runs edge to edge under a subtle line (Dialog's footer rule is replaced). */
  [part='footer'] {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: flex-start;
    gap: var(--gs-space-2) var(--gs-space-4);
    margin-inline: calc(-1 * var(--_box-padding));
    margin-block-end: calc(-1 * var(--_box-padding));
    padding-block: var(--gs-space-2);
    padding-inline: var(--_box-padding);
    border-block-start: var(--gs-border-width) solid var(--_footer-line);
    color: var(--_subtle-fg);
    font-size: var(--gs-type-body-sm-font-size);
    line-height: var(--gs-type-body-sm-line-height);
  }

  /* Visually hidden, still the accessible name (CLAUDE.md section 6, Labels). 1px is part of the
     technique, not a theme value (as Copy Button's status). */
  :host(:not([show-label])) [part='label'],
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
      --gs-command-palette-border-color: CanvasText;
      --gs-command-palette-empty-fg: CanvasText;
      --_subtle-fg: CanvasText;
      --_line: CanvasText;
      --_footer-line: CanvasText;
    }

    /* Set directly, not through a token (CLAUDE.md 5, forced colors row). */
    [part='dialog'] {
      box-shadow: none;
    }

    /* A drawn line: without this, its background is forced to Canvas (Progress's rule). */
    [part='progress']::before {
      forced-color-adjust: none;
    }
  }
`,lh=[rf,et,sf],ch=m`
  :host {
    --_fg-active: var(--gs-command-palette-item-fg-active, var(--gs-color-action-fg));
    --_secondary-fg: var(--gs-command-palette-item-description-fg, var(--gs-color-text-subtle));
    --_fg-disabled: var(--gs-input-fg-disabled, var(--gs-color-disabled-fg));
    --_radius: var(
      --gs-command-palette-field-radius,
      var(--gs-input-radius, var(--gs-radius-control))
    );
    --_outline: var(
      --gs-command-palette-field-border-color,
      var(--gs-input-border-color, var(--gs-color-border))
    );
    display: block;
  }

  :host([hidden]),
  :host(:state(filtered)) {
    display: none;
  }

  [part='base'] {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--gs-space-3);
    box-sizing: border-box;
    min-block-size: var(--gs-target-size-min);
    padding-block: var(--gs-command-palette-item-padding-block, var(--gs-space-2));
    padding-inline: var(--gs-command-palette-item-padding-inline, var(--gs-space-3));
    border-radius: var(--_radius);
    overflow-wrap: anywhere;
    cursor: pointer;
  }

  [part='start'],
  [part='end'] {
    display: inline-flex;
    flex: none;
    align-items: center;
    gap: var(--gs-space-1);
  }

  [part='label'] {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    min-inline-size: var(--gs-space-0);
  }

  [part='description'],
  [part='end'] {
    color: var(--_secondary-fg);
    font-size: var(
      --gs-command-palette-item-description-font-size,
      var(--gs-type-body-sm-font-size)
    );
    line-height: var(
      --gs-command-palette-item-description-line-height,
      var(--gs-type-body-sm-line-height)
    );
  }

  @media (hover: hover) {
    :host(:not(:state(disabled))) [part='base']:hover {
      outline-style: solid;
      outline-width: var(--gs-border-width);
      outline-color: var(--_outline);
      outline-offset: calc(-1 * var(--gs-border-width));
    }
  }

  /* The active item: a solid highlight in the action colors, 3:1 or more against the list; its
     description and shortcut hint take the highlight's text color. */
  :host(:state(active)) {
    --_secondary-fg: var(--_fg-active);
  }

  :host(:state(active)) [part='base'] {
    background-color: var(--gs-command-palette-item-bg-active, var(--gs-color-action-bg));
    color: var(--_fg-active);
  }

  :host(:state(disabled)) {
    --_secondary-fg: var(--_fg-disabled);
  }

  :host(:state(disabled)) [part='base'] {
    color: var(--_fg-disabled);
    cursor: default;
  }

  /* An active disabled item keeps the disabled text, so it still reads as unavailable, and shows
     it is active with a ring inside its edge instead of the highlight. */
  :host(:state(active):state(disabled)) [part='base'] {
    background-color: transparent;
    outline: var(--gs-focus-ring-width) solid var(--gs-focus-ring-color);
    outline-offset: calc(-1 * var(--gs-focus-ring-width));
  }

  @media (forced-colors: active) {
    :host {
      --gs-command-palette-item-bg-active: Highlight;
      --gs-command-palette-item-fg-active: HighlightText;
      --gs-command-palette-item-description-fg: CanvasText;
      --_fg-disabled: GrayText;
    }

    :host(:state(active)) {
      --_secondary-fg: HighlightText;
    }

    /* Highlight / HighlightText are already system colors; without this, Chromium paints its
       text backplate (Canvas) behind the text (CLAUDE.md 5, forced colors row). */
    :host(:state(active)) [part='base'] {
      forced-color-adjust: none;
    }
  }
`,dh=m`
  :host {
    display: block;
  }

  :host([hidden]),
  :host(:state(filtered)) {
    display: none;
  }

  [part='label'] {
    padding-block: var(--gs-space-2);
    padding-inline: var(--gs-command-palette-item-padding-inline, var(--gs-space-3));
    color: var(--gs-command-palette-group-label-fg, var(--gs-color-text-subtle));
    font-size: var(--gs-font-size-sm);
    font-weight: var(--gs-font-weight-strong);
  }

  @media (forced-colors: active) {
    :host {
      --gs-command-palette-group-label-fg: CanvasText;
    }
  }
`;var Co=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},uh=s=>s.replace(/\s+/g," ").trim();function _o(s){let e="";for(let t of s.childNodes)(t.nodeType===Node.TEXT_NODE||t instanceof Element&&!t.hasAttribute("slot"))&&(e+=t.textContent??"");return uh(e)}function hh(s,e){let t="";for(let r of s.children)r.slot===e&&(t+=` ${r.textContent??""}`);return uh(t)}function of(s){s.role="option"}var fa=Symbol("gesso.commandPaletteItemState"),nf={fromAttribute:s=>s??void 0};function ga(s,e,t){t?s.states.add(e):s.states.delete(e)}var qe=class extends g{static{this.styles=ch}constructor(){super(),this.keywords="",this.disabled=!1,this.paletteState={active:!1,filtered:!1,groupDisabled:!1},this.observer=new MutationObserver(()=>this.syncText()),this.internals=this.attachInternals(),of(this.internals)}get value(){return this.getAttribute("value")??_o(this)}set value(e){this.setAttribute("value",String(e))}get effectivelyDisabled(){return this.disabled||this.paletteState.groupDisabled}[fa](e){let t=this.paletteState;t.active===e.active&&t.filtered===e.filtered&&t.groupDisabled===e.groupDisabled||(this.paletteState={...e},this.syncStates())}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["slot"]}),this.syncText()}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}updated(){this.syncStates();let e=this.keyshortcuts||null;this.internals.ariaKeyShortcuts!==e&&(this.internals.ariaKeyShortcuts=e)}syncText(){let t=[_o(this),hh(this,"description"),hh(this,"end")].filter(Boolean).join(", ")||null;this.internals.ariaLabel!==t&&(this.internals.ariaLabel=t)}syncStates(){let{active:e,filtered:t}=this.paletteState,r=this.effectivelyDisabled;this.internals.ariaSelected=e?"true":null,this.internals.ariaDisabled=r?"true":null,ga(this.internals,"active",e),ga(this.internals,"filtered",t),ga(this.internals,"disabled",r)}render(){return h`<div part="base">
      <span part="start"><slot name="start"></slot></span>
      <span part="label">
        <slot></slot>
        <span part="description"><slot name="description"></slot></span>
      </span>
      <span part="end"><slot name="end"></slot></span>
    </div>`}};Co([l({useDefault:!0})],qe.prototype,"keywords",void 0);Co([l({converter:nf})],qe.prototype,"keyshortcuts",void 0);Co([l({type:Boolean,reflect:!0})],qe.prototype,"disabled",void 0);qe=Co([f("gs-command-palette-item")],qe);var ba=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function af(s){s.role="group"}var ma=Symbol("gesso.commandPaletteGroupState"),pt=class extends g{static{this.styles=dh}constructor(){super(),this.label="",this.disabled=!1,this.observer=new MutationObserver(()=>this.syncName()),this.internals=this.attachInternals(),af(this.internals)}[ma](e){e?this.internals.states.add("filtered"):this.internals.states.delete("filtered")}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["slot"]})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect()}updated(){this.syncName()}syncName(){let e="";for(let r of this.children)r.slot==="label"&&(e+=` ${r.textContent}`);let t=e.replace(/\s+/g," ").trim()||this.label.trim()||null;this.internals.ariaLabel!==t&&(this.internals.ariaLabel=t)}render(){return h`<div part="base">
      <div part="label"><slot name="label">${this.label}</slot></div>
      <slot></slot>
    </div>`}};ba([l({useDefault:!0})],pt.prototype,"label",void 0);ba([l({type:Boolean,reflect:!0})],pt.prototype,"disabled",void 0);pt=ba([f("gs-command-palette-group")],pt);var Ee=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};function lf(s){let e=[];for(let t of s.children)if(t instanceof qe)e.push(t);else if(t instanceof pt)for(let r of t.children)r instanceof qe&&e.push(r);return e}var cf=Symbol("gesso.commandPalette.statusTick"),df={fromAttribute:s=>s??void 0},hf=1e3;function uf(s,e){return Ms(_o(s),e)||Ms(s.keywords,e)}function pf(s,e){s.dispatchEvent(new CustomEvent("gs-select",{detail:{item:s,value:e},bubbles:!0,composed:!0}))}function gf(s,e){s.dispatchEvent(new CustomEvent("gs-search",{detail:{query:e},bubbles:!0,composed:!0}))}function ph(s){let e=s.parentElement;return e instanceof pt?e:null}function zo(s){return s.disabled||(ph(s)?.disabled??!1)}var te=class extends W{constructor(){super(...arguments),this.showLabel=!1,this.query="",this.keepQuery=!1,this.loading=!1,this.filter=void 0,this.terms=new C(this),this.active=null,this.footerFilled=!1,this.startFilled=!1,this.statusText="",this.composing=!1,this.observer=new MutationObserver(()=>this.requestUpdate()),this.handleInput=e=>{this.composing||this.applyQuery(e.target.value)},this.handleCompositionStart=()=>{this.composing=!0},this.handleCompositionEnd=e=>{this.composing=!1,this.applyQuery(e.target.value)},this.handleKeyDown=e=>{this.composing||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||(e.key==="ArrowDown"||e.key==="ArrowUp"?(e.preventDefault(),this.move(e.key==="ArrowDown"?1:-1)):e.key==="Enter"&&(e.preventDefault(),this.active&&this.choose(this.active)))},this.handlePointerDown=e=>{e.button===0&&e.preventDefault()},this.handleClick=e=>{let t=e.composedPath().find(r=>r instanceof qe);!t||zo(t)||!this.items.includes(t)||A(e,()=>this.choose(t))}}static{this.styles=[Gr,...lh]}get items(){return lf(this)}get matchingItems(){let e=this.items,t=this.query??"";if(this.filter===null||t.trim()==="")return e;let r=this.filter??uf;return e.filter(i=>r(i,t))}get activeItem(){return this.active}get name(){return this.label||this.terms.term("commandPalette")}get dialogName(){return{labelledBy:"label"}}initialFocusTarget(){let e=this.input;return e?.select(),e}focus(e){this.open?this.input?.focus(e):super.focus(e)}closedByValue(){return"any"}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.observer.observe(this,{childList:!0,subtree:!0,characterData:!0,attributes:!0,attributeFilter:["disabled","value","keywords","slot","label"]})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),clearTimeout(this.statusTimer)}get input(){return this.renderRoot?.querySelector('[part="input"]')??null}willUpdate(e){super.willUpdate(e),this.footerFilled=[...this.children].some(r=>r.slot==="footer"),this.startFilled=[...this.children].some(r=>r.slot==="start"),e.has("open")&&this.open&&(this.keepQuery||(this.query="",this.active=null),clearTimeout(this.statusTimer),this.statusText="");let t=this.matchingItems.filter(r=>!zo(r));(!this.active||!t.includes(this.active))&&(this.active=t[0]??null)}updated(e){super.updated(e);let t=new Set(this.matchingItems);for(let i of this.items)i[fa]({active:i===this.active,filtered:!t.has(i),groupDisabled:ph(i)?.disabled??!1});for(let i of this.children){if(!(i instanceof pt))continue;let o=[...i.children].some(n=>n instanceof qe&&t.has(n));i[ma](!o)}let r=this.input;r&&r.ariaActiveDescendantElement!==this.active&&(r.ariaActiveDescendantElement=this.active),e.has("active")&&Lt(this.active),e.has("loading")&&e.get("loading")===!0&&!this.loading&&this.open&&this.scheduleStatus()}get navigable(){return this.matchingItems.filter(e=>!zo(e))}applyQuery(e){this.query=e,this.active=null,this.setStatus(""),this.performUpdate(),gf(this,e),this.scheduleStatus()}move(e){let t=this.navigable;if(t.length===0)return;let r=this.active?t.indexOf(this.active):-1,i=r===-1?e===1?0:t.length-1:(r+e+t.length)%t.length;this.active=t[i]}choose(e){if(zo(e))return;let t=e.value;this.requestClose(t),pf(e,t)}setStatus(e){clearTimeout(this.statusTimer),this.statusText="",e!==""&&requestAnimationFrame(()=>{this.statusText=e})}get resultsText(){if(this.loading)return this.terms.term("loading");let e=this.matchingItems.length;return this.resultsFormatter?.(e)??this.terms.term("results",e)}scheduleStatus(){clearTimeout(this.statusTimer),this.statusTimer=setTimeout(()=>{this.open&&this.setStatus(this.resultsText)},hf)}[cf](){clearTimeout(this.statusTimer),this.open&&(this.statusText=this.resultsText)}renderContent(){let e=this.name,t=this.matchingItems.length===0&&!this.loading;return h`
      <div part="base">
        <label part="label" id="label" for="input"><slot name="label">${e}</slot></label>
        <div part="field">
          <span part="start" ?hidden=${!this.startFilled}><slot name="start"></slot></span>
          <input
            part="input"
            id="input"
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="listbox"
            aria-autocomplete="list"
            autocomplete="off"
            autocapitalize="off"
            spellcheck="false"
            placeholder=${this.placeholder??this.terms.term("searchCommands")}
            .value=${R(this.query??"")}
            @input=${this.handleInput}
            @keydown=${this.handleKeyDown}
            @compositionstart=${this.handleCompositionStart}
            @compositionend=${this.handleCompositionEnd}
          />
        </div>
        <div part="progress" ?hidden=${!this.loading}></div>
        <div
          part="listbox"
          id="listbox"
          ?hidden=${this.matchingItems.length===0}
          role="listbox"
          aria-labelledby="label"
          aria-busy=${this.loading?"true":u}
          @pointerdown=${this.handlePointerDown}
          @click=${this.handleClick}
        >
          <slot></slot>
        </div>
        <div part="empty" ?hidden=${!t}>
          <slot name="empty">${this.terms.term("noResults")}</slot>
        </div>
        <div part="footer" ?hidden=${!this.footerFilled}><slot name="footer"></slot></div>
        <div part="status" role="status">${this.statusText}</div>
      </div>
    `}};Ee([l()],te.prototype,"label",void 0);Ee([l({type:Boolean,reflect:!0,attribute:"show-label"})],te.prototype,"showLabel",void 0);Ee([l({converter:df})],te.prototype,"placeholder",void 0);Ee([l({useDefault:!0})],te.prototype,"query",void 0);Ee([l({type:Boolean,reflect:!0,attribute:"keep-query"})],te.prototype,"keepQuery",void 0);Ee([l({type:Boolean,reflect:!0})],te.prototype,"loading",void 0);Ee([l({attribute:!1})],te.prototype,"filter",void 0);Ee([l({attribute:!1})],te.prototype,"resultsFormatter",void 0);Ee([k()],te.prototype,"active",void 0);Ee([k()],te.prototype,"footerFilled",void 0);Ee([k()],te.prototype,"startFilled",void 0);Ee([k()],te.prototype,"statusText",void 0);te=Ee([f("gs-command-palette")],te);var gh=m`
  :host {
    display: block;
    box-sizing: border-box;
    /* Its width comes from its container, never from its steps: otherwise a container that sizes
       to its content (a centered flex column) grows to the row's width and overflows, and once
       compact it shrinks to the summary and never gives the row room again (decision I). */
    contain: inline-size;
    inline-size: 100%;
    /* With no width given (an inline-block, an auto grid track), it is this wide, never wider than
       its container (CLAUDE.md section 5, All (inline-size containers), Meter's rule). Contained,
       its own width counts as this, not 0. */
    contain-intrinsic-inline-size: var(--gs-steps-min-inline-size, var(--gs-size-steps));
    min-inline-size: min(var(--gs-steps-min-inline-size, var(--gs-size-steps)), 100%);
  }

  :host([hidden]) {
    display: none;
  }

  [part='list'] {
    display: flex;
    gap: var(--gs-steps-gap, var(--gs-space-2));
    margin: var(--gs-space-0);
    padding: var(--gs-space-0);
    list-style: none;
  }

  [part='item'] {
    flex: 1 1 0;
    min-inline-size: var(--gs-steps-item-min-inline-size, var(--gs-size-steps-item));
  }

  :host([orientation='vertical']) [part='list'] {
    flex-direction: column;
  }

  :host([orientation='vertical']) [part='item'] {
    flex: none;
    min-inline-size: var(--gs-space-0);
  }

  [part='summary'] {
    margin: var(--gs-space-0);
    color: var(--gs-steps-summary-color, var(--gs-color-text-subtle));
    font-size: var(--gs-steps-summary-font-size, var(--gs-type-label-md-font-size));
    line-height: var(--gs-steps-summary-line-height, var(--gs-type-label-md-line-height));
    font-weight: var(--gs-type-label-md-font-weight);
    font-variant-numeric: tabular-nums;
  }

  /* Focused only when a step's control was hidden under focus by the compact attribute (focus rules). */
  [part='summary']:focus-visible {
    outline: var(--gs-steps-focus-ring-width, var(--gs-focus-ring-width)) solid
      var(--gs-steps-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-steps-focus-ring-offset, var(--gs-focus-ring-offset));
  }

  [hidden] {
    display: none;
  }

  /* Visually hidden, still read: the button-mode status (as Pagination's). The 1px is part of the
     technique, not a theme value. */
  .read {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  @media (forced-colors: active) {
    :host {
      --gs-steps-summary-color: CanvasText;
    }
  }
`,fh=m`
  :host {
    display: block;
    /* Private shorthands for the geometry below; each reads its public token. */
    --_gs-steps-marker: var(--gs-steps-marker-size, var(--gs-size-control-sm));
    --_gs-steps-padding: var(--gs-steps-control-padding, var(--gs-space-2));
    --_gs-steps-line: var(--gs-steps-connector-width, var(--gs-border-width-strong));
    --_gs-steps-line-gap: var(--gs-steps-connector-gap, var(--gs-space-2));
    --_gs-steps-gap: var(--gs-steps-gap, var(--gs-space-2));
    --_gs-steps-duration: var(--gs-steps-motion-duration, var(--gs-motion-duration-short));
  }

  :host([hidden]) {
    display: none;
  }

  [hidden] {
    display: none;
  }

  [part='base'] {
    position: relative;
    block-size: 100%;
    box-sizing: border-box;
  }

  [part='base'].horizontal {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  /* The control: a link, a button, or plain text, all drawn the same. */
  [part='control'] {
    /* The visually hidden status word sits inside its control. */
    position: relative;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    gap: var(--gs-space-2);
    max-inline-size: 100%;
    margin: var(--gs-space-0);
    padding: var(--_gs-steps-padding);
    border: var(--gs-space-0);
    border-radius: var(--gs-steps-control-radius, var(--gs-radius-control));
    background-color: transparent;
    color: var(--gs-steps-label-color, var(--gs-color-text));
    font-family: inherit;
    font-size: inherit;
    font-weight: var(--gs-steps-font-weight, var(--gs-type-label-md-font-weight));
    line-height: var(--gs-steps-line-height, var(--gs-type-label-md-line-height));
    text-align: inherit;
    text-decoration-line: none;
    cursor: default;
    transition-property: background-color, color;
    transition-duration: var(--_gs-steps-duration);
    transition-timing-function: var(--gs-motion-easing);
  }

  .horizontal [part='control'] {
    flex-direction: column;
  }

  /* Vertical: the marker stays at the top beside a label that wraps, where the connector starts;
     the label's first line is centered on it. */
  .vertical [part='control'] {
    align-items: flex-start;
  }

  .vertical [part='label'] {
    padding-block-start: max(var(--gs-space-0), (var(--_gs-steps-marker) - 1lh) / 2);
  }

  a[part='control'],
  button[part='control'] {
    cursor: pointer;
  }

  @media (hover: hover) {
    a[part='control']:hover,
    button[part='control']:hover {
      background-color: var(--gs-steps-control-bg-hover, var(--gs-color-surface-hover));
    }

    a[part='control']:hover [part='label'],
    button[part='control']:hover [part='label'] {
      text-decoration-line: underline;
    }
  }

  a[part='control']:active,
  button[part='control']:active {
    background-color: var(--gs-steps-control-bg-hover, var(--gs-color-surface-hover));
  }

  a[part='control']:active [part='label'],
  button[part='control']:active [part='label'] {
    text-decoration-line: underline;
  }

  [part='control']:focus {
    outline: none;
  }

  [part='control']:focus-visible {
    outline: var(--gs-steps-focus-ring-width, var(--gs-focus-ring-width)) solid
      var(--gs-steps-focus-ring-color, var(--gs-focus-ring-color));
    outline-offset: var(--gs-steps-focus-ring-offset, var(--gs-focus-ring-offset));
  }

  :host(:state(current)) [part='control'] {
    font-weight: var(--gs-steps-current-font-weight, var(--gs-font-weight-strong));
  }

  :host(:state(error)) [part='control'] {
    color: var(--gs-steps-error-color, var(--gs-color-danger-fg));
  }

  [part='label'] {
    min-inline-size: var(--gs-space-0);
    overflow-wrap: break-word;
  }

  /* Incomplete: an open circle with the number. */
  [part='marker'] {
    box-sizing: border-box;
    display: inline-grid;
    flex: none;
    place-items: center;
    inline-size: var(--_gs-steps-marker);
    block-size: var(--_gs-steps-marker);
    border: var(--gs-border-width) solid var(--gs-steps-marker-border-color, var(--gs-color-border));
    border-radius: var(--gs-radius-full);
    background-color: var(--gs-steps-marker-bg, var(--gs-color-surface));
    color: var(--gs-steps-marker-fg, var(--gs-color-text));
    font-size: var(--gs-steps-marker-font-size, var(--gs-type-label-sm-font-size));
    line-height: var(--gs-steps-marker-line-height, var(--gs-type-label-sm-line-height));
    font-weight: var(--gs-steps-marker-font-weight, var(--gs-font-weight-strong));
    font-variant-numeric: tabular-nums;
    transition-property: background-color, border-color, color;
    transition-duration: var(--_gs-steps-duration);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part='marker'] svg,
  [part='marker'] ::slotted(svg) {
    inline-size: var(--gs-size-icon);
    block-size: var(--gs-size-icon);
  }

  /* Current: a 2px ring and a colored number. */
  :host(:state(current)) [part='marker'] {
    border-width: var(--gs-border-width-strong);
    border-color: var(--gs-steps-current-marker-border-color, var(--gs-color-action-bg));
    background-color: var(--gs-steps-current-marker-bg, var(--gs-color-surface));
    color: var(--gs-steps-current-marker-fg, var(--gs-color-action-bg));
  }

  /* Complete: filled, with the check. */
  :host(:state(complete)) [part='marker'] {
    border-color: var(--gs-steps-complete-marker-bg, var(--gs-color-action-bg));
    background-color: var(--gs-steps-complete-marker-bg, var(--gs-color-action-bg));
    color: var(--gs-steps-complete-marker-fg, var(--gs-color-action-fg));
  }

  /* Error: filled in danger, with the cross. Current with an error keeps a ring, drawn outside
     the fill so it shows (visual spec, states). */
  :host(:state(error)) [part='marker'] {
    border-width: var(--gs-border-width);
    border-color: var(--gs-steps-error-marker-bg, var(--gs-color-danger-solid-bg));
    background-color: var(--gs-steps-error-marker-bg, var(--gs-color-danger-solid-bg));
    color: var(--gs-steps-error-marker-fg, var(--gs-color-danger-solid-fg));
  }

  :host(:state(error):state(current)) [part='marker'] {
    outline: var(--gs-border-width-strong) solid
      var(--gs-steps-error-marker-bg, var(--gs-color-danger-solid-bg));
    outline-offset: var(--gs-border-width-strong);
  }

  [part='hint'] {
    display: block;
    color: var(--gs-steps-hint-color, var(--gs-color-text-subtle));
    font-size: var(--gs-steps-hint-font-size, var(--gs-type-label-sm-font-size));
    line-height: var(--gs-steps-hint-line-height, var(--gs-type-label-sm-line-height));
    font-weight: var(--gs-steps-hint-font-weight, var(--gs-type-label-sm-font-weight));
    letter-spacing: var(--gs-steps-hint-letter-spacing, var(--gs-type-label-sm-letter-spacing));
    padding-inline: var(--_gs-steps-padding);
    overflow-wrap: break-word;
  }

  /* Vertical: the hint lines up with the label, past the marker. */
  .vertical [part='hint'] {
    padding-inline-start: calc(
      var(--_gs-steps-padding) + var(--_gs-steps-marker) + var(--gs-space-2)
    );
    padding-block-end: var(--_gs-steps-padding);
  }

  /* The line to the next marker, a connector-gap clear of each. Horizontal: steps have equal
     widths, so the next marker's center is one step and one gap further along. */
  [part='connector'] {
    position: absolute;
    background-color: var(--gs-steps-connector-color, var(--gs-color-border));
    transition-property: background-color;
    transition-duration: var(--_gs-steps-duration);
    transition-timing-function: var(--gs-motion-easing);
  }

  [part='connector'].done {
    background-color: var(--gs-steps-connector-complete-color, var(--gs-color-action-bg));
  }

  .horizontal [part='connector'] {
    inset-block-start: calc(
      var(--_gs-steps-padding) + (var(--_gs-steps-marker) - var(--_gs-steps-line)) / 2
    );
    inset-inline-start: calc(50% + var(--_gs-steps-marker) / 2 + var(--_gs-steps-line-gap));
    inset-inline-end: calc(
      -50% - var(--_gs-steps-gap) + var(--_gs-steps-marker) / 2 + var(--_gs-steps-line-gap)
    );
    block-size: var(--_gs-steps-line);
  }

  .vertical [part='connector'] {
    inset-inline-start: calc(
      var(--_gs-steps-padding) + (var(--_gs-steps-marker) - var(--_gs-steps-line)) / 2
    );
    inset-block-start: calc(
      var(--_gs-steps-padding) + var(--_gs-steps-marker) + var(--_gs-steps-line-gap)
    );
    inset-block-end: calc(
      var(--_gs-steps-line-gap) - var(--_gs-steps-gap) - var(--_gs-steps-padding)
    );
    inline-size: var(--_gs-steps-line);
  }

  /* Visually hidden, still read: the status word (as Pagination's). The 1px is part of the
     technique, not a theme value. */
  .read {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    margin: -1px;
    padding: 0;
    border: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /*
   * Forced colors (visual spec 6.4): complete and error markers filled in CanvasText with Canvas
   * shapes (told apart by check and cross), the current ring in Highlight, open rings and
   * connectors in CanvasText; labels LinkText, ButtonText, or CanvasText by kind. The markers draw
   * their own fills (forced-color-adjust: none), or the fill would be dropped. Nothing has a
   * shadow, so there is none to remove.
   */
  @media (forced-colors: active) {
    :host {
      --gs-steps-label-color: CanvasText;
      --gs-steps-error-color: CanvasText;
      --gs-steps-hint-color: CanvasText;
      --gs-steps-marker-bg: Canvas;
      --gs-steps-marker-fg: CanvasText;
      --gs-steps-marker-border-color: CanvasText;
      --gs-steps-current-marker-bg: Canvas;
      --gs-steps-current-marker-fg: CanvasText;
      --gs-steps-current-marker-border-color: Highlight;
      --gs-steps-complete-marker-bg: CanvasText;
      --gs-steps-complete-marker-fg: Canvas;
      --gs-steps-error-marker-bg: CanvasText;
      --gs-steps-error-marker-fg: Canvas;
      --gs-steps-connector-color: CanvasText;
      --gs-steps-connector-complete-color: CanvasText;
      --gs-steps-control-bg-hover: Canvas;
      --gs-steps-focus-ring-color: CanvasText;
    }

    :host(:state(link)) {
      --gs-steps-label-color: LinkText;
      --gs-steps-error-color: LinkText;
    }

    :host(:state(choosable):not(:state(link))) {
      --gs-steps-label-color: ButtonText;
      --gs-steps-error-color: ButtonText;
    }

    [part='marker'],
    [part='connector'] {
      forced-color-adjust: none;
    }
  }
`;var hs=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o},ds=["complete","incomplete","error"],ff={fromAttribute(s){if(s!==null){if(ds.includes(s))return s;re("gs-step",s,ds,"derived","status")}},toAttribute(s){return s??null}},So={index:-1,total:0,status:"incomplete",current:!1,kind:"text",statusText:"",number:"",before:!1,vertical:!1},bh=new Set;var Js={fromAttribute:s=>s??void 0},bf="read",ei=Symbol("gesso.stepState"),va=Symbol("gesso.stepsUpdate"),ya=Symbol("gesso.stepFlush"),me=class extends g{constructor(){super(...arguments),this.internals=this.attachInternals(),this.disabled=!1,this.state=So,this.hasHint=!1,this.handleSlotChange=()=>{this.requestUpdate()}}static{this.styles=fh}get index(){return this.state.index}[ei](e){let t=this.internals.states,r=(o,n)=>n?t.add(o):t.delete(o);r("first",e.index===0),r("last",e.index===e.total-1),r("current",e.current),r("choosable",e.kind!=="text"),r("link",e.kind==="link");for(let o of ds)r(o,e.status===o);let i=this.state;Object.keys(e).some(o=>i[o]!==e[o])&&(this.state=e,this.requestUpdate())}[ya](){this.isUpdatePending&&this.performUpdate()}get labelText(){return[...this.childNodes].filter(t=>!(t instanceof Element&&t.hasAttribute("slot"))).map(t=>t.textContent??"").join("").replace(/\s+/g," ").trim()||(this.label??"").trim()}get control(){return this.renderRoot.querySelector('a[part="control"], button[part="control"]')}willUpdate(e){if(e.has("href")||e.has("label")){let t=this.parentElement,r=t?Reflect.get(t,va):void 0;typeof r=="function"&&r.call(t)}this.hasHint=!!this.hint||this.querySelector(':scope > [slot="hint"]')!==null,this.state.index>=0&&!this.labelText&&!bh.has("name")&&(bh.add("name"),console.warn("gs-step: a step has no label, so its link or button has no name. Put its label inside <gs-step>, or set label."))}render(){let{kind:e,status:t,current:r,statusText:i,number:o}=this.state,n=t==="complete"?Ie("check"):t==="error"?Ie("close"):h`<slot name="marker">${o||u}</slot>`,a=h`<span part="marker" aria-hidden="true">${n}</span
      ><span part="label"
        ><slot @slotchange=${this.handleSlotChange}>${this.label??u}</slot></span
      >${i?h`<span class=${bf}>, ${i}</span>`:u}`,c=r?"step":u,d=this.hasHint?"hint":u,p=e==="link"?h`<a
            part="control"
            href=${this.href??""}
            aria-current=${c}
            aria-describedby=${d}
            >${a}</a
          >`:e==="button"?h`<button
              part="control"
              type="button"
              aria-current=${c}
              aria-describedby=${d}
            >
              ${a}
            </button>`:h`<span part="control" aria-current=${c} aria-describedby=${d}
              >${a}</span
            >`;return h`
      <div part="base" class=${this.state.vertical?"vertical":"horizontal"}>
        ${p}
        <span part="hint" id="hint" ?hidden=${!this.hasHint}
          ><slot name="hint" @slotchange=${this.handleSlotChange}
            >${this.hint??u}</slot
          ></span
        >
        ${this.state.index===this.state.total-1?u:h`<span
                part="connector"
                class=${t==="complete"||t==="error"&&this.state.before?"done":u}
                aria-hidden="true"
              ></span>`}
      </div>
    `}};hs([l({converter:Js})],me.prototype,"href",void 0);hs([l({reflect:!0,converter:ff})],me.prototype,"status",void 0);hs([l({type:Boolean,reflect:!0})],me.prototype,"disabled",void 0);hs([l({converter:Js})],me.prototype,"label",void 0);hs([l({converter:Js})],me.prototype,"hint",void 0);me=hs([f("gs-step")],me);var Ue=function(s,e,t,r){var i=arguments.length,o=i<3?e:r===null?r=Object.getOwnPropertyDescriptor(e,t):r,n;if(typeof Reflect=="object"&&typeof Reflect.decorate=="function")o=Reflect.decorate(s,e,t,r);else for(var a=s.length-1;a>=0;a--)(n=s[a])&&(o=(i<3?n(o):i>3?n(e,t,o):n(e,t))||o);return i>3&&o&&Object.defineProperty(e,t,o),o};var mh=new Set;function wa(s,e,t){return s.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:e==="gs-before-select"}))}function mf(s){return s.button!==0||s.ctrlKey||s.metaKey||s.shiftKey||s.altKey}var xa=["horizontal","vertical"],le=class extends g{static{this.styles=gh}static{this.shadowRootOptions={...g.shadowRootOptions,slotAssignment:"manual"}}get currentStep(){return this.steps[this.shownCurrent]??null}next(){let e=this.steps,t=this.shownCurrent+1;for(;t<e.length&&e[t].disabled;)t++;t=Math.min(t,e.length),t!==this.shownCurrent&&this.moveTo(t)}previous(){let e=this.steps,t=this.shownCurrent-1;for(;t>=0&&e[t].disabled;)t--;t>=0&&this.moveTo(t)}moveTo(e){this.announceTarget=e,this.current=e,this.announce()}announce(){cancelAnimationFrame(this.statusFrame),this.statusText="",this.statusFrame=requestAnimationFrame(()=>{this.statusFrame=0,!this.quiet&&this.selectable&&(this.statusText=this.summaryText())})}[va](){this.requestUpdate()}get shownCompact(){return this.compact||this.orientation!=="vertical"&&!this.fits}scheduleMeasure(){this.measureFrame||!this.isConnected||(this.measureFrame=requestAnimationFrame(()=>{this.measureFrame=0,this.measure()}))}measure(){let e=this.shadowRoot?.querySelector('[part="base"]'),t=e?.querySelector('[part="list"]'),r=t?.querySelector('[part="item"]');if(!e||!t||!r||e.getClientRects().length===0)return;let i=e.clientWidth,o=this.steps.length,n=getComputedStyle(r).minInlineSize,a=n.endsWith("%")?parseFloat(n)/100*i:parseFloat(n)||0,c=parseFloat(getComputedStyle(t).columnGap)||0,d=o*a+(o-1)*c,p=this.fits?i+.5>=d:i>=d+a/4;!p&&this.fits&&this.steps.some(b=>b.shadowRoot?.activeElement)&&(p=!0),p!==this.fits&&(this.fits=p)}constructor(){super(),this.internals=this.attachInternals(),this.current=0,this.orientation="horizontal",this.selectable=!1,this.nonlinear=!1,this.compact=!1,this.quiet=!1,this.localize=new C(this),this.statusText="",this.statusFrame=0,this.announceTarget=null,this.childObserver=new MutationObserver(e=>{for(let t of e)for(let r of t.removedNodes)r instanceof me&&r.parentElement!==this&&r[ei](So);this.requestUpdate()}),this.fits=!0,this.measureFrame=0,this.resizeObserver=new ResizeObserver(()=>this.scheduleMeasure()),this.focusedStep=null,this.addEventListener("click",e=>this.onClick(e),{capture:!0}),this.addEventListener("focusout",()=>this.scheduleMeasure())}onClick(e){if(mf(e))return;let t=e.composedPath(),r=this.steps,i=r.findIndex(d=>{let p=d.control;return p!==null&&t.includes(p)});if(i<0)return;let o=this.shownCurrent;if(i===o)return;let n=r[i],a=n.control instanceof HTMLAnchorElement,c=a?n.href:void 0;A(e,()=>{if(a&&e.eventPhase===Event.NONE)return;let d={index:i,previousIndex:o,step:n,href:c};if(!wa(this,"gs-before-select",d)){a&&e.preventDefault();return}if(a){wa(this,"gs-select",d);return}this.moveTo(i),this.performUpdate();for(let p of this.steps)p[ya]();wa(this,"gs-select",d)})}get steps(){return[...this.children].filter(e=>e instanceof me&&!e.hidden)}get shownCurrent(){let e=this.steps.length,t=Number.isFinite(this.current)?Math.trunc(this.current):0;return Math.min(Math.max(t,0),e)}connectedCallback(){customElements.upgrade(this),super.connectedCallback(),this.childObserver.observe(this,{childList:!0,subtree:!0,characterData:!0,attributeFilter:["status","disabled","href","label","hidden"]}),this.resizeObserver.observe(this)}disconnectedCallback(){super.disconnectedCallback(),this.childObserver.disconnect(),this.resizeObserver.disconnect(),cancelAnimationFrame(this.measureFrame),this.measureFrame=0,cancelAnimationFrame(this.statusFrame),this.statusFrame=0}get navigable(){return this.selectable||this.steps.some(e=>e.href!==void 0)}willUpdate(e){e.has("current")&&this.announceTarget!==this.shownCurrent&&(cancelAnimationFrame(this.statusFrame),this.statusFrame=0,this.statusText=""),this.announceTarget=null;for(let n of this.children)n instanceof me&&n.hidden&&n[ei](So);let t=this.steps;this.focusedStep=t.find(n=>n.shadowRoot?.activeElement)??null;let r=this.shownCurrent,i=(n,a)=>a?this.internals.states.add(n):this.internals.states.delete(n);i("complete",t.length>0&&r===t.length),i("compact",this.shownCompact&&t.length>0),[...this.children].some(n=>!(n instanceof me))&&!mh.has("children")&&(mh.add("children"),console.warn("gs-steps: only gs-step children are shown. Put other content outside it."));let o={complete:this.statusWord("complete"),incomplete:this.statusWord("incomplete"),error:this.statusWord("error")};t.forEach((n,a)=>{let c=a<r?"complete":"incomplete",d=n.status??c,p=a===r,v=!n.disabled&&(this.nonlinear||d==="complete"||d==="error"||p)?n.href!==void 0?"link":this.selectable?"button":"text":"text";n[ei]({index:a,total:t.length,status:d,current:p,kind:v,statusText:o[d],number:this.format(a+1),before:a<r,vertical:this.orientation==="vertical"})})}statusWord(e){return this.statusFormatter?this.statusFormatter(e):this.localize.term(e==="complete"?"stepComplete":e==="error"?"stepError":"stepIncomplete")}format(e){try{return new Intl.NumberFormat(this.localize.lang).format(e)}catch{return new Intl.NumberFormat().format(e)}}summaryText(){let e=this.steps;if(e.length===0)return"";let t=Math.min(this.shownCurrent,e.length-1),r=this.format(t+1),i=this.format(e.length),o=e[t].labelText;return this.summaryFormatter?this.summaryFormatter(r,i,o):this.localize.term("stepOf",r,i,o)}render(){let e=this.steps;if(e.length===0)return u;let t=(this.label??this.localize.term("steps"))||u,r=this.shownCompact,i=h`<ol
      part="list"
      role="list"
      aria-label=${this.navigable?u:t}
      ?hidden=${r}
    >
      ${e.map(()=>h`<li part="item"><slot></slot></li>`)}
    </ol>`,o=this.summaryFormatter?void 0:this.localize.termDirection("stepOf"),n=r?h`<p part="summary" dir=${o??u}>${this.summaryText()}</p>`:u,a=this.selectable?h`<div part="status" class="read" role="status">${this.statusText}</div>`:u;return this.navigable?h`<nav part="base" aria-label=${t}>${i}${n}${a}</nav>`:h`<div part="base">${i}${n}${a}</div>`}updated(){let e=this.renderRoot.querySelectorAll('li[part="item"] > slot'),t=this.steps;e.forEach((i,o)=>{let n=t[o];n&&i.assignedNodes()[0]!==n&&i.assign(n)}),this.scheduleMeasure();let r=this.focusedStep;this.focusedStep=null,r&&this.restoreFocus(r)}async restoreFocus(e){await Promise.all(this.steps.map(i=>i.updateComplete));let t=document.activeElement;if(this.shownCompact){if(t&&t!==document.body&&!this.contains(t))return;let i=this.renderRoot.querySelector('[part="summary"]');i&&(i.tabIndex=-1,i.addEventListener("blur",()=>i.removeAttribute("tabindex"),{once:!0}),i.focus());return}if(t&&t!==document.body)return;if(e.isConnected&&e.control){e.control.focus();return}let r=this.steps;for(let i=Math.min(this.shownCurrent,r.length-1);i>=0;i--){let o=r[i].control;if(o){o.focus();return}}}};Ue([l({type:Number,useDefault:!0})],le.prototype,"current",void 0);Ue([l({converter:Js})],le.prototype,"label",void 0);Ue([l({reflect:!0,useDefault:!0,converter:S("gs-steps",xa,"horizontal","orientation")})],le.prototype,"orientation",void 0);Ue([l({type:Boolean,reflect:!0})],le.prototype,"selectable",void 0);Ue([l({type:Boolean,reflect:!0})],le.prototype,"nonlinear",void 0);Ue([l({type:Boolean,reflect:!0})],le.prototype,"compact",void 0);Ue([l({type:Boolean})],le.prototype,"quiet",void 0);Ue([l({attribute:!1})],le.prototype,"statusFormatter",void 0);Ue([l({attribute:!1})],le.prototype,"summaryFormatter",void 0);Ue([k()],le.prototype,"statusText",void 0);Ue([k()],le.prototype,"fits",void 0);le=Ue([f("gs-steps")],le);var vf=7e3,ka=new WeakMap,To=new Set,ti=null,yf=0,us=new WeakMap,wf=null;function _a(s){Object.assign(s.style,{display:"block",visibility:"visible"})}function xf(s){_a(s),Object.assign(s.style,{position:"absolute",inlineSize:"1px",blockSize:"1px",margin:"-1px",padding:"0",border:"0",overflow:"hidden",clipPath:"inset(50%)",whiteSpace:"nowrap"})}function kf(s){let e=s.createElement("div");e.dataset.gsAnnouncer="",xf(e);let t=s.createElement("div");t.setAttribute("role","status");let r=s.createElement("div");return r.setAttribute("role","alert"),_a(t),_a(r),e.append(t,r),s.body.append(e),{container:e,polite:t,assertive:r,layer:null}}function vh(s){let e=ka.get(s);return(!e||!e.container.isConnected)&&(e&&Ca(e),e&&To.delete(e),e=kf(s),ka.set(s,e),To.add(e)),s===document&&(wf??=Ei(Eo),Eo()),e}function Ca(s){for(let e of[s.polite,s.assertive])clearTimeout(us.get(e)),us.delete(e),e.textContent=""}function yh(s,e,t){let r=s;if(typeof r.moveBefore=="function")try{r.moveBefore(e,t);return}catch{}s.insertBefore(e,t)}function Eo(){let s=ka.get(document);if(!s?.container.isConnected)return;let e=$i(),t=e?.container??null;if(t===s.layer&&(t||s.container.parentNode===document.body))return;let{container:r}=s;Ca(s),s.layer?.localName==="dialog"&&s.layer.removeEventListener("close",Eo),e?(e.slot?r.setAttribute("slot",e.slot):r.removeAttribute("slot"),yh(e.container,r,null),e.container.localName==="dialog"&&e.container.addEventListener("close",Eo)):(r.removeAttribute("slot"),yh(document.body,r,null)),s.layer=t}function wh(){ti?.resolve(),ti=null}function za(s,e={}){let t=e.lang,r=typeof t=="object"&&t.nodeType===Node.ELEMENT_NODE?t.ownerDocument:null,i=r?.body?r:document,o=vh(i),n=e.politeness==="assertive"?o.assertive:o.polite;wh(),clearTimeout(us.get(n)),us.delete(n),n.textContent="";let a=String(s??"").trim();if(!a)return Promise.resolve();let c=Sr(t),d=e.clearAfter??vf,p=++yf;return new Promise(b=>{ti={id:p,resolve:b};let v=i.defaultView??window;v.requestAnimationFrame(()=>{v.requestAnimationFrame(()=>{if(ti?.id!==p)return;ti=null;let y=vh(i),x=n===o.assertive?y.assertive:y.polite;c?x.setAttribute("lang",c):x.removeAttribute("lang"),x.textContent=a,d>0&&us.set(x,setTimeout(()=>{us.delete(x),x.textContent===a&&(x.textContent="")},d)),b()})})})}function Sa(){wh();for(let s of To)s.container.isConnected?Ca(s):To.delete(s)}globalThis.__dsnativeLibrary=Ta;})();
/*! Bundled license information:

@lit/reactive-element/css-tag.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/reactive-element.js:
lit-html/lit-html.js:
lit-element/lit-element.js:
@lit/reactive-element/decorators/custom-element.js:
@lit/reactive-element/decorators/property.js:
@lit/reactive-element/decorators/state.js:
@lit/reactive-element/decorators/event-options.js:
@lit/reactive-element/decorators/base.js:
@lit/reactive-element/decorators/query.js:
@lit/reactive-element/decorators/query-all.js:
@lit/reactive-element/decorators/query-async.js:
@lit/reactive-element/decorators/query-assigned-nodes.js:
lit-html/directive.js:
lit-html/directives/repeat.js:
  (**
   * @license
   * Copyright 2017 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/is-server.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

@lit/reactive-element/decorators/query-assigned-elements.js:
lit-html/directives/keyed.js:
  (**
   * @license
   * Copyright 2021 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directive-helpers.js:
lit-html/directives/live.js:
lit-html/static.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)

lit-html/directives/style-map.js:
lit-html/directives/if-defined.js:
lit-html/directives/class-map.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   * SPDX-License-Identifier: BSD-3-Clause
   *)
*/
