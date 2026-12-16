(()=>{var Ju=0,Zl=1,Xu=2;var er=1,ju=2,Yr=3,Bs=0,En=1,zi=2,nr=0,Jr=1,Ql=2,Wl=3,ql=4,Ku=5;var ir=100,$u=101,td=102,ed=103,nd=104,id=200,sd=201,rd=202,ad=203,Yl=204,Jl=205,od=206,Ad=207,cd=208,ld=209,hd=210,ud=211,dd=212,fd=213,pd=214,lA=0,hA=1,uA=2,Fr=3,dA=4,fA=5,pA=6,mA=7,GA=0,md=1,gd=2,Oi=0,Xl=1,jl=2,Kl=3,Xa=4,$l=5,th=6,eh=7;var nh=300,sr=301,Xr=302,kA=303,HA=304,gA=1e3,Li=1001,xA=1002,vn=1003,xd=1004;var ja=1005;var Bn=1006,ZA=1007;var us=1008;var Gn=1009,ih=1010,sh=1011,jr=1012,QA=1013,Ei=1014,Ai=1015,bi=1016,WA=1017,qA=1018,rr=1020,rh=35902,ah=35899,oh=1021,Ah=1022,Si=1023,cs=1026,ds=1027,YA=1028,JA=1029,Us=1030,XA=1031;var jA=1033,Ka=33776,$a=33777,to=33778,eo=33779,KA=35840,$A=35841,tc=35842,ec=35843,nc=36196,ic=37492,sc=37496,rc=37488,ac=37489,no=37490,oc=37491,Ac=37808,cc=37809,lc=37810,hc=37811,uc=37812,dc=37813,fc=37814,pc=37815,mc=37816,gc=37817,xc=37818,vc=37819,Mc=37820,yc=37821,_c=36492,Ec=36494,bc=36495,Sc=36283,wc=36284,io=36285,Ic=36286;var Ra=2300,vA=2301,AA=2302,Ul=2303,Fl=2400,zl=2401,Ol=2402;var vd=3200;var Tc=0,Md=1,fs="",Yn="srgb",Ca="srgb-linear",Pa="linear",Ie="srgb";var cA=7680;var yd=519,_d=512,Ed=513,bd=514,ch=515,Sd=516,wd=517,lh=518,hh=519,Id=35044,Rc=35048;var uh="300 es",ri=2e3,zr=2001;function zp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Op(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Td(){let n=Na("canvas");return n.style.display="block",n}var _u={},Or=null;function dh(...n){let t="THREE."+n.shift();Or?Or("log",t,...n):console.log(t,...n)}function Rd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=Rd(n);let t="THREE."+n.shift();if(Or)Or("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function $t(...n){n=Rd(n);let t="THREE."+n.shift();if(Or)Or("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ta(...n){let t=n.join(" ");t in _u||(_u[t]=!0,Yt(...n))}function Cd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Pd={[lA]:lA,[uA]:pA,[dA]:dA,[Fr]:fA,[hA]:hA,[pA]:uA,[mA]:mA,[fA]:Fr},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fl=Math.PI/180,MA=180/Math.PI;function so(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function pe(n,t,e){return Math.max(t,Math.min(e,n))}function Vp(n,t){return(n%t+t)%t}function pl(n,t,e){return(1-e)*n+e*t}function Nd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gp(n,t){if(t.constructor===Float32Array)return n;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function kp(n,t){if(t.constructor===Float32Array)return n;let e=fh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var oe=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let A=i[s+0],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a+0],d=r[a+1],v=r[a+2],_=r[a+3];if(u!==_||A!==h||c!==d||l!==v){let p=A*h+c*d+l*v+u*_;p<0&&(h=-h,d=-d,v=-v,_=-_,p=-p);let f=1-o;if(p<.9995){let M=Math.acos(p),R=Math.sin(M);f=Math.sin(f*M)/R,o=Math.sin(o*M)/R,A=A*f+h*o,c=c*f+d*o,l=l*f+v*o,u=u*f+_*o}else{A=A*f+h*o,c=c*f+d*o,l=l*f+v*o,u=u*f+_*o;let M=1/Math.sqrt(A*A+c*c+l*l+u*u);A*=M,c*=M,l*=M,u*=M}}t[e]=A,t[e+1]=c,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],A=i[s+1],c=i[s+2],l=i[s+3],u=r[a],h=r[a+1],d=r[a+2],v=r[a+3];return t[e]=o*v+l*u+A*d-c*h,t[e+1]=A*v+l*h+c*u-o*d,t[e+2]=c*v+l*d+o*h-A*u,t[e+3]=l*v-o*u-A*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,A=Math.sin,c=o(i/2),l=o(s/2),u=o(r/2),h=A(i/2),d=A(s/2),v=A(r/2);switch(a){case"XYZ":this._x=h*l*u+c*d*v,this._y=c*d*u-h*l*v,this._z=c*l*v+h*d*u,this._w=c*l*u-h*d*v;break;case"YXZ":this._x=h*l*u+c*d*v,this._y=c*d*u-h*l*v,this._z=c*l*v-h*d*u,this._w=c*l*u+h*d*v;break;case"ZXY":this._x=h*l*u-c*d*v,this._y=c*d*u+h*l*v,this._z=c*l*v+h*d*u,this._w=c*l*u-h*d*v;break;case"ZYX":this._x=h*l*u-c*d*v,this._y=c*d*u+h*l*v,this._z=c*l*v-h*d*u,this._w=c*l*u+h*d*v;break;case"YZX":this._x=h*l*u+c*d*v,this._y=c*d*u+h*l*v,this._z=c*l*v-h*d*u,this._w=c*l*u-h*d*v;break;case"XZY":this._x=h*l*u-c*d*v,this._y=c*d*u-h*l*v,this._z=c*l*v+h*d*u,this._w=c*l*u+h*d*v;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],A=e[9],c=e[2],l=e[6],u=e[10],h=i+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(l-A)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(l-A)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(A+l)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(A+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,A=e._y,c=e._z,l=e._w;return this._x=i*l+a*o+s*c-r*A,this._y=s*l+a*A+r*o-i*c,this._z=r*l+a*c+i*A-s*o,this._w=a*l-i*o-s*A-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let A=1-e;if(o<.9995){let c=Math.acos(o),l=Math.sin(c);A=Math.sin(A*c)/l,e=Math.sin(e*c)/l,this._x=this._x*A+i*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+a*e,this._onChangeCallback()}else this._x=this._x*A+i*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Eu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Eu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,A=t.w,c=2*(a*s-o*i),l=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+A*c+a*u-o*l,this.y=i+A*l+o*c-r*u,this.z=s+A*u+r*l-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,A=e.z;return this.x=s*A-r*o,this.y=r*a-i*A,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ml.copy(this).projectOnVector(t),this.sub(ml)}reflect(t){return this.sub(ml.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(pe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ml=new k,Eu=new ai,ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,A,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,A,c)}set(t,e,i,s,r,a,o,A,c){let l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=A,l[6]=i,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],A=i[6],c=i[1],l=i[4],u=i[7],h=i[2],d=i[5],v=i[8],_=s[0],p=s[3],f=s[6],M=s[1],R=s[4],E=s[7],T=s[2],S=s[5],m=s[8];return r[0]=a*_+o*M+A*T,r[3]=a*p+o*R+A*S,r[6]=a*f+o*E+A*m,r[1]=c*_+l*M+u*T,r[4]=c*p+l*R+u*S,r[7]=c*f+l*E+u*m,r[2]=h*_+d*M+v*T,r[5]=h*p+d*R+v*S,r[8]=h*f+d*E+v*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],A=t[6],c=t[7],l=t[8];return e*a*l-e*o*c-i*r*l+i*o*A+s*r*c-s*a*A}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],A=t[6],c=t[7],l=t[8],u=l*a-o*c,h=o*A-l*r,d=c*r-a*A,v=e*u+i*h+s*d;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return t[0]=u*_,t[1]=(s*c-l*i)*_,t[2]=(o*i-s*a)*_,t[3]=h*_,t[4]=(l*e-s*A)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*A-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let A=Math.cos(r),c=Math.sin(r);return this.set(i*A,i*c,-i*(A*a+c*o)+a+t,-s*c,s*A,-s*(-c*a+A*o)+o+e,0,0,1),this}scale(t,e){return Ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gl.makeScale(t,e)),this}rotate(t){return Ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gl.makeRotation(-t)),this}translate(t,e){return Ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},gl=new ne,bu=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Su=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hp(){let n={enabled:!0,workingColorSpace:Ca,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=As(s.r),s.g=As(s.g),s.b=As(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fs?Pa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ca]:{primaries:t,whitePoint:i,transfer:Pa,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Yn},outputColorSpaceConfig:{drawingBufferColorSpace:Yn}},[Yn]:{primaries:t,whitePoint:i,transfer:Ie,toXYZ:bu,fromXYZ:Su,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Yn}}}),n}var ue=Hp();function As(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ur(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _r,yA=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{_r===void 0&&(_r=Na("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=_r}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Na("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=As(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(As(e[i]/255)*255):e[i]=As(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Zp=0,Vr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=so(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(xl(s[a].image)):r.push(xl(s[a]))}else r=xl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function xl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?yA.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var Qp=0,vl=new k,Vn=class n extends Di{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Li,s=Li,r=Bn,a=us,o=Si,A=Gn,c=n.DEFAULT_ANISOTROPY,l=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=so(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=A,this.offset=new oe(0,0),this.repeat=new oe(1,1),this.center=new oe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vl).x}get height(){return this.source.getSize(vl).y}get depth(){return this.source.getSize(vl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gA:t.x=t.x-Math.floor(t.x);break;case Li:t.x=t.x<0?0:1;break;case xA:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gA:t.y=t.y-Math.floor(t.y);break;case Li:t.y=t.y<0?0:1;break;case xA:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=nh;Vn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,A=t.elements,c=A[0],l=A[4],u=A[8],h=A[1],d=A[5],v=A[9],_=A[2],p=A[6],f=A[10];if(Math.abs(l-h)<.01&&Math.abs(u-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(l+h)<.1&&Math.abs(u+_)<.1&&Math.abs(v+p)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,E=(d+1)/2,T=(f+1)/2,S=(l+h)/4,m=(u+_)/4,b=(v+p)/4;return R>E&&R>T?R<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(R),s=S/i,r=m/i):E>T?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=S/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=m/r,s=b/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-v)*(p-v)+(u-_)*(u-_)+(h-l)*(h-l));return Math.abs(M)<.001&&(M=1),this.x=(p-v)/M,this.y=(u-_)/M,this.z=(h-l)/M,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pe(this.x,t.x,e.x),this.y=pe(this.y,t.y,e.y),this.z=pe(this.z,t.z,e.z),this.w=pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pe(this.x,t,e),this.y=pe(this.y,t,e),this.z=pe(this.z,t,e),this.w=pe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_A=class extends Di{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Vn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Vr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xn=class extends _A{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},La=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var EA=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Te=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,A,c,l,u,h,d,v,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,A,c,l,u,h,d,v,_,p)}set(t,e,i,s,r,a,o,A,c,l,u,h,d,v,_,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=A,f[2]=c,f[6]=l,f[10]=u,f[14]=h,f[3]=d,f[7]=v,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Er.setFromMatrixColumn(t,0).length(),r=1/Er.setFromMatrixColumn(t,1).length(),a=1/Er.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),A=Math.cos(s),c=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*l,d=a*u,v=o*l,_=o*u;e[0]=A*l,e[4]=-A*u,e[8]=c,e[1]=d+v*c,e[5]=h-_*c,e[9]=-o*A,e[2]=_-h*c,e[6]=v+d*c,e[10]=a*A}else if(t.order==="YXZ"){let h=A*l,d=A*u,v=c*l,_=c*u;e[0]=h+_*o,e[4]=v*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*l,e[9]=-o,e[2]=d*o-v,e[6]=_+h*o,e[10]=a*A}else if(t.order==="ZXY"){let h=A*l,d=A*u,v=c*l,_=c*u;e[0]=h-_*o,e[4]=-a*u,e[8]=v+d*o,e[1]=d+v*o,e[5]=a*l,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*A}else if(t.order==="ZYX"){let h=a*l,d=a*u,v=o*l,_=o*u;e[0]=A*l,e[4]=v*c-d,e[8]=h*c+_,e[1]=A*u,e[5]=_*c+h,e[9]=d*c-v,e[2]=-c,e[6]=o*A,e[10]=a*A}else if(t.order==="YZX"){let h=a*A,d=a*c,v=o*A,_=o*c;e[0]=A*l,e[4]=_-h*u,e[8]=v*u+d,e[1]=u,e[5]=a*l,e[9]=-o*l,e[2]=-c*l,e[6]=d*u+v,e[10]=h-_*u}else if(t.order==="XZY"){let h=a*A,d=a*c,v=o*A,_=o*c;e[0]=A*l,e[4]=-u,e[8]=c*l,e[1]=h*u+_,e[5]=a*l,e[9]=d*u-v,e[2]=v*u-d,e[6]=o*l,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wp,t,qp)}lookAt(t,e,i){let s=this.elements;return Wn.subVectors(t,e),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),_s.crossVectors(i,Wn),_s.lengthSq()===0&&(Math.abs(i.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),_s.crossVectors(i,Wn)),_s.normalize(),Go.crossVectors(Wn,_s),s[0]=_s.x,s[4]=Go.x,s[8]=Wn.x,s[1]=_s.y,s[5]=Go.y,s[9]=Wn.y,s[2]=_s.z,s[6]=Go.z,s[10]=Wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],A=i[8],c=i[12],l=i[1],u=i[5],h=i[9],d=i[13],v=i[2],_=i[6],p=i[10],f=i[14],M=i[3],R=i[7],E=i[11],T=i[15],S=s[0],m=s[4],b=s[8],z=s[12],N=s[1],U=s[5],V=s[9],J=s[13],P=s[2],Z=s[6],X=s[10],W=s[14],K=s[3],G=s[7],tt=s[11],At=s[15];return r[0]=a*S+o*N+A*P+c*K,r[4]=a*m+o*U+A*Z+c*G,r[8]=a*b+o*V+A*X+c*tt,r[12]=a*z+o*J+A*W+c*At,r[1]=l*S+u*N+h*P+d*K,r[5]=l*m+u*U+h*Z+d*G,r[9]=l*b+u*V+h*X+d*tt,r[13]=l*z+u*J+h*W+d*At,r[2]=v*S+_*N+p*P+f*K,r[6]=v*m+_*U+p*Z+f*G,r[10]=v*b+_*V+p*X+f*tt,r[14]=v*z+_*J+p*W+f*At,r[3]=M*S+R*N+E*P+T*K,r[7]=M*m+R*U+E*Z+T*G,r[11]=M*b+R*V+E*X+T*tt,r[15]=M*z+R*J+E*W+T*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],A=t[9],c=t[13],l=t[2],u=t[6],h=t[10],d=t[14],v=t[3],_=t[7],p=t[11],f=t[15],M=A*d-c*h,R=o*d-c*u,E=o*h-A*u,T=a*d-c*l,S=a*h-A*l,m=a*u-o*l;return e*(_*M-p*R+f*E)-i*(v*M-p*T+f*S)+s*(v*R-_*T+f*m)-r*(v*E-_*S+p*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],A=t[2],c=t[6],l=t[10];return e*(a*l-o*c)-i*(r*l-o*A)+s*(r*c-a*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],A=t[6],c=t[7],l=t[8],u=t[9],h=t[10],d=t[11],v=t[12],_=t[13],p=t[14],f=t[15],M=e*o-i*a,R=e*A-s*a,E=e*c-r*a,T=i*A-s*o,S=i*c-r*o,m=s*c-r*A,b=l*_-u*v,z=l*p-h*v,N=l*f-d*v,U=u*p-h*_,V=u*f-d*_,J=h*f-d*p,P=M*J-R*V+E*U+T*N-S*z+m*b;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/P;return t[0]=(o*J-A*V+c*U)*Z,t[1]=(s*V-i*J-r*U)*Z,t[2]=(_*m-p*S+f*T)*Z,t[3]=(h*S-u*m-d*T)*Z,t[4]=(A*N-a*J-c*z)*Z,t[5]=(e*J-s*N+r*z)*Z,t[6]=(p*E-v*m-f*R)*Z,t[7]=(l*m-h*E+d*R)*Z,t[8]=(a*V-o*N+c*b)*Z,t[9]=(i*N-e*V-r*b)*Z,t[10]=(v*S-_*E+f*M)*Z,t[11]=(u*E-l*S-d*M)*Z,t[12]=(o*z-a*U-A*b)*Z,t[13]=(e*U-i*z+s*b)*Z,t[14]=(_*R-v*T-p*M)*Z,t[15]=(l*T-u*R+h*M)*Z,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,A=t.z,c=r*a,l=r*o;return this.set(c*a+i,c*o-s*A,c*A+s*o,0,c*o+s*A,l*o+i,l*A-s*a,0,c*A-s*o,l*A+s*a,r*A*A+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,A=e._w,c=r+r,l=a+a,u=o+o,h=r*c,d=r*l,v=r*u,_=a*l,p=a*u,f=o*u,M=A*c,R=A*l,E=A*u,T=i.x,S=i.y,m=i.z;return s[0]=(1-(_+f))*T,s[1]=(d+E)*T,s[2]=(v-R)*T,s[3]=0,s[4]=(d-E)*S,s[5]=(1-(h+f))*S,s[6]=(p+M)*S,s[7]=0,s[8]=(v+R)*m,s[9]=(p-M)*m,s[10]=(1-(h+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Er.set(s[0],s[1],s[2]).length(),o=Er.set(s[4],s[5],s[6]).length(),A=Er.set(s[8],s[9],s[10]).length();r<0&&(a=-a),vi.copy(this);let c=1/a,l=1/o,u=1/A;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=l,vi.elements[5]*=l,vi.elements[6]*=l,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,e.setFromRotationMatrix(vi),i.x=a,i.y=o,i.z=A,this}makePerspective(t,e,i,s,r,a,o=ri,A=!1){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),v,_;if(A)v=r/(a-r),_=a*r/(a-r);else if(o===ri)v=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===zr)v=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ri,A=!1){let c=this.elements,l=2/(e-t),u=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),v,_;if(A)v=1/(a-r),_=a/(a-r);else if(o===ri)v=-2/(a-r),_=-(a+r)/(a-r);else if(o===zr)v=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Er=new k,vi=new Te,Wp=new k(0,0,0),qp=new k(1,1,1),_s=new k,Go=new k,Wn=new k,wu=new Te,Iu=new ai,ls=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],A=s[1],c=s[5],l=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pe(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(A,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(pe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-pe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(pe(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return wu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Iu.setFromEuler(this),this.setFromQuaternion(Iu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ls.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yp=0,Tu=new k,br=new ai,is=new Te,ko=new k,_a=new k,Jp=new k,Xp=new ai,Ru=new k(1,0,0),Cu=new k(0,1,0),Pu=new k(0,0,1),Nu={type:"added"},jp={type:"removed"},Sr={type:"childadded",child:null},Ml={type:"childremoved",child:null},Cn=class n extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=so(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new ls,i=new ai,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Te},normalMatrix:{value:new ne}}),this.matrix=new Te,this.matrixWorld=new Te,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.multiply(br),this}rotateOnWorldAxis(t,e){return br.setFromAxisAngle(t,e),this.quaternion.premultiply(br),this}rotateX(t){return this.rotateOnAxis(Ru,t)}rotateY(t){return this.rotateOnAxis(Cu,t)}rotateZ(t){return this.rotateOnAxis(Pu,t)}translateOnAxis(t,e){return Tu.copy(t).applyQuaternion(this.quaternion),this.position.add(Tu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ru,t)}translateY(t){return this.translateOnAxis(Cu,t)}translateZ(t){return this.translateOnAxis(Pu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ko.copy(t):ko.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),_a.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(_a,ko,this.up):is.lookAt(ko,_a,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),br.setFromRotationMatrix(is),this.quaternion.premultiply(br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?($t("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nu),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):$t("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jp),Ml.child=t,this.dispatchEvent(Ml),Ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nu),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,t,Jp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_a,Xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let A=o.shapes;if(Array.isArray(A))for(let c=0,l=A.length;c<l;c++){let u=A[c];r(t.shapes,u)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let A=0,c=this.material.length;A<c;A++)o.push(r(t.materials,this.material[A]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let A=this.animations[o];s.animations.push(r(t.animations,A))}}if(e){let o=a(t.geometries),A=a(t.materials),c=a(t.textures),l=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),v=a(t.nodes);o.length>0&&(i.geometries=o),A.length>0&&(i.materials=A),c.length>0&&(i.textures=c),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){let A=[];for(let c in o){let l=o[c];delete l.metadata,A.push(l)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Cn.DEFAULT_UP=new k(0,1,0);Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ks=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Kp={type:"move"},kr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ks,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ks,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ks,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,A=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),f=this._getHandJoint(c,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=l.position.distanceTo(u.position),d=.02,v=.005;c.inputState.pinching&&h>d+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Kp)))}return o!==null&&(o.visible=s!==null),A!==null&&(A.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ks;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Es={h:0,s:0,l:0},Ho={h:0,s:0,l:0};function yl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ue.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ue.workingColorSpace){return this.r=t,this.g=e,this.b=i,ue.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ue.workingColorSpace){if(t=Vp(t,1),e=pe(e,0,1),i=pe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yl(a,r,t+1/3),this.g=yl(a,r,t),this.b=yl(a,r,t-1/3)}return ue.colorSpaceToWorking(this,s),this}setStyle(t,e=Yn){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){let i=Ld[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=As(t.r),this.g=As(t.g),this.b=As(t.b),this}copyLinearToSRGB(t){return this.r=Ur(t.r),this.g=Ur(t.g),this.b=Ur(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return ue.workingToColorSpace(Tn.copy(this),t),Math.round(pe(Tn.r*255,0,255))*65536+Math.round(pe(Tn.g*255,0,255))*256+Math.round(pe(Tn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ue.workingColorSpace){ue.workingToColorSpace(Tn.copy(this),e);let i=Tn.r,s=Tn.g,r=Tn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),A,c,l=(o+a)/2;if(o===a)A=0,c=0;else{let u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case i:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-i)/u+2;break;case r:A=(i-s)/u+4;break}A/=6}return t.h=A,t.s=c,t.l=l,t}getRGB(t,e=ue.workingColorSpace){return ue.workingToColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Yn){ue.workingToColorSpace(Tn.copy(this),t);let e=Tn.r,i=Tn.g,s=Tn.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Es),this.setHSL(Es.h+t,Es.s+e,Es.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Es),t.getHSL(Ho);let i=pl(Es.h,Ho.h,e),s=pl(Es.s,Ho.s,e),r=pl(Es.l,Ho.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Tn=new Rt;Rt.NAMES=Ld;var Da=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Hr=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ls,this.environmentIntensity=1,this.environmentRotation=new ls,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Mi=new k,ss=new k,_l=new k,rs=new k,wr=new k,Ir=new k,Lu=new k,El=new k,bl=new k,Sl=new k,wl=new He,Il=new He,Tl=new He,Is=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Mi.subVectors(t,e),s.cross(Mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Mi.subVectors(s,e),ss.subVectors(i,e),_l.subVectors(t,e);let a=Mi.dot(Mi),o=Mi.dot(ss),A=Mi.dot(_l),c=ss.dot(ss),l=ss.dot(_l),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(c*A-o*l)*h,v=(a*l-o*A)*h;return r.set(1-d-v,v,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,rs)===null?!1:rs.x>=0&&rs.y>=0&&rs.x+rs.y<=1}static getInterpolation(t,e,i,s,r,a,o,A){return this.getBarycoord(t,e,i,s,rs)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,rs.x),A.addScaledVector(a,rs.y),A.addScaledVector(o,rs.z),A)}static getInterpolatedAttribute(t,e,i,s,r,a){return wl.setScalar(0),Il.setScalar(0),Tl.setScalar(0),wl.fromBufferAttribute(t,e),Il.fromBufferAttribute(t,i),Tl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(wl,r.x),a.addScaledVector(Il,r.y),a.addScaledVector(Tl,r.z),a}static isFrontFacing(t,e,i,s){return Mi.subVectors(i,e),ss.subVectors(t,e),Mi.cross(ss).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Mi.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Mi.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;wr.subVectors(s,i),Ir.subVectors(r,i),El.subVectors(t,i);let A=wr.dot(El),c=Ir.dot(El);if(A<=0&&c<=0)return e.copy(i);bl.subVectors(t,s);let l=wr.dot(bl),u=Ir.dot(bl);if(l>=0&&u<=l)return e.copy(s);let h=A*u-l*c;if(h<=0&&A>=0&&l<=0&&A-l>0)return a=A/(A-l),e.copy(i).addScaledVector(wr,a);Sl.subVectors(t,r);let d=wr.dot(Sl),v=Ir.dot(Sl);if(v>=0&&d<=v)return e.copy(r);let _=d*c-A*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(i).addScaledVector(Ir,o);let p=l*v-d*u;if(p<=0&&u-l>=0&&d-v>=0)return Lu.subVectors(r,s),o=(u-l)/(u-l+(d-v)),e.copy(s).addScaledVector(Lu,o);let f=1/(p+_+h);return a=_*f,o=h*f,e.copy(i).addScaledVector(wr,a).addScaledVector(Ir,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Bi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,yi):yi.fromBufferAttribute(r,a),yi.applyMatrix4(t.matrixWorld),this.expandByPoint(yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Zo.copy(i.boundingBox)),Zo.applyMatrix4(t.matrixWorld),this.union(Zo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yi),yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ea),Qo.subVectors(this.max,Ea),Tr.subVectors(t.a,Ea),Rr.subVectors(t.b,Ea),Cr.subVectors(t.c,Ea),bs.subVectors(Rr,Tr),Ss.subVectors(Cr,Rr),Ys.subVectors(Tr,Cr);let e=[0,-bs.z,bs.y,0,-Ss.z,Ss.y,0,-Ys.z,Ys.y,bs.z,0,-bs.x,Ss.z,0,-Ss.x,Ys.z,0,-Ys.x,-bs.y,bs.x,0,-Ss.y,Ss.x,0,-Ys.y,Ys.x,0];return!Rl(e,Tr,Rr,Cr,Qo)||(e=[1,0,0,0,1,0,0,0,1],!Rl(e,Tr,Rr,Cr,Qo))?!1:(Wo.crossVectors(bs,Ss),e=[Wo.x,Wo.y,Wo.z],Rl(e,Tr,Rr,Cr,Qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(as),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},as=[new k,new k,new k,new k,new k,new k,new k,new k],yi=new k,Zo=new Bi,Tr=new k,Rr=new k,Cr=new k,bs=new k,Ss=new k,Ys=new k,Ea=new k,Qo=new k,Wo=new k,Js=new k;function Rl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Js.fromArray(n,r);let o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),A=t.dot(Js),c=e.dot(Js),l=i.dot(Js);if(Math.max(-Math.max(A,c,l),Math.min(A,c,l))>o)return!1}return!0}var on=new k,qo=new oe,$p=0,cn=class extends Di{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$p++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Id,this.updateRanges=[],this.gpuType=Ai,this.version=0,this._normalizationScale=t!==void 0?fh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)qo.fromBufferAttribute(this,e),qo.applyMatrix3(t),this.setXY(e,qo.x,qo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Gp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):kp(t,this.array)}};var Ba=class extends cn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ua=class extends cn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ke=class extends cn{constructor(t,e,i){super(new Float32Array(t),e,i)}},tm=new Bi,ba=new k,Cl=new k,Ts=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):tm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ba.subVectors(t,this.center);let e=ba.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ba,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ba.copy(t.center).add(Cl)),this.expandByPoint(ba.copy(t.center).sub(Cl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},em=0,si=new Te,Pl=new Cn,Pr=new k,qn=new Bi,Sa=new Bi,xn=new k,Pn=class n extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=so(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zp(t)?Ua:Ba)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return si.makeRotationFromQuaternion(t),this.applyMatrix4(si),this}rotateX(t){return si.makeRotationX(t),this.applyMatrix4(si),this}rotateY(t){return si.makeRotationY(t),this.applyMatrix4(si),this}rotateZ(t){return si.makeRotationZ(t),this.applyMatrix4(si),this}translate(t,e,i){return si.makeTranslation(t,e,i),this.applyMatrix4(si),this}scale(t,e,i){return si.makeScale(t,e,i),this.applyMatrix4(si),this}lookAt(t){return Pl.lookAt(t),Pl.updateMatrix(),this.applyMatrix4(Pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$t('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){$t("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Sa.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(qn.min,Sa.min),qn.expandByPoint(xn),xn.addVectors(qn.max,Sa.max),qn.expandByPoint(xn)):(qn.expandByPoint(Sa.min),qn.expandByPoint(Sa.max))}qn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(xn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],A=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)xn.fromBufferAttribute(o,c),A&&(Pr.fromBufferAttribute(t,c),xn.add(Pr)),s=Math.max(s,i.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$t('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){$t("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],A=[],c=new Uint8Array(i.count);for(let z=0;z<i.count;z++)o[z]=new k,A[z]=new k;let l=new k,u=new k,h=new k,d=new oe,v=new oe,_=new oe,p=new k,f=new k;function M(z,N,U){c[z]=c[N]=c[U]=1,l.fromBufferAttribute(i,z),u.fromBufferAttribute(i,N),h.fromBufferAttribute(i,U),d.fromBufferAttribute(r,z),v.fromBufferAttribute(r,N),_.fromBufferAttribute(r,U),u.sub(l),h.sub(l),v.sub(d),_.sub(d);let V=1/(v.x*_.y-_.x*v.y);isFinite(V)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(h,-v.y).multiplyScalar(V),f.copy(h).multiplyScalar(v.x).addScaledVector(u,-_.x).multiplyScalar(V),o[z].add(p),o[N].add(p),o[U].add(p),A[z].add(f),A[N].add(f),A[U].add(f))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let z=0,N=R.length;z<N;++z){let U=R[z],V=U.start,J=U.count;for(let P=V,Z=V+J;P<Z;P+=3)M(t.getX(P+0),t.getX(P+1),t.getX(P+2))}let E=new k,T=new k,S=new k,m=new k;function b(z){S.fromBufferAttribute(s,z),m.copy(S);let N=o[z];E.copy(N),E.sub(S.multiplyScalar(S.dot(N))).normalize(),T.crossVectors(m,N);let V=T.dot(A[z])<0?-1:1;a.setXYZW(z,E.x,E.y,E.z,V)}for(let z=0,N=i.count;z<N;++z)c[z]&&b(z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new cn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,A=new k,c=new k,l=new k,u=new k;if(t)for(let h=0,d=t.count;h<d;h+=3){let v=t.getX(h+0),_=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(i,v),A.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(l),A.add(l),c.add(l),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(_,A.x,A.y,A.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),i.setXYZ(h+0,l.x,l.y,l.z),i.setXYZ(h+1,l.x,l.y,l.z),i.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(o,A){let c=o.array,l=o.itemSize,u=o.normalized,h=new c.constructor(A.length*l),d=0,v=0;for(let _=0,p=A.length;_<p;_++){o.isInterleavedBufferAttribute?d=A[_]*o.data.stride+o.offset:d=A[_]*l;for(let f=0;f<l;f++)h[v++]=c[d++]}return new cn(h,l,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let A=s[o],c=t(A,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let A=[],c=r[o];for(let l=0,u=c.length;l<u;l++){let h=c[l],d=t(h,i);A.push(d)}e.morphAttributes[o]=A}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,A=a.length;o<A;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let c in A)A[c]!==void 0&&(t[c]=A[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let A in i){let c=i[A];t.data.attributes[A]=c.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let c=this.morphAttributes[A],l=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];l.push(d.toJSON(t.data))}l.length>0&&(s[A]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(e))}let r=t.morphAttributes;for(let c in r){let l=[],u=r[c];for(let h=0,d=u.length;h<d;h++)l.push(u[h].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,l=a.length;c<l;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Nl=new k,nm=new k,im=new ne,Jn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Nl.subVectors(i,e).cross(nm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Nl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||im.getNormalMatrix(t),s=this.coplanarPoint(Nl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sm=0,Rs=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sm++}),this.uuid=so(),this.name="",this.type="Material",this.blending=Jr,this.side=Bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yl,this.blendDst=Jl,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Fr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cA,this.stencilZFail=cA,this.stencilZPass=cA,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let A=r[o];delete A.metadata,a.push(A)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new oe().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new oe().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var os=new k,Ll=new k,Yo=new k,Jo=new k,Fa=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,os)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=os.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(os.copy(this.origin).addScaledVector(this.direction,e),os.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ll.copy(t).add(e).multiplyScalar(.5),Yo.copy(e).sub(t).normalize(),Jo.copy(this.origin).sub(Ll);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Yo),o=Jo.dot(this.direction),A=-Jo.dot(Yo),c=Jo.lengthSq(),l=Math.abs(1-a*a),u,h,d,v;if(l>0)if(u=a*A-o,h=a*o-A,v=r*l,u>=0)if(h>=-v)if(h<=v){let _=1/l;u*=_,h*=_,d=u*(u+a*h+2*o)+h*(a*u+h+2*A)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+c;else h<=-v?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-A),r),d=-u*u+h*(h+2*A)+c):h<=v?(u=0,h=Math.min(Math.max(-r,-A),r),d=h*(h+2*A)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-A),r),d=-u*u+h*(h+2*A)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ll).addScaledVector(Yo,h),d}intersectSphere(t,e){if(t.radius<0)return null;os.subVectors(t.center,this.origin);let i=os.dot(this.direction),s=os.dot(os)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,A=i+a;return A<0?null:o<0?this.at(A,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,A,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),l>=0?(r=(t.min.y-h.y)*l,a=(t.max.y-h.y)*l):(r=(t.max.y-h.y)*l,a=(t.min.y-h.y)*l),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,A=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,A=(t.min.z-h.z)*u),i>A||o>s)||((o>i||i!==i)&&(i=o),(A<s||s!==s)&&(s=A),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,os)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,A=o.x,c=o.y,l=o.z,u=t.x-a.x,h=t.y-a.y,d=t.z-a.z,v=e.x-a.x,_=e.y-a.y,p=e.z-a.z,f=i.x-a.x,M=i.y-a.y,R=i.z-a.z,E=Math.abs(A),T=Math.abs(c),S=Math.abs(l),m,b,z,N,U,V,J,P,Z,X,W,K;if(E>=T&&E>=S?(z=A,V=u,Z=v,K=f,A>=0?(m=c,b=l,N=h,U=d,J=_,P=p,X=M,W=R):(m=l,b=c,N=d,U=h,J=p,P=_,X=R,W=M)):T>=S?(z=c,V=h,Z=_,K=M,c>=0?(m=l,b=A,N=d,U=u,J=p,P=v,X=R,W=f):(m=A,b=l,N=u,U=d,J=v,P=p,X=f,W=R)):(z=l,V=d,Z=p,K=R,l>=0?(m=A,b=c,N=u,U=h,J=v,P=_,X=f,W=M):(m=c,b=A,N=h,U=u,J=_,P=v,X=M,W=f)),z===0)return null;let G=m/z,tt=b/z,At=1/z,Ct=N-G*V,Qt=U-tt*V,nt=J-G*Z,St=P-tt*Z,Pt=X-G*K,Gt=W-tt*K,wt=Pt*St-Gt*nt,qt=Ct*Gt-Qt*Pt,Ge=nt*Qt-St*Ct;if(s){if(wt<0||qt<0||Ge<0)return null}else if((wt<0||qt<0||Ge<0)&&(wt>0||qt>0||Ge>0))return null;let Ht=wt+qt+Ge;if(Ht===0)return null;let _e=At*(wt*V+qt*Z+Ge*K);return(Ht>0?_e<0:_e>0)?null:this.at(_e/Ht,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},oi=class extends Rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=GA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Du=new Te,Xs=new Fa,Xo=new Ts,Bu=new k,jo=new k,Ko=new k,$o=new k,Dl=new k,tA=new k,Uu=new k,eA=new k,We=class extends Cn{constructor(t=new Pn,e=new oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){tA.set(0,0,0);for(let A=0,c=r.length;A<c;A++){let l=o[A],u=r[A];l!==0&&(Dl.fromBufferAttribute(u,t),a?tA.addScaledVector(Dl,l):tA.addScaledVector(Dl.sub(e),l))}e.add(tA)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xo.copy(i.boundingSphere),Xo.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(Xo.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Xo,Bu)===null||Xs.origin.distanceToSquared(Bu)>(t.far-t.near)**2))&&(Du.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(Du),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,A=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,_=h.length;v<_;v++){let p=h[v],f=a[p.materialIndex],M=Math.max(p.start,d.start),R=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let E=M,T=R;E<T;E+=3){let S=o.getX(E),m=o.getX(E+1),b=o.getX(E+2);s=nA(this,f,t,i,c,l,u,S,m,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=v,f=_;p<f;p+=3){let M=o.getX(p),R=o.getX(p+1),E=o.getX(p+2);s=nA(this,a,t,i,c,l,u,M,R,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(a))for(let v=0,_=h.length;v<_;v++){let p=h[v],f=a[p.materialIndex],M=Math.max(p.start,d.start),R=Math.min(A.count,Math.min(p.start+p.count,d.start+d.count));for(let E=M,T=R;E<T;E+=3){let S=E,m=E+1,b=E+2;s=nA(this,f,t,i,c,l,u,S,m,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let v=Math.max(0,d.start),_=Math.min(A.count,d.start+d.count);for(let p=v,f=_;p<f;p+=3){let M=p,R=p+1,E=p+2;s=nA(this,a,t,i,c,l,u,M,R,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function rm(n,t,e,i,s,r,a,o){let A;if(t.side===En?A=i.intersectTriangle(a,r,s,!0,o):A=i.intersectTriangle(s,r,a,t.side===Bs,o),A===null)return null;eA.copy(o),eA.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(eA);return c<e.near||c>e.far?null:{distance:c,point:eA.clone(),object:n}}function nA(n,t,e,i,s,r,a,o,A,c){n.getVertexPosition(o,jo),n.getVertexPosition(A,Ko),n.getVertexPosition(c,$o);let l=rm(n,t,e,i,jo,Ko,$o,Uu);if(l){let u=new k;Is.getBarycoord(Uu,jo,Ko,$o,u),s&&(l.uv=Is.getInterpolatedAttribute(s,o,A,c,u,new oe)),r&&(l.uv1=Is.getInterpolatedAttribute(r,o,A,c,u,new oe)),a&&(l.normal=Is.getInterpolatedAttribute(a,o,A,c,u,new k),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let h={a:o,b:A,c,normal:new k,materialIndex:0};Is.getNormal(jo,Ko,$o,h.normal),l.face=h,l.barycoord=u}return l}var za=class extends Vn{constructor(t=null,e=1,i=1,s,r,a,o,A,c=vn,l=vn,u,h){super(null,a,o,A,c,l,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oa=class extends cn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Nr=new Te,Fu=new Te,iA=[],zu=new Bi,am=new Te,wa=new We,Ia=new Ts,Cs=class extends We{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Oa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,am)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Nr),zu.copy(t.boundingBox).applyMatrix4(Nr),this.boundingBox.union(zu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Nr),Ia.copy(t.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(Ia)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ia.copy(this.boundingSphere),Ia.applyMatrix4(i),t.ray.intersectsSphere(Ia)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),Fu.multiplyMatrices(i,Nr),wa.matrixWorld=Fu,wa.raycast(t,iA);for(let a=0,o=iA.length;a<o;a++){let A=iA[a];A.instanceId=r,A.object=this,e.push(A)}iA.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Oa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new za(new Float32Array(s*this.count),s,this.count,YA,Ai));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,A=s*t;return r[A]=o,r.set(i,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},js=new Ts,om=new oe(.5,.5),sA=new k,Ps=class{constructor(t=new Jn,e=new Jn,i=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ri,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],A=r[2],c=r[3],l=r[4],u=r[5],h=r[6],d=r[7],v=r[8],_=r[9],p=r[10],f=r[11],M=r[12],R=r[13],E=r[14],T=r[15];if(s[0].setComponents(c-a,d-l,f-v,T-M).normalize(),s[1].setComponents(c+a,d+l,f+v,T+M).normalize(),s[2].setComponents(c+o,d+u,f+_,T+R).normalize(),s[3].setComponents(c-o,d-u,f-_,T-R).normalize(),i)s[4].setComponents(A,h,p,E).normalize(),s[5].setComponents(c-A,d-h,f-p,T-E).normalize();else if(s[4].setComponents(c-A,d-h,f-p,T-E).normalize(),e===ri)s[5].setComponents(c+A,d+h,f+p,T+E).normalize();else if(e===zr)s[5].setComponents(A,h,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){js.center.set(0,0,0);let e=om.distanceTo(t.center);return js.radius=.7071067811865476+e,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(sA.x=s.normal.x>0?t.max.x:t.min.x,sA.y=s.normal.y>0?t.max.y:t.min.y,sA.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(sA)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ou=new Te,bA=class n{constructor(){this.coordinateSystem=ri,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ps),i[s].setFromProjectionMatrix(Ou,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ps),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Va=class extends Vn{constructor(t=[],e=sr,i,s,r,a,o,A,c,l){super(t,e,i,s,r,a,o,A,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var hs=class extends Vn{constructor(t,e,i=Ei,s,r,a,o=vn,A=vn,c,l=cs,u=1){if(l!==cs&&l!==ds)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,A,l,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Vr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ga=class extends hs{constructor(t,e=Ei,i=sr,s,r,a=vn,o=vn,A,c=cs){let l={width:t,height:t,depth:1},u=[l,l,l,l,l,l];super(t,t,e,i,s,r,a,o,A,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ka=class extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ui=class n extends Pn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let A=[],c=[],l=[],u=[],h=0,d=0;v("z","y","x",-1,-1,i,e,t,a,r,0),v("z","y","x",1,-1,i,e,-t,a,r,1),v("x","z","y",1,1,t,i,e,s,a,2),v("x","z","y",1,-1,t,i,-e,s,a,3),v("x","y","z",1,-1,t,e,i,s,r,4),v("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(A),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(u,2));function v(_,p,f,M,R,E,T,S,m,b,z){let N=E/m,U=T/b,V=E/2,J=T/2,P=S/2,Z=m+1,X=b+1,W=0,K=0,G=new k;for(let tt=0;tt<X;tt++){let At=tt*U-J;for(let Ct=0;Ct<Z;Ct++){let Qt=Ct*N-V;G[_]=Qt*M,G[p]=At*R,G[f]=P,c.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[f]=S>0?1:-1,l.push(G.x,G.y,G.z),u.push(Ct/m),u.push(1-tt/b),W+=1}}for(let tt=0;tt<b;tt++)for(let At=0;At<m;At++){let Ct=h+At+Z*tt,Qt=h+At+Z*(tt+1),nt=h+(At+1)+Z*(tt+1),St=h+(At+1)+Z*tt;A.push(Ct,Qt,St),A.push(Qt,nt,St),K+=6}o.addGroup(d,K,z),d+=K,h+=W}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var _i=class n extends Pn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:A};let c=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],h=[],d=[],v=0,_=[],p=i/2,f=0;M(),a===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(l),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2));function M(){let E=new k,T=new k,S=0,m=(e-t)/i;for(let b=0;b<=r;b++){let z=[],N=b/r,U=N*(e-t)+t;for(let V=0;V<=s;V++){let J=V/s,P=J*A+o,Z=Math.sin(P),X=Math.cos(P);T.x=U*Z,T.y=-N*i+p,T.z=U*X,u.push(T.x,T.y,T.z),E.set(Z,m,X).normalize(),h.push(E.x,E.y,E.z),d.push(J,1-N),z.push(v++)}_.push(z)}for(let b=0;b<s;b++)for(let z=0;z<r;z++){let N=_[z][b],U=_[z+1][b],V=_[z+1][b+1],J=_[z][b+1];(t>0||z!==0)&&(l.push(N,U,J),S+=3),(e>0||z!==r-1)&&(l.push(U,V,J),S+=3)}c.addGroup(f,S,0),f+=S}function R(E){let T=v,S=new oe,m=new k,b=0,z=E===!0?t:e,N=E===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,p*N,0),h.push(0,N,0),d.push(.5,.5),v++;let U=v;for(let V=0;V<=s;V++){let P=V/s*A+o,Z=Math.cos(P),X=Math.sin(P);m.x=z*X,m.y=p*N,m.z=z*Z,u.push(m.x,m.y,m.z),h.push(0,N,0),S.x=Z*.5+.5,S.y=X*.5*N+.5,d.push(S.x,S.y),v++}for(let V=0;V<s;V++){let J=T+V,P=U+V;E===!0?l.push(P,P+1,J):l.push(P+1,P,J),b+=3}c.addGroup(f,b,E===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zr=class n extends _i{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},SA=class n extends Pn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),l(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let R=new k,E=new k,T=new k;for(let S=0;S<e.length;S+=3)d(e[S+0],R),d(e[S+1],E),d(e[S+2],T),A(R,E,T,M)}function A(M,R,E,T){let S=T+1,m=[];for(let b=0;b<=S;b++){m[b]=[];let z=M.clone().lerp(E,b/S),N=R.clone().lerp(E,b/S),U=S-b;for(let V=0;V<=U;V++)V===0&&b===S?m[b][V]=z:m[b][V]=z.clone().lerp(N,V/U)}for(let b=0;b<S;b++)for(let z=0;z<2*(S-b)-1;z++){let N=Math.floor(z/2);z%2===0?(h(m[b][N+1]),h(m[b+1][N]),h(m[b][N])):(h(m[b][N+1]),h(m[b+1][N+1]),h(m[b+1][N]))}}function c(M){let R=new k;for(let E=0;E<r.length;E+=3)R.x=r[E+0],R.y=r[E+1],R.z=r[E+2],R.normalize().multiplyScalar(M),r[E+0]=R.x,r[E+1]=R.y,r[E+2]=R.z}function l(){let M=new k;for(let R=0;R<r.length;R+=3){M.x=r[R+0],M.y=r[R+1],M.z=r[R+2];let E=p(M)/2/Math.PI+.5,T=f(M)/Math.PI+.5;a.push(E,1-T)}v(),u()}function u(){for(let M=0;M<a.length;M+=6){let R=a[M+0],E=a[M+2],T=a[M+4],S=Math.max(R,E,T),m=Math.min(R,E,T);S>.9&&m<.1&&(R<.2&&(a[M+0]+=1),E<.2&&(a[M+2]+=1),T<.2&&(a[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function d(M,R){let E=M*3;R.x=t[E+0],R.y=t[E+1],R.z=t[E+2]}function v(){let M=new k,R=new k,E=new k,T=new k,S=new oe,m=new oe,b=new oe;for(let z=0,N=0;z<r.length;z+=9,N+=6){M.set(r[z+0],r[z+1],r[z+2]),R.set(r[z+3],r[z+4],r[z+5]),E.set(r[z+6],r[z+7],r[z+8]),S.set(a[N+0],a[N+1]),m.set(a[N+2],a[N+3]),b.set(a[N+4],a[N+5]),T.copy(M).add(R).add(E).divideScalar(3);let U=p(T);_(S,N+0,M,U),_(m,N+2,R,U),_(b,N+4,E,U)}}function _(M,R,E,T){T<0&&M.x===1&&(a[R]=M.x-1),E.x===0&&E.z===0&&(a[R]=T/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function f(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var $s=class n extends SA{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var jn=class n extends Pn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),A=Math.floor(s),c=o+1,l=A+1,u=t/o,h=e/A,d=[],v=[],_=[],p=[];for(let f=0;f<l;f++){let M=f*h-a;for(let R=0;R<c;R++){let E=R*u-r;v.push(E,-M,0),_.push(0,0,1),p.push(R/o),p.push(1-f/A)}}for(let f=0;f<A;f++)for(let M=0;M<o;M++){let R=M+c*f,E=M+c*(f+1),T=M+1+c*(f+1),S=M+1+c*f;d.push(R,E,S),d.push(E,T,S)}this.setIndex(d),this.setAttribute("position",new ke(v,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ha=class n extends Pn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],A=[],c=[],l=[],u=t,h=(e-t)/s,d=new k,v=new oe;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let f=r+p/i*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),A.push(d.x,d.y,d.z),c.push(0,0,1),v.x=(d.x/e+1)/2,v.y=(d.y/e+1)/2,l.push(v.x,v.y)}u+=h}for(let _=0;_<s;_++){let p=_*(i+1);for(let f=0;f<i;f++){let M=f+p,R=M,E=M+i+1,T=M+i+2,S=M+1;o.push(R,E,S),o.push(E,T,S)}}this.setIndex(o),this.setAttribute("position",new ke(A,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Za=class n extends Pn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let A=[],c=[],l=[],u=[],h=new k,d=new k,v=new k;for(let _=0;_<=i;_++){let p=a+_/i*o;for(let f=0;f<=s;f++){let M=f/s*r;d.x=(t+e*Math.cos(p))*Math.cos(M),d.y=(t+e*Math.cos(p))*Math.sin(M),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),h.x=t*Math.cos(M),h.y=t*Math.sin(M),v.subVectors(d,h).normalize(),l.push(v.x,v.y,v.z),u.push(f/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let f=(s+1)*_+p-1,M=(s+1)*(_-1)+p-1,R=(s+1)*(_-1)+p,E=(s+1)*_+p;A.push(f,M,E),A.push(M,R,E)}this.setIndex(A),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Vu(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Vu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Nn(n){let t={};for(let e=0;e<n.length;e++){let i=ar(n[e]);for(let s in i)t[s]=i[s]}return t}function Vu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Am(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ph(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ue.workingColorSpace}var Dd={clone:ar,merge:Nn},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Fi=class extends Rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=Am(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[i].value=new oe().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new He().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Te().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wA=class extends Fi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var tr=class extends Rs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tc,this.normalScale=new oe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ls,this.combine=GA,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},IA=class extends Rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},TA=class extends Rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Lr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function rA(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ns=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let A=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===A)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},RA=class extends Ns{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fl,endingEnd:Fl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],A=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zl:r=t,o=2*e-i;break;case Ol:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(A===void 0)switch(this.getSettings_().endingEnd){case zl:a=t,A=2*i-e;break;case Ol:a=1,A=i+s[1]-s[0];break;default:a=t-1,A=e}let c=(i-e)*.5,l=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(A-i),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=t*o,c=A-o,l=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,v=(i-e)/(s-e),_=v*v,p=_*v,f=-h*p+2*h*_-h*v,M=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*v+1,R=(-1-d)*p+(1.5+d)*_+.5*v,E=d*p-d*_;for(let T=0;T!==o;++T)r[T]=f*a[l+T]+M*a[c+T]+R*a[A+T]+E*a[u+T];return r}},CA=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=t*o,c=A-o,l=(i-e)/(s-e),u=1-l;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[A+h]*l;return r}},PA=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},NA=class extends Ns{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=t*o,c=A-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let v=(i-e)/(s-e),_=1-v;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[A+p]*v;return r}let h=o*2,d=t-1;for(let v=0;v!==o;++v){let _=a[c+v],p=a[A+v],f=d*h+v*2,M=u[f],R=u[f+1],E=t*h+v*2,T=l[E],S=l[E+1],m=um(i,e,M,T,s);r[v]=Bd(m,_,R,S,p)}return r}};function Bd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function hm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function um(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Bd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let A=hm(r,t,e,i,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-o/A))}return r}var Kn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),rA(t.settings)&&(i.settings={inTangents:Lr(t.settings.inTangents,Array),outTangents:Lr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new PA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new CA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new RA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new NA(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ra:e=this.InterpolantFactoryMethodDiscrete;break;case vA:e=this.InterpolantFactoryMethodLinear;break;case AA:e=this.InterpolantFactoryMethodSmooth;break;case Ul:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ra;case this.InterpolantFactoryMethodLinear:return vA;case this.InterpolantFactoryMethodSmooth:return AA;case this.InterpolantFactoryMethodBezier:return Ul}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;rA(this.settings)&&(Gu(this.settings.inTangents,t),Gu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;rA(this.settings)&&(ku(this.settings.inTangents,t),ku(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&($t("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&($t("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let A=i[o];if(typeof A=="number"&&isNaN(A)){$t("KeyframeTrack: Time is not a valid number.",this,o,A),t=!1;break}if(a!==null&&a>A){$t("KeyframeTrack: Out of order keys.",this,o,A,a),t=!1;break}a=A}if(s!==void 0&&Op(s))for(let o=0,A=s.length;o!==A;++o){let c=s[o];if(isNaN(c)){$t("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===AA,r=t.length-1,a=1;for(let o=1;o<r;++o){let A=!1,c=t[o],l=t[o+1];if(c!==l&&(o!==1||c!==t[0]))if(s)A=!0;else{let u=o*i,h=u-i,d=u+i;for(let v=0;v!==i;++v){let _=e[u+v];if(_!==e[h+v]||_!==e[d+v]){A=!0;break}}}if(A){if(o!==a){t[a]=t[o];let u=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,A=a*i,c=0;c!==i;++c)e[A+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,rA(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function ku(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Kn.prototype.ValueTypeName="";Kn.prototype.TimeBufferType=Float32Array;Kn.prototype.ValueBufferType=Float32Array;Kn.prototype.DefaultInterpolation=vA;var Ls=class extends Kn{constructor(t,e,i){super(t,e,i)}};Ls.prototype.ValueTypeName="bool";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Ra;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var LA=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}};LA.prototype.ValueTypeName="color";var DA=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}};DA.prototype.ValueTypeName="number";var BA=class extends Ns{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(i-e)/(s-e),c=t*o;for(let l=c+o;c!==l;c+=4)ai.slerpFlat(r,0,a,c-o,a,c,A);return r}},Qa=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new BA(this.times,this.values,this.getValueSize(),t)}};Qa.prototype.ValueTypeName="quaternion";Qa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ds=class extends Kn{constructor(t,e,i){super(t,e,i)}};Ds.prototype.ValueTypeName="string";Ds.prototype.ValueBufferType=Array;Ds.prototype.DefaultInterpolation=Ra;Ds.prototype.InterpolantFactoryMethodLinear=void 0;Ds.prototype.InterpolantFactoryMethodSmooth=void 0;var UA=class extends Kn{constructor(t,e,i,s){super(t,e,i,s)}};UA.prototype.ValueTypeName="vector";var FA=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,A,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),A?A(l):l},this.setURLModifier=function(l){return A=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],v=c[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ud=new FA,zA=class{constructor(t){this.manager=t!==void 0?t:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};zA.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wa=class extends Cn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Qr=class extends Wa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Bl=new Te,Hu=new k,Zu=new k,OA=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new oe(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new Te,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ps,this._frameExtents=new oe(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Bl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,A=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===zr||t.reversedDepth?e.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},aA=new k,oA=new ai,Ni=new k,qa=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Te,this.projectionMatrix=new Te,this.projectionMatrixInverse=new Te,this.coordinateSystem=ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(aA,oA,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aA,oA,Ni.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(aA,oA,Ni),Ni.x===1&&Ni.y===1&&Ni.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(aA,oA,Ni.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ws=new k,Qu=new oe,Wu=new oe,Rn=class extends qa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=MA*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return MA*2*Math.atan(Math.tan(fl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,Qu,Wu),e.subVectors(Wu,Qu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let A=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/A,e-=a.offsetY*i/c,s*=a.width/A,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ya=class extends qa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=l*this.view.offsetY,A=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vl=class extends OA{constructor(){super(new Ya(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wr=class extends Wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Cn.DEFAULT_UP),this.updateMatrix(),this.target=new Cn,this.shadow=new Vl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Dr=-90,Br=1,qr=class extends Cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(Dr,Br,t,e);s.layers=this.layers,this.add(s);let r=new Rn(Dr,Br,t,e);r.layers=this.layers,this.add(r);let a=new Rn(Dr,Br,t,e);a.layers=this.layers,this.add(a);let o=new Rn(Dr,Br,t,e);o.layers=this.layers,this.add(o);let A=new Rn(Dr,Br,t,e);A.layers=this.layers,this.add(A);let c=new Rn(Dr,Br,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,A]=e;for(let c of e)this.remove(c);if(t===ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===zr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,A,c,l]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(u,h,d),t.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},VA=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var mh="\\[\\]\\.:\\/",dm=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",fm="[^"+mh.replace("\\.","")+"]",pm=/((?:WC+[\/:])*)/.source.replace("WC",gh),mm=/(WCOD+)?/.source.replace("WCOD",fm),gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),xm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),vm=new RegExp("^"+pm+mm+gm+xm+"$"),Mm=["material","materials","bones","map"],Gl=class{constructor(t,e,i){let s=i||Oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Oe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=vm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Mm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let A=i(o.children);if(A)return A}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){$t("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){$t("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){$t("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){$t("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){$t("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){$t("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;$t("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){$t("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Oe.Composite=Gl;Oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Oe.prototype.GetterByBindingType=[Oe.prototype._getValue_direct,Oe.prototype._getValue_array,Oe.prototype._getValue_arrayElement,Oe.prototype._getValue_toArray];Oe.prototype.SetterByBindingTypeAndVersioning=[[Oe.prototype._setValue_direct,Oe.prototype._setValue_direct_setNeedsUpdate,Oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_array,Oe.prototype._setValue_array_setNeedsUpdate,Oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_arrayElement,Oe.prototype._setValue_arrayElement_setNeedsUpdate,Oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Oe.prototype._setValue_fromArray,Oe.prototype._setValue_fromArray_setNeedsUpdate,Oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dy=new Float32Array(1);var qu=new Te,Ja=class{constructor(t,e,i=0,s=1/0){this.ray=new Fa(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):$t("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return qu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(qu),this}intersectObject(t,e=!0,i=[]){return kl(t,this,i,e),i.sort(Yu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)kl(t[s],this,i,e);return i.sort(Yu),i}};function Yu(n,t){return n.distance-t.distance}function kl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)kl(r[a],t,e,!0)}}var Hl=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function xh(n,t,e,i){let s=ym(i);switch(e){case oh:return n*t;case YA:return n*t/s.components*s.byteLength;case JA:return n*t/s.components*s.byteLength;case Us:return n*t*2/s.components*s.byteLength;case XA:return n*t*2/s.components*s.byteLength;case Ah:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case jA:return n*t*4/s.components*s.byteLength;case Ka:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case to:case eo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case $A:case ec:return Math.max(n,16)*Math.max(t,8)/4;case KA:case tc:return Math.max(n,8)*Math.max(t,8)/2;case nc:case ic:case rc:case ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case sc:case no:case oc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case cc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case lc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case hc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case fc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case pc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case xc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case yc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case _c:case Ec:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Sc:case wc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case io:case Ic:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ym(n){switch(n){case Gn:case ih:return{byteLength:1,components:1};case jr:case sh:case bi:return{byteLength:2,components:1};case WA:case qA:return{byteLength:2,components:4};case Ei:case QA:case Ai:return{byteLength:4,components:1};case rh:case ah:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function rf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Em(n){let t=new WeakMap;function e(o,A){let c=o.array,l=o.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(A,h),n.bufferData(A,c,l),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,A,c){let l=A.array,u=A.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,l);else{u.sort((d,v)=>d.start-v.start);let h=0;for(let d=1;d<u.length;d++){let v=u[h],_=u[d];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++h,u[h]=_)}u.length=h+1;for(let d=0,v=u.length;d<v;d++){let _=u[d];n.bufferSubData(c,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let A=t.get(o);A&&(n.deleteBuffer(A.buffer),t.delete(o))}function a(o,A){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,A));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,A),c.version=o.version}}return{get:s,remove:r,update:a}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,wm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Nm=`#ifdef USE_BATCHING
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
#endif`,Lm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Um=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Fm=`#ifdef USE_IRIDESCENCE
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
#endif`,zm=`#ifdef USE_BUMPMAP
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qm=`#define PI 3.141592653589793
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
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$m="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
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
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,A0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,l0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,u0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,y0=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_0=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,S0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,w0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,T0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,N0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,L0=`#if defined( USE_POINTS_UV )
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
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,B0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,U0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,F0=`#if defined( USE_MORPHCOLORS )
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
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,O0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,k0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,H0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Q0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,W0=`#ifdef USE_NORMALMAP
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
#endif`,q0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,j0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,K0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ag=`float getShadowMask() {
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
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ug=`#ifdef USE_SKINNING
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
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#ifdef USE_TRANSMISSION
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
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_g=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Ng=`#define DISTANCE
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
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
}`,Ug=`uniform vec3 diffuse;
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
}`,Fg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Og=`#define LAMBERT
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
}`,Vg=`#define LAMBERT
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
}`,Gg=`#define MATCAP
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
}`,kg=`#define MATCAP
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
}`,Hg=`#define NORMAL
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
}`,Zg=`#define NORMAL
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
}`,Qg=`#define PHONG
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
}`,Wg=`#define PHONG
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
}`,qg=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
}`,Jg=`#define TOON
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
}`,Xg=`#define TOON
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
}`,jg=`uniform float size;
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
}`,Kg=`uniform vec3 diffuse;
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
}`,$g=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,ex=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,Ae={alphahash_fragment:bm,alphahash_pars_fragment:Sm,alphamap_fragment:wm,alphamap_pars_fragment:Im,alphatest_fragment:Tm,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Pm,batching_pars_vertex:Nm,batching_vertex:Lm,begin_vertex:Dm,beginnormal_vertex:Bm,bsdfs:Um,iridescence_fragment:Fm,bumpmap_pars_fragment:zm,clipping_planes_fragment:Om,clipping_planes_pars_fragment:Vm,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:km,color_fragment:Hm,color_pars_fragment:Zm,color_pars_vertex:Qm,color_vertex:Wm,common:qm,defaultnormal_vertex:Ym,displacementmap_pars_vertex:Jm,displacementmap_vertex:Xm,emissivemap_fragment:jm,emissivemap_pars_fragment:Km,colorspace_fragment:$m,colorspace_pars_fragment:t0,envmap_fragment:e0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:p0,envmap_vertex:r0,fog_vertex:a0,fog_pars_vertex:o0,fog_fragment:A0,fog_pars_fragment:c0,gradientmap_pars_fragment:l0,lightmap_pars_fragment:h0,lights_lambert_fragment:u0,lights_lambert_pars_fragment:d0,lights_pars_begin:f0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:x0,lights_phong_pars_fragment:v0,lights_physical_fragment:M0,lights_physical_pars_fragment:y0,lights_fragment_begin:_0,lights_fragment_maps:E0,lights_fragment_end:b0,lightprobes_pars_fragment:S0,logdepthbuf_fragment:w0,logdepthbuf_pars_fragment:I0,logdepthbuf_pars_vertex:T0,logdepthbuf_vertex:R0,map_fragment:C0,map_pars_fragment:P0,map_particle_fragment:N0,map_particle_pars_fragment:L0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:B0,morphinstance_vertex:U0,morphcolor_vertex:F0,morphnormal_vertex:z0,morphtarget_pars_vertex:O0,morphtarget_vertex:V0,normal_fragment_begin:G0,normal_fragment_maps:k0,normal_pars_fragment:H0,normal_pars_vertex:Z0,normal_vertex:Q0,normalmap_pars_fragment:W0,clearcoat_normal_fragment_begin:q0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:X0,opaque_fragment:j0,packing:K0,premultiplied_alpha_fragment:$0,project_vertex:tg,dithering_fragment:eg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:ag,shadowmap_vertex:og,shadowmask_pars_fragment:Ag,skinbase_vertex:cg,skinning_pars_vertex:lg,skinning_vertex:hg,skinnormal_vertex:ug,specularmap_fragment:dg,specularmap_pars_fragment:fg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:xg,uv_pars_fragment:vg,uv_pars_vertex:Mg,uv_vertex:yg,worldpos_vertex:_g,background_vert:Eg,background_frag:bg,backgroundCube_vert:Sg,backgroundCube_frag:wg,cube_vert:Ig,cube_frag:Tg,depth_vert:Rg,depth_frag:Cg,distance_vert:Pg,distance_frag:Ng,equirect_vert:Lg,equirect_frag:Dg,linedashed_vert:Bg,linedashed_frag:Ug,meshbasic_vert:Fg,meshbasic_frag:zg,meshlambert_vert:Og,meshlambert_frag:Vg,meshmatcap_vert:Gg,meshmatcap_frag:kg,meshnormal_vert:Hg,meshnormal_frag:Zg,meshphong_vert:Qg,meshphong_frag:Wg,meshphysical_vert:qg,meshphysical_frag:Yg,meshtoon_vert:Jg,meshtoon_frag:Xg,points_vert:jg,points_frag:Kg,shadow_vert:$g,shadow_frag:tx,sprite_vert:ex,sprite_frag:nx},It={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new oe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new oe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},Gi={basic:{uniforms:Nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:Ae.meshbasic_vert,fragmentShader:Ae.meshbasic_frag},lambert:{uniforms:Nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:Ae.meshlambert_vert,fragmentShader:Ae.meshlambert_frag},phong:{uniforms:Nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphong_vert,fragmentShader:Ae.meshphong_frag},standard:{uniforms:Nn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag},toon:{uniforms:Nn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Ae.meshtoon_vert,fragmentShader:Ae.meshtoon_frag},matcap:{uniforms:Nn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:Ae.meshmatcap_vert,fragmentShader:Ae.meshmatcap_frag},points:{uniforms:Nn([It.points,It.fog]),vertexShader:Ae.points_vert,fragmentShader:Ae.points_frag},dashed:{uniforms:Nn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ae.linedashed_vert,fragmentShader:Ae.linedashed_frag},depth:{uniforms:Nn([It.common,It.displacementmap]),vertexShader:Ae.depth_vert,fragmentShader:Ae.depth_frag},normal:{uniforms:Nn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:Ae.meshnormal_vert,fragmentShader:Ae.meshnormal_frag},sprite:{uniforms:Nn([It.sprite,It.fog]),vertexShader:Ae.sprite_vert,fragmentShader:Ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ae.background_vert,fragmentShader:Ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:Ae.backgroundCube_vert,fragmentShader:Ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ae.cube_vert,fragmentShader:Ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ae.equirect_vert,fragmentShader:Ae.equirect_frag},distance:{uniforms:Nn([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ae.distance_vert,fragmentShader:Ae.distance_frag},shadow:{uniforms:Nn([It.lights,It.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Ae.shadow_vert,fragmentShader:Ae.shadow_frag}};Gi.physical={uniforms:Nn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new oe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new oe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new oe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:Ae.meshphysical_vert,fragmentShader:Ae.meshphysical_frag};var Cc={r:0,b:0,g:0},ix=new Te,af=new ne;af.set(-1,0,0,0,1,0,0,0,1);function sx(n,t,e,i,s,r){let a=new Rt(0),o=s===!0?0:1,A,c,l=null,u=0,h=null;function d(M){let R=M.isScene===!0?M.background:null;if(R&&R.isTexture){let E=M.backgroundBlurriness>0;R=t.get(R,E)}return R}function v(M){let R=!1,E=d(M);E===null?p(a,o):E&&E.isColor&&(p(E,1),R=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||R)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,R){let E=d(R);E&&E.isCubeTexture?(c===void 0&&(c=new We(new Ui(1,1,1),new Fi({name:"BackgroundCubeMaterial",uniforms:ar(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(R.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(af),c.material.toneMapped=ue.getTransfer(E.colorSpace)!==Ie,(l!==E||u!==E.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,l=E,u=E.version,h=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(A===void 0&&(A=new We(new jn(2,2),new Fi({name:"BackgroundMaterial",uniforms:ar(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(A)),A.material.uniforms.t2D.value=E,A.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,A.material.toneMapped=ue.getTransfer(E.colorSpace)!==Ie,E.matrixAutoUpdate===!0&&E.updateMatrix(),A.material.uniforms.uvTransform.value.copy(E.matrix),(l!==E||u!==E.version||h!==n.toneMapping)&&(A.material.needsUpdate=!0,l=E,u=E.version,h=n.toneMapping),A.layers.enableAll(),M.unshift(A,A.geometry,A.material,0,0,null))}function p(M,R){M.getRGB(Cc,ph(n)),e.buffers.color.setClear(Cc.r,Cc.g,Cc.b,R,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,R=1){a.set(M),o=R,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:v,addToRenderList:_,dispose:f}}function rx(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(U,V,J,P,Z){let X=!1,W=u(U,P,J,V);r!==W&&(r=W,c(r.object)),X=d(U,P,J,Z),X&&v(U,P,J,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,E(U,V,J,P),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function A(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function l(U){return n.deleteVertexArray(U)}function u(U,V,J,P){let Z=P.wireframe===!0,X=i[V.id];X===void 0&&(X={},i[V.id]=X);let W=U.isInstancedMesh===!0?U.id:0,K=X[W];K===void 0&&(K={},X[W]=K);let G=K[J.id];G===void 0&&(G={},K[J.id]=G);let tt=G[Z];return tt===void 0&&(tt=h(A()),G[Z]=tt),tt}function h(U){let V=[],J=[],P=[];for(let Z=0;Z<e;Z++)V[Z]=0,J[Z]=0,P[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:J,attributeDivisors:P,object:U,attributes:{},index:null}}function d(U,V,J,P){let Z=r.attributes,X=V.attributes,W=0,K=J.getAttributes();for(let G in K)if(K[G].location>=0){let At=Z[G],Ct=X[G];if(Ct===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(Ct=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(Ct=U.instanceColor)),At===void 0||At.attribute!==Ct||Ct&&At.data!==Ct.data)return!0;W++}return r.attributesNum!==W||r.index!==P}function v(U,V,J,P){let Z={},X=V.attributes,W=0,K=J.getAttributes();for(let G in K)if(K[G].location>=0){let At=X[G];At===void 0&&(G==="instanceMatrix"&&U.instanceMatrix&&(At=U.instanceMatrix),G==="instanceColor"&&U.instanceColor&&(At=U.instanceColor));let Ct={};Ct.attribute=At,At&&At.data&&(Ct.data=At.data),Z[G]=Ct,W++}r.attributes=Z,r.attributesNum=W,r.index=P}function _(){let U=r.newAttributes;for(let V=0,J=U.length;V<J;V++)U[V]=0}function p(U){f(U,0)}function f(U,V){let J=r.newAttributes,P=r.enabledAttributes,Z=r.attributeDivisors;J[U]=1,P[U]===0&&(n.enableVertexAttribArray(U),P[U]=1),Z[U]!==V&&(n.vertexAttribDivisor(U,V),Z[U]=V)}function M(){let U=r.newAttributes,V=r.enabledAttributes;for(let J=0,P=V.length;J<P;J++)V[J]!==U[J]&&(n.disableVertexAttribArray(J),V[J]=0)}function R(U,V,J,P,Z,X,W){W===!0?n.vertexAttribIPointer(U,V,J,Z,X):n.vertexAttribPointer(U,V,J,P,Z,X)}function E(U,V,J,P){_();let Z=P.attributes,X=J.getAttributes(),W=V.defaultAttributeValues;for(let K in X){let G=X[K];if(G.location>=0){let tt=Z[K];if(tt===void 0&&(K==="instanceMatrix"&&U.instanceMatrix&&(tt=U.instanceMatrix),K==="instanceColor"&&U.instanceColor&&(tt=U.instanceColor)),tt!==void 0){let At=tt.normalized,Ct=tt.itemSize,Qt=t.get(tt);if(Qt===void 0)continue;let nt=Qt.buffer,St=Qt.type,Pt=Qt.bytesPerElement,Gt=St===n.INT||St===n.UNSIGNED_INT||tt.gpuType===QA;if(tt.isInterleavedBufferAttribute){let wt=tt.data,qt=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,Ge=tt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let Ht=0;Ht<G.locationSize;Ht++)f(G.location+Ht,wt.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Ht=0;Ht<G.locationSize;Ht++)p(G.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let Ht=0;Ht<G.locationSize;Ht++)R(G.location+Ht,Ct/G.locationSize,St,At,qt*Pt,(Ge+Ct/G.locationSize*Ht)*Pt,Gt)}else{if(tt.isInstancedBufferAttribute){for(let wt=0;wt<G.locationSize;wt++)f(G.location+wt,tt.meshPerAttribute);U.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let wt=0;wt<G.locationSize;wt++)p(G.location+wt);n.bindBuffer(n.ARRAY_BUFFER,nt);for(let wt=0;wt<G.locationSize;wt++)R(G.location+wt,Ct/G.locationSize,St,At,Ct*Pt,Ct/G.locationSize*wt*Pt,Gt)}}else if(W!==void 0){let At=W[K];if(At!==void 0)switch(At.length){case 2:n.vertexAttrib2fv(G.location,At);break;case 3:n.vertexAttrib3fv(G.location,At);break;case 4:n.vertexAttrib4fv(G.location,At);break;default:n.vertexAttrib1fv(G.location,At)}}}}M()}function T(){z();for(let U in i){let V=i[U];for(let J in V){let P=V[J];for(let Z in P){let X=P[Z];for(let W in X)l(X[W].object),delete X[W];delete P[Z]}}delete i[U]}}function S(U){if(i[U.id]===void 0)return;let V=i[U.id];for(let J in V){let P=V[J];for(let Z in P){let X=P[Z];for(let W in X)l(X[W].object),delete X[W];delete P[Z]}}delete i[U.id]}function m(U){for(let V in i){let J=i[V];for(let P in J){let Z=J[P];if(Z[U.id]===void 0)continue;let X=Z[U.id];for(let W in X)l(X[W].object),delete X[W];delete Z[U.id]}}}function b(U){for(let V in i){let J=i[V],P=U.isInstancedMesh===!0?U.id:0,Z=J[P];if(Z!==void 0){for(let X in Z){let W=Z[X];for(let K in W)l(W[K].object),delete W[K];delete Z[X]}delete J[P],Object.keys(J).length===0&&delete i[V]}}}function z(){N(),a=!0,r!==s&&(r=s,c(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:z,resetDefaultState:N,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function ax(n,t,e){let i;function s(A){i=A}function r(A,c){n.drawArrays(i,A,c),e.update(c,i,1)}function a(A,c,l){l!==0&&(n.drawArraysInstanced(i,A,c,l),e.update(c,i,l))}function o(A,c,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,A,0,c,0,l);let h=0;for(let d=0;d<l;d++)h+=c[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ox(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Si&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let b=m===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Gn&&m!==Ai&&!b&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function A(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=A(c);l!==c&&(Yt("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),R=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:M,maxVaryings:R,maxFragmentUniforms:E,maxSamples:T,samples:S}}function Ax(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Jn,o=new ne,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=l(u,h,0)},this.setState=function(u,h,d){let v=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||v===null||v.length===0||r&&!p)r?l(null):c();else{let M=r?0:i,R=M*4,E=f.clippingState||null;A.value=E,E=l(v,h,R,d);for(let T=0;T!==R;++T)E[T]=e[T];f.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){A.value!==e&&(A.value=e,A.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(u,h,d,v){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=A.value,v!==!0||p===null){let f=d+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<f)&&(p=new Float32Array(f));for(let R=0,E=d;R!==_;++R,E+=4)a.copy(u[R]).applyMatrix4(M,o),a.normal.toArray(p,E),p[E+3]=a.constant}A.value=p,A.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var oo=class extends Xn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Va(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ui(5,5,5),r=new Fi({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:nr});r.uniforms.tEquirect.value=e;let a=new We(s,r),o=e.minFilter;return e.minFilter===us&&(e.minFilter=Bn),new qr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Fd=256,cx=3,lx=20,of=256,Af=16,hx=3,ux=new k,dx=new Rt,Nc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qr(1,10,null),this._boxMesh=new We(new Ui(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=ux}=r,A=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,h=A.autoClearColor,d=A.autoClearDepth,v=A.autoClearStencil,_=t.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,_===null&&(t.background=A.getClearColor(dx));let p=new qr(i,s,l);return p.position.copy(o),p.update(A,t),A.autoClear=u,A.autoClearColor=h,A.autoClearDepth=d,A.autoClearStencil=v,t.background=_,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Fd,Nd(t))}_fromTexture(t,e){t.mapping===sr||t.mapping===Xr?this._setSize(t.image.length===0?Fd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=zd(t,!1,!1),i=Math.log2(t)-cx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=zd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===sr||t.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Od()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=fx(),this._integrationMaterial=px());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Af);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-hx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let A=o>0?Math.log2(e)+.5*Math.log2(6/(of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=A,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=mx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function zd(n,t,e){return new oo(n,{minFilter:us,generateMipmaps:t,type:bi,colorSpace:Ca,depthBuffer:e})}function Ao(n,t,e){return new Fi({name:n,uniforms:t,vertexShader:Ae.cube_vert,fragmentShader:e,side:En,blending:nr,depthTest:!1,depthWrite:!1})}function fx(){return Ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${of}u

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
	`)}function px(){return Ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Af}},`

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
	`)}function mx(){return Ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${lx}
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
	`)}function Od(){return Ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vd(){return Ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===kA||d===HA)if(t.has(h)){let v=t.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let _=new oo(v.height);return _.fromEquirectangularTexture(n,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,v=d===kA||d===HA,_=d===sr||d===Xr;if(v||_){let p=e.get(h),f=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Nc(n)),p=v?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let M=h.image;return v&&M&&M.height>0||_&&M&&A(M)?(i===null&&(i=new Nc(n)),p=v?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",l),p.texture):null}}}return h}function o(h,d){return d===kA?h.mapping=sr:d===HA&&(h.mapping=Xr),h}function A(h){let d=0,v=6;for(let _=0;_<v;_++)h[_]!==void 0&&d++;return d===v}function c(h){let d=h.target;d.removeEventListener("dispose",c);let v=t.get(d);v!==void 0&&(t.delete(d),v.dispose())}function l(h){let d=h.target;d.removeEventListener("dispose",l);let v=e.get(d);v!==void 0&&(e.delete(d),v.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function xx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ta("WebGLRenderer: "+i+" extension not supported."),s}}}function vx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){A(v.target)}function A(v){v.index!==null&&t.remove(v.index);for(let p in v.attributes)t.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let _=r.get(v);_&&(t.remove(_),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function l(v){let _=v.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function u(v){let _=v.index,p=v.attributes.position,f=0;if(p===void 0)return;let M=_!==null?_.array.length:p.array.length/3-1,R=p.count>=65535?Ua:Ba,E=new R(Math.ceil(M/3)*6,1),T=E.array;if(_!==null){let m=_.array;f=_.version;for(let b=0,z=0;b<M;b+=3){let N=m[b+0],U=m[b+1],V=m[b+2];T[z++]=N,T[z++]=U,T[z++]=U,T[z++]=V,T[z++]=V,T[z++]=N}}else{f=p.version;for(let m=0,b=0;m<M;m+=3){let z=m+0,N=m+1,U=m+2;T[b++]=z,T[b++]=N,T[b++]=N,T[b++]=U,T[b++]=U,T[b++]=z}}E.version=f;let S=r.get(v);S&&t.remove(S),r.set(v,E)}function h(v){let _=r.get(v);if(_){let p=v.index;p!==null&&_.version<p.version&&u(v)}else u(v);return r.get(v)}function d(){for(let v in s){let _=s[v].deref();_!==void 0&&A(_)}}return{get:c,update:l,getWireframeAttribute:h,dispose:d}}function Mx(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function A(u,h){n.drawElements(i,h,r,u*a),e.update(h,i,1)}function c(u,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,u*a,d),e.update(h,i,d))}function l(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=h[p];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=A,this.renderInstances=c,this.renderMultiDraw=l}function yx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:$t("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function _x(n,t,e){let i=new WeakMap,s=new He;function r(a,o,A){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,h=i.get(o);if(h===void 0||h.count!==u){let z=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",z)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],R=0;d===!0&&(R=1),v===!0&&(R=2),_===!0&&(R=3);let E=o.attributes.position.count*R,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*T*4*u),m=new La(S,E,T,u);m.type=Ai,m.needsUpdate=!0;let b=R*4;for(let N=0;N<u;N++){let U=p[N],V=f[N],J=M[N],P=E*T*4*N;for(let Z=0;Z<U.count;Z++){let X=Z*b;d===!0&&(s.fromBufferAttribute(U,Z),S[P+X+0]=s.x,S[P+X+1]=s.y,S[P+X+2]=s.z,S[P+X+3]=0),v===!0&&(s.fromBufferAttribute(V,Z),S[P+X+4]=s.x,S[P+X+5]=s.y,S[P+X+6]=s.z,S[P+X+7]=0),_===!0&&(s.fromBufferAttribute(J,Z),S[P+X+8]=s.x,S[P+X+9]=s.y,S[P+X+10]=s.z,S[P+X+11]=J.itemSize===4?s.w:1)}}h={count:u,texture:m,size:new oe(E,T)},i.set(o,h),o.addEventListener("dispose",z)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)A.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let v=o.morphTargetsRelative?1:1-d;A.getUniforms().setValue(n,"morphTargetBaseInfluence",v),A.getUniforms().setValue(n,"morphTargetInfluences",c)}A.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),A.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function Ex(n,t,e,i,s){let r=new WeakMap;function a(c){let l=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",A)===!1&&c.addEventListener("dispose",A),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function A(c){let l=c.target;l.removeEventListener("dispose",A),i.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}var bx={[Xl]:"LINEAR_TONE_MAPPING",[jl]:"REINHARD_TONE_MAPPING",[Kl]:"CINEON_TONE_MAPPING",[Xa]:"ACES_FILMIC_TONE_MAPPING",[th]:"AGX_TONE_MAPPING",[eh]:"NEUTRAL_TONE_MAPPING",[$l]:"CUSTOM_TONE_MAPPING"};function Sx(n,t,e,i,s,r){let a=new Xn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,A=null,c=null,l=new Pn;l.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ke([0,2,0,0,2,0],2));let u=new wA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new We(l,u),d=new Ya(-1,1,1,-1,0,1),v=null,_=null,p=!1,f,M=null,R=[],E=!1;this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),A!==null&&A.setSize(T,S);for(let m=0;m<R.length;m++){let b=R[m];b.setSize&&b.setSize(T,S)}},this.setEffects=function(T){R=T,E=R.length>0&&R[0].isRenderPass===!0;let S=a.width,m=a.height;R.length>0&&o===null&&(o=new Xn(S,m,{type:bi,depthBuffer:!1,stencilBuffer:!1}),A=new Xn(S,m,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&R.some(z=>z.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new hs(S,m),r===!0&&(c.format=ds,c.type=rr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let z=0;z<R.length;z++){let N=R[z];N.setSize&&N.setSize(S,m),b&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(c)}},this.begin=function(T,S){if(p||T.toneMapping===Oi&&R.length===0)return!1;if(M=S,S!==null){let m=S.width,b=S.height;(a.width!==m||a.height!==b)&&this.setSize(m,b)}return E===!1&&T.setRenderTarget(a),f=T.toneMapping,T.toneMapping=Oi,!0},this.hasRenderPass=function(){return E},this.end=function(T,S){T.toneMapping=f,p=!0;let m=a,b=o;for(let z=0;z<R.length;z++){let N=R[z];N.enabled!==!1&&(N.render(T,b,m,S),N.needsSwap!==!1&&(m=b,b=b===o?A:o))}if(v!==T.outputColorSpace||_!==T.toneMapping){v=T.outputColorSpace,_=T.toneMapping,u.defines={},ue.getTransfer(v)===Ie&&(u.defines.SRGB_TRANSFER="");let z=bx[_];z&&(u.defines[z]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=m.texture,T.setRenderTarget(M),T.render(h,d),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),A!==null&&A.dispose(),l.dispose(),u.dispose()}}var cf=new Vn,lf=new hs(1,1),hf=new Ga(1),uf=new La,df=new EA,ff=new Va,Gd=[],kd=[],Hd=new Float32Array(16),Zd=new Float32Array(9),Qd=new Float32Array(4);function $r(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Gd[s];if(r===void 0&&(r=new Float32Array(s),Gd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function ln(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function hn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Dc(n,t){let e=kd[t];e===void 0&&(e=new Int32Array(t),kd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function wx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2fv(this.addr,t),hn(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ln(e,t))return;n.uniform3fv(this.addr,t),hn(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4fv(this.addr,t),hn(e,t)}}function Cx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,i))return;Qd.set(i),n.uniformMatrix2fv(this.addr,!1,Qd),hn(e,i)}}function Px(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,i))return;Zd.set(i),n.uniformMatrix3fv(this.addr,!1,Zd),hn(e,i)}}function Nx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(ln(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),hn(e,t)}else{if(ln(e,i))return;Hd.set(i),n.uniformMatrix4fv(this.addr,!1,Hd),hn(e,i)}}function Lx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Dx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2iv(this.addr,t),hn(e,t)}}function Bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3iv(this.addr,t),hn(e,t)}}function Ux(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4iv(this.addr,t),hn(e,t)}}function Fx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function zx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ln(e,t))return;n.uniform2uiv(this.addr,t),hn(e,t)}}function Ox(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ln(e,t))return;n.uniform3uiv(this.addr,t),hn(e,t)}}function Vx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ln(e,t))return;n.uniform4uiv(this.addr,t),hn(e,t)}}function Bc(n){return n.version===0&&(n.compareFunction=hh,n.needsUpdate=!0),n}function Gx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Bc(lf):r=cf,e.setTexture2D(t||r,s)}function kx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||df,s)}function Hx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Bc(hf):r=ff,e.setTextureCube(t||r,s)}function Zx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||uf,s)}function Qx(n){switch(n){case 5126:return wx;case 35664:return Ix;case 35665:return Tx;case 35666:return Rx;case 35674:return Cx;case 35675:return Px;case 35676:return Nx;case 5124:case 35670:return Lx;case 35667:case 35671:return Dx;case 35668:case 35672:return Bx;case 35669:case 35673:return Ux;case 5125:return Fx;case 36294:return zx;case 36295:return Ox;case 36296:return Vx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return kx;case 35680:case 36300:case 36308:case 36293:return Hx;case 36289:case 36303:case 36311:case 36292:return Zx}}function Wx(n,t){n.uniform1fv(this.addr,t)}function qx(n,t){let e=$r(t,this.size,2);n.uniform2fv(this.addr,e)}function Yx(n,t){let e=$r(t,this.size,3);n.uniform3fv(this.addr,e)}function Jx(n,t){let e=$r(t,this.size,4);n.uniform4fv(this.addr,e)}function Xx(n,t){let e=$r(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function jx(n,t){let e=$r(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Kx(n,t){let e=$r(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function $x(n,t){n.uniform1iv(this.addr,t)}function tv(n,t){n.uniform2iv(this.addr,t)}function ev(n,t){n.uniform3iv(this.addr,t)}function nv(n,t){n.uniform4iv(this.addr,t)}function iv(n,t){n.uniform1uiv(this.addr,t)}function sv(n,t){n.uniform2uiv(this.addr,t)}function rv(n,t){n.uniform3uiv(this.addr,t)}function av(n,t){n.uniform4uiv(this.addr,t)}function ov(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Bc(lf):a=cf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Av(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||df,r[a])}function cv(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Bc(hf):a=ff;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function lv(n,t,e){let i=this.cache,s=t.length,r=Dc(e,s);ln(i,r)||(n.uniform1iv(this.addr,r),hn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||uf,r[a])}function hv(n){switch(n){case 5126:return Wx;case 35664:return qx;case 35665:return Yx;case 35666:return Jx;case 35674:return Xx;case 35675:return jx;case 35676:return Kx;case 5124:case 35670:return $x;case 35667:case 35671:return tv;case 35668:case 35672:return ev;case 35669:case 35673:return nv;case 5125:return iv;case 36294:return sv;case 36295:return rv;case 36296:return av;case 35678:case 36198:case 36298:case 36306:case 35682:return ov;case 35679:case 36299:case 36307:return Av;case 35680:case 36300:case 36308:case 36293:return cv;case 36289:case 36303:case 36311:case 36292:return lv}}var yh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Qx(e.type)}},_h=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hv(e.type)}},Eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},vh=/(\w+)(\])?(\[|\.)?/g;function Wd(n,t){n.seq.push(t),n.map[t.id]=t}function uv(n,t,e){let i=n.name,s=i.length;for(vh.lastIndex=0;;){let r=vh.exec(i),a=vh.lastIndex,o=r[1],A=r[2]==="]",c=r[3];if(A&&(o=o|0),c===void 0||c==="["&&a+2===s){Wd(e,c===void 0?new yh(o,n,t):new _h(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Eh(o),Wd(e,u)),e=u}}}var Kr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),A=t.getUniformLocation(e,o.name);uv(o,A,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],A=i[o.id];A.needsUpdate!==!1&&o.setValue(t,A.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function qd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var dv=37297,fv=0;function pv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Yd=new ne;function mv(n){ue._getMatrix(Yd,ue.workingColorSpace,n);let t=`mat3( ${Yd.elements.map(e=>e.toFixed(4))} )`;switch(ue.getTransfer(n)){case Pa:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Jd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+pv(n.getShaderSource(t),o)}else return r}function gv(n,t){let e=mv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xv={[Xl]:"Linear",[jl]:"Reinhard",[Kl]:"Cineon",[Xa]:"ACESFilmic",[th]:"AgX",[eh]:"Neutral",[$l]:"Custom"};function vv(n,t){let e=xv[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Pc=new k;function Mv(){ue.getLuminanceCoefficients(Pc);let n=Pc.x.toFixed(4),t=Pc.y.toFixed(4),e=Pc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function yv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function _v(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Ev(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function ao(n){return n!==""}function Xd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function jd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bv=/^[ \t]*#include +<([\w\d./]+)>/gm;function bh(n){return n.replace(bv,Sv)}function Sv(n,t){let e=Ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return bh(e)}var wv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kd(n){return n.replace(wv,Iv)}function Iv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $d(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Tv={[er]:"SHADOWMAP_TYPE_PCF",[Yr]:"SHADOWMAP_TYPE_VSM"};function Rv(n){return Tv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Cv={[Xr]:"ENVMAP_MODE_REFRACTION"};function Pv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Cv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nv={[GA]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function Lv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Nv[n.combine]||"ENVMAP_BLENDING_NONE"}function Dv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,A=Rv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Pv(e),u=Lv(e),h=yv(e),d=_v(r),v=s.createProgram(),_,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ao).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ao).join(`
`),p.length>0&&(p+=`
`)):(_=[$d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),p=[$d(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?Ae.tonemapping_pars_fragment:"",e.toneMapping!==Oi?vv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ae.colorspace_pars_fragment,gv("linearToOutputTexel",e.outputColorSpace),Mv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ao).join(`
`)),a=bh(a),a=Xd(a,e),a=jd(a,e),o=bh(o),o=Xd(o,e),o=jd(o,e),a=Kd(a),o=Kd(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===uh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===uh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=f+_+a,R=f+p+o,E=qd(s,s.VERTEX_SHADER,M),T=qd(s,s.FRAGMENT_SHADER,R);s.attachShader(v,E),s.attachShader(v,T),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(N){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",V=s.getShaderInfoLog(E)||"",J=s.getShaderInfoLog(T)||"",P=U.trim(),Z=V.trim(),X=J.trim(),W=!0,K=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,E,T);else{let G=Jd(s,E,"vertex"),tt=Jd(s,T,"fragment");$t("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+P+`
`+G+`
`+tt)}else P!==""?Yt("WebGLProgram: Program Info Log:",P):(Z===""||X==="")&&(K=!1);K&&(N.diagnostics={runnable:W,programLog:P,vertexShader:{log:Z,prefix:_},fragmentShader:{log:X,prefix:p}})}s.deleteShader(E),s.deleteShader(T),m=new Kr(s,v),b=Ev(s,v)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(v,dv)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=E,this.fragmentShader=T,this}var Bv=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new wh(t),e.set(t,i)),i}},wh=class{constructor(t){this.id=Bv++,this.code=t,this.usedTimes=0}};function Uv(n){return n===Us||n===no||n===io}function Fv(n,t,e,i,s,r){let a=new Gr,o=new Sh,A=new Set,c=[],l=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return A.add(m),m===0?"uv":`uv${m}`}function v(m,b,z,N,U,V){let J=N.fog,P=U.geometry,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?N.environment:null,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,W=t.get(m.envMap||Z,X),K=h[m.type],G=i.precision;m.precision!==null&&(G=i.getMaxPrecision(m.precision),G!==m.precision&&Yt("WebGLProgram.getParameters:",m.precision,"not supported, using",G,"instead."));let tt=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,At=tt!==void 0?tt.length:0,Ct=0;P.morphAttributes.position!==void 0&&(Ct=1),P.morphAttributes.normal!==void 0&&(Ct=2),P.morphAttributes.color!==void 0&&(Ct=3);let Qt,nt,St,Pt;if(K){let bt=Gi[K];Qt=bt.vertexShader,nt=bt.fragmentShader}else{Qt=m.vertexShader,nt=m.fragmentShader;let bt=o.getVertexShaderStage(m),Ee=o.getFragmentShaderStage(m);o.update(m,bt,Ee),St=bt.id,Pt=Ee.id}let Gt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),qt=U.isInstancedMesh===!0,Ge=U.isBatchedMesh===!0,Ht=!!m.map,_e=!!m.matcap,xe=!!W,ce=xe&&W.isPMREMTexture===!0,nn=!!m.aoMap,Xe=!!m.lightMap,mn=!!m.bumpMap&&m.wireframe===!1,Le=!!m.normalMap,ii=!!m.displacementMap,je=!!m.emissiveMap,Ln=!!m.metalnessMap,an=!!m.roughnessMap,sn=m.anisotropy>0,F=m.clearcoat>0,yn=m.diffuseRoughness>0,Se=m.dispersion>0,De=m.retroreflectivity>0,yt=m.iridescence>0,Ue=m.sheen>0,Ot=m.transmission>0,Xt=sn&&!!m.anisotropyMap,w=F&&!!m.clearcoatMap,y=F&&!!m.clearcoatNormalMap,H=F&&!!m.clearcoatRoughnessMap,ct=yn&&!!m.diffuseRoughnessMap,st=yt&&!!m.iridescenceMap,gt=yt&&!!m.iridescenceThicknessMap,ht=Ue&&!!m.sheenColorMap,$=Ue&&!!m.sheenRoughnessMap,et=!!m.specularMap,xt=!!m.specularColorMap,L=!!m.specularIntensityMap,it=Ot&&!!m.transmissionMap,j=Ot&&!!m.thicknessMap,Mt=!!m.gradientMap,pt=!!m.alphaMap,vt=m.alphaTest>0,Bt=!!m.alphaHash,re=!!m.extensions,ut=Oi;m.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ut=n.toneMapping);let Ft=ce?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,jt={shaderID:K,shaderType:m.type,shaderName:m.name,vertexShader:Qt,fragmentShader:nt,defines:m.defines,customVertexShaderID:St,customFragmentShaderID:Pt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:G,batching:Ge,batchingColor:Ge&&U._colorsTexture!==null,instancing:qt,instancingColor:qt&&U.instanceColor!==null,instancingMorph:qt&&U.morphTexture!==null,outputColorSpace:Gt===null?n.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:ue.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ht,matcap:_e,envMap:xe,envMapMode:xe&&W.mapping,envMapPMREM:ce,envMapMaxLod:ce?Ft.length-1:null,envMapSize:ce?Ft[0].width:null,aoMap:nn,lightMap:Xe,bumpMap:mn,normalMap:Le,displacementMap:ii,emissiveMap:je,normalMapObjectSpace:Le&&m.normalMapType===Md,normalMapTangentSpace:Le&&m.normalMapType===Tc,packedNormalMap:Le&&m.normalMapType===Tc&&Uv(m.normalMap.format),metalnessMap:Ln,roughnessMap:an,anisotropy:sn,anisotropyMap:Xt,clearcoat:F,clearcoatMap:w,clearcoatNormalMap:y,clearcoatRoughnessMap:H,diffuseRoughness:yn,diffuseRoughnessMap:ct,dispersion:Se,retroreflection:De,iridescence:yt,iridescenceMap:st,iridescenceThicknessMap:gt,sheen:Ue,sheenColorMap:ht,sheenRoughnessMap:$,specularMap:et,specularColorMap:xt,specularIntensityMap:L,transmission:Ot,transmissionMap:it,thicknessMap:j,gradientMap:Mt,opaque:m.transparent===!1&&m.blending===Jr&&m.alphaToCoverage===!1,alphaMap:pt,alphaTest:vt,alphaHash:Bt,combine:m.combine,mapUv:Ht&&d(m.map.channel),aoMapUv:nn&&d(m.aoMap.channel),lightMapUv:Xe&&d(m.lightMap.channel),bumpMapUv:mn&&d(m.bumpMap.channel),normalMapUv:Le&&d(m.normalMap.channel),displacementMapUv:ii&&d(m.displacementMap.channel),emissiveMapUv:je&&d(m.emissiveMap.channel),metalnessMapUv:Ln&&d(m.metalnessMap.channel),roughnessMapUv:an&&d(m.roughnessMap.channel),anisotropyMapUv:Xt&&d(m.anisotropyMap.channel),clearcoatMapUv:w&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:st&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:$&&d(m.sheenRoughnessMap.channel),specularMapUv:et&&d(m.specularMap.channel),specularColorMapUv:xt&&d(m.specularColorMap.channel),specularIntensityMapUv:L&&d(m.specularIntensityMap.channel),transmissionMapUv:it&&d(m.transmissionMap.channel),thicknessMapUv:j&&d(m.thicknessMap.channel),alphaMapUv:pt&&d(m.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(Le||sn),vertexNormals:!!P.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!P.attributes.uv&&(Ht||pt),fog:!!J,useFog:m.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||P.attributes.normal===void 0&&Le===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:V.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&z.length>0,shadowMapType:n.shadowMap.type,toneMapping:ut,decodeVideoTexture:Ht&&m.map.isVideoTexture===!0&&ue.getTransfer(m.map.colorSpace)===Ie,decodeVideoTextureEmissive:je&&m.emissiveMap.isVideoTexture===!0&&ue.getTransfer(m.emissiveMap.colorSpace)===Ie,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===zi,flipSided:m.side===En,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:re&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&m.extensions.multiDraw===!0||Ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return jt.vertexUv1s=A.has(1),jt.vertexUv2s=A.has(2),jt.vertexUv3s=A.has(3),A.clear(),jt}function _(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let z in m.defines)b.push(z),b.push(m.defines[z]);return m.isRawShaderMaterial===!1&&(p(b,m),f(b,m),b.push(n.outputColorSpace)),b.push(m.customProgramCacheKey),b.join()}function p(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbes),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function f(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let b=h[m.type],z;if(b){let N=Gi[b];z=Dd.clone(N.uniforms)}else z=m.uniforms;return z}function R(m,b){let z=l.get(b);return z!==void 0?++z.usedTimes:(z=new Dv(n,b,m,s),c.push(z),l.set(b,z)),z}function E(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),l.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function S(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:M,acquireProgram:R,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:S}}function zv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,A){n.get(a)[o]=A}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Ov(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function tf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ef(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,v,_,p,f){let M=n[t];return M===void 0?(M={id:h.id,object:h,geometry:d,material:v,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:f},n[t]=M):(M.id=h.id,M.object=h,M.geometry=d,M.material=v,M.materialVariant=a(h),M.groupOrder=_,M.renderOrder=h.renderOrder,M.z=p,M.group=f),t++,M}function A(h,d,v,_,p,f,M){M.reversedDepth===!0&&(p=-p);let R=o(h,d,v,_,p,f);v.transmission>0?i.push(R):v.transparent===!0?s.push(R):e.push(R)}function c(h,d,v,_,p,f){let M=o(h,d,v,_,p,f);v.transmission>0?i.unshift(M):v.transparent===!0?s.unshift(M):e.unshift(M)}function l(h,d){e.length>1&&e.sort(h||Ov),i.length>1&&i.sort(d||tf),s.length>1&&s.sort(d||tf)}function u(){for(let h=t,d=n.length;h<d;h++){let v=n[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:A,unshift:c,finish:u,sort:l}}function Vv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ef,n.set(i,[a])):s>=r.length?(a=new ef,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Gv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Rt};break;case"SpotLight":e={position:new k,direction:new k,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function kv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new oe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Hv=0;function Zv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Qv(n){let t=new Gv,e=kv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new Te,a=new Te;function o(c){let l=0,u=0,h=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let d=0,v=0,_=0,p=0,f=0,M=0,R=0,E=0,T=0,S=0,m=0,b=0,z=0,N=0;c.sort(Zv);for(let V=0,J=c.length;V<J;V++){let P=c[V],Z=P.color,X=P.intensity,W=P.distance,K=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Us?K=P.shadow.map.texture:K=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)l+=Z.r*X,u+=Z.g*X,h+=Z.b*X;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],X);N++}else if(P.isSunLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,At=e.get(P);At.shadowIntensity=tt.intensity,At.shadowBias=tt.bias,At.shadowNormalBias=tt.normalBias,At.shadowRadius=tt.radius,At.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[v]=At,i.sunShadowMap[v]=K;let Ct=tt.getViewportCount();for(let Qt=0;Qt<Ct;Qt++)i.sunShadowMatrix[_+Qt]=tt.getMatrix(Qt),i.sunShadowCascade[_+Qt]=tt._cascadeData[Qt];_+=Ct,v++}i.sun[d]=G,d++}else if(P.isDirectionalLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,At=e.get(P);At.shadowIntensity=tt.intensity,At.shadowBias=tt.bias,At.shadowNormalBias=tt.normalBias,At.shadowRadius=tt.radius,At.shadowMapSize=tt.mapSize,i.directionalShadow[p]=At,i.directionalShadowMap[p]=K,i.directionalShadowMatrix[p]=P.shadow.matrix,T++}i.directional[p]=G,p++}else if(P.isSpotLight){let G=t.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(Z).multiplyScalar(X),G.distance=W,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[M]=G;let tt=P.shadow;if(P.map&&(i.spotLightMap[b]=P.map,b++,tt.updateMatrices(P),P.castShadow&&z++),i.spotLightMatrix[M]=tt.matrix,P.castShadow){let At=e.get(P);At.shadowIntensity=tt.intensity,At.shadowBias=tt.bias,At.shadowNormalBias=tt.normalBias,At.shadowRadius=tt.radius,At.shadowMapSize=tt.mapSize,i.spotShadow[M]=At,i.spotShadowMap[M]=K,m++}M++}else if(P.isRectAreaLight){let G=t.get(P);G.color.copy(Z).multiplyScalar(X),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[R]=G,R++}else if(P.isPointLight){let G=t.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity),G.distance=P.distance,G.decay=P.decay,P.castShadow){let tt=P.shadow,At=e.get(P);At.shadowIntensity=tt.intensity,At.shadowBias=tt.bias,At.shadowNormalBias=tt.normalBias,At.shadowRadius=tt.radius,At.shadowMapSize=tt.mapSize,At.shadowCameraNear=tt.camera.near,At.shadowCameraFar=tt.camera.far,i.pointShadow[f]=At,i.pointShadowMap[f]=K,i.pointShadowMatrix[f]=P.shadow.matrix,S++}i.point[f]=G,f++}else if(P.isHemisphereLight){let G=t.get(P);G.skyColor.copy(P.color).multiplyScalar(X),G.groundColor.copy(P.groundColor).multiplyScalar(X),i.hemi[E]=G,E++}}R>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=u,i.ambient[2]=h;let U=i.hash;(U.sunLength!==d||U.directionalLength!==p||U.pointLength!==f||U.spotLength!==M||U.rectAreaLength!==R||U.hemiLength!==E||U.numSunShadows!==v||U.numDirectionalShadows!==T||U.numPointShadows!==S||U.numSpotShadows!==m||U.numSpotMaps!==b||U.numLightProbes!==N)&&(i.sun.length=d,i.directional.length=p,i.spot.length=M,i.rectArea.length=R,i.point.length=f,i.hemi.length=E,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+b-z,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=z,i.numLightProbes=N,U.sunLength=d,U.directionalLength=p,U.pointLength=f,U.spotLength=M,U.rectAreaLength=R,U.hemiLength=E,U.numSunShadows=v,U.numDirectionalShadows=T,U.numPointShadows=S,U.numSpotShadows=m,U.numSpotMaps=b,U.numLightProbes=N,i.version=Hv++)}function A(c,l){let u=0,h=0,d=0,v=0,_=0,p=0,f=l.matrixWorldInverse;for(let M=0,R=c.length;M<R;M++){let E=c[M];if(E.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(f),u++}else if(E.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),h++}else if(E.isSpotLight){let T=i.spot[v];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),v++}else if(E.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(E.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(f),d++}else if(E.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(f),p++}}}return{setup:o,setupView:A,state:i}}function nf(n){let t=new Qv(n),e=[],i=[],s=[];function r(u){l.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function A(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:A,setupLightsView:c,pushLight:a,pushShadow:o}}function Wv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new nf(n),t.set(s,[o])):r>=a.length?(o=new nf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Jv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Xv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],sf=new Te,ro=new k,Mh=new k;function jv(n,t,e){let i=new Ps,s=new oe,r=new oe,a=new He,o=new IA,A=new TA,c={},l=e.maxTextureSize,u={[Bs]:En,[En]:Bs,[zi]:zi},h=new Fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new oe},radius:{value:4}},vertexShader:qv,fragmentShader:Yv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let v=new Pn;v.setAttribute("position",new cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new We(v,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let f=this.type;this.render=function(S,m,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===ju&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let z=n.getRenderTarget(),N=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),V=n.state;V.setBlending(nr),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let J=f!==this.type;J&&m.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(Z=>Z.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,Z=S.length;P<Z;P++){let X=S[P],W=X.shadow;if(W===void 0){Yt("WebGLShadowMap:",X,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let K=W.getFrameExtents();s.multiply(K),r.copy(W.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/K.x),s.x=r.x*K.x,W.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/K.y),s.y=r.y*K.y,W.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=G,W.map===null||J===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Yr){if(X.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new Xn(s.x,s.y,{format:Us,type:bi,minFilter:Bn,magFilter:Bn,generateMipmaps:!1}),W.map.texture.name=X.name+".shadowMap",W.map.depthTexture=new hs(s.x,s.y,Ai),W.map.depthTexture.name=X.name+".shadowMapDepth",W.map.depthTexture.format=cs,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=vn,W.map.depthTexture.magFilter=vn}else X.isPointLight?(W.map=new oo(s.x),W.map.depthTexture=new Ga(s.x,Ei)):(W.map=new Xn(s.x,s.y),W.map.depthTexture=new hs(s.x,s.y,Ei)),W.map.depthTexture.name=X.name+".shadowMap",W.map.depthTexture.format=cs,this.type===er?(W.map.depthTexture.compareFunction=G?lh:ch,W.map.depthTexture.minFilter=Bn,W.map.depthTexture.magFilter=Bn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=vn,W.map.depthTexture.magFilter=vn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let tt=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();X.isPointLight!==!0&&W.updateMatrices(X,b);let At=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:b.layers;for(let Ct=0;Ct<tt;Ct++){let Qt=W.getCamera(Ct);if(X.isPointLight){let nt=W.camera,St=W.matrix,Pt=X.distance||nt.far;Pt!==nt.far&&(nt.far=Pt,nt.updateProjectionMatrix()),ro.setFromMatrixPosition(X.matrixWorld),nt.position.copy(ro),Mh.copy(nt.position),Mh.add(Jv[Ct]),nt.up.copy(Xv[Ct]),nt.lookAt(Mh),nt.updateMatrixWorld(),St.makeTranslation(-ro.x,-ro.y,-ro.z),sf.multiplyMatrices(nt.projectionMatrix,nt.matrixWorldInverse),W._frustum.setFromProjectionMatrix(sf,nt.coordinateSystem,nt.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Ct),n.clear();else{Ct===0&&(n.setRenderTarget(W.map),n.clear());let nt=W.getViewport(Ct);a.set(r.x*nt.x,r.y*nt.y,r.x*nt.z,r.y*nt.w),V.viewport(a)}i=W.getFrustum(Ct),E(m,b,Qt,X,At,this.type)}W.isPointLightShadow!==!0&&this.type===Yr&&M(W,b),W.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(z,N,U)};function M(S,m){let b=t.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Xn(s.x,s.y,{format:Us,type:bi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(m,null,b,h,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(m,null,b,d,_,null)}function R(S,m,b,z){let N=null,U=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)N=U;else if(N=b.isPointLight===!0?A:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let V=N.uuid,J=m.uuid,P=c[V];P===void 0&&(P={},c[V]=P);let Z=P[J];Z===void 0&&(Z=N.clone(),P[J]=Z,m.addEventListener("dispose",T)),N=Z}if(N.visible=m.visible,N.wireframe=m.wireframe,z===Yr?N.side=m.shadowSide!==null?m.shadowSide:m.side:N.side=m.shadowSide!==null?m.shadowSide:u[m.side],N.alphaMap=m.alphaMap,N.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,N.map=m.map,N.clipShadows=m.clipShadows,N.clippingPlanes=m.clippingPlanes,N.clipIntersection=m.clipIntersection,N.displacementMap=m.displacementMap,N.displacementScale=m.displacementScale,N.displacementBias=m.displacementBias,N.wireframeLinewidth=m.wireframeLinewidth,N.linewidth=m.linewidth,b.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let V=n.properties.get(N);V.light=b}return N}function E(S,m,b,z,N,U){if(S.visible===!1)return;if(S.layers.test(N)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===Yr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let P=t.update(S),Z=S.material;if(Array.isArray(Z)){let X=P.groups;for(let W=0,K=X.length;W<K;W++){let G=X[W],tt=Z[G.materialIndex];if(tt&&tt.visible){let At=R(S,tt,z,U);S.onBeforeShadow(n,S,m,b,P,At,G),n.renderBufferDirect(b,null,P,At,S,G),S.onAfterShadow(n,S,m,b,P,At,G)}}}else if(Z.visible){let X=R(S,Z,z,U);S.onBeforeShadow(n,S,m,b,P,X,null),n.renderBufferDirect(b,null,P,X,S,null),S.onAfterShadow(n,S,m,b,P,X,null)}}let J=S.children;for(let P=0,Z=J.length;P<Z;P++)E(J[P],m,b,z,N,U)}function T(S){S.target.removeEventListener("dispose",T);for(let b in c){let z=c[b],N=S.target.uuid;N in z&&(z[N].dispose(),delete z[N])}}}function Kv(n,t){function e(){let L=!1,it=new He,j=null,Mt=new He(0,0,0,0);return{setMask:function(pt){j!==pt&&!L&&(n.colorMask(pt,pt,pt,pt),j=pt)},setLocked:function(pt){L=pt},setClear:function(pt,vt,Bt,re,ut){ut===!0&&(pt*=re,vt*=re,Bt*=re),it.set(pt,vt,Bt,re),Mt.equals(it)===!1&&(n.clearColor(pt,vt,Bt,re),Mt.copy(it))},reset:function(){L=!1,j=null,Mt.set(-1,0,0,0)}}}function i(){let L=!1,it=!1,j=null,Mt=null,pt=null;return{setReversed:function(vt){if(it!==vt){let Bt=t.get("EXT_clip_control");vt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT),it=vt;let re=pt;pt=null,this.setClear(re)}},getReversed:function(){return it},setTest:function(vt){vt?wt(n.DEPTH_TEST):qt(n.DEPTH_TEST)},setMask:function(vt){j!==vt&&!L&&(n.depthMask(vt),j=vt)},setFunc:function(vt){if(it&&(vt=Pd[vt]),Mt!==vt){switch(vt){case lA:n.depthFunc(n.NEVER);break;case hA:n.depthFunc(n.ALWAYS);break;case uA:n.depthFunc(n.LESS);break;case Fr:n.depthFunc(n.LEQUAL);break;case dA:n.depthFunc(n.EQUAL);break;case fA:n.depthFunc(n.GEQUAL);break;case pA:n.depthFunc(n.GREATER);break;case mA:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=vt}},setLocked:function(vt){L=vt},setClear:function(vt){pt!==vt&&(pt=vt,it&&(vt=1-vt),n.clearDepth(vt))},reset:function(){L=!1,j=null,Mt=null,pt=null,it=!1}}}function s(){let L=!1,it=null,j=null,Mt=null,pt=null,vt=null,Bt=null,re=null,ut=null;return{setTest:function(Ft){L||(Ft?wt(n.STENCIL_TEST):qt(n.STENCIL_TEST))},setMask:function(Ft){it!==Ft&&!L&&(n.stencilMask(Ft),it=Ft)},setFunc:function(Ft,jt,bt){(j!==Ft||Mt!==jt||pt!==bt)&&(n.stencilFunc(Ft,jt,bt),j=Ft,Mt=jt,pt=bt)},setOp:function(Ft,jt,bt){(vt!==Ft||Bt!==jt||re!==bt)&&(n.stencilOp(Ft,jt,bt),vt=Ft,Bt=jt,re=bt)},setLocked:function(Ft){L=Ft},setClear:function(Ft){ut!==Ft&&(n.clearStencil(Ft),ut=Ft)},reset:function(){L=!1,it=null,j=null,Mt=null,pt=null,vt=null,Bt=null,re=null,ut=null}}}let r=new e,a=new i,o=new s,A={},c=new WeakMap,l={},u={},h={},d=new WeakMap,v=[],_=null,p=!1,f=null,M=null,R=null,E=null,T=null,S=null,m=null,b=new Rt(0,0,0),z=0,N=!1,U=null,V=null,J=null,P=null,Z=null,X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,K=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),W=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),W=K>=2);let tt=null,At={},Ct=n.getParameter(n.SCISSOR_BOX),Qt=n.getParameter(n.VIEWPORT),nt=new He().fromArray(Ct),St=new He().fromArray(Qt);function Pt(L,it,j,Mt){let pt=new Uint8Array(4),vt=n.createTexture();n.bindTexture(L,vt),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Bt=0;Bt<j;Bt++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(it+Bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return vt}let Gt={};Gt[n.TEXTURE_2D]=Pt(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=Pt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=Pt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=Pt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(n.DEPTH_TEST),a.setFunc(Fr),mn(!1),Le(Zl),wt(n.CULL_FACE),nn(nr);function wt(L){l[L]!==!0&&(n.enable(L),l[L]=!0)}function qt(L){l[L]!==!1&&(n.disable(L),l[L]=!1)}function Ge(L,it){return h[L]!==it?(n.bindFramebuffer(L,it),h[L]=it,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=it),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=it),!0):!1}function Ht(L,it){let j=v,Mt=!1;if(L){j=d.get(it),j===void 0&&(j=[],d.set(it,j));let pt=L.textures;if(j.length!==pt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let vt=0,Bt=pt.length;vt<Bt;vt++)j[vt]=n.COLOR_ATTACHMENT0+vt;j.length=pt.length,Mt=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(j)}function _e(L){return _!==L?(n.useProgram(L),_=L,!0):!1}let xe={[ir]:n.FUNC_ADD,[$u]:n.FUNC_SUBTRACT,[td]:n.FUNC_REVERSE_SUBTRACT};xe[ed]=n.MIN,xe[nd]=n.MAX;let ce={[id]:n.ZERO,[sd]:n.ONE,[rd]:n.SRC_COLOR,[Yl]:n.SRC_ALPHA,[hd]:n.SRC_ALPHA_SATURATE,[cd]:n.DST_COLOR,[od]:n.DST_ALPHA,[ad]:n.ONE_MINUS_SRC_COLOR,[Jl]:n.ONE_MINUS_SRC_ALPHA,[ld]:n.ONE_MINUS_DST_COLOR,[Ad]:n.ONE_MINUS_DST_ALPHA,[ud]:n.CONSTANT_COLOR,[dd]:n.ONE_MINUS_CONSTANT_COLOR,[fd]:n.CONSTANT_ALPHA,[pd]:n.ONE_MINUS_CONSTANT_ALPHA};function nn(L,it,j,Mt,pt,vt,Bt,re,ut,Ft){if(L===nr){p===!0&&(qt(n.BLEND),p=!1);return}if(p===!1&&(wt(n.BLEND),p=!0),L!==Ku){if(L!==f||Ft!==N){if((M!==ir||T!==ir)&&(n.blendEquation(n.FUNC_ADD),M=ir,T=ir),Ft)switch(L){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFunc(n.ONE,n.ONE);break;case Wl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ql:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$t("WebGLState: Invalid blending: ",L);break}else switch(L){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ql:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Wl:$t("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ql:$t("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$t("WebGLState: Invalid blending: ",L);break}R=null,E=null,S=null,m=null,b.set(0,0,0),z=0,f=L,N=Ft}return}pt=pt||it,vt=vt||j,Bt=Bt||Mt,(it!==M||pt!==T)&&(n.blendEquationSeparate(xe[it],xe[pt]),M=it,T=pt),(j!==R||Mt!==E||vt!==S||Bt!==m)&&(n.blendFuncSeparate(ce[j],ce[Mt],ce[vt],ce[Bt]),R=j,E=Mt,S=vt,m=Bt),(re.equals(b)===!1||ut!==z)&&(n.blendColor(re.r,re.g,re.b,ut),b.copy(re),z=ut),f=L,N=!1}function Xe(L,it){L.side===zi?qt(n.CULL_FACE):wt(n.CULL_FACE);let j=L.side===En;it&&(j=!j),mn(j),L.blending===Jr&&L.transparent===!1?nn(nr):nn(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let Mt=L.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),je(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?wt(n.SAMPLE_ALPHA_TO_COVERAGE):qt(n.SAMPLE_ALPHA_TO_COVERAGE)}function mn(L){U!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),U=L)}function Le(L){L!==Ju?(wt(n.CULL_FACE),L!==V&&(L===Zl?n.cullFace(n.BACK):L===Xu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):qt(n.CULL_FACE),V=L}function ii(L){L!==J&&(W&&n.lineWidth(L),J=L)}function je(L,it,j){L?(wt(n.POLYGON_OFFSET_FILL),(P!==it||Z!==j)&&(P=it,Z=j,a.getReversed()&&(it=-it,j=-j),n.polygonOffset(it,j))):qt(n.POLYGON_OFFSET_FILL)}function Ln(L){L?wt(n.SCISSOR_TEST):qt(n.SCISSOR_TEST)}function an(L){L===void 0&&(L=n.TEXTURE0+X-1),tt!==L&&(n.activeTexture(L),tt=L)}function sn(L,it,j){j===void 0&&(tt===null?j=n.TEXTURE0+X-1:j=tt);let Mt=At[j];Mt===void 0&&(Mt={type:void 0,texture:void 0},At[j]=Mt),(Mt.type!==L||Mt.texture!==it)&&(tt!==j&&(n.activeTexture(j),tt=j),n.bindTexture(L,it||Gt[L]),Mt.type=L,Mt.texture=it)}function F(){let L=At[tt];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function yn(){try{n.compressedTexImage2D(...arguments)}catch(L){$t("WebGLState:",L)}}function Se(){try{n.compressedTexImage3D(...arguments)}catch(L){$t("WebGLState:",L)}}function De(){try{n.texSubImage2D(...arguments)}catch(L){$t("WebGLState:",L)}}function yt(){try{n.texSubImage3D(...arguments)}catch(L){$t("WebGLState:",L)}}function Ue(){try{n.compressedTexSubImage2D(...arguments)}catch(L){$t("WebGLState:",L)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(L){$t("WebGLState:",L)}}function Xt(){try{n.texStorage2D(...arguments)}catch(L){$t("WebGLState:",L)}}function w(){try{n.texStorage3D(...arguments)}catch(L){$t("WebGLState:",L)}}function y(){try{n.texImage2D(...arguments)}catch(L){$t("WebGLState:",L)}}function H(){try{n.texImage3D(...arguments)}catch(L){$t("WebGLState:",L)}}function ct(L){return u[L]!==void 0?u[L]:n.getParameter(L)}function st(L,it){u[L]!==it&&(n.pixelStorei(L,it),u[L]=it)}function gt(L){nt.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),nt.copy(L))}function ht(L){St.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),St.copy(L))}function $(L,it){let j=c.get(it);j===void 0&&(j=new WeakMap,c.set(it,j));let Mt=j.get(L);Mt===void 0&&(Mt=n.getUniformBlockIndex(it,L.name),n.uniformBlockBinding(it,Mt,Mt),j.set(L,Mt))}function et(L,it,j){let pt=c.get(it).get(L);A[pt]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,pt,j),A[pt]=j)}function xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},u={},tt=null,At={},h={},A={},d=new WeakMap,v=[],_=null,p=!1,f=null,M=null,R=null,E=null,T=null,S=null,m=null,b=new Rt(0,0,0),z=0,N=!1,U=null,V=null,J=null,P=null,Z=null,nt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:qt,bindFramebuffer:Ge,drawBuffers:Ht,useProgram:_e,setBlending:nn,setMaterial:Xe,setFlipSided:mn,setCullFace:Le,setLineWidth:ii,setPolygonOffset:je,setScissorTest:Ln,activeTexture:an,bindTexture:sn,unbindTexture:F,compressedTexImage2D:yn,compressedTexImage3D:Se,texImage2D:y,texImage3D:H,pixelStorei:st,getParameter:ct,updateUBOMapping:$,uniformBlockBinding:et,texStorage2D:Xt,texStorage3D:w,texSubImage2D:De,texSubImage3D:yt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ot,scissor:gt,viewport:ht,reset:xt}}function $v(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new oe,l=new WeakMap,u=new Set,h,d=new WeakMap,v=new Set,_=new FinalizationRegistry(w=>v.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,y){return p?new OffscreenCanvas(w,y):Na("canvas")}function M(w,y,H){let ct=1,st=Xt(w);if((st.width>H||st.height>H)&&(ct=H/Math.max(st.width,st.height)),ct<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let gt=Math.floor(ct*st.width),ht=Math.floor(ct*st.height);h===void 0&&(h=f(gt,ht));let $=y?f(gt,ht):h;return $.width=gt,$.height=ht,$.getContext("2d").drawImage(w,0,0,gt,ht),Yt("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+gt+"x"+ht+")."),$}else return"data"in w&&Yt("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),w;return w}function R(w){return w.generateMipmaps}function E(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,y,H,ct,st,gt=!1){if(w!==null){if(n[w]!==void 0)return n[w];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let ht;ct&&(ht=t.get("EXT_texture_norm16"),ht||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=y;if(y===n.RED&&(H===n.FLOAT&&($=n.R32F),H===n.HALF_FLOAT&&($=n.R16F),H===n.UNSIGNED_BYTE&&($=n.R8),H===n.UNSIGNED_SHORT&&ht&&($=ht.R16_EXT),H===n.SHORT&&ht&&($=ht.R16_SNORM_EXT)),y===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.R8UI),H===n.UNSIGNED_SHORT&&($=n.R16UI),H===n.UNSIGNED_INT&&($=n.R32UI),H===n.BYTE&&($=n.R8I),H===n.SHORT&&($=n.R16I),H===n.INT&&($=n.R32I)),y===n.RG&&(H===n.FLOAT&&($=n.RG32F),H===n.HALF_FLOAT&&($=n.RG16F),H===n.UNSIGNED_BYTE&&($=n.RG8),H===n.UNSIGNED_SHORT&&ht&&($=ht.RG16_EXT),H===n.SHORT&&ht&&($=ht.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RG8UI),H===n.UNSIGNED_SHORT&&($=n.RG16UI),H===n.UNSIGNED_INT&&($=n.RG32UI),H===n.BYTE&&($=n.RG8I),H===n.SHORT&&($=n.RG16I),H===n.INT&&($=n.RG32I)),y===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGB8UI),H===n.UNSIGNED_SHORT&&($=n.RGB16UI),H===n.UNSIGNED_INT&&($=n.RGB32UI),H===n.BYTE&&($=n.RGB8I),H===n.SHORT&&($=n.RGB16I),H===n.INT&&($=n.RGB32I)),y===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&($=n.RGBA8UI),H===n.UNSIGNED_SHORT&&($=n.RGBA16UI),H===n.UNSIGNED_INT&&($=n.RGBA32UI),H===n.BYTE&&($=n.RGBA8I),H===n.SHORT&&($=n.RGBA16I),H===n.INT&&($=n.RGBA32I)),y===n.RGB&&(H===n.UNSIGNED_SHORT&&ht&&($=ht.RGB16_EXT),H===n.SHORT&&ht&&($=ht.RGB16_SNORM_EXT),H===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),H===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),y===n.RGBA){let et=gt?Pa:ue.getTransfer(st);H===n.FLOAT&&($=n.RGBA32F),H===n.HALF_FLOAT&&($=n.RGBA16F),H===n.UNSIGNED_BYTE&&($=et===Ie?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT&&ht&&($=ht.RGBA16_EXT),H===n.SHORT&&ht&&($=ht.RGBA16_SNORM_EXT),H===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function m(w,y){let H;return w?y===null||y===Ei||y===rr?H=n.DEPTH24_STENCIL8:y===Ai?H=n.DEPTH32F_STENCIL8:y===jr&&(H=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ei||y===rr?H=n.DEPTH_COMPONENT24:y===Ai?H=n.DEPTH_COMPONENT32F:y===jr&&(H=n.DEPTH_COMPONENT16),H}function b(w,y){return R(w)===!0||w.isFramebufferTexture&&w.minFilter!==vn&&w.minFilter!==Bn?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function z(w){let y=new WeakRef(w);i.get(w).__ref=y,v.add(y),_.register(w,y,y)}function N(w){let y=i.get(w).__ref;y!==void 0&&(v.delete(y),_.unregister(y))}function U(w){J(w.target)}function V(w){P(w.target)}function J(w){w.removeEventListener("dispose",U),N(w),X(w),w.isVideoTexture&&l.delete(w),w.isHTMLTexture&&u.delete(w)}function P(w){w.removeEventListener("dispose",V),N(w),K(w)}function Z(){for(let w of v){let y=w.deref();y!==void 0&&(y.isRenderTarget===!0?P(y):J(y))}v.clear(),u.clear()}function X(w){let y=i.get(w);if(y.__webglInit===void 0)return;let H=w.source,ct=d.get(H);if(ct){let st=ct[y.__cacheKey];st.usedTimes--,st.usedTimes===0&&W(w),Object.keys(ct).length===0&&d.delete(H)}i.remove(w)}function W(w){let y=i.get(w);n.deleteTexture(y.__webglTexture);let H=w.source,ct=d.get(H);delete ct[y.__cacheKey],a.memory.textures--}function K(w){let y=i.get(w);y.__depthDisposeCallback&&y.__depthDisposeCallback();let H=w.depthTexture;if(H&&H.renderTarget===w&&J(H),w.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(y.__webglFramebuffer[st]))for(let gt=0;gt<y.__webglFramebuffer[st].length;gt++)n.deleteFramebuffer(y.__webglFramebuffer[st][gt]);else n.deleteFramebuffer(y.__webglFramebuffer[st]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[st])}else{if(Array.isArray(y.__webglFramebuffer))for(let st=0;st<y.__webglFramebuffer.length;st++)n.deleteFramebuffer(y.__webglFramebuffer[st]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let st=0;st<y.__webglColorRenderbuffer.length;st++)y.__webglColorRenderbuffer[st]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[st]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let ct=w.textures;for(let st=0,gt=ct.length;st<gt;st++){let ht=i.get(ct[st]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(ct[st])}i.remove(w)}let G=0;function tt(){G=0}function At(){return G}function Ct(w){G=w}function Qt(){let w=G;return w>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,w}function nt(w){let y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.mipmapsAutoUpdate),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function St(w,y){let H=i.get(w);if(w.isVideoTexture&&Ue(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&H.__version!==w.version){let ct=w.image;if(ct===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{Xe(H,w,y);return}}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+y)}function Pt(w,y){let H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){Xe(H,w,y);return}else w.isExternalTexture&&(H.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+y)}function Gt(w,y){let H=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&H.__version!==w.version){Xe(H,w,y);return}e.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+y)}function wt(w,y){let H=i.get(w);if(w.version>0&&H.__version!==w.version){mn(H,w,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+y)}let qt={[gA]:n.REPEAT,[Li]:n.CLAMP_TO_EDGE,[xA]:n.MIRRORED_REPEAT},Ge={[vn]:n.NEAREST,[xd]:n.NEAREST_MIPMAP_NEAREST,[ja]:n.NEAREST_MIPMAP_LINEAR,[Bn]:n.LINEAR,[ZA]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},Ht={[_d]:n.NEVER,[hh]:n.ALWAYS,[Ed]:n.LESS,[ch]:n.LEQUAL,[bd]:n.EQUAL,[lh]:n.GEQUAL,[Sd]:n.GREATER,[wd]:n.NOTEQUAL};function _e(w,y){if(y.type===Ai&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Bn||y.magFilter===ZA||y.magFilter===ja||y.magFilter===us||y.minFilter===Bn||y.minFilter===ZA||y.minFilter===ja||y.minFilter===us)&&Yt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,qt[y.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,qt[y.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,qt[y.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Ge[y.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Ge[y.minFilter]),y.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Ht[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===vn||y.minFilter!==ja&&y.minFilter!==us||y.type===Ai&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let H=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function xe(w,y){let H=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",U),z(y));let ct=y.source,st=d.get(ct);st===void 0&&(st={},d.set(ct,st));let gt=nt(y);if(gt!==w.__cacheKey){st[gt]===void 0&&(st[gt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),st[gt].usedTimes++;let ht=st[w.__cacheKey];ht!==void 0&&(st[w.__cacheKey].usedTimes--,ht.usedTimes===0&&W(y)),w.__cacheKey=gt,w.__webglTexture=st[gt].texture}return H}function ce(w,y,H){return Math.floor(Math.floor(w/H)/y)}function nn(w,y,H,ct){let gt=w.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,H,ct,y.data);else{gt.sort((L,it)=>L.start-it.start);let ht=0;for(let L=1;L<gt.length;L++){let it=gt[ht],j=gt[L],Mt=it.start+it.count,pt=ce(j.start,y.width,4),vt=ce(it.start,y.width,4);j.start<=Mt+1&&pt===vt&&ce(j.start+j.count-1,y.width,4)===pt?it.count=Math.max(it.count,j.start+j.count-it.start):(++ht,gt[ht]=j)}gt.length=ht+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let L=0,it=gt.length;L<it;L++){let j=gt[L],Mt=Math.floor(j.start/4),pt=Math.ceil(j.count/4),vt=Mt%y.width,Bt=Math.floor(Mt/y.width),re=pt,ut=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,vt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Bt),e.texSubImage2D(n.TEXTURE_2D,0,vt,Bt,re,ut,H,ct,y.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function Xe(w,y,H){let ct=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ct=n.TEXTURE_3D);let st=xe(w,y),gt=y.source;e.bindTexture(ct,w.__webglTexture,n.TEXTURE0+H);let ht=i.get(gt);if(gt.version!==ht.__version||st===!0){if(e.activeTexture(n.TEXTURE0+H),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let ut=ue.getPrimaries(ue.workingColorSpace),Ft=y.colorSpace===fs?null:ue.getPrimaries(y.colorSpace),jt=y.colorSpace===fs||ut===Ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let et=M(y.image,!1,s.maxTextureSize);et=Ot(y,et);let xt=r.convert(y.format,y.colorSpace),L=r.convert(y.type),it=S(y.internalFormat,xt,L,y.normalized,y.colorSpace,y.isVideoTexture);_e(ct,y);let j,Mt=y.mipmaps,pt=y.isVideoTexture!==!0,vt=ht.__version===void 0||st===!0,Bt=gt.dataReady,re=b(y,et);if(y.isDepthTexture)it=m(y.format===ds,y.type),vt&&(pt?e.texStorage2D(n.TEXTURE_2D,1,it,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,it,et.width,et.height,0,xt,L,null));else if(y.isDataTexture)if(Mt.length>0){pt&&vt&&e.texStorage2D(n.TEXTURE_2D,re,it,Mt[0].width,Mt[0].height);for(let ut=0,Ft=Mt.length;ut<Ft;ut++)j=Mt[ut],pt?Bt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,j.width,j.height,xt,L,j.data):e.texImage2D(n.TEXTURE_2D,ut,it,j.width,j.height,0,xt,L,j.data);y.generateMipmaps=!1}else pt?(vt&&e.texStorage2D(n.TEXTURE_2D,re,it,et.width,et.height),Bt&&nn(y,et,xt,L)):e.texImage2D(n.TEXTURE_2D,0,it,et.width,et.height,0,xt,L,et.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){pt&&vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,it,Mt[0].width,Mt[0].height,et.depth);for(let ut=0,Ft=Mt.length;ut<Ft;ut++)if(j=Mt[ut],y.format!==Si)if(xt!==null)if(pt){if(Bt)if(y.layerUpdates.size>0){let jt=xh(j.width,j.height,y.format,y.type);for(let bt of y.layerUpdates){let Ee=j.data.subarray(bt*jt/j.data.BYTES_PER_ELEMENT,(bt+1)*jt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,bt,j.width,j.height,1,xt,Ee)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,et.depth,xt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ut,it,j.width,j.height,et.depth,0,j.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else pt?Bt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ut,0,0,0,j.width,j.height,et.depth,xt,L,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ut,it,j.width,j.height,et.depth,0,xt,L,j.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{pt&&vt&&e.texStorage2D(n.TEXTURE_2D,re,it,Mt[0].width,Mt[0].height);for(let ut=0,Ft=Mt.length;ut<Ft;ut++)j=Mt[ut],y.format!==Si?xt!==null?pt?Bt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ut,0,0,j.width,j.height,xt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,ut,it,j.width,j.height,0,j.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):pt?Bt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,j.width,j.height,xt,L,j.data):e.texImage2D(n.TEXTURE_2D,ut,it,j.width,j.height,0,xt,L,j.data)}else if(y.isDataArrayTexture)if(pt){if(vt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,re,it,et.width,et.height,et.depth),Bt)if(y.layerUpdates.size>0){let ut=xh(et.width,et.height,y.format,y.type);for(let Ft of y.layerUpdates){let jt=et.data.subarray(Ft*ut/et.data.BYTES_PER_ELEMENT,(Ft+1)*ut/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ft,et.width,et.height,1,xt,L,jt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,xt,L,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,it,et.width,et.height,et.depth,0,xt,L,et.data);else if(y.isData3DTexture)pt?(vt&&e.texStorage3D(n.TEXTURE_3D,re,it,et.width,et.height,et.depth),Bt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,xt,L,et.data)):e.texImage3D(n.TEXTURE_3D,0,it,et.width,et.height,et.depth,0,xt,L,et.data);else if(y.isFramebufferTexture){if(vt)if(pt)e.texStorage2D(n.TEXTURE_2D,re,it,et.width,et.height);else{let ut=et.width,Ft=et.height;for(let jt=0;jt<re;jt++)e.texImage2D(n.TEXTURE_2D,jt,it,ut,Ft,0,xt,L,null),ut>>=1,Ft>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in n){let ut=n.canvas;if(ut.hasAttribute("layoutsubtree")||ut.setAttribute("layoutsubtree","true"),et.parentNode!==ut){ut.appendChild(et),u.add(y),ut.onpaint=Ft=>{let jt=Ft.changedElements;for(let bt of u)jt.includes(bt.image)&&(bt.needsUpdate=!0)},ut.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,et);else{let jt=n.RGBA,bt=n.RGBA,Ee=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,jt,bt,Ee,et)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(pt&&vt){let ut=Xt(Mt[0]);e.texStorage2D(n.TEXTURE_2D,re,it,ut.width,ut.height)}for(let ut=0,Ft=Mt.length;ut<Ft;ut++)j=Mt[ut],pt?Bt&&e.texSubImage2D(n.TEXTURE_2D,ut,0,0,xt,L,j):e.texImage2D(n.TEXTURE_2D,ut,it,xt,L,j);y.generateMipmaps=!1}else if(pt){if(vt){let ut=Xt(et);e.texStorage2D(n.TEXTURE_2D,re,it,ut.width,ut.height)}Bt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,L,et)}else e.texImage2D(n.TEXTURE_2D,0,it,xt,L,et);R(y)&&y.mipmapsAutoUpdate===!0&&E(ct),ht.__version=gt.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function mn(w,y,H){if(y.image.length!==6)return;let ct=xe(w,y),st=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+H);let gt=i.get(st);if(st.version!==gt.__version||ct===!0){e.activeTexture(n.TEXTURE0+H);let ht=ue.getPrimaries(ue.workingColorSpace),$=y.colorSpace===fs?null:ue.getPrimaries(y.colorSpace),et=y.colorSpace===fs||ht===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let xt=y.isCompressedTexture||y.image[0].isCompressedTexture,L=y.image[0]&&y.image[0].isDataTexture,it=[];for(let bt=0;bt<6;bt++)!xt&&!L?it[bt]=M(y.image[bt],!0,s.maxCubemapSize):it[bt]=L?y.image[bt].image:y.image[bt],it[bt]=Ot(y,it[bt]);let j=it[0],Mt=r.convert(y.format,y.colorSpace),pt=r.convert(y.type),vt=S(y.internalFormat,Mt,pt,y.normalized,y.colorSpace),Bt=y.isVideoTexture!==!0,re=gt.__version===void 0||ct===!0,ut=st.dataReady,Ft=b(y,j);_e(n.TEXTURE_CUBE_MAP,y);let jt;if(y.isDepthTexture){if(vt=m(y.format===ds,y.type),re)if(Bt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,vt,j.width,j.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,j.width,j.height,0,Mt,pt,null)}else if(xt){Bt&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,vt,j.width,j.height);for(let bt=0;bt<6;bt++){jt=it[bt].mipmaps;for(let Ee=0;Ee<jt.length;Ee++){let Ke=jt[Ee];y.format!==Si?Mt!==null?Bt?ut&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee,0,0,Ke.width,Ke.height,Mt,Ke.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee,vt,Ke.width,Ke.height,0,Ke.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee,0,0,Ke.width,Ke.height,Mt,pt,Ke.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee,vt,Ke.width,Ke.height,0,Mt,pt,Ke.data)}}}else{if(jt=y.mipmaps,Bt&&re){jt.length>0&&Ft++;let bt=Xt(it[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ft,vt,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(L){Bt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,it[bt].width,it[bt].height,Mt,pt,it[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,it[bt].width,it[bt].height,0,Mt,pt,it[bt].data);for(let Ee=0;Ee<jt.length;Ee++){let gi=jt[Ee].image[bt].image;Bt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee+1,0,0,gi.width,gi.height,Mt,pt,gi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee+1,vt,gi.width,gi.height,0,Mt,pt,gi.data)}}else{Bt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,Mt,pt,it[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,vt,Mt,pt,it[bt]);for(let Ee=0;Ee<jt.length;Ee++){let Ke=jt[Ee];Bt?ut&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee+1,0,0,Mt,pt,Ke.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Ee+1,vt,Mt,pt,Ke.image[bt])}}}R(y)&&y.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),gt.__version=st.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Le(w,y,H,ct,st,gt){let ht=r.convert(H.format,H.colorSpace),$=r.convert(H.type),et=S(H.internalFormat,ht,$,H.normalized,H.colorSpace),xt=i.get(y),L=i.get(H);if(L.__renderTarget=y,!xt.__hasExternalTextures){let it=Math.max(1,y.width>>gt),j=Math.max(1,y.height>>gt);st===n.TEXTURE_3D||st===n.TEXTURE_2D_ARRAY?e.texImage3D(st,gt,et,it,j,y.depth,0,ht,$,null):e.texImage2D(st,gt,et,it,j,0,ht,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),yt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,st,L.__webglTexture,0,De(y)):(st===n.TEXTURE_2D||st>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,st,L.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ii(w,y,H){if(n.bindRenderbuffer(n.RENDERBUFFER,w),y.depthBuffer){let ct=y.depthTexture,st=ct&&ct.isDepthTexture?ct.type:null,gt=m(y.stencilBuffer,st),ht=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(y),gt,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(y),gt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,gt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,w)}else{let ct=y.textures;for(let st=0;st<ct.length;st++){let gt=ct[st],ht=r.convert(gt.format,gt.colorSpace),$=r.convert(gt.type),et=S(gt.internalFormat,ht,$,gt.normalized,gt.colorSpace);yt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,De(y),et,y.width,y.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,De(y),et,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,et,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function je(w,y,H){let ct=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=i.get(y.depthTexture);st.__renderTarget=y;let gt=ct?y.depthTexture.image[0]:y.depthTexture.image;(!st.__webglTexture||gt.width!==y.width||gt.height!==y.height)&&(gt.width=y.width,gt.height=y.height,y.depthTexture.needsUpdate=!0),ct?wt(y.depthTexture,0):St(y.depthTexture,0);let ht=st.__webglTexture,$=De(y),et=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+H:n.TEXTURE_2D,xt=y.depthTexture.format===ds?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===cs)yt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,et,ht,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,xt,et,ht,0);else if(y.depthTexture.format===ds)yt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,et,ht,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,xt,et,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ln(w){let y=i.get(w),H=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){let ct=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ct){let st=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ct.removeEventListener("dispose",st)};ct.addEventListener("dispose",st),y.__depthDisposeCallback=st}y.__boundDepthTexture=ct}if(w.depthTexture&&!y.__autoAllocateDepthBuffer)if(H)for(let ct=0;ct<6;ct++)je(y.__webglFramebuffer[ct],w,ct);else w.texture.mipmaps.length>0?je(y.__webglFramebuffer[0],w,0):je(y.__webglFramebuffer,w,0);else if(H){y.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ct]),y.__webglDepthbuffer[ct]===void 0)y.__webglDepthbuffer[ct]=n.createRenderbuffer(),ii(y.__webglDepthbuffer[ct],w,!1);else{let st=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=y.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,gt)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),ii(y.__webglDepthbuffer,w,!1);else{let st=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,st,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function an(w,y,H){let ct=i.get(w);y!==void 0&&Le(ct.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ln(w)}function sn(w){let y=w.texture,H=i.get(w),ct=i.get(y);w.addEventListener("dispose",V),z(w);let st=w.textures,gt=w.isWebGLCubeRenderTarget===!0,ht=st.length>1;if(ht||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=y.version,a.memory.textures++),gt){H.__webglFramebuffer=[];for(let $=0;$<6;$++)if(y.mipmaps.length>0){H.__webglFramebuffer[$]=[];for(let et=0;et<y.mipmaps.length;et++)H.__webglFramebuffer[$][et]=n.createFramebuffer()}else H.__webglFramebuffer[$]=n.createFramebuffer()}else{if(y.mipmaps.length>0){H.__webglFramebuffer=[];for(let $=0;$<y.mipmaps.length;$++)H.__webglFramebuffer[$]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(ht)for(let $=0,et=st.length;$<et;$++){let xt=i.get(st[$]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&yt(w)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let $=0;$<st.length;$++){let et=st[$];H.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[$]);let xt=r.convert(et.format,et.colorSpace),L=r.convert(et.type),it=S(et.internalFormat,xt,L,et.normalized,et.colorSpace,w.isXRRenderTarget===!0),j=De(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,it,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,H.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ii(H.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),_e(n.TEXTURE_CUBE_MAP,y);for(let $=0;$<6;$++)if(y.mipmaps.length>0)for(let et=0;et<y.mipmaps.length;et++)Le(H.__webglFramebuffer[$][et],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,et);else Le(H.__webglFramebuffer[$],w,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);R(y)?E(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let $=0,et=st.length;$<et;$++){let xt=st[$],L=i.get(xt),it=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(it=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,L.__webglTexture),_e(it,xt),Le(H.__webglFramebuffer,w,xt,n.COLOR_ATTACHMENT0+$,it,0),R(xt)&&E(it)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&($=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,ct.__webglTexture),_e($,y),y.mipmaps.length>0)for(let et=0;et<y.mipmaps.length;et++)Le(H.__webglFramebuffer[et],w,y,n.COLOR_ATTACHMENT0,$,et);else Le(H.__webglFramebuffer,w,y,n.COLOR_ATTACHMENT0,$,0);R(y)?E($):y.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&Ln(w)}function F(w){let y=w.textures;for(let H=0,ct=y.length;H<ct;H++){let st=y[H];if(R(st)&&st.mipmapsAutoUpdate===!0){let gt=T(w),ht=i.get(st).__webglTexture;e.bindTexture(gt,ht),E(gt),e.unbindTexture()}}}let yn=[];function Se(w){if(w.samples>0){if(yt(w)===!1){let y=w.textures,H=w.width,ct=w.height,st=n.COLOR_BUFFER_BIT,gt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(w),$=y.length>1;if($)for(let xt=0;xt<y.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let xt=0;xt<y.length;xt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(st|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(st|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[xt]);let L=i.get(y[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,L,0)}n.blitFramebuffer(0,0,H,ct,0,0,H,ct,st,n.NEAREST),A===!0&&(yn.length=0,yn.push(n.COLOR_ATTACHMENT0+xt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&yn.push(gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let xt=0;xt<y.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,ht.__webglColorRenderbuffer[xt]);let L=i.get(y[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,L,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&A){let y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function De(w){return Math.min(s.maxSamples,w.samples)}function yt(w){let y=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ue(w){let y=a.render.frame;l.get(w)!==y&&(l.set(w,y),w.update())}function Ot(w,y){let H=w.colorSpace,ct=w.format,st=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||H!==Ca&&H!==fs&&(ue.getTransfer(H)===Ie?(ct!==Si||st!==Gn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$t("WebGLTextures: Unsupported texture color space:",H)),y}function Xt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=Qt,this.resetTextureUnits=tt,this.getTextureUnits=At,this.setTextureUnits=Ct,this.setTexture2D=St,this.setTexture2DArray=Pt,this.setTexture3D=Gt,this.setTextureCube=wt,this.rebindTextures=an,this.setupRenderTarget=sn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=Se,this.setupDepthRenderbuffer=Ln,this.setupFrameBufferTexture=Le,this.useMultisampledRTT=yt,this.dispose=Z}function tM(n,t){function e(i,s=fs){let r,a=ue.getTransfer(s);if(i===Gn)return n.UNSIGNED_BYTE;if(i===WA)return n.UNSIGNED_SHORT_4_4_4_4;if(i===qA)return n.UNSIGNED_SHORT_5_5_5_1;if(i===rh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ah)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ih)return n.BYTE;if(i===sh)return n.SHORT;if(i===jr)return n.UNSIGNED_SHORT;if(i===QA)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===Ai)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===oh)return n.ALPHA;if(i===Ah)return n.RGB;if(i===Si)return n.RGBA;if(i===cs)return n.DEPTH_COMPONENT;if(i===ds)return n.DEPTH_STENCIL;if(i===YA)return n.RED;if(i===JA)return n.RED_INTEGER;if(i===Us)return n.RG;if(i===XA)return n.RG_INTEGER;if(i===jA)return n.RGBA_INTEGER;if(i===Ka||i===$a||i===to||i===eo)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ka)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ka)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===to)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===eo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===KA||i===$A||i===tc||i===ec)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===KA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===$A)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===tc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ec)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===nc||i===ic||i===sc||i===rc||i===ac||i===no||i===oc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===nc||i===ic)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===sc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===rc)return r.COMPRESSED_R11_EAC;if(i===ac)return r.COMPRESSED_SIGNED_R11_EAC;if(i===no)return r.COMPRESSED_RG11_EAC;if(i===oc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ac||i===cc||i===lc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===vc||i===Mc||i===yc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ac)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===cc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===lc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===hc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===uc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===dc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===fc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===pc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===mc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===gc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===xc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===vc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===yc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===_c||i===Ec||i===bc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===_c)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===bc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Sc||i===wc||i===io||i===Ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Sc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===wc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===io)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var eM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,nM=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Fi({vertexShader:eM,fragmentShader:nM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Th=class extends Di{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",A=1,c=null,l=null,u=null,h=null,d=null,v=null,_=typeof XRWebGLBinding<"u",p=new Ih,f={},M=e.getContextAttributes(),R=null,E=null,T=[],S=[],m=new oe,b=null,z=null,N=new Rn;N.viewport=new He;let U=new Rn;U.viewport=new He;let V=[N,U],J=new VA,P=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let St=T[nt];return St===void 0&&(St=new kr,T[nt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(nt){let St=T[nt];return St===void 0&&(St=new kr,T[nt]=St),St.getGripSpace()},this.getHand=function(nt){let St=T[nt];return St===void 0&&(St=new kr,T[nt]=St),St.getHandSpace()};function X(nt){let St=S.indexOf(nt.inputSource);if(St===-1)return;let Pt=T[St];Pt!==void 0&&(Pt.update(nt.inputSource,nt.frame,c||a),Pt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function W(){s.removeEventListener("select",X),s.removeEventListener("selectstart",X),s.removeEventListener("selectend",X),s.removeEventListener("squeeze",X),s.removeEventListener("squeezestart",X),s.removeEventListener("squeezeend",X),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",K);for(let nt=0;nt<T.length;nt++){let St=S[nt];St!==null&&(S[nt]=null,T[nt].disconnect(St))}P=null,Z=null,p.reset();for(let nt in f)delete f[nt];if(t.setRenderTarget(R),d=null,h=null,u=null,s=null,E=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),z!==null){let nt=z.camera;nt.fov=z.fov,nt.zoom=z.zoom,nt.updateProjectionMatrix(),z=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){r=nt,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){o=nt,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(nt){c=nt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",X),s.addEventListener("selectstart",X),s.addEventListener("selectend",X),s.addEventListener("squeeze",X),s.addEventListener("squeezestart",X),s.addEventListener("squeezeend",X),s.addEventListener("end",W),s.addEventListener("inputsourceschange",K),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pt=null,Gt=null,wt=null;M.depth&&(wt=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Pt=M.stencil?ds:cs,Gt=M.stencil?rr:Ei);let qt={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(qt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new Xn(h.textureWidth,h.textureHeight,{format:Si,type:Gn,depthTexture:new hs(h.textureWidth,h.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Pt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Pt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Pt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Xn(d.framebufferWidth,d.framebufferHeight,{format:Si,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(A),c=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function K(nt){for(let St=0;St<nt.removed.length;St++){let Pt=nt.removed[St],Gt=S.indexOf(Pt);Gt>=0&&(S[Gt]=null,T[Gt].disconnect(Pt))}for(let St=0;St<nt.added.length;St++){let Pt=nt.added[St],Gt=S.indexOf(Pt);if(Gt===-1){for(let qt=0;qt<T.length;qt++)if(qt>=S.length){S.push(Pt),Gt=qt;break}else if(S[qt]===null){S[qt]=Pt,Gt=qt;break}if(Gt===-1)break}let wt=T[Gt];wt&&wt.connect(Pt)}}function G(nt,St){St===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(St.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let St=nt.near,Pt=nt.far;p.texture!==null&&(p.depthNear>0&&(St=p.depthNear),p.depthFar>0&&(Pt=p.depthFar)),J.near=U.near=N.near=St,J.far=U.far=N.far=Pt,(P!==J.near||Z!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),P=J.near,Z=J.far),J.layers.mask=nt.layers.mask|6,N.layers.mask=J.layers.mask&-5,U.layers.mask=J.layers.mask&-3;let Gt=nt.parent,wt=J.cameras;G(J,Gt);for(let qt=0;qt<wt.length;qt++)G(wt[qt],Gt);J.projectionMatrix.copy(N.projectionMatrix),J.projectionMatrixInverse.copy(N.projectionMatrixInverse),z===null&&nt.isPerspectiveCamera&&(z={camera:nt,fov:nt.fov,zoom:nt.zoom}),tt(nt,J,Gt)};function tt(nt,St,Pt){Pt===null?nt.matrix.copy(St.matrixWorld):(nt.matrix.copy(Pt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(St.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(St.projectionMatrix),nt.projectionMatrixInverse.copy(St.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=MA*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(h===null&&d===null))return A},this.setFoveation=function(nt){A=nt,h!==null&&(h.fixedFoveation=nt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=nt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(J)},this.getCameraTexture=function(nt){return f[nt]};let At=null;function Ct(nt,St){if(l=St.getViewerPose(c||a),v=St,l!==null){let Pt=l.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let Gt=!1;Pt.length!==J.cameras.length&&(J.cameras.length=0,Gt=!0);for(let Ht=0;Ht<Pt.length;Ht++){let _e=Pt[Ht],xe=null;if(d!==null)xe=d.getViewport(_e);else{let nn=u.getViewSubImage(h,_e);xe=nn.viewport,Ht===0&&(t.setRenderTargetTextures(E,nn.colorTexture,nn.depthStencilTexture),t.setRenderTarget(E))}let ce=V[Ht];ce===void 0&&(ce=new Rn,ce.layers.enable(Ht),ce.viewport=new He,V[Ht]=ce),ce.matrix.fromArray(_e.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(_e.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(xe.x,xe.y,xe.width,xe.height),Ht===0&&(J.matrix.copy(ce.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),Gt===!0&&J.cameras.push(ce)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Ht=u.getDepthInformation(Pt[0]);Ht&&Ht.isValid&&Ht.texture&&p.init(Ht,s.renderState)}if(wt&&wt.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Ht=0;Ht<Pt.length;Ht++){let _e=Pt[Ht].camera;if(_e){let xe=f[_e];xe||(xe=new ka,f[_e]=xe);let ce=u.getCameraImage(_e);xe.sourceTexture=ce}}}}for(let Pt=0;Pt<T.length;Pt++){let Gt=S[Pt],wt=T[Pt];Gt!==null&&wt!==void 0&&wt.update(Gt,St,c||a)}At&&At(nt,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),v=null}let Qt=new rf;Qt.setAnimationLoop(Ct),this.setAnimationLoop=function(nt){At=nt},this.dispose=function(){}}},iM=new Te,pf=new ne;pf.set(-1,0,0,0,1,0,0,0,1);function sM(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,ph(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,M,R,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),l(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),h(p,f),f.isMeshPhysicalMaterial&&d(p,f,E)):f.isMeshMatcapMaterial?(r(p,f),v(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),_(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?A(p,f,M,R):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===En&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===En&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let M=t.get(f),R=M.envMap,E=M.envMapRotation;R&&(p.envMap.value=R,p.envMapRotation.value.setFromMatrix4(iM.makeRotationFromEuler(E)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pf),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function A(p,f,M,R){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*M,p.scale.value=R*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,M){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===En&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){let M=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function rM(n,t,e,i){let s={},r={};function a(M,R){let E=R.program;i.uniformBlockBinding(M,E,s[M.id])}function o(M,R){let E=s[M.id];E===void 0&&(v(M),E=A(M),s[M.id]=E,M.addEventListener("dispose",p));let T=R.program;i.updateUBOMapping(M,T);let S=t.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function A(M){let R=n.createBuffer(),E=M.__size,T=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),R}function c(M){let R=s[M.id],E=M.uniforms,T=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,R);for(let S=0,m=E.length;S<m;S++){let b=E[S];if(Array.isArray(b))for(let z=0,N=b.length;z<N;z++)l(b[z],S,z,T);else l(b,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(M,R,E,T){if(h(M,R,E,T)===!0){let S=M.__offset,m=M.value;if(Array.isArray(m)){let b=0;for(let z=0;z<m.length;z++){let N=m[z],U=_(N,!0);u(N,M.__data,b),b+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,M.__data)}}function u(M,R,E){typeof M=="number"||typeof M=="boolean"?R[E]=M:M.isMatrix3?(R[E]=M.elements[0],R[E+1]=M.elements[1],R[E+2]=M.elements[2],R[E+3]=0,R[E+4]=M.elements[3],R[E+5]=M.elements[4],R[E+6]=M.elements[5],R[E+7]=0,R[E+8]=M.elements[6],R[E+9]=M.elements[7],R[E+10]=M.elements[8],R[E+11]=0):ArrayBuffer.isView(M)?R.set(M.subarray(0,R.length-E),E):M.toArray(R,E)}function h(M,R,E,T){let S=M.value,m=R+"_"+E;if(Array.isArray(S)){T[m]===void 0&&(T[m]=[]);let b=T[m],z=!1;for(let N=0;N<S.length;N++)d(S[N],b,N)===!0&&(z=!0);return z}return d(S,T,m)}function d(M,R,E){if(R[E]===void 0)return typeof M=="number"||typeof M=="boolean"?R[E]=M:ArrayBuffer.isView(M)?R[E]=M.slice():R[E]=M.clone(),!0;{let T=R[E];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return R[E]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(T.equals(M)===!1)return T.copy(M),!0}}return!1}function v(M){let R=M.uniforms,E=0,T=16;for(let m=0,b=R.length;m<b;m++){let z=Array.isArray(R[m])?R[m]:[R[m]];for(let N=0,U=z.length;N<U;N++){let V=z[N],J=Array.isArray(V.value)?V.value:[V.value],P=Array.isArray(R[m])||Array.isArray(V.value),Z=E;for(let W=0,K=J.length;W<K;W++){let G=J[W],tt=_(G,P),At=E%T,Ct=At%tt.boundary,Qt=At+Ct;E+=Ct,Qt!==0&&T-Qt<tt.storage&&(E+=T-Qt),W===0&&(Z=E),E+=tt.storage}let X=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new X((E-Z)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Z}}let S=E%T;return S>0&&(E+=T-S),M.__size=E,M.__cache={},this}function _(M,R){let E={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(E.boundary=4,E.storage=4):M.isVector2?(E.boundary=8,E.storage=8):M.isVector3||M.isColor?(E.boundary=16,E.storage=12):M.isVector4?(E.boundary=16,E.storage=16):M.isMatrix3?(E.boundary=16,E.storage=48):M.isMatrix4?(E.boundary=16,E.storage=64):M.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(E.boundary=16,E.storage=M.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",M),R===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(M){let R=M.target;R.removeEventListener("dispose",p),n.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function f(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:f}}var aM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Vi=null;function oM(){return Vi===null&&(Vi=new za(aM,16,16,Us,bi),Vi.name="DFG_LUT",Vi.minFilter=Bn,Vi.magFilter=Bn,Vi.wrapS=Li,Vi.wrapT=Li,Vi.generateMipmaps=!1,Vi.needsUpdate=!0),Vi}var Lc=class{constructor(t={}){let{canvas:e=Td(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Gn}=t;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;let _=d,p=new Set([jA,XA,JA]),f=new Set([Gn,Ei,jr,rr,WA,qA]),M=new Uint32Array(4),R=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},T=null,S=null,m=[],b=[],z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,U=!1,V=null,J=null,P=null,Z=null;this._outputColorSpace=Yn;let X=0,W=0,K=null,G=-1,tt=null,At=new He,Ct=new He,Qt=null,nt=new Rt(0),St=0,Pt=e.width,Gt=e.height,wt=1,qt=null,Ge=null,Ht=new He(0,0,Pt,Gt),_e=new He(0,0,Pt,Gt),xe=!1,ce=new Ps,nn=new bA,Xe=!1,mn=!1,Le=new Te,ii=new k,je=new He,Ln={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},an=!1;function sn(){return K===null?wt:1}let F=i;function yn(g,C){return e.getContext(g,C)}let Se,De,yt,Ue,Ot,Xt,w,y,H,ct,st,gt,ht,$,et,xt,L,it,j,Mt,pt,vt,Bt;try{let g={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ft,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",bt,!1),F===null){let C="webgl2";if(F=yn(C,g),F===null)throw yn(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(g){throw e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),$t("WebGLRenderer: "+g.message),g}function re(){Se=new xx(F),Se.init(),pt=new tM(F,Se),De=new ox(F,Se,t,pt),yt=new Kv(F,Se),De.reversedDepthBuffer&&h&&yt.buffers.depth.setReversed(!0),J=F.createFramebuffer(),P=F.createFramebuffer(),Z=F.createFramebuffer(),Ue=new yx(F),Ot=new zv,Xt=new $v(F,Se,yt,Ot,De,pt,Ue),w=new gx(N),y=new Em(F),vt=new rx(F,y),H=new vx(F,y,Ue,vt),ct=new Ex(F,H,y,vt,Ue),it=new _x(F,De,Xt),et=new Ax(Ot),st=new Fv(N,w,Se,De,vt,et),gt=new sM(N,Ot),ht=new Vv,$=new Wv(Se),L=new sx(N,w,yt,ct,v,A),xt=new jv(N,ct,De),Bt=new rM(F,Ue,De,yt),j=new ax(F,Se,Ue),Mt=new Mx(F,Se,Ue),Ue.programs=st.programs,N.capabilities=De,N.extensions=Se,N.properties=Ot,N.renderLists=ht,N.shadowMap=xt,N.state=yt,N.info=Ue}_!==Gn&&(z=new Sx(_,e.width,e.height,o,s,r));let ut=new Th(N,F);this.xr=ut,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let g=Se.get("WEBGL_lose_context");g&&g.loseContext()},this.forceContextRestore=function(){let g=Se.get("WEBGL_lose_context");g&&g.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(g){g!==void 0&&(wt=g,this.setSize(Pt,Gt,!1))},this.getSize=function(g){return g.set(Pt,Gt)},this.setSize=function(g,C,D=!0){if(ut.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Pt=g,Gt=C,e.width=Math.floor(g*wt),e.height=Math.floor(C*wt),D===!0&&(e.style.width=g+"px",e.style.height=C+"px"),z!==null&&z.setSize(e.width,e.height),this.setViewport(0,0,g,C)},this.getDrawingBufferSize=function(g){return g.set(Pt*wt,Gt*wt).floor()},this.setDrawingBufferSize=function(g,C,D){Pt=g,Gt=C,wt=D,e.width=Math.floor(g*D),e.height=Math.floor(C*D),this.setViewport(0,0,g,C)},this.setEffects=function(g){if(_===Gn){$t("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(g){for(let C=0;C<g.length;C++)if(g[C].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}z.setEffects(g||[])},this.getCurrentViewport=function(g){return g.copy(At)},this.getViewport=function(g){return g.copy(Ht)},this.setViewport=function(g,C,D,B){g.isVector4?Ht.set(g.x,g.y,g.z,g.w):Ht.set(g,C,D,B),yt.viewport(At.copy(Ht).multiplyScalar(sn()).round())},this.getScissor=function(g){return g.copy(_e)},this.setScissor=function(g,C,D,B){g.isVector4?_e.set(g.x,g.y,g.z,g.w):_e.set(g,C,D,B),yt.scissor(Ct.copy(_e).multiplyScalar(sn()).round())},this.getScissorTest=function(){return xe},this.setScissorTest=function(g){yt.setScissorTest(xe=g)},this.setOpaqueSort=function(g){qt=g},this.setTransparentSort=function(g){Ge=g},this.getClearColor=function(g){return g.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(g=!0,C=!0,D=!0){let B=0;if(g){let O=!1;if(K!==null){let at=K.texture.format;O=p.has(at)}if(O){let at=K.texture.type,dt=f.has(at),ot=L.getClearColor(),Et=L.getClearAlpha(),Lt=ot.r,Kt=ot.g,ie=ot.b;dt?(M[0]=Lt,M[1]=Kt,M[2]=ie,M[3]=Et,F.clearBufferuiv(F.COLOR,0,M)):(R[0]=Lt,R[1]=Kt,R[2]=ie,R[3]=Et,F.clearBufferiv(F.COLOR,0,R))}else B|=F.COLOR_BUFFER_BIT}C&&(B|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),D&&(B|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&F.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(g){g.setRenderer(this),V=g},this.dispose=function(){e.removeEventListener("webglcontextlost",Ft,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),L.dispose(),ht.dispose(),$.dispose(),Xt.dispose(),Ot.dispose(),w.dispose(),ct.dispose(),H.dispose(),vt.dispose(),Bt.dispose(),st.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",vs),ut.removeEventListener("sessionend",Qs),Pi.stop()};function Ft(g){g.preventDefault(),dh("WebGLRenderer: Context Lost."),U=!0}function jt(){dh("WebGLRenderer: Context Restored."),U=!1;let g=Ue.autoReset,C=xt.enabled,D=xt.autoUpdate,B=xt.needsUpdate,O=xt.type;re(),Ue.autoReset=g,xt.enabled=C,xt.autoUpdate=D,xt.needsUpdate=B,xt.type=O}function bt(g){$t("WebGLRenderer: A WebGL context could not be created. Reason: ",g.statusMessage)}function Ee(g){let C=g.target;C.removeEventListener("dispose",Ee),Ke(C)}function Ke(g){gi(g),Ot.remove(g)}function gi(g){let C=Ot.get(g).programs;C!==void 0&&(C.forEach(function(D){st.releaseProgram(D)}),g.isShaderMaterial&&st.releaseShaderCache(g))}this.renderBufferDirect=function(g,C,D,B,O,at){C===null&&(C=Ln);let dt=O.isMesh&&O.matrixWorld.determinantAffine()<0,ot=ul(g,C,D,B,O);yt.setMaterial(B,dt);let Et=D.index,Lt=1;if(B.wireframe===!0){if(Et=H.getWireframeAttribute(D),Et===void 0)return;Lt=2}let Kt=D.drawRange,ie=D.attributes.position,Tt=Kt.start*Lt,ae=(Kt.start+Kt.count)*Lt;at!==null&&(Tt=Math.max(Tt,at.start*Lt),ae=Math.min(ae,(at.start+at.count)*Lt)),Et!==null?(Tt=Math.max(Tt,0),ae=Math.min(ae,Et.count)):ie!=null&&(Tt=Math.max(Tt,0),ae=Math.min(ae,ie.count));let Ce=ae-Tt;if(Ce<0||Ce===1/0)return;vt.setup(O,B,ot,D,Et);let we,ve=j;if(Et!==null&&(we=y.get(Et),ve=Mt,ve.setIndex(we)),O.isMesh)B.wireframe===!0?(yt.setLineWidth(B.wireframeLinewidth*sn()),ve.setMode(F.LINES)):ve.setMode(F.TRIANGLES);else if(O.isLine){let Sn=B.linewidth;Sn===void 0&&(Sn=1),yt.setLineWidth(Sn*sn()),O.isLineSegments?ve.setMode(F.LINES):O.isLineLoop?ve.setMode(F.LINE_LOOP):ve.setMode(F.LINE_STRIP)}else O.isPoints?ve.setMode(F.POINTS):O.isSprite&&ve.setMode(F.TRIANGLES);if(O.isBatchedMesh)if(Se.get("WEBGL_multi_draw"))ve.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Sn=O._multiDrawStarts,Dt=O._multiDrawCounts,Dn=O._multiDrawCount,be=Et?y.get(Et).bytesPerElement:1,Ws=Ot.get(B).currentProgram.getUniforms();for(let wn=0;wn<Dn;wn++)Ws.setValue(F,"_gl_DrawID",wn),ve.render(Sn[wn]/be,Dt[wn])}else if(O.isInstancedMesh)ve.renderInstances(Tt,Ce,O.count);else if(D.isInstancedBufferGeometry){let Sn=D._maxInstanceCount!==void 0?D._maxInstanceCount:1/0,Dt=Math.min(D.instanceCount,Sn);ve.renderInstances(Tt,Ce,Dt)}else ve.render(Tt,Ce)};function xa(g,C,D,B){V!==null&&g.isNodeMaterial&&V.setObject(B,g),Xe===!0&&et.setState(g,D,!1),g.transparent===!0&&g.side===zi&&g.forceSinglePass===!1?(g.side=En,g.needsUpdate=!0,Ms(g,C,B),g.side=Bs,g.needsUpdate=!0,Ms(g,C,B),g.side=zi):Ms(g,C,B)}this.compile=function(g,C,D=null){D===null&&(D=g),V!==null&&V.renderStart(g,C,D),S=$.get(D),S.init(C),b.push(S),D.traverseVisible(function(O){O.isLight&&O.layers.test(C.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),g!==D&&g.traverseVisible(function(O){O.isLight&&O.layers.test(C.layers)&&(S.pushLight(O),O.castShadow&&S.pushShadow(O))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),mn=this.localClippingEnabled,Xe=et.init(this.clippingPlanes,mn),Xe===!0&&et.setGlobalState(this.clippingPlanes,C),V!==null&&xt.render(S.state.shadowsArray,D,C);let B=new Set;return g.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let at=O.material;if(at)if(Array.isArray(at))for(let dt=0;dt<at.length;dt++){let ot=at[dt];xa(ot,D,C,O),B.add(ot)}else xa(at,D,C,O),B.add(at)}),S=b.pop(),V!==null&&V.renderEnd(),B},this.compileAsync=function(g,C,D=null){let B=this.compile(g,C,D);return new Promise(O=>{function at(){if(B.forEach(function(dt){let Et=Ot.get(dt).currentProgram;(Et===void 0||Et.isReady())&&B.delete(dt)}),B.size===0){O(g);return}setTimeout(at,10)}Se.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let Qn=null;function es(g){Qn&&Qn(g)}function vs(){Pi.stop()}function Qs(){Pi.start()}let Pi=new rf;Pi.setAnimationLoop(es),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(g){Qn=g,ut.setAnimationLoop(g),g===null?Pi.stop():Pi.start()},ut.addEventListener("sessionstart",vs),ut.addEventListener("sessionend",Qs),this.render=function(g,C){if(C!==void 0&&C.isCamera!==!0){$t("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;V!==null&&V.renderStart(g,C);let D=ut.enabled===!0&&ut.isPresenting===!0,B=z!==null&&(K===null||D)&&z.begin(N,K);if(g.matrixWorldAutoUpdate===!0&&g.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(z===null||z.isCompositing()===!1)&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(C),C=ut.getCamera()),g.isScene===!0&&g.onBeforeRender(N,g,C,K),S=$.get(g,b.length),S.init(C),S.state.textureUnits=Xt.getTextureUnits(),b.push(S),Le.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?nn.setFromArrayCamera(C):ce.setFromProjectionMatrix(Le,ri,C.reversedDepth),mn=this.localClippingEnabled,Xe=et.init(this.clippingPlanes,mn),T=ht.get(g,m.length),T.init(),m.push(T),this.info.render.frame++,ut.enabled===!0&&ut.isPresenting===!0){let dt=N.xr.getDepthSensingMesh();dt!==null&&xr(dt,C,-1/0,N.sortObjects)}xr(g,C,0,N.sortObjects),T.finish(),V!==null&&V.updateLights(S.state.lightsArray),N.sortObjects===!0&&T.sort(qt,Ge),an=ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1,an&&L.addToRenderList(T,g),this.info.autoReset===!0&&this.info.reset(),Xe===!0&&et.beginShadows();let O=S.state.shadowsArray;if(xt.render(O,g,C),Xe===!0&&et.endShadows(),(B&&z.hasRenderPass())===!1){let dt=T.opaque,ot=T.transmissive;if(S.setupLights(),C.isArrayCamera){let Et=C.cameras;if(ot.length>0)for(let Lt=0,Kt=Et.length;Lt<Kt;Lt++){let ie=Et[Lt];Ma(dt,ot,g,ie)}an&&L.render(g);for(let Lt=0,Kt=Et.length;Lt<Kt;Lt++){let ie=Et[Lt];va(T,g,ie,ie.viewport)}}else ot.length>0&&Ma(dt,ot,g,C),an&&L.render(g),va(T,g,C)}K!==null&&W===0&&(Xt.updateMultisampleRenderTarget(K),Xt.updateRenderTargetMipmap(K)),B&&z.end(N),g.isScene===!0&&g.onAfterRender(N,g,C),vt.resetDefaultState(),G=-1,tt=null,b.pop(),b.length>0?(S=b[b.length-1],Xt.setTextureUnits(S.state.textureUnits),Xe===!0&&et.setGlobalState(N.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,V!==null&&V.renderEnd()};function xr(g,C,D,B){if(g.visible===!1)return;if(g.layers.test(C.layers)){if(g.isGroup)D=g.renderOrder;else if(g.isLOD)g.autoUpdate===!0&&g.update(C);else if(g.isLight)S.pushLight(g),g.castShadow&&S.pushShadow(g);else if(g.isSprite){let dt=C.isArrayCamera?nn:ce;if(!g.frustumCulled||g.intersectsFrustum(dt)){B&&je.setFromMatrixPosition(g.matrixWorld).applyMatrix4(Le);let ot=ct.update(g),Et=g.material;Et.visible&&T.push(g,ot,Et,D,je.z,null,C)}}else if(g.isMesh||g.isLine||g.isPoints){let dt=C.isArrayCamera?nn:ce;if(!g.frustumCulled||g.intersectsFrustum(dt)){let ot=ct.update(g),Et=g.material;if(B&&(g.boundingSphere!==void 0?(g.boundingSphere===null&&g.computeBoundingSphere(),je.copy(g.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),je.copy(ot.boundingSphere.center)),je.applyMatrix4(g.matrixWorld).applyMatrix4(Le)),Array.isArray(Et)){let Lt=ot.groups;for(let Kt=0,ie=Lt.length;Kt<ie;Kt++){let Tt=Lt[Kt],ae=Et[Tt.materialIndex];ae&&ae.visible&&T.push(g,ot,ae,D,je.z,Tt,C)}}else Et.visible&&T.push(g,ot,Et,D,je.z,null,C)}}}let at=g.children;for(let dt=0,ot=at.length;dt<ot;dt++)xr(at[dt],C,D,B)}function va(g,C,D,B){let{opaque:O,transmissive:at,transparent:dt}=g;S.setupLightsView(D),Xe===!0&&et.setGlobalState(N.clippingPlanes,D),B&&yt.viewport(At.copy(B)),O.length>0&&vr(O,C,D),at.length>0&&vr(at,C,D),dt.length>0&&vr(dt,C,D),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function Ma(g,C,D,B){if((D.isScene===!0?D.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let Tt=Se.has("EXT_color_buffer_half_float")||Se.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new Xn(1,1,{generateMipmaps:!0,type:Tt?bi:Gn,minFilter:us,samples:Math.max(4,De.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ue.workingColorSpace})}let at=S.state.transmissionRenderTarget[B.id],dt=B.viewport||At;at.setSize(dt.z*N.transmissionResolutionScale,dt.w*N.transmissionResolutionScale);let ot=N.getRenderTarget(),Et=N.getActiveCubeFace(),Lt=N.getActiveMipmapLevel();N.setRenderTarget(at),N.getClearColor(nt),St=N.getClearAlpha(),St<1&&N.setClearColor(16777215,.5),N.clear(),an&&L.render(D);let Kt=N.toneMapping;N.toneMapping=Oi;let ie=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),Xe===!0&&et.setGlobalState(N.clippingPlanes,B),vr(g,D,B),Xt.updateMultisampleRenderTarget(at),Xt.updateRenderTargetMipmap(at),Se.has("WEBGL_multisampled_render_to_texture")===!1){let Tt=!1;for(let ae=0,Ce=C.length;ae<Ce;ae++){let we=C[ae],{object:ve,geometry:Sn,material:Dt,group:Dn}=we;if(Dt.side===zi&&ve.layers.test(B.layers)){let be=Dt.side;Dt.side=En,Dt.needsUpdate=!0,zo(ve,D,B,Sn,Dt,Dn),Dt.side=be,Dt.needsUpdate=!0,Tt=!0}}Tt===!0&&(Xt.updateMultisampleRenderTarget(at),Xt.updateRenderTargetMipmap(at))}N.setRenderTarget(ot,Et,Lt),N.setClearColor(nt,St),ie!==void 0&&(B.viewport=ie),N.toneMapping=Kt}function vr(g,C,D){let B=C.isScene===!0?C.overrideMaterial:null;for(let O=0,at=g.length;O<at;O++){let dt=g[O],{object:ot,geometry:Et,group:Lt}=dt,Kt=dt.material;Kt.allowOverride===!0&&B!==null&&(Kt=B),ot.layers.test(D.layers)&&zo(ot,C,D,Et,Kt,Lt)}}function zo(g,C,D,B,O,at){V!==null&&O.isNodeMaterial&&V.setObject(g,O),g.onBeforeRender(N,C,D,B,O,at),g.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,g.matrixWorld),g.normalMatrix.getNormalMatrix(g.modelViewMatrix),O.onBeforeRender(N,C,D,B,g,at),O.transparent===!0&&O.side===zi&&O.forceSinglePass===!1?(O.side=En,O.needsUpdate=!0,N.renderBufferDirect(D,C,B,O,g,at),O.side=Bs,O.needsUpdate=!0,N.renderBufferDirect(D,C,B,O,g,at),O.side=zi):N.renderBufferDirect(D,C,B,O,g,at),g.onAfterRender(N,C,D,B,O,at)}function Mr(g){let C=0;for(let D of g)D.texture!==null&&C++;return C}function Ms(g,C,D){C.isScene!==!0&&(C=Ln);let B=Ot.get(g),O=S.state.lights,at=S.state.shadowsArray,dt=O.state.version,ot=st.getParameters(g,O.state,at,C,D,S.state.lightProbeGridArray),Et=st.getProgramCacheKey(ot),Lt=B.programs;B.environment=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?C.environment:null,B.fog=C.fog;let Kt=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap;B.envMap=w.get(g.envMap||B.environment,Kt),B.envMapRotation=B.environment!==null&&g.envMap===null?C.environmentRotation:g.envMapRotation,Lt===void 0&&(g.addEventListener("dispose",Ee),Lt=new Map,B.programs=Lt,B.programVariants=new Map);let ie=Lt.get(Et);if(ie!==void 0){if(B.currentProgram===ie&&B.lightsStateVersion===dt)return yr(g,ot),ie}else ot.uniforms=st.getUniforms(g),V!==null&&g.isNodeMaterial&&V.build(g,D,ot),g.onBeforeCompile(ot,N),ie=st.acquireProgram(ot,Et),Lt.set(Et,ie),B.uniforms=ot.uniforms;let Tt=B.uniforms;return(!g.isShaderMaterial&&!g.isRawShaderMaterial||g.clipping===!0)&&(Tt.clippingPlanes=et.uniform),yr(g,ot),B.needsLights=lt(g),B.lightsStateVersion=dt,B.needsLights&&(Tt.ambientLightColor.value=O.state.ambient,Tt.lightProbe.value=O.state.probe,Tt.sunLights.value=O.state.sun,Tt.sunLightShadows.value=O.state.sunShadow,Tt.directionalLights.value=O.state.directional,Tt.directionalLightShadows.value=O.state.directionalShadow,Tt.spotLights.value=O.state.spot,Tt.spotLightShadows.value=O.state.spotShadow,Tt.rectAreaLights.value=O.state.rectArea,Tt.ltc_1.value=O.state.rectAreaLTC1,Tt.ltc_2.value=O.state.rectAreaLTC2,Tt.pointLights.value=O.state.point,Tt.pointLightShadows.value=O.state.pointShadow,Tt.hemisphereLights.value=O.state.hemi,Tt.sunShadowMatrix.value=O.state.sunShadowMatrix,Tt.sunShadowCascade.value=O.state.sunShadowCascade,Tt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Tt.spotLightMatrix.value=O.state.spotLightMatrix,Tt.spotLightMap.value=O.state.spotLightMap,Tt.pointShadowMatrix.value=O.state.pointShadowMatrix),B.numLightProbeGrids=Mr(S.state.lightProbeGridArray),B.currentProgram=ie,B.uniformsList=null,ie}function Oo(g,C,D,B,O){let at=Ot.get(g),dt=at.currentProgram.id+","+B+","+O,ot=at.programVariants.get(dt);return ot===void 0?(ot=Ms(g,C,D),at.programVariants.set(dt,ot)):(at.currentProgram=ot,at.uniformsList=null,at.outputColorSpace=B,at.toneMapping=O),ot}function ya(g){if(g.uniformsList===null){let C=g.currentProgram.getUniforms();g.uniformsList=Kr.seqWithValue(C.seq,g.uniforms)}return g.uniformsList}function yr(g,C){let D=Ot.get(g);D.outputColorSpace=C.outputColorSpace,D.batching=C.batching,D.batchingColor=C.batchingColor,D.instancing=C.instancing,D.instancingColor=C.instancingColor,D.instancingMorph=C.instancingMorph,D.skinning=C.skinning,D.morphTargets=C.morphTargets,D.morphNormals=C.morphNormals,D.morphColors=C.morphColors,D.morphTargetsCount=C.morphTargetsCount,D.numClippingPlanes=C.numClippingPlanes,D.numIntersection=C.numClipIntersection,D.vertexAlphas=C.vertexAlphas,D.vertexTangents=C.vertexTangents,D.toneMapping=C.toneMapping}function ul(g,C,D,B,O){C.isScene!==!0&&(C=Ln),Xt.resetTextureUnits();let at=C.fog,dt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?C.environment:null,ot=K===null?N.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:ue.workingColorSpace,Et=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Lt=w.get(B.envMap||dt,Et),Kt=B.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,ie=!!D.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Tt=!!D.morphAttributes.position,ae=!!D.morphAttributes.normal,Ce=!!D.morphAttributes.color,we=Oi;B.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(we=N.toneMapping);let ve=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,Sn=ve!==void 0?ve.length:0,Dt=Ot.get(B),Dn=S.state.lights;if(Xe===!0&&(mn===!0||g!==tt)){let Qe=g===tt&&B.id===G;et.setState(B,g,Qe)}let be=!1,Ws=!1;B.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==Dn.state.version||O.isBatchedMesh&&Dt.batching===!1||!O.isBatchedMesh&&Dt.batching===!0||O.isBatchedMesh&&Dt.batchingColor===!0&&O._colorsTexture===null||O.isBatchedMesh&&Dt.batchingColor===!1&&O._colorsTexture!==null||O.isInstancedMesh&&Dt.instancing===!1||!O.isInstancedMesh&&Dt.instancing===!0||O.isSkinnedMesh&&Dt.skinning===!1||!O.isSkinnedMesh&&Dt.skinning===!0||O.isInstancedMesh&&Dt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Dt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Dt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Dt.instancingMorph===!1&&O.morphTexture!==null||Dt.envMap!==Lt||B.fog===!0&&Dt.fog!==at||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==et.numPlanes||Dt.numIntersection!==et.numIntersection)||Dt.vertexAlphas!==Kt||Dt.vertexTangents!==ie||Dt.morphTargets!==Tt||Dt.morphNormals!==ae||Dt.morphColors!==Ce||Dt.morphTargetsCount!==Sn||Dt.numLightProbeGrids!==Mr(S.state.lightProbeGridArray)?be=!0:(Dt.outputColorSpace!==ot||Dt.toneMapping!==we)&&(Ws=!0):(be=!0,Dt.__version=B.version);let wn=Dt.currentProgram;(be===!0||Ws===!0)&&(wn=Ws===!0?Oo(B,C,O,ot,we):Ms(B,C,O),V&&B.isNodeMaterial&&V.onUpdateProgram(B,wn,Dt));let Vo=!1,ys=!1,qs=!1,Me=wn.getUniforms(),_n=Dt.uniforms;if(yt.useProgram(wn.program)&&(Vo=!0,ys=!0,qs=!0),B.id!==G&&(G=B.id,ys=!0),Vo||tt!==g){yt.buffers.depth.getReversed()&&g.reversedDepth!==!0&&(g._reversedDepth=!0,g.updateProjectionMatrix()),Me.setValue(F,"projectionMatrix",g.projectionMatrix),Me.setValue(F,"viewMatrix",g.matrixWorldInverse);let gn=Me.map.cameraPosition;gn!==void 0&&gn.setValue(F,ii.setFromMatrixPosition(g.matrixWorld)),De.logarithmicDepthBuffer&&Me.setValue(F,"logDepthBufFC",2/(Math.log(g.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Me.setValue(F,"isOrthographic",g.isOrthographicCamera===!0),tt!==g&&(tt=g,ys=!0,qs=!0)}if(Dt.needsLights&&(Dn.state.sunShadowMap.length>0&&Me.setValue(F,"sunShadowMap",Dn.state.sunShadowMap,Xt),Dn.state.directionalShadowMap.length>0&&Me.setValue(F,"directionalShadowMap",Dn.state.directionalShadowMap,Xt),Dn.state.spotShadowMap.length>0&&Me.setValue(F,"spotShadowMap",Dn.state.spotShadowMap,Xt),Dn.state.pointShadowMap.length>0&&Me.setValue(F,"pointShadowMap",Dn.state.pointShadowMap,Xt)),O.isSkinnedMesh){Me.setOptional(F,O,"bindMatrix"),Me.setOptional(F,O,"bindMatrixInverse");let Qe=O.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Me.setValue(F,"boneTexture",Qe.boneTexture,Xt))}O.isBatchedMesh&&(Me.setOptional(F,O,"batchingTexture"),Me.setValue(F,"batchingTexture",O._matricesTexture,Xt),Me.setOptional(F,O,"batchingIdTexture"),Me.setValue(F,"batchingIdTexture",O._indirectTexture,Xt),Me.setOptional(F,O,"batchingColorTexture"),O._colorsTexture!==null&&Me.setValue(F,"batchingColorTexture",O._colorsTexture,Xt));let xi=D.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&it.update(O,D,wn),(ys||Dt.receiveShadow!==O.receiveShadow)&&(Dt.receiveShadow=O.receiveShadow,Me.setValue(F,"receiveShadow",O.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&C.environment!==null&&(_n.envMapIntensity.value=C.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=oM()),ys){if(Me.setValue(F,"toneMappingExposure",N.toneMappingExposure),Dt.needsLights&&dl(_n,qs),at&&B.fog===!0&&gt.refreshFogUniforms(_n,at),gt.refreshMaterialUniforms(_n,B,wt,Gt,S.state.transmissionRenderTarget[g.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let Qe=E,gn=0;for(let ns of S.state.lightProbeGridArray)ns.texture!==null&&(Qe.textures[gn]=ns.texture,Qe.min[gn]=ns.boundingBox.min,Qe.max[gn]=ns.boundingBox.max,Qe.resolution[gn]=ns.resolution,gn++);for(let ns in Qe)Qe[ns].length=gn;_n.probesSH.value=Qe.textures,_n.probesMin.value=Qe.min,_n.probesMax.value=Qe.max,_n.probesResolution.value=Qe.resolution}Kr.upload(F,ya(Dt),_n,Xt)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Kr.upload(F,ya(Dt),_n,Xt),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Me.setValue(F,"center",O.center),Me.setValue(F,"modelViewMatrix",O.modelViewMatrix),Me.setValue(F,"normalMatrix",O.normalMatrix),Me.setValue(F,"modelMatrix",O.matrixWorld),B.uniformsGroups!==void 0){let Qe=B.uniformsGroups;for(let gn=0,ns=Qe.length;gn<ns;gn++){let yu=Qe[gn];Bt.update(yu,wn),Bt.bind(yu,wn)}}return wn}function dl(g,C){g.ambientLightColor.needsUpdate=C,g.lightProbe.needsUpdate=C,g.sunLights.needsUpdate=C,g.sunLightShadows.needsUpdate=C,g.directionalLights.needsUpdate=C,g.directionalLightShadows.needsUpdate=C,g.pointLights.needsUpdate=C,g.pointLightShadows.needsUpdate=C,g.spotLights.needsUpdate=C,g.spotLightShadows.needsUpdate=C,g.rectAreaLights.needsUpdate=C,g.hemisphereLights.needsUpdate=C}function lt(g){return g.isMeshLambertMaterial||g.isMeshToonMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isShadowMaterial||g.isShaderMaterial&&g.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(g,C,D){let B=Ot.get(g);B.__autoAllocateDepthBuffer=g.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ot.get(g.texture).__webglTexture=C,Ot.get(g.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:D,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(g,C){let D=Ot.get(g);D.__webglFramebuffer=C,D.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(g,C=0,D=0){K=g,X=C,W=D;let B=null,O=!1,at=!1;if(g){let ot=Ot.get(g);if(ot.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(F.FRAMEBUFFER,ot.__webglFramebuffer),At.copy(g.viewport),Ct.copy(g.scissor),Qt=g.scissorTest,yt.viewport(At),yt.scissor(Ct),yt.setScissorTest(Qt),G=-1;return}else if(ot.__webglFramebuffer===void 0)Xt.setupRenderTarget(g);else if(ot.__hasExternalTextures)Xt.rebindTextures(g,Ot.get(g.texture).__webglTexture,Ot.get(g.depthTexture).__webglTexture);else if(g.depthBuffer){let Kt=g.depthTexture;if(ot.__boundDepthTexture!==Kt){if(Kt!==null&&Ot.has(Kt)&&(g.width!==Kt.image.width||g.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Xt.setupDepthRenderbuffer(g)}}let Et=g.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(at=!0);let Lt=Ot.get(g).__webglFramebuffer;g.isWebGLCubeRenderTarget?(Array.isArray(Lt[C])?B=Lt[C][D]:B=Lt[C],O=!0):g.samples>0&&Xt.useMultisampledRTT(g)===!1?B=Ot.get(g).__webglMultisampledFramebuffer:Array.isArray(Lt)?B=Lt[D]:B=Lt,At.copy(g.viewport),Ct.copy(g.scissor),Qt=g.scissorTest}else At.copy(Ht).multiplyScalar(wt).floor(),Ct.copy(_e).multiplyScalar(wt).floor(),Qt=xe;if(D!==0&&(B=J),yt.bindFramebuffer(F.FRAMEBUFFER,B)&&yt.drawBuffers(g,B),yt.viewport(At),yt.scissor(Ct),yt.setScissorTest(Qt),O){let ot=Ot.get(g.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+C,ot.__webglTexture,D)}else if(at){let ot=C;for(let Et=0;Et<g.textures.length;Et++){let Lt=Ot.get(g.textures[Et]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Et,Lt.__webglTexture,D,ot)}}else if(g!==null&&D!==0){let ot=Ot.get(g.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ot.__webglTexture,D)}G=-1};function Ut(g){let C=Ot.get(g);return(C.__readFormat!==g.format||C.__readType!==g.type)&&(C.__readFormat=g.format,C.__readType=g.type,C.__formatReadable=De.textureFormatReadable(g.format),C.__typeReadable=De.textureTypeReadable(g.type)),C}this.readRenderTargetPixels=function(g,C,D,B,O,at,dt,ot=0){if(!(g&&g.isWebGLRenderTarget)){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ot.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&dt!==void 0&&(Et=Et[dt],Array.isArray(Et)&&(Et=Et[0])),Et){yt.bindFramebuffer(F.FRAMEBUFFER,Et);try{let Lt=g.textures[ot],Kt=Lt.format,ie=Lt.type;g.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ot);let Tt=Ut(Lt);if(Tt.__formatReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Tt.__typeReadable===!1){$t("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=g.width-B&&D>=0&&D<=g.height-O&&F.readPixels(C,D,B,O,pt.convert(Kt),pt.convert(ie),at)}finally{let Lt=K!==null?Ot.get(K).__webglFramebuffer:null;yt.bindFramebuffer(F.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(g,C,D,B,O,at,dt,ot=0){if(!(g&&g.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ot.get(g).__webglFramebuffer;if(g.isWebGLCubeRenderTarget&&dt!==void 0&&(Et=Et[dt],Array.isArray(Et)&&(Et=Et[0])),Et)if(C>=0&&C<=g.width-B&&D>=0&&D<=g.height-O){yt.bindFramebuffer(F.FRAMEBUFFER,Et);let Lt=g.textures[ot],Kt=Lt.format,ie=Lt.type;g.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+ot);let Tt=Ut(Lt);if(Tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ae),F.bufferData(F.PIXEL_PACK_BUFFER,at.byteLength,F.STREAM_READ),F.readPixels(C,D,B,O,pt.convert(Kt),pt.convert(ie),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null);let Ce=K!==null?Ot.get(K).__webglFramebuffer:null;yt.bindFramebuffer(F.FRAMEBUFFER,Ce);let we=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Cd(F,we,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ae),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,at),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(ae),F.deleteSync(we),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(g,C=null,D=0){let B=Math.pow(2,-D),O=Math.floor(g.image.width*B),at=Math.floor(g.image.height*B),dt=C!==null?C.x:0,ot=C!==null?C.y:0;Xt.setTexture2D(g,0),F.copyTexSubImage2D(F.TEXTURE_2D,D,0,0,dt,ot,O,at),yt.unbindTexture()},this.copyTextureToTexture=function(g,C,D=null,B=null,O=0,at=0){let dt,ot,Et,Lt,Kt,ie,Tt,ae,Ce,we=g.isCompressedTexture?g.mipmaps[at]:g.image;if(D!==null)dt=D.max.x-D.min.x,ot=D.max.y-D.min.y,Et=D.isBox3?D.max.z-D.min.z:1,Lt=D.min.x,Kt=D.min.y,ie=D.isBox3?D.min.z:0;else{let Me=Math.pow(2,-O);dt=Math.floor(we.width*Me),ot=Math.floor(we.height*Me),g.isDataArrayTexture?Et=we.depth:g.isData3DTexture?Et=Math.floor(we.depth*Me):Et=1,Lt=0,Kt=0,ie=0}B!==null?(Tt=B.x,ae=B.y,Ce=B.z):(Tt=0,ae=0,Ce=0);let ve=pt.convert(C.format),Sn=pt.convert(C.type),Dt;C.isData3DTexture?(Xt.setTexture3D(C,0),Dt=F.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(Xt.setTexture2DArray(C,0),Dt=F.TEXTURE_2D_ARRAY):(Xt.setTexture2D(C,0),Dt=F.TEXTURE_2D),yt.activeTexture(F.TEXTURE0),yt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,C.flipY),yt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),yt.pixelStorei(F.UNPACK_ALIGNMENT,C.unpackAlignment);let Dn=yt.getParameter(F.UNPACK_ROW_LENGTH),be=yt.getParameter(F.UNPACK_IMAGE_HEIGHT),Ws=yt.getParameter(F.UNPACK_SKIP_PIXELS),wn=yt.getParameter(F.UNPACK_SKIP_ROWS),Vo=yt.getParameter(F.UNPACK_SKIP_IMAGES);yt.pixelStorei(F.UNPACK_ROW_LENGTH,we.width),yt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,we.height),yt.pixelStorei(F.UNPACK_SKIP_PIXELS,Lt),yt.pixelStorei(F.UNPACK_SKIP_ROWS,Kt),yt.pixelStorei(F.UNPACK_SKIP_IMAGES,ie);let ys=g.isDataArrayTexture||g.isData3DTexture,qs=C.isDataArrayTexture||C.isData3DTexture;if(g.isDepthTexture){let Me=Ot.get(g),_n=Ot.get(C),xi=Ot.get(Me.__renderTarget),Qe=Ot.get(_n.__renderTarget);yt.bindFramebuffer(F.READ_FRAMEBUFFER,xi.__webglFramebuffer),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Qe.__webglFramebuffer);for(let gn=0;gn<Et;gn++)ys&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.get(g).__webglTexture,O,ie+gn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ot.get(C).__webglTexture,at,Ce+gn)),F.blitFramebuffer(Lt,Kt,Lt+dt,Kt+ot,Tt,ae,Tt+dt,ae+ot,F.DEPTH_BUFFER_BIT,F.NEAREST);yt.bindFramebuffer(F.READ_FRAMEBUFFER,null),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(O!==0||g.isRenderTargetTexture||Ot.has(g)){let Me=Ot.get(g),_n=Ot.get(C);yt.bindFramebuffer(F.READ_FRAMEBUFFER,P),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,Z);for(let xi=0;xi<Et;xi++)ys?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Me.__webglTexture,O,ie+xi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Me.__webglTexture,O),qs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_n.__webglTexture,at,Ce+xi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_n.__webglTexture,at),O!==0?F.blitFramebuffer(Lt,Kt,Lt+dt,Kt+ot,Tt,ae,Tt+dt,ae+ot,F.COLOR_BUFFER_BIT,F.NEAREST):qs?F.copyTexSubImage3D(Dt,at,Tt,ae,Ce+xi,Lt,Kt,dt,ot):F.copyTexSubImage2D(Dt,at,Tt,ae,Lt,Kt,dt,ot);yt.bindFramebuffer(F.READ_FRAMEBUFFER,null),yt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else qs?g.isDataTexture||g.isData3DTexture?F.texSubImage3D(Dt,at,Tt,ae,Ce,dt,ot,Et,ve,Sn,we.data):C.isCompressedArrayTexture?F.compressedTexSubImage3D(Dt,at,Tt,ae,Ce,dt,ot,Et,ve,we.data):F.texSubImage3D(Dt,at,Tt,ae,Ce,dt,ot,Et,ve,Sn,we):g.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,at,Tt,ae,dt,ot,ve,Sn,we.data):g.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,at,Tt,ae,we.width,we.height,ve,we.data):F.texSubImage2D(F.TEXTURE_2D,at,Tt,ae,dt,ot,ve,Sn,we);yt.pixelStorei(F.UNPACK_ROW_LENGTH,Dn),yt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,be),yt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ws),yt.pixelStorei(F.UNPACK_SKIP_ROWS,wn),yt.pixelStorei(F.UNPACK_SKIP_IMAGES,Vo),at===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&F.generateMipmap(Dt),yt.unbindTexture()},this.initRenderTarget=function(g){Ot.get(g).__webglFramebuffer===void 0&&Xt.setupRenderTarget(g)},this.initTexture=function(g){g.isCubeTexture?Xt.setTextureCube(g,0):g.isData3DTexture?Xt.setTexture3D(g,0):g.isDataArrayTexture||g.isCompressedArrayTexture?Xt.setTexture2DArray(g,0):Xt.setTexture2D(g,0),yt.unbindTexture()},this.resetState=function(){X=0,W=0,K=null,yt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ue._getDrawingBufferColorSpace(t),e.unpackColorSpace=ue._getUnpackColorSpace()}};var Nt=(n,t,e,i,s,r)=>({g:n,n:t,c:e,up:i,d:s,...r}),mt={road:Nt("\uAE38\xB7\uAD50\uD1B5","\uB3C4\uB85C",10,1,"\uAC74\uBB3C\uC740 \uAE38 \uC606\uC5D0 \uC788\uC5B4\uC57C \uD574\uC694. \uD55C \uCE78\uC774 \uCC28 3,000\uB300\uB97C \uAC10\uB2F9\uD574\uC694.",{drag:1,rc:3e3}),ave:Nt("\uAE38\xB7\uAD50\uD1B5","\uAC04\uC120\uB3C4\uB85C",30,2,"\uCC28 9,000\uB300\uAC00 \uB2E4\uB2C8\uB294 \uB113\uC740 \uAE38. \uC544\uD30C\uD2B8\uAC00 \uB9CE\uC740 \uB3D9\uB124\uC758 \uB9C9\uD788\uB294 \uAE38\uC744 \uD480\uC5B4 \uC918\uC694.",{drag:1,rc:9e3}),hwy:Nt("\uAE38\xB7\uAD50\uD1B5","\uC6B0\uD68C\uB3C4\uB85C",70,4,"\uB3C4\uC2DC\uB97C \uB3CC\uC544\uAC00\uB294 \uBE60\uB978 \uAE38(2\uB9CC \uB300). \uCC28\uB4E4\uC774 \uBA3C\uC800 \uC774 \uAE38\uB85C \uBAB0\uB824 \uC2DC\uB0B4\uAC00 \uD55C\uC0B0\uD574\uC838\uC694. \uC606\uC5D0 \uAC74\uBB3C \uBB38\uC740 \uBABB \uB0B4\uC694.",{drag:1,rc:2e4}),over:Nt("\uAE38\xB7\uAD50\uD1B5","\uACE0\uAC00\uB3C4\uB85C",150,3,"\uAE30\uB465 \uC704\uB85C \uC9C0\uB098\uAC00\uB294 \uAE38(1\uB9CC 5\uCC9C \uB300). \uB2E4\uB978 \uAE38 \uC704\uB97C \uAD50\uCC28\uB85C \uC5C6\uC774 \uAC74\uB108\uAC00\uC11C \uB9C9\uD788\uC9C0 \uC54A\uC544\uC694. \uC606\uC5D0 \uAC74\uBB3C \uBB38\uC740 \uBABB \uB0B4\uC694.",{drag:1,rc:15e3,lv:1}),rotary:Nt("\uAE38\xB7\uAD50\uD1B5","\uB85C\uD130\uB9AC",60,2,"\uC2E0\uD638 \uC5C6\uC774 \uB3CC\uC544 \uB098\uAC00\uB294 \uAD50\uCC28\uB85C. \uBCF4\uD1B5 \uAD50\uCC28\uB85C\uB294 30% \uB9C9\uD788\uC9C0\uB9CC \uB85C\uD130\uB9AC\uB294 \uB9C9\uD788\uC9C0 \uC54A\uC544\uC694.",{rc:12e3}),cross:Nt("\uAE38\xB7\uAD50\uD1B5","\uD6A1\uB2E8\uBCF4\uB3C4",20,1,"\uAE38\uC744 \uC548\uC804\uD558\uAC8C \uAC74\uB108\uC694. 2\uCE78 \uC548\uC758 \uC9D1\uC740 \uAC78\uC5B4 \uB2E4\uB2C8\uB294 \uC0AC\uB78C\uC774 \uB298\uC5B4\uC694.",{drag:1,rc:2500,eco:1}),brt:Nt("\uAE38\xB7\uAD50\uD1B5","\uBC84\uC2A4 \uC804\uC6A9 \uB3C4\uB85C",200,1,"\uAFB8\uB9AC\uCC0C\uBC14\uC758 \uC790\uB791. \uAE38 \uAC00\uC6B4\uB370\uB85C \uBC84\uC2A4\uB9CC \uB2EC\uB824\uC694. \uAE38 \uB530\uB77C 3\uCE78 \uC548\uC758 \uC9D1\uC774 \uBAA8\uB450 \uBC84\uC2A4\uB97C \uD0C0\uC694.",{drag:1,rc:5e3,jobs:0,eco:1}),path:Nt("\uAE38\xB7\uAD50\uD1B5","\uAC77\uB294 \uAE38",12,.3,"\uCC28\uAC00 \uBABB \uB2E4\uB2C8\uB294 \uBCF4\uD589\uC790\xB7\uC790\uC804\uAC70 \uAE38. 2\uCE78 \uC548\uC758 \uC9D1\uC740 \uCC28\uB97C \uB35C \uD0C0\uC694.",{drag:1,eco:1}),bus:Nt("\uAE38\xB7\uAD50\uD1B5","\uBC84\uC2A4 \uC815\uB958\uC7A5",80,40,"\uC2F8\uAC8C \uC9C0\uC744 \uC218 \uC788\uC9C0\uB9CC \uAE30\uB984\uAC12\uC774 \uACC4\uC18D \uB4E4\uC5B4\uC694. 4\uCE78 \uC548\uC758 \uC9D1\uC774 \uBC84\uC2A4\uB97C \uD0C0\uC694.",{acc:1,tr:[.35,4],r:4,jobs:30,co2:3}),bike:Nt("\uAE38\xB7\uAD50\uD1B5","\uC790\uC804\uAC70 \uB300\uC5EC\uC18C",150,4,"4\uCE78 \uC548\uC758 \uC9D1\uC774 \uC790\uC804\uAC70\uB97C \uD0C0\uC694. \uC720\uC9C0\uBE44\uAC00 \uAC70\uC758 \uC548 \uB4E4\uC5B4\uC694.",{acc:1,tr:[.15,4],r:4,eco:1}),ev:Nt("\uAE38\xB7\uAD50\uD1B5","\uC804\uAE30\uCC28 \uCDA9\uC804\uC18C",300,5,"\uD55C \uACF3\uB9C8\uB2E4 \uB3C4\uC2DC \uC804\uCCB4\uC758 \uC790\uB3D9\uCC28 \uB9E4\uC5F0\uC774 8% \uC904\uC5B4\uC694. 8\uACF3\uAE4C\uC9C0 \uD6A8\uACFC\uAC00 \uC788\uC5B4\uC694.",{acc:1,use:3,eco:1,lv:1}),tram:Nt("\uAE38\xB7\uAD50\uD1B5","\uD2B8\uB7A8 \uC815\uB958\uC7A5",900,20,"\uC9D3\uB294 \uAC12\uC740 \uBE44\uC2F8\uC9C0\uB9CC \uC804\uAE30\uB85C \uB2EC\uB824 \uC720\uC9C0\uBE44\uAC00 \uC2F8\uC694. 6\uCE78 \uC548\uC758 \uC9D1\uC774 \uD0C0\uC694.",{acc:1,tr:[.55,6],r:6,jobs:60,use:4,eco:1,lv:2}),metro:Nt("\uAE38\xB7\uAD50\uD1B5","\uC804\uCCA0\uC5ED",3500,50,"10\uCE78 \uC548\uC758 \uC218\uB9CC \uBA85\uC744 \uC2E4\uC5B4 \uB098\uB974\uB294 \uD070 \uC5ED\uC774\uC5D0\uC694.",{acc:1,tr:[.75,10],r:10,jobs:200,use:15,eco:1,lv:3}),house:Nt("\uC9D1","\uB2E8\uB3C5\uC8FC\uD0DD",60,1,"150\uBA85\uC774 \uC0AC\uB294 \uB0AE\uC740 \uC9D1\uB4E4.",{acc:1,cap:150,ef:1.1}),hanok:Nt("\uC9D1","\uD55C\uC625 \uB9C8\uC744",160,2,"120\uBA85\uC774 \uC0AC\uB294 \uAE30\uC640\uC9D1 \uACE8\uBAA9. \uAD00\uAD11\uAC1D\uB3C4 \uCC3E\uC544\uC640\uC694.",{acc:1,cap:120,q:4,tour:3}),villa:Nt("\uC9D1","\uBE4C\uB77C",200,3,"450\uBA85\uC774 \uC0AC\uB294 4\uCE35 \uC9D1.",{acc:1,cap:450}),passive:Nt("\uC9D1","\uD328\uC2DC\uBE0C \uC8FC\uD0DD",420,1,"500\uBA85. \uD587\uBE5B\uACFC \uB2E8\uC5F4\uB85C \uC804\uAE30\uB97C 3\uBD84\uC758 1\uB9CC \uC368\uC694.",{acc:1,cap:500,ef:.33,q:6,eco:1,lv:1}),slab:Nt("\uC9D1","\uBCF5\uB3C4\uC2DD \uC544\uD30C\uD2B8",600,22,"1,200\uBA85. \uC2F8\uAC8C \uC9C0\uC744 \uC218 \uC788\uC9C0\uB9CC \uB0A1\uC544\uC11C \uC804\uAE30\uB97C \uB9CE\uC774 \uC4F0\uACE0 \uC218\uB9AC\uBE44\uAC00 \uB4E4\uC5B4\uC694.",{acc:1,cap:1200,ef:1.25,q:-3}),apt:Nt("\uC9D1","\uD310\uC0C1\uD615 \uC544\uD30C\uD2B8",1300,18,"2,200\uBA85\uC774 \uC0AC\uB294 20\uCE35 \uC544\uD30C\uD2B8.",{acc:1,cap:2200,lv:1}),fapt:Nt("\uC9D1","\uC232 \uC544\uD30C\uD2B8",3600,6,"2,500\uBA85. \uCE35\uB9C8\uB2E4 \uB098\uBB34\uB97C \uC2EC\uC5B4 \uACF5\uAE30\uB97C \uB9D1\uAC8C \uD558\uACE0 \uC804\uAE30\uB97C \uC808\uBC18\uB9CC \uC368\uC694.",{acc:1,cap:2500,ef:.5,q:8,green:3,air:[1.2,3],r:3,eco:1,lv:2}),tower:Nt("\uC9D1","\uD0C0\uC6CC\uD615 \uC544\uD30C\uD2B8",2600,30,"3,500\uBA85\uC774 \uC0AC\uB294 35\uCE35 \uD0C0\uC6CC.",{acc:1,cap:3500,q:2,lv:3}),mixed:Nt("\uC9D1","\uC8FC\uC0C1\uBCF5\uD569",4200,40,"4,000\uBA85\uC774 \uC0B4\uACE0 \uC544\uB798\uCE35\uC740 \uAC00\uAC8C(\uC77C\uC790\uB9AC 800)\uC608\uC694.",{acc:1,cap:4e3,q:3,jobs:800,tj:.04,shopR:5,use:8,lv:4}),sky:Nt("\uC9D1","\uCD08\uACE0\uCE35 \uB808\uC9C0\uB358\uC2A4",12e3,120,"2\xD72\uCE78. 9,000\uBA85\uC774 \uC0AC\uB294 \uB3C4\uC2DC\uC758 \uAC00\uC7A5 \uB192\uC740 \uC9D1.",{acc:1,cap:9e3,q:4,size:2,lv:5}),shop:Nt("\uC77C\uD130","\uC0C1\uAC00",100,3,"\uC9D1 5\uCE78 \uC548\uC5D0 \uAC00\uAC8C\uAC00 \uC788\uC5B4\uC57C \uD574\uC694. \uC77C\uC790\uB9AC 150.",{acc:1,jobs:150,tj:.04,use:2,trash:2,shopR:5,r:5}),market:Nt("\uC77C\uD130","\uC804\uD1B5 \uC2DC\uC7A5",350,6,"8\uCE78 \uC548\uC758 \uC9D1\uC774 \uC7A5\uC744 \uBD10\uC694. \uC77C\uC790\uB9AC 500.",{acc:1,jobs:500,tj:.04,use:4,trash:6,shopR:8,r:8,lv:1}),mall:Nt("\uC77C\uD130","\uC1FC\uD551\uBAB0",2500,40,"2\xD72\uCE78. 14\uCE78 \uC548\uC758 \uAC00\uAC8C \uBAAB\uC744 \uD558\uACE0 \uC77C\uC790\uB9AC 3,000.",{acc:1,jobs:3e3,tj:.05,use:25,trash:20,shopR:14,r:14,size:2,tour:8,lv:3}),office:Nt("\uC77C\uD130","\uC0AC\uBB34 \uBE4C\uB529",800,12,"\uC5F0\uAE30 \uC5C6\uB294 \uC77C\uC790\uB9AC 1,500.",{acc:1,jobs:1500,tj:.08,use:12,trash:4,lv:1}),otower:Nt("\uC77C\uD130","\uC624\uD53C\uC2A4 \uD0C0\uC6CC",3e3,35,"40\uCE35. \uC77C\uC790\uB9AC 4,500.",{acc:1,jobs:4500,tj:.09,use:40,trash:12,lv:3}),factory:Nt("\uC77C\uD130","\uACF5\uC7A5",250,70,"\uC77C\uC790\uB9AC 1,200. \uC2F8\uC9C0\uB9CC \uC5F0\uAE30\uAC00 5\uCE78\uAE4C\uC9C0 \uD37C\uC9C0\uACE0, \uACF5\uAE30\uB97C \uB354\uB7FD\uD78C \uAC12\uC744 \uD574\uB9C8\uB2E4 \uB0B4\uC694.",{acc:1,jobs:1200,tj:.07,use:20,trash:10,pol:[3.2,5],riv:1,co2:60,r:5}),eco:Nt("\uC77C\uD130","\uCE5C\uD658\uACBD \uACF5\uC7A5",1400,8,"\uC77C\uC790\uB9AC 1,000. \uBE44\uC2F8\uC9C0\uB9CC \uC5F0\uAE30\uAC00 \uAC70\uC758 \uC5C6\uACE0 \uC720\uC9C0\uBE44\uAC00 \uC2F8\uC694.",{acc:1,jobs:1e3,tj:.08,use:10,trash:3,pol:[.4,2],co2:4,r:2,eco:1,lv:1}),lab:Nt("\uC77C\uD130","\uC5F0\uAD6C \uB2E8\uC9C0",2200,8,"\uC77C\uC790\uB9AC 1,500. \uD55C \uACF3\uB9C8\uB2E4 \uAE68\uB057\uD55C \uC804\uAE30\uAC00 10% \uB354 \uB098\uC640\uC694. 3\uACF3\uAE4C\uC9C0 \uD6A8\uACFC\uAC00 \uC788\uC5B4\uC694.",{acc:1,jobs:1500,tj:.11,use:14,eco:1,lv:3}),farm:Nt("\uC77C\uD130","\uB3C4\uC2DC \uB18D\uC7A5",120,1,"\uCC44\uC18C\uB97C \uAE30\uB974\uB294 \uBC2D. \uC791\uC740 \uCD08\uB85D \uC27C\uD130\uB3C4 \uB3FC\uC694.",{acc:1,jobs:60,tj:.03,green:2,air:[.4,2],co2:-.5,r:2,eco:1}),hotel:Nt("\uC77C\uD130","\uD638\uD154",1500,25,"\uAD00\uAD11\uAC1D 800\uBA85\uC774 \uBB35\uC5B4\uC694. \uBCFC\uAC70\uB9AC\uAC00 \uC788\uC5B4\uC57C \uC190\uB2D8\uC774 \uC640\uC694.",{acc:1,jobs:400,tj:.05,use:10,trash:6,beds:800,lv:2}),coal:Nt("\uC804\uAE30","\uC11D\uD0C4 \uBC1C\uC804\uC18C",250,150,"\uC804\uAE30 150. \uC2F8\uAC8C \uC9D3\uC9C0\uB9CC \uC11D\uD0C4\uAC12\uC774 \uD574\uB9C8\uB2E4 \uB4E4\uACE0 \uC5F0\uAE30\uAC00 7\uCE78\uAE4C\uC9C0 \uD37C\uC838\uC694.",{acc:1,pw:150,pol:[5,7],jobs:150,riv:1,co2:300,r:7}),gas:Nt("\uC804\uAE30","\uAC00\uC2A4 \uBC1C\uC804\uC18C",320,85,"\uC804\uAE30 120. \uC11D\uD0C4\uBCF4\uB2E4 \uC9D3\uB294 \uAC12\uC740 \uBE44\uC2F8\uC9C0\uB9CC \uC5F0\uAE30\uC640 \uD0C4\uC18C\uAC00 \uC808\uBC18\uCBE4\uC774\uC5D0\uC694.",{acc:1,pw:120,pol:[2,5],jobs:100,co2:130,r:5}),solar:Nt("\uC804\uAE30","\uD0DC\uC591\uAD11",80,1,"\uC804\uAE30 10. \uD55C \uBC88 \uC9C0\uC73C\uBA74 \uD587\uBE5B\uC740 \uACF5\uC9DC\uC608\uC694.",{pw:10,cl:1,eco:1}),wind:Nt("\uC804\uAE30","\uD48D\uB825",190,2,"\uC804\uAE30 25. \uBC14\uB78C\uC73C\uB85C \uB9CC\uB4DC\uB294 \uAE68\uB057\uD55C \uC804\uAE30.",{pw:25,cl:1,eco:1}),solarf:Nt("\uC804\uAE30","\uD0DC\uC591\uAD11 \uB2E8\uC9C0",320,3,"2\xD72\uCE78. \uC804\uAE30 45.",{pw:45,cl:1,size:2,eco:1,lv:1}),hydro:Nt("\uC804\uAE30","\uC791\uC740 \uC218\uB825",650,5,"\uC804\uAE30 90. \uBB3C \uBC14\uB85C \uC606\uC5D0\uB9CC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694.",{pw:90,cl:1,wtr:1,eco:1,lv:1}),bio:Nt("\uC804\uAE30","\uBC14\uC774\uC624\uAC00\uC2A4",300,4,"\uC74C\uC2DD\uBB3C \uC4F0\uB808\uAE30\uB97C 30\uD1A4\uAE4C\uC9C0 \uBC1B\uC544, \uBC1B\uC740 \uB9CC\uD07C \uC804\uAE30\uB97C \uB9CC\uB4E4\uC5B4\uC694(\uAC00\uB4DD \uCC28\uBA74 30).",{acc:1,pw:30,cl:1,bioc:30,jobs:40,eco:1,lv:2}),h2:Nt("\uC804\uAE30","\uC218\uC18C \uBC1C\uC804\uC18C",3800,30,"2\xD72\uCE78. \uC804\uAE30 600. \uD587\uBE5B\uACFC \uBC14\uB78C\uC73C\uB85C \uB9CC\uB4E0 \uC218\uC18C\uB97C \uC368\uC11C \uC5F0\uAE30\uAC00 \uC5C6\uC5B4\uC694.",{acc:1,pw:600,cl:1,size:2,jobs:300,eco:1,lv:4}),dump:Nt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uB9E4\uB9BD\uC9C0",100,50,"\uC4F0\uB808\uAE30 60\uD1A4\uC744 \uBB3B\uC5B4\uC694. \uC2F8\uC9C0\uB9CC \uAD00\uB9AC\uBE44\uAC00 \uB4E4\uACE0 \uB0C4\uC0C8\uAC00 3\uCE78\uAE4C\uC9C0 \uD37C\uC838\uC694.",{acc:1,dumpc:60,pol:[2.5,3],riv:1,jobs:20,co2:25,r:3}),burn:Nt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC18C\uAC01\uC7A5",350,60,"\uC4F0\uB808\uAE30\uB97C 250\uD1A4\uAE4C\uC9C0 \uD0DC\uC6CC\uC694. \uD0DC\uC6B4 \uB9CC\uD07C \uC804\uAE30\uAC00 \uB098\uC624\uC9C0\uB9CC(\uAC00\uB4DD \uCC28\uBA74 15) \uC5F0\uAE30\uAC00 \uB098\uC694.",{acc:1,burn:250,pol:[1.6,4],pw:15,jobs:60,co2:70,r:4,lv:1}),recycle:Nt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC7AC\uD65C\uC6A9 \uC13C\uD130",500,8,"\uC4F0\uB808\uAE30 80\uD1A4\uC744 \uC790\uC6D0\uC73C\uB85C \uB418\uC0B4\uB824\uC694. \uC624\uC5FC\uC774 \uC5C6\uC5B4\uC694.",{acc:1,rec:80,jobs:60,eco:1}),rcenter:Nt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC790\uC6D0 \uC21C\uD658 \uB2E8\uC9C0",2200,20,"2\xD72\uCE78. \uC4F0\uB808\uAE30 500\uD1A4\uC744 \uB418\uC0B4\uB824\uC694.",{acc:1,rec:500,jobs:400,size:2,eco:1,lv:3}),wetland:Nt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC2B5\uC9C0",80,.5,"\uAC15 \uAC00\uAE4C\uC774 \uB450\uBA74 \uBB3C\uC744 \uAC78\uB7EC \uAC15\uC744 \uC0B4\uB824\uC694. \uD070\uBE44\uC5D0\uB3C4 \uC7A0\uAE30\uC9C0 \uC54A\uC544\uC694.",{drag:1,green:2,air:[.6,2],wet:1,r:2,eco:1}),purify:Nt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC815\uC218\uC7A5",900,12,"\uAC15\uBB3C\uC744 \uAC78\uB7EC \uAE68\uB057\uD55C \uC218\uB3D7\uBB3C\uB85C \uB9CC\uB4E4\uC5B4 4\uB9CC \uBA85\uC5D0\uAC8C \uBCF4\uB0B4\uC694. \uBB3C \uBC14\uB85C \uC606\uC5D0 \uC9C0\uC5B4\uC694. \uAC15\uC774 \uB354\uB7EC\uC6B0\uBA74 \uC808\uBC18\uB9CC \uB9CC\uB4E4\uC5B4\uC694.",{acc:1,wtr:1,tap:4e4,jobs:60,use:4,lv:1}),water:Nt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uD558\uC218 \uCC98\uB9AC\uC7A5",700,10,"3\uB9CC \uBA85\uC774 \uC4F0\uACE0 \uBC84\uB9B0 \uBB3C(\uD558\uC218)\uC744 \uAC78\uB7EC \uAC15\uC73C\uB85C \uB3CC\uB824\uBCF4\uB0B4\uC694.",{acc:1,wcap:3e4,jobs:50,eco:1,lv:1}),park:Nt("\uC790\uC5F0","\uACF5\uC6D0",120,1,"\uACF5\uAE30\uB97C \uB9D1\uAC8C \uD574\uC694. \uD070\uBE44\uC5D0\uB3C4 \uC7A0\uAE30\uC9C0 \uC54A\uC544 \uAC15\uAC00\uC5D0 \uB450\uAE30 \uC88B\uC544\uC694.",{drag:1,green:3,air:[1.2,2.5],r:3,eco:1}),tree:Nt("\uC790\uC5F0","\uB098\uBB34 \uC2EC\uAE30",30,0,"\uBE48 \uB545\uC744 \uC232\uC73C\uB85C \uB418\uB3CC\uB824\uC694. \uC232\uC740 \uACF5\uAE30\uB97C \uC53B\uACE0 \uD0C4\uC18C\uB97C \uBE68\uC544\uB4E4\uC5EC\uC694.",{drag:1,eco:1}),play:Nt("\uC790\uC5F0","\uB180\uC774\uD130",60,4,"\uC2F8\uAC8C \uC9C0\uC744 \uC218 \uC788\uB294 \uC791\uC740 \uC27C\uD130. 2\uCE78 \uC548\uC758 \uC9D1\uC5D0 \uCD08\uB85D \uC27C\uD130\uAC00 \uB3FC\uC694.",{green:2,air:[.3,2],r:2}),bigpark:Nt("\uC790\uC5F0","\uC911\uC559 \uACF5\uC6D0",600,8,"2\xD72\uCE78\uC758 \uD070 \uACF5\uC6D0. 7\uCE78 \uC548\uC774 \uBAA8\uB450 \uCD08\uB85D \uC27C\uD130\uAC00 \uB3FC\uC694.",{size:2,green:7,air:[2.2,5],tour:6,r:7,eco:1,lv:1}),garden:Nt("\uC790\uC5F0","\uC2DD\uBB3C\uC6D0",1500,10,"\uAFB8\uB9AC\uCC0C\uBC14\uC758 \uC720\uB9AC \uC628\uC2E4(2\xD72\uCE78). 8\uCE78 \uC548\uC774 \uCD08\uB85D \uC27C\uD130\uAC00 \uB418\uACE0 \uAD00\uAD11\uAC1D\uC774 \uC640\uC694.",{size:2,green:8,air:[2,5],tour:30,jobs:80,r:8,eco:1,lock:4}),school:Nt("\uACF5\uACF5\xB7\uBA85\uC18C","\uD559\uAD50",400,30,"\uC18C\uB3C4\uC2DC\uAC00 \uB418\uBA74 \uD544\uC694\uD574\uC694. 7\uCE78 \uC548\uC758 \uC9D1\uC774 \uB2E4\uB140\uC694.",{acc:1,svc:["school",7],jobs:80,r:7,lv:1}),clinic:Nt("\uACF5\uACF5\xB7\uBA85\uC18C","\uBCF4\uAC74\uC18C",500,35,"\uC18C\uB3C4\uC2DC\uAC00 \uB418\uBA74 \uD544\uC694\uD574\uC694. 8\uCE78 \uC548\uC758 \uC9D1\uC744 \uB3CC\uBD10\uC694.",{acc:1,svc:["health",8],jobs:80,r:8,lv:1}),fire:Nt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC18C\uBC29\uC11C",450,35,"\uC911\uC18C\uB3C4\uC2DC\uAC00 \uB418\uBA74 \uD544\uC694\uD574\uC694. 9\uCE78 \uC548\uC758 \uBD88\uC744 \uAEBC\uC694.",{acc:1,svc:["safety",9],jobs:60,r:9,lv:2}),library:Nt("\uACF5\uACF5\xB7\uBA85\uC18C","\uB3C4\uC11C\uAD00",400,20,"\uC911\uC18C\uB3C4\uC2DC\uAC00 \uB418\uBA74 \uBB38\uD654 \uC2DC\uC124\uC774 \uD544\uC694\uD574\uC694. 6\uCE78 \uC548\uC758 \uC9D1\uC774 \uCC3E\uC544\uC640\uC694.",{acc:1,svc:["culture",6],jobs:40,r:6,lv:2}),museum:Nt("\uACF5\uACF5\xB7\uBA85\uC18C","\uBC15\uBB3C\uAD00",1200,40,"10\uCE78 \uC548\uC758 \uBB38\uD654 \uC2DC\uC124\uC774 \uB418\uACE0 \uAD00\uAD11\uAC1D\uC774 \uC640\uC694.",{acc:1,svc:["culture",10],tour:20,jobs:100,r:10,lv:2}),hall:Nt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC2DC\uCCAD",1500,50,"2\xD72\uCE78. \uC2DC\uCCAD\uC774 \uC788\uC73C\uBA74 \uC870\uB840 \uC720\uC9C0\uBE44\uAC00 30% \uC904\uC5B4\uC694. \uD55C \uACF3\uC774\uBA74 \uB3FC\uC694.",{acc:1,size:2,jobs:800,use:8,lv:2}),hospital:Nt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC885\uD569\uBCD1\uC6D0",2600,120,"2\xD72\uCE78. 16\uCE78 \uC548\uC758 \uC9D1\uC744 \uB3CC\uBCF4\uB294 \uD070 \uBCD1\uC6D0.",{acc:1,size:2,svc:["health",16],jobs:1200,use:15,r:16,lv:2}),univ:Nt("\uACF5\uACF5\xB7\uBA85\uC18C","\uB300\uD559\uAD50",3e3,100,"2\xD72\uCE78. 16\uCE78 \uC548\uC774 \uBAA8\uB450 \uBC30\uC6C0\uD130\uAC00 \uB3FC\uC694.",{acc:1,size:2,svc:["school",16],jobs:1500,use:15,r:16,lv:3}),obs:Nt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC804\uB9DD \uD0C0\uC6CC",2500,30,"\uB3C4\uC2DC\uB97C \uB0B4\uB824\uB2E4\uBCF4\uB294 \uB192\uC740 \uD0D1. \uAD00\uAD11\uAC1D\uC774 \uB9CE\uC774 \uC640\uC694.",{acc:1,tour:40,jobs:100,use:5,lv:3}),stadium:Nt("\uACF5\uACF5\xB7\uBA85\uC18C","\uACBD\uAE30\uC7A5",4e3,150,"2\xD72\uCE78. 18\uCE78 \uC548\uC758 \uBB38\uD654 \uC2DC\uC124\uC774\uACE0 \uAD00\uAD11\uAC1D\uC774 \uC640\uC694.",{acc:1,size:2,svc:["culture",18],tour:30,jobs:500,use:25,r:18,lv:4}),opera:Nt("\uACF5\uACF5\xB7\uBA85\uC18C","\uCCA0\uC0AC \uC624\uD398\uB77C \uADF9\uC7A5",2500,60,"\uAFB8\uB9AC\uCC0C\uBC14\uC758 \uBA85\uBB3C(2\xD72\uCE78). \uB3CC\uC744 \uCE90\uB358 \uACF3\uC5D0 \uC1E0 \uD30C\uC774\uD504\uC640 \uD22C\uBA85\uD55C \uC9C0\uBD95\uC73C\uB85C \uC9C0\uC740 \uADF9\uC7A5.",{acc:1,size:2,svc:["culture",12],tour:45,jobs:200,r:12,lock:6}),ecot:Nt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC0DD\uD0DC \uD0C0\uC6CC",9e3,40,"2\xD72\uCE78. \uC232\uC744 \uB450\uB978 \uB3C4\uC2DC\uC758 \uC0C1\uC9D5. \uAE68\uB057\uD55C \uC804\uAE30 60, \uC77C\uC790\uB9AC 3,000.",{acc:1,size:2,tour:80,jobs:3e3,tj:.1,pw:60,cl:1,eco:1,lv:5})},na=n=>typeof n=="string"&&Object.prototype.hasOwnProperty.call(mt,n),ta=[];for(let n in mt){let t=ta.find(e=>e[0]===mt[n].g);t||ta.push(t=[mt[n].g,[]]),t[1].push(n)}var Fc=n=>!!(mt[n]&&mt[n].cap),ti={tree:{n:"\uB098\uBB34 \uC2EC\uAE30 \uC6B4\uB3D9",c:60,lv:0,d:"\uACF5\uC6D0\uACFC \uC232\uC774 \uACF5\uAE30\uB97C 30% \uB354 \uB9D1\uAC8C \uD574\uC694."},carfree:{n:"\uCC28 \uC5C6\uB294 \uB0A0",c:80,lv:0,d:"\uCC28\uB97C \uD0C0\uB294 \uC0AC\uB78C\uC774 15% \uC904\uC5B4\uC694."},swap:{n:"\uB179\uC0C9 \uAD50\uD658",c:100,lv:0,d:"\uC7AC\uD65C\uC6A9 \uC4F0\uB808\uAE30\uB97C \uBAA8\uC544 \uC624\uBA74 \uCC44\uC18C\uB85C \uBC14\uAFD4 \uC918\uC694. \uC7AC\uD65C\uC6A9 \uC2DC\uC124\uC774 30% \uB354 \uCC98\uB9AC\uD574\uC694."},filter:{n:"\uAD74\uB69D \uD544\uD130 \uC758\uBB34",c:150,lv:1,d:"\uACF5\uC7A5 \uC5F0\uAE30\uAC00 40% \uC904\uC5B4\uC694. \uACF5\uC7A5 \uC138\uAE08\uC740 10% \uC904\uC5B4\uC694."},fare:{n:"\uBC84\uC2A4 \uC694\uAE08 \uD560\uC778",c:150,lv:1,d:"\uC815\uB958\uC7A5 \uAC00\uAE4C\uC6B4 \uC9D1\uC774 \uBC84\uC2A4\uB97C \uB354 \uB9CE\uC774 \uD0C0\uC694."},roof:{n:"\uD0DC\uC591\uAD11 \uC9C0\uBD95",c:200,lv:2,d:"\uBAA8\uB4E0 \uC9D1\uC774 \uC9C0\uBD95\uC5D0 \uD0DC\uC591\uAD11\uC744 \uB2EC\uC544, \uD544\uC694\uD55C \uC804\uAE30\uC758 15%\uB97C \uC2A4\uC2A4\uB85C \uB9CC\uB4E4\uC5B4\uC694."},save:{n:"\uC5D0\uB108\uC9C0 \uC544\uB07C\uAE30",c:120,lv:2,d:"\uB3C4\uC2DC \uC804\uCCB4\uAC00 \uC804\uAE30\uB97C 12% \uB35C \uC368\uC694."},fest:{n:"\uB3C4\uC2DC \uCD95\uC81C",c:250,lv:3,d:"\uAD00\uAD11\uAC1D\uC774 30% \uB354 \uC624\uACE0 \uB3C4\uC2DC\uAC00 \uB354 \uC54C\uB824\uC838\uC694."}},Ii=[[0,"\uC791\uC740 \uB3C4\uC2DC"],[1e4,"\uC18C\uB3C4\uC2DC"],[3e4,"\uC911\uC18C\uB3C4\uC2DC"],[7e4,"\uB3C4\uC2DC"],[15e4,"\uD070 \uB3C4\uC2DC"],[3e5,"\uB300\uB3C4\uC2DC"],[5e5,"\uC0DD\uD0DC \uC218\uB3C4"]],AM=n=>{let t=0;for(let e=0;e<Ii.length;e++)n.peak>=Ii[e][0]&&(t=e);return t},Rh={1:"\uC774\uC81C \uC9D1 \uAC00\uAE4C\uC774\uC5D0 \uD559\uAD50\uC640 \uBCF4\uAC74\uC18C\uAC00 \uC788\uC5B4\uC57C \uD574\uC694. \uC218\uB3D7\uBB3C\uC744 \uBCF4\uB0BC \uC815\uC218\uC7A5\uACFC, \uC4F0\uACE0 \uBC84\uB9B0 \uBB3C\uC744 \uAC70\uB97C \uD558\uC218 \uCC98\uB9AC\uC7A5\uB3C4 \uD544\uC694\uD574\uC694.",2:"\uC774\uC81C \uC9D1 \uAC00\uAE4C\uC774\uC5D0 \uC18C\uBC29\uC11C\uC640 \uB3C4\uC11C\uAD00\xB7\uBC15\uBB3C\uAD00\uC774 \uC788\uC5B4\uC57C \uD574\uC694.",3:"\uD0C0\uC6CC\uD615 \uC544\uD30C\uD2B8\uC640 \uC624\uD53C\uC2A4 \uD0C0\uC6CC, \uC804\uCCA0\uC744 \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694. \uD070 \uB3C4\uC2DC\uB294 \uAD00\uB9AC\uBE44\uB3C4 \uB298\uC5B4\uB098\uC694.",4:"\uC8FC\uC0C1\uBCF5\uD569\uACFC \uC218\uC18C \uBC1C\uC804\uC18C\uB97C \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694.",5:"\uCD08\uACE0\uCE35 \uB808\uC9C0\uB358\uC2A4\uC640 \uC0DD\uD0DC \uD0C0\uC6CC\uB97C \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694.",6:"\uAC00\uC7A5 \uD070 \uB3C4\uC2DC\uAC00 \uB410\uC5B4\uC694."},Ch={tap:"\uC218\uB3D7\uBB3C",power:"\uC804\uAE30",job:"\uC77C\uC790\uB9AC",shop:"\uAC00\uAC8C",air:"\uACF5\uAE30",green:"\uCD08\uB85D \uC27C\uD130",trash:"\uC4F0\uB808\uAE30",traffic:"\uAD50\uD1B5",school:"\uD559\uAD50",health:"\uC758\uB8CC",safety:"\uC548\uC804",culture:"\uBB38\uD654"},mf={school:1,health:1,safety:2,culture:2},gf={tap:3,power:3,job:3,shop:2,air:5,green:3,trash:2,traffic:3,school:2,health:2,safety:2,culture:2},zc=["\uBD81\uC11C\uCABD \uC232","\uBD81\uCABD \uB4E4","\uBD81\uB3D9\uCABD \uD638\uC218","\uC11C\uCABD \uB4E4","\uCC98\uC74C \uB545","\uB3D9\uCABD \uB4E4","\uB0A8\uC11C\uCABD \uC232","\uB0A8\uCABD \uAC15\uAC00","\uB0A8\uB3D9\uCABD \uB4E4"],Oc=4,Uc=[{t:"\uB5A0\uB098\uB294 \uC0AC\uB78C\uC744 \uBD99\uC7A1\uC790",d:"\uB9E4\uB825 50 \uC774\uC0C1",ok:n=>n.attract>=50,r:300},{t:"\uC4F0\uB808\uAE30\uB97C \uC790\uC6D0\uC73C\uB85C",d:"\uC4F0\uB808\uAE30 \uC810\uC218 60",ok:n=>n.sc.waste>=60,r:400},{t:"\uC0AC\uB78C\uC774 \uBAA8\uC774\uB294 \uB3C4\uC2DC",d:"\uC778\uAD6C 1\uB9CC \uBA85",ok:n=>n.pop>=1e4,r:600},{t:"\uCC28 \uB300\uC2E0 \uBC84\uC2A4\uC640 \uC790\uC804\uAC70",d:"\uAD50\uD1B5 \uC810\uC218 50",ok:n=>n.sc.move>=50,r:600},{t:"\uAE68\uB057\uD55C \uC804\uAE30",d:"\uC5D0\uB108\uC9C0 \uC810\uC218 60",ok:n=>n.sc.energy>=60,r:800},{t:"\uAC15\uC744 \uB418\uC0B4\uB9AC\uC790",d:"\uC790\uC5F0 \uC810\uC218 70",ok:n=>n.sc.nature>=70,r:800},{t:"\uC0DD\uD0DC\uB3C4\uC2DC \uC778\uC99D",d:"\uC0DD\uD0DC \uC810\uC218 80 \xB7 \uC778\uAD6C 3\uB9CC \uBA85",ok:n=>n.eco>=80&&n.pop>=3e4,r:3e3},{t:"\uCC3E\uC544\uC624\uACE0 \uC2F6\uC740 \uB3C4\uC2DC",d:"\uAD00\uAD11\uAC1D 2,000\uBA85",ok:n=>n.st.tour>=2e3,r:2500},{t:"\uD0C4\uC18C \uC911\uB9BD \uB3C4\uC2DC",d:"\uD0C4\uC18C \uBC30\uCD9C 0 \uC774\uD558 \xB7 \uC778\uAD6C 5\uB9CC \uBA85",ok:n=>n.st.co2<=0&&n.pop>=5e4,r:5e3}],xf=7,Ph=Uc.length;function co(n){if(n<Uc.length)return Uc[n];let t=n-Uc.length,e=[7e4,1e5,15e4,2e5,3e5,4e5,5e5][t]||5e5+(t-6)*1e5;return{t:`${ki(e)} \uC0DD\uD0DC\uB3C4\uC2DC`,d:`\uC0DD\uD0DC \uC810\uC218 75 \xB7 \uC778\uAD6C ${ki(e)} \uBA85`,ok:i=>i.eco>=75&&i.pop>=e,r:Math.round(e/20)}}var ki=n=>n>=1e4?(n%1e4?(n/1e4).toFixed(1):n/1e4)+"\uB9CC":n.toLocaleString("ko-KR");function cM(n){let t=n;return()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296}var te=(n,t)=>t*66+n,qe=[[0,1],[1,0],[0,-1],[-1,0]],lM=n=>((n/66|0)/22|0)*3+(n%66/22|0),ea=(n,t)=>!!n.own[lM(t)];function Nh(n,t){if(n.own[t])return-1;let e=t%3,i=t/3|0,s=!1;for(let[r,a]of qe){let o=e+r,A=i+a;o>=0&&A>=0&&o<3&&A<3&&n.own[A*3+o]&&(s=!0)}return s?[3e3,6e3,1e4,16e3,24e3,34e3,46e3,6e4][n.own.reduce((r,a)=>r+a,0)-1]:-1}var Lh=Object.assign(Object.create(null),{road:3,cross:3,brt:3,rotary:2,ave:2,over:2,hwy:1}),$n=n=>!!Lh[n],wi=n=>!!Lh[n]||n==="path",hM=n=>wi(n)&&n!=="hwy"&&n!=="over",Vc=n=>n==="park"||n==="wetland"||n==="play"||n==="bigpark"||n==="garden"||wi(n);function or(n){let t={v:4,kind:n,mode:"class",name:"\uC6B0\uB9AC",ter:new Array(4356).fill(0),t:new Array(4356).fill(0),lv:new Array(4356).fill(0),res:new Array(4356).fill(0),sand:0,own:new Array(9).fill(0),pol:{},peak:0,lvl:0,money:n==="grey"?1500:2500,year:1,month:0,hist:[],mi:0,fin:{tax:0,up:0,grant:0},flood:0,moved:{in:0,out:0}};t.own[Oc]=1;let e=cM(7),i=22;for(let a=0;a<66;a++){let o=Math.round(i+15.5+1.8*Math.sin((a-i)*.5+.6)+Math.max(0,a-i-22)*.25-Math.max(0,i-a)*.2);for(let A=0;A<(a>i+22+8?3:2);A++)t.ter[te(o+A,a)]=1}for(let a=2;a<18;a++)for(let o=i+26;o<64;o++)Math.hypot((o-i-33.5)/1.4,a-9)<3.6+e()*.9&&(t.ter[te(o,a)]=1);for(let a=62;a<66;a++)for(let o=0;o<66;o++)a>63-Math.sin(o*.3)*.8&&(t.ter[te(o,a)]=1);let s=[[3,3],[19,4],[20,17],[4,19],[11,2],[20,10],[10,19]].map(([a,o])=>[a+i,o+i]);for(let a=0;a<60;a++)s.push([e()*66,e()*66]);for(let a=0;a<66;a++)for(let o=0;o<66;o++)if(!t.ter[te(o,a)]&&!(o>=i+1&&o<=i+14&&a>=i+5&&a<=i+17)){for(let[A,c]of s)if(Math.hypot(o-A,a-c)<2.3+e()*1.5&&e()<.85){t.ter[te(o,a)]=2;break}}let r=(a,o,A,c=0)=>{let l=te(o+i,A+i);t.t[l]=a,t.res[l]=c,t.ter[l]===2&&(t.ter[l]=0)};if(n==="grey"){for(let a=2;a<=14;a++)r("road",a,11);for(let a=6;a<=16;a++)r("road",7,a);[[3,10],[4,10],[5,10],[3,12],[4,12],[5,12],[6,13],[8,14]].forEach(a=>r("house",a[0],a[1],130)),r("villa",6,10,400),r("villa",6,12,400),r("slab",8,10,1150),r("slab",9,10,1100),r("slab",8,9,1050),r("shop",8,12),r("shop",9,12),r("shop",6,9),r("factory",12,10),r("factory",13,10),r("dump",14,12),r("coal",8,7),r("bus",8,13)}else for(let a=4;a<=12;a++)r("road",a,11);return t}function Ar(n){let{t,lv:e,ter:i,res:s}=n,r=n.pol||{},a=n.lvl||0,o=new Float32Array(4356),A=new Float32Array(4356),c=new Int16Array(4356).fill(-1),l=new Array(4356).fill(null),u=new Uint8Array(4356),h=new Uint8Array(4356),d=new Uint8Array(4356),v=new Float32Array(4356),_=new Uint8Array(4356),p=new Uint8Array(4356),f=new Uint8Array(4356),M=new Uint8Array(4356),R=new Uint8Array(4356),E={school:new Uint8Array(4356),health:new Uint8Array(4356),safety:new Uint8Array(4356),culture:new Uint8Array(4356)},T=lt=>{for(let Ut=0;Ut<66;Ut++)for(let g=0;g<66;g++)lt(g,Ut,te(g,Ut))},S=(lt,Ut,g,C)=>{let D=Math.ceil(g);for(let B=-D;B<=D;B++)for(let O=-D;O<=D;O++){let at=lt+O,dt=Ut+B;if(at<0||dt<0||at>=66||dt>=66)continue;let ot=Math.hypot(O,B);ot<=g&&C(te(at,dt),ot)}},m={},b=0;T((lt,Ut,g)=>{for(let[D,B]of qe){let O=lt+D,at=Ut+B;O>=0&&at>=0&&O<66&&at<66&&hM(t[te(O,at)])&&(u[g]=1)}let C=t[g];C&&mt[C]&&(m[C]=(m[C]||0)+1),i[g]!==1&&(C||ea(n,g))&&S(lt,Ut,2,(D,B)=>{i[D]===1&&(h[g]=1,B<1.2&&(d[g]=1))}),i[g]===2&&!C&&(ea(n,g)&&b++,S(lt,Ut,3,D=>{f[D]=1}))});for(let lt=0;lt<4356;lt++){let Ut=mt[t[lt]];Ut&&Ut.size===2&&!u[lt]&&(u[lt+1]||u[lt+66]||u[lt+66+1])&&(u[lt]=1)}let z=1+Math.min(.3,(m.lab||0)*.1),N=1-Math.min(.6,(m.ev||0)*.08),U=r.filter?.6:1,V=r.tree?1.3:1,J=(lt,Ut,g,C)=>S(lt,Ut,C,(D,B)=>{o[D]+=g*(1-B/(C+1))}),P=0,Z=0,X=0,W=0,K=0,G=0,tt=0,At=0,Ct=0,Qt=0,nt=0,St=0,Pt=0,Gt=0,wt=0,qt=0,Ge=0,Ht=200,_e=0,xe=0,ce=0,nn=0,Xe=0,mn=0,Le=0,ii=0,je=-1,Ln=[],an=[];T((lt,Ut,g)=>{let C=t[g],D=mt[C];if(D){if(qt+=D.up,D.acc&&!u[g]){St++,je<0&&(je=g),D.cap&&an.push(g);return}if(D.cap){let B=s[g],O=B*.01*(D.ef||1);P+=B,Z+=D.cap,K+=O,tt+=B*.01,an.push(g),r.roof&&(X+=O*.15,W+=O*.15),D.cap>=2e3&&Xe++}if(G+=D.jobs||0,K+=D.use||0,tt+=D.trash||0,_e+=D.co2||0,D.pw)if(C==="bio")mn+=D.pw*z;else if(C==="burn")Le+=D.pw;else{let B=D.pw*(D.cl?z:1);X+=B,D.cl&&(W+=B)}if(At+=D.rec||0,Ct+=D.bioc||0,Qt+=D.burn||0,nt+=D.dumpc||0,Pt+=D.wcap||0,Gt+=D.tap||0,Ge+=D.tour||0,Ht+=D.beds||0,D.shopR&&(wt+=D.jobs*12,S(lt,Ut,D.shopR,B=>{M[B]=1})),D.pol&&J(lt,Ut,D.pol[0]*(C==="factory"?U:1),D.pol[1]),D.riv&&h[g]&&xe++,D.wet&&h[g]&&ce++,D.air&&Ln.push([lt,Ut,D.air[0]*V,D.air[1]]),D.green&&S(lt,Ut,D.green,B=>{f[B]=1}),D.svc&&S(lt,Ut,D.svc[1],B=>{E[D.svc[0]][B]=1}),D.tr)if(C==="bike")S(lt,Ut,D.tr[1],B=>{_[B]=1});else{let B=C==="bus"&&r.fare?.5:D.tr[0];S(lt,Ut,D.tr[1],O=>{v[O]<B&&(v[O]=B)}),nn++}C==="path"?S(lt,Ut,2,B=>{p[B]=1}):C==="cross"?S(lt,Ut,2,B=>{R[B]=1}):C==="brt"&&(S(lt,Ut,3,B=>{v[B]<.45&&(v[B]=.45)}),++ii%5===1&&nn++)}}),r.swap&&(At*=1.3);let sn=tt,F=Math.min(tt*.3,Ct);sn-=F;let yn=Math.min(sn,At);sn-=yn;let Se=Math.min(sn,Qt);sn-=Se;let De=Math.min(sn,nt);sn-=De;{let lt=Ct?mn*F/Ct:0;X+=lt+(Qt?Le*Se/Qt:0),W+=lt}K*=(n.heat?1.25:1)*(r.save?.88:1);let yt=K?Math.min(1,X/K):1,Ue=P*.5,Ot=Ue?Math.min(1,G/Ue):1,Xt=sn,w=tt?(tt-Xt)/tt:1,y=a>=1&&P>0?Math.max(0,1-Pt/P):0;xe=Math.max(0,xe+y*2-ce*.35);let H=0;T((lt,Ut,g)=>{if(d[g]){let C=t[g]==="#"?t[e[g]]:t[g];C&&!Vc(C)&&H++}});let ct=Math.round(Math.max(0,Math.min(100,100-34*xe-6*H))),st=Gt*(ct<40?.5:1),gt=a>=1&&P>0?Math.min(1,st/P):1,ht=new Int32Array(4356).fill(-1),$=[];T((lt,Ut,g)=>{if($n(t[g]))for(let[C,D]of qe){let B=lt+C,O=Ut+D;if(B<0||O<0||B>=66||O>=66)continue;let at=te(B,O),dt=mt[t[at]==="#"?t[e[at]]:t[at]];if(dt&&dt.jobs>=40&&(!dt.acc||u[t[at]==="#"?e[at]:at])){ht[g]=0,$.push(g);break}}});for(let lt=0;lt<$.length;lt++){let Ut=$[lt],g=Ut%66,C=Ut/66|0;for(let[D,B]of qe){let O=g+D,at=C+B;if(O<0||at<0||O>=66||at>=66)continue;let dt=te(O,at),ot=Lh[t[dt]];ot&&(ht[dt]<0||ht[Ut]+ot<ht[dt])&&(ht[dt]=ht[Ut]+ot,$.push(dt))}}let et=lt=>{let Ut=t[lt];if(Ut==="rotary"||Ut==="hwy"||Ut==="over")return mt[Ut].rc;let g=lt%66,C=lt/66|0,D=0;for(let[B,O]of qe){let at=g+B,dt=C+O;at>=0&&dt>=0&&at<66&&dt<66&&$n(t[te(at,dt)])&&t[te(at,dt)]!=="over"&&D++}return mt[Ut].rc*(D>=3?.7:1)},xt=new Array(4356).fill(null),L=new Float32Array(4356),it=new Uint8Array(4356),j=r.carfree?.85:1,Mt=0,pt=0,vt=0;for(let lt of an){if(!u[lt])continue;let Ut=lt%66,g=lt/66|0,C=Math.min(.9,v[lt]+Math.min(.3,_[lt]*.15+p[lt]*.2+R[lt]*.08)),D=1-(1-C)*j;L[lt]=D;let B=s[lt];Mt+=B,pt+=B*D;let O=B*(1-D);vt+=O;let at=-1;for(let[Et,Lt]of mt[t[lt]].size===2?[[0,0],[1,0],[0,1],[1,1]]:[[0,0]])for(let[Kt,ie]of qe){let Tt=Ut+Et+Kt,ae=g+Lt+ie;if(Tt<0||ae<0||Tt>=66||ae>=66)continue;let Ce=te(Tt,ae);$n(t[Ce])&&ht[Ce]>=0&&(at<0||ht[Ce]<ht[at])&&(at=Ce)}if(at<0){C<.5&&(it[lt]=1);continue}let dt=[at],ot=at;for(let Et=0;ht[ot]>0&&Et<400;Et++){let Lt=ot%66,Kt=ot/66|0,ie=-1;for(let[Tt,ae]of qe){let Ce=Lt+Tt,we=Kt+ae;if(Ce<0||we<0||Ce>=66||we>=66)continue;let ve=te(Ce,we);$n(t[ve])&&ht[ve]>=0&&ht[ve]<ht[ot]&&(ie<0||ht[ve]<ht[ie])&&(ie=ve)}if(ie<0)break;dt.push(ie),ot=ie}xt[lt]=dt;for(let Et of dt)A[Et]+=O}let Bt=0,re=new Float32Array(4356);T((lt,Ut,g)=>{if(A[g]>0){let C=re[g]=A[g]/et(g);C>1&&Bt++,J(lt,Ut,Math.min(2,C*1.1)*N,2)}});let ut=o.slice();for(let[lt,Ut,g,C]of Ln)S(lt,Ut,C,D=>{o[D]-=g});T((lt,Ut,g)=>{i[g]===2&&!t[g]&&S(lt,Ut,2.5,C=>{o[C]-=.5*V})});for(let lt=0;lt<4356;lt++){let Ut=ut[lt]*.5;o[lt]<Ut&&(o[lt]=Ut)}let Ft={};for(let lt in Ch)Ft[lt]=0;let jt={school:0,health:0,safety:0,culture:0},bt=0,Ee=0,Ke=0,gi=0,xa=0;for(let lt of an){if(!u[lt]){c[lt]=0,l[lt]=["road"];continue}let Ut=mt[t[lt]],g=1-Math.min(1,o[lt]/3),C=0;if(xt[lt])for(let ot of xt[lt])C=Math.max(C,re[ot]);let D={tap:gt,power:yt,job:it[lt]?Math.min(Ot,.3):Ot,shop:M[lt],air:g,green:f[lt],trash:w,traffic:1-Math.min(1,Math.max(0,C-.9))};for(let ot in mf)a>=mf[ot]&&(D[ot]=E[ot][lt]);let B=0,O=0,at=[],dt=s[lt];for(let ot in D)B+=D[ot]*gf[ot],O+=gf[ot],D[ot]<(ot==="power"?.95:.6)&&(at.push(ot),Ft[ot]+=dt);c[lt]=Math.max(0,Math.min(100,Math.round(B/O*100)+(Ut.q||0))),l[lt]=at,xa+=c[lt],bt+=c[lt]*dt,Ee+=g*dt,f[lt]&&(Ke+=dt),gi+=Math.min(1.5,C)*dt;for(let ot in jt)jt[ot]+=E[ot][lt]*dt}let Qn=(lt,Ut)=>Ut?Math.round(lt/Ut*100):0,es={air:Math.round(P?Ee/P*100:100-Math.min(100,uM(o)*60)),energy:Math.round(K?Math.min(1,W/Math.max(K,X))*yt*100:0),move:Qn(pt,Mt),waste:Qn(yn+F+Se*.5,tt),nature:Math.round(.6*(P?Ke/P*100:50)+.4*ct)},vs=Math.round((es.air+es.energy+es.move+es.waste+es.nature)/5),Qs=P?Math.round(bt/P):an.length?Math.round(xa/an.length):50,Pi=Math.round(Math.min(1,(G+100)/(Ue+100))*100),xr=Math.round(Math.min(100,Ge*.45*(r.fest?1.3:1)+a*6)),va=Math.round(.45*Qs+.3*vs+.15*Pi+.1*xr),Ma=Math.round(Math.min(Ge*(.4+.6*vs/100)*40*(r.fest?1.3:1),Ht)),vr=Math.round(_e+vt*.004*N-b*.6-(m.park||0)*.8-(m.bigpark||0)*8-(m.fapt||0)*2),zo=(G?Math.min(1,Ue/G):0)*yt,Mr=P*.16+Ma*.08;T((lt,Ut,g)=>{let C=t[g],D=mt[C];!D||!D.tj||D.acc&&!u[g]||(Mr+=D.jobs*D.tj*1.4*zo*(C==="factory"&&r.filter?.9:1))});let Ms=P*.07*Math.min(1,P/25e4);qt+=Ms;let Oo=(m.hall?.7:1)*(1+P/4e4);for(let lt in r)r[lt]&&ti[lt]&&(qt+=ti[lt].c*Oo);let ya=Math.round(vs/100*(200+P*.025)),yr=lt=>Math.max(0,Math.min(1,lt)),ul={res:yr(Z?1-(Z-P)/(P*.25+600):1),com:yr(P/(wt+1)-.6),ind:yr((Ue-G)/(G*.3+300))},dl={pop:P,attract:va,happy:Qs,eco:vs,job:Math.round(Ot*100),school:Qn(jt.school,P),health:Qn(jt.health,P),safety:Qn(jt.safety,P),culture:Qn(jt.culture,P),clean:Qn(Math.min(W,K),Math.max(K,X)),recycle:Qn(yn+F,tt),green:Qn(Ke,P),river:ct,tap:Math.round(gt*100),transit:es.move,jam:P?Math.min(100,Math.round(gi/P*100)):0,co2:vr,tour:Ma,tall:Xe,net:Math.round(Mr-qt+ya)};return{P:o,load:A,cong:re,hap:c,fail:l,access:u,river:d,nearWater:h,red:L,routes:xt,cov:E,homes:an,pop:P,room:Z,supply:X,clean:W,demand:K,powerR:yt,jobs:G,workers:Ue,jobR:Ot,trash:tt,recycled:yn,bioed:F,burned:Se,dumped:De,left:Xt,trashR:w,care:Math.round(Ms),tapR:gt,tapNow:st,lost:je,bioNow:Math.round(Ct?mn*F/Ct:0),burnNow:Math.round(Qt?Le*Se/Qt:0),trips:Mt,green:pt,carTrips:vt,jam:Bt,busN:nn,noAccess:St,riverBad:xe,builtRiver:H,riverScore:ct,sewage:y,sc:es,eco:vs,prob:Ft,dem:ul,L:a,st:dl,cnt:m,live:Qs,jobScore:Pi,fame:xr,attract:va,polK:Oo,happy:Qs,tax:Math.round(Mr),up:Math.round(qt),grant:ya}}function uM(n){let t=0;for(let e=0;e<n.length;e++)t+=n[e];return t/n.length}function vf(n){n.heat=n.month===7&&n.year>=3&&n.year%2===1?1:0;let t=Ar(n),e=[],{t:i,res:s}=n,r=[],a=n.month===2&&n.year>=2&&t.sc.air<40,o=0,A=0,c=0;for(let u of t.homes){let h=t.hap[u],d=t.fail[u]||[],v=h<45?(45-h)/45*.08+.01:0;t.attract<40&&(v+=(40-t.attract)/40*.03),n.heat&&d.includes("green")&&(v+=.02,A++),a&&d.includes("air")&&(v+=.02,c++);let _=Math.min(s[u],Math.round(s[u]*v));_>0&&(s[u]-=_,o+=_,r.push([u,-_]))}let l=0;if(t.attract>=46){let u=Math.max(0,Math.min(1,((t.jobs+200)/(t.workers+200)-.75)/.25)),h=Math.round((t.attract-44)/56*(t.pop*.03+220)*u),d=[],v=0;for(let _ of t.homes){let p=mt[i[_]].cap-s[_],f=t.hap[_];if(p>0&&f>=52&&t.access[_]){let M=p*(f-45);d.push([_,p,M]),v+=M}}for(let[_,p,f]of d){let M=Math.min(p,Math.round(h*f/v));M>0&&(s[_]+=M,l+=M,r.push([_,M]))}}n.moved.in+=l,n.moved.out+=o,r.sort((u,h)=>Math.abs(h[1])-Math.abs(u[1])),e.push({k:"move",inn:l,out:o,top:r.slice(0,6)}),n.heat&&e.push({k:"heat",n:A,dark:t.supply<t.demand}),a&&e.push({k:"dust",n:c}),n.money+=(t.tax-t.up+t.grant)/12;{let u=n.year*12+n.month;n.money<-300&&(!n.aid||u-n.aid>=24)&&(n.aid=u,n.money=Math.max(n.money+800,300),e.push({k:"aid"}))}if(n.fin.tax+=t.tax/12,n.fin.up+=t.up/12,n.fin.grant+=t.grant/12,n.month++,n.heat=0,n.month===7&&n.year>=2){let u=[];for(let h=0;h<4356;h++){let d=i[h];mt[d]&&!Vc(d)&&(t.river[h]||mt[d].size===2&&(t.river[h+1]||t.river[h+66]||t.river[h+66+1]))&&(u.push(h),mt[d].cap&&(s[h]=Math.round(s[h]*.8)))}n.money-=u.length*80,n.flood=u.length,e.push({k:"flood",hit:u})}if(n.month===10&&t.L>=2){let u=t.homes.filter(h=>s[h]>0&&!t.cov.safety[h]);if(u.length){let h=u[(n.year*7919+u.length*31)%u.length];s[h]=Math.round(s[h]*.7),n.money-=150,e.push({k:"fire",i:h})}}return n.peak=Math.max(n.peak||0,t.pop+l-o),{a:t,ev:e,...dM(n,t)}}function dM(n,t){let e=[];for(let r=0;r<6&&co(n.mi).ok(t);r++)n.money+=co(n.mi).r,e.push(co(n.mi)),n.mi++;let i=n.lvl||0,s=AM(n);return n.lvl=s,{done:e,levelUp:s>i?s:0}}function Mf(n){let t=Ar(n),e={y:n.year,eco:t.eco,pop:t.pop,attract:t.attract,happy:t.happy,sc:t.sc,st:t.st,moved:n.moved,fin:{tax:Math.round(n.fin.tax),up:Math.round(n.fin.up),grant:Math.round(n.fin.grant)},flood:n.flood};return n.hist.push(e),n.hist.length>60&&n.hist.shift(),n.year++,n.month=0,n.fin={tax:0,up:0,grant:0},n.flood=0,n.moved={in:0,out:0},n.money=Math.round(n.money),{a:t,rec:e}}var Dh=(n,t,e)=>mt[n]&&mt[n].size===2?[[t,e],[t+1,e],[t,e+1],[t+1,e+1]]:[[t,e]],ia=(n,t)=>{let e=mt[t];return n.sand?"":e.lock&&n.mi<e.lock?`\uB3C4\uC804 ${e.lock}\uB2E8\uACC4\uB97C \uAE68\uBA74 \uC5F4\uB824\uC694`:e.lv&&(n.lvl||0)<e.lv?`'${Ii[e.lv][1]}'\uAC00 \uB418\uBA74 \uC5F4\uB824\uC694 (\uC778\uAD6C ${ki(Ii[e.lv][0])} \uBA85)`:""};function Gc(n,t,e,i){if(!(e>=0&&i>=0&&e<66&&i<66)||t!=="doze"&&!na(t))return"\uC9C0\uC744 \uC218 \uC5C6\uC5B4\uC694";let s=te(e,i),r=n.t[s];if(!ea(n,s))return"\uC544\uC9C1 \uC6B0\uB9AC \uB545\uC774 \uC544\uB2C8\uC5D0\uC694. \uB545\uC744 \uBA3C\uC800 \uC0AC\uC694";if(t==="doze")return r||n.ter[s]===2?0:"\uCE58\uC6B8 \uAC83\uC774 \uC5C6\uC5B4\uC694";let a=mt[t],o=ia(n,t);if(o)return o;for(let[A,c]of Dh(t,e,i)){if(A>=66||c>=66)return"\uC790\uB9AC\uAC00 \uBAA8\uC790\uB77C\uC694";let l=te(A,c);if(!ea(n,l))return"\uC6B0\uB9AC \uB545 \uC548\uC5D0 \uC9C0\uC5B4\uC57C \uD574\uC694";if(n.t[l]&&!(wi(t)&&wi(n.t[l])&&n.t[l]!==t))return a.size===2?"2\xD72\uCE78\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC694\uC57C \uD574\uC694".replace("\uC788\uC5B4\uC694\uC57C","\uC788\uC5B4\uC57C"):wi(t)&&n.t[l]===t?"\uC774\uBBF8 \uAC19\uC740 \uAE38\uC774 \uC788\uC5B4\uC694":"\uC774\uBBF8 \uBB34\uC5B8\uAC00 \uC788\uC5B4\uC694";if(n.ter[l]===1&&!wi(t))return"\uBB3C \uC704\uC5D0\uB294 \uB2E4\uB9AC(\uAE38)\uB9CC \uB193\uC744 \uC218 \uC788\uC5B4\uC694"}if(t==="tree"&&n.ter[s]===2)return"\uC774\uBBF8 \uC232\uC774\uC5D0\uC694";if(a.wtr){let A=0;for(let[c,l]of qe){let u=e+c,h=i+l;u>=0&&h>=0&&u<66&&h<66&&n.ter[te(u,h)]===1&&(A=1)}if(!A)return"\uBB3C \uBC14\uB85C \uC606\uC5D0\uB9CC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694"}return n.money<kc(n,t,s)?"\uB3C8\uC774 \uBAA8\uC790\uB77C\uC694":0}function kc(n,t,e){return t==="doze"?n.t[e]?0:10:mt[t].c*(n.ter[e]===1?3:1)+(n.ter[e]===2&&t!=="tree"?10:0)}function yf(n,t,e,i){let s=te(e,i);if(n.money-=kc(n,t,s),t==="tree")return n.ter[s]=2,[s];let r=[];for(let[a,o]of Dh(t,e,i)){let A=te(a,o);n.ter[A]===2&&(n.ter[A]=0),n.t[A]="#",n.lv[A]=s,n.res[A]=0,r.push(A)}return n.t[s]=t,n.lv[s]=0,r}function ps(n,t){return n.t[t]==="#"?n.lv[t]:t}function _f(n,t,e,i){let s=ps(n,te(t,e)),r=n.t[s];if(!r)return n.money-=10,n.ter[s]=0,[s];i&&(n.money+=mt[r].c*(n.ter[s]===1?3:1));let a=[];for(let[o,A]of Dh(r,s%66,s/66|0)){let c=te(o,A);n.t[c]=0,n.lv[c]=0,n.res[c]=0,a.push(c)}return a}var de=Math.PI,Hc=new Rt;function Ti(n,t,e=0,i=0,s=0,r=0,a=0,o=0){r&&n.rotateX(r),o&&n.rotateZ(o),a&&n.rotateY(a),n.translate(e,i,s);let A=n.index?n.toNonIndexed():n;return{p:A.attributes.position.array,n:A.attributes.normal.array,c:t,f:[0,0,0]}}var bf=n=>{let t=n.toNonIndexed();return t.computeVertexNormals(),t},x=(n,t,e,i,s,r,a,...o)=>Ti(new Ui(n,t,e),i,s,r,a,...o),rt=(n,t,e,i,s,r,a,o,...A)=>Ti(new _i(n,t,e,i),s,r,a,o,...A),Zi=(n,t,e,i,s,r,a,...o)=>Ti(new Zr(n,t,e),i,s,r,a,...o),lo=(n,t,e,i,s,r,a=de/4)=>Ti(bf(new Zr(n,t,4)),e,i,s+t/2,r,0,a),Un=(n,t,e,i,s,r,a,o=0)=>{let A=new _i(1,1,e,3);return A.rotateX(-de/2),A.scale(n/1.732,t/1.5,1),A.translate(0,t/3,0),Ti(bf(A),i,s,r,a,0,o)},Zt=(n,t,e,i,s,r=1)=>{let a=new $s(n,1);return a.scale(1,r,1),Ti(a,t,e,i,s)},Zc=(n,t,e,i,s,r,a=0)=>Ti(new _i(n,n,t,10,1,!1,0,de),e,i,s,r,0,a,de/2),ci=(n,t,e,i,s,r,a,o=0)=>Ti(new _i(n,n,t,e),i,s,r,a,0,o,de/2),Hi=(n,t,e,i,s,r,a=1)=>{let o=new Za(n,t,6,20);return o.rotateX(de/2),o.scale(1,a,1),Ti(o,e,i,s,r)},Vt=(n,t=1)=>(n.f=[t,0,0],n),rn=n=>(n.f=[0,1,0],n),zt=(n,t=1)=>(n.f=[0,0,t],n),li=(n,t)=>{for(let e of n)for(let i=1;i<e.p.length;i+=3)e.p[i]+=t;return n},Wt=(n,t,e=1,i=4168523)=>[rt(.03*e,.04*e,.16*e,5,8018490,n,.08*e,t),rn(Zi(.15*e,.3*e,6,i,n,.3*e,t)),rn(Zi(.11*e,.24*e,6,i,n,.46*e,t))],kt=(n,t,e=1,i=5814362)=>[rt(.025*e,.03*e,.14*e,5,8018490,n,.07*e,t),rn(Zt(.14*e,i,n,.24*e,t,.9))],le=(n,t,e,i,s)=>Vt(x(n,t,.012,9425136,e,i,s)),Bh=(n,t,e,i,s)=>Vt(x(.012,t,n,9425136,e,i,s)),$e=(n,t=8833386)=>zt(x(n,.02,n,t,0,.01,0)),tn=(n,t,e)=>{let i=[];for(let s=0;s<t;s++)for(let r=0;r<n;r++)i.push(...[].concat(e(r,s)));return i},Jt=(n,t)=>tn(n,1,t),Re=(n,t,e)=>[rt(.022,.03,.1,6,e,n,.08,t),Zt(.028,16769213,n,.155,t)],bn=(n,t,e,i,s,r=0,a=0,o=0,A=Math.round(e/.17))=>[Vt(x(n-.04,e,t-.04,s,r,o+e/2,a),.5),...Jt(A+1,c=>x(n,.025,t,i,r,o+c*e/A,a)),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([c,l])=>x(.04,e,.04,i,r+c*(n/2-.02),o+e/2,a+l*(t/2-.02)))],Uh=n=>{let t=new _i(1,1,.02,10,1,!1,de,de/2);return Ti(t,n,.5,.012,.5)},fM=16250094,Ef=16773590,Fh=12577271,Ne=9080728,hi=4869975,Ye=14275264,zh=13134154,Fe={housea:[x(.46,.3,.42,Ef,0,.15,-.05),zt(lo(.4,.24,14243903,0,.3,-.05),.75),x(.07,.14,.07,11883067,.12,.46,-.12),x(.1,.16,.02,9067066,0,.08,.165),le(.1,.1,-.14,.18,.165),le(.1,.1,.14,.18,.165),$e(.8),...kt(.28,.28,.7),x(.82,.05,.02,16117728,0,.04,.4)],houseb:[x(.5,.28,.34,16049096,-.04,.14,-.1),zt(Un(.42,.2,.56,6127518,-.04,.28,-.1,de/2),.75),x(.26,.24,.3,16049096,.14,.12,.12),zt(Un(.36,.16,.34,6127518,.14,.24,.12),.75),x(.09,.15,.02,7031346,.14,.075,.275),le(.1,.09,-.16,.16,.075),le(.1,.09,-.02,.16,.075),$e(.8),...Wt(-.3,.28,.7),x(.02,.06,.8,16117728,-.4,.04,0)],hanok:[x(.6,.06,.46,12564650,0,.04,-.04),x(.5,.2,.34,16447210,0,.17,-.04),...[-.24,-.08,.08,.24].map(n=>x(.025,.2,.025,7031346,n,.17,.135)),zt(Un(.62,.17,.74,4015180,0,.27,-.04,de/2),.8),x(.76,.025,.05,3093820,0,.44,-.04),le(.1,.1,-.16,.17,.135),x(.1,.14,.02,14272410,.16,.14,.135),$e(.84,14272410),...kt(-.32,.32,.6),Zt(.05,9071178,.3,.05,.3),Zt(.05,7031346,.22,.05,.34)],housec:[x(.56,.5,.5,16771e3,0,.25,-.04),zt(lo(.47,.26,4161471,0,.5,-.04),.75),x(.6,.02,.12,14209732,0,.27,.26),x(.12,.18,.02,9067066,0,.09,.215),...tn(3,2,(n,t)=>t||n!==1?le(.12,.1,-.17+n*.17,.16+t*.22,.215):[]),$e(.82),...kt(-.3,.3,.7),...kt(.31,.3,.6,15044528)],villab:[x(.5,.52,.46,15331058,0,.26,-.06),zt(Un(.58,.24,.52,5214058,0,.52,-.06,de/2),.75),x(.5,.03,.14,14209732,0,.28,.23),...[-.24,0,.24].map(n=>x(.02,.1,.02,hi,n,.34,.29)),x(.5,.015,.015,hi,0,.39,.29),...tn(3,2,(n,t)=>t||n!==0?le(.11,.11,-.16+n*.16,.15+t*.24,.175):[]),x(.11,.18,.02,7031346,-.16,.09,.175),$e(.82),...Wt(.3,.32,.65),x(.14,.08,.22,14239787,-.3,.06,.3)],villaa:[x(.6,.66,.5,zh,0,.33,-.04),zt(x(.64,.04,.54,14209732,0,.68,-.04),.8),rt(.07,.07,.1,8,5086688,.16,.76,-.14),...tn(3,3,(n,t)=>[le(.12,.11,-.19+n*.19,.15+t*.2,.215),x(.14,.02,.03,16117728,-.19+n*.19,.085+t*.2,.225)]),x(.1,.12,.1,16117728,-.22,.76,.1),$e(.84,13620932),...kt(.34,.34,.6),...kt(-.34,.34,.6,16765503)],fapta:[x(.6,1.9,.56,fM,0,.95,-.03),zt(x(.66,.04,.62,6271567,0,1.92,-.03)),...li(Wt(-.12,-.08,.8),1.93),...li(kt(.16,.08,.7),1.93),...li(kt(-.2,.14,.5,9425003),1.93),...Jt(9,n=>[le(.13,.1,-.18,.2+n*.2,.255),le(.13,.1,0,.2+n*.2,.255),le(.13,.1,.18,.2+n*.2,.255),x(.24,.02,.12,14209732,n%2?.2:-.2,.13+n*.2,.3),rn(Zt(.075,n%3?4168523:5814362,n%2?.2:-.2,.2+n*.2,.31)),rn(x(.03,.12,.3,4891994,n%2?-.31:.31,.2+n*.2,0))]),x(.14,.14,.02,7031346,0,.07,.255),$e(.86,13620932),...kt(.34,.36,.6),...kt(-.34,.36,.6)],faptb:[x(.66,.7,.6,15659764,0,.35,0),x(.52,.7,.48,15659764,0,1.05,0),x(.38,.6,.36,15659764,0,1.7,0),zt(x(.42,.04,.4,6271567,0,2.02,0)),...li(Wt(0,0,.7),2.03),...[[.33,.7,.3],[.26,1.4,.24]].flatMap(([n,t,e])=>[rn(x(n*2+.06,.05,.07,4891994,0,t+.03,e+.02)),rn(x(.07,.05,e*2+.06,5814362,n+.02,t+.03,0)),rn(Zt(.07,4168523,-n,t+.08,e)),rn(Zt(.07,4168523,n,t+.08,-e))]),...Jt(3,n=>tn(3,1,t=>le(.14,.12,-.2+t*.2,.16+n*.2,.305))),...Jt(3,n=>tn(3,1,t=>le(.11,.12,-.15+t*.15,.86+n*.2,.245))),...Jt(3,n=>tn(2,1,t=>le(.11,.11,-.08+t*.16,1.52+n*.18,.185))),$e(.9,13620932),...kt(.38,.38,.6),...kt(-.38,.38,.6,16752587)],shopa:[x(.66,.34,.5,16765286,0,.17,-.06),zt(x(.7,.05,.54,15167313,0,.365,-.06),.7),x(.66,.03,.2,15883348,0,.3,.27,.35),Vt(x(.3,.16,.02,16775920,0,.47,.19)),le(.2,.15,-.18,.14,.195),le(.2,.15,.18,.14,.195),x(.1,.18,.02,9067066,0,.09,.195),x(.84,.02,.84,Ye,0,.01,0),x(.1,.1,.1,16752451,.3,.07,.33),x(.1,.1,.1,10216804,-.3,.07,.33)],shopb:[x(.62,.4,.48,16763350,0,.2,-.08),zt(x(.66,.04,.52,16448250,0,.42,-.08),.7),...Jt(5,n=>x(.13,.025,.22,n%2?16448250:16743074,-.26+n*.13,.31,.26,.4)),Vt(rt(.1,.1,.03,12,16774084,0,.56,.1,de/2)),x(.02,.12,.02,hi,0,.46,.1),le(.4,.16,0,.15,.165),x(.84,.02,.84,Ye,0,.01,0),...kt(.34,.34,.5,16743074),rt(.05,.05,.1,8,9067066,-.3,.06,.32),rn(Zt(.08,5814362,-.3,.16,.32))],shopc:[x(.7,.32,.5,16448759,0,.16,-.06),zt(x(.74,.06,.54,2792847,0,.35,-.06),.7),Vt(x(.7,.08,.02,16774084,0,.34,.215)),le(.56,.2,0,.13,.195),x(.02,.22,.02,hi,0,.13,.2),x(.84,.02,.84,Ye,0,.01,0),x(.16,.18,.12,15087942,.3,.1,.32),x(.1,.12,.1,5086688,-.32,.07,.32),x(.2,.1,.14,13225168,.2,.43,-.14)],market:[x(.9,.02,.9,Ye,0,.01,0),zt(Zc(.3,.84,14243903,0,.26,-.08),.7),x(.84,.26,.04,Ef,0,.13,-.36),...[-.36,-.12,.12,.36].map(n=>x(.03,.26,.03,7031346,n,.13,.2)),...Jt(4,n=>[x(.16,.1,.14,[16752451,10216804,16765503,15087942][n],-.3+n*.2,.07,.06),x(.18,.02,.2,[5086688,16448250,16743074,5086688][n],-.3+n*.2,.2,.08,.25)]),...Jt(3,n=>x(.14,.08,.12,[9425003,16743074,15919438][n],-.24+n*.24,.05,.36)),...Re(.3,.3,5086688),...Re(-.34,.3,16752451)],officea:[x(.6,.8,.54,7317718,0,.4,0),...Jt(5,n=>[Vt(x(.56,.08,.012,12577271,0,.14+n*.15,.275)),Vt(x(.012,.08,.5,12577271,.305,.14+n*.15,0)),x(.62,.02,.56,15331058,0,.21+n*.15,0)]),x(.64,.04,.58,15331058,0,.82,0),x(.2,.08,.2,13225168,.1,.88,-.1),x(.3,.16,.06,15331058,0,.08,.3),x(.9,.02,.9,Ye,0,.01,0),...Wt(-.36,.36,.6),...Wt(.36,.36,.6)],officeb:[x(.56,.8,.5,15129803,0,.4,0),...Jt(5,n=>x(.03,.76,.03,16447210,-.24+n*.12,.42,.26)),...Jt(5,n=>tn(4,1,t=>le(.08,.1,-.18+t*.12,.14+n*.15,.255))),...Jt(5,n=>Bh(.4,.08,.285,.14+n*.15,0)),x(.6,.05,.54,11883067,0,.825,0),rt(.012,.012,.2,4,Ne,-.16,.95,-.12),x(.28,.14,.1,16447210,0,.07,.28),x(.9,.02,.9,Ye,0,.01,0),...kt(-.36,.36,.6),x(.2,.06,.08,11565642,.32,.05,.36)],factorya:[x(.78,.34,.56,10134445,0,.17,0),...[-.26,0,.26].map(n=>x(.26,.12,.56,8095121,n,.4,0,0,0,.3)),rt(.055,.07,.6,7,11883067,.26,.62,-.16),rt(.045,.06,.46,7,11883067,.08,.56,-.18),x(.16,.2,.02,hi,-.2,.1,.285),le(.3,.08,.15,.2,.285),x(.88,.02,.88,9276032,0,.01,0),rt(.07,.07,.12,8,6054507,.34,.07,.34),rt(.07,.07,.12,8,14262335,.2,.07,.36)],factoryb:[x(.7,.3,.5,11971480,-.05,.15,-.08),Un(.52,.16,.72,8089440,-.05,.3,-.08,de/2),rt(.06,.075,.8,8,10134445,.3,.4,.22),rt(.062,.062,.06,8,14243903,.3,.74,.22),rt(.1,.1,.22,10,13225168,-.28,.11,.3),rt(.1,.1,.22,10,13225168,-.06,.11,.3),le(.4,.07,-.05,.2,.175),x(.18,.2,.02,hi,-.05,.1,.176),x(.9,.02,.9,9276032,0,.01,0),x(.2,.1,.12,6054507,.1,.07,.36)],eco:[x(.74,.34,.54,16185586,0,.17,0),zt(x(.78,.04,.58,7192411,0,.36,0)),x(.34,.02,.24,2574490,-.16,.44,0,-.45),x(.34,.02,.24,2574490,.2,.44,0,-.45),le(.5,.14,0,.18,.275),...Wt(.34,.34,.7),$e(.88,10212479),rn(x(.02,.3,.5,5814362,-.38,.17,0))],farm:[x(.94,.02,.94,10254927,0,.01,0),...Jt(5,n=>rn(x(.5,.05,.08,n%2?7192411:10212479,-.18,.045,-.36+n*.14))),...Jt(4,n=>Zt(.035,[16742973,15087942,16765503,16742973][n],-.36+n*.12,.08,.38)),x(.26,.22,.24,13125423,.28,.13,-.24),zt(Un(.3,.12,.28,16117728,.28,.24,-.24),.7),x(.08,.12,.02,16117728,.28,.08,-.115),Vt(Zc(.11,.34,14218751,.28,.03,.16,de/2)),rt(.012,.012,.3,4,8018490,-.4,.15,.1),x(.14,.03,.02,14272410,-.4,.22,.1),Zt(.04,16769213,-.4,.32,.1),Zt(.07,14262335,-.4,.36,.1,.3)],hotel:[x(.66,1.3,.44,16507844,0,.65,-.08),...Jt(7,n=>tn(4,1,t=>le(.1,.1,-.225+t*.15,.28+n*.15,.145))),x(.7,.06,.48,11883067,0,1.33,-.08),Vt(x(.4,.12,.03,16765503,0,1.44,-.08)),x(.5,.03,.26,11883067,0,.2,.22),...[-.22,.22].map(n=>rt(.02,.02,.2,6,16117728,n,.1,.32)),Vt(x(.3,.14,.012,16774084,0,.08,.146)),x(.92,.02,.92,Ye,0,.01,0),...Wt(-.38,.34,.7),...Wt(.38,.34,.7),x(.12,.05,.22,16765503,0,.045,.4)],lab:[x(.7,.32,.5,15922679,0,.16,-.06),x(.74,.03,.54,6127518,0,.335,-.06),Zt(.2,15331058,-.16,.34,-.08,.9),x(.03,.14,.1,hi,-.16,.46,.02),le(.5,.12,0,.18,.195),rt(.012,.012,.24,4,Ne,.22,.46,-.1),Zi(.1,.06,10,13225168,.22,.6,-.1,de*.8),x(.16,.2,.02,6127518,0,.1,.196),$e(.9,12575668),...Jt(3,n=>x(.08,.1,.08,2047887,.34,.07,-.3+n*.16,0,.5)),...kt(-.36,.36,.6)],coal:[x(.5,.4,.5,6054507,-.16,.2,.12),rt(.13,.2,.7,10,13225168,.2,.35,-.14),rt(.05,.06,1,7,8422796,-.28,.5,-.24),rt(.052,.052,.08,7,14243903,-.28,.9,-.24),Zt(.17,3093048,.26,.08,.28,.6),Zt(.12,3093048,.08,.06,.32,.6),x(.9,.02,.9,7302246,0,.01,0),le(.2,.06,-.16,.3,.375)],gas:[x(.44,.3,.4,11187389,-.18,.15,-.1),Zt(.2,15922679,.22,.22,.16),...Jt(4,n=>rt(.012,.012,.2,4,Ne,.22+[.14,-.14,0,0][n],.1,.16+[0,0,.14,-.14][n])),rt(.035,.04,.7,7,14278114,-.3,.35,-.2),rt(.035,.04,.6,7,14278114,-.14,.3,-.2),ci(.025,.4,6,14262335,.02,.08,.16),le(.2,.06,-.18,.2,.105),x(.9,.02,.9,9276032,0,.01,0),x(.86,.08,.02,Ne,0,.05,-.43)],solar:[...tn(2,2,(n,t)=>{let e=-.2+n*.4,i=-.2+t*.4;return[x(.34,.02,.3,2047887,e,.2,i,-.5),x(.36,.012,.32,13620960,e,.19,i,-.5),rt(.015,.015,.2,4,Ne,e,.1,i)]}),$e(.88,11000972)],solarf:[zt(x(1.9,.02,1.9,11000972,0,.01,0)),...tn(4,4,(n,t)=>{let e=-.66+n*.44,i=-.66+t*.44;return[x(.38,.02,.3,2047887,e,.2,i,-.5),x(.4,.012,.32,13620960,e,.19,i,-.5),rt(.015,.015,.2,4,Ne,e,.1,i)]}),x(.16,.16,.16,15922679,.82,.09,.82),x(1.9,.06,.02,Ne,0,.04,-.94)],wind:[rt(.03,.055,1.3,7,16119543,0,.65,0),x(.1,.09,.2,16119543,0,1.32,0),$e(.5,11000972)],blade:[0,1,2].map(n=>x(.07,.52,.015,16777215,Math.sin(-n*2.094)*.27,Math.cos(n*2.094)*.27,0,0,0,n*2.094)).concat([Zt(.05,15264492,0,0,0)]),hydro:[x(.9,.3,.14,13225168,0,.15,-.3),x(.9,.04,.2,11187389,0,.31,-.3),...Jt(3,n=>Vt(x(.14,.16,.02,7327989,-.28+n*.28,.12,-.225))),x(.3,.24,.26,15922679,.26,.12,.14),zt(Un(.34,.1,.3,3112912,.26,.24,.14),.7),ci(.16,.06,10,9067066,-.2,.16,.1,de/2),...Jt(6,n=>x(.02,.36,.05,7031346,-.2,.16,.1,n*de/6)),x(.5,.012,.5,4174570,-.2,.02,.16),$e(.94,12575668)],bio:[Zt(.24,6271567,-.2,.1,-.12,.8),rt(.24,.24,.1,14,14278114,-.2,.05,-.12),Zt(.18,9425003,.22,.08,.2,.8),rt(.18,.18,.08,14,14278114,.22,.04,.2),ci(.025,.5,6,14262335,0,.1,.04,.7),x(.22,.2,.2,15922679,.26,.11,-.26),le(.1,.08,.26,.13,-.155),rt(.02,.02,.4,6,Ne,-.34,.2,.3),Vt(Zt(.03,16757066,-.34,.42,.3)),$e(.92,12575668)],dump:[Zt(.36,8022607,0,.04,0,.5),x(.1,.08,.1,15167313,.1,.2,.05,.3,.4),x(.09,.07,.09,5086688,-.12,.17,.1,.2,1),x(.1,.06,.08,15919438,.02,.2,-.14,.5,.2),x(.08,.08,.08,16448250,-.18,.13,-.12,.1,.7),x(.9,.02,.9,9405029,0,.01,0),...[-.42,.42].map(n=>x(.02,.14,.86,7035717,n,.07,0)),x(.86,.14,.02,7035717,0,.07,-.42)],recycle:[x(.6,.36,.42,16448759,0,.18,-.14),zt(x(.64,.05,.46,2792847,0,.38,-.14),.7),le(.2,.2,0,.2,.075),...[[-.26,5086688],[0,15911244],[.26,5025616]].flatMap(([n,t])=>[x(.16,.18,.16,t,n,.09,.28),x(.17,.02,.17,3356477,n,.19,.28)]),$e(.88,12575668)],burn:[x(.6,.5,.5,12173512,-.08,.25,0),x(.3,.3,.3,10134445,.26,.15,.14),rt(.06,.08,1.3,8,15331058,.28,.65,-.22),...Jt(3,n=>rt(.063,.066,.08,8,14243903,.28,.8+n*.18,-.22)),Vt(x(.3,.06,.012,16757066,-.08,.3,.256)),x(.2,.22,.02,hi,-.08,.11,.256),x(.92,.02,.92,9276032,0,.01,0),x(.22,.12,.14,15911244,-.3,.08,.36)],water:[rt(.22,.22,.12,14,13225168,-.2,.06,-.16),rt(.19,.19,.01,14,4174570,-.2,.125,-.16),rt(.22,.22,.12,14,13225168,.24,.06,.2),rt(.19,.19,.01,14,7327989,.24,.125,.2),x(.3,.26,.26,15922679,.24,.13,-.22),zt(x(.34,.04,.3,3112912,.24,.28,-.22),.7),le(.14,.08,.24,.15,-.085),ci(.025,.44,6,Ne,0,.08,.02),$e(.9,12575668),...kt(-.34,.34,.7)],wetland:[zt(x(.98,.02,.98,9420658,0,.01,0),.6),rt(.3,.3,.012,12,6273497,-.12,.026,-.1),rt(.2,.2,.012,10,6273497,.2,.026,.2),...[[-.38,.3],[-.3,.36],[.38,-.3],[.32,-.38],[.4,-.1],[-.1,.4],[-.42,-.36],[.1,-.4]].flatMap(([n,t],e)=>[rn(Zi(.03,.26+e%3*.06,4,6989903,n,.15,t)),rt(.018,.018,.08,5,7031346,n,.3+e%3*.05,t)]),Zt(.06,16448250,-.1,.06,-.06,.7),rn(Zt(.08,4891994,.2,.04,.2,.3)),rn(Zt(.06,16752587,-.2,.04,-.2,.3))],parka:[zt(x(.96,.03,.96,8376427,0,.015,0)),...Wt(-.28,-.26,1.05),...kt(.28,-.22,1.1),...kt(-.3,.3,.8,15902659),rt(.17,.17,.012,12,7259890,.2,.036,.22),x(.2,.04,.07,11565642,-.02,.06,.05),...[[.05,-.38,16765503],[.4,0,16743074],[-.42,0,16777215]].map(([n,t,e])=>Zt(.03,e,n,.05,t))],parkb:[zt(x(.96,.03,.96,8376427,0,.015,0)),x(.96,.012,.2,15127464,0,.034,0),x(.2,.012,.96,15127464,0,.034,0),rt(.16,.18,.06,12,14278114,0,.06,0),rt(.13,.13,.012,12,7259890,0,.092,0),rt(.02,.03,.14,6,14278114,0,.15,0),...kt(-.32,-.32,1),...kt(.32,-.32,1,16752587),...Wt(-.32,.32,.9),...Wt(.32,.32,.9,4891994),x(.16,.04,.06,11565642,.26,.06,.14)],play:[zt(x(.96,.03,.96,9425003,0,.015,0)),x(.34,.03,.34,15258522,-.24,.04,.24),x(.04,.26,.04,15087942,.1,.13,-.2),x(.04,.26,.04,15087942,.3,.13,-.2),x(.26,.03,.1,15087942,.2,.27,-.2),x(.36,.02,.1,16765503,.2,.14,0,.65),...[-.36,-.1].flatMap(n=>[x(.02,.3,.02,5086688,n,.15,-.3),x(.02,.3,.02,5086688,n,.15,-.14)]),x(.3,.02,.2,5086688,-.23,.31,-.22),x(.08,.015,.06,16765503,-.23,.1,-.22),...Wt(.34,.34,.8),...Re(-.24,.24,16743074),...Re(.02,.26,5099745)],bigpark:[zt(x(1.96,.03,1.96,8376427,0,.015,0)),rt(.5,.5,.012,16,6273497,-.3,.036,.2),rt(.3,.3,.012,12,6273497,.1,.036,.5),x(.5,.03,.1,11565642,-.3,.08,.2,0,.5),x(1.96,.012,.16,15127464,0,.034,-.5),x(.16,.012,1.4,15127464,.6,.034,.2),rt(.02,.02,.22,6,16117728,.6,.14,-.5),...Jt(6,n=>rt(.015,.015,.2,5,16117728,.6+Math.cos(n)*.16,.13,-.5+Math.sin(n)*.16)),zt(Zi(.24,.14,8,14243903,.6,.3,-.5),.7),...[[-.8,-.8],[-.5,-.82],[-.2,-.78],[.2,-.82],[.85,-.8],[-.84,-.2],[-.82,.6],[-.6,.82],[.3,.84],[.84,.8],[.86,.3],[.84,-.2],[.3,-.1],[0,-.2]].flatMap(([n,t],e)=>e%3?Wt(n,t,.9+e%4*.12,e%2?4168523:3115589):kt(n,t,1.2,e%2?5814362:16752587)),...Re(.5,-.5,16752451),...Re(.2,-.52,5086688),Zt(.04,16448250,-.4,.06,.26,.7),Zt(.04,16448250,-.2,.06,.14,.7)],garden:[zt(x(1.96,.03,1.96,8376427,0,.015,0)),Vt(x(1.1,.34,.46,Fh,0,.2,-.3)),Vt(Zc(.23,1.1,13496571,0,.37,-.3)),Vt(Zt(.36,14218751,0,.5,-.3,1)),Vt(Zt(.2,14218751,-.5,.44,-.3,.9)),Vt(Zt(.2,14218751,.5,.44,-.3,.9)),...Jt(7,n=>x(.015,.36,.48,16250871,-.54+n*.18,.2,-.3)),x(1.14,.03,.5,16250871,0,.04,-.3),rt(.012,.012,.2,4,16250871,0,.94,-.3),x(.2,.012,.9,15127464,0,.034,.4),x(1.5,.012,.14,15127464,0,.034,.4),...tn(2,2,(n,t)=>[rn(x(.5,.05,.3,4891994,-.4+n*.8,.05,.18+t*.46)),...Jt(4,e=>Zt(.035,[16743074,16765503,16777215,16752451][(e+n+t)%4],-.58+n*.8+e*.12,.1,.18+t*.46))]),rt(.12,.12,.05,10,14278114,0,.05,.4),rt(.09,.09,.012,10,7259890,0,.08,.4),...Wt(-.84,-.8,1.1),...Wt(.84,-.8,1.1),...Wt(-.86,.84,1),...Wt(.86,.84,1),...kt(-.86,0,1),...kt(.86,0,1)],foresta:[...Wt(-.24,-.2,1.25,3115589),...Wt(.22,-.05,1.05,3642956),...Wt(-.08,.26,1.4,2850111),...Wt(.3,.32,.8,4891994)],forestb:[...kt(-.22,-.24,1.6,4168523),...Wt(.24,-.2,1.2,2850111),...kt(.2,.26,1.3,4891994),...Wt(-.26,.22,1,3642956),...kt(0,0,.7,5814362)],hill:[zt(Zt(1,8372067,0,0,0,.34),.9)],school:[x(.84,.42,.3,16509384,0,.21,-.24),zt(x(.88,.05,.34,11883067,0,.445,-.24),.7),x(.24,.3,.3,16509384,-.3,.15,.06),zt(x(.28,.05,.34,11883067,-.3,.325,.06),.7),...tn(4,2,(n,t)=>le(.1,.09,-.28+n*.18,.13+t*.18,-.085)),Vt(rt(.05,.05,.01,10,16777215,.34,.37,-.085,de/2)),rt(.01,.01,.5,4,Ne,.36,.25,.34),x(.12,.07,.01,3112912,.3,.46,.34),zt(x(.9,.02,.9,14272410,0,.01,0),.8),x(.34,.012,.2,8376427,.18,.025,.18),...kt(-.38,.38,.6),...Re(.1,.2,16765503),...Re(.24,.14,16743074)],clinic:[x(.6,.42,.46,16448763,0,.21,-.1),zt(x(.64,.04,.5,10475202,0,.44,-.1),.7),x(.07,.2,.02,2071915,0,.3,.135),x(.2,.07,.02,2071915,0,.3,.135),le(.12,.12,-.2,.16,.135),le(.12,.12,.2,.16,.135),x(.12,.18,.02,9418697,0,.09,.135),x(.3,.02,.16,2071915,0,.22,.2),$e(.88,12575668),...kt(.34,.34,.7),x(.14,.07,.24,16777215,-.3,.06,.3),x(.14,.02,.24,14239787,-.3,.1,.3)],fire:[x(.64,.36,.46,14239787,-.06,.18,-.1),x(.68,.04,.5,16117728,-.06,.38,-.1),...[-.22,.08].map(n=>x(.22,.24,.02,16117728,n,.12,.135)),x(.16,.8,.16,14239787,.32,.4,-.26),x(.2,.04,.2,16117728,.32,.82,-.26),Vt(x(.1,.1,.17,16774084,.32,.7,-.26)),x(.14,.11,.3,15087942,-.22,.09,.3),x(.14,.06,.1,16448250,-.22,.16,.22),x(.03,.02,.28,13225168,-.22,.18,.32),x(.9,.02,.9,Ye,0,.01,0),rt(.03,.03,.1,6,15087942,.3,.06,.3)],library:[x(.7,.36,.46,15853264,0,.2,-.1),x(.8,.04,.58,14275264,0,.02,-.06),...Jt(5,n=>rt(.025,.025,.32,8,16447210,-.28+n*.14,.2,.17)),zt(Un(.62,.14,.78,5214058,0,.38,-.08,de/2),.7),x(.76,.04,.1,16447210,0,.37,.17),...Jt(4,n=>le(.08,.18,-.21+n*.14,.2,.135)),x(.3,.02,.1,14275264,0,.05,.3),x(.4,.02,.1,14275264,0,.03,.38),$e(.92,12575668),...Wt(-.38,.36,.7),...Re(.3,.36,5086688)],museum:[x(.84,.06,.7,14275264,0,.03,-.04),x(.7,.34,.5,16052194,0,.23,-.1),...Jt(6,n=>rt(.028,.028,.34,8,16447210,-.3+n*.12,.23,.2)),Un(.44,.16,.8,16052194,0,.42,0,de/2),x(.8,.04,.66,15129803,0,.41,-.04),Zt(.16,9418661,0,.46,-.16,.8),...Jt(3,n=>x(.5-n*.1,.02,.08,14275264,0,.01+n*.02,.38-n*.06)),Vt(x(.12,.2,.012,16774084,0,.18,.152)),...Jt(2,n=>x(.06,.3,.012,[14239787,3112912][n],-.22+n*.44,.24,.153)),$e(.94,12575668),...kt(-.4,.4,.6),...kt(.4,.4,.6)],hall:[x(1.9,.02,1.9,Ye,0,.01,0),x(1.3,.5,.6,15853264,0,.27,-.4),x(.5,.64,.66,16183005,0,.34,-.4),...Jt(4,n=>rt(.03,.03,.5,8,16447210,-.18+n*.12,.3,-.04)),Un(.52,.14,.74,16183005,0,.66,-.4),rt(.2,.22,.16,12,16183005,0,.82,-.4),Zt(.2,5214058,0,.9,-.4,.9),rt(.01,.01,.3,4,Ne,0,1.2,-.4),x(.12,.07,.01,14239787,.06,1.3,-.4),...tn(4,2,(n,t)=>[le(.1,.12,-.56+(n>1?n+3.1:n)*.16,.18+t*.2,-.095)]),zt(x(1.34,.04,.64,11883067,0,.54,-.4),.7),x(.6,.02,.2,14275264,0,.03,.04),rt(.24,.24,.05,14,14278114,0,.045,.5),rt(.2,.2,.012,14,7259890,0,.076,.5),rt(.02,.03,.2,6,14278114,0,.16,.5),...[[-.7,.2],[.7,.2],[-.7,.75],[.7,.75],[-.4,.82],[.4,.82]].flatMap(([n,t])=>Wt(n,t,.9)),...Jt(4,n=>[rt(.012,.012,.34,4,Ne,-.84+n*.56,.17,-.02),x(.1,.06,.01,[3112912,2071915,16765503,14239787][n],-.79+n*.56,.3,-.02)]),...Re(.2,.3,16752451),...Re(-.26,.5,5086688),...Re(.4,.6,16743074)],hospital:[x(1.9,.02,1.9,Ye,0,.01,0),x(1.4,.9,.5,16251643,0,.46,-.4),x(.5,1.2,.56,15660278,0,.6,-.4),x(.4,.5,.8,16251643,-.5,.26,.2),x(.4,.5,.8,16251643,.5,.26,.2),...Jt(5,n=>tn(8,1,t=>le(.1,.09,-.6+t*.17,.16+n*.16,-.145))),...Jt(2,n=>tn(2,1,t=>[le(.1,.1,-.5+t*1,.2+n*.2,.605)])),x(.08,.26,.02,14239787,0,1,-.115),x(.26,.08,.02,14239787,0,1,-.115),rt(.2,.2,.02,14,6127518,0,1.22,-.4),x(.04,.012,.22,16448250,-.06,1.235,-.4),x(.04,.012,.22,16448250,.06,1.235,-.4),x(.12,.012,.04,16448250,0,1.235,-.4),x(.5,.03,.3,10475202,0,.3,.04),Vt(x(.3,.2,.012,16774084,0,.13,-.118)),x(.18,.12,.34,16777215,0,.09,.6),x(.18,.03,.34,14239787,0,.13,.6),Vt(x(.06,.04,.06,7327989,0,.17,.5)),...[[-.84,-.8],[.84,-.8],[-.84,.84],[.84,.84],[0,.86]].flatMap(([n,t])=>Wt(n,t,.9)),zt(x(.4,.012,.5,8376427,0,.025,.3),1)],univ:[zt(x(1.94,.03,1.94,8833386,0,.015,0)),x(1.2,.5,.4,zh,0,.27,-.6),zt(Un(.5,.2,1.24,6127518,0,.52,-.6,de/2),.7),x(.26,1.1,.26,zh,0,.56,-.42),zt(lo(.24,.3,6127518,0,1.11,-.42),.7),Vt(rt(.07,.07,.012,10,16777215,0,.9,-.285,de/2)),x(.4,.44,1,14191210,-.7,.24,.2),zt(Un(.5,.18,1.04,6127518,-.7,.46,.2),.7),x(.4,.44,1,14191210,.7,.24,.2),zt(Un(.5,.18,1.04,6127518,.7,.46,.2),.7),...tn(7,2,(n,t)=>le(.09,.11,-.5+n*.167,.16+t*.2,-.395)),...tn(5,2,(n,t)=>[Bh(.1,.11,-.495,.15+t*.18,-.2+n*.2),Bh(.1,.11,.495,.15+t*.18,-.2+n*.2)]),x(.2,.012,1,15127464,0,.034,.3),x(1,.012,.16,15127464,0,.034,.3),rt(.14,.14,.04,12,14278114,0,.05,.3),rt(.012,.012,.2,4,9071178,0,.16,.3),Zt(.05,9071178,0,.28,.3),...[[-.3,0],[.3,0],[-.3,.64],[.3,.64],[0,.84]].flatMap(([n,t],e)=>e%2?kt(n,t,1):Wt(n,t,1)),...Re(.14,.46,16765503),...Re(-.2,.2,5099745),...Re(.26,.26,16743074)],stadium:[x(1.94,.02,1.94,Ye,0,.01,0),Hi(.62,.24,14278114,0,.2,0,1.3),Hi(.56,.16,5086688,0,.3,0,1),Hi(.5,.1,15087942,0,.22,0,1),rt(.46,.46,.06,20,6271567,0,.05,0),x(.5,.012,.3,7192924,0,.085,0),x(.5,.013,.012,16448250,0,.086,0),Hi(.08,.008,16448250,0,.086,0,.2),...[[-.82,-.82],[.82,-.82],[-.82,.82],[.82,.82]].flatMap(([n,t])=>[rt(.02,.03,.9,6,Ne,n,.45,t),Vt(x(.16,.1,.04,16774084,n*.96,.92,t*.96,0,Math.atan2(n,t)))]),Hi(.64,.03,16250871,0,.52,0,1),...Jt(8,n=>rt(.012,.012,.34,4,16250871,Math.cos(n*.785)*.86,.36,Math.sin(n*.785)*.86)),...Jt(6,n=>Re(-.3+n*.12,.9,[16752451,5086688,16743074,16765503,5099745,10216804][n]))],opera:[x(1.96,.02,1.96,9080702,0,.01,0),rt(.86,.9,.012,20,5220553,.1,.03,.1),Zt(.5,8223344,-.7,.1,-.6,.9),Zt(.4,9276032,-.4,.1,-.84,1.1),Zt(.36,7302246,-.86,.1,-.2,1.2),...Wt(-.6,-.6,1.2).map(n=>(li([n],.4),n)),...Wt(-.86,-.3,1).map(n=>(li([n],.38),n)),Vt(rt(.46,.46,.4,18,13496571,.16,.3,.1)),...Jt(12,n=>rt(.014,.014,.44,4,16250871,.16+Math.cos(n*.5236)*.47,.3,.1+Math.sin(n*.5236)*.47)),Hi(.47,.02,16250871,.16,.1,.1),Hi(.47,.02,16250871,.16,.3,.1),Hi(.47,.02,16250871,.16,.5,.1),Vt(Zi(.5,.22,18,15136765,.16,.62,.1)),...Jt(12,n=>Ti(new _i(.01,.01,.54,4),16250871,.16+Math.cos(n*.5236)*.24,.62,.1+Math.sin(n*.5236)*.24,0,-n*.5236,1.13)),rt(.012,.012,.2,4,16250871,.16,.82,.1),x(.74,.02,.12,16250871,-.5,.1,.56,0,-.5),...Jt(5,n=>rt(.01,.01,.1,4,16250871,-.2-n*.15,.06,.4+n*.082)),...Re(-.5,.58,16752451),...Re(-.34,.5,5086688),...kt(.8,-.8,1),...kt(.84,.84,1,16752587),...Wt(-.84,.84,1)],ecot:[x(1.9,.02,1.9,Ye,0,.01,0),...Jt(6,n=>{let t=1-n*.13,e=.3+n*.5;return[x(t,.5,t,n%2?15660278:16251643,0,e,0),...tn(Math.max(2,5-n),2,(i,s)=>{let r=Math.max(2,5-n),a=(i-(r-1)/2)*(t*.8/r)*1.1;return[le(t*.6/r,.12,a,e-.12+s*.22,t/2+.004),Vt(x(.012,.12,t*.6/r,9425136,t/2+.004,e-.12+s*.22,a))]}),rn(x(t+.12,.05,.1,4891994,0,e-.22,t/2+.03)),rn(x(.1,.05,t+.12,5814362,t/2+.03,e-.22,0)),rn(Zt(.09,4168523,-t/2,e-.14,t/2+.04)),rn(Zt(.09,3115589,t/2+.04,e-.14,-t/2+.1)),rn(Zt(.08,5814362,t/4,e-.15,t/2+.05))]}),zt(x(.4,.04,.4,6271567,0,3.07,0)),...li(Wt(-.1,.08,.7),3.08),rt(.02,.04,.7,6,16250871,.08,3.42,-.08),Vt(Zt(.04,16735581,.08,3.8,-.08)),...[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].flatMap(([n,t])=>Wt(n,t,1.1)),rt(.2,.2,.04,12,14278114,0,.04,.78),rt(.16,.16,.012,12,7259890,0,.066,.78),...Re(.3,.8,16752451),...Re(-.34,.74,5099745)],passive:[$e(.92,10212479),...[[-.24,-.2,16052714],[.22,-.22,15331058],[0,.22,16248800]].flatMap(([n,t,e])=>[x(.34,.22,.3,e,n,.13,t),zt(x(.38,.03,.34,6271567,n,.255,t)),x(.2,.015,.16,2047887,n+.04,.29,t-.04,-.35),le(.2,.1,n,.13,t+.152),x(.02,.22,.3,11565642,n-.18,.13,t)]),...kt(.36,.3,.7),...Wt(-.36,.32,.7),x(.3,.012,.08,15127464,0,.025,0)],slaba:[x(.94,.02,.94,Ye,0,.01,0),...bn(.86,.3,1.1,14867661,11126488,0,-.2),x(.14,1.2,.16,13617336,0,.6,-.02),rt(.05,.05,.08,8,5086688,-.26,1.15,-.2),rt(.05,.05,.08,8,5086688,.26,1.15,-.2),...Jt(4,n=>x(.1,.05,.2,[16448250,15087942,5086688,13225168][n],-.3+n*.2,.045,.3)),...Wt(-.4,.1,.6),...Wt(.4,.1,.6)],slabb:[x(.94,.02,.94,Ye,0,.01,0),...bn(.3,.84,1,15255976,11126488,-.24,0),...bn(.3,.6,1.2,15259840,11126488,.22,-.12),rt(.05,.05,.08,8,5086688,-.24,1.05,.2),rt(.05,.05,.08,8,5086688,.22,1.25,-.2),...kt(.24,.34,.8),zt(x(.3,.012,.22,8376427,.22,.025,.32))],apta:[$e(.94,12573864),...bn(.32,.78,1.75,16052714,9419222,-.24,-.02),...bn(.32,.78,1.5,16052714,9419222,.24,.02),x(.34,.05,.8,7180206,-.24,1.78,-.02),x(.34,.05,.8,7180206,.24,1.53,.02),x(.1,.1,.14,15331058,-.24,1.85,-.2),...Wt(0,-.3,.7),...kt(0,.1,.8),x(.12,.012,.9,15127464,0,.025,0),Zt(.03,16743074,0,.05,.36)],aptb:[$e(.94,12573864),...bn(.82,.28,1.6,16248800,10470621,0,-.3),...bn(.28,.5,1.85,16248800,10470621,-.28,.12),x(.86,.05,.3,11883067,0,1.63,-.3),x(.3,.05,.52,11883067,-.28,1.88,.12),...Wt(.2,.2,.8),...kt(.36,.36,.7),x(.2,.03,.2,15258522,.16,.03,-.02),x(.04,.1,.04,15087942,.1,.07,-.02)],towera:[x(.94,.02,.94,Ye,0,.01,0),x(.74,.2,.74,14275264,0,.11,0),Vt(x(.76,.08,.76,16774084,0,.1,0),.7),...bn(.56,.56,2.6,15922679,8368854,0,0,.2),x(.4,.16,.4,15331058,0,2.9,0),rt(.012,.012,.4,4,Ne,.1,3.2,-.1),Vt(Zt(.03,16735581,.1,3.42,-.1)),...Wt(-.4,.4,.6),...Wt(.4,.4,.6)],towerb:[x(.94,.02,.94,Ye,0,.01,0),rt(.4,.42,.18,14,14275264,0,.1,0),Vt(rt(.29,.29,2.5,14,8829146,0,1.43,0),.55),...Jt(15,n=>rt(.315,.315,.025,14,16250871,0,.19+n*2.5/14,0)),rt(.2,.3,.14,14,16250871,0,2.76,0),zt(rt(.2,.2,.02,14,6271567,0,2.84,0)),...kt(-.4,.4,.7),...kt(.4,-.4,.7),...kt(.4,.4,.7,16752587)],mixed:[x(.96,.02,.96,Ye,0,.01,0),x(.9,.34,.9,14208440,0,.19,0),Vt(x(.92,.12,.92,16774084,0,.12,0),.8),zt(x(.92,.03,.92,6271567,0,.37,0)),...bn(.36,.36,2.9,15659764,7316428,-.22,-.22,.38),...bn(.36,.36,2.3,15659764,7316428,.22,.22,.38),Vt(x(.3,.1,.12,12577271,0,1.7,0,0,-de/4),.6),x(.2,.12,.2,15331058,-.22,3.34,-.22),...li(kt(.26,-.26,.7),.38),...li(kt(-.26,.28,.7),.38)],sky:[x(1.94,.02,1.94,Ye,0,.01,0),x(1.5,.4,1.5,13620956,0,.22,0),Vt(x(1.52,.14,1.52,16774084,0,.14,0),.8),zt(x(1.52,.03,1.52,6271567,0,.43,0)),...bn(.8,.8,4,15659764,6264772,-.12,-.12,.44,22),...bn(.58,.58,1.1,15659764,6264772,-.12,-.12,4.44,6),lo(.34,.7,14673642,-.12,5.54,-.12),rt(.012,.012,.7,4,Ne,-.12,6.5,-.12),Vt(Zt(.04,16735581,-.12,6.86,-.12)),...bn(.5,.5,2.4,15922679,7316428,.48,.46,.44,14),zt(x(.52,.03,.52,6271567,.48,2.86,.46)),...li(Wt(.48,.46,.7),2.87),...li(kt(.5,-.5,.9),.44),...li(kt(-.5,.56,.9),.44),...[[-.86,-.86],[.86,-.86],[-.86,.86],[.86,.86]].flatMap(([n,t])=>Wt(n,t,.9))],otowera:[x(.94,.02,.94,Ye,0,.01,0),...bn(.62,.62,3,10135476,4157342,0,0,.02,18),...bn(.46,.46,.5,10135476,4157342,0,0,3.02,3),lo(.3,.4,8359065,0,3.52,0),rt(.01,.01,.5,4,Ne,0,4.1,0),Vt(x(.3,.16,.012,16774084,0,.1,.316)),...Wt(-.4,.4,.6),...Wt(.4,.4,.6)],otowerb:[x(.94,.02,.94,Ye,0,.01,0),...bn(.64,.3,3.5,14278114,3107471,0,-.16,.02,20),...bn(.64,.28,2.8,13225168,4163240,0,.15,.02,16),x(.66,.2,.3,14278114,0,3.6,-.16,.5),Vt(x(.4,.14,.012,16774084,0,.09,.296)),...kt(-.4,.42,.6),...kt(.4,.42,.6)],mall:[x(1.96,.02,1.96,6054507,0,.01,0),x(1.6,.5,1.1,15853264,0,.27,-.36),Vt(Zc(.3,1,13496571,0,.5,-.36),.7),x(1.64,.05,1.14,14243903,0,.53,-.36),Vt(x(.6,.3,.02,16774084,0,.18,.2),.9),x(.7,.04,.2,14243903,0,.36,.28),...Jt(4,n=>Vt(x(.22,.16,.012,[16743074,7331983,16765503,7327989][n],-.62+n*.41+(n>1?.01:0)*0,.3,.196),.9)),x(.3,.22,.08,15087942,.6,.78,-.36),...tn(6,2,(n,t)=>x(.12,.06,.22,[16448250,15087942,5086688,16765503,13225168,10216804][(n+t*2)%6],-.7+n*.28,.05,.5+t*.3)),...Jt(5,n=>x(.01,.012,.7,16448250,-.84+n*.42,.022,.65)),...[[-.88,-.2],[.88,-.2],[-.88,.9],[.88,.9]].flatMap(([n,t])=>Wt(n,t,.8)),...Re(.1,.36,16752451),...Re(-.16,.4,5099745),...Re(.3,.42,16743074)],h2:[x(1.94,.02,1.94,12568268,0,.01,0),...[[-.5,-.4],[.1,-.4]].flatMap(([n,t])=>[Zt(.3,16251643,n,.42,t),Hi(.3,.02,3112912,n,.42,t),...Jt(4,e=>rt(.02,.02,.3,5,Ne,n+Math.cos(e*1.57+.78)*.22,.15,t+Math.sin(e*1.57+.78)*.22))]),x(.6,.4,.5,15660278,.56,.22,.44),zt(x(.64,.04,.54,3112912,.56,.44,.44),.7),Vt(x(.4,.1,.012,7331983,.56,.26,.696),.9),ci(.03,1.2,6,10475202,-.2,.1,.1),ci(.03,.7,6,10475202,.2,.1,.3,de/2),...Jt(3,n=>[rt(.07,.07,.5,8,14673642,-.7+n*.2,.27,.6),Zt(.07,14673642,-.7+n*.2,.52,.6)]),x(1.9,.1,.02,Ne,0,.06,-.94),x(.02,.1,1.9,Ne,-.94,.06,0),...Wt(.84,-.8,.9),...Wt(.84,-.4,.8)],rcenter:[x(1.94,.02,1.94,13157044,0,.01,0),x(.8,.36,.7,16448759,-.46,.2,-.5),zt(Un(.84,.16,.74,2792847,-.46,.38,-.5),.7),x(.7,.3,.6,16448759,.5,.17,-.54),zt(Un(.74,.14,.64,2792847,.5,.32,-.54),.7),x(.9,.04,.14,hi,0,.3,-.1,0,0,.25),...[-.36,.36].map(n=>rt(.015,.015,.3,4,Ne,n,.15,-.1)),...tn(4,2,(n,t)=>x(.18,.16,.18,[5086688,15911244,5025616,13225168][(n+t)%4],-.7+n*.22,.1+0,.4+t*.22)),...Jt(3,n=>x(.18,.16,.18,[15911244,5086688,5025616][n],-.6+n*.22,.26,.5)),x(.16,.14,.36,2792847,.5,.1,.3),x(.14,.1,.12,16448250,.5,.2,.42),x(.16,.14,.36,2792847,.76,.1,.5),x(.14,.1,.12,16448250,.76,.2,.62),...Wt(.86,-.06,.8),...Wt(-.88,.1,.8),...Re(.2,.5,16752451)],obs:[x(.94,.02,.94,Ye,0,.01,0),rt(.2,.26,.12,12,14275264,0,.08,0),rt(.05,.09,3.2,8,15922679,0,1.7,0),rt(.3,.16,.14,14,15331058,0,3.3,0),Vt(rt(.3,.3,.12,14,9425136,0,3.43,0),.9),rt(.24,.3,.08,14,15331058,0,3.53,0),rt(.02,.04,.7,6,15922679,0,3.9,0),Vt(Zt(.035,16735581,0,4.27,0)),...kt(-.36,.36,.7),...kt(.36,-.36,.7),...Re(.3,.3,5086688),...Re(-.3,-.26,16752451)],bus:[x(.8,.06,.3,13225168,0,.03,0),Vt(ci(.14,.7,12,9425908,0,.2,0)),...[-.36,0,.36].map(n=>ci(.15,.03,12,4871520,n,.2,0)),x(.16,.1,.02,15087942,0,.4,0),rt(.012,.012,.1,4,4871520,0,.34,0)],bike:[x(.9,.02,.9,Ye,0,.01,0),x(.7,.02,.3,2792847,0,.34,-.2,.15),...[-.3,.3].map(n=>rt(.015,.015,.32,4,Ne,n,.17,-.3)),...Jt(4,n=>{let t=-.27+n*.18;return[ci(.06,.012,8,3356477,t,.08,-.26),ci(.06,.012,8,3356477,t,.08,-.08),x(.012,.012,.2,[2792847,16765503,2792847,15087942][n],t,.13,-.17),x(.012,.06,.012,Ne,t,.16,-.1)]}),x(.1,.3,.06,2792847,.36,.16,.2),Vt(x(.07,.08,.012,12577271,.36,.22,.232)),...kt(-.34,.32,.7)],ev:[x(.9,.02,.9,6054507,0,.01,0),...Jt(3,n=>x(.01,.013,.5,16448250,-.3+n*.3,.021,0)),...[-.15,.15].flatMap(n=>[x(.07,.24,.05,15922679,n,.13,-.36),Vt(x(.05,.06,.012,7331983,n,.2,-.332))]),x(.7,.02,.34,2047887,0,.42,-.3,.2),...[-.32,.32].map(n=>rt(.015,.015,.4,4,Ne,n,.2,-.4)),x(.13,.07,.26,7331983,-.15,.07,.02),x(.11,.05,.13,10467273,-.15,.125,0),x(.13,.07,.26,16448250,.15,.07,.06),x(.11,.05,.13,10467273,.15,.125,.04)],tram:[x(.94,.04,.3,13225168,0,.02,-.26),x(.9,.02,.26,2060112,0,.36,-.28),...[-.4,0,.4].map(n=>rt(.014,.014,.34,4,Ne,n,.19,-.36)),Vt(x(.6,.16,.012,Fh,0,.2,-.39)),x(.94,.012,.04,Ne,0,.012,.08),x(.94,.012,.04,Ne,0,.012,.26),x(.94,.01,.34,7040886,0,.006,.17),x(.7,.16,.16,15911244,0,.14,.17),Vt(x(.6,.07,.165,12577271,0,.17,.17)),x(.7,.03,.16,2060112,0,.24,.17),x(.02,.1,.02,hi,0,.3,.17),x(.5,.012,.012,hi,0,.35,.17),...Re(-.2,-.22,16743074),...Re(.24,-.24,5086688)],metro:[x(.94,.02,.94,Ye,0,.01,0),Vt(x(.6,.3,.4,Fh,0,.17,-.14)),x(.66,.04,.46,3112912,0,.34,-.14),...tn(2,2,(n,t)=>x(.02,.3,.02,16250871,-.3+n*.6,.17,-.34+t*.4)),...Jt(4,n=>x(.3,.02,.07,11187389,0,.01-n*0+.02*(3-n)/3,.12+n*.07)),rt(.012,.012,.5,4,Ne,.36,.25,.3),Vt(rt(.09,.09,.03,12,15087942,.36,.54,.3,de/2)),x(.1,.03,.034,16448250,.36,.54,.3),x(.6,.012,.012,16765503,0,.26,.062),...Re(-.3,.3,16752451),...Re(-.16,.36,5099745),...kt(-.38,-.38,.6),x(.2,.06,.08,11565642,.3,.05,-.38)],road:[x(1,.02,1,4935768,0,.012,0)],ave:[x(1,.02,1,4212045,0,.012,0)],hwy:[x(1,.02,1,3422271,0,.012,0)],hwyl:[x(.03,.004,1,16117976,-.42,.024,0),x(.03,.004,1,16117976,.42,.024,0),x(.05,.07,1,13225168,0,.05,0),x(.02,.06,1,9080728,-.49,.05,0),x(.02,.06,1,9080728,.49,.05,0)],brtl:[x(.3,.004,1,13125423,0,.024,0),x(.015,.005,1,16117976,-.16,.025,0),x(.015,.005,1,16117976,.16,.025,0)],zebra:[...Jt(5,n=>x(.09,.004,.44,16250094,-.36+n*.18,.025,0)),rt(.012,.012,.26,4,6054507,.44,.13,.3),x(.06,.06,.02,3112912,.44,.27,.3)],rotc:[rt(.3,.32,.05,16,13224902,0,.04,0),zt(rt(.26,.26,.02,16,8372067,0,.075,0),.8),...Wt(0,0,.8),Hi(.4,.012,16117976,0,.026,0,.3)],avemid:[zt(x(.14,.03,1,8372067,0,.03,0),.8),...kt(0,-.25,.55,4168523),...kt(0,.25,.55,4891994),x(.012,.003,1,16117976,-.3,.024,0),x(.012,.003,1,16117976,.3,.024,0)],dash:[x(.05,.004,.26,16117976,0,.026,0)],roadc:[Uh(4935768)],avec:[Uh(4212045)],hwyc:[Uh(3422271)],curvk:[...[...Array(7)].map((n,t)=>{let e=(t+.5)/7*de/2;return zt(x(.225,.035,.09,13224902,.5-.955*Math.cos(e),.02,.5-.955*Math.sin(e),0,de/2-e),.8)})],curvb:[...[...Array(6)].map((n,t)=>{let e=(t+.5)/6*de/2;return x(.3,.004,.14,13125423,.5-.5*Math.cos(e),.024,.5-.5*Math.sin(e),0,de-e)})],curvm:[...[...Array(5)].map((n,t)=>{let e=(t+.5)/5*de/2;return zt(x(.14,.03,.17,8372067,.5-.5*Math.cos(e),.03,.5-.5*Math.sin(e),0,de-e),.8)}),...kt(.5-.5*Math.cos(de/4),.5-.5*Math.sin(de/4),.5,4168523)],curvd:[...[18,45,72].map(n=>{let t=n*de/180;return x(.05,.004,.15,16117976,.5-.5*Math.cos(t),.026,.5-.5*Math.sin(t),0,de-t)})],over:[x(1,.05,1,3817029,0,.345,0),x(.05,.09,1,13225168,-.475,.39,0),x(.05,.09,1,13225168,.475,.39,0),x(.04,.004,.26,16117976,0,.372,0),rt(.07,.09,.32,8,12172480,0,.16,-.3),rt(.07,.09,.32,8,12172480,0,.16,.3)],overp:[x(1,.05,1,3817029,0,.345,0),rt(.09,.11,.32,8,12172480,0,.16,0)],overl:[x(1,.09,.05,13225168,0,.39,.475)],overr:[x(1,.05,1.06,3817029,0,.185,0,.335),x(.05,.09,1.06,13225168,-.475,.23,0,.335),x(.05,.09,1.06,13225168,.475,.23,0,.335),x(.7,.16,.3,12172480,0,.1,-.3)],purify:[x(.9,.03,.9,14275264,0,.015,0),rt(.2,.2,.16,14,15132906,-.2,.1,-.18),rt(.17,.17,.01,14,5227504,-.2,.185,-.18),rt(.2,.2,.16,14,15132906,.22,.1,-.18),rt(.17,.17,.01,14,8378615,.22,.185,-.18),x(.5,.22,.26,16250094,-.08,.14,.26),x(.54,.03,.3,3112912,-.08,.265,.26),rt(.035,.035,.5,8,3112912,.3,.08,.26,de/2),rt(.05,.06,.34,8,9080728,.34,.2,.3)],dashh:[x(.05,.004,.2,16117976,0,.026,.3)],cline:[x(1,.004,.035,15909424,0,.026,.5)],stopl:[x(.42,.004,.05,16117976,-.24,.026,.43)],curb:[zt(x(1,.035,.09,13224902,0,.02,.455),.8)],lamp:[rt(.012,.016,.42,5,6054507,.455,.21,.455),Vt(Zt(.04,16774084,.455,.44,.455))],rail:[x(1,.1,.04,14672872,0,.07,.47),x(1.02,.06,.96,Ne,0,-.03,0)],path:[x(1,.02,1,15127464,0,.012,0),x(.56,.006,1,15984324,0,.025,0),...[[-.4,-.3,16743074],[.4,.1,16765503],[-.4,.35,16777215],[.4,-.38,16752451]].map(([n,t,e])=>Zt(.035,e,n,.04,t))],car:[x(.11,.06,.24,16777215,0,.06,0),x(.1,.05,.12,10467273,0,.115,-.01),Vt(x(.1,.02,.01,16774084,0,.06,.121))],busv:[x(.13,.11,.46,15087942,0,.09,0),Vt(x(.135,.04,.4,9425136,0,.11,0)),x(.12,.01,.44,16448250,0,.15,0)],tramv:[x(.14,.12,.6,15911244,0,.1,0),Vt(x(.145,.05,.52,12577271,0,.12,0)),x(.14,.03,.6,2060112,0,.175,0),x(.02,.08,.02,hi,0,.22,0)],person:[rt(.022,.03,.1,6,16777215,0,.06,0),Zt(.028,16769213,0,.135,0)],rider:[ci(.045,.012,8,3356477,0,.045,.07),ci(.045,.012,8,3356477,0,.045,-.07),x(.012,.012,.14,3356477,0,.07,0),rt(.022,.028,.09,6,16777215,0,.13,-.01),Zt(.026,16769213,0,.2,0)],smoke:[Zt(.1,16777215,0,0,0)],bird:[x(.12,.01,.05,16777215,-.05,0,0,0,0,.3),x(.12,.01,.05,16777215,.05,0,0,0,0,-.3)],boat:[x(.12,.05,.3,16448250,0,.03,0),x(.02,.2,.02,8018490,0,.13,0),Zi(.09,.18,3,16743074,0,.16,.03)]},Oh={factorya:[[.26,.95,-.16,1]],factoryb:[[.3,.82,.22,1]],coal:[[.2,.75,-.14,1.8],[-.28,1.05,-.24,1.2]],gas:[[-.3,.72,-.2,.6]],burn:[[.28,1.32,-.22,1.2]]},Sf={house:"abc",villa:"ab",slab:"ab",apt:"ab",fapt:"ab",tower:"ab",shop:"abc",office:"ab",otower:"ab",factory:"ab",park:"ab",forest:"ab"},wf={fapt:[1.3,.2],office:[1.9,.35],hotel:[1.6,.2],ecot:[1.5,0],slab:[1,.2],apt:[1,.22],tower:[1,.25],otower:[1,.3],mixed:[1,.15],villa:[1,.15]};function Qc(n,t){let e=0;for(let c of n)e+=c.p.length;let i=new Float32Array(e),s=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e),o=0;for(let c of n){i.set(c.p,o),s.set(c.n,o),Hc.set(c.c);for(let l=0;l<c.p.length;l+=3){let u=t?.38+.62*t[(o+l)/3]/255:1;r[o+l]=Hc.r*u,r[o+l+1]=Hc.g*u,r[o+l+2]=Hc.b*u,a[o+l]=c.f[0],a[o+l+1]=c.f[1],a[o+l+2]=c.f[2]}o+=c.p.length}let A=new Pn;return A.setAttribute("position",new cn(i,3)),A.setAttribute("normal",new cn(s,3)),A.setAttribute("color",new cn(r,3)),A.setAttribute("fx",new cn(a,3)),A}var Vh={housea:"QEAEQEAEAAAAAAAAQDADUEAE////////hjeDdzZz8PAPsaEa////MzMjsNAN4OAOMAAAAGAGBQVQAAAAsLALMDADVAQQAHCHAgIgAAAAurqrMyMiUwMAAGBWAgIgAAAAqZlZIjIzdnZndnZn4OAOAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7+7fve3//+//////9e/V/f11V+U3c1NHfueOSHi+///f/f3P3P2MuNhchbg1Q4MVMkNidjYy3H38/9/McReByHhREBEQUREQARABEAAxFxF3NxfHdxfHzHzHjFjczY38FRGFWBi1AjAyEwNCfMdsNnZ8z8z/z8//hoZohoZo////AAAAhoZoY3NX",houseb:"AEAEQEAEAAAAAAAAIAAAQEAE////Z2cm4PD//e3e3+3+De8OMDADECACAAAAAAAAMDADIBABD///VTVDDQ3wCgoQEA3+3e/ecAAAAFAFBwdwAAAAsLALECACIgIAAFA1AwMgAAAAmJh5IiIiAQEAAFBVAgIAAAAAdQUAIiIidnZndnZnZ+f+AAAAdnZndnZnAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AxgZwfQ3Q3QAAAAAAAAAAAA/v6sqdnv7///NCMyUyRSVCRSYmI2lpZp/u7uAAAAlpZplpZp",hanok:"kJAJkIAIlJSZAAAAQHAHkJAJVkZ0VkZkAAAAAAAAAAAARUVkQjITRkZUAAAAAAAAQkI0MjIzQiICECAyAAAAAAAARUVUQjIjQhIBETFDAAAAAAAARUVUQkIkRlZlMUFEAAAAAAAARkZkQTETAPD/Z2d2/w8A/e3e3+3+3e/e////////////mYmY7u7u7u7eEQEQAAAAAAAAAAAAeHiXIhIREAAAASEiAAAAAAAAdYVoEREhdnZndnZn3e3uAAAAdnZndnZnAAAAACACIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+//++6v5ateVqr/q/a6u///+/u/u//b/d/f292/2LuNhbtbtVtbUFt7tnZrY3VGV0t1dEQASAuEhQAAAAUAAAAAAAAAAwAwAjMgJDNAOESDi0i1jbvY37BQCFWAi1BzBXBQW3JEJkNiZkjbh9R4e9TZSNCEjd3Z3939/d152X2dlndpdWZXU2ZJYEMGAE/d+92/uNiNgoAoIIAAAAMAAAUDUgYlIAmWnJ3Jx5AABQhQUAAAAAAAAAAAAAAAAAAAAwAwNwAACAeAiAWAW4i1vYAAAgAgIAAAAAAAAwOXMpAjJpjYjNfIzdv8u/e7vf/c/t3v7d2M2o2tpoh8g3Y4M3e8drNnZ77N682+uMuNtYdbUIYHYAMGAAMDMgYjIAo2pD1KQDAABQhQUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAWAW4i1vYAABQBQVwAAAAAAAwAwAjAgJjDIBMBATc",housec:"YGAGYGAGAAAAAAAAUFAFYGAG////////3HzXzHzH3d3d3d3djJzZJWVG3d3dZmZmQAAAADADExMxAAAAoKAKcHAHVCQiABARAhIRAAAANHR3hmZWUgIAIkJEAQEAAAAAeGhGVXVnZhYhAHCHAQEQMyNC3NzNZ0dUZgYAAFBlAQEQNCRC3NzNZ2d2iQkAElJ1AQEQJDQz3NzNNWV2dnZndnZn/e3+AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3/9//n/v4nfPcMIHBsz/zPbMzP///PzPzP6y7b/e273P2MyNhcx8xnxsYXx8xnZsY3AGAgIgIgUQWBuFhREAEQUREQAAAQEQEwAQABMAAhFQFlJha1jFjcvY38FxGHWBjHFzFnFhbHACBgNgZga7YrImIrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvlvenb3+6l76/+/qolrC7KxyJFIEcCA0S1RbNUWb/+/f/f2/2/2LmNhbVJUkMlIEADBgdgYgy3zr7s67UAWAuFhQAAAAUAAAAAAAAAAgBQBlJga1VQW1u1u1i1jbvY37BACEWAiUACAgAgIwa7ZrJmZ7v7vvvr7v",villab:"8PAP8PAPAAAAAAAAUEAEYGAG////vKyq////////////////UNDN7e3ei3unZjZT7a2Kqrq7hzcD/f3f7t7ddkYk/f3fcIB4djYDIIB4zMzMU0Mk/f3fMhIh5OR+IJB53d3dMkI0/f2/h2cG7u7e////7t7dd1dV////eIiIMwMAADAzEgIgAAAAh3d3ZWVWZQUAEUFEAgIwAAAAeGhmRGRWRBQhAKCqAwMgMyMy2tq9VjZDVQUAAGBmAQEQMyNC2tqtRlZlqQkAAWFmAQEwIzMzytqdNVVlUCACAJAJBBQhAAAAoKAKYEAEdnZndnZn/e3uAAAAdnZndnZnAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AxwdASwvQAAAAAAAAAAAA///u6KhJTe3/RCRCVCNSQyRChTUTpqZqzo7oAAAAp6d6AGBG",villaa:"YGAGYGAGAAAAAAAAUFAFYGAG////////////zLzL////////t8d8x/eP+Oh+59d919eN2LibuamKqLh7////////////////AAAAAAAAAAAAAAAAVEQkAHBHKDhzAAAAtMRslnZXVHRnIlJFh7d7AAAAZpaJZlZFVBQBEWFGRjZjAAAAx8dsp6d6U0NERERUqLiLAAAAmKiadnZnZAQAM1NFNhZhAAAAxqZKZZV5VSUidlZVqIiIAAAAmGhWRHRndjZDAJCJCAiAJCRC9vZvmWlmdpaZVra7mpqZRVVl7e3emWlmdgYQAYF4FwdwJTVT9uZuqqqqd3d3doaImZmZVlZl7d3dmamqmAgAM3NnBwdwNSVS5vZvZ5eZu1tVmIh4mHinVkZk3d3dZ5eZZxchAJCpBgZQAgJA9fVfeFhVl7e7Z9fdamqWinq3////iVllZwcAAHBnBQVQBARA9fVfeXmXmIiIZ4eIaWmWeoq4////iZmZiQkAInJnBQVQBAQg9fVfNWWGzGxmmZmZaVmle3un////VoaYxrZr9fVf////AAAA9fVvp8d8dnZndnZn7e3eAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA383frd3//s/+///u6M7Y7e2IiMg4g4NIjciNSIit/+/f/f2/2/2LqNhbhag1Q4MFMkNihjYi3I3s7t68UAWAuFhQAAAAUAAAAAAAAAAgBQBlJga1VQW1u1u1i1jbvY37BQCFWAilAiAyAwNCbLZsJmaMv7vvvr7vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//f/9///N3P2cydmMz/zPjMy///+/u/u//M/c/f2s2/2LuNhbtbtVtbUFxrxWhcU2k4mDyJgzQASAqEhQAAAAUAAAAAAAAAAwAgAiMgIyJAKEOCiki1jbrY37BQCFWAi1BjBWBQW2IzJTNSWDjKiMOIjM",fapta:"YGAGYGAGAAAAAAAAQFAFYGAG////////////rKzK////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAugrQ3w/w/w+wIgIgIgMgMwIw/f3/////////VxZRhheBdxdxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7/7/v+///////////////////P/M/Pyczvyemcm+//////////+vuvqPlrlmlpYmx5zH/Mx3///////vtVvF/LyFUFVAhFQgBFAkIgJ0SlSqekrqq1r776/7z4z//8//RiSmikq2J3JnJiaXr+rPfKz/////7///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////v/u/v6+7/7PvOzv////7////f/t/v7N//+/+/uP+f+J6Pg5x+x3t8dX577H/OyHYxajymqDMBNAhDQwAhAyMwNSJBJkViaERhSWiUnGr4rvzq7/STS5i0v5N1OHODjnZ4Z3V2e3ncnNjJz9ZUU0AIA4J0dkAAAAYLBrqHhnVBQREWE2RkY0AAAAx6eqqamaYwMAQ2NGIREBEQEQqqqKdqaahzczqQkAgFCVAQEQALC7iFhV7r7ufu7u6b7Z7e15krkScZGSKbJJlCRZnrmOWJh+233b7d277O58d+d8gHgwU4MAQ1SDmEhTG5E7cxMbYBaQuWlwABAAcAAAABAQAQFQARBxVwcRFhFmFha2nHncvZ3sAABwdwdwE1EzAxNTexeLWHiba7Y7E2N729u9qIh4MoJ4EBARAHBHdxcBZ0dEAICYIDADZFRFzt7tuop4QRERAWGGM0NUVERE/u6uzMy8hAQAQ3NXNiZSIiIStGQGiMi87u7uRKSaSZnJVHRn7u7udra7zYz938/92I3Y/d24gYgxs4ORFYHFnBwlXIWMKFjc373//9/////v3v7Ph9hHJIQnyyyrmsqLNJOkujpkkRnh/p7BFREVwRElUhUiIlKCJRJFhCRlWRX5b1/5787//+//FyHnzh7XK4JLJCQrRGSkikqU//+vavq/qrqr/v7vd0c0VkZEiAgAAHB3ZUU0AJBJJ0dkAAAAUNBdzIyIZQUAAGAmRkY0RERE6trt3d3ddwcARHRnIREBNDQzzc3smcnMqkpE////nFyVyZlZ////zHx3/r/+///+6b7Z/e15krkScZGSKrJKlCRqr7r/b6//3H38/9/s////////9P9EZPQEQ2SjmkqTHZE9cxMNUAXg7l7wCAAI8AAIgAgAAICQAACwmwsABQB1Bwfl7/7/7+//BAD0/w/0A5BDBARjvQutmrqdfOc8A3N8////zJyZMoJ4M4N4AKCaiAgAZ0dEAICYIDADUkJEz9/tzIyIQQEAEXGHM0NUZERE//+/3d3dcwMAMmJWNiZSAAAAtGQGmcnM////RLSrSZnJlcWc////d8fMzYz938/92I3Y/d24gYgxs4ORFYHFnBwlXIWMKFjc373//9//////3///hdglIoIFzCy8m8usNJOkujpkYAbw/2/wCQAJ8AAJkAkAAJCgAwBDpARjNgP2bz/2////////BQD1/w/VDKAsAgIsRGS0q0uU//+vavq/u8vM////d0c0dzdDiQkAAHB3ZUU0AJBJJ0dkAAAAUNBdzIyIZQUAAGAmRkY0RFRF6trt3d3ddwcARHRnIREBNDQzzc3smcnMqkpE////nFyVyala////zHx3/r/+///+6b7Z/e15krkScZGSKrJKlCRqr7r/b6//3H38/9/s////////9P9EZPQEQ2SjmkqTHZE9cxMNUAXg7l7wCQAJ8AAJkAkAAJCQAACwmwsABQB1Bwfl7/7/7+//BAD0/w/0A5BDBARjvQutmrqdfOc8A3N8////zJyZMoJ4M4N4AKCaiAgAZ0dEAICYIDADUkJEz9/tzIyIQQEAEXGHM0NUZERE//+/3d3dcwMAMmJWNiZSAAAAtGQGmcnM////RLSrSZnJlcWc////d8fMzYz938/92I3Y/d24gYgxs4ORFYHFnBwlXIWMKFjc373//9//////3///hdglIoIFzCy8m8usNJOkujpkYAbw/2/wCQAJ8AAJkAkAAJCgAwBDpARjNgP2bz/2////////BQD1/w/VDKAsAgIsRGS0q0uU//+vavq/u8vM////d0c0dzdDiQkAAHB3ZUU0AJBJJzdzAAAAUNBdzIyIZQUAAGAmNzdDRFRF6trt3d3ddwcARHRnIxMRNDQzzc3smcnMqkpE////nFyVyala////zHx3/s/+///+6c7Z/e2JkskigpKSKsJKlCRqr8r/b6//3I38/9/s////////9P9EZPQEQ2SjmkqTLJI8gyMMUAXg7l7wCQAJ8AAJkAkAAJCQAACwmwsABQB1Bwfl7/7/7+//BAD0/w/0A5BDBARjvAusmrqcfOc8A3OM////zJyZMoJ4M4N4AKCaiAgAeDhDAICYAQEgUkJEz9/tq3uHUQEAEWGGFQWAZERE//+/vLzLcwMAInJXCAhwAAAAtGQGeanK////RLSrKprZlcWc////d8fM3q3+39/+6q7a/e3apKpU1aV0RaSleko1XaWNOFjd393//9//////3///hdglMoIFrDqceamsU3Wz21tjYAbw/2/wCQAJ8AAJkAkAAJCgAwBDpARjNgP2bz/2////////BQD1/w/VDKAsAgI8Q2STqUlz//+/a/vfmqq6////dwcAdzdDiQkAAHB3VhYRAIBIAwMgAAAAUNBdeVllZgYAAEAkAgIgRFRF6vr/eXmXdwcAImJ2AgIgNDQz/v7vRmaWqysi////jQ2wyala////mnp3/8//////+8/7//+7sMsAsLAgCcAZIQFpn8n/b5///b/9///t////////9P9EZPQEE2FzJxeDBiBWtQUmYAbg7m7wCQAJ8AAJkAkAAJCAAQCRiQkhFgF2Jxfm7/7/7+//BAD0/w/0A4BDBARjlil2h5cmfeddJXW9////aFh1AFBVM4N4AICYeAgAQAAAADADRUVUAAAAcKAKkIAIdnZndnZn7e3uAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAz5zfrc3//Z/9///t1p3G7Nx2ZpYmcmJGbJZ8R2es/+/f/f2/2/2LqNhbdaclQnIFIEJgdiYgzHzs7s68UAWAuFhQAAAAUAAAAAAAAAAgBQBlJga1VQW1u1u1i1jbvY37BQCFWAilACAgAgJAbLZsJmZ8v7vvvr7vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//f/t/v6d3P18l9d8z/zPfMy///+/u/u/7J7c/e2s2/2LuNhbtbtVtbUFxrxWdcUmcXcBkHABQASAqEhQAAAAUAAAAAAAAAAgAgACIAACJAJEBCSki1jbrY37BQCFWAi1BiBWBQW2AQBRJQVxTKQMAECc",faptb:"gIAI8IAI0AAAAAAAcIAIkPAPgIAI9oY4wAAARVVFgIAIk/NvYGAGZmY2AAAAREQ0UGAGU2Nm////////////zLzL////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/w/w/w/w/w/wMwMwQwJAQgNA////////////dwhwiAeAdwdw/19lD///AODuysqs////NASA////CUkkDg7gm9vdVvb/7w/w/////////f/t/v6d3f2NmNid3/3vnt7/////////6p76/++6///////////////v7f6NmOiNg5hTlYUjAADwvw/wDwAP8ADv8A+g6vqAAAAAgAAgAABQJQWw////v///D+D//w//rYr976/9AyCDiAiTWrVaJVWaaKY4I2OYjajdnY393q3+/9/+7K78/+/cxqyW2ckm3/3PnNz/NpMGIDAGkSmx25th/9//////////////8A8A8PAADwAPAABv/w/fbf3//w///////w//////BgDG/AyWAWABAAAh3/2/a9vf/////////////////19lD///AODuysqs////NASA////CUk0Dg7gq8vcVvb/7w/w/////////f/t/v6t3f2dqdmd3/3vnt7/////////6q76/++6///////////////v7f6dmemNlZllppY1AADwvw/wDwAP8ADv8A+g6vqAAAAQgQEwAABQNQWw////v///D+D//w//rYr976/9FTGViRmVWrVqNlaqeKc4Q3OYjajdnY393q3+/9/+7K78/+/cx6yn2spH3/3PnNz/NpMGQDAGo0qz26tj/9//////////////8A8A8PAADwAPAABv/w/fbf3//w///////w//////BgDG/AyWA2ADAABD3/2/a9vf////////////////ZEQ0AGAGOEh0AAAAt8ecp3dXdBQREXFXR0d0AAAAysqsqKiKUwMAQ2NGOChyAAAAysp8hqZ6dkZEAJCJCRmRU1NF/v7vqnp3hxcRAZGJGQmQRFRF/v7vu7u7iAgARHR3CQmARERE/v7feKiqhxcxAJCZBAQwcnJH////ilp1iAgAAHCHAwMwZXVH////ioqoeAgAM2N2AwMwdGQ2////V3enhiYSAJBJKDhzAAAA+vqvhlZFhQUAAHBXODiDAAAA+vq/hnZnhgYAIYFYNydyAAAA+/u/ZIRoiCgiAKCaChqRYGAW////mGhmmAgAAICICQmQcWEW////iIiIiAgAIpKZCQmAYWEW////Z4eYiAggAJCZBAQwcnJH////aEhkiAgAAHCHAwMwc3M3////aGiGeAgAEnKXAwMwZGQm////RmaGdAQAAIAoChqRAAAA1dV9RCQidAQAAHBHGQmAAAAA19d9MkJElwcAAJCJCQmQUGAG////RDQziAgAAICICAiAUGAG////M0NEiAgAAICoBwdggIAY////NCQyeAgAAHCHBgZgcnIn////IzNDdnZndnZn7PzfAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3s3erd3+7c79/+/t2M3Y7d2IhsgmgoImbcZ9J2et/+/f/f2/2/2LqNhbdKckInIEICJghiYg3I3s7t68UAWAuFhQAAAAUAAAAAAAAAAgBQB1Jwe1VQW1u1u1i1jbvY37BACEWAikACAgAgIgfLdsJnaMv7vvvr7vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//f/t/v693P18t9eMz/zPjMy///+/u/u/7L7c/e2s2/2LuNhbtbtVtbUFx7xnhsY3c4djtnYjQASAqEhQAAAAUAAAAAAAAAAwAgASMQEiJAJ0Jyeki1jbrY37BQCFWAi1BzBXBQW3EyFjNhaDfKdsJna8",shopa:"QEAEQEAEAAAAAAAAIBABQEAE/v7v/v7v////aGiG3e3e/v7v3Q3QDd3dDw/wV1eFy8u8BARA1+eO6OiO////IhIR/PzPyMicUyMSAHBHAgIAAAAAdGRmZUVEhAQAEUEkAAAgAAAAZoZIM2NWUAAAEEAEAgIgAAAAgIAIYGAGdnZndnZn3e3+AAAAdnZndnZntbVbU3NHi7vbAAAAtbVbYyMCdFQ1tbVbrY2oAAAAtbVbIGAm",shopb:"UFAFUFAFAAAAAAAAMDADUFAF////////////eYmo7e3u////lzcj/t7dn2/2VjZjy8u8I2Nml0cUQJCJb2/2NjZzy8u8IyMyqEgEUJB5b2/2Nzdjy8u8IyMyqDgDQZGJb2/2NkZky8u8EiIy3f3vM6N6b6/6RlZly8u8VhYhATEjMoKIiMjMzPz//////////////////9/d3X13dzczMwMQu+vOzu7+/+/+/+/+/u7Oy+u+mbqbyr3L3b3b3bzbvLm7qbmrAQEQAQEQAAAAVVVl0NANpKRKVAQAAEA0AAAAAAAAZWVmVFRFdnZndnZn3e3+AAAAdnZndnZnAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAvYvdnb39243r/t7rt4u367t3dYdFdHRFW4V7R1eb7+7f/e2/2/17l9dLdJckQnIEQ0RjdkYju3vr7r67QARwt0dAAAAAQAAAAAAAAAAgBABUJQW0RAS0u0u0e0fbvX37BAB0RweUAyAjAgJDW7VrJlZ7v7vvvr7vkJAJkGAGYDADMFAFUJAJkKAKoKAKoJAJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+/fvf3/8O+w+/sQC+ArEgJ7v+u/e7u//++/u/u/uxvL/Ly72/2LuNh7t7tntrYHt7tXdbU3I3JDFCRDYQaBuGhxEAEQcREAAAAQAQEwAwATMQFDNgN2Rze2i3jLvIz7FwGHeBi3FzFnBha3E0FTNRVze7dLRHQb",shopc:"QEAEQEAEAAAAAAAAEAAAQEAE/v7v/v7v////h2d2/u7u/v7v/l7lXu7u////d2dm/v7vY3NXYgIAAGAWAwMwAAAA08MMMkIkYkIUYnI3JSVSAAAA19dtZGRGdnZndnZn3u7+AAAAdnZndnZnwMAMgJAJrt79AAAAwMAMYBABgGAGsLALzr7bAAAAsLALIGAG9vZvuLiL////MiISuMiM1tZ9",market:"dnZndnZn3u7+AAAAdnZndnZn3f3//////////////////////////////////9/d3t79/9/9/9/9/9/9/t7d7d/t/9/9/9/9/9/9793t0NAN0NANyLibAAAAsMAM0NANYGAGMDADAAAAAAAA0NANYGAGYGAGQEAEEBABAAAA0NANcHAHQEAEUEAEEAAAAAAA0NANcHAHQEAEUEAEAAAAAAAA0NANcGAGQFA1tbVbqHhXAAAAU2M2ZIRYU2OGvMzMN0eUJCRCh6eaZWV2UVElUUEUdYVoAAAAYnI3ZGRGVWV2VjZjSVmVIyMyqZmZVmZWUGA2YlIVdnZXAAAAYnI3Y2NGVmZmd1dVWUmEIyNCmZmZZmZmtbVbYmI2ZpaJAAAAc3NHdGQ2zLzLh1dFSDiDJDRDqYl4eGhmgHAHAJAJns78AAAAkJAJUEAEcGAGYIAI39/9AAAAkJAJUDADgJAJcJAJ3g7gAAAAkJAJADADwMCMyJhplkYUQYEYgaEKoMAMAAAAAAAAAAAAAAAAAAAAAAAA7t7ere3+7d7t/u7t2t2q6tp6qtqaeal6rtqeeamu7u7e/e2+2/2LqNhrlqlGdJQmlnlWdZU2pnrW7a2GczeDuHhjMDMwYzMgATAhIgIxFjFmNhaGZza3i2u3i2jbvY37NiOGaDimJjJGJCR2ZoZWNWV2vrvejb3uxaUKoJApklIlUqJ6p8eMyMhcAAAAAAAAAAAAAAAAAAAAAAAA/+/fvf3//e/t/v7t3O2M6Nh8zuyuesqu7+6/q+u/7e7d/e292/2LuNh7t7tnprY3pKp0d6c0h3jH7IyXUyWDuFhzMCMwczMwASAxMwMxFCE0MxOURSSVmUm1i3jbvY37NzOHeDi3NDNkNjakN5N3Nzd3nbnNnJzt",officea:"YGAGYGAGAAAAAAAAYGAGYGAGcwMAAHBHBQVgAAAAhoZYEiIiqMisEiIiAGBWAAAAAFBFqAgAqcnMzKyauam6QyNCd3d3zMzMqAgAALCrBweAUjIT2dmtEhIh3OzeEhIhAGB2EUFEALCLuwsA/v7v/u7uu7vLiHiH7e3u/v7vywsAANDtBweAYVEV/v7/ISES////ISESAGB2EWF2ANDdzAwA////////u7vLupq5////////zAwAANDtBwdwcFAF////EiIi////EiIiAGBmAHB3ANDt3Q0A////////u7u7u6vK////////vAwAANDtAAAAcGAG////ARER////ARERAAAAAHB3ANDtvQ0A////////AAAAu6vK////////////////////y7vL////////xtZtt6eK////AAAAp6d6xcVsYAAAAGAGCAigAAAAsLALMEAEdnZndnZn/f3vAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wtARwfQ3Q3QAAAAAAAAAAAA/d1XWJj+////MxMxQxNBQxNBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AxwcgKwvQAAAAAAAAAAAA///u6ZlHTd3/QyRCNCIyMiMy",officeb:"YGAGYGAGAAAAAAAAYFAFYGAGgSESALBLCAiAAAAA9/dvVEQ0kAAAAIA4CAiAAAAA8PAPYGAGkAAAAJAJCAiAAAAA8PAPYGAGgwMAIIAICAiAAAAA8PAPYGAGtAQAMnIHCAiAAAAA8/MvM0M0AAAAAAAAIhIxAAAAp8c8gnJXAAAAAAAAMyNCAAAAsMAMkZEJAAAAAAAAJDRDAAAAsMAMkJAZAAAAAAAABCQyAAAAtMSMdYUYAAAAAAAAIxNBMyMy2+vemIh4AAAAAAAANCRCMyMy3OzeqamaAAAAAAAQJDRDMyMy3OzeuamaAAAAAAAABBRBMyMy3Ozeh6eaAAAAAAAAFARAVCRC7f3/qnp3AAAAAAAAFRVhVERU7v7/qqqqAAAAAAAAFgZgZTVT7v7/qqqqAAAAAAAABQVQVDQz7v7/eJipAAAAAAAAAwNAMhIx7v7/iWl2AAAAAAAABARQNDRD7v7/moqoAAAAAAAABQVARCRC7v7/iZmpAAAAAAAABARAMyMi7v7/Z4eYAAAAAAAAAAAAMiIy7v7/VzdTAAAAAAAAAAAANDRD7v7/R1d1AAAAAAAAAAAARCRC7v7/V0d0AAAAAAAAAAAAMyMi7v7/NUV0ysqsZWVWIXF3AAAAAHBXdgYA7e3eh3dnIXF3M1NFAJCJiAgA////eHh3AHB3M3N3AJCZiAgA////Z1d1AGBmIXF3AKCqmQkA////NTVTAAAAIXF3AICYeQkA////////////vLzL////////19eN2Phv9vZv9tZ9////////AAAAAAAAkAAAAIAISkqkAAAAsLALcGAGdnZndnZn/f3/AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//f/t/v7N3f2dydmd3/3PnNy///+/u/u/7M7c/e2s2/2LuNhbtbtVtbUFx7x3l8c3lZl1x5dFQASAqEhQAAAAUAAAAAAAAAAwAQARMQFBFAGESBiki1jbrY37BQCFWAi1BzBXBQW3FUF1NxeVjKh8R4fMlpZpQnJXve3+AAAAlpZpZBQB",factorya:"4OAO4OAOuoq4AAAA4OAO4OAO57eb9fVv////eFh1/v7////v2LiLh5eJZrb7iGiG/v7////v////iYmoZtb9h5e5/v7////v8fEP8PAP8PAP8PAP8OAO4PAP8PAf//////////////RFRFRFRFVFRVRF4rIbsaEKoPAP8PAP8PAf8fE/8+Mu//////////////VVVVVVVVVVVVVVYDADAHAHCQmQAAAAwMAMcFAFdgYAEnJ3CAiAERER29u9RWV2dnZndnZn7u7uAAAAdnZndnZnsLALsLALsJAJkEAEQBABEFAFUKAKoLAL3s7c3MwMCMi8vMzcAAAAAAAAAAAAAAAAtrYLsGAGYCACIGAGYBABEHAHcKAKoLBr3Ly7ubmbmrq7vb3bAAAAAAAAAAAAAAAA",factoryb:"AOAO4OAO7+8OAAAA0AAA4OAO////Z2cm8PDv/u7u7+7+Du8O8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP////////////////AAAAAAAAAAAAAAAA///////////////v/v7v/v7/////////mgqgqAigqgqQmgqQmQmQmQiQeAdwlwmQwMAMwJAJkGAGYCACIAAAAEAEQMAMwMAMwMAMwMAM/+/u7u6+uenOzu7+/+/+AAAAAAAAAAAAAAAAAAAAwMAMwLALsGAGYCACIAAAACACIGAGYIAIgMAMwMAM/+/e3e2+uem+vu7u7+/+AAAAAAAAAAAAAAAAAAAAMwMAAGA2BwdgEiIikKCaRFRVUAAAADADCAiAAAAAMHAHUFAFdnZndnZn7v7/AAAAdnZndnZnlGQ2EIBIDb3rAAAAtbVbIBAB",eco:"QEAEQEAEAAAAAAAAQCACQEAE/v7v/v7v////iGiG/t6d/v7vyIgIkPD/////YkIk////QFAF//8PcKB6////Q3MX////UEAEIAAAAHBXBwdQAAAA2ppZVVVlAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AwwNASwvQAAAAAAAAAAAA///u4rJMTv7/VSVSRSNCQyVCdnZndnZn7u7uAAAAdnZndnZnIiIi5eVeZgYAAAAAxUUEUcFc",farm:"dnZndnZn/+/+AAAAdnZndnZnEVFFlZVZ/+/OAAAAclIVlZVZEBABlZVZ/7+7AAAAgmI2YYFIUjIjlZVZ/s7cAAAAgnI3UIBIUUEUlZVZ3e3+AAAAgnI3UYFIU1MVlZVZzv7/AAAAdHRnYXFH3+3PnNzf/+//3////u/e/f3O7O68y+uMzeydicmd/f/N3PyNydxplsY5k5kzg5MDtouGyLgm283L/NxrIAJghiYwAAAAMAAAAAAAAAAgAgBCJARiIgJyZyeCaTbJjGzZAwBjNgaTBiA2AwOGS2SLKEjLfYfNbHz93+2/a9vf/+//3//v/u/+7//O7e69y+t93e1tdtZt/e/N3PyNudtpZrY5YWYRcWEBtXuFyLgl+s/K7PxqIAJghiYwAAAAMAAAAAAAAAAgAgBSJQViIgJyZyeCaTbJjGzZAQBhNgZhBSAVAQF1WmWKKFjKfYfNbHztz+y/a8vf/+//3////u/u/v7e7O682+t8zOx8d8ds/f/N3PyNudtpZrY5cmcScXECtXuF2LgV6t7K/OxqIAJghiYwAAAAMAAAAAAAAAAQAgBCFARiIgJyZyeCaTbJjGzZAgBiNgZiBRAVAQF1SmSKGEjafYfNbHz93/2/a9vf////3//v///v7v7f/f+92/t93f19d9dt/e/N3PyNudtpZrY5cmcScXECtXuF2LgV6t7K7OyKMANghjYwAAAAMAAAAAAAAAAQAwBDFASDMwODiDiDaTbJjGzZAgBiNgZiBRAVAQF1SoSKGEjajYjNjIztNjZjMTEjAAAAAAAAJTVjNjZj////VVVV/////d3d393tzd7NcwMAAFA1BwdwAAAAg6M6ABABd7e7u+ve7f3f/f3f/f3P/Pzf/f3f/d3d3a26q1tFeHinq3u3u3u3u3uXmHh3MiQyNCMyMyMyMyUyRSJCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3NzN3NzNu8vMRDRD3NzN3NzNAACw6wsAAAAAAAAAAAAAAAAAAACwCwvgAADg7g7gAACwCwvQvgve7b2+6+676+uLvOvcDb28CwALAADbqIrI3Ky4goiSuYmCKIKYiSm4i4jLvIzbuova3b3azry+28sOm4nbvZ3rnLm8i5vsy9zbvc0L0N0A0NAA///////////////////////////////////////////////v//+/+/uf+v+q+vp6+v/q/v6q///////vl2m365uXcmeCmHhyKGJ4dyeoiWipqorpmWnp7p7pv5v/77//ini6m4v6eqeqenr6r+rvrq7/7+7/7+//",hotel:"YGAGYGAGAAAAAAAAYGAGYGAGZGQ2AJB5KEh0IhIhycmMiGhmdTUzAHBnR0d0EiIiycmMmIh4dBQRIoJYRzeDIyMyyMiMqKiKdgYAQlJFNydyIiIiyMiMdpaJVWVWAJCZKEh0U1M17e3OmWlmhzczAJCJR0d0RERU/f3fqpqZdwcAIoJ4RzeDRERE/f3fqrqriAgAVGRWNydyREQ0/e3edqaaZlZVAJCZKEh0YWE2///vqnp3iDgzAJCZR0d0Q0NE/v7vu6uqdwcAIoKIRzeDVERE/v7vu7u7iAgAVWVmNydyRFQl////d6eqdlZVAJCZKEh0YmI2////qnp3mDgzAJCZR0d0ZFRF////u6uqiAgAMoKIRzeDZGRG////u7u7iAgAVWVmNydyVHQn////d6eqd1dVAJCZGSmCcnJH////mmp2mTkzAJCZKCiSZGRW////q5upiAgAI5OJKSmSdHRH////q7u7iAgAVXVnGAiAZHQn////d6eqiEhEAJCZCQmQcnJH////iWlmmSkiAICICQmQZGRW////moqYmQkAIpKZCQmQdHRH////iZmpiAgARXV3CQmAZHQn////ZoaYhxcxAJCZBwdgcnJH////Z0dUiQkgAHCHBgZgZGRW////aGh2iQkAEYGYBgZgdHRH////aGiGiAgAM2N2BgZgZHQn////NlZ1////////////zLzL////////2NiN2NiN////AAAAyNiNyNiNdwcAAHBXTU3UIiIizMzMVVVVwAAAAAAAABABEAAAAAAAAMAMAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAABABEAAAAMAMAAAAAAAAAAAAAAAAAAAAAAAAMCACQEAEAAAAAAAAQEAEUFAFdnZndnZn/v7fAAAAdnZndnZnAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wtASAjQ3Q3QAAAAAAAAAAAA/e16ebn+////NCMyUyRSVCRSAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AyAgwOwvQAAAAAAAAAAAA///u6al7fu7/VCVSZSNiQyRCdEQkNHRXXl71AAAAl5d5IBAB",lab:"QEAEQEAEAAAAAAAAMEAEQEAE7u7u7u7u////h2d27u7u7u7u///PDPz////////////////////v/v4P///vDv4P/P/c/f0MwPwAAMAQ4A4AAOAQ4A4A8OAA/v/e/f0OMiMSATESISIRESEREiESERECIyIDACADMyMDADADEBHQDR3wEBEAEBAAEAEAEBAADgAOAAD+DADcDQ38wMAMwNAN////MzMj4OAOsLALdgYAAHBXBwdgAQEQydm9NDRD4LALsAAAAIAIgOAOAAAAAAAAEiISIiIii3vKzr7s7b3b25uIh2eG////////////////////gAAAAHAHCAiAAAAAwMAMUFAFdnZndnZn7f3/AAAAdnZndnZntbVbEFA1cMCsAAAAAJBJtaVatbVLU1M1EFCVAAAAAJBJACACtaVKMTETEFCFAAAAAJBJADAjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3////////v/f/N7Pyd3/2/m9u///+/u/u//u/e/f2+2/2LuNhbtbtVtbUFtrtmlrY2xZyV6clVQASAuEhQAAAAUAAAAAAAAAAwAwAjMgJTNAOUWTm0i1jbvY37BQCFWAi1BjBWBQW2JVJlNiaVnrmeWZnu",coal:"4CAC8PAP7w/wAAAA8PAPAMAM8PAP8PAP8PAP8PAP8PAP8OAO4NAN0NAN0OAO4PAP////////////////////AAAAAAAAAAAAAAAAAAAA8PAP8PAP8PAP8PAP8PAP8PAP8PAP//////////////AAAAAAAAAAAAAA////////////////////////////mQmgqQmQmAiAiQiAmAqQmgmQmQiQP4PPDDz//Y/9///92Y3Z/d1pkIkgYpIAA4ATAQED///f/f2fyfw5A8MJEAEAABAAIAIQYSEA2m3q/t6aAAAwkwMAAAAAAAAAAAAAAAAAAAAgAgKQAACQmQmQOQPZnT35AAAwAwMAAAAAAAAAKpIaASFqn5nvnp7/DCDMfAzswCzg7s4AAyBzBwcTNSNVFTU1UCUgMlJw4A7A7OwAyOwocsIIIHIAMCAAUDUQEVEAcBcAAHAAAAAQAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAHIDBzoAAAgAgJwAAAAAAAwAAAQAQEQAAAAAAAAdnZndnZn7f3/AAAAdnZndnZnhwcAAJCJCAiAVEQ07e3eVVVl",gas:"ANAN4OAO7///AAAA0HAH4OAO////z////////////v/+///u7P6s6uo8z/yfOcnP///////P/P+cyflslskGMJAGozqj6qpD/u/+///OcAeQyXlgAAAAYAAAAAAAAABABwCXSQnHdwfHzHzHnGn8z5/8BgCWaQnGA0ADAAAznsmuSpruz8z/z8//AAAAAAAAACACIAAAAAAAAAAAAAAAAAAAACACIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACACIAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAACACAAAAAAAAAAAAAAAA8OAO4PAP8PAP8PAP8PAP8PAP8PAP//////////////AAAAAAAAAAAAAA4OAO4PAP8PAP8PAP8KAKoMAMwOAO//////////////AAAAAAAAAAAAAAkNAd0YEYgREBEAAAAAAAAJAJd2d2dmZWVWV2AAAAAAAAAAAAMgIAAIBoCAiAISES3My8IjIzdnZndnZn3+/uAAAAdnZndnZnkJAJkJAJ7v7/AAAAYIAIlpZp",solar:"qop4u9vd////YkIU7s7McHAHmYl4utrd////YUEU7s7Md3d3AAAAAMAMwAAAAAAADu7+/u4OAAAAAAAA3b27hqaa////UmIWzOzucHAH3b2reKi6////QWEWzOzud3d3AAAAAMAMwAAAAAAADu7+/u4OAAAAAAAAu3tXu9vd37/7goIo////UFAFqlplutrdz7/7gYEY////RFRFAAAAALALsAAAAAAADu7+/u4OAAAAAAAA3b27dqaqv8/8goIo////YEAE3b2rd7e7r8/8gYEY////ZUU0AAAAALALsAAAAAAADu7+/u4OAAAAAAAAdnZndnZn/v7vAAAAdnZndnZn",solarf:"dnZndnZnvq76AAAAdnZndnZnqopou9vd////clIV7t7NcHAHmXl3utrd////cVEV7s7MZmZmAAAAAMAMwAAAAAAADu7+/u4OAAAAAAAAqopohrab////YlIV3NzNcHAHmXl3d6e6////UVEVzMzMZmZmAAAAAMAMwAAAAAAADu7+/u4OAAAAAAAAqopohrab////YlIV3NzNcHAHmXl3d6e6////UVEVzMzMZmZmAAAAAMAMwAAAAAAADu7+/u4OAAAAAAAA3b27hrab////YmIW3OzucHAH3b2rd6e6////UWEWzOzud2dmAAAAAMAMwAAAAAAADu7+/u4OAAAAAAAAqnpnu9vd79/9clIV7t7NUGAGmWlmutrd38/8cVEV7s7MVFRVAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpndqaa39/9YlIV3NzNUEAEmWlmd6e6v8/8UVEVzMzMVEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpndqaa39/9YlIV3NzNUEAEmWlmd6e6v8/8UVEVzMzMVEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAA3b27dqaa3+/+YmIW3OzuYEAE3b2rd6e6v9/9UWEWzOzuZUVEAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpnu9vd79/9clIV7t7NUGAGmWlmutrd38/8cVEV7s7MVFRVAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpndqaa39/9YlIV3NzNUEAEmWlmd6e6v8/8UVEVzMzMVEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpndqaa39/9YlIV3NzNUEAEmWlmd6e6v8/8UVEVzMzMVEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAA3b27dqaa3+/+YmIW3OzuYEAE3b2rd6e6v9/9UWEWzOzuZUVEAAAAALALsAAAAAAADu7+/u4OAAAAAAAAu4tou9vd79/9goIo////UGAGqmpmutrd38/8gYEY////VFRVAAAAALALsAAAAAAADu7+/u4OAAAAAAAAu4todrar39/9goIo////UEAEqmpmd7e7v8/8gYEY////VEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAAu4todrar39/9goIY////UEAEqmpmd7e7v8/8gYEY////VEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAA3b27drar3+/+gYEY////YEAE3b2rd7e7v9/9gYEY////ZUVEAAAAALALsAAAAAAADu7+/u4OAAAAAAAAwMAMYKAKH9/9AAAAwMAMkBABlpZplpZp////AAAAkZEplpZp",wind:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////7+/+////////dnZndnZn////AAAAdnZndnZn",hydro:"4OAO4OAOZmZmAAAAUGAGUGAG7e3e7e3e////Z1d13c287e3eMhIBAGA2BwdQAAAAppZZAAAAMgIAAFA1BgZgAAAAlIRIAAAAZAQAAFA1BQVgAAAAhJRJAAAAMEAEABAB7+/uAAAAMDADMCAC////VjZT7v7/qYloao3t3d7dVtbN3Pz//////+/u7r67uzszMwMAAAAAABABEFBlrQ3AywvQ2wtwcAAABweghxmBqRqhehVxBRABMBcxsLALwNAN////AAAA4NANsLALsLAL0NAN////AAAAwMAM0OAOpLRbxsZc////AAAAcHAH18d8dpZ5uamKy8u8MjIjAAAA7NzNSGiWi2umU1M1eXmXAwMw3NzdCgrADAzAAAAA////BgZgDAzAUCACcHAH75/pAAAAcHAHAEAEdnZndnZn3+/+AAAAdnZndnZn",bio:"///frf3v////7//////////////f/f2v//+vqvqv/v/O7PwO1+03o9MHoKoAoKAA1a2l+toF/f/N/PxdAAAgAgIAAAAAAAAAAAAAAAAAAABQBQVQAABAVAQAJwLHDCznAAAwAwOgBQAFAAClXVWtClr9TgTOXEz+cAAAAAAAAFAFUFAFUGAGYJAJkKAKoKAKoKAKoKAKoKAKoKAKoKAKoHAHxgYADAygrAywvAygqwvAywuwugrAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7+7fje3//+///////+/////P/O+cyflczux+V8eO///f/f2f2f1JhNQJcIcAUHAAkFlQxZUA/M/8//+cAABAlAQAAAAAAAAAAAAAAAAAAAAgAgKQAACQmQmQSQTZnU35AABABASAAAAAAABQLJJcBSXMn5n/n5//kJAJkJAJkJAJkJAJkIAIgHAHcFAFUDADMDADMGAGYHAHcJAJkJAJkJAJzAzAzAywvAygqwuAiwvAywuwugrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAl+fe7d2N2GgWYQEAAAAAAJB5iYmoqYmIiIiIMzEzETITMjMzwMAMoJAJ////AAAAkLALwMAMZgYAAFAVCwuwAAAApZV5AAAA8PAP8NAN0OAO4PAP8PAP8PAPAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////////////////////////////////v/v7v/v/u/v6+/f/t/v69/v/+///u263r/t7rsavB7LyxGqGquhq6rKrMvKzszazt7s797+7//+//zrzu7s7+rbrtvq79zuzuvs7+7/7/7+//dnZndnZn////AAAAdnZndnZn",dump:"3/3PLNz////////////////f/f+t2voN3f0NANAt/f/d/f0tyPwIIMAIACAAAAAAoAoA0KAA+t/a/f0aAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAEAAgCADYLQ34AAAAAAAgAAAAAAAAChAKAADaDSDdHQ39sMAMwLAb////EhIhoKAKwLALAnIXwMAM////AQEQgAAQwNANoMCcyZkJ/v7fERExEiIi7e3eAXEXkAAA8PAPAAAAEiIioLALdnZndnZnzc3cAAAAdnZndnZnoJAJsLAL////AAAAsLALsLALsLALoKAK////AAAAsLALsLALsLALsLAL////AAAAoJAJsLAL",recycle:"AAAAAAAAAAAAAAAAAAAAAAAA/v7v/v7v////iGiG7v7f/v7vZAQAAGBWBQVQAAAA1dVdMzNDoGAGwMAMAAAAAAAAwMAMMHAHqnpnzMzM79/tMiISzMzMM3N3kIAIcJAJAAAAAAAAwMAMMCACqpqJd6eazs78ISESzMzMMzMjwMAMcJAJAAAAAAAAwMAMgDADzMzMd6ea3+/+ISEyzMzMiDgzdnZndnZn7+/+AAAAdnZndnZn",burn:"4AAA8PAP/2/2AAAA8PAP0PAP4OAOcIAIK9v9AAAA4OAOkCAC8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP////////////////AAAAAAAAAAAAAAAA/////////////////////+/u7u7u7v7/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////AAAAAAAAAAAAAAAAiAmAqQmgiQiAiAiA////////////////////////////////mgqQmAiQmAiQmQmQiQmAqQmgiQmAmQmQc1MliIiImYmYVlZV7e3eZnZ3YAAAEHAHGQmgAAAAwMAMgIAIdnZndnZn7f3vAAAAdnZndnZnlGQmtrZrzq7aAAAAtrZrAFA1",water:"oIAIgHAHcDADMCACIGAGYKAKoLALsLALsLALsLALsLALsKAKoJAJkKAK///v6/u/vf3/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAppZ5l4dohkYkQiISIXFHdKR6p7d7t7d7t7d7t7d7t7d7t6dqppZplqZq///v7f3Pzf3/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAsLALsLALsLBrtrZrtqYKoEAEQBABEEAEQHAHcJAJkJAJkKAKoKAKoLAL///////////f2vrf3v7/////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAt7d7t7d7t7d7t7d7t5dZlVU1UyMCIEA0Q4N4h5d5l5d5l6dqpqZ6p7d7///////////f3Pzf3///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAMDADICACAAAAAAAAIDADMDAD7e3e3Nzd////RlZl3NzN7e3edgYAAGBGBwdgAAAAp7d7ARERgAAAAAAAAAAgAgIAAAAAAIAIAAAAAAAAAAAAAAAAAAAAAAAAdnZndnZn/e3+AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3////////////////v///f7f3P///PzPzP/v/e/f2+3P2MyNhcx8xnxsYX2M2469tI/e/d/f2tYQaBuGhREAEQUREQAAAQEQFABAB0RwekRgS2q0u2jFjcvY38FxGHWBjHGEFoFhbIfae9S3vtvrverb3+",wetland:"dnZndnZn////AAAAdnZndnZnVFQFUFAFUGBWZVVVVVVFVHRXdWVGZHRXdXVXdXVXdVVFVFRF/w/w/g7w/w/w/w/w/w/g7g7wAAAAAAAAAAAAAAAAAAAAAAAAdXVXdXVXdXVXdVVFVGRWZWUGYGAGYGBmZmZWZXVX/w/w/w/w/w/w/w/w/w/wAAAAAAAAAAAAAAAAAAAAdQVweAhwAAAAAAAA7Mysyure7e3e7e3e7e3O//////////ZRZhVhZRVhAAAAAAAAAAAAAAAA/u7e7e3e7e3O7Pzf/f3v//////////hyiCiCiCeCAfEOAOANAAAAAAAA/f3//////+/u7u7e7f3f//////////qqqqmqqaqqZweAiAhgAAAAAAAA7NzN3Oze7d3d3d3d3e3O//////////ZCViRSVCRSAAAAAAAAAAAAAAAA/v7v/v7f/e3e7f3f/f3v//////////hxiBiBiBeBMOAOAOA/AAAAAAAA///////v/v7f/e3e7f3///////////qqqqqqqqqqhweAiAiAAAAAAAAA7e3e7e3e7e3e7e3e7e3e//////////ZSZiViZSViAAAAAAAAAAAAAAAA/e3e7f3f/f3f/f3f/f3f//////////hyiCiCiCeC3/2/i9vv////7//////////f/v++2/uO7f59h+eN/f/N7PyNuOsogrIIcIcAgHAAsoty17cC/N/c/f2MAAAwgwMAAAAAAAAAAAAAAAAAAAAwAwOAAACAiAiAOAPIjDzoAAAgAgKAAgACAACCPIN8BzfcjYjdjY397/7vbu7//////////////////v/O/Px+7v5uduZu//////+P5/4HYOAHYGYAcGAAwHyA+MgA/v/u/v6OAAAAgAAAAAAAAAAAAAAAAAAAAAAAAACAAABwhweABwD3jw/3AAAAAABgAAAAAABwDoCOCAj+f4fvjn7////vjv7v////7////////////v/+//+O7/5/h+eP/f+96/td5u4GgOAGcIcAgHAA8I9g9vYA/v/u/v5uAAAAUAAAAAAAAAAAAAAAAAAAAAAAAABgAABwZwdQBgC2WwvmAAAAAACAAAAAAACADmBuBgb+fVftbn79",parka:"dnZndnZn////AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzAzQ3Q3Q3Q3AIRIhIhIhIhEh///v7///////hyiCmCiSiCeCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7/7/z+///////////////////v/+///O7v6+y+vO///////f/f+tyvqNt8t3x7cn+s/a/f2K///////fgzij2oqDMDMwgzMgAzAzIwODODOoijrYiDjY3Y3YrYr936/9NyOnijrHOoN6JzfKr9rfja3/393/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///vzv7////////////////v///f7f3P///PzPzP///v/v7P7P6cyel8x8x3x8cX2M2469tY/e/9///NcheSyXlyIBIgciIQARAhEgJRFhGGWBjGZxbHzGzHnHnszp78JxKXeSnHKFJ4FyfIjci9W4vtz8z/z8//hoZohoZohoZohnZXdWVWZWVWZRUxEyMyI2NmZmZmZnZndoZo/////////v7v7v7/////////AAAAAAAAAAAAAAAAAAAAAAAAhHRXdnZX7u7uAAAAhpZZdXVXvNuMeLiszdzdrc3d3t3u3t7O6967y+t7u9trdrZ72d2ZqdlZh6hHdIQHYHYAcGAAtXuFyLgF68672+t7AAAgUgIAAAAAAAAAAAAAAAAAAABQBQVwAABgdgZQJwKXWSmnAABABARwBQAFAAB1W3WLCFjLaVa5e2vZv8u/e7vP/s/+z//u7c7d7e2d2s2amdlaq8p7V6d7/O+8y/uMt8s3c7MHcHcAUHAAlFlklpYE2Z3J7Nx5AABQhQUAAAAAAAAAAAAAAAAAAABABARwAACAeAiAVwW3i1vHAAAwAwNwBAAEAABUSXRpBkaZjIjMfIzszvy+i8u+7v7uvu7e7f7d3e293P2sutqMzPyMiMiM696buel7t7tHhLQHgIgAgIAApYpltqYF2b2529tpAABAdAQAAAAAAAAAAAAAAAAAAAAwAwNgAABwZwdwRwSXeUm3AABABASABQAFAACFOWNpBja5e3e7a3vb",parkb:"dnZndnZn3u7uAAAAdnZndnZnh4d4h4d47+/uAAAAYmI2cmI2cmI2cmI27u7+AAAAh4d4h4d4sKAKoKAKoKAKoKAKoKAKoLALsKAKoLALsLALsKAKoKAKoLAL/w/g7g7g7Q3Q3w/w/w/g7w/wAAAAAAAAAAAAAAAAAAAAAAAAkIAIgJAJkIAIgHAHcIAIgIAIgHAHcIAIgIAIgIAIgIAIgJAJ7w/g7g7w/g7g7g7w/w/w/g7gAAAAAAAAAAAAAAAAAAAAAAAAsMAMwLALsLALsLALsLALsLAL////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///v3v7////////////////////////f///f3f3f/v/u/v7O7P6s2up82N2I2Ngo+t/a/f2K/v/u/v7OcyeTyXlzMCMwczMgAyAzIwODNyOnijrHdyfHzHzHnHnszp78OCOoejrYOoOKKDjarsreja3+zszuzs7+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7/7vzu7////////////////////////P/v/OzPzO///v/v7P7P6cyel8x8x3x8cn+s/a/f2K///////fgyiTyYlzMCMwczMgAyAzIwODOCOoijrYiCjY3Y3InHnszp78NyOXeTnHOoN6JzfKr9rfja3/383/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3Q3Q3QEAEQEQEQEQAQ///v7v7/////ZjZjZjdjdzZzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3AzQ3QEAEQEQEQAQAA/////v7//v7/dydyZyZiZidil5dpYmJG7+/OAAAAZkZEhXU3",play:"dnZndnZn///vAAAAdnZndnZncHAHgIAI/+/+AAAAgIAIYIAIAAAAkLALAAAAAAAAAAAAAAAA0NANAAAAAAAAAAAAAAAAAAAA3d3dyrq7////VWVm3MzM3d3dqsrMmJiZ7u7eFBRRREQ079/dQEAE4OAOAAAAAAAAQEAE4OAOQEAE4OAOAAAAAAAA0MAMUEAE0NANQEAEAAAAAAAAQEAE4OAOwMAMQEAEAAAAAAAAwMAMQEAEzNzd7u7u////d2d27d3N7u7ud3d3iJiZiamaAAAAmIiImZmZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q2wvAzAzQAAAAAAAAAAAA/////v7v7///ZiZiViZSZiZiwLALsKAKoKAKoLALsMAMwMAMAAAAAAAAAAAAAAAAAAAAAAAA///fvf3////////////v/v7v///f7f2v//+/q/u//v/e/f2+2/2LuNh7t7t3p7c32K2469to7e7d/e2tcxeDuHhzMBMwczMwAxAzMwNjNxN3Zzendxe3q3u3i3jbvY37NzOHeDi3OGN4Nzeofae9a3vtvrverb3+x6dapaVapZV5l6c6o7NbtcV8AAAAAAAAAAAAAAAAAAAAAAAA7/7fve3////v/v7////v/v7v/f/N7Pyt3v2+q9u+7f7N/Oyt2/2LuNh7t7t3p7cXx6yn6spH6+7L/OyLchdyp3dyIBIwcyMQAhAyEwNCJhJ2RyeGZxanimqne3fLrHz7NxOHeDi3N0N3Fzene4erSnrrrarNjKz9",bigpark:"dnZndnZn3u7uAAAAdnZndnZndmYGYGAGYGAGYGBmZkZURUVURWVmZmZWZXVndlZVVWVWZXVndmZGZDQzM1NFVHRn7w/w/w/g6wtgaQng7w/Q3g7g7Q3Q2wvgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAZjYjMmJmZmZmZmZWZWVmZjYDMEAEQGAGYGAGYFAFUHBndmZm6fnv7////v7v7//////////vAAAAAAAAAAAAAAAAAAAAAAAAdmZmd3dn/+/uAAAAiJiJiJiJh4d4h4d47t7dAAAAYlI1YlI1UEAEAFAFHU3EAAAAgIAIMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBABECACIDADMEAEQBABAAAAAAAAAAAAAAAAAAAAEwNQBTUTMSECICACIBAxAAAAAAAAAAAAAAAAAAAAIDADMDADMDATMSFSJSUCAAAAAAAAAAAAAAAAAAAAIDADMDADMCACICACICACAAAAAAAAAAAAAAAAAAAAQCAyIyNCJDRjNjZDNEQEAAAAAAAAAAAAAAAAAAAAMiIyIyMyIzNTNTUjMjIjAAAAAAAAAAAAAAAAAAAA1eXu6/v//Pzv6+vfJCQiRCVCRSRCVCRSAAAAAAAAAAAAAAAAAAAAABABABABABAAAAAAAAAA///v3v7////////v////7//////////f///f3f3f++/7//+r7P6s2up82d2Z2dk5+9/b/f2L/v++6/uuVCWkqlp0QCRAdEQwBCBENASERSSlikqlVSVVpVWlrHr8r6/8STSpekrZS4SbOUnbrqreja3+W6W7q1vrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1wegrQ2gpwfQIRIhIhIhIhEh+/vOz//Py/v/dSdydydyZyViAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAywugrg5wewvAIhIhIhIhIhIh/v7f3/+/vPz/mDiTiDiDeDhzAAAAAAAAAAAAAAAAAAAAERERERERERAAAAAAAAAAz+zfnc3v/+//7////+///////u/+///O7O6MyOic/v/e7f2u2+2bmdlrhZhlxoY1+8/b/f2L///////fczeDqHhjMDNAZDQwBDBENASESDSoikrYhzi324uni2jbrY3rRTSVaUmVS4RrNkbLr9rfja3/vqv+37/+AAAAAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAArQ3Q3Q3Q1gagEAEQEQEQEQAQ7v7////v7f3vZydidydyZydiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AywvQ3Q3QIRIhIhIhIhEh/////v7/////iDeDhziDiDiDAAAAAAAAAAAAAAAAAAAAABABABABABAAAAAAAAAA////3//v//+/6/vv////7//////////f///f3f3fu+t757dL+++72/t72d2Z2dk5+9/b/f2L////7//fMzMjQjJzMDNAdDQwBDBENASESDSoikrYgzjD3IxDK3J7RyfrSTS5e0vZS4SbOUnbr9rfja3/y0z738/rAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA/g7Q3AwgLw/wMxMxMxMxQxNB/////v7f3///qimieSZyhiqCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AzAzQ3Q3Q3QEAEQEQEQEQAQ/v7v7///////ZzZjZjdjdzdzAAAAAAAAAAAAAAAAAAAAABABABAREBAAAAAAAAAA///vzv7////////////////f///v3v6///+/u/vP///////f7f6tyuqNuMuIuLgo6b6p2upp/t/+///elDm025uEQDRAhEQgBDBEJARkSTSZaUnZmTnZ3Z3ZvYv937/9SCSoikrISWSJKEi5ntmuapre393/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvQ3g6wvAzQ2wMhMxIxMhMxIx7////f3v7//viCiCiCiCiCiCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvg7w+gowPAywMhMxMxIxMhIx3////v7v7v7fmSiSiCeChymCAAAAAAAAAAAAAAAAAAAAABAREREREBAAAAAAAAAA7+7/z+///+///////+/////v++/b7f1rvuuOaLjO/v/+//++/f+tyvqNh8gnYoI32G2469t4/e/d/f2NdCekunqEQCRAhEQwAyAzMwNzNyNndjaHdyeXiXm3rYr9v6/9RzSnikrHOHMoMjJobYa9e2vtnrnejZ3+AAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1ASwuwvQ3Q3QIRIhIhIhIhEh+PjPzv7/////VzZTdjdzdzdzYDADMFAFUEAEQGAGYCACIGAGAAAAAAAAAAAAAAAAAAAAAAAAAQBBFAQxEAEQMREAAAAQAQFABABkRgZkQARQZUUQEgFCNBQyRjRGFERGURVhZlYBZmY2Q2M2FEE0AxNkMxNDNDRDMBMwQzMAAhAyAwMyIhJCNCRiIxIzYyMzRkRGNEQ2MQNBRDQRNjNmBjZmRGQ0M0NEMjMyYzMCgIAIgIAIgHAHcKAKoIAIgIAIAAAAAAAAAAAAAAAAAAAAAAAAzcydmcm93s3evd3O6s7KzOyarMqcmamczMycmcmc2827u9uLmLlolpZYlplmlpYmlZmFmJhVyZzJzMyZYhZihmZSIBIgUiIgAhAiIgJSJhJmViaWZhaWmWmGaFa4i2u4JiJmViaWJVJlJiaVaZaJWGiZm4nLnJzLAAAAAAAADwAPAAAP8A8AAPAAAAAAAAAgAAAAIAAAAADADAxwCAAoAgIIAAAAIAAAAyAzAwMDAAAAAAAAAAAwcwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAQFwOAPIfDwIAAAgAgIAAwADAAAjAAAwAwMAEHEAABAAAAAAAAAADgAOAAAO4A4AAOAAAACwCwtwAAAQcQEAAAAAAAAgAwADAAADEAEAcBAAs3uDCLgDAAAAAAAAAAAwIwMAAAAAAAAAAAAAAAAAAAAQAQEAAAAAAAAgMwMDIDADAAAAAAAAAwADAABzEAGACBgAACAAAAAA",garden:"dnZndnZn3d3tAAAAdnZndnZnsLALsMAMuam6AAAA4NAN0MAM7f3//////////////////////////////+/u7s7czAzAywsAAAAACwuwuwuwywvAuwCwAAAAsAyw3AvQ7/7/z+//8P/w///wD/D//w///v/+///O7v4eweHO/v/+///O///fzf2vE8EzwxMz/c/9//+9///v/v7PMTPRzT2hETERoRExETERMRGxEzHTvR3DMzMTwTHD363/z9//EzHTrR3DHbE9MxPN383/v9//HsHuzh7+////3//////v/v6v///frf3v///v7v7f///v3v7f4K4A8OAA8P+w2/sQ69672+uL7N4M4OAc0O0AoNAAEzEDABATMzNjFjaDMzNjhjYTMjMCEDACITIhAiIBABAAAADwa4a7G2vbbBa8i2vcAAAAEADgIAIAACCgDbANAAD9373//9///r/+///+4L4A8OAAALAgAgIA///////vAPAAAAAQIgISASFCAAAA8AAQ///////vtou267sWY4YzE2NDNoM2QzMWa4a7G2vru4v777/rsBvw77/wMkMCEDACMBMQQTEAv+sPELD//+//7///YHAHsNANzMy8AAAA4PAP0NANYGAGcIAIubmbAAAA4OAO8PAPABABAAAAICACAAAAAAAAAAAAAAAAAAAAMDADAAAAAAAAAAAAAAAAAAAAICACAAAAAAAAAAAAcIAIcFAFqamqAAAA8OAO8PAPwMAMcGAGysq8AAAA4OAO4NANcIAIcGAGyrqrAAAAYGAGcIAI8PAP8PAP8PAP8PAP////////VVVVVVVVYCACMGAGj4/4AAAAcHAHAAAAcHAHcGAG7///AAAAYFAFYEAEUFAFYIAIv7/7AAAAgIAIEFAFztzOjMze7t7u3u7e697L3Oybu9ubmbmLvNucibmM7N7M3OyMydxphsZJlIk0g5MElIlklpYUyJyo2so4IAJghiZAAAAAQAAAAAAAAAAQAQAxEwMxEgFiNhaCaUbJjGzZBABkRgaEBBA0AwOEODNoFjaYbIasOmrcztyuasre7t7u3u7e6t662+uKq9qLiKhbvNt8V7ds7N7M3OyMqdppZqY5cmciUnIChFhUhYUUtoum2ro2IAJghiYwAAAAMAAAAAAAAAAQAQAhEgIxEgFiNhaCaTbJjGzZAgBiNgZiBBAkAgJUJjJWFSWGbIasOmrc3t2uatre7t7u3u7O6t6qyup6qtp6d6dardp9V6dt7M7M3OyMqdpZZaU5cmciUnICdFdUdXUUpnqWyak2IAJghiYwAAAAMAAAAAAAAAAQAQAhEgIxEgFiNhaCaTbJjGzZAgBSNQViBBAkAgJUJjJWFSV2bIacOWnM3t2uatre7t7u3u7O6d6pyup5m9l7d5drvdttZrZt7M7M3OycqdppZqY5YmYiYmICc2dDdHQDpnqWyalmMANgljYwAAAAMAAAAAAAAAAAAwAjAgJjMwODaDiTaTbJnGzZAgBiNgZiAwAjAgJjJmJGBCR2jJicaYnMgEAEQHAHr8/8AAAAgHAHYBABz9zPnMzf/d/t3v7d2d2529t5mdlZdZVpnNmMaJic7N7M3OyMydxplsY5hJg0Y4MEU2Uzc1MTtnu227tGIAJghiYwAAAAMAAAAAAAAAAQAQAhEgJBEgFiRhaCaTbJjGzZBABkNgaUAxAzAwNjJkI2EyN2bIa8S2vcztyuesre7d7t3u7d2d2529t5mdlpdpZZnNlsVpZ87N7M3OyMqdppdqY5YnYSUWECY1ZTdWUDtnum2rpGIAJghiYwAAAAMAAAAAAAAAAAAgAiAgJCIgJiRiaCaTbJjGzZAgBiNgZyAwATAQFTJkJWBSV2bIasSmrcz9yvesrf/9//3//f+t+62/uKqtpqhqZarNpsVqZ8/N/M3PyMqdpZdaU5YnYSUWECY1ZDhGQTt4un2rpHIAJghiYwAAAAMAAAAAAAAAAQAQAxEwNBEgFyRxeCaTbJjGzZAgBSNQVyAxATAQFTN0NHFDSHfIesSnrc392vetrf/t/+3//e69672+ubutuKmLhqrdptZqZ9/N/M3PyMqdppdqY5YnYSYWECg2hjloYjupu627t6MANghjYwAAAAMAAAAAAAAAAgAwAzIwNzMwODeDiDaTbJjGzZAgBiNgZyAyATAQFjOnNqJjaajIi8e4vcgIAIgFAF/v7/AAAAgJAJcHAHveuterq93+3vvt7//+/////f/O/M3PyMy+yLiMh77f7NvOyNqbpZdaVJg3gzg4MDxoyW2ck2+t/a/f1qIAJghiZAAAAAQAAAAAAAAAAwAgBiNgZiIgJyZyeCaUbJjGy5AwBTRQVzBjA2AwOGamaaOWnafYfdbX39zuy+W8ve7+7/3+///+/////f/O/M3PyMzOxshsZc/f/N3PyNudtpVrZJYVYhgmIBxoyW2ck2+t/a/f1qIAJghiZAAAAAQAAAAAAAAAAwAgBSNQViIgJyZyeCaUbJjGzZAQBhRgZRBjAmAgKGWmWaOVnafYfdbX393+2/a9vf/+//3////+/////f/e/N3PyN3e19h9dt/f/N3PyNuttqZrZKcmcignICxoyW2ck2+t/a/f1qIAJghiZAAAAAQAAAAAAAAAAwAgBiNgZiIgJyZyeCakbKjGzaAgBiRgZiBjAmAgKGamaaOWnafYfdbX393/2/a9vf////3//////////f/f/N3PyN3f19h9dt/f/N3PyduttqZrZKcmcignICxoyW2ck2/N/c/f2cQARglkZAAAAAQAAAAAAAAAAwBABkNgaURASUmUmUakbKnGzaAgBiRgZiBjAmAgKGbJacOWncnZndnZ39YIAIYIAI///vAAAAkIAIgIAI3/3PnNzf////3//////////f/f/N3Pyd3f2dmdmd/f/N3PyNytxqlsZKlJk0k5MExpyW2ck2+t/a/f1qIAJghiZAAAAAQAAAAAAAAAAwAgBiNgZiIgJyZyeCakbKjGzaBABkRgaUBjA2AwOWamaaOWnafYfdbX393/2/a9vf////3//v////7//f/f/N3PyN3f19h9dt/e/N3PyNuttqZrZKcmcignICxoyW2ck2+t/a7f1qIAJghiZAAAAAQAAAAAAAAAAwAgBSNQViIgJyZyeCakbKjGzaAgBiRgZiBjAmAgKGWmWaOVnafYfdbX3t3/2/a9vf///v3v7v////7//f/f/N3PyN3f19h9dt7O682+t8udtpZrZJcmcignICxoyW2ck2+t/K7PxqIAJgdiZAAAAAQAAAAAAAAAAwAgBiNgZiIgJyZydyaUa5e2vZAgBiRgZiBjAmAgKGamaaOWnafHfMbHzs3v2+a9vO7/7vzu7v////7//f/f/N3PyN3f19h9dt7O68y+uMuctpZrY5cmcignICxoyW2clG/N/M7PycMANQhTUwAAAAMAAAAAAAAABABABkRgaUQwSTmUmDWTW5i1vJAgBiNgZiBkAmAgKGbJacSWncnInMnJzsgIAIgHAHcGAGYEAEQEAEQFAFUHAHcGAGYHAHcIAI/////////v7/////////AAAAAAAAAAAAAAAAAAAAgIAIgIAIgHAHcGAWYVEVUWEGYJAJkIAIgIAIgIAI////////////////////AAAAAAAAAAAAAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAywvg7g7g7g7AIRIhIhIhIhEh7Pz////////vhziDmDmTiTeDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzg7g7g7Q2wvAMhMxMxMxMxIx7////////f3vmCmSmSmSiSiCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3Q3Q3QIQIgIgIgIgEg////////////eCdyhyiCiCiCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3AzQ3QIQIgIgIgIgEg////////////iDiDiDeDdzhzABABEBABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////3//////////v///v7v7f////3//f///f3f3f/e/t/v7N/f+t2vp92N2I2Ngo+t+62/t66d6p6up5YxaTyWlzMBMwczMgAhAyIwNyIxJjdiZzNhOGeDjGnXntzp79OCOoejrYOnOKKDjaaXa5e2vZjciteortAAAAAAAAABABEBABEAAAAAAAAAAAAAAAAAAAAAAA7+7vzu7//+///////e/9///d2u2q2tp6ruqOeKjO///////f7f6dyel9hshGdIQmpnrG3Kx2/9/////fgyij2opzMCMwczMgAyAjIgJzOCOoejrYiCjY3Y3YrXr936/9NiOWeTnGJnJGJCR2r9rPfKzf393/39//",foresta:"BARABARQBQVQBQVQBQVAAAAAAAAAAAAAAAAAAAAAyQng7g7g7g7AMxMxMxMxMxMx3e3////////fiBiBqBqhihiBAgJQBQVQBQVQBQUwAwMgAAAAAAAAAAAAAAAAAAAAnQ3Q3Q2gpweQIgIgIgIgIgIgvv7////f2uq+hyiCiCeCZydiBQUwAxNBFBRBFARQBQVQAAAAAQEQEAAAAAAAAAAA+wuwuwvQ3w/wRBNBQxRBRBRB///v7f3/////iiiCiCmCmSqSBQVQBQVABAQQAQEwAwNQAAAAAAAAAAAAAAAAAAAA3Q3AyAiAiwvQEAEQEQEQEQAQ/////OyOi+v/ZjZjVjVTRTZD",forestb:"BQUwAwNQBQVgBgZQBQVQIiIiIiIiIiAAAAAAAAAA///////v////7////////////////////////////P/M7Pyc+e+p+vp5+v+q+vpq/f/9//+t///v/v7fRVSFmEh1UVVhdlZhFlF2ZxemaFbYrW3YhFiE2IiUiXjJnIzpamaqemr6faetanr9393/r9//jJjs3o78AwNQBQVQBQUwAwMwAwMwAAAAAAAAAAAAAAAAAAAAvg7g7g6gpgawMhMxMxMxMxIx7//////Py/vviSmCmSiSaCliBgZgBgZQBRVBFARABARgERERERERERAAAAAAAAAA7/7/z+///////////v/+///e7f692+ut3v2+q9vO///////v/v++y/ueuMtYpbU4tqt217dW/N/8///slUnF7JyVUUVRlVUxFUE1MxNVWUWZWVnpmUnp7p7pzpz+78/+WDW4m1vINlNWNTWmnOl8V5fc7+7/7+//BQVABAQwAwNABARQBQVQAAAAAAAAAAAAAAAAAAAA2wtweAjQ3Q3QIQIgIgIgIgEg/Py+uurv7///dyZydihyeCdyBARABARABAQwAwNABARAAAAQEQEAAAAAAAAAAAAAnJmMiJiczZytmsrN2p26y9uKqZp5h6eJmZmJiJiJq8qLmKibiZhZhYVJhYhlhoYFdod2h3dGtouGyLhmUQVhllZBEAEQQREAAQARAQFBFAFURRVkRQSVaUmVaUaJmGiZFQFVRRWFFkFmBhaGVmV2R1eGm5mLaJjL",school:"UFAFUFAFAAAAAAAAIFAFUFAF////////////epqp7Ozu////QDADQEAEAAAAAAAAQEAEQTED7Bwh7u7ufw/wdXU37e3eM2N2ADAzAAAAAAAAAAAAERERQzMjZCQiAAAABARgAAAAVZVpREQ0dAQQESEiCAiQAAAAqLiLQ0NEZQUAEUE0CAiAAAAAp7ebMzMzIAAwAEAEBwdgIyMykYEYJCQyZgYwAFAFBgZgM0M0t9etRDRDdwcQEVFFBgZgNEQ0y8vMNDRDZwcAIlJlBgZQQ0M07OzOIzNDV2dWZZVZlXVHdAQAAAAAAAAAAGB2ZwcAABAhElJ13u7u7+/+/+/+/u7e3u7eMxExARABEBERERIRMhMx8PAP8PAP8LALsPAP////////AAAAAAAA////////////zAwA/////u7udnZndnZn3Nz9AAAAdnZndnZncHAHEFAFvc3sAAAAcFAFIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///u7P7M7Oycz/yvmsq///+/u/u//u/e/f2+2/2LuNhbtbtVtbUFp7pHlKQnxpzG7Mx2UAWAuFhQAAAAUAAAAAAAAAAgBAA0IwN0RQS1e0u1i1jbvY37BQCFWAi1ByBXBQW3NnNGJDSWvrvOfLzusqIaoYEYgVElUmImYqIqorIrAAAAAAAAAAAAAAAAAAAAAAAAztzOnMz+7t7u/u7O6t7KzOyKqdpZhaVpnNl8Z5ec7c7d/e29yvyKmMh6dpdGZHQWU2VThVUjyIzIzMyIYyaDuGhzMCMwczMQASAREQEhFSFFJBSFViWmilq2injavY36NhOGeDiWEyFDFBRjSIRYJUWIrbrNjKzNwsIswpIZkVElUlIlUpIpksIsAAAAAAAAAAAAAAAAAAAAAAAAvtvOnLzu7t7u7u7u6t7K7Ox6qdpZdaVZm9l7V5eb7u7e7e2+y+x7l8drdZc1U3MlU1VDdFQjyXzJ7MyJYzaDuGhjMDMwYzMgATARIQEhFjFWJRWGZjamimq2i2jbvY3rNSN1ZzeVEyEzIxNTWYVJJFR5rrrOjKzu",clinic:"UFAFUFAFAAAAAAAAUEAEUFAF////////////moqo/+/u////YwMAAHAnAQEQIiIi5ORORkZkhwcAAHCHBwdwIzMz29utVVVVBAQgAJBpCQmAAAAAxQVwZUVEdAQAAgIgCAiQAAAAB5d5Q1NVQAAAAEAEAAAAAAAAQFAFYGAGmAgAALC7DQ3QQjIj3NzNVVVVdnZndnZn7u7eAAAAdnZndnZnAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA797fve3//9//////+9/r/v6rutt6p7dartqeWam+///f/f3P3P2MuNhclrk2U5MWc1dzp3cz7K7s/u7McReByHhREBEQUREQABAAEAAwBxB3NwfHdxfHzHzHjFjczY38FhGGWBi2AzAzEwNTfMd8N3esz8zvzs7/hkYUpqZqi0u0AAAAp6d6EGBGiFg1qama36/qAAAAqamaEWFm",fire:"UAAAUFAFAAAAAAAAQEAEUFAF/494/////4/4eIho///v////gCACAJAJCAiAAAAAwMAMUEAEcAAAEHAHCAhwAAAAwNANMFAFYGAGYFAFAAAAAAAAUGAGYGAG////////////u7vb////////eIiYeYmIMzMjaVmV/v7/////t3dHU7N7f2/mAAAAuLiLAAAAqHh3iLirna3KAAAAtKRaEREBy0sEYMC8r6/6ISESzMzMEREBdnZndnZn3u7+AAAAdnZndnZnoKAKoKAKoGAGYGAGYJAJkKAK7u7u7u7u7u7uAAAAAAAAAAAA",library:"AFAFUAAAAAAAAAAAAAAAUFAFgIAIgHAHyMjcAAAAQGAGgIAIBQVQBQUAAAAAAAAAAAAAAABgBgZABARQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgJABAQAAAAAAAAAAAAAAAAgAgJABAQgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgJABAQgAgIAAAAAAAAAAAAQAQEwAwMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABARQBQUQAQEAAAAAAAAAAAAQAQEwAwNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQVgBgZQBQUAAAAAAAAAAAAgAgJABARQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////moqo/////////////////v7v/v7vDw/wdpZ52/vvBgZgACAyABARAAAAAAAAVmZGVUVUERERAAAAAAAAAAAAZnZXVlZVEQEAEgIQAAAAAAAAZXVXVVVVIQEAIgIQAAAAAAAAZnZXRERUZGRGQ3NXnKzaAAAAhoZoEAAAZEQ0Q0M0vLzbAAAAhYVYISESdnZndnZn3e3uAAAAdnZndnZnAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AxweAjQ3Q3QAAAAAAAAAAAA//+MiNj+////NCMyUyRSVCRSyMiMyKh6p2dGZHRHdLR7t8eMAAAAAAAAAAAAAAAAAAAAAAAA393frd3//t/+///u6t7K7OyKqtpqhqZ6rdqdeamt/u/e/f2+2/2LqNh7l6lXdZU3ZHZUhWU0yozq7s6qczeDuHhzMDMwczMwAjAiMgIyJzJ3Nyendze3q3u3i3jbvY37NzOHeDinJDJUNSV0eqdaNXWKvrvurr7u",museum:"gIAIgHAH2NiNAAAAIEAEgIAIBwdwBgZwAAAAAAAAAwNABgZgBARQBQUgAhIBEAAAAABABARwBwdABARAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgZQBQUgAgIAAAAAAAAQAQFABARQBQVgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwdABAQgAhIBEBABEBAREQFABARgBgZwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgZQBQUgAhIBEBABEBAREQFABARgBgZgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgZABAQgAgIAAAAAAAAAAAAwAwNgBgZgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQVABARgBgYgAgIAAAAAAAAwAwNwBwdQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/29md3d3Zvb/////////////////////////qamq////////vvsOALAO7/7/D+///////////v/u/v6e6/4LkOAL+v8KAPAaAAAAAAAwAwAjkgJT4J7A/OwA/v/+//+eNUMFEDA1VUVFNFRVU0UzU1MDMkMCADCSI0IDkCATADAAEAAAQ1QDMEADMAMgUjKQDpDODAz+ChD6nw/6IBABMDADqqrKAAAAUFAFAAAAUgIAADAjCwvAAAAAhXVXAAAAMAAAAFAFinq3AAAAhoZoAAAAMhIRETEzAAAAAAAAAAAAZmZmAhIxAAAQAAAAAAAAJQUARjZTAQEAEwMAAAAAAAAAADBTNDRTdnZndnZn7OzeAAAAdnZndnZnAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///u7f696+ut3/3PrNy///+/u/u//e/d/f292/2LuNhbtbtVtbUFx7x3p8c3t6un6rpnQASAuEhQAAAAUAAAAAAAAAAwAwAzMwNjNAOUaTm0i1jbvY37BQCFWAi1BzBXBQW3N2N3NzennbmtaprtAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA393frd3//t/+///+697b/e2LuttqhrZ6rdqNeKit///f/f2/2/2LqNhbhag1c4MFZHZ0h2c03I3s/t68UAWAuFhQAAAAUAAAAAAAAAAwBQB1Nwe1VQW1u1u1i1jbvY37BQCFWAilBDA0AwN0fLd8N3eMv7vvvr7/",hall:"dnZndnZn////AAAAdnZndnZnZmZmZmZWAAAAAAAARVVVZmZm0OBe0+Mu7u7uAAAAcHAHd3d39+du5mYWYQEAAAAAABABEKAqovJ/9/d/qXl3dnZXVnaXmnqnAAAAAAAAAAAAAAAA9+du5nYXcREBEAAAABABEGAmYvJv9vZ/mXmHhnZHRnZ3eXmXAAAAAAAAAAAAAAAA9uZe5WUWYREBEBABEBABEFAlUvJv9vZvmXl3dXU3NXV3eXmXAAAAAAAAAAAAAAAA9vZf9aUaoQEAAAAAACACIFAlUvJf9fVvqoqYlYU4NYWIiYmoAAAAAAAAAAAAAAAA////qKia////////////////4OCu6vrf/f3f/f3P/Oyu6uoO4OCu6vrf/f3f/f3P/Oyu6uoOuwuwvAywuwvAygqwuwuwugqwIiMiMyMyEyESESISMiIyIiIi////////8P/w///wD/D//w/////////v///v7v7////////v/f8N8PAN4P4A4OAQ8O/Q/f0A////////ARAB4AABEhESARESIRIRESEBEBEAABDwABDg/g7gDQD97w/9EBEAABDwEAEAEBDgD/DfDQ3/7+7//+//8NAN0PAP8PAP8PAP////////MzMzMzMz////////APD/AMDM////////YxMRAHBnCQmAAQEQqLibdlZVMgIAEWFWCQlwAQEQyLiLZXVndSUiQwMAABBhAQEQAJBpZWVmZQUAABAhBgaAAQEQqbmbdnZnZQUQAICYBwdwVFQ16+vOZ0dUMgIAAIBoBgZgVDRD7f3PRlZlhhYhIwMAAABgJEQ0AOB+VlZ1dwcAAEA0BgZgQ1NF+OjeVmZm////////////q5vJ////////ZUVERFRVbV3FAAAAdmZmAAAAloZohmZGZHRXdZVplmZGZFRFVFRFVFRVVXVndnZndmZmZmZWZYVohpZp/w/w/w/w/Q3w/g7g7g7g7Azg7g7wAAAAAAAAAAAAAAAAAAAAAAAAAAAAl4dohoZohnZXdZVplmZGZGRWZWVWZXVXdYV4h3dXdWVGZIRohoZohpZ5/w/w/w/w/w/g7g7w/g7g7Q3w/w/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMAMwMAMwMAMwNAN0MAMwMAM////////////AAAAAAAAAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzAygqAjQ3Q3AEAAQEAEQAQAA7/+uq+vv7//vViVSZSdidyZyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzQ3AyQmQnAzAEAEQEQAQEAAQ7//v6uqur//vZydiZyViZSdiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2AiwvAzQ3Q3QEAEQEQEQEQAQ/Ozf3v7/////ZjZjZjdjdzZzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3AywuQnQEAEQEQEQEQAQ/////v7f3Pz/ZididydyZyZiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AzAxwewvQEAEQEQEQEQAQ///v7//Ozf3/dzdzZzZjZjdjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AyQmQnAzQ3QEAEQAQEAEQAQ/v7Pz//v7///ZjdjZzdjZzZjwIAIgLALsOAO4MAM/u7u7u7+AAAAAAAAiIh47e3e7s7MM0NEyqqqqbmr4GAGYBABELALsOAOqqqamqqqAAAAAAAAdwcAqKiKqgoAIiIi7OzOARER4IAIgAAAAHAHcOAOqIiYmIioAAAAAAAAmZmZd3d3mJipM0NE7d3NEhIRwNAN0LALsJAJkMAM7v7////vAAAAAAAA7e3emZmJ/v7/ImJmy9u927urkrJrtpZplnZHdIRIhLQLsJApAAAAAAAAAAAAAAAAAAAAAAAA392/u9vv/9//7//v/d/d7f2t3N2cqdmczdydmcm9/u/e7f2uuut6t7dqlrlmlpYWlZl1p5dF2q3K7Nyacydzp3djMCMwYzMQAiAiEgJCJiJmRiaWZyanmmqnemfarX3qNhN2Zze2JUJlFiaVapZ6R2eqrqrOnKzupbULsKAKoJBplqZqpoZohqZaAAAAAAAAAAAAAAAAAAAAAAAAzfytmsq93/3/v9/////////v/f/N7Pyt3P2sqtqc/f/NvPytqrpqlqZqpppWpaUmyKyo6spo++/b/f27YiaCqGhiICIgYiIgAyAzIwNjNiN2Zze2ZiamumqmimjKrIy6JiJmZiaWOGNYJTWoe7eranrrrardva39ZJRZlaV6p6eKqKhqppZZlWVGAAAAAAAAAAAAAAAAAAAAAAAA3O2MmNiczey9m8vd3u3u3t7e7u7O3Oyu7e6tquqdvNtslrachZhFlIQ1p5pnpqYnx6yn2spn7N7c3e2sUhVSlVUyIBIgMiIgAhAiIgJiJxKHaCindReVqXmVVTVlllaVJyJHNCSXJ2JnJianjKisaorcnJncrZ3c",hospital:"dnZndnZn3NzdAAAAdnZndnZn8PAP8PAP////AAAA8PAP8PAP8PAP8PAP////AAAA8PAP8PAP4AAA8OAOvy/yAAAA4PAPcNAN8PAPAOAOP6/6AAAA8OAO4GAGEgIAAAAAAQEQAAAAVXVnIQEAAAAAACAiAgIgAAAAZmZWESESAEA0AEBEACACAAAARAQAZgYQABARAAAAIDADAAAAAAAAh3dnAAAAEgIAMCACAAAAAAAAhoZ4RAQAQwMAEAAwAAAAAKCKEWFWMwMAAAAAAgIgAAAAZXVnIRERAAAAABARAgIQAAAAdlZVAREREgIQAAAAAAAAMjIzVmZ2IgIAAAAAADAzAAAAMzMjZlZlEiIiAFBVAFBFACACMiJCNAQAdwcQACAiAAAAIDADJCRCAAAAmYmIAAAAIgIAMCACJCQyAAAAqJiZRQUARAQAEAAwI0M0AKCqEYF4MwMAAAAAAAAAQ0M0VmZ2IhIhAAAAARERAAAAQjIjZ1dVAREhIBABAGAGGRmRMEAkhIRYUUEEMAAAAGAmGBiRUjIThYVYYWEmAEBUAGA2GCgCMQFAkwMAd1cFABAhAAAAIBABBARAAAAAqpqZAAAAIgIAEBABBARAAAAAqqqqMxMBRAQAABCBA0MUAKC6QICIUgIAABABGBiRQVEllIRYYlIFUAAAADADGAiAQTEThoZIUGAWZRURAJCZCQmQEAAA28useGhmdgYAAHCHCQmQAAAA2tqteHiHADAzInJnCQkAAAAg2wsAeGhmAAAQAAAAAAAABAQwAAAAmoqYAAAAEQEAAAAQBARAAAAAiYmYdiYiRAQAAACQAgIAAODOZ3d3hwcAAFBFCAiQAAAA28u8eHiHiAgAEVFFCAiAABAB2tq9ZnaHZgYQAKCqCAiAQjIj7u7uZ0dUZgYAAJCJCAiAMjIz7e3eV1d1ABAxEYF4CAgAIgIg7g4AVkZkAAAAAAAAAAAABAQwAAAAaGh2AAAAEQEAAAAABARAAAAAaGh2hhYhIwMAAABwAiIiAPDvVkZkhwcAAFBVBweAMjIj7e3uV2d2iAgAAXFXCAiAIzMj7e3uRlZ1dQUAAGBWCQmQEhIhusqsd3dnZQUAAGBmCQmQEhIhysq8d3dnhwcAAIB4CAiAc2NG7v7vVmZmeAgAAJCJCAiAc2NG/u7eVmZmmQkAAJCJCAiAgIAI////QEAEmAgAAICICQmQgIAI////U0M0t6eKqKiKqMicydmd2amKqKiKqLh7t6eKqKiKqMicydmd2amKqKiKqLh7////////////////////////////M0M0M0M0M0M0M0M0Q0RERERENEM0gJAJkJAJ////IiIikIAIgIAIkJAJgJAJ////IiIigIAIkIAIgHAHgHAH////ISEicHAHcHAHIxMhAQEAWVmFVFRFh3d3AAAAEAAAAAAAAAAAAAAAU1M1AAAAplYFUKBqy8usAAAAFARAcHAHmUlERKSKy8usAAAABARQd3dndnZXdYVYzd3dERERl5d5lZVpAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtwfQ3Q3Q3Q2wEAEQEQEQEQAQyKju7//////NVjZTZjdjZzZjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArQ3Q3Q3AxwegEAEQEQEQEQAQv//////u57e8ZydidyZyZidiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q2QmgrQ3Q3QEAEQEQEQEQAQ//+/vPz/////ZzZjZjZjdjdzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q2wugrQ3QEAEQEQEQEQAQ/////PzOzv7/dydydyZyZidiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q2wsACwvQ3QEAEQAQEAEQAQ///f3f3f3///dzZzZjdjZzdjAAAAAAAAaVmVAAAAQFAFAAAA",univ:"dnZndnZn/v7/AAAAdnZndnZnMFAFUDADAAAAAAAAAAAAUFAF////vGxmVfX///+fn///r/+vYFAFUGAGAAAAAAAAYGAGUFAF////////3SvS2y3SoaEKoJAJkIAIgHAHcHAHcGAGYJAJkIAIgKAKoKAa////////////////////IiIiIiIiIiIiIiIiIiIiMEAEUFAFAAAAAAAAUFAFEFAF/7/raLi7////0LDr7b//////UFAFIDADAAAAAAAAUFAFUBAB////u1uFr///378bHb//////VCQiAEA0BQVwAAAAMmJWVEQ0MhIRADAzBwdgAAAAdYVoZVVVIRERIlJFBwcAAAAAhgYAMlJVAAAAAAAAAQEgAAAAAAAAM0M0UyMiAAAQARFhAAAAAHBXVDQzQgIQASEiBgZgAAAAhoZoZVVFQwMAIkI0BgZAAAAAZDQjRFRFRRUxADBTAQEgRFRFNIR4VTVTNAQQAUFEBAQwVEREqLiLZlZlAQEQElJlAgIARCQyqQkAFFRVAAAAAAAAAAAAMyMyAAAAJCRCVBQhAQEQAAAwI0NEALCbRSUyMwMQASEyAwMwREREuamaZlZVNQUAE1NVAwMQRDRDZiZCRFRVZmZWRFRVITFDAAAAMjIjERERVEQ0hWVGVBQRAAAAIkJEIRERdFRFVXVnAEBEAAAAMmJGMzMjdmZWRGRWVRURAAAAREREQzMTp3dndnZnEEBEAAAAIlI1IzMzdnZnh6d6ZhYRAAAAQzMzIkI0mKh6dmZWAFBFAAAAAEA0M0NEVXVnuJhpZhYBAAAAIgIQMmJGRXVnVEQ0AEBEAAAAAHBXRERERFRVdlZlVQUAAAAAdQUAMlJFqYl4NERUAAAAQ0M0MyNCEhIhRTVDiKh6EQEAREREMyNCEhIRmIhoVlZlAAAAM0NEM1NlNCQyZlZltqaKEQEAM1NFRCRCNDRD27urZmZ2AAAQQ0NEIkJUIxMxZmZ22tq9EQEARERENBQxIjJj3NytZlZlABABRDRDATFDMyNCVlZl68u8EQEAREREMwMQM0NkuKiaRTVDACAiM0NEAICIRCRCJERUyMh8EQEARDQzdwcAM0NkYDADQGAGp6daAAAAUGAGABABQEAEQDADuqqqAAAAQDADUFAFcGAGYEAEQDADMFAFUHAHcGAGYGAGYEAEQDADMEAEQFAFUHAH7AzAzAzQ3Q3Azg7Q3Q3Q3Q3gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvuvOnLze7+7v3u7v/u/u7v7u7O7c7e2sy+yLqMib7e7d3e2dytyKmMiKhph2p4dm162369uH7e7N7OytZmZ2l2eGYmZihmZiJmJmZiaGZmaGiGimZmaGqGiWeofanX3aZmaGiGiWZ4Z3Z2enjai9i4vtjZjNrIztAAAAACACIDADMBABEAAAERERERERERAAAAAAAAAArAygpRUQEgKgERERERERERERz/+9uck7M8POdkd0Z0VkVUZUECACIDADMDADMBABEBABERERERERERAAAAAAAAAA7+7fze3P/u++y/uO7O6siup8zOyMeMiczuyumsrOs4tTxbUj2s2KyNhapspWlaUmhZhVdYUlo3ozg6MTIQIxIyNREAEgUhIgAQAhIgIhEQExIxMREgESEREiOlNaJTXKJiKGWCjGJSJVJSWVMxNTJTVzEyEzExODAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA2AjAygogKgrQIREhERIRIhEh/Pzv7Pw7Our/ZzhjaDZjZjdjAAAAABABEBABEAAAAAAAAAAQEAAAAAAAAAAAAAAAv+vPfLzv/+//7/+v/++/q/vP/+/fzf2/+++bufl7+a/p7v6pzOx8d8d8lXl1t5cV2L2IyNhotss2o7MmUwWjqlpzMAMgcjIQAQAxEwNhEQFBZBQhFQEVIRGlrHrsrq7sJRJ1dyd1OGN4Fze4RiSGaEjGGaE5IxOpAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q2AjQ2QnAzQIRIhEhIRIhEh///f3//f3v7/dydyZydidydydGQmYmJGZKQ6o6MKoIAIgHBHAAAAAAAAAAAAAAAAAAAAAAAAvNusmrqsztyuqsq+7d7NvOzN3N2sytqsy9yrqsqbqLp4p6dop6pnlqY3pJpkpqYkp6qnyqpHycyJuMhpIhJCZCQyIBIgMiIgAxAjIgJDMxNTRTVjMhNSZTViRzR3Z0enJCJkNiaUJ0JnJianWWWpSlrJWGWIaFi4gKAKoKA6o1NFVEQUQWEGYIAIAAAAAAAAAAAAAAAAAAAAAAAAjIiMaIi8zYzdvc3d2Y3J3Nx5lYlVdZUlWIVIJFRo292rutqriLhYZYVIQ2QjIkITVCVUdVVEynzK3MyqYiZyp2dCICIgQiIQAiASEQFCJiJ2RyemZiamqmqmeEeoqnq4IxJTRSVjFEEkEhIkeqdaRXV6q6rLrKzbgEAEQEAEQGA2Y4MIgJAJkIAIAAAAAAAAAAAAAAAAAAAAAAAA3e2titqt2+27q9ubvOuMmLiczeytmsqd3e2tmtqNtptmprY2p6p3h6dHpYpllqYlpppmlqZGhJhUlYU0EhEyMxNCIBIgQiIgAhAyIwNCIhIyQyMyIRJBNCQxN0NnNjanJSJ1RyeFNkNmJjaWNDNkRjaURjRWNUWW",stadium:"dnZndnZn////AAAAdnZndnZnDAzADAzADAzADAywCwvADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAK+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv////////////////////////////////////////////////////////////////////////////////z8/8z8/8z8/8z7/7v8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8EBABEBABECACIBABEBABEBABEBABECACIBABEBABEBABEBABECACIBABEBABEBABEBABECACIBABEBABEREREREREREhEhIREREREREREREREREhEhIREREREREREREREREhEhIREREREREREREREREhEhIRERERwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEc/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzPDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETIwMgIwMwMgIwMwMgIgIgIgIgIgIwMgIwMgIgIgIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBABEBABmamqAAAAISESISESEBABEBABu6uqAAAAQEAUQEAUAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICAC0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0uIu4tIt0tIt0tIt0tIt0tIt0tIt3d3d3c3czc3czc3czc3czd3d3d3d3d3d3c3czc3czc3czd3d3d3d3c3szs7czc3czc3czc3czd3d3d3dLS3SLS3CLCzCLCzCLCzCLCzSLS3SLS3SLS3CLCzCLCzCLCzSLS3SLS3CLCzCLCzCLCzCLCzCLCzSLS3SAAAAAHAHcPAP8PAP8OAO4AAAl6eqq6va26uaAAAAAAAAAAAA/////////////u7+////////APAP8PAP8PAP8IAIgAAAAAAAe6vKzKyqp6d6AAAAAAAAAAAA////////////7u7+////////8IAIgAAAAAAAAPAP8PAP8PAPy7uLiLi7vLzLAAAAAAAAAAAA////////////////////////8PAP8OAO4AAAAAAAAHAHcPAPzc3MyMiMi8vMAAAAAAAAAAAA////////////7//v////////HBzBHByxGxuxGxvBHBzBHBzBHByxGxuxGxvBHBzBHBzBHByxGxuxGxvBHBzBHBzBHByxGxuxGxvBHBzBISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIr+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/////////////////////////////////////////////////////////////////////////////////z8/8z7/7v7/7v8/8z8/8z8/8z7/7v7/7v8/8z8/8z8/8z7/7v7/7v8/8z8/8z8/8z7/7v7/7v8/8z8/82PjP/NyN2IhYhdWN////////MzMzEzMT+/vP/KxKpKRKpPS/////////IiIiIiIi/Nxt1oZYhdV91/fP////////ERIREhER+6tKpKRKpPS/+/u/////////IiIiIiIi2IhYhdWN2PjP/NyN////////IzMjMzMzpKRKpPS/+/vP/KxK////////MzMzMzMzhdWN2PjP/NyN2IhY////////IiIiIiIipPS/+/vP/KxKpKRK7u7u7u7uMzMzMzMzyJhZlTUDMCACIIBYhbWLuMiMAAAAAAAAAAAAAAAAAAAAAAAA797fve3//d/9///N2t2aydlaq9p7V6eLvtuuirq++8/b/f2b2/2LuNh7p7pnhqYnc4cjUnITklmCyJhCQwSDmEhzMAMwczMgAAAgIgIQAgACEABCJAJ0RyeUi3jbnY37NyOHeDi3IxJjJiaDAkAiEgJSe5eLSHjLyJhZlRUBEAAAAEA0Q5NplsaMAAAAAAAAAAAAAAAAAAAAAAAA393PvNz//N/s/v68ydyZuck5mtlaNZVKrdqNSKi9677L/Oyby/yLuMh7hrg2Q4MmUkUCMFACkTlxt5cxQwSDmEhzMAMwczMgAAAgIgIAAQABAAAxFAF0NxeUi3jLnIz7NiOGeDi2IgIyIyNCATABAAAxe5d7N3e7yJhpliYSIQEAADATMZFplsaMAAAAAAAAAAAAAAAAAAAAAAAA383PrNz//M/s/v7Mycx5x8cZmckpEpI5ncltNpat7M7c/e2sy/yLqMh7ZqY2M2MmITIBECABcBeAyHgwQwSDqEhzMAMwczMgAAAQIQEAAwADAAAzNANkNjaki3jbrY37NiOGeDimEQExIxMxADAAAAAQbKaMOGjMyJhZlSUSIQEAABAREZFZlcWMAAAAAAAAAAAAAAAAAAAAAAAA373PrNz//L/s/v7cx7x318cnd7cXIXEnfbdtJnat7d7d/e2ty/yLqMh7ZaYlImIlESEBIBABcieS2XlCYwaDqGhzMAMwczMgAAAQIQEAAwATAQFDNgOGSDimi3jbrY37NSOFeDilEQEhIhIhEkECABAijaidSYndyJhplkY0QxMBECACIJBplsaMAAAAAAAAAAAAAAAAAAAAAAAAzrzOrMz+7b79/+/d2L2Y2dlIiLgYQYEYjLhcFYWs/d/d/f2ty/yLqMh7VaUlElIlEBEAQBAAlEmk2ppkYxaDqGhzMBMwczMgABAAIAAAAxATAQFjNhOGaDimi3jbrY37NSOFeDilAAAgIgIQFGEEABBEjaitaordyLiLuIhYhTUDMBABEJBplsaMAAAAAAAAAAAAAAAAAAAAAAAAzrzOrMz+7r7+/+/u6b6p6upZmLk4U5MojLhsJoas/+/f/f2/y/yLqMh7ZaYlImIlMSMxUzMBp1q366uHcyeDuHhzMCMwczMgASARIQEBFiFGBBSGZyanimq3i3jbvY37NSOFeDilEQEhIhIhR4Q3A0NXr7q/i6vv",opera:"dnZnZHRnHe3uAAAAdnZndmZm/////+/e7e3e7f3////////////v/u7e7e3u7t7d3T1DNFRVVTUzMyMiIiIiIlJFVMS8y+vu7v7//////x/h7h7x/x/x/h7h7h7R0hJBRBQREhKBihrh7x/xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P8gAvIAAPDgDg7QD/AP0ADv////7/+v//+vqvoP7N6MCOg8IQIBACABoQoRoaEB8q+S6fkCAeAR0QEhAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAIAAwAQCBOAgBAQABAAABAgASAQGiASCRCQnhDDAcIQHcMNNQRTUAD9DvDg7//9//////8N/g/v4AA9AzAwND7v6OCOh+UQUBQFABMEMAADAA5A6k+uoU/v/+//+uAAAAcAAAAAAAAAAAAAAAAAAQAQBBFAShEAGQqRlwAQCBeAgBAAAAAABABBAEAAAETqSuGkr+nnn+r5/+///frf3/8P/w///gDfAN4AA93/0fMdGf//+vmvqv++/L/Pxr2f1JpNQJoaoRkaEBEJFANBQABDAE4AAkAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAIABgCQDJbAz5AQBBBAShAAAQAQGQBCBEBAQ0C2ALIADrAwMQAQEwAwMgAgJABAQwAAAAAAAAAAVmRWZGdmZ23w/g7w/w+wvQIgEgEQAQAAIA/////////f3/mCmSmSiSiCiCAwMAAAAgAgIQAQEQAQEwAAAAAAAAAAQ0RERENEM0/g6QnAzw/w/wAAAAAAMAQwBA//+/vPz/////eRZxdhdxlxmRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAREQEQAQEQAQEAAAAAAAAAAAAAAAAAABABABABABABABABABABABABABABABABABABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQvKf+VklUgIgAkIk////////AAAAAAAAp+ee6QkgAgIgAqJ6////////AAAAAAAA+LhrtgYgAgIQAfGP////////AAAAAAAA+QkgAgIgAgIgAvKf////////AAAAAAAA+AggAgIgAqJqpvaP////////AAAAAAAAlgYQAQEgAuKO6Jhp////////AAAAAAAAUgIgAmImYtJ911cl////////AAAAAAAAAQEgAqI6o7NLtAQQ////////AAAAAAAAAQEQAcFcxZUpkgIQ////////AAAAAAAAAgIgAvKP+AgQAQEg7//////vAAAAAAAAAqJ6p/ef+QkQAQEg////////AAAAAAAAAeGe6ZlplgYgAgIQ////////AAAAAAAACgqgCgqQCQmACAiQCQmQCQmQCQmQCQmACAiACAhwBwdQBQUwAwNABARgBgaACAiQCQmQCQmQCQmgCgqgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAICAiACHiHeHiHeHiHeHiHeHiHeGiGaGiGaAiACAiACAiACHiHeHiHeHiHeHiHeHiHeGiGaGiGaAiACAiAsMAMwLB7t7d7t7d7t7d7t8d8x7drtrZrtrYLsKAKoJAJkIB4h3d3d6d6p7d7t8d8x7drtsZsxrYLsLALq6vKrJy5m4u4i5u5m5u5m5vJnJy5m4u4i4u4i3unelqVWTmDOEh0R2emaoq4i5vJnJy5m5vJnKy6q6u6jY3YjY3YjY3IjIzYjY3YjY3YjY3YjX3XfX3HfGy2a1uFWEh0R0eESGimanrHfIzYjY3YjY3YjY3YjY3YGBiBGGiGaGiGaGiGaGiGaGiGaGiGaGh2ZxdxFxdhFhZRFWVGZGRGZGRmZmZ2Z2eGaGiGaGiGaBiBGBiBoaEaoaFqpqZqpqZqpqZqpqZqpqZqpqZqpqYaoaEaoaEaoaFqpqZqpqZqpqZqpqZqpqZqpqZqpqYaoaEaCgqgCjqjOjqjOjqjOjqjOjqjOjqjOjqjOgqgCgqgCgqgCjqjOjqjOjqjOjqjOjqjOjqjOjqjOgqgCgqgwMAMwMA8w8M8w8M8w8M8w8M8w8M8w8M8w8MMwLALsKAKoJA5k5M5k6M6o8M8w8M8w8M8w8M8w8MMwMAM3NzN3NzN3MzMzNzN3NzN3NzN3NzN3NzN3MzMzLy7u4uoinqXeYmYiamqqsrMzNzN3NzN3NzN3NzN3NzNv7/7v7/7v7/7v7/7v7/7v7/7v7/7v7/7v7/7v5/ZnX3HfGymanq3e4vIjKzqrr77v7/7v7/7v7/7v7/7GyuyK3u3e3u3e3u3e3u3e3u3e3u3e3u3eyuyKxuRGRlxF4dohoZ4h4eIiHinenq3e3u3e3u3eyuyKxuxcXEncnJ3d3d3d3d3d3d3d3d3d3d3d3d3d3cncnIXcXEXcXGHeHiHeHiHeHh3d3d3d3d3d3d3d3cncnIXB8d8x8d8xwdwBwdwBwdwBwdwBwdwB8d8x8d8xwdwB8d8x8d8xwdwBwdwBwdwBwdwBwdwB8d8x8d8xwdw8PDP/PzP/PwP8PAP8PAP8PAP8PAP8PDP/PzP/PwP8PDP/PzP/PwP8PAP8PAP8PAP8PAP8PDP/PzP/PwP/////////////////////////////////////9/938/8z6/6r7/7v8/8z+/+7////////////////////w/w/w/w/w/w/w/w/w/w/w/w/w/w/w/w/w/weLh7iLiLiLmLibiLmLebV7ZbZrhreLh7iLiL0gLwD99d1TUDMNAt8PD/8PD/////////0gLwD9890zMDMNAt////8PD/////////0wPwD9890xMBENA9////8PD/////////0gLwD99N1BQBENAt8PD/8PD/////////0gLwD99N1CQCINAt////8PD/7u7u7u7u0wPwD98t0jIDMNA9////8PD/////////0QHwD99d1TUDMNAd8PD/8PD/3N3d3dzd0ADwD98t0kIEQNAN////8PD/qZqpmpmZ0gLwD98d0TEDMNAt////8PD/uqq6qqqq0gLwD9890yMCINAt8PD/8PD//u7+7u7u0gLwD99N1DQDMNAt////8PD/////////0wPwD98t0jIDMNA9////8PD/////////8PAP8PAP8PAP8PAP////////IiIiIiIiqYmIh5eJ7t7tAAAAmKiaVGRmcAAAAAAAAIAIgHAHZWVWV2dmAAAAAAAAAEAEQGAGYJAJkAAAAEB0d0cEAAAAAAAAAHAHcHAHcHAHcAAAAACAgAAAAAAAAAAAgIAIgIAIgHAHcIAI7//////vAAAAAAAAMIAIgIAIgGAGYDADJTVTUjIjAAAAAAAAsJAJkIAIgJAJkKAKoKAKoLALAAAAAAAAAAAAAAAAAAAAAAAA3u2+q9v+7+7v/u7f/u/e3f3O7u7OzOyu7e6tquqt7N7c/e2su/uLqLh7pqpWpaUmyKyYyclY2s2q2tp6UiWCqFhyICIwcyMgAiAiIgJSJCJkViZ0RSSFeEili3jbrY37NiOGeDimKFJYJSWoanaaWWnKjKiseorckHAHcDADMHAHcJAJkIAIgJAJAAAAAAAAAAAAAAAAAAAAAAAA3v3OnNze7f7t3u6t3P2cqdmczfy9m8ut3f2dqdmd6q662+uKytxqlsZalZlVpZUlt6t3l7dHlZl1p5c1MxNzhzdTMBMgUjIgARAxIwNBERExQxMxExFjNhaDele6i3vaJSJlViaVN0NXJTWnNTN1RzeVaoZ6N2eqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////3//////////////////////////f///f3f3f///////f/f+d2fmN2N2I2Ngo+t/a/f2K///////fgyij2oqDMCMwgzMgAyAzIwODOCOoijrYiCjY3Y3YrYr936/9OCOYiTnYOoOKKDjar9rfja3/393/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////3//////////////////v/f/d7f2t3/2/q9vf///////f/f+t2vqNuNt4p7co2K3I7Nx4/+/////fgyij2oqDMCMwgzMgAyAzIwNzOCOoejrYiCjY3Y3YrYr936/9OCOoijrYOHN4Jzeor9rPfKzv393/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3Q3Q3QIQEgEQIQIgEg////////////eCdyhyiCiCiC",ecot:"dnZndnZn3e3uAAAAdnZndnZn0PAP5+ce2IhIAAAA0PAP4eF+ZFRFAEAEGCiSAAAApcWcl4do2AgAcJB5EmJmAAAAQ2NGQAAAZFRFEXFXKCiSAAAA2cmcuamK2tqdmLibImJmAAAAQ2NGUhIRczMzM3NXKSmSAAAA2sqsubmb2tqtubmbImJmAAAAM2NGVDQzkREBQ2NWGRmhAAAA2MgMkLCb2tqtuamKIWFmAAAAEWFGVFRFVQUAQGAGCQmAAAAA0MCcdpZ5ysqsl4doEHB3AAAAAFBFVFRFZzdDAHB3BgZwVGRG/f3viWl2/u7uZ3eXAFBVRFRVNGRmZQUAZzdDAYGYBwdwVVVV/v7vm4uo/v7vmZm5AFBVVVVVNGRmZQUQdycyI3OHBwdwVVVV/v7vm6u6/v7vm6u6AFBVVVVVI2NmVSUymQkQNHR3BgZgVVVV/v7vmZm5/v7vm4uoAFBVVVVVAWFmZTVDdgYANHR3BgZwVUVE/u7uZ3eX/v7viWl2AGBmVUVUAGBmZTVDl2cGl5eJUMDcAAAAdoZoQGBWmIh4VEQEm8vsAAAAYHB3mJh53e2tmtrt3O3s7t58y+xLdMTrvuu+67u+7e69u+ud637b7e2Lq+prlqZrtZtltrYFt7u367tXSeQZcUGJMQOBiDhhEAEQYREAAAAAAABQAQBRVQWBEwFThRWDi2jbjY3rFQFlZhaVB1BnBga3WYW5W1vpW4UbgVF7k2mTmZlzOGO4ezv4g2jD/IzTNWMF0DAlWWVpJlaZv/vPfLy/lnlmlpYmZJYkImIEACCg2gpAy9zr/s67YAZwt2cgAAAAIAAAAAAAAABABQB1Rwe1VgW2u1u2difGvHx2BABkJgaUAEAgAgIge7erSnrbv7vvvr7/rZrdna3t2p3a7d2qoJowo6OgBZClqgoFWpVqBlaa3K3c7d2M2u16l9daYJYAAGAApwqXqalHN6N3pzcXAQBxhwdREAEQUREAAAAAAABAAABARAQQAABwFweAelfajX3qEAFwVxeQB0AHAAAHRxSXSUmnfId8F3es4PAP9vYP2IhIRFRF4PAP8PBvYkI0ADADGCiSAAAAw/N/l3dX5wcAYIBoEmJmAAAAMmJGQAAAcjIjAHBHKSmSAAAA+PiPqKh6+OiOl6eKImJmAAAAMmJGUQEAcAAAMnI3KRmhAAAA+NgNl6eK+PiPqKh6IWFmAAAAAGA2UzMjdAQAMFAFCQmQAAAAsPBvZYUI+PiPlnZXEHB3AAAAAFA1Y0M0ZzdDAHBnBgZwYXEn////iWl2////Z3eXAFBVIWFmM2N2ZgYAdycyAICIBwdwcnIn////m4uo////iZmpAFBVInJnI2N2VQUAiQkAI3OHBwdwclIl////iZmp////m4uoAFBVInJ3AGB2ViYydwcAM3N3BgZwcmIm////ZnaX////iWl2AGBmImJ2AGBmZjZD/l5V///vYMDckoI43f3vMIBY///vdTUDrNztMpKpVeX+////////7////P/s/v58y/xLdMTrv/vf7b3////////v7H78/+/c///v7v7v/e/d/f0N2/2769tbSOQIcECIOwPr3j7rsAvA7LwAAAAAAABQAABAVASAAwBjhgbT7+7/3+//zQzt7s7tC1DbDQ37SIS4W0vobNYMgGB8k2mDiJhzOWO5ezv5k2nT/Z3zNWMF8DAlWWVpJlaJv/vvfr7/h3hXhYUHY4YTIWEDACDA/Awg3/3//9//8K/A/PwAAKAAAAAAAKAAAAAgD6DfLQ3//6//////xwzn/s53AwBTBQWDACAQAQEg3/3PLNz/////////zpz+38/+657r/u6rtJsEoLCURZSVmUkFXJV8B1fc7q7+/+/e////3///cNcAAHAAlgmGmJg2BpB2pwcGDADs3g78wAyw+8sAAAAAAAAwAABANAQAAACACAjQ7/7/3+//sAvw/7/QBjAGAAAGRgSGOEiWjth+B4eu4PAP9vYP2IhIRFRF4PAP8PBvYkI0ADADGCiSAAAAwvJ/l2dG5wcAYIBoEmJmAAAAMmJGQAAAYhIREXFHKRmhAAAA+Ohul5d5+PiPl5d5EWFmAAAAEGA2UREBdAQAMmIGGQmQAAAA0OBuZYV4+PiPl2dGEGB2AAAAAFA1U0M0ZzdDAHBnBgZwYHAn////ilp1////Z3eXAFBVIWFmM2N2ZgYAiAgAAICYBwdwcnIn////mYmo////mYmoAFBVIXFnAGB2VQUAdwcAM2N2BgZwYmIm////ZnaX////ilp1AFBlImJ2AGBmVjZD/19V////YMDckoI47v7/MIBY////dTUDrNzdMpKpVeX+/////////////P/s/v58y/xLdMTrv/vf7b3/////////7H78/+/c///////////f/f0P2/2769tbSOQIcECIPAPs3j78wAzQ/c0AAAAAAABQAABAVASAAwBjhgbT7/7/3+//3w3//9//C1DbDQ37SIS4W0vobNYMgGB8k2mDiJhzOWO5ezv5k2nT/Z3zNWMF8DAlWWVpJlaJv/vvfr7/h3hXhYUHY4YTIWEDACDQ/Q0g3/3//9//8L/A/PwAALAAAAAAALAAAAAgD7DfLQ3//7//////xwzn/s53AwBTBQWDACAQAQEg3/3fLd3/////////zpz+38/+657r/u67sJsAsLCQBZCVmQkVXJV8F1fc7r7+/+/+////3///cNcAEHAAlhl2l5c2BZB1twcFDAD8/w/8wAyw+8sAAAAAAAAwAABANAQAAACQCQnw////////sAvw/7/QBjAGAAAWRQR1N0eVnvl+B5e+4PAP9vYP2IhIRFRF4PAP8PBvcxMRADADGBiRAAAAw/OPl3dX6AgAYJBpEWFmAAAAEWFGQAAAdAQAEXFHGQmQAAAA5uY+ZZVp+PiPlmZGEGB2AAAAAFA1UxMReBgRAHBnBgZwYHAn////eWl2////Z4eYAFBVEWFmEWF2ZgYAdwcAEYGYBwdgYmIm////ZoaY////eVl1AFBlIWFmAGBmVhYR/19V////YMDckoI47v7/MIBY////dRUBrNzdMpKpVeX+/////////////P/s/v58y/xLdMTrv/vf7b3/////////7H78/+/c///////////f/f0P2/2769tbSOQIcECILALs3i78wAzQ/c0AAAAAAABQAABAVASAAgBihgbS7/7/3+//3w3//9//C1DbDQ37SIS4W0vobNYMgGB8k2lzh5dzOWO5ezv5k2nT/Z3zNWMF8DAlWWVpJlaJv/vvfr7/d3dHhHQHY4YTIWEDACDQ/Q0g3/3//9//8L/A/PwAALAAAAAAALAAAAAgD7DfLQ3//7//////xwzn/s53AwBDBASDACAQAQEg3/3fLd3/////////zqz+38/+667r/u67sKsAsLCABqCGiAgGbKZ8B2fc777//+//////3///cNcAAHAAhQh1h4c1BIB0twcUDQD9/w/90A2w+9sAAAAAAAAwAAAwMwMQAACgGgrw////////sAvw/7/QBTAFAAAFNBN0NzeEr/p/F6e/4PAP9vYP2IhIRFRF4PAP8PBvcwMQACACGAiQAAAAoOBuZVU153cHUGBGAHBnAAAAAGA2YAAAhAQAAHBHCQmAAAAA1NQNVGRW+OiOZFQ1AGB2AAAAAGA2UQEAeQkAAIB4BgZgUHAX////ZkZU////RVVlAGBWEGBmAGB2dwcAiAgAAICIBwdgcWEW////RVVl////ZkZUAGBmEXFnAHB3VQUA/19V////YMDckoI47v7/IIBY////dQUAqtrdMpKpVeX+/////////////P/s/v6My/w7g8Pbv/vf3b3/////////7I78/+/c///////////f/f0P2/2729tbN9MHgDBXLALs3i78wAzQ/c0AAAAAAABQAAAwUwNQAgBiVgbS7/7/3+//3w3//9//C1DbDQ37N1O3WzvXbNYMUGCMc1dDVHRzOVO5ezv5k1nT/Z3zNFME8DAUR1RHFERXv/vffb3/R3QnUkIHQlQCEEACABDQ/Q0g3/3//9//8L/A/PwAALAAAAAAALAAAAAgD7DfLQ3//7//////xwzX/c13AgAiAgJSACAAAAAQ3/3fLd3/////////zqz+38/+6q7q/u66oaoBsKBhFqFWZRUGbKaMCGjc777//+/////v3v7/gNgAAIAAUwVTZVUjA2CDuAgDDQD9/w/90A3A/NwAAAAAAAAgAAAQIQEAAACwCwvw////////wAzg/s7QAyADAAADEwFTJRVjv/uPCLi/YGAGZmYGAAAAREQ0UFAFYGBmYgIAACACCgqQAAAAkNBdMiIikJAJIjIzAHBnAAAAAGAGgAAAgAAAAGA2CQmAAAAA0MAMITEz+OheMyMSAGBmAAAAAJA5MAAAhwcAAJCZBwdwUHAH////MyMi////IjIzAFBVAGBWAGB2eAgAiAgAAICIBgZgYGAG////IjIz////MyMiAFBVAGBmAICYVQUA/19V////YLDbkoI47v7/IIBY////lgYQpNTdMpKpNeX+/////////////P/s/v6cy/wbkcGrv/vfrb3/////////6577/+/b///////////f/f0P2/2bqdlLFKEEkBA0PAPs3j78wAzQ/c0AAAAAAABAAAAgQgIwAwBTNQXT7/7/3+//3w3//9//C0DbDQ37JDKUSSmkW9ULMFCbMyMTITGTOSPJnDzpkynT7Z3zMiMC8DACIyIjAiIjz+z/n8//GJEIIBAYISIBACABAADQ/Q0g3/3/79//8L/A/PwQALAAEAAAALAAAAAgD7DfLQ3//7//////yBz4/8+YAQABEAAhACAAAAAA3/3fLd3////////vzqz+z8/+6q7q/u7aoKoA0KAwBaA1MwMlXKVcJVXM797//+/////vzv7/UMUAIFAAMiMiMjISATCx2wsRDAD8/w/8wAzA/MwAAAAAAAAQAAAAEAAQAADQHQ3w////////wAzg/s7AAhACAAAiARAhEgIx3/2/G9vf/////////f3/zMzM////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/g7Azg7w/w/wSANAIwkgmQiQ///d3v7/////egZwhgmAmQqQ8PAP8PAP8PAP8PAP8PAP8PAPAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////////////////////////////////////////////v/////////////////u/+///+4O7g/u7gDuD+7w/+7+7//+///+//////////////7+7//+//////7///////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAywvg7g7g7g7AIRIhIhIhIhEh7f3////////vhziDmDmTiTeDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzg7g7g7Q2wvAMhMxMxMxMxIx7////////PzviCmCmSmSiSiCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7Q2wvAzg7g7gMhMxMxMxMxIx///e3v7/////mCiSiCiCmCiSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7g7g7Aywvg7gMhMxMxMxMxIx/////v7f3///mCmSiSiCiCiCh4d4h4dYhVU1U0M0QwMAAAAAABAhEkI0Q3NXdXVndoZohoZ4/+/+/e3OyuqOiurOzu7+/+/+AAAAAAAAAAAAAAAAAAAAAAAAlpZploZohnZHdERERBQBEAAAABAREVFVVXVXdYVohpZplpZp/+/+/u7Oy+u+vOze3u7+/+/+AAAAAAAAAAAAAAAAAAAAAAAAx7d7t5d5l2dGZHQ3c7NrtsZ8AAAAAAAAAAAAAAAAAAAAAAAA7+7fve3//u/u/v7u6+676+ubu+t7l7eLvuuuirq+7u7e/e2+2/2LuNh7p7pXhaUndIdklnY0uJvY7b2YcyeDuHhzMCMwczMgAiAiIgIyJSJVNSWVVyWnmlq3i3jbvY37NyOHeDi3JDJUJSWEWJVoNlaYrrrena3uyLh7t2c2Y0MkQmJWZbV7t8eMAAAAAAAAAAAAAAAAAAAAAAAA3t3OrNz+7d7t/u7d292r2tp7u9t7d7d7vduterqt7d7d/e29y/yLqMh7pqpGdKQmc3dDdHQTp3qn2qpnYyaDuGhzMCMwczMgASAhIgIRFCE0ExNkRiSWaUm2i3jbvY37NiOGeDimIxJDJCRzN2NHFDR3nbmtaprd",passive:"dnZndnZn7e3eAAAAdnZndnZnARExEAAgAAAAAAAAJBQBNjZjp4eI3d3d////VVVVuqp63d3dqAgAAMCs////MjIjzMzMAAAAMgIAAGBGBQUwAAAAl1dFARERIiJC1tZtZgYAAAAAZCRCNpZpNjZjIgIAAAAAAAAAEhJRNjZj3d3dqYlY////RWVmqLi73d3d7Q0AAKCq////MjITzNzdAAAAVAQAAEA0BARQAAAAdYVoERERIiJSg1MFZQUAAAAAQhIhNpZpFSVSAAAgAAAAAAAANjZjEAAAu7ururqb////REQ03d3dl4dY3Q0AAKCq////QkIkzNzdEhIhVAQAAGBGBgZQAAAAycmcEhIhMyMipZVZZgYAAAAAdjZjADADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAv+vfjb3//+///////u/+///e5+6H2Og3e+crMnKL///f/f3P3P18h9dcJIIUMSEEgziT2Ykz/d/9///NcReByHhREBEQUREAABAAAAAwBxCHOAjHdxfHzHzHjFjczY38FAF0VxeEAzATAQEzjcidOYndz8z/z8//AAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2gpASAjAzQ3QAAAAAAAAAAAA/PyenPz/////RTRDRDRDVDVTQDADQDADVnaHAAAAABABAAAA",slaba:"dnZndnZn7+/+AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAQEQAQEQurqrAAAAAAAAAAAAzMzMzMzMybm7IiIymZl5zMzM/v7v/v7vyrrLiXmH/u7O/v7v////////yrrLq6vK////////////////y7vLq7vL////////////////y7vLu7vL////////////////////u7vL////////AIAI8PAPplYFAAAAYAAA8PAP8PAPcAAAUKBqAAAAAHAH8PAPUAAA8PAPaQlgAAAA8PAPAHAH8PAPAFAFBma2AAAA8PAPYAAA4LALwOAO////AAAA8PAPsLALwKAKoKAKoLALsMAMwLALsMAMwLALsMAM////////////////IiIiIiIiIiIiIiIisLALsMAMwLALsMAMwLALsJAJkJAJkLAL////////////////IiIiIiIiIiMiIyIic3NHZZVpz8/8AAAAlZVZMSECg3NXUoJY39/9AAAAlZVZMkIkc2M2c4No3t79AAAAlZVZMkIklWVGYoJY38/8AAAAlZVZIDATAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wtARATAzQ3QAAAAAAAAAAAA/d1oZYXt7///JCIiMiQyRCRCAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AwwNgawvQAAAAAAAAAAAA///u5nZobd3/QyRCNCIyMiMy",slabb:"dnZndnZn3e3+AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAy6vKAAAAAAAAAAAAqYl4y8u8y6vKIiIiy8u8y8u8zJyZ7u7uy6vKiGhm7u7u7u7u3a2q////y6vKy6ua////////7q6q////y6vKzKy6////////7q6q////y6vKzLy7////////7r67////////zLy7////////AIAI8PAPplYFAAAAcAAA8PAPkLALcAAAUIA4AAAAADAD8PAPcAAA8PAPaQlgAAAA8PAPAIAI4NANAIAIBla1AAAA8PAPQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAprarAAAAAAAAAAAAy8u8hzcjqLjbIiIih5eJy8u87u7umTkzqLjbaHiHuure7u7u////mTkzqLjbirrL3Pz/////////mUk0qLjbmrrb3f3/////////mUlEu7vbmrrb3f3/////////3a2ay7vLmrrb7v7/////////7u7u////mrrb////////AIAI4OAOplYFAAAAcAAA8PAP8PAPcAAAUKBqAAAAAHAH8PAPcAAAwOAOaQlgAAAA8PAPAHAH8PAPAIAIBma2AAAA8PAPYAAAsLALsKAKoIAIgKAKoLALsNAN0LALsLAL////////////////IiIiIiIiIiIiIiIisLALsNAN0LALsLALsMAMwNAN0LALsLAL////////////////IzIjIjMjMzMzMzMzAAAAAAAAACACIAAAAAAAAAAAAQEAAAAAAAAAAAAAv7vfnb3//b/9///t1r2W6dlGZrZGRGRGa7ZrRmab/+/v/v7P3P2MmNh8ZZYlQmIFQkQSQUEylUnV7Z2lcheSyXlyIBIgciIAABAAAAAwBxA3MwOndxfHrHzHnHnszp78JQKFeCiVAjAiAgJCNaMVMTFFz8zfrc3vcHAHAEAEjLzbAAAAcHAHMCAC",apta:"dnZndnZn3u7uAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAy5upAAAAAAAAAAAAdoZ4zMzMy6u6IiIizMzMzMzMh6ea/v7vy6u6mGh2/v7v/v7viKiq////y6u6zJyp////////iKiq////y6u6zJy5////////iKiq////y6u6zJy5////////iKiq////y6u6zJy5////////iKiq////y6u6zJy5////////eKi6////y7u7zJy5////////zNzd////y7vLzJy5////////7u7u////AAAAzKzK////////AEAE8PAPAAAAAAAAQAAA8PAP4OAOQAAAAAAAAAAAACAC8PAPQAAA8PAPAAAAAAAA8PAPAEAE4OAOAEAEAAAAAAAA8PAPMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAirrbAAAAAAAAAAAAy8u8VYV4mrrbIiIiy8u8y8u87u7uZpaZmrrbd3eH7u7u7u7u////Z6eqmrrbqbm7////////////d6eqqrrburrb////////////d6eqqrrburrb////////////d6eqqsrcurrb////////////d6eqm7vburrb////////////d6eqmrrLurrb////////////d6eqAAAAurrb////////AEAEcFAFAAAAAAAAICAC8PAP8PAPUAAAAAAAAAAAADAD8PAPQAAAkKAKAAAAAAAA8PAPEDAD8PAPAEAEAAAAAAAA8PAPMAAA/v7v////////zLzL////////////d7e73///usrc////////0NAN0NAN////AAAAsMAMwMAMEBABEAAAAAAAAAAAABABAAAAAAAAAAAAAAAAAAAAQREADAwAAQFBAAAAAAAAAAAAQlIYHq4FACBFMiMyQyRCNCIyACACICACICACIAAAAAAAERERERERERAAAAAAAAAAIxIzIyNjNRNFZDRFUxVDRFRDMxMjQjIzMhMyMzMiQkRSZUUiNmMmIjI2MiMiMjICITIhQiIRREQkQkI0EAEwIxMwAAAQMQEAAAAAAAAQAgAiEgIyIQIxMyMhNjNWJTVmEgEiMhIiARAhAgIxJDIkEiJEMiMiMjJCQFAFQFAFvLzLAAAAcHAHcHAHm5m7e5vLuZupyrp5lZlVdZU1UpUSMVECKZIpAiJ5pXqlyqo1uMtYdbUIIHIAACAAEAEgMhIAUjUiclISAAAwMwMAAAAAAAAAAAAAAAAAAAAQAQEQAAAQEQEwOAOoOjrIAABQBQVwAAAAAAAAEhEiAhIyFTElEhJ1",aptb:"dnZndnZn3t7tAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAxra7AAAAAAAAAwMwzMzMzMzMxrbLIiIyI8O8zMzM/v7v/v7vxrbLaHiHM+Pu/v7v////////xrbLe7vLMvL/////////////xrbLe7vLMvL/////////////xrbLe7vLM/P/////////////xrbLe7vLM/P/////////////xrbLe7vLM/P/////////////xrbLe7vLM/P/////Dw/wDw/wAAAAe7vLM/P/////AEAEsLALAAAAAAAAMAAA8PAPsLALQAAAAAAAAAAAADAD8PAPAAAAsLALAAAAAAAAMAAAADADsLALADADAAAAAAAA8PAPMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAi0vUAAAAAAAAAAAAumpmy8u8i0vUIiISy8u8AGBW3X137u7ui0vUh2dG7u7uAHB3/494////i0vUyLhL////AHB3/4+I////i0vUyLhb////AHB3/4+I////i0vUyLhb////AHB3/4+I////i0vUyLhb////AHB3/4+I////i1vVyLhb////AHB3/5+Z////i1vVyLhb////AHB3/4+I////i1vVyLhb////AHB3/9/d////y7vLx7dr////mMi8/+/u////AAAAybmL////3OzuADAD8PAPAAAAAAAAQAAA4OAO4OAOQAAAAAAAAAAAADAD0MAMUAAA8PAPAAAAAAAA8PAPAEAE8PAPAEAEAAAAAAAA8PAPMAAA/////////f3/nMzcmfn//////+/u////////2rqL////3f3vAAAAAAAAADADMBABEAAAAAAAAAAAAAAAAAAAAAAAxATAxhZjaQnAAAAAAAAAAAAA7v7u6LhpasrvVTVTRTVDRTVDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7+7fve3//+///////e/9///N2u1qxtY6ruqeOam+///f/f3P3P2MuNhclrkmMpIGYzaDyGhD/c/9///NcReByHhREBEQUREAARARAQFBFxGHSBjHdxfHzHzHjFjczY38FgGGWBi2E0EjAhIzjciNSIjNz8z/z8//cFAFEBABeZmpAAAAQDADAAAAgIAIMDADmqqqAAAAcHAHEBAB",towera:"dnZndnZn+/u/AAAAdnZndnZnAMAMwAAA0OAOAAAAAAAAwMAMAbGLuAggwLALAAAAAQEAuLiLAAAAAAAAAAAAIiIiAAAAAAAAcIAIgHAHurq7IiIiYHAHgIAI7v7//+/uurrLiGiG7u7u////////////urrLu5u5////////////////urrLu6vK////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////u8vMu7vL////////////////y7vLu7vL////////////////////u7vL////////AHAH8PAPplYFISEiYAAA8PAP8PAPcAAAUKBqIiIiAHAH8PAPcAAA8PAPaQlgIiIi8PAPAHAH8PAPAHAHBma2IiIi8PAPYAAA+PiP+PiP////AAAA9/d/9/d/+fmf+fmf+fmv+vqfAAAAAAAAERERERER///////////////////////////////////////////////////////f/v/u/v7O/////////////////d/9///d0N3Q3d3ADtDezQ3+797//+///9///////9//////3s3+39/+3/3vzt7/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wsQFgbQ3Q3QAAAAAAAAAAAA/d0KCrr/////IxIhMhMxQxNBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q1gYQGwvQAAAAAAAAAAAA///++7sKDe3/QyRCNCIyMiMy",towerb:"dnZndnZn+8vMAAAAdnZndnZnwLALsKAKoMAMwMAMwIAIgLALsMAMwMAMwMAMwMAMwMAMwJAJkLALsMAMzS3CzCzCyyvCzCyyvCzCzCzCzCzCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIiIiIiIiIiIiIiIiIiIiIiIiIiIigJAJkIAIgIAIgJAJkIAIgIAIgIAIgJAJkJAJkJAJkJAJkIAIgIAIgIAImTmTmjqTmDiDiDhzeDiTmDiTmTmTIiIiEiESESISIiIiIiIiIiIiIiIi/u7u7u7u7v7v/u7u7u7u7u7u7v7v/v7v/v7v/v7v/v7v/u7u7u7u7v7vmTmTmjqTmDiDiDhzeDiTmDiTmTmTZ1dlh1eFd1h1iFeFh1eFd1h1aFdl///////////////////v/u7u7v7////////////////////v/u7u7v7/mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEmEmUiUmEqUmkqUikmEmUiU////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mUmUmkqUmEiEiEh0eEiUmEiUmUmUiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mRmRmhqBiBhxeBhxeBiRmBiBiBiRiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////3g7g7g7g7Azg7Q3Q3g7g7g7g7Q3QiEiEiEqEqkqkqkmkmUiUmEiUiEiE8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAPmAiAiAhwdwdgZwdgZweAhweAiAiQAEAEAEAEAEAEAEAEAEAEAEAEAEAE////////////////////////////////////////////////////////////////////////////////////ATEDETATADADADEDETETETATEDETAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3//v/+///e7v6+2+u+7/7PvOzP///PzPzP/d/d/f293P2MyNhcx8xnxsYXx8x3t8dHt7uX2bk3UQWBuFhREAEQUREQAAAQEQFAAgAiQgIyJQJ1Nye1jFjcvY38FxGHWBjHF0FnFhbHJzJ3Rye3fbedOXndAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAm9l7N5e7vtvuvr7+797//+///d/d/f292d15t9c57/7PvOzPd7cXMXFHcjdStXUC2L3I/NxY/f/9///NYRZxx2dBEBEAQBAAARARAQFRFxGHWBjHdhfGzHzGd0fHzHy3AgASQQEyGFFYBRW4jcjNXIz9z8z/z8//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA383fvd3//8//////+s/6//+6qcp5t6c5ncl9N5e9///f/f3P3P2MuNhcdrcmMnIGcjdyt3cy/L/8///McReByHhREBEQUREAABAAAAAwBxB3NwfHdxfHzHzHjFjczY38FgGGWBi2AjAiAgIyfMd8N3e8z8z/z8//",mixed:"dnZndnZnzMzMAAAAdnZndnZn9fVf9fVfAAAAAAAA9fVf9fVfyMiMyMiMy7vLAAAAyMiMyMiM/v7v/v7v3//vmIiI/v7v/v7vAAAAAAAAAAAAERERAAAAAAAAUGAGgIAIy6uaQlI1gEAEcHAHh7fL////y6uqeChSzIx4////quru////y6uqvFy17p6Z////u/v/////y6uqvIzI/6+q////u/v/////y6uqzIzY/6+q////u/v/////y6uqzIzY/6+q////u/v/////y6uqzIzY/6+q////qvr/////y6tKzIzY/5+Z////UPD/////y6uqzAzQ/18F////qvr/////y6uqzHzX/5+Z////qvr/////y6uqzIzY/6+q////u/v/////y6uqzIzY/6+q////u/v/////y6u6zIzY/6+q////zPz/////y6vKzIzY/8+8////7v7/////y6vazIzY/9/d////////////zLzbzJzZ////////////////y7vLzKza////////////////////zLzb////////AIAI8PAPplYFERERcAAA8PAP8PAPgAAAUKBqERERAHAH8PAPcAAA8PAPaQlgERER8PAPAHAH8PAPAIAIBma2ERER8PAPYAAAAAAAAAAAAAAAESEiAAAAAAAAgIAIYHAHq6vaNSVCcHAHgEAE////h7fLq6vaUoJo////zIx4////qtrdq6vat7er////7p6Z////uvr/q6vaurrL/////q6a////u/v/q6vayrrL/////6+q////u/v/q6vayrrb/////6+q////u/v/q6vayrrb/////6+q////qvr/a6vayrrb/////5+p////APD/C6vawLDb/////w8A////qvr/q6vax7fL/////5+Z////qvr/q6vayrrb/////6+a////qvr/q7vbyrrb/////6+q////u/v/u7vbyrrb/////6+q////u/v/q7vLyrrb/////6+q////u/v/7///yrrb/////6+qAIAIsMAMlDQDERERcAAAwKAK8PAPcAAAUKBqIiIiAHAH8PAPcAAA8PAPaQlgERER8PAPAGAG8PAPAIAIBma2IhIR8PAPYAAAMyMiMyMiAAAAAAAQDLyrywuw8PAP8PAP////ERER8PAP8PAPIAAAAAAAAAAAACACICACAAAAAAAAAAIiIiIiIiIiebd5V3eJnbnNjJzt3b3979/92r3a/d2qp7pnpqZXzuy+i8vedYdFVHRFY1ZTpWUz2a35/9+p////7//vlll215dGYlYyQ2MyJlJWNSWma1bLrGzruVv577/ZdUe123uFMzNDRDRTWaVZNVWpz+z/r8///t/+7//uABABEDADMBABEAAAAAAAAAAAAAAAAAIiIiIiIiIi/+//7////u/u/v6+7e6tuuqd3u2+m9ve7+7/3+/v6r7q/u6a///P7Py/+++b2flbt9tnlrZHp5p3t6dHVjW2m1u2YjZyt2dSIzJjViZDMzNDRDRDNTNlRjaVv7vvnr7/e1fLvHzrZ0aXWWnXR0RnRkaXapZ6R2e6",sky:"dnZndnZn3NzdAAAAdnZndnZn08NMw8NMAAAAAAAAw8NM08NMhnZndmZmqIioAAAAdnZXhmZW3MzMzMzM/+/eh2eGy8vM28vMAAAAAAAAAAAAEQEAAAAAAAAAEFAFkJAJuqoKRDRDUBABcIAIIXF33d3duroLQzMzqioCzd3dIdHN////uroLiTmD3CwS////IfH/////uroLuxux/y8i////IvL/////uroLuwvA/y8i////IvL/////uroLuwvA/y8i////IvL/////uroLuwvA/x8h////IvL/////uroLuxvB/x8h////IvL/////uroLuxvB/x8h////IvL/////uroLuxvB/y8S////EvL/////uroLuxvB/y8S////IvL/////uroLuxvB/y8i////IvL/////uroLuxvB/y8i////EfH/////uroLuxvB/w8Q////uvr/////urrLuyvC/7+7////7v7/////urrLu3vH/9/d////////////urrLu6vK/+/+////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////u8vMu7vL////////////////y7vLu7vL////////////////7u7uu7vL////////AHAH8PAPplYFERERYAAA8PAP8PAPYAAAUKBqAAAAAHAH8PAPYAAA8PAPaQlgERER8PAPAHAH8PAPAHAHBma2AAAA8PAPYAAAAAAAAAAAAAAAIiIiAAAAAAAAYGAGYGAGurrLIiIiUFAFUFAF////////urrLdmZm////////////////urrLu6u6////////////////urrLu7vL////////////////u8vMu7vL////////////////y7vLu7vL////////////////////u7vL////////AHAH8PAPplYFISEiYAAA8PAP8PAPYAAAUKBqMiIiAHAH8PAPYAAA8PAPagpwEiIi8PAPAHAH8PAPAHAHB2e2IiIi8PAPYAAAAAAAAAAAAFAFAFAFAAAAAAAAAAAAAAAAAAAAAAAAERERERER/////////////////////////////////////////////////////////////////////////////////+//////8O/w///wD+D//w///+///////+//////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAoLALEHAHCrrLIxMhgIAIgCAC////AtLNCrrLYoKI////7Q0Q////AvLvCrrLpLS7/////w8g////IvL/CrrLsbHL/////x8h////I/P/CrrLsLDL/////x8h////I/P/CrrLsLDL/////x8h////I/P/CrrLsLDL/////y8i////M/P/CrrLsLDL/////y8i////M/P/CrrLsLDL/////y8i////MvL/CrrLsLDL/////y8i////MvL/CrrLsLDL/////y8i////IvL/CrrLsLDL/////y8i////IvL/C8vMsLDL/////y8i////IvL/C7vLsLDL/////y8i////IfH/AAAAsLDL/////y8iADADIBABAAAAAAAAEAAAUCAC8PAPQAAAAAAAEQEAADAD8PAPQAAA8PAPAAAAAAAA8PAPEDAD8PAPADADAAAAAAAA8PAPMAAA////M/P/D///wLDL/////y8iAAAAAAAAAAAQAQEAAAAAAAAAAAAAAAAAAAAAAAAA/w/w/Aygrg7wIxIhIhMhMxMx/////d29vu7/ZydidydydydyAAAAAAAAAAAAABABEAAAAAAAAAAAAAERERERIREhW7WLOFjLvrv+z7/+777//+//+7/r/v7LtbtFxLQ1////z//vi8hbNYV7QjRixkYS6877/++b///////vpVql6qp1UFUwc1MQBVBFFASVW1W7m1vrulvq7r7qq3r776/LMhNSdTUyS5RrFkbLv+v/n7//7+7/7+//AAAAABABEAAAAAAAAAAAAAAAAAAAAAERERERERER////7//////////v/v+u6vqu7/7fre3v///v7v7v/+/////v///f7f2/6+6r6upb2e15p9dZp6rH7KyHlTnV7Z21UDVgtlZQATBRVQVRFTFFVBSFWTW5i1vp373/79//a1bbvW3rWVWpWlrpR4R3V0env+vPjLzvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlQXAzQ3Q3Q2QEAEQEQEQEQAQt+fv7/////++VSZSZidiZyViAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnQ3Q3Q3AxQWQEAEQEQEQEQAQv//////v59e/ZydidyZyZidiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AxQWQnQ3Q3QEAAQEAEQEQAQ/u59e/v/////ZiZiZiZidiZyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q2QlQXAzQEAEQEQAQAAAA////+sp7fu7/dydyZyZiZidi",otowera:"dnZndnZn/PzPAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAYHAHcFAFubmLAAAAYEAEcHAHqsrMzKyaubm7MiIyqKiazMzM7f3v/u7eurrLeGiG7e3e/v7v////////urrLu6u6////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////u8vMu7vL////////////////yrrLu7vL////////////////3e3uu7vL////////AHA39fVvplYFAAAAYQEA9vZv9vZvYQEAUKBqAAAAAHA39fVvYQEA9PQ/aQlgAAAA9PRfAHA39PRfAHAnBma2AAAA9PQ/YQEAAAAAAAAAAAAAERERAAAAAAAAYGAGYGAGurrLISESUFAFUFAF////////u8vMd3d3////////////////yrrLu7u7////////////////////u7u7////////AIAI8PAPplYFECASYAAA8PAP8PAPYAAAUKBqIREBAHAH8PAPYAAA8PAPaQlgEhIh8PAPAHAH8PAPAIAIBma2ExMh8PAPYAAAAPAPAPAPAEAEAEAE8PAP8PAP8PAP8PAP////////ERERERERYlIVUlIVeHiXAAAAtsZsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wtgaQnQ3Q3QAAAAAAAAAAAA/d15e7v/////MxMxQxNBQxNBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q2AhgawvQAAAAAAAAAAAA///u6qqJje3/QyRCRCNCQyNC",otowerb:"dnZndnZn+vrPAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAcHAHcHAHx7eLAAAAIDADcHAHzMzMzMzMx7eLMyMyVmZmzMzM////////x7eLeWmGZ4d4////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////yLibi4vIh4eI////////////x7eLi4vId4eI////////////yrrLi4vIt7d7////////////yrrLm4vI7u7u////////////y7vLq6vK////////////////y6vKu7vL////////////////ZERUu7vL////////AHA39fVvUBABAAAAQQEA9vZv9vZvYgIAIFAFAAAAAEA09fVvUAAA9vZvBgZAAAAA8vIPAAAg9vZvAGAGBARgAAAA8PAvAQEAAAAAAAAAAAAAAAAAAAAAAAAAcHAHcGAGeoqoAAAAUFAFIDADusrMzLy7e4vIMyMiurqbVWVW/v7/////e4vIl4do7u7+ZnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////jIzYyLiL////dnZ3////////fIzYyLiL////dnZ3////////v8/8yLiL////dnZ3AAAA9/d/ZwcAAAAAYQEAAHA39/d/ABABAHBnAAAAAHAnYQEAghIB9vZvewtwAAAA8/NfAJBJ9fVvAIAoBmbGAAAA9fVvkxMB////////////jn7n9/d/////UEAEUVEViXmXAAAAtbVbICACAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///e7v6+2+u+7/7PvOy///+/u/u//d/d/f292/2LuNhbtbtVtbUFx7yHuMg3t7un2rpnQASAuEhQAAAAUAAAAAAAAAAwAwAzMwNjNAOEaDi0i1jbvY37BQCFWAi1BzBXBQW3N2OHODi3jbitaordAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA393frd3//t/+///+6977/++rutt6p7dqrdqdaamt///f/f2/2/2LqNhblak1Y5MFc2eDqHgz/K/s/v68UAWAuFhQAAAAUAAAAAAAAAAwBQB1Nwe1VQW1u1u1i1jbvY37BQCFWAilAzAzAwNjfLeMOHisv7vvvr7/",mall:"dnZndnZn7OzOAAAAdnZndnZnBgZgBQVgAAAAAAAABgZgBQVQEbHLvPz////////v/v4P8PDv/v7//////8+8yxsRKjrDzT3T3T3T3T3DyjojkjuTqzmjCToDujyznDKT////////////u6vK////////QpJpRjYjAAAAAAAAZmZWt7d7uztDM8PMDg7gdXVX/v7vqqqqdqa6doZoiHiHMzND/Oy+mmp2MDBTSztziIiINCRCeXmnq6u6NzezRUUEiIiIJDRDenq3q6u6h1dVumpWiHh3NTVT3OzOVpaZ////tMRM////EUFE4eG+7NwNg2M2lXVX78/sAAAAgoI4MkI0c1M1c4NIz8/sAAAAdIQ4ISECc1M1Y4NIj5/5AAAAhIRIICASg1MlU4NIr7/7AAAAg4NIIRERg3NXMoJIv7/7AAAAhIQ4ISEChZVZY4NI3+/uAAAAdHRHUzMTg5NJhTUj+/v/AAAAhpZphIRYg4M4c4NY////AAAAlpZpdHQ3gpI5hIRo////AAAAlpZpYnI3g5M5hIRo////AAAAlpZpZHQ3g4M4hIRo////AAAAlpZpdHQnIXFHhIRo///PAAAAloZohIQ4UzMDcGBW2dmtAAAAdnZnMDADdTUDQFBVr6/6AAAAdnZnAAAAZCQCIGBWf3/3AAAAdnZnAAAAdTUDMGBmn5/5AAAAdnZnAAAAZXUHMGBW2uq+AAAAdnZnMDADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmQmwuAjQ3Q2QEAEQEQEQEQAQqEijqrr///+qRCRCRCVCVSRSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnQ3Q2AiwuQmQEAEQEQEQEQAQr///+ZmjqDirZSZiViNSMyUyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AzQ3Q3Q3QEAEQEQEQEQAQ///v7v7/////ZiViZSViZSZiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3AzQ3QEAEQEQAQAAAA////////////ZiZiZiZiZiZioJAZkVEVUREBEEAkQpJplqYKAAAAAAAAAAAAAAAAAAAAAAAAnZndnZ3d2Z2529uJlplWhZUmZ5Y3I2NHeZdpRnaZu4vL3Lyr2t2KmNhqZJZERGQkMkMSITECUyVjhlZDUhVyp1diIBIwYyMgARARIQEBExEjAhJDNRN1RzelemfKrHzaNCOEaDiUEgFCJBRCI0ITASEje6drRnaLoKAKoEAUQTETMVE1U6MKoKAKAAAAAAAAAAAAAAAAAAAAAAAAzqzerc3e6q7K3Oyqp6pXpaU3eKdINHRYjKiMWIisy6zL3Myr2t2KqNhahqhGVIQmQ1QjMkITVDV0p1dEUyVzp1dTMCMwUzMgASAhIgIREiEyExNCJSJ1RyelelfKrHzaNiOGWDimIxJDJCRTNEMkEjI0e6d7R3ertKQaoWEGYDATMVEVUZEpkrJLAAAAAAAAAAAAAAAAAAAAAAAAzrzenc3e7L7s3u7Mx7yHyMhneLdIZHRYjLiMWIic7c7d3e2t292LmNhrhZg1U4MlQlQyY0MihmimyopmYyaDqGhjMCMgYjIgASARIQEhFSE1IxNlViWWaVmmi2jbrY3bJSKFaCiVEiEyIxNSNmM2IzNmnamtaprN",h2:"dnZndnZnzd39AAAAdnZndnZn////D/////////////////////////8P//8PAPAP+//7//8L8P/ADPygCgCqCgo6/A8M8PCs//+v+voPUzXTDV2jMTMxozMxEzEzMxOjNjO2qzsGZTYFAGAF0K3wD9/wOjPKrDwKPKOsOjoMvwsPoLD/CwCrCgr7V1cFUJC5m6vqrr77v6/6r7/7v7/7v7/7v7/7v7/7v6/6r7/7v6/6r6/6r7/7v7/7v6/qrp7JnFwFUFB1RTVTNVWVWTmjOkq0S0ukSiqyKyuyK1u1WyuyK0u0SyuiKlq1WxuhGiqiKkq0S0u0S0ukSlqVWSlSJUVUdHQ3c3NXdXU3c3NHdHRHdHQncnIncnJXdXUncnJHdHQncnJXdXUXcXEncnJHdHRHdHRHdHRXdXUncnJHJ1d1VydyJ0d0R0d0RydyJzdzNzdzNydyJ2d2ZydyJ0d0RydyJ0d0R0d0RydyJ0d0R0d0RydyJ3d3dydyIpJZldUt0vJP9ORO5PQv8vI/8/M/8+Mu4vJv9vYv8vJP9PQv8vJP9ORO5PQv8vJP9ORO5MQswpJ5lycicgKQCbnbve3+7//v/v7////////////v/v7////////////////////v/v7//////+/u7s7MzAyQCXknAAAAABABEFAFUDADMAAAIiIiIyMiIiAAAAAAAAAAADADMFAFUBABEAAAAAAAIyMyMiIiIiAAAAAAAAAAQFAFUAAAAAAAAAAAAEAEMyMiIiIiIyAAAAAAAAAAQAAAAAAAAAAAAFAFUEAEMyMiIiIyMyAAAAAAAAAAr/r/D6///////////////////P/8//8MyvwqAsIK//////8P8P+wC/uQJgJWBSU2/Q8N8PCt//////8Pk0mjCpqTMUMxkzMxE0EzMxOjOkPKrDwKqUoJAKAJoJrwD6/wNjO2mzsGPaNdNTUNzwwPoMD/DwD/Dw//v7/rvq7ara3ara3arZ3pnq7qrq7qrp65m1sFUEB0R2cGYKC6q5v5n6/6r7/7v7/7v7/7v6/qrr77v7/7S0u0S1ulWkqkSjqjOlqVWSmiKhqhGlqVWQlQBVVFVBRhFlalWiqSKTmjOkq0S0u0S0u0S1ulWjqzO0u0dHRHdHRXdXVHdHQ3c3NXdXUncnIXcXFXdXUHcHBXdXUXcXFXdXUncnI3c3NHdHRHdHRHdHRXdXU3c3NHJ1d1VydyJ0d0R0d0RydyJzdzNzdzNydyJ1d1VydyJ0d0RydyJ0d0R0d0RydyJ0d0R0d0RydyJ3d3dydy4vJf9fUv8uJO5NRN1PQv8vI/8+M+48MswqJapSUiIpJJlOQu4vJP9ORO5PQv8vJP9PRP9OQu4vJ/9+cu/u7+79/939/t3t7d3e3+7+/+7+/u7r7LvAygCnoncgKQCbnrvv7////v/v7//////////+/u7v7////vAAAAABABEFAFUDADMAAAIiIiIyMiIiAAAAAAAAAAADADMFAFUCACIAAAAAAAMzMzMzMjIzAAAAAAAAAAQFAFUAAAAAAAABABEEAEMzMzMzMzMzAAAAAAAAAAQAAAAAAAAAAAAFAFUEAEMyMiIiIyMyAAAAAAAAAAVlZlVFR1AAAAAAAAVlZlVlZF////7v7/////qZmp/////8/Md2dmd3d3d2d2MzND3OzOVmZmguJu5tbN3IyIiAgAAAAAAIAoeXmXl3dnZnZ3dWd2Z2ZmVmVWB1e1W+u+65uZmQkAAAAAAABwipq5upqZmJiJVUVUVUVURUVE9uZe5YUYgdFt1vZv9vZP9PQ/8/NP9PRvzAzAzAywuwvAywvAAAAAAAAAAAAAAAAA/////////////////////////////////////////v/+///O//////8P///v/v4P//////8P///P/PzPkAngzp4AAAAAAAAAAAAAAAAACgDqDg7KqQqJyKjJ7w7/z+//DwD/Dw//DwDvDg7/787/D+//jsjOzIz+9uZe5YUYgdFt1vZ/9+de5YUYgdFd1fVvzAzAzAywuwuwuwvAAAAAAAAAAAAAAAAAz/z/v8///////////////////v/+///O7P6MyOi8/v/+///O///fvf0PibiJyIgJ/s/+//8O///P/PzPkAngzp4AAAAAAAAAAAAAAAAACgDqDg7KqQqJyKjJ7w7/z+//CQDZDQ25DgCOCAjO787/D+//jsjOzIz+9vZv9vZv9vZ/9/d/9+du5pYZkdFt1vZvzAzAzAywuwuwuwvAAAAAAAAAAAAAAAAAz/z/z8///////////////////v/+///O7P6cyenM///////////vzv4PmcmZyZkJ/8////8P////////8A/w//8AAQABAAABEAEAABAADwD/Dw///w///////w//////CQDpDg7JDwCfCQnP////D///////////oKAKoKAK/9/NAAAAkHAHoKAKoIAIoKAK////AAAAoKAKoKAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArQ3Q3Q3Q3AygAAEAEQAQAAAA7v7//////v7vZididydydyZyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzQ3Q2grAzAzAEAAQAAAAEAAQ/////f3f3f3/ViVSVSZSZiZi",rcenter:"dnZndnZn3+/+AAAAdnZndnZnBSVSVVVl////AAAANTVzVlZl////hYWI//////////3/zf/PNkZkMxMh////AAAANydCRUVk////hnZn/v7//v7v7/nrab5r7s68M4N4C/v/IoJomenucoKYwHAHcBABEIAIgMAMqZmJiZmpAAAAAAAAwJAJkBABEFAFUMAMMiISESEyAAAAAAAAAIBIpsZ87d0NAAAAkhIRloZYAHBHcQEA0NANAAAAABARppZZAJBJghIB0NANAAAAABARpqZqprZrgxMB0PDfAAAAAKBKp7drggIAx8d83w/QAAAAxsZ8AIA4ggIAAJBJDg7QAAAAx8d8ABABkhIBAIBIDg7gAAAAx8d8ABARtrZbEJBJDt79AAAAx8d8ghIRtLRb2OiO////ERER6OiO5+eOtLRbo7Nb////ERER6OiO2Oh+6OiOtLRb////ERER6OiO6OiOcZFJpqZa7Oy+AAAAtqZac3NHt7d7urqr////ERER2sqssLALx8d8YKBq+/vPAAAAx8d8tqZK29u9ybmr////EREB29u9sMAMAAAAAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAvQ3AyAhgawuwEAEQAQAAAAAA7///+uqurf3vZjZjVjVTVTZTABABEBABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAuwuAiAjQ3Q2wAAAAEAEQEQAQ3f2uq9v////fVTRTVDZTVjVTpqZ6p5dZlZV5l4dIhHQncqJqAAAAAAAAAAAAAAAAAAAAAAAAvuu+e7vu7+7/7+/v/u/+7//e6+672+uLu+t7h7d7/e/d7f2tu+trdrZrc3dDhHQTtoum2rpW+9/L7PybUxWDqFhjMBMgYjIQAhASEQFSJRJ1VyeVVRWVmVmli2jbrY3rIxJjZiZzFlFGFBSGe5erWnrbnanNnJzt",obs:"dnZndnZn/d39AAAAdnZndnZn29ut2tqt2tq928usytqt2tq928u8y9ud2cm8y8usytqt2tq97g7g7Q3Q3Q3Q3Q3g7g7Q3g7gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////////////qQmQmQmAiQmAiQmAiAiQmAiQmQmg7Q3g7Q3g/Q7w7g/g7w/g/w7w7g3g////////////////////////////////////////////////////////7Q3Q3g7Q3Q3g7AzQ3g7Q3Q3g7Q3g7g3g7Q7g7g7g7g7g7g7g3g7Q7g7g/////////////////////////////////////////////////////////w/w/w/w/w/w/w/w/w/w/w/w/w/wmimSmSqSqiqiuiqyqimiqSmimSqS8PAP8PAP8PAP8PAP8PAP8PAPAAAAAAAAAAAAMzMzMzIzMjMz///////////////////////////////////////////////////////////////f/////////////////t/+///+4N7g/u7QDtDu3g7+797//+///9//////////////797//+//7/7/3+//////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3////////////v/v7v///f7f3P///PzPzP///f/f3P3P2MyNhcx8xnxsYX2M2469tY7O7c/e2cYQaByGhREAEQUREQAAAQEQFQBQBlVgaVVgWmmlrGjFjczY38FxGHWBjHGFFoFhbIbJa8W2vsr8rfna3/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3v3OnNzu7/7/7+/////////////f/f3P/f+tyvqd///f7f3Py+xrlsZbpZplxqYF2M3I/NxY/f/9///NYRaByGhREBEAUBAAARARAQFRFxGHWBjHdhfGzHzGi1jbzY3rBQBlVgaVGFFoBhbIjcjNXIz9z8z/z8//yMiMyMiMyKhqppZZlbV7t8eMAAAAAAAAAAAAAAAAAAAAAAAA3/3fvd3//////////v/u/v7e7v6+2+ue7f6tmuq9///f/f2/2/2LuNh7prpmlqYmt5un2rpX7d79/++9czeDuHhzMDMwczMgAzAjIgJTNzOHWDi3dze3u3u3i3jbvY37NiOGeDi2J1JnJiaXjbitWordv7v/v7//ppZZlaV6p8eMyMiMyMiMyKhqAAAAAAAAAAAAAAAAAAAAAAAA/v/evf3e7/7v3u7v////7//////f/f2///+/u/u/7O682+uc2t2KuNhat7t3t7c32L24+9t4/f/d7f29YiaCmGhSICIwUyMwAyAzMwNzNiOGeDi2ZiaWuWmWili6m4vaNzOHWDi3OHN4Nze4jbi9e4v9nJncvZ3s",bus:"hoZohoZo3d3dAAAAhoZohoZozPz//////////////////8/MzHx3dwcAAAAAAAAAAHB3d8fMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzPz//////////////////8/MzHx3dwcAAAAAAAAAAHB3d8fMzc3s7s7s7c3My8uckMCcm8vMhyqCiiqCmieSZyNiAyMCUydSzPz//////w8AAPD//////8/MzHx3dwcAAAAAAAAAAHB3d8fMeBiRkBCRmBhhZBQhIBAxNhZxdhlxCRoBmheRZxJhAhIBQhZBzPz//////////////////8/MzHx3dwcAAAAAAAAAAHB3d8fMeCiiqCiiqSlydCQyMCBCRiZy3M7c7s7s3szcvMm8CckMucy82dmd2dmd////IxMh/PzP/PzP0AAQAdEN0AAQAdENcABgYABwMzMzMzMz",bike:"dnZndnZn/f3/AAAAdnZndnZn7v7v/u7u////iYmo3NzN////UGAGYMAMwLALsFAFAAAAAAAAAAAAAAAAUJAJkMAMwHAHcFAFAAAAAAAAAAAAAAAAV1c1U4OIiMjMzJyZmQkAAAAAAAAAAFB1m4uooIBYUIBoaIiYhmmGmWeWV2RWNGY2idnd3a2aqVk1U3NndgYAAAAAAAAAAICYm5u5u5uZmJh5eJiZhnaHhnaHRnVHRXZHd5eJmbm7ioqoAQEAtLRLlHQXlpZ5y8u8d3d3AQEAxMRMo6NKRkY0Q3Nndtbd3Z2ZmQkAAAAAAAAAAEBkd3eHh3dXVHRHRHR3hmmGiWeGV2RWNGY2idnd3a2aqUk0Q3NXdQUAAAAAAAAAAICYeGiGiWlmY2M2NGR2hXaHhnaHRnVHNXU3d5eJdoZ4emqWEQEApKRKtLRbhoZomJh5ZmZmEQEAxLRLo6NaVjZDNHRndtbd3Z2ZmQkAAAAAAAAAAFBlaGiGh2dWVGQ2NGRmhXmHiXeHV3RXNHU3iMjMzJyZmTlDNGRGZAQAAAAAAAAAAICIeHiXmHhnZHQ3NXV3dnZ3dnZ3RnVHRXZHd5eJd5d5imqWEQEApKRKtLRblZVph4d4ZVVVEQEAxMRMk5NZZzdTNYV4h9fd3Z2ZmQkAAAAAAAAAAGB2aGiGiGhmZGQ2NGRmuYq4CoYIBoYIdol4h9fd3b2rujpDNHRXdQUAAAAAAAAAAIB4eHiHiHhnZHQ3NXV3qIuoq4ioeId4d4h4upqZd4d4e2u2EQEAlJQ5cZFZurqrh5d5d3d3EQEApKRKk5NZ4OAO4OAO////AAAA4OAO0NAN3AwAANDNCAiQISES3NzNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3////////////////////f/f3P///PzPzP///f/f3P3P2MyNhcx8xnxsYX2M24+9tI/f/t/v7NYRaByGhREBEQUREQARAREQFBFRGFSBjFVhXGzFzGjFjczY38FxGHWBjHGEFoFhbIjci9S4v9z8zvzs7/",ev:"dnZndnZn7///AAAAdnZndnZnUEAEcHAHz8/8AAAAcHAHUEAEUFAFMFAFv7/7AAAAcHAHUFAFcHAHMFAF39/9AAAAcHAHYFAFoKAKoKAKZWVWAAAAkJAJ0NANqamamqq6AwMwERERmqqaAAAAoKAKkIAIZGRWAAAAkJAJ0NANqqqqqpqZAwNAISESqqqqAAAA////////////vLzL/e3u////cIAIgOAO4PAP8HAHAAAAAAAAAAAAAAAAcPAP8NAN0IAIgHAHAAAAAAAAAAAAAAAAhXVXqKh6z7/7AAAAqKh6hZVpmJh5urqrz8/8AAAAsLALkJAJqKh6lJRpz+/+AAAAp6d6dYVoubmbiKiK7+/+AAAAsLALkIAI",tram:"hoZohoZo3d3tAAAAZHRHhoZo/v7v/v7v////mZmZ7e3u/v7vAAAAAAAAAAAAAAAA////////AAAAAAAAAAAAAAAAAAAAAAAA////////AAAAAAAAAAAAAAAAAAAAAAAA////////AAAAAAAAmKiKmJiZdGQ2EREReHiX29u9dnZndnZn3u7uAAAAQGAmYGAmdnZndnZn7u7+AAAAcHAnQGAmZmZmZmZm7+/+AAAAZmZmUlJFyMiMyMiMqprJAAAAyMiMqLiLZmZWZmZWZ1d1AQEQy8u8qamq3NzN3NzN////RERE3NzNusrMcIAIcIAI////IjIj4OAO0NAN7u7u7u7u////iIiI7u7u7t7tgHAHcGAGYEAEQJAJkKAKoIAIAAAQEQEAAAAAAAAAAAAAAAAA2Y25q9u5lYmVuZl1VYU1c1MlWoVaJVWarYqtmqqtl3mnupp3uLuIqLhYp6pnlqY3VZU1I1M1NCNUdTVkUhVidlZSIBIgUiIwARAhMgIxFRE1MxNlVRV1Z1d1aFaoemq4JzKHWCinJTJlNiaVNGM0MzMkd3dXZXV3oKAKoJAJkFAFUFAFUHAHcKAKAAAAAAAAAAAAAAAAAAAAAAAAiVipeoqpllmmqpqmZVZFpGRVVlU2U1NGaFZ4R2d4q6qrqqqrqqp6d6dadXdFRHQlMkMyUzNCRlSmqkqGcydjpnZTMCMgUjIgAiAiIgJCJiJGRCSGZya3i2unalaqqmqqJSJ1Vyd1IkJCJCRCRoQ2Q0NWu6urirqr",metro:"dnZndnZn3+/+AAAAdnZndnZnRkYUQ0NkAAAAAAAARUV0QEBU/v7v/v7v////h3eH/t7d/v7vISFCQ0M0AAAAAAAAIREBRUVUQkIEICASAAAAAAAAEBAxQEAEISESRkZkAAAAAAAAREREEBAhRkZkIRFBAAAAAAAANzdzIREBZTUzM2Nmipq5AAAAYIAoAAAAYGAGYFAFrLzLAAAAcHAHAAAAUFAFQGAGy8vsAAAAMGAGABABUEAEUBABsODuAAAAUGAGEBAB8AAAAOAO4AAAAPAPAAAAAAAAAAAAAAAAqdnN3Pz//////////////////////////////+/u7r7LvKya////////////////////////7f/v////////7/7v7v3v3f3fd2d2ZmZ2d2d2dmZ2/////+/u3d3d3d3dAAAAEiIi3c28Z3eHx6dqpnZHdIRYhbV7t8eMyMh8AAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///u7v7e7e3O7/6/y+u///+/u/u//e/N/Py92/2LuNh7t7t3t7c3t7uHyLhH2M2469toYiaCuGhyICIwcyMwAiAyMwNCJSJVRSVlViWGaFi2i3jLvIz7NzOHeDi3N0N3Nze3WGWISFjIjbi9a4vtyLiLuJhZlXUncoJYhbWLuMiMAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///+7f7N/Oyt3f2dqdmd3/2fmdm////f/f2/2/2LuNh7l7lnlpY3lZl1p5dFyazJ/MyJcyeDuHhzMCMwczMwASAhMgJBFSFVRRWFVyWnilq3i3jbvY37NzOHeDi3JUJlNiaVWYV5R1epr7rPjKz/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v/OvPye7v5eleW+7/7vvu7////f/f2///+/u/u/VLU0k1NEx5x3t8c3tbtVtbUF2L24+9tY7f69u+utIAIQQSEwAAAAMAAAAAAAAABQBACEWAikQgRyp0dCFzE3QxOXBQB1Nwe1CFBYBQW4jai9W4v9dEe0q3u0lpZpY3NXuOjOAAAAMmJWlpZp",avemid:"hoZohoZo////AAAAhoZohoZoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3////////////////////f/f2///+/u/u////f/f2/2v16t9dKtbtVtbUF1723+9tX/f/9//+9UAVwt1dAAAAAQAAAAAAAAABQBQB1Vwe1VQW1u1u1ekfavX36BQB1Rwe1B1BXBQW3fbe9W3v9v7v/v7//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3////////////////////P/Py///+/u/u////f/f2/2/17t9dbtbtVtbUFx7yn+spH/P/8//+8UAVwt1dQAAAAUAAAAAAAAABABQB1Rwe1VQW1u1u1e1fbvX37BQB1Vwe1B0BXBQW3fLesSnr8v7v/v7//d3dnd3d3////AAAAd3d3d3d3d3d3ZnZn////AAAAd3d3d3d3",roadc:"dnZndnZndnZndnZndnZndnZndnZndnZndnZndnZn////////////////////AAAAAAAAAAAAAAAAAAAA",avec:"dnZndnZndnZndnZndnZndnZndnZndnZndnZndnZn////////////////////AAAAAAAAAAAAAAAAAAAA",hwyc:"dnZndnZndnZndnZndnZndnZndnZndnZndnZndnZn////////////////////AAAAAAAAAAAAAAAAAAAA",curvk:"YHA3hoZo////AAAAhoZohoZoYHA3gmIG////AAAAhoZohoZoYHA3gmIG////AAAAhoZohoZoYHA3gmIG////AAAAdoZohoZoYHA3gmIG////AAAAdoZohoZoYHA3gmIG////AAAAdoZohoZohoZogmIG////AAAAdoZohoZo",curvb:"d3d3d3d3////AAAAUGBmd3d3d3d3d3d3////AAAAUGBmd1cFd3d3d3d3////AAAAUGBmd1cFd3d3d3d3////AAAAUGBmd2cGd3d3d3d3////AAAAUGBmd2cGd3d3d3d3////AAAAd3d3d2cG",curvm:"hoZohoZo////AAAAUGBGhoZohoZohoZo/Pz/AAAAMGBGgmIGhoZodoZo7e3OAAAAYHBHgmIGhoZodnZnv8/8AAAAYHBHUkIEhoZodnZn////AAAAhoZocmIGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///frf3////////////////////f/f2///+/u/uv///f/f2/2/17p9dLtKtEtLQE1723+9tH/f/9//+9QARgtkZAAAAAQAAAAAAAAABABAB0Rwe0RASkukq0a0bbvW37BAB0RwekB0BHBAS3fbe9S3v9r7r/v6//",curvd:"d3d3d3d3////AAAAZnZ3d3d3d3d3d3d3////AAAAZnZ3d3dnd3d3d3d3////AAAAd3d3d3dn",over:"/v7v/v7vuqrKmZmZ/v7v/v7vx8eM/v7v////iFhl/v7v/v7v/v7vx8eM////VnaH/v7v/v7vV1d1V1d1////IiIiZ2eGZ2eGAwNABARQBQVQBQVgBgZQBQVABARABAQwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgZQBQVABARABAQwAwNABARQBQVQBQVgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",overp:"/v7v/v7v////mZmZ/v7v/v7vBARABARABARABARABARABARABARABARAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",overl:"/v7v/v7v////qqqq/v7v/v7v",overr:"dvbv/n5na2vGCQmgUlIlX2/2oNCN/69q////CgqgcHAH////pvb/2YkI////CgqgcHAH////ZrZ7p2dmUFAFAAAAMyMyx8d8",purify:"dnZndnZn/f3fAAAAdnZndnZnQFAFUIAIgJAJkHAHcLALsMAMwMAMwMAMwMAMwMAMwMAMwMAMwIAIgEAE3f3//////////////////////v7fAAAAAAAAAAAAAAAAAAAAAAAAAAAAU2NGZJR5l5d5l6dqprZ7t7d7t8d8x8d8x8d8x8d8x8d8x7drtoZohlY1////////////////////////////EiESESESESESESISIiIiEiESISIicJAJkMAMwMAMwMAMwMAMwMAMwMAMwMAMwLALsJAJkFAFUGAGYEAEQHAH/////////////////////////v7/AAAAAAAAAAAAAAAAAAAAAAAAAAAAdaVqpsZ8x8d8x8d8x8d8x8d8x8d8x8d8x7d7t5d5l4dohoZohnZXdXVX////////////////////////////EiESESESESESESISIiIiEiESISIiEiIiNzdzAAAAAAAANzdjESFCusq83d3d////ZVVF3d3dy8vMABAREZGJmPjf/f1v9sYswmIGYBABEAAAiJiZmpqpqpqZmJiJABEBERERERERARAB9PRv9vZ/9+du5tYt0sIMwNAN0OAe4fFP////////////////AAAAAAAAAAAAAAAA",dashh:"d3d3d3d3////AAAAd3d3d3d3",cline:"d3d3d3d3////AAAAd3d3d3d3",stopl:"d3d3d3d3////AAAAd3d3d3d3"};var Q=n=>document.querySelector(n),Kc="ecocity-v4",ge=Math.PI,I=null,q=null,fe="menu",ze="hand",dn="",Pe=1,ur=!1,Os=new Uint8Array(4356),Hs=new Float64Array(4356),fr=!0,Ve=!0,ei={first:"",now:""},ni=Q("#c"),fn;try{fn=new Lc({canvas:ni,antialias:!0,powerPreference:"high-performance"})}catch(n){throw Q("#load").textContent="\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uD654\uBA74\uC744 \uCF24 \uC218 \uC5C6\uC5B4\uC694 (WebGL \uAEBC\uC9D0).",n}var $h=Math.min(window.devicePixelRatio||1,1.25),fo=3;fn.setPixelRatio($h);fn.shadowMap.enabled=!0;fn.shadowMap.type=er;fn.shadowMap.autoUpdate=!1;fn.toneMapping=Xa;fn.toneMappingExposure=1.18;var Je=new Hr,pn=new Rn(32,1,1,700),pM=new Rt(9425151),mM=new Rt(11643026),gM=new Rt(14542832),xM=new Rt(858678),Wc=new Rt;Je.fog=new Da(9425151,40,110);var qh=new Qr(16777215,9413242,1.5),Zn=new Wr(16773328,2.6);Zn.position.set(-16,14,10);Zn.castShadow=!0;Zn.shadow.mapSize.set(2048,2048);Object.assign(Zn.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:1,far:70});Zn.shadow.bias=-4e-4;Zn.shadow.normalBias=.02;Zn.shadow.camera.updateProjectionMatrix();Je.add(qh,Zn,Zn.target);var If=1e9,Tf=1e9,tu=Oc%3*22+22/2-66/2,eu=(Oc/3|0)*22+22/2-66/2,_t={tx:tu,tz:eu,d:34,yaw:ge/4,yawTo:ge/4,pitch:.74};function zn(){let n=Math.cos(_t.pitch),t=Math.sin(_t.pitch);pn.position.set(_t.tx+_t.d*n*Math.sin(_t.yaw),Math.max(.7,_t.d*t),_t.tz+_t.d*n*Math.cos(_t.yaw));let e=Math.round(_t.tx/5)*5,i=Math.round(_t.tz/5)*5;(e!==If||i!==Tf)&&(If=e,Tf=i,Zn.target.position.set(e,0,i),Zn.position.set(e-16,14,i+10),fn.shadowMap.needsUpdate=!0),pn.lookAt(_t.tx,0,_t.tz),Je.fog.near=_t.d*1.15,Je.fog.far=_t.d*(3.6+(1-t)*9)}function al(){let n=innerWidth,t=innerHeight;fn.setPixelRatio($h),fn.setSize(n,t,!1),pn.aspect=n/t,pn.updateProjectionMatrix(),Ve=!0}addEventListener("resize",al);var un={uNight:{value:0},uAmt:{value:0},uSnow:{value:0},uSeason:{value:new Rt(16777215)},uT:{value:0}};function sp(n,t){let e=new tr(n);return e.onBeforeCompile=i=>{Object.assign(i.uniforms,un),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fx;varying vec3 vFx;varying vec3 vW;uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFx=fx;
#ifdef USE_INSTANCING
transformed.x+=sin(uT*1.7+instanceMatrix[3].x*1.3+instanceMatrix[3].z*.7)*.04*fx.y*position.y;
#endif
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFx;varying vec3 vW;uniform float uNight,uAmt,uSnow,uT;uniform vec3 uSeason;`).replace("#include <color_fragment>",`#include <color_fragment>
`+(t?"diffuseColor.rgb+=.03*sin(vW.x*5.+uT*1.7)*sin(vW.z*4.-uT*1.3)+.02*sin(vW.z*9.+vW.x*3.+uT*2.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.86,.95),uSnow*.35);":"float lum=dot(diffuseColor.rgb,vec3(.4,.9,.3));diffuseColor.rgb=mix(diffuseColor.rgb,uSeason*(.8+lum*.7),vFx.y*uAmt);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.94,1.),vFx.z*uSnow);")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vFx.x*uNight*vec3(1.,.74,.36)*4.2;`)},e}var Bo=sp({vertexColors:!0}),rp=new Rt,vM=n=>{let t=atob(n),e=new Uint8Array(t.length*2);for(let i=0;i<t.length;i++){let s=t.charCodeAt(i);e[i*2]=(s>>4)*17,e[i*2+1]=(s&15)*17}return e},he={},ap={},dr={car:70,busv:16,tramv:8,person:44,rider:24,smoke:110,bird:14,boat:4,blade:256,hill:40},wo={car:1,busv:1,tramv:1,person:1,rider:1,smoke:1,bird:1,boat:1,blade:1},MM={hwy:1,hwyl:1,brtl:1,zebra:1,rotc:1,road:1,ave:1,avemid:1,dash:1,path:1,curb:1,smoke:1,bird:1,lamp:1,car:1,busv:1,tramv:1,person:1,rider:1,boat:1,hill:1,wetland:1},yM=new tr({vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1});function nu(n,t,e){let i=new Cs(t,n==="smoke"?yM:Bo,e);return i.count=0,i.frustumCulled=!1,wo[n]&&i.instanceMatrix.setUsage(Rc),i.castShadow=!MM[n],i.receiveShadow=n!=="smoke"&&!wo[n],he[n]=i,Je.add(i),i}var Gh={};function iu(n){if(!Gh[n]){let t=Gh[n]=Qc(Fe[n],Vh[n]&&vM(Vh[n]));t.computeBoundingBox(),ap[n]=t.boundingBox.max.y}return Gh[n]}for(let n in dr)nu(n,iu(n),dr[n]);function _M(n){let t=he[n],e=nu(n,t.geometry,t.instanceMatrix.count*2);return e.instanceMatrix.array.set(t.instanceMatrix.array),t.instanceColor&&(e.setColorAt(0,rp.set(16777215)),e.instanceColor.array.set(t.instanceColor.array)),e.count=t.count,Je.remove(t),t.dispose(),e}var di=new Cs(new Ui(.07,.07,.07),new oi,260);di.count=0;di.frustumCulled=!1;di.instanceMatrix.setUsage(Rc);Je.add(di);var Ji=new Te,Ze=new k,Xi=new ai,ji=new k,op=new k(0,1,0),EM=new k(0,0,1);function ye(n,t,e,i,s=0,r=1,a=r,o=r){let A=he[n]||nu(n,iu(n),48);if(A.count>=A.instanceMatrix.count){if(wo[n]||n==="hill")return-1;A=_M(n)}return Ze.set(t,e,i),Xi.setFromAxisAngle(op,s),ji.set(r,a,o),Ji.compose(Ze,Xi,ji),A.setMatrixAt(A.count,Ji),A.count++}var se=n=>n-66/2+.5,Rf=new Pn,ho;function Ap(){let n=[],t=[],e=[],i=[],s=(l,u,h,d,v,_)=>{n.push(l,v,u,l,v,d,h,v,d,l,v,u,h,v,d,h,v,u);for(let p=0;p<6;p++)t.push(_.r,_.g,_.b),e.push(0,1,0),i.push(0,0,1)},r=new Rt(9687669),a=new Rt(9095788),o=new Rt(14274458),A=new Rt,c=l=>{let u=Math.max(0,Math.min(65,l));for(let h=0;h<66;h++)if(I.ter[te(h,u)]===1)return h;return 0};for(let l=-34;l<66;l++)for(let u=-34;u<100;u++){let h=u>=0&&l>=0&&u<66&&l<66;if(!(!h&&l>=63)){if(h){let d=te(u,l);if(I.ter[d]===1)continue;let v=!1;for(let[_,p]of qe){let f=u+_,M=l+p;f>=0&&M>=0&&f<66&&M<66&&I.ter[te(f,M)]===1&&(v=!0)}A.copy(u+l&1?r:a),v&&A.lerp(o,.45)}else{let d=c(l);if(u===d||u===d+1)continue;A.set(8438372),u+l&1&&A.multiplyScalar(.97),(u===d-1||u===d+2)&&A.lerp(o,.4)}s(se(u)-.5,se(l)-.5,se(u)+.5,se(l)+.5,0,A)}}for(let[l,u]of[["position",n],["normal",e],["color",t],["fx",i]])Rf.setAttribute(l,new cn(new Float32Array(u),3));ho||(ho=new We(Rf,Bo),ho.frustumCulled=!1,ho.receiveShadow=!0,Je.add(ho))}var ca=sp({color:5093608},!0),su=new We(new jn(134,134).rotateX(-ge/2),ca),cp=new We(new jn(1400,700).rotateX(-ge/2),ca);cp.position.set(0,-.07,66/2-3+350);Je.add(cp);su.position.y=-.07;su.receiveShadow=!0;Je.add(su);var ru=new We(new jn(1400,1400).rotateX(-ge/2),new tr({color:8174944}));ru.position.y=-.09;Je.add(ru);var Io=new $s(480,3),Jc=new Float32Array(Io.attributes.position.count*3);Io.setAttribute("color",new cn(Jc,3));var lp=new We(Io,new oi({vertexColors:!0,side:En,fog:!1,depthWrite:!1}));lp.renderOrder=-1;Je.add(lp);var qc=new Rt;function bM(n){let t=Io.attributes.position;qc.copy(n).multiply(rp.setRGB(.42,.62,1));for(let e=0;e<t.count;e++){let i=Math.max(0,Math.min(1,t.getY(e)/480*2.2)),s=i*(2-i);Jc[e*3]=n.r+(qc.r-n.r)*s,Jc[e*3+1]=n.g+(qc.g-n.g)*s,Jc[e*3+2]=n.b+(qc.b-n.b)*s}Io.attributes.color.needsUpdate=!0}{let n=[],t=5,e=()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296;for(let s=0;s<46;s++){let r=s/46*6.283+e()*.1,a=105+e()*70,o=16+e()*26,A=20+e()*22,c=Math.cos(r)*a*1.25,l=Math.sin(r)*a*1.25;l>20||(n.push(Zi(A,o,6,s%3?6262650:7117440,c,o/2-1,l,0,e()*3)),o>26&&n.push(zt(Zi(A*.34,o*.34,6,15331828,c,o*.83-1,l,0,e()*3),.3)))}let i=new We(Qc(n),Bo);i.frustumCulled=!1,Je.add(i)}function hp(){he.hill.count=0;let n=11,t=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,e=[];for(let i=0;i<500&&e.length<170;i++){let s=Math.floor(t()*100)-17,r=Math.floor(t()*100)-17;if(s>=-1&&r>=-1&&s<=66&&r<=66||r>=61)continue;let a=Math.max(0,Math.min(65,r)),o=!1;for(let A=0;A<66;A++)I.ter[te(A,a)]===1&&Math.abs(A-s)<3&&(o=!0);o||e.push([s,r,t()])}return e.forEach((i,s)=>{s%5===0&&he.hill.count<26&&ye("hill",se(i[0]),-.1,se(i[1]),i[2]*6,2.5+i[2]*3,2+i[2]*3,2.5+i[2]*2.5)}),he.hill.instanceMatrix.needsUpdate=!0,e}var au=[],fi=new Cs(new jn(.98,.98).rotateX(-ge/2),new oi({transparent:!0,opacity:.62,depthWrite:!1}),4356);fi.count=0;fi.frustumCulled=!1;fi.renderOrder=2;Je.add(fi);var up=new oi({color:3526783,transparent:!0,opacity:.55,depthWrite:!1}),Wi=new We(new jn(1,1).rotateX(-ge/2),up);Wi.position.y=.06;Wi.visible=!1;Wi.renderOrder=3;Je.add(Wi);var gs=new We(new Ha(.96,1,48).rotateX(-ge/2),new oi({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}));gs.position.y=.07;gs.visible=!1;gs.renderOrder=3;Je.add(gs);var SM=[...Array(9).keys()].map(n=>{let t=new We(new jn(22,22).rotateX(-ge/2),new oi({color:1845800,transparent:!0,opacity:.42,depthWrite:!1}));return t.position.set(n%3*22-66/2+22/2,.045,(n/3|0)*22-66/2+22/2),t.renderOrder=1,t.visible=!1,Je.add(t),t}),Xc=new Uint8Array(4356),To=!1,Yh=[],Jh=[],dp=new Array(4356).fill(""),fp=new Float32Array(4356),Cf=[16777215,16773352,15266815,16775388,15662056,16182527,16777215,15921906].map(n=>new Rt(n)),wM=(n,t)=>{let e=Hs[n];if(!e)return 1;let i=(t-e)/560;if(i>=1)return Hs[n]=0,1;To=!0;let s=1-i;return 1+.3*Math.sin(i*9)*s-s*s*s},cr=n=>(Math.imul(n+7,2654435761)>>>0)/4294967296,ou=n=>(ap[dp[n]]||.5)*(fp[n]||1),IM={purify:1,bus:1,school:1,clinic:1,recycle:1,water:1,fire:1,library:1,museum:1,bike:1,ev:1,tram:1,metro:1,burn:1,gas:1},po=(n,t)=>n>=0&&t>=0&&n<66&&t<66&&wi(I.t[te(n,t)]),Pf={road:"roadc",brt:"roadc",ave:"avec",hwy:"hwyc"},hr=new Float32Array(4356),Nf={road:"road",ave:"ave",hwy:"hwy",rotary:"road",cross:"road",brt:"road",path:"path"};function TM(n,t){let e=n==="tree"?"forest":n,i=Sf[e];return i?e+i[t*i.length|0]:e}function pp(n){let t=I.rot&&I.rot[n];if(t!=null)return t&3;let e=mt[I.t[n]];if(e&&e.size!==2&&(e.acc||IM[I.t[n]])){let i=n%66,s=n/66|0;for(let r=0;r<4;r++)if(po(i+qe[r][0],s+qe[r][1]))return r}return 0}function Xh(n){for(let e in he)!wo[e]&&e!=="hill"&&(he[e].count=0);hr.fill(0);let t=fr;Yh.length=0,Jh.length=0,To=!1;for(let e of au)ye(e[2]>.5?"foresta":"forestb",se(e[0]),0,se(e[1]),e[2]*6,.9+e[2]*.5);for(let e=0;e<66;e++)for(let i=0;i<66;i++){let s=te(i,e),r=I.t[s],a=se(i),o=se(e);if(!r){I.ter[s]===2&&ye(cr(s+3)>.45?"foresta":"forestb",a,0,o,(cr(s)*4|0)*ge/2,.9+cr(s+9)*.25);continue}if(r==="#")continue;let A=wM(s,n);if(r==="over"){let p=qe.map(([E,T])=>{let S=i+E,m=e+T;return S>=0&&m>=0&&S<66&&m<66&&I.t[te(S,m)]==="over"}),f=qe.map(([E,T])=>po(i+E,e+T)),M=p[0]+p[1]+p[2]+p[3],R=E=>!p[E]&&f[E];if(M===1){let E=p.indexOf(!0),T=E+2&3;Xc[s]=E&1,ye("overr",a,0,o,T*ge/2,1,A,1),hr[s]=.17}else if(M===2&&p[0]&&p[2]||M===2&&p[1]&&p[3]||M===0){let E=I.rot&&I.rot[s],T=M?p[1]:E!=null?!!(E&1):(f[0]||f[2])&&!(f[1]||f[3])?!0:((f[1]||f[3])&&!(f[0]||f[2]),!1);Xc[s]=T?1:0,(R(T?0:1)||R(T?2:3))&&ye("road",a,0,o,0,1,1,1),ye("over",a,0,o,T?ge/2:0,1,A,1),hr[s]=.345}else{ye("overp",a,0,o,0,1,A,1);for(let E=0;E<4;E++)p[E]||ye("overl",a,0,o,E*ge/2);hr[s]=.345}continue}if(Nf[r]){let p=I.ter[s]===1,f=p?.03:0,M=qe.map(([K,G])=>po(i+K,e+G)),R=(K,G)=>po(i+qe[K][0]+qe[G][0],e+qe[K][1]+qe[G][1]),E=(K,G)=>M[K]&&M[G]&&R(K,G),T=(K,G)=>{let tt=0;for(let At=1;At<12&&po(i+K*At,e+G*At);At++)tt++;return tt},S=E(0,1)||E(1,2)||E(2,3)||E(3,0),m=S?T(0,1)+T(0,-1):0,b=S?T(1,0)+T(-1,0):0,z=K=>(K&1?m>b:b>m)&&(E(K,K+1&3)||E(K,K+3&3)),N=S&&b===m?M.slice():[0,1,2,3].map(z),U=M.map((K,G)=>K&&!N[G]),V=U[0]+U[1]+U[2]+U[3],J=N[0]+N[1]+N[2]+N[3]===4,P=U[0]&&U[2]&&!U[1]&&!U[3],Z=U[1]&&U[3]&&!U[0]&&!U[2];!P&&!Z&&r==="cross"&&(M[1]&&M[3]&&!(M[0]&&M[2])?Z=!0:(M[1]||M[3])&&(Z=!(M[0]||M[2])));let X=I.rot&&I.rot[s];X!=null&&r!=="path"&&r!=="rotary"&&(Z=!!(X&1),P=!Z),Xc[s]=Z?1:0;let W=Z?ge/2:0;if(!p&&X==null&&Pf[r]&&!S&&V===2&&M[0]+M[1]+M[2]+M[3]===2&&!P&&!Z){let K=[0,1,2,3].find(G=>U[G]&&U[G+1&3]);if(K!=null){ye(Pf[r],a,0,o,K*ge/2,1,A,1),ye("curvk",a,0,o,K*ge/2),ye(r==="brt"?"curvb":r==="ave"?"curvm":"curvd",a,0,o,K*ge/2,1,A,1);continue}}if(ye(Nf[r],a,f,o,0,1,A,1),p?qe.forEach((K,G)=>{M[G]||ye("rail",a,.03,o,G*ge/2)}):r!=="path"&&qe.forEach((K,G)=>{M[G]||ye("curb",a,0,o,G*ge/2)}),r!=="path"&&!J&&(N[0]&&!N[1]&&!N[3]&&I.t[te(i,e+1)]!=="path"&&ye("cline",a,f,o,0),N[1]&&!N[0]&&!N[2]&&I.t[te(i+1,e)]!=="path"&&ye("cline",a,f,o,ge/2)),r==="road"&&(P||Z)?ye("dash",a,f,o,W):r==="ave"&&(P||Z)&&!p?ye("avemid",a,0,o,W,1,A,1):r==="hwy"&&(P||Z)?ye("hwyl",a,f,o,W):r==="brt"&&(P||Z)?ye("brtl",a,f,o,W):r==="cross"?ye("zebra",a,f,o,Z?0:ge/2):r==="rotary"?ye("rotc",a,f,o,0,1,A,1):r!=="path"&&!J&&V&&U.forEach((K,G)=>{K&&(ye("dashh",a,f,o,G*ge/2),V>=3&&ye("stopl",a,f,o,G*ge/2))}),r!=="path"&&r!=="rotary"&&r!=="cross"&&(i+e*2)%3===0&&!p){let K=[[1,0],[1,2],[3,2],[3,0]].findIndex(([G,tt])=>!M[G]||!M[tt]);K>=0&&ye("lamp",a,0,o,K*ge/2)}continue}let c=mt[r];c.size===2&&(a+=.5,o+=.5);let u=pp(s)*ge/2,h=TM(r,cr(s)),d=wf[r],v=d?d[0]*(1+(cr(s+5)-.5)*d[1]):1;dp[s]=h,fp[s]=v;let _=ye(h,a,0,o,u,c.cap>=1200?1:A,A*v,c.cap>=1200?1:A);if(c.cap&&_>=0&&he[h].setColorAt(_,Cf[cr(s+1)*Cf.length|0]),Oh[h]){let p=Math.cos(u),f=Math.sin(u);for(let M of Oh[h])Yh.push([a+M[0]*p+M[2]*f,M[1]*v,o-M[0]*f+M[2]*p,M[3]])}r==="wind"&&Jh.push([a,1.32*A,o+.12,cr(s)*6])}for(let e in he)if(!wo[e]){let i=he[e].instanceMatrix;i.clearUpdateRanges(),i.addUpdateRange(0,he[e].count*16),i.needsUpdate=!0;let s=he[e].instanceColor;s&&(s.clearUpdateRanges(),s.addUpdateRange(0,he[e].count*3),s.needsUpdate=!0)}for(let e=0;e<9;e++)SM[e].visible=!I.own[e];mp(),fr=!1,Ve=!0,(t||!To)&&(fn.shadowMap.needsUpdate=!0)}var Lf=new Rt;function mp(){if(fi.count=0,!dn||!q)return;let n=(t,e,i,s)=>{Ze.set(se(t%66),.05,se(t/66|0)),Xi.identity(),ji.set(1,1,1),Ji.compose(Ze,Xi,ji),fi.setMatrixAt(fi.count,Ji),Lf.setRGB(e,i,s),fi.setColorAt(fi.count++,Lf)};for(let t=0;t<4356;t++)if(dn==="air"){let e=Math.min(1,q.P[t]/3);e>.08?n(t,.35+.5*e,.3-.25*e,.45-.3*e):I.ter[t]!==1&&n(t,.3,.85,.45)}else if(dn==="move")if($n(I.t[t])){let e=Math.min(1,q.cong[t]/1.3);n(t,e<.5?e*2:1,e<.5?.85:.85*(1-e)*2,.1)}else Fc(I.t[t])&&q.red[t]>0&&n(t,.2,.6,1);else if(q.cov[dn])Fc(I.t[t])?n(t,q.cov[dn][t]?.2:1,q.cov[dn][t]?.75:.25,.2):q.cov[dn][t]&&I.ter[t]!==1&&ea(I,t)&&n(t,.25,.55,.95);else if(dn==="happy"&&Fc(I.t[t])){let e=q.hap[t]/100;n(t,e<.6?1:(1-e)*2.5,e<.6?e*1.4:.85,.15)}fi.instanceMatrix.needsUpdate=!0,fi.instanceColor&&(fi.instanceColor.needsUpdate=!0)}var ui=[],Ri=[],lr=[],Vs=[],RM=[16777215,16765503,5086688,16743074,10216804,16752451].map(n=>new Rt(n)),mo=[16735603,16765503,5099745,10216804,16752451,13079274,16777215].map(n=>new Rt(n));function pr(n,t){let e=n%66,i=n/66|0,s=[];for(let[r,a]of qe){let o=e+r,A=i+a;o>=0&&A>=0&&o<66&&A<66&&(t==="road"?$n(I.t[te(o,A)]):I.t[te(o,A)]===t)&&s.push(te(o,A))}return s}function Uo(){let n=[],t=[],e=[];for(let l=0;l<4356;l++){let u=I.t[l];$n(u)?n.push(l):u==="path"?t.push(l):(u==="park"||u==="play"||u==="bigpark"||u==="garden")&&e.push(l)}let i=n.filter(l=>q.load[l]>0),s=n.length?Math.min(dr.car,Math.round(4+q.carTrips/500)):0,r=n.length>3?Math.min(dr.busv,q.busN*2):0;for(let l=ui.length-1;l>=0;l--)(!$n(I.t[ui[l].a])||!$n(I.t[ui[l].b]))&&ui.splice(l,1);let a=l=>ui.reduce((u,h)=>u+(h.bus===l),0),o=l=>{let u=!l&&i.length?i:n,h=u[Math.random()*u.length|0],d=pr(h,"road");d.length&&ui.push({a:h,b:d[Math.random()*d.length|0],t:Math.random(),v:l?1.3:1.6+Math.random()*.8,bus:l,tram:l&&(q.cnt.tram||q.cnt.metro)&&Math.random()<.45,c:Math.random()*6|0})};for(let l=0;l<80&&a(!1)<s;l++)o(!1);for(let l=0;l<40&&a(!0)<r;l++)o(!0);for(;a(!1)>s;)ui.splice(ui.findIndex(l=>!l.bus),1);for(;a(!0)>r;)ui.splice(ui.findIndex(l=>l.bus),1);for(let l=Ri.length-1;l>=0;l--){let u=Ri[l];(u.park?!mt[I.t[u.a]]||!mt[I.t[u.a]].green:I.t[u.a]!=="path"||I.t[u.b]!=="path")&&Ri.splice(l,1)}let A=q.pop>0?1:0,c=A*Math.min(dr.person,Math.round(t.length*.8+e.length*.6));for(let l=0;l<120&&Ri.length<c;l++)if(t.length&&(Math.random()<.65||!e.length)){let u=t[Math.random()*t.length|0],h=pr(u,"path");if(!h.length){Ri.push({park:1,a:u,ph:Math.random()*6,c:Math.random()*7|0});continue}let d=Math.random()<.4;Ri.push({a:u,b:h[Math.random()*h.length|0],t:Math.random(),v:d?1.2:.45,bike:d,c:Math.random()*7|0,o:(Math.random()-.5)*.4})}else if(e.length)Ri.push({park:1,a:e[Math.random()*e.length|0],ph:Math.random()*6,c:Math.random()*7|0});else break;for(;Ri.length>c;)Ri.pop()}function gp(n,t){he.car.count=0,he.busv.count=0,he.tramv.count=0,he.person.count=0,he.rider.count=0;for(let e of ui){let i=Math.min(1,Math.max(.25,1.4-q.cong[e.a]));if(e.t+=n*e.v*(e.bus?1:i),e.t>=1){e.t-=1;let h=pr(e.b,"road").filter(v=>v!==e.a),d=h.length?h[Math.random()*h.length|0]:e.a;e.a=e.b,e.b=d}let s=se(e.a%66),r=se(e.a/66|0),a=se(e.b%66),o=se(e.b/66|0),A=a-s,c=o-r,l=(I.ter[e.a]===1?.03:0)+.025+hr[e.a]+(hr[e.b]-hr[e.a])*e.t,u=ye(e.bus?e.tram?"tramv":"busv":"car",s+A*e.t-c*.17,l,r+c*e.t+A*.17,Math.atan2(A,c));!e.bus&&u>=0&&he.car.setColorAt(u,RM[e.c])}for(let e of Ri){let i,s="person";if(e.park){let r=mt[I.t[e.a]]&&mt[I.t[e.a]].size===2?.5:0,a=t*.5+e.ph,o=(.22+.1*Math.sin(e.ph*3))*(r?3:1);i=ye("person",se(e.a%66)+r+Math.cos(a)*o,.03+Math.abs(Math.sin(t*6+e.ph))*.02,se(e.a/66|0)+r+Math.sin(a)*o,-a)}else{if(e.t+=n*e.v,e.t>=1){e.t-=1;let l=pr(e.b,"path").filter(h=>h!==e.a),u=l.length?l[Math.random()*l.length|0]:e.a;e.a=e.b,e.b=u}let r=se(e.a%66),a=se(e.a/66|0),o=se(e.b%66)-r,A=se(e.b/66|0)-a,c=I.ter[e.a]===1?.06:.03;s=e.bike?"rider":"person",i=ye(s,r+o*e.t-A*e.o,c+(e.bike?0:Math.abs(Math.sin(t*9+e.c))*.015),a+A*e.t+o*e.o,Math.atan2(o,A))}i>=0&&he[s].setColorAt(i,mo[e.c])}for(let e of["car","busv","tramv","person","rider"])he[e].instanceMatrix.needsUpdate=!0,he[e].instanceColor&&(he[e].instanceColor.needsUpdate=!0)}var CM=new Rt(5593180),Df=new Rt;function PM(n,t){if(t)for(let e of Yh)Math.random()<n*3*e[3]&&lr.length<dr.smoke&&lr.push({x:e[0],y:e[1],z:e[2],t:0,s:e[3]});he.smoke.count=0;for(let e=lr.length-1;e>=0;e--){let i=lr[e];if(i.t+=n,i.t>2.6){lr.splice(e,1);continue}let s=ye("smoke",i.x+i.t*.22,i.y+i.t*.55,i.z+i.t*.08,0,(.7+i.t*.9)*(i.s>1.5?1.5:1));s>=0&&(Df.copy(CM).multiplyScalar(1+i.t*.5),he.smoke.setColorAt(s,Df))}he.smoke.instanceMatrix.needsUpdate=!0,he.smoke.instanceColor&&(he.smoke.instanceColor.needsUpdate=!0)}function da(n,t,e,i,s,r=2,a=6,o=1,A=1){for(let c=0;c<i&&Vs.length<255;c++){let l=Math.random()*6.283,u=Math.acos(Math.random()*2-1),h=r*(.5+Math.random()*.6);Vs.push({x:n,y:t,z:e,vx:Math.sin(u)*Math.cos(l)*h,vy:Math.cos(u)*h*(A?0:1)+(A?h*(.6+Math.random()*.8):0),vz:Math.sin(u)*Math.sin(l)*h,g:a,t:0,l:o*(.7+Math.random()*.5),c:s[Math.random()*s.length|0]})}}function NM(n){di.count=0;for(let t=Vs.length-1;t>=0;t--){let e=Vs[t];if(e.t+=n,e.t>e.l){Vs.splice(t,1);continue}e.vy-=e.g*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.y<.03&&(e.y=.03,e.vy*=-.3,e.vx*=.6,e.vz*=.6);let i=1-e.t/e.l;Ze.set(e.x,e.y,e.z),Xi.setFromAxisAngle(op,e.t*9),ji.set(i+.2,i+.2,i+.2),Ji.compose(Ze,Xi,ji),di.setMatrixAt(di.count,Ji),di.setColorAt(di.count++,e.c)}di.instanceMatrix.needsUpdate=!0,di.instanceColor&&(di.instanceColor.needsUpdate=!0)}function xp(n){he.blade.count=0;for(let e of Jh)Ze.set(e[0],e[1],e[2]),Xi.setFromAxisAngle(EM,n*2.2+e[3]),ji.set(1,1,1),Ji.compose(Ze,Xi,ji),he.blade.setMatrixAt(he.blade.count++,Ji);he.blade.instanceMatrix.needsUpdate=!0,he.bird.count=0,he.boat.count=0;let t=q.eco>=55?Math.min(dr.bird,Math.round((q.eco-45)/4)):0;for(let e=0;e<t;e++){let i=3+e*.7,s=n*(.5+e*.05)+e*2;ye("bird",_t.tx+Math.cos(s)*i+(e%3-1)*4,2.2+Math.sin(n*3+e)*.15+e*.08,_t.tz+Math.sin(s)*i,-s,1,1+Math.sin(n*9+e)*.6,1)}if(q.riverScore>=70)for(let e=0;e<2;e++){let i=(n*.35+e*9)%64+1,s=i|0,r=0;for(let a=0;a<66;a++)if(I.ter[te(a,s)]===1){r=a;break}ye("boat",se(r)+.5,-.04,i-66/2,0)}he.bird.instanceMatrix.needsUpdate=he.boat.instanceMatrix.needsUpdate=!0}var Bf=[[16054527,.85,1],[16054527,.5,.5],[16758741,.5,0],[16752587,.92,0],[16758741,.2,0],[0,0,0],[0,0,0],[0,0,0],[15769648,.4,0],[15234090,.92,0],[11035690,.8,.15],[16054527,.9,1]];var sa=new Rt,Uf=new Rt,Ff=6.5,zf=0;function fa(n=Ff,t=zf){Ff=n,zf=t;let e=Math.max(0,Math.min(10.999,n-.5)),i=e|0,s=e-i,r=Bf[i],a=Bf[i+1];un.uAmt.value=r[1]+(a[1]-r[1])*s,un.uSnow.value=r[2]+(a[2]-r[2])*s,r[1]&&a[1]?un.uSeason.value.copy(sa.set(r[0])).lerp(Uf.set(a[0]),s):un.uSeason.value.set(r[1]?r[0]:a[1]?a[0]:16777215),un.uNight.value=t;let o=1-q.sc.air/100;Wc.copy(pM).lerp(mM,o*.9).lerp(gM,un.uSnow.value*.5).lerp(xM,t*.93),fn.setClearColor(Wc),Je.fog.color.copy(Wc),bM(Wc),ru.material.color.set(8174944).lerp(sa.set(15134194),un.uSnow.value*.85),qh.intensity=(1.2-o*.25)*(1-t*.5),Zn.intensity=(3.1-o*1)*(1-t*.88),qh.color.set(16777215).lerp(sa.set(8363263),t),Zn.color.set(16773328).lerp(sa.set(16751194),Math.min(1,t*2)*(1-t));{let A=1-q.riverScore/100;A<.5?ca.color.set(4174570).lerp(sa.set(7315324),A*2):ca.color.set(7315324).lerp(sa.set(8356936),(A-.5)*2),ca.color.lerp(Uf.set(1454174),t*.8)}document.body.classList.toggle("snow",un.uSnow.value>.6&&(fe==="run"||fe==="ending"))}var LM={power:'<path d="M13 2 5 14h5l-1 8 8-12h-5z"/>',traffic:'<path d="M5 11l2-5h10l2 5v6h-2v2h-3v-2h-4v2H7v-2H5z"/>',trash:'<path d="M6 8h12l-1 13H7zM4 4h16v2.5H4zM9 2h6v2H9z"/>',air:'<path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A4.5 4.5 0 0 1 17 18z"/>',job:'<path d="M3 8h18v12H3zM9 4h6v4h-2V6h-2v2H9z"/>',shop:'<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2h-2V6a1 1 0 0 0-2 0v2z"/>',green:'<circle cx="12" cy="9" r="7"/><rect x="10.5" y="14" width="3" height="8"/>',road:'<path d="M3 9h18v5H3zM6 14h2.5v7H6zM15.5 14H18v7h-2.5z"/>',flood:'<path d="M2 13c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5-1v9H2z"/>',heart:'<path d="M12 21C5 15 3 11.5 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5c0 3-2 6.5-9 12.5z"/>',smile:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="9" cy="10" r="1.4"/><circle cx="15" cy="10" r="1.4"/><path d="M8 14.5a4.5 4.5 0 0 0 8 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',good:'<path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',medal:'<circle cx="12" cy="14" r="6.5"/><path d="M8 2h3l1 5-3 1zM16 2h-3l-1 5 3 1z"/>',safety:'<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/>',culture:'<path d="M9 4h11v11a3 3 0 1 1-2-2.8V7h-7v10a3 3 0 1 1-2-2.8z"/>',fire:'<path d="M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',school:'<path d="M3 5h7a2 2 0 0 1 2 2 2 2 0 0 1 2-2h7v14h-7a2 2 0 0 0-2 2 2 2 0 0 0-2-2H3z"/>',health:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',up:'<path d="M12 3l8 9h-5v9H9v-9H4z"/>',hand:'<path d="M5 3l14 8-6 2 4 7-3 1.5-4-7-5 4z"/>',doze:'<path d="M3 15h10v4H3zM13 17h3l4-7h2v9h-9zM5 9h6v6H5zM4 20h9v2H4z"/>'},qi=(n,t="")=>`<svg viewBox="0 0 24 24" class="pic ${t}" fill="currentColor" aria-hidden="true">${LM[n]}</svg>`,Au=[...Array(14)].map(()=>{let n=document.createElement("div");return n.className="bub",Q("#fx").appendChild(n),{d:n,t:9}});function DM(){let n=q.homes.filter(s=>I.res[s]>0);if(!n.length)return;let t=n[Math.random()*n.length|0],e=q.fail[t]||[],i=Au.find(s=>s.t>1.9);i&&(i.i=t,i.t=0,i.h=ou(t)+.2,i.d.innerHTML=qi(e.length?e[Math.random()*e.length|0]:Math.random()<.5?"heart":"smile"),i.d.className="bub"+(e.length?" bad":""))}function BM(n,t){let e=Au.find(i=>i.t>1.9);e&&(e.i=n,e.t=0,e.h=ou(n)+.25,e.d.textContent=(t>0?"+":"\u2212")+me(Math.abs(t)),e.d.className="bub num"+(t<0?" bad":""))}function UM(n,t){for(let e of Au){if(t||(e.t=9),e.t>1.9){e.d.style.opacity!=="0"&&(e.d.style.opacity="0");continue}e.t+=n,Ze.set(se(e.i%66),e.h+e.t*.35,se(e.i/66|0)).project(pn);let i=Ze.z>1?0:Math.min(1,e.t*6)*(e.t>1.5?(1.9-e.t)/.4:1);e.d.style.opacity=i,e.d.style.transform=`translate(${(Ze.x+1)/2*innerWidth}px,${(1-Ze.y)/2*innerHeight}px) translate(-50%,-100%) scale(${.6+.4*Math.min(1,e.t*6)})`}}var ms;function Be(n,t=.08,e="sine",i=.06,s=0){if(!ur)try{ms=ms||new(window.AudioContext||window.webkitAudioContext);let r=ms.createOscillator(),a=ms.createGain();r.type=e,r.frequency.value=n,a.gain.setValueAtTime(i,ms.currentTime+s),a.gain.exponentialRampToValueAtTime(1e-4,ms.currentTime+s+t),r.connect(a).connect(ms.destination),r.start(ms.currentTime+s),r.stop(ms.currentTime+s+t+.02)}catch{}}var $c=()=>[523,659,784,1047].forEach((n,t)=>Be(n,.18,"triangle",.07,t*.11)),kh=0,ra=0;function FM(n){if(kh-=n,kh>0||ur||!vo)return;kh=.3;let t=q.eco>=45,e=t?[0,2,4,7,9]:[0,3,5,7,10],i=t?261.6:220,r=e[([0,2,4,2,3,1,4,2][ra%8]+(ra>>3)%3)%5];Be(i*2**(r/12)*(ra%16<8?1:2),.4,"triangle",.028),ra%8===0&&Be(i/2*2**(e[(ra>>3)%3]/12),1.4,"sine",.05),q.eco>=55&&Math.random()<.12&&(Be(2400+Math.random()*800,.05,"sine",.015),Be(3e3+Math.random()*600,.05,"sine",.015,.07)),ra++}var go={air:"\uACF5\uAE30",energy:"\uC5D0\uB108\uC9C0",move:"\uAD50\uD1B5",waste:"\uC4F0\uB808\uAE30",nature:"\uC790\uC5F0"};var vp=n=>n>=80?"\uC0DD\uD0DC\uB3C4\uC2DC":n>=65?"\uD478\uB978 \uB3C4\uC2DC":n>=50?"\uC228 \uC26C\uB294 \uB3C4\uC2DC":n>=30?"\uB2EC\uB77C\uC9C0\uB294 \uB3C4\uC2DC":"\uD68C\uC0C9 \uB3C4\uC2DC",tl=n=>n>=70?"var(--green)":n>=40?"var(--amber)":"var(--rust)",me=n=>Math.round(n).toLocaleString("ko-KR"),zM=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Ro=()=>fe==="run"||fe==="ending",Mp=()=>(I.name||"\uC6B0\uB9AC")+"\uC2DC",Fo=()=>!0,Co=()=>fe==="design"||Fo()&&fe==="run";function xs(){if(!I)return;Q("#city").textContent=Mp(),Q("#year").textContent=`${Ii[I.lvl||0][1]} \xB7 ${I.year}\uB144\uCC28 ${Math.min(12,I.month+1)}\uC6D4`,Rp(),Q("#repbtn small").textContent=`\uC2DC\uBBFC\uC758 \uC18C\uB9AC \xB7 ${I.hist.length?"\uC791\uB144\uACFC \uBE44\uAD50":"\uCC98\uC74C\uACFC \uBE44\uAD50"}`,Q("#attract").textContent=q.attract,Q("#flow").textContent=q.attract>=46?"\uC774\uC0AC \uC624\uB294 \uB3C4\uC2DC":q.attract<40?"\uB5A0\uB098\uB294 \uB3C4\uC2DC":"\uBA38\uBB34\uB294 \uB3C4\uC2DC",Q("#stat .att").classList.toggle("low",q.attract<46),Q("#why").textContent=`\uC0B4\uAE30 \uC88B\uC74C ${q.live} \xB7 \uC0DD\uD0DC ${q.eco} \xB7 \uC77C\uC790\uB9AC ${q.jobScore} \xB7 \uBCFC\uAC70\uB9AC ${q.fame}`,Q("#pop").textContent=me(q.pop),Q("#money").textContent=me(I.money),Q("#eco").textContent=q.eco,Q("#grade").textContent=vp(q.eco);for(let e in go){let i=Q("#s-"+e),s=i.querySelector("i");s.style.width=q.sc[e]+"%",s.style.background=tl(q.sc[e]),i.querySelector("b").textContent=q.sc[e]}let n=co(I.mi);Q("#mis").innerHTML=`<small>${I.mi<Ph?`\uB3C4\uC804 ${I.mi+1} / ${Ph}`:"\uB05D\uC5C6\uB294 \uBAA9\uD45C"}</small><b>${n.t}</b><span>${n.d} \xB7 \uC0C1\uAE08 ${me(n.r)}\uC5B5</span>`;for(let e of["res","com","ind"])Q("#d-"+e).style.height=Math.round(8+q.dem[e]*92)+"%";let t=Ii[(I.lvl||0)+1];Q("#lvl").textContent=(t?`'${t[1]}'\uAE4C\uC9C0 ${ki(Math.max(0,t[0]-(I.peak||0)))} \uBA85 \xB7 `:"")+`\uBE48\uC9D1 ${ki(Math.max(0,q.room-q.pop))} \uBA85 \uC790\uB9AC`,Q("#pw").textContent=`\uC804\uAE30 ${Math.round(q.demand)} \uC500 \xB7 ${Math.round(q.supply)} \uB9CC\uB4E6`,Q("#pw").className=q.supply<q.demand?"bad":"",Q("#tr").textContent=`\uC4F0\uB808\uAE30 ${Math.round(q.trash)}\uD1A4 \xB7 \uC7AC\uD65C\uC6A9 ${Math.round(q.recycled+q.bioed)}\uD1A4`,Q("#tr").className=q.left>0?"bad":"",Q("#statbtn").innerHTML=`\uB3C4\uC2DC \uAE30\uB85D<small>\uD0C4\uC18C ${me(q.st.co2)}</small>`,document.body.dataset.phase=Ro()?"run":fe,document.body.dataset.free=Fo()?1:0,document.querySelectorAll("#steps b").forEach((e,i)=>e.classList.toggle("on",i===(Ro()?1:fe==="feedback"?2:0))),document.querySelectorAll("#tools button").forEach(e=>{let i=e.dataset.t;e.classList.toggle("sel",i===ze),mt[i]&&(e.classList.toggle("poor",I.money<mt[i].c),e.classList.toggle("lock",!!ia(I,i)))}),document.querySelectorAll("#tabs button").forEach((e,i)=>{e.classList.toggle("on",i===nl),e.classList.toggle("new",ta[i][1].some(s=>oa[s]))}),document.querySelectorAll("#tools .grp").forEach((e,i)=>e.hidden=i!==nl),ZM(),QM()}var Of=0;function ee(n,t="",e){let i=Q("#toast");i.textContent=n,i.className="show "+t,clearTimeout(Of),Of=setTimeout(()=>i.className="",e||Math.max(3200,n.length*110))}var el=(n,t,e)=>{let i=n.charCodeAt(n.length-1);return n+(i>=44032&&i<=55203&&(i-44032)%28?t:e)};function ol(){q=Ar(I),fa(),fr=!0,Ve=!0,xs()}var pa=!1,jh=()=>pa||Y&&Y.host?Kc+"-room":Kc;function Ki(){if(!($i()||!I||fe==="menu"))try{Y&&Y.host&&(I.code=Y.code),localStorage.setItem(jh(),JSON.stringify(I))}catch{}}addEventListener("beforeunload",Ki);addEventListener("pagehide",Ki);function Po(n){try{let t=JSON.parse(localStorage.getItem(n?Kc+"-room":Kc));if(t&&t.v===4&&t.t.length===4356)return t}catch{}return null}function cu(){try{fn.render(Je,pn);let n=document.createElement("canvas"),t=ni.width,e=ni.height,i=Math.min(t,e*1.6),s=i/1.6;return n.width=400,n.height=250,n.getContext("2d").drawImage(ni,(t-i)/2,(e-s)/2,i,s,0,0,400,250),n.toDataURL("image/jpeg",.72)}catch{return""}}var nl=1,Vf=0,oa={};function OM(){let n={},t=new Hr,e=new Rn(22,1,.1,50),i=new Wr(16773328,1.9);i.position.set(-3,5,4),t.add(new Qr(16777215,9081980,.75),i);let s=(c,l,u,h)=>c.map(d=>{let v=Float32Array.from(d.p);for(let _=0;_<v.length;_+=3)v[_]+=l,v[_+1]+=u,v[_+2]+=h;return{p:v,n:d.n,c:d.c,f:d.f}}),r={hwy:Fe.hwy.concat(s(Fe.hwyl,0,0,0),s(Fe.car,.22,.025,.1)),rotary:Fe.road.concat(s(Fe.rotc,0,0,0)),cross:Fe.road.concat(s(Fe.zebra,0,0,0),s(Fe.person,.1,.03,.1)),brt:Fe.road.concat(s(Fe.brtl,0,0,0),s(Fe.busv,0,.025,0)),wind:Fe.wind.concat(s(Fe.blade,0,1.32,.12)),road:Fe.road.concat(s(Fe.dash,0,0,0),s(Fe.curb,0,0,0),s(Fe.car,.17,.025,.1)),ave:Fe.ave.concat(s(Fe.avemid,0,0,0),s(Fe.car,.22,.025,.1),s(Fe.busv,-.22,.025,-.1)),path:Fe.path.concat(s(Fe.rider,.1,.03,.1),s(Fe.person,-.15,.03,-.2))},a={house:"housea",villa:"villaa",slab:"slaba",apt:"apta",fapt:"fapta",tower:"towera",shop:"shopa",office:"officea",otower:"otowera",factory:"factorya",park:"parka",tree:"foresta"},o={wind:[.75,5.2],coal:[.5,4.1],house:[.3,3.5],hanok:[.24,3.5],villa:[.36,3.8],passive:[.16,3.6],road:[.05,3.5],hwy:[.05,3.5],rotary:[.1,3.5],cross:[.05,3.5],brt:[.05,3.5],ave:[.08,3.5],path:[.08,3.5],solar:[.12,3.5],park:[.2,3.6],dump:[.12,3.5],school:[.25,3.7],water:[.12,3.6],office:[.42,4.2],hotel:[.66,5.4],burn:[.6,5.2],fire:[.4,4.2],gas:[.34,3.9],wetland:[.1,3.6],farm:[.14,3.6],tree:[.3,3.6],slab:[.58,5.2],apt:[.9,6.6],fapt:[1,7.2],tower:[1.6,10.5],mixed:[1.7,11],otower:[1.9,12],obs:[2.1,13.5],sky:[3.3,21],ecot:[1.6,12.5],solarf:[.1,6.6],bigpark:[.2,6.8],garden:[.4,7],hall:[.55,7.4],hospital:[.6,7.6],univ:[.5,7.4],stadium:[.4,7.2],opera:[.4,7.2],mall:[.3,7.2],h2:[.3,7],rcenter:[.2,7]};fn.setPixelRatio(1),fn.setSize(120,120,!1),fn.setClearColor(13616816);let A=[un.uAmt.value,un.uSnow.value,un.uNight.value];un.uAmt.value=un.uSnow.value=un.uNight.value=0;for(let c in mt){let l=r[c]?Qc(r[c]):iu(a[c]||c),u=new We(l,Bo),[h,d]=o[c]||[.28,3.6];t.add(u),e.position.set(d*.58,h+d*.5,d*.64),e.lookAt(0,h,0),fn.render(t,e),n[c]=ni.toDataURL("image/png"),t.remove(u)}return[un.uAmt.value,un.uSnow.value,un.uNight.value]=A,n}function VM(){let n=OM();Q("#tabs").innerHTML=ta.map(([t],e)=>`<button data-g="${e}">${t}</button>`).join(""),Q("#tools").innerHTML=`<button data-t="hand" class="util">${qi("hand")}<span>\uC0B4\uD3B4\uBCF4\uAE30</span></button><button data-t="doze" class="util">${qi("doze")}<span>\uCE58\uC6B0\uAE30</span></button><button data-t="undo" class="util"><b class="uz">\u21B6</b><span>\uB418\uB3CC\uB9AC\uAE30</span></button>`+ta.map(([t,e])=>`<div class="grp">${e.map(i=>`<button data-t="${i}"${mt[i].eco?' class="eco"':""}><img src="${n[i]}" alt="" draggable="false"><span>${mt[i].n}</span><small>${me(mt[i].c)}\uC5B5</small></button>`).join("")}</div>`).join("")}function Al(n){ze=n,Q("#tip").innerHTML=n==="hand"?"<b>\uC0B4\uD3B4\uBCF4\uAE30</b> \uAC74\uBB3C\uC744 \uB204\uB974\uBA74 \uC2DC\uBBFC\uC758 \uB9C8\uC74C\uC774 \uBCF4\uC5EC\uC694. \uB04C\uBA74 \uC9C0\uB3C4\uAC00 \uC6C0\uC9C1\uC5EC\uC694.":n==="doze"?"<b>\uCE58\uC6B0\uAE30</b> \uAC74\uBB3C\uACFC \uAE38\uC740 \uADF8\uB0E5 \uCE58\uC6B0\uACE0, \uC232\uC744 \uBCA0\uB294 \uB370\uB294 10\uC5B5\uC774 \uB4E4\uC5B4\uC694. \uBC29\uAE08 \uC798\uBABB \uC9C0\uC5C8\uC73C\uBA74 \uB418\uB3CC\uB9AC\uAE30\uB97C \uB20C\uB7EC \uB3C8\uC744 \uB3CC\uB824\uBC1B\uC544\uC694.":`<b>${mt[n].n}</b> <u>\uC9D3\uB294 \uAC12 ${me(mt[n].c)}\uC5B5 \xB7 \uD55C \uD574 \uC720\uC9C0\uBE44 ${mt[n].up}\uC5B5${mt[n].acc?" \xB7 \uAE38 \uC606\uC5D0 \uC9C0\uC5B4\uC694":""}</u> ${mt[n].d} <em>(\uC9C0\uC740 \uAC83\uC744 \uD55C \uBC88 \uB354 \uB204\uB974\uBA74 \uB3CC\uC544\uAC00\uC694 \xB7 \uC624\uB978\uCABD \uB2E8\uCD94: \uC790\uC138\uD788)</em>`+(ia(I,n)?` <i>${ia(I,n)}</i>`:""),mt[n]&&(oa[n]=0),Wi.visible=gs.visible=!1,Q("#info").hidden=!0,Q("#spec").hidden||(mt[n]?No(n):Q("#spec").hidden=!0),xs(),Ve=!0}Q("#tools").addEventListener("click",n=>{let t=n.target.closest("button");if(t&&Co()){if(t.dataset.t==="undo")return bp();Al(t.dataset.t),Be(660,.04)}});Q("#tools").addEventListener("wheel",n=>{n.deltaX||(Q("#tools").scrollLeft+=n.deltaY,n.preventDefault())},{passive:!1});Q("#tabs").addEventListener("click",n=>{let t=n.target.closest("button");t&&(nl=+t.dataset.g,xs(),Be(600,.03))});var Gf={brt:"\uBE0C\uB77C\uC9C8 \uAFB8\uB9AC\uCC0C\uBC14\uB294 1974\uB144\uBD80\uD130 \uBC84\uC2A4\uB9CC \uB2E4\uB2C8\uB294 \uAE38\uC5D0 \uAE09\uD589\uBC84\uC2A4\uB97C \uB2EC\uB9AC\uAC8C \uD588\uC5B4\uC694. \uC9C0\uD558\uCCA0\uBCF4\uB2E4 \uD6E8\uC52C \uC2F8\uAC8C \uB9CC\uB4E4 \uC218 \uC788\uC5B4\uC11C \uC138\uACC4 \uC5EC\uB7EC \uB3C4\uC2DC\uAC00 \uB530\uB77C \uD588\uC5B4\uC694.",bus:"\uAFB8\uB9AC\uCC0C\uBC14\uC758 \uC6D0\uD1B5 \uBAA8\uC591 \uC815\uB958\uC7A5\uC740 \uD0C0\uAE30 \uC804\uC5D0 \uC694\uAE08\uC744 \uB0B4\uC11C, \uBC84\uC2A4\uAC00 \uC11C\uBA74 \uC9C0\uD558\uCCA0\uCC98\uB7FC \uBC14\uB85C \uD0C0\uACE0 \uB0B4\uB824\uC694.",path:'\uAFB8\uB9AC\uCC0C\uBC14\uC758 "\uAF43\uC758 \uAC70\uB9AC"\uB294 1972\uB144\uC5D0 \uCC28\uB97C \uB9C9\uACE0 \uAC77\uB294 \uC0AC\uB78C\uC5D0\uAC8C \uB3CC\uB824\uC900 \uAE38\uC774\uC5D0\uC694.',over:"\uC11C\uC6B8 \uCCAD\uACC4\uCC9C \uC704\uC5D0\uB294 \uACE0\uAC00\uB3C4\uB85C\uAC00 \uC788\uC5C8\uC5B4\uC694. 2003\uB144\uBD80\uD130 \uD5D0\uC5B4 \uB0B4\uACE0 \uBB3C\uAE38\uC744 \uB418\uC0B4\uB824 \uC9C0\uAE08\uC758 \uCCAD\uACC4\uCC9C\uC774 \uB410\uC5B4\uC694. \uACE0\uAC00\uB3C4\uB85C\uB294 \uCC28\uB294 \uBE68\uB9AC \uBCF4\uB0B4\uC9C0\uB9CC \uADF8 \uC544\uB798 \uB3D9\uB124\uB294 \uC5B4\uB461\uACE0 \uC2DC\uB044\uB7EC\uC6CC\uC838\uC694.",hwy:"\uC11C\uC6B8 \uB458\uB808\uB97C \uB3C4\uB294 \uC218\uB3C4\uAD8C\uC81C1\uC21C\uD658\uACE0\uC18D\uB3C4\uB85C\uCC98\uB7FC, \uB3C4\uC2DC \uD55C\uAC00\uC6B4\uB370\uB97C \uC9C0\uB098\uC9C0 \uC54A\uC544\uB3C4 \uB418\uB294 \uCC28\uB97C \uBC14\uAE65\uC73C\uB85C \uB3CC\uB824\uC694.",rotary:"\uD68C\uC804\uAD50\uCC28\uB85C\uB294 \uCC28\uB4E4\uC774 \uCC9C\uCC9C\uD788 \uB3CC\uC544 \uB098\uAC00\uC11C, \uC2E0\uD638\uB4F1 \uAD50\uCC28\uB85C\uBCF4\uB2E4 \uD070 \uC0AC\uACE0\uAC00 \uC801\uB2E4\uACE0 \uC54C\uB824\uC838 \uC788\uC5B4\uC694.",tram:"\uB3C5\uC77C \uD504\uB77C\uC774\uBD80\uB974\uD06C\uB294 \uD2B8\uB7A8\uACFC \uC790\uC804\uAC70\uB85C \uB2E4\uB2C8\uAE30 \uC88B\uAC8C \uB9CC\uB4E0 \uD658\uACBD \uB3C4\uC2DC\uB85C \uC720\uBA85\uD574\uC694.",bike:"\uB374\uB9C8\uD06C \uCF54\uD39C\uD558\uAC90\uC740 \uC790\uC804\uAC70 \uAE38\uC774 \uC798 \uB418\uC5B4 \uC788\uC5B4 \uB9CE\uC740 \uC0AC\uB78C\uC774 \uC790\uC804\uAC70\uB85C \uD559\uAD50\uC640 \uD68C\uC0AC\uC5D0 \uAC00\uC694.",hanok:"\uC11C\uC6B8 \uBD81\uCD0C\uACFC \uC804\uC8FC \uD55C\uC625\uB9C8\uC744\uCC98\uB7FC \uC61B \uC9D1\uC744 \uC9C0\uD0A4\uBA70 \uC0AC\uB294 \uB3D9\uB124\uB294 \uAD00\uAD11\uAC1D\uB3C4 \uB9CE\uC774 \uCC3E\uC544\uC694.",passive:"\uD328\uC2DC\uBE0C \uD558\uC6B0\uC2A4\uB294 1990\uB144\uB300 \uCD08 \uB3C5\uC77C \uB2E4\uB984\uC288\uD0C0\uD2B8\uC5D0 \uCC98\uC74C \uC9C0\uC5B4\uC84C\uC5B4\uC694. \uB450\uAEBC\uC6B4 \uB2E8\uC5F4\uACFC \uD587\uBE5B\uC73C\uB85C \uB09C\uBC29 \uC5D0\uB108\uC9C0\uB97C \uD06C\uAC8C \uC904\uC5EC\uC694.",fapt:'\uC774\uD0C8\uB9AC\uC544 \uBC00\uB77C\uB178\uC758 "\uBCF4\uC2A4\uCF54 \uBCA0\uB974\uD2F0\uCE7C\uB808(\uC218\uC9C1 \uC232)"\uB294 2014\uB144\uC5D0 \uC644\uC131\uB41C, \uCE35\uB9C8\uB2E4 \uB098\uBB34\uB97C \uC2EC\uC740 \uC544\uD30C\uD2B8\uC608\uC694.',eco:"\uAFB8\uB9AC\uCC0C\uBC14\uB294 1970\uB144\uB300\uC5D0 \uB3C4\uC2DC \uBC14\uAE65\uCABD\uC5D0 \uACF5\uC5C5 \uB2E8\uC9C0\uB97C \uB530\uB85C \uB9CC\uB4E4\uACE0, \uC5F0\uAE30\uAC00 \uC801\uC740 \uACF5\uC7A5\uB9CC \uBC1B\uC558\uC5B4\uC694.",coal:"\uC11D\uD0C4\uC740 \uC804\uAE30\uB97C \uB9CC\uB4E4 \uB54C \uC774\uC0B0\uD654\uD0C4\uC18C\uAC00 \uAC00\uC7A5 \uB9CE\uC774 \uB098\uC624\uB294 \uC5F0\uB8CC\uC608\uC694. \uADF8\uB798\uC11C \uC5EC\uB7EC \uB098\uB77C\uAC00 \uC11D\uD0C4 \uBC1C\uC804\uC18C\uB97C \uC904\uC774\uACE0 \uC788\uC5B4\uC694.",wind:"\uB374\uB9C8\uD06C\uB294 \uC4F0\uB294 \uC804\uAE30\uC758 \uD070 \uBD80\uBD84\uC744 \uBC14\uB78C\uC73C\uB85C \uB9CC\uB4E4\uC5B4\uC694.",bio:"\uC2A4\uC6E8\uB374\uC5D0\uC11C\uB294 \uC74C\uC2DD\uBB3C \uC4F0\uB808\uAE30\uB85C \uB9CC\uB4E0 \uAC00\uC2A4\uB85C \uC2DC\uB0B4\uBC84\uC2A4\uB97C \uB2EC\uB9AC\uAC8C \uD574\uC694.",burn:'\uB374\uB9C8\uD06C \uCF54\uD39C\uD558\uAC90\uC758 \uC4F0\uB808\uAE30 \uC18C\uAC01 \uBC1C\uC804\uC18C "\uC544\uB9C8\uAC8C\uB974 \uBC14\uCF00"\uB294 \uC9C0\uBD95\uC5D0 \uC2A4\uD0A4\uC7A5\uC774 \uC788\uC5B4\uC694.',dump:"\uC11C\uC6B8 \uB09C\uC9C0\uB3C4\uB294 \uC4F0\uB808\uAE30\uB97C \uC313\uB358 \uB9E4\uB9BD\uC9C0\uC600\uB294\uB370, \uC9C0\uAE08\uC740 \uD558\uB298\uACF5\uC6D0\uACFC \uB178\uC744\uACF5\uC6D0\uC774 \uB410\uC5B4\uC694.",recycle:'\uAFB8\uB9AC\uCC0C\uBC14\uB294 1989\uB144\uBD80\uD130 "\uC4F0\uB808\uAE30\uAC00 \uC544\uB2CC \uC4F0\uB808\uAE30" \uC6B4\uB3D9\uC73C\uB85C \uC9D1\uC9D1\uB9C8\uB2E4 \uC7AC\uD65C\uC6A9\uD488\uC744 \uB098\uB220 \uBC84\uB9AC\uAC8C \uD588\uC5B4\uC694.',wetland:"\uC21C\uCC9C\uB9CC \uC2B5\uC9C0\uCC98\uB7FC \uAC08\uB300\uC640 \uAC2F\uBC8C\uC740 \uB354\uB7EC\uC6B4 \uBB3C\uC744 \uAC78\uB7EC \uC8FC\uACE0 \uC0C8\uB4E4\uC758 \uC9D1\uC774 \uB3FC\uC694.",purify:"\uC6B0\uB9AC\uAC00 \uC4F0\uB294 \uC218\uB3D7\uBB3C\uC740 \uAC15\uC774\uB098 \uB310\uC758 \uBB3C\uC744 \uC815\uC218\uC7A5\uC5D0\uC11C \uC5EC\uB7EC \uBC88 \uAC78\uB7EC\uC11C \uBCF4\uB0B4\uB294 \uBB3C\uC774\uC5D0\uC694. \uAC15\uC774 \uAE68\uB057\uD574\uC57C \uC218\uB3D7\uBB3C \uB9CC\uB4E4\uAE30\uB3C4 \uC26C\uC6CC\uC694.",water:"\uC9D1\uC5D0\uC11C \uC4F0\uACE0 \uBC84\uB9B0 \uBB3C\uC740 \uD558\uC218\uAD00\uC744 \uB530\uB77C \uD558\uC218 \uCC98\uB9AC\uC7A5\uC73C\uB85C \uAC00\uC694. \uADF8\uACF3\uC5D0\uC11C \uAC78\uB7EC \uB0B8 \uB4A4\uC5D0 \uAC15\uC73C\uB85C \uB3CC\uB824\uBCF4\uB0B4\uC694.",park:"\uAFB8\uB9AC\uCC0C\uBC14\uB294 \uC790\uC8FC \uB118\uCE58\uB358 \uAC15\uAC00\uC5D0 \uC9D1\uC744 \uC9D3\uC9C0 \uC54A\uACE0 \uACF5\uC6D0\uACFC \uD638\uC218\uB85C \uB9CC\uB4E4\uC5C8\uC5B4\uC694. \uD070\uBE44\uAC00 \uC624\uBA74 \uACF5\uC6D0\uC774 \uBB3C\uC744 \uBC1B\uC544 \uC918\uC694.",bigpark:"\uBBF8\uAD6D \uB274\uC695 \uD55C\uAC00\uC6B4\uB370\uC758 \uC13C\uD2B8\uB7F4 \uD30C\uD06C\uCC98\uB7FC, \uD070 \uACF5\uC6D0\uC740 \uB3C4\uC2DC\uC758 \uD5C8\uD30C \uB178\uB987\uC744 \uD574\uC694.",garden:"\uAFB8\uB9AC\uCC0C\uBC14 \uC2DD\uBB3C\uC6D0\uC740 1991\uB144\uC5D0 \uBB38\uC744 \uC5F4\uC5C8\uC5B4\uC694. \uC720\uB9AC\uC640 \uC1E0\uB85C \uB9CC\uB4E0 \uC628\uC2E4\uC774 \uB3C4\uC2DC\uC758 \uC0C1\uC9D5\uC774\uC5D0\uC694.",library:'\uAFB8\uB9AC\uCC0C\uBC14\uC5D0\uB294 \uB3D9\uB124\uB9C8\uB2E4 "\uC9C0\uC2DD\uC758 \uB4F1\uB300"\uB77C\uB294 \uB4F1\uB300 \uBAA8\uC591\uC758 \uC791\uC740 \uB3C4\uC11C\uAD00\uC774 \uC788\uC5B4\uC694.',museum:"\uAFB8\uB9AC\uCC0C\uBC14\uC758 \uC624\uC2A4\uCE74 \uB2C8\uB9C8\uC774\uC5B4 \uBBF8\uC220\uAD00\uC740 \uCEE4\uB2E4\uB780 \uB208 \uBAA8\uC591 \uAC74\uBB3C\uB85C \uC720\uBA85\uD574\uC694.",opera:'"\uC624\uD398\uB77C \uB370 \uC544\uB77C\uBA54"\uB294 1992\uB144\uC5D0 \uC61B \uCC44\uC11D\uC7A5 \uC790\uB9AC\uC5D0 \uC1E0 \uD30C\uC774\uD504\uC640 \uD22C\uBA85\uD55C \uC9C0\uBD95\uC73C\uB85C \uC9C0\uC740 \uADF9\uC7A5\uC774\uC5D0\uC694.'},GM=[["cap","\uC0B4 \uC218 \uC788\uB294 \uC0AC\uB78C",n=>me(n)+"\uBA85"],["jobs","\uC77C\uC790\uB9AC",n=>me(n)+"\uBA85"],["rc","\uAC10\uB2F9\uD558\uB294 \uCC28",n=>me(n)+"\uB300"],["pw","\uB9CC\uB4DC\uB294 \uC804\uAE30",n=>n],["use","\uC4F0\uB294 \uC804\uAE30",n=>n],["trash","\uB0B4\uB193\uB294 \uC4F0\uB808\uAE30",n=>n+"\uD1A4"],["rec","\uC7AC\uD65C\uC6A9",n=>n+"\uD1A4"],["bioc","\uC74C\uC2DD\uBB3C \uC4F0\uB808\uAE30 \uCC98\uB9AC",n=>n+"\uD1A4"],["burn","\uD0DC\uC6B0\uB294 \uC4F0\uB808\uAE30",n=>n+"\uD1A4"],["dumpc","\uBB3B\uB294 \uC4F0\uB808\uAE30",n=>n+"\uD1A4"],["tap","\uC218\uB3D7\uBB3C",n=>ki(n)+" \uBA85\uBD84"],["wcap","\uD558\uC218 \uCC98\uB9AC",n=>ki(n)+" \uBA85\uBD84"],["beds","\uC190\uB2D8 \uBC29",n=>me(n)+"\uBA85"],["tour","\uBCFC\uAC70\uB9AC",n=>n],["co2","\uD55C \uD574 \uD0C4\uC18C",n=>(n>0?"+":"")+n],["pol","\uC5F0\uAE30",n=>`\uC138\uAE30 ${n[0]} \xB7 ${n[1]}\uCE78\uAE4C\uC9C0`],["air","\uACF5\uAE30 \uC53B\uAE30",n=>`\uC138\uAE30 ${n[0]} \xB7 ${n[1]}\uCE78\uAE4C\uC9C0`],["green","\uCD08\uB85D \uC27C\uD130",n=>n+"\uCE78\uAE4C\uC9C0"],["svc","\uB2FF\uB294 \uAC70\uB9AC",n=>n[1]+"\uCE78"],["tr","\uCC28\uB97C \uB35C \uD0C0\uAC8C",n=>`${Math.round(n[0]*100)}% \xB7 ${n[1]}\uCE78\uAE4C\uC9C0`],["shopR","\uAC00\uAC8C \uBAAB",n=>n+"\uCE78\uAE4C\uC9C0"]];function No(n){let t=mt[n];if(!t)return;let e=ia(I,n),i=[["\uC9D3\uB294 \uAC12",me(t.c)+"\uC5B5"+(t.drag?" (\uD55C \uCE78)":"")],["\uD55C \uD574 \uC720\uC9C0\uBE44",t.up+"\uC5B5"],["\uD06C\uAE30",t.size===2?"2\xD72\uCE78":"1\uCE78"]];for(let[r,a,o]of GM)t[r]&&i.push([a,o(t[r])]);t.ef&&i.push(["\uC804\uAE30 \uC500\uC500\uC774",`\uBCF4\uD1B5 \uC9D1\uC758 ${Math.round(t.ef*100)}%`]),t.q&&i.push(["\uC0B4\uAE30 \uC88B\uC74C",(t.q>0?"+":"")+t.q+"\uC810"]);let s=[t.eco&&"\uC0DD\uD0DC \uC2DC\uC124",t.acc&&"\uAE38 \uC606\uC5D0 \uC9C0\uC5B4\uC694",t.wtr&&"\uBB3C \uBC14\uB85C \uC606\uC5D0\uB9CC",t.drag&&"\uB04C\uC5B4\uC11C \uC774\uC5B4 \uC9C0\uC5B4\uC694",t.cl&&"\uAE68\uB057\uD55C \uC804\uAE30",t.riv&&"\uAC15 \uAC00\uAE4C\uC774 \uB450\uBA74 \uAC15\uC744 \uB354\uB7FD\uD600\uC694",t.wet&&"\uAC15 \uAC00\uAE4C\uC774 \uB450\uBA74 \uAC15\uC744 \uC0B4\uB824\uC694"].filter(Boolean);Q("#spec").innerHTML=`<button class="x" title="\uB2EB\uAE30">\xD7</button><small>${t.g}</small><h3>${t.n}</h3><p>${t.d}</p>${e?`<p class="lk">${e}</p>`:""}<table>${i.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join("")}</table>${s.length?`<p class="tg">${s.map(r=>`<i>${r}</i>`).join("")}</p>`:""}${Gf[n]?`<div class="rf"><b>\uC2E4\uC81C\uB85C\uB294</b>${Gf[n]}</div>`:""}`,Q("#spec").hidden=!1,Q("#info").hidden=!0}Q("#spec").addEventListener("click",n=>{n.target.classList.contains("x")&&(Q("#spec").hidden=!0)});Q("#tools").addEventListener("contextmenu",n=>{n.preventDefault();let t=n.target.closest("button");t&&mt[t.dataset.t]&&(No(t.dataset.t),Be(640,.04))});var kM=[["pop","\uC778\uAD6C","\uBA85"],["attract","\uB9E4\uB825","\uC810"],["happy","\uC0B4\uAE30 \uC88B\uC74C","\uC810"],["tall","\uACE0\uCE35 \uC544\uD30C\uD2B8","\uB3D9"],["eco","\uC0DD\uD0DC \uC810\uC218","\uC810"],["net","\uD55C \uD574\uC5D0 \uB0A8\uB294 \uB3C8","\uC5B5"],["job","\uC77C\uC790\uB9AC","%"],["school","\uD559\uAD50\uAC00 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["health","\uBCD1\uC6D0\uC774 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["safety","\uC18C\uBC29\uC11C\uAC00 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["culture","\uBB38\uD654 \uC2DC\uC124\uC774 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["green","\uACF5\uC6D0\uC774 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["clean","\uAE68\uB057\uD55C \uC804\uAE30","%"],["recycle","\uC7AC\uD65C\uC6A9","%"],["transit","\uBC84\uC2A4\xB7\uC790\uC804\uAC70 \uC774\uC6A9","%"],["jam","\uAE38 \uB9C9\uD798","%",1],["river","\uAC15\uBB3C \uAE68\uB057\uD568","\uC810"],["tap","\uC218\uB3D7\uBB3C\uC774 \uB2FF\uB294 \uC0AC\uB78C","%"],["co2","\uD0C4\uC18C \uBC30\uCD9C","",1],["tour","\uAD00\uAD11\uAC1D","\uBA85"]];function HM(){let n=I.hist.filter(t=>t.st);Q("#statbody").innerHTML=kM.map(([t,e,i,s])=>{let r=q.st[t],a=n.map(d=>d.st[t]).concat([r]),o=Math.min(...a,0),A=Math.max(...a,t==="co2"||t==="net"||t==="pop"||t==="tour"?1:100),c=n.length?n[n.length-1].st[t]:r,l=r-c,u=s?l<0:l>0,h=a.map((d,v)=>`${a.length>1?4+v/(a.length-1)*112:60},${34-(d-o)/(A-o||1)*28}`).join(" ");return`<div class="st"><small>${e}</small><b>${me(r)}<i>${i}</i></b><u class="${l?u?"up":"dn":""}">${l?(l>0?"+":"\u2212")+me(Math.abs(l)):"\u2013"}</u><svg viewBox="0 0 120 38">${o<0?`<line x1="0" x2="120" y1="${34-(0-o)/(A-o)*28}" y2="${34-(0-o)/(A-o)*28}" stroke="rgba(28,42,40,.3)" stroke-dasharray="2 2"/>`:""}<polyline points="${h}" fill="none" stroke="${s?"#b4472e":"#1f6f50"}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></div>`}).join("")}Q("#statbtn").onclick=()=>{HM(),Q("#stats").hidden=!1};Q("#stats").addEventListener("click",n=>{(n.target.id==="stats"||n.target.classList.contains("x"))&&(Q("#stats").hidden=!0)});function ZM(){let n=Object.keys(ti).filter(t=>I.pol[t]).length;Q("#polbtn").innerHTML=`\uC870\uB840<small>${n?n+"\uAC1C \uC2DC\uD589 \uC911":"\uB3C4\uC2DC\uC758 \uC57D\uC18D"}</small>`,!Q("#pol").hidden&&(Q("#pol").innerHTML='<h3>\uC870\uB840<button class="x">\uB2EB\uAE30</button></h3><p class="lead">\uB3C4\uC2DC \uBAA8\uB450\uAC00 \uC9C0\uD0A4\uB294 \uC57D\uC18D\uC774\uC5D0\uC694. \uD574\uB9C8\uB2E4 \uB3C8\uC774 \uB4E4\uACE0, \uC778\uAD6C\uAC00 \uB298\uC218\uB85D \uB354 \uB9CE\uC774 \uB4E4\uC5B4\uC694.</p>'+Object.keys(ti).map(t=>{let e=ti[t],i=!I.sand&&(I.lvl||0)<e.lv,s=Math.round(e.c*q.polK);return`<button data-p="${t}" class="${I.pol[t]?"on":""}${i?" lk":""}"><i></i><div><b>${e.n}</b><span>${i?`'${Ii[e.lv][1]}'\uAC00 \uB418\uBA74 \uC815\uD560 \uC218 \uC788\uC5B4\uC694`:e.d}</span></div><em>\uD55C \uD574 ${s}\uC5B5</em></button>`}).join(""))}Q("#polbtn").onclick=()=>{Q("#pol").hidden=!Q("#pol").hidden,xs()};Q("#pol").addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;if(t.classList.contains("x")){Q("#pol").hidden=!0;return}if($i())return ee("\uC870\uB840\uB294 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uC815\uD574\uC694","warn");let e=t.dataset.p;if(!I.sand&&(I.lvl||0)<ti[e].lv)return ee(`'${Ii[ti[e].lv][1]}'\uAC00 \uB418\uBA74 \uC815\uD560 \uC218 \uC788\uC5B4\uC694`,"warn");I.pol[e]=I.pol[e]?0:1,Be(I.pol[e]?700:300,.08,"triangle"),ee(I.pol[e]?`'${ti[e].n}' \uC870\uB840\uB97C \uC2DC\uC791\uD588\uC5B4\uC694`:`'${ti[e].n}' \uC870\uB840\uB97C \uBA48\uCDC4\uC5B4\uC694`),ol(),Uo(),Ki(),ts([])});var yp=[...Array(9).keys()].map(n=>{let t=document.createElement("button");return t.className="land pn",t.hidden=!0,t.onclick=()=>qM(n),Q("#lands").appendChild(t),t});function QM(){for(let n=0;n<9;n++){let t=Nh(I,n),e=yp[n];e.hidden=t<0||fe==="feedback"||fe==="menu",t>=0&&(e.innerHTML=`<b>${zc[n]}</b><span>\uB545 \uC0AC\uAE30 \xB7 ${me(t)}\uC5B5</span>`,e.classList.toggle("poor",I.money<t))}}function WM(){for(let n=0;n<9;n++){let t=yp[n];if(t.hidden)continue;Ze.set(n%3*22-66/2+22/2,0,(n/3|0)*22-66/2+22/2).project(pn),t.style.transform=`translate(${(Ze.x+1)/2*innerWidth}px,${(1-Ze.y)/2*innerHeight}px) translate(-50%,-50%)`;let e=(Ze.x+1)/2*innerWidth,i=(1-Ze.y)/2*innerHeight;t.style.visibility=Ze.z>1||en||i<96||i>innerHeight-170||e<300||e>innerWidth-150?"hidden":"visible"}}function qM(n){if($i())return ee("\uB545\uC740 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uC0AC\uC694","warn");let t=Nh(I,n);if(!(t<0)){if(I.money<t)return Be(160,.12,"square",.04),ee(`\uB3C8\uC774 \uBAA8\uC790\uB77C\uC694. ${el(zc[n],"\uC740","\uB294")} ${me(t)}\uC5B5\uC774 \uD544\uC694\uD574\uC694`,"warn");I.money-=t,I.own[n]=1,$c(),ee(`${el(zc[n],"\uC744","\uB97C")} \uC0C0\uC5B4\uC694. \uB3C4\uC2DC\uAC00 \uB113\uC5B4\uC84C\uC5B4\uC694`),_t.tx=n%3*22-66/2+22/2,_t.tz=(n/3|0)*22-66/2+22/2,_t.d=Math.min(54,_t.d*1.25),zn(),ol(),Ki(),ts([])}}var kf=new Ja,YM=new Jn(new k(0,1,0),0),Hf=new oe,Zf=new k;function lu(n){return Hf.set(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1),kf.setFromCamera(Hf,pn),kf.ray.intersectPlane(YM,Zf)?Zf:null}function il(n){let t=lu(n);if(!t)return null;let e=Math.floor(t.x+66/2),i=Math.floor(t.z+66/2);return e<0||i<0||e>=66||i>=66?null:[e,i]}var Qf=0,Wf=-1e9,_p=n=>n.some(t=>qe.some(([e,i])=>{let s=t%66+e,r=(t/66|0)+i;if(s<0||r<0||s>=66||r>=66)return!1;let a=I.t[te(s,r)];return wi(a)&&a!=="hwy"})),qf=n=>{let t=mt[I.t[n]];return!!(q.river[n]||t&&t.size===2&&(q.river[n+1]||q.river[n+66]||q.river[n+66+1]))},Yf=[14207395,13219466,16777215].map(n=>new Rt(n)),JM=[5814362,9425003,16765503,16743074].map(n=>new Rt(n)),XM=[7259890,16777215].map(n=>new Rt(n));function hu(n,t,e){let i=Gc(I,ze,n,t);if(i){!e&&performance.now()-Qf>600&&(ee(i,"warn"),Be(160,.12,"square",.04),Qf=performance.now());return}if(Y&&!Y.host)return ly(ze,n,t);Ep(ze,n,t,Y?Y.name:"")}function Ep(n,t,e,i){let s=te(t,e),r=!i||!Y||i===Y.name,a=jM(n,t,e,i),o;if(n==="doze"){let A=ps(I,s);o=_f(I,t,e,!!Os[A]);for(let c of o)Os[c]=0,delete I.by[c];r&&Be(220,.07,"sawtooth",.04),da(se(A%66),.2,se(A/66|0),8,Yf,1.4,5,.6)}else{let A=mt[n].size===2?.5:0;o=yf(I,n,t,e),Os[s]=n==="tree"?0:1,r&&(Hs[s]=performance.now()),i&&(I.by[s]=i),r&&Be((A?380:520)+Math.random()*120,A?.12:.06,"triangle"),da(se(t)+A,.1,se(e)+A,A?26:mt[n].drag?3:9,mt[n].g==="\uC790\uC5F0"||n==="wetland"?JM:Yf,A?2.4:1.5,5,A?.9:.6)}if(Y&&Y.who)for(let A of a.c)delete Y.who[A[0]];if(n!=="doze"&&mt[n].acc&&!_p(a.c.map(A=>A[0]))){let A=`${el(mt[n].n,"\uC740","\uB294")} \uAE38\uC5D0 \uB2FF\uC544\uC57C \uC77C\uC744 \uD574\uC694. \uBC14\uB85C \uC606\uC5D0 \uAE38\uC744 \uB193\uC544 \uC8FC\uC138\uC694.`;r?ee(A,"warn",6e3):Y&&Y.host&&Y.R.child("deny/"+(Y.lastU||"x")).set({m:A,t:Date.now()})}a.spent=a.m-I.money,a.post=a.c.map(A=>I.t[A[0]]),Yi=!0,Q("#money").textContent=me(I.money),ts(o)}var Gs=[];function jM(n,t,e,i){let s=te(t,e),r;if(n==="doze"){let o=ps(I,s);r=mt[I.t[o]]&&mt[I.t[o]].size===2?[o,o+1,o+66,o+66+1]:[o]}else r=mt[n].size===2?[s,s+1,s+66,s+66+1]:[s];let a={tl:n,who:i,at:I.year*12+I.month,m:I.money,c:r.map(o=>[o,I.t[o],I.lv[o],I.res[o],I.ter[o],I.by[o]||"",I.rot?I.rot[o]:void 0])};if(I.rot)for(let o of r)delete I.rot[o];return Gs.push(a),Gs.length>40&&Gs.shift(),a}function bp(){if($i())return ee("\uB418\uB3CC\uB9AC\uAE30\uB294 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uD560 \uC218 \uC788\uC5B4\uC694","warn");let n=Gs.pop();if(!n)return ee("\uB418\uB3CC\uB9B4 \uAC83\uC774 \uC5C6\uC5B4\uC694. \uB418\uB3CC\uB9AC\uAE30\uB294 \uC774\uBC88 \uB2EC\uC5D0 \uD55C \uAC83\uB9CC \uB3FC\uC694.","warn");if(I.year*12+I.month!==n.at)return Gs.length=0,ee("\uB2EC\uC774 \uBC14\uB00C\uC5B4\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB418\uB3CC\uB9AC\uAE30\uB294 \uBC29\uAE08 \uD55C \uAC83\uB9CC \uB3FC\uC694.","warn");if(n.c.some((t,e)=>I.t[t[0]]!==n.post[e]))return ee("\uADF8 \uC790\uB9AC\uAC00 \uC774\uBBF8 \uBC14\uB00C\uC5B4\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694","warn");if(n.spent<0&&I.money+n.spent<0)return Gs.push(n),ee("\uB3CC\uB824\uBC1B\uC740 \uB3C8\uC744 \uC774\uBBF8 \uC368\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694","warn");for(let[t,e,i,s,r,a,o]of n.c)I.t[t]=e,I.lv[t]=i,I.res[t]=s,I.ter[t]=r,a?I.by[t]=a:delete I.by[t],o!=null?(I.rot=I.rot||{})[t]=o:I.rot&&delete I.rot[t],Os[t]=0;I.money+=n.spent,Yi=!0,Be(420,.08,"triangle"),ts(n.c.map(t=>t[0])),ee(`\uB418\uB3CC\uB838\uC5B4\uC694 \xB7 ${n.who?n.who+" \xB7 ":""}${n.tl==="doze"?"\uCE58\uC6B0\uAE30":mt[n.tl].n}`)}var Yi=!1,Jf=0;function uu(n){if(!n||ze==="hand"||!Co()){Wi.visible&&(Wi.visible=gs.visible=!1,Ve=!0);return}let t=mt[ze]&&mt[ze].size===2?.5:0;Wi.scale.set(t?2:1,1,t?2:1),Wi.position.set(se(n[0])+t,.06,se(n[1])+t),Wi.visible=!0;{let i=te(n[0],n[1]),s=mt[ze];up.color.set(Gc(I,ze,n[0],n[1])?14239787:s&&s.acc&&!_p(s.size===2?[i,i+1,i+66,i+66+1]:[i])?15245850:3129201)}let e=mt[ze]&&mt[ze].r;gs.visible=!!e,e&&(gs.position.set(se(n[0])+t,.07,se(n[1])+t),gs.scale.set(e+.5,1,e+.5)),Ve=!0}var KM={tap:"\uC218\uB3D7\uBB3C\uC774 \uBAA8\uC790\uB77C\uC694",school:"\uD559\uAD50\uAC00 \uBA40\uC5B4\uC694",health:"\uBCF4\uAC74\uC18C\xB7\uBCD1\uC6D0\uC774 \uBA40\uC5B4\uC694",safety:"\uC18C\uBC29\uC11C\uAC00 \uBA40\uC5B4\uC694",culture:"\uB3C4\uC11C\uAD00\xB7\uBC15\uBB3C\uAD00 \uAC19\uC740 \uBB38\uD654 \uC2DC\uC124\uC774 \uBA40\uC5B4\uC694",road:"\uAE38\uACFC \uB2FF\uC544 \uC788\uC9C0 \uC54A\uC544\uC694",power:"\uC804\uAE30\uAC00 \uBAA8\uC790\uB77C\uC694",job:"\uC77C\uC790\uB9AC\uAC00 \uBD80\uC871\uD574\uC694",shop:"\uAC00\uAE4C\uC774\uC5D0 \uAC00\uAC8C\uAC00 \uC5C6\uC5B4\uC694",air:"\uACF5\uAE30\uAC00 \uB098\uBE60\uC694",green:"\uAC00\uAE4C\uC774\uC5D0 \uACF5\uC6D0\uC774\uB098 \uC232\uC774 \uC5C6\uC5B4\uC694",trash:"\uC4F0\uB808\uAE30\uAC00 \uC313\uC5EC\uC694",traffic:"\uAE38\uC774 \uB9C9\uD600\uC694"};function du(n){let t=Q("#info");if(!n){t.hidden=!0;return}let e=ps(I,te(n[0],n[1])),i=I.t[e],s=mt[i],r="",a=(A,c)=>`<p class="no">${qi(A)}${c}</p>`,o=(A,c)=>`<p class="ok">${qi(A)}${c}</p>`;if(!i)r=I.ter[e]===1?`<b>\uAC15</b><p>${q.riverScore>=70?"\uBB3C\uC774 \uB9D1\uC544 \uBC30\uAC00 \uB2E4\uB140\uC694.":"\uAC15 2\uCE78 \uC548\uC758 \uACF5\uC7A5\xB7\uBC1C\uC804\uC18C\xB7\uB9E4\uB9BD\uC9C0\uAC00 \uBB3C\uC744 \uB354\uB7FD\uD600\uC694."} \uAC15\uBB3C \uAE68\uB057\uD568 ${q.riverScore}\uC810</p>`:I.ter[e]===2?"<b>\uC232</b><p>\uAC00\uAE4C\uC6B4 \uACF3\uC758 \uACF5\uAE30\uB97C \uB9D1\uAC8C \uD574 \uC918\uC694. \uBCA0\uB294 \uB370 10\uC5B5, \uB2E4\uC2DC \uC2EC\uB294 \uB370 30\uC5B5\uC774 \uB4E4\uC5B4\uC694.</p>":`<b>\uBE48 \uB545</b><p>\uC774\uACF3\uC758 \uC624\uC5FC ${q.P[e].toFixed(1)}${q.P[e]>1.2?" \u2014 \uC9D1\uC744 \uC9D3\uAE30\uC5D4 \uACF5\uAE30\uAC00 \uB098\uBE60\uC694":""}${q.river[e]?" \xB7 \uAC15\uAC00\uB77C\uC11C \uD070\uBE44 \uB54C \uBB3C\uC5D0 \uC7A0\uACA8\uC694":""}</p>`;else if(s.cap){let A=q.fail[e]||[],c=q.hap[e];r=`<b>${s.n}</b><p>\uC0AC\uB294 \uC0AC\uB78C <b>${me(I.res[e])}</b> / ${me(s.cap)}\uBA85</p><div class="hp"><i style="width:${c}%;background:${tl(c>=70?70:c>=52?40:0)}"></i></div><p>\uC0B4\uAE30 \uC88B\uC74C ${c}\uC810${c>=70?" \u2014 \uC774\uC0AC \uC624\uACE0 \uC2F6\uC740 \uB3D9\uB124":c>=52?" \u2014 \uBE48\uC9D1\uC774 \uC788\uC73C\uBA74 \uC774\uC0AC \uC640\uC694":c<45?" \u2014 \uC0AC\uB78C\uB4E4\uC774 \uB5A0\uB098\uACE0 \uC788\uC5B4\uC694":" \u2014 52\uC810\uC774 \uB118\uC5B4\uC57C \uC774\uC0AC \uC640\uC694"}</p>`+(A.length?A.map(l=>a(l,KM[l])).join(""):o("good","\uBD88\uD3B8\uD55C \uC810\uC774 \uC5C6\uC5B4\uC694"))+(q.red[e]>0?o("good",`\uCC28\uB97C ${Math.round(q.red[e]*100)}% \uB35C \uD0C0\uC694`):"")+(s.eco?o("good","\uC0DD\uD0DC \uC8FC\uD0DD: \uC720\uC9C0\uBE44\uC640 \uC804\uAE30\uAC00 \uC801\uAC8C \uB4E4\uC5B4\uC694"):"")+(qf(e)?a("flood","\uAC15\uAC00\uB77C\uC11C \uD070\uBE44\uAC00 \uC624\uBA74 \uC7A0\uACA8\uC694"):"")}else{let A=[s.jobs&&`\uC77C\uC790\uB9AC ${me(s.jobs)}\uBA85`,s.pw&&(i==="bio"||i==="burn"?`\uC804\uAE30 \uAC00\uB4DD \uCC28\uBA74 +${s.pw} (\uC9C0\uAE08 \uB3C4\uC2DC \uC804\uCCB4 +${i==="bio"?q.bioNow:q.burnNow})`:`\uC804\uAE30 +${s.pw}`),s.use&&`\uC804\uAE30 \u2212${s.use}`,`\uD55C \uD574 \uC720\uC9C0\uBE44 ${s.up}\uC5B5`,s.co2&&`\uD0C4\uC18C ${s.co2>0?"+":""}${s.co2}`,s.tour&&`\uBCFC\uAC70\uB9AC ${s.tour}`].filter(Boolean).join(" \xB7 ");r=`<b>${s.n}</b><p>${s.d}</p>${A?`<p class="fact">${A}</p>`:""}`+(s.acc&&!q.access[e]?a("road","\uAE38\uACFC \uB2FF\uC544 \uC788\uC9C0 \uC54A\uC544 \uC26C\uACE0 \uC788\uC5B4\uC694"):"")+(qf(e)&&!Vc(i)?a("flood","\uAC15\uAC00\uB77C\uC11C \uD070\uBE44\uAC00 \uC624\uBA74 \uC7A0\uACA8\uC694"):"")+(q.nearWater[e]&&s.riv?a("flood","\uAC15\uBB3C\uC744 \uB354\uB7FD\uD788\uACE0 \uC788\uC5B4\uC694"):"")+(q.nearWater[e]&&s.wet?o("good","\uAC15\uBB3C\uC744 \uAC78\uB7EC \uC8FC\uACE0 \uC788\uC5B4\uC694"):"")}i&&I.by&&I.by[e]&&(r+=`<p class="fact">\uC9C0\uC740 \uC0AC\uB78C \xB7 ${zM(I.by[e])}</p>`),i&&s&&i!=="path"&&i!=="rotary"&&i!=="tree"&&(r+='<button class="turn">\uBC29\uD5A5 \uB3CC\uB9AC\uAE30</button>'),i&&s&&(r+=`<button class="more" data-k="${i}">\uC790\uC138\uD788</button>`),Kh=e,Y&&Y.host&&i&&Y.who&&Y.who[e]&&Y.who[e]!==Y.uid&&(r+=`<button class="ban" data-u="${Y.who[e]}">${Y.ban[Y.who[e]]?"\uC774 \uCE5C\uAD6C \uB2E4\uC2DC \uC9D3\uAC8C \uD558\uAE30":"\uC774 \uCE5C\uAD6C\uB9CC \uC7A0\uAE50 \uBA48\uCD94\uAE30"}</button>`),t.innerHTML='<button class="x" title="\uB2EB\uAE30">\xD7</button>'+r,t.hidden=!1}var Kh=-1,la=-1;function Sp(n){$i()?Y.R.child("acts").push({u:Y.uid,n:Y.name,k:"turn",x:n%66,y:n/66|0}):fu(n)}function fu(n){let t=I.t[n];!mt[t]||t==="path"||t==="rotary"||(I.rot=I.rot||{},I.rot[n]=wi(t)?(I.rot[n]!=null?I.rot[n]&1:Xc[n])^1:pp(n)+1&3,Hs[n]=0,fr=!0,Ve=!0,Be(600,.04,"triangle"),ts([n]),Ki())}Q("#info").addEventListener("click",n=>{n.target.classList.contains("x")?Q("#info").hidden=!0:n.target.classList.contains("more")?No(n.target.dataset.k):n.target.classList.contains("turn")&&Kh>=0&&Sp(Kh)});var Qi=new Map,Fn=null,sl=!1,Mo=-1,yo=0,pu=!1,ga=!0,kn=null,en=null;ni.addEventListener("contextmenu",n=>n.preventDefault());var Hn=null,xo=!1,_o=null,zs={yaw:0,pitch:0},wp=n=>Math.max(.14,Math.min(1.42,n));ni.addEventListener("pointerdown",n=>{if(fe==="menu")return;if(en)return gr();if(ni.setPointerCapture(n.pointerId),Qi.set(n.pointerId,[n.clientX,n.clientY]),ga=!1,kn=null,Qi.size===2){sl=!1,Fn=null,Hn=null;let e=[...Qi.values()];yo=Math.hypot(e[0][0]-e[1][0],e[0][1]-e[1][1]),_o=Math.atan2(e[1][1]-e[0][1],e[1][0]-e[0][0]);return}if(n.button===2||n.shiftKey||xo){Hn={x:n.clientX,y:n.clientY,m:0,b:n.button};return}if(n.button||ze==="hand"||pu||!Co()){let e=lu(n);Fn={g:e?e.clone():null,x:n.clientX,y:n.clientY,moved:0};return}let t=il(n);if(sl=!0,Mo=-1,la=-1,t){Mo=te(t[0],t[1]);let e=ps(I,Mo);mt[ze]&&I.t[e]===ze&&ze!=="path"&&ze!=="rotary"&&ze!=="tree"?la=e:hu(t[0],t[1])}});ni.addEventListener("pointermove",n=>{if(en)return;if(Qi.has(n.pointerId)){let e=Qi.get(n.pointerId);if(Qi.size===2){let i=n.clientX-e[0],s=n.clientY-e[1];Qi.set(n.pointerId,[n.clientX,n.clientY]);let r=[...Qi.values()],a=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]),o=Math.atan2(r[1][1]-r[0][1],r[1][0]-r[0][0]);if(yo&&cl(yo/a),yo=a,_o!==null){let A=o-_o;A>ge&&(A-=2*ge),A<-ge&&(A+=2*ge),_t.yaw-=A,_t.yawTo=_t.yaw}_o=o,Aa(i/2,s/2);return}Qi.set(n.pointerId,[n.clientX,n.clientY])}if(Hn){Hn.m+=Math.abs(n.clientX-Hn.x)+Math.abs(n.clientY-Hn.y),_t.yaw-=(n.clientX-Hn.x)*.007,_t.yawTo=_t.yaw,_t.pitch=wp(_t.pitch+(n.clientY-Hn.y)*.005),Hn.x=n.clientX,Hn.y=n.clientY,zn(),Ve=!0;return}if(Fn){Fn.moved+=Math.abs(n.clientX-Fn.x)+Math.abs(n.clientY-Fn.y),Fn.x=n.clientX,Fn.y=n.clientY;let e=lu(n);e&&Fn.g&&Fn.moved>6&&(_t.tx+=Fn.g.x-e.x,_t.tz+=Fn.g.z-e.z,Tp(),zn(),Ve=!0);return}let t=il(n);if(uu(t),uy(t),sl&&t&&(ze==="doze"?!$i():mt[ze].drag)){let e=te(t[0],t[1]);e!==Mo&&(Mo=e,la=-1,hu(t[0],t[1],!0))}});var Ip=n=>{if(Qi.delete(n.pointerId),yo=0,_o=null,la>=0&&n.type==="pointerup"&&Sp(la),la=-1,Hn&&Hn.b===2&&Hn.m<6&&fe!=="menu")if(mt[ze])No(ze);else{let t=il(n),e=t&&I.t[ps(I,te(t[0],t[1]))];mt[e]&&No(e)}Fn&&Fn.moved<=6&&fe!=="menu"&&!n.button&&du(il(n)),Fn=null,sl=!1,Hn=null};ni.addEventListener("pointerup",Ip);ni.addEventListener("pointercancel",Ip);ni.addEventListener("pointerleave",()=>uu(null));ni.addEventListener("wheel",n=>{if(n.preventDefault(),en||fe==="menu")return;kn=null,ga=!1;let t=performance.now(),e=!n.ctrlKey&&n.deltaMode===0&&(n.deltaX!==0||Math.abs(n.deltaY)<40||t-Wf<300);e&&(Wf=t),e?Aa(-n.deltaX*1.2,-n.deltaY*1.2):cl(Math.exp(n.deltaY*(n.deltaMode===1?33:n.deltaMode===2?innerHeight:1)*(n.ctrlKey?.01:.0015)))},{passive:!1});function cl(n){_t.d=Math.max(5,Math.min(70,_t.d*n)),zn(),Ve=!0}function Tp(){let n=66/2+2;_t.tx=Math.max(-n,Math.min(n,_t.tx)),_t.tz=Math.max(-n,Math.min(n,_t.tz))}function Aa(n,t){let e=_t.d/innerHeight*.9,i=Math.cos(_t.yaw),s=Math.sin(_t.yaw),r=1/Math.max(.45,Math.sin(_t.pitch));_t.tx-=(n*i+t*s*r)*e,_t.tz-=(-n*s+t*i*r)*e,Tp(),zn(),Ve=!0}var Eo={q:["yaw",1],e:["yaw",-1],r:["pitch",1],f:["pitch",-1]};addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||fe==="menu")return;let t=n.key.toLowerCase();t===" "?(pu=!0,n.preventDefault()):Eo[t]?(zs[Eo[t][0]]=Eo[t][1],kn=null):t==="z"&&(n.ctrlKey||n.metaKey)?(n.preventDefault(),Co()&&Q("#modal").hidden&&Q("#stats").hidden&&!en&&bp()):t==="escape"?(Q("#info").hidden=!0,Q("#pol").hidden=!0,Q("#spec").hidden=!0,en?gr():Co()&&Al("hand")):t==="arrowleft"||t==="a"?Aa(60,0):t==="arrowright"||t==="d"?Aa(-60,0):t==="arrowup"||t==="w"?Aa(0,60):(t==="arrowdown"||t==="s")&&Aa(0,-60)});addEventListener("keyup",n=>{let t=n.key.toLowerCase();t===" "?pu=!1:Eo[t]&&(zs[Eo[t][0]]=0)});for(let[n,t,e]of[["rl","yaw",1],["rr","yaw",-1],["tu","pitch",1],["td","pitch",-1]]){let i=Q("#"+n);i.onpointerdown=s=>{en||(i.setPointerCapture(s.pointerId),zs[t]=e,kn=null,ga=!1)},i.onpointerup=i.onpointercancel=()=>{zs[t]=0}}Q("#zi").onclick=()=>cl(.8);Q("#zo").onclick=()=>cl(1.25);Q("#orb").onclick=()=>{xo=!xo,Q("#orb").classList.toggle("sel",xo),ee(xo?"\uB04C\uBA74 \uD654\uBA74\uC774 \uB3CC\uC544\uAC00\uC694. \uB2E4\uC2DC \uB204\uB974\uBA74 \uAEBC\uC838\uC694.":"\uB3CC\uB824 \uBCF4\uAE30\uB97C \uAED0\uC5B4\uC694")};Q("#topv").onclick=()=>{_t.pitch=_t.pitch>1.2?.62:1.42,zn(),Ve=!0};var vo=!1;Q("#bgm").onclick=n=>{vo=!vo,n.currentTarget.textContent=vo?"\uC74C\uC545 \uB044\uAE30":"\uC74C\uC545 \uCF1C\uAE30",vo&&ur&&Q("#snd").click()};Q("#snd").onclick=n=>{ur=!ur,n.currentTarget.textContent=ur?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30"};document.querySelectorAll("#ov button").forEach(n=>n.onclick=()=>{dn=dn===n.dataset.o?"":n.dataset.o,ll()});function ll(){document.querySelectorAll("#ov button").forEach(n=>n.classList.toggle("sel",n.dataset.o===dn)),Q("#legend").textContent=q&&q.cov[dn]?`\uD30C\uB780 \uACF3\uC740 ${Ch[dn]} \uC2DC\uC124\uC774 \uB2FF\uB294 \uACF3 \xB7 \uCD08\uB85D \uC9D1\uC740 \uB2FF\uB294 \uC9D1, \uBE68\uAC04 \uC9D1\uC740 \uC548 \uB2FF\uB294 \uC9D1`:dn==="air"?"\uCD08\uB85D\uC740 \uB9D1\uC740 \uACF3, \uBCF4\uB77C\xB7\uAC08\uC0C9\uC740 \uC624\uC5FC\uB41C \uACF3":dn==="move"?"\uB3C4\uB85C: \uCD08\uB85D\uC740 \uD55C\uC0B0, \uBE68\uAC15\uC740 \uB9C9\uD798 \xB7 \uD30C\uB780 \uC9D1\uC740 \uBC84\uC2A4\xB7\uC790\uC804\uAC70\uB97C \uD0C0\uB294 \uC9D1":dn==="happy"?"\uC9D1: \uCD08\uB85D\uC740 \uD589\uBCF5, \uBE68\uAC15\uC740 \uBD88\uB9CC":"",mp(),Ve=!0}function $M(){let n=[];for(let i=0;i<4356;i++)$n(I.t[i])&&pr(i,"road").length&&n.push(i);if(!n.length)return ee("\uB3C4\uB85C\uAC00 \uC788\uC5B4\uC57C \uBC84\uC2A4\uB97C \uD0C8 \uC218 \uC788\uC5B4\uC694","warn");let t=n[Math.random()*n.length|0],e=pr(t,"road");en={a:t,b:e[Math.random()*e.length|0],t:0,h:null},kn=null,pn.near=.08,pn.fov=58,pn.updateProjectionMatrix(),Je.fog.near=10,Je.fog.far=150,document.body.classList.add("ride"),Q("#ride").innerHTML="\uBC84\uC2A4<br>\uB0B4\uB9AC\uAE30",Q("#info").hidden=!0,uu(null),ee("\uBC84\uC2A4\uC5D0 \uD0D4\uC5B4\uC694. \uD654\uBA74\uC744 \uB204\uB974\uBA74 \uB0B4\uB824\uC694.")}function gr(){en=null,Q("#ride").innerHTML="\uBC84\uC2A4<br>\uD0C0\uAE30",pn.near=1,pn.fov=32,pn.updateProjectionMatrix(),document.body.classList.remove("ride"),zn(),Ve=!0}function ty(n){let t=en;if(!$n(I.t[t.a])||!$n(I.t[t.b]))return gr();if(t.t+=n*1.25,t.t>=1){t.t-=1;let l=pr(t.b,"road").filter(h=>h!==t.a),u=l.length?l[Math.random()*l.length|0]:t.a;t.a=t.b,t.b=u}let e=se(t.a%66),i=se(t.a/66|0),s=se(t.b%66)-e,r=se(t.b/66|0)-i,a=Math.atan2(s,r),o=e+s*t.t-r*.17,A=i+r*t.t+s*.17,c=I.ter[t.a]===1||I.ter[t.b]===1?.055:.025;t.h===null&&(t.h=a),t.h+=((a-t.h+3*ge)%(2*ge)-ge)*Math.min(1,n*3.2),ye("busv",o,c,A,a),he.busv.instanceMatrix.needsUpdate=!0,pn.position.set(o-Math.sin(t.h)*1.25,c+.5,A-Math.cos(t.h)*1.25),pn.lookAt(o+Math.sin(t.h)*2.5,c+.28,A+Math.cos(t.h)*2.5)}Q("#ride").onclick=()=>{fe==="menu"||fe==="feedback"||(en?gr():$M())};var mi=0,Fs=null,Hh=0,Xf=0;var uo=0,Ci=0;Q("#go").onclick=()=>{fe==="design"&&(Fs={pop:q.pop,attract:q.attract,eco:q.eco,sc:{...q.sc},money:I.money},fe="run",Al("hand"),Os.fill(0),mi=0,ga=!0,Pe===0&&(Pe=1),dn="",ll(),Q("#info").hidden=!0,Be(440,.1,"triangle"),Be(660,.15,"triangle",.06,.1),xs())};Q("#spd").onclick=n=>{Pe=Pe===1?3:1,n.currentTarget.textContent=Pe===1?"\uBE60\uB974\uAC8C":"\uBCF4\uD1B5 \uC18D\uB3C4"};document.querySelectorAll("#time button[data-s]").forEach(n=>n.onclick=()=>{if($i())return ee("\uC2DC\uAC04\uC740 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uC6C0\uC9C1\uC5EC\uC694","warn");Pe=+n.dataset.s,Q("#time").classList.remove("wait"),ts([]),ks=0,Zs(),Be(Pe?620:380,.05)});function Rp(){let n=Q("#inc");q&&(fe==="run"&&Pe===0?(n.textContent="\uC2DC\uAC04\uC774 \uBA48\uCDB0 \uC788\uC5B4\uC694",n.className="bad"):(n.textContent=`${q.st.net>=0?"+":"\u2212"}${me(Math.abs(q.st.net)/12)}\uC5B5 / \uB2EC`,n.className=q.st.net<0?"bad":""))}function Zs(){Rp(),document.querySelectorAll("#time button[data-s]").forEach(n=>n.classList.toggle("on",+n.dataset.s===Pe)),Q("#skip").classList.toggle("on",!!ks)}function ey(){Fs=hl={pop:q.pop,attract:q.attract,eco:q.eco,sc:{...q.sc},money:I.money},ha={done:[],level:0},ks=0,ua=-1,fe="run",Os.fill(0),mi=0,ga=!1,Pe=1,Zs(),xs()}function mu(){let n=vf(I);q=Ar(I);let t=null,e=0;for(let i of n.ev)if(i.k==="move")t=i,i.top.forEach(([s,r],a)=>setTimeout(()=>{Ro()&&BM(s,r)},a*150/Pe));else if(i.k==="flood")if(e=1,document.body.classList.add("rain"),setTimeout(()=>document.body.classList.remove("rain"),2600/Math.max(1,Pe)),i.hit.length){ee(`\uD070\uBE44\uAC00 \uB0B4\uB824 \uAC15\uAC00 \uAC74\uBB3C ${i.hit.length}\uACF3\uC774 \uBB3C\uC5D0 \uC7A0\uACBC\uC5B4\uC694. \uACE0\uCE58\uB294 \uB370 ${i.hit.length*80}\uC5B5\uC774 \uB4E4\uC5C8\uC5B4\uC694`,"warn"),Be(120,.5,"sawtooth",.05);for(let s of i.hit)Hs[s]=performance.now(),da(se(s%66),.3,se(s/66|0),14,XM,2,6,.9)}else ee("\uD070\uBE44\uAC00 \uB0B4\uB838\uC9C0\uB9CC \uAC15\uAC00\uB97C \uBE44\uC6CC \uB46C\uC11C \uD53C\uD574\uAC00 \uC5C6\uC5C8\uC5B4\uC694");else i.k==="heat"?(e=1,ee(i.n?`\uD3ED\uC5FC\uC774\uC5D0\uC694. \uB098\uBB34 \uADF8\uB298\uC774 \uC5C6\uB294 \uB3D9\uB124 ${i.n}\uACF3\uC5D0\uC11C \uC0AC\uB78C\uB4E4\uC774 \uB5A0\uB098\uC694`+(i.dark?". \uC5D0\uC5B4\uCEE8 \uB54C\uBB38\uC5D0 \uC804\uAE30\uB3C4 \uBAA8\uC790\uB77C\uC694":""):"\uD3ED\uC5FC\uC774 \uC654\uC9C0\uB9CC \uB098\uBB34 \uADF8\uB298 \uB355\uBD84\uC5D0 \uC798 \uB118\uACBC\uC5B4\uC694",i.n?"warn":"")):i.k==="fire"?(e=1,ee(`${mt[I.t[i.i]].n}\uC5D0 \uBD88\uC774 \uB0AC\uC5B4\uC694. \uC18C\uBC29\uC11C\uAC00 \uBA40\uC5B4\uC11C \uB2A6\uAC8C \uAED0\uC5B4\uC694. \uACE0\uCE58\uB294 \uB370 150\uC5B5\uC774 \uB4E4\uC5C8\uC5B4\uC694`,"warn"),Hs[i.i]=performance.now(),da(se(i.i%66),ou(i.i)*.6,se(i.i/66|0),24,[new Rt(16742973),new Rt(16765503),new Rt(5593180)],2,2,1.1),Be(140,.5,"sawtooth",.05)):i.k==="aid"?(e=1,ee("\uC608\uC0B0\uC774 \uBC14\uB2E5\uB098\uC11C \uB098\uB77C\uC5D0\uC11C \uAE34\uAE09 \uC9C0\uC6D0\uAE08\uC744 \uBCF4\uB0C8\uC5B4\uC694. \uC720\uC9C0\uBE44\uAC00 \uD070 \uAC83\uBD80\uD130 \uCE58\uC6B0\uACE0(\uCE58\uC6B0\uAE30\uB294 \uB3C8\uC774 \uC548 \uB4E4\uC5B4\uC694), \uC9D1\uACFC \uC77C\uD130\uB97C \uB2E4\uC2DC \uC0B4\uB824 \uBCF4\uC138\uC694.","warn",1e4)):i.k==="dust"&&(e=1,ee(`\uBBF8\uC138\uBA3C\uC9C0 \uACBD\uBCF4. \uACF5\uAE30\uAC00 \uB098\uC05C \uB3D9\uB124 ${i.n}\uACF3\uC5D0\uC11C \uC0AC\uB78C\uB4E4\uC774 \uB5A0\uB098\uC694`,"warn"));e||(I.month===2&&t&&t.out>t.inn?ee(`\uC774\uBC88 \uB2EC ${me(t.out-t.inn)}\uBA85\uC774 \uB3C4\uC2DC\uB97C \uB5A0\uB0AC\uC5B4\uC694`,"warn"):I.month===2&&t&&t.inn>0?ee(`\uC774\uBC88 \uB2EC ${me(t.inn)}\uBA85\uC774 \uC774\uC0AC \uC654\uC5B4\uC694`):I.month===4&&q.supply<q.demand?ee("\uC804\uAE30\uAC00 \uBAA8\uC790\uB77C \uC815\uC804\uC774 \uB410\uC5B4\uC694","warn"):I.month===5&&q.left>0?ee("\uCE58\uC6B0\uC9C0 \uBABB\uD55C \uC4F0\uB808\uAE30\uAC00 \uC313\uC774\uACE0 \uC788\uC5B4\uC694","warn"):I.month===6&&q.attract>=50&&q.room-q.pop<q.pop*.03?ee("\uC774\uC0AC \uC624\uACE0 \uC2F6\uC740 \uC0AC\uB78C\uC740 \uB9CE\uC740\uB370 \uBE48\uC9D1\uC774 \uC5C6\uC5B4\uC694","warn"):I.month===8&&q.attract>=50&&q.jobs<q.workers*.8?ee("\uC77C\uC790\uB9AC\uAC00 \uBAA8\uC790\uB77C \uC0AC\uB78C\uB4E4\uC774 \uC624\uAE30\uB97C \uB9DD\uC124\uC5EC\uC694","warn"):I.month===9&&q.jam>2?ee("\uCD9C\uADFC\uAE38\uC774 \uAF49 \uB9C9\uD614\uC5B4\uC694","warn"):I.month===10&&q.eco>=55&&ee("\uC0C8\uB4E4\uC774 \uB3C4\uC2DC\uB85C \uB3CC\uC544\uC654\uC5B4\uC694")),I.month===7&&!en&&(ei.now=cu(),ei.nowY=I.year),Uo(),fr=!0,xs(),Ay(),Os.fill(0),Gs.length=0;for(let i of n.done){ha.done.push(i),ee(`\uB3C4\uC804 \uC131\uACF5 \xB7 ${i.t} \xB7 \uC0C1\uAE08 ${me(i.r)}\uC5B5`),$c(),Ci=Math.max(Ci,3);for(let s in mt)mt[s].lock&&I.mi>=mt[s].lock&&!oa["u"+s]&&(oa["u"+s]=1,oa[s]=1)}if(n.levelUp&&(ha.level=n.levelUp,ee(`'${Ii[n.levelUp][1]}'\uAC00 \uB410\uC5B4\uC694. ${Rh[n.levelUp]||""}`),$c(),Ci=Math.max(Ci,5),!I.sand))for(let i in mt)mt[i].lv===n.levelUp&&(oa[i]=1);if((n.done.length||n.levelUp)&&Q("#repbtn").classList.add("new"),I.month>=12){let i=I.hist.length?I.hist[I.hist.length-1].pop:hl.pop,s=Mf(I);q=s.a,ee(`${s.rec.y}\uB144\uCC28 \uBCF4\uACE0\uC11C \xB7 \uC774\uC0AC \uC628 \uC0AC\uB78C +${me(s.rec.moved.in)} \xB7 \uB5A0\uB09C \uC0AC\uB78C \u2212${me(s.rec.moved.out)}`,s.rec.moved.out>s.rec.moved.in?"warn":""),Q("#repbtn").classList.add("new"),s.rec.pop>i*1.03&&(Ci=Math.max(Ci,6)),ks&&(Pe=ks,ks=0,Zs(),ts([])),xs(),Ki()}}var ha={done:[],level:0},hl=null,ks=0,ua=-1;function Cp(){en&&gr();let n=I.hist[I.hist.length-1];Fs=n?{pop:n.pop,attract:n.attract,eco:n.eco,sc:n.sc}:hl;let t={rec:{y:I.year,moved:I.moved,flood:I.flood,fin:{tax:Math.round(I.fin.tax),up:Math.round(I.fin.up),grant:Math.round(I.fin.grant)}},done:ha.done,levelUp:ha.level};ha={done:[],level:0},Q("#repbtn").classList.remove("new"),Y||(ua<0&&(ua=Pe),Pe=0,Zs());let e=(l,u)=>l===u?"<u>\u2013</u>":l>u?`<u class="up">+${l-u}</u>`:`<u class="dn">\u2212${u-l}</u>`,i=q.prob,s=[],r={tap:["\uC218\uB3C4\uAF2D\uC9C0\uC5D0\uC11C \uBB3C\uC774 \uC798 \uC548 \uB098\uC640\uC694.","\uAC15\uC774\uB098 \uD638\uC218 \uBC14\uB85C \uC606\uC5D0 \uC815\uC218\uC7A5\uC744 \uC9C0\uC5B4\uC694. \uD55C \uACF3\uC774 4\uB9CC \uBA85\uC5D0\uAC8C \uBB3C\uC744 \uBCF4\uB0B4\uC694.","happy"],school:["\uD559\uAD50\uAC00 \uB108\uBB34 \uBA40\uC5B4\uC694.",`\uC9D1\uC5D0\uC11C ${mt.school.svc[1]}\uCE78 \uC548\uC5D0 \uD559\uAD50\uB97C \uC9C0\uC5B4\uC694.`,"school"],health:["\uC544\uD50C \uB54C \uAC08 \uACF3\uC774 \uC5C6\uC5B4\uC694.",`\uC9D1\uC5D0\uC11C ${mt.clinic.svc[1]}\uCE78 \uC548\uC5D0 \uBCF4\uAC74\uC18C\uB97C \uC9C0\uC5B4\uC694.`,"health"],safety:["\uBD88\uC774 \uB098\uBA74 \uB204\uAC00 \uAEBC \uC8FC\uB098\uC694?",`\uC9D1\uC5D0\uC11C ${mt.fire.svc[1]}\uCE78 \uC548\uC5D0 \uC18C\uBC29\uC11C\uB97C \uC9C0\uC5B4\uC694.`,"safety"],culture:["\uCC45 \uC77D\uACE0 \uAD6C\uACBD\uD560 \uACF3\uC774 \uC5C6\uC5B4\uC694.","\uB3C4\uC11C\uAD00\uC774\uB098 \uBC15\uBB3C\uAD00\uC744 \uC9C0\uC5B4\uC694.","culture"],power:["\uC804\uAE30\uAC00 \uBAA8\uC790\uB77C \uBD88\uC774 \uC790\uAFB8 \uAEBC\uC838\uC694.","\uBC1C\uC804\uC18C\uB97C \uB354 \uC9C0\uC5B4\uC694. \uD0DC\uC591\uAD11\xB7\uD48D\uB825\uC774\uBA74 \uACF5\uAE30\uB3C4 \uB9D1\uC544\uC694.","happy"],job:["\uC77C\uD560 \uACF3\uC774 \uC5C6\uC5B4\uC694.","\uC0C1\uAC00\uB098 \uC0AC\uBB34 \uBE4C\uB529, \uCE5C\uD658\uACBD \uACF5\uC7A5 \uAC19\uC740 \uC77C\uD130\uB97C \uB354 \uC9C0\uC5B4\uC694.","happy"],shop:["\uAC00\uAC8C\uAC00 \uB108\uBB34 \uBA40\uC5B4\uC694.","\uC9D1 \uAC00\uAE4C\uC774\uC5D0 \uAC00\uAC8C\uB97C \uC9C0\uC5B4\uC694. \uC0C1\uAC00\uB294 5\uCE78, \uC2DC\uC7A5\uC740 8\uCE78\uAE4C\uC9C0 \uB2FF\uC544\uC694.","happy"],air:["\uACF5\uAE30\uAC00 \uB098\uBE60\uC11C \uAE30\uCE68\uC774 \uB098\uC694.","\uACF5\uC7A5\xB7\uC11D\uD0C4 \uBC1C\uC804\uC18C\uB97C \uC9D1\uC5D0\uC11C \uBA40\uB9AC \uC62E\uAE30\uAC70\uB098 \uC5C6\uC560\uC694. \uB098\uBB34\uB294 \uC5F0\uAE30\uB97C \uC808\uBC18\uAE4C\uC9C0\uB9CC \uC53B\uC5B4 \uC918\uC694.","air"],green:["\uB6F0\uC5B4\uB180 \uACF5\uC6D0\uC774 \uC5C6\uC5B4\uC694.","\uC9D1 \uAC00\uAE4C\uC774\uC5D0 \uACF5\uC6D0\uC744 \uB9CC\uB4E4\uC5B4\uC694. \uACF5\uC6D0\uC740 3\uCE78\uAE4C\uC9C0 \uB2FF\uC544\uC694.","happy"],trash:["\uC4F0\uB808\uAE30\uAC00 \uAE38\uC5D0 \uC313\uC5EC\uC694.","\uC7AC\uD65C\uC6A9 \uC13C\uD130\uB97C \uC9C0\uC5B4\uC694.","happy"],traffic:["\uAE38\uC774 \uAF49 \uB9C9\uD600\uC694.","\uBC84\uC2A4 \uC815\uB958\uC7A5\xB7\uAC77\uB294 \uAE38\uC744 \uB193\uAC70\uB098 \uAE38\uC744 \uD558\uB098 \uB354 \uB0B4\uC694.","move"]};Object.keys(i).sort((l,u)=>i[u]-i[l]).forEach(l=>{i[l]>q.pop*.04&&s.push([l,...r[l],`${ki(i[l])} \uBA85`])}),t.rec.flood&&s.unshift(["flood","\uAC15\uAC00 \uAC74\uBB3C\uC774 \uBB3C\uC5D0 \uC7A0\uACBC\uC5B4\uC694.","\uAC15\uAC00\uC5D0\uB294 \uACF5\uC6D0\uC774\uB098 \uC2B5\uC9C0\uCC98\uB7FC \uC7A0\uACA8\uB3C4 \uAD1C\uCC2E\uC740 \uAC83\uB9CC \uB46C\uC694.","",`${t.rec.flood}\uACF3`]),q.riverScore<50&&s.push(["flood","\uAC15\uBB3C\uC774 \uB354\uB7EC\uC6CC \uBB3C\uACE0\uAE30\uAC00 \uC0AC\uB77C\uC84C\uC5B4\uC694.","\uAC15 2\uCE78 \uC548\uC758 \uACF5\uC7A5\xB7\uBC1C\uC804\uC18C\xB7\uB9E4\uB9BD\uC9C0\uB97C \uC62E\uACA8\uC694.","air","\uAC15"]),q.sewage>.2&&s.push(["flood","\uC4F0\uACE0 \uBC84\uB9B0 \uBB3C\uC774 \uADF8\uB300\uB85C \uAC15\uC73C\uB85C \uAC00\uC694.",`\uBB3C \uC815\uD654 \uC13C\uD130\uB97C \uC9C0\uC5B4\uC694. \uD55C \uACF3\uC774 ${ki(mt.water.wcap)} \uBA85\uC758 \uBB3C\uC744 \uAC78\uB7EC\uC694.`,"","\uAC15"]),q.noAccess&&s.unshift(["road","\uC6B0\uB9AC \uAC74\uBB3C \uC55E\uC5D0 \uAE38\uC774 \uC5C6\uC5B4\uC694.","\uAC74\uBB3C\uC740 \uAE38 \uBC14\uB85C \uC606\uC5D0 \uC788\uC5B4\uC57C \uC77C\uC744 \uD574\uC694. \uAC77\uB294 \uAE38\uB3C4 \uAD1C\uCC2E\uC544\uC694.","@"+q.lost,`${q.noAccess}\uACF3`]),q.sc.energy<40&&q.supply>=q.demand&&s.push(["air","\uC11D\uD0C4\uC744 \uD0DC\uC6B4 \uC5F0\uAE30\uAC00 \uD558\uB298\uC744 \uB36E\uC5B4\uC694.","\uC11D\uD0C4 \uBC1C\uC804\uC18C\uB97C \uD0DC\uC591\uAD11\xB7\uD48D\uB825\uC73C\uB85C \uBC14\uAFD4\uC694.","air","\uC804\uAE30"]),q.sc.waste<40&&q.left<=0&&s.push(["trash","\uC4F0\uB808\uAE30\uB97C \uBB3B\uAE30\uB9CC \uD558\uBA74 \uB545\uC774 \uBCD1\uB4E4\uC5B4\uC694.","\uB9E4\uB9BD\uC9C0 \uB300\uC2E0 \uC7AC\uD65C\uC6A9 \uC13C\uD130\uB97C \uC9C0\uC5B4\uC694.","air","\uC4F0\uB808\uAE30"]),q.st.co2>300&&q.pop>8e3&&s.push(["air","\uC6B0\uB9AC \uB3C4\uC2DC\uAC00 \uD0C4\uC18C\uB97C \uB108\uBB34 \uB9CE\uC774 \uB0B4\uBCF4\uB0B4\uC694.","\uC11D\uD0C4\xB7\uAC00\uC2A4 \uBC1C\uC804\uC18C\uB97C \uC904\uC774\uACE0 \uC232\uC744 \uB298\uB824\uC694.","",`\uD0C4\uC18C ${q.st.co2}`]),q.sc.move<30&&q.pop>3e3&&s.push(["traffic","\uCC28 \uB9D0\uACE0 \uB2E4\uB978 \uBC29\uBC95\uC73C\uB85C \uB2E4\uB2C8\uACE0 \uC2F6\uC5B4\uC694.",`\uC9D1 ${mt.bus.tr[1]}\uCE78 \uC548\uC5D0 \uBC84\uC2A4 \uC815\uB958\uC7A5, 2\uCE78 \uC548\uC5D0 \uAC77\uB294 \uAE38\uC744 \uB193\uC544\uC694.`,"move","\uAD50\uD1B5"]);let a=Object.keys(go).sort((l,u)=>q.sc[u]-q.sc[l])[0],o=I.hist,A=Math.max(1,o.length-1),c=o.map((l,u)=>`${12+u/A*216},${56-l.eco*.46}`).join(" ");Q("#rep").innerHTML=`<header><div><small>\uB3C4\uC2DC \uBCF4\uACE0\uC11C \xB7 ${t.rec.y}\uB144\uCC28 ${I.month+1}\uC6D4 \xB7 ${n?"\uC791\uB144\uACFC \uBE44\uAD50":"\uCC98\uC74C\uACFC \uBE44\uAD50"}</small><h2>${Mp()}</h2><p>\uC778\uAD6C <b>${me(q.pop)}\uBA85</b> \xB7 \uC774\uC0AC \uC628 \uC0AC\uB78C <b class="in">+${me(t.rec.moved.in)}</b> \xB7 \uB5A0\uB09C \uC0AC\uB78C <b class="out">\u2212${me(t.rec.moved.out)}</b></p><p>\uC62C\uD574 \uC9C0\uAE08\uAE4C\uC9C0 \uC138\uAE08 +${me(t.rec.fin.tax)}\uC5B5 \xB7 \uC720\uC9C0\uBE44 \u2212${me(t.rec.fin.up)}\uC5B5${q.care>20?` (\uD55C \uD574 \uC720\uC9C0\uBE44 ${me(q.up)}\uC5B5 \uAC00\uC6B4\uB370 \uD070 \uB3C4\uC2DC \uAD00\uB9AC\uBE44\uAC00 ${me(q.care)}\uC5B5)`:""} \xB7 \uC0DD\uD0DC \uC9C0\uC6D0\uAE08 +${me(t.rec.fin.grant)}\uC5B5</p></div>
  <div class="stamp${q.eco<Fs.eco-3?" dn":""}"><b>${q.eco}</b><span>${vp(q.eco)}</span></div></header>
  <div class="cols"><section><h3>\uC0AC\uB78C\uC744 \uBD80\uB974\uB294 \uD798</h3><div class="row att"><span>\uB9E4\uB825</span><div class="bar"><i style="width:${q.attract}%;background:${tl(q.attract>=60?70:q.attract>=46?40:0)}"></i></div><b>${q.attract}</b>${e(q.attract,Fs.attract)}</div><p class="note">${q.attract>=46?q.room-q.pop<q.pop*.03?"\uC774\uC0AC \uC624\uACE0 \uC2F6\uC5B4 \uD558\uC9C0\uB9CC \uBE48\uC9D1\uC774 \uBAA8\uC790\uB77C\uC694. \uC9D1\uC744 \uB354 \uC9C0\uC5B4\uC694.":q.jobs<q.workers*.85?"\uC77C\uC790\uB9AC\uAC00 \uBAA8\uC790\uB77C \uC624\uAE30\uB97C \uB9DD\uC124\uC5EC\uC694. \uC77C\uD130\uB97C \uB354 \uC9C0\uC5B4\uC694.":"\uC0B4\uAE30 \uC88B\uB2E4\uB294 \uC18C\uBB38\uC774 \uB098\uC11C \uC0AC\uB78C\uB4E4\uC774 \uC774\uC0AC \uC640\uC694.":"\uB9E4\uB825\uC774 46\uC810\uC744 \uB118\uC5B4\uC57C \uC0AC\uB78C\uB4E4\uC774 \uC774\uC0AC \uC640\uC694."}</p><h3>\uC0DD\uD0DC \uC810\uC218</h3>${Object.keys(go).map(l=>`<div class="row"><span>${go[l]}</span><div class="bar"><i style="width:${q.sc[l]}%;background:${tl(q.sc[l])}"></i></div><b>${q.sc[l]}</b>${e(q.sc[l],Fs.sc[l])}</div>`).join("")}
  ${ei.first&&ei.now?`<div class="ba"><figure><img src="${ei.first}" alt=""><figcaption>\uCC98\uC74C</figcaption></figure><figure><img src="${ei.now}" alt=""><figcaption>${ei.nowY||t.rec.y}\uB144\uCC28 \uC5EC\uB984</figcaption></figure></div>`:""}
  ${o.length>1?`<svg viewBox="0 0 240 64" class="spark"><polyline points="${c}" fill="none" stroke="#1f6f50" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${o.map((l,u)=>`<circle cx="${12+u/A*216}" cy="${56-l.eco*.46}" r="3.2" fill="#f3eee2" stroke="#1f6f50" stroke-width="2"/>`).join("")}<text x="4" y="10" font-size="8.5" fill="#6c7770">\uD574\uB9C8\uB2E4 \uC0DD\uD0DC \uC810\uC218</text></svg>`:""}</section>
  <section><h3>\uC2DC\uBBFC\uC758 \uC18C\uB9AC</h3>${s.slice(0,3).map(l=>`<div class="voice">${qi(l[0])}<div><b>${l[1]}</b><small>${l[4]}</small><p>${l[2]}</p></div>${l[3]?`<button data-o="${l[3]}">${l[3][0]==="@"?"\uADF8\uACF3\uC73C\uB85C \uAC00\uAE30":"\uC9C0\uB3C4\uC5D0\uC11C \uBCF4\uAE30"}</button>`:""}</div>`).join("")||`<div class="voice good">${qi("smile")}<div><b>\uC6B0\uB9AC \uB3C4\uC2DC\uAC00 \uC815\uB9D0 \uC88B\uC544\uC694.</b></div></div>`}
  <div class="voice good">${qi("good")}<div><b>\uC798\uD55C \uC810 \xB7 ${go[a]} ${q.sc[a]}\uC810</b></div></div>
  ${t.levelUp?`<div class="voice win">${qi("up")}<div><b>'${Ii[t.levelUp][1]}'\uB85C \uC790\uB790\uC5B4\uC694</b><p>${Rh[t.levelUp]||"\uB3C4\uC2DC\uAC00 \uD55C \uB2E8\uACC4 \uCEE4\uC84C\uC5B4\uC694."}${Object.keys(ti).some(l=>ti[l].lv===t.levelUp)?" \uC0C8 \uC870\uB840\uB3C4 \uC815\uD560 \uC218 \uC788\uC5B4\uC694.":""}</p></div></div>`:""}
  ${t.done.map((l,u)=>`<div class="voice win">${qi("medal")}<div><b>\uB3C4\uC804 \uC131\uACF5 \xB7 ${l.t}</b><p>\uC0C1\uAE08 ${me(l.r)}\uC5B5${Object.keys(mt).filter(h=>mt[h].lock===I.mi-t.done.length+u+1).map(h=>` \xB7 ${el(mt[h].n,"\uC744","\uB97C")} \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694`).join("")}${I.mi-t.done.length+u+1===xf?" \xB7 \uC778\uC99D \uB4A4\uC5D0\uB3C4 \uB3C4\uC2DC\uB294 \uACC4\uC18D \uC790\uB77C\uC694":""}</p></div></div>`).join("")}</section></div>
  <footer><p>\uBB34\uC5C7\uC744 \uBC14\uAFB8\uBA74 \uB354 \uC0B4\uAE30 \uC88B\uC544\uC9C8\uC9C0 \uC9DD\uACFC \uC774\uC57C\uAE30\uD574 \uBCF4\uC138\uC694.</p><button id="again">\uB3C4\uC2DC\uB85C \uB3CC\uC544\uAC00\uAE30</button></footer>`,Q("#modal").hidden=!1,t.done.length||q.pop>Fs.pop?$c():Be(330,.2,"triangle"),Q("#again").onclick=()=>jf(""),Q("#rep").querySelectorAll(".voice button").forEach(l=>l.onclick=()=>jf(l.dataset.o))}function jf(n){if(Q("#modal").hidden=!0,n&&n[0]==="@"){let t=+n.slice(1);t>=0&&(_t.tx=se(t%66),_t.tz=se(t/66|0),_t.d=16,zn(),du([t%66,t/66|0]))}else n&&(dn=n,ll());ua>=0&&(Pe=ua,ua=-1,Zs()),Ve=!0}Q("#repbtn").onclick=()=>{fe==="run"&&Cp()};Q("#skip").onclick=()=>{if($i())return ee("\uC2DC\uAC04\uC740 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uC6C0\uC9C1\uC5EC\uC694","warn");fe!=="run"||ks||(ks=Pe||1,Pe=14,Q("#time").classList.remove("wait"),Zs(),ts([]),ee("\uC62C\uD574 \uB05D\uAE4C\uC9C0 \uBE68\uB9AC \uAC10\uC544\uC694"))};function ma(n,t){if(en&&gr(),Vf||(Vf=1,VM(),al()),I=n,I.by||(I.by={}),t&&(I.month=2,Q("#mode").dataset.m==="sand"&&(I.sand=1,I.own.fill(1),I.money=5e3)),t&&(I.name=(Q("#name").value||"").trim().replace(/[<>&"']/g,"").replace(/시$/,"").slice(0,8)||"\uC6B0\uB9AC"),Os.fill(0),Hs.fill(0),ui.length=0,Ri.length=0,lr.length=0,Vs.length=0,fe="design",dn="",ll(),Ap(),au=hp(),q=Ar(I),fa(6.5,0),Uo(),Al("hand"),Q("#menu").hidden=!0,Q("#ui").hidden=!1,Q("#modal").hidden=!0,Q("#pol").hidden=!0,nl=I.kind==="grey"?5:0,_t.tx=tu,_t.tz=eu+1,_t.pitch=.74,_t.yaw=_t.yawTo=ge/4,_t.d=Math.max(24,Math.min(46,24*Math.max(1,1.6/pn.aspect))),zn(),Xh(performance.now()),gp(0,0),xp(0),t){ei.first=cu();try{localStorage.setItem(jh()+"-shot",ei.first)}catch{}}else if($i())ei.first="";else try{ei.first=localStorage.getItem(jh()+"-shot")||""}catch{}Gs.length=0,ei.now="",kn={t:0,d:_t.d,yaw:_t.yaw},fr=!0,Ve=!0,Pe=1,Q("#spd").textContent="\uBE60\uB974\uAC8C",xs(),Fo()&&ey(),Q("#time").classList.toggle("wait",!!(t||pa)),(t||pa)&&(Pe=0,Zs()),Ki()}var Pp=()=>!Po()||confirm("\uD558\uB358 \uB3C4\uC2DC\uAC00 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4\uC694. \uC0C8\uB85C \uC2DC\uC791\uD558\uBA74 \uADF8 \uB3C4\uC2DC\uB294 \uC9C0\uC6CC\uC838\uC694. \uC0C8\uB85C \uC2DC\uC791\uD560\uAE4C\uC694?");Q("#new1").onclick=()=>{Pp()&&(ma(or("grey"),1),ee("\uC0AC\uB78C\uB4E4\uC774 \uB5A0\uB098\uB294 \uD68C\uC0C9 \uB3C4\uC2DC\uC608\uC694. \uC9D1\uC744 \uB20C\uB7EC \uAE4C\uB2ED\uC744 \uC54C\uC544\uBCF4\uACE0, \uACE0\uCE5C \uB2E4\uC74C \uC704\uC758 \uC7AC\uC0DD\uC744 \uB20C\uB7EC\uC694.","",9e3))};document.querySelectorAll("#mode button").forEach(n=>n.onclick=()=>{Q("#mode").dataset.m=n.dataset.m,document.querySelectorAll("#mode button").forEach(t=>t.classList.toggle("on",t===n)),Q("#modetip").textContent=n.dataset.m==="sand"?"\uBAA8\uB4E0 \uAC74\uBB3C\uACFC \uB545\uC774 \uCC98\uC74C\uBD80\uD130 \uC5F4\uB824 \uC788\uC5B4\uC694. \uC608\uC0B0\uC740 \uBC8C\uC5B4\uC11C \uC368\uC57C \uD574\uC694.":"\uB3C4\uC2DC\uAC00 \uC790\uB77C\uB294 \uB9CC\uD07C \uC0C8 \uAC74\uBB3C\uACFC \uB545\uC774 \uC5F4\uB824\uC694."});Q("#new2").onclick=()=>{Pp()&&(ma(or("blank"),1),ee("\uAE38 \uC606\uC5D0 \uC9D1\uACFC \uC77C\uD130\uB97C \uC9D3\uACE0, \uC704\uC758 \uC7AC\uC0DD\uC744 \uB20C\uB7EC\uC694.","",7e3))};function gu(){let n=Po(1);Q("#mkc").hidden=!n,n&&(Q("#mkc").textContent=`${n.name||"\uC6B0\uB9AC"}\uC2DC \uB2E4\uC2DC \uC5F4\uAE30${n.code?" \xB7 "+n.code:""}`);let t=Po();t&&(Q("#cont").hidden=!1,Q("#cont").textContent=`${t.name||"\uC6B0\uB9AC"}\uC2DC \uC774\uC5B4\uC11C \uD558\uAE30`,Q("#cont").onclick=()=>ma(t))}Q("#home").onclick=()=>{Ro()&&!Fo()||Y&&!confirm(Y.host?"\uC9C0\uAE08 \uB098\uAC00\uBA74 \uD559\uC0DD\uB4E4 \uD654\uBA74\uC774 \uBA48\uCDB0\uC694. \uB3C4\uC2DC\uB294 \uC800\uC7A5\uB418\uACE0, \uCCAB \uD654\uBA74\uC5D0\uC11C \uAC19\uC740 \uCF54\uB4DC\uB85C \uB2E4\uC2DC \uC5F4 \uC218 \uC788\uC5B4\uC694. \uB098\uAC08\uAE4C\uC694?":"\uD568\uAED8 \uD558\uB358 \uB3C4\uC2DC\uC5D0\uC11C \uB098\uAC08\uAE4C\uC694?")||(Ki(),Y&&Y.host&&(prompt(`\uB3C4\uC2DC\uB294 \uC774 \uCEF4\uD4E8\uD130\uC5D0 \uC800\uC7A5\uB410\uC5B4\uC694. \uB2E4\uC74C \uC2DC\uAC04\uC5D0 \uC774\uC5B4\uC11C \uD558\uB824\uBA74 \uADF8\uB0E5 [\uD655\uC778]\uC744 \uB20C\uB7EC\uC694.

\uC218\uC5C5\uC774 \uBAA8\uB450 \uB05D\uB098\uC11C \uC11C\uBC84\uC5D0 \uC62C\uB77C\uAC04 \uB3C4\uC2DC(\uD559\uC0DD \uBCC4\uBA85 \uD3EC\uD568)\uAE4C\uC9C0 \uC9C0\uC6B0\uB824\uBA74 \uC544\uB798\uC5D0 \uC9C0\uC6B0\uAE30 \uB77C\uACE0 \uC368 \uC8FC\uC138\uC694.`)||"").trim()==="\uC9C0\uC6B0\uAE30"&&hy(),Mu(),pa=!1,en&&gr(),fe="menu",Q("#ui").hidden=!0,Q("#menu").hidden=!1,gu())};var Kf=performance.now(),Yc=0;function Np(n){requestAnimationFrame(Np);let t=(n-Kf)/1e3,e=Math.min(.05,t);if(Kf=n,!I)return;let i=Ro(),s=n/1e3,r=fe==="menu";if(kn){kn.t+=e/1.7;let c=1-Math.pow(1-Math.min(1,kn.t),3);_t.d=kn.d*(2.1-1.1*c),_t.yaw=_t.yawTo=kn.yaw+(1-c)*1.1,zn(),Ve=!0,kn.t>=1&&(kn=null)}else r||i&&ga&&!en&&!Fo()?(_t.yaw+=e*(r?.06:.045),_t.yawTo=_t.yaw,zn()):!en&&(zs.yaw||zs.pitch)?(_t.yaw+=zs.yaw*e*1.5,_t.yawTo=_t.yaw,_t.pitch=wp(_t.pitch+zs.pitch*e*.8),zn(),Ve=!0):!en&&Math.abs(_t.yawTo-_t.yaw)>.001&&(_t.yaw+=(_t.yawTo-_t.yaw)*Math.min(1,e*10),zn(),Ve=!0);if(fe==="run"){!Y||Y.host?(mi+=e*Pe,mi>=4.5&&(mi=0,mu())):mi=Math.min(4.5*.98,mi+e*Pe);let l=I.month+mi/4.5;if(Q("#prog").style.width=Q("#prog2").style.width=l/12*100+"%",fe==="run"&&fa(l,Math.max(0,Math.min(1,l>11?(l-11.1)/.6:1-l/.35))),Ci>0&&(uo-=e)<=0){Ci--,uo=.32;let u=mo[Math.random()*6|0];da(_t.tx+(Math.random()-.5)*12,5+Math.random()*3,_t.tz+(Math.random()-.5)*12,34,[u,u,mo[6]],3.2,1.6,1.3,0),Be(180+Math.random()*80,.25,"sawtooth",.03),Be(900+Math.random()*600,.3,"sine",.03,.05)}Pe&&(Hh-=e,Hh<=0&&(Hh=.7,DM())),FM(e*Math.min(Pe,2)),t>.036?++Yc>100&&fo>0&&(Yc=0,fo--,fo===2?document.body.classList.add("lowq"):fo===1?(fn.shadowMap.enabled=!1,Zn.castShadow=!1,Bo.needsUpdate=!0,ca.needsUpdate=!0):($h=.8,al())):Yc>0&&Yc--}else if(fe==="ending"){if(Xf+=e,fa(12,1),uo-=e,Ci>0&&uo<=0){Ci--,uo=.32;let c=mo[Math.random()*6|0];da(_t.tx+(Math.random()-.5)*12,4+Math.random()*2.5,_t.tz+(Math.random()-.5)*12,34,[c,c,mo[6]],3.2,1.6,1.3,0),Be(180+Math.random()*80,.25,"sawtooth",.03),Be(900+Math.random()*600,.3,"sine",.03,.05)}Xf>(Ci>0||Vs.length?3.4:1.8)&&Cp()}un.uT.value=s,Yi&&(Yi=!1,ol(),Uo(),n-Jf>3e3&&(Jf=n,Ki()),Y&&Y.snap&&Y.gotSim&&!kn&&n-Y.t0>1500&&(Y.snap=0,Fs=hl={pop:q.pop,attract:q.attract,eco:q.eco,sc:{...q.sc},money:I.money},Xh(n),ei.first=cu())),(fr||To)&&Xh(n);let a=i||r||en;if(!(a||Vs.length||lr.length||Ve||To))return;let A=i?e*Pe:a?e:0;gp(A,s),en&&ty(e),xp(s),PM(a?Math.max(e,A):e,a),NM(e),UM(e,i&&!en),WM(),Bp(),fn.render(Je,pn),Ve=!1}I=or("grey");q=Ar(I);al();Ap();au=hp();fa(6.5,0);Uo();_t.d=22;_t.pitch=.55;_t.tx=tu-3;_t.tz=eu;zn();fe="menu";gu();Q("#load").hidden=!0;Q("#btns").hidden=!1;requestAnimationFrame(Np);window.__eco={big:n=>!!(mt[n]&&mt[n].size===2),way:n=>wi(n),wtr:n=>!!(mt[n]&&mt[n].wtr),turn:n=>fu(n),inspect:(n,t)=>du([n,t]),month:()=>mu(),get S(){return I},get A(){return q},get q(){return fo},apply:(n,t,e)=>{ze=n,hu(t,e,!0),ze="hand"},env:(n,t)=>{fa(n,t),Ve=!0},view:_t,placeCam:()=>{zn(),Ve=!0}};var ny={apiKey:"AIzaSyDoBh4-q3hg8c0nhPeoTmxCmoFX_-_MtRk",authDomain:"tier-maker-100ae.firebaseapp.com",databaseURL:"https://tier-maker-100ae-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"tier-maker-100ae",storageBucket:"tier-maker-100ae.firebasestorage.app",messagingSenderId:"875196065987",appId:"1:875196065987:web:6c64be70e309c32d12da76"},Zh="https://www.gstatic.com/firebasejs/10.12.2/",$f="23456789ABCDEFGHJKLMNPQRSTUVWXYZ",bo=!0,Y=null,aa=null,Lo=null,Do={},tp=0,ep="",$i=()=>!!(Y&&!Y.host),np=[15087942,3112912,15902976,9323693,2071915,16743074,43176,13849600].map(n=>new Rt(n)),pi=new Cs(new jn(.96,.96).rotateX(-ge/2),new oi({transparent:!0,opacity:.5,depthWrite:!1}),40);pi.count=0;pi.frustumCulled=!1;pi.renderOrder=3;Je.add(pi);var Qh=[...Array(40)].map(()=>{let n=document.createElement("div");return n.className="peer",n.hidden=!0,Q("#fx").appendChild(n),n});function Wh(n){return new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.onload=t,i.onerror=()=>e(new Error("\uD568\uAED8 \uD558\uAE30 \uC11C\uBC84\uC5D0 \uB2FF\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC774 \uC8FC\uC18C\uC5D0\uC11C\uB294 \uB9C9\uD600 \uC788\uC744 \uC218 \uC788\uC5B4\uC694.")),document.head.appendChild(i)})}function xu(){return aa||(aa=(async()=>{let n=window.__FAKE_FB;n||(await Wh(Zh+"firebase-app-compat.js"),await Wh(Zh+"firebase-auth-compat.js"),await Wh(Zh+"firebase-database-compat.js"),n=window.firebase,n.apps.length||n.initializeApp(ny));let t=await n.auth().signInAnonymously();return{db:n.database(),uid:t.user.uid}})(),aa.catch(()=>{aa=null}),aa)}var Lp=n=>I.t[n]==="#"?"#"+I.lv[n]:I.t[n]?I.t[n]+(I.by[n]||I.rot&&I.rot[n]!=null?"|"+(I.by[n]||""):"")+(I.rot&&I.rot[n]!=null?"|"+I.rot[n]:""):null,vu=()=>({ft:Math.round(I.fin.tax),fu:Math.round(I.fin.up),fg:Math.round(I.fin.grant),lb:Y&&Y.lockB?1:0,ld:Y&&Y.lockD?1:0,money:Math.round(I.money),year:I.year,month:I.month,lvl:I.lvl||0,mi:I.mi,peak:I.peak||0,own:I.own.join(""),pol:Object.keys(I.pol).filter(n=>I.pol[n]).join(","),mi2:I.moved.in,mo2:I.moved.out,flood:I.flood,speed:Pe,hb:Date.now()}),iy=n=>String(n||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6),rl=n=>String(n||"").replace(/[<>&"'|/\\]/g,"").trim().slice(0,8),sy=/시발|씨발|씨바|시바|ㅅㅂ|ㅆㅂ|병신|ㅂㅅ|존나|졸라|좆|개새|새끼|지랄|꺼져|죽어|닥쳐|미친|바보|멍청|섹스|fuck|shit|sex|선생|쌤|샘|담임|teacher/i,ry=()=>["\uD478\uB978","\uB178\uB780","\uBE60\uB978","\uC6A9\uAC10\uD55C","\uC529\uC529\uD55C","\uC870\uC6A9\uD55C"][Math.random()*6|0]+["\uB2E4\uB78C\uC950","\uC218\uB2EC","\uCC38\uC0C8","\uACE0\uB798","\uC5EC\uC6B0","\uB450\uB8E8\uBBF8","\uB108\uAD6C\uB9AC","\uBC18\uB527\uBD88"][Math.random()*8|0].slice(0,3)+(1+Math.random()*99|0),jc=n=>{let t=rl(n);return!t||sy.test(t.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣa-z]/gi,""))?ry():t};async function ay(n){let{db:t,uid:e}=await xu(),i="";if(n){let c=(await t.ref(`city/${n}/meta`).get()).val();c&&c.owner===e&&(i=n)}if(!i)for(let c=0;c<10&&(i=Array.from({length:6},()=>$f[Math.random()*$f.length|0]).join(""),!!(await t.ref(`city/${i}/meta`).get()).val());c++);let s=t.ref("city/"+i);await s.child("meta").set({owner:e,name:I.name||"\uC6B0\uB9AC",kind:I.kind,sand:I.sand?1:0,created:Date.now()}),Y={code:i,host:!0,uid:e,name:"\uC120\uC0DD\uB2D8",R:s,lockB:0,lockD:0,rate:{},who:{},ban:{}},Lo=or(I.kind).ter;let r={},a={},o={};for(let c=0;c<4356;c++){let l=Lp(c);l&&(r[c]=l),I.ter[c]!==Lo[c]&&(a[c]=I.ter[c]),I.res[c]&&(o[c]=I.res[c])}await s.update({tiles:r,ter:a,res:o,sim:vu(),hist:I.hist.slice(-12),acts:null,deny:null});let A=new Set;return s.child("acts").on("child_added",c=>{if(A.has(c.key))return;A.add(c.key);let l=c.val();c.ref.remove(),oy(l)}),Dp(),mr(),Ki(),i}function oy(n){if(!n||!Y||!Y.host||fe!=="run")return;let t=n.x|0,e=n.y|0,i=String(n.k),s=String(n.u).replace(/[^\w-]/g,"").slice(0,40);if(!s||t!==n.x||e!==n.y||t<0||e<0||t>=66||e>=66||i!=="doze"&&i!=="turn"&&!na(i))return;let r=c=>{let l=Y.rate[s];l&&Date.now()-(l.d||0)<900||(l&&(l.d=Date.now()),Y.R.child("deny/"+s).set({m:c,t:Date.now()}))},a=Date.now(),o=Y.rate[s]||(Y.rate[s]={t:a,n:0,z:0,d:0});if(a-o.t>1e3&&(o.t=a,o.n=0),Y.lockB||Y.ban[s])return r("\uC120\uC0DD\uB2D8\uC774 \uC7A0\uAE50 \uBA48\uCDC4\uC5B4\uC694. \uD654\uBA74\uC744 \uBD10 \uC8FC\uC138\uC694");if(i==="turn"){let c=ps(I,te(t,e)),l=I.by[c];return l&&l!==jc(n.n)?r(`${l} \uCE5C\uAD6C\uAC00 \uC9C0\uC740 \uAC83\uC740 \uADF8 \uCE5C\uAD6C\uB098 \uC120\uC0DD\uB2D8\uB9CC \uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694`):a-o.z<300?void 0:(o.z=a,fu(c))}if(i==="doze"){if(Y.lockD)return r("\uC9C0\uAE08\uC740 \uC120\uC0DD\uB2D8\uB9CC \uCE58\uC6B8 \uC218 \uC788\uC5B4\uC694");if(a-o.z<800)return r("\uCE58\uC6B0\uAE30\uB294 \uCC9C\uCC9C\uD788 \uD558\uB098\uC529 \uD574\uC694");let c=ps(I,te(t,e)),l=I.by[c];if(l&&l!==jc(n.n))return r(`${l} \uCE5C\uAD6C\uAC00 \uC9C0\uC740 \uAC83\uC740 \uADF8 \uCE5C\uAD6C\uB098 \uC120\uC0DD\uB2D8\uB9CC \uCE58\uC6B8 \uC218 \uC788\uC5B4\uC694`);o.z=a}else if((o.n+=mt[i].drag?.3:1)>8)return r("\uC870\uAE08 \uCC9C\uCC9C\uD788 \uC9C0\uC5B4\uC694");let A=Gc(I,i,t,e);if(A)return r(A);if(i!=="doze"){let c=kc(I,i,te(t,e));if(a-(o.st||0)>2e4&&(o.st=a,o.sp=0,o.cap=Math.max(400,I.money*.4)),o.sp+c>o.cap)return r("\uD63C\uC790 \uB108\uBB34 \uB9CE\uC774 \uC37C\uC5B4\uC694. \uC870\uAE08 \uC788\uB2E4\uAC00 \uC9C0\uC5B4\uC694");o.sp+=c}isFinite(I.money)&&(Y.lastU=s,Ep(i,t,e,jc(n.n)),i!=="doze"&&(Y.who[te(t,e)]=s))}function ts(n){if(!Y||!Y.host)return;let t={sim:vu()};for(let e of n)t["tiles/"+e]=Lp(e),t["ter/"+e]=I.ter[e]===Lo[e]?null:I.ter[e],t["res/"+e]=I.res[e]||null;Y.R.update(t)}function Ay(){if(!Y||!Y.host)return;let n={};for(let t of q.homes)I.res[t]&&(n[t]=I.res[t]);Y.R.update({res:n,sim:vu()}),I.month===0&&Y.R.child("hist").set(I.hist.slice(-12))}async function cy(n,t){let e=iy(n),i=jc(t);if(e.length<6)throw new Error("\uCF54\uB4DC \uC5EC\uC12F \uAE00\uC790\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694");let{db:s,uid:r}=await xu(),a=s.ref("city/"+e),o=(await a.child("meta").get()).val();if(!o)throw new Error("\uADF8 \uCF54\uB4DC\uC758 \uB3C4\uC2DC\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694");let A=or(o.kind==="blank"?"blank":"grey");Lo=A.ter.slice(),A.t.fill(0),A.res.fill(0),A.lv.fill(0),A.name=rl(o.name)||"\uC6B0\uB9AC",A.sand=o.sand?1:0,A.sand&&A.own.fill(1),Y={code:e,host:!1,uid:r,name:i,R:a,snap:1,t0:performance.now()},ma(A,0),ur||Q("#snd").click();let c=(u,h)=>{let d=+u;if(!(d>=0&&d<4356)||!Y)return;let v=I.t[d];if(I.t[d]=0,I.lv[d]=0,delete I.by[d],I.rot&&delete I.rot[d],h){let _=String(h);if(_[0]==="#")I.t[d]="#",I.lv[d]=Math.max(0,Math.min(4355,+_.slice(1)|0));else{let[p,f,M]=_.split("|");na(p)&&(I.t[d]=p,f&&(I.by[d]=rl(f)),M!==void 0&&M!==""&&((I.rot=I.rot||{})[d]=+M&3),v!==p&&performance.now()-Y.t0>2500&&(Hs[d]=performance.now(),f===Y.name&&Be(520,.05,"triangle",.03)))}}Yi=!0},l=a.child("tiles");l.on("child_added",u=>c(u.key,u.val())),l.on("child_changed",u=>c(u.key,u.val())),l.on("child_removed",u=>c(u.key,null)),a.child("ter").on("value",u=>{let h=u.val()||{};for(let d=0;d<4356;d++)I.ter[d]=Lo[d];for(let d in h)I.ter[d]=+h[d]==2?2:0;Yi=!0}),a.child("res").on("value",u=>{let h=u.val()||{};I.res.fill(0);for(let d in h)I.res[d]=Math.max(0,+h[d]|0);Yi=!0}),a.child("hist").on("value",u=>{let h=u.val();Array.isArray(h)&&(I.hist=h.filter(Boolean))}),a.child("sim").on("value",u=>{let h=u.val();if(!h){Y&&Y.gotSim&&ee("\uC120\uC0DD\uB2D8\uC774 \uB3C4\uC2DC\uB97C \uB2EB\uC558\uC5B4\uC694. \uC218\uC5C5\uC774 \uB05D\uB0AC\uC5B4\uC694.","warn",2e4);return}let d=I.year,v=I.month;for(Object.assign(I,{money:+h.money||0,year:+h.year||1,month:+h.month||0,lvl:+h.lvl||0,mi:+h.mi||0,peak:+h.peak||0,flood:+h.flood||0,moved:{in:+h.mi2||0,out:+h.mo2||0},fin:{tax:+h.ft||0,up:+h.fu||0,grant:+h.fg||0}}),Y.lockB=+h.lb||0,Y.lockD=+h.ld||0,Y.gotSim=1,mr(),I.own=String(h.own||"").split("").map(_=>+_?1:0);I.own.length<9;)I.own.push(0);I.pol={},String(h.pol||"").split(",").forEach(_=>{ti[_]&&(I.pol[_]=1)}),Pe=+h.speed||0,Y.hb=+h.hb||0,(I.month!==v||I.year!==d)&&(mi=0),Zs(),Yi=!0}),a.child("deny/"+r).on("value",u=>{let h=u.val();h&&h.m&&Date.now()-h.t<8e3&&(ee(String(h.m).slice(0,60),"warn"),Be(160,.12,"square",.04))}),Dp(),mr()}var ip=0;function ly(n,t,e){if(Y.lockB)return ee("\uC120\uC0DD\uB2D8\uC774 \uC7A0\uAE50 \uBA48\uCDC4\uC5B4\uC694. \uD654\uBA74\uC744 \uBD10 \uC8FC\uC138\uC694","warn");if(n==="doze"&&Y.lockD)return ee("\uC9C0\uAE08\uC740 \uC120\uC0DD\uB2D8\uB9CC \uCE58\uC6B8 \uC218 \uC788\uC5B4\uC694","warn");if(n==="doze"){let i=performance.now();if(i-ip<800)return;ip=i,Y.R.child("acts").push({u:Y.uid,n:Y.name,k:n,x:t,y:e});return}So.length<60&&!So.some(i=>i.x===t&&i.y===e)&&So.push({u:Y.uid,n:Y.name,k:n,x:t,y:e})}var So=[];setInterval(()=>{if(!Y||Y.host){So.length=0;return}let n=So.shift();n&&Y.R.child("acts").push(n)},70);async function hy(){if(!Y||!Y.host)return;let n=Y.R;try{await n.update({tiles:null,ter:null,res:null,sim:null,hist:null,deny:null,acts:null}),await n.child("meta").remove()}catch{}}Q("#info").addEventListener("click",n=>{let t=n.target.closest(".ban");if(!t||!Y||!Y.host)return;let e=t.dataset.u;Y.ban[e]=Y.ban[e]?0:1,Y.R.child("deny/"+e).set({m:Y.ban[e]?"\uC120\uC0DD\uB2D8\uC774 \uC7A0\uAE50 \uBA48\uCDC4\uC5B4\uC694. \uC120\uC0DD\uB2D8 \uB9D0\uC500\uC744 \uB4E4\uC5B4\uC694":"\uB2E4\uC2DC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694",t:Date.now()}),ee(Y.ban[e]?"\uADF8 \uCE5C\uAD6C\uC758 \uC9D3\uAE30\uB97C \uBA48\uCDC4\uC5B4\uC694. \uAC19\uC740 \uB2E8\uCD94\uB85C \uB2E4\uC2DC \uD480 \uC218 \uC788\uC5B4\uC694.":"\uADF8 \uCE5C\uAD6C\uAC00 \uB2E4\uC2DC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694"),Q("#info").hidden=!0});function Dp(){let n=Y.R.child("cur/"+Y.uid);n.onDisconnect().remove(),n.set({n:Y.name,x:-1,y:-1,h:Y.host?1:0}),Y.R.child("cur").on("value",t=>{Do=t.val()||{},Ve=!0,mr()})}function uy(n){if(!Y)return;let t=n?n[0]+","+n[1]+","+ze:"",e=performance.now();t===ep||e-tp<250||(tp=e,ep=t,Y.R.child("cur/"+Y.uid).set({n:Y.name,x:n?n[0]:-1,y:n?n[1]:-1,k:ze,h:Y.host?1:0}))}function Bp(){let n=0;if(Y)for(let t in Do){let e=Do[t];if(t===Y.uid||!e||e.x<0||e.x>=66||e.y<0||e.y>=66||n>=40)continue;let i=na(e.k)&&mt[e.k].size===2?.5:0,s=np[(t.charCodeAt(0)+t.charCodeAt(t.length-1))%np.length];Ze.set(se(e.x|0)+i,.065,se(e.y|0)+i),Xi.identity(),ji.set(i?2:1,1,i?2:1),Ji.compose(Ze,Xi,ji),pi.setMatrixAt(n,Ji),pi.setColorAt(n,s);let r=Qh[n];Ze.project(pn);let a=Ze.z>1||!!en||!bo,o=rl(e.n)+(na(e.k)?" \xB7 "+mt[e.k].n:""),A=`translate(${Math.round((Ze.x+1)/2*innerWidth)}px,${Math.round((1-Ze.y)/2*innerHeight)}px) translate(-50%,-150%)`;r.hidden!==a&&(r.hidden=a),r._x!==o&&(r._x=o,r.textContent=o,r.style.background="#"+s.getHexString()),r._f!==A&&(r._f=A,r.style.transform=A),n++}for(let t=n;t<40;t++)Qh[t].hidden||(Qh[t].hidden=!0);!n&&!pi.count||(pi.visible=bo,pi.count=n,pi.instanceMatrix.needsUpdate=!0,pi.instanceColor&&(pi.instanceColor.needsUpdate=!0))}function mr(){let n=Q("#room");if(n.hidden=!Y,Q("#tagb").hidden=!Y,!Y)return;let t=Object.keys(Do);Q("#roomcode").textContent=Y.code,Q("#roomn").textContent=!Y.host&&Y.lockB?"\uC120\uC0DD\uB2D8\uC774 \uC9D3\uAE30\uB97C \uBA48\uCDC4\uC5B4\uC694":`${t.length}\uBA85 \uC811\uC18D`+(Y.host?" \xB7 \uC120\uC0DD\uB2D8 \uD654\uBA74":` \xB7 ${Y.name}`+(Y.lockD?" \xB7 \uCE58\uC6B0\uAE30 \uC7A0\uAE40":"")),document.body.classList.toggle("guest",!Y.host),Q("#roomctl").hidden=!Y.host,Q("#lkb").textContent=Y.lockB?"\uD559\uC0DD \uC9D3\uAE30 \uB2E4\uC2DC \uCF1C\uAE30":"\uD559\uC0DD \uC9D3\uAE30 \uBA48\uCD94\uAE30",Q("#lkb").classList.toggle("on",!!Y.lockB),Q("#lkd").textContent=Y.lockD?"\uD559\uC0DD \uCE58\uC6B0\uAE30 \uD480\uAE30":"\uD559\uC0DD \uCE58\uC6B0\uAE30 \uC7A0\uADF8\uAE30",Q("#lkd").classList.toggle("on",!!Y.lockD)}Q("#lkb").onclick=()=>{!Y||!Y.host||(Y.lockB=Y.lockB?0:1,mr(),ts([]),ee(Y.lockB?"\uD559\uC0DD\uB4E4\uC758 \uC9D3\uAE30\uB97C \uBA48\uCDC4\uC5B4\uC694. \uC124\uBA85\uD560 \uB54C \uC4F0\uC138\uC694.":"\uD559\uC0DD\uB4E4\uC774 \uB2E4\uC2DC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694"))};Q("#lkd").onclick=()=>{!Y||!Y.host||(Y.lockD=Y.lockD?0:1,mr(),ts([]),ee(Y.lockD?"\uC774\uC81C \uCE58\uC6B0\uAE30\uB294 \uC120\uC0DD\uB2D8\uB9CC \uD560 \uC218 \uC788\uC5B4\uC694":"\uD559\uC0DD\uB4E4\uB3C4 \uCE58\uC6B8 \uC218 \uC788\uC5B4\uC694"))};Q("#tagb").onclick=()=>{bo=!bo,Q("#tagb").textContent=bo?"\uC774\uB984\uD45C \uB044\uAE30":"\uC774\uB984\uD45C \uCF1C\uAE30",Ve=!0};setInterval(()=>{!document.hidden||!I||!Y||!Y.host||fe!=="run"||(Yi&&(Yi=!1,ol()),Pe&&(mi+=Math.min(Pe,3),mi>=4.5&&(mi=0,mu())))},1e3);function Mu(){if(Y){try{Y.R.child("cur/"+Y.uid).remove();for(let n of["tiles","ter","res","sim","hist","cur","acts","deny/"+Y.uid])Y.R.child(n).off()}catch{}Y=null,Do={},Bp(),mr(),document.body.classList.remove("guest")}}setInterval(()=>{$i()&&Y.hb&&Date.now()-Y.hb>4e4?Q("#roomn").textContent="\uC120\uC0DD\uB2D8 \uD654\uBA74\uACFC \uB04A\uACBC\uC5B4\uC694":Y&&Y.host&&fe==="run"&&Y.R.child("sim/hb").set(Date.now())},1e4);var Up=n=>{Q("#neterr").textContent=n&&n.message||"\uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694",Q("#neterr").hidden=!1};async function Fp(n){Q("#neterr").hidden=!0,Q("#mk").disabled=Q("#mkc").disabled=!0;try{await xu(),pa=!0,n?ma(n,0):ma(or("grey"),1);let t=await ay(n&&n.code);ee((n&&n.code&&n.code!==t?"\uCF54\uB4DC\uAC00 \uBC14\uB00C\uC5C8\uC5B4\uC694. \uD559\uC0DD\uB4E4\uC5D0\uAC8C \uC0C8 \uCF54\uB4DC\uB97C \uC54C\uB824 \uC8FC\uC138\uC694. ":"\uD568\uAED8 \uD560 \uB3C4\uC2DC\uB97C \uC5F4\uC5C8\uC5B4\uC694. ")+`\uCF54\uB4DC\uB294 ${t}\uC608\uC694. \uD559\uC0DD\uB4E4\uC774 \uB4E4\uC5B4\uC624\uBA74 \uC704\uC758 \uC7AC\uC0DD\uC744 \uB20C\uB7EC\uC694.`,"",12e3)}catch(t){Mu(),pa=!1,Up(t),fe!=="menu"&&(fe="menu",Q("#ui").hidden=!0,Q("#menu").hidden=!1,gu())}Q("#mk").disabled=Q("#mkc").disabled=!1}Q("#mk").onclick=()=>{Po(1)&&!confirm("\uD568\uAED8 \uD558\uB358 \uB3C4\uC2DC\uAC00 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4\uC694. \uC0C8\uB85C \uC5F4\uBA74 \uADF8 \uB3C4\uC2DC\uB294 \uC9C0\uC6CC\uC838\uC694. \uC0C8\uB85C \uC5F4\uAE4C\uC694?")||Fp(null)};Q("#mkc").onclick=()=>{let n=Po(1);n&&Fp(n)};Q("#jgo").onclick=async()=>{Q("#neterr").hidden=!0,Q("#jgo").disabled=!0;try{await cy(Q("#jcode").value,Q("#jname").value),ee("\uB3C4\uC2DC\uC5D0 \uB4E4\uC5B4\uC654\uC5B4\uC694. \uC9C0\uC744 \uAC83\uC744 \uACE0\uB974\uACE0 \uB545\uC744 \uB20C\uB7EC\uC694.")}catch(n){Mu(),Up(n)}Q("#jgo").disabled=!1};{let n=/[?&#]code=([A-Za-z0-9]{6})/.exec(location.href);n&&(Q("#jcode").value=n[1].toUpperCase())}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
