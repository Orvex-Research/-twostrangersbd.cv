(()=>{var HD=Object.create;var Ix=Object.defineProperty;var KD=Object.getOwnPropertyDescriptor;var qD=Object.getOwnPropertyNames;var jD=Object.getPrototypeOf,XD=Object.prototype.hasOwnProperty;var Pr=(r,t)=>()=>{try{return t||r((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}},zr=(r,t)=>{for(var e in t)Ix(r,e,{get:t[e],enumerable:!0})},YD=(r,t,e,o)=>{if(t&&typeof t=="object"||typeof t=="function")for(let n of qD(t))!XD.call(r,n)&&n!==e&&Ix(r,n,{get:()=>t[n],enumerable:!(o=KD(t,n))||o.enumerable});return r};var vx=(r,t,e)=>(e=r!=null?HD(jD(r)):{},YD(t||!r||!r.__esModule?Ix(e,"default",{value:r,enumerable:!0}):e,r));var S0=Pr((hq,v0)=>{v0.exports=ce;var Br=null;try{Br=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function ce(r,t,e){this.low=r|0,this.high=t|0,this.unsigned=!!e}ce.prototype.__isLong__;Object.defineProperty(ce.prototype,"__isLong__",{value:!0});function Ir(r){return(r&&r.__isLong__)===!0}ce.isLong=Ir;var d0={},h0={};function Mi(r,t){var e,o,n;return t?(r>>>=0,(n=0<=r&&r<256)&&(o=h0[r],o)?o:(e=ue(r,(r|0)<0?-1:0,!0),n&&(h0[r]=e),e)):(r|=0,(n=-128<=r&&r<128)&&(o=d0[r],o)?o:(e=ue(r,r<0?-1:0,!1),n&&(d0[r]=e),e))}ce.fromInt=Mi;function Vr(r,t){if(isNaN(r))return t?Oi:Gr;if(t){if(r<0)return Oi;if(r>=y0)return I0}else{if(r<=-x0)return wr;if(r+1>=x0)return w0}return r<0?Vr(-r,t).neg():ue(r%fl|0,r/fl|0,t)}ce.fromNumber=Vr;function ue(r,t,e){return new ce(r,t,e)}ce.fromBits=ue;var fm=Math.pow;function Ox(r,t,e){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return Gr;if(typeof t=="number"?(e=t,t=!1):t=!!t,e=e||10,e<2||36<e)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return Ox(r.substring(1),t,e).neg();for(var n=Vr(fm(e,8)),s=Gr,i=0;i<r.length;i+=8){var a=Math.min(8,r.length-i),l=parseInt(r.substring(i,i+a),e);if(a<8){var c=Vr(fm(e,a));s=s.mul(c).add(Vr(l))}else s=s.mul(n),s=s.add(Vr(l))}return s.unsigned=t,s}ce.fromString=Ox;function fo(r,t){return typeof r=="number"?Vr(r,t):typeof r=="string"?Ox(r,t):ue(r.low,r.high,typeof t=="boolean"?t:r.unsigned)}ce.fromValue=fo;var g0=65536,wF=1<<24,fl=g0*g0,y0=fl*fl,x0=y0/2,b0=Mi(wF),Gr=Mi(0);ce.ZERO=Gr;var Oi=Mi(0,!0);ce.UZERO=Oi;var pl=Mi(1);ce.ONE=pl;var C0=Mi(1,!0);ce.UONE=C0;var _x=Mi(-1);ce.NEG_ONE=_x;var w0=ue(-1,2147483647,!1);ce.MAX_VALUE=w0;var I0=ue(-1,-1,!0);ce.MAX_UNSIGNED_VALUE=I0;var wr=ue(0,-2147483648,!1);ce.MIN_VALUE=wr;var st=ce.prototype;st.toInt=function(){return this.unsigned?this.low>>>0:this.low};st.toNumber=function(){return this.unsigned?(this.high>>>0)*fl+(this.low>>>0):this.high*fl+(this.low>>>0)};st.toString=function(t){if(t=t||10,t<2||36<t)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(wr)){var e=Vr(t),o=this.div(e),n=o.mul(e).sub(this);return o.toString(t)+n.toInt().toString(t)}else return"-"+this.neg().toString(t);for(var s=Vr(fm(t,6),this.unsigned),i=this,a="";;){var l=i.div(s),c=i.sub(l.mul(s)).toInt()>>>0,u=c.toString(t);if(i=l,i.isZero())return u+a;for(;u.length<6;)u="0"+u;a=""+u+a}};st.getHighBits=function(){return this.high};st.getHighBitsUnsigned=function(){return this.high>>>0};st.getLowBits=function(){return this.low};st.getLowBitsUnsigned=function(){return this.low>>>0};st.getNumBitsAbs=function(){if(this.isNegative())return this.eq(wr)?64:this.neg().getNumBitsAbs();for(var t=this.high!=0?this.high:this.low,e=31;e>0&&(t&1<<e)==0;e--);return this.high!=0?e+33:e+1};st.isZero=function(){return this.high===0&&this.low===0};st.eqz=st.isZero;st.isNegative=function(){return!this.unsigned&&this.high<0};st.isPositive=function(){return this.unsigned||this.high>=0};st.isOdd=function(){return(this.low&1)===1};st.isEven=function(){return(this.low&1)===0};st.equals=function(t){return Ir(t)||(t=fo(t)),this.unsigned!==t.unsigned&&this.high>>>31===1&&t.high>>>31===1?!1:this.high===t.high&&this.low===t.low};st.eq=st.equals;st.notEquals=function(t){return!this.eq(t)};st.neq=st.notEquals;st.ne=st.notEquals;st.lessThan=function(t){return this.comp(t)<0};st.lt=st.lessThan;st.lessThanOrEqual=function(t){return this.comp(t)<=0};st.lte=st.lessThanOrEqual;st.le=st.lessThanOrEqual;st.greaterThan=function(t){return this.comp(t)>0};st.gt=st.greaterThan;st.greaterThanOrEqual=function(t){return this.comp(t)>=0};st.gte=st.greaterThanOrEqual;st.ge=st.greaterThanOrEqual;st.compare=function(t){if(Ir(t)||(t=fo(t)),this.eq(t))return 0;var e=this.isNegative(),o=t.isNegative();return e&&!o?-1:!e&&o?1:this.unsigned?t.high>>>0>this.high>>>0||t.high===this.high&&t.low>>>0>this.low>>>0?-1:1:this.sub(t).isNegative()?-1:1};st.comp=st.compare;st.negate=function(){return!this.unsigned&&this.eq(wr)?wr:this.not().add(pl)};st.neg=st.negate;st.add=function(t){Ir(t)||(t=fo(t));var e=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,i=t.high>>>16,a=t.high&65535,l=t.low>>>16,c=t.low&65535,u=0,p=0,f=0,m=0;return m+=s+c,f+=m>>>16,m&=65535,f+=n+l,p+=f>>>16,f&=65535,p+=o+a,u+=p>>>16,p&=65535,u+=e+i,u&=65535,ue(f<<16|m,u<<16|p,this.unsigned)};st.subtract=function(t){return Ir(t)||(t=fo(t)),this.add(t.neg())};st.sub=st.subtract;st.multiply=function(t){if(this.isZero())return Gr;if(Ir(t)||(t=fo(t)),Br){var e=Br.mul(this.low,this.high,t.low,t.high);return ue(e,Br.get_high(),this.unsigned)}if(t.isZero())return Gr;if(this.eq(wr))return t.isOdd()?wr:Gr;if(t.eq(wr))return this.isOdd()?wr:Gr;if(this.isNegative())return t.isNegative()?this.neg().mul(t.neg()):this.neg().mul(t).neg();if(t.isNegative())return this.mul(t.neg()).neg();if(this.lt(b0)&&t.lt(b0))return Vr(this.toNumber()*t.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,i=this.low&65535,a=t.high>>>16,l=t.high&65535,c=t.low>>>16,u=t.low&65535,p=0,f=0,m=0,d=0;return d+=i*u,m+=d>>>16,d&=65535,m+=s*u,f+=m>>>16,m&=65535,m+=i*c,f+=m>>>16,m&=65535,f+=n*u,p+=f>>>16,f&=65535,f+=s*c,p+=f>>>16,f&=65535,f+=i*l,p+=f>>>16,f&=65535,p+=o*u+n*c+s*l+i*a,p&=65535,ue(m<<16|d,p<<16|f,this.unsigned)};st.mul=st.multiply;st.divide=function(t){if(Ir(t)||(t=fo(t)),t.isZero())throw Error("division by zero");if(Br){if(!this.unsigned&&this.high===-2147483648&&t.low===-1&&t.high===-1)return this;var e=(this.unsigned?Br.div_u:Br.div_s)(this.low,this.high,t.low,t.high);return ue(e,Br.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Oi:Gr;var o,n,s;if(this.unsigned){if(t.unsigned||(t=t.toUnsigned()),t.gt(this))return Oi;if(t.gt(this.shru(1)))return C0;s=Oi}else{if(this.eq(wr)){if(t.eq(pl)||t.eq(_x))return wr;if(t.eq(wr))return pl;var i=this.shr(1);return o=i.div(t).shl(1),o.eq(Gr)?t.isNegative()?pl:_x:(n=this.sub(t.mul(o)),s=o.add(n.div(t)),s)}else if(t.eq(wr))return this.unsigned?Oi:Gr;if(this.isNegative())return t.isNegative()?this.neg().div(t.neg()):this.neg().div(t).neg();if(t.isNegative())return this.div(t.neg()).neg();s=Gr}for(n=this;n.gte(t);){o=Math.max(1,Math.floor(n.toNumber()/t.toNumber()));for(var a=Math.ceil(Math.log(o)/Math.LN2),l=a<=48?1:fm(2,a-48),c=Vr(o),u=c.mul(t);u.isNegative()||u.gt(n);)o-=l,c=Vr(o,this.unsigned),u=c.mul(t);c.isZero()&&(c=pl),s=s.add(c),n=n.sub(u)}return s};st.div=st.divide;st.modulo=function(t){if(Ir(t)||(t=fo(t)),Br){var e=(this.unsigned?Br.rem_u:Br.rem_s)(this.low,this.high,t.low,t.high);return ue(e,Br.get_high(),this.unsigned)}return this.sub(this.div(t).mul(t))};st.mod=st.modulo;st.rem=st.modulo;st.not=function(){return ue(~this.low,~this.high,this.unsigned)};st.and=function(t){return Ir(t)||(t=fo(t)),ue(this.low&t.low,this.high&t.high,this.unsigned)};st.or=function(t){return Ir(t)||(t=fo(t)),ue(this.low|t.low,this.high|t.high,this.unsigned)};st.xor=function(t){return Ir(t)||(t=fo(t)),ue(this.low^t.low,this.high^t.high,this.unsigned)};st.shiftLeft=function(t){return Ir(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?ue(this.low<<t,this.high<<t|this.low>>>32-t,this.unsigned):ue(0,this.low<<t-32,this.unsigned)};st.shl=st.shiftLeft;st.shiftRight=function(t){return Ir(t)&&(t=t.toInt()),(t&=63)===0?this:t<32?ue(this.low>>>t|this.high<<32-t,this.high>>t,this.unsigned):ue(this.high>>t-32,this.high>=0?0:-1,this.unsigned)};st.shr=st.shiftRight;st.shiftRightUnsigned=function(t){if(Ir(t)&&(t=t.toInt()),t&=63,t===0)return this;var e=this.high;if(t<32){var o=this.low;return ue(o>>>t|e<<32-t,e>>>t,this.unsigned)}else return t===32?ue(e,0,this.unsigned):ue(e>>>t-32,0,this.unsigned)};st.shru=st.shiftRightUnsigned;st.shr_u=st.shiftRightUnsigned;st.toSigned=function(){return this.unsigned?ue(this.low,this.high,!1):this};st.toUnsigned=function(){return this.unsigned?this:ue(this.low,this.high,!0)};st.toBytes=function(t){return t?this.toBytesLE():this.toBytesBE()};st.toBytesLE=function(){var t=this.high,e=this.low;return[e&255,e>>>8&255,e>>>16&255,e>>>24,t&255,t>>>8&255,t>>>16&255,t>>>24]};st.toBytesBE=function(){var t=this.high,e=this.low;return[t>>>24,t>>>16&255,t>>>8&255,t&255,e>>>24,e>>>16&255,e>>>8&255,e&255]};ce.fromBytes=function(t,e,o){return o?ce.fromBytesLE(t,e):ce.fromBytesBE(t,e)};ce.fromBytesLE=function(t,e){return new ce(t[0]|t[1]<<8|t[2]<<16|t[3]<<24,t[4]|t[5]<<8|t[6]<<16|t[7]<<24,e)};ce.fromBytesBE=function(t,e){return new ce(t[4]<<24|t[5]<<16|t[6]<<8|t[7],t[0]<<24|t[1]<<16|t[2]<<8|t[3],e)}});var cw=Pr(()=>{});var uw=Pr(()=>{});var Nw=Pr((Tw,Fb)=>{(function(r,t,e){function o(a){var l=this,c=i();l.next=function(){var u=2091639*l.s0+l.c*23283064365386963e-26;return l.s0=l.s1,l.s1=l.s2,l.s2=u-(l.c=u|0)},l.c=1,l.s0=c(" "),l.s1=c(" "),l.s2=c(" "),l.s0-=c(a),l.s0<0&&(l.s0+=1),l.s1-=c(a),l.s1<0&&(l.s1+=1),l.s2-=c(a),l.s2<0&&(l.s2+=1),c=null}function n(a,l){return l.c=a.c,l.s0=a.s0,l.s1=a.s1,l.s2=a.s2,l}function s(a,l){var c=new o(a),u=l&&l.state,p=c.next;return p.int32=function(){return c.next()*4294967296|0},p.double=function(){return p()+(p()*2097152|0)*11102230246251565e-32},p.quick=p,u&&(typeof u=="object"&&n(u,c),p.state=function(){return n(c,{})}),p}function i(){var a=4022871197,l=function(c){c=String(c);for(var u=0;u<c.length;u++){a+=c.charCodeAt(u);var p=.02519603282416938*a;a=p>>>0,p-=a,p*=a,a=p>>>0,p-=a,a+=p*4294967296}return(a>>>0)*23283064365386963e-26};return l}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.alea=s})(Tw,typeof Fb=="object"&&Fb,typeof define=="function"&&define)});var $w=Pr((Ew,_b)=>{(function(r,t,e){function o(i){var a=this,l="";a.x=0,a.y=0,a.z=0,a.w=0,a.next=function(){var u=a.x^a.x<<11;return a.x=a.y,a.y=a.z,a.z=a.w,a.w^=a.w>>>19^u^u>>>8},i===(i|0)?a.x=i:l+=i;for(var c=0;c<l.length+64;c++)a.x^=l.charCodeAt(c)|0,a.next()}function n(i,a){return a.x=i.x,a.y=i.y,a.z=i.z,a.w=i.w,a}function s(i,a){var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,f=(l.next()>>>0)/4294967296,m=(p+f)/(1<<21);while(m===0);return m},u.int32=l.next,u.quick=u,c&&(typeof c=="object"&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor128=s})(Ew,typeof _b=="object"&&_b,typeof define=="function"&&define)});var Rw=Pr((Aw,Ob)=>{(function(r,t,e){function o(i){var a=this,l="";a.next=function(){var u=a.x^a.x>>>2;return a.x=a.y,a.y=a.z,a.z=a.w,a.w=a.v,(a.d=a.d+362437|0)+(a.v=a.v^a.v<<4^(u^u<<1))|0},a.x=0,a.y=0,a.z=0,a.w=0,a.v=0,i===(i|0)?a.x=i:l+=i;for(var c=0;c<l.length+64;c++)a.x^=l.charCodeAt(c)|0,c==l.length&&(a.d=a.x<<10^a.x>>>4),a.next()}function n(i,a){return a.x=i.x,a.y=i.y,a.z=i.z,a.w=i.w,a.v=i.v,a.d=i.d,a}function s(i,a){var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,f=(l.next()>>>0)/4294967296,m=(p+f)/(1<<21);while(m===0);return m},u.int32=l.next,u.quick=u,c&&(typeof c=="object"&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorwow=s})(Aw,typeof Ob=="object"&&Ob,typeof define=="function"&&define)});var Fw=Pr((Dw,Mb)=>{(function(r,t,e){function o(i){var a=this;a.next=function(){var c=a.x,u=a.i,p,f,m;return p=c[u],p^=p>>>7,f=p^p<<24,p=c[u+1&7],f^=p^p>>>10,p=c[u+3&7],f^=p^p>>>3,p=c[u+4&7],f^=p^p<<7,p=c[u+7&7],p=p^p<<13,f^=p^p<<9,c[u]=f,a.i=u+1&7,f};function l(c,u){var p,f,m=[];if(u===(u|0))f=m[0]=u;else for(u=""+u,p=0;p<u.length;++p)m[p&7]=m[p&7]<<15^u.charCodeAt(p)+m[p+1&7]<<13;for(;m.length<8;)m.push(0);for(p=0;p<8&&m[p]===0;++p);for(p==8?f=m[7]=-1:f=m[p],c.x=m,c.i=0,p=256;p>0;--p)c.next()}l(a,i)}function n(i,a){return a.x=i.x.slice(),a.i=i.i,a}function s(i,a){i==null&&(i=+new Date);var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,f=(l.next()>>>0)/4294967296,m=(p+f)/(1<<21);while(m===0);return m},u.int32=l.next,u.quick=u,c&&(c.x&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xorshift7=s})(Dw,typeof Mb=="object"&&Mb,typeof define=="function"&&define)});var Ow=Pr((_w,Lb)=>{(function(r,t,e){function o(i){var a=this;a.next=function(){var c=a.w,u=a.X,p=a.i,f,m;return a.w=c=c+1640531527|0,m=u[p+34&127],f=u[p=p+1&127],m^=m<<13,f^=f<<17,m^=m>>>15,f^=f>>>12,m=u[p]=m^f,a.i=p,m+(c^c>>>16)|0};function l(c,u){var p,f,m,d,h,g=[],x=128;for(u===(u|0)?(f=u,u=null):(u=u+"\0",f=0,x=Math.max(x,u.length)),m=0,d=-32;d<x;++d)u&&(f^=u.charCodeAt((d+32)%u.length)),d===0&&(h=f),f^=f<<10,f^=f>>>15,f^=f<<4,f^=f>>>13,d>=0&&(h=h+1640531527|0,p=g[d&127]^=f+h,m=p==0?m+1:0);for(m>=128&&(g[(u&&u.length||0)&127]=-1),m=127,d=512;d>0;--d)f=g[m+34&127],p=g[m=m+1&127],f^=f<<13,p^=p<<17,f^=f>>>15,p^=p>>>12,g[m]=f^p;c.w=h,c.X=g,c.i=m}l(a,i)}function n(i,a){return a.i=i.i,a.w=i.w,a.X=i.X.slice(),a}function s(i,a){i==null&&(i=+new Date);var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,f=(l.next()>>>0)/4294967296,m=(p+f)/(1<<21);while(m===0);return m},u.int32=l.next,u.quick=u,c&&(c.X&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.xor4096=s})(_w,typeof Lb=="object"&&Lb,typeof define=="function"&&define)});var Lw=Pr((Mw,Pb)=>{(function(r,t,e){function o(i){var a=this,l="";a.next=function(){var u=a.b,p=a.c,f=a.d,m=a.a;return u=u<<25^u>>>7^p,p=p-f|0,f=f<<24^f>>>8^m,m=m-u|0,a.b=u=u<<20^u>>>12^p,a.c=p=p-f|0,a.d=f<<16^p>>>16^m,a.a=m-u|0},a.a=0,a.b=0,a.c=-1640531527,a.d=1367130551,i===Math.floor(i)?(a.a=i/4294967296|0,a.b=i|0):l+=i;for(var c=0;c<l.length+20;c++)a.b^=l.charCodeAt(c)|0,a.next()}function n(i,a){return a.a=i.a,a.b=i.b,a.c=i.c,a.d=i.d,a}function s(i,a){var l=new o(i),c=a&&a.state,u=function(){return(l.next()>>>0)/4294967296};return u.double=function(){do var p=l.next()>>>11,f=(l.next()>>>0)/4294967296,m=(p+f)/(1<<21);while(m===0);return m},u.int32=l.next,u.quick=u,c&&(typeof c=="object"&&n(c,l),u.state=function(){return n(l,{})}),u}t&&t.exports?t.exports=s:e&&e.amd?e(function(){return s}):this.tychei=s})(Mw,typeof Pb=="object"&&Pb,typeof define=="function"&&define)});var Pw=Pr(()=>{});var Bw=Pr((zw,Pm)=>{(function(r,t,e){var o=256,n=6,s=52,i="random",a=e.pow(o,n),l=e.pow(2,s),c=l*2,u=o-1,p;function f(w,C,I){var S=[];C=C==!0?{entropy:!0}:C||{};var E=g(h(C.entropy?[w,y(t)]:w??x(),3),S),A=new m(S),D=function(){for(var _=A.g(n),P=a,z=0;_<l;)_=(_+z)*o,P*=o,z=A.g(1);for(;_>=c;)_/=2,P/=2,z>>>=1;return(_+z)/P};return D.int32=function(){return A.g(4)|0},D.quick=function(){return A.g(4)/4294967296},D.double=D,g(y(A.S),t),(C.pass||I||function(_,P,z,B){return B&&(B.S&&d(B,A),_.state=function(){return d(A,{})}),z?(e[i]=_,P):_})(D,E,"global"in C?C.global:this==e,C.state)}function m(w){var C,I=w.length,S=this,E=0,A=S.i=S.j=0,D=S.S=[];for(I||(w=[I++]);E<o;)D[E]=E++;for(E=0;E<o;E++)D[E]=D[A=u&A+w[E%I]+(C=D[E])],D[A]=C;(S.g=function(_){for(var P,z=0,B=S.i,G=S.j,V=S.S;_--;)P=V[B=u&B+1],z=z*o+V[u&(V[B]=V[G=u&G+P])+(V[G]=P)];return S.i=B,S.j=G,z})(o)}function d(w,C){return C.i=w.i,C.j=w.j,C.S=w.S.slice(),C}function h(w,C){var I=[],S=typeof w,E;if(C&&S=="object")for(E in w)try{I.push(h(w[E],C-1))}catch{}return I.length?I:S=="string"?w:w+"\0"}function g(w,C){for(var I=w+"",S,E=0;E<I.length;)C[u&E]=u&(S^=C[u&E]*19)+I.charCodeAt(E++);return y(C)}function x(){try{var w;return p&&(w=p.randomBytes)?w=w(o):(w=new Uint8Array(o),(r.crypto||r.msCrypto).getRandomValues(w)),y(w)}catch{var C=r.navigator,I=C&&C.plugins;return[+new Date,r,I,r.screen,y(t)]}}function y(w){return String.fromCharCode.apply(0,w)}if(g(e.random(),t),typeof Pm=="object"&&Pm.exports){Pm.exports=f;try{p=Pw()}catch{}}else typeof define=="function"&&define.amd?define(function(){return f}):e["seed"+i]=f})(typeof self<"u"?self:zw,[],Math)});var zb=Pr((QQ,Vw)=>{var JO=Nw(),QO=$w(),tM=Rw(),eM=Fw(),rM=Ow(),oM=Lw(),Xi=Bw();Xi.alea=JO;Xi.xor128=QO;Xi.xorwow=tM;Xi.xorshift7=eM;Xi.xor4096=rM;Xi.tychei=oM;Vw.exports=Xi});var ni=class{constructor(t,e){this.backend=t,this.dataMover=e,this.data=new WeakMap,this.dataIdsCount=0}get(t){return this.data.has(t)||this.dataMover.moveData(this.backend,t),this.data.get(t)}set(t,e){this.dataIdsCount++,this.data.set(t,e)}has(t){return this.data.has(t)}delete(t){return this.dataIdsCount--,this.data.delete(t)}numDataIds(){return this.dataIdsCount}},en=class{refCount(t){return Cr("refCount")}incRef(t){return Cr("incRef")}timerAvailable(){return!0}time(t){return Cr("time")}read(t){return Cr("read")}readSync(t){return Cr("readSync")}readToGPU(t,e){return Cr("readToGPU")}numDataIds(){return Cr("numDataIds")}disposeData(t,e){return Cr("disposeData")}write(t,e,o){return Cr("write")}move(t,e,o,n,s){return Cr("move")}createTensorFromGPUData(t,e,o){return Cr("createTensorFromGPUData")}memory(){return Cr("memory")}floatPrecision(){return Cr("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return Cr("dispose")}};function Cr(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function o0(r){let t=r.length,e=0;for(;t>0;)e=Math.random()*t|0,t--,Of(r,t,e)}function ZD(r,t){if(r.length!==t.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${t.length}`);let e=r.length,o=0;for(;e>0;)o=Math.random()*e|0,e--,Of(r,e,o),Of(t,e,o)}function va(r,t,e){return Math.max(r,Math.min(t,e))}function JD(r){return r%2===0?r:r+1}function Of(r,t,e){let o=r[t];r[t]=r[e],r[e]=o}function QD(r){let t=0;for(let e=0;e<r.length;e++)t+=r[e];return t}function tF(r,t){let e=Math.random();return t*e+(1-e)*r}function eF(r,t){let e=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(t[o]);e+=n*n}return e}function T(r,t){if(!r)throw new Error(typeof t=="string"?t:t())}function Mf(r,t,e=""){T(jn(r,t),()=>e+` Shapes ${r} and ${t} must match`)}function ii(r){T(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function Ft(r){if(r.length===0)return 1;let t=r[0];for(let e=1;e<r.length;e++)t*=r[e];return t}function rF(r){return r.length===0}function oF(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==null&&t[e]!==null&&r[e]!==t[e])return!1;return!0}function jn(r,t){if(r===t)return!0;if(r==null||t==null||r.length!==t.length)return!1;for(let e=0;e<r.length;e++)if(r[e]!==t[e])return!1;return!0}function ai(r){return r%1===0}function nF(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let t=Math.exp(2*r);return(t-1)/(t+1)}}function sF(r){let t=Math.ceil(Math.sqrt(r));return[t,Math.ceil(r/t)]}function iF(r){let t=new Uint32Array(r);for(let e=0;e<r;++e)t[e]=e;return o0(t),t}function li(r,t){return t<=r.length?r:r+" ".repeat(t-r.length)}function aF(r,t=n=>0,e,o){return new Promise((n,s)=>{let i=0,a=()=>{if(r()){n();return}i++;let l=t(i);if(e!=null&&i>=e){s();return}o!=null?o(a,l):setTimeout(a,l)};a()})}function lF(r,t){let e=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)e*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(t>0&&t!==e)throw Error(`Size(${t}) must match the product of shape ${r}`);return r}if(e===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(t%e!==0)throw Error(`The implicit shape can't be a fractional number. Got ${t} / ${e}`);let n=r.slice();return n[o]=t/e,n}function Se(r,t){let e=t.length;return r=r==null?t.map((o,n)=>n):[].concat(r),T(r.every(o=>o>=-e&&o<e),()=>`All values in axis param must be in range [-${e}, ${e}) but got axis ${r}`),T(r.every(o=>ai(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?e+o:o)}function Sx(r,t){let e=[],o=[],n=t!=null&&Array.isArray(t)&&t.length===0,s=t==null||n?null:Se(t,r).sort(),i=0;for(let a=0;a<r.length;++a){if(s!=null){if(s[i]===a&&r[a]!==1)throw new Error(`Can't squeeze axis ${a} since its dim '${r[a]}' is not 1`);(s[i]==null||s[i]>a)&&r[a]===1&&(e.push(r[a]),o.push(a)),s[i]<=a&&i++}r[a]!==1&&(e.push(r[a]),o.push(a))}return{newShape:e,keptDims:o}}function cF(r,t){return Lf(r,t)}function Lf(r,t){let e=null;if(r==null||r==="float32")e=new Float32Array(t);else if(r==="int32")e=new Int32Array(t);else if(r==="bool")e=new Uint8Array(t);else if(r==="string")e=new Array(t);else throw new Error(`Unknown data type ${r}`);return e}function kx(r,t){for(let e=0;e<r.length;e++){let o=r[e];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${t} being uploaded contains ${o}.`)}}function Tx(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function uF(r,t){return!(t==="complex64"||t==="float32"&&r!=="complex64"||t==="int32"&&r!=="float32"&&r!=="complex64"||t==="bool"&&r==="bool")}function Sa(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function Nx(r){if(r==null)return 0;let t=0;return r.forEach(e=>t+=e.length),t}function ka(r){return typeof r=="string"||r instanceof String}function n0(r){return typeof r=="boolean"}function s0(r){return typeof r=="number"}function Xn(r){return Array.isArray(r)?Xn(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":s0(r)?"float32":ka(r)?"string":n0(r)?"bool":"float32"}function Ta(r){return!!(r&&r.constructor&&r.call&&r.apply)}function Na(r,t){for(let e=t;e<r;++e)if(r%e===0)return e;return r}function Ao(r){let t=r.length;if(t<2)return[];let e=new Array(t-1);e[t-2]=r[t-1];for(let o=t-3;o>=0;--o)e[o]=e[o+1]*r[o+1];return e}function i0(r,t,e,o=!1){let n=new Array;if(t.length===1){let s=t[0]*(o?2:1);for(let i=0;i<s;i++)n[i]=e[r+i]}else{let s=t[0],i=t.slice(1),a=i.reduce((l,c)=>l*c)*(o?2:1);for(let l=0;l<s;l++)n[l]=i0(r+l*a,i,e,o)}return n}function si(r,t,e=!1){if(r.length===0)return t[0];let o=r.reduce((n,s)=>n*s)*(e?2:1);if(o===0)return[];if(o!==t.length)throw new Error(`[${r}] does not match the input size ${t.length}${e?" for a complex tensor":""}.`);return i0(0,r,t,e)}function pF(r,t){if(Array.isArray(r))return r;if(t==="float32")return r instanceof Float32Array?r:new Float32Array(r);if(t==="int32")return r instanceof Int32Array?r:new Int32Array(r);if(t==="bool"||t==="string")return Uint8Array.from(new Int32Array(r));throw new Error(`Unknown dtype ${t}`)}function Hc(r,t){let e=Ea(r,t);for(let o=0;o<e.length;o++)e[o]=1;return e}function Ea(r,t){if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${t}`)}function fF(r,t){let e=r.reduce((o,n)=>o*n,1);if(t==null||t==="float32")return si(r,new Float32Array(e));if(t==="int32")return si(r,new Int32Array(e));if(t==="bool")return si(r,new Uint8Array(e));throw new Error(`Unknown data type ${t}`)}function Oe(r){r.forEach(t=>{T(Number.isInteger(t)&&t>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function mF(r,t,e){if(t===0)return 0;if(t===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=e[n]*r[n];return o}function dF(r,t,e){if(t===0)return[];if(t===1)return[r];let o=new Array(t);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/e[n]),r-=o[n]*e[n];return o[o.length-1]=r,o}function ci(r){return r&&r.then&&typeof r.then=="function"}var a0="tfjsflags",Kc=class{constructor(t){this.global=t,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=gF,this.populateURLFlags()}setPlatform(t,e){this.platform!=null&&(O().getBool("IS_TEST")||O().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${t}.`)),this.platformName=t,this.platform=e}registerFlag(t,e,o){if(this.flagRegistry[t]={evaluationFn:e,setHook:o},this.urlFlags[t]!=null){let n=this.urlFlags[t];O().getBool("IS_TEST")||O().getBool("PROD")||console.warn(`Setting feature override from URL ${t}: ${n}.`),this.set(t,n)}}async getAsync(t){return t in this.flags?this.flags[t]:(this.flags[t]=await this.evaluateFlag(t),this.flags[t])}get(t){if(t in this.flags)return this.flags[t];let e=this.evaluateFlag(t);if(ci(e))throw new Error(`Flag ${t} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[t]=e,this.flags[t]}getNumber(t){return this.get(t)}getBool(t){return this.get(t)}getString(t){return this.get(t)}getFlags(){return this.flags}get features(){return this.flags}set(t,e){if(this.flagRegistry[t]==null)throw new Error(`Cannot set flag ${t} as it has not been registered.`);this.flags[t]=e,this.flagRegistry[t].setHook!=null&&this.flagRegistry[t].setHook(e)}evaluateFlag(t){if(this.flagRegistry[t]==null)throw new Error(`Cannot evaluate flag '${t}': no evaluation function found.`);return this.flagRegistry[t].evaluationFn()}setFlags(t){this.flags=Object.assign({},t)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let t=this.getQueryParams(this.global.location.search);a0 in t&&t[a0].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=bF(n,s)})}};function gF(r){let t={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(e,...o)=>(xF(t,o[0],o[1]),o.join("="))),t}function xF(r,t,e){r[decodeURIComponent(t)]=decodeURIComponent(e||"")}function bF(r,t){let e=t.toLowerCase();return e==="true"||e==="false"?e==="true":`${+e}`===e?+e:t}function O(){return Ex}var Ex=null;function l0(r){Ex=r}var $x;function Ax(){if($x==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");$x=r}return $x}function yF(){let r=Ax();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function qc(r,t){let e=yF();if(e.has(r))return e.get(r);{let o=t();return e.set(r,o),e.get(r)}}var ui="Acos",pi="Acosh";var $a="AddN";var Yn="ArgMax",Aa="ArgMin",fi="Asin",mi="Asinh",di="Atan",hi="Atanh",gi="Atan2",Zn="AvgPool",Ra="AvgPoolGrad",Jn="AvgPool3D",Da="AvgPool3DGrad",Qn="BatchMatMul",ts="BatchToSpaceND",Fa="Bincount",jc="BitwiseAnd",c0="BroadcastTo",Pf="BroadcastArgs",Ro="Cast",xi="Ceil",rn="ClipByValue",_a="Complex",es="ComplexAbs",rs="Concat",os="Conv2D",Oa="Conv2DBackpropFilter",ns="Conv2DBackpropInput",ss="Conv3D",Ma="Conv3DBackpropFilterV2",La="Conv3DBackpropInputV2";var on="Cosh",Pa="Cumprod",is="Cumsum",za="CropAndResize",Ba="DenseBincount",zf="DepthToSpace",as="DepthwiseConv2dNative",Va="DepthwiseConv2dNativeBackpropFilter",Ga="DepthwiseConv2dNativeBackpropInput",Bf="Diag",Wa="Dilation2D",Xc="Dilation2DBackpropInput",Yc="Dilation2DBackpropFilter",Zc="Draw",nn="RealDiv",Ua="Einsum";var Ha="EluGrad";var bi="Equal";var ls="ExpandDims",yi="Expm1";var Ka="Fill",qa="FlipLeftRight",sn="Floor",an="FloorDiv",cs="FusedBatchNorm",us="GatherV2",Vf="GatherNd",Ci="Greater",ln="GreaterEqual",Do="Identity",Gf="IFFT",ja="Imag",wi="IsFinite",Ii="IsInf",vi="IsNan",ps="LeakyRelu",Si="Less",ki="LessEqual",Wf="LinSpace";var cn="Log1p",Ti="LogicalAnd",Ni="LogicalNot",Jc="LogicalOr";var u0="LogSoftmax";var Xa="LRNGrad";var un="Maximum",fs="MaxPool",Ya="MaxPoolGrad",ms="MaxPool3D",Za="MaxPool3DGrad",Uf="MaxPoolWithArgmax",ds="Mean";var pn="Minimum",Ja="MirrorPad";var Hf="Multinomial",fn="Multiply";var Ei="NotEqual",Qa="NonMaxSuppressionV3",tl="NonMaxSuppressionV4",el="NonMaxSuppressionV5",hs="OnesLike",gs="OneHot",xs="Pack",bs="PadV2";var ys="Prelu",rl="Prod",Kf="RaggedGather",qf="RaggedRange",jf="RaggedTensorToTensor",ol="Range",nl="Real",$i="Reciprocal",mn="Relu",Cs="Reshape",ws="ResizeNearestNeighbor",sl="ResizeNearestNeighborGrad",Is="ResizeBilinear",il="ResizeBilinearGrad",dn="Relu6",vs="Reverse",hn="Round",gn="Rsqrt",Xf="ScatterNd",Yf="TensorScatterUpdate",Zf="SearchSorted",Ss="Select",xn="Selu",ks="Slice";var bn="Sinh",Ai="Sign",yn="Sigmoid",Cn="Softplus",wn="Sqrt";var Ts="SpaceToBatchND",Ns="SplitV",Es="Softmax",Jf="SparseFillEmptyRows",Qf="SparseReshape",tm="SparseSegmentMean",em="SparseSegmentSum",rm="SparseToDense",Ri="SquaredDifference",al="Square",Qc="StaticRegexReplace",om="StridedSlice",nm="StringNGrams",sm="StringSplit",im="StringToHashBucketFast";var In="Tanh",Fo="Tile",am="TopK",ll="Transform",_o="Transpose",lm="Unique",$s="Unpack",As="UnsortedSegmentSum";var Rs="ZerosLike",vn="Step",tu="FromPixels",cl="RotateWithOffset",Di="_FusedMatMul",Fi="FusedConv2D",_i="FusedDepthwiseConv2D";function Oo(...r){O().getBool("IS_TEST")||O().getBool("PROD")||console.warn(...r)}function CF(...r){O().getBool("IS_TEST")||O().getBool("PROD")||console.log(...r)}var cm=qc("kernelRegistry",()=>new Map),Rx=qc("gradRegistry",()=>new Map);function ul(r,t){let e=m0(r,t);return cm.get(e)}function Dx(r){return Rx.get(r)}function Fx(r){let t=cm.entries(),e=[];for(;;){let{done:o,value:n}=t.next();if(o)break;let[s,i]=n,[a]=s.split("_");a===r&&e.push(i)}return e}function um(r){let{kernelName:t,backendName:e}=r,o=m0(t,e);cm.has(o)&&Oo(`The kernel '${t}' for backend '${e}' is already registered`),cm.set(o,r)}function f0(r){let{kernelName:t}=r;Rx.has(t)&&O().getBool("DEBUG")&&Oo(`Overriding the gradient for '${t}'`),Rx.set(t,r)}function m0(r,t){return`${t}_${r}`}var b={};zr(b,{arraysEqual:()=>jn,arraysEqualWithNull:()=>oF,assert:()=>T,assertNonNegativeIntegerDimensions:()=>Oe,assertNonNull:()=>ii,assertShapesMatch:()=>Mf,bytesFromStringArray:()=>Nx,bytesPerElement:()=>Sa,checkConversionForErrors:()=>kx,clamp:()=>va,computeStrides:()=>Ao,convertBackendValuesAndArrayBuffer:()=>pF,createScalarValue:()=>NF,createShuffledIndices:()=>iF,decodeString:()=>hl,distSquared:()=>eF,encodeString:()=>dl,fetch:()=>$F,fingerPrint64:()=>TF,flatten:()=>Fs,getArrayFromDType:()=>Lf,getTypedArrayFromDType:()=>cF,hasEncodingLoss:()=>uF,hexToLong:()=>eu,indexToLoc:()=>dF,inferDtype:()=>Xn,inferFromImplicitShape:()=>lF,isBoolean:()=>n0,isFunction:()=>Ta,isInt:()=>ai,isNumber:()=>s0,isPromise:()=>ci,isScalarShape:()=>rF,isString:()=>ka,isTypedArray:()=>je,isValidDtype:()=>Tx,locToIndex:()=>mF,makeOnesTypedArray:()=>Hc,makeZerosNestedTypedArray:()=>fF,makeZerosTypedArray:()=>Ea,nearestDivisor:()=>Na,nearestLargerEven:()=>JD,now:()=>zi,parseAxisParam:()=>Se,randUniform:()=>tF,repeatedTry:()=>aF,rightPad:()=>li,shuffle:()=>o0,shuffleCombo:()=>ZD,sizeFromShape:()=>Ft,sizeToSquarishShape:()=>sF,squeezeShape:()=>Sx,sum:()=>QD,swap:()=>Of,tanh:()=>nF,toNestedArray:()=>si,toTypedArray:()=>ml});function pm(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}var Lx=vx(S0());var Pi=Lx.default||Lx;function eu(r){return Pi.fromString(r,!0,16)}var T0=eu("c3a5c85c97cb3127"),Li=eu("b492b66fbe98f273"),er=eu("9ae16a3b2f90404f");function Mx(r){return r.xor(r.shru(47))}function N0(r,t,e){let o=r.slice(t,t+e);return Pi.fromBytes(Array.from(o),!0,!0)}function ne(r,t){return N0(r,t,8)}function k0(r,t){return N0(r,t,4)}function Me(r,t){return t===0?r:r.shru(t).or(r.shl(64-t))}function Ds(r,t,e=eu("9ddfea08eb382d69")){let o=r.xor(t).mul(e);o=o.xor(o.shru(47));let n=t.xor(o).mul(e);return n=n.xor(n.shru(47)),n=n.mul(e),n}function IF(r,t,e,o,n,s){n=n.add(r),s=Me(s.add(n).add(o),21);let i=n;return n=n.add(t),n=n.add(e),s=s.add(Me(n,44)),[n.add(o),s.add(i)]}function mm(r,t,e,o){return IF(ne(r,t),ne(r,t+8),ne(r,t+16),ne(r,t+24),e,o)}function vF(r,t=r.length){if(t>=8){let e=er.add(t*2),o=ne(r,0).add(er),n=ne(r,t-8),s=Me(n,37).mul(e).add(o),i=Me(o,25).add(n).mul(e);return Ds(s,i,e)}if(t>=4){let e=er.add(t*2),o=k0(r,0);return Ds(o.shl(3).add(t),k0(r,t-4),e)}if(t>0){let e=r[0],o=r[t>>1],n=r[t-1],s=e+(o<<8),i=t+(n<<2);return Mx(er.mul(s).xor(T0.mul(i))).mul(er)}return er}function SF(r,t=r.length){let e=er.add(t*2),o=ne(r,0).mul(Li),n=ne(r,8),s=ne(r,t-8).mul(e),i=ne(r,t-16).mul(er);return Ds(Me(o.add(n),43).add(Me(s,30)).add(i),o.add(Me(n.add(er),18)).add(s),e)}function kF(r,t=r.length){let e=er.add(t*2),o=ne(r,0).mul(er),n=ne(r,8),s=ne(r,t-8).mul(e),i=ne(r,t-16).mul(er),a=Me(o.add(n),43).add(Me(s,30)).add(i),l=Ds(a,o.add(Me(n.add(er),18)).add(s),e),c=ne(r,16).mul(e),u=ne(r,24),p=a.add(ne(r,t-32)).mul(e),f=l.add(ne(r,t-24)).mul(e);return Ds(Me(c.add(u),43).add(Me(p,30)).add(f),c.add(Me(u.add(o),18)).add(p),e)}function TF(r,t=r.length){let e=Pi.fromNumber(81,!0);if(t<=32)return t<=16?vF(r,t):SF(r,t);if(t<=64)return kF(r,t);let o=e,n=e.mul(Li).add(113),s=Mx(n.mul(er).add(113)).mul(er),i=[Pi.UZERO,Pi.UZERO],a=[Pi.UZERO,Pi.UZERO];o=o.mul(er).add(ne(r,0));let l=0,c=(t-1>>6)*64,u=c+(t-1&63)-63;do o=Me(o.add(n).add(i[0]).add(ne(r,l+8)),37).mul(Li),n=Me(n.add(i[1]).add(ne(r,l+48)),42).mul(Li),o=o.xor(a[1]),n=n.add(i[0]).add(ne(r,l+40)),s=Me(s.add(a[0]),33).mul(Li),i=mm(r,l,i[1].mul(Li),o.add(a[0])),a=mm(r,l+32,s.add(a[1]),n.add(ne(r,l+16))),[s,o]=[o,s],l+=64;while(l!==c);let p=Li.add(s.and(255).shl(1));return l=u,a[0]=a[0].add(t-1&63),i[0]=i[0].add(a[0]),a[0]=a[0].add(i[0]),o=Me(o.add(n).add(i[0]).add(ne(r,l+8)),37).mul(p),n=Me(n.add(i[1]).add(ne(r,l+48)),42).mul(p),o=o.xor(a[1].mul(9)),n=n.add(i[0].mul(9).add(ne(r,l+40))),s=Me(s.add(a[0]),33).mul(p),i=mm(r,l,i[1].mul(p),o.add(a[0])),a=mm(r,l+32,s.add(a[1]),n.add(ne(r,l+16))),[s,o]=[o,s],Ds(Ds(i[0],a[0],p).add(Mx(n).mul(T0)).add(s),Ds(i[1],a[1],p).add(o),p)}function NF(r,t){return t==="string"?dl(r):ml([r],t)}function EF(r,t){return r instanceof Float32Array&&t==="float32"||r instanceof Int32Array&&t==="int32"||r instanceof Uint8Array&&t==="bool"}function ml(r,t){if(t==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=Fs(r)),O().getBool("DEBUG")&&kx(r,t),EF(r,t))return r;if(t==null||t==="float32"||t==="complex64")return new Float32Array(r);if(t==="int32")return new Int32Array(r);if(t==="bool"){let e=new Uint8Array(r.length);for(let o=0;o<e.length;++o)Math.round(r[o])!==0&&(e[o]=1);return e}else throw new Error(`Unknown data type ${t}`)}function zi(){return O().platform.now()}function $F(r,t){return O().platform.fetch(r,t)}function dl(r,t="utf-8"){return t=t||"utf-8",O().platform.encode(r,t)}function hl(r,t="utf-8"){return t=t||"utf-8",O().platform.decode(r,t)}function je(r){return O().platform.isTypedArray!=null?O().platform.isTypedArray(r):pm(r)}function Fs(r,t=[],e=!1){if(t==null&&(t=[]),typeof r=="boolean"||typeof r=="number"||typeof r=="string"||ci(r)||r==null||je(r)&&e)t.push(r);else if(Array.isArray(r)||je(r))for(let o=0;o<r.length;++o)Fs(r[o],t,e);else{let o=-1;for(let n of Object.keys(r))/^([1-9]+[0-9]*|0)$/.test(n)&&(o=Math.max(o,Number(n)));for(let n=0;n<=o;n++)Fs(r[n],t,e)}return t}var dm=class{constructor(t,e){this.backendTimer=t,this.logger=e,e==null&&(this.logger=new Px)}profileKernel(t,e,o){let n,s=()=>{n=o()},i,a=zi();if(this.backendTimer.timerAvailable())i=this.backendTimer.time(s);else{s();for(let c of n)c.dataSync();i=Promise.resolve({kernelMs:zi()-a})}if(O().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let c=0;c<n.length;c++){let u=n[c];u.data().then(p=>{AF(p,u.dtype,t)})}return{kernelName:t,outputs:n,inputs:e,timeMs:i.then(c=>c.kernelMs),extraInfo:i.then(c=>c.getExtraProfileInfo!=null?c.getExtraProfileInfo():"")}}logKernelProfile(t){let{kernelName:e,outputs:o,timeMs:n,inputs:s,extraInfo:i}=t;o.forEach(a=>{Promise.all([a.data(),n,i]).then(l=>{this.logger.logKernelProfile(e,a,l[0],l[1],s,l[2])})})}};function AF(r,t,e){if(t!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${e}'`),!0}return!1}var Px=class{logKernelProfile(t,e,o,n,s,i){let a=typeof n=="number"?li(`${n}ms`,9):n.error,l=li(t,25),c=e.rank,u=e.size,p=li(e.shape.toString(),14),f="";for(let m in s){let d=s[m];if(d!=null){let h=d.shape||e.shape,g=h.length;f+=`${m}: ${g}D ${g>0?h:""} `}}console.log(`%c${l}	%c${a}	%c${c}D ${p}	%c${u}	%c${f}	%c${i}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function E0(r,t,e){let o={},n={};for(let l=0;l<t.length;l++)o[t[l].id]=!0;for(let l=0;l<r.length;l++){let c=r[l],u=c.inputs;for(let p in u){let f=u[p],m=!1;for(let d=0;d<t.length;d++)if(o[f.id]){c.outputs.forEach(h=>o[h.id]=!0),m=!0,n[c.id]=!0;break}if(m)break}}let s={};s[e.id]=!0;let i={};for(let l=r.length-1;l>=0;l--){let c=r[l],u=c.inputs;for(let p=0;p<c.outputs.length;p++)if(s[c.outputs[p].id]){for(let f in u)s[u[f].id]=!0,i[c.id]=!0;break}}let a=[];for(let l=0;l<r.length;l++){let c=r[l];if(n[c.id]&&i[c.id]){let u={};for(let f in c.inputs){let m=c.inputs[f];o[m.id]&&(u[f]=m)}let p=Object.assign({},c);p.inputs=u,p.outputs=c.outputs,a.push(p)}}return a}function $0(r,t,e,o){for(let n=t.length-1;n>=0;n--){let s=t[n],i=[];if(s.outputs.forEach(l=>{let c=r[l.id];c!=null?i.push(c):i.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let a=s.gradient(i);for(let l in s.inputs){if(!(l in a))throw new Error(`Cannot backprop through input ${l}. Available gradients found: ${Object.keys(a)}.`);let c=e(()=>a[l]());if(c.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${l} must have 'float32' dtype, but has '${c.dtype}'`);let u=s.inputs[l];if(!jn(c.shape,u.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${l}' has shape '${c.shape}', which does not match the shape of the input '${u.shape}'`);if(r[u.id]==null)r[u.id]=c;else{let p=r[u.id];r[u.id]=o(p,c),p.dispose()}}}}var A0=20,ru=3,zx=7;function R0(r,t,e,o){let n=Ao(t),s=RF(r,t,e,n),i=t.length,a=hm(r,t,e,n,s),l=["Tensor"];return o&&(l.push(`  dtype: ${e}`),l.push(`  rank: ${i}`),l.push(`  shape: [${t}]`),l.push("  values:")),l.push(a.map(c=>"    "+c).join(`
`)),l.join(`
`)}function RF(r,t,e,o){let n=Ft(t),s=o[o.length-1],i=new Array(s).fill(0),a=t.length,l=e==="complex64"?nu(r):r;if(a>1)for(let c=0;c<n/s;c++){let u=c*s;for(let p=0;p<s;p++)i[p]=Math.max(i[p],ou(l[u+p],0,e).length)}return i}function ou(r,t,e){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(zx))} + ${parseFloat(r[1].toFixed(zx))}j`:ka(r)?o=`'${r}'`:e==="bool"?o=D0(r):o=parseFloat(r.toFixed(zx)).toString(),li(o,t)}function D0(r){return r===0?"false":"true"}function hm(r,t,e,o,n,s=!0){let i=e==="complex64"?2:1,a=t[0],l=t.length;if(l===0){if(e==="complex64"){let h=nu(r);return[ou(h[0],0,e)]}return e==="bool"?[D0(r[0])]:[r[0].toString()]}if(l===1){if(a>A0){let g=ru*i,x=Array.from(r.slice(0,g)),y=Array.from(r.slice((a-ru)*i,a*i));return e==="complex64"&&(x=nu(x),y=nu(y)),["["+x.map((w,C)=>ou(w,n[C],e)).join(", ")+", ..., "+y.map((w,C)=>ou(w,n[a-ru+C],e)).join(", ")+"]"]}return["["+(e==="complex64"?nu(r):Array.from(r)).map((g,x)=>ou(g,n[x],e)).join(", ")+"]"]}let c=t.slice(1),u=o.slice(1),p=o[0]*i,f=[];if(a>A0){for(let h=0;h<ru;h++){let g=h*p,x=g+p;f.push(...hm(r.slice(g,x),c,e,u,n,!1))}f.push("...");for(let h=a-ru;h<a;h++){let g=h*p,x=g+p;f.push(...hm(r.slice(g,x),c,e,u,n,h===a-1))}}else for(let h=0;h<a;h++){let g=h*p,x=g+p;f.push(...hm(r.slice(g,x),c,e,u,n,h===a-1))}let m=l===2?",":"";f[0]="["+(a>0?f[0]+m:"");for(let h=1;h<f.length-1;h++)f[h]=" "+f[h]+m;let d=`,
`;for(let h=2;h<l;h++)d+=`
`;return f[f.length-1]=" "+f[f.length-1]+"]"+(s?"":d),f}function nu(r){let t=[];for(let e=0;e<r.length;e+=2)t.push([r[e],r[e+1]]);return t}var zt=class{constructor(t,e,o){if(this.dtype=e,this.shape=t.slice(),this.size=Ft(t),o!=null){let n=o.length;T(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(e==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||Lf(e,this.size),this.strides=Ao(t)}set(t,...e){e.length===0&&(e=[0]),T(e.length===this.rank,()=>`The number of provided coordinates (${e.length}) must match the rank (${this.rank})`);let o=this.locToIndex(e);this.values[o]=t}get(...t){t.length===0&&(t=[0]);let e=0;for(let n of t){if(n<0||n>=this.shape[e]){let s=`Requested out of range element at ${t}.   Buffer shape=${this.shape}`;throw new Error(s)}e++}let o=t[t.length-1];for(let n=0;n<t.length-1;++n)o+=this.strides[n]*t[n];return this.values[o]}locToIndex(t){if(this.rank===0)return 0;if(this.rank===1)return t[0];let e=t[t.length-1];for(let o=0;o<t.length-1;++o)e+=this.strides[o]*t[o];return e}indexToLoc(t){if(this.rank===0)return[];if(this.rank===1)return[t];let e=new Array(this.shape.length);for(let o=0;o<e.length-1;++o)e[o]=Math.floor(t/this.strides[o]),t-=e[o]*this.strides[o];return e[e.length-1]=t,e}get rank(){return this.shape.length}toTensor(){return mo().makeTensor(this.values,this.shape,this.dtype)}},mo=null,gl=null,DF=null;function F0(r){mo=r}function _0(r){gl=r}function O0(r){DF=r}var qt=class{constructor(t,e,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=t.slice(),this.dtype=e||"float32",this.size=Ft(t),this.strides=Ao(t),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let t=await this.data();return gl.buffer(this.shape,this.dtype,t)}bufferSync(){return gl.buffer(this.shape,this.dtype,this.dataSync())}async array(){let t=await this.data();return si(this.shape,t,this.dtype==="complex64")}arraySync(){return si(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let t=mo().read(this.dataId);if(this.dtype==="string"){let e=await t;try{return e.map(o=>hl(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return t}dataToGPU(t){return this.throwIfDisposed(),mo().readToGPU(this.dataId,t)}dataSync(){this.throwIfDisposed();let t=mo().readSync(this.dataId);if(this.dtype==="string")try{return t.map(e=>hl(e))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return t}async bytes(){this.throwIfDisposed();let t=await mo().read(this.dataId);return this.dtype==="string"?t:new Uint8Array(t.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),mo().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(t=!1){return gl.print(this,t)}clone(){return this.throwIfDisposed(),gl.clone(this)}toString(t=!1){let e=this.dataSync();return R0(e,this.shape,this.dtype,t)}cast(t){return this.throwIfDisposed(),gl.cast(this,t)}variable(t=!0,e,o){return this.throwIfDisposed(),mo().makeVariable(this,t,e,o)}};Object.defineProperty(qt,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function Bx(){return qc("Tensor",()=>qt)}Bx();var Sn=class extends qt{constructor(t,e,o,n){super(t.shape,t.dtype,t.dataId,n),this.trainable=e,this.name=o}assign(t){if(t.dtype!==this.dtype)throw new Error(`dtype of the new value (${t.dtype}) and previous value (${this.dtype}) must match`);if(!jn(t.shape,this.shape))throw new Error(`shape of the new value (${t.shape}) and previous value (${this.shape}) must match`);mo().disposeTensor(this),this.dataId=t.dataId,mo().incRef(this,null)}dispose(){mo().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(Sn,Symbol.hasInstance,{value:r=>r instanceof qt&&r.assign!=null&&r.assign instanceof Function});var Vx;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Vx||(Vx={}));var Gx;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(Gx||(Gx={}));var Wx;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(Wx||(Wx={}));var Ux;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(Ux||(Ux={}));var Hx;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(Hx||(Hx={}));var FF={float32:Ux,int32:Gx,bool:Wx,complex64:Hx};function Ce(r,t){if(r==="string"||t==="string"){if(r==="string"&&t==="string")return"string";throw new Error(`Can not upcast ${r} with ${t}`)}return FF[r][t]}function Bi(r){return Ce(r,"int32")}function gm(r){return r!=null&&typeof r=="object"&&"texture"in r&&r.texture instanceof WebGLTexture}function xm(r){return typeof GPUBuffer<"u"&&r!=null&&typeof r=="object"&&"buffer"in r&&r.buffer instanceof GPUBuffer}function _t(r,t){if(r.dtype===t.dtype)return[r,t];let e=Ce(r.dtype,t.dtype);return[r.cast(e),t.cast(e)]}function bm(r){let t=[];return M0(r,t,new Set),t}function M0(r,t,e){if(r==null)return;if(r instanceof qt){t.push(r);return}if(!_F(r))return;let o=r;for(let n in o){let s=o[n];e.has(s)||(e.add(s),M0(s,t,e))}}function _F(r){return Array.isArray(r)||typeof r=="object"}function Kx(r){return r.kernelName!=null}var ym=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(t=>t.name)))}}}dispose(){for(let t in this.registeredVariables)this.registeredVariables[t].dispose()}},su=class r{constructor(t){this.ENV=t,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new ym}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:t,asyncInit:e}=this.initializeBackendsAndReturnBest();if(e)throw new Error(`The highest priority backend '${t}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(t)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(t){if(!(t in this.registry))if(t in this.registryFactory){let{asyncInit:e}=this.initializeBackend(t);if(e)return null}else return null;return this.registry[t]}findBackendFactory(t){return t in this.registryFactory?this.registryFactory[t].factory:null}registerBackend(t,e,o=1){return t in this.registryFactory?(Oo(`${t} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[t]={factory:e,priority:o},!0)}async setBackend(t){if(this.registryFactory[t]==null)throw new Error(`Backend name '${t}' not found in registry`);if(this.backendName=t,this.registry[t]==null){this.backendInstance=null;let{success:e,asyncInit:o}=this.initializeBackend(t);if(!(o?await e:e))return!1}return this.backendInstance=this.registry[t],this.setupRegisteredKernels(),this.profiler=new dm(this.backendInstance),!0}setupRegisteredKernels(){Fx(this.backendName).forEach(e=>{e.setupFunc!=null&&e.setupFunc(this.backendInstance)})}disposeRegisteredKernels(t){Fx(t).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[t])})}initializeBackend(t){let e=this.registryFactory[t];if(e==null)throw new Error(`Cannot initialize backend ${t}, no registration found.`);try{let o=e.factory();if(o&&!(o instanceof en)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(i=>n<this.pendingBackendInitId?!1:(this.registry[t]=i,this.pendingBackendInit=null,!0)).catch(i=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,Oo(`Initialization of backend ${t} failed`),Oo(i.stack||i.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[t]=o,{success:!0,asyncInit:!1}}catch(o){return Oo(`Initialization of backend ${t} failed`),Oo(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(t){if(!(t in this.registryFactory))throw new Error(`${t} backend not found in registry`);this.backendName===t&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,t in this.registry&&(this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t]),delete this.registryFactory[t],this.backendName===t&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((t,e)=>this.registryFactory[e].priority-this.registryFactory[t].priority)}initializeBackendsAndReturnBest(){let t=this.getSortedBackends();for(let e=0;e<t.length;e++){let o=t[e],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(t,e){let o=this.state.tensorInfo.get(e),n=o.backend,s=this.readSync(e),i=n.refCount(e);n.disposeData(e,!0),o.backend=t,t.move(e,s,o.shape,o.dtype,i),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(t,e){let o=null;if(e==null){if(typeof t!="function")throw new Error("Please provide a function to tidy()");e=t}else{if(typeof t!="string"&&!(t instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof e!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=t}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=e(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(t,e,o){t();try{let n=o();return e(),n}catch(n){throw e(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(t){let e=N.runKernel(Do,{x:t}),o={x:t},n=i=>({x:()=>{let a="float32",l={x:i},c={dtype:a};return N.runKernel(Ro,l,c)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[e],n,s,{}),e}runKernel(t,e,o){if(this.backendName==null&&this.backend,!(ul(t,this.backendName)!=null))throw new Error(`Kernel '${t}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:t,inputs:e,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(t,e,o){let n=this.backend.numDataIds(),s=0;o.forEach(l=>{s+=l.dtype==="complex64"?3:1});let i=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],a=n-e-s-i;if(a>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${a} data ids) after running '${t}'`)}runKernelFunc(t){let e,o=[],n=this.isTapeOn(),s=this.state.numBytes,i=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let a;this.backendName==null&&this.backend;let l,c=Kx(t)?t.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(Kx(t)){let{kernelName:d,inputs:h,attrs:g}=t;this.backendName==null&&this.backend;let x=ul(d,this.backendName);T(x!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),a=()=>{let y=this.backend.numDataIds();l=x.kernelFunc({inputs:h,attrs:g,backend:this.backend});let w=Array.isArray(l)?l:[l];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,y,w);let C=w.map(I=>I.rank!=null?I:this.makeTensorFromTensorInfo(I));if(n){let I=this.getTensorsForGradient(d,h,C);o=this.saveTensorsForBackwardMode(I)}return C}}else{let{forwardFunc:d}=t,h=g=>{n&&(o=g.map(x=>this.keep(this.clone(x))))};a=()=>{let g=this.backend.numDataIds();l=this.tidy(()=>d(this.backend,h));let x=Array.isArray(l)?l:[l];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(c,g,x),x}}let{inputs:u,attrs:p}=t,f=Kx(t)?null:t.backwardsFunc,m;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?e=a():(m=this.profiler.profileKernel(c,u,()=>a()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(m),e=m.outputs)}),n&&this.addTapeNode(c,u,e,f,o,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:c,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-i,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(u).map(d=>u[d]!=null?u[d].shape:null),outputShapes:e.map(d=>d.shape),kernelTimeMs:m.timeMs,extraInfo:m.extraInfo}),Array.isArray(l)?e:e[0]}saveTensorsForBackwardMode(t){return t.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(t,e,o){let n=Dx(t);if(n!=null){let s=n.inputsToSave||[],i=n.outputsToSave||[],a;n.saveAllInputs?(T(Array.isArray(e),()=>"saveAllInputs is true, expected inputs to be an array."),a=Object.keys(e).map(c=>e[c])):a=s.map(c=>e[c]);let l=o.filter((c,u)=>i[u]);return a.concat(l)}return[]}makeTensor(t,e,o,n){if(t==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=t;o==="string"&&ka(t[0])&&(s=t.map(l=>dl(l)));let i=n.write(s,e,o),a=new qt(e,o,i,this.nextTensorId());if(this.trackTensor(a,n),o==="string"){let l=this.state.tensorInfo.get(i),c=Nx(s);this.state.numBytes+=c-l.bytes,l.bytes=c}return a}makeTensorFromDataId(t,e,o,n){o=o||"float32";let s={dataId:t,shape:e,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(t,e){let{dataId:o,shape:n,dtype:s}=t,i=new qt(n,s,o,this.nextTensorId());return this.trackTensor(i,e),i}makeVariable(t,e=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==t.dtype&&(t=t.cast(n));let s=new Sn(t,e,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(t,e){this.state.numTensors++,t.dtype==="string"&&this.state.numStringTensors++;let o=0;t.dtype!=="complex64"&&t.dtype!=="string"&&(o=t.size*Sa(t.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(t.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(t.dataId,{backend:e||this.backend,dtype:t.dtype,shape:t.shape,bytes:o})),t instanceof Sn||this.track(t)}incRef(t,e){this.trackTensor(t,e),this.backend.incRef(t.dataId)}removeDataId(t,e){this.state.tensorInfo.has(t)&&this.state.tensorInfo.get(t).backend===e&&(this.state.tensorInfo.delete(t),this.state.numDataBuffers--)}disposeTensor(t){if(!this.state.tensorInfo.has(t.dataId))return;let e=this.state.tensorInfo.get(t.dataId);if(this.state.numTensors--,t.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=e.bytes),t.dtype!=="complex64"&&t.dtype!=="string"){let o=t.size*Sa(t.dtype);this.state.numBytes-=o}e.backend.disposeData(t.dataId)&&this.removeDataId(t.dataId,e.backend)}disposeVariables(){for(let t in this.state.registeredVariables){let e=this.state.registeredVariables[t];this.disposeVariable(e)}}disposeVariable(t){this.disposeTensor(t),this.state.registeredVariables[t.name]!=null&&delete this.state.registeredVariables[t.name]}memory(){let t=this.backend.memory();return t.numTensors=this.state.numTensors,t.numDataBuffers=this.state.numDataBuffers,t.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(t.unreliable=!0,t.reasons==null&&(t.reasons=[]),t.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),t}async profile(t){this.state.profiling=!0;let e=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await t(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-e,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(t,e,o,n,s,i){let a={id:this.state.nextTapeNodeId++,kernelName:t,inputs:e,outputs:o,saved:s},l=Dx(t);l!=null&&(n=l.gradFunc),n!=null&&(a.gradient=c=>(c=c.map((u,p)=>{if(u==null){let f=o[p],m=Ea(f.size,f.dtype);return this.makeTensor(m,f.shape,f.dtype)}return u}),n(c.length>1?c:c[0],s,i))),this.state.activeTape.push(a)}keep(t){return t.kept=!0,t}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(t){let e={track:[],name:"unnamed scope",id:this.state.nextScopeId++};t&&(e.name=t),this.state.scopeStack.push(e),this.state.activeScope=e}endScope(t){let e=bm(t),o=new Set(e.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let i=this.state.activeScope.track[s];!i.kept&&!o.has(i.id)&&i.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],e.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(t,e,o,n=!1){if(T(e.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",t));T(s instanceof qt,()=>"The result y returned by f() must be a tensor.");let i=E0(this.state.activeTape,e,s);if(!n&&i.length===0&&e.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let a={};a[s.id]=o??OF(s.shape),$0(a,i,c=>this.tidy(c),MF);let l=e.map(c=>a[c.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(c=>{for(let u of c.saved)u.dispose()}),this.state.activeTape=null),{value:s,grads:l}})}customGrad(t){return T(Ta(t),()=>"The f passed in customGrad(f) must be a function."),(...e)=>{T(e.every(a=>a instanceof qt),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};e.forEach((a,l)=>{n[l]=a});let s=(a,l)=>(o=t(...e,l),T(o.value instanceof qt,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),T(Ta(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),i=(a,l)=>{let c=o.gradFunc(a,l),u=Array.isArray(c)?c:[c];T(u.length===e.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),T(u.every(f=>f instanceof qt),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let p={};return u.forEach((f,m)=>{p[m]=()=>f}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:i,inputs:n})}}readSync(t){return this.state.tensorInfo.get(t).backend.readSync(t)}read(t){return this.state.tensorInfo.get(t).backend.read(t)}readToGPU(t,e){return this.state.tensorInfo.get(t).backend.readToGPU(t,e)}async time(t){let e=zi(),o=await this.backend.time(t);return o.wallMs=zi()-e,o}track(t){return this.state.activeScope!=null&&(t.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(t)),t}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new ym;for(let t in this.registry)this.disposeRegisteredKernels(t),this.registry[t].dispose(),delete this.registry[t];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};su.nextTensorId=0;su.nextVariableId=0;function OF(r){let t=Hc(Ft(r),"float32");return N.makeTensor(t,r,"float32")}function qx(){let r=Ax();if(r._tfengine==null){let t=new Kc(r);r._tfengine=new su(t)}return l0(r._tfengine.ENV),F0(()=>r._tfengine),r._tfengine}var N=qx();function MF(r,t){let e={a:r,b:t};return N.runKernel("Add",e)}var Os={};zr(Os,{isBrowser:()=>Xx,isMobile:()=>zF,mockIsMobile:()=>PF});function LF(){return typeof navigator<"u"&&navigator!=null}var jx;function PF(r){jx=r}function zF(r){if(jx!==void 0)return jx;if(r||LF()){if(r||(r=navigator),r.product==="ReactNative")return!0;let t=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!t){let e=r;return e.userAgentData&&e.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(t)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(t.substr(0,4))}return!1}function Xx(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var mr=O();mr.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});mr.registerFlag("IS_BROWSER",()=>Xx());mr.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");mr.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));mr.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));mr.registerFlag("PROD",()=>!1);mr.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>mr.getBool("DEBUG"));mr.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);mr.registerFlag("IS_TEST",()=>!1);mr.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>mr.getBool("DEBUG"));mr.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);mr.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);mr.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function kn(r,t){let e=r;if(je(r))return t==="string"?[]:[r.length];if(gm(r)){let n=r.channels||"RGBA";return[r.height,r.width*n.length]}else if(xm(r))return[r.buffer.size/(t==null?4:Sa(t))];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(e)||je(e)&&t!=="string";)o.push(e.length),e=e[0];return Array.isArray(r)&&O().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&P0(r,o,[]),o}function P0(r,t,e){if(e=e||[],!Array.isArray(r)&&!je(r)){T(t.length===0,()=>`Element arr[${e.join("][")}] is a primitive, but should be an array/TypedArray of ${t[0]} elements`);return}T(t.length>0,()=>`Element arr[${e.join("][")}] should be a primitive, but is an array of ${r.length} elements`),T(r.length===t[0],()=>`Element arr[${e.join("][")}] should have ${t[0]} elements, but has ${r.length} elements`);let o=t.slice(1);for(let n=0;n<r.length;++n)P0(r[n],o,e.concat(n))}function L0(r,t,e,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==t||r==="numeric"&&t==="string")throw new Error(`Argument '${e}' passed to '${o}' must be ${r} tensor, but got ${t} tensor`)}}function k(r,t,e,o="numeric"){if(r instanceof Bx())return L0(o,r.dtype,t,e),r;let n=Xn(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),L0(o,n,t,e),r==null||!je(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let l=r==null?"null":r.constructor.name;throw new Error(`Argument '${t}' passed to '${e}' must be a Tensor or TensorLike, but got '${l}'`)}let s=kn(r,n);!je(r)&&!Array.isArray(r)&&(r=[r]);let a=n!=="string"?ml(r,n):Fs(r,[],!0);return N.makeTensor(a,s,n)}function Cm(r,t,e,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${t} passed to ${e} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,i)=>k(s,`${t}[${i}]`,e,o))}var BF="__op";function $(r){let t=Object.keys(r);if(t.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${t.length} keys.`);let e=t[0],o=r[e];e.endsWith("_")&&(e=e.substring(0,e.length-1)),e=e+BF;let n=(...s)=>{N.startScope(e);try{let i=o(...s);return ci(i)&&console.error("Cannot return a Promise inside of tidy."),N.endScope(i),i}catch(i){throw N.endScope(null),i}};return Object.defineProperty(n,"name",{value:e,configurable:!0}),n}function VF(r,t){let e=k(r,"real","complex"),o=k(t,"imag","complex");Mf(e.shape,o.shape,`real and imag shapes, ${e.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:e,imag:o};return N.runKernel(_a,n)}var Ms=$({complex_:VF});function Mo(r,t,e,o){if(o==null)o=Xn(r);else if(o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(xm(r)||gm(r)){if(o!=="float32"&&o!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${o}.`);return N.backend.createTensorFromGPUData(r,t||e,o)}if(!je(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(t!=null){Oe(t);let n=Ft(t),s=Ft(e);T(n===s,()=>`Based on the provided shape, [${t}], the tensor should have ${n} values but has ${s}`);for(let i=0;i<e.length;++i){let a=e[i],l=i===e.length-1?a!==Ft(t.slice(i)):!0;T(e[i]===t[i]||!l,()=>`Error creating a new Tensor. Inferred shape (${e}) does not match the provided shape (${t}). `)}}return!je(r)&&!Array.isArray(r)&&(r=[r]),t=t||e,r=o!=="string"?ml(r,o):Fs(r,[],!0),N.makeTensor(r,t,o)}function Tn(r,t,e){let o=kn(r,e);return Mo(r,t,o,e)}var Nn={float32:4,float16:2,int32:4,uint16:2,uint8:1,bool:1,complex64:8};var Ve=class r{static join(t){return new r(t).slice()}constructor(t){if(this.shards=[],this.previousShardIndex=0,t==null||(t instanceof Array||(t=[t]),t=t.map(o=>je(o)?o.buffer:o),t.length===0))return;this.bufferUniformSize=t[0].byteLength;let e=0;for(let o=0;o<t.length;o++){let n=t[o];o!==t.length-1&&n.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=e+n.byteLength;this.shards.push({buffer:n,start:e,end:s}),e=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(t=0,e=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(t=isNaN(Number(t))?0:t,e=isNaN(Number(e))?0:e,t=Math.max(0,t),e=Math.min(this.byteLength,e),e<=t)return new ArrayBuffer(0);let o=this.findShardForByte(t);if(o===-1)throw new Error(`Could not find start shard for byte ${t}`);let n=e-t,s=new ArrayBuffer(n),i=new Uint8Array(s),a=0;for(let l=o;l<this.shards.length;l++){let c=this.shards[l],p=t+a-c.start,f=a,d=Math.min(e,c.end)-c.start,h=new Uint8Array(c.buffer,p,d-p);if(i.set(h,f),a+=h.length,e<c.end)break}return s}findShardForByte(t){if(this.shards.length===0||t<0||t>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(t/this.bufferUniformSize),this.previousShardIndex;function e(n){return t<n.start?-1:t>=n.end?1:0}if(e(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let o=GF(this.shards,e);return o===-1?-1:(this.previousShardIndex=o,this.previousShardIndex)}};function GF(r,t){let e=0,o=r.length;for(;e<=o;){let n=Math.floor((o-e)/2)+e,s=t(r[n]);if(s===0)return n;s<0?o=n:e=n+1}return-1}function WF(r){O().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}O0(WF);function Wr(){return N}function iu(){return N.memory()}function L(r,t){return N.tidy(r,t)}function Ct(r){bm(r).forEach(e=>e.dispose())}function rr(r){return N.keep(r)}function wm(r){return N.setBackend(r)}function z0(){return N.ready()}function Im(){return N.backendName}function vm(r,t,e=1){return N.registerBackend(r,t,e)}function Sm(){return N.backend}var Ls=4;async function G0(r,t){let e=[],o=[],n=Array.isArray(r)?r.map(i=>i.name):Object.keys(r);for(let i=0;i<n.length;++i){let a=n[i],l=Array.isArray(r)?r[i].tensor:r[a];if(l.dtype!=="float32"&&l.dtype!=="int32"&&l.dtype!=="bool"&&l.dtype!=="string"&&l.dtype!=="complex64")throw new Error(`Unsupported dtype in weight '${a}': ${l.dtype}`);let c={name:a,shape:l.shape,dtype:l.dtype};if(l.dtype==="string"){let u=new Promise(async p=>{let f=await l.bytes(),m=f.reduce((g,x)=>g+x.length,0)+Ls*f.length,d=new Uint8Array(m),h=0;for(let g=0;g<f.length;g++){let x=f[g],y=new Uint8Array(new Uint32Array([x.length]).buffer);d.set(y,h),h+=Ls,d.set(x,h),h+=x.length}p(d)});o.push(u)}else o.push(l.data());t!=null&&(c.group=t),e.push(c)}let s=await Promise.all(o);return{data:KF(s),specs:e}}function km(r,t){let e=new Ve(r),o={},n=0;for(let s of t){let i=UF(s,(a,l)=>e.slice(n+a,n+l));o[s.name]=W0(s,e.slice(n,n+i)),n+=i}return o}function UF(r,t){let e=Ft(r.shape),o;if("quantization"in r){let n=r.quantization;o=Nn[n.dtype]}else if(r.dtype==="string"){let n=0;for(let s=0;s<e;s++)n+=Ls+new Uint32Array(t(n,n+Ls))[0];return n}else o=Nn[r.dtype];return e*o}async function HF(r,t){let e=Ft(r.shape),o;if("quantization"in r){let n=r.quantization;o=Nn[n.dtype]}else if(r.dtype==="string"){let n=0;for(let s=0;s<e;s++)n+=Ls+new Uint32Array(await t(n,n+Ls))[0];return n}else o=Nn[r.dtype];return e*o}function W0(r,t){let e=r.name,o=r.dtype,n=r.shape,s=Ft(n),i,a=0;if("quantization"in r){let l=r.quantization;if(l.dtype==="uint8"||l.dtype==="uint16"){if(!("min"in l&&"scale"in l))throw new Error(`Weight ${r.name} with quantization ${l.dtype} doesn't have corresponding metadata min and scale.`)}else if(l.dtype==="float16"){if(o!=="float32")throw new Error(`Weight ${r.name} is quantized with ${l.dtype} which only supports weights of type float32 not ${o}.`)}else throw new Error(`Weight ${r.name} has unknown quantization dtype ${l.dtype}. Supported quantization dtypes are: 'uint8', 'uint16', and 'float16'.`);let c=Nn[l.dtype],u=l.dtype==="uint8"?new Uint8Array(t):new Uint16Array(t);if(o==="float32")if(l.dtype==="uint8"||l.dtype==="uint16"){i=new Float32Array(u.length);for(let p=0;p<u.length;p++){let f=u[p];i[p]=f*l.scale+l.min}}else if(l.dtype==="float16")i=YF()(u);else throw new Error(`Unsupported quantization type ${l.dtype} for weight type float32.`);else if(o==="int32"){if(l.dtype!=="uint8"&&l.dtype!=="uint16")throw new Error(`Unsupported quantization type ${l.dtype} for weight type int32.`);i=new Int32Array(u.length);for(let p=0;p<u.length;p++){let f=u[p];i[p]=Math.round(f*l.scale+l.min)}}else throw new Error(`Unsupported dtype in weight '${e}': ${o}`);a+=s*c}else if(o==="string"){let l=Ft(r.shape);i=[];for(let c=0;c<l;c++){let u=new Uint32Array(t.slice(a,a+Ls))[0];a+=Ls;let p=new Uint8Array(t.slice(a,a+u));i.push(p),a+=u}}else{let l=Nn[o];if(o==="float32")i=new Float32Array(t);else if(o==="int32")i=new Int32Array(t);else if(o==="bool")i=new Uint8Array(t);else if(o==="complex64"){i=new Float32Array(t);let c=new Float32Array(i.length/2),u=new Float32Array(i.length/2);for(let d=0;d<c.length;d++)c[d]=i[d*2],u[d]=i[d*2+1];let p=Tn(c,n,"float32"),f=Tn(u,n,"float32"),m=Ms(p,f);return p.dispose(),f.dispose(),m}else throw new Error(`Unsupported dtype in weight '${e}': ${o}`);a+=s*l}return Tn(i,n,o)}async function B0(r,t,e){let o=new Uint8Array(t);for(;o.byteLength<e;){let{done:n,value:s}=await r.read();if(n&&s==null){let a=e-o.byteLength;throw new Error(`Reader is done but ${a} bytes are still expected`)}let i=new Uint8Array(o.length+s.byteLength);i.set(o,0),i.set(new Uint8Array(s),o.length),o=i}return o.buffer}async function U0(r,t){let e={},o=r.getReader(),n=new ArrayBuffer(0);for(let s of t){let i=await HF(s,async(c,u)=>(n=await B0(o,n,u),n.slice(c,u)));n=await B0(o,n,i);let a=n.slice(0,i);n=n.slice(i);let l=W0(s,a);if(e[s.name]=l,Im()==="webgpu"){let c=Sm();"uploadToGPU"in c&&Ft(l.shape)>=O().get("WEBGPU_CPU_HANDOFF_SIZE_THRESHOLD")&&c.uploadToGPU(l.dataId)}}return e}function KF(r){if(r===null)throw new Error(`Invalid input value: ${JSON.stringify(r)}`);let t=0,e=[];r.forEach(s=>{if(t+=s.byteLength,e.push(s.byteLength===s.buffer.byteLength?s:new s.constructor(s)),!(s instanceof Float32Array||s instanceof Int32Array||s instanceof Uint8Array))throw new Error(`Unsupported TypedArray subtype: ${s.constructor.name}`)});let o=new Uint8Array(t),n=0;return e.forEach(s=>{o.set(new Uint8Array(s.buffer),n),n+=s.byteLength}),o.buffer}var Yx=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function V0(r){return Yx?Buffer.byteLength(r,"utf8"):new Blob([r]).size}function H0(r){if(Yx)return Buffer.from(r).toString("base64");let t=new Uint8Array(r),e="";for(let o=0,n=t.length;o<n;o++)e+=String.fromCharCode(t[o]);return btoa(e)}function K0(r){if(Yx){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let t=atob(r),e=new Uint8Array(t.length);for(let o=0;o<t.length;++o)e.set([t.charCodeAt(o)],o);return e.buffer}function q0(r){return Ve.join(r)}function Zx(r){for(r=r.trim();r.endsWith("/");)r=r.slice(0,r.length-1);let e=r.split("/");return e[e.length-1]}function Tm(r,t){let e={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:t};return r.signature!=null&&(e.signature=r.signature),r.userDefinedMetadata!=null&&(e.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(e.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(e.initializerSignature=r.initializerSignature),r.trainingConfig!=null&&(e.trainingConfig=r.trainingConfig),e}function Jx(r,t,e){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!t)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!e)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=t,o.weightData=e}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(o.initializerSignature=r.initializerSignature),o}async function xl(r,t){let e,o;return r.weightsManifest!=null&&([e,o]=await t(r.weightsManifest)),Jx(r,e,o)}function Lo(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:V0(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:V0(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:new Ve(r.weightData).byteLength}}function au(r){let t=[];for(let e of r)t.push(...e.weights);return t}function qF(){let r=e=>{let o=e<<13,n=0;for(;(o&8388608)===0;)n-=8388608,o<<=1;return o&=-8388609,n+=947912704,o|n},t=new Uint32Array(2048);t[0]=0;for(let e=1;e<1024;e++)t[e]=r(e);for(let e=1024;e<2048;e++)t[e]=939524096+(e-1024<<13);return t}function jF(){let r=new Uint32Array(64);r[0]=0,r[31]=1199570944,r[32]=2147483648,r[63]=3347054592;for(let t=1;t<31;t++)r[t]=t<<23;for(let t=33;t<63;t++)r[t]=2147483648+(t-32<<23);return r}function XF(){let r=new Uint32Array(64);for(let t=0;t<64;t++)r[t]=1024;return r[0]=r[32]=0,r}function YF(){let r=qF(),t=jF(),e=XF();return o=>{let n=new ArrayBuffer(4*o.length),s=new Uint32Array(n);for(let i=0;i<o.length;i++){let a=o[i],l=r[e[a>>10]+(a&1023)]+t[a>>10];s[i]=l}return new Float32Array(n)}}var $e=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(t){r.getInstance().saveRouters.push(t)}static registerLoadRouter(t){r.getInstance().loadRouters.push(t)}static getSaveHandlers(t){return r.getHandlers(t,"save")}static getLoadHandlers(t,e){return r.getHandlers(t,"load",e)}static getHandlers(t,e,o){let n=[];return(e==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(i=>{let a=i(t,o);a!==null&&n.push(a)}),n}},j0=r=>$e.registerSaveRouter(r),X0=r=>$e.registerLoadRouter(r),Y0=r=>$e.getSaveHandlers(r),Z0=(r,t)=>$e.getLoadHandlers(r,t);var Qx="tensorflowjs",tb=1,Vi="models_store",Ps="model_info_store";function J0(){if(!O().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,t=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(t==null)throw new Error("The current browser does not appear to support IndexedDB.");return t}function eb(r){let t=r.result;t.createObjectStore(Vi,{keyPath:"modelPath"}),t.createObjectStore(Ps,{keyPath:"modelPath"})}var Po=class{constructor(t){if(this.indexedDB=J0(),t==null||!t)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=t}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,t)}async load(){return this.databaseAction(this.modelPath)}databaseAction(t,e){return new Promise((o,n)=>{let s=this.indexedDB.open(Qx,tb);s.onupgradeneeded=()=>eb(s),s.onsuccess=()=>{let i=s.result;if(e==null){let a=i.transaction(Vi,"readonly"),c=a.objectStore(Vi).get(this.modelPath);c.onsuccess=()=>{if(c.result==null)return i.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(c.result.modelArtifacts)},c.onerror=u=>(i.close(),n(c.error)),a.oncomplete=()=>i.close()}else{e.weightData=Ve.join(e.weightData);let a=Lo(e),l=i.transaction(Ps,"readwrite"),c=l.objectStore(Ps),u;try{u=c.put({modelPath:this.modelPath,modelArtifactsInfo:a})}catch(f){return n(f)}let p;u.onsuccess=()=>{p=i.transaction(Vi,"readwrite");let f=p.objectStore(Vi),m;try{m=f.put({modelPath:this.modelPath,modelArtifacts:e,modelArtifactsInfo:a})}catch(d){return n(d)}m.onsuccess=()=>o({modelArtifactsInfo:a}),m.onerror=d=>{c=l.objectStore(Ps);let h=c.delete(this.modelPath);h.onsuccess=()=>(i.close(),n(m.error)),h.onerror=g=>(i.close(),n(m.error))}},u.onerror=f=>(i.close(),n(u.error)),l.oncomplete=()=>{p==null?i.close():p.oncomplete=()=>i.close()}}},s.onerror=i=>n(s.error)})}};Po.URL_SCHEME="indexeddb://";var Q0=r=>O().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Po.URL_SCHEME)?ZF(r.slice(Po.URL_SCHEME.length)):null;$e.registerSaveRouter(Q0);$e.registerLoadRouter(Q0);function ZF(r){return new Po(r)}function JF(r){return r.startsWith(Po.URL_SCHEME)?r.slice(Po.URL_SCHEME.length):r}var Nm=class{constructor(){this.indexedDB=J0()}async listModels(){return new Promise((t,e)=>{let o=this.indexedDB.open(Qx,tb);o.onupgradeneeded=()=>eb(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(Ps,"readonly"),a=s.objectStore(Ps).getAll();a.onsuccess=()=>{let l={};for(let c of a.result)l[c.modelPath]=c.modelArtifactsInfo;t(l)},a.onerror=l=>(n.close(),e(a.error)),s.oncomplete=()=>n.close()},o.onerror=n=>e(o.error)})}async removeModel(t){return t=JF(t),new Promise((e,o)=>{let n=this.indexedDB.open(Qx,tb);n.onupgradeneeded=()=>eb(n),n.onsuccess=()=>{let s=n.result,i=s.transaction(Ps,"readwrite"),a=i.objectStore(Ps),l=a.get(t),c;l.onsuccess=()=>{if(l.result==null)return s.close(),o(new Error(`Cannot find model with path '${t}' in IndexedDB.`));{let u=a.delete(t),p=()=>{c=s.transaction(Vi,"readwrite");let m=c.objectStore(Vi).delete(t);m.onsuccess=()=>e(l.result.modelArtifactsInfo),m.onerror=d=>o(l.error)};u.onsuccess=p,u.onerror=f=>(p(),s.close(),o(l.error))}},l.onerror=u=>(s.close(),o(l.error)),i.oncomplete=()=>{c==null?s.close():c.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}};var En="/",bl="tensorflowjs_models",tw="info",QF="model_topology",t_="weight_specs",e_="weight_data",r_="model_metadata";function ew(r){return{info:[bl,r,tw].join(En),topology:[bl,r,QF].join(En),weightSpecs:[bl,r,t_].join(En),weightData:[bl,r,e_].join(En),modelMetadata:[bl,r,r_].join(En)}}function rw(r){for(let t of Object.values(r))window.localStorage.removeItem(t)}function o_(r){let t=r.split(En);if(t.length<3)throw new Error(`Invalid key format: ${r}`);return t.slice(1,t.length-1).join(En)}function n_(r){return r.startsWith(zo.URL_SCHEME)?r.slice(zo.URL_SCHEME.length):r}var zo=class{constructor(t){if(!O().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,t==null||!t)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=t,this.keys=ew(this.modelPath)}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let e=JSON.stringify(t.modelTopology),o=JSON.stringify(t.weightSpecs),n=Lo(t),s=Ve.join(t.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,e),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,H0(s));let i={format:t.format,generatedBy:t.generatedBy,convertedBy:t.convertedBy,signature:t.signature!=null?t.signature:void 0,userDefinedMetadata:t.userDefinedMetadata!=null?t.userDefinedMetadata:void 0,modelInitializer:t.modelInitializer!=null?t.modelInitializer:void 0,initializerSignature:t.initializerSignature!=null?t.initializerSignature:void 0,trainingConfig:t.trainingConfig!=null?t.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(i)),{modelArtifactsInfo:n}}catch{throw rw(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let t=JSON.parse(this.LS.getItem(this.keys.info));if(t==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(t.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let e={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);e.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);e.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let a=JSON.parse(s);e.format=a.format,e.generatedBy=a.generatedBy,e.convertedBy=a.convertedBy,a.signature!=null&&(e.signature=a.signature),a.userDefinedMetadata!=null&&(e.userDefinedMetadata=a.userDefinedMetadata),a.modelInitializer!=null&&(e.modelInitializer=a.modelInitializer),a.initializerSignature!=null&&(e.initializerSignature=a.initializerSignature),a.trainingConfig!=null&&(e.trainingConfig=a.trainingConfig)}let i=this.LS.getItem(this.keys.weightData);if(i==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return e.weightData=K0(i),e}};zo.URL_SCHEME="localstorage://";var ow=r=>O().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(zo.URL_SCHEME)?s_(r.slice(zo.URL_SCHEME.length)):null;$e.registerSaveRouter(ow);$e.registerLoadRouter(ow);function s_(r){return new zo(r)}var Em=class{constructor(){T(O().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),T(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let t={},e=bl+En,o=En+tw;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(e)&&s.endsWith(o)){let i=o_(s);t[i]=JSON.parse(this.LS.getItem(s))}}return t}async removeModel(t){t=n_(t);let e=ew(t);if(this.LS.getItem(e.info)==null)throw new Error(`Cannot find model at path '${t}'`);let o=JSON.parse(this.LS.getItem(e.info));return rw(e),o}};var yl="://",ho=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(t,e){T(t!=null,()=>"scheme must not be undefined or null."),t.endsWith(yl)&&(t=t.slice(0,t.indexOf(yl))),T(t.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();T(o.managers[t]==null,()=>`A model store manager is already registered for scheme '${t}'.`),o.managers[t]=e}static getManager(t){let e=r.getInstance().managers[t];if(e==null)throw new Error(`Cannot find model manager for scheme '${t}'`);return e}static getSchemes(){return Object.keys(r.getInstance().managers)}};function $m(r){if(r.indexOf(yl)===-1)throw new Error(`The url string provided does not contain a scheme. Supported schemes are: ${ho.getSchemes().join(",")}`);return{scheme:r.split(yl)[0],path:r.split(yl)[1]}}async function nw(r,t,e=!1){T(r!==t,()=>`Old path and new path are the same: '${r}'`);let o=$e.getLoadHandlers(r);T(o.length>0,()=>`Copying failed because no load handler is found for source URL ${r}.`),T(o.length<2,()=>`Copying failed because more than one (${o.length}) load handlers for source URL ${r}.`);let n=o[0],s=$e.getSaveHandlers(t);T(s.length>0,()=>`Copying failed because no save handler is found for destination URL ${t}.`),T(s.length<2,()=>`Copying failed because more than one (${o.length}) save handlers for destination URL ${t}.`);let i=s[0],a=$m(r).scheme,l=$m(r).path,c=a===$m(r).scheme,u=await n.load();e&&c&&await ho.getManager(a).removeModel(l);let p=await i.save(u);return e&&!c&&await ho.getManager(a).removeModel(l),p.modelArtifactsInfo}async function sw(){let r=ho.getSchemes(),t={};for(let e of r){let o=await ho.getManager(e).listModels();for(let n in o){let s=e+yl+n;t[s]=o[n]}}return t}async function iw(r){let t=$m(r);return ho.getManager(t.scheme).removeModel(t.path)}async function aw(r,t){return nw(r,t,!1)}async function lw(r,t){return nw(r,t,!0)}var rb=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(t,e){return fetch(t,e)}now(){return performance.now()}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${e}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(t)}decode(t,e){return new TextDecoder(e).decode(t)}setTimeoutCustom(t,e){if(typeof window>"u"||!O().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(t,e);return}this.functionRefs.push(t),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},e),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(t){return pm(t)}};if(O().get("IS_BROWSER")){O().setPlatform("browser",new rb);try{ho.registerManager(zo.URL_SCHEME,new Em)}catch{}try{ho.registerManager(Po.URL_SCHEME,new Nm)}catch{}}var i_={importFetch:()=>cw()},ob;var nb=class{constructor(){this.util=uw(),this.textEncoder=new this.util.TextEncoder}fetch(t,e){return O().global.fetch!=null?O().global.fetch(t,e):(ob==null&&(ob=i_.importFetch()),ob(t,e))}now(){let t=process.hrtime();return t[0]*1e3+t[1]/1e6}encode(t,e){if(e!=="utf-8"&&e!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${e}`);return this.textEncoder.encode(t)}decode(t,e){return t.length===0?"":new this.util.TextDecoder(e).decode(t)}isTypedArray(t){return this.util.types.isFloat32Array(t)||this.util.types.isInt32Array(t)||this.util.types.isUint8Array(t)||this.util.types.isUint8ClampedArray(t)}};O().get("IS_NODE")&&!O().get("IS_BROWSER")&&O().setPlatform("node",new nb);function pt(r,t="float32",e){return t=t||"float32",Oe(r),new zt(r,t,e)}function a_(r,t){let e=k(r,"x","cast");if(!Tx(t))throw new Error(`Failed to cast to unknown dtype ${t}`);if(t==="string"&&e.dtype!=="string"||t!=="string"&&e.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:e},n={dtype:t};return N.runKernel(Ro,o,n)}var X=$({cast_:a_});function l_(r){let e={x:k(r,"x","clone","string_or_numeric")};return N.runKernel(Do,e)}var Ar=$({clone_:l_});function pw(r,t=!1){console.log(r.toString(t))}qx();var c_={buffer:pt,cast:X,clone:Ar,print:pw};_0(c_);function u_(r,t){let e=k(r,"a","add"),o=k(t,"b","add");[e,o]=_t(e,o);let n={a:e,b:o};return N.runKernel("Add",n)}var K=$({add_:u_});function p_(r,t){let e=k(r,"a","floorDiv"),o=k(t,"b","floorDiv");[e,o]=_t(e,o);let n={a:e,b:o};return N.runKernel(an,n)}var fw=$({floorDiv_:p_});function f_(r,t){let e=k(r,"a","div"),o=k(t,"b","div");if([e,o]=_t(e,o),e.dtype==="int32"&&o.dtype==="int32")return fw(e,o);let n={a:e,b:o},s={};return N.runKernel(nn,n,s)}var et=$({div_:f_});function m_(r,t){let e=k(r,"a","mul"),o=k(t,"b","mul");[e,o]=_t(e,o);let n={a:e,b:o};return N.runKernel(fn,n)}var R=$({mul_:m_});function d_(r){let t=k(r,"x","abs");if(t.dtype==="complex64"){let e={x:t};return N.runKernel(es,e)}else{let e={x:t};return N.runKernel("Abs",e)}}var Te=$({abs_:d_});function h_(r,t=null,e=!1){let n={x:k(r,"x","all","bool")},s={axis:t,keepDims:e};return N.runKernel("All",n,s)}var sb=$({all_:h_});function g_(r,t=null,e=!1){let n={x:k(r,"x","any","bool")},s={axis:t,keepDims:e};return N.runKernel("Any",n,s)}var Dm=$({any_:g_});function x_(r,t=0){let o={x:k(r,"x","argMax")},n={axis:t};return N.runKernel(Yn,o,n)}var Gi=$({argMax_:x_});function b_(r,t,e,o,n="NHWC",s){let i=r[3],a=[...t,i],l=dw(n);return Wi(r,a,e,s,o,null,null,l)}function y_(r,t,e,o,n,s,i="channelsLast"){let[a,l]=lu(t),c;if(i==="channelsLast")c=[a,l,r[3],r[3]];else if(i==="channelsFirst")c=[a,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${i}`);return Wi(r,c,e,o,n,s,!1,i)}function C_(r,t,e,o,n,s,i="NDHWC"){let[a,l,c]=ib(t),u,p;if(i==="NDHWC")p="channelsLast",u=[a,l,c,r[4],r[4]];else if(i==="NCDHW")p="channelsFirst",u=[a,l,c,r[1],r[1]];else throw new Error(`Unknown dataFormat ${i}`);return mw(r,u,e,o,n,!1,p,s)}function Wi(r,t,e,o,n,s,i=!1,a="channelsLast"){let[l,c,u,p]=[-1,-1,-1,-1];if(a==="channelsLast")[l,c,u,p]=r;else if(a==="channelsFirst")[l,p,c,u]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,m,,d]=t,[h,g]=lu(e),[x,y]=lu(o),w=wl(f,x),C=wl(m,y),{padInfo:I,outHeight:S,outWidth:E}=v_(n,c,u,h,g,w,C,s,a),A=i?d*p:d,D;return a==="channelsFirst"?D=[l,A,S,E]:a==="channelsLast"&&(D=[l,S,E,A]),{batchSize:l,dataFormat:a,inHeight:c,inWidth:u,inChannels:p,outHeight:S,outWidth:E,outChannels:A,padInfo:I,strideHeight:h,strideWidth:g,filterHeight:f,filterWidth:m,effectiveFilterHeight:w,effectiveFilterWidth:C,dilationHeight:x,dilationWidth:y,inShape:r,outShape:D,filterShape:t}}function mw(r,t,e,o,n,s=!1,i="channelsLast",a){let[l,c,u,p,f]=[-1,-1,-1,-1,-1];if(i==="channelsLast")[l,c,u,p,f]=r;else if(i==="channelsFirst")[l,f,c,u,p]=r;else throw new Error(`Unknown dataFormat ${i}`);let[m,d,h,,g]=t,[x,y,w]=ib(e),[C,I,S]=ib(o),E=wl(m,C),A=wl(d,I),D=wl(h,S),{padInfo:_,outDepth:P,outHeight:z,outWidth:B}=S_(n,c,u,p,x,y,w,E,A,D,a),G=s?g*f:g,V;return i==="channelsFirst"?V=[l,G,P,z,B]:i==="channelsLast"&&(V=[l,P,z,B,G]),{batchSize:l,dataFormat:i,inDepth:c,inHeight:u,inWidth:p,inChannels:f,outDepth:P,outHeight:z,outWidth:B,outChannels:G,padInfo:_,strideDepth:x,strideHeight:y,strideWidth:w,filterDepth:m,filterHeight:d,filterWidth:h,effectiveFilterDepth:E,effectiveFilterHeight:A,effectiveFilterWidth:D,dilationDepth:C,dilationHeight:I,dilationWidth:S,inShape:r,outShape:V,filterShape:t}}function w_(r,t,e,o,n){o==null&&(o=ab(r,t,e));let s=r[0],i=r[1],a=cu((s-t+2*o)/e+1,n),l=cu((i-t+2*o)/e+1,n);return[a,l]}function I_(r,t,e,o,n,s){n==null&&(n=ab(r,t[0],o[0]));let i=[0,0,0,e];for(let a=0;a<3;a++)r[a]+2*n>=t[a]&&(i[a]=cu((r[a]-t[a]+2*n)/o[a]+1,s));return i}function ab(r,t,e,o=1){let n=wl(t,o);return Math.floor((r[0]*(e-1)-e+n)/2)}function lu(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function ib(r){return typeof r=="number"?[r,r,r]:r}function wl(r,t){return t<=1?r:r+(r-1)*(t-1)}function v_(r,t,e,o,n,s,i,a,l){let c,u,p;if(typeof r=="number"){c={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let m=w_([t,e],s,o,r,a);u=m[0],p=m[1]}else if(r==="same"){u=Math.ceil(t/o),p=Math.ceil(e/n);let f=Math.max(0,(u-1)*o+s-t),m=Math.max(0,(p-1)*n+i-e),d=Math.floor(f/2),h=f-d,g=Math.floor(m/2),x=m-g;c={top:d,bottom:h,left:g,right:x,type:"SAME"}}else if(r==="valid")c={top:0,bottom:0,left:0,right:0,type:"VALID"},u=Math.ceil((t-s+1)/o),p=Math.ceil((e-i+1)/n);else if(typeof r=="object"){let f=l==="channelsLast"?r[1][0]:r[2][0],m=l==="channelsLast"?r[1][1]:r[2][1],d=l==="channelsLast"?r[2][0]:r[3][0],h=l==="channelsLast"?r[2][1]:r[3][1];c={top:f,bottom:m,left:d,right:h,type:f===0&&m===0&&d===0&&h===0?"VALID":"EXPLICIT"},u=cu((t-s+f+m)/o+1,a),p=cu((e-i+d+h)/n+1,a)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:c,outHeight:u,outWidth:p}}function S_(r,t,e,o,n,s,i,a,l,c,u){let p,f,m,d;if(r==="valid"&&(r=0),typeof r=="number"){p={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let g=I_([t,e,o,1],[a,l,c],1,[n,s,i],r,u);f=g[0],m=g[1],d=g[2]}else if(r==="same"){f=Math.ceil(t/n),m=Math.ceil(e/s),d=Math.ceil(o/i);let h=(f-1)*n+a-t,g=(m-1)*s+l-e,x=(d-1)*i+c-o,y=Math.floor(h/2),w=h-y,C=Math.floor(g/2),I=g-C,S=Math.floor(x/2),E=x-S;p={top:C,bottom:I,left:S,right:E,front:y,back:w,type:"SAME"}}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:p,outDepth:f,outHeight:m,outWidth:d}}function cu(r,t){if(!t)return Math.trunc(r);switch(t){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${t}`)}}function Rr(r){let[t,e,o]=lu(r);return t===1&&e===1&&o===1}function Xe(r,t){return Rr(r)||Rr(t)}function Bo(r){return lu(r).every(t=>t>0)}function dw(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function jt(r,t,e){if(e!=null){if(typeof t=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);if(typeof t=="number")T(ai(t),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${t}.`);else if(typeof t=="object")t.forEach(o=>{o.forEach(n=>{T(ai(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${e} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${t}`)}}function k_(r,t){let o={x:k(r,"x","reshape","string_or_numeric")},n={shape:t};return N.runKernel(Cs,o,n)}var M=$({reshape_:k_});function T_(r,t,e,o,n){let s=k(r,"x","avgPool","float32"),i=1;T(Xe(e,i),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${i}'`);let a=s,l=!1;s.rank===3&&(l=!0,a=M(s,[1,s.shape[0],s.shape[1],s.shape[2]])),T(a.rank===4,()=>`Error in avgPool: x must be rank 4 but got rank ${a.rank}.`),jt("avgPool",o,n);let c={x:a},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n},p=N.runKernel(Zn,c,u);return p=X(p,s.dtype),l?M(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var lb=$({avgPool_:T_});function N_(r,t,e,o,n,s="NDHWC"){let i=k(r,"x","avgPool3d","float32"),a=i,l=!1;i.rank===4&&(l=!0,a=M(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),T(a.rank===5,()=>`Error in avgPool3d: x must be rank 5 but got rank ${a.rank}.`),T(s==="NDHWC",()=>`Error in avgPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),T(typeof e=="number"&&e>0||Array.isArray(e)&&e[0]>0&&e[1]>0&&e[2]>0,()=>`Error in avgPool3d: Stride must be > 0, but got '${e}'`),jt("avgPool3d",o,n);let c={x:a},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},p=N.runKernel(Jn,c,u);return p=X(p,a.dtype),l?M(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var cb=$({avgPool3d_:N_});function E_(r,t=0){T(r.length>=1,()=>"Pass at least one tensor to concat");let e=Cm(r,"tensors","concat","string_or_numeric");if(e[0].dtype==="complex64"&&e.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),e.length===1)return Ar(e[0]);let o=e,n={axis:t};return N.runKernel(rs,o,n)}var Ne=$({concat_:E_});function $_(r,t,e=!1,o=!1){let n=k(r,"a","matMul"),s=k(t,"b","matMul");[n,s]=_t(n,s);let i={a:n,b:s},a={transposeA:e,transposeB:o};return N.runKernel(Qn,i,a)}var Wt=$({matMul_:$_});function A_(r){let e={x:k(r,"x","sigmoid","float32")};return N.runKernel(yn,e)}var zs=$({sigmoid_:A_});function R_(r,t,e){let o=k(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:t,size:e};return N.runKernel(ks,n,s)}var Bt=$({slice_:R_});function D_(r){let e={x:k(r,"x","tanh","float32")};return N.runKernel(In,e)}var uu=$({tanh_:D_});function F_(r,t,e){let o=k(r,"x","batchToSpaceND"),n=t.reduce((a,l)=>a*l);T(o.rank>=1+t.length,()=>`input rank is ${o.rank} but should be > than blockShape.length ${t.length}`),T(e.length===t.length,()=>`crops.length is ${e.length} but should be equal to blockShape.length  ${t.length}`),T(o.shape[0]%n===0,()=>`input tensor batch is ${o.shape[0]} but is not divisible by the product of the elements of blockShape ${t.join(" * ")} === ${n}`);let s={x:o},i={blockShape:t,crops:e};return N.runKernel(ts,s,i)}var hw=$({batchToSpaceND_:F_});function gw(r){let t;return r.rank===0||r.rank===1?t=M(r,[1,1,1,r.size]):r.rank===2?t=M(r,[1,1,r.shape[0],r.shape[1]]):r.rank===3?t=M(r,[1,r.shape[0],r.shape[1],r.shape[2]]):t=r,t}function __(r,t,e,o,n,s){s==null&&(s=.001);let i=k(r,"x","batchNorm"),a=k(t,"mean","batchNorm"),l=k(e,"variance","batchNorm"),c;n!=null&&(c=k(n,"scale","batchNorm"));let u;o!=null&&(u=k(o,"offset","batchNorm")),T(a.rank===l.rank,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),T(u==null||a.rank===u.rank,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),T(c==null||a.rank===c.rank,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let f={x:gw(i),scale:c,offset:u,mean:a,variance:l},m={varianceEpsilon:s},d=N.runKernel(cs,f,m);return M(d,i.shape)}var Il=$({batchNorm_:__});function O_(r,t,e,o,n,s){let i=k(r,"x","batchNorm"),a=k(t,"mean","batchNorm"),l=k(e,"variance","batchNorm"),c;n!=null&&(c=k(n,"scale","batchNorm"));let u;return o!=null&&(u=k(o,"offset","batchNorm")),T(i.rank===2,()=>`Error in batchNorm2D: x must be rank 2 but got rank ${i.rank}.`),T(a.rank===2||a.rank===1,()=>`Error in batchNorm2D: mean must be rank 2 or rank 1 but got rank ${a.rank}.`),T(l.rank===2||l.rank===1,()=>`Error in batchNorm2D: variance must be rank 2 or rank 1 but got rank ${l.rank}.`),c!=null&&T(c.rank===2||c.rank===1,()=>`Error in batchNorm2D: scale must be rank 2 or rank 1 but got rank ${c.rank}.`),u!=null&&T(u.rank===2||u.rank===1,()=>`Error in batchNorm2D: offset must be rank 2 or rank 1 but got rank ${u.rank}.`),Il(i,a,l,u,c,s)}var ub=$({batchNorm2d_:O_});function M_(r,t,e,o,n,s){let i=k(r,"x","batchNorm"),a=k(t,"mean","batchNorm"),l=k(e,"variance","batchNorm"),c;n!=null&&(c=k(n,"scale","batchNorm"));let u;return o!=null&&(u=k(o,"offset","batchNorm")),T(i.rank===3,()=>`Error in batchNorm3D: x must be rank 3 but got rank ${i.rank}.`),T(a.rank===3||a.rank===1,()=>`Error in batchNorm3D: mean must be rank 3 or rank 1 but got rank ${a.rank}.`),T(l.rank===3||l.rank===1,()=>`Error in batchNorm3D: variance must be rank 3 or rank 1 but got rank ${l.rank}.`),c!=null&&T(c.rank===3||c.rank===1,()=>`Error in batchNorm3D: scale must be rank 3 or rank 1 but got rank ${c.rank}.`),u!=null&&T(u.rank===3||u.rank===1,()=>`Error in batchNorm3D: offset must be rank 3 or rank 1 but got rank ${u.rank}.`),Il(i,a,l,u,c,s)}var pb=$({batchNorm3d_:M_});function L_(r,t,e,o,n,s){let i=k(r,"x","batchNorm"),a=k(t,"mean","batchNorm"),l=k(e,"variance","batchNorm"),c;n!=null&&(c=k(n,"scale","batchNorm"));let u;return o!=null&&(u=k(o,"offset","batchNorm")),T(i.rank===4,()=>`Error in batchNorm4D: x must be rank 4 but got rank ${i.rank}.`),T(a.rank===4||a.rank===1,()=>`Error in batchNorm4D: mean must be rank 4 or rank 1 but got rank ${a.rank}.`),T(l.rank===4||l.rank===1,()=>`Error in batchNorm4D: variance must be rank 4 or rank 1 but got rank ${l.rank}.`),c!=null&&T(c.rank===4||c.rank===1,()=>`Error in batchNorm4D: scale must be rank 4 or rank 1 but got rank ${c.rank}.`),u!=null&&T(u.rank===4||u.rank===1,()=>`Error in batchNorm4D: offset must be rank 4 or rank 1 but got rank ${u.rank}.`),Il(i,a,l,u,c,s)}var fb=$({batchNorm4d_:L_});function P_(r,t,e){let o=k(r,"x","bincount"),n=k(t,"weights","bincount");T(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),T(e>=0,()=>`size must be non-negative, but got ${e}.`),T(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},i={size:e};return N.runKernel(Fa,s,i)}var xw=$({bincount_:P_});function z_(r,t){let e=k(r,"broadcastTo","x"),o=e.shape;if(Oe(t),t.length<e.rank)throw new Error(`broadcastTo(): shape.length=${t.length} < input.rank=${e.rank}.`);if(t.length>e.rank){let c=e.shape.slice();for(;c.length<t.length;)c.unshift(1);e=M(e,c)}let n=e.shape,s=Array.from(t);for(let c=t.length-1;c>=0;c--)if(n[c]===t[c])s[c]=1;else if(e.shape[c]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${t}].`);if(s.map((c,u)=>c>1?u:-1).filter(c=>c>=0).length===0)return Ar(e);let a={x:e},l={reps:s};return N.runKernel(Fo,a,l)}var Ui=$({broadcastTo_:z_});function $n(r,t,e){Oe(r),e=e||Xn(t);let o={shape:r,value:t,dtype:e};return N.runKernel(Ka,{},o)}function B_(r,t,e){let o=k(r,"x","clipByValue");if(T(t<=e,()=>`Error in clip: min (${t}) must be less than or equal to max (${e}).`),t===e)return $n(o.shape,t,o.dtype);let n={x:o},s={clipValueMin:t,clipValueMax:e};return N.runKernel(rn,n,s)}var Ye=$({clipByValue_:B_});function V_(r){return Ne(r,0)}var mb=$({concat1d_:V_});function G_(r,t){return Ne(r,t)}var db=$({concat2d_:G_});function W_(r,t){return Ne(r,t)}var hb=$({concat3d_:W_});function U_(r,t){return Ne(r,t)}var gb=$({concat4d_:U_});function H_(r,t,e,o,n="NHWC",s=[1,1],i){let a=k(r,"x","conv2d","float32"),l=k(t,"filter","conv2d","float32"),c=a,u=!1;a.rank===3&&(u=!0,c=M(a,[1,a.shape[0],a.shape[1],a.shape[2]])),T(c.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${c.rank}.`),T(l.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${l.rank}.`),jt("conv2d",o,i);let p=n==="NHWC"?c.shape[3]:c.shape[1];T(p===l.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${l.shape[2]}.`),T(Xe(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),T(Bo(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),T(Bo(e),()=>"Error in conv2D: Strides should be larger than 0.");let f={x:c,filter:l},m={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i},d=N.runKernel(os,f,m);return u?M(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Hr=$({conv2d_:H_});function K_(r,t,e,o,n="NWC",s=1,i){let a=k(r,"x","conv1d"),l=k(t,"filter","conv1d"),c=a,u=!1;a.rank===2&&(u=!0,c=M(a,[1,a.shape[0],a.shape[1]])),T(c.rank===3,()=>`Error in conv1d: input must be rank 3, but got rank ${c.rank}.`),T(l.rank===3,()=>`Error in conv1d: filter must be rank 3, but got rank ${l.rank}.`),jt("conv1d",o,i),T(c.shape[2]===l.shape[1],()=>`Error in conv1d: depth of input (${c.shape[2]}) must match input depth for filter ${l.shape[1]}.`),T(Xe(e,s),()=>`Error in conv1D: Either stride or dilation must be 1. Got stride ${e} and dilation '${s}'`),T(Bo(s),()=>"Error in conv1D: Dilated rates should be larger than 0."),T(Bo(e),()=>"Error in conv1D: Stride should be larger than 0."),T(n==="NWC",()=>`Error in conv1d: got dataFormat of ${n} but only NWC is currently supported.`);let p=M(l,[1,l.shape[0],l.shape[1],l.shape[2]]),f=M(c,[c.shape[0],1,c.shape[1],c.shape[2]]),g=Hr(f,p,[1,e],o,"NHWC",[1,s],i);return u?M(g,[g.shape[2],g.shape[3]]):M(g,[g.shape[0],g.shape[2],g.shape[3]])}var xb=$({conv1d_:K_});function q_(r,t,e,o,n,s="NHWC",i){T(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let a=r,l=t,c=!1;t.rank===3&&(c=!0,l=M(t,[1,t.shape[0],t.shape[1],t.shape[2]]),a=[1,r[0],r[1],r[2]]),T(a.length===4,()=>`Error in conv2dDerInput: inShape must be length 4, but got length ${a.length}.`),T(l.rank===4,()=>`Error in conv2dDerInput: dy must be rank 4, but got rank ${l.rank}`),T(e.rank===4,()=>`Error in conv2dDerInput: filter must be rank 4, but got rank ${e.rank}`);let u=s==="NHWC"?a[3]:a[1],p=s==="NHWC"?l.shape[3]:l.shape[1];T(u===e.shape[2],()=>`Error in conv2dDerInput: depth of input (${u}) must match input depth for filter ${e.shape[2]}.`),T(p===e.shape[3],()=>`Error in conv2dDerInput: depth of output (${p}) must match output depth for filter ${e.shape[3]}.`),jt("conv2dDerInput",n,i);let f={dy:l,filter:e},m={strides:o,pad:n,dataFormat:s,dimRoundingMode:i,inputShape:a},d=N.runKernel(ns,f,m);return c?M(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var vl=$({conv2DBackpropInput_:q_});function j_(r,t,e,o,n,s){let i=k(r,"x","conv2dTranspose"),a=k(t,"filter","conv2dTranspose");return vl(e,i,a,o,n,"NHWC",s)}var bb=$({conv2dTranspose_:j_});function X_(r,t,e,o,n="NDHWC",s=[1,1,1]){let i=k(r,"x","conv3d"),a=k(t,"filter","conv3d"),l=i,c=!1;i.rank===4&&(c=!0,l=M(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),T(l.rank===5,()=>`Error in conv3d: input must be rank 5, but got rank ${l.rank}.`),T(a.rank===5,()=>`Error in conv3d: filter must be rank 5, but got rank ${a.rank}.`),T(l.shape[4]===a.shape[3],()=>`Error in conv3d: depth of input (${l.shape[4]}) must match input depth for filter ${a.shape[3]}.`),T(Xe(e,s),()=>`Error in conv3D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),T(n==="NDHWC",()=>`Error in conv3d: got dataFormat of ${n} but only NDHWC is currently supported.`),T(Bo(s),()=>"Error in conv3D: Dilated rates should be larger than 0."),T(Bo(e),()=>"Error in conv3D: Strides should be larger than 0.");let u={x:l,filter:a},p={strides:e,pad:o,dataFormat:n,dilations:s},f=N.runKernel(ss,u,p);return c?M(f,[f.shape[1],f.shape[2],f.shape[3],f.shape[4]]):f}var yb=$({conv3d_:X_});function Y_(r,t,e,o,n){T(r.length===t.rank,()=>`Length of inShape (${r.length}) and rank of dy (${t.rank}) must match`);let s=r,i=t,a=!1;t.rank===4&&(a=!0,i=M(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]]),s=[1,r[0],r[1],r[2],r[3]]);let l=s[4],c=i.shape[4];T(s.length===5,()=>`Error in conv3dDerInput: inShape must be length 5, but got length ${s.length}.`),T(i.rank===5,()=>`Error in conv3dDerInput: dy must be rank 5, but got rank ${i.rank}`),T(e.rank===5,()=>`Error in conv3dDerInput: filter must be rank 5, but got rank ${e.rank}`),T(l===e.shape[3],()=>`Error in conv3dDerInput: depth of input (${l}) must match input depth for filter ${e.shape[3]}.`),T(c===e.shape[4],()=>`Error in conv3dDerInput: depth of output (${c}) must match output depth for filter ${e.shape[4]}.`);let u={dy:i,filter:e},p={pad:n,strides:o,inputShape:s},f=N.runKernel(La,u,p);return a?M(f,[f.shape[1],f.shape[2],f.shape[3],f.shape[4]]):f}var Fm=$({conv3DBackpropInput_:Y_});function Z_(r,t,e,o,n){let s=k(r,"x","conv3dTranspose"),i=k(t,"filter","conv3dTranspose");return Fm(e,s,i,o,n)}var Cb=$({conv3dTranspose_:Z_});function J_(r){let e={x:k(r,"x","cos","float32")};return N.runKernel("Cos",e)}var _m=$({cos_:J_});function Q_(r){let e={x:k(r,"x","cosh","float32")};return N.runKernel(on,e)}var bw=$({cosh_:Q_});function tO(r,t=0,e=!1,o=!1){let s={x:k(r,"x","cumprod")},i={axis:t,exclusive:e,reverse:o};return N.runKernel(Pa,s,i)}var wb=$({cumprod_:tO});function eO(r,t=0,e=!1,o=!1){let s={x:k(r,"x","cumsum")},i={axis:t,exclusive:e,reverse:o};return N.runKernel(is,s,i)}var yw=$({cumsum_:eO});function rO(r,t,e,o=!1){let n=k(r,"x","denseBincount"),s=k(t,"weights","denseBincount");T(n.dtype==="int32",()=>`Error in denseBincount: input dtype must be int32, but got ${n.dtype}`),T(n.rank<=2,()=>`Error in denseBincount: input must be at most rank 2, but got rank ${n.rank}.`),T(e>=0,()=>`size must be non-negative, but got ${e}.`),T(s.size===n.size||s.size===0,()=>`Error in denseBincount: weights must have the same shape as x or 0-length, but got x shape: ${n.shape}, weights shape: ${s.shape}.`);let i={x:n,weights:s},a={size:e,binaryOutput:o};return N.runKernel(Ba,i,a)}var Om=$({denseBincount_:rO});function oO(r,t,e,o,n="NHWC",s=[1,1],i){let a=k(r,"x","depthwiseConv2d","float32"),l=k(t,"filter","depthwiseConv2d","float32"),c=a,u=!1;a.rank===3&&(u=!0,c=M(a,[1,a.shape[0],a.shape[1],a.shape[2]])),T(c.rank===4,()=>`Error in depthwiseConv2d: input must be rank 4, but got rank ${c.rank}.`),T(l.rank===4,()=>`Error in depthwiseConv2d: filter must be rank 4, but got rank ${l.rank}.`);let p=n==="NHWC"?c.shape[3]:c.shape[1];T(p===l.shape[2],()=>`Error in depthwiseConv2d: number of input channels (${p}) must match the inChannels dimension in filter ${l.shape[2]}.`),jt("depthwiseConv2d",o,i);let f={x:c,filter:l},m={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i},d=N.runKernel(as,f,m);return u?M(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var Hi=$({depthwiseConv2d_:oO});var vr={};zr(vr,{assertAndGetBroadcastShape:()=>kt,getBroadcastDims:()=>Cw,getReductionAxes:()=>Ut});function Cw(r,t){let e=r.length,o=[];for(let n=0;n<e;n++){let s=e-1-n,i=r[s]||1;(t[t.length-1-n]||1)>1&&i===1&&o.unshift(s)}return o}function Ut(r,t){let e=[];for(let o=0;o<t.length;o++){let n=r[r.length-o-1],s=t.length-o-1,i=t[s];(n==null||n===1&&i>1)&&e.unshift(s)}return e}function kt(r,t){let e=Math.max(r.length,t.length),o=new Array(e);for(let n=0;n<e;n++){let s=r[r.length-n-1];s==null&&(s=1);let i=t[t.length-n-1];if(i==null&&(i=1),s===1)o[e-n-1]=i;else if(i===1)o[e-n-1]=s;else if(s!==i){let a=`Operands could not be broadcast together with shapes ${r} and ${t}.`;throw Error(a)}else o[e-n-1]=s}return o}function nO(r,t){let e=k(r,"a","equal","string_or_numeric"),o=k(t,"b","equal","string_or_numeric");[e,o]=_t(e,o),kt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(bi,n)}var Kr=$({equal_:nO});function sO(r,t,e){let o=k(t,"a","where"),n=k(e,"b","where"),s=k(r,"condition","where","bool"),i=kt(kt(s.shape,o.shape),n.shape),a=Ui(s,i),l=Ui(o,i),c=Ui(n,i),u={condition:a,t:l,e:c};return N.runKernel(Ss,u)}var pe=$({where_:sO});function iO(r){let e={x:k(r,"x","zerosLike")};return N.runKernel(Rs,e)}var gt=$({zerosLike_:iO});function aO(r,...t){let e=t.map((n,s)=>k(n,`tensors${s}`,"einsum")),o={equation:r};return N.runKernel(Ua,e,o)}var kl=$({einsum_:aO});function lO(r){let e={x:k(r,"x","elu","float32")};return N.runKernel("Elu",e)}var qi=$({elu_:lO});function cO(r){let t=k(r,"x","erf");T(t.dtype==="int32"||t.dtype==="float32",()=>"Input dtype must be `int32` or `float32`."),t.dtype==="int32"&&(t=X(t,"float32"));let e={x:t};return N.runKernel("Erf",e)}var Ib=$({erf_:cO});function vb(r,t){for(let e=0;e<r.length;++e)if(r[r.length-e-1]!==t-1-e)return!1;return!0}function ww(r,t,e){let o=r.length+t.length,n=[],s=0,i=0;for(let a=0;a<o;a++)e.indexOf(a)===-1?n.push(r[s++]):n.push(t[i++]);return n}function Sb(r,t){let e=[],o=r.length;for(let s=0;s<o;s++)t.indexOf(s)===-1&&e.push(r[s]);let n=t.map(s=>r[s]);return[e,n]}function Vo(r,t){let e=t.map(o=>1);return ww(r,e,t)}function uO(r,t,e){T(vb(t,e),()=>`${r} supports only inner-most axes for now. Got axes ${t} and rank-${e} input.`)}function kb(r,t){if(vb(r,t))return null;let e=[];for(let o=0;o<t;++o)r.indexOf(o)===-1&&e.push(o);return r.forEach(o=>e.push(o)),e}function pu(r){return r.map((t,e)=>[e,t]).sort((t,e)=>t[1]-e[1]).map(t=>t[0])}function pO(r,t){let e=[];for(let o=t-r;o<t;++o)e.push(o);return e}function fO(r,t=null,e=!1){let n={x:k(r,"x","max")},s={reductionIndices:t,keepDims:e};return N.runKernel("Max",n,s)}var Ze=$({max_:fO});function mO(r,t=null,e=!1){let n={x:k(r,"x","min")},s={axis:t,keepDims:e};return N.runKernel("Min",n,s)}var Nl=$({min_:mO});function dO(r,t){let e=k(r,"base","pow"),o=k(t,"exp","pow");[e,o]=_t(e,o);let n={a:e,b:o};return N.runKernel("Pow",n)}var Dr=$({pow_:dO});function bt(r,t){if((je(r)&&t!=="string"||Array.isArray(r))&&t!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(t==="string"&&je(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return Mo(r,[],[],t)}function hO(r){let e={x:k(r,"x","sqrt","float32")};return N.runKernel(wn,e)}var Zt=$({sqrt_:hO});function gO(r){let t=k(r,"x","square"),e={};return N.runKernel("Square",{x:t},e)}var Nt=$({square_:gO});function xO(r,t=null,e=!1){let o=k(r,"x","sum");o.dtype==="bool"&&(o=X(o,"int32"));let n={x:o},s={axis:t,keepDims:e};return N.runKernel("Sum",n,s)}var nt=$({sum_:xO});function bO(r,t="euclidean",e=null,o=!1){r=k(r,"x","norm");let n=Iw(r,t,e),s=n.shape;if(o){let i=Se(e,r.shape);s=Vo(n.shape,i)}return M(n,s)}function Iw(r,t,e=null){if(r.rank===0)return Te(r);if(r.rank!==1&&e===null)return Iw(M(r,[-1]),t,e);if(r.rank===1||typeof e=="number"||Array.isArray(e)&&e.length===1){if(t===1)return nt(Te(r),e);if(t===1/0)return Ze(Te(r),e);if(t===-1/0)return Nl(Te(r),e);if(t==="euclidean"||t===2)return Zt(nt(Dr(Te(r),bt(2,"int32")),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}if(Array.isArray(e)&&e.length===2){if(t===1)return Ze(nt(Te(r),e[0]),e[1]-1);if(t===1/0)return Ze(nt(Te(r),e[1]),e[0]);if(t===-1/0)return Nl(nt(Te(r),e[1]),e[0]);if(t==="fro"||t==="euclidean")return Zt(nt(Nt(r),e));throw new Error(`Error in norm: invalid ord value: ${t}`)}throw new Error(`Error in norm: invalid axis: ${e}`)}var Mm=$({norm_:bO});function yO(r){let e={x:k(r,"x","exp")};return N.runKernel("Exp",e)}var Ge=$({exp_:yO});function CO(r,t=0){let e=k(r,"x","expandDims","string_or_numeric");T(t<=e.rank,()=>"Axis must be <= rank of the tensor");let o={input:e},n={dim:t};return N.runKernel(ls,o,n)}var we=$({expandDims_:CO});function wO(r,t){let e=k(r,"x","tile","string_or_numeric");T(e.rank===t.length,()=>`Error in transpose: rank of input ${e.rank} must match length of reps ${t}.`);let o={x:e},n={reps:t};return N.runKernel(Fo,o,n)}var or=$({tile_:wO});function IO(r,t,e,o="float32"){t==null&&(t=r);let n=pt([r,t],o),s=r<=t?r:t;for(let a=0;a<s;++a)n.set(1,a,a);let i=M(n.toTensor(),[r,t]);if(e==null)return i;if(e.length===1)return or(we(i,0),[e[0],1,1]);if(e.length===2)return or(we(we(i,0),0),[e[0],e[1],1,1]);if(e.length===3)return or(we(we(we(i,0),0),0),[e[0],e[1],e[2],1,1]);throw new Error(`eye() currently supports only 1D and 2D batchShapes, but received ${e.length}D.`)}var Al=$({eye_:IO});function vO(r){let e={x:k(r,"x","floor","float32")};return N.runKernel(sn,e)}var ji=$({floor_:vO});function SO(r,t,e=0,o=0){let n=k(r,"x","gather"),s=k(t,"indices","gather","int32"),i={x:n,indices:s},a={axis:e,batchDims:o};return N.runKernel(us,i,a)}var hu=$({gather_:SO});function kO(r,t){let e=k(r,"a","greater","string_or_numeric"),o=k(t,"b","greater","string_or_numeric");[e,o]=_t(e,o),kt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Ci,n)}var be=$({greater_:kO});function TO(r,t){let e=k(r,"a","greaterEqual","string_or_numeric"),o=k(t,"b","greaterEqual","string_or_numeric");[e,o]=_t(e,o),kt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(ln,n)}var Fr=$({greaterEqual_:TO});function NO(r){let e={input:k(r,"input","imag")};return N.runKernel(ja,e)}var vw=$({imag_:NO});function EO(r,t=.2){let o={x:k(r,"x","leakyRelu")},n={alpha:t};return N.runKernel(ps,o,n)}var gu=$({leakyRelu_:EO});function $O(r,t){let e=k(r,"a","less","string_or_numeric"),o=k(t,"b","less","string_or_numeric");[e,o]=_t(e,o),kt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Si,n)}var xu=$({less_:$O});function AO(r,t){let e=k(r,"a","lessEqual","string_or_numeric"),o=k(t,"b","lessEqual","string_or_numeric");[e,o]=_t(e,o),kt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(ki,n)}var Go=$({lessEqual_:AO});function RO(r){let e={x:k(r,"x","log","float32")};return N.runKernel("Log",e)}var Sr=$({log_:RO});function DO(r){let e={x:k(r,"x","log1p")};return N.runKernel(cn,e)}var Nb=$({log1p_:DO});function Eb(r,t){T(Ta(r),()=>"The f passed in variableGrads(f) must be a function"),T(t==null||Array.isArray(t)&&t.every(c=>c instanceof Sn),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let e=t!=null;if(!e){t=[];for(let c in N.registeredVariables)t.push(N.registeredVariables[c])}let o=e?t.filter(c=>!c.trainable):null,n=t.length;t=t.filter(c=>c.trainable),T(t.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${n} variables is trainable.`);let s=!0,{value:i,grads:a}=N.gradients(r,t,null,s);T(a.some(c=>c!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),T(i.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${i.rank} tensor`);let l={};return t.forEach((c,u)=>{a[u]!=null&&(l[c.name]=a[u])}),o?.forEach(c=>l[c.name]=null),{value:i,grads:l}}function go(r){return N.customGrad(r)}function FO(r){let e={x:k(r,"x","neg")};return N.runKernel("Neg",e)}var Lt=$({neg_:FO});function _O(r){let e={x:k(r,"x","softplus")};return N.runKernel(Cn,e)}var Dl=$({softplus_:_O});function OO(r,t){let e=k(r,"a","sub"),o=k(t,"b","sub");[e,o]=_t(e,o);let n={a:e,b:o};return N.runKernel("Sub",n)}var at=$({sub_:OO});function MO(r,t=-1){let e=k(r,"logits","logSoftmax");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Log Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and axis was ${t}`);return go((n,s)=>{let a=Ze(n,t,!0),l=at(n,a),c=at(X(l,"float32"),Sr(nt(Ge(l),t,!0)));return s([c]),{value:c,gradFunc:(p,f)=>{let[m]=f,d=!0,h=Ge(m);return at(p,R(nt(p,t,d),h))}}})(e)}var $b=$({logSoftmax_:MO});function LO(r,t=null,e=!1){let o=k(r,"x","logSumExp"),n=Se(t,o.shape),s=Ze(o,n,!0),i=at(o,s),a=Ge(i),l=nt(a,n),c=Sr(l),u=K(M(s,c.shape),c);if(e){let p=Vo(u.shape,n);return M(u,p)}return u}var Ab=$({logSumExp_:LO});function PO(r,t){let e=k(r,"a","logicalAnd","bool"),o=k(t,"b","logicalAnd","bool");kt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Ti,n)}var qr=$({logicalAnd_:PO});function zO(r){let e={x:k(r,"x","logicalNot","bool")};return N.runKernel(Ni,e)}var Sw=$({logicalNot_:zO});function BO(r,t,e,o,n){let s=k(r,"x","maxPool"),i=1,a=s,l=!1;s.rank===3&&(l=!0,a=M(s,[1,s.shape[0],s.shape[1],s.shape[2]])),T(a.rank===4,()=>`Error in maxPool: input must be rank 4 but got rank ${a.rank}.`),T(Xe(e,i),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${e} and dilations '${i}'`),jt("maxPool",o,n);let c={x:a},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n},p=N.runKernel(fs,c,u);return l?M(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var Rb=$({maxPool_:BO});function VO(r,t=[1,1,1],e,o,n,s="NDHWC"){let i=k(r,"x","maxPool3d"),a=i,l=!1;i.rank===4&&(l=!0,a=M(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]])),T(a.rank===5,()=>`Error in maxPool3d: x must be rank 5 but got rank ${a.rank}.`),T(s==="NDHWC",()=>`Error in maxPool3d: Only NDHWC is currently supported, but got dataFormat of ${s}`),jt("maxPool3d",o,n);let c={x:a},u={filterSize:t,strides:e,pad:o,dimRoundingMode:n,dataFormat:s},p=N.runKernel(ms,c,u);return l?M(p,[p.shape[1],p.shape[2],p.shape[3],p.shape[4]]):p}var Db=$({maxPool3d_:VO});function GO(r,t){let e=k(r,"a","maximum"),o=k(t,"b","maximum");[e,o]=_t(e,o),e.dtype==="bool"&&(e=X(e,"int32"),o=X(o,"int32")),kt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(un,n)}var jr=$({maximum_:GO});function WO(r,t=null,e=!1){let n={x:k(r,"x","mean")},s={axis:t,keepDims:e};return N.runKernel(ds,n,s)}var fe=$({mean_:WO});function Qt(r,t="float32"){if(Oe(r),t==="complex64"){let o=Qt(r,"float32"),n=Qt(r,"float32");return Ms(o,n)}let e=Ea(Ft(r),t);return N.makeTensor(e,r,t)}function nr(r,t="float32"){if(Oe(r),t==="complex64"){let o=nr(r,"float32"),n=Qt(r,"float32");return Ms(o,n)}let e=Hc(Ft(r),t);return N.makeTensor(e,r,t)}function UO(r,t){let e=k(r,"a","minimum"),o=k(t,"b","minimum");[e,o]=_t(e,o),e.dtype==="bool"&&(e=X(e,"int32"),o=X(o,"int32")),kt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(pn,n)}var Bs=$({minimum_:UO});function HO(r,t=null,e=!1){r=k(r,"x","moments");let o=Se(t,r.shape),n=fe(r,o,e),s=n.shape;e||(s=Vo(n.shape,o));let i=Nt(at(X(r,"float32"),M(n,s))),a=fe(i,o,e);return{mean:n,variance:a}}var _l=$({moments_:HO});function KO(r,t){let e=k(r,"a","notEqual","string_or_numeric"),o=k(t,"b","notEqual","string_or_numeric");[e,o]=_t(e,o),kt(e.shape,o.shape);let n={a:e,b:o};return N.runKernel(Ei,n)}var Ol=$({notEqual_:KO});function qO(r,t,e=1,o=0,n="int32"){if(t<2)throw new Error(`Error in oneHot: depth must be >=2, but it is ${t}`);let i={indices:k(r,"indices","oneHot","int32")},a={dtype:n,depth:t,onValue:e,offValue:o};return N.runKernel(gs,i,a)}var Lm=$({oneHot_:qO});function jO(r){let e={x:k(r,"x","onesLike")};return N.runKernel(hs,e)}var We=$({onesLike_:jO});function XO(r,t,e=0){let o=k(r,"x","pad");if(o.rank===0)throw new Error("pad(scalar) is not defined. Pass non-scalar to pad");let n={paddings:t,constantValue:e},s={x:o};return N.runKernel(bs,s,n)}var yu=$({pad_:XO});function YO(r,t,e){let o=k(r,"x","spaceToBatchND");T(o.rank>=1+t.length,()=>`input rank ${o.rank} should be > than [blockShape] ${t.length}`),T(e.length===t.length,()=>`paddings.shape[0] ${e.length} must be equal to [blockShape] ${t.length}`),T(o.shape.reduce((i,a,l)=>l>0&&l<=t.length?i&&(a+e[l-1][0]+e[l-1][1])%t[l-1]===0:i,!0),()=>`input spatial dimensions ${o.shape.slice(1)} with paddings ${e.toString()} must be divisible by blockShapes ${t.toString()}`);let n={x:o},s={blockShape:t,paddings:e};return N.runKernel(Ts,n,s)}var kw=$({spaceToBatchND_:YO});function ZO(r,t){let e=k(r,"x","prelu"),o=k(t,"alpha","prelu"),n={x:e,alpha:o};return N.runKernel(ys,n)}var Cu=$({prelu_:ZO});var Bb=vx(zb());var Ml=class{constructor(t,e,o,n,s){this.mean=t,this.stdDev=e,this.dtype=o,this.nextVal=NaN,this.truncated=n,this.truncated&&(this.upper=this.mean+this.stdDev*2,this.lower=this.mean-this.stdDev*2);let i=s||Math.random();this.random=Bb.alea(i.toString())}nextValue(){if(!isNaN(this.nextVal)){let n=this.nextVal;return this.nextVal=NaN,n}let t,e,o=!1;for(;!o;){let n,s,i;do n=2*this.random()-1,s=2*this.random()-1,i=n*n+s*s;while(i>=1||i===0);let a=Math.sqrt(-2*Math.log(i)/i);t=this.mean+this.stdDev*n*a,e=this.mean+this.stdDev*s*a,(!this.truncated||this.isValidTruncated(t))&&(o=!0)}return(!this.truncated||this.isValidTruncated(e))&&(this.nextVal=this.convertValue(e)),this.convertValue(t)}convertValue(t){return this.dtype==null||this.dtype==="float32"?t:Math.round(t)}isValidTruncated(t){return t<=this.upper&&t>=this.lower}};var zm=class{constructor(t=0,e=1,o,n){if(this.canReturnFloat=()=>this.dtype==null||this.dtype==="float32",this.min=t,this.range=e-t,this.dtype=o,n==null&&(n=Math.random()),typeof n=="number"&&(n=n.toString()),!this.canReturnFloat()&&this.range<=1)throw new Error(`The difference between ${t} - ${e} <= 1 and dtype is not float`);this.random=Bb.alea(n)}convertValue(t){return this.canReturnFloat()?t:Math.round(t)}nextValue(){return this.convertValue(this.min+this.range*this.random())}};function nM(r,t=0,e=1,o,n){if(Oe(r),o!=null&&o==="bool")throw new Error(`Unsupported data type ${o}`);let s=new Ml(t,e,o,!1,n),i=pt(r,o);for(let a=0;a<i.values.length;a++)i.values[a]=s.nextValue();return i.toTensor()}var Bm=$({randomNormal_:nM});function sM(r,t=0,e=1,o="float32",n){Oe(r);let s=pt(r,o),i=new zm(t,e,null,n);for(let a=0;a<s.values.length;a++)s.values[a]=i.nextValue();return s.toTensor()}var xo=$({randomUniform_:sM});function An(r,t,e=1,o="float32"){if(e===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:t,step:e,dtype:o};return N.runKernel(ol,{},n)}function iM(r){let e={input:k(r,"input","real")};return N.runKernel(nl,e)}var Gw=$({real_:iM});function aM(r){let e={x:k(r,"x","relu")};return N.runKernel(mn,e)}var Xr=$({relu_:aM});function lM(r){let e={x:k(r,"x","relu6")};return N.runKernel(dn,e)}var Ww=$({relu6_:lM});function cM(r,t){let o={x:k(r,"x","reverse")},n={dims:t};return N.runKernel(vs,o,n)}var Vs=$({reverse_:cM});function uM(r){let e={x:k(r,"x","round")};return N.runKernel(hn,e)}var Uw=$({round_:uM});function pM(r){let e={x:k(r,"x","rsqrt","float32")};return N.runKernel(gn,e)}var Hw=$({rsqrt_:pM});function fM(r){let e={x:k(r,"x","selu")};return N.runKernel(xn,e)}var Vb=$({selu_:fM});function mM(r,t,e,o,n,s=[1,1],i="NHWC"){let a=k(r,"x","separableConv2d"),l=k(t,"depthwiseFilter","separableConv2d"),c=k(e,"pointwiseFilter","separableConv2d"),u=a,p=!1;if(a.rank===3&&(p=!0,u=M(a,[1,a.shape[0],a.shape[1],a.shape[2]])),i==="NCHW")throw new Error("separableConv2d currently does not support dataFormat NCHW; only NHWC is supported");T(u.rank===4,()=>`Error in separableConv2d: input must be rank 4, but got rank ${u.rank}.`),T(l.rank===4,()=>`Error in separableConv2d: depthwise filter must be rank 4, but got rank ${l.rank}.`),T(c.rank===4,()=>`Error in separableConv2d: pointwise filter must be rank 4, but got rank ${l.rank}.`),T(c.shape[0]===1,()=>`Error in separableConv2d: the first dimension of pointwise filter  must be 1, but got ${c.shape[0]}.`),T(c.shape[1]===1,()=>`Error in separableConv2d: the second dimension of pointwise filter must be 1, but got ${c.shape[1]}.`);let f=l.shape[2],m=l.shape[3];T(c.shape[2]===f*m,()=>`Error in separableConv2d: the third dimension of pointwise filter must be ${f*m}, but got ${c.shape[2]}.`);let d=Hi(u,l,o,n,i,s),g=Hr(d,c,1,"valid",i);return p?M(g,[g.shape[1],g.shape[2],g.shape[3]]):g}var Gb=$({separableConv2d_:mM});function dM(r){let e={x:k(r,"x","sin","float32")};return N.runKernel("Sin",e)}var Kw=$({sin_:dM});function hM(r){let e={x:k(r,"x","sinh")};return N.runKernel(bn,e)}var qw=$({sinh_:hM});function gM(r,t,e){let o=k(r,"x","slice1d");return T(o.rank===1,()=>`slice1d expects a rank-1 tensor, but got a rank-${o.rank} tensor`),Bt(o,[t],[e])}var wu=$({slice1d_:gM});function xM(r,t,e){let o=k(r,"x","slice2d");return T(o.rank===2,()=>`slice2d expects a rank-2 tensor, but got a rank-${o.rank} tensor`),Bt(o,t,e)}var Vm=$({slice2d_:xM});function bM(r,t,e){let o=k(r,"x","slice3d");return T(o.rank===3,()=>`slice3d expects a rank-3 tensor, but got a rank-${o.rank} tensor`),Bt(o,t,e)}var Iu=$({slice3d_:bM});function yM(r,t,e){let o=k(r,"x","slice4d");return T(o.rank===4,()=>`slice4d expects a rank-4 tensor, but got a rank-${o.rank} tensor`),Bt(o,t,e)}var Pl=$({slice4d_:yM});function CM(r,t=-1){let e=k(r,"logits","softmax","float32");if(t===-1&&(t=e.rank-1),t!==e.rank-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${e.rank} and dim was ${t}`);let o={logits:e},n={dim:t};return N.runKernel(Es,o,n)}var vu=$({softmax_:CM});function wM(r,t,e=0){let n={x:k(r,"x","split")},s={numOrSizeSplits:t,axis:e};return N.runKernel(Ns,n,s)}var sr=$({split_:wM});function IM(r,t){let e=k(r,"x","squeeze","string_or_numeric");return M(e,Sx(e.shape,t).newShape)}var Rn=$({squeeze_:IM});function vM(r,t=0){let e=Cm(r,"tensors","stack","string_or_numeric");T(e.length>=1,()=>"Pass at least one tensor to tf.stack"),e.length>0&&T(t<=e[0].rank,()=>"Axis must be <= rank of the tensor");let o=e,n={axis:t};return N.runKernel(xs,o,n)}var ir=$({stack_:vM});function SM(r,t=0){let o={x:k(r,"x","step")},n={alpha:t};return N.runKernel(vn,o,n)}var Gs=$({step_:SM});function Ie(r,t){ii(r);let e=kn(r,t);if(e.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return Mo(r,null,e,t)}function Gm(r,t,e){if(ii(r),t!=null&&t.length!==2)throw new Error("tensor2d() requires shape to have two numbers");let o=kn(r,e);if(o.length!==2&&o.length!==1)throw new Error("tensor2d() requires values to be number[][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor2d() requires shape to be provided when `values` are a flat/TypedArray");return Mo(r,t,o,e)}function jw(r,t,e){if(ii(r),t!=null&&t.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=kn(r,e);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&t==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return Mo(r,t,o,e)}function Xw(r,t,e){let o=t.rank>1?t.shape[t.rank-1]:1,n=t.rank>1?t.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${e.shape}, indices.shape: ${t.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(e.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(e.rank-n))throw new Error(s+` Output shape length < ${o+(e.rank-n)}`);if(e.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let i=0;i<n;++i)if(e.shape[i]!==t.shape[i])throw new Error(s+` updates.shape[${i}] (${e.shape[i]}) != indices.shape[${i}] (${t.shape[i]}).`);for(let i=0;i<e.rank-n;++i)if(e.shape[i+n]!==r[i+o])throw new Error(s+` updates.shape[${i+n}] (${e.shape[i+n]}) != shape[${i+n}] (${r[i+n]})`)}function kM(r,t,e){if(t.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${t.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(t.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${t.dtype}`);if(e.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${e}`);if(e.length===0){if(t.size===0)throw new Error(`Indices specified for empty output. indices shape: ${t.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}Xw(e,t,r)}function TM(r,t,e){let o=t.shape.length,n=o>1?t.shape[o-1]:1,s=e.length,i=1;for(let p=n;p<s;++p)i*=e[p];let a=n<1?1:n,l=Ft(t.shape)/a,c=[...Ao(e.slice(0,n)),1],u=Ft(e);return{sliceRank:n,numUpdates:l,sliceSize:i,strides:c,outputSize:u}}function NM(r,t=0,e=1,o,n){if(Oe(r),o!=null&&o==="bool")throw new Error("Unsupported data type $ { dtype }");let s=new Ml(t,e,o,!0,n),i=pt(r,o);for(let a=0;a<i.values.length;a++)i.values[a]=s.nextValue();return i.toTensor()}var Su=$({truncatedNormal_:NM});function EM(r,t,e){let o=k(r,"x","unsortedSegmentSum"),n=k(t,"segmentIds","unsortedSegmentSum","int32");T(ai(e),()=>"numSegments must be of dtype int");let s={x:o,segmentIds:n},i={numSegments:e};return N.runKernel(As,s,i)}var Yw=$({unsortedSegmentSum_:EM});function $M(r,t=0){let e=k(r,"x","unstack","string_or_numeric");T(t>=-e.shape.length&&t<e.shape.length,()=>`Axis = ${t} is not in [-${e.shape.length}, ${e.shape.length})`);let o={value:e},n={axis:t};return N.runKernel($s,o,n)}var Yr=$({unstack_:$M});function Wb(r,t=!0,e,o){return N.makeVariable(r,t,e,o)}function Zw(r,t){let e=[];for(let s=0;s<t.length;s++)t[s]&&e.push(s);let o=pt(r,"int32"),n=pt([e.length,r.length],"int32");for(let s=0;s<e.length;s++){let i=o.indexToLoc(e[s]),a=s*r.length;n.values.set(i,a)}return n.toTensor()}function AM(r,t,e){let o=k(r,"x","transpose");if(t==null&&(t=o.shape.map((i,a)=>a).reverse()),T(o.rank===t.length,()=>`Error in transpose: rank of input ${o.rank} must match length of perm ${t}.`),t.forEach(i=>{T(i>=0&&i<o.rank,()=>`All entries in 'perm' must be between 0 and ${o.rank-1} but got ${t}`)}),o.rank<=1)return o.clone();let n={x:o},s={perm:t};return o.dtype==="complex64"?L(()=>{let i=Gw(o),a=vw(o);return i=N.runKernel(_o,{x:i},s),a=N.runKernel(_o,{x:a},s),e&&(a=Lt(a)),Ms(i,a)}):N.runKernel(_o,n,s)}var Tt=$({transpose_:AM});function Jw(r,t){if(t==null)return r.shape.slice();if(jn(r.shape,t))return t;if(r.shape.length===t.length){let e=[];for(let o=0;o<r.shape.length;o++)t[o]==null&&r.shape[o]!=null?e.push(r.shape[o]):e.push(t[o]);return e}return t}function RM(r,t,e,o){let n=k(r,"x","dropout");if(T(n.dtype==="float32",()=>`x has to be a floating point tensor since it's going to be scaled, but got a ${n.dtype} tensor instead.`),T(t>=0&&t<1,()=>`rate must be a float in the range [0, 1), but got ${t}.`),t===0)return r instanceof qt?n.clone():n;let s=Jw(n,e),i=1-t,a=et(ji(K(xo(s,0,1,"float32",o),i)),i);return R(n,a)}var Qw=$({dropout_:RM});var ta={};zr(ta,{conv2d:()=>tI,depthwiseConv2d:()=>eI,matMul:()=>rI});function DM(r,t,e,o,n,s="NHWC",i){let a=r;r.rank===3&&(a=M(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=t;l.rank===3&&(l=M(t,[1,t.shape[0],t.shape[1],t.shape[2]])),T(a.rank===4,()=>`Error in conv2dDerFilter: input must be rank 4, but got shape ${a.shape}.`),T(l.rank===4,()=>`Error in conv2dDerFilter: dy must be rank 4, but got shape ${l.shape}.`),T(e.length===4,()=>`Error in conv2dDerFilter: filterShape must be length 4, but got ${e}.`);let c=s==="NHWC"?a.shape[3]:a.shape[1],u=s==="NHWC"?l.shape[3]:l.shape[1];T(c===e[2],()=>`Error in conv2dDerFilter: depth of input ${c}) must match input depth in filter (${e[2]}.`),T(u===e[3],()=>`Error in conv2dDerFilter: depth of dy (${u}) must match output depth for filter (${e[3]}).`),jt("conv2dDerFilter",n,i);let p={x:a,dy:l},f={strides:o,pad:n,dataFormat:s,dimRoundingMode:i,filterShape:e};return N.runKernel(Oa,p,f)}var zl=$({conv2DBackpropFilter_:DM});function Yi(r,t,e){if(e==null||e==="linear")return r;if(e==="relu")return R(r,Gs(t));throw new Error(`Cannot compute gradient for fused activation ${e}.`)}function Zi(r,t){let e=t,o=Ut(r.shape,t.shape);return o.length>0&&(e=nt(e,o)),M(e,r.shape)}function Ji(r,t,e,o){if(t==="linear")return r;if(t==="relu")return Xr(r);if(t==="elu")return qi(r);if(t==="relu6")return Ww(r);if(t==="prelu")return Cu(r,e);if(t==="leakyrelu")return gu(r,o);if(t==="sigmoid")return zs(r);throw new Error(`Unknown fused activation ${t}.`)}var Qi=(r,t)=>!(r>0)||t==="linear";function FM({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:i,bias:a,activation:l="linear",preluActivationWeights:c,leakyreluAlpha:u}){if(l=l||"linear",Qi(N.state.gradientDepth,l)===!1){T(n==="NHWC",()=>`Error in fused conv2d: got dataFormat of ${n} but only NHWC is currently supported for the case of gradient depth is 0 and the activation is not linear.`);let S=Hr(r,t,e,o,n,s,i);return a!=null&&(S=K(S,a)),Ji(S,l,c,u)}let p=k(r,"x","conv2d","float32"),f=k(t,"filter","conv2d","float32"),m=p,d=!1;p.rank===3&&(d=!0,m=M(p,[1,p.shape[0],p.shape[1],p.shape[2]])),T(m.rank===4,()=>`Error in fused conv2d: input must be rank 4, but got rank ${m.rank}.`),T(f.rank===4,()=>`Error in fused conv2d: filter must be rank 4, but got rank ${f.rank}.`),jt("fused conv2d",o,i);let h=n==="NHWC"?m.shape[3]:m.shape[1];T(f.shape[2]===h,()=>`Error in conv2d: depth of input (${h}) must match input depth for filter ${f.shape[2]}.`),T(Xe(e,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`);let g=Wi(m.shape,f.shape,e,s,o,i),x;a!=null&&(x=k(a,"bias","fused conv2d"),[x]=_t(x,p),n==="NHWC"?kt(g.outShape,x.shape):(T(x.shape.length<=1,()=>`Error in fused conv2d: only supports scalar or 1-D Tensor bias for NCHW format but got the bias of rank-${x.shape.length}.`),T(x.shape.length===0||x.shape[0]===g.outChannels||x.shape[0]===1,()=>`Error in fused conv2d: bias shape (${x.shape}) is not compatible with the number of output channels (${g.outChannels})`)));let y;if(c!=null){let S=c.shape;if(T(S.length<=1||S.length===3,()=>`Error in fused conv2d: only supports scalar, 1-D Tensor or 3-D Tensor PReLU activation weights but got a tensor of rank-${S.length}.`),S.length===1)T(S[0]===1||S[0]===g.outChannels,()=>`Error in fused conv2d: PReLU activation weights (${S}) is not compatible with the number of output channels (${g.outChannels}).`);else if(S.length===3)try{kt(S,g.outShape)}catch{let A=`Error in fused conv2d: PReLU activation weights (${S}) is not compatible with the output shape of the conv2d (${g.outShape}).`;throw Error(A)}y=k(c,"prelu weights","fused conv2d")}let w=(S,E)=>{T(n==="NHWC",()=>`Error in gradient of fused conv2D: got dataFormat of ${n} but only NHWC is currently supported.`);let[A,D,_,P]=E,z=Yi(S,_,l);T(Rr(s),()=>`Error in gradient of fused conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`);let B=vl(D.shape,z,A,e,o),G=zl(D,z,A.shape,e,o),V=[B,G];if(P!=null){let H=Zi(P,z);V.push(H)}return V},C={x:m,filter:f,bias:x,preluActivationWeights:y},I={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i,activation:l,leakyreluAlpha:u};return a==null?go((E,A,D)=>{let _=N.runKernel(Fi,C,I);return D([A,E,_]),d&&(_=M(_,[_.shape[1],_.shape[2],_.shape[3]])),{value:_,gradFunc:w}})(m,f):go((E,A,D,_)=>{let P=N.runKernel(Fi,C,I);return _([A,E,P,D]),d&&(P=M(P,[P.shape[1],P.shape[2],P.shape[3]])),{value:P,gradFunc:w}})(m,f,x)}var tI=$({fusedConv2d_:FM});function _M(r,t,e,o,n,s=[1,1],i){let a=r;r.rank===3&&(a=M(r,[1,r.shape[0],r.shape[1],r.shape[2]]));let l=t;l.rank===3&&(l=M(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let c={x:a,dy:l},u={strides:o,pad:n,dimRoundingMode:i,dilations:s,filterShape:e};return N.runKernel(Va,c,u)}var Wm=$({depthwiseConv2dNativeBackpropFilter_:_M});function OM(r,t,e,o,n,s=[1,1],i){let a=t,l=!1;t.rank===3&&(l=!0,a=M(t,[1,t.shape[0],t.shape[1],t.shape[2]]));let c={dy:a,filter:e},u={strides:o,pad:n,dimRoundingMode:i,dilations:s,inputShape:r},p=N.runKernel(Ga,c,u);return l?M(p,[p.shape[1],p.shape[2],p.shape[3]]):p}var Um=$({depthwiseConv2dNativeBackpropInput_:OM});function MM({x:r,filter:t,strides:e,pad:o,dataFormat:n="NHWC",dilations:s=[1,1],dimRoundingMode:i,bias:a,activation:l="linear",preluActivationWeights:c,leakyreluAlpha:u}){if(Qi(N.state.gradientDepth,l)===!1){let I=Hi(r,t,e,o,n,s,i);return a!=null&&(I=K(I,a)),Ji(I,l,c,u)}let p=k(r,"x","depthwiseConv2d","float32"),f=k(t,"filter","depthwiseConv2d","float32"),m=p,d=!1;p.rank===3&&(d=!0,m=M(p,[1,p.shape[0],p.shape[1],p.shape[2]])),T(m.rank===4,()=>`Error in fused depthwiseConv2d: input must be rank 4, but got rank ${m.rank}.`),T(f.rank===4,()=>`Error in fused depthwiseConv2d: filter must be rank 4, but got rank ${f.rank}.`),T(m.shape[3]===f.shape[2],()=>`Error in fused depthwiseConv2d: number of input channels (${m.shape[3]}) must match the inChannels dimension in filter ${f.shape[2]}.`),s==null&&(s=[1,1]),T(Xe(e,s),()=>`Error in fused depthwiseConv2d: Either strides or dilations must be 1. Got strides ${e} and dilations '${s}'`),jt("fused depthwiseConv2d",o,i);let h=Wi(m.shape,f.shape,e,s,o,i,!0),g;a!=null&&(g=k(a,"bias","fused conv2d"),[g]=_t(g,p),kt(h.outShape,g.shape));let x;c!=null&&(x=k(c,"prelu weights","fused depthwiseConv2d"));let y=(I,S)=>{T(Rr(s),()=>`Error in gradient of fused depthwiseConv2d: dilation rates greater than 1 are not yet supported. Got dilations '${s}'`);let[E,A,D,_]=S,P=Yi(I,D,l),z=Um(A.shape,P,E,e,o,s,i),B=Wm(A,P,E.shape,e,o,s,i);if(_!=null){let G=Zi(g,P);return[z,B,G]}return[z,B]},w={x:m,filter:f,bias:g,preluActivationWeights:x},C={strides:e,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i,activation:l,leakyreluAlpha:u};return a==null?go((S,E,A)=>{let D=N.runKernel(_i,w,C);return A([E,S,D]),d&&(D=M(D,[D.shape[1],D.shape[2],D.shape[3]])),{value:D,gradFunc:y}})(m,f):go((S,E,A,D)=>{let _=N.runKernel(_i,w,C);return D([E,S,_,A]),d&&(_=M(_,[_.shape[1],_.shape[2],_.shape[3]])),{value:_,gradFunc:y}})(m,f,g)}var eI=$({fusedDepthwiseConv2d_:MM});function LM({a:r,b:t,transposeA:e=!1,transposeB:o=!1,bias:n,activation:s="linear",preluActivationWeights:i,leakyreluAlpha:a=.2}){if(Qi(N.state.gradientDepth,s)===!1){let P=Wt(r,t,e,o);return n!=null&&(P=K(P,n)),Ji(P,s,i,a)}let l=k(r,"a","fused matMul"),c=k(t,"b","fused matMul");[l,c]=_t(l,c);let u=e?l.shape[l.rank-2]:l.shape[l.rank-1],p=o?c.shape[c.rank-1]:c.shape[c.rank-2],f=e?l.shape[l.rank-1]:l.shape[l.rank-2],m=o?c.shape[c.rank-2]:c.shape[c.rank-1],d=l.shape.slice(0,-2),h=c.shape.slice(0,-2),g=Ft(d),x=Ft(h);T(u===p,()=>`Error in fused matMul: inner shapes (${u}) and (${p}) of Tensors with shapes ${l.shape} and ${c.shape} and transposeA=${e} and transposeB=${o} must match.`);let w=kt(l.shape.slice(0,-2),c.shape.slice(0,-2)).concat([f,m]),C=e?M(l,[g,u,f]):M(l,[g,f,u]),I=o?M(c,[x,m,p]):M(c,[x,p,m]),S;n!=null&&(S=k(n,"bias","fused matMul"),[S]=_t(S,l),kt(w,S.shape));let E;i!=null&&(E=k(i,"prelu weights","fused matMul"));let A=(P,z)=>{let[B,G,V,H]=z,j=Yi(M(P,V.shape),V,s),U,Y;if(!e&&!o?(U=Wt(j,G,!1,!0),Y=Wt(B,j,!0,!1)):!e&&o?(U=Wt(j,G,!1,!1),Y=Wt(j,B,!0,!1)):e&&!o?(U=Wt(G,j,!1,!0),Y=Wt(B,j,!1,!1)):(U=Wt(G,j,!0,!0),Y=Wt(j,B,!0,!0)),n!=null){let J=Zi(H,j);return[U,Y,J]}else return[U,Y]},D={a:C,b:I,bias:S,preluActivationWeights:E},_={transposeA:e,transposeB:o,activation:s,leakyreluAlpha:a};return n==null?go((z,B,G)=>{let V=N.runKernel(Di,D,_);return G([z,B,V]),{value:M(V,w),gradFunc:A}})(C,I):go((z,B,G,V)=>{let H=N.runKernel(Di,D,_);return V([z,B,H,G]),{value:M(H,w),gradFunc:A}})(C,I,S)}var rI=$({fusedMatMul_:LM});function PM(r,t,e,o,n="bilinear",s=0){let i=k(r,"image","cropAndResize"),a=k(t,"boxes","cropAndResize","float32"),l=k(e,"boxInd","cropAndResize","int32"),c=a.shape[0];T(i.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${i.rank}.`),T(a.rank===2&&a.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${c},4] but had shape ${a.shape}.`),T(l.rank===1&&l.shape[0]===c,()=>`Error in cropAndResize: boxInd must be have size [${c}] but had shape ${a.shape}.`),T(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),T(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),T(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let u={image:i,boxes:a,boxInd:l},p={method:n,extrapolationValue:s,cropSize:o};return N.runKernel(za,u,p)}var oI=$({cropAndResize_:PM});function zM(r){let t=k(r,"image","flipLeftRight","float32");T(t.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${t.rank}.`);let e={image:t};return N.runKernel(qa,e,{})}var nI=$({flipLeftRight_:zM});function BM(r){let t=k(r,"image","grayscaleToRGB"),e=t.rank-1,o=t.shape[e];T(t.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${t.rank}.`),T(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(t.rank);return n.fill(1,0,e),n[e]=3,or(t,n)}var sI=$({grayscaleToRGB_:BM});function VM(r){let t=k(r,"image","RGBToGrayscale"),e=t.rank-1,o=t.shape[e];T(t.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${t.rank}.`),T(o===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${o}.`);let n=t.dtype,s=X(t,"float32"),i=Ie([.2989,.587,.114]),a;switch(t.rank){case 2:a=kl("ij,j->i",s,i);break;case 3:a=kl("ijk,k->ij",s,i);break;case 4:a=kl("ijkl,l->ijk",s,i);break;case 5:a=kl("ijklm,m->ijkl",s,i);break;case 6:a=kl("ijklmn,n->ijklm",s,i);break;default:throw new Error("Not a valid tensor rank.")}return a=we(a,-1),X(a,n)}var iI=$({rgbToGrayscale_:VM});function GM(r,t,e=0,o=.5){let n=k(r,"image","rotateWithOffset","float32");T(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},i={radians:t,fillValue:e,center:o};return N.runKernel(cl,s,i)}var aI=$({rotateWithOffset_:GM});function Zr(r,t,e,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let i=r.shape[0];return e=Math.min(e,i),T(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),T(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),T(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),T(t.rank===1,()=>"scores must be a 1D tensor"),T(t.shape[0]===i,()=>`scores has incompatible shape with boxes. Expected ${i}, but was ${t.shape[0]}`),T(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}function WM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=k(r,"boxes","nonMaxSuppression","float32"),i=k(t,"scores","nonMaxSuppression","float32"),a=Zr(s,i,e,o,n);e=a.maxOutputSize,o=a.iouThreshold,n=a.scoreThreshold;let l={maxOutputSize:e,iouThreshold:o,scoreThreshold:n};return N.runKernel(Qa,{boxes:s,scores:i},l)}var lI=$({nonMaxSuppression_:WM});function cI(r,t,e){let o=UM(r,t,e),n=o<0?-(o+1):o;r.splice(n,0,t)}function UM(r,t,e){return KM(r,t,e||HM)}function HM(r,t){return r>t?1:r<t?-1:0}function KM(r,t,e){let o=0,n=r.length,s=0,i=!1;for(;o<n;){s=o+(n-o>>>1);let a=e(t,r[s]);a>0?o=s+1:(n=s,i=!a)}return i?o:-o-1}function Hm(r,t,e,o,n){return Ub(r,t,e,o,n,0)}function Km(r,t,e,o,n,s){return Ub(r,t,e,o,n,0,!1,s,!0)}function qm(r,t,e,o,n,s){return Ub(r,t,e,o,n,s,!0)}function Ub(r,t,e,o,n,s,i=!1,a=!1,l=!1){let c=[];for(let g=0;g<t.length;g++)t[g]>n&&c.push({score:t[g],boxIndex:g,suppressBeginIndex:0});c.sort(uI);let u=s>0?-.5/s:0,p=[],f=[];for(;p.length<e&&c.length>0;){let g=c.pop(),{score:x,boxIndex:y,suppressBeginIndex:w}=g;if(x<n)break;let C=!1;for(let I=p.length-1;I>=w;--I){let S=qM(r,y,p[I]);if(S>=o){C=!0;break}if(g.score=g.score*jM(o,u,S),g.score<=n)break}g.suppressBeginIndex=p.length,C||(g.score===x?(p.push(y),f.push(g.score)):g.score>n&&cI(c,g,uI))}let m=p.length,d=e-m;a&&d>0&&(p.push(...new Array(d).fill(0)),f.push(...new Array(d).fill(0)));let h={selectedIndices:p};return i&&(h.selectedScores=f),l&&(h.validOutputs=m),h}function qM(r,t,e){let o=r.subarray(t*4,t*4+4),n=r.subarray(e*4,e*4+4),s=Math.min(o[0],o[2]),i=Math.min(o[1],o[3]),a=Math.max(o[0],o[2]),l=Math.max(o[1],o[3]),c=Math.min(n[0],n[2]),u=Math.min(n[1],n[3]),p=Math.max(n[0],n[2]),f=Math.max(n[1],n[3]),m=(a-s)*(l-i),d=(p-c)*(f-u);if(m<=0||d<=0)return 0;let h=Math.max(s,c),g=Math.max(i,u),x=Math.min(a,p),y=Math.min(l,f),w=Math.max(x-h,0)*Math.max(y-g,0);return w/(m+d-w)}function jM(r,t,e){let o=Math.exp(t*e*e);return e<=r?o:0}function uI(r,t){return r.score-t.score||r.score===t.score&&t.boxIndex-r.boxIndex}async function XM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY){let s=k(r,"boxes","nonMaxSuppressionAsync"),i=k(t,"scores","nonMaxSuppressionAsync"),a=Zr(s,i,e,o,n);e=a.maxOutputSize,o=a.iouThreshold,n=a.scoreThreshold;let l=await Promise.all([s.data(),i.data()]),c=l[0],u=l[1],{selectedIndices:p}=Hm(c,u,e,o,n);return s!==r&&s.dispose(),i!==t&&i.dispose(),Ie(p,"int32")}var pI=XM;function YM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let i=k(r,"boxes","nonMaxSuppression"),a=k(t,"scores","nonMaxSuppression"),l=Zr(i,a,e,o,n,s);e=l.maxOutputSize,o=l.iouThreshold,n=l.scoreThreshold,s=l.softNmsSigma;let c={boxes:i,scores:a},u={maxOutputSize:e,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},p=N.runKernel(el,c,u);return{selectedIndices:p[0],selectedScores:p[1]}}var fI=$({nonMaxSuppressionWithScore_:YM});async function ZM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let i=k(r,"boxes","nonMaxSuppressionAsync"),a=k(t,"scores","nonMaxSuppressionAsync"),l=Zr(i,a,e,o,n,s);e=l.maxOutputSize,o=l.iouThreshold,n=l.scoreThreshold,s=l.softNmsSigma;let c=await Promise.all([i.data(),a.data()]),u=c[0],p=c[1],{selectedIndices:f,selectedScores:m}=qm(u,p,e,o,n,s);return i!==r&&i.dispose(),a!==t&&a.dispose(),{selectedIndices:Ie(f,"int32"),selectedScores:Ie(m)}}var mI=ZM;function JM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let i=k(r,"boxes","nonMaxSuppression"),a=k(t,"scores","nonMaxSuppression"),l=Zr(i,a,e,o,n,null),c=l.maxOutputSize,u=l.iouThreshold,p=l.scoreThreshold,f={boxes:i,scores:a},m={maxOutputSize:c,iouThreshold:u,scoreThreshold:p,padToMaxOutputSize:s},d=N.runKernel(tl,f,m);return{selectedIndices:d[0],validOutputs:d[1]}}var dI=$({nonMaxSuppressionPadded_:JM});async function QM(r,t,e,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let i=k(r,"boxes","nonMaxSuppressionAsync"),a=k(t,"scores","nonMaxSuppressionAsync"),l=Zr(i,a,e,o,n,null),c=l.maxOutputSize,u=l.iouThreshold,p=l.scoreThreshold,[f,m]=await Promise.all([i.data(),a.data()]),{selectedIndices:d,validOutputs:h}=Km(f,m,c,u,p,s);return i!==r&&i.dispose(),a!==t&&a.dispose(),{selectedIndices:Ie(d,"int32"),validOutputs:bt(h,"int32")}}var hI=QM;function tL(r,t,e=!1,o=!1){let n=k(r,"images","resizeBilinear");T(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),T(t.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${t}.`),T(o===!1||e===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,i=!1;n.rank===3&&(i=!0,s=M(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,a={images:s},l={alignCorners:e,halfPixelCenters:o,size:t},c=N.runKernel(Is,a,l);return i?M(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var gI=$({resizeBilinear_:tL});function eL(r,t,e=!1,o=!1){let n=k(r,"images","resizeNearestNeighbor");T(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),T(t.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${t}.`),T(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),T(o===!1||e===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,i=!1;n.rank===3&&(i=!0,s=M(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=t,a={images:s},l={alignCorners:e,halfPixelCenters:o,size:t},c=N.runKernel(ws,a,l);return i?M(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var xI=$({resizeNearestNeighbor_:eL});function rL(r,t="binary",e=!1,o=.5){let n=k(r,"image","threshold"),s=.2989,i=.587,a=.114,l=n.shape[0]*n.shape[1],c=R(Ie([o]),255),u,p,f,m;if(T(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),T(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),T(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),T(t==="otsu"||t==="binary",()=>`Method must be binary or otsu, but was ${t}`),n.shape[2]===3){[u,p,f]=sr(n,[1,1,1],-1);let g=R(u,s),x=R(p,i),y=R(f,a);m=K(K(g,x),y)}else m=r;if(t==="otsu"){let g=xw(X(Uw(m),"int32"),Tn([]),256);c=oL(g,l)}let d=e?Go(m,c):be(m,c);return X(R(d,255),"int32")}function oL(r,t){let e=Ie([-1]),o=Ie([0]),n=Ie([0]),s,i,a,l,c,u;for(let p=0;p<r.size-1;p++){s=Bt(r,0,p+1),i=Bt(r,p+1),c=et(nt(s),t),u=et(nt(i),t);let f=nt(R(s,An(0,s.size)));a=et(f,nt(s));let m=$n(i.shape,s.size),d=K(An(0,i.size),m),h=R(i,d);l=et(nt(h),nt(i));let g=at(a,l),x=at(a,l),y=R(c,u);n=R(R(y,g),x);let w=be(n,o);o=pe(w,n,o),e=pe(w,Ie([p]),e)}return e}var bI=$({threshold_:rL});function nL(r,t,e="nearest",o="constant",n=0,s){let i=k(r,"image","transform","float32"),a=k(t,"transforms","transform","float32");T(i.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${i.rank}.`),T(a.rank===2&&(a.shape[0]===i.shape[0]||a.shape[0]===1)&&a.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),T(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let l={image:i,transforms:a},c={interpolation:e,fillMode:o,fillValue:n,outputShape:s};return N.runKernel(ll,l,c)}var yI=$({transform_:nL});function sL(r,t,e){let o=k(r,"a","bandPart");T(o.rank>=2,()=>`bandPart(): Rank must be at least 2, got ${o.rank}.`);let n=o.shape,[s,i]=o.shape.slice(-2),a,l;typeof t=="number"?(T(t%1===0,()=>`bandPart(): numLower must be an integer, got ${t}.`),T(t<=s,()=>`bandPart(): numLower (${t}) must not be greater than the number of rows (${s}).`),a=k(t<0?s:t,"numLower","bandPart")):(T(t.dtype==="int32",()=>"bandPart(): numLower's dtype must be an int32."),a=pe(xu(t,0),s,Bs(t,s))),typeof e=="number"?(T(e%1===0,()=>`bandPart(): numUpper must be an integer, got ${e}.`),T(e<=i,()=>`bandPart(): numUpper (${e}) must not be greater than the number of columns (${i}).`),l=k(e<0?i:e,"numUpper","bandPart")):(T(e.dtype==="int32",()=>"bandPart(): numUpper's dtype must be an int32."),l=pe(xu(e,0),i,Bs(e,i)));let c=M(An(0,s,1,"int32"),[-1,1]),u=An(0,i,1,"int32"),p=at(c,u),f=qr(Go(p,a),Fr(p,Lt(l))),m=Qt([s,i],o.dtype);return M(ir(Yr(M(o,[-1,s,i])).map(d=>pe(f,d,m))),n)}var CI=$({bandPart_:sL});function iL(r){let t;if(Array.isArray(r)){t=!1,T(r!=null&&r.length>0,()=>"Gram-Schmidt process: input must not be null, undefined, or empty");let n=r[0].shape[0];for(let s=1;s<r.length;++s)T(r[s].shape[0]===n,()=>`Gram-Schmidt: Non-unique lengths found in the input vectors: (${r[s].shape[0]} vs. ${n})`)}else t=!0,r=sr(r,r.shape[0],0).map(n=>Rn(n,[0]));T(r.length<=r[0].shape[0],()=>`Gram-Schmidt: Number of vectors (${r.length}) exceeds number of dimensions (${r[0].shape[0]}).`);let e=[],o=r;for(let n=0;n<r.length;++n)e.push(N.tidy(()=>{let s=o[n];if(n>0)for(let i=0;i<n;++i){let a=R(nt(R(e[i],s)),e[i]);s=at(s,a)}return et(s,Mm(s,"euclidean"))}));return t?ir(e,0):e}var wI=$({gramSchmidt_:iL});function aL(r,t=!1){if(T(r.rank>=2,()=>`qr() requires input tensor to have a rank >= 2, but got rank ${r.rank}`),r.rank===2)return II(r,t);{let e=r.shape.slice(0,r.shape.length-2).reduce((l,c)=>l*c),o=Yr(M(r,[e,r.shape[r.shape.length-2],r.shape[r.shape.length-1]]),0),n=[],s=[];o.forEach(l=>{let[c,u]=II(l,t);n.push(c),s.push(u)});let i=M(ir(n,0),r.shape),a=M(ir(s,0),r.shape);return[i,a]}}function II(r,t=!1){return N.tidy(()=>{T(r.shape.length===2,()=>`qr2d() requires a 2D Tensor, but got a ${r.shape.length}D Tensor.`);let e=r.shape[0],o=r.shape[1],n=Al(e),s=Ar(r),i=Gm([[1]],[1,1]),a=Ar(i),l=e>=o?o:e;for(let c=0;c<l;++c){let u=s,p=a,f=n;[a,s,n]=N.tidy(()=>{let m=Bt(s,[c,c],[e-c,1]),d=Mm(m),h=Bt(s,[c,c],[1,1]),g=pe(be(h,0),Gm([[-1]]),Gm([[1]])),x=at(h,R(g,d)),y=et(m,x);y.shape[0]===1?a=Ar(i):a=Ne([i,Bt(y,[1,0],[y.shape[0]-1,y.shape[1]])],0);let w=Lt(et(Wt(g,x),d)),C=Bt(s,[c,0],[e-c,o]),I=R(w,a),S=Tt(a);if(c===0)s=at(C,Wt(I,Wt(S,C)));else{let D=at(C,Wt(I,Wt(S,C)));s=Ne([Bt(s,[0,0],[c,o]),D],0)}let E=Tt(I),A=Bt(n,[0,c],[e,n.shape[1]-c]);if(c===0)n=at(A,Wt(Wt(A,a),E));else{let D=at(A,Wt(Wt(A,a),E));n=Ne([Bt(n,[0,0],[e,c]),D],1)}return[a,s,n]}),Ct([u,p,f])}return!t&&e>o&&(n=Bt(n,[0,0],[e,o]),s=Bt(s,[0,0],[o,o])),[n,s]})}var vI=$({qr_:aL});var _r={flipLeftRight:nI,grayscaleToRGB:sI,resizeNearestNeighbor:xI,resizeBilinear:gI,rgbToGrayscale:iI,rotateWithOffset:aI,cropAndResize:oI,nonMaxSuppression:lI,nonMaxSuppressionAsync:pI,nonMaxSuppressionWithScore:fI,nonMaxSuppressionWithScoreAsync:mI,nonMaxSuppressionPadded:dI,nonMaxSuppressionPaddedAsync:hI,threshold:bI,transform:yI},SI={bandPart:CI,gramSchmidt:wI,qr:vI};var W={};zr(W,{Serializable:()=>ku,SerializationMap:()=>jm,getRegisteredName:()=>cL,registerClass:()=>Kb});var lL=new Map,Hb=new Map,ku=class{getClassName(){return this.constructor.className}static fromConfig(t,e){return new t(e)}},jm=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(t){r.getMap().classNameMap[t.className]=[t,t.fromConfig]}};function Kb(r,t,e){T(r.className!=null,()=>"Class being registered does not have the static className property defined."),T(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),T(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof t>"u"&&(t="Custom"),typeof e>"u"&&(e=r.className);let o=e,n=t+">"+o;return jm.register(r),lL.set(n,r),Hb.set(r,n),r}function cL(r){return Hb.has(r)?Hb.get(r):r.className}var Ue=class extends ku{minimize(t,e=!1,o){let{value:n,grads:s}=this.computeGradients(t,o);if(o!=null){let i=o.map(a=>({name:a.name,tensor:s[a.name]}));this.applyGradients(i)}else this.applyGradients(s);return Ct(s),e?n:(n.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(t,e){return Eb(t,e)}dispose(){this.iterations_!=null&&Ct(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:bt(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(t){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(t){return this.iterations_=(await t[0].tensor.data())[0],t.slice(1)}};Object.defineProperty(Ue,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var Bl=class extends Ue{static get className(){return"Adadelta"}constructor(t,e,o=null){super(),this.learningRate=t,this.rho=e,this.epsilon=o,this.accumulatedGrads=[],this.accumulatedUpdates=[],o==null&&(this.epsilon=N.backend.epsilon())}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=N.registeredVariables[o],i=!1;this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accum_grad`,variable:L(()=>gt(s).variable(i))}),this.accumulatedUpdates[n]==null&&(this.accumulatedUpdates[n]={originalName:`${o}/accum_var`,variable:L(()=>gt(s).variable(i))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let l=this.accumulatedGrads[n].variable,c=this.accumulatedUpdates[n].variable;L(()=>{let u=K(R(l,this.rho),R(Nt(a),1-this.rho)),p=R(et(Zt(K(c,this.epsilon)),Zt(K(l,this.epsilon))),a),f=K(R(c,this.rho),R(Nt(p),1-this.rho));l.assign(u),c.assign(f);let m=K(R(p,-this.learningRate),s);s.assign(m)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(Ct(this.accumulatedGrads.map(t=>t.variable)),Ct(this.accumulatedUpdates.map(t=>t.variable)))}async getWeights(){let t=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=t.length/2,o=!1;this.accumulatedGrads=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedUpdates=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.rho,e.epsilon)}};var Vl=class extends Ue{static get className(){return"Adagrad"}constructor(t,e=.1){super(),this.learningRate=t,this.initialAccumulatorValue=e,this.accumulatedGrads=[]}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=N.registeredVariables[o];this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accumulator`,variable:L(()=>$n(s.shape,this.initialAccumulatorValue).variable(!1))});let i=Array.isArray(t)?t[n].tensor:t[o];if(i==null)return;let a=this.accumulatedGrads[n].variable;L(()=>{let l=K(a,Nt(i));a.assign(l);let c=K(R(et(i,Zt(K(l,N.backend.epsilon()))),-this.learningRate),s);s.assign(c)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&Ct(this.accumulatedGrads.map(t=>t.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulatedGrads=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(t,e){return new t(e.learningRate,e.initialAccumulatorValue)}};var Gl=class extends Ue{static get className(){return"Adam"}constructor(t,e,o,n=null){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],L(()=>{this.accBeta1=bt(e).variable(),this.accBeta2=bt(o).variable()}),n==null&&(this.epsilon=N.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);L(()=>{let o=at(1,this.accBeta1),n=at(1,this.accBeta2);e.forEach((s,i)=>{let a=N.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:L(()=>gt(a).variable(l))}),this.accumulatedSecondMoment[i]==null&&(this.accumulatedSecondMoment[i]={originalName:`${s}/v`,variable:L(()=>gt(a).variable(l))});let c=Array.isArray(t)?t[i].tensor:t[s];if(c==null)return;let u=this.accumulatedFirstMoment[i].variable,p=this.accumulatedSecondMoment[i].variable,f=K(R(u,this.beta1),R(c,1-this.beta1)),m=K(R(p,this.beta2),R(Nt(c),1-this.beta2)),d=et(f,o),h=et(m,n);u.assign(f),p.assign(m);let g=K(R(et(d,K(Zt(h),this.epsilon)),-this.learningRate),a);a.assign(g)}),this.accBeta1.assign(R(this.accBeta1,this.beta1)),this.accBeta2.assign(R(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&Ct(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedSecondMoment!=null&&Ct(this.accumulatedSecondMoment.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t),L(()=>{this.accBeta1.assign(Dr(this.beta1,this.iterations_+1)),this.accBeta2.assign(Dr(this.beta2,this.iterations_+1))});let e=t.length/2,o=!1;this.accumulatedFirstMoment=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedSecondMoment=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon)}};var Wl=class extends Ue{static get className(){return"Adamax"}constructor(t,e,o,n=null,s=0){super(),this.learningRate=t,this.beta1=e,this.beta2=o,this.epsilon=n,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],L(()=>{this.iteration=bt(0).variable(),this.accBeta1=bt(e).variable()}),n==null&&(this.epsilon=N.backend.epsilon())}applyGradients(t){let e=Array.isArray(t)?t.map(o=>o.name):Object.keys(t);L(()=>{let o=at(1,this.accBeta1),n=et(-this.learningRate,K(R(this.iteration,this.decay),1));e.forEach((s,i)=>{let a=N.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:gt(a).variable(l)}),this.accumulatedWeightedInfNorm[i]==null&&(this.accumulatedWeightedInfNorm[i]={originalName:`${s}/v`,variable:gt(a).variable(l)});let c=Array.isArray(t)?t[i].tensor:t[s];if(c==null)return;let u=this.accumulatedFirstMoment[i].variable,p=this.accumulatedWeightedInfNorm[i].variable,f=K(R(u,this.beta1),R(c,1-this.beta1)),m=R(p,this.beta2),d=Te(c),h=jr(m,d);u.assign(f),p.assign(h);let g=K(R(et(n,o),et(f,K(h,this.epsilon))),a);a.assign(g)}),this.iteration.assign(K(this.iteration,1)),this.accBeta1.assign(R(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&Ct(this.accumulatedFirstMoment.map(t=>t.variable)),this.accumulatedWeightedInfNorm!=null&&Ct(this.accumulatedWeightedInfNorm.map(t=>t.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(t){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(t,e){return new t(e.learningRate,e.beta1,e.beta2,e.epsilon,e.decay)}};var Ws=class extends Ue{static get className(){return"SGD"}constructor(t){super(),this.learningRate=t,this.setLearningRate(t)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=Array.isArray(t)?t[n].tensor:t[o];if(s==null)return;let i=N.registeredVariables[o];L(()=>{let a=K(R(this.c,s),i);i.assign(a)})}),this.incrementIterations()}setLearningRate(t){this.learningRate=t,this.c!=null&&this.c.dispose(),this.c=rr(bt(-t))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(t){if(t=await this.extractIterations(t),t.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(t,e){return new t(e.learningRate)}};var Ul=class extends Ws{static get className(){return"Momentum"}constructor(t,e,o=!1){super(t),this.learningRate=t,this.momentum=e,this.useNesterov=o,this.accumulations=[],this.m=bt(this.momentum)}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=N.registeredVariables[o];this.accumulations[n]==null&&(this.accumulations[n]={originalName:`${o}/momentum`,variable:L(()=>gt(s).variable(!1))});let i=this.accumulations[n].variable,a=Array.isArray(t)?t[n].tensor:t[o];a!=null&&L(()=>{let l,c=K(R(this.m,i),a);this.useNesterov?l=K(R(this.c,K(a,R(c,this.m))),s):l=K(R(this.c,c),s),i.assign(c),s.assign(l)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&Ct(this.accumulations.map(t=>t.variable))}setMomentum(t){this.momentum=t}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=!1;this.accumulations=t.map(o=>({originalName:o.name,variable:o.tensor.variable(e)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(t,e){return new t(e.learningRate,e.momentum,e.useNesterov)}};var Hl=class extends Ue{static get className(){return"RMSProp"}constructor(t,e=.9,o=0,n=null,s=!1){if(super(),this.learningRate=t,this.decay=e,this.momentum=o,this.epsilon=n,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,n==null&&(this.epsilon=N.backend.epsilon()),t==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(t){(Array.isArray(t)?t.map(o=>o.name):Object.keys(t)).forEach((o,n)=>{let s=N.registeredVariables[o],i=!1;this.accumulatedMeanSquares[n]==null&&(this.accumulatedMeanSquares[n]={originalName:`${o}/rms`,variable:L(()=>gt(s).variable(i))}),this.accumulatedMoments[n]==null&&(this.accumulatedMoments[n]={originalName:`${o}/momentum`,variable:L(()=>gt(s).variable(i))}),this.accumulatedMeanGrads[n]==null&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${o}/mg`,variable:L(()=>gt(s).variable(i))});let a=Array.isArray(t)?t[n].tensor:t[o];if(a==null)return;let l=this.accumulatedMeanSquares[n].variable,c=this.accumulatedMoments[n].variable;L(()=>{let u=K(R(l,this.decay),R(Nt(a),1-this.decay));if(this.centered){let p=this.accumulatedMeanGrads[n].variable,f=K(R(p,this.decay),R(a,1-this.decay)),m=et(R(a,this.learningRate),Zt(at(u,K(Nt(f),this.epsilon)))),d=K(R(c,this.momentum),m);l.assign(u),p.assign(f),c.assign(d);let h=at(s,d);s.assign(h)}else{let p=K(R(l,this.decay),R(Nt(a),1-this.decay)),f=K(R(c,this.momentum),et(R(a,this.learningRate),Zt(K(p,this.epsilon))));l.assign(p),c.assign(f);let m=at(s,f);s.assign(m)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&Ct(this.accumulatedMeanSquares.map(t=>t.variable)),this.accumulatedMeanGrads!=null&&this.centered&&Ct(this.accumulatedMeanGrads.map(t=>t.variable)),this.accumulatedMoments!=null&&Ct(this.accumulatedMoments.map(t=>t.variable))}async getWeights(){let t=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&t.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(t.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(t){t=await this.extractIterations(t);let e=this.centered?t.length/3:t.length/2,o=!1;this.accumulatedMeanSquares=t.slice(0,e).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedMoments=t.slice(e,e*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.centered&&(this.accumulatedMeanGrads=t.slice(e*2,e*3).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(t,e){return new t(e.learningRate,e.decay,e.momentum,e.epsilon,e.centered)}};var uL=[Bl,Vl,Gl,Wl,Ul,Hl,Ws];function kI(){for(let r of uL)Kb(r)}var bo={};zr(bo,{CompositeArrayBuffer:()=>Ve,browserFiles:()=>NI,browserHTTPRequest:()=>RI,concatenateArrayBuffers:()=>q0,copyModel:()=>aw,decodeWeights:()=>km,decodeWeightsStream:()=>U0,encodeWeights:()=>G0,fromMemory:()=>DI,fromMemorySync:()=>Jb,getLoadHandlers:()=>Z0,getModelArtifactsForJSON:()=>xl,getModelArtifactsForJSONSync:()=>Jx,getModelArtifactsInfoForJSON:()=>Lo,getSaveHandlers:()=>Y0,getWeightSpecs:()=>au,http:()=>Ym,isHTTPScheme:()=>Xm,listModels:()=>sw,loadWeights:()=>$I,moveModel:()=>lw,registerLoadRouter:()=>X0,registerSaveRouter:()=>j0,removeModel:()=>iw,weightsLoaderFactory:()=>Yb,withSaveHandler:()=>FI,withSaveHandlerSync:()=>_I});var pL="model",fL=".json",mL=".weights.bin";function TI(r){return new Promise(t=>setTimeout(t)).then(r)}var Kl=class r{constructor(t){if(!O().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");t.startsWith(r.URL_SCHEME)&&(t=t.slice(r.URL_SCHEME.length)),(t==null||t.length===0)&&(t=pL),this.modelJsonFileName=t+fL,this.weightDataFileName=t+mL}async save(t){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let e=Ve.join(t.weightData),o=window.URL.createObjectURL(new Blob([e],{type:"application/octet-stream"}));if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let n=[{paths:["./"+this.weightDataFileName],weights:t.weightSpecs}],s=Tm(t,n),i=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=i,await TI(()=>a.dispatchEvent(new MouseEvent("click"))),t.weightData!=null){let l=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;l.download=this.weightDataFileName,l.href=o,await TI(()=>l.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:Lo(t)}}}};Kl.URL_SCHEME="downloads://";var qb=class{constructor(t){if(t==null||t.length<1)throw new Error(`When calling browserFiles, at least 1 file is required, but received ${t}`);this.jsonFile=t[0],this.weightsFiles=t.slice(1)}async load(){return new Promise((t,e)=>{let o=new FileReader;o.onload=n=>{let s=JSON.parse(n.target.result),i=s.modelTopology;if(i==null){e(new Error(`modelTopology field is missing from file ${this.jsonFile.name}`));return}if(s.weightsManifest==null){e(new Error(`weightManifest field is missing from file ${this.jsonFile.name}`));return}if(this.weightsFiles.length===0){t({modelTopology:i});return}let l=xl(s,c=>this.loadWeights(c));t(l)},o.onerror=n=>e(`Failed to read model topology and weights manifest JSON from file '${this.jsonFile.name}'. BrowserFiles supports loading Keras-style tf.Model artifacts only.`),o.readAsText(this.jsonFile)})}loadWeights(t){let e=[],o=[];for(let i of t)e.push(...i.weights),o.push(...i.paths);let n=this.checkManifestAndWeightFiles(t),s=o.map(i=>this.loadWeightsFile(i,n[i]));return Promise.all(s).then(i=>[e,i])}loadWeightsFile(t,e){return new Promise((o,n)=>{let s=new FileReader;s.onload=i=>{let a=i.target.result;o(a)},s.onerror=i=>n(`Failed to weights data from file of path '${t}'.`),s.readAsArrayBuffer(e)})}checkManifestAndWeightFiles(t){let e=[],o=this.weightsFiles.map(s=>Zx(s.name)),n={};for(let s of t)s.paths.forEach(i=>{let a=Zx(i);if(e.indexOf(a)!==-1)throw new Error(`Duplicate file basename found in weights manifest: '${a}'`);if(e.push(a),o.indexOf(a)===-1)throw new Error(`Weight file with basename '${a}' is not provided.`);n[i]=this.weightsFiles[o.indexOf(a)]});if(e.length!==this.weightsFiles.length)throw new Error(`Mismatch in the number of files in weights manifest (${e.length}) and the number of weight files provided (${this.weightsFiles.length}).`);return n}},dL=r=>O().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Kl.URL_SCHEME)?hL(r.slice(Kl.URL_SCHEME.length)):null;$e.registerSaveRouter(dL);function hL(r="model"){return new Kl(r)}function NI(r){return new qb(r)}function jb(r,t,e,o){i(r),e=e??0,o=o??1,a(e,o);let n=0,s=l=>(l.then(c=>{let u=e+ ++n/r.length*(o-e);return t(u),c}),l);function i(l){T(l!=null&&Array.isArray(l)&&l.length>0,()=>"promises must be a none empty array")}function a(l,c){T(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${l}`),T(c>=0&&c<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${c}`),T(c>=l,()=>`startFraction must be no more than endFraction, but got startFraction ${l} and endFraction ${c}`)}return Promise.all(r.map(s))}async function Xb(r,t){t==null&&(t={});let e=t.fetchFunc==null?O().platform.fetch:t.fetchFunc,o=r.map(p=>e(p,t.requestInit,{isBinary:!0})),a=(t.onProgress==null?await Promise.all(o):await jb(o,t.onProgress,0,.5)).map(p=>p.arrayBuffer());return t.onProgress==null?await Promise.all(a):await jb(a,t.onProgress,.5,1)}function EI(r,t){var e;let o=t.fetchFunc==null?O().platform.fetch:t.fetchFunc,n=0,s;return(e=t.onProgress)===null||e===void 0||e.call(t,0),new ReadableStream({pull:async i=>{for(var a;n<r.length;){s||(s=(await o(r[n],t.requestInit,{isBinary:!0})).body.getReader());let{done:l,value:c}=await s.read();if(l){n++,s=void 0,(a=t.onProgress)===null||a===void 0||a.call(t,n/r.length);continue}i.enqueue(c);return}i.close()}})}async function $I(r,t="",e,o){return Yb(i=>Xb(i,{requestInit:o}))(r,t,e)}function Yb(r){return async(t,e="",o)=>{let n=t.map(()=>!1),s={},i=o!=null?o.map(()=>!1):[],a=[];if(t.forEach((m,d)=>{let h=0;m.weights.forEach(g=>{let x="quantization"in g?g.quantization.dtype:g.dtype,y=Nn[x]*Ft(g.shape),w=()=>{n[d]=!0,s[d]==null&&(s[d]=[]),s[d].push({manifestEntry:g,groupOffset:h,sizeBytes:y})};o!=null?o.forEach((C,I)=>{C===g.name&&(w(),i[I]=!0)}):w(),a.push(g.name),h+=y})}),!i.every(m=>m)){let m=o.filter((d,h)=>!i[h]);throw new Error(`Could not find weights in manifest with names: ${m.join(", ")}. 
Manifest JSON has weights with names: ${a.join(", ")}.`)}let l=n.reduce((m,d,h)=>(d&&m.push(h),m),[]),c=[];l.forEach(m=>{t[m].paths.forEach(d=>{let h=e+(e.endsWith("/")?"":"/")+d;c.push(h)})});let u=await r(c),p={},f=0;return l.forEach(m=>{let d=t[m].paths.length,h=new Ve(u.slice(f,f+d));s[m].forEach(x=>{let y=h.slice(x.groupOffset,x.groupOffset+x.sizeBytes),w=km(y,[x.manifestEntry]);for(let C in w)p[C]=w[C]}),f+=d}),p}}var gL="application/octet-stream",xL="application/json",Tu=class{constructor(t,e){if(this.DEFAULT_METHOD="POST",e==null&&(e={}),this.weightPathPrefix=e.weightPathPrefix,this.weightUrlConverter=e.weightUrlConverter,e.fetchFunc!=null?(T(typeof e.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=e.fetchFunc):this.fetch=O().platform.fetch,T(t!=null&&t.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(t)&&T(t.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${t.length}).`),this.path=t,e.requestInit!=null&&e.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=e.requestInit||{},this.loadOptions=e}async save(t){if(t.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let e=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);e.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:t.weightSpecs}],n=Tm(t,o);if(e.body.append("model.json",new Blob([JSON.stringify(n)],{type:xL}),"model.json"),t.weightData!=null){let i=Ve.join(t.weightData);e.body.append("model.weights.bin",new Blob([i],{type:gL}),"model.weights.bin")}let s=await this.fetch(this.path,e);if(s.ok)return{modelArtifactsInfo:Lo(t),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let t=await this.fetch(this.path,this.requestInit);if(!t.ok)throw new Error(`Request to ${this.path} failed with status code ${t.status}. Please verify this URL points to the model JSON of the model to load.`);let e;try{e=await t.json()}catch{let i=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?i+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":i+=" Please make sure the server is serving valid JSON for this request.",new Error(i)}let o=e.modelTopology,n=e.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return e}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let t=await this.loadModelJSON();return xl(t,e=>this.loadWeights(e))}async loadStream(){let t=await this.loadModelJSON(),e=await this.getWeightUrls(t.weightsManifest),o=au(t.weightsManifest),n=()=>EI(e,this.loadOptions);return Object.assign(Object.assign({},t),{weightSpecs:o,getWeightStream:n})}async getWeightUrls(t){let e=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=bL(e),s=this.weightPathPrefix||o,i=[],a=[];for(let l of t)for(let c of l.paths)this.weightUrlConverter!=null?a.push(this.weightUrlConverter(c)):i.push(s+c+n);return this.weightUrlConverter&&i.push(...await Promise.all(a)),i}async loadWeights(t){let e=await this.getWeightUrls(t),o=au(t),n=await Xb(e,this.loadOptions);return[o,n]}};Tu.URL_SCHEME_REGEX=/^https?:\/\//;function bL(r){let t=r.lastIndexOf("/"),e=r.lastIndexOf("?"),o=r.substring(0,t),n=e>t?r.substring(e):"";return[o+"/",n]}function Xm(r){return r.match(Tu.URL_SCHEME_REGEX)!=null}var AI=(r,t)=>{if(typeof fetch>"u"&&(t==null||t.fetchFunc==null))return null;{let e=!0;if(Array.isArray(r)?e=r.every(o=>Xm(o)):e=Xm(r),e)return Ym(r,t)}return null};$e.registerSaveRouter(AI);$e.registerLoadRouter(AI);function Ym(r,t){return new Tu(r,t)}function RI(r,t){return Ym(r,t)}var Nu=class{constructor(t){this.modelArtifacts=t}load(){return this.modelArtifacts}},Zm=class{constructor(t){this.saveHandler=t}save(t){return this.saveHandler(t)}},Zb=class{constructor(t){t.load&&(this.load=()=>Promise.resolve(t.load())),t.save&&(this.save=e=>Promise.resolve(t.save(e)))}};function DI(r,t,e,o){let n=arguments;return new Zb(Jb(...n))}function Jb(r,t,e,o){return arguments.length===1?r.modelTopology!=null||r.weightSpecs!=null?new Nu(r):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Nu({modelTopology:r})):(console.warn("Please call tf.io.fromMemory() with only one argument. The argument should be of type ModelArtifacts. The multi-argument signature of tf.io.fromMemory() has been deprecated and will be removed in a future release."),new Nu({modelTopology:r,weightSpecs:t,weightData:e,trainingConfig:o}))}function FI(r){return new Zm(r)}function _I(r){return new Zm(r)}var Jm={};zr(Jm,{draw:()=>TL,fromPixels:()=>NL,fromPixelsAsync:()=>vL,toPixels:()=>kL});var ea,OI=!1;function MI(r,t=3){if(t>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let e=!1,o=!1,n=!1,s=!1,i=!1,a=!1;if(r.data instanceof Uint8Array)e=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)o=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)n=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)i=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)a=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(ul(tu,N.backendName)!=null){let d={pixels:r},h={numChannels:t};return N.runKernel(tu,d,h)}let[c,u]=n?[r.videoWidth,r.videoHeight]:[r.width,r.height],p;if(i)p=r.getContext("2d").getImageData(0,0,c,u).data;else if(o||e)p=r.data;else if(s||n||a){if(ea==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")ea=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else ea=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});ea.canvas.width=c,ea.canvas.height=u,ea.drawImage(r,0,0,c,u),p=ea.getImageData(0,0,c,u).data}let f;if(t===4)f=new Int32Array(p);else{let d=c*u;f=new Int32Array(d*t);for(let h=0;h<d;h++)for(let g=0;g<t;++g)f[h*t+g]=p[h*4+g]}return jw(f,[u,c,t],"int32")}function yL(r){return r!=null&&r.data instanceof Uint8Array}function CL(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function wL(r){return r!=null&&r.width!==0&&r.height!==0}function IL(r){return CL()&&!(r instanceof ImageBitmap)&&wL(r)&&!yL(r)}async function vL(r,t=3){let e=null;if(O().getBool("WRAP_TO_IMAGEBITMAP")&&IL(r)){let o;try{o=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{o=null}o!=null&&o.width===r.width&&o.height===r.height?e=o:e=r}else e=r;return MI(e,t)}function LI(r){if(r.rank!==2&&r.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${r.rank}.`);let t=r.rank===2?1:r.shape[2];if(t>4||t===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${t}`);if(r.dtype!=="float32"&&r.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${r.dtype}. Please use float32 or int32 tensors.`)}function SL(r){let t=r?.alpha||1;if(t>1||t<0)throw new Error(`Alpha value ${t} is suppoed to be in range [0 - 1].`)}async function kL(r,t){let e=k(r,"img","toPixels");if(!(r instanceof qt)){let c=e;e=X(c,"int32"),c.dispose()}LI(e);let[o,n]=e.shape.slice(0,2),s=e.rank===2?1:e.shape[2],i=await e.data(),a=e.dtype==="float32"?255:1,l=new Uint8ClampedArray(n*o*4);for(let c=0;c<o*n;++c){let u=[0,0,0,255];for(let f=0;f<s;f++){let m=i[c*s+f];if(e.dtype==="float32"){if(m<0||m>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${m}.`)}else if(e.dtype==="int32"&&(m<0||m>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${m}.`);s===1?(u[0]=m*a,u[1]=m*a,u[2]=m*a):u[f]=m*a}let p=c*4;l[p+0]=Math.round(u[0]),l[p+1]=Math.round(u[1]),l[p+2]=Math.round(u[2]),l[p+3]=Math.round(u[3])}if(t!=null){OI||ul(Zc,N.backendName)!=null&&(console.warn("tf.browser.toPixels is not efficient to draw tensor on canvas. Please try tf.browser.draw instead."),OI=!0),t.width=n,t.height=o;let c=t.getContext("2d"),u=new ImageData(l,n,o);c.putImageData(u,0,0)}return e!==r&&e.dispose(),l}function TL(r,t,e){let o=k(r,"img","draw");if(!(r instanceof qt)){let i=o;o=X(i,"int32"),i.dispose()}LI(o),SL(e?.imageOptions);let n={image:o},s={canvas:t,options:e};N.runKernel(Zc,n,s)}var NL=$({fromPixels_:MI});function EL(r,t){let e=r.shape.length,o=t.shape.length;if(e<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${e}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(t.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${t.dtype}.`);if(t.shape[o-1]>e)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${t.shape[o-1]} vs. ${e}`);if(Ft(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=t.shape,s=n[n.length-1],i=1;for(let p=0;p<n.length-1;++p)i*=n[p];let a=r.shape,l=n.slice();l.pop();let c=1;for(let p=s;p<e;++p)c*=a[p],l.push(a[p]);let u=[...Ao(r.shape).map(p=>p/c),1].slice(0,s);return[l,i,c,u]}var Ae={};zr(Ae,{assertParamsValid:()=>AL,computeFlatOffset:()=>OL,computeOutShape:()=>DL,getNormalizedAxes:()=>FL,isSliceContinous:()=>_L,maskToAxes:()=>RL,parseSliceParams:()=>ty,sliceInfo:()=>ML,startForAxis:()=>HI,startIndicesWithElidedDims:()=>GI,stopForAxis:()=>KI,stopIndicesWithElidedDims:()=>WI,stridesForAxis:()=>UI,stridesWithElidedDims:()=>zI});var Qb=-2,$L=-1;function AL(r,t,e){let o=r.shape.length;T(o===t.length,()=>`Error in slice${o}D: Length of begin ${t} must match the rank of the array (${o}).`),T(o===e.length,()=>`Error in slice${o}D: Length of size ${e} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)T(t[n]+e[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${t[n]+e[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function RL(r){let t=[],e=0;for(;r>0;)r&1&&t.push(e),r/=2,e++;return t}function DL(r,t,e){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((t[n]-r[n])/e[n]);return o}function zI(r,t,e,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<e;s++)s===0?n[t]=1:(n.splice(t,0,1),n.pop());return n}function BI(r,t,e){return e<=r?e:e-(t-1)}function VI(r,t){let e=[];for(let o=0;o<r;o++)e.push(t+o);return e}function FL(r,t,e,o,n,s,i,a,l){let c=r.length,u=new Array(c),p=new Array(c),f=new Array(c);if(t.length&&e>0){let m=t[0],d=e+1;u=GI(i,m,d,o,r),p=WI(a,m,d,n,r),f=zI(s,m,d,r)}else for(let m=0;m<c;m++)u[m]=HI(i,o,s,r,m,l),p[m]=KI(a,n,s,r,m,l),f[m]=UI(s,m,l);return{begin:u,end:p,strides:f}}function GI(r,t,e,o,n){let s=[...n],i=VI(e,t);for(let a=0;a<s.length;a++)if(i.indexOf(a)>-1)s[a]=0;else{let l=BI(t,e,a),c=o[l];r&1<<l&&(c=0),s[a]=c}return s}function WI(r,t,e,o,n){let s=[...n],i=VI(e,t);for(let a=0;a<s.length;a++)if(i.indexOf(a)>-1)s[a]=Number.MAX_SAFE_INTEGER;else{let l=BI(t,e,a),c=o[l];r&1<<l&&(c=Number.MAX_SAFE_INTEGER),s[a]=c}for(let a=0;a<s.length;a++){let l=n[a];s[a]<0&&(s[a]+=l),s[a]=va(0,s[a],n[a])}return s}function UI(r,t,e){let o=r[t];return(e&1<<t||o==null)&&(o=1),o}function HI(r,t,e,o,n,s){let i=t[n],a=e[n]||1;(r&1<<n||s&1<<n||i==null)&&(a>0?i=Number.MIN_SAFE_INTEGER:i=Number.MAX_SAFE_INTEGER);let l=o[n];return i<0&&(i+=l),i=va(0,i,l-1),i}function KI(r,t,e,o,n,s){let i=t[n],a=e[n]||1;(r&1<<n||s&1<<n||i==null)&&(a>0?i=Number.MAX_SAFE_INTEGER:i=Number.MIN_SAFE_INTEGER);let l=o[n];return i<0&&(i+=l),a>0?i=va(0,i,l):i=va(-1,i,l-1),i}function _L(r,t,e){let o=e.length;for(let n=0;n<e.length;n++)if(e[n]>1){o=n;break}for(let n=o+1;n<e.length;n++)if(t[n]>0||e[n]!==r[n])return!1;return!0}function OL(r,t){let e=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)e+=r[o]*t[o];return e}function ty(r,t,e){let o,n=r.shape.length;typeof t=="number"?o=[t,...new Array(n-1).fill(0)]:t.length<n?o=t.concat(new Array(n-t.length).fill(0)):o=t.slice(),o.forEach(i=>{T(i!==-1,()=>"slice() does not support negative begin indexing.")});let s;return e==null?s=new Array(n).fill(-1):typeof e=="number"?s=[e,...new Array(n-1).fill(-1)]:e.length<n?s=e.concat(new Array(n-e.length).fill(-1)):s=e,s=s.map((i,a)=>i>=0?i:(T(i===-1,()=>`Negative size values should be exactly -1 but got ${i} for the slice() size at index ${a}.`),r.shape[a]-o[a])),[o,s]}function ML(r,t,e,o,n,s,i,a,l){let c;if(o==null?(c=new Array(t.length),c.fill(1)):c=o,i!=null&&(i&i-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let u=!1,p={dims:c.length,numAddAxisAfterEllipsis:0,begin:t.slice(),end:e.slice(),strides:c.slice(),beginMask:n,endMask:s,ellipsisMask:i,newAxisMask:a,shrinkAxisMask:l};for(let w=0;w<p.dims;w++)u&&(1<<w&a)!==0&&p.numAddAxisAfterEllipsis++,1<<w&i&&(u=!0);u||(p.ellipsisMask|=1<<p.dims,p.dims++);let f={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};LL(p,f);let m=!0,d=!0,h=!0,g=[],x=[];for(let w=0;w<r.length;++w){if(f.strides[w]===0)throw Error(`strides[${w}] must be non-zero`);let C=!!(f.shrinkAxisMask&1<<w),I=r[w];if(I===-1){g.push(C?1:-1);continue}let S=[f.beginMask&1<<w,f.endMask&1<<w],E=[f.strides[w]>0?0:-1,f.strides[w]>0?I:I-1];if(C&&f.strides[w]<=0)throw Error("only stride 1 allowed on non-range indexing.");h=h&&f.strides[w]===1;let A=!!(f.beginMask&1<<w&&f.endMask&1<<w);if(f.beginValid&&f.endValid){if(C){let z=f.begin[w]<0?I+f.begin[w]:f.begin[w];if(f.begin[w]=z,f.end[w]=f.begin[w]+1,z<0||z>=I)throw Error(`slice index ${f.begin[w]} of dimension ${w} out of bounds.`)}else f.begin[w]=PI(f.begin[w],0,f.strides[w],I,S,E),f.end[w]=PI(f.end[w],1,f.strides[w],I,S,E);let P=f.strides[w]===1&&f.begin[w]===0&&f.end[w]===I;m=m&&P,d=d&&(w===0&&f.strides[w]===1||P)}else m=m&&f.strides[w]===1&&A,d=d&&(w===0&&f.strides[w]===1||A);let D,_=!1;if(f.beginValid&&f.endValid?(D=f.end[w]-f.begin[w],_=!0):C?(D=1,_=!0):A&&I>=0&&(f.strides[w]<0?D=-I:D=I,_=!0),_){let P;D===0||D<0!=f.strides[w]<0?P=0:P=Math.trunc(D/f.strides[w])+(D%f.strides[w]!==0?1:0),g.push(P)}else g.push(-1)}for(let w=0;w<f.finalShapeGatherIndices.length;++w){let C=f.finalShapeGatherIndices[w];C>=0?x.push(g[C]):C===Qb&&x.push(1)}return{finalShapeSparse:x.filter((w,C)=>f.finalShapeGatherIndices[C]!==Qb),finalShape:x,isIdentity:m,sliceDim0:d,isSimpleSlice:h,begin:f.begin,end:f.end,strides:f.strides}}function LL(r,t){t.beginMask=0,t.endMask=0,t.shrinkAxisMask=0;let e=0;t.beginValid=r.begin!=null,t.endValid=r.end!=null,t.begin=new Array(t.dims),t.end=new Array(t.dims),t.strides=new Array(t.dims),t.finalShapeGatherIndices=[],t.finalShapeGatherIndicesSparse=[],t.inputShapeGatherIndicesSparse=new Array(t.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(t.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,t.dims);for(;e<n;e++)t.begin[e]=0,t.end[e]=0,t.strides[e]=1,t.beginMask|=1<<e,t.endMask|=1<<e,t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(-1),t.inputShapeGatherIndicesSparse[e]=o}else if(1<<o&r.newAxisMask)t.finalShapeGatherIndices.push(Qb),t.finalShapeGatherIndicesSparse.push(-1);else{if(e===t.begin.length)throw Error(`Index out of range using input dim ${e}; input has only ${t.dims} dims, ${t.begin.length}.`);r.begin!=null&&(t.begin[e]=r.begin[o]),r.end!=null&&(t.end[e]=r.end[o]),t.strides[e]=r.strides[o],r.beginMask&1<<o&&(t.beginMask|=1<<e),r.endMask&1<<o&&(t.endMask|=1<<e),r.shrinkAxisMask&1<<o?(t.finalShapeGatherIndices.push($L),t.finalShapeGatherIndicesSparse.push(-1),t.shrinkAxisMask|=1<<e):(t.finalShapeGatherIndices.push(e),t.finalShapeGatherIndicesSparse.push(o)),t.inputShapeGatherIndicesSparse[e]=o,e++}}function PI(r,t,e,o,n,s){if(n[t])return e>0?s[t]:s[t+1&1];{let i=r<0?o+r:r;return i<s[0]?s[0]:i>s[1]?s[1]:i}}var Qm=class{static sgd(t){return new Ws(t)}static momentum(t,e,o=!1){return new Ul(t,e,o)}static rmsprop(t,e=.9,o=0,n=null,s=!1){return new Hl(t,e,o,n,s)}static adam(t=.001,e=.9,o=.999,n=null){return new Gl(t,e,o,n)}static adadelta(t=.001,e=.95,o=null){return new Bl(t,e,o)}static adamax(t=.002,e=.9,o=.999,n=null,s=0){return new Wl(t,e,o,n,s)}static adagrad(t,e=.1){return new Vl(t,e)}};var ra=Qm;var PL=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function Eu(){return new Promise(r=>PL(()=>r()))}var v={};zr(v,{ERF_A1:()=>QL,ERF_A2:()=>tP,ERF_A3:()=>eP,ERF_A4:()=>rP,ERF_A5:()=>oP,ERF_P:()=>JL,PARALLELIZE_THRESHOLD:()=>td,RowPartitionType:()=>Wo,SELU_SCALE:()=>ry,SELU_SCALEALPHA:()=>ey,applyActivation:()=>Ji,assertAndGetBroadcastShape:()=>kt,assertAxesAreInnerMostDims:()=>uO,assertParamsConsistent:()=>zL,assignToTypedArray:()=>cP,axesAreInnerMostDims:()=>vb,calculateShapes:()=>TM,checkEinsumDimSizes:()=>hP,checkPadOnDimRoundingMode:()=>jt,combineLocations:()=>ww,combineRaggedTensorToTensorShapes:()=>VL,complexWithEvenIndex:()=>iP,complexWithOddIndex:()=>aP,computeConv2DInfo:()=>Wi,computeConv3DInfo:()=>mw,computeDefaultPad:()=>ab,computeDilation2DInfo:()=>b_,computeOptimalWindowSize:()=>HL,computeOutAndReduceShapes:()=>Sb,computeOutShape:()=>BL,computePool2DInfo:()=>y_,computePool3DInfo:()=>C_,convertConv2DDataFormat:()=>dw,decodeEinsumEquation:()=>mP,eitherStridesOrDilationsAreOne:()=>Xe,expandShapeToKeepDim:()=>Vo,exponent:()=>pP,exponents:()=>uP,fromStringArrayToUint8:()=>MP,fromUint8ToStringArray:()=>OP,getAxesPermutation:()=>kb,getBroadcastDims:()=>Cw,getComplexWithIndex:()=>lP,getEinsumComputePath:()=>gP,getEinsumPermutation:()=>dP,getFusedBiasGradient:()=>Zi,getFusedDyActivation:()=>Yi,getImageCenter:()=>KL,getInnerMostAxes:()=>pO,getPermuted:()=>jL,getRaggedRank:()=>WL,getReductionAxes:()=>Ut,getReshaped:()=>qL,getReshapedPermuted:()=>XL,getRowPartitionTypesHelper:()=>GL,getSliceBeginCoords:()=>YL,getSliceSize:()=>ZL,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>CP,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>wP,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>IP,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>kP,getSparseReshapeInputOutputMismatchErrorMessage:()=>NP,getSparseReshapeInputOutputMultipleErrorMessage:()=>TP,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>vP,getSparseReshapeNegativeOutputDimErrorMessage:()=>SP,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>RP,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>EP,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>$P,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>AP,getUndoAxesPermutation:()=>pu,isIdentityPermutation:()=>xP,log:()=>CF,mergeRealAndImagArrays:()=>nP,prepareAndValidate:()=>EL,prepareSplitSize:()=>yP,segment_util:()=>ny,shouldFuse:()=>Qi,slice_util:()=>Ae,splitRealAndImagArrays:()=>sP,stridesOrDilationsArePositive:()=>Bo,tupleValuesAreOne:()=>Rr,upcastType:()=>Ce,validateDefaultValueShape:()=>UL,validateInput:()=>kM,validateUpdateShape:()=>Xw,warn:()=>Oo});function zL(r,t){let e=r[0].length;r.forEach((n,s)=>{T(n.length===e,()=>`Error in concat${e}D: rank of tensors[${s}] must be the same as the rank of the rest (${e})`)}),T(t>=0&&t<e,()=>`Error in concat${e}D: axis must be between 0 and ${e-1}.`);let o=r[0];r.forEach((n,s)=>{for(let i=0;i<e;i++)T(i===t||n[i]===o[i],()=>`Error in concat${e}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function BL(r,t){let e=r[0].slice();for(let o=1;o<r.length;o++)e[t]+=r[o][t];return e}var Wo;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(Wo||(Wo={}));function VL(r,t,e){let o=new Array;if(e==null&&t==null)return o;if(t==null)for(;o.length<r+e.length;)o.push(-1);else o=t.slice();if(e==null)return o;if(r+e.length!==o.length)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.rank = ${r+e.length}, but shape.rank = ${o.length}`);for(let n=1;n<e.length;++n){let s=e[n],i=o[o.length-e.length+n],a=o[i];if(s>=0)if(a>=0){if(a!==s)throw new Error(`rt input.shape and shape=${t} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${a}`)}else o[i]=s}return o}function GL(r){let t={FIRST_DIM_SIZE:Wo.FIRST_DIM_SIZE,VALUE_ROWIDS:Wo.VALUE_ROWIDS,ROW_LENGTHS:Wo.ROW_LENGTHS,ROW_SPLITS:Wo.ROW_SPLITS,ROW_LIMITS:Wo.ROW_LIMITS,ROW_STARTS:Wo.ROW_STARTS},e=[];for(let o of r)if(o in t)e.push(t[o]);else break;return e}function WL(r){return r.length===0?0:r[0]===Wo.FIRST_DIM_SIZE?r.length-1:r.length}function UL(r,t){if(r==null||t==null)return;let e=r.length,o=t.length;if(e>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${t}, are incompatible: defaultValue.rank = ${e} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(e,o-1);++n){let s=r[n],i=t[n+1];if(s>=0&&i>=0&&s!==1&&s!==i)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${t} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${i}`)}}var td=30;function HL(r){return r<=td?r:Na(r,Math.floor(Math.sqrt(r)))}function KL(r,t,e){let o=e*(typeof r=="number"?r:r[0]),n=t*(typeof r=="number"?r:r[1]);return[o,n]}function qL(r,t,e,o=!0){let n=[];if(o)n=n.concat(t.slice(0)),n.push(r[0]/e),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=t.length;for(let i=0;i<s;++i)n=n.concat([r[i+1]/t[i],t[i]]);n=n.concat(r.slice(s+1))}return n}function jL(r,t,e=!0){let o=[];if(e){o.push(t);for(let n=t+1;n<r;++n)n<=2*t?(o.push(n),o.push(n-(t+1))):o.push(n)}else{let n=[],s=[];for(let i=1;i<r;++i)i>=t*2+1||i%2===1?s.push(i):n.push(i);o.push(...n),o.push(0),o.push(...s)}return o}function XL(r,t,e,o=!0){let n=[];o?n.push(r[0]/e):n.push(r[0]*e);for(let s=1;s<r.length;++s)s<=t.length?o?n.push(t[s-1]*r[s]):n.push(r[s]/t[s-1]):n.push(r[s]);return n}function YL(r,t){let e=[0];for(let o=0;o<t;++o)e.push(r[o][0]);return e}function ZL(r,t,e){let o=r.slice(0,1);for(let n=0;n<e;++n)o.push(r[n+1]-t[n][0]-t[n][1]);return o}var ey=1.7580993408473768,ry=1.0507009873554805;var JL=.3275911,QL=.254829592,tP=-.284496736,eP=1.421413741,rP=-1.453152027,oP=1.061405429;function nP(r,t){if(r.length!==t.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${t.length}.`);let e=new Float32Array(r.length*2);for(let o=0;o<e.length;o+=2)e[o]=r[o/2],e[o+1]=t[o/2];return e}function sP(r){let t=new Float32Array(r.length/2),e=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)t[o/2]=r[o],e[o/2]=r[o+1];return{real:t,imag:e}}function iP(r){let t=Math.ceil(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=0;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function aP(r){let t=Math.floor(r.length/4),e=new Float32Array(t),o=new Float32Array(t);for(let n=2;n<r.length;n+=4)e[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:e,imag:o}}function lP(r,t){let e=r[t*2],o=r[t*2+1];return{real:e,imag:o}}function cP(r,t,e,o){r[o*2]=t,r[o*2+1]=e}function uP(r,t){let e=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(t?2:-2)*Math.PI*(n/r);e[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:e,imag:o}}function pP(r,t,e){let o=(e?2:-2)*Math.PI*(r/t),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var oy="->",fP=/->/g,qI=",",jI="...";function mP(r,t){r=r.replace(/\s/g,"");let e=(r.length-r.replace(fP,"").length)/oy.length;if(e<1)throw new Error("Equations without an arrow are not supported.");if(e>1)throw new Error(`Equation must contain exactly one arrow ("${oy}").`);let[o,n]=r.split(oy);T(o.indexOf(jI)===-1,()=>`The ellipsis notation ("${jI}") is not supported yet.`);let s=o.split(qI),i=s.length;if(t!==i)throw new Error(`Expected ${i} input tensors, received ${t}`);if(i>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let a=[];for(let f=0;f<n.length;++f){let m=n[f];if(!s.some(d=>d.indexOf(m)!==-1))throw new Error(`Output subscripts contain the label ${m} not present in the input subscripts.`);a.indexOf(m)===-1&&a.push(m)}for(let f=0;f<o.length;++f){let m=o[f];a.indexOf(m)===-1&&m!==qI&&a.push(m)}let l=new Array(s.length);for(let f=0;f<i;++f){if(new Set(s[f].split("")).size!==s[f].length)throw new Error(`Found duplicate axes in input component ${s[f]}. Support for duplicate axes in input is not implemented yet.`);l[f]=[];for(let m=0;m<s[f].length;++m)l[f].push(a.indexOf(s[f][m]))}let c=a.length,u=n.length,p=[];for(let f=u;f<c;++f)p.push(f);return{allDims:a,summedDims:p,idDims:l}}function dP(r,t){let e=new Array(r);e.fill(-1);for(let n=0;n<t.length;++n)e[t[n]]=n;let o=[];for(let n=0;n<r;++n)e[n]===-1&&o.push(n);return e=e.filter(n=>n!==-1),{permutationIndices:e,expandDims:o}}function hP(r,t,e){let o=new Array(r);for(let n=0;n<e.length;++n){let s=e[n].shape;for(let i=0;i<t[n].length;++i)o[t[n][i]]===void 0?o[t[n][i]]=s[i]:T(o[t[n][i]]===s[i],()=>`Expected dimension ${o[t[n][i]]} at axis ${i} of input shaped ${JSON.stringify(s)}, but got dimension ${s[i]}`)}}function gP(r,t){let e=r,o=[],n=0;r.length===0&&e.push(-1),n=r.length+1;for(let i=0;i<n;++i)o.push([]);let s=[];for(let i=0;i<e.length;++i){let a=e[i],l=bP(t,a);for(let c of l)s.indexOf(c)===-1&&(o[i].push(c),s.push(c))}return{path:e,steps:o}}function xP(r){return r.every((t,e)=>t===e)}function bP(r,t){let e=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(t)!==-1||t===-1)&&e.push(o);return e}function yP(r,t,e=0){let o=[];if(typeof t=="number")T(r.shape[e]%t===0,()=>"Number of splits must evenly divide the axis."),o=new Array(t).fill(r.shape[e]/t);else{let n=t.reduce((i,a)=>(a===-1&&(i+=1),i),0);T(n<=1,()=>"There should be only one negative value in split array.");let s=t.indexOf(-1);if(s!==-1){let i=t.reduce((a,l)=>l>0?a+l:a);t[s]=r.shape[e]-i}T(r.shape[e]===t.reduce((i,a)=>i+a),()=>"The sum of sizes must match the size of the axis dimension."),o=t}return o}function CP(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function wP(r,t){return`indices(${r}, 0) is invalid: ${t} < 0`}function IP(r,t,e){return`indices(${r}, 0) is invalid: ${t} >= ${e}`}function vP(r,t){return`only one output dimension may be -1, not both ${r} and ${t}`}function SP(r,t){return`size ${r} must be non-negative, not ${t}`}function kP(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function TP(r,t){let e=Ft(r),o=Ft(t);return`Input to reshape is a SparseTensor with ${e}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${t}`}function NP(r,t){let e=Ft(r),o=Ft(t);return`Input to reshape is a tensor with ${e} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${t}`}function EP(){return"segment ids must be >= 0"}function $P(){return"segment ids are not increasing"}function AP(r,t){return`Segment id ${r} out of range [0, ${t}), possibly because segmentIds input is not sorted.`}function RP(r,t,e){return`Bad: indices[${r}] == ${t} out of range [0, ${e})`}var ny={};zr(ny,{collectGatherOpShapeInfo:()=>_P,computeOutShape:()=>FP,segOpComputeOptimalWindowSize:()=>DP});function DP(r,t){let e=!1,o;for(r<=td?(o=r,e=!0):o=Na(r,Math.floor(Math.sqrt(r)));!e;)o>t||o===r?e=!0:o=Na(r,o+1);return o}function FP(r,t,e){let o=[],n=r.length;for(let s=0;s<n;s++)s!==t?o.push(r[s]):o.push(e);return o}function _P(r,t,e,o){let n=t.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(e<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${e}).`);for(let p=0;p<o;++p)if(r.shape[p]!==t.shape[p])throw new Error(`x.shape[${p}]: ${r.shape[p]} should be equal to indices.shape[${p}]: ${t.shape[p]}.`);let i=r.shape[e],a=[],l=1,c=1,u=1;for(let p=0;p<o;++p)a.push(r.shape[p]),l*=r.shape[p];for(let p=o;p<e;p++)a.push(r.shape[p]),c*=r.shape[p];for(let p=o;p<n;p++)a.push(t.shape[p]);for(let p=e+1;p<s;p++)a.push(r.shape[p]),u*=r.shape[p];return{batchSize:l,sliceSize:u,outerSize:c,dimSize:i,outputShape:a}}function OP(r){try{return r.map(t=>hl(t))}catch(t){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${t}`)}}function MP(r){return r.map(t=>dl(t))}var He={};zr(He,{nonMaxSuppressionV3Impl:()=>Hm,nonMaxSuppressionV4Impl:()=>Km,nonMaxSuppressionV5Impl:()=>qm,whereImpl:()=>Zw});kI();var oa={},ed={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function XI(r,t){oa[r]=t}function kr(r,t){if(!(r in oa)||t!=null){let o=PP(r,t);if(o!==null)oa[r]=o;else return console.log("Could not get context for WebGL version",r),null}let e=oa[r];return e==null||e.isContextLost()?(delete oa[r],kr(r)):(e.disable(e.DEPTH_TEST),e.disable(e.STENCIL_TEST),e.disable(e.BLEND),e.disable(e.DITHER),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SAMPLE_COVERAGE),e.enable(e.SCISSOR_TEST),e.enable(e.CULL_FACE),e.cullFace(e.BACK),oa[r])}function LP(r){if(!O().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function PP(r,t){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let e=t??LP(r);return e.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete oa[r]},!1),O().getBool("SOFTWARE_WEBGL_ENABLED")&&(ed.failIfMajorPerformanceCaveat=!1),r===1?e.getContext("webgl",ed)||e.getContext("experimental-webgl",ed):e.getContext("webgl2",ed)}var Us;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Us||(Us={}));var Ke;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(Ke||(Ke={}));var Le;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(Le||(Le={}));function na(r,t){return[t,r]}function YI(r,t){return r*t}function $u(r){let t=b.sizeFromShape(r),e=Math.ceil(t/4);return b.sizeToSquarishShape(e)}function Uo(r,t){return[Math.max(1,Math.ceil(t/2)),Math.max(1,Math.ceil(r/2))]}function ZI(r,t){let[e,o]=Uo(r,t);return e*o*4}function Au(r,t){let e=r,o,n,s,i,a,l,c,u,p,f;return O().getNumber("WEBGL_VERSION")===2?(o=e.R32F,n=e.R16F,s=e.RGBA16F,i=e.RGBA32F,a=e.RED,c=4,u=1,p=e.HALF_FLOAT,f=e.FLOAT,l=e.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,i=e.RGBA,a=r.RGBA,c=4,u=4,p=t!=null?t.HALF_FLOAT_OES:null,f=r.FLOAT,l=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:i,textureFormatFloat:a,downloadTextureFormat:l,downloadUnpackNumChannels:c,defaultNumChannels:u,textureTypeHalfFloat:p,textureTypeFloat:f}}function lt(r,t){let e=t();return O().getBool("DEBUG")&&zP(r),e}function zP(r){let t=r.getError();if(t!==r.NO_ERROR)throw new Error("WebGL Error: "+GP(r,t))}var BP=596e-10,VP=65504;function JI(r){return!!(O().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||BP<Math.abs(r)&&Math.abs(r)<VP)}function GP(r,t){switch(t){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${t}`}}function Ru(r,t){return Dn(r,()=>r.getExtension(t),'Extension "'+t+'" not supported on this browser.')}function QI(r,t){let e=Dn(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(lt(r,()=>r.shaderSource(e,t)),lt(r,()=>r.compileShader(e)),r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(e)),new Error("Failed to compile vertex shader.");return e}function tv(r,t){let e=Dn(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(lt(r,()=>r.shaderSource(e,t)),lt(r,()=>r.compileShader(e)),O().get("ENGINE_COMPILE_ONLY"))return e;if(r.getShaderParameter(e,r.COMPILE_STATUS)===!1)throw cy(t,r.getShaderInfoLog(e)),new Error("Failed to compile fragment shader.");return e}var WP=/ERROR: [0-9]+:([0-9]+):/g;function cy(r,t){let e=WP.exec(t);if(e==null){console.log(`Couldn't parse line number in error: ${t}`),console.log(r);return}let o=+e[1],n=r.split(`
`),s=n.length.toString().length+2,i=n.map((p,f)=>b.rightPad((f+1).toString(),s)+p),a=0;for(let p=0;p<i.length;p++)a=Math.max(i[p].length,a);let l=i.slice(0,o-1),c=i.slice(o-1,o),u=i.slice(o);console.log(l.join(`
`)),console.log(t.split(`
`)[0]),console.log(`%c ${b.rightPad(c[0],a)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(u.join(`
`))}function ev(r){return Dn(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function rv(r,t){if(lt(r,()=>r.linkProgram(t)),!O().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(t,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Failed to link vertex and fragment shaders.")}function od(r,t){if(lt(r,()=>r.validateProgram(t)),r.getProgramParameter(t,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(t)),new Error("Shader program validation failed.")}function ov(r,t){let e=Dn(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return lt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),lt(r,()=>r.bufferData(r.ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function nv(r,t){let e=Dn(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return lt(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e)),lt(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,t,r.STATIC_DRAW)),e}function sv(r){return Dn(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function iv(r,t){let e=O().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||t<=0){let o=`[${r}x${t}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>e||t>e){let o=`[${r}x${t}]`,n=`[${e}x${e}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function av(r){return Dn(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function uy(r,t,e,o,n,s,i){let a=r.getAttribLocation(t,e);return a===-1?!1:(lt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),lt(r,()=>r.vertexAttribPointer(a,n,r.FLOAT,!1,s,i)),lt(r,()=>r.enableVertexAttribArray(a)),!0)}function UP(r,t,e){KP(r,e),lt(r,()=>r.activeTexture(r.TEXTURE0+e)),lt(r,()=>r.bindTexture(r.TEXTURE_2D,t))}function lv(r,t,e){return Dn(r,()=>r.getUniformLocation(t,e),'uniform "'+e+'" not present in program.')}function cv(r,t,e){return r.getUniformLocation(t,e)}function uv(r,t,e,o){lt(r,()=>UP(r,t,o)),lt(r,()=>r.uniform1i(e,o))}function nd(r,t,e){lt(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),lt(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0))}function py(r,t){lt(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),lt(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function Du(r){let t=r.checkFramebufferStatus(r.FRAMEBUFFER);if(t!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+HP(r,t))}function HP(r,t){switch(t){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${t}`}}function Dn(r,t,e){let o=lt(r,()=>t());if(o==null)throw new Error(e);return o}function KP(r,t){let e=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=t+r.TEXTURE0;if(o<r.TEXTURE0||o>e){let n=`[gl.TEXTURE0, gl.TEXTURE${e}]`;throw new Error(`textureUnit must be in ${n}.`)}}function Hs(r,t=2){return b.sizeFromShape(r.slice(0,r.length-t))}function Ks(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function Fu(r){let t=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(t=[Hs(r),...Ks(r)]),t}function pv(r,t=!1){let e=O().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=O().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&O().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=e/2),t&&(e=e*2,o=o*2,r=r.map((a,l)=>l>=r.length-2?b.nearestLargerEven(r[l]):r[l]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=b.squeezeShape(r).newShape);let n=b.sizeFromShape(r),s=null;r.length<=1&&n<=e?s=[1,n]:r.length===2&&r[0]<=e&&r[1]<=e?s=r:r.length===3&&r[0]*r[1]<=e&&r[2]<=e?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=e&&r[1]*r[2]<=e?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=e&&r[3]<=e?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=e&&r[1]*r[2]*r[3]<=e&&(s=[r[0],r[1]*r[2]*r[3]]);let i=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(t?2:1)&&Math.min(...s)>0;if(s==null||i)if(t){let a=Hs(r),l=2,c=2;r.length&&([l,c]=Ks(r)),n=a*(l/2)*(c/2),s=b.sizeToSquarishShape(n).map(u=>u*2)}else s=b.sizeToSquarishShape(n);return s}function rd(r){return r%2===0}function sa(r,t){if(r=r.slice(-2),t=t.slice(-2),b.arraysEqual(r,t)||!r.length||!t.length||r[0]===0||r[1]===0||t[0]===0||t[1]===0)return!0;if(r.length!==t.length){let e=r[r.length-1],o=t[t.length-1];if(e===o||rd(e)&&rd(o)&&(r[0]===1||t[0]===1))return!0}return r[1]===t[1]&&rd(r[0])&&rd(t[0])}var iy,ay;function fv(r){if(iy==null){let t=kr(r);iy=t.getParameter(t.MAX_TEXTURE_SIZE)}return iy}function mv(r){if(ay==null){let t=kr(r);ay=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,ay)}function dv(r){if(r===0)return 0;let t,e=kr(r);return Or(e,"EXT_disjoint_timer_query_webgl2")&&r===2?t=2:Or(e,"EXT_disjoint_timer_query")?t=1:t=0,t}function Or(r,t){return r.getExtension(t)!=null}function fy(r){try{if(kr(r)!=null)return!0}catch(t){return console.log("Error when getting WebGL context: ",t),!1}return!1}function hv(r){if(r===0)return!1;let t=kr(r);if(r===1){if(!Or(t,"OES_texture_float"))return!1}else if(!Or(t,"EXT_color_buffer_float"))return!1;return ly(t)}function gv(r){if(r===0)return!1;let t=kr(r);if(r===1){if(!Or(t,"OES_texture_float")||!Or(t,"WEBGL_color_buffer_float"))return!1}else{if(Or(t,"EXT_color_buffer_float"))return ly(t);let o="EXT_color_buffer_half_float";if(Or(t,o)){let n=t.getExtension(o);return qP(t,n)}return!1}return ly(t)}function ly(r){let t=Au(r),e=r.createTexture();r.bindTexture(r.TEXTURE_2D,e),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatFloat,1,1,0,t.textureFormatFloat,t.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(e),r.deleteFramebuffer(s),i}function qP(r,t){let e=Au(r,t),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatHalfFloat,1,1,0,e.textureFormatFloat,e.textureTypeHalfFloat,null);let i=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,i),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(i),a}function xv(r){return r!==2?!1:kr(r).fenceSync!=null}function Ho(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&b.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the WebGL backend.`)})}var mt=O();mt.registerFlag("HAS_WEBGL",()=>mt.getNumber("WEBGL_VERSION")>0);mt.registerFlag("WEBGL_VERSION",()=>fy(2)?2:fy(1)?1:0);mt.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);mt.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>mt.get("WEBGL_VERSION")===2);mt.registerFlag("WEBGL_CPU_FORWARD",()=>!0);mt.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);mt.registerFlag("WEBGL_PACK",()=>mt.getBool("HAS_WEBGL"));mt.registerFlag("WEBGL_PACK_NORMALIZATION",()=>mt.getBool("WEBGL_PACK"));mt.registerFlag("WEBGL_PACK_CLIP",()=>mt.getBool("WEBGL_PACK"));mt.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>mt.getBool("WEBGL_PACK"));mt.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>mt.getBool("WEBGL_PACK"));mt.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>mt.getBool("WEBGL_PACK"));mt.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>mt.getBool("WEBGL_PACK"));mt.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>mt.getBool("WEBGL_PACK"));mt.registerFlag("WEBGL_PACK_REDUCE",()=>mt.getBool("WEBGL_PACK"));mt.registerFlag("WEBGL_LAZILY_UNPACK",()=>mt.getBool("WEBGL_PACK"));mt.registerFlag("WEBGL_CONV_IM2COL",()=>mt.getBool("WEBGL_PACK"));mt.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>mt.getBool("WEBGL_PACK"));mt.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>fv(mt.getNumber("WEBGL_VERSION")));mt.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>mv(mt.getNumber("WEBGL_VERSION")));mt.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=mt.getNumber("WEBGL_VERSION");return r===0?0:dv(r)});mt.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>mt.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!Os.isMobile());mt.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>hv(mt.getNumber("WEBGL_VERSION")));mt.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>mt.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:mt.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));mt.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>gv(mt.getNumber("WEBGL_VERSION")));mt.registerFlag("WEBGL_FENCE_API_ENABLED",()=>xv(mt.getNumber("WEBGL_VERSION")));mt.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>mt.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);mt.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});mt.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>Os.isMobile()?1:-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});mt.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);mt.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);mt.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);mt.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);mt.registerFlag("WEBGL_EXP_CONV",()=>!1);mt.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>mt.getBool("IS_TEST"));mt.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);mt.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);mt.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);mt.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function se(){let r,t,e,o,n,s,i,a,l,c;return O().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",t="in",e="out",o="in",n="texture",s="outputColor",i="out vec4 outputColor;",a=O().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",l="",c=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",t="attribute",e="varying",o="varying",n="texture2D",s="gl_FragColor",i="",a=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,l=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,c=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:t,varyingVs:e,varyingFs:o,texture2D:n,output:s,defineOutput:i,defineSpecialNaN:a,defineSpecialInf:l,defineRound:c}}function yo(r,t,e="index"){let o=b.computeStrides(t);return o.map((n,s)=>{let i=`int ${r[s]} = ${e} / ${n}`,a=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${i}; ${a};`}).join("")}function ia(r,t,e="index"){let o=b.computeStrides(t);return o.map((n,s)=>{let i=`int ${r[s]} = ${e} / outShapeStrides[${s}]`,a=s===o.length-1?`int ${r[s+1]} = ${e} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${i}; ${a};`}).join("")}function jP(r,t){let e=r.length,o=r.map(s=>`${t}[${s}]`),n=new Array(e-1);n[e-2]=o[e-1];for(let s=e-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function bv(r,t,e="index"){let o=r.map((s,i)=>i),n=jP(o,t);return n.map((s,i)=>{let a=`int ${r[i]} = ${e} / ${n[i]}`,l=i===n.length-1?`int ${r[i+1]} = ${e} - ${r[i]} * ${n[i]}`:`index -= ${r[i]} * ${n[i]}`;return`${a}; ${l};`}).join("")}function ql(r){let t=b.computeStrides(r).map(e=>e.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${t[0]} + coords.y * ${t[1]} + coords.z;
  }
`}function jl(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var id=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:yv}=v;function Cv(r,t,e){let o=[];if(r.forEach(m=>{let d=b.sizeFromShape(m.shapeInfo.logicalShape);if(m.shapeInfo.isUniform?o.push(`uniform float ${m.name}${d>1?`[${d}]`:""};`):(o.push(`uniform sampler2D ${m.name};`),o.push(`uniform int offset${m.name};`)),e.enableShapeUniforms){let{uniformShape:h}=ad(e.packedInputs,m.shapeInfo.logicalShape,m.shapeInfo.texShape);switch(h.length){case 1:o.push(`uniform int ${m.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${m.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${m.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${m.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${m.name}TexShape;`)}}),e.enableShapeUniforms){switch(t.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}e.customUniforms&&e.customUniforms.forEach(m=>{o.push(`uniform ${m.type} ${m.name}${m.arrayIndex?`[${m.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(m=>XP(m,t,e.packedInputs,e.enableShapeUniforms)).join(`
`),i=t.texShape,a=se(),l=JP(a),c,u,p=ez(a);return t.isPacked?(c=YP(t.logicalShape,i,e.enableShapeUniforms),u=tz(a)):(c=ZP(t.logicalShape,i,e.enableShapeUniforms),u=QP(a)),e.packedInputs&&(p+=sz),[p,l,u,n,c,s,e.userCode].join(`
`)}function Yl(r,t=!1){let e=r.shapeInfo.logicalShape;switch(e.length){case 0:return xz(r,t);case 1:return yz(r,t);case 2:return wz(r,t);case 3:return vz(r,t);case 4:return kz(r,t);case 5:return Tz(r);case 6:return Nz(r);default:throw new Error(`${e.length}-D input sampling is not yet supported`)}}function wv(r,t){switch(r.shapeInfo.logicalShape.length){case 0:return gz(r);case 1:return bz(r,t);case 2:return Cz(r,t);case 3:return Iz(r,t);default:return Sz(r,t)}}function XP(r,t,e=!1,o){let n="";e?n+=wv(r,o):n+=Yl(r,o);let s=r.shapeInfo.logicalShape,i=t.logicalShape;return s.length<=i.length&&(e?n+=Ez(r,t):n+=$z(r,t)),n}function YP(r,t,e){switch(r.length){case 0:return Iv();case 1:return iz(r,t,e);case 2:return dz(r,t,e);case 3:return lz(r,t,e);default:return uz(r,t,e)}}function ZP(r,t,e){switch(r.length){case 0:return Iv();case 1:return az(r,t,e);case 2:return hz(r,t,e);case 3:return cz(r,t,e);case 4:return pz(r,t,e);case 5:return fz(r,t);case 6:return mz(r,t);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function JP(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function QP(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function tz(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function ez(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${rz}
    ${oz}
    ${nz}
  `}var rz=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,oz=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,nz=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,sz=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function Iv(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function iz(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];return o[0]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?e?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function az(r,t,e){return t[0]===1?e?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${t[1]}.0);
      }
    `:t[1]===1?e?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${t[0]}.0);
      }
    `:e?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      return resTexRC.x * ${t[1]} + resTexRC.y;
    }
  `}function lz(r,t,e){if(e)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[2]/2),s=n*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function cz(r,t,e){if(e)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${ia(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=yo(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function uz(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)],n=Math.ceil(r[r.length-1]/2),s=n*Math.ceil(r[r.length-2]/2),i=s,a="",l="b, r, c";for(let c=2;c<r.length-1;c++)i*=r[r.length-c-1],a=`
      int b${c} = index / ${i};
      index -= b${c} * ${i};
    `+a,l=`b${c}, `+l;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${a}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${r.length}(${l});
    }
  `}function pz(r,t,e){if(e)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${ia(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=yo(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function fz(r,t){let e=yo(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${t[0]},
                             ${t[1]}));

      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function mz(r,t){let e=yo(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;

      ${e}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function dz(r,t,e){let o=[Math.ceil(t[0]/2),Math.ceil(t[1]/2)];if(b.arraysEqual(r,t))return e?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(r[1]/2);return e?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function hz(r,t,e){return b.arraysEqual(r,t)?e?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${t[0]}, ${t[1]}));
      }
    `:r[1]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?e?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${t[0]}, ${t[1]}));
        int index = resTexRC.x * ${t[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:e?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${t[0]}, ${t[1]}));
      int index = resTexRC.x * ${t[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function aa(r){return`offset${r}`}function gz(r){let t=r.name,e="get"+t.charAt(0).toUpperCase()+t.slice(1),o=se();return`
    vec4 ${e}() {
      return ${o.texture2D}(${t}, halfCR);
    }
  `}function xz(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${e};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${e}, halfCR);
      }
    `;let i=aa(e);if(t)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], ${i});
      return sampleTexture(${e}, uv);
    }
  `;let[a,l]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${a}, ${l}, ${i});
      return sampleTexture(${e}, uv);
    }
  `}function bz(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=r.shapeInfo.texShape,s=se();if(t)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${e}, uv);
    }
  `;let i=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${i[0]}, ${i[1]}, index);
      return ${s.texture2D}(${e}, uv);
    }
  `}function yz(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${Zl(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],i=n[1];if(i===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${e}, halfCR);
      }
    `;let a=aa(e);return i===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${a}) + 0.5) / float(${e}TexShape[0]));
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${a}) + 0.5) / ${s}.0);
        return sampleTexture(${e}, uv);
      }
    `:s===1?t?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${a}) + 0.5) / float(${e}TexShape[1]), 0.5);
        return sampleTexture(${e}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${a}) + 0.5) / ${i}.0, 0.5);
        return sampleTexture(${e}, uv);
      }
    `:t?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${e}TexShape[0], ${e}TexShape[1], index + ${a});
      return sampleTexture(${e}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${i}, index + ${a});
      return sampleTexture(${e}, uv);
    }
  `}function Cz(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,i=s[0],a=s[1],l=se();if(s!=null&&b.arraysEqual(e,s))return t?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${l.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${a}.0, ${i}.0);

        return ${l.texture2D}(${o}, uv);
      }
    `;if(t)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${l.texture2D}(${o}, uv);
    }
  `;let c=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],u=Math.ceil(e[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${u}, ${c[0]}, ${c[1]}, row, col);
      return ${l.texture2D}(${o}, uv);
    }
  `}function wz(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&b.arraysEqual(e,s)){if(t)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let f=s[0],m=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${m}.0, ${f}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:i,keptDims:a}=b.squeezeShape(e),l=i;if(l.length<e.length){let f=Jl(r,l),m=["row","col"];return`
      ${Yl(f,t)}
      float ${n}(int row, int col) {
        return ${n}(${Ql(m,a)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${e[1]}, 1)));
        ${Zl(r)}
      }
    `;let c=s[0],u=s[1],p=aa(o);return u===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${c}.0);
      return sampleTexture(${o}, uv);
    }
  `:c===1?t?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${e[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${u}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:t?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${p};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${e[1]} + col + ${p};
    vec2 uv = uvFromFlat(${c}, ${u}, index);
    return sampleTexture(${o}, uv);
  }
`}function Iz(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,i=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(e[0]===1){let f=e.slice(1),m=[1,2],d=Jl(r,f),h=["b","row","col"];return`
        ${wv(d,t)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${Ql(h,m)});
        }
      `}let a=se();if(t)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${a.texture2D}(${o}, uv);
    }
  `;let l=i[0],c=i[1],u=Math.ceil(e[2]/2),p=u*Math.ceil(e[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${l}, ${c}, ${p}, ${u}, b, row, col);
      return ${a.texture2D}(${o}, uv);
    }
  `}function vz(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[1]*e[2],i=e[2],{newShape:a,keptDims:l}=b.squeezeShape(e),c=a;if(c.length<e.length){let h=Jl(r,c),g=["row","col","depth"];return`
        ${Yl(h,t)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${Ql(g,l)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${i}, 1)));
        ${Zl(r)}
      }
    `;let u=r.shapeInfo.texShape,p=u[0],f=u[1],m=r.shapeInfo.flatOffset;if(f===s&&m==null)return t?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${i}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${f}.0, ${p}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(f===i&&m==null)return t?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${e[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${f}.0, ${p}.0);
      return sampleTexture(${o}, uv);
    }
  `;let d=aa(o);return t?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${i} + depth + ${d};
        vec2 uv = uvFromFlat(${p}, ${f}, index);
        return sampleTexture(${o}, uv);
      }
  `}function Sz(r,t){let e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=se();if(t)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${e}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${e}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${e}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${e}TexShape[0]) / 2.0), ceil(float(${e}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${e}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,i=s.length,a=r.shapeInfo.texShape,l=[Math.ceil(a[0]/2),Math.ceil(a[1]/2)],c=l[0],u=l[1],p=Math.ceil(s[i-1]/2),f=p*Math.ceil(s[i-2]/2),m="int b, int row, int col",d=`b * ${f} + (row / 2) * ${p} + (col / 2)`;for(let h=2;h<i-1;h++)m=`int b${h}, `+m,f*=s[i-h-1],d=`b${h} * ${f} + `+d;return`
    vec4 ${o}(${m}) {
      int index = ${d};
      int texR = index / ${u};
      int texC = index - texR * ${u};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${u}, ${c});
      return ${n.texture2D}(${e}, uv);
    }
  `}function kz(r,t){let e=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=e[3],i=e[2]*s,a=e[1]*i,{newShape:l,keptDims:c}=b.squeezeShape(e);if(l.length<e.length){let y=Jl(r,l),w=["row","col","depth","depth2"];return`
      ${Yl(y,t)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${Ql(w,c)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${a}, ${i}, ${s}, 1)));
        ${Zl(r)}
      }
    `;let u=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,f=p[0],m=p[1],d=`int stride2 = ${o}Shape[3];`,h=`int stride1 = ${o}Shape[2] * stride2;`,g=`int stride0 = ${o}Shape[1] * stride1;`;if(m===a&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${h}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${i}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${m}.0, ${f}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(m===s&&u==null)return t?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${e[1]*e[2]}, ${e[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${m}.0, ${f}.0);
        return sampleTexture(${o}, uv);
      }
    `;let x=aa(o);return t?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${h}
      ${g}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${x});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${a} + col * ${i} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${f}, ${m}, index + ${x});
      return sampleTexture(${o}, uv);
    }
  `}function Tz(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),n=t[4],s=t[3]*n,i=t[2]*s,a=t[1]*i,{newShape:l,keptDims:c}=b.squeezeShape(t);if(l.length<t.length){let h=Jl(r,l),g=["row","col","depth","depth2","depth3"];return`
      ${Yl(h)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${Ql(g,c)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${a}, ${i}, ${s}, ${n})) +
          depth3;
        ${Zl(r)}
      }
    `;let u=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,f=p[0],m=p[1];if(m===a&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${i}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${m}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(m===n&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]},
               ${t[2]*t[3]}, ${t[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${m}.0, ${f}.0);
        return sampleTexture(${e}, uv);
      }
    `;let d=aa(e);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${a} + col * ${i} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${f}, ${m}, index);
      return sampleTexture(${e}, uv);
    }
  `}function Nz(r){let t=r.shapeInfo.logicalShape,e=r.name,o="get"+e.charAt(0).toUpperCase()+e.slice(1),{newShape:n,keptDims:s}=b.squeezeShape(t);if(n.length<t.length){let g=Jl(r,n),x=["row","col","depth","depth2","depth3","depth4"];return`
      ${Yl(g)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${Ql(x,s)});
      }
    `}let i=t[5],a=t[4]*i,l=t[3]*a,c=t[2]*l,u=t[1]*c;if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${c}, ${l}, ${a})) +
          dot(
            vec2(depth3, depth4),
            vec2(${i}, 1)));
        ${Zl(r)}
      }
    `;let p=r.shapeInfo.flatOffset,f=r.shapeInfo.texShape,m=f[0],d=f[1];if(d===u&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${c}, ${l}, ${a}, ${i})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;if(d===i&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${t[1]*t[2]*t[3]*t[4]},
               ${t[2]*t[3]*t[4]},
               ${t[3]*t[4]},
               ${t[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${m}.0);
        return sampleTexture(${e}, uv);
      }
    `;let h=aa(e);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${c} + depth * ${l} +
          depth2 * ${a} + depth3 * ${i} + depth4 + ${h};
      vec2 uv = uvFromFlat(${m}, ${d}, index);
      return sampleTexture(${e}, uv);
    }
  `}function Zl(r){let t=r.name,e=b.sizeFromShape(r.shapeInfo.logicalShape);return e<2?`return ${t};`:`
    for (int i = 0; i < ${e}; i++) {
      if (i == index) {
        return ${t}[i];
      }
    }
  `}function Ez(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,i=t.logicalShape.length,a=yv(r.shapeInfo.logicalShape,t.logicalShape),l=It(i),c=i-s,u,p=["x","y","z","w","u","v"];s===0?u="":i<2&&a.length>=1?u="coords = 0;":u=a.map(y=>`coords.${p[y+c]} = 0;`).join(`
`);let f="";i<2&&s>0?f="coords":f=r.shapeInfo.logicalShape.map((y,w)=>`coords.${p[w+c]}`).join(", ");let m="return outputValue;",h=b.sizeFromShape(r.shapeInfo.logicalShape)===1,x=b.sizeFromShape(t.logicalShape)===1;if(s===1&&!h&&!x)m=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(h&&!x)i===1?m=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:m=`
        return vec4(outputValue.x);
      `;else if(a.length){let y=s-2,w=s-1;a.indexOf(y)>-1&&a.indexOf(w)>-1?m="return vec4(outputValue.x);":a.indexOf(y)>-1?m="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":a.indexOf(w)>-1&&(m="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${l} coords = getOutputCoords();
      ${u}
      vec4 outputValue = get${o}(${f});
      ${m}
    }
  `}function $z(r,t){let e=r.name,o=e.charAt(0).toUpperCase()+e.slice(1),n="get"+o+"AtOutCoords",s=t.texShape,i=r.shapeInfo.texShape,a=r.shapeInfo.logicalShape.length,l=t.logicalShape.length;if(!r.shapeInfo.isUniform&&a===l&&r.shapeInfo.flatOffset==null&&b.arraysEqual(i,s))return`
      float ${n}() {
        return sampleTexture(${e}, resultUV);
      }
    `;let c=It(l),u=yv(r.shapeInfo.logicalShape,t.logicalShape),p=l-a,f,m=["x","y","z","w","u","v"];a===0?f="":l<2&&u.length>=1?f="coords = 0;":f=u.map(h=>`coords.${m[h+p]} = 0;`).join(`
`);let d="";return l<2&&a>0?d="coords":d=r.shapeInfo.logicalShape.map((h,g)=>`coords.${m[g+p]}`).join(", "),`
    float ${n}() {
      ${c} coords = getOutputCoords();
      ${f}
      return get${o}(${d});
    }
  `}function It(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function ad(r,t,e){let{newShape:o,keptDims:n}=b.squeezeShape(t),s=t.length,i=r&&s===3&&t[0]===1,a=i?t.slice(1):o,l=!r&&s>1&&!b.arraysEqual(t,e)&&o.length<s||i;return{useSqueezeShape:l,uniformShape:l?a:t,keptDims:n}}function Jl(r,t){let e=JSON.parse(JSON.stringify(r));return e.shapeInfo.logicalShape=t,e}function Ql(r,t){return t.map(e=>r[e]).join(", ")}function Sv(r,t,e,o){let n=e.map((u,p)=>{let f={logicalShape:u.shape,texShape:u.isUniform?null:u.texData.texShape,isUniform:u.isUniform,isPacked:u.isUniform?!1:u.texData.isPacked,flatOffset:null};return u.texData!=null&&u.texData.slice!=null&&u.texData.slice.flatOffset>0&&(f.flatOffset=u.texData.slice.flatOffset),{name:t.variableNames[p],shapeInfo:f}}),s=n.map(u=>u.shapeInfo),i={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},a=Cv(n,i,t),l=tv(r.gl,a),c=r.createProgram(l);return O().get("ENGINE_COMPILE_ONLY")?{program:t,fragmentShader:l,source:a,webGLProgram:c,inShapeInfos:s,outShapeInfo:i,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(r.buildVao(c),Object.assign({program:t,fragmentShader:l,source:a,webGLProgram:c,inShapeInfos:s,outShapeInfo:i},my(r,t,c)))}function my(r,t,e){let o=[],n=[],s,i,a,l=null,c=null;c=r.getUniformLocation(e,"NAN",!1),O().getNumber("WEBGL_VERSION")===1&&(l=r.getUniformLocation(e,"INFINITY",!1));let u=!1;for(let p of t.variableNames){let f={name:p,uniform:r.getUniformLocation(e,p,u),offset:r.getUniformLocation(e,`offset${p}`,u)};t.enableShapeUniforms&&(f.shape=r.getUniformLocation(e,`${p}Shape`,u),f.texShape=r.getUniformLocation(e,`${p}TexShape`,u)),o.push(f)}if(t.enableShapeUniforms&&(s=r.getUniformLocation(e,"outShape",u),a=r.getUniformLocation(e,"outShapeStrides",u),i=r.getUniformLocation(e,"outTexShape",u)),t.customUniforms)for(let p of t.customUniforms)n.push(r.getUniformLocation(e,p.name,u));return{variablesLocations:o,customUniformLocations:n,infLoc:l,nanLoc:c,outShapeLocation:s,outShapeStridesLocation:a,outTexShapeLocation:i}}function vv(r,t){if(r.length!==t.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${t.length} inputs`);r.forEach((e,o)=>{let n=e.logicalShape,s=t[o],i=s.shape;if(!b.arraysEqual(n,i))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${i} must match`);if(e.isUniform&&s.isUniform)return;let a=e.texShape,l=s.isUniform?null:s.texData.texShape;if(!b.arraysEqual(a,l))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${a} and ${l} must match`)})}function kv(r,t,e,o,n){t.program.enableShapeUniforms||(vv(t.inShapeInfos,e),vv([t.outShapeInfo],[o]));let s=o.texData.texture,i=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,i[0],i[1]):r.setOutputMatrixTexture(s.texture,i[0],i[1]),r.setProgram(t.webGLProgram),r.bindVertexArray(t.webGLProgram.vao),O().getNumber("WEBGL_VERSION")===1&&t.infLoc!==null&&r.gl.uniform1f(t.infLoc,1/0),t.nanLoc!==null&&r.gl.uniform1f(t.nanLoc,NaN);for(let l=0;l<e.length;++l){let c=e[l],{uniform:u,offset:p,shape:f,texShape:m}=t.variablesLocations[l];if(f){let{uniformShape:d}=ad(t.program.packedInputs,c.shape,c.texData.texShape);switch(d.length){case 1:r.gl.uniform1iv(f,new Int32Array(d));break;case 2:r.gl.uniform2iv(f,new Int32Array(d));break;case 3:r.gl.uniform3iv(f,new Int32Array(d));break;case 4:r.gl.uniform4iv(f,new Int32Array(d));break;default:break}}if(m&&r.gl.uniform2i(m,c.texData.texShape[0],c.texData.texShape[1]),u!=null){if(c.isUniform){if(b.sizeFromShape(c.shape)<2)r.gl.uniform1f(u,c.uniformValues[0]);else{let d=c.uniformValues;d instanceof Float32Array||(d=new Float32Array(d)),r.gl.uniform1fv(u,d)}continue}c.texData.slice!=null&&p!=null&&r.gl.uniform1i(p,c.texData.slice.flatOffset),r.setInputMatrixTexture(c.texData.texture.texture,u,l)}}let a=t.outShapeLocation;if(a)switch(o.shape.length){case 1:r.gl.uniform1iv(a,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(a,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(a,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(a,new Int32Array(o.shape));break;default:break}if(t.outShapeStridesLocation){let l=b.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(t.outShapeStridesLocation,new Int32Array(l));break;case 3:r.gl.uniform2iv(t.outShapeStridesLocation,new Int32Array(l));break;case 4:r.gl.uniform3iv(t.outShapeStridesLocation,new Int32Array(l));break;default:break}}if(t.outTexShapeLocation&&r.gl.uniform2i(t.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),t.program.customUniforms&&n)for(let l=0;l<t.program.customUniforms.length;++l){let c=t.program.customUniforms[l],u=t.customUniformLocations[l],p=n[l];if(c.type==="float")r.gl.uniform1fv(u,p);else if(c.type==="vec2")r.gl.uniform2fv(u,p);else if(c.type==="vec3")r.gl.uniform3fv(u,p);else if(c.type==="vec4")r.gl.uniform4fv(u,p);else if(c.type==="int")r.gl.uniform1iv(u,p);else if(c.type==="ivec2")r.gl.uniform2iv(u,p);else if(c.type==="ivec3")r.gl.uniform3iv(u,p);else if(c.type==="ivec4")r.gl.uniform4iv(u,p);else throw Error(`uniform type ${c.type} is not supported yet.`)}r.executeProgram()}function Tv(r,t,e){let o="";t.concat(e).forEach(i=>{let a=i.texData!=null&&i.texData.slice!=null&&i.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!i.isUniform){let l=i.texData.texShape,{useSqueezeShape:c,uniformShape:u,keptDims:p}=ad(r.packedInputs,i.shape,l),f="",m="",d="";if(u.length===1&&r.packedInputs){let I=[Math.ceil(l[0]/2),Math.ceil(l[1]/2)];f=`${I[0]>1}_${I[1]>1}`}else if(u.length===2&&!r.packedInputs)m=`${u[0]>1}_${u[1]>1}`;else if(u.length>2&&!r.packedInputs){let I=b.computeStrides(u);d=`${I[0]===l[1]}_${I[I.length-1]===l[1]}`}let h=i.shape.length,g=u.length===2&&b.arraysEqual(i.shape,l),x=b.sizeFromShape(i.shape)===1,y=v.getBroadcastDims(i.shape,e.shape),w=!r.packedInputs&&h===e.shape.length&&b.arraysEqual(l,e.texData.texShape),C=r.packedInputs||u.length>2?"":`${l[0]>1}_${l[1]>1}`;o+=`${h}_${w}_${c?p:""}_${u.length}_${x}_${y}_${g}_${f}_${m}_${d}_${C}_${a}`}else{let l=i.isUniform?"uniform":i.texData.texShape;o+=`${i.shape}_${l}_${a}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${O().getNumber("WEBGL_VERSION")}`,s}function Vt(r){return O().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var ld=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Us.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=se();this.outputShape=t,this.enableShapeUniforms=Vt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?ia(["r","c","d"],t):yo(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${e.output} = result;
      }
    `}};var cd=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Us.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let e=se();this.outputShape=t,this.enableShapeUniforms=Vt(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?ia(["r","c","d"],t):yo(["r","c","d"],t)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${e.output} = result;
      }
    `}};var ud=class{constructor(t){this.variableNames=["A"],this.outTexUsage=Ke.DOWNLOAD;let e=se();this.outputShape=t,this.userCode=`
      ${id}

      void main() {
        float x = getAAtOutCoords();
        ${e.output} = encode_float(x);
      }
    `}};var pd=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=Ke.DOWNLOAD;let e=se();this.outputShape=t,this.userCode=`
      ${id}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${e.output} = encode_float(x);
      }
    `}};var Dz={R:0,G:1,B:2,A:3},_u=class{constructor(t,e=!1,o="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=se();this.outputShape=t,this.enableShapeUniforms=Vt(this.outputShape.length);let s="result";e&&(s="floor(result * 255. + 0.5)");let i="";for(let a=0;a<o.length;a++){let l=o[a];i+=`
          if(offset == ${a}) {
            result = values[${Dz[l]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?jl():ql(t)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${o.length});

        flatIndex = idiv(flatIndex, ${o.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${n.texture2D}(A, uv);
          ${i}
        }
        ${n.output} = vec4(${s}, 0., 0., 0.);
      }
    `}};var fd=class{constructor(t,e=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=se();this.outputShape=t,this.enableShapeUniforms=Vt(this.outputShape.length);let n="",s="result";e&&(s="floor(result * 255. + 0.5)");for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let l=i*2+a;n+=`
          localCoords = coords;
          if(localCoords[2] + ${a} < ${this.enableShapeUniforms?"outShape[2]":`${t[2]}`}) {
          localCoords[2] += ${a};
          if (localCoords[1] + ${i} < ${this.enableShapeUniforms?"outShape[1]":`${t[1]}`}) {
            localCoords[1] += ${i};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${l}] = values[0];
            } else if (offset == 1) {
              result[${l}] = values[1];
            } else if (offset == 2) {
              result[${l}] = values[2];
            } else {
              result[${l}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?jl():ql(t)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}};function Nv(r){let t=se(),e=`${t.version}
    precision highp float;
    ${t.attribute} vec3 clipSpacePos;
    ${t.attribute} vec2 uv;
    ${t.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return QI(r,e)}function Ev(r){let t=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return ov(r,t)}function $v(r){let t=new Uint16Array([0,1,2,2,1,3]);return nv(r,t)}function Ou(r,t,e,o,n,s){iv(t,e);let i=sv(r),a=r.TEXTURE_2D;return lt(r,()=>r.bindTexture(a,i)),lt(r,()=>r.texParameteri(a,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),lt(r,()=>r.texParameteri(a,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),lt(r,()=>r.texParameteri(a,r.TEXTURE_MIN_FILTER,r.NEAREST)),lt(r,()=>r.texParameteri(a,r.TEXTURE_MAG_FILTER,r.NEAREST)),O().getNumber("WEBGL_VERSION")===1?lt(r,()=>r.texImage2D(a,0,o,t,e,0,n,s,null)):lt(r,()=>r.texStorage2D(a,1,o,t,e)),lt(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:i,texShape:[e,t]}}function dy(r){return r.internalFormatFloat}function Av(r,t,e,o){let[n,s]=na(t,e);return Ou(r,n,s,dy(o),o.textureFormatFloat,r.FLOAT)}function hy(r){return r.internalFormatHalfFloat}function Rv(r,t,e,o){let[n,s]=na(t,e);return Ou(r,n,s,hy(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function gy(r){return r.downloadTextureFormat}function Dv(r,t,e,o){let[n,s]=na(t,e);return Ou(r,n,s,gy(o),r.RGBA,r.UNSIGNED_BYTE)}function xy(r){return r.internalFormatPackedFloat}function Fv(r,t,e,o){let[n,s]=Uo(t,e);return Ou(r,n,s,xy(o),r.RGBA,r.FLOAT)}function by(r){return r.internalFormatPackedHalfFloat}function _v(r,t,e,o){let[n,s]=Uo(t,e);return Ou(r,n,s,by(o),r.RGBA,o.textureTypeHalfFloat)}function Ov(r,t,e){return lt(r,()=>r.bindBuffer(r.ARRAY_BUFFER,e)),uy(r,t,"clipSpacePos",e,3,20,0)&&uy(r,t,"uv",e,2,20,12)}function Mv(r,t,e,o,n,s){lt(r,()=>r.bindTexture(r.TEXTURE_2D,t));let i,a,l;n instanceof Uint8Array?(i=new Uint8Array(e*o*4),a=r.UNSIGNED_BYTE,l=r.RGBA):(i=new Float32Array(e*o*4),a=r.FLOAT,l=s.internalFormatPackedFloat),i.set(n),O().getNumber("WEBGL_VERSION")===2?lt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e,o,r.RGBA,a,i)):lt(r,()=>r.texImage2D(r.TEXTURE_2D,0,l,e,o,0,r.RGBA,a,i)),lt(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function Lv(r,t,e){lt(r,()=>r.bindTexture(r.TEXTURE_2D,t)),e.data instanceof Uint8Array?O().getNumber("WEBGL_VERSION")===2?lt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,e.width,e.height,r.RGBA,r.UNSIGNED_BYTE,e.data)):lt(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,e.width,e.height,0,r.RGBA,r.UNSIGNED_BYTE,e.data)):O().getNumber("WEBGL_VERSION")===2?lt(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,e)):lt(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)),lt(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function Pv(r,t,e,o){let n=r.createBuffer();lt(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let a=4*4*t*e;return lt(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,a,r.STREAM_READ)),lt(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,0)),lt(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function zv(r,t,e){let o=r,n=new Float32Array(e);return o.bindBuffer(o.PIXEL_PACK_BUFFER,t),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function Bv(r,t,e,o){let[n,s]=na(t,e),i=4,a=new Uint8Array(YI(t*e,i));return lt(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,a)),new Float32Array(a.buffer)}function Vv(r,t,e,o,n,s,i,a){let l=r,c=new Float32Array(ZI(s,i));return l.bindBuffer(l.PIXEL_PACK_BUFFER,t),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,c),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),c}function Gv(r,t,e){let o=new Float32Array(t*e*4);return lt(r,()=>r.readPixels(0,0,e,t,r.RGBA,r.FLOAT,o)),o}var tc=class{constructor(t){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let e=O().getNumber("WEBGL_VERSION");if(t!=null?(this.gl=t,XI(e,t)):this.gl=kr(e),t=this.gl,O().getNumber("WEBGL_VERSION")===2){let s=t;this.createVertexArray=()=>lt(s,()=>s.createVertexArray()),this.bindVertexArray=i=>lt(s,()=>s.bindVertexArray(i)),this.deleteVertexArray=i=>lt(s,()=>s.deleteVertexArray(i)),this.getVertexArray=()=>lt(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(t!=null){let s=t.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>lt(t,()=>s.createVertexArrayOES()),this.bindVertexArray=i=>lt(t,()=>s.bindVertexArrayOES(i)),this.deleteVertexArray=i=>lt(t,()=>s.deleteVertexArrayOES(i)),this.getVertexArray=()=>lt(t,()=>t.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),O().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",i="OES_texture_half_float";if(this.textureFloatExtension=Ru(this.gl,s),Or(this.gl,i))this.textureHalfFloatExtension=Ru(this.gl,i);else if(O().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),Or(this.gl,n))this.colorBufferHalfFloatExtension=Ru(this.gl,n);else if(O().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",Or(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(Or(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=Ev(this.gl),this.indexBuffer=$v(this.gl),this.framebuffer=av(this.gl),this.textureConfig=Au(this.gl,this.textureHalfFloatExtension)}get debug(){return O().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let t=this.gl;lt(t,()=>t.finish()),lt(t,()=>t.bindFramebuffer(t.FRAMEBUFFER,null)),lt(t,()=>t.deleteFramebuffer(this.framebuffer)),lt(t,()=>t.bindBuffer(t.ARRAY_BUFFER,null)),lt(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,null)),lt(t,()=>t.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(t,e){return this.throwIfDisposed(),Av(this.gl,t,e,this.textureConfig)}createFloat16MatrixTexture(t,e){return this.throwIfDisposed(),Rv(this.gl,t,e,this.textureConfig)}createUnsignedBytesMatrixTexture(t,e){return this.throwIfDisposed(),Dv(this.gl,t,e,this.textureConfig)}uploadPixelDataToTexture(t,e){this.throwIfDisposed(),Lv(this.gl,t,e)}uploadDenseMatrixToTexture(t,e,o,n){this.throwIfDisposed(),Mv(this.gl,t,e,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(t,e){return this.throwIfDisposed(),_v(this.gl,t,e,this.textureConfig)}createPackedMatrixTexture(t,e){return this.throwIfDisposed(),Fv(this.gl,t,e,this.textureConfig)}deleteMatrixTexture(t){this.throwIfDisposed(),this.outputTexture===t&&(py(this.gl,this.framebuffer),this.outputTexture=null),lt(this.gl,()=>this.gl.deleteTexture(t))}downloadByteEncodedFloatMatrixFromOutputTexture(t,e,o){return this.downloadMatrixDriver(t,()=>Bv(this.gl,e,o,this.textureConfig))}downloadPackedMatrixFromBuffer(t,e,o,n,s,i){return Vv(this.gl,t,e,o,n,s,i,this.textureConfig)}downloadFloat32MatrixFromBuffer(t,e){return zv(this.gl,t,e)}createBufferFromTexture(t,e,o){this.bindTextureToFrameBuffer(t);let n=Pv(this.gl,e,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let t=this.createFence(this.gl);return this.pollFence(t)}createFence(t){let e,o;if(O().getBool("WEBGL_FENCE_API_ENABLED")){let n=t,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);t.flush(),o=()=>{let i=n.clientWaitSync(s,0,0);return i===n.ALREADY_SIGNALED||i===n.CONDITION_SATISFIED},e=s}else O().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(e=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(e,O().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:e,isFencePassed:o}}downloadMatrixFromPackedTexture(t,e,o){return this.downloadMatrixDriver(t,()=>Gv(this.gl,e,o))}createProgram(t){this.throwIfDisposed();let e=this.gl;this.vertexShader==null&&(this.vertexShader=Nv(e));let o=ev(e);lt(e,()=>e.attachShader(o,this.vertexShader)),lt(e,()=>e.attachShader(o,t)),rv(e,o);let n=Object.assign(o,{vao:this.createVertexArray()});return this.debug&&od(e,n),n}buildVao(t){this.setProgram(t),this.bindVertexArray(t.vao);let e=this.gl;lt(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),Ov(e,t,this.vertexBuffer)}deleteProgram(t){this.throwIfDisposed(),t===this.program&&(this.program=null),t!=null&&(lt(this.gl,()=>this.gl.deleteProgram(t)),this.deleteVertexArray(t.vao))}setProgram(t){this.throwIfDisposed(),this.program=t,this.program!=null&&this.debug&&od(this.gl,this.program),lt(this.gl,()=>this.gl.useProgram(t))}getUniformLocation(t,e,o=!0){return this.throwIfDisposed(),o?lv(this.gl,t,e):cv(this.gl,t,e)}getAttributeLocation(t,e){return this.throwIfDisposed(),lt(this.gl,()=>this.gl.getAttribLocation(t,e))}getUniformLocationNoThrow(t,e){return this.throwIfDisposed(),this.gl.getUniformLocation(t,e)}setInputMatrixTexture(t,e,o){this.throwIfDisposed(),this.throwIfNoProgram(),uv(this.gl,t,e,o)}setOutputMatrixTexture(t,e,o){this.setOutputMatrixTextureDriver(t,o,e)}setOutputPackedMatrixTexture(t,e,o){this.throwIfDisposed();let[n,s]=Uo(e,o);this.setOutputMatrixTextureDriver(t,n,s)}setOutputMatrixWriteRegion(t,e,o,n){this.setOutputMatrixWriteRegionDriver(o,t,n,e)}setOutputPackedMatrixWriteRegion(t,e,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&od(this.gl,this.program),Du(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let t=this.gl;if(this.debug){let e=this.getVertexArray();console.assert(e===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}lt(t,()=>t.drawElements(t.TRIANGLES,6,t.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),lt(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=Ru(this.gl,O().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(O().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let t=this.getQueryTimerExtensionWebGL1(),e=t.createQueryEXT();return t.beginQueryEXT(t.TIME_ELAPSED_EXT,e),e}endQuery(){if(O().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let e=this.gl,o=this.getQueryTimerExtensionWebGL2();e.endQuery(o.TIME_ELAPSED_EXT);return}let t=this.getQueryTimerExtensionWebGL1();t.endQueryEXT(t.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(t){return await b.repeatedTry(()=>this.disposed||this.isQueryAvailable(t,O().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(t,O().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(t,e){if(e===0)return null;if(e===2){let o=this.gl;return o.getQueryParameter(t,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(t,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(t,e){if(e===0)return!0;if(e===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(t,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(t,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(t){return new Promise(e=>{this.addItemToPoll(()=>t.isFencePassed(),()=>e())})}pollItems(){let t=_z(this.itemsToPoll.map(e=>e.isDoneFn));for(let e=0;e<=t;++e){let{resolveFn:o}=this.itemsToPoll[e];o()}this.itemsToPoll=this.itemsToPoll.slice(t+1)}addItemToPoll(t,e){if(this.itemsToPoll.push({isDoneFn:t,resolveFn:e}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in O().platform&&(o=O().platform.setTimeoutCustom.bind(O().platform)),b.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(t){this.throwIfDisposed(),nd(this.gl,t,this.framebuffer),this.debug&&Du(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(nd(this.gl,this.outputTexture,this.framebuffer),this.debug&&Du(this.gl)):py(this.gl,this.framebuffer)}downloadMatrixDriver(t,e){this.bindTextureToFrameBuffer(t);let o=e();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(t,e,o){this.throwIfDisposed();let n=this.gl;nd(n,t,this.framebuffer),this.debug&&Du(n),this.outputTexture=t,lt(n,()=>n.viewport(0,0,e,o)),lt(n,()=>n.scissor(0,0,e,o))}setOutputMatrixWriteRegionDriver(t,e,o,n){this.throwIfDisposed(),lt(this.gl,()=>this.gl.scissor(t,e,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function _z(r){let t=0;for(;t<r.length&&r[t]();++t);return t-1}var Xy={};zr(Xy,{addImpl:()=>wy,bincountImpl:()=>oc,bincountReduceImpl:()=>md,bitwiseAndImpl:()=>Iy,castImpl:()=>Cy,ceilImpl:()=>vy,concatImpl:()=>dd,equalImpl:()=>Sy,expImpl:()=>Ty,expm1Impl:()=>Ey,floorDivImpl:()=>Ay,floorImpl:()=>$y,gatherNdImpl:()=>hd,gatherV2Impl:()=>gd,greaterEqualImpl:()=>Dy,greaterImpl:()=>Ry,lessEqualImpl:()=>_y,lessImpl:()=>Fy,linSpaceImpl:()=>xd,logImpl:()=>Oy,maxImpl:()=>bd,maximumImpl:()=>My,minimumImpl:()=>Ly,multiplyImpl:()=>Mu,negImpl:()=>Py,notEqualImpl:()=>zy,prodImpl:()=>By,raggedGatherImpl:()=>yd,raggedRangeImpl:()=>Cd,raggedTensorToTensorImpl:()=>wd,rangeImpl:()=>Id,rsqrtImpl:()=>Gy,scatterImpl:()=>Co,sigmoidImpl:()=>yS,simpleAbsImpl:()=>yy,sliceImpl:()=>Uy,sparseFillEmptyRowsImpl:()=>vd,sparseReshapeImpl:()=>Sd,sparseSegmentReductionImpl:()=>sc,sqrtImpl:()=>IS,squaredDifferenceImpl:()=>Hy,staticRegexReplaceImpl:()=>Ky,stridedSliceImpl:()=>kd,stringNGramsImpl:()=>Td,stringSplitImpl:()=>Nd,stringToHashBucketFastImpl:()=>Ed,subImpl:()=>jy,tileImpl:()=>$d,topKImpl:()=>Ad,transposeImpl:()=>nc,uniqueImpl:()=>Rd});function q(r,t){Array.isArray(r)||(r=[r]),r.forEach(e=>{e!=null&&b.assert(e.dtype!=="complex64",()=>`${t} does not support complex64 tensors in the CPU backend.`)})}function yy(r){let t=new Float32Array(r.length);for(let e=0;e<r.length;++e)t[e]=Math.abs(r[e]);return t}var Oz=r=>{let{x:t}=r.inputs,e=r.backend;q(t,"abs");let o=new Float32Array(b.sizeFromShape(t.shape)),n=e.data.get(t.dataId).values;return o=yy(n),e.makeOutput(o,t.shape,t.dtype)},Wv={kernelName:"Abs",backendName:"cpu",kernelFunc:Oz};function Et(r){return(t,e,o,n,s)=>{let i=v.assertAndGetBroadcastShape(t,e),a=i.length,l=b.computeStrides(i),c=b.sizeFromShape(i),u=b.getTypedArrayFromDType(s,c),p=t.length,f=e.length,m=b.computeStrides(t),d=b.computeStrides(e),h=v.getBroadcastDims(t,i),g=v.getBroadcastDims(e,i);if(h.length+g.length===0)for(let x=0;x<u.length;++x)u[x]=r(o[x%o.length],n[x%n.length]);else for(let x=0;x<u.length;++x){let y=b.indexToLoc(x,a,l),w=y.slice(-p);h.forEach(E=>w[E]=0);let C=b.locToIndex(w,p,m),I=y.slice(-f);g.forEach(E=>I[E]=0);let S=b.locToIndex(I,f,d);u[x]=r(o[C],n[S])}return[u,i]}}function Ee(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,a=e.makeTensorInfo(o.shape,"complex64"),l=e.data.get(a.dataId);return l.complexTensorInfos={real:e.makeTensorInfo(o.shape,"float32",s),imag:e.makeTensorInfo(n.shape,"float32",i)},a}var Uv={kernelName:_a,backendName:"cpu",kernelFunc:Ee};function ec(r,t,e="float32"){if(e==="complex64"){let n=ec(r,t,"float32"),s=ec(r,t,"float32");return Ee({inputs:{real:n,imag:s},backend:r})}let o=b.makeZerosTypedArray(b.sizeFromShape(t),e);return r.makeTensorInfo(t,e,o)}function qe(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var Hv={kernelName:Do,backendName:"cpu",kernelFunc:qe};function Jr(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.real,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var Kv={kernelName:nl,backendName:"cpu",kernelFunc:Jr};function Cy(r,t,e,o){if(o==="int32"){let n=Int32Array.from(r);return[t,"int32",n]}if(o==="bool"){let n=b.toTypedArray([0],e),[s,i]=Et((a,l)=>a!==l?1:0)(t,[],r,n,"bool");return[i,"bool",s]}throw new Error(`Error in Cast: failed to cast ${e} to ${o}`)}function Qr(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return qe({inputs:{x:n},backend:e});let u=ec(e,n.shape,n.dtype),p=Qr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),f=Ee({inputs:{real:p,imag:u},backend:e});return e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),f}if(n.dtype==="complex64"){let u=Jr({inputs:{input:n},backend:e}),p=Qr({inputs:{x:u},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(u),p}if(!b.hasEncodingLoss(n.dtype,s)){let u=qe({inputs:{x:n},backend:e});return{dataId:u.dataId,shape:u.shape,dtype:s}}let i=e.data.get(n.dataId).values,[a,l,c]=Cy(i,n.shape,n.dtype,s);return e.makeTensorInfo(a,l,c)}var qv={kernelName:Ro,backendName:"cpu",kernelFunc:Qr};function Dt(r,t,e,o){return e==null?({inputs:n,backend:s})=>{let{a:i,b:a}=n,l=s;q([i,a],r);let c=l.data.get(i.dataId).values,u=l.data.get(a.dataId).values,p=i.dtype==="string"?v.fromUint8ToStringArray(c):c,f=i.dtype==="string"?v.fromUint8ToStringArray(u):u,m=o||i.dtype,[d,h]=t(i.shape,a.shape,p,f,m);return l.makeTensorInfo(h,m,d)}:({inputs:n,backend:s})=>{let{a:i,b:a}=n,l=s;if(i.dtype==="complex64"||a.dtype==="complex64"){let c=Qr({inputs:{x:i},backend:l,attrs:{dtype:"complex64"}}),u=l.data.get(c.dataId),p=u.complexTensorInfos.real,f=u.complexTensorInfos.imag,m=l.data.get(p.dataId).values,d=l.data.get(f.dataId).values,h=Qr({inputs:{x:a},backend:l,attrs:{dtype:"complex64"}}),g=l.data.get(h.dataId),x=g.complexTensorInfos.real,y=g.complexTensorInfos.imag,w=l.data.get(x.dataId).values,C=l.data.get(y.dataId).values,[I,S,E]=e(i.shape,a.shape,m,d,w,C),A=l.makeTensorInfo(E,"float32",I),D=l.makeTensorInfo(E,"float32",S),_=Ee({inputs:{real:A,imag:D},backend:l});return l.disposeIntermediateTensorInfo(c),l.disposeIntermediateTensorInfo(h),l.disposeIntermediateTensorInfo(A),l.disposeIntermediateTensorInfo(D),_}else{let c=l.data.get(i.dataId).values,u=l.data.get(a.dataId).values,p=o||i.dtype,[f,m]=t(i.shape,a.shape,c,u,p);return l.makeTensorInfo(m,p,f)}}}function rc(r){return(t,e,o,n,s,i)=>{let a=v.assertAndGetBroadcastShape(t,e),l=b.sizeFromShape(a),c=a.length,u=b.computeStrides(a),p=b.getTypedArrayFromDType("float32",l),f=b.getTypedArrayFromDType("float32",l),m=v.getBroadcastDims(t,a),d=v.getBroadcastDims(e,a),h=v.mergeRealAndImagArrays(o,n),g=v.mergeRealAndImagArrays(s,i),x=t.length,y=b.computeStrides(t),w=e.length,C=b.computeStrides(e);if(m.length+d.length===0)for(let I=0;I<p.length;I++){let S=I%h.length,E=I%g.length,A=r(h[S*2],h[S*2+1],g[E*2],g[E*2+1]);p[I]=A.real,f[I]=A.imag}else for(let I=0;I<p.length;I++){let S=b.indexToLoc(I,c,u),E=S.slice(-x);m.forEach(z=>E[z]=0);let A=b.locToIndex(E,x,y),D=S.slice(-w);d.forEach(z=>D[z]=0);let _=b.locToIndex(D,w,C),P=r(h[A*2],h[A*2+1],g[_*2],g[_*2+1]);p[I]=P.real,f[I]=P.imag}return[p,f,a]}}var wy=Et(((r,t)=>r+t)),Mz=rc(((r,t,e,o)=>({real:r+e,imag:t+o}))),Ko=Dt("Add",wy,Mz),jv={kernelName:"Add",backendName:"cpu",kernelFunc:Ko};function oc(r,t,e,o,n){let s=b.sizeFromShape(o),i=b.makeZerosTypedArray(n,e);for(let a=0;a<r.length;a++){let l=r[a];if(l<0)throw new Error("Input x must be non-negative!");l>=n||(s>0?i[l]+=t[a]:i[l]+=1)}return i}function md(r,t,e,o=!1){let n=r.shape[0],s=r.shape[1],i=pt([n,e],t.dtype);for(let a=0;a<n;a++)for(let l=0;l<s;l++){let c=r.get(a,l);if(c<0)throw new Error("Input x must be non-negative!");c>=e||(o?i.set(1,a,c):t.size>0?i.set(i.get(a,c)+t.get(a,l),a,c):i.set(i.get(a,c)+1,a,c))}return i}var Iy=Et(((r,t)=>r&t)),Lz=Dt(jc,Iy),Xv={kernelName:jc,backendName:"cpu",kernelFunc:Lz};function De(r){return(t,e,o)=>{let n=b.getArrayFromDType(e,t.length);for(let s=0;s<t.length;++s)n[s]=r(t[s],o);return n}}function xt(r,t,e){let o=De(t);return dr(r,o,e)}function dr(r,t,e){return({inputs:o,attrs:n,backend:s})=>{let{x:i}=o;q(i,r);let a=s,l=a.data.get(i.dataId).values,c;if(i.dtype==="string"){if(!Array.isArray(l))throw new Error("String tensor's value was not an instance of Array");c=v.fromUint8ToStringArray(l)}else c=l;let u=e||i.dtype,p=t(c,u,n);return a.makeTensorInfo(i.shape,u,p)}}var vy=De(r=>Math.ceil(r)),Pz=dr(xi,vy),Yv={kernelName:xi,backendName:"cpu",kernelFunc:Pz};function dd(r,t,e,o){let n=b.getArrayFromDType(e,b.sizeFromShape(t));if(o&&e!=="string"){let s=0;r.forEach(i=>{let a=b.sizeFromShape(i.shape);n.set(i.vals,s),s+=a})}else{let s=0;r.forEach(i=>{let a=e==="string"?v.fromUint8ToStringArray(i.vals):i.vals,l=0;for(let c=0;c<i.shape[0];++c){let u=c*t[1]+s;for(let p=0;p<i.shape[1];++p)n[u+p]=a[l++]}s+=i.shape[1]})}return n}var Sy=Et((r,t)=>r===t?1:0),ky=Dt(bi,Sy,null,"bool"),Zv={kernelName:bi,backendName:"cpu",kernelFunc:ky};var Ty=De(r=>Math.exp(r)),Ny=dr("Exp",Ty,"float32"),Jv={kernelName:"Exp",backendName:"cpu",kernelFunc:Ny};var Ey=De(r=>Math.expm1(r)),zz=dr(yi,Ey),Qv={kernelName:yi,backendName:"cpu",kernelFunc:zz};var $y=De(r=>Math.floor(r)),Bz=dr(sn,$y),tS={kernelName:sn,backendName:"cpu",kernelFunc:Bz};var Ay=Et((r,t)=>Math.floor(r/t)),Vz=Dt(an,Ay,null,"int32"),eS={kernelName:an,backendName:"cpu",kernelFunc:Vz};function hd(r,t,e,o,n,s,i,a,l){let c=pt([o,s],e);for(let u=0;u<o;u++){let p=[],f=0;for(let m=0;m<n;m++){let d=r[u*n+m];f+=d*i[m],p.push(d)}if(f<0||f>=l/s)throw new Error(`Invalid indices: ${p} does not index into ${a}`);for(let m=0;m<s;m++)c.values[u*s+m]=t.get(...t.indexToLoc(f*s+m))}return c}function gd(r,t,e){let o=pt(e,r.dtype);for(let n=0;n<o.size;++n){let i=o.indexToLoc(n).slice(),a=i[0],l=i[2],c=t.locToIndex([a,l]);i[2]=t.values[c];let u=r.locToIndex(i);0<=u&&u<r.values.length&&(o.values[n]=r.values[u])}return o}var Ry=Et((r,t)=>r>t?1:0),Gz=Dt(Ci,Ry,null,"bool"),rS={kernelName:Ci,backendName:"cpu",kernelFunc:Gz};var Dy=Et((r,t)=>r>=t?1:0),Wz=Dt(ln,Dy,null,"bool"),oS={kernelName:ln,backendName:"cpu",kernelFunc:Wz};var Fy=Et((r,t)=>r<t?1:0),Uz=Dt(Si,Fy,null,"bool"),nS={kernelName:Si,backendName:"cpu",kernelFunc:Uz};var _y=Et((r,t)=>r<=t?1:0),Hz=Dt(ki,_y,null,"bool"),sS={kernelName:ki,backendName:"cpu",kernelFunc:Hz};function xd(r,t,e){let o=(t-r)/(e-1),n=b.makeZerosTypedArray(e,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var Oy=De(r=>Math.log(r)),Kz=dr("Log",Oy),iS={kernelName:"Log",backendName:"cpu",kernelFunc:Kz};function bd(r,t,e,o){let n=b.getTypedArrayFromDType(o,b.sizeFromShape(e));for(let s=0;s<n.length;++s){let i=s*t,a=r[i];for(let l=0;l<t;++l){let c=r[i+l];(Number.isNaN(c)||c>a)&&(a=c)}n[s]=a}return n}var My=Et(((r,t)=>Math.max(r,t))),qz=Dt(un,My),aS={kernelName:un,backendName:"cpu",kernelFunc:qz};var Ly=Et(((r,t)=>Math.min(r,t))),jz=Dt(pn,Ly),lS={kernelName:pn,backendName:"cpu",kernelFunc:jz};var Mu=Et(((r,t)=>r*t)),Xz=rc(((r,t,e,o)=>({real:r*e-t*o,imag:r*o+t*e}))),la=Dt(fn,Mu,Xz),cS={kernelName:fn,backendName:"cpu",kernelFunc:la};function Py(r,t,e){let o=b.createScalarValue(-1,e);return Mu([],t,o,r,e)}function Yz(r){let{inputs:t,backend:e}=r,{x:o}=t;q(o,"neg");let n=e.data.get(o.dataId).values,[s,i]=Py(n,o.shape,o.dtype);return e.makeTensorInfo(i,o.dtype,s)}var uS={kernelName:"Neg",backendName:"cpu",kernelFunc:Yz};var zy=Et(((r,t)=>r!==t?1:0)),Zz=Dt(Ei,zy,null,"bool"),pS={kernelName:Ei,backendName:"cpu",kernelFunc:Zz};function nc(r,t,e,o,n){let s=t.length,i=b.sizeFromShape(t),a=b.computeStrides(t),l=b.computeStrides(n),c=b.getTypedArrayFromDType(e,b.sizeFromShape(n));for(let u=0;u<i;++u){let p=b.indexToLoc(u,s,a),f=new Array(p.length);for(let d=0;d<f.length;d++)f[d]=p[o[d]];let m=b.locToIndex(f,s,l);c[m]=r[u]}return c}function ie(r){let{inputs:t,attrs:e,backend:o}=r,{x:n}=t,{perm:s}=e;q(n,"transpose");let i=n.shape.length,a=new Array(i);for(let p=0;p<a.length;p++)a[p]=n.shape[s[p]];let l=o.data.get(n.dataId).values,c=nc(l,n.shape,n.dtype,s,a);return{dataId:o.write(c,a,n.dtype),shape:a,dtype:n.dtype}}var fS={kernelName:_o,backendName:"cpu",kernelFunc:ie};function By(r,t,e,o){let[n,s]=v.computeOutAndReduceShapes(r,o),i=Ce(t,"int32"),a=b.makeZerosTypedArray(b.sizeFromShape(n),i),l=b.sizeFromShape(s);for(let c=0;c<a.length;++c){let u=c*l,p=1;for(let f=0;f<l;++f)p*=e[u+f];a[c]=p}return{outVals:a,outShape:n,outDtype:i}}function Jz(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;q(n,"prod");let a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=v.getAxesPermutation(l,a),u=l,p=n,f=[];c!=null&&(p=ie({inputs:{x:n},backend:e,attrs:{perm:c}}),f.push(p),u=v.getInnerMostAxes(u.length,a));let m=e.data.get(p.dataId).values,{outVals:d,outShape:h,outDtype:g}=By(p.shape,p.dtype,m,u),x=h;return i&&(x=v.expandShapeToKeepDim(h,l)),f.forEach(y=>e.disposeIntermediateTensorInfo(y)),e.makeTensorInfo(x,g,d)}var mS={kernelName:rl,backendName:"cpu",kernelFunc:Jz};function Qz(r,t,e){r.forEach((o,n)=>{if(o<0||o>=e){let s=b.indexToLoc(n,t.length,b.computeStrides(t)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${e})`)}})}function t3(r,t){for(let e=0;e<r.length;++e){let o=r[e],n=e===r.length-1?t:r[e+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function e3(r,t,e,o){let n=[],s=0,i=t.length-1+e.length,a=new Array(i).fill(null).map(()=>[0]);t3(e,o);let l=1;for(let c=0;c<t.length-1;++c){l*=t[c];let u=t[c+1];for(let p=1;p<l+1;++p)a[c].push(p*u)}for(let c=0;c<r.length;++c){let u=r[c],p=r[c]+1;for(let f=0;f<e.length;++f){let m=e[f],d=f+t.length-1;if(d>=0){let h=a[d],g=h[h.length-1]-m[u];for(let x=u;x<p;++x)a[d].push(m[x+1]+g)}u=m[u],p=m[p]}p!==u&&(n.push([u,p]),s+=p-u)}return{outSplits:a,valueSlices:n,numValues:s}}function r3(r){let t=[];for(let e=0;e<r.length;++e){let o=r[e].length,n=b.getArrayFromDType("int32",o);t.push(n),r[e].forEach((s,i)=>n[i]=s)}return t}function dS(r,t){let e=r.slice(0,t);for(;e.length<t;)e.push(1);for(let o=t;o<r.length;o++)e[t-1]*=r[o];return e}function o3(r,t,e,o,n,s){let i=dS(t,2)[1],a=dS(s,2)[1],l=0;for(let c of e)for(let u=c[0];u<c[1];++u){for(let p=0;p<o;++p)n[l*a+p]=r[u*i+p];++l}}function n3(r,t,e,o,n){let s=t.slice();s[0]=n;let i=b.getArrayFromDType(e,b.sizeFromShape(s)),a=r.length,l=a===0?0:a/t[0];return o3(r,t,o,l,i,s),[i,s]}function yd(r,t,e,o,n,s,i,a){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(t[0].length===0)throw new Error("Split tensors must not be scalars");let l=t[0][0]-1;if(Qz(s,i,l),o.length===0)throw new Error("params.rank must be nonzero");let c=o[0],{outSplits:u,valueSlices:p,numValues:f}=e3(s,i,r,c),m=r3(u),d=n3(e,o,n,p,f);return[m,d[0],d[1]]}var hS=2147483647;function Cd(r,t,e,o,n,s,i){if(t.length>1)throw new Error("starts must be a scalar or vector");if(n.length>1)throw new Error("limits must be a scalar or vector");if(i.length>1)throw new Error("deltas must be a scalar or vector");let a=t.length===0,l=n.length===0,c=i.length===0,u=[];a||u.push(t[0]),l||u.push(n[0]),c||u.push(i[0]);for(let g=1;g<u.length;++g)if(u[g]!==u[g-1])throw new Error("starts, limits, and deltas must have the same shape");let p=u.length===0?1:u[0],f=b.getArrayFromDType("int32",p+1);f[0]=0;for(let g=0;g<p;++g){let x=a?r[0]:r[g],y=l?o[0]:o[g],w=c?s[0]:s[g];if(w===0)throw new Error("Requires delta != 0");let C;if(w>0&&y<x||w<0&&y>x)C=0;else if(C=Math.ceil(Math.abs((y-x)/w)),C>hS)throw new Error(`Requires ((limit - start) / delta) <= ${hS}`);f[g+1]=f[g]+C}let m=f[p],d=b.getArrayFromDType(e,m),h=0;for(let g=0;g<p;++g){let x=f[g+1]-f[g],y=a?r[0]:r[g],w=c?s[0]:s[g];for(let C=0;C<x;++C)d[h++]=y,y+=w}return[f,d]}var to=v.RowPartitionType,Vy=class r{constructor(t,e,o,n,s,i,a,l,c,u){this.shape=t,this.shapeShape=e,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=i,this.defaultValueShape=a,this.rowPartitionValues=l,this.rowPartitionValuesShapes=c,this.rowPartitionTypes=v.getRowPartitionTypesHelper(u),this.raggedRank=v.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(t){return this.rowPartitionTypes[0]===to.FIRST_DIM_SIZE?this.rowPartitionTypes[t+1]:this.rowPartitionTypes[t]}getRowPartitionTensor(t){return this.rowPartitionTypes[0]===to.FIRST_DIM_SIZE?this.rowPartitionValues[t+1]:this.rowPartitionValues[t]}getMaxWidth(t){let e=this.getRowPartitionTensor(t-1);switch(this.getRowPartitionTypeByDimension(t-1)){case to.VALUE_ROWIDS:return r.getMaxWidthValueRowID(e);case to.ROW_SPLITS:return r.getMaxWidthRowSplit(e);default:throw new Error(`Cannot handle partition type ${to[this.getRowPartitionTypeByDimension(t-1)]}`)}}static getMaxWidthRowSplit(t){let e=t.length;if(e===0||e===1)return 0;let o=0;for(let n=0;n<e-1;++n){let s=t[n+1]-t[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(t){let e=t.length;if(e===0)return 0;let o=0,n=t[0],s=0;for(let i=1;i<e;++i){let a=t[i];a!==n&&(n=a,s=Math.max(i-o,s),o=i)}return Math.max(e-o,s)}tensorShapeFromTensor(t,e,o=!0){if(e.length===0){if(t[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return xS(t,o)}calculateOutputSize(t){let e=this.valuesShape,o=this.defaultValueShape;v.validateDefaultValueShape(o,e);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),i=v.combineRaggedTensorToTensorShapes(this.raggedRank,n,e);i[0]<0&&(i[0]=t);for(let a=1;a<=this.raggedRank;++a)i[a]<0&&(i[a]=this.getMaxWidth(a));return i}calculateFirstParentOutputIndex(t,e,o){let n=Math.min(t,o),s=[],i=0;for(let a=0;a<n;++a,i+=e)s.push(i);for(let a=n;a<t;++a)s.push(-1);return b.assert(s.length===t,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(t,e,o,n){let s=t.length,i=[];for(let a=0;a<s-1;++a){let l=t[a+1]-t[a],c=Math.min(n,l),u=e[a];u===-1&&(c=0);for(let p=0;p<c;++p)i.push(u),u+=o;for(let p=0;p<l-c;++p)i.push(-1)}if(s>0&&i.length!==t[s-1])throw new Error("Invalid row split size.");return i}calculateOutputIndexValueRowID(t,e,o,n){let s=t.length,i=[];if(s===0)return[];let a=0,l=t[0];if(l>=e.length)throw new Error(`Got currentValueRowId=${l}, which is not less than ${e.length}`);let c=e[l];i.push(c);for(let u=1;u<s;++u){let p=t[u];if(p===l)c>=0&&(++a,a<n?c+=o:c=-1);else{if(a=0,l=p,p>=e.length)throw new Error(`Got nextValueRowId=${p} which is not less than ${e.length}`);c=e[p]}i.push(c)}if(i.length!==t.length)throw new Error("Invalid row ids.");return i}calculateOutputIndex(t,e,o,n){let s=this.getRowPartitionTensor(t),i=this.getRowPartitionTypeByDimension(t);switch(i){case to.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,e,o,n);case to.ROW_SPLITS:if(s.length-1>e.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${e.length}`);return this.calculateOutputIndexRowSplit(s,e,o,n);default:throw new Error(`Unsupported partition type: ${to[i]}`)}}getFirstDimensionSize(){let t=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let e=this.rowPartitionTypes[0];switch(e){case to.FIRST_DIM_SIZE:return t[0];case to.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case to.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${to[e]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let e=this.getFirstDimensionSize(),o=this.calculateOutputSize(e),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let l=n.length-2;l>=0;--l)n[l]=n[l+1]*o[l+1];let s=xS(o,!1),i=b.getArrayFromDType(this.valuesDType,b.sizeFromShape(s));if(n[0]*o[0]>0){let l=this.calculateFirstParentOutputIndex(e,n[0],o[0]);for(let c=1;c<=this.raggedRank;++c)l=this.calculateOutputIndex(c-1,l,n[c],o[c]);this.setOutput(this.raggedRank,l,i,s)}return[s,i]}setOutput(t,e,o,n){if(o.length===0)return;let s=this.values,i=o,a=n.slice();a=a.slice(t+1);let l=b.sizeFromShape(a),c=e.length,u=this.defaultValue;if(u.length!==l&&u.length!==1){let d=this.defaultValueShape;L(()=>{let h=M(u,d);u=Ui(h,a).dataSync()})}let p=0,f=0,m=0;for(let d=0;d<=c;++d){let h=d<c?e[d]:-1;if(h===m){++m;continue}if(f<m){let g=s.subarray(p*l),x=i.subarray(f*l),y=(m-f)*l;gS(x,g,y)}if(d>=c){let g=o.length;h=Math.floor(g/l)}if(h>m)if(this.defaultValue.length===1)i.subarray(m*l,h*l).fill(this.defaultValue[0]),m=h;else for(;h>m;){let g=i.slice(m*l);gS(g,u,l),++m}h<0?(p=d+1,f=m):(p=d,f=m,m=f+1)}}};function gS(r,t,e){for(let o=0;o<e;o++)r[o]=t[o]}function xS(r,t){let e=[];for(let o of r){if(o<0){if(!t)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}e.push(o)}return e}function wd(r,t,e,o,n,s,i,a,l,c){return new Vy(r,t,e,o,n,s,i,a,l,c).compute()}function Id(r,t,e,o){let n=r===t,s=r<t&&e<0,i=t<r&&e>1;if(n||s||i)return b.makeZerosTypedArray(0,o);let a=Math.abs(Math.ceil((t-r)/e)),l=b.makeZerosTypedArray(a,o);t<r&&e===1&&(e=-1),l[0]=r;for(let c=1;c<l.length;c++)l[c]=l[c-1]+e;return l}var Gy=De(r=>1/Math.sqrt(r)),s3=dr(gn,Gy),bS={kernelName:gn,backendName:"cpu",kernelFunc:s3};function Co(r,t,e,o,n,s,i,a,l,c){let u=[o/n,n],p=r.values,f=t.values;if(o===0)return pt(e,t.dtype);let m=l instanceof zt?l:pt(u,t.dtype);typeof l=="string"||typeof l=="number"?m.values.fill(l):typeof l=="boolean"&&m.values.fill(+l);for(let d=0;d<s;d++){let h=[],g=0;for(let x=0;x<i;x++){let y=p[d*i+x];h.push(y),g+=y*a[x]}if(g<0||g>=o/n)throw new Error(`Invalid indices: ${h} does not index into ${e}`);for(let x=0;x<n;x++)c?m.values[g*n+x]+=f[d*n+x]:m.values[g*n+x]=t.rank===0?f[0]:f[d*n+x]}return m}var yS=De(r=>1/(1+Math.exp(-r))),Wy=xt(yn,r=>1/(1+Math.exp(-r))),CS={kernelName:yn,backendName:"cpu",kernelFunc:Wy};function Uy(r,t,e,o,n){let s=Ae.isSliceContinous(o,t,e),i=b.sizeFromShape(e),a=b.computeStrides(o);if(s){let p=Ae.computeFlatOffset(t,a);return n==="string"?r.slice(p,p+i):r.subarray(p,p+i)}let l=n==="string"?v.fromUint8ToStringArray(r):r,c=pt(o,n,l),u=pt(e,n);for(let p=0;p<u.size;++p){let f=u.indexToLoc(p),m=f.map((d,h)=>d+t[h]);u.set(c.get(...m),...f)}return n==="string"?v.fromStringArrayToUint8(u.values):u.values}function eo(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:i}=o;q(n,"slice");let[a,l]=Ae.parseSliceParams(n,s,i);Ae.assertParamsValid(n,a,l);let c=e.data.get(n.dataId).values,u=Uy(c,a,l,n.shape,n.dtype);return e.makeTensorInfo(l,n.dtype,u)}var wS={kernelName:ks,backendName:"cpu",kernelFunc:eo};function vd(r,t,e,o,n,s,i){let a=t[0],l=s[0],c=new Array(l),u=new Array(a),p=t[1];if(l===0){if(a!==0)throw new Error(v.getSparseFillEmptyRowsIndicesDenseShapeMismatch(a));let g=b.getArrayFromDType(e,0),x=b.getArrayFromDType(n,0);return[g,[0,p],x,c,u]}let f=!0,m=0,d=new Array(l).fill(0);for(let g=0;g<a;++g){let x=r[g*p];if(x<0)throw new Error(v.getSparseFillEmptyRowsNegativeIndexErrorMessage(g,x));if(x>=l)throw new Error(v.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(g,x,l));++d[x],f=f&&x>=m,m=x}let h=!0;for(let g=0;g<l;++g){let x=d[g]===0;c[g]=x,h=h&&!x,d[g]=Math.max(d[g],1),g>0&&(d[g]+=d[g-1])}if(h&&f){let g=r,x=o;for(let y=0;y<a;++y)u[y]=y;return[g,[a,p],x,c,u]}else{let g=d[l-1],x=b.getArrayFromDType(e,g*p),y=b.getArrayFromDType(n,g),w=new Array(l).fill(0);for(let C=0;C<a;++C){let I=r[C*p],S=w[I],E=(I===0?0:d[I-1])+S;w[I]++;for(let A=0;A<p;++A)x[E*p+A]=r[C*p+A];y[E]=o[C],u[C]=E}for(let C=0;C<l;++C)if(w[C]===0){let S=C===0?0:d[C-1];x[S*p+0]=C;for(let E=1;E<p;++E)x[S*p+E]=0;y[S]=i}return[x,[g,p],y,c,u]}}function Sd(r,t,e,o,n){let s=b.sizeFromShape(o),i=t[0],a=n.length,l=[],c=1,u=-1;for(let g=0;g<a;++g){let x=n[g];if(x===-1){if(u!==-1)throw new Error(v.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(u,g));u=g,l.push(1)}else{if(x<0)throw new Error(v.getSparseReshapeNegativeOutputDimErrorMessage(g,x));c*=x,l.push(x)}}if(u!==-1){if(c<=0)throw new Error(v.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let g=Math.trunc(s/c);if(c*g!==s)throw new Error(v.getSparseReshapeInputOutputMultipleErrorMessage(o,l));l[u]=g}if(b.sizeFromShape(l)!==s)throw new Error(v.getSparseReshapeInputOutputMismatchErrorMessage(o,l));let f=o.length,m=[];if(f>0){m[f-1]=1;for(let g=f-2;g>=0;--g)m[g]=m[g+1]*o[g+1]}let d=[];if(a>0){d[a-1]=1;for(let g=a-2;g>=0;--g)d[g]=d[g+1]*l[g+1]}let h=b.getArrayFromDType(e,i*a);for(let g=0;g<i;++g){let x=0;for(let y=0;y<f;++y)x+=r[g*f+y]*m[y];for(let y=0;y<a;++y)h[g*a+y]=Math.trunc(x/d[y]),x%=d[y]}return[h,[i,a],l]}function sc(r,t,e,o,n,s=!1,i=0){let a=o.length,l=[t[0],r.length/t[0]],c=l[1],p=a>0?n[a-1]+1:0;if(p<0)throw new Error(v.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let f=t.slice();f[0]=p;let m=f.reduce((w,C)=>w*C,1),d=b.getArrayFromDType(e,m);if(a===0)return p>0&&d.fill(i),[d,f];if(p<=0)throw new Error(v.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let h=0,g=1,x=0,y=n[h];for(;;){let w=0;if(g<a){if(w=n[g],y===w){++g;continue}if(y>=w)throw new Error(v.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(y<0||y>=p)throw new Error(v.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(y,p));y>x&&d.fill(i,x*c,y*c);for(let C=h;C<g;++C){let I=o[C];if(I<0||I>=l[0])throw new Error(v.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(C,o[C],l[0]));for(let S=0;S<c;S++)d[y*c+S]+=r[I*c+S]}if(s)for(let C=0;C<c;C++)d[y*c+C]/=g-h;if(h=g,++g,x=y+1,y=w,g>a)break}return x<p&&d.fill(i,x*c,p*c),[d,f]}var IS=De(r=>Math.sqrt(r)),i3=xt(wn,r=>Math.sqrt(r)),vS={kernelName:wn,backendName:"cpu",kernelFunc:i3};var Hy=Et(((r,t)=>{let e=r-t;return e*e})),a3=Dt(Ri,Hy),SS={kernelName:Ri,backendName:"cpu",kernelFunc:a3};var Ky=De((r,t)=>{let{pattern:e,replaceGlobal:o,rewrite:n}=t;return r.replace(new RegExp(e,o?"g":""),n)}),l3=dr(Qc,Ky),kS={kernelName:Qc,backendName:"cpu",kernelFunc:l3};function kd(r,t,e,o){let n=pt(r,t.dtype);for(let s=0;s<n.size;s++){let i=n.indexToLoc(s),a=new Array(i.length);for(let l=0;l<a.length;l++)a[l]=i[l]*e[l]+o[l];n.set(t.get(...a),...i)}return n}var qy=class{constructor(t,e,o,n,s,i){this.separator=b.encodeString(t),this.nGramWidths=e,this.leftPad=b.encodeString(o),this.rightPad=b.encodeString(n),this.padWidth=s,this.preserveShort=i}getPadWidth(t){return Math.min(this.padWidth<0?t-1:this.padWidth,t-1)}getNumNGrams(t,e){let o=this.getPadWidth(e);return Math.max(0,t+2*o-e+1)}createNGrams(t,e,o,n,s,i){for(let a=0;a<s;++a){let l=this.getPadWidth(i),c=Math.max(0,l-a),u=Math.max(0,l-(s-(a+1))),p=i-(c+u),f=e+(c>0?0:a-l),m=0;m+=c*this.leftPad.length;for(let y=0;y<p;++y)m+=t[f+y].length;m+=u*this.rightPad.length;let d=c+u+p-1;m+=d*this.separator.length,o[n+a]=new Uint8Array(m);let h=o[n+a],g=0,x=y=>y.forEach(w=>h[g++]=w);for(let y=0;y<c;++y)x(this.leftPad),x(this.separator);for(let y=0;y<p-1;++y)x(t[f+y]),x(this.separator);if(p>0){x(t[f+p-1]);for(let y=0;y<u;++y)x(this.separator),x(this.rightPad)}else{for(let y=0;y<u-1;++y)x(this.rightPad),x(this.separator);x(this.rightPad)}}}compute(t,e){let o=t.length,n=e.length;if(n>0){let l=e[0];if(l!==0)throw new Error(`First split value must be 0, got ${l}`);for(let c=1;c<n;++c){let u=e[c]>=l;if(u=u&&e[c]<=o,!u)throw new Error(`Invalid split value ${e[c]}, must be in [${l}, ${o}]`);l=e[c]}if(l!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${l}`)}let s=n-1,i=b.getArrayFromDType("int32",n);if(o===0||n===0){let l=new Array(o);for(let c=0;c<=s;++c)i[c]=0;return[l,i]}i[0]=0;for(let l=1;l<=s;++l){let c=e[l]-e[l-1],u=0;this.nGramWidths.forEach(p=>{u+=this.getNumNGrams(c,p)}),this.preserveShort&&c>0&&u===0&&(u=1),i[l]=i[l-1]+u}let a=new Array(i[s]);for(let l=0;l<s;++l){let c=e[l],u=i[l];if(this.nGramWidths.forEach(p=>{let f=e[l+1]-e[l],m=this.getNumNGrams(f,p);this.createNGrams(t,c,a,u,m,p),u+=m}),this.preserveShort&&u===i[l]){let p=e[l+1]-e[l];if(p===0)continue;let f=p+2*this.padWidth;this.createNGrams(t,c,a,u,1,f)}}return[a,i]}};function Td(r,t,e,o,n,s,i,a){return new qy(e,o,n,s,i,a).compute(r,t)}function c3(r,t,e,o){if(!r.length)return;if(t.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(t.length===1){let s=t[0],i=r.indexOf(s);for(;i!==-1;){let a=r.subarray(0,i);(!e||a.length!==0)&&o.push(a),r=r.subarray(i+1),i=r.indexOf(s)}(!e||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||t.indexOf(r[s])!==-1){let i=r.subarray(n,s);(!e||i.length!==0)&&o.push(i),n=s+1}}function Nd(r,t,e){let o=r.length,n=[],s=0,i=0,a=new Array(o);for(let f=0;f<o;++f){let m=n.length;c3(r[f],t,e,n);let d=n.length-m;a[f]=d,s+=d,i=Math.max(i,d)}let l=b.getArrayFromDType("int32",s*2),c=new Array(s),u=[o,i],p=0;for(let f=0;f<o;++f)for(let m=0;m<a[f];++m)l[p*2]=f,l[p*2+1]=m,c[p]=n[p],++p;return[l,c,u]}function Ed(r,t){let e=b.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)e[o]=b.fingerPrint64(r[o]).modulo(t).getLowBitsUnsigned();return e}var jy=Et(((r,t)=>r-t)),u3=rc(((r,t,e,o)=>({real:r-e,imag:t-o}))),Lu=Dt("Sub",jy,u3),TS={kernelName:"Sub",backendName:"cpu",kernelFunc:Lu};function $d(r,t){let e=new Array(r.rank);for(let n=0;n<e.length;n++)e[n]=r.shape[n]*t[n];let o=pt(e,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),i=new Array(r.rank);for(let l=0;l<i.length;l++)i[l]=s[l]%r.shape[l];let a=r.locToIndex(i);o.values[n]=r.values[a]}return o}var Pu=(r,t)=>{let e=t.value-r.value;return e===0?r.index-t.index:e};function NS(r,t,e=0,o=r.length-1){for(;o>e;){if(o-e>600){let a=o-e+1,l=t-e+1,c=Math.log(a),u=.5*Math.exp(2*c/3),p=.5*Math.sqrt(c*u*(a-u)/a)*Math.sign(l-a/2),f=Math.max(e,Math.floor(t-l*u/a+p)),m=Math.min(o,Math.floor(t+(a-l)*u/a+p));NS(r,t,f,m)}let n=r[t],s=e,i=o;for(b.swap(r,e,t),Pu(r[o],n)>0&&b.swap(r,e,o);s<i;){for(b.swap(r,s,i),s++,i--;Pu(r[s],n)<0;)s=s+1;for(;Pu(r[i],n)>0;)i=i-1}Pu(r[e],n)===0?b.swap(r,e,i):(i=i+1,b.swap(r,i,o)),i<=t&&(e=i+1),t<=i&&(o=i-1)}}function Ad(r,t,e,o,n){let s=t[t.length-1],[i,a]=[r.length/s,s],l=b.getTypedArrayFromDType(e,i*o),c=b.getTypedArrayFromDType("int32",i*o);for(let p=0;p<i;p++){let f=p*a,m=r.subarray(f,f+a),d=new Array(m.length);m.forEach((y,w)=>d[w]={value:y,index:w}),o<d.length&&(NS(d,o),d=d.slice(0,o)),n&&d.sort(Pu);let h=p*o,g=l.subarray(h,h+o),x=c.subarray(h,h+o);for(let y=0;y<o;y++)g[y]=d[y].value,x[y]=d[y].index}let u=t.slice();return u[u.length-1]=o,[pt(u,e,l),pt(u,"int32",c)]}function Rd(r,t,e,o){let n=b.parseAxisParam(t,e)[0],s=[1,e[0],1];for(let d=0;d<n;d++)s[0]*=e[d];s[1]=e[n];for(let d=n+1;d<e.length;d++)s[2]*=e[d];let i=new Map,a=new Int32Array(e[n]),l=new zt(s,o,r),c=[],u=s[0]===1&&s[2]===1;for(let d=0;d<e[n];d++){let h;if(u)h=r[d].toString();else{let x=[];for(let y=0;y<s[0];y++)for(let w=0;w<s[2];w++)x.push(l.get(y,d,w));h=x.join(",")}let g=i.get(h);if(g!=null)a[d]=g;else{let x=i.size;i.set(h,x),a[d]=x,c.push(d)}}let p=s.slice();p[1]=i.size;let f=new zt(p,o);c.forEach((d,h)=>{for(let g=0;g<s[0];g++)for(let x=0;x<s[2];x++)f.set(l.get(g,d,x),g,h,x)});let m=e.slice();return m[n]=p[1],{outputValues:f.values,outputShape:m,indices:a}}var{addImpl:ES,bincountImpl:Dd,bincountReduceImpl:$S,bitwiseAndImpl:AS,castImpl:RS,ceilImpl:DS,concatImpl:FS,equalImpl:_S,expImpl:OS,expm1Impl:MS,floorImpl:LS,gatherNdImpl:PS,gatherV2Impl:zS,greaterImpl:BS,greaterEqualImpl:VS,lessImpl:GS,lessEqualImpl:WS,linSpaceImpl:US,logImpl:HS,maxImpl:KS,maximumImpl:qS,minimumImpl:jS,multiplyImpl:XS,negImpl:YS,notEqualImpl:ZS,prodImpl:JS,raggedGatherImpl:QS,raggedRangeImpl:tk,raggedTensorToTensorImpl:ek,rangeImpl:rk,rsqrtImpl:ok,scatterImpl:nk,sigmoidImpl:sk,simpleAbsImpl:Fd,sliceImpl:ik,sparseFillEmptyRowsImpl:ak,sparseReshapeImpl:lk,sparseSegmentReductionImpl:_d,sqrtImpl:ck,staticRegexReplaceImpl:uk,stridedSliceImpl:pk,stringNGramsImpl:fk,stringSplitImpl:mk,stringToHashBucketFastImpl:dk,subImpl:hk,tileImpl:gk,topKImpl:xk,transposeImpl:ca,uniqueImpl:bk}=Xy;function Yy(r,t){return["x","y","z","w","u","v"].slice(0,t).map(e=>`${r}.${e}`)}function de(r,t){return t===1?[r]:Yy(r,t)}function yk(r,t){if(r===1)return"rc";let e="";for(let o=0;o<r;o++)e+=t[o],o<r-1&&(e+=",");return e}var Od=class{constructor(t){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.enableShapeUniforms=Vt(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let e=de("rc",this.rank),o=It(this.rank),n=this.getOutOfBoundsCondition(e),s=this.getSetup(e),i=this.getOutput(e);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${i}));
          }
        }
      `}}getSourceCoordsArr(t){let e=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let i=2;i<this.rank;i++)s=`${t[t.length-1-i]},`+s;e.push(s)}return e}getOutOfBoundsCondition(t){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let e="";for(let o=this.rank-2;o<this.rank;o++)e+=`${t[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(e+="||");return e}getSetup(t){if(this.rank===1)return"";let e=t.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${e[0]};
      int c = ${e[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(t){let e=this.getSourceCoordsArr(t);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${e[0]}),
            cEdge ? 0. : getA(${e[1]}),
            rEdge ? 0. : getA(${e[2]}),
            rEdge || cEdge ? 0. : getA(${e[3]})`}};var ic=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=t,this.enableShapeUniforms=Vt(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${p3(e,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?jl():ql(t)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":t[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":t[2]};

        ${o}

        setOutput(result);
      }
    `}};function p3(r,t){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${t?bv(["r","c","d"],"inputShape"):yo(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var Md=class{constructor(t){this.gpgpu=t,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(t,e,o){let n=wk(e,o),s=Ik(t,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let i=Ck(t,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=i,this.log();let l=this.freeTextures[s].pop();return this.usedTextures[s].push(l),l}let a;return n===Le.PACKED_2X2_FLOAT32?a=this.gpgpu.createPackedMatrixTexture(t[0],t[1]):n===Le.PACKED_2X2_FLOAT16?a=this.gpgpu.createFloat16PackedMatrixTexture(t[0],t[1]):n===Le.UNPACKED_FLOAT32?a=this.gpgpu.createFloat32MatrixTexture(t[0],t[1]):n===Le.UNPACKED_FLOAT16?a=this.gpgpu.createFloat16MatrixTexture(t[0],t[1]):n===Le.PACKED_4X1_UNSIGNED_BYTE&&(a=this.gpgpu.createUnsignedBytesMatrixTexture(t[0],t[1])),this.usedTextures[s].push(a),this.numUsedTextures++,this._numBytesAllocated+=i,this.log(),a}releaseTexture(t,e,o,n){if(this.freeTextures==null)return;let s=wk(o,n),i=Ik(e,s,n);i in this.freeTextures||(this.freeTextures[i]=[]);let a=Ck(e,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),l=O().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");l!==-1&&this._numBytesAllocated>l?(this.gpgpu.deleteMatrixTexture(t.texture),this._numBytesAllocated-=a):(this.freeTextures[i].push(t),this.numFreeTextures++,this._numBytesFree+=a),this.numUsedTextures--;let c=this.usedTextures[i],u=c&&c.indexOf(t);if(u==null||u<0)throw new Error("Cannot release a texture that was never provided by this texture manager");c[u]=c[c.length-1],c.pop(),this.log()}log(){if(!this.logEnabled)return;let t=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${t})`);let e=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*e)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let t in this.freeTextures)this.freeTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});for(let t in this.usedTextures)this.usedTextures[t].forEach(e=>{this.gpgpu.deleteMatrixTexture(e.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function f3(r,t){let e=r;if(t===e.R32F)return 4;if(t===e.R16F)return 2;if(t===e.RGBA32F)return 16;if(t===r.RGBA)return 16;if(t===e.RGBA16F)return 8;if(t===e.RGBA8)return 4;throw new Error(`Unknown internal format ${t}`)}function Ck(r,t,e,o,n){let s=m3(t,o),i;if(n){let[l,c]=Uo(r[0],r[1]);i=l*c}else{let[l,c]=na(r[0],r[1]);i=l*c}let a=f3(e,s);return i*a}function m3(r,t){switch(r){case Le.PACKED_2X2_FLOAT32:return xy(t);case Le.PACKED_2X2_FLOAT16:return by(t);case Le.UNPACKED_FLOAT32:return dy(t);case Le.UNPACKED_FLOAT16:return hy(t);case Le.PACKED_4X1_UNSIGNED_BYTE:return gy(t);default:throw new Error(`Unknown physical texture type ${r}`)}}function d3(r){return O().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?Le.PACKED_2X2_FLOAT32:Le.UNPACKED_FLOAT32:r?Le.PACKED_2X2_FLOAT16:Le.UNPACKED_FLOAT16}function wk(r,t){if(r===Ke.UPLOAD)return Le.PACKED_2X2_FLOAT32;if(r===Ke.RENDER||r==null)return d3(t);if(r===Ke.DOWNLOAD||r===Ke.PIXELS)return Le.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function Ik(r,t,e){return`${r[0]}_${r[1]}_${t}_${e}`}var Pe=class{constructor(t,e){this.variableNames=["A"],this.outputShape=t,this.enableShapeUniforms=Vt(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${e}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},ke="if (isnan(x)) return x;",vk="return x;",Zy="return abs(x);";var Sk="return (x >= 0.0) ? x : (exp(x) - 1.0);",kk=ke+`
  return (x < 0.0) ? 0.0 : x;
`,Tk=ke+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,qo="return x;",Nk="return 1.0 / (1.0 + exp(-1.0 * x));";var $k="return x;",Ak=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,Rk=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Dk=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,Fk="return 1.0 / (1.0 + exp(-1.0 * x));",hr=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.enableShapeUniforms=Vt(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${e}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var Ld=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=t,this.enableShapeUniforms=Vt(this.outputShape.length);let e=t.length,o=de("rc",e),n=It(e),s=yk(e,o),i=o.slice(-2),a=e<=1?"rc":`vec2(${i.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${a}));
      }
    `}};var g3=He.whereImpl,x3=1e-7,b3=1e-4,Pd={};function y3(r){return r in Pd||(Pd[r]={}),Pd[r]}var C3=O().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),w3=600;function I3(){return O().global.screen==null?1024:O().global.screen.height*O().global.screen.width*window.devicePixelRatio*w3/1024/1024}var zu=class r extends en{nextDataId(){return r.nextDataId++}constructor(t){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!O().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let e;if(t!=null){if(t instanceof tc)e=t;else{let o=kr(O().getNumber("WEBGL_VERSION"),t);e=new tc(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=kr(O().getNumber("WEBGL_VERSION"));e=new tc(o),this.binaryCache=y3(O().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=e,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new Md(this.gpgpu),this.numMBBeforeWarning=I3(),this.texData=new ni(this,Wr())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(t,e,o,n,s,i){let a=this.makeTensorInfo(e,o),l=this.texData.get(a.dataId);l.isPacked=!1,l.texture={texture:t,texShape:[n,s]},l.texShape=[n,s];let c=Fu(e),u=new _u(c,!1,i),p=this.runWebGLProgram(u,[a],o,[[n,s]]);return p.shape=e,l.texture=null,this.disposeIntermediateTensorInfo(a),p.dataId}write(t,e,o){if((O().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||O().getBool("DEBUG"))&&this.checkNumericalProblems(t),o==="complex64"&&t!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:e,dtype:o,values:t,usage:Ke.UPLOAD,refCount:1}),n}refCount(t){return this.texData.has(t)?this.texData.get(t).refCount:0}incRef(t){let e=this.texData.get(t);e.refCount++}decRef(t){if(this.texData.has(t)){let e=this.texData.get(t);e.refCount--}}move(t,e,o,n,s){if(O().getBool("DEBUG")&&this.checkNumericalProblems(e),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(t,{shape:o,dtype:n,values:e,usage:Ke.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}readSync(t){let e=this.texData.get(t),{values:o,dtype:n,complexTensorInfos:s,slice:i,shape:a,isPacked:l}=e;if(i!=null){let f;l?f=new hr(a,qo):f=new Pe(a,qo);let m=this.runWebGLProgram(f,[{dataId:t,shape:a,dtype:n}],n),d=this.readSync(m.dataId);return this.disposeIntermediateTensorInfo(m),d}if(o!=null)return this.convertAndCacheOnCPU(t);if(n==="string")return o;let c=this.activeTimers!=null,u;c&&(u=b.now());let p;if(n==="complex64"){let f=this.readSync(s.real.dataId),m=this.readSync(s.imag.dataId);p=v.mergeRealAndImagArrays(f,m)}else p=this.getValuesFromTexture(t);return c&&(this.downloadWaitMs+=b.now()-u),this.convertAndCacheOnCPU(t,p)}async read(t){if(this.pendingRead.has(t)){let d=this.pendingRead.get(t);return new Promise(h=>d.push(h))}let e=this.texData.get(t),{values:o,shape:n,slice:s,dtype:i,complexTensorInfos:a,isPacked:l}=e;if(s!=null){let d;l?d=new hr(n,qo):d=new Pe(n,qo);let h=this.runWebGLProgram(d,[{dataId:t,shape:n,dtype:i}],i),g=this.read(h.dataId);return this.disposeIntermediateTensorInfo(h),g}if(o!=null)return this.convertAndCacheOnCPU(t);if(O().getBool("DEBUG")&&!O().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&O().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let c=null,u;if(i!=="complex64"&&O().get("WEBGL_BUFFER_SUPPORTED")){u=this.decode(t);let d=this.texData.get(u.dataId);c=this.gpgpu.createBufferFromTexture(d.texture.texture,...$u(n))}this.pendingRead.set(t,[]),i!=="complex64"&&await this.gpgpu.createAndWaitForFence();let p;if(i==="complex64"){let d=await Promise.all([this.read(a.real.dataId),this.read(a.imag.dataId)]),h=d[0],g=d[1];p=v.mergeRealAndImagArrays(h,g)}else if(c==null)p=this.getValuesFromTexture(t);else{let d=b.sizeFromShape(n);p=this.gpgpu.downloadFloat32MatrixFromBuffer(c,d)}if(u!=null&&this.disposeIntermediateTensorInfo(u),c!=null){let d=this.gpgpu.gl;lt(d,()=>d.deleteBuffer(c))}let f=this.convertAndCacheOnCPU(t,p),m=this.pendingRead.get(t);return this.pendingRead.delete(t),m.forEach(d=>d(f)),this.pendingDisposal.has(t)&&(this.pendingDisposal.delete(t),this.disposeData(t)&&Wr().removeDataId(t,this),this.pendingDeletes--),f}readToGPU(t,e={}){let o=this.texData.get(t),{values:n,shape:s,slice:i,dtype:a,isPacked:l,texture:c}=o;if(a==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(i!=null){let m;l?m=new hr(s,qo):m=new Pe(s,qo);let d=this.runWebGLProgram(m,[{dataId:t,shape:s,dtype:a}],a),h=this.readToGPU(d,e);return this.disposeIntermediateTensorInfo(d),h}if(c==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let u=this.decode(t,e.customTexShape),p=Wr().makeTensorFromTensorInfo(u),f=this.texData.get(u.dataId);return Object.assign({tensorRef:p},f.texture)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>b.decodeString(n));return pt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return pt(t.shape,t.dtype,e)}checkNumericalProblems(t){if(t!=null)for(let e=0;e<t.length;e++){let o=t[e];if(!JI(o))throw O().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(t){let{shape:e,dtype:o,isPacked:n}=this.texData.get(t),s=b.sizeFromShape(e);if(O().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let f=this.decode(t),m=this.texData.get(f.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(m.texture.texture,...$u(e)).subarray(0,s);return this.disposeIntermediateTensorInfo(f),d}let i=O().getBool("WEBGL_PACK")&&n===!0,a=i?Fu(e):e,l=i?new pd(a):new ud(a),c=this.runWebGLProgram(l,[{shape:a,dtype:o,dataId:t}],"float32"),u=this.texData.get(c.dataId),p=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(u.texture.texture,u.texShape[0],u.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(c),p}timerAvailable(){return O().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(t){let e=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,t();let s=b.flatten(this.activeTimers.map(l=>l.query)).filter(l=>l!=null),i=b.flatten(this.activeTimers.map(l=>l.name)).filter(l=>l!=null);this.activeTimers=e,n&&(this.programTimersStack=null);let a={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(O().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let l=await Promise.all(s);a.kernelMs=b.sum(l),a.getExtraProfileInfo=()=>l.map((c,u)=>({name:i[u],ms:c})).map(c=>`${c.name}: ${c.ms}`).join(", ")}else a.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,a})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return O().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:b.now(),endMs:null}}endTimer(t){return O().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),t):(t.endMs=b.now(),t)}async getQueryTime(t){if(O().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(t);let e=t;return e.endMs-e.startMs}disposeData(t,e=!1){if(this.pendingDisposal.has(t))return!1;if(!this.texData.has(t))return!0;if(e?this.texData.get(t).refCount=0:this.texData.get(t).refCount--,!e&&this.texData.get(t).refCount>0)return!1;if(this.pendingRead.has(t))return this.pendingDisposal.add(t),this.pendingDeletes++,!1;this.releaseGPUData(t);let{complexTensorInfos:o}=this.texData.get(t);return o!=null&&(this.disposeData(o.real.dataId,e),this.disposeData(o.imag.dataId,e)),this.texData.delete(t),!0}releaseGPUData(t){let{texture:e,dtype:o,texShape:n,usage:s,isPacked:i,slice:a}=this.texData.get(t),l=a&&a.origDataId||t,c=this.dataRefCount.get(l);c>1?this.dataRefCount.set(l,c-1):(this.dataRefCount.delete(l),e!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(e,n,s,i)));let u=this.texData.get(t);u.texture=null,u.texShape=null,u.isPacked=!1,u.slice=null}getTexture(t){return this.uploadToGPU(t),this.texData.get(t).texture.texture}getDataInfo(t){return this.texData.get(t)}shouldExecuteOnCPU(t,e=C3){return O().getBool("WEBGL_CPU_FORWARD")&&t.every(o=>this.texData.get(o.dataId).texture==null&&b.sizeFromShape(o.shape)<e)}getGPGPUContext(){return this.gpgpu}where(t){v.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let e=t.dataSync();return g3(t.shape,e)}packedUnaryOp(t,e,o){let n=new hr(t.shape,e),s=this.compileAndRun(n,[t],o);return Wr().makeTensorFromTensorInfo(s)}abs(t){if(this.shouldExecuteOnCPU([t])&&t.dtype!=="complex64"){let n=Fd(this.texData.get(t.dataId).values);return this.makeOutput(t.shape,t.dtype,n)}if(O().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(t,Zy,t.dtype);let e=new Pe(t.shape,Zy),o=this.compileAndRun(e,[t]);return Wr().makeTensorFromTensorInfo(o)}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&b.isString(o[0])){let s=o.map(i=>b.encodeString(i));n=this.write(s,t,e)}else n=this.write(o,t,e);return this.texData.get(n).usage=null,{dataId:n,shape:t,dtype:e}}makeOutput(t,e,o){return Wr().makeTensorFromTensorInfo(this.makeTensorInfo(t,e,o),this)}unpackTensor(t){let e=new Ld(t.shape);return this.runWebGLProgram(e,[t],t.dtype)}packTensor(t){let e=new Od(t.shape);return this.runWebGLProgram(e,[t],t.dtype,null,!0)}packedReshape(t,e){let o=[Hs(t.shape),...Ks(t.shape)],n={dtype:t.dtype,shape:o,dataId:t.dataId},s=[Hs(e),...Ks(e)],i=new ic(s,o),a=!0,l=[o],c=this.runWebGLProgram(i,[n],t.dtype,l,a);return{dataId:c.dataId,shape:e,dtype:c.dtype}}decode(t,e){let o=this.texData.get(t),{isPacked:n,shape:s,dtype:i}=o;if(e!=null){let f=b.sizeFromShape(s),m=e[0]*e[1]*4;b.assert(f<=m,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let a=Fu(s),l;n?l=new cd(a):l=new ld(a);let c=!0,u=[e??$u(a)],p=this.runWebGLProgram(l,[{shape:a,dtype:i,dataId:t}],i,u,c,e);return{dtype:i,shape:s,dataId:p.dataId}}runWebGLProgram(t,e,o,n,s=!1,i){let a=this.makeTensorInfo(t.outputShape,o),l=this.texData.get(a.dataId);if(t.packedOutput&&(l.isPacked=!0),t.outPackingScheme===Us.DENSE){let x=i??$u(t.outputShape);l.texShape=x.map(y=>y*2)}if(t.outTexUsage!=null&&(l.usage=t.outTexUsage),b.sizeFromShape(a.shape)===0)return l.values=b.getTypedArrayFromDType(a.dtype,0),a;let c=[],u=e.map(x=>{if(x.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let y=this.texData.get(x.dataId);if(y.texture==null){if(!t.packedInputs&&b.sizeFromShape(x.shape)<=O().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:x.shape,texData:null,isUniform:!0,uniformValues:y.values};t.packedInputs&&(y.isPacked=!0,y.shape=x.shape)}if(this.uploadToGPU(x.dataId),!!y.isPacked!=!!t.packedInputs)x=y.isPacked?this.unpackTensor(x):this.packTensor(x),c.push(x),y=this.texData.get(x.dataId);else if(y.isPacked&&!sa(y.shape,x.shape)){let w=x,C=x.shape;x.shape=y.shape,x=this.packedReshape(x,C),c.push(x),y=this.texData.get(x.dataId),w.shape=C}return{shape:x.shape,texData:y,isUniform:!1}});this.uploadToGPU(a.dataId);let p={shape:a.shape,texData:l,isUniform:!1},f=Tv(t,u,p),m=this.getAndSaveBinary(f,()=>Sv(this.gpgpu,t,u,p)),d=this.activeTimers!=null,h;d&&(h=this.startTimer()),O().get("ENGINE_COMPILE_ONLY")||kv(this.gpgpu,m,u,p,n),c.forEach(x=>this.disposeIntermediateTensorInfo(x)),d&&(h=this.endTimer(h),this.activeTimers.push({name:t.constructor.name,query:this.getQueryTime(h)}));let g=O().getNumber("WEBGL_FLUSH_THRESHOLD");if(g>0){let x=b.now();x-this.lastGlFlushTime>g&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=x)}if(!O().getBool("WEBGL_LAZILY_UNPACK")&&l.isPacked&&s===!1){let x=this.unpackTensor(a);return this.disposeIntermediateTensorInfo(a),x}return a}compileAndRun(t,e,o,n,s=!1){return o=o||e[0].dtype,this.runWebGLProgram(t,e,o,n,s)}getAndSaveBinary(t,e){return t in this.binaryCache||(this.binaryCache[t]=e()),this.binaryCache[t]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(O().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(e=>{this.gpgpu.deleteProgram(this.binaryCache[e].webGLProgram),delete this.binaryCache[e]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=L(()=>{if(!O().get("WEBGL_RENDER_FLOAT32_ENABLED")){let t=O().getBool("DEBUG");O().set("DEBUG",!1);let e=this.abs(bt(1e-8)).dataSync()[0];if(O().set("DEBUG",t),e>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?x3:b3}uploadToGPU(t){let e=this.texData.get(t),{shape:o,dtype:n,values:s,texture:i,usage:a,isPacked:l}=e;if(i!=null)return;let c=this.activeTimers!=null,u;c&&(u=b.now());let p=e.texShape;if(p==null&&(p=pv(o,l),e.texShape=p),s!=null){let f=Fu(o),m,d=p[1],h=p[0],g=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(l||!g)&&([d,h]=Uo(p[0],p[1])),l?m=new fd(f,g):m=new _u(f,g);let x=g?[h,d]:p,y=this.makeTensorInfo(x,n),w=this.texData.get(y.dataId);g?w.usage=Ke.PIXELS:w.usage=Ke.UPLOAD,w.texShape=x,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(y.dataId),d,h,s);let C=[[h,d]],S=this.runWebGLProgram(m,[y],n,C,!0),E=this.texData.get(S.dataId);e.texShape=E.texShape,e.isPacked=E.isPacked,e.usage=E.usage,O().get("ENGINE_COMPILE_ONLY")?this.disposeData(S.dataId):(e.texture=E.texture,e.values=null,this.texData.delete(S.dataId)),this.disposeIntermediateTensorInfo(y),c&&(this.uploadWaitMs+=b.now()-u)}else{let f=this.acquireTexture(p,a,n,l);e.texture=f}}convertAndCacheOnCPU(t,e){let o=this.texData.get(t),{dtype:n}=o;return e!=null&&(o.values=v3(e,n)),o.values}acquireTexture(t,e,o,n){if(this.numBytesInGPU+=this.computeBytes(t,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(t,e,n)}computeBytes(t,e){return t[0]*t[1]*b.bytesPerElement(e)}checkCompileCompletion(){for(let[,t]of Object.entries(this.binaryCache))this.checkCompletion_(t)}async checkCompileCompletionAsync(){let t=[];if(this.gpgpu.parallelCompilationExtension){for(let[,e]of Object.entries(this.binaryCache))t.push(this.checkCompletionAsync_(e));return Promise.all(t)}else{for(let[,e]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(e),n(!0)}catch(s){throw s}});t.push(o)}return Promise.all(t)}}async checkCompletionAsync_(t){return this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(t):(await Eu(),this.checkCompletionAsync_(t))}checkCompletion_(t){if(this.gpgpu.gl.getProgramParameter(t.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(t.webGLProgram)),this.gpgpu.gl.getShaderParameter(t.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(cy(t.source,this.gpgpu.gl.getShaderInfoLog(t.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let t of Object.values(this.binaryCache)){this.gpgpu.buildVao(t.webGLProgram);let{variablesLocations:e,customUniformLocations:o,infLoc:n,nanLoc:s,outShapeLocation:i,outShapeStridesLocation:a,outTexShapeLocation:l}=my(this.gpgpu,t.program,t.webGLProgram);t.variablesLocations=e,t.customUniformLocations=o,t.infLoc=n,t.nanLoc=s,t.outShapeLocation=i,t.outShapeStridesLocation=a,t.outTexShapeLocation=l}}createTensorFromGPUData(t,e,o){t.channels=t.channels||"RGBA";let{texture:n,height:s,width:i,channels:a}=t,l=Wr().backend;if(!l.gpgpu.gl.isTexture(n))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let c=l.writeTexture(n,e,o,s,i,a);return Wr().makeTensorFromDataId(c,e,o,l)}};zu.nextDataId=0;function v3(r,t){if(t==="float32"||t==="complex64")return r;if(t==="int32"||t==="bool"){let e=t==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<e.length;++o)e[o]=Math.round(r[o]);return e}else throw new Error(`Unknown dtype ${t}`)}Os.isBrowser()&&vm("webgl",()=>new zu,2);var ac=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var gr=class{constructor(t,e,o){this.variableNames=["A","B"],this.outputShape=v.assertAndGetBroadcastShape(e,o),this.enableShapeUniforms=Vt(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${t}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var Nr=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var Tr=class{constructor(t,e,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=v.assertAndGetBroadcastShape(e,o);let s=this.outputShape.length;this.enableShapeUniforms=Vt(s);let i="";if(n)if(s===0||b.sizeFromShape(this.outputShape)===1)i=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(i=`
          ${It(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?i+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:i+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let l=de("coords",s);this.enableShapeUniforms?i+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:i+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${t}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${i}

        setOutput(result);
      }
    `}};function he(r){let{inputs:t,backend:e}=r,{x:o}=t;return e.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var _k={kernelName:Do,backendName:"webgl",kernelFunc:he};function xr(r){let{inputs:t,backend:e}=r,{real:o,imag:n}=t,s=e.makeTensorInfo(o.shape,"complex64"),i=e.texData.get(s.dataId),a=he({inputs:{x:o},backend:e}),l=he({inputs:{x:n},backend:e});return i.complexTensorInfos={real:a,imag:l},s}var Ok={kernelName:_a,backendName:"webgl",kernelFunc:xr};var Jy="return (a < 0.) ? b * a : a;",Qy=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function S3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o,i=e.makeTensorInfo([],"float32",b.createScalarValue(s,"float32")),a=O().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Tr(Qy,n.shape,i.shape):new gr(Jy,n.shape,i.shape),l=e.runWebGLProgram(a,[n,i],"float32");return e.disposeIntermediateTensorInfo(i),l}var Mk={kernelName:ps,backendName:"webgl",kernelFunc:S3};var tC="return (a < 0.) ? b * a : a;",eC=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function k3(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t,s=O().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Tr(eC,o.shape,n.shape):new gr(tC,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],"float32")}var Lk={kernelName:ys,backendName:"webgl",kernelFunc:k3};var ro="if (isnan(x)) return x;";function ut({opSnippet:r,packedOpSnippet:t,cpuKernelImpl:e,dtype:o}){return({inputs:n,backend:s})=>{let{x:i}=n,a=s,l=o||i.dtype;if(a.shouldExecuteOnCPU([i])&&e!=null){let p=a.texData.get(i.dataId),f=e(p.values,l);return a.makeTensorInfo(i.shape,l,f)}let c=O().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&t!=null,u;return c?u=new hr(i.shape,t):u=new Pe(i.shape,r),a.runWebGLProgram(u,[i],l)}}function Ot({opSnippet:r,packedOpSnippet:t,checkOutOfBounds:e=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:i,backend:a})=>{let{a:l,b:c}=i,u=a;if(o&&l.dtype==="complex64"){let d=u.texData.get(l.dataId),h=u.texData.get(c.dataId),[g,x]=[[d.complexTensorInfos.real,h.complexTensorInfos.real],[d.complexTensorInfos.imag,h.complexTensorInfos.imag]].map(w=>{let[C,I]=w,S={dataId:C.dataId,dtype:C.dtype,shape:l.shape},E={dataId:I.dataId,dtype:I.dtype,shape:c.shape},A=new gr(r,l.shape,c.shape);return u.runWebGLProgram(A,[S,E],Ce(C.dtype,I.dtype))}),y=xr({inputs:{real:g,imag:x},backend:u});return u.disposeIntermediateTensorInfo(g),u.disposeIntermediateTensorInfo(x),y}let p=s||Ce(l.dtype,c.dtype);if((l.dtype==="string"||c.dtype==="string"||u.shouldExecuteOnCPU([l,c]))&&n!=null){let d=u.texData.get(l.dataId).values,h=u.texData.get(c.dataId).values,g=l.dtype==="string"?v.fromUint8ToStringArray(d):d,x=l.dtype==="string"?v.fromUint8ToStringArray(h):h,[y,w]=n(l.shape,c.shape,g,x,p),C=u.makeTensorInfo(w,p),I=u.texData.get(C.dataId);return I.values=y,C}let f=O().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&t!=null,m;return f?m=new Tr(t,l.shape,c.shape,e):m=new gr(r,l.shape,c.shape),u.runWebGLProgram(m,[l,c],p)}}function Fn(r,t=!1){if(r==="linear")return t?$k:vk;if(r==="relu")return t?Rk:kk;if(r==="elu")return t?Ak:Sk;if(r==="relu6")return t?Dk:Tk;if(r==="prelu")return t?eC:tC;if(r==="leakyrelu")return t?Qy:Jy;if(r==="sigmoid")return t?Fk:Nk;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var lc=class{constructor(t,e,o,n=!1,s=!1,i=!1,a=null,l=!1,c=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=Vt(this.outputShape.length);let u=n?t[1]:t[2],p=Math.ceil(u/2),f=n?"i * 2, rc.y":"rc.y, i * 2",m=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],h=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],g="",x="";a&&(l?g=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${a}
        }`:c?g=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${a}
        }`:g=`vec4 activation(vec4 x) {
          ${a}
        }`,x="result = activation(result);");let y=i?"result += getBiasAtOutCoords();":"";i&&this.variableNames.push("bias"),l&&this.variableNames.push("preluActivationWeights"),c&&this.variableNames.push("leakyreluAlpha");let w="rc.x",C="rc.x";t[0]<e[0]?w=`imod(rc.x, ${t[0]})`:e[0]<t[0]&&(C=`imod(rc.x, ${e[0]})`),this.userCode=`
      ${g}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${p}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${w};
        int batchB = ${C};
        for (int i = 0; i < ${p}; i++) {
          vec4 a = getMatrixA(batchA, ${f});
          vec4 b = getMatrixB(batchB, ${m});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${h[0]});
          result += (${d[1]} * ${h[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${y}

        ${x}

        setOutput(result);
      }
    `}};var rC={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},Bu=class{constructor(t,e,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=v.assertAndGetBroadcastShape(e,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${t}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var Pk="return a * b;";function Vu(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=v.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let a=e.texData.get(o.dataId),l=e.texData.get(n.dataId),c=new Bu(rC.REAL,o.shape,n.shape),u=new Bu(rC.IMAG,o.shape,n.shape),p=[{dataId:a.complexTensorInfos.real.dataId,dtype:a.complexTensorInfos.real.dtype,shape:o.shape},{dataId:a.complexTensorInfos.imag.dataId,dtype:a.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:l.complexTensorInfos.real.dataId,dtype:l.complexTensorInfos.real.dtype,shape:n.shape},{dataId:l.complexTensorInfos.imag.dataId,dtype:l.complexTensorInfos.imag.dtype,shape:n.shape}],f=e.runWebGLProgram(c,p,"float32"),m=e.runWebGLProgram(u,p,"float32"),d=xr({inputs:{real:f,imag:m},backend:e});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(m),d}if(e.shouldExecuteOnCPU([o,n])){let a=e.texData.get(o.dataId),l=e.texData.get(n.dataId),[c,u]=XS(o.shape,n.shape,a.values,l.values,s),p=e.makeTensorInfo(u,s),f=e.texData.get(p.dataId);return f.values=c,p}let i;return O().getBool("WEBGL_PACK_BINARY_OPERATIONS")?i=new Tr(Pk,o.shape,n.shape):i=new gr(Pk,o.shape,n.shape),e.runWebGLProgram(i,[o,n],s)}var zk={kernelName:fn,backendName:"webgl",kernelFunc:Vu};function Bk(r,t,e){let o=[Hs(r.shape),...Ks(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[Hs(t),...Ks(t)],i=new ic(s,o),a=!0,l=[o],c=e.runWebGLProgram(i,[n],r.dtype,l,a);return{dataId:c.dataId,shape:t,dtype:c.dtype}}function Z(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,i=e,a=b.sizeFromShape(n.shape),l=b.inferFromImplicitShape(s,a),c=b.sizeFromShape(l);b.assert(a===c,()=>`The new shape (${l}) has ${c} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`);let u=i.texData.get(n.dataId);return u.isPacked&&!sa(n.shape,l)&&!(u.texture!==null&&sa(u.shape,l))?Bk(n,l,i):(i.incRef(n.dataId),{dataId:n.dataId,shape:l,dtype:n.dtype})}var Vk={kernelName:Cs,backendName:"webgl",kernelFunc:Z};var Gu=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:i}=t;this.outputShape=[n,i];let a=Math.floor(o/4)*4,l=o%4,c="sumValue += dot(values, ones);";if(e!=null){let p=1/e;c=`sumValue += dot(values * ${b.isInt(p)?p.toPrecision(2):p}, ones);`}let u="";s%o>0&&(u=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${u}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${a}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${c}
        }

        int inIdx = inOffset + ${a};
        if (${l===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${c}
        } else if (${l===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${c}
        } else if (${l===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${c}
        }
        setOutput(sumValue);
      }
    `}};var zd=class{constructor(t,e){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:i}=t;this.outputShape=[n,i];let a="0.0",l="";e==="prod"?a="1.0":e==="min"?(a="1.0 / 1e-20",l="min"):e==="max"&&(a="-1.0 / 1e-20",l="max");let c=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="sum"?c="sumValue":e==="prod"?c="prodValue":e==="all"?c="allValue":e==="any"&&(c="anyValue");let u=Math.floor(o/4)*4,p=o%4,f=`
      if (${e==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${e==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${l}(values, minMaxValue);
        if (${e==="min"} || ${e==="max"}) {
          minMaxValue = ${l}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,m="vec4";e==="all"?(a="1.0",f=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,m="bvec4"):e==="any"&&(a="0.0",f=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,m="bvec4");let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${a};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${a});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          ${m} values = ${m}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${f}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          ${m} values = ${m}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${f}
        } else if (${p===2}) {
          ${m} values = ${m}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${f}
        } else if (${p===3}) {
          ${m} values = ${m}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${f}
        }
        setOutput(${c});
      }
    `}};function N3(r){let t=[];for(;t.length===0||t[t.length-1].outSize!==1;){let e=t.length?t[t.length-1].outSize:r[1],o=v.computeOptimalWindowSize(e);t.push({inSize:e,windowSize:o,outSize:Math.ceil(e/o)})}return t}function Er(r,t,e,o){let n=N3(r.shape),s=r;for(let i=0;i<n.length;i++){let{inSize:a,windowSize:l,outSize:c}=n[i],u,p;e==="mean"?u=i===0?new Gu({windowSize:l,inSize:a,batchSize:r.shape[0],outSize:c},a):new Gu({windowSize:l,inSize:a,batchSize:r.shape[0],outSize:c}):u=new zd({windowSize:l,inSize:a,batchSize:r.shape[0],outSize:c},e),p=s,s=o.runWebGLProgram(u,[s],t),p.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(p)}return s}var Bd=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let i=0;i<o.length;i++)o[i]=t[e[i]];this.outputShape=o,this.rank=o.length;let n=It(this.rank),s=E3(e);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function E3(r){let t=r.length;if(t>6)throw Error(`Transpose for rank ${t} is not yet supported`);let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(t);for(let n=0;n<r.length;n++)o[r[n]]=e[n];return o.join()}var Vd=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(t.length);for(let u=0;u<o.length;u++)o[u]=t[e[u]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=It(this.rank),s=Yy("rc",this.rank),i=new Array(this.rank);for(let u=0;u<e.length;u++)i[e[u]]=s[u];let a=`vec2(${i.slice(-2).join()})`,l=`++${s[this.rank-1]} < ${o[this.rank-1]}`,c=`getChannel(getA(${i.join()}), ${a})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${c};
      if(${l}) {
        result[1] = ${c};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${c};
        if(${l}) {
          result[3] = ${c};
        }
      }
      setOutput(result);
    }
    `}};function qs(r,t,e){let o=O().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Vd(r.shape,t):new Bd(r.shape,t);return e.runWebGLProgram(o,[r],r.dtype)}function Gk(r,t,e,o){let n=t,s=r.shape.length,i=b.parseAxisParam(n,r.shape),a=i,l=v.getAxesPermutation(a,s),c=l!=null,u=r;c&&(u=qs(r,l,o),a=v.getInnerMostAxes(a.length,s)),v.assertAxesAreInnerMostDims("sum",a,s);let[p,f]=v.computeOutAndReduceShapes(u.shape,a),m=p;e&&(m=v.expandShapeToKeepDim(p,i));let d=b.sizeFromShape(f),g=b.sizeFromShape(r.shape)/d,x=Z({inputs:{x:u},attrs:{shape:[g,d]},backend:o}),y=Bi(r.dtype),w=Er(x,y,"sum",o),C=Z({inputs:{x:w},attrs:{shape:m},backend:o});return o.disposeIntermediateTensorInfo(x),o.disposeIntermediateTensorInfo(w),c&&o.disposeIntermediateTensorInfo(u),C}function ua(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;return Gk(n,s,i,e)}var Wk={kernelName:"Sum",backendName:"webgl",kernelFunc:ua};function te(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{perm:s}=o,i=e,a=n.shape.length,l=new Array(a);for(let u=0;u<l.length;u++)l[u]=n.shape[s[u]];let c;if(i.shouldExecuteOnCPU([n])){let p=i.texData.get(n.dataId).values,f=ca(p,n.shape,n.dtype,s,l);c=i.makeTensorInfo(l,n.dtype);let m=i.texData.get(c.dataId);m.values=f}else c=qs(n,s,i);return c}var Uk={kernelName:_o,backendName:"webgl",kernelFunc:te};var oC=1e3;function pa({a:r,b:t,transposeA:e,transposeB:o,backend:n,bias:s=null,preluActivationWeights:i=null,leakyreluAlpha:a=0,activation:l=null}){let c=r.shape.length,u=t.shape.length,p=e?r.shape[c-2]:r.shape[c-1],f=o?t.shape[u-1]:t.shape[u-2],m=e?r.shape[c-1]:r.shape[c-2],d=o?t.shape[u-2]:t.shape[u-1],h=r.shape.slice(0,-2),g=t.shape.slice(0,-2),x=b.sizeFromShape(h),y=b.sizeFromShape(g),C=vr.assertAndGetBroadcastShape(r.shape.slice(0,-2),t.shape.slice(0,-2)).concat([m,d]);b.assert(p===f,()=>`Error in matMul: inner shapes (${p}) and (${f}) of Tensors with shapes ${r.shape} and ${t.shape} and transposeA=${e} and transposeB=${o} must match.`);let I=e?[x,p,m]:[x,m,p],S=o?[y,d,f]:[y,f,d],E=Z({inputs:{x:r},backend:n,attrs:{shape:I}}),A=Z({inputs:{x:t},backend:n,attrs:{shape:S}}),D=[E,A],_=Math.max(x,y),P=e?E.shape[1]:E.shape[2],z=s!=null,B=i!=null,G=l==="leakyrelu",V=l!=null?Fn(l,!0):null,H=z||B||G||V!=null,j;if((m===1||d===1)&&P>oC&&H===!1){let Y=E,J=A;e&&(Y=te({inputs:{x:E},backend:n,attrs:{perm:[0,2,1]}}),D.push(Y)),o&&(J=te({inputs:{x:A},backend:n,attrs:{perm:[0,2,1]}}),D.push(J));let Q=d!==1,rt=d===1,tt=Y;Q&&(tt=Z({inputs:{x:Y},backend:n,attrs:{shape:[_,P,1]}}),D.push(tt));let it=d===1?2:1,ot=J;rt&&(ot=Z({inputs:{x:J},backend:n,attrs:{shape:[_,1,P]}}),D.push(ot));let ct=Vu({inputs:{a:tt,b:ot},backend:n});j=ua({inputs:{x:ct},backend:n,attrs:{axis:it,keepDims:!0}}),D.push(ct)}else{let Y=Ce(r.dtype,t.dtype),J=new lc(I,S,[_,m,d],e,o,z,V,B,G),Q=[E,A];if(s!=null&&Q.push(s),B&&Q.push(i),G){let rt=n.makeTensorInfo([],"float32",b.createScalarValue(a,"float32"));Q.push(rt),D.push(rt)}j=n.runWebGLProgram(J,Q,Y)}let U=Z({inputs:{x:j},backend:n,attrs:{shape:C}});D.push(j);for(let Y of D)n.disposeIntermediateTensorInfo(Y);return U}function $3(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:i,preluActivationWeights:a}=t,{transposeA:l,transposeB:c,activation:u,leakyreluAlpha:p}=o;return pa({a:n,b:s,transposeA:l,transposeB:c,backend:e,bias:i,preluActivationWeights:a,leakyreluAlpha:p,activation:u})}var Hk={kernelName:Di,backendName:"webgl",kernelFunc:$3};var Kk="return abs(x);";function A3(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=e.texData.get(o.dataId),i=Fd(s.values);return e.makeTensorInfo(o.shape,o.dtype,i)}let n;return O().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new hr(o.shape,Kk):n=new Pe(o.shape,Kk),e.runWebGLProgram(n,[o],o.dtype)}var qk={kernelName:"Abs",backendName:"webgl",kernelFunc:A3};var R3=ke+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,D3=ut({opSnippet:R3}),jk={kernelName:ui,backendName:"webgl",kernelFunc:D3};var F3=ke+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,_3=ut({opSnippet:F3}),Xk={kernelName:pi,backendName:"webgl",kernelFunc:_3};var Yk="return a + b;",O3=Ot({opSnippet:Yk,packedOpSnippet:Yk,supportsComplex:!0,cpuKernelImpl:ES}),Zk={kernelName:"Add",backendName:"webgl",kernelFunc:O3};var Gd=class{constructor(t,e){this.outputShape=[],this.outputShape=t,this.variableNames=e.map((s,i)=>`T${i}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var Wd=class{constructor(t,e){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.variableNames=e.map((s,i)=>`T${i}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function Ud(r){let{inputs:t,backend:e}=r,o=t;if(o.length===1)return he({inputs:{x:o[0]},backend:e});if(o.length>O().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let l=Math.floor(o.length/2),c=Ud({inputs:o.slice(0,l),backend:e}),u=Ud({inputs:o.slice(l),backend:e});return Ud({inputs:[c,u],backend:e})}let n=o.map(l=>l.dtype).reduce((l,c)=>Ce(l,c)),s=o.map(l=>l.shape),a=O().getBool("WEBGL_PACK")?new Wd(o[0].shape,s):new Gd(o[0].shape,s);return e.runWebGLProgram(a,o,n)}var Jk={kernelName:$a,backendName:"webgl",kernelFunc:Ud};function M3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=v.getAxesPermutation(c,a),p=n;u!=null&&(p=te({inputs:{x:n},backend:e,attrs:{perm:u}}),c=v.getInnerMostAxes(c.length,a)),v.assertAxesAreInnerMostDims("all",c,a);let[f,m]=v.computeOutAndReduceShapes(p.shape,c),d=b.sizeFromShape(m),h=Z({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),g=Er(h,h.dtype,"all",e),x;if(i){let y=v.expandShapeToKeepDim(f,l);x=Z({inputs:{x:g},backend:e,attrs:{shape:y}})}else x=Z({inputs:{x:g},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),u!=null&&e.disposeIntermediateTensorInfo(p),x}var Qk={kernelName:"All",backendName:"webgl",kernelFunc:M3};function L3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=v.getAxesPermutation(c,a),p=n;u!=null&&(p=te({inputs:{x:n},backend:e,attrs:{perm:u}}),c=v.getInnerMostAxes(c.length,a)),v.assertAxesAreInnerMostDims("any",c,a);let[f,m]=v.computeOutAndReduceShapes(p.shape,c),d=b.sizeFromShape(m),h=Z({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),g=Er(h,h.dtype,"any",e),x;if(i){let y=v.expandShapeToKeepDim(f,l);x=Z({inputs:{x:g},backend:e,attrs:{shape:y}})}else x=Z({inputs:{x:g},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),u!=null&&e.disposeIntermediateTensorInfo(p),x}var t1={kernelName:"Any",backendName:"webgl",kernelFunc:L3};var Hd=class{constructor(t,e,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:i}=t;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,i];let a=e==="max"?">":"<",l=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${l};
          float candidate = getA(batch, inIdx);
          if (candidate ${a} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var Kd=class{constructor(t,e,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,b.assert(t.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=t[t.length-1],i=Math.ceil(s/e);this.outputShape=t.slice(0,-1),i>1&&this.outputShape.push(i),n||this.variableNames.push("bestIndicesA");let a=this.outputShape,l=a.length,c=It(l),u=de("coords",l),p,f;if(i===1){f=l+1;let A=It(f);p=`
        ${A} sourceLocR = ${A}(${u.join()}, 0);
        ++${u[l-1]};
        ${A} sourceLocG = ${A}(${u.join()}, 0);
        ++${u[l-2]};
        ${A} sourceLocA = ${A}(${u.join()}, 0);
        --${u[l-1]};
        ${A} sourceLocB = ${A}(${u.join()}, 0);
        --${u[l-2]};`}else f=l,p=`
        ${c} sourceLocR = coords;
        ++${u[l-1]};
        ${c} sourceLocG = coords;
        ++${u[l-2]};
        ${c} sourceLocA = coords;
        --${u[l-1]};
        ${c} sourceLocB = coords;
        --${u[l-2]};`;let m=["x","y","z","w","u","v"].slice(0,f),d="."+m[f-1],h=m.map(A=>"int "+A),g=de("sourceLocR",f-1).concat("inIdx.r"),x=de("sourceLocG",f-1).concat("inIdx.g"),y=de("sourceLocB",f-1).concat("inIdx.b"),w=de("sourceLocA",f-1).concat("inIdx.a"),C=o==="max"?"greaterThan":"lessThan",I=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${g.join()}),
                             getBestIndicesAChannel(${x.join()}),
                             getBestIndicesAChannel(${y.join()}),
                             getBestIndicesAChannel(${w.join()})));`,S=`vec4(
            getAChannel(${g.join()}),
            hasNextCol ? getAChannel(${x.join()}) : 0.,
            hasNextRow ? getAChannel(${y.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${w.join()}) : 0.)`,E=n?"":`
      float getBestIndicesAChannel(${h.join()}) {
        return getChannel(getBestIndicesA(${m.join()}),
                                          vec2(${m.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${h.join()}) {
        return getChannel(getA(${m.join()}),
                               vec2(${m.slice(-2).join()}));
      }
      ${E}
      void main() {
        ${c} coords = getOutputCoords();
        bool hasNextCol = ${u[l-1]} < ${a[l-1]-1};
        bool hasNextRow = ${u[l-2]} < ${a[l-2]-1};
        ${p}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${e};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${S};

        for (int i = 0; i < ${e}; i++) {
          inIdx = srcIdx;
          ${I}
          vec4 candidate = ${S};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${C}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function e1(r,t,e,o=null){let n=t.shape[0],s=t.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let i=v.computeOptimalWindowSize(s),a={windowSize:i,inSize:s,batchSize:n,outSize:Math.ceil(s/i)},l=new Hd(a,e,o==null),c=[t];o!=null&&c.push(o);let u=r.runWebGLProgram(l,c,"int32");if(u.shape[1]===1)return u;let p=e1(r,t,e,u);return r.disposeIntermediateTensorInfo(u),p}function r1(r,t,e,o=null){let n=o!=null?o.shape:t.shape,s=n[n.length-1],i=v.computeOptimalWindowSize(s),a=new Kd(n,i,e,o==null),l=o==null?[t]:[t,o],c=r.runWebGLProgram(a,l,"int32");if(c.shape.length===t.shape.length){let u=r1(r,t,e,c);return r.disposeIntermediateTensorInfo(c),u}return c}function qd(r,t,e,o){let n=[e];if(v.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,t.shape.length),!O().getBool("WEBGL_PACK_REDUCE")||t.shape.length<=2){let s=[],i=r.texData.get(t.dataId),a=i!==null&&i.isPacked,l=t;a&&(l=r.unpackTensor(t),s.push(l));let[c,u]=v.computeOutAndReduceShapes(l.shape,n),p=b.sizeFromShape(u),f=Z({inputs:{x:l},backend:r,attrs:{shape:[-1,p]}});s.push(f);let m=e1(r,f,o);s.push(m);let d=Z({inputs:{x:m},backend:r,attrs:{shape:c}});return s.forEach(h=>r.disposeIntermediateTensorInfo(h)),d}return r1(r,t,o)}function P3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,i=b.parseAxisParam(s,n.shape),a=v.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=te({inputs:{x:n},backend:e,attrs:{perm:a}}),c.push(l),i=v.getInnerMostAxes(i.length,l.shape.length)),v.assertAxesAreInnerMostDims("argMax",[i[0]],l.shape.length);let u=qd(e,l,i[0],"max");return c.forEach(p=>e.disposeIntermediateTensorInfo(p)),u}var o1={kernelName:Yn,backendName:"webgl",kernelFunc:P3};function z3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o,i=b.parseAxisParam(s,n.shape),a=v.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=te({inputs:{x:n},backend:e,attrs:{perm:a}}),c.push(l),i=v.getInnerMostAxes(i.length,l.shape.length)),v.assertAxesAreInnerMostDims("argMin",[i[0]],l.shape.length);let u=qd(e,l,i[0],"min");return c.forEach(p=>e.disposeIntermediateTensorInfo(p)),u}var n1={kernelName:Aa,backendName:"webgl",kernelFunc:z3};var B3=ke+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,V3=ut({opSnippet:B3}),s1={kernelName:fi,backendName:"webgl",kernelFunc:V3};var G3=ke+"return log(x + sqrt(x * x + 1.0));",W3=ut({opSnippet:G3}),i1={kernelName:mi,backendName:"webgl",kernelFunc:W3};var U3=ke+`
  return atan(x);
`,H3=ut({opSnippet:U3}),a1={kernelName:di,backendName:"webgl",kernelFunc:H3};var K3=ac+`
  return atan(a, b);
`,q3=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Nr+`
  return result;
`,j3=Ot({opSnippet:K3,packedOpSnippet:q3}),l1={kernelName:gi,backendName:"webgl",kernelFunc:j3};var X3=ke+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,Y3=ut({opSnippet:X3}),c1={kernelName:hi,backendName:"webgl",kernelFunc:Y3};var wo=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let i=t.filterWidth,a=t.strideHeight,l=t.strideWidth,c=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterHeight,f=t.effectiveFilterWidth,m=t.padInfo.top,d=t.padInfo.left;this.outputShape=t.outShape;let h=e==="avg",g=`((batch  * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + d`,x=`(xR * ${t.inWidth} + xC) * ${t.inChannels} + d`,y="0.0";if(h||(y="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${a}, ${l});
        const ivec2 pads = ivec2(${m}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${p};
              wR += ${c}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f};
                wC += ${u}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?g:x:`wR * ${f} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let w="max",C=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(C="avgValue / max(count, 1.0)");let I=Math.floor(i/4)*4,S=i%4,E=`
      if (${h}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${w}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${a}, ${l});
      const ivec2 pads = ivec2(${m}, ${d});
      const float initializationValue = ${y};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${y});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${p};
            wR += ${c}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${I}; wC += 4) {
            int xC = xCCorner + wC * ${u};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              getValue(batch, xR, xC + 3 * ${u}, d)
            );

            ${E}
          }

          int xC = xCCorner + ${I};
          if (${S===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${E}
          } else if (${S===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              initializationValue,
              initializationValue
            );

            ${E}
          } else if (${S===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              initializationValue
            );

            ${E}
          }
        }
        setOutput(${C});
      }
    `}},js=class{constructor(t,e,o,n=!1,s=!1){if(this.variableNames=["x"],e==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let i=t.filterWidth,a=t.strideDepth,l=t.strideHeight,c=t.strideWidth,u=t.dilationDepth,p=t.dilationHeight,f=t.dilationWidth,m=t.effectiveFilterDepth,d=t.effectiveFilterHeight,h=t.effectiveFilterWidth,g=t.padInfo.front,x=t.padInfo.top,y=t.padInfo.left;this.outputShape=t.outShape;let w=e==="avg",C="0.0";if(w||(C="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${a}, ${l}, ${c});
        const ivec3 pads = ivec3(${g}, ${x}, ${y});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${m};
              wD += ${u}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${t.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${p}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${h};
                  wC += ${f}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${t.inDepth} + xD) * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`((xD * ${t.inHeight} + xR) * ${t.inWidth} + xC) * ${t.inChannels} + ch`:`wD * ${d} * ${h} +
                      wR * ${h} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let I="max",S=`${e}(${e}(${e}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;e==="avg"&&(S="avgValue / max(count, 1.0)");let E=Math.floor(i/4)*4,A=i%4,D=`
      if (${w}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${I}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${a}, ${l}, ${c});
      const ivec3 pads = ivec3(${g}, ${x}, ${y});
      const float initializationValue = ${C};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${t.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${C});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${m};
            wD += ${u}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${p}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${E}; wC += 4) {
              int xC = xCCorner + wC * ${f};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${f}, ch),
                getValue(batch, xD, xR, xC + 2 * ${f}, ch),
                getValue(batch, xD, xR, xC + 3 * ${f}, ch)
              );

              ${D}
            }

            int xC = xCCorner + ${E};
            if (${A===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${D}
            } else if (${A===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${f}, ch),
                initializationValue,
                initializationValue
              );

              ${D}
            } else if (${A===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${f}, ch),
                getValue(batch, xD, xR, xC + 2 * ${f}, ch),
                initializationValue
              );

              ${D}
            }
          }
        }
        setOutput(${S});
      }
    `}};function Z3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;Ho(n,"avgPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;b.assert(v.eitherStridesOrDilationsAreOne(i,c),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=v.computePool2DInfo(n.shape,s,i,c,a,l);if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))return he({inputs:{x:n},backend:e});let p=new wo(u,"avg",!1);return e.runWebGLProgram(p,[n],"float32")}var u1={kernelName:Zn,backendName:"webgl",kernelFunc:Z3};function J3(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l,dataFormat:c}=o,u=[1,1,1],p=v.computePool3DInfo(n.shape,s,i,u,a,l,c),f=new js(p,"avg",!1);return e.runWebGLProgram(f,[n],"float32")}var p1={kernelName:Jn,backendName:"webgl",kernelFunc:J3};var jd=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=t.dilationHeight,a=t.dilationWidth,l=t.effectiveFilterHeight,c=t.effectiveFilterWidth,u=l-1-t.padInfo.top,p=c-1-t.padInfo.left,f=1/(e*o);this.userCode=`
      const ivec2 pads = ivec2(${u}, ${p});
      const float avgMultiplier = float(${f});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${l};
            wR += ${i}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${c};
            wC+= ${a}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},Xd=class{constructor(t){this.variableNames=["dy"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,l=t.dilationDepth,c=t.dilationHeight,u=t.dilationWidth,p=t.effectiveFilterDepth,f=t.effectiveFilterHeight,m=t.effectiveFilterWidth,d=p-1-t.padInfo.front,h=f-1-t.padInfo.top,g=m-1-t.padInfo.left,x=1/(e*o*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${h}, ${g});
      const float avgMultiplier = float(${x});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${l}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${f};
              wR += ${c}) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${m};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${a}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function Q3(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,i=s,{filterSize:a,strides:l,pad:c,dimRoundingMode:u}=o,p=[1,1,1],f=v.computePool3DInfo(i.shape,a,l,p,c,u),m=new Xd(f);return e.runWebGLProgram(m,[n],i.dtype)}var f1={kernelName:Da,backendName:"webgl",kernelFunc:Q3};function tB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,i=s;Ho([n,s],"avgPoolGrad");let{filterSize:a,strides:l,pad:c}=o,u=v.computePool2DInfo(i.shape,a,l,1,c),p=new jd(u);return e.runWebGLProgram(p,[n],i.dtype)}var m1={kernelName:Ra,backendName:"webgl",kernelFunc:tB};function eB(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:i,transposeB:a}=o;return pa({a:n,b:s,transposeA:i,transposeB:a,backend:e})}var d1={kernelName:Qn,backendName:"webgl",kernelFunc:eB};var Yd=class{constructor(t,e,o,n,s,i){this.outputShape=[],this.variableNames=["x","mean","variance"],v.assertAndGetBroadcastShape(t,e),v.assertAndGetBroadcastShape(t,o);let a="0.0";n!=null&&(v.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),a="getOffsetAtOutCoords()");let l="1.0";s!=null&&(v.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${a};
        float scale = ${l};
        float inv = scale * inversesqrt(variance + float(${i}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var Zd=class{constructor(t,e,o,n,s,i){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],v.assertAndGetBroadcastShape(t,e),v.assertAndGetBroadcastShape(t,o);let a="vec4(0.0)";n!=null&&(v.assertAndGetBroadcastShape(t,n),this.variableNames.push("offset"),a="getOffsetAtOutCoords()");let l="vec4(1.0)";s!=null&&(v.assertAndGetBroadcastShape(t,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=t,this.userCode=`
      void main() {
        vec4 offset = ${a};
        vec4 scale = ${l};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${i}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var rB=({inputs:r,backend:t,attrs:e})=>{let{x:o,mean:n,variance:s,offset:i,scale:a}=r;b.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:l}=e;l==null&&(l=.001);let c=[o,n,s],u=null;i!=null&&(u=i.shape,c.push(i));let p=null;a!=null&&(p=a.shape,c.push(a));let f=O().getBool("WEBGL_PACK_NORMALIZATION")?new Zd(o.shape,n.shape,s.shape,u,p,l):new Yd(o.shape,n.shape,s.shape,u,p,l);return t.runWebGLProgram(f,c,c[0].dtype)},h1={kernelName:cs,backendName:"webgl",kernelFunc:rB};var Jd=class{constructor(t){this.variableNames=["source"],this.outputShape=t,this.rank=t.length;let e=It(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=oB(this.rank),n,s=t.map((i,a)=>`sourceLoc.${nC[a]} = start[${a}] + coords.${nC[a]};`);n=`
        ${e} sourceLoc;
        ${e} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},nC=["x","y","z","w","u","v"];function oB(r){if(r===1)return"sourceLoc";if(r<=6)return nC.slice(0,r).map(t=>"sourceLoc."+t).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var Qd=class{constructor(t){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t,this.rank=t.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let e=It(this.rank),o=de("coords",this.rank),n=de("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,i=`getChannel(getSource(${n.join()}), ${s})`,a=`
      result.x = ${i};
      if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${i};
        --${n[this.rank-1]};
      }
    `,l=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${t[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${i};
        if (++${o[this.rank-1]} < ${t[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${i};
        }
      }
    `,c=this.rank<=4?`sourceLoc = coords +
            ${e}(${t.map((u,p)=>`start[${p}]`).join()});`:t.map((u,p)=>`${n[p]} = ${o[p]} + start[${p}];`).join(`
`);this.userCode=`
      void main() {
        ${e} coords = getOutputCoords();
        ${e} sourceLoc;
        ${c}
        vec4 result = vec4(0.);
        ${a}
        ${l}
        setOutput(result);
      }
    `}};function nB(r,t,e,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(e,r.dtype),i=o.texData.get(s.dataId);Object.assign(i,n),i.refCount=1,i.shape=e,i.dtype=r.dtype;let a=Ae.computeFlatOffset(t,b.computeStrides(r.shape));n.slice&&(a+=n.slice.flatOffset),i.slice={flatOffset:a,origDataId:n.slice&&n.slice.origDataId||r.dataId};let l=o.dataRefCount.get(i.slice.origDataId)||1;return o.dataRefCount.set(i.slice.origDataId,l+1),s}function Io(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,size:i}=o,[a,l]=Ae.parseSliceParams(n,s,i);if(Ae.assertParamsValid(n,a,l),b.sizeFromShape(l)===0)return e.makeTensorInfo(l,n.dtype,[]);if(e.shouldExecuteOnCPU([n])||n.dtype==="string"){let p=e.texData.get(n.dataId),f=ik(p.values,a,l,n.shape,n.dtype);return e.makeTensorInfo(l,n.dtype,f)}let{isPacked:c}=e.texData.get(n.dataId),u=Ae.isSliceContinous(n.shape,a,l);if(c||!u){let p=O().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Qd(l):new Jd(l),f=[a];return e.runWebGLProgram(p,[n],n.dtype,f)}return e.uploadToGPU(n.dataId),nB(n,a,l,e)}var g1={kernelName:ks,backendName:"webgl",kernelFunc:Io};var sB=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:i}=o;b.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let a=s.reduce((y,w)=>y*w),l=v.getReshaped(n.shape,s,a),c=v.getPermuted(l.length,s.length),u=v.getReshapedPermuted(n.shape,s,a),p=v.getSliceBeginCoords(i,s.length),f=v.getSliceSize(u,i,s.length),m=[],d=Z({inputs:{x:n},backend:e,attrs:{shape:l}}),h=te({inputs:{x:d},backend:e,attrs:{perm:c}}),g=Z({inputs:{x:h},backend:e,attrs:{shape:u}}),x=Io({inputs:{x:g},backend:e,attrs:{begin:p,size:f}});return m.push(d),m.push(h),m.push(g),m.forEach(y=>e.disposeIntermediateTensorInfo(y)),x},x1={kernelName:ts,backendName:"webgl",kernelFunc:sB};function iB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:i}=o,a=e.readSync(n.dataId),l=e.readSync(s.dataId),c=Dd(a,l,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,c)}var b1={kernelName:Fa,backendName:"webgl",kernelFunc:iB};var aB=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,lB=`
  return float(int(a.r) & int(b.r));
`;function cB(r){let{inputs:t,backend:e}=r,{a:o,b:n}=t,s=O().getBool("WEBGL_PACK_BINARY_OPERATIONS"),i=O().getNumber("WEBGL_VERSION");if(e.shouldExecuteOnCPU([o,n])||i===1){let l=e.texData.get(o.dataId).values,c=e.texData.get(n.dataId).values,[u,p]=AS(o.shape,n.shape,l,c,o.dtype),f=e.makeTensorInfo(p,o.dtype),m=e.texData.get(f.dataId);return m.values=u,f}let a;return s?a=new Tr(aB,o.shape,n.shape,!1):a=new gr(lB,o.shape,n.shape),e.runWebGLProgram(a,[o,n],o.dtype)}var y1={kernelName:jc,backendName:"webgl",kernelFunc:cB};function uB(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.readSync(o.dataId),i=e.readSync(n.dataId),a=v.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return e.makeTensorInfo([a.length],"int32",Int32Array.from(a))}var C1={kernelName:Pf,backendName:"webgl",kernelFunc:uB};var pB="return float(a != b);",sC=Ot({opSnippet:pB,cpuKernelImpl:ZS,dtype:"bool"}),w1={kernelName:Ei,backendName:"webgl",kernelFunc:sC};function _n(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return he({inputs:{x:n.complexTensorInfos.real},backend:e})}var I1={kernelName:nl,backendName:"webgl",kernelFunc:_n};var fB="return float(int(x));";function v1(r,t){let e=new Pe(r.shape,fB),o=t.runWebGLProgram(e,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function iC(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return he({inputs:{x:n},backend:e});let i=Qt(n.shape),a=iC({inputs:{x:n},backend:e,attrs:{dtype:"float32"}}),l=xr({inputs:{real:a,imag:i},backend:e});return i.dispose(),e.disposeIntermediateTensorInfo(a),l}if(n.dtype==="complex64"){let i=_n({inputs:{input:n},backend:e}),a=iC({inputs:{x:i},backend:e,attrs:{dtype:s}});return e.disposeIntermediateTensorInfo(i),a}if(!b.hasEncodingLoss(n.dtype,s)){let i=he({inputs:{x:n},backend:e});return{dataId:i.dataId,shape:i.shape,dtype:s}}if(e.shouldExecuteOnCPU([n])){let i=e.texData.get(n.dataId).values,[a,l,c]=RS(i,n.shape,n.dtype,s);return e.makeTensorInfo(a,l,c)}if(s==="int32")return v1(n,e);if(s==="bool"){let i=e.makeTensorInfo([],"bool",b.getTypedArrayFromDType("bool",1)),l=sC({inputs:{a:n,b:i},backend:e});return e.disposeIntermediateTensorInfo(i),l}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var S1={kernelName:Ro,backendName:"webgl",kernelFunc:iC};var k1="return ceil(x);",mB=ut({opSnippet:k1,packedOpSnippet:k1,cpuKernelImpl:DS}),T1={kernelName:xi,backendName:"webgl",kernelFunc:mB};var th=class{constructor(t){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var eh=class{constructor(t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=t,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function dB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{clipValueMin:s,clipValueMax:i}=o,a;O().getBool("WEBGL_PACK_CLIP")?a=new eh(n.shape):a=new th(n.shape);let l=[[s],[i]];return e.runWebGLProgram(a,[n],n.dtype,l)}var N1={kernelName:rn,backendName:"webgl",kernelFunc:dB};var rh=class{constructor(t){this.variableNames=["real","imag"],this.outputShape=t,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function E1(r,t){return{dataId:t.dataId,dtype:t.dtype,shape:r.shape}}function hB(r){let{inputs:t,backend:e}=r,{x:o}=t,n=e.texData.get(o.dataId),s=new rh(o.shape),i=[E1(o,n.complexTensorInfos.real),E1(o,n.complexTensorInfos.imag)];return e.runWebGLProgram(s,i,i[0].dtype)}var $1={kernelName:es,backendName:"webgl",kernelFunc:hB};var oh=class{constructor(t){this.outputShape=[],this.outputShape=v.computeOutShape(t,1),this.variableNames=t.map((i,a)=>`T${a}`);let e=new Array(t.length-1);e[0]=t[0][1];for(let i=1;i<e.length;i++)e[i]=e[i-1]+t[i][1];let o=[`if (yC < ${e[0]}) setOutput(getT0(yR, yC));`];for(let i=1;i<e.length;i++){let a=e[i-1];o.push(`else if (yC < ${e[i]}) setOutput(getT${i}(yR, yC-${a}));`)}let n=e.length,s=e[e.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};var sh=class{constructor(t,e){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=v.computeOutShape(t,e);let o=this.outputShape,n=o.length,s=It(n),i=de("coords",n),a=["x","y","z","w","u","v"].slice(0,n);this.variableNames=t.map((h,g)=>`T${g}`);let l=new Array(t.length-1);l[0]=t[0][e];for(let h=1;h<l.length;h++)l[h]=l[h-1]+t[h][e];let c=a[e],u=a.slice(-2),p=a.join(),f=`if (${c} < ${l[0]}) {
        return getChannel(
            getT0(${p}), vec2(${u.join()}));
        }`;for(let h=1;h<l.length;h++){let g=l[h-1];f+=`
        if (${c} < ${l[h]}  && ${c} >= ${l[h-1]}) {
          return getChannel(
            getT${h}(${nh(a,c,g)}),
            vec2(${nh(u,c,g)}));
        }`}let m=l.length,d=l[l.length-1];f+=`
        return getChannel(
          getT${m}(${nh(a,c,d)}),
          vec2(${nh(u,c,d)}));`,this.userCode=`
      float getValue(${a.map(h=>"int "+h)}) {
        ${f}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${i}), 0., 0., 0.);

        ${i[n-1]} = ${i[n-1]} + 1;
        if (${i[n-1]} < ${o[n-1]}) {
          result.g = getValue(${i});
        }

        ${i[n-2]} = ${i[n-2]} + 1;
        if (${i[n-2]} < ${o[n-2]}) {
          result.a = getValue(${i});
        }

        ${i[n-1]} = ${i[n-1]} - 1;
        if (${i[n-2]} < ${o[n-2]} &&
            ${i[n-1]} < ${o[n-1]}) {
          result.b = getValue(${i});
        }
        setOutput(result);
      }
    `}};function nh(r,t,e){let o=r.indexOf(t);return r.map((s,i)=>i===o?`${s} - ${e}`:s).join()}function fa(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.texData.get(o.dataId);return he({inputs:{x:n.complexTensorInfos.imag},backend:e})}var A1={kernelName:ja,backendName:"webgl",kernelFunc:fa};function cc(r,t,e){let o=r[0].dtype;if(o==="complex64"){let m=r.map(y=>_n({inputs:{input:y},backend:e})),d=r.map(y=>fa({inputs:{input:y},backend:e})),h=cc(m,t,e),g=cc(d,t,e),x=xr({inputs:{real:h,imag:g},backend:e});return m.forEach(y=>e.disposeIntermediateTensorInfo(y)),d.forEach(y=>e.disposeIntermediateTensorInfo(y)),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),x}let n=e.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let m=r.map(C=>{let S=[-1,b.sizeFromShape(C.shape.slice(t))];return Z({inputs:{x:C},backend:e,attrs:{shape:S}})}),d=m.map(C=>({vals:e.readSync(C.dataId),shape:C.shape})),h=v.computeOutShape(m.map(C=>C.shape),1),g=m[0].shape[0]===1,x=FS(d,h,o,g),y=v.computeOutShape(r.map(C=>C.shape),t),w=e.makeTensorInfo(y,o,x);return m.forEach(C=>e.disposeIntermediateTensorInfo(C)),w}let s=r.filter(m=>b.sizeFromShape(m.shape)>0),i=O().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let m=i?new Pe(r[0].shape,qo):new hr(r[0].shape,qo);return e.runWebGLProgram(m,r,o)}let a=O().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>a){let m=[];for(let h=0;h<s.length;h+=a){let g=s.slice(h,h+a);m.push(cc(g,t,e))}let d=cc(m,t,e);for(let h of m)e.disposeIntermediateTensorInfo(h);return d}if(i){let m=new sh(s.map(d=>d.shape),t);return e.runWebGLProgram(m,s,o)}let{tensors2D:l,outShape:c}=gB(s,t,e),u=new oh(l.map(m=>m.shape)),p=e.runWebGLProgram(u,l,o);l.forEach(m=>e.disposeIntermediateTensorInfo(m));let f=Z({inputs:{x:p},attrs:{shape:c},backend:e});return e.disposeIntermediateTensorInfo(p),f}function gB(r,t,e){let o=v.computeOutShape(r.map(s=>s.shape),t);return{tensors2D:r.map(s=>Z({inputs:{x:s},attrs:{shape:[-1,b.sizeFromShape(s.shape.slice(t))]},backend:e})),outShape:o}}function aC(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=b.parseAxisParam(n,t[0].shape)[0],i=t.map(c=>c.shape);v.assertParamsConsistent(i,s);let a=v.computeOutShape(t.map(c=>c.shape),s);if(b.sizeFromShape(a)===0)return e.makeTensorInfo(a,t[0].dtype,[]);let l=t.filter(c=>b.sizeFromShape(c.shape)>0);return l.length===1?he({inputs:{x:l[0]},backend:e}):cc(l,s,e)}var R1={kernelName:rs,backendName:"webgl",kernelFunc:aC};var uc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=t.outShape;let i=t.padInfo.top,a=t.padInfo.left,l=t.strideHeight,c=t.strideWidth,u=t.dilationHeight,p=t.dilationWidth,f=t.filterHeight,m=t.filterWidth,d=Math.floor(t.inChannels/4)*4,h=t.inChannels%4,g=t.dataFormat==="channelsLast",x=g?1:2,y=g?2:3,w=g?3:1,C="",I="";o&&(n?C=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?C=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:C=`
          float activation(float x) {
            ${o}
          }
        `,I="result = activation(result);");let S=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${C}

      const ivec2 strides = ivec2(${l}, ${c});
      const ivec2 pads = ivec2(${i}, ${a});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${w}];

        ivec2 xRCCorner =
            ivec2(coords[${x}], coords[${y}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${f}; wR++) {
          int xR = xRCorner + wR * ${u};

          if (xR < 0 || xR >= ${t.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${m}; wC++) {
            int xC = xCCorner + wC * ${p};

            if (xC < 0 || xC >= ${t.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${g}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${h===1}) {

              if (${g}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${h===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${g}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${h===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${g}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${S}
        ${I}
        setOutput(result);
      }
    `}},ih=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let e=t.padInfo.front,o=t.padInfo.top,n=t.padInfo.left,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,l=t.dilationDepth,c=t.dilationHeight,u=t.dilationWidth,p=t.filterDepth,f=t.filterHeight,m=t.filterWidth,d=Math.floor(t.inChannels/4)*4,h=t.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${i}, ${a});
      const ivec3 pads = ivec3(${e}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${p}; wF++) {
          int xF = xFCorner + wF * ${l};

          if (xF < 0 || xF >= ${t.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${f}; wR++) {
            int xR = xRCorner + wR * ${c};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m}; wC++) {
              int xC = xCCorner + wC * ${u};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${h===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${h===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${h===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var pc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Vt(this.outputShape.length);let i=t.padInfo.left,a=t.strideWidth,l=t.dilationWidth,c=t.filterHeight,u=t.filterWidth,p=u,f=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let g=0;g<u;g++)f+=`
           vec4 xTexelC${g*2};
           int xTexelC${g*2}Ready;
           vec4 xTexelC${g*2+1};
           int xTexelC${g*2+1}Ready;
           vec4 xC${g};`;f+=`
     for (int r = 0; r < ${c}; r++) {
      for (int d1 = 0; d1 < ${t.inChannels}; d1 += 2) {
       `;for(let g=0;g<u;g++)f+=`
           xTexelC${g*2} = vec4(0.0);
           xTexelC${g*2}Ready = 0;
           xTexelC${g*2+1} = vec4(0.0);
           xTexelC${g*2+1}Ready = 0;
           xC${g} = vec4(0.0);`;f+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let g=0;g<(p+1)/2;g++){let x=g*2;if(f+=`
           xC = xCCorner + ${x*l};
           `,a===1){if(x<u&&(i%2===1?(f+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }
               `,l===1&&x>0?f+=`
                 xC${x} = vec4(xTexelC${x-2}.zw, xTexelC${x}.xy);
                 `:f+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${x} = vec4(previous.zw, xTexelC${x}.xy);
                   } else {
                     xC${x} = vec4(0.0, 0.0, xTexelC${x}.xy);
                   }
                   `):f+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xC${x} = xTexelC${x};
                 `,x+1<u)){let y=i%2===0?b.nearestLargerEven(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(f+=`
                   xCOffset = xC + imod(pads[1], 2) + ${y};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                     xTexelC${x+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${x+1}.zw = vec2(0.0);
                     }
                     xTexelC${x+1}Ready = 1;
                   }
                   `,l>1?f+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${x+1} = vec4(previous.zw, xTexelC${x+1}.xy);
                     } else {
                      xC${x+1} = vec4(0.0, 0.0, xTexelC${x+1}.xy);
                     }
                     `:f+=`
                     xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.xy);
                     `):y===1?f+=`
                     xC${x+1} = xTexelC${x};
                     `:f+=`
                     xCOffset = xC + ${y};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                       xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${x+1}.zw = vec2(0.0);
                       }
                       xTexelC${x+1}Ready = 1;
                     }

                     xC${x+1} = xTexelC${x+1};
                     `}}else x<u&&(i%2===1?(f+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.0);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
               `,x+1<u&&(f+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${x+1} = vec4(xTexelC${x+1}.xy, final.xy);
                 `)):(f+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${x}Ready == 0) {
                   xTexelC${x} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${x}.zw = vec2(0.0);
                   }
                   xTexelC${x}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${x+1}Ready == 0) {
                   xTexelC${x+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${x+1}.zw = vec2(0.);
                   }
                   xTexelC${x+1}Ready = 1;
                 }

                 xC${x} = vec4(
                   xTexelC${x}.xy, xTexelC${x+1}.xy);
               `,x+1<u&&(f+=`
                   xC${x+1} = vec4(xTexelC${x}.zw, xTexelC${x+1}.zw);
                 `)));x<u&&(f+=`
             wTexel = getW(r, ${x}, d1, d2);
             dotProd += xC${x}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${t.inChannels}) {
               dotProd += xC${x}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,x+1<u&&(f+=`
               wTexel = getW(r, ${x+1}, d1, d2);
               dotProd += xC${x+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${t.inChannels}) {
                 dotProd += xC${x+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}f+=`
     }
   `,f+=`
     }
   `,f+=`
     }
   `;let m="",d="";o&&(n?m=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?m=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:m=`vec4 activation(vec4 x) {
           ${o}
         }`,d="result = activation(result);");let h=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${m}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${f}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${h}
         ${d}
         setOutput(result);
       }
     `}};var ah=class{constructor(t,e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=t,this.enableShapeUniforms=Vt(this.outputShape.length);let{dataFormat:o}=e,n=se(),s=o==="channelsLast",i=s?1:2,a=s?2:3,l=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${t[2]} && pos < ${t[1]}) {`,c="";for(let u=0;u<=1;u++)for(let p=0;p<=1;p++)c+=`
          blockIndex = rc.z + ${p};
          pos = rc.y + ${u};

          ${l}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${i}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${a}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${c}

        ${n.output} = result;
      }
    `}};function lh(r,t){let e=r.length;return e>=3?t?[...r.slice(0,-3),r[e-3]*r[e-2],r[e-1]]:[...r.slice(0,-3),r[e-3],r[e-2]*r[e-1]]:!t&&e===1&&r[0]>1?[r[0],1]:null}function ch({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:a=null}){let l=r.shape,c=o.texData.get(r.dataId),u=e.inChannels,p=l[0]*l[1]*l[2],f=e.outChannels,m=e.dataFormat==="channelsLast",d=!1,h=!1,g,x=[];if(s!=null){let C=lh(s.shape,m);C!=null&&(s=Z({inputs:{x:s},backend:o,attrs:{shape:C}}),x.push(s))}if(n!=null){let C=lh(n.shape,m);C!=null&&(n=Z({inputs:{x:n},backend:o,attrs:{shape:C}}),x.push(n))}if(!((p===1||f===1)&&u>oC)&&c.isPacked&&m&&c.texture!=null&&l[2]%2!==0&&b.arraysEqual(c.shape.slice(-3),l.slice(-3))){let C=l[0]*l[1]*(l[2]+1),I={dataId:r.dataId,shape:[1,C,e.inChannels],dtype:r.dtype},S=c.shape;c.shape=c.shape.slice(),c.shape[c.shape.length-2]++,b.assert(sa(c.shape,I.shape),()=>`packed reshape ${c.shape} to ${I.shape} isn't free`);let E=Z({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}});x.push(E);let A=pa({a:I,b:E,backend:o,transposeA:d,transposeB:h,bias:n,activation:a,preluActivationWeights:s,leakyreluAlpha:i}),D=o.texData.get(A.dataId);b.assert(D.isPacked,()=>"batchMatMul result is expected to be packed"),c.shape=S,D.shape=e.outShape,g=he({inputs:{x:A},backend:o}),g.shape=e.outShape,x.push(A)}else{let C=e.outHeight*e.outWidth,I=Z({inputs:{x:r},backend:o,attrs:{shape:m?[e.batchSize,C,e.inChannels]:[e.batchSize,e.inChannels,C]}}),S=Z({inputs:{x:t},backend:o,attrs:{shape:[1,e.inChannels,e.outChannels]}}),E=pa({a:m?I:S,b:m?S:I,transposeA:!m,transposeB:h,backend:o,bias:n,activation:a,preluActivationWeights:s,leakyreluAlpha:i});g=Z({inputs:{x:E},backend:o,attrs:{shape:e.outShape}}),x.push(I),x.push(S),x.push(E)}for(let C of x)o.disposeIntermediateTensorInfo(C);return g}function uh({x:r,filter:t,convInfo:e,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:a=null}){let{filterWidth:l,filterHeight:c,inChannels:u,outWidth:p,outHeight:f,dataFormat:m}=e,d=m==="channelsLast",h=l*c*u,g=f*p,x=[e.batchSize,h,g],y=!0,w=!1,C=[];if(s!=null){let U=lh(s.shape,d);U!=null&&(s=Z({inputs:{x:s},backend:o,attrs:{shape:U}}),C.push(s))}if(n!=null){let U=lh(n.shape,d);U!=null&&(n=Z({inputs:{x:n},backend:o,attrs:{shape:U}}),C.push(n))}let I=Z({inputs:{x:t},backend:o,attrs:{shape:[1,h,b.sizeFromShape(t.shape)/h]}});C.push(I);let S=new ah(x,e),E=[r.shape,[e.padInfo.top,e.padInfo.left],[e.strideHeight,e.strideWidth],[e.dilationHeight,e.dilationWidth],[e.inChannels],[e.filterWidth*e.inChannels],[e.outWidth]],A=o.runWebGLProgram(S,[r],"float32",E),D=Z({inputs:{x:A},backend:o,attrs:{shape:x}});C.push(A),C.push(D);let _=n!=null,P=s!=null,z=a==="leakyrelu",B=a?Fn(a,!0):null,G=new lc(d?D.shape:I.shape,d?I.shape:D.shape,d?[e.batchSize,g,e.outChannels]:[e.batchSize,e.outChannels,g],y,w,_,B,P,z),V=d?[D,I]:[I,D];if(n&&V.push(n),P&&V.push(s),z){let U=o.makeTensorInfo([],"float32",b.createScalarValue(i,"float32"));V.push(U),C.push(U)}let H=o.runWebGLProgram(G,V,"float32"),j=Z({inputs:{x:H},backend:o,attrs:{shape:e.outShape}});C.push(H);for(let U of C)o.disposeIntermediateTensorInfo(U);return j}function xB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dataFormat:l,dilations:c,dimRoundingMode:u}=o,p=v.convertConv2DDataFormat(l),f=v.computeConv2DInfo(n.shape,s.shape,i,c,a,u,!1,p),m;if(f.filterHeight===1&&f.filterWidth===1&&f.dilationHeight===1&&f.dilationWidth===1&&f.strideHeight===1&&f.strideWidth===1&&(f.padInfo.type==="SAME"||f.padInfo.type==="VALID"))m=ch({x:n,filter:s,convInfo:f,backend:e});else if(f.strideWidth<=2&&p==="channelsLast"&&O().getBool("WEBGL_EXP_CONV")){let h=new pc(f),g=[[f.padInfo.top,f.padInfo.left],[f.strideHeight,f.strideWidth],[f.dilationHeight,f.dilationWidth],[f.inHeight,f.inWidth]];m=e.runWebGLProgram(h,[n,s],"float32",g)}else if(O().getBool("WEBGL_CONV_IM2COL"))m=uh({x:n,filter:s,convInfo:f,backend:e});else{let h=new uc(f);m=e.runWebGLProgram(h,[n,s],"float32")}let d=Z({inputs:{x:m},backend:e,attrs:{shape:f.outShape}});return e.disposeIntermediateTensorInfo(m),d}var D1={kernelName:os,backendName:"webgl",kernelFunc:xB};var ph=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,i=t.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              ${i?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},fh=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=t.dataFormat==="channelsLast",a=e-1-t.padInfo.top,l=o-1-t.padInfo.left,c=i?1:2,u=i?2:3,p=i?3:1;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${p}];

        ivec2 dyCorner = ivec2(coords[${c}], coords[${u}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${t.outChannels}; d2++) {

              if (${i}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},mh=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.padInfo.front,i=t.padInfo.top,a=t.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yF = 0; yF < ${t.outDepth}; yF++) {
            int xF = wF + yF * ${e} - ${s};

            if (xF < 0 || xF >= ${t.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${t.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${i};

              if (xR < 0 || xR >= ${t.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${t.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${a};

                if (xC < 0 || xC >= ${t.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},dh=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterDepth,o=t.filterHeight,n=t.filterWidth,s=t.strideDepth,i=t.strideHeight,a=t.strideWidth,l=e-1-t.padInfo.front,c=o-1-t.padInfo.top,u=n-1-t.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${l}, ${c}, ${u});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${e}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${t.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${e} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${a}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${t.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function bB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,pad:a,dataFormat:l,dimRoundingMode:c,filterShape:u}=o,p=v.convertConv2DDataFormat(l),f=v.computeConv2DInfo(n.shape,u,i,1,a,c,!1,p),m=new ph(f);return e.runWebGLProgram(m,[n,s],"float32")}var F1={kernelName:Oa,backendName:"webgl",kernelFunc:bB};var hh=class{constructor(t){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=t.inShape,this.enableShapeUniforms=Vt(this.outputShape.length);let e=t.filterHeight,o=t.filterWidth,n=e-1-t.padInfo.top,s=o-1-t.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${n}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            int wCPerm = ${o} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${t.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${t.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${t.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function yB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:i,strides:a,pad:l,dataFormat:c,dimRoundingMode:u}=o,p=v.convertConv2DDataFormat(c),f=v.computeConv2DInfo(i,s.shape,a,1,l,u,!1,p);if(O().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&p==="channelsLast"){let m=[[f.strideHeight,f.strideWidth]],d=new hh(f);return e.runWebGLProgram(d,[n,s],"float32",m)}else{let m=new fh(f);return e.runWebGLProgram(m,[n,s],"float32")}}var _1={kernelName:ns,backendName:"webgl",kernelFunc:yB};function CB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l}=o,c=v.computeConv3DInfo(n.shape,s.shape,i,l,a),u=new ih(c);return e.runWebGLProgram(u,[n,s],"float32")}var O1={kernelName:ss,backendName:"webgl",kernelFunc:CB};function wB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,pad:a,filterShape:l}=o,c=v.computeConv3DInfo(n.shape,l,i,1,a),u=new mh(c);return e.runWebGLProgram(u,[n,s],"float32")}var M1={kernelName:Ma,backendName:"webgl",kernelFunc:wB};function IB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:i,strides:a,inputShape:l}=o,c=v.computeConv3DInfo(l,s.shape,a,1,i),u=new dh(c);return e.runWebGLProgram(u,[n,s],"float32")}var L1={kernelName:La,backendName:"webgl",kernelFunc:IB};var vB=ro+`
  return cos(x);
`,SB=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${Nr}
  return result;
`,kB=ut({opSnippet:vB,packedOpSnippet:SB}),P1={kernelName:"Cos",backendName:"webgl",kernelFunc:kB};var TB=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,NB=ut({opSnippet:TB}),z1={kernelName:on,backendName:"webgl",kernelFunc:NB};var gh=class{constructor(t,e,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[i,a,l,c]=t,[u]=e,[p,f]=o;this.outputShape=[u,p,f,c];let m=n==="bilinear"?1:0,[d,h]=[`${a-1}.0`,`${l-1}.0`],[g,x,y]=p>1?[`${(a-1)/(p-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[w,C,I]=f>1?[`${(l-1)/(f-1)}`,"(x2-x1) * width_ratio",`x1*${h} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${h}`];this.userCode=`
      const float height_ratio = float(${g});
      const float width_ratio = float(${w});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${i}) {
          return;
        }

        float height_scale = ${x};
        float width_scale = ${C};

        float in_y = ${y};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${I};
        if( in_x < 0.0 || in_x > ${h} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${m} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var EB=r=>{let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:i}=t,{cropSize:a,method:l,extrapolationValue:c}=o,u=new gh(n.shape,s.shape,a,l,c);return e.runWebGLProgram(u,[n,s,i],"float32")},B1={kernelName:za,backendName:"webgl",kernelFunc:EB};var ma;(function(r){r.Prod="*",r.Sum="+"})(ma||(ma={}));var Wu=class{constructor(t,e,o,n){this.op=t,this.outputShape=e,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,i=this.op===ma.Prod?"1.0":"0.0",a=o?i:`getX(${V1(s,"coords",this.op)})`,l=this.outputShape[this.outputShape.length-1],c="",u="";o?(c=n?`end != ${l-1}`:"end != 0",u=n?"end + 1":"end - 1"):(c=n?`end + pow2 < ${l}`:"end >= pow2",u=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${It(s)} coords = getOutputCoords();
        int end = ${G1(s,"coords",this.op)};
        float val = ${a};
        int pow2 = int(pow(2.0, index));
        if (${c}) {
          int idx = ${u};
          ${G1(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${V1(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function V1(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.x, ${t}.y`;if(r===3)return`${t}.x, ${t}.y, ${t}.z`;if(r===4)return`${t}.x, ${t}.y, ${t}.z, ${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function G1(r,t,e){if(r===1)return`${t}`;if(r===2)return`${t}.y`;if(r===3)return`${t}.z`;if(r===4)return`${t}.w`;throw new Error(`Cumulative ${e} for rank ${r} is not yet supported`)}function xh(r,t,e,o,n,s){let i=t.shape.length,a=v.getAxesPermutation([o],i),l=t;a!=null&&(l=te({inputs:{x:t},backend:e,attrs:{perm:a}}));let c=v.getInnerMostAxes(1,i)[0];if(c!==i-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${t.shape.length-1} but got axis=${o}`);let u=l.shape[c],p=he({inputs:{x:l},backend:e});for(let f=0;f<=Math.ceil(Math.log2(u))-1;f++){let m=new Wu(r,l.shape,!1,s),d=[[f]],h=p;p=e.runWebGLProgram(m,[p],p.dtype,d),e.disposeIntermediateTensorInfo(h)}if(n){let f=new Wu(r,l.shape,n,s),m=p;p=e.runWebGLProgram(f,[p],p.dtype),e.disposeIntermediateTensorInfo(m)}if(a!=null){let f=v.getUndoAxesPermutation(a),m=te({inputs:{x:p},backend:e,attrs:{perm:f}});return e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(l),m}return p}function $B(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;return xh(ma.Prod,n,e,s,i,a)}var W1={kernelName:Pa,backendName:"webgl",kernelFunc:$B};function AB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;return xh(ma.Sum,n,e,s,i,a)}var U1={kernelName:is,backendName:"webgl",kernelFunc:AB};function RB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:i,binaryOutput:a}=o;if(n.shape.length===1){let l=e.readSync(n.dataId),c=e.readSync(s.dataId),u=Dd(l,c,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,u)}else if(n.shape.length===2){let l=e.bufferSync(n),c=e.bufferSync(s),u=$S(l,c,i,a);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var H1={kernelName:Ba,backendName:"webgl",kernelFunc:RB};var bh=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=t,this.blockSize=e,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${e};
      int offset_h = imod(h, ${e});
      int in_w = w / ${e};
      int offset_w = imod(w, ${e});
      int offset_d = (offset_h * ${e} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function DB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:i}=o,a=n.shape[0],l=i==="NHWC"?n.shape[1]:n.shape[2],c=i==="NHWC"?n.shape[2]:n.shape[3],u=i==="NHWC"?n.shape[3]:n.shape[1],p=l*s,f=c*s,m=u/(s*s),d=i==="NHWC"?[a,p,f,m]:[a,m,p,f],h=new bh(d,s,i);return e.runWebGLProgram(h,[n],n.dtype)}var K1={kernelName:zf,backendName:"webgl",kernelFunc:DB};var fc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Vt(this.outputShape.length);let i=t.filterHeight,a=t.filterWidth,l=t.outChannels/t.inChannels,c="",u="";o&&(n?c=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?c=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:c=`
          float activation(float x) {
            ${o}
          }
        `,u="result = activation(result);");let p=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${c}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${l};
        int q = d2 - d1 * ${l};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${i}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${a}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${p}
        ${u}
        setOutput(result);
      }
    `}};var mc=class{constructor(t,e=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=t.outShape,this.enableShapeUniforms=Vt(this.outputShape.length);let i=t.outChannels/t.inChannels,a=t.padInfo.left,l=t.strideWidth,c=t.dilationWidth,u=t.filterHeight,p=t.filterWidth,f=p,m=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let x=0;x<p;x++)m+=`
          vec4 xTexelC${x*2};
          int xTexelC${x*2}Ready;
          vec4 xTexelC${x*2+1};
          int xTexelC${x*2+1}Ready;
          vec4 xC${x};`;m+=`
    for (int r = 0; r < ${u}; r++) {
      `;for(let x=0;x<p;x++)m+=`
          xTexelC${x*2} = vec4(0.0);
          xTexelC${x*2}Ready = 0;
          xTexelC${x*2+1} = vec4(0.0);
          xTexelC${x*2+1}Ready = 0;
          xC${x} = vec4(0.0);`;m+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let x=0;x<(f+1)/2;x++){let y=x*2;if(m+=`
          xC = xCCorner + ${y*c};
          `,l===1){if(y<p&&(a%2===1?(m+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }
              `,c===1&&y>0?m+=`
                xC${y} = vec4(xTexelC${y-2}.zw, xTexelC${y}.xy);
                `:m+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${y} = vec4(previous.zw, xTexelC${y}.xy);
                  } else {
                    xC${y} = vec4(0.0, 0.0, xTexelC${y}.xy);
                  }
                  `):m+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }

                xC${y} = xTexelC${y};
                `,y+1<p)){let w=a%2===0?b.nearestLargerEven(c):c;c%2===0&&a%2===1||c%2!==0&&a%2!==1?(m+=`
                  xCOffset = xC + imod(pads[1], 2) + ${w};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                    xTexelC${y+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${y+1}.zw = vec2(0.0);
                    }
                    xTexelC${y+1}Ready = 1;
                  }
                  `,c>1?m+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${y+1} = vec4(previous.zw, xTexelC${y+1}.xy);
                    } else {
                     xC${y+1} = vec4(0.0, 0.0, xTexelC${y+1}.xy);
                    }
                    `:m+=`
                    xC${y+1} = vec4(xTexelC${y}.zw, xTexelC${y+1}.xy);
                    `):w===1?m+=`
                    xC${y+1} = xTexelC${y};
                    `:m+=`
                    xCOffset = xC + ${w};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                      xTexelC${y+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${y+1}.zw = vec2(0.0);
                      }
                      xTexelC${y+1}Ready = 1;
                    }

                    xC${y+1} = xTexelC${y+1};
                    `}}else y<p&&(a%2===1?(m+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${y+1}Ready == 0) {
                  xTexelC${y+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${y+1}.zw = vec2(0.0);
                  }
                  xTexelC${y+1}Ready = 1;
                }

                xC${y} = vec4(xTexelC${y}.zw, xTexelC${y+1}.zw);
              `,y+1<p&&(m+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${y+1} = vec4(xTexelC${y+1}.xy, final.xy);
                `)):(m+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${y}Ready == 0) {
                  xTexelC${y} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${y}.zw = vec2(0.0);
                  }
                  xTexelC${y}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${y+1}Ready == 0) {
                  xTexelC${y+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${y+1}.zw = vec2(0.);
                  }
                  xTexelC${y+1}Ready = 1;
                }

                xC${y} = vec4(
                  xTexelC${y}.xy, xTexelC${y+1}.xy);
              `,y+1<p&&(m+=`
                  xC${y+1} = vec4(xTexelC${y}.zw, xTexelC${y+1}.zw);
                `)));y<p&&(m+=`
            wTexel = getW(r, ${y}, d1, q);
            dotProd += xC${y} * vec4(wTexel.xz, wTexel.xz);
          `,y+1<p&&(m+=`
              wTexel = getW(r, ${y+1}, d1, q);
              dotProd += xC${y+1} * vec4(wTexel.xz, wTexel.xz);
            `))}m+=`
    }
  `,m+=`
      }
    `;let d="",h="";o&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:d=`vec4 activation(vec4 x) {
          ${o}
        }`,h="result = activation(result);");let g=e?"result += getBiasAtOutCoords();":"";e&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${i};
        int q = d2 - d1 * ${i};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${m}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${g}
        ${h}
        setOutput(result);
      }
    `}};function FB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l,dimRoundingMode:c}=o,u=l;u==null&&(u=[1,1]),b.assert(v.eitherStridesOrDilationsAreOne(i,u),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${u}'`);let p=v.computeConv2DInfo(n.shape,s.shape,i,u,a,c,!0),f;O().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels===1?f=new mc(p):f=new fc(p);let m=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return e.runWebGLProgram(f,[n,s],"float32",m)}var q1={kernelName:as,backendName:"webgl",kernelFunc:FB};var yh=class{constructor(t){this.variableNames=["x","dy"],this.outputShape=t.filterShape;let e=t.strideHeight,o=t.strideWidth,n=t.padInfo.top,s=t.padInfo.left,i=t.outChannels/t.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${i} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${t.batchSize}; b++) {
          for (int yR = 0; yR < ${t.outHeight}; yR++) {
            int xR = wR + yR * ${e} - ${n};

            if (xR < 0 || xR >= ${t.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${t.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${t.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},Ch=class{constructor(t){this.variableNames=["dy","W"],this.outputShape=t.inShape;let e=t.filterHeight,o=t.filterWidth,n=t.strideHeight,s=t.strideWidth,i=e-1-t.padInfo.top,a=o-1-t.padInfo.left,l=t.outChannels/t.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${a});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${e}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${e} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${l}; dm++) {
              int d2 = d1 * ${l} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function _B(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,filterShape:u}=o,p=v.computeConv2DInfo(n.shape,u,i,a,l,c,!0),f=new yh(p);return e.runWebGLProgram(f,[n,s],"float32")}var j1={kernelName:Va,backendName:"webgl",kernelFunc:_B};function OB(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,inputShape:u}=o,p=v.computeConv2DInfo(u,s.shape,i,a,l,c,!0),f=new Ch(p);return e.runWebGLProgram(f,[n,s],"float32")}var X1={kernelName:Ga,backendName:"webgl",kernelFunc:OB};var wh=class{constructor(t){this.variableNames=["X"],this.outputShape=[t,t],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function MB(r){let{inputs:t,backend:e}=r,{x:o}=t,n=[...o.shape,...o.shape],s=b.sizeFromShape(o.shape),i=Z({inputs:{x:o},backend:e,attrs:{shape:[s]}}),a=new wh(s),l=e.runWebGLProgram(a,[i],i.dtype),c=Z({inputs:{x:l},backend:e,attrs:{shape:n}});return e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(l),c}var Y1={kernelName:Bf,backendName:"webgl",kernelFunc:MB};var Ih=class{constructor(t){this.variableNames=["x","W"],this.outputShape=t.outShape;let{inHeight:e,inWidth:o,padInfo:n,strideHeight:s,strideWidth:i,filterHeight:a,filterWidth:l,dilationHeight:c,dilationWidth:u}=t,{top:p,left:f}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${i});
      const ivec2 pads = ivec2(${p}, ${f});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${a}; h++) {
          int hIn = hBeg + h * ${c};

          if (hIn >= 0 && hIn < ${e}) {
            for (int w = 0; w < ${l}; w++) {
              int wIn = wBeg + w * ${u};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function LB(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l}=o,c=v.computeDilation2DInfo(n.shape,s.shape,i,a,"NHWC",l),u,p=new Ih(c);u=e.runWebGLProgram(p,[n,s],"float32");let f=Z({inputs:{x:u},backend:e,attrs:{shape:c.outShape}});return e.disposeIntermediateTensorInfo(u),f}var Z1={kernelName:Wa,backendName:"webgl",kernelFunc:LB};function PB(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:i,summedDims:a,idDims:l}=v.decodeEinsumEquation(n,s.length);v.checkEinsumDimSizes(i.length,l,s);let{path:c,steps:u}=v.getEinsumComputePath(a,l),p=u.length,f=null,m=i.length,d=[];for(let h=0;h<p;++h){for(let g of u[h]){let{permutationIndices:x,expandDims:y}=v.getEinsumPermutation(m,l[g]),w;v.isIdentityPermutation(x)?w=s[g]:(w=te({inputs:{x:s[g]},backend:e,attrs:{perm:x}}),d.push(w));let C=w.shape.slice();for(let I=0;I<y.length;++I)C.splice(y[I],0,1);b.arraysEqual(w.shape,C)||(w=Z({inputs:{x:w},backend:e,attrs:{shape:C}}),d.push(w)),f===null?f=w:(f=Vu({inputs:{a:w,b:f},backend:e}),d.push(f))}h<p-1&&(c[h]>=0&&(f=ua({inputs:{x:f},backend:e,attrs:{axis:c[h]-(i.length-m),keepDims:!1}}),d.push(f)),m--)}for(let h of d)h!==f&&e.disposeIntermediateTensorInfo(h);return f}var J1={kernelName:Ua,backendName:"webgl",kernelFunc:PB};var zB="return (x >= 0.0) ? x : (exp(x) - 1.0);",BB=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,VB=ut({opSnippet:zB,packedOpSnippet:BB}),Q1={kernelName:"Elu",backendName:"webgl",kernelFunc:VB};var GB="return (b >= 0.0) ? a : a * (b + 1.0);",WB=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,UB=r=>{let{inputs:t,backend:e}=r,{dy:o,y:n}=t,s=O().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Tr(WB,o.shape,n.shape):new gr(GB,o.shape,n.shape);return e.runWebGLProgram(s,[o,n],o.dtype)},tT={kernelName:Ha,backendName:"webgl",kernelFunc:UB};var HB=`
  return vec4(equal(a, b));
`,KB="return float(a == b);",qB=Ot({opSnippet:KB,packedOpSnippet:HB,dtype:"bool",cpuKernelImpl:_S}),eT={kernelName:bi,backendName:"webgl",kernelFunc:qB};var jB=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${v.ERF_P};
  float a1 = ${v.ERF_A1};
  float a2 = ${v.ERF_A2};
  float a3 = ${v.ERF_A3};
  float a4 = ${v.ERF_A4};
  float a5 = ${v.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,XB=ut({opSnippet:jB}),rT={kernelName:"Erf",backendName:"webgl",kernelFunc:XB};var YB=ro+`
  return exp(x);
`,ZB=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,lC=ut({opSnippet:YB,packedOpSnippet:ZB,cpuKernelImpl:OS,dtype:"float32"}),oT={kernelName:"Exp",backendName:"webgl",kernelFunc:lC};function vh(r){let{inputs:t,attrs:e,backend:o}=r,{dim:n}=e,{input:s}=t,i=s.shape.length,a=s.shape.slice(),l=n;return n<0&&(b.assert(-(i+1)<=n,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+n+1),a.splice(l,0,1),Z({inputs:{x:s},backend:o,attrs:{shape:a}})}var nT={kernelName:ls,backendName:"webgl",kernelFunc:vh};var sT="return exp(x) - 1.0;",JB=ut({opSnippet:sT,packedOpSnippet:sT,cpuKernelImpl:MS}),iT={kernelName:yi,backendName:"webgl",kernelFunc:JB};var Uu=class{constructor(t,e,o){this.variableNames=["real","imag"];let n=e[1];this.outputShape=e;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,i=o?`${n}.0`:"1.0",a;if(t==="real")a="return real * expR - imag * expI;";else if(t==="imag")a="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${t}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${a}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${i};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function Sh(r,t,e){let o=e.texData.get(r.dataId),n=b.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],i=n/s,a=Z({inputs:{x:r},backend:e,attrs:{shape:[i,s]}}),l=a.shape,c=new Uu("real",l,t),u=new Uu("imag",l,t),p=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:l},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:l}],f=e.runWebGLProgram(c,p,"float32"),m=e.runWebGLProgram(u,p,"float32"),d=xr({inputs:{real:f,imag:m},backend:e});e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(m);let h=Z({inputs:{x:d},backend:e,attrs:{shape:r.shape}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(d),h}function QB(r){let{inputs:t,backend:e}=r,{input:o}=t;return Sh(o,!1,e)}var aT={kernelName:"FFT",backendName:"webgl",kernelFunc:QB};var kh=class{constructor(t,e){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=t,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function On(r){let{backend:t,attrs:e}=r,{shape:o,value:n}=e,{dtype:s}=e;if(s=s||b.inferDtype(n),s==="string"){let i=b.getArrayFromDType(s,b.sizeFromShape(o));return i.fill(n),t.makeTensorInfo(o,s,i)}else{let i=new kh(o,n),a=[[n]];return t.runWebGLProgram(i,[],s,a)}}var lT={kernelName:Ka,backendName:"webgl",kernelFunc:On};var Th=class{constructor(t){this.variableNames=["Image"],this.outputShape=[];let e=t[2];this.outputShape=t,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${e} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${e}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var cT={kernelName:qa,backendName:"webgl",kernelFunc:({inputs:r,backend:t})=>{let{image:e}=r,o=t,n=new Th(e.shape);return o.runWebGLProgram(n,[e],e.dtype)}};var uT="return floor(x);",tV=ut({opSnippet:uT,packedOpSnippet:uT,cpuKernelImpl:LS}),pT={kernelName:sn,backendName:"webgl",kernelFunc:tV};var eV=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,rV=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,oV=Ot({opSnippet:eV,packedOpSnippet:rV,dtype:"int32"}),fT={kernelName:an,backendName:"webgl",kernelFunc:oV};var Nh=class{constructor(t){this.variableNames=["A"];let e=se(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${e.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var Eh=class{constructor(t){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let e=se(),[o,n]=t;this.outputShape=t,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${e.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${e.output} = result;
      }
    `}};var mT={kernelName:tu,backendName:"webgl",kernelFunc:nV},dc,uC=O().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function nV(r){let{inputs:t,backend:e,attrs:o}=r,{pixels:n}=t,{numChannels:s}=o,i=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,a=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[l,c]=i?[n.videoWidth,n.videoHeight]:[n.width,n.height],u=[c,l],p=[c,l,s];if(a||i){let h=O().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(dc==null||h!==uC)&&(uC=h,dc=document.createElement("canvas").getContext("2d",{willReadFrequently:uC})),dc.canvas.width=l,dc.canvas.height=c,dc.drawImage(n,0,0,l,c),n=dc.canvas}let f=e.makeTensorInfo(u,"int32");e.texData.get(f.dataId).usage=Ke.PIXELS,e.gpgpu.uploadPixelDataToTexture(e.getTexture(f.dataId),n);let m=O().getBool("WEBGL_PACK")?new Eh(p):new Nh(p),d=e.runWebGLProgram(m,[f],"int32");return e.disposeData(f.dataId),d}function sV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:f,activation:m,leakyreluAlpha:d}=o,h=v.convertConv2DDataFormat(u),g=v.computeConv2DInfo(n.shape,s.shape,l,p,c,f,!1,h),x,y=[],w=i!=null,C=a!=null,I=m==="leakyrelu",S=()=>{let A=[n,s],D=(_,P)=>{if(P==="NCHW"&&_.shape.length===1&&_.shape[0]!==1){let z=Z({inputs:{x:_},backend:e,attrs:{shape:[_.shape[0],1,1]}});return y.push(z),z}return _};if(w&&A.push(D(i,u)),C&&A.push(D(a,u)),I){let _=e.makeTensorInfo([],"float32",b.createScalarValue(d,"float32"));A.push(_),y.push(_)}return A};if(g.filterHeight===1&&g.filterWidth===1&&g.dilationHeight===1&&g.dilationWidth===1&&g.strideHeight===1&&g.strideWidth===1&&(g.padInfo.type==="SAME"||g.padInfo.type==="VALID"))x=ch({x:n,filter:s,convInfo:g,backend:e,bias:i,activation:m,preluActivationWeights:a,leakyreluAlpha:d});else if(g.strideWidth<=2&&h==="channelsLast"&&O().getBool("WEBGL_EXP_CONV")){let A=m?Fn(m,!0):null,D=new pc(g,w,A,C,I),_=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],P=S();x=e.runWebGLProgram(D,P,"float32",_)}else if(O().getBool("WEBGL_CONV_IM2COL"))x=uh({x:n,filter:s,convInfo:g,backend:e,bias:i,activation:m,preluActivationWeights:a,leakyreluAlpha:d});else{let A=m?Fn(m,!1):null,D=new uc(g,w,A,C,I),_=S();x=e.runWebGLProgram(D,_,"float32")}let E=Z({inputs:{x},backend:e,attrs:{shape:g.outShape}});return y.push(x),y.forEach(A=>e.disposeIntermediateTensorInfo(A)),E}var dT={kernelName:Fi,backendName:"webgl",kernelFunc:sV};function iV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dilations:u,dimRoundingMode:p,activation:f,leakyreluAlpha:m}=o,d=[],h=u;h==null&&(h=[1,1]),b.assert(v.eitherStridesOrDilationsAreOne(l,h),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${l} and dilations '${h}'`);let g=v.computeConv2DInfo(n.shape,s.shape,l,h,c,p,!0),x=O().getBool("WEBGL_PACK_DEPTHWISECONV")&&g.strideWidth<=2&&g.outChannels/g.inChannels===1,y=f?Fn(f,x):null,w=[n,s],C=i!=null,I=a!=null,S=f==="leakyrelu";if(C&&w.push(i),I&&w.push(a),S){let _=e.makeTensorInfo([],"float32",b.createScalarValue(m,"float32"));w.push(_),d.push(_)}let E;x?E=new mc(g,C,y,I,S):E=new fc(g,C,y,I,S);let A=[[g.padInfo.top,g.padInfo.left],[g.strideHeight,g.strideWidth],[g.dilationHeight,g.dilationWidth],[g.inHeight,g.inWidth]],D=e.runWebGLProgram(E,w,"float32",A);return d.forEach(_=>e.disposeIntermediateTensorInfo(_)),D}var hT={kernelName:_i,backendName:"webgl",kernelFunc:iV};var $h=class{constructor(t,e,o,n){this.sliceDim=t,this.strides=e,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=It(o.length),i=`
    int index;`;for(let a=0;a<this.sliceDim;a++)i+=`
          index = round(getIndices(coords[0], ${a}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[a]};
          flattenIndex += index * ${this.strides[a]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${i}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function aV(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=n.shape,i=s[s.length-1],a=b.sizeFromShape(o.shape),[l,c,u,p]=v.prepareAndValidate(o,n),f=Z({inputs:{x:n},backend:e,attrs:{shape:[c,i]}}),m=Z({inputs:{x:o},backend:e,attrs:{shape:[b.sizeFromShape(o.shape)/u,u]}});if(e.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let x=e.readSync(n.dataId),y=e.bufferSync(o),w=PS(x,y,o.dtype,c,i,u,p,o.shape,a);return e.makeTensorInfo(l,o.dtype,w.values)}let d=new $h(i,p,[c,u],o.shape),h=e.runWebGLProgram(d,[m,f],m.dtype),g=Z({inputs:{x:h},backend:e,attrs:{shape:l}});return e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(h),g}var gT={kernelName:Vf,backendName:"webgl",kernelFunc:aV};var Ah=class{constructor(t,e){this.variableNames=["A","indices"],this.outputShape=e,this.rank=e.length;let o=It(this.rank),n=lV(t,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${t[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function lV(r,t){let e=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${e[n]}`);return o.join()}function pC(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:i,batchDims:a}=o,l=b.parseAxisParam(i,n.shape)[0];if(O().get("DEBUG")){let y=e.readSync(s.dataId),w=n.shape[l];for(let C=0;C<y.length;++C){let I=y[C];b.assert(I<=w-1&&I>=0,()=>`GatherV2: the index value ${I} is not in [0, ${w-1}]`)}}let c=v.segment_util.collectGatherOpShapeInfo(n,s,l,a),u=b.sizeFromShape(s.shape),p=[],f=Z({inputs:{x:n},backend:e,attrs:{shape:[c.batchSize,c.outerSize,c.dimSize,c.sliceSize]}}),m=Z({inputs:{x:s},backend:e,attrs:{shape:[c.batchSize,u/c.batchSize]}});p.push(f),p.push(m);let d=[c.batchSize,c.outerSize,u/c.batchSize,c.sliceSize];if(e.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let y=e.bufferSync(m),w=e.bufferSync(f),C=zS(w,y,d);return p.forEach(I=>e.disposeIntermediateTensorInfo(I)),e.makeTensorInfo(c.outputShape,C.dtype,C.values)}let h=new Ah(f.shape,d),g=e.runWebGLProgram(h,[f,m],f.dtype);p.push(g);let x=Z({inputs:{x:g},backend:e,attrs:{shape:c.outputShape}});return p.forEach(y=>e.disposeIntermediateTensorInfo(y)),x}var xT={kernelName:us,backendName:"webgl",kernelFunc:pC};var cV="return float(a > b);",uV=`
  return vec4(greaterThan(a, b));
`,pV=Ot({opSnippet:cV,packedOpSnippet:uV,cpuKernelImpl:BS,dtype:"bool"}),bT={kernelName:Ci,backendName:"webgl",kernelFunc:pV};var fV="return float(a >= b);",mV=`
  return vec4(greaterThanEqual(a, b));
`,dV=Ot({opSnippet:fV,packedOpSnippet:mV,dtype:"bool",cpuKernelImpl:VS}),yT={kernelName:ln,backendName:"webgl",kernelFunc:dV};function hV(r){let{inputs:t,backend:e}=r,{input:o}=t;return Sh(o,!0,e)}var CT={kernelName:Gf,backendName:"webgl",kernelFunc:hV};var gV="return float(!isnan(x) && !isinf(x));",xV=ut({opSnippet:gV,dtype:"bool"}),wT={kernelName:wi,backendName:"webgl",kernelFunc:xV};var bV="return float(isinf(x));",yV=ut({opSnippet:bV,dtype:"bool"}),IT={kernelName:Ii,backendName:"webgl",kernelFunc:yV};var CV="return float(isnan(x));",wV=ut({opSnippet:CV,dtype:"bool"}),vT={kernelName:vi,backendName:"webgl",kernelFunc:wV};var IV="return float(a < b);",vV=`
  return vec4(lessThan(a, b));
`,SV=Ot({opSnippet:IV,packedOpSnippet:vV,cpuKernelImpl:GS,dtype:"bool"}),ST={kernelName:Si,backendName:"webgl",kernelFunc:SV};var kV="return float(a <= b);",TV=`
  return vec4(lessThanEqual(a, b));
`,NV=Ot({opSnippet:kV,packedOpSnippet:TV,cpuKernelImpl:WS,dtype:"bool"}),kT={kernelName:ki,backendName:"webgl",kernelFunc:NV};function EV(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,i=US(o,n,s);return t.makeTensorInfo([i.length],"float32",i)}var TT={kernelName:Wf,backendName:"webgl",kernelFunc:EV};var $V=ro+`
  return x < 0.0 ? 0./0. : log(x);
`,AV=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,RV=ut({opSnippet:$V,packedOpSnippet:AV,cpuKernelImpl:HS}),NT={kernelName:"Log",backendName:"webgl",kernelFunc:RV};var DV=ro+`
  return log(1.0 + x);
`,FV=ut({opSnippet:DV}),ET={kernelName:cn,backendName:"webgl",kernelFunc:FV};var _V="return float(a >= 1.0 && b >= 1.0);",OV=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,MV=Ot({opSnippet:_V,packedOpSnippet:OV,dtype:"bool"}),$T={kernelName:Ti,backendName:"webgl",kernelFunc:MV};var LV="return float(!(x >= 1.0));",PV=ut({opSnippet:LV}),AT={kernelName:Ni,backendName:"webgl",kernelFunc:PV};var zV="return float(a >= 1.0 || b >= 1.0);",BV=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,VV=Ot({opSnippet:zV,packedOpSnippet:BV,dtype:"bool"}),RT={kernelName:Jc,backendName:"webgl",kernelFunc:VV};var Rh=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[];let i=e,a=t[3]-1;this.outputShape=t;let l,c=`float(${o}) + float(${n}) * sum`;s===.5?l=`inversesqrt(${c})`:s===1?l=`1.0/(${c})`:l=`exp(log(${c}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${i}; j <= ${i}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${a}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${l};
        setOutput(val);
      }
    `}};var Dh=class{constructor(t,e,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let i=e,a=t[3]-1;this.outputShape=t;let l,c=`float(${o}) + float(${n}) * sum`;s===.5?l=`inversesqrt(${c})`:s===1?l=`1.0/(${c})`:l=`exp(log(${c}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${i};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${i}; j <= ${i}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${a}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${l};
        setOutput(result);
      }
    `}};var GV=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:i,alpha:a,beta:l}=o,c=O().getBool("WEBGL_PACK_NORMALIZATION")?new Dh(n.shape,s,i,a,l):new Rh(n.shape,s,i,a,l);return e.runWebGLProgram(c,[n],n.dtype)},DT={kernelName:"LRN",backendName:"webgl",kernelFunc:GV};var _h=class{constructor(t,e,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=t,this.depth=t[3],this.depthRadius=e,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${e})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${e} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var WV=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:i}=t,{depthRadius:a,bias:l,alpha:c,beta:u}=o,p=new _h(n.shape,a,l,c,u);return e.runWebGLProgram(p,[n,s,i],n.dtype)},FT={kernelName:Xa,backendName:"webgl",kernelFunc:WV};function _T(r,t,e,o){let n=b.sizeFromShape(t),i=b.sizeFromShape(r.shape)/n,a=Z({inputs:{x:r},attrs:{shape:[i,n]},backend:o}),l=Er(a,r.dtype,"max",o),c=Z({inputs:{x:l},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(a),o.disposeIntermediateTensorInfo(l),c}function fC(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=v.getAxesPermutation(c,a),p=u!=null,f=e.shouldExecuteOnCPU([n]),m=n;if(p){if(f){let w=e.texData.get(m.dataId).values,C=new Array(a);for(let E=0;E<C.length;E++)C[E]=n.shape[u[E]];let I=ca(w,n.shape,n.dtype,u,C);m=e.makeTensorInfo(C,n.dtype);let S=e.texData.get(m.dataId);S.values=I}else m=qs(n,u,e);c=v.getInnerMostAxes(c.length,a)}v.assertAxesAreInnerMostDims("max",c,a);let[d,h]=v.computeOutAndReduceShapes(m.shape,c),g=d;i&&(g=v.expandShapeToKeepDim(d,l));let x;if(f){let w=e.texData.get(m.dataId).values,C=KS(w,b.sizeFromShape(h),g,n.dtype);x=e.makeTensorInfo(g,n.dtype);let I=e.texData.get(x.dataId);I.values=C}else x=_T(m,h,g,e);return p&&e.disposeIntermediateTensorInfo(m),x}var OT={kernelName:"Max",backendName:"webgl",kernelFunc:fC};var UV=ac+`
  return max(a, b);
`,HV=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Nr+`
  return result;
`,KV=Ot({opSnippet:UV,packedOpSnippet:HV,cpuKernelImpl:qS}),MT={kernelName:un,backendName:"webgl",kernelFunc:KV};function qV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;Ho(n,"maxPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;b.assert(v.eitherStridesOrDilationsAreOne(i,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=v.computePool2DInfo(n.shape,s,i,c,a,l);if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))return he({inputs:{x:n},backend:e});let p=new wo(u,"max",!1);return e.runWebGLProgram(p,[n],n.dtype)}var LT={kernelName:fs,backendName:"webgl",kernelFunc:qV};function jV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:i,pad:a,dataFormat:l,dimRoundingMode:c}=o,u=[1,1,1],p=v.computePool3DInfo(n.shape,s,i,u,a,c,l),f=new js(p,"max",!1);return e.runWebGLProgram(f,[n],n.dtype)}var PT={kernelName:ms,backendName:"webgl",kernelFunc:jV};var Oh=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideHeight,o=t.strideWidth,n=t.dilationHeight,s=t.effectiveFilterHeight,i=t.effectiveFilterWidth,a=s-1-t.padInfo.top,l=i-1-t.padInfo.left,c=s*i-1;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${e}.0;

          if (dyR < 0.0 || dyR >= ${t.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${i}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${c} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${i} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},Mh=class{constructor(t){this.variableNames=["dy","maxPos"],this.outputShape=t.inShape;let e=t.strideDepth,o=t.strideHeight,n=t.strideWidth,s=t.dilationDepth,i=t.dilationHeight,a=t.dilationWidth,l=t.effectiveFilterDepth,c=t.effectiveFilterHeight,u=t.effectiveFilterWidth,p=l-1-t.padInfo.front,f=c-1-t.padInfo.top,m=u-1-t.padInfo.left,d=l*c*u-1;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${f}, ${m});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${l};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${e}.0;

          if (dyD < 0.0 || dyD >= ${t.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${c};
              wR += ${i}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${t.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${u};
                wC += ${a}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${t.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${c} * ${u} +
                  wR * ${u} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function XV(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,i=s,{filterSize:a,strides:l,pad:c,dimRoundingMode:u}=o,p=[1,1,1],f=v.computePool3DInfo(i.shape,a,l,p,c,u),m=new js(f,"max",!0),d=e.runWebGLProgram(m,[i],i.dtype),h=new Mh(f),g=e.runWebGLProgram(h,[n,d],i.dtype);return e.disposeIntermediateTensorInfo(d),g}var zT={kernelName:Za,backendName:"webgl",kernelFunc:XV};function YV(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:i}=t,a=s;Ho([s,i],"maxPoolGrad");let{filterSize:l,strides:c,pad:u,dimRoundingMode:p}=o,f=v.computePool2DInfo(a.shape,l,c,1,u,p),m=!0,d=new wo(f,"max",m),h=e.runWebGLProgram(d,[a],a.dtype),g=new Oh(f),x=e.runWebGLProgram(g,[n,h],a.dtype);return e.disposeIntermediateTensorInfo(h),x}var BT={kernelName:Ya,backendName:"webgl",kernelFunc:YV};function VT(r,t,e,o){let n=new wo(e,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new wo(e,"max",!0,!0,t);let i=o.runWebGLProgram(n,[r],"float32");return[s,i]}var GT={kernelName:Uf,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:i,includeBatchInIndex:a}=t,l=e;b.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let c=[1,1];b.assert(v.eitherStridesOrDilationsAreOne(s,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${c}'`);let u=v.computePool2DInfo(o.shape,n,s,c,i),[p,f]=VT(o,a,u,l);return[p,f]}};function WT(r,t,e,o){let n=b.sizeFromShape(t),i=b.sizeFromShape(r.shape)/n,a=Z({inputs:{x:r},attrs:{shape:[i,n]},backend:o}),l=Er(a,"float32","mean",o),c=Z({inputs:{x:l},attrs:{shape:e},backend:o});return o.disposeIntermediateTensorInfo(a),o.disposeIntermediateTensorInfo(l),c}var UT={kernelName:ds,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{keepDims:n,axis:s}=t,i=e,a=o.shape.length,l=b.parseAxisParam(s,o.shape),c=l,u=v.getAxesPermutation(c,a),p=u!=null,f=i.shouldExecuteOnCPU([o]),m=[],d=o;if(p){if(f){let C=i.texData.get(d.dataId).values,I=new Array(a);for(let A=0;A<I.length;A++)I[A]=o.shape[u[A]];let S=ca(C,o.shape,o.dtype,u,I);d=i.makeTensorInfo(I,o.dtype);let E=i.texData.get(d.dataId);E.values=S}else d=qs(o,u,i);m.push(d),c=v.getInnerMostAxes(c.length,a)}v.assertAxesAreInnerMostDims("sum",c,a);let[h,g]=v.computeOutAndReduceShapes(d.shape,c),x=h;n&&(x=v.expandShapeToKeepDim(h,l));let y=WT(d,g,x,i);for(let w of m)i.disposeIntermediateTensorInfo(w);return y}};function ZV(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=v.getAxesPermutation(c,a),p=n;u!=null&&(p=te({inputs:{x:n},backend:e,attrs:{perm:u}}),c=v.getInnerMostAxes(c.length,n.shape.length)),v.assertAxesAreInnerMostDims("min",c,a);let[f,m]=v.computeOutAndReduceShapes(p.shape,c),d=b.sizeFromShape(m),h=Z({inputs:{x:p},backend:e,attrs:{shape:[-1,d]}}),g=Er(h,h.dtype,"min",e),x;if(i){let y=v.expandShapeToKeepDim(f,l);x=Z({inputs:{x:g},backend:e,attrs:{shape:y}})}else x=Z({inputs:{x:g},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(g),u!=null&&e.disposeIntermediateTensorInfo(p),x}var HT={kernelName:"Min",backendName:"webgl",kernelFunc:ZV};var JV=ac+`
  return min(a, b);
`,QV=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Nr+`
  return result;
`,tG=Ot({opSnippet:JV,packedOpSnippet:QV,cpuKernelImpl:jS}),KT={kernelName:pn,backendName:"webgl",kernelFunc:tG};var Lh=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=e.map((u,p)=>u[0]+t[p]+u[1]);let n=t.length,s=It(n),i=e.map(u=>u[0]).join(","),a=e.map((u,p)=>u[0]+t[p]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),c=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${i};
        int end = ${a};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${c};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${c};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${a});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${c};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${c};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${l}));
      }
    `}};var Ph=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e.map((d,h)=>d[0]+t[h]+d[1]);let n=t.length,s=It(n),i=e.map(d=>d[0]).join(","),a=e.map((d,h)=>d[0]+t[h]).join(","),l=de("rc",n),c=de("source",n),u=`${l[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${c.slice(-2).join()})`,f=o==="reflect"?0:1,m="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${f};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${f};
        }
        source -= start;
      `;m=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${c.join()}), ${p});
        ${l[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${c.join()}), ${p});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${f}) +
                gte * ((end - 1) * 2 - source + ${f});
        source -= start;
      `;m=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${c.join()}), ${p});
        ${l[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${c.join()}), ${p});
        }
        rc = outputLoc;
        ${l[n-2]} += 1;
        if(${l[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${c.join()}), ${p});
          ${l[n-1]} += 1;
          if(${u}) {
            ${d}
            result[3] = getChannel(getX(${c.join()}), ${p});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${a});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${m}
        setOutput(result);
      }
    `}};var eG=({inputs:r,backend:t,attrs:e})=>{let{x:o}=r,{paddings:n,mode:s}=e,i=O().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Ph(o.shape,n,s):new Lh(o.shape,n,s);return t.runWebGLProgram(i,[o],o.dtype)},qT={kernelName:Ja,backendName:"webgl",kernelFunc:eG};var rG=`if (b == 0.0) return NAN;
  return mod(a, b);`,oG=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+Nr+`
  return result;
`,nG=Ot({opSnippet:rG,packedOpSnippet:oG}),jT={kernelName:"Mod",backendName:"webgl",kernelFunc:nG};var zh=class{constructor(t,e,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[t,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${e-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${e-1}));
      }
    `}};var sG=`
if (a == b) {
  return 1.0;
};
return a / b;`,iG=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,mC=Ot({opSnippet:sG,packedOpSnippet:iG,checkOutOfBounds:!0}),XT={kernelName:nn,backendName:"webgl",kernelFunc:mC};var YT="return a - b;",dC=Ot({opSnippet:YT,packedOpSnippet:YT,supportsComplex:!0,cpuKernelImpl:hk}),ZT={kernelName:"Sub",backendName:"webgl",kernelFunc:dC};function hC(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,i=b.parseAxisParam([s],n.shape),a=fC({inputs:{x:n},backend:e,attrs:{reductionIndices:i,keepDims:!1}}),l=v.expandShapeToKeepDim(a.shape,i),c=Z({inputs:{x:a},backend:e,attrs:{shape:l}}),u=dC({inputs:{a:n,b:c},backend:e}),p=lC({inputs:{x:u},backend:e}),f=ua({inputs:{x:p},backend:e,attrs:{axis:i,keepDims:!1}}),m=Z({inputs:{x:f},backend:e,attrs:{shape:l}}),d=mC({inputs:{a:p,b:m},backend:e});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(m),d}var JT={kernelName:Es,backendName:"webgl",kernelFunc:hC};function aG(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:i,normalized:a}=o,l=a?n:hC({inputs:{logits:n},backend:e,attrs:{dim:n.shape.length-1}}),c=l.shape[0],u=l.shape[1],p=new zh(c,u,s),f=[[i]],m=e.runWebGLProgram(p,[l],"int32",f);return a||e.disposeIntermediateTensorInfo(l),m}var QT={kernelName:Hf,backendName:"webgl",kernelFunc:aG};var lG=ke+`
  return -x;
`,cG=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function uG(r){let{inputs:t,backend:e}=r,{x:o}=t;if(e.shouldExecuteOnCPU([o])){let s=e.texData.get(o.dataId),[i,a]=YS(s.values,o.shape,o.dtype);return e.makeTensorInfo(a,o.dtype,i)}let n;return O().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new hr(o.shape,cG):n=new Pe(o.shape,lG),e.runWebGLProgram(n,[o],o.dtype)}var tN={kernelName:"Neg",backendName:"webgl",kernelFunc:uG};var pG=He.nonMaxSuppressionV3Impl;function fG(r){v.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),{selectedIndices:p}=pG(c,u,i,a,l);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var eN={kernelName:Qa,backendName:"webgl",kernelFunc:fG};var mG=He.nonMaxSuppressionV4Impl;function dG(r){v.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,padToMaxOutputSize:c}=o,u=e.readSync(n.dataId),p=e.readSync(s.dataId),{selectedIndices:f,validOutputs:m}=mG(u,p,i,a,l,c);return[e.makeTensorInfo([f.length],"int32",new Int32Array(f)),e.makeTensorInfo([],"int32",new Int32Array([m]))]}var rN={kernelName:tl,backendName:"webgl",kernelFunc:dG};var hG=He.nonMaxSuppressionV5Impl;function gG(r){v.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,softNmsSigma:c}=o,u=e.readSync(n.dataId),p=e.readSync(s.dataId),f=i,m=a,d=l,h=c,{selectedIndices:g,selectedScores:x}=hG(u,p,f,m,d,h);return[e.makeTensorInfo([g.length],"int32",new Int32Array(g)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var oN={kernelName:el,backendName:"webgl",kernelFunc:gG};var Bh=class{constructor(t,e,o,n){this.variableNames=["indices"],this.outputShape=[t,e],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var xG=r=>{let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:i,onValue:a,offValue:l}=o,c=b.sizeFromShape(n.shape),u=new Bh(c,i,a,l),p=Z({inputs:{x:n},backend:e,attrs:{shape:[c]}}),f=e.runWebGLProgram(u,[p],s);e.disposeIntermediateTensorInfo(p);let m=[...n.shape,i],d=Z({inputs:{x:f},backend:e,attrs:{shape:m}});return e.disposeIntermediateTensorInfo(f),d},nN={kernelName:gs,backendName:"webgl",kernelFunc:xG};function Ku(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="complex64"){let n=_n({inputs:{input:o},backend:e}),s=Ku({inputs:{x:n},backend:e}),i=fa({inputs:{input:o},backend:e}),a=Ku({inputs:{x:i},backend:e}),l=xr({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),l}else return On({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:e})}var sN={kernelName:Rs,backendName:"webgl",kernelFunc:Ku};function iN(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=_n({inputs:{input:o},backend:e}),s=iN({inputs:{x:n},backend:e}),i=fa({inputs:{input:o},backend:e}),a=Ku({inputs:{x:i},backend:e}),l=xr({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),l}else return On({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:e})}var aN={kernelName:hs,backendName:"webgl",kernelFunc:iN};function bG(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return vh({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,i=t[0].dtype;t.forEach(u=>{b.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),b.assert(i===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let a=[],l=t.map(u=>{let p=vh({inputs:{input:u},backend:e,attrs:{dim:n}});return a.push(p),p}),c=aC({inputs:l,backend:e,attrs:{axis:n}});return a.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var lN={kernelName:xs,backendName:"webgl",kernelFunc:bG};var Vh=class{constructor(t,e,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((c,u)=>c[0]+t[u]+c[1]);let n=t.length,s=It(n),i=e.map(c=>c[0]).join(","),a=e.map((c,u)=>c[0]+t[u]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${i};
        int end = ${a};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${a});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${l}));
        }
      }
    `}};var Gh=class{constructor(t,e,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=e.map((h,g)=>h[0]+t[g]+h[1]);let n=t.length,s=It(n),i=e.map(h=>h[0]).join(","),a=e.map((h,g)=>h[0]+t[g]).join(","),l=de("rc",n),c=de("source",n),u=`${l[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${c.slice(-2).join()})`,f=[`${s} rc = outputLoc;`,`${l[n-1]} += 1;
       if(${u}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${l[n-2]} += 1;
       if(${l[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${l[n-1]} += 1;
         if(${u}) {`],m=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let h=0,g=n===1?2:4;h<g;h++)d+=`
        ${f[h]}
        if (${m}) {
          result[${h}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${h}] = getChannel(getX(${c.join()}), ${p});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${a});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var gC=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:i}=o;if(b.sizeFromShape(n.shape)===0){let c=s.map((u,p)=>u[0]+n.shape[p]+u[1]);return On({backend:e,attrs:{shape:c,value:i,dtype:n.dtype}})}let a=O().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Gh(n.shape,s,i):new Vh(n.shape,s,i),l=[[i]];return e.runWebGLProgram(a,[n],n.dtype,l)},cN={kernelName:bs,backendName:"webgl",kernelFunc:gC};var yG=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,CG=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+Nr+`
  return result;
`,wG=Ot({opSnippet:yG,packedOpSnippet:CG}),uN={kernelName:"Pow",backendName:"webgl",kernelFunc:wG};function IG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=n.shape.length,l=[],c=b.parseAxisParam(s,n.shape),u=c,p=v.getAxesPermutation(u,a),f=n;p!=null&&(f=te({inputs:{x:n},backend:e,attrs:{perm:p}}),u=v.getInnerMostAxes(u.length,a),l.push(f)),v.assertAxesAreInnerMostDims("prod",u,a);let m;if(e.shouldExecuteOnCPU([f])){let d=e.texData.get(f.dataId).values,{outVals:h,outShape:g,outDtype:x}=JS(f.shape,f.dtype,d,u);m=e.makeTensorInfo(g,x,h)}else{let[d,h]=v.computeOutAndReduceShapes(f.shape,u),g=b.sizeFromShape(h),x=Z({inputs:{x:f},backend:e,attrs:{shape:[-1,g]}}),y=Bi(n.dtype),w=Er(x,y,"prod",e);m=Z({inputs:{x:w},backend:e,attrs:{shape:d}}),l.push(x),l.push(w)}if(i){l.push(m);let d=v.expandShapeToKeepDim(m.shape,c);m=Z({inputs:{x:m},backend:e,attrs:{shape:d}})}return l.forEach(d=>e.disposeIntermediateTensorInfo(d)),m}var pN={kernelName:rl,backendName:"webgl",kernelFunc:IG};function vG(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:i}=t,{outputRaggedRank:a}=o,l=n.map(x=>e.readSync(x.dataId)),c=n.map(x=>x.shape),u=e.readSync(s.dataId),p=e.readSync(i.dataId),[f,m,d]=QS(l,c,u,s.shape,s.dtype,p,i.shape,a),h=f.map(x=>e.makeTensorInfo([x.length],"int32",x)),g=e.makeTensorInfo(d,s.dtype,m);return h.concat([g])}var fN={kernelName:Kf,backendName:"webgl",kernelFunc:vG};function SG(r){let{inputs:t,backend:e}=r,{starts:o,limits:n,deltas:s}=t,i=e.readSync(o.dataId),a=e.readSync(n.dataId),l=e.readSync(s.dataId),[c,u]=tk(i,o.shape,o.dtype,a,n.shape,l,s.shape),p=e.makeTensorInfo([c.length],"int32",c),f=e.makeTensorInfo([u.length],o.dtype,u);return[p,f]}var mN={kernelName:qf,backendName:"webgl",kernelFunc:SG};function kG(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:i,rowPartitionTensors:a}=t,{rowPartitionTypes:l}=o,c=e.readSync(n.dataId),u=e.readSync(s.dataId),p=e.readSync(i.dataId),f=a.map(g=>e.readSync(g.dataId)),m=a.map(g=>g.shape),[d,h]=ek(c,n.shape,u,s.shape,s.dtype,p,i.shape,f,m,l);return e.makeTensorInfo(d,s.dtype,h)}var dN={kernelName:jf,backendName:"webgl",kernelFunc:kG};var xC=r=>{let{backend:t,attrs:e}=r,{start:o,stop:n,step:s,dtype:i}=e,a=rk(o,n,s,i);return t.makeTensorInfo([a.length],i,a)},hN={kernelName:ol,backendName:"webgl",kernelFunc:xC};var TG="return 1.0 / x;",NG=ut({opSnippet:TG}),gN={kernelName:$i,backendName:"webgl",kernelFunc:NG};var EG=ke+`
  return (x < 0.0) ? 0.0 : x;
`,$G=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,AG=ut({opSnippet:EG,packedOpSnippet:$G}),xN={kernelName:mn,backendName:"webgl",kernelFunc:AG};var RG=ke+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,DG=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,FG=ut({opSnippet:RG,packedOpSnippet:DG}),bN={kernelName:dn,backendName:"webgl",kernelFunc:FG};var Wh=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,e,o,c];let u=[n&&e>1?a-1:a,n&&o>1?l-1:l],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],f;s?f="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${a}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Uh=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,e,o,c];let u=[n&&e>1?a-1:a,n&&o>1?l-1:l],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],f;s?f="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${a}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${c-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function _G(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o,[l,c]=a,u=O().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Uh(n.shape,l,c,s,i):new Wh(n.shape,l,c,s,i);return e.runWebGLProgram(u,[n],"float32")}var yN={kernelName:Is,backendName:"webgl",kernelFunc:_G};var Hh=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,i,a]=t,l=[o&&i>1?n-1:n,o&&a>1?s-1:s],c=[o&&i>1?i-1:i,o&&a>1?a-1:a],u=l[0]/c[0],p=l[1]/c[1],f=1/u,m=1/p,d=Math.ceil(f)*2+2,h=Math.ceil(m)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${f});
        const float invWidthScale = float(${m});

        const int winHeight = int(${d});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${a}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function OG(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:i}=o,a=new Hh(s.shape,n.shape,i);return e.runWebGLProgram(a,[s],s.dtype)}var CN={kernelName:il,backendName:"webgl",kernelFunc:OG};var Kh=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,e,o,c];let u=[n&&e>1?a-1:a,n&&o>1?l-1:l],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],f=n?"0.5":"0.0",m;s?m="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${a}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${f})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var qh=class{constructor(t,e,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,a,l,c]=t;this.outputShape=[i,e,o,c];let u=[n&&e>1?a-1:a,n&&o>1?l-1:l],p=[n&&e>1?e-1:e,n&&o>1?o-1:o],f=n?"0.5":"0.0",m;s?m="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${a}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${f})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${c-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function MG(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o,[l,c]=a,u=O().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new qh(n.shape,l,c,s,i):new Kh(n.shape,l,c,s,i);return e.runWebGLProgram(u,[n],n.dtype)}var wN={kernelName:ws,backendName:"webgl",kernelFunc:MG};var jh=class{constructor(t,e,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=e;let[,n,s]=e,[,i,a]=t,l=[o&&i>1?n-1:n,o&&a>1?s-1:s],c=[o&&i>1?i-1:i,o&&a>1?a-1:a],u=l[0]/c[0],p=l[1]/c[1],f=1/u,m=1/p,d=Math.ceil(f)*2+2,h=Math.ceil(m)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${f});
        const float invWidthScale = float(${m});

        const int winHeight = int(${d});
        const int winWidth = int(${h});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${a}) {
              continue;
            }

            float sourceFracRow =
              float(${l[0]}) *
                (float(dyR) / float(${c[0]}));

            float sourceFracCol =
                float(${l[1]}) *
                  (float(dyC) / float(${c[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function LG(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:i}=o,a=new jh(s.shape,n.shape,i);return e.runWebGLProgram(a,[s],s.dtype)}var IN={kernelName:sl,backendName:"webgl",kernelFunc:LG};var Xh=class{constructor(t,e){this.variableNames=["x"];let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=t,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${t[0]} - coord - 1));
        }
      `;return}let n=a=>e.indexOf(a)!==-1&&t[a]!==1?`${t[a]} - coords[${a}] - 1`:`coords[${a}]`,s=t.map((a,l)=>n(l)).join(","),i=It(o);this.userCode=`
      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var Yh=class{constructor(t,e){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=t.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=t;let n=de("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,i=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,a=It(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${t[0]} - rc - 1),
            ${t[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${t[0]} - (rc  + 1) - 1),
                ${t[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${a} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${l(n.slice())};
          if(${s}){
            result.g = ${c(n.slice())};
          }
          if(${i}) {
            result.b = ${u(n.slice())};
            if(${s}) {
              result.a = ${p(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function l(d){return f(d)}function c(d){return d[o-1]="("+d[o-1]+" + 1)",f(d)}function u(d){return d[o-2]="("+d[o-2]+" + 1)",f(d)}function p(d){return d[o-1]="("+d[o-1]+" + 1)",d[o-2]="("+d[o-2]+" + 1)",f(d)}function f(d){let h=t.map((y,w)=>m(w,d)),g=h.join(","),x=h.slice(-2).join(",");return`getChannel(getX(${g}), vec2(${x}))`}function m(d,h){return e.indexOf(d)!==-1&&t[d]!==1?`${t[d]} - ${h[d]} - 1`:`${h[d]}`}}};function PG(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o,i=n.shape.length,a=b.parseAxisParam(s,n.shape);if(i===0)return he({inputs:{x:n},backend:e});let l=O().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Yh(n.shape,a):new Xh(n.shape,a);return e.runWebGLProgram(l,[n],n.dtype)}var vN={kernelName:vs,backendName:"webgl",kernelFunc:PG};var Zh=class{constructor(t,e){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=t[1],n=t[2];this.outputShape=t;let s="";typeof e=="number"?s=`float outputValue = ${e.toFixed(2)};`:s=`
        vec3 fill = vec3(${e.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var SN={kernelName:cl,backendName:"webgl",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:i}=t,a=e,l=new Zh(o.shape,s),[c,u]=v.getImageCenter(i,o.shape[1],o.shape[2]),p=[[c,u,Math.sin(n),Math.cos(n)]];return a.runWebGLProgram(l,[o],o.dtype,p)}};var zG=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,BG=ut({opSnippet:zG}),kN={kernelName:hn,backendName:"webgl",kernelFunc:BG};var VG="return inversesqrt(x);",GG=ut({opSnippet:VG,cpuKernelImpl:ok}),TN={kernelName:gn,backendName:"webgl",kernelFunc:GG};var Xs=class{constructor(t,e,o,n,s,i,a=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=i;let c=It(s.length),u=It(i.length),p="";o===1?p="i":o===2&&(p="i, j");let f=`getIndices(${p})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let d=`getUpdates(${m})`,h="";l&&(h="coords[0], coords[1]");let g=`getDefaultValue(${h})`,x=e>1?"strides[j]":"strides";this.userCode=`
        ${c} strides = ${c}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${t}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${e}; j++) {
              int index = round(${f});
              flattenedIndex += index * ${x};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${d};
              found = true;
            }
          }
          setOutput(mix(${g}, sum, float(found)));
        }
      `}};var Jh=class{constructor(t,e,o,n,s,i,a=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=i;let c=It(s.length),u=It(i.length),p="";o===1?p="i":o===2&&(p="i, j");let f=`getIndices(${p})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let d=`getUpdates(${m})`,h="";l&&(h="coords[0], coords[1]");let g=`getDefaultValue(${h})`,x=e>1?"strides[j]":"strides",y=e>1?"strides[j + 1]":"strides";this.userCode=`
        ${c} strides = ${c}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${t}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${e}; j+=2) {
              ivec4 index = round(${f});
              flattenedIndex += index.xz * ${x};
              if (j + 1 < ${e}) {
                flattenedIndex += index.yw * ${y};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${d};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${g}, sum, found));
        }
      `}};function WG(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:i}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=v.calculateShapes(s,n,i),f=[p/c,c];if(p===0)return e.makeTensorInfo(i,n.dtype);let m=Z({inputs:{x:n},backend:e,attrs:{shape:[l,a]}}),d=Z({inputs:{x:s},backend:e,attrs:{shape:[l,c]}}),h=e.makeTensorInfo([],"float32",new Float32Array([0])),g;O().getBool("WEBGL_PACK")?g=new Jh(l,a,m.shape.length,d.shape.length,u,f):g=new Xs(l,a,m.shape.length,d.shape.length,u,f);let x=e.runWebGLProgram(g,[d,m,h],d.dtype),y=Z({inputs:{x},backend:e,attrs:{shape:i}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(h),y}var NN={kernelName:Xf,backendName:"webgl",kernelFunc:WG};var Qh=class{constructor(t,e,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[t,o];let s="while (left < right) {",i=`for (int i = 0; i < ${Math.ceil(Math.log2(e+1))}; ++i) { if (left >= right) break;`,a=O().getNumber("WEBGL_VERSION")===2?s:i,l=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${a}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${l} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function UG(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:i}=o,a=new Qh(n.shape[0],n.shape[1],s.shape[1],i),l=[[n.shape[1]]];return e.runWebGLProgram(a,[n,s],"int32",l)}var EN={kernelName:Zf,backendName:"webgl",kernelFunc:UG};var tg=class{constructor(t,e,o){this.variableNames=["c","a","b"],this.outputShape=e;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let a=["resRC.x","resRC.y","resRC.z","resRC.w"],l=[],c=[];for(let u=0;u<e.length;u++)c.push(`${a[u]}`),u<t&&l.push(`${a[u]}`);n=l.join(),s=c.join()}let i=It(o);this.userCode=`
      void main() {
        ${i} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function HG(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t,i=new tg(o.shape.length,n.shape,n.shape.length);return e.runWebGLProgram(i,[o,n,s],Ce(n.dtype,s.dtype))}var $N={kernelName:Ss,backendName:"webgl",kernelFunc:HG};var KG=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${v.SELU_SCALEALPHA};
  float scale = ${v.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,qG=ut({opSnippet:KG}),AN={kernelName:xn,backendName:"webgl",kernelFunc:qG};var jG=ro+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,XG=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,YG=ut({opSnippet:jG,packedOpSnippet:XG,cpuKernelImpl:sk}),RN={kernelName:yn,backendName:"webgl",kernelFunc:YG};var ZG=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,JG=ut({opSnippet:ZG}),DN={kernelName:Ai,backendName:"webgl",kernelFunc:JG};var QG=ro+`
  return sin(x);
`,tW=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${Nr}
  return result;
`,eW=ut({opSnippet:QG,packedOpSnippet:tW}),FN={kernelName:"Sin",backendName:"webgl",kernelFunc:eW};var rW=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,oW=ut({opSnippet:rW}),_N={kernelName:bn,backendName:"webgl",kernelFunc:oW};var nW=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,sW=ut({opSnippet:nW}),ON={kernelName:Cn,backendName:"webgl",kernelFunc:sW};var iW=r=>{let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:i}=o;b.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let a=s.reduce((x,y)=>x*y),l=[[0,0]];l.push(...i);for(let x=1+s.length;x<n.shape.length;++x)l.push([0,0]);let c=[],u=gC({inputs:{x:n},backend:e,attrs:{paddings:l,constantValue:0}}),p=v.getReshaped(u.shape,s,a,!1),f=v.getPermuted(p.length,s.length,!1),m=v.getReshapedPermuted(u.shape,s,a,!1),d=Z({inputs:{x:u},backend:e,attrs:{shape:p}}),h=te({inputs:{x:d},backend:e,attrs:{perm:f}}),g=Z({inputs:{x:h},backend:e,attrs:{shape:m}});return c.push(u),c.push(d),c.push(h),c.forEach(x=>e.disposeIntermediateTensorInfo(x)),g},MN={kernelName:Ts,backendName:"webgl",kernelFunc:iW};function aW(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:i}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let a=e.readSync(o.dataId),l=e.readSync(n.dataId),c=e.readSync(s.dataId),u=e.readSync(i.dataId)[0],[p,f,m,d,h]=ak(a,o.shape,o.dtype,l,n.dtype,c,u);return[e.makeTensorInfo(f,o.dtype,p),e.makeTensorInfo([f[0]],n.dtype,m),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(g=>Number(g)))),e.makeTensorInfo([h.length],o.dtype,new Int32Array(h))]}var LN={kernelName:Jf,backendName:"webgl",kernelFunc:aW};function lW(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(e.readSync(n.dataId)),a=e.readSync(o.dataId),l=Array.from(e.readSync(s.dataId)),[c,u,p]=lk(a,o.shape,o.dtype,i,l);return[e.makeTensorInfo(u,o.dtype,c),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var PN={kernelName:Qf,backendName:"webgl",kernelFunc:lW};function cW(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let i=e.readSync(o.dataId),a=e.readSync(n.dataId),l=e.readSync(s.dataId),[c,u]=_d(i,o.shape,o.dtype,a,l,!0);return e.makeTensorInfo(u,o.dtype,c)}var zN={kernelName:tm,backendName:"webgl",kernelFunc:cW};function uW(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let i=e.readSync(o.dataId),a=e.readSync(n.dataId),l=e.readSync(s.dataId),[c,u]=_d(i,o.shape,o.dtype,a,l);return e.makeTensorInfo(u,o.dtype,c)}var BN={kernelName:em,backendName:"webgl",kernelFunc:uW};function pW(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:i}=t,{outputShape:a}=o,{sliceRank:l,numUpdates:c,sliceSize:u,strides:p,outputSize:f}=v.calculateShapes(s,n,a),m=!1;if(s.dtype==="string"){let x=e.bufferSync(n),y=e.bufferSync(s),w=b.decodeString(e.readSync(i.dataId)[0]),C=nk(x,y,a,f,u,c,l,p,w,m);return e.makeTensorInfo(a,C.dtype,C.values)}let d=new Xs(c,l,n.shape.length,s.shape.length,p,[f,1],m),h=e.runWebGLProgram(d,[s,n,i],s.dtype),g=Z({inputs:{x:h},backend:e,attrs:{shape:a}});return e.disposeIntermediateTensorInfo(h),g}var VN={kernelName:rm,backendName:"webgl",kernelFunc:pW};function fW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:i}=o,a=b.parseAxisParam(i,n.shape)[0],l=v.prepareSplitSize(n,s,a),c=n.shape.length,u=new Array(c).fill(0),p=n.shape.slice();return l.map(f=>{let m=[...p];m[a]=f;let d=Io({inputs:{x:n},backend:e,attrs:{begin:u,size:m}});return u[a]+=f,d})}var GN={kernelName:Ns,backendName:"webgl",kernelFunc:fW};var WN="return sqrt(x);",mW=ut({opSnippet:WN,packedOpSnippet:WN,cpuKernelImpl:ck}),UN={kernelName:wn,backendName:"webgl",kernelFunc:mW};var dW="return x * x;",hW=ut({opSnippet:dW}),HN={kernelName:al,backendName:"webgl",kernelFunc:hW};var KN="return (a - b) * (a - b);",gW=Ot({opSnippet:KN,packedOpSnippet:KN}),qN={kernelName:Ri,backendName:"webgl",kernelFunc:gW};function xW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;if(n.dtype!=="string")throw new Error("Input must be of datatype string");let s=e.readSync(n.dataId),i=v.fromUint8ToStringArray(s),a=uk(i,"string",o);return e.makeTensorInfo(n.shape,"string",a)}var jN={kernelName:Qc,backendName:"webgl",kernelFunc:xW};function bW({inputs:r,attrs:t,backend:e}){let{x:o}=r,n=ke+`
    return x > 0.0 ? 1.0 : float(${t.alpha});
  `,s=new Pe(o.shape,n);return e.runWebGLProgram(s,[o],o.dtype)}var XN={kernelName:vn,backendName:"webgl",kernelFunc:bW};var eg=class{constructor(t,e,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=It(o.length),i=It(o.length),a="";if(n===1)a="coords * strides + begin";else{let l=0;a=o.map((c,u)=>(l++,o.length===1?`coords * strides[${u}] + begin[${u}]`:`coords[${l-1}] * strides[${u}] + begin[${u}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${t});
      ${s} strides = ${s}(${e});

      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${a}));
      }
    `}};function yW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:i,strides:a,beginMask:l,endMask:c,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:f}=o,{finalShapeSparse:m,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:y,end:w,strides:C}=Ae.sliceInfo(n.shape,s,i,a,l,c,u,p,f),I;if(h)I=Z({inputs:{x:n},backend:e,attrs:{shape:d}});else if(g||x){b.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let E=Ae.computeOutShape(y,w,C),A=Io({inputs:{x:n},backend:e,attrs:{begin:y,size:E}});I=Z({inputs:{x:A},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(A)}else if(e.shouldExecuteOnCPU([n])){let A=e.readSync(n.dataId),D=pt(n.shape,n.dtype,A),_=pk(m,D,C,y);I=e.makeTensorInfo(d,n.dtype,_.values)}else{let A=new eg(y,C,m);I=e.runWebGLProgram(A,[n],n.dtype)}let S=Z({inputs:{x:I},backend:e,attrs:{shape:d}});return e.disposeIntermediateTensorInfo(I),S}var YN={kernelName:om,backendName:"webgl",kernelFunc:yW};function CW(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:i,rightPad:a,padWidth:l,preserveShortSequences:c}=o,{data:u,dataSplits:p}=t,f=e.readSync(u.dataId),m=e.readSync(p.dataId),[d,h]=fk(f,m,n,s,i,a,l,c);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(p.shape,"int32",h)]}var ZN={kernelName:nm,backendName:"webgl",kernelFunc:CW};function wW(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:i}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let a=e.readSync(s.dataId),l=e.readSync(i.dataId)[0],[c,u,p]=mk(a,l,n),f=u.length;return[e.makeTensorInfo([f,2],"int32",c),e.makeTensorInfo([f],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var JN={kernelName:sm,backendName:"webgl",kernelFunc:wW};function IW(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let i=e.readSync(s.dataId),a=dk(i,n);return e.makeTensorInfo(s.shape,"int32",a)}var QN={kernelName:im,backendName:"webgl",kernelFunc:IW};var vW="return tan(x);",SW=ut({opSnippet:vW}),tE={kernelName:"Tan",backendName:"webgl",kernelFunc:SW};var kW=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,TW=ut({opSnippet:kW}),eE={kernelName:In,backendName:"webgl",kernelFunc:TW};function NW(r){let{inputs:t,backend:e,attrs:o}=r,{tensor:n,indices:s,updates:i}=t,{}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=v.calculateShapes(i,s,n.shape),f=[p/c,c];if(p===0)return e.makeTensorInfo(n.shape,s.dtype);let m=Z({inputs:{x:s},backend:e,attrs:{shape:[l,a]}}),d=Z({inputs:{x:i},backend:e,attrs:{shape:[l,c]}}),h=Z({inputs:{x:n},backend:e,attrs:{shape:f}}),g=new Xs(l,a,m.shape.length,d.shape.length,u,f,!1,!0),x=e.runWebGLProgram(g,[d,m,h],h.dtype),y=Z({inputs:{x},backend:e,attrs:{shape:n.shape}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(x),y}var rE={kernelName:Yf,backendName:"webgl",kernelFunc:NW};var rg=class{constructor(t,e){this.variableNames=["A"];let o=new Array(t.length);for(let i=0;i<o.length;i++)o[i]=t[i]*e[i];this.outputShape=o,this.rank=o.length;let n=It(this.rank),s=EW(t);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function EW(r){let t=r.length;if(t>5)throw Error(`Tile for rank ${t} is not yet supported`);if(t===1)return`imod(resRC, ${r[0]})`;let e=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${e[n]}, ${r[n]})`);return o.join()}function bC(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let l=e.readSync(n.dataId),c=n.dtype==="string"?l.map(f=>b.decodeString(f)):l,u=pt(n.shape,n.dtype,c),p=gk(u,s);return e.makeTensorInfo(p.shape,p.dtype,p.values)}let i=new rg(n.shape,s);return e.runWebGLProgram(i,[n],n.dtype)}var oE={kernelName:Fo,backendName:"webgl",kernelFunc:bC};var og=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=t,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},ng=class{constructor(t){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=t,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function da(r,t){t!==null&&r.disposeIntermediateTensorInfo(t)}function nE(r){let t=1;for(;t<r;)t*=2;return t}function $W(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:i}=o,a=O().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),l=O().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),c=n.shape,u=c[c.length-1];if(e.shouldExecuteOnCPU([n])||u<a||s>l){let _=e.readSync(n.dataId),[P,z]=xk(_,c,n.dtype,s,i);return[e.makeTensorInfo(P.shape,P.dtype,P.values),e.makeTensorInfo(z.shape,z.dtype,z.values)]}if(s===0)return c[c.length-1]=0,[e.makeTensorInfo(c,n.dtype,[]),e.makeTensorInfo(c,"int32",[])];if(u===1)return[n,On({attrs:{shape:c,dtype:"int32",value:0},backend:e})];let p=e.texData.get(n.dataId),f=p!==null&&p.isPacked,m=f?e.unpackTensor(n):n,h=b.sizeFromShape(c)/u,g=Z({inputs:{x:m},attrs:{shape:[h,u]},backend:e});f&&da(e,m);let x=nE(s),y=nE(u),w=null,C=()=>w===null?[g,g]:[g,w],I=(_,P,z)=>{let B=C(),G=new og(z),H=[[u],[w===null?1:0],[Number.NEGATIVE_INFINITY],[_],[P]],j=w;w=e.runWebGLProgram(G,B,"int32",H),da(e,j)};for(let _=1;_<x;_*=2){let P=_*2;for(let z=_;z>=1;z/=2)I(P,z,[h,y])}for(let _=y;_>x;_/=2){let P=C(),z=new ng([h,_/2]),G=[[u],[w===null?1:0],[x]],V=w;w=e.runWebGLProgram(z,P,"int32",G),da(e,V);let H=x/2,j=H*2;for(let U=H;U>=1;U/=2)I(j,U,w.shape)}let S=w;w=Io({inputs:{x:w},backend:e,attrs:{begin:0,size:[h,s]}}),da(e,S);let E=pC({inputs:{x:g,indices:w},backend:e,attrs:{axis:1,batchDims:1}});da(e,g);let A=c.slice(0,-1);A.push(s),S=w,w=Z({inputs:{x:w},attrs:{shape:A},backend:e}),da(e,S);let D=E;return E=Z({inputs:{x:E},attrs:{shape:A},backend:e}),da(e,D),[E,w]}var sE={kernelName:am,backendName:"webgl",kernelFunc:$W};var sg=class{constructor(t,e,o,n,s,i){this.variableNames=["Image","Transforms"],this.outputShape=i;let a=o==="nearest"?1:2,l;switch(n){case"constant":l=1;break;case"reflect":l=2;break;case"wrap":l=3;break;case"nearest":l=4;break;default:l=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${l} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${t} && 0 <= coordX && coordX < ${e}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${e}));
                float mapY = mapCoord(inY, float(${t}));

                if (${a} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function AW(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,transforms:s}=t,{interpolation:i,fillMode:a,fillValue:l,outputShape:c}=o,[u,p,f,m]=n.shape,[d,h]=c??[p,f],g=[u,d,h,m],x=new sg(p,f,i,a,l,g);return e.runWebGLProgram(x,[n,s],"float32")}var iE={kernelName:ll,backendName:"webgl",kernelFunc:AW};function RW(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;Ho(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let i=o.readSync(s.dataId),{outputValues:a,outputShape:l,indices:c}=bk(i,n,s.shape,s.dtype);return[o.makeTensorInfo(l,s.dtype,a),o.makeTensorInfo([c.length],"int32",c)]}var aE={kernelName:lm,backendName:"webgl",kernelFunc:RW};function DW(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let i=n,a=i.shape.length,l=n.shape[s],c=new Array(a-1),u=0;for(let h=0;h<a;h++)h!==s&&(c[u++]=i.shape[h]);let p=[],f=new Array(a).fill(0),m=i.shape.slice();m[s]=1;let d=new Array(l);for(let h=0;h<d.length;h++){f[s]=h;let g=Io({inputs:{x:i},backend:e,attrs:{begin:f,size:m}}),x=Z({inputs:{x:g},backend:e,attrs:{shape:c}});d[h]=x,p.push(g)}return p.forEach(h=>e.disposeIntermediateTensorInfo(h)),d}var lE={kernelName:$s,backendName:"webgl",kernelFunc:DW};var ig=class{constructor(t,e){this.variableNames=["x","segmentIds"];let o=t.windowSize,n=t.batchSize,s=t.inSize,i=t.numSegments,a=i*Math.ceil(s/o);this.outputShape=[n,a];let l="0.0",c="sumValue",u=Math.floor(o/4)*4,p=o%4,f=`
        sumValue += dot(values, segFilter);
    `,m="";s%o>0&&(m=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${l};

      float getValue(int batch, int inIdx) {
        ${m}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${i})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${i})));

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${f}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${f}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${f}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${f}
        }
        setOutput(${c});
      }
    `}};function FW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:i}=o,a=n.shape.length,l=[],c=0,u=v.getAxesPermutation([c],a),p=n;u!=null&&(p=te({inputs:{x:n},backend:e,attrs:{perm:u}}),l.push(p),c=v.getInnerMostAxes(1,a)[0]);let f=v.segment_util.computeOutShape(p.shape,c,i),m=b.sizeFromShape([p.shape[c]]),d=Z({inputs:{x:p},backend:e,attrs:{shape:[-1,m]}});l.push(d);let h=Bi(n.dtype),g=(C,I,S,E,A)=>{let D=C.shape[0],_=C.shape[1],P=v.segment_util.segOpComputeOptimalWindowSize(_,A),z={windowSize:P,inSize:_,batchSize:D,numSegments:A},B=new ig(z,I),G=e.compileAndRun(B,[C,S],E);if(l.push(G),G.shape[1]===A)return G;let V=xC({backend:e,attrs:{start:0,stop:A,step:1,dtype:"float32"}}),H=bC({inputs:{x:V},backend:e,attrs:{reps:[_/P]}});return l.push(V),l.push(H),g(G,I,H,E,A)},x=g(d,"unsortedSegmentSum",s,h,i),y=Z({inputs:{x},backend:e,attrs:{shape:f}}),w=y;if(u!=null){l.push(y);let C=v.getUndoAxesPermutation(u);w=te({inputs:{x:w},backend:e,attrs:{perm:C}})}return l.forEach(C=>e.disposeIntermediateTensorInfo(C)),w}var cE={kernelName:As,backendName:"webgl",kernelFunc:FW};var _W=[Hk,qk,jk,Xk,Zk,Jk,Qk,t1,o1,n1,s1,i1,a1,l1,c1,u1,p1,f1,m1,d1,h1,x1,b1,y1,C1,S1,T1,N1,Ok,$1,R1,D1,F1,_1,O1,M1,L1,P1,z1,B1,W1,U1,H1,K1,q1,j1,X1,Y1,Z1,J1,Q1,tT,eT,rT,oT,nT,iT,aT,lT,cT,pT,fT,mT,dT,hT,gT,xT,bT,yT,_k,CT,A1,wT,IT,vT,Mk,ST,kT,TT,NT,ET,$T,AT,RT,DT,FT,OT,MT,LT,PT,zT,BT,GT,UT,HT,KT,qT,jT,QT,zk,tN,eN,rN,oN,w1,nN,aN,lN,cN,uN,Lk,pN,fN,mN,dN,hN,I1,XT,gN,xN,bN,Vk,yN,CN,wN,IN,vN,SN,kN,TN,NN,EN,$N,AN,RN,DN,FN,_N,g1,JT,ON,MN,LN,PN,zN,BN,VN,GN,UN,HN,qN,jN,XN,YN,ZN,JN,QN,ZT,Wk,tE,eE,rE,oE,sE,iE,Uk,aE,lE,cE,sN];for(let r of _W)um(r);var OW=He.whereImpl,ju=class r extends en{nextDataId(){return r.nextDataId++}constructor(){super(),this.blockSize=48,this.firstUse=!0,this.data=new ni(this,Wr())}write(t,e,o){this.firstUse&&(this.firstUse=!1,O().get("IS_NODE")&&v.warn(`
============================
Hi, looks like you are running TensorFlow.js in Node.js. To speed things up dramatically, install our node backend, visit https://github.com/tensorflow/tfjs-node for more details. 
============================`));let n={id:this.nextDataId()};return this.data.set(n,{values:t,dtype:o,refCount:1}),n}makeTensorInfo(t,e,o){let n;if(e==="string"&&o!=null&&o.length>0&&b.isString(o[0])){let s=o.map(i=>b.encodeString(i));n=this.write(s,t,e)}else n=this.write(o,t,e);return{dataId:n,shape:t,dtype:e}}refCount(t){return this.data.has(t)?this.data.get(t).refCount:0}incRef(t){let e=this.data.get(t);e.refCount++}decRef(t){if(this.data.has(t)){let e=this.data.get(t);e.refCount--}}move(t,e,o,n,s){this.data.set(t,{values:e,dtype:n,refCount:s})}numDataIds(){return this.data.numDataIds()}async read(t){return this.readSync(t)}readSync(t){let{dtype:e,complexTensorInfos:o}=this.data.get(t);if(e==="complex64"){let n=this.readSync(o.real.dataId),s=this.readSync(o.imag.dataId);return v.mergeRealAndImagArrays(n,s)}return b.convertBackendValuesAndArrayBuffer(this.data.get(t).values,e)}bufferSync(t){let e=this.readSync(t.dataId);if(t.dtype==="string")try{let o=e.map(n=>b.decodeString(n));return pt(t.shape,t.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return pt(t.shape,t.dtype,e)}makeOutput(t,e,o){return Wr().makeTensorFromTensorInfo(this.makeTensorInfo(e,o,t),this)}disposeData(t,e=!1){if(this.data.has(t)){if(this.data.get(t).refCount--,!e&&this.data.get(t).refCount>0)return!1;let{complexTensorInfos:o}=this.data.get(t);o!=null&&(this.disposeData(o.real.dataId,!0),this.disposeData(o.imag.dataId,!0)),this.data.delete(t)}return!0}disposeIntermediateTensorInfo(t){this.disposeData(t.dataId)}async time(t){let e=b.now();return t(),{kernelMs:b.now()-e}}memory(){return{unreliable:!0,reasons:["The reported memory is an upper bound. Due to automatic garbage collection, the true allocated memory may be less."]}}where(t){q([t],"where");let e=this.readSync(t.dataId);return OW(t.shape,e)}dispose(){}floatPrecision(){return 32}epsilon(){return super.epsilon()}};ju.nextDataId=0;vm("cpu",()=>new ju,1);var yC=xt("Elu",r=>r>=0?r:Math.exp(r)-1),uE={kernelName:"Elu",backendName:"cpu",kernelFunc:yC};function CC(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{alpha:s}=o;q([n],"leakyRelu");let i=b.sizeFromShape(n.shape),a=e.data.get(n.dataId).values,l=b.getTypedArrayFromDType("float32",i);for(let c=0;c<a.length;c++)l[c]=a[c]<0?s*a[c]:a[c];return e.makeTensorInfo(n.shape,"float32",l)}var pE={kernelName:ps,backendName:"cpu",kernelFunc:CC};var MW=Et((r,t)=>r<0?t*r:r);function wC(r){let{inputs:t,backend:e}=r,{x:o,alpha:n}=t;q([o,n],"prelu");let s=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,[a,l]=MW(o.shape,n.shape,s,i,"float32");return e.makeTensorInfo(l,"float32",a)}var fE={kernelName:ys,backendName:"cpu",kernelFunc:wC};var IC=xt(mn,r=>Math.max(0,r)),mE={kernelName:mn,backendName:"cpu",kernelFunc:IC};var vC=xt(dn,r=>Math.min(Math.max(0,r),6)),dE={kernelName:dn,backendName:"cpu",kernelFunc:vC};function ha(r,t,e,o,n){if(e==="linear")return qe({inputs:{x:t},backend:r});if(e==="relu")return IC({inputs:{x:t},backend:r});if(e==="elu")return yC({inputs:{x:t},backend:r});if(e==="relu6")return vC({inputs:{x:t},backend:r});if(e==="prelu")return wC({inputs:{x:t,alpha:o},backend:r});if(e==="leakyrelu")return CC({inputs:{x:t},backend:r,attrs:{alpha:n}});if(e==="sigmoid")return Wy({inputs:{x:t},backend:r});throw new Error(`Activation ${e} has not been implemented for the CPU backend.`)}function $t(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{shape:s}=o,i=b.sizeFromShape(n.shape),a=b.inferFromImplicitShape(s,i),l=b.sizeFromShape(a);b.assert(i===l,()=>`The new shape (${a}) has ${l} elements and the old shape (${n.shape}) has ${i} elements. The new shape and old shape must have the same number of elements.`),e.incRef(n.dataId);let c=e.data.get(n.dataId);if(c.complexTensorInfos!=null){let u=c.complexTensorInfos.real,p=c.complexTensorInfos.imag;u.shape=a,p.shape=a}return{dataId:n.dataId,shape:a,dtype:n.dtype}}var hE={kernelName:Cs,backendName:"cpu",kernelFunc:$t};function SC(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s}=t,{transposeA:i,transposeB:a}=o;q([n,s],"matMul");let l=n.shape.length,c=s.shape.length,u=i?n.shape[l-2]:n.shape[l-1],p=a?s.shape[c-1]:s.shape[c-2],f=i?n.shape[l-1]:n.shape[l-2],m=a?s.shape[c-2]:s.shape[c-1],d=n.shape.slice(0,-2),h=s.shape.slice(0,-2),g=b.sizeFromShape(d),x=b.sizeFromShape(h),w=vr.assertAndGetBroadcastShape(n.shape.slice(0,-2),s.shape.slice(0,-2)).concat([f,m]);b.assert(u===p,()=>`Error in matMul: inner shapes (${u}) and (${p}) of Tensors with shapes ${n.shape} and ${s.shape} and transposeA=${i} and transposeB=${a} must match.`);let C=i?[g,u,f]:[g,f,u],I=a?[x,m,p]:[x,p,m],S=$t({inputs:{x:n},backend:e,attrs:{shape:C}}),E=$t({inputs:{x:s},backend:e,attrs:{shape:I}}),A=i?S.shape[1]:S.shape[2],D=i?S.shape[2]:S.shape[1],_=a?E.shape[1]:E.shape[2],P=Math.max(g,x),z=e.data.get(S.dataId).values,B=e.data.get(E.dataId).values,G=b.computeStrides(S.shape),V=b.computeStrides(E.shape),[H,j,U]=i?[G[0],1,G[1]]:[G[0],G[1],1],[Y,J,Q]=a?[1,V[1],V[0]]:[V[1],1,V[0]],rt=D*_,tt=pt([P,D,_],S.dtype),it=tt.values,ot=e.blockSize;for(let ct=0;ct<P;ct++){let yt=ct%g,vt=ct%x;for(let wt=0;wt<D;wt+=ot){let At=Math.min(wt+ot,D);for(let Rt=0;Rt<_;Rt+=ot){let Yt=Math.min(Rt+ot,_);for(let re=0;re<A;re+=ot){let ye=Math.min(re+ot,A);for(let oe=wt;oe<At;oe++)for(let Jt=Rt;Jt<Yt;Jt++){let xe=0;for(let me=re;me<ye;me++){let Qo=z[yt*H+oe*j+me*U],Be=B[me*Y+Jt*J+vt*Q];xe+=Qo*Be}it[ct*rt+(oe*_+Jt)]+=xe}}}}}return e.disposeIntermediateTensorInfo(S),e.disposeIntermediateTensorInfo(E),e.makeTensorInfo(w,tt.dtype,tt.values)}var gE={kernelName:Qn,backendName:"cpu",kernelFunc:SC};function LW(r){let{inputs:t,backend:e,attrs:o}=r,{a:n,b:s,bias:i,preluActivationWeights:a}=t,{transposeA:l,transposeB:c,activation:u,leakyreluAlpha:p}=o,f,m,d,h=[];f=SC({inputs:{a:n,b:s},attrs:{transposeA:l,transposeB:c},backend:e}),i&&(m=Ko({inputs:{a:f,b:i},backend:e}),h.push(f),f=m),u&&(d=ha(e,f,u,a,p),h.push(f),f=d);for(let x of h)e.disposeIntermediateTensorInfo(x);return f}var xE={kernelName:Di,backendName:"cpu",kernelFunc:LW};var PW=xt(ui,r=>Math.acos(r)),bE={kernelName:ui,backendName:"cpu",kernelFunc:PW};var zW=xt(pi,r=>Math.acosh(r)),yE={kernelName:pi,backendName:"cpu",kernelFunc:zW};function BW(r){let{inputs:t,backend:e}=r,o=t;q(t,"addN");let n=o.map(a=>e.data.get(a.dataId).values),s=pt(o[0].shape,o[0].dtype),i=s.values;for(let a=0;a<o.length;a++){let l=n[a];for(let c=0;c<i.length;c++)i[c]+=l[c]}return e.makeTensorInfo(s.shape,s.dtype,s.values)}var CE={kernelName:$a,backendName:"cpu",kernelFunc:BW};function VW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;q(n,"all");let a=b.parseAxisParam(s,n.shape),l=a,c=v.getAxesPermutation(l,n.shape.length),u=n;c!=null&&(u=ie({inputs:{x:n},backend:e,attrs:{perm:c}}),l=v.getInnerMostAxes(l.length,n.shape.length)),v.assertAxesAreInnerMostDims("all",l,u.shape.length);let[p,f]=v.computeOutAndReduceShapes(u.shape,l),m=b.sizeFromShape(f),d=b.makeZerosTypedArray(b.sizeFromShape(p),u.dtype),h=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let y=x*m,w=h[y];for(let C=0;C<m;++C){let I=h[y+C];w=w&&I}d[x]=w}c!=null&&e.disposeIntermediateTensorInfo(u);let g=e.makeTensorInfo(p,u.dtype,d);if(i){let x=v.expandShapeToKeepDim(p,a),y=$t({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),y}return g}var wE={kernelName:"All",backendName:"cpu",kernelFunc:VW};function GW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;q(n,"any");let a=b.parseAxisParam(s,n.shape),l=a,c=v.getAxesPermutation(l,n.shape.length),u=n;c!=null&&(u=ie({inputs:{x:n},backend:e,attrs:{perm:c}}),l=v.getInnerMostAxes(l.length,n.shape.length)),v.assertAxesAreInnerMostDims("any",l,u.shape.length);let[p,f]=v.computeOutAndReduceShapes(u.shape,l),m=b.sizeFromShape(f),d=b.makeZerosTypedArray(b.sizeFromShape(p),u.dtype),h=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let y=x*m,w=h[y];for(let C=0;C<m;++C){let I=h[y+C];w=w||I}d[x]=w}c!=null&&e.disposeIntermediateTensorInfo(u);let g=e.makeTensorInfo(p,u.dtype,d);if(i){let x=v.expandShapeToKeepDim(p,a),y=$t({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),y}return g}var IE={kernelName:"Any",backendName:"cpu",kernelFunc:GW};function WW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;q(n,"argMax");let i=b.parseAxisParam(s,n.shape),a=v.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=ie({inputs:{x:n},backend:e,attrs:{perm:a}}),c.push(l),i=v.getInnerMostAxes(i.length,l.shape.length)),i=[i[0]],v.assertAxesAreInnerMostDims("argMax",i,l.shape.length);let[u,p]=v.computeOutAndReduceShapes(l.shape,i),f=b.sizeFromShape(u),m=b.makeZerosTypedArray(f,"int32"),d=b.sizeFromShape(p),h=e.data.get(l.dataId).values;for(let g=0;g<m.length;++g){let x=g*d,y=h[x],w=0;for(let C=0;C<d;++C){let I=h[x+C];I>y&&(y=I,w=C)}m[g]=w}return c.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.makeTensorInfo(u,"int32",m)}var vE={kernelName:Yn,backendName:"cpu",kernelFunc:WW};function UW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s}=o;q(n,"argMin");let i=b.parseAxisParam(s,n.shape),a=v.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=ie({inputs:{x:n},backend:e,attrs:{perm:a}}),c.push(l),i=v.getInnerMostAxes(i.length,l.shape.length)),i=[i[0]],v.assertAxesAreInnerMostDims("argMin",i,l.shape.length);let[u,p]=v.computeOutAndReduceShapes(l.shape,i),f=b.sizeFromShape(u),m=b.makeZerosTypedArray(f,"int32"),d=b.sizeFromShape(p),h=e.data.get(l.dataId).values;for(let g=0;g<m.length;++g){let x=g*d,y=h[x],w=0;for(let C=0;C<d;++C){let I=h[x+C];I<y&&(y=I,w=C)}m[g]=w}return c.forEach(g=>e.disposeIntermediateTensorInfo(g)),e.makeTensorInfo(u,"int32",m)}var SE={kernelName:Aa,backendName:"cpu",kernelFunc:UW};var HW=xt(fi,r=>Math.asin(r)),kE={kernelName:fi,backendName:"cpu",kernelFunc:HW};var KW=xt(mi,r=>Math.asinh(r)),TE={kernelName:mi,backendName:"cpu",kernelFunc:KW};var qW=xt(di,r=>Math.atan(r)),NE={kernelName:di,backendName:"cpu",kernelFunc:qW};var jW=Et((r,t)=>Math.atan2(r,t)),XW=Dt(gi,jW),EE={kernelName:gi,backendName:"cpu",kernelFunc:XW};var YW=xt(hi,r=>Math.atanh(r)),$E={kernelName:hi,backendName:"cpu",kernelFunc:YW};function hc(r,t,e,o,n,s){let i=n.strideHeight,a=n.strideWidth,l=n.dilationHeight,c=n.dilationWidth,u=n.effectiveFilterHeight,p=n.effectiveFilterWidth,f=n.padInfo.top,m=n.padInfo.left,d=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,h=pt(n.outShape,e),g=h.values,x=n.outShape[1]*n.outShape[2]*n.outShape[3],y=n.outShape[2]*n.outShape[3],w=n.outShape[3];for(let C=0;C<n.batchSize;++C){let I=C*x,S=C*o[0];for(let E=0;E<n.inChannels;++E)for(let A=0;A<n.outHeight;++A){let D=A*i-f,_=Math.max(0,D),P=Math.min(n.inHeight,u+D),z=I+A*y;for(let B=0;B<n.outWidth;++B){let G=B*a-m,V=Math.max(0,G),H=Math.min(n.inWidth,p+G),j=d,U=0,Y=0;for(let Q=_;Q<P;Q+=l){let rt=S+Q*o[1];for(let tt=V;tt<H;tt+=c){let it=rt+tt*o[2],ot=r[it+E];s==="max"&&ot>j?j=ot:s==="avg"&&(U+=ot,Y++)}if(isNaN(j))break}let J=z+B*w+E;g[J]=s==="avg"?U/Y:j}}}return h}function ag(r,t,e,o,n=!1,s=!1){let i=pt(o.outShape,"int32"),a=o.strideHeight,l=o.strideWidth,c=o.dilationHeight,u=o.dilationWidth,p=o.effectiveFilterHeight,f=o.effectiveFilterWidth,m=o.padInfo.top,d=o.padInfo.left,h=pt(t,e,r);for(let g=0;g<o.batchSize;++g)for(let x=0;x<o.inChannels;++x)for(let y=0;y<o.outHeight;++y){let w=y*a-m,C=w;for(;C<0;)C+=c;let I=Math.min(o.inHeight,p+w);for(let S=0;S<o.outWidth;++S){let E=S*l-d,A=E;for(;A<0;)A+=u;let D=Math.min(o.inWidth,f+E),_=Number.NEGATIVE_INFINITY,P=-1;for(let z=C;z<I;z+=c){let B=z-w;for(let G=A;G<D;G+=u){let V=G-E,H=h.get(g,z,G,x);H>_&&(_=H,n?P=s?((g*o.inHeight+z)*o.inWidth+G)*o.inChannels+x:(z*o.inWidth+G)*o.inChannels+x:P=B*f+V)}}i.set(P,g,y,S,x)}}return i}function lg(r,t,e,o,n,s){let i=n.strideDepth,a=n.strideHeight,l=n.strideWidth,c=n.dilationDepth,u=n.dilationHeight,p=n.dilationWidth,f=n.effectiveFilterDepth,m=n.effectiveFilterHeight,d=n.effectiveFilterWidth,h=n.padInfo.front,g=n.padInfo.top,x=n.padInfo.left,y=s==="max"?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY,w=pt(n.outShape,e),C=w.values,I=n.outShape[1]*n.outShape[2]*n.outShape[3]*n.outShape[4],S=n.outShape[2]*n.outShape[3]*n.outShape[4],E=n.outShape[3]*n.outShape[4],A=n.outShape[4];for(let D=0;D<n.batchSize;++D){let _=D*I,P=D*o[0];for(let z=0;z<n.inChannels;++z)for(let B=0;B<n.outDepth;++B){let G=B*i-h,V=G;for(;V<0;)V+=c;let H=Math.min(n.inDepth,f+G),j=_+B*S;for(let U=0;U<n.outHeight;++U){let Y=U*a-g,J=Y;for(;J<0;)J+=u;let Q=Math.min(n.inHeight,m+Y),rt=j+U*E;for(let tt=0;tt<n.outWidth;++tt){let it=tt*l-x,ot=it;for(;ot<0;)ot+=p;let ct=Math.min(n.inWidth,d+it),yt=rt+tt*A,vt=y,wt=0,At=0;for(let Yt=V;Yt<H;Yt+=c){let re=P+Yt*o[1];for(let ye=J;ye<Q;ye+=u){let oe=re+ye*o[2];for(let Jt=ot;Jt<ct;Jt+=p){let xe=oe+Jt*o[3],me=r[xe+z];if(s==="max"&&me>vt?vt=me:s==="avg"&&(wt+=me,At++),isNaN(vt))break}if(isNaN(vt))break}if(isNaN(vt))break}let Rt=yt+z;C[Rt]=s==="avg"?wt/Math.max(At,1):vt}}}}return w}function AE(r,t){let e=pt(t.outShape,"int32"),o=t.strideDepth,n=t.strideHeight,s=t.strideWidth,i=t.dilationDepth,a=t.dilationHeight,l=t.dilationWidth,c=t.effectiveFilterDepth,u=t.effectiveFilterHeight,p=t.effectiveFilterWidth,f=t.padInfo.front,m=t.padInfo.top,d=t.padInfo.left;for(let h=0;h<t.batchSize;++h)for(let g=0;g<t.inChannels;++g)for(let x=0;x<t.outDepth;++x){let y=x*o-f,w=y;for(;w<0;)w+=i;let C=Math.min(t.inDepth,c+y);for(let I=0;I<t.outHeight;++I){let S=I*n-m,E=S;for(;E<0;)E+=a;let A=Math.min(t.inHeight,u+S);for(let D=0;D<t.outWidth;++D){let _=D*s-d,P=_;for(;P<0;)P+=l;let z=Math.min(t.inWidth,p+_),B=Number.NEGATIVE_INFINITY,G=-1;for(let V=w;V<C;V+=i){let H=V-y;for(let j=E;j<A;j+=a){let U=j-S;for(let Y=P;Y<z;Y+=l){let J=Y-_,Q=r.get(h,V,j,Y,g);Q>=B&&(B=Q,G=H*u*p+U*u+J)}}}e.set(G,h,x,I,D,g)}}}return e}function ZW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;q(n,"avgPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;b.assert(v.eitherStridesOrDilationsAreOne(i,c),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=v.computePool2DInfo(n.shape,s,i,c,a,l),p;if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))p=qe({inputs:{x:n},backend:e});else{let f=e.data.get(n.dataId).values,m=b.computeStrides(n.shape),d=hc(f,n.shape,n.dtype,m,u,"avg");p=e.makeTensorInfo(u.outShape,n.dtype,d.values)}return p}var RE={kernelName:Zn,backendName:"cpu",kernelFunc:ZW};function JW(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l,dataFormat:c}=o;q(n,"avgPool3d");let u=v.computePool3DInfo(n.shape,s,i,1,a,l,c),p=e.data.get(n.dataId).values,f=lg(p,n.shape,n.dtype,b.computeStrides(n.shape),u,"avg");return e.makeTensorInfo(f.shape,"float32",f.values)}var DE={kernelName:Jn,backendName:"cpu",kernelFunc:JW};function QW(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:i,strides:a,pad:l,dimRoundingMode:c}=o;q([n,s],"avgPool3DGrad");let u=v.computePool3DInfo(s.shape,i,a,1,l,c),p=u.strideDepth,f=u.strideHeight,m=u.strideWidth,d=u.filterDepth,h=u.filterHeight,g=u.filterWidth,x=u.dilationDepth,y=u.dilationHeight,w=u.dilationWidth,C=u.effectiveFilterDepth,I=u.effectiveFilterHeight,S=u.effectiveFilterWidth,E=C-1-u.padInfo.front,A=S-1-u.padInfo.left,D=I-1-u.padInfo.top,_=pt(s.shape,"float32"),P=1/(d*h*g),z=e.bufferSync(n);for(let B=0;B<u.batchSize;++B)for(let G=0;G<u.inChannels;++G)for(let V=0;V<u.inDepth;++V)for(let H=0;H<u.inHeight;++H)for(let j=0;j<u.inWidth;++j){let U=V-E,Y=H-D,J=j-A,Q=0;for(let rt=0;rt<C;rt+=x){let tt=(U+rt)/p;if(!(tt<0||tt>=u.outDepth||Math.floor(tt)!==tt))for(let it=0;it<I;it+=y){let ot=(Y+it)/f;if(!(ot<0||ot>=u.outHeight||Math.floor(ot)!==ot))for(let ct=0;ct<S;ct+=w){let yt=(J+ct)/m;if(yt<0||yt>=u.outWidth||Math.floor(yt)!==yt)continue;let vt=z.get(B,tt,ot,yt,G);Q+=vt}}}_.set(Q*P,B,V,H,j,G)}return e.makeTensorInfo(_.shape,_.dtype,_.values)}var FE={kernelName:Da,backendName:"cpu",kernelFunc:QW};function tU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,i=s;q([n,s],"avgPoolGrad");let{filterSize:a,strides:l,pad:c}=o,u=v.computePool2DInfo(i.shape,a,l,1,c),p=u.strideHeight,f=u.strideWidth,m=u.filterHeight,d=u.filterWidth,h=u.dilationHeight,g=u.dilationWidth,x=u.effectiveFilterHeight,y=u.effectiveFilterWidth,w=y-1-u.padInfo.left,C=x-1-u.padInfo.top,I=pt(i.shape,"float32"),S=1/(m*d),E=e.data.get(n.dataId).values,A=pt(n.shape,"float32",E);for(let D=0;D<u.batchSize;++D)for(let _=0;_<u.inChannels;++_)for(let P=0;P<u.inHeight;++P)for(let z=0;z<u.inWidth;++z){let B=P-C,G=z-w,V=0;for(let H=0;H<x;H+=h){let j=(B+H)/p;if(!(j<0||j>=u.outHeight||Math.floor(j)!==j))for(let U=0;U<y;U+=g){let Y=(G+U)/f;if(Y<0||Y>=u.outWidth||Math.floor(Y)!==Y)continue;let J=A.get(D,j,Y,_);V+=J}}I.set(V*S,D,P,z,_)}return e.makeTensorInfo(I.shape,I.dtype,I.values)}var _E={kernelName:Ra,backendName:"cpu",kernelFunc:tU};function eU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,scale:s,offset:i,mean:a,variance:l}=t;b.assert(a.shape.length===l.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(i==null||a.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(s==null||a.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks."),q([n,a,l,s,i],"batchNorm");let{varianceEpsilon:c}=o;c==null&&(c=.001);let u=e.data.get(n.dataId).values,p=e.data.get(a.dataId).values,f=e.data.get(l.dataId).values,m=s?e.data.get(s.dataId).values:new Float32Array([1]),d=i?e.data.get(i.dataId).values:new Float32Array([0]),h=new Float32Array(u.length),g=d.length,x=m.length,y=f.length,w=p.length,C=0,I=0,S=0,E=0;for(let A=0;A<u.length;++A)h[A]=d[C++]+(u[A]-p[I++])*m[S++]/Math.sqrt(f[E++]+c),C>=g&&(C=0),I>=w&&(I=0),S>=x&&(S=0),E>=y&&(E=0);return e.makeTensorInfo(n.shape,n.dtype,h)}var OE={kernelName:cs,backendName:"cpu",kernelFunc:eU};function rU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,crops:i}=o;q([n],"batchToSpaceND");let a=s.reduce((x,y)=>x*y),l=v.getReshaped(n.shape,s,a),c=v.getPermuted(l.length,s.length),u=v.getReshapedPermuted(n.shape,s,a),p=v.getSliceBeginCoords(i,s.length),f=v.getSliceSize(u,i,s.length),m=$t({inputs:{x:n},backend:e,attrs:{shape:l}}),d=ie({inputs:{x:m},backend:e,attrs:{perm:c}}),h=$t({inputs:{x:d},backend:e,attrs:{shape:u}}),g=eo({inputs:{x:h},backend:e,attrs:{begin:p,size:f}});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),g}var ME={kernelName:ts,backendName:"cpu",kernelFunc:rU};function oU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:i}=o,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=oc(a,l,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,c)}var LE={kernelName:Fa,backendName:"cpu",kernelFunc:oU};function nU(r){let{inputs:t,backend:e}=r,{s0:o,s1:n}=t,s=e.data.get(o.dataId).values,i=e.data.get(n.dataId).values,a=v.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return e.makeTensorInfo([a.length],"int32",Int32Array.from(a))}var PE={kernelName:Pf,backendName:"cpu",kernelFunc:nU};var sU=xt(rn,(r,t)=>{let e=t;return r>e.clipValueMax?e.clipValueMax:r<e.clipValueMin?e.clipValueMin:r}),zE={kernelName:rn,backendName:"cpu",kernelFunc:sU};var iU=r=>{let{x:t}=r.inputs,e=r.backend,o=new Float32Array(b.sizeFromShape(t.shape)),n=e.data.get(t.dataId),s=n.complexTensorInfos.real,i=n.complexTensorInfos.imag,a=e.data.get(s.dataId).values,l=e.data.get(i.dataId).values;for(let c=0;c<a.length;c++){let u=a[c],p=l[c];o[c]=Math.hypot(u,p)}return e.makeOutput(o,t.shape,"float32")},BE={kernelName:es,backendName:"cpu",kernelFunc:iU};function jo(r){let{inputs:t,backend:e}=r,{input:o}=t,n=e.data.get(o.dataId).complexTensorInfos.imag,s=e.data.get(n.dataId).values;return e.makeTensorInfo(n.shape,n.dtype,s)}var VE={kernelName:ja,backendName:"cpu",kernelFunc:jo};function Ys(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o,s=b.parseAxisParam(n,t[0].shape)[0],i=t.map(h=>h.shape);v.assertParamsConsistent(i,s);let a=v.computeOutShape(t.map(h=>h.shape),s);if(b.sizeFromShape(a)===0)return e.makeTensorInfo(a,t[0].dtype,[]);let l=t.filter(h=>b.sizeFromShape(h.shape)>0);if(l.length===1)return qe({inputs:{x:l[0]},backend:e});if(l[0].dtype==="complex64"){let h=l.map(C=>Jr({inputs:{input:C},backend:e})),g=l.map(C=>jo({inputs:{input:C},backend:e})),x=Ys({inputs:h,backend:e,attrs:{axis:s}}),y=Ys({inputs:g,backend:e,attrs:{axis:s}}),w=Ee({inputs:{real:x,imag:y},backend:e});return h.forEach(C=>e.disposeIntermediateTensorInfo(C)),g.forEach(C=>e.disposeIntermediateTensorInfo(C)),e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(y),w}let c=l.map(h=>{let x=[-1,b.sizeFromShape(h.shape.slice(s))];return $t({inputs:{x:h},backend:e,attrs:{shape:x}})}),u=c.map(h=>({vals:e.data.get(h.dataId).values,shape:h.shape}));a=v.computeOutShape(c.map(h=>h.shape),1);let p=c[0].shape[0]===1,f=dd(u,a,t[0].dtype,p),m=v.computeOutShape(l.map(h=>h.shape),s),d=e.makeTensorInfo(m,t[0].dtype,f);return c.forEach(h=>e.disposeIntermediateTensorInfo(h)),d}var GE={kernelName:rs,backendName:"cpu",kernelFunc:Ys};function kC(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dataFormat:l,dilations:c,dimRoundingMode:u}=o;q([n,s],"conv2d");let p=v.convertConv2DDataFormat(l),f=v.computeConv2DInfo(n.shape,s.shape,i,c,a,u,!1,p),m=f.filterHeight,d=f.filterWidth,h=f.dilationHeight,g=f.dilationWidth,x=f.padInfo.left,y=f.padInfo.top,w=f.dataFormat==="channelsLast",C=new zt(f.outShape,n.dtype),I=b.computeStrides(n.shape),S=b.computeStrides(s.shape),E=I[0],A=w?I[1]:I[2],D=w?I[2]:1,_=w?1:I[1],P=C.strides[0],z=w?C.strides[1]:C.strides[2],B=w?C.strides[2]:1,G=w?1:C.strides[1],V=e.data.get(n.dataId).values,H=e.data.get(s.dataId).values,j=C.values;for(let U=0;U<f.batchSize;++U){let Y=U*E,J=U*P;for(let Q=0;Q<f.outHeight;++Q){let rt=J+Q*z,tt=Q*f.strideHeight-y;for(let it=0;it<m;++it){let ot=tt+it*h;if(ot<0||ot>=f.inHeight)continue;let ct=it*S[0],yt=Y+ot*A;for(let vt=0;vt<f.outWidth;++vt){let wt=rt+vt*B,At=vt*f.strideWidth-x;for(let Rt=0;Rt<d;++Rt){let Yt=At+Rt*g;if(Yt<0||Yt>=f.inWidth)continue;let re=ct+Rt*S[1],ye=yt+Yt*D,oe=re;for(let Jt=0;Jt<f.inChannels;++Jt){let xe=V[ye+Jt*_];for(let me=0;me<f.outChannels;++me)j[wt+me*G]+=xe*H[oe+me];oe+=f.outChannels}}}}}}return e.makeTensorInfo(C.shape,C.dtype,j)}var WE={kernelName:os,backendName:"cpu",kernelFunc:kC};function aU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,pad:a,dataFormat:l,dimRoundingMode:c,filterShape:u}=o;q([n,s],"conv2dBackpropFilter");let p=v.convertConv2DDataFormat(l),f=v.computeConv2DInfo(n.shape,u,i,1,a,c,!1,p),{strideHeight:m,strideWidth:d,filterHeight:h,filterWidth:g}=f,x=f.dataFormat==="channelsLast",y=new zt(f.filterShape,"float32"),w=f.padInfo.left,C=f.padInfo.top,I=e.data.get(n.dataId).values,S=e.data.get(s.dataId).values,E=new zt(n.shape,n.dtype,I),A=new zt(s.shape,s.dtype,S);for(let D=0;D<h;++D){let _=Math.max(0,Math.ceil((C-D)/m)),P=Math.min(f.outHeight,(f.inHeight+C-D)/m);for(let z=0;z<g;++z){let B=Math.max(0,Math.ceil((w-z)/d)),G=Math.min(f.outWidth,(f.inWidth+w-z)/d);for(let V=0;V<f.inChannels;++V)for(let H=0;H<f.outChannels;++H){let j=0;for(let U=0;U<f.batchSize;++U)for(let Y=_;Y<P;++Y){let J=D+Y*m-C;for(let Q=B;Q<G;++Q){let rt=z+Q*d-w;x?j+=E.get(U,J,rt,V)*A.get(U,Y,Q,H):j+=E.get(U,V,J,rt)*A.get(U,H,Y,Q)}}y.set(j,D,z,V,H)}}}return e.makeTensorInfo(y.shape,y.dtype,y.values)}var UE={kernelName:Oa,backendName:"cpu",kernelFunc:aU};function lU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{inputShape:i,strides:a,pad:l,dataFormat:c,dimRoundingMode:u}=o;q([n,s],"conv2dBackpropInput");let p=b.computeStrides(s.shape),f=b.computeStrides(n.shape),m=v.convertConv2DDataFormat(c),d=v.computeConv2DInfo(i,s.shape,a,1,l,u,!1,m),h=new zt(d.inShape,"float32"),g=h.values,x=e.data.get(n.dataId).values,y=e.data.get(s.dataId).values,[w,C,I]=p,{batchSize:S,filterHeight:E,filterWidth:A,inChannels:D,inHeight:_,inWidth:P,outChannels:z,outHeight:B,outWidth:G,strideHeight:V,strideWidth:H}=d;m=d.dataFormat;let j=E-1-d.padInfo.top,U=A-1-d.padInfo.left,Y=m==="channelsLast",J=h.strides[0],Q=Y?h.strides[1]:h.strides[2],rt=Y?h.strides[2]:1,tt=Y?1:h.strides[1],it=f[0],ot=Y?f[1]:f[2],ct=Y?f[2]:1,yt=Y?1:f[1];for(let vt=0;vt<S;++vt)for(let wt=0;wt<D;++wt)for(let At=0;At<_;++At){let Rt=At-j,Yt=Math.max(0,Math.ceil(Rt/V)),re=Math.min(B,(E+Rt)/V);for(let ye=0;ye<P;++ye){let oe=ye-U,Jt=Math.max(0,Math.ceil(oe/H)),xe=Math.min(G,(A+oe)/H),me=0;for(let Be=Yt;Be<re;++Be){let Un=Be*V-Rt;for(let $r=Jt;$r<xe;++$r){let oi=$r*H-oe,po=it*vt+ot*Be+ct*$r,tn=w*(E-1-Un)+C*(A-1-oi)+I*wt;for(let Hn=0;Hn<z;++Hn){let Kn=x[po+yt*Hn],qn=y[tn+Hn];me+=Kn*qn}}}let Qo=J*vt+Q*At+rt*ye+tt*wt;g[Qo]=me}}return e.makeTensorInfo(h.shape,h.dtype,h.values)}var HE={kernelName:ns,backendName:"cpu",kernelFunc:lU};function cU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l}=o;q([n,s],"conv3d");let c=v.computeConv3DInfo(n.shape,s.shape,i,l,a),{filterDepth:u,filterHeight:p,filterWidth:f,dilationDepth:m,dilationHeight:d,dilationWidth:h,padInfo:g}=c,x=g.front,y=g.left,w=g.top,C=new zt(c.outShape,n.dtype),I=e.data.get(n.dataId).values,S=e.data.get(s.dataId).values,E=C.values,A=b.computeStrides(n.shape),D=b.computeStrides(s.shape);for(let _=0;_<c.batchSize;++_){let P=_*A[0],z=_*C.strides[0];for(let B=0;B<c.outDepth;++B){let G=z+B*C.strides[1],V=B*c.strideDepth-x;for(let H=0;H<u;++H){let j=V+H*m;if(j<0||j>=c.inDepth)continue;let U=H*D[0],Y=P+j*A[1];for(let J=0;J<c.outHeight;++J){let Q=G+J*C.strides[2],rt=J*c.strideHeight-w;for(let tt=0;tt<p;++tt){let it=rt+tt*d;if(it<0||it>=c.inHeight)continue;let ot=U+tt*D[1],ct=Y+it*A[2];for(let yt=0;yt<c.outWidth;++yt){let vt=Q+yt*c.outChannels,wt=yt*c.strideWidth-y;for(let At=0;At<f;++At){let Rt=wt+At*h;if(Rt<0||Rt>=c.inWidth)continue;let Yt=ot+At*D[2],re=ct+Rt*c.inChannels,ye=Yt;for(let oe=0;oe<c.inChannels;++oe){let Jt=I[re+oe];for(let xe=0;xe<c.outChannels;++xe)E[vt+xe]+=Jt*S[ye+xe];ye+=c.outChannels}}}}}}}}return e.makeTensorInfo(C.shape,C.dtype,C.values)}var KE={kernelName:ss,backendName:"cpu",kernelFunc:cU};function uU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,pad:a,filterShape:l}=o;q([n,s],"conv3dBackpropFilterV2");let c=b.computeStrides(n.shape),u=b.computeStrides(s.shape),p=v.computeConv3DInfo(n.shape,l,i,1,a),f=p.strideDepth,m=p.strideHeight,d=p.strideWidth,h=p.filterDepth,g=p.filterHeight,x=p.filterWidth,y=new zt(p.filterShape,"float32"),w=y.values,[C,I,S,E]=y.strides,A=e.data.get(s.dataId).values,[D,_,P,z]=u,B=e.data.get(n.dataId).values,[G,V,H,j]=c,U=p.padInfo.front,Y=p.padInfo.left,J=p.padInfo.top;for(let Q=0;Q<h;++Q){let rt=Math.max(0,Math.ceil((U-Q)/f)),tt=Math.min(p.outDepth,(p.inDepth+U-Q)/f),it=Q*C;for(let ot=0;ot<g;++ot){let ct=Math.max(0,Math.ceil((J-ot)/m)),yt=Math.min(p.outHeight,(p.inHeight+J-ot)/m),vt=ot*I+it;for(let wt=0;wt<x;++wt){let At=Math.max(0,Math.ceil((Y-wt)/d)),Rt=Math.min(p.outWidth,(p.inWidth+Y-wt)/d),Yt=wt*S+vt;for(let re=0;re<p.inChannels;++re){let ye=re*E+Yt;for(let oe=0;oe<p.outChannels;++oe){let Jt=0;for(let xe=0;xe<p.batchSize;++xe){let me=xe*G,Qo=xe*D;for(let Be=rt;Be<tt;++Be){let $r=(Q+Be*f-U)*V+me,oi=Be*_+Qo;for(let po=ct;po<yt;++po){let Hn=(ot+po*m-J)*H+$r,Kn=po*P+oi;for(let qn=At;qn<Rt;++qn){let Cx=(wt+qn*d-Y)*j+Hn,wx=qn*z+Kn;Jt+=B[Cx+re]*A[wx+oe]}}}}w[ye+oe]=Jt}}}}}return e.makeTensorInfo(y.shape,y.dtype,y.values)}var qE={kernelName:Ma,backendName:"cpu",kernelFunc:uU};function pU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{pad:i,strides:a,inputShape:l}=o;q([n],"conv3dBackpropInputV2");let c=b.computeStrides(n.shape),u=b.computeStrides(s.shape),p=v.computeConv3DInfo(l,s.shape,a,1,i),f=new zt(p.inShape,"float32"),m=f.values,[d,h,g,x]=f.strides,y=e.data.get(n.dataId).values,[w,C,I,S]=c,E=e.data.get(s.dataId).values,[A,D,_,P]=u,{batchSize:z,filterDepth:B,filterHeight:G,filterWidth:V,inChannels:H,inDepth:j,inHeight:U,inWidth:Y,outChannels:J,outDepth:Q,outHeight:rt,outWidth:tt,strideDepth:it,strideHeight:ot,strideWidth:ct}=p,yt=B-1-p.padInfo.front,vt=G-1-p.padInfo.top,wt=V-1-p.padInfo.left;for(let At=0;At<z;++At)for(let Rt=0;Rt<H;++Rt)for(let Yt=0;Yt<j;++Yt){let re=Yt-yt,ye=Math.max(0,Math.ceil(re/it)),oe=Math.min(Q,(B+re)/it);for(let Jt=0;Jt<U;++Jt){let xe=Jt-vt,me=Math.max(0,Math.ceil(xe/ot)),Qo=Math.min(rt,(G+xe)/ot);for(let Be=0;Be<Y;++Be){let Un=Be-wt,$r=Math.max(0,Math.ceil(Un/ct)),oi=Math.min(tt,(V+Un)/ct),po=0;for(let tn=ye;tn<oe;++tn){let Hn=tn*it-re;for(let Kn=me;Kn<Qo;++Kn){let qn=Kn*ot-xe;for(let Uc=$r;Uc<oi;++Uc){let Cx=Uc*ct-Un,wx=w*At+C*tn+I*Kn+S*Uc,GD=A*(B-1-Hn)+D*(G-1-qn)+_*(V-1-Cx)+P*Rt;for(let _f=0;_f<J;++_f){let WD=y[wx+_f],UD=E[GD+_f];po+=WD*UD}}}}m[d*At+h*Yt+g*Jt+x*Be+Rt]=po}}}return e.makeTensorInfo(f.shape,f.dtype,f.values)}var jE={kernelName:La,backendName:"cpu",kernelFunc:pU};var fU=xt("Cos",r=>Math.cos(r)),XE={kernelName:"Cos",backendName:"cpu",kernelFunc:fU};var mU=xt(on,r=>Math.cosh(r)),YE={kernelName:on,backendName:"cpu",kernelFunc:mU};function dU(r){let{inputs:t,backend:e,attrs:o}=r,{image:n,boxes:s,boxInd:i}=t,{cropSize:a,method:l,extrapolationValue:c}=o,[u,p,f,m]=n.shape,d=s.shape[0],[h,g]=a,x=pt([d,h,g,m],"float32"),y=e.data.get(s.dataId).values,w=e.data.get(i.dataId).values,C=e.data.get(n.dataId).values,I=b.computeStrides(n.shape),S=b.computeStrides(x.shape);for(let E=0;E<d;E++){let A=E*4,D=y[A],_=y[A+1],P=y[A+2],z=y[A+3],B=w[E];if(B>=u)continue;let G=h>1?(P-D)*(p-1)/(h-1):0,V=g>1?(z-_)*(f-1)/(g-1):0;for(let H=0;H<h;H++){let j=h>1?D*(p-1)+H*G:.5*(D+P)*(p-1);if(j<0||j>p-1){for(let U=0;U<g;U++)for(let Y=0;Y<m;Y++){let J=Y+U*S[2]+H*S[1]+E*S[0];x.values[J]=c}continue}if(l==="bilinear"){let U=Math.floor(j),Y=Math.ceil(j),J=j-U;for(let Q=0;Q<g;Q++){let rt=g>1?_*(f-1)+Q*V:.5*(_+z)*(f-1);if(rt<0||rt>f-1){for(let ct=0;ct<m;ct++){let yt=ct+Q*S[2]+H*S[1]+E*S[0];x.values[yt]=c}continue}let tt=Math.floor(rt),it=Math.ceil(rt),ot=rt-tt;for(let ct=0;ct<m;ct++){let yt=ct+tt*I[2]+U*I[1]+B*I[0],vt=C[yt];yt=ct+it*I[2]+U*I[1]+B*I[0];let wt=C[yt];yt=ct+tt*I[2]+Y*I[1]+B*I[0];let At=C[yt];yt=ct+it*I[2]+Y*I[1]+B*I[0];let Rt=C[yt],Yt=vt+(wt-vt)*ot,re=At+(Rt-At)*ot;yt=ct+Q*S[2]+H*S[1]+E*S[0],x.values[yt]=Yt+(re-Yt)*J}}}else for(let U=0;U<g;++U){let Y=g>1?_*(f-1)+U*V:.5*(_+z)*(f-1);if(Y<0||Y>f-1){for(let rt=0;rt<m;rt++){let tt=rt+U*S[2]+H*S[1]+E*S[0];x.values[tt]=c}continue}let J=Math.round(Y),Q=Math.round(j);for(let rt=0;rt<m;rt++){let tt=rt+J*I[2]+Q*I[1]+B*I[0],it=rt+U*S[2]+H*S[1]+E*S[0];x.values[it]=C[tt]}}}}return e.makeTensorInfo(x.shape,x.dtype,x.values)}var ZE={kernelName:za,backendName:"cpu",kernelFunc:dU};function hU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;q(n,"cumprod");let l=v.getAxesPermutation([s],n.shape.length),c=n;l!=null&&(c=ie({inputs:{x:n},backend:e,attrs:{perm:l}}));let u=v.getInnerMostAxes(1,n.shape.length)[0];if(u!==c.shape.length-1)throw new Error(`backend.cumprod in CPU expects an inner-most axis=${c.shape.length-1} but got axis=${u}`);let p=Ce(c.dtype,"int32"),f=b.makeOnesTypedArray(b.sizeFromShape(c.shape),p),m=e.data.get(c.dataId).values,d=c.shape[c.shape.length-1],h=a?(x,y)=>x+d-y-1:(x,y)=>x+y;for(let x=0;x<m.length;x+=d)for(let y=0;y<d;y++){let w=h(x,y);if(y===0)f[w]=i?1:m[w];else{let C=h(x,y-1);f[w]=i?m[C]*f[C]:m[w]*f[C]}}let g=e.makeTensorInfo(c.shape,p,f);if(l!=null){let x=v.getUndoAxesPermutation(l),y=ie({inputs:{x:g},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(c),y}return g}var JE={kernelName:Pa,backendName:"cpu",kernelFunc:hU};function gU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,exclusive:i,reverse:a}=o;q(n,"cumsum");let l=v.getAxesPermutation([s],n.shape.length),c=n;l!=null&&(c=ie({inputs:{x:n},backend:e,attrs:{perm:l}}));let u=v.getInnerMostAxes(1,n.shape.length)[0];if(u!==c.shape.length-1)throw new Error(`backend.cumsum in CPU expects an inner-most axis=${c.shape.length-1} but got axis=${u}`);let p=Ce(c.dtype,"int32"),f=b.makeZerosTypedArray(b.sizeFromShape(c.shape),p),m=e.data.get(c.dataId).values,d=c.shape[c.shape.length-1],h=a?(x,y)=>x+d-y-1:(x,y)=>x+y;for(let x=0;x<m.length;x+=d)for(let y=0;y<d;y++){let w=h(x,y);if(y===0)f[w]=i?0:m[w];else{let C=h(x,y-1);f[w]=i?m[C]+f[C]:m[w]+f[C]}}let g=e.makeTensorInfo(c.shape,p,f);if(l!=null){let x=v.getUndoAxesPermutation(l),y=ie({inputs:{x:g},backend:e,attrs:{perm:x}});return e.disposeIntermediateTensorInfo(g),e.disposeIntermediateTensorInfo(c),y}return g}var QE={kernelName:is,backendName:"cpu",kernelFunc:gU};function xU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,weights:s}=t,{size:i,binaryOutput:a}=o;if(n.shape.length===1){let l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=oc(l,c,s.dtype,s.shape,i);return e.makeTensorInfo([i],s.dtype,u)}else if(n.shape.length===2){let l=e.bufferSync(n),c=e.bufferSync(s),u=md(l,c,i,a);return e.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var t$={kernelName:Ba,backendName:"cpu",kernelFunc:xU};function bU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockSize:s,dataFormat:i}=o;b.assert(i==="NHWC",()=>`Only NHWC dataFormat supported on CPU for depthToSpace. Got ${i}`);let a=n.shape[0],l=n.shape[1],c=n.shape[2],u=n.shape[3],p=l*s,f=c*s,m=u/(s*s),d=e.data.get(n.dataId).values,h=new Float32Array(a*p*f*m),g=0;for(let x=0;x<a;++x)for(let y=0;y<p;++y){let w=Math.floor(y/s),C=y%s;for(let I=0;I<f;++I){let S=Math.floor(I/s),E=I%s,A=(C*s+E)*m;for(let D=0;D<m;++D){let P=D+A+u*(S+c*(w+l*x));h[g++]=d[P]}}}return e.makeTensorInfo([a,p,f,m],n.dtype,h)}var e$={kernelName:zf,backendName:"cpu",kernelFunc:bU};function TC(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s}=t,{strides:i,pad:a,dilations:l,dimRoundingMode:c}=o;q([n,s],"depthwiseConv2DNative");let u=b.computeStrides(n.shape),p=b.computeStrides(s.shape),f=l;f==null&&(f=[1,1]),b.assert(v.eitherStridesOrDilationsAreOne(i,f),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${f}'`);let m=v.computeConv2DInfo(n.shape,s.shape,i,f,a,c,!0),{filterHeight:d,filterWidth:h,dilationHeight:g,dilationWidth:x,padInfo:y}=m,w=y.left,C=y.top,I=m.outChannels/m.inChannels,S=new zt(m.outShape,n.dtype),E=e.data.get(n.dataId).values,A=e.data.get(s.dataId).values,D=S.values;for(let _=0;_<m.batchSize;++_){let P=_*u[0],z=_*S.strides[0];for(let B=0;B<m.outHeight;++B){let G=z+B*S.strides[1],V=B*m.strideHeight-C;for(let H=0;H<d;++H){let j=V+H*g;if(j<0||j>=m.inHeight)continue;let U=H*p[0],Y=P+j*u[1];for(let J=0;J<m.outWidth;++J){let Q=G+J*S.strides[2],rt=J*m.strideWidth-w;for(let tt=0;tt<h;++tt){let it=rt+tt*x;if(it<0||it>=m.inWidth)continue;let ot=U+tt*p[1],ct=Y+it*m.inChannels,yt=Q,vt=ot;for(let wt=0;wt<m.inChannels;++wt){let At=E[ct+wt];for(let Rt=0;Rt<I;++Rt)D[yt+Rt]+=At*A[vt+Rt];yt+=I,vt+=I}}}}}}return e.makeTensorInfo(S.shape,S.dtype,S.values)}var r$={kernelName:as,backendName:"cpu",kernelFunc:TC};function yU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,dy:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,filterShape:u}=o;q([n,s],"depthwiseConv2dNativeBackpropFilter");let p=v.computeConv2DInfo(n.shape,u,i,a,l,c,!0),{strideHeight:f,strideWidth:m,filterHeight:d,filterWidth:h}=p,g=new zt(p.filterShape,"float32"),x=p.padInfo.left,y=p.padInfo.top,w=p.outChannels/p.inChannels,C=e.data.get(n.dataId).values,I=new zt(n.shape,n.dtype,C),S=e.data.get(s.dataId).values,E=new zt(s.shape,s.dtype,S);for(let A=0;A<d;++A){let D=Math.max(0,Math.ceil((y-A)/f)),_=Math.min(p.outHeight,(p.inHeight+y-A)/f);for(let P=0;P<h;++P){let z=Math.max(0,Math.ceil((x-P)/m)),B=Math.min(p.outWidth,(p.inWidth+x-P)/m);for(let G=0;G<p.outChannels;++G){let V=Math.trunc(G/w),H=G%w,j=0;for(let U=0;U<p.batchSize;++U)for(let Y=D;Y<_;++Y){let J=A+Y*f-y;for(let Q=z;Q<B;++Q){let rt=P+Q*m-x;j+=I.get(U,J,rt,V)*E.get(U,Y,Q,G)}}g.set(j,A,P,V,H)}}}return e.makeTensorInfo(g.shape,g.dtype,g.values)}var o$={kernelName:Va,backendName:"cpu",kernelFunc:yU};function CU(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,filter:s}=t,{strides:i,dilations:a,pad:l,dimRoundingMode:c,inputShape:u}=o;q([n,s],"depthwiseConv2DNativeBackpropInput");let p=b.computeStrides(n.shape),f=b.computeStrides(s.shape),m=v.computeConv2DInfo(u,s.shape,i,a,l,c,!0),d=new zt(m.inShape,"float32"),h=d.values,[g,x,y]=d.strides,w=e.data.get(n.dataId).values,[C,I,S]=p,E=e.data.get(s.dataId).values,[A,D,_]=f,{batchSize:P,filterHeight:z,filterWidth:B,inChannels:G,inHeight:V,inWidth:H,outChannels:j,outHeight:U,outWidth:Y,strideHeight:J,strideWidth:Q}=m,rt=z-1-m.padInfo.top,tt=B-1-m.padInfo.left,it=j/G;for(let ot=0;ot<P;++ot)for(let ct=0;ct<G;++ct)for(let yt=0;yt<V;++yt){let vt=yt-rt,wt=Math.max(0,Math.ceil(vt/J)),At=Math.min(U,(z+vt)/J);for(let Rt=0;Rt<H;++Rt){let Yt=Rt-tt,re=Math.max(0,Math.ceil(Yt/Q)),ye=Math.min(Y,(B+Yt)/Q),oe=0;for(let Jt=wt;Jt<At;++Jt){let xe=Jt*J-vt;for(let me=re;me<ye;++me){let Qo=me*Q-Yt,Be=C*ot+I*Jt+S*me,Un=A*(z-1-xe)+D*(B-1-Qo)+_*ct;for(let $r=0;$r<it;++$r){let oi=ct*it+$r,po=w[Be+oi],tn=E[Un+$r];oe+=po*tn}}}h[g*ot+x*yt+y*Rt+ct]=oe}}return e.makeTensorInfo(d.shape,d.dtype,d.values)}var n$={kernelName:Ga,backendName:"cpu",kernelFunc:CU};function wU(r){let{inputs:t,backend:e}=r,{x:o}=t,n=b.sizeFromShape(o.shape),s=e.data.get(o.dataId).values,i=pt([n,n],o.dtype),a=i.values;for(let c=0;c<s.length;c++)a[c*n+c]=s[c];let l=[...o.shape,...o.shape];return e.makeTensorInfo(l,i.dtype,i.values)}var s$={kernelName:Bf,backendName:"cpu",kernelFunc:wU};var i$={kernelName:Wa,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n}=r,{strides:s,pad:i,dilations:a}=e,l=t,c=l.data.get(o.dataId).values,u=o.shape.length,p=l.data.get(n.dataId).values,f=n.shape.length,{batchSize:m,inHeight:d,inWidth:h,inChannels:g,outHeight:x,outWidth:y,padInfo:w,strideHeight:C,strideWidth:I,filterHeight:S,filterWidth:E,dilationHeight:A,dilationWidth:D,outShape:_}=v.computeDilation2DInfo(o.shape,n.shape,s,i,"NHWC",a),P=b.sizeFromShape(_),z=_.length,B=b.getArrayFromDType(o.dtype,P);for(let V=0;V<m;++V)for(let H=0;H<x;++H){let j=H*C-w.top;for(let U=0;U<y;++U){let Y=U*I-w.left;for(let J=0;J<g;++J){let Q=Number.MIN_SAFE_INTEGER;for(let tt=0;tt<S;++tt){let it=j+tt*A;if(it>=0&&it<d)for(let ot=0;ot<E;++ot){let ct=Y+ot*D;if(ct>=0&&ct<h){let yt=b.locToIndex([V,it,ct,J],u,b.computeStrides(o.shape)),vt=b.locToIndex([tt,ot,J],f,b.computeStrides(n.shape)),wt=c[yt]+p[vt];wt>Q&&(Q=wt)}}}let rt=b.locToIndex([V,H,U,J],z,b.computeStrides(_));B[rt]=Q}}}return{dataId:l.write(b.toTypedArray(B,o.dtype),_,o.dtype),shape:_,dtype:o.dtype}}};var a$={kernelName:Yc,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:i,pad:a,dilations:l}=e,c=t,u=b.toNestedArray(o.shape,c.data.get(o.dataId).values),p=b.toNestedArray(n.shape,c.data.get(n.dataId).values),{batchSize:f,inHeight:m,inWidth:d,inChannels:h,outHeight:g,outWidth:x,padInfo:y,strideHeight:w,strideWidth:C,filterHeight:I,filterWidth:S,dilationHeight:E,dilationWidth:A,outShape:D}=v.computeDilation2DInfo(o.shape,n.shape,i,a,"NHWC",l);b.assert(s.rank===D.length,()=>`Error in ${Yc}, dy must have the same rank as output ${D.length}, but got ${s.rank}`);let _=b.toNestedArray(D,c.data.get(s.dataId).values),P=b.makeZerosNestedTypedArray(n.shape,n.dtype);for(let B=0;B<f;++B)for(let G=0;G<g;++G){let V=G*w-y.top;for(let H=0;H<x;++H){let j=H*C-y.left;for(let U=0;U<h;++U){let Y=Number.MIN_SAFE_INTEGER,J=0,Q=0;for(let rt=0;rt<I;++rt){let tt=V+rt*E;if(tt>=0&&tt<m)for(let it=0;it<S;++it){let ot=j+it*A;if(ot>=0&&ot<d){let ct=u[B][tt][ot][U]+p[rt][it][U];ct>Y&&(Y=ct,J=rt,Q=it)}}}P[J][Q][U]+=_[B][G][H][U]}}}return{dataId:c.write(b.toTypedArray(P,o.dtype),n.shape,n.dtype),shape:n.shape,dtype:n.dtype}}};var l$={kernelName:Xc,backendName:"cpu",kernelFunc:({inputs:r,backend:t,attrs:e})=>{let{x:o,filter:n,dy:s}=r,{strides:i,pad:a,dilations:l}=e,c=t,u=b.toNestedArray(o.shape,c.data.get(o.dataId).values),p=b.toNestedArray(n.shape,c.data.get(n.dataId).values),{batchSize:f,inHeight:m,inWidth:d,inChannels:h,outHeight:g,outWidth:x,padInfo:y,strideHeight:w,strideWidth:C,filterHeight:I,filterWidth:S,dilationHeight:E,dilationWidth:A,outShape:D}=v.computeDilation2DInfo(o.shape,n.shape,i,a,"NHWC",l);b.assert(s.rank===D.length,()=>`Error in ${Xc}, dy must have the same rank as output ${D.length}, but got ${s.rank}`);let _=b.toNestedArray(D,c.data.get(s.dataId).values),P=b.makeZerosNestedTypedArray(o.shape,o.dtype);for(let B=0;B<f;++B)for(let G=0;G<g;++G){let V=G*w-y.top;for(let H=0;H<x;++H){let j=H*C-y.left;for(let U=0;U<h;++U){let Y=Number.MIN_SAFE_INTEGER,J=V<0?0:V,Q=j<0?0:j;for(let rt=0;rt<I;++rt){let tt=V+rt*E;if(tt>=0&&tt<m)for(let it=0;it<S;++it){let ot=j+it*A;if(ot>=0&&ot<d){let ct=u[B][tt][ot][U]+p[rt][it][U];ct>Y&&(Y=ct,J=tt,Q=ot)}}}P[B][J][Q][U]+=_[B][G][H][U]}}}return{dataId:c.write(b.toTypedArray(P,o.dtype),o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function IU(r){let{inputs:t,backend:e,attrs:o}=r,{image:n}=t,{canvas:s,options:i}=o,{contextOptions:a,imageOptions:l}=i||{},c=l?.alpha||1,u=a?.contextType||"2d";if(u!=="2d")throw new Error(`Context type ${a.contextType} is not supported by the CPU backend.`);let p=s.getContext(u,a?.contextAttributes||{});if(p==null)throw new Error(`Could not get the context with ${u} type.`);let[f,m]=n.shape.slice(0,2),d=n.shape.length===2?1:n.shape[2],h=e.data.get(n.dataId).values,g=n.dtype==="float32"?255:1,x=new Uint8ClampedArray(m*f*4);for(let w=0;w<f*m;++w){let C=[0,0,0,255*c];for(let S=0;S<d;S++){let E=h[w*d+S];if(n.dtype==="float32"){if(E<0||E>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${E}.`)}else if(n.dtype==="int32"&&(E<0||E>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${E}.`);d===1?(C[0]=E*g,C[1]=E*g,C[2]=E*g):C[S]=E*g}let I=w*4;x[I+0]=Math.round(C[0]),x[I+1]=Math.round(C[1]),x[I+2]=Math.round(C[2]),x[I+3]=Math.round(C[3])}s.width=m,s.height=f;let y=new ImageData(x,m,f);return p.putImageData(y,0,0),n}var c$={kernelName:Zc,backendName:"cpu",kernelFunc:IU};function Mn(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;q(n,"sum");let a;n.dtype==="bool"?a=Qr({inputs:{x:n},backend:e,attrs:{dtype:"int32"}}):a=qe({inputs:{x:n},backend:e});let l=a.shape.length,c=b.parseAxisParam(s,a.shape),u=v.getAxesPermutation(c,l),p=c,f=a;u!=null&&(f=ie({inputs:{x:a},backend:e,attrs:{perm:u}}),p=v.getInnerMostAxes(p.length,l)),v.assertAxesAreInnerMostDims("sum",p,f.shape.length);let[m,d]=v.computeOutAndReduceShapes(f.shape,p),h=v.upcastType(f.dtype,"int32"),g=ec(e,m,h),x=b.sizeFromShape(d),y=e.data.get(g.dataId).values,w=e.data.get(f.dataId).values;for(let C=0;C<y.length;++C){let I=C*x,S=0;for(let E=0;E<x;++E)S+=w[I+E];y[C]=S}if(i){let C=v.expandShapeToKeepDim(g.shape,c),I=g;g=$t({inputs:{x:g},backend:e,attrs:{shape:C}}),e.disposeIntermediateTensorInfo(I)}return e.disposeIntermediateTensorInfo(a),u!=null&&e.disposeIntermediateTensorInfo(f),g}var u$={kernelName:"Sum",backendName:"cpu",kernelFunc:Mn};function vU(r){let{inputs:t,backend:e,attrs:o}=r,{equation:n}=o,s=t,{allDims:i,summedDims:a,idDims:l}=v.decodeEinsumEquation(n,s.length);v.checkEinsumDimSizes(i.length,l,s);let{path:c,steps:u}=v.getEinsumComputePath(a,l),p=u.length,f=null,m=i.length,d=[];for(let h=0;h<p;++h){for(let g of u[h]){let{permutationIndices:x,expandDims:y}=v.getEinsumPermutation(m,l[g]),w;v.isIdentityPermutation(x)?w=s[g]:(w=ie({inputs:{x:s[g]},backend:e,attrs:{perm:x}}),d.push(w));let C=w.shape.slice();for(let I=0;I<y.length;++I)C.splice(y[I],0,1);b.arraysEqual(w.shape,C)||(w=$t({inputs:{x:w},backend:e,attrs:{shape:C}}),d.push(w)),f===null?f=w:(f=la({inputs:{a:w,b:f},backend:e}),d.push(f))}h<p-1&&(c[h]>=0&&(f=Mn({inputs:{x:f},backend:e,attrs:{axis:c[h]-(i.length-m),keepDims:!1}}),d.push(f)),m--)}for(let h of d)h!==f&&e.disposeIntermediateTensorInfo(h);return f}var p$={kernelName:Ua,backendName:"cpu",kernelFunc:vU};function SU(r){let{inputs:t,backend:e}=r,{dy:o,y:n}=t;q([o,n],"eluGrad");let s=new Float32Array(b.sizeFromShape(n.shape)),i=e.data.get(n.dataId).values,a=e.data.get(o.dataId).values;for(let l=0;l<i.length;++l){let c=i[l];c>=0?s[l]=a[l]:s[l]=a[l]*(c+1)}return e.makeTensorInfo(n.shape,"float32",s)}var f$={kernelName:Ha,backendName:"cpu",kernelFunc:SU};var kU=v.ERF_P,TU=v.ERF_A1,NU=v.ERF_A2,EU=v.ERF_A3,$U=v.ERF_A4,AU=v.ERF_A5,RU=xt("Erf",r=>{let t=Math.sign(r),e=Math.abs(r),o=1/(1+kU*e);return t*(1-((((AU*o+$U)*o+EU)*o+NU)*o+TU)*o*Math.exp(-e*e))}),m$={kernelName:"Erf",backendName:"cpu",kernelFunc:RU};function gc(r){let{inputs:t,backend:e,attrs:o}=r,{input:n}=t,{dim:s}=o,i=n.shape.length,a=n.shape.slice(),l=s;return s<0&&(b.assert(-(i+1)<=s,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+s+1),a.splice(l,0,1),$t({inputs:{x:n},backend:e,attrs:{shape:a}})}var d$={kernelName:ls,backendName:"cpu",kernelFunc:gc};var DU=Et((r,t)=>r/t),Xu=Dt(nn,DU),Yu={kernelName:nn,backendName:"cpu",kernelFunc:Xu};function cg(r,t,e){let o=r.shape,n=o[0],s=o[1],i=e.data.get(r.dataId),a=i.complexTensorInfos.real,l=i.complexTensorInfos.imag,c=[n,s],u=b.sizeFromShape(c),p=b.getTypedArrayFromDType("float32",u),f=b.getTypedArrayFromDType("float32",u);for(let g=0;g<n;g++){let x=eo({inputs:{x:a},backend:e,attrs:{begin:[g,0],size:[1,s]}}),y=eo({inputs:{x:l},backend:e,attrs:{begin:[g,0],size:[1,s]}}),w=Ee({inputs:{real:x,imag:y},backend:e}),{real:C,imag:I}=FU(w,t,e),S=v.mergeRealAndImagArrays(C,I);for(let E=0;E<s;E++){let A=v.getComplexWithIndex(S,E);p[g*s+E]=A.real,f[g*s+E]=A.imag}e.disposeIntermediateTensorInfo(x),e.disposeIntermediateTensorInfo(y),e.disposeIntermediateTensorInfo(w)}let m=e.makeTensorInfo(c,"float32",p),d=e.makeTensorInfo(c,"float32",f),h=Ee({inputs:{real:m,imag:d},backend:e});return e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(d),h}function FU(r,t,e){let o=b.sizeFromShape(r.shape),n=e.data.get(r.dataId),s=e.data.get(n.complexTensorInfos.real.dataId).values,i=e.data.get(n.complexTensorInfos.imag.dataId).values;if(_U(o)){let a=NC(s,i,o,t,e),l=[r.shape[0],r.shape[1]];if(t){let c=e.makeTensorInfo(l,"float32",a.real),u=e.makeTensorInfo(l,"float32",a.imag),p=e.makeTensorInfo([],"float32",b.createScalarValue(o,"float32")),f=qe({inputs:{x:p},backend:e}),m=Yu.kernelFunc({inputs:{a:c,b:p},backend:e}),d=Yu.kernelFunc({inputs:{a:u,b:f},backend:e}),h=e.data.get(m.dataId).values,g=e.data.get(d.dataId).values;return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(u),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(d),{real:h,imag:g}}return a}else{let a=v.mergeRealAndImagArrays(s,i),l=OU(a,o,t);return v.splitRealAndImagArrays(l)}}function _U(r){return(r&r-1)===0}function NC(r,t,e,o,n){if(e===1)return{real:r,imag:t};let s=v.mergeRealAndImagArrays(r,t),i=e/2,a=v.complexWithEvenIndex(s),l=a.real,c=a.imag,u=[l.length],p=n.makeTensorInfo(u,"float32",l),f=n.makeTensorInfo(u,"float32",c),m=Ee({inputs:{real:p,imag:f},backend:n}),d=v.complexWithOddIndex(s),h=d.real,g=d.imag,x=[h.length],y=n.makeTensorInfo(x,"float32",h),w=n.makeTensorInfo(x,"float32",g),C=Ee({inputs:{real:y,imag:w},backend:n}),I=NC(l,c,i,o,n),S=I.real,E=I.imag,A=[S.length],D=n.makeTensorInfo(A,"float32",S),_=n.makeTensorInfo(A,"float32",E),P=Ee({inputs:{real:D,imag:_},backend:n}),z=NC(h,g,i,o,n),B=z.real,G=z.imag,V=[B.length],H=n.makeTensorInfo(V,"float32",B),j=n.makeTensorInfo(V,"float32",G),U=Ee({inputs:{real:H,imag:j},backend:n}),Y=v.exponents(e,o),J=[Y.real.length],Q=n.makeTensorInfo(J,"float32",Y.real),rt=n.makeTensorInfo(J,"float32",Y.imag),tt=Ee({inputs:{real:Q,imag:rt},backend:n}),it=la({inputs:{a:tt,b:U},backend:n}),ot=Ko({inputs:{a:P,b:it},backend:n}),ct=Lu({inputs:{a:P,b:it},backend:n}),yt=Jr({inputs:{input:ot},backend:n}),vt=Jr({inputs:{input:ct},backend:n}),wt=jo({inputs:{input:ot},backend:n}),At=jo({inputs:{input:ct},backend:n}),Rt=Ys({inputs:[yt,vt],backend:n,attrs:{axis:0}}),Yt=Ys({inputs:[wt,At],backend:n,attrs:{axis:0}}),re=n.data.get(Rt.dataId).values,ye=n.data.get(Yt.dataId).values;return n.disposeIntermediateTensorInfo(p),n.disposeIntermediateTensorInfo(f),n.disposeIntermediateTensorInfo(m),n.disposeIntermediateTensorInfo(y),n.disposeIntermediateTensorInfo(w),n.disposeIntermediateTensorInfo(C),n.disposeIntermediateTensorInfo(D),n.disposeIntermediateTensorInfo(_),n.disposeIntermediateTensorInfo(P),n.disposeIntermediateTensorInfo(H),n.disposeIntermediateTensorInfo(j),n.disposeIntermediateTensorInfo(U),n.disposeIntermediateTensorInfo(Q),n.disposeIntermediateTensorInfo(rt),n.disposeIntermediateTensorInfo(tt),n.disposeIntermediateTensorInfo(it),n.disposeIntermediateTensorInfo(ot),n.disposeIntermediateTensorInfo(ct),n.disposeIntermediateTensorInfo(yt),n.disposeIntermediateTensorInfo(wt),n.disposeIntermediateTensorInfo(vt),n.disposeIntermediateTensorInfo(At),n.disposeIntermediateTensorInfo(Rt),n.disposeIntermediateTensorInfo(Yt),{real:re,imag:ye}}function OU(r,t,e){let o=new Float32Array(t*2);for(let n=0;n<t;n++){let s=0,i=0;for(let a=0;a<t;a++){let l=v.exponent(n*a,t,e),c=v.getComplexWithIndex(r,a);s+=c.real*l.real-c.imag*l.imag,i+=c.real*l.imag+c.imag*l.real}e&&(s/=t,i/=t),v.assignToTypedArray(o,s,i,n)}return o}function MU(r){let{inputs:t,backend:e}=r,{input:o}=t,n=b.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],i=n/s,a=$t({inputs:{x:o},backend:e,attrs:{shape:[i,s]}}),l=cg(a,!1,e),c=$t({inputs:{x:l},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(l),c}var h$={kernelName:"FFT",backendName:"cpu",kernelFunc:MU};function Zu(r){let{backend:t,attrs:e}=r,{shape:o,value:n,dtype:s}=e,i=s||b.inferDtype(n),a=b.getArrayFromDType(i,b.sizeFromShape(o));return LU(a,n,i),t.makeTensorInfo(o,i,a)}var g$={kernelName:Ka,backendName:"cpu",kernelFunc:Zu};function LU(r,t,e){r.fill(t)}var x$={kernelName:qa,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,n=e,s=b.getTypedArrayFromDType(o.dtype,b.sizeFromShape(o.shape)),[i,a,l,c]=o.shape,u=n.data.get(o.dataId).values;for(let f=0;f<i;f++){let m=f*l*a*c;for(let d=0;d<a;d++){let h=d*(l*c);for(let g=0;g<l;g++){let x=g*c;for(let y=0;y<c;y++){let w=Math.round(l-g-1),C=m+h+x+y,I=u[C];if(w>=0&&w<l){let S=w*c,E=m+h+S+y;I=u[E]}s[C]=I}}}}return{dataId:n.write(s,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};function PU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:f,activation:m,leakyreluAlpha:d}=o,h=kC({inputs:{x:n,filter:s},backend:e,attrs:{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:f}});if(i){let g=h;if(u==="NCHW"&&i.shape.length===1&&i.shape[0]!==1){let x=$t({inputs:{x:i},backend:e,attrs:{shape:[i.shape[0],1,1]}});h=Ko({inputs:{a:h,b:x},backend:e}),e.disposeIntermediateTensorInfo(x)}else h=Ko({inputs:{a:h,b:i},backend:e});e.disposeIntermediateTensorInfo(g)}if(m){let g=h;if(u==="NCHW"&&m==="prelu"&&a.shape.length===1&&a.shape[0]!==1){let x=$t({inputs:{x:a},backend:e,attrs:{shape:[a.shape[0],1,1]}});h=ha(e,h,m,x,d),e.disposeIntermediateTensorInfo(x)}else h=ha(e,h,m,a,d);e.disposeIntermediateTensorInfo(g)}return h}var b$={kernelName:Fi,backendName:"cpu",kernelFunc:PU};function zU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=t,{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:f,activation:m,leakyreluAlpha:d}=o,h=TC({inputs:{x:n,filter:s},backend:e,attrs:{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:f}});if(i){let g=h;h=Ko({inputs:{a:h,b:i},backend:e}),e.disposeIntermediateTensorInfo(g)}if(m){let g=h;h=ha(e,h,m,a,d),e.disposeIntermediateTensorInfo(g)}return h}var y$={kernelName:_i,backendName:"cpu",kernelFunc:zU};function BU(r){let{inputs:t,backend:e}=r,{params:o,indices:n}=t,s=b.sizeFromShape(o.shape),i=n.shape,a=i[i.length-1],[l,c,u,p]=v.prepareAndValidate(o,n);if(c===0)return e.makeTensorInfo(l,o.dtype,[]);let f=e.data.get(n.dataId).values,m=e.bufferSync(o),d=hd(f,m,o.dtype,c,a,u,p,o.shape,s);return e.makeTensorInfo(l,o.dtype,d.values)}var C$={kernelName:Vf,backendName:"cpu",kernelFunc:BU};function VU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,indices:s}=t,{axis:i,batchDims:a}=o;q([n,s],"gatherV2");let l=b.parseAxisParam(i,n.shape)[0],c=e.data.get(s.dataId).values,u=n.shape[l];for(let C=0;C<c.length;++C){let I=c[C];b.assert(I<=u-1&&I>=0,()=>`GatherV2: the index value ${I} is not in [0, ${u-1}]`)}let p=a;a==null&&(p=0);let f=b.sizeFromShape(s.shape),m=v.segment_util.collectGatherOpShapeInfo(n,s,l,p),d=$t({inputs:{x:n},backend:e,attrs:{shape:[m.batchSize,m.outerSize,m.dimSize,m.sliceSize]}}),h=$t({inputs:{x:s},backend:e,attrs:{shape:[m.batchSize,f/m.batchSize]}}),g=[m.batchSize,m.outerSize,f/m.batchSize,m.sliceSize],x=e.bufferSync(h),y=e.bufferSync(d),w=gd(y,x,g);return e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),e.makeTensorInfo(m.outputShape,w.dtype,w.values)}var w$={kernelName:us,backendName:"cpu",kernelFunc:VU};function GU(r){let{inputs:t,backend:e}=r,{input:o}=t,n=b.sizeFromShape(o.shape),s=o.shape[o.shape.length-1],i=n/s,a=$t({inputs:{x:o},backend:e,attrs:{shape:[i,s]}}),l=cg(a,!0,e),c=$t({inputs:{x:l},backend:e,attrs:{shape:o.shape}});return e.disposeIntermediateTensorInfo(a),e.disposeIntermediateTensorInfo(l),c}var I$={kernelName:Gf,backendName:"cpu",kernelFunc:GU};var WU=xt(wi,r=>Number.isFinite(r)?1:0,"bool"),v$={kernelName:wi,backendName:"cpu",kernelFunc:WU};var UU=xt(Ii,r=>Math.abs(r)===1/0?1:0,"bool"),S$={kernelName:Ii,backendName:"cpu",kernelFunc:UU};var HU=xt(vi,r=>Number.isNaN(r)?1:0,"bool"),k$={kernelName:vi,backendName:"cpu",kernelFunc:HU};function KU(r){let{backend:t,attrs:e}=r,{start:o,stop:n,num:s}=e,i=xd(o,n,s);return t.makeTensorInfo([i.length],"float32",i)}var T$={kernelName:Wf,backendName:"cpu",kernelFunc:KU};var qU=xt(cn,r=>Math.log1p(r)),N$={kernelName:cn,backendName:"cpu",kernelFunc:qU};var jU=Et((r,t)=>r&&t),XU=Dt(Ti,jU,null,"bool"),E$={kernelName:Ti,backendName:"cpu",kernelFunc:XU};var YU=xt(Ni,r=>r?0:1,"bool"),$$={kernelName:Ni,backendName:"cpu",kernelFunc:YU};var ZU=Et((r,t)=>r||t),JU=Dt(Jc,ZU,null,"bool"),A$={kernelName:Jc,backendName:"cpu",kernelFunc:JU};function QU(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{depthRadius:s,bias:i,alpha:a,beta:l}=o;q(n,"LRN");let c=n.shape[3],u=c-1,p=e.data.get(n.dataId).values,f=b.sizeFromShape(n.shape),m=new Float32Array(f);function d(h){let g=h%c,x=h-g+Math.max(0,g-s),y=h-g+Math.min(g+s,u),w=0;for(;x<=y;x++){let C=p[x];w+=C*C}return w}for(let h=0;h<f;h++){let g=d(h),x=p[h]*Math.pow(i+a*g,-l);m[h]=x}return e.makeTensorInfo(n.shape,n.dtype,m)}var R$={kernelName:"LRN",backendName:"cpu",kernelFunc:QU};function t4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,y:s,dy:i}=t,{depthRadius:a,bias:l,alpha:c,beta:u}=o;q(i,"LRNGrad");let p=b.sizeFromShape(i.shape),f=i.shape[3],m=e.data.get(i.dataId).values,d=e.data.get(n.dataId).values,h=e.data.get(s.dataId).values,g=new Float32Array(p),x=p;for(let y=0;y<x;y++){let w=y%f,C=y-w+Math.max(0,w-a),I=y-w+Math.min(f,w+a+1),S=0;for(let E=C;E<I;E++)S+=Math.pow(d[E],2);S=c*S+l;for(let E=C;E<I;E++){let A=-2*c*u*d[E]*h[y]/S;y===E&&(A+=Math.pow(S,-u)),A*=m[y],g[E]+=A}}return e.makeTensorInfo(i.shape,n.dtype,g)}var D$={kernelName:Xa,backendName:"cpu",kernelFunc:t4};function EC(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reductionIndices:s,keepDims:i}=o,a=e,l=n.shape,c=l.length,u=b.parseAxisParam(s,l),p=u,f=v.getAxesPermutation(p,c),m=a.data.get(n.dataId).values;if(f!=null){let C=new Array(c);for(let I=0;I<C.length;I++)C[I]=l[f[I]];m=nc(m,l,n.dtype,f,C),p=v.getInnerMostAxes(p.length,c),l=C}q(n,"max"),v.assertAxesAreInnerMostDims("max",p,c);let[d,h]=v.computeOutAndReduceShapes(l,p),g=b.sizeFromShape(h),x=bd(m,g,d,n.dtype),y=a.write(x,d,n.dtype),w=d;return i&&(w=v.expandShapeToKeepDim(d,u)),{dataId:y,shape:w,dtype:n.dtype}}var F$={kernelName:"Max",backendName:"cpu",kernelFunc:EC};function e4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t;q(n,"maxPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;b.assert(v.eitherStridesOrDilationsAreOne(i,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=v.computePool2DInfo(n.shape,s,i,c,a,l),p;if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))p=qe({inputs:{x:n},backend:e});else{let f=e.data.get(n.dataId).values,m=b.computeStrides(n.shape),d=hc(f,n.shape,n.dtype,m,u,"max");p=e.makeTensorInfo(u.outShape,n.dtype,d.values)}return p}var _$={kernelName:fs,backendName:"cpu",kernelFunc:e4};function r4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l,dataFormat:c}=o;q(n,"maxPool3d");let u=v.computePool3DInfo(n.shape,s,i,1,a,l,c),p=e.data.get(n.dataId).values,f=lg(p,n.shape,n.dtype,b.computeStrides(n.shape),u,"max");return e.makeTensorInfo(f.shape,"float32",f.values)}var O$={kernelName:ms,backendName:"cpu",kernelFunc:r4};function o4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s}=t,{filterSize:i,strides:a,pad:l,dimRoundingMode:c}=o;q([n,s],"maxPool3DGrad");let u=v.computePool3DInfo(s.shape,i,a,1,l,c),p=e.bufferSync(s),f=AE(p,u),m=u.strideDepth,d=u.strideHeight,h=u.strideWidth,g=u.dilationDepth,x=u.dilationHeight,y=u.dilationWidth,w=u.effectiveFilterDepth,C=u.effectiveFilterHeight,I=u.effectiveFilterWidth,S=w-1-u.padInfo.front,E=I-1-u.padInfo.left,A=C-1-u.padInfo.top,D=pt(s.shape,"float32"),_=e.bufferSync(n);for(let P=0;P<u.batchSize;++P)for(let z=0;z<u.inChannels;++z)for(let B=0;B<u.inDepth;++B)for(let G=0;G<u.inHeight;++G)for(let V=0;V<u.inWidth;++V){let H=B-S,j=G-A,U=V-E,Y=0;for(let J=0;J<w;J+=g){let Q=(H+J)/m;if(!(Q<0||Q>=u.outDepth||Math.floor(Q)!==Q))for(let rt=0;rt<C;rt+=x){let tt=(j+rt)/d;if(!(tt<0||tt>=u.outHeight||Math.floor(tt)!==tt))for(let it=0;it<I;it+=y){let ot=(U+it)/h;if(ot<0||ot>=u.outWidth||Math.floor(ot)!==ot)continue;let ct=w*C*I-1-f.get(P,Q,tt,ot,z),yt=J*C*I+rt*I+it,vt=ct===yt?1:0;if(vt===0)continue;let wt=_.get(P,Q,tt,ot,z);Y+=wt*vt}}}D.set(Y,P,B,G,V,z)}return e.makeTensorInfo(D.shape,D.dtype,D.values)}var M$={kernelName:Za,backendName:"cpu",kernelFunc:o4};function n4(r){let{inputs:t,backend:e,attrs:o}=r,{dy:n,input:s,output:i}=t,a=s;q([s,i],"maxPoolGrad");let{filterSize:l,strides:c,pad:u,dimRoundingMode:p}=o,f=v.computePool2DInfo(a.shape,l,c,1,u,p),m=e.data.get(a.dataId).values,d=pt(f.outShape,a.dtype,ag(m,a.shape,a.dtype,f).values),h=f.strideHeight,g=f.strideWidth,x=f.dilationHeight,y=f.dilationWidth,w=f.effectiveFilterHeight,C=f.effectiveFilterWidth,I=C-1-f.padInfo.left,S=w-1-f.padInfo.top,E=pt(a.shape,"float32"),A=e.data.get(n.dataId).values,D=pt(n.shape,"float32",A);for(let _=0;_<f.batchSize;++_)for(let P=0;P<f.inChannels;++P)for(let z=0;z<f.inHeight;++z)for(let B=0;B<f.inWidth;++B){let G=z-S,V=B-I,H=0;for(let j=0;j<w;j+=x){let U=(G+j)/h;if(!(U<0||U>=f.outHeight||Math.floor(U)!==U))for(let Y=0;Y<C;Y+=y){let J=(V+Y)/g;if(J<0||J>=f.outWidth||Math.floor(J)!==J)continue;let Q=w*C-1-d.get(_,U,J,P),rt=j*C+Y,tt=Q===rt?1:0;if(tt===0)continue;let it=D.get(_,U,J,P);H+=it*tt}}E.set(H,_,z,B,P)}return e.makeTensorInfo(E.shape,E.dtype,E.values)}var L$={kernelName:Ya,backendName:"cpu",kernelFunc:n4};function P$(r,t,e,o,n){let s=b.computeStrides(t),i=hc(r,t,e,s,n,"max"),a=ag(r,t,e,n,!0,o);return[i.values,a.values]}var z$={kernelName:Uf,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{x:o}=r,{filterSize:n,strides:s,pad:i,includeBatchInIndex:a}=t,l=e;q(o,"MaxPoolWithArgmax");let c=l.data.get(o.dataId).values,u=v.computePool2DInfo(o.shape,n,s,[1,1],i),[p,f]=P$(c,o.shape,o.dtype,a,u),m=l.write(p,u.outShape,o.dtype),d=l.write(f,u.outShape,o.dtype);return[{dataId:m,shape:u.outShape,dtype:o.dtype},{dataId:d,shape:u.outShape,dtype:"int32"}]}};function s4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o,a=b.parseAxisParam(s,n.shape),c=v.computeOutAndReduceShapes(n.shape,a)[1],u=b.sizeFromShape(c),p=[],f=e.makeTensorInfo([],"float32",new Float32Array([u]));p.push(f);let m=Qr({inputs:{x:n},backend:e,attrs:{dtype:"float32"}});p.push(m);let d=Xu({inputs:{a:m,b:f},backend:e});p.push(d);let h=Mn({inputs:{x:d},backend:e,attrs:{axis:s,keepDims:i}});return p.forEach(g=>e.disposeIntermediateTensorInfo(g)),h}var B$={kernelName:ds,backendName:"cpu",kernelFunc:s4};function i4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{axis:s,keepDims:i}=o;q(n,"min");let a=b.parseAxisParam(s,n.shape),l=a,c=v.getAxesPermutation(l,n.shape.length),u=n;c!=null&&(u=ie({inputs:{x:n},backend:e,attrs:{perm:c}}),l=v.getInnerMostAxes(l.length,n.shape.length)),v.assertAxesAreInnerMostDims("min",l,u.shape.length);let[p,f]=v.computeOutAndReduceShapes(u.shape,l),m=b.sizeFromShape(f),d=b.makeZerosTypedArray(b.sizeFromShape(p),u.dtype),h=e.data.get(u.dataId).values;for(let x=0;x<d.length;++x){let y=x*m,w=h[y];for(let C=0;C<m;++C){let I=h[y+C];(Number.isNaN(I)||I<w)&&(w=I)}d[x]=w}c!=null&&e.disposeIntermediateTensorInfo(u);let g=e.makeTensorInfo(p,u.dtype,d);if(i){let x=v.expandShapeToKeepDim(p,a),y=$t({inputs:{x:g},backend:e,attrs:{shape:x}});return e.disposeIntermediateTensorInfo(g),y}return g}var V$={kernelName:"Min",backendName:"cpu",kernelFunc:i4};function a4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,mode:i}=o;q(n,"mirrorPad");let a=s.map((w,C)=>w[0]+n.shape[C]+w[1]),l=s.map(w=>w[0]),c=s.map((w,C)=>w[0]+n.shape[C]),u=i==="reflect"?0:1,p=e.data.get(n.dataId).values,f=n.shape.length,m=b.computeStrides(n.shape),d=b.sizeFromShape(a),h=a.length,g=b.computeStrides(a),x=b.getTypedArrayFromDType(n.dtype,d);for(let w=0;w<d;w++){let C=b.indexToLoc(w,h,g);for(let S=0;S<h;S++)C[S]<l[S]?C[S]=l[S]*2-C[S]-u:C[S]>=c[S]&&(C[S]=(c[S]-1)*2-C[S]+u);C=C.map((S,E)=>S-l[E]);let I=b.locToIndex(C,f,m);x[w]=p[I]}return{dataId:e.write(x,a,n.dtype),shape:a,dtype:n.dtype}}var G$={kernelName:Ja,backendName:"cpu",kernelFunc:a4};var l4=Et(((r,t)=>{let e=r%t;return r<0&&t<0||r>=0&&t>=0?e:(e+t)%t})),c4=Dt("Mod",l4),W$={kernelName:"Mod",backendName:"cpu",kernelFunc:c4};var H$=vx(zb());function $C(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{dim:s}=o,i=n.shape.length,a=s;if(a===-1&&(a=i-1),a!==i-1)throw Error(`Softmax along a non-last dimension is not yet supported. Logits was rank ${i} and dim was ${a}`);let l=b.parseAxisParam([a],n.shape),c=EC({inputs:{x:n},backend:e,attrs:{reductionIndices:l,keepDims:!1}}),u=v.expandShapeToKeepDim(c.shape,l),p=$t({inputs:{x:c},backend:e,attrs:{shape:u}}),f=Lu({inputs:{a:n,b:p},backend:e}),m=Ny({inputs:{x:f},backend:e}),d=Mn({inputs:{x:m},backend:e,attrs:{axis:l,keepDims:!1}}),h=$t({inputs:{x:d},backend:e,attrs:{shape:u}}),g=Xu({inputs:{a:m,b:h},backend:e});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(p),e.disposeIntermediateTensorInfo(f),e.disposeIntermediateTensorInfo(m),e.disposeIntermediateTensorInfo(d),e.disposeIntermediateTensorInfo(h),g}var U$={kernelName:Es,backendName:"cpu",kernelFunc:$C};function u4(r){let{inputs:t,backend:e,attrs:o}=r,{logits:n}=t,{numSamples:s,seed:i,normalized:a}=o;q(n,"multinomial");let l=a?n:$C({inputs:{logits:n},backend:e,attrs:{dim:-1}}),c=l.shape[0],u=l.shape[1],p=e.data.get(l.dataId).values,f=[c,s],m=b.makeZerosTypedArray(b.sizeFromShape(f),"int32");for(let d=0;d<c;++d){let h=d*u,g=new Float32Array(u-1);g[0]=p[h];for(let w=1;w<g.length;++w)g[w]=g[w-1]+p[h+w];let x=H$.alea(i.toString()),y=d*s;for(let w=0;w<s;++w){let C=x();m[y+w]=g.length;for(let I=0;I<g.length;I++)if(C<g[I]){m[y+w]=I;break}}}return a||e.disposeIntermediateTensorInfo(l),e.makeTensorInfo(f,"int32",m)}var K$={kernelName:Hf,backendName:"cpu",kernelFunc:u4};var p4=He.nonMaxSuppressionV3Impl;function f4(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l}=o;q(n,"NonMaxSuppression");let c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,{selectedIndices:p}=p4(c,u,i,a,l);return e.makeTensorInfo([p.length],"int32",new Int32Array(p))}var q$={kernelName:Qa,backendName:"cpu",kernelFunc:f4};var m4=He.nonMaxSuppressionV4Impl;function d4(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,padToMaxOutputSize:c}=o;q(n,"NonMaxSuppressionPadded");let u=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,{selectedIndices:f,validOutputs:m}=m4(u,p,i,a,l,c);return[e.makeTensorInfo([f.length],"int32",new Int32Array(f)),e.makeTensorInfo([],"int32",new Int32Array([m]))]}var j$={kernelName:tl,backendName:"cpu",kernelFunc:d4};var h4=He.nonMaxSuppressionV5Impl;function g4(r){let{inputs:t,backend:e,attrs:o}=r,{boxes:n,scores:s}=t,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,softNmsSigma:c}=o;q(n,"NonMaxSuppressionWithScore");let u=e.data.get(n.dataId).values,p=e.data.get(s.dataId).values,f=i,m=a,d=l,h=c,{selectedIndices:g,selectedScores:x}=h4(u,p,f,m,d,h);return[e.makeTensorInfo([g.length],"int32",new Int32Array(g)),e.makeTensorInfo([x.length],"float32",new Float32Array(x))]}var X$={kernelName:el,backendName:"cpu",kernelFunc:g4};function x4(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n}=t,{dtype:s,depth:i,onValue:a,offValue:l}=o;q(n,"oneHot");let c=b.sizeFromShape(n.shape),u=new Float32Array(c*i);u.fill(l);let p=e.data.get(n.dataId).values;for(let f=0;f<c;++f)p[f]>=0&&p[f]<i&&(u[f*i+p[f]]=a);return e.makeTensorInfo([...n.shape,i],s,u)}var Y$={kernelName:gs,backendName:"cpu",kernelFunc:x4};function Ju(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("zerosLike is not supported for string tensors");if(o.dtype==="complex64"){let n=Jr({inputs:{input:o},backend:e}),s=Ju({inputs:{x:n},backend:e}),i=jo({inputs:{input:o},backend:e}),a=Ju({inputs:{x:i},backend:e}),l=Ee({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),l}else return Zu({backend:e,attrs:{shape:o.shape,value:0,dtype:o.dtype}})}var Z$={kernelName:Rs,backendName:"cpu",kernelFunc:Ju};function J$(r){let{inputs:t,backend:e}=r,{x:o}=t;if(o.dtype==="string")throw new Error("onesLike is not supported for string tensors");if(o.dtype==="complex64"){let n=Jr({inputs:{input:o},backend:e}),s=J$({inputs:{x:n},backend:e}),i=jo({inputs:{input:o},backend:e}),a=Ju({inputs:{x:i},backend:e}),l=Ee({inputs:{real:s,imag:a},backend:e});return e.disposeIntermediateTensorInfo(n),e.disposeIntermediateTensorInfo(s),e.disposeIntermediateTensorInfo(i),e.disposeIntermediateTensorInfo(a),l}else return Zu({backend:e,attrs:{shape:o.shape,value:1,dtype:o.dtype}})}var Q$={kernelName:hs,backendName:"cpu",kernelFunc:J$};function AC(r){let{inputs:t,backend:e,attrs:o}=r,{axis:n}=o;if(t.length===1)return gc({inputs:{input:t[0]},backend:e,attrs:{dim:n}});let s=t[0].shape,i=t[0].dtype;t.forEach(u=>{b.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),b.assert(i===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let a=[],l=t.map(u=>{let p=gc({inputs:{input:u},backend:e,attrs:{dim:n}});return a.push(p),p}),c=Ys({inputs:l,backend:e,attrs:{axis:n}});return a.forEach(u=>e.disposeIntermediateTensorInfo(u)),c}var t2={kernelName:xs,backendName:"cpu",kernelFunc:AC};function b4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{paddings:s,constantValue:i}=o;q(n,"pad");let a=s.map((y,w)=>y[0]+n.shape[w]+y[1]),l=s.map(y=>y[0]),c=e.data.get(n.dataId).values,u=b.sizeFromShape(n.shape),p=n.shape.length,f=b.computeStrides(n.shape),m=b.sizeFromShape(a),d=a.length,h=b.computeStrides(a),g=b.getTypedArrayFromDType(n.dtype,m);i!==0&&g.fill(i);for(let y=0;y<u;y++){let C=b.indexToLoc(y,p,f).map((S,E)=>S+l[E]),I=b.locToIndex(C,d,h);g[I]=c[y]}return{dataId:e.write(g,a,n.dtype),shape:a,dtype:n.dtype}}var ug={kernelName:bs,backendName:"cpu",kernelFunc:b4};var y4=Et((r,t)=>Math.pow(r,t)),C4=Dt("Pow",y4),e2={kernelName:"Pow",backendName:"cpu",kernelFunc:C4};function w4(r){let{inputs:t,backend:e,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:i}=t,{outputRaggedRank:a}=o,l=n.map(x=>e.data.get(x.dataId).values),c=n.map(x=>x.shape),u=e.data.get(s.dataId).values,p=e.data.get(i.dataId).values,[f,m,d]=yd(l,c,u,s.shape,s.dtype,p,i.shape,a),h=f.map(x=>e.makeTensorInfo([x.length],"int32",x)),g=e.makeTensorInfo(d,s.dtype,m);return h.concat([g])}var r2={kernelName:Kf,backendName:"cpu",kernelFunc:w4};function I4(r){let{inputs:t,backend:e}=r,{starts:o,limits:n,deltas:s}=t,i=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,[c,u]=Cd(i,o.shape,o.dtype,a,n.shape,l,s.shape),p=e.makeTensorInfo([c.length],"int32",c),f=e.makeTensorInfo([u.length],o.dtype,u);return[p,f]}var o2={kernelName:qf,backendName:"cpu",kernelFunc:I4};function v4(r){let{inputs:t,backend:e,attrs:o}=r,{shape:n,values:s,defaultValue:i,rowPartitionTensors:a}=t,{rowPartitionTypes:l}=o,c=e.data.get(n.dataId).values,u=e.data.get(s.dataId).values,p=e.data.get(i.dataId).values,f=a.map(g=>e.data.get(g.dataId).values),m=a.map(g=>g.shape),[d,h]=wd(c,n.shape,u,s.shape,s.dtype,p,i.shape,f,m,l);return e.makeTensorInfo(d,s.dtype,h)}var n2={kernelName:jf,backendName:"cpu",kernelFunc:v4};function S4(r){let{backend:t,attrs:e}=r,{start:o,stop:n,dtype:s,step:i}=e,a=Id(o,n,i,s);return t.makeTensorInfo([a.length],s,a)}var s2={kernelName:ol,backendName:"cpu",kernelFunc:S4};var k4=xt($i,r=>1/r),i2={kernelName:$i,backendName:"cpu",kernelFunc:k4};function T4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o;q(n,"resizeBilinear");let l=b.computeStrides(n.shape),[c,u]=a,[p,f,m,d]=n.shape,h=e.data.get(n.dataId).values,g=new Float32Array(b.sizeFromShape([p,c,u,d])),x=[s&&c>1?f-1:f,s&&u>1?m-1:m],y=[s&&c>1?c-1:c,s&&u>1?u-1:u],w=0,C=x[0]/y[0],I=x[1]/y[1];for(let S=0;S<p;S++)for(let E=0;E<c;E++){let A;i?A=C*(E+.5)-.5:A=C*E;let D=Math.max(0,Math.floor(A)),_=A-D,P=Math.min(f-1,Math.ceil(A)),z=S*l[0]+D*l[1],B=S*l[0]+P*l[1];for(let G=0;G<u;G++){let V;i?V=I*(G+.5)-.5:V=I*G;let H=Math.max(0,Math.floor(V)),j=V-H,U=Math.min(m-1,Math.ceil(V)),Y=z+H*l[2],J=B+H*l[2],Q=z+U*l[2],rt=B+U*l[2];for(let tt=0;tt<d;tt++){let it=h[Y+tt],ot=h[J+tt],ct=h[Q+tt],yt=h[rt+tt],vt=it+(ct-it)*j,wt=ot+(yt-ot)*j,At=vt+(wt-vt)*_;g[w++]=At}}}return e.makeTensorInfo([p,c,u,d],"float32",g)}var a2={kernelName:Is,backendName:"cpu",kernelFunc:T4};function N4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:i}=o;q([s,n],"resizeBilinearGrad");let a=b.computeStrides(n.shape),[l,c,u,p]=n.shape,[,f,m]=s.shape,d=new Float32Array(l*c*u*p),h=[i&&f>1?c-1:c,i&&m>1?u-1:u],g=[i&&f>1?f-1:f,i&&m>1?m-1:m],x=h[0]/g[0],y=h[1]/g[1],w=e.data.get(s.dataId).values,C=0;for(let I=0;I<l;I++){let S=I*a[0];for(let E=0;E<f;E++){let A=E*x,D=Math.floor(A),_=Math.min(Math.ceil(A),c-1),P=S+D*a[1],z=S+_*a[1],B=A-D,G=1-B;for(let V=0;V<m;V++){let H=V*y,j=Math.floor(H),U=Math.min(Math.ceil(H),u-1),Y=H-j,J=1-Y,Q=P+j*a[2],rt=P+U*a[2],tt=z+j*a[2],it=z+U*a[2],ot=G*J,ct=G*Y,yt=B*J,vt=B*Y;for(let wt=0;wt<p;wt++){let At=w[C++];d[Q+wt]+=At*ot,d[rt+wt]+=At*ct,d[tt+wt]+=At*yt,d[it+wt]+=At*vt}}}}return e.makeTensorInfo([l,u,c,p],"float32",d)}var l2={kernelName:il,backendName:"cpu",kernelFunc:N4};function E4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n}=t,{alignCorners:s,halfPixelCenters:i,size:a}=o;q(n,"resizeNearestNeighbor");let l=b.computeStrides(n.shape),[c,u]=a,[p,f,m,d]=n.shape,h=e.data.get(n.dataId).values,g=new Float32Array(p*c*u*d),x=[s&&c>1?f-1:f,s&&u>1?m-1:m],y=[s&&c>1?c-1:c,s&&u>1?u-1:u],w=x[0]/y[0],C=x[1]/y[1],I=0;for(let S=0;S<p;S++){let E=S*l[0];for(let A=0;A<c;A++){let D=i?w*(A+.5):w*A,_=Math.min(f-1,s?Math.round(D):Math.floor(D));i&&(_=Math.max(0,_));let P=E+_*l[1];for(let z=0;z<u;z++){let B=i?C*(z+.5):C*z,G=Math.min(m-1,s?Math.round(B):Math.floor(B));i&&(G=Math.max(0,G));let V=P+G*l[2];for(let H=0;H<d;H++){let j=h[V+H];g[I++]=j}}}}return e.makeTensorInfo([p,c,u,d],n.dtype,g)}var c2={kernelName:ws,backendName:"cpu",kernelFunc:E4};function $4(r){let{inputs:t,backend:e,attrs:o}=r,{images:n,dy:s}=t,{alignCorners:i}=o;q([s,n],"resizeNearestNeighborGrad");let a=b.computeStrides(n.shape),l=b.computeStrides(s.shape),[c,u,p,f]=n.shape,[,m,d]=s.shape,h=new Float32Array(c*u*p*f),g=e.data.get(s.dataId).values,x=[i&&m>1?u-1:u,i&&d>1?p-1:p],y=[i&&m>1?m-1:m,i&&d>1?d-1:d],w=x[0]/y[0],C=x[1]/y[1],I=1/w,S=1/C,E=Math.ceil(I)*2+2,A=Math.ceil(S)*2+2;for(let D=0;D<c;D++){let _=D*a[0];for(let P=0;P<u;P++){let z=_+P*a[1],B=Math.floor(P*I),G=Math.floor(B-E/2);for(let V=0;V<p;V++){let H=z+V*a[2],j=Math.floor(V*S),U=Math.floor(j-A/2);for(let Y=0;Y<f;Y++){let J=0;for(let Q=0;Q<E;Q++){let rt=Q+G;if(rt<0||rt>=m)continue;let tt=_+rt*l[1],it=rt*w,ot=Math.min(u-1,i?Math.round(it):Math.floor(it));if(P===ot)for(let ct=0;ct<A;ct++){let yt=ct+U;if(yt<0||yt>=d)continue;let vt=tt+yt*l[2],wt=yt*C,At=Math.min(p-1,i?Math.round(wt):Math.floor(wt));V===At&&(J+=g[vt+Y])}}h[H+Y]=J}}}}return e.makeTensorInfo(n.shape,n.dtype,h)}var u2={kernelName:sl,backendName:"cpu",kernelFunc:$4};function A4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{dims:s}=o;q(n,"reverse");let i=n.shape.length,a=b.parseAxisParam(s,n.shape);if(i===0)return qe({inputs:{x:n},backend:e});let l=new zt(n.shape,n.dtype),c=e.bufferSync(n);for(let u=0;u<l.size;u++){let p=l.indexToLoc(u),f=p.slice();a.forEach(m=>f[m]=n.shape[m]-1-f[m]),l.set(c.get(...f),...p)}return e.makeTensorInfo(l.shape,l.dtype,l.values)}var p2={kernelName:vs,backendName:"cpu",kernelFunc:A4};var f2={kernelName:cl,backendName:"cpu",kernelFunc:({inputs:r,attrs:t,backend:e})=>{let{image:o}=r,{radians:n,fillValue:s,center:i}=t,a=e,l=b.getTypedArrayFromDType(o.dtype,b.sizeFromShape(o.shape)),[c,u,p,f]=o.shape,[m,d]=v.getImageCenter(i,u,p),h=255,g=Math.sin(n),x=Math.cos(n),y=a.data.get(o.dataId).values;for(let C=0;C<c;C++){let I=C*p*u*f;for(let S=0;S<u;S++){let E=S*(p*f);for(let A=0;A<p;A++){let D=A*f;for(let _=0;_<f;_++){let P=[c,S,A,_],z=P[2],B=P[1],G=(z-m)*x-(B-d)*g,V=(z-m)*g+(B-d)*x;G=Math.round(G+m),V=Math.round(V+d);let H=s;if(typeof s!="number"&&(_===3?H=h:H=s[_]),G>=0&&G<p&&V>=0&&V<u){let U=V*(p*f),Y=G*f,J=I+U+Y+_;H=y[J]}let j=I+E+D+_;l[j]=H}}}}return{dataId:a.write(l,o.shape,o.dtype),shape:o.shape,dtype:o.dtype}}};var R4=xt(hn,r=>{let t=Math.floor(r);return r-t<.5?Math.floor(r):r-t>.5?Math.ceil(r):t%2===0?t:t+1}),m2={kernelName:hn,backendName:"cpu",kernelFunc:R4};function D4(r){let{inputs:t,backend:e,attrs:o}=r,{indices:n,updates:s}=t,{shape:i}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=v.calculateShapes(s,n,i),f=!0,m=e.bufferSync(n),d=e.bufferSync(s),h=Co(m,d,i,p,c,l,a,u,0,f);return e.makeTensorInfo(i,h.dtype,h.values)}var d2={kernelName:Xf,backendName:"cpu",kernelFunc:D4};function F4(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<t?e=n+1:o=n;return o}function _4(r,t){let e=0,o=r.length,n=0;for(;e<o;)n=Math.floor((e+o)/2),r[n]<=t?e=n+1:o=n;return o}function h2(r,t,e,o,n,s){let i=b.getArrayFromDType("int32",e*n);for(let a=0;a<e;++a){let l=r.slice(a*o,(a+1)*o),c=a*n;for(let u=0;u<n;++u)i[c+u]=s==="left"?F4(l,t[u+c]):_4(l,t[u+c])}return i}function O4(r){let{inputs:t,backend:e,attrs:o}=r,{sortedSequence:n,values:s}=t,{side:i}=o,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,c=h2(a,l,n.shape[0],n.shape[1],s.shape[1],i);return e.makeTensorInfo(s.shape,"int32",c)}var g2={kernelName:Zf,backendName:"cpu",kernelFunc:O4};function M4(r){let{inputs:t,backend:e}=r,{condition:o,t:n,e:s}=t;q([o,n,s],"select");let i=o.shape.length,a=e.data.get(o.dataId).values,l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=Ce(n.dtype,s.dtype),p=b.makeZerosTypedArray(b.sizeFromShape(n.shape),u),f=0,m=i===0||i>1||n.shape.length===1?1:b.sizeFromShape(n.shape.slice(1));for(let d=0;d<a.length;d++)for(let h=0;h<m;h++)a[d]===1?p[f++]=l[d]:p[f++]=c[d];return e.makeTensorInfo(n.shape,u,p)}var x2={kernelName:Ss,backendName:"cpu",kernelFunc:M4};var L4=v.SELU_SCALEALPHA,P4=v.SELU_SCALE,z4=xt(xn,r=>r>=0?P4*r:L4*(Math.exp(r)-1)),b2={kernelName:xn,backendName:"cpu",kernelFunc:z4};var B4=xt(Ai,r=>r<0?-1:r>0?1:0),y2={kernelName:Ai,backendName:"cpu",kernelFunc:B4};var V4=xt("Sin",r=>Math.sin(r)),C2={kernelName:"Sin",backendName:"cpu",kernelFunc:V4};var G4=xt(bn,r=>Math.sinh(r)),w2={kernelName:bn,backendName:"cpu",kernelFunc:G4};var W4=11920928955078125e-23,I2=Math.log(W4)+2,U4=xt(Cn,r=>{let t=r>-I2,e=r<I2,o=Math.exp(r),n;return e?n=o:t?n=r:n=Math.log(1+o),n}),v2={kernelName:Cn,backendName:"cpu",kernelFunc:U4};function H4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{blockShape:s,paddings:i}=o;q([n],"spaceToBatchND");let a=b.sizeFromShape(s),l=[[0,0]];l.push(...i);for(let S=1+s.length;S<n.shape.length;++S)l.push([0,0]);let c=ug.kernelFunc({inputs:{x:n},backend:e,attrs:{paddings:l,constantValue:0}}),u=v.getReshaped(c.shape,s,a,!1),p=v.getPermuted(u.length,s.length,!1),f=v.getReshapedPermuted(c.shape,s,a,!1),h=$t({inputs:{x:c},backend:e,attrs:{shape:u}}),y=ie({inputs:{x:h},backend:e,attrs:{perm:p}}),I=$t({inputs:{x:y},backend:e,attrs:{shape:f}});return e.disposeIntermediateTensorInfo(c),e.disposeIntermediateTensorInfo(h),e.disposeIntermediateTensorInfo(y),I}var S2={kernelName:Ts,backendName:"cpu",kernelFunc:H4};function K4(r){let{inputs:t,backend:e}=r,{indices:o,values:n,denseShape:s,defaultValue:i}=t;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
        ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
        ${n.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let a=e.data.get(o.dataId).values,l=e.data.get(n.dataId).values,c=e.data.get(s.dataId).values,u=e.data.get(i.dataId).values[0],[p,f,m,d,h]=vd(a,o.shape,o.dtype,l,n.dtype,c,u);return[e.makeTensorInfo(f,o.dtype,p),e.makeTensorInfo([f[0]],n.dtype,m),e.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(g=>Number(g)))),e.makeTensorInfo([h.length],o.dtype,new Int32Array(h))]}var k2={kernelName:Jf,backendName:"cpu",kernelFunc:K4};function q4(r){let{inputs:t,backend:e}=r,{inputIndices:o,inputShape:n,newShape:s}=t;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape
        ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape
        ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(e.data.get(n.dataId).values),a=e.data.get(o.dataId).values,l=Array.from(e.data.get(s.dataId).values),[c,u,p]=Sd(a,o.shape,o.dtype,i,l);return[e.makeTensorInfo(u,o.dtype,c),e.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var T2={kernelName:Qf,backendName:"cpu",kernelFunc:q4};function j4(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
          ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
          ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let i=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,[c,u]=sc(i,o.shape,o.dtype,a,l,!0);return e.makeTensorInfo(u,o.dtype,c)}var N2={kernelName:tm,backendName:"cpu",kernelFunc:j4};function X4(r){let{inputs:t,backend:e}=r,{data:o,indices:n,segmentIds:s}=t;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
         ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
         ${s.shape}`);if(n.shape[0]!==s.shape[0])throw new Error("segmentIds and indices should have same size.");let i=e.data.get(o.dataId).values,a=e.data.get(n.dataId).values,l=e.data.get(s.dataId).values,[c,u]=sc(i,o.shape,o.dtype,a,l);return e.makeTensorInfo(u,o.dtype,c)}var E2={kernelName:em,backendName:"cpu",kernelFunc:X4};function Y4(r){let{inputs:t,backend:e,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:i}=t,{outputShape:a}=o,{sliceRank:l,numUpdates:c,sliceSize:u,strides:p,outputSize:f}=v.calculateShapes(s,n,a),m=!1,d=e.bufferSync(n),h;switch(s.dtype){case"bool":{let g=e.bufferSync(s),x=!!e.data.get(i.dataId).values[0];h=Co(d,g,a,f,u,c,l,p,x,m);break}case"float32":{let g=e.bufferSync(s),x=e.data.get(i.dataId).values[0];h=Co(d,g,a,f,u,c,l,p,x,m);break}case"int32":{let g=e.bufferSync(s),x=e.data.get(i.dataId).values[0];h=Co(d,g,a,f,u,c,l,p,x,m);break}case"string":{let g=e.bufferSync(s),x=b.decodeString(e.data.get(i.dataId).values[0]);h=Co(d,g,a,f,u,c,l,p,x,m);break}default:throw new Error(`Unsupported type ${s.dtype}`)}return e.makeTensorInfo(a,h.dtype,h.values)}var $2={kernelName:rm,backendName:"cpu",kernelFunc:Y4};function Z4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{numOrSizeSplits:s,axis:i}=o,a=b.parseAxisParam(i,n.shape)[0],l=v.prepareSplitSize(n,s,a),c=new Array(n.shape.length).fill(0),u=n.shape.slice();return l.map(p=>{let f=[...u];f[a]=p;let m=eo({inputs:{x:n},backend:e,attrs:{begin:c,size:f}});return c[a]+=p,m})}var A2={kernelName:Ns,backendName:"cpu",kernelFunc:Z4};var R2={kernelName:al,backendName:"cpu",kernelFunc:({inputs:r,backend:t})=>{let{x:e}=r,o=t;q(e,"square");let n=o.data.get(e.dataId).values,s=new Float32Array(n.length);for(let a=0;a<n.length;++a){let l=n[a];s[a]=l*l}return{dataId:o.write(s,e.shape,e.dtype),shape:e.shape,dtype:e.dtype}}};var J4=xt(vn,(r,t)=>{let e=t;return isNaN(r)?NaN:r>0?1:e.alpha}),D2={kernelName:vn,backendName:"cpu",kernelFunc:J4};function Q4(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{begin:s,end:i,strides:a,beginMask:l,endMask:c,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:f}=o;q(n,"stridedSlice");let{finalShapeSparse:m,finalShape:d,isIdentity:h,sliceDim0:g,isSimpleSlice:x,begin:y,end:w,strides:C}=Ae.sliceInfo(n.shape,s,i,a,l,c,u,p,f),I;if(h)I=$t({inputs:{x:n},backend:e,attrs:{shape:d}});else if(g||x){b.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let S=Ae.computeOutShape(y,w,C),E=eo({inputs:{x:n},backend:e,attrs:{begin:y,size:S}});I=$t({inputs:{x:E},backend:e,attrs:{shape:d}}),e.disposeIntermediateTensorInfo(E)}else{let S=e.bufferSync(n),E=kd(m,S,C,y);I=e.makeTensorInfo(d,E.dtype,E.values)}return I}var F2={kernelName:om,backendName:"cpu",kernelFunc:Q4};function tH(r){let{inputs:t,backend:e,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:i,rightPad:a,padWidth:l,preserveShortSequences:c}=o,{data:u,dataSplits:p}=t,f=e.data.get(u.dataId).values,m=e.data.get(p.dataId).values,[d,h]=Td(f,m,n,s,i,a,l,c);return[e.makeTensorInfo([d.length],"string",d),e.makeTensorInfo(p.shape,"int32",h)]}var _2={kernelName:nm,backendName:"cpu",kernelFunc:tH};function eH(r){let{inputs:t,backend:e,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:i}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let a=e.data.get(s.dataId).values,l=e.data.get(i.dataId).values[0],[c,u,p]=Nd(a,l,n),f=u.length;return[e.makeTensorInfo([f,2],"int32",c),e.makeTensorInfo([f],"string",u),e.makeTensorInfo([2],"int32",new Int32Array(p))]}var O2={kernelName:sm,backendName:"cpu",kernelFunc:eH};function rH(r){let{inputs:t,backend:e,attrs:o}=r,{numBuckets:n}=o,{input:s}=t;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let i=e.data.get(s.dataId).values,a=Ed(i,n);return e.makeTensorInfo(s.shape,"int32",a)}var M2={kernelName:im,backendName:"cpu",kernelFunc:rH};var oH=xt("Tan",r=>Math.tan(r)),L2={kernelName:"Tan",backendName:"cpu",kernelFunc:oH};var nH=xt(In,r=>Math.tanh(r)),P2={kernelName:In,backendName:"cpu",kernelFunc:nH};function sH(r){let{inputs:t,backend:e}=r,{tensor:o,indices:n,updates:s}=t,{sliceRank:i,numUpdates:a,sliceSize:l,strides:c,outputSize:u}=v.calculateShapes(s,n,o.shape),p=!1,f=e.bufferSync(n),m=e.bufferSync(s),d=e.bufferSync(o),h=Co(f,m,o.shape,u,l,a,i,c,d,p);return e.makeTensorInfo(o.shape,h.dtype,h.values)}var z2={kernelName:Yf,backendName:"cpu",kernelFunc:sH};function iH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{reps:s}=o;q(n,"tile");let i=$d(e.bufferSync(n),s);return e.makeTensorInfo(i.shape,i.dtype,i.values)}var B2={kernelName:Fo,backendName:"cpu",kernelFunc:iH};function aH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n}=t,{k:s,sorted:i}=o;q(n,"topk");let a=e.data.get(n.dataId).values,[l,c]=Ad(a,n.shape,n.dtype,s,i);return[e.makeTensorInfo(l.shape,l.dtype,l.values),e.makeTensorInfo(c.shape,c.dtype,c.values)]}var V2={kernelName:am,backendName:"cpu",kernelFunc:aH};function lH(r){let{inputs:t,attrs:e,backend:o}=r,{image:n,transforms:s}=t,{interpolation:i,fillMode:a,fillValue:l,outputShape:c}=e,[u,p,f,m]=n.shape,[d,h]=c??[p,f],g=[u,d,h,m],x=b.computeStrides(n.shape),y=x[0],w=x[1],C=x[2],I=b.computeStrides(g),S=I[0],E=I[1],A=I[2],D=b.getTypedArrayFromDType(n.dtype,b.sizeFromShape(g));D.fill(l);let _=o.data.get(n.dataId).values,P=o.data.get(s.dataId).values;for(let B=0;B<u;++B){let G=s.shape[0]===1?P:P.subarray(B*8,B*8+8);for(let V=0;V<d;++V)for(let H=0;H<h;++H)for(let j=0;j<m;++j){let U,Y=G[6]*H+G[7]*V+1;if(Y===0)continue;let J=(G[0]*H+G[1]*V+G[2])/Y,Q=(G[3]*H+G[4]*V+G[5])/Y,rt=G2(J,f,a),tt=G2(Q,p,a);switch(i){case"nearest":U=mH(_,p,f,y,w,C,B,tt,rt,j,l);break;case"bilinear":U=dH(_,p,f,y,w,C,B,tt,rt,j,l);break;default:throw new Error(`Error in Transform: Expect 'nearest' or 'bilinear', but got ${i}`)}let it=B*S+V*E+H*A+j;D[it]=U}return o.makeTensorInfo(g,n.dtype,D)}return{dataId:o.write(D,g,n.dtype),shape:n.shape,dtype:n.dtype}}var W2={kernelName:ll,backendName:"cpu",kernelFunc:lH};function G2(r,t,e){switch(e){case"reflect":return cH(r,t);case"wrap":return uH(r,t);case"nearest":return fH(r,t);default:return pH(r,t)}}function cH(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=2*t;e<o&&(e=o*Math.trunc(-e/o)+e),e=e<-t?e+o:-e-1}else if(e>t-1)if(t<=1)e=0;else{let o=2*t;e-=o*Math.trunc(e/o),e>=t&&(e=o-e-1)}return b.clamp(0,e,t-1)}function uH(r,t){let e=r;if(e<0)if(t<=1)e=0;else{let o=t-1;e+=t*(Math.trunc(-e/o)+1)}else if(e>t-1)if(t<=1)e=0;else{let o=t-1;e-=t*Math.trunc(e/o)}return b.clamp(0,e,t-1)}function pH(r,t){return r}function fH(r,t){return b.clamp(0,r,t-1)}function Qu(r,t,e,o,n,s,i,a,l,c,u){let p=i*o+a*n+l*s+c;return 0<=a&&a<t&&0<=l&&l<e?r[p]:u}function mH(r,t,e,o,n,s,i,a,l,c,u){let p=Math.round(a),f=Math.round(l);return Qu(r,t,e,o,n,s,i,p,f,c,u)}function dH(r,t,e,o,n,s,i,a,l,c,u){let p=Math.floor(a),f=Math.floor(l),m=p+1,d=f+1,h=(d-l)*Qu(r,t,e,o,n,s,i,p,f,c,u)+(l-f)*Qu(r,t,e,o,n,s,i,p,d,c,u),g=(d-l)*Qu(r,t,e,o,n,s,i,m,f,c,u)+(l-f)*Qu(r,t,e,o,n,s,i,m,d,c,u);return(m-a)*h+(a-p)*g}function hH(r){let{inputs:t,attrs:e,backend:o}=r,{axis:n}=e,{x:s}=t;q(s,"unique");let i=o.data.get(s.dataId).values,{outputValues:a,outputShape:l,indices:c}=Rd(i,n,s.shape,s.dtype);return[o.makeTensorInfo(l,s.dtype,a),o.makeTensorInfo([c.length],"int32",c)]}var U2={kernelName:lm,backendName:"cpu",kernelFunc:hH};function gH(r){let{inputs:t,backend:e,attrs:o}=r,{value:n}=t,{axis:s}=o;s<0&&(s+=n.shape.length);let i=n.shape.length,a=n.shape[s],l=new Array(i-1),c=0;for(let m=0;m<i;m++)m!==s&&(l[c++]=n.shape[m]);let u=new Array(i).fill(0),p=n.shape.slice();p[s]=1;let f=new Array(a);for(let m=0;m<f.length;m++){u[s]=m;let d=eo({inputs:{x:n},backend:e,attrs:{begin:u,size:p}});f[m]=$t({inputs:{x:d},backend:e,attrs:{shape:l}}),e.disposeIntermediateTensorInfo(d)}return f}var H2={kernelName:$s,backendName:"cpu",kernelFunc:gH};function xH(r){let{inputs:t,backend:e,attrs:o}=r,{x:n,segmentIds:s}=t,{numSegments:i}=o;q(n,"unsortedSegmentSum");let a=n.shape.length,l=s.shape.length,c=[],u=[],p=a-l,f=s;for(let d=0;d<p;++d){let h=gc({inputs:{input:f},backend:e,attrs:{dim:d+1}});f=h,u.push(h)}for(let d=0;d<i;++d){let h=b.createScalarValue(d,"int32"),g=e.makeTensorInfo([],"int32",h),x=ky({inputs:{a:g,b:f},backend:e}),y=Qr({inputs:{x},backend:e,attrs:{dtype:"float32"}}),w=la({inputs:{a:y,b:n},backend:e}),C=Mn({inputs:{x:w},backend:e,attrs:{axis:0,keepDims:!1}});c.push(C),u.push(g),u.push(x),u.push(y),u.push(w),u.push(C)}let m=AC({inputs:c,backend:e,attrs:{axis:0}});return u.forEach(d=>e.disposeIntermediateTensorInfo(d)),m}var K2={kernelName:As,backendName:"cpu",kernelFunc:xH};var bH=[xE,Wv,bE,yE,jv,CE,wE,IE,vE,SE,kE,TE,NE,EE,$E,RE,DE,FE,_E,gE,OE,ME,LE,Xv,PE,qv,Yv,zE,Uv,BE,GE,WE,UE,HE,KE,qE,jE,XE,YE,ZE,JE,QE,t$,e$,r$,o$,n$,s$,i$,a$,l$,c$,p$,uE,f$,Zv,m$,Jv,d$,Qv,h$,g$,x$,tS,eS,b$,y$,C$,w$,rS,oS,Hv,I$,VE,v$,S$,k$,pE,nS,sS,T$,iS,N$,E$,$$,A$,R$,D$,F$,aS,_$,O$,M$,L$,z$,B$,V$,lS,G$,W$,K$,cS,uS,q$,j$,X$,pS,Y$,Q$,t2,ug,e2,fE,mS,r2,o2,n2,s2,Kv,Yu,i2,mE,dE,hE,a2,l2,c2,u2,p2,f2,m2,bS,d2,g2,x2,b2,CS,y2,C2,w2,wS,U$,v2,S2,k2,T2,N2,E2,$2,A2,vS,R2,SS,kS,D2,F2,_2,O2,M2,TS,u$,L2,P2,z2,B2,V2,W2,fS,U2,H2,K2,Z$];for(let r of bH)um(r);var Mr=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}},ar=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}},F=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}},dt=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}},pg=class r extends Error{constructor(t){super(t),Object.setPrototypeOf(this,r.prototype)}};var tp=class{constructor(t){this.maxEntries=t||100,this.cache=new Map}get(t){let e;return this.cache.has(t)&&(e=this.cache.get(t),this.cache.delete(t),this.cache.set(t,e)),e}put(t,e){if(this.cache.has(t))this.cache.delete(t);else if(this.cache.size>=this.maxEntries){let o=this.cache.keys().next().value;this.cache.delete(o)}this.cache.set(t,e)}getMaxEntries(){return this.maxEntries}setMaxEntries(t){if(t<0)throw new Error(`The maxEntries of LRU caches must be at least 0, but got ${t}.`);if(this.maxEntries>t)for(let e=0;e<this.maxEntries-t;e++){let o=this.cache.keys().next().value;this.cache.delete(o)}this.maxEntries=t}};function no(r,t){if(Array.isArray(r)){let e=[];for(let o=0;o<t;o++)e=e.concat(r);return e}else{let e=new Array(t);return e.fill(r),e}}function Lr(r,t){if(!r)throw new pg(t)}function DC(r,t){let e=0;for(let o of r)o===t&&e++;return e}function Fe(r){return r.length===1?r[0]:r}function Mt(r){return Array.isArray(r)?r:[r]}function so(r){let e=r.replace(/(.)([A-Z][a-z0-9]+)/g,"$1_$2").replace(/([a-z])([A-Z])/g,"$1_$2").toLowerCase();return e[0]!=="_"?e:"private"+e}function Ln(r){return r.length<=1||r.indexOf("_")===-1?r:r.replace(/[_]+(\w|$)/g,(t,e)=>e.toUpperCase())}var oo={};function xc(r){if(r==null)return null;let t={};return t.className=r.getClassName(),t.config=r.getConfig(),t}function RC(r){if(!(r==null||typeof r!="object"))if(Array.isArray(r))r.forEach(t=>RC(t));else{let t=Object.keys(r);for(let e of t){let o=r[e];o!=null&&typeof o=="object"&&(!Array.isArray(o)&&o.type==="ndarray"&&typeof o.value=="number"?r[e]=o.value:RC(o))}}}function Xo(r,t={},e={},o="object",n=!1){if(typeof r=="string"){let s=r,i;if(s in e)i=e[s];else if(s in oo)i=oo[s];else if(i=t[s],i==null)throw new F(`Unknown ${o}: ${r}. This may be due to one of the following reasons:
1. The ${o} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${o} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);return i}else{let s=r;if(s.className==null||s.config==null)throw new F(`${o}: Improper config format: ${JSON.stringify(s)}.
'className' and 'config' must set.`);let i=s.className,a,l;if(i in e?[a,l]=e[i]:i in oo?[a,l]=oo.className:i in t&&([a,l]=t[i]),a==null)throw new F(`Unknown ${o}: ${i}. This may be due to one of the following reasons:
1. The ${o} is defined in Python, in which case it needs to be ported to TensorFlow.js or your JavaScript code.
2. The custom ${o} is defined in JavaScript, but is not registered properly with tf.serialization.registerClass().`);if(l!=null){let c={};for(let m of Object.keys(oo))c[m]=oo[m];for(let m of Object.keys(e))c[m]=e[m];let u=s.config;u.customObjects=c;let p=Object.assign({},oo);for(let m of Object.keys(e))oo[m]=e[m];RC(s.config);let f=l(a,s.config,e,n);return oo=Object.assign({},p),f}else{let c=Object.assign({},oo);for(let p of Object.keys(e))oo[p]=e[p];let u=new a(s.config);return oo=Object.assign({},c),u}}}function yH(r,t){return r<t?-1:r>t?1:0}function ep(r,t){return-1*yH(r,t)}function io(r){if(r==null)return r;let t=[];for(let e of r)t.indexOf(e)===-1&&t.push(e);return t}function q2(r){if(r==null)throw new F(`Invalid value in obj: ${JSON.stringify(r)}`);for(let t in r)if(r.hasOwnProperty(t))return!1;return!0}function Yo(r,t,e){if(e!=null&&r.indexOf(e)<0)throw new F(`${e} is not a valid ${t}.  Valid values are ${r} or null/undefined.`)}function fg(r,t,e=0,o=1/0){return Lr(e>=0),Lr(o>=e),Array.isArray(r)&&r.length>=e&&r.length<=o&&r.every(n=>typeof n===t)}function ge(r,t){Array.isArray(r)?(b.assert(r.length>0,()=>`${t} is unexpectedly an empty array.`),r.forEach((e,o)=>ge(e,`element ${o+1} of ${t}`))):b.assert(Number.isInteger(r)&&r>0,()=>`Expected ${t} to be a positive integer, but got ${j2(r)}.`)}function j2(r){return r===null?"null":Array.isArray(r)?"["+r.map(t=>j2(t)).join(",")+"]":typeof r=="string"?`"${r}"`:`${r}`}function X2(r,t,e){let o=e!=null?e():b.now(),n;return(...i)=>{let a=e!=null?e():b.now();return a-o<t||(o=a,n=r(...i)),n}}function mg(r){return r==="relu"?"relu":r==="linear"?"linear":r==="elu"?"elu":null}var CH=0;function hg(){return CH++}var dg={};function Zs(r=""){return r in dg||(dg[r]=0),dg[r]+=1,r+dg[r].toString()}var Y2=["channelsFirst","channelsLast"],Z2=["nearest","bilinear"],J2=["valid","same","causal"],Q2=["max","avg"],tA=["sum","mul","concat","ave"];var bc=new Map;function ee(r){Yo(Y2,"DataFormat",r)}function rA(r){Yo(Z2,"InterpolationFormat",r)}function lr(r){Yo(J2,"PaddingMode",r)}function FC(r){Yo(Q2,"PoolMode",r)}var rp=[],eA="/";function So(r,t){rp.push(r);try{let e=t();return rp.pop(),e}catch(e){throw rp.pop(),e}}function wH(){return rp.length===0?"":rp.join(eA)+eA}function gg(r){if(!oA(r))throw new Error("Not a valid tensor name: '"+r+"'");return wH()+r}function xg(r){if(!oA(r))throw new Error("Not a valid tensor name: '"+r+"'");bc.has(r)||bc.set(r,0);let t=bc.get(r);if(bc.set(r,bc.get(r)+1),t>0){let e=`${r}_${t}`;return bc.set(e,1),e}else return r}var IH=new RegExp(/^[A-Za-z0-9][-A-Za-z0-9\._\/]*$/);function oA(r){return!!r.match(IH)}function nA(r){return r===parseInt(r.toString(),10)}function ao(r,t,e){t==null&&(t=0),e==null&&(e=r.length);let o=1;for(let n=t;n<e;++n)o*=r[n];return o}function ga(r){if(r.length===0)return Number.NaN;let t=Number.POSITIVE_INFINITY;for(let e=0;e<r.length;e++){let o=r[e];o<t&&(t=o)}return t}function ko(r){if(r.length===0)return Number.NaN;let t=Number.NEGATIVE_INFINITY;for(let e=0;e<r.length;e++){let o=r[e];o>t&&(t=o)}return t}function cr(r,t){if(t<r)throw new F(`end (${t}) < begin (${r}) is forbidden.`);let e=[];for(let o=r;o<t;++o)e.push(o);return e}var _C;function ve(){return _C==null&&(_C=Sm().epsilon()),_C}function ur(){return"channelsLast"}function Je(r,t){return X(r,t)}function zn(r,t=-1){let e=r.shape.slice();return t<0&&(t=e.length+t+1),e.splice(t,0,1),M(r,e)}function sA(r,t){return L(()=>{if(r.shape.length!==2)throw new F(`repeat() expects a rank-2 tensor, but received a rank-${r.shape.length} tensor.`);let e=zn(r,1);return yg(e,[1,t,1])})}function iA(r){let t=[ao(r.shape)];return M(r,t)}function aA(r){if(r.rank<=1)throw new F(`batchFlatten requires a minimum rank of 2. Got rank: ${r.rank}.`);let t=[r.shape[0],ao(r.shape,1)];return M(r,t)}function Pn(r,t,e){return L(()=>{switch(r.rank){case 1:return wu(r,t,e);case 2:return Vm(r,[t,0],[e,r.shape[1]]);case 3:return Iu(r,[t,0,0],[e,r.shape[1],r.shape[2]]);case 4:return Pl(r,[t,0,0,0],[e,r.shape[1],r.shape[2],r.shape[3]]);case 5:return Bt(r,[t,0,0,0,0],[e,r.shape[1],r.shape[2],r.shape[3],r.shape[4]]);case 6:return Bt(r,[t,0,0,0,0,0],[e,r.shape[1],r.shape[2],r.shape[3],r.shape[4],r.shape[5]]);default:throw new F(`sliceAlongFirstAxis() received an unsupported tensor rank: ${r.rank}`)}})}function OC(r,t,e){return L(()=>{switch(r.rank){case 1:return wu(r,t,e);case 2:return Vm(r,[0,t],[r.shape[0],e]);case 3:return Iu(r,[0,0,t],[r.shape[0],r.shape[1],e]);case 4:return Pl(r,[0,0,0,t],[r.shape[0],r.shape[1],r.shape[2],e]);default:throw new F(`sliceAlongLastAxis() received an unsupported tensor rank: ${r.rank}`)}})}function op(r,t,e,o){return L(()=>{switch(r.rank){case 1:return wu(r,t,e);case 2:switch(o){case 1:return Pn(r,t,e);case 2:return OC(r,t,e);default:throw new F(`The axis is not within the rank of the tensor ${o}`)}case 3:switch(o){case 1:return Pn(r,t,e);case 2:return Iu(r,[0,t,0],[r.shape[0],e,r.shape[2]]);case 3:return OC(r,t,e);default:throw new F(`The axis is not within the rank of the tensor ${o}`)}case 4:switch(o){case 1:return Pn(r,t,e);case 2:return Pl(r,[0,t,0,0],[r.shape[0],e,r.shape[2],r.shape[3]]);case 3:return Pl(r,[0,0,t,0],[r.shape[0],r.shape[1],e,r.shape[3]]);case 4:return OC(r,t,e);default:throw new F(`The axis is not within the rank of the tensor ${o}`)}default:throw new F(`sliceAlongLastAxis() received an unsupported tensor rank: ${r.rank}`)}})}function yc(r,t=-1){let e;return t<0&&(e=r[0].rank,e!==0?t=e:t=0),t===r[0].rank&&(t=-1),Ne(r,t)}function LC(r,t){switch(r.rank){case 1:return mb([r,t]);case 2:return db([r,t],0);case 3:return hb([r,t],0);case 4:return gb([r,t],0);default:throw new F(`concatAlongFirstAxis() received an unsupported tensor rank: ${r.rank}`)}}function yg(r,t){if(Array.isArray(t)||(t=[t]),r.rank!==t.length)throw new F(`The length of input n (${t.length}) does not match the number of dimensions in input x (${r.rank})`);return or(r,t)}function Cc(r,t=0,e=1,o,n){return Bm(r,t,e,o,n)}function lo(r,t,e,o){if(r.rank<2||t.rank<2)throw new dt(`dot requires both inputs to be rank >= 2 but got x shape = ${r.shape} and y shape = ${t.shape}`);if(t.rank>=3){let n=r.shape.slice(-1)[0],s=t.shape.slice(-2)[0];if(n!==s)throw new dt(`If rank y >= 3, then the second last dim of y must equal the last dim of x but got x shape = ${r.shape} and  y shape = ${t.shape}`)}if(r.rank===2&&t.rank===2)return ta.matMul({a:r,b:t,transposeA:!1,transposeB:!1,bias:o?MC(r.rank,o,ur()):null,activation:e});{let n=r.shape.slice(),s=n.pop();r=M(r,[-1,s]);let i=t.shape.slice(),a=i.pop(),l=i.pop(),c=[...i,a],u=Array.from({length:t.rank},(d,h)=>h===0?t.rank-2:h<=t.rank-2?h-1:h);t=M(Tt(t,u),[l,-1]);let p=[...n,...c];return M(ta.matMul({a:r,b:t,transposeA:!1,transposeB:!1,bias:o?MC(r.rank,o,ur()):null,activation:e}),p)}}function Cg(r,t,e){return L(()=>(Array.isArray(t)?t=Ie(t,"int32"):t=X(t,"int32"),hu(r,t,e)))}function xa(r){return R(r,r)}function MC(r,t,e){let o=t.shape;if(t.rank!==1&&t.rank!==r)throw new F(`Unexpected bias dimensions: ${t.rank}; expected it to be 1 or ${r}`);if(r===5){if(e==="channelsFirst")return o.length===1?M(t,[1,o[0],1,1,1]):M(t,[1,o[3],o[0],o[1],o[2]]);if(e==="channelsLast")return o.length===1?M(t,[1,1,1,1,o[0]]):M(t,[1].concat(o))}else if(r===4){if(e==="channelsFirst")return o.length===1?M(t,[1,o[0],1,1]):M(t,[1,o[2],o[0],o[1]]);if(e==="channelsLast")return o.length===1?M(t,[1,1,1,o[0]]):M(t,[1].concat(o))}else if(r===3){if(e==="channelsFirst")return o.length===1?M(t,[1,o[0],1]):M(t,[1,o[1],o[0]]);if(e==="channelsLast")return o.length===1?M(t,[1,1,o[0]]):M(t,[1].concat(o))}else if(r<3)return t;throw new F(`Unsupported input rank by biasAdd: ${t.rank}`)}function pr(r,t,e){return L(()=>(e==null&&(e=ur()),ee(e),K(r,MC(r.rank,t,e))))}function lA(r,t=1){if(t!==1)throw new dt(`Support for alpha values other than 1 (${t}) is not implemented yet.`);return qi(r)}function cA(r){return L(()=>et(r,K(Te(r),1)))}function wg(r,t,e,o){return L(()=>Qw(r,t,e,o))}function uA(r){return L(()=>{let t=K(.5,R(.2,r));return Ye(t,0,1)})}function Js(r,t,e=!1){return e?r():t()}var pA=["fanIn","fanOut","fanAvg"],fA=["normal","uniform","truncatedNormal"];function vH(r){Yo(pA,"FanMode",r)}function SH(r){Yo(fA,"Distribution",r)}var fr=class extends W.Serializable{fromConfigUsesCustomObjects(){return!1}getConfig(){return{}}},np=class extends fr{apply(t,e){return Qt(t,e)}};np.className="Zeros";W.registerClass(np);var ba=class extends fr{apply(t,e){return nr(t,e)}};ba.className="Ones";W.registerClass(ba);var sp=class extends fr{constructor(t){if(super(),typeof t!="object")throw new F(`Expected argument of type ConstantConfig but got ${t}`);if(t.value===void 0)throw new F(`config must have value set but got ${t}`);this.value=t.value}apply(t,e){return L(()=>R(bt(this.value),nr(t,e)))}getConfig(){return{value:this.value}}};sp.className="Constant";W.registerClass(sp);var ip=class extends fr{constructor(t){super(),this.DEFAULT_MINVAL=-.05,this.DEFAULT_MAXVAL=.05,this.minval=t.minval||this.DEFAULT_MINVAL,this.maxval=t.maxval||this.DEFAULT_MAXVAL,this.seed=t.seed}apply(t,e){return xo(t,this.minval,this.maxval,e,this.seed)}getConfig(){return{minval:this.minval,maxval:this.maxval,seed:this.seed}}};ip.className="RandomUniform";W.registerClass(ip);var ap=class extends fr{constructor(t){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=t.mean||this.DEFAULT_MEAN,this.stddev=t.stddev||this.DEFAULT_STDDEV,this.seed=t.seed}apply(t,e){if(e=e||"float32",e!=="float32"&&e!=="int32")throw new dt(`randomNormal does not support dType ${e}.`);return Cc(t,this.mean,this.stddev,e,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}};ap.className="RandomNormal";W.registerClass(ap);var lp=class extends fr{constructor(t){super(),this.DEFAULT_MEAN=0,this.DEFAULT_STDDEV=.05,this.mean=t.mean||this.DEFAULT_MEAN,this.stddev=t.stddev||this.DEFAULT_STDDEV,this.seed=t.seed}apply(t,e){if(e=e||"float32",e!=="float32"&&e!=="int32")throw new dt(`truncatedNormal does not support dType ${e}.`);return Su(t,this.mean,this.stddev,e,this.seed)}getConfig(){return{mean:this.mean,stddev:this.stddev,seed:this.seed}}};lp.className="TruncatedNormal";W.registerClass(lp);var cp=class extends fr{constructor(t){super(),this.gain=t.gain!=null?t.gain:1}apply(t,e){return L(()=>{if(t.length!==2||t[0]!==t[1])throw new F("Identity matrix initializer can only be used for 2D square matrices.");return R(this.gain,Al(t[0]))})}getConfig(){return{gain:this.gain}}};cp.className="Identity";W.registerClass(cp);function kH(r,t="channelsLast"){let e,o;if(ee(t),r.length===2)e=r[0],o=r[1];else if([3,4,5].indexOf(r.length)!==-1){if(t==="channelsFirst"){let n=ao(r,2);e=r[1]*n,o=r[0]*n}else if(t==="channelsLast"){let n=ao(r,0,r.length-2);e=r[r.length-2]*n,o=r[r.length-1]*n}}else{let n=ao(r);e=Math.sqrt(n),o=Math.sqrt(n)}return[e,o]}var Qe=class extends fr{constructor(t){if(super(),t.scale<0)throw new F(`scale must be a positive float. Got: ${t.scale}`);this.scale=t.scale==null?1:t.scale,this.mode=t.mode==null?"fanIn":t.mode,vH(this.mode),this.distribution=t.distribution==null?"normal":t.distribution,SH(this.distribution),this.seed=t.seed}apply(t,e){let o=kH(t),n=o[0],s=o[1],i=this.scale;if(this.mode==="fanIn"?i/=Math.max(1,n):this.mode==="fanOut"?i/=Math.max(1,s):i/=Math.max(1,(n+s)/2),this.distribution==="normal"){let a=Math.sqrt(i);if(e=e||"float32",e!=="float32"&&e!=="int32")throw new dt(`${this.getClassName()} does not support dType ${e}.`);return Su(t,0,a,e,this.seed)}else{let a=Math.sqrt(3*i);return xo(t,-a,a,e,this.seed)}}getConfig(){return{scale:this.scale,mode:this.mode,distribution:this.distribution,seed:this.seed}}};Qe.className="VarianceScaling";W.registerClass(Qe);var wc=class extends Qe{constructor(t){super({scale:1,mode:"fanAvg",distribution:"uniform",seed:t==null?null:t.seed})}getClassName(){return Qe.className}};wc.className="GlorotUniform";W.registerClass(wc);var Ic=class extends Qe{constructor(t){super({scale:1,mode:"fanAvg",distribution:"normal",seed:t==null?null:t.seed})}getClassName(){return Qe.className}};Ic.className="GlorotNormal";W.registerClass(Ic);var vc=class extends Qe{constructor(t){super({scale:2,mode:"fanIn",distribution:"normal",seed:t==null?null:t.seed})}getClassName(){return Qe.className}};vc.className="HeNormal";W.registerClass(vc);var Sc=class extends Qe{constructor(t){super({scale:2,mode:"fanIn",distribution:"uniform",seed:t==null?null:t.seed})}getClassName(){return Qe.className}};Sc.className="HeUniform";W.registerClass(Sc);var kc=class extends Qe{constructor(t){super({scale:1,mode:"fanIn",distribution:"normal",seed:t==null?null:t.seed})}getClassName(){return Qe.className}};kc.className="LeCunNormal";W.registerClass(kc);var Tc=class extends Qe{constructor(t){super({scale:1,mode:"fanIn",distribution:"uniform",seed:t==null?null:t.seed})}getClassName(){return Qe.className}};Tc.className="LeCunUniform";W.registerClass(Tc);var up=class extends fr{constructor(t){super(),this.DEFAULT_GAIN=1,this.ELEMENTS_WARN_SLOW=2e3,this.gain=t.gain==null?this.DEFAULT_GAIN:t.gain,this.seed=t.seed}apply(t,e){return L(()=>{if(t.length<2)throw new dt("Shape must be at least 2D.");if(e!=="int32"&&e!=="float32"&&e!==void 0)throw new TypeError(`Unsupported data type ${e}.`);e=e;let o=b.sizeFromShape(t.slice(0,-1)),n=t[t.length-1],s=o*n;s>this.ELEMENTS_WARN_SLOW&&console.warn(`Orthogonal initializer is being called on a matrix with more than ${this.ELEMENTS_WARN_SLOW} (${s}) elements: Slowness may result.`);let i=[Math.max(n,o),Math.min(n,o)],a=Cc(i,0,1,e,this.seed),l=SI.qr(a,!1),c=l[0],p=l[1].flatten().stridedSlice([0],[Math.min(n,o)*Math.min(n,o)],[Math.min(n,o)+1]);return c=R(c,p.sign()),o<n&&(c=c.transpose()),R(bt(this.gain),c.reshape(t))})}getConfig(){return{gain:this.gain,seed:this.seed}}};up.className="Orthogonal";W.registerClass(up);var mA={constant:"Constant",glorotNormal:"GlorotNormal",glorotUniform:"GlorotUniform",heNormal:"HeNormal",heUniform:"HeUniform",identity:"Identity",leCunNormal:"LeCunNormal",leCunUniform:"LeCunUniform",ones:"Ones",orthogonal:"Orthogonal",randomNormal:"RandomNormal",randomUniform:"RandomUniform",truncatedNormal:"TruncatedNormal",varianceScaling:"VarianceScaling",zeros:"Zeros"};function dA(r,t={}){return Xo(r,W.SerializationMap.getMap().classNameMap,t,"initializer")}function Xt(r){return xc(r)}function Gt(r){if(typeof r=="string"){let t=r in mA?mA[r]:r;if(t==="GlorotNormal")return new Ic;if(t==="GlorotUniform")return new wc;if(t==="HeNormal")return new vc;if(t==="HeUniform")return new Sc;if(t==="LeCunNormal")return new kc;if(t==="LeCunUniform")return new Tc;{let e={};return e.className=t,e.config={},dA(e)}}else return r instanceof fr?r:dA(r)}function Ig(r){return Array.isArray(r)&&Array.isArray(r[0])}function Nc(r){return r.length===0?[]:Array.isArray(r[0])?r:[r]}function ft(r){let t;if(Array.isArray(r)){if(r.length!==1)throw new F(`Expected Tensor length to be 1; got ${r.length}`);t=r[0]}else t=r;return t}function St(r){if(Array.isArray(r)&&Array.isArray(r[0])){if(r.length===1)return r=r,r[0];throw new F(`Expected exactly 1 Shape; got ${r.length}`)}else return r}function Ec(r){let t=0;for(let e of r)e.shape.length===0?t+=1:t+=e.shape.reduce((o,n)=>o*n);return t}var gA="Variable",pp=class{constructor(t,e="float32",o=gA,n=!0,s=null){this.dtype=e??"float32",this.shape=t.shape,this.id=hg(),o=o??gA,this.originalName=gg(o),this.name=xg(this.originalName),this.trainable_=n,this.constraint=s,this.val=Wb(t,this.trainable_,this.name,this.dtype)}read(){return this.assertNotDisposed(),this.val}write(t){return this.assertNotDisposed(),NH(this.val,t),this.val.id!==t.id&&(this.val.assign(t),this.constraint!=null&&this.val.assign(this.constraint.apply(this.val))),this}dispose(){this.assertNotDisposed(),this.val.dispose()}assertNotDisposed(){if(this.val.isDisposed)throw new Error(`LayersVariable ${this.name} is already disposed.`)}get trainable(){return this.trainable_}set trainable(t){this.trainable_=t,this.val.trainable=t}};function NH(r,t){if(r.shape.toString()!==t.shape.toString())throw new Error("Shape mismatch: "+JSON.stringify(r.shape)+" vs. "+JSON.stringify(t.shape))}function fp(r){return r.map(t=>t.read())}function $c(r){r.forEach(t=>{t[0].write(t[1])})}var Ht=class{constructor(t){this.dtype=t.dtype,this.shape=t.shape,t.shape!=null?this.ndim=t.shape.length:this.ndim=t.ndim,this.maxNDim=t.maxNDim,this.minNDim=t.minNDim,this.axes=t.axes||{}}},tr=class{constructor(t,e,o,n,s,i,a){this.dtype=t,this.shape=e,this.sourceLayer=o,this.inputs=n,this.callArgs=s,this.outputTensorIndex=a,this.id=hg(),i!=null&&(this.originalName=gg(i),this.name=xg(this.originalName)),this.rank=e.length}},EH=0,Bn=class{constructor(t,e){this.callArgs=e,this.id=EH++,this.outboundLayer=t.outboundLayer,this.inboundLayers=t.inboundLayers,this.nodeIndices=t.nodeIndices,this.tensorIndices=t.tensorIndices,this.inputTensors=t.inputTensors,this.outputTensors=t.outputTensors,this.inputMasks=t.inputMasks,this.outputMasks=t.outputMasks,this.inputShapes=t.inputShapes,this.outputShapes=t.outputShapes;for(let o of t.inboundLayers)o?.outboundNodes.push(this);t.outboundLayer.inboundNodes.push(this)}getConfig(){let t=[];for(let e of this.inboundLayers)e!=null?t.push(e.name):t.push(null);return{outboundLayer:this.outboundLayer?this.outboundLayer.name:null,inboundLayers:t,nodeIndices:this.nodeIndices,tensorIndices:this.tensorIndices}}},$H=0,ht=class extends W.Serializable{constructor(t={}){super(),this._callHook=null,this._addedWeightNames=[],this._stateful=!1,this.id=$H++,this.activityRegularizer=null,this.inputSpec=null,this.supportsMasking=!1,this._trainableWeights=[],this._nonTrainableWeights=[],this._losses=[],this._updates=[],this._built=!1,this.inboundNodes=[],this.outboundNodes=[];let e=t.name;if(!e){let o=this.getClassName();e=so(o)+"_"+Zs(o)}if(this.name=e,this.trainable_=t.trainable==null?!0:t.trainable,t.inputShape!=null||t.batchInputShape!=null){let o;if(t.batchInputShape!=null)o=t.batchInputShape;else if(t.inputShape!=null){let s=null;t.batchSize!=null&&(s=t.batchSize),o=[s].concat(t.inputShape)}this.batchInputShape=o;let n=t.dtype;n==null&&(n=t.inputDType),n==null&&(n="float32"),this.dtype=n}t.weights!=null?this.initialWeights=t.weights:this.initialWeights=null,this._refCount=null,this.fastWeightInitDuringBuild=!1}static nodeKey(t,e){return t.name+"_ib-"+e.toString()}getNodeAtIndex(t,e){if(this.inboundNodes.length===0)throw new ar(`The layer has never been called and thus has no defined ${e}.`);if(this.inboundNodes.length<=t)throw new F(`Asked to get ${e} at node ${t}, but the layer has only ${this.inboundNodes.length} inbound nodes.`);return this.inboundNodes[t]}getInputAt(t){return Fe(this.getNodeAtIndex(t,"input").inputTensors)}getOutputAt(t){return Fe(this.getNodeAtIndex(t,"output").outputTensors)}get input(){if(this.inboundNodes.length>1)throw new Mr(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer input" is ill-defined. Use \`getInputAt(nodeIndex)\` instead.`);if(this.inboundNodes.length===0)throw new Mr(`Layer ${this.name} is not connected, no input to return.`);return Fe(this.getNodeAtIndex(0,"input").inputTensors)}get output(){if(this.inboundNodes.length===0)throw new Mr(`Layer ${this.name} has no inbound nodes.`);if(this.inboundNodes.length>1)throw new Mr(`Layer ${this.name} has multiple inbound nodes, hence the notion of "layer output" is ill-defined. Use \`getOutputAt(nodeIndex)\` instead.`);return Fe(this.getNodeAtIndex(0,"output").outputTensors)}get losses(){return this._losses}calculateLosses(){return this.losses.map(t=>t())}get updates(){return this._updates}get built(){return this._built}set built(t){this._built=t}get trainable(){return this.trainable_}set trainable(t){this._trainableWeights.forEach(e=>e.trainable=t),this.trainable_=t}get trainableWeights(){return this.trainable_?this._trainableWeights.filter(t=>t.trainable):[]}set trainableWeights(t){this._trainableWeights=t}get nonTrainableWeights(){return this.trainable?this._trainableWeights.filter(t=>!t.trainable).concat(this._nonTrainableWeights):this._trainableWeights.concat(this._nonTrainableWeights)}set nonTrainableWeights(t){this._nonTrainableWeights=t}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}get stateful(){return this._stateful}resetStates(){if(!this.stateful)throw new Error("Cannot call the resetStates() method of a non-stateful Layer object.")}assertInputCompatibility(t){let e=Mt(t);if(this.inputSpec==null||this.inputSpec.length===0)return;let o=Mt(this.inputSpec);if(e.length!==o.length)throw new F(`Layer ${this.name} expects ${o.length} inputs, but it received ${e.length} input tensors. Input received: ${t}`);for(let n=0;n<e.length;n++){let s=e[n],i=o[n];if(i==null)continue;let a=s.rank;if(i.ndim!=null&&a!==i.ndim)throw new F(`Input ${n} is incompatible with layer ${this.name}: expected ndim=${i.ndim}, found ndim=${a}`);if(i.maxNDim!=null&&a>i.maxNDim)throw new F(`Input ${n} is incompatible with layer ${this.name}: expected max_ndim=${i.maxNDim}, found ndim=${a}`);if(i.minNDim!=null&&a<i.minNDim)throw new F(`Input ${n} is incompatible with layer ${this.name}: expected min_ndim=${i.minNDim}, found ndim=${a}.`);if(i.dtype!=null&&s.dtype!==i.dtype)throw new F(`Input ${n} is incompatible with layer ${this.name} : expected dtype=${i.dtype}, found dtype=${s.dtype}.`);if(i.axes){let l=s.shape;for(let c in i.axes){let u=Number(c),p=i.axes[c],f=u>=0?l[u]:l[l.length+u];if(p!=null&&[p,null].indexOf(f)===-1)throw new F(`Input ${n} is incompatible with layer ${this.name}: expected axis ${u} of input shape to have value ${p} but got shape ${l}.`)}}if(i.shape!=null)for(let l=0;l<i.shape.length;++l){let c=i.shape[l],u=s.shape[l];if(c!=null&&u!=null&&c!==u)throw new F(`Input ${n} is incompatible with layer ${this.name}: expected shape=${i.shape}, found shape=${s.shape}.`)}}}call(t,e){return t}invokeCallHook(t,e){this._callHook!=null&&this._callHook(t,e)}setCallHook(t){this._callHook=t}clearCallHook(){this._callHook=null}apply(t,e){e=e||{},this.assertNotDisposed();let o=Mt(t),n=DH(t),s=FH(t);if(n===s)throw new F("Arguments to apply() must be all SymbolicTensors or all Tensors");return So(this.name,()=>{if(!this.built){this.assertInputCompatibility(t);let i=[];for(let a of Mt(t))i.push(a.shape);this.build(Fe(i)),this.built=!0,this.initialWeights&&this.setWeights(this.initialWeights),this._refCount===null&&s&&(this._refCount=1)}if(this.assertInputCompatibility(t),s){let i=this.call(t,e);this.supportsMasking&&this.setMaskMetadata(t,i);let a=Mt(i),l=[];for(let c of a)o.indexOf(c)!==-1&&(c=c.clone()),l.push(c);if(i=Fe(l),this.activityRegularizer!=null)throw new dt("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return i}else{let i=AH(t),a=this.computeOutputShape(i),l,c=RH(t);if(this.warnOnIncompatibleInputShape(Array.isArray(t)?i[0]:i),a!=null&&a.length>0&&Array.isArray(a[0])?l=a.map((u,p)=>new tr(c,u,this,Mt(t),e,this.name,p)):l=new tr(c,a,this,Mt(t),e,this.name),this.addInboundNode(t,l,null,null,i,a,e),this._refCount++,this.activityRegularizer!=null)throw new dt("Layer invocation in the presence of activity regularizer(s) is not supported yet.");return l}})}warnOnIncompatibleInputShape(t){if(this.batchInputShape!=null)if(t.length!==this.batchInputShape.length)console.warn(`The rank of the input tensor provided (shape: ${JSON.stringify(t)}) does not match that of the batchInputShape (${JSON.stringify(this.batchInputShape)}) of the layer ${this.name}`);else{let e=!1;this.batchInputShape.forEach((o,n)=>{o!=null&&t[n]!=null&&t[n]!==o&&(e=!0)}),e&&console.warn(`The shape of the input tensor (${JSON.stringify(t)}) does not match the expectation of layer ${this.name}: ${JSON.stringify(this.batchInputShape)}`)}}get outputShape(){if(this.inboundNodes==null||this.inboundNodes.length===0)throw new Mr(`The layer ${this.name} has never been called and thus has no defined output shape.`);let t=[];for(let e of this.inboundNodes){let o=JSON.stringify(e.outputShapes);t.indexOf(o)===-1&&t.push(o)}if(t.length===1){let e=this.inboundNodes[0].outputShapes;return Array.isArray(e)&&Array.isArray(e[0])&&e.length===1?e[0]:e}else throw new Mr(`The layer ${this.name} has multiple inbound nodes with different output shapes. Hence the notion of "output shape" is ill-defined for the layer.`)}countParams(){if(!this.built)throw new ar(`You tried to call countParams() on ${this.name}, but the layer is not built yet. Build it first by calling build(batchInputShape).`);return Ec(this.weights)}build(t){this.built=!0}getWeights(t=!1){return fp(t?this.trainableWeights:this.weights)}setWeights(t){L(()=>{let e=this.weights;if(e.length!==t.length)throw new F(`You called setWeights(weights) on layer "${this.name}" with a weight list of length ${t.length}, but the layer was expecting ${e.length} weights. Provided weights: ${t}...`);if(e.length===0)return;let o=[],n=fp(e);for(let s=0;s<n.length;++s){let i=n[s],a=e[s],l=t[s];if(!b.arraysEqual(i.shape,l.shape))throw new F(`Layer weight shape ${i.shape} not compatible with provided weight shape ${l.shape}`);o.push([a,l])}$c(o)})}addWeight(t,e,o,n,s,i,a,l){if(this._addedWeightNames.indexOf(t)!==-1)throw new F(`Duplicate weight name ${t} for layer ${this.name}`);this._addedWeightNames.push(t),o==null&&(o="float32"),this.fastWeightInitDuringBuild&&(n=l!=null?l():Gt("zeros"));let c=n.apply(e,o),u=new pp(c,o,t,i,a);return c.dispose(),s!=null&&this.addLoss(()=>s.apply(u.read())),i==null&&(i=!0),i?this._trainableWeights.push(u):this._nonTrainableWeights.push(u),u}setFastWeightInitDuringBuild(t){this.fastWeightInitDuringBuild=t}addLoss(t){t==null||Array.isArray(t)&&t.length===0||(t=Mt(t),this._losses!==void 0&&this._losses!==null&&this.losses.push(...t))}computeOutputShape(t){return t}computeMask(t,e){if(!this.supportsMasking){if(e!=null)if(Array.isArray(e))e.forEach(o=>{if(o!=null)throw new TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`)});else throw new TypeError(`Layer ${this.name} does not support masking, but was passed an inputMask.`);return null}return e}setMaskMetadata(t,e,o){if(!this.supportsMasking)return;let n=this.computeMask(t,o),s=Mt(e),i=Mt(n);if(s.length!==i.length)throw new Error(`${this.name} outputs ${s.length} tensors but ${s.length} masks for those tensors`);for(let a=0;a<s.length;a++)s[a].kerasMask=i[a]}addInboundNode(t,e,o,n,s,i,a=null){let l=Mt(t);e=Mt(e),o=Mt(o),n=Mt(n),s=Nc(s),i=Nc(i);let c=[],u=[],p=[];for(let f of l)c.push(f.sourceLayer),u.push(f.nodeIndex),p.push(f.tensorIndex);new Bn({outboundLayer:this,inboundLayers:c,nodeIndices:u,tensorIndices:p,inputTensors:l,outputTensors:e,inputMasks:o,outputMasks:n,inputShapes:s,outputShapes:i},a);for(let f=0;f<e.length;f++)e[f].sourceLayer=this,e[f].nodeIndex=this.inboundNodes.length-1,e[f].tensorIndex=f}getConfig(){let t={name:this.name,trainable:this.trainable};return this.batchInputShape!=null&&(t.batchInputShape=this.batchInputShape),this.dtype!=null&&(t.dtype=this.dtype),t}disposeWeights(){return this.weights.forEach(t=>t.dispose()),this.weights.length}assertNotDisposed(){if(this._refCount===0)throw new Error(`Layer '${this.name}' is already disposed.`)}dispose(){if(!this.built)throw new Error(`Cannot dispose Layer ${this.name} because it has not been built yet.`);if(this._refCount===null)throw new Error(`Cannot dispose Layer ${this.name} because it has not been used yet.`);this.assertNotDisposed();let t=0;return--this._refCount===0&&(t=this.disposeWeights()),{refCountAfterDispose:this._refCount,numDisposedVariables:t}}};function AH(r){r=Mt(r);let t=[];for(let e of r)t.push(e.shape);return Fe(t)}function RH(r){return"float32"}function PC(r,t,e){if((t==null||e!=null&&e>0)&&(t=r.sourceLayer,e=r.nodeIndex),t.inboundNodes.length===0)return[r];{let o=t.inboundNodes[e];if(o.inboundLayers.length===0)return o.inputTensors;{let n=[];for(let s=0;s<o.inboundLayers.length;s++){let i=o.inputTensors[s],a=o.inboundLayers[s],l=o.nodeIndices[s],c=PC(i,a,l);for(let u of c)n.indexOf(u)===-1&&n.push(u)}return n}}}function DH(r){let t=!0;for(let e of Mt(r))if(!(e instanceof tr)){t=!1;break}return t}function FH(r){let t=!0;for(let e of Mt(r))if(e instanceof tr){t=!1;break}return t}var Zo=class extends ht{constructor(t){if(super({dtype:t.dtype,name:t.name!=null?t.name:Zs("input").toString()}),t.batchSize==null&&(t.batchSize=null),t.sparse==null&&(t.sparse=!1),this.trainable=!1,this.built=!0,this.sparse=t.sparse,t.inputShape!=null&&t.batchInputShape!=null)throw new F("Only provide the inputShape OR batchInputShape argument to inputLayer, not both at the same time.");let e=t.batchInputShape;if(e==null){if(t.inputShape==null)throw new F("An InputLayer should be passed either a `batchInputShape` or an `inputShape`.");e=[t.batchSize].concat(t.inputShape)}else if(t.batchSize!=null)throw new F("Cannot specify batchSize if batchInputShape is specified when creating an InputLayer.");let o=t.dtype||"float32";this.batchInputShape=e,this.dtype=o,this.inputSpec=[{shape:e}];let n=new tr(this.dtype,this.batchInputShape,this,[],{},this.name);n.nodeIndex=0,n.tensorIndex=0,new Bn({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:[n],outputTensors:[n],inputMasks:[null],outputMasks:[null],inputShapes:[e],outputShapes:[e]})}apply(t,e){throw new F(`Cannot pass any input to an InputLayer's apply() method. InputLayer name: ${this.name}`)}dispose(){return{refCountAfterDispose:this._refCount,numDisposedVariables:0}}getConfig(){return{batchInputShape:this.batchInputShape,dtype:this.dtype,sparse:this.sparse,name:this.name}}};Zo.className="InputLayer";W.registerClass(Zo);function zC(r){if(r.batchShape==null&&r.shape==null)throw new Error("Please provide to Input either a `shape` or a `batchShape` argument. Note that `shape` does not include the batch dimension.");if(r.batchShape!=null&&r.shape!=null)throw new F("Please provide either a `shape` or `batchShape` argument to Input, but not both.");let t=r.batchShape;r.shape!=null&&t==null&&(t=[null].concat(r.shape));let e=r.dtype;return e==null&&(e="float32"),new Zo({batchInputShape:t,name:r.name,dtype:e,sparse:r.sparse}).inboundNodes[0].outputTensors[0]}function _H(r,t){if(r.dtype==null||r.dtype===t.dtype)return t;try{return X(t,r.dtype)}catch{throw new F(`The dtype of the feed (${t.dtype}) can not be cast to the dtype of the key '${r.name}' (${r.dtype}).`)}}var Jo=class r{constructor(t){if(this.id2Value={},this.id2Mask={},this.name2Id={},t instanceof r)for(let e in t.id2Value)this.id2Value[e]=t.id2Value[e],e in t.id2Mask&&(this.id2Mask[e]=t.id2Mask[e]);else{if(t==null)return;for(let e of t)this.add(e.key,e.value)}}add(t,e,o){if(this.id2Value[t.id]==null)this.id2Value[t.id]=_H(t,e),this.name2Id[t.name]=t.id,o!=null&&(this.id2Mask[t.id]=o);else throw new F(`Duplicate key: name=${t.name}, id=${t.id}`);return this}addFeed(t){this.add(t.key,t.value)}hasKey(t){return this.id2Value[t.id]!=null}names(){return Object.keys(this.name2Id)}getValue(t){if(t instanceof tr){if(this.id2Value[t.id]==null)throw new F(`Nonexistent key: ${t.name}`);return this.id2Value[t.id]}else{let e=this.name2Id[t];if(e==null)throw new F(`Feed dict has no SymbolicTensor name: ${t}`);return this.id2Value[e]}}getMask(t){if(t instanceof tr){if(this.id2Value[t.id]==null)throw new F(`Nonexistent key: ${t.name}`);return this.id2Mask[t.id]}else{let e=this.name2Id[t];if(e==null)throw new F(`Feed dict has no SymbolicTensor name: ${t}`);return this.id2Mask[e]}}disposeMasks(){this.id2Mask!=null&&Ct(this.id2Mask)}},vg=new tp,Sg=new tp;function bA(r){vg?.setMaxEntries(r),Sg?.setMaxEntries(r)}function ya(r,t,e,o){let n=e==null?!1:e.training,s=Array.isArray(r),i=s?r:[r],a=i.map(d=>d.name),l=[],c=t.names();for(let d of a)c.indexOf(d)!==-1?l.push(t.getValue(d)):l.push(null);o!=null&&(o.maxNumTensors=-1/0,o.minNumTensors=1/0);let u=a.join(",")+"|"+t.names().sort().join(","),p=vg.get(u),f;if(p==null){let d=OH(i,t);p=d.sorted,f=d.recipientCounts,vg.put(u,p),Sg.put(u,f)}f={},n||Object.assign(f,Sg.get(u));let m=new Jo(t);for(let d=0;d<p.length;++d){if(o!=null){let D=iu().numTensors;D>o.maxNumTensors&&(o.maxNumTensors=D),D<o.minNumTensors&&(o.minNumTensors=D)}let h=p[d],g=h.sourceLayer;if(g instanceof Zo)continue;let x=[],y=[],w=[],C=!1;for(let D of h.inputs){let _=m.getValue(D),P=m.getMask(D);x.push(_),y.push(P),P!=null&&(C=!0),n||(f[D.name]--,f[D.name]===0&&!t.hasKey(D)&&a.indexOf(D.name)===-1&&!_.isDisposed&&D.sourceLayer.stateful!==!0&&w.push(_))}C&&(e=e||{},e.mask=y[0]);let I=Mt(g.apply(x,e)),S=null;g.supportsMasking&&(S=g.computeMask(x,y));let E=LH(h),A=Array.isArray(E)?E:[E];for(let D=0;D<A.length;++D){m.hasKey(A[D])||m.add(A[D],I[D],Array.isArray(S)?S[0]:S);let _=a.indexOf(A[D].name);_!==-1&&(l[_]=I[D])}n||Ct(w)}return m.disposeMasks(),s?l:l[0]}function OH(r,t){b.assert(r!=null&&r.length>0,()=>"Expected at least one fetch, got none");let e=[],o={};if(r.length===1){let n=xA(r[0],t);e=n.sorted,o=n.recipientMap}else{let n=new Set;for(let s of r){let{sorted:i,recipientMap:a}=xA(s,t);for(let l of i)n.has(l.name)||(e.push(l),n.add(l.name));for(let l in a)o[l]==null&&(o[l]=new Set),a[l].forEach(c=>o[l].add(c))}}return{sorted:e,recipientCounts:MH(o)}}function MH(r){let t={};for(let e in r)t[e]=r[e].size;return t}function xA(r,t){let e=new Set,o=[],n={};for(let a of t.names())e.add(a);let s=[],i=[];for(s.push(r);s.length>0;){let a=s[s.length-1];if(e.has(a.name)){s.pop();continue}let l=i[i.length-1]===s.length-1;if(a.inputs.length===0||l)s.pop(),o.push(a),e.add(a.name),l&&i.pop();else{i.push(s.length-1);for(let c of a.inputs)n[c.name]==null&&(n[c.name]=new Set),n[c.name].add(a.name),!e.has(c.name)&&s.push(c)}}return{sorted:o,recipientMap:n}}function LH(r){let t;if(r.sourceLayer.inboundNodes.length===1)t=r.sourceLayer.output;else{let e=null;for(let o=0;o<r.sourceLayer.inboundNodes.length;++o)for(let n of r.sourceLayer.inboundNodes[o].outputTensors)if(n.id===r.id){e=o;break}t=r.sourceLayer.getOutputAt(e)}return t}var PH=O();PH.registerFlag("TOPOLOGICAL_SORT_CACHE_MAX_ENTRIES",()=>100,bA);var kg={kernelName:"Abs",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,Gs(X(e,"float32"),-1))}}};var yA={kernelName:ui,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>{let o=Nt(X(e,"float32")),n=Zt(at(bt(1),o));return Lt(et(r,n))}}}};var CA={kernelName:pi,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>{let o=Zt(at(Nt(X(e,"float32")),1));return et(r,o)}}}};var wA={kernelName:"Add",inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=kt(e.shape,o.shape);return{a:()=>{let a=r,l=Ut(e.shape,n);return l.length>0&&(a=nt(a,l)),M(a,e.shape)},b:()=>{let a=r,l=Ut(o.shape,n);return l.length>0&&(a=nt(a,l)),M(a,o.shape)}}}};var IA={kernelName:$a,saveAllInputs:!0,gradFunc:(r,t)=>{let e={};return t.forEach((o,n)=>{e[n]=()=>r.clone()}),e}};var vA={kernelName:Yn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>gt(e)}}};var SA={kernelName:Aa,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>gt(e)}}};var kA={kernelName:fi,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>et(r,Zt(at(bt(1),Nt(X(e,"float32")))))}}};var TA={kernelName:mi,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>{let o=Zt(K(bt(1),Nt(X(e,"float32"))));return et(r,o)}}}};var NA={kernelName:gi,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=kt(e.shape,o.shape);return{a:()=>{let a=K(Nt(e),Nt(o)),l=R(r,et(o,a)),c=Ut(e.shape,n);return c.length>0&&(l=nt(l,c)),M(l,e.shape)},b:()=>{let a=K(Nt(e),Nt(o)),l=Lt(R(r,et(e,a))),c=Ut(o.shape,n);return c.length>0&&(l=nt(l,c)),M(l,o.shape)}}}};var EA={kernelName:di,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>et(r,K(Nt(X(e,"float32")),1))}}};var $A={kernelName:hi,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>et(r,at(bt(1),Nt(X(e,"float32"))))}}};function zH(r,t,e,o,n,s){let i=k(r,"dy","avgPool3dGrad"),a=k(t,"input","avgPool3dGrad"),l=i,c=a,u=!1;a.rank===4&&(u=!0,l=M(i,[1,i.shape[0],i.shape[1],i.shape[2],i.shape[3]]),c=M(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]])),T(l.rank===5,()=>`Error in avgPool3dGrad: dy must be rank 5 but got rank ${l.rank}.`),T(c.rank===5,()=>`Error in avgPool3dGrad: input must be rank 5 but got rank ${c.rank}.`),jt("avgPool3dGrad",n,s);let p={dy:l,input:c},f={filterSize:e,strides:o,pad:n,dimRoundingMode:s},m=N.runKernel(Da,p,f);return u?M(m,[m.shape[1],m.shape[2],m.shape[3],m.shape[4]]):m}var AA=$({avgPool3dGrad_:zH});var RA={kernelName:Jn,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{filterSize:n,strides:s,pad:i,dimRoundingMode:a}=e;return{x:()=>AA(r,o,n,s,i,a)}}};function BH(r,t,e,o,n){let s=k(r,"dy","avgPoolGrad"),i=k(t,"input","avgPoolGrad");T(i.rank===s.rank,()=>`Rank of input (${i.rank}) does not match rank of dy (${s.rank})`);let a=i,l=s,c=!1;i.rank===3&&(c=!0,a=M(i,[1,i.shape[0],i.shape[1],i.shape[2]]),l=M(s,[1,s.shape[0],s.shape[1],s.shape[2]])),T(l.rank===4,()=>`Error in avgPoolGrad: dy must be rank 4 but got rank ${l.rank}.`),T(a.rank===4,()=>`Error in avgPoolGrad: input must be rank 4 but got rank ${a.rank}.`);let u={dy:l,input:a},p={filterSize:e,strides:o,pad:n},f=N.runKernel(Ra,u,p);return c?M(f,[f.shape[1],f.shape[2],f.shape[3]]):f}var DA=$({avgPoolGrad_:BH});var FA={kernelName:Zn,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{filterSize:n,strides:s,pad:i}=e;return{x:()=>DA(r,o,n,s,i)}}};var _A={kernelName:Qn,inputsToSave:["a","b"],gradFunc:(r,t,e)=>{let[o,n]=t,{transposeA:s,transposeB:i}=e;return!s&&!i?{a:()=>Wt(r,n,!1,!0),b:()=>Wt(o,r,!0,!1)}:!s&&i?{a:()=>Wt(r,n,!1,!1),b:()=>Wt(r,o,!0,!1)}:s&&!i?{a:()=>Wt(n,r,!1,!0),b:()=>Wt(o,r,!1,!1)}:{a:()=>Wt(n,r,!0,!0),b:()=>Wt(r,o,!0,!0)}}};var OA={kernelName:ts,gradFunc:(r,t,e)=>{let{blockShape:o,crops:n}=e;return{x:()=>kw(r,o,n)}}};var MA={kernelName:c0,gradFunc:(r,t,e)=>{let o=e,n=o.inputShape,s=o.shape,i=Array.from(s);for(let l=n.length-1;l>=0;l--)if(n[l]===s[l])i[l]=1;else if(n[l]!==1)throw new Error(`broadcastTo(): [${n}] cannot be broadcast to [${s}].`);let a=[];for(let l=0;l<i.length;l++)i[l]>1&&a.push(l);return{x:()=>nt(r,a,!0)}}};var LA={kernelName:Ro,gradFunc:r=>({x:()=>r.clone()})};var PA={kernelName:xi,gradFunc:r=>({x:()=>gt(r)})};var zA={kernelName:rn,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{clipValueMin:n,clipValueMax:s}=e;return{x:()=>pe(qr(Fr(o,n),Go(o,s)),r,gt(r))}}};var BA={kernelName:es,inputsToSave:["x"],gradFunc:kg.gradFunc};var VA={kernelName:rs,saveAllInputs:!0,gradFunc:(r,t,e)=>{let o=t.map(l=>l.shape),{axis:n}=e,s=Se(n,t[0].shape)[0],i=o.map(l=>l[s]);return sr(r,i,s).map(l=>()=>l)}};var GA={kernelName:os,inputsToSave:["x","filter"],gradFunc:(r,t,e)=>{let[o,n]=t,{dilations:s,strides:i,pad:a,dataFormat:l}=e;return T(Rr(s),()=>`Error in gradient of conv2D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${s}'`),{x:()=>vl(o.shape,r,n,i,a,l),filter:()=>zl(o,r,n.shape,i,a,l)}}};var WA={kernelName:ns,inputsToSave:["dy","filter"],gradFunc:(r,t,e)=>{let[o,n]=t,{strides:s,pad:i,dataFormat:a,dimRoundingMode:l}=e;return{dy:()=>Hr(r,n,s,i,a,1,l),filter:()=>zl(r,o,n.shape,s,i,a,l)}}};function VH(r,t,e,o,n){let s=r;r.rank===4&&(s=M(r,[1,r.shape[0],r.shape[1],r.shape[2],r.shape[3]]));let i=t;i.rank===4&&(i=M(t,[1,t.shape[0],t.shape[1],t.shape[2],t.shape[3]])),T(s.rank===5,()=>`Error in conv3dDerFilter: input must be rank 5, but got shape ${s.shape}.`),T(i.rank===5,()=>`Error in conv3dDerFilter: dy must be rank 5, but got shape ${i.shape}.`),T(e.length===5,()=>`Error in conv3dDerFilter: filterShape must be length 5, but got ${e}.`),T(s.shape[4]===e[3],()=>`Error in conv3dDerFilter: depth of input ${s.shape[4]}) must match input depth in filter (${e[3]}.`),T(i.shape[4]===e[4],()=>`Error in conv3dDerFilter: depth of dy (${i.shape[4]}) must match output depth for filter (${e[4]}).`);let a={x:s,dy:i},l={strides:o,pad:n,filterShape:e};return N.runKernel(Ma,a,l)}var UA=$({conv3DBackpropFilter_:VH});var HA={kernelName:ss,inputsToSave:["x","filter"],gradFunc:(r,t,e)=>{let{dilations:o,strides:n,pad:s}=e;T(Rr(o),()=>`Error in gradient of conv3D: dilation rates greater than 1 are not yet supported in gradients. Got dilations '${o}'`);let[i,a]=t;return{x:()=>Fm(i.shape,r,a,n,s),filter:()=>UA(i,r,a.shape,n,s)}}};var KA={kernelName:"Cos",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(Lt(Kw(X(e,"float32"))),r)}}};var qA={kernelName:on,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(qw(X(e,"float32")),r)}}};var jA={kernelName:is,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{axis:n,exclusive:s,reverse:i}=e;return{x:()=>{let a=kb([n],o.rank),l=yw(r,n,s,!i);return a!=null&&(l=Tt(l,a)),l}}}};var XA={kernelName:as,inputsToSave:["x","filter"],gradFunc:(r,t,e)=>{let{dilations:o,strides:n,pad:s,dimRoundingMode:i}=e,a=o??[1,1];T(Rr(a),()=>`Error in gradient of depthwiseConv2dNative: dilation rates greater than 1 are not yet supported. Got dilations '${a}'`);let[l,c]=t;return T(l.rank===4,()=>`Error in gradient of depthwiseConv2dNative: input must be rank 4, but got rank ${l.rank}.`),T(c.rank===4,()=>`Error in gradient of depthwiseConv2dNative: filter must be rank 4, but got rank ${c.rank}.`),T(l.shape[3]===c.shape[2],()=>`Error in gradient of depthwiseConv2d: number of input channels (${l.shape[3]}) must match the inChannels dimension in filter ${c.shape[2]}.`),T(Xe(n,a),()=>`Error in gradient of depthwiseConv2d: Either strides or dilations must be  1. Got strides ${n} and dilations '${a}'.`),jt("depthwiseConv2d",s,i),{x:()=>Um(l.shape,r,c,n,s,a,i),filter:()=>Wm(l,r,c.shape,n,s,a,i)}}};var YA={kernelName:Wa,inputsToSave:["x","filter"],gradFunc:(r,t,e)=>{let[o,n]=t,s={x:o,filter:n,dy:r},i={x:o,filter:n,dy:r};return{x:()=>N.runKernel(Xc,s,e),filter:()=>N.runKernel(Yc,i,e)}}};var ZA={kernelName:"Elu",outputsToSave:[!0],gradFunc:(r,t)=>{let[e]=t,o={dy:r,y:e};return{x:()=>N.runKernel(Ha,o)}}};var JA={kernelName:"Erf",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t,o=R(Ge(Lt(Nt(e))),2/Math.sqrt(Math.PI));return{x:()=>R(r,o)}}};var QA={kernelName:"Exp",outputsToSave:[!0],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,e)}}};var tR={kernelName:ls,inputsToSave:["input"],gradFunc:(r,t)=>{let[e]=t;return{input:()=>M(r,e.shape)}}};var eR={kernelName:yi,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,Ge(e))}}};var rR={kernelName:sn,gradFunc:r=>({x:()=>gt(r)})};var oR={kernelName:an,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=kt(e.shape,o.shape);return{a:()=>{let a=et(r,X(o,"float32")),l=Ut(e.shape,n);return l.length>0?M(nt(a,l),e.shape):a},b:()=>{let a=R(r,X(e,"float32")),l=Ut(o.shape,n);l.length>0&&(a=M(nt(a,l),o.shape));let c=Nt(o);return Lt(et(a,X(c,"float32")))}}}};var nR={kernelName:cs,inputsToSave:["x","mean","variance","scale"],gradFunc:(r,t,e)=>{let{varianceEpsilon:o}=e,[n,s,i,a]=t,l=a??bt(1),c=Ut(s.shape,n.shape),u=[];if(s.rank===1){for(let C=0;C<n.shape.length-1;++C)u.push(n.shape[C]);u.push(1)}let p=at(n,s),f=R(r,l),m=Hw(K(i,bt(o))),d=R(R(R(m,m),m),bt(-.5));return{x:()=>s.rank===1?M(R(R(r,or(M(m,[1,1,1,s.shape[0]]),u)),l),n.shape):M(R(R(r,m),l),n.shape),mean:()=>{let C=R(R(m,bt(-1)),f);return s.rank===1&&(C=nt(C,c)),M(C,s.shape)},variance:()=>{let C=R(R(d,p),f);return s.rank===1&&(C=nt(C,c)),M(C,s.shape)},scale:()=>{let C=R(p,m),I=R(r,C);return s.rank===1&&(I=nt(I,c)),M(I,s.shape)},offset:()=>{let C=r;return s.rank===1&&(C=nt(C,c)),M(C,s.shape)}}}};var aR={kernelName:us,inputsToSave:["x","indices"],gradFunc:(r,t,e)=>{let[o,n]=t,{axis:s,batchDims:i}=e,a=Se(s,o.shape)[0],l=(c,u,p)=>()=>{let f=c.shape,m=u.size,d=f.slice(0,a),h=d.length,g=f.slice(s,f.length).slice(1),x=g.length,y=sR(0,h),w=sR(h+1,h+1+x),C=iR([d,[m],g]),I=M(p,C),S=M(u,[m]),E=iR([[h],y,w]),A=Tt(I,E),D=Yw(A,S,c.shape[a]),_=pu(E);return D=Tt(D,_),D};if(i===1){let c=o.shape[0],u=o.split(c,0);return{x:()=>ir(u.map((m,d)=>l(m,n.slice(d,1),r.slice(d,1))())).reshape(o.shape),indices:()=>n}}else return{x:l(o,n,r),indices:()=>n}}};function sR(r,t){let e=[];for(let o=r;o<t;++o)e.push(o);return e}function iR(r){let t=[];for(let e=0;e<r.length;++e)for(let o=0;o<r[e].length;++o)t.push(r[e][o]);return t}var lR={kernelName:ln,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t;return{a:()=>gt(e),b:()=>gt(o)}}};var cR={kernelName:Do,gradFunc:r=>({x:()=>X(r,"float32")})};var uR={kernelName:wi,gradFunc:r=>({x:()=>gt(r)})};var pR={kernelName:Ii,gradFunc:r=>({x:()=>gt(r)})};var fR={kernelName:vi,gradFunc:r=>({x:()=>gt(r)})};var mR={kernelName:ps,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{alpha:n}=e,s=be(o,0);return{x:()=>pe(s,r,R(r,n))}}};var dR={kernelName:cn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>et(r,K(e,1))}}};var hR={kernelName:"Log",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>et(r,X(e,"float32"))}}};var gR={kernelName:u0,inputsToSave:[],outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o]=t,{axis:n}=e;return{logits:()=>{let i=Ge(o);return at(r,R(nt(r,n,!0),i))}}}};function GH(r,t,e,o=5,n=1,s=1,i=.5){let a={x:r,y:t,dy:e},l={depthRadius:o,bias:n,alpha:s,beta:i};return N.runKernel(Xa,a,l)}var xR=$({localResponseNormalizationBackprop_:GH});var bR={kernelName:"LRN",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o,n]=t,{depthRadius:s,bias:i,alpha:a,beta:l}=e;return{x:()=>xR(o,n,r,s,i,a,l)}}};function Tg(r,t,e,o){return t.rank<e.rank&&(t=M(t,Vo(t.shape,o))),r.rank<e.rank&&(r=M(r,Vo(r.shape,o))),{x:()=>R(r,X(Kr(e,t),r.dtype))}}var BC={kernelName:"Max",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let o=e,{reductionIndices:n}=o,s=t[0],i=t[1],a=Se(n,s.shape),l=Tg(r,i,s,a);return{x:()=>l.x()}}};var yR={kernelName:un,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t;return{a:()=>R(r,X(Fr(e,o),"float32")),b:()=>R(r,X(xu(e,o),"float32"))}}};function WH(r,t,e,o,n,s,i){let a=k(r,"dy","maxPool3dGrad"),l=k(t,"input","maxPool3dGrad"),c=k(e,"output","maxPool3dGrad"),u=a,p=l,f=c,m=!1;l.rank===4&&(m=!0,u=M(a,[1,a.shape[0],a.shape[1],a.shape[2],a.shape[3]]),p=M(l,[1,l.shape[0],l.shape[1],l.shape[2],l.shape[3]]),f=M(c,[1,c.shape[0],c.shape[1],c.shape[2],c.shape[3]])),T(u.rank===5,()=>`Error in maxPool3dGrad: dy must be rank 5 but got rank ${u.rank}.`),T(p.rank===5,()=>`Error in maxPool3dGrad: input must be rank 5 but got rank ${p.rank}.`),T(f.rank===5,()=>`Error in maxPool3dGrad: output must be rank 5 but got rank ${f.rank}.`),jt("maxPool3dGrad",s,i);let d={dy:u,input:p,output:f},h={filterSize:o,strides:n,pad:s,dimRoundingMode:i},g=N.runKernel(Za,d,h);return m?M(g,[g.shape[1],g.shape[2],g.shape[3],g.shape[4]]):g}var CR=$({maxPool3dGrad_:WH});var wR={kernelName:ms,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o,n]=t,{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=e;return{x:()=>CR(r,o,n,s,i,a,l)}}};function UH(r,t,e,o,n,s,i){let a=k(r,"dy","maxPoolGrad"),l=k(t,"input","maxPoolGrad"),c=k(e,"output","maxPoolGrad");T(l.rank===a.rank,()=>`Rank of input (${l.rank}) does not match rank of dy (${a.rank})`),T(a.rank===4,()=>`Error in maxPoolGrad: dy must be rank 4 but got rank ${a.rank}.`),T(l.rank===4,()=>`Error in maxPoolGrad: input must be rank 4 but got rank ${l.rank}.`),jt("maxPoolGrad",s,i);let u={dy:a,input:l,output:c},p={filterSize:o,strides:n,pad:s,dimRoundingMode:i};return N.runKernel(Ya,u,p)}var IR=$({maxPoolGrad_:UH});var vR={kernelName:fs,inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o,n]=t,{filterSize:s,strides:i,pad:a}=e;return{x:()=>IR(r,o,n,s,i,a)}}};var SR={kernelName:ds,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{axis:n}=e,s=Se(n,o.shape),a=Sb(o.shape,s)[1],l=Ft(a);return{x:()=>{let u=o.shape.slice();s.forEach(m=>{u[m]=1});let p=M(r,u);return et(R(p,nr(o.shape,"float32")),l)}}}};var kR={kernelName:"Min",inputsToSave:["x"],outputsToSave:[!0],gradFunc:(r,t,e)=>{let o=e,{axis:n}=o,[s,i]=t,a=Se(n,s.shape),l=Tg(r,i,s,a);return{x:()=>l.x()}}};var TR={kernelName:pn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t;return{a:()=>R(r,X(Go(e,o),"float32")),b:()=>R(r,X(be(e,o),"float32"))}}};var NR={kernelName:Ja,inputsToSave:["x"],gradFunc:(r,t,e)=>{let o=t[0],{paddings:n}=e,s=n.map(i=>i[0]);return{x:()=>Bt(r,s,o.shape)}}};var ER={kernelName:"Mod",inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=kt(e.shape,o.shape);return{a:()=>{let a=Ut(e.shape,n);return a.length>0?M(nt(r,a),e.shape):r},b:()=>{let a=R(r,Lt(ji(et(e,o)))),l=Ut(o.shape,n);return l.length>0?M(nt(a,l),o.shape):a}}}};var $R={kernelName:fn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=kt(e.shape,o.shape);return{a:()=>{let a=R(r,X(o,"float32")),l=Ut(e.shape,n);return l.length>0?M(nt(a,l),e.shape):a},b:()=>{let a=R(r,X(e,"float32")),l=Ut(o.shape,n);return l.length>0?M(nt(a,l),o.shape):a}}}};var AR={kernelName:"Neg",gradFunc:r=>({x:()=>Lt(r)})};var RR={kernelName:gs,inputsToSave:["indices"],gradFunc:(r,t)=>{let e=t[0];return{indices:()=>Qt(e.shape,"float32")}}};var DR={kernelName:hs,gradFunc:r=>({x:()=>gt(r)})};var FR={kernelName:xs,saveAllInputs:!0,gradFunc:(r,t,e)=>{let{axis:o}=e;return Yr(r,o).map(s=>()=>s)}};var VC={kernelName:bs,inputsToSave:["x"],gradFunc:(r,t,e)=>{let o=t[0],{paddings:n}=e,s=n.map(i=>i[0]);return{x:()=>Bt(r,s,o.shape)}}};var _R={kernelName:"Pow",inputsToSave:["a","b"],outputsToSave:[!0],gradFunc:(r,t)=>{let[e,o,n]=t,s=e,i=o,a=kt(s.shape,i.shape);return{a:()=>{let u=X(i,"float32"),p=R(r,R(u,Dr(s,at(u,bt(1))))),f=Ut(s.shape,a);return f.length>0&&(p=nt(p,f)),M(p,s.shape)},b:()=>{let u=be(s,0),p=pe(u,Sr(s),gt(s)),f=R(r,R(n,p)),m=Ut(i.shape,a);return m.length>0&&(f=nt(f,m)),M(f,i.shape)}}}};var OR={kernelName:ys,inputsToSave:["x","alpha"],gradFunc:(r,t)=>{let[e,o]=t,n=be(e,0);return{x:()=>pe(n,r,R(r,o)),alpha:()=>{let s=pe(n,gt(r),R(r,e)),i=Ut(o.shape,r.shape);return i.length>0&&(s=nt(s,i)),M(s,o.shape)}}}};function HH(r,t,e){let o=r.shape.slice();o[e]=1;let n=M(t,o),s=wb(r,e,!0,!1),i=wb(r,e,!0,!0),a=R(s,i);return R(n,a)}function KH(r,t,e){let o=r.shape.length,n=o-e.length,s=v.getAxesPermutation(e,o),i=r;s!=null&&(i=Tt(r,s));let a=i.shape.slice(),c=a.splice(o-e.length,e.length).reduce((f,m)=>f*m,1);a.push(c);let u=i.reshape(a),p=HH(u,t,n);if(p=p.reshape(i.shape),s!=null){let f=v.getUndoAxesPermutation(s);p=Tt(p,f)}return p}var MR={kernelName:rl,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{axis:n}=e,s=[];return n==null?s=o.shape.map((i,a)=>a):typeof n=="number"?s=[n]:s=n,{x:()=>KH(o,r,s)}}};var LR={kernelName:nn,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=kt(e.shape,o.shape);return{a:()=>{let a=et(r,X(o,"float32")),l=Ut(e.shape,n);return l.length>0?M(nt(a,l),e.shape):a},b:()=>{let a=R(r,X(e,"float32")),l=Ut(o.shape,n);l.length>0&&(a=M(nt(a,l),o.shape));let c=Nt(o);return Lt(et(a,X(c,"float32")))}}}};var PR={kernelName:$i,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>et(r,Lt(Nt(e)))}}};var zR={kernelName:dn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t,o=R(Go(e,6),Gs(e));return{x:()=>R(r,X(o,"float32"))}}};var BR={kernelName:mn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,X(Gs(e),"float32"))}}};var VR={kernelName:Cs,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>M(r,e.shape)}}};var GR={kernelName:Is,inputsToSave:["images"],gradFunc:(r,t,e)=>{let[o]=t,n={dy:r,images:o};return{images:()=>N.runKernel(il,n,e)}}};var WR={kernelName:ws,inputsToSave:["images"],gradFunc:(r,t,e)=>{let[o]=t,n={dy:r,images:o};return{images:()=>N.runKernel(sl,n,e)}}};var UR={kernelName:vs,gradFunc:(r,t,e)=>{let{dims:o}=e,n=Se(o,r.shape);return{x:()=>Vs(r,n)}}};var HR={kernelName:hn,gradFunc:r=>({x:()=>gt(r)})};var KR={kernelName:gn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>Lt(et(r,R(Dr(e,1.5),2)))}}};var qR={kernelName:Ss,inputsToSave:["condition"],gradFunc:(r,t)=>{let[e]=t;return{condition:()=>X(gt(e),"float32"),t:()=>R(r,X(e,r.dtype)),e:()=>R(r,X(Sw(e),r.dtype))}}};var jR={kernelName:xn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>{let o=be(e,bt(0)),n=bt(ey),s=bt(ry),i=R(r,s),a=R(R(r,n),Ge(X(e,"float32")));return pe(o,i,a)}}}};var XR={kernelName:yn,outputsToSave:[!0],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,R(e,at(bt(1),e)))}}};var YR={kernelName:Ai,gradFunc:r=>({x:()=>gt(r)})};var ZR={kernelName:"Sin",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(_m(X(e,"float32")),r)}}};var JR={kernelName:bn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(bw(X(e,"float32")),r)}}};var QR={kernelName:ks,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{begin:n,size:s}=e,i=o.shape,[a,l]=ty(o,n,s),c=[];for(let u=0;u<r.rank;u++)c.push([a[u],i[u]-a[u]-l[u]]);return{x:()=>yu(r,c)}}};var tD={kernelName:Es,outputsToSave:[!0],gradFunc:(r,t,e)=>{let[o]=t,{dim:n}=e,s=!0,i=R(r,o);return{logits:()=>at(i,R(nt(i,[n],s),o))}}};var eD={kernelName:Cn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,zs(e))}}};var GC={kernelName:Ts,gradFunc:(r,t,e)=>{let{blockShape:o,paddings:n}=e;return{x:()=>hw(r,o,n)}}};var WC={kernelName:Ns,gradFunc:(r,t,e)=>{let{axis:o}=e;return{x:()=>Ne(r,o)}}};var rD={kernelName:wn,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>et(r,R(Zt(X(e,"float32")),2))}}};var oD={kernelName:al,inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(r,R(X(e,"float32"),2))}}};var nD={kernelName:Ri,inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=bt(2);return{a:()=>R(r,R(n,at(e,o))),b:()=>R(r,R(n,at(o,e)))}}};var sD={kernelName:vn,gradFunc:r=>({x:()=>gt(r)})};var iD={kernelName:"Sub",inputsToSave:["a","b"],gradFunc:(r,t)=>{let[e,o]=t,n=kt(e.shape,o.shape);return{a:()=>{let a=r,l=Ut(e.shape,n);return l.length>0&&(a=nt(a,l)),M(a,e.shape)},b:()=>{let a=r,l=Ut(o.shape,n);return l.length>0&&(a=nt(a,l)),M(Lt(a),o.shape)}}}};var aD={kernelName:"Sum",inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,n=o.shape.slice(),{axis:s}=e;Se(s,o.shape).forEach(c=>{n[c]=1});let a=M(r,n),l=R(a,nr(o.shape,"float32"));return{x:()=>l}}};var lD={kernelName:"Tan",inputsToSave:["x"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>et(r,Nt(_m(e)))}}};var cD={kernelName:In,outputsToSave:[!0],gradFunc:(r,t)=>{let[e]=t;return{x:()=>R(at(bt(1),Nt(e)),r)}}};var uD={kernelName:Fo,inputsToSave:["x"],gradFunc:(r,t,e)=>{let[o]=t,{reps:n}=e;return{x:()=>{let i=gt(o);if(o.rank===1)for(let a=0;a<n[0];++a)i=K(i,Bt(r,[a*o.shape[0]],[o.shape[0]]));else if(o.rank===2)for(let a=0;a<n[0];++a)for(let l=0;l<n[1];++l)i=K(i,Bt(r,[a*o.shape[0],l*o.shape[1]],[o.shape[0],o.shape[1]]));else if(o.rank===3)for(let a=0;a<n[0];++a)for(let l=0;l<n[1];++l)for(let c=0;c<n[2];++c)i=K(i,Bt(r,[a*o.shape[0],l*o.shape[1],c*o.shape[2]],[o.shape[0],o.shape[1],o.shape[2]]));else if(o.rank===4)for(let a=0;a<n[0];++a)for(let l=0;l<n[1];++l)for(let c=0;c<n[2];++c)for(let u=0;u<n[3];++u)i=K(i,Bt(r,[a*o.shape[0],l*o.shape[1],c*o.shape[2],u*o.shape[3]],[o.shape[0],o.shape[1],o.shape[2],o.shape[3]]));else throw new Error(`Gradient for tile operation is not implemented for rank-${o.rank} tensors yet.`);return i}}}};var pD={kernelName:_o,gradFunc:(r,t,e)=>{let o=e,{perm:n}=o,s=pu(n);return{x:()=>Tt(r,s)}}};var fD={kernelName:$s,gradFunc:(r,t,e)=>{let o=e,{axis:n}=o;return{value:()=>ir(r,n)}}};var mD={kernelName:As,inputsToSave:["segmentIds"],gradFunc:(r,t)=>{let[e]=t;return{x:()=>qH(r,e)}}};function qH(r,t){let e=jr(t,gt(t)),o=hu(r,e),n=Fr(t,bt(0,"int32")),s=o.rank-n.rank;for(let a=0;a<s;++a)n=we(n,a+1);n=qr(n,nr(o.shape,"bool"));let i=gt(o);return pe(n,o,i)}var dD={kernelName:Rs,gradFunc:r=>({x:()=>gt(r)})};var jH=[kg,yA,CA,wA,IA,vA,SA,kA,TA,NA,EA,$A,RA,FA,_A,OA,MA,LA,PA,zA,BA,VA,WA,GA,HA,KA,qA,jA,XA,YA,LR,ZA,JA,QA,tR,eR,oR,rR,nR,aR,lR,cR,uR,pR,fR,mR,dR,hR,gR,bR,BC,BC,yR,wR,vR,SR,kR,TR,NR,ER,$R,AR,RR,DR,FR,VC,VC,_R,OR,MR,PR,zR,BR,VR,GR,WR,UR,HR,KR,qR,jR,XR,YR,ZR,JR,QR,tD,eD,GC,GC,WC,WC,rD,nD,oD,sD,iD,aD,lD,cD,uD,pD,fD,mD,dD];for(let r of jH)f0(r);function UC(r,t){return L(()=>Zt(nt(R(r,r),t,!0)))}var Ca=class extends W.Serializable{getConfig(){return{}}},mp=class extends Ca{constructor(t){super(),this.defaultMaxValue=2,this.defaultAxis=0,this.maxValue=t.maxValue!=null?t.maxValue:this.defaultMaxValue,this.axis=t.axis!=null?t.axis:this.defaultAxis}apply(t){return L(()=>{let e=UC(t,this.axis),o=Ye(e,0,this.maxValue);return R(t,et(o,K(ve(),e)))})}getConfig(){return{maxValue:this.maxValue,axis:this.axis}}};mp.className="MaxNorm";W.registerClass(mp);var dp=class extends Ca{constructor(t){super(),this.defaultAxis=0,this.axis=t.axis!=null?t.axis:this.defaultAxis}apply(t){return L(()=>et(t,K(ve(),UC(t,this.axis))))}getConfig(){return{axis:this.axis}}};dp.className="UnitNorm";W.registerClass(dp);var hp=class extends Ca{apply(t){return Xr(t)}};hp.className="NonNeg";W.registerClass(hp);var gp=class extends Ca{constructor(t){super(),this.defaultMinValue=0,this.defaultMaxValue=1,this.defaultRate=1,this.defaultAxis=0,this.minValue=t.minValue!=null?t.minValue:this.defaultMinValue,this.maxValue=t.maxValue!=null?t.maxValue:this.defaultMaxValue,this.rate=t.rate!=null?t.rate:this.defaultRate,this.axis=t.axis!=null?t.axis:this.defaultAxis}apply(t){return L(()=>{let e=UC(t,this.axis),o=K(R(this.rate,Ye(e,this.minValue,this.maxValue)),R(1-this.rate,e));return R(t,et(o,K(ve(),e)))})}getConfig(){return{minValue:this.minValue,maxValue:this.maxValue,rate:this.rate,axis:this.axis}}};gp.className="MinMaxNorm";W.registerClass(gp);var hD={maxNorm:"MaxNorm",minMaxNorm:"MinMaxNorm",nonNeg:"NonNeg",unitNorm:"UnitNorm"};function ae(r){return xc(r)}function gD(r,t={}){return Xo(r,W.SerializationMap.getMap().classNameMap,t,"constraint")}function le(r){if(r==null)return null;if(typeof r=="string"){let e={className:r in hD?hD[r]:r,config:{}};return gD(e)}else return r instanceof Ca?r:gD(r)}async function Vn(r){if(r==null)return;let t=[],e=[],o=[];for(let n in r){let s=r[n];if(typeof s!="number"){let i=s;t.push(i.data()),e.push(n),o.push(i)}}if(t.length>0){let n=await Promise.all(t);for(let s=0;s<n.length;++s)r[e[s]]=n[s][0];Ct(o)}}function Ng(r){if(r!=null)for(let t in r){let e=r[t];typeof e!="number"&&e.dispose()}}var xD;(function(r){r[r.SILENT=0]="SILENT",r[r.VERBOSE=1]="VERBOSE"})(xD||(xD={}));var ZH=125,Qs=class{constructor(){this.validationData=null}setParams(t){this.params=t}async onEpochBegin(t,e){}async onEpochEnd(t,e){}async onBatchBegin(t,e){}async onBatchEnd(t,e){}async onTrainBegin(t){}async onTrainEnd(t){}setModel(t){}},Eg=class{constructor(t,e=10){t==null&&(t=[]),this.callbacks=t,this.queueLength=e}append(t){this.callbacks.push(t)}setParams(t){for(let e of this.callbacks)e.setParams(t)}setModel(t){for(let e of this.callbacks)e.setModel(t)}async onEpochBegin(t,e){e==null&&(e={});for(let o of this.callbacks)await o.onEpochBegin(t,e)}async onEpochEnd(t,e){e==null&&(e={});for(let o of this.callbacks)await o.onEpochEnd(t,e)}async onBatchBegin(t,e){e==null&&(e={});for(let o of this.callbacks)await o.onBatchBegin(t,e)}async onBatchEnd(t,e){e==null&&(e={});for(let o of this.callbacks)await o.onBatchEnd(t,e)}async onTrainBegin(t){t==null&&(t={});for(let e of this.callbacks)await e.onTrainBegin(t)}async onTrainEnd(t){t==null&&(t={});for(let e of this.callbacks)await e.onTrainEnd(t)}},HC=class extends Qs{constructor(){super()}async onEpochBegin(t){this.seen=0,this.totals={}}async onBatchEnd(t,e){e==null&&(e={});let o=e.size==null?0:e.size;this.seen+=o;for(let n in e){let s=e[n];if(typeof s=="number")this.totals.hasOwnProperty(n)||(this.totals[n]=0),this.totals[n]=this.totals[n]+s*o;else{let i;n in this.totals?i=this.totals[n]:this.totals[n]=0;let a=L(()=>K(this.totals[n],R(s,o)));this.totals[n]=a,i?.dispose()}}}async onEpochEnd(t,e){if(e!=null)for(let o of this.params.metrics)this.totals[o]!=null&&(typeof this.totals[o]=="number"?e[o]=this.totals[o]/this.seen:L(()=>{let n=R(et(1,this.seen),this.totals[o]);e[o]=n,this.totals[o].dispose(),rr(e[o])}))}},$g=class extends Qs{async onTrainBegin(t){this.epoch=[],this.history={}}async onEpochEnd(t,e){e==null&&(e={}),this.epoch.push(t);for(let o in e)this.history[o]==null&&(this.history[o]=[]),this.history[o].push(e[o])}async syncData(){let t=[],e=[],o=[];for(let s in this.history){let i=this.history[s];for(let a=0;a<i.length;++a)if(typeof i[a]!="number"){let l=i[a];t.push(l.data()),e.push(s),o.push(a)}}let n=await Promise.all(t);for(let s=0;s<n.length;++s)this.history[e[s]][o[s]].dispose(),this.history[e[s]][o[s]]=n[s][0]}},Ag=class extends Qs{constructor(t,e){if(super(),this.currentEpoch=0,this.nowFunc=t.nowFunc,this.nextFrameFunc=t.nextFrameFunc||Eu,this.yieldEvery=e||"auto",this.yieldEvery==="auto"&&(this.yieldEvery=ZH),this.yieldEvery==="never"&&t.onYield!=null)throw new Error("yieldEvery is `never` but you provided an `onYield` callback. Either change `yieldEvery` or remove the callback");b.isNumber(this.yieldEvery)&&(this.maybeWait=X2(this.maybeWait.bind(this),this.yieldEvery,this.nowFunc)),this.trainBegin=t.onTrainBegin,this.trainEnd=t.onTrainEnd,this.epochBegin=t.onEpochBegin,this.epochEnd=t.onEpochEnd,this.batchBegin=t.onBatchBegin,this.batchEnd=t.onBatchEnd,this.yield=t.onYield}async maybeWait(t,e,o){let n=[];this.yield!=null&&(await Vn(o),n.push(this.yield(t,e,o))),n.push(this.nextFrameFunc()),await Promise.all(n)}async onEpochBegin(t,e){this.currentEpoch=t,this.epochBegin!=null&&(await Vn(e),await this.epochBegin(t,e))}async onEpochEnd(t,e){let o=[];this.epochEnd!=null&&(await Vn(e),o.push(this.epochEnd(t,e))),this.yieldEvery==="epoch"&&o.push(this.nextFrameFunc()),await Promise.all(o)}async onBatchBegin(t,e){this.batchBegin!=null&&(await Vn(e),await this.batchBegin(t,e))}async onBatchEnd(t,e){let o=[];this.batchEnd!=null&&(await Vn(e),o.push(this.batchEnd(t,e))),this.yieldEvery==="batch"?o.push(this.nextFrameFunc()):b.isNumber(this.yieldEvery)&&o.push(this.maybeWait(this.currentEpoch,t,e)),await Promise.all(o)}async onTrainBegin(t){this.trainBegin!=null&&(await Vn(t),await this.trainBegin(t))}async onTrainEnd(t){this.trainEnd!=null&&(await Vn(t),await this.trainEnd(t))}};function Rg(r,t){return r==null&&(r={}),r instanceof Qs?[r]:Array.isArray(r)&&r[0]instanceof Qs?r:Mt(r).map(o=>new Ag(o,t))}var xp=class r{constructor(){}static registerCallbackConstructor(t,e){b.assert(t>=0&&Number.isInteger(t),()=>`Verbosity level is expected to be an integer >= 0, but got ${t}`),r.checkForDuplicate(e),r.constructors[t]==null&&(r.constructors[t]=[]),r.constructors[t].push(e)}static checkForDuplicate(t){for(let e in r.constructors)r.constructors[+e].forEach(n=>{if(n===t)throw new F("Duplicate callback constructor.")})}static clear(){r.constructors={}}static createCallbacks(t){let e=[];for(let o in r.constructors){let n=+o;t>=n&&e.push(...r.constructors[n])}return e.map(o=>new o)}};xp.constructors={};function Dg(r,t,e,o,n,s,i,a,l){let c=new $g,u=[new HC,...xp.createCallbacks(t)];r!=null&&u.push(...r),u.push(c);let p=new Eg(u);return p.setParams({epochs:e,initialEpoch:o,samples:n,steps:s,batchSize:i,verbose:t,doValidation:a,metrics:l}),{callbackList:p,history:c}}function br(r,t={},e=!1){return Xo(r,W.SerializationMap.getMap().classNameMap,t,"layer",e)}function bp(r,t){return L(()=>{r.dtype!=="float32"&&(r=X(r,"float32"));let e=nt(xa(r),t,!0),o=$n(e.shape,ve()),n=Zt(jr(e,o));return et(r,n)})}function wa(r,t){return L(()=>fe(xa(at(t,r)),-1))}function Cp(r,t){return L(()=>fe(Te(at(t,r)),-1))}function wp(r,t){return L(()=>{let e=at(r,t),o=Ye(Te(r),ve(),Number.MAX_VALUE),n=Te(et(e,o));return R(100,fe(n,-1))})}function JH(r,t){return L(()=>{let e=Ye(t,ve(),Number.MAX_VALUE),o=Sr(K(1,e)),n=Ye(r,ve(),Number.MAX_VALUE),s=Sr(K(1,n));return fe(xa(at(o,s)),-1)})}function QH(r,t){return L(()=>{let e=jr(0,at(1,R(r,t)));return fe(xa(e),-1)})}function tK(r,t){return L(()=>{let e=jr(0,at(1,R(r,t)));return fe(e,-1)})}function eK(r,t){return L(()=>{let e=nt(R(r,t),-1),o=Ze(R(at(1,r),t),-1);return jr(0,K(1,at(o,e)))})}function rK(r,t){return L(()=>{let e=Math.log(2),o=at(t,r),n=at(K(o,Dl(R(-2,o))),e);return fe(n,-1)})}function Ia(r,t,e=!1){return L(()=>{if(e)t=vu(t);else{let o=nt(t,t.shape.length-1,!0);t=et(t,o)}return t=Ye(t,ve(),1-ve()),Lt(nt(R(X(r,"float32"),Sr(t)),t.shape.length-1))})}function Ac(r,t,e=!1){return L(()=>{let o=X(ji(iA(r)),"int32");t=Ye(t,ve(),1-ve());let n=t.shape,s=M(Lm(o,n[n.length-1]),n);return Ia(s,t,e)})}function oK(r,t){if(!b.arraysEqual(r.shape,t.shape))throw new F(`logits and labels must have the same shape, but got shapes ${JSON.stringify(r.shape)} and ${JSON.stringify(t.shape)}`);return L(()=>{let e=Xr(t),o=Lt(Te(t));return K(at(e,R(t,r)),Nb(Ge(o)))})}function Rc(r,t){return L(()=>{let e;return e=Ye(t,ve(),1-ve()),e=Sr(et(e,at(1,e))),fe(oK(r,e),-1)})}function nK(r,t){return L(()=>{let e=Ye(r,ve(),1),o=Ye(t,ve(),1);return nt(R(r,Sr(et(e,o))),-1)})}function sK(r,t){return L(()=>{let e=Sr(K(ve(),t));return fe(at(t,R(r,e)),-1)})}function Fg(r,t){return L(()=>{let e=bp(r,-1),o=bp(t,-1),n=R(e,o);return Lt(nt(n,-1))})}var yp={meanSquaredError:wa,meanAbsoluteError:Cp,meanAbsolutePercentageError:wp,meanSquaredLogarithmicError:JH,squaredHinge:QH,hinge:tK,categoricalHinge:eK,logcosh:rK,categoricalCrossentropy:Ia,sparseCategoricalCrossentropy:Ac,binaryCrossentropy:Rc,kullbackLeiblerDivergence:nK,poisson:sK,cosineProximity:Fg};function _g(r){if(typeof r=="string"){if(r in yp)return yp[r];let t=`Unknown loss ${r}`;throw r.toLowerCase().includes("softmaxcrossentropy")&&(t=`Unknown loss ${r}. Use "categoricalCrossentropy" as the string name for tf.losses.softmaxCrossEntropy`),new F(t)}else return r}function Mg(r,t){return L(()=>{let e=R(.5,We(t)),o=Je(be(t,e),r.dtype);return fe(Kr(r,o),-1)})}function Lg(r,t){return L(()=>Je(Kr(Gi(r,-1),Gi(t,-1)),"float32"))}function iK(r,t){return L(()=>X(nt(qr(Kr(r,1),Kr(t,1))),"float32"))}function aK(r,t){return L(()=>X(nt(qr(Kr(r,0),Kr(t,1))),"float32"))}function yD(r,t){return L(()=>{let e=iK(r,t),o=aK(r,t),n=K(e,o);return X(pe(be(n,0),et(e,n),0),"float32")})}function KC(r,t){return Rc(r,t)}function qC(r,t){return r.rank===t.rank&&(r=Rn(r,[r.rank-1])),t=Gi(t,-1),t.dtype!==r.dtype&&(t=X(t,r.dtype)),X(Kr(r,t),"float32")}var lK=wa,cK=wa,uK=Cp,pK=Cp,fK=wp,mK=wp,Pg=Ia,dK=Fg,jC=Ac,Og={binaryAccuracy:Mg,categoricalAccuracy:Lg,precision:yD,categoricalCrossentropy:Pg,sparseCategoricalCrossentropy:jC,mse:lK,MSE:cK,mae:uK,MAE:pK,mape:fK,MAPE:mK,cosine:dK};function CD(r){if(typeof r=="string"&&r in Og)return Og[r];if(typeof r!="string"&&r!=null)return r;throw new F(`Unknown metric ${r}`)}function Ip(r){if(Lr(r!==null,`Unknown LossOrMetricFn ${r}`),typeof r=="string")return r;{let t;for(let e of Object.keys(yp))if(yp[e]===r){t=e;break}if(t!==void 0)return t;for(let e of Object.keys(Og))if(Og[e]===r){t=e;break}return t!==void 0?t:r.name}}function ID(r){let t={Adagrad:()=>ra.adagrad(.01),Adadelta:()=>ra.adadelta(1,.95,ve()),Adam:()=>ra.adam(.001,.9,.999,ve()),Adamax:()=>ra.adamax(.002,.9,.999,ve(),0),RMSProp:()=>ra.rmsprop(.001,.9,0,ve()),SGD:()=>ra.sgd(.01)};if(t.adagrad=t.Adagrad,t.adadelta=t.Adadelta,t.adam=t.Adam,t.adamax=t.Adamax,t.rmsprop=t.RMSProp,t.sgd=t.SGD,r in t)return t[r]();throw new F(`Unknown Optimizer ${r}`)}function YC(r,t,e=!1){if(r==null||typeof r!="object"||Object.getPrototypeOf(r)!==Object.prototype||!XC(r))throw new Error("User-defined metadata is expected to be a JSON object, but is not.");if(e){let o=JSON.stringify(r);o.length>1048576&&console.warn(`User-defined metadata of model "${t}" is too large in size (length=${o.length} when serialized). It is not recommended to store such large objects in user-defined metadata. Please make sure its serialized length is <= 1048576.`)}}function XC(r){if(r===null)return!0;if(typeof r=="object")if(Object.getPrototypeOf(r)===Object.prototype){let t=Object.keys(r);for(let e of t)if(typeof e!="string"||!XC(r[e]))return!1;return!0}else if(Array.isArray(r)){for(let t of r)if(!XC(t))return!1;return!0}else return!1;else{let t=typeof r;return t==="string"||t==="number"||t==="boolean"}}function vD(r,t,e,o=console.log){let n=xK(r),s=["Layer (type)","Input Shape","Output shape","Param #"];n?(t=t||90,e=e||[.32,.61,.89,1]):(t=t||115,e=e||[.24,.48,.7,.8,1]),e[e.length-1]<=1&&(e=e.map(u=>Math.floor(t*u)));let i;if(!n){s.push("Receives inputs"),i=[];for(let u in r.nodesByDepth)i.push(...r.nodesByDepth[u])}o("_".repeat(t)),zg(s,e,o),o("=".repeat(t));let a=r.layers;for(let u=0;u<a.length;++u)n?bK(a[u],e,o):yK(a[u],e,i,o),o((u===a.length-1?"=":"_").repeat(t));r.checkTrainableWeightsConsistency();let l=gK(r),c=Ec(r.nonTrainableWeights);o(`Total params: ${l+c}`),o(`Trainable params: ${l}`),o(`Non-trainable params: ${c}`),o("_".repeat(t))}function gK(r){let t;return r.collectedTrainableWeights!=null?t=Ec(r.collectedTrainableWeights):t=Ec(r.trainableWeights),t}function xK(r){let t=!0,e=[],o=[];for(let n in r.nodesByDepth)e.push(r.nodesByDepth[n]);for(let n of e){if(n.length>1||n.length===1&&n[0].inboundLayers.length>1){t=!1;break}o.push(...n)}if(t)for(let n of r.layers){let s=!1;for(let i of n.inboundNodes)if(o.indexOf(i)!==-1)if(s){t=!1;break}else s=!0;if(!t)break}return t}function zg(r,t,e=console.log){let o="";for(let n=0;n<r.length;++n)n>0&&(o=o.slice(0,o.length-1)+" "),o+=r[n],o=o.slice(0,t[n]),o+=" ".repeat(t[n]-o.length);e(o)}function bK(r,t,e){let o,n;try{n=r.inboundNodes.map(l=>JSON.stringify(l.inputShapes)).join(",")}catch{n="multiple"}try{o=JSON.stringify(r.outputShape)}catch{o="multiple"}let s=r.name,i=r.getClassName(),a=[`${s} (${i})`,n,o,r.countParams().toString()];zg(a,t,e)}function yK(r,t,e,o){let n,s;try{s=r.inboundNodes.map(p=>JSON.stringify(p.inputShapes)).join(",")}catch{s="multiple"}try{n=JSON.stringify(r.outputShape)}catch{n="multiple"}let i=[];for(let p of r.inboundNodes)if(!(e!=null&&e.length>0&&e.indexOf(p)===-1))for(let f=0;f<p.inboundLayers.length;++f){let m=p.inboundLayers[f].name,d=p.nodeIndices[f],h=p.tensorIndices[f];i.push(`${m}[${d}][${h}]`)}let a=r.name,l=r.getClassName(),c=i.length===0?"":i[0],u=[`${a} (${l})`,s,n,r.countParams().toString(),c];zg(u,t,o);for(let p=1;p<i.length;++p)zg(["","","","",i[p]],t,o)}function SD(r,t,e){return(r==="inboundNodes"||r==="outputLayers"||r==="inputLayers")&&t===0&&typeof e=="string"}function Dc(r,t){if(r===null)return null;if(typeof r=="string")return Ln(r);if(typeof r=="number"||typeof r=="boolean")return r;if(r instanceof Array){let e=[],o=r.length;for(let n=0;n<o;++n){let s=r[n];SD(t,n,s)?e.push(s):e.push(Dc(s,t))}return e}else{let e={};for(let o of Object.keys(r)){let n=r[o];if(o==="name"&&typeof n=="string")e[o]=n;else{let s=Ln(o);e[s]=Dc(n,s)}}return e}}function Bg(r,t){if(r==null)return null;if(typeof r=="string")return so(r);if(typeof r=="number"||typeof r=="boolean")return r;if(r instanceof Array){let e=[],o=r.length;for(let n=0;n<o;++n){let s=r[n];SD(t,n,s)?e.push(s):e.push(Bg(s,t))}return e}else{let e={};for(let o of Object.keys(r)){let n=r[o],s=so(o);(o==="name"||o==="className")&&typeof n=="string"?e[s]=n:e[s]=Bg(n,o)}return e}}var vp="4.22.0";var CK=r=>{let t=Object.keys(r);if(t.length===0)return!1;let e=t[0].split("/");return!isNaN(parseInt(e[e.length-1],10))},Vg=class r extends ht{constructor(t){if(super({}),this.containerNodes=new Set,this.name=t.name,this.name==null){let y=this.getClassName().toLowerCase();this.name=Zs(y)}if(this.supportsMasking=!1,this.trainable_=!0,Array.isArray(t.inputs)?this.inputs=t.inputs.slice():this.inputs=[t.inputs],Array.isArray(t.outputs)?this.outputs=t.outputs.slice():this.outputs=[t.outputs],io(this.inputs).length!==this.inputs.length)throw new F(`The list of inputs passed to the model is redundant. All inputs should only appear once. Found: ${this.inputs.map(y=>y.name)}`);io(this.outputs).length!==this.outputs.length&&console.warn(`The list of outputs passed to the model is redundant. All outputs should only appear once. Found: ${this.outputs.map(y=>y.name)}`),this.inputLayers=[],this.inputLayersNodeIndices=[],this.inputLayersTensorIndices=[],this.outputLayers=[],this.outputLayersNodeIndices=[],this.outputLayersTensorIndices=[],this.layers=[],this.internalContainerRefs=[];for(let y of this.outputs){let w=y.sourceLayer,C=y.nodeIndex,I=y.tensorIndex;this.outputLayers.push(w),this.outputLayersNodeIndices.push(C),this.outputLayersTensorIndices.push(I)}for(let y of this.inputs){let w=y.sourceLayer,C=y.nodeIndex,I=y.tensorIndex;Lr(C===0,"input layer has >1 nodes"),Lr(I===0,"input layer has >1 tensors"),this.inputLayers.push(w),this.inputLayersNodeIndices.push(C),this.inputLayersTensorIndices.push(I)}this.inputNames=[],this.outputNames=[],this.feedInputShapes=[],this.feedInputNames=[],this.feedOutputNames=[];for(let y=0;y<this.inputLayers.length;y++){let w=this.inputLayers[y];if(!(w instanceof Zo))throw new TypeError(`Input layers to a LayersModel must be InputLayer objects. Received inputs: ${t.inputs}. Input ${y} (0-based) originates from layer type ${w.getClassName()}.`);this.inputNames.push(w.name),this.feedInputShapes.push(w.batchInputShape),this.feedInputNames.push(w.name)}for(let y of this.outputLayers)this.outputNames.push(y.name);this.internalInputShapes=this.inputs.map(y=>y.shape),this.internalOutputShapes=this.outputs.map(y=>y.shape);let e={},o={},n={},s={},i={},a=[],l=(y,w,C,I,S,E)=>{(I==null||S==null||E==null)&&(I=y.sourceLayer,S=y.nodeIndex,E=y.tensorIndex);let A=I.inboundNodes[S];if(C.indexOf(A)!==-1)throw new ar(`The tensor ${y.name} at layer "${I.name}" is part of a cycle.`);if(w.indexOf(A)!==-1)return;this.containerNodes.add(r.nodeKey(I,S)),I.id in i||(i[I.id]=Object.keys(i).length),C.indexOf(A)===-1&&C.push(A);let D=A.inboundLayers.length;for(let _=0;_<D;_++){let P=A.inputTensors[_],z=A.inboundLayers[_],B=A.nodeIndices[_],G=A.tensorIndices[_];l(P,w,C,z,B,G)}for(w.push(A);C.indexOf(A)>=0;)C.splice(C.indexOf(A),1);a.push(A)},c=[],u=[];for(let y of this.outputs)l(y,c,u);let p=a.slice().reverse();for(let y of p){o[y.id]=y,y.id in e||(e[y.id]=0);let w=e[y.id],C=n[y.outboundLayer.id]==null?0:n[y.outboundLayer.id];w=Math.max(w,C),n[y.outboundLayer.id]=w,s[y.outboundLayer.id]=y.outboundLayer,e[y.id]=w;for(let I=0;I<y.inboundLayers.length;I++){let S=y.inboundLayers[I],E=y.nodeIndices[I],A=S.inboundNodes[E],D=e[A.id]==null?0:e[A.id];e[A.id]=Math.max(w+1,D),o[A.id]=A}}let f={};for(let y in e){let w=e[y];w in f||(f[w]=[]),f[w].push(o[y])}let m={};for(let y in n){let w=n[y];w in m||(m[w]=[]),m[w].push(s[y])}let d=Object.keys(m).map(y=>parseInt(y,10)).sort(ep);this.layers=[];for(let y of d){let w=m[y];w.sort((C,I)=>{let S=i[C.id],E=i[I.id];return S<E?-1:S>E?1:0});for(let C of w)C instanceof r&&this.internalContainerRefs.push(C),this.layers.push(C)}this.layersByDepth=m,d=Object.keys(f).map(y=>parseInt(y,10)).sort(ep);let h=this.inputs.slice(),g=[];for(let y of d)for(let w of f[y]){let C=w.outboundLayer;if(C!=null){for(let I of w.inputTensors)if(h.indexOf(I)===-1)throw new ar(`Graph disconnected: cannot obtain value for tensor ${I} at layer "${C.name}". The following previous layers were accessed without issue: ${g}`);for(let I of w.outputTensors)h.push(I);g.push(C.name)}}this.nodesByDepth=f;let x=this.layers.map(y=>y.name);for(let y of x){let w=x.filter(C=>C===y).length;if(w!==1)throw new ar(`The name "${y}" is used ${w} times in the model. All layer names should be unique. Layer names: `+JSON.stringify(x))}this.outboundNodes=[],this.inboundNodes=[],new Bn({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:this.inputs.map(y=>null),outputMasks:this.outputs.map(y=>null),inputShapes:this.inputs.map(y=>y.shape),outputShapes:this.outputs.map(y=>y.shape)}),this.built=!0,this._refCount=1}assertNotDisposed(){if(this._refCount===0)throw new Error(`Container '${this.name}' is already disposed.`)}dispose(){this.assertNotDisposed();let t={refCountAfterDispose:null,numDisposedVariables:0};if(--this._refCount===0){for(let e of this.layers)t.numDisposedVariables+=e.dispose().numDisposedVariables;for(let e of this.internalContainerRefs)t.numDisposedVariables+=e.dispose().numDisposedVariables}return t.refCountAfterDispose=this._refCount,t}get trainable(){return this.trainable_}set trainable(t){this.layers.forEach(e=>{e._trainableWeights.forEach(o=>o.trainable=t)}),this.trainable_=t}get trainableWeights(){if(this._trainableWeights.length>0)throw new F("Container instance unexpectedly contains _trainableWeights.The trainable weights of a Container are a union of the trainable weights of its consituent Layers. Its own _trainableWeights must remain an empty Array.");if(!this.trainable)return[];let t=[];for(let e of this.layers)t=t.concat(e.trainableWeights);return t}get nonTrainableWeights(){let t=[];for(let e of this.layers)t.push(...e.nonTrainableWeights);if(!this.trainable){let e=[];for(let o of this.layers)e.push(...o.trainableWeights);return e.concat(t)}return t}get weights(){return this.trainableWeights.concat(this.nonTrainableWeights)}loadWeights(t,e=!0){let o={},n=0,s=CK(t);s&&this.parseWeights(t);for(let a of this.layers)for(let[l,c]of a.weights.entries()){let u=s?`${c.name.split("/").slice(0,-1).join("/")+"/"}${l}`:c.originalName;if(o[u]!=null)throw new F(`Duplicate weight name: ${u}`);o[u]=c,n++}let i=[];for(let a in t){let l=a;if(o[a]==null){let c=a.split("/");l=c.slice(0,-2).concat([c[c.length-1]]).join("/")}if(o[l]!=null)i.push([o[l],t[a]]);else if(e)throw new F(`Provided weight data has no target variable: ${a}`);delete o[l]}if(e){let a=[];for(let l in o)a.push(l);if(a.length>0)throw new F(`${a.length} of ${n} weights are not set: ${a}`)}$c(i)}parseWeights(t){for(let e in Object.keys(t)){let o=e.split("/"),n=["vars","layer_checkpoint_dependencies"],s=o.map(i=>i.startsWith("_")?i.slice(1):i).filter(i=>!n.includes(i)).join("/");s!==e&&(t[s]=t[e],delete t[e])}}updatedConfig(){let t=this.getConfig(),e={};return e.className=this.getClassName(),e.config=t,e.kerasVersion=`tfjs-layers ${vp}`,e.backend="TensorFlow.js",e}toJSON(t,e=!0){let o=Bg(this.updatedConfig());return e?JSON.stringify(o):o}call(t,e){return L(()=>{t=Mt(t);let o=new Jo;for(let n=0;n<this.inputs.length;++n)o.add(this.inputs[n],t[n]);return ya(this.outputs,o,e)})}computeMask(t,e){return L(()=>{t=Mt(t);let o;return e==null?o=no(null,t.length):o=Mt(e),this.runInternalGraph(t,o)[1]})}computeOutputShape(t){let e=Nc(t);if(e.length!==this.inputLayers.length)throw new F(`Invalid inputShape argument ${t}: model has ${this.inputLayers.length} tensor inputs.`);let o={};for(let a=0;a<e.length;a++){let l=this.inputLayers[a],c=e[a],u=l.name+"_0_0";o[u]=c}let n=Object.keys(this.nodesByDepth).map(a=>parseInt(a,10)).sort(ep);if(n.length>1)for(let a of n){let l=this.nodesByDepth[a];for(let c of l){let u=c.outboundLayer;if(this.inputLayers.map(h=>h.id).indexOf(u.id)!==-1)continue;let p=[];for(let h=0;h<c.inboundLayers.length;h++){let g=c.inboundLayers[h],x=c.nodeIndices[h],y=c.tensorIndices[h],w=`${g.name}_${x}_${y}`,C=o[w];p.push(C)}let f=u.computeOutputShape(Fe(p)),m=Nc(f),d=u.inboundNodes.indexOf(c);for(let h=0;h<m.length;h++){let g=`${u.name}_${d}_${h}`;o[g]=m[h]}}}let s=[],i=[];for(let a=0;a<this.outputLayers.length;a++){let l=this.outputLayers[a],c=this.outputLayersNodeIndices[a],u=this.outputLayersTensorIndices[a],p=`${l.name}_${c}_${u}`;i.push(p)}for(let a=0;a<i.length;a++){let l=i[a];Lr(l in o),s.push(o[l])}return Fe(s)}runInternalGraph(t,e){e==null&&(e=no(null,t.length));let o={};for(let l=0;l<this.inputs.length;++l){let c=this.inputs[l],u=t[l],p=e[l];o[c.id]=[u,p]}let n=Object.keys(this.nodesByDepth).map(l=>parseInt(l,10)).sort(ep);for(let l of n){let c=this.nodesByDepth[l];for(let u of c){let p=u.outboundLayer,f=u.inputTensors,m=u.outputTensors,d=new Array;for(let h of f)h.id in o&&d.push(o[h.id]);if(d.length===f.length){let h={},g,x,y,w;if(u.callArgs!=null&&(h=u.callArgs),d.length===1){let[C,I]=d[0];h.mask==null&&(h.mask=I),y=Mt(p.call(C,h)),w=Mt(p.computeMask(C,I)),g=[C],x=[I]}else g=d.map(C=>C[0]),x=d.map(C=>C[1]),h.mask==null&&(h.mask=x),y=Mt(p.call(g,h)),w=Mt(p.computeMask(g,x));if(p.activityRegularizer)throw new dt("LayersModel invocation with concrete Tensor value(s) in the presence of activity regularizer(s) is not supported yet.");for(let C=0;C<m.length;++C){let I=m[C],S=y[C],E=w[C];o[I.id]=[S,E]}}}}let s=[],i=[],a=[];for(let l of this.outputs){Lr(l.id in o,`Could not compute output ${l.name} : ${l.id}`);let[c,u]=o[l.id];a.push(c.shape),s.push(c),i.push(u)}return[s,i,a]}buildNodeConversionMap(t){let e={},o;for(let n of this.layers){o=n instanceof r?1:0;for(let s=0;s<n.inboundNodes.length;s++){let i=r.nodeKey(n,s);this.containerNodes.has(i)&&(e[i]=o,o+=1)}}return e}getLayer(t,e){if(e!=null)return this.findLayer(e);if(t==null)throw new F("Provide either a layer name or layer index");if(typeof t=="number")return this.findLayer(t);for(let o of this.layers)if(o.name===t)return o;throw new F(`No such layer: ${t}`)}findLayer(t){if(this.layers.length<=t)throw new F(`Was asked to retrieve layer at index ${t}, but model only has ${this.layers.length} layer(s).`);return this.layers[t]}calculateLosses(){return L(()=>{let t=[];for(let e of this.layers)for(let o=0;o<e.inboundNodes.length;++o){let n=r.nodeKey(e,o);this.containerNodes.has(n)&&t.push(...e.calculateLosses())}return t})}getConfig(){let t={name:this.name},e=this.buildNodeConversionMap(this.layers),o=[];for(let i of this.layers){let a=i.getClassName(),l=i.getConfig(),c=[];for(let p=0;p<i.inboundNodes.length;p++){let f=i.inboundNodes[p],m=r.nodeKey(i,p),d={};if(this.containerNodes.has(m)){if(f.callArgs)try{JSON.stringify(f.callArgs),d=f.callArgs}catch{console.warn(`Layer ${i.name} was passed non-serializable keyword arguments: ${f.callArgs}. They will not be included in the serialized model (and thus will be missing at deserialization time).`),d={}}if(f.inboundLayers.length>0){let h=[];for(let g=0;g<f.inboundLayers.length;g++){let x=f.inboundLayers[g],y=f.nodeIndices[g],w=f.tensorIndices[g],C=r.nodeKey(x,y),I=e[C];I==null&&(I=0),h.push([x.name,I,w,d])}c.push(h)}}}let u={};u.name=i.name,u.className=a,u.config=l,u.inboundNodes=c,o.push(u)}t.layers=o;let n=[];for(let i=0;i<this.inputLayers.length;i++){let a=this.inputLayers[i],l=this.inputLayersNodeIndices[i],c=r.nodeKey(a,l);if(!this.containerNodes.has(c))continue;let u=e[c];u==null&&(u=0);let p=this.inputLayersTensorIndices[i];n.push([a.name,u,p])}t.inputLayers=n;let s=[];for(let i=0;i<this.outputLayers.length;i++){let a=this.outputLayers[i],l=this.outputLayersNodeIndices[i],c=r.nodeKey(a,l);if(!this.containerNodes.has(c))continue;let u=e[c];u==null&&(u=0);let p=this.outputLayersTensorIndices[i];s.push([a.name,u,p])}return t.outputLayers=s,t}static fromConfig(t,e,o={},n=!1){let s={},i={};function a(g,x){g.name in i?i[g.name].push(x):i[g.name]=[x]}function l(g,x){let y=[],w;for(let C of x){let I=C[0],S=C[1],E=C[2];if(w=C[3]==null?{}:C[3],!(I in s)){a(g,x);return}let A=s[I];if(A.inboundNodes.length<=S){a(g,x);return}let D=A.inboundNodes[S];y.push(D.outputTensors[E])}y.length>0&&g.apply(Fe(y),w)}function c(g){let x=g.name,y=br(g,e.customObjects!=null?e.customObjects:{});y.setFastWeightInitDuringBuild(n),s[x]=y,g.inboundNodes.forEach(C=>{if(!(C instanceof Array))throw new F(`Corrupted configuration, expected array for nodeData: ${C}`);a(y,C)})}let u=e.name,p=e.layers;for(let g of p)c(g);for(;!q2(i);)for(let g of p){let x=s[g.name];if(x.name in i){let y=i[x.name];delete i[x.name];for(let w of y)l(x,w)}}let f=[],m=[],d=e.inputLayers;for(let g of d){let x=g[0],y=g[1],w=g[2];Lr(x in s);let I=s[x].inboundNodes[y].outputTensors;f.push(I[w])}let h=e.outputLayers;for(let g of h){let x=g[0],y=g[1],w=g[2];Lr(x in s);let I=s[x].inboundNodes[y].outputTensors;m.push(I[w])}return new t({inputs:f,outputs:m,name:u})}get stateful(){if(this._stateful)throw new F("Container instance unexpectedly has _stateful = true. The statefulness of a Container is determined by the Layers it contains. Its _stateful property must remain the default false.");for(let t of this.layers)if(t.stateful)return!0;return!1}resetStates(){L(()=>{this.layers.forEach(t=>{t.stateful&&t.resetStates()})})}};function wK(r,t,e){let o=t.length;if(r==null||Array.isArray(r)&&r.length===0)return t.map(n=>null);if(o===1)return Array.isArray(r)&&r.length===1?r:typeof r=="object"&&t[0]in r?[r[t[0]]]:[r];if(Array.isArray(r)){if(r.length!==o)throw new Error(`Provided ${e} is an array of ${r.length} element(s), but the model has ${o} outputs. Make sure a set of weights is provided for each model output.`);return r}else if(typeof r=="object"&&Object.keys(r).length>0&&typeof r[Object.keys(r)[0]]=="object"){let n=[];return t.forEach(s=>{s in r?n.push(r[s]):n.push(null)}),n}else throw new Error(`The model has multiple (${o}) outputs, so ${e} must be either an array with ${o} elements or an object with ${t} keys. Provided ${e} not understood: ${JSON.stringify(r)}`)}function Gg(r,t){return wK(r,t,"classWeight")}async function Wg(r,t,e,o){if(t!=null||o!=null)throw new Error("Support sampleWeight is not implemented yet");if(e!=null){let n=L(()=>{if(r.shape.length===1)return Ar(r);if(r.shape.length===2){if(r.shape[1]>1)return Gi(r,1);if(r.shape[1]===1)return M(r,[r.shape[0]]);throw new Error(`Encountered unexpected last-dimension size (${r.shape[1]}) during handling of class weights. The size is expected to be >= 1.`)}else throw new Error(`Unexpected rank of target (y) tensor (${r.rank}) during handling of class weights. The rank is expected to be 1 or 2.`)}),s=Array.from(await n.data());Ct(n);let i=[];return s.forEach(a=>{if(e[a]==null)throw new Error(`classWeight must contain all classes in the training data. The class ${a} exists in the data but not in classWeight`);i.push(e[a])}),Ie(i,"float32")}else return null}function kD(r,t){return R(r,t)}var IK=32;function ED(r,t){let e,o,n=t;e=n.xs,o=n.ys,b.assert(e!=null&&o!=null,()=>`A Dataset iterator for fitDataset() is expected to generate objects of the form \`{xs: xVal, ys: yVal}\`, where the two values may be \`tf.Tensor\`, an array of Tensors, or a map of string to Tensor.  The provided Dataset instead generates ${t}`);let s=TD("input",r.inputNames,e),i=TD("output",r.outputNames,o),a=s[0].shape[0];b.assert(s.length===r.inputs.length,()=>`LayersModel has ${r.inputs.length} inputs, but the dataset provides ${s.length} inputs.  (Expected input keys: ${JSON.stringify(r.inputNames)})`),b.assert(i.length===r.outputs.length,()=>`LayersModel has ${r.outputs.length} outputs, but the dataset provides ${i.length} outputs.  (Expected output keys: ${JSON.stringify(r.outputNames)})`);for(let l=0;l<s.length;l++)b.assert(s[l].shape[0]===a,()=>`Batch size mismatch: input ${r.inputNames[l]} has ${s[l].shape[0]}; expected  ${a} based on input ${r.inputNames[0]}.`);for(let l=0;l<i.length;l++)b.assert(i[l].shape[0]===a,()=>`Batch size mismatch: output ${r.outputNames[l]} has ${i[l].shape[0]}; expected  ${a} based on input ${r.inputNames[0]}.`);return{xs:s,ys:i}}function TD(r,t,e){if(e instanceof qt)return[e];if(Array.isArray(e))return b.assert(e.length===t.length,()=>`Received an array of ${e.length} Tensors, but expected ${t.length} to match the ${r} keys ${t}.`),e;{let o=[];for(let n of t){if(e[n]==null)throw new F(`The feature data generated by the dataset lacks the required ${r} key '${n}'.`);o.push(e[n])}return o}}function vK(r){if(r.length===3)throw new dt("Validation with sample weights is not implemented yet.");return{xs:r[0],ys:r[1]}}async function $D(r,t,e){let o=e.batchesPerEpoch!=null;if(b.assert(r.optimizer!=null,()=>"You must compile a model before training/testing. Use LayersModel.compile(modelCompileConfig)."),b.assert(e!=null,()=>"For fitDataset(), the 2nd argument (config) is required, but it is not provided in this call."),b.assert(e.epochs!=null&&e.epochs>0&&Number.isInteger(e.epochs),()=>`For fitDataset(), config.epochs is expected to be a positive integer, but got ${e.epochs}`),b.assert(!o||e.batchesPerEpoch>0&&Number.isInteger(e.batchesPerEpoch),()=>`For fitDataset(), config.batchesPerEpoch is expected to be a positive integer if specified, but got ${e.batchesPerEpoch}`),b.assert(e.validationSplit==null,()=>"`validationSplit` is not supported by `fitDataset()`. Use validationData instead."),r.isTraining)throw new Error("Cannot start training because another fit() call is ongoing.");r.isTraining=!0;try{let n=e.validationData!=null,s,i;if(n)if(ND(e.validationData))b.assert(e.validationBatches==null||e.validationBatches>0&&Number.isInteger(e.validationBatches),()=>`For fitDataset() with dataset-based validation, config.validationBatches is expected not to be provided, or to be a positive integer, but got ${e.validationBatches}`);else{let g=vK(e.validationData);s=g.xs,i=g.ys}let a=r.makeTrainFunction(),l=r.getDedupedMetricsNames(),c;n?c=l.slice().concat(l.map(g=>"val_"+g)):c=l.slice();let u=Rg(e.callbacks,e.yieldEvery),p=e.verbose==null?1:e.verbose,{callbackList:f,history:m}=Dg(u,p,e.epochs,null,null,SK(t,e),null,n,c);f.setModel(r),r.history=m,await f.onTrainBegin(),r.stopTraining_=!1;let d=e.initialEpoch==null?0:e.initialEpoch,h=await t.iterator();for(;d<e.epochs;){let g={};await f.onEpochBegin(d);let x=0,y=0;for(o||(h=await t.iterator());!o||x<e.batchesPerEpoch;){let w=await h.next();if(o&&w.done){console.warn(`You provided \`batchesPerEpoch\` as ${e.batchesPerEpoch}, but your dataset iterator ran out of data after ${x} batches; interrupting training. Make sure that your dataset can generate at least \`batchesPerEpoch * epochs\` batches (in this case, ${e.batchesPerEpoch*e.epochs} batches). You may need to use the repeat() function when building your dataset.`);break}if(w.value!=null){let{xs:C,ys:I}=ED(r,w.value),S={};S.batch=y,S.size=C[0].shape[0],await f.onBatchBegin(y,S);let E=[];if(e.classWeight!=null){let _=Gg(e.classWeight,r.outputNames);for(let P=0;P<_.length;++P)E.push(await Wg(I[P],null,_[P]))}let A=C.concat(I).concat(E),D=a(A);Ct(A);for(let _=0;_<l.length;++_){let P=l[_],z=D[_];S[P]=z,rr(z)}await f.onBatchEnd(y,S),Ng(S),y++,x++}if(o?x>=e.batchesPerEpoch:w.done){if(n){let C;ND(e.validationData)?C=Mt(await r.evaluateDataset(e.validationData,{batches:e.validationBatches})):C=Mt(r.evaluate(s,i,{batchSize:e.validationBatchSize==null?IK:e.validationBatchSize,verbose:0}));for(let I=0;I<r.metricsNames.length;++I)g[`val_${r.metricsNames[I]}`]=C[I]}break}if(r.stopTraining_)break}if(await f.onEpochEnd(d,g),d++,r.stopTraining_)break}return await f.onTrainEnd(),await r.history.syncData(),r.history}finally{r.isTraining=!1}}function SK(r,t){let e=null;return t.batchesPerEpoch!=null?e=t.batchesPerEpoch:Number.isFinite(r.size)&&(e=r.size),e}function ND(r){return typeof r.iterator=="function"}function kK(r){return typeof r.next=="function"}async function AD(r,t,e){e=e||{};let o=e.batches!=null,n=r.testFunction,s=[];if(e.verbose>0)throw new dt("Verbose mode is not implemented yet.");b.assert(!o||e.batches>0&&Number.isInteger(e.batches),()=>`Test loop expects \`batches\` to be a positive integer, but received ${JSON.stringify(e.batches)}`);let i=kK(t)?t:await t.iterator(),a=0,l=0;for(;!o||l<e.batches;){let c=await i.next();if(s=L(()=>{if(c.value){let{xs:u,ys:p}=ED(r,c.value),f=u.concat(p),m=L(()=>n(f));if(Ct(f),l===0)for(let h=0;h<m.length;++h)s.push(bt(0));let d=f[0].shape[0];for(let h=0;h<m.length;++h){let g=m[h],x=s[h];s[h]=L(()=>K(s[h],R(d,g))),l>0&&Ct(x)}Ct(m),a+=d,++l}return s}),c.done){o&&console.warn(`Your dataset iterator ran out of data during evaluateDataset(). Interrupting evalution. Make sure that your dataset can generate at least \`batches\` batches (in this case, ${e.batches} batches). You may need to use the repeat() function when building your dataset.`);break}}for(let c=0;c<s.length;++c){let u=s[c];s[c]=et(s[c],a),Ct(u)}return Fe(s)}function Ug(r){b.assert(r>0&&Number.isInteger(r),()=>`batchSize is required to be a positive integer, but got ${r}`)}function Fc(r,t,e){return r==null?[null]:Array.isArray(r)?r.map(o=>Pn(o,t,e-t)):Pn(r,t,e-t)}function Hg(r,t){return L(()=>r==null?null:Array.isArray(r)?r.map(e=>Hg(e,t)):Cg(r,t.dtype==="int32"?t:X(t,"int32")))}function Kg(r,t){let e=[],o=0,n=null;for(;o<r;)n=o+t,n>=r&&(n=r),e.push([o,n]),o=n;return e}function ZC(r){let t=[];r instanceof qt&&(r=[r]);for(let e=0;e<r.length;++e){let o=r[e];if(o.rank===1)t.push(zn(o,1));else{if(o.rank===0)throw new Error("Expected tensor to be at least 1D, but received a 0D tensor (scalar).");t.push(o)}}return t}function co(r,t){if(r==null)return;let e=[];if(t instanceof qt)e.push(t.id);else if(Array.isArray(t))t.forEach(n=>e.push(n.id));else if(t!=null)for(let n in t){let s=t[n];e.push(s.id)}let o=[];if(r instanceof qt)e.indexOf(r.id)===-1&&o.push(r);else if(Array.isArray(r))r.forEach(n=>{e.indexOf(n.id)===-1&&o.push(n)});else if(r!=null)for(let n in r){let s=r[n];e.indexOf(s.id)===-1&&o.push(s)}o.forEach(n=>{n.isDisposed||n.dispose()})}function TK(r){return r instanceof qt}function JC(r){return Array.isArray(r)}function RD(r){return!TK(r)&&!JC(r)}function DD(r,t,e,o=!0,n=""){if(t==null||t.length===0){if(r!=null){let i=!1;if(JC(r)&&r.length>0)i=!0;else if(RD(r)){for(let a in r)if(r.hasOwnProperty(a)){i=!0;break}}else i=!0;if(i)throw new F(`Error when checking model ${n} expected no data, but got ${r}`)}return[]}if(r==null)return t.map(i=>null);let s;if(RD(r)){r=r,s=[];for(let i of t){if(r[i]==null)throw new F(`No data provided for "${i}". Need data for each key in: ${t}`);s.push(r[i])}}else if(JC(r)){if(r=r,r.length!==t.length)throw new F(`Error when checking model ${n}: the Array of Tensors that you are passing to your model is not the size the model expected. Expected to see ${t.length} Tensor(s), but instead got the following list of Tensor(s): ${r}`);s=r}else{if(r=r,t.length>1)throw new F(`The model ${n} expects ${t.length} Tensor(s), but only received one Tensor. Found: Tensor with shape ${r.shape}`);s=[r]}if(s=ZC(s),e!=null)for(let i=0;i<t.length;++i){if(e[i]==null)continue;let a=s[i];if(a.shape.length!==e[i].length)throw new F(`Error when checking ${n}: expected ${t[i]} to have ${e[i].length} dimension(s). but got array with shape ${a.shape}`);for(let l=0;l<e[i].length;++l){if(l===0&&!o)continue;let c=a.shape[l],u=e[i][l];if(u!=null&&u>=0&&c!==u)throw new F(`${n} expected a batch of elements where each example has shape [${e[i].slice(1,e[i].length)}] (i.e.,tensor shape [*,${e[i].slice(1,e[i].length)}]) but the ${n} received an input with ${a.shape[0]} examples, each with shape [${a.shape.slice(1,a.shape.length)}] (tensor shape [${a.shape}])`)}}return s}function NK(r,t,e){let o=io(r.map(s=>s.shape[0]));o.sort();let n=io(t.map(s=>s.shape[0]));if(n.sort(),o.length>1)throw new F(`All input Tensors (x) should have the same number of samples. Got array shapes: ${JSON.stringify(r.map(s=>s.shape))}`);if(n.length>1)throw new F(`All target Tensors (y) should have the same number of samples. Got array shapes: ${JSON.stringify(t.map(s=>s.shape))}`);if(o.length>0&&n.length>0&&!b.arraysEqual(o,n))throw new F(`Input Tensors should have the same number of samples as target Tensors. Found ${o[0]} input sample(s) and ${n[0]} target sample(s).`)}function EK(r,t,e){let o=[wa,Rc,Ia];for(let n=0;n<r.length;++n){let s=r[n],i=t[n],a=e[n];if(i!=null){if(i===Ia&&s.shape[s.shape.length-1]===1)throw new F(`You are passing a target array of shape ${s.shape} while using a loss 'categorical_crossentropy'. 'categorical_crossentropy'expects targets to be binary matrices (1s and 0s) of shape [samples, classes].`);if(o.indexOf(i)!==-1){let l=s.shape.slice(1),c=a.slice(1);for(let u=0;u<l.length;++u){let p=l[u],f=c[u];if(f!=null&&p!==f)throw new F(`A target Tensor with shape ${s.shape} was passed for an output of shape ${a}, while using a loss function that expects targets to have the same shape as the output.`)}}}}}function FD(r,t,e,o=!0,n=""){let s;if(Array.isArray(r)){if(r.length!==t.length)throw new F(`Error when checking model ${n}: the Array of Tensors that you are passing to your model is not the size the the model expected. Expected to see ${t.length} Tensor(s), but instead got ${r.length} Tensors(s).`);s=r}else{if(t.length>1)throw new F(`The model expects ${t.length} ${n} Tensors, but only received one Tensor. Found: array with shape ${JSON.stringify(r.shape)}.`);s=[r]}if(e!=null)for(let i=0;i<t.length;++i){if(e[i]==null)continue;let a=s[i];if(a.shape.length!==e[i].length)throw new F(`Error when checking ${n}: expected ${t[i]} to have ${e[i].length} dimension(s), but got array with shape ${JSON.stringify(a.shape)}`);for(let l=0;l<e[i].length;++l){if(l===0&&!o)continue;let c=a.shape[l],u=e[i][l];if(u!=null&&u!==c)throw new F(`Error when checking ${n}: expected ${t[i]} to have shape ${JSON.stringify(e[i])} but got array with shape ${JSON.stringify(a.shape)}.`)}}}function $K(r,t){if(r==null||Array.isArray(r)&&r.length===0)return t.map(o=>[]);let e;if(typeof r=="string"||typeof r=="function")e=[r];else if(Array.isArray(r)||typeof r=="object")e=r;else throw new TypeError(`Type of metrics argument not understood. Expected an string,function, Array, or Object, found: ${r}`);if(Array.isArray(e))return t.map(o=>e);{let o=[];for(let n of t){let s=e.hasOwnProperty(n)?e[n]:[];Array.isArray(s)||(s=[s]),o.push(s)}return o}}var AK="layers-model",uo=class extends Vg{constructor(t){super(t),this.isTraining=!1}summary(t,e,o=console.log){if(!this.built)throw new F("This model has never been called, thus its weights have not been created yet. So no summary can be displayed. Build the model first (e.g., by calling it on some test data).");vD(this,t,e,o)}compile(t){if(t.loss==null&&(t.loss=[]),this.loss=t.loss,typeof t.optimizer=="string")this.optimizer_=ID(t.optimizer),this.isOptimizerOwned=!0;else{if(!(t.optimizer instanceof Ue))throw new F("User-defined optimizer must be an instance of tf.Optimizer.");this.optimizer_=t.optimizer,this.isOptimizerOwned=!1}let e=[];if(!Array.isArray(t.loss)&&typeof t.loss!="string"&&typeof t.loss!="function"){t.loss=t.loss;for(let i in t.loss)if(this.outputNames.indexOf(i)===-1)throw new F(`Unknown entry in loss dictionary: "${i}". Only expected the following keys: ${this.outputNames}`);for(let i of this.outputNames)t.loss[i]==null&&console.warn(`Output "${i}" is missing from loss dictionary. We assume this was done on purpose, and we will not be expecting data to be passed to ${i} during training`),e.push(_g(t.loss[i]))}else if(Array.isArray(t.loss)){if(t.loss.length!==this.outputs.length)throw new F(`When passing an Array as loss, it should have one entry per model output. The model has ${this.outputs.length} output(s), but you passed loss=${t.loss}.`);e=t.loss.map(a=>_g(a))}else{let i=_g(t.loss);this.outputs.forEach(a=>{e.push(i)})}this.lossFunctions=e,this.feedOutputNames=[],this.feedOutputShapes=[],this.feedLossFns=[];for(let i=0;i<this.outputs.length;++i){let a=this.internalOutputShapes[i],l=this.outputNames[i];this.feedOutputNames.push(l),this.feedOutputShapes.push(a),this.feedLossFns.push(this.lossFunctions[i])}let o=[];this.metrics=t.metrics,this.metricsNames=["loss"],this.metricsTensors=[],So("loss",()=>{for(let i=0;i<this.outputs.length;++i){if(o.indexOf(i)!==-1)continue;let a=this.lossFunctions[i];this.outputs.length>1&&(this.metricsTensors.push([a,i]),this.metricsNames.push(this.outputNames[i]+"_loss"))}});let n=$K(t.metrics,this.outputNames),s=(i,a,l)=>{this.outputNames.length>1&&(a=this.outputNames[i]+"_"+a),this.metricsNames.push(a),this.metricsTensors.push([l,i])};So("metric",()=>{for(let i=0;i<this.outputs.length;++i){if(o.indexOf(i)!==-1)continue;let a=n[i];(c=>{let p,f,m;for(let d of c){if(typeof d=="string"&&["accuracy","acc","crossentropy","ce"].indexOf(d)!==-1){let g=this.internalOutputShapes[i];g[g.length-1]===1||this.lossFunctions[i]===Rc?["accuracy","acc"].indexOf(d)!==-1?f=Mg:["crossentropy","ce"].indexOf(d)!==-1&&(f=KC):this.lossFunctions[i]===Ac?["accuracy","acc"].indexOf(d)!==-1?f=qC:["crossentropy","ce"].indexOf(d)!==-1&&(f=jC):["accuracy","acc"].indexOf(d)!==-1?f=Lg:["crossentropy","ce"].indexOf(d)!==-1&&(f=Pg);let x;["accuracy","acc"].indexOf(d)!==-1?x="acc":["crossentropy","ce"].indexOf(d)!==-1&&(x="ce"),m=f,p=""+x}else m=CD(d),p=""+Ip(d);let h;So(p,()=>{h=m}),s(i,p,h)}})(a)}}),this.collectedTrainableWeights=this.trainableWeights}checkTrainableWeightsConsistency(){this.collectedTrainableWeights!=null&&this.trainableWeights.length!==this.collectedTrainableWeights.length&&console.warn("Discrepancy between trainableweights and collected trainable weights. Did you set `model.trainable` without calling `model.compile()` afterwards?")}evaluate(t,e,o={}){let n=o.batchSize==null?32:o.batchSize;Ug(n);let i=this.standardizeUserDataXY(t,e,!0,n);try{let a=i[0].concat(i[1]);this.makeTestFunction();let l=this.testFunction,c=this.testLoop(l,a,n,o.verbose,o.steps);return Fe(c)}finally{co(i[0],t),co(i[1],e)}}async evaluateDataset(t,e){return this.makeTestFunction(),AD(this,t,e)}checkNumSamples(t,e,o,n="steps"){let s;if(o!=null){if(s=null,e!=null)throw new F(`If ${n} is set, batchSize must be null or undefined.Got batchSize = ${e}`)}else if(t!=null)Array.isArray(t)?s=t[0].shape[0]:s=t.shape[0];else throw new F(`Either the input data should have a defined shape, or ${n} shoud be specified.`);return s}execute(t,e){if(Array.isArray(e)&&e.length===0)throw new F("`outputs` is an empty Array, which is not allowed.");let o=Array.isArray(e),n=o?e:[e],s=this.retrieveSymbolicTensors(n),i=new Jo;if(t instanceof qt&&(t=[t]),Array.isArray(t)){if(t.length!==this.inputs.length)throw new F(`The number of inputs provided (${t.length}) does not match the number of inputs of this model (${this.inputs.length}).`);for(let l=0;l<this.inputs.length;++l)i.add(this.inputs[l],t[l])}else for(let l of this.inputs){let c=t[l.name];if(c==null)throw new F(`No value is provided for the model's input ${l.name}`);i.add(l,c)}let a=ya(s,i);return o?a:a[0]}retrieveSymbolicTensors(t){let e=no(null,t.length),o=t.length;for(let n of this.layers){let s=Array.isArray(n.output)?n.output:[n.output],i=s.map(a=>a.name);for(let a=0;a<t.length;++a){let l=i.indexOf(t[a]);if(l!==-1&&(e[a]=s[l],o--),o===0)break}if(o===0)break}if(o>0){let n=[];throw e.forEach((s,i)=>{s==null&&n.push(t[i])}),new F(`Cannot find SymbolicTensors for output name(s): ${JSON.stringify(n)}`)}return e}predictLoop(t,e=32,o=!1){return L(()=>{let n=this.checkNumSamples(t);if(o)throw new dt("Verbose predictLoop() is not implemented yet.");let s=Kg(n,e),i=this.outputs.map(a=>[]);for(let a=0;a<s.length;++a)L(()=>{let c=s[a][0],u=s[a][1],p=Fc(t,c,u),f=[];if(Array.isArray(p))for(let d=0;d<p.length;++d)f.push({key:this.inputs[d],value:p[d]});else f.push({key:this.inputs[0],value:p});let m=new Jo(f);return ya(this.outputs,m)}).forEach((c,u)=>i[u].push(c));return Fe(i.map(a=>Ne(a,0)))})}predict(t,e={}){let o=ZC(t);FD(o,this.inputNames,this.feedInputShapes,!1);try{let n=e.batchSize==null?32:e.batchSize;return Ug(n),this.predictLoop(o,n)}finally{co(o,t)}}predictOnBatch(t){FD(t,this.inputNames,this.feedInputShapes,!0);let e=(Array.isArray(t)?t[0]:t).shape[0];return this.predictLoop(t,e)}standardizeUserDataXY(t,e,o=!0,n){if(this.optimizer_==null)throw new ar("You must compile a model before training/testing. Use LayersModel.compile(modelCompileArgs).");let s=[];for(let i=0;i<this.feedOutputShapes.length;++i){let a=this.feedOutputShapes[i];this.feedLossFns[i]===Ac?s.push(a.slice(0,a.length-1).concat([1])):s.push(a)}if(t=DD(t,this.feedInputNames,this.feedInputShapes,!1,"input"),e=DD(e,this.feedOutputNames,s,!1,"target"),NK(t,e,null),EK(e,this.feedLossFns,this.feedOutputShapes),this.stateful&&n!=null&&n>0&&t[0].shape[0]%n!==0)throw new F(`In a stateful network, you should only pass inputs with a number of samples that is divisible by the batch size ${n}. Found: ${t[0].shape[0]} sample(s).`);return[t,e]}async standardizeUserData(t,e,o,n,s=!0,i){let[a,l]=this.standardizeUserDataXY(t,e,s,i);if(o!=null)throw new Error("sample weight is not supported yet.");let c=null;if(n!=null){let u=Gg(n,this.outputNames);c=[];for(let p=0;p<u.length;++p)c.push(await Wg(l[p],null,u[p]))}return[a,l,c]}testLoop(t,e,o,n=0,s){return L(()=>{let i=this.checkNumSamples(e,o,s,"steps"),a=[];if(n>0)throw new dt("Verbose mode is not implemented yet.");if(s!=null)throw new dt("steps mode in testLoop() is not implemented yet");{let l=Kg(i,o),c=Ie(cr(0,i));for(let u=0;u<l.length;++u){let p=l[u][0],f=l[u][1],m=Pn(c,p,f-p),d=Hg(e,m),h=t(d);if(u===0)for(let g=0;g<h.length;++g)a.push(bt(0));for(let g=0;g<h.length;++g){let x=h[g];a[g]=K(a[g],R(f-p,x))}}for(let u=0;u<a.length;++u)a[u]=et(a[u],i)}return a})}getDedupedMetricsNames(){let t=this.metricsNames,e=[];for(let o=0;o<t.length;++o){let n=t[o],s=n;if(DC(t,n)>1){let i=DC(t.slice(0,o),n);s+=`_${i}`}e.push(s)}return e}makeTrainFunction(){return t=>{let e=[],o=t.slice(0,this.inputs.length),n=t.slice(this.inputs.length,this.inputs.length+this.outputs.length),s=t.slice(this.inputs.length+this.outputs.length,this.inputs.length+this.outputs.length*2),i=[],a=()=>{let p=[];for(let h=0;h<this.inputs.length;++h)p.push({key:this.inputs[h],value:o[h]});let f=new Jo(p),m=ya(this.outputs,f,{training:!0}),d;for(let h=0;h<this.lossFunctions.length;++h){let g=this.lossFunctions[h],x=g(n[h],m[h]);s[h]!=null&&(x=kD(x,s[h]));let y=fe(x);e.push(y),h===0?d=x:d=K(d,x)}for(let h=0;h<this.metricsTensors.length;++h){let g;if(this.outputs.length>1&&h<this.outputs.length)g=e[h];else{let x=this.metricsTensors[h][0],y=this.metricsTensors[h][1];g=fe(x(n[y],m[y]))}rr(g),i.push(g)}return d=fe(d),this.calculateLosses().forEach(h=>{d=K(d,h)}),d},l=this.collectedTrainableWeights.map(p=>p.read());return[this.optimizer_.minimize(a,!0,l)].concat(i)}}makeTestFunction(){this.testFunction=t=>L(()=>{let e=[],o,n=t.slice(0,this.inputs.length),s=t.slice(this.inputs.length,this.inputs.length+this.outputs.length),i=[];for(let c=0;c<this.inputs.length;++c)i.push({key:this.inputs[c],value:n[c]});let a=new Jo(i),l=ya(this.outputs,a);for(let c=0;c<this.lossFunctions.length;++c){let u=this.lossFunctions[c],p=fe(u(s[c],l[c]));c===0?o=p:o=K(o,p),e.push(o)}for(let c=0;c<this.metricsTensors.length;++c){let u=this.metricsTensors[c][0],p=this.metricsTensors[c][1],f=fe(u(s[p],l[p]));e.push(f)}return e})}async fit(t,e,o={}){if(this.isTraining)throw new Error("Cannot start training because another fit() call is ongoing.");this.isTraining=!0;let n,s,i,a,l,c,u,p,f;try{let m=o.batchSize==null?32:o.batchSize;Ug(m);let h=await this.standardizeUserData(t,e,o.sampleWeight,o.classWeight,!1,m);n=h[0],s=h[1],f=h[2];let g=!1,x;if(o.validationData!=null&&o.validationData.length>0){if(g=!0,o.validationData.length===2)l=o.validationData[0],c=o.validationData[1];else throw o.validationData.length===3?new dt("validationData including sample weights is not supported yet."):new F(`When passing validation data, it must contain 2 (valX, valY) or 3 (valX, valY, valSampleWeight) items; ${o.validationData} is invalid.`);let _=await this.standardizeUserData(l,c,null,null,!0,m);u=_[0],p=_[1],x=u.concat(p)}else if(o.validationSplit!=null&&o.validationSplit>0&&o.validationSplit<1){g=!0;let D=Math.floor(n[0].shape[0]*(1-o.validationSplit)),_=n[0].shape[0];u=Fc(n,D,_),i=n,n=Fc(n,0,D),p=Fc(s,D,_),a=s,s=Fc(s,0,D),x=u.concat(p)}else o.validationSteps!=null&&(g=!0);let y=n.concat(s).concat(f);this.checkTrainableWeightsConsistency();let w=this.makeTrainFunction(),C=this.getDedupedMetricsNames(),I,S;g?(this.makeTestFunction(),I=this.testFunction,S=C.slice().concat(C.map(D=>"val_"+D))):(I=null,x=[],S=C.slice());let E=Rg(o.callbacks,o.yieldEvery);return await this.fitLoop(w,y,C,m,o.epochs,o.verbose,E,I,x,o.shuffle,S,o.initialEpoch,null,null)}finally{this.isTraining=!1,co(n,t),co(s,e),co(i,t),co(a,e),co(u,l),co(p,c),f!=null&&Ct(f)}}async fitLoop(t,e,o,n,s,i,a,l,c,u,p,f,m,d){n==null&&(n=32),s==null&&(s=1),u==null&&(u=!0),f==null&&(f=0);let h=!1;if(l!=null&&c!=null&&(h=!0),d!=null&&(h=!0,m==null))throw new F("Can only use `validationSteps` when doing step-wise training, i.e., `stepsPerEpoch` must be set.");let g=this.checkNumSamples(e,n,m,"steps_per_epoch"),x;g!=null&&(x=cr(0,g)),i==null&&(i=1);let{callbackList:y,history:w}=Dg(a,i,s,f,g,m,n,h,p);y.setModel(this),this.history=w,await y.onTrainBegin(),this.stopTraining_=!1;for(let C=f;C<s;++C){await y.onEpochBegin(C);let I={};if(m!=null)throw new dt("stepsPerEpoch mode is not implemented yet.");{if(u==="batch")throw new dt("batch shuffling is not implemneted yet");u&&b.shuffle(x);let S=Ie(x),E=Kg(g,n);for(let A=0;A<E.length;++A){let D={};if(await y.onBatchBegin(A,D),L(()=>{let _=E[A][0],P=E[A][1],z=Pn(S,_,P-_);D.batch=A,D.size=P-_;let B=Hg(e,z),G=t(B);for(let V=0;V<o.length;++V){let H=o[V],j=G[V];D[H]=j,rr(j)}if(A===E.length-1&&h){let V=this.testLoop(l,c,n);for(let H=0;H<o.length;++H){let j=o[H],U=V[H];rr(U),I["val_"+j]=U}}}),await y.onBatchEnd(A,D),Ng(D),this.stopTraining_)break}S.dispose()}if(await y.onEpochEnd(C,I),this.stopTraining_)break}return await y.onTrainEnd(),await this.history.syncData(),this.history}async fitDataset(t,e){return $D(this,t,e)}async trainOnBatch(t,e){let o=await this.standardizeUserData(t,e),n=o[0],s=o[1],a=this.makeTrainFunction()(n.concat(s)),l=[];for(let c of a){let u=await c.data();l.push(u[0])}return Ct(a),co(o[0],t),co(o[1],e),Fe(l)}getNamedWeights(t){let e=[],o=t!=null&&t.trainableOnly,n=o?this.trainableWeights:this.weights,s=this.getWeights(o);for(let i=0;i<n.length;++i)o&&!n[i].trainable||e.push({name:n[i].originalName,tensor:s[i]});return e}set stopTraining(t){this.stopTraining_=t}get stopTraining(){return this.stopTraining_}get optimizer(){return this.optimizer_}set optimizer(t){this.optimizer_!==t&&(this.optimizer_=t,this.isOptimizerOwned=!1)}dispose(){let t=super.dispose();if(t.refCountAfterDispose===0&&this.optimizer!=null&&this.isOptimizerOwned){let e=iu().numTensors;this.optimizer_.dispose(),t.numDisposedVariables+=e-iu().numTensors}return t}getLossIdentifiers(){let t;if(typeof this.loss=="string")t=so(this.loss);else if(Array.isArray(this.loss)){for(let e of this.loss)if(typeof e!="string")throw new Error("Serialization of non-string loss is not supported.");t=this.loss.map(e=>so(e))}else{let e=Object.keys(this.loss);t={};let o=this.loss;for(let n of e)if(typeof o[n]=="string")t[n]=so(o[n]);else throw new Error("Serialization of non-string loss is not supported.")}return t}getMetricIdentifiers(){if(typeof this.metrics=="string"||typeof this.metrics=="function")return[so(Ip(this.metrics))];if(Array.isArray(this.metrics))return this.metrics.map(t=>so(Ip(t)));{let t={};for(let e in this.metrics)t[e]=so(Ip(this.metrics[e]));return t}}getTrainingConfig(){return{loss:this.getLossIdentifiers(),metrics:this.getMetricIdentifiers(),optimizer_config:{class_name:this.optimizer.getClassName(),config:this.optimizer.getConfig()}}}loadTrainingConfig(t){if(t.weighted_metrics!=null)throw new Error("Loading weight_metrics is not supported yet.");if(t.loss_weights!=null)throw new Error("Loading loss_weights is not supported yet.");if(t.sample_weight_mode!=null)throw new Error("Loading sample_weight_mode is not supported yet.");let e=Dc(t.optimizer_config),o=br(e),n;if(typeof t.loss=="string")n=Ln(t.loss);else if(Array.isArray(t.loss))n=t.loss.map(i=>Ln(i));else if(t.loss!=null){n={};for(let i in t.loss)n[i]=Ln(t.loss[i])}let s;if(Array.isArray(t.metrics))s=t.metrics.map(i=>Ln(i));else if(t.metrics!=null){s={};for(let i in t.metrics)s[i]=Ln(t.metrics[i])}this.compile({loss:n,metrics:s,optimizer:o})}async save(t,e){if(typeof t=="string"){let c=bo.getSaveHandlers(t);if(c.length===0)throw new F(`Cannot find any save handlers for URL '${t}'`);if(c.length>1)throw new F(`Found more than one (${c.length}) save handlers for URL '${t}'`);t=c[0]}if(t.save==null)throw new F("LayersModel.save() cannot proceed because the IOHandler provided does not have the `save` attribute defined.");let o=await bo.encodeWeights(this.getNamedWeights(e)),a={modelTopology:this.toJSON(null,!1),format:AK,generatedBy:`TensorFlow.js tfjs-layers v${vp}`,convertedBy:null};if((e==null?!1:e.includeOptimizer)&&this.optimizer!=null){a.trainingConfig=this.getTrainingConfig();let c="optimizer",{data:u,specs:p}=await bo.encodeWeights(await this.optimizer.getWeights(),c);o.specs.push(...p),o.data=bo.concatenateArrayBuffers([o.data,u])}return this.userDefinedMetadata!=null&&(YC(this.userDefinedMetadata,this.name,!0),a.userDefinedMetadata=this.userDefinedMetadata),a.weightData=o.data,a.weightSpecs=o.specs,t.save(a)}setUserDefinedMetadata(t){YC(t,this.name),this.userDefinedMetadata=t}getUserDefinedMetadata(){return this.userDefinedMetadata}};uo.className="Model";W.registerClass(uo);var qg=class extends uo{};qg.className="Functional";W.registerClass(qg);async function jg(r,t){if(t==null&&(t={}),typeof r=="string"){let e=bo.getLoadHandlers(r,t);if(e.length===0)e.push(bo.browserHTTPRequest(r,t));else if(e.length>1)throw new F(`Found more than one (${e.length}) load handlers for URL '${r}'`);r=e[0]}return RK(r,void 0,t)}async function RK(r,t,e){if(e==null&&(e={}),r.load==null)throw new F("Cannot proceed with model loading because the IOHandler provided does not have the `load` method implemented.");let o=await r.load(),n=o.modelTopology;n.model_config!=null&&(n=n.model_config);let s=e.strict==null?!0:e.strict,i=o.weightData!=null&&o.weightSpecs!=null&&s,a=br(Dc(n),t,i),l=o.trainingConfig;if(l!=null&&a.loadTrainingConfig(l),o.userDefinedMetadata!=null&&a.setUserDefinedMetadata(o.userDefinedMetadata),o.weightData!=null){if(o.weightSpecs==null)throw new F("LayersModel artifacts contains weight data, but not weight specs. Therefore loading of weights cannot proceed.");let{modelWeights:c,optimizerWeights:u}=DK(o.weightData,o.weightSpecs);a.loadWeights(c,s),a.optimizer!=null&&u.length>0&&await a.optimizer.setWeights(u),Ct(c),Ct(u.map(p=>p.tensor))}return a}function DK(r,t){let e=bo.decodeWeights(r,t),o={},n=[];return t.forEach(s=>{s.group==="optimizer"?n.push({name:s.name,tensor:e[s.name]}):o[s.name]=e[s.name]}),{modelWeights:o,optimizerWeights:n}}var _c=class r extends uo{constructor(t){if(super({inputs:[],outputs:[]}),t=t||{},this.trainable=!0,this.built=!1,this.name=t.name!=null?t.name:Zs("sequential_"),t.layers!=null)for(let e of t.layers)this.add(e)}checkShape(t){if(t.inboundNodes[0].outputTensors[0].shape.some(o=>o<0))throw new F(`Negative dimension size caused by adding layer ${t.name} with input shape [${t.inboundNodes[0].inputTensors[0].shape}]`)}add(t){let e=t instanceof r||t instanceof uo,o;if(e){if(o=t,o.outputs.length!==1)throw new F("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");if(o.inputs.length!==1)throw new F("All layers in a Sequential model should have a single input tensor. For multi-input layers, use the functional API.")}if(this.outputs.length===0){if(t.inboundNodes.length===0){if(t.batchInputShape==null)throw new F("The first layer in a Sequential model must get an `inputShape` or `batchInputShape` argument.");let n=zC({batchShape:t.batchInputShape,dtype:t.dtype,name:t.name+"_input"});t.apply(n)}if(e)this.outputs=o.outputs,this.inputs=o.inputs;else{if(t.inboundNodes.length!==1)throw new F(`A layer added to a Sequential model must not already be connected somewhere else. LayersModel received layer ${t.name} which has ${t.inboundNodes.length} pre-existing inbound connections.`);if(t.inboundNodes[0].outputTensors.length!==1)throw new F("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(t),this.outputs=[t.inboundNodes[0].outputTensors[0]],this.inputs=PC(this.outputs[0])}this.inboundNodes=[],new Bn({outboundLayer:this,inboundLayers:[],nodeIndices:[],tensorIndices:[],inputTensors:this.inputs,outputTensors:this.outputs,inputMasks:no(null,this.inputs.length),outputMasks:[null],inputShapes:this.inputs.map(n=>n.shape),outputShapes:this.outputs[0].shape})}else{let n=t.apply(this.outputs[0]);if(Array.isArray(n))throw new TypeError("All layers in a Sequential model should have a single output tensor. For multi-output layers, use the functional API.");this.checkShape(t),this.outputs=[n],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}this.layers.push(t),this.built=!1}pop(){if(this.layers.length===0)throw new TypeError("There are no layers in the model.");if(this.layers.pop(),this.layers.length===0)this.outputs=[],this.inboundNodes=[],this.outboundNodes=[];else{let t=this.layers.length-1;this.layers[t].outboundNodes=[],this.outputs=[this.layers[t].output],this.inboundNodes[0].outputTensors=this.outputs,this.inboundNodes[0].outputShapes=[this.outputs[0].shape]}}call(t,e){return this.model==null&&this.build(),this.model.call(t,e)}build(t){if(St(t),this.inputs.length===0||this.outputs.length===0)throw new TypeError("Sequential model cannot be built: model is empty. Add some layers first.");this.model=new uo({inputs:this.inputs,outputs:this.outputs[0],name:this.name+"_model"}),this.model.trainable=this.trainable,this.supportsMasking=this.model.supportsMasking,this.inputLayers=this.model.inputLayers,this.inputLayersNodeIndices=this.model.inputLayersNodeIndices,this.inputLayersTensorIndices=this.model.inputLayersTensorIndices,this.outputLayers=this.model.outputLayers,this.outputLayersNodeIndices=this.model.outputLayersNodeIndices,this.outputLayersTensorIndices=this.model.outputLayersTensorIndices,this.nodesByDepth=this.model.nodesByDepth,this.containerNodes=this.model.containerNodes,this.outputNames=this.model.outputNames,this.inputNames=this.model.inputNames,this.built=!0}countParams(){return this.built||this.build(),super.countParams()}summary(t,e,o=console.log){this.built||this.build(),super.summary(t,e,o)}setWeights(t){this.model==null&&this.build(),this.model.setWeights(t)}evaluate(t,e,o={}){if(!this.built)throw new ar("The model needs to be compiled before being used.");return this.model.evaluate(t,e,o)}async evaluateDataset(t,e){if(!this.built)throw new ar("The model needs to be compiled before being used.");return this.model.evaluateDataset(t,e)}predict(t,e={}){return this.model==null&&this.build(),this.model.predict(t,e)}predictOnBatch(t){return this.model==null&&this.build(),this.model.predictOnBatch(t)}compile(t){this.build(),this.model.compile(t),this.optimizer_=this.model.optimizer,this.isOptimizerOwned=this.model.isOptimizerOwned,this.loss=this.model.loss,this.metrics=this.model.metrics,this.metricsTensors=this.model.metricsTensors,this.metricsNames=this.model.metricsNames}get optimizer(){return this.model==null?void 0:this.model.optimizer}set optimizer(t){this.model.optimizer=t}async fit(t,e,o={}){if(!this.built)throw new ar("The model needs to be compiled before being used.");return this.model.fit(t,e,o)}async fitDataset(t,e){if(!this.built)throw new ar("The model needs to be compiled before being used.");return this.model.fitDataset(t,e)}async trainOnBatch(t,e){return this.model.trainOnBatch(t,e)}static fromConfig(t,e,o={},n=!1){let s,i={};if(e instanceof Array){if(e[0].className==null||e[0].className==="Merge")throw new F("Legacy serialization format not supported yet.");s=e}else b.assert(e.layers!=null,()=>"When the config data for a Sequential model is not an Array, it must be an Object that contains the 'layers' field."),s=e.layers,delete e.layers,i=e;let a=new t(i);if(!(a instanceof r))throw new dt(`Sequential.fromConfig called on non-Sequential input: ${a}`);for(let l of s){let u=br(l,void 0,n);n&&u.setFastWeightInitDuringBuild(!0),a.add(u)}return a}set stopTraining(t){if(this.model==null)throw new F("Cannot set the stopTraining property of a sequential model before it is compiled.");this.model.stopTraining=t}get stopTraining(){if(this.model==null)throw new F("Cannot get the stopTraining property of a sequential model before it is compiled.");return this.model.stopTraining}getConfig(){let t=[];for(let e of this.layers){let o={};o.className=e.getClassName(),o.config=e.getConfig(),t.push(o)}return{name:this.name,layers:t}}};_c.className="Sequential";W.registerClass(_c);var ze=class extends W.Serializable{getConfig(){return{}}},Xg=class extends ze{apply(t,e=1){return lA(t,e)}};Xg.className="elu";W.registerClass(Xg);var Yg=class extends ze{apply(t){return Vb(t)}};Yg.className="selu";W.registerClass(Yg);var Zg=class extends ze{apply(t){return Xr(t)}};Zg.className="relu";W.registerClass(Zg);var Jg=class extends ze{apply(t){return L(()=>Bs(6,Xr(t)))}};Jg.className="relu6";W.registerClass(Jg);var Qg=class extends ze{apply(t){return t}};Qg.className="linear";W.registerClass(Qg);var tx=class extends ze{apply(t){return zs(t)}};tx.className="sigmoid";W.registerClass(tx);var ex=class extends ze{apply(t){return uA(t)}};ex.className="hardSigmoid";W.registerClass(ex);var rx=class extends ze{apply(t){return Dl(t)}};rx.className="softplus";W.registerClass(rx);var ox=class extends ze{apply(t){return cA(t)}};ox.className="softsign";W.registerClass(ox);var nx=class extends ze{apply(t){return uu(t)}};nx.className="tanh";W.registerClass(nx);var Oc=class extends ze{apply(t,e=-1){return vu(t,e)}};Oc.className="softmax";W.registerClass(Oc);var sx=class extends ze{apply(t,e=-1){return $b(t,e)}};sx.className="logSoftmax";W.registerClass(sx);var ix=class extends ze{apply(t){return L(()=>L(()=>{let e=Math.sqrt(2),o=R(.5,K(1,Ib(et(t,e))));return R(t,o)}))}};ix.className="gelu";W.registerClass(ix);var ax=class extends ze{apply(t){return L(()=>R(.5,R(t,K(1,uu(R(Zt(et(2,Math.PI)),K(t,R(.044715,Dr(t,3)))))))))}};ax.className="gelu_new";W.registerClass(ax);var lx=class extends ze{apply(t){return L(()=>R(t,uu(Dl(t))))}};lx.className="mish";W.registerClass(lx);var cx=class extends ze{apply(t,e=1){return L(()=>R(zs(R(t,e)),t))}};cx.className="swish";W.registerClass(cx);function To(r){return r.getClassName()}function QC(r,t={}){return Xo(r,W.SerializationMap.getMap().classNameMap,t,"activation")}function No(r){if(r==null){let t={};return t.className="linear",t.config={},QC(t)}if(typeof r=="string"){let t={};return t.className=r,t.config={},QC(t)}else return r instanceof ze?r:QC(r)}function FK(r){if(r!=null&&typeof r!="object")throw new Error(`Argument to L1L2 regularizer's constructor is expected to be an object, but received: ${r}`)}var ux=class extends W.Serializable{},Sp=class extends ux{constructor(t){super(),FK(t),this.l1=t==null||t.l1==null?.01:t.l1,this.l2=t==null||t.l2==null?.01:t.l2,this.hasL1=this.l1!==0,this.hasL2=this.l2!==0}apply(t){return L(()=>{let e=Qt([1]);return this.hasL1&&(e=K(e,nt(R(this.l1,Te(t))))),this.hasL2&&(e=K(e,nt(R(this.l2,xa(t))))),M(e,[])})}getConfig(){return{l1:this.l1,l2:this.l2}}static fromConfig(t,e){return new t({l1:e.l1,l2:e.l2})}};Sp.className="L1L2";W.registerClass(Sp);var _D={l1l2:"L1L2"};function Pt(r){return xc(r)}function OD(r,t={}){return Xo(r,W.SerializationMap.getMap().classNameMap,t,"regularizer")}function Kt(r){if(r==null)return null;if(typeof r=="string"){let e={className:r in _D?_D[r]:r,config:{}};return OD(e)}else return r instanceof ux?r:OD(r)}var kp=class extends ht{constructor(t){super(t??{}),this.supportsMasking=!0,t!=null&&(this.maxValue=t.maxValue)}call(t,e){t=ft(t);let o=Xr(t);return this.maxValue!=null&&(o=Ye(o,0,this.maxValue)),o}computeOutputShape(t){return t}getConfig(){let t={maxValue:this.maxValue},e=super.getConfig();return Object.assign(t,e),t}};kp.className="ReLU";W.registerClass(kp);var Tp=class extends ht{constructor(t){super(t??{}),this.DEFAULT_ALPHA=.3,t==null&&(t={}),this.alpha=t.alpha==null?this.DEFAULT_ALPHA:t.alpha}call(t,e){let o=ft(t);return gu(o,this.alpha)}computeOutputShape(t){return t}getConfig(){let t={alpha:this.alpha},e=super.getConfig();return Object.assign(t,e),t}};Tp.className="LeakyReLU";W.registerClass(Tp);var Np=class extends ht{constructor(t){if(super(t??{}),this.DEFAULT_ALPHA_INITIALIZER="zeros",t==null&&(t={}),this.supportsMasking=!0,this.alphaInitializer=Gt(t.alphaInitializer||this.DEFAULT_ALPHA_INITIALIZER),this.alphaRegularizer=Kt(t.alphaRegularizer),this.alphaConstraint=le(t.alphaConstraint),t.sharedAxes==null)this.sharedAxes=null;else if(Array.isArray(t.sharedAxes))this.sharedAxes=t.sharedAxes;else if(typeof t.sharedAxes=="number")this.sharedAxes=[t.sharedAxes];else throw new F(`Expected sharedAxes to be a number or an array of numbers, but got ${t.sharedAxes}`)}build(t){t=St(t);let e=t.slice(1);if(this.sharedAxes!=null)for(let n of this.sharedAxes)e[n-1]=1;this.alpha=this.addWeight("alpha",e,"float32",this.alphaInitializer,this.alphaRegularizer,!0,this.alphaConstraint);let o={};if(this.sharedAxes!=null)for(let n=1;n<t.length;++n)o[n]=t[n];this.inputSpec=[new Ht({ndim:t.length,axes:o})],this.built=!0}call(t,e){return t=ft(t),Cu(t,this.alpha.read())}getConfig(){let t={alphaInitializer:Xt(this.alphaInitializer),alphaRegularizer:Pt(this.alphaRegularizer),alphaConstraint:ae(this.alphaConstraint),sharedAxes:this.sharedAxes},e=super.getConfig();return Object.assign(t,e),t}};Np.className="PReLU";W.registerClass(Np);var Ep=class extends ht{constructor(t){if(super(t??{}),this.DEFAULT_ALPHA=1,t==null&&(t={}),t.alpha!=null&&t.alpha!==this.DEFAULT_ALPHA)throw new dt(`Non-default alpha value (${t.alpha}) is not supported by the ELU layer yet.`);this.alpha=t.alpha==null?this.DEFAULT_ALPHA:t.alpha}call(t,e){let o=ft(t);return qi(o)}computeOutputShape(t){return t}getConfig(){let t={alpha:this.alpha},e=super.getConfig();return Object.assign(t,e),t}};Ep.className="ELU";W.registerClass(Ep);var $p=class extends ht{constructor(t){super(t??{}),this.DEFAULT_THETA=1,t==null&&(t={}),this.theta=t.theta==null?this.DEFAULT_THETA:t.theta}call(t,e){let o=ft(t);return R(o,X(be(o,this.theta),"float32"))}computeOutputShape(t){return t}getConfig(){let t={theta:this.theta},e=super.getConfig();return Object.assign(t,e),t}};$p.className="ThresholdedReLU";W.registerClass($p);var Ap=class extends ht{constructor(t){super(t??{}),this.DEFAULT_AXIS=1,t==null&&(t={}),this.softmax=new Oc().apply,this.axis=t.axis==null?this.DEFAULT_AXIS:t.axis}call(t,e){return L(()=>{let o=ft(t),n=e.mask;if(n!=null){let s=R(at(nr(o.shape),X(n,o.dtype)),bt(-1e9));o=K(o,s)}return this.axis instanceof Array?this.axis.length>1?Ge(at(o,Ab(o,this.axis,!0))):this.softmax(o,this.axis[0]):this.softmax(o,this.axis)})}computeOutputShape(t){return t}getConfig(){let t={axis:this.axis},e=super.getConfig();return Object.assign(t,e),t}};Ap.className="Softmax";W.registerClass(Ap);function ti(r,t,e){if(typeof r=="number")return no(r,t);if(r.length!==t)throw new F(`The ${e} argument must be an integer or tuple of ${t} integers. Received: ${r.length} elements.`);for(let o=0;o<t;++o){let n=r[o];if(!nA(n))throw new F(`The ${e} argument must be an integer or tuple of ${t} integers. Received: ${JSON.stringify(r)} including a non-integer number ${n}`)}return r}function yr(r,t,e,o,n=1){if(r==null)return r;let s=t+(t-1)*(n-1),i;return e==="same"?i=r:i=r-s+1,Math.floor((i+o-1)/o)}function Eo(r,t,e,o){if(r==null)return null;if(o==="valid")r=r*t+ko([e-t,0]);else if(o==="same")r=r*t;else throw new F(`Unsupport padding mode: ${o}.`);return r}function Pp(r,t){return L(()=>(ee(t),t==="channelsFirst"?Tt(r,[0,2,3,1]):r))}function t0(r,t){return L(()=>(ee(t),t==="channelsFirst"?Tt(r,[0,2,3,4,1]):r))}function OK(r,t,e,o=1,n="valid",s,i=1){return L(()=>{if(s==null&&(s=ur()),ee(s),r.shape.length!==3)throw new F(`The input of a conv1dWithBias operation should be 3, but is ${r.shape.length} instead.`);if(t.shape.length!==3)throw new F(`The kernel for a conv1dWithBias operation should be 3, but is ${t.shape.length} instead`);if(e!=null&&e.shape.length!==1)throw new F(`The bias for a conv1dWithBias operation should be 1, but is ${e.shape.length} instead`);if(s==="channelsFirst"&&(r=Tt(r,[0,2,1])),n==="causal")throw new dt("The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.");let a=xb(r,t,o,n==="same"?"same":"valid","NWC",i);return e!=null&&(a=pr(a,e)),a})}function MD(r,t,e,o=[1,1],n="valid",s,i,a=null){return L(()=>{if(s==null&&(s=ur()),ee(s),r.rank!==3&&r.rank!==4)throw new F(`conv2dWithBiasActivation expects input to be of rank 3 or 4, but received ${r.rank}.`);if(t.rank!==3&&t.rank!==4)throw new F(`conv2dWithBiasActivation expects kernel to be of rank 3 or 4, but received ${r.rank}.`);let l=Pp(r,s);if(n==="causal")throw new dt("The support for CAUSAL padding mode in conv1dWithBias is not implemented yet.");return l=ta.conv2d({x:l,filter:t,strides:o,pad:n==="same"?"same":"valid",dilations:i,dataFormat:"NHWC",bias:e,activation:a}),s==="channelsFirst"&&(l=Tt(l,[0,3,1,2])),l})}function MK(r,t,e,o=[1,1,1],n="valid",s,i){return L(()=>{if(s==null&&(s=ur()),ee(s),r.rank!==4&&r.rank!==5)throw new F(`conv3dWithBias expects input to be of rank 4 or 5, but received ${r.rank}.`);if(t.rank!==4&&t.rank!==5)throw new F(`conv3dWithBias expects kernel to be of rank 4 or 5, but received ${r.rank}.`);let a=t0(r,s);if(n==="causal")throw new dt("The support for CAUSAL padding mode in conv3dWithBias is not implemented yet.");return a=yb(a,t,o,n==="same"?"same":"valid","NDHWC",i),e!=null&&(a=pr(a,e)),s==="channelsFirst"&&(a=Tt(a,[0,4,1,2,3])),a})}var Rp=class r extends ht{constructor(t,e){if(super(e),this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",r.verifyArgs(e),this.rank=t,ge(this.rank,"rank"),this.rank!==1&&this.rank!==2&&this.rank!==3)throw new dt(`Convolution layer for rank other than 1, 2, or 3 (${this.rank}) is not implemented yet.`);if(this.kernelSize=ti(e.kernelSize,t,"kernelSize"),this.strides=ti(e.strides==null?1:e.strides,t,"strides"),this.padding=e.padding==null?"valid":e.padding,lr(this.padding),this.dataFormat=e.dataFormat==null?"channelsLast":e.dataFormat,ee(this.dataFormat),this.activation=No(e.activation),this.useBias=e.useBias==null?!0:e.useBias,this.biasInitializer=Gt(e.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.biasConstraint=le(e.biasConstraint),this.biasRegularizer=Kt(e.biasRegularizer),this.activityRegularizer=Kt(e.activityRegularizer),this.dilationRate=ti(e.dilationRate==null?1:e.dilationRate,t,"dilationRate"),this.rank===1&&Array.isArray(this.dilationRate)&&this.dilationRate.length!==1)throw new F(`dilationRate must be a number or an array of a single number for 1D convolution, but received ${JSON.stringify(this.dilationRate)}`);if(this.rank===2){if(typeof this.dilationRate=="number")this.dilationRate=[this.dilationRate,this.dilationRate];else if(this.dilationRate.length!==2)throw new F(`dilationRate must be a number or array of two numbers for 2D convolution, but received ${JSON.stringify(this.dilationRate)}`)}else if(this.rank===3){if(typeof this.dilationRate=="number")this.dilationRate=[this.dilationRate,this.dilationRate,this.dilationRate];else if(this.dilationRate.length!==3)throw new F(`dilationRate must be a number or array of three numbers for 3D convolution, but received ${JSON.stringify(this.dilationRate)}`)}}static verifyArgs(t){if(Lr("kernelSize"in t,"required key 'kernelSize' not in config"),typeof t.kernelSize!="number"&&!fg(t.kernelSize,"number",1,3))throw new F(`BaseConv expects config.kernelSize to be number or number[] with length 1, 2, or 3, but received ${JSON.stringify(t.kernelSize)}.`)}getConfig(){let t={kernelSize:this.kernelSize,strides:this.strides,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,activation:To(this.activation),useBias:this.useBias,biasInitializer:Xt(this.biasInitializer),biasRegularizer:Pt(this.biasRegularizer),activityRegularizer:Pt(this.activityRegularizer),biasConstraint:ae(this.biasConstraint)},e=super.getConfig();return Object.assign(t,e),t}},Mc=class r extends Rp{constructor(t,e){super(t,e),this.kernel=null,r.verifyArgs(e),this.filters=e.filters,ge(this.filters,"filters"),this.kernelInitializer=Gt(e.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.kernelConstraint=le(e.kernelConstraint),this.kernelRegularizer=Kt(e.kernelRegularizer)}build(t){t=St(t);let e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null)throw new F(`The channel dimension of the input should be defined. Found ${t[e]}`);let o=t[e],n=this.kernelSize.concat([o,this.filters]);this.kernel=this.addWeight("kernel",n,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[{ndim:this.rank+2,axes:{[e]:o}}],this.built=!0}call(t,e){return L(()=>{t=ft(t);let o,n=this.bias==null?null:this.bias.read(),s=mg(this.activation.getClassName());if(s!=null&&this.rank===2)o=MD(t,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate,s);else{if(this.rank===1)o=OK(t,this.kernel.read(),n,this.strides[0],this.padding,this.dataFormat,this.dilationRate[0]);else if(this.rank===2)o=MD(t,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate);else if(this.rank===3)o=MK(t,this.kernel.read(),n,this.strides,this.padding,this.dataFormat,this.dilationRate);else throw new dt("convolutions greater than 3D are not implemented yet.");this.activation!=null&&(o=this.activation.apply(o))}return o})}computeOutputShape(t){t=St(t);let e=[],o=this.dataFormat==="channelsLast"?t.slice(1,t.length-1):t.slice(2);for(let s=0;s<o.length;++s){let i=yr(o[s],this.kernelSize[s],this.padding,this.strides[s],typeof this.dilationRate=="number"?this.dilationRate:this.dilationRate[s]);e.push(i)}let n=[t[0]];return this.dataFormat==="channelsLast"?(n=n.concat(e),n.push(this.filters)):(n.push(this.filters),n=n.concat(e)),n}getConfig(){let t={filters:this.filters,kernelInitializer:Xt(this.kernelInitializer),kernelRegularizer:Pt(this.kernelRegularizer),kernelConstraint:ae(this.kernelConstraint)},e=super.getConfig();return Object.assign(t,e),t}static verifyArgs(t){if(!("filters"in t)||typeof t.filters!="number"||t.filters<1)throw new F(`Convolution layer expected config.filters to be a 'number' > 0 but got ${JSON.stringify(t.filters)}`)}},Lc=class r extends Mc{constructor(t){super(2,t),r.verifyArgs(t)}getConfig(){let t=super.getConfig();return delete t.rank,t}static verifyArgs(t){if(typeof t.kernelSize!="number"&&!fg(t.kernelSize,"number",1,2))throw new F(`Conv2D expects config.kernelSize to be number or number[] with length 1 or 2, but received ${JSON.stringify(t.kernelSize)}.`)}};Lc.className="Conv2D";W.registerClass(Lc);var Pc=class r extends Mc{constructor(t){super(3,t),r.verifyArgs(t)}getConfig(){let t=super.getConfig();return delete t.rank,t}static verifyArgs(t){if(typeof t.kernelSize!="number"&&!(Array.isArray(t.kernelSize)&&(t.kernelSize.length===1||t.kernelSize.length===3)))throw new F(`Conv3D expects config.kernelSize to be number or [number, number, number], but received ${JSON.stringify(t.kernelSize)}.`)}};Pc.className="Conv3D";W.registerClass(Pc);var Dp=class extends Lc{constructor(t){if(super(t),this.inputSpec=[new Ht({ndim:4})],this.padding!=="same"&&this.padding!=="valid")throw new F(`Conv2DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(t){if(t=St(t),t.length!==4)throw new F("Input should have rank 4; Received input shape: "+JSON.stringify(t));let e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null)throw new F("The channel dimension of the inputs should be defined. Found `None`.");let o=t[e],n=this.kernelSize.concat([this.filters,o]);this.kernel=this.addWeight("kernel",n,"float32",this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new Ht({ndim:4,axes:{[e]:o}})],this.built=!0}call(t,e){return L(()=>{let o=ft(t);if(o.shape.length!==4)throw new F(`Conv2DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${o.shape.length}`);let n=o.shape,s=n[0],i,a;this.dataFormat==="channelsFirst"?(i=2,a=3):(i=1,a=2);let l=n[i],c=n[a],u=this.kernelSize[0],p=this.kernelSize[1],f=this.strides[0],m=this.strides[1],d=Eo(l,f,u,this.padding),h=Eo(c,m,p,this.padding),g=[s,d,h,this.filters];this.dataFormat!=="channelsLast"&&(o=Tt(o,[0,2,3,1]));let x=bb(o,this.kernel.read(),g,this.strides,this.padding);return this.dataFormat!=="channelsLast"&&(x=Tt(x,[0,3,1,2])),this.bias!=null&&(x=pr(x,this.bias.read(),this.dataFormat)),this.activation!=null&&(x=this.activation.apply(x)),x})}computeOutputShape(t){t=St(t);let e=t.slice(),o,n,s;this.dataFormat==="channelsFirst"?(o=1,n=2,s=3):(o=3,n=1,s=2);let i=this.kernelSize[0],a=this.kernelSize[1],l=this.strides[0],c=this.strides[1];return e[o]=this.filters,e[n]=Eo(e[n],l,i,this.padding),e[s]=Eo(e[s],c,a,this.padding),e}getConfig(){let t=super.getConfig();return delete t.dilationRate,t}};Dp.className="Conv2DTranspose";W.registerClass(Dp);var Fp=class extends Pc{constructor(t){if(super(t),this.inputSpec=[new Ht({ndim:5})],this.padding!=="same"&&this.padding!=="valid")throw new F(`Conv3DTranspose currently supports only padding modes 'same' and 'valid', but received padding mode ${this.padding}`)}build(t){if(t=St(t),t.length!==5)throw new F("Input should have rank 5; Received input shape: "+JSON.stringify(t));let e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null)throw new F("The channel dimension of the inputs should be defined. Found `None`.");let o=t[e],n=this.kernelSize.concat([this.filters,o]);this.kernel=this.addWeight("kernel",n,"float32",this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint)),this.inputSpec=[new Ht({ndim:5,axes:{[e]:o}})],this.built=!0}call(t,e){return L(()=>{let o=ft(t);if(o.shape.length!==5)throw new F(`Conv3DTranspose.call() expects input tensor to be rank-4, but received a tensor of rank-${o.shape.length}`);let n=o.shape,s=n[0],i,a,l;this.dataFormat==="channelsFirst"?(l=2,i=3,a=4):(l=1,i=2,a=3);let c=n[l],u=n[i],p=n[a],f=this.kernelSize[0],m=this.kernelSize[1],d=this.kernelSize[2],h=this.strides[0],g=this.strides[1],x=this.strides[2],y=Eo(c,h,f,this.padding),w=Eo(u,g,m,this.padding),C=Eo(p,x,d,this.padding),I=[s,y,w,C,this.filters];this.dataFormat!=="channelsLast"&&(o=Tt(o,[0,2,3,4,1]));let S=Cb(o,this.kernel.read(),I,this.strides,this.padding);return this.dataFormat!=="channelsLast"&&(S=Tt(S,[0,4,1,2,3])),this.bias!==null&&(S=pr(S,this.bias.read(),this.dataFormat)),this.activation!==null&&(S=this.activation.apply(S)),S})}computeOutputShape(t){t=St(t);let e=t.slice(),o,n,s,i;this.dataFormat==="channelsFirst"?(o=1,n=2,s=3,i=4):(o=4,n=1,s=2,i=3);let a=this.kernelSize[0],l=this.kernelSize[1],c=this.kernelSize[2],u=this.strides[0],p=this.strides[1],f=this.strides[2];return e[o]=this.filters,e[n]=Eo(e[n],u,a,this.padding),e[s]=Eo(e[s],p,l,this.padding),e[i]=Eo(e[i],f,c,this.padding),e}getConfig(){let t=super.getConfig();return delete t.dilationRate,t}};Fp.className="Conv3DTranspose";W.registerClass(Fp);var px=class extends Mc{constructor(t,e){if(super(t,e),this.DEFAULT_DEPTHWISE_INITIALIZER="glorotUniform",this.DEFAULT_POINTWISE_INITIALIZER="glorotUniform",this.depthwiseKernel=null,this.pointwiseKernel=null,e.filters==null)throw new F("The `filters` configuration field is required by SeparableConv, but is unspecified.");if(e.kernelInitializer!=null||e.kernelRegularizer!=null||e.kernelConstraint!=null)throw new F("Fields kernelInitializer, kernelRegularizer and kernelConstraint are invalid for SeparableConv2D. Use depthwiseInitializer, depthwiseRegularizer, depthwiseConstraint, pointwiseInitializer, pointwiseRegularizer and pointwiseConstraint instead.");if(e.padding!=null&&e.padding!=="same"&&e.padding!=="valid")throw new F(`SeparableConv${this.rank}D supports only padding modes: 'same' and 'valid', but received ${JSON.stringify(e.padding)}`);this.depthMultiplier=e.depthMultiplier==null?1:e.depthMultiplier,this.depthwiseInitializer=Gt(e.depthwiseInitializer||this.DEFAULT_DEPTHWISE_INITIALIZER),this.depthwiseRegularizer=Kt(e.depthwiseRegularizer),this.depthwiseConstraint=le(e.depthwiseConstraint),this.pointwiseInitializer=Gt(e.depthwiseInitializer||this.DEFAULT_POINTWISE_INITIALIZER),this.pointwiseRegularizer=Kt(e.pointwiseRegularizer),this.pointwiseConstraint=le(e.pointwiseConstraint)}build(t){if(t=St(t),t.length<this.rank+2)throw new F(`Inputs to SeparableConv${this.rank}D should have rank ${this.rank+2}, but received input shape: ${JSON.stringify(t)}`);let e=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[e]==null||t[e]<0)throw new F(`The channel dimension of the inputs should be defined, but found ${JSON.stringify(t[e])}`);let o=t[e],n=this.kernelSize.concat([o,this.depthMultiplier]),s=[];for(let a=0;a<this.rank;++a)s.push(1);s.push(o*this.depthMultiplier,this.filters);let i=!0;this.depthwiseKernel=this.addWeight("depthwise_kernel",n,"float32",this.depthwiseInitializer,this.depthwiseRegularizer,i,this.depthwiseConstraint),this.pointwiseKernel=this.addWeight("pointwise_kernel",s,"float32",this.pointwiseInitializer,this.pointwiseRegularizer,i,this.pointwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[this.filters],"float32",this.biasInitializer,this.biasRegularizer,i,this.biasConstraint):this.bias=null,this.inputSpec=[new Ht({ndim:this.rank+2,axes:{[e]:o}})],this.built=!0}call(t,e){return L(()=>{t=ft(t);let o;if(this.rank===1)throw new dt("1D separable convolution is not implemented yet.");return this.rank===2&&(this.dataFormat==="channelsFirst"&&(t=Tt(t,[0,2,3,1])),o=Gb(t,this.depthwiseKernel.read(),this.pointwiseKernel.read(),this.strides,this.padding,this.dilationRate,"NHWC")),this.useBias&&(o=pr(o,this.bias.read(),this.dataFormat)),this.activation!=null&&(o=this.activation.apply(o)),this.dataFormat==="channelsFirst"&&(o=Tt(o,[0,3,1,2])),o})}getConfig(){let t=super.getConfig();return delete t.rank,delete t.kernelInitializer,delete t.kernelRegularizer,delete t.kernelConstraint,t.depthwiseInitializer=Xt(this.depthwiseInitializer),t.pointwiseInitializer=Xt(this.pointwiseInitializer),t.depthwiseRegularizer=Pt(this.depthwiseRegularizer),t.pointwiseRegularizer=Pt(this.pointwiseRegularizer),t.depthwiseConstraint=ae(this.depthwiseConstraint),t.pointwiseConstraint=ae(this.pointwiseConstraint),t}};px.className="SeparableConv";var _p=class extends px{constructor(t){super(2,t)}};_p.className="SeparableConv2D";W.registerClass(_p);var Op=class r extends Mc{constructor(t){super(1,t),r.verifyArgs(t),this.inputSpec=[{ndim:3}]}getConfig(){let t=super.getConfig();return delete t.rank,delete t.dataFormat,t}static verifyArgs(t){if(typeof t.kernelSize!="number"&&!fg(t.kernelSize,"number",1,1))throw new F(`Conv1D expects config.kernelSize to be number or number[] with length 1, but received ${JSON.stringify(t.kernelSize)}.`)}};Op.className="Conv1D";W.registerClass(Op);var Mp=class extends ht{constructor(t){super(t),typeof t.cropping=="number"?this.cropping=[[t.cropping,t.cropping],[t.cropping,t.cropping]]:typeof t.cropping[0]=="number"?this.cropping=[[t.cropping[0],t.cropping[0]],[t.cropping[1],t.cropping[1]]]:this.cropping=t.cropping,this.dataFormat=t.dataFormat===void 0?"channelsLast":t.dataFormat,this.inputSpec=[{ndim:4}]}computeOutputShape(t){return this.dataFormat==="channelsFirst"?[t[0],t[1],t[2]-this.cropping[0][0]-this.cropping[0][1],t[3]-this.cropping[1][0]-this.cropping[1][1]]:[t[0],t[1]-this.cropping[0][0]-this.cropping[0][1],t[2]-this.cropping[1][0]-this.cropping[1][1],t[3]]}call(t,e){return L(()=>{if(t=ft(t),this.dataFormat==="channelsLast"){let o=op(t,this.cropping[0][0],t.shape[1]-this.cropping[0][0]-this.cropping[0][1],2);return op(o,this.cropping[1][0],t.shape[2]-this.cropping[1][1]-this.cropping[1][0],3)}else{let o=op(t,this.cropping[0][0],t.shape[2]-this.cropping[0][0]-this.cropping[0][1],3);return op(o,this.cropping[1][0],t.shape[3]-this.cropping[1][1]-this.cropping[1][0],4)}})}getConfig(){let t={cropping:this.cropping,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}};Mp.className="Cropping2D";W.registerClass(Mp);var Lp=class extends ht{constructor(t){super(t),this.DEFAULT_SIZE=[2,2],this.inputSpec=[{ndim:4}],this.size=t.size==null?this.DEFAULT_SIZE:t.size,this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,ee(this.dataFormat),this.interpolation=t.interpolation==null?"nearest":t.interpolation,rA(this.interpolation)}computeOutputShape(t){if(this.dataFormat==="channelsFirst"){let e=t[2]==null?null:this.size[0]*t[2],o=t[3]==null?null:this.size[1]*t[3];return[t[0],t[1],e,o]}else{let e=t[1]==null?null:this.size[0]*t[1],o=t[2]==null?null:this.size[1]*t[2];return[t[0],e,o,t[3]]}}call(t,e){return L(()=>{let o=ft(t),n=o.shape;if(this.dataFormat==="channelsFirst"){o=Tt(o,[0,2,3,1]);let s=this.size[0]*n[2],i=this.size[1]*n[3],a=this.interpolation==="nearest"?_r.resizeNearestNeighbor(o,[s,i]):_r.resizeBilinear(o,[s,i]);return Tt(a,[0,3,1,2])}else{let s=this.size[0]*n[1],i=this.size[1]*n[2];return this.interpolation==="nearest"?_r.resizeNearestNeighbor(o,[s,i]):_r.resizeBilinear(o,[s,i])}})}getConfig(){let t={size:this.size,dataFormat:this.dataFormat,interpolation:this.interpolation},e=super.getConfig();return Object.assign(t,e),t}};Lp.className="UpSampling2D";W.registerClass(Lp);function LK(r,t,e=[1,1],o="valid",n,s){return L(()=>{n==null&&(n=ur()),ee(n);let i=Pp(r,n);if(r.rank!==4)throw new F(`Input for depthwiseConv2d is required to be 4-D, but is instead ${r.rank}-D`);if(t.rank!==4)throw new F(`depthwiseKernel is required to be 4-D, but is instead ${t.rank}-D`);return i=Hi(i,t,e,o==="same"?"same":"valid","NHWC",s),n==="channelsFirst"&&(i=Tt(i,[0,3,1,2])),i})}var zp=class extends Rp{constructor(t){super(2,t),this.depthwiseKernel=null,this.depthMultiplier=t.depthMultiplier==null?1:t.depthMultiplier,this.depthwiseInitializer=Gt(t.depthwiseInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.depthwiseConstraint=le(t.depthwiseConstraint),this.depthwiseRegularizer=Kt(t.depthwiseRegularizer)}build(t){if(t=St(t),t.length<4)throw new F(`Inputs to DepthwiseConv2D should have rank 4. Received input shape: ${JSON.stringify(t)}.`);let e=this.dataFormat==="channelsFirst"?1:3;if(t[e]==null||t[e]<0)throw new F(`The channel dimension of the inputs to DepthwiseConv2D should be defined, but is not (${t[e]}).`);let o=t[e],n=[this.kernelSize[0],this.kernelSize[1],o,this.depthMultiplier];this.depthwiseKernel=this.addWeight("depthwise_kernel",n,null,this.depthwiseInitializer,this.depthwiseRegularizer,!0,this.depthwiseConstraint),this.useBias?this.bias=this.addWeight("bias",[o*this.depthMultiplier],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(t,e){return L(()=>{t=ft(t);let o=LK(t,this.depthwiseKernel.read(),this.strides,this.padding,this.dataFormat,null);return this.useBias&&(o=pr(o,this.bias.read(),this.dataFormat)),this.activation!=null&&(o=this.activation.apply(o)),o})}computeOutputShape(t){t=St(t);let e=this.dataFormat==="channelsFirst"?t[2]:t[1],o=this.dataFormat==="channelsFirst"?t[3]:t[2],n=this.dataFormat==="channelsFirst"?t[1]*this.depthMultiplier:t[3]*this.depthMultiplier,s=yr(e,this.kernelSize[0],this.padding,this.strides[0]),i=yr(o,this.kernelSize[1],this.padding,this.strides[1]);return this.dataFormat==="channelsFirst"?[t[0],n,s,i]:[t[0],s,i,n]}getConfig(){let t=super.getConfig();return t.depthMultiplier=this.depthMultiplier,t.depthwiseInitializer=Xt(this.depthwiseInitializer),t.depthwiseRegularizer=Pt(this.depthwiseRegularizer),t.depthwiseConstraint=ae(this.depthwiseRegularizer),t}};zp.className="DepthwiseConv2D";W.registerClass(zp);function e0(r,t,e,o){if(Array.isArray(r)){if(t!=null||e!=null)throw new F("When inputs is an array, neither initialState or constants should be provided");o!=null&&(e=r.slice(r.length-o,r.length),r=r.slice(0,r.length-o)),r.length>1&&(t=r.slice(1,r.length)),r=r[0]}function n(s){return s==null||Array.isArray(s)?s:[s]}return t=n(t),e=n(e),{inputs:r,initialState:t,constants:e}}function r0(r,t,e,o=!1,n,s,i=!1,a=!1){return L(()=>{let l=t.shape.length;if(l<3)throw new F(`Input should be at least 3D, but is ${l}D.`);let c=[1,0].concat(cr(2,l));if(t=Tt(t,c),s!=null)throw new dt("The rnn() functoin of the deeplearn.js backend does not support constants yet.");i&&console.warn("Backend rnn(): the unroll = true option is not applicable to the imperative deeplearn.js backend."),n!=null&&(n=X(X(n,"bool"),"float32"),n.rank===l-1&&(n=we(n,-1)),n=Tt(n,c)),o&&(t=Vs(t,0),n!=null&&(n=Vs(n,0)));let u=[],p,f=e,m=t.shape[0],d=Yr(t),h;n!=null&&(h=Yr(n));for(let x=0;x<m;++x){let y=d[x],w=L(()=>r(y,f));if(n==null)p=w[0],f=w[1];else{let C=L(()=>{let I=h[x],S=at(We(I),I),E=K(R(w[0],I),R(f[0],S)),A=f.map((D,_)=>K(R(w[1][_],I),R(D,S)));return{output:E,newStates:A}});p=C.output,f=C.newStates}a&&u.push(p)}let g;return a&&(g=ir(u,1)),[p,g,f]})}var $o=class r extends ht{constructor(t){super(t);let e;if(t.cell==null)throw new F("cell property is missing for the constructor of RNN.");if(Array.isArray(t.cell)?e=new Vc({cells:t.cell}):e=t.cell,e.stateSize==null)throw new F("The RNN cell should have an attribute `stateSize` (tuple of integers, one integer per RNN state).");this.cell=e,this.returnSequences=t.returnSequences==null?!1:t.returnSequences,this.returnState=t.returnState==null?!1:t.returnState,this.goBackwards=t.goBackwards==null?!1:t.goBackwards,this._stateful=t.stateful==null?!1:t.stateful,this.unroll=t.unroll==null?!1:t.unroll,this.supportsMasking=!0,this.inputSpec=[new Ht({ndim:3})],this.stateSpec=null,this.states_=null,this.numConstants=null,this.keptStates=[]}getStates(){if(this.states_==null){let t=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1;return cr(0,t).map(e=>null)}else return this.states_}setStates(t){this.states_=t}computeOutputShape(t){Ig(t)&&(t=t[0]),t=t;let e=this.cell.stateSize;Array.isArray(e)||(e=[e]);let o=e[0],n;if(this.returnSequences?n=[t[0],t[1],o]:n=[t[0],o],this.returnState){let s=[];for(let i of e)s.push([t[0],i]);return[n].concat(s)}else return n}computeMask(t,e){return L(()=>{Array.isArray(e)&&(e=e[0]);let o=this.returnSequences?e:null;if(this.returnState){let n=this.states.map(s=>null);return[o].concat(n)}else return o})}get states(){if(this.states_==null){let t=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1,e=[];for(let o=0;o<t;++o)e.push(null);return e}else return this.states_}set states(t){this.states_=t}build(t){if(this.numConstants!=null)throw new dt("Constants support is not implemented in RNN yet.");Ig(t)&&(t=t[0]),t=t;let o=this.stateful?t[0]:null,n=t.slice(2);this.inputSpec[0]=new Ht({shape:[o,null,...n]});let s=[t[0]].concat(t.slice(2));this.cell.build(s);let i;if(Array.isArray(this.cell.stateSize)?i=this.cell.stateSize:i=[this.cell.stateSize],this.stateSpec!=null){if(!b.arraysEqual(this.stateSpec.map(a=>a.shape[a.shape.length-1]),i))throw new F(`An initialState was passed that is not compatible with cell.stateSize. Received stateSpec=${this.stateSpec}; However cell.stateSize is ${this.cell.stateSize}`)}else this.stateSpec=i.map(a=>new Ht({shape:[null,a]}));this.stateful&&this.resetStates()}resetStates(t,e=!1){L(()=>{if(!this.stateful)throw new Mr("Cannot call resetStates() on an RNN Layer that is not stateful.");let o=this.inputSpec[0].shape[0];if(o==null)throw new F("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(this.states_==null)Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(n=>Qt([o,n])):this.states_=[Qt([o,this.cell.stateSize])];else if(t==null)Ct(this.states_),this.keptStates!=null&&(Ct(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(n=>Qt([o,n])):this.states_[0]=Qt([o,this.cell.stateSize]);else{if(Array.isArray(t)||(t=[t]),t.length!==this.states_.length)throw new F(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${t.length} state value(s). Input received: ${t}`);e===!0?this.keptStates.push(this.states_.slice()):Ct(this.states_);for(let n=0;n<this.states_.length;++n){let s=t[n],i=Array.isArray(this.cell.stateSize)?this.cell.stateSize[n]:this.cell.stateSize,a=[o,i];if(!b.arraysEqual(s.shape,a))throw new F(`State ${n} is incompatible with layer ${this.name}: expected shape=${a}, received shape=${s.shape}`);this.states_[n]=s}}this.states_=this.states_.map(n=>rr(n.clone()))})}apply(t,e){let o=e==null?null:e.initialState,n=e==null?null:e.constants;e==null&&(e={});let s=e0(t,o,n,this.numConstants);t=s.inputs,o=s.initialState,n=s.constants;let i=[],a=[];if(o!=null){e.initialState=o,i=i.concat(o),this.stateSpec=[];for(let c of o)this.stateSpec.push(new Ht({shape:c.shape}));a=a.concat(this.stateSpec)}if(n!=null&&(e.constants=n,i=i.concat(n),this.numConstants=n.length),i[0]instanceof tr){let c=[t].concat(i),u=this.inputSpec.concat(a),p=this.inputSpec;this.inputSpec=u;let f=super.apply(c,e);return this.inputSpec=p,f}else return super.apply(t,e)}call(t,e){return L(()=>{let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;t=ft(t),s==null&&(this.stateful?s=this.states_:s=this.getInitialState(t));let i=Array.isArray(this.cell.stateSize)?this.cell.stateSize.length:1;if(s.length!==i)throw new F(`RNN Layer has ${i} state(s) but was passed ${s.length} initial state(s).`);this.unroll&&console.warn("Ignoring unroll = true for RNN layer, due to imperative backend.");let a={training:n},c=r0((d,h)=>{let g=this.cell.call([d].concat(h),a);return[g[0],g.slice(1)]},t,s,this.goBackwards,o,null,this.unroll,this.returnSequences),u=c[0],p=c[1],f=c[2];this.stateful&&this.resetStates(f,n);let m=this.returnSequences?p:u;return this.returnState?[m].concat(f):m})}getInitialState(t){return L(()=>{let e=Qt(t.shape);return e=nt(e,[1,2]),e=zn(e),Array.isArray(this.cell.stateSize)?this.cell.stateSize.map(o=>o>1?yg(e,[1,o]):e):this.cell.stateSize>1?[yg(e,[1,this.cell.stateSize])]:[e]})}get trainableWeights(){return this.trainable?this.cell.trainableWeights:[]}get nonTrainableWeights(){return this.trainable?this.cell.nonTrainableWeights:this.cell.weights}setFastWeightInitDuringBuild(t){super.setFastWeightInitDuringBuild(t),this.cell!=null&&this.cell.setFastWeightInitDuringBuild(t)}getConfig(){let t=super.getConfig(),e={returnSequences:this.returnSequences,returnState:this.returnState,goBackwards:this.goBackwards,stateful:this.stateful,unroll:this.unroll};this.numConstants!=null&&(e.numConstants=this.numConstants);let o=this.cell.getConfig();return this.getClassName()===r.className&&(e.cell={className:this.cell.getClassName(),config:o}),Object.assign(Object.assign(Object.assign({},o),t),e)}static fromConfig(t,e,o={}){let n=e.cell,s=br(n,o);return new t(Object.assign(e,{cell:s}))}};$o.className="RNN";W.registerClass($o);var ei=class extends ht{},zc=class extends ei{constructor(t){super(t),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",this.units=t.units,ge(this.units,"units"),this.activation=No(t.activation==null?this.DEFAULT_ACTIVATION:t.activation),this.useBias=t.useBias==null?!0:t.useBias,this.kernelInitializer=Gt(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=Gt(t.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=Gt(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=Kt(t.kernelRegularizer),this.recurrentRegularizer=Kt(t.recurrentRegularizer),this.biasRegularizer=Kt(t.biasRegularizer),this.kernelConstraint=le(t.kernelConstraint),this.recurrentConstraint=le(t.recurrentConstraint),this.biasConstraint=le(t.biasConstraint),this.dropout=ga([1,ko([0,t.dropout==null?0:t.dropout])]),this.recurrentDropout=ga([1,ko([0,t.recurrentDropout==null?0:t.recurrentDropout])]),this.dropoutFunc=t.dropoutFunc,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(t){t=St(t),this.kernel=this.addWeight("kernel",[t[t.length-1],this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias?this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(t,e){return L(()=>{if(t=t,t.length!==2)throw new F(`SimpleRNNCell expects 2 input Tensors, got ${t.length}.`);let o=t[1];t=t[0];let n=e.training==null?!1:e.training;0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=Gn({ones:()=>We(t),rate:this.dropout,training:n,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=Gn({ones:()=>We(o),rate:this.recurrentDropout,training:n,dropoutFunc:this.dropoutFunc}));let s,i=this.dropoutMask,a=this.recurrentDropoutMask;i!=null?s=lo(R(t,i),this.kernel.read()):s=lo(t,this.kernel.read()),this.bias!=null&&(s=pr(s,this.bias.read())),a!=null&&(o=R(o,a));let l=K(s,lo(o,this.recurrentKernel.read()));return this.activation!=null&&(l=this.activation.apply(l)),[l,l]})}getConfig(){let t=super.getConfig(),e={units:this.units,activation:To(this.activation),useBias:this.useBias,kernelInitializer:Xt(this.kernelInitializer),recurrentInitializer:Xt(this.recurrentInitializer),biasInitializer:Xt(this.biasInitializer),kernelRegularizer:Pt(this.kernelRegularizer),recurrentRegularizer:Pt(this.recurrentRegularizer),biasRegularizer:Pt(this.biasRegularizer),activityRegularizer:Pt(this.activityRegularizer),kernelConstraint:ae(this.kernelConstraint),recurrentConstraint:ae(this.recurrentConstraint),biasConstraint:ae(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout};return Object.assign(Object.assign({},t),e)}};zc.className="SimpleRNNCell";W.registerClass(zc);var Bp=class extends $o{constructor(t){t.cell=new zc(t),super(t)}call(t,e){return L(()=>{this.cell.dropoutMask!=null&&(Ct(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(Ct(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;return super.call(t,{mask:o,training:n,initialState:s})})}static fromConfig(t,e){return new t(e)}};Bp.className="SimpleRNN";W.registerClass(Bp);var Bc=class extends ei{constructor(t){if(super(t),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_RECURRENT_ACTIVATION="hardSigmoid",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",t.resetAfter)throw new F("GRUCell does not support reset_after parameter set to true.");this.units=t.units,ge(this.units,"units"),this.activation=No(t.activation===void 0?this.DEFAULT_ACTIVATION:t.activation),this.recurrentActivation=No(t.recurrentActivation===void 0?this.DEFAULT_RECURRENT_ACTIVATION:t.recurrentActivation),this.useBias=t.useBias==null?!0:t.useBias,this.kernelInitializer=Gt(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=Gt(t.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=Gt(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelRegularizer=Kt(t.kernelRegularizer),this.recurrentRegularizer=Kt(t.recurrentRegularizer),this.biasRegularizer=Kt(t.biasRegularizer),this.kernelConstraint=le(t.kernelConstraint),this.recurrentConstraint=le(t.recurrentConstraint),this.biasConstraint=le(t.biasConstraint),this.dropout=ga([1,ko([0,t.dropout==null?0:t.dropout])]),this.recurrentDropout=ga([1,ko([0,t.recurrentDropout==null?0:t.recurrentDropout])]),this.dropoutFunc=t.dropoutFunc,this.implementation=t.implementation,this.stateSize=this.units,this.dropoutMask=null,this.recurrentDropoutMask=null}build(t){t=St(t);let e=t[t.length-1];this.kernel=this.addWeight("kernel",[e,this.units*3],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units*3],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias?this.bias=this.addWeight("bias",[this.units*3],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint):this.bias=null,this.built=!0}call(t,e){return L(()=>{if(t=t,t.length!==2)throw new F(`GRUCell expects 2 input Tensors (inputs, h, c), got ${t.length}.`);let o=e.training==null?!1:e.training,n=t[1];t=t[0],0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=Gn({ones:()=>We(t),rate:this.dropout,training:o,count:3,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=Gn({ones:()=>We(n),rate:this.recurrentDropout,training:o,count:3,dropoutFunc:this.dropoutFunc}));let s=this.dropoutMask,i=this.recurrentDropoutMask,a,l,c;0<this.dropout&&this.dropout<1&&(t=R(t,s[0]));let u=lo(t,this.kernel.read());this.useBias&&(u=pr(u,this.bias.read())),0<this.recurrentDropout&&this.recurrentDropout<1&&(n=R(n,i[0]));let p=this.recurrentKernel.read(),[f,m]=sr(p,[2*this.units,this.units],p.rank-1),d=lo(n,f),[h,g,x]=sr(u,3,u.rank-1),[y,w]=sr(d,2,d.rank-1);a=this.recurrentActivation.apply(K(h,y)),l=this.recurrentActivation.apply(K(g,w));let C=lo(R(l,n),m);c=this.activation.apply(K(x,C));let I=K(R(a,n),R(K(1,Lt(a)),c));return[I,I]})}getConfig(){let t=super.getConfig(),e={units:this.units,activation:To(this.activation),recurrentActivation:To(this.recurrentActivation),useBias:this.useBias,kernelInitializer:Xt(this.kernelInitializer),recurrentInitializer:Xt(this.recurrentInitializer),biasInitializer:Xt(this.biasInitializer),kernelRegularizer:Pt(this.kernelRegularizer),recurrentRegularizer:Pt(this.recurrentRegularizer),biasRegularizer:Pt(this.biasRegularizer),activityRegularizer:Pt(this.activityRegularizer),kernelConstraint:ae(this.kernelConstraint),recurrentConstraint:ae(this.recurrentConstraint),biasConstraint:ae(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation,resetAfter:!1};return Object.assign(Object.assign({},t),e)}};Bc.className="GRUCell";W.registerClass(Bc);var Vp=class extends $o{constructor(t){t.implementation===0&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),t.cell=new Bc(t),super(t)}call(t,e){return L(()=>{this.cell.dropoutMask!=null&&(Ct(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(Ct(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;return super.call(t,{mask:o,training:n,initialState:s})})}static fromConfig(t,e){return e.implmentation===0&&(e.implementation=1),new t(e)}};Vp.className="GRU";W.registerClass(Vp);var ri=class extends ei{constructor(t){super(t),this.DEFAULT_ACTIVATION="tanh",this.DEFAULT_RECURRENT_ACTIVATION="hardSigmoid",this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_RECURRENT_INITIALIZER="orthogonal",this.DEFAULT_BIAS_INITIALIZER="zeros",this.units=t.units,ge(this.units,"units"),this.activation=No(t.activation===void 0?this.DEFAULT_ACTIVATION:t.activation),this.recurrentActivation=No(t.recurrentActivation===void 0?this.DEFAULT_RECURRENT_ACTIVATION:t.recurrentActivation),this.useBias=t.useBias==null?!0:t.useBias,this.kernelInitializer=Gt(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.recurrentInitializer=Gt(t.recurrentInitializer||this.DEFAULT_RECURRENT_INITIALIZER),this.biasInitializer=Gt(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.unitForgetBias=t.unitForgetBias,this.kernelRegularizer=Kt(t.kernelRegularizer),this.recurrentRegularizer=Kt(t.recurrentRegularizer),this.biasRegularizer=Kt(t.biasRegularizer),this.kernelConstraint=le(t.kernelConstraint),this.recurrentConstraint=le(t.recurrentConstraint),this.biasConstraint=le(t.biasConstraint),this.dropout=ga([1,ko([0,t.dropout==null?0:t.dropout])]),this.recurrentDropout=ga([1,ko([0,t.recurrentDropout==null?0:t.recurrentDropout])]),this.dropoutFunc=t.dropoutFunc,this.implementation=t.implementation,this.stateSize=[this.units,this.units],this.dropoutMask=null,this.recurrentDropoutMask=null}build(t){var e;t=St(t);let o=t[t.length-1];this.kernel=this.addWeight("kernel",[o,this.units*4],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.recurrentKernel=this.addWeight("recurrent_kernel",[this.units,this.units*4],null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint);let n;if(this.useBias){if(this.unitForgetBias){let s=this.biasInitializer,i=this.units;n=new(e=class extends fr{apply(l,c){let u=s.apply([i]),p=new ba().apply([i]),f=s.apply([i*2]);return LC(LC(u,p),f)}},e.className="CustomInit",e)}else n=this.biasInitializer;this.bias=this.addWeight("bias",[this.units*4],null,n,this.biasRegularizer,!0,this.biasConstraint)}else this.bias=null;this.built=!0}call(t,e){return L(()=>{let o=e.training==null?!1:e.training;if(t=t,t.length!==3)throw new F(`LSTMCell expects 3 input Tensors (inputs, h, c), got ${t.length}.`);let n=t[1],s=t[2];t=t[0],0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=Gn({ones:()=>We(t),rate:this.dropout,training:o,count:4,dropoutFunc:this.dropoutFunc})),0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=Gn({ones:()=>We(n),rate:this.recurrentDropout,training:o,count:4,dropoutFunc:this.dropoutFunc}));let i=this.dropoutMask,a=this.recurrentDropoutMask,l,c,u,p;0<this.dropout&&this.dropout<1&&(t=R(t,i[0]));let f=lo(t,this.kernel.read());0<this.recurrentDropout&&this.recurrentDropout<1&&(n=R(n,a[0])),f=K(f,lo(n,this.recurrentKernel.read())),this.useBias&&(f=pr(f,this.bias.read()));let[m,d,h,g]=sr(f,4,f.rank-1);l=this.recurrentActivation.apply(m),c=this.recurrentActivation.apply(d),u=K(R(c,s),R(l,this.activation.apply(h))),p=this.recurrentActivation.apply(g);let x=R(p,this.activation.apply(u));return[x,x,u]})}getConfig(){let t=super.getConfig(),e={units:this.units,activation:To(this.activation),recurrentActivation:To(this.recurrentActivation),useBias:this.useBias,kernelInitializer:Xt(this.kernelInitializer),recurrentInitializer:Xt(this.recurrentInitializer),biasInitializer:Xt(this.biasInitializer),unitForgetBias:this.unitForgetBias,kernelRegularizer:Pt(this.kernelRegularizer),recurrentRegularizer:Pt(this.recurrentRegularizer),biasRegularizer:Pt(this.biasRegularizer),activityRegularizer:Pt(this.activityRegularizer),kernelConstraint:ae(this.kernelConstraint),recurrentConstraint:ae(this.recurrentConstraint),biasConstraint:ae(this.biasConstraint),dropout:this.dropout,recurrentDropout:this.recurrentDropout,implementation:this.implementation};return Object.assign(Object.assign({},t),e)}};ri.className="LSTMCell";W.registerClass(ri);var Gp=class extends $o{constructor(t){t.implementation===0&&console.warn("`implementation=0` has been deprecated, and now defaults to `implementation=1`. Please update your layer call."),t.cell=new ri(t),super(t)}call(t,e){return L(()=>{this.cell.dropoutMask!=null&&(Ct(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(Ct(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null);let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;return super.call(t,{mask:o,training:n,initialState:s})})}static fromConfig(t,e){return e.implmentation===0&&(e.implementation=1),new t(e)}};Gp.className="LSTM";W.registerClass(Gp);var Vc=class extends ei{constructor(t){super(t),this.cells=t.cells}get stateSize(){let t=[];for(let e of this.cells.slice().reverse())Array.isArray(e.stateSize)?t.push(...e.stateSize):t.push(e.stateSize);return t}call(t,e){return L(()=>{t=t;let o=t.slice(1),n=[];for(let a of this.cells.slice().reverse())Array.isArray(a.stateSize)?n.push(o.splice(0,a.stateSize.length)):n.push(o.splice(0,1));n.reverse();let s=[],i;for(let a=0;a<this.cells.length;++a){let l=this.cells[a];o=n[a],a===0?i=[t[0]].concat(o):i=[i[0]].concat(o),i=l.call(i,e),s.push(i.slice(1))}o=[];for(let a of s.slice().reverse())o.push(...a);return[i[0]].concat(o)})}build(t){Ig(t)&&(t=t[0]),t=t;let e;this.cells.forEach((o,n)=>{So(`RNNCell_${n}`,()=>{o.build(t),Array.isArray(o.stateSize)?e=o.stateSize[0]:e=o.stateSize,t=[t[0],e]})}),this.built=!0}getConfig(){let t=super.getConfig(),e=s=>({className:s.getClassName(),config:s.getConfig()}),n={cells:this.cells.map(e)};return Object.assign(Object.assign({},t),n)}static fromConfig(t,e,o={}){let n=[];for(let s of e.cells)n.push(br(s,o));return new t({cells:n})}get trainableWeights(){if(!this.trainable)return[];let t=[];for(let e of this.cells)t.push(...e.trainableWeights);return t}get nonTrainableWeights(){let t=[];for(let e of this.cells)t.push(...e.nonTrainableWeights);if(!this.trainable){let e=[];for(let o of this.cells)e.push(...o.trainableWeights);return e.concat(t)}return t}getWeights(){let t=[];for(let e of this.cells)t.push(...e.weights);return fp(t)}setWeights(t){let e=[];for(let o of this.cells){let n=o.weights.length,s=t.splice(n);for(let i=0;i<o.weights.length;++i)e.push([o.weights[i],s[i]])}$c(e)}};Vc.className="StackedRNNCells";W.registerClass(Vc);function Gn(r){let{ones:t,rate:e,training:o=!1,count:n=1,dropoutFunc:s}=r,i=()=>s!=null?s(t(),e):wg(t(),e),a=()=>Js(i,t,o);return!n||n<=1?rr(a().clone()):Array(n).fill(void 0).map(a).map(c=>rr(c.clone()))}var PK=function(r,t){var e={};for(var o in r)Object.prototype.hasOwnProperty.call(r,o)&&t.indexOf(o)<0&&(e[o]=r[o]);if(r!=null&&typeof Object.getOwnPropertySymbols=="function")for(var n=0,o=Object.getOwnPropertySymbols(r);n<o.length;n++)t.indexOf(o[n])<0&&Object.prototype.propertyIsEnumerable.call(r,o[n])&&(e[o[n]]=r[o[n]]);return e};var fx=class extends $o{constructor(t){if(t.unroll)throw new dt("Unrolling is not possible with convolutional RNNs.");if(Array.isArray(t.cell))throw new dt("It is not possible at the moment to stack convolutional cells.");super(t),this.inputSpec=[new Ht({ndim:5})]}call(t,e){return L(()=>{if(this.cell.dropoutMask!=null&&(Ct(this.cell.dropoutMask),this.cell.dropoutMask=null),this.cell.recurrentDropoutMask!=null&&(Ct(this.cell.recurrentDropoutMask),this.cell.recurrentDropoutMask=null),e&&e.constants)throw new F("ConvRNN2D cell does not support constants");let o=e==null?null:e.mask,n=e==null?null:e.training,s=e==null?null:e.initialState;return super.call(t,{mask:o,training:n,initialState:s})})}computeOutputShape(t){let e=this.computeSingleOutputShape(t);return this.returnSequences||(e=[e[0],...e.slice(2)]),this.returnState&&(e=[e,...Array(2).fill([t[0],...e.slice(-3)])]),e}getInitialState(t){return L(()=>{let{stateSize:e}=this.cell,o=t.shape,n=this.computeSingleOutputShape(o),s=[n[0],...n.slice(2)],i=Qt(s);return Array.isArray(e)?Array(e.length).fill(i):[i]})}resetStates(t,e=!1){L(()=>{if(!this.stateful)throw new Mr("Cannot call resetStates() on an RNN Layer that is not stateful.");let o=this.inputSpec[0].shape,n=this.computeSingleOutputShape(o),s=[n[0],...n.slice(2)];if(o[0]==null)throw new F("If an RNN is stateful, it needs to know its batch size. Specify the batch size of your input tensors: \n- If using a Sequential model, specify the batch size by passing a `batchInputShape` option to your first layer.\n- If using the functional API, specify the batch size by passing a `batchShape` option to your Input layer.");if(this.getStates()==null)Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>Qt(s)):this.states_=[Qt(s)];else if(t==null)Ct(this.states_),this.keptStates!=null&&(Ct(this.keptStates),this.keptStates=[]),Array.isArray(this.cell.stateSize)?this.states_=this.cell.stateSize.map(()=>Qt(s)):this.states_[0]=Qt(s);else{if(Array.isArray(t)||(t=[t]),t.length!==this.states_.length)throw new F(`Layer ${this.name} expects ${this.states_.length} state(s), but it received ${t.length} state value(s). Input received: ${t}`);e?this.keptStates.push(this.states_.slice()):Ct(this.states_);for(let a=0;a<this.states_.length;++a){let l=t[a],c=s;if(!b.arraysEqual(l.shape,c))throw new F(`State ${a} is incompatible with layer ${this.name}: expected shape=${c}, received shape=${l.shape}`);this.states_[a]=l}}this.states_=this.states_.map(a=>rr(a.clone()))})}computeSingleOutputShape(t){let{dataFormat:e,filters:o,kernelSize:n,padding:s,strides:i,dilationRate:a}=this.cell,l=e==="channelsFirst",c=t[l?3:2],u=t[l?4:3],p=yr(c,n[0],s,i[0],a[0]),f=yr(u,n[1],s,i[1],a[1]);return[...t.slice(0,2),...l?[o,p,f]:[p,f,o]]}};fx.className="ConvRNN2D";var Gc=class extends ri{constructor(t){let{filters:e,kernelSize:o,strides:n,padding:s,dataFormat:i,dilationRate:a}=t;super(Object.assign(Object.assign({},t),{units:e})),this.filters=e,ge(this.filters,"filters"),this.kernelSize=ti(o,2,"kernelSize"),this.kernelSize.forEach(l=>ge(l,"kernelSize")),this.strides=ti(n||1,2,"strides"),this.strides.forEach(l=>ge(l,"strides")),this.padding=s||"valid",lr(this.padding),this.dataFormat=i||"channelsLast",ee(this.dataFormat),this.dilationRate=ti(a||1,2,"dilationRate"),this.dilationRate.forEach(l=>ge(l,"dilationRate"))}build(t){var e;t=St(t);let o=this.dataFormat==="channelsFirst"?1:t.length-1;if(t[o]==null)throw new F(`The channel dimension of the input should be defined. Found ${t[o]}`);let n=t[o],s=4,i=this.kernelSize.concat([n,this.filters*s]);this.kernel=this.addWeight("kernel",i,null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint);let a=this.kernelSize.concat([this.filters,this.filters*s]);if(this.recurrentKernel=this.addWeight("recurrent_kernel",a,null,this.recurrentInitializer,this.recurrentRegularizer,!0,this.recurrentConstraint),this.useBias){let l;if(this.unitForgetBias){let c=this.biasInitializer,u=this.filters;l=new(e=class extends fr{apply(f,m){let d=c.apply([u]),h=nr([u]),g=c.apply([u*2]);return yc([d,h,g])}},e.className="CustomInit",e)}else l=this.biasInitializer;this.bias=this.addWeight("bias",[this.filters*s],null,l,this.biasRegularizer,!0,this.biasConstraint)}this.built=!0}call(t,e){return L(()=>{if(t.length!==3)throw new F(`ConvLSTM2DCell expects 3 input Tensors (inputs, h, c), got ${t.length}.`);let o=e.training||!1,n=t[0],s=t[1],i=t[2],a=4;0<this.dropout&&this.dropout<1&&this.dropoutMask==null&&(this.dropoutMask=Gn({ones:()=>We(n),rate:this.dropout,training:o,count:a,dropoutFunc:this.dropoutFunc}));let l=this.dropoutMask,c=(J,Q,rt)=>!Q||!Q[rt]?J:R(Q[rt],J),u=c(n,l,0),p=c(n,l,1),f=c(n,l,2),m=c(n,l,3);0<this.recurrentDropout&&this.recurrentDropout<1&&this.recurrentDropoutMask==null&&(this.recurrentDropoutMask=Gn({ones:()=>We(s),rate:this.recurrentDropout,training:o,count:a,dropoutFunc:this.dropoutFunc}));let d=this.recurrentDropoutMask,h=c(s,d,0),g=c(s,d,1),x=c(s,d,2),y=c(s,d,3),w=3,[C,I,S,E]=sr(this.kernel.read(),a,w),[A,D,_,P]=this.useBias?sr(this.bias.read(),a):[null,null,null,null];u=this.inputConv(u,C,A,this.padding),p=this.inputConv(p,I,D,this.padding),f=this.inputConv(f,S,_,this.padding),m=this.inputConv(m,E,P,this.padding);let[z,B,G,V]=sr(this.recurrentKernel.read(),a,w);h=this.recurrentConv(h,z),g=this.recurrentConv(g,B),x=this.recurrentConv(x,G),y=this.recurrentConv(y,V);let H=this.recurrentActivation.apply(K(u,h)),j=this.recurrentActivation.apply(K(p,g)),U=K(R(j,i),R(H,this.activation.apply(K(f,x)))),Y=R(this.recurrentActivation.apply(K(m,y)),this.activation.apply(U));return[Y,Y,U]})}getConfig(){let t=super.getConfig(),{units:e}=t,o=PK(t,["units"]),n={filters:this.filters,kernelSize:this.kernelSize,padding:this.padding,dataFormat:this.dataFormat,dilationRate:this.dilationRate,strides:this.strides};return Object.assign(Object.assign({},o),n)}inputConv(t,e,o,n){let s=Hr(t,e,this.strides,n||"valid",this.dataFormat==="channelsFirst"?"NCHW":"NHWC",this.dilationRate);return o?pr(s,o,this.dataFormat):s}recurrentConv(t,e){return Hr(t,e,1,"same",this.dataFormat==="channelsFirst"?"NCHW":"NHWC")}};Gc.className="ConvLSTM2DCell";W.registerClass(Gc);var Wp=class extends fx{constructor(t){let e=new Gc(t);super(Object.assign(Object.assign({},t),{cell:e}))}static fromConfig(t,e){return new t(e)}};Wp.className="ConvLSTM2D";W.registerClass(Wp);var Wc=class extends ht{constructor(t){super(t),this.rate=Math.max(Math.min(t.rate,1),0),this.noiseShape=t.noiseShape,this.seed=t.seed,this.supportsMasking=!0}getNoiseShape(t){if(this.noiseShape==null)return this.noiseShape;let e=t.shape,o=[];for(let n=0;n<this.noiseShape.length;++n)o.push(this.noiseShape[n]==null?e[n]:this.noiseShape[n]);return o}call(t,e){return L(()=>{this.invokeCallHook(t,e);let o=ft(t);if(0<this.rate&&this.rate<1){let n=e.training==null?!1:e.training,s=this.getNoiseShape(o);return Js(()=>wg(o,this.rate,s,this.seed),()=>o,n)}return t})}getConfig(){let t={rate:this.rate,noiseShape:this.noiseShape,seed:this.seed},e=super.getConfig();return Object.assign(t,e),t}dispose(){return super.dispose()}};Wc.className="Dropout";W.registerClass(Wc);var Up=class extends Wc{constructor(t){super(t),this.inputSpec=[{ndim:3}]}getNoiseShape(t){let e=t.shape;return[e[0],1,e[2]]}};Up.className="SpatialDropout1D";W.registerClass(Up);var Hp=class extends ht{constructor(t){if(super(t),this.activation=null,this.useBias=!0,this.kernel=null,this.bias=null,this.DEFAULT_KERNEL_INITIALIZER="glorotNormal",this.DEFAULT_BIAS_INITIALIZER="zeros",t.batchInputShape==null&&t.inputShape==null&&t.inputDim!=null){let e=null;t.batchSize!=null&&(e=t.batchSize),this.batchInputShape=[e,t.inputDim]}this.units=t.units,ge(this.units,"units"),this.activation=No(t.activation),t.useBias!=null&&(this.useBias=t.useBias),this.kernelInitializer=Gt(t.kernelInitializer||this.DEFAULT_KERNEL_INITIALIZER),this.biasInitializer=Gt(t.biasInitializer||this.DEFAULT_BIAS_INITIALIZER),this.kernelConstraint=le(t.kernelConstraint),this.biasConstraint=le(t.biasConstraint),this.kernelRegularizer=Kt(t.kernelRegularizer),this.biasRegularizer=Kt(t.biasRegularizer),this.activityRegularizer=Kt(t.activityRegularizer),this.supportsMasking=!0,this.inputSpec=[{minNDim:2}]}build(t){t=St(t);let e=t[t.length-1];this.kernel==null&&(this.kernel=this.addWeight("kernel",[e,this.units],null,this.kernelInitializer,this.kernelRegularizer,!0,this.kernelConstraint),this.useBias&&(this.bias=this.addWeight("bias",[this.units],null,this.biasInitializer,this.biasRegularizer,!0,this.biasConstraint))),this.inputSpec=[{minNDim:2,axes:{[-1]:e}}],this.built=!0}computeOutputShape(t){t=St(t);let e=t.slice();return e[e.length-1]=this.units,e}call(t,e){return L(()=>{this.invokeCallHook(t,e);let o=ft(t),n=mg(this.activation.getClassName()),s;return n!=null?s=lo(o,this.kernel.read(),n,this.bias?this.bias.read():null):(s=lo(o,this.kernel.read()),this.bias!=null&&(s=pr(s,this.bias.read())),this.activation!=null&&(s=this.activation.apply(s))),s})}getConfig(){let t={units:this.units,activation:To(this.activation),useBias:this.useBias,kernelInitializer:Xt(this.kernelInitializer),biasInitializer:Xt(this.biasInitializer),kernelRegularizer:Pt(this.kernelRegularizer),biasRegularizer:Pt(this.biasRegularizer),activityRegularizer:Pt(this.activityRegularizer),kernelConstraint:ae(this.kernelConstraint),biasConstraint:ae(this.biasConstraint)},e=super.getConfig();return Object.assign(t,e),t}};Hp.className="Dense";W.registerClass(Hp);var Kp=class extends ht{constructor(t){t=t||{},super(t),this.inputSpec=[{minNDim:3}],this.dataFormat=t.dataFormat}computeOutputShape(t){t=St(t);for(let e of t.slice(1))if(e==null)throw new F(`The shape of the input to "Flatten" is not fully defined (got ${t.slice(1)}). Make sure to pass a complete "input_shape" or "batch_input_shape" argument to the first layer in your model.`);return[t[0],ao(t,1)]}call(t,e){return L(()=>{this.invokeCallHook(t,e);let o=ft(t);if(this.dataFormat==="channelsFirst"&&o.rank>1){let n=[0];for(let s=2;s<o.rank;++s)n.push(s);n.push(1),o=Tt(o,n)}return aA(o)})}getConfig(){let t={};this.dataFormat!=null&&(t.dataFormat=this.dataFormat);let e=super.getConfig();return Object.assign(t,e),t}};Kp.className="Flatten";W.registerClass(Kp);var qp=class extends ht{constructor(t){super(t),this.supportsMasking=!0,this.activation=No(t.activation)}call(t,e){return L(()=>{this.invokeCallHook(t,e);let o=ft(t);return this.activation.apply(o)})}getConfig(){let t={activation:To(this.activation)},e=super.getConfig();return Object.assign(t,e),t}};qp.className="Activation";W.registerClass(qp);var jp=class extends ht{constructor(t){super(t),this.n=t.n,this.inputSpec=[{ndim:2}]}computeOutputShape(t){return[t[0],this.n,t[1]]}call(t,e){return L(()=>(t=ft(t),sA(t,this.n)))}getConfig(){let t={n:this.n},e=super.getConfig();return Object.assign(t,e),t}};jp.className="RepeatVector";W.registerClass(jp);var Xp=class extends ht{constructor(t){super(t),this.targetShape=t.targetShape;for(let e=0;e<this.targetShape.length;++e)this.isUnknown(this.targetShape[e])&&(this.targetShape[e]=null)}isUnknown(t){return t<0||t==null}fixUnknownDimension(t,e){let o="Total size of new array must be unchanged.",n=e.slice(),s=1,i=null;for(let l=0;l<n.length;++l){let c=n[l];if(this.isUnknown(c))if(i===null)i=l;else throw new F("Can only specifiy one unknown dimension.");else s*=c}let a=ao(t);if(i!==null){if(s===0||a%s!==0)throw new F(o);n[i]=a/s}else if(a!==s)throw new F(o);return n}computeOutputShape(t){let e=!1;for(let o=0;o<t.length;++o)if(this.isUnknown(t[o])){e=!0;break}return e?t.slice(0,1).concat(this.targetShape):t.slice(0,1).concat(this.fixUnknownDimension(t.slice(1),this.targetShape))}call(t,e){return L(()=>{this.invokeCallHook(t,e);let o=ft(t),n=o.shape,s=n.slice(0,1).concat(this.fixUnknownDimension(n.slice(1),this.targetShape));return M(o,s)})}getConfig(){let t={targetShape:this.targetShape},e=super.getConfig();return Object.assign(t,e),t}};Xp.className="Reshape";W.registerClass(Xp);var Yp=class extends ht{constructor(t){if(super(t),t.dims==null)throw new Error("Required configuration field `dims` is missing during Permute constructor call.");if(!Array.isArray(t.dims))throw new Error(`Permute constructor requires \`dims\` to be an Array, but received ${t.dims} instead.`);let e=cr(1,t.dims.length+1);if(!b.arraysEqual(t.dims.slice().sort(),e))throw new Error("Invalid permutation `dims`: "+JSON.stringify(t.dims)+" `dims` must contain consecutive integers starting from 1.");this.dims=t.dims,this.dimsIncludingBatch=[0].concat(this.dims),this.inputSpec=[new Ht({ndim:this.dims.length+1})]}computeOutputShape(t){t=St(t);let e=t.slice();return this.dims.forEach((o,n)=>{e[n+1]=t[o]}),e}call(t,e){return Tt(ft(t),this.dimsIncludingBatch)}getConfig(){let t={dims:this.dims},e=super.getConfig();return Object.assign(t,e),t}};Yp.className="Permute";W.registerClass(Yp);var Zp=class extends ht{constructor(t){super(t??{}),this.supportsMasking=!0,t!=null?this.maskValue=t.maskValue==null?0:t.maskValue:this.maskValue=0}computeOutputShape(t){return t}getConfig(){let t=super.getConfig(),e={maskValue:this.maskValue};return Object.assign(e,t),e}computeMask(t,e){let o=ft(t);return Dm(Ol(o,this.maskValue),-1)}call(t,e){return L(()=>{this.invokeCallHook(t,e);let o=ft(t),i=Dm(Ol(o,this.maskValue),-1,!0);return R(o,X(i,o.dtype))})}};Zp.className="Masking";W.registerClass(Zp);var Jp=class extends ht{constructor(t){if(super(t),this.embeddings=null,this.DEFAULT_EMBEDDINGS_INITIALIZER="randomUniform",t.batchInputShape==null&&t.inputShape==null){let e=null;t.batchSize!=null&&(e=t.batchSize),t.inputLength==null?this.batchInputShape=[e,null]:this.batchInputShape=[e].concat(Mt(t.inputLength))}this.inputDim=t.inputDim,ge(this.inputDim,"inputDim"),this.outputDim=t.outputDim,ge(this.outputDim,"outputDim"),this.embeddingsInitializer=Gt(t.embeddingsInitializer||this.DEFAULT_EMBEDDINGS_INITIALIZER),this.embeddingsRegularizer=Kt(t.embeddingsRegularizer),this.activityRegularizer=Kt(t.activityRegularizer),this.embeddingsConstraint=le(t.embeddingsConstraint),this.maskZero=t.maskZero,this.supportsMasking=t.maskZero,this.inputLength=t.inputLength}build(t){this.embeddings=this.addWeight("embeddings",[this.inputDim,this.outputDim],this.dtype,this.embeddingsInitializer,this.embeddingsRegularizer,!0,this.embeddingsConstraint),this.built=!0}warnOnIncompatibleInputShape(t){}computeMask(t,e){return L(()=>this.maskZero?(t=ft(t),Ol(t,gt(t))):null)}computeOutputShape(t){if(t=St(t),this.inputLength==null)return[...t,this.outputDim];let e=Mt(this.inputLength);if(e.length!==t.length-1)throw new F(`"inputLength" is ${this.inputLength}, but received input shape has shape ${t}`);{let o=0;for(let n=0;n<e.length;++n){let s=e[n],i=t[n+1];if(s!=null&&i!=null&&s!==i)throw new F(`"inputLength" is ${this.inputLength}, but received input shape has shape ${t}`);s==null&&(e[o]=i),o++}}return[t[0],...e,this.outputDim]}call(t,e){return L(()=>{this.invokeCallHook(t,e);let o=ft(t);o.dtype!=="int32"&&(o=Je(o,"int32"));let n=Cg(this.embeddings.read(),M(o,[o.size]));return M(n,St(this.computeOutputShape(o.shape)))})}getConfig(){let t={inputDim:this.inputDim,outputDim:this.outputDim,embeddingsInitializer:Xt(this.embeddingsInitializer),embeddingsRegularizer:Pt(this.embeddingsRegularizer),activityRegularizer:Pt(this.activityRegularizer),embeddingsConstraint:ae(this.embeddingsConstraint),maskZero:this.maskZero,inputLength:this.inputLength},e=super.getConfig();return Object.assign(t,e),t}};Jp.className="Embedding";W.registerClass(Jp);var Wn=class extends ht{constructor(t){super(t||{}),this.supportsMasking=!0}mergeFunction(t){throw new dt}computeElementwiseOpOutputShape(t,e){if(t==null||e==null)return null;if(t.length<e.length)return this.computeElementwiseOpOutputShape(e,t);if(e.length===0)return t;let o=t.slice(0,t.length-e.length);for(let n=0;n<e.length;++n){let s=t[t.length-e.length+n],i=e[n];if(s==null||i==null||s<0||i<0)o.push(null);else if(s===1)o.push(i);else if(i===1)o.push(s);else{if(s!==i)throw new F("Operands could not be broadcast together with shapes "+JSON.stringify(t)+" "+JSON.stringify(e));o.push(s)}}return o}build(t){if(Array.isArray(t)&&!Array.isArray(t[0])&&(t=[St(t)]),t=t,t.length<2)throw new F(`A merge layer should be called on an Array of at least 2 inputs. Got ${t.length} input(s).`);let e=[];for(let s of t)s!=null&&s[0]!==null&&e.push(s[0]);if(e=io(e),e.length>1)throw new F(`Can not merge tensors with different batch sizes. Got tensors with shapes: ${JSON.stringify(t)}.`);let o=t[0]==null?null:t[0].slice(1);for(let s=1;s<t.length;++s){let i=t[s]==null?null:t[s].slice(1);o=this.computeElementwiseOpOutputShape(o,i)}let n=t.map(s=>s.length);t.indexOf(null)===-1&&io(n).length===1?this.reshapeRequired=!1:this.reshapeRequired=!0}call(t,e){return L(()=>{if(t=t,this.reshapeRequired){let o=[],n=t.map(s=>s.rank);if(n.indexOf(null)===-1){let s=ko(n);for(let i of t){let a=i.rank;for(let l=0;l<s-a;++l)i=zn(i,1);o.push(i)}return this.mergeFunction(o)}else{let s=!1;for(let l of t){let c=l.rank;if(c==null){let u=l.shape,p=u[0],f=u.slice(1).concat([p]),m=M(l,[p].concat(ao(u.slice(1))));m=Tt(m,[1,0]),m=M(m,f),o.push(m),s=!0}else if(c>1){let u=cr(1,c).concat([0]);o.push(Tt(l,u)),s=!0}else o.push(l)}let i=this.mergeFunction(o),a=i.rank;if(s){if(a==null){let l=i.shape,c=l.length,u=l[c-1],p=[u].concat(l.slice(0,l.length-1));i=M(Tt(M(i,[-1,u]),[1,0]),p)}else if(a>1){let l=[a-1].concat(cr(0,a-1));i=Tt(i,l)}}return i}}else return this.mergeFunction(t)})}computeOutputShape(t){t=t;let e;t[0]==null?e=null:e=t[0].slice(1);for(let n=1;n<t.length;++n){let s=t[n]==null?null:t[n].slice(1);e=this.computeElementwiseOpOutputShape(e,s)}let o=[];for(let n of t)n!=null&&n[0]!==null&&o.push(n[0]);return o=io(o),o.length===1?e=o.concat(e):e=[null].concat(e),e}computeMask(t,e){return L(()=>{if(e==null)return null;if(!Array.isArray(e))throw new F("`mask` should be an Array");if(!Array.isArray(t))throw new F("`inputs` should be an Array");if(e.length!==t.length)throw new F(`The Array 'inputs' and 'mask' are expected to have the same length, but have different lengths (${t.length} vs ${e.length})`);if(e.every(n=>n==null))return null;e=e.map(n=>n==null?n:we(n,0));let o=e[0];for(let n=1;n<e.length-1;++n)o=qr(o,e[n]);return o})}},tf=class extends Wn{constructor(t){super(t)}mergeFunction(t){return L(()=>{let e=t[0].clone();for(let o=1;o<t.length;++o)e=K(e,t[o]);return e})}};tf.className="Add";W.registerClass(tf);var ef=class extends Wn{constructor(t){super(t)}mergeFunction(t){return L(()=>{let e=t[0].clone();for(let o=1;o<t.length;++o)e=R(e,t[o]);return e})}};ef.className="Multiply";W.registerClass(ef);var rf=class extends Wn{constructor(t){super(t)}mergeFunction(t){return L(()=>{let e=t[0].clone();for(let o=1;o<t.length;++o)e=K(e,t[o]);return R(1/t.length,e)})}};rf.className="Average";W.registerClass(rf);var of=class extends Wn{constructor(t){super(t)}mergeFunction(t){return L(()=>{let e=t[0];for(let o=1;o<t.length;++o)e=jr(e,t[o]);return e})}};of.className="Maximum";W.registerClass(of);var nf=class extends Wn{constructor(t){super(t)}mergeFunction(t){return L(()=>{let e=t[0];for(let o=1;o<t.length;++o)e=Bs(e,t[o]);return e})}};nf.className="Minimum";W.registerClass(nf);var sf=class extends Wn{constructor(t){super(t),this.DEFAULT_AXIS=-1,t==null&&(t={}),this.axis=t.axis==null?this.DEFAULT_AXIS:t.axis,this.supportsMasking=!0,this.reshapeRequired=!1}build(t){if(!(Array.isArray(t)&&Array.isArray(t[0]))||t.length===1)throw new F("A `Concatenate` layer should be called on a list of at least 2 inputs");t=t;let e=!0;for(let n of t)if(n!=null){e=!1;break}if(e)return;let o=[];for(let n=0;n<t.length;++n){let s=t[n].slice();s.splice(this.axis,1);let i=!1;for(let a of o)if(b.arraysEqual(a,s)){i=!0;break}i||o.push(s)}if(o.length>1)throw new F("A `Concatenate` layer requires inputs with matching shapes except for the concat axis. Got input shapes: "+JSON.stringify(t))}mergeFunction(t){return L(()=>yc(t,this.axis))}computeOutputShape(t){if(!(Array.isArray(t)&&Array.isArray(t[0])))throw new F("A `Concatenate` layer should be called on a list of inputs.");let e=t,o=e[0].slice(),n=this.axis<0?o.length+this.axis:this.axis;for(let s of e.slice(1)){if(o[n]==null||s[n]==null){o[n]=null;break}o[n]+=s[n]}return o}computeMask(t,e){if(e==null)return null;if(!Array.isArray(e))throw new F("`mask` should be an array for Concatenate");if(!Array.isArray(t))throw new F("`inputs` should be an array for Concatenate");if(e.length!==t.length)throw new F(`Mismatch in the length of mask (${e.length}) and the legnth of inputs (${t.length})`);return L(()=>{let o=!0;if(e.forEach(i=>{if(i!=null){o=!1;return}}),o)return null;let n=[];for(let i=0;i<t.length;++i)e[i]==null?n.push(X(We(t[i]),"bool")):e[i].rank<t[i].rank?n.push(we(e[i],-1)):n.push(e[i]);let s=Ne(n,this.axis);return sb(s,-1,!1)})}getConfig(){let t={axis:this.axis},e=super.getConfig();return Object.assign(t,e),t}};sf.className="Concatenate";W.registerClass(sf);function Qp(r,t){for(;r<0;)r+=t;return r}function zK(r,t,e){if(r.shape.length>3||t.shape.length>3)throw new dt("batchDot is not implemented for tensors of 4D or higher rank yet");if(b.assert(r.shape.length>=2,()=>`batchDot requires the rank of x to be >= 2, but got ${r.shape.length}`),b.assert(r.shape.length>=2,()=>`batchDot requires the rank of y to be >= 2, but got ${t.shape.length}`),typeof e=="number"&&(e=[e,e]),r.dtype==="complex64"||t.dtype==="complex64")throw new dt("batchDot is not implemented for complex64-type Tensors yet.");let o=r.shape.length,n=t.shape.length;e==null&&(e=[o-1,n-2]);let s=e;return L(()=>{let i;if(o>n){i=o-n;let l=[];for(let c=0;c<i;++c)l.push(1);t=M(t,t.shape.concat(l))}else if(n>o){i=n-o;let l=[];for(let c=0;c<i;++c)l.push(1);r=M(r,r.shape.concat(l))}else i=0;let a;if(r.shape.length===2&&t.shape.length===2)s[0]===s[1]?a=nt(R(r,t),s[0]):a=nt(R(Tt(r,[1,0]),t),s[1]);else{let l=s[0]!==r.shape.length-1,c=s[1]===t.shape.length-1;a=Wt(r,t,l,c)}if(i>0){let l;o>n?l=o+n-3:l=o-1;let c=[];for(let u=l;u<l+i;++u)c.push(u);a=Rn(a,c)}return a.shape.length===1&&(a=we(a,1)),a})}var af=class extends Wn{constructor(t){super(t),this.axes=t.axes,this.normalize=t.normalize==null?!1:t.normalize,this.supportsMasking=!0,this.reshapeRequired=!1}build(t){b.assert(Array.isArray(t)&&t.length===2&&Array.isArray(t[0])&&Array.isArray(t[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");let e=t[0],o=t[1];if(e.length>3||o.length>3)throw new dt("Dot layer does not support tensors of 4D or higher rank yet.");let n=this.interpretAxes(e,o);if(e[n[0]]!==o[n[1]])throw new F(`Dimension incompatibility: ${e[n[0]]} !== ${o[n[1]]}`)}mergeFunction(t){if(t.length!==2)throw new F(`A \`Dot\` layer must be called on exactly 2 inputs, but received ${t.length} input(s).`);let e=t[0],o=t[1],n;return Array.isArray(this.axes)?n=this.axes.map((s,i)=>Qp(s,t[i].shape.length)):n=[Qp(this.axes,e.shape.length),Qp(this.axes,o.shape.length)],this.normalize&&(e=bp(e,n[0]),o=bp(o,n[1])),zK(e,o,n)}interpretAxes(t,e){let o;return Array.isArray(this.axes)?o=this.axes:o=[Qp(this.axes,t.length),Qp(this.axes,e.length)],o}computeOutputShape(t){b.assert(Array.isArray(t)&&t.length===2&&Array.isArray(t[0])&&Array.isArray(t[1]),()=>"A `Dot` layer should be called on a list of exactly 2 inputs.");let e=t[0].slice(),o=t[1].slice();if(e.length>3||o.length>3)throw new dt("Dot layer does not support tensors of 4D or higher rank yet.");let n=this.interpretAxes(e,o);e.splice(n[0],1),o.splice(n[1],1),o.splice(0,1);let s=e.concat(o);return s.length===1&&s.push(1),s}computeMask(t,e){return null}getConfig(){let t={axes:this.axes,normalize:this.normalize},e=super.getConfig();return Object.assign(t,e),t}};af.className="Dot";W.registerClass(af);var lf=class extends ht{constructor(t){super(t),this.supportsMasking=!0,this.stddev=t.stddev}computeOutputShape(t){return t}getConfig(){let t=super.getConfig(),e={stddev:this.stddev};return Object.assign(e,t),e}call(t,e){return L(()=>{this.invokeCallHook(t,e);let o=ft(t);return Js(()=>K(Cc(o.shape,0,this.stddev),o),()=>o,e.training||!1)})}};lf.className="GaussianNoise";W.registerClass(lf);var cf=class extends ht{constructor(t){super(t),this.supportsMasking=!0,this.rate=t.rate}computeOutputShape(t){return t}getConfig(){let t=super.getConfig(),e={rate:this.rate};return Object.assign(e,t),e}call(t,e){return L(()=>{this.invokeCallHook(t,e);let o=ft(t);return this.rate>0&&this.rate<1?Js(()=>{let s=Math.sqrt(this.rate/(1-this.rate));return R(o,Cc(o.shape,1,s))},()=>o,e.training||!1):o})}};cf.className="GaussianDropout";W.registerClass(cf);var uf=class extends ht{constructor(t){super(t),this.supportsMasking=!0,this.rate=t.rate,this.noiseShape=t.noiseShape}_getNoiseShape(t){return this.noiseShape||ft(t).shape}computeOutputShape(t){return t}getConfig(){let t=super.getConfig(),e={rate:this.rate};return Object.assign(e,t),e}call(t,e){return L(()=>{if(this.rate<1&&this.rate>0){let o=this._getNoiseShape(t);return Js(()=>{let s=ft(t),l=-1.6732632423543772*1.0507009873554805,c=Fr(xo(o),this.rate);c=Je(c,"float32");let u=((1-this.rate)*(1+this.rate*l**2))**-.5,p=-u*l*this.rate,f=K(R(s,c),R(K(c,-1),l));return K(R(f,u),p)},()=>ft(t),e.training||!1)}return t})}};uf.className="AlphaDropout";W.registerClass(uf);function pf(r,t,e,o,n,s=.001){let i;if(r.rank===2)i=ub(r,t,e,o,n,s);else if(r.rank===3)i=pb(r,t,e,o,n,s);else if(r.rank===4)i=fb(r,t,e,o,n,s);else throw new dt(`batchNormalization is not implemented for array of rank ${r.rank} yet`);return i}function BK(r,t,e,o,n=.001){return L(()=>{let s=_l(r,o),i=s.mean,a=s.variance;return[pf(r,i,a,e,t,n),i,a]})}function VK(r,t,e,o,n=.001){return L(()=>{let s=_l(r,o),i=s.mean,a=s.variance,l=[];for(let d of cr(0,r.rank))o.indexOf(d)!==-1?l.push(1):l.push(r.shape[d]);let c=M(i,l),u=M(a,l),p=t==null?null:M(t,l),f=e==null?null:M(e,l);return[pf(r,c,u,f,p,n),i,a]})}function GK(r,t,e,o,n=.001){return b.arraysEqual(o.slice().sort(),cr(0,r.rank-1))?BK(r,t,e,o,n):VK(r,t,e,o,n)}var ff=class extends ht{constructor(t){t==null&&(t={}),super(t),this.supportsMasking=!0,this.axis=t.axis==null?-1:t.axis,this.momentum=t.momentum==null?.99:t.momentum,this.epsilon=t.epsilon==null?.001:t.epsilon,this.center=t.center==null?!0:t.center,this.scale=t.scale==null?!0:t.scale,this.betaInitializer=Gt(t.betaInitializer||"zeros"),this.gammaInitializer=Gt(t.gammaInitializer||"ones"),this.movingMeanInitializer=Gt(t.movingMeanInitializer||"zeros"),this.movingVarianceInitializer=Gt(t.movingVarianceInitializer||"ones"),this.betaConstraint=le(t.betaConstraint),this.gammaConstraint=le(t.gammaConstraint),this.betaRegularizer=Kt(t.betaRegularizer),this.gammaRegularizer=Kt(t.gammaRegularizer)}build(t){t=St(t);let e=this.axis>=0?this.axis:this.axis+t.length,o=t[e];if(o==null)throw new F(`Axis ${e} of input tensor should have a defined dimension but the layer received an input with shape ${JSON.stringify(t)}.`);this.inputSpec=[new Ht({ndim:t.length,axes:{[e]:o}})];let n=[o];this.scale&&(this.gamma=this.addWeight("gamma",n,null,this.gammaInitializer,this.gammaRegularizer,!0,this.gammaConstraint)),this.center&&(this.beta=this.addWeight("beta",n,null,this.betaInitializer,this.betaRegularizer,!0,this.betaConstraint)),this.movingMean=this.addWeight("moving_mean",n,null,this.movingMeanInitializer,null,!1),this.movingVariance=this.addWeight("moving_variance",n,null,this.movingVarianceInitializer,null,!1),this.built=!0}call(t,e){return L(()=>{let o=e.training==null?!1:e.training,n=ft(t),s=n.shape,i=s.length,a=cr(0,i),l=this.axis>=0?this.axis:this.axis+i;a.splice(l,1);let c=no(1,i);c[l]=s[l];let u=a.slice();u.sort();let p=!b.arraysEqual(u,cr(0,i).slice(0,i-1)),f=()=>{if(p){let y=M(this.movingMean.read(),c),w=M(this.movingVariance.read(),c),C=this.center?M(this.beta.read(),c):null,I=this.scale?M(this.gamma.read(),c):null;return pf(n,y,w,C,I,this.epsilon)}else return pf(n,this.movingMean.read(),this.movingVariance.read(),this.beta==null?null:this.beta.read(),this.gamma==null?null:this.gamma.read(),this.epsilon)};if(!o)return f();let[m,d,h]=GK(n,this.gamma.read(),this.beta.read(),a,this.epsilon),g=(y,w,C)=>{L(()=>{let I=1-C,S=y.read(),E=R(at(S,w),I);y.write(at(S,E))})};return g(this.movingMean,d,this.momentum),g(this.movingVariance,h,this.momentum),m})}getConfig(){let t={axis:this.axis,momentum:this.momentum,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:Xt(this.betaInitializer),gammaInitializer:Xt(this.gammaInitializer),movingMeanInitializer:Xt(this.movingMeanInitializer),movingVarianceInitializer:Xt(this.movingVarianceInitializer),betaRegularizer:Pt(this.betaRegularizer),gammaRegularizer:Pt(this.gammaRegularizer),betaConstraint:ae(this.betaConstraint),gammaConstraint:ae(this.gammaConstraint)},e=super.getConfig();return Object.assign(t,e),t}};ff.className="BatchNormalization";W.registerClass(ff);var mf=class extends ht{constructor(t){if(t==null&&(t={}),super(t),this.axis=t.axis==null?-1:t.axis,typeof this.axis=="number"){if(!Number.isInteger(this.axis))throw new Error(`Expected axis to be an integer, but received ${this.axis}`)}else if(Array.isArray(this.axis)){for(let e of this.axis)if(!Number.isInteger(e))throw new Error(`Expected axis to be an array of integers, but received ${JSON.stringify(this.axis)}`)}else throw new Error(`Expected axis to be an integer or an array of integers, but received ${JSON.stringify(this.axis)}`);this.epsilon=t.epsilon==null?.001:t.epsilon,this.center=t.center==null?!0:t.center,this.scale=t.scale==null?!0:t.scale,this.betaInitializer=Gt(t.betaInitializer||"zeros"),this.gammaInitializer=Gt(t.gammaInitializer||"ones"),this.betaRegularizer=Kt(t.betaRegularizer),this.gammaRegularizer=Kt(t.gammaRegularizer),this.supportsMasking=!0}build(t){t=St(t);let e=t.length;typeof this.axis=="number"&&(this.axis=[this.axis]);for(let s=0;s<this.axis.length;++s)this.axis[s]<0&&(this.axis[s]+=e);for(let s of this.axis)if(s<0||s>=e)throw new Error(`Invalid axis: ${s}`);if(this.axis.length!==io(this.axis).length)throw new Error(`Found duplicate axes in: ${this.axis}`);let o=this.axis.map(s=>t[s]),n=!0;this.scale?this.gamma=this.addWeight("gamma",o,"float32",this.gammaInitializer,this.gammaRegularizer,n):this.gamma=null,this.center?this.beta=this.addWeight("beta",o,"float32",this.betaInitializer,this.betaRegularizer,n):this.beta=null,this.built=!0}call(t,e){let o=ft(t),n=o.shape,s=n.length;return L(()=>{let{mean:a,variance:l}=_l(o,this.axis,!0),c=no(1,s);for(let h of this.axis)c[h]=n[h];let u=h=>h!=null&&h.shape.length!==s?M(h,c):h,p=this.scale?u(this.gamma.read()):null,f=this.center?u(this.beta.read()):null,m=[],d=[];for(let h=0;h<s;++h)this.axis.indexOf(h)!==-1?(m.push(n[h]),d.push(1)):(m.push(1),d.push(n[h]));return a=or(a,m),l=or(l,m),p!=null&&(p=or(p,d)),f!=null&&(f=or(f,d)),pf(o,a,l,f,p,this.epsilon)})}getConfig(){let t={axis:this.axis,epsilon:this.epsilon,center:this.center,scale:this.scale,betaInitializer:Xt(this.betaInitializer),gammaInitializer:Xt(this.gammaInitializer),betaRegularizer:Pt(this.betaRegularizer),gammaRegularizer:Pt(this.gammaRegularizer)},e=super.getConfig();return Object.assign(t,e),t}};mf.className="LayerNormalization";W.registerClass(mf);function WK(r,t,e){return L(()=>{if(r.rank!==4)throw new F(`temporalPadding expects input tensor to be 4-D, but received a ${r.rank}-D tensor.`);if(t==null&&(t=[[1,1],[1,1]]),t.length!==2||t[0].length!==2||t[1].length!==2)throw new F("spatial2dPadding expects `padding` to be an Array of two Arrays, each of which is an Array of two integers.");if(e==null&&(e=ur()),e!=="channelsLast"&&e!=="channelsFirst")throw new F(`Unknown data format: ${e}. Supported data formats are 'channelsLast' and 'channelsFirst.`);let o;return e==="channelsFirst"?o=[[0,0],[0,0],t[0],t[1]]:o=[[0,0],t[0],t[1],[0,0]],yu(r,o)})}var df=class extends ht{constructor(t){if(t==null&&(t={}),super(t),this.dataFormat=t.dataFormat==null?ur():t.dataFormat,t.padding==null)this.padding=[[1,1],[1,1]];else if(typeof t.padding=="number")this.padding=[[t.padding,t.padding],[t.padding,t.padding]];else{if(t.padding=t.padding,t.padding.length!==2)throw new F(`ZeroPadding2D expects padding to be a length-2 array, but received a length-${t.padding.length} array.`);let e,o;if(typeof t.padding[0]=="number")e=[t.padding[0],t.padding[0]],o=[t.padding[1],t.padding[1]];else{if(t.padding=t.padding,t.padding[0].length!==2)throw new F(`ZeroPadding2D expects height padding to be a length-2 array, but received a length-${t.padding[0].length} array.`);if(e=t.padding[0],t.padding[1].length!==2)throw new F(`ZeroPadding2D expects width padding to be a length-2 array, but received a length-${t.padding[1].length} array.`);o=t.padding[1]}this.padding=[e,o]}this.inputSpec=[new Ht({ndim:4})]}computeOutputShape(t){t=St(t);let e,o;return this.dataFormat==="channelsFirst"?(t[2]!=null&&t[2]>=0?e=t[2]+this.padding[0][0]+this.padding[0][1]:e=null,t[3]!=null&&t[3]>=0?o=t[3]+this.padding[1][0]+this.padding[1][1]:o=null,[t[0],t[1],e,o]):(t[1]!=null&&t[1]>=0?e=t[1]+this.padding[0][0]+this.padding[0][1]:e=null,t[2]!=null&&t[2]>=0?o=t[2]+this.padding[1][0]+this.padding[1][1]:o=null,[t[0],e,o,t[3]])}call(t,e){return L(()=>WK(ft(t),this.padding,this.dataFormat))}getConfig(){let t={padding:this.padding,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}};df.className="ZeroPadding2D";W.registerClass(df);function bx(r,t,e,o,n,s){return L(()=>{ee(n),FC(s),lr(o),e==null&&(e=[1,1]),o==null&&(o="valid"),n==null&&(n=ur()),s==null&&(s="max"),r=Pp(r,n);let i,a=o==="same"?"same":"valid";return s==="max"?i=Rb(r,t,e,a):i=lb(r,t,e,a),n==="channelsFirst"&&(i=Tt(i,[0,3,1,2])),i})}function LD(r,t,e,o,n,s){return L(()=>{ee(n),FC(s),lr(o),e==null&&(e=[1,1,1]),o==null&&(o="valid"),n==null&&(n=ur()),s==null&&(s="max"),r=t0(r,n);let i,a=o==="same"?"same":"valid";return s==="max"?i=Db(r,t,e,a):i=cb(r,t,e,a),n==="channelsFirst"&&(i=Tt(i,[0,4,1,2,3])),i})}var mx=class extends ht{constructor(t){if(t.poolSize==null&&(t.poolSize=2),super(t),typeof t.poolSize=="number")this.poolSize=[t.poolSize];else if(Array.isArray(t.poolSize)&&t.poolSize.length===1&&typeof t.poolSize[0]=="number")this.poolSize=t.poolSize;else throw new F(`poolSize for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(t.poolSize)}`);if(ge(this.poolSize,"poolSize"),t.strides==null)this.strides=this.poolSize;else if(typeof t.strides=="number")this.strides=[t.strides];else if(Array.isArray(t.strides)&&t.strides.length===1&&typeof t.strides[0]=="number")this.strides=t.strides;else throw new F(`strides for 1D convolutional layer must be a number or an Array of a single number, but received ${JSON.stringify(t.strides)}`);ge(this.strides,"strides"),this.padding=t.padding==null?"valid":t.padding,lr(this.padding),this.inputSpec=[new Ht({ndim:3})]}computeOutputShape(t){t=St(t);let e=yr(t[1],this.poolSize[0],this.padding,this.strides[0]);return[t[0],e,t[2]]}call(t,e){return L(()=>{this.invokeCallHook(t,e),t=zn(ft(t),2);let o=this.poolingFunction(ft(t),[this.poolSize[0],1],[this.strides[0],1],this.padding,"channelsLast");return Rn(o,[2])})}getConfig(){let t={poolSize:this.poolSize,padding:this.padding,strides:this.strides},e=super.getConfig();return Object.assign(t,e),t}},hf=class extends mx{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return ee(s),lr(n),bx(t,e,o,n,s,"max")}};hf.className="MaxPooling1D";W.registerClass(hf);var gf=class extends mx{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return ee(s),lr(n),bx(t,e,o,n,s,"avg")}};gf.className="AveragePooling1D";W.registerClass(gf);var dx=class extends ht{constructor(t){if(t.poolSize==null&&(t.poolSize=[2,2]),super(t),this.poolSize=Array.isArray(t.poolSize)?t.poolSize:[t.poolSize,t.poolSize],t.strides==null)this.strides=this.poolSize;else if(Array.isArray(t.strides)){if(t.strides.length!==2)throw new F(`If the strides property of a 2D pooling layer is an Array, it is expected to have a length of 2, but received length ${t.strides.length}.`);this.strides=t.strides}else this.strides=[t.strides,t.strides];ge(this.poolSize,"poolSize"),ge(this.strides,"strides"),this.padding=t.padding==null?"valid":t.padding,this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,ee(this.dataFormat),lr(this.padding),this.inputSpec=[new Ht({ndim:4})]}computeOutputShape(t){t=St(t);let e=this.dataFormat==="channelsFirst"?t[2]:t[1],o=this.dataFormat==="channelsFirst"?t[3]:t[2];return e=yr(e,this.poolSize[0],this.padding,this.strides[0]),o=yr(o,this.poolSize[1],this.padding,this.strides[1]),this.dataFormat==="channelsFirst"?[t[0],t[1],e,o]:[t[0],e,o,t[3]]}call(t,e){return L(()=>(this.invokeCallHook(t,e),this.poolingFunction(ft(t),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){let t={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}},xf=class extends dx{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return ee(s),lr(n),bx(t,e,o,n,s,"max")}};xf.className="MaxPooling2D";W.registerClass(xf);var bf=class extends dx{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return ee(s),lr(n),bx(t,e,o,n,s,"avg")}};bf.className="AveragePooling2D";W.registerClass(bf);var hx=class extends ht{constructor(t){if(t.poolSize==null&&(t.poolSize=[2,2,2]),super(t),this.poolSize=Array.isArray(t.poolSize)?t.poolSize:[t.poolSize,t.poolSize,t.poolSize],t.strides==null)this.strides=this.poolSize;else if(Array.isArray(t.strides)){if(t.strides.length!==3)throw new F(`If the strides property of a 3D pooling layer is an Array, it is expected to have a length of 3, but received length ${t.strides.length}.`);this.strides=t.strides}else this.strides=[t.strides,t.strides,t.strides];ge(this.poolSize,"poolSize"),ge(this.strides,"strides"),this.padding=t.padding==null?"valid":t.padding,this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,ee(this.dataFormat),lr(this.padding),this.inputSpec=[new Ht({ndim:5})]}computeOutputShape(t){t=St(t);let e=this.dataFormat==="channelsFirst"?t[2]:t[1],o=this.dataFormat==="channelsFirst"?t[3]:t[2],n=this.dataFormat==="channelsFirst"?t[4]:t[3];return e=yr(e,this.poolSize[0],this.padding,this.strides[0]),o=yr(o,this.poolSize[1],this.padding,this.strides[1]),n=yr(n,this.poolSize[2],this.padding,this.strides[2]),this.dataFormat==="channelsFirst"?[t[0],t[1],e,o,n]:[t[0],e,o,n,t[4]]}call(t,e){return L(()=>(this.invokeCallHook(t,e),this.poolingFunction(ft(t),this.poolSize,this.strides,this.padding,this.dataFormat)))}getConfig(){let t={poolSize:this.poolSize,padding:this.padding,strides:this.strides,dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}},yf=class extends hx{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return ee(s),lr(n),LD(t,e,o,n,s,"max")}};yf.className="MaxPooling3D";W.registerClass(yf);var Cf=class extends hx{constructor(t){super(t)}poolingFunction(t,e,o,n,s){return ee(s),lr(n),LD(t,e,o,n,s,"avg")}};Cf.className="AveragePooling3D";W.registerClass(Cf);var gx=class extends ht{constructor(t){super(t),this.inputSpec=[new Ht({ndim:3})]}computeOutputShape(t){return[t[0],t[2]]}call(t,e){throw new dt}},wf=class extends gx{constructor(t){super(t||{})}call(t,e){return L(()=>{let o=ft(t);return fe(o,1)})}};wf.className="GlobalAveragePooling1D";W.registerClass(wf);var If=class extends gx{constructor(t){super(t||{})}call(t,e){return L(()=>{let o=ft(t);return Ze(o,1)})}};If.className="GlobalMaxPooling1D";W.registerClass(If);var xx=class extends ht{constructor(t){super(t),this.dataFormat=t.dataFormat==null?"channelsLast":t.dataFormat,ee(this.dataFormat),this.inputSpec=[new Ht({ndim:4})]}computeOutputShape(t){return t=t,this.dataFormat==="channelsLast"?[t[0],t[3]]:[t[0],t[1]]}call(t,e){throw new dt}getConfig(){let t={dataFormat:this.dataFormat},e=super.getConfig();return Object.assign(t,e),t}},vf=class extends xx{call(t,e){return L(()=>{let o=ft(t);return this.dataFormat==="channelsLast"?fe(o,[1,2]):fe(o,[2,3])})}};vf.className="GlobalAveragePooling2D";W.registerClass(vf);var Sf=class extends xx{call(t,e){return L(()=>{let o=ft(t);return this.dataFormat==="channelsLast"?Ze(o,[1,2]):Ze(o,[2,3])})}};Sf.className="GlobalMaxPooling2D";W.registerClass(Sf);var yx=class extends ht{constructor(t){super(t),this.layer=t.layer}build(t){this.built=!0}get trainable(){return this.layer!=null?this.layer.trainable:!1}set trainable(t){this.layer!=null&&(this.layer.trainable=t)}get trainableWeights(){return this.layer.trainableWeights}get nonTrainableWeights(){return this.layer.nonTrainableWeights}get updates(){return this.layer._updates}get losses(){return this.layer.losses}getWeights(){return this.layer.getWeights()}setWeights(t){this.layer.setWeights(t)}getConfig(){let t={layer:{className:this.layer.getClassName(),config:this.layer.getConfig()}},e=super.getConfig();return Object.assign(t,e),t}setFastWeightInitDuringBuild(t){super.setFastWeightInitDuringBuild(t),this.layer!=null&&this.layer.setFastWeightInitDuringBuild(t)}static fromConfig(t,e,o={}){let n=e.layer,s=br(n,o);delete e.layer;let i={layer:s};return Object.assign(i,e),new t(i)}},kf=class extends yx{constructor(t){super(t),this.supportsMasking=!0}build(t){if(t=St(t),t.length<3)throw new F(`TimeDistributed layer expects an input shape >= 3D, but received input shape ${JSON.stringify(t)}`);this.inputSpec=[{shape:t}];let e=[t[0]].concat(t.slice(2));this.layer.built||(this.layer.build(e),this.layer.built=!0),super.build(t)}computeOutputShape(t){t=St(t);let e=[t[0]].concat(t.slice(2)),o=this.layer.computeOutputShape(e),n=t[1];return[o[0],n].concat(o.slice(1))}call(t,e){return L(()=>(t=ft(t),r0((i,a)=>[ft(this.layer.call(i,e)),[]],t,[],!1,null,null,!1,!0)[1]))}};kf.className="TimeDistributed";W.registerClass(kf);function UK(r){Yo(tA,"BidirectionalMergeMode",r)}var HK="concat",Tf=class extends yx{constructor(t){super(t);let e=t.layer.getConfig(),o={};o.className=t.layer.getClassName(),o.config=e,this.forwardLayer=br(o),e.goBackwards=e.goBackwards!==!0;let n={};if(n.className=t.layer.getClassName(),n.config=e,this.backwardLayer=br(n),this.forwardLayer.name="forward_"+this.forwardLayer.name,this.backwardLayer.name="backward_"+this.backwardLayer.name,this.mergeMode=t.mergeMode===void 0?HK:t.mergeMode,UK(this.mergeMode),t.weights)throw new dt("weights support is not implemented for Bidirectional layer yet.");this._stateful=t.layer.stateful,this.returnSequences=t.layer.returnSequences,this.returnState=t.layer.returnState,this.supportsMasking=!0,this._trainable=!0,this.inputSpec=t.layer.inputSpec,this.numConstants=null}get trainable(){return this._trainable}set trainable(t){this._trainable=t,this.forwardLayer!=null&&(this.forwardLayer.trainable=t),this.backwardLayer!=null&&(this.backwardLayer.trainable=t)}getWeights(){return this.forwardLayer.getWeights().concat(this.backwardLayer.getWeights())}setWeights(t){let e=t.length,o=Math.floor(e/2);this.forwardLayer.setWeights(t.slice(0,o)),this.backwardLayer.setWeights(t.slice(o))}computeOutputShape(t){let e=this.forwardLayer.computeOutputShape(t);Array.isArray(e)&&Array.isArray(e[0])||(e=[e]),e=e;let o,n,s;return this.returnState&&(s=e.slice(1)),o=e[0],o=o,this.mergeMode==="concat"?(o[o.length-1]*=2,n=[o]):this.mergeMode==null?n=[o,o.slice()]:n=[o],this.returnState?this.mergeMode==null?n.concat(s).concat(s.slice()):[o].concat(s).concat(s.slice()):Fe(n)}apply(t,e){let o=e==null?null:e.initialState,n=e==null?null:e.constants;e==null&&(e={});let s=e0(t,o,n,this.numConstants);if(t=s.inputs,o=s.initialState,n=s.constants,Array.isArray(t)&&(o=t.slice(1),t=t[0]),(o==null||o.length===0)&&n==null)return super.apply(t,e);let i=[],a=[];if(o!=null){let c=o.length;if(c%2>0)throw new F("When passing `initialState` to a Bidrectional RNN, the state should be an Array containing the states of the underlying RNNs.");e.initialState=o,i.push(...o);let u=o.map(p=>new Ht({shape:p.shape}));this.forwardLayer.stateSpec=u.slice(0,c/2),this.backwardLayer.stateSpec=u.slice(c/2),a.push(...u)}if(n!=null)throw new dt("Support for constants in Bidirectional layers is not implemented yet.");let l=i[0]instanceof tr;for(let c of i)if(c instanceof tr!==l)throw new F("The initial state of a Bidirectional layer cannot be specified as a mix of symbolic and non-symbolic tensors");if(l){let c=[t].concat(i),u=this.inputSpec.concat(a),p=this.inputSpec;this.inputSpec=u;let f=super.apply(c,e);return this.inputSpec=p,f}else return super.apply(t,e)}call(t,e){return L(()=>{let o=e.initialState,n,s;if(o==null)n=this.forwardLayer.call(t,e),s=this.backwardLayer.call(t,e);else{let l=o.slice(0,o.length/2),c=o.slice(o.length/2);n=this.forwardLayer.call(t,Object.assign(e,{initialState:l})),s=this.backwardLayer.call(t,Object.assign(e,{initialState:c}))}let i;this.returnState&&(Array.isArray(n)&&(i=n.slice(1).concat(s.slice(1))),n=n[0],s=s[0]),this.returnSequences&&(s=Vs(s,1));let a;return this.mergeMode==="concat"?a=yc([n,s]):this.mergeMode==="sum"?a=K(n,s):this.mergeMode==="ave"?a=R(.5,K(n,s)):this.mergeMode==="mul"?a=R(n,s):this.mergeMode==null&&(a=[n,s]),this.returnState?this.mergeMode==null?a.concat(i):[a].concat(i):a})}resetStates(t){this.forwardLayer.resetStates(),this.backwardLayer.resetStates()}build(t){So(this.forwardLayer.name,()=>{this.forwardLayer.build(t)}),So(this.backwardLayer.name,()=>{this.backwardLayer.build(t)}),this.built=!0}computeMask(t,e){Array.isArray(e)&&(e=e[0]);let o;if(this.returnSequences?this.mergeMode==null?o=[e,e]:o=e:this.mergeMode==null?o=[null,null]:o=null,this.returnState){let s=this.forwardLayer.states.map(i=>null);return Array.isArray(o)?o.concat(s).concat(s):[o].concat(s).concat(s)}else return o}get trainableWeights(){return this.forwardLayer.trainableWeights.concat(this.backwardLayer.trainableWeights)}get nonTrainableWeights(){return this.forwardLayer.nonTrainableWeights.concat(this.backwardLayer.nonTrainableWeights)}setFastWeightInitDuringBuild(t){super.setFastWeightInitDuringBuild(t),this.forwardLayer!=null&&this.forwardLayer.setFastWeightInitDuringBuild(t),this.backwardLayer!=null&&this.backwardLayer.setFastWeightInitDuringBuild(t)}getConfig(){let t={mergeMode:this.mergeMode},e=super.getConfig();return Object.assign(t,e),t}static fromConfig(t,e){let o=br(e.layer);if(delete e.layer,e.numConstants!=null)throw new dt("Deserialization of a Bidirectional layer with numConstants present is not supported yet.");let n=e;return n.layer=o,new t(n)}};Tf.className="Bidirectional";W.registerClass(Tf);var Nf=class extends ht{constructor(t){super(t),this.scale=t.scale,t.offset?this.offset=t.offset:this.offset=0}getConfig(){let t={scale:this.scale,offset:this.offset},e=super.getConfig();return Object.assign(t,e),t}call(t,e){return L(()=>(t=ft(t),t.dtype!=="float32"&&(t=Je(t,"float32")),K(R(t,this.scale),this.offset)))}};Nf.className="Rescaling";W.registerClass(Nf);var{resizeBilinear:KK,cropAndResize:qK}=_r,Ef=class extends ht{constructor(t){super(t),this.height=t.height,this.width=t.width}centerCrop(t,e,o,n,s,i,a,l){return L(()=>{let c,u=!1,p=e/i,f=o/a,m=(n+e)/i,d=(s+o)/a,h=[p,f,m,d],g=[];t.rank===3?(u=!0,c=ir([t])):c=t;for(let I=0;I<c.shape[0];I++)g.push(h);let x=Tn(g,[g.length,4]),y=An(0,g.length,1,"int32"),C=qK(c,x,y,[n,s],"nearest");return u?Je(ft(Yr(C)),l):Je(C,l)})}upsize(t,e,o,n){return L(()=>{let s=KK(t,[e,o]);return Je(s,n)})}call(t,e){return L(()=>{let o=ft(t),n=o.dtype,s=o.shape,i=s[s.length-3],a=s[s.length-2],l=0;i!==this.height&&(l=Math.floor((i-this.height)/2));let c=0;return a!==this.width&&(c=Math.floor((a-this.width)/2),c===0&&(c=1)),l>=0&&c>=0?this.centerCrop(o,l,c,this.height,this.width,i,a,n):this.upsize(t,this.height,this.width,n)})}getConfig(){let t={height:this.height,width:this.width},e=super.getConfig();return Object.assign(t,e),t}computeOutputShape(t){t=St(t);let e=t.length-3,o=t.length-2;return t[e]=this.height,t[o]=this.width,t}};Ef.className="CenterCrop";W.registerClass(Ef);function PD(r,t,e,o){let n=ft(r);if(n.dtype!=="int32"&&(n=Je(n,"int32")),t==="int")return n;let s=n.shape;if(n.rank===0&&(n=we(n,-1)),t==="oneHot"&&n.shape[n.shape.length-1]!==1&&(n=we(n,-1)),n.rank>2)throw new F(`When outputMode is not int, maximum output rank is 2 Received outputMode ${t} and input shape ${s} which would result in output rank ${n.rank}.`);let i=["multiHot","oneHot"].includes(t),a=n,l;if(typeof o<"u"&&t==="count"?l=Om(a,o,e,i):l=Om(a,[],e,i),t!=="tfIdf")return l;if(o)return R(l,o);throw new F("When outputMode is 'tfIdf', weights must be provided.")}var $f=class extends ht{constructor(t){super(t),this.numTokens=t.numTokens,t.outputMode?this.outputMode=t.outputMode:this.outputMode="multiHot"}getConfig(){let t={numTokens:this.numTokens,outputMode:this.outputMode},e=super.getConfig();return Object.assign(t,e),t}computeOutputShape(t){return t=St(t),t==null?[this.numTokens]:this.outputMode==="oneHot"&&t[t.length-1]!==1?(t.push(this.numTokens),t):(t[t.length-1]=this.numTokens,t)}call(t,e){return L(()=>{t=ft(t),t.dtype!=="int32"&&(t=Je(t,"int32"));let o;if(typeof e.countWeights<"u"){if(this.outputMode!=="count")throw new F(`countWeights is not used when outputMode !== count.
              Received countWeights=${e.countWeights}`);o=ft(e.countWeights)}let n=Ze(t),s=Nl(t),i=be(this.numTokens,n).bufferSync().get(0),a=Fr(s,0).bufferSync().get(0);if(!(i&&a))throw new F(`Input values must be between 0 < values <= numTokens with numTokens=${this.numTokens}`);return PD(t,this.outputMode,this.numTokens,o)})}};$f.className="CategoryEncoding";W.registerClass($f);var XK=["bilinear","nearest"],zD=new Set(XK),Af=class extends ht{constructor(t){if(super(t),this.height=t.height,this.width=t.width,t.interpolation)if(zD.has(t.interpolation))this.interpolation=t.interpolation;else throw new F(`Invalid interpolation parameter: ${t.interpolation} is not implemented`);else this.interpolation="bilinear";this.cropToAspectRatio=!!t.cropToAspectRatio}computeOutputShape(t){t=St(t);let e=t[2];return[this.height,this.width,e]}getConfig(){let t={height:this.height,width:this.width,interpolation:this.interpolation,cropToAspectRatio:this.cropToAspectRatio},e=super.getConfig();return Object.assign(t,e),t}call(t,e){return L(()=>{let o=[this.height,this.width];if(this.interpolation==="bilinear")return _r.resizeBilinear(t,o,!this.cropToAspectRatio);if(this.interpolation==="nearest")return _r.resizeNearestNeighbor(t,o,!this.cropToAspectRatio);throw new Error(`Interpolation is ${this.interpolation} but only ${[...zD]} are supported`)})}};Af.className="Resizing";W.registerClass(Af);var Rf=class{constructor(t){this.seed=t}next(){if(this.seed!==void 0)return this.seed++}};Rf.className="RandomSeed";var Df=class extends ht{constructor(t){super(t),this.randomGenerator=new Rf(t.seed)}getConfig(){let t={seed:this.randomGenerator.seed},e=super.getConfig();return Object.assign(t,e),t}};Df.className="BaseRandomLayer";var YK=["bilinear","nearest"],BD=new Set(YK),Ff=class extends Df{constructor(t){super(t);let{factor:e,interpolation:o="bilinear"}=t;if(this.factor=e,Array.isArray(this.factor)&&this.factor.length===2)this.widthLower=this.factor[0],this.widthUpper=this.factor[1];else if(!Array.isArray(this.factor)&&this.factor>0)this.widthLower=-this.factor,this.widthUpper=this.factor;else throw new F(`Invalid factor: ${this.factor}. Must be positive number or tuple of 2 numbers`);if(this.widthLower<-1||this.widthUpper<-1)throw new F(`factor must have values larger than -1. Got: ${this.factor}`);if(this.widthUpper<this.widthLower)throw new F(`factor cannot have upper bound less than lower bound.
        Got upper bound: ${this.widthUpper}.
        Got lower bound: ${this.widthLower}
      `);if(o)if(BD.has(o))this.interpolation=o;else throw new F(`Invalid interpolation parameter: ${o} is not implemented`)}getConfig(){let t={factor:this.factor,interpolation:this.interpolation},e=super.getConfig();return Object.assign(t,e),t}computeOutputShape(t){t=St(t);let e=t[2];return[this.imgHeight,-1,e]}call(t,e){return L(()=>{let o=ft(t);this.imgHeight=o.shape[o.shape.length-3];let n=o.shape[o.shape.length-2];this.widthFactor=xo([1],1+this.widthLower,1+this.widthUpper,"float32",this.randomGenerator.next());let s=this.widthFactor.dataSync()[0]*n;s=Math.round(s);let i=[this.imgHeight,s];switch(this.interpolation){case"bilinear":return _r.resizeBilinear(t,i);case"nearest":return _r.resizeNearestNeighbor(t,i);default:throw new Error(`Interpolation is ${this.interpolation}
          but only ${[...BD]} are supported`)}})}};Ff.className="RandomWidth";W.registerClass(Ff);var VD,rq=self.location.href.replace(/[^/]*$/,""),oq=(async()=>{let r=!1;try{r=typeof OffscreenCanvas<"u"&&await wm("webgl")}catch{}r||await wm("cpu"),await z0(),VD=await jg(rq+"skin.json")})();onmessage=async({data:r})=>{try{await oq;let t=performance.now(),e=new OffscreenCanvas(224,224).getContext("2d");e.drawImage(r,0,0,224,224),r.close();let o=e.getImageData(0,0,224,224),n=L(()=>VD.predict(we(et(X(Jm.fromPixels(o),"float32"),bt(255)),0))),s=await n.data();n.dispose(),postMessage({bare:s[1]+s[3],all:[...s],ms:performance.now()-t,on:Im()})}catch(t){postMessage({error:String(t)})}};})();
/*! Bundled license information:

@tensorflow/tfjs-core/dist/backends/backend.js:
@tensorflow/tfjs-core/dist/util_base.js:
@tensorflow/tfjs-core/dist/global_util.js:
@tensorflow/tfjs-core/dist/ops/complex.js:
@tensorflow/tfjs-core/dist/ops/clone.js:
@tensorflow/tfjs-core/dist/ops/add.js:
@tensorflow/tfjs-core/dist/ops/floorDiv.js:
@tensorflow/tfjs-core/dist/ops/div.js:
@tensorflow/tfjs-core/dist/ops/mul.js:
@tensorflow/tfjs-core/dist/ops/all.js:
@tensorflow/tfjs-core/dist/ops/any.js:
@tensorflow/tfjs-core/dist/ops/conv_util.js:
@tensorflow/tfjs-core/dist/ops/reshape.js:
@tensorflow/tfjs-core/dist/ops/avg_pool.js:
@tensorflow/tfjs-core/dist/ops/avg_pool_3d.js:
@tensorflow/tfjs-core/dist/ops/concat.js:
@tensorflow/tfjs-core/dist/ops/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/batch_to_space_nd.js:
@tensorflow/tfjs-core/dist/ops/batchnorm.js:
@tensorflow/tfjs-core/dist/ops/bincount.js:
@tensorflow/tfjs-core/dist/ops/broadcast_to.js:
@tensorflow/tfjs-core/dist/ops/fill.js:
@tensorflow/tfjs-core/dist/ops/conv2d.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/conv3d.js:
@tensorflow/tfjs-core/dist/ops/conv3d_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/dense_bincount.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/equal.js:
@tensorflow/tfjs-core/dist/ops/where.js:
@tensorflow/tfjs-core/dist/ops/elu.js:
@tensorflow/tfjs-core/dist/ops/max.js:
@tensorflow/tfjs-core/dist/ops/pow.js:
@tensorflow/tfjs-core/dist/ops/expand_dims.js:
@tensorflow/tfjs-core/dist/ops/tile.js:
@tensorflow/tfjs-core/dist/ops/eye.js:
@tensorflow/tfjs-core/dist/ops/greater.js:
@tensorflow/tfjs-core/dist/ops/greater_equal.js:
@tensorflow/tfjs-core/dist/ops/imag.js:
@tensorflow/tfjs-core/dist/ops/leaky_relu.js:
@tensorflow/tfjs-core/dist/ops/less.js:
@tensorflow/tfjs-core/dist/ops/less_equal.js:
@tensorflow/tfjs-core/dist/ops/sub.js:
@tensorflow/tfjs-core/dist/ops/log_sum_exp.js:
@tensorflow/tfjs-core/dist/ops/logical_and.js:
@tensorflow/tfjs-core/dist/ops/logical_not.js:
@tensorflow/tfjs-core/dist/ops/max_pool.js:
@tensorflow/tfjs-core/dist/ops/max_pool_3d.js:
@tensorflow/tfjs-core/dist/ops/maximum.js:
@tensorflow/tfjs-core/dist/ops/minimum.js:
@tensorflow/tfjs-core/dist/ops/moments.js:
@tensorflow/tfjs-core/dist/ops/not_equal.js:
@tensorflow/tfjs-core/dist/ops/one_hot.js:
@tensorflow/tfjs-core/dist/ops/pad.js:
@tensorflow/tfjs-core/dist/ops/space_to_batch_nd.js:
@tensorflow/tfjs-core/dist/ops/prelu.js:
@tensorflow/tfjs-core/dist/ops/random_normal.js:
@tensorflow/tfjs-core/dist/ops/random_uniform.js:
@tensorflow/tfjs-core/dist/ops/real.js:
@tensorflow/tfjs-core/dist/ops/relu.js:
@tensorflow/tfjs-core/dist/ops/relu6.js:
@tensorflow/tfjs-core/dist/ops/selu.js:
@tensorflow/tfjs-core/dist/ops/split.js:
@tensorflow/tfjs-core/dist/ops/squeeze.js:
@tensorflow/tfjs-core/dist/ops/stack.js:
@tensorflow/tfjs-core/dist/ops/truncated_normal.js:
@tensorflow/tfjs-core/dist/ops/unsorted_segment_sum.js:
@tensorflow/tfjs-core/dist/ops/unstack.js:
@tensorflow/tfjs-core/dist/ops/conv2d_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_filter.js:
@tensorflow/tfjs-core/dist/ops/depthwise_conv2d_native_backprop_input.js:
@tensorflow/tfjs-core/dist/ops/image/crop_and_resize.js:
@tensorflow/tfjs-core/dist/ops/image/flip_left_right.js:
@tensorflow/tfjs-core/dist/ops/image/rotate_with_offset.js:
@tensorflow/tfjs-core/dist/ops/nonmax_util.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_impl.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded_async.js:
@tensorflow/tfjs-core/dist/ops/image/resize_bilinear.js:
@tensorflow/tfjs-core/dist/ops/image/resize_nearest_neighbor.js:
@tensorflow/tfjs-core/dist/ops/linalg/band_part.js:
@tensorflow/tfjs-core/dist/ops/linalg/gram_schmidt.js:
@tensorflow/tfjs-core/dist/ops/linalg/qr.js:
@tensorflow/tfjs-core/dist/ops/ops.js:
@tensorflow/tfjs-core/dist/ops/rotate_util.js:
@tensorflow/tfjs-core/dist/backends/kernel_impls.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-cpu/dist/utils/zeros_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Real.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Add.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Less.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Scatter_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique_impl.js:
@tensorflow/tfjs-backend-cpu/dist/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/kernel_funcs_utils.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-webgl/dist/mean_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reduce.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Add.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/All.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Any.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/arg_min_max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Real.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/int.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-webgl/dist/flip_left_right_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Less.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Min.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Range.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-webgl/dist/rotate_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Round.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Select.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Step.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-webgl/dist/index.js:
@tensorflow/tfjs-backend-cpu/dist/base.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-cpu/dist/utils/fused_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/All.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Any.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-cpu/dist/utils/pool_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2DBackpropFilter.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Dilation2DBackpropInput.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-cpu/dist/utils/fft_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Min.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Select.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-cpu/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-cpu/dist/index.js:
@tensorflow/tfjs-core/dist/gradients/Abs_grad.js:
@tensorflow/tfjs-core/dist/gradients/Acos_grad.js:
@tensorflow/tfjs-core/dist/gradients/Acosh_grad.js:
@tensorflow/tfjs-core/dist/gradients/Add_grad.js:
@tensorflow/tfjs-core/dist/gradients/AddN_grad.js:
@tensorflow/tfjs-core/dist/gradients/Asin_grad.js:
@tensorflow/tfjs-core/dist/gradients/Asinh_grad.js:
@tensorflow/tfjs-core/dist/gradients/Atan2_grad.js:
@tensorflow/tfjs-core/dist/gradients/Atan_grad.js:
@tensorflow/tfjs-core/dist/gradients/Atanh_grad.js:
@tensorflow/tfjs-core/dist/ops/avg_pool_3d_grad.js:
@tensorflow/tfjs-core/dist/gradients/AvgPool3D_grad.js:
@tensorflow/tfjs-core/dist/ops/avg_pool_grad.js:
@tensorflow/tfjs-core/dist/gradients/AvgPool_grad.js:
@tensorflow/tfjs-core/dist/gradients/BatchMatMul_grad.js:
@tensorflow/tfjs-core/dist/gradients/BatchToSpaceND_grad.js:
@tensorflow/tfjs-core/dist/gradients/BroadcastTo_grad.js:
@tensorflow/tfjs-core/dist/gradients/Cast_grad.js:
@tensorflow/tfjs-core/dist/gradients/Ceil_grad.js:
@tensorflow/tfjs-core/dist/gradients/ClipByValue_grad.js:
@tensorflow/tfjs-core/dist/gradients/ComplexAbs_grad.js:
@tensorflow/tfjs-core/dist/gradients/Concat_grad.js:
@tensorflow/tfjs-core/dist/gradients/Conv2D_grad.js:
@tensorflow/tfjs-core/dist/gradients/Conv2DBackpropInput_grad.js:
@tensorflow/tfjs-core/dist/ops/conv3d_backprop_filter.js:
@tensorflow/tfjs-core/dist/gradients/Conv3D_grad.js:
@tensorflow/tfjs-core/dist/gradients/Cos_grad.js:
@tensorflow/tfjs-core/dist/gradients/Cosh_grad.js:
@tensorflow/tfjs-core/dist/gradients/Cumsum_grad.js:
@tensorflow/tfjs-core/dist/gradients/DepthwiseConv2dNative_grad.js:
@tensorflow/tfjs-core/dist/gradients/Dilation2D_grad.js:
@tensorflow/tfjs-core/dist/gradients/Elu_grad.js:
@tensorflow/tfjs-core/dist/gradients/Erf_grad.js:
@tensorflow/tfjs-core/dist/gradients/Exp_grad.js:
@tensorflow/tfjs-core/dist/gradients/ExpandDims_grad.js:
@tensorflow/tfjs-core/dist/gradients/Expm1_grad.js:
@tensorflow/tfjs-core/dist/gradients/Floor_grad.js:
@tensorflow/tfjs-core/dist/gradients/FloorDiv_grad.js:
@tensorflow/tfjs-core/dist/gradients/FusedBatchNorm_grad.js:
@tensorflow/tfjs-core/dist/gradients/GatherV2_grad.js:
@tensorflow/tfjs-core/dist/gradients/GreaterEqual_grad.js:
@tensorflow/tfjs-core/dist/gradients/Identity_grad.js:
@tensorflow/tfjs-core/dist/gradients/IsFinite_grad.js:
@tensorflow/tfjs-core/dist/gradients/IsInf_grad.js:
@tensorflow/tfjs-core/dist/gradients/IsNan_grad.js:
@tensorflow/tfjs-core/dist/gradients/LeakyRelu_grad.js:
@tensorflow/tfjs-core/dist/gradients/Log1p_grad.js:
@tensorflow/tfjs-core/dist/gradients/Log_grad.js:
@tensorflow/tfjs-core/dist/gradients/LogSoftmax_grad.js:
@tensorflow/tfjs-core/dist/ops/local_response_normalization_backprop.js:
@tensorflow/tfjs-core/dist/gradients/LRN_grad.js:
@tensorflow/tfjs-core/dist/gradients/min_max_grad_util.js:
@tensorflow/tfjs-core/dist/gradients/Max_grad.js:
@tensorflow/tfjs-core/dist/gradients/Maximum_grad.js:
@tensorflow/tfjs-core/dist/ops/max_pool_3d_grad.js:
@tensorflow/tfjs-core/dist/gradients/MaxPool3D_grad.js:
@tensorflow/tfjs-core/dist/ops/max_pool_grad.js:
@tensorflow/tfjs-core/dist/gradients/MaxPool_grad.js:
@tensorflow/tfjs-core/dist/gradients/Mean_grad.js:
@tensorflow/tfjs-core/dist/gradients/Min_grad.js:
@tensorflow/tfjs-core/dist/gradients/Minimum_grad.js:
@tensorflow/tfjs-core/dist/gradients/MirrorPad_grad.js:
@tensorflow/tfjs-core/dist/gradients/Mod_grad.js:
@tensorflow/tfjs-core/dist/gradients/Multiply_grad.js:
@tensorflow/tfjs-core/dist/gradients/Neg_grad.js:
@tensorflow/tfjs-core/dist/gradients/OneHot_grad.js:
@tensorflow/tfjs-core/dist/gradients/OnesLike_grad.js:
@tensorflow/tfjs-core/dist/gradients/Pack_grad.js:
@tensorflow/tfjs-core/dist/gradients/PadV2_grad.js:
@tensorflow/tfjs-core/dist/gradients/Pow_grad.js:
@tensorflow/tfjs-core/dist/gradients/Prelu_grad.js:
@tensorflow/tfjs-core/dist/gradients/RealDiv_grad.js:
@tensorflow/tfjs-core/dist/gradients/Reciprocal_grad.js:
@tensorflow/tfjs-core/dist/gradients/Relu6_grad.js:
@tensorflow/tfjs-core/dist/gradients/Relu_grad.js:
@tensorflow/tfjs-core/dist/gradients/ResizeBilinear_grad.js:
@tensorflow/tfjs-core/dist/gradients/ResizeNearestNeighbor_grad.js:
@tensorflow/tfjs-core/dist/gradients/Reverse_grad.js:
@tensorflow/tfjs-core/dist/gradients/Round_grad.js:
@tensorflow/tfjs-core/dist/gradients/Rsqrt_grad.js:
@tensorflow/tfjs-core/dist/gradients/Select_grad.js:
@tensorflow/tfjs-core/dist/gradients/Selu_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sigmoid_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sign_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sin_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sinh_grad.js:
@tensorflow/tfjs-core/dist/gradients/Slice_grad.js:
@tensorflow/tfjs-core/dist/gradients/Softmax_grad.js:
@tensorflow/tfjs-core/dist/gradients/Softplus_grad.js:
@tensorflow/tfjs-core/dist/gradients/SpaceToBatchND_grad.js:
@tensorflow/tfjs-core/dist/gradients/SplitV_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sqrt_grad.js:
@tensorflow/tfjs-core/dist/gradients/SquaredDifference_grad.js:
@tensorflow/tfjs-core/dist/gradients/Step_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sub_grad.js:
@tensorflow/tfjs-core/dist/gradients/Tan_grad.js:
@tensorflow/tfjs-core/dist/gradients/Tanh_grad.js:
@tensorflow/tfjs-core/dist/gradients/Tile_grad.js:
@tensorflow/tfjs-core/dist/gradients/Transpose_grad.js:
@tensorflow/tfjs-core/dist/gradients/UnsortedSegmentSum_grad.js:
@tensorflow/tfjs-core/dist/gradients/ZerosLike_grad.js:
@tensorflow/tfjs-core/dist/register_all_gradients.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/environment.js:
@tensorflow/tfjs-core/dist/util.js:
@tensorflow/tfjs-core/dist/tape.js:
@tensorflow/tfjs-core/dist/tensor.js:
@tensorflow/tfjs-core/dist/types.js:
@tensorflow/tfjs-core/dist/device_util.js:
@tensorflow/tfjs-core/dist/ops/broadcast_util.js:
@tensorflow/tfjs-core/dist/ops/axis_util.js:
@tensorflow/tfjs-core/dist/browser_util.js:
@tensorflow/tfjs-core/dist/ops/concat_util.js:
@tensorflow/tfjs-core/dist/ops/reduce_util.js:
@tensorflow/tfjs-core/dist/index.js:
@tensorflow/tfjs-backend-webgl/dist/tex_util.js:
@tensorflow/tfjs-backend-webgl/dist/webgl_util.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_math.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_util.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_context.js:
@tensorflow/tfjs-backend-webgl/dist/texture_manager.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/backend_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reduce_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pool_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/avg_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/crop_and_resize_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/dilation_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/gather_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/max_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/multinomial_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/onehot_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/select_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/strided_slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/tile_gpu.js:
  (**
   * @license
   * Copyright 2017 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/log.js:
@tensorflow/tfjs-core/dist/profiler.js:
@tensorflow/tfjs-core/dist/tensor_format.js:
@tensorflow/tfjs-core/dist/tensor_util.js:
@tensorflow/tfjs-core/dist/engine.js:
@tensorflow/tfjs-core/dist/tensor_util_env.js:
@tensorflow/tfjs-core/dist/ops/operation.js:
@tensorflow/tfjs-core/dist/ops/tensor_ops_util.js:
@tensorflow/tfjs-core/dist/ops/tensor.js:
@tensorflow/tfjs-core/dist/io/types.js:
@tensorflow/tfjs-core/dist/globals.js:
@tensorflow/tfjs-core/dist/io/io_utils.js:
@tensorflow/tfjs-core/dist/io/router_registry.js:
@tensorflow/tfjs-core/dist/io/indexed_db.js:
@tensorflow/tfjs-core/dist/io/local_storage.js:
@tensorflow/tfjs-core/dist/io/model_management.js:
@tensorflow/tfjs-core/dist/ops/abs.js:
@tensorflow/tfjs-core/dist/ops/sigmoid.js:
@tensorflow/tfjs-core/dist/ops/slice.js:
@tensorflow/tfjs-core/dist/ops/tanh.js:
@tensorflow/tfjs-core/dist/ops/clip_by_value.js:
@tensorflow/tfjs-core/dist/ops/cos.js:
@tensorflow/tfjs-core/dist/ops/cosh.js:
@tensorflow/tfjs-core/dist/ops/cumsum.js:
@tensorflow/tfjs-core/dist/ops/zeros_like.js:
@tensorflow/tfjs-core/dist/ops/erf.js:
@tensorflow/tfjs-core/dist/ops/scalar.js:
@tensorflow/tfjs-core/dist/ops/sqrt.js:
@tensorflow/tfjs-core/dist/ops/sum.js:
@tensorflow/tfjs-core/dist/ops/norm.js:
@tensorflow/tfjs-core/dist/ops/exp.js:
@tensorflow/tfjs-core/dist/ops/floor.js:
@tensorflow/tfjs-core/dist/ops/gather.js:
@tensorflow/tfjs-core/dist/ops/log.js:
@tensorflow/tfjs-core/dist/ops/log1p.js:
@tensorflow/tfjs-core/dist/gradients.js:
@tensorflow/tfjs-core/dist/ops/neg.js:
@tensorflow/tfjs-core/dist/ops/softplus.js:
@tensorflow/tfjs-core/dist/ops/zeros.js:
@tensorflow/tfjs-core/dist/ops/ones.js:
@tensorflow/tfjs-core/dist/ops/ones_like.js:
@tensorflow/tfjs-core/dist/ops/rand_util.js:
@tensorflow/tfjs-core/dist/ops/range.js:
@tensorflow/tfjs-core/dist/ops/reverse.js:
@tensorflow/tfjs-core/dist/ops/round.js:
@tensorflow/tfjs-core/dist/ops/rsqrt.js:
@tensorflow/tfjs-core/dist/ops/sin.js:
@tensorflow/tfjs-core/dist/ops/sinh.js:
@tensorflow/tfjs-core/dist/ops/slice1d.js:
@tensorflow/tfjs-core/dist/ops/slice2d.js:
@tensorflow/tfjs-core/dist/ops/slice3d.js:
@tensorflow/tfjs-core/dist/ops/slice4d.js:
@tensorflow/tfjs-core/dist/ops/softmax.js:
@tensorflow/tfjs-core/dist/ops/step.js:
@tensorflow/tfjs-core/dist/ops/tensor1d.js:
@tensorflow/tfjs-core/dist/ops/tensor2d.js:
@tensorflow/tfjs-core/dist/ops/tensor3d.js:
@tensorflow/tfjs-core/dist/ops/variable.js:
@tensorflow/tfjs-core/dist/backends/where_impl.js:
@tensorflow/tfjs-core/dist/ops/transpose.js:
@tensorflow/tfjs-core/dist/ops/dropout.js:
@tensorflow/tfjs-core/dist/serialization.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adadelta_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adagrad_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adam_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adamax_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/sgd_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/momentum_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/rmsprop_optimizer.js:
@tensorflow/tfjs-core/dist/io/browser_files.js:
@tensorflow/tfjs-core/dist/io/weights_loader.js:
@tensorflow/tfjs-core/dist/io/http.js:
@tensorflow/tfjs-core/dist/io/passthrough.js:
@tensorflow/tfjs-core/dist/io/io.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer_constructors.js:
@tensorflow/tfjs-core/dist/train.js:
@tensorflow/tfjs-core/dist/ops/array_ops_util.js:
@tensorflow/tfjs-core/dist/ops/selu_util.js:
@tensorflow/tfjs-core/dist/ops/erf_util.js:
@tensorflow/tfjs-core/dist/backends/complex_util.js:
@tensorflow/tfjs-core/dist/ops/segment_util.js:
@tensorflow/tfjs-core/dist/backends/backend_util.js:
@tensorflow/tfjs-backend-webgl/dist/canvas_util.js:
@tensorflow/tfjs-backend-webgl/dist/glsl_version.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler_util.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/packing_util.js:
@tensorflow/tfjs-backend-webgl/dist/pack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reshape_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unpack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mulmat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_complex_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/complex_abs_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/depth_to_space_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/fft_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_grad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/segment_gpu.js:
  (**
   * @license
   * Copyright 2018 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/kernel_registry.js:
@tensorflow/tfjs-core/dist/flags.js:
@tensorflow/tfjs-core/dist/platforms/platform_browser.js:
@tensorflow/tfjs-core/dist/platforms/platform_node.js:
@tensorflow/tfjs-core/dist/ops/square.js:
@tensorflow/tfjs-core/dist/ops/dropout_util.js:
@tensorflow/tfjs-core/dist/ops/fused_util.js:
@tensorflow/tfjs-core/dist/ops/fused/conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/depthwise_conv2d.js:
@tensorflow/tfjs-core/dist/ops/fused/mat_mul.js:
@tensorflow/tfjs-core/dist/ops/fused_ops.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_util.js:
@tensorflow/tfjs-core/dist/io/progress.js:
@tensorflow/tfjs-core/dist/ops/browser.js:
@tensorflow/tfjs-backend-webgl/dist/flags_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-cpu/dist/cpu_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile_impl.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/im2col_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/diag_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/fill_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Square.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Square.js:
@tensorflow/tfjs-core/dist/gradients/Square_grad.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/platforms/is_typed_array_browser.js:
@tensorflow/tfjs-core/dist/ops/image/rgb_to_grayscale.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StaticRegexReplace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StaticRegexReplace.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Draw.js:
  (**
   * @license
   * Copyright 2023 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/hash_util.js:
@tensorflow/tfjs-core/dist/ops/einsum.js:
@tensorflow/tfjs-core/dist/ops/image/grayscale_to_rgb.js:
@tensorflow/tfjs-core/dist/ops/image/transform.js:
@tensorflow/tfjs-core/dist/ops/slice_util.js:
@tensorflow/tfjs-core/dist/backends/einsum_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_reduction_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd_Impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentReduction_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-webgl/dist/transform_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transform.js:
@tensorflow/tfjs-backend-cpu/dist/backend_cpu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transform.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/buffer.js:
@tensorflow/tfjs-core/dist/ops/cast.js:
@tensorflow/tfjs-core/dist/ops/print.js:
@tensorflow/tfjs-core/dist/base_side_effects.js:
@tensorflow/tfjs-core/dist/ops/arg_max.js:
@tensorflow/tfjs-core/dist/ops/min.js:
@tensorflow/tfjs-core/dist/ops/log_softmax.js:
@tensorflow/tfjs-core/dist/ops/mean.js:
@tensorflow/tfjs-core/dist/base.js:
@tensorflow/tfjs-backend-webgl/dist/base.js:
@tensorflow/tfjs-core/dist/gradients/ArgMax_grad.js:
@tensorflow/tfjs-core/dist/gradients/ArgMin_grad.js:
@tensorflow/tfjs-core/dist/gradients/Reshape_grad.js:
@tensorflow/tfjs-core/dist/gradients/Sum_grad.js:
@tensorflow/tfjs-core/dist/gradients/Unpack_grad.js:
  (**
   * @license
   * Copyright 2020 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/cumprod.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the 'License');
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an 'AS IS' BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/image/threshold.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/optimizers/register_optimizers.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedRange_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedRange.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedRange.js:
  (**
   * @license
   * Copyright 2022 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/ragged_to_dense_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor_impl.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-webgl/dist/search_sorted_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TensorScatterUpdate.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SearchSorted_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TensorScatterUpdate.js:
@tensorflow/tfjs-layers/dist/flags_layers.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-cpu/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unique.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Round.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Step.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an AS IS BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-layers/dist/errors.js:
@tensorflow/tfjs-layers/dist/utils/generic_utils.js:
@tensorflow/tfjs-layers/dist/backend/state.js:
@tensorflow/tfjs-layers/dist/keras_format/common.js:
@tensorflow/tfjs-layers/dist/common.js:
@tensorflow/tfjs-layers/dist/utils/math_utils.js:
@tensorflow/tfjs-layers/dist/backend/common.js:
@tensorflow/tfjs-layers/dist/backend/tfjs_backend.js:
@tensorflow/tfjs-layers/dist/keras_format/initializer_config.js:
@tensorflow/tfjs-layers/dist/initializers.js:
@tensorflow/tfjs-layers/dist/utils/types_utils.js:
@tensorflow/tfjs-layers/dist/utils/variable_utils.js:
@tensorflow/tfjs-layers/dist/variables.js:
@tensorflow/tfjs-layers/dist/engine/topology.js:
@tensorflow/tfjs-layers/dist/engine/input_layer.js:
@tensorflow/tfjs-layers/dist/engine/executor.js:
@tensorflow/tfjs-layers/dist/constraints.js:
@tensorflow/tfjs-layers/dist/exports_constraints.js:
@tensorflow/tfjs-layers/dist/exports_initializers.js:
@tensorflow/tfjs-layers/dist/logs.js:
@tensorflow/tfjs-layers/dist/base_callbacks.js:
@tensorflow/tfjs-layers/dist/layers/serialization.js:
@tensorflow/tfjs-layers/dist/losses.js:
@tensorflow/tfjs-layers/dist/metrics.js:
@tensorflow/tfjs-layers/dist/optimizers.js:
@tensorflow/tfjs-layers/dist/utils/layer_utils.js:
@tensorflow/tfjs-layers/dist/utils/serialization_utils.js:
@tensorflow/tfjs-layers/dist/engine/container.js:
@tensorflow/tfjs-layers/dist/engine/training_utils.js:
@tensorflow/tfjs-layers/dist/engine/training_dataset.js:
@tensorflow/tfjs-layers/dist/engine/training_tensors.js:
@tensorflow/tfjs-layers/dist/engine/training.js:
@tensorflow/tfjs-layers/dist/models.js:
@tensorflow/tfjs-layers/dist/exports.js:
@tensorflow/tfjs-layers/dist/activations.js:
@tensorflow/tfjs-layers/dist/regularizers.js:
@tensorflow/tfjs-layers/dist/layers/advanced_activations.js:
@tensorflow/tfjs-layers/dist/utils/conv_utils.js:
@tensorflow/tfjs-layers/dist/layers/convolutional.js:
@tensorflow/tfjs-layers/dist/layers/convolutional_depthwise.js:
@tensorflow/tfjs-layers/dist/layers/recurrent.js:
@tensorflow/tfjs-layers/dist/layers/core.js:
@tensorflow/tfjs-layers/dist/layers/embeddings.js:
@tensorflow/tfjs-layers/dist/layers/merge.js:
@tensorflow/tfjs-layers/dist/layers/noise.js:
@tensorflow/tfjs-layers/dist/layers/normalization.js:
@tensorflow/tfjs-layers/dist/layers/padding.js:
@tensorflow/tfjs-layers/dist/layers/pooling.js:
@tensorflow/tfjs-layers/dist/layers/wrappers.js:
@tensorflow/tfjs-layers/dist/exports_layers.js:
@tensorflow/tfjs-layers/dist/exports_models.js:
@tensorflow/tfjs-layers/dist/exports_regularizers.js:
@tensorflow/tfjs-layers/dist/callbacks.js:
@tensorflow/tfjs-layers/dist/index.js:
  (**
   * @license
   * Copyright 2018 Google LLC
   *
   * Use of this source code is governed by an MIT-style
   * license that can be found in the LICENSE file or at
   * https://opensource.org/licenses/MIT.
   * =============================================================================
   *)

@tensorflow/tfjs-layers/dist/utils/executor_utils.js:
  (**
   * @license
   * Copyright 2022 Google LLC
   *
   * Use of this source code is governed by an MIT-style
   * license that can be found in the LICENSE file or at
   * https://opensource.org/licenses/MIT.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/gradients/Prod_grad.js:
  (**
   * @license
   * Copyright 2022 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-layers/dist/user_defined_metadata.js:
  (**
   * @license
   * Copyright 2019 Google LLC
   *
   * Use of this source code is governed by an MIT-style
   * license that can be found in the LICENSE file or at
   * https://opensource.org/licenses/MIT.
   * =============================================================================
   *)

@tensorflow/tfjs-layers/dist/version.js:
  (** @license See the LICENSE file. *)

@tensorflow/tfjs-layers/dist/layers/convolutional_recurrent.js:
  (**
   * @license
   * Copyright 2020 Google LLC
   *
   * Use of this source code is governed by an MIT-style
   * license that can be found in the LICENSE file or at
   * https://opensource.org/licenses/MIT.
   * =============================================================================
   *)

@tensorflow/tfjs-layers/dist/layers/preprocessing/image_preprocessing.js:
@tensorflow/tfjs-layers/dist/layers/preprocessing/center_crop.js:
@tensorflow/tfjs-layers/dist/layers/preprocessing/preprocessing_utils.js:
@tensorflow/tfjs-layers/dist/layers/preprocessing/category_encoding.js:
@tensorflow/tfjs-layers/dist/layers/preprocessing/image_resizing.js:
  (**
   * @license
   * Copyright 2022 CodeSmith LLC
   *
   * Use of this source code is governed by an MIT-style
   * license that can be found in the LICENSE file or at
   * https://opensource.org/licenses/MIT.
   * =============================================================================
   *)

@tensorflow/tfjs-layers/dist/backend/random_seed.js:
@tensorflow/tfjs-layers/dist/engine/base_random_layer.js:
@tensorflow/tfjs-layers/dist/layers/preprocessing/random_width.js:
  (**
   * @license
   * Copyright 2023 CodeSmith LLC
   *
   * Use of this source code is governed by an MIT-style
   * license that can be found in the LICENSE file or at
   * https://opensource.org/licenses/MIT.
   * =============================================================================
   *)
*/
