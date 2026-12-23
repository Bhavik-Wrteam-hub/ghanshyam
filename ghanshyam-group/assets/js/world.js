/* The 3D world. Built from tools/world/src (do not edit here). Uses three.js (MIT, threejs.org) and meshoptimizer (MIT). */
(()=>{var Nl=0,qo=1,Fl=2;var Is=1,Ol=2,Ki=3,dn=0,Ut=1,Jt=2,Mn=0,wn=1,ai=2,Xo=3,Zo=4,sa=5;var yi=100,Ul=101,zl=102,kl=103,ra=104,Bl=200,aa=201,Vl=202,Gl=203,jo=204,Yo=205,Wl=206,Hl=207,ql=208,Xl=209,Zl=210,jl=211,Yl=212,Kl=213,Jl=214,Ar=0,Er=1,Rr=2,Wi=3,Cr=4,Pr=5,Ir=6,Lr=7,Ko=0,Ql=1,$l=2,fn=0,Jo=1,Qo=2,$o=3,ec=4,tc=5,nc=6,ic=7;var sc=300,Zn=301,oi=302,Ls=303,Ds=304,bi=1e3,hn=1001,Dr=1002,xt=1003,oa=1004;var rc=1005;var St=1006,eh=1007;var pn=1008;var zt=1009,ac=1010,oc=1011,Ji=1012,ca=1013,Tn=1014,rn=1015,an=1016,la=1017,ha=1018,Si=1020,cc=35902,lc=35899,hc=1021,uc=1022,An=1023,Ln=1026,On=1027,ua=1028,da=1029,ci=1030,fa=1031;var pa=1033,Ns=33776,Fs=33777,Os=33778,Us=33779,ma=35840,ga=35841,va=35842,xa=35843,ba=36196,_a=37492,ya=37496,Sa=37488,Ma=37489,zs=37490,wa=37491,Ta=37808,Aa=37809,Ea=37810,Ra=37811,Ca=37812,Pa=37813,Ia=37814,La=37815,Da=37816,Na=37817,Fa=37818,Oa=37819,Ua=37820,za=37821,ka=36492,Ba=36494,Va=36495,Ga=36283,Wa=36284,ks=36285,Ha=36286;var ls=2300,Nr=2301,wr=2302,zo=2303,ko=2400,Bo=2401,Vo=2402;var th=3200;var dc=0,nh=1,on="",Ft="srgb",hs="srgb-linear",us="linear",ot="srgb";var Tr=7680;var ih=519,sh=512,rh=513,ah=514,fc=515,oh=516,ch=517,pc=518,mc=519,lh=35044;var gc="300 es",un=2e3,ds=2001;function Au(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Eu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Eu.Float16Array=Float16Array);function Ru(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function hh(){let i=fs("canvas");return i.style.display="block",i}var sl={},Hi=null;function vc(...i){let e="THREE."+i.shift();Hi?Hi("log",e,...i):console.log(e,...i)}function uh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){i=uh(i);let e="THREE."+i.shift();if(Hi)Hi("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ne(...i){i=uh(i);let e="THREE."+i.shift();if(Hi)Hi("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function In(...i){let e=i.join(" ");e in sl||(sl[e]=!0,Fe(...i))}function dh(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var fh={[Ar]:Ar,[Rr]:Ir,[Cr]:Cr,[Wi]:Pr,[Er]:Er,[Ir]:Rr,[Lr]:Lr,[Pr]:Wi},Dn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uo=Math.PI/180,Fr=180/Math.PI;function Bs(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Wt[i&255]+Wt[i>>8&255]+Wt[i>>16&255]+Wt[i>>24&255]+"-"+Wt[e&255]+Wt[e>>8&255]+"-"+Wt[e>>16&15|64]+Wt[e>>24&255]+"-"+Wt[t&63|128]+Wt[t>>8&255]+"-"+Wt[t>>16&255]+Wt[t>>24&255]+Wt[n&255]+Wt[n>>8&255]+Wt[n>>16&255]+Wt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function Cu(i,e){return(i%e+e)%e}function fo(i,e,t){return(1-t)*i+t*e}function qa(i){return Math.pow(2,Math.floor(Math.log2(i)))}function xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Iu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wc=class wc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wc.prototype.isVector2=!0;var We=wc,Nn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],m=r[a+1],v=r[a+2],_=r[a+3];if(f!==_||c!==u||l!==m||h!==v){let g=c*u+l*m+h*v+f*_;g<0&&(u=-u,m=-m,v=-v,_=-_,g=-g);let p=1-o;if(g<.9995){let S=Math.acos(g),P=Math.sin(S);p=Math.sin(p*S)/P,o=Math.sin(o*S)/P,c=c*p+u*o,l=l*p+m*o,h=h*p+v*o,f=f*p+_*o}else{c=c*p+u*o,l=l*p+m*o,h=h*p+v*o,f=f*p+_*o;let S=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=S,l*=S,h*=S,f*=S}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],f=r[a],u=r[a+1],m=r[a+2],v=r[a+3];return e[t]=o*v+h*f+c*m-l*u,e[t+1]=c*v+h*u+l*f-o*m,e[t+2]=l*v+h*m+o*u-c*f,e[t+3]=h*v-o*f-c*u-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),f=o(r/2),u=c(n/2),m=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*h*f+l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f-u*m*v;break;case"YXZ":this._x=u*h*f+l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f+u*m*v;break;case"ZXY":this._x=u*h*f-l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f-u*m*v;break;case"ZYX":this._x=u*h*f-l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f+u*m*v;break;case"YZX":this._x=u*h*f+l*m*v,this._y=l*m*f+u*h*v,this._z=l*h*v-u*m*f,this._w=l*h*f-u*m*v;break;case"XZY":this._x=u*h*f-l*m*v,this._y=l*m*f-u*h*v,this._z=l*h*v+u*m*f,this._w=l*h*f+u*m*v;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(a-s)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(h-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-l)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tc=class Tc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+c*l+a*f-o*h,this.y=n+c*h+o*l-r*f,this.z=s+c*f+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return po.copy(this).projectOnVector(e),this.sub(po)}reflect(e){return this.sub(po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tc.prototype.isVector3=!0;var N=Tc,po=new N,rl=new Nn,Ac=class Ac{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],f=n[7],u=n[2],m=n[5],v=n[8],_=s[0],g=s[3],p=s[6],S=s[1],P=s[4],T=s[7],R=s[2],w=s[5],d=s[8];return r[0]=a*_+o*S+c*R,r[3]=a*g+o*P+c*w,r[6]=a*p+o*T+c*d,r[1]=l*_+h*S+f*R,r[4]=l*g+h*P+f*w,r[7]=l*p+h*T+f*d,r[2]=u*_+m*S+v*R,r[5]=u*g+m*P+v*w,r[8]=u*p+m*T+v*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=h*a-o*l,u=o*c-h*r,m=l*r-a*c,v=t*f+n*u+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=f*_,e[1]=(s*l-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=u*_,e[4]=(h*t-s*c)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(n*c-l*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return In("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(mo.makeScale(e,t)),this}rotate(e){return In("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(mo.makeRotation(-e)),this}translate(e,t){return In("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(mo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ac.prototype.isMatrix3=!0;var Be=Ac,mo=new Be,al=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Lu(){let i={enabled:!0,workingColorSpace:hs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ot&&(s.r=Hn(s.r),s.g=Hn(s.g),s.b=Hn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(s.r=Gi(s.r),s.g=Gi(s.g),s.b=Gi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===on?us:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hs]:{primaries:e,whitePoint:n,transfer:us,toXYZ:al,fromXYZ:ol,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ft},outputColorSpaceConfig:{drawingBufferColorSpace:Ft}},[Ft]:{primaries:e,whitePoint:n,transfer:ot,toXYZ:al,fromXYZ:ol,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ft}}}),i}var $e=Lu();function Hn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Gi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ri,Or=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ri===void 0&&(Ri=fs("canvas")),Ri.width=e.width,Ri.height=e.height;let s=Ri.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ri}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Hn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Hn(t[n]/255)*255):t[n]=Hn(t[n]);return{data:t,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Du=0,qi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Du++}),this.uuid=Bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(go(s[a].image)):r.push(go(s[a]))}else r=go(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function go(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Or.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var Nu=0,vo=new N,Ot=class i extends Dn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=hn,s=hn,r=St,a=pn,o=An,c=zt,l=i.DEFAULT_ANISOTROPY,h=on){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Bs(),this.name="",this.source=new qi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vo).x}get height(){return this.source.getSize(vo).y}get depth(){return this.source.getSize(vo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case bi:e.x=e.x-Math.floor(e.x);break;case hn:e.x=e.x<0?0:1;break;case Dr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case bi:e.y=e.y-Math.floor(e.y);break;case hn:e.y=e.y<0?0:1;break;case Dr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=sc;Ot.DEFAULT_ANISOTROPY=1;var Ec=class Ec{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ye(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],f=c[8],u=c[1],m=c[5],v=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(f-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+_)<.1&&Math.abs(v+g)<.1&&Math.abs(l+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(l+1)/2,T=(m+1)/2,R=(p+1)/2,w=(h+u)/4,d=(f+_)/4,y=(v+g)/4;return P>T&&P>R?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=w/n,r=d/n):T>R?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=w/s,r=y/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=d/r,s=y/r),this.set(n,s,r,t),this}let S=Math.sqrt((g-v)*(g-v)+(f-_)*(f-_)+(u-h)*(u-h));return Math.abs(S)<.001&&(S=1),this.x=(g-v)/S,this.y=(f-_)/S,this.z=(u-h)/S,this.w=Math.acos((l+m+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Ec.prototype.isVector4=!0;var it=Ec,Ur=class extends Dn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ot({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nt=class extends Ur{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ps=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var zr=class extends Ot{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=xt,this.minFilter=xt,this.wrapR=hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ia=class ia{constructor(e,t,n,s,r,a,o,c,l,h,f,u,m,v,_,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,f,u,m,v,_,g)}set(e,t,n,s,r,a,o,c,l,h,f,u,m,v,_,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=f,p[14]=u,p[3]=m,p[7]=v,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ia().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ci.setFromMatrixColumn(e,0).length(),r=1/Ci.setFromMatrixColumn(e,1).length(),a=1/Ci.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,m=a*f,v=o*h,_=o*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=m+v*l,t[5]=u-_*l,t[9]=-o*c,t[2]=_-u*l,t[6]=v+m*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,m=c*f,v=l*h,_=l*f;t[0]=u+_*o,t[4]=v*o-m,t[8]=a*l,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=m*o-v,t[6]=_+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,m=c*f,v=l*h,_=l*f;t[0]=u-_*o,t[4]=-a*f,t[8]=v+m*o,t[1]=m+v*o,t[5]=a*h,t[9]=_-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,m=a*f,v=o*h,_=o*f;t[0]=c*h,t[4]=v*l-m,t[8]=u*l+_,t[1]=c*f,t[5]=_*l+u,t[9]=m*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,m=a*l,v=o*c,_=o*l;t[0]=c*h,t[4]=_-u*f,t[8]=v*f+m,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=m*f+v,t[10]=u-_*f}else if(e.order==="XZY"){let u=a*c,m=a*l,v=o*c,_=o*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=u*f+_,t[5]=a*h,t[9]=m*f-v,t[2]=v*f-m,t[6]=o*h,t[10]=_*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fu,e,Ou)}lookAt(e,t,n){let s=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Kn.crossVectors(n,$t),Kn.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Kn.crossVectors(n,$t)),Kn.normalize(),Ks.crossVectors($t,Kn),s[0]=Kn.x,s[4]=Ks.x,s[8]=$t.x,s[1]=Kn.y,s[5]=Ks.y,s[9]=$t.y,s[2]=Kn.z,s[6]=Ks.z,s[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],f=n[5],u=n[9],m=n[13],v=n[2],_=n[6],g=n[10],p=n[14],S=n[3],P=n[7],T=n[11],R=n[15],w=s[0],d=s[4],y=s[8],L=s[12],M=s[1],E=s[5],C=s[9],I=s[13],U=s[2],k=s[6],q=s[10],B=s[14],j=s[3],W=s[7],K=s[11],re=s[15];return r[0]=a*w+o*M+c*U+l*j,r[4]=a*d+o*E+c*k+l*W,r[8]=a*y+o*C+c*q+l*K,r[12]=a*L+o*I+c*B+l*re,r[1]=h*w+f*M+u*U+m*j,r[5]=h*d+f*E+u*k+m*W,r[9]=h*y+f*C+u*q+m*K,r[13]=h*L+f*I+u*B+m*re,r[2]=v*w+_*M+g*U+p*j,r[6]=v*d+_*E+g*k+p*W,r[10]=v*y+_*C+g*q+p*K,r[14]=v*L+_*I+g*B+p*re,r[3]=S*w+P*M+T*U+R*j,r[7]=S*d+P*E+T*k+R*W,r[11]=S*y+P*C+T*q+R*K,r[15]=S*L+P*I+T*B+R*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],f=e[6],u=e[10],m=e[14],v=e[3],_=e[7],g=e[11],p=e[15],S=c*m-l*u,P=o*m-l*f,T=o*u-c*f,R=a*m-l*h,w=a*u-c*h,d=a*f-o*h;return t*(_*S-g*P+p*T)-n*(v*S-g*R+p*w)+s*(v*P-_*R+p*d)-r*(v*T-_*w+g*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],f=e[9],u=e[10],m=e[11],v=e[12],_=e[13],g=e[14],p=e[15],S=t*o-n*a,P=t*c-s*a,T=t*l-r*a,R=n*c-s*o,w=n*l-r*o,d=s*l-r*c,y=h*_-f*v,L=h*g-u*v,M=h*p-m*v,E=f*g-u*_,C=f*p-m*_,I=u*p-m*g,U=S*I-P*C+T*E+R*M-w*L+d*y;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/U;return e[0]=(o*I-c*C+l*E)*k,e[1]=(s*C-n*I-r*E)*k,e[2]=(_*d-g*w+p*R)*k,e[3]=(u*w-f*d-m*R)*k,e[4]=(c*M-a*I-l*L)*k,e[5]=(t*I-s*M+r*L)*k,e[6]=(g*T-v*d-p*P)*k,e[7]=(h*d-u*T+m*P)*k,e[8]=(a*C-o*M+l*y)*k,e[9]=(n*M-t*C-r*y)*k,e[10]=(v*w-_*T+p*S)*k,e[11]=(f*T-h*w-m*S)*k,e[12]=(o*L-a*E-c*y)*k,e[13]=(t*E-n*L+s*y)*k,e[14]=(_*P-v*R-g*S)*k,e[15]=(h*R-f*P+u*S)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,f=o+o,u=r*l,m=r*h,v=r*f,_=a*h,g=a*f,p=o*f,S=c*l,P=c*h,T=c*f,R=n.x,w=n.y,d=n.z;return s[0]=(1-(_+p))*R,s[1]=(m+T)*R,s[2]=(v-P)*R,s[3]=0,s[4]=(m-T)*w,s[5]=(1-(u+p))*w,s[6]=(g+S)*w,s[7]=0,s[8]=(v+P)*d,s[9]=(g-S)*d,s[10]=(1-(u+_))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ci.set(s[0],s[1],s[2]).length(),o=Ci.set(s[4],s[5],s[6]).length(),c=Ci.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vn.copy(this);let l=1/a,h=1/o,f=1/c;return vn.elements[0]*=l,vn.elements[1]*=l,vn.elements[2]*=l,vn.elements[4]*=h,vn.elements[5]*=h,vn.elements[6]*=h,vn.elements[8]*=f,vn.elements[9]*=f,vn.elements[10]*=f,t.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=un,c=!1){let l=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),m=(n+s)/(n-s),v,_;if(c)v=r/(a-r),_=a*r/(a-r);else if(o===un)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ds)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=f,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=un,c=!1){let l=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),m=-(n+s)/(n-s),v,_;if(c)v=1/(a-r),_=a/(a-r);else if(o===un)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===ds)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=f,l[9]=0,l[13]=m,l[2]=0,l[6]=0,l[10]=v,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ia.prototype.isMatrix4=!0;var rt=ia,Ci=new N,vn=new rt,Fu=new N(0,0,0),Ou=new N(1,1,1),Kn=new N,Ks=new N,$t=new N,cl=new rt,ll=new Nn,ei=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],f=s[2],u=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ye(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ye(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return cl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ll.setFromEuler(this),this.setFromQuaternion(ll,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ei.DEFAULT_ORDER="XYZ";var ms=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Uu=0,hl=new N,Pi=new Nn,kn=new rt,Js=new N,is=new N,zu=new N,ku=new Nn,ul=new N(1,0,0),dl=new N(0,1,0),fl=new N(0,0,1),pl={type:"added"},Bu={type:"removed"},Ii={type:"childadded",child:null},xo={type:"childremoved",child:null},bo=!0,_o=!0,Kt=class i extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Uu++}),this.uuid=Bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new ei,n=new Nn,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new rt},normalMatrix:{value:new Be}}),this.matrix=new rt,this.matrixWorld=new rt,this.matrixAutoUpdate=bo,this.matrixWorldAutoUpdate=_o,this.matrixWorldNeedsUpdate=!1,this.layers=new ms,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(ul,e)}rotateY(e){return this.rotateOnAxis(dl,e)}rotateZ(e){return this.rotateOnAxis(fl,e)}translateOnAxis(e,t){return hl.copy(e).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ul,e)}translateY(e){return this.translateOnAxis(dl,e)}translateZ(e){return this.translateOnAxis(fl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Js.copy(e):Js.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),is.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(is,Js,this.up):kn.lookAt(Js,is,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Pi.setFromRotationMatrix(kn),this.quaternion.premultiply(Pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ne("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bu),xo.child=e,this.dispatchEvent(xo),xo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),kn.multiply(e.parent.matrixWorld)),e.applyMatrix4(kn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pl),Ii.child=e,this.dispatchEvent(Ii),Ii.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,e,zu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(is,ku,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];r(e.shapes,f)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),m=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_o}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){In('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_o=e}};Kt.DEFAULT_UP=new N(0,1,0);var Et=class extends Kt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vu={type:"move"},Xi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Et,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Et,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Et,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],u=h.position.distanceTo(f.position),m=.02,v=.005;l.inputState.pinching&&u>m+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=m-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vu)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Et;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xn={h:0,s:0,l:0},pi={h:0,s:0,l:0};function yo(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ft){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=Cu(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=yo(a,r,e+1/3),this.g=yo(a,r,e),this.b=yo(a,r,e-1/3)}return $e.colorSpaceToWorking(this,s),this}setStyle(e,t=Ft){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ft){let n=ph[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=Gi(e.r),this.g=Gi(e.g),this.b=Gi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ft){return $e.workingToColorSpace(Ht.copy(this),e),Math.round(Ye(Ht.r*255,0,255))*65536+Math.round(Ye(Ht.g*255,0,255))*256+Math.round(Ye(Ht.b*255,0,255))}getHexString(e=Ft){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let f=a-o;switch(l=h<=.5?f/(a+o):f/(2-a-o),a){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=$e.workingColorSpace){return $e.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Ft){$e.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==Ft?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(xn),this.setHSL(xn.h+e,xn.s+t,xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xn),e.getHSL(pi),xn.s===0&&(xn.h=pi.h),pi.s===0&&(pi.h=xn.h);let n=fo(xn.h,pi.h,t),s=fo(xn.s,pi.s,t),r=fo(xn.l,pi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new et;et.NAMES=ph;var nn=class extends Kt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ei,this.environmentIntensity=1,this.environmentRotation=new ei,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bn=new N,Bn=new N,So=new N,Vn=new N,Li=new N,Di=new N,ml=new N,Mo=new N,wo=new N,To=new N,Ao=new it,Eo=new it,Ro=new it,gs=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),bn.subVectors(e,t),s.cross(bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){bn.subVectors(s,t),Bn.subVectors(n,t),So.subVectors(e,t);let a=bn.dot(bn),o=bn.dot(Bn),c=bn.dot(So),l=Bn.dot(Bn),h=Bn.dot(So),f=a*l-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,m=(l*c-o*h)*u,v=(a*h-o*c)*u;return r.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,Vn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vn.x),c.addScaledVector(a,Vn.y),c.addScaledVector(o,Vn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return Ao.setScalar(0),Eo.setScalar(0),Ro.setScalar(0),Ao.fromBufferAttribute(e,t),Eo.fromBufferAttribute(e,n),Ro.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ao,r.x),a.addScaledVector(Eo,r.y),a.addScaledVector(Ro,r.z),a}static isFrontFacing(e,t,n,s){return bn.subVectors(n,t),Bn.subVectors(e,t),bn.cross(Bn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bn.subVectors(this.c,this.b),Bn.subVectors(this.a,this.b),bn.cross(Bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Li.subVectors(s,n),Di.subVectors(r,n),Mo.subVectors(e,n);let c=Li.dot(Mo),l=Di.dot(Mo);if(c<=0&&l<=0)return t.copy(n);wo.subVectors(e,s);let h=Li.dot(wo),f=Di.dot(wo);if(h>=0&&f<=h)return t.copy(s);let u=c*f-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Li,a);To.subVectors(e,r);let m=Li.dot(To),v=Di.dot(To);if(v>=0&&m<=v)return t.copy(r);let _=m*l-c*v;if(_<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Di,o);let g=h*v-m*f;if(g<=0&&f-h>=0&&m-v>=0)return ml.subVectors(r,s),o=(f-h)/(f-h+(m-v)),t.copy(s).addScaledVector(ml,o);let p=1/(g+_+u);return a=_*p,o=u*p,t.copy(n).addScaledVector(Li,a).addScaledVector(Di,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Fn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qs.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Qs.copy(n.boundingBox)),Qs.applyMatrix4(e.matrixWorld),this.union(Qs)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ss),$s.subVectors(this.max,ss),Ni.subVectors(e.a,ss),Fi.subVectors(e.b,ss),Oi.subVectors(e.c,ss),!Co(Gu,Ni,Fi,Oi,$s)))return!1;Jn.subVectors(Fi,Ni),Qn.subVectors(Oi,Fi),mi.subVectors(Ni,Oi);let t=[0,-Jn.z,Jn.y,0,-Qn.z,Qn.y,0,-mi.z,mi.y,Jn.z,0,-Jn.x,Qn.z,0,-Qn.x,mi.z,0,-mi.x,-Jn.y,Jn.x,0,-Qn.y,Qn.x,0,-mi.y,mi.x,0];return Co(t,Ni,Fi,Oi,$s)?(er.crossVectors(Jn,Qn),t=[er.x,er.y,er.z],Co(t,Ni,Fi,Oi,$s)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Gn=[new N,new N,new N,new N,new N,new N,new N,new N],_n=new N,Qs=new Fn,Ni=new N,Fi=new N,Oi=new N,Jn=new N,Qn=new N,mi=new N,ss=new N,$s=new N,er=new N,gi=new N,Gu=[1,0,0,0,1,0,0,0,1];function Co(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){gi.fromArray(i,r);let o=s.x*Math.abs(gi.x)+s.y*Math.abs(gi.y)+s.z*Math.abs(gi.z),c=e.dot(gi),l=t.dot(gi),h=n.dot(gi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var At=new N,tr=new We,Wu=0,Je=class extends Dn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wu++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lh,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=e!==void 0?xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)tr.fromBufferAttribute(this,t),tr.applyMatrix3(e),this.setXY(t,tr.x,tr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix3(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyMatrix4(e),this.setXYZ(t,At.x,At.y,At.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.applyNormalMatrix(e),this.setXYZ(t,At.x,At.y,At.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)At.fromBufferAttribute(this,t),At.transformDirection(e),this.setXYZ(t,At.x,At.y,At.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Iu(e,this.array)}};var vs=class extends Je{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var xs=class extends Je{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Dt=class extends Je{constructor(e,t,n){super(new Float32Array(e),t,n)}},Hu=new Fn,rs=new N,Po=new N,qn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Hu.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);let t=rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(rs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Po.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(Po)),this.expandByPoint(rs.copy(e.center).sub(Po))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qu=0,ln=new rt,Io=new Kt,Ui=new N,en=new Fn,as=new Fn,Cn=new N,nr=new N,ir=new N,gt=class i extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=Bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Au(e)?xs:vs)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return Io.lookAt(e),Io.updateMatrix(),this.applyMatrix4(Io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ui).negate(),this.translate(Ui.x,Ui.y,Ui.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Fn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(nr.addVectors(this.boundingBox.min,en.min),ir.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(nr),this.boundingBox.expandByPoint(ir)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];as.setFromBufferAttribute(o),this.morphTargetsRelative?(nr.addVectors(en.min,as.min),ir.addVectors(en.max,as.max),en.expandByPoint(nr),en.expandByPoint(ir)):(en.expandByPoint(as.min),en.expandByPoint(as.max))}en.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Cn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Cn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Cn.fromBufferAttribute(o,l),c&&(Ui.fromBufferAttribute(e,l),Cn.add(Ui)),s=Math.max(s,n.distanceToSquared(Cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Je(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let L=0;L<n.count;L++)o[L]=new N,c[L]=new N;let h=new N,f=new N,u=new N,m=new We,v=new We,_=new We,g=new N,p=new N;function S(L,M,E){l[L]=l[M]=l[E]=1,h.fromBufferAttribute(n,L),f.fromBufferAttribute(n,M),u.fromBufferAttribute(n,E),m.fromBufferAttribute(r,L),v.fromBufferAttribute(r,M),_.fromBufferAttribute(r,E),f.sub(h),u.sub(h),v.sub(m),_.sub(m);let C=1/(v.x*_.y-_.x*v.y);isFinite(C)&&(g.copy(f).multiplyScalar(_.y).addScaledVector(u,-v.y).multiplyScalar(C),p.copy(u).multiplyScalar(v.x).addScaledVector(f,-_.x).multiplyScalar(C),o[L].add(g),o[M].add(g),o[E].add(g),c[L].add(p),c[M].add(p),c[E].add(p))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let L=0,M=P.length;L<M;++L){let E=P[L],C=E.start,I=E.count;for(let U=C,k=Math.min(e.count,C+I);U<k;U+=3)S(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let T=new N,R=new N,w=new N,d=new N;function y(L){w.fromBufferAttribute(s,L),d.copy(w);let M=o[L];T.copy(M),T.sub(w.multiplyScalar(w.dot(M))).normalize(),T.lengthSq()===0&&(Math.abs(d.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(d,T).normalize()),R.crossVectors(d,M);let C=R.dot(c[L])<0?-1:1;a.setXYZW(L,T.x,T.y,T.z,C)}for(let L=0,M=n.count;L<M;++L)l[L]&&y(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,f=new N;if(e)for(let u=0,m=e.count;u<m;u+=3){let v=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,m=t.count;u<m;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Cn.fromBufferAttribute(e,t),Cn.normalize(),e.setXYZ(t,Cn.x,Cn.y,Cn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,f=o.normalized,u=new l.constructor(c.length*h),m=0,v=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?m=c[_]*o.data.stride+o.offset:m=c[_]*h;for(let p=0;p<h;p++)u[v++]=l[m++]}return new Je(u,h,f)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,f=l.length;h<f;h++){let u=l[h],m=e(u,n);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,u=l.length;f<u;f++){let m=l[f];h.push(m.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],f=r[l];for(let u=0,m=f.length;u<m;u++)h.push(f[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lo=new N,Xu=new N,Zu=new Be,tn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Lo.subVectors(n,t).cross(Xu.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Lo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Zu.getNormalMatrix(e),s=this.coplanarPoint(Lo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ju=0,ti=class extends Dn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Bs(),this.name="",this.type="Material",this.blending=wn,this.side=dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jo,this.blendDst=Yo,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=Wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tr,this.stencilZFail=Tr,this.stencilZPass=Tr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Fe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new tn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new We().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new We().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Wn=new N,Do=new N,sr=new N,rr=new N,bs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Wn.copy(this.origin).addScaledVector(this.direction,t),Wn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Do.copy(e).add(t).multiplyScalar(.5),sr.copy(t).sub(e).normalize(),rr.copy(this.origin).sub(Do);let r=e.distanceTo(t)*.5,a=-this.direction.dot(sr),o=rr.dot(this.direction),c=-rr.dot(sr),l=rr.lengthSq(),h=Math.abs(1-a*a),f,u,m,v;if(h>0)if(f=a*c-o,u=a*o-c,v=r*h,f>=0)if(u>=-v)if(u<=v){let _=1/h;f*=_,u*=_,m=f*(f+a*u+2*o)+u*(a*f+u+2*c)+l}else u=r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u=-r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;else u<=-v?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l):u<=v?(f=0,u=Math.min(Math.max(-r,-c),r),m=u*(u+2*c)+l):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+u*(u+2*c)+l);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),m=-f*f+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Do).addScaledVector(sr,u),m}intersectSphere(e,t){if(e.radius<0)return null;Wn.subVectors(e.center,this.origin);let n=Wn.dot(this.direction),s=Wn.dot(Wn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,c=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,c=(e.min.z-u.z)*f),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Wn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,m=e.z-a.z,v=t.x-a.x,_=t.y-a.y,g=t.z-a.z,p=n.x-a.x,S=n.y-a.y,P=n.z-a.z,T=Math.abs(c),R=Math.abs(l),w=Math.abs(h),d,y,L,M,E,C,I,U,k,q,B,j;if(T>=R&&T>=w?(L=c,C=f,k=v,j=p,c>=0?(d=l,y=h,M=u,E=m,I=_,U=g,q=S,B=P):(d=h,y=l,M=m,E=u,I=g,U=_,q=P,B=S)):R>=w?(L=l,C=u,k=_,j=S,l>=0?(d=h,y=c,M=m,E=f,I=g,U=v,q=P,B=p):(d=c,y=h,M=f,E=m,I=v,U=g,q=p,B=P)):(L=h,C=m,k=g,j=P,h>=0?(d=c,y=l,M=f,E=u,I=v,U=_,q=p,B=S):(d=l,y=c,M=u,E=f,I=_,U=v,q=S,B=p)),L===0)return null;let W=d/L,K=y/L,re=1/L,ae=M-W*C,ge=E-K*C,O=I-W*k,Z=U-K*k,ee=q-W*j,oe=B-K*j,se=ee*Z-oe*O,Me=ae*oe-ge*ee,Ce=O*ge-Z*ae;if(s){if(se<0||Me<0||Ce<0)return null}else if((se<0||Me<0||Ce<0)&&(se>0||Me>0||Ce>0))return null;let ye=se+Me+Ce;if(ye===0)return null;let Ge=re*(se*C+Me*k+Ce*j);return(ye>0?Ge<0:Ge>0)?null:this.at(Ge/ye,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},kr=class extends ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ei,this.combine=Ko,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gl=new rt,vi=new bs,ar=new qn,vl=new N,or=new N,cr=new N,lr=new N,xl=new N,bl=new N,_l=new N,hr=new We,ur=new We,dr=new We,No=new it,fr=new it,yl=new N,pr=new N,tt=class extends Kt{constructor(e=new gt,t=new kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){fr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let f=c[l];f!==0&&(No.fromBufferAttribute(a[l],t),o?fr.addScaledVector(No,f):fr.addScaledVector(No.sub(n),f))}n.add(fr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ar.copy(n.boundingSphere),ar.applyMatrix4(r),vi.copy(e.ray).recast(e.near),!(ar.containsPoint(vi.origin)===!1&&(vi.intersectSphere(ar,vl)===null||vi.origin.distanceToSquared(vl)>(e.far-e.near)**2))&&(gl.copy(r).invert(),vi.copy(e.ray).applyMatrix4(gl),!(n.boundingBox!==null&&vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,vi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=u.length;v<_;v++){let g=u[v],p=a[g.materialIndex],S=Math.max(g.start,m.start),P=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let T=S,R=P;T<R;T+=3){let w=o.getX(T),d=o.getX(T+1),y=o.getX(T+2);s=mr(this,p,e,n,l,h,f,w,d,y),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let g=v,p=_;g<p;g+=3){let S=o.getX(g),P=o.getX(g+1),T=o.getX(g+2);s=mr(this,a,e,n,l,h,f,S,P,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,_=u.length;v<_;v++){let g=u[v],p=a[g.materialIndex],S=Math.max(g.start,m.start),P=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let T=S,R=P;T<R;T+=3){let w=T,d=T+1,y=T+2;s=mr(this,p,e,n,l,h,f,w,d,y),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(c.count,m.start+m.count);for(let g=v,p=_;g<p;g+=3){let S=g,P=g+1,T=g+2;s=mr(this,a,e,n,l,h,f,S,P,T),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Yu(i,e,t,n,s,r,a,o){let c;if(e.side===Ut?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===dn,o),c===null)return null;pr.copy(o),pr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(pr);return l<t.near||l>t.far?null:{distance:l,point:pr.clone(),object:i}}function mr(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,or),i.getVertexAttribute("position",c,cr),i.getVertexAttribute("position",l,lr);let h=Yu(i,e,t,n,or,cr,lr,yl);if(h){let f=new N;gs.getBarycoord(yl,or,cr,lr,f),s&&(i.getVertexAttribute("uv",o,hr),i.getVertexAttribute("uv",c,ur),i.getVertexAttribute("uv",l,dr),h.uv=new We().addScaledVector(hr,f.x).addScaledVector(ur,f.y).addScaledVector(dr,f.z)),r&&(i.getVertexAttribute("uv1",o,hr),i.getVertexAttribute("uv1",c,ur),i.getVertexAttribute("uv1",l,dr),h.uv1=new We().addScaledVector(hr,f.x).addScaledVector(ur,f.y).addScaledVector(dr,f.z)),a&&(i.getVertexAttribute("normal",o,xl),i.getVertexAttribute("normal",c,bl),i.getVertexAttribute("normal",l,_l),h.normal=new N().addScaledVector(xl,f.x).addScaledVector(bl,f.y).addScaledVector(_l,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new N,materialIndex:0};gs.getNormal(or,cr,lr,u.normal),h.face=u,h.barycoord=f}return h}var _s=class extends Ot{constructor(e=null,t=1,n=1,s,r,a,o,c,l=xt,h=xt,f,u){super(null,a,o,c,l,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ys=class extends Je{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zi=new rt,Sl=new rt,gr=[],Ml=new Fn,Ku=new rt,os=new tt,cs=new qn,Ss=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ku)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Fn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),Ml.copy(e.boundingBox).applyMatrix4(zi),this.boundingBox.union(Ml)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zi),cs.copy(e.boundingSphere).applyMatrix4(zi),this.boundingSphere.union(cs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(os.geometry=this.geometry,os.material=this.material,os.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cs.copy(this.boundingSphere),cs.applyMatrix4(n),e.ray.intersectsSphere(cs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zi),Sl.multiplyMatrices(n,zi),os.matrixWorld=Sl,os.raycast(e,gr);for(let a=0,o=gr.length;a<o;a++){let c=gr[a];c.instanceId=r,c.object=this,t.push(c)}gr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _s(new Float32Array(s*this.count),s,this.count,ua,rn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},xi=new qn,Ju=new We(.5,.5),vr=new N,_i=class{constructor(e=new tn,t=new tn,n=new tn,s=new tn,r=new tn,a=new tn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=un,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],f=r[5],u=r[6],m=r[7],v=r[8],_=r[9],g=r[10],p=r[11],S=r[12],P=r[13],T=r[14],R=r[15];if(s[0].setComponents(l-a,m-h,p-v,R-S).normalize(),s[1].setComponents(l+a,m+h,p+v,R+S).normalize(),s[2].setComponents(l+o,m+f,p+_,R+P).normalize(),s[3].setComponents(l-o,m-f,p-_,R-P).normalize(),n)s[4].setComponents(c,u,g,T).normalize(),s[5].setComponents(l-c,m-u,p-g,R-T).normalize();else if(s[4].setComponents(l-c,m-u,p-g,R-T).normalize(),t===un)s[5].setComponents(l+c,m+u,p+g,R+T).normalize();else if(t===ds)s[5].setComponents(c,u,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xi)}intersectsSprite(e){xi.center.set(0,0,0);let t=Ju.distanceTo(e.center);return xi.radius=.7071067811865476+t,xi.applyMatrix4(e.matrixWorld),this.intersectsSphere(xi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(vr.x=s.normal.x>0?e.max.x:e.min.x,vr.y=s.normal.y>0?e.max.y:e.min.y,vr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},wl=new rt,Br=class i{constructor(){this.coordinateSystem=un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];wl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new _i),n[s].setFromProjectionMatrix(wl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new _i),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Vr=class extends ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Tl=new rt,Go=new bs,xr=new qn,br=new N,yn=class extends Kt{constructor(e=new gt,t=new Vr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xr.copy(n.boundingSphere),xr.applyMatrix4(s),xr.radius+=r,e.ray.intersectsSphere(xr)===!1)return;Tl.copy(s).invert(),Go.copy(e.ray).applyMatrix4(Tl);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,f=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let v=u,_=m;v<_;v++){let g=l.getX(v);br.fromBufferAttribute(f,g),Al(br,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=u,_=m;v<_;v++)br.fromBufferAttribute(f,v),Al(br,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Al(i,e,t,n,s,r,a){let o=Go.distanceSqToPoint(i);if(o<t){let c=new N;Go.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Ms=class extends Ot{constructor(e=[],t=Zn,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ws=class extends Ot{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xn=class extends Ot{constructor(e,t,n=Tn,s,r,a,o=xt,c=xt,l,h=Ln,f=1){if(h!==Ln&&h!==On)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ts=class extends Xn{constructor(e,t=Tn,n=Zn,s,r,a=xt,o=xt,c,l=Ln){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},As=class extends Ot{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Zi=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],f=[],u=0,m=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(f,2));function v(_,g,p,S,P,T,R,w,d,y,L){let M=T/d,E=R/y,C=T/2,I=R/2,U=w/2,k=d+1,q=y+1,B=0,j=0,W=new N;for(let K=0;K<q;K++){let re=K*E-I;for(let ae=0;ae<k;ae++){let ge=ae*M-C;W[_]=ge*S,W[g]=re*P,W[p]=U,l.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[p]=w>0?1:-1,h.push(W.x,W.y,W.z),f.push(ae/d),f.push(1-K/y),B+=1}}for(let K=0;K<y;K++)for(let re=0;re<d;re++){let ae=u+re+k*K,ge=u+re+k*(K+1),O=u+(re+1)+k*(K+1),Z=u+(re+1)+k*K;c.push(ae,ge,Z),c.push(ge,O,Z),j+=6}o.addGroup(m,j,L),m+=j,u+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ni=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],m=[],v=0,_=[],g=n/2,p=0;S(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(h),this.setAttribute("position",new Dt(f,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(m,2));function S(){let T=new N,R=new N,w=0,d=(t-e)/n;for(let y=0;y<=r;y++){let L=[],M=y/r,E=M*(t-e)+e;for(let C=0;C<=s;C++){let I=C/s,U=I*c+o,k=Math.sin(U),q=Math.cos(U);R.x=E*k,R.y=-M*n+g,R.z=E*q,f.push(R.x,R.y,R.z),T.set(k,d,q).normalize(),u.push(T.x,T.y,T.z),m.push(I,1-M),L.push(v++)}_.push(L)}for(let y=0;y<s;y++)for(let L=0;L<r;L++){let M=_[L][y],E=_[L+1][y],C=_[L+1][y+1],I=_[L][y+1];(e>0||L!==0)&&(h.push(M,E,I),w+=3),(t>0||L!==r-1)&&(h.push(E,C,I),w+=3)}l.addGroup(p,w,0),p+=w}function P(T){let R=v,w=new We,d=new N,y=0,L=T===!0?e:t,M=T===!0?1:-1;for(let C=1;C<=s;C++)f.push(0,g*M,0),u.push(0,M,0),m.push(.5,.5),v++;let E=v;for(let C=0;C<=s;C++){let U=C/s*c+o,k=Math.cos(U),q=Math.sin(U);d.x=L*q,d.y=g*M,d.z=L*k,f.push(d.x,d.y,d.z),u.push(0,M,0),w.x=k*.5+.5,w.y=q*.5*M+.5,m.push(w.x,w.y),v++}for(let C=0;C<s;C++){let I=R+C,U=E+C;T===!0?h.push(U,U+1,I):h.push(U+1,U,I),y+=3}l.addGroup(p,y,T===!0?1:2),p+=y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Gr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,m=(a-h)/u;return(s+m)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new We:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new rt;for(let m=0;m<=e;m++){let v=m/e;s[m]=this.getTangentAt(v,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Ye(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(c.makeRotationAxis(o,v))}a[m].crossVectors(s[m],r[m])}if(t===!0){let m=Math.acos(Ye(r[0].dot(r[e]),-1,1));m/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],m*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function bc(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,f){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,m=(o-a)/h-(c-a)/(h+f)+(c-o)/f;u*=h,m*=h,s(a,o,u,m)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var El=new N,Rl=new N,Fo=new bc,Oo=new bc,Uo=new bc,Es=class extends Gr{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Rl.subVectors(s[0],s[1]).add(s[0]),l=Rl);let f=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(El.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=El),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(u),m),g=Math.pow(u.distanceToSquared(h),m);_<1e-4&&(_=1),v<1e-4&&(v=_),g<1e-4&&(g=_),Fo.initNonuniformCatmullRom(l.x,f.x,u.x,h.x,v,_,g),Oo.initNonuniformCatmullRom(l.y,f.y,u.y,h.y,v,_,g),Uo.initNonuniformCatmullRom(l.z,f.z,u.z,h.z,v,_,g)}else this.curveType==="catmullrom"&&(Fo.initCatmullRom(l.x,f.x,u.x,h.x,this.tension),Oo.initCatmullRom(l.y,f.y,u.y,h.y,this.tension),Uo.initCatmullRom(l.z,f.z,u.z,h.z,this.tension));return n.set(Fo.calc(c),Oo.calc(c),Uo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Sn=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,f=e/o,u=t/c,m=[],v=[],_=[],g=[];for(let p=0;p<h;p++){let S=p*u-a;for(let P=0;P<l;P++){let T=P*f-r;v.push(T,-S,0),_.push(0,0,1),g.push(P/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){let P=S+l*p,T=S+l*(p+1),R=S+1+l*(p+1),w=S+1+l*p;m.push(P,T,w),m.push(T,R,w)}this.setIndex(m),this.setAttribute("position",new Dt(v,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Rs=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],f=new N,u=new N,m=[],v=[],_=[],g=[];for(let p=0;p<=n;p++){let S=[],P=p/n,T=a+P*o,R=e*Math.cos(T),w=Math.sqrt(e*e-R*R),d=0;p===0&&a===0?d=.5/t:p===n&&c===Math.PI&&(d=-.5/t);for(let y=0;y<=t;y++){let L=y/t,M=s+L*r;f.x=-w*Math.cos(M),f.y=R,f.z=w*Math.sin(M),v.push(f.x,f.y,f.z),u.copy(f).normalize(),_.push(u.x,u.y,u.z),g.push(L+d,1-P),S.push(l++)}h.push(S)}for(let p=0;p<n;p++)for(let S=0;S<t;S++){let P=h[p][S+1],T=h[p][S],R=h[p+1][S],w=h[p+1][S+1];(p!==0||a>0)&&m.push(P,T,w),(p!==n-1||c<Math.PI)&&m.push(T,R,w)}this.setIndex(m),this.setAttribute("position",new Dt(v,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Mi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Cl(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Cl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function qt(i){let e={};for(let t=0;t<i.length;t++){let n=Mi(i[t]);for(let s in n)e[s]=n[s]}return e}function Cl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Qu(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _c(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}var mh={clone:Mi,merge:qt},$u=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ed=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=$u,this.fragmentShader=ed,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mi(e.uniforms),this.uniformsGroups=Qu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new We().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new it().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new rt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wr=class extends Ke{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Hr=class extends ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=th,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},qr=class extends ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ki(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function _r(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ii=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xr=class extends ii{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ko,endingEnd:ko}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Bo:r=e,o=2*t-n;break;case Vo:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Bo:a=e,c=2*n-t;break;case Vo:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),_=v*v,g=_*v,p=-u*g+2*u*_-u*v,S=(1+u)*g+(-1.5-2*u)*_+(-.5+u)*v+1,P=(-1-m)*g+(1.5+m)*_+.5*v,T=m*g-m*_;for(let R=0;R!==o;++R)r[R]=p*a[h+R]+S*a[l+R]+P*a[c+R]+T*a[f+R];return r}},Zr=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*f+a[c+u]*h;return r}},jr=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Yr=class extends ii{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-t)/(s-t),_=1-v;for(let g=0;g!==o;++g)r[g]=a[l+g]*_+a[c+g]*v;return r}let u=o*2,m=e-1;for(let v=0;v!==o;++v){let _=a[l+v],g=a[c+v],p=m*u+v*2,S=f[p],P=f[p+1],T=e*u+v*2,R=h[T],w=h[T+1],d=nd(n,t,S,R,s);r[v]=gh(d,_,P,w,g)}return r}};function gh(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function td(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function nd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=gh(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=td(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var sn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ki(t,this.TimeBufferType),this.values=ki(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ki(e.times,Array),values:ki(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),_r(e.settings)&&(n.settings={inTangents:ki(e.settings.inTangents,Array),outTangents:ki(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new jr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xr(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Yr(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ls:t=this.InterpolantFactoryMethodDiscrete;break;case Nr:t=this.InterpolantFactoryMethodLinear;break;case wr:t=this.InterpolantFactoryMethodSmooth;break;case zo:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ls;case this.InterpolantFactoryMethodLinear:return Nr;case this.InterpolantFactoryMethodSmooth:return wr;case this.InterpolantFactoryMethodBezier:return zo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;_r(this.settings)&&(Pl(this.settings.inTangents,e),Pl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;_r(this.settings)&&(Il(this.settings.inTangents,e),Il(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ne("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Ru(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ne("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===wr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let f=o*n,u=f-n,m=f+n;for(let v=0;v!==n;++v){let _=t[f+v];if(_!==t[u+v]||_!==t[m+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let m=0;m!==n;++m)t[u+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,_r(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Il(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}sn.prototype.ValueTypeName="";sn.prototype.TimeBufferType=Float32Array;sn.prototype.ValueBufferType=Float32Array;sn.prototype.DefaultInterpolation=Nr;var si=class extends sn{constructor(e,t,n){super(e,t,n)}};si.prototype.ValueTypeName="bool";si.prototype.ValueBufferType=Array;si.prototype.DefaultInterpolation=ls;si.prototype.InterpolantFactoryMethodLinear=void 0;si.prototype.InterpolantFactoryMethodSmooth=void 0;var Kr=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Kr.prototype.ValueTypeName="color";var Jr=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};Jr.prototype.ValueTypeName="number";var Qr=class extends ii{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Nn.slerpFlat(r,0,a,l-o,a,l,c);return r}},Cs=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qr(this.times,this.values,this.getValueSize(),e)}};Cs.prototype.ValueTypeName="quaternion";Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var ri=class extends sn{constructor(e,t,n){super(e,t,n)}};ri.prototype.ValueTypeName="string";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=ls;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var $r=class extends sn{constructor(e,t,n,s){super(e,t,n,s)}};$r.prototype.ValueTypeName="vector";var ea=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=l.length;f<u;f+=2){let m=l[f],v=l[f+1];if(m.global&&(m.lastIndex=0),m.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},vh=new ea,ta=class{constructor(e){this.manager=e!==void 0?e:vh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ta.DEFAULT_MATERIAL_NAME="__DEFAULT";var yr=new N,Sr=new Nn,Pn=new N,Ps=class extends Kt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new rt,this.projectionMatrix=new rt,this.projectionMatrixInverse=new rt,this.coordinateSystem=un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yr,Sr,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yr,Sr,Pn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(yr,Sr,Pn),Pn.x===1&&Pn.y===1&&Pn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yr,Sr,Pn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},$n=new N,Ll=new We,Dl=new We,yt=class extends Ps{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Fr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Fr*2*Math.atan(Math.tan(uo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($n.x,$n.y).multiplyScalar(-e/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-e/$n.z)}getViewSize(e,t){return this.getViewBounds(e,Ll,Dl),t.subVectors(Dl,Ll)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ji=class extends Ps{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Bi=-90,Vi=1,Yi=class extends Kt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yt(Bi,Vi,e,t);s.layers=this.layers,this.add(s);let r=new yt(Bi,Vi,e,t);r.layers=this.layers,this.add(r);let a=new yt(Bi,Vi,e,t);a.layers=this.layers,this.add(a);let o=new yt(Bi,Vi,e,t);o.layers=this.layers,this.add(o);let c=new yt(Bi,Vi,e,t);c.layers=this.layers,this.add(c);let l=new yt(Bi,Vi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ds)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},na=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var yc="\\[\\]\\.:\\/",id=new RegExp("["+yc+"]","g"),Sc="[^"+yc+"]",sd="[^"+yc.replace("\\.","")+"]",rd=/((?:WC+[\/:])*)/.source.replace("WC",Sc),ad=/(WCOD+)?/.source.replace("WCOD",sd),od=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sc),cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sc),ld=new RegExp("^"+rd+ad+od+cd+"$"),hd=["material","materials","bones","map"],Mr=["__proto__","constructor","prototype"],Wo=class{constructor(e,t,n){let s=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(id,"")}static parseTrackName(e){let t=ld.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);hd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Fe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mr.includes(n)||Mr.includes(t.objectIndex)||Mr.includes(s)||Mr.includes(r)){Ne("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ne("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ne("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Wo;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g0=new Float32Array(1);var Rc=class Rc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Rc.prototype.isMatrix2=!0;var Ho=Rc;function Mc(i,e,t,n){let s=ud(n);switch(t){case hc:return i*e;case ua:return i*e/s.components*s.byteLength;case da:return i*e/s.components*s.byteLength;case ci:return i*e*2/s.components*s.byteLength;case fa:return i*e*2/s.components*s.byteLength;case uc:return i*e*3/s.components*s.byteLength;case An:return i*e*4/s.components*s.byteLength;case pa:return i*e*4/s.components*s.byteLength;case Ns:case Fs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Os:case Us:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ga:case xa:return Math.max(i,16)*Math.max(e,8)/4;case ma:case va:return Math.max(i,8)*Math.max(e,8)/2;case ba:case _a:case Sa:case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ya:case zs:case wa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ta:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Aa:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ra:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Pa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case La:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Na:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Fa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Oa:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ka:case Ba:case Va:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ga:case Wa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ks:case Ha:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ud(i){switch(i){case zt:case ac:return{byteLength:1,components:1};case Ji:case oc:case an:return{byteLength:2,components:1};case la:case ha:return{byteLength:2,components:4};case Tn:case ca:case rn:return{byteLength:4,components:1};case cc:case lc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Bh(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function dd(i){let e=new WeakMap;function t(c,l){let h=c.array,f=c.usage,u=h.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,h,f),c.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let f=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let m=0;for(let v=1;v<u.length;v++){let _=u[m],g=u[v];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++m,u[m]=g)}u.length=m+1;for(let v=0,_=u.length;v<_;v++){let g=u[v];i.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=e.get(c);(!f||f.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var fd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,bd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,_d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yd=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Sd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Td=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Ad=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ed=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ld=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Od=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Ud=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,zd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,nf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,rf=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,af=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,of=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,uf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,df=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mf=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,gf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_f=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Mf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Tf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Af=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ef=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Rf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Pf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Lf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ff=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Of=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Uf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Vf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Kf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,$f=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ep=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,np=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ap=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,op=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,dp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,pp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,_p=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Sp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ap=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ep=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Rp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ip=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Lp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dp=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Np=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Op=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Up=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Xp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:fd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:vd,alphatest_pars_fragment:xd,aomap_fragment:bd,aomap_pars_fragment:_d,batching_pars_vertex:yd,batching_vertex:Sd,begin_vertex:Md,beginnormal_vertex:wd,bsdfs:Td,iridescence_fragment:Ad,bumpmap_pars_fragment:Ed,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Id,color_fragment:Ld,color_pars_fragment:Dd,color_pars_vertex:Nd,color_vertex:Fd,common:Od,defaultnormal_vertex:Ud,displacementmap_pars_vertex:zd,displacementmap_vertex:kd,emissivemap_fragment:Bd,emissivemap_pars_fragment:Vd,colorspace_fragment:Gd,colorspace_pars_fragment:Wd,envmap_fragment:Hd,envmap_common_pars_fragment:qd,envmap_pars_fragment:Xd,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:rf,envmap_vertex:jd,fog_vertex:Yd,fog_pars_vertex:Kd,fog_fragment:Jd,fog_pars_fragment:Qd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:ef,lights_lambert_fragment:tf,lights_lambert_pars_fragment:nf,lights_pars_begin:sf,lights_toon_fragment:af,lights_toon_pars_fragment:of,lights_phong_fragment:cf,lights_phong_pars_fragment:lf,lights_physical_fragment:hf,lights_physical_pars_fragment:uf,lights_fragment_begin:df,lights_fragment_maps:ff,lights_fragment_end:pf,lightprobes_pars_fragment:mf,logdepthbuf_fragment:gf,logdepthbuf_pars_fragment:vf,logdepthbuf_pars_vertex:xf,logdepthbuf_vertex:bf,map_fragment:_f,map_pars_fragment:yf,map_particle_fragment:Sf,map_particle_pars_fragment:Mf,metalnessmap_fragment:wf,metalnessmap_pars_fragment:Tf,morphinstance_vertex:Af,morphcolor_vertex:Ef,morphnormal_vertex:Rf,morphtarget_pars_vertex:Cf,morphtarget_vertex:Pf,normal_fragment_begin:If,normal_fragment_maps:Lf,normal_pars_fragment:Df,normal_pars_vertex:Nf,normal_vertex:Ff,normalmap_pars_fragment:Of,clearcoat_normal_fragment_begin:Uf,clearcoat_normal_fragment_maps:zf,clearcoat_pars_fragment:kf,iridescence_pars_fragment:Bf,opaque_fragment:Vf,packing:Gf,premultiplied_alpha_fragment:Wf,project_vertex:Hf,dithering_fragment:qf,dithering_pars_fragment:Xf,roughnessmap_fragment:Zf,roughnessmap_pars_fragment:jf,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:Kf,shadowmap_vertex:Jf,shadowmask_pars_fragment:Qf,skinbase_vertex:$f,skinning_pars_vertex:ep,skinning_vertex:tp,skinnormal_vertex:np,specularmap_fragment:ip,specularmap_pars_fragment:sp,tonemapping_fragment:rp,tonemapping_pars_fragment:ap,transmission_fragment:op,transmission_pars_fragment:cp,uv_pars_fragment:lp,uv_pars_vertex:hp,uv_vertex:up,worldpos_vertex:dp,background_vert:fp,background_frag:pp,backgroundCube_vert:mp,backgroundCube_frag:gp,cube_vert:vp,cube_frag:xp,depth_vert:bp,depth_frag:_p,distance_vert:yp,distance_frag:Sp,equirect_vert:Mp,equirect_frag:wp,linedashed_vert:Tp,linedashed_frag:Ap,meshbasic_vert:Ep,meshbasic_frag:Rp,meshlambert_vert:Cp,meshlambert_frag:Pp,meshmatcap_vert:Ip,meshmatcap_frag:Lp,meshnormal_vert:Dp,meshnormal_frag:Np,meshphong_vert:Fp,meshphong_frag:Op,meshphysical_vert:Up,meshphysical_frag:zp,meshtoon_vert:kp,meshtoon_frag:Bp,points_vert:Vp,points_frag:Gp,shadow_vert:Wp,shadow_frag:Hp,sprite_vert:qp,sprite_frag:Xp},Ws=class extends Nt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ms(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Zi(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Mi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ut,blending:Mn});r.uniforms.tEquirect.value=t;let a=new tt(s,r),o=t.minFilter;return t.minFilter===pn&&(t.minFilter=St),new Yi(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ja=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Yi(1,10,null),this._boxMesh=new tt(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Zn||e.mapping===oi?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ya(i,e,t){return new Ws(i,{minFilter:pn,generateMipmaps:e,type:an,colorSpace:hs,depthBuffer:t})}function $i(i,e,t){return new Ke({name:i,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:Ut,blending:Mn,depthTest:!1,depthWrite:!1})}function xh(i){return $i(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bh(i){return $i(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Zp=256,_h=256,jp=512,Ic=class{constructor(e){this._cubeMapGenerator=new ja(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(qa(6/r),16),Zp),o=Math.min(2*a,_h),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ya(a,!1,!1),n.texture.minFilter=St);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Yp());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Zn||e.mapping===oi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(qa(s),_h),jp);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ya(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Yp(){return $i("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var _e={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},zn={basic:{uniforms:qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:qt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:qt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:qt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new et(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:qt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:qt([_e.points,_e.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:qt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:qt([_e.common,_e.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:qt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:qt([_e.sprite,_e.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:qt([_e.common,_e.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:qt([_e.lights,_e.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};zn.physical={uniforms:qt([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Xa={r:0,b:0,g:0},Kp=new rt,Vh=new Be;Vh.set(-1,0,0,0,1,0,0,0,1);function Jp(i,e,t,n,s,r){let a=new et(0),o=s===!0?0:1,c,l,h=null,f=0,u=null,m=new WeakMap,v=null;function _(R){let w=R.isScene===!0?R.background:null;if(w&&w.isTexture){let d=w.mapping;(d===Zn||d===oi||d===Ls||d===Ds)&&R.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(R):w=e.get(w)}return w}function g(R){let w=R.background,d=m.get(R);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},m.set(R,d));let y=R.backgroundBlurriness;if(d.texture!==w||d.version!==w.pmremVersion||d.blurriness!==y){let L=w.image;if(!(L&&(w.isCubeTexture===!0?L.length===6&&L.includes(void 0)===!1:L.height>0)))return null;v===null&&(v=new Ic(i)),d.renderTarget=v.fromTexture(w,y,d.renderTarget),d.texture!==w&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),w.addEventListener("dispose",d.onTextureDispose),d.texture=w),d.version=w.pmremVersion,d.blurriness=y}return d.renderTarget.texture}function p(R){let w=!1,d=_(R);d===null?P(a,o):d&&d.isColor&&(P(d,1),w=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(R,w){let d=_(w);d&&d.isCubeTexture?(l===void 0&&(l=new tt(new Zi(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Mi(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,L,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(w.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vh),l.material.toneMapped=$e.getTransfer(d.colorSpace)!==ot,(h!==d||f!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new tt(new Sn(2,2),new Ke({name:"BackgroundMaterial",uniforms:Mi(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=$e.getTransfer(d.colorSpace)!==ot,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||f!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,f=d.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null))}function P(R,w){R.getRGB(Xa,_c(i)),t.buffers.color.setClear(Xa.r,Xa.g,Xa.b,w,r)}function T(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(R,w=1){a.set(R),o=w,P(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,P(a,o)},render:p,addToRenderList:S,dispose:T}}function Qp(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(E,C,I,U,k){let q=!1,B=f(E,U,I,C);r!==B&&(r=B,l(r.object)),q=m(E,U,I,k),q&&v(E,U,I,k),k!==null&&e.update(k,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,T(E,C,I,U),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function c(){return i.createVertexArray()}function l(E){return i.bindVertexArray(E)}function h(E){return i.deleteVertexArray(E)}function f(E,C,I,U){let k=U.wireframe===!0,q=n[C.id];q===void 0&&(q={},n[C.id]=q);let B=E.isInstancedMesh===!0?E.id:0,j=q[B];j===void 0&&(j={},q[B]=j);let W=j[I.id];W===void 0&&(W={},j[I.id]=W);let K=W[k];return K===void 0&&(K=u(c()),W[k]=K),K}function u(E){let C=[],I=[],U=[];for(let k=0;k<t;k++)C[k]=0,I[k]=0,U[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:U,object:E,attributes:{},index:null}}function m(E,C,I,U){let k=r.attributes,q=C.attributes,B=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let re=k[W],ae=q[W];if(ae===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(ae=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(ae=E.instanceColor)),re===void 0||re.attribute!==ae||ae&&re.data!==ae.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function v(E,C,I,U){let k={},q=C.attributes,B=0,j=I.getAttributes();for(let W in j)if(j[W].location>=0){let re=q[W];re===void 0&&(W==="instanceMatrix"&&E.instanceMatrix&&(re=E.instanceMatrix),W==="instanceColor"&&E.instanceColor&&(re=E.instanceColor));let ae={};ae.attribute=re,re&&re.data&&(ae.data=re.data),k[W]=ae,B++}r.attributes=k,r.attributesNum=B,r.index=U}function _(){let E=r.newAttributes;for(let C=0,I=E.length;C<I;C++)E[C]=0}function g(E){p(E,0)}function p(E,C){let I=r.newAttributes,U=r.enabledAttributes,k=r.attributeDivisors;I[E]=1,U[E]===0&&(i.enableVertexAttribArray(E),U[E]=1),k[E]!==C&&(i.vertexAttribDivisor(E,C),k[E]=C)}function S(){let E=r.newAttributes,C=r.enabledAttributes;for(let I=0,U=C.length;I<U;I++)C[I]!==E[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function P(E,C,I,U,k,q,B){B===!0?i.vertexAttribIPointer(E,C,I,k,q):i.vertexAttribPointer(E,C,I,U,k,q)}function T(E,C,I,U){_();let k=U.attributes,q=I.getAttributes(),B=C.defaultAttributeValues;for(let j in q){let W=q[j];if(W.location>=0){let K=k[j];if(K===void 0&&(j==="instanceMatrix"&&E.instanceMatrix&&(K=E.instanceMatrix),j==="instanceColor"&&E.instanceColor&&(K=E.instanceColor)),K!==void 0){let re=K.normalized,ae=K.itemSize,ge=e.get(K);if(ge===void 0)continue;let O=ge.buffer,Z=ge.type,ee=ge.bytesPerElement,oe=Z===i.INT||Z===i.UNSIGNED_INT||K.gpuType===ca;if(K.isInterleavedBufferAttribute){let se=K.data,Me=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Ce=K.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let ye=0;ye<W.locationSize;ye++)p(W.location+ye,se.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ye=0;ye<W.locationSize;ye++)g(W.location+ye);i.bindBuffer(i.ARRAY_BUFFER,O);for(let ye=0;ye<W.locationSize;ye++)P(W.location+ye,ae/W.locationSize,Z,re,Me*ee,(Ce+ae/W.locationSize*ye)*ee,oe)}else{if(K.isInstancedBufferAttribute){for(let se=0;se<W.locationSize;se++)p(W.location+se,K.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let se=0;se<W.locationSize;se++)g(W.location+se);i.bindBuffer(i.ARRAY_BUFFER,O);for(let se=0;se<W.locationSize;se++)P(W.location+se,ae/W.locationSize,Z,re,ae*ee,ae/W.locationSize*se*ee,oe)}}else if(B!==void 0){let re=B[j];if(re!==void 0)switch(re.length){case 2:i.vertexAttrib2fv(W.location,re);break;case 3:i.vertexAttrib3fv(W.location,re);break;case 4:i.vertexAttrib4fv(W.location,re);break;default:i.vertexAttrib1fv(W.location,re)}}}}S()}function R(){L();for(let E in n){let C=n[E];for(let I in C){let U=C[I];for(let k in U){let q=U[k];for(let B in q)h(q[B].object),delete q[B];delete U[k]}}delete n[E]}}function w(E){if(n[E.id]===void 0)return;let C=n[E.id];for(let I in C){let U=C[I];for(let k in U){let q=U[k];for(let B in q)h(q[B].object),delete q[B];delete U[k]}}delete n[E.id]}function d(E){for(let C in n){let I=n[C];for(let U in I){let k=I[U];if(k[E.id]===void 0)continue;let q=k[E.id];for(let B in q)h(q[B].object),delete q[B];delete k[E.id]}}}function y(E){for(let C in n){let I=n[C],U=E.isInstancedMesh===!0?E.id:0,k=I[U];if(k!==void 0){for(let q in k){let B=k[q];for(let j in B)h(B[j].object),delete B[j];delete k[q]}delete I[U],Object.keys(I).length===0&&delete n[C]}}}function L(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:R,releaseStatesOfGeometry:w,releaseStatesOfObject:y,releaseStatesOfProgram:d,initAttributes:_,enableAttribute:g,disableUnusedAttributes:S}}function $p(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let m=0;m<h;m++)u+=l[m];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function em(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==An&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let y=d===an&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==zt&&d!==rn&&!y&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Fe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:P,maxFragmentUniforms:T,maxSamples:R,samples:w}}function tm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new tn,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let m=f.length!==0||u||n!==0||s;return s=u,n=f.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,m){let v=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,p=i.get(f);if(!s||v===null||v.length===0||r&&!g)r?h(null):l();else{let S=r?0:n,P=S*4,T=p.clippingState||null;c.value=T,T=h(v,u,P,m);for(let R=0;R!==P;++R)T[R]=t[R];p.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,m,v){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=c.value,v!==!0||g===null){let p=m+_*4,S=u.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let P=0,T=m;P!==_;++P,T+=4)a.copy(f[P]).applyMatrix4(S,o),a.normal.toArray(g,T),g[T+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}var yh=256,nm=3,im=20,Gh=256,Wh=16,sm=3,rm=new N,am=new et,Ka=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ja(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=rm}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,u=c.autoClearColor,m=c.autoClearDepth,v=c.autoClearStencil,_=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(e.background=c.getClearColor(am));let g=new Yi(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=f,c.autoClearColor=u,c.autoClearDepth=m,c.autoClearStencil=v,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(yh,qa(e))}_fromTexture(e,t){e.mapping===Zn||e.mapping===oi?this._setSize(e.image.length===0?yh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ya(e,!1,!1),n=Math.log2(e)-nm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ya(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=om(),this._integrationMaterial=cm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wh);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-sm)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(Gh*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=lm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function om(){return $i("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Gh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function cm(){return $i("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lm(){return $i("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${im}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function hm(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,m=!1){return u==null?null:m?a(u):r(u)}function r(u){if(u&&u.isTexture){let m=u.mapping;if(m===Ls||m===Ds)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let _=new Ws(v.height);return _.fromEquirectangularTexture(i,u),e.set(u,_),u.addEventListener("dispose",l),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let m=u.mapping,v=m===Ls||m===Ds,_=m===Zn||m===oi;if(v||_){let g=t.get(u),p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return n===null&&(n=new Ka(i)),g=v?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let S=u.image;return v&&S&&S.height>0||_&&S&&c(S)?(n===null&&(n=new Ka(i)),g=v?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,m){return m===Ls?u.mapping=Zn:m===Ds&&(u.mapping=oi),u}function c(u){let m=0,v=6;for(let _=0;_<v;_++)u[_]!==void 0&&m++;return m===v}function l(u){let m=u.target;m.removeEventListener("dispose",l);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function h(u){let m=u.target;m.removeEventListener("dispose",h);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function um(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&In("WebGLRenderer: "+n+" extension not supported."),s}}}function dm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let _=r.get(v);_&&(e.remove(_),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(v){let _=v.attributes;for(let g in _)e.update(_[g],i.ARRAY_BUFFER)}function f(v){let _=v.index,g=v.attributes.position,p=0;if(g===void 0)return;let S=_!==null?_.count:g.count-1,P=g.count>=65535?xs:vs,T=new P(Math.ceil(S/3)*6,1),R=T.array;if(_!==null){let d=_.array;p=_.version;for(let y=0,L=0;y<S;y+=3){let M=d[y+0],E=d[y+1],C=d[y+2];R[L++]=M,R[L++]=E,R[L++]=E,R[L++]=C,R[L++]=C,R[L++]=M}}else{p=g.version;for(let d=0,y=0;d<S;d+=3){let L=d+0,M=d+1,E=d+2;R[y++]=L,R[y++]=M,R[y++]=M,R[y++]=E,R[y++]=E,R[y++]=L}}T.version=p;let w=r.get(v);w&&e.remove(w),r.set(v,T)}function u(v){let _=r.get(v);if(_){let g=v.index;g!==null&&_.version<g.version&&f(v)}else f(v);return r.get(v)}function m(){for(let v in s){let _=s[v].deref();_!==void 0&&c(_)}}return{get:l,update:h,getWireframeAttribute:u,dispose:m}}function fm(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function l(f,u,m){m!==0&&(i.drawElementsInstanced(n,u,r,f*a,m),t.update(u,n,m))}function h(f,u,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,m);let _=0;for(let g=0;g<m;g++)_+=u[g];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function pm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function mm(i,e,t){let n=new WeakMap,s=new it;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let L=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",L)};u!==void 0&&u.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[],P=0;m===!0&&(P=1),v===!0&&(P=2),_===!0&&(P=3);let T=o.attributes.position.count*P,R=1;T>e.maxTextureSize&&(R=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let w=new Float32Array(T*R*4*f),d=new ps(w,T,R,f);d.type=rn,d.needsUpdate=!0;let y=P*4;for(let M=0;M<f;M++){let E=g[M],C=p[M],I=S[M],U=T*R*4*M;for(let k=0;k<E.count;k++){let q=k*y;m===!0&&(s.fromBufferAttribute(E,k),w[U+q+0]=s.x,w[U+q+1]=s.y,w[U+q+2]=s.z,w[U+q+3]=0),v===!0&&(s.fromBufferAttribute(C,k),w[U+q+4]=s.x,w[U+q+5]=s.y,w[U+q+6]=s.z,w[U+q+7]=0),_===!0&&(s.fromBufferAttribute(I,k),w[U+q+8]=s.x,w[U+q+9]=s.y,w[U+q+10]=s.z,w[U+q+11]=I.itemSize===4?s.w:1)}}u={count:f,texture:d,size:new We(T,R)},n.set(o,u),o.addEventListener("dispose",L)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<l.length;_++)m+=l[_];let v=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function gm(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,f=l.geometry,u=e.get(l,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==h&&(m.update(),r.set(m,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var vm={[Jo]:"LINEAR_TONE_MAPPING",[Qo]:"REINHARD_TONE_MAPPING",[$o]:"CINEON_TONE_MAPPING",[ec]:"ACES_FILMIC_TONE_MAPPING",[nc]:"AGX_TONE_MAPPING",[ic]:"NEUTRAL_TONE_MAPPING",[tc]:"CUSTOM_TONE_MAPPING"};function xm(i,e,t,n,s,r){let a=new Nt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new gt;h.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let f=new Wr({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new tt(h,f),m=new ji(-1,1,1,-1,0,1),v=null,_=null,g=!1,p,S=null,P=[],T=!1,R=performance.now();this.setSize=function(w,d){a.setSize(w,d),o!==null&&o.setSize(w,d),c!==null&&c.setSize(w,d);for(let y=0;y<P.length;y++){let L=P[y];L.setSize&&L.setSize(w,d)}},this.setEffects=function(w){P=w,T=P.length>0&&P[0].isRenderPass===!0;let d=a.width,y=a.height;P.length>0&&o===null&&(o=new Nt(d,y,{type:an,depthBuffer:!1,stencilBuffer:!1}),c=new Nt(d,y,{type:an,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&P.some(M=>M.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&l===null&&(l=new Xn(d,y),r===!0&&(l.format=On,l.type=Si)),a.dispose(),a.depthTexture=L?l:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let M=0;M<P.length;M++){let E=P[M];E.setSize&&E.setSize(d,y),L&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(l)}},this.begin=function(w,d){if(g||w.toneMapping===fn&&P.length===0)return!1;if(S=d,d!==null){let y=d.width,L=d.height;(a.width!==y||a.height!==L)&&this.setSize(y,L)}return T===!1&&w.setRenderTarget(a),p=w.toneMapping,w.toneMapping=fn,!0},this.hasRenderPass=function(){return T},this.end=function(w){w.toneMapping=p,g=!0;let d=performance.now(),y=(d-R)/1e3;R=d;let L=a,M=o;for(let E=0;E<P.length;E++){let C=P[E];C.enabled!==!1&&(C.render(w,M,L,y),C.needsSwap!==!1&&(L=M,M=M===o?c:o))}if(v!==w.outputColorSpace||_!==w.toneMapping){v=w.outputColorSpace,_=w.toneMapping,f.defines={},$e.getTransfer(v)===ot&&(f.defines.SRGB_TRANSFER="");let E=vm[_];E&&(f.defines[E]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=L.texture,w.setRenderTarget(S),w.render(u,m),S=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Hh=new Ot,qh=new Xn(1,1),Xh=new Ts(1),Zh=new ps,jh=new zr,Yh=new Ms,Sh=[],Mh=[],wh=new Float32Array(16),Th=new Float32Array(9),Ah=new Float32Array(4);function es(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Sh[s];if(r===void 0&&(r=new Float32Array(s),Sh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ct(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Pt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Qa(i,e){let t=Mh[e];t===void 0&&(t=new Int32Array(e),Mh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function bm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function _m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2fv(this.addr,e),Pt(t,e)}}function ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;i.uniform3fv(this.addr,e),Pt(t,e)}}function Sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4fv(this.addr,e),Pt(t,e)}}function Mm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;Ah.set(n),i.uniformMatrix2fv(this.addr,!1,Ah),Pt(t,n)}}function wm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;Th.set(n),i.uniformMatrix3fv(this.addr,!1,Th),Pt(t,n)}}function Tm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Pt(t,e)}else{if(Ct(t,n))return;wh.set(n),i.uniformMatrix4fv(this.addr,!1,wh),Pt(t,n)}}function Am(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Em(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2iv(this.addr,e),Pt(t,e)}}function Rm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3iv(this.addr,e),Pt(t,e)}}function Cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4iv(this.addr,e),Pt(t,e)}}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;i.uniform2uiv(this.addr,e),Pt(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;i.uniform3uiv(this.addr,e),Pt(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;i.uniform4uiv(this.addr,e),Pt(t,e)}}function $a(i){return i.version===0&&(i.compareFunction=mc,i.needsUpdate=!0),i}function Nm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=$a(qh):r=Hh,t.setTexture2D(e||r,s)}function Fm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jh,s)}function Om(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=$a(Xh):r=Yh,t.setTextureCube(e||r,s)}function Um(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Zh,s)}function zm(i){switch(i){case 5126:return bm;case 35664:return _m;case 35665:return ym;case 35666:return Sm;case 35674:return Mm;case 35675:return wm;case 35676:return Tm;case 5124:case 35670:return Am;case 35667:case 35671:return Em;case 35668:case 35672:return Rm;case 35669:case 35673:return Cm;case 5125:return Pm;case 36294:return Im;case 36295:return Lm;case 36296:return Dm;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Um}}function km(i,e){i.uniform1fv(this.addr,e)}function Bm(i,e){let t=es(e,this.size,2);i.uniform2fv(this.addr,t)}function Vm(i,e){let t=es(e,this.size,3);i.uniform3fv(this.addr,t)}function Gm(i,e){let t=es(e,this.size,4);i.uniform4fv(this.addr,t)}function Wm(i,e){let t=es(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Hm(i,e){let t=es(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qm(i,e){let t=es(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Xm(i,e){i.uniform1iv(this.addr,e)}function Zm(i,e){i.uniform2iv(this.addr,e)}function jm(i,e){i.uniform3iv(this.addr,e)}function Ym(i,e){i.uniform4iv(this.addr,e)}function Km(i,e){i.uniform1uiv(this.addr,e)}function Jm(i,e){i.uniform2uiv(this.addr,e)}function Qm(i,e){i.uniform3uiv(this.addr,e)}function $m(i,e){i.uniform4uiv(this.addr,e)}function eg(i,e,t){let n=this.cache,s=e.length,r=Qa(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=$a(qh):a=Hh;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function tg(i,e,t){let n=this.cache,s=e.length,r=Qa(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jh,r[a])}function ng(i,e,t){let n=this.cache,s=e.length,r=Qa(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=$a(Xh):a=Yh;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function ig(i,e,t){let n=this.cache,s=e.length,r=Qa(t,s);Ct(n,r)||(i.uniform1iv(this.addr,r),Pt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Zh,r[a])}function sg(i){switch(i){case 5126:return km;case 35664:return Bm;case 35665:return Vm;case 35666:return Gm;case 35674:return Wm;case 35675:return Hm;case 35676:return qm;case 5124:case 35670:return Xm;case 35667:case 35671:return Zm;case 35668:case 35672:return jm;case 35669:case 35673:return Ym;case 5125:return Km;case 36294:return Jm;case 36295:return Qm;case 36296:return $m;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}var Lc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=zm(t.type)}},Dc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sg(t.type)}},Nc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Cc=/(\w+)(\])?(\[|\.)?/g;function Eh(i,e){i.seq.push(e),i.map[e.id]=e}function rg(i,e,t){let n=i.name,s=n.length;for(Cc.lastIndex=0;;){let r=Cc.exec(n),a=Cc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Eh(t,l===void 0?new Lc(o,i,e):new Dc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Nc(o),Eh(t,f)),t=f}}}var Qi=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);rg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Rh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ag=37297,og=0;function cg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ch=new Be;function lg(i){$e._getMatrix(Ch,$e.workingColorSpace,i);let e=`mat3( ${Ch.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case us:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ph(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+cg(i.getShaderSource(e),o)}else return r}function hg(i,e){let t=lg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ug={[Jo]:"Linear",[Qo]:"Reinhard",[$o]:"Cineon",[ec]:"ACESFilmic",[nc]:"AgX",[ic]:"Neutral",[tc]:"Custom"};function dg(i,e){let t=ug[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Za=new N;function fg(){$e.getLuminanceCoefficients(Za);let i=Za.x.toFixed(4),e=Za.y.toFixed(4),t=Za.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function mg(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function gg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Gs(i){return i!==""}function Ih(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Lh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fc(i){return i.replace(vg,xg)}function xg(i,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fc(t)}var bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dh(i){return i.replace(bg,_g)}function _g(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Nh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var yg={[Is]:"SHADOWMAP_TYPE_PCF",[Ki]:"SHADOWMAP_TYPE_VSM"};function Sg(i){return yg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mg={[oi]:"ENVMAP_MODE_REFRACTION"};function wg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Mg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Tg={[Ko]:"ENVMAP_BLENDING_MULTIPLY",[Ql]:"ENVMAP_BLENDING_MIX",[$l]:"ENVMAP_BLENDING_ADD"};function Ag(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Tg[i.combine]||"ENVMAP_BLENDING_NONE"}function Eg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=Sg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=wg(t),f=Ag(t),u=pg(t),m=mg(r),v=s.createProgram(),_,g,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Gs).join(`
`),_.length>0&&(_+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Gs).join(`
`),g.length>0&&(g+=`
`)):(_=[Nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),g=[Nh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fn?"#define TONE_MAPPING":"",t.toneMapping!==fn?Xe.tonemapping_pars_fragment:"",t.toneMapping!==fn?dg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,hg("linearToOutputTexel",t.outputColorSpace),fg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Gs).join(`
`)),a=Fc(a),a=Ih(a,t),a=Lh(a,t),o=Fc(o),o=Ih(o,t),o=Lh(o,t),a=Dh(a),o=Dh(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,g=["#define varying in",t.glslVersion===gc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let S=p+_+a,P=p+g+o,T=Rh(s,s.VERTEX_SHADER,S),R=Rh(s,s.FRAGMENT_SHADER,P);s.attachShader(v,T),s.attachShader(v,R),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function w(M){if(i.debug.checkShaderErrors){let E=s.getProgramInfoLog(v)||"",C=s.getShaderInfoLog(T)||"",I=s.getShaderInfoLog(R)||"",U=E.trim(),k=C.trim(),q=I.trim(),B=!0,j=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,R);else{let W=Ph(s,T,"vertex"),K=Ph(s,R,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+U+`
`+W+`
`+K)}else U!==""?Fe("WebGLProgram: Program Info Log:",U):(k===""||q==="")&&(j=!1);j&&(M.diagnostics={runnable:B,programLog:U,vertexShader:{log:k,prefix:_},fragmentShader:{log:q,prefix:g}})}s.deleteShader(T),s.deleteShader(R),d=new Qi(s,v),y=gg(s,v)}let d;this.getUniforms=function(){return d===void 0&&w(this),d};let y;this.getAttributes=function(){return y===void 0&&w(this),y};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(v,ag)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=og++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=R,this}var Rg=0,Oc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uc(e),t.set(e,n)),n}},Uc=class{constructor(e){this.id=Rg++,this.code=e,this.usedTimes=0}};function Cg(i){return i===ci||i===zs||i===ks}function Pg(i,e,t,n,s,r){let a=new ms,o=new Oc,c=new Set,l=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(d){return c.add(d),d===0?"uv":`uv${d}`}function v(d,y,L,M,E,C){let I=M.fog,U=E.geometry,k=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?M.environment:null,q=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,B=e.get(d.envMap||k,q),j=u[d.type],W=n.precision;d.precision!==null&&(W=n.getMaxPrecision(d.precision),W!==d.precision&&Fe("WebGLProgram.getParameters:",d.precision,"not supported, using",W,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,re=K!==void 0?K.length:0,ae=0;U.morphAttributes.position!==void 0&&(ae=1),U.morphAttributes.normal!==void 0&&(ae=2),U.morphAttributes.color!==void 0&&(ae=3);let ge,O,Z,ee;if(j){let be=zn[j];ge=be.vertexShader,O=be.fragmentShader}else{ge=d.vertexShader,O=d.fragmentShader;let be=o.getVertexShaderStage(d),qe=o.getFragmentShaderStage(d);o.update(d,be,qe),Z=be.id,ee=qe.id}let oe=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),Me=E.isInstancedMesh===!0,Ce=E.isBatchedMesh===!0,ye=!!d.map,Ge=!!d.matcap,nt=!!B,le=nt&&B.isPMREMTexture===!0,Oe=!!d.aoMap,Le=!!d.lightMap,Ve=!!d.bumpMap&&d.wireframe===!1,ke=!!d.normalMap,ut=!!d.displacementMap,dt=!!d.emissiveMap,kt=!!d.metalnessMap,Yt=!!d.roughnessMap,Xt=d.anisotropy>0,z=d.clearcoat>0,Bt=d.diffuseRoughness>0,ct=d.dispersion>0,lt=d.retroreflectivity>0,ue=d.iridescence>0,vt=d.sheen>0,Ie=d.transmission>0,Ue=Xt&&!!d.anisotropyMap,A=z&&!!d.clearcoatMap,x=z&&!!d.clearcoatNormalMap,V=z&&!!d.clearcoatRoughnessMap,te=Bt&&!!d.diffuseRoughnessMap,$=ue&&!!d.iridescenceMap,he=ue&&!!d.iridescenceThicknessMap,fe=vt&&!!d.sheenColorMap,J=vt&&!!d.sheenRoughnessMap,Q=!!d.specularMap,de=!!d.specularColorMap,we=!!d.specularIntensityMap,D=Ie&&!!d.transmissionMap,Y=Ie&&!!d.thicknessMap,ne=!!d.gradientMap,ce=!!d.alphaMap,ve=d.alphaTest>0,xe=!!d.alphaHash,De=!!d.extensions,ie=fn;d.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ie=i.toneMapping);let He=le?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Re={shaderID:j,shaderType:d.type,shaderName:d.name,vertexShader:ge,fragmentShader:O,defines:d.defines,customVertexShaderID:Z,customFragmentShaderID:ee,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:W,batching:Ce,batchingColor:Ce&&E._colorsTexture!==null,instancing:Me,instancingColor:Me&&E.instanceColor!==null,instancingMorph:Me&&E.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:$e.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:ye,matcap:Ge,envMap:nt,envMapMode:nt&&B.mapping,envMapPMREM:le,envMapMaxLod:le?He.length-1:null,envMapSize:le?He[0].width:null,aoMap:Oe,lightMap:Le,bumpMap:Ve,normalMap:ke,displacementMap:ut,emissiveMap:dt,normalMapObjectSpace:ke&&d.normalMapType===nh,normalMapTangentSpace:ke&&d.normalMapType===dc,packedNormalMap:ke&&d.normalMapType===dc&&Cg(d.normalMap.format),metalnessMap:kt,roughnessMap:Yt,anisotropy:Xt,anisotropyMap:Ue,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:V,diffuseRoughness:Bt,diffuseRoughnessMap:te,dispersion:ct,retroreflection:lt,iridescence:ue,iridescenceMap:$,iridescenceThicknessMap:he,sheen:vt,sheenColorMap:fe,sheenRoughnessMap:J,specularMap:Q,specularColorMap:de,specularIntensityMap:we,transmission:Ie,transmissionMap:D,thicknessMap:Y,gradientMap:ne,opaque:d.transparent===!1&&d.blending===wn&&d.alphaToCoverage===!1,alphaMap:ce,alphaTest:ve,alphaHash:xe,combine:d.combine,mapUv:ye&&m(d.map.channel),aoMapUv:Oe&&m(d.aoMap.channel),lightMapUv:Le&&m(d.lightMap.channel),bumpMapUv:Ve&&m(d.bumpMap.channel),normalMapUv:ke&&m(d.normalMap.channel),displacementMapUv:ut&&m(d.displacementMap.channel),emissiveMapUv:dt&&m(d.emissiveMap.channel),metalnessMapUv:kt&&m(d.metalnessMap.channel),roughnessMapUv:Yt&&m(d.roughnessMap.channel),anisotropyMapUv:Ue&&m(d.anisotropyMap.channel),clearcoatMapUv:A&&m(d.clearcoatMap.channel),clearcoatNormalMapUv:x&&m(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&m(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&m(d.diffuseRoughnessMap.channel),iridescenceMapUv:$&&m(d.iridescenceMap.channel),iridescenceThicknessMapUv:he&&m(d.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&m(d.sheenColorMap.channel),sheenRoughnessMapUv:J&&m(d.sheenRoughnessMap.channel),specularMapUv:Q&&m(d.specularMap.channel),specularColorMapUv:de&&m(d.specularColorMap.channel),specularIntensityMapUv:we&&m(d.specularIntensityMap.channel),transmissionMapUv:D&&m(d.transmissionMap.channel),thicknessMapUv:Y&&m(d.thicknessMap.channel),alphaMapUv:ce&&m(d.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ke||Xt),vertexNormals:!!U.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!U.attributes.uv&&(ye||ce),fog:!!I,useFog:d.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||U.attributes.normal===void 0&&ke===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:E.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:re,morphTextureStride:ae,numSunLights:y.sun.length,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numSunLightShadows:y.sunShadowMap.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbeGrids:C.filter(be=>be.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:ye&&d.map.isVideoTexture===!0&&$e.getTransfer(d.map.colorSpace)===ot,decodeVideoTextureEmissive:dt&&d.emissiveMap.isVideoTexture===!0&&$e.getTransfer(d.emissiveMap.colorSpace)===ot,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Jt,flipSided:d.side===Ut,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:De&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&d.extensions.multiDraw===!0||Ce)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Re.vertexUv1s=c.has(1),Re.vertexUv2s=c.has(2),Re.vertexUv3s=c.has(3),c.clear(),Re}function _(d){let y=[];if(d.shaderID?y.push(d.shaderID):(y.push(d.customVertexShaderID),y.push(d.customFragmentShaderID)),d.defines!==void 0)for(let L in d.defines)y.push(L),y.push(d.defines[L]);return d.isRawShaderMaterial===!1&&(g(y,d),p(y,d)),y.push(d.customProgramCacheKey),y.join()}function g(d,y){d.push(y.precision),d.push(y.outputColorSpace),d.push(y.envMapMode),d.push(y.envMapPMREM),d.push(y.envMapMaxLod),d.push(y.envMapSize),d.push(y.mapUv),d.push(y.alphaMapUv),d.push(y.lightMapUv),d.push(y.aoMapUv),d.push(y.bumpMapUv),d.push(y.normalMapUv),d.push(y.displacementMapUv),d.push(y.emissiveMapUv),d.push(y.metalnessMapUv),d.push(y.roughnessMapUv),d.push(y.anisotropyMapUv),d.push(y.clearcoatMapUv),d.push(y.clearcoatNormalMapUv),d.push(y.clearcoatRoughnessMapUv),d.push(y.diffuseRoughnessMapUv),d.push(y.iridescenceMapUv),d.push(y.iridescenceThicknessMapUv),d.push(y.sheenColorMapUv),d.push(y.sheenRoughnessMapUv),d.push(y.specularMapUv),d.push(y.specularColorMapUv),d.push(y.specularIntensityMapUv),d.push(y.transmissionMapUv),d.push(y.thicknessMapUv),d.push(y.combine),d.push(y.fogExp2),d.push(y.sizeAttenuation),d.push(y.morphTargetsCount),d.push(y.numSunLights),d.push(y.numDirLights),d.push(y.numPointLights),d.push(y.numSpotLights),d.push(y.numSpotLightMaps),d.push(y.numHemiLights),d.push(y.numRectAreaLights),d.push(y.numSunLightShadows),d.push(y.numDirLightShadows),d.push(y.numPointLightShadows),d.push(y.numSpotLightShadows),d.push(y.numSpotLightShadowsWithMaps),d.push(y.numLightProbeGrids),d.push(y.shadowMapType),d.push(y.toneMapping),d.push(y.numClippingPlanes),d.push(y.numClipIntersection),d.push(y.depthPacking)}function p(d,y){a.disableAll(),y.instancing&&a.enable(0),y.instancingColor&&a.enable(1),y.instancingMorph&&a.enable(2),y.matcap&&a.enable(3),y.envMap&&a.enable(4),y.normalMapObjectSpace&&a.enable(5),y.normalMapTangentSpace&&a.enable(6),y.clearcoat&&a.enable(7),y.iridescence&&a.enable(8),y.alphaTest&&a.enable(9),y.vertexColors&&a.enable(10),y.vertexAlphas&&a.enable(11),y.vertexUv1s&&a.enable(12),y.vertexUv2s&&a.enable(13),y.vertexUv3s&&a.enable(14),y.vertexTangents&&a.enable(15),y.anisotropy&&a.enable(16),y.alphaHash&&a.enable(17),y.batching&&a.enable(18),y.dispersion&&a.enable(19),y.retroreflection&&a.enable(24),y.diffuseRoughness&&a.enable(25),y.batchingColor&&a.enable(20),y.gradientMap&&a.enable(21),y.packedNormalMap&&a.enable(22),y.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reversedDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),y.numLightProbeGrids>0&&a.enable(22),y.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function S(d){let y=u[d.type],L;if(y){let M=zn[y];L=mh.clone(M.uniforms)}else L=d.uniforms;return L}function P(d,y){let L=h.get(y);return L!==void 0?++L.usedTimes:(L=new Eg(i,y,d,s),l.push(L),h.set(y,L)),L}function T(d){if(--d.usedTimes===0){let y=l.indexOf(d);l[y]=l[l.length-1],l.pop(),h.delete(d.cacheKey),d.destroy()}}function R(d){o.remove(d)}function w(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:S,acquireProgram:P,releaseProgram:T,releaseShaderCache:R,programs:l,dispose:w}}function Ig(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Lg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Fh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Oh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let m=0;return u.isInstancedMesh&&(m+=2),u.isSkinnedMesh&&(m+=1),m}function o(u,m,v,_,g,p){let S=i[e];return S===void 0?(S={id:u.id,object:u,geometry:m,material:v,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:g,group:p},i[e]=S):(S.id=u.id,S.object=u,S.geometry=m,S.material=v,S.materialVariant=a(u),S.groupOrder=_,S.renderOrder=u.renderOrder,S.z=g,S.group=p),e++,S}function c(u,m,v,_,g,p,S){S.reversedDepth===!0&&(g=-g);let P=o(u,m,v,_,g,p);v.transmission>0?n.push(P):v.transparent===!0?s.push(P):t.push(P)}function l(u,m,v,_,g,p){let S=o(u,m,v,_,g,p);v.transmission>0?n.unshift(S):v.transparent===!0?s.unshift(S):t.unshift(S)}function h(u,m){t.length>1&&t.sort(u||Lg),n.length>1&&n.sort(m||Fh),s.length>1&&s.sort(m||Fh)}function f(){for(let u=e,m=i.length;u<m;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:f,sort:h}}function Dg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Oh,i.set(n,[a])):s>=r.length?(a=new Oh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Ng(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new et};break;case"SpotLight":t={position:new N,direction:new N,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Fg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Og=0;function Ug(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zg(i){let e=new Ng,t=Fg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new rt,a=new rt;function o(l){let h=0,f=0,u=0,m=0,v=0,_=0,g=0,p=0,S=0,P=0,T=0,R=0,w=0,d=0,y=0,L=0;l.sort(Ug);for(let E=0,C=l.length;E<C;E++){let I=l[E],U=I.color,k=I.intensity,q=I.distance,B=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===ci?B=I.shadow.map.texture:B=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=U.r*k,f+=U.g*k,u+=U.b*k;else if(I.isSunLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,K=t.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[v]=K,n.sunShadowMap[v]=B;let re=W.getViewportCount();for(let ae=0;ae<re;ae++)n.sunShadowMatrix[_+ae]=W.getMatrix(ae),n.sunShadowCascade[_+ae]=W._cascadeData[ae];_+=re,v++}n.sun[m]=j,m++}else if(I.isDirectionalLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let W=I.shadow,K=t.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=I.shadow.matrix,R++}n.directional[g]=j,g++}else if(I.isSpotLight){let j=e.get(I);j.position.setFromMatrixPosition(I.matrixWorld),j.color.copy(U).multiplyScalar(k),j.distance=q,j.coneCos=Math.cos(I.angle),j.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),j.decay=I.decay,n.spot[S]=j;let W=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,W.updateMatrices(I),I.castShadow&&L++),n.spotLightMatrix[S]=W.matrix,I.castShadow){let K=t.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,n.spotShadow[S]=K,n.spotShadowMap[S]=B,d++}S++}else if(I.isRectAreaLight){let j=e.get(I);j.color.copy(U).multiplyScalar(k),j.halfWidth.set(I.width*.5,0,0),j.halfHeight.set(0,I.height*.5,0),n.rectArea[P]=j,P++}else if(I.isPointLight){let j=e.get(I);if(j.color.copy(I.color).multiplyScalar(I.intensity),j.distance=I.distance,j.decay=I.decay,I.castShadow){let W=I.shadow,K=t.get(I);K.shadowIntensity=W.intensity,K.shadowBias=W.bias,K.shadowNormalBias=W.normalBias,K.shadowRadius=W.radius,K.shadowMapSize=W.mapSize,K.shadowCameraNear=W.camera.near,K.shadowCameraFar=W.camera.far,n.pointShadow[p]=K,n.pointShadowMap[p]=B,n.pointShadowMatrix[p]=I.shadow.matrix,w++}n.point[p]=j,p++}else if(I.isHemisphereLight){let j=e.get(I);j.skyColor.copy(I.color).multiplyScalar(k),j.groundColor.copy(I.groundColor).multiplyScalar(k),n.hemi[T]=j,T++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let M=n.hash;(M.sunLength!==m||M.directionalLength!==g||M.pointLength!==p||M.spotLength!==S||M.rectAreaLength!==P||M.hemiLength!==T||M.numSunShadows!==v||M.numDirectionalShadows!==R||M.numPointShadows!==w||M.numSpotShadows!==d||M.numSpotMaps!==y)&&(n.sun.length=m,n.directional.length=g,n.spot.length=S,n.rectArea.length=P,n.point.length=p,n.hemi.length=T,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+y-L,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=L,M.sunLength=m,M.directionalLength=g,M.pointLength=p,M.spotLength=S,M.rectAreaLength=P,M.hemiLength=T,M.numSunShadows=v,M.numDirectionalShadows=R,M.numPointShadows=w,M.numSpotShadows=d,M.numSpotMaps=y,n.version=Og++)}function c(l,h){let f=0,u=0,m=0,v=0,_=0,g=0,p=h.matrixWorldInverse;for(let S=0,P=l.length;S<P;S++){let T=l[S];if(T.isSunLight){let R=n.sun[f];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(p),f++}else if(T.isDirectionalLight){let R=n.directional[u];R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),u++}else if(T.isSpotLight){let R=n.spot[v];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(p),v++}else if(T.isRectAreaLight){let R=n.rectArea[_];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){let R=n.point[m];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(p),m++}else if(T.isHemisphereLight){let R=n.hemi[g];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:n}}function Uh(i){let e=new zg(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function c(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function l(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function kg(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Uh(i),e.set(s,[o])):r>=a.length?(o=new Uh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Bg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gg=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],Wg=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],zh=new rt,Vs=new N,Pc=new N;function Hg(i,e,t){let n=new _i,s=new We,r=new We,a=new it,o=new Hr,c=new qr,l={},h=t.maxTextureSize,f={[dn]:Ut,[Ut]:dn,[Jt]:Jt},u=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:Bg,fragmentShader:Vg}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let v=new gt;v.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tt(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Is;let p=this.type;this.render=function(w,d,y){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Ol&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Is);let L=i.getRenderTarget(),M=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),C=i.state;C.setBlending(Mn),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let I=p!==this.type;I&&d.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(k=>k.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,k=w.length;U<k;U++){let q=w[U],B=q.shadow;if(B===void 0){Fe("WebGLShadowMap:",q,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();s.multiply(j),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,B.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=W,B.map===null||I===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ki){if(q.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Nt(s.x,s.y,{format:ci,type:an,minFilter:St,magFilter:St,generateMipmaps:!1}),B.map.texture.name=q.name+".shadowMap",B.map.depthTexture=new Xn(s.x,s.y,rn),B.map.depthTexture.name=q.name+".shadowMapDepth",B.map.depthTexture.format=Ln,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xt,B.map.depthTexture.magFilter=xt}else q.isPointLight?(B.map=new Ws(s.x),B.map.depthTexture=new Ts(s.x,Tn)):(B.map=new Nt(s.x,s.y),B.map.depthTexture=new Xn(s.x,s.y,Tn)),B.map.depthTexture.name=q.name+".shadowMap",B.map.depthTexture.format=Ln,this.type===Is?(B.map.depthTexture.compareFunction=W?pc:fc,B.map.depthTexture.minFilter=St,B.map.depthTexture.magFilter=St):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xt,B.map.depthTexture.magFilter=xt);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();q.isPointLight!==!0&&B.updateMatrices(q,y);let re=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:y.layers;for(let ae=0;ae<K;ae++){let ge=B.getCamera(ae);if(q.isPointLight){let O=B.camera,Z=B.matrix,ee=q.distance||O.far;ee!==O.far&&(O.far=ee,O.updateProjectionMatrix()),Vs.setFromMatrixPosition(q.matrixWorld),O.position.copy(Vs),Pc.copy(O.position),Pc.add(Gg[ae]),O.up.copy(Wg[ae]),O.lookAt(Pc),O.updateMatrixWorld(),Z.makeTranslation(-Vs.x,-Vs.y,-Vs.z),zh.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),B._frustum.setFromProjectionMatrix(zh,O.coordinateSystem,O.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,ae),i.clear();else{ae===0&&(i.setRenderTarget(B.map),i.clear());let O=B.getViewport(ae);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),C.viewport(a)}n=B.getFrustum(ae),T(d,y,ge,q,re,this.type)}B.isPointLightShadow!==!0&&this.type===Ki&&S(B,y),B.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(L,M,E)};function S(w,d){let y=e.update(_);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null?w.mapPass=new Nt(s.x,s.y,{format:ci,type:an}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(d,null,y,u,_,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(d,null,y,m,_,null)}function P(w,d,y,L){let M=null,E=y.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(E!==void 0)M=E;else if(M=y.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let C=M.uuid,I=d.uuid,U=l[C];U===void 0&&(U={},l[C]=U);let k=U[I];k===void 0&&(k=M.clone(),U[I]=k,d.addEventListener("dispose",R)),M=k}if(M.visible=d.visible,M.wireframe=d.wireframe,L===Ki?M.side=d.shadowSide!==null?d.shadowSide:d.side:M.side=d.shadowSide!==null?d.shadowSide:f[d.side],M.alphaMap=d.alphaMap,M.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,M.map=d.map,M.clipShadows=d.clipShadows,M.clippingPlanes=d.clippingPlanes,M.clipIntersection=d.clipIntersection,M.displacementMap=d.displacementMap,M.displacementScale=d.displacementScale,M.displacementBias=d.displacementBias,M.wireframeLinewidth=d.wireframeLinewidth,M.linewidth=d.linewidth,y.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let C=i.properties.get(M);C.light=y}return M}function T(w,d,y,L,M,E){if(w.visible===!1)return;if(w.layers.test(M)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===Ki)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(y.matrixWorldInverse,w.matrixWorld);let U=e.update(w),k=w.material;if(Array.isArray(k)){let q=U.groups;for(let B=0,j=q.length;B<j;B++){let W=q[B],K=k[W.materialIndex];if(K&&K.visible){let re=P(w,K,L,E);w.onBeforeShadow(i,w,d,y,U,re,W),i.renderBufferDirect(y,null,U,re,w,W),w.onAfterShadow(i,w,d,y,U,re,W)}}}else if(k.visible){let q=P(w,k,L,E);w.onBeforeShadow(i,w,d,y,U,q,null),i.renderBufferDirect(y,null,U,q,w,null),w.onAfterShadow(i,w,d,y,U,q,null)}}let I=w.children;for(let U=0,k=I.length;U<k;U++)T(I[U],d,y,L,M,E)}function R(w){w.target.removeEventListener("dispose",R);for(let y in l){let L=l[y],M=w.target.uuid;M in L&&(L[M].dispose(),delete L[M])}}}function qg(i,e){function t(){let D=!1,Y=new it,ne=null,ce=new it(0,0,0,0);return{setMask:function(ve){ne!==ve&&!D&&(i.colorMask(ve,ve,ve,ve),ne=ve)},setLocked:function(ve){D=ve},setClear:function(ve,xe,De,ie,He){He===!0&&(ve*=ie,xe*=ie,De*=ie),Y.set(ve,xe,De,ie),ce.equals(Y)===!1&&(i.clearColor(ve,xe,De,ie),ce.copy(Y))},reset:function(){D=!1,ne=null,ce.set(-1,0,0,0)}}}function n(){let D=!1,Y=!1,ne=null,ce=null,ve=null;return{setReversed:function(xe){if(Y!==xe){let De=e.get("EXT_clip_control");xe?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),Y=xe;let ie=ve;ve=null,this.setClear(ie)}},getReversed:function(){return Y},setTest:function(xe){xe?se(i.DEPTH_TEST):Me(i.DEPTH_TEST)},setMask:function(xe){ne!==xe&&!D&&(i.depthMask(xe),ne=xe)},setFunc:function(xe){if(Y&&(xe=fh[xe]),ce!==xe){switch(xe){case Ar:i.depthFunc(i.NEVER);break;case Er:i.depthFunc(i.ALWAYS);break;case Rr:i.depthFunc(i.LESS);break;case Wi:i.depthFunc(i.LEQUAL);break;case Cr:i.depthFunc(i.EQUAL);break;case Pr:i.depthFunc(i.GEQUAL);break;case Ir:i.depthFunc(i.GREATER);break;case Lr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=xe}},setLocked:function(xe){D=xe},setClear:function(xe){ve!==xe&&(ve=xe,Y&&(xe=1-xe),i.clearDepth(xe))},reset:function(){D=!1,ne=null,ce=null,ve=null,Y=!1}}}function s(){let D=!1,Y=null,ne=null,ce=null,ve=null,xe=null,De=null,ie=null,He=null;return{setTest:function(Re){D||(Re?se(i.STENCIL_TEST):Me(i.STENCIL_TEST))},setMask:function(Re){Y!==Re&&!D&&(i.stencilMask(Re),Y=Re)},setFunc:function(Re,be,qe){(ne!==Re||ce!==be||ve!==qe)&&(i.stencilFunc(Re,be,qe),ne=Re,ce=be,ve=qe)},setOp:function(Re,be,qe){(xe!==Re||De!==be||ie!==qe)&&(i.stencilOp(Re,be,qe),xe=Re,De=be,ie=qe)},setLocked:function(Re){D=Re},setClear:function(Re){He!==Re&&(i.clearStencil(Re),He=Re)},reset:function(){D=!1,Y=null,ne=null,ce=null,ve=null,xe=null,De=null,ie=null,He=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},f={},u={},m=new WeakMap,v=[],_=null,g=!1,p=null,S=null,P=null,T=null,R=null,w=null,d=null,y=new et(0,0,0),L=0,M=!1,E=null,C=null,I=null,U=null,k=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=j>=2);let K=null,re={},ae=i.getParameter(i.SCISSOR_BOX),ge=i.getParameter(i.VIEWPORT),O=new it().fromArray(ae),Z=new it().fromArray(ge);function ee(D,Y,ne,ce){let ve=new Uint8Array(4),xe=i.createTexture();i.bindTexture(D,xe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let De=0;De<ne;De++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,ve):i.texImage2D(Y+De,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ve);return xe}let oe={};oe[i.TEXTURE_2D]=ee(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(i.DEPTH_TEST),a.setFunc(Wi),ke(!1),ut(qo),se(i.CULL_FACE),Le(Mn);function se(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Me(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ce(D,Y){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[D]===Y?!1:(i.bindFramebuffer(D,Y),u[D]=Y,!0)}function ye(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Ge(D,Y){let ne=v,ce=!1;if(D){ne=m.get(Y),ne===void 0&&(ne=[],m.set(Y,ne));let ve=D.textures;if(ne.length!==ve.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let xe=0,De=ve.length;xe<De;xe++)ne[xe]=i.COLOR_ATTACHMENT0+xe;ne.length=ve.length,ce=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ne)}function nt(D){return _!==D?(i.useProgram(D),_=D,!0):!1}let le={[yi]:i.FUNC_ADD,[Ul]:i.FUNC_SUBTRACT,[zl]:i.FUNC_REVERSE_SUBTRACT};le[kl]=i.MIN,le[ra]=i.MAX;let Oe={[Bl]:i.ZERO,[aa]:i.ONE,[Vl]:i.SRC_COLOR,[jo]:i.SRC_ALPHA,[Zl]:i.SRC_ALPHA_SATURATE,[ql]:i.DST_COLOR,[Wl]:i.DST_ALPHA,[Gl]:i.ONE_MINUS_SRC_COLOR,[Yo]:i.ONE_MINUS_SRC_ALPHA,[Xl]:i.ONE_MINUS_DST_COLOR,[Hl]:i.ONE_MINUS_DST_ALPHA,[jl]:i.CONSTANT_COLOR,[Yl]:i.ONE_MINUS_CONSTANT_COLOR,[Kl]:i.CONSTANT_ALPHA,[Jl]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(D,Y,ne,ce,ve,xe,De,ie,He,Re){if(D===Mn){g===!0&&(Me(i.BLEND),g=!1);return}if(g===!1&&(se(i.BLEND),g=!0),D!==sa){if(D!==p||Re!==M){if((S!==yi||R!==yi)&&(i.blendEquation(i.FUNC_ADD),S=yi,R=yi),Re)switch(D){case wn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFunc(i.ONE,i.ONE);break;case Xo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zo:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",D);break}else switch(D){case wn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xo:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zo:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",D);break}P=null,T=null,w=null,d=null,y.set(0,0,0),L=0,p=D,M=Re}return}ve=ve||Y,xe=xe||ne,De=De||ce,(Y!==S||ve!==R)&&(i.blendEquationSeparate(le[Y],le[ve]),S=Y,R=ve),(ne!==P||ce!==T||xe!==w||De!==d)&&(i.blendFuncSeparate(Oe[ne],Oe[ce],Oe[xe],Oe[De]),P=ne,T=ce,w=xe,d=De),(ie.equals(y)===!1||He!==L)&&(i.blendColor(ie.r,ie.g,ie.b,He),y.copy(ie),L=He),p=D,M=!1}function Ve(D,Y){D.side===Jt?Me(i.CULL_FACE):se(i.CULL_FACE);let ne=D.side===Ut;Y&&(ne=!ne),ke(ne),D.blending===wn&&D.transparent===!1?Le(Mn):Le(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ce=D.stencilWrite;o.setTest(ce),ce&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),kt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Me(i.SAMPLE_ALPHA_TO_COVERAGE)}function ke(D){E!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),E=D)}function ut(D){D!==Nl?(se(i.CULL_FACE),D!==C&&(D===qo?i.cullFace(i.BACK):D===Fl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Me(i.CULL_FACE),C=D}function dt(D){D!==I&&(B&&i.lineWidth(D),I=D)}function kt(D,Y,ne){D?(se(i.POLYGON_OFFSET_FILL),(U!==Y||k!==ne)&&(U=Y,k=ne,a.getReversed()&&(Y=-Y,ne=-ne),i.polygonOffset(Y,ne))):Me(i.POLYGON_OFFSET_FILL)}function Yt(D){D?se(i.SCISSOR_TEST):Me(i.SCISSOR_TEST)}function Xt(D){D===void 0&&(D=i.TEXTURE0+q-1),K!==D&&(i.activeTexture(D),K=D)}function z(D,Y,ne){ne===void 0&&(K===null?ne=i.TEXTURE0+q-1:ne=K);let ce=re[ne];ce===void 0&&(ce={type:void 0,texture:void 0},re[ne]=ce),(ce.type!==D||ce.texture!==Y)&&(K!==ne&&(i.activeTexture(ne),K=ne),i.bindTexture(D,Y||oe[D]),ce.type=D,ce.texture=Y)}function Bt(){let D=re[K];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ct(){try{i.compressedTexImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function lt(){try{i.compressedTexImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function ue(){try{i.texSubImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function vt(){try{i.texSubImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function Ie(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function A(){try{i.texStorage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function x(){try{i.texStorage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function V(){try{i.texImage2D(...arguments)}catch(D){Ne("WebGLState:",D)}}function te(){try{i.texImage3D(...arguments)}catch(D){Ne("WebGLState:",D)}}function $(D){return f[D]!==void 0?f[D]:i.getParameter(D)}function he(D,Y){f[D]!==Y&&(i.pixelStorei(D,Y),f[D]=Y)}function fe(D){O.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),O.copy(D))}function J(D){Z.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),Z.copy(D))}function Q(D,Y){let ne=l.get(Y);ne===void 0&&(ne=new WeakMap,l.set(Y,ne));let ce=ne.get(D);ce===void 0&&(ce=i.getUniformBlockIndex(Y,D.name),i.uniformBlockBinding(Y,ce,ce),ne.set(D,ce))}function de(D,Y,ne){let ve=l.get(Y).get(D);c[ve]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,ve,ne),c[ve]=ne)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},K=null,re={},u={},c={},m=new WeakMap,v=[],_=null,g=!1,p=null,S=null,P=null,T=null,R=null,w=null,d=null,y=new et(0,0,0),L=0,M=!1,E=null,C=null,I=null,U=null,k=null,O.set(0,0,i.canvas.width,i.canvas.height),Z.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:se,disable:Me,bindFramebuffer:Ce,getBoundFramebuffer:ye,drawBuffers:Ge,useProgram:nt,setBlending:Le,setMaterial:Ve,setFlipSided:ke,setCullFace:ut,setLineWidth:dt,setPolygonOffset:kt,setScissorTest:Yt,activeTexture:Xt,bindTexture:z,unbindTexture:Bt,compressedTexImage2D:ct,compressedTexImage3D:lt,texImage2D:V,texImage3D:te,pixelStorei:he,getParameter:$,updateUBOMapping:Q,uniformBlockBinding:de,texStorage2D:A,texStorage3D:x,texSubImage2D:ue,texSubImage3D:vt,compressedTexSubImage2D:Ie,compressedTexSubImage3D:Ue,scissor:fe,viewport:J,reset:we}}function Xg(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new We,h=new WeakMap,f=new Set,u,m=new WeakMap,v=new Set,_=new FinalizationRegistry(A=>v.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,x){return g?new OffscreenCanvas(A,x):fs("canvas")}function S(A,x,V){let te=1,$=Ue(A);if(($.width>V||$.height>V)&&(te=V/Math.max($.width,$.height)),te<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let he=Math.floor(te*$.width),fe=Math.floor(te*$.height);u===void 0&&(u=p(he,fe));let J=x?p(he,fe):u;return J.width=he,J.height=fe,J.getContext("2d").drawImage(A,0,0,he,fe),Fe("WebGLRenderer: Texture has been resized from ("+$.width+"x"+$.height+") to ("+he+"x"+fe+")."),J}else return"data"in A&&Fe("WebGLRenderer: Image in DataTexture is too big ("+$.width+"x"+$.height+")."),A;return A}function P(A){return A.type===rn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,x,V,te,$,he=!1){if(A!==null){if(i[A]!==void 0)return i[A];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let fe;te&&(fe=e.get("EXT_texture_norm16"),fe||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=x;if(x===i.RED&&(V===i.FLOAT&&(J=i.R32F),V===i.HALF_FLOAT&&(J=i.R16F),V===i.UNSIGNED_BYTE&&(J=i.R8),V===i.UNSIGNED_SHORT&&fe&&(J=fe.R16_EXT),V===i.SHORT&&fe&&(J=fe.R16_SNORM_EXT)),x===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.R8UI),V===i.UNSIGNED_SHORT&&(J=i.R16UI),V===i.UNSIGNED_INT&&(J=i.R32UI),V===i.BYTE&&(J=i.R8I),V===i.SHORT&&(J=i.R16I),V===i.INT&&(J=i.R32I)),x===i.RG&&(V===i.FLOAT&&(J=i.RG32F),V===i.HALF_FLOAT&&(J=i.RG16F),V===i.UNSIGNED_BYTE&&(J=i.RG8),V===i.UNSIGNED_SHORT&&fe&&(J=fe.RG16_EXT),V===i.SHORT&&fe&&(J=fe.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RG8UI),V===i.UNSIGNED_SHORT&&(J=i.RG16UI),V===i.UNSIGNED_INT&&(J=i.RG32UI),V===i.BYTE&&(J=i.RG8I),V===i.SHORT&&(J=i.RG16I),V===i.INT&&(J=i.RG32I)),x===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGB8UI),V===i.UNSIGNED_SHORT&&(J=i.RGB16UI),V===i.UNSIGNED_INT&&(J=i.RGB32UI),V===i.BYTE&&(J=i.RGB8I),V===i.SHORT&&(J=i.RGB16I),V===i.INT&&(J=i.RGB32I)),x===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),V===i.UNSIGNED_INT&&(J=i.RGBA32UI),V===i.BYTE&&(J=i.RGBA8I),V===i.SHORT&&(J=i.RGBA16I),V===i.INT&&(J=i.RGBA32I)),x===i.RGB&&(V===i.UNSIGNED_SHORT&&fe&&(J=fe.RGB16_EXT),V===i.SHORT&&fe&&(J=fe.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),x===i.RGBA){let Q=he?us:$e.getTransfer($);V===i.FLOAT&&(J=i.RGBA32F),V===i.HALF_FLOAT&&(J=i.RGBA16F),V===i.UNSIGNED_BYTE&&(J=Q===ot?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&fe&&(J=fe.RGBA16_EXT),V===i.SHORT&&fe&&(J=fe.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function d(A,x){let V;return A?x===null||x===Tn||x===Si?V=i.DEPTH24_STENCIL8:x===rn?V=i.DEPTH32F_STENCIL8:x===Ji&&(V=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Tn||x===Si?V=i.DEPTH_COMPONENT24:x===rn?V=i.DEPTH_COMPONENT32F:x===Ji&&(V=i.DEPTH_COMPONENT16),V}function y(A,x){return P(A)===!0||A.isFramebufferTexture&&A.minFilter!==xt&&A.minFilter!==St?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function L(A){let x=new WeakRef(A);n.get(A).__ref=x,v.add(x),_.register(A,x,x)}function M(A){let x=n.get(A).__ref;x!==void 0&&(v.delete(x),_.unregister(x))}function E(A){I(A.target)}function C(A){U(A.target)}function I(A){A.removeEventListener("dispose",E),M(A),q(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&f.delete(A)}function U(A){A.removeEventListener("dispose",C),M(A),j(A)}function k(){for(let A of v){let x=A.deref();x!==void 0&&(x.isRenderTarget===!0?U(x):I(x))}v.clear(),f.clear()}function q(A){let x=n.get(A);if(x.__webglInit===void 0)return;let V=A.source,te=m.get(V);if(te){let $=te[x.__cacheKey];$.usedTimes--,$.usedTimes===0&&B(A),Object.keys(te).length===0&&m.delete(V)}n.remove(A)}function B(A){let x=n.get(A);i.deleteTexture(x.__webglTexture);let V=A.source,te=m.get(V);delete te[x.__cacheKey],a.memory.textures--}function j(A){let x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&I(V),A.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(x.__webglFramebuffer[$]))for(let he=0;he<x.__webglFramebuffer[$].length;he++)i.deleteFramebuffer(x.__webglFramebuffer[$][he]);else i.deleteFramebuffer(x.__webglFramebuffer[$]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[$])}else{if(Array.isArray(x.__webglFramebuffer))for(let $=0;$<x.__webglFramebuffer.length;$++)i.deleteFramebuffer(x.__webglFramebuffer[$]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let $=0;$<x.__webglColorRenderbuffer.length;$++)x.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[$]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let te=A.textures;for(let $=0,he=te.length;$<he;$++){let fe=n.get(te[$]);fe.__webglTexture&&(i.deleteTexture(fe.__webglTexture),a.memory.textures--),n.remove(te[$])}n.remove(A)}let W=0;function K(){W=0}function re(){return W}function ae(A){W=A}function ge(){let A=W;return A>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,A}function O(A){let x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function Z(A,x){let V=n.get(A);if(A.isVideoTexture&&vt(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let te=A.image;if(te===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{Le(V,A,x);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+x)}function ee(A,x){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Le(V,A,x);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+x)}function oe(A,x){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Le(V,A,x);return}t.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+x)}function se(A,x){let V=n.get(A);if(A.version>0&&V.__version!==A.version){Ve(V,A,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+x)}let Me={[bi]:i.REPEAT,[hn]:i.CLAMP_TO_EDGE,[Dr]:i.MIRRORED_REPEAT},Ce={[xt]:i.NEAREST,[oa]:i.NEAREST_MIPMAP_NEAREST,[rc]:i.NEAREST_MIPMAP_LINEAR,[St]:i.LINEAR,[eh]:i.LINEAR_MIPMAP_NEAREST,[pn]:i.LINEAR_MIPMAP_LINEAR},ye={[sh]:i.NEVER,[mc]:i.ALWAYS,[rh]:i.LESS,[fc]:i.LEQUAL,[ah]:i.EQUAL,[pc]:i.GEQUAL,[oh]:i.GREATER,[ch]:i.NOTEQUAL};function Ge(A,x){let V=x.magFilter,te=x.minFilter;if(x.type===rn&&x.format!==Ln&&x.format!==On&&e.has("OES_texture_float_linear")===!1&&((V!==xt||te!==xt&&te!==oa)&&In("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=xt,te=te!==xt&&te!==St&&x.mipmaps.length>0?oa:xt),i.texParameteri(A,i.TEXTURE_WRAP_S,Me[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Me[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Me[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ce[V]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ce[te]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,ye[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===xt||x.minFilter!==rc&&x.minFilter!==pn||x.type===rn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let $=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function nt(A,x){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",E),L(x));let te=x.source,$=m.get(te);$===void 0&&($={},m.set(te,$));let he=O(x);if(he!==A.__cacheKey){$[he]===void 0&&($[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),$[he].usedTimes++;let fe=$[A.__cacheKey];fe!==void 0&&($[A.__cacheKey].usedTimes--,fe.usedTimes===0&&B(x)),A.__cacheKey=he,A.__webglTexture=$[he].texture}return V}function le(A,x,V){return Math.floor(Math.floor(A/V)/x)}function Oe(A,x,V,te){let he=A.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,V,te,x.data);else{he.sort((we,D)=>we.start-D.start);let fe=0;for(let we=1;we<he.length;we++){let D=he[fe],Y=he[we],ne=D.start+D.count,ce=le(Y.start,x.width,4),ve=le(D.start,x.width,4);Y.start<=ne+1&&ce===ve&&le(Y.start+Y.count-1,x.width,4)===ce?D.count=Math.max(D.count,Y.start+Y.count-D.start):(++fe,he[fe]=Y)}he.length=fe+1;let J=t.getParameter(i.UNPACK_ROW_LENGTH),Q=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let we=0,D=he.length;we<D;we++){let Y=he[we],ne=Math.floor(Y.start/4),ce=Math.ceil(Y.count/4),ve=ne%x.width,xe=Math.floor(ne/x.width),De=ce,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,xe),t.texSubImage2D(i.TEXTURE_2D,0,ve,xe,De,ie,V,te,x.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,J),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function Le(A,x,V){let te=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(te=i.TEXTURE_3D);let $=nt(A,x),he=x.source;t.bindTexture(te,A.__webglTexture,i.TEXTURE0+V);let fe=n.get(he);if(he.version!==fe.__version||$===!0){if(t.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){let ie=$e.getPrimaries($e.workingColorSpace),He=x.colorSpace===on?null:$e.getPrimaries(x.colorSpace),Re=x.colorSpace===on||ie===He?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let Q=S(x.image,!1,s.maxTextureSize);Q=Ie(x,Q);let de=r.convert(x.format,x.colorSpace),we=r.convert(x.type),D=w(x.internalFormat,de,we,x.normalized,x.colorSpace,x.isVideoTexture);Ge(te,x);let Y,ne=x.mipmaps,ce=x.isVideoTexture!==!0,ve=fe.__version===void 0||$===!0,xe=he.dataReady,De=y(x,Q);if(x.isDepthTexture)D=d(x.format===On,x.type),ve&&(ce?t.texStorage2D(i.TEXTURE_2D,1,D,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,de,we,null));else if(x.isDataTexture)if(ne.length>0){ce&&ve&&t.texStorage2D(i.TEXTURE_2D,De,D,ne[0].width,ne[0].height);for(let ie=0,He=ne.length;ie<He;ie++)Y=ne[ie],ce?xe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,de,we,Y.data):t.texImage2D(i.TEXTURE_2D,ie,D,Y.width,Y.height,0,de,we,Y.data);x.generateMipmaps=!1}else ce?(ve&&t.texStorage2D(i.TEXTURE_2D,De,D,Q.width,Q.height),xe&&Oe(x,Q,de,we)):t.texImage2D(i.TEXTURE_2D,0,D,Q.width,Q.height,0,de,we,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ce&&ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,D,ne[0].width,ne[0].height,Q.depth);for(let ie=0,He=ne.length;ie<He;ie++)if(Y=ne[ie],x.format!==An)if(de!==null)if(ce){if(xe)if(x.layerUpdates.size>0){let Re=Mc(Y.width,Y.height,x.format,x.type);for(let be of x.layerUpdates){let qe=Y.data.subarray(be*Re/Y.data.BYTES_PER_ELEMENT,(be+1)*Re/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,be,Y.width,Y.height,1,de,qe)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,Q.depth,de,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,D,Y.width,Y.height,Q.depth,0,Y.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?xe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,Q.depth,de,we,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,D,Y.width,Y.height,Q.depth,0,de,we,Y.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ce&&ve&&t.texStorage2D(i.TEXTURE_2D,De,D,ne[0].width,ne[0].height);for(let ie=0,He=ne.length;ie<He;ie++)Y=ne[ie],x.format!==An?de!==null?ce?xe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,de,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,D,Y.width,Y.height,0,Y.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?xe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,de,we,Y.data):t.texImage2D(i.TEXTURE_2D,ie,D,Y.width,Y.height,0,de,we,Y.data)}else if(x.isDataArrayTexture)if(ce){if(ve&&t.texStorage3D(i.TEXTURE_2D_ARRAY,De,D,Q.width,Q.height,Q.depth),xe)if(x.layerUpdates.size>0){let ie=Mc(Q.width,Q.height,x.format,x.type);for(let He of x.layerUpdates){let Re=Q.data.subarray(He*ie/Q.data.BYTES_PER_ELEMENT,(He+1)*ie/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,He,Q.width,Q.height,1,de,we,Re)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,de,we,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,Q.width,Q.height,Q.depth,0,de,we,Q.data);else if(x.isData3DTexture)ce?(ve&&t.texStorage3D(i.TEXTURE_3D,De,D,Q.width,Q.height,Q.depth),xe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,de,we,Q.data)):t.texImage3D(i.TEXTURE_3D,0,D,Q.width,Q.height,Q.depth,0,de,we,Q.data);else if(x.isFramebufferTexture){if(ve)if(ce)t.texStorage2D(i.TEXTURE_2D,De,D,Q.width,Q.height);else{let ie=Q.width,He=Q.height;for(let Re=0;Re<De;Re++)t.texImage2D(i.TEXTURE_2D,Re,D,ie,He,0,de,we,null),ie>>=1,He>>=1}}else if(x.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==ie){ie.appendChild(Q),f.add(x),ie.onpaint=qe=>{let Tt=qe.changedElements;for(let mn of f)Tt.includes(mn.image)&&(mn.needsUpdate=!0)},ie.requestPaint();return}let He;try{He=ie.getElementImageDefaultSize(Q)}catch(qe){if(qe.name!=="InvalidStateError")throw qe;ie.requestPaint();return}let Re=Math.ceil(He.width),be=Math.ceil(He.height);if(Re===0||be===0)return;(ve||A.__width!==Re||A.__height!==be)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,be,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Re,A.__height=be),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Re,height:be}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(ce&&ve){let ie=Ue(ne[0]);t.texStorage2D(i.TEXTURE_2D,De,D,ie.width,ie.height)}for(let ie=0,He=ne.length;ie<He;ie++)Y=ne[ie],ce?xe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,de,we,Y):t.texImage2D(i.TEXTURE_2D,ie,D,de,we,Y);x.generateMipmaps=!1}else if(ce){if(ve){let ie=Ue(Q);t.texStorage2D(i.TEXTURE_2D,De,D,ie.width,ie.height)}xe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,we,Q)}else t.texImage2D(i.TEXTURE_2D,0,D,de,we,Q);P(x)&&x.mipmapsAutoUpdate===!0&&T(te),fe.__version=he.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function Ve(A,x,V){if(x.image.length!==6)return;let te=nt(A,x),$=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+V);let he=n.get($);if($.version!==he.__version||te===!0){t.activeTexture(i.TEXTURE0+V);let fe=$e.getPrimaries($e.workingColorSpace),J=x.colorSpace===on?null:$e.getPrimaries(x.colorSpace),Q=x.colorSpace===on||fe===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let de=x.isCompressedTexture||x.image[0].isCompressedTexture,we=x.image[0]&&x.image[0].isDataTexture,D=[];for(let be=0;be<6;be++)!de&&!we?D[be]=S(x.image[be],!0,s.maxCubemapSize):D[be]=we?x.image[be].image:x.image[be],D[be]=Ie(x,D[be]);let Y=D[0],ne=r.convert(x.format,x.colorSpace),ce=r.convert(x.type),ve=w(x.internalFormat,ne,ce,x.normalized,x.colorSpace),xe=x.isVideoTexture!==!0,De=he.__version===void 0||te===!0,ie=$.dataReady,He=y(x,Y);Ge(i.TEXTURE_CUBE_MAP,x);let Re;if(x.isDepthTexture){if(ve=d(x.format===On,x.type),De)if(xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ve,Y.width,Y.height);else for(let be=0;be<6;be++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,Y.width,Y.height,0,ne,ce,null)}else if(de){xe&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ve,Y.width,Y.height);for(let be=0;be<6;be++){Re=D[be].mipmaps;for(let qe=0;qe<Re.length;qe++){let Tt=Re[qe];x.format!==An?ne!==null?xe?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,Tt.width,Tt.height,ne,Tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,ve,Tt.width,Tt.height,0,Tt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,0,0,Tt.width,Tt.height,ne,ce,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe,ve,Tt.width,Tt.height,0,ne,ce,Tt.data)}}}else{if(Re=x.mipmaps,xe&&De){Re.length>0&&He++;let be=Ue(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,He,ve,be.width,be.height)}for(let be=0;be<6;be++)if(we){xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,D[be].width,D[be].height,ne,ce,D[be].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,D[be].width,D[be].height,0,ne,ce,D[be].data);for(let qe=0;qe<Re.length;qe++){let mn=Re[qe].image[be].image;xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,mn.width,mn.height,ne,ce,mn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,ve,mn.width,mn.height,0,ne,ce,mn.data)}}else{xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,0,0,ne,ce,D[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,0,ve,ne,ce,D[be]);for(let qe=0;qe<Re.length;qe++){let Tt=Re[qe];xe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,0,0,ne,ce,Tt.image[be]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+be,qe+1,ve,ne,ce,Tt.image[be])}}}P(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),he.__version=$.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ke(A,x,V,te,$,he){let fe=r.convert(V.format,V.colorSpace),J=r.convert(V.type),Q=w(V.internalFormat,fe,J,V.normalized,V.colorSpace),de=n.get(x),we=n.get(V);if(we.__renderTarget=x,!de.__hasExternalTextures){let D=Math.max(1,x.width>>he),Y=Math.max(1,x.height>>he);$===i.TEXTURE_3D||$===i.TEXTURE_2D_ARRAY?t.texImage3D($,he,Q,D,Y,x.depth,0,fe,J,null):t.texImage2D($,he,Q,D,Y,0,fe,J,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,$,we.__webglTexture,0,lt(x)):($===i.TEXTURE_2D||$>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,$,we.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ut(A,x,V){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){let te=x.depthTexture,$=te&&te.isDepthTexture?te.type:null,he=d(x.stencilBuffer,$),fe=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ue(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(x),he,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(x),he,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,he,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,fe,i.RENDERBUFFER,A)}else{let te=x.textures;for(let $=0;$<te.length;$++){let he=te[$],fe=r.convert(he.format,he.colorSpace),J=r.convert(he.type),Q=w(he.internalFormat,fe,J,he.normalized,he.colorSpace);ue(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt(x),Q,x.width,x.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt(x),Q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Q,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dt(A,x,V){let te=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let $=n.get(x.depthTexture);$.__renderTarget=x;let he=te?x.depthTexture.image[0]:x.depthTexture.image;(!$.__webglTexture||he.width!==x.width||he.height!==x.height)&&(he.width=x.width,he.height=x.height,x.depthTexture.needsUpdate=!0),te?se(x.depthTexture,0):Z(x.depthTexture,0);let fe=$.__webglTexture,J=lt(x),Q=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,de=x.depthTexture.format===On?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Ln)ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Q,fe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,de,Q,fe,0);else if(x.depthTexture.format===On)ue(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,Q,fe,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,de,Q,fe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function kt(A){let x=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){let te=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),te){let $=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,te.removeEventListener("dispose",$)};te.addEventListener("dispose",$),x.__depthDisposeCallback=$}x.__boundDepthTexture=te}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(V)for(let te=0;te<6;te++)dt(x.__webglFramebuffer[te],A,te);else A.texture.mipmaps.length>0?dt(x.__webglFramebuffer[0],A,0):dt(x.__webglFramebuffer,A,0);else if(V){x.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[te]),x.__webglDepthbuffer[te]===void 0)x.__webglDepthbuffer[te]=i.createRenderbuffer(),ut(x.__webglDepthbuffer[te],A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),ut(x.__webglDepthbuffer,A,!1);else{let $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(A,x,V){let te=n.get(A);x!==void 0&&ke(te.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&kt(A)}function Xt(A){let x=A.texture,V=n.get(A),te=n.get(x);A.addEventListener("dispose",C),L(A);let $=A.textures,he=A.isWebGLCubeRenderTarget===!0,fe=$.length>1;if(fe||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=x.version,a.memory.textures++),he){V.__webglFramebuffer=[];for(let J=0;J<6;J++)if(x.mipmaps.length>0){V.__webglFramebuffer[J]=[];for(let Q=0;Q<x.mipmaps.length;Q++)V.__webglFramebuffer[J][Q]=i.createFramebuffer()}else V.__webglFramebuffer[J]=i.createFramebuffer()}else{if(x.mipmaps.length>0){V.__webglFramebuffer=[];for(let J=0;J<x.mipmaps.length;J++)V.__webglFramebuffer[J]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(fe)for(let J=0,Q=$.length;J<Q;J++){let de=n.get($[J]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ue(A)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let J=0;J<$.length;J++){let Q=$[J];V.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[J]);let de=r.convert(Q.format,Q.colorSpace),we=r.convert(Q.type),D=w(Q.internalFormat,de,we,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),Y=lt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,D,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,V.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ut(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,x);for(let J=0;J<6;J++)if(x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)ke(V.__webglFramebuffer[J][Q],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else ke(V.__webglFramebuffer[J],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);P(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(fe){for(let J=0,Q=$.length;J<Q;J++){let de=$[J],we=n.get(de),D=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(D=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,we.__webglTexture),Ge(D,de),ke(V.__webglFramebuffer,A,de,i.COLOR_ATTACHMENT0+J,D,0),P(de)&&T(D)}t.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(J,te.__webglTexture),Ge(J,x),x.mipmaps.length>0)for(let Q=0;Q<x.mipmaps.length;Q++)ke(V.__webglFramebuffer[Q],A,x,i.COLOR_ATTACHMENT0,J,Q);else ke(V.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,J,0);P(x)?T(J):x.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&kt(A)}function z(A){let x=A.textures;for(let V=0,te=x.length;V<te;V++){let $=x[V];if(P($)&&$.mipmapsAutoUpdate===!0){let he=R(A),fe=n.get($).__webglTexture;t.bindTexture(he,fe),T(he),t.unbindTexture()}}}let Bt=[];function ct(A){if(A.samples>0){if(ue(A)===!1){let x=A.textures,V=A.width,te=A.height,$=i.COLOR_BUFFER_BIT,he=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,fe=n.get(A),J=x.length>1;if(J)for(let de=0;de<x.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let de=0;de<x.length;de++){if(A.resolveDepthBuffer&&(A.depthBuffer&&($|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&($|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);let we=n.get(x[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,V,te,0,0,V,te,$,i.NEAREST),c===!0&&(Bt.length=0,Bt.push(i.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&Bt.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let de=0;de<x.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,fe.__webglColorRenderbuffer[de]);let we=n.get(x[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,fe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){let x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function lt(A){return Math.min(s.maxSamples,A.samples)}function ue(A){let x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function vt(A){let x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Ie(A,x){let V=A.colorSpace,te=A.format,$=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==hs&&V!==on&&($e.getTransfer(V)===ot?(te!==An||$!==zt)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",V)),x}function Ue(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=ge,this.resetTextureUnits=K,this.getTextureUnits=re,this.setTextureUnits=ae,this.setTexture2D=Z,this.setTexture2DArray=ee,this.setTexture3D=oe,this.setTextureCube=se,this.rebindTextures=Yt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=ke,this.useMultisampledRTT=ue,this.dispose=k}function Zg(i,e){function t(n,s=on){let r,a=$e.getTransfer(s);if(n===zt)return i.UNSIGNED_BYTE;if(n===la)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ha)return i.UNSIGNED_SHORT_5_5_5_1;if(n===cc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ac)return i.BYTE;if(n===oc)return i.SHORT;if(n===Ji)return i.UNSIGNED_SHORT;if(n===ca)return i.INT;if(n===Tn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===an)return i.HALF_FLOAT;if(n===hc)return i.ALPHA;if(n===uc)return i.RGB;if(n===An)return i.RGBA;if(n===Ln)return i.DEPTH_COMPONENT;if(n===On)return i.DEPTH_STENCIL;if(n===ua)return i.RED;if(n===da)return i.RED_INTEGER;if(n===ci)return i.RG;if(n===fa)return i.RG_INTEGER;if(n===pa)return i.RGBA_INTEGER;if(n===Ns||n===Fs||n===Os||n===Us)if(a===ot)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ns)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ns)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Os)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===va||n===xa)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ba||n===_a||n===ya||n===Sa||n===Ma||n===zs||n===wa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ba||n===_a)return a===ot?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ya)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Sa)return r.COMPRESSED_R11_EAC;if(n===Ma)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zs)return r.COMPRESSED_RG11_EAC;if(n===wa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ta||n===Aa||n===Ea||n===Ra||n===Ca||n===Pa||n===Ia||n===La||n===Da||n===Na||n===Fa||n===Oa||n===Ua||n===za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ta)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Aa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ra)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ca)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ia)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===La)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Da)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Na)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oa)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===za)return a===ot?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ka||n===Ba||n===Va)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ka)return a===ot?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ba)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Va)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ga||n===Wa||n===ks||n===Ha)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ga)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ks)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ha)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Si?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new As(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Ke({vertexShader:jg,fragmentShader:Yg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Sn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kc=class extends Dn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,f=null,u=null,m=null,v=null,_=typeof XRWebGLBinding<"u",g=new zc,p={},S=t.getContextAttributes(),P=null,T=null,R=[],w=[],d=new We,y=null,L=null,M=new yt;M.viewport=new it;let E=new yt;E.viewport=new it;let C=[M,E],I=new na,U=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let Z=R[O];return Z===void 0&&(Z=new Xi,R[O]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(O){let Z=R[O];return Z===void 0&&(Z=new Xi,R[O]=Z),Z.getGripSpace()},this.getHand=function(O){let Z=R[O];return Z===void 0&&(Z=new Xi,R[O]=Z),Z.getHandSpace()};function q(O){let Z=w.indexOf(O.inputSource);if(Z===-1)return;let ee=R[Z];ee!==void 0&&(ee.update(O.inputSource,O.frame,l||a),ee.dispatchEvent({type:O.type,data:O.inputSource}))}function B(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",j);for(let O=0;O<R.length;O++){let Z=w[O];Z!==null&&(w[O]=null,R[O].disconnect(Z))}U=null,k=null,g.reset();for(let O in p)delete p[O];if(e.setRenderTarget(P),m=null,u=null,f=null,s=null,T=null,ge.stop(),n.isPresenting=!1,e.setPixelRatio(y),e.setSize(d.width,d.height,!1),L!==null){let O=L.camera;O.fov=L.fov,O.zoom=L.zoom,O.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",B),s.addEventListener("inputsourceschange",j),S.xrCompatible!==!0&&await t.makeXRCompatible(),y=e.getPixelRatio(),e.getSize(d),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let ee=null,oe=null,se=null;S.depth&&(se=S.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ee=S.stencil?On:Ln,oe=S.stencil?Si:Tn);let Me={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Me),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new Nt(u.textureWidth,u.textureHeight,{format:An,type:zt,depthTexture:new Xn(u.textureWidth,u.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,ee),stencilBuffer:S.stencil,colorSpace:e.outputColorSpace,samples:S.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let ee={antialias:S.antialias,alpha:!0,depth:S.depth,stencil:S.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,ee),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),T=new Nt(m.framebufferWidth,m.framebufferHeight,{format:An,type:zt,colorSpace:e.outputColorSpace,stencilBuffer:S.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ge.setContext(s),ge.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function j(O){for(let Z=0;Z<O.removed.length;Z++){let ee=O.removed[Z],oe=w.indexOf(ee);oe>=0&&(w[oe]=null,R[oe].disconnect(ee))}for(let Z=0;Z<O.added.length;Z++){let ee=O.added[Z],oe=w.indexOf(ee);if(oe===-1){for(let Me=0;Me<R.length;Me++)if(Me>=w.length){w.push(ee),oe=Me;break}else if(w[Me]===null){w[Me]=ee,oe=Me;break}if(oe===-1)break}let se=R[oe];se&&se.connect(ee)}}function W(O,Z){Z===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(Z.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let Z=O.near,ee=O.far;g.texture!==null&&(g.depthNear>0&&(Z=g.depthNear),g.depthFar>0&&(ee=g.depthFar)),I.near=E.near=M.near=Z,I.far=E.far=M.far=ee,(U!==I.near||k!==I.far)&&(s.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,k=I.far),I.layers.mask=O.layers.mask|6,M.layers.mask=I.layers.mask&-5,E.layers.mask=I.layers.mask&-3;let oe=O.parent,se=I.cameras;W(I,oe);for(let Me=0;Me<se.length;Me++)W(se[Me],oe);I.projectionMatrix.copy(M.projectionMatrix),I.projectionMatrixInverse.copy(M.projectionMatrixInverse),L===null&&O.isPerspectiveCamera&&(L={camera:O,fov:O.fov,zoom:O.zoom}),K(O,I,oe)};function K(O,Z,ee){ee===null?O.matrix.copy(Z.matrixWorld):(O.matrix.copy(ee.matrixWorld),O.matrix.invert(),O.matrix.multiply(Z.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(Z.projectionMatrix),O.projectionMatrixInverse.copy(Z.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Fr*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function(O){c=O,u!==null&&(u.fixedFoveation=O),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=O)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(O){return p[O]};let re=null;function ae(O,Z){if(h=Z.getViewerPose(l||a),v=Z,h!==null){let ee=h.views;m!==null&&(e.setRenderTargetFramebuffer(T,m.framebuffer),e.setRenderTarget(T));let oe=!1;ee.length!==I.cameras.length&&(I.cameras.length=0,oe=!0);for(let ye=0;ye<ee.length;ye++){let Ge=ee[ye],nt=null;if(m!==null)nt=m.getViewport(Ge);else{let Oe=f.getViewSubImage(u,Ge);nt=Oe.viewport,ye===0&&(e.setRenderTargetTextures(T,Oe.colorTexture,Oe.depthStencilTexture),e.setRenderTarget(T))}let le=C[ye];le===void 0&&(le=new yt,le.layers.enable(ye),le.viewport=new it,C[ye]=le),le.matrix.fromArray(Ge.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ge.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(nt.x,nt.y,nt.width,nt.height),ye===0&&(I.matrix.copy(le.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),oe===!0&&I.cameras.push(le)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let ye=f.getDepthInformation(ee[0]);ye&&ye.isValid&&ye.texture&&g.init(ye,s.renderState)}if(se&&se.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let ye=0;ye<ee.length;ye++){let Ge=ee[ye].camera;if(Ge){let nt=p[Ge];nt||(nt=new As,p[Ge]=nt);let le=f.getCameraImage(Ge);nt.sourceTexture=le}}}}for(let ee=0;ee<R.length;ee++){let oe=w[ee],se=R[ee];oe!==null&&se!==void 0&&se.update(oe,Z,l||a)}re&&re(O,Z),Z.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Z}),v=null}let ge=new Bh;ge.setAnimationLoop(ae),this.setAnimationLoop=function(O){re=O},this.dispose=function(){}}},Kg=new rt,Kh=new Be;Kh.set(-1,0,0,0,1,0,0,0,1);function Jg(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,_c(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,S,P,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),f(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&m(g,p,T)):p.isMeshMatcapMaterial?(r(g,p),v(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,S,P):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ut&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ut&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let S=e.get(p),P=S.envMap,T=S.envMapRotation;P&&(g.envMap.value=P,g.envMapRotation.value.setFromMatrix4(Kg.makeRotationFromEuler(T)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Kh),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,P){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=P*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function f(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,S){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){let S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Qg(i,e,t,n){let s={},r={};function a(S,P){let T=P.program;n.uniformBlockBinding(S,T,s[S.id])}function o(S,P){let T=s[S.id];T===void 0&&(v(S),T=c(S),s[S.id]=T,S.addEventListener("dispose",g));let R=P.program;n.updateUBOMapping(S,R);let w=e.render.frame;r[S.id]!==w&&(l(S),r[S.id]=w)}function c(S){let P=i.createBuffer(),T=S.__size,R=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,T,R),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function l(S){let P=s[S.id],T=S.uniforms,R=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let w=0,d=T.length;w<d;w++){let y=T[w];if(Array.isArray(y))for(let L=0,M=y.length;L<M;L++)h(y[L],w,L,R);else h(y,w,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(S,P,T,R){if(u(S,P,T,R)===!0){let w=S.__offset,d=S.value;if(Array.isArray(d)){let y=0;for(let L=0;L<d.length;L++){let M=d[L],E=_(M,!0);f(M,S.__data,y),y+=E.storage/Float32Array.BYTES_PER_ELEMENT}}else f(d,S.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,S.__data)}}function f(S,P,T){typeof S=="number"||typeof S=="boolean"?P[T]=S:S.isMatrix3?(P[T]=S.elements[0],P[T+1]=S.elements[1],P[T+2]=S.elements[2],P[T+3]=0,P[T+4]=S.elements[3],P[T+5]=S.elements[4],P[T+6]=S.elements[5],P[T+7]=0,P[T+8]=S.elements[6],P[T+9]=S.elements[7],P[T+10]=S.elements[8],P[T+11]=0):ArrayBuffer.isView(S)?P.set(S.subarray(0,P.length-T),T):S.toArray(P,T)}function u(S,P,T,R){let w=S.value,d=P+"_"+T;if(Array.isArray(w)){R[d]===void 0&&(R[d]=[]);let y=R[d],L=!1;for(let M=0;M<w.length;M++)m(w[M],y,M)===!0&&(L=!0);return L}return m(w,R,d)}function m(S,P,T){if(P[T]===void 0)return typeof S=="number"||typeof S=="boolean"?P[T]=S:ArrayBuffer.isView(S)?P[T]=S.slice():P[T]=S.clone(),!0;{let R=P[T];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return P[T]=S,!0}else{if(ArrayBuffer.isView(S))return!0;if(R.equals(S)===!1)return R.copy(S),!0}}return!1}function v(S){let P=S.uniforms,T=0,R=16;for(let d=0,y=P.length;d<y;d++){let L=Array.isArray(P[d])?P[d]:[P[d]];for(let M=0,E=L.length;M<E;M++){let C=L[M],I=Array.isArray(C.value)?C.value:[C.value],U=Array.isArray(P[d])||Array.isArray(C.value),k=T;for(let B=0,j=I.length;B<j;B++){let W=I[B],K=_(W,U),re=T%R,ae=re%K.boundary,ge=re+ae;T+=ae,ge!==0&&R-ge<K.storage&&(T+=R-ge),B===0&&(k=T),T+=K.storage}let q=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new q((T-k)/Float32Array.BYTES_PER_ELEMENT),C.__offset=k}}let w=T%R;return w>0&&(T+=R-w),S.__size=T,S.__cache={},this}function _(S,P){let T={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(T.boundary=4,T.storage=4):S.isVector2?(T.boundary=8,T.storage=8):S.isVector3||S.isColor?(T.boundary=16,T.storage=12):S.isVector4?(T.boundary=16,T.storage=16):S.isMatrix3?(T.boundary=16,T.storage=48):S.isMatrix4?(T.boundary=16,T.storage=64):S.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(S)?(T.boundary=16,T.storage=S.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",S),P===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(S){let P=S.target;P.removeEventListener("dispose",g),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function p(){for(let S in s)i.deleteBuffer(s[S]);s={},r={}}return{bind:a,update:o,dispose:p}}var $g=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Un=null;function e0(){return Un===null&&(Un=new _s($g,16,16,ci,an),Un.name="DFG_LUT",Un.minFilter=St,Un.magFilter=St,Un.wrapS=hn,Un.wrapT=hn,Un.generateMipmaps=!1,Un.needsUpdate=!0),Un}var Ja=class{constructor(e={}){let{canvas:t=hh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:m=zt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let _=m,g=new Set([pa,fa,da]),p=new Set([zt,Tn,Ji,Si,la,ha]),S=new Uint32Array(4),P=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},R=null,w=null,d=[],y=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,E=!1,C=null,I=null,U=null,k=null;this._outputColorSpace=Ft;let q=0,B=0,j=null,W=-1,K=null,re=new it,ae=new it,ge=null,O=new et(0),Z=0,ee=t.width,oe=t.height,se=1,Me=null,Ce=null,ye=new it(0,0,ee,oe),Ge=new it(0,0,ee,oe),nt=!1,le=new _i,Oe=new Br,Le=!1,Ve=!1,ke=new rt,ut=new N,dt=new it,kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yt=!1;function Xt(){return j===null?se:1}let z=n;function Bt(b,F){return t.getContext(b,F)}let ct,lt,ue,vt,Ie,Ue,A,x,V,te,$,he,fe,J,Q,de,we,D,Y,ne,ce,ve,xe;try{let b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",He,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",be,!1),z===null){let F="webgl2";if(z=Bt(F,b),z===null)throw Bt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(b){throw t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),Ne("WebGLRenderer: "+b.message),b}function De(){ct=new um(z),ct.init(),ce=new Zg(z,ct),lt=new em(z,ct,e,ce),ue=new qg(z,ct),lt.reversedDepthBuffer&&u&&ue.buffers.depth.setReversed(!0),I=z.createFramebuffer(),U=z.createFramebuffer(),k=z.createFramebuffer(),vt=new pm(z),Ie=new Ig,Ue=new Xg(z,ct,ue,Ie,lt,ce,vt),A=new hm(M),x=new dd(z),ve=new Qp(z,x),V=new dm(z,x,vt,ve),te=new gm(z,V,x,ve,vt),D=new mm(z,lt,Ue),Q=new tm(Ie),$=new Pg(M,A,ct,lt,ve,Q),he=new Jg(M,Ie),fe=new Dg,J=new kg(ct),we=new Jp(M,A,ue,te,v,c),de=new Hg(M,te,lt),xe=new Qg(z,vt,lt,ue),Y=new $p(z,ct,vt),ne=new fm(z,ct,vt),vt.programs=$.programs,M.capabilities=lt,M.extensions=ct,M.properties=Ie,M.renderLists=fe,M.shadowMap=de,M.state=ue,M.info=vt}_!==zt&&(L=new xm(_,t.width,t.height,o,s,r));let ie=new kc(M,z);this.xr=ie,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let b=ct.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=ct.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(b){b===void 0||b===se||(se=b,this.setSize(ee,oe,!1))},this.getSize=function(b){return b.set(ee,oe)},this.setSize=function(b,F,X=!0){if(ie.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}ee=b,oe=F,t.width=Math.floor(b*se),t.height=Math.floor(F*se),X===!0&&(t.style.width=b+"px",t.style.height=F+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.getDrawingBufferSize=function(b){return b.set(ee*se,oe*se).floor()},this.setDrawingBufferSize=function(b,F,X){ee=b,oe=F,se=X,t.width=Math.floor(b*X),t.height=Math.floor(F*X),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,b,F)},this.setEffects=function(b){if(_===zt){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let F=0;F<b.length;F++)if(b[F].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(re)},this.getViewport=function(b){return b.copy(ye)},this.setViewport=function(b,F,X,G){b.isVector4?ye.set(b.x,b.y,b.z,b.w):ye.set(b,F,X,G),ue.viewport(re.copy(ye).multiplyScalar(Xt()).round())},this.getScissor=function(b){return b.copy(Ge)},this.setScissor=function(b,F,X,G){b.isVector4?Ge.set(b.x,b.y,b.z,b.w):Ge.set(b,F,X,G),ue.scissor(ae.copy(Ge).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return nt},this.setScissorTest=function(b){ue.setScissorTest(nt=b)},this.setOpaqueSort=function(b){Me=b},this.setTransparentSort=function(b){Ce=b},this.getClearColor=function(b){return b.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(b=!0,F=!0,X=!0){let G=0;if(b){let H=!1;if(j!==null){let pe=j.texture.format;H=g.has(pe)}if(H){let pe=j.texture.type,Te=p.has(pe),me=we.getClearColor(),Se=we.getClearAlpha(),Pe=me.r,ze=me.g,Qe=me.b;Te?(S[0]=Pe,S[1]=ze,S[2]=Qe,S[3]=Se,z.clearBufferuiv(z.COLOR,0,S)):(P[0]=Pe,P[1]=ze,P[2]=Qe,P[3]=Se,z.clearBufferiv(z.COLOR,0,P))}else G|=z.COLOR_BUFFER_BIT}F&&(G|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&z.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),C=b},this.dispose=function(){t.removeEventListener("webglcontextlost",He,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",be,!1),L!==null&&L.dispose(),we.dispose(),fe.dispose(),J.dispose(),Ue.dispose(),Ie.dispose(),A.dispose(),te.dispose(),V.dispose(),ve.dispose(),xe.dispose(),$.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",jc),ie.removeEventListener("sessionend",Yc),ui.stop()};function He(b){b.preventDefault(),vc("WebGLRenderer: Context Lost."),E=!0}function Re(){vc("WebGLRenderer: Context Restored."),E=!1;let b=vt.autoReset,F=de.enabled,X=de.autoUpdate,G=de.needsUpdate,H=de.type;De(),vt.autoReset=b,de.enabled=F,de.autoUpdate=X,de.needsUpdate=G,de.type=H}function be(b){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function qe(b){let F=b.target;F.removeEventListener("dispose",qe),Tt(F)}function Tt(b){mn(b),Ie.remove(b)}function mn(b){let F=Ie.get(b).programs;F!==void 0&&(F.forEach(function(X){$.releaseProgram(X)}),(b.isShaderMaterial||b.isNodeMaterial)&&$.releaseShaderCache(b))}this.renderBufferDirect=function(b,F,X,G,H,pe){F===null&&(F=kt);let Te=H.isMesh&&H.matrixWorld.determinantAffine()<0,me=Mu(b,F,X,G,H);ue.setMaterial(G,Te);let Se=X.index,Pe=1;if(G.wireframe===!0){if(Se=V.getWireframeAttribute(X),Se===void 0)return;Pe=2}let ze=X.drawRange,Qe=X.attributes.position,Ee=ze.start*Pe,je=(ze.start+ze.count)*Pe;pe!==null&&(Ee=Math.max(Ee,pe.start*Pe),je=Math.min(je,(pe.start+pe.count)*Pe)),Se!==null?(Ee=Math.max(Ee,0),je=Math.min(je,Se.count)):Qe!=null&&(Ee=Math.max(Ee,0),je=Math.min(je,Qe.count));let bt=je-Ee;if(bt<0||bt===1/0)return;ve.setup(H,G,me,X,Se);let ft,ht=Y;if(Se!==null&&(ft=x.get(Se),ht=ne,ht.setIndex(ft)),H.isMesh)G.wireframe===!0?(ue.setLineWidth(G.wireframeLinewidth*Xt()),ht.setMode(z.LINES)):ht.setMode(z.TRIANGLES);else if(H.isLine){let Vt=G.linewidth;Vt===void 0&&(Vt=1),ue.setLineWidth(Vt*Xt()),H.isLineSegments?ht.setMode(z.LINES):H.isLineLoop?ht.setMode(z.LINE_LOOP):ht.setMode(z.LINE_STRIP)}else H.isPoints?ht.setMode(z.POINTS):H.isSprite&&ht.setMode(z.TRIANGLES);if(H.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))ht.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Vt=H._multiDrawStarts,Ae=H._multiDrawCounts,Zt=H._multiDrawCount,at=Se?x.get(Se).bytesPerElement:1,di=Ie.get(G).currentProgram.getUniforms();for(let Gt=0;Gt<Zt;Gt++)di.setValue(z,"_gl_DrawID",Gt),ht.render(Vt[Gt]/at,Ae[Gt])}else if(H.isInstancedMesh)ht.renderInstances(Ee,bt,H.count);else if(X.isInstancedBufferGeometry){let Vt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ae=Math.min(X.instanceCount,Vt);ht.renderInstances(Ee,bt,Ae)}else ht.render(Ee,bt)};function Zc(b,F,X,G){C!==null&&b.isNodeMaterial&&C.setObject(G,b),Le===!0&&Q.setState(b,X,!1),b.transparent===!0&&b.side===Jt&&b.forceSinglePass===!1?(b.side=Ut,b.needsUpdate=!0,ns(b,F,G),b.side=dn,b.needsUpdate=!0,ns(b,F,G),b.side=Jt):ns(b,F,G)}this.compile=function(b,F,X=null){X===null&&(X=b),C!==null&&C.renderStart(b,F,X),w=J.get(X),w.init(F),y.push(w),X.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),b!==X&&b.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(w.pushLight(H),H.castShadow&&w.pushShadow(H))}),w.setupLights(),C!==null&&C.updateLights(w.state.lightsArray),Ve=this.localClippingEnabled,Le=Q.init(this.clippingPlanes,Ve),Le===!0&&Q.setGlobalState(this.clippingPlanes,F),C!==null&&de.render(w.state.shadowsArray,X,F);let G=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let pe=H.material;if(pe)if(Array.isArray(pe))for(let Te=0;Te<pe.length;Te++){let me=pe[Te];Zc(me,X,F,H),G.add(me)}else Zc(pe,X,F,H),G.add(pe)}),w=y.pop(),C!==null&&C.renderEnd(),G},this.compileAsync=function(b,F,X=null){let G=this.compile(b,F,X);return new Promise(H=>{function pe(){if(G.forEach(function(Te){let Se=Ie.get(Te).currentProgram;(Se===void 0||Se.isReady())&&G.delete(Te)}),G.size===0){H(b);return}setTimeout(pe,10)}ct.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let lo=null;function yu(b){lo&&lo(b)}function jc(){ui.stop()}function Yc(){ui.start()}let ui=new Bh;ui.setAnimationLoop(yu),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(b){lo=b,ie.setAnimationLoop(b),b===null?ui.stop():ui.start()},ie.addEventListener("sessionstart",jc),ie.addEventListener("sessionend",Yc),this.render=function(b,F){if(F!==void 0&&F.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;C!==null&&C.renderStart(b,F);let X=ie.enabled===!0&&ie.isPresenting===!0,G=L!==null&&(j===null||X)&&L.begin(M,j);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(L===null||L.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(F),F=ie.getCamera()),b.isScene===!0&&b.onBeforeRender(M,b,F,j),w=J.get(b,y.length),w.init(F),w.state.textureUnits=Ue.getTextureUnits(),y.push(w),ke.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Oe.setFromArrayCamera(F):le.setFromProjectionMatrix(ke,un,F.reversedDepth),Ve=this.localClippingEnabled,Le=Q.init(this.clippingPlanes,Ve),R=fe.get(b,d.length),R.init(),d.push(R),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Te=M.xr.getDepthSensingMesh();Te!==null&&ho(Te,F,-1/0,M.sortObjects)}ho(b,F,0,M.sortObjects),R.finish(),C!==null&&C.updateLights(w.state.lightsArray),M.sortObjects===!0&&R.sort(Me,Ce),Yt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,Yt&&we.addToRenderList(R,b),this.info.autoReset===!0&&this.info.reset(),Le===!0&&Q.beginShadows();let H=w.state.shadowsArray;if(de.render(H,b,F),Le===!0&&Q.endShadows(),(G&&L.hasRenderPass())===!1){let Te=R.opaque,me=R.transmissive;if(w.setupLights(),F.isArrayCamera){let Se=F.cameras;if(me.length>0)for(let Pe=0,ze=Se.length;Pe<ze;Pe++){let Qe=Se[Pe];Jc(Te,me,b,Qe)}Yt&&we.render(b);for(let Pe=0,ze=Se.length;Pe<ze;Pe++){let Qe=Se[Pe];Kc(R,b,Qe,Qe.viewport)}}else me.length>0&&Jc(Te,me,b,F),Yt&&we.render(b),Kc(R,b,F)}j!==null&&B===0&&(Ue.updateMultisampleRenderTarget(j),Ue.updateRenderTargetMipmap(j)),G&&L.end(M),b.isScene===!0&&b.onAfterRender(M,b,F),ve.resetDefaultState(),W=-1,K=null,y.pop(),y.length>0?(w=y[y.length-1],Ue.setTextureUnits(w.state.textureUnits),Le===!0&&Q.setGlobalState(M.clippingPlanes,w.state.camera)):w=null,d.pop(),d.length>0?R=d[d.length-1]:R=null,C!==null&&C.renderEnd()};function ho(b,F,X,G){if(b.visible===!1)return;if(b.layers.test(F.layers)){if(b.isGroup)X=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(F);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){let Te=F.isArrayCamera?Oe:le;if(!b.frustumCulled||b.intersectsFrustum(Te)){G&&dt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(ke);let me=te.update(b),Se=b.material;Se.visible&&R.push(b,me,Se,X,dt.z,null,F)}}else if(b.isMesh||b.isLine||b.isPoints){let Te=F.isArrayCamera?Oe:le;if(!b.frustumCulled||b.intersectsFrustum(Te)){let me=te.update(b),Se=b.material;if(G&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),dt.copy(b.boundingSphere.center)):(me.boundingSphere===null&&me.computeBoundingSphere(),dt.copy(me.boundingSphere.center)),dt.applyMatrix4(b.matrixWorld).applyMatrix4(ke)),Array.isArray(Se)){let Pe=me.groups;for(let ze=0,Qe=Pe.length;ze<Qe;ze++){let Ee=Pe[ze],je=Se[Ee.materialIndex];je&&je.visible&&R.push(b,me,je,X,dt.z,Ee,F)}}else Se.visible&&R.push(b,me,Se,X,dt.z,null,F)}}}let pe=b.children;for(let Te=0,me=pe.length;Te<me;Te++)ho(pe[Te],F,X,G)}function Kc(b,F,X,G){let{opaque:H,transmissive:pe,transparent:Te}=b;w.setupLightsView(X),Le===!0&&Q.setGlobalState(M.clippingPlanes,X),G&&ue.viewport(re.copy(G)),H.length>0&&js(H,F,X),pe.length>0&&js(pe,F,X),Te.length>0&&js(Te,F,X),ue.buffers.depth.setTest(!0),ue.buffers.depth.setMask(!0),ue.buffers.color.setMask(!0),ue.setPolygonOffset(!1)}function Jc(b,F,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[G.id]===void 0){let Ee=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[G.id]=new Nt(1,1,{generateMipmaps:!0,type:Ee?an:zt,minFilter:pn,samples:Math.max(4,lt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:$e.workingColorSpace})}let pe=w.state.transmissionRenderTarget[G.id],Te=G.viewport||re;pe.setSize(Te.z*M.transmissionResolutionScale,Te.w*M.transmissionResolutionScale);let me=M.getRenderTarget(),Se=M.getActiveCubeFace(),Pe=M.getActiveMipmapLevel();M.setRenderTarget(pe),M.getClearColor(O),Z=M.getClearAlpha(),Z<1&&M.setClearColor(16777215,.5),M.clear(),Yt&&we.render(X);let ze=M.toneMapping;M.toneMapping=fn;let Qe=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),w.setupLightsView(G),Le===!0&&Q.setGlobalState(M.clippingPlanes,G),js(b,X,G),Ue.updateMultisampleRenderTarget(pe),Ue.updateRenderTargetMipmap(pe),ct.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let je=0,bt=F.length;je<bt;je++){let ft=F[je],{object:ht,geometry:Vt,material:Ae,group:Zt}=ft;if(Ae.side===Jt&&ht.layers.test(G.layers)){let at=Ae.side;Ae.side=Ut,Ae.needsUpdate=!0,Qc(ht,X,G,Vt,Ae,Zt),Ae.side=at,Ae.needsUpdate=!0,Ee=!0}}Ee===!0&&(Ue.updateMultisampleRenderTarget(pe),Ue.updateRenderTargetMipmap(pe))}M.setRenderTarget(me,Se,Pe),M.setClearColor(O,Z),Qe!==void 0&&(G.viewport=Qe),M.toneMapping=ze}function js(b,F,X){let G=F.isScene===!0?F.overrideMaterial:null;for(let H=0,pe=b.length;H<pe;H++){let Te=b[H],{object:me,geometry:Se,group:Pe}=Te,ze=Te.material;ze.allowOverride===!0&&G!==null&&(ze=G),me.layers.test(X.layers)&&Qc(me,F,X,Se,ze,Pe)}}function Qc(b,F,X,G,H,pe){C!==null&&H.isNodeMaterial&&C.setObject(b,H),b.onBeforeRender(M,F,X,G,H,pe),b.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(M,F,X,G,b,pe),H.transparent===!0&&H.side===Jt&&H.forceSinglePass===!1?(H.side=Ut,H.needsUpdate=!0,M.renderBufferDirect(X,F,G,H,b,pe),H.side=dn,H.needsUpdate=!0,M.renderBufferDirect(X,F,G,H,b,pe),H.side=Jt):M.renderBufferDirect(X,F,G,H,b,pe),b.onAfterRender(M,F,X,G,H,pe)}function $c(b){let F=0;for(let X of b)X.texture!==null&&F++;return F}function ns(b,F,X){F.isScene!==!0&&(F=kt);let G=Ie.get(b),H=w.state.lights,pe=w.state.shadowsArray,Te=H.state.version,me=$.getParameters(b,H.state,pe,F,X,w.state.lightProbeGridArray),Se=$.getProgramCacheKey(me),Pe=G.programs;G.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?F.environment:null,G.fog=F.fog;let ze=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;G.envMap=A.get(b.envMap||G.environment,ze),G.envMapRotation=G.environment!==null&&b.envMap===null?F.environmentRotation:b.envMapRotation,Pe===void 0&&(b.addEventListener("dispose",qe),Pe=new Map,G.programs=Pe,G.programVariants=new Map);let Qe=Pe.get(Se);if(Qe!==void 0){if(G.currentProgram===Qe&&G.lightsStateVersion===Te)return tl(b,me),Qe}else me.uniforms=$.getUniforms(b),C!==null&&b.isNodeMaterial&&C.build(b,X,me),b.onBeforeCompile(me,M),Qe=$.acquireProgram(me,Se),Pe.set(Se,Qe),G.uniforms=me.uniforms;let Ee=G.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ee.clippingPlanes=Q.uniform),tl(b,me),G.needsLights=Tu(b),G.lightsStateVersion=Te,G.needsLights&&(Ee.ambientLightColor.value=H.state.ambient,Ee.sunLights.value=H.state.sun,Ee.sunLightShadows.value=H.state.sunShadow,Ee.directionalLights.value=H.state.directional,Ee.directionalLightShadows.value=H.state.directionalShadow,Ee.spotLights.value=H.state.spot,Ee.spotLightShadows.value=H.state.spotShadow,Ee.rectAreaLights.value=H.state.rectArea,Ee.ltc_1.value=H.state.rectAreaLTC1,Ee.ltc_2.value=H.state.rectAreaLTC2,Ee.pointLights.value=H.state.point,Ee.pointLightShadows.value=H.state.pointShadow,Ee.hemisphereLights.value=H.state.hemi,Ee.sunShadowMatrix.value=H.state.sunShadowMatrix,Ee.sunShadowCascade.value=H.state.sunShadowCascade,Ee.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ee.spotLightMatrix.value=H.state.spotLightMatrix,Ee.spotLightMap.value=H.state.spotLightMap,Ee.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=$c(w.state.lightProbeGridArray),G.currentProgram=Qe,G.uniformsList=null,Qe}function Su(b,F,X,G,H){let pe=Ie.get(b),Te=pe.currentProgram.id+","+G+","+H,me=pe.programVariants.get(Te);return me===void 0?(me=ns(b,F,X),pe.programVariants.set(Te,me)):(pe.currentProgram=me,pe.uniformsList=null,pe.outputColorSpace=G,pe.toneMapping=H),me}function el(b){if(b.uniformsList===null){let F=b.currentProgram.getUniforms();b.uniformsList=Qi.seqWithValue(F.seq,b.uniforms)}return b.uniformsList}function tl(b,F){let X=Ie.get(b);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function Mu(b,F,X,G,H){F.isScene!==!0&&(F=kt),Ue.resetTextureUnits();let pe=F.fog,Te=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?F.environment:null,me=j===null?M.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:$e.workingColorSpace,Se=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,Pe=A.get(G.envMap||Te,Se),ze=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Qe=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ee=!!X.morphAttributes.position,je=!!X.morphAttributes.normal,bt=!!X.morphAttributes.color,ft=fn;G.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ft=M.toneMapping);let ht=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Vt=ht!==void 0?ht.length:0,Ae=Ie.get(G),Zt=w.state.lights;if(Le===!0&&(Ve===!0||b!==K)){let pt=b===K&&G.id===W;Q.setState(G,b,pt)}let at=!1,di=!1;G.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Zt.state.version||H.isBatchedMesh&&Ae.batching===!1||!H.isBatchedMesh&&Ae.batching===!0||H.isBatchedMesh&&Ae.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ae.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ae.instancing===!1||!H.isInstancedMesh&&Ae.instancing===!0||H.isSkinnedMesh&&Ae.skinning===!1||!H.isSkinnedMesh&&Ae.skinning===!0||H.isInstancedMesh&&Ae.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ae.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ae.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ae.instancingMorph===!1&&H.morphTexture!==null||Ae.envMap!==Pe||G.fog===!0&&Ae.fog!==pe||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Q.numPlanes||Ae.numIntersection!==Q.numIntersection)||Ae.vertexAlphas!==ze||Ae.vertexTangents!==Qe||Ae.morphTargets!==Ee||Ae.morphNormals!==je||Ae.morphColors!==bt||Ae.morphTargetsCount!==Vt||Ae.numLightProbeGrids!==$c(w.state.lightProbeGridArray)?at=!0:(Ae.outputColorSpace!==me||Ae.toneMapping!==ft)&&(di=!0):(at=!0,Ae.__version=G.version);let Gt=Ae.currentProgram;(at===!0||di===!0)&&(Gt=di===!0?Su(G,F,H,me,ft):ns(G,F,H),C&&G.isNodeMaterial&&C.onUpdateProgram(G,Gt,Ae));let Ys=!1,Yn=!1,fi=!1,st=Gt.getUniforms(),Lt=Ae.uniforms;if(ue.useProgram(Gt.program)&&(Ys=!0,Yn=!0,fi=!0),G.id!==W&&(W=G.id,Yn=!0),Ys||K!==b){ue.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),st.setValue(z,"projectionMatrix",b.projectionMatrix),st.setValue(z,"viewMatrix",b.matrixWorldInverse);let Rt=st.map.cameraPosition;Rt!==void 0&&Rt.setValue(z,ut.setFromMatrixPosition(b.matrixWorld)),lt.logarithmicDepthBuffer&&st.setValue(z,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&st.setValue(z,"isOrthographic",b.isOrthographicCamera===!0),K!==b&&(K=b,Yn=!0,fi=!0)}if(Ae.needsLights&&(Zt.state.sunShadowMap.length>0&&st.setValue(z,"sunShadowMap",Zt.state.sunShadowMap,Ue),Zt.state.directionalShadowMap.length>0&&st.setValue(z,"directionalShadowMap",Zt.state.directionalShadowMap,Ue),Zt.state.spotShadowMap.length>0&&st.setValue(z,"spotShadowMap",Zt.state.spotShadowMap,Ue),Zt.state.pointShadowMap.length>0&&st.setValue(z,"pointShadowMap",Zt.state.pointShadowMap,Ue)),H.isSkinnedMesh){st.setOptional(z,H,"bindMatrix"),st.setOptional(z,H,"bindMatrixInverse");let pt=H.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),st.setValue(z,"boneTexture",pt.boneTexture,Ue))}H.isBatchedMesh&&(st.setOptional(z,H,"batchingTexture"),st.setValue(z,"batchingTexture",H._matricesTexture,Ue),st.setOptional(z,H,"batchingIdTexture"),st.setValue(z,"batchingIdTexture",H._indirectTexture,Ue),st.setOptional(z,H,"batchingColorTexture"),H._colorsTexture!==null&&st.setValue(z,"batchingColorTexture",H._colorsTexture,Ue));let gn=X.morphAttributes;if((gn.position!==void 0||gn.normal!==void 0||gn.color!==void 0)&&D.update(H,X,Gt),(Yn||Ae.receiveShadow!==H.receiveShadow)&&(Ae.receiveShadow=H.receiveShadow,st.setValue(z,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&F.environment!==null&&(Lt.envMapIntensity.value=F.environmentIntensity),Lt.dfgLUT!==void 0&&(Lt.dfgLUT.value=e0()),Yn){if(st.setValue(z,"toneMappingExposure",M.toneMappingExposure),Ae.needsLights&&wu(Lt,fi),pe&&G.fog===!0&&he.refreshFogUniforms(Lt,pe),he.refreshMaterialUniforms(Lt,G,se,oe,w.state.transmissionRenderTarget[b.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let pt=T,Rt=0;for(let Rn of w.state.lightProbeGridArray)Rn.texture!==null&&(pt.textures[Rt]=Rn.texture,pt.min[Rt]=Rn.boundingBox.min,pt.max[Rt]=Rn.boundingBox.max,pt.resolution[Rt]=Rn.resolution,pt.intensity[Rt]=Rn.intensity,Rt++);for(let Rn in pt)pt[Rn].length=Rt;Lt.probesSH.value=pt.textures,Lt.probesMin.value=pt.min,Lt.probesMax.value=pt.max,Lt.probesResolution.value=pt.resolution,Lt.probesIntensity.value=pt.intensity}Qi.upload(z,el(Ae),Lt,Ue)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Qi.upload(z,el(Ae),Lt,Ue),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&st.setValue(z,"center",H.center),st.setValue(z,"modelViewMatrix",H.modelViewMatrix),st.setValue(z,"normalMatrix",H.normalMatrix),st.setValue(z,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let pt=G.uniformsGroups;for(let Rt=0,Rn=pt.length;Rt<Rn;Rt++){let il=pt[Rt];xe.update(il,Gt),xe.bind(il,Gt)}}return Gt}function wu(b,F){b.ambientLightColor.needsUpdate=F,b.sunLights.needsUpdate=F,b.sunLightShadows.needsUpdate=F,b.directionalLights.needsUpdate=F,b.directionalLightShadows.needsUpdate=F,b.pointLights.needsUpdate=F,b.pointLightShadows.needsUpdate=F,b.spotLights.needsUpdate=F,b.spotLightShadows.needsUpdate=F,b.rectAreaLights.needsUpdate=F,b.hemisphereLights.needsUpdate=F}function Tu(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(b,F,X){let G=Ie.get(b);G.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ie.get(b.texture).__webglTexture=F,Ie.get(b.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,F){let X=Ie.get(b);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(b,F=0,X=0){j=b,q=F,B=X;let G=null,H=!1,pe=!1;if(b){let me=Ie.get(b);if(me.__useDefaultFramebuffer!==void 0){ue.bindFramebuffer(z.FRAMEBUFFER,me.__webglFramebuffer),re.copy(b.viewport),ae.copy(b.scissor),ge=b.scissorTest,ue.viewport(re),ue.scissor(ae),ue.setScissorTest(ge),W=-1;return}else if(me.__webglFramebuffer===void 0)Ue.setupRenderTarget(b);else if(me.__hasExternalTextures)Ue.rebindTextures(b,Ie.get(b.texture).__webglTexture,Ie.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let ze=b.depthTexture;if(me.__boundDepthTexture!==ze){if(ze!==null&&Ie.has(ze)&&(b.width!==ze.image.width||b.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(b)}}let Se=b.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let Pe=Ie.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Pe[F])?G=Pe[F][X]:G=Pe[F],H=!0):b.samples>0&&Ue.useMultisampledRTT(b)===!1?G=Ie.get(b).__webglMultisampledFramebuffer:Array.isArray(Pe)?G=Pe[X]:G=Pe,re.copy(b.viewport),ae.copy(b.scissor),ge=b.scissorTest}else re.copy(ye).multiplyScalar(se).round(),ae.copy(Ge).multiplyScalar(se).round(),ge=nt;if(X!==0&&(G=I),ue.bindFramebuffer(z.FRAMEBUFFER,G)&&ue.drawBuffers(b,G),ue.viewport(re),ue.scissor(ae),ue.setScissorTest(ge),H){let me=Ie.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,me.__webglTexture,X)}else if(pe){let me=F;for(let Se=0;Se<b.textures.length;Se++){let Pe=Ie.get(b.textures[Se]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Se,Pe.__webglTexture,X,me)}}else if(b!==null&&X!==0){let me=Ie.get(b.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,me.__webglTexture,X)}W=-1};function nl(b){let F=Ie.get(b);return(F.__readFormat!==b.format||F.__readType!==b.type)&&(F.__readFormat=b.format,F.__readType=b.type,F.__formatReadable=lt.textureFormatReadable(b.format),F.__typeReadable=lt.textureTypeReadable(b.type)),F}this.readRenderTargetPixels=function(b,F,X,G,H,pe,Te,me=0){if(!(b&&b.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se){let Pe=ue.getBoundFramebuffer(z.READ_FRAMEBUFFER);ue.bindFramebuffer(z.READ_FRAMEBUFFER,Se);try{let ze=b.textures[me],Qe=ze.format,Ee=ze.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+me);let je=nl(ze);if(je.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(je.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=b.width-G&&X>=0&&X<=b.height-H&&z.readPixels(F,X,G,H,ce.convert(Qe),ce.convert(Ee),pe)}finally{ue.bindFramebuffer(z.READ_FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,F,X,G,H,pe,Te,me=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ie.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(Se=Se[Te]),Array.isArray(Se)&&(Se=Se[0]),Se)if(F>=0&&F<=b.width-G&&X>=0&&X<=b.height-H){let Pe=ue.getBoundFramebuffer(z.READ_FRAMEBUFFER);ue.bindFramebuffer(z.READ_FRAMEBUFFER,Se);let ze=b.textures[me],Qe=ze.format,Ee=ze.type;b.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+me);let je=nl(ze);if(je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let bt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,bt),z.bufferData(z.PIXEL_PACK_BUFFER,pe.byteLength,z.STREAM_READ),z.readPixels(F,X,G,H,ce.convert(Qe),ce.convert(Ee),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),ue.bindFramebuffer(z.READ_FRAMEBUFFER,Pe);let ft=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await dh(z,ft,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,bt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,pe),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(bt),z.deleteSync(ft),pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,F=null,X=0){let G=Math.pow(2,-X),H=Math.floor(b.image.width*G),pe=Math.floor(b.image.height*G),Te=F!==null?F.x:0,me=F!==null?F.y:0;Ue.setTexture2D(b,0),ue.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,X,0,0,Te,me,H,pe),ue.unbindTexture()},this.copyTextureToTexture=function(b,F,X=null,G=null,H=0,pe=0){let Te,me,Se,Pe,ze,Qe,Ee,je,bt,ft=b.isCompressedTexture?b.mipmaps[pe]:b.image;if(X!==null)Te=X.max.x-X.min.x,me=X.max.y-X.min.y,Se=X.isBox3?X.max.z-X.min.z:1,Pe=X.min.x,ze=X.min.y,Qe=X.isBox3?X.min.z:0;else{let st=Math.pow(2,-H);Te=Math.floor(b.width*st),me=Math.floor(b.height*st),b.isDataArrayTexture?Se=ft.depth:b.isData3DTexture?Se=Math.floor(ft.depth*st):Se=1,Pe=0,ze=0,Qe=0}G!==null?(Ee=G.x,je=G.y,bt=G.z):(Ee=0,je=0,bt=0);let ht=ce.convert(F.format),Vt=ce.convert(F.type),Ae;F.isData3DTexture?(Ue.setTexture3D(F,0),Ae=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ue.setTexture2DArray(F,0),Ae=z.TEXTURE_2D_ARRAY):(Ue.setTexture2D(F,0),Ae=z.TEXTURE_2D),ue.activeTexture(z.TEXTURE0),ue.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),ue.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),ue.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let Zt=ue.getParameter(z.UNPACK_ROW_LENGTH),at=ue.getParameter(z.UNPACK_IMAGE_HEIGHT),di=ue.getParameter(z.UNPACK_SKIP_PIXELS),Gt=ue.getParameter(z.UNPACK_SKIP_ROWS),Ys=ue.getParameter(z.UNPACK_SKIP_IMAGES);ue.pixelStorei(z.UNPACK_ROW_LENGTH,ft.width),ue.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ft.height),ue.pixelStorei(z.UNPACK_SKIP_PIXELS,Pe),ue.pixelStorei(z.UNPACK_SKIP_ROWS,ze),ue.pixelStorei(z.UNPACK_SKIP_IMAGES,Qe);let Yn=b.isDataArrayTexture||b.isData3DTexture,fi=F.isDataArrayTexture||F.isData3DTexture;if(b.isDepthTexture){let st=Ie.get(b),Lt=Ie.get(F),gn=Ie.get(st.__renderTarget),pt=Ie.get(Lt.__renderTarget);ue.bindFramebuffer(z.READ_FRAMEBUFFER,gn.__webglFramebuffer),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,pt.__webglFramebuffer);for(let Rt=0;Rt<Se;Rt++)Yn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ie.get(b).__webglTexture,H,Qe+Rt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ie.get(F).__webglTexture,pe,bt+Rt)),z.blitFramebuffer(Pe,ze,Pe+Te,ze+me,Ee,je,Ee+Te,je+me,z.DEPTH_BUFFER_BIT,z.NEAREST);ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Ie.has(b)){let st=Ie.get(b),Lt=Ie.get(F);ue.bindFramebuffer(z.READ_FRAMEBUFFER,U),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,k);for(let gn=0;gn<Se;gn++)Yn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,st.__webglTexture,H,Qe+gn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,st.__webglTexture,H),fi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Lt.__webglTexture,pe,bt+gn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Lt.__webglTexture,pe),H!==0?z.blitFramebuffer(Pe,ze,Pe+Te,ze+me,Ee,je,Ee+Te,je+me,z.COLOR_BUFFER_BIT,z.NEAREST):fi?z.copyTexSubImage3D(Ae,pe,Ee,je,bt+gn,Pe,ze,Te,me):z.copyTexSubImage2D(Ae,pe,Ee,je,Pe,ze,Te,me);ue.bindFramebuffer(z.READ_FRAMEBUFFER,null),ue.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else fi?b.isDataTexture||b.isData3DTexture?z.texSubImage3D(Ae,pe,Ee,je,bt,Te,me,Se,ht,Vt,ft.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Ae,pe,Ee,je,bt,ft.width,ft.height,Se,ht,ft.data):z.texSubImage3D(Ae,pe,Ee,je,bt,Te,me,Se,ht,Vt,ft):b.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,pe,Ee,je,Te,me,ht,Vt,ft.data):b.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,pe,Ee,je,ft.width,ft.height,ht,ft.data):z.texSubImage2D(z.TEXTURE_2D,pe,Ee,je,Te,me,ht,Vt,ft);ue.pixelStorei(z.UNPACK_ROW_LENGTH,Zt),ue.pixelStorei(z.UNPACK_IMAGE_HEIGHT,at),ue.pixelStorei(z.UNPACK_SKIP_PIXELS,di),ue.pixelStorei(z.UNPACK_SKIP_ROWS,Gt),ue.pixelStorei(z.UNPACK_SKIP_IMAGES,Ys),pe===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Ae),ue.unbindTexture()},this.initRenderTarget=function(b){Ie.get(b).__webglFramebuffer===void 0&&Ue.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ue.setTextureCube(b,0):b.isData3DTexture?Ue.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ue.setTexture2DArray(b,0):Ue.setTexture2D(b,0),ue.unbindTexture()},this.resetState=function(){q=0,B=0,j=null,ue.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}};var eo=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(p){r=p.instance,r.exports.__wasm_call_ctors()});function o(p){for(var S=new Uint8Array(p.length),P=0;P<p.length;++P){var T=p.charCodeAt(P);S[P]=T>96?T-97:T>64?T-39:T+4}for(var R=0,P=0;P<p.length;++P)S[R++]=S[P]<60?n[S[P]]:(S[P]-60)*64+S[++P];return S.buffer.slice(0,R)}function c(p,S,P,T,R,w,d){var y=p.exports.sbrk,L=T+3&-4,M=y(L*R),E=y(w.length),C=new Uint8Array(p.exports.memory.buffer);C.set(w,E);var I=S(M,T,R,E,w.length);if(I==0&&d&&d(M,L,R),P.set(C.subarray(M,M+T*R)),y(M-y(0)),I!=0)throw new Error("Malformed buffer data: "+I)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function m(p){var S={object:new Worker(p),pending:0,requests:{}};return S.object.onmessage=function(P){var T=P.data;S.pending-=T.count,S.requests[T.id][T.action](T.value),delete S.requests[T.id]},S}function v(p){for(var S="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),P=new Blob([S],{type:"text/javascript"}),T=URL.createObjectURL(P),R=f.length;R<p;++R)f[R]=m(T);for(var R=p;R<f.length;++R)f[R].object.postMessage({});f.length=p,URL.revokeObjectURL(T)}function _(p,S,P,T,R){for(var w=f[0],d=1;d<f.length;++d)f[d].pending<w.pending&&(w=f[d]);return new Promise(function(y,L){var M=new Uint8Array(P),E=++u;w.pending+=p,w.requests[E]={resolve:y,reject:L},w.object.postMessage({id:E,count:p,size:S,source:M,mode:T,filter:R},[M.buffer])})}function g(p){var S=p.data;self.ready.then(function(P){if(!S.id)return self.close();try{var T=new Uint8Array(S.count*S.size);c(P,P.exports[S.mode],T,S.count,S.size,S.source,P.exports[S.filter]),self.postMessage({id:S.id,count:S.count,action:"resolve",value:T},[T.buffer])}catch(R){self.postMessage({id:S.id,count:S.count,action:"reject",value:R})}})}return{ready:a,supported:!0,useWorkers:function(p){v(p)},decodeVertexBuffer:function(p,S,P,T,R){c(r,r.exports.meshopt_decodeVertexBuffer,p,S,P,T,r.exports[l[R]])},decodeIndexBuffer:function(p,S,P,T){c(r,r.exports.meshopt_decodeIndexBuffer,p,S,P,T)},decodeIndexSequence:function(p,S,P,T){c(r,r.exports.meshopt_decodeIndexSequence,p,S,P,T)},decodeGltfBuffer:function(p,S,P,T,R,w){c(r,r.exports[h[R]],p,S,P,T,r.exports[l[w]])},decodeGltfBufferAsync:function(p,S,P,T,R){return f.length>0?_(p,S,P,h[T],l[R]):a.then(function(){var w=new Uint8Array(p*S);return c(r,r.exports[h[T]],w,p,S,P,r.exports[l[R]]),w})}}})();var to=window.GGLOAD||(window.GGLOAD={});function Qh(i){return to[i]||(to[i]=new Promise((e,t)=>{let n=document.createElement("script");n.src=i,n.async=!0,n.onload=e,n.onerror=()=>{delete to[i],t(new Error("Could not load "+i))},document.head.appendChild(n)}))}var $h=i=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t};function t0(i,e){let t=new gt,n=o=>{let[c,l,h]=i.at[o],f=new Uint8Array(i.n*h);return eo.decodeVertexBuffer(f,i.n,h,e.subarray(c,c+l)),f.buffer};t.setAttribute("position",new Je(new Uint16Array(n("pos")),4,!0)),t.setAttribute("normal",new Je(new Int8Array(n("nor")),4,!0)),t.setAttribute("aGro",new Je(new Uint8Array(n("gro")),4,!0)),i.at.uv&&t.setAttribute("uv",new Je(new Uint16Array(n("uv")),2,!0)),i.at.col&&t.setAttribute("aCol",new Je(new Uint8Array(n("col")),4,!0)),i.at.lig&&t.setAttribute("aLig",new Je(new Uint8Array(n("lig")),4,!0));let[s,r]=i.at.idx,a=new Uint8Array(i.tri*4);return eo.decodeIndexBuffer(a,i.tri,4,e.subarray(s,s+r)),t.setIndex(new Je(new Uint32Array(a.buffer),1)),t.userData={lo:i.lo,s:i.s*65535},t}async function no(i,e,t){await Promise.all([Qh(`${i}${e}${t?"-small":""}.js`),eo.ready]);let n=window.GGPACK[e],s=$h(n.data);delete window.GGPACK[e];let r={};for(let a in n.mesh)r[a]=t0(n.mesh[a],s);return{geo:r,info:n.info,light:n.light}}async function Jh(i,e,t){let n=new Blob([$h(i)],{type:"image/webp"}),s;try{s=await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{s=new Image,s.src=URL.createObjectURL(n),await s.decode()}let r=new Ot(s);return r.flipY=!1,r.colorSpace=e?Ft:on,r.generateMipmaps=!0,r.anisotropy=t,r.minFilter=pn,r.magFilter=St,r.wrapS=r.wrapT=hn,r.needsUpdate=!0,r}async function eu(i,e,t,n){await Qh(`${i}${e}-ground-${t?"small":"large"}.js`);let s=window.GGPACK[e+"-ground"];delete window.GGPACK[e+"-ground"];let[r,a]=await Promise.all([Jh(s.col,!0,n),Jh(s.lig,!1,n)]);return{col:r,lig:a}}var Ze={uTime:{value:0},uExposure:{value:1},uLinear:{value:0},uClipY:{value:-99},uZen:{value:new N},uMid:{value:new N},uHor:{value:new N},uGlow:{value:new N},uPZen:{value:new N},uPMid:{value:new N},uPHor:{value:new N},uPGlow:{value:new N},uSunDir:{value:new N(0,1,0)},uSunCol:{value:new N},uAmbT:{value:new N},uAmbS:{value:new N},uLampCol:{value:new N},uHz:{value:new N(0,.1,.5)},uNight:{value:0},uHaze:{value:new N(60,90,.3)},uRes:{value:new We(1,1)},uPx:{value:1},uGrain:{value:1},uGrade:{value:new it(1,1,0,0)}},Hs=`
uniform float uTime, uExposure, uLinear, uClipY, uNight, uPx, uGrain;
uniform vec3 uZen, uMid, uHor, uGlow, uPZen, uPMid, uPHor, uPGlow, uSunDir, uSunCol, uAmbT, uAmbS, uLampCol, uHz, uHaze;
uniform vec2 uRes; uniform vec4 uGrade;`,jn=Hs+`
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float h13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 h33(vec3 p){ p = fract(p * vec3(.1031, .1030, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h12(i), h12(i+vec2(1,0)), f.x), mix(h12(i+vec2(0,1)), h12(i+vec2(1,1)), f.x), f.y); }
float vn3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
  return mix(mix(mix(h13(i), h13(i+vec3(1,0,0)), f.x), mix(h13(i+vec3(0,1,0)), h13(i+vec3(1,1,0)), f.x), f.y),
             mix(mix(h13(i+vec3(0,0,1)), h13(i+vec3(1,0,1)), f.x), mix(h13(i+vec3(0,1,1)), h13(i+vec3(1,1,1)), f.x), f.y), f.z); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a*vn(p); p = mat2(1.6,1.2,-1.2,1.6)*p + 7.3; a *= .5; } return s; }

/* the sky, from any direction. uHz.x moves the horizon, so a camera that looks
   down at the island still sees haze turn into sky at the top of the picture */
vec3 skyCol(vec3 d){
  float h = (d.y - uHz.x) / uHz.z;
  vec3 c = mix(uHor, uMid, smoothstep(0., .42, h)); c = mix(c, uZen, smoothstep(.30, 1.05, h));
  float s = max(dot(normalize(d * vec3(1., .6, 1.)), normalize(uSunDir * vec3(1., .6, 1.))), 0.);
  c += uGlow * (pow(s, 5.) * .55 + pow(s, 28.) * .5) * smoothstep(1.4, -.1, h);
  return c;
}
/* the same sky in picture colours, so a chosen blue stays that blue */
vec3 skyPaint(vec3 d){
  float h = (d.y - uHz.x) / uHz.z;
  vec3 c = mix(uPHor, uPMid, smoothstep(-.04, .40, h)); c = mix(c, uPZen, smoothstep(.26, 1.02, h));
  float s = max(dot(normalize(d * vec3(1., .5, 1.)), normalize(uSunDir * vec3(1., .5, 1.))), 0.);
  return mix(c, uPGlow, clamp((pow(s, 4.) * .62 + pow(s, 22.) * .30) * smoothstep(1.15, -.05, h), 0., 1.));
}
/* the AgX film curve (as in Blender and three.js), so bright salt and sand stay soft, then a grade */
vec3 agx(vec3 c){
  const mat3 TO = mat3(.6274, .0691, .0164, .3293, .9195, .0880, .0433, .0113, .8956), BACK = mat3(1.6605, -.1246, -.0182, -.5876, 1.1329, -.1006, -.0728, -.0083, 1.1187);
  const mat3 IN = mat3(.856627153315983, .137318972929847, .11189821299995, .0951212405381588, .761241990602591, .0767994186031903, .0482516061458583, .101439036467562, .811302368396859);
  const mat3 OUT = mat3(1.1271005818144368, -.1413297634984383, -.14132976349843826, -.11060664309660323, 1.157823702216272, -.11060664309660294, -.016493938717834573, -.016493938717834257, 1.2519364065950405);
  c = IN * (TO * c); c = clamp((log2(max(c, 1e-10)) + 12.47393) / 16.5, 0., 1.);
  vec3 x2 = c*c, x4 = x2*x2; c = 15.5*x4*x2 - 40.14*x4*c + 31.96*x4 - 6.868*x2*c + .4298*x2 + .1191*c - .00232;
  /* the look: more contrast round the middle, richer colour */
  c = pow(max(c, 0.), vec3(uGrade.y)); float l = dot(c, vec3(.2126, .7152, .0722)); c = max(l + (c - l) * uGrade.x, 0.);
  c = OUT * c; c = pow(max(c, 0.), vec3(2.2)); return clamp(BACK * c, 0., 1.);
}
vec3 film(vec3 c){ c = agx(max(c * uExposure, 0.)); return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1./2.4)) - .055, step(.0031308, c)); }
vec3 post(vec3 c){
  vec2 q = gl_FragCoord.xy / uRes; float v = dot((q-.5)*vec2(1.1,1.), (q-.5)*vec2(1.1,1.)); c *= 1. - uGrade.z * smoothstep(.12, .62, v);
  return c + (h12(gl_FragCoord.xy + fract(uTime)*61.) - .5) * (1.6/255.) * uGrain;
}
vec3 finish(vec3 c){ return post(film(c)); }
vec4 outc(vec3 c, float a){ return vec4(uLinear > .5 ? c : finish(c), a); }
/* a surface at wp: far things take the colour of the air */
vec4 outa(vec3 c, vec3 wp, float a){
  float f = smoothstep(uHaze.x, uHaze.y, distance(wp, cameraPosition)) * uHaze.z;
  return uLinear > .5 ? vec4(mix(c, mix(uHor, uMid, .35), f), a) : vec4(post(mix(film(c), mix(uPHor, uPMid, .30), f)), a);
}
`;var Mt=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),jt=(i,e,t)=>i+(e-i)*t,En=(i,e,t)=>{let n=Mt((t-i)/(e-i));return n*n*(3-2*n)},io=Math.PI*2,_t=Math.PI/180,cn={out:i=>1-Math.pow(1-i,3),inOut:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,soft:i=>i*i*i*(i*(i*6-15)+10)},It=(i,e,t,n)=>jt(i,e,1-Math.exp(-t*n)),Bc=(i,e=1)=>{let t=new et(i);return new N(t.r*e,t.g*e,t.b*e)},Qt=i=>new N(i[0],i[2],-i[1]),tu=(i,e)=>new N(Math.sin(i*_t)*Math.cos(e*_t),Math.sin(e*_t),Math.cos(i*_t)*Math.cos(e*_t)),wi=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296);var Ti=-2.3;var Ai=72*_t,qs=["silica","kaolin","minerals","processors","farm"];var so={dark:{paint:["#06151f","#0b2c3a","#1a4f58","#2f7672"],zen:["#04101c",1],mid:["#0b2a3a",1.1],hor:["#1f5560",1.2],glow:["#3f8a86",.35],sun:["#7fb6d6",.28],ambT:["#4d7fa0",.42],ambS:["#3c7682",.34],lamp:["#ffb865",4],az:-56,el:27,night:1,moon:0,lamps:1,exp:1.45,haze:[60,92,.3],wet:.95,vig:.34,contrast:1.24,sat:1.25},dawn:{paint:["#2f74c4","#9cc6ee","#ffdcc2","#ffbf8c"],zen:["#2a68b0",1],mid:["#8fbbe0",1.05],hor:["#ffd9b4",1.15],glow:["#ff9a52",.6],sun:["#ffdcb0",2.55],ambT:["#a9c6ec",.86],ambS:["#efdccf",.62],lamp:["#ffb865",1.2],az:-56,el:27,night:0,moon:0,lamps:.25,exp:1.12,haze:[48,92,.34],wet:.9,vig:.13,contrast:1.3,sat:1.3},morning:{paint:["#3685da","#9bcdf4","#f2f1ea","#ffe4bd"],zen:["#3a80cc",1],mid:["#a3ccec",1.05],hor:["#f4ead8",1.12],glow:["#ffd7a0",.42],sun:["#ffe6c6",2.5],ambT:["#aecbee",.9],ambS:["#ede3d8",.66],lamp:["#ffb865",1],az:-56,el:27,night:0,moon:0,lamps:0,exp:1.12,haze:[30,80,.34],wet:.72,vig:.12,contrast:1.3,sat:1.3},noon:{paint:["#1f9bcb","#8bd9ea","#e6f7f4","#fdf8e6"],zen:["#2a98c2",1],mid:["#98dbe4",1.06],hor:["#eef7f0",1.12],glow:["#fff2d8",.35],sun:["#fff1da",2.35],ambT:["#b2dcf0",.96],ambS:["#e1efea",.72],lamp:["#ffb865",1],az:-32,el:27,night:0,moon:0,lamps:0,exp:1.1,haze:[30,80,.3],wet:.8,vig:.1,contrast:1.28,sat:1.3},sunset:{paint:["#3a3088","#b572c2","#ffb79a","#ff8d68"],zen:["#332f78",1],mid:["#a26cb4",1.05],hor:["#ffb597",1.2],glow:["#ff7a5c",.8],sun:["#ffad7c",2.8],ambT:["#a59ce6",.84],ambS:["#eeb8ba",.64],lamp:["#ffb074",2.4],az:-98,el:27,night:.25,moon:0,lamps:.55,exp:1.15,haze:[30,80,.34],wet:.92,vig:.22,contrast:1.32,sat:1.32},night:{paint:["#050f20","#0d2c47","#255b74","#4c88a6"],zen:["#030a16",1],mid:["#0b263e",1.1],hor:["#205066",1.2],glow:["#5b93b4",.22],sun:["#86b8e6",.62],ambT:["#4a7bab",.4],ambS:["#33617a",.32],lamp:["#ffb45c",5.2],az:-82,el:27,night:1,moon:1,lamps:1,exp:1.45,haze:[30,80,.3],wet:.95,vig:.26,contrast:1.24,sat:1.3},sunrise:{paint:["#4694dc","#b4dde4","#ffe9b8","#ffc86c"],zen:["#4488cc",1],mid:["#bcd9da",1.05],hor:["#ffe0a2",1.16],glow:["#ffb545",.62],sun:["#ffdc9c",2.7],ambT:["#aecbea",.88],ambS:["#f0e2c2",.66],lamp:["#ffb865",1],az:-48,el:27,night:0,moon:0,lamps:.1,exp:1.12,haze:[30,80,.32],wet:.78,vig:.12,contrast:1.3,sat:1.34},plain:{paint:["#a9cbe6","#dcebf3","#f7f6f3","#fbeedd"],zen:["#8fb9da",1],mid:["#cfe2ec",1.1],hor:["#f6f3ee",1.2],glow:["#ffe3c4",.3],sun:["#fff0dc",2.2],ambT:["#c4d9ee",1],ambS:["#efe9e2",.76],lamp:["#ffb865",1],az:-56,el:27,night:0,moon:0,lamps:0,exp:1.15,haze:[30,80,.3],wet:.55,vig:.08,contrast:1.2,sat:1.25}},Gc=["zen","mid","hor","glow","sun","ambT","ambS","lamp"],nu=["az","el","night","moon","lamps","exp","wet","vig","contrast","sat"],Xs=i=>new N(parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255),Vc={};for(let i in so){let e=so[i],t=Vc[i]={haze:e.haze};Gc.forEach(n=>{t[n]=Bc(e[n][0],e[n][1])}),t.paint=e.paint.map(Xs),nu.forEach(n=>{t[n]=e[n]})}var wt={haze:[0,0,0]};Gc.forEach(i=>{wt[i]=Bc("#000000")});function iu(i,e,t){let n=Vc[i],s=Vc[e]||n;return Gc.forEach(r=>wt[r].lerpVectors(n[r],s[r],t)),nu.forEach(r=>{wt[r]=jt(n[r],s[r],t)}),wt.haze=n.haze.map((r,a)=>jt(r,s.haze[a],t)),[Ze.uPZen,Ze.uPMid,Ze.uPHor,Ze.uPGlow].forEach((r,a)=>r.value.lerpVectors(n.paint[a],s.paint[a],t)),Ze.uZen.value.copy(wt.zen),Ze.uMid.value.copy(wt.mid),Ze.uHor.value.copy(wt.hor),Ze.uGlow.value.copy(wt.glow),Ze.uSunCol.value.copy(wt.sun),Ze.uAmbT.value.copy(wt.ambT),Ze.uAmbS.value.copy(wt.ambS),Ze.uLampCol.value.copy(wt.lamp),Ze.uSunDir.value.copy(tu(wt.az,wt.el)),Ze.uNight.value=wt.night,Ze.uExposure.value=wt.exp,Ze.uHaze.value.set(...wt.haze),Ze.uGrade.value.set(wt.sat,wt.contrast,wt.vig,0),wt}var Zs={az:0,el:24,x:0,y:0,z:0,w:26,h:12,fov:24,sx:0,sy:0,hz:-.12,hw:.16,sky:.5},Wc=Object.keys(Zs),su=(i,e,t,n={})=>{for(let s of Wc)n[s]=jt(i[s],e[s],t);return n};function ru(){let i=new yt(24,1,1,900),e=new N,t=new N;return i.userData.apply=(n,s,r)=>{i.fov=n.fov,i.aspect=s;let a=Math.tan(n.fov*_t/2),o=Math.max(n.h/(2*a),n.w/(2*a*s)),c=(n.az+r.az)*_t,l=Math.min(88,Math.max(1.5,n.el+r.el))*_t;return t.set(Math.sin(c)*Math.cos(l),Math.sin(l),Math.cos(c)*Math.cos(l)),e.set(n.x,n.y,n.z),i.position.copy(e).addScaledVector(t,o),i.up.set(0,1,0),i.lookAt(e),i.updateMatrixWorld(),i.near=Math.max(1,o*.12),i.far=o+420,i.updateProjectionMatrix(),i.projectionMatrix.elements[8]=-n.sx,i.projectionMatrix.elements[9]=-n.sy,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.userData.dist=o,o},i}var n0=`
uniform vec4 uQ; uniform float uGrow; attribute vec4 aGro;
vec3 place(){
  vec3 p = position.xyz * uQ.w + uQ.xyz;
#ifdef GROUND
  float r = length(p.xz), g = clamp(uGrow * 1.75 - (r - 2.75) / 7.25 * .7, 0., 1.); g = 1. + 1.9*pow(g-1.,3.) + .9*pow(g-1.,2.);
  if (p.y > 0.) p.y *= g;
#endif
#ifdef RISE
  float dl = aGro.x * 4., ht = aGro.y * 8. - 1.;
  #ifdef CRYSTAL
  dl = .15 + .3 * fract(ht * 7.31);
  #endif
  float t = clamp((uGrow * 2.1 - .72 - dl * .9) / .5, 0., 1.); t = 1. + 2.3*pow(t-1.,3.) + 1.3*pow(t-1.,2.);
  p.y -= (1. - t) * (max(ht, .2) + .25);
#endif
#ifdef LEAF
  float k = clamp(p.y * .55, 0., 1.3); k *= k;
  p.xz += vec2(sin(uTime*1.15 + p.x*.9 + p.z*.6) + .5*sin(uTime*2.3 + p.z*2.1), cos(uTime*.95 + p.z*.8)) * .017 * k;
#endif
  return p;
}`,i0=`
varying vec3 vW, vN, vP; varying vec2 vUv;
#ifndef GROUND
attribute vec4 aCol, aLig; varying vec4 vCol; varying vec3 vLig;
#endif
void main(){
  vec3 p = place(), nn = normal.xyz;
#ifdef FLY
  { float wd = aGro.x * .6667, an = sin(uTime * 5.2 + instanceMatrix[3].x * .9 + instanceMatrix[3].z * .7) * .62 + .10, sd = sign(p.z); p.y += wd * sin(an) * (1. + wd * .5); p.z -= sd * wd * (1. - cos(an)); nn = normalize(nn + vec3(0., 0., -sd * an * .7)); }
#endif
#ifdef USE_INSTANCING
  p = (instanceMatrix * vec4(p, 1.)).xyz; nn = normalize(mat3(instanceMatrix) * nn);
#endif
  vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vP = p; vN = mat3(modelMatrix) * nn;
#ifdef GROUND
  vUv = vec2(uv.x, 1. - uv.y);
#else
  vCol = aCol; vLig = aLig.rgb;
#endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,s0=`
varying vec3 vW, vN, vP; varying vec2 vUv;
uniform vec3 uLS, uBakeSun; uniform float uLampOn, uHot, uDim, uShade, uGrow;
#ifdef GROUND
uniform sampler2D uCol, uLig;
#else
varying vec4 vCol; varying vec3 vLig;
#endif
void main(){
  if (vW.y < uClipY) discard;
  vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
#ifdef GROUND
  vec3 alb = texture2D(uCol, vUv).rgb, L = texture2D(uLig, vUv).rgb; float gloss = 0.;
  /* fine grain the pictures are too small to hold */
  vec2 q = abs(n.y) > .55 ? vP.xz : vec2(vP.x + vP.z * .7, vP.y * 1.6);
  float gr = vn(q * 34.) * .6 + vn(q * 83.) * .4; alb *= .90 + .20 * gr;
#else
  vec3 alb = vCol.rgb; alb = mix(alb / 12.92, pow((alb + .055) / 1.055, vec3(2.4)), step(.04045, alb)); vec3 L = vLig; float gloss = vCol.a;
#endif
  L = L * L * uLS;
#ifdef MATT
  gloss *= .30;      /* the seal keeps its own green, whatever the sky does */
#endif
#ifdef GROUND
  /* while a slice is still growing, nothing stands on it yet to shade it */
  L = mix(vec3(max(L.r, .52), max(L.g, .56), 0.), L, smoothstep(.34, .86, uGrow));
#endif
#ifdef LIVE
  L.g = max(dot(n, uBakeSun), 0.) * uShade;
  #ifdef SPIN
  L.r = .42 + .5 * n.y; L.b = uLampOn * (.10 + .16 * max(n.z, 0.));
  #endif
#endif
  vec3 amb = mix(uAmbS, uAmbT, clamp(n.y * .5 + .5, 0., 1.));
#ifdef LEAF
  L.r = max(L.r, .16) * 1.12; L.g *= 1.12; { float g0 = dot(alb, vec3(.3, .6, .1)); alb = max(mix(vec3(g0), alb, 1.28), 0.) * vec3(.94, 1., .82); }
#endif
  vec3 c = alb * (L.r * amb + L.g * uSunCol + L.b * uLampCol * uLampOn);
#ifdef LEAF
  c += alb * vec3(1.1, 1., .3) * uSunCol * pow(max(dot(-v, uBakeSun), 0.), 3.) * .5 * L.g;
#endif
#ifndef GROUND
  if (gloss > .02) {      /* paint, steel and glass catch the sun and the sky */
    vec3 h = normalize(uBakeSun + v), r = reflect(-v, n); float f = pow(1. - max(dot(n, v), 0.), 4.), vis = smoothstep(.02, .3, L.g);
    c += uSunCol * vis * pow(max(dot(n, h), 0.), mix(24., 160., gloss)) * gloss * 1.1;
    c = mix(c, skyCol(r) * (.35 + .65 * L.r), clamp((.04 + .8 * f) * gloss, 0., .75) * smoothstep(0., .25, L.r + .1));
  }
  c += alb * uLampCol * uLampOn * smoothstep(.93, 1., vLig.b) * 1.6;      /* lamps and lit windows glow */
#else
  /* sun on loose quartz: grains flash as the camera moves */
  vec3 cell = floor(vP * 46.), rd = h33(cell) * 2. - 1.; float br = dot(alb, vec3(.333));
  float fl = smoothstep(.985, 1., dot(normalize(rd + n * .8), normalize(uBakeSun + v))) * step(.55, br) * smoothstep(.3, .8, L.g) * smoothstep(26., 9., distance(cameraPosition, vW) * uPx);
  c += uSunCol * fl * 2.2;
#endif
  c *= 1. + uHot * .13; float lu = dot(c, vec3(.3, .6, .1)); c = mix(c, mix(vec3(lu), uHor * lu * 1.3, .45) * .55, uDim);
  gl_FragColor = outa(c, vW, 1.);
}`,r0=`
varying vec3 vW, vN, vP; varying vec2 vT;
uniform vec3 uBakeSun, uGlowAt; uniform float uLampOn, uHot, uDim, uBack;
float box(vec3 d, vec3 a, vec3 u, vec2 s){ float z = dot(d, a); if (z < 0.) return 0.; vec3 w = cross(a, u); vec2 q = abs(vec2(dot(d, u), dot(d, w)) / z) / s; return smoothstep(1., .82, max(q.x, q.y)); }
/* a small photo studio round the stones: the sky, tall soft windows of light, and dark flags between them */
vec3 studio(vec3 d){
  vec3 c = skyCol(vec3(d.x, abs(d.y) * .8 + uHz.x, d.z)) * (.30 + .52 * smoothstep(-.5, .7, d.y));
  float w = box(d, normalize(vec3(-.75, .45, .5)), vec3(0, 0, 1), vec2(.55, .20)) + box(d, normalize(vec3(.8, .35, .45)), vec3(0, 1, 0), vec2(.75, .16)) + box(d, normalize(vec3(.1, .9, -.4)), vec3(1, 0, 0), vec2(.8, .22)) * .8 + box(d, normalize(vec3(-.3, .15, -.95)), vec3(0, 1, 0), vec2(.8, .13)) + box(d, normalize(vec3(.75, .1, -.65)), vec3(0, 1, 0), vec2(.6, .10)) * .8;
  float k = box(d, normalize(vec3(-.95, .1, -.2)), vec3(0, 1, 0), vec2(.9, .24)) + box(d, normalize(vec3(.35, .05, .93)), vec3(0, 1, 0), vec2(.9, .18));
  return c * (1. - .62 * min(k, 1.)) + (uSunCol * .60 + uHor * .55 + uAmbT * .3) * w;
}
void main(){
  if (vW.y < uClipY) discard;
  vec3 v = normalize(cameraPosition - vW), n = normalize(cross(dFdx(vW), dFdy(vW))); if (dot(n, v) < 0.) n = -n;
  float tint = vT.x, gem = step(1.5, tint), f = pow(1. - max(dot(n, v), 0.), 3.);
  vec3 body = mix(mix(vec3(1., .91, .95), vec3(.83, .82, 1.), clamp(tint, 0., 1.)), mix(vec3(.60, .36, .95), vec3(.86, .60, 1.), fract(tint)), gem);
  vec3 r = reflect(-v, n), t1 = refract(-v, n, .66), t2 = refract(-v, n, .63);
  vec3 in1 = studio(t1); in1.b = studio(t2).b;                                /* a little fire: blue bends more */
  /* veils and frost near the foot, clear stone above */
  float ve = vn3(vP * 4.5 + t1 * 1.1) * .55 + vn3(vP * 13. + t1 * 2.) * .45, foot = smoothstep(2.1, .6, vP.y), milk = clamp(foot * .50 + smoothstep(.58, .82, ve) * (.08 + .5 * foot), 0., .85);
  float se = max(dot(-v, uBakeSun), 0.), nl = max(dot(n, uBakeSun), 0.);
  vec3 lit = uAmbT * .60 + uAmbS * .34 + uSunCol * (.16 + .62 * nl + .70 * pow(se, 3.));
  /* the far faces seen through the near one: cut bands of light and dark */
  vec3 cq = vP * .46 + t1 * 1.35; vec3 cp = abs(fract(vec3(dot(cq, vec3(.80, .22, .56)), dot(cq, vec3(-.62, .30, .72)), dot(cq, vec3(.36, .86, -.36)))) - .5); float cut = smoothstep(.15, .175, min(cp.x, cp.y)) * .62 + smoothstep(.28, .30, cp.z) * .34;
  vec3 inside = mix(in1 * body * (.42 + .95 * cut), body * lit * .80, milk);
  inside += body * uSunCol * (.20 * nl + .22 * pow(se, 2.)) + body * uLampCol * uLampOn * (.018 + .15 * smoothstep(1.9, .3, vP.y)) + body * uAmbT * uNight * .55;
  vec3 c = mix(inside, studio(r) * 1.35, clamp(.10 + .92 * f, 0., 1.));
  c += uSunCol * pow(max(dot(r, uBakeSun), 0.), 180.) * 6. + uSunCol * pow(max(dot(r, uBakeSun), 0.), 14.) * .34;
  c *= 1. + uHot * .15; float lu = dot(c, vec3(.3, .6, .1)); c = mix(c, vec3(lu) * .55, uDim);
  gl_FragColor = outa(c, vW, mix(mix(.50 + .45 * f + .35 * milk, 1., gem), 1., uBack));
}`,a0=`
varying vec3 vW, vN, vP; varying vec2 vT;
uniform vec3 uBakeSun; uniform float uLampOn, uDim, uGrow;
float hgt(vec2 p){ float t = uTime; return vn(p*3.1 + t*.35) * .5 + vn(p*6.7 - vec2(t*.42, t*.2)) * .3 + vn(p*15. + vec2(-t*.7, t*.5)) * .12; }
void main(){
  if (vW.y < uClipY) discard;
  vec3 v = normalize(cameraPosition - vW); vec2 p = vP.xz; float e = .035, h = hgt(p), k = floor(vT.y * 8. - 1. + .5);
  vec3 n = normalize(vec3((h - hgt(p + vec2(e, 0))) * 1.5, 1., (h - hgt(p + vec2(0, e))) * 1.5)); vec3 r = reflect(-v, n);
  float f = .04 + .96 * pow(1. - max(dot(n, v), 0.), 4.);
  vec3 tint = k < .5 ? vec3(.10, .55, .54) : k < 1.5 ? vec3(.34, .74, .69) : k < 2.5 ? vec3(.70, .86, .82) : vec3(.12, .34, .28); float a = k < .5 ? .42 : k < 1.5 ? .46 : k < 2.5 ? .90 : .55;
  vec3 lit = uAmbT * .8 + uSunCol * .5 + uLampCol * uLampOn * .10; vec3 c = tint * lit * (.9 + .25 * h);
  c = mix(c, skyCol(r), clamp(f * 1.5 + .05, 0., .9));
  vec3 hv = normalize(uBakeSun + v); c += uSunCol * pow(max(dot(n, hv), 0.), 420.) * 5.;
  float lu = dot(c, vec3(.3, .6, .1)); c = mix(c, vec3(lu) * .5, uDim);
  gl_FragColor = outa(c, vW, clamp(a + f, 0., 1.) * smoothstep(.45, .8, uGrow));
}`,au=`varying vec3 vW, vN, vP; varying vec2 vT;
void main(){ vec3 p = place(); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vP = p; vN = mat3(modelMatrix) * normal.xyz; vT = vec2(aGro.x * 4., aGro.y); gl_Position = projectionMatrix * viewMatrix * w; }`,o0=`uniform float uArea; varying float vH;
void main(){ vec4 w = modelMatrix * vec4(place(), 1.); vH = w.y + 2.3; vec3 q = w.xyz - uSunDir * (vH / max(uSunDir.y, .12)); gl_Position = vec4(q.x / uArea, -q.z / uArea, 0., 1.); }`,c0="varying float vH; uniform float uSoft; void main(){ if (vH < 0.) discard; gl_FragColor = vec4(clamp(vH / 8., 0., 1.), uSoft, 0., 1.); }",ro=(i,e)=>{let t=new Ke({vertexShader:Hs+n0+i.v,fragmentShader:jn+i.f,uniforms:{...Ze,...i.u},side:i.side??dn,transparent:!!i.transparent,depthWrite:i.depthWrite??!0});return t.defines=Object.fromEntries((e||[]).map(n=>[n,1])),t},ao=i=>new it(...i.userData.lo,i.userData.s);function li(i,e,t,n,s,r={}){return ro({v:i0,f:s0,side:n.includes("LEAF")||r.double?Jt:dn,u:{uQ:{value:ao(i)},uLS:{value:new N(...e)},uShade:{value:1},...t,...s?{uCol:{value:s.col},uLig:{value:s.lig}}:{},...r.u}},n)}var Hc=(i,e,t)=>ro({v:au,f:r0,side:t?Ut:dn,transparent:!t,u:{uQ:{value:ao(i)},uBack:{value:t?1:0},...e}},["RISE","CRYSTAL"]),ou=(i,e)=>ro({v:au,f:a0,transparent:!0,depthWrite:!1,u:{uQ:{value:ao(i)},...e}},[]);function cu(i,e,t,n,s=1){let r=ro({v:o0,f:c0,side:Jt,u:{uQ:{value:ao(i)},uArea:{value:n},uSoft:{value:s},uGrow:e.uGrow}},t);return r.blending=sa,r.blendEquation=ra,r.blendSrc=r.blendDst=aa,r.depthTest=r.depthWrite=!1,r.transparent=!0,r}var qc=["RISE"];function lu(i){let e=new Et,t=new nn,n=[],s=new Et;e.add(s);let r=()=>({uGrow:{value:0},uBakeSun:{value:new N(0,1,0)},uLampOn:{value:0},uHot:{value:0},uDim:{value:0}}),a=(l,h,f,u,m)=>{let v=new tt(h,cu(h,f,u,i,m));return v.frustumCulled=!1,v.matrixAutoUpdate=!1,v.userData.of=l,t.add(v),v},o=(l,h,f,u,m,v={})=>{let _=new tt(h,f);return _.frustumCulled=!1,_.renderOrder=v.order||0,l.add(_),v.shade!==!1&&a(_,h,u,m.filter(g=>g!=="LIVE"&&g!=="SPIN"),v.soft),_};qs.forEach((l,h)=>{let f=new Et;f.rotation.y=h*Ai,e.add(f),f.visible=!1,n.push({name:l,i:h,g:f,d:r(),out:new N(Math.sin(h*Ai),0,Math.cos(h*Ai)),slide:0,lift:0,ready:!1,info:null})});let c={g:new Et,d:r()};return e.add(c.g),{root:e,flats:t,slices:n,plaza:c,live:s,put:o,dials:r,addSlice(l,h,f){let u=n.find(g=>g.name===l),{geo:m,info:v,light:_}=h;return u.info=v,u.part=h,u.d.uBakeSun.value.copy(Qt(v.sun)).applyAxisAngle(new N(0,1,0),u.i*Ai),u.ground=o(u.g,m.ground,li(m.ground,_,u.d,["GROUND"],f),u.d,["GROUND"]),o(u.g,m.props,li(m.props,_,u.d,qc),u.d,qc),m.leaves&&o(u.g,m.leaves,li(m.leaves,_,u.d,["RISE","LEAF"]),u.d,qc),m.crystals&&(o(u.g,m.crystals,Hc(m.crystals,u.d,!0),u.d,["RISE","CRYSTAL"],{order:4,soft:.5}),o(u.g,m.crystals,Hc(m.crystals,u.d,!1),u.d,[],{order:5,shade:!1})),m.water&&o(u.g,m.water,ou(m.water,u.d),u.d,[],{order:3,shade:!1}),u.ready=!0,u.g.visible=!0,u},addPlaza(l){c.d.uBakeSun.value.set(-.74,.45,.5).normalize(),o(c.g,l.geo.props,li(l.geo.props,l.light,c.d,["MATT"]),c.d,[]),c.ready=!0},place(){n.forEach(l=>{l.g.position.copy(l.out).multiplyScalar(l.slide),l.g.position.y=l.lift}),e.updateMatrixWorld(!0),t.children.forEach(l=>{let h=l.userData.of;l.matrixWorld.copy(h.matrixWorld);let f=h.visible;for(h=h.parent;h&&f;h=h.parent)f=h.visible;l.visible=f}),t.matrixWorldAutoUpdate=!1}}}function hi(){let i=new gt;return i.setAttribute("position",new Je(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),i}function hu(){let i={uIPV:{value:new rt},uMoon:{value:0}},e=new tt(hi(),new Ke({uniforms:{...Ze,...i},depthTest:!1,depthWrite:!1,vertexShader:"varying vec4 vF; uniform mat4 uIPV; void main(){ gl_Position = vec4(position.xy, 1., 1.); vF = uIPV * vec4(position.xy, 1., 1.); }",fragmentShader:jn+`varying vec4 vF; uniform float uMoon;
    void main(){
      vec3 d = normalize(vF.xyz / vF.w - cameraPosition); vec3 c = skyPaint(d); float h = (d.y - uHz.x) / uHz.z;
      /* thin high cloud, lit from below at sunrise and sunset */
      vec2 q = d.xz / (max(h, 0.) * .5 + .16) * vec2(1.1, 2.6); float cl = smoothstep(.46, .86, fbm(q + uTime * .004) * .75 + fbm(q * 3.1 + 5.) * .35) * smoothstep(.02, .34, h) * smoothstep(1.9, .7, h);
      c = mix(c, mix(uPHor, vec3(1.), .30), cl * .50 * (1. - uNight * .86));
      if (uNight > .01) {
        vec3 sd = d * 190.; vec3 id = floor(sd), rn = h33(id); float s = smoothstep(.17, .0, length(fract(sd) - .25 - rn * .5)) * step(.972, rn.x);
        c += vec3(.8, .9, 1.) * s * (.5 + .5 * sin(uTime * (1. + rn.y * 3.) + rn.z * 40.)) * uNight * smoothstep(.12, .6, h) * .9;
      }
      if (uMoon > .01) {
        vec3 md = normalize(vec3(uSunDir.x, uSunDir.y, uSunDir.z)); float a = acos(clamp(dot(d, md), -1., 1.)); float disc = smoothstep(.0225, .0212, a);
        c = mix(c, vec3(.93, .96, 1.) * (.80 + .25 * fbm(d.xy * 90.)), disc * uMoon) + vec3(.5, .7, .95) * (.10 * exp(-a * 9.) + .22 * exp(-a * 42.)) * uMoon;
      }
      gl_FragColor = vec4(post(c), 1.);
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e.userData.follow=t=>{i.uIPV.value.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert()},e.userData.u=i,e}function uu(){let i=document.createElement("canvas"),e=i.getContext("2d"),t=new ws(i);t.colorSpace=on,t.generateMipmaps=!1,t.minFilter=t.magFilter=St,t.flipY=!0;let n=[0,1,2].map(()=>new We(9,10)),s={uT:{value:t},uRow:{value:n},uShow:{value:0},uShift:{value:0},uInk:{value:null},uFoot:{value:null},uFade:{value:1}},r=new tt(hi(),new Ke({uniforms:{...Ze,...s},depthTest:!1,depthWrite:!1,transparent:!0,vertexShader:"varying vec2 vQ; void main(){ gl_Position = vec4(position.xy, 0., 1.); vQ = position.xy * .5 + .5; }",fragmentShader:jn+`varying vec2 vQ; uniform sampler2D uT; uniform float uShow, uShift, uFade; uniform vec3 uInk, uFoot; uniform vec2 uRow[3];
    void main(){
      vec2 q = vQ + vec2(0., uShift); if (q.y < 0. || q.y > 1.) discard; vec4 t = texture2D(uT, q); float a = t.a; if (a < .004) discard;
      /* the letters come up like sunrise: light sweeps through them from below, left to right */
      float s = smoothstep(0., .35, uShow * 1.45 - (t.r * .55 + .12 * vn(vQ * vec2(9., 5.))) - .02);
      float up = 1.; for (int i = 0; i < 3; i++) if (q.y > uRow[i].x - .34 * (uRow[i].y - uRow[i].x) && q.y < uRow[i].y + .09 * (uRow[i].y - uRow[i].x)) up = (q.y - uRow[i].x) / (uRow[i].y - uRow[i].x);
      vec3 c = mix(uFoot, uInk, smoothstep(-.1, 1., up)); float edge = s * (1. - s) * 4.; c = mix(c, uPGlow, edge * .7);
      gl_FragColor = vec4(post(c), a * s * uFade);
    }`}));return r.frustumCulled=!1,r.renderOrder=-4,r.visible=!1,r.userData.draw=(a,o,c,l,h,f)=>{i.width=Math.round(a*c),i.height=Math.round(o*c),e.setTransform(c,0,0,c,0,0),e.clearRect(0,0,a,o);let u=Math.min(...h.map(_=>_.x)),m=Math.max(...h.map(_=>_.x))+1;e.font=l,e.textBaseline="alphabetic",e.textAlign="left";let v=e.createLinearGradient(u,0,m,0);v.addColorStop(0,"rgb(0,0,0)"),v.addColorStop(1,"rgb(255,0,0)"),e.fillStyle=v,h.forEach(_=>e.fillText(_.ch,_.x,_.y)),n.forEach((_,g)=>f[g]?_.set(1-f[g].y/o,1-(f[g].y-f[g].cap)/o):_.set(9,10)),t.dispose(),t.needsUpdate=!0},r.userData.u=s,r}var du=new ji(-1,1,1,-1,0,1),l0=hi();function fu(i,e,t){let n=new nn,s=new tt(l0,e);s.frustumCulled=!1,n.add(s);let r=i.getRenderTarget();i.setRenderTarget(t),i.render(n,du),i.setRenderTarget(r)}function h0(i,e){let t=new Nt(e,e,{type:zt,depthBuffer:!1,generateMipmaps:!0,minFilter:pn,magFilter:St,wrapS:bi,wrapT:bi,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy())}),n=new Ke({depthTest:!1,blending:Mn,uniforms:{uS:{value:e}},vertexShader:"varying vec2 q; void main(){ q = position.xy*.5+.5; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 q; uniform float uS;
    float h(vec2 p){ vec3 a = fract(vec3(p.xyx)*.1031); a += dot(a, a.yzx+33.33); return fract((a.x+a.y)*a.z); }
    vec2 h2(vec2 p){ return vec2(h(p), h(p+17.3)); }
    float n(vec2 p, float P){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h(mod(i,P)),h(mod(i+vec2(1,0),P)),f.x),mix(h(mod(i+vec2(0,1),P)),h(mod(i+vec2(1,1),P)),f.x),f.y); }
    float fb(vec2 p, float P){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*n(p,P); p*=2.; P*=2.; a*=.5; } return s; }
    vec2 cell(vec2 x, float P){ vec2 i=floor(x),f=fract(x),mr,mg; float md=8.;
      for(int a=-1;a<=1;a++)for(int b=-1;b<=1;b++){ vec2 g=vec2(b,a),r=g+h2(mod(i+g,P))*.92+.04-f; float d=dot(r,r); if(d<md){md=d;mr=r;mg=g;} }
      md=8.; float id=h(mod(i+mg,P)+3.1);
      for(int a=-2;a<=2;a++)for(int b=-2;b<=2;b++){ vec2 g=mg+vec2(b,a),r=g+h2(mod(i+g,P))*.92+.04-f; if(dot(mr-r,mr-r)>1e-5) md=min(md,dot(.5*(mr+r),normalize(r-mr))); }
      return vec2(md,id); }
    float ht(vec2 u, out float R){ float P=11.; vec2 x=u*P; vec2 w=(vec2(fb(x*1.0,P),fb(x*1.0+5.,P))-.5); vec2 c=cell(x+w*.85,P);
      float e=c.x, broken=n(x*2.,P*2.), wide=.035+.075*fb(x*3.,P*3.); float ridge=exp(-pow(e/wide,1.4))*(.35+.9*broken);
      vec2 c2=cell(x*2.6+w*1.4,floor(P*2.6+.5)); /* not used where it would not tile */
      float crumb=fb(x*14.,P*14.), dome=smoothstep(.0,.45,e)*.10*(.4+c.y); float fine=n(x*46.,P*46.);
      R=clamp(ridge,0.,1.); return ridge*(.7+.6*crumb)+dome+crumb*.12+fine*.035; }
    void main(){ float r,x; float e=1./uS*1.5; float a=ht(q,r), b=ht(q+vec2(e,0),x), c=ht(q+vec2(0,e),x); float s=uS/1024.;
      gl_FragColor=vec4(r,clamp((a-b)*2.6*s+.5,0.,1.),clamp((a-c)*2.6*s+.5,0.,1.),clamp(a*.75,0.,1.)); }`});return fu(i,n,t),n.dispose(),t.texture}function pu(i,e){let n=h0(i,e.crust),s=e.shade,r=new Nt(s,s,{type:zt,depthBuffer:!1}),a=new Nt(s,s,{type:zt,depthBuffer:!1}),o=new Nt(8,8,{type:an,generateMipmaps:!0,minFilter:pn}),c=new rt,l=Array.from({length:5},()=>new it(0,0,1,1)),h={uSalt:{value:n},uShadeT:{value:a.texture},uRefl:{value:o.texture},uReflM:{value:c},uReflOn:{value:0},uArea:{value:27},uWet:{value:.8},uTile:{value:9},uTint:{value:new N(1,1,1)},uRise:{value:1}},f=new tt(new Sn(900,900).rotateX(-Math.PI/2),new Ke({uniforms:{...Ze,...h},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:jn+`varying vec3 vW; uniform sampler2D uSalt, uShadeT, uRefl; uniform mat4 uReflM; uniform float uReflOn, uArea, uWet, uTile, uRise; uniform vec3 uTint;
    void main(){
      vec3 V = cameraPosition - vW; float dist = length(V); V /= dist; vec3 d = -V; vec2 p = vW.xz;
      vec4 a = texture2D(uSalt, p / uTile), b = texture2D(uSalt, mat2(.8, -.6, .6, .8) * p / uTile * .29 + .37);
      float ridge = clamp(a.r + b.r * .5, 0., 1.); vec2 nn = (a.gb - .5) * 2. + mat2(.8, .6, -.6, .8) * (b.gb - .5) * 1.1;
      float far = smoothstep(30., 110., dist); nn *= 1. - far * .7;
      /* shallow water lies on the salt in patches, deepest round the island */
      float ring = smoothstep(22., 11., length(p)), lw = fbm(p * .085 + 2.7); float wet = uWet * smoothstep(.40, .62, lw + ring * .14) * (1. - .55 * smoothstep(.35, .9, ridge));
      vec4 g = texture2D(uShadeT, vec2(p.x, -p.y) / (2. * uArea) + .5); float inA = step(max(abs(p.x), abs(p.y)), uArea * .985); float vis = mix(1., g.r, inA), ao = mix(1., g.g, inA);
      vec3 n = normalize(vec3(nn.x * mix(.34, .06, wet), 1., nn.y * mix(.34, .06, wet)));
      float nl = max(dot(n, uSunDir), 0.) / max(uSunDir.y, .2) * .55;
      vec3 alb = mix(vec3(.84, .855, .865), vec3(.95, .95, .945), smoothstep(.05, .85, a.a * .6 + ridge * .5)) * uTint; alb = mix(alb, alb * vec3(.70, .785, .815), wet);
      vec3 c = alb * (uAmbT * ao + uSunCol * nl * vis) * 1.34;
      vec3 r = reflect(d, normalize(vec3(nn.x * .035, 1., nn.y * .035))); r.y = abs(r.y); vec3 rc = skyCol(vec3(r.x, r.y + uHz.x * .6, r.z));
      if (uReflOn > .01) {
        vec4 rq = uReflM * vec4(vW, 1.); vec2 ru = rq.xy / rq.w + nn * .006; float lod = mix(3.2, .6, wet) + smoothstep(13., 24., length(p)) * 1.6;
        vec4 t = textureLod(uRefl, ru, lod) * .5 + textureLod(uRefl, ru + vec2(0., .006), lod + .8) * .25 + textureLod(uRefl, ru - vec2(0., .006), lod + .8) * .25;
        rc = mix(rc, t.rgb / max(t.a, .001), clamp(t.a, 0., 1.) * uReflOn);
      }
      float nv = max(V.y, 0.), F = pow(1. - nv, 3.2); F = mix(.05 + .20 * F, min(.20 + 1.05 * F, .92), wet);
      c = mix(c, rc, F * (.55 + .45 * ao));
      /* salt glitter towards the sun */
      vec3 hv = normalize(uSunDir + V); vec2 gc = floor(p * 26.); vec3 rn = h33(vec3(gc, 3.)) * 2. - 1.; float gl = smoothstep(.990, 1., dot(normalize(vec3(rn.x * .5, 1.2, rn.z * .5)), hv)) * step(.86, h12(gc + 9.)) * vis * smoothstep(75., 25., dist);
      c += uSunCol * gl * (.8 - .5 * wet);
      float air = smoothstep(uHz.x - uHz.y, uHz.x + .004, d.y);
      gl_FragColor = vec4(post(mix(film(c), skyPaint(d), air)), 1.);
    }`}));f.position.y=Ti,f.frustumCulled=!1,f.renderOrder=-6;let u=new Ke({depthTest:!1,blending:Mn,uniforms:{uA:{value:r.texture},uS:{value:l},uArea:{value:27},uSz:{value:s},uRise:h.uRise},vertexShader:"varying vec2 q; void main(){ q = position.xy*.5+.5; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 q; uniform sampler2D uA; uniform vec4 uS[5]; uniform float uArea, uSz, uRise;
    float h(vec2 p){ vec3 a = fract(vec3(p.xyx)*.1031); a += dot(a, a.yzx+33.33); return fract((a.x+a.y)*a.z); }
    void main(){
      float H = 0., w = 0., v = 0., t = 0., an = h(gl_FragCoord.xy) * 6.283;
      for (int i = 0; i < 12; i++) { float f = float(i), r = sqrt((f+.5)/12.) * .036; vec2 o = vec2(cos(f*2.4+an), sin(f*2.4+an)) * r; vec4 s = texture2D(uA, q + o); H += s.r * s.g; w += s.g; }
      float hh = w > 0. ? H / w : 0., rad = .0014 + hh * .030;
      for (int i = 0; i < 28; i++) { float f = float(i), r = sqrt((f+.5)/28.) * rad; vec2 o = vec2(cos(f*2.4+an*.5), sin(f*2.4+an*.5)) * r; t += texture2D(uA, q + o).g; } v = 1. - t / 28.;
      vec2 p = vec2(q.x - .5, .5 - q.y) * 2. * uArea; float ao = 1.;
      for (int i = 0; i < 5; i++) { float a = float(i) * 1.2566371, c = cos(a), s = sin(a); vec2 l = vec2(c*p.x - s*p.y, s*p.x + c*p.y); l.y -= uS[i].x;
        float an2 = clamp(atan(l.x, l.y), -.6283, .6283), rr = clamp(length(l), 2.75, 10.); float dd = length(l - rr * vec2(sin(an2), cos(an2))) + uS[i].y * 1.2; ao *= 1. - .78 * uS[i].z * exp(-dd * .85); }
      float dc = max(0., length(p) - 2.7); ao *= 1. - .5 * uRise * exp(-dc * 1.3);
      gl_FragColor = vec4(v, ao, 0., 1.);
    }`}),m=new yt,v=new N(0,1,0),_=new N(0,Ti,0),g=new N,p=new N,S=new N,P=new tn,T=new it,R=new it;function w(d){let y=d.getWorldPosition(new N);g.subVectors(_,y).reflect(v).negate().add(_),p.set(0,0,-1).transformDirection(d.matrixWorld).add(y);let L=_.clone().sub(p).reflect(v).negate().add(_);m.position.copy(g),S.set(0,1,0).transformDirection(d.matrixWorld).reflect(v),m.up.copy(S),m.lookAt(L),m.updateMatrixWorld(),m.projectionMatrix.copy(d.projectionMatrix),m.far=d.far,m.projectionMatrix.elements[8]=-d.projectionMatrix.elements[8],m.projectionMatrixInverse.copy(m.projectionMatrix).invert(),c.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse)}return{mesh:f,u:h,slides:l,refl:o,mc:m,AREA:27,rtA:r,resize(d,y){o.setSize(Math.max(8,Math.round(d)),Math.max(8,Math.round(y)))},shade(d){let y=i.getRenderTarget();i.setRenderTarget(r),i.setClearColor(0,0),i.clear(),i.render(d,du),i.setRenderTarget(y),fu(i,u,a)},reflect(d,y,L,M){w(y);let E=i.getRenderTarget();L(),Ze.uLinear.value=1,Ze.uClipY.value=Ti,i.setRenderTarget(o),i.setClearColor(0,0),i.clear(),i.render(d,m),i.setRenderTarget(E),Ze.uLinear.value=0,Ze.uClipY.value=-99,M()}}}function oo(i,e,t,n,s,r=ai){let a=new gt;a.setAttribute("position",new Je(new Float32Array(i*3),3));for(let c in e)a.setAttribute(c,new Je(new Float32Array(e[c]),e[c].length/i));let o=new yn(a,new Ke({uniforms:{...Ze,...s},transparent:!0,depthWrite:!1,blending:r,vertexShader:Hs+t,fragmentShader:jn+n}));return o.frustumCulled=!1,o}var co="float px(float s, vec4 mv){ return s * uPx * projectionMatrix[1][1] / -mv.z; }";function u0(i,e){let t=i.lamps.length,n=i.lamps.flatMap(r=>{let a=Qt(r);return[a.x,a.y,a.z,r[3]]}),s=oo(t,{aP:n},`attribute vec4 aP; varying float vI; uniform float uLampOn; ${co}
    void main(){ vec4 mv = viewMatrix * modelMatrix * vec4(aP.xyz, 1.); vI = uLampOn * min(1., aP.w / 4.); gl_Position = projectionMatrix * mv; gl_PointSize = px(.62 + .10 * aP.w, mv) * (.96 + .04 * sin(uTime * 3. + aP.x * 9.)); }`,"varying float vI; void main(){ if (uClipY > -50.) discard; float r = length(gl_PointCoord - .5) * 2.; float g = pow(max(0., 1. - r), 3.) * .55 + pow(max(0., 1. - r * 3.2), 2.) * 1.1; gl_FragColor = vec4(finish(uLampCol * .42) * g * vI, 1.); }",{uLampOn:e.uLampOn});return s.renderOrder=8,s}function d0(i,e){let t=i.tips||[],n=t.length,s=wi(5),r=t.flatMap(o=>{let c=Qt(o);return[c.x,c.y,c.z,s()]}),a=oo(n,{aP:r},`attribute vec4 aP; varying float vI; uniform float uGrow; ${co}
    void main(){ vec4 mv = viewMatrix * modelMatrix * vec4(aP.xyz, 1.); float k = pow(max(0., sin(uTime * (.45 + aP.w * .5) + aP.w * 40.)), 14.); vI = k * smoothstep(.9, 1., uGrow); gl_Position = projectionMatrix * mv; gl_PointSize = px(.9, mv) * (.35 + .65 * k); }`,"varying float vI; void main(){ if (uClipY > -50.) discard; vec2 q = abs(gl_PointCoord - .5) * 2.; float s = max(0., 1. - q.x * 1.02) * exp(-q.y * 34.) + max(0., 1. - q.y * 1.02) * exp(-q.x * 34.) + exp(-dot(q, q) * 60.); gl_FragColor = vec4(mix(uSunCol, vec3(1.6), .5) * s * vI * .8, 1.); }",{uGrow:e.uGrow});return a.renderOrder=8,a}function f0(i,e){let n=wi(9),s=oo(26,{aS:Array.from({length:26},(r,a)=>[a/26,n(),n()]).flat()},`attribute vec3 aS; varying float vI, vR; uniform vec3 uAt; uniform float uGrow; ${co}
    void main(){ float t = fract(aS.x + uTime * .045); vec3 p = uAt + vec3(t * t * 1.5 + (aS.y - .5) * .5 * t, t * 2.1, -t * .5 + (aS.z - .5) * .5 * t); vec4 mv = viewMatrix * modelMatrix * vec4(p, 1.); vI = smoothstep(0., .1, t) * pow(1. - t, 1.6) * smoothstep(.95, 1., uGrow); vR = aS.y * 9.; gl_Position = projectionMatrix * mv; gl_PointSize = px(.22 + t * 1.25, mv); }`,"varying float vI, vR; void main(){ if (uClipY > -50.) discard; vec2 q = gl_PointCoord - .5; float r = length(q) * 2.; float a = smoothstep(1., .1, r) * (.55 + .45 * vn(q * 5. + vR)); vec3 c = uAmbT * .85 + uSunCol * .32 + uLampCol * .02; gl_FragColor = vec4(finish(c), a * vI * .30); }",{uAt:{value:Qt(i)},uGrow:e.uGrow},wn);return s.renderOrder=7,s}function p0(i,e,t){let n=t?420:900,s=wi(3),r=[];for(let o=0;o<n;o++)r.push(s(),s(),s(),o<n*.55?0:1);let a=oo(n,{aS:r},`attribute vec4 aS; varying float vI; uniform vec3 uA, uB; uniform float uGrow; ${co}
    void main(){ float t = fract(aS.x + uTime * (aS.w < .5 ? 1.15 : .16 + .1 * aS.y)); vec3 p;
      if (aS.w < .5) { p = mix(uA, uB, t * t); p.xz += (aS.yz - .5) * mix(.05, .10, t); vI = 1.; }
      else { float g = aS.y * 6.283; float q = t * (.5 + 1.4 * aS.z); p = uB + vec3(cos(g) * q, -.02 - q * .70 + .015, sin(g) * q); vI = smoothstep(0., .08, t) * smoothstep(1., .5, t) * .8; }
      vec4 mv = viewMatrix * modelMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = max(1.2, px(aS.w < .5 ? .030 : .022, mv)); vI *= smoothstep(.97, 1., uGrow); }`,"varying float vI; void main(){ if (uClipY > -50.) discard; float r = length(gl_PointCoord - .5) * 2.; vec3 c = vec3(.95, .92, .85) * (uAmbT * .8 + uSunCol * .72 + uLampCol * .05); gl_FragColor = vec4(finish(c), smoothstep(1., .5, r) * vI * .85); }",{uA:{value:Qt(i.stream)},uB:{value:Qt([i.peak[0],i.peak[1],i.peak[2]-.02])},uGrow:e.uGrow},wn);return a.renderOrder=6,a}function mu(i,e){let t=new tt(new Sn(e,i).rotateX(-Math.PI/2),new Ke({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{uClipY:Ze.uClipY},vertexShader:"varying vec2 q; void main(){ q = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 q; uniform float uClipY; void main(){ if (uClipY > -50.) discard; vec2 a = abs(q); float d = length(max(a - vec2(.55, .45), 0.)) / .5; gl_FragColor = vec4(.03, .035, .05, smoothstep(1., 0., d) * .55); }"}));return t.renderOrder=1,t.position.y=.012,t.frustumCulled=!1,t}function gu(i,e,t){let n=e.geo,s=e.light,r=[],a=(M,E,C=["LIVE"],I)=>new tt(E,li(E,s,M.d,C,null,I)),o=(M,E,C=M.g)=>(E.frustumCulled=!1,C.add(E),E);function c(M,E){let C=M.info.road.map(Qt);E.flip&&C.reverse();let I=new Es(C,!1,"centripetal"),U=I.getLength()*(E.to-E.from),k=new Et,q=a(M,n.truck),B=a(M,n.truck_empty);[q,B].forEach(ee=>o(M,ee,k)),k.add(mu(.52,1.35)),k.scale.setScalar(E.scale||1),M.g.add(k);let j=U/(E.speed||.52),W=2.2,K=2.4,re=(j+W+K)*2,ae=new N,ge=new N,O=new Kt,Z=null;r.push({s:M,step(ee,oe){let se=Mt((M.d.uGrow.value-.92)/.08);if(k.visible=se>0,!se)return;let Me=(ee+E.phase*re)%re,Ce=Me>re/2;Ce&&(Me-=re/2);let ye=cn.inOut(Mt((Me-W-K)/j))*.35+Mt((Me-W-K)/j)*.65,Ge=Ce?1-ye:ye,nt=jt(E.from,E.to,Ge);I.getPointAt(nt,ae),I.getTangentAt(nt,ge),Ce&&ge.negate();let le=Math.atan2(-ge.z,ge.x),Oe=Math.hypot(ge.x,ge.z),Le=Math.atan2(ge.y,Oe);if(Me<W){let Ve=cn.inOut(Me/W);Z=le+Math.PI*(1-Ve)*(E.side||1)}else Z=le;q.visible=!Ce&&Me>W+K*.6,B.visible=!q.visible,k.position.set(ae.x,ae.y+.004+Math.sin(ee*23)*.0016,ae.z),O.rotation.set(0,Z,Le,"YXZ"),k.quaternion.copy(O.quaternion),k.scale.setScalar((E.scale||1)*cn.out(se))}})}function l(M){let E=new Et,C=Qt(M.info.dig);E.position.copy(C),M.g.add(E),E.add(mu(.5,.8));let I=o(M,a(M,n.ex_base),E),U=o(M,a(M,n.ex_house),E),k=o(M,a(M,n.ex_boom),U),q=o(M,a(M,n.ex_stick),k),B=o(M,a(M,n.ex_bucket),q);I.rotation.y=.7,k.position.set(.13,.3,.02),q.position.set(.615,.305,0),B.position.set(.008,-.415,0);let j=[[0,.75,-.12,.55,.5],[1.5,.75,-.62,.75,.7],[2.8,.75,-.55,-.35,-.5],[3.9,.75,.05,-.3,-.95],[5.8,-2.3,.18,.05,-.95],[6.9,-2.3,.08,.45,.75],[8,-2.3,.12,.5,.6],[10,.75,-.12,.55,.5]];r.push({s:M,step(W){let K=Mt((M.d.uGrow.value-.9)/.1);E.visible=K>0,E.scale.setScalar(1.12*cn.out(K));let re=W%10,ae=0;for(;ae<j.length-2&&j[ae+1][0]<=re;)ae++;let ge=j[ae],O=j[ae+1],Z=cn.inOut(Mt((re-ge[0])/(O[0]-ge[0]))),ee=[1,2,3,4].map(oe=>jt(ge[oe],O[oe],Z));U.rotation.y=ee[0],k.rotation.z=ee[1],q.rotation.z=ee[2],B.rotation.z=ee[3]}})}function h(M){M.info.mills.forEach((E,C)=>{let I=o(M,a(M,n.drum,["LIVE","SPIN"])),U=Qt(E);I.position.copy(U),i.put&&r.push({s:M,step(k){let q=Mt((M.d.uGrow.value-.45-C*.05)/.3);I.position.y=U.y-(1-cn.out(q))*1.7,I.rotation.x=k*(C%2?-.55:.62)+C,I.visible=q>.02}})})}function f(M){let E=o(M,a(M,n.rake)),C=Qt(M.info.rake);r.push({s:M,step(I){let U=Mt((M.d.uGrow.value-.6)/.3);E.visible=U>.02,E.position.set(C.x,C.y-(1-cn.out(U))*.8,C.z),E.rotation.y=I*.16}})}let u=new Et,m={uGrow:{value:1},uBakeSun:Ze.uSunDir,uLampOn:{value:0},uHot:{value:0},uDim:{value:0}},v=new Kt,_=wi(11);function g(M,E,C){let I=new Ss(M,li(M,s,m,C?["LIVE","FLY"]:["LIVE"],null,{double:C}),E.length);return I.frustumCulled=!1,I.userData.list=E,u.add(I),I}let p=(M,E,C,I)=>Array.from({length:C},()=>({x:M+(_()+_()-1)*I,z:E+(_()+_()-1)*I*.7,r:_()*io,s:1.75+_()*.5,p:_()})),S=[[12.6,9.2,9,2.2],[-15.2,6.4,7,2],[16.8,-2.4,6,2],[-13.4,-9.6,7,2.2]].flatMap(M=>p(...M)),P=g(n.bird_up,S.filter((M,E)=>E%5!==1&&E%5!==3)),T=g(n.bird_low,S.filter((M,E)=>E%5===1||E%5===3));[P,T].forEach(M=>{M.userData.list.forEach((E,C)=>{v.position.set(E.x,Ti,E.z),v.rotation.set(0,E.r,0),v.scale.setScalar(E.s),v.updateMatrix(),M.setMatrixAt(C,v.matrix)}),M.instanceMatrix.needsUpdate=!0});let R=t?9:15,w=g(n.bird_fly,Array.from({length:R},(M,E)=>{let C=Math.ceil(E/2),I=E%2?1:-1;return{back:C*1.25+_()*.3,side:I*C*.95+(_()-.5)*.3,h:(_()-.5)*.35,p:_()}}),!0),d=1;function y(M){let C=(M*2.05+34)%92,I=En(0,6,C)*En(92,84,C)*d;w.visible=I>.01,w.visible&&(w.userData.list.forEach((U,k)=>{let q=C-46-U.back,B=q,j=-25-U.side*.9+q*q*.0042,W=2.7+U.h+Math.sin(q*.11+k)*.22+Math.sin(C*.05)*.7+q*.02;v.position.set(B,W,j),v.rotation.order="YXZ",v.rotation.set(.06,-Math.atan(q*.0084),.03),v.scale.setScalar(1.55*I),v.updateMatrix(),w.setMatrixAt(k,v.matrix)}),w.instanceMatrix.needsUpdate=!0)}let L=M=>i.slices.find(E=>E.name===M);return{birds:u,things:r,flock(M){d=En(.5,.8,Math.cos(M*Math.PI/180))},wake(M){let E=L(M),C=I=>E.g.add(I);M==="silica"&&(l(E),c(E,{from:.1,to:.93,phase:.1,side:1}),C(p0(E.info,E.d,t))),M==="kaolin"&&(f(E),c(E,{from:.1,to:.9,phase:.55,flip:!0})),M==="minerals"&&(c(E,{from:.1,to:.92,phase:.3,flip:!0,side:-1}),C(d0(E.info,E.d))),M==="processors"&&(h(E),c(E,{from:.08,to:.94,phase:.15}),C(f0(E.info.stack,E.d))),M==="farm"&&c(E,{from:.08,to:.92,phase:.7,scale:.86,speed:.4}),C(u0(E.info,E.d))},step(M,E){for(let C of r)C.s.ready&&C.s.g.visible&&C.step(M,E);y(M)}}}var vu="l1COMvhKxDTNTMQ0oU7ENM1M+DaQTvg2zUwsOYFOLDkmS2A7zUxgO3NOYDsaUGA7rEuUPUhNlD3kTpQ9RE3IP9ROyD9kUMg/affIP/n4yD8wTP5Bt03+QT1P/kHDUP5B5/n+QaZMMkQjTjJEoE8yRB1RMkTJ+jJEp0xmRhpOZkaMT2ZG/lBmRnBSZkYa/WZGFU2aSH9OmkjpT5pIU1GaSL1SmkgnVJpIdvyaSOD9mkgbTM5Kfk3OSuBOzkpCUM5KpFHOSgdTzkppVM5Ky1XOSi1XzkrvTAJNTE4CTalPAk0FUQJNYlICTb5TAk0bVQJNd1YCTVVNOE+qTjhPAFA4T1VROE+qUjhPAFQ4T1VVOE8AWDhPVVk4T6rqOE8dTmxRbU9sUb1QbFENUmxRXVNsUa1UbFH9VWxRTVdsUZ1YbFHtWWxRputsUS9NoFN5TqBTwk+gUwtRoFNVUqBTnlOgU+dUoFMxVqBTelegU8NYoFMNWqBTauugU7PsoFPwTdRVNU/UVXlQ1FW+UdRVAlPUVUdU1FWLVdRV0FbUVRRY1FVYWdRVnVrUVeFb1FUW69RVWuzUVWxNCFisTghY7E8IWCtRCFhrUghYq1MIWOpUCFgqVghYalcIWKlYCFjpWQhYKVsIWGlcCFjE6ghYBOwIWCdOPFpiTzxanVA8WthRPFoTUzxaTlQ8WopVPFrFVjxaAFg8WjtZPFp2WjxasVs8WuxcPFqw6zxaBU5yXD1Pclx1UHJcrVFyXOVSclwdVHJcVVVyXI1WclzFV3Jc/VhyXDVaclxtW3JcpVxyXN5dclxG63JcuU6mXuxPpl4gUaZeVFKmXodTpl67VKZe71WmXiNXpl5WWKZeilmmXr5apl7xW6ZeJV2mXllepl6MX6Ze9+qmXpZO2mDHT9pg91DaYChS2mBZU9pgilTaYLtV2mDrVtpgHFjaYE1Z2mB+Wtpgr1vaYN9c2mAQXtpgQV/aYHJg2mCjYdpg1GLaYHj22mBETw5jcFAOY51RDmPKUg5j9lMOYyNVDmNQVg5jfFcOY6lYDmPVWQ5jAlsOYy9cDmNbXQ5jiF4OY7RfDmPhYA5jDmIOYzpjDmPX9A5jIE9CZUpQQmV0UUJlnlJCZchTQmXyVEJlHFZCZUVXQmVvWEJlmVlCZcNaQmXtW0JlF11CZUFeQmVrX0JllWBCZb5hQmXoYkJl1k12Z/1OdmclUHZnTFF2Z3NSdmeaU3ZnwVR2Z+lVdmcQV3ZnN1h2Z15ZdmeFWnZnrVt2Z9Rcdmf7XXZnIl92Z0lgdmdxYXZnmGJ2Z79jdmdtS6ppkkyqabdNqmnbTqppAFCqaSRRqmlJUqppbVOqaZJUqmm3Vapp21aqaQBYqmkkWappSVqqaW1bqmmSXKpptl2qadteqmkAYKppJGGqaUliqmltY6pp2vaqaYZK4GupS+BrzUzga/BN4GsTT+BrNlDga1pR4Gt9UuBroFPga8NU4GvnVeBrClfgay1Y4GtQWeBrdFrga5db4Gu6XOBr3l3gawFf4GskYOBrR2Hga2ti4GuOY+BrbkoUbo9LFG6wTBRu0E0UbvFOFG4SUBRuMlEUblNSFG50UxRulVQUbrVVFG7WVhRu91cUbhdZFG44WhRuWVsUbnlcFG6aXRRuu14UbtxfFG78YBRuHWIUbj5jFG5eZBRui0lIcKpKSHDKS0hw6UxIcAlOSHAoT0hwSFBIcGdRSHCGUkhwplNIcMVUSHDlVUhwBFdIcCRYSHBDWUhwYlpIcIJbSHChXEhwwV1IcOBeSHAAYEhwH2FIcD5iSHBeY0hwfWRIcJ1lSHCqSHxyyEl8cuZKfHIETHxyIk18ckFOfHJfT3xyfVB8cptRfHK5Unxy11N8cvZUfHIUVnxyMld8clBYfHJuWXxyjVp8cqtbfHLJXHxy5118cgVffHIjYHxyQmF8cmBifHJ+Y3xynGR8crplfHLKR7B050iwdARKsHQhS7B0PkywdFtNsHR4TrB0lU+wdLJQsHTPUbB07FKwdAlUsHQmVbB0QlawdF9XsHR8WLB0mVmwdLZasHTTW7B08FywdA1esHQqX7B0R2CwdGRhsHSBYrB0nmOwdLtksHTYZbB09GawdPjwsHTtRuR2CUjkdiRJ5HZASuR2XEvkdndM5HaTTeR2r07kdspP5HbmUOR2AlLkdh5T5HY5VOR2VVXkdnFW5HaMV+R2qFjkdsRZ5HbgWuR2+1vkdhdd5HYzXuR2Tl/kdmpg5HaGYeR2oWLkdr1j5HbZZOR29WXkdhBn5HZfRhp5e0caeZZIGnmySRp5zkoaeepLGnkFTRp5IU4aeT1PGnlYUBp5dFEaeZBSGnmrUxp5x1QaeeNVGnn/Vhp5GlgaeTZZGnlSWhp5bVsaeYlcGnmlXRp5wF4aedxfGnn4YBp5FGIaeS9jGnlLZBp5Z2UaeblHTnvUSE577klOewlLTnsjTE57PU1Oe1hOTntyT057jVBOe6dRTnvCUk573FNOe/dUTnsRVk57LFdOe0ZYTnthWU57e1pOe5ZbTnuwXE57y11Oe+VeTnsAYE57GmFOezViTntPY057IuxOeyxHgn1GSIJ9YUmCfXtKgn2WS4J9sEyCfctNgn3lToJ9AFCCfRpRgn01UoJ9T1OCfWpUgn2EVYJ9n1aCfblXgn3UWIJ97lmCfQhbgn0jXIJ9PV2CfVhegn1yX4J9uUe2f9RItn/uSbZ/CUu2fyNMtn89TbZ/WE62f3JPtn+NULZ/p1G2f8JStn/cU7Z/91S2fxFWtn8sV7Z/Rli2f2FZtn97WrZ/RkjqgWFJ6oF7SuqBlkvqgbBM6oHLTeqB5U7qgQBQ6oEaUeqBNVLqgU9T6oFqVOqBhFXqgZ9W6oG5V+qB1Fjqge5Z6oEIW+qBI1zqgdRIHoTuSR6ECUsehCNMHoQ9TR6EWE4ehHJPHoSNUB6Ep1EehMJSHoTcUx6E91QehBFWHoQsVx6ERlgehGFZHoR7Wh6EllsehGFJVIZ7SlSGlktUhrBMVIbLTVSG5U5UhgBQVIYaUVSGNVJUhk9TVIZqVFSGhFVUhp9WVIa5V1SG1FhUhu5ZVIYIW1SGJEmIiEBKiIhcS4iId0yIiJNNiIivToiIyk+IiOZQiIgCUoiIHlOIiDlUiIhVVYiIcVaIiK1GvIrnSLyKBEq8iiFLvIo+TLyKW028inhOvIqVT7yKslC8is9RvIrsUryKCVS8iiZVvIpCVryKT0XwjItH8IzmSvCMBEzwjEFO8IxfT/CMfVDwjJtR8Iy5UvCM11PwjO5DJI+qSiSPykskj+lMJI8JTiSPKE8kj4ZSJI+mUySPiUJYkapDWJHxTliRAECOkyJBjpNEQo6TZkOOk4hEjpPbPsKVAEDClSRBwpVJQsKVbUPClRU59pc8OvaXYzv2l4o89pexPfaX2T72lwBA9pcnQfaXsTYqmts3KpoEOSqaLjoqmlg7KpqCPCqarD0qmtY+KpoAQCqaKkEqmqNLKprNTCqa9k0qmiBPKppKUCqabjVenJs2XpzHN16c9DhenCE6XpxNO16cAEBenCxBXpxlSV6cVTWSnoU2kp60N5Ke4ziSnhM6kp4vQZKeTEiSnjw1xqBuNsagoDfGoNI4xqAFOsag+0XGoIgw/KIrNPyiYjX8opk2/KLPN/yiBjn8ojw6/KKdMDClEzMwpU80MKWKNTClxTYwpQA4MKU7OTCldjowpcVGMKU5L2SntTFkp/MyZKcyNGSncDVkp642ZKfsN2SnKjlkp2g6ZKeXRWSn1UZkp40wmKnQMZipEzOYqVY0mKmYNZip2zaYqR44mKlhOZippDqYqec7mKn9RZipFC7Mq6QwzKvrMcyrMzPMq3s0zKvCNcyrCjfMq1I4zKuZOcyr4TrMqyk8zKtwPcyruD7MqwBAzKtHQcyrj0LMq9dDzKseRcyrDy0Arl4uAK6sLwCu+zAArkkyAK6XMwCu5jQArjQ2AK6CNwCu0TgArh86AK5tOwCuvDwArgo+AK5ZPwCup0AArvVBAK5EQwCukkQAruBFAK4ZLTawbS42sMAvNrAUMTawZzI2sLszNrAONTawYjY2sLY3NrAJOTawXTo2sLA7NrAEPTawVz42sKs/NrD+QDawUkI2sKZDNrD5RDawTUY2sKBHNrCrKmqyBSxqsmAtarK7LmqyFTBqsnAxarLLMmqyJjRqsoA1arLbNmqyNjhqspE5arLrOmqyRjxqsqE9arL8PmqyVkBqsrFBarIMQ2qyZ0RqssFFarIcR2qyd0hqstJJarKDKZ605iqetEgsnrSqLZ60DC+etG8wnrTRMZ60MzOetJU0nrT3NZ60WjeetLw4nrQeOp60gDuetOM8nrRFPp60pz+etAlBnrRsQp60zkOetDBFnrSSRp609UeetFdJnrR+KdK25yrStk8s0ra3LdK2Hy/Stocw0rbvMdK2VzPStr800rYnNtK2jzfStvc40rZfOtK2yDvStjA90raYPtK2AEDStmhB0rbQQtK2OETStqBF0rYIR9K2cEjStthJ0rZFKAa5tSkGuSUrBrmVLAa5Bi4GuXYvBrnmMAa5VjIGucYzBrk2NQa5pzYGuRc4BrmHOQa59zoGuWc8BrnXPQa5SD8GubhABrkoQga5mEMGuQhFBrl5Rga56UcGuVlJBrnJSga5dig6u+4pOrtnKzq73yw6u1guOrvRLzq7STE6u8IyOrs7NDq7szU6uyw3OrulODq7HTo6u5Y7OrsOPTq7hz46uwBAOrt4QTq78UI6u2pEOrviRTq7W0c6u9RIOrtMSjq7xUs6u+YocL1qKnC97itwvXEtcL31LnC9eTBwvf0xcL2BM3C9BDVwvYg2cL0MOHC9kDlwvRM7cL2XPHC9Gz5wvZ8/cL0jQXC9pkJwvSpEcL2uRXC9MkdwvbVIcL05SnC9vUtwvUFNcL0dKaS/qyqkvzgspL/FLaS/Ui+kv98wpL9sMqS/+jOkv4c1pL8UN6S/oTikvy46pL+8O6S/ST2kv9Y+pL9jQKS/8EGkv31DpL8LRaS/mEakvyVIpL+ySaS/P0ukv81MpL9aTqS/50+kv3RRpL8BU6S/ACjYwZkp2MEzK9jBzSzYwWYu2MEAMNjBmTHYwTMz2MHNNNjBZjbYwQA42MGZOdjBMzvYwc082MFmPtjBAEDYwZlB2MEzQ9jBzUTYwWZG2MEASNjBmUnYwTNL2MHNTNjBZk7YwQBQ2MGZUdjBzFTYwTQoDMTYKQzEfSsMxCEtDMTFLgzEaTAMxA0yDMSxMwzEVTUMxPk2DMSdOAzEQToMxOY7DMSKPQzELj8MxNJADMR2QgzEGkQMxL5FDMRiRwzEBkkMxKpKDMROTAzE800MxJdPDMQ7UQzEJ1YMxMtXDMRvWQzE/iZAxrAoQMZiKkDGFCxAxsYtQMZ4L0DGKjFAxtwyQMaONEDGQDZAxvI3QMakOUDGVjtAxgg9QMa6PkDGbEBAxh5CQMbQQ0DGgkVAxjRHQMbmSEDGmEpAxkpMQMb8TUDGrk9AxhJTQMYoWEDGsyV0yHQndMg0KXTI9Sp0yLYsdMh3LnTIODB0yPkxdMi6M3TIezV0yDs3dMj8OHTIvTp0yH48dMg/PnTIAEB0yMFBdMiBQ3TIQkV0yANHdMjESHTIhUp0yEZMdMgHTnTIyE90yIhRdMhJU3TIClV0yCEmqsrxJ6rKwimqypMrqspkLarKNC+qygUxqsrWMqrKpzSqyng2qspIOKrKGTqqyuo7qsq7ParKjD+qylxBqsotQ6rK/kSqyp9IqspwSqrKQUyqyhJOqsrjT6rKs1GqyoRTqspVVarKJleqyqjvqsq1JN7MlibezHgo3sxaKt7MPCzezB4u3swAMN7M4jHezMQz3sylNd7MhzfezGk53sxLO97MLT3ezA8/3szxQN7M00LezLRE3sx4SN7MWkrezDxM3sweTt7MAFDezOJR3szDU97MpVXezP/v3syuDRLPLSMSzyElEs8VJxLPCikSz/4qEs/yLBLP5i4Sz9swEs/PMhLPwzQSz7c2Es+sOBLPoDoSz5Q8Es+JPhLPfUASz3FCEs9CShLPNkwSzytOEs8fUBLPE1ISzwdUEs9d8BLPUfISz34fRtGGIUbRjiNG0ZYlRtGeJ0bRpilG0a8rRtG3LUbRvy9G0ccxRtHPM0bR1zVG0d83RtHnOUbR8DtG0fg9RtEoSkbRMExG0TlORtFBUEbRSVJG0cLwRtHK8kbRzw560+0QetO8H3rT2iF60/cjetMVJnrTMyh601AqetNuLHrTiy5606kwetPHMnrT5DR60wI3etMgOXrTPTt601s9etMMSnrTKkx600hOetODUnrTTfN60wQKrtU+DK7VeA6u1bIQrtXsEq7VJhWu1WAXrtWaGa7V0xuu1Q0ertVHIK7VgSKu1bskrtX1Jq7VLymu1WgrrtWiLa7V3C+u1RYyrtVQNK7Vijau1cQ4rtX+Oq7Vk0qu1c1MrtXVYK7V2equ1RPtrtXB867Vowvk1/cN5NdKEOTXnhLk1/IU5NdGF+TXmhnk1+0b5NdBHuTXlSDk1+ki5Nc8JeTXkCfk1+Qp5Nc4LOTXiy7k198w5NczM+TXhzXk19s35NcuOuTXgjzk13lK5NcXXeTXa1/k175h5NcN6+TXYe3k17Xv5NcI8uTXsPbk1wT55NdX++TXig0Y2gAQGNp2Ehja7BQY2mIXGNrZGRjaTxwY2sUeGNo7IRjasSMY2icmGNqdKBjaFCsY2ootGNoAMBjadjIY2uw0GNpiNxja2DkY2k88GNrFPhjasUMY2p1IGNqKTRjaTlwY2sVeGNo7YRjaE+sY2ontGNr/7xjadfIY2uv0GNph9xja2PkY2k78GNrE/hjaLAVM3FgKTNzuDEzchA9M3BoSTNywFEzcRhdM3NwZTNxyHEzcCB9M3J4hTNw0JEzcyiZM3GApTNz1K0zciy5M3CExTNy3M0zcTTZM3OM4TNx5O0zcDz5M3KVATNw7Q0zc/UpM3JNNTNwpUEzcF11M3K1fTNxDYkzcMW9M3MdxTNxddEzcDIlM3KKLTNw4jkzcZJNM3PqVTNyQmEzcvJ1M3FKgTNzookzcfqVM3BSoTNyqqkzcQK1M3NavTNxsskzcArVM3Ji3TNwuukzcxLxM3Fq/TNzwwUzchsRM3BzHTNyyyUzcSMxM3N7OTNx00UzcCtRM3J/WTNw12Uzcy9tM3GHeTNz34EzcjeNM3CPmTNy56EzcT+tM3OXtTNx78EzcEfNM3Kf1TNw9+Ezc0/pM3Gn9TNziBoDeogmA3mMMgN4kD4De5BGA3qUUgN5mF4DeJhqA3uccgN6oH4DeaCKA3iklgN7qJ4DeqyqA3mstgN4sMIDe7TKA3q01gN5uOIDeLzuA3u89gN6wQIDecUOA3jFGgN7ySIDes0uA3nNOgN40UYDe9VOA3rVWgN52WYDeN1yA3vdegN64YYDeeWSA3jlngN76aYDeu2yA3ntvgN48coDe/XSA3r13gN5+eoDeP32A3gCAgN7AgoDegYWA3kKIgN7GmIDeR56A3vECtODjBbTg1Ai04MULtOC2DrTgqBG04JkUtOCKF7Tgexq04G0dtOBeILTgTyO04EEmtOAyKbTgIyy04BQvtOAGMrTg9zS04Og3tODaOrTgyz204LxAtOCtQ7Tgn0a04JBJtOCBTLTgck+04GRStOBVVbTgRli04DhbtOApXrTgGmG04AtktOD9ZrTg7mm04N9stODQb7TgwnK04LN1tOCkeLTglnu04Id+tOB4gbTgaYS04FuHtOBMirTg5Z604NahtOA5DujiYhHo4osU6OK0F+ji3Rro4lgk6OKBJ+ji1C3o4v0w6OImNOjieDro4qE96OLzQ+jiHEfo4kVK6OJuTejiE1ro4jxd6OJlYOjijmPo4rdm6OLgaejiCW3o4qSM6OLNj+ji9pLo4h+W6OI/rOjikbLo4rq16OLjuOjiDLzo4jW/6OJewujih8Xo4rDI6OLZy+jiAs/o4ivS6OJV1ejiftjo4qfb6OLQ3uji+eHo4iLl6OJL6OjidOvo4p3u6OLG8eji7/To4kH76OJqAxzl1AYc5T0KHOWnDRzlEREc5XsUHOXlFxzlThsc5bgeHOUiIhzljCUc5fYoHOVfLBzlyS8c5TMzHOWdNhzlBzoc5XA9HOXaQBzlREQc5a5HHOUYSxzlgU4c5etRHOVVVRzlv1gc5SlcHOWSXxzl/GIc5WZmHOXQaRzlOm0c5aNwHOUNdBzld3cc5eF6HOVLfhzltIEc5R6FHOWIiBzl8osc5VyPHOXFkhzlL5Yc5ZmZHOUDnRzlbaAc5dajHOVApxzlqqoc5RSuHOV+sRzl57Qc5VG4HOW7uxzlJb8c5Y/CHOX4xRzlYskc5czMHOU20BzloNMc5QnXHOVz2hzl3d0c5UfhHOWx5BzlGugc5YTrHOXu7hzlWPIc5cL1HOUr+Rzllfwc5asqUudgLlLnFjJS54I5Uuc3PVLn7UBS56NEUufmWlLnm15S51FiUucHZlLnvWlS53NtUudcu1LnEr9S58jCUud9xlLnM8pS5+nNUuef0VLnVdVS5wrZUueiKIbpZVmG6XVdhumGYYbplmWG6aZphum2bYbp+76G6QvDhukcx4bpLMuG6SgvuuumM7rrJDi6651FuuuUV7rrEly6649guusNZbrri2m66wluuuvprLrrXsO669vHuutZzLrr19C6687iuustLe7tUFDu7VVV7u1aWu7tX1/u7WRk7u1pae7tbm7u7cjI7u0C6NFCd+c3RGfoN0RX6TdE+eabRdLom0VD6f9G6OTJScvlyUmt5slJkOfJSXPoyUm+4y9LnuQvS33lL0td5i9LPecvSx3oL0v96C9L3OkvS4Hjk0xe5JNMO+WTTBjmk0z15pNM0ueTTK/ok0yM6ZNMaeqTTJvh90114vdNT+P3TSnk900E5fdN3uX3Tbjm902T5/dNbej3TUfp900h6vdNDo5dT+WOXU9N0l1PJdNdT/3TXU/U1F1PoOBdT1DiXU8n411P/+NdT9fkXU+u5V1PhuZdT17nXU816F1PDeldT+XpXU88jcFQEY7BUOeOwVC8j8FQkZDBUGaRwVA8ksFQEZPBUGDSwVA108FQC9TBUODUwVC11cFQitbBUGDXwVA12MFQieDBUF/hwVA04sFQCePBUN7jwVC05MFQieXBUF7mwVAz58FQCejBUN7owVCz6cFQiOrBUEWNJ1IYjidS644nUr6PJ1KRkCdSZJEnUjaSJ1IJkydS3JMnUnrSJ1JN0ydSINQnUvPUJ1LG1SdSmdYnUmzXJ1I/2CdSEtknUuTZJ1Kp3ydSfOAnUk/hJ1Ii4idS9eInUsjjJ1Ka5CdSbeUnUkDmJ1IT5ydS5ucnUrnoJ1KM6SdSX+onUlCNi1MhjotT8Y6LU8KPi1OTkItTY5GLUzSSi1MFk4tT1pOLU6aUi1Ob0otTbNOLUz3Ui1MO1YtT3tWLU6/Wi1OA14tTUNiLUyHZi1Py2YtTwtqLU5Pbi1Nk3ItTNd2LUwXei1PW3otTp9+LU3fgi1NI4YtTGeKLU+nii1O644tTi+SLU1zli1Ms5otT/eaLU87ni1Oe6ItTb+mLU0Dqi1OPjO9UXY3vVCyO71T7ju9UyY/vVJiQ71Rmke9UNZLvVAOT71TSk+9UoZTvVG+V71T10e9UxNLvVJLT71Rh1O9UL9XvVP7V71TN1u9Um9fvVGrY71Q42e9UB9rvVNba71Sk2+9Uc9zvVEHd71QQ3u9U3t7vVK3f71R84O9USuHvVBni71Tn4u9UtuPvVIXk71RT5e9UIubvVPDm71S/5+9UjejvVFzp71Qr6u9UoYxVVm2NVVY6jlVWBo9VVtOPVVafkFVWbJFVVjmSVVYFk1VW0pNVVp6UVVZrlVVWN5ZVVibSVVbz0lVWv9NVVozUVVZZ1VVWJdZVVvLWVVa+11VWi9hVVlfZVVYk2lVW8dpVVr3bVVaK3FVWVt1VViPeVVbv3lVWvN9VVongVVZV4VVWIuJVVu7iVVa741VWh+RVVlTlVVYh5lVW7eZVVrrnVVaG6FVWU+lVVh/qVVbqi7lXtIy5V3+NuVdKjrlXFI+5V9+PuVeqkLlXdJG5Vz+SuVcKk7lX1JO5V5+UuVdqlblXNJa5V/+WuVeU0blXXtK5VynTuVf007lXvtS5V4nVuVdU1rlXHte5V+nXuVez2LlXftm5V0nauVcT27lX3tu5V6ncuVdz3blXPt65VwnfuVfT37lXnuC5V2nhuVcz4rlX/uK5V8njuVeT5LlXXuW5VynmuVfz5rlXvue5V4nouVdT6blXHuq5VzmLH1kCjB9Zy4wfWZONH1lcjh9ZJY8fWe6PH1m3kB9ZgJEfWUiSH1kRkx9Z2pMfWaOUH1lslR9ZNZYfWf2WH1nU0R9ZndIfWWbTH1kv1B9Z99QfWcDVH1mJ1h9ZUtcfWRvYH1nk2B9ZrNkfWXXaH1k+2x9ZB9wfWdDcH1mZ3R9ZYd4fWSrfH1nz3x9ZvOAfWYXhH1lO4h9ZFuMfWd/jH1mo5B9ZceUfWTrmH1kD5x9Zy+cfWZToH1ld6R9ZJuofWVWLg1ocjINa44yDWqqNg1pxjoNaOI+DWv+Pg1rGkINajZGDWlWSg1ock4Na45ODWqqUg1pxlYNaOJaDWv+Wg1pU0YNaG9KDWuLSg1qp04NacNSDWjfVg1r+1YNaxtaDWo3Xg1pU2INaG9mDWuLZg1qp2oNacNuDWjfcg1r+3INaxt2DWo3eg1pU34NaG+CDWuLgg1qp4YNacOKDWjfjg1r+44NaxeSDWo3lg1pU5oNaG+eDWuLng1qp6INacOmDWjfqg1qtiudbcovnWziM51v9jOdbw43nW4iO51tOj+dbE5DnW9iQ51uekedbY5LnWymT51vuk+dbtJTnW3mV51s/ludbBJfnW0ag51uj0edbaNLnWy7T51vz0+dbudTnW37V51tE1udbCdfnW8/X51uU2OdbWtnnWx/a51vk2udbqtvnW2/c51s13edb+t3nW8De51uF3+dbS+DnWxDh51vW4edbm+LnW2Hj51sm5Odb6+TnW7Hl51t25udbPOfnWwHo51vH6OdbjOnnW1Lq51vOik1dkotNXVaMTV0ajU1d3o1NXaGOTV1lj01dKZBNXe2QTV2xkU1ddZJNXTmTTV39k01dwZRNXYWVTV1Ilk1dDJdNXdCXTV2UmE1dd59NXTugTV3/oE1dNdFNXfjRTV280k1dgNNNXUTUTV0I1U1dzNVNXZDWTV1U101dGNhNXdzYTV2f2U1dY9pNXSfbTV3r201dr9xNXXPdTV033k1d+95NXb/fTV2C4E1dRuFNXQriTV3O4k1dkuNNXVbkTV0a5U1d3uVNXaLmTV1m501dKehNXe3oTV2x6U1ddepNXfGKsV6zi7FedoyxXjiNsV77jbFevY6xXoCPsV5CkLFeBJGxXseRsV6JkrFeTJOxXg6UsV7QlLFek5WxXlWWsV4Yl7Fe2pexXp2YsV5yn7FeNaCxXvegsV66obFektGxXlTSsV4X07Fe2dOxXpzUsV5e1bFeINaxXuPWsV6l17FeaNixXirZsV7s2bFer9qxXnHbsV403LFe9tyxXrndsV573rFePd+xXgDgsV7C4LFeheGxXkfisV4J47FezOOxXo7ksV5R5bFeE+axXtbmsV6Y57FeWuixXh3psV7f6bFeouqxXlWKF2AWixdg14sXYJiMF2BZjRdgGo4XYNuOF2CcjxdgXZAXYB6RF2DfkRdgoJIXYGGTF2AilBdg45QXYKSVF2BllhdgJpcXYOeXF2ComBdgcZ8XYDKgF2DzoBdgtKEXYPXRF2C20hdgd9MXYDjUF2D61Bdgu9UXYHzWF2A91xdg/tcXYL/YF2CA2RdgQdoXYALbF2DD2xdghNwXYEXdF2AG3hdgx94XYIjfF2BJ4BdgCuEXYMvhF2CM4hdgTeMXYA7kF2DP5BdgkOUXYFHmF2AS5xdg0+cXYJToF2BV6RdgFuoXYH2Ke2E9i3th/It7YbyMe2F8jXthPI57YfuOe2G7j3the5B7YTqRe2H6kXthupJ7YXmTe2E5lHth+ZR7YbiVe2F4lnthOJd7YfiXe2G3mHthdJ97YTSge2H0oHths6F7YV/Se2Ef03th39N7YZ7Ue2Fe1XthHtZ7Yd3We2Gd13thXdh7YR3Ze2Hc2XthnNp7YVzbe2Eb3Hth29x7YZvde2Fa3nthGt97Ydrfe2GZ4HthWeF7YRnie2HZ4nthmON7YVjke2EY5Xth1+V7YZfme2FX53thFuh7Ydboe2GW6Xth6YnfYqeK32Jmi99iJIzfYuKM32Khjd9iX47fYh6P32Lcj99im5DfYlmR32IXkt9i1pLfYpST32JTlN9iEZXfYtCV32KOlt9iTZffYguY32J7n99iOqDfYvig32K3od9idaLfYkzU32IL1d9iydXfYojW32JG199iBdjfYsPY32KB2d9iQNrfYv7a32K9299ie9zfYjrd32L43d9it97fYnXf32Iz4N9i8uDfYrDh32Jv4t9iLePfYuzj32Kq5N9iaOXfYifm32Ll5t9ipOffYmLo32Ih6d9iWIlFZBaKRWTTikVkkItFZE2MRWQLjUVkyI1FZIWORWRCj0VkAJBFZL2QRWR6kUVkN5JFZPWSRWSyk0Vkb5RFZCyVRWTqlUVkp5ZFZGSXRWQimEVk35hFZEOgRWQBoUVkvqFFZHuiRWQ71kVk+NZFZLbXRWRz2EVkMNlFZO3ZRWSr2kVkaNtFZCXcRWTi3EVkoN1FZF3eRWQa30Vk199FZJXgRWRS4UVkD+JFZMziRWSK40VkR+RFZATlRWTB5UVkf+ZFZDznRWT550VktuhFZMyIqWWIiallRIqpZQGLqWW9i6lleYypZTWNqWXxjallrY6pZWmPqWUmkKll4pCpZZ6RqWVakqllFpOpZdKTqWWOlKllS5WpZQeWqWXDlqllf5epZTuYqWX3mKlls5mpZZWfqWVRoKllDaGpZcmhqWWFoqlls9apZXDXqWUs2Kll6NipZaTZqWVg2qllHNupZdjbqWWV3KllUd2pZQ3eqWXJ3qllhd+pZUHgqWX94KlluuGpZXbiqWUy46ll7uOpZarkqWVm5allIuapZd/mqWWb56ll/4gPZ7qJD2d1ig9nMIsPZ+uLD2emjA9nYY0PZx2OD2fYjg9nk48PZ06QD2cJkQ9nxJEPZ3+SD2c6kw9n9ZMPZ7CUD2dslQ9nJ5YPZ+KWD2edlw9nWJgPZxOZD2fOmQ9niZoPZ6efD2dioA9nHaEPZ9ihD2eTog9nM9cPZ+7XD2ep2A9nZNkPZx/aD2fa2g9nldsPZ1DcD2cL3Q9nxt0PZ4LeD2c93w9n+N8PZ7PgD2du4Q9nKeIPZ+TiD2da5A9nFeUPZ9HlD2eM5g9nR+cPZ3mIc2gziXNo7YlzaKiKc2hii3NoHIxzaNaMc2iQjXNoSo5zaASPc2i+j3NoeZBzaDORc2jtkXNop5JzaGGTc2gblHNo1ZRzaI+Vc2hJlnNoBJdzaL6Xc2h4mHNoMplzaOyZc2immnNoYJtzaBqcc2i9n3Nod6BzaDGhc2jroXNopqJzaGCjc2hy2HNoLdlzaOfZc2ih2nNoW9tzaBXcc2jP3HNoid1zaEPec2j+3nNouN9zaHLgc2gs4XNo5uFzaM/kc2iJ5XNoQ+ZzaP3mc2iwiNdpaonXaSOK12ncitdplYvXaU6M12kIjddpwY3XaXqO12kzj9dp7I/XaaaQ12lfkddpGJLXadGS12mKk9dpRJTXaf2U12m2lddpb5bXaSiX12nil9dpm5jXaVSZ12kNmtdpxprXaYCb12k5nNdpSaHXaQOi12m8otdp/tjXabfZ12lx2tdpKtvXaePb12mc3NdpVd3XaQ/e12nI3tdpgd/XaTrg12lL5ddpBObXab3m12npiD1roYk9a1qKPWsSiz1ry4s9a4OMPWs7jT1r9I09a6yOPWtkjz1rHZA9a9WQPWuNkT1rRpI9a/6SPWu2kz1rb5Q9ayeVPWvflT1rmJY9a1CXPWsJmD1rwZg9a3mZPWsymj1r6po9a6KbPWtbnD1rHaI9a9aiPWuOoz1rkdk9a0naPWsB2z1rctw9ayrdPWvj3T1rm949a1TfPWsM4D1rFuU9a8/lPWuH5j1rJImhbNuJoWyTiqFsSouhbAKMoWy5jKFscY2hbCmOoWzgjqFsmI+hbE+QoWwHkaFsvpGhbHaSoWwuk6Fs5ZOhbJ2UoWxUlaFsDJahbMOWoWx7l6FsMpihbOqYoWyimaFsWZqhbBGboWzIm6FsgJyhbPSioWxR3KFsCd2hbMDdoWx43qFsL9+hbOffoWye4KFs7OShbKPloWxgiQduF4oHbs6KB26FiwduO4wHbvKMB26pjQduYI4HbhePB27OjwduhJAHbjuRB27ykQduqZIHbmCTB24XlAduzZQHboSVB247lgdu8pYHbqmXB25fmAduFpkHbs2ZB26EmgduO5sHbvKbB26onAduFqMHbu/cB26m3QduXd4HbhTfB27L3wduguAHboHlB25UimtvC4trb8GLa293jGtvLY1rb+ONa2+ZjmtvT49rbwaQa2+8kGtvcpFrbyiSa2/ekmtvlJNrb0uUa28BlWtvt5Vrb22Wa28jl2tv2Zdrb5CYa29GmWtv/Jlrb7Kaa29om2tvHpxrb9/ca29p5Wtv3onPcJSKz3BJi89w/4vPcLSMz3Bqjc9wII7PcNWOz3CLj89wQJDPcPaQz3Crkc9wYZLPcBaTz3DMk89wgZTPcDeVz3Dtlc9wopbPcFiXz3ANmM9ww5jPcHiZz3Aums9w45rPcJmbz3BOnM9wa4k1ciCKNXLVijVyios1cj+MNXL0jDVyqY01cl6ONXITjzVyyI81cn2QNXIykTVy55E1cpySNXJRkzVyBpQ1cruUNXJwlTVyJZY1ctqWNXKPlzVyRJg1cvmYNXKumTVyY5o1chibNXLNmzVyEdU1cprYNXLd6DVykuk1ckfqNXKwiZlzZIqZcxmLmXPNi5lzgoyZczaNmXPrjZlzn46Zc1SPmXMIkJlzvZCZc3GRmXMmkplz2pKZc4+TmXNDlJlz95SZc6yVmXNglplzFZeZc8mXmXN+mJlzMpmZc+eZmXObmplzUJuZc7fTmXNr1Jlz1NWZc4nWmXNb2ZlzD9qZc6PkmXNX5Zlz3eiZc/aJ/3Sqiv90Xov/dBKM/3TGjP90eo3/dC6O/3Tijv90lo//dEqQ/3T+kP90s5H/dGeS/3Qbk/90z5P/dIOU/3Q3lf9065X/dJ+W/3RTl/90B5j/dLuY/3Rvmf90I5r/dNea/3SLm/90Ls7/dOLO/3SWz/90StD/dP7Q/3Qj2v90k+L/dEfj/3T74/90r+T/dGPl/3QX5v90gOf/dDTo/3To6P90i4ljdj6KY3byimN2potjdlmMY3YNjWN2wY1jdnSOY3Yoj2N23I9jdo+QY3ZDkWN295FjdqqSY3Zek2N2EpRjdsWUY3Z5lWN2LZZjduCWY3aUl2N2R5hjdvuYY3avmWN2YppjdhabY3bKm2N2gstjdjbMY3bpzGN2BM9jdl7jY3YS5GN2xeRjdnnlY3Yt5mN24OZjdpTnY3ZI6GN2IonHd9aJx3eJisd3PIvHd/CLx3ejjMd3Vo3HdwqOx3e9jsd3cI/HdyOQx3fXkMd3ipHHdz2Sx3fxksd3pJPHd1eUx3cLlcd3vpXHd3GWx3cll8d32JfHd4uYx3c/mcd38pnHd6Wax3dYm8d3yuLHd37jx3cx5Md35OTHd5jlx3dL5sd3/ubHd7Lnx3fL6cd3f+rHd7yILXlwiS15I4otedaKLXmJiy15PIwtee+MLXmijS15VY4teQiPLXm7jy15bpAteSGRLXnUkS15h5IteTqTLXntky15oJQteVOVLXkGli15uZYteWyXLXkfmC150pgteYWZLXk4mi1565oteZ6bLXnGyS15ecoteSzLLXkQ1y15jeEteUDiLXnz4i15puMteVnkLXkM5S15v+UteXLmLXkl5y15WYiRegyJkXq/iZF6coqReiSLkXrXi5F6ioyRej2NkXrwjZF6oo6RelWPkXoIkJF6u5CRem6RkXogkpF605KReoaTkXo5lJF67JSRep6VkXpRlpF6BJeRereXkXpqmJF6HJmRes+ZkXqCmpF6NZuReuibkXpNyZF6AMqRerPKkXqv0ZF6LdWRepPWkXqn35F6WuCReg3hkXq/4ZF6cuKReiXjkXrY45F6i+SRej3lkXrw5ZF6o+aRekaH93v4h/d7q4j3e16J93sQivd7w4r3e3WL93sojPd724z3e42N93tAjvd78473e6WP93tYkPd7CpH3e72R93twkvd7IpP3e9WT93uHlPd7OpX3e+2V93uflvd7Upf3ewWY93u3mPd7apn3exya93vPmvd7gpv3ezSc93spyPd73Mj3e4/J93tByvd79Mr3e6bL93txzvd7JM/3e9bP93uJ0Pd7O9H3e+7R93uh0vd7udT3e2vV93se1vd70Nb3e7Pb93t93vd7MN/3e0jh93v64fd7reL3e2Dj93sS5Pd754ZbfZqHW31MiFt9/4hbfbGJW31kilt9FotbfcmLW317jFt9Lo1bfeCNW32Tjlt9RY9bffiPW32qkFt9XZFbfQ+SW33Cklt9dJNbfSeUW33ZlFt9jJVbfT6WW33xllt9o5dbfVaYW30ImVt9u5lbfW2aW30gm1t90ptbfYWcW303nVt9v8dbfXLIW30kyVt918lbfTzLW324zlt9a89bfR3QW33Q0Ft9gtFbfTXSW33/1Ft9sdVbfWTWW3172Ft9LtlbfarcW30P3lt9wt5bfdngW32M4Vt9PuJbfYuGv34+h79+8Ie/fqKIv35Vib9+B4q/frqKv35si79+H4y/ftGMv36Djb9+No6/fuiOv36bj79+TZC/fv+Qv36ykb9+ZJK/fheTv37Jk79+fJS/fi6Vv37glb9+k5a/fkWXv374l79+qpi/fl2Zv34Pmr9+wZq/fnSbv34mnL9+2Zy/foudv35cx79+D8i/fsHIv350yb9+Vc6/fgfPv365z79+bNC/fh7Rv37R0b9+g9K/fjbTv35N1b9+ZNe/fqrdv35c3r9+D9+/fuOGJYCWhyWASIglgPuIJYCtiSWAYIolgBKLJYDEiyWAd4wlgCmNJYDcjSWAjo4lgECPJYDzjyWApZAlgFiRJYAKkiWAvJIlgG+TJYAhlCWA1JQlgIaVJYA4liWA65YlgJ2XJYBQmCWAApklgLSZJYBnmiWAGZslgMybJYB+nCWAMJ0lgOOdJYAAxyWAs8clgGXIJYAYySWA+M0lgKvOJYBdzyWAENAlgMLQJYB00SWAJ9IlgNnSJYCM0yWAPoeJgfCHiYGjiImBVYmJgQiKiYG6iomBbYuJgR+MiYHRjImBhI2JgTaOiYHpjomBm4+JgU6QiYEAkYmBspGJgWWSiYEXk4mBypOJgXyUiYEvlYmB4ZWJgZOWiYFGl4mB+JeJgauYiYFdmYmBEJqJgcKaiYF1m4mBJ5yJgdmciYGMnYmBPp6JgfGeiYFGxYmBq8aJgV7HiYEQyImBw8iJgSjKiYGkzYmBVs6JgQnPiYG7z4mBbdCJgSDRiYHS0YmBhdKJgTfTiYHq04mBAdaJgcvYiYGbh++CTYjvggCJ74Kyie+CZYrvgheL74LKi++CfIzvgi+N74Lhje+ClI7vgkaP74L5j++Cq5Dvgl6R74IQku+Cw5LvgnWT74IolO+C2pTvgo2V74JAlu+C8pbvgqWX74JXmO+CCpnvgryZ74Jvmu+CIZvvgtSb74KGnO+COZ3vguud74Kenu+CUJ/vggOg74Jdxu+CEMfvgsLH74Inye+C2snvgm7P74Ig0O+C09DvgoXR74I40u+C6tLvgp3T74JJ2++CR4dThPqHU4SsiFOEX4lThBKKU4TEilOEd4tThCqMU4TcjFOEj41ThEKOU4T0jlOEp49ThFmQU4QMkVOEv5FThHGSU4Qkk1OE15NThImUU4Q8lVOE75VThKGWU4RUl1OEB5hThLmYU4RsmVOEH5pThNGaU4SEm1OEN5xThOmcU4ScnVOET55ThAGfU4S0n1OEZqBThBmhU4RjxVOEFsZThMjGU4QuyFOE4MhThI3QU4RA0VOE89FThKXSU4RY01OE9Ya3haiHt4VbiLeFDom3hcGJt4V0ireFJou3hdmLt4WMjLeFP423hfKNt4WljreFV4+3hQqQt4W9kLeFcJG3hSOSt4XWkreFiJO3hTuUt4XulLeFoZW3hVSWt4UHl7eFuZe3hWyYt4UfmbeF0pm3hYWat4U4m7eF65u3hZ2ct4VQnbeFA563hbaet4Vpn7eFHKC3hc6gt4WBobeFIsW3hdXFt4Xux7eFoMi3hVPJt4XRzLeFAtG3hbXRt4Vo0reFG9O3hQ56HYfBeh2HdHsdh0F+HYeMhB2HP4Udh/KFHYemhh2HWYcdhwyIHYe/iB2HcokdhyWKHYfYih2Hi4sdhz6MHYfxjB2HpI0dh1eOHYcLjx2Hvo8dh3GQHYckkR2H15Edh4qSHYc9kx2H8JMdh6OUHYdWlR2HCZYdh7yWHYdwlx2HI5gdh9aYHYeJmR2HPJodh++aHYeimx2HVZwdhwidHYe7nR2Hbp4dhyGfHYfVnx2HiKAdhzuhHYfuoR2HNcQdh+jEHYe0xx2HZ8gdhxrJHYcy0h2H5tIdh5nTHYdM1B2HB3mBiLt5gYhueoGIInuBiNV7gYiIfIGIPH2BiO99gYiifoGIVn+BiAmAgYi9gIGIioOBiD6EgYjxhIGIpIWBiFiGgYgLh4GIvoeBiHKIgYgliYGI2YmBiIyKgYg/i4GI84uBiKaMgYhZjYGIDY6BiMCOgYh0j4GIJ5CBiNqQgYiOkYGIQZKBiPSSgYiok4GIW5SBiA+VgYjClYGIdZaBiCmXgYjcl4GIj5iBiEOZgYj2mYGIqpqBiF2bgYgQnIGIxJyBiHedgYgqnoGI3p6BiJGfgYhFoIGI+KCBiKuhgYhfooGIgseBiDXIgYi40oGIa9OBiDnWgYgBeOWJtXjliWh55YkceuWJ0HrliYR75Yk3fOWJ63zliZ995YlTfuWJBn/libp/5YlugOWJIYHlidWB5YmJguWJPYPlifCD5YmkhOWJWIXliQyG5Ym/huWJc4fliSeI5YnaiOWJjonliUKK5Yn2iuWJqYvliV2M5YkRjeWJxY3liXiO5Yksj+WJ4I/liZOQ5YlHkeWJ+5Hlia+S5Ylik+WJFpTlicqU5Yl9leWJMZblieWW5YmZl+WJTJjliQCZ5Ym0meWJaJrliRub5YnPm+WJg5zliTad5YnqneWJnp7liVKf5YkFoOWJuaDliW2h5YkhouWJ1KLliUu55Yn/ueWJVsflicjW5Ykv2OWJ49jliZfZ5Yn6dkuLr3dLi2N4S4sXeUuLy3lLi396S4sze0uL53tLi5x8S4tQfUuLBH5Li7h+S4tsf0uLIIBLi9SAS4uIgUuLPYJLi/GCS4ulg0uLWYRLiw2FS4vBhUuLdYZLiymHS4veh0uLkohLi0aJS4v6iUuLropLi2KLS4sWjEuLyoxLi3+NS4szjkuL545Li5uPS4tPkEuLA5FLi7eRS4trkkuLIJNLi9STS4uIlEuLPJVLi/CVS4uklkuLWJdLiwyYS4vBmEuLdZlLiymaS4vdmkuLkZtLi0WcS4v5nEuLrp1Li2KeS4sWn0uLyp9Li36gS4syoUuL5qFLi5qiS4tPo0uLHrlLi9O5S4t9xkuLMcdLi2DXS4sU2EuLyNhLi3zZS4uodq+MXXevjBF4r4zGeK+Me3mvjC96r4zkeq+MmHuvjE18r4wBfa+Mtn2vjGt+r4wff6+M1H+vjIiAr4w9ga+M8oGvjKaCr4xbg6+MD4SvjMSEr4x4ha+MLYavjOKGr4yWh6+MS4ivjP+Ir4y0ia+MaYqvjB2Lr4zSi6+MhoyvjDuNr4zvja+MpI6vjFmPr4wNkK+MwpCvjHaRr4wrkq+M4JKvjJSTr4xJlK+M/ZSvjLKVr4xnlq+MG5evjNCXr4yEmK+MOZmvjO2Zr4yimq+MV5uvjAucr4zAnK+MdJ2vjCmer4zenq+Mkp+vjEegr4z7oK+MsKGvjGSir4wZo6+MzqOvjNm2r4yOt6+M97ivjF7Gr4yayq+MxdOvjGrZr4xWdhWOC3cVjsF3FY52eBWOK3kVjuB5FY6VehWOSnsVjv97FY60fBWOaX0Vjh5+FY7UfhWOiX8Vjj6AFY7zgBWOqIEVjl2CFY4SgxWOx4MVjnyEFY4xhRWO54UVjpyGFY5RhxWOBogVjruIFY5wiRWOJYoVjtqKFY6PixWORIwVjvmMFY6vjRWOZI4VjhmPFY7OjxWOg5AVjjiRFY7tkRWOopIVjleTFY4MlBWOwpQVjneVFY4slhWO4ZYVjpaXFY5LmBWOAJkVjrWZFY5qmhWOH5sVjtWbFY6KnBWOP50VjvSdFY6pnhWOXp8VjhOgFY7IoBWOfaEVjjKiFY7oohWOnaMVjra2FY5rtxWOILgVjkbGFY46yxWObNQVjkHXFY5PdXmPBXZ5j7t2eY9wd3mPJnh5j9x4eY+ReXmPR3p5j/16eY+ye3mPaHx5jx59eY/TfXmPiX55jz9/eY/0f3mPqoB5j2CBeY8VgnmPy4J5j4GDeY82hHmP7IR5j6KFeY9XhnmPDYd5j8OHeY94iHmPLol5j+SJeY+ZinmPT4t5jwWMeY+6jHmPcI15jyaOeY/bjnmPkY95j0eQeY/8kHmPspF5j2iSeY8dk3mP05N5j4mUeY8+lXmP9JV5j6qWeY9fl3mPFZh5j8uYeY+AmXmPNpp5j+yaeY+hm3mPV5x5jw2deY/CnXmPeJ55jwSieY+6onmPcKN5jyWkeY+ZtnmPTrd5jwS4eY+6uHmPNcZ5j8LJeY93ynmPLct5j+PLeY+YzHmPPdd5j7R13ZBqdt2QIHfdkNd33ZCNeN2QQ3ndkPp53ZCwet2QZnvdkBx83ZDTfN2QiX3dkD9+3ZD2ft2QrH/dkGKA3ZAYgd2Qz4HdkIWC3ZA7g92Q8oPdkKiE3ZBehd2QFYbdkMuG3ZCBh92QN4jdkO6I3ZCkid2QWordkBGL3ZDHi92QfYzdkDON3ZDqjd2QoI7dkFaP3ZANkN2Qw5DdkHmR3ZAvkt2Q5pLdkJyT3ZBSlN2QCZXdkL+V3ZB1lt2QLJfdkOKX3ZCYmN2QTpndkAWa3ZC7mt2QcZvdkCic3ZDenN2QlJ3dkEqe3ZD9o92QyrXdkIC23ZA3t92Q7bfdkKO43ZDlwd2QK8bdkOHG3ZC6yd2QccrdkCfL3ZDdy92Qk8zdkErN3ZCsdEOSY3VDkhp2Q5LRdkOSiHdDkj94Q5L2eEOSrXlDkmR6Q5Ibe0OS0ntDkol8Q5JAfUOS931Dkq5+Q5Jlf0OSHIBDktOAQ5KJgUOSQIJDkveCQ5Kug0OSZYRDkhyFQ5LThUOSioZDkkGHQ5L4h0OSr4hDkmaJQ5IdikOS1IpDkouLQ5JCjEOS+YxDkrCNQ5JnjkOSHo9DktWPQ5KMkEOSQ5FDkvqRQ5KxkkOSaJNDkh+UQ5LWlEOSjZVDkkSWQ5L7lkOSspdDkmmYQ5IgmUOS15lDko6aQ5JFm0OS/JtDkrOcQ5JqnUOSIZ5Dko6fQ5K3tUOSbrZDkiW3Q5Lct0OSk7hDkifGQ5LexkOSTMhDkgPJQ5K6yUOSccpDkijLQ5Lfy0OSlsxDkk3NQ5Lh1UOSWnSnkxJ1p5PKdaeTgnankzl3p5Pxd6eTqXink2B5p5MYeqeT0Hqnk4h7p5M/fKeT93ynk699p5NnfqeTHn+nk9Z/p5OOgKeTRYGnk/2Bp5O1gqeTbYOnkySEp5PchKeTlIWnk0uGp5MDh6eTu4enk3OIp5MqiaeT4omnk5qKp5NRi6eTCYynk8GMp5N5jaeTMI6nk+iOp5Ogj6eTWJCnkw+Rp5PHkaeTf5KnkzaTp5Puk6eTppSnk16Vp5MVlqeTzZank4WXp5M8mKeT9Jink6yZp5NkmqeTG5unk9Obp5OLnKeTQp2nk2qfp5MhoKeT2aCnk5Ghp5OptaeTYbankxi3p5PQt6eTiLinkyrGp5PixqeTmsenk1LIp5MJyaeTwcmnk3nKp5Mxy6eT6Munk6DMp5NYzaeTZNenkwl0DZXCdA2VenUNlTN2DZXrdg2VpHcNlVx4DZUVeQ2VzXkNlYZ6DZU+ew2V93sNla98DZVofQ2VIH4Nldl+DZWRfw2VSoANlQKBDZW7gQ2Vc4INlSyDDZXlgw2VnYQNlVaFDZUOhg2Vx4YNlX+HDZU4iA2V8IgNlamJDZVhig2VGosNldKLDZWLjA2VQ40NlfyNDZW0jg2VbY8NlSWQDZXekA2VlpENlU+SDZUIkw2VwJMNlXmUDZUxlQ2V6pUNlaKWDZVblw2VE5gNlcyYDZWEmQ2VPZoNlfWaDZWumw2VZpwNlZCeDZVInw2VAaANlbmgDZVyoQ2VKqINleOiDZXotA2VobUNlVm2DZUStw2VyrcNlYO4DZU1xg2V7cYNlabHDZVeyA2VF8kNlc/JDZWIyg2VQMsNlfnLDZWxzA2Vas0NlRDWDZVxdHGWKnVxluR1cZaddnGWV3dxlhB4cZbJeHGWg3lxljx6cZb1enGWr3txlmh8cZYifXGW231xlpR+cZZOf3GWB4BxlsGAcZZ6gXGWM4Jxlu2CcZamg3GWYIRxlhmFcZbShXGWjIZxlkWHcZb+h3GWuIhxlnGJcZYrinGW5Ipxlp2LcZZXjHGWEI1xlsqNcZaDjnGWPI9xlvaPcZavkHGWaJFxliKScZbbknGWlZNxlk6UcZYHlXGWwZVxlnqWcZY0l3GW7ZdxlqaYcZZgmXGWGZpxltOacZaMm3GWcZ5xliufcZbkn3GWnqBxllehcZYQonGWyqJxloOjcZY9pHGW9qRxluS0cZaetXGWV7ZxlhG3cZbKt3GWg7hxlozFcZZGxnGW/8ZxlrnHcZZyyHGWK8lxluXJcZaeynGWV8txlhHMcZbKzHGWe9VxljTWcZbbdNWXlXXVl0921ZcKd9WXxHfVl3541Zc5edWX83nVl6161Zdoe9WXInzVl9x81ZeWfdWXUX7Vlwt/1ZfFf9WXgIDVlzqB1Zf0gdWXr4LVl2mD1ZcjhNWX3oTVl5iF1ZdShtWXDYfVl8eH1ZeBiNWXO4nVl/aJ1ZewitWXaovVlyWM1ZffjNWXmY3Vl1SO1ZcOj9WXyI/Vl4OQ1Zc9kdWX95HVl7KS1Zdsk9WXJpTVl+GU1ZebldWXVZbVlw+X1ZfKl9WXhJjVlz6Z1Zf5mdWXs5rVl22b1ZcRn9WXy5/Vl4ag1ZdAodWX+qHVl7Wi1Zdvo9WXKaTVl+Ok1ZeepdWXLLTVl+a01ZehtdWXW7bVlxW31ZfQt9WXirjVl0S51Zf/udWXdcPVly/E1ZekxdWXXsbVlxjH1ZfTx9WXjcjVl0fJ1ZcCytWXvMrVl3bL1ZcxzNWXp9XVl2HW1ZdGdTuZAnY7mb12O5l4dzuZM3g7me94O5mqeTuZZXo7mSF7O5ncezuZl3w7mVN9O5kOfjuZyX47mYV/O5lAgDuZ+4A7mbaBO5lygjuZLYM7meiDO5mkhDuZX4U7mRqGO5nWhjuZkYc7mUyIO5kIiTuZw4k7mX6KO5k5izuZ9Ys7mbCMO5lrjTuZJ447meKOO5mdjzuZWZA7mRSRO5nPkTuZi5I7mUaTO5kBlDuZvJQ7mXiVO5kzljuZ7pY7maqXO5llmDuZIJk7mdyZO5mXmjuZUps7mT+eO5n7njuZtp87mXGgO5ktoTuZ6KE7maOiO5lfozuZGqQ7mdWkO5mRpTuZTKY7mQenO5kztDuZ7rQ7mam1O5lltjuZILc7mdu3O5mWuDuZUrk7mQ26O5nIujuZkMM7mUvEO5kHxTuZwsU7mX3GO5k5xzuZ9Mc7ma/IO5lryTuZJso7meHKO5mcyzuZ29U7mZbWO5n3dJ+atHWfmnB2n5osd5+a6XefmqV4n5pieZ+aHnqfmtp6n5qXe5+aU3yfmg99n5rMfZ+aiH6fmkR/n5oBgJ+avYCfmnqBn5o2gp+a8oKfmq+Dn5prhJ+aJ4WfmuSFn5qghp+aXYefmhmIn5rViJ+akomfmk6Kn5oKi5+ax4ufmoOMn5o/jZ+a/I2fmriOn5p1j5+aMZCfmu2Qn5qqkZ+aZpKfmiKTn5rfk5+am5SfmleVn5oUlp+a0Jafmo2Xn5pJmJ+aBZmfmsKZn5p+mp+ab52fmiyen5ronp+apZ+fmmGgn5odoZ+a2qGfmpain5pSo5+aD6Sfmsukn5qIpZ+aRKafmgCnn5q9p5+aP7Sfmvu0n5q4tZ+adLafmjC3n5rtt5+aqbifmmW5n5oiup+a3rqfmpq7n5qyw5+ab8SfmivFn5roxZ+apMafmmDHn5odyJ+a2cifmpXJn5pSyp+aDsufmgDOn5qodAWcZnUFnCN2BZzhdgWcnncFnFx4BZwZeQWc13kFnJR6BZxSewWcD3wFnM18BZyKfQWcSH4FnAV/BZzDfwWcgIAFnD6BBZz7gQWcuYIFnHaDBZw0hAWc8YQFnK+FBZxshgWcKocFnOeHBZyliAWcYokFnCCKBZzdigWcm4sFnFiMBZwWjQWc040FnJGOBZxOjwWcDJAFnMmQBZyHkQWcRJIFnAKTBZy/kwWcfZQFnDqVBZz4lQWctZYFnHKXBZwwmAWc7ZgFnKuZBZxomgWcXp0FnByeBZzZngWcl58FnFSgBZwSoQWcz6EFnI2iBZxKowWcCKQFnMWkBZyDpQWcQKYFnP6mBZy7pwWceagFnFG0BZwOtQWczLUFnIm2BZxHtwWcBLgFnMK4BZx/uQWcPboFnPq6BZy4uwWcdbwFnB/DBZzcwwWcmcQFnFfFBZwUxgWc0sYFnI/HBZxNyAWcCskFnMjJBZyFygWcQ8sFnDnOBZxZdGmdGHVpndd1aZ2VdmmdVHdpnRN4aZ3ReGmdkHlpnU96aZ0Ne2mdzHtpnYt8aZ1JfWmdCH5pncd+aZ2Ff2mdRIBpnQOBaZ3CgWmdgIJpnT+DaZ3+g2mdvIRpnXuFaZ06hmmd+IZpnbeHaZ12iGmdNIlpnfOJaZ2yimmdcItpnS+MaZ3ujGmdrY1pnWuOaZ0qj2md6Y9pnaeQaZ1mkWmdJZJpneOSaZ2ik2mdYZRpnR+VaZ3elWmdnZZpnVuXaZ0amGmd2ZhpnZiZaZ1WmmmdkpxpnVGdaZ0Qnmmdzp5pnY2faZ1MoGmdCqFpncmhaZ2IommdRqNpnQWkaZ3EpGmdg6VpnUGmaZ0Ap2mdv6dpnX2oaZ08qWmdaLRpnSe1aZ3mtWmdpLZpnWO3aZ0iuGmd4LhpnZ+5aZ1eummdHLtpndu7aZ2avGmdWb1pndHBaZ2PwmmdTsNpnQ3EaZ3LxGmdisVpnUnGaZ0Hx2mdxsdpnYXIaZ1EyWmdAsppncHKaZ2Ay2mdCnTNnsp0zZ6Kdc2eSnbNngp3zZ7Jd82eiXjNnkl5zZ4Jes2eyXrNnol7zZ5JfM2eCX3Nnsl9zZ6Jfs2eSX/NngmAzZ7JgM2eiYHNnkmCzZ4Jg82eyYPNnomEzZ5Jhc2eCYbNnsmGzZ6Jh82eSIjNngiJzZ7Iic2eiIrNnkiLzZ4IjM2eyIzNnoiNzZ5Ijs2eCI/NnsiPzZ6IkM2eSJHNngiSzZ7Iks2eiJPNnkiUzZ4Ilc2eyJXNnoiWzZ5Il82eCJjNnseYzZ6Hmc2eh5zNnkedzZ4Hns2ex57NnoefzZ5HoM2eB6HNnsehzZ6Hos2eR6PNngekzZ7HpM2eh6XNnkemzZ4Hp82ex6fNnoeozZ5Gqc2eBqrNnoaxzZ5Gss2eBrPNnoa0zZ5Gtc2eBrbNnsa2zZ6Gt82eRrjNnga5zZ7Fuc2ehbrNnkW7zZ4FvM2exbzNnoW9zZ5Fvs2eBcLNnsXCzZ6Fw82eRcTNngXFzZ7Fxc2ehcbNnkXHzZ4FyM2excjNnoXJzZ5Eys2eBMvNnsTLzZ6EzM2eBM7NnsTOzZ57dDOgPHUzoP51M6C/djOggHczoEJ4M6ADeTOgxHkzoIV6M6BHezOgCHwzoMl8M6CLfTOgTH4zoA1/M6DPfzOgkIAzoFGBM6ASgjOg1IIzoJWDM6BWhDOgGIUzoNmFM6CahjOgW4czoB2IM6DeiDOgn4kzoGGKM6AiizOg44szoKWMM6BmjTOgJ44zoOiOM6CqjzOga5AzoCyRM6DukTOgr5IzoHCTM6AylDOg85QzoLSVM6B1ljOgN5czoPiXM6C5mDOge5kzoICcM6BBnTOgAp4zoMSeM6CFnzOgRqAzoAihM6DJoTOgiqIzoEujM6ANpDOgzqQzoI+lM6BRpjOgEqczoNOnM6CVqDOgVqkzoBeqM6BlsjOgJ7MzoOizM6CptDOga7UzoCy2M6DttjOgrrczoHC4M6AxuTOg8rkzoLS6M6B1uzOgNrwzoPi8M6C5vTOger4zoDu/M6D9vzOgvsAzoH/BM6BBwjOgAsMzoMPDM6CExDOgRsUzoAfGM6DIxjOgisczoEvIM6AMyTOgzskzoI/KM6BQyzOgEcwzoNPMM6CUzTOgVc4zoBfPM6DYzzOgmdAzoFrRM6Di1TOg73SXobJ1l6F0dpehN3eXofp3l6G8eJehf3mXoUJ6l6EFe5ehx3uXoYp8l6FNfZehD36XodJ+l6GVf5ehWICXoRqBl6HdgZehoIKXoWKDl6ElhJeh6ISXoauFl6FthpehMIeXofOHl6G1iJeheImXoTuKl6H+ipehwIuXoYOMl6FGjZehCI6XocuOl6GOj5ehUZCXoRORl6HWkZehmZKXoVuTl6EelJeh4ZSXoaSVl6FmlpehKZeXoeyXl6GumJehuZuXoXycl6E/nZehAZ6XocSel6GHn5ehSqCXoQyhl6HPoZehkqKXoVSjl6EXpJeh2qSXoZ2ll6FfppehIqeXoeWnl6GnqJehaqmXoQWxl6HIsZehi7KXoU2zl6EQtJeh07SXoZa1l6FYtpehG7eXod63l6GguJehY7mXoSa6l6Hpupehq7uXoW68l6ExvZeh872Xoba+l6F5v5ehPMCXof7Al6HBwZehhMKXoUbDl6EJxJehzMSXoY7Fl6FRxpehFMeXodfHl6GZyJehXMmXoR/Kl6HhypehpMuXoWfMl6EqzZeh7M2Xoa/Ol6Fyz5ehNNCXoffQl6G60ZehfdKXoT/Tl6GH1ZehStaXoWV1/aIpdv2i7nb9orJ3/aJ2eP2iOnn9ov55/aLDev2ih3v9okt8/aIPff2i0339oph+/aJcf/2iIID9ouSA/aKpgf2ibYL9ojGD/aL1g/2iuYT9on6F/aJChv2iBof9osqH/aKOiP2iU4n9oheK/aLbiv2in4v9omOM/aIojf2i7I39orCO/aJ0j/2iOZD9ov2Q/aLBkf2ihZL9okmT/aIOlP2i0pT9opaV/aJalv2iHpf9ouOX/aKnmP2i85r9orib/aJ8nP2iQJ39ogSe/aLJnv2ijZ/9olGg/aIVof2i2aH9op6i/aJio/2iJqT9ojen/aL7p/2iabD9oi6x/aLysf2itrL9onqz/aI+tP2iA7X9ose1/aKLtv2iT7f9ohO4/aLYuP2inLn9omC6/aIku/2i6Lv9oq28/aJxvf2iNb79ovm+/aK+v/2igsD9okbB/aIKwv2izsL9opPD/aJXxP2iG8X9ot/F/aKjxv2iaMf9oizI/aLwyP2itMn9onjK/aI9y/2iAcz9osXM/aKJzf2iTc79ohLP/aLWz/2imtD9ol7R/aIj0v2i59L9oqvT/aL41f2i3nVhpKR2YaRqd2GkMHhhpPV4YaS7eWGkgXphpEd7YaQMfGGk0nxhpJh9YaRefmGkJH9hpOl/YaSvgGGkdYFhpDuCYaQBg2GkxoNhpIyEYaRShWGkGIZhpN2GYaSjh2GkaYhhpC+JYaT1iWGkuophpICLYaRGjGGkDI1hpNKNYaSXjmGkXY9hpCOQYaTpkGGkr5FhpHSSYaQ6k2GkAJRhpMaUYaSLlWGkUZZhpBeXYaTdl2Gk9JphpLqbYaSAnGGkRZ1hpAueYaTRnmGkl59hpFygYaQioWGk6KFhpK6iYaR0o2GkOaRhpGiqYaQtq2Gk86thpLmsYaR/rWGkRa5hpAqvYaTQr2GklrBhpFyxYaQismGk57JhpK2zYaRztGGkObVhpP+1YaTEtmGkirdhpFC4YaQWuWGk27lhpKG6YaRnu2GkLbxhpPO8YaS4vWGkfr5hpES/YaQKwGGk0MBhpJXBYaRbwmGkIcNhpOfDYaSsxGGkcsVhpDjGYaT+xmGkxMdhpInIYaRPyWGkFcphpNvKYaShy2GkZsxhpCzNYaTyzWGkuM5hpH3PYaRD0GGkCdFhpM/RYaSV0mGkWtNhpCDUYaTm1GGkWnbFpSF3xaXpd8WlsHjFpXh5xaU/esWlB3vFpc57xaWWfMWlXX3FpSR+xaXsfsWls3/FpXuAxaVCgcWlCoLFpdGCxaWZg8WlYITFpSiFxaXvhcWltobFpX6HxaVFiMWlDYnFpdSJxaWcisWlY4vFpSuMxaXyjMWluY3FpYGOxaVIj8WlEJDFpdeQxaWfkcWlZpLFpS6TxaX1k8WlvZTFpYSVxaVLlsWlE5fFpdqXxaUxmsWl+JrFpcCbxaWHnMWlTp3FpRaexaXdnsWlpZ/FpWygxaU0ocWl+6HFpcOixaWKo8Wl/qjFpcapxaWNqsWlVavFpRysxaXjrMWlq63FpXKuxaU6r8WlAbDFpcmwxaWQscWlWLLFpR+zxaXms8WlrrTFpXW1xaU9tsWlBLfFpcy3xaWTuMWlW7nFpSK6xaXqusWlsbvFpXi8xaVAvcWlB77Fpc++xaWWv8WlXsDFpSXBxaXtwcWltMLFpXvDxaVDxMWlCsXFpdLFxaWZxsWlYcfFpSjIxaXwyMWlt8nFpX/KxaVGy8WlDczFpdXMxaWczcWlZM7FpSvPxaXzz8WlutDFpYLRxaVJ0sWlENPFpdjTxaWf1MWl2XYrp6J3K6dreCunNHkrp/55K6fHeiunkHsrp1l8K6cifSun7H0rp7V+K6d+fyunR4ArpxCBK6fagSuno4Irp2yDK6c1hCun/oQrp8iFK6eRhiunWocrpyOIK6fsiCuntokrp3+KK6dIiyunEYwrp9qMK6ekjSunbY4rpzaPK6f/jyunyJArp5KRK6dbkiunJJMrp+2TK6e2lCungJUrp0mWK6cSlyun25crp26ZK6c3miunAJsrp8mbK6eSnCunXJ0rpyWeK6funiunt58rp4CgK6dKoSunE6Irp9yiK6cBpiunyqYrp5OnK6dcqCunJqkrp++pK6e4qiungasrp0qsK6cUrSun3a0rp6auK6dvryunOLArpwKxK6fLsSunlLIrp12zK6cmtCun8LQrp7m1K6eCtiunS7crpxS4K6feuCunp7krp3C6K6c5uyunArwrp8y8K6eVvSunXr4rpye/K6fwvyunusArp4PBK6dMwiunFcMrp97DK6eoxCunccUrpzrGK6cDxyunzMcrp5bIK6dfySunKMorp/HKK6e6yyunhMwrp03NK6cWziun384rp6jPK6dy0CunO9ErpwTSK6fN0iunltMrp2DUK6cp1SunJniPqPF4j6i8eY+oh3qPqFJ7j6gdfI+o6HyPqLN9j6h+fo+oSX+PqBSAj6jfgI+oqoGPqHWCj6hAg4+oDISPqNeEj6iihY+obYaPqDiHj6gDiI+ozoiPqJmJj6hkio+oL4uPqPqLj6jFjI+okI2PqFuOj6gmj4+o8Y+PqLyQj6iHkY+oUpKPqB2Tj6jok4+os5SPqH6Vj6hJlo+oFJePqOCXj6h2mY+oQZqPqAybj6jXm4+oopyPqG2dj6g4no+oA5+PqM6fj6iZoI+oZKGPqC+ij6iQpI+oW6WPqCamj6jxpo+ovKePqIeoj6hSqY+oHaqPqOiqj6izq4+of6yPqEqtj6gVro+o4K6PqKuvj6h2sI+oQbGPqAyyj6jXso+oorOPqG20j6g4tY+oA7aPqM62j6iZt4+oZLiPqC+5j6j6uY+oxbqPqJC7j6hbvI+oJr2PqPG9j6i8vo+oh7+PqFPAj6gewY+o6cGPqLTCj6h/w4+oSsSPqBXFj6jgxY+oq8aPqHbHj6hByI+oDMmPqNfJj6iiyo+obcuPqDjMj6gDzY+ozs2PqJnOj6hkz4+oL9CPqPrQj6jF0Y+okNKPqFvTj6gn1I+o8tSPqL3Vj6h6efWpR3r1qRR79anhe/Wprnz1qXt99alIfvWpFX/1qeJ/9amvgPWpfIH1qUmC9akWg/Wp44P1qbCE9al9hfWpSob1qReH9ankh/WpsYj1qX6J9alLivWpGIv1qeWL9amyjPWpf431qUyO9akZj/Wp5o/1qbOQ9amAkfWpTJL1qRmT9anmk/Wps5T1qYCV9alNlvWp55f1qbSY9amBmfWpTpr1qRub9anom/WptZz1qYKd9alPnvWpHJ/1qemf9am2oPWpg6H1qbek9amEpfWpUab1qR6n9anrp/WpuKj1qYWp9alSqvWpH6v1qeyr9am5rPWphq31qVOu9akgr/Wp7a/1qbqw9amHsfWpU7L1qSCz9ants/WpurT1qYe19alUtvWpIbf1qe639am7uPWpiLn1qVW69akiu/Wp77v1qby89amJvfWpVr71qSO/9anwv/WpvcD1qYrB9alXwvWpJMP1qfHD9am+xPWpi8X1qVjG9aklx/Wp8sf1qb/I9amMyfWpWcr1qSbL9anzy/WpwMz1qY3N9alazvWpJ8/1qfTP9anB0PWpjdH1qVrS9akn0/Wp9NP1qcHU9amO1fWpW9b1qTh5WasHelmr1npZq6V7Wat0fFmrQ31ZqxJ+WavhflmrsH9Zq3+AWatOgVmrHYJZq+yCWau7g1mri4RZq1qFWasphlmr+IZZq8eHWauWiFmrZYlZqzSKWasDi1mr0otZq6GMWas/jlmrDo9Zq92PWauskFmre5FZq0qSWasZk1mr6JNZq7eUWauGlVmrVZZZqySXWavzl1mrwphZq5GZWatgmlmrL5tZq/6bWavNnFmrnJ1Zq2ueWas6n1mrCaBZq9igWaunoVmrdqJZq0WjWasUpFmr46RZq7KlWauBplmrUKdZqx+oWavuqFmrvalZq4yqWatbq1mrKqxZq/msWavIrVmrl65Zq2avWas1sFmrBLFZq9OxWauislmrcbNZq0C0WasPtVmr3rVZq622Wat8t1mrS7hZqxq5WavpuVmruLpZq4e7WatWvFmrJb1Zq/S9WavDvlmrkr9Zq2HAWaswwVmr/8FZq87CWaudw1mrbMRZqzvFWasKxlmr2cZZq6jHWat3yFmrRslZqxXKWavkylmrs8tZq4LMWatRzVmrIM5Zq+/OWau+z1mrjdBZq1zRWasr0lmr+tJZq8nTWauY1FmrZ9VZq8d5vayZer2sanu9rDt8vawMfb2s3X29rK5+vax/f72sUYC9rCKBvazzgb2sxIK9rJWDvaxmhL2sN4W9rAmGvazahr2sq4e9rHyIvaxNib2sHoq9rO+KvawFj72s1o+9rKeQvax5kb2sSpK9rF+WvazTmL2spJm9rHWavaxGm72sF5y9rOmcvay6nb2si569rFyfvawtoL2s/qC9rM+hvayhor2scqO9rEOkvawUpb2s5aW9rLamvayHp72sWai9rCqpvaz7qb2szKq9rJ2rvaxurL2sP629rBGuvazirr2ss6+9rISwvaxVsb2sJrK9rPeyvazJs72smrS9rGu1vaw8tr2sDbe9rN63vaywuL2sgbm9rFK6vawju72s9Lu9rMW8vayWvb2saL69rDm/vawKwL2s28C9rKzBvax9wr2sTsO9rCDEvazxxL2swsW9rJPGvaxkx72sNci9rAbJvazYyb2sqcq9rHrLvaxLzL2sHM29rO3Nvay+zr2skM+9rGHQvawy0b2sA9K9rNTSvayl072sdtS9rEjVvawZ1r2sh3kjrlt6I64ueyOuAXwjrtV8I66ofSOufH4jrk9/I64igCOu9oAjrsmBI66cgiOucIMjrkOEI64XhSOu6oUjrr2GI66RhyOuZIgjrjiJI64LiiOu/44jrtOPI67omCOuu5kjro+aI65imyOuNZwjrgmdI67cnSOusJ4jroOfI65WoCOuKqEjrv2hI67RoiOupKMjrnekI65LpSOuHqYjrvKmI67FpyOumKgjrmypI64/qiOuEqsjruarI665rCOuja0jrmCuI64zryOuB7AjrtqwI66usSOugbIjrlSzI64otCOu+7Qjrs61I66itiOudbcjrkm4I64cuSOu77kjrsO6I66WuyOuarwjrj29I64QviOu5L4jrre/I66KwCOuXsEjrjHCI64FwyOu2MMjrqvEI65/xSOuUsYjribHI675xyOuzMgjrqDJI65zyiOuR8sjrhrMI67tzCOuwc0jrpTOI65nzyOuO9Ajrg7RI67i0SOutdIjrojTI65c1COuL9UjrgPWI65x3SOu8nqHr8h7h6+efIevc32Hr0l+h68ff4ev9X+Hr8qAh6+ggYevdoKHr0yDh68hhIev94SHr82Fh6+jhoeveIeHr9eZh6+smoevgpuHr1ich68unYevA56Hr9meh6+vn4evhaCHr1qhh68wooevBqOHr9yjh6+xpIevh6WHr12mh68zp4evCKiHr96oh6+0qYeviqqHr1+rh681rIevC62Hr+Cth6+2roevjK+Hr2Kwh683sYevDbKHr+Oyh6+5s4evjrSHr2S1h686toevELeHr+W3h6+7uIevkbmHr2e6h688u4evEryHr+i8h6++vYevk76Hr2m/h68/wIevFcGHr+rBh6/AwoevlsOHr2vEh69BxYevF8aHr+3Gh6/Cx4evmMiHr27Jh69EyoevGcuHr+/Lh6/FzIevm82Hr3DOh69Gz4evHNCHr/LQh6/H0YevndKHr3PTh69J1IevHtWHryHah6+i3IeveN2Hr03eh6+Pe+2wZ3ztsD997bAXfu2w737tsMh/7bCggO2weIHtsFCC7bAog+2wAYTtsNmE7bCxhe2wiYbtsPaZ7bDOmu2wp5vtsH+c7bBXne2wL57tsAef7bDgn+2wuKDtsJCh7bBoou2wQaPtsBmk7bDxpO2wyaXtsKGm7bB6p+2wUqjtsCqp7bACqu2w2qrtsLOr7bCLrO2wY63tsDuu7bAUr+2w7K/tsMSw7bCcse2wdLLtsE2z7bAltO2w/bTtsNW17bCttu2whrftsF647bA2ue2wDrrtsOe67bC/u+2wl7ztsG+97bBHvu2wIL/tsPi/7bDQwO2wqMHtsIDC7bBZw+2wMcTtsAnF7bDhxe2wusbtsJLH7bBqyO2wQsntsBrK7bDzyu2wy8vtsKPM7bB7ze2wU87tsCzP7bAE0O2w3NDtsLTR7bCN0u2wZdPtsD3U7bAV1e2wh93tsGDe7bDo4O2wMHxRspt/UbJ2gFGyUYFRsiuCUbIGg1Gy4YNRsryEUbKXhVGycoZRskyHUbKOkVGyGppRsvWaUbLQm1Gyq5xRsoWdUbJgnlGyO59RshagUbLxoFGyy6FRsqaiUbKBo1GyXKRRsjelUbIRplGy7KZRssenUbKiqFGyfalRsleqUbIyq1GyDaxRsuisUbLDrVGyna5RsnivUbJTsFGyLrFRsgmyUbLkslGyvrNRspm0UbJ0tVGyT7ZRsiq3UbIEuFGy37hRsrq5UbKVulGycLtRskq8UbIlvVGyAL5Rstu+UbK2v1GykMBRsmvBUbJGwlGyIcNRsvzDUbLXxFGyscVRsozGUbJnx1GyQshRsh3JUbL3yVGy0spRsq3LUbKIzFGyY81Rsj3OUbIYz1Gy889Rss7QUbKp0VGyg9JRsl7TUbI51FGyNdpRshDbUbLq21Gye95RslbfUbIw4FGyC+FRsubhUbLB4lGynONRsvl7tbMqgbWzCIK1s+WCtbPDg7WzoIS1s36FtbNbhrWzOYe1sxGVtbOql7WzQpq1syCbtbP+m7Wz25y1s7mdtbOWnrWzdJ+1s1GgtbMvobWzDKK1s+qitbPHo7WzpaS1s4KltbNgprWzPae1sxuotbP4qLWz1qm1s7SqtbORq7Wzb6y1s0yttbMqrrWzB6+1s+WvtbPCsLWzoLG1s32ytbNbs7WzOLS1sxa1tbPztbWz0ba1s6+3tbOMuLWzarm1s0e6tbMlu7WzAry1s+C8tbO9vbWzm761s3i/tbNWwLWzM8G1sxHCtbPuwrWzzMO1s6nEtbOHxbWzZca1s0LHtbMgyLWz/ci1s9vJtbO4yrWzlsu1s3PMtbNRzbWzLs61swzPtbPpz7Wzx9C1s6TRtbOC0rWzYNO1sz3UtbMb1bWzTNq1synbtbM44bWzFuK1s/PitbPR47WzAXobteF6G7XCexu1onwbtYN9G7Vjfhu1yIkbtaiKG7Xrjxu1TZQbtS2VG7UOlhu17pYbtc6XG7WvmBu1j5kbtW+aG7VQmxu1MJwbtRGdG7XxnRu10Z4btbKfG7WSoBu1c6EbtVOiG7Uzoxu1taYbtZWnG7V2qBu1VqkbtTaqG7UXqxu196sbtdisG7W4rRu1mK4btXmvG7VZsBu1OrEbtRqyG7X6shu127Mbtbu0G7WctRu1fLYbtVy3G7U9uBu1Hbkbtf25G7Xeuhu1vrsbtZ+8G7V/vRu1X74btUC/G7UgwBu1AcEbteHBG7XBwhu1osMbtYLEG7VjxRu1Q8YbtSPHG7UEyBu15MgbtcTJG7Wlyhu1hcsbtWbMG7VGzRu1Js4btQfPG7Xnzxu1yNAbtajRG7WI0hu1adMbtUnUG7UK1hu16tYbtWzaG7VM2xu1b+EbtTDjG7UQ5Bu1xHl/tqd6f7aLe3+2bnx/tlF9f7Y1fn+2GH9/toiLf7bckH+2hpN/tmqUf7ZNlX+2MJZ/thSXf7b3l3+225h/tr6Zf7ahmn+2hZt/tmicf7ZLnX+2L55/thKff7b2n3+22aB/tryhf7agon+2Ead/tvSnf7bYqH+2u6l/tp6qf7aCq3+2Zax/tkitf7Ysrn+2D69/tvOvf7bWsH+2ubF/tp2yf7aAs3+2ZLR/tke1f7Yqtn+2Drd/tvG3f7bVuH+2uLl/tpu6f7Z/u3+2Yrx/tkW9f7Ypvn+2DL9/tvC/f7bTwH+2tsF/tprCf7Z9w3+2YcR/tkTFf7Ynxn+2C8d/tu7Hf7bSyH+2tcl/tpjKf7Z8y3+2X8x/tkPNf7Ymzn+2Cc9/tu3Pf7bQ0H+2s9F/tpfSf7Z603+2z9h/trLZf7aV2n+2d+N/toZ55bdteuW3U3vltzp85bcgfeW3B37lt+1+5bcihuW3iYvltyOP5bcKkOW3vZLlt6ST5beKlOW3cZXlt1eW5bc+l+W3JZjltwuZ5bfymeW32Jrlt7+b5belnOW3jJ3lt3Ke5bdZn+W3P6Dltyah5bcMouW386Llt42m5bd0p+W3Wqjlt0Gp5bcnquW3Dqvlt/Sr5bfbrOW3wa3lt6iu5bePr+W3dbDlt1yx5bdCsuW3KbPltw+05bf2tOW33LXlt8O25bept+W3kLjlt3a55bdduuW3RLvltyq85bcRveW3973lt96+5bfEv+W3q8Dlt5HB5bd4wuW3XsPlt0XE5bcrxeW3Esblt/nG5bffx+W3xsjlt6zJ5beTyuW3ecvlt2DM5bdGzeW3Lc7ltxPP5bf6z+W34NDlt8fR5beu0uW3lNPlt3vU5bfi2eW3yuPlt7Dk5bcyekm5HHtJuQV8SbnvfEm52X1JucN+Sbmtf0m5EoZJuaOKSbmNi0m5So5JuTSPSbnFk0m5r5RJuZmVSbmDlkm5bZdJuVeYSblAmUm5KppJuRSbSbn+m0m56JxJudKdSbm8nkm5pZ9JuY+gSbl5oUm5Y6JJuU2jSbkKpkm59KZJud6nSbnIqEm5sqlJuZyqSbmFq0m5b6xJuVmtSblDrkm5La9JuRewSbkBsUm56rFJudSySbm+s0m5qLRJuZK1Sbl8tkm5ZbdJuU+4Sbk5uUm5I7pJuQ27Sbn3u0m54bxJucq9Sbm0vkm5nr9JuYjASblywUm5XMJJuUXDSbkvxEm5GcVJuQPGSbntxkm518dJucHISbmqyUm5lMpJuX7LSblozEm5Us1JuTzOSbklz0m5D9BJufnQSbnj0Um5zdJJubfTSbmh1Em5itVJuV7XSblI2Em5MtlJuRzaSbkF20m5KORJufZ5rbrjeq260Xutur58rbqrfa26mX6tuoZ/rbpzgK26uYmtuqaKrbqTi626W46tukiPrbo2kK26I5GtuhCSrbr+kq2665OturOWrbqgl626jpitunuZrboenq26C5+tuvifrbrmoK2606GtusCirbpjp626UKituj2prborqq26GKutugWsrbrzrK264K2tus2urbq7r626qLCtupWxrbqDsq26cLOtul20rbpLta26OLatuiW3rboTuK26ALmtuu25rbrbuq26yLuturW8rbqjva26kL6tun2/rbprwK26WMGtukXCrbozw626IMStug3Frbr6xa266MatutXHrbrCyK26sMmtup3KrbqKy626eMytumXNrbpSzq26QM+tui3Qrboa0a26CNKtuvXSrbri06260NStur3Vrbqq1q26mNetuoXYrbpy2a26YNqtuk3brbo63K26q3oTvJx7E7yNfBO8fn0TvG9+E7xgfxO8UYATvEKBE7wzghO8yYgTvLqJE7x+jRO8b44TvGCPE7xRkBO8QpETvDOSE7wkkxO8cJ4TvGGfE7xSoBO8Q6ETvDSiE7z4pRO86aYTvNmnE7zKqBO8u6kTvKyqE7ydqxO8jqwTvH+tE7xwrhO8Ya8TvFKwE7xDsRO8NLITvCWzE7wWtBO8B7UTvPi1E7zpthO82rcTvMu4E7y8uRO8rboTvJ67E7yPvBO8gL0TvHG+E7xivxO8U8ATvETBE7w1whO8JsMTvBfEE7wIxRO8+cUTvOrGE7zbxxO8zMgTvL3JE7ytyhO8nssTvI/ME7yAzRO8cc4TvGLPE7xT0BO8RNETvDXSE7wm0xO8F9QTvAjVE7z51RO86tYTvNvXE7zM2BO8vdkTvK7aE7yf2xO8kNwTvHJ6d71me3e9W3x3vVB9d71Ffne9On93vS6Ad70jgXe9GIJ3vQKEd73Vh3e9yoh3vb+Jd72djHe9ko13vYeOd717j3e9cJB3vWWRd71akne9T5N3vd+cd73UnXe9yJ53vb2fd72yoHe9p6F3vYWkd716pXe9b6Z3vWSnd71ZqHe9Tal3vUKqd703q3e9LKx3vSGtd70Vrne9Cq93vf+vd730sHe96bF3vd2yd73Ss3e9x7R3vby1d72xtne9prd3vZq4d72PuXe9hLp3vXm7d71uvHe9Yr13vVe+d71Mv3e9QcB3vTbBd70qwne9H8N3vRTEd70JxXe9/sV3vfLGd73nx3e93Mh3vdHJd73Gyne9u8t3va/Md72kzXe9mc53vY7Pd72D0He9d9F3vWzSd71h03e9VtR3vUvVd70/1ne9NNd3vSnYd70e2Xe9E9p3vQjbd73823e98dx3vebdd73b3ne9mOR3vYzld72B5ne9dud3vRR/3b4NgN2+BoHdvv+B3b73gt2+8IPdvumE3b7ihd2+24bdvtSH3b7MiN2+t4vdvrCM3b6pjd2+oo7dvpqP3b6TkN2+jJHdvoWS3b5+k92+PZzdvjad3b4vnt2+KJ/dviGg3b4aod2+/aTdvval3b7vpt2+6KfdvuCo3b7Zqd2+0qrdvsur3b7ErN2+va3dvrau3b6ur92+p7DdvqCx3b6Zst2+krPdvou03b6Dtd2+fLbdvnW33b5uuN2+Z7ndvmC63b5Zu92+Ubzdvkq93b5Dvt2+PL/dvjXA3b4uwd2+JsLdvh/D3b4YxN2+EcXdvgrG3b4Dx92+/MfdvvTI3b7tyd2+5srdvt/L3b7YzN2+0c3dvsnO3b7Cz92+u9DdvrTR3b6t0t2+ptPdvp/U3b6X1d2+kNbdvonX3b6C2N2+e9ndvnTa3b5s292+Zdzdvl7d3b5X3t2+UN/dvkng3b4l5d2+Hubdvux/QcDpgEHA5oFBwOOCQcDgg0HA3YRBwNqFQcDXhkHA1YdBwM+JQcDMikHAyYtBwMaMQcDDjUHAwI5BwL2PQcC6kEHAt5FBwLWSQcCyk0HAr5RBwKaXQcCjmEHAoJlBwJ2aQcCam0HAl5xBwJWdQcCSnkHAj59BwIygQcCJoUHAgKRBwH2lQcB6pkHAd6dBwHWoQcByqUHAb6pBwGyrQcBprEHAZq1BwGOuQcBgr0HAXbBBwFqxQcBYskHAVbNBwFK0QcBPtUHATLZBwEm3QcBGuEHAQ7lBwEC6QcA9u0HAOrxBwDi9QcA1vkHAMr9BwC/AQcAswUHAKcJBwCbDQcAjxEHAIMVBwB3GQcAax0HAGMhBwBXJQcASykHAD8tBwAzMQcAJzUHABs5BwAPPQcAA0EHA/dBBwPrRQcD40kHA9dNBwPLUQcDv1UHA7NZBwOnXQcDm2EHA49lBwODaQcDd20HA29xBwNjdQcDV3kHA0t9BwM/gQcDD5EHAy3+lwc2ApcHOgaXB0IKlwdGDpcHThKXB1IWlwdaGpcHYh6XB2YilwduJpcHciqXB3oulwd+MpcHhjaXB446lweSPpcHmkKXB55GlwemSpcHqk6XB7JSlwfGXpcH3m6XB+JylwfqdpcH8nqXB/Z+lwf+gpcEAoqXBB6alwQinpcEKqKXBC6mlwQ2qpcEOq6XBEKylwRGtpcETrqXBFa+lwRawpcEYsaXBGbKlwRuzpcEctKXBHrWlwSC2pcEht6XBI7ilwSS5pcEmuqXBJ7ulwSm8pcEqvaXBLL6lwS6/pcEvwKXBMcGlwTLCpcE0w6XBNcSlwTfFpcE5xqXBOselwTzIpcE9yaXBP8qlwUDLpcFCzKXBRM2lwUXOpcFHz6XBSNClwUrRpcFL0qXBTdOlwU7UpcFQ1aXBUtalwVPXpcFV2KXBVtmlwVjapcFZ26XBW9ylwV3dpcFe3qXBYN+lwWHgpcFj4aXBpX4Lw6t/C8OxgAvDt4ELw76CC8PEgwvDyoQLw9CFC8PXhgvD3YcLw+OIC8PqiQvD8IoLw/aLC8P8jAvDA44LwwmPC8MPkAvDFpELwxySC8MikwvDKJQLwy+VC8M1lgvDO5cLw0GYC8NImQvDTpoLw1ucC8NhnQvDZ54Lw22fC8N0oAvDeqELw4CiC8OGowvDjaQLw5OlC8OZpgvDoKcLw6aoC8OsqQvDsqoLw7mrC8O/rAvDxa0Lw8uuC8PSrwvD2LALw96xC8PlsgvD67MLw/G0C8P3tQvD/rYLwwS4C8MKuQvDELoLwxe7C8MdvAvDI70Lwyq+C8MwvwvDNsALwzzBC8NDwgvDScMLw0/EC8NVxQvDXMYLw2LHC8NoyAvDb8kLw3XKC8N7ywvDgcwLw4jNC8OOzgvDlM8Lw5rQC8Oh0QvDp9ILw63TC8O01AvDutULw8DWC8PG1wvDzdgLw9PZC8PZ2gvD39sLw+bcC8Ps3QvD8t4Lw/nfC8P/4AvDBeILwxjlC8N1fW/EgH5vxIt/b8SWgG/EoYFvxK2Cb8S4g2/Ew4RvxM6Fb8Tahm/E5YdvxPCIb8T7iW/EB4tvxBKMb8QdjW/EKI5vxDSPb8Q/kG/ESpFvxFWSb8Rhk2/EbJRvxHeVb8SClm/EjZdvxJmYb8SkmW/Er5pvxLqbb8TGnG/E0Z1vxNyeb8Tnn2/E86BvxP6hb8QJo2/EFKRvxCClb8Qrpm/ENqdvxEGob8RNqW/EWKpvxGOrb8RurG/Eea1vxIWub8SQr2/Em7BvxKaxb8Sysm/EvbNvxMi0b8TTtW/E37ZvxOq3b8T1uG/EALpvxAy7b8QXvG/EIr1vxC2+b8Q5v2/ERMBvxE/Bb8Rawm/EZcNvxHHEb8R8xW/Eh8ZvxJLHb8SeyG/EqclvxLTKb8S/y2/Ey8xvxNbNb8Thzm/E7M9vxPjQb8QD0m/EDtNvxBnUb8Ql1W/EMNZvxDvXb8RG2G/EUdlvxF3ab8Ro22/Ec9xvxH7db8SK3m/Eld9vxKDgb8Sr4W/Et+JvxGx/1cV8gNXFjIHVxZ2C1cWtg9XFvoTVxc6F1cXfhtXF74fVxQCJ1cUQitXFIYvVxTGM1cVCjdXFUo7VxWOP1cVzkNXFhJHVxZSS1cWlk9XFtZTVxcaV1cXWltXF5pfVxfeY1cUHmtXFGJvVxSic1cU5ndXFSZ7VxVqf1cVqoNXFe6HVxYui1cWco9XFrKTVxb2l1cXNptXF3qfVxe6o1cX/qdXFD6vVxR+s1cUwrdXFQK7VxVGv1cVhsNXFcrHVxYKy1cWTs9XFo7TVxbS11cXEttXF1bfVxeW41cX2udXFBrvVxRe81cUnvdXFOL7VxUi/1cVZwNXFacHVxXnC1cWKw9XFmsTVxavF1cW7xtXFzMfVxdzI1cXtydXF/crVxQ7M1cUezdXFL87VxT/P1cVQ0NXFYNHVxXHS1cWB09XFktTVxaLV1cWz1tXFw9fVxdPY1cXk2dXF9NrVxQXc1cUV3dXFJt7VxTbf1cVH4NXFV+HVxWji1cV449XFmeXVxarm1cUKfDnHeIE5x46COcekgznHuoQ5x9CFOcfmhjnH/Ic5xxKJOccoijnHPos5x1SMOcdqjTnHgI45x5aPOceskDnHwpE5x9iSOcfukznHBJU5xxqWOccwlznHRpg5x1yZOcdymjnHiJs5x56cOce0nTnHy545x+GfOcf3oDnHDaI5xyOjOcc5pDnHT6U5x2WmOcd7pznHkag5x6epOce9qjnH06s5x+msOcf/rTnHFa85xyuwOcdBsTnHV7I5x22zOceDtDnHmbU5x6+2OcfFtznH27g5x/G5OccHuznHHbw5xzO9OcdJvjnHX785x3XAOceLwTnHocI5x7fDOcfNxDnH48U5x/nGOccPyDnHJck5xzvKOcdRyznHZ8w5x33NOceTzjnHqc85x7/QOcfV0TnH69I5xwHUOccX1TnHLdY5x0PXOcdZ2DnHb9k5x4XaOceb2znHsdw5x8fdOcfd3jnH8985xwnhOccf4jnHNeM5x2HlOcf2fJ3IEn6dyC1/nchJgJ3IgYKdyJ2Dnci5hJ3I1YWdyPCGncgMiJ3IKImdyESKnchgi53IfIydyJeNncizjp3Iz4+dyOuQncgHkp3II5OdyD+UnchalZ3IdpadyJKXnciumJ3IypmdyOaancgCnJ3IHZ2dyDmenchVn53IcaCdyI2hncipop3IxKOdyOCkncj8pZ3IGKedyDSonchQqZ3IbKqdyIerncijrJ3Iv62dyNuuncj3r53IE7GdyC+ynchKs53IZrSdyIK1ncietp3IuredyNa4ncjxuZ3IDbudyCm8nchFvZ3IYb6dyH2/nciZwJ3ItMGdyNDCncjsw53ICMWdyCTGnchAx53IW8idyHfJnciTyp3Ir8udyMvMncjnzZ3IA8+dyB7Qncg60Z3IVtKdyHLTnciO1J3IqtWdyMbWncjh153I/didyBnancg1253IUdydyG3dnciI3p3IpN+dyMDgncjc4Z3I+OKdyDDlnchleQPKh3oDyst8A8rtfQPKD38DyjGAA8qXgwPKuYQDytuFA8r9hgPKH4gDykGJA8pjigPKhYsDyqeMA8rJjQPK644Dyg2QA8ovkQPKUZIDynOTA8qVlAPKt5UDytmWA8r7lwPKHZkDykCaA8pimwPKhJwDyqadA8rIngPK6p8DygyhA8ouogPKUKMDynKkA8qUpQPKtqYDytinA8r6qAPKHKoDyj6rA8pgrAPKgq0DyqSuA8rGrwPK6LADygqyA8osswPKTrQDynC1A8qStgPKtLcDyta4A8r4uQPKGrsDyjy8A8pevQPKgL4DyqO/A8rFwAPK58EDygnDA8orxAPKTcUDym/GA8qRxwPKs8gDytXJA8r3ygPKGcwDyjvNA8pdzgPKf88DyqHQA8rD0QPK5dIDygfUA8op1QPKS9YDym3XA8qP2APKsdkDytPaA8r12wPKF90DyjneA8pb3wPKfeADyp/hA8rB4gPK4+MDygblA8pOemfLd3tny8h9Z8vwfmfLGYBny7uEZ8vkhWfLDIdnyzWIZ8tdiWfLhopny6+LZ8vXjGfLAI5nyyiPZ8tRkGfLepFny6KSZ8vLk2fL85RnyxyWZ8tEl2fLbZhny5aZZ8u+mmfL55tnyw+dZ8s4nmfLYJ9ny4mgZ8uyoWfL2qJnywOkZ8srpWfLVKZny3ynZ8ulqGfLzqlny/aqZ8sfrGfLR61ny3CuZ8uYr2fLwbBny+qxZ8sSs2fLO7Rny2O1Z8uMtmfLtbdny924Z8sGumfLLrtny1e8Z8t/vWfLqL5ny9G/Z8v5wGfLIsJny0rDZ8tzxGfLm8Vny8TGZ8vtx2fLFclnyz7KZ8tmy2fLj8xny7fNZ8vgzmfLCdBnyzHRZ8ta0mfLgtNny6vUZ8vT1WfL/NZnyyXYZ8tN2WfLdtpny57bZ8vH3GfL8N1nyxjfZ8tB4GfLaeFny5LiZ8u642fL4+Rny+R4zcwUes3MQ3vNzNJ+zcwfh83MTojNzH6Jzcytis3M3YvNzAyNzcw8js3Ma4/NzJuQzczKkc3M+pLNzCmUzcxZlc3MiJbNzLiXzcznmM3MF5rNzEabzcx2nM3MpZ3NzNWezcwEoM3MNKHNzGOizcyTo83MwqTNzPKlzcwhp83MUajNzICpzcywqs3M36vNzA+tzcw/rs3Mbq/NzJ6wzczNsc3M/bLNzCy0zcxctc3Mi7bNzLu3zczquM3MGrrNzEm7zcx5vM3MqL3NzNi+zcwHwM3MN8HNzGbCzcyWw83MxcTNzPXFzcwkx83MVMjNzIPJzcyzys3M4svNzBLNzcxBzs3Mcc/NzKDQzczQ0c3M/9LNzC/Uzcxe1c3MjtbNzL7Xzczt2M3MHdrNzEzbzcx83M3Mq93NzNvezcwK4M3MmePNzA97Mc59fTHOtH4xzmuIMc60jzHO65AxziKSMc5ZkzHOkJQxzsaVMc79ljHONJgxzmuZMc6imjHO2ZsxzhCdMc5HnjHOfZ8xzrSgMc7roTHOIqMxzlmkMc6QpTHOx6Yxzv6nMc40qTHOa6oxzqKrMc7ZrDHOEK4xzkevMc5+sDHOtbExzuuyMc4itDHOWbUxzpC2Mc7HtzHO/rgxzjW6Mc5suzHOorwxztm9Mc4QvzHOR8Axzn7BMc61wjHO7MMxziPFMc5ZxjHOkMcxzsfIMc7+yTHONcsxzmzMMc6jzTHO2s4xzhHQMc5H0THOftIxzrXTMc7s1DHOI9YxzlrXMc6R2DHOyNkxzv7aMc413DHObN0xzqPeMc7a3zHOGHyVz1d9lc8OhpXPi4iVz8qJlc8DkJXPQpGVz4GSlc+/k5XP/pSVzz2Wlc98l5XPupiVz/mZlc84m5XPdpyVz7Wdlc/0npXPMqCVz3Ghlc+wopXP76OVzy2llc9sppXPq6eVz+molc8oqpXPZ6uVz6aslc/krZXPI6+Vz2Kwlc+gsZXP37KVzx60lc9ctZXPm7aVz9q3lc8ZuZXPV7qVz5a7lc/VvJXPE76Vz1K/lc+RwJXPz8GVzw7Dlc9NxJXPjMWVz8rGlc8JyJXPSMmVz4bKlc/Fy5XPBM2Vz0LOlc+Bz5XPwNCVz//Rlc8905XPfNSVz7vVlc/51pXPONiVz3fZlc+22pXP9NuVzzPdlc9y3pXPsN+Vz+/glc/pe/vQMH370CGG+9D3ifvQPov70FqQ+9ChkfvQ6JL70C+U+9B2lfvQvZb70ASY+9BLmfvQkpr70Nmb+9AgnfvQZ5770K6f+9D1oPvQPKL70IOj+9DKpPvQEab70Fin+9CfqPvQ5qn70C2r+9B0rPvQu6370AKv+9BJsPvQkLH70Ney+9AftPvQZrX70K22+9D0t/vQO7n70IK6+9DJu/vQEL370Fe++9Cev/vQ5cD70CzC+9Bzw/vQusT70AHG+9BIx/vQj8j70NbJ+9Ady/vQZMz70KvN+9DyzvvQOdD70IDR+9DH0vvQDtT70FXV+9Cc1vvQ49f70CrZ+9Bx2vvQuNv70ADd+9BH3vvQjt/70NXg+9Ac4vvQCX1f0tiIX9Ioil/SeItf0geSX9JXk1/Sp5Rf0veVX9JHl1/Sl5hf0ueZX9I3m1/Sh5xf0tedX9Inn1/SdqBf0sahX9IWo1/SZqRf0ralX9IGp1/SVqhf0qapX9L2ql/SRqxf0pWtX9Llrl/SNbBf0oWxX9LVsl/SJbRf0nW1X9LFtl/SFbhf0mW5X9K1ul/SBLxf0lS9X9Kkvl/S9L9f0kTBX9KUwl/S5MNf0jTFX9KExl/S1Mdf0iTJX9Jzyl/Sw8tf0hPNX9Jjzl/Ss89f0gPRX9JT0l/So9Nf0vPUX9JD1l/Sktdf0uLYX9Iy2l/Sgttf0tLcX9Ii3l/Sct9f0sLgX9IS4l/SYuNf0vmExdNThsXTBYnF01+KxdO4i8XTxI/F0x6RxdN3ksXT0JPF0yqVxdODlsXT3ZfF0zaZxdOPmsXT6ZvF00KdxdObnsXT9Z/F006hxdOoosXTAaTF01qlxdO0psXTDajF02apxdPAqsXTGazF03OtxdPMrsXTJbDF03+xxdPYssXTMrTF04u1xdPktsXTPrjF05e5xdPwusXTSrzF06O9xdP9vsXTVsDF06/BxdMJw8XTYsTF07vFxdMVx8XTbsjF08jJxdMhy8XTeszF09TNxdMtz8XTh9DF0+DRxdM508XTk9TF0+zVxdNF18XTn9jF0/jZxdNS28XTq9zF0wTexdNe38XTt+DF0xDixdNq48XTw+TF0w2FKdVxhinV1Icp1TiJKdWbiinV/4sp1WKNKdW3lSnVG5cp1X6YKdXimSnVRZsp1amcKdUMninVcJ8p1dOgKdU3oinVmqMp1f6kKdVhpinVxacp1SipKdWMqinV76sp1VOtKdW2rinVGrAp1X2xKdXhsinVRLQp1ai1KdULtynVb7gp1dK5KdU2uynVmrwp1f29KdVhvynVxMAp1SjCKdWLwynV78Qp1VLGKdW2xynVGckp1X3KKdXgyynVRM0p1afOKdUL0CnVbtEp1dLSKdU11CnVmdUp1fzWKdVg2CnVw9kp1SfbKdWK3CnV7t0p1VHfKdW14CnVGOIp1XzjKdXf5CnVQ+Yp1abnKdUK6SnVbeop1baDjdYkhY3WkoaN1gGIjdZviY3W3oqN1peQjdYFko3WdJON1uKUjdZQlo3Wv5eN1i2Zjdacmo3WCpyN1nidjdbnno3WVaCN1sOhjdYyo43WoKSN1g6mjdZ9p43W66iN1lqqjdbIq43WNq2N1qWujdYTsI3WgbGN1vCyjdZetI3WzbWN1ju3jdapuI3WGLqN1oa7jdb0vI3WY76N1tG/jdY/wY3WrsKN1hzEjdaLxY3W+caN1mfIjdbWyY3WRMuN1rLMjdYhzo3Wj8+N1v7QjdZs0o3W2tON1knVjda31o3WJdiN1pTZjdYC243WcNyN1t/djdZN343WvOCN1irijdaY443WB+WN1nXmjdbj543WUumN1sWD89c/hfPXuYbz1zOI89etifPXJ4vz15WP89cPkfPXiZLz1wOU89d9lfPX95bz13GY89frmfPXZZvz19+c89dZnvPX05/z102h89fHovPXQaTz17ul89c1p/PXr6jz1ymq89ejq/PXHa3z15eu89cRsPPXi7Hz1wWz89d/tPPX+bXz13O389ftuPPXZ7rz1+G789dbvfPX1b7z10/A89fJwfPXQ8Pz173E89c3xvPXscfz1yzJ89emyvPXIMzz15rN89cUz/PXjtDz1wjS89eC0/PX/NTz13bW89fw1/PXatnz1+Ta89de3PPX2N3z11Lf89fM4PPXRuLz18Dj89c65fPXtObz1y7o89eo6fPXXYVX2eSGV9lqiFfZ8YlX2XeLV9kLkFfZkZFX2RiTV9mflFfZJZZX2ayXV9kymVfZuZpX2T+cV9nGnVfZTJ9X2dOgV9laolfZ4KNX2WelV9ntplfZdKhX2fqpV9mBq1fZB61X2Y6uV9kVsFfZm7FX2SKzV9motFfZL7ZX2bW3V9k8uVfZwrpX2Um8V9nQvVfZVr9X2d3AV9ljwlfZ6sNX2XDFV9n3xlfZfchX2QTKV9mLy1fZEc1X2ZjOV9ke0FfZpdFX2SvTV9my1FfZONZX2b/XV9lG2VfZzNpX2VPcV9nZ3VfZYN9X2ebgV9lt4lfZ8+NX2XrlV9kB51fZh+hX2Q7qV9mPcr3aFIe92qiIvdo8ir3a0Iu92mSNvdqMkL3aIJK92rSTvdpIlb3a3Ja92nCYvdoEmr3amZu92i2dvdrBnr3aVaC92umhvdp9o73aEaW92qWmvdo5qL3azam92mGrvdr1rL3aia692h2wvdqysb3aRrO92tq0vdputr3aAri92pa5vdoqu73avry92lK+vdrmv73aesG92g7DvdqixL3aN8a92svHvdpfyb3a88q92ofMvdobzr3ar8+92kPRvdrX0r3aa9S92v/VvdqT173aJ9m92rvavdpQ3L3a5N292njfvdoM4b3aoOK92jTkvdrI5b3aXOe92vDovdqE6r3a";var Ei=(i,e,t=1)=>new N(Math.cos(e*_t)*Math.sin(i*_t)*t,Math.sin(e*_t)*t,Math.cos(e*_t)*Math.cos(i*_t)*t),ts=[69.67,23.25];function xu(i){let e=new nn,t=new yt(26,1,.1,50),n=new Et;e.add(n);let s={value:0},r={value:0},a={value:1},o={value:-1},c=new tt(hi(),new Ke({depthTest:!1,depthWrite:!1,uniforms:{uA:{value:1},uC:{value:new N(.5,.5,1)},uT:s},vertexShader:"varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`varying vec2 q; uniform float uA, uT; uniform vec3 uC; float h(vec2 p){ vec3 a = fract(vec3(p.xyx)*.1031); a += dot(a, a.yzx+33.33); return fract((a.x+a.y)*a.z); }
    void main(){ vec2 p = (q - uC.xy) * vec2(uA, 1.); float d = length(p); vec3 c = mix(vec3(.027, .118, .165), vec3(.016, .066, .102), smoothstep(.2, 2.2, d));
      c += vec3(.10, .42, .44) * exp(-max(d - uC.z, 0.) * 4.2) * .34; vec2 g = q * vec2(uA, 1.) * 70., i = floor(g); float r = h(i); float s = smoothstep(.10, 0., length(fract(g) - .5)) * step(.985, r); c += vec3(.7, .85, .9) * s * (.35 + .35 * sin(uT * (1. + r * 40.) + r * 900.));
      gl_FragColor = vec4(c + (h(gl_FragCoord.xy) - .5) / 255., 1.); }`}));c.frustumCulled=!1,c.renderOrder=-5,e.add(c),n.add(new tt(new Rs(.995,96,64),new Ke({vertexShader:"varying vec3 n, v; void main(){ vec4 w = modelMatrix * vec4(position, 1.); n = normalize(mat3(modelMatrix) * normal); v = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 n, v; void main(){ float f = 1. - max(dot(normalize(n), normalize(v)), 0.); float l = max(dot(normalize(n), normalize(vec3(-.5, .55, .7))), 0.);
      vec3 c = mix(vec3(.030, .130, .175), vec3(.050, .235, .280), l) + vec3(.16, .56, .55) * pow(f, 3.4) * .8; gl_FragColor = vec4(c, 1.); }`})));let l=Uint8Array.from(atob(vu),C=>C.charCodeAt(0)),h=new Uint16Array(l.buffer),f=h.length/2,u=new Float32Array(f*3),m=new Float32Array(f*2);for(let C=0;C<f;C++){let I=h[C*2]/65535*360-180,U=h[C*2+1]&1,k=(h[C*2+1]>>1)/32767*180-90,q=Ei(I,k);q.toArray(u,C*3),m[C*2]=U?.0054:.008,m[C*2+1]=q.distanceTo(Ei(...ts))}let v=new gt;v.setAttribute("position",new Je(u,3)),v.setAttribute("aI",new Je(m,2));let _=new yn(v,new Ke({transparent:!0,depthWrite:!1,uniforms:{uT:s,uShow:r,uPx:a},vertexShader:`attribute vec2 aI; uniform float uShow, uPx, uT; varying float vA, vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vec3 v = normalize(cameraPosition - w.xyz); float f = dot(normalize(w.xyz), v);
      float s = smoothstep(0., .25, uShow * 2.6 - aI.y); vA = s * smoothstep(.02, .34, f); float wave = fract(uT * .11) * 2.4; vW = exp(-pow((aI.y - wave) * 9., 2.)) * smoothstep(1.7, .2, wave); vec4 mv = viewMatrix * w; gl_Position = projectionMatrix * mv; gl_PointSize = max(1.4, aI.x * (1. + .5 * vW) * uPx * projectionMatrix[1][1] * 2. / -mv.z); }`,fragmentShader:"varying float vA, vW; void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., .72, r) * vA; if (a < .01) discard; gl_FragColor = vec4(mix(vec3(.45, .74, .72), vec3(1., .86, .50), vW * .85), a * (.62 + .38 * vW)); }"}));_.frustumCulled=!1,n.add(_);let g=72,p=Ei(...ts),S=[],P=i.length;i.forEach((C,I)=>{let U=Ei(C.lon,C.lat),k=p.angleTo(U),q=ge=>{let O=ge/g,Z=Math.sin(k)||1e-5;return p.clone().multiplyScalar(Math.sin((1-O)*k)/Z).addScaledVector(U,Math.sin(O*k)/Z).multiplyScalar(1.002+Math.sin(O*Math.PI)*k*.2)},B=[],j=[],W=[];for(let ge=0;ge<=g;ge++){let O=q(ge),Z=q(Math.min(g,ge+1)).sub(q(Math.max(0,ge-1))).normalize(),ee=Z.cross(O).normalize();for(let oe of[-1,1])B.push(O.x,O.y,O.z),j.push(ee.x*oe,ee.y*oe,ee.z*oe,ge/g);if(ge<g){let oe=ge*2;W.push(oe,oe+1,oe+2,oe+1,oe+3,oe+2)}}let K=new gt;K.setAttribute("position",new Je(new Float32Array(B),3)),K.setAttribute("aS",new Je(new Float32Array(j),4)),K.setIndex(W);let re={uT:s,uShow:r,uK:{value:I/P},uOn:{value:0},uW:{value:C.sea?.004:.0024},uSea:{value:C.sea?1:0}},ae=new tt(K,new Ke({side:2,transparent:!0,depthWrite:!1,uniforms:re,vertexShader:"attribute vec4 aS; uniform float uW, uOn; varying float t, e; void main(){ t = aS.w; e = sign(aS.x + aS.y * 1.3 + aS.z * 1.7); gl_Position = projectionMatrix * modelViewMatrix * vec4(position + aS.xyz * uW * (1. + uOn * .9), 1.); }",fragmentShader:`uniform float uT, uShow, uK, uOn, uSea; varying float t; void main(){ float head = clamp(uShow * 2.4 - .8 - uK * .6, 0., 1.); if (t > head) discard; float run = fract(uT * (.16 + .05 * uSea) + uK * 5.3); float d = run - t; float glow = d > 0. ? exp(-d * 9.) : 0.;
        vec3 c = mix(vec3(.36, .78, .66), vec3(.95, .76, .32), uSea); gl_FragColor = vec4(mix(c, vec3(1., .96, .82), glow * .8), .34 + .30 * uOn + glow * .85); }`}));ae.frustumCulled=!1,n.add(ae),S.push(re)});let T=[{lon:ts[0],lat:ts[1],home:1},...i],R=[],w=[];T.forEach((C,I)=>{let U=Ei(C.lon,C.lat,1.004);R.push(U.x,U.y,U.z),w.push(C.home?1:C.sea?.62:.42,I-1)});let d=new gt;d.setAttribute("position",new Je(new Float32Array(R),3)),d.setAttribute("aI",new Je(new Float32Array(w),2));let y=new yn(d,new Ke({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uT:s,uShow:r,uPx:a,uHot:o},vertexShader:"attribute vec2 aI; uniform float uPx, uShow, uHot; varying float vA, vI, vH; void main(){ vec4 w = modelMatrix * vec4(position, 1.); float f = dot(normalize(w.xyz), normalize(cameraPosition - w.xyz)); vI = aI.x; vH = aI.y < -.5 ? 1. : 1. - step(.5, abs(uHot - aI.y)); vA = smoothstep(.05, .25, f) * smoothstep(.45, .8, uShow); vec4 mv = viewMatrix * w; gl_Position = projectionMatrix * mv; gl_PointSize = (.052 * aI.x + .012 * vH) * 2.4 * uPx * projectionMatrix[1][1] / -mv.z; }",fragmentShader:"varying float vA, vI, vH; uniform float uT; void main(){ float r = length(gl_PointCoord - .5) * 2.; float core = smoothstep(.34, .28, r), t = fract(uT * .45 + vI); float ring = smoothstep(.05, 0., abs(r - .34 - t * .6)) * (1. - t) * step(.9, vI + vH); vec3 c = vI > .9 ? vec3(1., .80, .30) : vI > .5 ? vec3(1., .88, .60) : vec3(.62, .93, .82); gl_FragColor = vec4(c, (core + ring * .8) * vA); }"}));y.frustumCulled=!1,y.renderOrder=4,n.add(y);let L={lon:58,lat:14,vlon:0,drag:!1},M={lon:58,lat:14,dist:3.1,sx:0,sy:0,show:0},E=new N;return{scene:e,cam:t,want:M,st:L,hot:o,places:i,turn(C,I){M.lon-=C*.16,M.lat=Mt(M.lat+I*.12,-28,48),L.vlon=-C*.16},update(C,I,U,k,q){s.value=q?6:C,r.value=It(r.value,M.show,1.7,I),q&&(r.value=M.show),L.drag||(M.lon+=L.vlon*I*22,L.vlon*=Math.exp(-I*3)),L.lon=It(L.lon,M.lon,7,I),L.lat=It(L.lat,M.lat,7,I);let B=q?0:Math.sin(C*.16)*2.2,j=Ei(L.lon+B,L.lat);t.aspect=U/k;let W=M.dist*(1+(1-cn.out(r.value))*.35);t.position.copy(j).multiplyScalar(W),t.up.set(0,1,0),t.lookAt(0,0,0),t.updateProjectionMatrix(),t.projectionMatrix.elements[8]=-M.sx,t.projectionMatrix.elements[9]=-M.sy,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.updateMatrixWorld(),c.material.uniforms.uA.value=U/k;let K=Math.tan(t.fov*_t/2);c.material.uniforms.uC.value.set(M.sx,M.sy,1/Math.sqrt(W*W-1)/K),a.value=k/2*(n.userData.dpr||1),S.forEach((re,ae)=>{re.uOn.value=It(re.uOn.value,o.value===ae?1:0,9,I)})},set dpr(C){n.userData.dpr=C},spot(C,I,U,k={}){let q=C<0?{lon:ts[0],lat:ts[1]}:i[C];E.copy(Ei(q.lon,q.lat));let B=E.dot(t.position.clone().sub(E).normalize());return E.project(t),k.x=(E.x*.5+.5)*I,k.y=(.5-E.y*.5)*U,k.a=En(.04,.25,B)*En(.75,.98,r.value),k}}}var Xc=`float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float h13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(h13(i), h13(i+vec3(1,0,0)), f.x), mix(h13(i+vec3(0,1,0)), h13(i+vec3(1,1,0)), f.x), f.y), mix(mix(h13(i+vec3(0,0,1)), h13(i+vec3(1,0,1)), f.x), mix(h13(i+vec3(0,1,1)), h13(i+vec3(1,1,1)), f.x), f.y), f.z); }`;function bu(i){let e=new nn,t=new yt(22,1,.1,120),n=new Et;e.add(n);let s=i.length,r=[],a=0;i.forEach(le=>{a+=le.h,r.push(a)});let o=a,c=1,l=o+1.15,h=14,f=new Float32Array(h).fill(1e3),u=Array.from({length:h},(le,Oe)=>new N(...i[Math.min(Oe,s-1)].color));r.forEach((le,Oe)=>{f[Oe]=le});let m={value:0},v={value:0},_={value:0},g={value:1},p={uT:m,uFill:v,uPour:_,uTop:{value:f},uCol:{value:u},uHot:{value:0}},S=`uniform float uTop[${h}]; uniform vec3 uCol[${h}]; uniform float uFill, uT, uPour, uHot;
  ${Xc}
  float edge(int i, vec3 p){ float a = atan(p.x, p.z), s = float(i) * 2.7; return .10 * sin(a + s) + .055 * sin(a * 2. + s * 1.7) + .035 * (vn(vec3(p.xz * 2.4, s)) - .5) * 2.; }
  vec3 sand(vec3 p, out float line){ vec3 c = uCol[0]; line = 1.; int k = 0; for (int i = 0; i < ${s}; i++) { float t = uTop[i] + edge(i, p); float d = p.y - t; if (d > 0.) k = i + 1; line = min(line, smoothstep(.0, .016, abs(d))); }
    k = min(k, ${s-1}); for (int i = 0; i < ${s}; i++) if (i == k) c = uCol[i];
    float g = vn(p * 95.) * .55 + vn(p * 41.) * .3 + vn(p * vec3(6., 26., 6.)) * .35; c *= .72 + .46 * g; float sp = step(.985, h13(floor(p * 130.))); return c + sp * .22; }
  float heap(float r, float a){ return .24 * uPour * (1. - r * r) - .07 * r + .02 * sin(a * 3. + uFill * 4.) * r; }`,P=`vec3 lit(vec3 alb, vec3 n){ float k = max(dot(n, normalize(vec3(-.50, .42, .76))), 0.), r = pow(max(dot(n, normalize(vec3(.95, .15, -.25))), 0.), 1.4), b = n.y * .5 + .5; return alb * (vec3(1.30, 1.17, 1.0) * k * 1.06 + vec3(.36, .52, .55) * r * .60 + mix(vec3(.12, .14, .15), vec3(.23, .27, .29), b)); }
  vec3 tone(vec3 c){ c = max(c, 0.); c = c / (1. + c * .32) * 1.10; return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1./2.4)) - .055, step(.0031308, c)); }`,T=new tt(hi(),new Ke({depthTest:!1,depthWrite:!1,uniforms:{uA:{value:1},uX:{value:.3},uT:m,uTint:{value:new N(.1,.3,.3)}},vertexShader:"varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`varying vec2 q; uniform float uA, uX, uT; uniform vec3 uTint; ${Xc} void main(){ vec2 p = vec2((q.x - uX) * uA, q.y); float d = length(p * vec2(1., .62)); vec3 c = mix(vec3(.043, .165, .200), vec3(.022, .080, .110), smoothstep(0., 1.9, d)); c += uTint * exp(-d * d * 2.2) * .30; float beam = smoothstep(.75, 0., abs(p.x + (p.y - 1.) * .42 + .1)) * smoothstep(-1.4, 1., q.y); c += vec3(.26, .36, .34) * beam * .15 * (.8 + .2 * vn(vec3(p * 2., uT * .1))); gl_FragColor = vec4(c + (h12(gl_FragCoord.xy) - .5) / 255., 1.); }`}));T.frustumCulled=!1,T.renderOrder=-9,e.add(T);let R=new ni(c*.955,c*.955,1,128,1,!0).translate(0,.5,0),w=new tt(R,new Ke({uniforms:p,vertexShader:`varying vec3 p, n; ${S} void main(){ vec3 q = position; float a = atan(q.x, q.z); q.y *= max(0., uFill + edge(int(floor(uFill)), vec3(q.x, 0., q.z)) * .5 + heap(1., a)); p = q; n = vec3(normalize(position.xz), 0.).xzy; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,fragmentShader:`varying vec3 p, n; ${S} ${P} void main(){ float l; vec3 c = sand(p, l); c *= .55 + .45 * l; vec3 o = lit(c, normalize(n)); o *= smoothstep(-.1, .55, p.y) * .5 + .5; gl_FragColor = vec4(tone(o), 1.); }`})),d=[],y=[],L=26,M=96;for(let le=0;le<=L;le++)for(let Oe=0;Oe<M;Oe++){let Le=le/L*c*.955,Ve=Oe/M*io;if(d.push(Math.sin(Ve)*Le,0,Math.cos(Ve)*Le),le<L){let ke=le*M+Oe,ut=le*M+(Oe+1)%M;y.push(ke,ke+M,ut,ut,ke+M,ut+M)}}let E=new gt;E.setAttribute("position",new Je(new Float32Array(d),3)),E.setIndex(y);let C=new tt(E,new Ke({side:2,uniforms:p,vertexShader:`varying vec3 p; ${S} void main(){ vec3 q = position; float r = length(q.xz) / .955, a = atan(q.x, q.z); q.y = max(.002, uFill + edge(int(floor(uFill)), vec3(q.x, 0., q.z)) * .5 * r + heap(r, a)); p = q; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,fragmentShader:`varying vec3 p; ${S} ${P} void main(){ float l; vec3 c = sand(p - vec3(0., .05, 0.), l); vec3 n = normalize(cross(dFdx(p), dFdy(p))); if (n.y < 0.) n = -n; float r = length(p.xz); c *= 1. - .35 * smoothstep(.55, .95, r); gl_FragColor = vec4(tone(lit(c, n)), 1.); }`}));w.frustumCulled=C.frustumCulled=!1,n.add(w,C);let I="varying vec3 n, w; varying float y; void main(){ y = position.y; vec4 q = modelMatrix * vec4(position, 1.); w = q.xyz; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * q; }",U=le=>`varying vec3 n, w; varying float y; uniform float uFill; void main(){ vec3 v = normalize(cameraPosition - w), m = normalize(n) * ${le?"-1.":"1."}; vec3 mh = normalize(vec3(m.x, 0., m.z)), vh = normalize(vec3(v.x, 0., v.z)); float f = pow(1. - abs(dot(mh, vh)), 3.); float ang = atan(dot(cross(vh, mh), vec3(0., 1., 0.)), dot(vh, mh));
    float win = smoothstep(.05, .02, abs(ang + .82) - .055) * .85 + smoothstep(.03, .01, abs(ang + .62) - .012) * .5 + smoothstep(.04, .01, abs(ang - .98) - .035) * .42; float air = smoothstep(uFill - .05, uFill + .1, y);
    float a = ${le?"f * .30 + .02 * air":"f * .62 + win * mix(.20, .42, air) + .018"}; vec3 c = mix(vec3(.62, .90, .92), vec3(1.), win); gl_FragColor = vec4(c, a * smoothstep(${(l+.02).toFixed(2)}, ${(l-.25).toFixed(2)}, y)); }`,k=new ni(c,c,l+.12,128,1,!0).translate(0,(l+.12)/2-.12,0),q=[1,0].map(le=>{let Oe=new tt(k,new Ke({uniforms:p,side:le?1:0,transparent:!0,depthWrite:!1,vertexShader:I,fragmentShader:U(le)}));return Oe.renderOrder=le?-2:6,Oe.frustumCulled=!1,n.add(Oe),Oe}),B=new tt(new ni(c*1.03,c*1.05,.16,96).translate(0,-.12,0),new Ke({vertexShader:"varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 n; ${P} void main(){ gl_FragColor = vec4(tone(lit(vec3(.72, .46, .08), normalize(n)) + vec3(1., .8, .4) * pow(max(dot(normalize(n), normalize(vec3(-.5, .5, .75))), 0.), 24.) * .7), 1.); }`}));n.add(B);let j=new tt(new Sn(14,14).rotateX(-Math.PI/2).translate(0,-.2,0),new Ke({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q; void main(){ q = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 q; void main(){ float d = length(q * 7. - vec2(.9, .3)); float s = exp(-max(length(q * 7.) - 1., 0.) * 2.4); vec3 c = vec3(.18, .46, .46) * exp(-d * .7) * .5; gl_FragColor = vec4(c * (1. - s * .7), exp(-d * .55) * .8 * smoothstep(1., .5, length(q))); }"}));j.renderOrder=-4,n.add(j);let W=1500,K=wi(21),re=new Float32Array(W*4);for(let le=0;le<W;le++)re[le*4]=K(),re[le*4+1]=K(),re[le*4+2]=K(),re[le*4+3]=le<W*.72?0:1;let ae=new gt;ae.setAttribute("position",new Je(new Float32Array(W*3),3)),ae.setAttribute("aS",new Je(re,4));let ge=new yn(ae,new Ke({uniforms:{...p,uPx:g,uTopY:{value:l+1.4},uNow:{value:new N(1,1,1)}},transparent:!0,depthWrite:!1,blending:wn,vertexShader:`attribute vec4 aS; uniform float uT, uFill, uPour, uPx, uTopY; varying float vA; void main(){ vec3 p; float y0 = uFill + .24 * uPour;
      if (aS.w < .5) { float t = fract(aS.x + uT * (.85 + .1 * aS.y)); float g = aS.z * 6.283, s = (.022 + .050 * t * t) * sqrt(aS.y); p = vec3(cos(g) * s, mix(uTopY, y0, t * t), sin(g) * s); vA = 1.; }
      else { float t = fract(aS.x + uT * (.7 + aS.y * .6)); float g = aS.z * 6.283, q = t * (.12 + .5 * aS.y); p = vec3(cos(g) * q, y0 - .20 * q * q - .02 + sin(t * 3.14) * .10 * aS.y, sin(g) * q); vA = 1. - t; }
      vA *= uPour; vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = max(1.6, (.017 + .016 * aS.y) * uPx * projectionMatrix[1][1] / -mv.z); }`,fragmentShader:`varying float vA; uniform vec3 uNow; ${P} void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(tone(uNow * 1.25), smoothstep(1., .4, d) * vA); }`}));ge.frustumCulled=!1,ge.renderOrder=3,n.add(ge);let O=new tt(new ni(1,1,1,14,1,!0).translate(0,.5,0),new Ke({uniforms:ge.material.uniforms,transparent:!0,depthWrite:!1,vertexShader:"uniform float uFill, uPour, uTopY; varying vec3 p; varying float k; void main(){ vec3 q = position; k = q.y; float y0 = uFill + .17 * uPour; q.xz *= mix(.052, .024, k) * uPour; q.y = mix(y0, uTopY, k); p = q; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }",fragmentShader:`varying vec3 p; varying float k; uniform float uT, uPour; uniform vec3 uNow; ${Xc} ${P} void main(){ float v = p.y * 1.4 + uT * (7. - 2.5 * k); float g = vn(vec3(p.x * 60., v * 3.2, p.z * 60.)) * .6 + vn(vec3(p.x * 160., v * 11., 3.)) * .4; float a = smoothstep(.22, .62, g + .16) * uPour; gl_FragColor = vec4(tone(uNow * (.70 + .62 * g)), a * .92); }`}));O.frustumCulled=!1,O.renderOrder=2,n.add(O);let Z=130,ee=new Float32Array(Z*4);for(let le=0;le<Z*4;le++)ee[le]=K();let oe=new gt;oe.setAttribute("position",new Je(new Float32Array(Z*3),3)),oe.setAttribute("aS",new Je(ee,4));let se=new yn(oe,new Ke({uniforms:{uT:m,uPx:g,uY:{value:0}},transparent:!0,depthWrite:!1,blending:ai,vertexShader:"attribute vec4 aS; uniform float uT, uPx, uY; varying float vA; void main(){ vec3 p = vec3((aS.x - .5) * 9., uY + (fract(aS.y + uT * .012 * (.4 + aS.w)) - .5) * 6., (aS.z - .5) * 6. + 1.); p.x += sin(uT * .2 + aS.w * 20.) * .3; vA = .5 + .5 * sin(uT * .6 + aS.w * 40.); vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = max(1.5, (.008 + .02 * aS.w * aS.w) * uPx * projectionMatrix[1][1] / -mv.z); }",fragmentShader:"varying float vA; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.8, .9, .8) * smoothstep(1., 0., d) * vA * .28, 1.); }"}));se.frustumCulled=!1,se.renderOrder=7,n.add(se);let Me={t:0,sx:.28,w:5.2,wide:0,turn:0},Ce={t:0,wide:0,turn:0,pour:0},ye=new N,Ge=new N,nt=0;return{scene:e,cam:t,want:Me,tops:r,FULL:o,n:s,update(le,Oe,Le,Ve,ke){m.value=ke?3:le,Ce.t=ke?Me.t:It(Ce.t,Me.t,4.2,Oe),Ce.wide=ke?Me.wide:It(Ce.wide,Me.wide,3.4,Oe),Ce.turn=It(Ce.turn,Me.turn,4,Oe);let ut=Mt(Ce.t,0,s),dt=Math.min(s-1,Math.floor(ut)),kt=(dt?r[dt-1]:0)+(ut-dt)*i[dt].h;v.value=Math.max(.02,kt);let Yt=Math.abs(Ce.t-nt)/Math.max(Oe,.001);nt=Ce.t,Ce.pour=ke?Me.t<s-.02?1:0:It(Ce.pour,ut>=s-.01||ut<.02?0:Mt(.35+Yt*3),5,Oe),_.value=Ce.pour,Ge.copy(u[dt]),ge.material.uniforms.uNow.value.lerp(Ge,ke?1:1-Math.exp(-6*Oe)),T.material.uniforms.uTint.value.lerp(ye.set(Ge.x*.35+.04,Ge.y*.55+.1,Ge.z*.6+.12),ke?1:1-Math.exp(-3*Oe));let Xt=Le<Ve*.8,z=Me.w,Bt=Math.tan(t.fov*_t/2),ct=Le/Ve,lt=Math.max(z/(2*Bt*ct),4.4/(2*Bt)),ue=Math.max((o+2.6)/(2*Bt),Xt?lt*.98:0),vt=jt(lt,ue,Ce.wide),Ie=jt(kt-.25,o*.5+.25,Ce.wide),Ue=(Ce.turn+(ke?0:Math.sin(le*.22)*3))*_t,A=jt(13,5,Ce.wide)*_t;t.aspect=ct,t.position.set(Math.sin(Ue)*Math.cos(A)*vt,Ie+Math.sin(A)*vt,Math.cos(Ue)*Math.cos(A)*vt),t.lookAt(0,Ie,0),t.updateProjectionMatrix(),t.projectionMatrix.elements[8]=-Me.sx,t.projectionMatrix.elements[9]=Xt?-.3:0,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.updateMatrixWorld(),T.material.uniforms.uA.value=ct,T.material.uniforms.uX.value=Me.sx,se.material.uniforms.uY.value=Ie,g.value=Ve/2*(n.userData.dpr||1)},set dpr(le){n.userData.dpr=le},spot(le,Oe,Le,Ve,ke={}){let ut=le?r[le-1]:0;ye.set(0,(ut+r[le])/2,0);let dt=t.matrixWorld.elements;return ye.x+=dt[0]*Oe*c,ye.z+=dt[2]*Oe*c,ye.project(t),ke.x=(ye.x*.5+.5)*Le,ke.y=(.5-ye.y*.5)*Ve,ke.full=Mt((v.value-ut)/i[le].h),ke}}}var m0={silica:[.95,-6.35,1.15],kaolin:[1.7,-7.6,1],minerals:[-2.35,-6,2.6],processors:[2.1,-6.1,2.5],farm:[-2,-7.2,2.3]};function _u(i,e={}){let t=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<620,n=e.small??t,s=n?{dpr:1.75,crust:1024,shade:512,refl:.42,aniso:4}:{dpr:2,crust:2048,shade:1024,refl:.5,aniso:8},r=new Ja({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});r.outputColorSpace=Ft,r.toneMapping=fn,r.autoClear=!1,r.info.autoReset=!0;let a=new nn,o=ru(),c=hu(),l=uu(),h=pu(r,s),f=lu(h.AREA);a.add(c,l,h.mesh,f.root),l.userData.u.uInk.value=Xs("#ffffff"),l.userData.u.uFoot.value=Xs("#ffffff");let u=null,m=!0,v=1,_=1,g=1,p=1,S=0,P=0,T=!0,R="",w=null,d=O=>[O,O,O,O,O],y={shot:{...Zs},mood:["dark","dawn",0],slide:d(0),lift:d(0),hot:d(0),dim:d(0),grow:d(0),lamps:null,rise:0,title:0,titleShift:0,titleFade:1,spin:0,refl:1,wet:null,nudge:1},L={shot:{...Zs},slide:d(0),lift:d(0),hot:d(0),dim:d(0),spin:0,rise:0},M={},E={x:0,y:0,sx:0,sy:0,inside:!1},C={want:y,cur:L,camera:o,renderer:r,island:f,ORDER:qs,small:n,time:0,paused:!1,views:[{name:"island",y0:0,y1:1e5}],extra:M,SHOT:Zs,mixShot:su,MOODS:so,smooth:En,clamp:Mt,lerp:jt,ease:cn,frameHooks:[]};function I(){v=i.clientWidth||innerWidth,_=i.clientHeight||innerHeight;let O=n?24e5:52e5;g=Math.min(devicePixelRatio||1,s.dpr),v*_*g*g>O&&(g=Math.sqrt(O/(v*_))),g*=p,r.setPixelRatio(g),r.setSize(v,_,!1);let Z=r.getDrawingBufferSize(new We);Ze.uRes.value.copy(Z),Ze.uPx.value=Z.y/2,h.resize(Z.x*s.refl,Z.y*s.refl),C.W=v,C.H=_,R=""}let U=0,k=0,q=0;function B(O){++q<40||e.fixed||(U=O>26?U+1:Math.max(0,U-2),U>36&&(U=0,q=0,p>.62?(p*=.82,I()):y.refl&&(y.refl=0,C.lite=!0)))}function j(O){let Z=Math.max(0,O.y0),ee=Math.min(_,O.y1);r.setRenderTarget(null),r.setScissorTest(Z>.5||ee<_-.5),r.setScissor(0,_-ee,v,ee-Z),r.setClearColor(0,1),r.clear()}function W(O){C.time+=C.paused?0:O,Ze.uTime.value=C.time;for(let Z of C.views)if(!(Math.min(_,Z.y1)-Math.max(0,Z.y0)<.5)){if(Z.name==="island")K(O,Z);else if(M[Z.name]){let ee=M[Z.name];ee.dpr=g,ee.update(C.time,O,v,_,C.freeze),j(Z),r.render(ee.scene,ee.cam)}}r.setScissorTest(!1)}function K(O,Z){let ee=e.snap||C.snap,oe=ee?1e3:9;for(let Le of Wc)L.shot[Le]=It(L.shot[Le],y.shot[Le],oe,O);let se=iu(...y.mood);y.wet!=null?h.u.uWet.value=y.wet:h.u.uWet.value=se.wet,E.sx=It(E.sx,E.x,3.2,O),E.sy=It(E.sy,E.y,3.2,O),L.spin=It(L.spin,y.spin,7,O),L.rise=y.rise;let Me="";f.slices.forEach((Le,Ve)=>{L.slide[Ve]=It(L.slide[Ve],y.slide[Ve],ee?1e3:7,O),L.lift[Ve]=It(L.lift[Ve],y.lift[Ve],ee?1e3:7,O),L.hot[Ve]=It(L.hot[Ve],y.hot[Ve],9,O),L.dim[Ve]=It(L.dim[Ve],y.dim[Ve],ee?1e3:6,O);let ke=Le.ready?y.grow[Ve]:0,ut=En(0,.42,ke);Le.slide=L.slide[Ve],Le.lift=L.lift[Ve]-(1-cn.out(ut))*3.4,Le.g.visible=Le.ready&&ke>.002&&(!w||w[Ve]),Le.d.uGrow.value=Mt((ke-.12)/.88),Le.d.uHot.value=L.hot[Ve],Le.d.uDim.value=L.dim[Ve],Le.d.uLampOn.value=(y.lamps?y.lamps[Ve]:se.lamps)*En(.8,1,ke),h.slides[Ve].set(Le.slide,Math.max(0,L.lift[Ve]),Le.g.visible?ut:0,1),Me+=(Le.slide*60|0)+","+(Le.lift*60|0)+","+(ke*90|0)+";"});let Ce=f.plaza;Ce.g.visible=!!Ce.ready&&!w,Ce.d.uGrow.value=1,Ce.d.uDim.value=Math.min(...L.dim),Ce.g.position.y=y.plazaY||0,h.u.uRise.value=Ce.g.visible?1:0;let ye=y.nudge,Ge=o.userData.apply(L.shot,v/_,{az:L.spin-E.sx*3.2*ye,el:E.sy*1.5*ye});Ze.uHz.value.set(L.shot.hz,L.shot.hw,L.shot.sky),Ze.uHaze.value.x+=Ge,Ze.uHaze.value.y+=Ge,u&&(u.birds.visible=y.birds!==!1,u.flock(L.shot.az+L.spin),u.step(C.time,O)),r.setScissorTest(!1),f.place();let nt=Me+(se.az*4|0)+h.u.uRise.value+y.rise;nt!==R&&(R=nt,h.shade(f.flats)),c.userData.follow(o),c.userData.u.uMoon.value=se.moon;let le=l.userData.u;l.visible=y.title>.001&&y.titleFade>.003,le.uShow.value=y.title,le.uShift.value=y.titleShift,le.uFade.value=y.titleFade;let Oe=y.refl&&!C.lite?1:0;h.u.uReflOn.value=Oe,Oe&&h.reflect(a,o,()=>{h.mesh.visible=c.visible=!1,C._t=l.visible,l.visible=!1},()=>{h.mesh.visible=c.visible=!0,l.visible=C._t}),j(Z),r.render(a,o),C.snap=!1}function re(O){if(S=requestAnimationFrame(re),!m||!T||document.hidden||!C.views.some(oe=>Math.min(_,oe.y1)-Math.max(0,oe.y0)>.5)){P=O;for(let oe of C.idleHooks)oe(C);return}let Z=O-P;P=O;let ee=Math.min(.05,Math.max(.001,Z/1e3));for(let oe of C.frameHooks)oe(C,ee,O);W(ee);for(let oe of C.afterHooks||[])oe(C,ee,O);Z<400&&B(Z)}let ae=new N,ge=new it;return Object.assign(C,{resize:I,afterHooks:[],idleHooks:[],open(O,Z){return M[O]||(M[O]=O==="globe"?xu(Z):bu(Z))},start(){S||(P=performance.now(),S=requestAnimationFrame(re))},stop(){cancelAnimationFrame(S),S=0},setSeen(O){T=O},get seen(){return T},still(O=0,Z=1){for(let ee=0;ee<Z;ee++){for(let oe of C.frameHooks)oe(C,1/60,0);W(1/60)}O&&(C.time=O,W(.001))},point(O,Z,ee=!0){E.x=Mt(O/v*2-1,-1,1),E.y=Mt(Z/_*2-1,-1,1),E.inside=ee},unpoint(){E.x=E.y=0,E.inside=!1},pick(O,Z){ae.set(O/v*2-1,1-Z/_*2,.5).unproject(o).sub(o.position).normalize();for(let ee of[1.4,.2,-1.4]){let oe=(ee-o.position.y)/ae.y;if(oe<0)continue;let se=o.position.x+ae.x*oe,Me=o.position.z+ae.z*oe,Ce=Math.hypot(se,Me);if(Ce>2.75&&Ce<(ee>1?8.8:10.15))return(Math.round(Math.atan2(se,Me)/Ai)%5+5)%5}return-1},anchor(O,Z={},ee=0){let oe=f.slices[O],se=m0[qs[O]];return ae.copy(Qt(se)),ae.y+=ee,ae.applyMatrix4(oe.g.matrixWorld),ge.set(ae.x,ae.y,ae.z,1).applyMatrix4(o.matrixWorldInverse).applyMatrix4(o.projectionMatrix),Z.x=(ge.x/ge.w*.5+.5)*v,Z.y=(.5-ge.y/ge.w*.5)*_,Z.front=ge.w>0,Z},spot(O,Z={}){return ge.set(O[0],O[1],O[2],1).applyMatrix4(o.matrixWorldInverse).applyMatrix4(o.projectionMatrix),Z.x=(ge.x/ge.w*.5+.5)*v,Z.y=(.5-ge.y/ge.w*.5)*_,Z.front=ge.w>0,Z},only(O){w=O},headline:l.userData,rgb:Xs,salt:h,async load(O,Z=()=>{}){let ee=e.base||"assets/world/",oe=no(ee,"parts"),se=async()=>new Promise(ye=>setTimeout(ye,0)),Me=e.noPlaza?null:no(ee,"plaza"),Ce=O.map(async ye=>{let Ge=e.files&&e.files[ye]||ye,[nt,le]=await Promise.all([no(ee,Ge,n),eu(ee,Ge,n,s.aniso)]);Z(ye,.7),r.initTexture(le.col),await se(),r.initTexture(le.lig),f.addSlice(ye,nt,le),u||(u=gu(f,await oe,n)),u.birds.parent||a.add(u.birds),u.wake(ye),R="",Z(ye,1),await se()});Me&&Ce.push(Me.then(ye=>{f.addPlaza(ye),R=""})),await Promise.all(Ce);try{await r.compileAsync(a,o)}catch{r.compile(a,o)}return C},dispose(){m=!1,cancelAnimationFrame(S),r.dispose()}}),i.addEventListener("webglcontextlost",O=>{O.preventDefault(),m=!1,e.onLost&&e.onLost()}),I(),C}window.GGWorld={create:_u,three:"188"};})();
