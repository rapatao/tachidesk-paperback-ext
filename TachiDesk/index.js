var source=(function(e){Object.defineProperty(e,Symbol.toStringTag,{value:`Module`});function _(e){"@babel/helpers - typeof";return _=typeof Symbol==`function`&&typeof Symbol.iterator==`symbol`?function(e){return typeof e}:function(e){return e&&typeof Symbol==`function`&&e.constructor===Symbol&&e!==Symbol.prototype?`symbol`:typeof e},_(e)}function n(e,t){if(_(e)!=`object`||!e)return e;var n;if(typeof Symbol<`u`&&(n=e[Symbol.toPrimitive])!==void 0){var r=n.call(e,t||`default`);if(_(r)!=`object`)return r;throw TypeError(`@@toPrimitive must return a primitive value.`)}return(t===`string`?String:Number)(e)}function r(e){var t=n(e,`string`);return _(t)==`symbol`?t:t+``}function i(e,t,n){return(t=r(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}var a=class{constructor(){i(this,`requiresExplicitSubmission`,!1)}reloadForm(){let e=this.__underlying_formId;e&&Application.formDidChange(e)}};function o(e,t,n){return e[`__closure_selector-`+t]=n,Application.Selector(e,`__closure_selector-`+t)}function s(e,t){let n;return n=typeof e==`string`?{id:e}:e,{type:`listSection`,...n,items:t.filter(e=>e),allowAddition:!1,allowDeletion:!1,allowReorder:!1}}function c(e,t){let n;return n=typeof e==`string`?{id:e}:e,{type:`flowSection`,...n,items:t.filter(e=>e)}}function l(e,t){if(t.maxItemCount<1)throw Error(`[${t.id}] maxItemCount must not be less than one`);if(t.minItemCount<0)throw Error(`[${t.id}] minItemCount must not be less than zero`);if(t.minItemCount>=t.maxItemCount&&t.maxItemCount>1)throw Error(`[${t.id}] minItemCount must be less than maxItemCount, or both must be one`);if(t.value.length<t.minItemCount)throw Error(`[${t.id}] value count must not be less than minItemCount`);if(!t.value.every(e=>t.items.some(t=>t.id===e)))throw Error(`[${t.id}] All provided values must be inside items`);let n=Object.keys(t.value).length;return(t.layout==`flow`?c:s)({id:t.id,header:t.header,footer:t.footer},t.items.map(r=>{let i=t.value.indexOf(r.id),a=i!==-1;return u(r.id,{title:r.title,value:a?{symbol:`checkmark`,style:`success`}:void 0,onSelect:o(e,`__select_${t.id}#${r.id}`,async()=>{if(a)n>t.minItemCount&&t.value.splice(i,1);else if(t.maxItemCount==1)t.value.splice(0,t.value.length,r.id);else if(n<t.maxItemCount)t.value.push(r.id);else return;t.onValueChange&&await Application.SelectorRegistry.selector(t.onValueChange)(),e.reloadForm()})})}))}function u(e,t){return{...t,id:e,type:`labelRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1,isSelectable:t.onSelect!=null}}function d(e,t){return{...t,id:e,type:`inputRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1}}function ee(e,t){return{...t,id:e,type:`stepperRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1}}function f(e,t){return{...t,id:e,type:`toggleRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1}}function p(e,t){let n=Object.keys(t.value).length;return m(e,{form:new ne(t.title,t),title:t.title,subtitle:t.subtitle,value:n==1?`${(`items`in t?t.items.find(e=>e.id==t.value[0])?.title:t.options.find(e=>e.id==t.value[0])?.title)??`1 item`}`:`${Object.keys(t.value).length} items`,isHidden:t.isHidden,isDisabled:t.isDisabled})}function te(e,t){return{...t,id:e,type:`buttonRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1}}function m(e,t){return{...t,id:e,type:`navigationRow`,isHidden:t.isHidden??!1,isDisabled:t.isDisabled??!1}}var ne=class extends a{constructor(e,t){super(),i(this,`title`,void 0),i(this,`params`,void 0),i(this,`states`,[]),i(this,`requiresExplicitSubmission`,!0),this.title=e,this.params=t,this.states=[...t.value]}getSections(){return[l(this,{id:`select`,value:this.states,layout:`layout`in this.params?this.params.layout:`list`,items:`items`in this.params?this.params.items:this.params.options,minItemCount:this.params.minItemCount,maxItemCount:this.params.maxItemCount,isHidden:this.params.isHidden})]}async formDidSubmit(){await Application.SelectorRegistry.selector(this.params.onValueChange)(this.states)}},re=class{constructor(e){i(this,`id`,void 0),this.id=e}registerInterceptor(){Application.registerInterceptor(this.id,Application.Selector(this,`interceptRequest`),Application.Selector(this,`interceptResponse`))}unregisterInterceptor(){Application.unregisterInterceptor(this.id)}};let h={},g={},ie=async e=>{h[e]?(await h[e],await ie(e)):h[e]=new Promise(t=>g[e]=()=>{delete h[e],t()})},ae=e=>{g[e]&&g[e]()};var oe=class extends re{constructor(e,t){super(e),i(this,`options`,void 0),i(this,`promise`,void 0),i(this,`currentRequestsMade`,0),i(this,`lastReset`,Date.now()),i(this,`imageRegex`,/* @__PURE__ */ new RegExp(/\.(avif|gif|jpeg|jpg|jxl|png|webp)(\?|$)/i)),this.options=t}async interceptRequest(e){return this.options.ignoreImages&&this.imageRegex.test(e.url)||(await ie(this.id),await this.incrementRequestCount(),ae(this.id)),e}async interceptResponse(e,t,n){return n}async incrementRequestCount(){if(await this.promise,(Date.now()-this.lastReset)/1e3>this.options.bufferInterval&&(this.currentRequestsMade=0,this.lastReset=Date.now()),this.currentRequestsMade+=1,this.currentRequestsMade>=this.options.numberOfRequests){let e=(Date.now()-this.lastReset)/1e3;if(e<=this.options.bufferInterval){let t=this.options.bufferInterval-e;console.log(`[BasicRateLimiter] rate limit hit, sleeping for ${t}`),this.promise=Application.sleep(t)}}}},t;(function(e){e[e.NONE=0]=`NONE`,e[e.MANGA_CHAPTERS=1]=`MANGA_CHAPTERS`,e[e.CHAPTER_PROVIDING=1]=`CHAPTER_PROVIDING`,e[e.MANGA_PROGRESS=2]=`MANGA_PROGRESS`,e[e.MANGA_PROGRESS_PROVIDING=2]=`MANGA_PROGRESS_PROVIDING`,e[e.PROGRESS_PROVIDING=2]=`PROGRESS_PROVIDING`,e[e.DISCOVER_SECIONS=4]=`DISCOVER_SECIONS`,e[e.DISCOVER_SECIONS_PROVIDING=4]=`DISCOVER_SECIONS_PROVIDING`,e[e.DISCOVER_SECTION_PROVIDING=4]=`DISCOVER_SECTION_PROVIDING`,e[e.COLLECTION_MANAGEMENT=8]=`COLLECTION_MANAGEMENT`,e[e.MANAGED_COLLECTION_PROVIDING=8]=`MANAGED_COLLECTION_PROVIDING`,e[e.CLOUDFLARE_BYPASS_REQUIRED=16]=`CLOUDFLARE_BYPASS_REQUIRED`,e[e.CLOUDFLARE_BYPASS_PROVIDING=16]=`CLOUDFLARE_BYPASS_PROVIDING`,e[e.SETTINGS_UI=32]=`SETTINGS_UI`,e[e.SETTINGS_FORM_PROVIDING=32]=`SETTINGS_FORM_PROVIDING`,e[e.MANGA_SEARCH=64]=`MANGA_SEARCH`,e[e.SEARCH_RESULTS_PROVIDING=64]=`SEARCH_RESULTS_PROVIDING`,e[e.SEARCH_RESULT_PROVIDING=64]=`SEARCH_RESULT_PROVIDING`})(t||(t={}));var v;(function(e){e.EVERYONE=`SAFE`,e.MATURE=`MATURE`,e.ADULT=`ADULT`})(v||(v={}));var y;(function(e){e[e.featured=0]=`featured`,e[e.simpleCarousel=1]=`simpleCarousel`,e[e.prominentCarousel=2]=`prominentCarousel`,e[e.chapterUpdates=3]=`chapterUpdates`,e[e.genres=4]=`genres`})(y||(y={}));let se=Object.freeze({items:[],metadata:void 0}),b=`serverURL`,x=`serverAPI`,S=`serverGraphQL`,ce=`AuthState`,le=`AuthString`,ue=`serverUsername`,de=`serverPassword`,et=`serverCategories`,tt=`selectedCategories`,C=`serverSources`,w=`selectedSources`,T=`selectedLanguages`,E=`mangaPerRow`,D=`updatedRowState`,O=`categoryRowState`,k=`sourceRowState`,A=`updatedRowStyle`,j=`categoryRowStyle`,M=`sourceRowStyle`,N=`http://127.0.0.1:4567/`,P=`api/v1/`,F=`api/graphql`,I={0:{id:0,order:0,name:`Default`,default:!0,size:0,includeInUpdate:`EXCLUDE`,meta:{additionalProp1:`string`,additionalProp2:`string`,additionalProp3:`string`}}},L=[`0`],R={id:`0`,name:`Local source`,lang:`localsourcelang`,iconUrl:`/api/v1/extension/icon/localSource`,supportsLatest:!0,isConfigurable:!1,isNsfw:!1,displayName:`Local source`},z={0:R},B=[`0`],V=[`localsourcelang`,`en`],H=[`singleRowNormal`],nt=[`singleRowNormal`],rt=[`singleRowNormal`],it=[`singleRowNormal`,`singleRowLarge`,`featured`,`doubleRow`],at={ar:`اَلْعَرَبِيَّةُ`,bg:`български`,bn:`বাংলা`,ca:`Català`,cs:`Čeština`,da:`Dansk`,de:`Deutsch`,en:`English`,es:`Español`,"es-419":`Español (Latinoamérica)`,fa:`فارسی`,fi:`Suomi`,fr:`Français`,he:`עִבְרִית`,hi:`हिन्दी`,hu:`Magyar`,id:`Indonesia`,it:`Italiano`,ja:`日本語`,ko:`한국어`,lt:`Lietuvių`,mn:`монгол`,ms:`Melayu`,my:`မြန်မာဘာသာ`,nl:`Nederlands`,no:`Norsk`,pl:`Polski`,pt:`Português`,"pt-BR":`Português (Brasil)`,ro:`Română`,ru:`Pусский`,sr:`Cрпски`,sv:`Svenska`,th:`ไทย`,tl:`Filipino`,tr:`Türkçe`,uk:`Yкраї́нська`,vi:`Tiếng Việt`,"zh-Hans":`中文 (简化字)`,"zh-Hant":`中文 (繁體字)`};function ot(){Application.setState(N,b),Application.setState(`http://127.0.0.1:4567/api/v1/`,x),Application.setState(`http://127.0.0.1:4567/api/graphql`,S),Application.setState(!1,ce),Application.setSecureState(``,le),Application.setState(``,ue),Application.setSecureState(``,de),Application.setState(I,et),Application.setState(L,tt),Application.setState(z,C),Application.setState(B,w),Application.setState(10,E),Application.setState(!0,D),Application.setState(!0,O),Application.setState(!0,k),Application.setState(H,A),Application.setState(nt,j),Application.setState(rt,M),Application.setState(V,T)}function U(e,t=!1){if(!t)e=e==``?N:e,e=e.slice(-1)===`/`?e:e+`/`;else{let t=e.slice(-1)===`/`?e:e+`/`;Application.setState(t+P,x),Application.setState(t+F,S),Application.setState(e,b);return}Application.setState(e,b),Application.setState(e+P,x),Application.setState(e+F,S)}function W(){let e=Application.getState(`serverURL`)??`http://127.0.0.1:4567/`;return e===``?N:e.slice(-1)===`/`?e:e+`/`}function st(){return Application.getState(`serverGraphQL`)??W()+`api/graphql`}function ct(e){Application.setState(e,ce)}function lt(){return Application.getState(`AuthState`)??!1}function ut(){let e=tn(),t=G(),n=`Basic `+Application.base64Encode(e+`:`+t);Application.setSecureState(n,le)}function dt(){return Application.getSecureState(`AuthString`)??``}function en(e){Application.setState(e,ue),ut()}function tn(){return Application.getState(`serverUsername`)??``}function nn(e){Application.setSecureState(e,de),ut()}function G(){return Application.getSecureState(`serverPassword`)??``}var rn=class extends re{constructor(){super(`tachidesk-auth`)}async interceptRequest(e){let t=W(),n=t.slice(0,-1);return e.url.startsWith(n+`api/`)&&(e.url=t+e.url.slice(n.length)),lt()&&(e.headers={...e.headers,authorization:dt()}),e}async interceptResponse(e,t,n){return n}},an=class extends oe{async interceptRequest(e){return e.url.includes(`api/graphql`)?super.interceptRequest(e):e}};async function K(e,t={}){let n=st(),r={url:n,method:`POST`,headers:{"Content-Type":`application/json`,Accept:`application/json`},body:JSON.stringify({query:e,variables:t})},i,a;try{[i,a]=await Application.scheduleRequest(r)}catch{throw Error(`Failed to reach GraphQL endpoint: ${n}`)}if(i.status===401)throw Error(`Unauthorized: check username/password.`);let o=Application.arrayBufferToUTF8String(a),s;if(i.status<200||i.status>=300)throw Error(`GraphQL HTTP error ${i.status}: ${o}`);try{s=JSON.parse(o)}catch{throw Error(`GraphQL response was not valid JSON: ${o}`)}if(s.errors)throw Error(`GraphQL error: ${JSON.stringify(s.errors)}`);return s}async function on(){try{return(await K(`
            query TestConnection {
                aboutServer {
                    name
                    version
                }
            }
        `)).data}catch(e){return e instanceof Error?e:Error(String(e))}}async function sn(){let e={};try{((await K(`
    query ListCategories {
        categories(orderBy: ORDER) {
            nodes {
                id
                order
                name
                default
                meta {
                    key
                    value
                }
            }
        }
    }
`))?.data?.categories?.nodes??[]).forEach(t=>{let n={};if(Array.isArray(t.meta))for(let e of t.meta)n[e.key]=e.value;let r={id:t.id,order:t.order??0,name:t.name,default:!!t.default,size:0,includeInUpdate:`EXCLUDE`,meta:n};e[String(r.id)]=r})}catch(e){throw Error(`Failed to fetch categories: ${e}`)}return e}function cn(e){Application.setState(e,et)}function ln(){return Application.getState(`serverCategories`)??I}function q(e){Application.setState(e,tt)}function J(){return Application.getState(`selectedCategories`)??L}function un(e){let t=[];return Object.values(e).forEach(e=>{t.push(String(e.id))}),t}function dn(e,t){return e[String(t)]||Object.values(e).find(e=>String(e.id)===String(t))}function er(e,t){return dn(e,t)?.name??`OLD ENTRY OR ERROR`}async function tr(){let e={};try{((await K(`
    query ListSources {
        sources {
            nodes {
                id
                name
                lang
                iconUrl
                supportsLatest
                isConfigurable
                isNsfw
                displayName
            }
        }
    }
`))?.data?.sources?.nodes??[]).forEach(t=>{let n={id:String(t.id),name:t.name??``,lang:t.lang??``,iconUrl:t.iconUrl??``,supportsLatest:!!t.supportsLatest,isConfigurable:!!t.isConfigurable,isNsfw:!!t.isNsfw,displayName:t.displayName??t.name??``};e[n.id]=n})}catch(e){throw Error(`Failed to fetch sources: ${e}`)}return e}function nr(e){Application.setState(e,C)}function Y(){return Application.getState(`serverSources`)??z}function X(e){Application.setState(e,w)}function Z(){return Application.getState(`selectedSources`)??B}function rr(e){let t=[];return Object.values(e).forEach(e=>{t.push(e.id)}),t}function ir(e,t){let n=e[String(t)]??Object.values(e).find(e=>String(e.id)===String(t));return n&&(n.displayName||n.name)||`OLD ENTRY OR ERROR`}function ar(e){switch(e){case`singleRowNormal`:return`Normal Single Row`;case`singleRowLarge`:return`Large Single Row`;case`featured`:return`Featured`;case`doubleRow`:return`Double Row`;default:return``}}function or(e){Application.setState(e,E)}function sr(){return Application.getState(`mangaPerRow`)??10}function cr(e){Application.setState(e,D)}function lr(){return Application.getState(`updatedRowState`)??!0}function ur(e){Application.setState(e,O)}function dr(){return Application.getState(`categoryRowState`)??!0}function ei(e){Application.setState(e,k)}function ti(){return Application.getState(`sourceRowState`)??!0}function ni(e){Application.setState(e,A)}function ri(){return Application.getState(`updatedRowStyle`)??H}function ii(e){Application.setState(e,j)}function ai(){return Application.getState(`categoryRowStyle`)??nt}function oi(e){Application.setState(e,M)}function si(){return Application.getState(`sourceRowStyle`)??rt}function ci(){let e=Y(),t=Object.values(e).map(e=>e.lang),n=li(),r=[];for(let e of t)n.includes(e)||r.push(e);return r}function li(){return Object.keys(at)}function ui(e){return at[e]??e}function di(e){Application.setState(e,T)}function ea(){return Application.getState(`selectedLanguages`)??V}function ta(){let e=Application.getState(`server_address`),t=Application.getState(`selected_category`),n=Application.getState(`selected_sources`);e&&(U(e),Application.setState(void 0,`server_address`)),t&&(Application.setState(void 0,`selected_category`),q(t)),n&&(Application.setState(void 0,`selected_sources`),X(n))}var na=class extends a{constructor(...e){super(...e),i(this,`serverURL`,W()),i(this,`authEnabled`,lt()),i(this,`username`,tn()),i(this,`password`,G()),i(this,`testResult`,`Click on the button!`),i(this,`requiresExplicitSubmission`,!0)}async serverURLDidChange(e){this.serverURL=e,U(e,!0)}async authEnabledDidChange(e){this.authEnabled=e,ct(e)}async usernameDidChange(e){this.username=e,en(e)}async passwordDidChange(e){this.password=e,nn(e)}async testServer(){console.log(`Testing server`);try{let e=await on();this.testResult=e instanceof Error?`Error: ${e.message}`:`Response: ${JSON.stringify(e)}`}catch(e){this.testResult=`Error: ${e instanceof Error?e.message:String(e)}`}console.log(`Test results: ${this.testResult}`),this.reloadForm()}async formDidSubmit(){U(this.serverURL,!1),this.serverURL=W();try{let e=await tr(),t=await sn();nr(e),cn(t)}catch(e){throw console.log(`Server settings submit failed: ${e}`),Error(`Failed to fetch server. ${e instanceof Error?e.message:``}`)}}getSections(){return[s({id:`urlSection`,header:`Server Address`},[d(`urlInputField`,{title:`Server URL`,value:this.serverURL,onValueChange:Application.Selector(this,`serverURLDidChange`)}),te(`testServerButton`,{title:`Test Server`,onSelect:Application.Selector(this,`testServer`)}),u(`testLabel`,{title:this.testResult})]),s({id:`authSettings`,header:`Authorization`},[f(`authStateSwitch`,{title:`Enabled`,value:this.authEnabled,onValueChange:Application.Selector(this,`authEnabledDidChange`)}),d(`usernameInputField`,{title:`Username`,value:this.username,onValueChange:Application.Selector(this,`usernameDidChange`)}),d(`passwordInputField`,{title:`Password`,value:this.password,isSecureEntry:!0,onValueChange:Application.Selector(this,`passwordDidChange`)})])]}},ra=class extends a{constructor(...e){super(...e),i(this,`mangaPerRow`,sr()),i(this,`updatedRowState`,lr()),i(this,`categoryRowState`,dr()),i(this,`sourceRowState`,ti()),i(this,`updatedRowStyle`,ri()[0]??`singleRowNormal`),i(this,`categoryRowStyle`,ai()[0]??`singleRowNormal`),i(this,`sourceRowStyle`,si()[0]??`singleRowNormal`)}async mangaPerRowDidChange(e){this.mangaPerRow=e,or(e)}async updatedRowStateDidChange(e){this.updatedRowState=e,cr(e)}async categoryRowStateDidChange(e){this.categoryRowState=e,ur(e)}async sourceRowStateDidChange(e){this.sourceRowState=e,ei(e)}async updatedRowStyleDidChange(e){let t=e[0]??this.updatedRowStyle;this.updatedRowStyle=t,ni([t])}async categoryRowStyleDidChange(e){let t=e[0]??this.categoryRowStyle;this.categoryRowStyle=t,ii([t])}async sourceRowStyleDidChange(e){let t=e[0]??this.sourceRowStyle;this.sourceRowStyle=t,oi([t])}styleItems(){return it.map(e=>({id:e,title:ar(e)}))}getSections(){let e=this.styleItems();return[s({id:`mangaPerRowSection`,header:`Manga Per Row`},[ee(`mangaPerRowStepper`,{title:`Manga Per Row`,value:Math.max(this.mangaPerRow,1),minValue:1,maxValue:100,stepValue:1,loopOver:!1,onValueChange:Application.Selector(this,`mangaPerRowDidChange`)})]),s({id:`updatedRowSection`,header:`Updated Feed`},[f(`updatedRowStateSwitch`,{title:`Show`,value:this.updatedRowState,onValueChange:Application.Selector(this,`updatedRowStateDidChange`)}),p(`updatedRowStyleSelect`,{title:`Style`,items:e,value:[this.updatedRowStyle],layout:`list`,minItemCount:1,maxItemCount:1,onValueChange:Application.Selector(this,`updatedRowStyleDidChange`)})]),s({id:`categoryRowSection`,header:`Library Categories`},[f(`categoryRowStateSwitch`,{title:`Show`,value:this.categoryRowState,onValueChange:Application.Selector(this,`categoryRowStateDidChange`)}),p(`categoryRowStyleSelect`,{title:`Style`,items:e,value:[this.categoryRowStyle],layout:`list`,minItemCount:1,maxItemCount:1,onValueChange:Application.Selector(this,`categoryRowStyleDidChange`)})]),s({id:`sourceRowSection`,header:`Sources`},[f(`sourceRowStateSwitch`,{title:`Show`,value:this.sourceRowState,onValueChange:Application.Selector(this,`sourceRowStateDidChange`)}),p(`sourceRowStyleSelect`,{title:`Style`,items:e,value:[this.sourceRowStyle],layout:`list`,minItemCount:1,maxItemCount:1,onValueChange:Application.Selector(this,`sourceRowStyleDidChange`)})])]}},ia=class extends a{constructor(...e){super(...e),i(this,`serverSettingsForm`,new na),i(this,`homepageSettingsForm`,new ra)}categoryItems(){let e=ln(),t=J(),n=un(e),r=t.filter(e=>!n.includes(e));return[...n,...r].map(t=>({id:t,title:er(e,t)}))}languageItems(){let e=li().concat(ci()),t=/* @__PURE__ */ new Set,n=[];for(let r of e)t.has(r)||(t.add(r),n.push({id:r,title:ui(r)}));return n}sourceItems(){let e=Y(),t=ea(),n=Z(),r=Object.keys(e).filter(n=>{let r=e[n]??R;return t.includes(r.lang)}),i=rr(e),a=n.filter(e=>!i.includes(e)||!r.includes(e)),o=/* @__PURE__ */ new Set,s=[];for(let e of[...r,...a])o.has(e)||(o.add(e),s.push(e));return s.map(t=>({id:t,title:ir(e,t)}))}async categoriesDidChange(e){q(e)}async languagesDidChange(e){di(e),this.reloadForm()}async sourcesDidChange(e){X(e)}async resetSettings(){ot(),this.serverSettingsForm=new na,this.homepageSettingsForm=new ra,this.reloadForm()}getSections(){let e=this.categoryItems(),t=this.languageItems(),n=this.sourceItems();return[s({id:`server`,footer:`IMPORTANT NOTE: settings are more stable if you wait for your homepage section to load.`},[m(`serverSettings`,{title:`Server Settings`,form:this.serverSettingsForm})]),s(`homepage`,[m(`homepageSettings`,{title:`Homepage Settings`,form:this.homepageSettingsForm})]),s(`selection`,[p(`CategoriesSelection`,{title:`Categories`,items:e,value:J(),layout:`list`,minItemCount:0,maxItemCount:Math.max(e.length,1),onValueChange:Application.Selector(this,`categoriesDidChange`)}),p(`languageSelection`,{title:`Languages`,items:t,value:ea(),layout:`list`,minItemCount:0,maxItemCount:Math.max(t.length,1),onValueChange:Application.Selector(this,`languagesDidChange`)}),p(`SourcesSelection`,{title:`Sources`,items:n,value:Z(),layout:`list`,minItemCount:0,maxItemCount:Math.max(n.length,1),onValueChange:Application.Selector(this,`sourcesDidChange`)})]),s(`reset`,[te(`resetSettingsButton`,{title:`Reset Settings`,onSelect:Application.Selector(this,`resetSettings`)})])]}};let aa=`
    query GetManga($id: Int!) {
        manga(id: $id) {
            id
            title
            author
            artist
            description
            genre
            status
            thumbnailUrl
            lastFetchedAt
            source {
                isNsfw
            }
        }
    }
`,oa=`
    query GetChapter($mangaId: Int!, $sourceOrder: Int!) {
        chapters(condition: { mangaId: $mangaId, sourceOrder: $sourceOrder }, first: 1) {
            nodes {
                id
                sourceOrder
                name
                chapterNumber
                pageCount
                mangaId
            }
        }
    }
`,sa=`
    query GetCategoryMangas($categoryId: Int!) {
        category(id: $categoryId) {
            id
            name
            mangas {
                nodes {
                    id
                    title
                    thumbnailUrl
                }
            }
        }
    }
`;function ca(e,t){if(!e||typeof e!=`object`||Array.isArray(e))return;let n=e[t];return typeof n==`number`&&Number.isFinite(n)?n:void 0}function la(e){let t=ca(e,`page`);return t!==void 0&&t>0?t:1}function ua(e){let t={};if(!e||typeof e!=`object`||Array.isArray(e))return t;let n=e.sources;if(!n||typeof n!=`object`||Array.isArray(n))return t;for(let[e,r]of Object.entries(n))typeof r==`boolean`&&(t[e]=r);return t}function Q(e){switch(e){case`singleRowLarge`:return y.prominentCarousel;case`featured`:return y.featured;default:return y.simpleCarousel}}function da(e){switch(e){case y.featured:return`featuredCarouselItem`;case y.prominentCarousel:return`prominentCarouselItem`;default:return`simpleCarouselItem`}}function $(e,t,n){return n?n.startsWith(`http`)?n:e+n.replace(/^\//,``):t===void 0?``:`${e}api/v1/manga/${encodeURIComponent(String(t))}/thumbnail`}function eo(e){return e?v.ADULT:v.EVERYONE}let to=/* @__PURE__ */ new Set([`adult`,`hentai`,`pornographic`,`erotica`]),no=/* @__PURE__ */ new Set([`mature`,`ecchi`,`smut`,`gore`,`sexual violence`]);function ro(e,t){let n=e.map(e=>e.trim().toLowerCase());return t||n.some(e=>to.has(e))?v.ADULT:n.some(e=>no.has(e))?v.MATURE:v.EVERYONE}function io(e,t){return eo(e[String(t)]?.isNsfw)}let ao=`popular`,oo=`latest`;var so=class extends a{getSections(){return[]}};return e.TachiDesk=new class{constructor(){i(this,`authInterceptor`,void 0),i(this,`rateLimiter`,void 0)}async initialise(){this.authInterceptor=new rn,this.authInterceptor.registerInterceptor(),this.rateLimiter=new an(`tachidesk-rate-limit`,{numberOfRequests:4,bufferInterval:1,ignoreImages:!0}),this.rateLimiter.registerInterceptor(),ta()}async getMangaDetails(e){let t=(await K(aa,{id:parseInt(e,10)}))?.data?.manga;if(!t)throw Error(`Manga not found: ${e}`);let n=W(),r=Array.isArray(t.genre)?t.genre:[],i=[{id:`0`,title:`genres`,tags:r.map(e=>({id:encodeURIComponent(e).replace(/[!~*']/g,e=>`%`+e.charCodeAt(0).toString(16)),title:e}))}];return{mangaId:e,mangaInfo:{thumbnailUrl:$(n,e,t.thumbnailUrl),synopsis:t.description??``,primaryTitle:t.title??``,secondaryTitles:[],contentRating:ro(r,t.source?.isNsfw),status:t.status??void 0,artist:t.artist??void 0,author:t.author??void 0,tagGroups:i,shareUrl:`${n}manga/${e}`}}}async getChapters(e){let t=parseInt(e.mangaId,10),n=(await K(aa,{id:t}))?.data?.manga,r=parseInt(n?.lastFetchedAt??`0`,10);if(!Number.isFinite(r)||r<Math.floor(Date.now()/1e3)-86400)try{await K(`
    mutation FetchManga($id: Int!) {
        fetchManga(input: { id: $id }) {
            manga {
                id
                title
                lastFetchedAt
            }
        }
    }
`,{id:t}),await K(`
    mutation FetchChapters($mangaId: Int!) {
        fetchChapters(input: { mangaId: $mangaId }) {
            chapters {
                id
                sourceOrder
            }
        }
    }
`,{mangaId:t})}catch(e){console.log(`Error during online fetch: ${e}`)}let i=await K(`
    query GetChapters($mangaId: Int!) {
        chapters(condition: { mangaId: $mangaId }, orderBy: SOURCE_ORDER, orderByType: DESC) {
            nodes {
                id
                sourceOrder
                name
                chapterNumber
                uploadDate
                pageCount
                mangaId
            }
        }
    }
`,{mangaId:t}),a=[],o=i?.data?.chapters?.nodes??[];for(let t of o){let n=parseInt(t.uploadDate,10);a.push({chapterId:String(t.sourceOrder),sourceManga:e,langCode:`en`,chapNum:t.chapterNumber??0,title:t.name??void 0,publishDate:Number.isFinite(n)?new Date(n):void 0,sortingIndex:t.sourceOrder})}return a}async getChapterDetails(e){let t=W(),n=e.sourceManga.mangaId,r=e.chapterId,i=(await K(oa,{mangaId:parseInt(n,10),sourceOrder:parseInt(r,10)}))?.data?.chapters?.nodes?.[0];if(!i)throw Error(`Chapter not found for mangaId=${n}, sourceOrder=${r}`);let a=await K(`
    mutation FetchChapterPages($chapterId: Int!) {
        fetchChapterPages(input: { chapterId: $chapterId }) {
            pages
        }
    }
`,{chapterId:i.id}),o=[],s=a?.data?.fetchChapterPages?.pages;if(s&&s.length>0)for(let e of s)e.startsWith(`http`)?o.push(e):o.push(t+e.replace(/^\//,``));else{let e=Number(i.pageCount)||0;for(let i=0;i<e;i++)o.push(`${t}api/v1/manga/${n}/chapter/${r}/page/${i}`)}return{id:r,mangaId:n,pages:o}}async getDiscoverSections(){if(await on()instanceof Error)return[{id:`unset`,title:`Server Error`,type:y.simpleCarousel}];try{let[e,t]=await Promise.all([tr(),sn()]);nr(e),cn(t);let n=(e,t)=>{let n=[];for(let r of e){let e=String(r),i=t.has(e)?e:t.has(e.replace(/^"|"$/g,``))?e.replace(/^"|"$/g,``):void 0;i!==void 0&&!n.includes(i)&&n.push(i)}return n};if(Object.keys(e).length>0){let t=Z(),r=n(t,new Set(Object.keys(e)));r.join(`\0`)!==t.join(`\0`)&&X(r)}if(Object.keys(t).length>0){let e=J(),r=n(e,new Set(Object.keys(t)));r.join(`\0`)!==e.join(`\0`)&&q(r)}}catch(e){console.log(`Failed to refresh server data: ${e}`)}let e=Y(),t=ln(),n=lr(),r=dr(),i=ti(),a=ri()[0],o=ai()[0],s=si()[0],c=[];if(n&&c.push({id:`updated`,title:`Recently Updated`,type:Q(a)}),r){let e=J(),n=[];for(let r of Object.keys(t)){if(!e.includes(r))continue;let i=t[r];i&&typeof i.name==`string`&&n.push({key:r,category:i})}n.sort((e,t)=>(e.category.order??0)-(t.category.order??0));for(let{key:e,category:t}of n)c.push({id:`category-`+e,title:t.name,type:Q(o)})}if(i){let t=Z();for(let n of t){let t=e[String(n)]??Object.values(e).find(e=>String(e.id)===String(n));if(!t)continue;let r=t.displayName||t.name||String(n);c.push({id:`popular-`+n,title:r+` (Popular)`,type:Q(s)}),t.supportsLatest&&c.push({id:`latest-`+n,title:r+` (Latest)`,type:Q(s)})}}return c}async getDiscoverSectionItems(e,t){let n=W(),r=e.id;if(r===`unset`)return{items:[{type:`simpleCarouselItem`,title:`Server`,subtitle:`Unavailable`,mangaId:`placeholder-id`,imageUrl:``,contentRating:v.EVERYONE}]};let i=la(t),a=[],o=[],s=!1,c=v.EVERYONE;if(r===`updated`){let e=sr(),t=e>0?e:10,n=await K(`
    query GetRecentChapters($offset: Int, $first: Int) {
        chapters(
            condition: { isDownloaded: false }
            orderBy: FETCHED_AT
            orderByType: DESC
            offset: $offset
            first: $first
        ) {
            nodes {
                id
                name
                manga {
                    id
                    title
                    thumbnailUrl
                }
            }
            pageInfo {
                hasNextPage
            }
        }
    }
`,{offset:(i-1)*t,first:t});o=(n?.data?.chapters?.nodes??[]).map(e=>e.manga).filter(Boolean),s=!!n?.data?.chapters?.pageInfo?.hasNextPage}else if(r.startsWith(`category-`)){let e=r.slice(9);o=(await K(sa,{categoryId:parseInt(e,10)}))?.data?.category?.mangas?.nodes??[],s=!1}else if(r.startsWith(`popular-`)||r.startsWith(`latest-`)){let e=r.startsWith(`latest-`),t=r.slice(e?7:8),n=await K(`
    mutation GetSourceMangas($sourceId: LongString!, $type: FetchSourceMangaType!, $page: Int!) {
        fetchSourceManga(input: { source: $sourceId, type: $type, page: $page }) {
            hasNextPage
            mangas {
                id
                title
                thumbnailUrl
            }
        }
    }
`,{sourceId:t,type:e?`LATEST`:`POPULAR`,page:i});o=n?.data?.fetchSourceManga?.mangas??[],s=!!n?.data?.fetchSourceManga?.hasNextPage,c=io(Y(),t)}else return se;let l=da(e.type),u=/* @__PURE__ */ new Set;for(let e of o){let t=String(e.id);if(u.has(t))continue;u.add(t);let r=$(n,e.id,e.thumbnailUrl);l===`featuredCarouselItem`?a.push({type:`featuredCarouselItem`,mangaId:t,imageUrl:r,title:e.title,contentRating:c}):l===`prominentCarouselItem`?a.push({type:`prominentCarouselItem`,mangaId:t,imageUrl:r,title:e.title,contentRating:c}):a.push({type:`simpleCarouselItem`,mangaId:t,imageUrl:r,title:e.title,contentRating:c})}return{items:a,metadata:s?{page:i+1}:void 0}}async getSortingOptions(e){return[{id:ao,label:`Popular`},{id:oo,label:`Latest`}]}async getSearchResults(e,t,n){let r=Y(),i=Z(),a=ua(t),o=la(t),s=W(),c=e.title&&e.title!==``?e.title:null,l=[];for(let e of i)if(r[String(e)]&&(o===1||a[e]))try{let t=`SEARCH`;if(c===null){if(n?.id===ao)t=`POPULAR`;else if(n?.id===oo){if(!r[String(e)]?.supportsLatest)continue;t=`LATEST`}}let i=(await K(`
    mutation SearchSource(
        $sourceId: LongString!
        $type: FetchSourceMangaType!
        $query: String
        $page: Int!
    ) {
        fetchSourceManga(input: { source: $sourceId, type: $type, page: $page, query: $query }) {
            hasNextPage
            mangas {
                id
                title
                thumbnailUrl
            }
        }
    }
`,{sourceId:e,type:t,query:c,page:o}))?.data?.fetchSourceManga;if(!i)continue;let u=i.mangas??[];for(let t of u)l.push({mangaId:String(t.id),title:t.title,imageUrl:$(s,t.id,t.thumbnailUrl),subtitle:ir(r,e),contentRating:io(r,e)});a[e]=!!i.hasNextPage}catch(t){console.log(`Search error for source ${e}: ${t}`)}return{items:l,metadata:l.length===0?void 0:{page:o+1,sources:a}}}async getManagedCollections(){return((await K(`
    query GetCategories {
        categories {
            nodes {
                id
                name
            }
        }
    }
`,{}))?.data?.categories?.nodes??[]).map(e=>({id:String(e.id),title:e.name}))}async getManagedCollectionItems(e){let t=W(),n=[];for(let r of e){let e=(await K(sa,{categoryId:parseInt(r.id,10)}))?.data?.category?.mangas?.nodes??[];n.push({collectionId:r.id,items:e.map(e=>({mangaId:String(e.id),mangaInfo:{thumbnailUrl:$(t,e.id,e.thumbnailUrl),synopsis:``,primaryTitle:e.title??``,secondaryTitles:[],contentRating:v.EVERYONE}}))})}return n}async applyManagedCollectionChanges(e){let t=[],n=(...e)=>e.filter(e=>e!==void 0).map(e=>parseInt(e.id,10)).filter(e=>Number.isFinite(e)&&e!==0);for(let r of e)try{let e=parseInt(r.sourceManga.mangaId,10),t=r.type===`remove`?void 0:r.to,i=r.type===`add`?void 0:r.from;t&&await K(`
    mutation SetMangaInLibrary($id: Int!) {
        updateManga(input: { id: $id, patch: { inLibrary: true } }) {
            manga {
                id
            }
        }
    }
`,{id:e}),await K(`
    mutation UpdateMangaCategories(
        $id: Int!
        $add: [Int!]
        $remove: [Int!]
    ) {
        updateMangaCategories(
            input: { id: $id, patch: { addToCategories: $add, removeFromCategories: $remove } }
        ) {
            manga {
                id
            }
        }
    }
`,{id:e,add:n(t),remove:n(i)})}catch(e){t.push({changeId:r.id,reason:String(e)})}return t}async getSettingsForm(){return new ia}async getMangaProgress(e){let t=e.mangaId;console.log(`getting manga progress for ${t}`);let n=(await K(`
    query GetMangaFull($id: Int!) {
        manga(id: $id) {
            id
            title
            lastReadChapter {
                id
                sourceOrder
                chapterNumber
                name
                uploadDate
            }
        }
    }
`,{id:parseInt(t,10)}))?.data?.manga;if(!n?.lastReadChapter)return;let r=n.lastReadChapter,i=parseInt(r.uploadDate,10);return{sourceManga:e,lastReadChapter:{chapterId:String(r.sourceOrder??0),sourceManga:e,langCode:`en`,chapNum:r.chapterNumber??0,title:r.name??void 0,publishDate:Number.isFinite(i)?new Date(i):void 0,sortingIndex:r.sourceOrder??void 0}}}async getMangaProgressManagementForm(e){return new so}async processChapterReadActionQueue(e){let t=[],n=[];for(let r of e)try{let e=parseInt(r.sourceManga?.mangaId??r.chapterMangaId,10),n=parseInt(r.readChapter?.chapterId??r.chapterId??r.chapterSourceId,10);if(!Number.isFinite(e)||!Number.isFinite(n))throw Error(`Invalid manga/chapter id for action ${r.id}: mangaId=${r.sourceManga?.mangaId}, chapterId=${r.readChapter?.chapterId??r.chapterId}`);console.log(`marking mangaId ${e} with sourceOrder ${n} as read`);let i=(await K(oa,{mangaId:e,sourceOrder:n}))?.data?.chapters?.nodes?.[0];if(!i)throw Error(`Chapter not found for manga ${e} order ${n}`);await K(`
    mutation UpdateChapter($id: Int!) {
        updateChapter(input: { id: $id, patch: { isRead: true } }) {
            chapter {
                id
                isRead
            }
        }
    }
`,{id:i.id}),t.push(r.id)}catch(e){console.log(`Error in processChapterReadActionQueue: ${e}`),n.push(r.id)}return{successfulItems:t,failedItems:n}}},e})({});