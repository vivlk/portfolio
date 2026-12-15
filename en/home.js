var t="1.3.19";function e(t,e,i){return Math.max(t,Math.min(e,i))}var i=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(t){if(!this.isRunning)return;let i=!1;if(this.duration&&this.easing){this.currentTime+=t;const s=e(0,this.currentTime/this.duration,1);i=s>=1;const o=i?1:this.easing(s);this.value=this.from+(this.to-this.from)*o}else this.lerp?(this.value=function(t,e,i,s){return function(t,e,i){return(1-i)*t+i*e}(t,e,1-Math.exp(-i*s))}(this.value,this.to,60*this.lerp,t),Math.round(this.value)===this.to&&(this.value=this.to,i=!0)):(this.value=this.to,i=!0);i&&this.stop(),this.onUpdate?.(this.value,i)}stop(){this.isRunning=!1}fromTo(t,e,{lerp:i,duration:s,easing:o,onStart:n,onUpdate:r}){this.from=this.value=t,this.to=e,this.lerp=i,this.duration=s,this.easing=o,this.currentTime=0,this.isRunning=!0,n?.(),this.onUpdate=r}};var s=class{constructor(t,e,{autoResize:i=!0,debounce:s=250}={}){this.wrapper=t,this.content=e,i&&(this.debouncedResize=function(t,e){let i;return function(...s){clearTimeout(i),i=setTimeout(()=>{i=void 0,t.apply(this,s)},e)}}(this.resize,s),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},o=class{events={};emit(t,...e){const i=this.events[t]||[];for(let t=0,s=i.length;t<s;t++)i[t]?.(...e)}on(t,e){return this.events[t]?this.events[t].push(e):this.events[t]=[e],()=>{this.events[t]=this.events[t]?.filter(t=>e!==t)}}off(t,e){this.events[t]=this.events[t]?.filter(t=>e!==t)}destroy(){this.events={}}},n=100/6,r={passive:!1};function l(t,e){return 1===t?n:2===t?e:1}var h=class{constructor(t,e={wheelMultiplier:1,touchMultiplier:1}){this.element=t,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,r),this.element.addEventListener("touchstart",this.onTouchStart,r),this.element.addEventListener("touchmove",this.onTouchMove,r),this.element.addEventListener("touchend",this.onTouchEnd,r)}touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new o;on(t,e){return this.emitter.on(t,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,r),this.element.removeEventListener("touchstart",this.onTouchStart,r),this.element.removeEventListener("touchmove",this.onTouchMove,r),this.element.removeEventListener("touchend",this.onTouchEnd,r)}onTouchStart=t=>{const{clientX:e,clientY:i}=t.targetTouches?t.targetTouches[0]:t;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:t})};onTouchMove=t=>{const{clientX:e,clientY:i}=t.targetTouches?t.targetTouches[0]:t,s=-(e-this.touchStart.x)*this.options.touchMultiplier,o=-(i-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=i,this.lastDelta={x:s,y:o},this.emitter.emit("scroll",{deltaX:s,deltaY:o,event:t})};onTouchEnd=t=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:t})};onWheel=t=>{let{deltaX:e,deltaY:i,deltaMode:s}=t;e*=l(s,this.window.width),i*=l(s,this.window.height),e*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:i,event:t})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},a=t=>Math.min(1,1.001-2**(-10*t)),Lenis=class{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;isTouching;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new i;emitter=new o;dimensions;virtualScroll;constructor({wrapper:e=window,content:i=document.documentElement,eventsTarget:o=e,smoothWheel:n=!0,syncTouch:r=!1,syncTouchLerp:l=.075,touchInertiaExponent:c=1.7,duration:p,easing:d,lerp:u=.1,infinite:m=!1,orientation:v="vertical",gestureOrientation:w=("horizontal"===v?"both":"vertical"),touchMultiplier:g=1,wheelMultiplier:S=1,autoResize:f=!0,prevent:y,virtualScroll:E,overscroll:T=!0,autoRaf:z=!1,anchors:b=!1,autoToggle:L=!1,allowNestedScroll:N=!1,__experimental__naiveDimensions:R=!1,naiveDimensions:M=R,stopInertiaOnNavigate:_=!1}={}){window.lenisVersion=t,window.lenis||(window.lenis={}),window.lenis.version=t,"horizontal"===v&&(window.lenis.horizontal=!0),!0===r&&(window.lenis.touch=!0),e&&e!==document.documentElement||(e=window),"number"==typeof p&&"function"!=typeof d?d=a:"function"==typeof d&&"number"!=typeof p&&(p=1),this.options={wrapper:e,content:i,eventsTarget:o,smoothWheel:n,syncTouch:r,syncTouchLerp:l,touchInertiaExponent:c,duration:p,easing:d,lerp:u,infinite:m,gestureOrientation:w,orientation:v,touchMultiplier:g,wheelMultiplier:S,autoResize:f,prevent:y,virtualScroll:E,overscroll:T,autoRaf:z,anchors:b,autoToggle:L,allowNestedScroll:N,naiveDimensions:M,stopInertiaOnNavigate:_},this.dimensions=new s(e,i,{autoResize:f}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new h(o,{touchMultiplier:g,wheelMultiplier:S}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(t,e){return this.emitter.on(t,e)}off(t,e){return this.emitter.off(t,e)}onScrollEnd=t=>{t instanceof CustomEvent||"smooth"!==this.isScrolling&&!1!==this.isScrolling||t.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){const t=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[t]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=t=>{t.propertyName.includes("overflow")&&this.checkOverflow()};setScroll(t){this.isHorizontal?this.options.wrapper.scrollTo({left:t,behavior:"instant"}):this.options.wrapper.scrollTo({top:t,behavior:"instant"})}onClick=t=>{const e=t.composedPath().filter(t=>t instanceof HTMLAnchorElement&&t.href).map(t=>new URL(t.href)),i=new URL(window.location.href);if(this.options.anchors){const t=e.find(t=>i.host===t.host&&i.pathname===t.pathname&&t.hash);if(t){const e="object"==typeof this.options.anchors&&this.options.anchors?this.options.anchors:void 0,i=`#${t.hash.split("#")[1]}`;return void this.scrollTo(i,e)}}if(this.options.stopInertiaOnNavigate){if(e.some(t=>i.host===t.host&&i.pathname!==t.pathname))return void this.reset()}};onPointerDown=t=>{1===t.button&&this.reset()};onVirtualScroll=t=>{if("function"==typeof this.options.virtualScroll&&!1===this.options.virtualScroll(t))return;const{deltaX:e,deltaY:i,event:s}=t;if(this.emitter.emit("virtual-scroll",{deltaX:e,deltaY:i,event:s}),s.ctrlKey)return;if(s.lenisStopPropagation)return;const o=s.type.includes("touch"),n=s.type.includes("wheel");this.isTouching="touchstart"===s.type||"touchmove"===s.type;const r=0===e&&0===i;if(this.options.syncTouch&&o&&"touchstart"===s.type&&r&&!this.isStopped&&!this.isLocked)return void this.reset();const l="vertical"===this.options.gestureOrientation&&0===i||"horizontal"===this.options.gestureOrientation&&0===e;if(r||l)return;let h=s.composedPath();h=h.slice(0,h.indexOf(this.rootElement));const a=this.options.prevent,c=Math.abs(e)>=Math.abs(i)?"horizontal":"vertical";if(h.find(t=>t instanceof HTMLElement&&("function"==typeof a&&a?.(t)||t.hasAttribute?.("data-lenis-prevent")||"vertical"===c&&t.hasAttribute?.("data-lenis-prevent-vertical")||"horizontal"===c&&t.hasAttribute?.("data-lenis-prevent-horizontal")||o&&t.hasAttribute?.("data-lenis-prevent-touch")||n&&t.hasAttribute?.("data-lenis-prevent-wheel")||this.options.allowNestedScroll&&this.hasNestedScroll(t,{deltaX:e,deltaY:i}))))return;if(this.isStopped||this.isLocked)return void(s.cancelable&&s.preventDefault());if(!(this.options.syncTouch&&o||this.options.smoothWheel&&n))return this.isScrolling="native",this.animate.stop(),void(s.lenisStopPropagation=!0);let p=i;"both"===this.options.gestureOrientation?p=Math.abs(i)>Math.abs(e)?i:e:"horizontal"===this.options.gestureOrientation&&(p=e),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||0===this.animatedScroll&&i>0||this.animatedScroll===this.limit&&i<0))&&(s.lenisStopPropagation=!0),s.cancelable&&s.preventDefault();const d=o&&this.options.syncTouch,u=o&&"touchend"===s.type;u&&(p=Math.sign(this.velocity)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+p,{programmatic:!1,...d?{lerp:u?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}onNativeScroll=()=>{if(null!==this._resetVelocityTimeout&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(!1===this.isScrolling||"native"===this.isScrolling){const t=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-t,this.direction=Math.sign(this.animatedScroll-t),this.isStopped||(this.isScrolling="native"),this.emit(),0!==this.velocity&&(this._resetVelocityTimeout=setTimeout(()=>{this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()},400))}};reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty("overflow"):this.internalStart())}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty("overflow","clip"):this.internalStop())}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}raf=t=>{const e=t-(this.time||t);this.time=t,this.animate.advance(.001*e),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))};scrollTo(t,{offset:i=0,immediate:s=!1,lock:o=!1,programmatic:n=!0,lerp:r=(n?this.options.lerp:void 0),duration:l=(n?this.options.duration:void 0),easing:h=(n?this.options.easing:void 0),onStart:c,onComplete:p,force:d=!1,userData:u}={}){if((this.isStopped||this.isLocked)&&!d)return;let m=t,v=i;if("string"==typeof m&&["top","left","start","#"].includes(m))m=0;else if("string"==typeof m&&["bottom","right","end"].includes(m))m=this.limit;else{let t=null;if("string"==typeof m?(t=document.querySelector(m),t||("#top"===m?m=0:console.warn("Lenis: Target not found",m))):m instanceof HTMLElement&&m?.nodeType&&(t=m),t){if(this.options.wrapper!==window){const t=this.rootElement.getBoundingClientRect();v-=this.isHorizontal?t.left:t.top}const e=t.getBoundingClientRect();m=(this.isHorizontal?e.left:e.top)+this.animatedScroll}}if("number"==typeof m){if(m+=v,m=Math.round(m),this.options.infinite){if(n){this.targetScroll=this.animatedScroll=this.scroll;const t=m-this.animatedScroll;t>this.limit/2?m-=this.limit:t<-this.limit/2&&(m+=this.limit)}}else m=e(0,m,this.limit);if(m===this.targetScroll)return c?.(this),void p?.(this);if(this.userData=u??{},s)return this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),p?.(this),this.userData={},void requestAnimationFrame(()=>{this.dispatchScrollendEvent()});n||(this.targetScroll=m),"number"==typeof l&&"function"!=typeof h?h=a:"function"==typeof h&&"number"!=typeof l&&(l=1),this.animate.fromTo(this.animatedScroll,m,{duration:l,easing:h,lerp:r,onStart:()=>{o&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(t,e)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=t-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=t,this.setScroll(this.scroll),n&&(this.targetScroll=t),e||this.emit(),e&&(this.reset(),this.emit(),p?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}hasNestedScroll(t,{deltaX:e,deltaY:i}){const s=Date.now();t._lenis||(t._lenis={});const o=t._lenis;let n,r,l,h,a,c,p,d,u,m;if(s-(o.time??0)>2e3){o.time=Date.now();const e=window.getComputedStyle(t);if(o.computedStyle=e,n=["auto","overlay","scroll"].includes(e.overflowX),r=["auto","overlay","scroll"].includes(e.overflowY),a=["auto"].includes(e.overscrollBehaviorX),c=["auto"].includes(e.overscrollBehaviorY),o.hasOverflowX=n,o.hasOverflowY=r,!n&&!r)return!1;p=t.scrollWidth,d=t.scrollHeight,u=t.clientWidth,m=t.clientHeight,l=p>u,h=d>m,o.isScrollableX=l,o.isScrollableY=h,o.scrollWidth=p,o.scrollHeight=d,o.clientWidth=u,o.clientHeight=m,o.hasOverscrollBehaviorX=a,o.hasOverscrollBehaviorY=c}else l=o.isScrollableX,h=o.isScrollableY,n=o.hasOverflowX,r=o.hasOverflowY,p=o.scrollWidth,d=o.scrollHeight,u=o.clientWidth,m=o.clientHeight,a=o.hasOverscrollBehaviorX,c=o.hasOverscrollBehaviorY;if(!(n&&l||r&&h))return!1;const v=Math.abs(e)>=Math.abs(i)?"horizontal":"vertical";let w,g,S,f,y,E;if("horizontal"===v)w=Math.round(t.scrollLeft),g=p-u,S=e,f=n,y=l,E=a;else{if("vertical"!==v)return!1;w=Math.round(t.scrollTop),g=d-m,S=i,f=r,y=h,E=c}if(!E&&(w>=g||w<=0))return!0;return(S>0?w<g:w>0)&&f&&y}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return"horizontal"===this.options.orientation}get actualScroll(){const t=this.options.wrapper;return this.isHorizontal?t.scrollX??t.scrollLeft:t.scrollY??t.scrollTop}get scroll(){return this.options.infinite?(t=this.animatedScroll,e=this.limit,(t%e+e)%e):this.animatedScroll;var t,e}get progress(){return 0===this.limit?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(t){this._isScrolling!==t&&(this._isScrolling=t,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(t){this._isStopped!==t&&(this._isStopped=t,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(t){this._isLocked!==t&&(this._isLocked=t,this.updateClassName())}get isSmooth(){return"smooth"===this.isScrolling}get className(){let t="lenis";return this.options.autoToggle&&(t+=" lenis-autoToggle"),this.isStopped&&(t+=" lenis-stopped"),this.isLocked&&(t+=" lenis-locked"),this.isScrolling&&(t+=" lenis-scrolling"),"smooth"===this.isScrolling&&(t+=" lenis-smooth"),t}updateClassName(){this.cleanUpClassName(),this.rootElement.className=`${this.rootElement.className} ${this.className}`.trim()}cleanUpClassName(){this.rootElement.className=this.rootElement.className.replace(/lenis(-\w+)?/g,"").trim()}};globalThis.Lenis=Lenis,globalThis.Lenis.prototype=Lenis.prototype;
;
window.AV_CASES={arca:{n:"arca",t:"Architecture app",c:["#070A0E","#8E3B26","#CFE0ED"]},charge:{n:"charge",t:"Fast-charging network",c:["#0C0904","#6B4A0C","#FFC933"]},northwall:{n:"Northwall",t:"Construction company",c:["#06081A","#1F2B55","#E2A75A"]},zaria:{n:"zaria",t:"Sunrise lamp, redesign",c:["#0E0705","#6A2E18","#F2A07A"]},uniform:{n:"Uniform",t:"Merch production",c:["#121110","#46464E","#D8D2C4"]},vitok:{n:"vitok",t:"Space lecture hall",c:["#0A0618","#4A2D8C","#C7A6FF"]},"leaf-field":{n:"Leaf&Field",t:"Herb and tea farm",c:["#07100A","#34562A","#A9C08A"]},strata:{n:"strata",t:"Natural stone catalogue",c:["#140F0C","#5A463C","#D9844A"]},skylingua:{n:"SkyLingua",t:"Online English school",c:["#04061A","#2B4CF2","#8FA8FF"]},keld:{n:"Keld Studio",t:"Architecture studio website",c:["#0C110D","#3C4E40","#CFC3A6"]},sylva:{n:"Sylva",t:"Microgreens subscription",c:["#050C06","#2E5A1F","#B4E28A"]},kadr:{n:"kadr.",t:"Streetwear brand site",c:["#070A1C","#28347A","#506CFF"]},apnea:{n:"apnea",t:"Freediving school",c:["#03111A","#0E5866","#7FE0DC"]},bodybrush:{n:"BodyBrush",t:"Massage and spa studio",c:["#0C120E","#35523A","#F0B79A"]}};const AV=(()=>{const t=document.documentElement;t.classList.add("js-on");const e=matchMedia("(prefers-reduced-motion: reduce)").matches,n=matchMedia("(hover: hover) and (pointer: fine)").matches,o=(t,e=document)=>[...e.querySelectorAll(t)],a=(t,e=0,n=1)=>t<e?e:t>n?n:t,r=t=>1-Math.pow(1-t,4),s=new Set,i=t=>(s.add(t),()=>s.delete(t));let c=0;const l=/[?&]prof\b/.test(location.search)?window.__prof=new Map:null,d=t=>t.__n||(t.__n=t.toString().replace(/\s+/g," ").slice(0,90)),u=t=>{requestAnimationFrame(u);const e=c?Math.min(.05,(t-c)/1e3):1/60;if(c=t,!document.hidden)for(const n of s)try{if(l){const o=performance.now();n(t,e);const a=d(n),r=l.get(a)||[0,0];r[0]+=performance.now()-o,r[1]++,l.set(a,r)}else n(t,e)}catch(t){s.delete(n),console.warn(t)}};requestAnimationFrame(u);let f=null;n&&!e&&window.Lenis&&(f=new Lenis({lerp:.115,smoothWheel:true,wheelMultiplier:1}),window.__lenis=f,i(t=>f.raf(t)),t.classList.contains("pre-lock")&&f.stop());let m=!1,p=0;const h=()=>{m=!1,clearTimeout(p)},v=(t,n={})=>{if(m=!0,clearTimeout(p),f){const e=n.duration||1.4,o=n.onComplete;p=setTimeout(h,1e3*e+400),f.scrollTo(t,{duration:e,force:!0,...n,onComplete:t=>{h(),o&&o(t)}})}else scrollTo({top:t,behavior:e?"auto":"smooth"}),p=setTimeout(h,e?120:1300)},g=t=>t.getBoundingClientRect().top+scrollY;document.addEventListener("click",t=>{const e=t.target.closest('a[href^="#"]');if(!e||e.classList.contains("skip")||e.hasAttribute("data-brief-open")||t.defaultPrevented)return;const n=e.getAttribute("href");if(n.length<2)return;const o=document.querySelector(n);o&&(t.preventDefault(),v("#top"===n?0:g(o)-(parseFloat(getComputedStyle(o).scrollMarginTop)||0)),history.replaceState&&history.replaceState(null,"","#top"===n?location.pathname+location.search:n))});const y=[];let x=!1;const b=()=>{x=!1,y.forEach(t=>t())},w=()=>{x||(x=!0,requestAnimationFrame(b))};
  let layoutW=innerWidth,layoutH=innerHeight,resizeTimer=0;
  const onResize=()=>{
    const width=innerWidth,height=innerHeight;
    if(layoutW===width&&layoutH===height)return;
    const touch=!n||navigator.maxTouchPoints>0&&width<1050;
    if(touch&&width===layoutW&&Math.abs(layoutH-height)<Math.max(164,layoutH*.22))return;
    if(touch&&window.visualViewport&&visualViewport.scale>1.01)return;
    if(touch&&width===layoutW&&document.activeElement?.matches("textarea,input,select,[contenteditable=true]"))return;
    clearTimeout(resizeTimer);
    const measure=()=>{layoutW=AV.vw=innerWidth;layoutH=AV.vh=innerHeight;w()};
    if(width!==layoutW||!touch)measure();else resizeTimer=setTimeout(measure,180);
  };
  window.addEventListener("resize",onResize,{passive:true});
  // The wide grid can still affect the first innerWidth reported during rotation.
  matchMedia("(max-width:1099px)").addEventListener("change",()=>requestAnimationFrame(()=>requestAnimationFrame(onResize)));
  window.addEventListener("pageshow",ev=>{if(ev.persisted){window.__sy=window.scrollY;window.__lenis?.reset();onResize();w()}});
  if(document.fonts)document.fonts.ready.then(w);
  // Watch the stable CSS viewport for actual window resizing. The visual
  // viewport alone changes every time the browser's controls slide away.
  const pin=document.getElementById("hero-pin");
  if (pin&&!n&&window.ResizeObserver){
    let lastSize=0;
    new ResizeObserver(([entry])=>{
      const size=entry.contentRect.height;
      if(lastSize&&Math.abs(lastSize-size)>1&&innerWidth===layoutW&&innerHeight!==layoutH&&
          !document.activeElement?.matches("textarea,input,select,[contenteditable=true]")&&
          (!window.visualViewport||visualViewport.scale<=1.01)){
        clearTimeout(resizeTimer);
        resizeTimer=setTimeout(()=>{layoutH=AV.vh=innerHeight;w()},110)
      }
      lastSize=size;
    }).observe(pin);
  }
  let A=!1;const E=[],M=(t,e,n)=>r(a((t-(n>1?e/(n-1)*.55:0))/(1-.55)));const L=(t,e)=>{const n=t.length;t.forEach((t,o)=>t.style.setProperty("--d",Math.round(n>1?o/(n-1)*e:0)+"ms"))},T=(t,e,n="0px 0px -14% 0px")=>{if(!("IntersectionObserver"in window))return void e();const o=new IntersectionObserver(t=>{t.some(t=>t.isIntersecting)&&(o.disconnect(),e())},{rootMargin:n});o.observe(t)};function k(t){const e=[],n=t=>[...t.childNodes].forEach(t=>{if(3===t.nodeType){const n=document.createDocumentFragment();t.nodeValue.split(/([ \t\n\r]+)/).forEach(t=>{if(!t)return;if(/^[ \t\n\r]+$/.test(t))return void n.appendChild(document.createTextNode(" "));const o=document.createElement("span");o.className="w";for(const n of t){const t=document.createElement("span");t.className="l",t.textContent=n,o.appendChild(t),e.push(t)}n.appendChild(o)}),t.replaceWith(n)}else 1!==t.nodeType||t.classList.contains("hero__pill")||t.classList.contains("chip")?1===t.nodeType&&e.push(t):n(t)});return n(t),e}const AV_TOUCH=!n||innerWidth<900;e||o("[data-letters]").forEach(t=>{const e=document.createElement("span");e.className="sr-only",e.textContent=t.textContent.replace(/\s+/g," ").trim();const n=document.createElement("span");for(n.setAttribute("aria-hidden","true");t.firstChild;)n.appendChild(t.firstChild);t.appendChild(e),t.appendChild(n);const letters=k(n),a="ramp"===t.dataset.letters;
 const o=AV_TOUCH?Array.from(n.querySelectorAll(".w")):letters,r=o.length;
 if(AV_TOUCH){
   t.classList.add("rv-words");
   for(const word of o){if(!word.querySelector("svg,img"))word.textContent=word.textContent}
 }
 L(o,AV_TOUCH?125:320),a&&o.forEach((t,e)=>t.style.setProperty("--a",(1-.5*(r>1?e/(r-1):0)).toFixed(3))),t.classList.add("rv-l"),T(t,()=>t.classList.add("is-in"),"0px 0px "+Math.round(innerHeight*(AV_TOUCH?.35:.18))+"px")}),e||o("[data-cards]").forEach(t=>{const e=o("[data-card]",t);L(e,Math.min(240,65*e.length)),t.classList.add("rv-c"),T(t,()=>t.classList.add("is-in"),"0px 0px "+Math.round(innerHeight*.3)+"px")}),e||o("[data-rise]").forEach(t=>{t.classList.add("rv-r"),T(t,()=>t.classList.add("is-in"),"0px 0px "+Math.round(innerHeight*.28)+"px")});if("IntersectionObserver"in window){const t=new IntersectionObserver(t=>t.forEach(t=>t.target.classList.toggle("is-off",!t.isIntersecting)),{rootMargin:"120px"});o("#postpay, #talk").forEach(e=>t.observe(e))}return{H:t,reduce:e,fine:n,$:(t,e=document)=>e.querySelector(t),$$:o,clamp:a,lerp:(t,e,n)=>t+(e-t)*n,sstep:t=>t*t*(3-2*t),eOutQuart:r,eOutCubic:t=>1-Math.pow(1-t,3),eInOutQuart:t=>t<.5?8*t*t*t*t:1-Math.pow(-2*t+2,4)/2,eInOutCubic:t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2,hex:t=>[1,3,5].map(e=>parseInt(t.slice(e,e+2),16)/255),SY:()=>window.__SY?window.__SY():scrollY,tick:i,lenis:f,scrollToY:v,docTop:g,get jumping(){return m},geo:t=>{y.push(t),t()},geoReq:w,onReady:t=>{A?t():E.push(t)},fireReady:()=>{A||(A=!0,t.classList.add("is-ready"),E.splice(0).forEach(t=>t()))},cascade:function(t,n,o){let r=null;const s=e=>{for(let n=0;n<t;n++)o(n,M(e,n,t))};return s(e?1:0),{start(t=0){null===r&&(r=-1,e?s(1):setTimeout(()=>{const t=i(e=>{r<0&&(r=e);const o=a((e-r)/n);s(o),o>=1&&t()})},t))}}},rise:(t,e,n,o,a)=>{t.style.opacity=e,t.style.transform=a>=1?"":"translateY("+(n*(1-a)).toFixed(2)+"px)"},stagger:L,onView:T,split:k,corners:(t,e="tl tr bl br")=>{const n=e.split(" ").map(e=>{const n=document.createElement("i");return n.className="cnr cnr--"+e,n.setAttribute("aria-hidden","true"),t.appendChild(n),n});let o=-1;return t=>{const e=Math.round(1e3*a(t))/1e3;if(e===o)return;o=e;const r=e?"scale("+e+")":"scale(0)";n.forEach(t=>{t.style.transform=r,t.style.visibility=e?"visible":"hidden"})}}}})();AV.vw=innerWidth;AV.vh=innerHeight;
/* One native touch can cross at most one stop inside each scene. Capture
   only the bounds for that gesture, not a series of delayed scroll commands.
   Leaving either end is ordinary document scrolling. */
(() => {
  const sources=[];
  AV.swipeStops=(read,current)=>sources.push({read,current});
  const media=matchMedia("(prefers-reduced-motion: reduce)");
  let swipe=null,expire=0;
  function clear(){
    swipe=null;
    clearTimeout(expire);
  }
  function begin(e){
    clear();
    if(e.touches.length!==1||media.matches||AV.reduce||AV.lenis||
      document.hidden||window.visualViewport?.scale>1.01||
      document.documentElement.matches(".pre-lock,.cm-open,.no-scroll")||
      e.target.closest?.('input,textarea,select,[contenteditable=true],[role=dialog],.mnav,.cm'))return;
    const start=window.scrollY;
    let low=-Infinity,high=Infinity;
    for(const source of sources){
      const stops=source.read();
      if(!stops||stops.length<2||!stops.every(Number.isFinite))continue;
      const last=stops.length-1;
      if(stops[last]<=stops[0])continue;
      if(start<stops[0]-24){high=Math.min(high,stops[0]);continue}
      if(start>stops[last]+24){low=Math.max(low,stops[last]);continue}
      let i=0;
      while(i<last&&start>(stops[i]+stops[i+1])/2)i++;
      const actual=source.current?.();
      if(Number.isInteger(actual)&&actual>=0&&actual<=last&&Math.abs(i-actual)===1&&
        Math.abs(stops[actual]-start)<.62*Math.abs(stops[actual]-stops[i]))i=actual;
      if(i>0)low=Math.max(low,stops[i-1]);
      if(i<last)high=Math.min(high,stops[i+1]);
    }
    const p=e.touches[0];
    swipe={low,high,x:p.clientX,y:p.clientY,vertical:false,held:true};
  }
  function move(e){
    if(!swipe)return;
    if(e.touches.length!==1||window.visualViewport?.scale>1.01){clear();return}
    if(swipe.vertical)return;
    const p=e.touches[0],x=Math.abs(p.clientX-swipe.x),y=Math.abs(p.clientY-swipe.y);
    if(Math.max(x,y)<5)return;
    if(x>y){clear();return}
    swipe.vertical=true;
  }
  function end(e){
    if(!swipe)return;
    if(!swipe.vertical||e.touches.length){clear();return}
    swipe.held=false;
    swipe.last=performance.now();
    expire=setTimeout(expireIdle,260);
  }
  function expireIdle(){
    if(!swipe||swipe.held)return;
    const left=245-(performance.now()-swipe.last);
    if(left<=0)clear();
    else expire=setTimeout(expireIdle,left+5)
  }
  function boundary(){
    if(!swipe?.vertical)return;
    if(window.visualViewport?.scale>1.01||media.matches){clear();return}
    if(!swipe.held)swipe.last=performance.now();
    const y=window.scrollY;
    const bounded=Math.round(Math.max(swipe.low,Math.min(swipe.high,y)));
    if(Math.abs(y-bounded)<1)return;
    window.__sy=bounded;
    window.scrollTo({top:bounded,behavior:"instant"});
  }
  const opts={passive:true,capture:true};
  window.addEventListener("touchstart",begin,opts);
  window.addEventListener("touchmove",move,opts);
  window.addEventListener("touchend",end,opts);
  window.addEventListener("scroll",e=>{if(e.target===document||e.target===window)boundary()},opts);

  for(const name of ["touchcancel","wheel","keydown","click","hashchange","orientationchange","pagehide","blur"])
    window.addEventListener(name,clear,opts);
  AV.clearSwipe=clear;
})();



/* Prime the next sections while the intro runs. Respect reduced data use.
   Retain responsive candidates: never download hidden phone/desktop variants. */
AV.warm=(()=>{
  let started=false,monitor=null;
  const connection=navigator.connection||{};
  const economy=!!(connection.saveData||/(^|-)2g$/.test(connection.effectiveType||""));
  const capped=economy||connection.effectiveType==="3g"||connection.downlink>0&&connection.downlink<2.2;
  const wait=[],seen=new WeakSet();
  let active=0,limit=capped?2:4;
  function pump(){
    if(document.hidden)return;
    while(wait.length&&active<limit){
      const img=wait.shift();
      if(img.complete&&img.naturalWidth)continue;
      active++;
      const done=()=>{active--;pump()};
      img.fetchPriority="low";
      img.loading="eager";
      if(img.decode)img.decode().then(done,done);
      else if(img.complete)done();
      else{img.addEventListener("load",done,{once:true});img.addEventListener("error",done,{once:true})}
    }
  }
  function queue(img,priority=false){
    if(!img||seen.has(img)||img.complete&&img.naturalWidth)return;
    seen.add(img);if(priority)wait.unshift(img);else wait.push(img);
  }
  document.addEventListener('visibilitychange',pump);
  const far=Array.from(document.querySelectorAll('.lzb'));
  function reveal(target){
    if(!target||target.classList.contains('is-near'))return;
    target.classList.add('is-near');
    
  }
  function pictures(section,immediate=false){
    if(!section)return;
    const flight=section.id==='fly'||section.classList.contains('fly-layer');
    if(flight&&AV.reduce)return;
    const list=Array.from(section.querySelectorAll(flight?'.fly__it img':'img[loading="lazy"]'));
    if(flight){
      const order=innerWidth<900?['leaf-field-d','strata','apnea-d','zaria-d','arca','skylingua']:
        ['strata','leaf-field-d','bodybrush','zaria-d','arca','skylingua','vitok-m','apnea-d'];
      const rank=i=>{const idx=order.indexOf(i.parentElement.dataset.k);return idx<0?100:idx};
      list.sort((a,b)=>rank(a)-rank(b));
    }
    for(const img of list){
      if(flight&&img.parentElement.style.display==='none')continue;
      if(immediate){img.loading='eager';if(!img.complete)img.fetchPriority='auto'}
      else queue(img);
    }
    pump();
  }
  if("IntersectionObserver" in window){
    const edge=Math.ceil(Math.max(640,AV.vh)*(economy?1.35:3.3));
    monitor=new IntersectionObserver(entries=>{
      for(const entry of entries){
        if(!entry.isIntersecting)continue;
        const el=entry.target;
        reveal(el);pictures(el,true);monitor.unobserve(el);
      }
    },{rootMargin:edge+'px 0px'});
    far.forEach(el=>monitor.observe(el));
  }else far.forEach(reveal);
  const prime=()=>{
    if(started)return;
    started=true;
    const flight=document.querySelector('.fly-layer');
    for(const el of document.querySelectorAll('.about,#postpay'))reveal(el);
    if(economy||AV.reduce)return;
    if(flight){
      reveal(flight);pictures(flight);
    }
    const warm=(selector,ms)=>{
      const el=document.querySelector(selector);
      if(!el)return;
      setTimeout(()=>{if(document.hidden){document.addEventListener("visibilitychange",()=>{reveal(el);pictures(el)},{once:true});return}
        reveal(el);pictures(el);
      },ms);
    };
    warm('#works',80);
    if(capped)return;
    warm('#talk',240);
    warm('#featured',300);
    warm('#process',520);
    warm('#results',680);
    warm('#numbers',880);
    warm('#contact',910);
    if(document.fonts){
      setTimeout(()=>{for(const weight of [300,600,700])document.fonts.load(weight+' 16px Onest').catch(()=>{})},160);
    }
  };
  window.addEventListener('av:deck-ready',prime,{once:true});
  return prime
})();
AV.prefetchCards=AV.warm;
AV.onReady(AV.warm);
(()=>{const{H:t,$:e,$$:n,tick:o,fireReady:a}=AV,r=e("#top"),s=e("#hero-pin"),i=e("#hv-stage"),c=e("#hv-track"),l=()=>{t.classList.remove("pre-lock"),window.__lenis&&window.__lenis.start()};if(!r||!s||!i||!c||t.classList.contains("no-pre")||!i.animate)return l(),void a();const d=/[?&]prof\b/.test(location.search)?window.__pre={ev:[],fr:[]}:null,u=t=>{if(d){d.ev.push([t,Math.round(performance.now())]);try{performance.mark("pre:"+t)}catch(t){}}};try{
      if("scrollRestoration" in history){
        const prev=history.scrollRestoration;
        history.scrollRestoration="manual";
        AV.onReady(()=>{try{history.scrollRestoration=prev}catch{}})
      }
    }catch{}
    scrollTo(0,0);const f=()=>document.timeline&&null!=document.timeline.currentTime?document.timeline.currentTime:performance.now(),m=innerWidth<760,p=m?.86:1,h=m?.9:1,v=t.classList.contains("pre-short"),g=v?m?880:960:m?1020:1120,y=m||v?10:14,x=v?2200:6400;let b=[],w=[];const A=[-5,4,-3,5.5,-4.5,2.5,-2,4.5,-5.5,3,-1.5,3.5,-2.5,-1],E=(t,e)=>{const n=A[t%A.length];return"translate3d("+(t=>.9*(37*t%11-5))(t).toFixed(1)+"px,"+((t=>.8*(53*t%9-4))(t)-46*e).toFixed(1)+"px,0) rotate("+(n+(n<0?-7:7)*e).toFixed(2)+"deg) scale("+(1+.16*e).toFixed(3)+")"};let M=null,L=null,T=null,k=null,_=null,S=[],F=[],C=[],V=[],R=0,I=0,q=0,P=!1,D=!1,O=!1,B=!1,H=!1,N=-1,z=null,Y=0,$=!document.fonts,W=!1;document.fonts&&(Promise.all(["400","500","600"].map(t=>document.fonts.load(t+" 16px Onest"))).catch(()=>{}).then(()=>{$=!0}),setTimeout(()=>{$=!0},2400));function waitForFace(slot, image){
  if(!image||image.complete&&image.naturalWidth)return;
  slot.setAttribute("data-waiting","");
  const show=()=>{if(image.naturalWidth)slot.removeAttribute("data-waiting")};
  if(image.decode)image.decode().then(show,show);
  else image.addEventListener("load",show,{once:true});
}
const G=()=>{if(D=!0,u("start"),window.dispatchEvent(new Event("av:deck-ready")),AV.warm&&setTimeout(()=>AV.warm("pre"),v?500:1200),v){R=f()+20,S.forEach((t,e)=>{V.push(0),w[e]=0;const n=t.animate([{transform:E(e,0),opacity:1},{transform:E(e,0),opacity:1}],{duration:1,fill:"both"});t._a=n});return void(L.animate([{opacity:0,transform:"translate3d(0,14px,0) scale(.965)"},{opacity:1,transform:"none"}],{duration:420,easing:"cubic-bezier(.22,.78,.26,1)",fill:"both"}).startTime=R)}(t=>{const e=Math.max(1,t-2),n=Math.max(1,t-1);b=[],w=[];for(let n=0;n<t-1;n++)b.push(Math.round((n<t-2?360*Math.pow(140/360,n/Math.max(1,e-1)):200)*p));for(let e=0;e<t;e++)w.push(Math.round((e<t-1?860*Math.pow(620/860,e/Math.max(1,n-1)):740)*h))})(S.length),R=f()+40;let t=0;S.forEach((e,n)=>{n&&(t+=b[Math.min(n-1,b.length-1)]),V.push(t);const o=e.animate([{transform:E(n,1),opacity:0},{opacity:1,offset:.36},{transform:E(n,0),opacity:1}],{duration:w[n],easing:"cubic-bezier(.22,.78,.26,1)",fill:"both"});o.startTime=R+t,e._a=o});const e=T.animate([{opacity:0,transform:"translate3d(0,8px,0)"},{opacity:1,transform:"none"}],{duration:700,easing:"cubic-bezier(.22,1,.36,1)",fill:"both"});e.startTime=R+80,T._a=e},X=()=>{const t=M.offsetWidth||innerWidth,e=M.offsetHeight||innerHeight,n=C[1]&&C[1].card,o=n?n.getBoundingClientRect():null;let a=o&&o.width>40?1.1*o.width:.16*t;a=Math.max(m?148:170,Math.min(a,m?.46*t:300,.36*e*.75));const r=a/.75,s=t/2,i=e*(m?.43:.45);z={w:a,h:r,cx:s,cy:i};const c=M.style;c.setProperty("--plw",a.toFixed(1)+"px"),c.setProperty("--plh",r.toFixed(1)+"px"),c.setProperty("--plx",(s-a/2).toFixed(1)+"px"),c.setProperty("--ply",(i-r/2).toFixed(1)+"px")};let U=0;addEventListener("resize",()=>{P&&!O&&(cancelAnimationFrame(U),U=requestAnimationFrame(()=>{X(),H=!1}))});const j=()=>{O=!0,u("deal"),!H&&AV.heroMeasure&&AV.heroMeasure();const t=M.getBoundingClientRect(),e=f()+34,n=T.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translate3d(0,10px,0)"}],{duration:320,easing:"cubic-bezier(.4,0,.2,1)",fill:"both"});T._a&&T._a.cancel(),n.startTime=e;const targets=F.map(index=>C[index].card.getBoundingClientRect());let o=0;S.forEach((n,a)=>{const s=targets[a],i=s.left+s.width/2-t.left-z.cx,c=s.top+s.height/2-t.top-z.cy,l=s.width/z.w,d=E(a,0),u="translate3d("+i.toFixed(1)+"px,"+c.toFixed(1)+"px,0) rotate(0deg) scale("+l.toFixed(4)+")",f=(S.length-1-a)*y,m=[{transform:d,opacity:1},{transform:u,opacity:1}];n._a&&n._a.cancel();const p=n.animate(m,{duration:g,delay:f,easing:"cubic-bezier(.46,.04,.2,1)",fill:"both"});p.startTime=e,n._a=p;const h=n.firstChild;if(h){h.animate([{opacity:a?.16:1},{opacity:0}],{duration:.75*g,delay:f,easing:"cubic-bezier(.4,0,.2,1)",fill:"both"}).startTime=e}o=Math.max(o,f+g)}),setTimeout(()=>{AV.heroEnter&&AV.heroEnter(),u("enter")},40),setTimeout(()=>{
      if(B)return;
      const active=S.map(slot=>slot._a).filter(anim=>anim&&anim.playState==="running");
      if(!active.length)return K();
      Promise.all(active.map(anim=>anim.finished.catch(()=>{}))).then(K)
    },o+60)},K=()=>{if(!B){B=!0,u("handoff"),AV.heroDealt&&AV.heroDealt(),requestAnimationFrame(()=>requestAnimationFrame(()=>{M&&M.remove()})),Z(),l(),AV.geoReq&&AV.geoReq(),a();try{sessionStorage.setItem("av-pre","1")}catch(t){}}};setTimeout(()=>{if(!B)try{!O&&AV.heroEnter&&AV.heroEnter(),K(),M&&M.remove()}catch(t){M&&M.parentNode&&M.remove(),l(),a(),AV.heroIntro&&AV.heroIntro()}},1e4);let Q=0;const Z=o(t=>{if(d&&(Q&&d.fr.push([Math.round(t),Math.round(t-Q)]),Q=t),!P){try{(()=>{AV.heroPrep&&AV.heroPrep(),AV.heroWarmGL&&AV.heroWarmGL();const t=[...c.children],e=t.length;C=t.map(t=>({s:t,name:t.dataset.name||"",card:t.querySelector(".hv-card"),ka:t.style.getPropertyValue("--ka"),kb:t.style.getPropertyValue("--kb"),kc:t.style.getPropertyValue("--kc")}));for(let t=1;t<=e>>1;t++)F.push(t),e-t!==t&&F.push(e-t);F.push(0),M=document.createElement("div"),M.className="hv-pl",M.setAttribute("aria-hidden","true"),L=document.createElement("div"),L.className="hv-pl__deck",M.appendChild(L),F.forEach(t=>{const e=C[t],n=document.createElement("span");n.className="hv-pl__c",e.ka&&(n.style.cssText="--ka:"+e.ka+";--kb:"+e.kb+";--kc:"+e.kc);const o=document.createElement("i");o.className="hv-pl__sh",n.appendChild(o);const a=document.createElement("span");a.className="hv-card",a.appendChild(e.card.querySelector(".hv-card__in").cloneNode(true)),waitForFace(n,a.querySelector("img")),n.appendChild(a),L.appendChild(n),S.push(n)}),v&&M.classList.add("is-short"),T=document.createElement("div"),T.className="hv-pl__cap",T.innerHTML='<span class="hv-pl__n"><b>01</b> / '+String(e).padStart(2,"0")+'</span><i class="hv-pl__dv"></i><span class="hv-pl__nm"></span>',M.appendChild(T),k=T.querySelector("b"),_=T.querySelector(".hv-pl__nm"),i.appendChild(M),X();const o=n(".hv-scr__it.is-live img",s).find(t=>t.getAttribute("src")),a=()=>{W=!0};o?o.decode?o.decode().then(a,a):o.complete?a():(o.addEventListener("load",a),o.addEventListener("error",a)):a(),AV.heroWarm&&setTimeout(AV.heroWarm,120),S.slice(0,3).forEach(t=>{const e=t.querySelector("img"),n=()=>{Y++};e&&e.getAttribute("src")?e.decode?e.decode().then(n,n):e.complete?n():(e.addEventListener("load",n),e.addEventListener("error",n)):n()}),I=f(),P=!0,u("built")})()}catch(t){B=!0,M&&M.parentNode&&M.remove(),l(),a(),AV.heroIntro&&AV.heroIntro()}return}if(B)return;if(!D){const t=f();return Y>=3&&!q&&(q=t),void((q&&t-q>48||t-I>(v?300:650))&&G())}const e=f()-R;if(v){if(O)return;if(!H&&$)return H=!0,AV.heroMeasure&&AV.heroMeasure(),void u("measure");const t=!AV.heroGLReady||AV.heroGLReady();return void(e>=440&&($&&W&&t&&H||e>x)&&j())}let o=-1;for(let t=0;t<V.length&&e>=V[t]+.18*w[t];t++)o=t;if(o>=0&&o!==N&&(N=o,k.textContent=String(o+1).padStart(2,"0"),((t,e)=>{if(!e){if(_._cur)_._cur.textContent=t;else{const e=document.createElement("span");e.textContent=t,_.appendChild(e),_._cur=e}return}for(;_.children.length>1;)_.firstChild.remove();const n=document.createElement("span");n.textContent=t,_.appendChild(n);const o={duration:260,easing:"cubic-bezier(.2,.8,.2,1)",fill:"both"},a=_._cur;_._cur=n,n.animate([{transform:"translate3d(0,100%,0)",opacity:0},{transform:"none",opacity:1}],o),a&&(a.animate([{transform:"none",opacity:1},{transform:"translate3d(0,-100%,0)",opacity:0}],o).onfinish=()=>a.remove())})(C[F[o]].name,0===o||o===V.length-1||b[o-1]>=220*p)),O)return;const r=V[V.length-1]+.82*w[V.length-1];if(!H&&$&&e>V[V.length-1]-400)return H=!0,AV.heroMeasure&&AV.heroMeasure(),void u("measure");const m=!AV.heroGLReady||AV.heroGLReady();e>=r&&($&&W&&m&&H||e>x)&&j()})})();const GL=(()=>{const{reduce:t,fine:e,hex:n,clamp:o}=AV,a=/[?&]gl=1/.test(location.search),r=t=>{try{const e=t.getExtension("WEBGL_debug_renderer_info"),n=e?t.getParameter(e.UNMASKED_RENDERER_WEBGL):"";return/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(n))}catch(t){return!1}};function s(t,e,n){let o=null;try{o=t.getContext("webgl",Object.assign({antialias:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:true,powerPreference:"low-power"},n||{}))}catch(t){o=null}if(!o)return null;const a=o.getExtension("KHR_parallel_shader_compile"),s=(t,e)=>{const n=o.createShader(t);return o.shaderSource(n,e),o.compileShader(n),n},i=s(o.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"),c=s(o.FRAGMENT_SHADER,e),l=o.createProgram();o.attachShader(l,i),o.attachShader(l,c),o.bindAttribLocation(l,0,"p"),o.linkProgram(l);const d={},u={gl:o,u:t=>void 0!==d[t]?d[t]:d[t]=o.getUniformLocation(l,t),soft:r(o),ok:null,ready:()=>null!==u.ok?u.ok:a&&!o.getProgramParameter(l,a.COMPLETION_STATUS_KHR)?null:o.getProgramParameter(l,o.LINK_STATUS)?(o.useProgram(l),o.bindBuffer(o.ARRAY_BUFFER,o.createBuffer()),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0),u.ok=!0):(console.warn(o.getShaderInfoLog(c)||o.getProgramInfoLog(l)),u.ok=!1)};return u}return{mono:function(t){const n=s(t,"precision highp float;\nuniform vec2 R;uniform float uYaw;uniform float uPitch;uniform float uRoll;uniform float uY;uniform float uS;\nfloat cap(vec3 p,vec3 a,vec3 b,float r){vec3 pa=p-a,ba=b-a;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);return length(pa-ba*h)-r;}\nvec3 tr(vec3 p){\n  p.y-=uY;\n  float c=cos(uYaw),s=sin(uYaw);p.xz=mat2(c,-s,s,c)*p.xz;\n  c=cos(uPitch);s=sin(uPitch);p.yz=mat2(c,-s,s,c)*p.yz;\n  c=cos(uRoll);s=sin(uRoll);p.xy=mat2(c,-s,s,c)*p.xy;\n  return p/uS;\n}\nfloat localSDF(vec3 p){\n  const float r=.138;\n  float d=min(cap(p,vec3(-.9,-.9,0.),vec3(0.,.9,0.),r),cap(p,vec3(0.,.9,0.),vec3(.9,-.9,0.),r));\n  d=min(d,min(cap(p,vec3(-.425,-.025,0.),vec3(0.,-.7,0.),r),cap(p,vec3(0.,-.7,0.),vec3(.425,-.025,0.),r)));\n  return d*uS;\n}\nfloat map(vec3 q){return localSDF(tr(q));}vec3 nrm(vec3 p){vec2 e=vec2(.0012,-.0012);return normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));}\nvec3 env(vec3 d){\n  float y=d.y;\n  vec3 c=mix(vec3(.04,.03,.14),vec3(.16,.12,.64),smoothstep(-1.,-.5,y));\n  c=mix(c,vec3(.78,.81,.9),smoothstep(-.4,-.14,y));\n  c=mix(c,vec3(1.,1.,1.03),smoothstep(.38,.92,y));\n  c*=1.-.62*exp(-pow((y+.31)*9.,2.));\n  c+=vec3(1.)*smoothstep(.86,.97,dot(d,normalize(vec3(-.85,.35,.35))))*1.5;\n  c+=vec3(.92,.95,1.)*smoothstep(.9,.985,dot(d,normalize(vec3(.9,.1,.45))))*1.2;\n  c+=vec3(1.)*smoothstep(.95,.997,dot(d,normalize(vec3(-.2,.35,1.))))*.9;\n  return c;\n}\nvoid main(){\n  vec2 uv=(gl_FragCoord.xy-.5*R)/min(R.x,R.y);\n  vec3 ro=vec3(0.,0.,3.7),rd=normalize(vec3(uv,-1.75));\n  vec3 oc=ro-vec3(0.,uY,0.);float b=dot(oc,rd),cc=dot(oc,oc)-1.44*1.44*uS*uS,h=b*b-cc;\n  if(h<0.){gl_FragColor=vec4(0.);return;}\n  float farT=-b+sqrt(h),t=max(0.,-b-sqrt(h)),md=1e9,tm=t;bool hit=false;\n  vec3 origin=tr(ro),ray=tr(ro+rd)-origin;for(int i=0;i<80;i++){float d=localSDF(origin+ray*t);\n    if(d<md){md=d;tm=t;}\n    if(d<.0007){hit=true;break;}\n    t+=d*.9;if(t>farT)break;\n  }\n  float px=1.6/min(R.x,R.y);\n  float a=hit?1.:1.-smoothstep(0.,px*1.4,md);\n  if(a<.003){gl_FragColor=vec4(0.);return;}\n  vec3 p=ro+rd*(hit?t:tm);\n  vec3 n=nrm(p),v=-rd,rf=reflect(rd,n);\n  vec3 col=env(rf);\n  float fr=pow(1.-clamp(dot(n,v),0.,1.),5.);\n  col=mix(col*.9,col+.12,fr);\n  col+=vec3(.46,.42,1.)*pow(1.-abs(dot(n,v)),6.)*.35;\n  col*=vec3(.96,.96,1.06);\n  col=col/(1.+col*.18);\n  gl_FragColor=vec4(col*a,a);\n}",{alpha:!0,premultipliedAlpha:!0,antialias:!1});if(!n||n.soft&&!a)return null;const{gl:o,u:r}=n;let i=0,c=0,l=!1;t.addEventListener("webglcontextlost",e=>{e.preventDefault(),l=!0,t.classList.remove("is-on")});const d={yaw:0,pitch:.12,roll:0,y:0,s:1,k:e?1.5:1.15},u=()=>{const e=t.getBoundingClientRect(),n=Math.min(devicePixelRatio||1,d.k),a=Math.max(2,Math.round(e.width*n)),r=Math.max(2,Math.round(e.height*n));a===i&&r===c||(i=a,c=r,t.width=i,t.height=c,o.viewport(0,0,i,c))};return u(),"ResizeObserver"in window&&new ResizeObserver(u).observe(t),{st:d,size:u,draw:()=>{if(l)return;const e=n.ready();e?(o.clearColor(0,0,0,0),o.clear(o.COLOR_BUFFER_BIT),o.uniform2f(r("R"),i,c),o.uniform1f(r("uYaw"),d.yaw),o.uniform1f(r("uPitch"),d.pitch),o.uniform1f(r("uRoll"),d.roll),o.uniform1f(r("uY"),d.y),o.uniform1f(r("uS"),d.s),o.drawArrays(o.TRIANGLES,0,3),t.classList.contains("is-on")||t.classList.add("is-on")):!1===e&&(l=!0)},soft:n.soft,get lost(){return l}}},hex:n}})();(()=>{const{H:t,$:e,$$:n,SY:o,tick:a,geo:r,docTop:s}=AV,i=e("#nav");if(!i)return;const c=e(".dock",i),l=n("#nav-links a"),d=e(".dock__bar",i),u=e("#nav-links"),f=l.map(t=>{const e=t.getAttribute("href")||"";return{a:t,el:"#"===e[0]&&e.length>1?document.getElementById(e.slice(1)):null}}).filter(t=>t.el);let m=[],p=null,h="dark",v=-1,g=0,y=0,x=0,b=!0,w=0;const A=e("#top"),E=t=>{const e=t.closest("[data-under]");return e?Math.max(0,-parseFloat(getComputedStyle(e).marginTop)||0):0};r(()=>{if(m=f.map(t=>{const e=(t=>{const e=t.dataset.navFrom&&document.getElementById(t.dataset.navFrom);return e&&e.getClientRects().length?e:t})(t.el);return s(e)+E(e)}),A){const t=A.nextElementSibling;x=t&&t.classList.contains("hv-next")?s(t):s(A)+A.offsetHeight}b=!0,v=-1});const M=t=>{if(innerWidth<900)return;t&&t.offsetWidth&&"none"!==getComputedStyle(t).display?(d.style.opacity=1,d.style.width=t.offsetWidth+"px",d.style.transform="translateX("+t.offsetLeft+"px)"):d.style.opacity=0};l.forEach(t=>t.addEventListener("mouseenter",()=>M(t))),u.addEventListener("mouseleave",()=>M(p)),addEventListener("resize",()=>M(p),{passive:!0}),document.fonts&&document.fonts.ready.then(()=>M(p));let L=[],T=0;r(()=>{L=n("[data-nav]").filter(t=>t.getClientRects().length).map(t=>{let e=t;for(;e&&e!==document.body&&/sticky|absolute|fixed/.test(getComputedStyle(e).position);)e=e.parentElement;return[s(e||t)+E(t),t.dataset.nav]}).sort((t,e)=>t[0]-e[0]);const t=c.getBoundingClientRect();T=Math.min(t.top+t.height/2,AV.vh-44)});let k=null;const _=e=>{e!==k&&(k=e,t.classList.toggle("dock-off",!e),e?i.removeAttribute("inert"):i.setAttribute("inert",""))};A||_(!0),AV.onReady(()=>[700,1500].forEach(t=>setTimeout(()=>{v=-1,b=!0},t))),a(e=>{if(t.classList.contains("pre-lock"))return;const n=o(),a=AV.vw,r=AV.vh,s=!(n===v&&a===g&&r===y);if(s&&(v=n,g=a,y=r,b=!0),b){b=!1,w=e;const t=(t=>{let e="light";for(const n of L){if(!(n[0]<=t+T))break;e=n[1]}return e})(n);t!==h&&(h=t,i.dataset.theme=t)}if(!s)return;if(A){const t=x-n;_(k?t<.58*r:t<.5*r)}const c=n+.45*r;let d=null,u=-1;var E;m.forEach((t,e)=>{t<=c&&t>u&&(u=t,d=f[e].a)}),n<.5*r&&(d=null),(E=d)!==p&&(p=E,l.forEach(t=>{const e=t===E;t.classList.toggle("is-active",e),e?t.setAttribute("aria-current","location"):t.removeAttribute("aria-current")}),M(E))})})(),(()=>{const{$:t,$$:e,H:n,reduce:o}=AV,a=t(".dock__menu"),r=t("#mnav");if(!a||!r)return;const s=t(".mnav__panel",r),i=e(".mnav__links a",r),c="Open menu",l="Close menu";[...i,t(".mnav__all",r),t(".mnav__foot",r)].forEach((t,e)=>{t&&t.style.setProperty("--k",e)}),a.setAttribute("aria-label",c);let d=!1,u=0;const f=(e,f)=>{if(e!==d)if(d=e,clearTimeout(u),a.setAttribute("aria-expanded",String(e)),a.setAttribute("aria-label",e?l:c),n.classList.toggle("mnav-open",e),e){const e=t("#nav-links a.is-active");i.forEach(t=>t.classList.toggle("is-active",!!e&&t.getAttribute("href")===e.getAttribute("href"))),r.hidden=!1,requestAnimationFrame(()=>requestAnimationFrame(()=>r.classList.add("is-open"))),u=setTimeout(()=>(i[0]||s).focus({preventScroll:!0}),o?0:140)}else r.classList.remove("is-open"),u=setTimeout(()=>{r.hidden=!0},o?160:230),f&&a.focus({preventScroll:!0})};a.addEventListener("click",()=>f(!d,!1)),r.addEventListener("click",t=>{t.target.closest("[data-mclose]")&&f(!1,!1)}),addEventListener("keydown",t=>{if(!d)return;if("Escape"===t.key)return t.preventDefault(),void f(!1,!0);if("Tab"!==t.key)return;const n=[a,...e("a[href],button",s)].filter(t=>null!==t.offsetParent),o=n.indexOf(document.activeElement);t.shiftKey&&o<=0?(t.preventDefault(),n[n.length-1].focus()):t.shiftKey||o!==n.length-1||(t.preventDefault(),n[0].focus())});const m=matchMedia("(min-width:900px)"),p=()=>{m.matches&&f(!1,!1)};m.addEventListener?m.addEventListener("change",p):m.addListener(p),new MutationObserver(()=>{n.classList.contains("dock-off")&&f(!1,!1)}).observe(n,{attributes:!0,attributeFilter:["class"]})})(),(()=>{const{H:t,$:e,$$:n,reduce:o,onReady:a}=AV,r=AV.lenis,s=document,i=e("#top.hv");if(!i)return;const c=t=>s.getElementById(t),l=c("hero-pin"),d=c("hv-fg"),u=c("hv-veil"),f=c("hv-stage"),m=[c("hv-stage-in"),c("hv-stage-in-d")],p=c("hv-track"),h=c("hv-dev"),v=c("hv-st-d"),g=c("hv-st-m"),y=c("hv-text"),tail=c("hv-tail"),x=c("hv-lead"),b=c("hv-cta"),A=c("hv-bga"),E=c("hv-bgb"),M=c("hv-bgcss"),L=c("hv-sbar"),T=c("hv-ptime"),k=c("hv-cap"),_=c("hv-cap-a"),S=c("hv-cap-b"),F=e(".hv-hbar",i),C=c("hv-dock"),V=[...p.children],R=V.length,I=[...v.children],q=[...g.children],P=n(".hv-wi",y),D=c("hv-now"),O=c("hv-now-im"),B=c("hv-now-n"),H=c("hv-now-t"),N=c("hv-idx"),z=c("hv-live"),Y=c("hv-ring"),$=Y.querySelector(".hv-rb__h--r i"),W=Y.querySelector(".hv-rb__h--l i"),G=c("hv-seg"),X=c("hv-seg-th"),U=n(".hv-seg__b",G),j=matchMedia("(min-width:1000px)"),K=matchMedia("(max-width:759px)"),Q=matchMedia("(pointer:coarse)");let Z={};try{Z=JSON.parse(i.dataset.l||"{}")}catch(t){}const J=decodeURIComponent(location.pathname.split("/").pop()||""),tt=V.map(t=>{const e=t.dataset;return{key:e.key,name:e.name,tag:e.tag,meta:e.meta,st:e.st,top:e.top,p1:e.p1,p2:e.p2,href:(n=t.querySelector("a").getAttribute("href"),0===n.indexOf("case.html?p=")&&J&&n.indexOf("&from=")<0?n+"&from="+encodeURIComponent(J):n),img:e.img||t.querySelector("img").getAttribute("src")};var n}),et=t=>t<0?0:t>1?1:t,nt=(t,e,n)=>(n=et((n-t)/(e-t)))*n*(3-2*n),ot=t=>(t%R+R)%R,at=(t,e,n,o)=>{const a=(t,e)=>1-3*e+3*t,r=(t,e)=>3*e-6*t,s=t=>3*t,i=e=>((a(t,n)*e+r(t,n))*e+s(t))*e,c=e=>3*a(t,n)*e*e+2*r(t,n)*e+s(t);return t=>{if(t<=0)return 0;if(t>=1)return 1;let n=t;for(let e=0;e<7;e++){const e=c(n);if(Math.abs(e)<1e-6)break;n-=(i(n)-t)/e,n=n<0?0:n>1?1:n}return(t=>((a(e,o)*t+r(e,o))*t+s(e))*t)(n)}},rt=at(.65,.05,.25,1),st=at(.76,0,.24,1),it=at(.38,.12,.17,1),ct=!o&&!!f.animate,lt=()=>s.timeline&&null!=s.timeline.currentTime?s.timeline.currentTime:performance.now(),dt=(t,e,n)=>{t["_s"+e]!==n&&(t["_s"+e]=n,t.style[e]=n)},ut=()=>r?r.scroll:scrollY,ft={mode:j.matches?"desk":"phone",userDev:!1,r:1,s:1,slot:0,cw:0,ch:0,fy:0,sb:0,ctlh:0,extra:0,ex:{desk:0,phone:0},travel:0,T:0,vh:1,LA:0,LS:0,navB:0,stageTop:0,pinW:1,pinH:1,H:{},HW:{},C:{},CH:{},rect:{},capy:{},e:0,away:!1,moving:!1,cover:!1,st:"",top:0,wiH:[],lastPs:-1,c:0,dtop:{},ctaK:-1};let mt=0,pt=0,ht=-1,vt=null,gt=null,yt=0;let xt=null;const bt={hover:!1,focus:!1,hidden:!1,off:!1,scroll:!1,pre:t.classList.contains("pre-lock"),offHero:!1};let wt=0;const At={p:0,ps:0,raf:0,lt:0},Et=t=>(t&&!t.getAttribute("src")&&t.dataset.src&&(t.src=t.dataset.src),t),Mt=(()=>{const e=c("hv-gl");let n=null,a=2,r=2,l=0,d=!1,u=0,f=0,m=null,p=!1;const h={},v=performance.now(),g={mx:.5,my:.3,tmx:.5,tmy:.3,on:0,ton:0,focus:0,dev:[.5,.62],ds:[.3,.3],tds:[.3,.3],A0:[1,1,1],B0:[1,1,1],A1:[1,1,1],B1:[1,1,1],rt0:0},y={on:!1,hold:t.classList.contains("pre-lock"),ready:!1},x=t=>(t=String(t).replace("#",""),[parseInt(t.substr(0,2),16)/255,parseInt(t.substr(2,2),16)/255,parseInt(t.substr(4,2),16)/255]),b=(t,e,n)=>[t[0]+(e[0]-t[0])*n,t[1]+(e[1]-t[1])*n,t[2]+(e[2]-t[2])*n],w=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uMouseOn;
uniform vec3 uA0;uniform vec3 uB0;uniform vec3 uA1;uniform vec3 uB1;uniform float uR;
uniform vec2 uDev;uniform vec2 uDS;uniform float uFocus;

// Smooth, low-frequency pigment. Fine grain is painted once at display resolution.
float hash21(vec2 p) {
  vec3 v = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973));
  v += dot(v, v.yzx + 33.33);
  return fract((v.x + v.y) * v.z);
}
float valueNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash21(i), hash21(i+vec2(1.,0.)), u.x),
             mix(hash21(i+vec2(0.,1.)), hash21(i+1.), u.x), u.y);
}
float cloud(vec2 p) {
  float sum = 0., amp = .55;
  for (int i=0; i<4; i++) {
    sum += amp*valueNoise(p);
    p = mat2(1.6,1.2,-1.2,1.6)*p + vec2(1.7,9.2);
    amp *= .47;
  }
  return sum;
}
float bell(float x) { return exp(-x*x); }
void main() {
  vec2 uv = gl_FragCoord.xy / uRes;
  uv.y = 1. - uv.y;
  float aspect = uRes.x / uRes.y;
  float mobile = 1. - smoothstep(.7,1.45,aspect);
  vec2 axis = vec2(aspect,1.);
  vec2 mouse = (uv - uMouse)*axis;
  float touch = uMouseOn*exp(-dot(mouse,mouse)*5.);
  vec2 p = (uv - .5)*vec2(clamp(aspect,.9,2.1),1.) + .13*touch*mouse;
  p.y += .045*uFocus;
  float t = uTime*.024;
  vec2 flow = vec2(cloud(p*1.72 + vec2(2.2,t)), cloud(p*1.49 + vec2(-t,5.1))) - .5;
  vec2 warp = p + .51*flow;
  float ink = cloud(warp*2.7 + vec2(.36*t,3.8));
  float mist = cloud(warp*4.1 + vec2(7.5,-.4*t));

  // The change spreads out of the selected screen. Normalise for portrait layouts.
  vec2 toScreen = uv - uDev;
  float radius = length(toScreen * vec2(min(1.7,aspect),1.));
  float phase = smoothstep(.12,1.8,uR - .92*radius + .12*flow.x);
  vec3 a = mix(uA0,uA1,phase);
  vec3 b = mix(uB0,uB1,phase);
  float side = smoothstep(.21,.82,uv.x + .21*flow.x);
  vec3 dye = mix(a,b,side);
  vec3 paper = vec3(.994,.990,.982);

  // Broad washes and narrow satin highlights follow the same warped contours.
  float edge = 2.*abs(uv.x - .5);
  float y = uv.y + .25*flow.y;
  // Let the shape of the highlights change smoothly with the palette too.
  float bias = dot(a - b,vec3(-.26,.15,.28));
  float curve = edge + .30*flow.x - .39*pow(abs(y-.27),1.45);
  float margin = smoothstep(.27+.20*mobile,1.02,curve);
  float crest = bell((y - .145 - .14*side + .22*bias)*4.3);
  float low = bell((y - .9 + .09*side)*4.);
  float pool = smoothstep(.23,.72,.68*ink + .32*mist);
  float ripple = curve + .37*(mist-.5) + .18*(ink-.5)
               - 1.65*(y-.13)*(y-.13) + .27*side*y + .21*bias;
  float sheen = bell((ripple-.70)*11.)*.48 + bell((ripple-.765)*33.)*.24;
  float glint = bell((ripple-.94)*19.)*bell((y-.11-.12*side)*6.);
  sheen += glint*.54;
  float strength = margin*(.24 + .71*crest + .38*low)*(.43 + .74*pool);
  strength += .095*bell(y*7.)*(.46+pool);
  strength *= 1.-.77*mobile*bell((uv.y-.215)*10.);
  vec3 silk = mix(dye, paper, .66*smoothstep(.55,.83,mist));
  silk = mix(silk, vec3(1.,.992,.98), sheen);
  vec3 col = mix(paper, silk, min(.88,strength));
  vec2 device = toScreen/max(uDS,vec2(.001));
  float halo = exp(-dot(device,device)*.87);
  col = mix(col, mix(a,b,smoothstep(.3,.7,uv.x)), halo*(.24+.075*uFocus));
  gl_FragColor = vec4(col,1.);
}`,A=(t,e)=>{const o=n.createShader(t);return n.shaderSource(o,e),n.compileShader(o),o},E=(t,o)=>{if(!n.getProgramParameter(m,n.LINK_STATUS))return console.warn(n.getShaderInfoLog(t)||"",n.getShaderInfoLog(o)||"",n.getProgramInfoLog(m)||""),void(n=null);n.useProgram(m);const a=n.createBuffer();n.bindBuffer(n.ARRAY_BUFFER,a),n.bufferData(n.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),n.STATIC_DRAW);const r=n.getAttribLocation(m,"p");n.enableVertexAttribArray(r),n.vertexAttribPointer(r,2,n.FLOAT,!1,0,0),["uRes","uTime","uMouse","uMouseOn","uA0","uB0","uA1","uB1","uR","uDev","uDS","uFocus"].forEach(t=>{h[t]=n.getUniformLocation(m,t)}),e.addEventListener("webglcontextlost",t=>{t.preventDefault(),y.on=!1,i.classList.remove("gl-on"),k(),ht>=0&&Zt(tt[ht])}),y.ready=!0,y.on=!0,ht>=0&&y.pal(tt[ht].p1,tt[ht].p2,!0),y.layout(),i.classList.add("gl-on"),!bt.offHero&&!s.hidden&&ft.c<.985&&T()},M=t=>{const e=Math.min(.06,Math.max(.001,(t-u)/1e3));u=t;const o=1-Math.exp(-e/.45);g.mx+=(g.tmx-g.mx)*o,g.my+=(g.tmy-g.my)*o,g.on+=(g.ton-g.on)*(1-Math.exp(-e/.6));const s=1-Math.exp(-e/.25);g.ds[0]+=(g.tds[0]-g.ds[0])*s,g.ds[1]+=(g.tds[1]-g.ds[1])*s;let i=9;if(g.rt0){const e=Math.min(1,(t-g.rt0)/1600);i=2.9*(1-Math.pow(1-e,3)),e>=1&&(g.A0=g.A1,g.B0=g.B1,g.rt0=0,i=9)}n.uniform2f(h.uRes,a,r),n.uniform1f(h.uTime,(t-v)/1e3),n.uniform2f(h.uMouse,g.mx,g.my),n.uniform1f(h.uMouseOn,g.on),n.uniform3fv(h.uA0,g.A0),n.uniform3fv(h.uB0,g.B0),n.uniform3fv(h.uA1,g.A1),n.uniform3fv(h.uB1,g.B1),n.uniform1f(h.uR,i),n.uniform2fv(h.uDev,g.dev),n.uniform2fv(h.uDS,g.ds),n.uniform1f(h.uFocus,g.focus),n.drawArrays(n.TRIANGLES,0,3)},L=t=>{d&&(t-f>=31&&(M(t),f=t),l=requestAnimationFrame(L))},T=()=>{!y.on||d||y.hold||(d=!0,u=performance.now(),l=requestAnimationFrame(L))},k=()=>{d=!1,cancelAnimationFrame(l)};return y.init=()=>{if(p)return;if(p=!0,o||!e)return;try{n=e.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,premultipliedAlpha:!1,failIfMajorPerformanceCaveat:true,powerPreference:"low-power"})}catch(t){n=null}if(!n)return;const t=/[?&]gl=force/.test(location.search),a=n.getExtension("WEBGL_debug_renderer_info"),r=a?String(n.getParameter(a.UNMASKED_RENDERER_WEBGL)):"";if(!t&&/swiftshader|llvmpipe|software|basic render|softpipe/i.test(r))return void(n=null);const s=n.getExtension("KHR_parallel_shader_compile"),i=A(n.VERTEX_SHADER,"attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}"),c=A(n.FRAGMENT_SHADER,w);m=n.createProgram(),n.attachShader(m,i),n.attachShader(m,c),n.linkProgram(m);const l=()=>{n&&(n.getProgramParameter(m,s.COMPLETION_STATUS_KHR)?E(i,c):setTimeout(l,24))};s?setTimeout(l,24):E(i,c)},y.pending=()=>!!n&&!y.ready,y.release=()=>{y.hold=!1,y.on&&!bt.offHero&&!s.hidden&&ft.c<.985&&T()},y.layout=()=>{if(!y.on)return;const t=K.matches?.5:.4,o=Math.max(2,Math.round(ft.pinW*t)),s=Math.max(2,Math.round(ft.pinH*t));o===a&&s===r||(a=o,r=s,e.width=a,e.height=r,n.viewport(0,0,a,r)),d||M(performance.now())},y.pal=(t,e,n)=>{const o=x(t),a=x(e);if(n)return g.A0=o,g.A1=o,g.B0=a,g.B1=a,void(g.rt0=0);if(g.rt0){const t=1-Math.pow(1-Math.min(1,(performance.now()-g.rt0)/1600),3);g.A0=b(g.A0,g.A1,t),g.B0=b(g.B0,g.B1,t)}else g.A0=g.A1,g.B0=g.B1;g.A1=o,g.B1=a,g.rt0=performance.now()},y.mouse=(t,e,n)=>{g.tmx=t,g.tmy=e,g.ton=n?1:0},y.dev=(t,e,n,o,a)=>{g.dev[0]=t,g.dev[1]=e,g.tds[0]=n,g.tds[1]=o,g.focus=a},y.vis=t=>{t?T():k()},y})(),Lt=(t,e)=>f.style.setProperty(t,e),Tt=t=>t.toFixed(2)+"px",kt=.014;function _t(){const t=innerWidth,e=f.offsetWidth,n=f.offsetHeight,o=getComputedStyle(f),a=parseFloat(getComputedStyle(C).bottom)||parseFloat(o.getPropertyValue("--sb"))||20,r=parseFloat(o.getPropertyValue("--ctlh"))||0,s=j.matches,c=K.matches,d=n-a-r,u=f.offsetTop,m=u+d,p=F.offsetTop+F.offsetHeight,v=getComputedStyle(y),g=y.offsetHeight-(parseFloat(v.paddingTop)||0),minGap=Math.min(32,Math.max(8,n*.032));
/* On wide screens the two tool groups flank the CTA. On compact screens
   they have a separate row. Measure real text, including localized wraps. */
const tailBottom = n-a-(o.getPropertyValue("--stack-tools").trim()==="1" ? r : 0);
const tailTop = tailBottom-tail.offsetHeight;
const free = tailTop-p-g;
tail.style.top = (tailTop-y.offsetTop)+"px";
let w=c?86:Math.round(Math.max(92,Math.min(118,.12*innerHeight)));const A=c?1.2:1.28;if(c&&_){const t=parseFloat(getComputedStyle(_).rowGap)||12;let e=0;for(const t of _.children)e+=t.offsetHeight;w=Math.max(w,Math.ceil(e+t*Math.max(0,_.children.length-1)))}const E=.57475,M=.67875,L=Math.max(160,m-(p+w+(c?38:56))),T=Math.max(64,Math.min(free-3*minGap,n*(s?.35:.4)));let k,S,V,R,I;s?(k=Math.min(L/M,.64*e,1500),S=k*M,I=Math.min(k/A,T/M,.5*e)/k,R=S,V=R/2.1):(V=Math.min(L/2.1,e*(c?.56:.62),380),R=2.1*V,I=Math.min(V/A,T/2.1,.5*e)/V,k=Math.min(.94*e,L/M),S=k*M),I=Math.min(.88,Math.max(.12,I)),ft.r=I;
/* Translate both gallery layers together and release the offset on zoom.
   The original pivot, caption and full-size device coordinates stay fixed. */
const rowHeight = (s?S:R)*I;
const air = Math.max(0, free-rowHeight);
const gapAbove = Math.round(air*.38);
l.style.setProperty("--tpad",gapAbove+"px");
ft.lift = m-tailTop+air*.29;
Lt("--case-offset", Tt(r+ft.lift+rowHeight*.5));
const q=k*kt,D=k*E,O=(e-k)/2,B=Math.max(1/I,.0032*k),H=.018*k,N=s?0:Math.max(0,(R-S)/2),z=d-S-N,Y=O+q,$=z+q,W=k-2*q,G=9*W/16,X=Math.max(1.5,H-q),U=(e-V)/2,Q=d-R,Z=Math.max(2/I,.011*V),J=.028*V,tt=.165*V,et=U+Z+J,nt=Q+Z+J,ot=V-2*(Z+J),at=R-2*(Z+J),rt=Math.max(2,tt-Z-J),st=.15*ot,it=Math.min(Y,et),ct=Math.min($,nt),dt=Math.max(Y+W,et+ot),ut=Math.max($+G,nt+at),mt=(t,e,n,o,a)=>"inset("+Tt(e-ct)+" "+Tt(dt-t-n)+" "+Tt(ut-e-o)+" "+Tt(t-it)+" round "+Tt(a)+")",pt=Math.round(s?.84*S:.7*R),yt=Math.round(.75*pt);
ft.thumbLift = ((s?S:R)-pt)*.5;
/* Compute these once for the viewport. No per-card size thresholds on settle. */
const badgeText = t <= 385 ? Math.max(9, Math.min(10, e*.028)) : Math.max(9.75, Math.min(11.25, yt*I*.053));
ft.badgeSize = Math.min(18, badgeText / I);
Lt("--label-ratio", Math.min(.076, 25/yt).toFixed(7));
const wt=Math.max(6,Math.min(12,.007*t))/I,Et=wt*1.25;ft.ex.desk=k/2+Et-wt-yt/2,ft.ex.phone=V/2+Et-wt-yt/2,ft.slot=yt+wt,ft.cw=yt,ft.ch=pt,ft.fy=d,ft.sb=a,ft.ctlh=r,c&&(ft.ex.desk=Math.max(ft.ex.desk,e/(2*I)+yt/2+28/I-ft.slot)),Lt("--tmt",Tt(Math.max(0,d-pt-ft.thumbLift-Math.max(0,ft.lift)-Math.max(28,.08*yt)))),Lt("--r",I.toFixed(4)),Lt("--fy",Tt(d)),Lt("--ch",pt+"px"),Lt("--cw",yt+"px"),Lt("--slot",Tt(yt+wt)),Lt("--mw",Tt(k)),Lt("--mh",Tt(S)),Lt("--mfh",Tt(D)),Lt("--mx",Tt(O)),Lt("--my",Tt(z)),Lt("--mb",Tt(q)),Lt("--me",Tt(B)),Lt("--mr",Tt(H)),Lt("--fym",Tt(d-N)),Lt("--pw",Tt(V)),Lt("--phh",Tt(R)),Lt("--px",Tt(U)),Lt("--py",Tt(Q)),Lt("--prim",Tt(Z)),Lt("--pbz",Tt(J)),Lt("--prr",Tt(tt)),Lt("--ux",Tt(it)),Lt("--uy",Tt(ct)),Lt("--uw",Tt(dt-it)),Lt("--uh",Tt(ut-ct)),Lt("--dsx",Tt(Y-it)),Lt("--dsy",Tt($-ct)),Lt("--dsw",Tt(W)),Lt("--dsh",Tt(G)),Lt("--psx",Tt(et-it)),Lt("--psy",Tt(nt-ct)),Lt("--psw",Tt(ot)),Lt("--psh",Tt(at)),Lt("--sbh",Tt(st)),Lt("--clip-d",mt(Y,$,W,G,X)),Lt("--clip-p",mt(et,nt,ot,at,rt)),ft.rect.desk={x:Y-it,y:$-ct,w:W,h:G,r:X,tco:z+D/2},ft.rect.phone={x:et-it,y:nt-ct,w:ot,h:at,r:rt,tco:Q+R/2},ft.dtop.desk=z,ft.dtop.phone=Q,ft.H.desk=S,ft.H.phone=R,ft.HW.desk=k,ft.HW.phone=V,ft.C.desk=z+D/2,ft.C.phone=Q+R/2,ft.CH.desk=D,ft.CH.phone=R,ft.capy.desk=p+Math.max(6,(u+z-p-w)/2),ft.capy.phone=p+Math.max(6,(u+Q-p-w)/2),l.style.setProperty("--caph",w+"px");const _t=s?"desk":"phone";ft.userDev||_t===ft.mode||(ft.mode=_t,h.classList.add("no-tr"),Ft(),requestAnimationFrame(()=>requestAnimationFrame(()=>{Xe&&h.classList.remove("no-tr")})),ht>=0&&Qt(ht)),St(),ft.navB=p,ft.stageTop=u,ft.pinW=l.offsetWidth,ft.pinH=l.offsetHeight,ft.vh=ft.pinH,ft.travel=Math.max(0,i.offsetHeight-l.offsetHeight),ft.T=Math.max(0,ft.travel-ft.vh),ft.LA=ft.T/3,ft.LS=(ft.T-ft.LA)/2,ft.top=i.getBoundingClientRect().top+scrollY,ft.wiH=P.map(t=>t.offsetHeight),Ht();const Vt=lt();Wt(Vt),Xt(),gt||(ft.extra=ft.ex[ft.mode]),Yt(),(vt||gt)&&jt(Vt),Ct(),Mt.layout(),ge.anim||(he(),ft.st="",ft.lastPs=-1,At.p=re(scrollY),At.raf||(At.ps=At.p),me(At.ps))}function St(){const t=ft.rect[ft.mode];t&&(Lt("--ax",Tt(t.x)),Lt("--ay",Tt(t.y)),Lt("--aw",Tt(t.w)),Lt("--ah",Tt(t.h)),Lt("--ar",Tt(t.r)),Lt("--tco",Tt(t.tco)),l.style.setProperty("--capy",Tt(ft.capy[ft.mode])))}function Ft(){h.classList.toggle("is-desk","desk"===ft.mode),h.classList.toggle("is-phone","phone"===ft.mode),U.forEach(t=>t.setAttribute("aria-pressed",t.dataset.dev===ft.mode?"true":"false")),Ct()}function Ct(){const t=G.querySelector('[aria-pressed="true"]');t&&(X.style.width=t.offsetWidth+"px",X.style.transform="translate3d("+t.offsetLeft+"px,0,0)")}const Vt=at(.5,0,.22,1),Rt=.17,It=.034,qt=.022,Pt=x.querySelector(".hv__lead"),Dt=Pt?Pt.innerHTML:"";let Ot="",Bt=[];function Ht(){!function(){if(!Pt)return;const t=Pt.offsetWidth+"|"+getComputedStyle(Pt).fontSize+"|"+(s.fonts?s.fonts.status:"");if(t===Ot&&Pt.querySelector(".hv-ln"))return;Ot=t,Pt.innerHTML=Dt;const e=Pt.textContent.split(/ +/).filter(Boolean);Pt.textContent="";const n=e.map((t,n)=>{const o=s.createElement("span");return o.textContent=t,Pt.appendChild(o),n<e.length-1&&Pt.appendChild(s.createTextNode(" ")),o}),o=[];let a=null;n.forEach(t=>{const e=t.offsetTop;(null===a||Math.abs(e-a)>3)&&(o.push([]),a=e),o[o.length-1].push(t.textContent)}),Pt.textContent="",o.forEach(t=>{const e=s.createElement("span"),n=s.createElement("span");e.className="hv-ln",n.className="hv-mi",n.textContent=t.join(" "),e.appendChild(n),Pt.appendChild(e)})}();const t=t=>{let e=0,n=t;for(;n&&n!==y;)e+=n.offsetTop,n=n.offsetParent;return e},e=y.offsetTop,n=[],o=(o,a)=>{const r=o.map(n=>({el:n,b:e+t(n)+n.offsetHeight,d:a(n)}));r.length&&n.push({its:r,b:Math.max(...r.map(t=>t.b))})},a=[];P.forEach((e,n)=>{const o=t(e);(a.find(t=>Math.abs(t.t-o)<4)||(a[a.length]={t:o,ws:[]})).ws.push(n)}),a.forEach(t=>o(t.ws.map(t=>P[t]),t=>1.18*t.offsetHeight)),Pt&&[...Pt.querySelectorAll(".hv-ln > .hv-mi")].forEach(t=>o([t],t=>1.08*t.offsetHeight+4));const r=[...b.querySelectorAll(".hv-mk > .hv-mi")];o(r,t=>t.offsetHeight+44);const i=ft.dtop[ft.mode],c=t=>ft.r+(1-ft.r)*it(et((t-.02)/.98));n.sort((t,e)=>e.b-t.b);let l=.2;n.forEach((t,e)=>{t.h=(t=>{for(let e=0;e<=1;e+=.005)if(ft.stageTop+ft.fy+(i-ft.fy)*c(e)-introLift(c(e))<=t+10)return e-.02;return 1})(t.b),l=Math.min(l,t.h-e*It)}),l=Math.max(.06,l);const d=Math.min(It,Math.max(.018,(.335-l)/Math.max(1,n.length-1)));Bt=[],n.forEach((t,e)=>{const n=l+e*d,o=Math.max(0,n-Rt),a=t.its.length,r=Math.max(.06,n-o-(a-1)*qt);t.its.forEach((t,e)=>{t.s=o+e*qt,t.e=t.s+r,Bt.push(t)})}),ft.ctaK=Bt.findIndex(t=>t.el===r[0]),Bt.forEach(t=>{t.el._stransform=void 0})}
/* Keep the name above the visible corner of a clipped cover. Retain the
   fractional intersection so the inset does not snap to whole percentages. */
if ("IntersectionObserver" in window) {
  const edges = new IntersectionObserver(entries => {
    for (const {target, boundingClientRect: box, intersectionRect: part} of entries) {
      if(bt.offHero)return;
      const shown = box.width && part.width / box.width;
      const key=Math.round(part.width*10)+":"+Math.round((part.left-box.left)*10);
      if(target._clipKey===key)continue;
      target._clipKey=key;
      const hidden = shown < .43 || part.width < 74;
      target.toggleAttribute("data-sliver", hidden);
      if (hidden) continue;
      target.toggleAttribute("data-narrow", part.width < 108);
      target.toggleAttribute("data-cropped", shown < .84);
      target.style.setProperty("--visible-fraction", shown);
      const left = Math.max(0, part.left - box.left);
      const right = Math.max(0, box.right - part.right);
      target.style.setProperty("--cut-left", left * 100 / box.width + "%");
      target.style.setProperty("--cut-right", right * 100 / box.width + "%");
    }
  }, {root: f, threshold: Array.from({length: 58}, (_, i) => (43+i)/100)});
  V.forEach(slot => edges.observe(slot));
}
function Nt(t,e,n,o){const a=null!=o?o:Math.round((e-t)/R),r=t+a*R-e,s=Math.abs(r),i=1-nt(.45,.95,s),c=nt(0,.22,s),l=(r<0?-1:1)*n*Math.min(1,s);
/* The outer covers recede around the centre of the device. Integrate the
   size falloff into horizontal spacing so that the gutters stay even. */
const distance = Math.max(0,s-1), steps = Math.min(3,distance);
const scale = 1-.2*i-.075*steps;
const inset = ft.cw*.075*steps*(distance-.5*steps);
return {k:a,X:r*ft.slot+l-Math.sign(r)*inset,Y:ft.ch*(1-scale)*.5-ft.thumbLift,S:scale,o:c,pe:s<.5}}

/* Lay out every resting cover at its displayed size. Only a moving cover
   needs to be scaled. The device keeps its own independent zoom layer. */
let rowZoom = 1;
function alignCover(slot, pose) {
  const size = rowZoom * pose.S;
  const dpr = window.devicePixelRatio || 1;
  const w = Math.round(ft.cw * size * dpr) / dpr;
  const h = Math.round(ft.ch * size * dpr) / dpr;
  if (slot._artW !== w || slot._artH !== h) {
    slot.style.setProperty("--cw", w + "px");
    slot.style.setProperty("--ch", h + "px");
    slot._artW = w;
    slot._artH = h;
  }
  slot._artScale = size;
}
function coverPosition(pose, slot, resting = false) {
  const factor = rowZoom * pose.S / slot._artScale;
  const x = ft.pinW * .5 + rowZoom * pose.X - slot._artW * factor * .5;
  const y = ft.fy - introLift(rowZoom) + rowZoom * (pose.Y - ft.ch);
  const dpr = window.devicePixelRatio || 1;
  const pos = n => resting ? Math.round(n * dpr) / dpr : n.toFixed(3);
  const translation = "translate(" + pos(x) + "px," + pos(y) + "px)";
  return resting || factor === 1 ? translation : translation + " scale(" + factor + ")";
}
function Yt() {if(ft.slot>0)covers(ot(pt));
  p.style.setProperty("--badge-size", ft.badgeSize * rowZoom + "px");
  for (let t = 0; t < R; t++) {
    const pose = Nt(t, mt, ft.extra), slot = V[t];
    alignCover(slot, pose);
    slot._k = pose.k;
    dt(slot, "transform", coverPosition(pose, slot, true));
    dt(slot, "opacity", pose.o > .999 ? "" : pose.o.toFixed(3));
    if (slot._pe !== pose.pe) {
      slot._pe = pose.pe;
      slot.style.pointerEvents = pose.pe ? "none" : "";
    }
  }
}
const $t=t=>{let e=mt,n=ft.extra;if(vt){const n=et((t-vt.t0)/vt.d);e=vt.from+(vt.to-vt.from)*rt(n)}if(gt){const e=et((t-gt.t0)/gt.d);n=gt.from+(gt.to-gt.from)*st(e)}return{p:e,ex:n}};function Wt(t){const e=$t(t);mt=e.p,ft.extra=e.ex,vt&&t>=vt.t0+vt.d&&(mt=vt.to,vt=null),gt&&t>=gt.t0+gt.d&&(ft.extra=gt.to,gt=null)}const Gt={an:[],to:0};function Xt(){clearTimeout(Gt.to),Gt.an.length&&(Yt(),Gt.an.forEach(t=>{try{t.cancel()}catch(t){}}),Gt.an=[])}function Ut(){const t=lt(),e=Math.max(vt?vt.t0+vt.d:0,gt?gt.t0+gt.d:0);if(e>t+4)return clearTimeout(Gt.to),void(Gt.to=setTimeout(Ut,e-t+8));Wt(t+8),Xt(),!pe.an.length&&settleCovers(ft.s)}/* Keep the badge at the same size across the row. The cover changes scale
   as it travels, so sample its reciprocal on the same animation timeline. */
function jt(time) {
  Wt(time);
  Xt();
  const end = Math.max(vt ? vt.t0 + vt.d : 0, gt ? gt.t0 + gt.d : 0);
  const duration = end - time;
  if (!ct || duration <= 24) { Wt(end); Yt(); return }
  const count = Math.max(3, Math.round(duration/30) + 1);
  const frames = Array.from({length: count}, (_, i) => $t(time + duration*i/(count-1)));
  const play = (element, keys) => {
    const animation = element.animate(keys, {duration, easing: "linear", fill: "forwards"});
    animation.startTime = time;
    Gt.an.push(animation);
  };
  V.forEach((slot, index) => {
    const cycle = Math.round((frames[count-1].p-index)/R);
    const edge=ft.pinW*.5/rowZoom + ft.cw*.55;
    const firstX=Nt(index,frames[0].p,frames[0].ex,cycle).X;
    const lastX=Nt(index,frames[count-1].p,frames[count-1].ex,cycle).X;
    if(!gt&&((firstX>edge&&lastX>edge)||(firstX< -edge&&lastX< -edge)))return;
    const poses = frames.map(frame => Nt(index, frame.p, frame.ex, cycle));
    const last = poses[count-1];
    if(gt&&poses.every(pose=>pose.X>edge)||gt&&poses.every(pose=>pose.X< -edge))return;
    if(!coverImgs[index].getAttribute("src"))Et(coverImgs[index]);
    const keys = poses.map(pose => ({
      transform: coverPosition(pose, slot), opacity: +pose.o.toFixed(3)
    }));
    slot._k = cycle;
    if (slot._pe !== last.pe) {
      slot._pe = last.pe;
      slot.style.pointerEvents = last.pe ? "none" : "";
    }
    const first = keys[0];
    if (keys.every(key => key.transform === first.transform && key.opacity === first.opacity)) {
      dt(slot, "transform", first.transform);
      dt(slot, "opacity", first.opacity > .999 ? "" : String(first.opacity));
      return;
    }
    play(slot, keys);
    if (poses.some(pose => Math.abs(pose.S - poses[0].S) > .0001)) {
      const badge = slot.querySelector(".hv-card__label");
      play(badge, poses.map(pose => ({
        transform: "scale(" + slot._artScale / (rowZoom * pose.S) + ")"
      })));
    }
  });
  Gt.to = setTimeout(Ut, duration + 8);
}
function Kt(t,e,n,a,r,s){t._a&&(t._a.forEach(t=>{try{t.finish()}catch(t){}}),t._a=null),e.forEach((t,e)=>{e!==n&&e!==a&&t.classList.remove("is-live","is-out","is-top")});const i=n>=0?e[n]:null,c=e[a];if(t===("desk"===ft.mode?v:g)&&Et(c.querySelector("img")),c.classList.add("is-live"),c.classList.remove("is-out"),!i||i===c)return;i.classList.remove("is-live"),i.classList.add("is-out");const l=t!==("desk"===ft.mode?v:g)||s;if(o||!c.animate||l)return i.classList.remove("is-out","is-top"),void c.classList.remove("is-top");const d=t._t=(t._t||0)+1,u={duration:880,easing:"cubic-bezier(.65,.05,.25,1)"},f=[];r>0?(c.classList.add("is-top"),i.classList.remove("is-top"),f.push(c.animate([{transform:"translate3d(100%,0,0)"},{transform:"translate3d(0,0,0)"}],u)),f.push(i.animate([{transform:"translate3d(0,0,0)"},{transform:"translate3d(-32%,0,0)"}],u)),f.push(i.querySelector(".hv-scr__dim").animate([{opacity:0},{opacity:.55}],u))):(i.classList.add("is-top"),c.classList.remove("is-top"),f.push(i.animate([{transform:"translate3d(0,0,0)"},{transform:"translate3d(100%,0,0)"}],u)),f.push(c.animate([{transform:"translate3d(-32%,0,0)"},{transform:"translate3d(0,0,0)"}],u)),f.push(c.querySelector(".hv-scr__dim").animate([{opacity:.55},{opacity:0}],u))),t._a=f,f[0].onfinish=()=>{t._t===d&&(i.classList.remove("is-out","is-top"),c.classList.remove("is-top"),t._a=null)}}const coverImgs=V.map(slot=>slot.querySelector("img"));
const screens={desk:I.map(el=>el.querySelector("img")),phone:q.map(el=>el.querySelector("img"))};
const pending=new WeakMap(),decoded=new WeakSet();
const connection=navigator.connection||{};
const limited=()=>connection.saveData||/(^|-)2g$/.test(connection.effectiveType||"");
const idle=fn=>window.requestIdleCallback?requestIdleCallback(fn,{timeout:780}):setTimeout(fn,24);
function preload(img,priority="low"){
  if(decoded.has(img))return Promise.resolve(true);
  if(priority==="high"||!img.hasAttribute("src"))img.fetchPriority=priority;
  if(pending.has(img))return pending.get(img);
  Et(img);
  const loaded=()=>!!img.naturalWidth;
  let work;
  if(img.decode)work=img.decode().then(loaded,loaded);
  else if(img.complete)work=Promise.resolve(loaded());
  else work=new Promise(done=>{
    img.addEventListener("load",()=>done(true),{once:true});
    img.addEventListener("error",()=>done(false),{once:true});
  });
  const result=work.then(ok=>{
    pending.delete(img);
    if(ok)decoded.add(img);
    return ok
  });
  pending.set(img,result);
  return result
}
function covers(center,margin=0){
  if(wholeDeck||ft.slot<=0)return;
  for(let index=0;index<R;index++){
    if(coverImgs[index].hasAttribute("src"))continue;
    const pose=Nt(index,center,ft.ex[ft.mode]);
    if((Math.abs(pose.X)-ft.cw*pose.S*.5)*ft.r<=ft.pinW*.5+margin+2)Et(coverImgs[index])
  }
}
let wholeDeck=false;
function hydrateDeck(){
  if(wholeDeck)return;
  wholeDeck=true;
  // Match the exact order of the preloader, starting nearest the centre.
  for(let i=1;i<=R>>1;i++){
    Et(coverImgs[i]);if(i!==R-i)Et(coverImgs[R-i])
  }
  Et(coverImgs[0])
}
let nearTimer=0,requestSerial=0;
function warmCase(index,mode=ft.mode){
  const pos=ot(index);
  preload(screens[mode][pos]);
  covers(pos,ft.slot*ft.r)
}
function Qt(index){
  if(index<0)return;
  const mode=ft.mode;
  preload(screens[mode][index],"high");covers(index,ft.slot*ft.r);
  clearTimeout(nearTimer);
  if(limited()||bt.offHero||s.hidden)return;
  nearTimer=setTimeout(()=>idle(()=>{
    if(s.hidden||bt.offHero||ht!==index||ft.c>.97||ft.mode!==mode)return;
    warmCase(index+1);
    warmCase(index-1);
    if(!Q.matches){
      warmCase(index,mode==="phone"?"desk":"phone");
      if(!o)warmCase(index+2);
      if(bt.pre&&!o&&connection.effectiveType!=="3g"){
        warmCase(index+1,mode==="phone"?"desk":"phone");
        warmCase(index+3)
      }
    }
  }),bt.pre?800:120)
}
function afterDecode(index,mode,apply){
  const serial=++requestSerial;
  const image=screens[mode][ot(index)];
  if(decoded.has(image)){apply();return}
  preload(image,"high").then(ok=>{
    if(serial!==requestSerial)return;
    if(ok)apply();
    else if(!s.hidden&&!bt.offHero)ee()
  })
}
for(const arrow of f.querySelectorAll(".hv-rb")){
  const hint=()=>{if(ht>=0)warmCase(ht+Number(arrow.dataset.dir))};
  arrow.addEventListener("pointerenter",hint,{passive:true});
  arrow.addEventListener("focus",hint)
}
for(const device of U){
  const hint=()=>{if(ht>=0&&device.dataset.dev!==ft.mode)warmCase(ht,device.dataset.dev)};
  device.addEventListener("pointerenter",hint,{passive:true});
  device.addEventListener("focus",hint)
}
/* One palette for the glass controls and both background renderers. */
function Zt(project) {
  const active = A.classList.contains("is-on") ? A : E;
  const next = active === A ? E : A;
  i.style.setProperty("--case-ink", project.p1);
  i.style.setProperty("--case-tint", project.p2);
  next.style.setProperty("--p1", project.p1);
  next.style.setProperty("--p2", project.p2);
  next.classList.add("is-on");
  active.classList.remove("is-on");
}
function Jt(t,e,n,a){const r=ot(t);if(r===ht)return;const s=ht<0||!!a,i=ht;ht=r;const c=tt[r];n=n||1,Zt(c),Mt.on&&Mt.pal(c.p1,c.p2,s),L.style.setProperty("--st",c.st),L.style.setProperty("--sbg",c.top),D.setAttribute("href",c.href),clearTimeout(yt);const l=()=>{O.style.backgroundImage='url("'+c.img+'")',B.textContent=c.name,H.textContent=c.tag,D.classList.remove("is-out")};var d,u;s||o?l():(D.classList.add("is-out"),yt=setTimeout(l,240)),function(t,e,n){const a=_.classList.contains("is-on")?_:S,r=a===_?S:_;r.querySelector(".hv-cap__nm").textContent=t.name,r.querySelector(".hv-cap__tg").textContent=t.tag+" · "+t.meta,r.querySelector(".hv-cap__go").setAttribute("href",t.href),[_,S].forEach(t=>{t.getAnimations&&t.getAnimations().forEach(t=>t.cancel())}),r.inert=false,a.inert=true,r.classList.add("is-on"),a.classList.remove("is-on"),!n&&!o&&r.animate&&ft.capOn&&(r.animate([{opacity:0,transform:"translate3d("+30*e+"px,0,0)"},{opacity:1,transform:"none"}],{duration:640,easing:"cubic-bezier(.22,1,.36,1)",delay:200,fill:"backwards"}),a.animate([{opacity:1,transform:"none"},{opacity:0,transform:"translate3d("+-30*e+"px,0,0)"}],{duration:380,easing:"cubic-bezier(.65,.05,.25,1)"}))}(c,n,s),N.textContent=(r+1<10?"0":"")+(r+1),V.forEach((t,e)=>{const n=t.querySelector("a");let o=Math.abs(e-r);o=Math.min(o,R-o);const a=e===r?"true":"false",s=1===o?0:-1;n.getAttribute("aria-current")!==a&&n.setAttribute("aria-current",a),n.tabIndex!==s&&(n.tabIndex=s)}),Kt(v,I,i,r,n,a),Kt(g,q,i,r,n,a),Qt(r),e&&(z.setAttribute("aria-live","polite"),z.textContent=(d=Z.live,u={i:r+1,n:R,name:c.name,tag:c.tag},String(d||"").replace(/\{(\w+)\}/g,(t,e)=>e in u?u[e]:t))),ee()}function te(target,announce,jump){
  if(target===pt){requestSerial++;return}
  const mode=ft.mode;
  if(jump&&bt.offHero)return moveHero(target,announce,true);
  afterDecode(target,mode,()=>{
    if(ft.mode!==mode)return te(target,announce,jump);
    moveHero(target,announce,jump);
  })
}
function moveHero(t,e,n){const o=t>pt?1:t<pt?-1:0;if(o){if(pt=t,Jt(t,!!e,o,n),n)return Wt(lt()),Xt(),vt=null,mt=t,void Yt();(t=>{const e=lt();if(Wt(e),!ct)return mt=t,void Yt();vt={from:mt,to:t,t0:e,d:900},jt(e)})(t)}}function ee(){if(xt&&(xt.forEach(t=>t.cancel()),xt=null),o||!$.animate)return;const t={duration:7e3,fill:"forwards",easing:"linear"};xt=[$.animate([{transform:"rotate(-135deg)",opacity:0},{transform:"rotate(-131.4deg)",opacity:1,offset:.01},{transform:"rotate(45deg)",opacity:1,offset:.5},{transform:"rotate(45deg)",opacity:1}],t),W.animate([{transform:"rotate(45deg)",opacity:0},{transform:"rotate(45deg)",opacity:0,offset:.5},{transform:"rotate(48.6deg)",opacity:1,offset:.51},{transform:"rotate(225deg)",opacity:1}],t)],xt[1].onfinish=()=>{ne()||te(pt+1,!1)},oe()}const ne=()=>bt.finger||bt.hover||bt.focus||bt.hidden||bt.off||bt.scroll||bt.pre||bt.offHero;function oe(){if(!xt)return;const t=ne();xt.forEach(e=>{t?"running"===e.playState&&e.pause():"paused"===e.playState&&e.play()}),Y.classList.toggle("is-dim",bt.scroll)}const ae=(t,e)=>{bt[t]!==e&&(bt[t]=e,oe())};function re(t){return ft.travel?et((t-ft.top)/ft.travel):0}function se(t){const e=t*ft.travel,n=ft.LA?et(e/ft.LA):0,o=[];for(let t=0;t<Bt.length;t++){const e=Bt[t];o.push(Vt(et((n-e.s)/(e.e-e.s))))}const a=it(et((n-.02)/.98));return{a:n,x:o,e:a,s:ft.r+(1-ft.r)*a,co:nt(.55,1,a),c:ft.T?et((e-ft.T)/ft.vh):0}}const ie=(t,e)=>"translate3d(0,"+(-Bt[e].d*t).toFixed(2)+"px,0)",ce=t=>"translate3d(0,"+(16*(1-t)).toFixed(2)+"px,0)",le=t=>"translate3d(0,calc(var(--orb-shift, 0px) * "+t.toFixed(4)+"),0)",introLift=scale=>ft.lift*et((1-scale)/(1-ft.r)),
de=t=>"translate3d(0,"+(-introLift(t)).toFixed(2)+"px,0) scale("+t.toFixed(4)+")";
function rowTransform(zoom) {
  if (zoom === rowZoom) return "none";
  const ratio = zoom / rowZoom;
  const lift = introLift(rowZoom) * ratio - introLift(zoom);
  return "translateY(" + lift + "px) scale(" + ratio + ")";
}
function settleCovers(zoom) {
  if (rowZoom === zoom || Gt.an.length) return;
  rowZoom = zoom;
  Yt();
  m[0].style.transform = "none";
}
function ue(t) {
  const device = de(t);
  if (device === ft.st) return;
  ft.st = device;
  if (t === ft.r || t === 1) settleCovers(t);
  m[0].style.transform = rowTransform(t);
  m[1].style.transform = device;
}
function fe(t){for(let e=0;e<Bt.length;e++)dt(Bt[e].el,"transform",t.x[e]?ie(t.x[e],e):"");if(de(t.s)!==ft.st){const e=!!ft.st;ue(t.s),e&&At.raf&&function(){ft.moving||(ft.moving=!0,i.classList.add("is-moving"));clearTimeout(ft.mvTO),ft.mvTO=setTimeout(()=>{ft.moving=!1,i.classList.remove("is-moving")},220)}()}dt(k,"opacity",t.co?t.co.toFixed(3):""),dt(k,"transform",t.co<1?ce(t.co):""),dt(M,"transform",t.e?le(t.e):"")}function me(t,e){if(o)return ue(ft.r),void(ft.s=ft.r);if(t===ft.lastPs&&!e)return;ft.lastPs=e?-1:t;const a=se(t);e||fe(a),ft.e=a.e,ft.s=a.s;const r=(ft.ctaK>=0?a.x[ft.ctaK]:a.a)>.5;r!==ft.away&&(ft.away=r,y.classList.toggle("is-away",r),y.inert=r);const i=a.co>.5;i!==ft.capOn&&(ft.capOn=i,k.classList.toggle("is-on",i),k.inert=!i,k.setAttribute("aria-hidden",i?"false":"true"),n(".hv-cap__go",k).forEach(t=>{t.tabIndex=i?0:-1}));const c=ft.mode,l=ft.stageTop+ft.fy+(ft.C[c]-ft.fy)*a.s-introLift(a.s);Mt.dev(.5,l/ft.pinH,ft.HW[c]*a.s*.82/ft.pinW,ft.CH[c]*a.s*.8/ft.pinH,a.e);const f=a.c;ft.c=f,f>0!==ft.cover&&(ft.cover=f>0,d.classList.toggle("is-cover",ft.cover)),dt(d,"transform",f?"translate3d(0,"+(-14*f).toFixed(1)+"px,0) scale("+(1-.06*f).toFixed(4)+")":""),dt(u,"opacity",f?(.18*f).toFixed(3):""),Mt.vis(f<.985&&!bt.offHero&&!s.hidden),Xe&&f<.985&&!glQueued&&warmBackground(),ae("scroll",t>.002)}const pe={an:[]};function he(){pe.an.length&&(pe.an.forEach(t=>{try{t.cancel()}catch(t){}}),pe.an=[])}function ve(t){const e=Math.min(.05,Math.max(.001,(t-At.lt)/1e3));At.lt=t;const n=r?0:.026;At.ps=n?At.ps+(At.p-At.ps)*(1-Math.exp(-e/n)):At.p,Math.abs(At.p-At.ps)<3e-5&&(At.ps=At.p),me(At.ps),At.raf=At.ps!==At.p?requestAnimationFrame(ve):0,At.raf||settleCovers(ft.s)}addEventListener("scroll",()=>{if(ge.anim||bt.offHero&&At.ps>=1&&scrollY>ft.top+ft.travel+ft.vh)return;const t=r?r.scroll:null!=window.__sy?window.__sy:scrollY;if(At.p=re(t),!o)if(At.p>=1&&At.ps>=1&&ft.lastPs>=1)clearTimeout(ge.qTO);else{if(At.raf||(At.lt=performance.now()-12,At.raf=requestAnimationFrame(ve)),clearTimeout(ge.settleTO),!Xe||AV.jumping)return clearTimeout(ge.qTO),void(wt=Fe(t));Ce()}},{passive:!0});const ge={anim:0,raf:0,lock:0,lastT:0,lastA:0,h:[],settleTO:0,qTO:0,lastStep:-1e9,touching:!1,ty:0,tx:0,tDecided:!1,tNative:!1,tFired:!1,tBelow:!1},ye=t=>t,xe=at(.65,.05,.25,1),be=950,we=620,Ae=t=>ft.top+(t<=0?0:ft.LA+(t-1)*ft.LS),Ee=t=>t-ft.top,Me=t=>{const e=Ee(t);return e<=.5*ft.LA||!ft.LS?0:Math.min(3,1+Math.max(0,Math.round((e-ft.LA)/ft.LS)))},Le=()=>!ge.anim&&performance.now()>=ge.lock,Te=()=>t.classList.contains("pre-lock")||t.classList.contains("no-scroll")||t.classList.contains("cm-open")||!(!r||!r.isStopped),ke=t=>{r?r.scrollTo(t,{immediate:!0,force:!0}):scrollTo(0,t)};function _e(t,e,n){const o=ut(),a=Ae(t),r=lt(),s=Math.max(0,t-1);if(s!==wt){clearTimeout(ge.qTO);const t=s-wt;wt=s,ge.lastStep=performance.now(),te(pt+t,!0)}if(cancelAnimationFrame(ge.raf),clearTimeout(ge.settleTO),Math.abs(a-o)<1)return void(ge.lock=performance.now()+e);ge.anim=1,At.raf&&(cancelAnimationFrame(At.raf),At.raf=0);const i=function(t,e,n,o,a){if(he(),!ct||n<40)return!1;const r=Math.max(3,Math.round(n/30)+1),s=[];for(let n=0;n<r;n++)s.push(se(re(t+(e-t)*o(n/(r-1)))));const i=[];Bt.forEach((t,e)=>i.push([t.el,s.map(t=>({transform:ie(t.x[e],e)}))])),m.forEach((layer,index)=>i.push([layer,s.map(frame=>({transform:index ? de(frame.s) : rowTransform(frame.s)}))])),i.push([k,s.map(t=>({opacity:+t.co.toFixed(3),transform:ce(t.co)}))]),i.push([M,s.map(t=>({transform:le(t.e)}))]);const c={duration:n,easing:"linear",fill:"forwards"};for(const[t,e]of i){if(e.every(t=>t.transform===e[0].transform&&t.opacity===e[0].opacity))continue;const n=t.animate(e,c);n.startTime=a,pe.an.push(n)}return pe.an.length>0}(o,a,e,n,r),c=t=>{const s=et((t-r)/e),l=o+(a-o)*n(s);if(ke(l),At.p=At.ps=re(l),s<1)return me(At.ps,i),void(ge.raf=requestAnimationFrame(c));ft.lastPs=-1,me(At.ps),he(),settleCovers(ft.s),ge.anim=0,ge.lock=performance.now()+120};ge.raf=requestAnimationFrame(c)}const Se=t=>{const e=Me(ut()),n=e+t;if(n<0||n>3)return!1;const o=0===e||0===n;return _e(n,o?1200:be,o?ye:xe),!0},Fe=t=>{const e=Ee(t);return e<.5*ft.LA||!ft.LS?0:Math.min(2,Math.max(0,Math.round((e-ft.LA)/ft.LS)))};AV.swipeStops(()=>o||ft.T<=0||Te()||AV.jumping?[]:[Ae(0),Ae(1),Ae(2),Ae(3)]);
let finger=null, fingerTimer=0;
function releaseFinger(){
  if(!finger||finger.held)return;
  clearTimeout(fingerTimer);
  fingerTimer=setTimeout(()=>{finger=null},230)
}
function endFinger(event){
  if(event.touches.length)return;
  if(finger)finger.held=false;
  ae("finger",false);releaseFinger()
}
i.addEventListener("touchstart",event=>{
  if(Te()||AV.jumping)return;
  clearTimeout(fingerTimer);
  if(event.touches.length!==1){
    if(finger)finger.used=true;
    return
  }
  clearTimeout(ge.qTO);
  finger={held:true,used:false,from:wt};
  ae("finger",true)
},{passive:true});
i.addEventListener("touchend",endFinger,{passive:true});
i.addEventListener("touchcancel",endFinger,{passive:true});
function Ce(){
  if(clearTimeout(ge.qTO),ge.anim||AV.jumping||o||ft.T<=0)return;
  const t=ut();let e=Fe(t);
  if(finger){
    releaseFinger();
    if(finger.used)return;
    e=Math.max(finger.from-1,Math.min(finger.from+1,e))
  }
if(e===wt)return;if(Ee(t)>ft.T+1.2*ft.vh){const t=e-wt;return wt=e,void te(pt+t,!1,!0)}const n=performance.now(),a=ge.lastStep+be-n;if(a>0)return void(ge.qTO=setTimeout(Ce,a+12));const r=e>wt?1:-1;if(finger)finger.used=true;wt+=r,ge.lastStep=n,te(pt+r,!0),wt!==e&&!finger&&(ge.qTO=setTimeout(Ce,be+12))}addEventListener("keydown",t=>{if(o||t.defaultPrevented||t.altKey||t.ctrlKey||t.metaKey||ft.T<=0||Te()||AV.jumping)return;const e=t.target;let n=t.key,a=0;if(e&&(e.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName)))return;if(e&&e.closest&&e.closest(".cm,.mnav"))return;if("ArrowDown"===n||"PageDown"===n)a=1;else if("ArrowUp"===n||"PageUp"===n)a=-1;else{if(" "!==n||e&&e.closest&&e.closest('button,a,[role="button"]'))return;a=t.shiftKey?-1:1}const r=Ee(ut());if(r<-1||r>ft.T+1)return;const s=Me(ut());3===s&&a>0||0===s&&a<0||(t.preventDefault(),Le()&&Se(a))});let De=0,releaseSwipe=0;f.addEventListener("click",t=>{if(De&&t.detail){t.preventDefault();return}const e=t.target.closest(".hv-rb");if(e)return void te(pt+ +e.dataset.dir,!0);const n=t.target.closest(".hv-seg__b");if(n)return void afterDecode(ht,n.dataset.dev,()=>{if(n.dataset.dev===ft.mode)return;(function(t,e){if(t===ft.mode)return;ft.mode=t,e&&(ft.userDev=!0),Ft(),St(),Qt(ht);const n=lt();Wt(n),ct?(gt={from:ft.extra,to:ft.ex[t],t0:n,d:900},jt(n)):(ft.extra=ft.ex[t],Yt()),ft.st="",ft.lastPs=-1,me(At.ps,pe.an.length>0),e&&(z.setAttribute("aria-live","polite"),z.textContent="desk"===t?Z.desk||"":Z.phone||"")})(n.dataset.dev,!0)});const o=t.target.closest(".hv-slot a");if(o){if(De)return void t.preventDefault();const e=o.parentNode,n=V.indexOf(e)+(e._k||0)*R,a=$t(lt()).p;return void(Math.abs(n-a)>.5&&(t.preventDefault(),te(n,!0)))}t.target.closest(".hv-now")?De&&t.preventDefault():t.target.closest(".hv-scrn")&&!De&&ht>=0&&(location.href=tt[ht].href)}),f.addEventListener("keydown",t=>{t.target.closest(".hv-seg")||("ArrowRight"===t.key?(t.preventDefault(),te(pt+1,!0)):"ArrowLeft"===t.key&&(t.preventDefault(),te(pt-1,!0)))});
let wheelTime=-1e9,wheelX=0,wheelY=0,wheelAxis=0,wheelUsed=false;
f.addEventListener("wheel",event=>{
  if(event.ctrlKey||event.metaKey||Te()||AV.jumping)return;
  const time=performance.now();
  if(time-wheelTime>220){wheelX=wheelY=wheelAxis=0;wheelUsed=false}
  wheelTime=time;
  const unit=event.deltaMode===1?16:event.deltaMode===2?innerWidth:1;
  wheelX+=unit*event.deltaX;
  wheelY+=unit*event.deltaY;
  if(!wheelAxis&&Math.max(Math.abs(wheelX),Math.abs(wheelY))>=6)
    wheelAxis=Math.abs(wheelX)>Math.abs(wheelY)*1.12?1:2;
  if(wheelAxis!==1)return;
  if(event.cancelable)event.preventDefault();
  event.lenisStopPropagation=true;
  if(wheelUsed||Math.abs(wheelX)<18)return;
  clearTimeout(ge.qTO);wheelUsed=true;
  te(pt+Math.sign(wheelX),true)
},{passive:false});
let Be=0,He=0,Ne=null,ze=!1,Ye=!1;
 const endSwipe=ev=>{
   if(ev.pointerId!==Ne)return;
   ze=false;
   Ne=null;
   if(De)releaseSwipe=setTimeout(()=>{De=0},370)
 };
 window.addEventListener("pointerup",endSwipe,{passive:true});
 window.addEventListener("pointercancel",endSwipe,{passive:true});
 f.addEventListener("pointerdown",t=>{
   if(t.isPrimary===false){ze=false;return}
   clearTimeout(releaseSwipe);De=0;
   0!==t.button&&"mouse"===t.pointerType||t.target.closest(".hv-dock")||(Ne=t.pointerId,Be=t.clientX,He=t.clientY,ze=!0,Ye=!1)}),f.addEventListener("pointermove",t=>{if(!ze||Ye||t.pointerId!==Ne)return;const e=t.clientX-Be,n=t.clientY-He;if(Math.abs(n)>12&&Math.abs(n)>Math.abs(e)*1.12){ze=false;return}
if(Math.abs(e)<28||Math.abs(e)<1.2*Math.abs(n)||finger?.used&&finger.held)return;
if(finger)finger.used=true;
clearTimeout(ge.qTO);Ye=true;De=1;te(pt+(e<0?1:-1),true)}),f.addEventListener("dragstart",t=>t.preventDefault()),f.addEventListener("pointerover",t=>{"mouse"===t.pointerType&&ae("hover",!!t.target.closest(".hv-slot,.hv-scrn,.hv-dock"))}),f.addEventListener("pointerleave",t=>{"mouse"===t.pointerType&&ae("hover",!1)}),f.addEventListener("focusin",()=>ae("focus",!0)),f.addEventListener("focusout",()=>setTimeout(()=>ae("focus",f.contains(s.activeElement)),0)),l.addEventListener("pointermove",t=>{"mouse"===t.pointerType&&Xe&&Mt.on&&Mt.mouse(t.clientX/ft.pinW,t.clientY/ft.pinH,!0)},{passive:!0}),l.addEventListener("pointerleave",()=>{Mt.mouse(.5,.3,!1)}),s.addEventListener("visibilitychange",()=>{ae("hidden",s.hidden),Mt.vis(!s.hidden&&!bt.offHero&&ft.c<.985),!s.hidden&&Xe&&warmBackground()}),"IntersectionObserver"in window&&(new IntersectionObserver(t=>ae("off",!t[0].isIntersecting),{threshold:.15}).observe(f),new IntersectionObserver(t=>{bt.offHero=!t[0].isIntersecting,bt.offHero?clearTimeout(nearTimer):(We(),ht>=0&&Qt(ht)),i.classList.toggle("is-off",bt.offHero),oe(),Mt.vis(t[0].isIntersecting&&!s.hidden&&ft.c<.985),Xe&&t[0].isIntersecting&&warmBackground()},{threshold:0}).observe(l));const $e=c("hv-clock"),We=()=>{if(s.hidden||bt.offHero)return;try{const t=new Intl.DateTimeFormat(Z.loc||"ru-RU",{hour:"2-digit",minute:"2-digit",hour12:!1,timeZone:"Europe/Moscow"}).format(new Date);$e.textContent!==t&&($e.textContent=t);const e=t.replace(/^0/,"");T.textContent!==e&&(T.textContent=e)}catch(t){}};We(),setInterval(We,2e4);let Ge=!1,Xe=!1,glQueued=false;
function warmBackground(){
  if(o||glQueued||bt.offHero||s.hidden)return;if(!AV.fine||navigator.connection?.saveData||navigator.hardwareConcurrency<=3){glQueued=true;return}
  glQueued=true;
  const prepare=()=>{
    if(bt.offHero||s.hidden||ft.c>=.985){glQueued=false;return}
    Mt.init()
  };
  setTimeout(()=>{
    if(window.requestIdleCallback)requestIdleCallback(prepare,{timeout:850});else prepare()
  },bt.pre?360:850)
}const Ue=()=>{Ge||(Ge=!0,Ft(),_t(),Jt(0,!1,1),Ct())};function je(t){Xe||(Xe=!0,Ue(),Ke(),o?(i.classList.add("is-in"),requestAnimationFrame(()=>requestAnimationFrame(()=>h.classList.remove("no-tr")))):t?(f.classList.add("is-pre"),h.classList.remove("no-tr"),i.classList.add("is-in")):(f.classList.add("is-pre"),requestAnimationFrame(()=>requestAnimationFrame(()=>{h.classList.remove("no-tr"),i.classList.add("is-in"),function(){if(!ct)return;const t="cubic-bezier(.22,1,.36,1)";V.forEach((e,n)=>{const o=Nt(n,mt,ft.extra),a=350+60*Math.min(6,Math.abs(n+o.k*R-mt));e.animate([{transform:coverPosition({...o,X:0},e)},{transform:coverPosition(o,e,true)}],{duration:1100,delay:a,easing:t,fill:"backwards"}),e.animate([{opacity:0},{opacity:+o.o.toFixed(3)}],{duration:600,delay:a,easing:t,fill:"backwards"})})}(),f.classList.remove("is-pre")}))),bt.pre=!1,ee(),wt=Fe(ut()),t&&(Mt.hold=!0),warmBackground(),setTimeout(()=>{ft.st="",ft.lastPs=-1,me(At.ps)},260),setTimeout(Ce,t?400:1400))}AV.heroWarmGL=warmBackground;
AV.heroGLReady=()=>Mt.ready||!Mt.pending();
AV.heroWarm=()=>{if(ht>=0&&!limited())Qt(ht)};
AV.heroPrep=()=>{hydrateDeck(),Ue(),f.classList.add("is-pre"),i.classList.add("is-pl")},AV.heroEnter=()=>je(!0),AV.heroDealt=()=>{f.classList.remove("is-pre"),i.classList.remove("is-pl"),setTimeout(Mt.release,320)},AV.heroIntro=()=>{je(!0),AV.heroDealt()};const Ke=()=>{i.classList.contains("is-meas")||i.classList.add("is-meas")};AV.heroMeasure=()=>{_t(),Ke()},AV.heroExit=()=>Bt.map(t=>[t.el.textContent.trim().slice(0,14),+t.s.toFixed(3),+t.e.toFixed(3),Math.round(t.d),Math.round(t.b)]),Et(("desk"===ft.mode?I:q)[0].querySelector("img"));const Qe=t.classList.contains("pre-lock");a(()=>{if(Xe)return;if(Qe)return void setTimeout(()=>{je(!0),AV.heroDealt()},600);const t=s.fonts?Promise.all([400,500].map(w=>s.fonts.load(w+" 16px Onest"))).catch(()=>{}):Promise.resolve();Promise.race([t,new Promise(t=>setTimeout(t,210))]).then(()=>setTimeout(()=>je(!1),0))});let layoutFrame=0;
const Ze="ResizeObserver"in window?new ResizeObserver(()=>{
  if(!Ge||layoutFrame)return;
  layoutFrame=requestAnimationFrame(()=>{layoutFrame=0;_t()})
}):null;Ze?(Ze.observe(f),Ze.observe(tail),Ze.observe(y.querySelector("h1"))):addEventListener("resize",_t),AV.geo(()=>{Ge&&(ft.top=i.getBoundingClientRect().top+scrollY,ft.wiH=P.map(t=>t.offsetHeight),Ht(),ft.lastPs=-1,ge.anim||me(At.ps))})})();
(()=>{const t=decodeURIComponent(location.pathname.split("/").pop()||"");t&&document.querySelectorAll('a[href^="case.html?p="]').forEach(e=>{e.href=e.getAttribute("href")+"&from="+encodeURIComponent(t)})})(),(()=>{const t=document.getElementById("cmodal");if(!t)return;const e=document.documentElement,n=t.querySelector(".cm__card"),o=t.querySelector("#bf"),a=t.querySelector("#bf-done"),r=o.elements.url,s=o.elements.nosite,i=o.elements.date,c=t.querySelector("#bf-err"),l=t.querySelector("#bf-go-t"),d={new:"New website",redesign:"Redesign",design:"Design only",code:"Development only",fix:"Fixes / audit"},u={"Landing page":"new","Online store":"new","Corporate website":"new",Redesign:"redesign"},f=t=>String(t).padStart(2,"0"),m=new Date;i.min=m.getFullYear()+"-"+f(m.getMonth()+1)+"-"+f(m.getDate());let p=null,h="",v="";const g=()=>window.__lenis||null,y=()=>"mail"===o.elements.ch.value?"mail":"tg",x=()=>{l.textContent="mail"===y()?"Send by email":"Send via Telegram"},b=t=>{const e=t&&o.querySelector('input[name=need][value="'+t+'"]');e&&(e.checked=!0)},w=(t,e)=>{c.textContent=t,c.hidden=!t,r.removeAttribute("aria-invalid"),e===r&&r.setAttribute("aria-invalid","true"),e&&e.focus()},A=()=>{a.hidden=!0,o.hidden=!1,t.classList.remove("is-done")},E=o=>{if(!t.hidden)return void b(o);p=document.activeElement,A(),w(""),b(o),x(),t.hidden=!1,requestAnimationFrame(()=>requestAnimationFrame(()=>t.classList.add("is-in"))),e.classList.add("cm-open","no-scroll");const a=g();a&&a.stop&&a.stop(),n.scrollTop=0,setTimeout(()=>n.focus({preventScroll:!0}),60)},M=()=>{if(t.hidden)return;t.classList.remove("is-in"),setTimeout(()=>{t.hidden=!0},260),e.classList.remove("cm-open","no-scroll");const n=g();n&&n.start&&n.start(),p&&p.focus&&p.focus({preventScroll:!0})};window.__briefOpen=E,document.addEventListener("click",t=>{const e=t.target.closest("[data-brief-open],[data-brief]");e&&(t.preventDefault(),E(e.hasAttribute("data-brief")?u[e.getAttribute("data-brief")]:e.getAttribute("data-brief-open")))}),t.querySelectorAll("[data-close]").forEach(t=>t.addEventListener("click",M)),addEventListener("keydown",e=>{"Escape"!==e.key||t.hidden||M()}),t.addEventListener("keydown",e=>{if("Tab"!==e.key)return;const o=[...t.querySelectorAll("a[href],button,input,select,textarea")].filter(t=>!t.disabled&&null!==t.offsetParent);if(!o.length)return;const a=o[0],r=o[o.length-1];!e.shiftKey||document.activeElement!==a&&document.activeElement!==n?e.shiftKey||document.activeElement!==r||(e.preventDefault(),a.focus()):(e.preventDefault(),r.focus())}),s.addEventListener("change",()=>{r.disabled=s.checked,s.checked&&w("")}),r.addEventListener("input",()=>{c.hidden||w("")}),o.addEventListener("change",t=>{"ch"===t.target.name&&x(),"need"!==t.target.name||c.hidden||w("")});const L="en"===document.documentElement.lang,T="Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" "),k=t=>{const e=t.split("-");return 3!==e.length?t:L?+e[2]+" "+T[e[1]-1]+" "+e[0]:e[2]+"."+e[1]+"."+e[0]};o.addEventListener("submit",e=>{e.preventDefault();let c=r.value.trim();if(!s.checked){if(!c)return w("Add a link to your website or tick that you don't have one yet",r);if(!/^[^\s]+\.[^\s]{2,}$/.test(c.replace(/^https?:\/\//i,"")))return w("Looks like a typo in the link: it should look like example.com",r);/^https?:\/\//i.test(c)||(c="https://"+c)}const l=o.elements.need.value;if(!l)return w("Choose what you need",o.querySelector("input[name=need]"));w("");const u=y();if(h=["Hi! I'd like to discuss a project.","","What's needed: "+d[l],"Website: "+(s.checked?"none yet":c),"Needed by: "+(i.value?k(i.value):"let's discuss the timeline"),"","Brief from the AngeloV website"].join("\n"),v="mail"===u?"mailto:angeloffvlad@yandex.ru?subject="+encodeURIComponent("Brief from the website [AngeloV]")+"&body="+encodeURIComponent(h.replace(/\n/g,"\r\n")):"https://t.me/aaaccidenttt1?text="+encodeURIComponent(h),window.avGoal&&window.avGoal("brief_submit",{need:l,channel:u}),"mail"===u)location.href=v;else{const t=document.createElement("a");t.href=v,t.target="_blank",t.rel="noopener",t.click()}const f=t.querySelector("#bf-again");f.href=v,"mail"===u?f.removeAttribute("target"):f.target="_blank",t.querySelector("#bf-again-t").textContent="mail"===u?"Open the email again":"Open Telegram again",t.querySelector("#bf-dp").textContent="mail"===u?"The email has opened in your mail app — just hit “Send”. I’ll reply within a day.":"Telegram has opened in a new tab — just hit “Send”. I’ll reply within a day.",t.querySelector("#bf-copy").textContent="Copy text",o.hidden=!0,a.hidden=!1,t.classList.add("is-done"),n.scrollTop=0,t.querySelector("#bf-dt").focus({preventScroll:!0})}),t.querySelector("#bf-edit").addEventListener("click",()=>{A(),t.querySelector(".bf__go").focus()}),t.querySelector("#bf-copy").addEventListener("click",t=>{const e=t.currentTarget,o=()=>{e.textContent="Text copied"},a=()=>{const t=document.createElement("textarea");t.value=h,t.setAttribute("readonly",""),t.style.cssText="position:fixed;top:0;left:0;opacity:0",n.appendChild(t),t.select();try{document.execCommand("copy"),o()}catch(t){}t.remove()};navigator.clipboard&&navigator.clipboard.writeText?navigator.clipboard.writeText(h).then(o,a):a()});const _=()=>{if("#brief"!==location.hash)return;let t=0;const n=()=>{e.classList.contains("pre-lock")&&t++<60?setTimeout(n,150):(history.replaceState(null,"",location.pathname+location.search),E())};n()};addEventListener("hashchange",_),_()})(),function(){var t=113441172,e="av-cookie",n=!1,o=document.documentElement,a=function(){try{return localStorage.getItem(e)}catch(t){return null}},r=function(){var e,o,a,r,s,i;n||(n=!0,e=window,o=document,a="script",e[r="ym"]=e[r]||function(){(e[r].a=e[r].a||[]).push(arguments)},e[r].l=1*new Date,s=o.createElement(a),i=o.getElementsByTagName(a)[0],s.async=1,s.src="https://mc.yandex.ru/metrika/tag.js",i.parentNode.insertBefore(s,i),window.ym(t,"init",{clickmap:!0,trackLinks:!0,accurateTrackBounce:!0,webvisor:!1}))};window.avGoal=function(e,o){try{n&&window.ym&&window.ym(t,"reachGoal",e,o||{})}catch(t){}};var s=document.getElementById("ck"),i=function(){if(s){var t=0,e=function(){o.classList.contains("pre-lock")&&t++<80?setTimeout(e,200):(s.hidden=!1,requestAnimationFrame(function(){requestAnimationFrame(function(){s.classList.add("is-in")})}))};e()}};s&&s.addEventListener("click",function(t){var o=t.target.closest("[data-ck]");if(o){var i="1"===o.getAttribute("data-ck"),c=a();!function(t){try{localStorage.setItem(e,t)}catch(t){}}(i?"1":"0"),s&&(s.classList.remove("is-in"),setTimeout(function(){s.hidden=!0},300)),i?r():("1"===c||n)&&(document.cookie.split(";").forEach(function(t){var e=t.split("=")[0].trim();if(/^_ym/.test(e)){for(var n=location.hostname.split("."),o=0;o<n.length-1;o++){var a=n.slice(o).join(".");document.cookie=e+"=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=."+a}document.cookie=e+"=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/"}}),location.reload())}}),document.addEventListener("click",function(t){if(t.target.closest("[data-cookie-settings]"))return t.preventDefault(),void i();var e=t.target.closest('a[href*="t.me/"]');e&&!e.hasAttribute("data-no-goal")&&window.avGoal("tg_click",{place:e.getAttribute("data-place")||(e.closest("footer")?"footer":e.closest(".cm")?"popup":"page")})},!0);var c=a();if("1"===c)r();else if(null===c){var l=Date.now(),d=function(){!o.classList.contains("dock-off")||Date.now()-l>12e3?i():setTimeout(d,400)};setTimeout(d,1600)}}(),document.addEventListener("click",t=>{const e=t.target.closest&&t.target.closest("a[data-lang]");if(e)try{localStorage.setItem("av-lang",e.getAttribute("data-lang"))}catch(t){}});
;
/* footer.js */
(() => {
  // The shared anchor handler scrolls the page but leaves keyboard focus behind.
  document.querySelectorAll('#contact a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.detail !== 0) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      if (!target.hasAttribute('tabindex')) {
        target.tabIndex = -1;
        target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once:true });
      }
      target.focus({ preventScroll:true });
    });
  });

  // Email always works as a link. Offer copying when the browser supports it.
  const copy = document.querySelector('#contact .ft-copy');
  if (!copy || !navigator.clipboard?.writeText) return;
  const link = copy.previousElementSibling;
  const status = copy.nextElementSibling;
  let reset;

  copy.hidden = false;
  copy.addEventListener('click', async () => {
    let success = false;
    try {
      await navigator.clipboard.writeText(link.textContent.trim());
      success = true;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(link);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    clearTimeout(reset);
    copy.classList.toggle('is-copied', success);
    status.textContent = success ? copy.dataset.success : copy.dataset.fail;
    reset = setTimeout(() => {
      status.textContent = '';
      copy.classList.remove('is-copied');
    }, success ? 1800 : 4000);
  });
})();

;

// Build pin geometry before the first scroll or anchor jump.
(function(){
  
    (()=>{
    const {$$,SY,tick,geo,reduce}=AV;
    const rows=$$(".mq__track").map(track=>({
      track, first:track.firstElementChild, sign:track.dataset.dir==="left"?1:-1,
      rate:parseFloat(track.dataset.speed)/25, copies:0
    }));
    if(!rows.length)return;
    const strip=rows[0].track.closest(".mq");
    let active=false, y=SY(), drift=0;
    function draw(){
      for(const row of rows){
        const cycle=(y*row.rate+drift)*row.sign;
        const percent=(Math.floor(cycle)-cycle)*100/row.copies;
        row.track.style.transform="translate3d("+percent.toFixed(5)+"%,0,0)";
      }
    }
    geo(()=>{
      const counts=rows.map(({track,first})=>
        first.offsetWidth?Math.max(2,1+Math.ceil((track.parentElement.clientWidth+1)/first.offsetWidth)):2);
      rows.forEach((row,i)=>{
        const {track,first}=row;
        const count=counts[i];
        if(row.copies===count)return;
        while(track.childElementCount>count)track.lastElementChild.remove();
        while(track.childElementCount<count){
          const copy=first.cloneNode(true);
          copy.setAttribute("aria-hidden","true");
          track.append(copy);
        }
        row.copies=count;
      });
      if(active)draw();
    });
    if(reduce)return;
    function toggle(on){
      if(on===active)return;
      active=on;
      if(on){y=SY();draw()}
      else rows.forEach(({track})=>track.style.transform="");
    }
    if("IntersectionObserver" in window){
      new IntersectionObserver(entries=>toggle(entries[entries.length-1].isIntersecting),
        {rootMargin:"144px 0px"}).observe(strip);
    }else toggle(true);
    tick((ms,dt)=>{
      if(!active)return;
      const target=SY();
      y+=(target-y)*Math.min(1,6*dt);
      if(Math.abs(target-y)<.02)y=target;
      drift=(drift+dt/208)%1;
      draw();
    });
  })(),(()=>{const{$:t,$$:e,clamp:n,SY:o,tick:a,geo:r,docTop:s,reduce:i}=AV,c=t("#statement"),l=c&&c.closest(".about"),d=t("#postpay");if(!c)return;const u=t("#about-pic"),f=l&&t(".about__in",l);
    if(u&&!i){
      const ids=["arca","zaria","leaf-field","skylingua","strata","vitok","apnea","bodybrush"];
      const images=e("i",u);
      let index=0,visible=!("IntersectionObserver" in window),since=0;
      if(!visible)new IntersectionObserver(items=>{
        visible=items[items.length-1].isIntersecting;
        since=0;
      }).observe(u);
      a(ms=>{
        if(!visible||l.style.visibility==="hidden"){since=0;return}
        if(!since){since=ms;return}
        if(ms-since<2300)return;
        since=ms;
        images[index%2].classList.remove("is-on");
        index=(index+1)%ids.length;
        images[index%2].className="cvt--"+ids[index]+" is-on";
      });
    }
    let m=0,p=1,h=-1,v=-1,g=0;
    r(()=>{
      if(!l||!f)return;
      const vh=AV.vh, top=s(l.parentElement), sticky=Math.min(0,vh-l.offsetHeight);
      let relative=0;
      for(let node=c;node&&node!==l;node=node.offsetParent)relative+=node.offsetTop;
      m=top+relative-.84*vh;
      p=Math.max(m+.3*vh,top-sticky-.1*vh);
      if(d)g=s(d);
      if(l.style.top!==sticky+"px")l.style.top=sticky+"px";
    });
    if(l&&f&&d&&!i)a(()=>{
      const progress=n(1-(g-o())/AV.vh);
      if(progress===v||(progress>0&&progress<1&&Math.abs(progress-v)<.001))return;
      v=progress;
      const k=progress*progress*(3-2*progress);
      const hide=progress>=.995;
      const shift=progress>0&&!hide;
      f.style.transform=shift?"translate3d(0,"+(-6*k).toFixed(2)+"vh,0) scale("+(1-.09*k).toFixed(4)+")":"";
      f.style.opacity=shift?(1-.78*k).toFixed(3):"";
      l.style.visibility=hide?"hidden":"";
    });
    if(i)return;const y=[],x=t=>[...t.childNodes].forEach(t=>{if(3===t.nodeType){const e=document.createDocumentFragment();t.nodeValue.split(/([ \t\n\r]+)/).forEach(t=>{if(!t)return;if(/^[ \t\n\r]+$/.test(t))return void e.appendChild(document.createTextNode(" "));const n=document.createElement("span");n.className="w",n.textContent=t,e.appendChild(n),y.push(n)}),t.replaceWith(e)}else 1===t.nodeType&&t.classList.contains("chip")?y.push(t):1===t.nodeType&&x(t)});x(c),c.classList.add("is-split");let b=[],previousLayout="";
    r(()=>{
      const mids=y.map(el=>el.offsetTop+el.offsetHeight/2);
      const layout=mids.join(",");
      if(layout===previousLayout)return;
      previousLayout=layout;
      const threshold=.5*parseFloat(getComputedStyle(c).fontSize)||20;
      b=[];
      let line,mid;
      y.forEach((el,index)=>{
        if(!line||Math.abs(mids[index]-mid)>threshold){
          line=[];b.push(line);mid=mids[index];
        }
        const delay=Math.min(26*line.length,180)+"ms";
        if(el.style.getPropertyValue("--wd")!==delay)el.style.setProperty("--wd",delay);
        line.push(el);
      });
      h=-1;
    });
    a(()=>{
      const pos=o();
      if(pos<m-.2*AV.vh||pos>p+1.5*AV.vh)return;
      const count=Math.floor(n((pos-m)/(p-m))*(b.length-1))+1;
      if(count===h)return;
      h=count;
      b.forEach((line,i)=>{
        if(line._on===(i<count))return;
        line._on=i<count;
        for(const word of line)word.classList.toggle("on",line._on);
      });
    });})(),(()=>{const{$:t,$$:e,clamp:n,SY:o,tick:a,reduce:r,docTop:s,scrollToY:i}=AV,c=t("#postpay");if(!c)return;const l=t("#pp-pin"),d=t("#pp-board"),u=t("#pp-fill"),f=e(".pp__col",c),m=e(".pp__gate",c),p=f.length,h={wait:"next",cur:"now",done:"paid"};let v="";const g=(t,e)=>{const n=t+"|"+e;n!==v&&(v=n,f.forEach((n,o)=>{const a=o<t?"done":o===t?"cur":"wait";n.dataset.st!==a&&(n.dataset.st=a);const r=n.querySelector(".pp__st span"),s=o===t&&e?"it's yours":"done"===a&&0===o?"free":h[a];r.textContent!==s&&(r.textContent=s)}),m.forEach((e,n)=>e.classList.toggle("is-paid",n<t)),d.classList.toggle("is-end",e),u.style.transform="scaleX("+(e?1:(t+.5)/p).toFixed(4)+")")};AV.paymentStep=g;const desktop=matchMedia("(min-width:1100px) and (min-height:621px)");
    let pinned=false,base=0,travel=1,tops=[],bottom=0,step=0,hold=0;
    let layout="",lastY=NaN,lastVH=0,lastStep=-1,snapTimer=0;
    const cancelSnap=()=>{clearTimeout(snapTimer);snapTimer=0};
    AV.geo(()=>{
      const vh=AV.vh;
      const natural=!r&&desktop.matches?d.offsetHeight:0;
      const scale=natural?Math.min(1,(vh-148)/natural):0;
      pinned=scale>=.74;
      const next=pinned?[vh,natural,scale.toFixed(4)].join("|"):"flow";
      if(layout!==next){
        cancelSnap();
        const hadLayout=!!layout;
        layout=next;
        travel=Math.max(1,Math.round(vh*2));
        c.classList.toggle("pp--pin",pinned);
        l.style.height=pinned?(vh+travel)+"px":"";
        d.style.transform=pinned&&scale<1?"scale("+scale.toFixed(4)+")":"";
        if(pinned)l.style.setProperty("--pp-board-height",(natural*scale).toFixed(2)+"px");
        else l.style.removeProperty("--pp-board-height");
        if(hadLayout||pinned)AV.geoReq();
      }
      base=s(l);
      if(!pinned){
        const boxes=f.map(el=>el.getBoundingClientRect());
        const y=scrollY;
        tops=boxes.map(box=>box.top+y);
        bottom=boxes[p-1].bottom+y;
        if(tops[0]===tops[p-1])tops=tops.map((top,i)=>top+i*(bottom-top)/p);
      }
      lastY=NaN;
    });
    if(r)u.style.transition="none";
    a(ms=>{
      if(c.classList.contains("has-story"))return;
      const y=o(),vh=AV.vh;
      if(!pinned){
        if(y===lastY&&vh===lastVH)return;
        lastY=y;lastVH=vh;
        let active=0;
        for(let i=1;i<p;i++)if(tops[i]<y+.62*vh)active=i;
        g(active,active===p-1&&bottom-y<.72*vh);
        return;
      }
      const progress=(y-base)/travel;
      const target=Math.min(p-1,Math.floor(n(progress/.9)*p));
      if(progress<=0||progress>=1||AV.jumping){step=target;hold=0}
      else if(step!==target&&ms>=hold){step+=Math.sign(target-step);hold=ms+560}
      if(y===lastY&&step===lastStep)return;
      lastY=y;lastStep=step;
      g(step,progress>=.97&&step===p-1);
    });
    if(!r&&AV.fine){
      // A settled wheel gesture may centre a stage. Fragment navigation,
      // touch input, restoring a tab or dragging the scrollbar must never do so.
      function queue(){
        const anchor=o();
        snapTimer=setTimeout(()=>{
          snapTimer=0;
          if(!pinned||document.hidden||AV.jumping)return;
          const y=o(),pos=(y-base)/travel;
          if(pos<=.45/p||pos>=.985)return;
          if(Math.abs(y-anchor)>1){queue();return}
          const center=(Math.min(p-1,Math.floor(pos*p/.9))+.5)*.9/p;
          const dest=base+(1-pos<Math.abs(pos-center)?1:center)*travel;
          if(Math.abs(dest-y)>=6)i(dest,{duration:.75});
        },170);
      }
      addEventListener("wheel",event=>{
        if(snapTimer)cancelSnap();
        if(!pinned||event.ctrlKey||!event.deltaY||AV.jumping)return;
        const y=o();
        if(y>=base-AV.vh*.4&&y<=base+travel+AV.vh*.4)queue();
      },{passive:true});
      for(const event of ["pointerdown","touchstart","keydown","hashchange","blur"]){
        addEventListener(event,cancelSnap,{capture:true,passive:true});
      }
    }})(),(()=>{const{$:t,$$:e,clamp:n,sstep:o,SY:a,tick:r,geo:s,docTop:i,fine:c,reduce:l,split:d,stagger:u}=AV,f=t("#fly"),m=t("#fly-stick"),p=t("#fly-scene"),h=t("#fly-rig"),v=t("#fly-cap"),g=t("#fly-t"),y=t("#wk"),x=t("#fly-neb"),b=x&&x.querySelector("canvas");if(!(f&&h&&y&&f.getClientRects().length))return;const w=e(".fly__it",h).map((t,e)=>({el:t,i:e,k:t.dataset.k,o:-1,on:!1,ar:parseFloat(t.style.getPropertyValue("--ar"))||0,win:t.classList.contains("fly__it--win")})),A=e(".wk__fade,.wk__reel,.wk__meta",y);
    for(const card of w){
      const image=card.el.querySelector("img");
      if(!image||image.complete&&image.naturalWidth)continue;
      card.el.classList.add("wait-image");
      const show=()=>card.el.classList.remove("wait-image");
      image.addEventListener("load",()=>{if(image.decode)image.decode().then(show,show);else show()},{once:true});
    }
    const L={d:{tgt:[330,12,-4],pan:[.18,.9],pb:[.38,0,.42,1],dive:.5,tf:[.5,.64],cap:[.33,.45],sw:18,rad:24,cards:[["strata",0,-38,-36,24,.9,-.4,-1],["leaf-field-d",0,-42,38,21,.75,1.2,-1],["bodybrush",0,40,38,24,.95,.8,-1],["zaria-d",0,44,-31,16,.8,-.2,-1],["arca",0,6,-35,13,1.7,-.3,-1],["skylingua",0,-12,35,13,1.45,.6,-1],["vitok-m",0,24,-20,7.5,2.1,0,-1],["apnea-d",0,18,30,12,2.2,.4,-1],["northwall",.3,30,-30,14,1.3,.3,-1],["keld",.347,22,32,12,2,.3,-1],["arca-m",.395,34,-6,9,2.8,.1,-1],["uniform",.443,8,33,15,1,.5,-1],["charge-m",.49,20,-32,12,2,.3,-1],["kadr",.528,-10,-28,13,1.2,.4,-1],["northwall-m",.566,26,30,9,2.3,.2,-1],["sylva-m",.604,32,8,10,2.8,.1,-1],["kadr-m",.642,0,32,13,1.3,.4,-1],["uniform-d",.68,-18,-30,12,1.5,.3,-1],["keld-m","T",-.62,-.46,22,3,0,-1],["skylingua-m","T",.64,-.5,18,3.3,0,-1],["strata-d","T",.6,.52,20,3.1,0,-1],["zaria-m","T",-.66,.5,22,3.4,0,-1],["bodybrush-d","T",.1,-.6,16,3.6,0,-1],["charge-d","T",-.12,.64,14,3.7,0,-1]]},m:{tgt:[290,16,-3.2],pan:[.2,.9],pb:[.38,0,.42,1],dive:.52,tf:[.52,.66],cap:[.36,.48],sw:16,rad:18,cards:[["leaf-field-d",0,-28,32,46,.8,1.1,-1],["strata",0,30,28,48,.9,.8,-1],["apnea-d",0,30,-4,40,1,-.3,-1],["zaria-d",0,-34,2,30,.75,-.1,-1],["arca",0,-30,16,34,1.6,0,-1],["skylingua",0,2,40,34,1.9,.6,-1],["uniform",.32,26,14,32,1.4,.4,-1],["vitok-m",.392,-12,-2,22,2.2,.2,-1],["kadr",.464,24,34,30,1.2,.4,-1],["northwall",.536,-20,22,26,1.8,.3,-1],["charge-m",.608,28,30,24,2,.2,-1],["kadr-m",.68,-6,36,30,1.3,.4,-1],["keld-m","T",-.6,-.4,40,2.9,0,-1],["sylva-m","T",.6,-.36,36,3,0,-1],["arca-m","T",.55,.44,34,2.8,0,-1],["bodybrush-d","T",-.55,.46,36,3,0,-1]]}},T=(t,e,n,o)=>{const a=(t,e)=>1-3*e+3*t,r=(t,e)=>3*e-6*t,s=t=>3*t,i=e=>((a(t,n)*e+r(t,n))*e+s(t))*e,c=e=>3*a(t,n)*e*e+2*r(t,n)*e+s(t);return t=>{if(t<=0)return 0;if(t>=1)return 1;let n=t;for(let e=0;e<8;e++){const e=c(n);if(Math.abs(e)<1e-6)break;n-=(i(n)-t)/e,n=n<0?0:n>1?1:n}return(t=>((a(e,o)*t+r(e,o))*t+s(e))*t)(n)}},k={d:T(...L.d.pb),m:T(...L.m.pb)},_=(t,e)=>{const n=43758.5453*Math.sin(12.9898*t+78.233*e);return n-Math.floor(n)};let S=L.d,F=1,C=1,V=1300,R=0,I=1,q=!1,P=!1,D=.5,O=4,B=0,H=0,N=0,z=-1,Y=0,$=0,W=0,G=0,X="",U=null,j=!1,K="",Q="",Z="";const J=t=>k[q?"m":"d"](n((t-S.pan[0])/(S.pan[1]-S.pan[0]))),tt=t=>{return e=n((t-S.dive)/(1-S.dive)),(1-Math.cos(Math.PI*e))/2;var e};if(s(()=>{q=AV.vw<900,S=q?L.m:L.d,F=m.offsetWidth||AV.vw,C=m.offsetHeight||AV.vh,V=Math.round(.9*Math.max(F,C)),R=i(f),I=Math.max(1,f.offsetHeight-C),O=-S.tgt[2],B=S.tgt[0]*F/100,H=S.tgt[1]*C/100,N=-O*V,D=g?n((g.offsetTop+g.offsetHeight/2)/C,.1,.9):.5;
         const size=F+"x"+C;
         if(p._flightSize===size)return;
         p._flightSize=size;
         p.style.perspective=P?"none":V+"px";
         h.style.transformStyle=P?"flat":"preserve-3d";
         if(P)h.style.transform="none";
         const t={};S.cards.forEach(e=>{t[e[0]]=e}),w.forEach(e=>{const o=t[e.k];if(e.c=o,!o)return e.el.style.display="none",void(e.on=!1);const[,a,r,s,i,c,l,d]=o,u=_(e.i,1),f=_(e.i,2),m=_(e.i,3),p=e.ar||1.333;let h,v,g,y,x;if("T"===a)h=B+r*F,v=H+s*C,g=i/100*F,y=60*r,x=60*s;else{const t=V/(V-(-c*V+l*V*a+(b=a,(O+1-Math.pow(O+1,1-tt(b)))*V)));h=B*J(a)+r/100*F/t,v=H*J(a)+s/100*C/t,g=i/100*F/t,y=r,x=s}var b;const w=e.win?g*(.061+.978/p+.011):g/p;Object.assign(e,{w:g,h:w,x:h,y:v,z:-c*V,vz:l*V,a:d,ring:"T"===a,ry:n(.62*-y+10*(u-.5),-27,27),rx:n(.36*x+6*(f-.5),-14,14),rz:6*(m-.5),vr:(e.i%2?1:-1)*(7+9*f),orR:(.012+.016*m)*F,orF:6.28*u,orS:(e.i%3?1:-1)*(1.6+1.4*f),wa:9+7*m,w1:.5+.35*u,w2:.38+.3*f,w3:.3+.25*m,p1:6.28*f,p2:6.28*m,p3:6.28*u}),e.el.style.zIndex=P?String(Math.round(100-12*c+4*l)):"",e.el.style.display="",e.el.style.width=g.toFixed(1)+"px",e.el.style.height=w.toFixed(1)+"px",e.el.style.setProperty("--sh",Math.round(122+2.2*e.ry)+"deg")}),X="",K="",Q="",Z=""}),g&&!l){u(d(g),560),g.classList.add("rv-l")}const st=t=>{const e=J(t),n=tt(t);return{X:-B*e,Y:-H*e,Z:(O+1-Math.pow(O+1,1-n))*V,u:n}},it=(t,e,a,r,s)=>{const i=t.a<0?1:o(n((e-t.a)/.12)),c=t.orS*e+t.orF,l=S.sw*Math.PI/180*a.u;let d=t.x+t.orR*(Math.cos(c)-Math.cos(t.orF)),u=t.y+t.orR*(Math.sin(c)-Math.sin(t.orF));if(l){const t=d-B,e=u-H,o=l*n(1-Math.hypot(t/F,e/C)/1.4);if(o){const n=Math.cos(o),a=Math.sin(o);d=B+t*n-e*a,u=H+t*a+e*n}}const f=t.z+t.vz*e-.7*(1-i)*V;let m=t.ry+t.vr*e,p=t.rx+.3*t.vr*e,h=t.rz;s&&(d+=t.wa*Math.sin(r*t.w1+t.p1),u+=.8*t.wa*Math.sin(r*t.w2+t.p2),m+=1.6*Math.sin(r*t.w3+t.p3),h+=.8*Math.sin(r*t.w2+t.p1));const v=f+a.Z,g=v/V;let y=i*Math.min((t=>o(n((t+4.4)/2.6)))(g),(t=>1-o(n((t+.12)/.42)))(g));if(y>.004&&v<.9*V){const e=V/(V-v),n=(d+a.X)*e,o=(u+a.Y)*e,r=t.w*e*.62,s=t.h*e*.62;(n+r<.55*-F||n-r>.55*F||o+s<.55*-C||o-s>.55*C)&&(y=0)}else y=0;if(!y&&!At)return{o:0,tr:""};
    if(P){
      const k=1/Math.max(.66,1-g);
      const left=((d+a.X)*k-t.w/2).toFixed(2),top=((u+a.Y)*k-t.h/2).toFixed(2);
      const sx=(k*Math.cos(m*Math.PI/180)).toFixed(5),sy=(k*Math.cos(p*Math.PI/180)).toFixed(5);
      return {o:Math.round(200*y)/200,tr:"translate("+left+"px,"+top+"px) rotate("+h.toFixed(2)+"deg) scale("+sx+","+sy+")"}
    }
    return{o:Math.round(200*y)/200,tr:"translate3d("+(d-t.w/2).toFixed(1)+"px,"+(u-t.h/2).toFixed(1)+"px,"+f.toFixed(1)+"px) rotateY("+m.toFixed(2)+"deg) rotateX("+p.toFixed(2)+"deg) rotateZ("+h.toFixed(2)+"deg)"}},ct=t=>o(n((t-S.tf[0])/(S.tf[1]-S.tf[0]))),lt=(t,e)=>"perspective("+V+"px) "+e+"translate3d("+(B+t.X).toFixed(1)+"px,"+(H+t.Y).toFixed(1)+"px,"+(N+t.Z).toFixed(1)+"px)",dt=t=>V/(V-(N+t.Z)),ft=t=>o(n((dt(t)-.55)/.4)),pt=(t,e)=>{const a=o(n((t-S.cap[0])/(S.cap[1]-S.cap[0])));return{k:a,tr:a>0?"translate3d("+(.03*e.X).toFixed(1)+"px,"+(46*-a).toFixed(1)+"px,0)":"none"}};"IntersectionObserver"in window?new IntersectionObserver(t=>{P=t[0].isIntersecting},{rootMargin:"200px 0px"}).observe(f):P=!0,c&&!l&&addEventListener("pointermove",t=>{W=t.clientX/AV.vw*2-1,G=t.clientY/AV.vh*2-1},{passive:!0});const ht=(t,e,n)=>{t["_"+e]!==n&&(t["_"+e]=n,t.style[e]=n)},vt=(t,e)=>{e!==t.on&&(t.on=e,t.el.style.visibility=e?"visible":"")},gt=t=>{U!==t&&(U=t,y.classList.toggle("is-mini",t),y.dispatchEvent(new CustomEvent(t?"wk:mini":"wk:full")))},yt=(t,e,n)=>{
        gt(true);
        const transform=lt(t,e);
        if(transform!==y._tr)y.style.transform=y._tr=transform;
        const alpha=n>=1?"":n.toFixed(3);
        if(alpha!==Q){Q=alpha;y.style.opacity=alpha;y.style.visibility=n<=0?"hidden":""}
        const fade=ft(t).toFixed(3);for(const node of A)ht(node,"opacity",fade)
      },xt=()=>{
        if(U===false)return;
        gt(false);y.style.transform="";y._tr="";Q="";y.style.visibility="";y.style.opacity="";
        for(const node of A){node.style.opacity="";node._opacity=""}
      },wt={X:0,Y:0,Z:0,u:0},At=!c&&!l&&"function"==typeof ViewTimeline&&!!Element.prototype.animate&&"rangeStart"in Animation.prototype;let Et=null,Mt="";const Lt=()=>{const t=F+"x"+C+"|"+V+"|"+q;if(Et&&t===Mt)return!0;let e;Et&&(Et.all.forEach(t=>{try{t.cancel()}catch(t){}}),Et=null,Mt="");try{e=new ViewTimeline({subject:f,axis:"block"})}catch(t){return!1}const n={rig:[],cap:[],wk:[],fade:[],cards:w.map(()=>[])};
      for(let frame=0;frame<=96;frame++){
        const a=frame/96,pos=st(a),label=pt(a,pos);
        n.rig.push({offset:a,transform:"translate3d("+pos.X.toFixed(1)+"px,"+pos.Y.toFixed(1)+"px,"+pos.Z.toFixed(1)+"px)"});
        w.forEach((card,j)=>{
          if(!card.c)return;
          const val=it(card,a,pos,0,false);
          n.cards[j].push({offset:a,transform:val.tr,opacity:val.o})
        });
        n.wk.push({offset:a,transform:lt(pos,""),opacity:ct(a)});
        n.fade.push({offset:a,opacity:ft(pos)});
        n.cap.push({offset:a,opacity:1-label.k,transform:label.tr})
      }
      const opts={timeline:e,rangeStart:"contain 0%",rangeEnd:"contain "+I+"px",fill:"both",easing:"linear"};
      const all=[],play=(node,frames,end)=>{
        const fx=node.animate(frames,end?{...opts,fill:"backwards"}:opts);
        all.push(fx);return fx
      };
      try{
        for(const node of [h,y,v,...A])if(node){
          node.style.transform="";node.style.opacity="";node.style.visibility="";
          node._transform=node._opacity=node._visibility=void 0
        }
        y._tr="";Q="";
        if(!P)play(h,n.rig);
        w.forEach((card,j)=>{
          if(!card.c)return;
          const frames=n.cards[j];
          let first=frames.findIndex(x=>x.opacity>0),last=frames.length-1;
          if(first<0){card.on=false;card.el.style.visibility="";card.el.style.opacity="0";return}
          while(last>first&&!frames[last].opacity)last--;
          const active=frames.slice(Math.max(0,first-1),last+2);
          if(active[0].offset>0)active.unshift({...active[0],offset:0});
          const tail=active[active.length-1];
          if(tail.offset<1)active.push({...tail,offset:1});
          card.el.style.visibility="visible";card.on=true;card.o=-1;
          card.el.style.opacity="";card.el.style.transform="";play(card.el,active)
        });
        const camera=play(y,n.wk,true);
        A.forEach(layer=>play(layer,n.fade,true));if(v)play(v,n.cap);
        if(camera.rangeStart?.rangeName!=="contain")throw Error("Timeline range");
        Et={all,full:null};Mt=t;
      }catch(err){
        all.forEach(a=>a.cancel());Et=null;
        w.forEach(card=>{card.on=false;card.o=-1;card.el.style.visibility="";card.el.style.opacity=""});
        return false
      }
      return true
    },Tt=()=>{
      if(!Et)return;
      const full=a()>=R+I-.5;
      if(full!==Et.full){Et.full=full;gt(!full);m.classList.toggle("is-gone",full)}
    };
    let parked=0,flightReady=false,kt=!1;
    const buildFlight=()=>{Lt()?Tt():(X="",U=null)};
    AV.geo(()=>{parked=0;kt=false;if(flightReady)buildFlight()});
    if(At){
      const begin=()=>{if(!flightReady){flightReady=true;buildFlight()}};
      const schedule=()=>{if(flightReady||navigator.connection?.saveData||/(^|-)2g$/.test(navigator.connection?.effectiveType||""))return;
        if(window.requestIdleCallback)requestIdleCallback(begin,{timeout:2100});else setTimeout(begin,380)};
      window.addEventListener("av:deck-ready",schedule,{once:true});
      AV.onView(f,begin,Math.ceil(Math.max(650,AV.vh)*3)+"px 0px")
    }
    r((t,e)=>{const r=a();if(Et)return Tt(),void(!j&&n((r-R)/C)>1-D&&(j=!0,v.classList.add("is-in"),g&&g.classList.add("is-in")));P=r>=R-C-200&&r<R+I+C+200;if(!P){const side=r>R?1:-1;if(side===parked)return;parked=side;kt=false;X=""}else parked=0;const s=n((r-R)/I);if(z=z<0?s:z+(s-z)*(1-Math.exp(-e*(q?22:14))),(Math.abs(s-z)<1e-4||s===1&&z>.996||s===0&&z<.004)&&(z=s),!P)return void(r>R?(z=1,xt(),m.classList.add("is-gone")):(z=0,yt(wt,"",0)));if(r<R-2){if(kt)return;kt=!0;z=0}else kt=!1;const i=n((r-R)/C);!j&&i>1-D&&(j=!0,v.classList.add("is-in"),g&&g.classList.add("is-in"));const d=c&&!l&&P&&z<1;if(c){const t=Math.min(1,2.6*e);Y+=(1.3*-G-Y)*t,$+=(2*W-$)*t}const u=z.toFixed(4)+"|"+Y.toFixed(3)+"|"+$.toFixed(3)+"|"+F+"|"+C;if(u===X&&!d)return;X=u;const f=st(z),p=1-o(n((z-.8)/.18)),y=c&&p>0?"rotateX("+(Y*p).toFixed(3)+"deg) rotateY("+($*p).toFixed(3)+"deg) ":"";if(!P)h.style.transform=y+"translate3d("+f.X.toFixed(1)+"px,"+f.Y.toFixed(1)+"px,"+f.Z.toFixed(1)+"px)";const x=t/1e3;for(const t of w){if(!t.c)continue;const e=it(t,z,f,x,d);vt(t,e.o>0),e.o<=0||(e.o!==t.o&&(t.o=e.o,t.el.style.opacity=e.o),ht(t.el,"transform",e.tr))}z<.9995?yt(f,y,ct(z)):xt();const b=pt(z,f);ht(v,"opacity",(1-b.k).toFixed(3)),ht(v,"visibility",b.k<1?"":"hidden"),ht(v,"transform",b.k>0?b.tr:""),m.classList.toggle("is-gone",z>=.9995)})})(),(()=>{const{$:t,$$:e,sstep:n,SY:o,tick:a,reduce:r,docTop:s,scrollToY:i,geo:c,corners:l}=AV,d=t("#wk"),u=t("#works"),f=t("#wk-spacer");if(!d||!u||!f)return;const m=t("#wk-3d"),p=m?e(".wcard",m):[],h=p.length;if(!h)return;const v=t("#wk-list"),g=v?e("li",v):[],y=t("#wk-i"),x=t("#wk-name"),b=t("#wk-tag"),w=t("#wk-go"),A=(w&&w.querySelector("span")||w||{textContent:""}).textContent.trim(),E=t("#wk-rig"),M=t("#wk-scr"),L=t("#wks-st"),T=L?[...L.children]:[],k=T.map(t=>t.querySelector(".wks__dim")),_=e(".wk__glow",d),S=e(".wkl__spill",d),F=p.map(t=>t.dataset.key),C=F.map(t=>window.AV_CASES&&AV_CASES[t]&&AV_CASES[t].c||["#0B0A12","#3B2EF0","#B9B2FF"]),V=()=>AV.vw<900;let R=V();const I=(t,e,n)=>t<e?e:t>n?n:t,q=()=>document.timeline&&null!=document.timeline.currentTime?document.timeline.currentTime:performance.now(),P=!r&&!!p[0].animate,D=.22;let O=0,B=0,H=1,N=1,z=600,Y=40,$=400,W=760,G=-220,X=-620,U=1800;let j=.86;const K=l(d,"tl tr");let Q=-1,Z=!1,J=!1,tt=-1,et=0,nt=null,ot=-.22,at=0,rt=0,st=6,it=-12,ct="",lt="",dt=-1;let touchDeck=!AV.fine;
      const ut=t=>O+(t+D)*N,ft=t=>(t-O)/N-D,mt=t=>{
      if(touchDeck||R){
        if(bt.T>=0&&Math.abs(t-bt.T)<.55)return bt.T;
        return I(Math.round(t),0,h-1)
      }
      let e=Math.round(t);const n=t-dt;return dt>=0&&e===dt&&Math.abs(n)>.235&&(e=dt+(n>0?1:-1)),I(e,0,h-1)},pt=1.48,ht=t=>{
  // The full-size reel uses a responsive pitch, centred on the display.
    const distance=Math.min(Math.abs(t),1.6),side=Math.sign(t);
    const focus=n(I((distance-.42)/.53,0,1)),fade=1-n(I((distance-1)/.45,0,1));
    const offset=side*(distance<=1?distance:1+(distance-1)*.84);
    const scale=1.18-.18*focus-.22*Math.max(0,distance-1);
    // Lay the artwork flat at rest to keep the smaller captions sharp.
    const tilt=-side*8*(1-focus*fade);
    return {t:"translate3d(0,"+(offset*100).toFixed(3)+"%,0) rotateX("+tilt.toFixed(2)+"deg) scale("+scale.toFixed(4)+")",o:.90*focus*fade}
  }
,vt=1000/60,gt=1/240,yt=4,xt=()=>R?9.5:9,bt={q:0,v:0,r:0,T:-1,P:null,endTO:0,winTO:0,last:-1e9};function wt(t){const e=bt.P;if(!e)return{q:bt.q,v:0,r:bt.q};const n=(t-e.t0)/vt,o=e.Q.length-1;if(n<=0)return{q:e.Q[0],v:e.V[0],r:e.R[0]};if(n>=o)return{q:e.Q[o],v:0,r:e.R[o]};const a=0|n,r=n-a;return{q:e.Q[a]+(e.Q[a+1]-e.Q[a])*r,v:e.V[a]+(e.V[a+1]-e.V[a])*r,r:e.R[a]+(e.R[a+1]-e.R[a])*r}}const At=(t,e,n)=>{const o=ht(t-e),a=1-.22*Math.min(1,Math.abs(n)/xt());return{transform:o.t,opacity:+(o.o*a).toFixed(3)}},Et=t=>"translate3d(0,"+(100*I(t,-1.02,1.02)).toFixed(2)+"%,0)",Mt=t=>+Math.min(.24,.28*Math.abs(t)).toFixed(3),Lt=t=>{t._a&&(t._a.cancel(),t._a=null),t._on&&(t._on=!1,t.style.visibility="",t.style.opacity="",t.style.transform="")},Tt=(t,e)=>{t._a&&(t._a.forEach(t=>t.cancel()),t._a=null),t._on&&(t._on=!1,t.style.visibility="",t.style.transform="",k[e]&&(k[e].style.opacity=""),function(t){Nt.forEach(e=>{e.parentNode!==t||e.paused||e.pause()})}(t))};function kt(t){clearTimeout(bt.endTO),clearTimeout(bt.winTO),bt.P=null,bt.q=bt.r=t,bt.v=0,bt.T=t,p.forEach((e,n)=>{const o=n-t;if(Math.abs(o)>=pt)return void Lt(e);e._a&&(e._a.cancel(),e._a=null);const a=ht(o);e._on=!0,e.style.visibility="visible",e.style.transform=a.t,e.style.opacity=a.o.toFixed(3)}),T.forEach((e,n)=>{n===t?(e._a&&(e._a.forEach(t=>t.cancel()),e._a=null),(Z||J)&&Yt(e),e._on=!0,e.style.visibility="visible",e.style.transform="none",k[n]&&(k[n].style.opacity="0")):Tt(e,n)})}function _t(t,e){const n=t.Q.length-1,o=Math.min(n,e+36),a=o-e+1,r=t.t0+e*vt;let s=1/0,i=-1/0;for(let n=e;n<=o;n++){const e=t.Q[n];e<s&&(s=e),e>i&&(i=e)}const c={duration:Math.max(1,(o-e)*vt),easing:"linear",fill:"both"};p.forEach((n,o)=>{if(o<=s-pt||o>=i+pt)return void Lt(n);if(n._a&&(n._a.cancel(),n._a=null),n._on||(n._on=!0,n.style.visibility="visible"),o<=s-pt||o>=i+pt){const t=ht(o-(o<s?s:i));return n.style.transform=t.t,void(n.style.opacity="0")}const l=new Array(a);for(let n=0;n<a;n++)l[n]=At(o,t.Q[e+n],t.V[e+n]);const d=n.animate(l,c);d.startTime=r,n._a=d}),T.forEach((n,o)=>{if(o<=s-1||o>=i+1)return void Tt(n,o);n._a&&(n._a.forEach(t=>t.cancel()),n._a=null),Yt(n);const l=new Array(a),d=new Array(a);for(let n=0;n<a;n++){const a=o-t.Q[e+n];l[n]={transform:Et(a)},d[n]={opacity:Mt(a)}}n._on||(n._on=!0,n.style.visibility="visible");const u=n.animate(l,c);if(u.startTime=r,n._a=[u],k[o]){const t=k[o].animate(d,c);t.startTime=r,n._a.push(t)}}),clearTimeout(bt.winTO),o<n&&(bt.winTO=setTimeout(()=>{bt.P===t&&_t(t,Math.min(n-1,Math.floor((q()-t.t0)/vt)))},Math.max(0,r+(o-e)*vt-120-q())))}function St(t,e){if((t=I(t,0,h-1))===bt.T)return;const n=wt(e);if(bt.T=t,bt.last=e,!P||!Z)return kt(t),void ee(t);if(Math.abs(t-n.q)<.001&&Math.abs(n.v)<.01)return kt(t),void ee(t);const o=function(t,e,n,o){const a=[t],r=[e],s=[n],i=xt();for(let c=1;c<300;c++){for(let a=0;a<yt;a++)t+=(e+=(225*((n+=I((o-n)/.09,-i,i)*gt)-t)-30*e)*gt)*gt;if(a.push(t),r.push(e),s.push(n),Math.abs(o-t)<.0008&&Math.abs(e)<.008&&Math.abs(o-n)<.0008)break}const c=a.length-1;return a[c]=o,r[c]=0,s[c]=o,{Q:a,V:r,R:s}}(n.q,n.v,n.r,t);o.t0=e,o.dur=(o.Q.length-1)*vt,bt.P=o,_t(o,0),clearTimeout(bt.endTO),bt.endTO=setTimeout(()=>{bt.P===o&&(kt(t),ee(t))},Math.max(0,o.t0+o.dur-q())+30)}const Ft=(t,e)=>{const n=parseInt(t.slice(1),16);return"rgba("+(n>>16&255)+","+(n>>8&255)+","+(255&n)+","+e+")"};let Ct=0;_.forEach(t=>{t.width=160,t.height=100});function Vt(t,e){if(!_.length)return;const n=_[Ct],o=_[1-Ct],a=S[Ct],s=S[1-Ct];((t,e)=>{const n=t.getContext&&t.getContext("2d");if(!n)return;const o=t.width,a=t.height,[,r,s]=C[e];n.clearRect(0,0,o,a);const i=o/2,c=a*(R?.46:.44);let l=n.createRadialGradient(i,c,0,i,c,.52*o);l.addColorStop(0,Ft(s,.4)),l.addColorStop(.3,Ft(r,.42)),l.addColorStop(.66,Ft(r,.1)),l.addColorStop(1,Ft(r,0)),n.fillStyle=l,n.fillRect(0,0,o,a),n.save(),n.translate(i,a*(R?.7:.78)),n.scale(1,.32),l=n.createRadialGradient(0,0,0,0,0,.3*o),l.addColorStop(0,Ft(s,.22)),l.addColorStop(1,Ft(s,0)),n.fillStyle=l,n.beginPath(),n.arc(0,0,.3*o,0,6.2832),n.fill(),n.restore()})(o,t),s&&s.style.setProperty("--sp",Ft(C[t][2],.42)),Ct=1-Ct,[n,o,a,s].forEach(t=>{t&&(t.style.transition=e||r?"none":"")}),o.style.opacity="1",n.style.opacity="0",s&&(s.style.opacity="1"),a&&(a.style.opacity="0")}let Rt=-1,It=-1e9,qt=0;const Pt=(t,e)=>{if(clearTimeout(qt),t===Rt)return;const n=q(),o=It+900-n;!e&&o>0?qt=setTimeout(()=>Pt(t),o):(Rt=t,It=n,Vt(t,e))},Dt=navigator.connection||{},Ot=!r&&!Dt.saveData&&!/(^|-)2g$/.test(Dt.effectiveType||""),Bt=()=>!R&&(devicePixelRatio||1)>=1.3&&(!Dt.effectiveType||"4g"===Dt.effectiveType),Ht=new Set,Nt=[],zt=()=>{const t=document.createElement("video");return t.muted=!0,t.defaultMuted=!0,t.loop=!0,t.playsInline=!0,t.preload="none",t.disablePictureInPicture=!0,t.disableRemotePlayback=!0,t.setAttribute("muted",""),t.setAttribute("playsinline",""),t.setAttribute("disablepictureinpicture",""),t.setAttribute("disableremoteplayback",""),t.setAttribute("aria-hidden","true"),t._k=-1,Nt.push(t),t},Yt=t=>{const e=t&&t.querySelector("img");return e&&!e.getAttribute("src")&&e.dataset.src&&(e.src=e.dataset.src,e.decode&&e.decode().catch(()=>{})),e};let $t=0;const Wt=(t,e)=>{if(document.hidden||!Z||Ut||bt.P||Gt()||Q!==e||t._k!==e)return;const n=t.play(),o=()=>{t._k!==e||Q!==e||bt.P||t.classList.add("is-on")};n?n.then(o).catch(()=>{}):o()},Gt=()=>d.classList.contains("is-mini");let Xt=1/0,Ut=!1;function jt(t){if(!Ot||document.hidden||!Z||Ut||t!==Q||bt.P||Gt())return;const e=T[t],n=F[t];if(!e||Ht.has(n))return;let o=Nt.find(e=>e._k===t);if(o)return o.parentNode!==e&&e.appendChild(o),void(o.readyState>=2?Wt(o,t):o.addEventListener("canplay",()=>{o._k===t&&Q===t&&Z&&Wt(o,t)},{once:!0}));if(o=Nt.find(n=>n.parentNode!==e&&n._k!==t&&(!n.parentNode||"visible"!==n.parentNode.style.visibility))||(Nt.length<2?zt():Nt.find(e=>e._k!==t)),!o)return;o.pause(),o.classList.remove("is-on"),o._k=t,e.appendChild(o);const a=()=>{o.removeEventListener("canplay",a),o._k===t&&Q===t&&Z&&Wt(o,t)};o.onerror=()=>{Ht.add(n),o._k===t&&(o._k=-1,o.classList.remove("is-on"),o.remove())},o.addEventListener("canplay",a);const r=Bt();var s;o.src="../video/cases/"+n+(r?"":"-m")+(((s=(r?{apnea:"a0948667",arca:"e6f26742",bodybrush:"79bd598a",charge:"b471a4eb",kadr:"51566989",keld:"eec7f9dc","leaf-field":"ac38fcb1",northwall:"4f599dab",skylingua:"538edfb7",strata:"47cecd71",sylva:"32f9ed12",uniform:"e897c485",vitok:"0efc9c83",zaria:"246c8845"}:{apnea:"77c84fcd",arca:"5e7bdd55",bodybrush:"2859fb85",charge:"7ad2ec6c",kadr:"a7510fdd",keld:"154908bd","leaf-field":"134be7fb",northwall:"66aeccce",skylingua:"ca608147",strata:"7cb92894",sylva:"c93857b6",uniform:"a919071a",vitok:"3c2e1c49",zaria:"1fd4d661"})[n])?"."+s:"")+".mp4#t=1.6"),o.load()}M&&M.addEventListener("click",t=>{Q<0&&t.preventDefault()});const Kt=(t,e,n)=>{r||n||!t.animate?t.textContent=e:(t.innerHTML=[...e].map(t=>"<span>"+(" "===t?"&nbsp;":t.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[t])))+"</span>").join(""),[...t.children].forEach((t,e)=>t.animate([{opacity:0,transform:"translate3d(0,32%,0)"},{opacity:1,transform:"translate3d(0,0,0)"}],{duration:380,delay:10*e,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"})))};let Qt=0;const Jt=(t,e,n)=>{const o=p[t];Kt(x,o.dataset.name,n||e),b&&(clearTimeout(Qt),n||e||r?(b.textContent=o.dataset.tag,b.classList.remove("is-swap")):(b.classList.add("is-swap"),Qt=setTimeout(()=>{b.textContent=o.dataset.tag,b.classList.remove("is-swap")},95))),w&&(w.href=o.href,w.setAttribute("aria-label",A+" "+o.dataset.name)),M&&(M.href=o.href),y&&(y.textContent=String(t+1).padStart(2,"0")),g.forEach((e,n)=>e.classList.toggle("is-on",n===t)),p.forEach((e,n)=>{const o=n===t,a=o?0:-1;e.classList.toggle("is-cur",o),e.classList.toggle("is-neighbour",Math.abs(n-t)===1),e.tabIndex!==a&&(e.tabIndex=a)});const a=document.activeElement;a&&a!==o&&a.classList&&a.classList.contains("wcard")&&d.contains(a)&&o.focus({preventScroll:!0})};function te(t,e,n){t!==Q&&(Q=t,Z&&nearby(t),Jt(t,e>4.5,n),Pt(t,n),clearTimeout($t),Nt.forEach(e=>{e._k===t||e.paused||e.pause(),e._k!==t&&e.classList.remove("is-on")}))}function ee(t){t!==Q&&te(t,0,!Z),clearTimeout($t),$t=setTimeout(()=>jt(t),R?200:135)}function nearby(index){
        if(index<0)return;
        for(const j of [index,index+1,index-1,index+2,index-2]){
          Yt(T[j])
        }
      }
      const ne=()=>{J=true;nearby(Math.max(0,Q))};
      let queueStarted=false;
      const preloadScreens=()=>{
        if(queueStarted||document.hidden||Dt.saveData||/(^|-)2g$/.test(Dt.effectiveType||""))return;
        queueStarted=true;
        const idle=window.requestIdleCallback?fn=>requestIdleCallback(fn,{timeout:1200}):fn=>setTimeout(fn,100);
        let cursor=0;
        const fetchNext=()=>{
          if(cursor>=T.length)return;
          if(document.hidden){document.addEventListener("visibilitychange",fetchNext,{once:true});return}
          const img=T[cursor++].querySelector("img");
          if(!img||img.getAttribute("src")||!img.dataset.src)return idle(fetchNext);
          img.fetchPriority="low";
          const next=()=>{img.onload=img.onerror=null;idle(fetchNext)};
          img.onload=img.onerror=next;img.src=img.dataset.src
        };
        idle(fetchNext);
        if(Dt.effectiveType!=="3g")idle(fetchNext)
      };
      window.addEventListener("av:deck-ready",preloadScreens,{once:true});
      AV.onReady(()=>setTimeout(preloadScreens,3300));
      // Observe the stable section for preloading. The animated inner scene can
// cross the viewport in one frame when opened by a hash or history restore.
if ("IntersectionObserver" in window) {
  const warm = new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting)){ne();warm.disconnect()}
  },{rootMargin:"150% 0px"});
  warm.observe(u)
} else ne();
function syncVisibility(scroll){
  const visible = scroll >= O - AV.vh*1.65 && scroll < O + H + AV.vh + 96;
  if (Z===visible) return;
  Z=visible;
  clearTimeout($t);
  if(!Z){
    Nt.forEach(video=>video.pause());
    if(bt.P)kt(bt.T);
  } else {
    ne();
    if(Q>=0&&!bt.P)$t=setTimeout(()=>jt(Q),230);
  }
}
document.addEventListener("visibilitychange",()=>{
      clearTimeout($t);
      if(document.hidden)Nt.forEach(video=>video.pause());
      else if(Z&&Q>=0&&!bt.P)$t=setTimeout(()=>jt(Q),120)
    });
    addEventListener("resize",()=>{R=V()},{passive:!0}),d.addEventListener("wk:mini",()=>{if(Z)nearby(Q);clearTimeout($t),Nt.forEach(t=>{t.paused||t.pause()})}),d.addEventListener("wk:full",()=>{Z&&Q>=0&&!bt.P&&(clearTimeout($t),$t=setTimeout(()=>jt(Q),300))});c(()=>{const e=Math.max(0,-parseFloat(getComputedStyle(u).scrollMarginTop)||0);B=s(u),O=B+e,H=Math.max(1,f.offsetHeight-e);const n=u.nextElementSibling;Xt=n&&n.classList.contains("sheet")?s(n):1/0,N=H/(h-1+.44),g[0]&&(Y=g[0].offsetHeight||40),nt=null});let oe=0,ae=!1,re=!1,se=NaN,ie=0,ce=NaN;const le=t=>t>-.21&&t<h-1+D-.01,de=t=>{if(touchDeck||R||r||ae||re||tt>=0||AV.jumping||!Z)return;const e=ft(t);if(!le(e))return void(dt=-1);const n=mt(e),o=ut(n);Math.abs(t-o)<3?dt=n:(ae=!0,i(o,{duration:.6,onComplete:()=>{ae=!1,dt=n}}),setTimeout(()=>{ae=!1},800))},ue=()=>{touchDeck||R||ae||!Z||(clearTimeout(oe),oe=setTimeout(()=>de(o()),R?140:160))};const releaseTarget=()=>{if(tt>=0){clearTimeout(et);tt=-1;dt=I(Math.round(ft(o())),0,h-1)}};
// Only the fully projected laptop has stops. Keep both edge markers within
// the touch tolerance of the entry anchors, past the 3D flight and before
// the next sheet. The original hysteresis resolves partial previous drags.
AV.swipeStops(()=>{
  if(h<2||N<2||H<48||!Number.isFinite(O))return [];
  const stops=Array.from({length:h},(_,k)=>ut(k));
  stops[0]=O+20;
  stops[h-1]=O+H-20;
  return stops
},()=>mt(ft(window.scrollY)));

addEventListener("wheel",()=>{touchDeck=!AV.fine;releaseTarget()},{passive:true});
AV.lenis||addEventListener("scroll",ue,{passive:!0}),addEventListener("touchstart",()=>{touchDeck=true;releaseTarget();re=!0;clearTimeout(oe)},{passive:!0}),addEventListener("touchend",()=>{re=!1,AV.lenis||ue()},{passive:!0}),addEventListener("touchcancel",()=>{re=!1},{passive:!0}),a((t,e)=>{const n=o();
    const outside=n<O-AV.vh*1.8?-1:n>O+H+AV.vh+146?1:0;
    if(outside&&d._outside===outside&&!Z&&!bt.P&&tt<0&&!ae)return;
    d._outside=outside;
    K(I((B-n)/(.25*AV.vh),0,1));const a=ft(n);syncVisibility(n);null===nt&&(nt=a);const s=(a-nt)/Math.max(e,1/240);nt=a,ot=a;const i=Math.abs(s);at=i>at?i:at*Math.pow(.004,e),rt+=(s-rt)*Math.min(1,30*e);const c=window.__lenis||null,l=touchDeck||R?a:c?ft(c.targetScroll):re?a:a+I(.045*rt,-.14,.14);if(dt<0&&le(a)&&(dt=I(Math.round(a),0,h-1)),c){const e=c.targetScroll;e!==se?(se=e,ie=t,ce=NaN):ce!==e&&!re&&!ae&&t-ie>(R?140:170)&&(ce=e,de(e))}if(!c&&tt>=0&&Math.abs(n-ut(tt))<1.5){dt=tt;tt=-1;clearTimeout(et)}
const u=tt>=0?tt:mt(l),f=R&&Z&&n>O-.2*AV.vh&&n<O+H-40;f!==d._act&&(d._act=f,d.classList.toggle("is-act",f));const m=q();var p;if((p=n>=Math.max(Xt-2,O+H-2))!==Ut&&(Ut=p,p?(clearTimeout($t),Nt.forEach(t=>{t.paused||t.pause()})):Z&&Q>=0&&!bt.P&&(clearTimeout($t),$t=setTimeout(()=>jt(Q),300))),!Z||Ut)return void((u!==bt.T||bt.P)&&(kt(u),te(u,0,!0)));u!==bt.T&&m-bt.last>=42&&St(u,m);const g=wt(m),y=I(Math.round(g.q),0,h-1);if(y!==Q&&te(y,Math.abs(g.v),!1),v&&!R){const t="translate3d(0,"+(-(I(g.q,-.6,h-.4)+.5)*Y).toFixed(1)+"px,0)";t!==lt&&(lt=t,v.style.transform=t)}const x=a>.35;if(x!==d._deep&&(d._deep=x,d.classList.toggle("is-deep",x)),E&&!r){const t=R?2.25:4.5,n=t-2*t*I(g.q/(h-1),0,1),o=-12+I(-.18*g.v,-.95,.95);st+=(n-st)*(1-Math.exp(-7*e)),it+=(o-it)*(1-Math.exp(-6*e));const r="rotateX("+it.toFixed(2)+"deg) rotateY("+st.toFixed(2)+"deg)";r!==ct&&(ct=r,E.style.transform=r)}}),/[?&]prof\b/.test(location.search)&&(window.__wk=()=>{const t=wt(q());return{shown:Q,T:bt.T,q:+t.q.toFixed(3),v:+t.v.toFixed(2),moving:!!bt.P,vel:+at.toFixed(2),goT:tt,vis:Z,pos:+ot.toFixed(3),touching:re,snapping:ae,restK:dt,jumping:!!AV.jumping}});const fe=t=>{t=I(t,0,h-1),tt=t,clearTimeout(et);const e=Math.abs(o()-ut(t)),n=Math.min(1.18,.44+e/N*.115);i(ut(t),{duration:n,onComplete:()=>{if(tt===t){clearTimeout(et);tt=-1;dt=t}}}),et=setTimeout(()=>{if(tt===t){tt=-1;dt=I(Math.round(ft(o())),0,h-1)}},1e3*n+300)},me=()=>tt>=0?tt:bt.T>=0?bt.T:Math.max(0,Q);e("[data-wk]",d).forEach(t=>t.addEventListener("click",()=>fe(me()+ +t.dataset.wk))),v&&v.addEventListener("click",t=>{const e=t.target.closest("[data-go]");e&&fe(+e.dataset.go)}),d.addEventListener("keydown",t=>{t.target.closest("input,textarea")||("ArrowDown"!==t.key&&"ArrowRight"!==t.key||(t.preventDefault(),fe(me()+1)),"ArrowUp"!==t.key&&"ArrowLeft"!==t.key||(t.preventDefault(),fe(me()-1)))});const pe=t("#wk-lt");p.forEach((t,e)=>{t.addEventListener("focus",()=>{e!==Q&&fe(e),pe&&pe.classList.toggle("is-kbd",t.matches(":focus-visible"))}),t.addEventListener("blur",()=>{pe&&pe.classList.remove("is-kbd")})})})(),(()=>{const{$:t,$$:e,tick:n,reduce:o,clamp:a,SY:r,geo:s}=AV;if(o)return;const i=e(".fc");if(!i.length)return;if(matchMedia("(max-width:760px),(pointer:coarse)").matches)return;const c=t("#fgrid");if(c&&"IntersectionObserver"in window){c.classList.add("fgrid--rv");const t=new IntersectionObserver(e=>{const n=e.filter(t=>t.isIntersecting).sort((t,e)=>t.boundingClientRect.top-e.boundingClientRect.top||t.boundingClientRect.left-e.boundingClientRect.left);let o=null,a=0;n.forEach(e=>{const n=e.target,r=e.boundingClientRect;null===o||Math.abs(r.top-o)>40?(o=r.top,a=0):a++,t.unobserve(n),r.top<0&&n.classList.add("is-up"),n.style.setProperty("--d",100*Math.min(a,3)+"ms"),requestAnimationFrame(()=>n.classList.add("is-in")),setTimeout(()=>{n.classList.add("is-done"),n.style.removeProperty("--d")},1000+100*a)})},{rootMargin:"0px"});i.forEach(e=>t.observe(e))}let previousY=NaN,previousH=0,gridStart=0,gridEnd=0,outside=false;
        const l=i.map(t=>({c:t,art:t.querySelector(".fc__art"),top:0,h:1,last:9}));s(()=>{previousY=NaN;outside=false;l.forEach(t=>{t.top=(t=>{let e=0;for(let n=t;n;n=n.offsetParent)e+=n.offsetTop;return e})(t.c),t.h=t.c.offsetHeight||1,t.last=9});
        gridStart=Math.min(...l.map(x=>x.top))-80;
        gridEnd=Math.max(...l.map(x=>x.top+x.h))+80;
        }),n(()=>{const t=AV.vh,e=r();
        if(e===previousY&&t===previousH)return;previousY=e;previousH=t;
        if(e+t<gridStart||e>gridEnd){if(outside)return;outside=true}else outside=false;
        for(const n of l){const o=n.top-e;if(o>t+80||o+n.h<-80){8!==n.last&&(n.last=8,n.art.style.transform="");continue}const r=a((o+n.h/2-t/2)/(t/2+n.h/2),-1,1);Math.abs(r-n.last)<.002||(n.last=r,n.art.style.transform="translate3d(0,"+(3.4*r).toFixed(3)+"%,0)")}})})(),(()=>{const {geo,docTop,SY,clamp,reduce,corners}=AV;
const c=document.getElementById("talk"),card=document.getElementById("talk-card"),paint=document.getElementById("talk-paint");
if(!c||!card||!paint)return;
const corner=corners(card),next=document.getElementById("process"),p=paint.querySelector("video");
const h=navigator.connection||{},motion=matchMedia("(prefers-reduced-motion:reduce)");
const allowed=p&&!h.saveData&&!/(^|-)2g$/.test(h.effectiveType||"");
let top=0,end=0,height=0,previous=-1,active=false,near=false,loaded=false;
const prepare=()=>{if(loaded)return;loaded=true;p.preload="auto";p.src=(()=>{if(AV.vw<700||AV.vh>1.1*AV.vw)return p.dataset.mMp4;let t="";try{t=p.canPlayType('video/webm; codecs="av01.0.08M.08"')}catch(t){}return"probably"===t?p.dataset.srcWebm:p.dataset.srcMp4})(),p.load()};
function media(){
  if(!p)return;
  if(!active||motion.matches){if(!p.paused)p.pause();return}
  if(!allowed)return;
  if(!loaded)prepare();
  if(!p.paused)return;
  const shown=()=>{if(active&&!document.hidden)p.classList.add("is-on")};
  const started=p.play();if(started)started.then(shown).catch(()=>{});else shown();
}
function update(){
  const y=SY(),above=top-y,below=end-y,view=AV.vh;
  const around=above<view*3&&below>-300;
  if(near!==around){
    near=around;c.classList.toggle("in-range",near);
    if(near&&allowed&&!motion.matches&&!document.hidden)prepare();
  }
  const visible=above<view&&below>2&&!document.hidden;
  if(visible!==active){
    active=visible;c.classList.toggle("in-view",active);media();
    c.dispatchEvent(new Event("talkview"));
  }
  if(!around)return;
  const t=motion.matches?1:1-Math.pow(1-clamp(1-above/(.92*height)),2.2);
  const x=t>.9999?1:t;
  if(x===previous||(x>0&&x<1&&Math.abs(x-previous)<.00025))return;
  previous=x;
  card.style.transform=x<1?"scale("+(.9+.1*x).toFixed(4)+")":"";
  card.classList.toggle("is-full",x===1);
  paint.style.transform=x<1?"scale("+(1.14-.14*x).toFixed(4)+")":"";
  corner(1-x);
}
geo(()=>{top=docTop(c.parentElement);end=docTop(next);height=Math.max(1,c.offsetHeight);update()});
addEventListener("scroll",update,{passive:true});
document.addEventListener("visibilitychange",update);
motion.addEventListener("change",()=>{update();media()});
})(),(()=>{
  const numbers=document.getElementById("numbers");if(!numbers)return;
  let previous=-1;
  function fit(size){
    if(previous===size)return;
    previous=size;
    const unit=CSS.supports("height:100svh")?"100svh":"100vh";
    numbers.style.top="min(0px,calc("+unit+" - "+size+"px))";
  }
  if("ResizeObserver" in window){
    new ResizeObserver(([e])=>fit(e.borderBoxSize?.[0]?.blockSize||numbers.offsetHeight)).observe(numbers);
  }else AV.geo(()=>fit(numbers.offsetHeight));
  fit(numbers.offsetHeight);
})(),(()=>{const{$:t,reduce:e}=AV,n=t("#wtime"),o=t("#wstatus"),talk=t("#talk");if(!talk)return;
         const running=()=>talk.classList.contains("in-view")&&!document.hidden;
         if(n&&o){const t=new Intl.DateTimeFormat("ru-RU",{hour:"numeric",hour12:!1,timeZone:"Europe/Moscow"}),e=new Intl.DateTimeFormat("ru-RU",{hour:"2-digit",minute:"2-digit",timeZone:"Europe/Moscow"}),a=()=>{const a=new Date,r=+t.format(a),s=r>=9&&r<22;n.textContent="St Petersburg · "+e.format(a),o.classList.toggle("is-off",!s),o.lastElementChild.textContent=s?"online · replies within an hour":"offline · will reply in the morning"};let interval;const clock=()=>{clearInterval(interval);if(running()){a();interval=setInterval(a,30000)}};
           talk.addEventListener("talkview",clock);clock()}const a=t("#wsay");if(!a)return;const r=["Need a showcase website for a clothing brand…","A landing page for an interior design studio…","An online store with 500 products…","Refresh a coffee shop website and add delivery…"];if(e)return void(a.textContent=r[0]);let s=0,i=0,c=!1,l=!1,d=0;const u=()=>{if(d=0,!l)return;const t=r[s];a.textContent=t.slice(0,i),!c&&i<t.length?(i++,d=setTimeout(u,40+30*Math.random())):c?i>0?(i--,d=setTimeout(u,18)):(c=!1,s=(s+1)%r.length,d=setTimeout(u,320)):(c=!0,d=setTimeout(u,2200))};const sync=()=>{l=running();if(!l){clearTimeout(d);d=0}else if(!d)u()};
           talk.addEventListener("talkview",sync);sync()})(),(()=>{const c=document.getElementById("ftr-mono"),footer=document.getElementById("contact");
if(!c||!footer||AV.reduce||!("IntersectionObserver"in window))return;
const {fine,clamp,SY}=AV,reduce=matchMedia("(prefers-reduced-motion:reduce)");
if(!fine||navigator.connection?.saveData||navigator.hardwareConcurrency<=3)return;
let engine=null,shown=false,frame=0,last=0,top=0,prior=0,spin=0,rate=0,phase=0,slow=0,done=false;
const pointer={x:0,y:0,tx:0,ty:0};
AV.geo(()=>{top=AV.docTop(footer)});
if(fine)addEventListener("pointermove",e=>{
  if(shown){pointer.tx=2*(e.clientX/AV.vw-.5);pointer.ty=2*(e.clientY/AV.vh-.5)}
},{passive:true});
function draw(t){
  frame=0;
  if(!shown||document.hidden||done||reduce.matches)return;
  if(!engine){
    try{engine=GL.mono(c)}catch{}
    if(!engine){done=true;return}
  }
  if(engine.lost){done=true;c.classList.remove("is-on");return}
  const elapsed=t-last;
  if(last&&elapsed<31){frame=requestAnimationFrame(draw);return}
  const dt=last?Math.min(elapsed/1000,.065):1/60;
  if(last&&elapsed>58)slow++;else slow=Math.max(0,slow-1);
  last=t;phase+=dt;
  const y=SY(),dy=y-prior;prior=y;
  const step=Math.min(3,dt*60);
  rate+=clamp(.0009*dy,-.05,.05)-.02*spin*step;rate*=Math.pow(.9,step);
  spin=clamp(spin+rate*step,-1.1,1.1);
  const ease=1-Math.exp(-4*dt);
  pointer.x+=(pointer.tx-pointer.x)*ease;pointer.y+=(pointer.ty-pointer.y)*ease;
  const progress=1-Math.pow(1-clamp((y+AV.vh-top)/(AV.vh*1.1)),3),st=engine.st;
  st.yaw=.42*Math.sin(.42*phase)+spin+.5*pointer.x;
  st.pitch=.1+.07*Math.sin(.31*phase)+.24*pointer.y;
  st.roll=.045*Math.sin(.27*phase);st.y=2.2*(1-progress);st.s=.6+.18*progress;
  if(slow>=8){done=true;c.classList.remove("is-on");return}
  engine.draw();frame=requestAnimationFrame(draw);
}
function resume(){
  cancelAnimationFrame(frame);frame=0;last=0;prior=SY();slow=0;
  if(shown&&!done&&!document.hidden&&!reduce.matches)frame=requestAnimationFrame(draw);
}
new IntersectionObserver(entries=>{
  shown=entries[entries.length-1].isIntersecting;resume();
}).observe(c);
reduce.addEventListener("change",resume);
document.addEventListener("visibilitychange",resume);
})();
    
/* One entrance per metric and a controllable weekly timeline. */
(() => {
  const section = document.getElementById('numbers');
  if (!section) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const timeline = section.querySelector('.nc--weeks');
  const weeks = [...timeline.querySelectorAll('.tl__steps button')];
  const play = timeline.querySelector('.nc__play');
  const fill = timeline.querySelector('#tl-fill');
  const caption = timeline.querySelector('#tl-cap');
  let current = 0;
  let playing = !reduced.matches;
  let visible = false;
  let timer;

  function count(el,width) {
    if (reduced.matches) return;
    const target = Number(el.dataset.count);
    const start = performance.now();
    // Reserve the final width, so the unit and the plus sign don't move.
    el.style.minWidth = width + 'px';
    function draw(now) {
      const t = reduced.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 1100));
      const value=String(Math.round(target * (1 - (1 - t) ** 3)));
      if(el.textContent!==value)el.textContent=value;
      if (t < 1) requestAnimationFrame(draw);
      else el.style.minWidth = '';
    }
    draw(start);
  }

  function show(index) {
    current = index;
    weeks.forEach((week, i) => {
      week.setAttribute('aria-pressed', String(i === index));
      week.parentElement.classList.toggle('is-on', i === index);
      week.parentElement.classList.toggle('is-done', i < index);
    });
    fill.style.transform = 'scaleX(' + index / (weeks.length - 1) + ')';
    caption.textContent = weeks[index].dataset.caption;
    if (!reduced.matches && caption.animate) {
      caption.animate([{ opacity:.42, transform:'translateY(3px)' }, { opacity:1, transform:'none' }],
        { duration:260, easing:'cubic-bezier(.22,1,.36,1)' });
    }
  }

  const footer=document.getElementById('contact');
  let coverAt=Infinity,covered=false;
  function occlusion(){
    const next=AV.SY()>=coverAt;
    if(covered!==next){covered=next;schedule()}
  }
  AV.geo(()=>{
    if(!footer)return;
    const inset=AV.docTop(timeline)-AV.docTop(section),sticky=parseFloat(getComputedStyle(section).top)||0;
    coverAt=AV.docTop(footer)-sticky-inset-timeline.offsetHeight*.4;
    occlusion();
  });
  window.addEventListener('scroll',occlusion,{passive:true});
  function schedule() {
    clearInterval(timer);
    if (visible && !covered && playing && !document.hidden) {
      timer = setInterval(() => show((current + 1) % weeks.length), 4300);
    }
  }

  function setPlaying(next) {
    playing = next;
    play.classList.toggle('paused', !playing);
    play.setAttribute('aria-label', playing ? play.dataset.pause : play.dataset.play);
    caption.setAttribute('aria-live', playing ? 'off' : 'polite');
    schedule();
  }

  play.hidden = false;
  setPlaying(playing);
  play.addEventListener('click', () => setPlaying(!playing));
  weeks.forEach((week, index) => {
    week.addEventListener('focus', () => setPlaying(false));
    week.addEventListener('click', () => {
      setPlaying(false);
      if (index !== current) show(index);
    });
  });
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => { if (reduced.matches) setPlaying(false); });

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting, boundingClientRect } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        count(target,boundingClientRect.width);
      }
    }, { rootMargin:'0px 0px -6% 0px' });
    section.querySelectorAll('[data-count]').forEach(el => observer.observe(el));
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting && entry.intersectionRatio >= .4;
      schedule();
    }, { threshold:[0, .4] }).observe(timeline);
  } else {
    visible = true;
    schedule();
  }

  // Earlier pinned sections can change height after the first fragment jump.
  // Align to the static wrapper, leaving manual scroll and history restoration alone.
  if (location.hash === '#numbers' && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
    const cancel = new AbortController();
    const skip = () => cancel.abort();
    for (const type of ['wheel','touchstart','keydown','pointerdown']) {
      window.addEventListener(type, skip, { once:true, passive:true, signal:cancel.signal });
    }
    window.addEventListener('load', () => requestAnimationFrame(() => {
      if (cancel.signal.aborted || location.hash !== '#numbers') return;
      skip();
      const y = section.parentElement.getBoundingClientRect().top + scrollY;
      if (typeof AV !== 'undefined' && AV.lenis) AV.lenis.scrollTo(y, { immediate:true, force:true });
      else window.scrollTo({ top:y, behavior:'instant' });
    }), { once:true });
  }
})();

;
/* results.js */
/* Keep the measurements readable before JS, and animate once on first view. */
(() => {
  const section = document.getElementById('results');
  if (!section) return;
  const speed = section.querySelector('#speed');
  const gauge = speed.querySelector('.gauge');
  const number = gauge.querySelector('[data-score]');
  const choices = speed.querySelector('.seg');
  const buttons = choices.querySelectorAll('button');
  const metrics = speed.querySelectorAll('.metrics > div');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const english = document.documentElement.lang.startsWith('en');
  let frame = 0;
  let started = false;

  // Drive the arc and the label from the same value, including rapid switches.
  function render(value) {
    gauge.style.setProperty('--score', value);
    const label=String(Math.round(value));
    if(number.textContent!==label)number.textContent=label;
  }

  function count(from, to, duration) {
    cancelAnimationFrame(frame);
    if (reduced.matches || from === to) {
      render(to);
      return;
    }
    const start = performance.now();
    function draw(now) {
      const t = reduced.matches ? 1 : Math.max(0, Math.min(1, (now - start) / duration));
      render(to + (from - to) * (1 - t) ** 3);
      if (t < 1) frame = requestAnimationFrame(draw);
    }
    draw(start);
  }

  function show(device, initial) {
    const score = Number(number.dataset[device]);
    const desktop = device === 'd';
    started = true;
    speed.classList.toggle('has-choice', !initial);
    speed.classList.toggle('is-desktop', desktop);
    buttons.forEach(button => button.setAttribute('aria-pressed', String(device === button.dataset.dev)));
    gauge.setAttribute('aria-label', english
      ? 'PageSpeed score on ' + (desktop ? 'desktop' : 'mobile') + ': ' + score + ' out of 100'
      : 'Оценка PageSpeed на ' + (desktop ? 'десктопе' : 'телефоне') + ': ' + score + ' из 100');
    count(initial ? 0 : Number(number.textContent), score, initial ? 940 : 360);
    metrics.forEach(row => {
      const value = row.querySelector('b');
      const bar = row.querySelector('em');
      value.textContent = value.dataset[device];
      bar.style.setProperty('--ratio', Number(bar.dataset[device]) / 100);
    });
  }

  choices.hidden = false;
  buttons.forEach(button => button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') !== 'true') show(button.dataset.dev, false);
  }));

  const onView = typeof AV !== 'undefined' ? AV.onView : (_, fn) => fn();
  speed.classList.add('is-ready');
  if (!reduced.matches) render(0);
  onView(gauge, () => { if (!started) show('m', true); }, '0px 0px -8% 0px');

  // The marker follows the drawn curve and stops under the existing August label.
  const graph = section.querySelector('.plot');
  const line = graph.querySelector('.plot__line');
  const marker = graph.querySelector('.plot__dot');
  if (!reduced.matches) {
    graph.classList.add('is-ready');
    onView(graph, () => {
      const panel=graph.querySelector('.plot__graph');
      const length=line.getTotalLength(),bounds=line.ownerSVGElement.viewBox.baseVal;
      const width=graph.clientWidth,height=graph.clientHeight;
      if(!panel.animate||!width||!height){graph.classList.add('is-on');return}
      const path=[],clips=[];
      let labelTime=1;
      for(let i=0;i<=48;i++){
        const t=i/48,pt=line.getPointAtLength(length*(2*t-t*t));
        if(pt.x>=643&&labelTime===1)labelTime=t;
        const x=pt.x<643?pt.x:643,y=pt.x<643?pt.y:47;
        path.push({transform:'translate('+((x-643)*width/bounds.width).toFixed(2)+'px,'+((y-47)*height/bounds.height).toFixed(2)+'px)'});
        clips.push({clipPath:'inset(0 '+(100-pt.x*100/bounds.width).toFixed(3)+'% 0 0)'});
      }
      graph.classList.add('is-tracing');
      const wipe=panel.animate(clips,1350),dot=marker.animate(path,1350);
      const reveal=()=>graph.classList.add('is-on');
      const timer=setTimeout(reveal,1350*labelTime);
      function finish(){
        clearTimeout(timer);reveal();graph.classList.remove('is-tracing');
        if(dot.playState==='running')dot.cancel();
      }
      wipe.onfinish=wipe.oncancel=finish;
    }, '0px 0px -6% 0px');
  }

  // A pair always changes together. Wait for both images on slower connections.
  const card = section.querySelector('.bc--screens');
  const nav = card.querySelector('.devs__nav');
  const preview = card.querySelector('.devs__pair');
  const link = nav.querySelector('a');
  const desktop = Array.from(preview.querySelectorAll('.dev--lap img'));
  const mobile = preview.querySelectorAll('.dev--ph img');
  const controls = nav.querySelectorAll('button');
  let selected = 0;
  let request = 0;

  async function step(direction, remaining = desktop.length) {
    const id = ++request;
    selected = (selected + direction + desktop.length) % desktop.length;
    const pair = [desktop[selected], mobile[selected]];
    try {
      await Promise.all(pair.map(image => {
        image.loading = 'eager';
        return image.decode?.();
      }));
    } catch {
      if (id === request && remaining > 1) return step(direction, remaining - 1);
      return;
    }
    if (id !== request) return;
    const { project, name } = pair[0].dataset;
    card.dataset.example = project;
    preview.querySelectorAll('img').forEach(image => image.classList.toggle('is-shown', pair.includes(image)));
    link.setAttribute('href', 'case-' + project + '.html');
    link.querySelector('b').textContent = name;
  }

  controls.forEach((button, i) => {
    button.hidden = false;
    button.addEventListener('click', () => step(i ? 1 : -1));
  });
  nav.addEventListener('keydown', event => {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    step(event.key === 'ArrowLeft' ? -1 : 1);
  });

  // Preserve native vertical scrolling and pinch zoom on touch screens.
  let drag = null;
  preview.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    drag = { x:event.clientX, y:event.clientY, id:event.pointerId };
    preview.setPointerCapture(event.pointerId);
  });
  preview.addEventListener('pointerup', event => {
    if (!drag || drag.id !== event.pointerId) return;
    const dx = event.clientX - drag.x;
    const dy = event.clientY - drag.y;
    drag = null;
    if (Math.abs(dx) > Math.max(32, Math.abs(dy) * 1.4)) step(dx < 0 ? 1 : -1);
  });
  preview.addEventListener('lostpointercapture', () => { drag = null; });
})();

;
/* process.js */
/* The document scrolls normally. A sticky wrapper holds the heading,
   illustration and full list together for three equal intervals. */
(() => {
  const section = document.getElementById('process');
  if (!section) return;
  const wrap = section.querySelector('.wrap');
  const stage = section.querySelector('.proc__stage');
  const list = section.querySelector('.steps');
  const wide = matchMedia('(min-width:1100px) and (min-height:580px) and (prefers-reduced-motion:no-preference)');
  const steps = Array.from(list.children, row => {
    const title = row.querySelector('h3');
    const button = document.createElement('button');
    button.type = 'button';
    const art = row.querySelector('.step__art');
    return { row, title, button, art };
  });
  let active = -1;
  let paired = false;
  let visible = false;
  let frame = 0;
  let lastScroll = 0;

  function select(index) {
    if (!paired || active === index) return;
    active = index;
    steps.forEach(({ row, button, art }, i) => {
      button.setAttribute('aria-pressed', String(index === i));
      art.classList.toggle('is-current', index === i);
      row.classList.toggle('is-current', index === i);
    });
  }

  let start=0,travel=0;
  function measurePin(){
    if(!paired)return;
    start=AV.docTop(section);
    travel=section.offsetHeight-wrap.offsetHeight;
  }
  AV.geo(measurePin);
  function sync() {
    frame = 0;
    if (!paired) return;
    const progress = travel > 0 ? (AV.SY()-start) / travel : 0;
    select(Math.min(steps.length - 1, Math.max(0, Math.floor(progress * steps.length))));
  }
  function onScroll() {
    if (!paired || !visible) return;
    lastScroll = performance.now();
    if (!frame) frame = requestAnimationFrame(sync);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) onScroll();
    }).observe(section);
  } else visible = true;
  window.addEventListener('scroll', onScroll, { passive:true });

  steps.forEach(({ row, button }, i) => {
    row.addEventListener('pointermove', event => {
      if (event.pointerType === 'mouse' && !event.buttons && performance.now() - lastScroll > 120) select(i);
    });
    button.addEventListener('focus', () => select(i));
    button.addEventListener('click', () => {
      select(i);
      // A click can seek within the pinned interval without moving the
      // visible page. Hover and keyboard focus never change the scroll.
      const { top, height } = section.getBoundingClientRect();
      const travel = height - wrap.offsetHeight;
      if (top > 0 || top < -travel) return;
      const target = scrollY + top + travel * (i + .5) / steps.length;
      if (typeof AV !== 'undefined' && AV.lenis) AV.lenis.scrollTo(target, { immediate:true });
      else window.scrollTo({ top:target, behavior:'instant' });
    });
  });

  function pair(enable) {
    if (enable === paired) return;
    paired = enable;
    active = -1;
    steps.forEach(({ row, title, button, art }) => {
      if (enable) {
        stage.append(art);
        button.append(...title.childNodes);
        title.append(button);
      } else {
        row.prepend(art);
        button.replaceWith(...button.childNodes);
        row.classList.remove('is-current');
        art.classList.remove('is-current');
      }
    });
    section.classList.toggle('proc--paired', enable);
  }

  function layout() {
    if(!wide.matches&&!paired)return;
    cancelAnimationFrame(frame);
    frame = 0;
    const previous = paired;
    section.classList.remove('proc--compact');
    pair(wide.matches);
    if (paired && wrap.offsetHeight > innerHeight + 1) section.classList.add('proc--compact');
    // Stacked drawings are also the fallback for large text and short
    // screens. Never pin a panel that would hide the last line under the dock.
    if (paired && wrap.offsetHeight > innerHeight + 1) {
      section.classList.remove('proc--compact');
      pair(false);
    }
    if (paired){measurePin();sync()}
    if (previous !== paired && typeof AV !== 'undefined') AV.geoReq();
  }
  AV.relayoutProcess=layout;
  layout();
  window.addEventListener('resize', layout);
  wide.addEventListener('change', layout);
  document.fonts?.ready.then(layout);
})();

;
/* featured.js */
/* Match the native scroll snap positions, including the shorter last step. */
(() => {
  const grid = document.getElementById('fgrid');
  const controls = document.querySelector('#featured .fc-nav');
  if (!grid || !controls || grid.children.length < 2) return;

  const cards = Array.from(grid.children);
  const [prev, next] = controls.querySelectorAll('button');
  const track = controls.querySelector('.fc-nav__track i') || controls;
  let edge = 0, viewport = 0, stops = [];

  function update() {
    if (!edge) return;
    const left = Math.min(edge, Math.max(grid.scrollLeft, 0));
    track.style.setProperty('--shift', (left / viewport) * 100 + '%');
    if (prev.getAttribute('aria-disabled') !== String(left <= 1)) prev.setAttribute('aria-disabled', String(left <= 1));
    if (next.getAttribute('aria-disabled') !== String(left >= edge - 1)) next.setAttribute('aria-disabled', String(left >= edge - 1));
  }

  function measure() {
    viewport = grid.clientWidth;
    edge = grid.scrollWidth - viewport;
    controls.hidden = edge <= 1;
    if (controls.hidden) return;
    const start = cards[0].offsetLeft;
    stops = cards.map(card => Math.min(edge, card.offsetLeft - start));
    controls.style.setProperty('--width', (viewport / grid.scrollWidth) * 100 + '%');
    update();
  }

  function move(direction) {
    const x = grid.scrollLeft;
    const targets = direction > 0 ? stops : stops.slice().reverse();
    const left = targets.find(stop => direction * (stop - x) > 1);
    if (left !== undefined) grid.scrollTo({ left });
  }

  prev.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  grid.addEventListener('scroll', update, { passive:true });
  if ('ResizeObserver' in window) new ResizeObserver(measure).observe(grid);
  else window.addEventListener('resize', measure);

  // Mandatory native snap can pass the next anchor during a long drag
  // before inertia even begins. Keep touch drags between adjacent anchors.
  if(window.PointerEvent){
    grid.classList.add("fc-touch");
    let drag=null, ignoreClick=0;
    const restore=()=>{
      if(!drag?.active)grid.classList.remove("is-panning")
    };
    let restoreTimer;
    grid.addEventListener("scrollend",restore);
    const finish=(cancelled)=>{
      const d=drag;
      drag=null;
      if(!d?.active)return;
      ignoreClick=performance.now()+400;
      clearTimeout(restoreTimer);restoreTimer=setTimeout(restore,570);
      const amount=d.x-d.end,threshold=Math.min(62,Math.max(36,viewport*.12));
      const dir=cancelled||Math.abs(amount)<threshold ? 0 : Math.sign(amount);
      const left=stops[Math.min(stops.length-1,Math.max(0,d.index+dir))];
      grid.scrollTo({left,behavior:AV.reduce?"instant":"smooth"})
    };
    grid.addEventListener("pointerdown",e=>{
      if(!e.isPrimary){finish(true);return}
      ignoreClick=0;
      if(e.pointerType!=="touch"||edge<=1||!stops.length||window.visualViewport?.scale>1.01)return;
      const x=grid.scrollLeft;
      const index=stops.reduce((best,pos,k)=>Math.abs(pos-x)<Math.abs(stops[best]-x)?k:best,0);
      drag={id:e.pointerId,x:e.clientX,y:e.clientY,end:e.clientX,initial:x,index,active:false};
    },{passive:true});
    grid.addEventListener("pointermove",e=>{
      if(!drag||e.pointerId!==drag.id)return;
      const dx=drag.x-e.clientX,dy=drag.y-e.clientY;
      if(!drag.active){
        if(Math.max(Math.abs(dx),Math.abs(dy))<8)return;
        if(Math.abs(dx)<Math.abs(dy)*1.12){drag=null;return}
        drag.active=true;grid.classList.add("is-panning");
        grid.setPointerCapture(e.pointerId)
      }
      drag.end=e.clientX;
      const min=stops[drag.index-1]??0,max=stops[drag.index+1]??edge;
      grid.scrollTo({left:Math.max(min,Math.min(max,drag.initial+dx)),behavior:"instant"})
    },{passive:true});
    grid.addEventListener("pointerup",e=>{
      if(e.pointerId!==drag?.id)return;
      drag.end=e.clientX;finish(false)
    },{passive:true});
    for(const ev of ["pointercancel","lostpointercapture"])grid.addEventListener(ev,e=>{
      if(e.pointerId===drag?.id&&(ev==="pointercancel"||e.target===grid))finish(true)
    },{passive:true});
    grid.addEventListener("click",e=>{
      if(e.detail&&performance.now()<ignoreClick)e.preventDefault()
    },true)
  }


  // The neighbouring photo hints at a swipe without showing fragments of text.
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        entry.target.classList.toggle('is-peek', entry.intersectionRatio < .32);
      });
    }, { root:grid, threshold:.32 });
    cards.forEach(card => observer.observe(card));
  }
  measure();
})();

;
/* Compact, scroll-driven views of the original articles. */
(() => {
  if (!CSS.supports("position:sticky") || !CSS.supports("height:100svh")) return;
  const reduced=matchMedia("(prefers-reduced-motion:reduce)");
  const en=document.documentElement.lang==="en";
  const flows=[];
  function prepare(pay){
    const section=document.getElementById(pay?"postpay":"process");
    if(!section)return;
    const frame=section.querySelector(pay?"#pp-stage":".proc__body");
    const deck=section.querySelector(pay?"#pp-cols":".steps");
    const items=[...deck.querySelectorAll(pay?".pp__col":".step")];
    const n=items.length;
    const limit=matchMedia("(max-width:1099px)");
    const names=pay?items.map(item=>item.querySelector(".pp__tag").textContent.trim()):
      (en?["Brief","Design","Launch"]:["Бриф","Дизайн","Запуск"]);
    const heading=section.querySelector("h2");
    const nav=document.createElement("div");
    nav.className="stage-nav";
    nav.setAttribute("role","group");
    nav.setAttribute("aria-labelledby",heading.id);
    nav.style.setProperty("--count",n);
    const buttons=items.map((item,k)=>{
      const btn=document.createElement("button");
      btn.type="button";
      btn.textContent=names[k].replace(/^./,ch=>ch.toUpperCase());
      if(pay&&en&&k===2)btn.textContent="Build";
      if(!item.id)item.id=section.id+"-stage-"+(k+1);
      btn.setAttribute("aria-controls",item.id);
      const full=pay?btn.textContent:item.querySelector('h3').textContent.trim();
      btn.setAttribute("aria-label",(en?"Stage ":"Этап ")+(k+1)+(en?" of ":" из ")+n+", "+full);
      btn.addEventListener("click",()=>seek(k));
      nav.appendChild(btn);
      return btn
    });
    let shell=frame.parentElement;
    if(!pay){
      shell=document.createElement("div");
      shell.className="proc-flow";
      frame.before(shell);shell.append(frame);
    }
    const gates=pay?[section.querySelector(".pp__cap"),...deck.querySelectorAll(".pp__gate")].map(el=>el.textContent.trim()):[];
    if(pay) {
      items.forEach((item,k)=>{
        const gate=document.createElement("span");
        gate.className="stage-gate";
        gate.textContent=gates[k];
        item.querySelector(".pp__top").append(gate);
      });
    }
    deck.before(nav);
    const head=section.querySelector(".shead");
    const place=document.createComment("section heading");
    head.before(place);
    const first=pay?frame.querySelector(".wrap"):frame;
    function anchorHeader(inside){
      if(inside===section.classList.contains("story-head"))return;
      section.classList.toggle("story-head",inside);
      if(inside)first.prepend(head);
      else place.after(head);
    }
    let enabled=false, index=-1, start=0, step=1, key="", lastY=NaN, lastH=0;
    function select(i,force=false){
      if(!force&&index===i)return;
      index=i;
      nav.style.setProperty("--at",String(i));
      if(pay)AV.paymentStep(i,i===n-1);
      items.forEach((item,k)=>{
        const state=k===i?"here":k<i?"past":"next";
        if(item.dataset.phase===state&&!force)return;
        item.dataset.phase=state;
        item.setAttribute("aria-hidden",String(i!==k));
        if(i===k)buttons[k].setAttribute("aria-current","step");
        else buttons[k].removeAttribute("aria-current")
      });
    }
    function sync(y,force=false){
      if(!enabled||(!force&&lastY===y))return;
      lastY=y;
      const t=(y-start)/step;
      if(!force&&Math.abs(t-index)<.545)return;
      select(Math.max(0,Math.min(n-1,Math.round(t))),force)
    }
    function seek(i){
      if(!enabled)return;
      const y=start+step*i;
      select(i);
      if(AV.lenis)AV.lenis.scrollTo(y,{immediate:true});
      else window.scrollTo({top:y,behavior:"instant"});
      lastY=AV.SY()
    }
    // In a pinned card a vertical swipe is one deliberate step, independent
    // of release speed or how long the finger stays on the screen.
    AV.swipeStops(()=>enabled?items.map((_,k)=>start+k*step):[],()=>index);
    let touch=null;
    function release(){
      if(touch?.preview){
        nav.classList.remove("is-dragging");
        nav.style.removeProperty("--pull")
      }
      touch=null
    }
    function startTouch(e){
      release();
      if(!enabled||AV.lenis||reduced.matches||e.touches.length!==1||
          window.visualViewport?.scale>1.01||document.documentElement.matches(".cm-open,.no-scroll,.pre-lock"))return;
      const pos=scrollY-start;
      if(pos < -24 || pos > (n-1)*step+24)return;
      const p=e.touches[0];
      touch={x:p.clientX,y:p.clientY,from:index,dir:0,done:false,preview:false,
        threshold:Math.max(46,Math.min(78,Math.round(AV.vh*.083)))};
    }
    function stepTouch(e){
      if(!touch)return;
      if(!enabled||!e.cancelable||e.touches.length!==1||reduced.matches||
          window.visualViewport?.scale>1.01){release();return}
      const p=e.touches[0],dy=touch.y-p.clientY,dx=p.clientX-touch.x;
      if(!touch.dir){
        if(Math.abs(dy)<Math.max(2,Math.abs(dx)*1.12)){release();return}
        touch.dir=Math.sign(dy);
        const target=touch.from+touch.dir;
        if(target<0||target>=n){release();return}
      }
      e.preventDefault();
      AV.clearSwipe();
      if(touch.done)return;
      if(dy*touch.dir >= touch.threshold){
        touch.done=true;
        nav.classList.remove("is-dragging");
        nav.style.removeProperty("--pull");
        touch.preview=false;
        seek(touch.from+touch.dir);
      }else{
        if(!touch.preview){touch.preview=true;nav.classList.add("is-dragging")}
        const pull=touch.dir*Math.max(0,dy*touch.dir/touch.threshold)*10;
        nav.style.setProperty("--pull",pull.toFixed(1)+"px")
      }
    }
    section.addEventListener("touchstart",startTouch,{passive:true});
    section.addEventListener("touchmove",stepTouch,{passive:false});
    section.addEventListener("touchend",release,{passive:true});
    section.addEventListener("touchcancel",release,{passive:true});


    nav.addEventListener("keydown",ev=>{
      if(!enabled||ev.metaKey||ev.altKey||ev.ctrlKey)return;
      let target=buttons.indexOf(ev.target);
      if(target<0)return;
      if(ev.key==="ArrowLeft")target--;
      else if(ev.key==="ArrowRight")target++;
      else if(ev.key==="Home")target=0;
      else if(ev.key==="End")target=n-1;
      else return;
      ev.preventDefault();target=Math.max(0,Math.min(n-1,target));
      buttons[target].focus({preventScroll:true});seek(target)
    });
    function off(){
      release();anchorHeader(false);section.style.removeProperty("--edge-room");
      section.classList.remove("has-story","story-small","story-live");
      shell.style.removeProperty("--story-top");
      shell.style.removeProperty("--story-run");
      for(const row of items){delete row.dataset.phase;row.removeAttribute("aria-hidden")}
      index=-1;enabled=false;lastY=NaN;lastH=0;
    }
    function measure(){
      const candidate=limit.matches&&!reduced.matches&&(AV.vh>=500||AV.vw>=560&&AV.vh>=340);
      const next=[AV.vw,AV.vh,candidate].join(":");
      const changed=key!==next;key=next;
      if(!candidate){if(enabled){off();AV.geoReq()}return}
      if(changed){
        anchorHeader(false);section.classList.remove("story-small","story-live");
        section.classList.add("has-story");
        if(!enabled)select(0,true);
        enabled=true;
      }
      if(!enabled)return;
      if(!changed&&frame.offsetHeight===lastH){
        start=AV.docTop(shell)-parseFloat(shell.style.getPropertyValue("--story-top")||0);
        lastY=NaN;sync(AV.SY());
        return
      }
      anchorHeader(false);
      const navBox=getComputedStyle(nav);
      const vh=parseFloat(navBox.scrollMarginTop)||AV.vh;
      const available=vh-(parseFloat(navBox.scrollMarginBottom)||103);
      let h=frame.offsetHeight;
      if(h>available&&!section.classList.contains("story-small")){
        section.classList.add("story-small");h=frame.offsetHeight
      }
      if(h>available+1||!h){off();AV.geoReq();return}
      let headHeight=head.offsetHeight+parseFloat(getComputedStyle(head).marginBottom);
      if(vh>=645&&h+headHeight>available&&h+headHeight<available+94&&!section.classList.contains("story-small")){
        section.classList.add("story-small");
        const slim=head.offsetHeight+parseFloat(getComputedStyle(head).marginBottom);
        if(frame.offsetHeight+slim<=available){headHeight=slim;h=frame.offsetHeight}
        else section.classList.remove("story-small");
      }
      if(h+headHeight<=available+.5){
        anchorHeader(true);
        if(frame.offsetHeight>available+1)anchorHeader(false);
        else h=frame.offsetHeight;
      }
      const top=section.classList.contains("story-head")?
         Math.max(12,Math.round((available+22-h)*.5)):Math.max(12,Math.min(32,Math.round((available+18-h)*.5)));
      step=Math.round(Math.max(214,Math.min(430,vh*(pay ? .40 : .44))));
      if(h!==lastH||changed||shell.style.getPropertyValue('--story-top')!==top+'px'){
        lastH=h;
        section.style.setProperty("--edge-room",top+"px");
        shell.style.setProperty("--story-top",top+"px");
        shell.style.setProperty("--story-run",step*(n-1)+"px");
        AV.geoReq()
      }
      start=AV.docTop(shell)-top;
      sync(AV.SY(),changed||index<0);
      if(!section.classList.contains('story-live'))requestAnimationFrame(()=>{
        if(enabled)section.classList.add('story-live')
      })
    }
    if(window.ResizeObserver){
      new ResizeObserver(()=>{if(enabled&&frame.offsetHeight!==lastH)AV.geoReq()}).observe(frame);
    }
    limit.addEventListener("change",()=>{
      if(!limit.matches&&enabled){
        off();key="";
        if(!pay)requestAnimationFrame(()=>AV.relayoutProcess?.());
      }
      AV.geoReq()
    });
    flows.push({measure,sync});
  }
  prepare(true);prepare(false);
  AV.geo(()=>flows.forEach(f=>f.measure()));
  reduced.addEventListener("change",AV.geoReq);
  AV.tick(()=>{const y=AV.SY();for(const f of flows)f.sync(y)});
})();


/* The compact layout stacks all four cards over one sphere. Move its water
   line and compensate the artwork so its highlights stay perfectly still. */
(() => {
  const section = document.getElementById("postpay");
  const board = section && section.querySelector("#pp-cols");
  if (!board || !window.IntersectionObserver || !window.MutationObserver ||
      !Element.prototype.animate || !(CSS.supports("mask-image","linear-gradient(black,black)") ||
      CSS.supports("-webkit-mask-image","linear-gradient(black,black)"))) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const cards = [...board.querySelectorAll(".pp__col")];
  const art = cards[0]?.querySelector(".pp__art");
  if (!art || cards.length!==4) return;
  const sphere = document.createElement("span");
  sphere.className = "pp-water";
  sphere.setAttribute("aria-hidden","true");
  const wave = sphere.appendChild(document.createElement("span"));
  const pearl = wave.appendChild(document.createElement("span"));
  const strength = [.77,.85,.94,1];
  let selected = -1, visible = false, movement = null;
  const steps = 30;
  const empty = {level:-6, x:0};
  const mix = (a,b,t) => a+(b-a)*t;
  function pose({level,x},inner) {
    // The mask is 3 diameters wide and 1.2 high; the pearl is one diameter.
    const tx = inner ? x : -x/3;
    const ty = inner ? level-90 : (90-level)/1.2;
    return 'translate3d('+tx.toFixed(5)+'%,'+ty.toFixed(5)+'%,0)';
  }
  function place(p) {
    wave.style.transform = pose(p,false);
    pearl.style.transform = pose(p,true);
  }
  function stop() {
    if (!movement) return;
    movement.a.cancel();
    movement.b.cancel();
    movement=null;
  }
  function clear() {
    stop();
    selected=-1;
    place(empty);
  }
  function current() {
    if (!movement) return selected<0 ? empty : {level:25*(selected+1),x:200};
    // Read the animation clock, never layout. Reversals can start halfway
    // through a wave, even when several stages were crossed in a single flick.
    const {a,frames,duration} = movement;
    const f = steps*Math.min(1,Math.max(0,(a.currentTime||0)/duration));
    const i = Math.min(steps-1,Math.floor(f)), u=frames[i], v=frames[i+1];
    return {level:mix(u.level,v.level,f-i),x:mix(u.x,v.x,f-i)};
  }
  function fill(k) {
    if (k===selected || k<0 || !visible) return;
    const from = current(), to=25*(k+1);
    const duration = selected<0 ? 1200 : Math.min(1100,760+Math.abs(to-from.level)*3);
    stop();
    selected=k;
    sphere.style.opacity=String(strength[k]);
    const frames = Array.from({length:steps+1},(_,i)=>{
      const t=i/steps;
      const rise=1-Math.pow(1-t,2.4);
      const x=from.x<1 ? 200*(1-Math.pow(1-t,1.55)) :
        t<.4 ? mix(from.x,0,(1-Math.cos(t*Math.PI/.4))*.5) :
        100*(1-Math.cos((t-.4)*Math.PI/.6));
      return {x,level:mix(from.level,to,rise)};
    });
    place(frames[steps]);
    const opts={duration,easing:"linear",fill:"backwards"};
    const a=wave.animate(frames.map(p=>({transform:pose(p,false)})),opts);
    const b=pearl.animate(frames.map(p=>({transform:pose(p,true)})),opts);
    movement={a,b,frames,duration};
    a.onfinish=()=>{if(movement?.a===a)movement=null};
  }
  const inView=new IntersectionObserver(entries=>{
    if(!sphere.isConnected)return;
    const e=entries[entries.length-1];
    if(!e.isIntersecting){
      visible=false;
      clear();
    }else if(e.intersectionRatio>=.38){
      visible=true;
      sync();
    }
  },{threshold:[0,.38],rootMargin:"0px 0px -64px"});
  function sync(){
    if(reduced.matches||!section.classList.contains("has-story")){
      if(sphere.isConnected){
        inView.disconnect();visible=false;clear();
        sphere.remove();
        section.classList.remove("with-water");
      }
      return;
    }
    if(!sphere.isConnected){
      clear();
      art.prepend(sphere);
      section.classList.add("with-water");
      inView.observe(art);
    }
    fill(cards.findIndex(card=>card.dataset.phase==="here"));
  }
  const changes = new MutationObserver(sync);
  changes.observe(section,{attributes:true,attributeFilter:["class"]});
  changes.observe(board,{subtree:true,attributes:true,attributeFilter:["data-phase"]});
  reduced.addEventListener("change",sync);
  sync();
})();

/* postpay.js */
/* Fill each sphere once. The existing payment controller chooses the current step. */
(() => {
  const board = document.querySelector('#pp-cols');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (!board || reduced.matches || !('IntersectionObserver' in window) ||
      !CSS.supports('mask-image', 'linear-gradient(black, black)')) return;

  const pending = new Set(board.querySelectorAll('.pp__art'));
  const visible = new Set();
  const view = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.intersectionRatio >= .82) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    update();
  }, { rootMargin: '0px 0px -74px', threshold: .82 });
  const steps = new MutationObserver(update);

  function update() {
    for (const art of pending) {
      if (board.closest('.has-story')) {
        delete art.dataset.fill;pending.delete(art);visible.delete(art);view.unobserve(art);continue;
      }
      const state = art.closest('.pp__col').dataset.st;
      // Skipping forward shouldn't start a row of animations off screen.
      if (state !== 'done' && (state !== 'cur' || !visible.has(art))) continue;
      if (state === 'cur') art.dataset.fill = 'rising';
      else delete art.dataset.fill;
      pending.delete(art);
      visible.delete(art);
      view.unobserve(art);
    }
    if (!pending.size) {
      view.disconnect();
      steps.disconnect();
    }
  }

  for (const art of pending) {
    art.dataset.fill = 'empty';
    view.observe(art);
  }
  steps.observe(board, { subtree: true, attributeFilter: ['data-st'] });
  update();
  board.addEventListener('animationend', e => {
    if (e.animationName === 'ppRise') delete e.target.dataset.fill;
  });
  reduced.addEventListener('change', () => {
    steps.disconnect();
    view.disconnect();
    board.querySelectorAll('[data-fill]').forEach(art => delete art.dataset.fill);
  }, { once: true });
})();

/* Payment handoff. The static markup is also the reduced-motion end frame. */
(() => {
  const scene = document.querySelector('#postpay .pp__out');
  if (!scene || typeof AV === 'undefined') return;

  // A fragment jump can precede the layout of the sticky payment stages.
  if (location.hash === '#handoff' && performance.getEntriesByType('navigation')[0]?.type !== 'back_forward') {
    let moved=false;
    const touched=()=>{moved=true};
    const gestures=['pointerdown','touchstart','wheel','keydown'];
    for(const ev of gestures)addEventListener(ev,touched,{passive:true});
    addEventListener('load', () => {
      for(const ev of gestures)removeEventListener(ev,touched);
      if (moved||location.hash !== '#handoff') return;
      const margin = parseFloat(getComputedStyle(scene).scrollMarginTop) || 0;
      const target = AV.docTop(scene) - margin;
      if (AV.lenis) AV.lenis.scrollTo(target, { immediate: true, force: true });
      else window.scrollTo({ top: target, behavior: 'instant' });
    }, { once: true });
  }

  const find = selector => scene.querySelector(selector);
  const folder = find('.pp__folder');
  const cover = find('.pp__front');
  const seal = find('.pp__seal');
  const icon = find('.pp__seal svg');
  const note = find('.pp__end > span:first-child');
  const detail = find('.pp__reply > span');
  const promise = find('.pp__reply > b');
  const file = find('.pp__file');
  const code = find('.pp__code');
  const orb = find('.pp__orb');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const { clamp, lerp, sstep, eOutQuart } = AV;
  if (!folder || !folder.animate) return;
  const paths = [];
  function pathTween(path, key) {
    const lock = path.getAttribute('d');
    const number = /-?\d+(?:\.\d+)?/g;
    const start = key.match(number).map(Number);
    const end = lock.match(number).map(Number);
    const parts = lock.split(number);
    paths.push({path, key, lock});
    return t => {
      let d = parts[0];
      for (let i=0; i<end.length; i++) d += lerp(start[i],end[i],t).toFixed(2) + parts[i+1];
      path.setAttribute('d', d);
    };
  }
  const bow = pathTween(find('.pp__bow'),
    'M24 2 C31 2 36 7 36 14 L36 14 Q36 25 24 26 L24 26 Q12 25 12 14 L12 14 C12 7 17 2 24 2 Z ' +
    'M24 7 C21.5 7 19.8 8.7 19.8 11.2 Q19.8 15.4 24 15.4 Q24 15.4 24 15.4 Q28.2 15.4 28.2 11.2 L28.2 11.2 C28.2 8.7 26.5 7 24 7 Z');
  const body = pathTween(find('.pp__body'),
    'M21 22 H26 Q27 22 27 23 V28 H32 V33 H27 V36 H32 V41 H27 V44 Q27 46 25 46 H22 Q20 46 20 44 V23 Q20 22 21 22 Z ' +
    'M24 32 C24 32 24 32 24 32 L24 32 Q24 32 24 32 Q24 32 24 32 L24 32 C24 32 24 32 24 32 Z');
  const nativePath = window.CSS && CSS.supports('d','path("M0 0 L1 1")');
  const smooth = 'cubic-bezier(.333333,0,.666667,1)';
  const interval = 120 + 400;
  const first = 90, second = first + interval, third = second + interval;
  const offset = third - 330;
  const lockAt = 1450 + offset;
  const duration = 2000 + offset;
  let top, bottom, sceneTop, height, state = '', preview = 0;
  let animations = [], started = 0;
  AV.geo(() => {
    sceneTop = AV.docTop(scene);
    top = sceneTop + folder.offsetTop;
    height = folder.offsetHeight;
    bottom = sceneTop + scene.offsetHeight;
  });
  const cleanPreview = () => {
    folder.style.removeProperty('opacity');
    folder.style.removeProperty('transform');
  };
  function settle(next) {
    if (state === next) return;
    state = next;
    for (const animation of animations) animation.cancel();
    animations.length = 0;
    preview = 0;
    cleanPreview();
    if (next === 'ready') scene.dataset.folder = 'ready';
    else delete scene.dataset.folder;
    for (const {path, key, lock} of paths) {
      path.setAttribute('d', next === 'ready' ? key : lock);
    }
  }
  // Sample the original quartic easing once. Only transform and opacity
  // are animated on the large layers. Native keyframes share one clock.
  const sample = (n, frame) => Array.from({length:n+1}, (_,i) => frame(i/n));
  const openFrame = p => ({
    transform:'translate3d(0,'+(1-p)*22+'px,0) scale('+(.93+.07*p)+')',
    opacity:clamp(p*1.5)
  });
  const textFrames = sample(16, t => {
    const p = eOutQuart(t);
    return {transform:'translate3d(0,'+12*(1-p)+'px,0)',opacity:p};
  });
  function animate(el, frames, delay, length, easing = 'linear') {
    const a = el.animate(frames,{duration:length, delay, easing, fill:'both'});
    animations.push(a);
    return a;
  }
  function arrive(el, delay, length, dx, dy, angle) {
    animate(el, [
      {transform:'translate3d('+dx+'%,'+dy+'%,0) rotate('+angle+'deg) scale(.84)'},
      {transform:'translate3d(0%,0%,0) rotate(0deg) scale(1)'}
    ], delay, length, smooth);
    animate(el, [{opacity:0},{opacity:1}], delay, length / 3);
  }
  function begin(ms) {
    state = 'playing';
    started = ms;
    scene.dataset.folder = 'playing';
    const initial = preview / 420;
    cleanPreview();
    animate(folder,sample(16,t=>openFrame(eOutQuart(initial+(1-initial)*t))),0,420-preview);
    arrive(file,first,660,32,-69,17);
    arrive(code,second,660,-43,-78,-18);
    arrive(orb,third,760,-5,-49,-30);
    animate(cover,[
      {transform:'perspective(860px) rotateX(-24deg)'},
      {transform:'perspective(860px) rotateX(-10deg)'}
    ],960+offset,370,smooth);
    animate(icon,[{transform:'rotate(45deg)'},{transform:'rotate(0deg)'}],1270+offset,350,smooth);
    animate(seal,sample(16,t=>({transform:'scale('+(1-.08*Math.sin(Math.PI*sstep(t)))+')'})),lockAt,490);
    if (nativePath) for (const {path,key,lock} of paths) {
      animate(path,[{d:'path("'+key+'")'},{d:'path("'+lock+'")'}],lockAt,490,smooth);
    }
    animate(note,textFrames,760+offset,420);
    animate(detail,textFrames,1110+offset,420);
    animate(promise,textFrames,1570+offset,420);
    // Set an explicit start time so a delayed frame never changes the
    // material spacing, including on mobile Safari.
    const time = document.timeline && document.timeline.currentTime;
    if (time != null) for (const animation of animations) animation.startTime = time;
  }
  let noMotion;
  function reset() {
    noMotion = reduced.matches;
    settle(noMotion ? 'done' : 'ready');
  }
  if (reduced.addEventListener) reduced.addEventListener('change',reset);
  else if (reduced.addListener) reduced.addListener(reset);
  reset();
  AV.tick(ms => {
    if (noMotion !== reduced.matches) reset();
    if (noMotion) return;
    const y = AV.SY(), vh = AV.vh;
    // Keep the final state on the way back. Rearm only after the entire
    // scene, including the text above the folder, has left the viewport.
    if (sceneTop-y > vh+16) { settle('ready'); return }
    if (bottom-y < -16) { settle('done'); return }
    if (state === 'done') return;
    if (state === 'playing') {
      const elapsed = ms-started;
      if (elapsed >= duration) { settle('done'); return }
      // Only the two tiny SVG paths need the fallback on older WebKit.
      if (!nativePath && elapsed >= lockAt) {
        const k = sstep(clamp((elapsed-lockAt)/490));
        bow(k); body(k);
      }
      return;
    }
    const position = top-y;
    if (position + height*.81 <= vh-78) {
      try { begin(ms) } catch (_) { settle('done') }
      return;
    }
    const next = 90*clamp((vh-position)/Math.max(1,height*.7));
    if (next === preview) return;
    preview = next;
    const frame = openFrame(eOutQuart(preview/420));
    folder.style.opacity = frame.opacity;
    folder.style.transform = frame.transform;
  });

})();

;
    AV.geoReq();
})();
