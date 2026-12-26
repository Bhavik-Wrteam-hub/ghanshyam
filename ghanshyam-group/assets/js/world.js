/* The 3D world. Built from tools/world/src (do not edit here). Uses three.js (MIT, threejs.org) and meshoptimizer (MIT). */
(()=>{var jl=0,ic=1,Yl=2;var Vs=1,Kl=2,ts=3,pn=0,Vt=1,en=2,wn=0,Tn=1,di=2,sc=3,rc=4,ns=5;var Ei=100,Jl=101,Ql=102,$l=103,ga=104,va=200,is=201,eh=202,th=203,ac=204,oc=205,nh=206,ih=207,sh=208,rh=209,ah=210,oh=211,ch=212,lh=213,hh=214,Ur=0,zr=1,kr=2,Zi=3,Br=4,Vr=5,Gr=6,Wr=7,cc=0,uh=1,dh=2,mn=0,lc=1,hc=2,uc=3,dc=4,fc=5,pc=6,mc=7;var gc=300,Qn=301,fi=302,Gs=303,Ws=304,wi=1e3,dn=1001,Hr=1002,St=1003,xa=1004;var vc=1005;var Tt=1006,fh=1007;var gn=1008;var Gt=1009,xc=1010,bc=1011,ss=1012,ba=1013,An=1014,cn=1015,ln=1016,_a=1017,ya=1018,Ri=1020,_c=35902,yc=35899,Sc=1021,Mc=1022,En=1023,Nn=1026,zn=1027,Sa=1028,Ma=1029,pi=1030,wa=1031;var Ta=1033,Hs=33776,qs=33777,Xs=33778,Zs=33779,Aa=35840,Ea=35841,Ra=35842,Ca=35843,Pa=36196,Ia=37492,La=37496,Da=37488,Na=37489,js=37490,Fa=37491,Oa=37808,Ua=37809,za=37810,ka=37811,Ba=37812,Va=37813,Ga=37814,Wa=37815,Ha=37816,qa=37817,Xa=37818,Za=37819,ja=37820,Ya=37821,Ka=36492,Ja=36494,Qa=36495,$a=36283,eo=36284,Ys=36285,to=36286;var xs=2300,qr=2301,Fr=2302,Ko=2303,Jo=2400,Qo=2401,$o=2402;var ph=3200;var wc=0,mh=1,Qt="",zt="srgb",bs="srgb-linear",_s="linear",lt="srgb";var Or=7680;var gh=519,vh=512,xh=513,bh=514,Tc=515,_h=516,yh=517,Ac=518,Ec=519,Sh=35044;var Rc="300 es",fn=2e3,ys=2001;function Gu(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Wu={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Wu.Float16Array=Float16Array);function Hu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ss(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mh(){let i=Ss("canvas");return i.style.display="block",i}var xl={},ji=null;function Cc(...i){let e="THREE."+i.shift();ji?ji("log",e,...i):console.log(e,...i)}function wh(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ge(...i){i=wh(i);let e="THREE."+i.shift();if(ji)ji("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ve(...i){i=wh(i);let e="THREE."+i.shift();if(ji)ji("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Dn(...i){let e=i.join(" ");e in xl||(xl[e]=!0,Ge(...i))}function Th(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Ah={[Ur]:Ur,[kr]:Gr,[Br]:Br,[Zi]:Vr,[zr]:zr,[Gr]:kr,[Wr]:Wr,[Vr]:Zi},Fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wo=Math.PI/180,Xr=180/Math.PI;function Ks(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function qu(i,e){return(i%e+e)%e}function To(i,e,t){return(1-t)*i+t*e}function no(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Pc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Zu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Pc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Oc=class Oc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Oc.prototype.isVector2=!0;var Le=Oc,On=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],p=n[s+3],u=r[a+0],f=r[a+1],v=r[a+2],b=r[a+3];if(p!==b||c!==u||l!==f||h!==v){let g=c*u+l*f+h*v+p*b;g<0&&(u=-u,f=-f,v=-v,b=-b,g=-g);let m=1-o;if(g<.9995){let x=Math.acos(g),T=Math.sin(x);m=Math.sin(m*x)/T,o=Math.sin(o*x)/T,c=c*m+u*o,l=l*m+f*o,h=h*m+v*o,p=p*m+b*o}else{c=c*m+u*o,l=l*m+f*o,h=h*m+v*o,p=p*m+b*o;let x=1/Math.sqrt(c*c+l*l+h*h+p*p);c*=x,l*=x,h*=x,p*=x}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=p}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],p=r[a],u=r[a+1],f=r[a+2],v=r[a+3];return e[t]=o*v+h*p+c*f-l*u,e[t+1]=c*v+h*u+l*p-o*f,e[t+2]=l*v+h*f+o*u-c*p,e[t+3]=h*v-o*p-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),p=o(r/2),u=c(n/2),f=c(s/2),v=c(r/2);switch(a){case"XYZ":this._x=u*h*p+l*f*v,this._y=l*f*p-u*h*v,this._z=l*h*v+u*f*p,this._w=l*h*p-u*f*v;break;case"YXZ":this._x=u*h*p+l*f*v,this._y=l*f*p-u*h*v,this._z=l*h*v-u*f*p,this._w=l*h*p+u*f*v;break;case"ZXY":this._x=u*h*p-l*f*v,this._y=l*f*p+u*h*v,this._z=l*h*v+u*f*p,this._w=l*h*p-u*f*v;break;case"ZYX":this._x=u*h*p-l*f*v,this._y=l*f*p+u*h*v,this._z=l*h*v-u*f*p,this._w=l*h*p+u*f*v;break;case"YZX":this._x=u*h*p+l*f*v,this._y=l*f*p+u*h*v,this._z=l*h*v-u*f*p,this._w=l*h*p-u*f*v;break;case"XZY":this._x=u*h*p-l*f*v,this._y=l*f*p-u*h*v,this._z=l*h*v+u*f*p,this._w=l*h*p+u*f*v;break;default:Ge("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],p=t[10],u=n+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+n*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Uc=class Uc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bl.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*n),h=2*(o*t-r*s),p=2*(r*n-a*t);return this.x=t+c*l+a*p-o*h,this.y=n+c*h+o*l-r*p,this.z=s+c*p+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ao.copy(this).projectOnVector(e),this.sub(Ao)}reflect(e){return this.sub(Ao.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Uc.prototype.isVector3=!0;var N=Uc,Ao=new N,bl=new On,zc=class zc{constructor(e,t,n,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l)}set(e,t,n,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],p=n[7],u=n[2],f=n[5],v=n[8],b=s[0],g=s[3],m=s[6],x=s[1],T=s[4],w=s[7],A=s[2],M=s[5],d=s[8];return r[0]=a*b+o*x+c*A,r[3]=a*g+o*T+c*M,r[6]=a*m+o*w+c*d,r[1]=l*b+h*x+p*A,r[4]=l*g+h*T+p*M,r[7]=l*m+h*w+p*d,r[2]=u*b+f*x+v*A,r[5]=u*g+f*T+v*M,r[8]=u*m+f*w+v*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=h*a-o*l,u=o*c-h*r,f=l*r-a*c,v=t*p+n*u+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/v;return e[0]=p*b,e[1]=(s*l-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*c)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*c-l*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return Dn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Eo.makeScale(e,t)),this}rotate(e){return Dn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Eo.makeRotation(-e)),this}translate(e,t){return Dn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};zc.prototype.isMatrix3=!0;var qe=zc,Eo=new qe,_l=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yl=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ju(){let i={enabled:!0,workingColorSpace:bs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=jn(s.r),s.g=jn(s.g),s.b=jn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=Xi(s.r),s.g=Xi(s.g),s.b=Xi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Qt?_s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[bs]:{primaries:e,whitePoint:n,transfer:_s,toXYZ:_l,fromXYZ:yl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:_l,fromXYZ:yl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),i}var tt=ju();function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Li,Zr=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Li===void 0&&(Li=Ss("canvas")),Li.width=e.width,Li.height=e.height;let s=Li.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Li}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ss("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(jn(t[n]/255)*255):t[n]=jn(t[n]);return{data:t,width:e.width,height:e.height}}else return Ge("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Yu=0,Yi=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ro(s[a].image)):r.push(Ro(s[a]))}else r=Ro(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ge("Texture: Unable to serialize Texture."),{})}var Ku=0,Co=new N,kt=class i extends Fn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=dn,s=dn,r=Tt,a=gn,o=En,c=Gt,l=i.DEFAULT_ANISOTROPY,h=Qt){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Ks(),this.name="",this.source=new Yi(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Co).x}get height(){return this.source.getSize(Co).y}get depth(){return this.source.getSize(Co).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ge(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case dn:e.x=e.x<0?0:1;break;case Hr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case dn:e.y=e.y<0?0:1;break;case Hr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=gc;kt.DEFAULT_ANISOTROPY=1;var kc=class kc{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Je(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],h=c[4],p=c[8],u=c[1],f=c[5],v=c[9],b=c[2],g=c[6],m=c[10];if(Math.abs(h-u)<.01&&Math.abs(p-b)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(p+b)<.1&&Math.abs(v+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(l+1)/2,w=(f+1)/2,A=(m+1)/2,M=(h+u)/4,d=(p+b)/4,_=(v+g)/4;return T>w&&T>A?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=M/n,r=d/n):w>A?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=M/s,r=_/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=d/r,s=_/r),this.set(n,s,r,t),this}let x=Math.sqrt((g-v)*(g-v)+(p-b)*(p-b)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(g-v)/x,this.y=(p-b)/x,this.z=(u-h)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};kc.prototype.isVector4=!0;var it=kc,jr=class extends Fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new kt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],c=o.images?o.images[0]:o.image;c.width=e,c.height=t,c.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Yi(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ot=class extends jr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ms=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Yr=class extends kt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=St,this.minFilter=St,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ma=class ma{constructor(e,t,n,s,r,a,o,c,l,h,p,u,f,v,b,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,c,l,h,p,u,f,v,b,g)}set(e,t,n,s,r,a,o,c,l,h,p,u,f,v,b,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=p,m[14]=u,m[3]=f,m[7]=v,m[11]=b,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ma().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Di.setFromMatrixColumn(e,0).length(),r=1/Di.setFromMatrixColumn(e,1).length(),a=1/Di.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),p=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*p,v=o*h,b=o*p;t[0]=c*h,t[4]=-c*p,t[8]=l,t[1]=f+v*l,t[5]=u-b*l,t[9]=-o*c,t[2]=b-u*l,t[6]=v+f*l,t[10]=a*c}else if(e.order==="YXZ"){let u=c*h,f=c*p,v=l*h,b=l*p;t[0]=u+b*o,t[4]=v*o-f,t[8]=a*l,t[1]=a*p,t[5]=a*h,t[9]=-o,t[2]=f*o-v,t[6]=b+u*o,t[10]=a*c}else if(e.order==="ZXY"){let u=c*h,f=c*p,v=l*h,b=l*p;t[0]=u-b*o,t[4]=-a*p,t[8]=v+f*o,t[1]=f+v*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let u=a*h,f=a*p,v=o*h,b=o*p;t[0]=c*h,t[4]=v*l-f,t[8]=u*l+b,t[1]=c*p,t[5]=b*l+u,t[9]=f*l-v,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let u=a*c,f=a*l,v=o*c,b=o*l;t[0]=c*h,t[4]=b-u*p,t[8]=v*p+f,t[1]=p,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*p+v,t[10]=u-b*p}else if(e.order==="XZY"){let u=a*c,f=a*l,v=o*c,b=o*l;t[0]=c*h,t[4]=-p,t[8]=l*h,t[1]=u*p+b,t[5]=a*h,t[9]=f*p-v,t[2]=v*p-f,t[6]=o*h,t[10]=b*p+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ju,e,Qu)}lookAt(e,t,n){let s=this.elements;return nn.subVectors(e,t),nn.lengthSq()===0&&(nn.z=1),nn.normalize(),ni.crossVectors(n,nn),ni.lengthSq()===0&&(Math.abs(n.z)===1?nn.x+=1e-4:nn.z+=1e-4,nn.normalize(),ni.crossVectors(n,nn)),ni.normalize(),or.crossVectors(nn,ni),s[0]=ni.x,s[4]=or.x,s[8]=nn.x,s[1]=ni.y,s[5]=or.y,s[9]=nn.y,s[2]=ni.z,s[6]=or.z,s[10]=nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],p=n[5],u=n[9],f=n[13],v=n[2],b=n[6],g=n[10],m=n[14],x=n[3],T=n[7],w=n[11],A=n[15],M=s[0],d=s[4],_=s[8],P=s[12],E=s[1],U=s[5],I=s[9],F=s[13],V=s[2],W=s[6],O=s[10],L=s[14],G=s[3],k=s[7],Y=s[11],se=s[15];return r[0]=a*M+o*E+c*V+l*G,r[4]=a*d+o*U+c*W+l*k,r[8]=a*_+o*I+c*O+l*Y,r[12]=a*P+o*F+c*L+l*se,r[1]=h*M+p*E+u*V+f*G,r[5]=h*d+p*U+u*W+f*k,r[9]=h*_+p*I+u*O+f*Y,r[13]=h*P+p*F+u*L+f*se,r[2]=v*M+b*E+g*V+m*G,r[6]=v*d+b*U+g*W+m*k,r[10]=v*_+b*I+g*O+m*Y,r[14]=v*P+b*F+g*L+m*se,r[3]=x*M+T*E+w*V+A*G,r[7]=x*d+T*U+w*W+A*k,r[11]=x*_+T*I+w*O+A*Y,r[15]=x*P+T*F+w*L+A*se,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],p=e[6],u=e[10],f=e[14],v=e[3],b=e[7],g=e[11],m=e[15],x=c*f-l*u,T=o*f-l*p,w=o*u-c*p,A=a*f-l*h,M=a*u-c*h,d=a*p-o*h;return t*(b*x-g*T+m*w)-n*(v*x-g*A+m*M)+s*(v*T-b*A+m*d)-r*(v*w-b*M+g*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-n*(r*h-o*c)+s*(r*l-a*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],p=e[9],u=e[10],f=e[11],v=e[12],b=e[13],g=e[14],m=e[15],x=t*o-n*a,T=t*c-s*a,w=t*l-r*a,A=n*c-s*o,M=n*l-r*o,d=s*l-r*c,_=h*b-p*v,P=h*g-u*v,E=h*m-f*v,U=p*g-u*b,I=p*m-f*b,F=u*m-f*g,V=x*F-T*I+w*U+A*E-M*P+d*_;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/V;return e[0]=(o*F-c*I+l*U)*W,e[1]=(s*I-n*F-r*U)*W,e[2]=(b*d-g*M+m*A)*W,e[3]=(u*M-p*d-f*A)*W,e[4]=(c*E-a*F-l*P)*W,e[5]=(t*F-s*E+r*P)*W,e[6]=(g*w-v*d-m*T)*W,e[7]=(h*d-u*w+f*T)*W,e[8]=(a*I-o*E+l*_)*W,e[9]=(n*E-t*I-r*_)*W,e[10]=(v*M-b*w+m*x)*W,e[11]=(p*w-h*M-f*x)*W,e[12]=(o*P-a*U-c*_)*W,e[13]=(t*U-n*P+s*_)*W,e[14]=(b*T-v*A-g*x)*W,e[15]=(h*A-p*T+u*x)*W,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,p=o+o,u=r*l,f=r*h,v=r*p,b=a*h,g=a*p,m=o*p,x=c*l,T=c*h,w=c*p,A=n.x,M=n.y,d=n.z;return s[0]=(1-(b+m))*A,s[1]=(f+w)*A,s[2]=(v-T)*A,s[3]=0,s[4]=(f-w)*M,s[5]=(1-(u+m))*M,s[6]=(g+x)*M,s[7]=0,s[8]=(v+T)*d,s[9]=(g-x)*d,s[10]=(1-(u+b))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Di.set(s[0],s[1],s[2]).length(),o=Di.set(s[4],s[5],s[6]).length(),c=Di.set(s[8],s[9],s[10]).length();r<0&&(a=-a),bn.copy(this);let l=1/a,h=1/o,p=1/c;return bn.elements[0]*=l,bn.elements[1]*=l,bn.elements[2]*=l,bn.elements[4]*=h,bn.elements[5]*=h,bn.elements[6]*=h,bn.elements[8]*=p,bn.elements[9]*=p,bn.elements[10]*=p,t.setFromRotationMatrix(bn),n.x=a,n.y=o,n.z=c,this}makePerspective(e,t,n,s,r,a,o=fn,c=!1){let l=this.elements,h=2*r/(t-e),p=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),v,b;if(c)v=r/(a-r),b=a*r/(a-r);else if(o===fn)v=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===ys)v=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=p,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=b,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=fn,c=!1){let l=this.elements,h=2/(t-e),p=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),v,b;if(c)v=1/(a-r),b=a/(a-r);else if(o===fn)v=-2/(a-r),b=-(a+r)/(a-r);else if(o===ys)v=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=p,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=v,l[14]=b,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};ma.prototype.isMatrix4=!0;var ot=ma,Di=new N,bn=new ot,Ju=new N(0,0,0),Qu=new N(1,1,1),ni=new N,or=new N,nn=new N,Sl=new ot,Ml=new On,ai=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],p=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Je(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ge("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sl,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var ws=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},$u=0,wl=new N,Ni=new On,Wn=new ot,cr=new N,ds=new N,ed=new N,td=new On,Tl=new N(1,0,0),Al=new N(0,1,0),El=new N(0,0,1),Rl={type:"added"},nd={type:"removed"},Fi={type:"childadded",child:null},Po={type:"childremoved",child:null},Io=!0,Lo=!0,$t=class i extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$u++}),this.uuid=Ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new N,t=new ai,n=new On,s=new N(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new qe}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Io,this.matrixWorldAutoUpdate=Lo,this.matrixWorldNeedsUpdate=!1,this.layers=new ws,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.multiply(Ni),this}rotateOnWorldAxis(e,t){return Ni.setFromAxisAngle(e,t),this.quaternion.premultiply(Ni),this}rotateX(e){return this.rotateOnAxis(Tl,e)}rotateY(e){return this.rotateOnAxis(Al,e)}rotateZ(e){return this.rotateOnAxis(El,e)}translateOnAxis(e,t){return wl.copy(e).applyQuaternion(this.quaternion),this.position.add(wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Tl,e)}translateY(e){return this.translateOnAxis(Al,e)}translateZ(e){return this.translateOnAxis(El,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?cr.copy(e):cr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(ds,cr,this.up):Wn.lookAt(cr,ds,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),Ni.setFromRotationMatrix(Wn),this.quaternion.premultiply(Ni.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ve("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rl),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null):Ve("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(nd),Po.child=e,this.dispatchEvent(Po),Po.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rl),Fi.child=e,this.dispatchEvent(Fi),Fi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,e,ed),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ds,td,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let p=c[l];r(e.shapes,p)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),p=a(e.shapes),u=a(e.skeletons),f=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Io=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Dn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Lo=e}};$t.DEFAULT_UP=new N(0,1,0);var bt=class extends $t{constructor(){super(),this.isGroup=!0,this.type="Group"}},id={type:"move"},Ki=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new bt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new bt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new bt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let b of e.hand.values()){let g=t.getJointPose(b,n),m=this._getHandJoint(l,b);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],p=l.joints["thumb-tip"],u=h.position.distanceTo(p.position),f=.02,v=.005;l.inputState.pinching&&u>f+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(id)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new bt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_n={h:0,s:0,l:0},bi={h:0,s:0,l:0};function Do(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var nt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=qu(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Do(a,r,e+1/3),this.g=Do(a,r,e),this.b=Do(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t=zt){function n(r){r!==void 0&&parseFloat(r)<1&&Ge("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ge("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ge("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let n=Eh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ge("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=jn(e.r),this.g=jn(e.g),this.b=jn(e.b),this}copyLinearToSRGB(e){return this.r=Xi(e.r),this.g=Xi(e.g),this.b=Xi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return tt.workingToColorSpace(jt.copy(this),e),Math.round(Je(jt.r*255,0,255))*65536+Math.round(Je(jt.g*255,0,255))*256+Math.round(Je(jt.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(jt.copy(this),t);let n=jt.r,s=jt.g,r=jt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let p=a-o;switch(l=h<=.5?p/(a+o):p/(2-a-o),a){case n:c=(s-r)/p+(s<r?6:0);break;case s:c=(r-n)/p+2;break;case r:c=(n-s)/p+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(jt.copy(this),t),e.r=jt.r,e.g=jt.g,e.b=jt.b,e}getStyle(e=zt){tt.workingToColorSpace(jt.copy(this),e);let t=jt.r,n=jt.g,s=jt.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(_n),this.setHSL(_n.h+e,_n.s+t,_n.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(bi),_n.s===0&&(_n.h=bi.h),bi.s===0&&(bi.h=_n.h);let n=To(_n.h,bi.h,t),s=To(_n.s,bi.s,t),r=To(_n.l,bi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},jt=new nt;nt.NAMES=Eh;var Jt=class extends $t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yn=new N,Hn=new N,No=new N,qn=new N,Oi=new N,Ui=new N,Cl=new N,Fo=new N,Oo=new N,Uo=new N,zo=new it,ko=new it,Bo=new it,Ts=class i{constructor(e=new N,t=new N,n=new N){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yn.subVectors(e,t),s.cross(yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yn.subVectors(s,t),Hn.subVectors(n,t),No.subVectors(e,t);let a=yn.dot(yn),o=yn.dot(Hn),c=yn.dot(No),l=Hn.dot(Hn),h=Hn.dot(No),p=a*l-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,f=(l*c-o*h)*u,v=(a*h-o*c)*u;return r.set(1-f-v,v,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,n,s,r,a,o,c){return this.getBarycoord(e,t,n,s,qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,qn.x),c.addScaledVector(a,qn.y),c.addScaledVector(o,qn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,a){return zo.setScalar(0),ko.setScalar(0),Bo.setScalar(0),zo.fromBufferAttribute(e,t),ko.fromBufferAttribute(e,n),Bo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(zo,r.x),a.addScaledVector(ko,r.y),a.addScaledVector(Bo,r.z),a}static isFrontFacing(e,t,n,s){return yn.subVectors(n,t),Hn.subVectors(e,t),yn.cross(Hn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),yn.cross(Hn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Oi.subVectors(s,n),Ui.subVectors(r,n),Fo.subVectors(e,n);let c=Oi.dot(Fo),l=Ui.dot(Fo);if(c<=0&&l<=0)return t.copy(n);Oo.subVectors(e,s);let h=Oi.dot(Oo),p=Ui.dot(Oo);if(h>=0&&p<=h)return t.copy(s);let u=c*p-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(n).addScaledVector(Oi,a);Uo.subVectors(e,r);let f=Oi.dot(Uo),v=Ui.dot(Uo);if(v>=0&&f<=v)return t.copy(r);let b=f*l-c*v;if(b<=0&&l>=0&&v<=0)return o=l/(l-v),t.copy(n).addScaledVector(Ui,o);let g=h*v-f*p;if(g<=0&&p-h>=0&&f-v>=0)return Cl.subVectors(r,s),o=(p-h)/(p-h+(f-v)),t.copy(s).addScaledVector(Cl,o);let m=1/(g+b+u);return a=b*m,o=u*m,t.copy(n).addScaledVector(Oi,a).addScaledVector(Ui,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Un=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Sn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Sn):Sn.fromBufferAttribute(r,a),Sn.applyMatrix4(e.matrixWorld),this.expandByPoint(Sn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lr.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lr.copy(n.boundingBox)),lr.applyMatrix4(e.matrixWorld),this.union(lr)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Sn),Sn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(fs),hr.subVectors(this.max,fs),zi.subVectors(e.a,fs),ki.subVectors(e.b,fs),Bi.subVectors(e.c,fs),!Vo(sd,zi,ki,Bi,hr)))return!1;ii.subVectors(ki,zi),si.subVectors(Bi,ki),_i.subVectors(zi,Bi);let t=[0,-ii.z,ii.y,0,-si.z,si.y,0,-_i.z,_i.y,ii.z,0,-ii.x,si.z,0,-si.x,_i.z,0,-_i.x,-ii.y,ii.x,0,-si.y,si.x,0,-_i.y,_i.x,0];return Vo(t,zi,ki,Bi,hr)?(ur.crossVectors(ii,si),t=[ur.x,ur.y,ur.z],Vo(t,zi,ki,Bi,hr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Xn=[new N,new N,new N,new N,new N,new N,new N,new N],Sn=new N,lr=new Un,zi=new N,ki=new N,Bi=new N,ii=new N,si=new N,_i=new N,fs=new N,hr=new N,ur=new N,yi=new N,sd=[1,0,0,0,1,0,0,0,1];function Vo(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yi.fromArray(i,r);let o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),c=e.dot(yi),l=t.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Pt=new N,dr=new Le,rd=0,Qe=class extends Fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=cn,this.version=0,this._normalizationScale=e!==void 0?Pc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix3(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyMatrix4(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.applyNormalMatrix(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Pt.fromBufferAttribute(this,t),Pt.transformDirection(e),this.setXYZ(t,Pt.x,Pt.y,Pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Xu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Zu(e,this.array)}};var As=class extends Qe{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Es=class extends Qe{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var ht=class extends Qe{constructor(e,t,n){super(new Float32Array(e),t,n)}},ad=new Un,ps=new N,Go=new N,Yn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):ad.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ps.subVectors(e,this.center);let t=ps.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ps.copy(e.center).add(Go)),this.expandByPoint(ps.copy(e.center).sub(Go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},od=0,un=new ot,Wo=new $t,Vi=new N,sn=new Un,ms=new Un,In=new N,fr=new N,pr=new N,ut=class i extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:od++}),this.uuid=Ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Gu(e)?Es:As)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return un.makeRotationFromQuaternion(e),this.applyMatrix4(un),this}rotateX(e){return un.makeRotationX(e),this.applyMatrix4(un),this}rotateY(e){return un.makeRotationY(e),this.applyMatrix4(un),this}rotateZ(e){return un.makeRotationZ(e),this.applyMatrix4(un),this}translate(e,t,n){return un.makeTranslation(e,t,n),this.applyMatrix4(un),this}scale(e,t,n){return un.makeScale(e,t,n),this.applyMatrix4(un),this}lookAt(e){return Wo.lookAt(e),Wo.updateMatrix(),this.applyMatrix4(Wo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vi).negate(),this.translate(Vi.x,Vi.y,Vi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ht(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ge("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];sn.setFromBufferAttribute(r),this.morphTargetsRelative?(fr.addVectors(this.boundingBox.min,sn.min),pr.addVectors(this.boundingBox.max,sn.max),this.boundingBox.expandByPoint(fr),this.boundingBox.expandByPoint(pr)):(this.boundingBox.expandByPoint(sn.min),this.boundingBox.expandByPoint(sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ve('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ve("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let n=this.boundingSphere.center;if(sn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];ms.setFromBufferAttribute(o),this.morphTargetsRelative?(fr.addVectors(sn.min,ms.min),pr.addVectors(sn.max,ms.max),sn.expandByPoint(fr),sn.expandByPoint(pr)):(sn.expandByPoint(ms.min),sn.expandByPoint(ms.max))}sn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)In.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(In));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)In.fromBufferAttribute(o,l),c&&(Vi.fromBufferAttribute(e,l),In.add(Vi)),s=Math.max(s,n.distanceToSquared(In))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ve('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ve("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Qe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(n.count);for(let P=0;P<n.count;P++)o[P]=new N,c[P]=new N;let h=new N,p=new N,u=new N,f=new Le,v=new Le,b=new Le,g=new N,m=new N;function x(P,E,U){l[P]=l[E]=l[U]=1,h.fromBufferAttribute(n,P),p.fromBufferAttribute(n,E),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,P),v.fromBufferAttribute(r,E),b.fromBufferAttribute(r,U),p.sub(h),u.sub(h),v.sub(f),b.sub(f);let I=1/(v.x*b.y-b.x*v.y);isFinite(I)&&(g.copy(p).multiplyScalar(b.y).addScaledVector(u,-v.y).multiplyScalar(I),m.copy(u).multiplyScalar(v.x).addScaledVector(p,-b.x).multiplyScalar(I),o[P].add(g),o[E].add(g),o[U].add(g),c[P].add(m),c[E].add(m),c[U].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let P=0,E=T.length;P<E;++P){let U=T[P],I=U.start,F=U.count;for(let V=I,W=Math.min(e.count,I+F);V<W;V+=3)x(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let w=new N,A=new N,M=new N,d=new N;function _(P){M.fromBufferAttribute(s,P),d.copy(M);let E=o[P];w.copy(E),w.sub(M.multiplyScalar(M.dot(E))).normalize(),w.lengthSq()===0&&(Math.abs(d.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(d,w).normalize()),A.crossVectors(d,E);let I=A.dot(c[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,I)}for(let P=0,E=n.count;P<E;++P)l[P]&&_(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Qe(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,p=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){let v=e.getX(u+0),b=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,g),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),o.fromBufferAttribute(n,v),c.fromBufferAttribute(n,b),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(b,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),p.subVectors(s,r),h.cross(p),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)In.fromBufferAttribute(e,t),In.normalize(),e.setXYZ(t,In.x,In.y,In.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,p=o.normalized,u=new l.constructor(c.length*h),f=0,v=0;for(let b=0,g=c.length;b<g;b++){o.isInterleavedBufferAttribute?f=c[b]*o.data.stride+o.offset:f=c[b]*h;for(let m=0;m<h;m++)u[v++]=l[f++]}return new Qe(u,h,p)}if(this.index===null)return Ge("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,p=l.length;h<p;h++){let u=l[h],f=e(u,n);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let p=0,u=l.length;p<u;p++){let f=l[p];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],p=r[l];for(let u=0,f=p.length;u<f;u++)h.push(p[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let p=a[l];this.addGroup(p.start,p.count,p.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ho=new N,cd=new N,ld=new qe,rn=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ho.subVectors(n,t).cross(cd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ho),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ld.getNormalMatrix(e),s=this.coplanarPoint(Ho).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},hd=0,oi=class extends Fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=Ks(),this.name="",this.type="Material",this.blending=Tn,this.side=pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ac,this.blendDst=oc,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new nt(0,0,0),this.blendAlpha=0,this.depthFunc=Zi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Or,this.stencilZFail=Or,this.stencilZPass=Or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ge(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ge(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new nt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Zn=new N,qo=new N,mr=new N,gr=new N,Rs=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zn.copy(this.origin).addScaledVector(this.direction,t),Zn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){qo.copy(e).add(t).multiplyScalar(.5),mr.copy(t).sub(e).normalize(),gr.copy(this.origin).sub(qo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(mr),o=gr.dot(this.direction),c=-gr.dot(mr),l=gr.lengthSq(),h=Math.abs(1-a*a),p,u,f,v;if(h>0)if(p=a*c-o,u=a*o-c,v=r*h,p>=0)if(u>=-v)if(u<=v){let b=1/h;p*=b,u*=b,f=p*(p+a*u+2*o)+u*(a*p+u+2*c)+l}else u=r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*c)+l;else u=-r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*c)+l;else u<=-v?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-c),r),f=-p*p+u*(u+2*c)+l):u<=v?(p=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-c),r),f=-p*p+u*(u+2*c)+l);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(qo).addScaledVector(mr,u),f}intersectSphere(e,t){if(e.radius<0)return null;Zn.subVectors(e.center,this.origin);let n=Zn.dot(this.direction),s=Zn.dot(Zn)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,p=1/this.direction.z,u=this.origin;return l>=0?(n=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(n=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(e.min.z-u.z)*p,c=(e.max.z-u.z)*p):(o=(e.max.z-u.z)*p,c=(e.min.z-u.z)*p),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Zn)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,p=e.x-a.x,u=e.y-a.y,f=e.z-a.z,v=t.x-a.x,b=t.y-a.y,g=t.z-a.z,m=n.x-a.x,x=n.y-a.y,T=n.z-a.z,w=Math.abs(c),A=Math.abs(l),M=Math.abs(h),d,_,P,E,U,I,F,V,W,O,L,G;if(w>=A&&w>=M?(P=c,I=p,W=v,G=m,c>=0?(d=l,_=h,E=u,U=f,F=b,V=g,O=x,L=T):(d=h,_=l,E=f,U=u,F=g,V=b,O=T,L=x)):A>=M?(P=l,I=u,W=b,G=x,l>=0?(d=h,_=c,E=f,U=p,F=g,V=v,O=T,L=m):(d=c,_=h,E=p,U=f,F=v,V=g,O=m,L=T)):(P=h,I=f,W=g,G=T,h>=0?(d=c,_=l,E=p,U=u,F=v,V=b,O=m,L=x):(d=l,_=c,E=u,U=p,F=b,V=v,O=x,L=m)),P===0)return null;let k=d/P,Y=_/P,se=1/P,j=E-k*I,ie=U-Y*I,C=F-k*W,X=V-Y*W,J=O-k*G,te=L-Y*G,re=J*X-te*C,he=j*te-ie*J,Ee=C*ie-X*j;if(s){if(re<0||he<0||Ee<0)return null}else if((re<0||he<0||Ee<0)&&(re>0||he>0||Ee>0))return null;let xe=re+he+Ee;if(xe===0)return null;let Ne=se*(re*I+he*W+Ee*G);return(xe>0?Ne<0:Ne>0)?null:this.at(Ne/xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kr=class extends oi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Pl=new ot,Si=new Rs,vr=new Yn,Il=new N,xr=new N,br=new N,_r=new N,Ll=new N,Dl=new N,Nl=new N,yr=new Le,Sr=new Le,Mr=new Le,Xo=new it,wr=new it,Fl=new N,Tr=new N,De=class extends $t{constructor(e=new ut,t=new Kr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let c=this.morphTargetInfluences;if(a&&c){wr.setScalar(0);for(let l=0,h=a.length;l<h;l++){let p=c[l];p!==0&&(Xo.fromBufferAttribute(a[l],t),o?wr.addScaledVector(Xo,p):wr.addScaledVector(Xo.sub(n),p))}n.add(wr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),vr.copy(n.boundingSphere),vr.applyMatrix4(r),Si.copy(e.ray).recast(e.near),!(vr.containsPoint(Si.origin)===!1&&(Si.intersectSphere(vr,Il)===null||Si.origin.distanceToSquared(Il)>(e.far-e.near)**2))&&(Pl.copy(r).invert(),Si.copy(e.ray).applyMatrix4(Pl),!(n.boundingBox!==null&&Si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Si)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,b=u.length;v<b;v++){let g=u[v],m=a[g.materialIndex],x=Math.max(g.start,f.start),T=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let w=x,A=T;w<A;w+=3){let M=o.getX(w),d=o.getX(w+1),_=o.getX(w+2);s=Ar(this,m,e,n,l,h,p,M,d,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let g=v,m=b;g<m;g+=3){let x=o.getX(g),T=o.getX(g+1),w=o.getX(g+2);s=Ar(this,a,e,n,l,h,p,x,T,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let v=0,b=u.length;v<b;v++){let g=u[v],m=a[g.materialIndex],x=Math.max(g.start,f.start),T=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let w=x,A=T;w<A;w+=3){let M=w,d=w+1,_=w+2;s=Ar(this,m,e,n,l,h,p,M,d,_),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let v=Math.max(0,f.start),b=Math.min(c.count,f.start+f.count);for(let g=v,m=b;g<m;g+=3){let x=g,T=g+1,w=g+2;s=Ar(this,a,e,n,l,h,p,x,T,w),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function ud(i,e,t,n,s,r,a,o){let c;if(e.side===Vt?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,e.side===pn,o),c===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Tr);return l<t.near||l>t.far?null:{distance:l,point:Tr.clone(),object:i}}function Ar(i,e,t,n,s,r,a,o,c,l){i.getVertexAttribute("position",o,xr),i.getVertexAttribute("position",c,br),i.getVertexAttribute("position",l,_r);let h=ud(i,e,t,n,xr,br,_r,Fl);if(h){let p=new N;Ts.getBarycoord(Fl,xr,br,_r,p),s&&(i.getVertexAttribute("uv",o,yr),i.getVertexAttribute("uv",c,Sr),i.getVertexAttribute("uv",l,Mr),h.uv=new Le().addScaledVector(yr,p.x).addScaledVector(Sr,p.y).addScaledVector(Mr,p.z)),r&&(i.getVertexAttribute("uv1",o,yr),i.getVertexAttribute("uv1",c,Sr),i.getVertexAttribute("uv1",l,Mr),h.uv1=new Le().addScaledVector(yr,p.x).addScaledVector(Sr,p.y).addScaledVector(Mr,p.z)),a&&(i.getVertexAttribute("normal",o,Ll),i.getVertexAttribute("normal",c,Dl),i.getVertexAttribute("normal",l,Nl),h.normal=new N().addScaledVector(Ll,p.x).addScaledVector(Dl,p.y).addScaledVector(Nl,p.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new N,materialIndex:0};Ts.getNormal(xr,br,_r,u.normal),h.face=u,h.barycoord=p}return h}var Cs=class extends kt{constructor(e=null,t=1,n=1,s,r,a,o,c,l=St,h=St,p,u){super(null,a,o,c,l,h,s,r,p,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kn=class extends Qe{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Gi=new ot,Ol=new ot,Er=[],Ul=new Un,dd=new ot,gs=new De,vs=new Yn,Ps=class extends De{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Kn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,dd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),Ul.copy(e.boundingBox).applyMatrix4(Gi),this.boundingBox.union(Ul)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Yn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Gi),vs.copy(e.boundingSphere).applyMatrix4(Gi),this.boundingSphere.union(vs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(gs.geometry=this.geometry,gs.material=this.material,gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vs.copy(this.boundingSphere),vs.applyMatrix4(n),e.ray.intersectsSphere(vs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Gi),Ol.multiplyMatrices(n,Gi),gs.matrixWorld=Ol,gs.raycast(e,Er);for(let a=0,o=Er.length;a<o;a++){let c=Er[a];c.instanceId=r,c.object=this,t.push(c)}Er.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Kn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Cs(new Float32Array(s*this.count),s,this.count,Sa,cn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Mi=new Yn,fd=new Le(.5,.5),Rr=new N,Ti=class{constructor(e=new rn,t=new rn,n=new rn,s=new rn,r=new rn,a=new rn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],p=r[5],u=r[6],f=r[7],v=r[8],b=r[9],g=r[10],m=r[11],x=r[12],T=r[13],w=r[14],A=r[15];if(s[0].setComponents(l-a,f-h,m-v,A-x).normalize(),s[1].setComponents(l+a,f+h,m+v,A+x).normalize(),s[2].setComponents(l+o,f+p,m+b,A+T).normalize(),s[3].setComponents(l-o,f-p,m-b,A-T).normalize(),n)s[4].setComponents(c,u,g,w).normalize(),s[5].setComponents(l-c,f-u,m-g,A-w).normalize();else if(s[4].setComponents(l-c,f-u,m-g,A-w).normalize(),t===fn)s[5].setComponents(l+c,f+u,m+g,A+w).normalize();else if(t===ys)s[5].setComponents(c,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){Mi.center.set(0,0,0);let t=fd.distanceTo(e.center);return Mi.radius=.7071067811865476+t,Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Rr.x=s.normal.x>0?e.max.x:e.min.x,Rr.y=s.normal.y>0?e.max.y:e.min.y,Rr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zl=new ot,Jr=class i{constructor(){this.coordinateSystem=fn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];zl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ti),n[s].setFromProjectionMatrix(zl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ti),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Qr=class extends oi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},kl=new ot,ec=new Rs,Cr=new Yn,Pr=new N,Mn=class extends $t{constructor(e=new ut,t=new Qr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(s),Cr.radius+=r,e.ray.intersectsSphere(Cr)===!1)return;kl.copy(s).invert(),ec.copy(e.ray).applyMatrix4(kl);let o=r/s.getMaxScaleOnAxis(),c=o*o,l=n.index,p=n.attributes.position;if(l!==null){let u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let v=u,b=f;v<b;v++){let g=l.getX(v);Pr.fromBufferAttribute(p,g),Bl(Pr,g,c,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(p.count,a.start+a.count);for(let v=u,b=f;v<b;v++)Pr.fromBufferAttribute(p,v),Bl(Pr,v,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Bl(i,e,t,n,s,r,a){let o=ec.distanceSqToPoint(i);if(o<t){let c=new N;ec.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Is=class extends kt{constructor(e=[],t=Qn,n,s,r,a,o,c,l,h){super(e,t,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ai=class extends kt{constructor(e,t,n,s,r,a,o,c,l){super(e,t,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Jn=class extends kt{constructor(e,t,n=An,s,r,a,o=St,c=St,l,h=Nn,p=1){if(h!==Nn&&h!==zn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:p};super(u,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Yi(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ls=class extends Jn{constructor(e,t=An,n=Qn,s,r,a=St,o=St,c,l=Nn){let h={width:e,height:e,depth:1},p=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,c,l),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ds=class extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class i extends ut{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],p=[],u=0,f=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(p,2));function v(b,g,m,x,T,w,A,M,d,_,P){let E=w/d,U=A/_,I=w/2,F=A/2,V=M/2,W=d+1,O=_+1,L=0,G=0,k=new N;for(let Y=0;Y<O;Y++){let se=Y*U-F;for(let j=0;j<W;j++){let ie=j*E-I;k[b]=ie*x,k[g]=se*T,k[m]=V,l.push(k.x,k.y,k.z),k[b]=0,k[g]=0,k[m]=M>0?1:-1,h.push(k.x,k.y,k.z),p.push(j/d),p.push(1-Y/_),L+=1}}for(let Y=0;Y<_;Y++)for(let se=0;se<d;se++){let j=u+se+W*Y,ie=u+se+W*(Y+1),C=u+(se+1)+W*(Y+1),X=u+(se+1)+W*Y;c.push(j,ie,X),c.push(ie,C,X),G+=6}o.addGroup(f,G,P),f+=G,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ci=class i extends ut{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],c=[],l=new N,h=new Le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let p=0,u=3;p<=t;p++,u+=3){let f=n+p/t*s;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let p=1;p<=t;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("normal",new ht(o,3)),this.setAttribute("uv",new ht(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Bt=class i extends ut{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],p=[],u=[],f=[],v=0,b=[],g=n/2,m=0;x(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new ht(p,3)),this.setAttribute("normal",new ht(u,3)),this.setAttribute("uv",new ht(f,2));function x(){let w=new N,A=new N,M=0,d=(t-e)/n;for(let _=0;_<=r;_++){let P=[],E=_/r,U=E*(t-e)+e;for(let I=0;I<=s;I++){let F=I/s,V=F*c+o,W=Math.sin(V),O=Math.cos(V);A.x=U*W,A.y=-E*n+g,A.z=U*O,p.push(A.x,A.y,A.z),w.set(W,d,O).normalize(),u.push(w.x,w.y,w.z),f.push(F,1-E),P.push(v++)}b.push(P)}for(let _=0;_<s;_++)for(let P=0;P<r;P++){let E=b[P][_],U=b[P+1][_],I=b[P+1][_+1],F=b[P][_+1];(e>0||P!==0)&&(h.push(E,U,F),M+=3),(t>0||P!==r-1)&&(h.push(U,I,F),M+=3)}l.addGroup(m,M,0),m+=M}function T(w){let A=v,M=new Le,d=new N,_=0,P=w===!0?e:t,E=w===!0?1:-1;for(let I=1;I<=s;I++)p.push(0,g*E,0),u.push(0,E,0),f.push(.5,.5),v++;let U=v;for(let I=0;I<=s;I++){let V=I/s*c+o,W=Math.cos(V),O=Math.sin(V);d.x=P*O,d.y=g*E,d.z=P*W,p.push(d.x,d.y,d.z),u.push(0,E,0),M.x=W*.5+.5,M.y=O*.5*E+.5,f.push(M.x,M.y),v++}for(let I=0;I<s;I++){let F=A+I,V=U+I;w===!0?h.push(V,V+1,F):h.push(V+1,V,F),_+=3}l.addGroup(m,_,w===!0?1:2),m+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var $r=class i extends ut{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new ht(r,3)),this.setAttribute("normal",new ht(r.slice(),3)),this.setAttribute("uv",new ht(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let T=new N,w=new N,A=new N;for(let M=0;M<t.length;M+=3)f(t[M+0],T),f(t[M+1],w),f(t[M+2],A),c(T,w,A,x)}function c(x,T,w,A){let M=A+1,d=[];for(let _=0;_<=M;_++){d[_]=[];let P=x.clone().lerp(w,_/M),E=T.clone().lerp(w,_/M),U=M-_;for(let I=0;I<=U;I++)I===0&&_===M?d[_][I]=P:d[_][I]=P.clone().lerp(E,I/U)}for(let _=0;_<M;_++)for(let P=0;P<2*(M-_)-1;P++){let E=Math.floor(P/2);P%2===0?(u(d[_][E+1]),u(d[_+1][E]),u(d[_][E])):(u(d[_][E+1]),u(d[_+1][E+1]),u(d[_+1][E]))}}function l(x){let T=new N;for(let w=0;w<r.length;w+=3)T.x=r[w+0],T.y=r[w+1],T.z=r[w+2],T.normalize().multiplyScalar(x),r[w+0]=T.x,r[w+1]=T.y,r[w+2]=T.z}function h(){let x=new N;for(let T=0;T<r.length;T+=3){x.x=r[T+0],x.y=r[T+1],x.z=r[T+2];let w=g(x)/2/Math.PI+.5,A=m(x)/Math.PI+.5;a.push(w,1-A)}v(),p()}function p(){for(let x=0;x<a.length;x+=6){let T=a[x+0],w=a[x+2],A=a[x+4],M=Math.max(T,w,A),d=Math.min(T,w,A);M>.9&&d<.1&&(T<.2&&(a[x+0]+=1),w<.2&&(a[x+2]+=1),A<.2&&(a[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function f(x,T){let w=x*3;T.x=e[w+0],T.y=e[w+1],T.z=e[w+2]}function v(){let x=new N,T=new N,w=new N,A=new N,M=new Le,d=new Le,_=new Le;for(let P=0,E=0;P<r.length;P+=9,E+=6){x.set(r[P+0],r[P+1],r[P+2]),T.set(r[P+3],r[P+4],r[P+5]),w.set(r[P+6],r[P+7],r[P+8]),M.set(a[E+0],a[E+1]),d.set(a[E+2],a[E+3]),_.set(a[E+4],a[E+5]),A.copy(x).add(T).add(w).divideScalar(3);let U=g(A);b(M,E+0,x,U),b(d,E+2,T,U),b(_,E+4,w,U)}}function b(x,T,w,A){A<0&&x.x===1&&(a[T]=x.x-1),w.x===0&&w.z===0&&(a[T]=A/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var ea=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ge("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],u=n[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Le:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new N,s=[],r=[],a=[],o=new N,c=new ot;for(let f=0;f<=e;f++){let v=f/e;s[f]=this.getTangentAt(v,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),p<=l&&(l=p,n.set(0,1,0)),u<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(Je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Je(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let v=1;v<=e;v++)r[v].applyMatrix4(c.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}};function Ic(){let i=0,e=0,t=0,n=0;function s(r,a,o,c){i=r,e=o,t=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,p){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+p)+(c-o)/p;u*=h,f*=h,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Vl=new N,Gl=new N,Zo=new Ic,jo=new Ic,Yo=new Ic,Ns=class extends ea{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new N){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Gl.subVectors(s[0],s[1]).add(s[0]),l=Gl);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Vl.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Vl),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(p),f),b=Math.pow(p.distanceToSquared(u),f),g=Math.pow(u.distanceToSquared(h),f);b<1e-4&&(b=1),v<1e-4&&(v=b),g<1e-4&&(g=b),Zo.initNonuniformCatmullRom(l.x,p.x,u.x,h.x,v,b,g),jo.initNonuniformCatmullRom(l.y,p.y,u.y,h.y,v,b,g),Yo.initNonuniformCatmullRom(l.z,p.z,u.z,h.z,v,b,g)}else this.curveType==="catmullrom"&&(Zo.initCatmullRom(l.x,p.x,u.x,h.x,this.tension),jo.initCatmullRom(l.y,p.y,u.y,h.y,this.tension),Yo.initCatmullRom(l.z,p.z,u.z,h.z,this.tension));return n.set(Zo.calc(c),jo.calc(c),Yo.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};var Fs=class i extends $r{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Qi=class i extends ut{constructor(e=[new Le(0,-.5),new Le(.5,0),new Le(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Je(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/t,p=new N,u=new Le,f=new N,v=new N,b=new N,g=0,m=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-g,f.z=m*0,b.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:b.normalize(),c.push(b.x,b.y,b.z);break;default:g=e[x+1].x-e[x].x,m=e[x+1].y-e[x].y,f.x=m*1,f.y=-g,f.z=m*0,v.copy(f),f.x+=b.x,f.y+=b.y,f.z+=b.z,f.normalize(),c.push(f.x,f.y,f.z),b.copy(v)}for(let x=0;x<=t;x++){let T=n+x*h*s,w=Math.sin(T),A=Math.cos(T);for(let M=0;M<=e.length-1;M++){p.x=e[M].x*w,p.y=e[M].y,p.z=e[M].x*A,a.push(p.x,p.y,p.z),u.x=x/t,u.y=M/(e.length-1),o.push(u.x,u.y);let d=c[3*M+0]*w,_=c[3*M+1],P=c[3*M+0]*A;l.push(d,_,P)}}for(let x=0;x<t;x++)for(let T=0;T<e.length-1;T++){let w=T+x*e.length,A=w,M=w+e.length,d=w+e.length+1,_=w+1;r.push(A,M,_),r.push(d,_,M)}this.setIndex(r),this.setAttribute("position",new ht(a,3)),this.setAttribute("uv",new ht(o,2)),this.setAttribute("normal",new ht(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var an=class i extends ut{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,p=e/o,u=t/c,f=[],v=[],b=[],g=[];for(let m=0;m<h;m++){let x=m*u-a;for(let T=0;T<l;T++){let w=T*p-r;v.push(w,-x,0),b.push(0,0,1),g.push(T/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<o;x++){let T=x+l*m,w=x+l*(m+1),A=x+1+l*(m+1),M=x+1+l*m;f.push(T,w,M),f.push(w,A,M)}this.setIndex(f),this.setAttribute("position",new ht(v,3)),this.setAttribute("normal",new ht(b,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Os=class i extends ut{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],p=new N,u=new N,f=[],v=[],b=[],g=[];for(let m=0;m<=n;m++){let x=[],T=m/n,w=a+T*o,A=e*Math.cos(w),M=Math.sqrt(e*e-A*A),d=0;m===0&&a===0?d=.5/t:m===n&&c===Math.PI&&(d=-.5/t);for(let _=0;_<=t;_++){let P=_/t,E=s+P*r;p.x=-M*Math.cos(E),p.y=A,p.z=M*Math.sin(E),v.push(p.x,p.y,p.z),u.copy(p).normalize(),b.push(u.x,u.y,u.z),g.push(P+d,1-T),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<t;x++){let T=h[m][x+1],w=h[m][x],A=h[m+1][x],M=h[m+1][x+1];(m!==0||a>0)&&f.push(T,w,M),(m!==n-1||c<Math.PI)&&f.push(w,A,M)}this.setIndex(f),this.setAttribute("position",new ht(v,3)),this.setAttribute("normal",new ht(b,3)),this.setAttribute("uv",new ht(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Us=class i extends ut{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],l=[],h=[],p=[],u=new N,f=new N,v=new N;for(let b=0;b<=n;b++){let g=a+b/n*o;for(let m=0;m<=s;m++){let x=m/s*r;f.x=(e+t*Math.cos(g))*Math.cos(x),f.y=(e+t*Math.cos(g))*Math.sin(x),f.z=t*Math.sin(g),l.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),v.subVectors(f,u).normalize(),h.push(v.x,v.y,v.z),p.push(m/s),p.push(b/n)}}for(let b=1;b<=n;b++)for(let g=1;g<=s;g++){let m=(s+1)*b+g-1,x=(s+1)*(b-1)+g-1,T=(s+1)*(b-1)+g,w=(s+1)*b+g;c.push(m,x,w),c.push(x,T,w)}this.setIndex(c),this.setAttribute("position",new ht(l,3)),this.setAttribute("normal",new ht(h,3)),this.setAttribute("uv",new ht(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function Ci(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Wl(s))s.isRenderTargetTexture?(Ge("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Wl(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yt(i){let e={};for(let t=0;t<i.length;t++){let n=Ci(i[t]);for(let s in n)e[s]=n[s]}return e}function Wl(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function pd(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Rh={clone:Ci,merge:Yt},md=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,gd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ze=class extends oi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=md,this.fragmentShader=gd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ci(e.uniforms),this.uniformsGroups=pd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new nt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Le().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new it().fromArray(s.value);break;case"m3":this.uniforms[n].value=new qe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ta=class extends ze{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var na=class extends oi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ph,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ia=class extends oi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Wi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Ir(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var li=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},sa=class extends li{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jo,endingEnd:Jo}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Qo:r=e,o=2*t-n;break;case $o:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qo:a=e,c=2*n-t;break;case $o:a=1,c=n+s[1]-s[0];break;default:a=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,v=(n-t)/(s-t),b=v*v,g=b*v,m=-u*g+2*u*b-u*v,x=(1+u)*g+(-1.5-2*u)*b+(-.5+u)*v+1,T=(-1-f)*g+(1.5+f)*b+.5*v,w=f*g-f*b;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+x*a[l+A]+T*a[c+A]+w*a[p+A];return r}},ra=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(n-t)/(s-t),p=1-h;for(let u=0;u!==o;++u)r[u]=a[l+u]*p+a[c+u]*h;return r}},aa=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},oa=class extends li{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this.inTangents,p=this.outTangents;if(!h||!p){let v=(n-t)/(s-t),b=1-v;for(let g=0;g!==o;++g)r[g]=a[l+g]*b+a[c+g]*v;return r}let u=o*2,f=e-1;for(let v=0;v!==o;++v){let b=a[l+v],g=a[c+v],m=f*u+v*2,x=p[m],T=p[m+1],w=e*u+v*2,A=h[w],M=h[w+1],d=xd(n,t,x,A,s);r[v]=Ch(d,b,T,M,g)}return r}};function Ch(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function vd(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function xd(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ch(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let c=vd(r,e,t,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var on=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Wi(t,this.TimeBufferType),this.values=Wi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Wi(e.times,Array),values:Wi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Ir(e.settings)&&(n.settings={inTangents:Wi(e.settings.inTangents,Array),outTangents:Wi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new aa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ra(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new oa(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case xs:t=this.InterpolantFactoryMethodDiscrete;break;case qr:t=this.InterpolantFactoryMethodLinear;break;case Fr:t=this.InterpolantFactoryMethodSmooth;break;case Ko:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ge("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return qr;case this.InterpolantFactoryMethodSmooth:return Fr;case this.InterpolantFactoryMethodBezier:return Ko}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Ir(this.settings)&&(Hl(this.settings.inTangents,e),Hl(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Ir(this.settings)&&(ql(this.settings.inTangents,e),ql(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ve("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ve("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ve("KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){Ve("KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Hu(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){Ve("KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fr,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let p=o*n,u=p-n,f=p+n;for(let v=0;v!==n;++v){let b=t[p+v];if(b!==t[u+v]||b!==t[f+v]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let p=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[p+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ir(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hl(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function ql(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}on.prototype.ValueTypeName="";on.prototype.TimeBufferType=Float32Array;on.prototype.ValueBufferType=Float32Array;on.prototype.DefaultInterpolation=qr;var hi=class extends on{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=xs;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;var ca=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};ca.prototype.ValueTypeName="color";var la=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};la.prototype.ValueTypeName="number";var ha=class extends li{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)On.slerpFlat(r,0,a,l-o,a,l,c);return r}},zs=class extends on{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new ha(this.times,this.values,this.getValueSize(),e)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;var ui=class extends on{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=xs;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;var ua=class extends on{constructor(e,t,n,s){super(e,t,n,s)}};ua.prototype.ValueTypeName="vector";var da=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,p){return l.push(h,p),this},this.removeHandler=function(h){let p=l.indexOf(h);return p!==-1&&l.splice(p,2),this},this.getHandler=function(h){for(let p=0,u=l.length;p<u;p+=2){let f=l[p],v=l[p+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ph=new da,fa=class{constructor(e){this.manager=e!==void 0?e:Ph,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};fa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lr=new N,Dr=new On,Ln=new N,ks=class extends $t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Lr,Dr,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Lr,Dr,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Lr,Dr,Ln.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ri=new N,Xl=new Le,Zl=new Le,yt=class extends ks{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ri.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ri.x,ri.y).multiplyScalar(-e/ri.z),ri.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ri.x,ri.y).multiplyScalar(-e/ri.z)}getViewSize(e,t){return this.getViewBounds(e,Xl,Zl),t.subVectors(Zl,Xl)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(wo*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var $i=class extends ks{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Bs=class extends ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Hi=-90,qi=1,es=class extends $t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yt(Hi,qi,e,t);s.layers=this.layers,this.add(s);let r=new yt(Hi,qi,e,t);r.layers=this.layers,this.add(r);let a=new yt(Hi,qi,e,t);a.layers=this.layers,this.add(a);let o=new yt(Hi,qi,e,t);o.layers=this.layers,this.add(o);let c=new yt(Hi,qi,e,t);c.layers=this.layers,this.add(c);let l=new yt(Hi,qi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,p=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(p,u,f),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},pa=class extends yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Dc="\\[\\]\\.:\\/",bd=new RegExp("["+Dc+"]","g"),Nc="[^"+Dc+"]",_d="[^"+Dc.replace("\\.","")+"]",yd=/((?:WC+[\/:])*)/.source.replace("WC",Nc),Sd=/(WCOD+)?/.source.replace("WCOD",_d),Md=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nc),wd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nc),Td=new RegExp("^"+yd+Sd+Md+wd+"$"),Ad=["material","materials","bones","map"],Nr=["__proto__","constructor","prototype"],tc=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(bd,"")}static parseTrackName(e){let t=Td.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ad.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=n(o.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ge("PropertyBinding: No target node found for track: "+this.path+".");return}if(Nr.includes(n)||Nr.includes(t.objectIndex)||Nr.includes(s)||Nr.includes(r)){Ve("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ve("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ve("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ve("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ve("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ve("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){Ve("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;Ve("PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ve("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ve("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=tc;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N0=new Float32Array(1);var Bc=class Bc{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Bc.prototype.isMatrix2=!0;var nc=Bc;function Fc(i,e,t,n){let s=Ed(n);switch(t){case Sc:return i*e;case Sa:return i*e/s.components*s.byteLength;case Ma:return i*e/s.components*s.byteLength;case pi:return i*e*2/s.components*s.byteLength;case wa:return i*e*2/s.components*s.byteLength;case Mc:return i*e*3/s.components*s.byteLength;case En:return i*e*4/s.components*s.byteLength;case Ta:return i*e*4/s.components*s.byteLength;case Hs:case qs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xs:case Zs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Ca:return Math.max(i,16)*Math.max(e,8)/4;case Aa:case Ra:return Math.max(i,8)*Math.max(e,8)/2;case Pa:case Ia:case Da:case Na:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case La:case js:case Fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case za:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ka:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Va:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ga:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Wa:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ha:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case qa:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Xa:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Za:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ja:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ya:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Ka:case Ja:case Qa:return Math.ceil(i/4)*Math.ceil(e/4)*16;case $a:case eo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Ys:case to:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ed(i){switch(i){case Gt:case xc:return{byteLength:1,components:1};case ss:case bc:case ln:return{byteLength:2,components:1};case _a:case ya:return{byteLength:2,components:4};case An:case ba:case cn:return{byteLength:4,components:1};case _c:case yc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ge("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function $h(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Rd(i){let e=new WeakMap;function t(c,l){let h=c.array,p=c.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,p),c.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:u}}function n(c,l,h){let p=l.array,u=l.updateRanges;if(i.bindBuffer(h,c),u.length===0)i.bufferSubData(h,0,p);else{u.sort(s);let f=0;for(let v=1;v<u.length;v++){let b=u[f],g=u[v];g.start<=b.start+b.count+1?b.count=Math.max(b.count,g.start+g.count-b.start):(++f,u[f]=g)}u.length=f+1;for(let v=0,b=u.length;v<b;v++){let g=u[v];i.bufferSubData(h,g.start*p.BYTES_PER_ELEMENT,p,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(c,l){return c.start-l.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),e.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let l=e.get(c);l&&(i.deleteBuffer(l.buffer),e.delete(c))}function o(c,l){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let p=e.get(c);(!p||p.version<c.version)&&e.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=e.get(c);if(h===void 0)e.set(c,t(c,l));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,l),h.version=c.version}}return{get:r,remove:a,update:o}}var Cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Pd=`#ifdef USE_ALPHAHASH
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
#endif`,Id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ld=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ud=`#ifdef USE_BATCHING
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
#endif`,zd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Vd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gd=`#ifdef USE_IRIDESCENCE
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
#endif`,Wd=`#ifdef USE_BUMPMAP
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
#endif`,Hd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Yd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Kd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jd=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Qd=`#define PI 3.141592653589793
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
} // validated`,$d=`vec3 transformedNormal = objectNormal;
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
#endif`,ef=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",af=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,of=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,lf=`#ifdef USE_ENVMAP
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
#endif`,hf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uf=`#ifdef USE_ENVMAP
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
#endif`,df=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gf=`#ifdef USE_GRADIENTMAP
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
}`,vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_f=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,yf=`#ifdef USE_ANISOTROPY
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
#endif`,Sf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Mf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Af=`PhysicalMaterial material;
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
#endif`,Ef=`uniform sampler2D dfgLUT;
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
}`,Rf=`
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
#endif`,Cf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,If=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Lf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Df=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,kf=`#if defined( USE_POINTS_UV )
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
#endif`,Bf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wf=`#if defined( USE_MORPHCOLORS )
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
#endif`,Hf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qf=`#ifdef USE_MORPHTARGETS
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
#endif`,Xf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qf=`#ifdef USE_NORMALMAP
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
#endif`,$f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ep=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,tp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,np=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ip=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,lp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,up=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pp=`float getShadowMask() {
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
}`,mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gp=`#ifdef USE_SKINNING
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
#endif`,vp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xp=`#ifdef USE_SKINNING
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
#endif`,bp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_p=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,wp=`#ifdef USE_TRANSMISSION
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
#endif`,Tp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pp=`uniform sampler2D t2D;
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
}`,Ip=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lp=`uniform float backgroundBlurriness;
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Np=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`#include <common>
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
}`,Op=`#if DEPTH_PACKING == 3200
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
}`,Up=`#define DISTANCE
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
}`,zp=`#define DISTANCE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`uniform float scale;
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
}`,Gp=`uniform vec3 diffuse;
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
}`,Wp=`#include <common>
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
}`,Hp=`uniform vec3 diffuse;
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
}`,qp=`#define LAMBERT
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
}`,Xp=`#define LAMBERT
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
}`,Zp=`#define MATCAP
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
}`,jp=`#define MATCAP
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
}`,Yp=`#define NORMAL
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
}`,Kp=`#define NORMAL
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
}`,Jp=`#define PHONG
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
}`,Qp=`#define PHONG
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
}`,$p=`#define STANDARD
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
}`,em=`#define STANDARD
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
}`,tm=`#define TOON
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
}`,nm=`#define TOON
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
}`,im=`uniform float size;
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
}`,sm=`uniform vec3 diffuse;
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
}`,rm=`#include <common>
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
}`,am=`uniform vec3 color;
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
}`,om=`uniform float rotation;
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
}`,cm=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:Cd,alphahash_pars_fragment:Pd,alphamap_fragment:Id,alphamap_pars_fragment:Ld,alphatest_fragment:Dd,alphatest_pars_fragment:Nd,aomap_fragment:Fd,aomap_pars_fragment:Od,batching_pars_vertex:Ud,batching_vertex:zd,begin_vertex:kd,beginnormal_vertex:Bd,bsdfs:Vd,iridescence_fragment:Gd,bumpmap_pars_fragment:Wd,clipping_planes_fragment:Hd,clipping_planes_pars_fragment:qd,clipping_planes_pars_vertex:Xd,clipping_planes_vertex:Zd,color_fragment:jd,color_pars_fragment:Yd,color_pars_vertex:Kd,color_vertex:Jd,common:Qd,defaultnormal_vertex:$d,displacementmap_pars_vertex:ef,displacementmap_vertex:tf,emissivemap_fragment:nf,emissivemap_pars_fragment:sf,colorspace_fragment:rf,colorspace_pars_fragment:af,envmap_fragment:of,envmap_common_pars_fragment:cf,envmap_pars_fragment:lf,envmap_pars_vertex:hf,envmap_physical_pars_fragment:yf,envmap_vertex:uf,fog_vertex:df,fog_pars_vertex:ff,fog_fragment:pf,fog_pars_fragment:mf,gradientmap_pars_fragment:gf,lightmap_pars_fragment:vf,lights_lambert_fragment:xf,lights_lambert_pars_fragment:bf,lights_pars_begin:_f,lights_toon_fragment:Sf,lights_toon_pars_fragment:Mf,lights_phong_fragment:wf,lights_phong_pars_fragment:Tf,lights_physical_fragment:Af,lights_physical_pars_fragment:Ef,lights_fragment_begin:Rf,lights_fragment_maps:Cf,lights_fragment_end:Pf,lightprobes_pars_fragment:If,logdepthbuf_fragment:Lf,logdepthbuf_pars_fragment:Df,logdepthbuf_pars_vertex:Nf,logdepthbuf_vertex:Ff,map_fragment:Of,map_pars_fragment:Uf,map_particle_fragment:zf,map_particle_pars_fragment:kf,metalnessmap_fragment:Bf,metalnessmap_pars_fragment:Vf,morphinstance_vertex:Gf,morphcolor_vertex:Wf,morphnormal_vertex:Hf,morphtarget_pars_vertex:qf,morphtarget_vertex:Xf,normal_fragment_begin:Zf,normal_fragment_maps:jf,normal_pars_fragment:Yf,normal_pars_vertex:Kf,normal_vertex:Jf,normalmap_pars_fragment:Qf,clearcoat_normal_fragment_begin:$f,clearcoat_normal_fragment_maps:ep,clearcoat_pars_fragment:tp,iridescence_pars_fragment:np,opaque_fragment:ip,packing:sp,premultiplied_alpha_fragment:rp,project_vertex:ap,dithering_fragment:op,dithering_pars_fragment:cp,roughnessmap_fragment:lp,roughnessmap_pars_fragment:hp,shadowmap_pars_fragment:up,shadowmap_pars_vertex:dp,shadowmap_vertex:fp,shadowmask_pars_fragment:pp,skinbase_vertex:mp,skinning_pars_vertex:gp,skinning_vertex:vp,skinnormal_vertex:xp,specularmap_fragment:bp,specularmap_pars_fragment:_p,tonemapping_fragment:yp,tonemapping_pars_fragment:Sp,transmission_fragment:Mp,transmission_pars_fragment:wp,uv_pars_fragment:Tp,uv_pars_vertex:Ap,uv_vertex:Ep,worldpos_vertex:Rp,background_vert:Cp,background_frag:Pp,backgroundCube_vert:Ip,backgroundCube_frag:Lp,cube_vert:Dp,cube_frag:Np,depth_vert:Fp,depth_frag:Op,distance_vert:Up,distance_frag:zp,equirect_vert:kp,equirect_frag:Bp,linedashed_vert:Vp,linedashed_frag:Gp,meshbasic_vert:Wp,meshbasic_frag:Hp,meshlambert_vert:qp,meshlambert_frag:Xp,meshmatcap_vert:Zp,meshmatcap_frag:jp,meshnormal_vert:Yp,meshnormal_frag:Kp,meshphong_vert:Jp,meshphong_frag:Qp,meshphysical_vert:$p,meshphysical_frag:em,meshtoon_vert:tm,meshtoon_frag:nm,points_vert:im,points_frag:sm,shadow_vert:rm,shadow_frag:am,sprite_vert:om,sprite_frag:cm},$s=class extends Ot{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Is(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ji(5,5,5),r=new ze({name:"CubemapFromEquirect",uniforms:Ci(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vt,blending:wn});r.uniforms.tEquirect.value=t;let a=new De(s,r),o=t.minFilter;return t.minFilter===gn&&(t.minFilter=Tt),new es(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ro=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new es(1,10,null),this._boxMesh=new De(new Ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Qn||e.mapping===fi?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ih(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ao(i,e,t){return new $s(i,{minFilter:gn,generateMipmaps:e,type:ln,colorSpace:bs,depthBuffer:t})}function as(i,e,t){return new ze({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Vt,blending:wn,depthTest:!1,depthWrite:!1})}function Ih(i){return as(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lh(i){return as(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var lm=256,Dh=256,hm=512,Wc=class{constructor(e){this._cubeMapGenerator=new ro(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(no(6/r),16),lm),o=Math.min(2*a,Dh),c=2/o,l=2/a,h=Math.max(Math.sqrt(Math.max(r*r-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ao(a,!1,!1),n.texture.minFilter=Tt);let p=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=um());let u=this._blurMaterial.uniforms;return u.envMap.value=p.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(p.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Qn||e.mapping===fi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(no(s),Dh),hm);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ao(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function um(){return as("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new nt(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},Bn={basic:{uniforms:Yt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Yt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Yt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},specular:{value:new nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Yt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Yt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new nt(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Yt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Yt([Se.points,Se.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Yt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Yt([Se.common,Se.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Yt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Yt([Se.sprite,Se.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Yt([Se.common,Se.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Yt([Se.lights,Se.fog,{color:{value:new nt(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};Bn.physical={uniforms:Yt([Bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new qe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new nt(0)},specularColor:{value:new nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var io={r:0,b:0,g:0},dm=new ot,eu=new qe;eu.set(-1,0,0,0,1,0,0,0,1);function fm(i,e,t,n,s,r){let a=new nt(0),o=s===!0?0:1,c,l,h=null,p=0,u=null,f=new WeakMap,v=null;function b(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let d=M.mapping;(d===Qn||d===fi||d===Gs||d===Ws)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=g(A):M=e.get(M)}return M}function g(A){let M=A.background,d=f.get(A);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},f.set(A,d));let _=A.backgroundBlurriness;if(d.texture!==M||d.version!==M.pmremVersion||d.blurriness!==_){let P=M.image;if(!(P&&(M.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;v===null&&(v=new Wc(i)),d.renderTarget=v.fromTexture(M,_,d.renderTarget),d.texture!==M&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),M.addEventListener("dispose",d.onTextureDispose),d.texture=M),d.version=M.pmremVersion,d.blurriness=_}return d.renderTarget.texture}function m(A){let M=!1,d=b(A);d===null?T(a,o):d&&d.isColor&&(T(d,1),M=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(A,M){let d=b(M);d&&d.isCubeTexture?(l===void 0&&(l=new De(new Ji(1,1,1),new ze({name:"BackgroundCubeMaterial",uniforms:Ci(Bn.backgroundCube.uniforms),vertexShader:Bn.backgroundCube.vertexShader,fragmentShader:Bn.backgroundCube.fragmentShader,side:Vt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=d,l.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(dm.makeRotationFromEuler(M.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(eu),l.material.toneMapped=tt.getTransfer(d.colorSpace)!==lt,(h!==d||p!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null)):d&&d.isTexture&&(c===void 0&&(c=new De(new an(2,2),new ze({name:"BackgroundMaterial",uniforms:Ci(Bn.background.uniforms),vertexShader:Bn.background.vertexShader,fragmentShader:Bn.background.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=d,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=tt.getTransfer(d.colorSpace)!==lt,d.matrixAutoUpdate===!0&&d.updateMatrix(),c.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||p!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,p=d.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function T(A,M){A.getRGB(io,Lc(i)),t.buffers.color.setClear(io.r,io.g,io.b,M,r)}function w(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),f=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(A,M=1){a.set(A),o=M,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:m,addToRenderList:x,dispose:w}}function pm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,I,F,V,W){let O=!1,L=p(U,V,F,I);r!==L&&(r=L,l(r.object)),O=f(U,V,F,W),O&&v(U,V,F,W),W!==null&&e.update(W,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,w(U,I,F,V),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return i.createVertexArray()}function l(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function p(U,I,F,V){let W=V.wireframe===!0,O=n[I.id];O===void 0&&(O={},n[I.id]=O);let L=U.isInstancedMesh===!0?U.id:0,G=O[L];G===void 0&&(G={},O[L]=G);let k=G[F.id];k===void 0&&(k={},G[F.id]=k);let Y=k[W];return Y===void 0&&(Y=u(c()),k[W]=Y),Y}function u(U){let I=[],F=[],V=[];for(let W=0;W<t;W++)I[W]=0,F[W]=0,V[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:V,object:U,attributes:{},index:null}}function f(U,I,F,V){let W=r.attributes,O=I.attributes,L=0,G=F.getAttributes();for(let k in G)if(G[k].location>=0){let se=W[k],j=O[k];if(j===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(j=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(j=U.instanceColor)),se===void 0||se.attribute!==j||j&&se.data!==j.data)return!0;L++}return r.attributesNum!==L||r.index!==V}function v(U,I,F,V){let W={},O=I.attributes,L=0,G=F.getAttributes();for(let k in G)if(G[k].location>=0){let se=O[k];se===void 0&&(k==="instanceMatrix"&&U.instanceMatrix&&(se=U.instanceMatrix),k==="instanceColor"&&U.instanceColor&&(se=U.instanceColor));let j={};j.attribute=se,se&&se.data&&(j.data=se.data),W[k]=j,L++}r.attributes=W,r.attributesNum=L,r.index=V}function b(){let U=r.newAttributes;for(let I=0,F=U.length;I<F;I++)U[I]=0}function g(U){m(U,0)}function m(U,I){let F=r.newAttributes,V=r.enabledAttributes,W=r.attributeDivisors;F[U]=1,V[U]===0&&(i.enableVertexAttribArray(U),V[U]=1),W[U]!==I&&(i.vertexAttribDivisor(U,I),W[U]=I)}function x(){let U=r.newAttributes,I=r.enabledAttributes;for(let F=0,V=I.length;F<V;F++)I[F]!==U[F]&&(i.disableVertexAttribArray(F),I[F]=0)}function T(U,I,F,V,W,O,L){L===!0?i.vertexAttribIPointer(U,I,F,W,O):i.vertexAttribPointer(U,I,F,V,W,O)}function w(U,I,F,V){b();let W=V.attributes,O=F.getAttributes(),L=I.defaultAttributeValues;for(let G in O){let k=O[G];if(k.location>=0){let Y=W[G];if(Y===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(Y=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(Y=U.instanceColor)),Y!==void 0){let se=Y.normalized,j=Y.itemSize,ie=e.get(Y);if(ie===void 0)continue;let C=ie.buffer,X=ie.type,J=ie.bytesPerElement,te=X===i.INT||X===i.UNSIGNED_INT||Y.gpuType===ba;if(Y.isInterleavedBufferAttribute){let re=Y.data,he=re.isInterleavedBuffer===!0?re.stride:re.itemSize,Ee=Y.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let xe=0;xe<k.locationSize;xe++)m(k.location+xe,re.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let xe=0;xe<k.locationSize;xe++)g(k.location+xe);i.bindBuffer(i.ARRAY_BUFFER,C);for(let xe=0;xe<k.locationSize;xe++)T(k.location+xe,j/k.locationSize,X,se,he*J,(Ee+j/k.locationSize*xe)*J,te)}else{if(Y.isInstancedBufferAttribute){for(let re=0;re<k.locationSize;re++)m(k.location+re,Y.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let re=0;re<k.locationSize;re++)g(k.location+re);i.bindBuffer(i.ARRAY_BUFFER,C);for(let re=0;re<k.locationSize;re++)T(k.location+re,j/k.locationSize,X,se,j*J,j/k.locationSize*re*J,te)}}else if(L!==void 0){let se=L[G];if(se!==void 0)switch(se.length){case 2:i.vertexAttrib2fv(k.location,se);break;case 3:i.vertexAttrib3fv(k.location,se);break;case 4:i.vertexAttrib4fv(k.location,se);break;default:i.vertexAttrib1fv(k.location,se)}}}}x()}function A(){P();for(let U in n){let I=n[U];for(let F in I){let V=I[F];for(let W in V){let O=V[W];for(let L in O)h(O[L].object),delete O[L];delete V[W]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let I=n[U.id];for(let F in I){let V=I[F];for(let W in V){let O=V[W];for(let L in O)h(O[L].object),delete O[L];delete V[W]}}delete n[U.id]}function d(U){for(let I in n){let F=n[I];for(let V in F){let W=F[V];if(W[U.id]===void 0)continue;let O=W[U.id];for(let L in O)h(O[L].object),delete O[L];delete W[U.id]}}}function _(U){for(let I in n){let F=n[I],V=U.isInstancedMesh===!0?U.id:0,W=F[V];if(W!==void 0){for(let O in W){let L=W[O];for(let G in L)h(L[G].object),delete L[G];delete W[O]}delete F[V],Object.keys(F).length===0&&delete n[I]}}}function P(){E(),a=!0,r!==s&&(r=s,l(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:E,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:_,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:g,disableUnusedAttributes:x}}function mm(i,e,t){let n;function s(c){n=c}function r(c,l){i.drawArrays(n,c,l),t.update(l,n,1)}function a(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),t.update(l,n,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gm(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==En&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let _=d===ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Gt&&d!==cn&&!_&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(Ge("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&p===!1;t.reversedDepthBuffer===!0&&p===!1&&Ge("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&p===!0&&Ge("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:v,maxTextureSize:b,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:M}}function vm(i){let e=this,t=null,n=0,s=!1,r=!1,a=new rn,o=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||n!==0||s;return s=u,n=p.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){t=h(p,u,0)},this.setState=function(p,u,f){let v=p.clippingPlanes,b=p.clipIntersection,g=p.clipShadows,m=i.get(p);if(!s||v===null||v.length===0||r&&!g)r?h(null):l();else{let x=r?0:n,T=x*4,w=m.clippingState||null;c.value=w,w=h(v,u,T,f);for(let A=0;A!==T;++A)w[A]=t[A];m.clippingState=w,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(p,u,f,v){let b=p!==null?p.length:0,g=null;if(b!==0){if(g=c.value,v!==!0||g===null){let m=f+b*4,x=u.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<m)&&(g=new Float32Array(m));for(let T=0,w=f;T!==b;++T,w+=4)a.copy(p[T]).applyMatrix4(x,o),a.normal.toArray(g,w),g[w+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,g}}var Nh=256,xm=3,bm=20,tu=256,nu=16,_m=3,ym=new N,Sm=new nt,oo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ro(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ym}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let p=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,v=c.autoClearStencil,b=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,b===null&&(e.background=c.getClearColor(Sm));let g=new es(n,s,h);return g.position.copy(o),g.update(c,e),c.autoClear=p,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=v,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Nh,no(e))}_fromTexture(e,t){e.mapping===Qn||e.mapping===fi?this._setSize(e.image.length===0?Nh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ao(e,!1,!1),n=Math.log2(e)-xm;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ao(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mm(),this._integrationMaterial=wm());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/nu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-_m)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let c=o>0?Math.log2(t)+.5*Math.log2(6/(tu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Mm(){return as("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${tu}u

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
	`)}function wm(){return as("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nu}},`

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
	`)}function Tm(){return as("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bm}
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
	`)}function Am(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Gs||f===Ws)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let b=new $s(v.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",l),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,v=f===Gs||f===Ws,b=f===Qn||f===fi;if(v||b){let g=t.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new oo(i)),g=v?n.fromEquirectangular(u,g):n.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),g.texture;if(g!==void 0)return g.texture;{let x=u.image;return v&&x&&x.height>0||b&&x&&c(x)?(n===null&&(n=new oo(i)),g=v?n.fromEquirectangular(u):n.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,t.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Gs?u.mapping=Qn:f===Ws&&(u.mapping=fi),u}function c(u){let f=0,v=6;for(let b=0;b<v;b++)u[b]!==void 0&&f++;return f===v}function l(u){let f=u.target;f.removeEventListener("dispose",l);let v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function p(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function Em(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Dn("WebGLRenderer: "+n+" extension not supported."),s}}}function Rm(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){c(v.target)}function c(v){v.index!==null&&e.remove(v.index);for(let g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let b=r.get(v);b&&(e.remove(b),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function l(v,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(v){let b=v.attributes;for(let g in b)e.update(b[g],i.ARRAY_BUFFER)}function p(v){let b=v.index,g=v.attributes.position,m=0;if(g===void 0)return;let x=b!==null?b.count:g.count-1,T=g.count>=65535?Es:As,w=new T(Math.ceil(x/3)*6,1),A=w.array;if(b!==null){let d=b.array;m=b.version;for(let _=0,P=0;_<x;_+=3){let E=d[_+0],U=d[_+1],I=d[_+2];A[P++]=E,A[P++]=U,A[P++]=U,A[P++]=I,A[P++]=I,A[P++]=E}}else{m=g.version;for(let d=0,_=0;d<x;d+=3){let P=d+0,E=d+1,U=d+2;A[_++]=P,A[_++]=E,A[_++]=E,A[_++]=U,A[_++]=U,A[_++]=P}}w.version=m;let M=r.get(v);M&&e.remove(M),r.set(v,w)}function u(v){let b=r.get(v);if(b){let g=v.index;g!==null&&b.version<g.version&&p(v)}else p(v);return r.get(v)}function f(){for(let v in s){let b=s[v].deref();b!==void 0&&c(b)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function Cm(i,e,t){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function c(p,u){i.drawElements(n,u,r,p*a),t.update(u,n,1)}function l(p,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,p*a,f),t.update(u,n,f))}function h(p,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,f);let b=0;for(let g=0;g<f;g++)b+=u[g];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Pm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ve("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Im(i,e,t){let n=new WeakMap,s=new it;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==p){let P=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",P)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],T=0;f===!0&&(T=1),v===!0&&(T=2),b===!0&&(T=3);let w=o.attributes.position.count*T,A=1;w>e.maxTextureSize&&(A=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let M=new Float32Array(w*A*4*p),d=new Ms(M,w,A,p);d.type=cn,d.needsUpdate=!0;let _=T*4;for(let E=0;E<p;E++){let U=g[E],I=m[E],F=x[E],V=w*A*4*E;for(let W=0;W<U.count;W++){let O=W*_;f===!0&&(s.fromBufferAttribute(U,W),M[V+O+0]=s.x,M[V+O+1]=s.y,M[V+O+2]=s.z,M[V+O+3]=0),v===!0&&(s.fromBufferAttribute(I,W),M[V+O+4]=s.x,M[V+O+5]=s.y,M[V+O+6]=s.z,M[V+O+7]=0),b===!0&&(s.fromBufferAttribute(F,W),M[V+O+8]=s.x,M[V+O+9]=s.y,M[V+O+10]=s.z,M[V+O+11]=F.itemSize===4?s.w:1)}}u={count:p,texture:d,size:new Le(w,A)},n.set(o,u),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<l.length;b++)f+=l[b];let v=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Lm(i,e,t,n,s){let r=new WeakMap;function a(l){let h=s.render.frame,p=l.geometry,u=e.get(l,p);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Dm={[lc]:"LINEAR_TONE_MAPPING",[hc]:"REINHARD_TONE_MAPPING",[uc]:"CINEON_TONE_MAPPING",[dc]:"ACES_FILMIC_TONE_MAPPING",[pc]:"AGX_TONE_MAPPING",[mc]:"NEUTRAL_TONE_MAPPING",[fc]:"CUSTOM_TONE_MAPPING"};function Nm(i,e,t,n,s,r){let a=new Ot(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new ut;h.setAttribute("position",new ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ht([0,2,0,0,2,0],2));let p=new ta({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new De(h,p),f=new $i(-1,1,1,-1,0,1),v=null,b=null,g=!1,m,x=null,T=[],w=!1,A=performance.now();this.setSize=function(M,d){a.setSize(M,d),o!==null&&o.setSize(M,d),c!==null&&c.setSize(M,d);for(let _=0;_<T.length;_++){let P=T[_];P.setSize&&P.setSize(M,d)}},this.setEffects=function(M){T=M,w=T.length>0&&T[0].isRenderPass===!0;let d=a.width,_=a.height;T.length>0&&o===null&&(o=new Ot(d,_,{type:ln,depthBuffer:!1,stencilBuffer:!1}),c=new Ot(d,_,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&T.some(E=>E.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&l===null&&(l=new Jn(d,_),r===!0&&(l.format=zn,l.type=Ri)),a.dispose(),a.depthTexture=P?l:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let E=0;E<T.length;E++){let U=T[E];U.setSize&&U.setSize(d,_),P&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(l)}},this.begin=function(M,d){if(g||M.toneMapping===mn&&T.length===0)return!1;if(x=d,d!==null){let _=d.width,P=d.height;(a.width!==_||a.height!==P)&&this.setSize(_,P)}return w===!1&&M.setRenderTarget(a),m=M.toneMapping,M.toneMapping=mn,!0},this.hasRenderPass=function(){return w},this.end=function(M){M.toneMapping=m,g=!0;let d=performance.now(),_=(d-A)/1e3;A=d;let P=a,E=o;for(let U=0;U<T.length;U++){let I=T[U];I.enabled!==!1&&(I.render(M,E,P,_),I.needsSwap!==!1&&(P=E,E=E===o?c:o))}if(v!==M.outputColorSpace||b!==M.toneMapping){v=M.outputColorSpace,b=M.toneMapping,p.defines={},tt.getTransfer(v)===lt&&(p.defines.SRGB_TRANSFER="");let U=Dm[b];U&&(p.defines[U]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=P.texture,M.setRenderTarget(x),M.render(u,f),x=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),h.dispose(),p.dispose()}}var iu=new kt,su=new Jn(1,1),ru=new Ls(1),au=new Ms,ou=new Yr,cu=new Is,Fh=[],Oh=[],Uh=new Float32Array(16),zh=new Float32Array(9),kh=new Float32Array(4);function os(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Fh[s];if(r===void 0&&(r=new Float32Array(s),Fh[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Lt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function lo(i,e){let t=Oh[e];t===void 0&&(t=new Int32Array(e),Oh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Fm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2fv(this.addr,e),Dt(t,e)}}function Um(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Lt(t,e))return;i.uniform3fv(this.addr,e),Dt(t,e)}}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4fv(this.addr,e),Dt(t,e)}}function km(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;kh.set(n),i.uniformMatrix2fv(this.addr,!1,kh),Dt(t,n)}}function Bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;zh.set(n),i.uniformMatrix3fv(this.addr,!1,zh),Dt(t,n)}}function Vm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Lt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dt(t,e)}else{if(Lt(t,n))return;Uh.set(n),i.uniformMatrix4fv(this.addr,!1,Uh),Dt(t,n)}}function Gm(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Wm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2iv(this.addr,e),Dt(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3iv(this.addr,e),Dt(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4iv(this.addr,e),Dt(t,e)}}function Xm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Lt(t,e))return;i.uniform2uiv(this.addr,e),Dt(t,e)}}function jm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Lt(t,e))return;i.uniform3uiv(this.addr,e),Dt(t,e)}}function Ym(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Lt(t,e))return;i.uniform4uiv(this.addr,e),Dt(t,e)}}function ho(i){return i.version===0&&(i.compareFunction=Ec,i.needsUpdate=!0),i}function Km(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ho(su):r=iu,t.setTexture2D(e||r,s)}function Jm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ou,s)}function Qm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ho(ru):r=cu,t.setTextureCube(e||r,s)}function $m(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||au,s)}function eg(i){switch(i){case 5126:return Fm;case 35664:return Om;case 35665:return Um;case 35666:return zm;case 35674:return km;case 35675:return Bm;case 35676:return Vm;case 5124:case 35670:return Gm;case 35667:case 35671:return Wm;case 35668:case 35672:return Hm;case 35669:case 35673:return qm;case 5125:return Xm;case 36294:return Zm;case 36295:return jm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return Jm;case 35680:case 36300:case 36308:case 36293:return Qm;case 36289:case 36303:case 36311:case 36292:return $m}}function tg(i,e){i.uniform1fv(this.addr,e)}function ng(i,e){let t=os(e,this.size,2);i.uniform2fv(this.addr,t)}function ig(i,e){let t=os(e,this.size,3);i.uniform3fv(this.addr,t)}function sg(i,e){let t=os(e,this.size,4);i.uniform4fv(this.addr,t)}function rg(i,e){let t=os(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ag(i,e){let t=os(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function og(i,e){let t=os(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function cg(i,e){i.uniform1iv(this.addr,e)}function lg(i,e){i.uniform2iv(this.addr,e)}function hg(i,e){i.uniform3iv(this.addr,e)}function ug(i,e){i.uniform4iv(this.addr,e)}function dg(i,e){i.uniform1uiv(this.addr,e)}function fg(i,e){i.uniform2uiv(this.addr,e)}function pg(i,e){i.uniform3uiv(this.addr,e)}function mg(i,e){i.uniform4uiv(this.addr,e)}function gg(i,e,t){let n=this.cache,s=e.length,r=lo(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ho(su):a=iu;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function vg(i,e,t){let n=this.cache,s=e.length,r=lo(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ou,r[a])}function xg(i,e,t){let n=this.cache,s=e.length,r=lo(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ho(ru):a=cu;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function bg(i,e,t){let n=this.cache,s=e.length,r=lo(t,s);Lt(n,r)||(i.uniform1iv(this.addr,r),Dt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||au,r[a])}function _g(i){switch(i){case 5126:return tg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return ag;case 35676:return og;case 5124:case 35670:return cg;case 35667:case 35671:return lg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return xg;case 36289:case 36303:case 36311:case 36292:return bg}}var Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=eg(t.type)}},qc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_g(t.type)}},Xc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Vc=/(\w+)(\])?(\[|\.)?/g;function Bh(i,e){i.seq.push(e),i.map[e.id]=e}function yg(i,e,t){let n=i.name,s=n.length;for(Vc.lastIndex=0;;){let r=Vc.exec(n),a=Vc.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Bh(t,l===void 0?new Hc(o,i,e):new qc(o,i,e));break}else{let p=t.map[o];p===void 0&&(p=new Xc(o),Bh(t,p)),t=p}}}var rs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);yg(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Vh(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Sg=37297,Mg=0;function wg(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gh=new qe;function Tg(i){tt._getMatrix(Gh,tt.workingColorSpace,i);let e=`mat3( ${Gh.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case _s:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Ge("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Wh(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+wg(i.getShaderSource(e),o)}else return r}function Ag(i,e){let t=Tg(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Eg={[lc]:"Linear",[hc]:"Reinhard",[uc]:"Cineon",[dc]:"ACESFilmic",[pc]:"AgX",[mc]:"Neutral",[fc]:"Custom"};function Rg(i,e){let t=Eg[e];return t===void 0?(Ge("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var so=new N;function Cg(){tt.getLuminanceCoefficients(so);let i=so.x.toFixed(4),e=so.y.toFixed(4),t=so.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function Ig(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Lg(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Qs(i){return i!==""}function Hh(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function qh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(Dg,Ng)}function Ng(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zc(t)}var Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xh(i){return i.replace(Fg,Og)}function Og(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zh(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Ug={[Vs]:"SHADOWMAP_TYPE_PCF",[ts]:"SHADOWMAP_TYPE_VSM"};function zg(i){return Ug[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var kg={[fi]:"ENVMAP_MODE_REFRACTION"};function Bg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":kg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Vg={[cc]:"ENVMAP_BLENDING_MULTIPLY",[uh]:"ENVMAP_BLENDING_MIX",[dh]:"ENVMAP_BLENDING_ADD"};function Gg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Vg[i.combine]||"ENVMAP_BLENDING_NONE"}function Wg(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=zg(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Bg(t),p=Gg(t),u=Pg(t),f=Ig(r),v=s.createProgram(),b,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qs).join(`
`),b.length>0&&(b+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Qs).join(`
`),g.length>0&&(g+=`
`)):(b=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),g=[Zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mn?"#define TONE_MAPPING":"",t.toneMapping!==mn?je.tonemapping_pars_fragment:"",t.toneMapping!==mn?Rg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,Ag("linearToOutputTexel",t.outputColorSpace),Cg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qs).join(`
`)),a=Zc(a),a=Hh(a,t),a=qh(a,t),o=Zc(o),o=Hh(o,t),o=qh(o,t),a=Xh(a),o=Xh(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,g=["#define varying in",t.glslVersion===Rc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let x=m+b+a,T=m+g+o,w=Vh(s,s.VERTEX_SHADER,x),A=Vh(s,s.FRAGMENT_SHADER,T);s.attachShader(v,w),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(E){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",I=s.getShaderInfoLog(w)||"",F=s.getShaderInfoLog(A)||"",V=U.trim(),W=I.trim(),O=F.trim(),L=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,w,A);else{let k=Wh(s,w,"vertex"),Y=Wh(s,A,"fragment");Ve("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+V+`
`+k+`
`+Y)}else V!==""?Ge("WebGLProgram: Program Info Log:",V):(W===""||O==="")&&(G=!1);G&&(E.diagnostics={runnable:L,programLog:V,vertexShader:{log:W,prefix:b},fragmentShader:{log:O,prefix:g}})}s.deleteShader(w),s.deleteShader(A),d=new rs(s,v),_=Lg(s,v)}let d;this.getUniforms=function(){return d===void 0&&M(this),d};let _;this.getAttributes=function(){return _===void 0&&M(this),_};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(v,Sg)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Mg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=A,this}var Hg=0,jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yc(e),t.set(e,n)),n}},Yc=class{constructor(e){this.id=Hg++,this.code=e,this.usedTimes=0}};function qg(i){return i===pi||i===js||i===Ys}function Xg(i,e,t,n,s,r){let a=new ws,o=new jc,c=new Set,l=[],h=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return c.add(d),d===0?"uv":`uv${d}`}function v(d,_,P,E,U,I){let F=E.fog,V=U.geometry,W=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?E.environment:null,O=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,L=e.get(d.envMap||W,O),G=u[d.type],k=n.precision;d.precision!==null&&(k=n.getMaxPrecision(d.precision),k!==d.precision&&Ge("WebGLProgram.getParameters:",d.precision,"not supported, using",k,"instead."));let Y=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,se=Y!==void 0?Y.length:0,j=0;V.morphAttributes.position!==void 0&&(j=1),V.morphAttributes.normal!==void 0&&(j=2),V.morphAttributes.color!==void 0&&(j=3);let ie,C,X,J;if(G){let ye=Bn[G];ie=ye.vertexShader,C=ye.fragmentShader}else{ie=d.vertexShader,C=d.fragmentShader;let ye=o.getVertexShaderStage(d),Ze=o.getFragmentShaderStage(d);o.update(d,ye,Ze),X=ye.id,J=Ze.id}let te=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),he=U.isInstancedMesh===!0,Ee=U.isBatchedMesh===!0,xe=!!d.map,Ne=!!d.matcap,Ke=!!L,le=Ke&&L.isPMREMTexture===!0,Ie=!!d.aoMap,Pe=!!d.lightMap,ke=!!d.bumpMap&&d.wireframe===!1,Oe=!!d.normalMap,at=!!d.displacementMap,st=!!d.emissiveMap,Rt=!!d.metalnessMap,Wt=!!d.roughnessMap,Ut=d.anisotropy>0,B=d.clearcoat>0,Ht=d.diffuseRoughness>0,dt=d.dispersion>0,ft=d.retroreflectivity>0,fe=d.iridescence>0,_t=d.sheen>0,Ue=d.transmission>0,We=Ut&&!!d.anisotropyMap,R=B&&!!d.clearcoatMap,y=B&&!!d.clearcoatNormalMap,H=B&&!!d.clearcoatRoughnessMap,ae=Ht&&!!d.diffuseRoughnessMap,ne=fe&&!!d.iridescenceMap,de=fe&&!!d.iridescenceThicknessMap,me=_t&&!!d.sheenColorMap,$=_t&&!!d.sheenRoughnessMap,ee=!!d.specularMap,pe=!!d.specularColorMap,we=!!d.specularIntensityMap,D=Ue&&!!d.transmissionMap,Q=Ue&&!!d.thicknessMap,oe=!!d.gradientMap,ue=!!d.alphaMap,be=d.alphaTest>0,_e=!!d.alphaHash,Be=!!d.extensions,ce=mn;d.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(ce=i.toneMapping);let Xe=le?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Ce={shaderID:G,shaderType:d.type,shaderName:d.name,vertexShader:ie,fragmentShader:C,defines:d.defines,customVertexShaderID:X,customFragmentShaderID:J,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:k,batching:Ee,batchingColor:Ee&&U._colorsTexture!==null,instancing:he,instancingColor:he&&U.instanceColor!==null,instancingMorph:he&&U.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:xe,matcap:Ne,envMap:Ke,envMapMode:Ke&&L.mapping,envMapPMREM:le,envMapMaxLod:le?Xe.length-1:null,envMapSize:le?Xe[0].width:null,aoMap:Ie,lightMap:Pe,bumpMap:ke,normalMap:Oe,displacementMap:at,emissiveMap:st,normalMapObjectSpace:Oe&&d.normalMapType===mh,normalMapTangentSpace:Oe&&d.normalMapType===wc,packedNormalMap:Oe&&d.normalMapType===wc&&qg(d.normalMap.format),metalnessMap:Rt,roughnessMap:Wt,anisotropy:Ut,anisotropyMap:We,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:Ht,diffuseRoughnessMap:ae,dispersion:dt,retroreflection:ft,iridescence:fe,iridescenceMap:ne,iridescenceThicknessMap:de,sheen:_t,sheenColorMap:me,sheenRoughnessMap:$,specularMap:ee,specularColorMap:pe,specularIntensityMap:we,transmission:Ue,transmissionMap:D,thicknessMap:Q,gradientMap:oe,opaque:d.transparent===!1&&d.blending===Tn&&d.alphaToCoverage===!1,alphaMap:ue,alphaTest:be,alphaHash:_e,combine:d.combine,mapUv:xe&&f(d.map.channel),aoMapUv:Ie&&f(d.aoMap.channel),lightMapUv:Pe&&f(d.lightMap.channel),bumpMapUv:ke&&f(d.bumpMap.channel),normalMapUv:Oe&&f(d.normalMap.channel),displacementMapUv:at&&f(d.displacementMap.channel),emissiveMapUv:st&&f(d.emissiveMap.channel),metalnessMapUv:Rt&&f(d.metalnessMap.channel),roughnessMapUv:Wt&&f(d.roughnessMap.channel),anisotropyMapUv:We&&f(d.anisotropyMap.channel),clearcoatMapUv:R&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:de&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:$&&f(d.sheenRoughnessMap.channel),specularMapUv:ee&&f(d.specularMap.channel),specularColorMapUv:pe&&f(d.specularColorMap.channel),specularIntensityMapUv:we&&f(d.specularIntensityMap.channel),transmissionMapUv:D&&f(d.transmissionMap.channel),thicknessMapUv:Q&&f(d.thicknessMap.channel),alphaMapUv:ue&&f(d.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Oe||Ut),vertexNormals:!!V.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(xe||ue),fog:!!F,useFog:d.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||V.attributes.normal===void 0&&Oe===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:re,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:j,numSunLights:_.sun.length,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numSunLightShadows:_.sunShadowMap.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbeGrids:I.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:xe&&d.map.isVideoTexture===!0&&tt.getTransfer(d.map.colorSpace)===lt,decodeVideoTextureEmissive:st&&d.emissiveMap.isVideoTexture===!0&&tt.getTransfer(d.emissiveMap.colorSpace)===lt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===en,flipSided:d.side===Vt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Be&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&d.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function b(d){let _=[];if(d.shaderID?_.push(d.shaderID):(_.push(d.customVertexShaderID),_.push(d.customFragmentShaderID)),d.defines!==void 0)for(let P in d.defines)_.push(P),_.push(d.defines[P]);return d.isRawShaderMaterial===!1&&(g(_,d),m(_,d)),_.push(d.customProgramCacheKey),_.join()}function g(d,_){d.push(_.precision),d.push(_.outputColorSpace),d.push(_.envMapMode),d.push(_.envMapPMREM),d.push(_.envMapMaxLod),d.push(_.envMapSize),d.push(_.mapUv),d.push(_.alphaMapUv),d.push(_.lightMapUv),d.push(_.aoMapUv),d.push(_.bumpMapUv),d.push(_.normalMapUv),d.push(_.displacementMapUv),d.push(_.emissiveMapUv),d.push(_.metalnessMapUv),d.push(_.roughnessMapUv),d.push(_.anisotropyMapUv),d.push(_.clearcoatMapUv),d.push(_.clearcoatNormalMapUv),d.push(_.clearcoatRoughnessMapUv),d.push(_.diffuseRoughnessMapUv),d.push(_.iridescenceMapUv),d.push(_.iridescenceThicknessMapUv),d.push(_.sheenColorMapUv),d.push(_.sheenRoughnessMapUv),d.push(_.specularMapUv),d.push(_.specularColorMapUv),d.push(_.specularIntensityMapUv),d.push(_.transmissionMapUv),d.push(_.thicknessMapUv),d.push(_.combine),d.push(_.fogExp2),d.push(_.sizeAttenuation),d.push(_.morphTargetsCount),d.push(_.numSunLights),d.push(_.numDirLights),d.push(_.numPointLights),d.push(_.numSpotLights),d.push(_.numSpotLightMaps),d.push(_.numHemiLights),d.push(_.numRectAreaLights),d.push(_.numSunLightShadows),d.push(_.numDirLightShadows),d.push(_.numPointLightShadows),d.push(_.numSpotLightShadows),d.push(_.numSpotLightShadowsWithMaps),d.push(_.numLightProbeGrids),d.push(_.shadowMapType),d.push(_.toneMapping),d.push(_.numClippingPlanes),d.push(_.numClipIntersection),d.push(_.depthPacking)}function m(d,_){a.disableAll(),_.instancing&&a.enable(0),_.instancingColor&&a.enable(1),_.instancingMorph&&a.enable(2),_.matcap&&a.enable(3),_.envMap&&a.enable(4),_.normalMapObjectSpace&&a.enable(5),_.normalMapTangentSpace&&a.enable(6),_.clearcoat&&a.enable(7),_.iridescence&&a.enable(8),_.alphaTest&&a.enable(9),_.vertexColors&&a.enable(10),_.vertexAlphas&&a.enable(11),_.vertexUv1s&&a.enable(12),_.vertexUv2s&&a.enable(13),_.vertexUv3s&&a.enable(14),_.vertexTangents&&a.enable(15),_.anisotropy&&a.enable(16),_.alphaHash&&a.enable(17),_.batching&&a.enable(18),_.dispersion&&a.enable(19),_.retroreflection&&a.enable(24),_.diffuseRoughness&&a.enable(25),_.batchingColor&&a.enable(20),_.gradientMap&&a.enable(21),_.packedNormalMap&&a.enable(22),_.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reversedDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),_.numLightProbeGrids>0&&a.enable(22),_.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function x(d){let _=u[d.type],P;if(_){let E=Bn[_];P=Rh.clone(E.uniforms)}else P=d.uniforms;return P}function T(d,_){let P=h.get(_);return P!==void 0?++P.usedTimes:(P=new Wg(i,_,d,s),l.push(P),h.set(_,P)),P}function w(d){if(--d.usedTimes===0){let _=l.indexOf(d);l[_]=l[l.length-1],l.pop(),h.delete(d.cacheKey),d.destroy()}}function A(d){o.remove(d)}function M(){o.dispose()}return{getParameters:v,getProgramCacheKey:b,getUniforms:x,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:l,dispose:M}}function Zg(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function jh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Yh(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,v,b,g,m){let x=i[e];return x===void 0?(x={id:u.id,object:u,geometry:f,material:v,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:g,group:m},i[e]=x):(x.id=u.id,x.object=u,x.geometry=f,x.material=v,x.materialVariant=a(u),x.groupOrder=b,x.renderOrder=u.renderOrder,x.z=g,x.group=m),e++,x}function c(u,f,v,b,g,m,x){x.reversedDepth===!0&&(g=-g);let T=o(u,f,v,b,g,m);v.transmission>0?n.push(T):v.transparent===!0?s.push(T):t.push(T)}function l(u,f,v,b,g,m){let x=o(u,f,v,b,g,m);v.transmission>0?n.unshift(x):v.transparent===!0?s.unshift(x):t.unshift(x)}function h(u,f){t.length>1&&t.sort(u||jg),n.length>1&&n.sort(f||jh),s.length>1&&s.sort(f||jh)}function p(){for(let u=e,f=i.length;u<f;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:c,unshift:l,finish:p,sort:h}}function Yg(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Yh,i.set(n,[a])):s>=r.length?(a=new Yh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Kg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new N,color:new nt};break;case"SpotLight":t={position:new N,direction:new N,color:new nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new nt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new nt,groundColor:new nt};break;case"RectAreaLight":t={color:new nt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[e.id]=t,t}}}function Jg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Qg=0;function $g(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function e0(i){let e=new Kg,t=Jg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new ot,a=new ot;function o(l){let h=0,p=0,u=0,f=0,v=0,b=0,g=0,m=0,x=0,T=0,w=0,A=0,M=0,d=0,_=0,P=0;l.sort($g);for(let U=0,I=l.length;U<I;U++){let F=l[U],V=F.color,W=F.intensity,O=F.distance,L=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===pi?L=F.shadow.map.texture:L=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=V.r*W,p+=V.g*W,u+=V.b*W;else if(F.isSunLight){let G=e.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let k=F.shadow,Y=t.get(F);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[v]=Y,n.sunShadowMap[v]=L;let se=k.getViewportCount();for(let j=0;j<se;j++)n.sunShadowMatrix[b+j]=k.getMatrix(j),n.sunShadowCascade[b+j]=k._cascadeData[j];b+=se,v++}n.sun[f]=G,f++}else if(F.isDirectionalLight){let G=e.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let k=F.shadow,Y=t.get(F);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.directionalShadow[g]=Y,n.directionalShadowMap[g]=L,n.directionalShadowMatrix[g]=F.shadow.matrix,A++}n.directional[g]=G,g++}else if(F.isSpotLight){let G=e.get(F);G.position.setFromMatrixPosition(F.matrixWorld),G.color.copy(V).multiplyScalar(W),G.distance=O,G.coneCos=Math.cos(F.angle),G.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),G.decay=F.decay,n.spot[x]=G;let k=F.shadow;if(F.map&&(n.spotLightMap[_]=F.map,_++,k.updateMatrices(F),F.castShadow&&P++),n.spotLightMatrix[x]=k.matrix,F.castShadow){let Y=t.get(F);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.spotShadow[x]=Y,n.spotShadowMap[x]=L,d++}x++}else if(F.isRectAreaLight){let G=e.get(F);G.color.copy(V).multiplyScalar(W),G.halfWidth.set(F.width*.5,0,0),G.halfHeight.set(0,F.height*.5,0),n.rectArea[T]=G,T++}else if(F.isPointLight){let G=e.get(F);if(G.color.copy(F.color).multiplyScalar(F.intensity),G.distance=F.distance,G.decay=F.decay,F.castShadow){let k=F.shadow,Y=t.get(F);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,n.pointShadow[m]=Y,n.pointShadowMap[m]=L,n.pointShadowMatrix[m]=F.shadow.matrix,M++}n.point[m]=G,m++}else if(F.isHemisphereLight){let G=e.get(F);G.skyColor.copy(F.color).multiplyScalar(W),G.groundColor.copy(F.groundColor).multiplyScalar(W),n.hemi[w]=G,w++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=p,n.ambient[2]=u;let E=n.hash;(E.sunLength!==f||E.directionalLength!==g||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==T||E.hemiLength!==w||E.numSunShadows!==v||E.numDirectionalShadows!==A||E.numPointShadows!==M||E.numSpotShadows!==d||E.numSpotMaps!==_)&&(n.sun.length=f,n.directional.length=g,n.spot.length=x,n.rectArea.length=T,n.point.length=m,n.hemi.length=w,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+_-P,n.spotLightMap.length=_,n.numSpotLightShadowsWithMaps=P,E.sunLength=f,E.directionalLength=g,E.pointLength=m,E.spotLength=x,E.rectAreaLength=T,E.hemiLength=w,E.numSunShadows=v,E.numDirectionalShadows=A,E.numPointShadows=M,E.numSpotShadows=d,E.numSpotMaps=_,n.version=Qg++)}function c(l,h){let p=0,u=0,f=0,v=0,b=0,g=0,m=h.matrixWorldInverse;for(let x=0,T=l.length;x<T;x++){let w=l[x];if(w.isSunLight){let A=n.sun[p];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),p++}else if(w.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),u++}else if(w.isSpotLight){let A=n.spot[v];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(m),v++}else if(w.isRectAreaLight){let A=n.rectArea[b];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),b++}else if(w.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),f++}else if(w.isHemisphereLight){let A=n.hemi[g];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:n}}function Kh(i){let e=new e0(i),t=[],n=[],s=[];function r(p){h.camera=p,t.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):t.push(p)}function o(p){n.push(p)}function c(){e.setup(t),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function l(p){e.setupView(t,p)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function t0(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Kh(i),e.set(s,[o])):r>=a.length?(o=new Kh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var n0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i0=`uniform sampler2D shadow_pass;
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
}`,s0=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],r0=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Jh=new ot,Js=new N,Gc=new N;function a0(i,e,t){let n=new Ti,s=new Le,r=new Le,a=new it,o=new na,c=new ia,l={},h=t.maxTextureSize,p={[pn]:Vt,[Vt]:pn,[en]:en},u=new ze({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:n0,fragmentShader:i0}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let v=new ut;v.setAttribute("position",new Qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new De(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let m=this.type;this.render=function(M,d,_){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Kl&&(Ge("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let P=i.getRenderTarget(),E=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),I=i.state;I.setBlending(wn),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=m!==this.type;F&&d.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(W=>W.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,W=M.length;V<W;V++){let O=M[V],L=O.shadow;if(L===void 0){Ge("WebGLShadowMap:",O,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let G=L.getFrameExtents();s.multiply(G),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/G.x),s.x=r.x*G.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/G.y),s.y=r.y*G.y,L.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=k,L.map===null||F===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===ts){if(O.isPointLight){Ge("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Ot(s.x,s.y,{format:pi,type:ln,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),L.map.texture.name=O.name+".shadowMap",L.map.depthTexture=new Jn(s.x,s.y,cn),L.map.depthTexture.name=O.name+".shadowMapDepth",L.map.depthTexture.format=Nn,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=St,L.map.depthTexture.magFilter=St}else O.isPointLight?(L.map=new $s(s.x),L.map.depthTexture=new Ls(s.x,An)):(L.map=new Ot(s.x,s.y),L.map.depthTexture=new Jn(s.x,s.y,An)),L.map.depthTexture.name=O.name+".shadowMap",L.map.depthTexture.format=Nn,this.type===Vs?(L.map.depthTexture.compareFunction=k?Ac:Tc,L.map.depthTexture.minFilter=Tt,L.map.depthTexture.magFilter=Tt):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=St,L.map.depthTexture.magFilter=St);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let Y=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();O.isPointLight!==!0&&L.updateMatrices(O,_);let se=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:_.layers;for(let j=0;j<Y;j++){let ie=L.getCamera(j);if(O.isPointLight){let C=L.camera,X=L.matrix,J=O.distance||C.far;J!==C.far&&(C.far=J,C.updateProjectionMatrix()),Js.setFromMatrixPosition(O.matrixWorld),C.position.copy(Js),Gc.copy(C.position),Gc.add(s0[j]),C.up.copy(r0[j]),C.lookAt(Gc),C.updateMatrixWorld(),X.makeTranslation(-Js.x,-Js.y,-Js.z),Jh.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),L._frustum.setFromProjectionMatrix(Jh,C.coordinateSystem,C.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,j),i.clear();else{j===0&&(i.setRenderTarget(L.map),i.clear());let C=L.getViewport(j);a.set(r.x*C.x,r.y*C.y,r.x*C.z,r.y*C.w),I.viewport(a)}n=L.getFrustum(j),w(d,_,ie,O,se,this.type)}L.isPointLightShadow!==!0&&this.type===ts&&x(L,_),L.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(P,E,U)};function x(M,d){let _=e.update(b);u.defines.VSM_SAMPLES!==M.blurSamples&&(u.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new Ot(s.x,s.y,{format:pi,type:ln}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),u.uniforms.shadow_pass.value=M.map.depthTexture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(d,null,_,u,b,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(d,null,_,f,b,null)}function T(M,d,_,P){let E=null,U=_.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)E=U;else if(E=_.isPointLight===!0?c:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let I=E.uuid,F=d.uuid,V=l[I];V===void 0&&(V={},l[I]=V);let W=V[F];W===void 0&&(W=E.clone(),V[F]=W,d.addEventListener("dispose",A)),E=W}if(E.visible=d.visible,E.wireframe=d.wireframe,P===ts?E.side=d.shadowSide!==null?d.shadowSide:d.side:E.side=d.shadowSide!==null?d.shadowSide:p[d.side],E.alphaMap=d.alphaMap,E.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,E.map=d.map,E.clipShadows=d.clipShadows,E.clippingPlanes=d.clippingPlanes,E.clipIntersection=d.clipIntersection,E.displacementMap=d.displacementMap,E.displacementScale=d.displacementScale,E.displacementBias=d.displacementBias,E.wireframeLinewidth=d.wireframeLinewidth,E.linewidth=d.linewidth,_.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let I=i.properties.get(E);I.light=_}return E}function w(M,d,_,P,E,U){if(M.visible===!1)return;if(M.layers.test(E)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===ts)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,M.matrixWorld);let V=e.update(M),W=M.material;if(Array.isArray(W)){let O=V.groups;for(let L=0,G=O.length;L<G;L++){let k=O[L],Y=W[k.materialIndex];if(Y&&Y.visible){let se=T(M,Y,P,U);M.onBeforeShadow(i,M,d,_,V,se,k),i.renderBufferDirect(_,null,V,se,M,k),M.onAfterShadow(i,M,d,_,V,se,k)}}}else if(W.visible){let O=T(M,W,P,U);M.onBeforeShadow(i,M,d,_,V,O,null),i.renderBufferDirect(_,null,V,O,M,null),M.onAfterShadow(i,M,d,_,V,O,null)}}let F=M.children;for(let V=0,W=F.length;V<W;V++)w(F[V],d,_,P,E,U)}function A(M){M.target.removeEventListener("dispose",A);for(let _ in l){let P=l[_],E=M.target.uuid;E in P&&(P[E].dispose(),delete P[E])}}}function o0(i,e){function t(){let D=!1,Q=new it,oe=null,ue=new it(0,0,0,0);return{setMask:function(be){oe!==be&&!D&&(i.colorMask(be,be,be,be),oe=be)},setLocked:function(be){D=be},setClear:function(be,_e,Be,ce,Xe){Xe===!0&&(be*=ce,_e*=ce,Be*=ce),Q.set(be,_e,Be,ce),ue.equals(Q)===!1&&(i.clearColor(be,_e,Be,ce),ue.copy(Q))},reset:function(){D=!1,oe=null,ue.set(-1,0,0,0)}}}function n(){let D=!1,Q=!1,oe=null,ue=null,be=null;return{setReversed:function(_e){if(Q!==_e){let Be=e.get("EXT_clip_control");_e?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),Q=_e;let ce=be;be=null,this.setClear(ce)}},getReversed:function(){return Q},setTest:function(_e){_e?re(i.DEPTH_TEST):he(i.DEPTH_TEST)},setMask:function(_e){oe!==_e&&!D&&(i.depthMask(_e),oe=_e)},setFunc:function(_e){if(Q&&(_e=Ah[_e]),ue!==_e){switch(_e){case Ur:i.depthFunc(i.NEVER);break;case zr:i.depthFunc(i.ALWAYS);break;case kr:i.depthFunc(i.LESS);break;case Zi:i.depthFunc(i.LEQUAL);break;case Br:i.depthFunc(i.EQUAL);break;case Vr:i.depthFunc(i.GEQUAL);break;case Gr:i.depthFunc(i.GREATER);break;case Wr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ue=_e}},setLocked:function(_e){D=_e},setClear:function(_e){be!==_e&&(be=_e,Q&&(_e=1-_e),i.clearDepth(_e))},reset:function(){D=!1,oe=null,ue=null,be=null,Q=!1}}}function s(){let D=!1,Q=null,oe=null,ue=null,be=null,_e=null,Be=null,ce=null,Xe=null;return{setTest:function(Ce){D||(Ce?re(i.STENCIL_TEST):he(i.STENCIL_TEST))},setMask:function(Ce){Q!==Ce&&!D&&(i.stencilMask(Ce),Q=Ce)},setFunc:function(Ce,ye,Ze){(oe!==Ce||ue!==ye||be!==Ze)&&(i.stencilFunc(Ce,ye,Ze),oe=Ce,ue=ye,be=Ze)},setOp:function(Ce,ye,Ze){(_e!==Ce||Be!==ye||ce!==Ze)&&(i.stencilOp(Ce,ye,Ze),_e=Ce,Be=ye,ce=Ze)},setLocked:function(Ce){D=Ce},setClear:function(Ce){Xe!==Ce&&(i.clearStencil(Ce),Xe=Ce)},reset:function(){D=!1,Q=null,oe=null,ue=null,be=null,_e=null,Be=null,ce=null,Xe=null}}}let r=new t,a=new n,o=new s,c={},l=new WeakMap,h={},p={},u={},f=new WeakMap,v=[],b=null,g=!1,m=null,x=null,T=null,w=null,A=null,M=null,d=null,_=new nt(0,0,0),P=0,E=!1,U=null,I=null,F=null,V=null,W=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,G=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(k)[1]),L=G>=1):k.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),L=G>=2);let Y=null,se={},j=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),C=new it().fromArray(j),X=new it().fromArray(ie);function J(D,Q,oe,ue){let be=new Uint8Array(4),_e=i.createTexture();i.bindTexture(D,_e),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Be=0;Be<oe;Be++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,ue,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(Q+Be,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return _e}let te={};te[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),re(i.DEPTH_TEST),a.setFunc(Zi),Oe(!1),at(ic),re(i.CULL_FACE),Pe(wn);function re(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function he(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Ee(D,Q){return D===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Q&&u[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),u[i.DRAW_FRAMEBUFFER]=Q,u[i.READ_FRAMEBUFFER]=Q,!0):u[D]===Q?!1:(i.bindFramebuffer(D,Q),u[D]=Q,!0)}function xe(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),u[D]||null}function Ne(D,Q){let oe=v,ue=!1;if(D){oe=f.get(Q),oe===void 0&&(oe=[],f.set(Q,oe));let be=D.textures;if(oe.length!==be.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Be=be.length;_e<Be;_e++)oe[_e]=i.COLOR_ATTACHMENT0+_e;oe.length=be.length,ue=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,ue=!0);ue&&i.drawBuffers(oe)}function Ke(D){return b!==D?(i.useProgram(D),b=D,!0):!1}let le={[Ei]:i.FUNC_ADD,[Jl]:i.FUNC_SUBTRACT,[Ql]:i.FUNC_REVERSE_SUBTRACT};le[$l]=i.MIN,le[ga]=i.MAX;let Ie={[va]:i.ZERO,[is]:i.ONE,[eh]:i.SRC_COLOR,[ac]:i.SRC_ALPHA,[ah]:i.SRC_ALPHA_SATURATE,[sh]:i.DST_COLOR,[nh]:i.DST_ALPHA,[th]:i.ONE_MINUS_SRC_COLOR,[oc]:i.ONE_MINUS_SRC_ALPHA,[rh]:i.ONE_MINUS_DST_COLOR,[ih]:i.ONE_MINUS_DST_ALPHA,[oh]:i.CONSTANT_COLOR,[ch]:i.ONE_MINUS_CONSTANT_COLOR,[lh]:i.CONSTANT_ALPHA,[hh]:i.ONE_MINUS_CONSTANT_ALPHA};function Pe(D,Q,oe,ue,be,_e,Be,ce,Xe,Ce){if(D===wn){g===!0&&(he(i.BLEND),g=!1);return}if(g===!1&&(re(i.BLEND),g=!0),D!==ns){if(D!==m||Ce!==E){if((x!==Ei||A!==Ei)&&(i.blendEquation(i.FUNC_ADD),x=Ei,A=Ei),Ce)switch(D){case Tn:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFunc(i.ONE,i.ONE);break;case sc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ve("WebGLState: Invalid blending: ",D);break}else switch(D){case Tn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case di:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case sc:Ve("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rc:Ve("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ve("WebGLState: Invalid blending: ",D);break}T=null,w=null,M=null,d=null,_.set(0,0,0),P=0,m=D,E=Ce}return}be=be||Q,_e=_e||oe,Be=Be||ue,(Q!==x||be!==A)&&(i.blendEquationSeparate(le[Q],le[be]),x=Q,A=be),(oe!==T||ue!==w||_e!==M||Be!==d)&&(i.blendFuncSeparate(Ie[oe],Ie[ue],Ie[_e],Ie[Be]),T=oe,w=ue,M=_e,d=Be),(ce.equals(_)===!1||Xe!==P)&&(i.blendColor(ce.r,ce.g,ce.b,Xe),_.copy(ce),P=Xe),m=D,E=!1}function ke(D,Q){D.side===en?he(i.CULL_FACE):re(i.CULL_FACE);let oe=D.side===Vt;Q&&(oe=!oe),Oe(oe),D.blending===Tn&&D.transparent===!1?Pe(wn):Pe(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ue=D.stencilWrite;o.setTest(ue),ue&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Rt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):he(i.SAMPLE_ALPHA_TO_COVERAGE)}function Oe(D){U!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),U=D)}function at(D){D!==jl?(re(i.CULL_FACE),D!==I&&(D===ic?i.cullFace(i.BACK):D===Yl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):he(i.CULL_FACE),I=D}function st(D){D!==F&&(L&&i.lineWidth(D),F=D)}function Rt(D,Q,oe){D?(re(i.POLYGON_OFFSET_FILL),(V!==Q||W!==oe)&&(V=Q,W=oe,a.getReversed()&&(Q=-Q,oe=-oe),i.polygonOffset(Q,oe))):he(i.POLYGON_OFFSET_FILL)}function Wt(D){D?re(i.SCISSOR_TEST):he(i.SCISSOR_TEST)}function Ut(D){D===void 0&&(D=i.TEXTURE0+O-1),Y!==D&&(i.activeTexture(D),Y=D)}function B(D,Q,oe){oe===void 0&&(Y===null?oe=i.TEXTURE0+O-1:oe=Y);let ue=se[oe];ue===void 0&&(ue={type:void 0,texture:void 0},se[oe]=ue),(ue.type!==D||ue.texture!==Q)&&(Y!==oe&&(i.activeTexture(oe),Y=oe),i.bindTexture(D,Q||te[D]),ue.type=D,ue.texture=Q)}function Ht(){let D=se[Y];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function dt(){try{i.compressedTexImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function ft(){try{i.compressedTexImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function fe(){try{i.texSubImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function _t(){try{i.texSubImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function We(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function y(){try{i.texStorage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function H(){try{i.texImage2D(...arguments)}catch(D){Ve("WebGLState:",D)}}function ae(){try{i.texImage3D(...arguments)}catch(D){Ve("WebGLState:",D)}}function ne(D){return p[D]!==void 0?p[D]:i.getParameter(D)}function de(D,Q){p[D]!==Q&&(i.pixelStorei(D,Q),p[D]=Q)}function me(D){C.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),C.copy(D))}function $(D){X.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),X.copy(D))}function ee(D,Q){let oe=l.get(Q);oe===void 0&&(oe=new WeakMap,l.set(Q,oe));let ue=oe.get(D);ue===void 0&&(ue=i.getUniformBlockIndex(Q,D.name),i.uniformBlockBinding(Q,ue,ue),oe.set(D,ue))}function pe(D,Q,oe){let be=l.get(Q).get(D);c[be]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,oe),c[be]=oe)}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},p={},Y=null,se={},u={},c={},f=new WeakMap,v=[],b=null,g=!1,m=null,x=null,T=null,w=null,A=null,M=null,d=null,_=new nt(0,0,0),P=0,E=!1,U=null,I=null,F=null,V=null,W=null,C.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:re,disable:he,bindFramebuffer:Ee,getBoundFramebuffer:xe,drawBuffers:Ne,useProgram:Ke,setBlending:Pe,setMaterial:ke,setFlipSided:Oe,setCullFace:at,setLineWidth:st,setPolygonOffset:Rt,setScissorTest:Wt,activeTexture:Ut,bindTexture:B,unbindTexture:Ht,compressedTexImage2D:dt,compressedTexImage3D:ft,texImage2D:H,texImage3D:ae,pixelStorei:de,getParameter:ne,updateUBOMapping:ee,uniformBlockBinding:pe,texStorage2D:R,texStorage3D:y,texSubImage2D:fe,texSubImage3D:_t,compressedTexSubImage2D:Ue,compressedTexSubImage3D:We,scissor:me,viewport:$,reset:we}}function c0(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,p=new Set,u,f=new WeakMap,v=new Set,b=new FinalizationRegistry(R=>v.delete(R)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,y){return g?new OffscreenCanvas(R,y):Ss("canvas")}function x(R,y,H){let ae=1,ne=We(R);if((ne.width>H||ne.height>H)&&(ae=H/Math.max(ne.width,ne.height)),ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let de=Math.floor(ae*ne.width),me=Math.floor(ae*ne.height);u===void 0&&(u=m(de,me));let $=y?m(de,me):u;return $.width=de,$.height=me,$.getContext("2d").drawImage(R,0,0,de,me),Ge("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+de+"x"+me+")."),$}else return"data"in R&&Ge("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function T(R){return R.type===cn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function w(R){i.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(R,y,H,ae,ne,de=!1){if(R!==null){if(i[R]!==void 0)return i[R];Ge("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let me;ae&&(me=e.get("EXT_texture_norm16"),me||Ge("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===i.RED&&(H===i.FLOAT&&($=i.R32F),H===i.HALF_FLOAT&&($=i.R16F),H===i.UNSIGNED_BYTE&&($=i.R8),H===i.UNSIGNED_SHORT&&me&&($=me.R16_EXT),H===i.SHORT&&me&&($=me.R16_SNORM_EXT)),y===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.R8UI),H===i.UNSIGNED_SHORT&&($=i.R16UI),H===i.UNSIGNED_INT&&($=i.R32UI),H===i.BYTE&&($=i.R8I),H===i.SHORT&&($=i.R16I),H===i.INT&&($=i.R32I)),y===i.RG&&(H===i.FLOAT&&($=i.RG32F),H===i.HALF_FLOAT&&($=i.RG16F),H===i.UNSIGNED_BYTE&&($=i.RG8),H===i.UNSIGNED_SHORT&&me&&($=me.RG16_EXT),H===i.SHORT&&me&&($=me.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RG8UI),H===i.UNSIGNED_SHORT&&($=i.RG16UI),H===i.UNSIGNED_INT&&($=i.RG32UI),H===i.BYTE&&($=i.RG8I),H===i.SHORT&&($=i.RG16I),H===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGB8UI),H===i.UNSIGNED_SHORT&&($=i.RGB16UI),H===i.UNSIGNED_INT&&($=i.RGB32UI),H===i.BYTE&&($=i.RGB8I),H===i.SHORT&&($=i.RGB16I),H===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&($=i.RGBA8UI),H===i.UNSIGNED_SHORT&&($=i.RGBA16UI),H===i.UNSIGNED_INT&&($=i.RGBA32UI),H===i.BYTE&&($=i.RGBA8I),H===i.SHORT&&($=i.RGBA16I),H===i.INT&&($=i.RGBA32I)),y===i.RGB&&(H===i.UNSIGNED_SHORT&&me&&($=me.RGB16_EXT),H===i.SHORT&&me&&($=me.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),y===i.RGBA){let ee=de?_s:tt.getTransfer(ne);H===i.FLOAT&&($=i.RGBA32F),H===i.HALF_FLOAT&&($=i.RGBA16F),H===i.UNSIGNED_BYTE&&($=ee===lt?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&me&&($=me.RGBA16_EXT),H===i.SHORT&&me&&($=me.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function d(R,y){let H;return R?y===null||y===An||y===Ri?H=i.DEPTH24_STENCIL8:y===cn?H=i.DEPTH32F_STENCIL8:y===ss&&(H=i.DEPTH24_STENCIL8,Ge("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===An||y===Ri?H=i.DEPTH_COMPONENT24:y===cn?H=i.DEPTH_COMPONENT32F:y===ss&&(H=i.DEPTH_COMPONENT16),H}function _(R,y){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==St&&R.minFilter!==Tt?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function P(R){let y=new WeakRef(R);n.get(R).__ref=y,v.add(y),b.register(R,y,y)}function E(R){let y=n.get(R).__ref;y!==void 0&&(v.delete(y),b.unregister(y))}function U(R){F(R.target)}function I(R){V(R.target)}function F(R){R.removeEventListener("dispose",U),E(R),O(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&p.delete(R)}function V(R){R.removeEventListener("dispose",I),E(R),G(R)}function W(){for(let R of v){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?V(y):F(y))}v.clear(),p.clear()}function O(R){let y=n.get(R);if(y.__webglInit===void 0)return;let H=R.source,ae=f.get(H);if(ae){let ne=ae[y.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&L(R),Object.keys(ae).length===0&&f.delete(H)}n.remove(R)}function L(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let H=R.source,ae=f.get(H);delete ae[y.__cacheKey],a.memory.textures--}function G(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=R.depthTexture;if(H&&H.renderTarget===R&&F(H),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(y.__webglFramebuffer[ne]))for(let de=0;de<y.__webglFramebuffer[ne].length;de++)i.deleteFramebuffer(y.__webglFramebuffer[ne][de]);else i.deleteFramebuffer(y.__webglFramebuffer[ne]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ne])}else{if(Array.isArray(y.__webglFramebuffer))for(let ne=0;ne<y.__webglFramebuffer.length;ne++)i.deleteFramebuffer(y.__webglFramebuffer[ne]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ne=0;ne<y.__webglColorRenderbuffer.length;ne++)y.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ne]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ae=R.textures;for(let ne=0,de=ae.length;ne<de;ne++){let me=n.get(ae[ne]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ae[ne])}n.remove(R)}let k=0;function Y(){k=0}function se(){return k}function j(R){k=R}function ie(){let R=k;return R>=s.maxTextures&&Ge("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,R}function C(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function X(R,y){let H=n.get(R);if(R.isVideoTexture&&_t(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&H.__version!==R.version){let ae=R.image;if(ae===null)Ge("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Ge("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(H,R,y);return}}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+y)}function J(R,y){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Pe(H,R,y);return}else R.isExternalTexture&&(H.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+y)}function te(R,y){let H=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){Pe(H,R,y);return}t.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+y)}function re(R,y){let H=n.get(R);if(R.version>0&&H.__version!==R.version){ke(H,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+y)}let he={[wi]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[Hr]:i.MIRRORED_REPEAT},Ee={[St]:i.NEAREST,[xa]:i.NEAREST_MIPMAP_NEAREST,[vc]:i.NEAREST_MIPMAP_LINEAR,[Tt]:i.LINEAR,[fh]:i.LINEAR_MIPMAP_NEAREST,[gn]:i.LINEAR_MIPMAP_LINEAR},xe={[vh]:i.NEVER,[Ec]:i.ALWAYS,[xh]:i.LESS,[Tc]:i.LEQUAL,[bh]:i.EQUAL,[Ac]:i.GEQUAL,[_h]:i.GREATER,[yh]:i.NOTEQUAL};function Ne(R,y){let H=y.magFilter,ae=y.minFilter;if(y.type===cn&&y.format!==Nn&&y.format!==zn&&e.has("OES_texture_float_linear")===!1&&((H!==St||ae!==St&&ae!==xa)&&Dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=St,ae=ae!==St&&ae!==Tt&&y.mipmaps.length>0?xa:St),i.texParameteri(R,i.TEXTURE_WRAP_S,he[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,he[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,he[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ee[H]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ee[ae]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,xe[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===St||y.minFilter!==vc&&y.minFilter!==gn||y.type===cn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ke(R,y){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",U),P(y));let ae=y.source,ne=f.get(ae);ne===void 0&&(ne={},f.set(ae,ne));let de=C(y);if(de!==R.__cacheKey){ne[de]===void 0&&(ne[de]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ne[de].usedTimes++;let me=ne[R.__cacheKey];me!==void 0&&(ne[R.__cacheKey].usedTimes--,me.usedTimes===0&&L(y)),R.__cacheKey=de,R.__webglTexture=ne[de].texture}return H}function le(R,y,H){return Math.floor(Math.floor(R/H)/y)}function Ie(R,y,H,ae){let de=R.updateRanges;if(de.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,H,ae,y.data);else{de.sort((we,D)=>we.start-D.start);let me=0;for(let we=1;we<de.length;we++){let D=de[me],Q=de[we],oe=D.start+D.count,ue=le(Q.start,y.width,4),be=le(D.start,y.width,4);Q.start<=oe+1&&ue===be&&le(Q.start+Q.count-1,y.width,4)===ue?D.count=Math.max(D.count,Q.start+Q.count-D.start):(++me,de[me]=Q)}de.length=me+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),pe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let we=0,D=de.length;we<D;we++){let Q=de[we],oe=Math.floor(Q.start/4),ue=Math.ceil(Q.count/4),be=oe%y.width,_e=Math.floor(oe/y.width),Be=ue,ce=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,_e),t.texSubImage2D(i.TEXTURE_2D,0,be,_e,Be,ce,H,ae,y.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,pe)}}function Pe(R,y,H){let ae=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ae=i.TEXTURE_3D);let ne=Ke(R,y),de=y.source;t.bindTexture(ae,R.__webglTexture,i.TEXTURE0+H);let me=n.get(de);if(de.version!==me.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ce=tt.getPrimaries(tt.workingColorSpace),Xe=y.colorSpace===Qt?null:tt.getPrimaries(y.colorSpace),Ce=y.colorSpace===Qt||ce===Xe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ce)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ee=x(y.image,!1,s.maxTextureSize);ee=Ue(y,ee);let pe=r.convert(y.format,y.colorSpace),we=r.convert(y.type),D=M(y.internalFormat,pe,we,y.normalized,y.colorSpace,y.isVideoTexture);Ne(ae,y);let Q,oe=y.mipmaps,ue=y.isVideoTexture!==!0,be=me.__version===void 0||ne===!0,_e=de.dataReady,Be=_(y,ee);if(y.isDepthTexture)D=d(y.format===zn,y.type),be&&(ue?t.texStorage2D(i.TEXTURE_2D,1,D,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,D,ee.width,ee.height,0,pe,we,null));else if(y.isDataTexture)if(oe.length>0){ue&&be&&t.texStorage2D(i.TEXTURE_2D,Be,D,oe[0].width,oe[0].height);for(let ce=0,Xe=oe.length;ce<Xe;ce++)Q=oe[ce],ue?_e&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Q.width,Q.height,pe,we,Q.data):t.texImage2D(i.TEXTURE_2D,ce,D,Q.width,Q.height,0,pe,we,Q.data);y.generateMipmaps=!1}else ue?(be&&t.texStorage2D(i.TEXTURE_2D,Be,D,ee.width,ee.height),_e&&Ie(y,ee,pe,we)):t.texImage2D(i.TEXTURE_2D,0,D,ee.width,ee.height,0,pe,we,ee.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ue&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,D,oe[0].width,oe[0].height,ee.depth);for(let ce=0,Xe=oe.length;ce<Xe;ce++)if(Q=oe[ce],y.format!==En)if(pe!==null)if(ue){if(_e)if(y.layerUpdates.size>0){let Ce=Fc(Q.width,Q.height,y.format,y.type);for(let ye of y.layerUpdates){let Ze=Q.data.subarray(ye*Ce/Q.data.BYTES_PER_ELEMENT,(ye+1)*Ce/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,ye,Q.width,Q.height,1,pe,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,ee.depth,pe,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,D,Q.width,Q.height,ee.depth,0,Q.data,0,0);else Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?_e&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,Q.width,Q.height,ee.depth,pe,we,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,D,Q.width,Q.height,ee.depth,0,pe,we,Q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ue&&be&&t.texStorage2D(i.TEXTURE_2D,Be,D,oe[0].width,oe[0].height);for(let ce=0,Xe=oe.length;ce<Xe;ce++)Q=oe[ce],y.format!==En?pe!==null?ue?_e&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,Q.width,Q.height,pe,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,D,Q.width,Q.height,0,Q.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?_e&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,Q.width,Q.height,pe,we,Q.data):t.texImage2D(i.TEXTURE_2D,ce,D,Q.width,Q.height,0,pe,we,Q.data)}else if(y.isDataArrayTexture)if(ue){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Be,D,ee.width,ee.height,ee.depth),_e)if(y.layerUpdates.size>0){let ce=Fc(ee.width,ee.height,y.format,y.type);for(let Xe of y.layerUpdates){let Ce=ee.data.subarray(Xe*ce/ee.data.BYTES_PER_ELEMENT,(Xe+1)*ce/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xe,ee.width,ee.height,1,pe,we,Ce)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,pe,we,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,D,ee.width,ee.height,ee.depth,0,pe,we,ee.data);else if(y.isData3DTexture)ue?(be&&t.texStorage3D(i.TEXTURE_3D,Be,D,ee.width,ee.height,ee.depth),_e&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,pe,we,ee.data)):t.texImage3D(i.TEXTURE_3D,0,D,ee.width,ee.height,ee.depth,0,pe,we,ee.data);else if(y.isFramebufferTexture){if(be)if(ue)t.texStorage2D(i.TEXTURE_2D,Be,D,ee.width,ee.height);else{let ce=ee.width,Xe=ee.height;for(let Ce=0;Ce<Be;Ce++)t.texImage2D(i.TEXTURE_2D,Ce,D,ce,Xe,0,pe,we,null),ce>>=1,Xe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ce=i.canvas;if(ce.getAttribute("content")!=="drawable"&&ce.setAttribute("content","drawable"),ee.hasAttribute("drawable")||ee.setAttribute("drawable",""),ee.parentNode!==ce){ce.appendChild(ee),p.add(y),ce.onpaint=Ze=>{let Ct=Ze.changedElements;for(let vn of p)Ct.includes(vn.image)&&(vn.needsUpdate=!0)},ce.requestPaint();return}let Xe;try{Xe=ce.getElementImageDefaultSize(ee)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;ce.requestPaint();return}let Ce=Math.ceil(Xe.width),ye=Math.ceil(Xe.height);if(Ce===0||ye===0)return;(be||R.__width!==Ce||R.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ce,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Ce,R.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ee,{width:Ce,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(ue&&be){let ce=We(oe[0]);t.texStorage2D(i.TEXTURE_2D,Be,D,ce.width,ce.height)}for(let ce=0,Xe=oe.length;ce<Xe;ce++)Q=oe[ce],ue?_e&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,pe,we,Q):t.texImage2D(i.TEXTURE_2D,ce,D,pe,we,Q);y.generateMipmaps=!1}else if(ue){if(be){let ce=We(ee);t.texStorage2D(i.TEXTURE_2D,Be,D,ce.width,ce.height)}_e&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,we,ee)}else t.texImage2D(i.TEXTURE_2D,0,D,pe,we,ee);T(y)&&y.mipmapsAutoUpdate===!0&&w(ae),me.__version=de.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function ke(R,y,H){if(y.image.length!==6)return;let ae=Ke(R,y),ne=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+H);let de=n.get(ne);if(ne.version!==de.__version||ae===!0){t.activeTexture(i.TEXTURE0+H);let me=tt.getPrimaries(tt.workingColorSpace),$=y.colorSpace===Qt?null:tt.getPrimaries(y.colorSpace),ee=y.colorSpace===Qt||me===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let pe=y.isCompressedTexture||y.image[0].isCompressedTexture,we=y.image[0]&&y.image[0].isDataTexture,D=[];for(let ye=0;ye<6;ye++)!pe&&!we?D[ye]=x(y.image[ye],!0,s.maxCubemapSize):D[ye]=we?y.image[ye].image:y.image[ye],D[ye]=Ue(y,D[ye]);let Q=D[0],oe=r.convert(y.format,y.colorSpace),ue=r.convert(y.type),be=M(y.internalFormat,oe,ue,y.normalized,y.colorSpace),_e=y.isVideoTexture!==!0,Be=de.__version===void 0||ae===!0,ce=ne.dataReady,Xe=_(y,Q);Ne(i.TEXTURE_CUBE_MAP,y);let Ce;if(y.isDepthTexture){if(be=d(y.format===zn,y.type),Be)if(_e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,Q.width,Q.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,be,Q.width,Q.height,0,oe,ue,null)}else if(pe){_e&&Be&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,be,Q.width,Q.height);for(let ye=0;ye<6;ye++){Ce=D[ye].mipmaps;for(let Ze=0;Ze<Ce.length;Ze++){let Ct=Ce[Ze];y.format!==En?oe!==null?_e?ce&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,0,0,Ct.width,Ct.height,oe,Ct.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,be,Ct.width,Ct.height,0,Ct.data):Ge("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,0,0,Ct.width,Ct.height,oe,ue,Ct.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze,be,Ct.width,Ct.height,0,oe,ue,Ct.data)}}}else{if(Ce=y.mipmaps,_e&&Be){Ce.length>0&&Xe++;let ye=We(D[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Xe,be,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(we){_e?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,D[ye].width,D[ye].height,oe,ue,D[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,be,D[ye].width,D[ye].height,0,oe,ue,D[ye].data);for(let Ze=0;Ze<Ce.length;Ze++){let vn=Ce[Ze].image[ye].image;_e?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,0,0,vn.width,vn.height,oe,ue,vn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,be,vn.width,vn.height,0,oe,ue,vn.data)}}else{_e?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,oe,ue,D[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,be,oe,ue,D[ye]);for(let Ze=0;Ze<Ce.length;Ze++){let Ct=Ce[Ze];_e?ce&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,0,0,oe,ue,Ct.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ze+1,be,oe,ue,Ct.image[ye])}}}T(y)&&y.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),de.__version=ne.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function Oe(R,y,H,ae,ne,de){let me=r.convert(H.format,H.colorSpace),$=r.convert(H.type),ee=M(H.internalFormat,me,$,H.normalized,H.colorSpace),pe=n.get(y),we=n.get(H);if(we.__renderTarget=y,!pe.__hasExternalTextures){let D=Math.max(1,y.width>>de),Q=Math.max(1,y.height>>de);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,de,ee,D,Q,y.depth,0,me,$,null):t.texImage2D(ne,de,ee,D,Q,0,me,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ne,we.__webglTexture,0,ft(y)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ne,we.__webglTexture,de),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(R,y,H){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let ae=y.depthTexture,ne=ae&&ae.isDepthTexture?ae.type:null,de=d(y.stencilBuffer,ne),me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;fe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(y),de,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(y),de,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,de,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,R)}else{let ae=y.textures;for(let ne=0;ne<ae.length;ne++){let de=ae[ne],me=r.convert(de.format,de.colorSpace),$=r.convert(de.type),ee=M(de.internalFormat,me,$,de.normalized,de.colorSpace);fe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft(y),ee,y.width,y.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft(y),ee,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ee,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function st(R,y,H){let ae=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ne=n.get(y.depthTexture);ne.__renderTarget=y;let de=ae?y.depthTexture.image[0]:y.depthTexture.image;(!ne.__webglTexture||de.width!==y.width||de.height!==y.height)&&(de.width=y.width,de.height=y.height,y.depthTexture.needsUpdate=!0),ae?re(y.depthTexture,0):X(y.depthTexture,0);let me=ne.__webglTexture,$=ft(y),ee=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,pe=y.depthTexture.format===zn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Nn)fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,me,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,me,0);else if(y.depthTexture.format===zn)fe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,pe,ee,me,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,pe,ee,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Rt(R){let y=n.get(R),H=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let ae=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ae){let ne=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ae.removeEventListener("dispose",ne)};ae.addEventListener("dispose",ne),y.__depthDisposeCallback=ne}y.__boundDepthTexture=ae}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let ae=0;ae<6;ae++)st(y.__webglFramebuffer[ae],R,ae);else R.texture.mipmaps.length>0?st(y.__webglFramebuffer[0],R,0):st(y.__webglFramebuffer,R,0);else if(H){y.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[ae]),y.__webglDepthbuffer[ae]===void 0)y.__webglDepthbuffer[ae]=i.createRenderbuffer(),at(y.__webglDepthbuffer[ae],R,!1);else{let ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=y.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),at(y.__webglDepthbuffer,R,!1);else{let ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,de),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,de)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(R,y,H){let ae=n.get(R);y!==void 0&&Oe(ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&Rt(R)}function Ut(R){let y=R.texture,H=n.get(R),ae=n.get(y);R.addEventListener("dispose",I),P(R);let ne=R.textures,de=R.isWebGLCubeRenderTarget===!0,me=ne.length>1;if(me||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=y.version,a.memory.textures++),de){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let ee=0;ee<y.mipmaps.length;ee++)H.__webglFramebuffer[$][ee]=i.createFramebuffer()}else H.__webglFramebuffer[$]=i.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)H.__webglFramebuffer[$]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(me)for(let $=0,ee=ne.length;$<ee;$++){let pe=n.get(ne[$]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&fe(R)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<ne.length;$++){let ee=ne[$];H.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[$]);let pe=r.convert(ee.format,ee.colorSpace),we=r.convert(ee.type),D=M(ee.internalFormat,pe,we,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),Q=ft(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,H.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),at(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(de){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)Oe(H.__webglFramebuffer[$][ee],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,ee);else Oe(H.__webglFramebuffer[$],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);T(y)?w(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(me){for(let $=0,ee=ne.length;$<ee;$++){let pe=ne[$],we=n.get(pe),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,we.__webglTexture),Ne(D,pe),Oe(H.__webglFramebuffer,R,pe,i.COLOR_ATTACHMENT0+$,D,0),T(pe)&&w(D)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,ae.__webglTexture),Ne($,y),y.mipmaps.length>0)for(let ee=0;ee<y.mipmaps.length;ee++)Oe(H.__webglFramebuffer[ee],R,y,i.COLOR_ATTACHMENT0,$,ee);else Oe(H.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,$,0);T(y)?w($):y.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Rt(R)}function B(R){let y=R.textures;for(let H=0,ae=y.length;H<ae;H++){let ne=y[H];if(T(ne)&&ne.mipmapsAutoUpdate===!0){let de=A(R),me=n.get(ne).__webglTexture;t.bindTexture(de,me),w(de),t.unbindTexture()}}}let Ht=[];function dt(R){if(R.samples>0){if(fe(R)===!1){let y=R.textures,H=R.width,ae=R.height,ne=i.COLOR_BUFFER_BIT,de=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(R),$=y.length>1;if($)for(let pe=0;pe<y.length;pe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let pe=0;pe<y.length;pe++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[pe]);let we=n.get(y[pe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,we,0)}i.blitFramebuffer(0,0,H,ae,0,0,H,ae,ne,i.NEAREST),c===!0&&(Ht.length=0,Ht.push(i.COLOR_ATTACHMENT0+pe),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ht.push(de),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ht))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let pe=0;pe<y.length;pe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,me.__webglColorRenderbuffer[pe]);let we=n.get(y[pe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,we,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ft(R){return Math.min(s.maxSamples,R.samples)}function fe(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function _t(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Ue(R,y){let H=R.colorSpace,ae=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==bs&&H!==Qt&&(tt.getTransfer(H)===lt?(ae!==En||ne!==Gt)&&Ge("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ve("WebGLTextures: Unsupported texture color space:",H)),y}function We(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=ie,this.resetTextureUnits=Y,this.getTextureUnits=se,this.setTextureUnits=j,this.setTexture2D=X,this.setTexture2DArray=J,this.setTexture3D=te,this.setTextureCube=re,this.rebindTextures=Wt,this.setupRenderTarget=Ut,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=dt,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Oe,this.useMultisampledRTT=fe,this.dispose=W}function l0(i,e){function t(n,s=Qt){let r,a=tt.getTransfer(s);if(n===Gt)return i.UNSIGNED_BYTE;if(n===_a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ya)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===yc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===xc)return i.BYTE;if(n===bc)return i.SHORT;if(n===ss)return i.UNSIGNED_SHORT;if(n===ba)return i.INT;if(n===An)return i.UNSIGNED_INT;if(n===cn)return i.FLOAT;if(n===ln)return i.HALF_FLOAT;if(n===Sc)return i.ALPHA;if(n===Mc)return i.RGB;if(n===En)return i.RGBA;if(n===Nn)return i.DEPTH_COMPONENT;if(n===zn)return i.DEPTH_STENCIL;if(n===Sa)return i.RED;if(n===Ma)return i.RED_INTEGER;if(n===pi)return i.RG;if(n===wa)return i.RG_INTEGER;if(n===Ta)return i.RGBA_INTEGER;if(n===Hs||n===qs||n===Xs||n===Zs)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Hs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Hs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Aa||n===Ea||n===Ra||n===Ca)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Aa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ea)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ra)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ca)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pa||n===Ia||n===La||n===Da||n===Na||n===js||n===Fa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pa||n===Ia)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===La)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Da)return r.COMPRESSED_R11_EAC;if(n===Na)return r.COMPRESSED_SIGNED_R11_EAC;if(n===js)return r.COMPRESSED_RG11_EAC;if(n===Fa)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Oa||n===Ua||n===za||n===ka||n===Ba||n===Va||n===Ga||n===Wa||n===Ha||n===qa||n===Xa||n===Za||n===ja||n===Ya)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ua)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===za)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ka)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ba)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Va)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ga)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ha)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Xa)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Za)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ja)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ya)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ka||n===Ja||n===Qa)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Ka)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ja)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$a||n===eo||n===Ys||n===to)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$a)return r.COMPRESSED_RED_RGTC1_EXT;if(n===eo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ys)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===to)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ri?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var h0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u0=`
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

}`,Kc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ds(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ze({vertexShader:h0,fragmentShader:u0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new De(new an(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Jc=class extends Fn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,p=null,u=null,f=null,v=null,b=typeof XRWebGLBinding<"u",g=new Kc,m={},x=t.getContextAttributes(),T=null,w=null,A=[],M=[],d=new Le,_=null,P=null,E=new yt;E.viewport=new it;let U=new yt;U.viewport=new it;let I=[E,U],F=new pa,V=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let X=A[C];return X===void 0&&(X=new Ki,A[C]=X),X.getTargetRaySpace()},this.getControllerGrip=function(C){let X=A[C];return X===void 0&&(X=new Ki,A[C]=X),X.getGripSpace()},this.getHand=function(C){let X=A[C];return X===void 0&&(X=new Ki,A[C]=X),X.getHandSpace()};function O(C){let X=M.indexOf(C.inputSource);if(X===-1)return;let J=A[X];J!==void 0&&(J.update(C.inputSource,C.frame,l||a),J.dispatchEvent({type:C.type,data:C.inputSource}))}function L(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",G);for(let C=0;C<A.length;C++){let X=M[C];X!==null&&(M[C]=null,A[C].disconnect(X))}V=null,W=null,g.reset();for(let C in m)delete m[C];if(e.setRenderTarget(T),f=null,u=null,p=null,s=null,w=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(_),e.setSize(d.width,d.height,!1),P!==null){let C=P.camera;C.fov=P.fov,C.zoom=P.zoom,C.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){r=C,n.isPresenting===!0&&Ge("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){o=C,n.isPresenting===!0&&Ge("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(C){l=C},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&b&&(p=new XRWebGLBinding(s,t)),p},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(C){if(s=C,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",L),s.addEventListener("inputsourceschange",G),x.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let J=null,te=null,re=null;x.depth&&(re=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=x.stencil?zn:Nn,te=x.stencil?Ri:An);let he={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(he),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Ot(u.textureWidth,u.textureHeight,{format:En,type:Gt,depthTexture:new Jn(u.textureWidth,u.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let J={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Ot(f.framebufferWidth,f.framebufferHeight,{format:En,type:Gt,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function G(C){for(let X=0;X<C.removed.length;X++){let J=C.removed[X],te=M.indexOf(J);te>=0&&(M[te]=null,A[te].disconnect(J))}for(let X=0;X<C.added.length;X++){let J=C.added[X],te=M.indexOf(J);if(te===-1){for(let he=0;he<A.length;he++)if(he>=M.length){M.push(J),te=he;break}else if(M[he]===null){M[he]=J,te=he;break}if(te===-1)break}let re=A[te];re&&re.connect(J)}}function k(C,X){X===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(X.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(s===null)return;let X=C.near,J=C.far;g.texture!==null&&(g.depthNear>0&&(X=g.depthNear),g.depthFar>0&&(J=g.depthFar)),F.near=U.near=E.near=X,F.far=U.far=E.far=J,(V!==F.near||W!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,W=F.far),F.layers.mask=C.layers.mask|6,E.layers.mask=F.layers.mask&-5,U.layers.mask=F.layers.mask&-3;let te=C.parent,re=F.cameras;k(F,te);for(let he=0;he<re.length;he++)k(re[he],te);F.projectionMatrix.copy(E.projectionMatrix),F.projectionMatrixInverse.copy(E.projectionMatrixInverse),P===null&&C.isPerspectiveCamera&&(P={camera:C,fov:C.fov,zoom:C.zoom}),Y(C,F,te)};function Y(C,X,J){J===null?C.matrix.copy(X.matrixWorld):(C.matrix.copy(J.matrixWorld),C.matrix.invert(),C.matrix.multiply(X.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(X.projectionMatrix),C.projectionMatrixInverse.copy(X.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Xr*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(C){c=C,u!==null&&(u.fixedFoveation=C),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=C)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(C){return m[C]};let se=null;function j(C,X){if(h=X.getViewerPose(l||a),v=X,h!==null){let J=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let te=!1;J.length!==F.cameras.length&&(F.cameras.length=0,te=!0);for(let xe=0;xe<J.length;xe++){let Ne=J[xe],Ke=null;if(f!==null)Ke=f.getViewport(Ne);else{let Ie=p.getViewSubImage(u,Ne);Ke=Ie.viewport,xe===0&&(e.setRenderTargetTextures(w,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(w))}let le=I[xe];le===void 0&&(le=new yt,le.layers.enable(xe),le.viewport=new it,I[xe]=le),le.matrix.fromArray(Ne.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ne.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(Ke.x,Ke.y,Ke.width,Ke.height),xe===0&&(F.matrix.copy(le.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),te===!0&&F.cameras.push(le)}let re=s.enabledFeatures;if(re&&re.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){p=n.getBinding();let xe=p.getDepthInformation(J[0]);xe&&xe.isValid&&xe.texture&&g.init(xe,s.renderState)}if(re&&re.includes("camera-access")&&b){e.state.unbindTexture(),p=n.getBinding();for(let xe=0;xe<J.length;xe++){let Ne=J[xe].camera;if(Ne){let Ke=m[Ne];Ke||(Ke=new Ds,m[Ne]=Ke);let le=p.getCameraImage(Ne);Ke.sourceTexture=le}}}}for(let J=0;J<A.length;J++){let te=M[J],re=A[J];te!==null&&re!==void 0&&re.update(te,X,l||a)}se&&se(C,X),X.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:X}),v=null}let ie=new $h;ie.setAnimationLoop(j),this.setAnimationLoop=function(C){se=C},this.dispose=function(){}}},d0=new ot,lu=new qe;lu.set(-1,0,0,0,1,0,0,0,1);function f0(i,e){function t(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,Lc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,x,T,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),p(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&f(g,m,w)):m.isMeshMatcapMaterial?(r(g,m),v(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),b(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,x,T):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,t(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Vt&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,t(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Vt&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,t(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,t(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let x=e.get(m),T=x.envMap,w=x.envMapRotation;T&&(g.envMap.value=T,g.envMapRotation.value.setFromMatrix4(d0.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(lu),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,x,T){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*x,g.scale.value=T*.5,m.map&&(g.map.value=m.map,t(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,t(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,t(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function p(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,x){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Vt&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,m){m.matcap&&(g.matcap.value=m.matcap)}function b(g,m){let x=e.get(m).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p0(i,e,t,n){let s={},r={};function a(x,T){let w=T.program;n.uniformBlockBinding(x,w,s[x.id])}function o(x,T){let w=s[x.id];w===void 0&&(v(x),w=c(x),s[x.id]=w,x.addEventListener("dispose",g));let A=T.program;n.updateUBOMapping(x,A);let M=e.render.frame;r[x.id]!==M&&(l(x),r[x.id]=M)}function c(x){let T=i.createBuffer(),w=x.__size,A=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,w,A),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function l(x){let T=s[x.id],w=x.uniforms,A=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let M=0,d=w.length;M<d;M++){let _=w[M];if(Array.isArray(_))for(let P=0,E=_.length;P<E;P++)h(_[P],M,P,A);else h(_,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,T,w,A){if(u(x,T,w,A)===!0){let M=x.__offset,d=x.value;if(Array.isArray(d)){let _=0;for(let P=0;P<d.length;P++){let E=d[P],U=b(E,!0);p(E,x.__data,_),_+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else p(d,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,x.__data)}}function p(x,T,w){typeof x=="number"||typeof x=="boolean"?T[w]=x:x.isMatrix3?(T[w]=x.elements[0],T[w+1]=x.elements[1],T[w+2]=x.elements[2],T[w+3]=0,T[w+4]=x.elements[3],T[w+5]=x.elements[4],T[w+6]=x.elements[5],T[w+7]=0,T[w+8]=x.elements[6],T[w+9]=x.elements[7],T[w+10]=x.elements[8],T[w+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-w),w):x.toArray(T,w)}function u(x,T,w,A){let M=x.value,d=T+"_"+w;if(Array.isArray(M)){A[d]===void 0&&(A[d]=[]);let _=A[d],P=!1;for(let E=0;E<M.length;E++)f(M[E],_,E)===!0&&(P=!0);return P}return f(M,A,d)}function f(x,T,w){if(T[w]===void 0)return typeof x=="number"||typeof x=="boolean"?T[w]=x:ArrayBuffer.isView(x)?T[w]=x.slice():T[w]=x.clone(),!0;{let A=T[w];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return T[w]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function v(x){let T=x.uniforms,w=0,A=16;for(let d=0,_=T.length;d<_;d++){let P=Array.isArray(T[d])?T[d]:[T[d]];for(let E=0,U=P.length;E<U;E++){let I=P[E],F=Array.isArray(I.value)?I.value:[I.value],V=Array.isArray(T[d])||Array.isArray(I.value),W=w;for(let L=0,G=F.length;L<G;L++){let k=F[L],Y=b(k,V),se=w%A,j=se%Y.boundary,ie=se+j;w+=j,ie!==0&&A-ie<Y.storage&&(w+=A-ie),L===0&&(W=w),w+=Y.storage}let O=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new O((w-W)/Float32Array.BYTES_PER_ELEMENT),I.__offset=W}}let M=w%A;return M>0&&(w+=A-M),x.__size=w,x.__cache={},this}function b(x,T){let w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=16,w.storage=48):x.isMatrix4?(w.boundary=16,w.storage=64):x.isTexture?Ge("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(w.boundary=16,w.storage=x.byteLength):Ge("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(x){let T=x.target;T.removeEventListener("dispose",g),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function m(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:a,update:o,dispose:m}}var m0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),kn=null;function g0(){return kn===null&&(kn=new Cs(m0,16,16,pi,ln),kn.name="DFG_LUT",kn.minFilter=Tt,kn.magFilter=Tt,kn.wrapS=dn,kn.wrapT=dn,kn.generateMipmaps=!1,kn.needsUpdate=!0),kn}var co=class{constructor(e={}){let{canvas:t=Mh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Gt}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let b=f,g=new Set([Ta,wa,Ma]),m=new Set([Gt,An,ss,Ri,_a,ya]),x=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,d=[],_=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,U=!1,I=null,F=null,V=null,W=null;this._outputColorSpace=zt;let O=0,L=0,G=null,k=-1,Y=null,se=new it,j=new it,ie=null,C=new nt(0),X=0,J=t.width,te=t.height,re=1,he=null,Ee=null,xe=new it(0,0,J,te),Ne=new it(0,0,J,te),Ke=!1,le=new Ti,Ie=new Jr,Pe=!1,ke=!1,Oe=new ot,at=new N,st=new it,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wt=!1;function Ut(){return G===null?re:1}let B=n;function Ht(S,z){return t.getContext(S,z)}let dt,ft,fe,_t,Ue,We,R,y,H,ae,ne,de,me,$,ee,pe,we,D,Q,oe,ue,be,_e;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:p};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Xe,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",ye,!1),B===null){let z="webgl2";if(B=Ht(z,S),B===null)throw Ht(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Be()}catch(S){throw t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),Ve("WebGLRenderer: "+S.message),S}function Be(){dt=new Em(B),dt.init(),ue=new l0(B,dt),ft=new gm(B,dt,e,ue),fe=new o0(B,dt),ft.reversedDepthBuffer&&u&&fe.buffers.depth.setReversed(!0),F=B.createFramebuffer(),V=B.createFramebuffer(),W=B.createFramebuffer(),_t=new Pm(B),Ue=new Zg,We=new c0(B,dt,fe,Ue,ft,ue,_t),R=new Am(E),y=new Rd(B),be=new pm(B,y),H=new Rm(B,y,_t,be),ae=new Lm(B,H,y,be,_t),D=new Im(B,ft,We),ee=new vm(Ue),ne=new Xg(E,R,dt,ft,be,ee),de=new f0(E,Ue),me=new Yg,$=new t0(dt),we=new fm(E,R,fe,ae,v,c),pe=new a0(E,ae,ft),_e=new p0(B,_t,ft,fe),Q=new mm(B,dt,_t),oe=new Cm(B,dt,_t),_t.programs=ne.programs,E.capabilities=ft,E.extensions=dt,E.properties=Ue,E.renderLists=me,E.shadowMap=pe,E.state=fe,E.info=_t}b!==Gt&&(P=new Nm(b,t.width,t.height,o,s,r));let ce=new Jc(E,B);this.xr=ce,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=dt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=dt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return re},this.setPixelRatio=function(S){S===void 0||S===re||(re=S,this.setSize(J,te,!1))},this.getSize=function(S){return S.set(J,te)},this.setSize=function(S,z,K=!0){if(ce.isPresenting){Ge("WebGLRenderer: Can't change size while VR device is presenting.");return}J=S,te=z,t.width=Math.floor(S*re),t.height=Math.floor(z*re),K===!0&&(t.style.width=S+"px",t.style.height=z+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(J*re,te*re).floor()},this.setDrawingBufferSize=function(S,z,K){J=S,te=z,re=K,t.width=Math.floor(S*K),t.height=Math.floor(z*K),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,S,z)},this.setEffects=function(S){if(b===Gt){Ve("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let z=0;z<S.length;z++)if(S[z].isOutputPass===!0){Ge("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(se)},this.getViewport=function(S){return S.copy(xe)},this.setViewport=function(S,z,K,q){S.isVector4?xe.set(S.x,S.y,S.z,S.w):xe.set(S,z,K,q),fe.viewport(se.copy(xe).multiplyScalar(Ut()).round())},this.getScissor=function(S){return S.copy(Ne)},this.setScissor=function(S,z,K,q){S.isVector4?Ne.set(S.x,S.y,S.z,S.w):Ne.set(S,z,K,q),fe.scissor(j.copy(Ne).multiplyScalar(Ut()).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(S){fe.setScissorTest(Ke=S)},this.setOpaqueSort=function(S){he=S},this.setTransparentSort=function(S){Ee=S},this.getClearColor=function(S){return S.copy(we.getClearColor())},this.setClearColor=function(){we.setClearColor(...arguments)},this.getClearAlpha=function(){return we.getClearAlpha()},this.setClearAlpha=function(){we.setClearAlpha(...arguments)},this.clear=function(S=!0,z=!0,K=!0){let q=0;if(S){let Z=!1;if(G!==null){let ge=G.texture.format;Z=g.has(ge)}if(Z){let ge=G.texture.type,Te=m.has(ge),ve=we.getClearColor(),Me=we.getClearAlpha(),Fe=ve.r,He=ve.g,et=ve.b;Te?(x[0]=Fe,x[1]=He,x[2]=et,x[3]=Me,B.clearBufferuiv(B.COLOR,0,x)):(T[0]=Fe,T[1]=He,T[2]=et,T[3]=Me,B.clearBufferiv(B.COLOR,0,T))}else q|=B.COLOR_BUFFER_BIT}z&&(q|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(q|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&B.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),I=S},this.dispose=function(){t.removeEventListener("webglcontextlost",Xe,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),P!==null&&P.dispose(),we.dispose(),me.dispose(),$.dispose(),We.dispose(),Ue.dispose(),R.dispose(),ae.dispose(),H.dispose(),be.dispose(),_e.dispose(),ne.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",cl),ce.removeEventListener("sessionend",ll),gi.stop()};function Xe(S){S.preventDefault(),Cc("WebGLRenderer: Context Lost."),U=!0}function Ce(){Cc("WebGLRenderer: Context Restored."),U=!1;let S=_t.autoReset,z=pe.enabled,K=pe.autoUpdate,q=pe.needsUpdate,Z=pe.type;Be(),_t.autoReset=S,pe.enabled=z,pe.autoUpdate=K,pe.needsUpdate=q,pe.type=Z}function ye(S){Ve("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ze(S){let z=S.target;z.removeEventListener("dispose",Ze),Ct(z)}function Ct(S){vn(S),Ue.remove(S)}function vn(S){let z=Ue.get(S).programs;z!==void 0&&(z.forEach(function(K){ne.releaseProgram(K)}),(S.isShaderMaterial||S.isNodeMaterial)&&ne.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,K,q,Z,ge){z===null&&(z=Rt);let Te=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ve=ku(S,z,K,q,Z);fe.setMaterial(q,Te);let Me=K.index,Fe=1;if(q.wireframe===!0){if(Me=H.getWireframeAttribute(K),Me===void 0)return;Fe=2}let He=K.drawRange,et=K.attributes.position,Re=He.start*Fe,$e=(He.start+He.count)*Fe;ge!==null&&(Re=Math.max(Re,ge.start*Fe),$e=Math.min($e,(ge.start+ge.count)*Fe)),Me!==null?(Re=Math.max(Re,0),$e=Math.min($e,Me.count)):et!=null&&(Re=Math.max(Re,0),$e=Math.min($e,et.count));let wt=$e-Re;if(wt<0||wt===1/0)return;be.setup(Z,q,ve,K,Me);let gt,pt=Q;if(Me!==null&&(gt=y.get(Me),pt=oe,pt.setIndex(gt)),Z.isMesh)q.wireframe===!0?(fe.setLineWidth(q.wireframeLinewidth*Ut()),pt.setMode(B.LINES)):pt.setMode(B.TRIANGLES);else if(Z.isLine){let qt=q.linewidth;qt===void 0&&(qt=1),fe.setLineWidth(qt*Ut()),Z.isLineSegments?pt.setMode(B.LINES):Z.isLineLoop?pt.setMode(B.LINE_LOOP):pt.setMode(B.LINE_STRIP)}else Z.isPoints?pt.setMode(B.POINTS):Z.isSprite&&pt.setMode(B.TRIANGLES);if(Z.isBatchedMesh)if(dt.get("WEBGL_multi_draw"))pt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let qt=Z._multiDrawStarts,Ae=Z._multiDrawCounts,Kt=Z._multiDrawCount,ct=Me?y.get(Me).bytesPerElement:1,vi=Ue.get(q).currentProgram.getUniforms();for(let Xt=0;Xt<Kt;Xt++)vi.setValue(B,"_gl_DrawID",Xt),pt.render(qt[Xt]/ct,Ae[Xt])}else if(Z.isInstancedMesh)pt.renderInstances(Re,wt,Z.count);else if(K.isInstancedBufferGeometry){let qt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ae=Math.min(K.instanceCount,qt);pt.renderInstances(Re,wt,Ae)}else pt.render(Re,wt)};function ol(S,z,K,q){I!==null&&S.isNodeMaterial&&I.setObject(q,S),Pe===!0&&ee.setState(S,K,!1),S.transparent===!0&&S.side===en&&S.forceSinglePass===!1?(S.side=Vt,S.needsUpdate=!0,us(S,z,q),S.side=pn,S.needsUpdate=!0,us(S,z,q),S.side=en):us(S,z,q)}this.compile=function(S,z,K=null){K===null&&(K=S),I!==null&&I.renderStart(S,z,K),M=$.get(K),M.init(z),_.push(M),K.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),S!==K&&S.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(M.pushLight(Z),Z.castShadow&&M.pushShadow(Z))}),M.setupLights(),I!==null&&I.updateLights(M.state.lightsArray),ke=this.localClippingEnabled,Pe=ee.init(this.clippingPlanes,ke),Pe===!0&&ee.setGlobalState(this.clippingPlanes,z),I!==null&&pe.render(M.state.shadowsArray,K,z);let q=new Set;return S.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ge=Z.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){let ve=ge[Te];ol(ve,K,z,Z),q.add(ve)}else ol(ge,K,z,Z),q.add(ge)}),M=_.pop(),I!==null&&I.renderEnd(),q},this.compileAsync=function(S,z,K=null){let q=this.compile(S,z,K);return new Promise(Z=>{function ge(){if(q.forEach(function(Te){let Me=Ue.get(Te).currentProgram;(Me===void 0||Me.isReady())&&q.delete(Te)}),q.size===0){Z(S);return}setTimeout(ge,10)}dt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let So=null;function Uu(S){So&&So(S)}function cl(){gi.stop()}function ll(){gi.start()}let gi=new $h;gi.setAnimationLoop(Uu),typeof self<"u"&&gi.setContext(self),this.setAnimationLoop=function(S){So=S,ce.setAnimationLoop(S),S===null?gi.stop():gi.start()},ce.addEventListener("sessionstart",cl),ce.addEventListener("sessionend",ll),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){Ve("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;I!==null&&I.renderStart(S,z);let K=ce.enabled===!0&&ce.isPresenting===!0,q=P!==null&&(G===null||K)&&P.begin(E,G);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(z),z=ce.getCamera()),S.isScene===!0&&S.onBeforeRender(E,S,z,G),M=$.get(S,_.length),M.init(z),M.state.textureUnits=We.getTextureUnits(),_.push(M),Oe.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ie.setFromArrayCamera(z):le.setFromProjectionMatrix(Oe,fn,z.reversedDepth),ke=this.localClippingEnabled,Pe=ee.init(this.clippingPlanes,ke),A=me.get(S,d.length),A.init(),d.push(A),this.info.render.frame++,ce.enabled===!0&&ce.isPresenting===!0){let Te=E.xr.getDepthSensingMesh();Te!==null&&Mo(Te,z,-1/0,E.sortObjects)}Mo(S,z,0,E.sortObjects),A.finish(),I!==null&&I.updateLights(M.state.lightsArray),E.sortObjects===!0&&A.sort(he,Ee),Wt=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,Wt&&we.addToRenderList(A,S),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&ee.beginShadows();let Z=M.state.shadowsArray;if(pe.render(Z,S,z),Pe===!0&&ee.endShadows(),(q&&P.hasRenderPass())===!1){let Te=A.opaque,ve=A.transmissive;if(M.setupLights(),z.isArrayCamera){let Me=z.cameras;if(ve.length>0)for(let Fe=0,He=Me.length;Fe<He;Fe++){let et=Me[Fe];ul(Te,ve,S,et)}Wt&&we.render(S);for(let Fe=0,He=Me.length;Fe<He;Fe++){let et=Me[Fe];hl(A,S,et,et.viewport)}}else ve.length>0&&ul(Te,ve,S,z),Wt&&we.render(S),hl(A,S,z)}G!==null&&L===0&&(We.updateMultisampleRenderTarget(G),We.updateRenderTargetMipmap(G)),q&&P.end(E),S.isScene===!0&&S.onAfterRender(E,S,z),be.resetDefaultState(),k=-1,Y=null,_.pop(),_.length>0?(M=_[_.length-1],We.setTextureUnits(M.state.textureUnits),Pe===!0&&ee.setGlobalState(E.clippingPlanes,M.state.camera)):M=null,d.pop(),d.length>0?A=d[d.length-1]:A=null,I!==null&&I.renderEnd()};function Mo(S,z,K,q){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)K=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let Te=z.isArrayCamera?Ie:le;if(!S.frustumCulled||S.intersectsFrustum(Te)){q&&st.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Oe);let ve=ae.update(S),Me=S.material;Me.visible&&A.push(S,ve,Me,K,st.z,null,z)}}else if(S.isMesh||S.isLine||S.isPoints){let Te=z.isArrayCamera?Ie:le;if(!S.frustumCulled||S.intersectsFrustum(Te)){let ve=ae.update(S),Me=S.material;if(q&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),st.copy(S.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),st.copy(ve.boundingSphere.center)),st.applyMatrix4(S.matrixWorld).applyMatrix4(Oe)),Array.isArray(Me)){let Fe=ve.groups;for(let He=0,et=Fe.length;He<et;He++){let Re=Fe[He],$e=Me[Re.materialIndex];$e&&$e.visible&&A.push(S,ve,$e,K,st.z,Re,z)}}else Me.visible&&A.push(S,ve,Me,K,st.z,null,z)}}}let ge=S.children;for(let Te=0,ve=ge.length;Te<ve;Te++)Mo(ge[Te],z,K,q)}function hl(S,z,K,q){let{opaque:Z,transmissive:ge,transparent:Te}=S;M.setupLightsView(K),Pe===!0&&ee.setGlobalState(E.clippingPlanes,K),q&&fe.viewport(se.copy(q)),Z.length>0&&rr(Z,z,K),ge.length>0&&rr(ge,z,K),Te.length>0&&rr(Te,z,K),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function ul(S,z,K,q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[q.id]===void 0){let Re=dt.has("EXT_color_buffer_half_float")||dt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[q.id]=new Ot(1,1,{generateMipmaps:!0,type:Re?ln:Gt,minFilter:gn,samples:Math.max(4,ft.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let ge=M.state.transmissionRenderTarget[q.id],Te=q.viewport||se;ge.setSize(Te.z*E.transmissionResolutionScale,Te.w*E.transmissionResolutionScale);let ve=E.getRenderTarget(),Me=E.getActiveCubeFace(),Fe=E.getActiveMipmapLevel();E.setRenderTarget(ge),E.getClearColor(C),X=E.getClearAlpha(),X<1&&E.setClearColor(16777215,.5),E.clear(),Wt&&we.render(K);let He=E.toneMapping;E.toneMapping=mn;let et=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),M.setupLightsView(q),Pe===!0&&ee.setGlobalState(E.clippingPlanes,q),rr(S,K,q),We.updateMultisampleRenderTarget(ge),We.updateRenderTargetMipmap(ge),dt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let $e=0,wt=z.length;$e<wt;$e++){let gt=z[$e],{object:pt,geometry:qt,material:Ae,group:Kt}=gt;if(Ae.side===en&&pt.layers.test(q.layers)){let ct=Ae.side;Ae.side=Vt,Ae.needsUpdate=!0,dl(pt,K,q,qt,Ae,Kt),Ae.side=ct,Ae.needsUpdate=!0,Re=!0}}Re===!0&&(We.updateMultisampleRenderTarget(ge),We.updateRenderTargetMipmap(ge))}E.setRenderTarget(ve,Me,Fe),E.setClearColor(C,X),et!==void 0&&(q.viewport=et),E.toneMapping=He}function rr(S,z,K){let q=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,ge=S.length;Z<ge;Z++){let Te=S[Z],{object:ve,geometry:Me,group:Fe}=Te,He=Te.material;He.allowOverride===!0&&q!==null&&(He=q),ve.layers.test(K.layers)&&dl(ve,z,K,Me,He,Fe)}}function dl(S,z,K,q,Z,ge){I!==null&&Z.isNodeMaterial&&I.setObject(S,Z),S.onBeforeRender(E,z,K,q,Z,ge),S.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),Z.onBeforeRender(E,z,K,q,S,ge),Z.transparent===!0&&Z.side===en&&Z.forceSinglePass===!1?(Z.side=Vt,Z.needsUpdate=!0,E.renderBufferDirect(K,z,q,Z,S,ge),Z.side=pn,Z.needsUpdate=!0,E.renderBufferDirect(K,z,q,Z,S,ge),Z.side=en):E.renderBufferDirect(K,z,q,Z,S,ge),S.onAfterRender(E,z,K,q,Z,ge)}function fl(S){let z=0;for(let K of S)K.texture!==null&&z++;return z}function us(S,z,K){z.isScene!==!0&&(z=Rt);let q=Ue.get(S),Z=M.state.lights,ge=M.state.shadowsArray,Te=Z.state.version,ve=ne.getParameters(S,Z.state,ge,z,K,M.state.lightProbeGridArray),Me=ne.getProgramCacheKey(ve),Fe=q.programs;q.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?z.environment:null,q.fog=z.fog;let He=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;q.envMap=R.get(S.envMap||q.environment,He),q.envMapRotation=q.environment!==null&&S.envMap===null?z.environmentRotation:S.envMapRotation,Fe===void 0&&(S.addEventListener("dispose",Ze),Fe=new Map,q.programs=Fe,q.programVariants=new Map);let et=Fe.get(Me);if(et!==void 0){if(q.currentProgram===et&&q.lightsStateVersion===Te)return ml(S,ve),et}else ve.uniforms=ne.getUniforms(S),I!==null&&S.isNodeMaterial&&I.build(S,K,ve),S.onBeforeCompile(ve,E),et=ne.acquireProgram(ve,Me),Fe.set(Me,et),q.uniforms=ve.uniforms;let Re=q.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Re.clippingPlanes=ee.uniform),ml(S,ve),q.needsLights=Vu(S),q.lightsStateVersion=Te,q.needsLights&&(Re.ambientLightColor.value=Z.state.ambient,Re.sunLights.value=Z.state.sun,Re.sunLightShadows.value=Z.state.sunShadow,Re.directionalLights.value=Z.state.directional,Re.directionalLightShadows.value=Z.state.directionalShadow,Re.spotLights.value=Z.state.spot,Re.spotLightShadows.value=Z.state.spotShadow,Re.rectAreaLights.value=Z.state.rectArea,Re.ltc_1.value=Z.state.rectAreaLTC1,Re.ltc_2.value=Z.state.rectAreaLTC2,Re.pointLights.value=Z.state.point,Re.pointLightShadows.value=Z.state.pointShadow,Re.hemisphereLights.value=Z.state.hemi,Re.sunShadowMatrix.value=Z.state.sunShadowMatrix,Re.sunShadowCascade.value=Z.state.sunShadowCascade,Re.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Re.spotLightMatrix.value=Z.state.spotLightMatrix,Re.spotLightMap.value=Z.state.spotLightMap,Re.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=fl(M.state.lightProbeGridArray),q.currentProgram=et,q.uniformsList=null,et}function zu(S,z,K,q,Z){let ge=Ue.get(S),Te=ge.currentProgram.id+","+q+","+Z,ve=ge.programVariants.get(Te);return ve===void 0?(ve=us(S,z,K),ge.programVariants.set(Te,ve)):(ge.currentProgram=ve,ge.uniformsList=null,ge.outputColorSpace=q,ge.toneMapping=Z),ve}function pl(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=rs.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function ml(S,z){let K=Ue.get(S);K.outputColorSpace=z.outputColorSpace,K.batching=z.batching,K.batchingColor=z.batchingColor,K.instancing=z.instancing,K.instancingColor=z.instancingColor,K.instancingMorph=z.instancingMorph,K.skinning=z.skinning,K.morphTargets=z.morphTargets,K.morphNormals=z.morphNormals,K.morphColors=z.morphColors,K.morphTargetsCount=z.morphTargetsCount,K.numClippingPlanes=z.numClippingPlanes,K.numIntersection=z.numClipIntersection,K.vertexAlphas=z.vertexAlphas,K.vertexTangents=z.vertexTangents,K.toneMapping=z.toneMapping}function ku(S,z,K,q,Z){z.isScene!==!0&&(z=Rt),We.resetTextureUnits();let ge=z.fog,Te=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?z.environment:null,ve=G===null?E.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:tt.workingColorSpace,Me=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,Fe=R.get(q.envMap||Te,Me),He=q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,et=!!K.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Re=!!K.morphAttributes.position,$e=!!K.morphAttributes.normal,wt=!!K.morphAttributes.color,gt=mn;q.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(gt=E.toneMapping);let pt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,qt=pt!==void 0?pt.length:0,Ae=Ue.get(q),Kt=M.state.lights;if(Pe===!0&&(ke===!0||S!==Y)){let vt=S===Y&&q.id===k;ee.setState(q,S,vt)}let ct=!1,vi=!1;q.version===Ae.__version?Ae.needsLights&&Ae.lightsStateVersion!==Kt.state.version||Z.isBatchedMesh&&Ae.batching===!1||!Z.isBatchedMesh&&Ae.batching===!0||Z.isBatchedMesh&&Ae.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ae.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ae.instancing===!1||!Z.isInstancedMesh&&Ae.instancing===!0||Z.isSkinnedMesh&&Ae.skinning===!1||!Z.isSkinnedMesh&&Ae.skinning===!0||Z.isInstancedMesh&&Ae.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ae.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ae.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ae.instancingMorph===!1&&Z.morphTexture!==null||Ae.envMap!==Fe||q.fog===!0&&Ae.fog!==ge||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==ee.numPlanes||Ae.numIntersection!==ee.numIntersection)||Ae.vertexAlphas!==He||Ae.vertexTangents!==et||Ae.morphTargets!==Re||Ae.morphNormals!==$e||Ae.morphColors!==wt||Ae.morphTargetsCount!==qt||Ae.numLightProbeGrids!==fl(M.state.lightProbeGridArray)?ct=!0:(Ae.outputColorSpace!==ve||Ae.toneMapping!==gt)&&(vi=!0):(ct=!0,Ae.__version=q.version);let Xt=Ae.currentProgram;(ct===!0||vi===!0)&&(Xt=vi===!0?zu(q,z,Z,ve,gt):us(q,z,Z),I&&q.isNodeMaterial&&I.onUpdateProgram(q,Xt,Ae));let ar=!1,ti=!1,xi=!1,rt=Xt.getUniforms(),Ft=Ae.uniforms;if(fe.useProgram(Xt.program)&&(ar=!0,ti=!0,xi=!0),q.id!==k&&(k=q.id,ti=!0),ar||Y!==S){fe.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),rt.setValue(B,"projectionMatrix",S.projectionMatrix),rt.setValue(B,"viewMatrix",S.matrixWorldInverse);let It=rt.map.cameraPosition;It!==void 0&&It.setValue(B,at.setFromMatrixPosition(S.matrixWorld)),ft.logarithmicDepthBuffer&&rt.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&rt.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),Y!==S&&(Y=S,ti=!0,xi=!0)}if(Ae.needsLights&&(Kt.state.sunShadowMap.length>0&&rt.setValue(B,"sunShadowMap",Kt.state.sunShadowMap,We),Kt.state.directionalShadowMap.length>0&&rt.setValue(B,"directionalShadowMap",Kt.state.directionalShadowMap,We),Kt.state.spotShadowMap.length>0&&rt.setValue(B,"spotShadowMap",Kt.state.spotShadowMap,We),Kt.state.pointShadowMap.length>0&&rt.setValue(B,"pointShadowMap",Kt.state.pointShadowMap,We)),Z.isSkinnedMesh){rt.setOptional(B,Z,"bindMatrix"),rt.setOptional(B,Z,"bindMatrixInverse");let vt=Z.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),rt.setValue(B,"boneTexture",vt.boneTexture,We))}Z.isBatchedMesh&&(rt.setOptional(B,Z,"batchingTexture"),rt.setValue(B,"batchingTexture",Z._matricesTexture,We),rt.setOptional(B,Z,"batchingIdTexture"),rt.setValue(B,"batchingIdTexture",Z._indirectTexture,We),rt.setOptional(B,Z,"batchingColorTexture"),Z._colorsTexture!==null&&rt.setValue(B,"batchingColorTexture",Z._colorsTexture,We));let xn=K.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&D.update(Z,K,Xt),(ti||Ae.receiveShadow!==Z.receiveShadow)&&(Ae.receiveShadow=Z.receiveShadow,rt.setValue(B,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&z.environment!==null&&(Ft.envMapIntensity.value=z.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=g0()),ti){if(rt.setValue(B,"toneMappingExposure",E.toneMappingExposure),Ae.needsLights&&Bu(Ft,xi),ge&&q.fog===!0&&de.refreshFogUniforms(Ft,ge),de.refreshMaterialUniforms(Ft,q,re,te,M.state.transmissionRenderTarget[S.id]),Ae.needsLights&&Ae.numLightProbeGrids>0){let vt=w,It=0;for(let Pn of M.state.lightProbeGridArray)Pn.texture!==null&&(vt.textures[It]=Pn.texture,vt.min[It]=Pn.boundingBox.min,vt.max[It]=Pn.boundingBox.max,vt.resolution[It]=Pn.resolution,vt.intensity[It]=Pn.intensity,It++);for(let Pn in vt)vt[Pn].length=It;Ft.probesSH.value=vt.textures,Ft.probesMin.value=vt.min,Ft.probesMax.value=vt.max,Ft.probesResolution.value=vt.resolution,Ft.probesIntensity.value=vt.intensity}rs.upload(B,pl(Ae),Ft,We)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(rs.upload(B,pl(Ae),Ft,We),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&rt.setValue(B,"center",Z.center),rt.setValue(B,"modelViewMatrix",Z.modelViewMatrix),rt.setValue(B,"normalMatrix",Z.normalMatrix),rt.setValue(B,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let vt=q.uniformsGroups;for(let It=0,Pn=vt.length;It<Pn;It++){let vl=vt[It];_e.update(vl,Xt),_e.bind(vl,Xt)}}return Xt}function Bu(S,z){S.ambientLightColor.needsUpdate=z,S.sunLights.needsUpdate=z,S.sunLightShadows.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function Vu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(S,z,K){let q=Ue.get(S);q.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Ue.get(S.texture).__webglTexture=z,Ue.get(S.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:K,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,z){let K=Ue.get(S);K.__webglFramebuffer=z,K.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,K=0){G=S,O=z,L=K;let q=null,Z=!1,ge=!1;if(S){let ve=Ue.get(S);if(ve.__useDefaultFramebuffer!==void 0){fe.bindFramebuffer(B.FRAMEBUFFER,ve.__webglFramebuffer),se.copy(S.viewport),j.copy(S.scissor),ie=S.scissorTest,fe.viewport(se),fe.scissor(j),fe.setScissorTest(ie),k=-1;return}else if(ve.__webglFramebuffer===void 0)We.setupRenderTarget(S);else if(ve.__hasExternalTextures)We.rebindTextures(S,Ue.get(S.texture).__webglTexture,Ue.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let He=S.depthTexture;if(ve.__boundDepthTexture!==He){if(He!==null&&Ue.has(He)&&(S.width!==He.image.width||S.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(S)}}let Me=S.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(ge=!0);let Fe=Ue.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Fe[z])?q=Fe[z][K]:q=Fe[z],Z=!0):S.samples>0&&We.useMultisampledRTT(S)===!1?q=Ue.get(S).__webglMultisampledFramebuffer:Array.isArray(Fe)?q=Fe[K]:q=Fe,se.copy(S.viewport),j.copy(S.scissor),ie=S.scissorTest}else se.copy(xe).multiplyScalar(re).round(),j.copy(Ne).multiplyScalar(re).round(),ie=Ke;if(K!==0&&(q=F),fe.bindFramebuffer(B.FRAMEBUFFER,q)&&fe.drawBuffers(S,q),fe.viewport(se),fe.scissor(j),fe.setScissorTest(ie),Z){let ve=Ue.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+z,ve.__webglTexture,K)}else if(ge){let ve=z;for(let Me=0;Me<S.textures.length;Me++){let Fe=Ue.get(S.textures[Me]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Me,Fe.__webglTexture,K,ve)}}else if(S!==null&&K!==0){let ve=Ue.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ve.__webglTexture,K)}k=-1};function gl(S){let z=Ue.get(S);return(z.__readFormat!==S.format||z.__readType!==S.type)&&(z.__readFormat=S.format,z.__readType=S.type,z.__formatReadable=ft.textureFormatReadable(S.format),z.__typeReadable=ft.textureTypeReadable(S.type)),z}this.readRenderTargetPixels=function(S,z,K,q,Z,ge,Te,ve=0){if(!(S&&S.isWebGLRenderTarget)){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me){let Fe=fe.getBoundFramebuffer(B.READ_FRAMEBUFFER);fe.bindFramebuffer(B.READ_FRAMEBUFFER,Me);try{let He=S.textures[ve],et=He.format,Re=He.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ve);let $e=gl(He);if($e.__formatReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if($e.__typeReadable===!1){Ve("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-q&&K>=0&&K<=S.height-Z&&B.readPixels(z,K,q,Z,ue.convert(et),ue.convert(Re),ge)}finally{fe.bindFramebuffer(B.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(S,z,K,q,Z,ge,Te,ve=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(Me=Me[Te]),Array.isArray(Me)&&(Me=Me[0]),Me)if(z>=0&&z<=S.width-q&&K>=0&&K<=S.height-Z){let Fe=fe.getBoundFramebuffer(B.READ_FRAMEBUFFER);fe.bindFramebuffer(B.READ_FRAMEBUFFER,Me);let He=S.textures[ve],et=He.format,Re=He.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+ve);let $e=gl(He);if($e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if($e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let wt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,wt),B.bufferData(B.PIXEL_PACK_BUFFER,ge.byteLength,B.STREAM_READ),B.readPixels(z,K,q,Z,ue.convert(et),ue.convert(Re),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),fe.bindFramebuffer(B.READ_FRAMEBUFFER,Fe);let gt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Th(B,gt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,wt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ge),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(wt),B.deleteSync(gt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,z=null,K=0){let q=Math.pow(2,-K),Z=Math.floor(S.image.width*q),ge=Math.floor(S.image.height*q),Te=z!==null?z.x:0,ve=z!==null?z.y:0;We.setTexture2D(S,0),fe.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,K,0,0,Te,ve,Z,ge),fe.unbindTexture()},this.copyTextureToTexture=function(S,z,K=null,q=null,Z=0,ge=0){let Te,ve,Me,Fe,He,et,Re,$e,wt,gt=S.isCompressedTexture?S.mipmaps[ge]:S.image;if(K!==null)Te=K.max.x-K.min.x,ve=K.max.y-K.min.y,Me=K.isBox3?K.max.z-K.min.z:1,Fe=K.min.x,He=K.min.y,et=K.isBox3?K.min.z:0;else{let rt=Math.pow(2,-Z);Te=Math.floor(S.width*rt),ve=Math.floor(S.height*rt),S.isDataArrayTexture?Me=gt.depth:S.isData3DTexture?Me=Math.floor(gt.depth*rt):Me=1,Fe=0,He=0,et=0}q!==null?(Re=q.x,$e=q.y,wt=q.z):(Re=0,$e=0,wt=0);let pt=ue.convert(z.format),qt=ue.convert(z.type),Ae;z.isData3DTexture?(We.setTexture3D(z,0),Ae=B.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(We.setTexture2DArray(z,0),Ae=B.TEXTURE_2D_ARRAY):(We.setTexture2D(z,0),Ae=B.TEXTURE_2D),fe.activeTexture(B.TEXTURE0),fe.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,z.flipY),fe.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),fe.pixelStorei(B.UNPACK_ALIGNMENT,z.unpackAlignment);let Kt=fe.getParameter(B.UNPACK_ROW_LENGTH),ct=fe.getParameter(B.UNPACK_IMAGE_HEIGHT),vi=fe.getParameter(B.UNPACK_SKIP_PIXELS),Xt=fe.getParameter(B.UNPACK_SKIP_ROWS),ar=fe.getParameter(B.UNPACK_SKIP_IMAGES);fe.pixelStorei(B.UNPACK_ROW_LENGTH,gt.width),fe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,gt.height),fe.pixelStorei(B.UNPACK_SKIP_PIXELS,Fe),fe.pixelStorei(B.UNPACK_SKIP_ROWS,He),fe.pixelStorei(B.UNPACK_SKIP_IMAGES,et);let ti=S.isDataArrayTexture||S.isData3DTexture,xi=z.isDataArrayTexture||z.isData3DTexture;if(S.isDepthTexture){let rt=Ue.get(S),Ft=Ue.get(z),xn=Ue.get(rt.__renderTarget),vt=Ue.get(Ft.__renderTarget);fe.bindFramebuffer(B.READ_FRAMEBUFFER,xn.__webglFramebuffer),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let It=0;It<Me;It++)ti&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(S).__webglTexture,Z,et+It),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(z).__webglTexture,ge,wt+It)),B.blitFramebuffer(Fe,He,Fe+Te,He+ve,Re,$e,Re+Te,$e+ve,B.DEPTH_BUFFER_BIT,B.NEAREST);fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(Z!==0||S.isRenderTargetTexture||Ue.has(S)){let rt=Ue.get(S),Ft=Ue.get(z);fe.bindFramebuffer(B.READ_FRAMEBUFFER,V),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,W);for(let xn=0;xn<Me;xn++)ti?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,rt.__webglTexture,Z,et+xn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,rt.__webglTexture,Z),xi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ft.__webglTexture,ge,wt+xn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ft.__webglTexture,ge),Z!==0?B.blitFramebuffer(Fe,He,Fe+Te,He+ve,Re,$e,Re+Te,$e+ve,B.COLOR_BUFFER_BIT,B.NEAREST):xi?B.copyTexSubImage3D(Ae,ge,Re,$e,wt+xn,Fe,He,Te,ve):B.copyTexSubImage2D(Ae,ge,Re,$e,Fe,He,Te,ve);fe.bindFramebuffer(B.READ_FRAMEBUFFER,null),fe.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else xi?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Ae,ge,Re,$e,wt,Te,ve,Me,pt,qt,gt.data):z.isCompressedArrayTexture?B.compressedTexSubImage3D(Ae,ge,Re,$e,wt,gt.width,gt.height,Me,pt,gt.data):B.texSubImage3D(Ae,ge,Re,$e,wt,Te,ve,Me,pt,qt,gt):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ge,Re,$e,Te,ve,pt,qt,gt.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ge,Re,$e,gt.width,gt.height,pt,gt.data):B.texSubImage2D(B.TEXTURE_2D,ge,Re,$e,Te,ve,pt,qt,gt);fe.pixelStorei(B.UNPACK_ROW_LENGTH,Kt),fe.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ct),fe.pixelStorei(B.UNPACK_SKIP_PIXELS,vi),fe.pixelStorei(B.UNPACK_SKIP_ROWS,Xt),fe.pixelStorei(B.UNPACK_SKIP_IMAGES,ar),ge===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&B.generateMipmap(Ae),fe.unbindTexture()},this.initRenderTarget=function(S){Ue.get(S).__webglFramebuffer===void 0&&We.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?We.setTextureCube(S,0):S.isData3DTexture?We.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?We.setTexture2DArray(S,0):We.setTexture2D(S,0),fe.unbindTexture()},this.resetState=function(){O=0,L=0,G=null,fe.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var uo=(function(){var i="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),n=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var s=WebAssembly.validate(t)?o(e):o(i),r,a=WebAssembly.instantiate(s,{}).then(function(m){r=m.instance,r.exports.__wasm_call_ctors()});function o(m){for(var x=new Uint8Array(m.length),T=0;T<m.length;++T){var w=m.charCodeAt(T);x[T]=w>96?w-97:w>64?w-39:w+4}for(var A=0,T=0;T<m.length;++T)x[A++]=x[T]<60?n[x[T]]:(x[T]-60)*64+x[++T];return x.buffer.slice(0,A)}function c(m,x,T,w,A,M,d){var _=m.exports.sbrk,P=w+3&-4,E=_(P*A),U=_(M.length),I=new Uint8Array(m.exports.memory.buffer);I.set(M,U);var F=x(E,w,A,U,M.length);if(F==0&&d&&d(E,P,A),T.set(I.subarray(E,E+w*A)),_(E-_(0)),F!=0)throw new Error("Malformed buffer data: "+F)}var l={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},h={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},p=[],u=0;function f(m){var x={object:new Worker(m),pending:0,requests:{}};return x.object.onmessage=function(T){var w=T.data;x.pending-=w.count,x.requests[w.id][w.action](w.value),delete x.requests[w.id]},x}function v(m){for(var x="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(s)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+g.name+";"+c.toString()+g.toString(),T=new Blob([x],{type:"text/javascript"}),w=URL.createObjectURL(T),A=p.length;A<m;++A)p[A]=f(w);for(var A=m;A<p.length;++A)p[A].object.postMessage({});p.length=m,URL.revokeObjectURL(w)}function b(m,x,T,w,A){for(var M=p[0],d=1;d<p.length;++d)p[d].pending<M.pending&&(M=p[d]);return new Promise(function(_,P){var E=new Uint8Array(T),U=++u;M.pending+=m,M.requests[U]={resolve:_,reject:P},M.object.postMessage({id:U,count:m,size:x,source:E,mode:w,filter:A},[E.buffer])})}function g(m){var x=m.data;self.ready.then(function(T){if(!x.id)return self.close();try{var w=new Uint8Array(x.count*x.size);c(T,T.exports[x.mode],w,x.count,x.size,x.source,T.exports[x.filter]),self.postMessage({id:x.id,count:x.count,action:"resolve",value:w},[w.buffer])}catch(A){self.postMessage({id:x.id,count:x.count,action:"reject",value:A})}})}return{ready:a,supported:!0,useWorkers:function(m){v(m)},decodeVertexBuffer:function(m,x,T,w,A){c(r,r.exports.meshopt_decodeVertexBuffer,m,x,T,w,r.exports[l[A]])},decodeIndexBuffer:function(m,x,T,w){c(r,r.exports.meshopt_decodeIndexBuffer,m,x,T,w)},decodeIndexSequence:function(m,x,T,w){c(r,r.exports.meshopt_decodeIndexSequence,m,x,T,w)},decodeGltfBuffer:function(m,x,T,w,A,M){c(r,r.exports[h[A]],m,x,T,w,r.exports[l[M]])},decodeGltfBufferAsync:function(m,x,T,w,A){return p.length>0?b(m,x,T,h[w],l[A]):a.then(function(){var M=new Uint8Array(m*x);return c(r,r.exports[h[w]],M,m,x,T,r.exports[l[A]]),M})}}})();var fo=window.GGLOAD||(window.GGLOAD={});function uu(i){return fo[i]||(fo[i]=new Promise((e,t)=>{let n=document.createElement("script");n.src=i,n.async=!0,n.onload=e,n.onerror=()=>{delete fo[i],t(new Error("Could not load "+i))},document.head.appendChild(n)}))}var du=i=>{if(Uint8Array.fromBase64)return Uint8Array.fromBase64(i);let e=atob(i),t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n);return t};function v0(i,e){let t=new ut,n=o=>{let[c,l,h]=i.at[o],p=new Uint8Array(i.n*h);return uo.decodeVertexBuffer(p,i.n,h,e.subarray(c,c+l)),p.buffer};t.setAttribute("position",new Qe(new Uint16Array(n("pos")),4,!0)),t.setAttribute("normal",new Qe(new Int8Array(n("nor")),4,!0)),t.setAttribute("aGro",new Qe(new Uint8Array(n("gro")),4,!0)),i.at.uv&&t.setAttribute("uv",new Qe(new Uint16Array(n("uv")),2,!0)),i.at.col&&t.setAttribute("aCol",new Qe(new Uint8Array(n("col")),4,!0)),i.at.lig&&t.setAttribute("aLig",new Qe(new Uint8Array(n("lig")),4,!0));let[s,r]=i.at.idx,a=new Uint8Array(i.tri*4);return uo.decodeIndexBuffer(a,i.tri,4,e.subarray(s,s+r)),t.setIndex(new Qe(new Uint32Array(a.buffer),1)),t.userData={lo:i.lo,s:i.s*65535},t}async function po(i,e,t){await Promise.all([uu(`${i}${e}${t?"-small":""}.js`),uo.ready]);let n=window.GGPACK[e],s=du(n.data);delete window.GGPACK[e];let r={};for(let a in n.mesh)r[a]=v0(n.mesh[a],s);return{geo:r,info:n.info,light:n.light}}async function hu(i,e,t){let n=new Blob([du(i)],{type:"image/webp"}),s;try{s=await createImageBitmap(n,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{s=new Image,s.src=URL.createObjectURL(n),await s.decode()}let r=new kt(s);return r.flipY=!1,r.colorSpace=e?zt:Qt,r.generateMipmaps=!0,r.anisotropy=t,r.minFilter=gn,r.magFilter=Tt,r.wrapS=r.wrapT=dn,r.needsUpdate=!0,r}async function fu(i,e,t,n){await uu(`${i}${e}-ground-${t?"small":"large"}.js`);let s=window.GGPACK[e+"-ground"];delete window.GGPACK[e+"-ground"];let[r,a]=await Promise.all([hu(s.col,!0,n),hu(s.lig,!1,n)]);return{col:r,lig:a}}var Ye={uTime:{value:0},uExposure:{value:1},uLinear:{value:0},uClipY:{value:-99},uZen:{value:new N},uMid:{value:new N},uHor:{value:new N},uGlow:{value:new N},uPZen:{value:new N},uPMid:{value:new N},uPHor:{value:new N},uPGlow:{value:new N},uSunDir:{value:new N(0,1,0)},uSunCol:{value:new N},uAmbT:{value:new N},uAmbS:{value:new N},uLampCol:{value:new N},uHz:{value:new N(0,.1,.5)},uNight:{value:0},uHaze:{value:new N(60,90,.3)},uRes:{value:new Le(1,1)},uPx:{value:1},uGrain:{value:1},uGrade:{value:new it(1,1,0,0)}},er=`
uniform float uTime, uExposure, uLinear, uClipY, uNight, uPx, uGrain;
uniform vec3 uZen, uMid, uHor, uGlow, uPZen, uPMid, uPHor, uPGlow, uSunDir, uSunCol, uAmbT, uAmbS, uLampCol, uHz, uHaze;
uniform vec2 uRes; uniform vec4 uGrade;`,$n=er+`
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
`;var At=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Nt=(i,e,t)=>i+(e-i)*t,Rn=(i,e,t)=>{let n=At((t-i)/(e-i));return n*n*(3-2*n)},cs=Math.PI*2,mt=Math.PI/180,hn={out:i=>1-Math.pow(1-i,3),inOut:i=>i<.5?4*i*i*i:1-Math.pow(-2*i+2,3)/2,soft:i=>i*i*i*(i*(i*6-15)+10)},Mt=(i,e,t,n)=>Nt(i,e,1-Math.exp(-t*n)),Qc=(i,e=1)=>{let t=new nt(i);return new N(t.r*e,t.g*e,t.b*e)},tn=i=>new N(i[0],i[2],-i[1]),pu=(i,e)=>new N(Math.sin(i*mt)*Math.cos(e*mt),Math.sin(e*mt),Math.cos(i*mt)*Math.cos(e*mt)),Vn=i=>()=>(i=i*1664525+1013904223>>>0,i/4294967296);var Cn=-2.3;var Pi=72*mt,tr=["silica","kaolin","minerals","processors","farm"];var mo={dark:{paint:["#06151f","#0b2c3a","#1a4f58","#2f7672"],zen:["#04101c",1],mid:["#0b2a3a",1.1],hor:["#1f5560",1.2],glow:["#3f8a86",.35],sun:["#7fb6d6",.28],ambT:["#4d7fa0",.42],ambS:["#3c7682",.34],lamp:["#ffb865",4],az:-56,el:27,night:1,moon:0,lamps:1,exp:1.45,haze:[60,92,.3],wet:.95,vig:.34,contrast:1.24,sat:1.25},dawn:{paint:["#2f74c4","#9cc6ee","#ffdcc2","#ffbf8c"],zen:["#2a68b0",1],mid:["#8fbbe0",1.05],hor:["#ffd9b4",1.15],glow:["#ff9a52",.6],sun:["#ffdcb0",2.55],ambT:["#a9c6ec",.86],ambS:["#efdccf",.62],lamp:["#ffb865",1.2],az:-56,el:27,night:0,moon:0,lamps:.25,exp:1.12,haze:[48,92,.34],wet:.9,vig:.13,contrast:1.3,sat:1.3},morning:{paint:["#3685da","#9bcdf4","#f2f1ea","#ffe4bd"],zen:["#3a80cc",1],mid:["#a3ccec",1.05],hor:["#f4ead8",1.12],glow:["#ffd7a0",.42],sun:["#ffe6c6",2.5],ambT:["#aecbee",.9],ambS:["#ede3d8",.66],lamp:["#ffb865",1],az:-56,el:27,night:0,moon:0,lamps:0,exp:1.12,haze:[30,80,.34],wet:.72,vig:.12,contrast:1.3,sat:1.3},noon:{paint:["#1f9bcb","#8bd9ea","#e6f7f4","#fdf8e6"],zen:["#2a98c2",1],mid:["#98dbe4",1.06],hor:["#eef7f0",1.12],glow:["#fff2d8",.35],sun:["#fff1da",2.35],ambT:["#b2dcf0",.96],ambS:["#e1efea",.72],lamp:["#ffb865",1],az:-32,el:27,night:0,moon:0,lamps:0,exp:1.1,haze:[30,80,.3],wet:.8,vig:.1,contrast:1.28,sat:1.3},sunset:{paint:["#3a3088","#b572c2","#ffb79a","#ff8d68"],zen:["#332f78",1],mid:["#a26cb4",1.05],hor:["#ffb597",1.2],glow:["#ff7a5c",.8],sun:["#ffad7c",2.8],ambT:["#a59ce6",.84],ambS:["#eeb8ba",.64],lamp:["#ffb074",2.4],az:-98,el:27,night:.25,moon:0,lamps:.55,exp:1.15,haze:[30,80,.34],wet:.92,vig:.22,contrast:1.32,sat:1.32},night:{paint:["#050f20","#0d2c47","#255b74","#4c88a6"],zen:["#030a16",1],mid:["#0b263e",1.1],hor:["#205066",1.2],glow:["#5b93b4",.22],sun:["#86b8e6",.62],ambT:["#4a7bab",.4],ambS:["#33617a",.32],lamp:["#ffb45c",5.2],az:-82,el:27,night:1,moon:1,lamps:1,exp:1.45,haze:[30,80,.3],wet:.95,vig:.26,contrast:1.24,sat:1.3},sunrise:{paint:["#4694dc","#b4dde4","#ffe9b8","#ffc86c"],zen:["#4488cc",1],mid:["#bcd9da",1.05],hor:["#ffe0a2",1.16],glow:["#ffb545",.62],sun:["#ffdc9c",2.7],ambT:["#aecbea",.88],ambS:["#f0e2c2",.66],lamp:["#ffb865",1],az:-48,el:27,night:0,moon:0,lamps:.1,exp:1.12,haze:[30,80,.32],wet:.78,vig:.12,contrast:1.3,sat:1.34},plain:{paint:["#a9cbe6","#dcebf3","#f7f6f3","#fbeedd"],zen:["#8fb9da",1],mid:["#cfe2ec",1.1],hor:["#f6f3ee",1.2],glow:["#ffe3c4",.3],sun:["#fff0dc",2.2],ambT:["#c4d9ee",1],ambS:["#efe9e2",.76],lamp:["#ffb865",1],az:-56,el:27,night:0,moon:0,lamps:0,exp:1.15,haze:[30,80,.3],wet:.55,vig:.08,contrast:1.2,sat:1.25}},el=["zen","mid","hor","glow","sun","ambT","ambS","lamp"],mu=["az","el","night","moon","lamps","exp","wet","vig","contrast","sat"],nr=i=>new N(parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255),$c={};for(let i in mo){let e=mo[i],t=$c[i]={haze:e.haze};el.forEach(n=>{t[n]=Qc(e[n][0],e[n][1])}),t.paint=e.paint.map(nr),mu.forEach(n=>{t[n]=e[n]})}var Et={haze:[0,0,0]};el.forEach(i=>{Et[i]=Qc("#000000")});function gu(i,e,t){let n=$c[i],s=$c[e]||n;return el.forEach(r=>Et[r].lerpVectors(n[r],s[r],t)),mu.forEach(r=>{Et[r]=Nt(n[r],s[r],t)}),Et.haze=n.haze.map((r,a)=>Nt(r,s.haze[a],t)),[Ye.uPZen,Ye.uPMid,Ye.uPHor,Ye.uPGlow].forEach((r,a)=>r.value.lerpVectors(n.paint[a],s.paint[a],t)),Ye.uZen.value.copy(Et.zen),Ye.uMid.value.copy(Et.mid),Ye.uHor.value.copy(Et.hor),Ye.uGlow.value.copy(Et.glow),Ye.uSunCol.value.copy(Et.sun),Ye.uAmbT.value.copy(Et.ambT),Ye.uAmbS.value.copy(Et.ambS),Ye.uLampCol.value.copy(Et.lamp),Ye.uSunDir.value.copy(pu(Et.az,Et.el)),Ye.uNight.value=Et.night,Ye.uExposure.value=Et.exp,Ye.uHaze.value.set(...Et.haze),Ye.uGrade.value.set(Et.sat,Et.contrast,Et.vig,0),Et}var ir={az:0,el:24,x:0,y:0,z:0,w:26,h:12,fov:24,sx:0,sy:0,hz:-.12,hw:.16,sky:.5},tl=Object.keys(ir),vu=(i,e,t,n={})=>{for(let s of tl)n[s]=Nt(i[s],e[s],t);return n};function xu(){let i=new yt(24,1,1,900),e=new N,t=new N;return i.userData.apply=(n,s,r)=>{i.fov=n.fov,i.aspect=s;let a=Math.tan(n.fov*mt/2),o=Math.max(n.h/(2*a),n.w/(2*a*s)),c=(n.az+r.az)*mt,l=Math.min(88,Math.max(1.5,n.el+r.el))*mt;return t.set(Math.sin(c)*Math.cos(l),Math.sin(l),Math.cos(c)*Math.cos(l)),e.set(n.x,n.y,n.z),i.position.copy(e).addScaledVector(t,o),i.up.set(0,1,0),i.lookAt(e),i.updateMatrixWorld(),i.near=Math.max(1,o*.12),i.far=o+420,i.updateProjectionMatrix(),i.projectionMatrix.elements[8]=-n.sx,i.projectionMatrix.elements[9]=-n.sy,i.projectionMatrixInverse.copy(i.projectionMatrix).invert(),i.userData.dist=o,o},i}var x0=`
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
}`,b0=`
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
}`,_0=`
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
}`,y0=`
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
}`,S0=`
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
}`,bu=`varying vec3 vW, vN, vP; varying vec2 vT;
void main(){ vec3 p = place(); vec4 w = modelMatrix * vec4(p, 1.); vW = w.xyz; vP = p; vN = mat3(modelMatrix) * normal.xyz; vT = vec2(aGro.x * 4., aGro.y); gl_Position = projectionMatrix * viewMatrix * w; }`,M0=`uniform float uArea; varying float vH;
void main(){ vec4 w = modelMatrix * vec4(place(), 1.); vH = w.y + 2.3; vec3 q = w.xyz - uSunDir * (vH / max(uSunDir.y, .12)); gl_Position = vec4(q.x / uArea, -q.z / uArea, 0., 1.); }`,w0="varying float vH; uniform float uSoft; void main(){ if (vH < 0.) discard; gl_FragColor = vec4(clamp(vH / 8., 0., 1.), uSoft, 0., 1.); }",go=(i,e)=>{let t=new ze({vertexShader:er+x0+i.v,fragmentShader:$n+i.f,uniforms:{...Ye,...i.u},side:i.side??pn,transparent:!!i.transparent,depthWrite:i.depthWrite??!0});return t.defines=Object.fromEntries((e||[]).map(n=>[n,1])),t},vo=i=>new it(...i.userData.lo,i.userData.s);function mi(i,e,t,n,s,r={}){return go({v:b0,f:_0,side:n.includes("LEAF")||r.double?en:pn,u:{uQ:{value:vo(i)},uLS:{value:new N(...e)},uShade:{value:1},...t,...s?{uCol:{value:s.col},uLig:{value:s.lig}}:{},...r.u}},n)}var nl=(i,e,t)=>go({v:bu,f:y0,side:t?Vt:pn,transparent:!t,u:{uQ:{value:vo(i)},uBack:{value:t?1:0},...e}},["RISE","CRYSTAL"]),_u=(i,e)=>go({v:bu,f:S0,transparent:!0,depthWrite:!1,u:{uQ:{value:vo(i)},...e}},[]);function yu(i,e,t,n,s=1){let r=go({v:M0,f:w0,side:en,u:{uQ:{value:vo(i)},uArea:{value:n},uSoft:{value:s},uGrow:e.uGrow}},t);return r.blending=ns,r.blendEquation=ga,r.blendSrc=r.blendDst=is,r.depthTest=r.depthWrite=!1,r.transparent=!0,r}var il=["RISE"];function Su(i){let e=new bt,t=new Jt,n=[],s=new bt;e.add(s);let r=()=>({uGrow:{value:0},uBakeSun:{value:new N(0,1,0)},uLampOn:{value:0},uHot:{value:0},uDim:{value:0}}),a=(l,h,p,u,f)=>{let v=new De(h,yu(h,p,u,i,f));return v.frustumCulled=!1,v.matrixAutoUpdate=!1,v.userData.of=l,t.add(v),v},o=(l,h,p,u,f,v={})=>{let b=new De(h,p);return b.frustumCulled=!1,b.renderOrder=v.order||0,l.add(b),v.shade!==!1&&a(b,h,u,f.filter(g=>g!=="LIVE"&&g!=="SPIN"),v.soft),b};tr.forEach((l,h)=>{let p=new bt;p.rotation.y=h*Pi,e.add(p),p.visible=!1,n.push({name:l,i:h,g:p,d:r(),out:new N(Math.sin(h*Pi),0,Math.cos(h*Pi)),slide:0,lift:0,ready:!1,info:null})});let c={g:new bt,d:r()};return e.add(c.g),{root:e,flats:t,slices:n,plaza:c,live:s,put:o,dials:r,addSlice(l,h,p){let u=n.find(g=>g.name===l),{geo:f,info:v,light:b}=h;return u.info=v,u.part=h,u.d.uBakeSun.value.copy(tn(v.sun)).applyAxisAngle(new N(0,1,0),u.i*Pi),u.ground=o(u.g,f.ground,mi(f.ground,b,u.d,["GROUND"],p),u.d,["GROUND"]),o(u.g,f.props,mi(f.props,b,u.d,il),u.d,il),f.leaves&&o(u.g,f.leaves,mi(f.leaves,b,u.d,["RISE","LEAF"]),u.d,il),f.crystals&&(o(u.g,f.crystals,nl(f.crystals,u.d,!0),u.d,["RISE","CRYSTAL"],{order:4,soft:.5}),o(u.g,f.crystals,nl(f.crystals,u.d,!1),u.d,[],{order:5,shade:!1})),f.water&&o(u.g,f.water,_u(f.water,u.d),u.d,[],{order:3,shade:!1}),u.ready=!0,u.g.visible=!0,u},addPlaza(l){c.d.uBakeSun.value.set(-.74,.45,.5).normalize(),o(c.g,l.geo.props,mi(l.geo.props,l.light,c.d,["MATT"]),c.d,[]),c.ready=!0},place(){n.forEach(l=>{l.g.position.copy(l.out).multiplyScalar(l.slide),l.g.position.y=l.lift}),e.updateMatrixWorld(!0),t.children.forEach(l=>{let h=l.userData.of;l.matrixWorld.copy(h.matrixWorld);let p=h.visible;for(h=h.parent;h&&p;h=h.parent)p=h.visible;l.visible=p}),t.matrixWorldAutoUpdate=!1}}}function Gn(){let i=new ut;return i.setAttribute("position",new Qe(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),i}function Mu(){let i={uIPV:{value:new ot},uMoon:{value:0}},e=new De(Gn(),new ze({uniforms:{...Ye,...i},depthTest:!1,depthWrite:!1,vertexShader:"varying vec4 vF; uniform mat4 uIPV; void main(){ gl_Position = vec4(position.xy, 1., 1.); vF = uIPV * vec4(position.xy, 1., 1.); }",fragmentShader:$n+`varying vec4 vF; uniform float uMoon;
    void main(){
      vec3 d = normalize(vF.xyz / vF.w - cameraPosition); vec3 c = skyPaint(d); float h = (d.y - uHz.x) / uHz.z;
      /* thin high cloud, lit from below at sunrise and sunset */
      vec2 q = d.xz / (max(h, 0.) * .5 + .16) * vec2(1.1, 2.6); float cl = smoothstep(.46, .86, fbm(q + uTime * .004) * .75 + fbm(q * 3.1 + 5.) * .35) * smoothstep(.02, .34, h) * (1. - smoothstep(.7, 1.9, h)) * smoothstep(0., .075, d.y); /* the salt hides everything below d.y = 0, so the clouds begin softly there */
      c = mix(c, mix(uPHor, vec3(1.), .30), cl * .50 * (1. - uNight * .86));
      if (uNight > .01) {
        vec3 sd = d * 190.; vec3 id = floor(sd), rn = h33(id); float s = smoothstep(.17, .0, length(fract(sd) - .25 - rn * .5)) * step(.972, rn.x);
        c += vec3(.8, .9, 1.) * s * (.5 + .5 * sin(uTime * (1. + rn.y * 3.) + rn.z * 40.)) * uNight * smoothstep(.12, .6, h) * smoothstep(0., .03, d.y) * .9;
      }
      if (uMoon > .01) {
        vec3 md = normalize(vec3(uSunDir.x, uSunDir.y, uSunDir.z)); float a = acos(clamp(dot(d, md), -1., 1.)); float disc = smoothstep(.0225, .0212, a);
        c = mix(c, vec3(.93, .96, 1.) * (.80 + .25 * fbm(d.xy * 90.)), disc * uMoon) + vec3(.5, .7, .95) * (.10 * exp(-a * 9.) + .22 * exp(-a * 42.)) * uMoon;
      }
      gl_FragColor = vec4(post(c), 1.);
    }`}));return e.frustumCulled=!1,e.renderOrder=-10,e.userData.follow=t=>{i.uIPV.value.copy(t.projectionMatrix).multiply(t.matrixWorldInverse).invert()},e.userData.u=i,e}function wu(){let i=document.createElement("canvas"),e=i.getContext("2d"),t=new Ai(i);t.colorSpace=Qt,t.generateMipmaps=!1,t.minFilter=t.magFilter=Tt,t.flipY=!0;let n=[0,1,2].map(()=>new Le(9,10)),s={uT:{value:t},uRow:{value:n},uShow:{value:0},uShift:{value:0},uInk:{value:null},uFoot:{value:null},uFade:{value:1}},r=new De(Gn(),new ze({uniforms:{...Ye,...s},depthTest:!1,depthWrite:!1,transparent:!1,blending:ns,blendSrcAlpha:va,blendDstAlpha:is,vertexShader:"varying vec2 vQ; void main(){ gl_Position = vec4(position.xy, 0., 1.); vQ = position.xy * .5 + .5; }",fragmentShader:$n+`varying vec2 vQ; uniform sampler2D uT; uniform float uShow, uShift, uFade; uniform vec3 uInk, uFoot; uniform vec2 uRow[3];
    void main(){
      vec2 q = vQ + vec2(0., uShift); if (q.y < 0. || q.y > 1.) discard; vec4 t = texture2D(uT, q); float a = t.a; if (a < .004) discard;
      /* the letters come up like sunrise: light sweeps through them from below, left to right */
      float s = smoothstep(0., .35, uShow * 1.45 - (t.r * .55 + .12 * vn(vQ * vec2(9., 5.))) - .02);
      float up = 1.; for (int i = 0; i < 3; i++) if (q.y > uRow[i].x - .34 * (uRow[i].y - uRow[i].x) && q.y < uRow[i].y + .09 * (uRow[i].y - uRow[i].x)) up = (q.y - uRow[i].x) / (uRow[i].y - uRow[i].x);
      vec3 c = mix(uFoot, uInk, smoothstep(-.1, 1., up)); float edge = s * (1. - s) * 4.; c = mix(c, uPGlow, edge * .7);
      gl_FragColor = vec4(post(c), a * s * uFade);
    }`}));return r.frustumCulled=!1,r.renderOrder=-4,r.visible=!1,r.userData.draw=(a,o,c,l,h,p)=>{i.width=Math.round(a*c),i.height=Math.round(o*c),e.setTransform(c,0,0,c,0,0),e.clearRect(0,0,a,o);let u=Math.min(...h.map(b=>b.x)),f=Math.max(...h.map(b=>b.x))+1;e.font=l,e.textBaseline="alphabetic",e.textAlign="left";let v=e.createLinearGradient(u,0,f,0);v.addColorStop(0,"rgb(0,0,0)"),v.addColorStop(1,"rgb(255,0,0)"),e.fillStyle=v,h.forEach(b=>e.fillText(b.ch,b.x,b.y)),n.forEach((b,g)=>p[g]?b.set(1-p[g].y/o,1-(p[g].y-p[g].cap)/o):b.set(9,10)),t.dispose(),t.needsUpdate=!0},r.userData.u=s,r}var Tu=new $i(-1,1,1,-1,0,1),T0=Gn();function Au(i,e,t){let n=new Jt,s=new De(T0,e);s.frustumCulled=!1,n.add(s);let r=i.getRenderTarget();i.setRenderTarget(t),i.render(n,Tu),i.setRenderTarget(r)}function A0(i,e){let t=new Ot(e,e,{type:Gt,depthBuffer:!1,generateMipmaps:!0,minFilter:gn,magFilter:Tt,wrapS:wi,wrapT:wi,anisotropy:Math.min(8,i.capabilities.getMaxAnisotropy())}),n=new ze({depthTest:!1,blending:wn,uniforms:{uS:{value:e}},vertexShader:"varying vec2 q; void main(){ q = position.xy*.5+.5; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 q; uniform float uS;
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
      gl_FragColor=vec4(r,clamp((a-b)*2.6*s+.5,0.,1.),clamp((a-c)*2.6*s+.5,0.,1.),clamp(a*.75,0.,1.)); }`});return Au(i,n,t),n.dispose(),t.texture}function Eu(i,e){let n=A0(i,e.crust),s=e.shade,r=new Ot(s,s,{type:Gt,depthBuffer:!1}),a=new Ot(s,s,{type:Gt,depthBuffer:!1}),o=new Ot(8,8,{type:ln,generateMipmaps:!0,minFilter:gn}),c=new ot,l=Array.from({length:5},()=>new it(0,0,1,1)),h={uSalt:{value:n},uShadeT:{value:a.texture},uRefl:{value:o.texture},uReflM:{value:c},uReflOn:{value:0},uArea:{value:27},uWet:{value:.8},uTile:{value:9},uTint:{value:new N(1,1,1)},uRise:{value:1}},p=new De(new an(900,900).rotateX(-Math.PI/2),new ze({uniforms:{...Ye,...h},vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:$n+`varying vec3 vW; uniform sampler2D uSalt, uShadeT, uRefl; uniform mat4 uReflM; uniform float uReflOn, uArea, uWet, uTile, uRise; uniform vec3 uTint;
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
    }`}));p.position.y=Cn,p.frustumCulled=!1,p.renderOrder=-6;let u=new ze({depthTest:!1,blending:wn,uniforms:{uA:{value:r.texture},uS:{value:l},uArea:{value:27},uSz:{value:s},uRise:h.uRise},vertexShader:"varying vec2 q; void main(){ q = position.xy*.5+.5; gl_Position = vec4(position.xy,0.,1.); }",fragmentShader:`varying vec2 q; uniform sampler2D uA; uniform vec4 uS[5]; uniform float uArea, uSz, uRise;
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
    }`}),f=new yt,v=new N(0,1,0),b=new N(0,Cn,0),g=new N,m=new N,x=new N,T=new rn,w=new it,A=new it;function M(d){let _=d.getWorldPosition(new N);g.subVectors(b,_).reflect(v).negate().add(b),m.set(0,0,-1).transformDirection(d.matrixWorld).add(_);let P=b.clone().sub(m).reflect(v).negate().add(b);f.position.copy(g),x.set(0,1,0).transformDirection(d.matrixWorld).reflect(v),f.up.copy(x),f.lookAt(P),f.updateMatrixWorld(),f.projectionMatrix.copy(d.projectionMatrix),f.far=d.far,f.projectionMatrix.elements[8]=-d.projectionMatrix.elements[8],f.projectionMatrixInverse.copy(f.projectionMatrix).invert(),c.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(f.projectionMatrix).multiply(f.matrixWorldInverse)}return{mesh:p,u:h,slides:l,refl:o,mc:f,AREA:27,rtA:r,resize(d,_){o.setSize(Math.max(8,Math.round(d)),Math.max(8,Math.round(_)))},shade(d){let _=i.getRenderTarget();i.setRenderTarget(r),i.setClearColor(0,0),i.clear(),i.render(d,Tu),i.setRenderTarget(_),Au(i,u,a)},reflect(d,_,P,E){M(_);let U=i.getRenderTarget();P(),Ye.uLinear.value=1,Ye.uClipY.value=Cn,i.setRenderTarget(o),i.setClearColor(0,0),i.clear(),i.render(d,f),i.setRenderTarget(U),Ye.uLinear.value=0,Ye.uClipY.value=-99,E()}}}function xo(i,e,t,n,s,r=di){let a=new ut;a.setAttribute("position",new Qe(new Float32Array(i*3),3));for(let c in e)a.setAttribute(c,new Qe(new Float32Array(e[c]),e[c].length/i));let o=new Mn(a,new ze({uniforms:{...Ye,...s},transparent:!0,depthWrite:!1,blending:r,vertexShader:er+t,fragmentShader:$n+n}));return o.frustumCulled=!1,o}var bo="float px(float s, vec4 mv){ return s * uPx * projectionMatrix[1][1] / -mv.z; }";function E0(i,e){let t=i.lamps.length,n=i.lamps.flatMap(r=>{let a=tn(r);return[a.x,a.y,a.z,r[3]]}),s=xo(t,{aP:n},`attribute vec4 aP; varying float vI; uniform float uLampOn; ${bo}
    void main(){ vec4 mv = viewMatrix * modelMatrix * vec4(aP.xyz, 1.); vI = uLampOn * min(1., aP.w / 4.); gl_Position = projectionMatrix * mv; gl_PointSize = px(.62 + .10 * aP.w, mv) * (.96 + .04 * sin(uTime * 3. + aP.x * 9.)); }`,"varying float vI; void main(){ if (uClipY > -50.) discard; float r = length(gl_PointCoord - .5) * 2.; float g = pow(max(0., 1. - r), 3.) * .55 + pow(max(0., 1. - r * 3.2), 2.) * 1.1; gl_FragColor = vec4(finish(uLampCol * .42) * g * vI, 1.); }",{uLampOn:e.uLampOn});return s.renderOrder=8,s}function R0(i,e){let t=i.tips||[],n=t.length,s=Vn(5),r=t.flatMap(o=>{let c=tn(o);return[c.x,c.y,c.z,s()]}),a=xo(n,{aP:r},`attribute vec4 aP; varying float vI; uniform float uGrow; ${bo}
    void main(){ vec4 mv = viewMatrix * modelMatrix * vec4(aP.xyz, 1.); float k = pow(max(0., sin(uTime * (.45 + aP.w * .5) + aP.w * 40.)), 14.); vI = k * smoothstep(.9, 1., uGrow); gl_Position = projectionMatrix * mv; gl_PointSize = px(.9, mv) * (.35 + .65 * k); }`,"varying float vI; void main(){ if (uClipY > -50.) discard; vec2 q = abs(gl_PointCoord - .5) * 2.; float s = max(0., 1. - q.x * 1.02) * exp(-q.y * 34.) + max(0., 1. - q.y * 1.02) * exp(-q.x * 34.) + exp(-dot(q, q) * 60.); gl_FragColor = vec4(mix(uSunCol, vec3(1.6), .5) * s * vI * .8, 1.); }",{uGrow:e.uGrow});return a.renderOrder=8,a}function C0(i,e){let n=Vn(9),s=xo(26,{aS:Array.from({length:26},(r,a)=>[a/26,n(),n()]).flat()},`attribute vec3 aS; varying float vI, vR; uniform vec3 uAt; uniform float uGrow; ${bo}
    void main(){ float t = fract(aS.x + uTime * .045); vec3 p = uAt + vec3(t * t * 1.5 + (aS.y - .5) * .5 * t, t * 2.1, -t * .5 + (aS.z - .5) * .5 * t); vec4 mv = viewMatrix * modelMatrix * vec4(p, 1.); vI = smoothstep(0., .1, t) * pow(1. - t, 1.6) * smoothstep(.95, 1., uGrow); vR = aS.y * 9.; gl_Position = projectionMatrix * mv; gl_PointSize = px(.22 + t * 1.25, mv); }`,"varying float vI, vR; void main(){ if (uClipY > -50.) discard; vec2 q = gl_PointCoord - .5; float r = length(q) * 2.; float a = smoothstep(1., .1, r) * (.55 + .45 * vn(q * 5. + vR)); vec3 c = uAmbT * .85 + uSunCol * .32 + uLampCol * .02; gl_FragColor = vec4(finish(c), a * vI * .30); }",{uAt:{value:tn(i)},uGrow:e.uGrow},Tn);return s.renderOrder=7,s}function P0(i,e,t){let n=t?420:900,s=Vn(3),r=[];for(let o=0;o<n;o++)r.push(s(),s(),s(),o<n*.55?0:1);let a=xo(n,{aS:r},`attribute vec4 aS; varying float vI; uniform vec3 uA, uB; uniform float uGrow; ${bo}
    void main(){ float t = fract(aS.x + uTime * (aS.w < .5 ? 1.15 : .16 + .1 * aS.y)); vec3 p;
      if (aS.w < .5) { p = mix(uA, uB, t * t); p.xz += (aS.yz - .5) * mix(.05, .10, t); vI = 1.; }
      else { float g = aS.y * 6.283; float q = t * (.5 + 1.4 * aS.z); p = uB + vec3(cos(g) * q, -.02 - q * .70 + .015, sin(g) * q); vI = smoothstep(0., .08, t) * smoothstep(1., .5, t) * .8; }
      vec4 mv = viewMatrix * modelMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = max(1.2, px(aS.w < .5 ? .030 : .022, mv)); vI *= smoothstep(.97, 1., uGrow); }`,"varying float vI; void main(){ if (uClipY > -50.) discard; float r = length(gl_PointCoord - .5) * 2.; vec3 c = vec3(.95, .92, .85) * (uAmbT * .8 + uSunCol * .72 + uLampCol * .05); gl_FragColor = vec4(finish(c), smoothstep(1., .5, r) * vI * .85); }",{uA:{value:tn(i.stream)},uB:{value:tn([i.peak[0],i.peak[1],i.peak[2]-.02])},uGrow:e.uGrow},Tn);return a.renderOrder=6,a}function Ru(i,e){let t=new De(new an(e,i).rotateX(-Math.PI/2),new ze({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:{uClipY:Ye.uClipY},vertexShader:"varying vec2 q; void main(){ q = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 q; uniform float uClipY; void main(){ if (uClipY > -50.) discard; vec2 a = abs(q); float d = length(max(a - vec2(.55, .45), 0.)) / .5; gl_FragColor = vec4(.03, .035, .05, smoothstep(1., 0., d) * .55); }"}));return t.renderOrder=1,t.position.y=.012,t.frustumCulled=!1,t}function Cu(i,e,t){let n=e.geo,s=e.light,r=[],a=(O,L,G=["LIVE"],k)=>new De(L,mi(L,s,O.d,G,null,k)),o=(O,L,G=O.g)=>(L.frustumCulled=!1,G.add(L),L);function c(O,L){let G=O.info.road.map(tn);L.flip&&G.reverse();let k=new Ns(G,!1,"centripetal"),Y=k.getLength()*(L.to-L.from),se=new bt,j=a(O,n.truck),ie=a(O,n.truck_empty);[j,ie].forEach(Ne=>o(O,Ne,se)),se.add(Ru(.52,1.35)),se.scale.setScalar(L.scale||1),O.g.add(se);let C=Y/(L.speed||.52),X=2.2,J=2.4,te=(C+X+J)*2,re=new N,he=new N,Ee=new $t,xe=null;r.push({s:O,step(Ne,Ke){let le=At((O.d.uGrow.value-.92)/.08);if(se.visible=le>0,!le)return;let Ie=(Ne+L.phase*te)%te,Pe=Ie>te/2;Pe&&(Ie-=te/2);let ke=hn.inOut(At((Ie-X-J)/C))*.35+At((Ie-X-J)/C)*.65,Oe=Pe?1-ke:ke,at=Nt(L.from,L.to,Oe);k.getPointAt(at,re),k.getTangentAt(at,he),Pe&&he.negate();let st=Math.atan2(-he.z,he.x),Rt=Math.hypot(he.x,he.z),Wt=Math.atan2(he.y,Rt);if(Ie<X){let Ut=hn.inOut(Ie/X);xe=st+Math.PI*(1-Ut)*(L.side||1)}else xe=st;j.visible=!Pe&&Ie>X+J*.6,ie.visible=!j.visible,se.position.set(re.x,re.y+.004+Math.sin(Ne*23)*.0016,re.z),Ee.rotation.set(0,xe,Wt,"YXZ"),se.quaternion.copy(Ee.quaternion),se.scale.setScalar((L.scale||1)*hn.out(le))}})}function l(O){let L=new bt,G=tn(O.info.dig);L.position.copy(G),O.g.add(L),L.add(Ru(.5,.8));let k=o(O,a(O,n.ex_base),L),Y=o(O,a(O,n.ex_house),L),se=o(O,a(O,n.ex_boom),Y),j=o(O,a(O,n.ex_stick),se),ie=o(O,a(O,n.ex_bucket),j);k.rotation.y=.7,se.position.set(.13,.3,.02),j.position.set(.615,.305,0),ie.position.set(.008,-.415,0);let C=[[0,.75,-.12,.55,.5],[1.5,.75,-.62,.75,.7],[2.8,.75,-.55,-.35,-.5],[3.9,.75,.05,-.3,-.95],[5.8,-2.3,.18,.05,-.95],[6.9,-2.3,.08,.45,.75],[8,-2.3,.12,.5,.6],[10,.75,-.12,.55,.5]];r.push({s:O,step(X){let J=At((O.d.uGrow.value-.9)/.1);L.visible=J>0,L.scale.setScalar(1.12*hn.out(J));let te=X%10,re=0;for(;re<C.length-2&&C[re+1][0]<=te;)re++;let he=C[re],Ee=C[re+1],xe=hn.inOut(At((te-he[0])/(Ee[0]-he[0]))),Ne=[1,2,3,4].map(Ke=>Nt(he[Ke],Ee[Ke],xe));Y.rotation.y=Ne[0],se.rotation.z=Ne[1],j.rotation.z=Ne[2],ie.rotation.z=Ne[3]}})}function h(O){O.info.mills.forEach((L,G)=>{let k=o(O,a(O,n.drum,["LIVE","SPIN"])),Y=tn(L);k.position.copy(Y),i.put&&r.push({s:O,step(se){let j=At((O.d.uGrow.value-.45-G*.05)/.3);k.position.y=Y.y-(1-hn.out(j))*1.7,k.rotation.x=se*(G%2?-.55:.62)+G,k.visible=j>.02}})})}function p(O){let L=o(O,a(O,n.rake)),G=tn(O.info.rake);r.push({s:O,step(k){let Y=At((O.d.uGrow.value-.6)/.3);L.visible=Y>.02,L.position.set(G.x,G.y-(1-hn.out(Y))*.8,G.z),L.rotation.y=k*.16}})}let u=new bt,f={uGrow:{value:1},uBakeSun:Ye.uSunDir,uLampOn:{value:0},uHot:{value:0},uDim:{value:0}},v=new $t,b=Vn(11);function g(O,L,G){let k=new Ps(O,mi(O,s,f,G?["LIVE","FLY"]:["LIVE"],null,{double:G}),L.length);return k.frustumCulled=!1,k.userData.list=L,u.add(k),k}let m=(O,L,G,k)=>Array.from({length:G},()=>({x:O+(b()+b()-1)*k,z:L+(b()+b()-1)*k*.7,r:b()*cs,s:1.75+b()*.5,p:b()})),x=[[12.6,9.2,9,2.2],[-15.2,6.4,7,2],[16.8,-2.4,6,2],[-13.4,-9.6,7,2.2]].flatMap((O,L)=>m(...O).map(G=>({...G,g:L}))),T=g(n.bird_up,x.filter((O,L)=>L%5!==1&&L%5!==3)),w=g(n.bird_low,x.filter((O,L)=>L%5===1||L%5===3)),A=(O,L,G)=>{v.position.set(L.x,Cn,L.z),v.rotation.set(0,L.r,0),v.scale.setScalar(L.s*Math.max(L.k,1e-4)),v.updateMatrix(),O.setMatrixAt(G,v.matrix),O.instanceMatrix.needsUpdate=!0};[T,w].forEach(O=>{O.userData.list.forEach((G,k)=>{G.k=1,A(O,G,k)}),O.geometry.computeBoundingBox();let L=O.geometry.boundingBox;O.userData.tall=L.max.y,O.userData.wide=Math.max(L.max.x,-L.min.x,L.max.z,-L.min.z)});let M={},d={},_={},P=[T,w].flatMap(O=>O.userData.list.map((L,G)=>({m:O,b:L,i:G})));function E(O,L,G,k,Y){let se=[0,0,0,0],j=[0,0,0,0];for(let{m:ie,b:C}of P){let X=ie.userData.wide*C.s;L([C.x,Cn,C.z],M),L([C.x,Cn+ie.userData.tall*C.s,C.z],d);let J=Math.abs(L([C.x+X,Cn,C.z],_).x-M.x);J=Math.max(J,Math.abs(L([C.x,Cn,C.z+X],_).x-M.x));let te=M.x-J,re=M.x+J;C.seen=M.front&&re>0&&te<G&&M.y>0&&d.y<k,C.hit=C.seen&&O.length>0&&(M.y>k||O.some(he=>he.l<re&&he.r>te&&he.t<M.y&&he.b>d.y)),C.seen&&j[C.g]++,C.hit&&se[C.g]++}for(let{m:ie,b:C,i:X}of P){C.seen?(C.hit||se[C.g]&&se[C.g]*3>=j[C.g])&&(C.gone=!0):C.gone=!1;let J=C.gone?0:1;C.k!==J&&(C.k=Math.abs(J-C.k)<.02?J:Nt(C.k,J,Y),A(ie,C,X))}}let U=t?9:15,I=g(n.bird_fly,Array.from({length:U},(O,L)=>{let G=Math.ceil(L/2),k=L%2?1:-1;return{back:G*1.25+b()*.3,side:k*G*.95+(b()-.5)*.3,h:(b()-.5)*.35,p:b()}}),!0),F=1;function V(O){let G=(O*2.05+34)%92,k=Rn(0,6,G)*Rn(92,84,G)*F;I.visible=k>.01,I.visible&&(I.userData.list.forEach((Y,se)=>{let j=G-46-Y.back,ie=j,C=-25-Y.side*.9+j*j*.0042,X=2.7+Y.h+Math.sin(j*.11+se)*.22+Math.sin(G*.05)*.7+j*.02;v.position.set(ie,X,C),v.rotation.order="YXZ",v.rotation.set(.06,-Math.atan(j*.0084),.03),v.scale.setScalar(1.55*k),v.updateMatrix(),I.setMatrixAt(se,v.matrix)}),I.instanceMatrix.needsUpdate=!0)}let W=O=>i.slices.find(L=>L.name===O);return{birds:u,things:r,clear:E,flock(O){F=Rn(.5,.8,Math.cos(O*Math.PI/180))},wake(O){let L=W(O),G=k=>L.g.add(k);O==="silica"&&(l(L),c(L,{from:.1,to:.93,phase:.1,side:1}),G(P0(L.info,L.d,t))),O==="kaolin"&&(p(L),c(L,{from:.1,to:.9,phase:.55,flip:!0})),O==="minerals"&&(c(L,{from:.1,to:.92,phase:.3,flip:!0,side:-1}),G(R0(L.info,L.d))),O==="processors"&&(h(L),c(L,{from:.08,to:.94,phase:.15}),G(C0(L.info.stack,L.d))),O==="farm"&&c(L,{from:.08,to:.92,phase:.7,scale:.86,speed:.4}),G(E0(L.info,L.d))},step(O,L){for(let G of r)G.s.ready&&G.s.g.visible&&G.step(O,L);V(O)}}}var Pu="l1COMvhKxDTNTMQ0oU7ENM1M+DaQTvg2zUwsOYFOLDkmS2A7zUxgO3NOYDsaUGA7rEuUPUhNlD3kTpQ9RE3IP9ROyD9kUMg/affIP/n4yD8wTP5Bt03+QT1P/kHDUP5B5/n+QaZMMkQjTjJEoE8yRB1RMkTJ+jJEp0xmRhpOZkaMT2ZG/lBmRnBSZkYa/WZGFU2aSH9OmkjpT5pIU1GaSL1SmkgnVJpIdvyaSOD9mkgbTM5Kfk3OSuBOzkpCUM5KpFHOSgdTzkppVM5Ky1XOSi1XzkrvTAJNTE4CTalPAk0FUQJNYlICTb5TAk0bVQJNd1YCTVVNOE+qTjhPAFA4T1VROE+qUjhPAFQ4T1VVOE8AWDhPVVk4T6rqOE8dTmxRbU9sUb1QbFENUmxRXVNsUa1UbFH9VWxRTVdsUZ1YbFHtWWxRputsUS9NoFN5TqBTwk+gUwtRoFNVUqBTnlOgU+dUoFMxVqBTelegU8NYoFMNWqBTauugU7PsoFPwTdRVNU/UVXlQ1FW+UdRVAlPUVUdU1FWLVdRV0FbUVRRY1FVYWdRVnVrUVeFb1FUW69RVWuzUVWxNCFisTghY7E8IWCtRCFhrUghYq1MIWOpUCFgqVghYalcIWKlYCFjpWQhYKVsIWGlcCFjE6ghYBOwIWCdOPFpiTzxanVA8WthRPFoTUzxaTlQ8WopVPFrFVjxaAFg8WjtZPFp2WjxasVs8WuxcPFqw6zxaBU5yXD1Pclx1UHJcrVFyXOVSclwdVHJcVVVyXI1WclzFV3Jc/VhyXDVaclxtW3JcpVxyXN5dclxG63JcuU6mXuxPpl4gUaZeVFKmXodTpl67VKZe71WmXiNXpl5WWKZeilmmXr5apl7xW6ZeJV2mXllepl6MX6Ze9+qmXpZO2mDHT9pg91DaYChS2mBZU9pgilTaYLtV2mDrVtpgHFjaYE1Z2mB+Wtpgr1vaYN9c2mAQXtpgQV/aYHJg2mCjYdpg1GLaYHj22mBETw5jcFAOY51RDmPKUg5j9lMOYyNVDmNQVg5jfFcOY6lYDmPVWQ5jAlsOYy9cDmNbXQ5jiF4OY7RfDmPhYA5jDmIOYzpjDmPX9A5jIE9CZUpQQmV0UUJlnlJCZchTQmXyVEJlHFZCZUVXQmVvWEJlmVlCZcNaQmXtW0JlF11CZUFeQmVrX0JllWBCZb5hQmXoYkJl1k12Z/1OdmclUHZnTFF2Z3NSdmeaU3ZnwVR2Z+lVdmcQV3ZnN1h2Z15ZdmeFWnZnrVt2Z9Rcdmf7XXZnIl92Z0lgdmdxYXZnmGJ2Z79jdmdtS6ppkkyqabdNqmnbTqppAFCqaSRRqmlJUqppbVOqaZJUqmm3Vapp21aqaQBYqmkkWappSVqqaW1bqmmSXKpptl2qadteqmkAYKppJGGqaUliqmltY6pp2vaqaYZK4GupS+BrzUzga/BN4GsTT+BrNlDga1pR4Gt9UuBroFPga8NU4GvnVeBrClfgay1Y4GtQWeBrdFrga5db4Gu6XOBr3l3gawFf4GskYOBrR2Hga2ti4GuOY+BrbkoUbo9LFG6wTBRu0E0UbvFOFG4SUBRuMlEUblNSFG50UxRulVQUbrVVFG7WVhRu91cUbhdZFG44WhRuWVsUbnlcFG6aXRRuu14UbtxfFG78YBRuHWIUbj5jFG5eZBRui0lIcKpKSHDKS0hw6UxIcAlOSHAoT0hwSFBIcGdRSHCGUkhwplNIcMVUSHDlVUhwBFdIcCRYSHBDWUhwYlpIcIJbSHChXEhwwV1IcOBeSHAAYEhwH2FIcD5iSHBeY0hwfWRIcJ1lSHCqSHxyyEl8cuZKfHIETHxyIk18ckFOfHJfT3xyfVB8cptRfHK5Unxy11N8cvZUfHIUVnxyMld8clBYfHJuWXxyjVp8cqtbfHLJXHxy5118cgVffHIjYHxyQmF8cmBifHJ+Y3xynGR8crplfHLKR7B050iwdARKsHQhS7B0PkywdFtNsHR4TrB0lU+wdLJQsHTPUbB07FKwdAlUsHQmVbB0QlawdF9XsHR8WLB0mVmwdLZasHTTW7B08FywdA1esHQqX7B0R2CwdGRhsHSBYrB0nmOwdLtksHTYZbB09GawdPjwsHTtRuR2CUjkdiRJ5HZASuR2XEvkdndM5HaTTeR2r07kdspP5HbmUOR2AlLkdh5T5HY5VOR2VVXkdnFW5HaMV+R2qFjkdsRZ5HbgWuR2+1vkdhdd5HYzXuR2Tl/kdmpg5HaGYeR2oWLkdr1j5HbZZOR29WXkdhBn5HZfRhp5e0caeZZIGnmySRp5zkoaeepLGnkFTRp5IU4aeT1PGnlYUBp5dFEaeZBSGnmrUxp5x1QaeeNVGnn/Vhp5GlgaeTZZGnlSWhp5bVsaeYlcGnmlXRp5wF4aedxfGnn4YBp5FGIaeS9jGnlLZBp5Z2UaeblHTnvUSE577klOewlLTnsjTE57PU1Oe1hOTntyT057jVBOe6dRTnvCUk573FNOe/dUTnsRVk57LFdOe0ZYTnthWU57e1pOe5ZbTnuwXE57y11Oe+VeTnsAYE57GmFOezViTntPY057IuxOeyxHgn1GSIJ9YUmCfXtKgn2WS4J9sEyCfctNgn3lToJ9AFCCfRpRgn01UoJ9T1OCfWpUgn2EVYJ9n1aCfblXgn3UWIJ97lmCfQhbgn0jXIJ9PV2CfVhegn1yX4J9uUe2f9RItn/uSbZ/CUu2fyNMtn89TbZ/WE62f3JPtn+NULZ/p1G2f8JStn/cU7Z/91S2fxFWtn8sV7Z/Rli2f2FZtn97WrZ/RkjqgWFJ6oF7SuqBlkvqgbBM6oHLTeqB5U7qgQBQ6oEaUeqBNVLqgU9T6oFqVOqBhFXqgZ9W6oG5V+qB1Fjqge5Z6oEIW+qBI1zqgdRIHoTuSR6ECUsehCNMHoQ9TR6EWE4ehHJPHoSNUB6Ep1EehMJSHoTcUx6E91QehBFWHoQsVx6ERlgehGFZHoR7Wh6EllsehGFJVIZ7SlSGlktUhrBMVIbLTVSG5U5UhgBQVIYaUVSGNVJUhk9TVIZqVFSGhFVUhp9WVIa5V1SG1FhUhu5ZVIYIW1SGJEmIiEBKiIhcS4iId0yIiJNNiIivToiIyk+IiOZQiIgCUoiIHlOIiDlUiIhVVYiIcVaIiK1GvIrnSLyKBEq8iiFLvIo+TLyKW028inhOvIqVT7yKslC8is9RvIrsUryKCVS8iiZVvIpCVryKT0XwjItH8IzmSvCMBEzwjEFO8IxfT/CMfVDwjJtR8Iy5UvCM11PwjO5DJI+qSiSPykskj+lMJI8JTiSPKE8kj4ZSJI+mUySPiUJYkapDWJHxTliRAECOkyJBjpNEQo6TZkOOk4hEjpPbPsKVAEDClSRBwpVJQsKVbUPClRU59pc8OvaXYzv2l4o89pexPfaX2T72lwBA9pcnQfaXsTYqmts3KpoEOSqaLjoqmlg7KpqCPCqarD0qmtY+KpoAQCqaKkEqmqNLKprNTCqa9k0qmiBPKppKUCqabjVenJs2XpzHN16c9DhenCE6XpxNO16cAEBenCxBXpxlSV6cVTWSnoU2kp60N5Ke4ziSnhM6kp4vQZKeTEiSnjw1xqBuNsagoDfGoNI4xqAFOsag+0XGoIgw/KIrNPyiYjX8opk2/KLPN/yiBjn8ojw6/KKdMDClEzMwpU80MKWKNTClxTYwpQA4MKU7OTCldjowpcVGMKU5L2SntTFkp/MyZKcyNGSncDVkp642ZKfsN2SnKjlkp2g6ZKeXRWSn1UZkp40wmKnQMZipEzOYqVY0mKmYNZip2zaYqR44mKlhOZippDqYqec7mKn9RZipFC7Mq6QwzKvrMcyrMzPMq3s0zKvCNcyrCjfMq1I4zKuZOcyr4TrMqyk8zKtwPcyruD7MqwBAzKtHQcyrj0LMq9dDzKseRcyrDy0Arl4uAK6sLwCu+zAArkkyAK6XMwCu5jQArjQ2AK6CNwCu0TgArh86AK5tOwCuvDwArgo+AK5ZPwCup0AArvVBAK5EQwCukkQAruBFAK4ZLTawbS42sMAvNrAUMTawZzI2sLszNrAONTawYjY2sLY3NrAJOTawXTo2sLA7NrAEPTawVz42sKs/NrD+QDawUkI2sKZDNrD5RDawTUY2sKBHNrCrKmqyBSxqsmAtarK7LmqyFTBqsnAxarLLMmqyJjRqsoA1arLbNmqyNjhqspE5arLrOmqyRjxqsqE9arL8PmqyVkBqsrFBarIMQ2qyZ0RqssFFarIcR2qyd0hqstJJarKDKZ605iqetEgsnrSqLZ60DC+etG8wnrTRMZ60MzOetJU0nrT3NZ60WjeetLw4nrQeOp60gDuetOM8nrRFPp60pz+etAlBnrRsQp60zkOetDBFnrSSRp609UeetFdJnrR+KdK25yrStk8s0ra3LdK2Hy/Stocw0rbvMdK2VzPStr800rYnNtK2jzfStvc40rZfOtK2yDvStjA90raYPtK2AEDStmhB0rbQQtK2OETStqBF0rYIR9K2cEjStthJ0rZFKAa5tSkGuSUrBrmVLAa5Bi4GuXYvBrnmMAa5VjIGucYzBrk2NQa5pzYGuRc4BrmHOQa59zoGuWc8BrnXPQa5SD8GubhABrkoQga5mEMGuQhFBrl5Rga56UcGuVlJBrnJSga5dig6u+4pOrtnKzq73yw6u1guOrvRLzq7STE6u8IyOrs7NDq7szU6uyw3OrulODq7HTo6u5Y7OrsOPTq7hz46uwBAOrt4QTq78UI6u2pEOrviRTq7W0c6u9RIOrtMSjq7xUs6u+YocL1qKnC97itwvXEtcL31LnC9eTBwvf0xcL2BM3C9BDVwvYg2cL0MOHC9kDlwvRM7cL2XPHC9Gz5wvZ8/cL0jQXC9pkJwvSpEcL2uRXC9MkdwvbVIcL05SnC9vUtwvUFNcL0dKaS/qyqkvzgspL/FLaS/Ui+kv98wpL9sMqS/+jOkv4c1pL8UN6S/oTikvy46pL+8O6S/ST2kv9Y+pL9jQKS/8EGkv31DpL8LRaS/mEakvyVIpL+ySaS/P0ukv81MpL9aTqS/50+kv3RRpL8BU6S/ACjYwZkp2MEzK9jBzSzYwWYu2MEAMNjBmTHYwTMz2MHNNNjBZjbYwQA42MGZOdjBMzvYwc082MFmPtjBAEDYwZlB2MEzQ9jBzUTYwWZG2MEASNjBmUnYwTNL2MHNTNjBZk7YwQBQ2MGZUdjBzFTYwTQoDMTYKQzEfSsMxCEtDMTFLgzEaTAMxA0yDMSxMwzEVTUMxPk2DMSdOAzEQToMxOY7DMSKPQzELj8MxNJADMR2QgzEGkQMxL5FDMRiRwzEBkkMxKpKDMROTAzE800MxJdPDMQ7UQzEJ1YMxMtXDMRvWQzE/iZAxrAoQMZiKkDGFCxAxsYtQMZ4L0DGKjFAxtwyQMaONEDGQDZAxvI3QMakOUDGVjtAxgg9QMa6PkDGbEBAxh5CQMbQQ0DGgkVAxjRHQMbmSEDGmEpAxkpMQMb8TUDGrk9AxhJTQMYoWEDGsyV0yHQndMg0KXTI9Sp0yLYsdMh3LnTIODB0yPkxdMi6M3TIezV0yDs3dMj8OHTIvTp0yH48dMg/PnTIAEB0yMFBdMiBQ3TIQkV0yANHdMjESHTIhUp0yEZMdMgHTnTIyE90yIhRdMhJU3TIClV0yCEmqsrxJ6rKwimqypMrqspkLarKNC+qygUxqsrWMqrKpzSqyng2qspIOKrKGTqqyuo7qsq7ParKjD+qylxBqsotQ6rK/kSqyp9IqspwSqrKQUyqyhJOqsrjT6rKs1GqyoRTqspVVarKJleqyqjvqsq1JN7MlibezHgo3sxaKt7MPCzezB4u3swAMN7M4jHezMQz3sylNd7MhzfezGk53sxLO97MLT3ezA8/3szxQN7M00LezLRE3sx4SN7MWkrezDxM3sweTt7MAFDezOJR3szDU97MpVXezP/v3syuDRLPLSMSzyElEs8VJxLPCikSz/4qEs/yLBLP5i4Sz9swEs/PMhLPwzQSz7c2Es+sOBLPoDoSz5Q8Es+JPhLPfUASz3FCEs9CShLPNkwSzytOEs8fUBLPE1ISzwdUEs9d8BLPUfISz34fRtGGIUbRjiNG0ZYlRtGeJ0bRpilG0a8rRtG3LUbRvy9G0ccxRtHPM0bR1zVG0d83RtHnOUbR8DtG0fg9RtEoSkbRMExG0TlORtFBUEbRSVJG0cLwRtHK8kbRzw560+0QetO8H3rT2iF60/cjetMVJnrTMyh601AqetNuLHrTiy5606kwetPHMnrT5DR60wI3etMgOXrTPTt601s9etMMSnrTKkx600hOetODUnrTTfN60wQKrtU+DK7VeA6u1bIQrtXsEq7VJhWu1WAXrtWaGa7V0xuu1Q0ertVHIK7VgSKu1bskrtX1Jq7VLymu1WgrrtWiLa7V3C+u1RYyrtVQNK7Vijau1cQ4rtX+Oq7Vk0qu1c1MrtXVYK7V2equ1RPtrtXB867Vowvk1/cN5NdKEOTXnhLk1/IU5NdGF+TXmhnk1+0b5NdBHuTXlSDk1+ki5Nc8JeTXkCfk1+Qp5Nc4LOTXiy7k198w5NczM+TXhzXk19s35NcuOuTXgjzk13lK5NcXXeTXa1/k175h5NcN6+TXYe3k17Xv5NcI8uTXsPbk1wT55NdX++TXig0Y2gAQGNp2Ehja7BQY2mIXGNrZGRjaTxwY2sUeGNo7IRjasSMY2icmGNqdKBjaFCsY2ootGNoAMBjadjIY2uw0GNpiNxja2DkY2k88GNrFPhjasUMY2p1IGNqKTRjaTlwY2sVeGNo7YRjaE+sY2ontGNr/7xjadfIY2uv0GNph9xja2PkY2k78GNrE/hjaLAVM3FgKTNzuDEzchA9M3BoSTNywFEzcRhdM3NwZTNxyHEzcCB9M3J4hTNw0JEzcyiZM3GApTNz1K0zciy5M3CExTNy3M0zcTTZM3OM4TNx5O0zcDz5M3KVATNw7Q0zc/UpM3JNNTNwpUEzcF11M3K1fTNxDYkzcMW9M3MdxTNxddEzcDIlM3KKLTNw4jkzcZJNM3PqVTNyQmEzcvJ1M3FKgTNzookzcfqVM3BSoTNyqqkzcQK1M3NavTNxsskzcArVM3Ji3TNwuukzcxLxM3Fq/TNzwwUzchsRM3BzHTNyyyUzcSMxM3N7OTNx00UzcCtRM3J/WTNw12Uzcy9tM3GHeTNz34EzcjeNM3CPmTNy56EzcT+tM3OXtTNx78EzcEfNM3Kf1TNw9+Ezc0/pM3Gn9TNziBoDeogmA3mMMgN4kD4De5BGA3qUUgN5mF4DeJhqA3uccgN6oH4DeaCKA3iklgN7qJ4DeqyqA3mstgN4sMIDe7TKA3q01gN5uOIDeLzuA3u89gN6wQIDecUOA3jFGgN7ySIDes0uA3nNOgN40UYDe9VOA3rVWgN52WYDeN1yA3vdegN64YYDeeWSA3jlngN76aYDeu2yA3ntvgN48coDe/XSA3r13gN5+eoDeP32A3gCAgN7AgoDegYWA3kKIgN7GmIDeR56A3vECtODjBbTg1Ai04MULtOC2DrTgqBG04JkUtOCKF7Tgexq04G0dtOBeILTgTyO04EEmtOAyKbTgIyy04BQvtOAGMrTg9zS04Og3tODaOrTgyz204LxAtOCtQ7Tgn0a04JBJtOCBTLTgck+04GRStOBVVbTgRli04DhbtOApXrTgGmG04AtktOD9ZrTg7mm04N9stODQb7TgwnK04LN1tOCkeLTglnu04Id+tOB4gbTgaYS04FuHtOBMirTg5Z604NahtOA5DujiYhHo4osU6OK0F+ji3Rro4lgk6OKBJ+ji1C3o4v0w6OImNOjieDro4qE96OLzQ+jiHEfo4kVK6OJuTejiE1ro4jxd6OJlYOjijmPo4rdm6OLgaejiCW3o4qSM6OLNj+ji9pLo4h+W6OI/rOjikbLo4rq16OLjuOjiDLzo4jW/6OJewujih8Xo4rDI6OLZy+jiAs/o4ivS6OJV1ejiftjo4qfb6OLQ3uji+eHo4iLl6OJL6OjidOvo4p3u6OLG8eji7/To4kH76OJqAxzl1AYc5T0KHOWnDRzlEREc5XsUHOXlFxzlThsc5bgeHOUiIhzljCUc5fYoHOVfLBzlyS8c5TMzHOWdNhzlBzoc5XA9HOXaQBzlREQc5a5HHOUYSxzlgU4c5etRHOVVVRzlv1gc5SlcHOWSXxzl/GIc5WZmHOXQaRzlOm0c5aNwHOUNdBzld3cc5eF6HOVLfhzltIEc5R6FHOWIiBzl8osc5VyPHOXFkhzlL5Yc5ZmZHOUDnRzlbaAc5dajHOVApxzlqqoc5RSuHOV+sRzl57Qc5VG4HOW7uxzlJb8c5Y/CHOX4xRzlYskc5czMHOU20BzloNMc5QnXHOVz2hzl3d0c5UfhHOWx5BzlGugc5YTrHOXu7hzlWPIc5cL1HOUr+Rzllfwc5asqUudgLlLnFjJS54I5Uuc3PVLn7UBS56NEUufmWlLnm15S51FiUucHZlLnvWlS53NtUudcu1LnEr9S58jCUud9xlLnM8pS5+nNUuef0VLnVdVS5wrZUueiKIbpZVmG6XVdhumGYYbplmWG6aZphum2bYbp+76G6QvDhukcx4bpLMuG6SgvuuumM7rrJDi6651FuuuUV7rrEly6649guusNZbrri2m66wluuuvprLrrXsO669vHuutZzLrr19C6687iuustLe7tUFDu7VVV7u1aWu7tX1/u7WRk7u1pae7tbm7u7cjI7u0C6NFCd+c3RGfoN0RX6TdE+eabRdLom0VD6f9G6OTJScvlyUmt5slJkOfJSXPoyUm+4y9LnuQvS33lL0td5i9LPecvSx3oL0v96C9L3OkvS4Hjk0xe5JNMO+WTTBjmk0z15pNM0ueTTK/ok0yM6ZNMaeqTTJvh90114vdNT+P3TSnk900E5fdN3uX3Tbjm902T5/dNbej3TUfp900h6vdNDo5dT+WOXU9N0l1PJdNdT/3TXU/U1F1PoOBdT1DiXU8n411P/+NdT9fkXU+u5V1PhuZdT17nXU816F1PDeldT+XpXU88jcFQEY7BUOeOwVC8j8FQkZDBUGaRwVA8ksFQEZPBUGDSwVA108FQC9TBUODUwVC11cFQitbBUGDXwVA12MFQieDBUF/hwVA04sFQCePBUN7jwVC05MFQieXBUF7mwVAz58FQCejBUN7owVCz6cFQiOrBUEWNJ1IYjidS644nUr6PJ1KRkCdSZJEnUjaSJ1IJkydS3JMnUnrSJ1JN0ydSINQnUvPUJ1LG1SdSmdYnUmzXJ1I/2CdSEtknUuTZJ1Kp3ydSfOAnUk/hJ1Ii4idS9eInUsjjJ1Ka5CdSbeUnUkDmJ1IT5ydS5ucnUrnoJ1KM6SdSX+onUlCNi1MhjotT8Y6LU8KPi1OTkItTY5GLUzSSi1MFk4tT1pOLU6aUi1Ob0otTbNOLUz3Ui1MO1YtT3tWLU6/Wi1OA14tTUNiLUyHZi1Py2YtTwtqLU5Pbi1Nk3ItTNd2LUwXei1PW3otTp9+LU3fgi1NI4YtTGeKLU+nii1O644tTi+SLU1zli1Ms5otT/eaLU87ni1Oe6ItTb+mLU0Dqi1OPjO9UXY3vVCyO71T7ju9UyY/vVJiQ71Rmke9UNZLvVAOT71TSk+9UoZTvVG+V71T10e9UxNLvVJLT71Rh1O9UL9XvVP7V71TN1u9Um9fvVGrY71Q42e9UB9rvVNba71Sk2+9Uc9zvVEHd71QQ3u9U3t7vVK3f71R84O9USuHvVBni71Tn4u9UtuPvVIXk71RT5e9UIubvVPDm71S/5+9UjejvVFzp71Qr6u9UoYxVVm2NVVY6jlVWBo9VVtOPVVafkFVWbJFVVjmSVVYFk1VW0pNVVp6UVVZrlVVWN5ZVVibSVVbz0lVWv9NVVozUVVZZ1VVWJdZVVvLWVVa+11VWi9hVVlfZVVYk2lVW8dpVVr3bVVaK3FVWVt1VViPeVVbv3lVWvN9VVongVVZV4VVWIuJVVu7iVVa741VWh+RVVlTlVVYh5lVW7eZVVrrnVVaG6FVWU+lVVh/qVVbqi7lXtIy5V3+NuVdKjrlXFI+5V9+PuVeqkLlXdJG5Vz+SuVcKk7lX1JO5V5+UuVdqlblXNJa5V/+WuVeU0blXXtK5VynTuVf007lXvtS5V4nVuVdU1rlXHte5V+nXuVez2LlXftm5V0nauVcT27lX3tu5V6ncuVdz3blXPt65VwnfuVfT37lXnuC5V2nhuVcz4rlX/uK5V8njuVeT5LlXXuW5VynmuVfz5rlXvue5V4nouVdT6blXHuq5VzmLH1kCjB9Zy4wfWZONH1lcjh9ZJY8fWe6PH1m3kB9ZgJEfWUiSH1kRkx9Z2pMfWaOUH1lslR9ZNZYfWf2WH1nU0R9ZndIfWWbTH1kv1B9Z99QfWcDVH1mJ1h9ZUtcfWRvYH1nk2B9ZrNkfWXXaH1k+2x9ZB9wfWdDcH1mZ3R9ZYd4fWSrfH1nz3x9ZvOAfWYXhH1lO4h9ZFuMfWd/jH1mo5B9ZceUfWTrmH1kD5x9Zy+cfWZToH1ld6R9ZJuofWVWLg1ocjINa44yDWqqNg1pxjoNaOI+DWv+Pg1rGkINajZGDWlWSg1ock4Na45ODWqqUg1pxlYNaOJaDWv+Wg1pU0YNaG9KDWuLSg1qp04NacNSDWjfVg1r+1YNaxtaDWo3Xg1pU2INaG9mDWuLZg1qp2oNacNuDWjfcg1r+3INaxt2DWo3eg1pU34NaG+CDWuLgg1qp4YNacOKDWjfjg1r+44NaxeSDWo3lg1pU5oNaG+eDWuLng1qp6INacOmDWjfqg1qtiudbcovnWziM51v9jOdbw43nW4iO51tOj+dbE5DnW9iQ51uekedbY5LnWymT51vuk+dbtJTnW3mV51s/ludbBJfnW0ag51uj0edbaNLnWy7T51vz0+dbudTnW37V51tE1udbCdfnW8/X51uU2OdbWtnnWx/a51vk2udbqtvnW2/c51s13edb+t3nW8De51uF3+dbS+DnWxDh51vW4edbm+LnW2Hj51sm5Odb6+TnW7Hl51t25udbPOfnWwHo51vH6OdbjOnnW1Lq51vOik1dkotNXVaMTV0ajU1d3o1NXaGOTV1lj01dKZBNXe2QTV2xkU1ddZJNXTmTTV39k01dwZRNXYWVTV1Ilk1dDJdNXdCXTV2UmE1dd59NXTugTV3/oE1dNdFNXfjRTV280k1dgNNNXUTUTV0I1U1dzNVNXZDWTV1U101dGNhNXdzYTV2f2U1dY9pNXSfbTV3r201dr9xNXXPdTV033k1d+95NXb/fTV2C4E1dRuFNXQriTV3O4k1dkuNNXVbkTV0a5U1d3uVNXaLmTV1m501dKehNXe3oTV2x6U1ddepNXfGKsV6zi7FedoyxXjiNsV77jbFevY6xXoCPsV5CkLFeBJGxXseRsV6JkrFeTJOxXg6UsV7QlLFek5WxXlWWsV4Yl7Fe2pexXp2YsV5yn7FeNaCxXvegsV66obFektGxXlTSsV4X07Fe2dOxXpzUsV5e1bFeINaxXuPWsV6l17FeaNixXirZsV7s2bFer9qxXnHbsV403LFe9tyxXrndsV573rFePd+xXgDgsV7C4LFeheGxXkfisV4J47FezOOxXo7ksV5R5bFeE+axXtbmsV6Y57FeWuixXh3psV7f6bFeouqxXlWKF2AWixdg14sXYJiMF2BZjRdgGo4XYNuOF2CcjxdgXZAXYB6RF2DfkRdgoJIXYGGTF2AilBdg45QXYKSVF2BllhdgJpcXYOeXF2ComBdgcZ8XYDKgF2DzoBdgtKEXYPXRF2C20hdgd9MXYDjUF2D61Bdgu9UXYHzWF2A91xdg/tcXYL/YF2CA2RdgQdoXYALbF2DD2xdghNwXYEXdF2AG3hdgx94XYIjfF2BJ4BdgCuEXYMvhF2CM4hdgTeMXYA7kF2DP5BdgkOUXYFHmF2AS5xdg0+cXYJToF2BV6RdgFuoXYH2Ke2E9i3th/It7YbyMe2F8jXthPI57YfuOe2G7j3the5B7YTqRe2H6kXthupJ7YXmTe2E5lHth+ZR7YbiVe2F4lnthOJd7YfiXe2G3mHthdJ97YTSge2H0oHths6F7YV/Se2Ef03th39N7YZ7Ue2Fe1XthHtZ7Yd3We2Gd13thXdh7YR3Ze2Hc2XthnNp7YVzbe2Eb3Hth29x7YZvde2Fa3nthGt97Ydrfe2GZ4HthWeF7YRnie2HZ4nthmON7YVjke2EY5Xth1+V7YZfme2FX53thFuh7Ydboe2GW6Xth6YnfYqeK32Jmi99iJIzfYuKM32Khjd9iX47fYh6P32Lcj99im5DfYlmR32IXkt9i1pLfYpST32JTlN9iEZXfYtCV32KOlt9iTZffYguY32J7n99iOqDfYvig32K3od9idaLfYkzU32IL1d9iydXfYojW32JG199iBdjfYsPY32KB2d9iQNrfYv7a32K9299ie9zfYjrd32L43d9it97fYnXf32Iz4N9i8uDfYrDh32Jv4t9iLePfYuzj32Kq5N9iaOXfYifm32Ll5t9ipOffYmLo32Ih6d9iWIlFZBaKRWTTikVkkItFZE2MRWQLjUVkyI1FZIWORWRCj0VkAJBFZL2QRWR6kUVkN5JFZPWSRWSyk0Vkb5RFZCyVRWTqlUVkp5ZFZGSXRWQimEVk35hFZEOgRWQBoUVkvqFFZHuiRWQ71kVk+NZFZLbXRWRz2EVkMNlFZO3ZRWSr2kVkaNtFZCXcRWTi3EVkoN1FZF3eRWQa30Vk199FZJXgRWRS4UVkD+JFZMziRWSK40VkR+RFZATlRWTB5UVkf+ZFZDznRWT550VktuhFZMyIqWWIiallRIqpZQGLqWW9i6lleYypZTWNqWXxjallrY6pZWmPqWUmkKll4pCpZZ6RqWVakqllFpOpZdKTqWWOlKllS5WpZQeWqWXDlqllf5epZTuYqWX3mKlls5mpZZWfqWVRoKllDaGpZcmhqWWFoqlls9apZXDXqWUs2Kll6NipZaTZqWVg2qllHNupZdjbqWWV3KllUd2pZQ3eqWXJ3qllhd+pZUHgqWX94KlluuGpZXbiqWUy46ll7uOpZarkqWVm5allIuapZd/mqWWb56ll/4gPZ7qJD2d1ig9nMIsPZ+uLD2emjA9nYY0PZx2OD2fYjg9nk48PZ06QD2cJkQ9nxJEPZ3+SD2c6kw9n9ZMPZ7CUD2dslQ9nJ5YPZ+KWD2edlw9nWJgPZxOZD2fOmQ9niZoPZ6efD2dioA9nHaEPZ9ihD2eTog9nM9cPZ+7XD2ep2A9nZNkPZx/aD2fa2g9nldsPZ1DcD2cL3Q9nxt0PZ4LeD2c93w9n+N8PZ7PgD2du4Q9nKeIPZ+TiD2da5A9nFeUPZ9HlD2eM5g9nR+cPZ3mIc2gziXNo7YlzaKiKc2hii3NoHIxzaNaMc2iQjXNoSo5zaASPc2i+j3NoeZBzaDORc2jtkXNop5JzaGGTc2gblHNo1ZRzaI+Vc2hJlnNoBJdzaL6Xc2h4mHNoMplzaOyZc2immnNoYJtzaBqcc2i9n3Nod6BzaDGhc2jroXNopqJzaGCjc2hy2HNoLdlzaOfZc2ih2nNoW9tzaBXcc2jP3HNoid1zaEPec2j+3nNouN9zaHLgc2gs4XNo5uFzaM/kc2iJ5XNoQ+ZzaP3mc2iwiNdpaonXaSOK12ncitdplYvXaU6M12kIjddpwY3XaXqO12kzj9dp7I/XaaaQ12lfkddpGJLXadGS12mKk9dpRJTXaf2U12m2lddpb5bXaSiX12nil9dpm5jXaVSZ12kNmtdpxprXaYCb12k5nNdpSaHXaQOi12m8otdp/tjXabfZ12lx2tdpKtvXaePb12mc3NdpVd3XaQ/e12nI3tdpgd/XaTrg12lL5ddpBObXab3m12npiD1roYk9a1qKPWsSiz1ry4s9a4OMPWs7jT1r9I09a6yOPWtkjz1rHZA9a9WQPWuNkT1rRpI9a/6SPWu2kz1rb5Q9ayeVPWvflT1rmJY9a1CXPWsJmD1rwZg9a3mZPWsymj1r6po9a6KbPWtbnD1rHaI9a9aiPWuOoz1rkdk9a0naPWsB2z1rctw9ayrdPWvj3T1rm949a1TfPWsM4D1rFuU9a8/lPWuH5j1rJImhbNuJoWyTiqFsSouhbAKMoWy5jKFscY2hbCmOoWzgjqFsmI+hbE+QoWwHkaFsvpGhbHaSoWwuk6Fs5ZOhbJ2UoWxUlaFsDJahbMOWoWx7l6FsMpihbOqYoWyimaFsWZqhbBGboWzIm6FsgJyhbPSioWxR3KFsCd2hbMDdoWx43qFsL9+hbOffoWye4KFs7OShbKPloWxgiQduF4oHbs6KB26FiwduO4wHbvKMB26pjQduYI4HbhePB27OjwduhJAHbjuRB27ykQduqZIHbmCTB24XlAduzZQHboSVB247lgdu8pYHbqmXB25fmAduFpkHbs2ZB26EmgduO5sHbvKbB26onAduFqMHbu/cB26m3QduXd4HbhTfB27L3wduguAHboHlB25UimtvC4trb8GLa293jGtvLY1rb+ONa2+ZjmtvT49rbwaQa2+8kGtvcpFrbyiSa2/ekmtvlJNrb0uUa28BlWtvt5Vrb22Wa28jl2tv2Zdrb5CYa29GmWtv/Jlrb7Kaa29om2tvHpxrb9/ca29p5Wtv3onPcJSKz3BJi89w/4vPcLSMz3Bqjc9wII7PcNWOz3CLj89wQJDPcPaQz3Crkc9wYZLPcBaTz3DMk89wgZTPcDeVz3Dtlc9wopbPcFiXz3ANmM9ww5jPcHiZz3Aums9w45rPcJmbz3BOnM9wa4k1ciCKNXLVijVyios1cj+MNXL0jDVyqY01cl6ONXITjzVyyI81cn2QNXIykTVy55E1cpySNXJRkzVyBpQ1cruUNXJwlTVyJZY1ctqWNXKPlzVyRJg1cvmYNXKumTVyY5o1chibNXLNmzVyEdU1cprYNXLd6DVykuk1ckfqNXKwiZlzZIqZcxmLmXPNi5lzgoyZczaNmXPrjZlzn46Zc1SPmXMIkJlzvZCZc3GRmXMmkplz2pKZc4+TmXNDlJlz95SZc6yVmXNglplzFZeZc8mXmXN+mJlzMpmZc+eZmXObmplzUJuZc7fTmXNr1Jlz1NWZc4nWmXNb2ZlzD9qZc6PkmXNX5Zlz3eiZc/aJ/3Sqiv90Xov/dBKM/3TGjP90eo3/dC6O/3Tijv90lo//dEqQ/3T+kP90s5H/dGeS/3Qbk/90z5P/dIOU/3Q3lf9065X/dJ+W/3RTl/90B5j/dLuY/3Rvmf90I5r/dNea/3SLm/90Ls7/dOLO/3SWz/90StD/dP7Q/3Qj2v90k+L/dEfj/3T74/90r+T/dGPl/3QX5v90gOf/dDTo/3To6P90i4ljdj6KY3byimN2potjdlmMY3YNjWN2wY1jdnSOY3Yoj2N23I9jdo+QY3ZDkWN295FjdqqSY3Zek2N2EpRjdsWUY3Z5lWN2LZZjduCWY3aUl2N2R5hjdvuYY3avmWN2YppjdhabY3bKm2N2gstjdjbMY3bpzGN2BM9jdl7jY3YS5GN2xeRjdnnlY3Yt5mN24OZjdpTnY3ZI6GN2IonHd9aJx3eJisd3PIvHd/CLx3ejjMd3Vo3HdwqOx3e9jsd3cI/HdyOQx3fXkMd3ipHHdz2Sx3fxksd3pJPHd1eUx3cLlcd3vpXHd3GWx3cll8d32JfHd4uYx3c/mcd38pnHd6Wax3dYm8d3yuLHd37jx3cx5Md35OTHd5jlx3dL5sd3/ubHd7Lnx3fL6cd3f+rHd7yILXlwiS15I4otedaKLXmJiy15PIwtee+MLXmijS15VY4teQiPLXm7jy15bpAteSGRLXnUkS15h5IteTqTLXntky15oJQteVOVLXkGli15uZYteWyXLXkfmC150pgteYWZLXk4mi1565oteZ6bLXnGyS15ecoteSzLLXkQ1y15jeEteUDiLXnz4i15puMteVnkLXkM5S15v+UteXLmLXkl5y15WYiRegyJkXq/iZF6coqReiSLkXrXi5F6ioyRej2NkXrwjZF6oo6RelWPkXoIkJF6u5CRem6RkXogkpF605KReoaTkXo5lJF67JSRep6VkXpRlpF6BJeRereXkXpqmJF6HJmRes+ZkXqCmpF6NZuReuibkXpNyZF6AMqRerPKkXqv0ZF6LdWRepPWkXqn35F6WuCReg3hkXq/4ZF6cuKReiXjkXrY45F6i+SRej3lkXrw5ZF6o+aRekaH93v4h/d7q4j3e16J93sQivd7w4r3e3WL93sojPd724z3e42N93tAjvd78473e6WP93tYkPd7CpH3e72R93twkvd7IpP3e9WT93uHlPd7OpX3e+2V93uflvd7Upf3ewWY93u3mPd7apn3exya93vPmvd7gpv3ezSc93spyPd73Mj3e4/J93tByvd79Mr3e6bL93txzvd7JM/3e9bP93uJ0Pd7O9H3e+7R93uh0vd7udT3e2vV93se1vd70Nb3e7Pb93t93vd7MN/3e0jh93v64fd7reL3e2Dj93sS5Pd754ZbfZqHW31MiFt9/4hbfbGJW31kilt9FotbfcmLW317jFt9Lo1bfeCNW32Tjlt9RY9bffiPW32qkFt9XZFbfQ+SW33Cklt9dJNbfSeUW33ZlFt9jJVbfT6WW33xllt9o5dbfVaYW30ImVt9u5lbfW2aW30gm1t90ptbfYWcW303nVt9v8dbfXLIW30kyVt918lbfTzLW324zlt9a89bfR3QW33Q0Ft9gtFbfTXSW33/1Ft9sdVbfWTWW3172Ft9LtlbfarcW30P3lt9wt5bfdngW32M4Vt9PuJbfYuGv34+h79+8Ie/fqKIv35Vib9+B4q/frqKv35si79+H4y/ftGMv36Djb9+No6/fuiOv36bj79+TZC/fv+Qv36ykb9+ZJK/fheTv37Jk79+fJS/fi6Vv37glb9+k5a/fkWXv374l79+qpi/fl2Zv34Pmr9+wZq/fnSbv34mnL9+2Zy/foudv35cx79+D8i/fsHIv350yb9+Vc6/fgfPv365z79+bNC/fh7Rv37R0b9+g9K/fjbTv35N1b9+ZNe/fqrdv35c3r9+D9+/fuOGJYCWhyWASIglgPuIJYCtiSWAYIolgBKLJYDEiyWAd4wlgCmNJYDcjSWAjo4lgECPJYDzjyWApZAlgFiRJYAKkiWAvJIlgG+TJYAhlCWA1JQlgIaVJYA4liWA65YlgJ2XJYBQmCWAApklgLSZJYBnmiWAGZslgMybJYB+nCWAMJ0lgOOdJYAAxyWAs8clgGXIJYAYySWA+M0lgKvOJYBdzyWAENAlgMLQJYB00SWAJ9IlgNnSJYCM0yWAPoeJgfCHiYGjiImBVYmJgQiKiYG6iomBbYuJgR+MiYHRjImBhI2JgTaOiYHpjomBm4+JgU6QiYEAkYmBspGJgWWSiYEXk4mBypOJgXyUiYEvlYmB4ZWJgZOWiYFGl4mB+JeJgauYiYFdmYmBEJqJgcKaiYF1m4mBJ5yJgdmciYGMnYmBPp6JgfGeiYFGxYmBq8aJgV7HiYEQyImBw8iJgSjKiYGkzYmBVs6JgQnPiYG7z4mBbdCJgSDRiYHS0YmBhdKJgTfTiYHq04mBAdaJgcvYiYGbh++CTYjvggCJ74Kyie+CZYrvgheL74LKi++CfIzvgi+N74Lhje+ClI7vgkaP74L5j++Cq5Dvgl6R74IQku+Cw5LvgnWT74IolO+C2pTvgo2V74JAlu+C8pbvgqWX74JXmO+CCpnvgryZ74Jvmu+CIZvvgtSb74KGnO+COZ3vguud74Kenu+CUJ/vggOg74Jdxu+CEMfvgsLH74Inye+C2snvgm7P74Ig0O+C09DvgoXR74I40u+C6tLvgp3T74JJ2++CR4dThPqHU4SsiFOEX4lThBKKU4TEilOEd4tThCqMU4TcjFOEj41ThEKOU4T0jlOEp49ThFmQU4QMkVOEv5FThHGSU4Qkk1OE15NThImUU4Q8lVOE75VThKGWU4RUl1OEB5hThLmYU4RsmVOEH5pThNGaU4SEm1OEN5xThOmcU4ScnVOET55ThAGfU4S0n1OEZqBThBmhU4RjxVOEFsZThMjGU4QuyFOE4MhThI3QU4RA0VOE89FThKXSU4RY01OE9Ya3haiHt4VbiLeFDom3hcGJt4V0ireFJou3hdmLt4WMjLeFP423hfKNt4WljreFV4+3hQqQt4W9kLeFcJG3hSOSt4XWkreFiJO3hTuUt4XulLeFoZW3hVSWt4UHl7eFuZe3hWyYt4UfmbeF0pm3hYWat4U4m7eF65u3hZ2ct4VQnbeFA563hbaet4Vpn7eFHKC3hc6gt4WBobeFIsW3hdXFt4Xux7eFoMi3hVPJt4XRzLeFAtG3hbXRt4Vo0reFG9O3hQ56HYfBeh2HdHsdh0F+HYeMhB2HP4Udh/KFHYemhh2HWYcdhwyIHYe/iB2HcokdhyWKHYfYih2Hi4sdhz6MHYfxjB2HpI0dh1eOHYcLjx2Hvo8dh3GQHYckkR2H15Edh4qSHYc9kx2H8JMdh6OUHYdWlR2HCZYdh7yWHYdwlx2HI5gdh9aYHYeJmR2HPJodh++aHYeimx2HVZwdhwidHYe7nR2Hbp4dhyGfHYfVnx2HiKAdhzuhHYfuoR2HNcQdh+jEHYe0xx2HZ8gdhxrJHYcy0h2H5tIdh5nTHYdM1B2HB3mBiLt5gYhueoGIInuBiNV7gYiIfIGIPH2BiO99gYiifoGIVn+BiAmAgYi9gIGIioOBiD6EgYjxhIGIpIWBiFiGgYgLh4GIvoeBiHKIgYgliYGI2YmBiIyKgYg/i4GI84uBiKaMgYhZjYGIDY6BiMCOgYh0j4GIJ5CBiNqQgYiOkYGIQZKBiPSSgYiok4GIW5SBiA+VgYjClYGIdZaBiCmXgYjcl4GIj5iBiEOZgYj2mYGIqpqBiF2bgYgQnIGIxJyBiHedgYgqnoGI3p6BiJGfgYhFoIGI+KCBiKuhgYhfooGIgseBiDXIgYi40oGIa9OBiDnWgYgBeOWJtXjliWh55YkceuWJ0HrliYR75Yk3fOWJ63zliZ995YlTfuWJBn/libp/5YlugOWJIYHlidWB5YmJguWJPYPlifCD5YmkhOWJWIXliQyG5Ym/huWJc4fliSeI5YnaiOWJjonliUKK5Yn2iuWJqYvliV2M5YkRjeWJxY3liXiO5Yksj+WJ4I/liZOQ5YlHkeWJ+5Hlia+S5Ylik+WJFpTlicqU5Yl9leWJMZblieWW5YmZl+WJTJjliQCZ5Ym0meWJaJrliRub5YnPm+WJg5zliTad5YnqneWJnp7liVKf5YkFoOWJuaDliW2h5YkhouWJ1KLliUu55Yn/ueWJVsflicjW5Ykv2OWJ49jliZfZ5Yn6dkuLr3dLi2N4S4sXeUuLy3lLi396S4sze0uL53tLi5x8S4tQfUuLBH5Li7h+S4tsf0uLIIBLi9SAS4uIgUuLPYJLi/GCS4ulg0uLWYRLiw2FS4vBhUuLdYZLiymHS4veh0uLkohLi0aJS4v6iUuLropLi2KLS4sWjEuLyoxLi3+NS4szjkuL545Li5uPS4tPkEuLA5FLi7eRS4trkkuLIJNLi9STS4uIlEuLPJVLi/CVS4uklkuLWJdLiwyYS4vBmEuLdZlLiymaS4vdmkuLkZtLi0WcS4v5nEuLrp1Li2KeS4sWn0uLyp9Li36gS4syoUuL5qFLi5qiS4tPo0uLHrlLi9O5S4t9xkuLMcdLi2DXS4sU2EuLyNhLi3zZS4uodq+MXXevjBF4r4zGeK+Me3mvjC96r4zkeq+MmHuvjE18r4wBfa+Mtn2vjGt+r4wff6+M1H+vjIiAr4w9ga+M8oGvjKaCr4xbg6+MD4SvjMSEr4x4ha+MLYavjOKGr4yWh6+MS4ivjP+Ir4y0ia+MaYqvjB2Lr4zSi6+MhoyvjDuNr4zvja+MpI6vjFmPr4wNkK+MwpCvjHaRr4wrkq+M4JKvjJSTr4xJlK+M/ZSvjLKVr4xnlq+MG5evjNCXr4yEmK+MOZmvjO2Zr4yimq+MV5uvjAucr4zAnK+MdJ2vjCmer4zenq+Mkp+vjEegr4z7oK+MsKGvjGSir4wZo6+MzqOvjNm2r4yOt6+M97ivjF7Gr4yayq+MxdOvjGrZr4xWdhWOC3cVjsF3FY52eBWOK3kVjuB5FY6VehWOSnsVjv97FY60fBWOaX0Vjh5+FY7UfhWOiX8Vjj6AFY7zgBWOqIEVjl2CFY4SgxWOx4MVjnyEFY4xhRWO54UVjpyGFY5RhxWOBogVjruIFY5wiRWOJYoVjtqKFY6PixWORIwVjvmMFY6vjRWOZI4VjhmPFY7OjxWOg5AVjjiRFY7tkRWOopIVjleTFY4MlBWOwpQVjneVFY4slhWO4ZYVjpaXFY5LmBWOAJkVjrWZFY5qmhWOH5sVjtWbFY6KnBWOP50VjvSdFY6pnhWOXp8VjhOgFY7IoBWOfaEVjjKiFY7oohWOnaMVjra2FY5rtxWOILgVjkbGFY46yxWObNQVjkHXFY5PdXmPBXZ5j7t2eY9wd3mPJnh5j9x4eY+ReXmPR3p5j/16eY+ye3mPaHx5jx59eY/TfXmPiX55jz9/eY/0f3mPqoB5j2CBeY8VgnmPy4J5j4GDeY82hHmP7IR5j6KFeY9XhnmPDYd5j8OHeY94iHmPLol5j+SJeY+ZinmPT4t5jwWMeY+6jHmPcI15jyaOeY/bjnmPkY95j0eQeY/8kHmPspF5j2iSeY8dk3mP05N5j4mUeY8+lXmP9JV5j6qWeY9fl3mPFZh5j8uYeY+AmXmPNpp5j+yaeY+hm3mPV5x5jw2deY/CnXmPeJ55jwSieY+6onmPcKN5jyWkeY+ZtnmPTrd5jwS4eY+6uHmPNcZ5j8LJeY93ynmPLct5j+PLeY+YzHmPPdd5j7R13ZBqdt2QIHfdkNd33ZCNeN2QQ3ndkPp53ZCwet2QZnvdkBx83ZDTfN2QiX3dkD9+3ZD2ft2QrH/dkGKA3ZAYgd2Qz4HdkIWC3ZA7g92Q8oPdkKiE3ZBehd2QFYbdkMuG3ZCBh92QN4jdkO6I3ZCkid2QWordkBGL3ZDHi92QfYzdkDON3ZDqjd2QoI7dkFaP3ZANkN2Qw5DdkHmR3ZAvkt2Q5pLdkJyT3ZBSlN2QCZXdkL+V3ZB1lt2QLJfdkOKX3ZCYmN2QTpndkAWa3ZC7mt2QcZvdkCic3ZDenN2QlJ3dkEqe3ZD9o92QyrXdkIC23ZA3t92Q7bfdkKO43ZDlwd2QK8bdkOHG3ZC6yd2QccrdkCfL3ZDdy92Qk8zdkErN3ZCsdEOSY3VDkhp2Q5LRdkOSiHdDkj94Q5L2eEOSrXlDkmR6Q5Ibe0OS0ntDkol8Q5JAfUOS931Dkq5+Q5Jlf0OSHIBDktOAQ5KJgUOSQIJDkveCQ5Kug0OSZYRDkhyFQ5LThUOSioZDkkGHQ5L4h0OSr4hDkmaJQ5IdikOS1IpDkouLQ5JCjEOS+YxDkrCNQ5JnjkOSHo9DktWPQ5KMkEOSQ5FDkvqRQ5KxkkOSaJNDkh+UQ5LWlEOSjZVDkkSWQ5L7lkOSspdDkmmYQ5IgmUOS15lDko6aQ5JFm0OS/JtDkrOcQ5JqnUOSIZ5Dko6fQ5K3tUOSbrZDkiW3Q5Lct0OSk7hDkifGQ5LexkOSTMhDkgPJQ5K6yUOSccpDkijLQ5Lfy0OSlsxDkk3NQ5Lh1UOSWnSnkxJ1p5PKdaeTgnankzl3p5Pxd6eTqXink2B5p5MYeqeT0Hqnk4h7p5M/fKeT93ynk699p5NnfqeTHn+nk9Z/p5OOgKeTRYGnk/2Bp5O1gqeTbYOnkySEp5PchKeTlIWnk0uGp5MDh6eTu4enk3OIp5MqiaeT4omnk5qKp5NRi6eTCYynk8GMp5N5jaeTMI6nk+iOp5Ogj6eTWJCnkw+Rp5PHkaeTf5KnkzaTp5Puk6eTppSnk16Vp5MVlqeTzZank4WXp5M8mKeT9Jink6yZp5NkmqeTG5unk9Obp5OLnKeTQp2nk2qfp5MhoKeT2aCnk5Ghp5OptaeTYbankxi3p5PQt6eTiLinkyrGp5PixqeTmsenk1LIp5MJyaeTwcmnk3nKp5Mxy6eT6Munk6DMp5NYzaeTZNenkwl0DZXCdA2VenUNlTN2DZXrdg2VpHcNlVx4DZUVeQ2VzXkNlYZ6DZU+ew2V93sNla98DZVofQ2VIH4Nldl+DZWRfw2VSoANlQKBDZW7gQ2Vc4INlSyDDZXlgw2VnYQNlVaFDZUOhg2Vx4YNlX+HDZU4iA2V8IgNlamJDZVhig2VGosNldKLDZWLjA2VQ40NlfyNDZW0jg2VbY8NlSWQDZXekA2VlpENlU+SDZUIkw2VwJMNlXmUDZUxlQ2V6pUNlaKWDZVblw2VE5gNlcyYDZWEmQ2VPZoNlfWaDZWumw2VZpwNlZCeDZVInw2VAaANlbmgDZVyoQ2VKqINleOiDZXotA2VobUNlVm2DZUStw2VyrcNlYO4DZU1xg2V7cYNlabHDZVeyA2VF8kNlc/JDZWIyg2VQMsNlfnLDZWxzA2Vas0NlRDWDZVxdHGWKnVxluR1cZaddnGWV3dxlhB4cZbJeHGWg3lxljx6cZb1enGWr3txlmh8cZYifXGW231xlpR+cZZOf3GWB4BxlsGAcZZ6gXGWM4Jxlu2CcZamg3GWYIRxlhmFcZbShXGWjIZxlkWHcZb+h3GWuIhxlnGJcZYrinGW5Ipxlp2LcZZXjHGWEI1xlsqNcZaDjnGWPI9xlvaPcZavkHGWaJFxliKScZbbknGWlZNxlk6UcZYHlXGWwZVxlnqWcZY0l3GW7ZdxlqaYcZZgmXGWGZpxltOacZaMm3GWcZ5xliufcZbkn3GWnqBxllehcZYQonGWyqJxloOjcZY9pHGW9qRxluS0cZaetXGWV7ZxlhG3cZbKt3GWg7hxlozFcZZGxnGW/8ZxlrnHcZZyyHGWK8lxluXJcZaeynGWV8txlhHMcZbKzHGWe9VxljTWcZbbdNWXlXXVl0921ZcKd9WXxHfVl3541Zc5edWX83nVl6161Zdoe9WXInzVl9x81ZeWfdWXUX7Vlwt/1ZfFf9WXgIDVlzqB1Zf0gdWXr4LVl2mD1ZcjhNWX3oTVl5iF1ZdShtWXDYfVl8eH1ZeBiNWXO4nVl/aJ1ZewitWXaovVlyWM1ZffjNWXmY3Vl1SO1ZcOj9WXyI/Vl4OQ1Zc9kdWX95HVl7KS1Zdsk9WXJpTVl+GU1ZebldWXVZbVlw+X1ZfKl9WXhJjVlz6Z1Zf5mdWXs5rVl22b1ZcRn9WXy5/Vl4ag1ZdAodWX+qHVl7Wi1Zdvo9WXKaTVl+Ok1ZeepdWXLLTVl+a01ZehtdWXW7bVlxW31ZfQt9WXirjVl0S51Zf/udWXdcPVly/E1ZekxdWXXsbVlxjH1ZfTx9WXjcjVl0fJ1ZcCytWXvMrVl3bL1ZcxzNWXp9XVl2HW1ZdGdTuZAnY7mb12O5l4dzuZM3g7me94O5mqeTuZZXo7mSF7O5ncezuZl3w7mVN9O5kOfjuZyX47mYV/O5lAgDuZ+4A7mbaBO5lygjuZLYM7meiDO5mkhDuZX4U7mRqGO5nWhjuZkYc7mUyIO5kIiTuZw4k7mX6KO5k5izuZ9Ys7mbCMO5lrjTuZJ447meKOO5mdjzuZWZA7mRSRO5nPkTuZi5I7mUaTO5kBlDuZvJQ7mXiVO5kzljuZ7pY7maqXO5llmDuZIJk7mdyZO5mXmjuZUps7mT+eO5n7njuZtp87mXGgO5ktoTuZ6KE7maOiO5lfozuZGqQ7mdWkO5mRpTuZTKY7mQenO5kztDuZ7rQ7mam1O5lltjuZILc7mdu3O5mWuDuZUrk7mQ26O5nIujuZkMM7mUvEO5kHxTuZwsU7mX3GO5k5xzuZ9Mc7ma/IO5lryTuZJso7meHKO5mcyzuZ29U7mZbWO5n3dJ+atHWfmnB2n5osd5+a6XefmqV4n5pieZ+aHnqfmtp6n5qXe5+aU3yfmg99n5rMfZ+aiH6fmkR/n5oBgJ+avYCfmnqBn5o2gp+a8oKfmq+Dn5prhJ+aJ4WfmuSFn5qghp+aXYefmhmIn5rViJ+akomfmk6Kn5oKi5+ax4ufmoOMn5o/jZ+a/I2fmriOn5p1j5+aMZCfmu2Qn5qqkZ+aZpKfmiKTn5rfk5+am5SfmleVn5oUlp+a0Jafmo2Xn5pJmJ+aBZmfmsKZn5p+mp+ab52fmiyen5ronp+apZ+fmmGgn5odoZ+a2qGfmpain5pSo5+aD6Sfmsukn5qIpZ+aRKafmgCnn5q9p5+aP7Sfmvu0n5q4tZ+adLafmjC3n5rtt5+aqbifmmW5n5oiup+a3rqfmpq7n5qyw5+ab8SfmivFn5roxZ+apMafmmDHn5odyJ+a2cifmpXJn5pSyp+aDsufmgDOn5qodAWcZnUFnCN2BZzhdgWcnncFnFx4BZwZeQWc13kFnJR6BZxSewWcD3wFnM18BZyKfQWcSH4FnAV/BZzDfwWcgIAFnD6BBZz7gQWcuYIFnHaDBZw0hAWc8YQFnK+FBZxshgWcKocFnOeHBZyliAWcYokFnCCKBZzdigWcm4sFnFiMBZwWjQWc040FnJGOBZxOjwWcDJAFnMmQBZyHkQWcRJIFnAKTBZy/kwWcfZQFnDqVBZz4lQWctZYFnHKXBZwwmAWc7ZgFnKuZBZxomgWcXp0FnByeBZzZngWcl58FnFSgBZwSoQWcz6EFnI2iBZxKowWcCKQFnMWkBZyDpQWcQKYFnP6mBZy7pwWceagFnFG0BZwOtQWczLUFnIm2BZxHtwWcBLgFnMK4BZx/uQWcPboFnPq6BZy4uwWcdbwFnB/DBZzcwwWcmcQFnFfFBZwUxgWc0sYFnI/HBZxNyAWcCskFnMjJBZyFygWcQ8sFnDnOBZxZdGmdGHVpndd1aZ2VdmmdVHdpnRN4aZ3ReGmdkHlpnU96aZ0Ne2mdzHtpnYt8aZ1JfWmdCH5pncd+aZ2Ff2mdRIBpnQOBaZ3CgWmdgIJpnT+DaZ3+g2mdvIRpnXuFaZ06hmmd+IZpnbeHaZ12iGmdNIlpnfOJaZ2yimmdcItpnS+MaZ3ujGmdrY1pnWuOaZ0qj2md6Y9pnaeQaZ1mkWmdJZJpneOSaZ2ik2mdYZRpnR+VaZ3elWmdnZZpnVuXaZ0amGmd2ZhpnZiZaZ1WmmmdkpxpnVGdaZ0Qnmmdzp5pnY2faZ1MoGmdCqFpncmhaZ2IommdRqNpnQWkaZ3EpGmdg6VpnUGmaZ0Ap2mdv6dpnX2oaZ08qWmdaLRpnSe1aZ3mtWmdpLZpnWO3aZ0iuGmd4LhpnZ+5aZ1eummdHLtpndu7aZ2avGmdWb1pndHBaZ2PwmmdTsNpnQ3EaZ3LxGmdisVpnUnGaZ0Hx2mdxsdpnYXIaZ1EyWmdAsppncHKaZ2Ay2mdCnTNnsp0zZ6Kdc2eSnbNngp3zZ7Jd82eiXjNnkl5zZ4Jes2eyXrNnol7zZ5JfM2eCX3Nnsl9zZ6Jfs2eSX/NngmAzZ7JgM2eiYHNnkmCzZ4Jg82eyYPNnomEzZ5Jhc2eCYbNnsmGzZ6Jh82eSIjNngiJzZ7Iic2eiIrNnkiLzZ4IjM2eyIzNnoiNzZ5Ijs2eCI/NnsiPzZ6IkM2eSJHNngiSzZ7Iks2eiJPNnkiUzZ4Ilc2eyJXNnoiWzZ5Il82eCJjNnseYzZ6Hmc2eh5zNnkedzZ4Hns2ex57NnoefzZ5HoM2eB6HNnsehzZ6Hos2eR6PNngekzZ7HpM2eh6XNnkemzZ4Hp82ex6fNnoeozZ5Gqc2eBqrNnoaxzZ5Gss2eBrPNnoa0zZ5Gtc2eBrbNnsa2zZ6Gt82eRrjNnga5zZ7Fuc2ehbrNnkW7zZ4FvM2exbzNnoW9zZ5Fvs2eBcLNnsXCzZ6Fw82eRcTNngXFzZ7Fxc2ehcbNnkXHzZ4FyM2excjNnoXJzZ5Eys2eBMvNnsTLzZ6EzM2eBM7NnsTOzZ57dDOgPHUzoP51M6C/djOggHczoEJ4M6ADeTOgxHkzoIV6M6BHezOgCHwzoMl8M6CLfTOgTH4zoA1/M6DPfzOgkIAzoFGBM6ASgjOg1IIzoJWDM6BWhDOgGIUzoNmFM6CahjOgW4czoB2IM6DeiDOgn4kzoGGKM6AiizOg44szoKWMM6BmjTOgJ44zoOiOM6CqjzOga5AzoCyRM6DukTOgr5IzoHCTM6AylDOg85QzoLSVM6B1ljOgN5czoPiXM6C5mDOge5kzoICcM6BBnTOgAp4zoMSeM6CFnzOgRqAzoAihM6DJoTOgiqIzoEujM6ANpDOgzqQzoI+lM6BRpjOgEqczoNOnM6CVqDOgVqkzoBeqM6BlsjOgJ7MzoOizM6CptDOga7UzoCy2M6DttjOgrrczoHC4M6AxuTOg8rkzoLS6M6B1uzOgNrwzoPi8M6C5vTOger4zoDu/M6D9vzOgvsAzoH/BM6BBwjOgAsMzoMPDM6CExDOgRsUzoAfGM6DIxjOgisczoEvIM6AMyTOgzskzoI/KM6BQyzOgEcwzoNPMM6CUzTOgVc4zoBfPM6DYzzOgmdAzoFrRM6Di1TOg73SXobJ1l6F0dpehN3eXofp3l6G8eJehf3mXoUJ6l6EFe5ehx3uXoYp8l6FNfZehD36XodJ+l6GVf5ehWICXoRqBl6HdgZehoIKXoWKDl6ElhJeh6ISXoauFl6FthpehMIeXofOHl6G1iJeheImXoTuKl6H+ipehwIuXoYOMl6FGjZehCI6XocuOl6GOj5ehUZCXoRORl6HWkZehmZKXoVuTl6EelJeh4ZSXoaSVl6FmlpehKZeXoeyXl6GumJehuZuXoXycl6E/nZehAZ6XocSel6GHn5ehSqCXoQyhl6HPoZehkqKXoVSjl6EXpJeh2qSXoZ2ll6FfppehIqeXoeWnl6GnqJehaqmXoQWxl6HIsZehi7KXoU2zl6EQtJeh07SXoZa1l6FYtpehG7eXod63l6GguJehY7mXoSa6l6Hpupehq7uXoW68l6ExvZeh872Xoba+l6F5v5ehPMCXof7Al6HBwZehhMKXoUbDl6EJxJehzMSXoY7Fl6FRxpehFMeXodfHl6GZyJehXMmXoR/Kl6HhypehpMuXoWfMl6EqzZeh7M2Xoa/Ol6Fyz5ehNNCXoffQl6G60ZehfdKXoT/Tl6GH1ZehStaXoWV1/aIpdv2i7nb9orJ3/aJ2eP2iOnn9ov55/aLDev2ih3v9okt8/aIPff2i0339oph+/aJcf/2iIID9ouSA/aKpgf2ibYL9ojGD/aL1g/2iuYT9on6F/aJChv2iBof9osqH/aKOiP2iU4n9oheK/aLbiv2in4v9omOM/aIojf2i7I39orCO/aJ0j/2iOZD9ov2Q/aLBkf2ihZL9okmT/aIOlP2i0pT9opaV/aJalv2iHpf9ouOX/aKnmP2i85r9orib/aJ8nP2iQJ39ogSe/aLJnv2ijZ/9olGg/aIVof2i2aH9op6i/aJio/2iJqT9ojen/aL7p/2iabD9oi6x/aLysf2itrL9onqz/aI+tP2iA7X9ose1/aKLtv2iT7f9ohO4/aLYuP2inLn9omC6/aIku/2i6Lv9oq28/aJxvf2iNb79ovm+/aK+v/2igsD9okbB/aIKwv2izsL9opPD/aJXxP2iG8X9ot/F/aKjxv2iaMf9oizI/aLwyP2itMn9onjK/aI9y/2iAcz9osXM/aKJzf2iTc79ohLP/aLWz/2imtD9ol7R/aIj0v2i59L9oqvT/aL41f2i3nVhpKR2YaRqd2GkMHhhpPV4YaS7eWGkgXphpEd7YaQMfGGk0nxhpJh9YaRefmGkJH9hpOl/YaSvgGGkdYFhpDuCYaQBg2GkxoNhpIyEYaRShWGkGIZhpN2GYaSjh2GkaYhhpC+JYaT1iWGkuophpICLYaRGjGGkDI1hpNKNYaSXjmGkXY9hpCOQYaTpkGGkr5FhpHSSYaQ6k2GkAJRhpMaUYaSLlWGkUZZhpBeXYaTdl2Gk9JphpLqbYaSAnGGkRZ1hpAueYaTRnmGkl59hpFygYaQioWGk6KFhpK6iYaR0o2GkOaRhpGiqYaQtq2Gk86thpLmsYaR/rWGkRa5hpAqvYaTQr2GklrBhpFyxYaQismGk57JhpK2zYaRztGGkObVhpP+1YaTEtmGkirdhpFC4YaQWuWGk27lhpKG6YaRnu2GkLbxhpPO8YaS4vWGkfr5hpES/YaQKwGGk0MBhpJXBYaRbwmGkIcNhpOfDYaSsxGGkcsVhpDjGYaT+xmGkxMdhpInIYaRPyWGkFcphpNvKYaShy2GkZsxhpCzNYaTyzWGkuM5hpH3PYaRD0GGkCdFhpM/RYaSV0mGkWtNhpCDUYaTm1GGkWnbFpSF3xaXpd8WlsHjFpXh5xaU/esWlB3vFpc57xaWWfMWlXX3FpSR+xaXsfsWls3/FpXuAxaVCgcWlCoLFpdGCxaWZg8WlYITFpSiFxaXvhcWltobFpX6HxaVFiMWlDYnFpdSJxaWcisWlY4vFpSuMxaXyjMWluY3FpYGOxaVIj8WlEJDFpdeQxaWfkcWlZpLFpS6TxaX1k8WlvZTFpYSVxaVLlsWlE5fFpdqXxaUxmsWl+JrFpcCbxaWHnMWlTp3FpRaexaXdnsWlpZ/FpWygxaU0ocWl+6HFpcOixaWKo8Wl/qjFpcapxaWNqsWlVavFpRysxaXjrMWlq63FpXKuxaU6r8WlAbDFpcmwxaWQscWlWLLFpR+zxaXms8WlrrTFpXW1xaU9tsWlBLfFpcy3xaWTuMWlW7nFpSK6xaXqusWlsbvFpXi8xaVAvcWlB77Fpc++xaWWv8WlXsDFpSXBxaXtwcWltMLFpXvDxaVDxMWlCsXFpdLFxaWZxsWlYcfFpSjIxaXwyMWlt8nFpX/KxaVGy8WlDczFpdXMxaWczcWlZM7FpSvPxaXzz8WlutDFpYLRxaVJ0sWlENPFpdjTxaWf1MWl2XYrp6J3K6dreCunNHkrp/55K6fHeiunkHsrp1l8K6cifSun7H0rp7V+K6d+fyunR4ArpxCBK6fagSuno4Irp2yDK6c1hCun/oQrp8iFK6eRhiunWocrpyOIK6fsiCuntokrp3+KK6dIiyunEYwrp9qMK6ekjSunbY4rpzaPK6f/jyunyJArp5KRK6dbkiunJJMrp+2TK6e2lCungJUrp0mWK6cSlyun25crp26ZK6c3miunAJsrp8mbK6eSnCunXJ0rpyWeK6funiunt58rp4CgK6dKoSunE6Irp9yiK6cBpiunyqYrp5OnK6dcqCunJqkrp++pK6e4qiungasrp0qsK6cUrSun3a0rp6auK6dvryunOLArpwKxK6fLsSunlLIrp12zK6cmtCun8LQrp7m1K6eCtiunS7crpxS4K6feuCunp7krp3C6K6c5uyunArwrp8y8K6eVvSunXr4rpye/K6fwvyunusArp4PBK6dMwiunFcMrp97DK6eoxCunccUrpzrGK6cDxyunzMcrp5bIK6dfySunKMorp/HKK6e6yyunhMwrp03NK6cWziun384rp6jPK6dy0CunO9ErpwTSK6fN0iunltMrp2DUK6cp1SunJniPqPF4j6i8eY+oh3qPqFJ7j6gdfI+o6HyPqLN9j6h+fo+oSX+PqBSAj6jfgI+oqoGPqHWCj6hAg4+oDISPqNeEj6iihY+obYaPqDiHj6gDiI+ozoiPqJmJj6hkio+oL4uPqPqLj6jFjI+okI2PqFuOj6gmj4+o8Y+PqLyQj6iHkY+oUpKPqB2Tj6jok4+os5SPqH6Vj6hJlo+oFJePqOCXj6h2mY+oQZqPqAybj6jXm4+oopyPqG2dj6g4no+oA5+PqM6fj6iZoI+oZKGPqC+ij6iQpI+oW6WPqCamj6jxpo+ovKePqIeoj6hSqY+oHaqPqOiqj6izq4+of6yPqEqtj6gVro+o4K6PqKuvj6h2sI+oQbGPqAyyj6jXso+oorOPqG20j6g4tY+oA7aPqM62j6iZt4+oZLiPqC+5j6j6uY+oxbqPqJC7j6hbvI+oJr2PqPG9j6i8vo+oh7+PqFPAj6gewY+o6cGPqLTCj6h/w4+oSsSPqBXFj6jgxY+oq8aPqHbHj6hByI+oDMmPqNfJj6iiyo+obcuPqDjMj6gDzY+ozs2PqJnOj6hkz4+oL9CPqPrQj6jF0Y+okNKPqFvTj6gn1I+o8tSPqL3Vj6h6efWpR3r1qRR79anhe/Wprnz1qXt99alIfvWpFX/1qeJ/9amvgPWpfIH1qUmC9akWg/Wp44P1qbCE9al9hfWpSob1qReH9ankh/WpsYj1qX6J9alLivWpGIv1qeWL9amyjPWpf431qUyO9akZj/Wp5o/1qbOQ9amAkfWpTJL1qRmT9anmk/Wps5T1qYCV9alNlvWp55f1qbSY9amBmfWpTpr1qRub9anom/WptZz1qYKd9alPnvWpHJ/1qemf9am2oPWpg6H1qbek9amEpfWpUab1qR6n9anrp/WpuKj1qYWp9alSqvWpH6v1qeyr9am5rPWphq31qVOu9akgr/Wp7a/1qbqw9amHsfWpU7L1qSCz9ants/WpurT1qYe19alUtvWpIbf1qe639am7uPWpiLn1qVW69akiu/Wp77v1qby89amJvfWpVr71qSO/9anwv/WpvcD1qYrB9alXwvWpJMP1qfHD9am+xPWpi8X1qVjG9aklx/Wp8sf1qb/I9amMyfWpWcr1qSbL9anzy/WpwMz1qY3N9alazvWpJ8/1qfTP9anB0PWpjdH1qVrS9akn0/Wp9NP1qcHU9amO1fWpW9b1qTh5WasHelmr1npZq6V7Wat0fFmrQ31ZqxJ+WavhflmrsH9Zq3+AWatOgVmrHYJZq+yCWau7g1mri4RZq1qFWasphlmr+IZZq8eHWauWiFmrZYlZqzSKWasDi1mr0otZq6GMWas/jlmrDo9Zq92PWauskFmre5FZq0qSWasZk1mr6JNZq7eUWauGlVmrVZZZqySXWavzl1mrwphZq5GZWatgmlmrL5tZq/6bWavNnFmrnJ1Zq2ueWas6n1mrCaBZq9igWaunoVmrdqJZq0WjWasUpFmr46RZq7KlWauBplmrUKdZqx+oWavuqFmrvalZq4yqWatbq1mrKqxZq/msWavIrVmrl65Zq2avWas1sFmrBLFZq9OxWauislmrcbNZq0C0WasPtVmr3rVZq622Wat8t1mrS7hZqxq5WavpuVmruLpZq4e7WatWvFmrJb1Zq/S9WavDvlmrkr9Zq2HAWaswwVmr/8FZq87CWaudw1mrbMRZqzvFWasKxlmr2cZZq6jHWat3yFmrRslZqxXKWavkylmrs8tZq4LMWatRzVmrIM5Zq+/OWau+z1mrjdBZq1zRWasr0lmr+tJZq8nTWauY1FmrZ9VZq8d5vayZer2sanu9rDt8vawMfb2s3X29rK5+vax/f72sUYC9rCKBvazzgb2sxIK9rJWDvaxmhL2sN4W9rAmGvazahr2sq4e9rHyIvaxNib2sHoq9rO+KvawFj72s1o+9rKeQvax5kb2sSpK9rF+WvazTmL2spJm9rHWavaxGm72sF5y9rOmcvay6nb2si569rFyfvawtoL2s/qC9rM+hvayhor2scqO9rEOkvawUpb2s5aW9rLamvayHp72sWai9rCqpvaz7qb2szKq9rJ2rvaxurL2sP629rBGuvazirr2ss6+9rISwvaxVsb2sJrK9rPeyvazJs72smrS9rGu1vaw8tr2sDbe9rN63vaywuL2sgbm9rFK6vawju72s9Lu9rMW8vayWvb2saL69rDm/vawKwL2s28C9rKzBvax9wr2sTsO9rCDEvazxxL2swsW9rJPGvaxkx72sNci9rAbJvazYyb2sqcq9rHrLvaxLzL2sHM29rO3Nvay+zr2skM+9rGHQvawy0b2sA9K9rNTSvayl072sdtS9rEjVvawZ1r2sh3kjrlt6I64ueyOuAXwjrtV8I66ofSOufH4jrk9/I64igCOu9oAjrsmBI66cgiOucIMjrkOEI64XhSOu6oUjrr2GI66RhyOuZIgjrjiJI64LiiOu/44jrtOPI67omCOuu5kjro+aI65imyOuNZwjrgmdI67cnSOusJ4jroOfI65WoCOuKqEjrv2hI67RoiOupKMjrnekI65LpSOuHqYjrvKmI67FpyOumKgjrmypI64/qiOuEqsjruarI665rCOuja0jrmCuI64zryOuB7AjrtqwI66usSOugbIjrlSzI64otCOu+7Qjrs61I66itiOudbcjrkm4I64cuSOu77kjrsO6I66WuyOuarwjrj29I64QviOu5L4jrre/I66KwCOuXsEjrjHCI64FwyOu2MMjrqvEI65/xSOuUsYjribHI675xyOuzMgjrqDJI65zyiOuR8sjrhrMI67tzCOuwc0jrpTOI65nzyOuO9Ajrg7RI67i0SOutdIjrojTI65c1COuL9UjrgPWI65x3SOu8nqHr8h7h6+efIevc32Hr0l+h68ff4ev9X+Hr8qAh6+ggYevdoKHr0yDh68hhIev94SHr82Fh6+jhoeveIeHr9eZh6+smoevgpuHr1ich68unYevA56Hr9meh6+vn4evhaCHr1qhh68wooevBqOHr9yjh6+xpIevh6WHr12mh68zp4evCKiHr96oh6+0qYeviqqHr1+rh681rIevC62Hr+Cth6+2roevjK+Hr2Kwh683sYevDbKHr+Oyh6+5s4evjrSHr2S1h686toevELeHr+W3h6+7uIevkbmHr2e6h688u4evEryHr+i8h6++vYevk76Hr2m/h68/wIevFcGHr+rBh6/AwoevlsOHr2vEh69BxYevF8aHr+3Gh6/Cx4evmMiHr27Jh69EyoevGcuHr+/Lh6/FzIevm82Hr3DOh69Gz4evHNCHr/LQh6/H0YevndKHr3PTh69J1IevHtWHryHah6+i3IeveN2Hr03eh6+Pe+2wZ3ztsD997bAXfu2w737tsMh/7bCggO2weIHtsFCC7bAog+2wAYTtsNmE7bCxhe2wiYbtsPaZ7bDOmu2wp5vtsH+c7bBXne2wL57tsAef7bDgn+2wuKDtsJCh7bBoou2wQaPtsBmk7bDxpO2wyaXtsKGm7bB6p+2wUqjtsCqp7bACqu2w2qrtsLOr7bCLrO2wY63tsDuu7bAUr+2w7K/tsMSw7bCcse2wdLLtsE2z7bAltO2w/bTtsNW17bCttu2whrftsF647bA2ue2wDrrtsOe67bC/u+2wl7ztsG+97bBHvu2wIL/tsPi/7bDQwO2wqMHtsIDC7bBZw+2wMcTtsAnF7bDhxe2wusbtsJLH7bBqyO2wQsntsBrK7bDzyu2wy8vtsKPM7bB7ze2wU87tsCzP7bAE0O2w3NDtsLTR7bCN0u2wZdPtsD3U7bAV1e2wh93tsGDe7bDo4O2wMHxRspt/UbJ2gFGyUYFRsiuCUbIGg1Gy4YNRsryEUbKXhVGycoZRskyHUbKOkVGyGppRsvWaUbLQm1Gyq5xRsoWdUbJgnlGyO59RshagUbLxoFGyy6FRsqaiUbKBo1GyXKRRsjelUbIRplGy7KZRssenUbKiqFGyfalRsleqUbIyq1GyDaxRsuisUbLDrVGyna5RsnivUbJTsFGyLrFRsgmyUbLkslGyvrNRspm0UbJ0tVGyT7ZRsiq3UbIEuFGy37hRsrq5UbKVulGycLtRskq8UbIlvVGyAL5Rstu+UbK2v1GykMBRsmvBUbJGwlGyIcNRsvzDUbLXxFGyscVRsozGUbJnx1GyQshRsh3JUbL3yVGy0spRsq3LUbKIzFGyY81Rsj3OUbIYz1Gy889Rss7QUbKp0VGyg9JRsl7TUbI51FGyNdpRshDbUbLq21Gye95RslbfUbIw4FGyC+FRsubhUbLB4lGynONRsvl7tbMqgbWzCIK1s+WCtbPDg7WzoIS1s36FtbNbhrWzOYe1sxGVtbOql7WzQpq1syCbtbP+m7Wz25y1s7mdtbOWnrWzdJ+1s1GgtbMvobWzDKK1s+qitbPHo7WzpaS1s4KltbNgprWzPae1sxuotbP4qLWz1qm1s7SqtbORq7Wzb6y1s0yttbMqrrWzB6+1s+WvtbPCsLWzoLG1s32ytbNbs7WzOLS1sxa1tbPztbWz0ba1s6+3tbOMuLWzarm1s0e6tbMlu7WzAry1s+C8tbO9vbWzm761s3i/tbNWwLWzM8G1sxHCtbPuwrWzzMO1s6nEtbOHxbWzZca1s0LHtbMgyLWz/ci1s9vJtbO4yrWzlsu1s3PMtbNRzbWzLs61swzPtbPpz7Wzx9C1s6TRtbOC0rWzYNO1sz3UtbMb1bWzTNq1synbtbM44bWzFuK1s/PitbPR47WzAXobteF6G7XCexu1onwbtYN9G7Vjfhu1yIkbtaiKG7Xrjxu1TZQbtS2VG7UOlhu17pYbtc6XG7WvmBu1j5kbtW+aG7VQmxu1MJwbtRGdG7XxnRu10Z4btbKfG7WSoBu1c6EbtVOiG7Uzoxu1taYbtZWnG7V2qBu1VqkbtTaqG7UXqxu196sbtdisG7W4rRu1mK4btXmvG7VZsBu1OrEbtRqyG7X6shu127Mbtbu0G7WctRu1fLYbtVy3G7U9uBu1Hbkbtf25G7Xeuhu1vrsbtZ+8G7V/vRu1X74btUC/G7UgwBu1AcEbteHBG7XBwhu1osMbtYLEG7VjxRu1Q8YbtSPHG7UEyBu15MgbtcTJG7Wlyhu1hcsbtWbMG7VGzRu1Js4btQfPG7Xnzxu1yNAbtajRG7WI0hu1adMbtUnUG7UK1hu16tYbtWzaG7VM2xu1b+EbtTDjG7UQ5Bu1xHl/tqd6f7aLe3+2bnx/tlF9f7Y1fn+2GH9/toiLf7bckH+2hpN/tmqUf7ZNlX+2MJZ/thSXf7b3l3+225h/tr6Zf7ahmn+2hZt/tmicf7ZLnX+2L55/thKff7b2n3+22aB/tryhf7agon+2Ead/tvSnf7bYqH+2u6l/tp6qf7aCq3+2Zax/tkitf7Ysrn+2D69/tvOvf7bWsH+2ubF/tp2yf7aAs3+2ZLR/tke1f7Yqtn+2Drd/tvG3f7bVuH+2uLl/tpu6f7Z/u3+2Yrx/tkW9f7Ypvn+2DL9/tvC/f7bTwH+2tsF/tprCf7Z9w3+2YcR/tkTFf7Ynxn+2C8d/tu7Hf7bSyH+2tcl/tpjKf7Z8y3+2X8x/tkPNf7Ymzn+2Cc9/tu3Pf7bQ0H+2s9F/tpfSf7Z603+2z9h/trLZf7aV2n+2d+N/toZ55bdteuW3U3vltzp85bcgfeW3B37lt+1+5bcihuW3iYvltyOP5bcKkOW3vZLlt6ST5beKlOW3cZXlt1eW5bc+l+W3JZjltwuZ5bfymeW32Jrlt7+b5belnOW3jJ3lt3Ke5bdZn+W3P6Dltyah5bcMouW386Llt42m5bd0p+W3Wqjlt0Gp5bcnquW3Dqvlt/Sr5bfbrOW3wa3lt6iu5bePr+W3dbDlt1yx5bdCsuW3KbPltw+05bf2tOW33LXlt8O25bept+W3kLjlt3a55bdduuW3RLvltyq85bcRveW3973lt96+5bfEv+W3q8Dlt5HB5bd4wuW3XsPlt0XE5bcrxeW3Esblt/nG5bffx+W3xsjlt6zJ5beTyuW3ecvlt2DM5bdGzeW3Lc7ltxPP5bf6z+W34NDlt8fR5beu0uW3lNPlt3vU5bfi2eW3yuPlt7Dk5bcyekm5HHtJuQV8SbnvfEm52X1JucN+Sbmtf0m5EoZJuaOKSbmNi0m5So5JuTSPSbnFk0m5r5RJuZmVSbmDlkm5bZdJuVeYSblAmUm5KppJuRSbSbn+m0m56JxJudKdSbm8nkm5pZ9JuY+gSbl5oUm5Y6JJuU2jSbkKpkm59KZJud6nSbnIqEm5sqlJuZyqSbmFq0m5b6xJuVmtSblDrkm5La9JuRewSbkBsUm56rFJudSySbm+s0m5qLRJuZK1Sbl8tkm5ZbdJuU+4Sbk5uUm5I7pJuQ27Sbn3u0m54bxJucq9Sbm0vkm5nr9JuYjASblywUm5XMJJuUXDSbkvxEm5GcVJuQPGSbntxkm518dJucHISbmqyUm5lMpJuX7LSblozEm5Us1JuTzOSbklz0m5D9BJufnQSbnj0Um5zdJJubfTSbmh1Em5itVJuV7XSblI2Em5MtlJuRzaSbkF20m5KORJufZ5rbrjeq260Xutur58rbqrfa26mX6tuoZ/rbpzgK26uYmtuqaKrbqTi626W46tukiPrbo2kK26I5GtuhCSrbr+kq2665OturOWrbqgl626jpitunuZrboenq26C5+tuvifrbrmoK2606GtusCirbpjp626UKituj2prborqq26GKutugWsrbrzrK264K2tus2urbq7r626qLCtupWxrbqDsq26cLOtul20rbpLta26OLatuiW3rboTuK26ALmtuu25rbrbuq26yLuturW8rbqjva26kL6tun2/rbprwK26WMGtukXCrbozw626IMStug3Frbr6xa266MatutXHrbrCyK26sMmtup3KrbqKy626eMytumXNrbpSzq26QM+tui3Qrboa0a26CNKtuvXSrbri06260NStur3Vrbqq1q26mNetuoXYrbpy2a26YNqtuk3brbo63K26q3oTvJx7E7yNfBO8fn0TvG9+E7xgfxO8UYATvEKBE7wzghO8yYgTvLqJE7x+jRO8b44TvGCPE7xRkBO8QpETvDOSE7wkkxO8cJ4TvGGfE7xSoBO8Q6ETvDSiE7z4pRO86aYTvNmnE7zKqBO8u6kTvKyqE7ydqxO8jqwTvH+tE7xwrhO8Ya8TvFKwE7xDsRO8NLITvCWzE7wWtBO8B7UTvPi1E7zpthO82rcTvMu4E7y8uRO8rboTvJ67E7yPvBO8gL0TvHG+E7xivxO8U8ATvETBE7w1whO8JsMTvBfEE7wIxRO8+cUTvOrGE7zbxxO8zMgTvL3JE7ytyhO8nssTvI/ME7yAzRO8cc4TvGLPE7xT0BO8RNETvDXSE7wm0xO8F9QTvAjVE7z51RO86tYTvNvXE7zM2BO8vdkTvK7aE7yf2xO8kNwTvHJ6d71me3e9W3x3vVB9d71Ffne9On93vS6Ad70jgXe9GIJ3vQKEd73Vh3e9yoh3vb+Jd72djHe9ko13vYeOd717j3e9cJB3vWWRd71akne9T5N3vd+cd73UnXe9yJ53vb2fd72yoHe9p6F3vYWkd716pXe9b6Z3vWSnd71ZqHe9Tal3vUKqd703q3e9LKx3vSGtd70Vrne9Cq93vf+vd730sHe96bF3vd2yd73Ss3e9x7R3vby1d72xtne9prd3vZq4d72PuXe9hLp3vXm7d71uvHe9Yr13vVe+d71Mv3e9QcB3vTbBd70qwne9H8N3vRTEd70JxXe9/sV3vfLGd73nx3e93Mh3vdHJd73Gyne9u8t3va/Md72kzXe9mc53vY7Pd72D0He9d9F3vWzSd71h03e9VtR3vUvVd70/1ne9NNd3vSnYd70e2Xe9E9p3vQjbd73823e98dx3vebdd73b3ne9mOR3vYzld72B5ne9dud3vRR/3b4NgN2+BoHdvv+B3b73gt2+8IPdvumE3b7ihd2+24bdvtSH3b7MiN2+t4vdvrCM3b6pjd2+oo7dvpqP3b6TkN2+jJHdvoWS3b5+k92+PZzdvjad3b4vnt2+KJ/dviGg3b4aod2+/aTdvval3b7vpt2+6KfdvuCo3b7Zqd2+0qrdvsur3b7ErN2+va3dvrau3b6ur92+p7DdvqCx3b6Zst2+krPdvou03b6Dtd2+fLbdvnW33b5uuN2+Z7ndvmC63b5Zu92+Ubzdvkq93b5Dvt2+PL/dvjXA3b4uwd2+JsLdvh/D3b4YxN2+EcXdvgrG3b4Dx92+/MfdvvTI3b7tyd2+5srdvt/L3b7YzN2+0c3dvsnO3b7Cz92+u9DdvrTR3b6t0t2+ptPdvp/U3b6X1d2+kNbdvonX3b6C2N2+e9ndvnTa3b5s292+Zdzdvl7d3b5X3t2+UN/dvkng3b4l5d2+Hubdvux/QcDpgEHA5oFBwOOCQcDgg0HA3YRBwNqFQcDXhkHA1YdBwM+JQcDMikHAyYtBwMaMQcDDjUHAwI5BwL2PQcC6kEHAt5FBwLWSQcCyk0HAr5RBwKaXQcCjmEHAoJlBwJ2aQcCam0HAl5xBwJWdQcCSnkHAj59BwIygQcCJoUHAgKRBwH2lQcB6pkHAd6dBwHWoQcByqUHAb6pBwGyrQcBprEHAZq1BwGOuQcBgr0HAXbBBwFqxQcBYskHAVbNBwFK0QcBPtUHATLZBwEm3QcBGuEHAQ7lBwEC6QcA9u0HAOrxBwDi9QcA1vkHAMr9BwC/AQcAswUHAKcJBwCbDQcAjxEHAIMVBwB3GQcAax0HAGMhBwBXJQcASykHAD8tBwAzMQcAJzUHABs5BwAPPQcAA0EHA/dBBwPrRQcD40kHA9dNBwPLUQcDv1UHA7NZBwOnXQcDm2EHA49lBwODaQcDd20HA29xBwNjdQcDV3kHA0t9BwM/gQcDD5EHAy3+lwc2ApcHOgaXB0IKlwdGDpcHThKXB1IWlwdaGpcHYh6XB2YilwduJpcHciqXB3oulwd+MpcHhjaXB446lweSPpcHmkKXB55GlwemSpcHqk6XB7JSlwfGXpcH3m6XB+JylwfqdpcH8nqXB/Z+lwf+gpcEAoqXBB6alwQinpcEKqKXBC6mlwQ2qpcEOq6XBEKylwRGtpcETrqXBFa+lwRawpcEYsaXBGbKlwRuzpcEctKXBHrWlwSC2pcEht6XBI7ilwSS5pcEmuqXBJ7ulwSm8pcEqvaXBLL6lwS6/pcEvwKXBMcGlwTLCpcE0w6XBNcSlwTfFpcE5xqXBOselwTzIpcE9yaXBP8qlwUDLpcFCzKXBRM2lwUXOpcFHz6XBSNClwUrRpcFL0qXBTdOlwU7UpcFQ1aXBUtalwVPXpcFV2KXBVtmlwVjapcFZ26XBW9ylwV3dpcFe3qXBYN+lwWHgpcFj4aXBpX4Lw6t/C8OxgAvDt4ELw76CC8PEgwvDyoQLw9CFC8PXhgvD3YcLw+OIC8PqiQvD8IoLw/aLC8P8jAvDA44LwwmPC8MPkAvDFpELwxySC8MikwvDKJQLwy+VC8M1lgvDO5cLw0GYC8NImQvDTpoLw1ucC8NhnQvDZ54Lw22fC8N0oAvDeqELw4CiC8OGowvDjaQLw5OlC8OZpgvDoKcLw6aoC8OsqQvDsqoLw7mrC8O/rAvDxa0Lw8uuC8PSrwvD2LALw96xC8PlsgvD67MLw/G0C8P3tQvD/rYLwwS4C8MKuQvDELoLwxe7C8MdvAvDI70Lwyq+C8MwvwvDNsALwzzBC8NDwgvDScMLw0/EC8NVxQvDXMYLw2LHC8NoyAvDb8kLw3XKC8N7ywvDgcwLw4jNC8OOzgvDlM8Lw5rQC8Oh0QvDp9ILw63TC8O01AvDutULw8DWC8PG1wvDzdgLw9PZC8PZ2gvD39sLw+bcC8Ps3QvD8t4Lw/nfC8P/4AvDBeILwxjlC8N1fW/EgH5vxIt/b8SWgG/EoYFvxK2Cb8S4g2/Ew4RvxM6Fb8Tahm/E5YdvxPCIb8T7iW/EB4tvxBKMb8QdjW/EKI5vxDSPb8Q/kG/ESpFvxFWSb8Rhk2/EbJRvxHeVb8SClm/EjZdvxJmYb8SkmW/Er5pvxLqbb8TGnG/E0Z1vxNyeb8Tnn2/E86BvxP6hb8QJo2/EFKRvxCClb8Qrpm/ENqdvxEGob8RNqW/EWKpvxGOrb8RurG/Eea1vxIWub8SQr2/Em7BvxKaxb8Sysm/EvbNvxMi0b8TTtW/E37ZvxOq3b8T1uG/EALpvxAy7b8QXvG/EIr1vxC2+b8Q5v2/ERMBvxE/Bb8Rawm/EZcNvxHHEb8R8xW/Eh8ZvxJLHb8SeyG/EqclvxLTKb8S/y2/Ey8xvxNbNb8Thzm/E7M9vxPjQb8QD0m/EDtNvxBnUb8Ql1W/EMNZvxDvXb8RG2G/EUdlvxF3ab8Ro22/Ec9xvxH7db8SK3m/Eld9vxKDgb8Sr4W/Et+JvxGx/1cV8gNXFjIHVxZ2C1cWtg9XFvoTVxc6F1cXfhtXF74fVxQCJ1cUQitXFIYvVxTGM1cVCjdXFUo7VxWOP1cVzkNXFhJHVxZSS1cWlk9XFtZTVxcaV1cXWltXF5pfVxfeY1cUHmtXFGJvVxSic1cU5ndXFSZ7VxVqf1cVqoNXFe6HVxYui1cWco9XFrKTVxb2l1cXNptXF3qfVxe6o1cX/qdXFD6vVxR+s1cUwrdXFQK7VxVGv1cVhsNXFcrHVxYKy1cWTs9XFo7TVxbS11cXEttXF1bfVxeW41cX2udXFBrvVxRe81cUnvdXFOL7VxUi/1cVZwNXFacHVxXnC1cWKw9XFmsTVxavF1cW7xtXFzMfVxdzI1cXtydXF/crVxQ7M1cUezdXFL87VxT/P1cVQ0NXFYNHVxXHS1cWB09XFktTVxaLV1cWz1tXFw9fVxdPY1cXk2dXF9NrVxQXc1cUV3dXFJt7VxTbf1cVH4NXFV+HVxWji1cV449XFmeXVxarm1cUKfDnHeIE5x46COcekgznHuoQ5x9CFOcfmhjnH/Ic5xxKJOccoijnHPos5x1SMOcdqjTnHgI45x5aPOceskDnHwpE5x9iSOcfukznHBJU5xxqWOccwlznHRpg5x1yZOcdymjnHiJs5x56cOce0nTnHy545x+GfOcf3oDnHDaI5xyOjOcc5pDnHT6U5x2WmOcd7pznHkag5x6epOce9qjnH06s5x+msOcf/rTnHFa85xyuwOcdBsTnHV7I5x22zOceDtDnHmbU5x6+2OcfFtznH27g5x/G5OccHuznHHbw5xzO9OcdJvjnHX785x3XAOceLwTnHocI5x7fDOcfNxDnH48U5x/nGOccPyDnHJck5xzvKOcdRyznHZ8w5x33NOceTzjnHqc85x7/QOcfV0TnH69I5xwHUOccX1TnHLdY5x0PXOcdZ2DnHb9k5x4XaOceb2znHsdw5x8fdOcfd3jnH8985xwnhOccf4jnHNeM5x2HlOcf2fJ3IEn6dyC1/nchJgJ3IgYKdyJ2Dnci5hJ3I1YWdyPCGncgMiJ3IKImdyESKnchgi53IfIydyJeNncizjp3Iz4+dyOuQncgHkp3II5OdyD+UnchalZ3IdpadyJKXnciumJ3IypmdyOaancgCnJ3IHZ2dyDmenchVn53IcaCdyI2hncipop3IxKOdyOCkncj8pZ3IGKedyDSonchQqZ3IbKqdyIerncijrJ3Iv62dyNuuncj3r53IE7GdyC+ynchKs53IZrSdyIK1ncietp3IuredyNa4ncjxuZ3IDbudyCm8nchFvZ3IYb6dyH2/nciZwJ3ItMGdyNDCncjsw53ICMWdyCTGnchAx53IW8idyHfJnciTyp3Ir8udyMvMncjnzZ3IA8+dyB7Qncg60Z3IVtKdyHLTnciO1J3IqtWdyMbWncjh153I/didyBnancg1253IUdydyG3dnciI3p3IpN+dyMDgncjc4Z3I+OKdyDDlnchleQPKh3oDyst8A8rtfQPKD38DyjGAA8qXgwPKuYQDytuFA8r9hgPKH4gDykGJA8pjigPKhYsDyqeMA8rJjQPK644Dyg2QA8ovkQPKUZIDynOTA8qVlAPKt5UDytmWA8r7lwPKHZkDykCaA8pimwPKhJwDyqadA8rIngPK6p8DygyhA8ouogPKUKMDynKkA8qUpQPKtqYDytinA8r6qAPKHKoDyj6rA8pgrAPKgq0DyqSuA8rGrwPK6LADygqyA8osswPKTrQDynC1A8qStgPKtLcDyta4A8r4uQPKGrsDyjy8A8pevQPKgL4DyqO/A8rFwAPK58EDygnDA8orxAPKTcUDym/GA8qRxwPKs8gDytXJA8r3ygPKGcwDyjvNA8pdzgPKf88DyqHQA8rD0QPK5dIDygfUA8op1QPKS9YDym3XA8qP2APKsdkDytPaA8r12wPKF90DyjneA8pb3wPKfeADyp/hA8rB4gPK4+MDygblA8pOemfLd3tny8h9Z8vwfmfLGYBny7uEZ8vkhWfLDIdnyzWIZ8tdiWfLhopny6+LZ8vXjGfLAI5nyyiPZ8tRkGfLepFny6KSZ8vLk2fL85RnyxyWZ8tEl2fLbZhny5aZZ8u+mmfL55tnyw+dZ8s4nmfLYJ9ny4mgZ8uyoWfL2qJnywOkZ8srpWfLVKZny3ynZ8ulqGfLzqlny/aqZ8sfrGfLR61ny3CuZ8uYr2fLwbBny+qxZ8sSs2fLO7Rny2O1Z8uMtmfLtbdny924Z8sGumfLLrtny1e8Z8t/vWfLqL5ny9G/Z8v5wGfLIsJny0rDZ8tzxGfLm8Vny8TGZ8vtx2fLFclnyz7KZ8tmy2fLj8xny7fNZ8vgzmfLCdBnyzHRZ8ta0mfLgtNny6vUZ8vT1WfL/NZnyyXYZ8tN2WfLdtpny57bZ8vH3GfL8N1nyxjfZ8tB4GfLaeFny5LiZ8u642fL4+Rny+R4zcwUes3MQ3vNzNJ+zcwfh83MTojNzH6Jzcytis3M3YvNzAyNzcw8js3Ma4/NzJuQzczKkc3M+pLNzCmUzcxZlc3MiJbNzLiXzcznmM3MF5rNzEabzcx2nM3MpZ3NzNWezcwEoM3MNKHNzGOizcyTo83MwqTNzPKlzcwhp83MUajNzICpzcywqs3M36vNzA+tzcw/rs3Mbq/NzJ6wzczNsc3M/bLNzCy0zcxctc3Mi7bNzLu3zczquM3MGrrNzEm7zcx5vM3MqL3NzNi+zcwHwM3MN8HNzGbCzcyWw83MxcTNzPXFzcwkx83MVMjNzIPJzcyzys3M4svNzBLNzcxBzs3Mcc/NzKDQzczQ0c3M/9LNzC/Uzcxe1c3MjtbNzL7Xzczt2M3MHdrNzEzbzcx83M3Mq93NzNvezcwK4M3MmePNzA97Mc59fTHOtH4xzmuIMc60jzHO65AxziKSMc5ZkzHOkJQxzsaVMc79ljHONJgxzmuZMc6imjHO2ZsxzhCdMc5HnjHOfZ8xzrSgMc7roTHOIqMxzlmkMc6QpTHOx6Yxzv6nMc40qTHOa6oxzqKrMc7ZrDHOEK4xzkevMc5+sDHOtbExzuuyMc4itDHOWbUxzpC2Mc7HtzHO/rgxzjW6Mc5suzHOorwxztm9Mc4QvzHOR8Axzn7BMc61wjHO7MMxziPFMc5ZxjHOkMcxzsfIMc7+yTHONcsxzmzMMc6jzTHO2s4xzhHQMc5H0THOftIxzrXTMc7s1DHOI9YxzlrXMc6R2DHOyNkxzv7aMc413DHObN0xzqPeMc7a3zHOGHyVz1d9lc8OhpXPi4iVz8qJlc8DkJXPQpGVz4GSlc+/k5XP/pSVzz2Wlc98l5XPupiVz/mZlc84m5XPdpyVz7Wdlc/0npXPMqCVz3Ghlc+wopXP76OVzy2llc9sppXPq6eVz+molc8oqpXPZ6uVz6aslc/krZXPI6+Vz2Kwlc+gsZXP37KVzx60lc9ctZXPm7aVz9q3lc8ZuZXPV7qVz5a7lc/VvJXPE76Vz1K/lc+RwJXPz8GVzw7Dlc9NxJXPjMWVz8rGlc8JyJXPSMmVz4bKlc/Fy5XPBM2Vz0LOlc+Bz5XPwNCVz//Rlc8905XPfNSVz7vVlc/51pXPONiVz3fZlc+22pXP9NuVzzPdlc9y3pXPsN+Vz+/glc/pe/vQMH370CGG+9D3ifvQPov70FqQ+9ChkfvQ6JL70C+U+9B2lfvQvZb70ASY+9BLmfvQkpr70Nmb+9AgnfvQZ5770K6f+9D1oPvQPKL70IOj+9DKpPvQEab70Fin+9CfqPvQ5qn70C2r+9B0rPvQu6370AKv+9BJsPvQkLH70Ney+9AftPvQZrX70K22+9D0t/vQO7n70IK6+9DJu/vQEL370Fe++9Cev/vQ5cD70CzC+9Bzw/vQusT70AHG+9BIx/vQj8j70NbJ+9Ady/vQZMz70KvN+9DyzvvQOdD70IDR+9DH0vvQDtT70FXV+9Cc1vvQ49f70CrZ+9Bx2vvQuNv70ADd+9BH3vvQjt/70NXg+9Ac4vvQCX1f0tiIX9Ioil/SeItf0geSX9JXk1/Sp5Rf0veVX9JHl1/Sl5hf0ueZX9I3m1/Sh5xf0tedX9Inn1/SdqBf0sahX9IWo1/SZqRf0ralX9IGp1/SVqhf0qapX9L2ql/SRqxf0pWtX9Llrl/SNbBf0oWxX9LVsl/SJbRf0nW1X9LFtl/SFbhf0mW5X9K1ul/SBLxf0lS9X9Kkvl/S9L9f0kTBX9KUwl/S5MNf0jTFX9KExl/S1Mdf0iTJX9Jzyl/Sw8tf0hPNX9Jjzl/Ss89f0gPRX9JT0l/So9Nf0vPUX9JD1l/Sktdf0uLYX9Iy2l/Sgttf0tLcX9Ii3l/Sct9f0sLgX9IS4l/SYuNf0vmExdNThsXTBYnF01+KxdO4i8XTxI/F0x6RxdN3ksXT0JPF0yqVxdODlsXT3ZfF0zaZxdOPmsXT6ZvF00KdxdObnsXT9Z/F006hxdOoosXTAaTF01qlxdO0psXTDajF02apxdPAqsXTGazF03OtxdPMrsXTJbDF03+xxdPYssXTMrTF04u1xdPktsXTPrjF05e5xdPwusXTSrzF06O9xdP9vsXTVsDF06/BxdMJw8XTYsTF07vFxdMVx8XTbsjF08jJxdMhy8XTeszF09TNxdMtz8XTh9DF0+DRxdM508XTk9TF0+zVxdNF18XTn9jF0/jZxdNS28XTq9zF0wTexdNe38XTt+DF0xDixdNq48XTw+TF0w2FKdVxhinV1Icp1TiJKdWbiinV/4sp1WKNKdW3lSnVG5cp1X6YKdXimSnVRZsp1amcKdUMninVcJ8p1dOgKdU3oinVmqMp1f6kKdVhpinVxacp1SipKdWMqinV76sp1VOtKdW2rinVGrAp1X2xKdXhsinVRLQp1ai1KdULtynVb7gp1dK5KdU2uynVmrwp1f29KdVhvynVxMAp1SjCKdWLwynV78Qp1VLGKdW2xynVGckp1X3KKdXgyynVRM0p1afOKdUL0CnVbtEp1dLSKdU11CnVmdUp1fzWKdVg2CnVw9kp1SfbKdWK3CnV7t0p1VHfKdW14CnVGOIp1XzjKdXf5CnVQ+Yp1abnKdUK6SnVbeop1baDjdYkhY3WkoaN1gGIjdZviY3W3oqN1peQjdYFko3WdJON1uKUjdZQlo3Wv5eN1i2Zjdacmo3WCpyN1nidjdbnno3WVaCN1sOhjdYyo43WoKSN1g6mjdZ9p43W66iN1lqqjdbIq43WNq2N1qWujdYTsI3WgbGN1vCyjdZetI3WzbWN1ju3jdapuI3WGLqN1oa7jdb0vI3WY76N1tG/jdY/wY3WrsKN1hzEjdaLxY3W+caN1mfIjdbWyY3WRMuN1rLMjdYhzo3Wj8+N1v7QjdZs0o3W2tON1knVjda31o3WJdiN1pTZjdYC243WcNyN1t/djdZN343WvOCN1irijdaY443WB+WN1nXmjdbj543WUumN1sWD89c/hfPXuYbz1zOI89etifPXJ4vz15WP89cPkfPXiZLz1wOU89d9lfPX95bz13GY89frmfPXZZvz19+c89dZnvPX05/z102h89fHovPXQaTz17ul89c1p/PXr6jz1ymq89ejq/PXHa3z15eu89cRsPPXi7Hz1wWz89d/tPPX+bXz13O389ftuPPXZ7rz1+G789dbvfPX1b7z10/A89fJwfPXQ8Pz173E89c3xvPXscfz1yzJ89emyvPXIMzz15rN89cUz/PXjtDz1wjS89eC0/PX/NTz13bW89fw1/PXatnz1+Ta89de3PPX2N3z11Lf89fM4PPXRuLz18Dj89c65fPXtObz1y7o89eo6fPXXYVX2eSGV9lqiFfZ8YlX2XeLV9kLkFfZkZFX2RiTV9mflFfZJZZX2ayXV9kymVfZuZpX2T+cV9nGnVfZTJ9X2dOgV9laolfZ4KNX2WelV9ntplfZdKhX2fqpV9mBq1fZB61X2Y6uV9kVsFfZm7FX2SKzV9motFfZL7ZX2bW3V9k8uVfZwrpX2Um8V9nQvVfZVr9X2d3AV9ljwlfZ6sNX2XDFV9n3xlfZfchX2QTKV9mLy1fZEc1X2ZjOV9ke0FfZpdFX2SvTV9my1FfZONZX2b/XV9lG2VfZzNpX2VPcV9nZ3VfZYN9X2ebgV9lt4lfZ8+NX2XrlV9kB51fZh+hX2Q7qV9mPcr3aFIe92qiIvdo8ir3a0Iu92mSNvdqMkL3aIJK92rSTvdpIlb3a3Ja92nCYvdoEmr3amZu92i2dvdrBnr3aVaC92umhvdp9o73aEaW92qWmvdo5qL3azam92mGrvdr1rL3aia692h2wvdqysb3aRrO92tq0vdputr3aAri92pa5vdoqu73avry92lK+vdrmv73aesG92g7DvdqixL3aN8a92svHvdpfyb3a88q92ofMvdobzr3ar8+92kPRvdrX0r3aa9S92v/VvdqT173aJ9m92rvavdpQ3L3a5N292njfvdoM4b3aoOK92jTkvdrI5b3aXOe92vDovdqE6r3a";var Ii=(i,e,t=1)=>new N(Math.cos(e*mt)*Math.sin(i*mt)*t,Math.sin(e*mt)*t,Math.cos(e*mt)*Math.cos(i*mt)*t),ls=[69.67,23.25];function Iu(i){let e=new Jt,t=new yt(26,1,.1,50),n=new bt;e.add(n);let s={value:0},r={value:0},a={value:1},o={value:-1},c=new De(Gn(),new ze({depthTest:!1,depthWrite:!1,uniforms:{uA:{value:1},uC:{value:new N(.5,.5,1)},uT:s},vertexShader:"varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`varying vec2 q; uniform float uA, uT; uniform vec3 uC; float h(vec2 p){ vec3 a = fract(vec3(p.xyx)*.1031); a += dot(a, a.yzx+33.33); return fract((a.x+a.y)*a.z); }
    void main(){ vec2 p = (q - uC.xy) * vec2(uA, 1.); float d = length(p); vec3 c = mix(vec3(.027, .118, .165), vec3(.016, .066, .102), smoothstep(.2, 2.2, d));
      c += vec3(.10, .42, .44) * exp(-max(d - uC.z, 0.) * 4.2) * .34; vec2 g = q * vec2(uA, 1.) * 70., i = floor(g); float r = h(i); float s = smoothstep(.10, 0., length(fract(g) - .5)) * step(.985, r); c += vec3(.7, .85, .9) * s * (.35 + .35 * sin(uT * (1. + r * 40.) + r * 900.));
      gl_FragColor = vec4(c + (h(gl_FragCoord.xy) - .5) / 255., 1.); }`}));c.frustumCulled=!1,c.renderOrder=-5,e.add(c),n.add(new De(new Os(.995,96,64),new ze({vertexShader:"varying vec3 n, v; void main(){ vec4 w = modelMatrix * vec4(position, 1.); n = normalize(mat3(modelMatrix) * normal); v = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`varying vec3 n, v; void main(){ float f = 1. - max(dot(normalize(n), normalize(v)), 0.); float l = max(dot(normalize(n), normalize(vec3(-.5, .55, .7))), 0.);
      vec3 c = mix(vec3(.030, .130, .175), vec3(.050, .235, .280), l) + vec3(.16, .56, .55) * pow(f, 3.4) * .8; gl_FragColor = vec4(c, 1.); }`})));let l=Uint8Array.from(atob(Pu),I=>I.charCodeAt(0)),h=new Uint16Array(l.buffer),p=h.length/2,u=new Float32Array(p*3),f=new Float32Array(p*2);for(let I=0;I<p;I++){let F=h[I*2]/65535*360-180,V=h[I*2+1]&1,W=(h[I*2+1]>>1)/32767*180-90,O=Ii(F,W);O.toArray(u,I*3),f[I*2]=V?.0054:.008,f[I*2+1]=O.distanceTo(Ii(...ls))}let v=new ut;v.setAttribute("position",new Qe(u,3)),v.setAttribute("aI",new Qe(f,2));let b=new Mn(v,new ze({transparent:!0,depthWrite:!1,uniforms:{uT:s,uShow:r,uPx:a},vertexShader:`attribute vec2 aI; uniform float uShow, uPx, uT; varying float vA, vW; void main(){ vec4 w = modelMatrix * vec4(position, 1.); vec3 v = normalize(cameraPosition - w.xyz); float f = dot(normalize(w.xyz), v);
      float s = smoothstep(0., .25, uShow * 2.6 - aI.y); vA = s * smoothstep(.02, .34, f); float wave = fract(uT * .11) * 2.4; vW = exp(-pow((aI.y - wave) * 9., 2.)) * smoothstep(1.7, .2, wave); vec4 mv = viewMatrix * w; gl_Position = projectionMatrix * mv; gl_PointSize = max(1.4, aI.x * (1. + .5 * vW) * uPx * projectionMatrix[1][1] * 2. / -mv.z); }`,fragmentShader:"varying float vA, vW; void main(){ float r = length(gl_PointCoord - .5) * 2.; float a = smoothstep(1., .72, r) * vA; if (a < .01) discard; gl_FragColor = vec4(mix(vec3(.45, .74, .72), vec3(1., .86, .50), vW * .85), a * (.62 + .38 * vW)); }"}));b.frustumCulled=!1,n.add(b);let g=72,m=Ii(...ls),x=[],T=i.length;i.forEach((I,F)=>{let V=Ii(I.lon,I.lat),W=m.angleTo(V),O=ie=>{let C=ie/g,X=Math.sin(W)||1e-5;return m.clone().multiplyScalar(Math.sin((1-C)*W)/X).addScaledVector(V,Math.sin(C*W)/X).multiplyScalar(1.002+Math.sin(C*Math.PI)*W*.2)},L=[],G=[],k=[];for(let ie=0;ie<=g;ie++){let C=O(ie),X=O(Math.min(g,ie+1)).sub(O(Math.max(0,ie-1))).normalize(),J=X.cross(C).normalize();for(let te of[-1,1])L.push(C.x,C.y,C.z),G.push(J.x*te,J.y*te,J.z*te,ie/g);if(ie<g){let te=ie*2;k.push(te,te+1,te+2,te+1,te+3,te+2)}}let Y=new ut;Y.setAttribute("position",new Qe(new Float32Array(L),3)),Y.setAttribute("aS",new Qe(new Float32Array(G),4)),Y.setIndex(k);let se={uT:s,uShow:r,uK:{value:F/T},uOn:{value:0},uW:{value:I.sea?.004:.0024},uSea:{value:I.sea?1:0}},j=new De(Y,new ze({side:2,transparent:!0,depthWrite:!1,uniforms:se,vertexShader:"attribute vec4 aS; uniform float uW, uOn; varying float t, e; void main(){ t = aS.w; e = sign(aS.x + aS.y * 1.3 + aS.z * 1.7); gl_Position = projectionMatrix * modelViewMatrix * vec4(position + aS.xyz * uW * (1. + uOn * .9), 1.); }",fragmentShader:`uniform float uT, uShow, uK, uOn, uSea; varying float t; void main(){ float head = clamp(uShow * 2.4 - .8 - uK * .6, 0., 1.); if (t > head) discard; float run = fract(uT * (.16 + .05 * uSea) + uK * 5.3); float d = run - t; float glow = d > 0. ? exp(-d * 9.) : 0.;
        vec3 c = mix(vec3(.36, .78, .66), vec3(.95, .76, .32), uSea); gl_FragColor = vec4(mix(c, vec3(1., .96, .82), glow * .8), .34 + .30 * uOn + glow * .85); }`}));j.frustumCulled=!1,n.add(j),x.push(se)});let w=[{lon:ls[0],lat:ls[1],home:1},...i],A=[],M=[];w.forEach((I,F)=>{let V=Ii(I.lon,I.lat,1.004);A.push(V.x,V.y,V.z),M.push(I.home?1:I.sea?.62:.42,F-1)});let d=new ut;d.setAttribute("position",new Qe(new Float32Array(A),3)),d.setAttribute("aI",new Qe(new Float32Array(M),2));let _=new Mn(d,new ze({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{uT:s,uShow:r,uPx:a,uHot:o},vertexShader:"attribute vec2 aI; uniform float uPx, uShow, uHot; varying float vA, vI, vH; void main(){ vec4 w = modelMatrix * vec4(position, 1.); float f = dot(normalize(w.xyz), normalize(cameraPosition - w.xyz)); vI = aI.x; vH = aI.y < -.5 ? 1. : 1. - step(.5, abs(uHot - aI.y)); vA = smoothstep(.05, .25, f) * smoothstep(.45, .8, uShow); vec4 mv = viewMatrix * w; gl_Position = projectionMatrix * mv; gl_PointSize = (.052 * aI.x + .012 * vH) * 2.4 * uPx * projectionMatrix[1][1] / -mv.z; }",fragmentShader:"varying float vA, vI, vH; uniform float uT; void main(){ float r = length(gl_PointCoord - .5) * 2.; float core = smoothstep(.34, .28, r), t = fract(uT * .45 + vI); float ring = smoothstep(.05, 0., abs(r - .34 - t * .6)) * (1. - t) * step(.9, vI + vH); vec3 c = vI > .9 ? vec3(1., .80, .30) : vI > .5 ? vec3(1., .88, .60) : vec3(.62, .93, .82); gl_FragColor = vec4(c, (core + ring * .8) * vA); }"}));_.frustumCulled=!1,_.renderOrder=4,n.add(_);let P={lon:58,lat:14,vlon:0,drag:!1},E={lon:58,lat:14,dist:3.1,sx:0,sy:0,show:0},U=new N;return{scene:e,cam:t,want:E,st:P,hot:o,places:i,turn(I,F){E.lon-=I*.16,E.lat=At(E.lat+F*.12,-28,48),P.vlon=-I*.16},update(I,F,V,W,O){s.value=O?6:I,r.value=Mt(r.value,E.show,1.7,F),O&&(r.value=E.show),P.drag||(E.lon+=P.vlon*F*22,P.vlon*=Math.exp(-F*3)),P.lon=Mt(P.lon,E.lon,7,F),P.lat=Mt(P.lat,E.lat,7,F);let L=O?0:Math.sin(I*.16)*2.2,G=Ii(P.lon+L,P.lat);t.aspect=V/W;let k=E.dist*(1+(1-hn.out(r.value))*.35);t.position.copy(G).multiplyScalar(k),t.up.set(0,1,0),t.lookAt(0,0,0),t.updateProjectionMatrix(),t.projectionMatrix.elements[8]=-E.sx,t.projectionMatrix.elements[9]=-E.sy,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.updateMatrixWorld(),c.material.uniforms.uA.value=V/W;let Y=Math.tan(t.fov*mt/2);c.material.uniforms.uC.value.set(E.sx,E.sy,1/Math.sqrt(k*k-1)/Y),a.value=W/2*(n.userData.dpr||1),x.forEach((se,j)=>{se.uOn.value=Mt(se.uOn.value,o.value===j?1:0,9,F)})},set dpr(I){n.userData.dpr=I},spot(I,F,V,W={}){let O=I<0?{lon:ls[0],lat:ls[1]}:i[I];U.copy(Ii(O.lon,O.lat));let L=U.dot(t.position.clone().sub(U).normalize());return U.project(t),W.x=(U.x*.5+.5)*F,W.y=(.5-U.y*.5)*V,W.a=Rn(.04,.25,L)*Rn(.75,.98,r.value),W}}}var sl=`float h12(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float h13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
float vn(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(h13(i), h13(i+vec3(1,0,0)), f.x), mix(h13(i+vec3(0,1,0)), h13(i+vec3(1,1,0)), f.x), f.y), mix(mix(h13(i+vec3(0,0,1)), h13(i+vec3(1,0,1)), f.x), mix(h13(i+vec3(0,1,1)), h13(i+vec3(1,1,1)), f.x), f.y), f.z); }`;function Lu(i){let e=new Jt,t=new yt(22,1,.1,120),n=new bt;e.add(n);let s=i.length,r=[],a=0;i.forEach(le=>{a+=le.h,r.push(a)});let o=a,c=1,l=o+1.15,h=14,p=new Float32Array(h).fill(1e3),u=Array.from({length:h},(le,Ie)=>new N(...i[Math.min(Ie,s-1)].color));r.forEach((le,Ie)=>{p[Ie]=le});let f={value:0},v={value:0},b={value:0},g={value:1},m={uT:f,uFill:v,uPour:b,uTop:{value:p},uCol:{value:u},uHot:{value:0}},x=`uniform float uTop[${h}]; uniform vec3 uCol[${h}]; uniform float uFill, uT, uPour, uHot;
  ${sl}
  float edge(int i, vec3 p){ float a = atan(p.x, p.z), s = float(i) * 2.7; return .10 * sin(a + s) + .055 * sin(a * 2. + s * 1.7) + .035 * (vn(vec3(p.xz * 2.4, s)) - .5) * 2.; }
  vec3 sand(vec3 p, out float line){ vec3 c = uCol[0]; line = 1.; int k = 0; for (int i = 0; i < ${s}; i++) { float t = uTop[i] + edge(i, p); float d = p.y - t; if (d > 0.) k = i + 1; line = min(line, smoothstep(.0, .016, abs(d))); }
    k = min(k, ${s-1}); for (int i = 0; i < ${s}; i++) if (i == k) c = uCol[i];
    float g = vn(p * 95.) * .55 + vn(p * 41.) * .3 + vn(p * vec3(6., 26., 6.)) * .35; c *= .72 + .46 * g; float sp = step(.985, h13(floor(p * 130.))); return c + sp * .22; }
  float heap(float r, float a){ return .24 * uPour * (1. - r * r) - .07 * r + .02 * sin(a * 3. + uFill * 4.) * r; }`,T=`vec3 lit(vec3 alb, vec3 n){ float k = max(dot(n, normalize(vec3(-.50, .42, .76))), 0.), r = pow(max(dot(n, normalize(vec3(.95, .15, -.25))), 0.), 1.4), b = n.y * .5 + .5; return alb * (vec3(1.30, 1.17, 1.0) * k * 1.06 + vec3(.36, .52, .55) * r * .60 + mix(vec3(.12, .14, .15), vec3(.23, .27, .29), b)); }
  vec3 tone(vec3 c){ c = max(c, 0.); c = c / (1. + c * .32) * 1.10; return mix(c * 12.92, 1.055 * pow(max(c, vec3(1e-5)), vec3(1./2.4)) - .055, step(.0031308, c)); }`,w=new De(Gn(),new ze({depthTest:!1,depthWrite:!1,uniforms:{uA:{value:1},uX:{value:.3},uT:f,uTint:{value:new N(.1,.3,.3)}},vertexShader:"varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:`varying vec2 q; uniform float uA, uX, uT; uniform vec3 uTint; ${sl} void main(){ vec2 p = vec2((q.x - uX) * uA, q.y); float d = length(p * vec2(1., .62)); vec3 c = mix(vec3(.043, .165, .200), vec3(.022, .080, .110), smoothstep(0., 1.9, d)); c += uTint * exp(-d * d * 2.2) * .30; float beam = smoothstep(.75, 0., abs(p.x + (p.y - 1.) * .42 + .1)) * smoothstep(-1.4, 1., q.y); c += vec3(.26, .36, .34) * beam * .15 * (.8 + .2 * vn(vec3(p * 2., uT * .1))); gl_FragColor = vec4(c + (h12(gl_FragCoord.xy) - .5) / 255., 1.); }`}));w.frustumCulled=!1,w.renderOrder=-9,e.add(w);let A=new Bt(c*.955,c*.955,1,128,1,!0).translate(0,.5,0),M=new De(A,new ze({uniforms:m,vertexShader:`varying vec3 p, n; ${x} void main(){ vec3 q = position; float a = atan(q.x, q.z); q.y *= max(0., uFill + edge(int(floor(uFill)), vec3(q.x, 0., q.z)) * .5 + heap(1., a)); p = q; n = vec3(normalize(position.xz), 0.).xzy; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,fragmentShader:`varying vec3 p, n; ${x} ${T} void main(){ float l; vec3 c = sand(p, l); c *= .55 + .45 * l; vec3 o = lit(c, normalize(n)); o *= smoothstep(-.1, .55, p.y) * .5 + .5; gl_FragColor = vec4(tone(o), 1.); }`})),d=[],_=[],P=26,E=96;for(let le=0;le<=P;le++)for(let Ie=0;Ie<E;Ie++){let Pe=le/P*c*.955,ke=Ie/E*cs;if(d.push(Math.sin(ke)*Pe,0,Math.cos(ke)*Pe),le<P){let Oe=le*E+Ie,at=le*E+(Ie+1)%E;_.push(Oe,Oe+E,at,at,Oe+E,at+E)}}let U=new ut;U.setAttribute("position",new Qe(new Float32Array(d),3)),U.setIndex(_);let I=new De(U,new ze({side:2,uniforms:m,vertexShader:`varying vec3 p; ${x} void main(){ vec3 q = position; float r = length(q.xz) / .955, a = atan(q.x, q.z); q.y = max(.002, uFill + edge(int(floor(uFill)), vec3(q.x, 0., q.z)) * .5 * r + heap(r, a)); p = q; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }`,fragmentShader:`varying vec3 p; ${x} ${T} void main(){ float l; vec3 c = sand(p - vec3(0., .05, 0.), l); vec3 n = normalize(cross(dFdx(p), dFdy(p))); if (n.y < 0.) n = -n; float r = length(p.xz); c *= 1. - .35 * smoothstep(.55, .95, r); gl_FragColor = vec4(tone(lit(c, n)), 1.); }`}));M.frustumCulled=I.frustumCulled=!1,n.add(M,I);let F="varying vec3 n, w; varying float y; void main(){ y = position.y; vec4 q = modelMatrix * vec4(position, 1.); w = q.xyz; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * q; }",V=le=>`varying vec3 n, w; varying float y; uniform float uFill; void main(){ vec3 v = normalize(cameraPosition - w), m = normalize(n) * ${le?"-1.":"1."}; vec3 mh = normalize(vec3(m.x, 0., m.z)), vh = normalize(vec3(v.x, 0., v.z)); float f = pow(1. - abs(dot(mh, vh)), 3.); float ang = atan(dot(cross(vh, mh), vec3(0., 1., 0.)), dot(vh, mh));
    float win = smoothstep(.05, .02, abs(ang + .82) - .055) * .85 + smoothstep(.03, .01, abs(ang + .62) - .012) * .5 + smoothstep(.04, .01, abs(ang - .98) - .035) * .42; float air = smoothstep(uFill - .05, uFill + .1, y);
    float a = ${le?"f * .30 + .02 * air":"f * .62 + win * mix(.20, .42, air) + .018"}; vec3 c = mix(vec3(.62, .90, .92), vec3(1.), win); gl_FragColor = vec4(c, a * smoothstep(${(l+.02).toFixed(2)}, ${(l-.25).toFixed(2)}, y)); }`,W=new Bt(c,c,l+.12,128,1,!0).translate(0,(l+.12)/2-.12,0),O=[1,0].map(le=>{let Ie=new De(W,new ze({uniforms:m,side:le?1:0,transparent:!0,depthWrite:!1,vertexShader:F,fragmentShader:V(le)}));return Ie.renderOrder=le?-2:6,Ie.frustumCulled=!1,n.add(Ie),Ie}),L=new De(new Bt(c*1.03,c*1.05,.16,96).translate(0,-.12,0),new ze({vertexShader:"varying vec3 n; void main(){ n = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`varying vec3 n; ${T} void main(){ gl_FragColor = vec4(tone(lit(vec3(.72, .46, .08), normalize(n)) + vec3(1., .8, .4) * pow(max(dot(normalize(n), normalize(vec3(-.5, .5, .75))), 0.), 24.) * .7), 1.); }`}));n.add(L);let G=new De(new an(14,14).rotateX(-Math.PI/2).translate(0,-.2,0),new ze({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 q; void main(){ q = uv * 2. - 1.; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:"varying vec2 q; void main(){ float d = length(q * 7. - vec2(.9, .3)); float s = exp(-max(length(q * 7.) - 1., 0.) * 2.4); vec3 c = vec3(.18, .46, .46) * exp(-d * .7) * .5; gl_FragColor = vec4(c * (1. - s * .7), exp(-d * .55) * .8 * smoothstep(1., .5, length(q))); }"}));G.renderOrder=-4,n.add(G);let k=1500,Y=Vn(21),se=new Float32Array(k*4);for(let le=0;le<k;le++)se[le*4]=Y(),se[le*4+1]=Y(),se[le*4+2]=Y(),se[le*4+3]=le<k*.72?0:1;let j=new ut;j.setAttribute("position",new Qe(new Float32Array(k*3),3)),j.setAttribute("aS",new Qe(se,4));let ie=new Mn(j,new ze({uniforms:{...m,uPx:g,uTopY:{value:l+1.4},uNow:{value:new N(1,1,1)}},transparent:!0,depthWrite:!1,blending:Tn,vertexShader:`attribute vec4 aS; uniform float uT, uFill, uPour, uPx, uTopY; varying float vA; void main(){ vec3 p; float y0 = uFill + .24 * uPour;
      if (aS.w < .5) { float t = fract(aS.x + uT * (.85 + .1 * aS.y)); float g = aS.z * 6.283, s = (.022 + .050 * t * t) * sqrt(aS.y); p = vec3(cos(g) * s, mix(uTopY, y0, t * t), sin(g) * s); vA = 1.; }
      else { float t = fract(aS.x + uT * (.7 + aS.y * .6)); float g = aS.z * 6.283, q = t * (.12 + .5 * aS.y); p = vec3(cos(g) * q, y0 - .20 * q * q - .02 + sin(t * 3.14) * .10 * aS.y, sin(g) * q); vA = 1. - t; }
      vA *= uPour; vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = max(1.6, (.017 + .016 * aS.y) * uPx * projectionMatrix[1][1] / -mv.z); }`,fragmentShader:`varying float vA; uniform vec3 uNow; ${T} void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(tone(uNow * 1.25), smoothstep(1., .4, d) * vA); }`}));ie.frustumCulled=!1,ie.renderOrder=3,n.add(ie);let C=new De(new Bt(1,1,1,14,1,!0).translate(0,.5,0),new ze({uniforms:ie.material.uniforms,transparent:!0,depthWrite:!1,vertexShader:"uniform float uFill, uPour, uTopY; varying vec3 p; varying float k; void main(){ vec3 q = position; k = q.y; float y0 = uFill + .17 * uPour; q.xz *= mix(.052, .024, k) * uPour; q.y = mix(y0, uTopY, k); p = q; gl_Position = projectionMatrix * modelViewMatrix * vec4(q, 1.); }",fragmentShader:`varying vec3 p; varying float k; uniform float uT, uPour; uniform vec3 uNow; ${sl} ${T} void main(){ float v = p.y * 1.4 + uT * (7. - 2.5 * k); float g = vn(vec3(p.x * 60., v * 3.2, p.z * 60.)) * .6 + vn(vec3(p.x * 160., v * 11., 3.)) * .4; float a = smoothstep(.22, .62, g + .16) * uPour; gl_FragColor = vec4(tone(uNow * (.70 + .62 * g)), a * .92); }`}));C.frustumCulled=!1,C.renderOrder=2,n.add(C);let X=130,J=new Float32Array(X*4);for(let le=0;le<X*4;le++)J[le]=Y();let te=new ut;te.setAttribute("position",new Qe(new Float32Array(X*3),3)),te.setAttribute("aS",new Qe(J,4));let re=new Mn(te,new ze({uniforms:{uT:f,uPx:g,uY:{value:0}},transparent:!0,depthWrite:!1,blending:di,vertexShader:"attribute vec4 aS; uniform float uT, uPx, uY; varying float vA; void main(){ vec3 p = vec3((aS.x - .5) * 9., uY + (fract(aS.y + uT * .012 * (.4 + aS.w)) - .5) * 6., (aS.z - .5) * 6. + 1.); p.x += sin(uT * .2 + aS.w * 20.) * .3; vA = .5 + .5 * sin(uT * .6 + aS.w * 40.); vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; gl_PointSize = max(1.5, (.008 + .02 * aS.w * aS.w) * uPx * projectionMatrix[1][1] / -mv.z); }",fragmentShader:"varying float vA; void main(){ float d = length(gl_PointCoord - .5) * 2.; gl_FragColor = vec4(vec3(.8, .9, .8) * smoothstep(1., 0., d) * vA * .28, 1.); }"}));re.frustumCulled=!1,re.renderOrder=7,n.add(re);let he={t:0,sx:.28,w:5.2,wide:0,turn:0},Ee={t:0,wide:0,turn:0,pour:0},xe=new N,Ne=new N,Ke=0;return{scene:e,cam:t,want:he,tops:r,FULL:o,n:s,update(le,Ie,Pe,ke,Oe){f.value=Oe?3:le,Ee.t=Oe?he.t:Mt(Ee.t,he.t,4.2,Ie),Ee.wide=Oe?he.wide:Mt(Ee.wide,he.wide,3.4,Ie),Ee.turn=Mt(Ee.turn,he.turn,4,Ie);let at=At(Ee.t,0,s),st=Math.min(s-1,Math.floor(at)),Rt=(st?r[st-1]:0)+(at-st)*i[st].h;v.value=Math.max(.02,Rt);let Wt=Math.abs(Ee.t-Ke)/Math.max(Ie,.001);Ke=Ee.t,Ee.pour=Oe?he.t<s-.02?1:0:Mt(Ee.pour,at>=s-.01||at<.02?0:At(.35+Wt*3),5,Ie),b.value=Ee.pour,Ne.copy(u[st]),ie.material.uniforms.uNow.value.lerp(Ne,Oe?1:1-Math.exp(-6*Ie)),w.material.uniforms.uTint.value.lerp(xe.set(Ne.x*.35+.04,Ne.y*.55+.1,Ne.z*.6+.12),Oe?1:1-Math.exp(-3*Ie));let Ut=Pe<ke*.8,B=he.w,Ht=Math.tan(t.fov*mt/2),dt=Pe/ke,ft=Math.max(B/(2*Ht*dt),4.4/(2*Ht)),fe=Math.max((o+2.6)/(2*Ht),Ut?ft*.98:0),_t=Nt(ft,fe,Ee.wide),Ue=Nt(Rt-.25,o*.5+.25,Ee.wide),We=(Ee.turn+(Oe?0:Math.sin(le*.22)*3))*mt,R=Nt(13,5,Ee.wide)*mt;t.aspect=dt,t.position.set(Math.sin(We)*Math.cos(R)*_t,Ue+Math.sin(R)*_t,Math.cos(We)*Math.cos(R)*_t),t.lookAt(0,Ue,0),t.updateProjectionMatrix(),t.projectionMatrix.elements[8]=-he.sx,t.projectionMatrix.elements[9]=Ut?-.3:0,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.updateMatrixWorld(),w.material.uniforms.uA.value=dt,w.material.uniforms.uX.value=he.sx,re.material.uniforms.uY.value=Ue,g.value=ke/2*(n.userData.dpr||1)},set dpr(le){n.userData.dpr=le},spot(le,Ie,Pe,ke,Oe={}){let at=le?r[le-1]:0;xe.set(0,(at+r[le])/2,0);let st=t.matrixWorld.elements;return xe.x+=st[0]*Ie*c,xe.z+=st[2]*Ie*c,xe.project(t),Oe.x=(xe.x*.5+.5)*Pe,Oe.y=(.5-xe.y*.5)*ke,Oe.full=At((v.value-at)/i[le].h),Oe}}}var Du=.03,Nu=.42,_o=1.25,hs=[[0,.35],[.35,1.17],[1.17,2.06],[2.06,2.13]],rl=.4,I0=.46,al=`vec3 room(vec3 r){ vec3 c = mix(vec3(.50, .535, .545), vec3(.92, .955, .975), smoothstep(-.22, .42, r.y)); c *= 1. - .52 * exp(-pow((r.y + .03) / .11, 2.));
  c += vec3(1., .97, .92) * smoothstep(.80, .91, dot(r, normalize(vec3(-.72, .34, .60)))) * .9; return c + vec3(.45, .52, .56) * smoothstep(.88, .96, dot(r, normalize(vec3(.92, .12, .34)))) * .6; }
float key(vec3 n){ return max(dot(n, normalize(vec3(-.52, .62, .58))), 0.); }`,ei="varying vec3 n, w; varying vec2 q; void main(){ vec4 p = modelMatrix * vec4(position, 1.); w = p.xyz; q = uv; n = normalize(mat3(modelMatrix) * normal); gl_Position = projectionMatrix * viewMatrix * p; }",sr=i=>`varying vec3 n, w; varying vec2 q; ${al} void main(){ vec3 N = normalize(n), v = normalize(cameraPosition - w); ${i} }`,yo=(i,e,t)=>new ze({vertexShader:ei,fragmentShader:sr(`vec3 c = max(room(reflect(-v, N)), vec3(.62) * smoothstep(.9, 1., dot(N, v))) * vec3(${i}, ${e}, ${t}); c *= .80 + .26 * key(N); gl_FragColor = vec4(c, 1.);`)});function L0(i){let e=document.createElement("canvas");e.width=512,e.height=128;let t=e.getContext("2d");t.fillStyle="#0a2a32",t.font='680 76px "Mona Sans", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText(i,256,66);let n=new Ai(e);return n.colorSpace=Qt,n}function Fu(i={}){let e=new Jt,t=new yt(20,1,.1,80),n=new bt,s=[0,1,2,3].map(()=>new bt);e.add(n),n.add(...s);let r={uP:{value:0},uOpen:{value:0},uShake:{value:0},uT:{value:0}},a=yo(".94",".96",".97"),o=yo("1.02",".76",".30"),c=new De(Gn(),new ze({depthTest:!1,depthWrite:!1,uniforms:{uC:{value:new Le},uA:{value:1}},vertexShader:"varying vec2 q; void main(){ q = position.xy; gl_Position = vec4(position.xy, 1., 1.); }",fragmentShader:"varying vec2 q; uniform vec2 uC; uniform float uA; void main(){ float d = length((q - uC) * vec2(uA, 1.)); vec3 c = mix(vec3(.990, .995, .996), vec3(.957, .969, .973), smoothstep(.1, 1.25, d)); gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5) - .5) / 255., 1.); }"}));c.frustumCulled=!1,c.renderOrder=-9,e.add(c);let l=new De(new an(9,9).rotateX(-Math.PI/2).translate(0,-.8,0),new ze({transparent:!0,depthWrite:!1,vertexShader:ei,fragmentShader:"varying vec3 n, w; varying vec2 q; void main(){ float d = length(w.xz * vec2(1., 1.) - vec2(.16, -.10)), a = exp(-max(d - 1.02, 0.) * 2.1) * .42 + exp(-max(length(w.xz) - 1.1, 0.) * 9.) * .22; gl_FragColor = vec4(.035, .155, .190, a * smoothstep(4.4, 2.6, d)); }"}));l.renderOrder=-8,e.add(l);let h=[[0,-.72],[1.1,-.72],[1.17,-.66],[1.19,-.58],[1.19,-.16],[1.17,-.09],[1.11,-.04],[1.03,-.02],[1.03,0],[0,0]].map(j=>new Le(...j));n.add(new De(new Qi(h,120),new ze({vertexShader:ei,side:2,fragmentShader:sr("if (dot(N, v) < 0.) N = -N; float f = .04 + .50 * pow(1. - max(dot(N, v), 0.), 4.); vec3 c = vec3(.035, .440, .315) * (.46 + .78 * key(N)); c = mix(c, room(reflect(-v, N)), f); c = mix(c, vec3(.88, .65, .15) * (.7 + .5 * key(N)), smoothstep(.012, .006, abs(w.y + .60)) * step(1.1, length(w.xz))); gl_FragColor = vec4(c, 1.);")})));for(let j=0;j<4;j++){let ie=(45+j*90)*mt,C=new De(new Bt(.13,.15,.1,24),yo(".30",".36",".38"));C.position.set(Math.sin(ie)*.86,-.76,Math.cos(ie)*.86),n.add(C)}let p=new De(new Bt(.135,.15,.1,40).rotateX(Math.PI/2),o);p.position.set(0,-.34,1.225),n.add(p);let u=new De(new Bt(.012,.012,.1,8).translate(0,.05,0),yo(".12",".2",".22"));u.position.set(0,-.34,1.278),n.add(u);let f=new De(new ci(.03,20),new ze({uniforms:r,vertexShader:ei,fragmentShader:"uniform float uShake, uOpen; void main(){ gl_FragColor = vec4(mix(mix(vec3(.10, .22, .20), vec3(1., .78, .28), uShake), vec3(.55, 1., .78), uOpen), 1.); }"}));f.position.set(.3,-.34,1.162),f.rotation.y=.25,n.add(f);let v=[-1,1].map(j=>{let ie=new De(new Bt(.032,.032,1,20).translate(0,.5,0),a);return ie.position.set(j*1.13,-.06,0),n.add(ie),ie}),b=new bt;n.add(b),b.add(new De(new Bt(.045,.045,2.42,24).rotateZ(Math.PI/2),a)),[-1,0,1].forEach(j=>{let ie=new De(new Bt(j?.085:.15,j?.095:.17,j?.15:.12,32),o);ie.position.set(j*1.13,j?.06:.08,0),b.add(ie)});let g=j=>new ze({side:j?1:0,transparent:!0,depthWrite:!1,vertexShader:ei,fragmentShader:sr(`vec3 m = N * ${j?"-1.":"1."}, mh = normalize(vec3(m.x, 0., m.z)), vh = normalize(vec3(v.x, 0., v.z)); float f = pow(1. - abs(dot(mh, vh)), 2.6), a = atan(dot(cross(vh, mh), vec3(0., 1., 0.)), dot(vh, mh));
    float win = smoothstep(.05, .02, abs(a + .80) - .07) * .95 + smoothstep(.03, .01, abs(a + .60) - .014) * .6 + smoothstep(.04, .01, abs(a - .95) - .04) * .6; vec3 c = mix(vec3(.10, .36, .37), vec3(1.), clamp(win, 0., 1.)); gl_FragColor = vec4(c, ${j?"f * .34 + .035":"f * .46 + win * .44 + .022"});`)});hs.slice(0,3).forEach(([j,ie],C)=>{let X=new Bt(1,1,ie-j,128,1,!0).translate(0,(j+ie)/2,0);if([1,0].forEach(J=>{let te=new De(X,g(J));te.renderOrder=J?2:8,s[C].add(te)}),[[j+.035,.07],[ie-.03,.06]].forEach(([J,te])=>{let re=new De(new Qi([[.985,-te/2],[1.035,-te/2],[1.045,-te/2+.012],[1.045,te/2-.012],[1.035,te/2],[.985,te/2],[.985,-te/2]].map(he=>new Le(...he)),128),a);re.position.y=J,s[C].add(re)}),C){let J=new De(new Bt(1.012,1.012,.16,24,1,!0,-.32,.64).translate(0,ie-.19,0),new ze({transparent:!0,depthWrite:!1,uniforms:{uL:{value:L0((i.labels||["Mesh 100","Mesh 30"])[C-1])}},vertexShader:ei,fragmentShader:"varying vec2 q; uniform sampler2D uL; void main(){ float t = texture2D(uL, q).a; gl_FragColor = vec4(mix(vec3(1.), vec3(.04, .165, .196), t), max(t, .84)); }"}));J.renderOrder=9,s[C].add(J)}});let m=new De(new ci(1,96).rotateX(-Math.PI/2).translate(0,hs[3][0]+.03,0),new ze({transparent:!0,depthWrite:!1,side:2,vertexShader:ei,fragmentShader:sr("vec3 r = reflect(-v, vec3(0., 1., 0.)); float g = smoothstep(.10, .0, abs(dot(w.xz, vec2(.8, .6)) + .25) - .16) + smoothstep(.04, .0, abs(dot(w.xz, vec2(.8, .6)) - .12) - .05); gl_FragColor = vec4(mix(vec3(.80, .92, .92), vec3(1.), g), .16 + g * .34);")}));m.renderOrder=10;let x=new De(new Us(1.015,.042,20,128).rotateX(Math.PI/2).translate(0,hs[3][0]+.02,0),a);s[3].add(m,x),s[0].add(new De(new ci(.99,96).rotateX(-Math.PI/2).translate(0,Du-.01,0),new ze({vertexShader:ei,fragmentShader:sr("float d = length(w.xz); float ring = .5 + .5 * sin(d * 190.); vec3 c = room(reflect(-v, normalize(vec3(w.x * .05, 1., w.z * .05 + ring * .02)))) * .86; c *= .72 + .28 * smoothstep(1., .72, d); gl_FragColor = vec4(c, 1.);")})));let T=(j,ie,C)=>{let X=new De(new ci(.99,96).rotateX(-Math.PI/2).translate(0,j,0),new ze({transparent:!0,depthWrite:!1,side:2,vertexShader:ei,fragmentShader:`varying vec3 n, w; varying vec2 q; ${al} float line(float x, float s){ float f = fwidth(x) / s, d = abs(fract(x / s) - .5) * 2.; float t = 1. - smoothstep(.30 - f * 1.4, .30 + f * 1.4, d); return mix(t, .30, smoothstep(.35, 1.1, f)); }
    void main(){ float a = line(w.x, ${ie.toFixed(3)}), b = line(w.z, ${ie.toFixed(3)}), t = max(a, b); float over = step(.5, fract((floor(w.x / ${ie.toFixed(3)}) + floor(w.z / ${ie.toFixed(3)})) * .5)); vec3 c = vec3(.44, .50, .52) * (.80 + .45 * mix(a, b, over)); gl_FragColor = vec4(c, t * .92); }`}));X.renderOrder=4,s[C].add(X)};T(Nu-.012,.052,1),T(_o-.012,.115,2);let w=!!i.small,A=w?[34,1500,340]:[46,2700,620],M=A[0]+A[1]+A[2],d=Vn(2017),_=new Float32Array(M*4),P=new Float32Array(M*4),E=new Float32Array(M*4),U=(j,ie)=>{for(;;){let C=Math.sqrt(d())*j;if(d()<1-Math.pow(C/j,ie)+.04)return C}},I=0;A.forEach((j,ie)=>{for(let C=0;C<j;C++,I++){let X=ie===0?.066+d()*.026:ie===1?(w?.041:.034)+d()*.01:.012+d()*.007,J=ie?d():.25+.75*d(),te=d()*cs,re=te+(d()-.5)*.7;_.set([U(.9,1.7),te,J,ie],I*4),P.set([ie===0?Math.sqrt(d())*.8:U(.9,1.7),re,X,d()],I*4),E.set([Math.sqrt(d())*.84,re+(d()-.5),d(),d()],I*4)}});let F=new Fs(1,0),V=new Bs,W=F.attributes.position.array.slice(),O=Vn(5),L={};for(let j=0;j<W.length;j+=3){let ie=[W[j],W[j+1],W[j+2]].map(X=>X.toFixed(2)).join(),C=L[ie]||(L[ie]=.8+O()*.42);W[j]*=C,W[j+1]*=C*.92,W[j+2]*=C}V.setAttribute("position",new Qe(W,3)),V.computeVertexNormals(),F.dispose(),V.setAttribute("aA",new Kn(_,4)),V.setAttribute("aB",new Kn(P,4)),V.setAttribute("aC",new Kn(E,4)),V.instanceCount=M;let G=new De(V,new ze({uniforms:r,vertexShader:`attribute vec4 aA, aB, aC; uniform float uP, uOpen, uShake, uT; varying vec3 n, w; varying vec3 vC; varying float vAO;
    mat3 turn(vec3 a, float t){ float c = cos(t), s = sin(t), k = 1. - c; return mat3(a.x*a.x*k+c, a.x*a.y*k+a.z*s, a.x*a.z*k-a.y*s, a.x*a.y*k-a.z*s, a.y*a.y*k+c, a.y*a.z*k+a.x*s, a.x*a.z*k+a.y*s, a.y*a.z*k-a.x*s, a.z*a.z*k+c); }
    float mound(float r){ return ${I0.toFixed(2)} * (1. - pow(min(r / .94, 1.), 1.7)); }
    void main(){
      float kind = aA.w, h = aA.z, s = aB.z, f = clamp((uP - .02) / .56, 0., 1.18), f2 = clamp((uP - .46) / .40, 0., 1.22), spin = aC.z * 40., lay = 2., y, rr = aA.x, an = aA.y, rel;
      if (kind < .5) { float t = smoothstep(0., 1., f); rr = mix(aA.x, aB.x, t); an = mix(aA.y, aB.y, t); y = ${_o.toFixed(3)} + s * .8 + max(h - f, 0.) * mound(aA.x); rel = 1.; }
      else {
        float t = clamp((f - h) / .17, 0., 1.); rel = (h - f) / max(1. - f, .05); y = ${_o.toFixed(3)} + s + max(h - f, 0.) * mound(aA.x);
        if (t > 0.) { rr = mix(aA.x, aB.x, t); an = mix(aA.y, aB.y, t); float land = ${Nu.toFixed(3)} + s + h * mound(aB.x); y = mix(${_o.toFixed(3)} - s, land, t * t); spin += t * 9.; lay = 1.; rel = mix(1., h / clamp(f - .10, .08, 1.), step(1., t)); }
        if (kind > 1.5) { float u = clamp((f2 - h) / .2, 0., 1.); if (u > 0.) { y = mix(y, ${Du.toFixed(3)} + s + .10 * h * (1. - aC.x), u * u); rr = mix(rr, aC.x, u); an = mix(an, aC.y, u); lay = 0.; rel = 1.; } }
      }
      vec3 p = vec3(sin(an) * rr, y, cos(an) * rr);
      float hop = uShake * (.35 + .65 * aC.w); p += vec3(sin(uT * 71. + aC.z * 50.), abs(sin(uT * 47. + aC.w * 60.)) * 1.7, cos(uT * 63. + aC.w * 40.)) * .011 * hop; spin += uShake * sin(uT * 19. + aC.z * 30.) * .6;
      p.y += uOpen * ${rl.toFixed(2)} * lay;
      mat3 m = turn(normalize(vec3(aC.z - .5, aC.w - .4, aB.w - .5)), spin); vec4 q = modelMatrix * vec4(p + m * position * s, 1.);
      n = normalize(mat3(modelMatrix) * (m * normal)); w = q.xyz; vAO = mix(.52, 1., smoothstep(-.1, .75, rel)); if (kind > 1.5) vAO = mix(vAO, .9, .5);
      vC = kind < .5 ? mix(vec3(.84, .72, .54), vec3(.70, .60, .48), aC.z) : kind > 1.5 ? vec3(.93, .90, .85) : mix(vec3(.99, .975, .94), vec3(.955, .905, .80), smoothstep(.45, 1., aC.w)); vC *= .93 + .09 * aC.z;
      gl_Position = projectionMatrix * viewMatrix * q;
    }`,fragmentShader:`varying vec3 n, w, vC; varying float vAO; ${al} void main(){ vec3 N = normalize(n), v = normalize(cameraPosition - w); float k = key(N); vec3 c = vC * (vec3(.60, .64, .67) + vec3(.52, .47, .40) * k + vec3(.06, .07, .08) * max(N.x, 0.)); c *= vAO; c += vec3(1., .98, .94) * pow(max(dot(reflect(-v, N), normalize(vec3(-.52, .62, .58))), 0.), 24.) * .5 * vAO; gl_FragColor = vec4(min(c, vec3(1.)), 1.); }`}));G.frustumCulled=!1,n.add(G);let k={p:0,open:0,shake:0,turn:0,sx:.34,sy:0,fill:.8,full:.9},Y={open:0,shake:0,turn:0},se=new N;return{scene:e,cam:t,want:k,update(j,ie,C,X,J){Y.open=J?k.open:Mt(Y.open,k.open,3.2,ie),Y.shake=J?k.shake:Mt(Y.shake,k.shake,12,ie),Y.turn=Mt(Y.turn,k.turn,4,ie);let te=Y.open*Y.open*(3-2*Y.open),re=hs[3][1]+rl*3*te,he=Y.shake;r.uP.value=k.p,r.uOpen.value=te,r.uShake.value=he,r.uT.value=j,s.forEach((st,Rt)=>{st.position.y=rl*Rt*te}),v.forEach(st=>{st.scale.y=re+.12}),b.position.y=re+.04,n.position.set(Math.sin(j*74)*.01*he,Math.abs(Math.sin(j*37))*.008*he,Math.cos(j*61)*.006*he),n.rotation.z=Math.sin(j*52)*.0035*he,u.rotation.z=-.9+he*1.6-te*.4;let Ee=C/X,xe=Ee<.82,Ne=Math.tan(t.fov*mt/2),Ke=-.86,le=re+.34,Ie=(le-Ke)/Nt(k.fill,k.full,te),Pe=Math.max(Ie/(2*Ne),(xe?3.3:2.9)/(2*Ne*Ee*(xe?.74:.4))),ke=(Ke+le)/2,Oe=Nt(11,9,te)*mt,at=(Y.turn+(J?0:Math.sin(j*.25)*2.5))*mt;t.aspect=Ee,t.position.set(Math.sin(at)*Math.cos(Oe)*Pe,ke+Math.sin(Oe)*Pe,Math.cos(at)*Math.cos(Oe)*Pe),t.lookAt(0,ke,0),t.updateProjectionMatrix(),t.projectionMatrix.elements[8]=-k.sx,t.projectionMatrix.elements[9]=-k.sy,t.projectionMatrixInverse.copy(t.projectionMatrix).invert(),t.updateMatrixWorld(),c.material.uniforms.uC.value.set(k.sx,k.sy+.1),c.material.uniforms.uA.value=Ee},spot(j,ie,C,X={},J=1){se.set(0,(hs[j][0]+hs[j][1])/2+s[j].position.y,0);let te=t.matrixWorld.elements;return se.x+=te[0]*J*1.045,se.z+=te[2]*J*1.045,se.project(t),X.x=(se.x*.5+.5)*ie,X.y=(.5-se.y*.5)*C,X}}}var D0={silica:[.95,-6.35,1.15],kaolin:[1.7,-7.6,1],minerals:[-2.35,-6,2.6],processors:[2.1,-6.1,2.5],farm:[-2,-7.2,2.3]};function Ou(i,e={}){let t=matchMedia("(pointer: coarse)").matches||Math.min(innerWidth,innerHeight)<620,n=e.small??t,s=n?{dpr:1.75,crust:1024,shade:512,refl:.42,aniso:4}:{dpr:2,crust:2048,shade:1024,refl:.5,aniso:8},r=new co({canvas:i,antialias:!0,alpha:!1,powerPreference:"high-performance",stencil:!1});r.outputColorSpace=zt,r.toneMapping=mn,r.autoClear=!1,r.info.autoReset=!0;let a=new Jt,o=xu(),c=Mu(),l=wu(),h=Eu(r,s),p=Su(h.AREA);a.add(c,l,h.mesh,p.root),l.userData.u.uInk.value=nr("#ffffff"),l.userData.u.uFoot.value=nr("#ffffff");let u=null,f=!0,v=1,b=1,g=1,m=1,x=0,T=0,w=!0,A="",M=null,d=C=>[C,C,C,C,C],_={shot:{...ir},mood:["dark","dawn",0],slide:d(0),lift:d(0),hot:d(0),dim:d(0),grow:d(0),lamps:null,rise:0,title:0,titleShift:0,titleFade:1,spin:0,refl:1,wet:null,nudge:1},P={shot:{...ir},slide:d(0),lift:d(0),hot:d(0),dim:d(0),spin:0,rise:0},E={},U={x:0,y:0,sx:0,sy:0,inside:!1},I={want:_,cur:P,camera:o,renderer:r,island:p,ORDER:tr,small:n,time:0,paused:!1,views:[{name:"island",y0:0,y1:1e5}],extra:E,SHOT:ir,mixShot:vu,MOODS:mo,smooth:Rn,clamp:At,lerp:Nt,ease:hn,frameHooks:[]};function F(){v=i.clientWidth||innerWidth,b=i.clientHeight||innerHeight;let C=n?24e5:52e5;g=Math.min(devicePixelRatio||1,s.dpr),v*b*g*g>C&&(g=Math.sqrt(C/(v*b))),g*=m,r.setPixelRatio(g),r.setSize(v,b,!1);let X=r.getDrawingBufferSize(new Le);Ye.uRes.value.copy(X),Ye.uPx.value=X.y/2,h.resize(X.x*s.refl,X.y*s.refl),I.W=v,I.H=b,A=""}let V=0,W=0,O=0;function L(C){++O<40||e.fixed||(V=C>26?V+1:Math.max(0,V-2),V>36&&(V=0,O=0,m>.62?(m*=.82,F()):_.refl&&(_.refl=0,I.lite=!0)))}function G(C){let X=Math.max(0,C.y0),J=Math.min(b,C.y1);r.setRenderTarget(null),r.setScissorTest(X>.5||J<b-.5),r.setScissor(0,b-J,v,J-X),r.setClearColor(0,1),r.clear()}function k(C){I.time+=I.paused?0:C,Ye.uTime.value=I.time;for(let X of I.views)if(!(Math.min(b,X.y1)-Math.max(0,X.y0)<.5)){if(X.name==="island")Y(C,X);else if(E[X.name]){let J=E[X.name];J.dpr=g,J.update(I.time,C,v,b,I.freeze),G(X),r.render(J.scene,J.cam)}}r.setScissorTest(!1)}function Y(C,X){let J=e.snap||I.snap,te=J?1e3:9;for(let Pe of tl)P.shot[Pe]=Mt(P.shot[Pe],_.shot[Pe],te,C);let re=gu(..._.mood);_.wet!=null?h.u.uWet.value=_.wet:h.u.uWet.value=re.wet,U.sx=Mt(U.sx,U.x,3.2,C),U.sy=Mt(U.sy,U.y,3.2,C),P.spin=Mt(P.spin,_.spin,7,C),P.rise=_.rise;let he="";p.slices.forEach((Pe,ke)=>{P.slide[ke]=Mt(P.slide[ke],_.slide[ke],J?1e3:7,C),P.lift[ke]=Mt(P.lift[ke],_.lift[ke],J?1e3:7,C),P.hot[ke]=Mt(P.hot[ke],_.hot[ke],9,C),P.dim[ke]=Mt(P.dim[ke],_.dim[ke],J?1e3:6,C);let Oe=Pe.ready?_.grow[ke]:0,at=Rn(0,.42,Oe);Pe.slide=P.slide[ke],Pe.lift=P.lift[ke]-(1-hn.out(at))*3.4,Pe.g.visible=Pe.ready&&Oe>.002&&(!M||M[ke]),Pe.d.uGrow.value=At((Oe-.12)/.88),Pe.d.uHot.value=P.hot[ke],Pe.d.uDim.value=P.dim[ke],Pe.d.uLampOn.value=(_.lamps?_.lamps[ke]:re.lamps)*Rn(.8,1,Oe),h.slides[ke].set(Pe.slide,Math.max(0,P.lift[ke]),Pe.g.visible?at:0,1),he+=(Pe.slide*60|0)+","+(Pe.lift*60|0)+","+(Oe*90|0)+";"});let Ee=p.plaza;Ee.g.visible=!!Ee.ready&&!M,Ee.d.uGrow.value=1,Ee.d.uDim.value=Math.min(...P.dim),Ee.g.position.y=_.plazaY||0,h.u.uRise.value=Ee.g.visible?1:0;let xe=_.nudge,Ne=o.userData.apply(P.shot,v/b,{az:P.spin-U.sx*3.2*xe,el:U.sy*1.5*xe});Ye.uHz.value.set(P.shot.hz,P.shot.hw,P.shot.sky),Ye.uHaze.value.x+=Ne,Ye.uHaze.value.y+=Ne,u&&(u.birds.visible=_.birds!==!1,u.flock(P.shot.az+P.spin),u.step(I.time,C),u.clear(_.words||[],I.spot,v,b,J?1:1-Math.exp(-C*9))),r.setScissorTest(!1),p.place();let Ke=he+(re.az*4|0)+h.u.uRise.value+_.rise;Ke!==A&&(A=Ke,h.shade(p.flats)),c.userData.follow(o),c.userData.u.uMoon.value=re.moon;let le=l.userData.u;l.visible=_.title>.001&&_.titleFade>.003,le.uShow.value=_.title,le.uShift.value=_.titleShift,le.uFade.value=_.titleFade;let Ie=_.refl&&!I.lite?1:0;h.u.uReflOn.value=Ie,Ie&&h.reflect(a,o,()=>{h.mesh.visible=c.visible=!1,I._t=l.visible,l.visible=!1},()=>{h.mesh.visible=c.visible=!0,l.visible=I._t}),G(X),r.render(a,o),I.snap=!1}function se(C){if(x=requestAnimationFrame(se),!f||!w||document.hidden||!I.views.some(te=>Math.min(b,te.y1)-Math.max(0,te.y0)>.5)){T=C;for(let te of I.idleHooks)te(I);return}let X=C-T;T=C;let J=Math.min(.05,Math.max(.001,X/1e3));for(let te of I.frameHooks)te(I,J,C);k(J);for(let te of I.afterHooks||[])te(I,J,C);X<400&&L(X)}let j=new N,ie=new it;return Object.assign(I,{resize:F,afterHooks:[],idleHooks:[],open(C,X){return E[C]||(E[C]=C==="globe"?Iu(X):C==="sieve"?Fu({small:n,...X}):Lu(X))},start(){x||(T=performance.now(),x=requestAnimationFrame(se))},stop(){cancelAnimationFrame(x),x=0},setSeen(C){w=C},get seen(){return w},still(C=0,X=1){for(let J=0;J<X;J++){for(let te of I.frameHooks)te(I,1/60,0);k(1/60)}C&&(I.time=C,k(.001))},warm(C){let X=I.views,J=_.grow[C];p.slices[C].ready&&(_.grow[C]=1,I.snap=!0,I.views=[{name:"island",y0:0,y1:1e5}],k(.001),_.grow[C]=J,I.views=X,I.snap=!0)},point(C,X,J=!0){U.x=At(C/v*2-1,-1,1),U.y=At(X/b*2-1,-1,1),U.inside=J},unpoint(){U.x=U.y=0,U.inside=!1},pick(C,X){j.set(C/v*2-1,1-X/b*2,.5).unproject(o).sub(o.position).normalize();for(let J of[1.4,.2,-1.4]){let te=(J-o.position.y)/j.y;if(te<0)continue;let re=o.position.x+j.x*te,he=o.position.z+j.z*te,Ee=Math.hypot(re,he);if(Ee>2.75&&Ee<(J>1?8.8:10.15))return(Math.round(Math.atan2(re,he)/Pi)%5+5)%5}return-1},anchor(C,X={},J=0){let te=p.slices[C],re=D0[tr[C]];return j.copy(tn(re)),j.y+=J,j.applyMatrix4(te.g.matrixWorld),ie.set(j.x,j.y,j.z,1).applyMatrix4(o.matrixWorldInverse).applyMatrix4(o.projectionMatrix),X.x=(ie.x/ie.w*.5+.5)*v,X.y=(.5-ie.y/ie.w*.5)*b,X.front=ie.w>0,X},spot(C,X={}){return ie.set(C[0],C[1],C[2],1).applyMatrix4(o.matrixWorldInverse).applyMatrix4(o.projectionMatrix),X.x=(ie.x/ie.w*.5+.5)*v,X.y=(.5-ie.y/ie.w*.5)*b,X.front=ie.w>0,X},only(C){M=C},headline:l.userData,rgb:nr,salt:h,async load(C,X=()=>{}){let J=e.base||"assets/world/",te=po(J,"parts"),re=async()=>new Promise(xe=>setTimeout(xe,0)),he=e.noPlaza?null:po(J,"plaza"),Ee=C.map(async xe=>{let Ne=e.files&&e.files[xe]||xe,[Ke,le]=await Promise.all([po(J,Ne,n),fu(J,Ne,n,s.aniso)]);X(xe,.7),r.initTexture(le.col),await re(),r.initTexture(le.lig),p.addSlice(xe,Ke,le),u||(u=Cu(p,await te,n)),u.birds.parent||a.add(u.birds),u.wake(xe),A="",X(xe,1),await re()});he&&Ee.push(he.then(xe=>{p.addPlaza(xe),A=""})),await Promise.all(Ee);try{await r.compileAsync(a,o)}catch{r.compile(a,o)}return I},dispose(){f=!1,cancelAnimationFrame(x),r.dispose()}}),i.addEventListener("webglcontextlost",C=>{C.preventDefault(),f=!1,e.onLost&&e.onLost()}),F(),I}window.GGWorld={create:Ou,three:"188"};})();
