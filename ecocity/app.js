(()=>{var Qu=0,Vl=1,Zu=2;var er=1,Wu=2,Wr=3,Ls=0,In=1,Fi=2,nr=0,qr=1,Gl=2,kl=3,Hl=4,qu=5;var ir=100,Yu=101,Ju=102,Xu=103,ju=104,Ku=200,$u=201,td=202,ed=203,Ql=204,Zl=205,nd=206,id=207,sd=208,rd=209,ad=210,od=211,Ad=212,cd=213,ld=214,AA=0,cA=1,lA=2,Br=3,hA=4,uA=5,dA=6,fA=7,OA=0,hd=1,ud=2,zi=0,Wl=1,ql=2,Yl=3,Ya=4,Jl=5,Xl=6,jl=7;var Kl=300,sr=301,Yr=302,VA=303,GA=304,pA=1e3,Pi=1001,mA=1002,En=1003,dd=1004;var Ja=1005;var On=1006,kA=1007;var hs=1008;var Zn=1009,$l=1010,th=1011,Jr=1012,HA=1013,Ei=1014,li=1015,bi=1016,QA=1017,ZA=1018,rr=1020,eh=35902,nh=35899,ih=1021,sh=1022,Si=1023,As=1026,us=1027,WA=1028,qA=1029,Ds=1030,YA=1031;var JA=1033,Xa=33776,ja=33777,Ka=33778,$a=33779,XA=35840,jA=35841,KA=35842,$A=35843,tc=36196,ec=37492,nc=37496,ic=37488,sc=37489,to=37490,rc=37491,ac=37808,oc=37809,Ac=37810,cc=37811,lc=37812,hc=37813,uc=37814,dc=37815,fc=37816,pc=37817,mc=37818,gc=37819,xc=37820,vc=37821,Mc=36492,yc=36494,_c=36495,Ec=36283,bc=36284,eo=36285,Sc=36286;var Ia=2300,gA=2301,aA=2302,Nl=2303,Ll=2400,Dl=2401,Bl=2402;var fd=3200;var wc=0,pd=1,ds="",jn="srgb",Ta="srgb-linear",Ra="linear",Ee="srgb";var oA=7680;var md=519,gd=512,xd=513,vd=514,rh=515,Md=516,yd=517,ah=518,oh=519,_d=35044,Ic=35048;var Ah="300 es",oi=2e3,Ur=2001;function Pp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Np(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ca(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ed(){let n=Ca("canvas");return n.style.display="block",n}var gu={},Fr=null;function ch(...n){let t="THREE."+n.shift();Fr?Fr("log",t,...n):console.log(t,...n)}function bd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=bd(n);let t="THREE."+n.shift();if(Fr)Fr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function te(...n){n=bd(n);let t="THREE."+n.shift();if(Fr)Fr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function wa(...n){let t=n.join(" ");t in gu||(gu[t]=!0,jt(...n))}function Sd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var wd={[AA]:AA,[lA]:dA,[hA]:hA,[Br]:uA,[cA]:cA,[dA]:lA,[fA]:fA,[uA]:Br},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ll=Math.PI/180,xA=180/Math.PI;function no(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[t&255]+Nn[t>>8&255]+"-"+Nn[t>>16&15|64]+Nn[t>>24&255]+"-"+Nn[e&63|128]+Nn[e>>8&255]+"-"+Nn[e>>16&255]+Nn[e>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function Lp(n,t){return(n%t+t)%t}function hl(n,t,e){return(1-e)*n+e*t}function Id(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function lh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dp(n,t){if(t.constructor===Float32Array)return n;let e=lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Bp(n,t){if(t.constructor===Float32Array)return n;let e=lh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var le=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let A=i[s+0],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||A!==h||c!==d||l!==g){let p=A*h+c*d+l*g+u*_;p<0&&(h=-h,d=-d,g=-g,_=-_,p=-p);let f=1-o;if(p<.9995){let y=Math.acos(p),I=Math.sin(y);f=Math.sin(f*y)/I,o=Math.sin(o*y)/I,A=A*f+h*o,c=c*f+d*o,l=l*f+g*o,u=u*f+_*o}else{A=A*f+h*o,c=c*f+d*o,l=l*f+g*o,u=u*f+_*o;let y=1/Math.sqrt(A*A+c*c+l*l+u*u);A*=y,c*=y,l*=y,u*=y}}t[e]=A,t[e+1]=c,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],A=i[s+1],c=i[s+2],l=i[s+3],u=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+l*u+A*d-c*h,t[e+1]=A*g+l*h+c*u-o*d,t[e+2]=c*g+l*d+o*h-A*u,t[e+3]=l*g-o*u-A*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,A=Math.sin,c=o(i/2),l=o(s/2),u=o(r/2),h=A(i/2),d=A(s/2),g=A(r/2);switch(a){case"XYZ":this._x=h*l*u+c*d*g,this._y=c*d*u-h*l*g,this._z=c*l*g+h*d*u,this._w=c*l*u-h*d*g;break;case"YXZ":this._x=h*l*u+c*d*g,this._y=c*d*u-h*l*g,this._z=c*l*g-h*d*u,this._w=c*l*u+h*d*g;break;case"ZXY":this._x=h*l*u-c*d*g,this._y=c*d*u+h*l*g,this._z=c*l*g+h*d*u,this._w=c*l*u-h*d*g;break;case"ZYX":this._x=h*l*u-c*d*g,this._y=c*d*u+h*l*g,this._z=c*l*g-h*d*u,this._w=c*l*u+h*d*g;break;case"YZX":this._x=h*l*u+c*d*g,this._y=c*d*u+h*l*g,this._z=c*l*g-h*d*u,this._w=c*l*u-h*d*g;break;case"XZY":this._x=h*l*u-c*d*g,this._y=c*d*u-h*l*g,this._z=c*l*g+h*d*u,this._w=c*l*u+h*d*g;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],A=e[9],c=e[2],l=e[6],u=e[10],h=i+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(l-A)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(l-A)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(A+l)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(A+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,A=e._y,c=e._z,l=e._w;return this._x=i*l+a*o+s*c-r*A,this._y=s*l+a*A+r*o-i*c,this._z=r*l+a*c+i*A-s*o,this._w=a*l-i*o-s*A-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let A=1-e;if(o<.9995){let c=Math.acos(o),l=Math.sin(c);A=Math.sin(A*c)/l,e=Math.sin(e*c)/l,this._x=this._x*A+i*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+a*e,this._onChangeCallback()}else this._x=this._x*A+i*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,A=t.w,c=2*(a*s-o*i),l=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+A*c+a*u-o*l,this.y=i+A*l+o*c-r*u,this.z=s+A*u+r*l-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,A=e.z;return this.x=s*A-r*o,this.y=r*a-i*A,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ul.copy(this).projectOnVector(t),this.sub(ul)}reflect(t){return this.sub(ul.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ul=new k,xu=new Ai,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,A,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,A,c)}set(t,e,i,s,r,a,o,A,c){let l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=A,l[6]=i,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],A=i[6],c=i[1],l=i[4],u=i[7],h=i[2],d=i[5],g=i[8],_=s[0],p=s[3],f=s[6],y=s[1],I=s[4],b=s[7],R=s[2],S=s[5],m=s[8];return r[0]=a*_+o*y+A*R,r[3]=a*p+o*I+A*S,r[6]=a*f+o*b+A*m,r[1]=c*_+l*y+u*R,r[4]=c*p+l*I+u*S,r[7]=c*f+l*b+u*m,r[2]=h*_+d*y+g*R,r[5]=h*p+d*I+g*S,r[8]=h*f+d*b+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],A=t[6],c=t[7],l=t[8];return e*a*l-e*o*c-i*r*l+i*o*A+s*r*c-s*a*A}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],A=t[6],c=t[7],l=t[8],u=l*a-o*c,h=o*A-l*r,d=c*r-a*A,g=e*u+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-l*i)*_,t[2]=(o*i-s*a)*_,t[3]=h*_,t[4]=(l*e-s*A)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*A-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let A=Math.cos(r),c=Math.sin(r);return this.set(i*A,i*c,-i*(A*a+c*o)+a+t,-s*c,s*A,-s*(-c*a+A*o)+o+e,0,0,1),this}scale(t,e){return wa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dl.makeScale(t,e)),this}rotate(t){return wa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dl.makeRotation(-t)),this}translate(t,e){return wa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},dl=new ie,vu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Up(){let n={enabled:!0,workingColorSpace:Ta,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ds?Ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ta]:{primaries:t,whitePoint:i,transfer:Ra,toXYZ:vu,fromXYZ:Mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:vu,fromXYZ:Mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),n}var pe=Up();function os(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Mr,vA=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Mr===void 0&&(Mr=Ca("canvas")),Mr.width=t.width,Mr.height=t.height;let s=Mr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=Mr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ca("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=os(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(os(e[i]/255)*255):e[i]=os(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Fp=0,zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=no(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(fl(s[a].image)):r.push(fl(s[a]))}else r=fl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function fl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?vA.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var zp=0,pl=new k,Qn=class n extends Ni{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=On,a=hs,o=Si,A=Zn,c=n.DEFAULT_ANISOTROPY,l=ds){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zp++}),this.uuid=no(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=A,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pl).x}get height(){return this.source.getSize(pl).y}get depth(){return this.source.getSize(pl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pA:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case mA:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pA:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case mA:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=Kl;Qn.DEFAULT_ANISOTROPY=1;var He=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,A=t.elements,c=A[0],l=A[4],u=A[8],h=A[1],d=A[5],g=A[9],_=A[2],p=A[6],f=A[10];if(Math.abs(l-h)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(l+h)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,b=(d+1)/2,R=(f+1)/2,S=(l+h)/4,m=(u+_)/4,E=(g+p)/4;return I>b&&I>R?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=S/i,r=m/i):b>R?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=S/s,r=E/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=m/r,s=E/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(h-l)*(h-l));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(h-l)/y,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},MA=class extends Ni{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},$n=class extends MA{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Pa=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var yA=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var be=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,A,c,l,u,h,d,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,A,c,l,u,h,d,g,_,p)}set(t,e,i,s,r,a,o,A,c,l,u,h,d,g,_,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=A,f[2]=c,f[6]=l,f[10]=u,f[14]=h,f[3]=d,f[7]=g,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/yr.setFromMatrixColumn(t,0).length(),r=1/yr.setFromMatrixColumn(t,1).length(),a=1/yr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),A=Math.cos(s),c=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*l,d=a*u,g=o*l,_=o*u;e[0]=A*l,e[4]=-A*u,e[8]=c,e[1]=d+g*c,e[5]=h-_*c,e[9]=-o*A,e[2]=_-h*c,e[6]=g+d*c,e[10]=a*A}else if(t.order==="YXZ"){let h=A*l,d=A*u,g=c*l,_=c*u;e[0]=h+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*l,e[9]=-o,e[2]=d*o-g,e[6]=_+h*o,e[10]=a*A}else if(t.order==="ZXY"){let h=A*l,d=A*u,g=c*l,_=c*u;e[0]=h-_*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*l,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*A}else if(t.order==="ZYX"){let h=a*l,d=a*u,g=o*l,_=o*u;e[0]=A*l,e[4]=g*c-d,e[8]=h*c+_,e[1]=A*u,e[5]=_*c+h,e[9]=d*c-g,e[2]=-c,e[6]=o*A,e[10]=a*A}else if(t.order==="YZX"){let h=a*A,d=a*c,g=o*A,_=o*c;e[0]=A*l,e[4]=_-h*u,e[8]=g*u+d,e[1]=u,e[5]=a*l,e[9]=-o*l,e[2]=-c*l,e[6]=d*u+g,e[10]=h-_*u}else if(t.order==="XZY"){let h=a*A,d=a*c,g=o*A,_=o*c;e[0]=A*l,e[4]=-u,e[8]=c*l,e[1]=h*u+_,e[5]=a*l,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*l,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Op,t,Vp)}lookAt(t,e,i){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Ms.crossVectors(i,Jn),Ms.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Ms.crossVectors(i,Jn)),Ms.normalize(),Oo.crossVectors(Jn,Ms),s[0]=Ms.x,s[4]=Oo.x,s[8]=Jn.x,s[1]=Ms.y,s[5]=Oo.y,s[9]=Jn.y,s[2]=Ms.z,s[6]=Oo.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],A=i[8],c=i[12],l=i[1],u=i[5],h=i[9],d=i[13],g=i[2],_=i[6],p=i[10],f=i[14],y=i[3],I=i[7],b=i[11],R=i[15],S=s[0],m=s[4],E=s[8],B=s[12],L=s[1],D=s[5],O=s[9],q=s[13],C=s[2],Y=s[6],j=s[10],Z=s[14],rt=s[3],J=s[7],it=s[11],at=s[15];return r[0]=a*S+o*L+A*C+c*rt,r[4]=a*m+o*D+A*Y+c*J,r[8]=a*E+o*O+A*j+c*it,r[12]=a*B+o*q+A*Z+c*at,r[1]=l*S+u*L+h*C+d*rt,r[5]=l*m+u*D+h*Y+d*J,r[9]=l*E+u*O+h*j+d*it,r[13]=l*B+u*q+h*Z+d*at,r[2]=g*S+_*L+p*C+f*rt,r[6]=g*m+_*D+p*Y+f*J,r[10]=g*E+_*O+p*j+f*it,r[14]=g*B+_*q+p*Z+f*at,r[3]=y*S+I*L+b*C+R*rt,r[7]=y*m+I*D+b*Y+R*J,r[11]=y*E+I*O+b*j+R*it,r[15]=y*B+I*q+b*Z+R*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],A=t[9],c=t[13],l=t[2],u=t[6],h=t[10],d=t[14],g=t[3],_=t[7],p=t[11],f=t[15],y=A*d-c*h,I=o*d-c*u,b=o*h-A*u,R=a*d-c*l,S=a*h-A*l,m=a*u-o*l;return e*(_*y-p*I+f*b)-i*(g*y-p*R+f*S)+s*(g*I-_*R+f*m)-r*(g*b-_*S+p*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],A=t[2],c=t[6],l=t[10];return e*(a*l-o*c)-i*(r*l-o*A)+s*(r*c-a*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],A=t[6],c=t[7],l=t[8],u=t[9],h=t[10],d=t[11],g=t[12],_=t[13],p=t[14],f=t[15],y=e*o-i*a,I=e*A-s*a,b=e*c-r*a,R=i*A-s*o,S=i*c-r*o,m=s*c-r*A,E=l*_-u*g,B=l*p-h*g,L=l*f-d*g,D=u*p-h*_,O=u*f-d*_,q=h*f-d*p,C=y*q-I*O+b*D+R*L-S*B+m*E;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/C;return t[0]=(o*q-A*O+c*D)*Y,t[1]=(s*O-i*q-r*D)*Y,t[2]=(_*m-p*S+f*R)*Y,t[3]=(h*S-u*m-d*R)*Y,t[4]=(A*L-a*q-c*B)*Y,t[5]=(e*q-s*L+r*B)*Y,t[6]=(p*b-g*m-f*I)*Y,t[7]=(l*m-h*b+d*I)*Y,t[8]=(a*O-o*L+c*E)*Y,t[9]=(i*L-e*O-r*E)*Y,t[10]=(g*S-_*b+f*y)*Y,t[11]=(u*b-l*S-d*y)*Y,t[12]=(o*B-a*D-A*E)*Y,t[13]=(e*D-i*B+s*E)*Y,t[14]=(_*I-g*R-p*y)*Y,t[15]=(l*R-u*I+h*y)*Y,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,A=t.z,c=r*a,l=r*o;return this.set(c*a+i,c*o-s*A,c*A+s*o,0,c*o+s*A,l*o+i,l*A-s*a,0,c*A-s*o,l*A+s*a,r*A*A+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,A=e._w,c=r+r,l=a+a,u=o+o,h=r*c,d=r*l,g=r*u,_=a*l,p=a*u,f=o*u,y=A*c,I=A*l,b=A*u,R=i.x,S=i.y,m=i.z;return s[0]=(1-(_+f))*R,s[1]=(d+b)*R,s[2]=(g-I)*R,s[3]=0,s[4]=(d-b)*S,s[5]=(1-(h+f))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(g+I)*m,s[9]=(p-y)*m,s[10]=(1-(h+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=yr.set(s[0],s[1],s[2]).length(),o=yr.set(s[4],s[5],s[6]).length(),A=yr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let c=1/a,l=1/o,u=1/A;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=l,Mi.elements[5]*=l,Mi.elements[6]*=l,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,e.setFromRotationMatrix(Mi),i.x=a,i.y=o,i.z=A,this}makePerspective(t,e,i,s,r,a,o=oi,A=!1){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),g,_;if(A)g=r/(a-r),_=a*r/(a-r);else if(o===oi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ur)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=oi,A=!1){let c=this.elements,l=2/(e-t),u=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),g,_;if(A)g=1/(a-r),_=a/(a-r);else if(o===oi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ur)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},yr=new k,Mi=new be,Op=new k(0,0,0),Vp=new k(1,1,1),Ms=new k,Oo=new k,Jn=new k,yu=new be,_u=new Ai,cs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],A=s[1],c=s[5],l=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(A,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _u.setFromEuler(this),this.setFromQuaternion(_u,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};cs.DEFAULT_ORDER="XYZ";var Or=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gp=0,Eu=new k,_r=new Ai,ns=new be,Vo=new k,Ma=new k,kp=new k,Hp=new Ai,bu=new k(1,0,0),Su=new k(0,1,0),wu=new k(0,0,1),Iu={type:"added"},Qp={type:"removed"},Er={type:"childadded",child:null},ml={type:"childremoved",child:null},Bn=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=no(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new cs,i=new Ai,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new ie}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Or,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.multiply(_r),this}rotateOnWorldAxis(t,e){return _r.setFromAxisAngle(t,e),this.quaternion.premultiply(_r),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(Su,t)}rotateZ(t){return this.rotateOnAxis(wu,t)}translateOnAxis(t,e){return Eu.copy(t).applyQuaternion(this.quaternion),this.position.add(Eu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(Su,t)}translateZ(t){return this.translateOnAxis(wu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ns.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Vo.copy(t):Vo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ns.lookAt(Ma,Vo,this.up):ns.lookAt(Vo,Ma,this.up),this.quaternion.setFromRotationMatrix(ns),s&&(ns.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(ns),this.quaternion.premultiply(_r.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Iu),Er.child=t,this.dispatchEvent(Er),Er.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qp),ml.child=t,this.dispatchEvent(ml),ml.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ns.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ns.multiply(t.parent.matrixWorld)),t.applyMatrix4(ns),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Iu),Er.child=t,this.dispatchEvent(Er),Er.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,t,kp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,Hp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let A=o.shapes;if(Array.isArray(A))for(let c=0,l=A.length;c<l;c++){let u=A[c];r(t.shapes,u)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let A=0,c=this.material.length;A<c;A++)o.push(r(t.materials,this.material[A]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let A=this.animations[o];s.animations.push(r(t.animations,A))}}if(e){let o=a(t.geometries),A=a(t.materials),c=a(t.textures),l=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),A.length>0&&(i.materials=A),c.length>0&&(i.textures=c),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let A=[];for(let c in o){let l=o[c];delete l.metadata,A.push(l)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bn.DEFAULT_UP=new k(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ks=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ks,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ks,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ks,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,A=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),f=this._getHandJoint(c,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=l.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return o!==null&&(o.visible=s!==null),A!==null&&(A.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ks;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Td={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Go={h:0,s:0,l:0};function gl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=jn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Lp(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=gl(a,r,t+1/3),this.g=gl(a,r,t),this.b=gl(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=jn){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=jn){let i=Td[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=os(t.r),this.g=os(t.g),this.b=os(t.b),this}copyLinearToSRGB(t){return this.r=Dr(t.r),this.g=Dr(t.g),this.b=Dr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jn){return pe.workingToColorSpace(Ln.copy(this),t),Math.round(ge(Ln.r*255,0,255))*65536+Math.round(ge(Ln.g*255,0,255))*256+Math.round(ge(Ln.b*255,0,255))}getHexString(t=jn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Ln.copy(this),e);let i=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),A,c,l=(o+a)/2;if(o===a)A=0,c=0;else{let u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case i:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-i)/u+2;break;case r:A=(i-s)/u+4;break}A/=6}return t.h=A,t.s=c,t.l=l,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=jn){pe.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,i=Ln.g,s=Ln.b;return t!==jn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(Go);let i=hl(ys.h,Go.h,e),s=hl(ys.s,Go.s,e),r=hl(ys.l,Go.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Rt;Rt.NAMES=Td;var Na=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gr=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cs,this.environmentIntensity=1,this.environmentRotation=new cs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new k,is=new k,xl=new k,ss=new k,br=new k,Sr=new k,Tu=new k,vl=new k,Ml=new k,yl=new k,_l=new He,El=new He,bl=new He,Ss=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),yi.subVectors(t,e),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){yi.subVectors(s,e),is.subVectors(i,e),xl.subVectors(t,e);let a=yi.dot(yi),o=yi.dot(is),A=yi.dot(xl),c=is.dot(is),l=is.dot(xl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(c*A-o*l)*h,g=(a*l-o*A)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ss)===null?!1:ss.x>=0&&ss.y>=0&&ss.x+ss.y<=1}static getInterpolation(t,e,i,s,r,a,o,A){return this.getBarycoord(t,e,i,s,ss)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,ss.x),A.addScaledVector(a,ss.y),A.addScaledVector(o,ss.z),A)}static getInterpolatedAttribute(t,e,i,s,r,a){return _l.setScalar(0),El.setScalar(0),bl.setScalar(0),_l.fromBufferAttribute(t,e),El.fromBufferAttribute(t,i),bl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(_l,r.x),a.addScaledVector(El,r.y),a.addScaledVector(bl,r.z),a}static isFrontFacing(t,e,i,s){return yi.subVectors(i,e),is.subVectors(t,e),yi.cross(is).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),is.subVectors(this.a,this.b),yi.cross(is).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,i),Sr.subVectors(r,i),vl.subVectors(t,i);let A=br.dot(vl),c=Sr.dot(vl);if(A<=0&&c<=0)return e.copy(i);Ml.subVectors(t,s);let l=br.dot(Ml),u=Sr.dot(Ml);if(l>=0&&u<=l)return e.copy(s);let h=A*u-l*c;if(h<=0&&A>=0&&l<=0&&A-l>0)return a=A/(A-l),e.copy(i).addScaledVector(br,a);yl.subVectors(t,r);let d=br.dot(yl),g=Sr.dot(yl);if(g>=0&&d<=g)return e.copy(r);let _=d*c-A*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Sr,o);let p=l*g-d*u;if(p<=0&&u-l>=0&&d-g>=0)return Tu.subVectors(r,s),o=(u-l)/(u-l+(d-g)),e.copy(s).addScaledVector(Tu,o);let f=1/(p+_+h);return a=_*f,o=h*f,e.copy(i).addScaledVector(br,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ko.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ko.copy(i.boundingBox)),ko.applyMatrix4(t.matrixWorld),this.union(ko)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ya),Ho.subVectors(this.max,ya),wr.subVectors(t.a,ya),Ir.subVectors(t.b,ya),Tr.subVectors(t.c,ya),_s.subVectors(Ir,wr),Es.subVectors(Tr,Ir),Ys.subVectors(wr,Tr);let e=[0,-_s.z,_s.y,0,-Es.z,Es.y,0,-Ys.z,Ys.y,_s.z,0,-_s.x,Es.z,0,-Es.x,Ys.z,0,-Ys.x,-_s.y,_s.x,0,-Es.y,Es.x,0,-Ys.y,Ys.x,0];return!Sl(e,wr,Ir,Tr,Ho)||(e=[1,0,0,0,1,0,0,0,1],!Sl(e,wr,Ir,Tr,Ho))?!1:(Qo.crossVectors(_s,Es),e=[Qo.x,Qo.y,Qo.z],Sl(e,wr,Ir,Tr,Ho))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},rs=[new k,new k,new k,new k,new k,new k,new k,new k],_i=new k,ko=new Li,wr=new k,Ir=new k,Tr=new k,_s=new k,Es=new k,Ys=new k,ya=new k,Ho=new k,Qo=new k,Js=new k;function Sl(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Js.fromArray(n,r);let o=s.x*Math.abs(Js.x)+s.y*Math.abs(Js.y)+s.z*Math.abs(Js.z),A=t.dot(Js),c=e.dot(Js),l=i.dot(Js);if(Math.max(-Math.max(A,c,l),Math.min(A,c,l))>o)return!1}return!0}var An=new k,Zo=new le,Wp=0,hn=class extends Ni{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_d,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?lh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Zo.fromBufferAttribute(this,e),Zo.applyMatrix3(t),this.setXY(e,Zo.x,Zo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix3(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Bp(t,this.array)}};var La=class extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Da=class extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ke=class extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},qp=new Li,_a=new k,wl=new k,ws=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):qp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);let e=_a.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_a,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(wl)),this.expandByPoint(_a.copy(t.center).sub(wl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Yp=0,ai=new be,Il=new Bn,Rr=new k,Xn=new Li,Ea=new Li,_n=new k,Un=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=no(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pp(t)?Da:La)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,i){return ai.makeTranslation(t,e,i),this.applyMatrix4(ai),this}scale(t,e,i){return ai.makeScale(t,e,i),this.applyMatrix4(ai),this}lookAt(t){return Il.lookAt(t),Il.updateMatrix(),this.applyMatrix4(Il.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Rr).negate(),this.translate(Rr.x,Rr.y,Rr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Xn.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Xn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ea.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(Xn.min,Ea.min),Xn.expandByPoint(_n),_n.addVectors(Xn.max,Ea.max),Xn.expandByPoint(_n)):(Xn.expandByPoint(Ea.min),Xn.expandByPoint(Ea.max))}Xn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(_n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],A=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)_n.fromBufferAttribute(o,c),A&&(Rr.fromBufferAttribute(t,c),_n.add(Rr)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],A=[],c=new Uint8Array(i.count);for(let B=0;B<i.count;B++)o[B]=new k,A[B]=new k;let l=new k,u=new k,h=new k,d=new le,g=new le,_=new le,p=new k,f=new k;function y(B,L,D){c[B]=c[L]=c[D]=1,l.fromBufferAttribute(i,B),u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,D),d.fromBufferAttribute(r,B),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,D),u.sub(l),h.sub(l),g.sub(d),_.sub(d);let O=1/(g.x*_.y-_.x*g.y);isFinite(O)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(O),f.copy(h).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(O),o[B].add(p),o[L].add(p),o[D].add(p),A[B].add(f),A[L].add(f),A[D].add(f))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let B=0,L=I.length;B<L;++B){let D=I[B],O=D.start,q=D.count;for(let C=O,Y=O+q;C<Y;C+=3)y(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let b=new k,R=new k,S=new k,m=new k;function E(B){S.fromBufferAttribute(s,B),m.copy(S);let L=o[B];b.copy(L),b.sub(S.multiplyScalar(S.dot(L))).normalize(),R.crossVectors(m,L);let O=R.dot(A[B])<0?-1:1;a.setXYZW(B,b.x,b.y,b.z,O)}for(let B=0,L=i.count;B<L;++B)c[B]&&E(B);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,A=new k,c=new k,l=new k,u=new k;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),_=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(i,g),A.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(l),A.add(l),c.add(l),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,A.x,A.y,A.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),i.setXYZ(h+0,l.x,l.y,l.z),i.setXYZ(h+1,l.x,l.y,l.z),i.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(o,A){let c=o.array,l=o.itemSize,u=o.normalized,h=new c.constructor(A.length*l),d=0,g=0;for(let _=0,p=A.length;_<p;_++){o.isInterleavedBufferAttribute?d=A[_]*o.data.stride+o.offset:d=A[_]*l;for(let f=0;f<l;f++)h[g++]=c[d++]}return new hn(h,l,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let A=s[o],c=t(A,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let A=[],c=r[o];for(let l=0,u=c.length;l<u;l++){let h=c[l],d=t(h,i);A.push(d)}e.morphAttributes[o]=A}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,A=a.length;o<A;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let c in A)A[c]!==void 0&&(t[c]=A[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let A in i){let c=i[A];t.data.attributes[A]=c.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let c=this.morphAttributes[A],l=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];l.push(d.toJSON(t.data))}l.length>0&&(s[A]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(e))}let r=t.morphAttributes;for(let c in r){let l=[],u=r[c];for(let h=0,d=u.length;h<d;h++)l.push(u[h].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,l=a.length;c<l;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Tl=new k,Jp=new k,Xp=new ie,Kn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Tl.subVectors(i,e).cross(Jp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Tl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Xp.getNormalMatrix(t),s=this.coplanarPoint(Tl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},jp=0,Is=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=no(),this.name="",this.type="Material",this.blending=qr,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ql,this.blendDst=Zl,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=oA,this.stencilZFail=oA,this.stencilZPass=oA,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let A=r[o];delete A.metadata,a.push(A)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Kn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new le().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var as=new k,Rl=new k,Wo=new k,qo=new k,Ba=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Rl.copy(t).add(e).multiplyScalar(.5),Wo.copy(e).sub(t).normalize(),qo.copy(this.origin).sub(Rl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Wo),o=qo.dot(this.direction),A=-qo.dot(Wo),c=qo.lengthSq(),l=Math.abs(1-a*a),u,h,d,g;if(l>0)if(u=a*A-o,h=a*o-A,g=r*l,u>=0)if(h>=-g)if(h<=g){let _=1/l;u*=_,h*=_,d=u*(u+a*h+2*o)+h*(a*u+h+2*A)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+c;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-A),r),d=-u*u+h*(h+2*A)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-A),r),d=h*(h+2*A)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-A),r),d=-u*u+h*(h+2*A)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Rl).addScaledVector(Wo,h),d}intersectSphere(t,e){if(t.radius<0)return null;as.subVectors(t.center,this.origin);let i=as.dot(this.direction),s=as.dot(as)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,A=i+a;return A<0?null:o<0?this.at(A,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,A,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),l>=0?(r=(t.min.y-h.y)*l,a=(t.max.y-h.y)*l):(r=(t.max.y-h.y)*l,a=(t.min.y-h.y)*l),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,A=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,A=(t.min.z-h.z)*u),i>A||o>s)||((o>i||i!==i)&&(i=o),(A<s||s!==s)&&(s=A),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,A=o.x,c=o.y,l=o.z,u=t.x-a.x,h=t.y-a.y,d=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,f=i.x-a.x,y=i.y-a.y,I=i.z-a.z,b=Math.abs(A),R=Math.abs(c),S=Math.abs(l),m,E,B,L,D,O,q,C,Y,j,Z,rt;if(b>=R&&b>=S?(B=A,O=u,Y=g,rt=f,A>=0?(m=c,E=l,L=h,D=d,q=_,C=p,j=y,Z=I):(m=l,E=c,L=d,D=h,q=p,C=_,j=I,Z=y)):R>=S?(B=c,O=h,Y=_,rt=y,c>=0?(m=l,E=A,L=d,D=u,q=p,C=g,j=I,Z=f):(m=A,E=l,L=u,D=d,q=g,C=p,j=f,Z=I)):(B=l,O=d,Y=p,rt=I,l>=0?(m=A,E=c,L=u,D=h,q=g,C=_,j=f,Z=y):(m=c,E=A,L=h,D=u,q=_,C=g,j=y,Z=f)),B===0)return null;let J=m/B,it=E/B,at=1/B,Ct=L-J*O,qt=D-it*O,tt=q-J*Y,wt=C-it*Y,Nt=j-J*rt,kt=Z-it*rt,Et=Nt*wt-kt*tt,ne=Ct*kt-qt*Nt,Ze=tt*qt-wt*Ct;if(s){if(Et<0||ne<0||Ze<0)return null}else if((Et<0||ne<0||Ze<0)&&(Et>0||ne>0||Ze>0))return null;let Qt=Et+ne+Ze;if(Qt===0)return null;let me=at*(Et*O+ne*Y+Ze*rt);return(Qt>0?me<0:me>0)?null:this.at(me/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends Is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=OA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ru=new be,Xs=new Ba,Yo=new ws,Cu=new k,Jo=new k,Xo=new k,jo=new k,Cl=new k,Ko=new k,Pu=new k,$o=new k,Ye=class extends Bn{constructor(t=new Un,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ko.set(0,0,0);for(let A=0,c=r.length;A<c;A++){let l=o[A],u=r[A];l!==0&&(Cl.fromBufferAttribute(u,t),a?Ko.addScaledVector(Cl,l):Ko.addScaledVector(Cl.sub(e),l))}e.add(Ko)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yo.copy(i.boundingSphere),Yo.applyMatrix4(r),Xs.copy(t.ray).recast(t.near),!(Yo.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Yo,Cu)===null||Xs.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Ru.copy(r).invert(),Xs.copy(t.ray).applyMatrix4(Ru),!(i.boundingBox!==null&&Xs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,A=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let p=h[g],f=a[p.materialIndex],y=Math.max(p.start,d.start),I=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let b=y,R=I;b<R;b+=3){let S=o.getX(b),m=o.getX(b+1),E=o.getX(b+2);s=tA(this,f,t,i,c,l,u,S,m,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=g,f=_;p<f;p+=3){let y=o.getX(p),I=o.getX(p+1),b=o.getX(p+2);s=tA(this,a,t,i,c,l,u,y,I,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let p=h[g],f=a[p.materialIndex],y=Math.max(p.start,d.start),I=Math.min(A.count,Math.min(p.start+p.count,d.start+d.count));for(let b=y,R=I;b<R;b+=3){let S=b,m=b+1,E=b+2;s=tA(this,f,t,i,c,l,u,S,m,E),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(A.count,d.start+d.count);for(let p=g,f=_;p<f;p+=3){let y=p,I=p+1,b=p+2;s=tA(this,a,t,i,c,l,u,y,I,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Kp(n,t,e,i,s,r,a,o){let A;if(t.side===In?A=i.intersectTriangle(a,r,s,!0,o):A=i.intersectTriangle(s,r,a,t.side===Ls,o),A===null)return null;$o.copy(o),$o.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo($o);return c<e.near||c>e.far?null:{distance:c,point:$o.clone(),object:n}}function tA(n,t,e,i,s,r,a,o,A,c){n.getVertexPosition(o,Jo),n.getVertexPosition(A,Xo),n.getVertexPosition(c,jo);let l=Kp(n,t,e,i,Jo,Xo,jo,Pu);if(l){let u=new k;Ss.getBarycoord(Pu,Jo,Xo,jo,u),s&&(l.uv=Ss.getInterpolatedAttribute(s,o,A,c,u,new le)),r&&(l.uv1=Ss.getInterpolatedAttribute(r,o,A,c,u,new le)),a&&(l.normal=Ss.getInterpolatedAttribute(a,o,A,c,u,new k),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let h={a:o,b:A,c,normal:new k,materialIndex:0};Ss.getNormal(Jo,Xo,jo,h.normal),l.face=h,l.barycoord=u}return l}var Ua=class extends Qn{constructor(t=null,e=1,i=1,s,r,a,o,A,c=En,l=En,u,h){super(null,a,o,A,c,l,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fa=class extends hn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new be,Nu=new be,eA=[],Lu=new Li,$p=new be,ba=new Ye,Sa=new ws,Ts=class extends Ye{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fa(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,$p)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Lu.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Lu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Sa.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Sa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(i),t.ray.intersectsSphere(Sa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),Nu.multiplyMatrices(i,Cr),ba.matrixWorld=Nu,ba.raycast(t,eA);for(let a=0,o=eA.length;a<o;a++){let A=eA[a];A.instanceId=r,A.object=this,e.push(A)}eA.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ua(new Float32Array(s*this.count),s,this.count,WA,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,A=s*t;return r[A]=o,r.set(i,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},js=new ws,tm=new le(.5,.5),nA=new k,Rs=class{constructor(t=new Kn,e=new Kn,i=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=oi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],A=r[2],c=r[3],l=r[4],u=r[5],h=r[6],d=r[7],g=r[8],_=r[9],p=r[10],f=r[11],y=r[12],I=r[13],b=r[14],R=r[15];if(s[0].setComponents(c-a,d-l,f-g,R-y).normalize(),s[1].setComponents(c+a,d+l,f+g,R+y).normalize(),s[2].setComponents(c+o,d+u,f+_,R+I).normalize(),s[3].setComponents(c-o,d-u,f-_,R-I).normalize(),i)s[4].setComponents(A,h,p,b).normalize(),s[5].setComponents(c-A,d-h,f-p,R-b).normalize();else if(s[4].setComponents(c-A,d-h,f-p,R-b).normalize(),e===oi)s[5].setComponents(c+A,d+h,f+p,R+b).normalize();else if(e===Ur)s[5].setComponents(A,h,p,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){js.center.set(0,0,0);let e=tm.distanceTo(t.center);return js.radius=.7071067811865476+e,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(nA.x=s.normal.x>0?t.max.x:t.min.x,nA.y=s.normal.y>0?t.max.y:t.min.y,nA.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(nA)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Du=new be,_A=class n{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Du.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Rs),i[s].setFromProjectionMatrix(Du,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Rs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var za=class extends Qn{constructor(t=[],e=sr,i,s,r,a,o,A,c,l){super(t,e,i,s,r,a,o,A,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ls=class extends Qn{constructor(t,e,i=Ei,s,r,a,o=En,A=En,c,l=As,u=1){if(l!==As&&l!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,A,l,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Oa=class extends ls{constructor(t,e=Ei,i=sr,s,r,a=En,o=En,A,c=As){let l={width:t,height:t,depth:1},u=[l,l,l,l,l,l];super(t,t,e,i,s,r,a,o,A,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Va=class extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Di=class n extends Un{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let A=[],c=[],l=[],u=[],h=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(A),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(u,2));function g(_,p,f,y,I,b,R,S,m,E,B){let L=b/m,D=R/E,O=b/2,q=R/2,C=S/2,Y=m+1,j=E+1,Z=0,rt=0,J=new k;for(let it=0;it<j;it++){let at=it*D-q;for(let Ct=0;Ct<Y;Ct++){let qt=Ct*L-O;J[_]=qt*y,J[p]=at*I,J[f]=C,c.push(J.x,J.y,J.z),J[_]=0,J[p]=0,J[f]=S>0?1:-1,l.push(J.x,J.y,J.z),u.push(Ct/m),u.push(1-it/E),Z+=1}}for(let it=0;it<E;it++)for(let at=0;at<m;at++){let Ct=h+at+Y*it,qt=h+at+Y*(it+1),tt=h+(at+1)+Y*(it+1),wt=h+(at+1)+Y*it;A.push(Ct,qt,wt),A.push(qt,tt,wt),rt+=6}o.addGroup(d,rt,B),d+=rt,h+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Bi=class n extends Un{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:A};let c=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],h=[],d=[],g=0,_=[],p=i/2,f=0;y(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(l),this.setAttribute("position",new ke(u,3)),this.setAttribute("normal",new ke(h,3)),this.setAttribute("uv",new ke(d,2));function y(){let b=new k,R=new k,S=0,m=(e-t)/i;for(let E=0;E<=r;E++){let B=[],L=E/r,D=L*(e-t)+t;for(let O=0;O<=s;O++){let q=O/s,C=q*A+o,Y=Math.sin(C),j=Math.cos(C);R.x=D*Y,R.y=-L*i+p,R.z=D*j,u.push(R.x,R.y,R.z),b.set(Y,m,j).normalize(),h.push(b.x,b.y,b.z),d.push(q,1-L),B.push(g++)}_.push(B)}for(let E=0;E<s;E++)for(let B=0;B<r;B++){let L=_[B][E],D=_[B+1][E],O=_[B+1][E+1],q=_[B][E+1];(t>0||B!==0)&&(l.push(L,D,q),S+=3),(e>0||B!==r-1)&&(l.push(D,O,q),S+=3)}c.addGroup(f,S,0),f+=S}function I(b){let R=g,S=new le,m=new k,E=0,B=b===!0?t:e,L=b===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,p*L,0),h.push(0,L,0),d.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let C=O/s*A+o,Y=Math.cos(C),j=Math.sin(C);m.x=B*j,m.y=p*L,m.z=B*Y,u.push(m.x,m.y,m.z),h.push(0,L,0),S.x=Y*.5+.5,S.y=j*.5*L+.5,d.push(S.x,S.y),g++}for(let O=0;O<s;O++){let q=R+O,C=D+O;b===!0?l.push(C,C+1,q):l.push(C+1,C,q),E+=3}c.addGroup(f,E,b===!0?1:2),f+=E}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},kr=class n extends Bi{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},EA=class n extends Un{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),l(),this.setAttribute("position",new ke(r,3)),this.setAttribute("normal",new ke(r.slice(),3)),this.setAttribute("uv",new ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let I=new k,b=new k,R=new k;for(let S=0;S<e.length;S+=3)d(e[S+0],I),d(e[S+1],b),d(e[S+2],R),A(I,b,R,y)}function A(y,I,b,R){let S=R+1,m=[];for(let E=0;E<=S;E++){m[E]=[];let B=y.clone().lerp(b,E/S),L=I.clone().lerp(b,E/S),D=S-E;for(let O=0;O<=D;O++)O===0&&E===S?m[E][O]=B:m[E][O]=B.clone().lerp(L,O/D)}for(let E=0;E<S;E++)for(let B=0;B<2*(S-E)-1;B++){let L=Math.floor(B/2);B%2===0?(h(m[E][L+1]),h(m[E+1][L]),h(m[E][L])):(h(m[E][L+1]),h(m[E+1][L+1]),h(m[E+1][L]))}}function c(y){let I=new k;for(let b=0;b<r.length;b+=3)I.x=r[b+0],I.y=r[b+1],I.z=r[b+2],I.normalize().multiplyScalar(y),r[b+0]=I.x,r[b+1]=I.y,r[b+2]=I.z}function l(){let y=new k;for(let I=0;I<r.length;I+=3){y.x=r[I+0],y.y=r[I+1],y.z=r[I+2];let b=p(y)/2/Math.PI+.5,R=f(y)/Math.PI+.5;a.push(b,1-R)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let I=a[y+0],b=a[y+2],R=a[y+4],S=Math.max(I,b,R),m=Math.min(I,b,R);S>.9&&m<.1&&(I<.2&&(a[y+0]+=1),b<.2&&(a[y+2]+=1),R<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,I){let b=y*3;I.x=t[b+0],I.y=t[b+1],I.z=t[b+2]}function g(){let y=new k,I=new k,b=new k,R=new k,S=new le,m=new le,E=new le;for(let B=0,L=0;B<r.length;B+=9,L+=6){y.set(r[B+0],r[B+1],r[B+2]),I.set(r[B+3],r[B+4],r[B+5]),b.set(r[B+6],r[B+7],r[B+8]),S.set(a[L+0],a[L+1]),m.set(a[L+2],a[L+3]),E.set(a[L+4],a[L+5]),R.copy(y).add(I).add(b).divideScalar(3);let D=p(R);_(S,L+0,y,D),_(m,L+2,I,D),_(E,L+4,b,D)}}function _(y,I,b,R){R<0&&y.x===1&&(a[I]=y.x-1),b.x===0&&b.z===0&&(a[I]=R/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var $s=class n extends EA{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var ti=class n extends Un{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),A=Math.floor(s),c=o+1,l=A+1,u=t/o,h=e/A,d=[],g=[],_=[],p=[];for(let f=0;f<l;f++){let y=f*h-a;for(let I=0;I<c;I++){let b=I*u-r;g.push(b,-y,0),_.push(0,0,1),p.push(I/o),p.push(1-f/A)}}for(let f=0;f<A;f++)for(let y=0;y<o;y++){let I=y+c*f,b=y+c*(f+1),R=y+1+c*(f+1),S=y+1+c*f;d.push(I,b,S),d.push(b,R,S)}this.setIndex(d),this.setAttribute("position",new ke(g,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ga=class n extends Un{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],A=[],c=[],l=[],u=t,h=(e-t)/s,d=new k,g=new le;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let f=r+p/i*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),A.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,l.push(g.x,g.y)}u+=h}for(let _=0;_<s;_++){let p=_*(i+1);for(let f=0;f<i;f++){let y=f+p,I=y,b=y+i+1,R=y+i+2,S=y+1;o.push(I,b,S),o.push(b,R,S)}}this.setIndex(o),this.setAttribute("position",new ke(A,3)),this.setAttribute("normal",new ke(c,3)),this.setAttribute("uv",new ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ka=class n extends Un{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let A=[],c=[],l=[],u=[],h=new k,d=new k,g=new k;for(let _=0;_<=i;_++){let p=a+_/i*o;for(let f=0;f<=s;f++){let y=f/s*r;d.x=(t+e*Math.cos(p))*Math.cos(y),d.y=(t+e*Math.cos(p))*Math.sin(y),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),g.subVectors(d,h).normalize(),l.push(g.x,g.y,g.z),u.push(f/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let f=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,I=(s+1)*(_-1)+p,b=(s+1)*_+p;A.push(f,y,b),A.push(y,I,b)}this.setIndex(A),this.setAttribute("position",new ke(c,3)),this.setAttribute("normal",new ke(l,3)),this.setAttribute("uv",new ke(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ar(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Bu(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Bu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Fn(n){let t={};for(let e=0;e<n.length;e++){let i=ar(n[e]);for(let s in i)t[s]=i[s]}return t}function Bu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function em(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function hh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Rd={clone:ar,merge:Fn},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends Is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ar(t.uniforms),this.uniformsGroups=em(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[i].value=new le().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new He().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[i].value=new be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},bA=class extends Ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var tr=class extends Is{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wc,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cs,this.combine=OA,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},SA=class extends Is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=fd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},wA=class extends Is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Pr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function iA(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let A=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===A)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},IA=class extends Cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ll,endingEnd:Ll}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],A=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Dl:r=t,o=2*e-i;break;case Bl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(A===void 0)switch(this.getSettings_().endingEnd){case Dl:a=t,A=2*i-e;break;case Bl:a=1,A=i+s[1]-s[0];break;default:a=t-1,A=e}let c=(i-e)*.5,l=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(A-i),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=t*o,c=A-o,l=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,p=_*g,f=-h*p+2*h*_-h*g,y=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*g+1,I=(-1-d)*p+(1.5+d)*_+.5*g,b=d*p-d*_;for(let R=0;R!==o;++R)r[R]=f*a[l+R]+y*a[c+R]+I*a[A+R]+b*a[u+R];return r}},TA=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=t*o,c=A-o,l=(i-e)/(s-e),u=1-l;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[A+h]*l;return r}},RA=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},CA=class extends Cs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=t*o,c=A-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let g=(i-e)/(s-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[A+p]*g;return r}let h=o*2,d=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[A+g],f=d*h+g*2,y=u[f],I=u[f+1],b=t*h+g*2,R=l[b],S=l[b+1],m=rm(i,e,y,R,s);r[g]=Cd(m,_,I,S,p)}return r}};function Cd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function sm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function rm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Cd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let A=sm(r,t,e,i,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-o/A))}return r}var ei=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pr(e,this.TimeBufferType),this.values=Pr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pr(t.times,Array),values:Pr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),iA(t.settings)&&(i.settings={inTangents:Pr(t.settings.inTangents,Array),outTangents:Pr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new RA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new TA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new IA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new CA(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ia:e=this.InterpolantFactoryMethodDiscrete;break;case gA:e=this.InterpolantFactoryMethodLinear;break;case aA:e=this.InterpolantFactoryMethodSmooth;break;case Nl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return gA;case this.InterpolantFactoryMethodSmooth:return aA;case this.InterpolantFactoryMethodBezier:return Nl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;iA(this.settings)&&(Uu(this.settings.inTangents,t),Uu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;iA(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let A=i[o];if(typeof A=="number"&&isNaN(A)){te("KeyframeTrack: Time is not a valid number.",this,o,A),t=!1;break}if(a!==null&&a>A){te("KeyframeTrack: Out of order keys.",this,o,A,a),t=!1;break}a=A}if(s!==void 0&&Np(s))for(let o=0,A=s.length;o!==A;++o){let c=s[o];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===aA,r=t.length-1,a=1;for(let o=1;o<r;++o){let A=!1,c=t[o],l=t[o+1];if(c!==l&&(o!==1||c!==t[0]))if(s)A=!0;else{let u=o*i,h=u-i,d=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[h+g]||_!==e[d+g]){A=!0;break}}}if(A){if(o!==a){t[a]=t[o];let u=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,A=a*i,c=0;c!==i;++c)e[A+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,iA(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Uu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Fu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ei.prototype.ValueTypeName="";ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=gA;var Ps=class extends ei{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Ia;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var PA=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}};PA.prototype.ValueTypeName="color";var NA=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}};NA.prototype.ValueTypeName="number";var LA=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(i-e)/(s-e),c=t*o;for(let l=c+o;c!==l;c+=4)Ai.slerpFlat(r,0,a,c-o,a,c,A);return r}},Ha=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new LA(this.times,this.values,this.getValueSize(),t)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends ei{constructor(t,e,i){super(t,e,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Ia;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var DA=class extends ei{constructor(t,e,i,s){super(t,e,i,s)}};DA.prototype.ValueTypeName="vector";var BA=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,A,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),A?A(l):l},this.setURLModifier=function(l){return A=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Pd=new BA,UA=class{constructor(t){this.manager=t!==void 0?t:Pd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};UA.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qa=class extends Bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Hr=class extends Qa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Pl=new be,zu=new k,Ou=new k,FA=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new le(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new le(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;zu.setFromMatrixPosition(t.matrixWorld),e.position.copy(zu),Ou.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ou),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Pl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,A=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Ur||t.reversedDepth?e.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Pl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},sA=new k,rA=new Ai,Ci=new k,Za=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(sA,rA,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sA,rA,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(sA,rA,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sA,rA,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bs=new k,Vu=new le,Gu=new le,Dn=class extends Za{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xA*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ll*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xA*2*Math.atan(Math.tan(ll*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,Vu,Gu),e.subVectors(Gu,Vu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ll*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let A=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/A,e-=a.offsetY*i/c,s*=a.width/A,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wa=class extends Za{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=l*this.view.offsetY,A=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ul=class extends FA{constructor(){super(new Wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qr=class extends Qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new Ul}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Nr=-90,Lr=1,Zr=class extends Bn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Dn(Nr,Lr,t,e);s.layers=this.layers,this.add(s);let r=new Dn(Nr,Lr,t,e);r.layers=this.layers,this.add(r);let a=new Dn(Nr,Lr,t,e);a.layers=this.layers,this.add(a);let o=new Dn(Nr,Lr,t,e);o.layers=this.layers,this.add(o);let A=new Dn(Nr,Lr,t,e);A.layers=this.layers,this.add(A);let c=new Dn(Nr,Lr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,A]=e;for(let c of e)this.remove(c);if(t===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,A,c,l]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(u,h,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},zA=class extends Dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var uh="\\[\\]\\.:\\/",am=new RegExp("["+uh+"]","g"),dh="[^"+uh+"]",om="[^"+uh.replace("\\.","")+"]",Am=/((?:WC+[\/:])*)/.source.replace("WC",dh),cm=/(WCOD+)?/.source.replace("WCOD",om),lm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),um=new RegExp("^"+Am+cm+lm+hm+"$"),dm=["material","materials","bones","map"],Fl=class{constructor(t,e,i){let s=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(am,"")}static parseTrackName(t){let e=um.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);dm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let A=i(o.children);if(A)return A}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Fl;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ry=new Float32Array(1);var ku=new be,qa=class{constructor(t,e,i=0,s=1/0){this.ray=new Ba(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Or,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return ku.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ku),this}intersectObject(t,e=!0,i=[]){return zl(t,this,i,e),i.sort(Hu),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)zl(t[s],this,i,e);return i.sort(Hu),i}};function Hu(n,t){return n.distance-t.distance}function zl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)zl(r[a],t,e,!0)}}var Ol=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function fh(n,t,e,i){let s=fm(i);switch(e){case ih:return n*t;case WA:return n*t/s.components*s.byteLength;case qA:return n*t/s.components*s.byteLength;case Ds:return n*t*2/s.components*s.byteLength;case YA:return n*t*2/s.components*s.byteLength;case sh:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case JA:return n*t*4/s.components*s.byteLength;case Xa:case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ka:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case jA:case $A:return Math.max(n,16)*Math.max(t,8)/4;case XA:case KA:return Math.max(n,8)*Math.max(t,8)/2;case tc:case ec:case ic:case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case nc:case to:case rc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case oc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case cc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case dc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case mc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case gc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case xc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case vc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Mc:case yc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ec:case bc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case eo:case Sc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fm(n){switch(n){case Zn:case $l:return{byteLength:1,components:1};case Jr:case th:case bi:return{byteLength:2,components:1};case QA:case ZA:return{byteLength:2,components:4};case Ei:case HA:case li:return{byteLength:4,components:1};case eh:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function $d(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function mm(n){let t=new WeakMap;function e(o,A){let c=o.array,l=o.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(A,h),n.bufferData(A,c,l),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,A,c){let l=A.array,u=A.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,l);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){let g=u[h],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,u[h]=_)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];n.bufferSubData(c,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let A=t.get(o);A&&(n.deleteBuffer(A.buffer),t.delete(o))}function a(o,A){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,A));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,A),c.version=o.version}}return{get:s,remove:r,update:a}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xm=`#ifdef USE_ALPHAHASH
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
#endif`,vm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_m=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Em=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Pm=`#ifdef USE_BUMPMAP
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
#endif`,Nm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Vm=`#define PI 3.141592653589793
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
} // validated`,Gm=`vec3 transformedNormal = objectNormal;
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
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wm="gl_FragColor = linearToOutputTexel( gl_FragColor );",qm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Km=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,t0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,n0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,i0=`#ifdef USE_GRADIENTMAP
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
}`,s0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,A0=`#ifdef USE_ENVMAP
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
#endif`,c0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,d0=`PhysicalMaterial material;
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
#endif`,f0=`uniform sampler2D dfgLUT;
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
}`,p0=`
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
#endif`,m0=`#if defined( RE_IndirectDiffuse )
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
#endif`,g0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,x0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,v0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,_0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,b0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,R0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C0=`#if defined( USE_MORPHCOLORS )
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
#endif`,P0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,L0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,B0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,F0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,O0=`#ifdef USE_NORMALMAP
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
#endif`,V0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,k0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,H0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,q0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,j0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eg=`float getShadowMask() {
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
}`,ng=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rg=`#ifdef USE_SKINNING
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
#endif`,ag=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,og=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ag=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#ifdef USE_TRANSMISSION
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gg=`uniform sampler2D t2D;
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
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vg=`uniform float backgroundBlurriness;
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
}`,Mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_g=`#include <common>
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
}`,Eg=`#if DEPTH_PACKING == 3200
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
}`,bg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tg=`uniform float scale;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Pg=`uniform vec3 diffuse;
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
}`,Ng=`#define LAMBERT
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
}`,Lg=`#define LAMBERT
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
}`,Dg=`#define MATCAP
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
}`,Bg=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Fg=`#define NORMAL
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
}`,zg=`#define PHONG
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
}`,Og=`#define PHONG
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
}`,Vg=`#define STANDARD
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
}`,Gg=`#define STANDARD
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
}`,kg=`#define TOON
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
}`,Hg=`#define TOON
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
}`,Qg=`uniform float size;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,Wg=`#include <common>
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
}`,qg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:gm,alphahash_pars_fragment:xm,alphamap_fragment:vm,alphamap_pars_fragment:Mm,alphatest_fragment:ym,alphatest_pars_fragment:_m,aomap_fragment:Em,aomap_pars_fragment:bm,batching_pars_vertex:Sm,batching_vertex:wm,begin_vertex:Im,beginnormal_vertex:Tm,bsdfs:Rm,iridescence_fragment:Cm,bumpmap_pars_fragment:Pm,clipping_planes_fragment:Nm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Bm,color_fragment:Um,color_pars_fragment:Fm,color_pars_vertex:zm,color_vertex:Om,common:Vm,defaultnormal_vertex:Gm,displacementmap_pars_vertex:km,displacementmap_vertex:Hm,emissivemap_fragment:Qm,emissivemap_pars_fragment:Zm,colorspace_fragment:Wm,colorspace_pars_fragment:qm,envmap_fragment:Ym,envmap_common_pars_fragment:Jm,envmap_pars_fragment:Xm,envmap_pars_vertex:jm,envmap_physical_pars_fragment:A0,envmap_vertex:Km,fog_vertex:$m,fog_pars_vertex:t0,fog_fragment:e0,fog_pars_fragment:n0,gradientmap_pars_fragment:i0,lightmap_pars_fragment:s0,lights_lambert_fragment:r0,lights_lambert_pars_fragment:a0,lights_pars_begin:o0,lights_toon_fragment:c0,lights_toon_pars_fragment:l0,lights_phong_fragment:h0,lights_phong_pars_fragment:u0,lights_physical_fragment:d0,lights_physical_pars_fragment:f0,lights_fragment_begin:p0,lights_fragment_maps:m0,lights_fragment_end:g0,lightprobes_pars_fragment:x0,logdepthbuf_fragment:v0,logdepthbuf_pars_fragment:M0,logdepthbuf_pars_vertex:y0,logdepthbuf_vertex:_0,map_fragment:E0,map_pars_fragment:b0,map_particle_fragment:S0,map_particle_pars_fragment:w0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:T0,morphinstance_vertex:R0,morphcolor_vertex:C0,morphnormal_vertex:P0,morphtarget_pars_vertex:N0,morphtarget_vertex:L0,normal_fragment_begin:D0,normal_fragment_maps:B0,normal_pars_fragment:U0,normal_pars_vertex:F0,normal_vertex:z0,normalmap_pars_fragment:O0,clearcoat_normal_fragment_begin:V0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:k0,iridescence_pars_fragment:H0,opaque_fragment:Q0,packing:Z0,premultiplied_alpha_fragment:W0,project_vertex:q0,dithering_fragment:Y0,dithering_pars_fragment:J0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:j0,shadowmap_pars_fragment:K0,shadowmap_pars_vertex:$0,shadowmap_vertex:tg,shadowmask_pars_fragment:eg,skinbase_vertex:ng,skinning_pars_vertex:ig,skinning_vertex:sg,skinnormal_vertex:rg,specularmap_fragment:ag,specularmap_pars_fragment:og,tonemapping_fragment:Ag,tonemapping_pars_fragment:cg,transmission_fragment:lg,transmission_pars_fragment:hg,uv_pars_fragment:ug,uv_pars_vertex:dg,uv_vertex:fg,worldpos_vertex:pg,background_vert:mg,background_frag:gg,backgroundCube_vert:xg,backgroundCube_frag:vg,cube_vert:Mg,cube_frag:yg,depth_vert:_g,depth_frag:Eg,distance_vert:bg,distance_frag:Sg,equirect_vert:wg,equirect_frag:Ig,linedashed_vert:Tg,linedashed_frag:Rg,meshbasic_vert:Cg,meshbasic_frag:Pg,meshlambert_vert:Ng,meshlambert_frag:Lg,meshmatcap_vert:Dg,meshmatcap_frag:Bg,meshnormal_vert:Ug,meshnormal_frag:Fg,meshphong_vert:zg,meshphong_frag:Og,meshphysical_vert:Vg,meshphysical_frag:Gg,meshtoon_vert:kg,meshtoon_frag:Hg,points_vert:Qg,points_frag:Zg,shadow_vert:Wg,shadow_frag:qg,sprite_vert:Yg,sprite_frag:Jg},It={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Vi={basic:{uniforms:Fn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Fn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Fn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Fn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Fn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Rt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Fn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Fn([It.points,It.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Fn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Fn([It.common,It.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Fn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Fn([It.sprite,It.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Fn([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Fn([It.lights,It.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Vi.physical={uniforms:Fn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var Tc={r:0,b:0,g:0},Xg=new be,tf=new ie;tf.set(-1,0,0,0,1,0,0,0,1);function jg(n,t,e,i,s,r){let a=new Rt(0),o=s===!0?0:1,A,c,l=null,u=0,h=null;function d(y){let I=y.isScene===!0?y.background:null;if(I&&I.isTexture){let b=y.backgroundBlurriness>0;I=t.get(I,b)}return I}function g(y){let I=!1,b=d(y);b===null?p(a,o):b&&b.isColor&&(p(b,1),I=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,I){let b=d(I);b&&b.isCubeTexture?(c===void 0&&(c=new Ye(new Di(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:ar(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,S,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=b,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xg.makeRotationFromEuler(I.backgroundRotation)).transpose(),b.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(tf),c.material.toneMapped=pe.getTransfer(b.colorSpace)!==Ee,(l!==b||u!==b.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,l=b,u=b.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):b&&b.isTexture&&(A===void 0&&(A=new Ye(new ti(2,2),new Ui({name:"BackgroundMaterial",uniforms:ar(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(A)),A.material.uniforms.t2D.value=b,A.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,A.material.toneMapped=pe.getTransfer(b.colorSpace)!==Ee,b.matrixAutoUpdate===!0&&b.updateMatrix(),A.material.uniforms.uvTransform.value.copy(b.matrix),(l!==b||u!==b.version||h!==n.toneMapping)&&(A.material.needsUpdate=!0,l=b,u=b.version,h=n.toneMapping),A.layers.enableAll(),y.unshift(A,A.geometry,A.material,0,0,null))}function p(y,I){y.getRGB(Tc,hh(n)),e.buffers.color.setClear(Tc.r,Tc.g,Tc.b,I,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,I=1){a.set(y),o=I,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:_,dispose:f}}function Kg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(D,O,q,C,Y){let j=!1,Z=u(D,C,q,O);r!==Z&&(r=Z,c(r.object)),j=d(D,C,q,Y),j&&g(D,C,q,Y),Y!==null&&t.update(Y,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,b(D,O,q,C),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function A(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function l(D){return n.deleteVertexArray(D)}function u(D,O,q,C){let Y=C.wireframe===!0,j=i[O.id];j===void 0&&(j={},i[O.id]=j);let Z=D.isInstancedMesh===!0?D.id:0,rt=j[Z];rt===void 0&&(rt={},j[Z]=rt);let J=rt[q.id];J===void 0&&(J={},rt[q.id]=J);let it=J[Y];return it===void 0&&(it=h(A()),J[Y]=it),it}function h(D){let O=[],q=[],C=[];for(let Y=0;Y<e;Y++)O[Y]=0,q[Y]=0,C[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:q,attributeDivisors:C,object:D,attributes:{},index:null}}function d(D,O,q,C){let Y=r.attributes,j=O.attributes,Z=0,rt=q.getAttributes();for(let J in rt)if(rt[J].location>=0){let at=Y[J],Ct=j[J];if(Ct===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(Ct=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(Ct=D.instanceColor)),at===void 0||at.attribute!==Ct||Ct&&at.data!==Ct.data)return!0;Z++}return r.attributesNum!==Z||r.index!==C}function g(D,O,q,C){let Y={},j=O.attributes,Z=0,rt=q.getAttributes();for(let J in rt)if(rt[J].location>=0){let at=j[J];at===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(at=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(at=D.instanceColor));let Ct={};Ct.attribute=at,at&&at.data&&(Ct.data=at.data),Y[J]=Ct,Z++}r.attributes=Y,r.attributesNum=Z,r.index=C}function _(){let D=r.newAttributes;for(let O=0,q=D.length;O<q;O++)D[O]=0}function p(D){f(D,0)}function f(D,O){let q=r.newAttributes,C=r.enabledAttributes,Y=r.attributeDivisors;q[D]=1,C[D]===0&&(n.enableVertexAttribArray(D),C[D]=1),Y[D]!==O&&(n.vertexAttribDivisor(D,O),Y[D]=O)}function y(){let D=r.newAttributes,O=r.enabledAttributes;for(let q=0,C=O.length;q<C;q++)O[q]!==D[q]&&(n.disableVertexAttribArray(q),O[q]=0)}function I(D,O,q,C,Y,j,Z){Z===!0?n.vertexAttribIPointer(D,O,q,Y,j):n.vertexAttribPointer(D,O,q,C,Y,j)}function b(D,O,q,C){_();let Y=C.attributes,j=q.getAttributes(),Z=O.defaultAttributeValues;for(let rt in j){let J=j[rt];if(J.location>=0){let it=Y[rt];if(it===void 0&&(rt==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),rt==="instanceColor"&&D.instanceColor&&(it=D.instanceColor)),it!==void 0){let at=it.normalized,Ct=it.itemSize,qt=t.get(it);if(qt===void 0)continue;let tt=qt.buffer,wt=qt.type,Nt=qt.bytesPerElement,kt=wt===n.INT||wt===n.UNSIGNED_INT||it.gpuType===HA;if(it.isInterleavedBufferAttribute){let Et=it.data,ne=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Ze=it.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Qt=0;Qt<J.locationSize;Qt++)f(J.location+Qt,Et.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Qt=0;Qt<J.locationSize;Qt++)p(J.location+Qt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Qt=0;Qt<J.locationSize;Qt++)I(J.location+Qt,Ct/J.locationSize,wt,at,ne*Nt,(Ze+Ct/J.locationSize*Qt)*Nt,kt)}else{if(it.isInstancedBufferAttribute){for(let Et=0;Et<J.locationSize;Et++)f(J.location+Et,it.meshPerAttribute);D.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Et=0;Et<J.locationSize;Et++)p(J.location+Et);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Et=0;Et<J.locationSize;Et++)I(J.location+Et,Ct/J.locationSize,wt,at,Ct*Nt,Ct/J.locationSize*Et*Nt,kt)}}else if(Z!==void 0){let at=Z[rt];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(J.location,at);break;case 3:n.vertexAttrib3fv(J.location,at);break;case 4:n.vertexAttrib4fv(J.location,at);break;default:n.vertexAttrib1fv(J.location,at)}}}}y()}function R(){B();for(let D in i){let O=i[D];for(let q in O){let C=O[q];for(let Y in C){let j=C[Y];for(let Z in j)l(j[Z].object),delete j[Z];delete C[Y]}}delete i[D]}}function S(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let q in O){let C=O[q];for(let Y in C){let j=C[Y];for(let Z in j)l(j[Z].object),delete j[Z];delete C[Y]}}delete i[D.id]}function m(D){for(let O in i){let q=i[O];for(let C in q){let Y=q[C];if(Y[D.id]===void 0)continue;let j=Y[D.id];for(let Z in j)l(j[Z].object),delete j[Z];delete Y[D.id]}}}function E(D){for(let O in i){let q=i[O],C=D.isInstancedMesh===!0?D.id:0,Y=q[C];if(Y!==void 0){for(let j in Y){let Z=Y[j];for(let rt in Z)l(Z[rt].object),delete Z[rt];delete Y[j]}delete q[C],Object.keys(q).length===0&&delete i[O]}}}function B(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:B,resetDefaultState:L,dispose:R,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function $g(n,t,e){let i;function s(A){i=A}function r(A,c){n.drawArrays(i,A,c),e.update(c,i,1)}function a(A,c,l){l!==0&&(n.drawArraysInstanced(i,A,c,l),e.update(c,i,l))}function o(A,c,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,A,0,c,0,l);let h=0;for(let d=0;d<l;d++)h+=c[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function tx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Si&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let E=m===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Zn&&m!==li&&!E&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function A(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=A(c);l!==c&&(jt("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),b=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:I,maxFragmentUniforms:b,maxSamples:R,samples:S}}function ex(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Kn,o=new ie,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=l(u,h,0)},this.setState=function(u,h,d){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?l(null):c();else{let y=r?0:i,I=y*4,b=f.clippingState||null;A.value=b,b=l(g,h,I,d);for(let R=0;R!==I;++R)b[R]=e[R];f.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){A.value!==e&&(A.value=e,A.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(u,h,d,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=A.value,g!==!0||p===null){let f=d+_*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let I=0,b=d;I!==_;++I,b+=4)a.copy(u[I]).applyMatrix4(y,o),a.normal.toArray(p,b),p[b+3]=a.constant}A.value=p,A.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var ro=class extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:nr});r.uniforms.tEquirect.value=e;let a=new Ye(s,r),o=e.minFilter;return e.minFilter===hs&&(e.minFilter=On),new Zr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Nd=256,nx=3,ix=20,ef=256,nf=16,sx=3,rx=new k,ax=new Rt,Cc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Ye(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=rx}=r,A=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,h=A.autoClearColor,d=A.autoClearDepth,g=A.autoClearStencil,_=t.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,_===null&&(t.background=A.getClearColor(ax));let p=new Zr(i,s,l);return p.position.copy(o),p.update(A,t),A.autoClear=u,A.autoClearColor=h,A.autoClearDepth=d,A.autoClearStencil=g,t.background=_,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Nd,Id(t))}_fromTexture(t,e){t.mapping===sr||t.mapping===Yr?this._setSize(t.image.length===0?Nd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ld(t,!1,!1),i=Math.log2(t)-nx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ld(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===sr||t.mapping===Yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ox(),this._integrationMaterial=Ax());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/nf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-sx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let A=o>0?Math.log2(e)+.5*Math.log2(6/(ef*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=A,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=cx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Ld(n,t,e){return new ro(n,{minFilter:hs,generateMipmaps:t,type:bi,colorSpace:Ta,depthBuffer:e})}function ao(n,t,e){return new Ui({name:n,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:In,blending:nr,depthTest:!1,depthWrite:!1})}function ox(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ef}u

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
	`)}function Ax(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:nf}},`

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
	`)}function cx(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ix}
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
	`)}function Dd(){return ao("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Bd(){return ao("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function lx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===VA||d===GA)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new ro(g.height);return _.fromEquirectangularTexture(n,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===VA||d===GA,_=d===sr||d===Yr;if(g||_){let p=e.get(h),f=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Cc(n)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let y=h.image;return g&&y&&y.height>0||_&&y&&A(y)?(i===null&&(i=new Cc(n)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",l),p.texture):null}}}return h}function o(h,d){return d===VA?h.mapping=sr:d===GA&&(h.mapping=Yr),h}function A(h){let d=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function l(h){let d=h.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function hx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&wa("WebGLRenderer: "+i+" extension not supported."),s}}}function ux(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){A(g.target)}function A(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function l(g){let _=g.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,f=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,I=p.count>=65535?Da:La,b=new I(Math.ceil(y/3)*6,1),R=b.array;if(_!==null){let m=_.array;f=_.version;for(let E=0,B=0;E<y;E+=3){let L=m[E+0],D=m[E+1],O=m[E+2];R[B++]=L,R[B++]=D,R[B++]=D,R[B++]=O,R[B++]=O,R[B++]=L}}else{f=p.version;for(let m=0,E=0;m<y;m+=3){let B=m+0,L=m+1,D=m+2;R[E++]=B,R[E++]=L,R[E++]=L,R[E++]=D,R[E++]=D,R[E++]=B}}b.version=f;let S=r.get(g);S&&t.remove(S),r.set(g,b)}function h(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&A(_)}}return{get:c,update:l,getWireframeAttribute:h,dispose:d}}function dx(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function A(u,h){n.drawElements(i,h,r,u*a),e.update(h,i,1)}function c(u,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,u*a,d),e.update(h,i,d))}function l(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=h[p];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=A,this.renderInstances=c,this.renderMultiDraw=l}function fx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function px(n,t,e){let i=new WeakMap,s=new He;function r(a,o,A){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,h=i.get(o);if(h===void 0||h.count!==u){let B=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",B)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],I=0;d===!0&&(I=1),g===!0&&(I=2),_===!0&&(I=3);let b=o.attributes.position.count*I,R=1;b>t.maxTextureSize&&(R=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let S=new Float32Array(b*R*4*u),m=new Pa(S,b,R,u);m.type=li,m.needsUpdate=!0;let E=I*4;for(let L=0;L<u;L++){let D=p[L],O=f[L],q=y[L],C=b*R*4*L;for(let Y=0;Y<D.count;Y++){let j=Y*E;d===!0&&(s.fromBufferAttribute(D,Y),S[C+j+0]=s.x,S[C+j+1]=s.y,S[C+j+2]=s.z,S[C+j+3]=0),g===!0&&(s.fromBufferAttribute(O,Y),S[C+j+4]=s.x,S[C+j+5]=s.y,S[C+j+6]=s.z,S[C+j+7]=0),_===!0&&(s.fromBufferAttribute(q,Y),S[C+j+8]=s.x,S[C+j+9]=s.y,S[C+j+10]=s.z,S[C+j+11]=q.itemSize===4?s.w:1)}}h={count:u,texture:m,size:new le(b,R)},i.set(o,h),o.addEventListener("dispose",B)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)A.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;A.getUniforms().setValue(n,"morphTargetBaseInfluence",g),A.getUniforms().setValue(n,"morphTargetInfluences",c)}A.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),A.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function mx(n,t,e,i,s){let r=new WeakMap;function a(c){let l=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",A)===!1&&c.addEventListener("dispose",A),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function A(c){let l=c.target;l.removeEventListener("dispose",A),i.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}var gx={[Wl]:"LINEAR_TONE_MAPPING",[ql]:"REINHARD_TONE_MAPPING",[Yl]:"CINEON_TONE_MAPPING",[Ya]:"ACES_FILMIC_TONE_MAPPING",[Xl]:"AGX_TONE_MAPPING",[jl]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};function xx(n,t,e,i,s,r){let a=new $n(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,A=null,c=null,l=new Un;l.setAttribute("position",new ke([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new ke([0,2,0,0,2,0],2));let u=new bA({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Ye(l,u),d=new Wa(-1,1,1,-1,0,1),g=null,_=null,p=!1,f,y=null,I=[],b=!1;this.setSize=function(R,S){a.setSize(R,S),o!==null&&o.setSize(R,S),A!==null&&A.setSize(R,S);for(let m=0;m<I.length;m++){let E=I[m];E.setSize&&E.setSize(R,S)}},this.setEffects=function(R){I=R,b=I.length>0&&I[0].isRenderPass===!0;let S=a.width,m=a.height;I.length>0&&o===null&&(o=new $n(S,m,{type:bi,depthBuffer:!1,stencilBuffer:!1}),A=new $n(S,m,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&I.some(B=>B.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new ls(S,m),r===!0&&(c.format=us,c.type=rr)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let B=0;B<I.length;B++){let L=I[B];L.setSize&&L.setSize(S,m),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(R,S){if(p||R.toneMapping===zi&&I.length===0)return!1;if(y=S,S!==null){let m=S.width,E=S.height;(a.width!==m||a.height!==E)&&this.setSize(m,E)}return b===!1&&R.setRenderTarget(a),f=R.toneMapping,R.toneMapping=zi,!0},this.hasRenderPass=function(){return b},this.end=function(R,S){R.toneMapping=f,p=!0;let m=a,E=o;for(let B=0;B<I.length;B++){let L=I[B];L.enabled!==!1&&(L.render(R,E,m,S),L.needsSwap!==!1&&(m=E,E=E===o?A:o))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,u.defines={},pe.getTransfer(g)===Ee&&(u.defines.SRGB_TRANSFER="");let B=gx[_];B&&(u.defines[B]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=m.texture,R.setRenderTarget(y),R.render(h,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),A!==null&&A.dispose(),l.dispose(),u.dispose()}}var sf=new Qn,rf=new ls(1,1),af=new Oa(1),of=new Pa,Af=new yA,cf=new za,Ud=[],Fd=[],zd=new Float32Array(16),Od=new Float32Array(9),Vd=new Float32Array(4);function jr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ud[s];if(r===void 0&&(r=new Float32Array(s),Ud[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Nc(n,t){let e=Fd[t];e===void 0&&(e=new Int32Array(t),Fd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function vx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function yx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function _x(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function Ex(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(un(e,i))return;Vd.set(i),n.uniformMatrix2fv(this.addr,!1,Vd),dn(e,i)}}function bx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(un(e,i))return;Od.set(i),n.uniformMatrix3fv(this.addr,!1,Od),dn(e,i)}}function Sx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(un(e,i))return;zd.set(i),n.uniformMatrix4fv(this.addr,!1,zd),dn(e,i)}}function wx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function Cx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Px(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function Nx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function Lx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function Lc(n){return n.version===0&&(n.compareFunction=oh,n.needsUpdate=!0),n}function Dx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Lc(rf):r=sf,e.setTexture2D(t||r,s)}function Bx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Af,s)}function Ux(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Lc(af):r=cf,e.setTextureCube(t||r,s)}function Fx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||of,s)}function zx(n){switch(n){case 5126:return vx;case 35664:return Mx;case 35665:return yx;case 35666:return _x;case 35674:return Ex;case 35675:return bx;case 35676:return Sx;case 5124:case 35670:return wx;case 35667:case 35671:return Ix;case 35668:case 35672:return Tx;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Nx;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}function Ox(n,t){n.uniform1fv(this.addr,t)}function Vx(n,t){let e=jr(t,this.size,2);n.uniform2fv(this.addr,e)}function Gx(n,t){let e=jr(t,this.size,3);n.uniform3fv(this.addr,e)}function kx(n,t){let e=jr(t,this.size,4);n.uniform4fv(this.addr,e)}function Hx(n,t){let e=jr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Qx(n,t){let e=jr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Zx(n,t){let e=jr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Wx(n,t){n.uniform1iv(this.addr,t)}function qx(n,t){n.uniform2iv(this.addr,t)}function Yx(n,t){n.uniform3iv(this.addr,t)}function Jx(n,t){n.uniform4iv(this.addr,t)}function Xx(n,t){n.uniform1uiv(this.addr,t)}function jx(n,t){n.uniform2uiv(this.addr,t)}function Kx(n,t){n.uniform3uiv(this.addr,t)}function $x(n,t){n.uniform4uiv(this.addr,t)}function tv(n,t,e){let i=this.cache,s=t.length,r=Nc(e,s);un(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Lc(rf):a=sf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ev(n,t,e){let i=this.cache,s=t.length,r=Nc(e,s);un(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Af,r[a])}function nv(n,t,e){let i=this.cache,s=t.length,r=Nc(e,s);un(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Lc(af):a=cf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function iv(n,t,e){let i=this.cache,s=t.length,r=Nc(e,s);un(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||of,r[a])}function sv(n){switch(n){case 5126:return Ox;case 35664:return Vx;case 35665:return Gx;case 35666:return kx;case 35674:return Hx;case 35675:return Qx;case 35676:return Zx;case 5124:case 35670:return Wx;case 35667:case 35671:return qx;case 35668:case 35672:return Yx;case 35669:case 35673:return Jx;case 5125:return Xx;case 36294:return jx;case 36295:return Kx;case 36296:return $x;case 35678:case 36198:case 36298:case 36306:case 35682:return tv;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return nv;case 36289:case 36303:case 36311:case 36292:return iv}}var gh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=zx(e.type)}},xh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sv(e.type)}},vh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ph=/(\w+)(\])?(\[|\.)?/g;function Gd(n,t){n.seq.push(t),n.map[t.id]=t}function rv(n,t,e){let i=n.name,s=i.length;for(ph.lastIndex=0;;){let r=ph.exec(i),a=ph.lastIndex,o=r[1],A=r[2]==="]",c=r[3];if(A&&(o=o|0),c===void 0||c==="["&&a+2===s){Gd(e,c===void 0?new gh(o,n,t):new xh(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new vh(o),Gd(e,u)),e=u}}}var Xr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),A=t.getUniformLocation(e,o.name);rv(o,A,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],A=i[o.id];A.needsUpdate!==!1&&o.setValue(t,A.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function kd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var av=37297,ov=0;function Av(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Hd=new ie;function cv(n){pe._getMatrix(Hd,pe.workingColorSpace,n);let t=`mat3( ${Hd.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case Ra:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Qd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Av(n.getShaderSource(t),o)}else return r}function lv(n,t){let e=cv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[Wl]:"Linear",[ql]:"Reinhard",[Yl]:"Cineon",[Ya]:"ACESFilmic",[Xl]:"AgX",[jl]:"Neutral",[Jl]:"Custom"};function uv(n,t){let e=hv[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Rc=new k;function dv(){pe.getLuminanceCoefficients(Rc);let n=Rc.x.toFixed(4),t=Rc.y.toFixed(4),e=Rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function fv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(so).join(`
`)}function pv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function mv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function so(n){return n!==""}function Zd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Wd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(n){return n.replace(gv,xv)}function xv(n,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mh(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qd(n){return n.replace(vv,Mv)}function Mv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var yv={[er]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function _v(n){return yv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ev={[Yr]:"ENVMAP_MODE_REFRACTION"};function bv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ev[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Sv={[OA]:"ENVMAP_BLENDING_MULTIPLY",[hd]:"ENVMAP_BLENDING_MIX",[ud]:"ENVMAP_BLENDING_ADD"};function wv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Sv[n.combine]||"ENVMAP_BLENDING_NONE"}function Iv(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,A=_v(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=bv(e),u=wv(e),h=fv(e),d=pv(r),g=s.createProgram(),_,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(so).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(so).join(`
`),p.length>0&&(p+=`
`)):(_=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(so).join(`
`),p=[Yd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?ue.tonemapping_pars_fragment:"",e.toneMapping!==zi?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,lv("linearToOutputTexel",e.outputColorSpace),dv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(so).join(`
`)),a=Mh(a),a=Zd(a,e),a=Wd(a,e),o=Mh(o),o=Zd(o,e),o=Wd(o,e),a=qd(a),o=qd(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Ah?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ah?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=f+_+a,I=f+p+o,b=kd(s,s.VERTEX_SHADER,y),R=kd(s,s.FRAGMENT_SHADER,I);s.attachShader(g,b),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(L){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(b)||"",q=s.getShaderInfoLog(R)||"",C=D.trim(),Y=O.trim(),j=q.trim(),Z=!0,rt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,b,R);else{let J=Qd(s,b,"vertex"),it=Qd(s,R,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+C+`
`+J+`
`+it)}else C!==""?jt("WebGLProgram: Program Info Log:",C):(Y===""||j==="")&&(rt=!1);rt&&(L.diagnostics={runnable:Z,programLog:C,vertexShader:{log:Y,prefix:_},fragmentShader:{log:j,prefix:p}})}s.deleteShader(b),s.deleteShader(R),m=new Xr(s,g),E=mv(s,g)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(g,av)),B},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ov++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=b,this.fragmentShader=R,this}var Tv=0,yh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _h(t),e.set(t,i)),i}},_h=class{constructor(t){this.id=Tv++,this.code=t,this.usedTimes=0}};function Rv(n){return n===Ds||n===to||n===eo}function Cv(n,t,e,i,s,r){let a=new Or,o=new yh,A=new Set,c=[],l=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return A.add(m),m===0?"uv":`uv${m}`}function g(m,E,B,L,D,O){let q=L.fog,C=D.geometry,Y=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?L.environment:null,j=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Z=t.get(m.envMap||Y,j),rt=h[m.type],J=i.precision;m.precision!==null&&(J=i.getMaxPrecision(m.precision),J!==m.precision&&jt("WebGLProgram.getParameters:",m.precision,"not supported, using",J,"instead."));let it=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,at=it!==void 0?it.length:0,Ct=0;C.morphAttributes.position!==void 0&&(Ct=1),C.morphAttributes.normal!==void 0&&(Ct=2),C.morphAttributes.color!==void 0&&(Ct=3);let qt,tt,wt,Nt;if(rt){let bt=Vi[rt];qt=bt.vertexShader,tt=bt.fragmentShader}else{qt=m.vertexShader,tt=m.fragmentShader;let bt=o.getVertexShaderStage(m),ve=o.getFragmentShaderStage(m);o.update(m,bt,ve),wt=bt.id,Nt=ve.id}let kt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),ne=D.isInstancedMesh===!0,Ze=D.isBatchedMesh===!0,Qt=!!m.map,me=!!m.matcap,_e=!!Z,he=_e&&Z.isPMREMTexture===!0,rn=!!m.aoMap,We=!!m.lightMap,vn=!!m.bumpMap&&m.wireframe===!1,Fe=!!m.normalMap,Hn=!!m.displacementMap,en=!!m.emissiveMap,an=!!m.metalnessMap,nn=!!m.roughnessMap,ln=m.anisotropy>0,U=m.clearcoat>0,Mn=m.diffuseRoughness>0,Ne=m.dispersion>0,Ie=m.retroreflectivity>0,gt=m.iridescence>0,Ge=m.sheen>0,Ht=m.transmission>0,$t=ln&&!!m.anisotropyMap,w=U&&!!m.clearcoatMap,M=U&&!!m.clearcoatNormalMap,G=U&&!!m.clearcoatRoughnessMap,At=Mn&&!!m.diffuseRoughnessMap,nt=gt&&!!m.iridescenceMap,ft=gt&&!!m.iridescenceThicknessMap,Mt=Ge&&!!m.sheenColorMap,K=Ge&&!!m.sheenRoughnessMap,$=!!m.specularMap,pt=!!m.specularColorMap,N=!!m.specularIntensityMap,et=Ht&&!!m.transmissionMap,X=Ht&&!!m.thicknessMap,xt=!!m.gradientMap,lt=!!m.alphaMap,ut=m.alphaTest>0,Ut=!!m.alphaHash,oe=!!m.extensions,ct=zi;m.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Ot=he?Z.isCompressedCubeTexture?Z.image[0].mipmaps:Z.mipmaps:null,ae={shaderID:rt,shaderType:m.type,shaderName:m.name,vertexShader:qt,fragmentShader:tt,defines:m.defines,customVertexShaderID:wt,customFragmentShaderID:Nt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:J,batching:Ze,batchingColor:Ze&&D._colorsTexture!==null,instancing:ne,instancingColor:ne&&D.instanceColor!==null,instancingMorph:ne&&D.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Qt,matcap:me,envMap:_e,envMapMode:_e&&Z.mapping,envMapPMREM:he,envMapMaxLod:he?Ot.length-1:null,envMapSize:he?Ot[0].width:null,aoMap:rn,lightMap:We,bumpMap:vn,normalMap:Fe,displacementMap:Hn,emissiveMap:en,normalMapObjectSpace:Fe&&m.normalMapType===pd,normalMapTangentSpace:Fe&&m.normalMapType===wc,packedNormalMap:Fe&&m.normalMapType===wc&&Rv(m.normalMap.format),metalnessMap:an,roughnessMap:nn,anisotropy:ln,anisotropyMap:$t,clearcoat:U,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:Mn,diffuseRoughnessMap:At,dispersion:Ne,retroreflection:Ie,iridescence:gt,iridescenceMap:nt,iridescenceThicknessMap:ft,sheen:Ge,sheenColorMap:Mt,sheenRoughnessMap:K,specularMap:$,specularColorMap:pt,specularIntensityMap:N,transmission:Ht,transmissionMap:et,thicknessMap:X,gradientMap:xt,opaque:m.transparent===!1&&m.blending===qr&&m.alphaToCoverage===!1,alphaMap:lt,alphaTest:ut,alphaHash:Ut,combine:m.combine,mapUv:Qt&&d(m.map.channel),aoMapUv:rn&&d(m.aoMap.channel),lightMapUv:We&&d(m.lightMap.channel),bumpMapUv:vn&&d(m.bumpMap.channel),normalMapUv:Fe&&d(m.normalMap.channel),displacementMapUv:Hn&&d(m.displacementMap.channel),emissiveMapUv:en&&d(m.emissiveMap.channel),metalnessMapUv:an&&d(m.metalnessMap.channel),roughnessMapUv:nn&&d(m.roughnessMap.channel),anisotropyMapUv:$t&&d(m.anisotropyMap.channel),clearcoatMapUv:w&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(m.sheenRoughnessMap.channel),specularMapUv:$&&d(m.specularMap.channel),specularColorMapUv:pt&&d(m.specularColorMap.channel),specularIntensityMapUv:N&&d(m.specularIntensityMap.channel),transmissionMapUv:et&&d(m.transmissionMap.channel),thicknessMapUv:X&&d(m.thicknessMap.channel),alphaMapUv:lt&&d(m.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Fe||ln),vertexNormals:!!C.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!C.attributes.uv&&(Qt||lt),fog:!!q,useFog:m.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||C.attributes.normal===void 0&&Fe===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Ct,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:O.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Qt&&m.map.isVideoTexture===!0&&pe.getTransfer(m.map.colorSpace)===Ee,decodeVideoTextureEmissive:en&&m.emissiveMap.isVideoTexture===!0&&pe.getTransfer(m.emissiveMap.colorSpace)===Ee,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Fi,flipSided:m.side===In,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:oe&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&m.extensions.multiDraw===!0||Ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ae.vertexUv1s=A.has(1),ae.vertexUv2s=A.has(2),ae.vertexUv3s=A.has(3),A.clear(),ae}function _(m){let E=[];if(m.shaderID?E.push(m.shaderID):(E.push(m.customVertexShaderID),E.push(m.customFragmentShaderID)),m.defines!==void 0)for(let B in m.defines)E.push(B),E.push(m.defines[B]);return m.isRawShaderMaterial===!1&&(p(E,m),f(E,m),E.push(n.outputColorSpace)),E.push(m.customProgramCacheKey),E.join()}function p(m,E){m.push(E.precision),m.push(E.outputColorSpace),m.push(E.envMapMode),m.push(E.envMapPMREM),m.push(E.envMapMaxLod),m.push(E.envMapSize),m.push(E.mapUv),m.push(E.alphaMapUv),m.push(E.lightMapUv),m.push(E.aoMapUv),m.push(E.bumpMapUv),m.push(E.normalMapUv),m.push(E.displacementMapUv),m.push(E.emissiveMapUv),m.push(E.metalnessMapUv),m.push(E.roughnessMapUv),m.push(E.anisotropyMapUv),m.push(E.clearcoatMapUv),m.push(E.clearcoatNormalMapUv),m.push(E.clearcoatRoughnessMapUv),m.push(E.diffuseRoughnessMapUv),m.push(E.iridescenceMapUv),m.push(E.iridescenceThicknessMapUv),m.push(E.sheenColorMapUv),m.push(E.sheenRoughnessMapUv),m.push(E.specularMapUv),m.push(E.specularColorMapUv),m.push(E.specularIntensityMapUv),m.push(E.transmissionMapUv),m.push(E.thicknessMapUv),m.push(E.combine),m.push(E.fogExp2),m.push(E.sizeAttenuation),m.push(E.morphTargetsCount),m.push(E.numSunLights),m.push(E.numDirLights),m.push(E.numPointLights),m.push(E.numSpotLights),m.push(E.numSpotLightMaps),m.push(E.numHemiLights),m.push(E.numRectAreaLights),m.push(E.numSunLightShadows),m.push(E.numDirLightShadows),m.push(E.numPointLightShadows),m.push(E.numSpotLightShadows),m.push(E.numSpotLightShadowsWithMaps),m.push(E.numLightProbes),m.push(E.numLightProbeGrids),m.push(E.shadowMapType),m.push(E.toneMapping),m.push(E.numClippingPlanes),m.push(E.numClipIntersection),m.push(E.depthPacking)}function f(m,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let E=h[m.type],B;if(E){let L=Vi[E];B=Rd.clone(L.uniforms)}else B=m.uniforms;return B}function I(m,E){let B=l.get(E);return B!==void 0?++B.usedTimes:(B=new Iv(n,E,m,s),c.push(B),l.set(E,B)),B}function b(m){if(--m.usedTimes===0){let E=c.indexOf(m);c[E]=c[c.length-1],c.pop(),l.delete(m.cacheKey),m.destroy()}}function R(m){o.remove(m)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:I,releaseProgram:b,releaseShaderCache:R,programs:c,dispose:S}}function Pv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,A){n.get(a)[o]=A}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Nv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Jd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,g,_,p,f){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:f},n[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=g,y.materialVariant=a(h),y.groupOrder=_,y.renderOrder=h.renderOrder,y.z=p,y.group=f),t++,y}function A(h,d,g,_,p,f,y){y.reversedDepth===!0&&(p=-p);let I=o(h,d,g,_,p,f);g.transmission>0?i.push(I):g.transparent===!0?s.push(I):e.push(I)}function c(h,d,g,_,p,f){let y=o(h,d,g,_,p,f);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function l(h,d){e.length>1&&e.sort(h||Nv),i.length>1&&i.sort(d||Jd),s.length>1&&s.sort(d||Jd)}function u(){for(let h=t,d=n.length;h<d;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:A,unshift:c,finish:u,sort:l}}function Lv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Xd,n.set(i,[a])):s>=r.length?(a=new Xd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Dv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Rt};break;case"SpotLight":e={position:new k,direction:new k,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Bv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Uv=0;function Fv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function zv(n){let t=new Dv,e=Bv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new be,a=new be;function o(c){let l=0,u=0,h=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let d=0,g=0,_=0,p=0,f=0,y=0,I=0,b=0,R=0,S=0,m=0,E=0,B=0,L=0;c.sort(Fv);for(let O=0,q=c.length;O<q;O++){let C=c[O],Y=C.color,j=C.intensity,Z=C.distance,rt=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Ds?rt=C.shadow.map.texture:rt=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)l+=Y.r*j,u+=Y.g*j,h+=Y.b*j;else if(C.isLightProbe){for(let J=0;J<9;J++)i.probe[J].addScaledVector(C.sh.coefficients[J],j);L++}else if(C.isSunLight){let J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let it=C.shadow,at=e.get(C);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[g]=at,i.sunShadowMap[g]=rt;let Ct=it.getViewportCount();for(let qt=0;qt<Ct;qt++)i.sunShadowMatrix[_+qt]=it.getMatrix(qt),i.sunShadowCascade[_+qt]=it._cascadeData[qt];_+=Ct,g++}i.sun[d]=J,d++}else if(C.isDirectionalLight){let J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let it=C.shadow,at=e.get(C);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,i.directionalShadow[p]=at,i.directionalShadowMap[p]=rt,i.directionalShadowMatrix[p]=C.shadow.matrix,R++}i.directional[p]=J,p++}else if(C.isSpotLight){let J=t.get(C);J.position.setFromMatrixPosition(C.matrixWorld),J.color.copy(Y).multiplyScalar(j),J.distance=Z,J.coneCos=Math.cos(C.angle),J.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),J.decay=C.decay,i.spot[y]=J;let it=C.shadow;if(C.map&&(i.spotLightMap[E]=C.map,E++,it.updateMatrices(C),C.castShadow&&B++),i.spotLightMatrix[y]=it.matrix,C.castShadow){let at=e.get(C);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,i.spotShadow[y]=at,i.spotShadowMap[y]=rt,m++}y++}else if(C.isRectAreaLight){let J=t.get(C);J.color.copy(Y).multiplyScalar(j),J.halfWidth.set(C.width*.5,0,0),J.halfHeight.set(0,C.height*.5,0),i.rectArea[I]=J,I++}else if(C.isPointLight){let J=t.get(C);if(J.color.copy(C.color).multiplyScalar(C.intensity),J.distance=C.distance,J.decay=C.decay,C.castShadow){let it=C.shadow,at=e.get(C);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,at.shadowCameraNear=it.camera.near,at.shadowCameraFar=it.camera.far,i.pointShadow[f]=at,i.pointShadowMap[f]=rt,i.pointShadowMatrix[f]=C.shadow.matrix,S++}i.point[f]=J,f++}else if(C.isHemisphereLight){let J=t.get(C);J.skyColor.copy(C.color).multiplyScalar(j),J.groundColor.copy(C.groundColor).multiplyScalar(j),i.hemi[b]=J,b++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=u,i.ambient[2]=h;let D=i.hash;(D.sunLength!==d||D.directionalLength!==p||D.pointLength!==f||D.spotLength!==y||D.rectAreaLength!==I||D.hemiLength!==b||D.numSunShadows!==g||D.numDirectionalShadows!==R||D.numPointShadows!==S||D.numSpotShadows!==m||D.numSpotMaps!==E||D.numLightProbes!==L)&&(i.sun.length=d,i.directional.length=p,i.spot.length=y,i.rectArea.length=I,i.point.length=f,i.hemi.length=b,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+E-B,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=L,D.sunLength=d,D.directionalLength=p,D.pointLength=f,D.spotLength=y,D.rectAreaLength=I,D.hemiLength=b,D.numSunShadows=g,D.numDirectionalShadows=R,D.numPointShadows=S,D.numSpotShadows=m,D.numSpotMaps=E,D.numLightProbes=L,i.version=Uv++)}function A(c,l){let u=0,h=0,d=0,g=0,_=0,p=0,f=l.matrixWorldInverse;for(let y=0,I=c.length;y<I;y++){let b=c[y];if(b.isSunLight){let R=i.sun[u];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(f),u++}else if(b.isDirectionalLight){let R=i.directional[h];R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),h++}else if(b.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),g++}else if(b.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),a.identity(),r.copy(b.matrixWorld),r.premultiply(f),a.extractRotation(r),R.halfWidth.set(b.width*.5,0,0),R.halfHeight.set(0,b.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(b.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(b.matrixWorld),R.position.applyMatrix4(f),d++}else if(b.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(b.matrixWorld),R.direction.transformDirection(f),p++}}}return{setup:o,setupView:A,state:i}}function jd(n){let t=new zv(n),e=[],i=[],s=[];function r(u){l.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function A(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:A,setupLightsView:c,pushLight:a,pushShadow:o}}function Ov(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new jd(n),t.set(s,[o])):r>=a.length?(o=new jd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Vv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gv=`uniform sampler2D shadow_pass;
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
}`,kv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Hv=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Kd=new be,io=new k,mh=new k;function Qv(n,t,e){let i=new Rs,s=new le,r=new le,a=new He,o=new SA,A=new wA,c={},l=e.maxTextureSize,u={[Ls]:In,[In]:Ls,[Fi]:Fi},h=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Vv,fragmentShader:Gv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new Un;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ye(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=er;let f=this.type;this.render=function(S,m,E){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Wu&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=er);let B=n.getRenderTarget(),L=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(nr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let q=f!==this.type;q&&m.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(Y=>Y.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,Y=S.length;C<Y;C++){let j=S[C],Z=j.shadow;if(Z===void 0){jt("WebGLShadowMap:",j,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);let rt=Z.getFrameExtents();s.multiply(rt),r.copy(Z.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/rt.x),s.x=r.x*rt.x,Z.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/rt.y),s.y=r.y*rt.y,Z.mapSize.y=r.y));let J=n.state.buffers.depth.getReversed();if(Z.camera._reversedDepth=J,Z.map===null||q===!0){if(Z.map!==null&&(Z.map.depthTexture!==null&&(Z.map.depthTexture.dispose(),Z.map.depthTexture=null),Z.map.dispose()),this.type===Wr){if(j.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Z.map=new $n(s.x,s.y,{format:Ds,type:bi,minFilter:On,magFilter:On,generateMipmaps:!1}),Z.map.texture.name=j.name+".shadowMap",Z.map.depthTexture=new ls(s.x,s.y,li),Z.map.depthTexture.name=j.name+".shadowMapDepth",Z.map.depthTexture.format=As,Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=En,Z.map.depthTexture.magFilter=En}else j.isPointLight?(Z.map=new ro(s.x),Z.map.depthTexture=new Oa(s.x,Ei)):(Z.map=new $n(s.x,s.y),Z.map.depthTexture=new ls(s.x,s.y,Ei)),Z.map.depthTexture.name=j.name+".shadowMap",Z.map.depthTexture.format=As,this.type===er?(Z.map.depthTexture.compareFunction=J?ah:rh,Z.map.depthTexture.minFilter=On,Z.map.depthTexture.magFilter=On):(Z.map.depthTexture.compareFunction=null,Z.map.depthTexture.minFilter=En,Z.map.depthTexture.magFilter=En);Z.camera.updateProjectionMatrix()}Z.map.isWebGLCubeRenderTarget!==!0&&(Z.map.width!==s.x||Z.map.height!==s.y)&&Z.map.setSize(s.x,s.y);let it=Z.map.isWebGLCubeRenderTarget?6:Z.getViewportCount();j.isPointLight!==!0&&Z.updateMatrices(j,E);let at=(Z.camera.layers.mask&4294967294)!==0?Z.camera.layers:E.layers;for(let Ct=0;Ct<it;Ct++){let qt=Z.getCamera(Ct);if(j.isPointLight){let tt=Z.camera,wt=Z.matrix,Nt=j.distance||tt.far;Nt!==tt.far&&(tt.far=Nt,tt.updateProjectionMatrix()),io.setFromMatrixPosition(j.matrixWorld),tt.position.copy(io),mh.copy(tt.position),mh.add(kv[Ct]),tt.up.copy(Hv[Ct]),tt.lookAt(mh),tt.updateMatrixWorld(),wt.makeTranslation(-io.x,-io.y,-io.z),Kd.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),Z._frustum.setFromProjectionMatrix(Kd,tt.coordinateSystem,tt.reversedDepth)}if(Z.map.isWebGLCubeRenderTarget)n.setRenderTarget(Z.map,Ct),n.clear();else{Ct===0&&(n.setRenderTarget(Z.map),n.clear());let tt=Z.getViewport(Ct);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),O.viewport(a)}i=Z.getFrustum(Ct),b(m,E,qt,j,at,this.type)}Z.isPointLightShadow!==!0&&this.type===Wr&&y(Z,E),Z.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(B,L,D)};function y(S,m){let E=t.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new $n(s.x,s.y,{format:Ds,type:bi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(m,null,E,h,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(m,null,E,d,_,null)}function I(S,m,E,B){let L=null,D=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)L=D;else if(L=E.isPointLight===!0?A:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let O=L.uuid,q=m.uuid,C=c[O];C===void 0&&(C={},c[O]=C);let Y=C[q];Y===void 0&&(Y=L.clone(),C[q]=Y,m.addEventListener("dispose",R)),L=Y}if(L.visible=m.visible,L.wireframe=m.wireframe,B===Wr?L.side=m.shadowSide!==null?m.shadowSide:m.side:L.side=m.shadowSide!==null?m.shadowSide:u[m.side],L.alphaMap=m.alphaMap,L.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,L.map=m.map,L.clipShadows=m.clipShadows,L.clippingPlanes=m.clippingPlanes,L.clipIntersection=m.clipIntersection,L.displacementMap=m.displacementMap,L.displacementScale=m.displacementScale,L.displacementBias=m.displacementBias,L.wireframeLinewidth=m.wireframeLinewidth,L.linewidth=m.linewidth,E.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let O=n.properties.get(L);O.light=E}return L}function b(S,m,E,B,L,D){if(S.visible===!1)return;if(S.layers.test(L)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===Wr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let C=t.update(S),Y=S.material;if(Array.isArray(Y)){let j=C.groups;for(let Z=0,rt=j.length;Z<rt;Z++){let J=j[Z],it=Y[J.materialIndex];if(it&&it.visible){let at=I(S,it,B,D);S.onBeforeShadow(n,S,m,E,C,at,J),n.renderBufferDirect(E,null,C,at,S,J),S.onAfterShadow(n,S,m,E,C,at,J)}}}else if(Y.visible){let j=I(S,Y,B,D);S.onBeforeShadow(n,S,m,E,C,j,null),n.renderBufferDirect(E,null,C,j,S,null),S.onAfterShadow(n,S,m,E,C,j,null)}}let q=S.children;for(let C=0,Y=q.length;C<Y;C++)b(q[C],m,E,B,L,D)}function R(S){S.target.removeEventListener("dispose",R);for(let E in c){let B=c[E],L=S.target.uuid;L in B&&(B[L].dispose(),delete B[L])}}}function Zv(n,t){function e(){let N=!1,et=new He,X=null,xt=new He(0,0,0,0);return{setMask:function(lt){X!==lt&&!N&&(n.colorMask(lt,lt,lt,lt),X=lt)},setLocked:function(lt){N=lt},setClear:function(lt,ut,Ut,oe,ct){ct===!0&&(lt*=oe,ut*=oe,Ut*=oe),et.set(lt,ut,Ut,oe),xt.equals(et)===!1&&(n.clearColor(lt,ut,Ut,oe),xt.copy(et))},reset:function(){N=!1,X=null,xt.set(-1,0,0,0)}}}function i(){let N=!1,et=!1,X=null,xt=null,lt=null;return{setReversed:function(ut){if(et!==ut){let Ut=t.get("EXT_clip_control");ut?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),et=ut;let oe=lt;lt=null,this.setClear(oe)}},getReversed:function(){return et},setTest:function(ut){ut?Et(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(ut){X!==ut&&!N&&(n.depthMask(ut),X=ut)},setFunc:function(ut){if(et&&(ut=wd[ut]),xt!==ut){switch(ut){case AA:n.depthFunc(n.NEVER);break;case cA:n.depthFunc(n.ALWAYS);break;case lA:n.depthFunc(n.LESS);break;case Br:n.depthFunc(n.LEQUAL);break;case hA:n.depthFunc(n.EQUAL);break;case uA:n.depthFunc(n.GEQUAL);break;case dA:n.depthFunc(n.GREATER);break;case fA:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=ut}},setLocked:function(ut){N=ut},setClear:function(ut){lt!==ut&&(lt=ut,et&&(ut=1-ut),n.clearDepth(ut))},reset:function(){N=!1,X=null,xt=null,lt=null,et=!1}}}function s(){let N=!1,et=null,X=null,xt=null,lt=null,ut=null,Ut=null,oe=null,ct=null;return{setTest:function(Ot){N||(Ot?Et(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(Ot){et!==Ot&&!N&&(n.stencilMask(Ot),et=Ot)},setFunc:function(Ot,ae,bt){(X!==Ot||xt!==ae||lt!==bt)&&(n.stencilFunc(Ot,ae,bt),X=Ot,xt=ae,lt=bt)},setOp:function(Ot,ae,bt){(ut!==Ot||Ut!==ae||oe!==bt)&&(n.stencilOp(Ot,ae,bt),ut=Ot,Ut=ae,oe=bt)},setLocked:function(Ot){N=Ot},setClear:function(Ot){ct!==Ot&&(n.clearStencil(Ot),ct=Ot)},reset:function(){N=!1,et=null,X=null,xt=null,lt=null,ut=null,Ut=null,oe=null,ct=null}}}let r=new e,a=new i,o=new s,A={},c=new WeakMap,l={},u={},h={},d=new WeakMap,g=[],_=null,p=!1,f=null,y=null,I=null,b=null,R=null,S=null,m=null,E=new Rt(0,0,0),B=0,L=!1,D=null,O=null,q=null,C=null,Y=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,rt=0,J=n.getParameter(n.VERSION);J.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(J)[1]),Z=rt>=1):J.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),Z=rt>=2);let it=null,at={},Ct=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),tt=new He().fromArray(Ct),wt=new He().fromArray(qt);function Nt(N,et,X,xt){let lt=new Uint8Array(4),ut=n.createTexture();n.bindTexture(N,ut),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<X;Ut++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(et+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return ut}let kt={};kt[n.TEXTURE_2D]=Nt(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=Nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=Nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=Nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(n.DEPTH_TEST),a.setFunc(Br),vn(!1),Fe(Vl),Et(n.CULL_FACE),rn(nr);function Et(N){l[N]!==!0&&(n.enable(N),l[N]=!0)}function ne(N){l[N]!==!1&&(n.disable(N),l[N]=!1)}function Ze(N,et){return h[N]!==et?(n.bindFramebuffer(N,et),h[N]=et,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=et),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=et),!0):!1}function Qt(N,et){let X=g,xt=!1;if(N){X=d.get(et),X===void 0&&(X=[],d.set(et,X));let lt=N.textures;if(X.length!==lt.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ut=0,Ut=lt.length;ut<Ut;ut++)X[ut]=n.COLOR_ATTACHMENT0+ut;X.length=lt.length,xt=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,xt=!0);xt&&n.drawBuffers(X)}function me(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let _e={[ir]:n.FUNC_ADD,[Yu]:n.FUNC_SUBTRACT,[Ju]:n.FUNC_REVERSE_SUBTRACT};_e[Xu]=n.MIN,_e[ju]=n.MAX;let he={[Ku]:n.ZERO,[$u]:n.ONE,[td]:n.SRC_COLOR,[Ql]:n.SRC_ALPHA,[ad]:n.SRC_ALPHA_SATURATE,[sd]:n.DST_COLOR,[nd]:n.DST_ALPHA,[ed]:n.ONE_MINUS_SRC_COLOR,[Zl]:n.ONE_MINUS_SRC_ALPHA,[rd]:n.ONE_MINUS_DST_COLOR,[id]:n.ONE_MINUS_DST_ALPHA,[od]:n.CONSTANT_COLOR,[Ad]:n.ONE_MINUS_CONSTANT_COLOR,[cd]:n.CONSTANT_ALPHA,[ld]:n.ONE_MINUS_CONSTANT_ALPHA};function rn(N,et,X,xt,lt,ut,Ut,oe,ct,Ot){if(N===nr){p===!0&&(ne(n.BLEND),p=!1);return}if(p===!1&&(Et(n.BLEND),p=!0),N!==qu){if(N!==f||Ot!==L){if((y!==ir||R!==ir)&&(n.blendEquation(n.FUNC_ADD),y=ir,R=ir),Ot)switch(N){case qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gl:n.blendFunc(n.ONE,n.ONE);break;case kl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Hl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:te("WebGLState: Invalid blending: ",N);break}else switch(N){case qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case kl:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hl:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",N);break}I=null,b=null,S=null,m=null,E.set(0,0,0),B=0,f=N,L=Ot}return}lt=lt||et,ut=ut||X,Ut=Ut||xt,(et!==y||lt!==R)&&(n.blendEquationSeparate(_e[et],_e[lt]),y=et,R=lt),(X!==I||xt!==b||ut!==S||Ut!==m)&&(n.blendFuncSeparate(he[X],he[xt],he[ut],he[Ut]),I=X,b=xt,S=ut,m=Ut),(oe.equals(E)===!1||ct!==B)&&(n.blendColor(oe.r,oe.g,oe.b,ct),E.copy(oe),B=ct),f=N,L=!1}function We(N,et){N.side===Fi?ne(n.CULL_FACE):Et(n.CULL_FACE);let X=N.side===In;et&&(X=!X),vn(X),N.blending===qr&&N.transparent===!1?rn(nr):rn(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;o.setTest(xt),xt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),en(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Et(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function vn(N){D!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),D=N)}function Fe(N){N!==Qu?(Et(n.CULL_FACE),N!==O&&(N===Vl?n.cullFace(n.BACK):N===Zu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),O=N}function Hn(N){N!==q&&(Z&&n.lineWidth(N),q=N)}function en(N,et,X){N?(Et(n.POLYGON_OFFSET_FILL),(C!==et||Y!==X)&&(C=et,Y=X,a.getReversed()&&(et=-et,X=-X),n.polygonOffset(et,X))):ne(n.POLYGON_OFFSET_FILL)}function an(N){N?Et(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function nn(N){N===void 0&&(N=n.TEXTURE0+j-1),it!==N&&(n.activeTexture(N),it=N)}function ln(N,et,X){X===void 0&&(it===null?X=n.TEXTURE0+j-1:X=it);let xt=at[X];xt===void 0&&(xt={type:void 0,texture:void 0},at[X]=xt),(xt.type!==N||xt.texture!==et)&&(it!==X&&(n.activeTexture(X),it=X),n.bindTexture(N,et||kt[N]),xt.type=N,xt.texture=et)}function U(){let N=at[it];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Mn(){try{n.compressedTexImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function Ne(){try{n.compressedTexImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function Ie(){try{n.texSubImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function gt(){try{n.texSubImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function Ge(){try{n.compressedTexSubImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function $t(){try{n.texStorage2D(...arguments)}catch(N){te("WebGLState:",N)}}function w(){try{n.texStorage3D(...arguments)}catch(N){te("WebGLState:",N)}}function M(){try{n.texImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function G(){try{n.texImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function At(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function nt(N,et){u[N]!==et&&(n.pixelStorei(N,et),u[N]=et)}function ft(N){tt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),tt.copy(N))}function Mt(N){wt.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),wt.copy(N))}function K(N,et){let X=c.get(et);X===void 0&&(X=new WeakMap,c.set(et,X));let xt=X.get(N);xt===void 0&&(xt=n.getUniformBlockIndex(et,N.name),n.uniformBlockBinding(et,xt,xt),X.set(N,xt))}function $(N,et,X){let lt=c.get(et).get(N);A[lt]!==X&&(n.bindBufferBase(n.UNIFORM_BUFFER,lt,X),A[lt]=X)}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},u={},it=null,at={},h={},A={},d=new WeakMap,g=[],_=null,p=!1,f=null,y=null,I=null,b=null,R=null,S=null,m=null,E=new Rt(0,0,0),B=0,L=!1,D=null,O=null,q=null,C=null,Y=null,tt.set(0,0,n.canvas.width,n.canvas.height),wt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:ne,bindFramebuffer:Ze,drawBuffers:Qt,useProgram:me,setBlending:rn,setMaterial:We,setFlipSided:vn,setCullFace:Fe,setLineWidth:Hn,setPolygonOffset:en,setScissorTest:an,activeTexture:nn,bindTexture:ln,unbindTexture:U,compressedTexImage2D:Mn,compressedTexImage3D:Ne,texImage2D:M,texImage3D:G,pixelStorei:nt,getParameter:At,updateUBOMapping:K,uniformBlockBinding:$,texStorage2D:$t,texStorage3D:w,texSubImage2D:Ie,texSubImage3D:gt,compressedTexSubImage2D:Ge,compressedTexSubImage3D:Ht,scissor:ft,viewport:Mt,reset:pt}}function Wv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new le,l=new WeakMap,u=new Set,h,d=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,M){return p?new OffscreenCanvas(w,M):Ca("canvas")}function y(w,M,G){let At=1,nt=$t(w);if((nt.width>G||nt.height>G)&&(At=G/Math.max(nt.width,nt.height)),At<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ft=Math.floor(At*nt.width),Mt=Math.floor(At*nt.height);h===void 0&&(h=f(ft,Mt));let K=M?f(ft,Mt):h;return K.width=ft,K.height=Mt,K.getContext("2d").drawImage(w,0,0,ft,Mt),jt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ft+"x"+Mt+")."),K}else return"data"in w&&jt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),w;return w}function I(w){return w.generateMipmaps}function b(w){n.generateMipmap(w)}function R(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,M,G,At,nt,ft=!1){if(w!==null){if(n[w]!==void 0)return n[w];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Mt;At&&(Mt=t.get("EXT_texture_norm16"),Mt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8),G===n.UNSIGNED_SHORT&&Mt&&(K=Mt.R16_EXT),G===n.SHORT&&Mt&&(K=Mt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),M===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8),G===n.UNSIGNED_SHORT&&Mt&&(K=Mt.RG16_EXT),G===n.SHORT&&Mt&&(K=Mt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_SHORT&&Mt&&(K=Mt.RGB16_EXT),G===n.SHORT&&Mt&&(K=Mt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){let $=ft?Ra:pe.getTransfer(nt);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=$===Ee?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&Mt&&(K=Mt.RGBA16_EXT),G===n.SHORT&&Mt&&(K=Mt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function m(w,M){let G;return w?M===null||M===Ei||M===rr?G=n.DEPTH24_STENCIL8:M===li?G=n.DEPTH32F_STENCIL8:M===Jr&&(G=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ei||M===rr?G=n.DEPTH_COMPONENT24:M===li?G=n.DEPTH_COMPONENT32F:M===Jr&&(G=n.DEPTH_COMPONENT16),G}function E(w,M){return I(w)===!0||w.isFramebufferTexture&&w.minFilter!==En&&w.minFilter!==On?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function B(w){let M=new WeakRef(w);i.get(w).__ref=M,g.add(M),_.register(w,M,M)}function L(w){let M=i.get(w).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function D(w){q(w.target)}function O(w){C(w.target)}function q(w){w.removeEventListener("dispose",D),L(w),j(w),w.isVideoTexture&&l.delete(w),w.isHTMLTexture&&u.delete(w)}function C(w){w.removeEventListener("dispose",O),L(w),rt(w)}function Y(){for(let w of g){let M=w.deref();M!==void 0&&(M.isRenderTarget===!0?C(M):q(M))}g.clear(),u.clear()}function j(w){let M=i.get(w);if(M.__webglInit===void 0)return;let G=w.source,At=d.get(G);if(At){let nt=At[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&Z(w),Object.keys(At).length===0&&d.delete(G)}i.remove(w)}function Z(w){let M=i.get(w);n.deleteTexture(M.__webglTexture);let G=w.source,At=d.get(G);delete At[M.__cacheKey],a.memory.textures--}function rt(w){let M=i.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&q(G),w.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(M.__webglFramebuffer[nt]))for(let ft=0;ft<M.__webglFramebuffer[nt].length;ft++)n.deleteFramebuffer(M.__webglFramebuffer[nt][ft]);else n.deleteFramebuffer(M.__webglFramebuffer[nt]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[nt])}else{if(Array.isArray(M.__webglFramebuffer))for(let nt=0;nt<M.__webglFramebuffer.length;nt++)n.deleteFramebuffer(M.__webglFramebuffer[nt]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let nt=0;nt<M.__webglColorRenderbuffer.length;nt++)M.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[nt]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let At=w.textures;for(let nt=0,ft=At.length;nt<ft;nt++){let Mt=i.get(At[nt]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),a.memory.textures--),i.remove(At[nt])}i.remove(w)}let J=0;function it(){J=0}function at(){return J}function Ct(w){J=w}function qt(){let w=J;return w>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,w}function tt(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function wt(w,M){let G=i.get(w);if(w.isVideoTexture&&Ge(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let At=w.image;if(At===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{We(G,w,M);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function Nt(w,M){let G=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){We(G,w,M);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function kt(w,M){let G=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){We(G,w,M);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function Et(w,M){let G=i.get(w);if(w.version>0&&G.__version!==w.version){vn(G,w,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let ne={[pA]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[mA]:n.MIRRORED_REPEAT},Ze={[En]:n.NEAREST,[dd]:n.NEAREST_MIPMAP_NEAREST,[Ja]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[kA]:n.LINEAR_MIPMAP_NEAREST,[hs]:n.LINEAR_MIPMAP_LINEAR},Qt={[gd]:n.NEVER,[oh]:n.ALWAYS,[xd]:n.LESS,[rh]:n.LEQUAL,[vd]:n.EQUAL,[ah]:n.GEQUAL,[Md]:n.GREATER,[yd]:n.NOTEQUAL};function me(w,M){if(M.type===li&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===On||M.magFilter===kA||M.magFilter===Ja||M.magFilter===hs||M.minFilter===On||M.minFilter===kA||M.minFilter===Ja||M.minFilter===hs)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,ne[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ne[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ne[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Ze[M.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Ze[M.minFilter]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Qt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===En||M.minFilter!==Ja&&M.minFilter!==hs||M.type===li&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function _e(w,M){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",D),B(M));let At=M.source,nt=d.get(At);nt===void 0&&(nt={},d.set(At,nt));let ft=tt(M);if(ft!==w.__cacheKey){nt[ft]===void 0&&(nt[ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[ft].usedTimes++;let Mt=nt[w.__cacheKey];Mt!==void 0&&(nt[w.__cacheKey].usedTimes--,Mt.usedTimes===0&&Z(M)),w.__cacheKey=ft,w.__webglTexture=nt[ft].texture}return G}function he(w,M,G){return Math.floor(Math.floor(w/G)/M)}function rn(w,M,G,At){let ft=w.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,At,M.data);else{ft.sort((N,et)=>N.start-et.start);let Mt=0;for(let N=1;N<ft.length;N++){let et=ft[Mt],X=ft[N],xt=et.start+et.count,lt=he(X.start,M.width,4),ut=he(et.start,M.width,4);X.start<=xt+1&&lt===ut&&he(X.start+X.count-1,M.width,4)===lt?et.count=Math.max(et.count,X.start+X.count-et.start):(++Mt,ft[Mt]=X)}ft.length=Mt+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let N=0,et=ft.length;N<et;N++){let X=ft[N],xt=Math.floor(X.start/4),lt=Math.ceil(X.count/4),ut=xt%M.width,Ut=Math.floor(xt/M.width),oe=lt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,ut,Ut,oe,ct,G,At,M.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function We(w,M,G){let At=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(At=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(At=n.TEXTURE_3D);let nt=_e(w,M),ft=M.source;e.bindTexture(At,w.__webglTexture,n.TEXTURE0+G);let Mt=i.get(ft);if(ft.version!==Mt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ct=pe.getPrimaries(pe.workingColorSpace),Ot=M.colorSpace===ds?null:pe.getPrimaries(M.colorSpace),ae=M.colorSpace===ds||ct===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let $=y(M.image,!1,s.maxTextureSize);$=Ht(M,$);let pt=r.convert(M.format,M.colorSpace),N=r.convert(M.type),et=S(M.internalFormat,pt,N,M.normalized,M.colorSpace,M.isVideoTexture);me(At,M);let X,xt=M.mipmaps,lt=M.isVideoTexture!==!0,ut=Mt.__version===void 0||nt===!0,Ut=ft.dataReady,oe=E(M,$);if(M.isDepthTexture)et=m(M.format===us,M.type),ut&&(lt?e.texStorage2D(n.TEXTURE_2D,1,et,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,et,$.width,$.height,0,pt,N,null));else if(M.isDataTexture)if(xt.length>0){lt&&ut&&e.texStorage2D(n.TEXTURE_2D,oe,et,xt[0].width,xt[0].height);for(let ct=0,Ot=xt.length;ct<Ot;ct++)X=xt[ct],lt?Ut&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,X.width,X.height,pt,N,X.data):e.texImage2D(n.TEXTURE_2D,ct,et,X.width,X.height,0,pt,N,X.data);M.generateMipmaps=!1}else lt?(ut&&e.texStorage2D(n.TEXTURE_2D,oe,et,$.width,$.height),Ut&&rn(M,$,pt,N)):e.texImage2D(n.TEXTURE_2D,0,et,$.width,$.height,0,pt,N,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){lt&&ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,oe,et,xt[0].width,xt[0].height,$.depth);for(let ct=0,Ot=xt.length;ct<Ot;ct++)if(X=xt[ct],M.format!==Si)if(pt!==null)if(lt){if(Ut)if(M.layerUpdates.size>0){let ae=fh(X.width,X.height,M.format,M.type);for(let bt of M.layerUpdates){let ve=X.data.subarray(bt*ae/X.data.BYTES_PER_ELEMENT,(bt+1)*ae/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,bt,X.width,X.height,1,pt,ve)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,X.width,X.height,$.depth,pt,X.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,et,X.width,X.height,$.depth,0,X.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,X.width,X.height,$.depth,pt,N,X.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,et,X.width,X.height,$.depth,0,pt,N,X.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{lt&&ut&&e.texStorage2D(n.TEXTURE_2D,oe,et,xt[0].width,xt[0].height);for(let ct=0,Ot=xt.length;ct<Ot;ct++)X=xt[ct],M.format!==Si?pt!==null?lt?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,X.width,X.height,pt,X.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,et,X.width,X.height,0,X.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Ut&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,X.width,X.height,pt,N,X.data):e.texImage2D(n.TEXTURE_2D,ct,et,X.width,X.height,0,pt,N,X.data)}else if(M.isDataArrayTexture)if(lt){if(ut&&e.texStorage3D(n.TEXTURE_2D_ARRAY,oe,et,$.width,$.height,$.depth),Ut)if(M.layerUpdates.size>0){let ct=fh($.width,$.height,M.format,M.type);for(let Ot of M.layerUpdates){let ae=$.data.subarray(Ot*ct/$.data.BYTES_PER_ELEMENT,(Ot+1)*ct/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ot,$.width,$.height,1,pt,N,ae)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,pt,N,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,$.width,$.height,$.depth,0,pt,N,$.data);else if(M.isData3DTexture)lt?(ut&&e.texStorage3D(n.TEXTURE_3D,oe,et,$.width,$.height,$.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,pt,N,$.data)):e.texImage3D(n.TEXTURE_3D,0,et,$.width,$.height,$.depth,0,pt,N,$.data);else if(M.isFramebufferTexture){if(ut)if(lt)e.texStorage2D(n.TEXTURE_2D,oe,et,$.width,$.height);else{let ct=$.width,Ot=$.height;for(let ae=0;ae<oe;ae++)e.texImage2D(n.TEXTURE_2D,ae,et,ct,Ot,0,pt,N,null),ct>>=1,Ot>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ct=n.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),$.parentNode!==ct){ct.appendChild($),u.add(M),ct.onpaint=Ot=>{let ae=Ot.changedElements;for(let bt of u)ae.includes(bt.image)&&(bt.needsUpdate=!0)},ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,$);else{let ae=n.RGBA,bt=n.RGBA,ve=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ae,bt,ve,$)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xt.length>0){if(lt&&ut){let ct=$t(xt[0]);e.texStorage2D(n.TEXTURE_2D,oe,et,ct.width,ct.height)}for(let ct=0,Ot=xt.length;ct<Ot;ct++)X=xt[ct],lt?Ut&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,pt,N,X):e.texImage2D(n.TEXTURE_2D,ct,et,pt,N,X);M.generateMipmaps=!1}else if(lt){if(ut){let ct=$t($);e.texStorage2D(n.TEXTURE_2D,oe,et,ct.width,ct.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,N,$)}else e.texImage2D(n.TEXTURE_2D,0,et,pt,N,$);I(M)&&M.mipmapsAutoUpdate===!0&&b(At),Mt.__version=ft.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function vn(w,M,G){if(M.image.length!==6)return;let At=_e(w,M),nt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+G);let ft=i.get(nt);if(nt.version!==ft.__version||At===!0){e.activeTexture(n.TEXTURE0+G);let Mt=pe.getPrimaries(pe.workingColorSpace),K=M.colorSpace===ds?null:pe.getPrimaries(M.colorSpace),$=M.colorSpace===ds||Mt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let pt=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,et=[];for(let bt=0;bt<6;bt++)!pt&&!N?et[bt]=y(M.image[bt],!0,s.maxCubemapSize):et[bt]=N?M.image[bt].image:M.image[bt],et[bt]=Ht(M,et[bt]);let X=et[0],xt=r.convert(M.format,M.colorSpace),lt=r.convert(M.type),ut=S(M.internalFormat,xt,lt,M.normalized,M.colorSpace),Ut=M.isVideoTexture!==!0,oe=ft.__version===void 0||At===!0,ct=nt.dataReady,Ot=E(M,X);me(n.TEXTURE_CUBE_MAP,M);let ae;if(M.isDepthTexture){if(ut=m(M.format===us,M.type),oe)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ut,X.width,X.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ut,X.width,X.height,0,xt,lt,null)}else if(pt){Ut&&oe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,ut,X.width,X.height);for(let bt=0;bt<6;bt++){ae=et[bt].mipmaps;for(let ve=0;ve<ae.length;ve++){let Re=ae[ve];M.format!==Si?xt!==null?Ut?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,0,0,Re.width,Re.height,xt,Re.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,ut,Re.width,Re.height,0,Re.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,0,0,Re.width,Re.height,xt,lt,Re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,ut,Re.width,Re.height,0,xt,lt,Re.data)}}}else{if(ae=M.mipmaps,Ut&&oe){ae.length>0&&Ot++;let bt=$t(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,ut,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(N){Ut?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,et[bt].width,et[bt].height,xt,lt,et[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ut,et[bt].width,et[bt].height,0,xt,lt,et[bt].data);for(let ve=0;ve<ae.length;ve++){let Rn=ae[ve].image[bt].image;Ut?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,0,0,Rn.width,Rn.height,xt,lt,Rn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,ut,Rn.width,Rn.height,0,xt,lt,Rn.data)}}else{Ut?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,xt,lt,et[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ut,xt,lt,et[bt]);for(let ve=0;ve<ae.length;ve++){let Re=ae[ve];Ut?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,0,0,xt,lt,Re.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,ut,xt,lt,Re.image[bt])}}}I(M)&&M.mipmapsAutoUpdate===!0&&b(n.TEXTURE_CUBE_MAP),ft.__version=nt.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Fe(w,M,G,At,nt,ft){let Mt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),$=S(G.internalFormat,Mt,K,G.normalized,G.colorSpace),pt=i.get(M),N=i.get(G);if(N.__renderTarget=M,!pt.__hasExternalTextures){let et=Math.max(1,M.width>>ft),X=Math.max(1,M.height>>ft);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,ft,$,et,X,M.depth,0,Mt,K,null):e.texImage2D(nt,ft,$,et,X,0,Mt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),gt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,nt,N.__webglTexture,0,Ie(M)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,At,nt,N.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Hn(w,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){let At=M.depthTexture,nt=At&&At.isDepthTexture?At.type:null,ft=m(M.stencilBuffer,nt),Mt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(M),ft,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(M),ft,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ft,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,w)}else{let At=M.textures;for(let nt=0;nt<At.length;nt++){let ft=At[nt],Mt=r.convert(ft.format,ft.colorSpace),K=r.convert(ft.type),$=S(ft.internalFormat,Mt,K,ft.normalized,ft.colorSpace);gt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(M),$,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(M),$,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function en(w,M,G){let At=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(M.depthTexture);nt.__renderTarget=M;let ft=At?M.depthTexture.image[0]:M.depthTexture.image;(!nt.__webglTexture||ft.width!==M.width||ft.height!==M.height)&&(ft.width=M.width,ft.height=M.height,M.depthTexture.needsUpdate=!0),At?Et(M.depthTexture,0):wt(M.depthTexture,0);let Mt=nt.__webglTexture,K=Ie(M),$=At?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,pt=M.depthTexture.format===us?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===As)gt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,$,Mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pt,$,Mt,0);else if(M.depthTexture.format===us)gt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,$,Mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pt,$,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(w){let M=i.get(w),G=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let At=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),At){let nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,At.removeEventListener("dispose",nt)};At.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=At}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let At=0;At<6;At++)en(M.__webglFramebuffer[At],w,At);else w.texture.mipmaps.length>0?en(M.__webglFramebuffer[0],w,0):en(M.__webglFramebuffer,w,0);else if(G){M.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[At]),M.__webglDepthbuffer[At]===void 0)M.__webglDepthbuffer[At]=n.createRenderbuffer(),Hn(M.__webglDepthbuffer[At],w,!1);else{let nt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=M.__webglDepthbuffer[At];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ft)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Hn(M.__webglDepthbuffer,w,!1);else{let nt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function nn(w,M,G){let At=i.get(w);M!==void 0&&Fe(At.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&an(w)}function ln(w){let M=w.texture,G=i.get(w),At=i.get(M);w.addEventListener("dispose",O),B(w);let nt=w.textures,ft=w.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture()),At.__version=M.version,a.memory.textures++),ft){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let $=0;$<M.mipmaps.length;$++)G.__webglFramebuffer[K][$]=n.createFramebuffer()}else G.__webglFramebuffer[K]=n.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)G.__webglFramebuffer[K]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let K=0,$=nt.length;K<$;K++){let pt=i.get(nt[K]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&gt(w)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<nt.length;K++){let $=nt[K];G.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let pt=r.convert($.format,$.colorSpace),N=r.convert($.type),et=S($.internalFormat,pt,N,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),X=Ie(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,et,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,G.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Hn(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,At.__webglTexture),me(n.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)Fe(G.__webglFramebuffer[K][$],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else Fe(G.__webglFramebuffer[K],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);I(M)?b(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let K=0,$=nt.length;K<$;K++){let pt=nt[K],N=i.get(pt),et=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(et=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,N.__webglTexture),me(et,pt),Fe(G.__webglFramebuffer,w,pt,n.COLOR_ATTACHMENT0+K,et,0),I(pt)&&b(et)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,At.__webglTexture),me(K,M),M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)Fe(G.__webglFramebuffer[$],w,M,n.COLOR_ATTACHMENT0,K,$);else Fe(G.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,K,0);I(M)?b(K):M.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&an(w)}function U(w){let M=w.textures;for(let G=0,At=M.length;G<At;G++){let nt=M[G];if(I(nt)&&nt.mipmapsAutoUpdate===!0){let ft=R(w),Mt=i.get(nt).__webglTexture;e.bindTexture(ft,Mt),b(ft),e.unbindTexture()}}}let Mn=[];function Ne(w){if(w.samples>0){if(gt(w)===!1){let M=w.textures,G=w.width,At=w.height,nt=n.COLOR_BUFFER_BIT,ft=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(w),K=M.length>1;if(K)for(let pt=0;pt<M.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pt=0;pt<M.length;pt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);let N=i.get(M[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,G,At,0,0,G,At,nt,n.NEAREST),A===!0&&(Mn.length=0,Mn.push(n.COLOR_ATTACHMENT0+pt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Mn.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let pt=0;pt<M.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);let N=i.get(M[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&A){let M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ie(w){return Math.min(s.maxSamples,w.samples)}function gt(w){let M=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Ge(w){let M=a.render.frame;l.get(w)!==M&&(l.set(w,M),w.update())}function Ht(w,M){let G=w.colorSpace,At=w.format,nt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==Ta&&G!==ds&&(pe.getTransfer(G)===Ee?(At!==Si||nt!==Zn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",G)),M}function $t(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=it,this.getTextureUnits=at,this.setTextureUnits=Ct,this.setTexture2D=wt,this.setTexture2DArray=Nt,this.setTexture3D=kt,this.setTextureCube=Et,this.rebindTextures=nn,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=Fe,this.useMultisampledRTT=gt,this.dispose=Y}function qv(n,t){function e(i,s=ds){let r,a=pe.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===QA)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ZA)return n.UNSIGNED_SHORT_5_5_5_1;if(i===eh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===nh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$l)return n.BYTE;if(i===th)return n.SHORT;if(i===Jr)return n.UNSIGNED_SHORT;if(i===HA)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===ih)return n.ALPHA;if(i===sh)return n.RGB;if(i===Si)return n.RGBA;if(i===As)return n.DEPTH_COMPONENT;if(i===us)return n.DEPTH_STENCIL;if(i===WA)return n.RED;if(i===qA)return n.RED_INTEGER;if(i===Ds)return n.RG;if(i===YA)return n.RG_INTEGER;if(i===JA)return n.RGBA_INTEGER;if(i===Xa||i===ja||i===Ka||i===$a)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===$a)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===XA||i===jA||i===KA||i===$A)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===XA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===jA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===KA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===$A)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===tc||i===ec||i===nc||i===ic||i===sc||i===to||i===rc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===tc||i===ec)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===nc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ic)return r.COMPRESSED_R11_EAC;if(i===sc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===to)return r.COMPRESSED_RG11_EAC;if(i===rc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ac||i===oc||i===Ac||i===cc||i===lc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc||i===xc||i===vc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===oc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===cc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===lc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===hc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===uc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===dc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===fc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===pc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===mc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===gc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===xc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===vc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Mc||i===yc||i===_c)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Mc)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===_c)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ec||i===bc||i===eo||i===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ec)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===eo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jv=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Va(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ui({vertexShader:Yv,fragmentShader:Jv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ye(new ti(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends Ni{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",A=1,c=null,l=null,u=null,h=null,d=null,g=null,_=typeof XRWebGLBinding<"u",p=new Eh,f={},y=e.getContextAttributes(),I=null,b=null,R=[],S=[],m=new le,E=null,B=null,L=new Dn;L.viewport=new He;let D=new Dn;D.viewport=new He;let O=[L,D],q=new zA,C=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let wt=R[tt];return wt===void 0&&(wt=new Vr,R[tt]=wt),wt.getTargetRaySpace()},this.getControllerGrip=function(tt){let wt=R[tt];return wt===void 0&&(wt=new Vr,R[tt]=wt),wt.getGripSpace()},this.getHand=function(tt){let wt=R[tt];return wt===void 0&&(wt=new Vr,R[tt]=wt),wt.getHandSpace()};function j(tt){let wt=S.indexOf(tt.inputSource);if(wt===-1)return;let Nt=R[wt];Nt!==void 0&&(Nt.update(tt.inputSource,tt.frame,c||a),Nt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Z(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",rt);for(let tt=0;tt<R.length;tt++){let wt=S[tt];wt!==null&&(S[tt]=null,R[tt].disconnect(wt))}C=null,Y=null,p.reset();for(let tt in f)delete f[tt];if(t.setRenderTarget(I),d=null,h=null,u=null,s=null,b=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(m.width,m.height,!1),B!==null){let tt=B.camera;tt.fov=B.fov,tt.zoom=B.zoom,tt.updateProjectionMatrix(),B=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Nt=null,kt=null,Et=null;y.depth&&(Et=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Nt=y.stencil?us:As,kt=y.stencil?rr:Ei);let ne={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(ne),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),b=new $n(h.textureWidth,h.textureHeight,{format:Si,type:Zn,depthTexture:new ls(h.textureWidth,h.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Nt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Nt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),b=new $n(d.framebufferWidth,d.framebufferHeight,{format:Si,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(A),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(tt){for(let wt=0;wt<tt.removed.length;wt++){let Nt=tt.removed[wt],kt=S.indexOf(Nt);kt>=0&&(S[kt]=null,R[kt].disconnect(Nt))}for(let wt=0;wt<tt.added.length;wt++){let Nt=tt.added[wt],kt=S.indexOf(Nt);if(kt===-1){for(let ne=0;ne<R.length;ne++)if(ne>=S.length){S.push(Nt),kt=ne;break}else if(S[ne]===null){S[ne]=Nt,kt=ne;break}if(kt===-1)break}let Et=R[kt];Et&&Et.connect(Nt)}}function J(tt,wt){wt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(wt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let wt=tt.near,Nt=tt.far;p.texture!==null&&(p.depthNear>0&&(wt=p.depthNear),p.depthFar>0&&(Nt=p.depthFar)),q.near=D.near=L.near=wt,q.far=D.far=L.far=Nt,(C!==q.near||Y!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),C=q.near,Y=q.far),q.layers.mask=tt.layers.mask|6,L.layers.mask=q.layers.mask&-5,D.layers.mask=q.layers.mask&-3;let kt=tt.parent,Et=q.cameras;J(q,kt);for(let ne=0;ne<Et.length;ne++)J(Et[ne],kt);q.projectionMatrix.copy(L.projectionMatrix),q.projectionMatrixInverse.copy(L.projectionMatrixInverse),B===null&&tt.isPerspectiveCamera&&(B={camera:tt,fov:tt.fov,zoom:tt.zoom}),it(tt,q,kt)};function it(tt,wt,Nt){Nt===null?tt.matrix.copy(wt.matrixWorld):(tt.matrix.copy(Nt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(wt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(wt.projectionMatrix),tt.projectionMatrixInverse.copy(wt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=xA*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(h===null&&d===null))return A},this.setFoveation=function(tt){A=tt,h!==null&&(h.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(q)},this.getCameraTexture=function(tt){return f[tt]};let at=null;function Ct(tt,wt){if(l=wt.getViewerPose(c||a),g=wt,l!==null){let Nt=l.views;d!==null&&(t.setRenderTargetFramebuffer(b,d.framebuffer),t.setRenderTarget(b));let kt=!1;Nt.length!==q.cameras.length&&(q.cameras.length=0,kt=!0);for(let Qt=0;Qt<Nt.length;Qt++){let me=Nt[Qt],_e=null;if(d!==null)_e=d.getViewport(me);else{let rn=u.getViewSubImage(h,me);_e=rn.viewport,Qt===0&&(t.setRenderTargetTextures(b,rn.colorTexture,rn.depthStencilTexture),t.setRenderTarget(b))}let he=O[Qt];he===void 0&&(he=new Dn,he.layers.enable(Qt),he.viewport=new He,O[Qt]=he),he.matrix.fromArray(me.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(me.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(_e.x,_e.y,_e.width,_e.height),Qt===0&&(q.matrix.copy(he.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),kt===!0&&q.cameras.push(he)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Qt=u.getDepthInformation(Nt[0]);Qt&&Qt.isValid&&Qt.texture&&p.init(Qt,s.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Qt=0;Qt<Nt.length;Qt++){let me=Nt[Qt].camera;if(me){let _e=f[me];_e||(_e=new Va,f[me]=_e);let he=u.getCameraImage(me);_e.sourceTexture=he}}}}for(let Nt=0;Nt<R.length;Nt++){let kt=S[Nt],Et=R[Nt];kt!==null&&Et!==void 0&&Et.update(kt,wt,c||a)}at&&at(tt,wt),wt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:wt}),g=null}let qt=new $d;qt.setAnimationLoop(Ct),this.setAnimationLoop=function(tt){at=tt},this.dispose=function(){}}},Xv=new be,lf=new ie;lf.set(-1,0,0,0,1,0,0,0,1);function jv(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,hh(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,I,b){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),l(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),h(p,f),f.isMeshPhysicalMaterial&&d(p,f,b)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),_(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?A(p,f,y,I):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===In&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===In&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=t.get(f),I=y.envMap,b=y.envMapRotation;I&&(p.envMap.value=I,p.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(b)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(lf),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function A(p,f,y,I){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=I*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,y){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===In&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){let y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Kv(n,t,e,i){let s={},r={};function a(y,I){let b=I.program;i.uniformBlockBinding(y,b,s[y.id])}function o(y,I){let b=s[y.id];b===void 0&&(g(y),b=A(y),s[y.id]=b,y.addEventListener("dispose",p));let R=I.program;i.updateUBOMapping(y,R);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function A(y){let I=n.createBuffer(),b=y.__size,R=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,b,R),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function c(y){let I=s[y.id],b=y.uniforms,R=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let S=0,m=b.length;S<m;S++){let E=b[S];if(Array.isArray(E))for(let B=0,L=E.length;B<L;B++)l(E[B],S,B,R);else l(E,S,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(y,I,b,R){if(h(y,I,b,R)===!0){let S=y.__offset,m=y.value;if(Array.isArray(m)){let E=0;for(let B=0;B<m.length;B++){let L=m[B],D=_(L,!0);u(L,y.__data,E),E+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function u(y,I,b){typeof y=="number"||typeof y=="boolean"?I[b]=y:y.isMatrix3?(I[b]=y.elements[0],I[b+1]=y.elements[1],I[b+2]=y.elements[2],I[b+3]=0,I[b+4]=y.elements[3],I[b+5]=y.elements[4],I[b+6]=y.elements[5],I[b+7]=0,I[b+8]=y.elements[6],I[b+9]=y.elements[7],I[b+10]=y.elements[8],I[b+11]=0):ArrayBuffer.isView(y)?I.set(y.subarray(0,I.length-b),b):y.toArray(I,b)}function h(y,I,b,R){let S=y.value,m=I+"_"+b;if(Array.isArray(S)){R[m]===void 0&&(R[m]=[]);let E=R[m],B=!1;for(let L=0;L<S.length;L++)d(S[L],E,L)===!0&&(B=!0);return B}return d(S,R,m)}function d(y,I,b){if(I[b]===void 0)return typeof y=="number"||typeof y=="boolean"?I[b]=y:ArrayBuffer.isView(y)?I[b]=y.slice():I[b]=y.clone(),!0;{let R=I[b];if(typeof y=="number"||typeof y=="boolean"){if(R!==y)return I[b]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(R.equals(y)===!1)return R.copy(y),!0}}return!1}function g(y){let I=y.uniforms,b=0,R=16;for(let m=0,E=I.length;m<E;m++){let B=Array.isArray(I[m])?I[m]:[I[m]];for(let L=0,D=B.length;L<D;L++){let O=B[L],q=Array.isArray(O.value)?O.value:[O.value],C=Array.isArray(I[m])||Array.isArray(O.value),Y=b;for(let Z=0,rt=q.length;Z<rt;Z++){let J=q[Z],it=_(J,C),at=b%R,Ct=at%it.boundary,qt=at+Ct;b+=Ct,qt!==0&&R-qt<it.storage&&(b+=R-qt),Z===0&&(Y=b),b+=it.storage}let j=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new j((b-Y)/Float32Array.BYTES_PER_ELEMENT),O.__offset=Y}}let S=b%R;return S>0&&(b+=R-S),y.__size=b,y.__cache={},this}function _(y,I){let b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=16,b.storage=48):y.isMatrix4?(b.boundary=16,b.storage=64):y.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(b.boundary=16,b.storage=y.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",y),I===!0&&(b.boundary=16,b.storage=Math.ceil(b.storage/16)*16),b}function p(y){let I=y.target;I.removeEventListener("dispose",p),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var $v=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function tM(){return Oi===null&&(Oi=new Ua($v,16,16,Ds,bi),Oi.name="DFG_LUT",Oi.minFilter=On,Oi.magFilter=On,Oi.wrapS=Pi,Oi.wrapT=Pi,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Pc=class{constructor(t={}){let{canvas:e=Ed(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Zn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=d,p=new Set([JA,YA,qA]),f=new Set([Zn,Ei,Jr,rr,QA,ZA]),y=new Uint32Array(4),I=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},R=null,S=null,m=[],E=[],B=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,D=!1,O=null,q=null,C=null,Y=null;this._outputColorSpace=jn;let j=0,Z=0,rt=null,J=-1,it=null,at=new He,Ct=new He,qt=null,tt=new Rt(0),wt=0,Nt=e.width,kt=e.height,Et=1,ne=null,Ze=null,Qt=new He(0,0,Nt,kt),me=new He(0,0,Nt,kt),_e=!1,he=new Rs,rn=new _A,We=!1,vn=!1,Fe=new be,Hn=new k,en=new He,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},nn=!1;function ln(){return rt===null?Et:1}let U=i;function Mn(x,P){return e.getContext(x,P)}let Ne,Ie,gt,Ge,Ht,$t,w,M,G,At,nt,ft,Mt,K,$,pt,N,et,X,xt,lt,ut,Ut;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",bt,!1),U===null){let P="webgl2";if(U=Mn(P,x),U===null)throw Mn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(x){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),te("WebGLRenderer: "+x.message),x}function oe(){Ne=new hx(U),Ne.init(),lt=new qv(U,Ne),Ie=new tx(U,Ne,t,lt),gt=new Zv(U,Ne),Ie.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),q=U.createFramebuffer(),C=U.createFramebuffer(),Y=U.createFramebuffer(),Ge=new fx(U),Ht=new Pv,$t=new Wv(U,Ne,gt,Ht,Ie,lt,Ge),w=new lx(L),M=new mm(U),ut=new Kg(U,M),G=new ux(U,M,Ge,ut),At=new mx(U,G,M,ut,Ge),et=new px(U,Ie,$t),$=new ex(Ht),nt=new Cv(L,w,Ne,Ie,ut,$),ft=new jv(L,Ht),Mt=new Lv,K=new Ov(Ne),N=new jg(L,w,gt,At,g,A),pt=new Qv(L,At,Ie),Ut=new Kv(U,Ge,Ie,gt),X=new $g(U,Ne,Ge),xt=new dx(U,Ne,Ge),Ge.programs=nt.programs,L.capabilities=Ie,L.extensions=Ne,L.properties=Ht,L.renderLists=Mt,L.shadowMap=pt,L.state=gt,L.info=Ge}_!==Zn&&(B=new xx(_,e.width,e.height,o,s,r));let ct=new bh(L,U);this.xr=ct,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let x=Ne.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Ne.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(x){x!==void 0&&(Et=x,this.setSize(Nt,kt,!1))},this.getSize=function(x){return x.set(Nt,kt)},this.setSize=function(x,P,V=!0){if(ct.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Nt=x,kt=P,e.width=Math.floor(x*Et),e.height=Math.floor(P*Et),V===!0&&(e.style.width=x+"px",e.style.height=P+"px"),B!==null&&B.setSize(e.width,e.height),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(Nt*Et,kt*Et).floor()},this.setDrawingBufferSize=function(x,P,V){Nt=x,kt=P,Et=V,e.width=Math.floor(x*V),e.height=Math.floor(P*V),this.setViewport(0,0,x,P)},this.setEffects=function(x){if(_===Zn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let P=0;P<x.length;P++)if(x[P].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(at)},this.getViewport=function(x){return x.copy(Qt)},this.setViewport=function(x,P,V,F){x.isVector4?Qt.set(x.x,x.y,x.z,x.w):Qt.set(x,P,V,F),gt.viewport(at.copy(Qt).multiplyScalar(ln()).round())},this.getScissor=function(x){return x.copy(me)},this.setScissor=function(x,P,V,F){x.isVector4?me.set(x.x,x.y,x.z,x.w):me.set(x,P,V,F),gt.scissor(Ct.copy(me).multiplyScalar(ln()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(x){gt.setScissorTest(_e=x)},this.setOpaqueSort=function(x){ne=x},this.setTransparentSort=function(x){Ze=x},this.getClearColor=function(x){return x.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(x=!0,P=!0,V=!0){let F=0;if(x){let z=!1;if(rt!==null){let dt=rt.texture.format;z=p.has(dt)}if(z){let dt=rt.texture.type,Tt=f.has(dt),mt=N.getClearColor(),yt=N.getClearAlpha(),Lt=mt.r,Jt=mt.g,se=mt.b;Tt?(y[0]=Lt,y[1]=Jt,y[2]=se,y[3]=yt,U.clearBufferuiv(U.COLOR,0,y)):(I[0]=Lt,I[1]=Jt,I[2]=se,I[3]=yt,U.clearBufferiv(U.COLOR,0,I))}else F|=U.COLOR_BUFFER_BIT}P&&(F|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(F|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&U.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),O=x},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),N.dispose(),Mt.dispose(),K.dispose(),$t.dispose(),Ht.dispose(),w.dispose(),At.dispose(),G.dispose(),ut.dispose(),Ut.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",pa),ct.removeEventListener("sessionend",ma),Ri.stop()};function Ot(x){x.preventDefault(),ch("WebGLRenderer: Context Lost."),D=!0}function ae(){ch("WebGLRenderer: Context Restored."),D=!1;let x=Ge.autoReset,P=pt.enabled,V=pt.autoUpdate,F=pt.needsUpdate,z=pt.type;oe(),Ge.autoReset=x,pt.enabled=P,pt.autoUpdate=V,pt.needsUpdate=F,pt.type=z}function bt(x){te("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function ve(x){let P=x.target;P.removeEventListener("dispose",ve),Re(P)}function Re(x){Rn(x),Ht.remove(x)}function Rn(x){let P=Ht.get(x).programs;P!==void 0&&(P.forEach(function(V){nt.releaseProgram(V)}),x.isShaderMaterial&&nt.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,V,F,z,dt){P===null&&(P=an);let Tt=z.isMesh&&z.matrixWorld.determinantAffine()<0,mt=zt(x,P,V,F,z);gt.setMaterial(F,Tt);let yt=V.index,Lt=1;if(F.wireframe===!0){if(yt=G.getWireframeAttribute(V),yt===void 0)return;Lt=2}let Jt=V.drawRange,se=V.attributes.position,Pt=Jt.start*Lt,ce=(Jt.start+Jt.count)*Lt;dt!==null&&(Pt=Math.max(Pt,dt.start*Lt),ce=Math.min(ce,(dt.start+dt.count)*Lt)),yt!==null?(Pt=Math.max(Pt,0),ce=Math.min(ce,yt.count)):se!=null&&(Pt=Math.max(Pt,0),ce=Math.min(ce,se.count));let on=ce-Pt;if(on<0||on===1/0)return;ut.setup(z,F,mt,V,yt);let De,Le=X;if(yt!==null&&(De=M.get(yt),Le=xt,Le.setIndex(De)),z.isMesh)F.wireframe===!0?(gt.setLineWidth(F.wireframeLinewidth*ln()),Le.setMode(U.LINES)):Le.setMode(U.TRIANGLES);else if(z.isLine){let Cn=F.linewidth;Cn===void 0&&(Cn=1),gt.setLineWidth(Cn*ln()),z.isLineSegments?Le.setMode(U.LINES):z.isLineLoop?Le.setMode(U.LINE_LOOP):Le.setMode(U.LINE_STRIP)}else z.isPoints?Le.setMode(U.POINTS):z.isSprite&&Le.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))Le.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Cn=z._multiDrawStarts,Dt=z._multiDrawCounts,zn=z._multiDrawCount,ye=yt?M.get(yt).bytesPerElement:1,Ws=Ht.get(F).currentProgram.getUniforms();for(let Pn=0;Pn<zn;Pn++)Ws.setValue(U,"_gl_DrawID",Pn),Le.render(Cn[Pn]/ye,Dt[Pn])}else if(z.isInstancedMesh)Le.renderInstances(Pt,on,z.count);else if(V.isInstancedBufferGeometry){let Cn=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Dt=Math.min(V.instanceCount,Cn);Le.renderInstances(Pt,on,Dt)}else Le.render(Pt,on)};function gs(x,P,V,F){O!==null&&x.isNodeMaterial&&O.setObject(F,x),We===!0&&$.setState(x,V,!1),x.transparent===!0&&x.side===Fi&&x.forceSinglePass===!1?(x.side=In,x.needsUpdate=!0,ts(x,P,F),x.side=Ls,x.needsUpdate=!0,ts(x,P,F),x.side=Fi):ts(x,P,F)}this.compile=function(x,P,V=null){V===null&&(V=x),O!==null&&O.renderStart(x,P,V),S=K.get(V),S.init(P),E.push(S),V.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),x!==V&&x.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),vn=this.localClippingEnabled,We=$.init(this.clippingPlanes,vn),We===!0&&$.setGlobalState(this.clippingPlanes,P),O!==null&&pt.render(S.state.shadowsArray,V,P);let F=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let dt=z.material;if(dt)if(Array.isArray(dt))for(let Tt=0;Tt<dt.length;Tt++){let mt=dt[Tt];gs(mt,V,P,z),F.add(mt)}else gs(dt,V,P,z),F.add(dt)}),S=E.pop(),O!==null&&O.renderEnd(),F},this.compileAsync=function(x,P,V=null){let F=this.compile(x,P,V);return new Promise(z=>{function dt(){if(F.forEach(function(Tt){let yt=Ht.get(Tt).currentProgram;(yt===void 0||yt.isReady())&&F.delete(Tt)}),F.size===0){z(x);return}setTimeout(dt,10)}Ne.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let xs=null;function Bo(x){xs&&xs(x)}function pa(){Ri.stop()}function ma(){Ri.start()}let Ri=new $d;Ri.setAnimationLoop(Bo),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(x){xs=x,ct.setAnimationLoop(x),x===null?Ri.stop():Ri.start()},ct.addEventListener("sessionstart",pa),ct.addEventListener("sessionend",ma),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(x,P);let V=ct.enabled===!0&&ct.isPresenting===!0,F=B!==null&&(rt===null||V)&&B.begin(L,rt);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(P),P=ct.getCamera()),x.isScene===!0&&x.onBeforeRender(L,x,P,rt),S=K.get(x,E.length),S.init(P),S.state.textureUnits=$t.getTextureUnits(),E.push(S),Fe.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?rn.setFromArrayCamera(P):he.setFromProjectionMatrix(Fe,oi,P.reversedDepth),vn=this.localClippingEnabled,We=$.init(this.clippingPlanes,vn),R=Mt.get(x,m.length),R.init(),m.push(R),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Tt=L.xr.getDepthSensingMesh();Tt!==null&&ga(Tt,P,-1/0,L.sortObjects)}ga(x,P,0,L.sortObjects),R.finish(),O!==null&&O.updateLights(S.state.lightsArray),L.sortObjects===!0&&R.sort(ne,Ze),nn=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,nn&&N.addToRenderList(R,x),this.info.autoReset===!0&&this.info.reset(),We===!0&&$.beginShadows();let z=S.state.shadowsArray;if(pt.render(z,x,P),We===!0&&$.endShadows(),(F&&B.hasRenderPass())===!1){let Tt=R.opaque,mt=R.transmissive;if(S.setupLights(),P.isArrayCamera){let yt=P.cameras;if(mt.length>0)for(let Lt=0,Jt=yt.length;Lt<Jt;Lt++){let se=yt[Lt];vr(Tt,mt,x,se)}nn&&N.render(x);for(let Lt=0,Jt=yt.length;Lt<Jt;Lt++){let se=yt[Lt];Uo(R,x,se,se.viewport)}}else mt.length>0&&vr(Tt,mt,x,P),nn&&N.render(x),Uo(R,x,P)}rt!==null&&Z===0&&($t.updateMultisampleRenderTarget(rt),$t.updateRenderTargetMipmap(rt)),F&&B.end(L),x.isScene===!0&&x.onAfterRender(L,x,P),ut.resetDefaultState(),J=-1,it=null,E.pop(),E.length>0?(S=E[E.length-1],$t.setTextureUnits(S.state.textureUnits),We===!0&&$.setGlobalState(L.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?R=m[m.length-1]:R=null,O!==null&&O.renderEnd()};function ga(x,P,V,F){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)V=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)S.pushLight(x),x.castShadow&&S.pushShadow(x);else if(x.isSprite){let Tt=P.isArrayCamera?rn:he;if(!x.frustumCulled||x.intersectsFrustum(Tt)){F&&en.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Fe);let mt=At.update(x),yt=x.material;yt.visible&&R.push(x,mt,yt,V,en.z,null,P)}}else if(x.isMesh||x.isLine||x.isPoints){let Tt=P.isArrayCamera?rn:he;if(!x.frustumCulled||x.intersectsFrustum(Tt)){let mt=At.update(x),yt=x.material;if(F&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),en.copy(x.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),en.copy(mt.boundingSphere.center)),en.applyMatrix4(x.matrixWorld).applyMatrix4(Fe)),Array.isArray(yt)){let Lt=mt.groups;for(let Jt=0,se=Lt.length;Jt<se;Jt++){let Pt=Lt[Jt],ce=yt[Pt.materialIndex];ce&&ce.visible&&R.push(x,mt,ce,V,en.z,Pt,P)}}else yt.visible&&R.push(x,mt,yt,V,en.z,null,P)}}}let dt=x.children;for(let Tt=0,mt=dt.length;Tt<mt;Tt++)ga(dt[Tt],P,V,F)}function Uo(x,P,V,F){let{opaque:z,transmissive:dt,transparent:Tt}=x;S.setupLightsView(V),We===!0&&$.setGlobalState(L.clippingPlanes,V),F&&gt.viewport(at.copy(F)),z.length>0&&Zs(z,P,V),dt.length>0&&Zs(dt,P,V),Tt.length>0&&Zs(Tt,P,V),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function vr(x,P,V,F){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[F.id]===void 0){let Pt=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[F.id]=new $n(1,1,{generateMipmaps:!0,type:Pt?bi:Zn,minFilter:hs,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let dt=S.state.transmissionRenderTarget[F.id],Tt=F.viewport||at;dt.setSize(Tt.z*L.transmissionResolutionScale,Tt.w*L.transmissionResolutionScale);let mt=L.getRenderTarget(),yt=L.getActiveCubeFace(),Lt=L.getActiveMipmapLevel();L.setRenderTarget(dt),L.getClearColor(tt),wt=L.getClearAlpha(),wt<1&&L.setClearColor(16777215,.5),L.clear(),nn&&N.render(V);let Jt=L.toneMapping;L.toneMapping=zi;let se=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),S.setupLightsView(F),We===!0&&$.setGlobalState(L.clippingPlanes,F),Zs(x,V,F),$t.updateMultisampleRenderTarget(dt),$t.updateRenderTargetMipmap(dt),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let ce=0,on=P.length;ce<on;ce++){let De=P[ce],{object:Le,geometry:Cn,material:Dt,group:zn}=De;if(Dt.side===Fi&&Le.layers.test(F.layers)){let ye=Dt.side;Dt.side=In,Dt.needsUpdate=!0,xa(Le,V,F,Cn,Dt,zn),Dt.side=ye,Dt.needsUpdate=!0,Pt=!0}}Pt===!0&&($t.updateMultisampleRenderTarget(dt),$t.updateRenderTargetMipmap(dt))}L.setRenderTarget(mt,yt,Lt),L.setClearColor(tt,wt),se!==void 0&&(F.viewport=se),L.toneMapping=Jt}function Zs(x,P,V){let F=P.isScene===!0?P.overrideMaterial:null;for(let z=0,dt=x.length;z<dt;z++){let Tt=x[z],{object:mt,geometry:yt,group:Lt}=Tt,Jt=Tt.material;Jt.allowOverride===!0&&F!==null&&(Jt=F),mt.layers.test(V.layers)&&xa(mt,P,V,yt,Jt,Lt)}}function xa(x,P,V,F,z,dt){O!==null&&z.isNodeMaterial&&O.setObject(x,z),x.onBeforeRender(L,P,V,F,z,dt),x.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(L,P,V,F,x,dt),z.transparent===!0&&z.side===Fi&&z.forceSinglePass===!1?(z.side=In,z.needsUpdate=!0,L.renderBufferDirect(V,P,F,z,x,dt),z.side=Ls,z.needsUpdate=!0,L.renderBufferDirect(V,P,F,z,x,dt),z.side=Fi):L.renderBufferDirect(V,P,F,z,x,dt),x.onAfterRender(L,P,V,F,z,dt)}function va(x){let P=0;for(let V of x)V.texture!==null&&P++;return P}function ts(x,P,V){P.isScene!==!0&&(P=an);let F=Ht.get(x),z=S.state.lights,dt=S.state.shadowsArray,Tt=z.state.version,mt=nt.getParameters(x,z.state,dt,P,V,S.state.lightProbeGridArray),yt=nt.getProgramCacheKey(mt),Lt=F.programs;F.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,F.fog=P.fog;let Jt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;F.envMap=w.get(x.envMap||F.environment,Jt),F.envMapRotation=F.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,Lt===void 0&&(x.addEventListener("dispose",ve),Lt=new Map,F.programs=Lt,F.programVariants=new Map);let se=Lt.get(yt);if(se!==void 0){if(F.currentProgram===se&&F.lightsStateVersion===Tt)return ot(x,mt),se}else mt.uniforms=nt.getUniforms(x),O!==null&&x.isNodeMaterial&&O.build(x,V,mt),x.onBeforeCompile(mt,L),se=nt.acquireProgram(mt,yt),Lt.set(yt,se),F.uniforms=mt.uniforms;let Pt=F.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Pt.clippingPlanes=$.uniform),ot(x,mt),F.needsLights=Yt(x),F.lightsStateVersion=Tt,F.needsLights&&(Pt.ambientLightColor.value=z.state.ambient,Pt.lightProbe.value=z.state.probe,Pt.sunLights.value=z.state.sun,Pt.sunLightShadows.value=z.state.sunShadow,Pt.directionalLights.value=z.state.directional,Pt.directionalLightShadows.value=z.state.directionalShadow,Pt.spotLights.value=z.state.spot,Pt.spotLightShadows.value=z.state.spotShadow,Pt.rectAreaLights.value=z.state.rectArea,Pt.ltc_1.value=z.state.rectAreaLTC1,Pt.ltc_2.value=z.state.rectAreaLTC2,Pt.pointLights.value=z.state.point,Pt.pointLightShadows.value=z.state.pointShadow,Pt.hemisphereLights.value=z.state.hemi,Pt.sunShadowMatrix.value=z.state.sunShadowMatrix,Pt.sunShadowCascade.value=z.state.sunShadowCascade,Pt.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Pt.spotLightMatrix.value=z.state.spotLightMatrix,Pt.spotLightMap.value=z.state.spotLightMap,Pt.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=va(S.state.lightProbeGridArray),F.currentProgram=se,F.uniformsList=null,se}function cl(x,P,V,F,z){let dt=Ht.get(x),Tt=dt.currentProgram.id+","+F+","+z,mt=dt.programVariants.get(Tt);return mt===void 0?(mt=ts(x,P,V),dt.programVariants.set(Tt,mt)):(dt.currentProgram=mt,dt.uniformsList=null,dt.outputColorSpace=F,dt.toneMapping=z),mt}function Fo(x){if(x.uniformsList===null){let P=x.currentProgram.getUniforms();x.uniformsList=Xr.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function ot(x,P){let V=Ht.get(x);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function zt(x,P,V,F,z){P.isScene!==!0&&(P=an),$t.resetTextureUnits();let dt=P.fog,Tt=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?P.environment:null,mt=rt===null?L.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:pe.workingColorSpace,yt=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Lt=w.get(F.envMap||Tt,yt),Jt=F.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,se=!!V.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Pt=!!V.morphAttributes.position,ce=!!V.morphAttributes.normal,on=!!V.morphAttributes.color,De=zi;F.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(De=L.toneMapping);let Le=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Cn=Le!==void 0?Le.length:0,Dt=Ht.get(F),zn=S.state.lights;if(We===!0&&(vn===!0||x!==it)){let qe=x===it&&F.id===J;$.setState(F,x,qe)}let ye=!1,Ws=!1;F.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==zn.state.version||z.isBatchedMesh&&Dt.batching===!1||!z.isBatchedMesh&&Dt.batching===!0||z.isBatchedMesh&&Dt.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Dt.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Dt.instancing===!1||!z.isInstancedMesh&&Dt.instancing===!0||z.isSkinnedMesh&&Dt.skinning===!1||!z.isSkinnedMesh&&Dt.skinning===!0||z.isInstancedMesh&&Dt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Dt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Dt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Dt.instancingMorph===!1&&z.morphTexture!==null||Dt.envMap!==Lt||F.fog===!0&&Dt.fog!==dt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==$.numPlanes||Dt.numIntersection!==$.numIntersection)||Dt.vertexAlphas!==Jt||Dt.vertexTangents!==se||Dt.morphTargets!==Pt||Dt.morphNormals!==ce||Dt.morphColors!==on||Dt.morphTargetsCount!==Cn||Dt.numLightProbeGrids!==va(S.state.lightProbeGridArray)?ye=!0:(Dt.outputColorSpace!==mt||Dt.toneMapping!==De)&&(Ws=!0):(ye=!0,Dt.__version=F.version);let Pn=Dt.currentProgram;(ye===!0||Ws===!0)&&(Pn=Ws===!0?cl(F,P,z,mt,De):ts(F,P,z),O&&F.isNodeMaterial&&O.onUpdateProgram(F,Pn,Dt));let zo=!1,vs=!1,qs=!1,Me=Pn.getUniforms(),wn=Dt.uniforms;if(gt.useProgram(Pn.program)&&(zo=!0,vs=!0,qs=!0),F.id!==J&&(J=F.id,vs=!0),zo||it!==x){gt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Me.setValue(U,"projectionMatrix",x.projectionMatrix),Me.setValue(U,"viewMatrix",x.matrixWorldInverse);let yn=Me.map.cameraPosition;yn!==void 0&&yn.setValue(U,Hn.setFromMatrixPosition(x.matrixWorld)),Ie.logarithmicDepthBuffer&&Me.setValue(U,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&Me.setValue(U,"isOrthographic",x.isOrthographicCamera===!0),it!==x&&(it=x,vs=!0,qs=!0)}if(Dt.needsLights&&(zn.state.sunShadowMap.length>0&&Me.setValue(U,"sunShadowMap",zn.state.sunShadowMap,$t),zn.state.directionalShadowMap.length>0&&Me.setValue(U,"directionalShadowMap",zn.state.directionalShadowMap,$t),zn.state.spotShadowMap.length>0&&Me.setValue(U,"spotShadowMap",zn.state.spotShadowMap,$t),zn.state.pointShadowMap.length>0&&Me.setValue(U,"pointShadowMap",zn.state.pointShadowMap,$t)),z.isSkinnedMesh){Me.setOptional(U,z,"bindMatrix"),Me.setOptional(U,z,"bindMatrixInverse");let qe=z.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Me.setValue(U,"boneTexture",qe.boneTexture,$t))}z.isBatchedMesh&&(Me.setOptional(U,z,"batchingTexture"),Me.setValue(U,"batchingTexture",z._matricesTexture,$t),Me.setOptional(U,z,"batchingIdTexture"),Me.setValue(U,"batchingIdTexture",z._indirectTexture,$t),Me.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&Me.setValue(U,"batchingColorTexture",z._colorsTexture,$t));let vi=V.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&et.update(z,V,Pn),(vs||Dt.receiveShadow!==z.receiveShadow)&&(Dt.receiveShadow=z.receiveShadow,Me.setValue(U,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&P.environment!==null&&(wn.envMapIntensity.value=P.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=tM()),vs){if(Me.setValue(U,"toneMappingExposure",L.toneMappingExposure),Dt.needsLights&&Ft(wn,qs),dt&&F.fog===!0&&ft.refreshFogUniforms(wn,dt),ft.refreshMaterialUniforms(wn,F,Et,kt,S.state.transmissionRenderTarget[x.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let qe=b,yn=0;for(let es of S.state.lightProbeGridArray)es.texture!==null&&(qe.textures[yn]=es.texture,qe.min[yn]=es.boundingBox.min,qe.max[yn]=es.boundingBox.max,qe.resolution[yn]=es.resolution,yn++);for(let es in qe)qe[es].length=yn;wn.probesSH.value=qe.textures,wn.probesMin.value=qe.min,wn.probesMax.value=qe.max,wn.probesResolution.value=qe.resolution}Xr.upload(U,Fo(Dt),wn,$t)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Xr.upload(U,Fo(Dt),wn,$t),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&Me.setValue(U,"center",z.center),Me.setValue(U,"modelViewMatrix",z.modelViewMatrix),Me.setValue(U,"normalMatrix",z.normalMatrix),Me.setValue(U,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let qe=F.uniformsGroups;for(let yn=0,es=qe.length;yn<es;yn++){let mu=qe[yn];Ut.update(mu,Pn),Ut.bind(mu,Pn)}}return Pn}function Ft(x,P){x.ambientLightColor.needsUpdate=P,x.lightProbe.needsUpdate=P,x.sunLights.needsUpdate=P,x.sunLightShadows.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function Yt(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return Z},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(x,P,V){let F=Ht.get(x);F.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),Ht.get(x.texture).__webglTexture=P,Ht.get(x.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:V,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,P){let V=Ht.get(x);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,V=0){rt=x,j=P,Z=V;let F=null,z=!1,dt=!1;if(x){let mt=Ht.get(x);if(mt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(U.FRAMEBUFFER,mt.__webglFramebuffer),at.copy(x.viewport),Ct.copy(x.scissor),qt=x.scissorTest,gt.viewport(at),gt.scissor(Ct),gt.setScissorTest(qt),J=-1;return}else if(mt.__webglFramebuffer===void 0)$t.setupRenderTarget(x);else if(mt.__hasExternalTextures)$t.rebindTextures(x,Ht.get(x.texture).__webglTexture,Ht.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Jt=x.depthTexture;if(mt.__boundDepthTexture!==Jt){if(Jt!==null&&Ht.has(Jt)&&(x.width!==Jt.image.width||x.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(x)}}let yt=x.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(dt=!0);let Lt=Ht.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Lt[P])?F=Lt[P][V]:F=Lt[P],z=!0):x.samples>0&&$t.useMultisampledRTT(x)===!1?F=Ht.get(x).__webglMultisampledFramebuffer:Array.isArray(Lt)?F=Lt[V]:F=Lt,at.copy(x.viewport),Ct.copy(x.scissor),qt=x.scissorTest}else at.copy(Qt).multiplyScalar(Et).floor(),Ct.copy(me).multiplyScalar(Et).floor(),qt=_e;if(V!==0&&(F=q),gt.bindFramebuffer(U.FRAMEBUFFER,F)&&gt.drawBuffers(x,F),gt.viewport(at),gt.scissor(Ct),gt.setScissorTest(qt),z){let mt=Ht.get(x.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,mt.__webglTexture,V)}else if(dt){let mt=P;for(let yt=0;yt<x.textures.length;yt++){let Lt=Ht.get(x.textures[yt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+yt,Lt.__webglTexture,V,mt)}}else if(x!==null&&V!==0){let mt=Ht.get(x.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,mt.__webglTexture,V)}J=-1};function vt(x){let P=Ht.get(x);return(P.__readFormat!==x.format||P.__readType!==x.type)&&(P.__readFormat=x.format,P.__readType=x.type,P.__formatReadable=Ie.textureFormatReadable(x.format),P.__typeReadable=Ie.textureTypeReadable(x.type)),P}this.readRenderTargetPixels=function(x,P,V,F,z,dt,Tt,mt=0){if(!(x&&x.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ht.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt],Array.isArray(yt)&&(yt=yt[0])),yt){gt.bindFramebuffer(U.FRAMEBUFFER,yt);try{let Lt=x.textures[mt],Jt=Lt.format,se=Lt.type;x.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let Pt=vt(Lt);if(Pt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-F&&V>=0&&V<=x.height-z&&U.readPixels(P,V,F,z,lt.convert(Jt),lt.convert(se),dt)}finally{let Lt=rt!==null?Ht.get(rt).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(x,P,V,F,z,dt,Tt,mt=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ht.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt],Array.isArray(yt)&&(yt=yt[0])),yt)if(P>=0&&P<=x.width-F&&V>=0&&V<=x.height-z){gt.bindFramebuffer(U.FRAMEBUFFER,yt);let Lt=x.textures[mt],Jt=Lt.format,se=Lt.type;x.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+mt);let Pt=vt(Lt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ce=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ce),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),U.readPixels(P,V,F,z,lt.convert(Jt),lt.convert(se),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null);let on=rt!==null?Ht.get(rt).__webglFramebuffer:null;gt.bindFramebuffer(U.FRAMEBUFFER,on);let De=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Sd(U,De,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ce),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(ce),U.deleteSync(De),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,P=null,V=0){let F=Math.pow(2,-V),z=Math.floor(x.image.width*F),dt=Math.floor(x.image.height*F),Tt=P!==null?P.x:0,mt=P!==null?P.y:0;$t.setTexture2D(x,0),U.copyTexSubImage2D(U.TEXTURE_2D,V,0,0,Tt,mt,z,dt),gt.unbindTexture()},this.copyTextureToTexture=function(x,P,V=null,F=null,z=0,dt=0){let Tt,mt,yt,Lt,Jt,se,Pt,ce,on,De=x.isCompressedTexture?x.mipmaps[dt]:x.image;if(V!==null)Tt=V.max.x-V.min.x,mt=V.max.y-V.min.y,yt=V.isBox3?V.max.z-V.min.z:1,Lt=V.min.x,Jt=V.min.y,se=V.isBox3?V.min.z:0;else{let Me=Math.pow(2,-z);Tt=Math.floor(De.width*Me),mt=Math.floor(De.height*Me),x.isDataArrayTexture?yt=De.depth:x.isData3DTexture?yt=Math.floor(De.depth*Me):yt=1,Lt=0,Jt=0,se=0}F!==null?(Pt=F.x,ce=F.y,on=F.z):(Pt=0,ce=0,on=0);let Le=lt.convert(P.format),Cn=lt.convert(P.type),Dt;P.isData3DTexture?($t.setTexture3D(P,0),Dt=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?($t.setTexture2DArray(P,0),Dt=U.TEXTURE_2D_ARRAY):($t.setTexture2D(P,0),Dt=U.TEXTURE_2D),gt.activeTexture(U.TEXTURE0),gt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),gt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),gt.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);let zn=gt.getParameter(U.UNPACK_ROW_LENGTH),ye=gt.getParameter(U.UNPACK_IMAGE_HEIGHT),Ws=gt.getParameter(U.UNPACK_SKIP_PIXELS),Pn=gt.getParameter(U.UNPACK_SKIP_ROWS),zo=gt.getParameter(U.UNPACK_SKIP_IMAGES);gt.pixelStorei(U.UNPACK_ROW_LENGTH,De.width),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,De.height),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,Lt),gt.pixelStorei(U.UNPACK_SKIP_ROWS,Jt),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,se);let vs=x.isDataArrayTexture||x.isData3DTexture,qs=P.isDataArrayTexture||P.isData3DTexture;if(x.isDepthTexture){let Me=Ht.get(x),wn=Ht.get(P),vi=Ht.get(Me.__renderTarget),qe=Ht.get(wn.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,vi.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let yn=0;yn<yt;yn++)vs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.get(x).__webglTexture,z,se+yn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ht.get(P).__webglTexture,dt,on+yn)),U.blitFramebuffer(Lt,Jt,Lt+Tt,Jt+mt,Pt,ce,Pt+Tt,ce+mt,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||Ht.has(x)){let Me=Ht.get(x),wn=Ht.get(P);gt.bindFramebuffer(U.READ_FRAMEBUFFER,C),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Y);for(let vi=0;vi<yt;vi++)vs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Me.__webglTexture,z,se+vi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Me.__webglTexture,z),qs?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,wn.__webglTexture,dt,on+vi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,wn.__webglTexture,dt),z!==0?U.blitFramebuffer(Lt,Jt,Lt+Tt,Jt+mt,Pt,ce,Pt+Tt,ce+mt,U.COLOR_BUFFER_BIT,U.NEAREST):qs?U.copyTexSubImage3D(Dt,dt,Pt,ce,on+vi,Lt,Jt,Tt,mt):U.copyTexSubImage2D(Dt,dt,Pt,ce,Lt,Jt,Tt,mt);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else qs?x.isDataTexture||x.isData3DTexture?U.texSubImage3D(Dt,dt,Pt,ce,on,Tt,mt,yt,Le,Cn,De.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(Dt,dt,Pt,ce,on,Tt,mt,yt,Le,De.data):U.texSubImage3D(Dt,dt,Pt,ce,on,Tt,mt,yt,Le,Cn,De):x.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,dt,Pt,ce,Tt,mt,Le,Cn,De.data):x.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,dt,Pt,ce,De.width,De.height,Le,De.data):U.texSubImage2D(U.TEXTURE_2D,dt,Pt,ce,Tt,mt,Le,Cn,De);gt.pixelStorei(U.UNPACK_ROW_LENGTH,zn),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,Ws),gt.pixelStorei(U.UNPACK_SKIP_ROWS,Pn),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,zo),dt===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&U.generateMipmap(Dt),gt.unbindTexture()},this.initRenderTarget=function(x){Ht.get(x).__webglFramebuffer===void 0&&$t.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?$t.setTextureCube(x,0):x.isData3DTexture?$t.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?$t.setTexture2DArray(x,0):$t.setTexture2D(x,0),gt.unbindTexture()},this.resetState=function(){j=0,Z=0,rt=null,gt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Bt=(n,t,e,i,s,r)=>({g:n,n:t,c:e,up:i,d:s,...r}),St={road:Bt("\uAE38\xB7\uAD50\uD1B5","\uB3C4\uB85C",10,1,"\uAC74\uBB3C\uC740 \uAE38 \uC606\uC5D0 \uC788\uC5B4\uC57C \uD574\uC694. \uD55C \uCE78\uC774 \uCC28 3,000\uB300\uB97C \uAC10\uB2F9\uD574\uC694.",{drag:1,rc:3e3}),ave:Bt("\uAE38\xB7\uAD50\uD1B5","\uAC04\uC120\uB3C4\uB85C",30,2,"\uCC28 9,000\uB300\uAC00 \uB2E4\uB2C8\uB294 \uB113\uC740 \uAE38. \uC544\uD30C\uD2B8\uAC00 \uB9CE\uC740 \uB3D9\uB124\uC758 \uB9C9\uD788\uB294 \uAE38\uC744 \uD480\uC5B4 \uC918\uC694.",{drag:1,rc:9e3}),hwy:Bt("\uAE38\xB7\uAD50\uD1B5","\uC6B0\uD68C\uB3C4\uB85C",70,4,"\uB3C4\uC2DC\uB97C \uB3CC\uC544\uAC00\uB294 \uBE60\uB978 \uAE38(2\uB9CC \uB300). \uCC28\uB4E4\uC774 \uBA3C\uC800 \uC774 \uAE38\uB85C \uBAB0\uB824 \uC2DC\uB0B4\uAC00 \uD55C\uC0B0\uD574\uC838\uC694. \uC606\uC5D0 \uAC74\uBB3C \uBB38\uC740 \uBABB \uB0B4\uC694.",{drag:1,rc:2e4}),rotary:Bt("\uAE38\xB7\uAD50\uD1B5","\uB85C\uD130\uB9AC",60,2,"\uC2E0\uD638 \uC5C6\uC774 \uB3CC\uC544 \uB098\uAC00\uB294 \uAD50\uCC28\uB85C. \uBCF4\uD1B5 \uAD50\uCC28\uB85C\uB294 30% \uB9C9\uD788\uC9C0\uB9CC \uB85C\uD130\uB9AC\uB294 \uB9C9\uD788\uC9C0 \uC54A\uC544\uC694.",{rc:12e3}),cross:Bt("\uAE38\xB7\uAD50\uD1B5","\uD6A1\uB2E8\uBCF4\uB3C4",20,1,"\uAE38\uC744 \uC548\uC804\uD558\uAC8C \uAC74\uB108\uC694. 2\uCE78 \uC548\uC758 \uC9D1\uC740 \uAC78\uC5B4 \uB2E4\uB2C8\uB294 \uC0AC\uB78C\uC774 \uB298\uC5B4\uC694.",{drag:1,rc:2500,eco:1}),brt:Bt("\uAE38\xB7\uAD50\uD1B5","\uBC84\uC2A4 \uC804\uC6A9 \uB3C4\uB85C",200,1,"\uAFB8\uB9AC\uCC0C\uBC14\uC758 \uC790\uB791. \uAE38 \uAC00\uC6B4\uB370\uB85C \uBC84\uC2A4\uB9CC \uB2EC\uB824\uC694. \uAE38 \uB530\uB77C 3\uCE78 \uC548\uC758 \uC9D1\uC774 \uBAA8\uB450 \uBC84\uC2A4\uB97C \uD0C0\uC694.",{drag:1,rc:5e3,jobs:0,eco:1}),path:Bt("\uAE38\xB7\uAD50\uD1B5","\uAC77\uB294 \uAE38",12,.3,"\uCC28\uAC00 \uBABB \uB2E4\uB2C8\uB294 \uBCF4\uD589\uC790\xB7\uC790\uC804\uAC70 \uAE38. 2\uCE78 \uC548\uC758 \uC9D1\uC740 \uCC28\uB97C \uB35C \uD0C0\uC694.",{drag:1,eco:1}),bus:Bt("\uAE38\xB7\uAD50\uD1B5","\uBC84\uC2A4 \uC815\uB958\uC7A5",80,40,"\uC2F8\uAC8C \uC9C0\uC744 \uC218 \uC788\uC9C0\uB9CC \uAE30\uB984\uAC12\uC774 \uACC4\uC18D \uB4E4\uC5B4\uC694. 4\uCE78 \uC548\uC758 \uC9D1\uC774 \uBC84\uC2A4\uB97C \uD0C0\uC694.",{acc:1,tr:[.35,4],r:4,jobs:30,co2:3}),bike:Bt("\uAE38\xB7\uAD50\uD1B5","\uC790\uC804\uAC70 \uB300\uC5EC\uC18C",150,4,"4\uCE78 \uC548\uC758 \uC9D1\uC774 \uC790\uC804\uAC70\uB97C \uD0C0\uC694. \uC720\uC9C0\uBE44\uAC00 \uAC70\uC758 \uC548 \uB4E4\uC5B4\uC694.",{acc:1,tr:[.15,4],r:4,eco:1}),ev:Bt("\uAE38\xB7\uAD50\uD1B5","\uC804\uAE30\uCC28 \uCDA9\uC804\uC18C",300,5,"\uD55C \uACF3\uB9C8\uB2E4 \uB3C4\uC2DC \uC804\uCCB4\uC758 \uC790\uB3D9\uCC28 \uB9E4\uC5F0\uC774 8% \uC904\uC5B4\uC694. 8\uACF3\uAE4C\uC9C0 \uD6A8\uACFC\uAC00 \uC788\uC5B4\uC694.",{acc:1,use:3,eco:1,lv:1}),tram:Bt("\uAE38\xB7\uAD50\uD1B5","\uD2B8\uB7A8 \uC815\uB958\uC7A5",900,20,"\uC9D3\uB294 \uAC12\uC740 \uBE44\uC2F8\uC9C0\uB9CC \uC804\uAE30\uB85C \uB2EC\uB824 \uC720\uC9C0\uBE44\uAC00 \uC2F8\uC694. 6\uCE78 \uC548\uC758 \uC9D1\uC774 \uD0C0\uC694.",{acc:1,tr:[.55,6],r:6,jobs:60,use:4,eco:1,lv:2}),metro:Bt("\uAE38\xB7\uAD50\uD1B5","\uC804\uCCA0\uC5ED",3500,50,"10\uCE78 \uC548\uC758 \uC218\uB9CC \uBA85\uC744 \uC2E4\uC5B4 \uB098\uB974\uB294 \uD070 \uC5ED\uC774\uC5D0\uC694.",{acc:1,tr:[.75,10],r:10,jobs:200,use:15,eco:1,lv:3}),house:Bt("\uC9D1","\uB2E8\uB3C5\uC8FC\uD0DD",60,1,"150\uBA85\uC774 \uC0AC\uB294 \uB0AE\uC740 \uC9D1\uB4E4.",{acc:1,cap:150,ef:1.1}),hanok:Bt("\uC9D1","\uD55C\uC625 \uB9C8\uC744",160,2,"120\uBA85\uC774 \uC0AC\uB294 \uAE30\uC640\uC9D1 \uACE8\uBAA9. \uAD00\uAD11\uAC1D\uB3C4 \uCC3E\uC544\uC640\uC694.",{acc:1,cap:120,q:4,tour:3}),villa:Bt("\uC9D1","\uBE4C\uB77C",200,3,"450\uBA85\uC774 \uC0AC\uB294 4\uCE35 \uC9D1.",{acc:1,cap:450}),passive:Bt("\uC9D1","\uD328\uC2DC\uBE0C \uC8FC\uD0DD",420,1,"500\uBA85. \uD587\uBE5B\uACFC \uB2E8\uC5F4\uB85C \uC804\uAE30\uB97C 3\uBD84\uC758 1\uB9CC \uC368\uC694.",{acc:1,cap:500,ef:.33,q:6,eco:1,lv:1}),slab:Bt("\uC9D1","\uBCF5\uB3C4\uC2DD \uC544\uD30C\uD2B8",600,22,"1,200\uBA85. \uC2F8\uAC8C \uC9C0\uC744 \uC218 \uC788\uC9C0\uB9CC \uB0A1\uC544\uC11C \uC804\uAE30\uB97C \uB9CE\uC774 \uC4F0\uACE0 \uC218\uB9AC\uBE44\uAC00 \uB4E4\uC5B4\uC694.",{acc:1,cap:1200,ef:1.25,q:-3}),apt:Bt("\uC9D1","\uD310\uC0C1\uD615 \uC544\uD30C\uD2B8",1300,18,"2,200\uBA85\uC774 \uC0AC\uB294 20\uCE35 \uC544\uD30C\uD2B8.",{acc:1,cap:2200,lv:1}),fapt:Bt("\uC9D1","\uC232 \uC544\uD30C\uD2B8",3600,6,"2,500\uBA85. \uCE35\uB9C8\uB2E4 \uB098\uBB34\uB97C \uC2EC\uC5B4 \uACF5\uAE30\uB97C \uB9D1\uAC8C \uD558\uACE0 \uC804\uAE30\uB97C \uC808\uBC18\uB9CC \uC368\uC694.",{acc:1,cap:2500,ef:.5,q:8,green:3,air:[1.2,3],r:3,eco:1,lv:2}),tower:Bt("\uC9D1","\uD0C0\uC6CC\uD615 \uC544\uD30C\uD2B8",2600,30,"3,500\uBA85\uC774 \uC0AC\uB294 35\uCE35 \uD0C0\uC6CC.",{acc:1,cap:3500,q:2,lv:3}),mixed:Bt("\uC9D1","\uC8FC\uC0C1\uBCF5\uD569",4200,40,"4,000\uBA85\uC774 \uC0B4\uACE0 \uC544\uB798\uCE35\uC740 \uAC00\uAC8C(\uC77C\uC790\uB9AC 800)\uC608\uC694.",{acc:1,cap:4e3,q:3,jobs:800,tj:.04,shopR:5,use:8,lv:4}),sky:Bt("\uC9D1","\uCD08\uACE0\uCE35 \uB808\uC9C0\uB358\uC2A4",12e3,120,"2\xD72\uCE78. 9,000\uBA85\uC774 \uC0AC\uB294 \uB3C4\uC2DC\uC758 \uAC00\uC7A5 \uB192\uC740 \uC9D1.",{acc:1,cap:9e3,q:4,size:2,lv:5}),shop:Bt("\uC77C\uD130","\uC0C1\uAC00",100,3,"\uC9D1 5\uCE78 \uC548\uC5D0 \uAC00\uAC8C\uAC00 \uC788\uC5B4\uC57C \uD574\uC694. \uC77C\uC790\uB9AC 150.",{acc:1,jobs:150,tj:.04,use:2,trash:2,shopR:5,r:5}),market:Bt("\uC77C\uD130","\uC804\uD1B5 \uC2DC\uC7A5",350,6,"8\uCE78 \uC548\uC758 \uC9D1\uC774 \uC7A5\uC744 \uBD10\uC694. \uC77C\uC790\uB9AC 500.",{acc:1,jobs:500,tj:.04,use:4,trash:6,shopR:8,r:8,lv:1}),mall:Bt("\uC77C\uD130","\uC1FC\uD551\uBAB0",2500,40,"2\xD72\uCE78. 14\uCE78 \uC548\uC758 \uAC00\uAC8C \uBAAB\uC744 \uD558\uACE0 \uC77C\uC790\uB9AC 3,000.",{acc:1,jobs:3e3,tj:.05,use:25,trash:20,shopR:14,r:14,size:2,tour:8,lv:3}),office:Bt("\uC77C\uD130","\uC0AC\uBB34 \uBE4C\uB529",800,12,"\uC5F0\uAE30 \uC5C6\uB294 \uC77C\uC790\uB9AC 1,500.",{acc:1,jobs:1500,tj:.08,use:12,trash:4,lv:1}),otower:Bt("\uC77C\uD130","\uC624\uD53C\uC2A4 \uD0C0\uC6CC",3e3,35,"40\uCE35. \uC77C\uC790\uB9AC 4,500.",{acc:1,jobs:4500,tj:.09,use:40,trash:12,lv:3}),factory:Bt("\uC77C\uD130","\uACF5\uC7A5",250,70,"\uC77C\uC790\uB9AC 1,200. \uC2F8\uC9C0\uB9CC \uC5F0\uAE30\uAC00 5\uCE78\uAE4C\uC9C0 \uD37C\uC9C0\uACE0, \uACF5\uAE30\uB97C \uB354\uB7FD\uD78C \uAC12\uC744 \uD574\uB9C8\uB2E4 \uB0B4\uC694.",{acc:1,jobs:1200,tj:.07,use:20,trash:10,pol:[3.2,5],riv:1,co2:60,r:5}),eco:Bt("\uC77C\uD130","\uCE5C\uD658\uACBD \uACF5\uC7A5",1400,8,"\uC77C\uC790\uB9AC 1,000. \uBE44\uC2F8\uC9C0\uB9CC \uC5F0\uAE30\uAC00 \uAC70\uC758 \uC5C6\uACE0 \uC720\uC9C0\uBE44\uAC00 \uC2F8\uC694.",{acc:1,jobs:1e3,tj:.08,use:10,trash:3,pol:[.4,2],co2:4,r:2,eco:1,lv:1}),lab:Bt("\uC77C\uD130","\uC5F0\uAD6C \uB2E8\uC9C0",2200,8,"\uC77C\uC790\uB9AC 1,500. \uD55C \uACF3\uB9C8\uB2E4 \uAE68\uB057\uD55C \uC804\uAE30\uAC00 10% \uB354 \uB098\uC640\uC694. 3\uACF3\uAE4C\uC9C0 \uD6A8\uACFC\uAC00 \uC788\uC5B4\uC694.",{acc:1,jobs:1500,tj:.11,use:14,eco:1,lv:3}),farm:Bt("\uC77C\uD130","\uB3C4\uC2DC \uB18D\uC7A5",120,1,"\uCC44\uC18C\uB97C \uAE30\uB974\uB294 \uBC2D. \uC791\uC740 \uCD08\uB85D \uC27C\uD130\uB3C4 \uB3FC\uC694.",{acc:1,jobs:60,tj:.03,green:2,air:[.4,2],co2:-.5,r:2,eco:1}),hotel:Bt("\uC77C\uD130","\uD638\uD154",1500,25,"\uAD00\uAD11\uAC1D 800\uBA85\uC774 \uBB35\uC5B4\uC694. \uBCFC\uAC70\uB9AC\uAC00 \uC788\uC5B4\uC57C \uC190\uB2D8\uC774 \uC640\uC694.",{acc:1,jobs:400,tj:.05,use:10,trash:6,beds:800,lv:2}),coal:Bt("\uC804\uAE30","\uC11D\uD0C4 \uBC1C\uC804\uC18C",250,150,"\uC804\uAE30 150. \uC2F8\uAC8C \uC9D3\uC9C0\uB9CC \uC11D\uD0C4\uAC12\uC774 \uD574\uB9C8\uB2E4 \uB4E4\uACE0 \uC5F0\uAE30\uAC00 7\uCE78\uAE4C\uC9C0 \uD37C\uC838\uC694.",{acc:1,pw:150,pol:[5,7],jobs:150,riv:1,co2:300,r:7}),gas:Bt("\uC804\uAE30","\uAC00\uC2A4 \uBC1C\uC804\uC18C",320,85,"\uC804\uAE30 120. \uC11D\uD0C4\uBCF4\uB2E4 \uC9D3\uB294 \uAC12\uC740 \uBE44\uC2F8\uC9C0\uB9CC \uC5F0\uAE30\uC640 \uD0C4\uC18C\uAC00 \uC808\uBC18\uCBE4\uC774\uC5D0\uC694.",{acc:1,pw:120,pol:[2,5],jobs:100,co2:130,r:5}),solar:Bt("\uC804\uAE30","\uD0DC\uC591\uAD11",80,1,"\uC804\uAE30 10. \uD55C \uBC88 \uC9C0\uC73C\uBA74 \uD587\uBE5B\uC740 \uACF5\uC9DC\uC608\uC694.",{pw:10,cl:1,eco:1}),wind:Bt("\uC804\uAE30","\uD48D\uB825",190,2,"\uC804\uAE30 25. \uBC14\uB78C\uC73C\uB85C \uB9CC\uB4DC\uB294 \uAE68\uB057\uD55C \uC804\uAE30.",{pw:25,cl:1,eco:1}),solarf:Bt("\uC804\uAE30","\uD0DC\uC591\uAD11 \uB2E8\uC9C0",320,3,"2\xD72\uCE78. \uC804\uAE30 45.",{pw:45,cl:1,size:2,eco:1,lv:1}),hydro:Bt("\uC804\uAE30","\uC791\uC740 \uC218\uB825",650,5,"\uC804\uAE30 90. \uBB3C \uBC14\uB85C \uC606\uC5D0\uB9CC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694.",{pw:90,cl:1,wtr:1,eco:1,lv:1}),bio:Bt("\uC804\uAE30","\uBC14\uC774\uC624\uAC00\uC2A4",300,4,"\uC74C\uC2DD\uBB3C \uC4F0\uB808\uAE30\uB97C 30\uD1A4\uAE4C\uC9C0 \uBC1B\uC544, \uBC1B\uC740 \uB9CC\uD07C \uC804\uAE30\uB97C \uB9CC\uB4E4\uC5B4\uC694(\uAC00\uB4DD \uCC28\uBA74 30).",{acc:1,pw:30,cl:1,bioc:30,jobs:40,eco:1,lv:2}),h2:Bt("\uC804\uAE30","\uC218\uC18C \uBC1C\uC804\uC18C",3800,30,"2\xD72\uCE78. \uC804\uAE30 600. \uD587\uBE5B\uACFC \uBC14\uB78C\uC73C\uB85C \uB9CC\uB4E0 \uC218\uC18C\uB97C \uC368\uC11C \uC5F0\uAE30\uAC00 \uC5C6\uC5B4\uC694.",{acc:1,pw:600,cl:1,size:2,jobs:300,eco:1,lv:4}),dump:Bt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uB9E4\uB9BD\uC9C0",100,50,"\uC4F0\uB808\uAE30 60\uD1A4\uC744 \uBB3B\uC5B4\uC694. \uC2F8\uC9C0\uB9CC \uAD00\uB9AC\uBE44\uAC00 \uB4E4\uACE0 \uB0C4\uC0C8\uAC00 3\uCE78\uAE4C\uC9C0 \uD37C\uC838\uC694.",{acc:1,dumpc:60,pol:[2.5,3],riv:1,jobs:20,co2:25,r:3}),burn:Bt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC18C\uAC01\uC7A5",350,60,"\uC4F0\uB808\uAE30\uB97C 250\uD1A4\uAE4C\uC9C0 \uD0DC\uC6CC\uC694. \uD0DC\uC6B4 \uB9CC\uD07C \uC804\uAE30\uAC00 \uB098\uC624\uC9C0\uB9CC(\uAC00\uB4DD \uCC28\uBA74 15) \uC5F0\uAE30\uAC00 \uB098\uC694.",{acc:1,burn:250,pol:[1.6,4],pw:15,jobs:60,co2:70,r:4,lv:1}),recycle:Bt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC7AC\uD65C\uC6A9 \uC13C\uD130",500,8,"\uC4F0\uB808\uAE30 80\uD1A4\uC744 \uC790\uC6D0\uC73C\uB85C \uB418\uC0B4\uB824\uC694. \uC624\uC5FC\uC774 \uC5C6\uC5B4\uC694.",{acc:1,rec:80,jobs:60,eco:1}),rcenter:Bt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC790\uC6D0 \uC21C\uD658 \uB2E8\uC9C0",2200,20,"2\xD72\uCE78. \uC4F0\uB808\uAE30 500\uD1A4\uC744 \uB418\uC0B4\uB824\uC694.",{acc:1,rec:500,jobs:400,size:2,eco:1,lv:3}),wetland:Bt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC2B5\uC9C0",80,.5,"\uAC15 \uAC00\uAE4C\uC774 \uB450\uBA74 \uBB3C\uC744 \uAC78\uB7EC \uAC15\uC744 \uC0B4\uB824\uC694. \uD070\uBE44\uC5D0\uB3C4 \uC7A0\uAE30\uC9C0 \uC54A\uC544\uC694.",{drag:1,green:2,air:[.6,2],wet:1,r:2,eco:1}),water:Bt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uBB3C \uC815\uD654 \uC13C\uD130",700,10,"3\uB9CC \uBA85\uC774 \uC4F4 \uBB3C\uC744 \uAC78\uB7EC \uAC15\uC73C\uB85C \uB3CC\uB824\uBCF4\uB0B4\uC694.",{acc:1,wcap:3e4,jobs:50,eco:1,lv:1}),park:Bt("\uC790\uC5F0","\uACF5\uC6D0",120,1,"\uACF5\uAE30\uB97C \uB9D1\uAC8C \uD574\uC694. \uD070\uBE44\uC5D0\uB3C4 \uC7A0\uAE30\uC9C0 \uC54A\uC544 \uAC15\uAC00\uC5D0 \uB450\uAE30 \uC88B\uC544\uC694.",{drag:1,green:3,air:[1.2,2.5],r:3,eco:1}),tree:Bt("\uC790\uC5F0","\uB098\uBB34 \uC2EC\uAE30",30,0,"\uBE48 \uB545\uC744 \uC232\uC73C\uB85C \uB418\uB3CC\uB824\uC694. \uC232\uC740 \uACF5\uAE30\uB97C \uC53B\uACE0 \uD0C4\uC18C\uB97C \uBE68\uC544\uB4E4\uC5EC\uC694.",{drag:1,eco:1}),play:Bt("\uC790\uC5F0","\uB180\uC774\uD130",60,4,"\uC2F8\uAC8C \uC9C0\uC744 \uC218 \uC788\uB294 \uC791\uC740 \uC27C\uD130. 2\uCE78 \uC548\uC758 \uC9D1\uC5D0 \uCD08\uB85D \uC27C\uD130\uAC00 \uB3FC\uC694.",{green:2,air:[.3,2],r:2}),bigpark:Bt("\uC790\uC5F0","\uC911\uC559 \uACF5\uC6D0",600,8,"2\xD72\uCE78\uC758 \uD070 \uACF5\uC6D0. 7\uCE78 \uC548\uC774 \uBAA8\uB450 \uCD08\uB85D \uC27C\uD130\uAC00 \uB3FC\uC694.",{size:2,green:7,air:[2.2,5],tour:6,r:7,eco:1,lv:1}),garden:Bt("\uC790\uC5F0","\uC2DD\uBB3C\uC6D0",1500,10,"\uAFB8\uB9AC\uCC0C\uBC14\uC758 \uC720\uB9AC \uC628\uC2E4(2\xD72\uCE78). 8\uCE78 \uC548\uC774 \uCD08\uB85D \uC27C\uD130\uAC00 \uB418\uACE0 \uAD00\uAD11\uAC1D\uC774 \uC640\uC694.",{size:2,green:8,air:[2,5],tour:30,jobs:80,r:8,eco:1,lock:4}),school:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uD559\uAD50",400,30,"\uC18C\uB3C4\uC2DC\uAC00 \uB418\uBA74 \uD544\uC694\uD574\uC694. 7\uCE78 \uC548\uC758 \uC9D1\uC774 \uB2E4\uB140\uC694.",{acc:1,svc:["school",7],jobs:80,r:7,lv:1}),clinic:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uBCF4\uAC74\uC18C",500,35,"\uC18C\uB3C4\uC2DC\uAC00 \uB418\uBA74 \uD544\uC694\uD574\uC694. 8\uCE78 \uC548\uC758 \uC9D1\uC744 \uB3CC\uBD10\uC694.",{acc:1,svc:["health",8],jobs:80,r:8,lv:1}),fire:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC18C\uBC29\uC11C",450,35,"\uC911\uC18C\uB3C4\uC2DC\uAC00 \uB418\uBA74 \uD544\uC694\uD574\uC694. 9\uCE78 \uC548\uC758 \uBD88\uC744 \uAEBC\uC694.",{acc:1,svc:["safety",9],jobs:60,r:9,lv:2}),library:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uB3C4\uC11C\uAD00",400,20,"\uC911\uC18C\uB3C4\uC2DC\uAC00 \uB418\uBA74 \uBB38\uD654 \uC2DC\uC124\uC774 \uD544\uC694\uD574\uC694. 6\uCE78 \uC548\uC758 \uC9D1\uC774 \uCC3E\uC544\uC640\uC694.",{acc:1,svc:["culture",6],jobs:40,r:6,lv:2}),museum:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uBC15\uBB3C\uAD00",1200,40,"10\uCE78 \uC548\uC758 \uBB38\uD654 \uC2DC\uC124\uC774 \uB418\uACE0 \uAD00\uAD11\uAC1D\uC774 \uC640\uC694.",{acc:1,svc:["culture",10],tour:20,jobs:100,r:10,lv:2}),hall:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC2DC\uCCAD",1500,50,"2\xD72\uCE78. \uC2DC\uCCAD\uC774 \uC788\uC73C\uBA74 \uC870\uB840 \uC720\uC9C0\uBE44\uAC00 30% \uC904\uC5B4\uC694. \uD55C \uACF3\uC774\uBA74 \uB3FC\uC694.",{acc:1,size:2,jobs:800,use:8,lv:2}),hospital:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC885\uD569\uBCD1\uC6D0",2600,120,"2\xD72\uCE78. 16\uCE78 \uC548\uC758 \uC9D1\uC744 \uB3CC\uBCF4\uB294 \uD070 \uBCD1\uC6D0.",{acc:1,size:2,svc:["health",16],jobs:1200,use:15,r:16,lv:2}),univ:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uB300\uD559\uAD50",3e3,100,"2\xD72\uCE78. 16\uCE78 \uC548\uC774 \uBAA8\uB450 \uBC30\uC6C0\uD130\uAC00 \uB3FC\uC694.",{acc:1,size:2,svc:["school",16],jobs:1500,use:15,r:16,lv:3}),obs:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC804\uB9DD \uD0C0\uC6CC",2500,30,"\uB3C4\uC2DC\uB97C \uB0B4\uB824\uB2E4\uBCF4\uB294 \uB192\uC740 \uD0D1. \uAD00\uAD11\uAC1D\uC774 \uB9CE\uC774 \uC640\uC694.",{acc:1,tour:40,jobs:100,use:5,lv:3}),stadium:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uACBD\uAE30\uC7A5",4e3,150,"2\xD72\uCE78. 18\uCE78 \uC548\uC758 \uBB38\uD654 \uC2DC\uC124\uC774\uACE0 \uAD00\uAD11\uAC1D\uC774 \uC640\uC694.",{acc:1,size:2,svc:["culture",18],tour:30,jobs:500,use:25,r:18,lv:4}),opera:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uCCA0\uC0AC \uC624\uD398\uB77C \uADF9\uC7A5",2500,60,"\uAFB8\uB9AC\uCC0C\uBC14\uC758 \uBA85\uBB3C(2\xD72\uCE78). \uB3CC\uC744 \uCE90\uB358 \uACF3\uC5D0 \uC1E0 \uD30C\uC774\uD504\uC640 \uD22C\uBA85\uD55C \uC9C0\uBD95\uC73C\uB85C \uC9C0\uC740 \uADF9\uC7A5.",{acc:1,size:2,svc:["culture",12],tour:45,jobs:200,r:12,lock:6}),ecot:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC0DD\uD0DC \uD0C0\uC6CC",9e3,40,"2\xD72\uCE78. \uC232\uC744 \uB450\uB978 \uB3C4\uC2DC\uC758 \uC0C1\uC9D5. \uAE68\uB057\uD55C \uC804\uAE30 60, \uC77C\uC790\uB9AC 3,000.",{acc:1,size:2,tour:80,jobs:3e3,tj:.1,pw:60,cl:1,eco:1,lv:5})},ta=n=>typeof n=="string"&&Object.prototype.hasOwnProperty.call(St,n),Kr=[];for(let n in St){let t=Kr.find(e=>e[0]===St[n].g);t||Kr.push(t=[St[n].g,[]]),t[1].push(n)}var Bc=n=>!!(St[n]&&St[n].cap),ii={tree:{n:"\uB098\uBB34 \uC2EC\uAE30 \uC6B4\uB3D9",c:60,lv:0,d:"\uACF5\uC6D0\uACFC \uC232\uC774 \uACF5\uAE30\uB97C 30% \uB354 \uB9D1\uAC8C \uD574\uC694."},carfree:{n:"\uCC28 \uC5C6\uB294 \uB0A0",c:80,lv:0,d:"\uCC28\uB97C \uD0C0\uB294 \uC0AC\uB78C\uC774 15% \uC904\uC5B4\uC694."},swap:{n:"\uB179\uC0C9 \uAD50\uD658",c:100,lv:0,d:"\uC7AC\uD65C\uC6A9 \uC4F0\uB808\uAE30\uB97C \uBAA8\uC544 \uC624\uBA74 \uCC44\uC18C\uB85C \uBC14\uAFD4 \uC918\uC694. \uC7AC\uD65C\uC6A9 \uC2DC\uC124\uC774 30% \uB354 \uCC98\uB9AC\uD574\uC694."},filter:{n:"\uAD74\uB69D \uD544\uD130 \uC758\uBB34",c:150,lv:1,d:"\uACF5\uC7A5 \uC5F0\uAE30\uAC00 40% \uC904\uC5B4\uC694. \uACF5\uC7A5 \uC138\uAE08\uC740 10% \uC904\uC5B4\uC694."},fare:{n:"\uBC84\uC2A4 \uC694\uAE08 \uD560\uC778",c:150,lv:1,d:"\uC815\uB958\uC7A5 \uAC00\uAE4C\uC6B4 \uC9D1\uC774 \uBC84\uC2A4\uB97C \uB354 \uB9CE\uC774 \uD0C0\uC694."},roof:{n:"\uD0DC\uC591\uAD11 \uC9C0\uBD95",c:200,lv:2,d:"\uBAA8\uB4E0 \uC9D1\uC774 \uC9C0\uBD95\uC5D0 \uD0DC\uC591\uAD11\uC744 \uB2EC\uC544, \uD544\uC694\uD55C \uC804\uAE30\uC758 15%\uB97C \uC2A4\uC2A4\uB85C \uB9CC\uB4E4\uC5B4\uC694."},save:{n:"\uC5D0\uB108\uC9C0 \uC544\uB07C\uAE30",c:120,lv:2,d:"\uB3C4\uC2DC \uC804\uCCB4\uAC00 \uC804\uAE30\uB97C 12% \uB35C \uC368\uC694."},fest:{n:"\uB3C4\uC2DC \uCD95\uC81C",c:250,lv:3,d:"\uAD00\uAD11\uAC1D\uC774 30% \uB354 \uC624\uACE0 \uB3C4\uC2DC\uAC00 \uB354 \uC54C\uB824\uC838\uC694."}},wi=[[0,"\uC791\uC740 \uB3C4\uC2DC"],[1e4,"\uC18C\uB3C4\uC2DC"],[3e4,"\uC911\uC18C\uB3C4\uC2DC"],[7e4,"\uB3C4\uC2DC"],[15e4,"\uD070 \uB3C4\uC2DC"],[3e5,"\uB300\uB3C4\uC2DC"],[5e5,"\uC0DD\uD0DC \uC218\uB3C4"]],eM=n=>{let t=0;for(let e=0;e<wi.length;e++)n.peak>=wi[e][0]&&(t=e);return t},Sh={1:"\uC774\uC81C \uC9D1 \uAC00\uAE4C\uC774\uC5D0 \uD559\uAD50\uC640 \uBCF4\uAC74\uC18C\uAC00 \uC788\uC5B4\uC57C \uD558\uACE0, \uC4F0\uACE0 \uBC84\uB9B0 \uBB3C\uC744 \uAC70\uB974\uC9C0 \uC54A\uC73C\uBA74 \uAC15\uC774 \uB354\uB7EC\uC6CC\uC838\uC694.",2:"\uC774\uC81C \uC9D1 \uAC00\uAE4C\uC774\uC5D0 \uC18C\uBC29\uC11C\uC640 \uB3C4\uC11C\uAD00\xB7\uBC15\uBB3C\uAD00\uC774 \uC788\uC5B4\uC57C \uD574\uC694.",3:"\uD0C0\uC6CC\uD615 \uC544\uD30C\uD2B8\uC640 \uC624\uD53C\uC2A4 \uD0C0\uC6CC, \uC804\uCCA0\uC744 \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694. \uD070 \uB3C4\uC2DC\uB294 \uAD00\uB9AC\uBE44\uB3C4 \uB298\uC5B4\uB098\uC694.",4:"\uC8FC\uC0C1\uBCF5\uD569\uACFC \uC218\uC18C \uBC1C\uC804\uC18C\uB97C \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694.",5:"\uCD08\uACE0\uCE35 \uB808\uC9C0\uB358\uC2A4\uC640 \uC0DD\uD0DC \uD0C0\uC6CC\uB97C \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694.",6:"\uAC00\uC7A5 \uD070 \uB3C4\uC2DC\uAC00 \uB410\uC5B4\uC694."},wh={power:"\uC804\uAE30",job:"\uC77C\uC790\uB9AC",shop:"\uAC00\uAC8C",air:"\uACF5\uAE30",green:"\uCD08\uB85D \uC27C\uD130",trash:"\uC4F0\uB808\uAE30",traffic:"\uAD50\uD1B5",school:"\uD559\uAD50",health:"\uC758\uB8CC",safety:"\uC548\uC804",culture:"\uBB38\uD654"},hf={school:1,health:1,safety:2,culture:2},uf={power:3,job:3,shop:2,air:5,green:3,trash:2,traffic:3,school:2,health:2,safety:2,culture:2},Uc=["\uBD81\uC11C\uCABD \uC232","\uBD81\uCABD \uB4E4","\uBD81\uB3D9\uCABD \uD638\uC218","\uC11C\uCABD \uB4E4","\uCC98\uC74C \uB545","\uB3D9\uCABD \uB4E4","\uB0A8\uC11C\uCABD \uC232","\uB0A8\uCABD \uAC15\uAC00","\uB0A8\uB3D9\uCABD \uB4E4"],Fc=4,Dc=[{t:"\uB5A0\uB098\uB294 \uC0AC\uB78C\uC744 \uBD99\uC7A1\uC790",d:"\uB9E4\uB825 50 \uC774\uC0C1",ok:n=>n.attract>=50,r:300},{t:"\uC4F0\uB808\uAE30\uB97C \uC790\uC6D0\uC73C\uB85C",d:"\uC4F0\uB808\uAE30 \uC810\uC218 60",ok:n=>n.sc.waste>=60,r:400},{t:"\uC0AC\uB78C\uC774 \uBAA8\uC774\uB294 \uB3C4\uC2DC",d:"\uC778\uAD6C 1\uB9CC \uBA85",ok:n=>n.pop>=1e4,r:600},{t:"\uCC28 \uB300\uC2E0 \uBC84\uC2A4\uC640 \uC790\uC804\uAC70",d:"\uAD50\uD1B5 \uC810\uC218 50",ok:n=>n.sc.move>=50,r:600},{t:"\uAE68\uB057\uD55C \uC804\uAE30",d:"\uC5D0\uB108\uC9C0 \uC810\uC218 60",ok:n=>n.sc.energy>=60,r:800},{t:"\uAC15\uC744 \uB418\uC0B4\uB9AC\uC790",d:"\uC790\uC5F0 \uC810\uC218 70",ok:n=>n.sc.nature>=70,r:800},{t:"\uC0DD\uD0DC\uB3C4\uC2DC \uC778\uC99D",d:"\uC0DD\uD0DC \uC810\uC218 80 \xB7 \uC778\uAD6C 3\uB9CC \uBA85",ok:n=>n.eco>=80&&n.pop>=3e4,r:3e3},{t:"\uCC3E\uC544\uC624\uACE0 \uC2F6\uC740 \uB3C4\uC2DC",d:"\uAD00\uAD11\uAC1D 2,000\uBA85",ok:n=>n.st.tour>=2e3,r:2500},{t:"\uD0C4\uC18C \uC911\uB9BD \uB3C4\uC2DC",d:"\uD0C4\uC18C \uBC30\uCD9C 0 \uC774\uD558 \xB7 \uC778\uAD6C 5\uB9CC \uBA85",ok:n=>n.st.co2<=0&&n.pop>=5e4,r:5e3}],df=7,Ih=Dc.length;function oo(n){if(n<Dc.length)return Dc[n];let t=n-Dc.length,e=[7e4,1e5,15e4,2e5,3e5,4e5,5e5][t]||5e5+(t-6)*1e5;return{t:`${Bs(e)} \uC0DD\uD0DC\uB3C4\uC2DC`,d:`\uC0DD\uD0DC \uC810\uC218 75 \xB7 \uC778\uAD6C ${Bs(e)} \uBA85`,ok:i=>i.eco>=75&&i.pop>=e,r:Math.round(e/20)}}var Bs=n=>n>=1e4?(n%1e4?(n/1e4).toFixed(1):n/1e4)+"\uB9CC":n.toLocaleString("ko-KR");function nM(n){let t=n;return()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296}var Ae=(n,t)=>t*66+n,bn=[[0,1],[1,0],[0,-1],[-1,0]],iM=n=>((n/66|0)/22|0)*3+(n%66/22|0),$r=(n,t)=>!!n.own[iM(t)];function Th(n,t){if(n.own[t])return-1;let e=t%3,i=t/3|0,s=!1;for(let[r,a]of bn){let o=e+r,A=i+a;o>=0&&A>=0&&o<3&&A<3&&n.own[A*3+o]&&(s=!0)}return s?[3e3,6e3,1e4,16e3,24e3,34e3,46e3,6e4][n.own.reduce((r,a)=>r+a,0)-1]:-1}var Rh=Object.assign(Object.create(null),{road:3,cross:3,brt:3,rotary:2,ave:2,hwy:1}),ni=n=>!!Rh[n],or=n=>!!Rh[n]||n==="path",sM=n=>or(n)&&n!=="hwy",zc=n=>n==="park"||n==="wetland"||n==="play"||n==="bigpark"||n==="garden"||or(n);function Ar(n){let t={v:4,kind:n,mode:"class",name:"\uC6B0\uB9AC",ter:new Array(4356).fill(0),t:new Array(4356).fill(0),lv:new Array(4356).fill(0),res:new Array(4356).fill(0),sand:0,own:new Array(9).fill(0),pol:{},peak:0,lvl:0,money:n==="grey"?1500:2500,year:1,month:0,hist:[],mi:0,fin:{tax:0,up:0,grant:0},flood:0,moved:{in:0,out:0}};t.own[Fc]=1;let e=nM(7),i=22;for(let a=0;a<66;a++){let o=Math.round(i+15.5+1.8*Math.sin((a-i)*.5+.6)+Math.max(0,a-i-22)*.25-Math.max(0,i-a)*.2);for(let A=0;A<(a>i+22+8?3:2);A++)t.ter[Ae(o+A,a)]=1}for(let a=2;a<18;a++)for(let o=i+26;o<64;o++)Math.hypot((o-i-33.5)/1.4,a-9)<3.6+e()*.9&&(t.ter[Ae(o,a)]=1);for(let a=62;a<66;a++)for(let o=0;o<66;o++)a>63-Math.sin(o*.3)*.8&&(t.ter[Ae(o,a)]=1);let s=[[3,3],[19,4],[20,17],[4,19],[11,2],[20,10],[10,19]].map(([a,o])=>[a+i,o+i]);for(let a=0;a<60;a++)s.push([e()*66,e()*66]);for(let a=0;a<66;a++)for(let o=0;o<66;o++)if(!t.ter[Ae(o,a)]&&!(o>=i+1&&o<=i+14&&a>=i+5&&a<=i+17)){for(let[A,c]of s)if(Math.hypot(o-A,a-c)<2.3+e()*1.5&&e()<.85){t.ter[Ae(o,a)]=2;break}}let r=(a,o,A,c=0)=>{let l=Ae(o+i,A+i);t.t[l]=a,t.res[l]=c,t.ter[l]===2&&(t.ter[l]=0)};if(n==="grey"){for(let a=2;a<=14;a++)r("road",a,11);for(let a=6;a<=16;a++)r("road",7,a);[[3,10],[4,10],[5,10],[3,12],[4,12],[5,12],[6,13],[8,14]].forEach(a=>r("house",a[0],a[1],130)),r("villa",6,10,400),r("villa",6,12,400),r("slab",8,10,1150),r("slab",9,10,1100),r("slab",8,9,1050),r("shop",8,12),r("shop",9,12),r("shop",6,9),r("factory",12,10),r("factory",13,10),r("dump",14,12),r("coal",8,7),r("bus",8,13)}else for(let a=4;a<=12;a++)r("road",a,11);return t}function cr(n){let{t,lv:e,ter:i,res:s}=n,r=n.pol||{},a=n.lvl||0,o=new Float32Array(4356),A=new Float32Array(4356),c=new Int16Array(4356).fill(-1),l=new Array(4356).fill(null),u=new Uint8Array(4356),h=new Uint8Array(4356),d=new Uint8Array(4356),g=new Float32Array(4356),_=new Uint8Array(4356),p=new Uint8Array(4356),f=new Uint8Array(4356),y=new Uint8Array(4356),I=new Uint8Array(4356),b={school:new Uint8Array(4356),health:new Uint8Array(4356),safety:new Uint8Array(4356),culture:new Uint8Array(4356)},R=ot=>{for(let zt=0;zt<66;zt++)for(let Ft=0;Ft<66;Ft++)ot(Ft,zt,Ae(Ft,zt))},S=(ot,zt,Ft,Yt)=>{let vt=Math.ceil(Ft);for(let x=-vt;x<=vt;x++)for(let P=-vt;P<=vt;P++){let V=ot+P,F=zt+x;if(V<0||F<0||V>=66||F>=66)continue;let z=Math.hypot(P,x);z<=Ft&&Yt(Ae(V,F),z)}},m={},E=0;R((ot,zt,Ft)=>{for(let[vt,x]of bn){let P=ot+vt,V=zt+x;P>=0&&V>=0&&P<66&&V<66&&sM(t[Ae(P,V)])&&(u[Ft]=1)}let Yt=t[Ft];Yt&&St[Yt]&&(m[Yt]=(m[Yt]||0)+1),i[Ft]!==1&&(Yt||$r(n,Ft))&&S(ot,zt,2,(vt,x)=>{i[vt]===1&&(h[Ft]=1,x<1.2&&(d[Ft]=1))}),i[Ft]===2&&!Yt&&($r(n,Ft)&&E++,S(ot,zt,3,vt=>{f[vt]=1}))});for(let ot=0;ot<4356;ot++){let zt=St[t[ot]];zt&&zt.size===2&&!u[ot]&&(u[ot+1]||u[ot+66]||u[ot+66+1])&&(u[ot]=1)}let B=1+Math.min(.3,(m.lab||0)*.1),L=1-Math.min(.6,(m.ev||0)*.08),D=r.filter?.6:1,O=r.tree?1.3:1,q=(ot,zt,Ft,Yt)=>S(ot,zt,Yt,(vt,x)=>{o[vt]+=Ft*(1-x/(Yt+1))}),C=0,Y=0,j=0,Z=0,rt=0,J=0,it=0,at=0,Ct=0,qt=0,tt=0,wt=0,Nt=0,kt=0,Et=0,ne=0,Ze=200,Qt=0,me=0,_e=0,he=0,rn=0,We=0,vn=0,Fe=0,Hn=-1,en=[],an=[];R((ot,zt,Ft)=>{let Yt=t[Ft],vt=St[Yt];if(vt){if(Et+=vt.up,vt.acc&&!u[Ft]){wt++,Hn<0&&(Hn=Ft),vt.cap&&an.push(Ft);return}if(vt.cap){let x=s[Ft],P=x*.01*(vt.ef||1);C+=x,Y+=vt.cap,rt+=P,it+=x*.01,an.push(Ft),r.roof&&(j+=P*.15,Z+=P*.15),vt.cap>=2e3&&rn++}if(J+=vt.jobs||0,rt+=vt.use||0,it+=vt.trash||0,Qt+=vt.co2||0,vt.pw)if(Yt==="bio")We+=vt.pw*B;else if(Yt==="burn")vn+=vt.pw;else{let x=vt.pw*(vt.cl?B:1);j+=x,vt.cl&&(Z+=x)}if(at+=vt.rec||0,Ct+=vt.bioc||0,qt+=vt.burn||0,tt+=vt.dumpc||0,Nt+=vt.wcap||0,ne+=vt.tour||0,Ze+=vt.beds||0,vt.shopR&&(kt+=vt.jobs*12,S(ot,zt,vt.shopR,x=>{y[x]=1})),vt.pol&&q(ot,zt,vt.pol[0]*(Yt==="factory"?D:1),vt.pol[1]),vt.riv&&h[Ft]&&me++,vt.wet&&h[Ft]&&_e++,vt.air&&en.push([ot,zt,vt.air[0]*O,vt.air[1]]),vt.green&&S(ot,zt,vt.green,x=>{f[x]=1}),vt.svc&&S(ot,zt,vt.svc[1],x=>{b[vt.svc[0]][x]=1}),vt.tr)if(Yt==="bike")S(ot,zt,vt.tr[1],x=>{_[x]=1});else{let x=Yt==="bus"&&r.fare?.5:vt.tr[0];S(ot,zt,vt.tr[1],P=>{g[P]<x&&(g[P]=x)}),he++}Yt==="path"?S(ot,zt,2,x=>{p[x]=1}):Yt==="cross"?S(ot,zt,2,x=>{I[x]=1}):Yt==="brt"&&(S(ot,zt,3,x=>{g[x]<.45&&(g[x]=.45)}),++Fe%5===1&&he++)}}),r.swap&&(at*=1.3);let nn=it,ln=Math.min(it*.3,Ct);nn-=ln;let U=Math.min(nn,at);nn-=U;let Mn=Math.min(nn,qt);nn-=Mn;let Ne=Math.min(nn,tt);nn-=Ne;{let ot=Ct?We*ln/Ct:0;j+=ot+(qt?vn*Mn/qt:0),Z+=ot}rt*=(n.heat?1.25:1)*(r.save?.88:1);let Ie=rt?Math.min(1,j/rt):1,gt=C*.5,Ge=gt?Math.min(1,J/gt):1,Ht=nn,$t=it?(it-Ht)/it:1,w=a>=1&&C>0?Math.max(0,1-Nt/C):0;me=Math.max(0,me+w*2-_e*.35);let M=new Int32Array(4356).fill(-1),G=[];R((ot,zt,Ft)=>{if(ni(t[Ft]))for(let[Yt,vt]of bn){let x=ot+Yt,P=zt+vt;if(x<0||P<0||x>=66||P>=66)continue;let V=Ae(x,P),F=St[t[V]==="#"?t[e[V]]:t[V]];if(F&&F.jobs>=40&&(!F.acc||u[t[V]==="#"?e[V]:V])){M[Ft]=0,G.push(Ft);break}}});for(let ot=0;ot<G.length;ot++){let zt=G[ot],Ft=zt%66,Yt=zt/66|0;for(let[vt,x]of bn){let P=Ft+vt,V=Yt+x;if(P<0||V<0||P>=66||V>=66)continue;let F=Ae(P,V),z=Rh[t[F]];z&&(M[F]<0||M[zt]+z<M[F])&&(M[F]=M[zt]+z,G.push(F))}}let At=ot=>{let zt=t[ot];if(zt==="rotary"||zt==="hwy")return St[zt].rc;let Ft=ot%66,Yt=ot/66|0,vt=0;for(let[x,P]of bn){let V=Ft+x,F=Yt+P;V>=0&&F>=0&&V<66&&F<66&&ni(t[Ae(V,F)])&&vt++}return St[zt].rc*(vt>=3?.7:1)},nt=new Array(4356).fill(null),ft=new Float32Array(4356),Mt=new Uint8Array(4356),K=r.carfree?.85:1,$=0,pt=0,N=0;for(let ot of an){if(!u[ot])continue;let zt=ot%66,Ft=ot/66|0,Yt=Math.min(.9,g[ot]+Math.min(.3,_[ot]*.15+p[ot]*.2+I[ot]*.08)),vt=1-(1-Yt)*K;ft[ot]=vt;let x=s[ot];$+=x,pt+=x*vt;let P=x*(1-vt);N+=P;let V=-1;for(let[dt,Tt]of St[t[ot]].size===2?[[0,0],[1,0],[0,1],[1,1]]:[[0,0]])for(let[mt,yt]of bn){let Lt=zt+dt+mt,Jt=Ft+Tt+yt;if(Lt<0||Jt<0||Lt>=66||Jt>=66)continue;let se=Ae(Lt,Jt);ni(t[se])&&M[se]>=0&&(V<0||M[se]<M[V])&&(V=se)}if(V<0){Yt<.5&&(Mt[ot]=1);continue}let F=[V],z=V;for(let dt=0;M[z]>0&&dt<400;dt++){let Tt=z%66,mt=z/66|0,yt=-1;for(let[Lt,Jt]of bn){let se=Tt+Lt,Pt=mt+Jt;if(se<0||Pt<0||se>=66||Pt>=66)continue;let ce=Ae(se,Pt);ni(t[ce])&&M[ce]>=0&&M[ce]<M[z]&&(yt<0||M[ce]<M[yt])&&(yt=ce)}if(yt<0)break;F.push(yt),z=yt}nt[ot]=F;for(let dt of F)A[dt]+=P}let et=0,X=new Float32Array(4356);R((ot,zt,Ft)=>{if(A[Ft]>0){let Yt=X[Ft]=A[Ft]/At(Ft);Yt>1&&et++,q(ot,zt,Math.min(2,Yt*1.1)*L,2)}});let xt=o.slice();for(let[ot,zt,Ft,Yt]of en)S(ot,zt,Yt,vt=>{o[vt]-=Ft});R((ot,zt,Ft)=>{i[Ft]===2&&!t[Ft]&&S(ot,zt,2.5,Yt=>{o[Yt]-=.5*O})});for(let ot=0;ot<4356;ot++){let zt=xt[ot]*.5;o[ot]<zt&&(o[ot]=zt)}let lt={};for(let ot in wh)lt[ot]=0;let ut={school:0,health:0,safety:0,culture:0},Ut=0,oe=0,ct=0,Ot=0,ae=0;for(let ot of an){if(!u[ot]){c[ot]=0,l[ot]=["road"];continue}let zt=St[t[ot]],Ft=1-Math.min(1,o[ot]/3),Yt=0;if(nt[ot])for(let z of nt[ot])Yt=Math.max(Yt,X[z]);let vt={power:Ie,job:Mt[ot]?Math.min(Ge,.3):Ge,shop:y[ot],air:Ft,green:f[ot],trash:$t,traffic:1-Math.min(1,Math.max(0,Yt-.9))};for(let z in hf)a>=hf[z]&&(vt[z]=b[z][ot]);let x=0,P=0,V=[],F=s[ot];for(let z in vt)x+=vt[z]*uf[z],P+=uf[z],vt[z]<(z==="power"?.95:.6)&&(V.push(z),lt[z]+=F);c[ot]=Math.max(0,Math.min(100,Math.round(x/P*100)+(zt.q||0))),l[ot]=V,ae+=c[ot],Ut+=c[ot]*F,oe+=Ft*F,f[ot]&&(ct+=F),Ot+=Math.min(1.5,Yt)*F;for(let z in ut)ut[z]+=b[z][ot]*F}let bt=0;R((ot,zt,Ft)=>{if(d[Ft]){let Yt=t[Ft]==="#"?t[e[Ft]]:t[Ft];Yt&&!zc(Yt)&&bt++}});let ve=Math.round(Math.max(0,Math.min(100,100-34*me-6*bt))),Re=(ot,zt)=>zt?Math.round(ot/zt*100):0,Rn={air:Math.round(C?oe/C*100:100-Math.min(100,rM(o)*60)),energy:Math.round(rt?Math.min(1,Z/Math.max(rt,j))*Ie*100:0),move:Re(pt,$),waste:Re(U+ln+Mn*.5,it),nature:Math.round(.6*(C?ct/C*100:50)+.4*ve)},gs=Math.round((Rn.air+Rn.energy+Rn.move+Rn.waste+Rn.nature)/5),xs=C?Math.round(Ut/C):an.length?Math.round(ae/an.length):50,Bo=Math.round(Math.min(1,(J+100)/(gt+100))*100),pa=Math.round(Math.min(100,ne*.45*(r.fest?1.3:1)+a*6)),ma=Math.round(.45*xs+.3*gs+.15*Bo+.1*pa),Ri=Math.round(Math.min(ne*(.4+.6*gs/100)*40*(r.fest?1.3:1),Ze)),ga=Math.round(Qt+N*.004*L-E*.6-(m.park||0)*.8-(m.bigpark||0)*8-(m.fapt||0)*2),Uo=(J?Math.min(1,gt/J):0)*Ie,vr=C*.16+Ri*.08;R((ot,zt,Ft)=>{let Yt=t[Ft],vt=St[Yt];!vt||!vt.tj||vt.acc&&!u[Ft]||(vr+=vt.jobs*vt.tj*1.4*Uo*(Yt==="factory"&&r.filter?.9:1))});let Zs=C*.07*Math.min(1,C/25e4);Et+=Zs;let xa=(m.hall?.7:1)*(1+C/4e4);for(let ot in r)r[ot]&&ii[ot]&&(Et+=ii[ot].c*xa);let va=Math.round(gs/100*(200+C*.025)),ts=ot=>Math.max(0,Math.min(1,ot)),cl={res:ts(Y?1-(Y-C)/(C*.25+600):1),com:ts(C/(kt+1)-.6),ind:ts((gt-J)/(J*.3+300))},Fo={pop:C,attract:ma,happy:xs,eco:gs,job:Math.round(Ge*100),school:Re(ut.school,C),health:Re(ut.health,C),safety:Re(ut.safety,C),culture:Re(ut.culture,C),clean:Re(Math.min(Z,rt),Math.max(rt,j)),recycle:Re(U+ln,it),green:Re(ct,C),river:ve,transit:Rn.move,jam:C?Math.min(100,Math.round(Ot/C*100)):0,co2:ga,tour:Ri,tall:rn,net:Math.round(vr-Et+va)};return{P:o,load:A,cong:X,hap:c,fail:l,access:u,river:d,nearWater:h,red:ft,routes:nt,cov:b,homes:an,pop:C,room:Y,supply:j,clean:Z,demand:rt,powerR:Ie,jobs:J,workers:gt,jobR:Ge,trash:it,recycled:U,bioed:ln,burned:Mn,dumped:Ne,left:Ht,trashR:$t,care:Math.round(Zs),lost:Hn,bioNow:Math.round(Ct?We*ln/Ct:0),burnNow:Math.round(qt?vn*Mn/qt:0),trips:$,green:pt,carTrips:N,jam:et,busN:he,noAccess:wt,riverBad:me,builtRiver:bt,riverScore:ve,sewage:w,sc:Rn,eco:gs,prob:lt,dem:cl,L:a,st:Fo,cnt:m,live:xs,jobScore:Bo,fame:pa,attract:ma,polK:xa,happy:xs,tax:Math.round(vr),up:Math.round(Et),grant:va}}function rM(n){let t=0;for(let e=0;e<n.length;e++)t+=n[e];return t/n.length}function ff(n){n.heat=n.month===7&&n.year>=3&&n.year%2===1?1:0;let t=cr(n),e=[],{t:i,res:s}=n,r=[],a=n.month===2&&n.year>=2&&t.sc.air<40,o=0,A=0,c=0;for(let u of t.homes){let h=t.hap[u],d=t.fail[u]||[],g=h<45?(45-h)/45*.08+.01:0;t.attract<40&&(g+=(40-t.attract)/40*.03),n.heat&&d.includes("green")&&(g+=.02,A++),a&&d.includes("air")&&(g+=.02,c++);let _=Math.min(s[u],Math.round(s[u]*g));_>0&&(s[u]-=_,o+=_,r.push([u,-_]))}let l=0;if(t.attract>=46){let u=Math.max(0,Math.min(1,((t.jobs+200)/(t.workers+200)-.75)/.25)),h=Math.round((t.attract-44)/56*(t.pop*.03+220)*u),d=[],g=0;for(let _ of t.homes){let p=St[i[_]].cap-s[_],f=t.hap[_];if(p>0&&f>=52&&t.access[_]){let y=p*(f-45);d.push([_,p,y]),g+=y}}for(let[_,p,f]of d){let y=Math.min(p,Math.round(h*f/g));y>0&&(s[_]+=y,l+=y,r.push([_,y]))}}if(n.moved.in+=l,n.moved.out+=o,r.sort((u,h)=>Math.abs(h[1])-Math.abs(u[1])),e.push({k:"move",inn:l,out:o,top:r.slice(0,6)}),n.heat&&e.push({k:"heat",n:A,dark:t.supply<t.demand}),a&&e.push({k:"dust",n:c}),n.money+=(t.tax-t.up+t.grant)/12,n.money<-300&&!n.aid&&(n.aid=1,n.money+=800,e.push({k:"aid"})),n.fin.tax+=t.tax/12,n.fin.up+=t.up/12,n.fin.grant+=t.grant/12,n.month++,n.heat=0,n.month===7&&n.year>=2){let u=[];for(let h=0;h<4356;h++){let d=i[h];St[d]&&!zc(d)&&(t.river[h]||St[d].size===2&&(t.river[h+1]||t.river[h+66]||t.river[h+66+1]))&&(u.push(h),St[d].cap&&(s[h]=Math.round(s[h]*.8)))}n.money-=u.length*80,n.flood=u.length,e.push({k:"flood",hit:u})}if(n.month===10&&t.L>=2){let u=t.homes.filter(h=>s[h]>0&&!t.cov.safety[h]);if(u.length){let h=u[(n.year*7919+u.length*31)%u.length];s[h]=Math.round(s[h]*.7),n.money-=150,e.push({k:"fire",i:h})}}return n.peak=Math.max(n.peak||0,t.pop+l-o),{a:t,ev:e,...aM(n,t)}}function aM(n,t){let e=[];for(let r=0;r<6&&oo(n.mi).ok(t);r++)n.money+=oo(n.mi).r,e.push(oo(n.mi)),n.mi++;let i=n.lvl||0,s=eM(n);return n.lvl=s,{done:e,levelUp:s>i?s:0}}function pf(n){let t=cr(n),e={y:n.year,eco:t.eco,pop:t.pop,attract:t.attract,happy:t.happy,sc:t.sc,st:t.st,moved:n.moved,fin:{tax:Math.round(n.fin.tax),up:Math.round(n.fin.up),grant:Math.round(n.fin.grant)},flood:n.flood};return n.hist.push(e),n.hist.length>60&&n.hist.shift(),n.year++,n.month=0,n.fin={tax:0,up:0,grant:0},n.flood=0,n.moved={in:0,out:0},n.money=Math.round(n.money),{a:t,rec:e}}var Ch=(n,t,e)=>St[n]&&St[n].size===2?[[t,e],[t+1,e],[t,e+1],[t+1,e+1]]:[[t,e]],Ao=(n,t)=>{let e=St[t];return n.sand?"":e.lock&&n.mi<e.lock?`\uB3C4\uC804 ${e.lock}\uB2E8\uACC4\uB97C \uAE68\uBA74 \uC5F4\uB824\uC694`:e.lv&&(n.lvl||0)<e.lv?`'${wi[e.lv][1]}'\uAC00 \uB418\uBA74 \uC5F4\uB824\uC694 (\uC778\uAD6C ${Bs(wi[e.lv][0])} \uBA85)`:""};function Oc(n,t,e,i){if(!(e>=0&&i>=0&&e<66&&i<66)||t!=="doze"&&!ta(t))return"\uC9C0\uC744 \uC218 \uC5C6\uC5B4\uC694";let s=Ae(e,i),r=n.t[s];if(!$r(n,s))return"\uC544\uC9C1 \uC6B0\uB9AC \uB545\uC774 \uC544\uB2C8\uC5D0\uC694. \uB545\uC744 \uBA3C\uC800 \uC0AC\uC694";if(t==="doze")return r||n.ter[s]===2?0:"\uCE58\uC6B8 \uAC83\uC774 \uC5C6\uC5B4\uC694";let a=St[t],o=Ao(n,t);if(o)return o;for(let[A,c]of Ch(t,e,i)){if(A>=66||c>=66)return"\uC790\uB9AC\uAC00 \uBAA8\uC790\uB77C\uC694";let l=Ae(A,c);if(!$r(n,l))return"\uC6B0\uB9AC \uB545 \uC548\uC5D0 \uC9C0\uC5B4\uC57C \uD574\uC694";if(n.t[l])return a.size===2?"2\xD72\uCE78\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC57C \uD574\uC694":"\uC774\uBBF8 \uBB34\uC5B8\uAC00 \uC788\uC5B4\uC694";if(n.ter[l]===1&&!or(t))return"\uBB3C \uC704\uC5D0\uB294 \uB2E4\uB9AC(\uAE38)\uB9CC \uB193\uC744 \uC218 \uC788\uC5B4\uC694"}if(t==="tree"&&n.ter[s]===2)return"\uC774\uBBF8 \uC232\uC774\uC5D0\uC694";if(a.wtr){let A=0;for(let[c,l]of bn){let u=e+c,h=i+l;u>=0&&h>=0&&u<66&&h<66&&n.ter[Ae(u,h)]===1&&(A=1)}if(!A)return"\uBB3C \uBC14\uB85C \uC606\uC5D0\uB9CC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694"}return n.money<Vc(n,t,s)?"\uB3C8\uC774 \uBAA8\uC790\uB77C\uC694":0}function Vc(n,t,e){return t==="doze"?n.t[e]?0:10:St[t].c*(n.ter[e]===1?3:1)+(n.ter[e]===2&&t!=="tree"?10:0)}function mf(n,t,e,i){let s=Ae(e,i);if(n.money-=Vc(n,t,s),t==="tree")return n.ter[s]=2,[s];let r=[];for(let[a,o]of Ch(t,e,i)){let A=Ae(a,o);n.ter[A]===2&&(n.ter[A]=0),n.t[A]="#",n.lv[A]=s,n.res[A]=0,r.push(A)}return n.t[s]=t,n.lv[s]=0,r}function lr(n,t){return n.t[t]==="#"?n.lv[t]:t}function gf(n,t,e,i){let s=lr(n,Ae(t,e)),r=n.t[s];if(!r)return n.money-=10,n.ter[s]=0,[s];i&&(n.money+=St[r].c*(n.ter[s]===1?3:1));let a=[];for(let[o,A]of Ch(r,s%66,s/66|0)){let c=Ae(o,A);n.t[c]=0,n.lv[c]=0,n.res[c]=0,a.push(c)}return a}var Xe=Math.PI,Gc=new Rt;function Hi(n,t,e=0,i=0,s=0,r=0,a=0,o=0){r&&n.rotateX(r),o&&n.rotateZ(o),a&&n.rotateY(a),n.translate(e,i,s);let A=n.index?n.toNonIndexed():n;return{p:A.attributes.position.array,n:A.attributes.normal.array,c:t,f:[0,0,0]}}var vf=n=>{let t=n.toNonIndexed();return t.computeVertexNormals(),t},v=(n,t,e,i,s,r,a,...o)=>Hi(new Di(n,t,e),i,s,r,a,...o),st=(n,t,e,i,s,r,a,o,...A)=>Hi(new Bi(n,t,e,i),s,r,a,o,...A),ki=(n,t,e,i,s,r,a,...o)=>Hi(new kr(n,t,e),i,s,r,a,...o),co=(n,t,e,i,s,r,a=Xe/4)=>Hi(vf(new kr(n,t,4)),e,i,s+t/2,r,0,a),Vn=(n,t,e,i,s,r,a,o=0)=>{let A=new Bi(1,1,e,3);return A.rotateX(-Xe/2),A.scale(n/1.732,t/1.5,1),A.translate(0,t/3,0),Hi(vf(A),i,s,r,a,0,o)},Wt=(n,t,e,i,s,r=1)=>{let a=new $s(n,1);return a.scale(1,r,1),Hi(a,t,e,i,s)},kc=(n,t,e,i,s,r,a=0)=>Hi(new Bi(n,n,t,10,1,!1,0,Xe),e,i,s,r,0,a,Xe/2),hi=(n,t,e,i,s,r,a,o=0)=>Hi(new Bi(n,n,t,e),i,s,r,a,0,o,Xe/2),Gi=(n,t,e,i,s,r,a=1)=>{let o=new ka(n,t,6,20);return o.rotateX(Xe/2),o.scale(1,a,1),Hi(o,e,i,s,r)},Vt=(n,t=1)=>(n.f=[t,0,0],n),sn=n=>(n.f=[0,1,0],n),Gt=(n,t=1)=>(n.f=[0,0,t],n),ui=(n,t)=>{for(let e of n)for(let i=1;i<e.p.length;i+=3)e.p[i]+=t;return n},Xt=(n,t,e=1,i=4168523)=>[st(.03*e,.04*e,.16*e,5,8018490,n,.08*e,t),sn(ki(.15*e,.3*e,6,i,n,.3*e,t)),sn(ki(.11*e,.24*e,6,i,n,.46*e,t))],Zt=(n,t,e=1,i=5814362)=>[st(.025*e,.03*e,.14*e,5,8018490,n,.07*e,t),sn(Wt(.14*e,i,n,.24*e,t,.9))],de=(n,t,e,i,s)=>Vt(v(n,t,.012,9425136,e,i,s)),Ph=(n,t,e,i,s)=>Vt(v(.012,t,n,9425136,e,i,s)),Ke=(n,t=8833386)=>Gt(v(n,.02,n,t,0,.01,0)),$e=(n,t,e)=>{let i=[];for(let s=0;s<t;s++)for(let r=0;r<n;r++)i.push(...[].concat(e(r,s)));return i},Kt=(n,t)=>$e(n,1,t),Se=(n,t,e)=>[st(.022,.03,.1,6,e,n,.08,t),Wt(.028,16769213,n,.155,t)],Tn=(n,t,e,i,s,r=0,a=0,o=0,A=Math.round(e/.17))=>[Vt(v(n-.04,e,t-.04,s,r,o+e/2,a),.5),...Kt(A+1,c=>v(n,.025,t,i,r,o+c*e/A,a)),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([c,l])=>v(.04,e,.04,i,r+c*(n/2-.02),o+e/2,a+l*(t/2-.02)))],oM=16250094,xf=16773590,Nh=12577271,Ce=9080728,di=4869975,Je=14275264,Lh=13134154,Be={housea:[v(.46,.3,.42,xf,0,.15,-.05),Gt(co(.4,.24,14243903,0,.3,-.05),.75),v(.07,.14,.07,11883067,.12,.46,-.12),v(.1,.16,.02,9067066,0,.08,.165),de(.1,.1,-.14,.18,.165),de(.1,.1,.14,.18,.165),Ke(.8),...Zt(.28,.28,.7),v(.82,.05,.02,16117728,0,.04,.4)],houseb:[v(.5,.28,.34,16049096,-.04,.14,-.1),Gt(Vn(.42,.2,.56,6127518,-.04,.28,-.1,Xe/2),.75),v(.26,.24,.3,16049096,.14,.12,.12),Gt(Vn(.36,.16,.34,6127518,.14,.24,.12),.75),v(.09,.15,.02,7031346,.14,.075,.275),de(.1,.09,-.16,.16,.075),de(.1,.09,-.02,.16,.075),Ke(.8),...Xt(-.3,.28,.7),v(.02,.06,.8,16117728,-.4,.04,0)],hanok:[v(.6,.06,.46,12564650,0,.04,-.04),v(.5,.2,.34,16447210,0,.17,-.04),...[-.24,-.08,.08,.24].map(n=>v(.025,.2,.025,7031346,n,.17,.135)),Gt(Vn(.62,.17,.74,4015180,0,.27,-.04,Xe/2),.8),v(.76,.025,.05,3093820,0,.44,-.04),de(.1,.1,-.16,.17,.135),v(.1,.14,.02,14272410,.16,.14,.135),Ke(.84,14272410),...Zt(-.32,.32,.6),Wt(.05,9071178,.3,.05,.3),Wt(.05,7031346,.22,.05,.34)],housec:[v(.56,.5,.5,16771e3,0,.25,-.04),Gt(co(.47,.26,4161471,0,.5,-.04),.75),v(.6,.02,.12,14209732,0,.27,.26),v(.12,.18,.02,9067066,0,.09,.215),...$e(3,2,(n,t)=>t||n!==1?de(.12,.1,-.17+n*.17,.16+t*.22,.215):[]),Ke(.82),...Zt(-.3,.3,.7),...Zt(.31,.3,.6,15044528)],villab:[v(.5,.52,.46,15331058,0,.26,-.06),Gt(Vn(.58,.24,.52,5214058,0,.52,-.06,Xe/2),.75),v(.5,.03,.14,14209732,0,.28,.23),...[-.24,0,.24].map(n=>v(.02,.1,.02,di,n,.34,.29)),v(.5,.015,.015,di,0,.39,.29),...$e(3,2,(n,t)=>t||n!==0?de(.11,.11,-.16+n*.16,.15+t*.24,.175):[]),v(.11,.18,.02,7031346,-.16,.09,.175),Ke(.82),...Xt(.3,.32,.65),v(.14,.08,.22,14239787,-.3,.06,.3)],villaa:[v(.6,.66,.5,Lh,0,.33,-.04),Gt(v(.64,.04,.54,14209732,0,.68,-.04),.8),st(.07,.07,.1,8,5086688,.16,.76,-.14),...$e(3,3,(n,t)=>[de(.12,.11,-.19+n*.19,.15+t*.2,.215),v(.14,.02,.03,16117728,-.19+n*.19,.085+t*.2,.225)]),v(.1,.12,.1,16117728,-.22,.76,.1),Ke(.84,13620932),...Zt(.34,.34,.6),...Zt(-.34,.34,.6,16765503)],fapta:[v(.6,1.9,.56,oM,0,.95,-.03),Gt(v(.66,.04,.62,6271567,0,1.92,-.03)),...ui(Xt(-.12,-.08,.8),1.93),...ui(Zt(.16,.08,.7),1.93),...ui(Zt(-.2,.14,.5,9425003),1.93),...Kt(9,n=>[de(.13,.1,-.18,.2+n*.2,.255),de(.13,.1,0,.2+n*.2,.255),de(.13,.1,.18,.2+n*.2,.255),v(.24,.02,.12,14209732,n%2?.2:-.2,.13+n*.2,.3),sn(Wt(.075,n%3?4168523:5814362,n%2?.2:-.2,.2+n*.2,.31)),sn(v(.03,.12,.3,4891994,n%2?-.31:.31,.2+n*.2,0))]),v(.14,.14,.02,7031346,0,.07,.255),Ke(.86,13620932),...Zt(.34,.36,.6),...Zt(-.34,.36,.6)],faptb:[v(.66,.7,.6,15659764,0,.35,0),v(.52,.7,.48,15659764,0,1.05,0),v(.38,.6,.36,15659764,0,1.7,0),Gt(v(.42,.04,.4,6271567,0,2.02,0)),...ui(Xt(0,0,.7),2.03),...[[.33,.7,.3],[.26,1.4,.24]].flatMap(([n,t,e])=>[sn(v(n*2+.06,.05,.07,4891994,0,t+.03,e+.02)),sn(v(.07,.05,e*2+.06,5814362,n+.02,t+.03,0)),sn(Wt(.07,4168523,-n,t+.08,e)),sn(Wt(.07,4168523,n,t+.08,-e))]),...Kt(3,n=>$e(3,1,t=>de(.14,.12,-.2+t*.2,.16+n*.2,.305))),...Kt(3,n=>$e(3,1,t=>de(.11,.12,-.15+t*.15,.86+n*.2,.245))),...Kt(3,n=>$e(2,1,t=>de(.11,.11,-.08+t*.16,1.52+n*.18,.185))),Ke(.9,13620932),...Zt(.38,.38,.6),...Zt(-.38,.38,.6,16752587)],shopa:[v(.66,.34,.5,16765286,0,.17,-.06),Gt(v(.7,.05,.54,15167313,0,.365,-.06),.7),v(.66,.03,.2,15883348,0,.3,.27,.35),Vt(v(.3,.16,.02,16775920,0,.47,.19)),de(.2,.15,-.18,.14,.195),de(.2,.15,.18,.14,.195),v(.1,.18,.02,9067066,0,.09,.195),v(.84,.02,.84,Je,0,.01,0),v(.1,.1,.1,16752451,.3,.07,.33),v(.1,.1,.1,10216804,-.3,.07,.33)],shopb:[v(.62,.4,.48,16763350,0,.2,-.08),Gt(v(.66,.04,.52,16448250,0,.42,-.08),.7),...Kt(5,n=>v(.13,.025,.22,n%2?16448250:16743074,-.26+n*.13,.31,.26,.4)),Vt(st(.1,.1,.03,12,16774084,0,.56,.1,Xe/2)),v(.02,.12,.02,di,0,.46,.1),de(.4,.16,0,.15,.165),v(.84,.02,.84,Je,0,.01,0),...Zt(.34,.34,.5,16743074),st(.05,.05,.1,8,9067066,-.3,.06,.32),sn(Wt(.08,5814362,-.3,.16,.32))],shopc:[v(.7,.32,.5,16448759,0,.16,-.06),Gt(v(.74,.06,.54,2792847,0,.35,-.06),.7),Vt(v(.7,.08,.02,16774084,0,.34,.215)),de(.56,.2,0,.13,.195),v(.02,.22,.02,di,0,.13,.2),v(.84,.02,.84,Je,0,.01,0),v(.16,.18,.12,15087942,.3,.1,.32),v(.1,.12,.1,5086688,-.32,.07,.32),v(.2,.1,.14,13225168,.2,.43,-.14)],market:[v(.9,.02,.9,Je,0,.01,0),Gt(kc(.3,.84,14243903,0,.26,-.08),.7),v(.84,.26,.04,xf,0,.13,-.36),...[-.36,-.12,.12,.36].map(n=>v(.03,.26,.03,7031346,n,.13,.2)),...Kt(4,n=>[v(.16,.1,.14,[16752451,10216804,16765503,15087942][n],-.3+n*.2,.07,.06),v(.18,.02,.2,[5086688,16448250,16743074,5086688][n],-.3+n*.2,.2,.08,.25)]),...Kt(3,n=>v(.14,.08,.12,[9425003,16743074,15919438][n],-.24+n*.24,.05,.36)),...Se(.3,.3,5086688),...Se(-.34,.3,16752451)],officea:[v(.6,.8,.54,7317718,0,.4,0),...Kt(5,n=>[Vt(v(.56,.08,.012,12577271,0,.14+n*.15,.275)),Vt(v(.012,.08,.5,12577271,.305,.14+n*.15,0)),v(.62,.02,.56,15331058,0,.21+n*.15,0)]),v(.64,.04,.58,15331058,0,.82,0),v(.2,.08,.2,13225168,.1,.88,-.1),v(.3,.16,.06,15331058,0,.08,.3),v(.9,.02,.9,Je,0,.01,0),...Xt(-.36,.36,.6),...Xt(.36,.36,.6)],officeb:[v(.56,.8,.5,15129803,0,.4,0),...Kt(5,n=>v(.03,.76,.03,16447210,-.24+n*.12,.42,.26)),...Kt(5,n=>$e(4,1,t=>de(.08,.1,-.18+t*.12,.14+n*.15,.255))),...Kt(5,n=>Ph(.4,.08,.285,.14+n*.15,0)),v(.6,.05,.54,11883067,0,.825,0),st(.012,.012,.2,4,Ce,-.16,.95,-.12),v(.28,.14,.1,16447210,0,.07,.28),v(.9,.02,.9,Je,0,.01,0),...Zt(-.36,.36,.6),v(.2,.06,.08,11565642,.32,.05,.36)],factorya:[v(.78,.34,.56,10134445,0,.17,0),...[-.26,0,.26].map(n=>v(.26,.12,.56,8095121,n,.4,0,0,0,.3)),st(.055,.07,.6,7,11883067,.26,.62,-.16),st(.045,.06,.46,7,11883067,.08,.56,-.18),v(.16,.2,.02,di,-.2,.1,.285),de(.3,.08,.15,.2,.285),v(.88,.02,.88,9276032,0,.01,0),st(.07,.07,.12,8,6054507,.34,.07,.34),st(.07,.07,.12,8,14262335,.2,.07,.36)],factoryb:[v(.7,.3,.5,11971480,-.05,.15,-.08),Vn(.52,.16,.72,8089440,-.05,.3,-.08,Xe/2),st(.06,.075,.8,8,10134445,.3,.4,.22),st(.062,.062,.06,8,14243903,.3,.74,.22),st(.1,.1,.22,10,13225168,-.28,.11,.3),st(.1,.1,.22,10,13225168,-.06,.11,.3),de(.4,.07,-.05,.2,.175),v(.18,.2,.02,di,-.05,.1,.176),v(.9,.02,.9,9276032,0,.01,0),v(.2,.1,.12,6054507,.1,.07,.36)],eco:[v(.74,.34,.54,16185586,0,.17,0),Gt(v(.78,.04,.58,7192411,0,.36,0)),v(.34,.02,.24,2574490,-.16,.44,0,-.45),v(.34,.02,.24,2574490,.2,.44,0,-.45),de(.5,.14,0,.18,.275),...Xt(.34,.34,.7),Ke(.88,10212479),sn(v(.02,.3,.5,5814362,-.38,.17,0))],farm:[v(.94,.02,.94,10254927,0,.01,0),...Kt(5,n=>sn(v(.5,.05,.08,n%2?7192411:10212479,-.18,.045,-.36+n*.14))),...Kt(4,n=>Wt(.035,[16742973,15087942,16765503,16742973][n],-.36+n*.12,.08,.38)),v(.26,.22,.24,13125423,.28,.13,-.24),Gt(Vn(.3,.12,.28,16117728,.28,.24,-.24),.7),v(.08,.12,.02,16117728,.28,.08,-.115),Vt(kc(.11,.34,14218751,.28,.03,.16,Xe/2)),st(.012,.012,.3,4,8018490,-.4,.15,.1),v(.14,.03,.02,14272410,-.4,.22,.1),Wt(.04,16769213,-.4,.32,.1),Wt(.07,14262335,-.4,.36,.1,.3)],hotel:[v(.66,1.3,.44,16507844,0,.65,-.08),...Kt(7,n=>$e(4,1,t=>de(.1,.1,-.225+t*.15,.28+n*.15,.145))),v(.7,.06,.48,11883067,0,1.33,-.08),Vt(v(.4,.12,.03,16765503,0,1.44,-.08)),v(.5,.03,.26,11883067,0,.2,.22),...[-.22,.22].map(n=>st(.02,.02,.2,6,16117728,n,.1,.32)),Vt(v(.3,.14,.012,16774084,0,.08,.146)),v(.92,.02,.92,Je,0,.01,0),...Xt(-.38,.34,.7),...Xt(.38,.34,.7),v(.12,.05,.22,16765503,0,.045,.4)],lab:[v(.7,.32,.5,15922679,0,.16,-.06),v(.74,.03,.54,6127518,0,.335,-.06),Wt(.2,15331058,-.16,.34,-.08,.9),v(.03,.14,.1,di,-.16,.46,.02),de(.5,.12,0,.18,.195),st(.012,.012,.24,4,Ce,.22,.46,-.1),ki(.1,.06,10,13225168,.22,.6,-.1,Xe*.8),v(.16,.2,.02,6127518,0,.1,.196),Ke(.9,12575668),...Kt(3,n=>v(.08,.1,.08,2047887,.34,.07,-.3+n*.16,0,.5)),...Zt(-.36,.36,.6)],coal:[v(.5,.4,.5,6054507,-.16,.2,.12),st(.13,.2,.7,10,13225168,.2,.35,-.14),st(.05,.06,1,7,8422796,-.28,.5,-.24),st(.052,.052,.08,7,14243903,-.28,.9,-.24),Wt(.17,3093048,.26,.08,.28,.6),Wt(.12,3093048,.08,.06,.32,.6),v(.9,.02,.9,7302246,0,.01,0),de(.2,.06,-.16,.3,.375)],gas:[v(.44,.3,.4,11187389,-.18,.15,-.1),Wt(.2,15922679,.22,.22,.16),...Kt(4,n=>st(.012,.012,.2,4,Ce,.22+[.14,-.14,0,0][n],.1,.16+[0,0,.14,-.14][n])),st(.035,.04,.7,7,14278114,-.3,.35,-.2),st(.035,.04,.6,7,14278114,-.14,.3,-.2),hi(.025,.4,6,14262335,.02,.08,.16),de(.2,.06,-.18,.2,.105),v(.9,.02,.9,9276032,0,.01,0),v(.86,.08,.02,Ce,0,.05,-.43)],solar:[...$e(2,2,(n,t)=>{let e=-.2+n*.4,i=-.2+t*.4;return[v(.34,.02,.3,2047887,e,.2,i,-.5),v(.36,.012,.32,13620960,e,.19,i,-.5),st(.015,.015,.2,4,Ce,e,.1,i)]}),Ke(.88,11000972)],solarf:[Gt(v(1.9,.02,1.9,11000972,0,.01,0)),...$e(4,4,(n,t)=>{let e=-.66+n*.44,i=-.66+t*.44;return[v(.38,.02,.3,2047887,e,.2,i,-.5),v(.4,.012,.32,13620960,e,.19,i,-.5),st(.015,.015,.2,4,Ce,e,.1,i)]}),v(.16,.16,.16,15922679,.82,.09,.82),v(1.9,.06,.02,Ce,0,.04,-.94)],wind:[st(.03,.055,1.3,7,16119543,0,.65,0),v(.1,.09,.2,16119543,0,1.32,0),Ke(.5,11000972)],blade:[0,1,2].map(n=>v(.07,.52,.015,16777215,Math.sin(-n*2.094)*.27,Math.cos(n*2.094)*.27,0,0,0,n*2.094)).concat([Wt(.05,15264492,0,0,0)]),hydro:[v(.9,.3,.14,13225168,0,.15,-.3),v(.9,.04,.2,11187389,0,.31,-.3),...Kt(3,n=>Vt(v(.14,.16,.02,7327989,-.28+n*.28,.12,-.225))),v(.3,.24,.26,15922679,.26,.12,.14),Gt(Vn(.34,.1,.3,3112912,.26,.24,.14),.7),hi(.16,.06,10,9067066,-.2,.16,.1,Xe/2),...Kt(6,n=>v(.02,.36,.05,7031346,-.2,.16,.1,n*Xe/6)),v(.5,.012,.5,4174570,-.2,.02,.16),Ke(.94,12575668)],bio:[Wt(.24,6271567,-.2,.1,-.12,.8),st(.24,.24,.1,14,14278114,-.2,.05,-.12),Wt(.18,9425003,.22,.08,.2,.8),st(.18,.18,.08,14,14278114,.22,.04,.2),hi(.025,.5,6,14262335,0,.1,.04,.7),v(.22,.2,.2,15922679,.26,.11,-.26),de(.1,.08,.26,.13,-.155),st(.02,.02,.4,6,Ce,-.34,.2,.3),Vt(Wt(.03,16757066,-.34,.42,.3)),Ke(.92,12575668)],dump:[Wt(.36,8022607,0,.04,0,.5),v(.1,.08,.1,15167313,.1,.2,.05,.3,.4),v(.09,.07,.09,5086688,-.12,.17,.1,.2,1),v(.1,.06,.08,15919438,.02,.2,-.14,.5,.2),v(.08,.08,.08,16448250,-.18,.13,-.12,.1,.7),v(.9,.02,.9,9405029,0,.01,0),...[-.42,.42].map(n=>v(.02,.14,.86,7035717,n,.07,0)),v(.86,.14,.02,7035717,0,.07,-.42)],recycle:[v(.6,.36,.42,16448759,0,.18,-.14),Gt(v(.64,.05,.46,2792847,0,.38,-.14),.7),de(.2,.2,0,.2,.075),...[[-.26,5086688],[0,15911244],[.26,5025616]].flatMap(([n,t])=>[v(.16,.18,.16,t,n,.09,.28),v(.17,.02,.17,3356477,n,.19,.28)]),Ke(.88,12575668)],burn:[v(.6,.5,.5,12173512,-.08,.25,0),v(.3,.3,.3,10134445,.26,.15,.14),st(.06,.08,1.3,8,15331058,.28,.65,-.22),...Kt(3,n=>st(.063,.066,.08,8,14243903,.28,.8+n*.18,-.22)),Vt(v(.3,.06,.012,16757066,-.08,.3,.256)),v(.2,.22,.02,di,-.08,.11,.256),v(.92,.02,.92,9276032,0,.01,0),v(.22,.12,.14,15911244,-.3,.08,.36)],water:[st(.22,.22,.12,14,13225168,-.2,.06,-.16),st(.19,.19,.01,14,4174570,-.2,.125,-.16),st(.22,.22,.12,14,13225168,.24,.06,.2),st(.19,.19,.01,14,7327989,.24,.125,.2),v(.3,.26,.26,15922679,.24,.13,-.22),Gt(v(.34,.04,.3,3112912,.24,.28,-.22),.7),de(.14,.08,.24,.15,-.085),hi(.025,.44,6,Ce,0,.08,.02),Ke(.9,12575668),...Zt(-.34,.34,.7)],wetland:[Gt(v(.98,.02,.98,9420658,0,.01,0),.6),st(.3,.3,.012,12,6273497,-.12,.026,-.1),st(.2,.2,.012,10,6273497,.2,.026,.2),...[[-.38,.3],[-.3,.36],[.38,-.3],[.32,-.38],[.4,-.1],[-.1,.4],[-.42,-.36],[.1,-.4]].flatMap(([n,t],e)=>[sn(ki(.03,.26+e%3*.06,4,6989903,n,.15,t)),st(.018,.018,.08,5,7031346,n,.3+e%3*.05,t)]),Wt(.06,16448250,-.1,.06,-.06,.7),sn(Wt(.08,4891994,.2,.04,.2,.3)),sn(Wt(.06,16752587,-.2,.04,-.2,.3))],parka:[Gt(v(.96,.03,.96,8376427,0,.015,0)),...Xt(-.28,-.26,1.05),...Zt(.28,-.22,1.1),...Zt(-.3,.3,.8,15902659),st(.17,.17,.012,12,7259890,.2,.036,.22),v(.2,.04,.07,11565642,-.02,.06,.05),...[[.05,-.38,16765503],[.4,0,16743074],[-.42,0,16777215]].map(([n,t,e])=>Wt(.03,e,n,.05,t))],parkb:[Gt(v(.96,.03,.96,8376427,0,.015,0)),v(.96,.012,.2,15127464,0,.034,0),v(.2,.012,.96,15127464,0,.034,0),st(.16,.18,.06,12,14278114,0,.06,0),st(.13,.13,.012,12,7259890,0,.092,0),st(.02,.03,.14,6,14278114,0,.15,0),...Zt(-.32,-.32,1),...Zt(.32,-.32,1,16752587),...Xt(-.32,.32,.9),...Xt(.32,.32,.9,4891994),v(.16,.04,.06,11565642,.26,.06,.14)],play:[Gt(v(.96,.03,.96,9425003,0,.015,0)),v(.34,.03,.34,15258522,-.24,.04,.24),v(.04,.26,.04,15087942,.1,.13,-.2),v(.04,.26,.04,15087942,.3,.13,-.2),v(.26,.03,.1,15087942,.2,.27,-.2),v(.36,.02,.1,16765503,.2,.14,0,.65),...[-.36,-.1].flatMap(n=>[v(.02,.3,.02,5086688,n,.15,-.3),v(.02,.3,.02,5086688,n,.15,-.14)]),v(.3,.02,.2,5086688,-.23,.31,-.22),v(.08,.015,.06,16765503,-.23,.1,-.22),...Xt(.34,.34,.8),...Se(-.24,.24,16743074),...Se(.02,.26,5099745)],bigpark:[Gt(v(1.96,.03,1.96,8376427,0,.015,0)),st(.5,.5,.012,16,6273497,-.3,.036,.2),st(.3,.3,.012,12,6273497,.1,.036,.5),v(.5,.03,.1,11565642,-.3,.08,.2,0,.5),v(1.96,.012,.16,15127464,0,.034,-.5),v(.16,.012,1.4,15127464,.6,.034,.2),st(.02,.02,.22,6,16117728,.6,.14,-.5),...Kt(6,n=>st(.015,.015,.2,5,16117728,.6+Math.cos(n)*.16,.13,-.5+Math.sin(n)*.16)),Gt(ki(.24,.14,8,14243903,.6,.3,-.5),.7),...[[-.8,-.8],[-.5,-.82],[-.2,-.78],[.2,-.82],[.85,-.8],[-.84,-.2],[-.82,.6],[-.6,.82],[.3,.84],[.84,.8],[.86,.3],[.84,-.2],[.3,-.1],[0,-.2]].flatMap(([n,t],e)=>e%3?Xt(n,t,.9+e%4*.12,e%2?4168523:3115589):Zt(n,t,1.2,e%2?5814362:16752587)),...Se(.5,-.5,16752451),...Se(.2,-.52,5086688),Wt(.04,16448250,-.4,.06,.26,.7),Wt(.04,16448250,-.2,.06,.14,.7)],garden:[Gt(v(1.96,.03,1.96,8376427,0,.015,0)),Vt(v(1.1,.34,.46,Nh,0,.2,-.3)),Vt(kc(.23,1.1,13496571,0,.37,-.3)),Vt(Wt(.36,14218751,0,.5,-.3,1)),Vt(Wt(.2,14218751,-.5,.44,-.3,.9)),Vt(Wt(.2,14218751,.5,.44,-.3,.9)),...Kt(7,n=>v(.015,.36,.48,16250871,-.54+n*.18,.2,-.3)),v(1.14,.03,.5,16250871,0,.04,-.3),st(.012,.012,.2,4,16250871,0,.94,-.3),v(.2,.012,.9,15127464,0,.034,.4),v(1.5,.012,.14,15127464,0,.034,.4),...$e(2,2,(n,t)=>[sn(v(.5,.05,.3,4891994,-.4+n*.8,.05,.18+t*.46)),...Kt(4,e=>Wt(.035,[16743074,16765503,16777215,16752451][(e+n+t)%4],-.58+n*.8+e*.12,.1,.18+t*.46))]),st(.12,.12,.05,10,14278114,0,.05,.4),st(.09,.09,.012,10,7259890,0,.08,.4),...Xt(-.84,-.8,1.1),...Xt(.84,-.8,1.1),...Xt(-.86,.84,1),...Xt(.86,.84,1),...Zt(-.86,0,1),...Zt(.86,0,1)],foresta:[...Xt(-.24,-.2,1.25,3115589),...Xt(.22,-.05,1.05,3642956),...Xt(-.08,.26,1.4,2850111),...Xt(.3,.32,.8,4891994)],forestb:[...Zt(-.22,-.24,1.6,4168523),...Xt(.24,-.2,1.2,2850111),...Zt(.2,.26,1.3,4891994),...Xt(-.26,.22,1,3642956),...Zt(0,0,.7,5814362)],hill:[Gt(Wt(1,8372067,0,0,0,.34),.9)],school:[v(.84,.42,.3,16509384,0,.21,-.24),Gt(v(.88,.05,.34,11883067,0,.445,-.24),.7),v(.24,.3,.3,16509384,-.3,.15,.06),Gt(v(.28,.05,.34,11883067,-.3,.325,.06),.7),...$e(4,2,(n,t)=>de(.1,.09,-.28+n*.18,.13+t*.18,-.085)),Vt(st(.05,.05,.01,10,16777215,.34,.37,-.085,Xe/2)),st(.01,.01,.5,4,Ce,.36,.25,.34),v(.12,.07,.01,3112912,.3,.46,.34),Gt(v(.9,.02,.9,14272410,0,.01,0),.8),v(.34,.012,.2,8376427,.18,.025,.18),...Zt(-.38,.38,.6),...Se(.1,.2,16765503),...Se(.24,.14,16743074)],clinic:[v(.6,.42,.46,16448763,0,.21,-.1),Gt(v(.64,.04,.5,10475202,0,.44,-.1),.7),v(.07,.2,.02,2071915,0,.3,.135),v(.2,.07,.02,2071915,0,.3,.135),de(.12,.12,-.2,.16,.135),de(.12,.12,.2,.16,.135),v(.12,.18,.02,9418697,0,.09,.135),v(.3,.02,.16,2071915,0,.22,.2),Ke(.88,12575668),...Zt(.34,.34,.7),v(.14,.07,.24,16777215,-.3,.06,.3),v(.14,.02,.24,14239787,-.3,.1,.3)],fire:[v(.64,.36,.46,14239787,-.06,.18,-.1),v(.68,.04,.5,16117728,-.06,.38,-.1),...[-.22,.08].map(n=>v(.22,.24,.02,16117728,n,.12,.135)),v(.16,.8,.16,14239787,.32,.4,-.26),v(.2,.04,.2,16117728,.32,.82,-.26),Vt(v(.1,.1,.17,16774084,.32,.7,-.26)),v(.14,.11,.3,15087942,-.22,.09,.3),v(.14,.06,.1,16448250,-.22,.16,.22),v(.03,.02,.28,13225168,-.22,.18,.32),v(.9,.02,.9,Je,0,.01,0),st(.03,.03,.1,6,15087942,.3,.06,.3)],library:[v(.7,.36,.46,15853264,0,.2,-.1),v(.8,.04,.58,14275264,0,.02,-.06),...Kt(5,n=>st(.025,.025,.32,8,16447210,-.28+n*.14,.2,.17)),Gt(Vn(.62,.14,.78,5214058,0,.38,-.08,Xe/2),.7),v(.76,.04,.1,16447210,0,.37,.17),...Kt(4,n=>de(.08,.18,-.21+n*.14,.2,.135)),v(.3,.02,.1,14275264,0,.05,.3),v(.4,.02,.1,14275264,0,.03,.38),Ke(.92,12575668),...Xt(-.38,.36,.7),...Se(.3,.36,5086688)],museum:[v(.84,.06,.7,14275264,0,.03,-.04),v(.7,.34,.5,16052194,0,.23,-.1),...Kt(6,n=>st(.028,.028,.34,8,16447210,-.3+n*.12,.23,.2)),Vn(.44,.16,.8,16052194,0,.42,0,Xe/2),v(.8,.04,.66,15129803,0,.41,-.04),Wt(.16,9418661,0,.46,-.16,.8),...Kt(3,n=>v(.5-n*.1,.02,.08,14275264,0,.01+n*.02,.38-n*.06)),Vt(v(.12,.2,.012,16774084,0,.18,.152)),...Kt(2,n=>v(.06,.3,.012,[14239787,3112912][n],-.22+n*.44,.24,.153)),Ke(.94,12575668),...Zt(-.4,.4,.6),...Zt(.4,.4,.6)],hall:[v(1.9,.02,1.9,Je,0,.01,0),v(1.3,.5,.6,15853264,0,.27,-.4),v(.5,.64,.66,16183005,0,.34,-.4),...Kt(4,n=>st(.03,.03,.5,8,16447210,-.18+n*.12,.3,-.04)),Vn(.52,.14,.74,16183005,0,.66,-.4),st(.2,.22,.16,12,16183005,0,.82,-.4),Wt(.2,5214058,0,.9,-.4,.9),st(.01,.01,.3,4,Ce,0,1.2,-.4),v(.12,.07,.01,14239787,.06,1.3,-.4),...$e(4,2,(n,t)=>[de(.1,.12,-.56+(n>1?n+3.1:n)*.16,.18+t*.2,-.095)]),Gt(v(1.34,.04,.64,11883067,0,.54,-.4),.7),v(.6,.02,.2,14275264,0,.03,.04),st(.24,.24,.05,14,14278114,0,.045,.5),st(.2,.2,.012,14,7259890,0,.076,.5),st(.02,.03,.2,6,14278114,0,.16,.5),...[[-.7,.2],[.7,.2],[-.7,.75],[.7,.75],[-.4,.82],[.4,.82]].flatMap(([n,t])=>Xt(n,t,.9)),...Kt(4,n=>[st(.012,.012,.34,4,Ce,-.84+n*.56,.17,-.02),v(.1,.06,.01,[3112912,2071915,16765503,14239787][n],-.79+n*.56,.3,-.02)]),...Se(.2,.3,16752451),...Se(-.26,.5,5086688),...Se(.4,.6,16743074)],hospital:[v(1.9,.02,1.9,Je,0,.01,0),v(1.4,.9,.5,16251643,0,.46,-.4),v(.5,1.2,.56,15660278,0,.6,-.4),v(.4,.5,.8,16251643,-.5,.26,.2),v(.4,.5,.8,16251643,.5,.26,.2),...Kt(5,n=>$e(8,1,t=>de(.1,.09,-.6+t*.17,.16+n*.16,-.145))),...Kt(2,n=>$e(2,1,t=>[de(.1,.1,-.5+t*1,.2+n*.2,.605)])),v(.08,.26,.02,14239787,0,1,-.115),v(.26,.08,.02,14239787,0,1,-.115),st(.2,.2,.02,14,6127518,0,1.22,-.4),v(.04,.012,.22,16448250,-.06,1.235,-.4),v(.04,.012,.22,16448250,.06,1.235,-.4),v(.12,.012,.04,16448250,0,1.235,-.4),v(.5,.03,.3,10475202,0,.3,.04),Vt(v(.3,.2,.012,16774084,0,.13,-.118)),v(.18,.12,.34,16777215,0,.09,.6),v(.18,.03,.34,14239787,0,.13,.6),Vt(v(.06,.04,.06,7327989,0,.17,.5)),...[[-.84,-.8],[.84,-.8],[-.84,.84],[.84,.84],[0,.86]].flatMap(([n,t])=>Xt(n,t,.9)),Gt(v(.4,.012,.5,8376427,0,.025,.3),1)],univ:[Gt(v(1.94,.03,1.94,8833386,0,.015,0)),v(1.2,.5,.4,Lh,0,.27,-.6),Gt(Vn(.5,.2,1.24,6127518,0,.52,-.6,Xe/2),.7),v(.26,1.1,.26,Lh,0,.56,-.42),Gt(co(.24,.3,6127518,0,1.11,-.42),.7),Vt(st(.07,.07,.012,10,16777215,0,.9,-.285,Xe/2)),v(.4,.44,1,14191210,-.7,.24,.2),Gt(Vn(.5,.18,1.04,6127518,-.7,.46,.2),.7),v(.4,.44,1,14191210,.7,.24,.2),Gt(Vn(.5,.18,1.04,6127518,.7,.46,.2),.7),...$e(7,2,(n,t)=>de(.09,.11,-.5+n*.167,.16+t*.2,-.395)),...$e(5,2,(n,t)=>[Ph(.1,.11,-.495,.15+t*.18,-.2+n*.2),Ph(.1,.11,.495,.15+t*.18,-.2+n*.2)]),v(.2,.012,1,15127464,0,.034,.3),v(1,.012,.16,15127464,0,.034,.3),st(.14,.14,.04,12,14278114,0,.05,.3),st(.012,.012,.2,4,9071178,0,.16,.3),Wt(.05,9071178,0,.28,.3),...[[-.3,0],[.3,0],[-.3,.64],[.3,.64],[0,.84]].flatMap(([n,t],e)=>e%2?Zt(n,t,1):Xt(n,t,1)),...Se(.14,.46,16765503),...Se(-.2,.2,5099745),...Se(.26,.26,16743074)],stadium:[v(1.94,.02,1.94,Je,0,.01,0),Gi(.62,.24,14278114,0,.2,0,1.3),Gi(.56,.16,5086688,0,.3,0,1),Gi(.5,.1,15087942,0,.22,0,1),st(.46,.46,.06,20,6271567,0,.05,0),v(.5,.012,.3,7192924,0,.085,0),v(.5,.013,.012,16448250,0,.086,0),Gi(.08,.008,16448250,0,.086,0,.2),...[[-.82,-.82],[.82,-.82],[-.82,.82],[.82,.82]].flatMap(([n,t])=>[st(.02,.03,.9,6,Ce,n,.45,t),Vt(v(.16,.1,.04,16774084,n*.96,.92,t*.96,0,Math.atan2(n,t)))]),Gi(.64,.03,16250871,0,.52,0,1),...Kt(8,n=>st(.012,.012,.34,4,16250871,Math.cos(n*.785)*.86,.36,Math.sin(n*.785)*.86)),...Kt(6,n=>Se(-.3+n*.12,.9,[16752451,5086688,16743074,16765503,5099745,10216804][n]))],opera:[v(1.96,.02,1.96,9080702,0,.01,0),st(.86,.9,.012,20,5220553,.1,.03,.1),Wt(.5,8223344,-.7,.1,-.6,.9),Wt(.4,9276032,-.4,.1,-.84,1.1),Wt(.36,7302246,-.86,.1,-.2,1.2),...Xt(-.6,-.6,1.2).map(n=>(ui([n],.4),n)),...Xt(-.86,-.3,1).map(n=>(ui([n],.38),n)),Vt(st(.46,.46,.4,18,13496571,.16,.3,.1)),...Kt(12,n=>st(.014,.014,.44,4,16250871,.16+Math.cos(n*.5236)*.47,.3,.1+Math.sin(n*.5236)*.47)),Gi(.47,.02,16250871,.16,.1,.1),Gi(.47,.02,16250871,.16,.3,.1),Gi(.47,.02,16250871,.16,.5,.1),Vt(ki(.5,.22,18,15136765,.16,.62,.1)),...Kt(12,n=>Hi(new Bi(.01,.01,.54,4),16250871,.16+Math.cos(n*.5236)*.24,.62,.1+Math.sin(n*.5236)*.24,0,-n*.5236,1.13)),st(.012,.012,.2,4,16250871,.16,.82,.1),v(.74,.02,.12,16250871,-.5,.1,.56,0,-.5),...Kt(5,n=>st(.01,.01,.1,4,16250871,-.2-n*.15,.06,.4+n*.082)),...Se(-.5,.58,16752451),...Se(-.34,.5,5086688),...Zt(.8,-.8,1),...Zt(.84,.84,1,16752587),...Xt(-.84,.84,1)],ecot:[v(1.9,.02,1.9,Je,0,.01,0),...Kt(6,n=>{let t=1-n*.13,e=.3+n*.5;return[v(t,.5,t,n%2?15660278:16251643,0,e,0),...$e(Math.max(2,5-n),2,(i,s)=>{let r=Math.max(2,5-n),a=(i-(r-1)/2)*(t*.8/r)*1.1;return[de(t*.6/r,.12,a,e-.12+s*.22,t/2+.004),Vt(v(.012,.12,t*.6/r,9425136,t/2+.004,e-.12+s*.22,a))]}),sn(v(t+.12,.05,.1,4891994,0,e-.22,t/2+.03)),sn(v(.1,.05,t+.12,5814362,t/2+.03,e-.22,0)),sn(Wt(.09,4168523,-t/2,e-.14,t/2+.04)),sn(Wt(.09,3115589,t/2+.04,e-.14,-t/2+.1)),sn(Wt(.08,5814362,t/4,e-.15,t/2+.05))]}),Gt(v(.4,.04,.4,6271567,0,3.07,0)),...ui(Xt(-.1,.08,.7),3.08),st(.02,.04,.7,6,16250871,.08,3.42,-.08),Vt(Wt(.04,16735581,.08,3.8,-.08)),...[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].flatMap(([n,t])=>Xt(n,t,1.1)),st(.2,.2,.04,12,14278114,0,.04,.78),st(.16,.16,.012,12,7259890,0,.066,.78),...Se(.3,.8,16752451),...Se(-.34,.74,5099745)],passive:[Ke(.92,10212479),...[[-.24,-.2,16052714],[.22,-.22,15331058],[0,.22,16248800]].flatMap(([n,t,e])=>[v(.34,.22,.3,e,n,.13,t),Gt(v(.38,.03,.34,6271567,n,.255,t)),v(.2,.015,.16,2047887,n+.04,.29,t-.04,-.35),de(.2,.1,n,.13,t+.152),v(.02,.22,.3,11565642,n-.18,.13,t)]),...Zt(.36,.3,.7),...Xt(-.36,.32,.7),v(.3,.012,.08,15127464,0,.025,0)],slaba:[v(.94,.02,.94,Je,0,.01,0),...Tn(.86,.3,1.1,14867661,11126488,0,-.2),v(.14,1.2,.16,13617336,0,.6,-.02),st(.05,.05,.08,8,5086688,-.26,1.15,-.2),st(.05,.05,.08,8,5086688,.26,1.15,-.2),...Kt(4,n=>v(.1,.05,.2,[16448250,15087942,5086688,13225168][n],-.3+n*.2,.045,.3)),...Xt(-.4,.1,.6),...Xt(.4,.1,.6)],slabb:[v(.94,.02,.94,Je,0,.01,0),...Tn(.3,.84,1,15255976,11126488,-.24,0),...Tn(.3,.6,1.2,15259840,11126488,.22,-.12),st(.05,.05,.08,8,5086688,-.24,1.05,.2),st(.05,.05,.08,8,5086688,.22,1.25,-.2),...Zt(.24,.34,.8),Gt(v(.3,.012,.22,8376427,.22,.025,.32))],apta:[Ke(.94,12573864),...Tn(.32,.78,1.75,16052714,9419222,-.24,-.02),...Tn(.32,.78,1.5,16052714,9419222,.24,.02),v(.34,.05,.8,7180206,-.24,1.78,-.02),v(.34,.05,.8,7180206,.24,1.53,.02),v(.1,.1,.14,15331058,-.24,1.85,-.2),...Xt(0,-.3,.7),...Zt(0,.1,.8),v(.12,.012,.9,15127464,0,.025,0),Wt(.03,16743074,0,.05,.36)],aptb:[Ke(.94,12573864),...Tn(.82,.28,1.6,16248800,10470621,0,-.3),...Tn(.28,.5,1.85,16248800,10470621,-.28,.12),v(.86,.05,.3,11883067,0,1.63,-.3),v(.3,.05,.52,11883067,-.28,1.88,.12),...Xt(.2,.2,.8),...Zt(.36,.36,.7),v(.2,.03,.2,15258522,.16,.03,-.02),v(.04,.1,.04,15087942,.1,.07,-.02)],towera:[v(.94,.02,.94,Je,0,.01,0),v(.74,.2,.74,14275264,0,.11,0),Vt(v(.76,.08,.76,16774084,0,.1,0),.7),...Tn(.56,.56,2.6,15922679,8368854,0,0,.2),v(.4,.16,.4,15331058,0,2.9,0),st(.012,.012,.4,4,Ce,.1,3.2,-.1),Vt(Wt(.03,16735581,.1,3.42,-.1)),...Xt(-.4,.4,.6),...Xt(.4,.4,.6)],towerb:[v(.94,.02,.94,Je,0,.01,0),st(.4,.42,.18,14,14275264,0,.1,0),Vt(st(.29,.29,2.5,14,8829146,0,1.43,0),.55),...Kt(15,n=>st(.315,.315,.025,14,16250871,0,.19+n*2.5/14,0)),st(.2,.3,.14,14,16250871,0,2.76,0),Gt(st(.2,.2,.02,14,6271567,0,2.84,0)),...Zt(-.4,.4,.7),...Zt(.4,-.4,.7),...Zt(.4,.4,.7,16752587)],mixed:[v(.96,.02,.96,Je,0,.01,0),v(.9,.34,.9,14208440,0,.19,0),Vt(v(.92,.12,.92,16774084,0,.12,0),.8),Gt(v(.92,.03,.92,6271567,0,.37,0)),...Tn(.36,.36,2.9,15659764,7316428,-.22,-.22,.38),...Tn(.36,.36,2.3,15659764,7316428,.22,.22,.38),Vt(v(.3,.1,.12,12577271,0,1.7,0,0,-Xe/4),.6),v(.2,.12,.2,15331058,-.22,3.34,-.22),...ui(Zt(.26,-.26,.7),.38),...ui(Zt(-.26,.28,.7),.38)],sky:[v(1.94,.02,1.94,Je,0,.01,0),v(1.5,.4,1.5,13620956,0,.22,0),Vt(v(1.52,.14,1.52,16774084,0,.14,0),.8),Gt(v(1.52,.03,1.52,6271567,0,.43,0)),...Tn(.8,.8,4,15659764,6264772,-.12,-.12,.44,22),...Tn(.58,.58,1.1,15659764,6264772,-.12,-.12,4.44,6),co(.34,.7,14673642,-.12,5.54,-.12),st(.012,.012,.7,4,Ce,-.12,6.5,-.12),Vt(Wt(.04,16735581,-.12,6.86,-.12)),...Tn(.5,.5,2.4,15922679,7316428,.48,.46,.44,14),Gt(v(.52,.03,.52,6271567,.48,2.86,.46)),...ui(Xt(.48,.46,.7),2.87),...ui(Zt(.5,-.5,.9),.44),...ui(Zt(-.5,.56,.9),.44),...[[-.86,-.86],[.86,-.86],[-.86,.86],[.86,.86]].flatMap(([n,t])=>Xt(n,t,.9))],otowera:[v(.94,.02,.94,Je,0,.01,0),...Tn(.62,.62,3,10135476,4157342,0,0,.02,18),...Tn(.46,.46,.5,10135476,4157342,0,0,3.02,3),co(.3,.4,8359065,0,3.52,0),st(.01,.01,.5,4,Ce,0,4.1,0),Vt(v(.3,.16,.012,16774084,0,.1,.316)),...Xt(-.4,.4,.6),...Xt(.4,.4,.6)],otowerb:[v(.94,.02,.94,Je,0,.01,0),...Tn(.64,.3,3.5,14278114,3107471,0,-.16,.02,20),...Tn(.64,.28,2.8,13225168,4163240,0,.15,.02,16),v(.66,.2,.3,14278114,0,3.6,-.16,.5),Vt(v(.4,.14,.012,16774084,0,.09,.296)),...Zt(-.4,.42,.6),...Zt(.4,.42,.6)],mall:[v(1.96,.02,1.96,6054507,0,.01,0),v(1.6,.5,1.1,15853264,0,.27,-.36),Vt(kc(.3,1,13496571,0,.5,-.36),.7),v(1.64,.05,1.14,14243903,0,.53,-.36),Vt(v(.6,.3,.02,16774084,0,.18,.2),.9),v(.7,.04,.2,14243903,0,.36,.28),...Kt(4,n=>Vt(v(.22,.16,.012,[16743074,7331983,16765503,7327989][n],-.62+n*.41+(n>1?.01:0)*0,.3,.196),.9)),v(.3,.22,.08,15087942,.6,.78,-.36),...$e(6,2,(n,t)=>v(.12,.06,.22,[16448250,15087942,5086688,16765503,13225168,10216804][(n+t*2)%6],-.7+n*.28,.05,.5+t*.3)),...Kt(5,n=>v(.01,.012,.7,16448250,-.84+n*.42,.022,.65)),...[[-.88,-.2],[.88,-.2],[-.88,.9],[.88,.9]].flatMap(([n,t])=>Xt(n,t,.8)),...Se(.1,.36,16752451),...Se(-.16,.4,5099745),...Se(.3,.42,16743074)],h2:[v(1.94,.02,1.94,12568268,0,.01,0),...[[-.5,-.4],[.1,-.4]].flatMap(([n,t])=>[Wt(.3,16251643,n,.42,t),Gi(.3,.02,3112912,n,.42,t),...Kt(4,e=>st(.02,.02,.3,5,Ce,n+Math.cos(e*1.57+.78)*.22,.15,t+Math.sin(e*1.57+.78)*.22))]),v(.6,.4,.5,15660278,.56,.22,.44),Gt(v(.64,.04,.54,3112912,.56,.44,.44),.7),Vt(v(.4,.1,.012,7331983,.56,.26,.696),.9),hi(.03,1.2,6,10475202,-.2,.1,.1),hi(.03,.7,6,10475202,.2,.1,.3,Xe/2),...Kt(3,n=>[st(.07,.07,.5,8,14673642,-.7+n*.2,.27,.6),Wt(.07,14673642,-.7+n*.2,.52,.6)]),v(1.9,.1,.02,Ce,0,.06,-.94),v(.02,.1,1.9,Ce,-.94,.06,0),...Xt(.84,-.8,.9),...Xt(.84,-.4,.8)],rcenter:[v(1.94,.02,1.94,13157044,0,.01,0),v(.8,.36,.7,16448759,-.46,.2,-.5),Gt(Vn(.84,.16,.74,2792847,-.46,.38,-.5),.7),v(.7,.3,.6,16448759,.5,.17,-.54),Gt(Vn(.74,.14,.64,2792847,.5,.32,-.54),.7),v(.9,.04,.14,di,0,.3,-.1,0,0,.25),...[-.36,.36].map(n=>st(.015,.015,.3,4,Ce,n,.15,-.1)),...$e(4,2,(n,t)=>v(.18,.16,.18,[5086688,15911244,5025616,13225168][(n+t)%4],-.7+n*.22,.1+0,.4+t*.22)),...Kt(3,n=>v(.18,.16,.18,[15911244,5086688,5025616][n],-.6+n*.22,.26,.5)),v(.16,.14,.36,2792847,.5,.1,.3),v(.14,.1,.12,16448250,.5,.2,.42),v(.16,.14,.36,2792847,.76,.1,.5),v(.14,.1,.12,16448250,.76,.2,.62),...Xt(.86,-.06,.8),...Xt(-.88,.1,.8),...Se(.2,.5,16752451)],obs:[v(.94,.02,.94,Je,0,.01,0),st(.2,.26,.12,12,14275264,0,.08,0),st(.05,.09,3.2,8,15922679,0,1.7,0),st(.3,.16,.14,14,15331058,0,3.3,0),Vt(st(.3,.3,.12,14,9425136,0,3.43,0),.9),st(.24,.3,.08,14,15331058,0,3.53,0),st(.02,.04,.7,6,15922679,0,3.9,0),Vt(Wt(.035,16735581,0,4.27,0)),...Zt(-.36,.36,.7),...Zt(.36,-.36,.7),...Se(.3,.3,5086688),...Se(-.3,-.26,16752451)],bus:[v(.8,.06,.3,13225168,0,.03,0),Vt(hi(.14,.7,12,9425908,0,.2,0)),...[-.36,0,.36].map(n=>hi(.15,.03,12,4871520,n,.2,0)),v(.16,.1,.02,15087942,0,.4,0),st(.012,.012,.1,4,4871520,0,.34,0)],bike:[v(.9,.02,.9,Je,0,.01,0),v(.7,.02,.3,2792847,0,.34,-.2,.15),...[-.3,.3].map(n=>st(.015,.015,.32,4,Ce,n,.17,-.3)),...Kt(4,n=>{let t=-.27+n*.18;return[hi(.06,.012,8,3356477,t,.08,-.26),hi(.06,.012,8,3356477,t,.08,-.08),v(.012,.012,.2,[2792847,16765503,2792847,15087942][n],t,.13,-.17),v(.012,.06,.012,Ce,t,.16,-.1)]}),v(.1,.3,.06,2792847,.36,.16,.2),Vt(v(.07,.08,.012,12577271,.36,.22,.232)),...Zt(-.34,.32,.7)],ev:[v(.9,.02,.9,6054507,0,.01,0),...Kt(3,n=>v(.01,.013,.5,16448250,-.3+n*.3,.021,0)),...[-.15,.15].flatMap(n=>[v(.07,.24,.05,15922679,n,.13,-.36),Vt(v(.05,.06,.012,7331983,n,.2,-.332))]),v(.7,.02,.34,2047887,0,.42,-.3,.2),...[-.32,.32].map(n=>st(.015,.015,.4,4,Ce,n,.2,-.4)),v(.13,.07,.26,7331983,-.15,.07,.02),v(.11,.05,.13,10467273,-.15,.125,0),v(.13,.07,.26,16448250,.15,.07,.06),v(.11,.05,.13,10467273,.15,.125,.04)],tram:[v(.94,.04,.3,13225168,0,.02,-.26),v(.9,.02,.26,2060112,0,.36,-.28),...[-.4,0,.4].map(n=>st(.014,.014,.34,4,Ce,n,.19,-.36)),Vt(v(.6,.16,.012,Nh,0,.2,-.39)),v(.94,.012,.04,Ce,0,.012,.08),v(.94,.012,.04,Ce,0,.012,.26),v(.94,.01,.34,7040886,0,.006,.17),v(.7,.16,.16,15911244,0,.14,.17),Vt(v(.6,.07,.165,12577271,0,.17,.17)),v(.7,.03,.16,2060112,0,.24,.17),v(.02,.1,.02,di,0,.3,.17),v(.5,.012,.012,di,0,.35,.17),...Se(-.2,-.22,16743074),...Se(.24,-.24,5086688)],metro:[v(.94,.02,.94,Je,0,.01,0),Vt(v(.6,.3,.4,Nh,0,.17,-.14)),v(.66,.04,.46,3112912,0,.34,-.14),...$e(2,2,(n,t)=>v(.02,.3,.02,16250871,-.3+n*.6,.17,-.34+t*.4)),...Kt(4,n=>v(.3,.02,.07,11187389,0,.01-n*0+.02*(3-n)/3,.12+n*.07)),st(.012,.012,.5,4,Ce,.36,.25,.3),Vt(st(.09,.09,.03,12,15087942,.36,.54,.3,Xe/2)),v(.1,.03,.034,16448250,.36,.54,.3),v(.6,.012,.012,16765503,0,.26,.062),...Se(-.3,.3,16752451),...Se(-.16,.36,5099745),...Zt(-.38,-.38,.6),v(.2,.06,.08,11565642,.3,.05,-.38)],road:[v(1,.02,1,4935768,0,.012,0)],ave:[v(1,.02,1,4212045,0,.012,0)],hwy:[v(1,.02,1,3422271,0,.012,0)],hwyl:[v(.03,.004,1,16117976,-.42,.024,0),v(.03,.004,1,16117976,.42,.024,0),v(.05,.07,1,13225168,0,.05,0),v(.02,.06,1,9080728,-.49,.05,0),v(.02,.06,1,9080728,.49,.05,0)],brtl:[v(.3,.004,1,13125423,0,.024,0),v(.015,.005,1,16117976,-.16,.025,0),v(.015,.005,1,16117976,.16,.025,0)],zebra:[...Kt(5,n=>v(.09,.004,.44,16250094,-.36+n*.18,.025,0)),st(.012,.012,.26,4,6054507,.44,.13,.3),v(.06,.06,.02,3112912,.44,.27,.3)],rotc:[st(.3,.32,.05,16,13224902,0,.04,0),Gt(st(.26,.26,.02,16,8372067,0,.075,0),.8),...Xt(0,0,.8),Gi(.4,.012,16117976,0,.026,0,.3)],avemid:[Gt(v(.14,.03,1,8372067,0,.03,0),.8),...Zt(0,-.25,.55,4168523),...Zt(0,.25,.55,4891994),v(.012,.003,1,16117976,-.3,.024,0),v(.012,.003,1,16117976,.3,.024,0)],dash:[v(.05,.004,.26,16117976,0,.026,0)],dashh:[v(.05,.004,.2,16117976,0,.026,.3)],cline:[v(1,.004,.035,15909424,0,.026,.5)],stopl:[v(.42,.004,.05,16117976,-.24,.026,.43)],curb:[Gt(v(1,.035,.09,13224902,0,.02,.455),.8)],lamp:[st(.012,.016,.42,5,6054507,.4,.21,.4),Vt(Wt(.04,16774084,.4,.44,.4))],rail:[v(1,.1,.04,14672872,0,.07,.47),v(1.02,.06,.96,Ce,0,-.03,0)],path:[v(1,.02,1,15127464,0,.012,0),v(.56,.006,1,15984324,0,.025,0),...[[-.4,-.3,16743074],[.4,.1,16765503],[-.4,.35,16777215],[.4,-.38,16752451]].map(([n,t,e])=>Wt(.035,e,n,.04,t))],car:[v(.11,.06,.24,16777215,0,.06,0),v(.1,.05,.12,10467273,0,.115,-.01),Vt(v(.1,.02,.01,16774084,0,.06,.121))],busv:[v(.13,.11,.46,15087942,0,.09,0),Vt(v(.135,.04,.4,9425136,0,.11,0)),v(.12,.01,.44,16448250,0,.15,0)],tramv:[v(.14,.12,.6,15911244,0,.1,0),Vt(v(.145,.05,.52,12577271,0,.12,0)),v(.14,.03,.6,2060112,0,.175,0),v(.02,.08,.02,di,0,.22,0)],person:[st(.022,.03,.1,6,16777215,0,.06,0),Wt(.028,16769213,0,.135,0)],rider:[hi(.045,.012,8,3356477,0,.045,.07),hi(.045,.012,8,3356477,0,.045,-.07),v(.012,.012,.14,3356477,0,.07,0),st(.022,.028,.09,6,16777215,0,.13,-.01),Wt(.026,16769213,0,.2,0)],smoke:[Wt(.1,16777215,0,0,0)],bird:[v(.12,.01,.05,16777215,-.05,0,0,0,0,.3),v(.12,.01,.05,16777215,.05,0,0,0,0,-.3)],boat:[v(.12,.05,.3,16448250,0,.03,0),v(.02,.2,.02,8018490,0,.13,0),ki(.09,.18,3,16743074,0,.16,.03)]},Dh={factorya:[[.26,.95,-.16,1]],factoryb:[[.3,.82,.22,1]],coal:[[.2,.75,-.14,1.8],[-.28,1.05,-.24,1.2]],gas:[[-.3,.72,-.2,.6]],burn:[[.28,1.32,-.22,1.2]]},Mf={house:"abc",villa:"ab",slab:"ab",apt:"ab",fapt:"ab",tower:"ab",shop:"abc",office:"ab",otower:"ab",factory:"ab",park:"ab",forest:"ab"},yf={fapt:[1.3,.2],office:[1.9,.35],hotel:[1.6,.2],ecot:[1.5,0],slab:[1,.2],apt:[1,.22],tower:[1,.25],otower:[1,.3],mixed:[1,.15],villa:[1,.15]};function Hc(n,t){let e=0;for(let c of n)e+=c.p.length;let i=new Float32Array(e),s=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e),o=0;for(let c of n){i.set(c.p,o),s.set(c.n,o),Gc.set(c.c);for(let l=0;l<c.p.length;l+=3){let u=t?.38+.62*t[(o+l)/3]/255:1;r[o+l]=Gc.r*u,r[o+l+1]=Gc.g*u,r[o+l+2]=Gc.b*u,a[o+l]=c.f[0],a[o+l+1]=c.f[1],a[o+l+2]=c.f[2]}o+=c.p.length}let A=new Un;return A.setAttribute("position",new hn(i,3)),A.setAttribute("normal",new hn(s,3)),A.setAttribute("color",new hn(r,3)),A.setAttribute("fx",new hn(a,3)),A}var Bh={housea:"QEAEQEAEAAAAAAAAQDADUEAE////////hjeDdzZz8PAPsaEa////MzMjsNAN4OAOMAAAAGAGBQVQAAAAsLALMDADVAQQAHCHAgIgAAAAurqrMyMiUwMAAGBWAgIgAAAAqZlZIjIzdnZndnZn4OAOAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7+7fve3//+//////9e/V/f11V+U3c1NHfueOSHi+///f/f3P3P2MuNhchbg1Q4MVMkNidjYy3H38/9/McReByHhREBEQUREQARABEAAxFxF3NxfHdxfHzHzHjFjczY38FRGFWBi1AjAyEwNCfMdsNnZ8z8z/z8//hoZohoZo////AAAAhoZoY3NX",houseb:"AEAEQEAEAAAAAAAAIAAAQEAE////Z2cm4PD//e3e3+3+De8OMDADECACAAAAAAAAMDADIBABD///VTVDDQ3wCgoQEA3+3e/ecAAAAFAFBwdwAAAAsLALECACIgIAAFA1AwMgAAAAmJh5IiIiAQEAAFBVAgIAAAAAdQUAIiIidnZndnZnZ+f+AAAAdnZndnZnAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AxgZwfQ3Q3QAAAAAAAAAAAA/v6sqdnv7///NCMyUyRSVCRSYmI2lpZp/u7uAAAAlpZplpZp",hanok:"kJAJkIAIlJSZAAAAQHAHkJAJVkZ0VkZkAAAAAAAAAAAARUVkQjITRkZUAAAAAAAAQkI0MjIzQiICECAyAAAAAAAARUVUQjIjQhIBETFDAAAAAAAARUVUQkIkRlZlMUFEAAAAAAAARkZkQTETAPD/Z2d2/w8A/e3e3+3+3e/e////////////mYmY7u7u7u7eEQEQAAAAAAAAAAAAeHiXIhIREAAAASEiAAAAAAAAdYVoEREhdnZndnZn3e3uAAAAdnZndnZnAAAAACACIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+//++6v5ateVqr/q/a6u///+/u/u//b/d/f292/2LuNhbtbtVtbUFt7tnZrY3VGV0t1dEQASAuEhQAAAAUAAAAAAAAAAwAwAjMgJDNAOESDi0i1jbvY37BQCFWAi1BzBXBQW3JEJkNiZkjbh9R4e9TZSNCEjd3Z3939/d152X2dlndpdWZXU2ZJYEMGAE/d+92/uNiNgoAoIIAAAAMAAAUDUgYlIAmWnJ3Jx5AABQhQUAAAAAAAAAAAAAAAAAAAAwAwNwAACAeAiAWAW4i1vYAAAgAgIAAAAAAAAwOXMpAjJpjYjNfIzdv8u/e7vf/c/t3v7d2M2o2tpoh8g3Y4M3e8drNnZ77N682+uMuNtYdbUIYHYAMGAAMDMgYjIAo2pD1KQDAABQhQUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAWAW4i1vYAABQBQVwAAAAAAAwAwAjAgJjDIBMBATc",housec:"YGAGYGAGAAAAAAAAUFAFYGAG////////3HzXzHzH3d3d3d3djJzZJWVG3d3dZmZmQAAAADADExMxAAAAoKAKcHAHVCQiABARAhIRAAAANHR3hmZWUgIAIkJEAQEAAAAAeGhGVXVnZhYhAHCHAQEQMyNC3NzNZ0dUZgYAAFBlAQEQNCRC3NzNZ2d2iQkAElJ1AQEQJDQz3NzNNWV2dnZndnZn/e3+AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3/9//n/v4nfPcMIHBsz/zPbMzP///PzPzP6y7b/e273P2MyNhcx8xnxsYXx8xnZsY3AGAgIgIgUQWBuFhREAEQUREQAAAQEQEwAQABMAAhFQFlJha1jFjcvY38FxGHWBjHFzFnFhbHACBgNgZga7YrImIrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvlvenb3+6l76/+/qolrC7KxyJFIEcCA0S1RbNUWb/+/f/f2/2/2LmNhbVJUkMlIEADBgdgYgy3zr7s67UAWAuFhQAAAAUAAAAAAAAAAgBQBlJga1VQW1u1u1i1jbvY37BACEWAiUACAgAgIwa7ZrJmZ7v7vvvr7v",villab:"8PAP8PAPAAAAAAAAUEAEYGAG////vKyq////////////////UNDN7e3ei3unZjZT7a2Kqrq7hzcD/f3f7t7ddkYk/f3fcIB4djYDIIB4zMzMU0Mk/f3fMhIh5OR+IJB53d3dMkI0/f2/h2cG7u7e////7t7dd1dV////eIiIMwMAADAzEgIgAAAAh3d3ZWVWZQUAEUFEAgIwAAAAeGhmRGRWRBQhAKCqAwMgMyMy2tq9VjZDVQUAAGBmAQEQMyNC2tqtRlZlqQkAAWFmAQEwIzMzytqdNVVlUCACAJAJBBQhAAAAoKAKYEAEdnZndnZn/e3uAAAAdnZndnZnAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AxwdASwvQAAAAAAAAAAAA///u6KhJTe3/RCRCVCNSQyRChTUTpqZqzo7oAAAAp6d6AGBG",villaa:"YGAGYGAGAAAAAAAAUFAFYGAG////////////zLzL////////t8d8x/eP+Oh+59d919eN2LibuamKqLh7////////////////AAAAAAAAAAAAAAAAVEQkAHBHKDhzAAAAtMRslnZXVHRnIlJFh7d7AAAAZpaJZlZFVBQBEWFGRjZjAAAAx8dsp6d6U0NERERUqLiLAAAAmKiadnZnZAQAM1NFNhZhAAAAxqZKZZV5VSUidlZVqIiIAAAAmGhWRHRndjZDAJCJCAiAJCRC9vZvmWlmdpaZVra7mpqZRVVl7e3emWlmdgYQAYF4FwdwJTVT9uZuqqqqd3d3doaImZmZVlZl7d3dmamqmAgAM3NnBwdwNSVS5vZvZ5eZu1tVmIh4mHinVkZk3d3dZ5eZZxchAJCpBgZQAgJA9fVfeFhVl7e7Z9fdamqWinq3////iVllZwcAAHBnBQVQBARA9fVfeXmXmIiIZ4eIaWmWeoq4////iZmZiQkAInJnBQVQBAQg9fVfNWWGzGxmmZmZaVmle3un////VoaYxrZr9fVf////AAAA9fVvp8d8dnZndnZn7e3eAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA383frd3//s/+///u6M7Y7e2IiMg4g4NIjciNSIit/+/f/f2/2/2LqNhbhag1Q4MFMkNihjYi3I3s7t68UAWAuFhQAAAAUAAAAAAAAAAgBQBlJga1VQW1u1u1i1jbvY37BQCFWAilAiAyAwNCbLZsJmaMv7vvvr7vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//f/9///N3P2cydmMz/zPjMy///+/u/u//M/c/f2s2/2LuNhbtbtVtbUFxrxWhcU2k4mDyJgzQASAqEhQAAAAUAAAAAAAAAAwAgAiMgIyJAKEOCiki1jbrY37BQCFWAi1BjBWBQW2IzJTNSWDjKiMOIjM",fapta:"YGAGYGAGAAAAAAAAQFAFYGAG////////////rKzK////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAugrQ3w/w/w+wIgIgIgMgMwIw/f3/////////VxZRhheBdxdxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7/7/v+///////////////////P/M/Pyczvyemcm+//////////+vuvqPlrlmlpYmx5zH/Mx3///////vtVvF/LyFUFVAhFQgBFAkIgJ0SlSqekrqq1r776/7z4z//8//RiSmikq2J3JnJiaXr+rPfKz/////7///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////v/u/v6+7/7PvOzv////7////f/t/v7N//+/+/uP+f+J6Pg5x+x3t8dX577H/OyHYxajymqDMBNAhDQwAhAyMwNSJBJkViaERhSWiUnGr4rvzq7/STS5i0v5N1OHODjnZ4Z3V2e3ncnNjJz9ZUU0AIA4J0dkAAAAYLBrqHhnVBQREWE2RkY0AAAAx6eqqamaYwMAQ2NGIREBEQEQqqqKdqaahzczqQkAgFCVAQEQALC7iFhV7r7ufu7u6b7Z7e15krkScZGSKbJJlCRZnrmOWJh+233b7d277O58d+d8gHgwU4MAQ1SDmEhTG5E7cxMbYBaQuWlwABAAcAAAABAQAQFQARBxVwcRFhFmFha2nHncvZ3sAABwdwdwE1EzAxNTexeLWHiba7Y7E2N729u9qIh4MoJ4EBARAHBHdxcBZ0dEAICYIDADZFRFzt7tuop4QRERAWGGM0NUVERE/u6uzMy8hAQAQ3NXNiZSIiIStGQGiMi87u7uRKSaSZnJVHRn7u7udra7zYz938/92I3Y/d24gYgxs4ORFYHFnBwlXIWMKFjc373//9/////v3v7Ph9hHJIQnyyyrmsqLNJOkujpkkRnh/p7BFREVwRElUhUiIlKCJRJFhCRlWRX5b1/5787//+//FyHnzh7XK4JLJCQrRGSkikqU//+vavq/qrqr/v7vd0c0VkZEiAgAAHB3ZUU0AJBJJ0dkAAAAUNBdzIyIZQUAAGAmRkY0RERE6trt3d3ddwcARHRnIREBNDQzzc3smcnMqkpE////nFyVyZlZ////zHx3/r/+///+6b7Z/e15krkScZGSKrJKlCRqr7r/b6//3H38/9/s////////9P9EZPQEQ2SjmkqTHZE9cxMNUAXg7l7wCAAI8AAIgAgAAICQAACwmwsABQB1Bwfl7/7/7+//BAD0/w/0A5BDBARjvQutmrqdfOc8A3N8////zJyZMoJ4M4N4AKCaiAgAZ0dEAICYIDADUkJEz9/tzIyIQQEAEXGHM0NUZERE//+/3d3dcwMAMmJWNiZSAAAAtGQGmcnM////RLSrSZnJlcWc////d8fMzYz938/92I3Y/d24gYgxs4ORFYHFnBwlXIWMKFjc373//9//////3///hdglIoIFzCy8m8usNJOkujpkYAbw/2/wCQAJ8AAJkAkAAJCgAwBDpARjNgP2bz/2////////BQD1/w/VDKAsAgIsRGS0q0uU//+vavq/u8vM////d0c0dzdDiQkAAHB3ZUU0AJBJJ0dkAAAAUNBdzIyIZQUAAGAmRkY0RFRF6trt3d3ddwcARHRnIREBNDQzzc3smcnMqkpE////nFyVyala////zHx3/r/+///+6b7Z/e15krkScZGSKrJKlCRqr7r/b6//3H38/9/s////////9P9EZPQEQ2SjmkqTHZE9cxMNUAXg7l7wCQAJ8AAJkAkAAJCQAACwmwsABQB1Bwfl7/7/7+//BAD0/w/0A5BDBARjvQutmrqdfOc8A3N8////zJyZMoJ4M4N4AKCaiAgAZ0dEAICYIDADUkJEz9/tzIyIQQEAEXGHM0NUZERE//+/3d3dcwMAMmJWNiZSAAAAtGQGmcnM////RLSrSZnJlcWc////d8fMzYz938/92I3Y/d24gYgxs4ORFYHFnBwlXIWMKFjc373//9//////3///hdglIoIFzCy8m8usNJOkujpkYAbw/2/wCQAJ8AAJkAkAAJCgAwBDpARjNgP2bz/2////////BQD1/w/VDKAsAgIsRGS0q0uU//+vavq/u8vM////d0c0dzdDiQkAAHB3ZUU0AJBJJzdzAAAAUNBdzIyIZQUAAGAmNzdDRFRF6trt3d3ddwcARHRnIxMRNDQzzc3smcnMqkpE////nFyVyala////zHx3/s/+///+6c7Z/e2JkskigpKSKsJKlCRqr8r/b6//3I38/9/s////////9P9EZPQEQ2SjmkqTLJI8gyMMUAXg7l7wCQAJ8AAJkAkAAJCQAACwmwsABQB1Bwfl7/7/7+//BAD0/w/0A5BDBARjvAusmrqcfOc8A3OM////zJyZMoJ4M4N4AKCaiAgAeDhDAICYAQEgUkJEz9/tq3uHUQEAEWGGFQWAZERE//+/vLzLcwMAInJXCAhwAAAAtGQGeanK////RLSrKprZlcWc////d8fM3q3+39/+6q7a/e3apKpU1aV0RaSleko1XaWNOFjd393//9//////3///hdglMoIFrDqceamsU3Wz21tjYAbw/2/wCQAJ8AAJkAkAAJCgAwBDpARjNgP2bz/2////////BQD1/w/VDKAsAgI8Q2STqUlz//+/a/vfmqq6////dwcAdzdDiQkAAHB3VhYRAIBIAwMgAAAAUNBdeVllZgYAAEAkAgIgRFRF6vr/eXmXdwcAImJ2AgIgNDQz/v7vRmaWqysi////jQ2wyala////mnp3/8//////+8/7//+7sMsAsLAgCcAZIQFpn8n/b5///b/9///t////////9P9EZPQEE2FzJxeDBiBWtQUmYAbg7m7wCQAJ8AAJkAkAAJCAAQCRiQkhFgF2Jxfm7/7/7+//BAD0/w/0A4BDBARjlil2h5cmfeddJXW9////aFh1AFBVM4N4AICYeAgAQAAAADADRUVUAAAAcKAKkIAIdnZndnZn7e3uAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAz5zfrc3//Z/9///t1p3G7Nx2ZpYmcmJGbJZ8R2es/+/f/f2/2/2LqNhbdaclQnIFIEJgdiYgzHzs7s68UAWAuFhQAAAAUAAAAAAAAAAgBQBlJga1VQW1u1u1i1jbvY37BQCFWAilACAgAgJAbLZsJmZ8v7vvvr7vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//f/t/v6d3P18l9d8z/zPfMy///+/u/u/7J7c/e2s2/2LuNhbtbtVtbUFxrxWdcUmcXcBkHABQASAqEhQAAAAUAAAAAAAAAAgAgACIAACJAJEBCSki1jbrY37BQCFWAi1BiBWBQW2AQBRJQVxTKQMAECc",faptb:"gIAI8IAI0AAAAAAAcIAIkPAPgIAI9oY4wAAARVVFgIAIk/NvYGAGZmY2AAAAREQ0UGAGU2Nm////////////zLzL////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/w/w/w/w/w/wMwMwQwJAQgNA////////////dwhwiAeAdwdw/19lD///AODuysqs////NASA////CUkkDg7gm9vdVvb/7w/w/////////f/t/v6d3f2NmNid3/3vnt7/////////6p76/++6///////////////v7f6NmOiNg5hTlYUjAADwvw/wDwAP8ADv8A+g6vqAAAAAgAAgAABQJQWw////v///D+D//w//rYr976/9AyCDiAiTWrVaJVWaaKY4I2OYjajdnY393q3+/9/+7K78/+/cxqyW2ckm3/3PnNz/NpMGIDAGkSmx25th/9//////////////8A8A8PAADwAPAABv/w/fbf3//w///////w//////BgDG/AyWAWABAAAh3/2/a9vf/////////////////19lD///AODuysqs////NASA////CUk0Dg7gq8vcVvb/7w/w/////////f/t/v6t3f2dqdmd3/3vnt7/////////6q76/++6///////////////v7f6dmemNlZllppY1AADwvw/wDwAP8ADv8A+g6vqAAAAQgQEwAABQNQWw////v///D+D//w//rYr976/9FTGViRmVWrVqNlaqeKc4Q3OYjajdnY393q3+/9/+7K78/+/cx6yn2spH3/3PnNz/NpMGQDAGo0qz26tj/9//////////////8A8A8PAADwAPAABv/w/fbf3//w///////w//////BgDG/AyWA2ADAABD3/2/a9vf////////////////ZEQ0AGAGOEh0AAAAt8ecp3dXdBQREXFXR0d0AAAAysqsqKiKUwMAQ2NGOChyAAAAysp8hqZ6dkZEAJCJCRmRU1NF/v7vqnp3hxcRAZGJGQmQRFRF/v7vu7u7iAgARHR3CQmARERE/v7feKiqhxcxAJCZBAQwcnJH////ilp1iAgAAHCHAwMwZXVH////ioqoeAgAM2N2AwMwdGQ2////V3enhiYSAJBJKDhzAAAA+vqvhlZFhQUAAHBXODiDAAAA+vq/hnZnhgYAIYFYNydyAAAA+/u/ZIRoiCgiAKCaChqRYGAW////mGhmmAgAAICICQmQcWEW////iIiIiAgAIpKZCQmAYWEW////Z4eYiAggAJCZBAQwcnJH////aEhkiAgAAHCHAwMwc3M3////aGiGeAgAEnKXAwMwZGQm////RmaGdAQAAIAoChqRAAAA1dV9RCQidAQAAHBHGQmAAAAA19d9MkJElwcAAJCJCQmQUGAG////RDQziAgAAICICAiAUGAG////M0NEiAgAAICoBwdggIAY////NCQyeAgAAHCHBgZgcnIn////IzNDdnZndnZn7PzfAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3s3erd3+7c79/+/t2M3Y7d2IhsgmgoImbcZ9J2et/+/f/f2/2/2LqNhbdKckInIEICJghiYg3I3s7t68UAWAuFhQAAAAUAAAAAAAAAAgBQB1Jwe1VQW1u1u1i1jbvY37BACEWAikACAgAgIgfLdsJnaMv7vvvr7vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//f/t/v693P18t9eMz/zPjMy///+/u/u/7L7c/e2s2/2LuNhbtbtVtbUFx7xnhsY3c4djtnYjQASAqEhQAAAAUAAAAAAAAAAwAgASMQEiJAJ0Jyeki1jbrY37BQCFWAi1BzBXBQW3EyFjNhaDfKdsJna8",shopa:"QEAEQEAEAAAAAAAAIBABQEAE/v7v/v7v////aGiG3e3e/v7v3Q3QDd3dDw/wV1eFy8u8BARA1+eO6OiO////IhIR/PzPyMicUyMSAHBHAgIAAAAAdGRmZUVEhAQAEUEkAAAgAAAAZoZIM2NWUAAAEEAEAgIgAAAAgIAIYGAGdnZndnZn3e3+AAAAdnZndnZntbVbU3NHi7vbAAAAtbVbYyMCdFQ1tbVbrY2oAAAAtbVbIGAm",shopb:"UFAFUFAFAAAAAAAAMDADUFAF////////////eYmo7e3u////lzcj/t7dn2/2VjZjy8u8I2Nml0cUQJCJb2/2NjZzy8u8IyMyqEgEUJB5b2/2Nzdjy8u8IyMyqDgDQZGJb2/2NkZky8u8EiIy3f3vM6N6b6/6RlZly8u8VhYhATEjMoKIiMjMzPz//////////////////9/d3X13dzczMwMQu+vOzu7+/+/+/+/+/u7Oy+u+mbqbyr3L3b3b3bzbvLm7qbmrAQEQAQEQAAAAVVVl0NANpKRKVAQAAEA0AAAAAAAAZWVmVFRFdnZndnZn3e3+AAAAdnZndnZnAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAvYvdnb39243r/t7rt4u367t3dYdFdHRFW4V7R1eb7+7f/e2/2/17l9dLdJckQnIEQ0RjdkYju3vr7r67QARwt0dAAAAAQAAAAAAAAAAgBABUJQW0RAS0u0u0e0fbvX37BAB0RweUAyAjAgJDW7VrJlZ7v7vvvr7vkJAJkGAGYDADMFAFUJAJkKAKoKAKoJAJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+/fvf3/8O+w+/sQC+ArEgJ7v+u/e7u//++/u/u/uxvL/Ly72/2LuNh7t7tntrYHt7tXdbU3I3JDFCRDYQaBuGhxEAEQcREAAAAQAQEwAwATMQFDNgN2Rze2i3jLvIz7FwGHeBi3FzFnBha3E0FTNRVze7dLRHQb",shopc:"QEAEQEAEAAAAAAAAEAAAQEAE/v7v/v7v////h2d2/u7u/v7v/l7lXu7u////d2dm/v7vY3NXYgIAAGAWAwMwAAAA08MMMkIkYkIUYnI3JSVSAAAA19dtZGRGdnZndnZn3u7+AAAAdnZndnZnwMAMgJAJrt79AAAAwMAMYBABgGAGsLALzr7bAAAAsLALIGAG9vZvuLiL////MiISuMiM1tZ9",market:"dnZndnZn3u7+AAAAdnZndnZn3f3//////////////////////////////////9/d3t79/9/9/9/9/9/9/t7d7d/t/9/9/9/9/9/9793t0NAN0NANyLibAAAAsMAM0NANYGAGMDADAAAAAAAA0NANYGAGYGAGQEAEEBABAAAA0NANcHAHQEAEUEAEEAAAAAAA0NANcHAHQEAEUEAEAAAAAAAA0NANcGAGQFA1tbVbqHhXAAAAU2M2ZIRYU2OGvMzMN0eUJCRCh6eaZWV2UVElUUEUdYVoAAAAYnI3ZGRGVWV2VjZjSVmVIyMyqZmZVmZWUGA2YlIVdnZXAAAAYnI3Y2NGVmZmd1dVWUmEIyNCmZmZZmZmtbVbYmI2ZpaJAAAAc3NHdGQ2zLzLh1dFSDiDJDRDqYl4eGhmgHAHAJAJns78AAAAkJAJUEAEcGAGYIAI39/9AAAAkJAJUDADgJAJcJAJ3g7gAAAAkJAJADADwMCMyJhplkYUQYEYgaEKoMAMAAAAAAAAAAAAAAAAAAAAAAAA7t7ere3+7d7t/u7t2t2q6tp6qtqaeal6rtqeeamu7u7e/e2+2/2LqNhrlqlGdJQmlnlWdZU2pnrW7a2GczeDuHhjMDMwYzMgATAhIgIxFjFmNhaGZza3i2u3i2jbvY37NiOGaDimJjJGJCR2ZoZWNWV2vrvejb3uxaUKoJApklIlUqJ6p8eMyMhcAAAAAAAAAAAAAAAAAAAAAAAA/+/fvf3//e/t/v7t3O2M6Nh8zuyuesqu7+6/q+u/7e7d/e292/2LuNh7t7tnprY3pKp0d6c0h3jH7IyXUyWDuFhzMCMwczMwASAxMwMxFCE0MxOURSSVmUm1i3jbvY37NzOHeDi3NDNkNjakN5N3Nzd3nbnNnJzt",officea:"YGAGYGAGAAAAAAAAYGAGYGAGcwMAAHBHBQVgAAAAhoZYEiIiqMisEiIiAGBWAAAAAFBFqAgAqcnMzKyauam6QyNCd3d3zMzMqAgAALCrBweAUjIT2dmtEhIh3OzeEhIhAGB2EUFEALCLuwsA/v7v/u7uu7vLiHiH7e3u/v7vywsAANDtBweAYVEV/v7/ISES////ISESAGB2EWF2ANDdzAwA////////u7vLupq5////////zAwAANDtBwdwcFAF////EiIi////EiIiAGBmAHB3ANDt3Q0A////////u7u7u6vK////////vAwAANDtAAAAcGAG////ARER////ARERAAAAAHB3ANDtvQ0A////////AAAAu6vK////////////////////y7vL////////xtZtt6eK////AAAAp6d6xcVsYAAAAGAGCAigAAAAsLALMEAEdnZndnZn/f3vAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wtARwfQ3Q3QAAAAAAAAAAAA/d1XWJj+////MxMxQxNBQxNBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AxwcgKwvQAAAAAAAAAAAA///u6ZlHTd3/QyRCNCIyMiMy",officeb:"YGAGYGAGAAAAAAAAYFAFYGAGgSESALBLCAiAAAAA9/dvVEQ0kAAAAIA4CAiAAAAA8PAPYGAGkAAAAJAJCAiAAAAA8PAPYGAGgwMAIIAICAiAAAAA8PAPYGAGtAQAMnIHCAiAAAAA8/MvM0M0AAAAAAAAIhIxAAAAp8c8gnJXAAAAAAAAMyNCAAAAsMAMkZEJAAAAAAAAJDRDAAAAsMAMkJAZAAAAAAAABCQyAAAAtMSMdYUYAAAAAAAAIxNBMyMy2+vemIh4AAAAAAAANCRCMyMy3OzeqamaAAAAAAAQJDRDMyMy3OzeuamaAAAAAAAABBRBMyMy3Ozeh6eaAAAAAAAAFARAVCRC7f3/qnp3AAAAAAAAFRVhVERU7v7/qqqqAAAAAAAAFgZgZTVT7v7/qqqqAAAAAAAABQVQVDQz7v7/eJipAAAAAAAAAwNAMhIx7v7/iWl2AAAAAAAABARQNDRD7v7/moqoAAAAAAAABQVARCRC7v7/iZmpAAAAAAAABARAMyMi7v7/Z4eYAAAAAAAAAAAAMiIy7v7/VzdTAAAAAAAAAAAANDRD7v7/R1d1AAAAAAAAAAAARCRC7v7/V0d0AAAAAAAAAAAAMyMi7v7/NUV0ysqsZWVWIXF3AAAAAHBXdgYA7e3eh3dnIXF3M1NFAJCJiAgA////eHh3AHB3M3N3AJCZiAgA////Z1d1AGBmIXF3AKCqmQkA////NTVTAAAAIXF3AICYeQkA////////////vLzL////////19eN2Phv9vZv9tZ9////////AAAAAAAAkAAAAIAISkqkAAAAsLALcGAGdnZndnZn/f3/AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//f/t/v7N3f2dydmd3/3PnNy///+/u/u/7M7c/e2s2/2LuNhbtbtVtbUFx7x3l8c3lZl1x5dFQASAqEhQAAAAUAAAAAAAAAAwAQARMQFBFAGESBiki1jbrY37BQCFWAi1BzBXBQW3FUF1NxeVjKh8R4fMlpZpQnJXve3+AAAAlpZpZBQB",factorya:"4OAO4OAOuoq4AAAA4OAO4OAO57eb9fVv////eFh1/v7////v2LiLh5eJZrb7iGiG/v7////v////iYmoZtb9h5e5/v7////v8fEP8PAP8PAP8PAP8OAO4PAP8PAf//////////////RFRFRFRFVFRVRF4rIbsaEKoPAP8PAP8PAf8fE/8+Mu//////////////VVVVVVVVVVVVVVYDADAHAHCQmQAAAAwMAMcFAFdgYAEnJ3CAiAERER29u9RWV2dnZndnZn7u7uAAAAdnZndnZnsLALsLALsJAJkEAEQBABEFAFUKAKoLAL3s7c3MwMCMi8vMzcAAAAAAAAAAAAAAAAtrYLsGAGYCACIGAGYBABEHAHcKAKoLBr3Ly7ubmbmrq7vb3bAAAAAAAAAAAAAAAA",factoryb:"AOAO4OAO7+8OAAAA0AAA4OAO////Z2cm8PDv/u7u7+7+Du8O8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP////////////////AAAAAAAAAAAAAAAA///////////////v/v7v/v7/////////mgqgqAigqgqQmgqQmQmQmQiQeAdwlwmQwMAMwJAJkGAGYCACIAAAAEAEQMAMwMAMwMAMwMAM/+/u7u6+uenOzu7+/+/+AAAAAAAAAAAAAAAAAAAAwMAMwLALsGAGYCACIAAAACACIGAGYIAIgMAMwMAM/+/e3e2+uem+vu7u7+/+AAAAAAAAAAAAAAAAAAAAMwMAAGA2BwdgEiIikKCaRFRVUAAAADADCAiAAAAAMHAHUFAFdnZndnZn7v7/AAAAdnZndnZnlGQ2EIBIDb3rAAAAtbVbIBAB",eco:"QEAEQEAEAAAAAAAAQCACQEAE/v7v/v7v////iGiG/t6d/v7vyIgIkPD/////YkIk////QFAF//8PcKB6////Q3MX////UEAEIAAAAHBXBwdQAAAA2ppZVVVlAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AwwNASwvQAAAAAAAAAAAA///u4rJMTv7/VSVSRSNCQyVCdnZndnZn7u7uAAAAdnZndnZnIiIi5eVeZgYAAAAAxUUEUcFc",farm:"dnZndnZn/+/+AAAAdnZndnZnEVFFlZVZ/+/OAAAAclIVlZVZEBABlZVZ/7+7AAAAgmI2YYFIUjIjlZVZ/s7cAAAAgnI3UIBIUUEUlZVZ3e3+AAAAgnI3UYFIU1MVlZVZzv7/AAAAdHRnYXFH3+3PnNzf/+//3////u/e/f3O7O68y+uMzeydicmd/f/N3PyNydxplsY5k5kzg5MDtouGyLgm283L/NxrIAJghiYwAAAAMAAAAAAAAAAgAgBCJARiIgJyZyeCaTbJjGzZAwBjNgaTBiA2AwOGS2SLKEjLfYfNbHz93+2/a9vf/+//3//v/u/+7//O7e69y+t93e1tdtZt/e/N3PyNudtpZrY5YWYRcWEBtXuFyLgl+s/K7PxqIAJghiYwAAAAMAAAAAAAAAAgAgBSJQViIgJyZyeCaTbJjGzZAQBhNgZhBSAVAQF1WmWKKFjKfYfNbHztz+y/a8vf/+//3////u/u/v7e7O682+t8zOx8d8ds/f/N3PyNudtpZrY5cmcScXECtXuF2LgV6t7K/OxqIAJghiYwAAAAMAAAAAAAAAAQAgBCFARiIgJyZyeCaTbJjGzZAgBiNgZiBRAVAQF1SmSKGEjafYfNbHz93/2/a9vf////3//v///v7v7f/f+92/t93f19d9dt/e/N3PyNudtpZrY5cmcScXECtXuF2LgV6t7K7OyKMANghjYwAAAAMAAAAAAAAAAQAwBDFASDMwODiDiDaTbJjGzZAgBiNgZiBRAVAQF1SoSKGEjajYjNjIztNjZjMTEjAAAAAAAAJTVjNjZj////VVVV/////d3d393tzd7NcwMAAFA1BwdwAAAAg6M6ABABd7e7u+ve7f3f/f3f/f3P/Pzf/f3f/d3d3a26q1tFeHinq3u3u3u3u3uXmHh3MiQyNCMyMyMyMyUyRSJCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3NzN3NzNu8vMRDRD3NzN3NzNAACw6wsAAAAAAAAAAAAAAAAAAACwCwvgAADg7g7gAACwCwvQvgve7b2+6+676+uLvOvcDb28CwALAADbqIrI3Ky4goiSuYmCKIKYiSm4i4jLvIzbuova3b3azry+28sOm4nbvZ3rnLm8i5vsy9zbvc0L0N0A0NAA///////////////////////////////////////////////v//+/+/uf+v+q+vp6+v/q/v6q///////vl2m365uXcmeCmHhyKGJ4dyeoiWipqorpmWnp7p7pv5v/77//ini6m4v6eqeqenr6r+rvrq7/7+7/7+//",hotel:"YGAGYGAGAAAAAAAAYGAGYGAGZGQ2AJB5KEh0IhIhycmMiGhmdTUzAHBnR0d0EiIiycmMmIh4dBQRIoJYRzeDIyMyyMiMqKiKdgYAQlJFNydyIiIiyMiMdpaJVWVWAJCZKEh0U1M17e3OmWlmhzczAJCJR0d0RERU/f3fqpqZdwcAIoJ4RzeDRERE/f3fqrqriAgAVGRWNydyREQ0/e3edqaaZlZVAJCZKEh0YWE2///vqnp3iDgzAJCZR0d0Q0NE/v7vu6uqdwcAIoKIRzeDVERE/v7vu7u7iAgAVWVmNydyRFQl////d6eqdlZVAJCZKEh0YmI2////qnp3mDgzAJCZR0d0ZFRF////u6uqiAgAMoKIRzeDZGRG////u7u7iAgAVWVmNydyVHQn////d6eqd1dVAJCZGSmCcnJH////mmp2mTkzAJCZKCiSZGRW////q5upiAgAI5OJKSmSdHRH////q7u7iAgAVXVnGAiAZHQn////d6eqiEhEAJCZCQmQcnJH////iWlmmSkiAICICQmQZGRW////moqYmQkAIpKZCQmQdHRH////iZmpiAgARXV3CQmAZHQn////ZoaYhxcxAJCZBwdgcnJH////Z0dUiQkgAHCHBgZgZGRW////aGh2iQkAEYGYBgZgdHRH////aGiGiAgAM2N2BgZgZHQn////NlZ1////////////zLzL////////2NiN2NiN////AAAAyNiNyNiNdwcAAHBXTU3UIiIizMzMVVVVwAAAAAAAABABEAAAAAAAAMAMAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAABABEAAAAMAMAAAAAAAAAAAAAAAAAAAAAAAAMCACQEAEAAAAAAAAQEAEUFAFdnZndnZn/v7fAAAAdnZndnZnAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wtASAjQ3Q3QAAAAAAAAAAAA/e16ebn+////NCMyUyRSVCRSAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AyAgwOwvQAAAAAAAAAAAA///u6al7fu7/VCVSZSNiQyRCdEQkNHRXXl71AAAAl5d5IBAB",lab:"QEAEQEAEAAAAAAAAMEAEQEAE7u7u7u7u////h2d27u7u7u7u///PDPz////////////////////v/v4P///vDv4P/P/c/f0MwPwAAMAQ4A4AAOAQ4A4A8OAA/v/e/f0OMiMSATESISIRESEREiESERECIyIDACADMyMDADADEBHQDR3wEBEAEBAAEAEAEBAADgAOAAD+DADcDQ38wMAMwNAN////MzMj4OAOsLALdgYAAHBXBwdgAQEQydm9NDRD4LALsAAAAIAIgOAOAAAAAAAAEiISIiIii3vKzr7s7b3b25uIh2eG////////////////////gAAAAHAHCAiAAAAAwMAMUFAFdnZndnZn7f3/AAAAdnZndnZntbVbEFA1cMCsAAAAAJBJtaVatbVLU1M1EFCVAAAAAJBJACACtaVKMTETEFCFAAAAAJBJADAjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3////////v/f/N7Pyd3/2/m9u///+/u/u//u/e/f2+2/2LuNhbtbtVtbUFtrtmlrY2xZyV6clVQASAuEhQAAAAUAAAAAAAAAAwAwAjMgJTNAOUWTm0i1jbvY37BQCFWAi1BjBWBQW2JVJlNiaVnrmeWZnu",coal:"4CAC8PAP7w/wAAAA8PAPAMAM8PAP8PAP8PAP8PAP8PAP8OAO4NAN0NAN0OAO4PAP////////////////////AAAAAAAAAAAAAAAAAAAA8PAP8PAP8PAP8PAP8PAP8PAP8PAP//////////////AAAAAAAAAAAAAA////////////////////////////mQmgqQmQmAiAiQiAmAqQmgmQmQiQP4PPDDz//Y/9///92Y3Z/d1pkIkgYpIAA4ATAQED///f/f2fyfw5A8MJEAEAABAAIAIQYSEA2m3q/t6aAAAwkwMAAAAAAAAAAAAAAAAAAAAgAgKQAACQmQmQOQPZnT35AAAwAwMAAAAAAAAAKpIaASFqn5nvnp7/DCDMfAzswCzg7s4AAyBzBwcTNSNVFTU1UCUgMlJw4A7A7OwAyOwocsIIIHIAMCAAUDUQEVEAcBcAAHAAAAAQAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAHIDBzoAAAgAgJwAAAAAAAwAAAQAQEQAAAAAAAAdnZndnZn7f3/AAAAdnZndnZnhwcAAJCJCAiAVEQ07e3eVVVl",gas:"ANAN4OAO7///AAAA0HAH4OAO////z////////////v/+///u7P6s6uo8z/yfOcnP///////P/P+cyflslskGMJAGozqj6qpD/u/+///OcAeQyXlgAAAAYAAAAAAAAABABwCXSQnHdwfHzHzHnGn8z5/8BgCWaQnGA0ADAAAznsmuSpruz8z/z8//AAAAAAAAACACIAAAAAAAAAAAAAAAAAAAACACIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACACIAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAACACAAAAAAAAAAAAAAAA8OAO4PAP8PAP8PAP8PAP8PAP8PAP//////////////AAAAAAAAAAAAAA4OAO4PAP8PAP8PAP8KAKoMAMwOAO//////////////AAAAAAAAAAAAAAkNAd0YEYgREBEAAAAAAAAJAJd2d2dmZWVWV2AAAAAAAAAAAAMgIAAIBoCAiAISES3My8IjIzdnZndnZn3+/uAAAAdnZndnZnkJAJkJAJ7v7/AAAAYIAIlpZp",solar:"qop4u9vd////YkIU7s7McHAHmYl4utrd////YUEU7s7Md3d3AAAAAMAMwAAAAAAADu7+/u4OAAAAAAAA3b27hqaa////UmIWzOzucHAH3b2reKi6////QWEWzOzud3d3AAAAAMAMwAAAAAAADu7+/u4OAAAAAAAAu3tXu9vd37/7goIo////UFAFqlplutrdz7/7gYEY////RFRFAAAAALALsAAAAAAADu7+/u4OAAAAAAAA3b27dqaqv8/8goIo////YEAE3b2rd7e7r8/8gYEY////ZUU0AAAAALALsAAAAAAADu7+/u4OAAAAAAAAdnZndnZn/v7vAAAAdnZndnZn",solarf:"dnZndnZnvq76AAAAdnZndnZnqopou9vd////clIV7t7NcHAHmXl3utrd////cVEV7s7MZmZmAAAAAMAMwAAAAAAADu7+/u4OAAAAAAAAqopohrab////YlIV3NzNcHAHmXl3d6e6////UVEVzMzMZmZmAAAAAMAMwAAAAAAADu7+/u4OAAAAAAAAqopohrab////YlIV3NzNcHAHmXl3d6e6////UVEVzMzMZmZmAAAAAMAMwAAAAAAADu7+/u4OAAAAAAAA3b27hrab////YmIW3OzucHAH3b2rd6e6////UWEWzOzud2dmAAAAAMAMwAAAAAAADu7+/u4OAAAAAAAAqnpnu9vd79/9clIV7t7NUGAGmWlmutrd38/8cVEV7s7MVFRVAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpndqaa39/9YlIV3NzNUEAEmWlmd6e6v8/8UVEVzMzMVEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpndqaa39/9YlIV3NzNUEAEmWlmd6e6v8/8UVEVzMzMVEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAA3b27dqaa3+/+YmIW3OzuYEAE3b2rd6e6v9/9UWEWzOzuZUVEAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpnu9vd79/9clIV7t7NUGAGmWlmutrd38/8cVEV7s7MVFRVAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpndqaa39/9YlIV3NzNUEAEmWlmd6e6v8/8UVEVzMzMVEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpndqaa39/9YlIV3NzNUEAEmWlmd6e6v8/8UVEVzMzMVEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAA3b27dqaa3+/+YmIW3OzuYEAE3b2rd6e6v9/9UWEWzOzuZUVEAAAAALALsAAAAAAADu7+/u4OAAAAAAAAu4tou9vd79/9goIo////UGAGqmpmutrd38/8gYEY////VFRVAAAAALALsAAAAAAADu7+/u4OAAAAAAAAu4todrar39/9goIo////UEAEqmpmd7e7v8/8gYEY////VEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAAu4todrar39/9goIY////UEAEqmpmd7e7v8/8gYEY////VEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAA3b27drar3+/+gYEY////YEAE3b2rd7e7v9/9gYEY////ZUVEAAAAALALsAAAAAAADu7+/u4OAAAAAAAAwMAMYKAKH9/9AAAAwMAMkBABlpZplpZp////AAAAkZEplpZp",wind:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////7+/+////////dnZndnZn////AAAAdnZndnZn",hydro:"4OAO4OAOZmZmAAAAUGAGUGAG7e3e7e3e////Z1d13c287e3eMhIBAGA2BwdQAAAAppZZAAAAMgIAAFA1BgZgAAAAlIRIAAAAZAQAAFA1BQVgAAAAhJRJAAAAMEAEABAB7+/uAAAAMDADMCAC////VjZT7v7/qYloao3t3d7dVtbN3Pz//////+/u7r67uzszMwMAAAAAABABEFBlrQ3AywvQ2wtwcAAABweghxmBqRqhehVxBRABMBcxsLALwNAN////AAAA4NANsLALsLAL0NAN////AAAAwMAM0OAOpLRbxsZc////AAAAcHAH18d8dpZ5uamKy8u8MjIjAAAA7NzNSGiWi2umU1M1eXmXAwMw3NzdCgrADAzAAAAA////BgZgDAzAUCACcHAH75/pAAAAcHAHAEAEdnZndnZn3+/+AAAAdnZndnZn",bio:"///frf3v////7//////////////f/f2v//+vqvqv/v/O7PwO1+03o9MHoKoAoKAA1a2l+toF/f/N/PxdAAAgAgIAAAAAAAAAAAAAAAAAAABQBQVQAABAVAQAJwLHDCznAAAwAwOgBQAFAAClXVWtClr9TgTOXEz+cAAAAAAAAFAFUFAFUGAGYJAJkKAKoKAKoKAKoKAKoKAKoKAKoKAKoHAHxgYADAygrAywvAygqwvAywuwugrAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7+7fje3//+///////+/////P/O+cyflczux+V8eO///f/f2f2f1JhNQJcIcAUHAAkFlQxZUA/M/8//+cAABAlAQAAAAAAAAAAAAAAAAAAAAgAgKQAACQmQmQSQTZnU35AABABASAAAAAAABQLJJcBSXMn5n/n5//kJAJkJAJkJAJkJAJkIAIgHAHcFAFUDADMDADMGAGYHAHcJAJkJAJkJAJzAzAzAywvAygqwuAiwvAywuwugrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAl+fe7d2N2GgWYQEAAAAAAJB5iYmoqYmIiIiIMzEzETITMjMzwMAMoJAJ////AAAAkLALwMAMZgYAAFAVCwuwAAAApZV5AAAA8PAP8NAN0OAO4PAP8PAP8PAPAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////////////////////////////////v/v7v/v/u/v6+/f/t/v69/v/+///u263r/t7rsavB7LyxGqGquhq6rKrMvKzszazt7s797+7//+//zrzu7s7+rbrtvq79zuzuvs7+7/7/7+//dnZndnZn////AAAAdnZndnZn",dump:"3/3PLNz////////////////f/f+t2voN3f0NANAt/f/d/f0tyPwIIMAIACAAAAAAoAoA0KAA+t/a/f0aAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAEAAgCADYLQ34AAAAAAAgAAAAAAAAChAKAADaDSDdHQ39sMAMwLAb////EhIhoKAKwLALAnIXwMAM////AQEQgAAQwNANoMCcyZkJ/v7fERExEiIi7e3eAXEXkAAA8PAPAAAAEiIioLALdnZndnZnzc3cAAAAdnZndnZnoJAJsLAL////AAAAsLALsLALsLALoKAK////AAAAsLALsLALsLALsLAL////AAAAoJAJsLAL",recycle:"AAAAAAAAAAAAAAAAAAAAAAAA/v7v/v7v////iGiG7v7f/v7vZAQAAGBWBQVQAAAA1dVdMzNDoGAGwMAMAAAAAAAAwMAMMHAHqnpnzMzM79/tMiISzMzMM3N3kIAIcJAJAAAAAAAAwMAMMCACqpqJd6eazs78ISESzMzMMzMjwMAMcJAJAAAAAAAAwMAMgDADzMzMd6ea3+/+ISEyzMzMiDgzdnZndnZn7+/+AAAAdnZndnZn",burn:"4AAA8PAP/2/2AAAA8PAP0PAP4OAOcIAIK9v9AAAA4OAOkCAC8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP////////////////AAAAAAAAAAAAAAAA/////////////////////+/u7u7u7v7/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////AAAAAAAAAAAAAAAAiAmAqQmgiQiAiAiA////////////////////////////////mgqQmAiQmAiQmQmQiQmAqQmgiQmAmQmQc1MliIiImYmYVlZV7e3eZnZ3YAAAEHAHGQmgAAAAwMAMgIAIdnZndnZn7f3vAAAAdnZndnZnlGQmtrZrzq7aAAAAtrZrAFA1",water:"oIAIgHAHcDADMCACIGAGYKAKoLALsLALsLALsLALsLALsKAKoJAJkKAK///v6/u/vf3/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAppZ5l4dohkYkQiISIXFHdKR6p7d7t7d7t7d7t7d7t7d7t6dqppZplqZq///v7f3Pzf3/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAsLALsLALsLBrtrZrtqYKoEAEQBABEEAEQHAHcJAJkJAJkKAKoKAKoLAL///////////f2vrf3v7/////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAt7d7t7d7t7d7t7d7t5dZlVU1UyMCIEA0Q4N4h5d5l5d5l6dqpqZ6p7d7///////////f3Pzf3///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAMDADICACAAAAAAAAIDADMDAD7e3e3Nzd////RlZl3NzN7e3edgYAAGBGBwdgAAAAp7d7ARERgAAAAAAAAAAgAgIAAAAAAIAIAAAAAAAAAAAAAAAAAAAAAAAAdnZndnZn/e3+AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3////////////////v///f7f3P///PzPzP/v/e/f2+3P2MyNhcx8xnxsYX2M2469tI/e/d/f2tYQaBuGhREAEQUREQAAAQEQFABAB0RwekRgS2q0u2jFjcvY38FxGHWBjHGEFoFhbIfae9S3vtvrverb3+",wetland:"dnZndnZn////AAAAdnZndnZnVFQFUFAFUGBWZVVVVVVFVHRXdWVGZHRXdXVXdXVXdVVFVFRF/w/w/g7w/w/w/w/w/w/g7g7wAAAAAAAAAAAAAAAAAAAAAAAAdXVXdXVXdXVXdVVFVGRWZWUGYGAGYGBmZmZWZXVX/w/w/w/w/w/w/w/w/w/wAAAAAAAAAAAAAAAAAAAAdQVweAhwAAAAAAAA7Mysyure7e3e7e3e7e3O//////////ZRZhVhZRVhAAAAAAAAAAAAAAAA/u7e7e3e7e3O7Pzf/f3v//////////hyiCiCiCeCAfEOAOANAAAAAAAA/f3//////+/u7u7e7f3f//////////qqqqmqqaqqZweAiAhgAAAAAAAA7NzN3Oze7d3d3d3d3e3O//////////ZCViRSVCRSAAAAAAAAAAAAAAAA/v7v/v7f/e3e7f3f/f3v//////////hxiBiBiBeBMOAOAOA/AAAAAAAA///////v/v7f/e3e7f3///////////qqqqqqqqqqhweAiAiAAAAAAAAA7e3e7e3e7e3e7e3e7e3e//////////ZSZiViZSViAAAAAAAAAAAAAAAA/e3e7f3f/f3f/f3f/f3f//////////hyiCiCiCeC3/2/i9vv////7//////////f/v++2/uO7f59h+eN/f/N7PyNuOsogrIIcIcAgHAAsoty17cC/N/c/f2MAAAwgwMAAAAAAAAAAAAAAAAAAAAwAwOAAACAiAiAOAPIjDzoAAAgAgKAAgACAACCPIN8BzfcjYjdjY397/7vbu7//////////////////v/O/Px+7v5uduZu//////+P5/4HYOAHYGYAcGAAwHyA+MgA/v/u/v6OAAAAgAAAAAAAAAAAAAAAAAAAAAAAAACAAABwhweABwD3jw/3AAAAAABgAAAAAABwDoCOCAj+f4fvjn7////vjv7v////7////////////v/+//+O7/5/h+eP/f+96/td5u4GgOAGcIcAgHAA8I9g9vYA/v/u/v5uAAAAUAAAAAAAAAAAAAAAAAAAAAAAAABgAABwZwdQBgC2WwvmAAAAAACAAAAAAACADmBuBgb+fVftbn79",parka:"dnZndnZn////AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzAzQ3Q3Q3Q3AIRIhIhIhIhEh///v7///////hyiCmCiSiCeCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7/7/z+///////////////////v/+///O7v6+y+vO///////f/f+tyvqNt8t3x7cn+s/a/f2K///////fgzij2oqDMDMwgzMgAzAzIwODODOoijrYiDjY3Y3YrYr936/9NyOnijrHOoN6JzfKr9rfja3/393/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///vzv7////////////////v///f7f3P///PzPzP///v/v7P7P6cyel8x8x3x8cX2M2469tY/e/9///NcheSyXlyIBIgciIQARAhEgJRFhGGWBjGZxbHzGzHnHnszp78JxKXeSnHKFJ4FyfIjci9W4vtz8z/z8//hoZohoZohoZohnZXdWVWZWVWZRUxEyMyI2NmZmZmZnZndoZo/////////v7v7v7/////////AAAAAAAAAAAAAAAAAAAAAAAAhHRXdnZX7u7uAAAAhpZZdXVXvNuMeLiszdzdrc3d3t3u3t7O6967y+t7u9trdrZ72d2ZqdlZh6hHdIQHYHYAcGAAtXuFyLgF68672+t7AAAgUgIAAAAAAAAAAAAAAAAAAABQBQVwAABgdgZQJwKXWSmnAABABARwBQAFAAB1W3WLCFjLaVa5e2vZv8u/e7vP/s/+z//u7c7d7e2d2s2amdlaq8p7V6d7/O+8y/uMt8s3c7MHcHcAUHAAlFlklpYE2Z3J7Nx5AABQhQUAAAAAAAAAAAAAAAAAAABABARwAACAeAiAVwW3i1vHAAAwAwNwBAAEAABUSXRpBkaZjIjMfIzszvy+i8u+7v7uvu7e7f7d3e293P2sutqMzPyMiMiM696buel7t7tHhLQHgIgAgIAApYpltqYF2b2529tpAABAdAQAAAAAAAAAAAAAAAAAAAAwAwNgAABwZwdwRwSXeUm3AABABASABQAFAACFOWNpBja5e3e7a3vb",parkb:"dnZndnZn3u7uAAAAdnZndnZnh4d4h4d47+/uAAAAYmI2cmI2cmI2cmI27u7+AAAAh4d4h4d4sKAKoKAKoKAKoKAKoKAKoLALsKAKoLALsLALsKAKoKAKoLAL/w/g7g7g7Q3Q3w/w/w/g7w/wAAAAAAAAAAAAAAAAAAAAAAAAkIAIgJAJkIAIgHAHcIAIgIAIgHAHcIAIgIAIgIAIgIAIgJAJ7w/g7g7w/g7g7g7w/w/w/g7gAAAAAAAAAAAAAAAAAAAAAAAAsMAMwLALsLALsLALsLALsLAL////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///v3v7////////////////////////f///f3f3f/v/u/v7O7P6s2up82N2I2Ngo+t/a/f2K/v/u/v7OcyeTyXlzMCMwczMgAyAzIwODNyOnijrHdyfHzHzHnHnszp78OCOoejrYOoOKKDjarsreja3+zszuzs7+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7/7vzu7////////////////////////P/v/OzPzO///v/v7P7P6cyel8x8x3x8cn+s/a/f2K///////fgyiTyYlzMCMwczMgAyAzIwODOCOoijrYiCjY3Y3InHnszp78NyOXeTnHOoN6JzfKr9rfja3/383/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3Q3Q3QEAEQEQEQEQAQ///v7v7/////ZjZjZjdjdzZzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3AzQ3QEAEQEQEQAQAA/////v7//v7/dydyZyZiZidil5dpYmJG7+/OAAAAZkZEhXU3",play:"dnZndnZn///vAAAAdnZndnZncHAHgIAI/+/+AAAAgIAIYIAIAAAAkLALAAAAAAAAAAAAAAAA0NANAAAAAAAAAAAAAAAAAAAA3d3dyrq7////VWVm3MzM3d3dqsrMmJiZ7u7eFBRRREQ079/dQEAE4OAOAAAAAAAAQEAE4OAOQEAE4OAOAAAAAAAA0MAMUEAE0NANQEAEAAAAAAAAQEAE4OAOwMAMQEAEAAAAAAAAwMAMQEAEzNzd7u7u////d2d27d3N7u7ud3d3iJiZiamaAAAAmIiImZmZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q2wvAzAzQAAAAAAAAAAAA/////v7v7///ZiZiViZSZiZiwLALsKAKoKAKoLALsMAMwMAMAAAAAAAAAAAAAAAAAAAAAAAA///fvf3////////////v/v7v///f7f2v//+/q/u//v/e/f2+2/2LuNh7t7t3p7c32K2469to7e7d/e2tcxeDuHhzMBMwczMwAxAzMwNjNxN3Zzendxe3q3u3i3jbvY37NzOHeDi3OGN4Nzeofae9a3vtvrverb3+x6dapaVapZV5l6c6o7NbtcV8AAAAAAAAAAAAAAAAAAAAAAAA7/7fve3////v/v7////v/v7v/f/N7Pyt3v2+q9u+7f7N/Oyt2/2LuNh7t7t3p7cXx6yn6spH6+7L/OyLchdyp3dyIBIwcyMQAhAyEwNCJhJ2RyeGZxanimqne3fLrHz7NxOHeDi3N0N3Fzene4erSnrrrarNjKz9",bigpark:"dnZndnZn3u7uAAAAdnZndnZndmYGYGAGYGAGYGBmZkZURUVURWVmZmZWZXVndlZVVWVWZXVndmZGZDQzM1NFVHRn7w/w/w/g6wtgaQng7w/Q3g7g7Q3Q2wvgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAZjYjMmJmZmZmZmZWZWVmZjYDMEAEQGAGYGAGYFAFUHBndmZm6fnv7////v7v7//////////vAAAAAAAAAAAAAAAAAAAAAAAAdmZmd3dn/+/uAAAAiJiJiJiJh4d4h4d47t7dAAAAYlI1YlI1UEAEAFAFHU3EAAAAgIAIMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBABECACIDADMEAEQBABAAAAAAAAAAAAAAAAAAAAEwNQBTUTMSECICACIBAxAAAAAAAAAAAAAAAAAAAAIDADMDADMDATMSFSJSUCAAAAAAAAAAAAAAAAAAAAIDADMDADMCACICACICACAAAAAAAAAAAAAAAAAAAAQCAyIyNCJDRjNjZDNEQEAAAAAAAAAAAAAAAAAAAAMiIyIyMyIzNTNTUjMjIjAAAAAAAAAAAAAAAAAAAA1eXu6/v//Pzv6+vfJCQiRCVCRSRCVCRSAAAAAAAAAAAAAAAAAAAAABABABABABAAAAAAAAAA///v3v7////////v////7//////////f///f3f3f++/7//+r7P6s2up82d2Z2dk5+9/b/f2L/v++6/uuVCWkqlp0QCRAdEQwBCBENASERSSlikqlVSVVpVWlrHr8r6/8STSpekrZS4SbOUnbrqreja3+W6W7q1vrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1wegrQ2gpwfQIRIhIhIhIhEh+/vOz//Py/v/dSdydydyZyViAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAywugrg5wewvAIhIhIhIhIhIh/v7f3/+/vPz/mDiTiDiDeDhzAAAAAAAAAAAAAAAAAAAAERERERERERAAAAAAAAAAz+zfnc3v/+//7////+///////u/+///O7O6MyOic/v/e7f2u2+2bmdlrhZhlxoY1+8/b/f2L///////fczeDqHhjMDNAZDQwBDBENASESDSoikrYhzi324uni2jbrY3rRTSVaUmVS4RrNkbLr9rfja3/vqv+37/+AAAAAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAArQ3Q3Q3Q1gagEAEQEQEQEQAQ7v7////v7f3vZydidydyZydiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AywvQ3Q3QIRIhIhIhIhEh/////v7/////iDeDhziDiDiDAAAAAAAAAAAAAAAAAAAAABABABABABAAAAAAAAAA////3//v//+/6/vv////7//////////f///f3f3fu+t757dL+++72/t72d2Z2dk5+9/b/f2L////7//fMzMjQjJzMDNAdDQwBDBENASESDSoikrYgzjD3IxDK3J7RyfrSTS5e0vZS4SbOUnbr9rfja3/y0z738/rAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA/g7Q3AwgLw/wMxMxMxMxQxNB/////v7f3///qimieSZyhiqCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AzAzQ3Q3Q3QEAEQEQEQEQAQ/v7v7///////ZzZjZjdjdzdzAAAAAAAAAAAAAAAAAAAAABABABAREBAAAAAAAAAA///vzv7////////////////f///v3v6///+/u/vP///////f7f6tyuqNuMuIuLgo6b6p2upp/t/+///elDm025uEQDRAhEQgBDBEJARkSTSZaUnZmTnZ3Z3ZvYv937/9SCSoikrISWSJKEi5ntmuapre393/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvQ3g6wvAzQ2wMhMxIxMhMxIx7////f3v7//viCiCiCiCiCiCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvg7w+gowPAywMhMxMxIxMhIx3////v7v7v7fmSiSiCeChymCAAAAAAAAAAAAAAAAAAAAABAREREREBAAAAAAAAAA7+7/z+///+///////+/////v++/b7f1rvuuOaLjO/v/+//++/f+tyvqNh8gnYoI32G2469t4/e/d/f2NdCekunqEQCRAhEQwAyAzMwNzNyNndjaHdyeXiXm3rYr9v6/9RzSnikrHOHMoMjJobYa9e2vtnrnejZ3+AAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1ASwuwvQ3Q3QIRIhIhIhIhEh+PjPzv7/////VzZTdjdzdzdzYDADMFAFUEAEQGAGYCACIGAGAAAAAAAAAAAAAAAAAAAAAAAAAQBBFAQxEAEQMREAAAAQAQFABABkRgZkQARQZUUQEgFCNBQyRjRGFERGURVhZlYBZmY2Q2M2FEE0AxNkMxNDNDRDMBMwQzMAAhAyAwMyIhJCNCRiIxIzYyMzRkRGNEQ2MQNBRDQRNjNmBjZmRGQ0M0NEMjMyYzMCgIAIgIAIgHAHcKAKoIAIgIAIAAAAAAAAAAAAAAAAAAAAAAAAzcydmcm93s3evd3O6s7KzOyarMqcmamczMycmcmc2827u9uLmLlolpZYlplmlpYmlZmFmJhVyZzJzMyZYhZihmZSIBIgUiIgAhAiIgJSJhJmViaWZhaWmWmGaFa4i2u4JiJmViaWJVJlJiaVaZaJWGiZm4nLnJzLAAAAAAAADwAPAAAP8A8AAPAAAAAAAAAgAAAAIAAAAADADAxwCAAoAgIIAAAAIAAAAyAzAwMDAAAAAAAAAAAwcwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAQFwOAPIfDwIAAAgAgIAAwADAAAjAAAwAwMAEHEAABAAAAAAAAAADgAOAAAO4A4AAOAAAACwCwtwAAAQcQEAAAAAAAAgAwADAAADEAEAcBAAs3uDCLgDAAAAAAAAAAAwIwMAAAAAAAAAAAAAAAAAAAAQAQEAAAAAAAAgMwMDIDADAAAAAAAAAwADAABzEAGACBgAACAAAAAA",garden:"dnZndnZn3d3tAAAAdnZndnZnsLALsMAMuam6AAAA4NAN0MAM7f3//////////////////////////////+/u7s7czAzAywsAAAAACwuwuwuwywvAuwCwAAAAsAyw3AvQ7/7/z+//8P/w///wD/D//w///v/+///O7v4eweHO/v/+///O///fzf2vE8EzwxMz/c/9//+9///v/v7PMTPRzT2hETERoRExETERMRGxEzHTvR3DMzMTwTHD363/z9//EzHTrR3DHbE9MxPN383/v9//HsHuzh7+////3//////v/v6v///frf3v///v7v7f///v3v7f4K4A8OAA8P+w2/sQ69672+uL7N4M4OAc0O0AoNAAEzEDABATMzNjFjaDMzNjhjYTMjMCEDACITIhAiIBABAAAADwa4a7G2vbbBa8i2vcAAAAEADgIAIAACCgDbANAAD9373//9///r/+///+4L4A8OAAALAgAgIA///////vAPAAAAAQIgISASFCAAAA8AAQ///////vtou267sWY4YzE2NDNoM2QzMWa4a7G2vru4v777/rsBvw77/wMkMCEDACMBMQQTEAv+sPELD//+//7///YHAHsNANzMy8AAAA4PAP0NANYGAGcIAIubmbAAAA4OAO8PAPABABAAAAICACAAAAAAAAAAAAAAAAAAAAMDADAAAAAAAAAAAAAAAAAAAAICACAAAAAAAAAAAAcIAIcFAFqamqAAAA8OAO8PAPwMAMcGAGysq8AAAA4OAO4NANcIAIcGAGyrqrAAAAYGAGcIAI8PAP8PAP8PAP8PAP////////VVVVVVVVYCACMGAGj4/4AAAAcHAHAAAAcHAHcGAG7///AAAAYFAFYEAEUFAFYIAIv7/7AAAAgIAIEFAFztzOjMze7t7u3u7e697L3Oybu9ubmbmLvNucibmM7N7M3OyMydxphsZJlIk0g5MElIlklpYUyJyo2so4IAJghiZAAAAAQAAAAAAAAAAQAQAxEwMxEgFiNhaCaUbJjGzZBABkRgaEBBA0AwOEODNoFjaYbIasOmrcztyuasre7t7u3u7e6t662+uKq9qLiKhbvNt8V7ds7N7M3OyMqdppZqY5cmciUnIChFhUhYUUtoum2ro2IAJghiYwAAAAMAAAAAAAAAAQAQAhEgIxEgFiNhaCaTbJjGzZAgBiNgZiBBAkAgJUJjJWFSWGbIasOmrc3t2uatre7t7u3u7O6t6qyup6qtp6d6dardp9V6dt7M7M3OyMqdpZZaU5cmciUnICdFdUdXUUpnqWyak2IAJghiYwAAAAMAAAAAAAAAAQAQAhEgIxEgFiNhaCaTbJjGzZAgBSNQViBBAkAgJUJjJWFSV2bIacOWnM3t2uatre7t7u3u7O6d6pyup5m9l7d5drvdttZrZt7M7M3OycqdppZqY5YmYiYmICc2dDdHQDpnqWyalmMANgljYwAAAAMAAAAAAAAAAAAwAjAgJjMwODaDiTaTbJnGzZAgBiNgZiAwAjAgJjJmJGBCR2jJicaYnMgEAEQHAHr8/8AAAAgHAHYBABz9zPnMzf/d/t3v7d2d2529t5mdlZdZVpnNmMaJic7N7M3OyMydxplsY5hJg0Y4MEU2Uzc1MTtnu227tGIAJghiYwAAAAMAAAAAAAAAAQAQAhEgJBEgFiRhaCaTbJjGzZBABkNgaUAxAzAwNjJkI2EyN2bIa8S2vcztyuesre7d7t3u7d2d2529t5mdlpdpZZnNlsVpZ87N7M3OyMqdppdqY5YnYSUWECY1ZTdWUDtnum2rpGIAJghiYwAAAAMAAAAAAAAAAAAgAiAgJCIgJiRiaCaTbJjGzZAgBiNgZyAwATAQFTJkJWBSV2bIasSmrcz9yvesrf/9//3//f+t+62/uKqtpqhqZarNpsVqZ8/N/M3PyMqdpZdaU5YnYSUWECY1ZDhGQTt4un2rpHIAJghiYwAAAAMAAAAAAAAAAQAQAxEwNBEgFyRxeCaTbJjGzZAgBSNQVyAxATAQFTN0NHFDSHfIesSnrc392vetrf/t/+3//e69672+ubutuKmLhqrdptZqZ9/N/M3PyMqdppdqY5YnYSYWECg2hjloYjupu627t6MANghjYwAAAAMAAAAAAAAAAgAwAzIwNzMwODeDiDaTbJjGzZAgBiNgZyAyATAQFjOnNqJjaajIi8e4vcgIAIgFAF/v7/AAAAgJAJcHAHveuterq93+3vvt7//+/////f/O/M3PyMy+yLiMh77f7NvOyNqbpZdaVJg3gzg4MDxoyW2ck2+t/a/f1qIAJghiZAAAAAQAAAAAAAAAAwAgBiNgZiIgJyZyeCaUbJjGy5AwBTRQVzBjA2AwOGamaaOWnafYfdbX39zuy+W8ve7+7/3+///+/////f/O/M3PyMzOxshsZc/f/N3PyNudtpVrZJYVYhgmIBxoyW2ck2+t/a/f1qIAJghiZAAAAAQAAAAAAAAAAwAgBSNQViIgJyZyeCaUbJjGzZAQBhRgZRBjAmAgKGWmWaOVnafYfdbX393+2/a9vf/+//3////+/////f/e/N3PyN3e19h9dt/f/N3PyNuttqZrZKcmcignICxoyW2ck2+t/a/f1qIAJghiZAAAAAQAAAAAAAAAAwAgBiNgZiIgJyZyeCakbKjGzaAgBiRgZiBjAmAgKGamaaOWnafYfdbX393/2/a9vf////3//////////f/f/N3PyN3f19h9dt/f/N3PyduttqZrZKcmcignICxoyW2ck2/N/c/f2cQARglkZAAAAAQAAAAAAAAAAwBABkNgaURASUmUmUakbKnGzaAgBiRgZiBjAmAgKGbJacOWncnZndnZ39YIAIYIAI///vAAAAkIAIgIAI3/3PnNzf////3//////////f/f/N3Pyd3f2dmdmd/f/N3PyNytxqlsZKlJk0k5MExpyW2ck2+t/a/f1qIAJghiZAAAAAQAAAAAAAAAAwAgBiNgZiIgJyZyeCakbKjGzaBABkRgaUBjA2AwOWamaaOWnafYfdbX393/2/a9vf////3//v////7//f/f/N3PyN3f19h9dt/e/N3PyNuttqZrZKcmcignICxoyW2ck2+t/a7f1qIAJghiZAAAAAQAAAAAAAAAAwAgBSNQViIgJyZyeCakbKjGzaAgBiRgZiBjAmAgKGWmWaOVnafYfdbX3t3/2/a9vf///v3v7v////7//f/f/N3PyN3f19h9dt7O682+t8udtpZrZJcmcignICxoyW2ck2+t/K7PxqIAJgdiZAAAAAQAAAAAAAAAAwAgBiNgZiIgJyZydyaUa5e2vZAgBiRgZiBjAmAgKGamaaOWnafHfMbHzs3v2+a9vO7/7vzu7v////7//f/f/N3PyN3f19h9dt7O68y+uMuctpZrY5cmcignICxoyW2clG/N/M7PycMANQhTUwAAAAMAAAAAAAAABABABkRgaUQwSTmUmDWTW5i1vJAgBiNgZiBkAmAgKGbJacSWncnInMnJzsgIAIgHAHcGAGYEAEQEAEQFAFUHAHcGAGYHAHcIAI/////////v7/////////AAAAAAAAAAAAAAAAAAAAgIAIgIAIgHAHcGAWYVEVUWEGYJAJkIAIgIAIgIAI////////////////////AAAAAAAAAAAAAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAywvg7g7g7g7AIRIhIhIhIhEh7Pz////////vhziDmDmTiTeDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzg7g7g7Q2wvAMhMxMxMxMxIx7////////f3vmCmSmSmSiSiCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3Q3Q3QIQIgIgIgIgEg////////////eCdyhyiCiCiCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3AzQ3QIQIgIgIgIgEg////////////iDiDiDeDdzhzABABEBABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////3//////////v///v7v7f////3//f///f3f3f/e/t/v7N/f+t2vp92N2I2Ngo+t+62/t66d6p6up5YxaTyWlzMBMwczMgAhAyIwNyIxJjdiZzNhOGeDjGnXntzp79OCOoejrYOnOKKDjaaXa5e2vZjciteortAAAAAAAAABABEBABEAAAAAAAAAAAAAAAAAAAAAAA7+7vzu7//+///////e/9///d2u2q2tp6ruqOeKjO///////f7f6dyel9hshGdIQmpnrG3Kx2/9/////fgyij2opzMCMwczMgAyAjIgJzOCOoejrYiCjY3Y3YrXr936/9NiOWeTnGJnJGJCR2r9rPfKzf393/39//",foresta:"BARABARQBQVQBQVQBQVAAAAAAAAAAAAAAAAAAAAAyQng7g7g7g7AMxMxMxMxMxMx3e3////////fiBiBqBqhihiBAgJQBQVQBQVQBQUwAwMgAAAAAAAAAAAAAAAAAAAAnQ3Q3Q2gpweQIgIgIgIgIgIgvv7////f2uq+hyiCiCeCZydiBQUwAxNBFBRBFARQBQVQAAAAAQEQEAAAAAAAAAAA+wuwuwvQ3w/wRBNBQxRBRBRB///v7f3/////iiiCiCmCmSqSBQVQBQVABAQQAQEwAwNQAAAAAAAAAAAAAAAAAAAA3Q3AyAiAiwvQEAEQEQEQEQAQ/////OyOi+v/ZjZjVjVTRTZD",forestb:"BQUwAwNQBQVgBgZQBQVQIiIiIiIiIiAAAAAAAAAA///////v////7////////////////////////////P/M7Pyc+e+p+vp5+v+q+vpq/f/9//+t///v/v7fRVSFmEh1UVVhdlZhFlF2ZxemaFbYrW3YhFiE2IiUiXjJnIzpamaqemr6faetanr9393/r9//jJjs3o78AwNQBQVQBQUwAwMwAwMwAAAAAAAAAAAAAAAAAAAAvg7g7g6gpgawMhMxMxMxMxIx7//////Py/vviSmCmSiSaCliBgZgBgZQBRVBFARABARgERERERERERAAAAAAAAAA7/7/z+///////////v/+///e7f692+ut3v2+q9vO///////v/v++y/ueuMtYpbU4tqt217dW/N/8///slUnF7JyVUUVRlVUxFUE1MxNVWUWZWVnpmUnp7p7pzpz+78/+WDW4m1vINlNWNTWmnOl8V5fc7+7/7+//BQVABAQwAwNABARQBQVQAAAAAAAAAAAAAAAAAAAA2wtweAjQ3Q3QIQIgIgIgIgEg/Py+uurv7///dyZydihyeCdyBARABARABAQwAwNABARAAAAQEQEAAAAAAAAAAAAAnJmMiJiczZytmsrN2p26y9uKqZp5h6eJmZmJiJiJq8qLmKibiZhZhYVJhYhlhoYFdod2h3dGtouGyLhmUQVhllZBEAEQQREAAQARAQFBFAFURRVkRQSVaUmVaUaJmGiZFQFVRRWFFkFmBhaGVmV2R1eGm5mLaJjL",school:"UFAFUFAFAAAAAAAAIFAFUFAF////////////epqp7Ozu////QDADQEAEAAAAAAAAQEAEQTED7Bwh7u7ufw/wdXU37e3eM2N2ADAzAAAAAAAAAAAAERERQzMjZCQiAAAABARgAAAAVZVpREQ0dAQQESEiCAiQAAAAqLiLQ0NEZQUAEUE0CAiAAAAAp7ebMzMzIAAwAEAEBwdgIyMykYEYJCQyZgYwAFAFBgZgM0M0t9etRDRDdwcQEVFFBgZgNEQ0y8vMNDRDZwcAIlJlBgZQQ0M07OzOIzNDV2dWZZVZlXVHdAQAAAAAAAAAAGB2ZwcAABAhElJ13u7u7+/+/+/+/u7e3u7eMxExARABEBERERIRMhMx8PAP8PAP8LALsPAP////////AAAAAAAA////////////zAwA/////u7udnZndnZn3Nz9AAAAdnZndnZncHAHEFAFvc3sAAAAcFAFIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///u7P7M7Oycz/yvmsq///+/u/u//u/e/f2+2/2LuNhbtbtVtbUFp7pHlKQnxpzG7Mx2UAWAuFhQAAAAUAAAAAAAAAAgBAA0IwN0RQS1e0u1i1jbvY37BQCFWAi1ByBXBQW3NnNGJDSWvrvOfLzusqIaoYEYgVElUmImYqIqorIrAAAAAAAAAAAAAAAAAAAAAAAAztzOnMz+7t7u/u7O6t7KzOyKqdpZhaVpnNl8Z5ec7c7d/e29yvyKmMh6dpdGZHQWU2VThVUjyIzIzMyIYyaDuGhzMCMwczMQASAREQEhFSFFJBSFViWmilq2injavY36NhOGeDiWEyFDFBRjSIRYJUWIrbrNjKzNwsIswpIZkVElUlIlUpIpksIsAAAAAAAAAAAAAAAAAAAAAAAAvtvOnLzu7t7u7u7u6t7K7Ox6qdpZdaVZm9l7V5eb7u7e7e2+y+x7l8drdZc1U3MlU1VDdFQjyXzJ7MyJYzaDuGhjMDMwYzMgATARIQEhFjFWJRWGZjamimq2i2jbvY3rNSN1ZzeVEyEzIxNTWYVJJFR5rrrOjKzu",clinic:"UFAFUFAFAAAAAAAAUEAEUFAF////////////moqo/+/u////YwMAAHAnAQEQIiIi5ORORkZkhwcAAHCHBwdwIzMz29utVVVVBAQgAJBpCQmAAAAAxQVwZUVEdAQAAgIgCAiQAAAAB5d5Q1NVQAAAAEAEAAAAAAAAQFAFYGAGmAgAALC7DQ3QQjIj3NzNVVVVdnZndnZn7u7eAAAAdnZndnZnAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA797fve3//9//////+9/r/v6rutt6p7dartqeWam+///f/f3P3P2MuNhclrk2U5MWc1dzp3cz7K7s/u7McReByHhREBEQUREQABAAEAAwBxB3NwfHdxfHzHzHjFjczY38FhGGWBi2AzAzEwNTfMd8N3esz8zvzs7/hkYUpqZqi0u0AAAAp6d6EGBGiFg1qama36/qAAAAqamaEWFm",fire:"UAAAUFAFAAAAAAAAQEAEUFAF/494/////4/4eIho///v////gCACAJAJCAiAAAAAwMAMUEAEcAAAEHAHCAhwAAAAwNANMFAFYGAGYFAFAAAAAAAAUGAGYGAG////////////u7vb////////eIiYeYmIMzMjaVmV/v7/////t3dHU7N7f2/mAAAAuLiLAAAAqHh3iLirna3KAAAAtKRaEREBy0sEYMC8r6/6ISESzMzMEREBdnZndnZn3u7+AAAAdnZndnZnoKAKoKAKoGAGYGAGYJAJkKAK7u7u7u7u7u7uAAAAAAAAAAAA",library:"AFAFUAAAAAAAAAAAAAAAUFAFgIAIgHAHyMjcAAAAQGAGgIAIBQVQBQUAAAAAAAAAAAAAAABgBgZABARQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgJABAQAAAAAAAAAAAAAAAAgAgJABAQgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgJABAQgAgIAAAAAAAAAAAAQAQEwAwMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABARQBQUQAQEAAAAAAAAAAAAQAQEwAwNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQVgBgZQBQUAAAAAAAAAAAAgAgJABARQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////moqo/////////////////v7v/v7vDw/wdpZ52/vvBgZgACAyABARAAAAAAAAVmZGVUVUERERAAAAAAAAAAAAZnZXVlZVEQEAEgIQAAAAAAAAZXVXVVVVIQEAIgIQAAAAAAAAZnZXRERUZGRGQ3NXnKzaAAAAhoZoEAAAZEQ0Q0M0vLzbAAAAhYVYISESdnZndnZn3e3uAAAAdnZndnZnAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AxweAjQ3Q3QAAAAAAAAAAAA//+MiNj+////NCMyUyRSVCRSyMiMyKh6p2dGZHRHdLR7t8eMAAAAAAAAAAAAAAAAAAAAAAAA393frd3//t/+///u6t7K7OyKqtpqhqZ6rdqdeamt/u/e/f2+2/2LqNh7l6lXdZU3ZHZUhWU0yozq7s6qczeDuHhzMDMwczMwAjAiMgIyJzJ3Nyendze3q3u3i3jbvY37NzOHeDinJDJUNSV0eqdaNXWKvrvurr7u",museum:"gIAIgHAH2NiNAAAAIEAEgIAIBwdwBgZwAAAAAAAAAwNABgZgBARQBQUgAhIBEAAAAABABARwBwdABARAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgZQBQUgAgIAAAAAAAAQAQFABARQBQVgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwdABAQgAhIBEBABEBAREQFABARgBgZwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgZQBQUgAhIBEBABEBAREQFABARgBgZgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgZABAQgAgIAAAAAAAAAAAAwAwNgBgZgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQVABARgBgYgAgIAAAAAAAAwAwNwBwdQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/29md3d3Zvb/////////////////////////qamq////////vvsOALAO7/7/D+///////////v/u/v6e6/4LkOAL+v8KAPAaAAAAAAAwAwAjkgJT4J7A/OwA/v/+//+eNUMFEDA1VUVFNFRVU0UzU1MDMkMCADCSI0IDkCATADAAEAAAQ1QDMEADMAMgUjKQDpDODAz+ChD6nw/6IBABMDADqqrKAAAAUFAFAAAAUgIAADAjCwvAAAAAhXVXAAAAMAAAAFAFinq3AAAAhoZoAAAAMhIRETEzAAAAAAAAAAAAZmZmAhIxAAAQAAAAAAAAJQUARjZTAQEAEwMAAAAAAAAAADBTNDRTdnZndnZn7OzeAAAAdnZndnZnAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///u7f696+ut3/3PrNy///+/u/u//e/d/f292/2LuNhbtbtVtbUFx7x3p8c3t6un6rpnQASAuEhQAAAAUAAAAAAAAAAwAwAzMwNjNAOUaTm0i1jbvY37BQCFWAi1BzBXBQW3N2N3NzennbmtaprtAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA393frd3//t/+///+697b/e2LuttqhrZ6rdqNeKit///f/f2/2/2LqNhbhag1c4MFZHZ0h2c03I3s/t68UAWAuFhQAAAAUAAAAAAAAAAwBQB1Nwe1VQW1u1u1i1jbvY37BQCFWAilBDA0AwN0fLd8N3eMv7vvvr7/",hall:"dnZndnZn////AAAAdnZndnZnZmZmZmZWAAAAAAAARVVVZmZm0OBe0+Mu7u7uAAAAcHAHd3d39+du5mYWYQEAAAAAABABEKAqovJ/9/d/qXl3dnZXVnaXmnqnAAAAAAAAAAAAAAAA9+du5nYXcREBEAAAABABEGAmYvJv9vZ/mXmHhnZHRnZ3eXmXAAAAAAAAAAAAAAAA9uZe5WUWYREBEBABEBABEFAlUvJv9vZvmXl3dXU3NXV3eXmXAAAAAAAAAAAAAAAA9vZf9aUaoQEAAAAAACACIFAlUvJf9fVvqoqYlYU4NYWIiYmoAAAAAAAAAAAAAAAA////qKia////////////////4OCu6vrf/f3f/f3P/Oyu6uoO4OCu6vrf/f3f/f3P/Oyu6uoOuwuwvAywuwvAygqwuwuwugqwIiMiMyMyEyESESISMiIyIiIi////////8P/w///wD/D//w/////////v///v7v7////////v/f8N8PAN4P4A4OAQ8O/Q/f0A////////ARAB4AABEhESARESIRIRESEBEBEAABDwABDg/g7gDQD97w/9EBEAABDwEAEAEBDgD/DfDQ3/7+7//+//8NAN0PAP8PAP8PAP////////MzMzMzMz////////APD/AMDM////////YxMRAHBnCQmAAQEQqLibdlZVMgIAEWFWCQlwAQEQyLiLZXVndSUiQwMAABBhAQEQAJBpZWVmZQUAABAhBgaAAQEQqbmbdnZnZQUQAICYBwdwVFQ16+vOZ0dUMgIAAIBoBgZgVDRD7f3PRlZlhhYhIwMAAABgJEQ0AOB+VlZ1dwcAAEA0BgZgQ1NF+OjeVmZm////////////q5vJ////////ZUVERFRVbV3FAAAAdmZmAAAAloZohmZGZHRXdZVplmZGZFRFVFRFVFRVVXVndnZndmZmZmZWZYVohpZp/w/w/w/w/Q3w/g7g7g7g7Azg7g7wAAAAAAAAAAAAAAAAAAAAAAAAAAAAl4dohoZohnZXdZVplmZGZGRWZWVWZXVXdYV4h3dXdWVGZIRohoZohpZ5/w/w/w/w/w/g7g7w/g7g7Q3w/w/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMAMwMAMwMAMwNAN0MAMwMAM////////////AAAAAAAAAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzAygqAjQ3Q3AEAAQEAEQAQAA7/+uq+vv7//vViVSZSdidyZyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzQ3AyQmQnAzAEAEQEQAQEAAQ7//v6uqur//vZydiZyViZSdiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2AiwvAzQ3Q3QEAEQEQEQEQAQ/Ozf3v7/////ZjZjZjdjdzZzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3AywuQnQEAEQEQEQEQAQ/////v7f3Pz/ZididydyZyZiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AzAxwewvQEAEQEQEQEQAQ///v7//Ozf3/dzdzZzZjZjdjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AyQmQnAzQ3QEAEQAQEAEQAQ/v7Pz//v7///ZjdjZzdjZzZjwIAIgLALsOAO4MAM/u7u7u7+AAAAAAAAiIh47e3e7s7MM0NEyqqqqbmr4GAGYBABELALsOAOqqqamqqqAAAAAAAAdwcAqKiKqgoAIiIi7OzOARER4IAIgAAAAHAHcOAOqIiYmIioAAAAAAAAmZmZd3d3mJipM0NE7d3NEhIRwNAN0LALsJAJkMAM7v7////vAAAAAAAA7e3emZmJ/v7/ImJmy9u927urkrJrtpZplnZHdIRIhLQLsJApAAAAAAAAAAAAAAAAAAAAAAAA392/u9vv/9//7//v/d/d7f2t3N2cqdmczdydmcm9/u/e7f2uuut6t7dqlrlmlpYWlZl1p5dF2q3K7Nyacydzp3djMCMwYzMQAiAiEgJCJiJmRiaWZyanmmqnemfarX3qNhN2Zze2JUJlFiaVapZ6R2eqrqrOnKzupbULsKAKoJBplqZqpoZohqZaAAAAAAAAAAAAAAAAAAAAAAAAzfytmsq93/3/v9/////////v/f/N7Pyt3P2sqtqc/f/NvPytqrpqlqZqpppWpaUmyKyo6spo++/b/f27YiaCqGhiICIgYiIgAyAzIwNjNiN2Zze2ZiamumqmimjKrIy6JiJmZiaWOGNYJTWoe7eranrrrardva39ZJRZlaV6p6eKqKhqppZZlWVGAAAAAAAAAAAAAAAAAAAAAAAA3O2MmNiczey9m8vd3u3u3t7e7u7O3Oyu7e6tquqdvNtslrachZhFlIQ1p5pnpqYnx6yn2spn7N7c3e2sUhVSlVUyIBIgMiIgAhAiIgJiJxKHaCindReVqXmVVTVlllaVJyJHNCSXJ2JnJianjKisaorcnJncrZ3c",hospital:"dnZndnZn3NzdAAAAdnZndnZn8PAP8PAP////AAAA8PAP8PAP8PAP8PAP////AAAA8PAP8PAP4AAA8OAOvy/yAAAA4PAPcNAN8PAPAOAOP6/6AAAA8OAO4GAGEgIAAAAAAQEQAAAAVXVnIQEAAAAAACAiAgIgAAAAZmZWESESAEA0AEBEACACAAAARAQAZgYQABARAAAAIDADAAAAAAAAh3dnAAAAEgIAMCACAAAAAAAAhoZ4RAQAQwMAEAAwAAAAAKCKEWFWMwMAAAAAAgIgAAAAZXVnIRERAAAAABARAgIQAAAAdlZVAREREgIQAAAAAAAAMjIzVmZ2IgIAAAAAADAzAAAAMzMjZlZlEiIiAFBVAFBFACACMiJCNAQAdwcQACAiAAAAIDADJCRCAAAAmYmIAAAAIgIAMCACJCQyAAAAqJiZRQUARAQAEAAwI0M0AKCqEYF4MwMAAAAAAAAAQ0M0VmZ2IhIhAAAAARERAAAAQjIjZ1dVAREhIBABAGAGGRmRMEAkhIRYUUEEMAAAAGAmGBiRUjIThYVYYWEmAEBUAGA2GCgCMQFAkwMAd1cFABAhAAAAIBABBARAAAAAqpqZAAAAIgIAEBABBARAAAAAqqqqMxMBRAQAABCBA0MUAKC6QICIUgIAABABGBiRQVEllIRYYlIFUAAAADADGAiAQTEThoZIUGAWZRURAJCZCQmQEAAA28useGhmdgYAAHCHCQmQAAAA2tqteHiHADAzInJnCQkAAAAg2wsAeGhmAAAQAAAAAAAABAQwAAAAmoqYAAAAEQEAAAAQBARAAAAAiYmYdiYiRAQAAACQAgIAAODOZ3d3hwcAAFBFCAiQAAAA28u8eHiHiAgAEVFFCAiAABAB2tq9ZnaHZgYQAKCqCAiAQjIj7u7uZ0dUZgYAAJCJCAiAMjIz7e3eV1d1ABAxEYF4CAgAIgIg7g4AVkZkAAAAAAAAAAAABAQwAAAAaGh2AAAAEQEAAAAABARAAAAAaGh2hhYhIwMAAABwAiIiAPDvVkZkhwcAAFBVBweAMjIj7e3uV2d2iAgAAXFXCAiAIzMj7e3uRlZ1dQUAAGBWCQmQEhIhusqsd3dnZQUAAGBmCQmQEhIhysq8d3dnhwcAAIB4CAiAc2NG7v7vVmZmeAgAAJCJCAiAc2NG/u7eVmZmmQkAAJCJCAiAgIAI////QEAEmAgAAICICQmQgIAI////U0M0t6eKqKiKqMicydmd2amKqKiKqLh7t6eKqKiKqMicydmd2amKqKiKqLh7////////////////////////////M0M0M0M0M0M0M0M0Q0RERERENEM0gJAJkJAJ////IiIikIAIgIAIkJAJgJAJ////IiIigIAIkIAIgHAHgHAH////ISEicHAHcHAHIxMhAQEAWVmFVFRFh3d3AAAAEAAAAAAAAAAAAAAAU1M1AAAAplYFUKBqy8usAAAAFARAcHAHmUlERKSKy8usAAAABARQd3dndnZXdYVYzd3dERERl5d5lZVpAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtwfQ3Q3Q3Q2wEAEQEQEQEQAQyKju7//////NVjZTZjdjZzZjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArQ3Q3Q3AxwegEAEQEQEQEQAQv//////u57e8ZydidyZyZidiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q2QmgrQ3Q3QEAEQEQEQEQAQ//+/vPz/////ZzZjZjZjdjdzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q2wugrQ3QEAEQEQEQEQAQ/////PzOzv7/dydydyZyZidiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q2wsACwvQ3QEAEQAQEAEQAQ///f3f3f3///dzZzZjdjZzdjAAAAAAAAaVmVAAAAQFAFAAAA",univ:"dnZndnZn/v7/AAAAdnZndnZnMFAFUDADAAAAAAAAAAAAUFAF////vGxmVfX///+fn///r/+vYFAFUGAGAAAAAAAAYGAGUFAF////////3SvS2y3SoaEKoJAJkIAIgHAHcHAHcGAGYJAJkIAIgKAKoKAa////////////////////IiIiIiIiIiIiIiIiIiIiMEAEUFAFAAAAAAAAUFAFEFAF/7/raLi7////0LDr7b//////UFAFIDADAAAAAAAAUFAFUBAB////u1uFr///378bHb//////VCQiAEA0BQVwAAAAMmJWVEQ0MhIRADAzBwdgAAAAdYVoZVVVIRERIlJFBwcAAAAAhgYAMlJVAAAAAAAAAQEgAAAAAAAAM0M0UyMiAAAQARFhAAAAAHBXVDQzQgIQASEiBgZgAAAAhoZoZVVFQwMAIkI0BgZAAAAAZDQjRFRFRRUxADBTAQEgRFRFNIR4VTVTNAQQAUFEBAQwVEREqLiLZlZlAQEQElJlAgIARCQyqQkAFFRVAAAAAAAAAAAAMyMyAAAAJCRCVBQhAQEQAAAwI0NEALCbRSUyMwMQASEyAwMwREREuamaZlZVNQUAE1NVAwMQRDRDZiZCRFRVZmZWRFRVITFDAAAAMjIjERERVEQ0hWVGVBQRAAAAIkJEIRERdFRFVXVnAEBEAAAAMmJGMzMjdmZWRGRWVRURAAAAREREQzMTp3dndnZnEEBEAAAAIlI1IzMzdnZnh6d6ZhYRAAAAQzMzIkI0mKh6dmZWAFBFAAAAAEA0M0NEVXVnuJhpZhYBAAAAIgIQMmJGRXVnVEQ0AEBEAAAAAHBXRERERFRVdlZlVQUAAAAAdQUAMlJFqYl4NERUAAAAQ0M0MyNCEhIhRTVDiKh6EQEAREREMyNCEhIRmIhoVlZlAAAAM0NEM1NlNCQyZlZltqaKEQEAM1NFRCRCNDRD27urZmZ2AAAQQ0NEIkJUIxMxZmZ22tq9EQEARERENBQxIjJj3NytZlZlABABRDRDATFDMyNCVlZl68u8EQEAREREMwMQM0NkuKiaRTVDACAiM0NEAICIRCRCJERUyMh8EQEARDQzdwcAM0NkYDADQGAGp6daAAAAUGAGABABQEAEQDADuqqqAAAAQDADUFAFcGAGYEAEQDADMFAFUHAHcGAGYGAGYEAEQDADMEAEQFAFUHAH7AzAzAzQ3Q3Azg7Q3Q3Q3Q3gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvuvOnLze7+7v3u7v/u/u7v7u7O7c7e2sy+yLqMib7e7d3e2dytyKmMiKhph2p4dm162369uH7e7N7OytZmZ2l2eGYmZihmZiJmJmZiaGZmaGiGimZmaGqGiWeofanX3aZmaGiGiWZ4Z3Z2enjai9i4vtjZjNrIztAAAAACACIDADMBABEAAAERERERERERAAAAAAAAAArAygpRUQEgKgERERERERERERz/+9uck7M8POdkd0Z0VkVUZUECACIDADMDADMBABEBABERERERERERAAAAAAAAAA7+7fze3P/u++y/uO7O6siup8zOyMeMiczuyumsrOs4tTxbUj2s2KyNhapspWlaUmhZhVdYUlo3ozg6MTIQIxIyNREAEgUhIgAQAhIgIhEQExIxMREgESEREiOlNaJTXKJiKGWCjGJSJVJSWVMxNTJTVzEyEzExODAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA2AjAygogKgrQIREhERIRIhEh/Pzv7Pw7Our/ZzhjaDZjZjdjAAAAABABEBABEAAAAAAAAAAQEAAAAAAAAAAAAAAAv+vPfLzv/+//7/+v/++/q/vP/+/fzf2/+++bufl7+a/p7v6pzOx8d8d8lXl1t5cV2L2IyNhotss2o7MmUwWjqlpzMAMgcjIQAQAxEwNhEQFBZBQhFQEVIRGlrHrsrq7sJRJ1dyd1OGN4Fze4RiSGaEjGGaE5IxOpAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q2AjQ2QnAzQIRIhEhIRIhEh///f3//f3v7/dydyZydidydydGQmYmJGZKQ6o6MKoIAIgHBHAAAAAAAAAAAAAAAAAAAAAAAAvNusmrqsztyuqsq+7d7NvOzN3N2sytqsy9yrqsqbqLp4p6dop6pnlqY3pJpkpqYkp6qnyqpHycyJuMhpIhJCZCQyIBIgMiIgAxAjIgJDMxNTRTVjMhNSZTViRzR3Z0enJCJkNiaUJ0JnJianWWWpSlrJWGWIaFi4gKAKoKA6o1NFVEQUQWEGYIAIAAAAAAAAAAAAAAAAAAAAAAAAjIiMaIi8zYzdvc3d2Y3J3Nx5lYlVdZUlWIVIJFRo292rutqriLhYZYVIQ2QjIkITVCVUdVVEynzK3MyqYiZyp2dCICIgQiIQAiASEQFCJiJ2RyemZiamqmqmeEeoqnq4IxJTRSVjFEEkEhIkeqdaRXV6q6rLrKzbgEAEQEAEQGA2Y4MIgJAJkIAIAAAAAAAAAAAAAAAAAAAAAAAA3e2titqt2+27q9ubvOuMmLiczeytmsqd3e2tmtqNtptmprY2p6p3h6dHpYpllqYlpppmlqZGhJhUlYU0EhEyMxNCIBIgQiIgAhAyIwNCIhIyQyMyIRJBNCQxN0NnNjanJSJ1RyeFNkNmJjaWNDNkRjaURjRWNUWW",stadium:"dnZndnZn////AAAAdnZndnZnDAzADAzADAzADAywCwvADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAK+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv////////////////////////////////////////////////////////////////////////////////z8/8z8/8z8/8z7/7v8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8EBABEBABECACIBABEBABEBABEBABECACIBABEBABEBABEBABECACIBABEBABEBABEBABECACIBABEBABEREREREREREhEhIREREREREREREREREhEhIREREREREREREREREhEhIREREREREREREREREhEhIRERERwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEc/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzPDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETIwMgIwMwMgIwMwMgIgIgIgIgIgIwMgIwMgIgIgIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBABEBABmamqAAAAISESISESEBABEBABu6uqAAAAQEAUQEAUAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICAC0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0uIu4tIt0tIt0tIt0tIt0tIt0tIt3d3d3c3czc3czc3czc3czd3d3d3d3d3d3c3czc3czc3czd3d3d3d3c3szs7czc3czc3czc3czd3d3d3dLS3SLS3CLCzCLCzCLCzCLCzSLS3SLS3SLS3CLCzCLCzCLCzSLS3SLS3CLCzCLCzCLCzCLCzCLCzSLS3SAAAAAHAHcPAP8PAP8OAO4AAAl6eqq6va26uaAAAAAAAAAAAA/////////////u7+////////APAP8PAP8PAP8IAIgAAAAAAAe6vKzKyqp6d6AAAAAAAAAAAA////////////7u7+////////8IAIgAAAAAAAAPAP8PAP8PAPy7uLiLi7vLzLAAAAAAAAAAAA////////////////////////8PAP8OAO4AAAAAAAAHAHcPAPzc3MyMiMi8vMAAAAAAAAAAAA////////////7//v////////HBzBHByxGxuxGxvBHBzBHBzBHByxGxuxGxvBHBzBHBzBHByxGxuxGxvBHBzBHBzBHByxGxuxGxvBHBzBISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIr+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/////////////////////////////////////////////////////////////////////////////////z8/8z7/7v7/7v8/8z8/8z8/8z7/7v7/7v8/8z8/8z8/8z7/7v7/7v8/8z8/8z8/8z7/7v7/7v8/8z8/82PjP/NyN2IhYhdWN////////MzMzEzMT+/vP/KxKpKRKpPS/////////IiIiIiIi/Nxt1oZYhdV91/fP////////ERIREhER+6tKpKRKpPS/+/u/////////IiIiIiIi2IhYhdWN2PjP/NyN////////IzMjMzMzpKRKpPS/+/vP/KxK////////MzMzMzMzhdWN2PjP/NyN2IhY////////IiIiIiIipPS/+/vP/KxKpKRK7u7u7u7uMzMzMzMzyJhZlTUDMCACIIBYhbWLuMiMAAAAAAAAAAAAAAAAAAAAAAAA797fve3//d/9///N2t2aydlaq9p7V6eLvtuuirq++8/b/f2b2/2LuNh7p7pnhqYnc4cjUnITklmCyJhCQwSDmEhzMAMwczMgAAAgIgIQAgACEABCJAJ0RyeUi3jbnY37NyOHeDi3IxJjJiaDAkAiEgJSe5eLSHjLyJhZlRUBEAAAAEA0Q5NplsaMAAAAAAAAAAAAAAAAAAAAAAAA393PvNz//N/s/v68ydyZuck5mtlaNZVKrdqNSKi9677L/Oyby/yLuMh7hrg2Q4MmUkUCMFACkTlxt5cxQwSDmEhzMAMwczMgAAAgIgIAAQABAAAxFAF0NxeUi3jLnIz7NiOGeDi2IgIyIyNCATABAAAxe5d7N3e7yJhpliYSIQEAADATMZFplsaMAAAAAAAAAAAAAAAAAAAAAAAA383PrNz//M/s/v7Mycx5x8cZmckpEpI5ncltNpat7M7c/e2sy/yLqMh7ZqY2M2MmITIBECABcBeAyHgwQwSDqEhzMAMwczMgAAAQIQEAAwADAAAzNANkNjaki3jbrY37NiOGeDimEQExIxMxADAAAAAQbKaMOGjMyJhZlSUSIQEAABAREZFZlcWMAAAAAAAAAAAAAAAAAAAAAAAA373PrNz//L/s/v7cx7x318cnd7cXIXEnfbdtJnat7d7d/e2ty/yLqMh7ZaYlImIlESEBIBABcieS2XlCYwaDqGhzMAMwczMgAAAQIQEAAwATAQFDNgOGSDimi3jbrY37NSOFeDilEQEhIhIhEkECABAijaidSYndyJhplkY0QxMBECACIJBplsaMAAAAAAAAAAAAAAAAAAAAAAAAzrzOrMz+7b79/+/d2L2Y2dlIiLgYQYEYjLhcFYWs/d/d/f2ty/yLqMh7VaUlElIlEBEAQBAAlEmk2ppkYxaDqGhzMBMwczMgABAAIAAAAxATAQFjNhOGaDimi3jbrY37NSOFeDilAAAgIgIQFGEEABBEjaitaordyLiLuIhYhTUDMBABEJBplsaMAAAAAAAAAAAAAAAAAAAAAAAAzrzOrMz+7r7+/+/u6b6p6upZmLk4U5MojLhsJoas/+/f/f2/y/yLqMh7ZaYlImIlMSMxUzMBp1q366uHcyeDuHhzMCMwczMgASARIQEBFiFGBBSGZyanimq3i3jbvY37NSOFeDilEQEhIhIhR4Q3A0NXr7q/i6vv",opera:"dnZnZHRnHe3uAAAAdnZndmZm/////+/e7e3e7f3////////////v/u7e7e3u7t7d3T1DNFRVVTUzMyMiIiIiIlJFVMS8y+vu7v7//////x/h7h7x/x/x/h7h7h7R0hJBRBQREhKBihrh7x/xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P8gAvIAAPDgDg7QD/AP0ADv////7/+v//+vqvoP7N6MCOg8IQIBACABoQoRoaEB8q+S6fkCAeAR0QEhAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAIAAwAQCBOAgBAQABAAABAgASAQGiASCRCQnhDDAcIQHcMNNQRTUAD9DvDg7//9//////8N/g/v4AA9AzAwND7v6OCOh+UQUBQFABMEMAADAA5A6k+uoU/v/+//+uAAAAcAAAAAAAAAAAAAAAAAAQAQBBFAShEAGQqRlwAQCBeAgBAAAAAABABBAEAAAETqSuGkr+nnn+r5/+///frf3/8P/w///gDfAN4AA93/0fMdGf//+vmvqv++/L/Pxr2f1JpNQJoaoRkaEBEJFANBQABDAE4AAkAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAIABgCQDJbAz5AQBBBAShAAAQAQGQBCBEBAQ0C2ALIADrAwMQAQEwAwMgAgJABAQwAAAAAAAAAAVmRWZGdmZ23w/g7w/w+wvQIgEgEQAQAAIA/////////f3/mCmSmSiSiCiCAwMAAAAgAgIQAQEQAQEwAAAAAAAAAAQ0RERENEM0/g6QnAzw/w/wAAAAAAMAQwBA//+/vPz/////eRZxdhdxlxmRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAREQEQAQEQAQEAAAAAAAAAAAAAAAAAABABABABABABABABABABABABABABABABABABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQvKf+VklUgIgAkIk////////AAAAAAAAp+ee6QkgAgIgAqJ6////////AAAAAAAA+LhrtgYgAgIQAfGP////////AAAAAAAA+QkgAgIgAgIgAvKf////////AAAAAAAA+AggAgIgAqJqpvaP////////AAAAAAAAlgYQAQEgAuKO6Jhp////////AAAAAAAAUgIgAmImYtJ911cl////////AAAAAAAAAQEgAqI6o7NLtAQQ////////AAAAAAAAAQEQAcFcxZUpkgIQ////////AAAAAAAAAgIgAvKP+AgQAQEg7//////vAAAAAAAAAqJ6p/ef+QkQAQEg////////AAAAAAAAAeGe6ZlplgYgAgIQ////////AAAAAAAACgqgCgqQCQmACAiQCQmQCQmQCQmQCQmACAiACAhwBwdQBQUwAwNABARgBgaACAiQCQmQCQmQCQmgCgqgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAICAiACHiHeHiHeHiHeHiHeHiHeGiGaGiGaAiACAiACAiACHiHeHiHeHiHeHiHeHiHeGiGaGiGaAiACAiAsMAMwLB7t7d7t7d7t7d7t8d8x7drtrZrtrYLsKAKoJAJkIB4h3d3d6d6p7d7t8d8x7drtsZsxrYLsLALq6vKrJy5m4u4i5u5m5u5m5vJnJy5m4u4i4u4i3unelqVWTmDOEh0R2emaoq4i5vJnJy5m5vJnKy6q6u6jY3YjY3YjY3IjIzYjY3YjY3YjY3YjX3XfX3HfGy2a1uFWEh0R0eESGimanrHfIzYjY3YjY3YjY3YjY3YGBiBGGiGaGiGaGiGaGiGaGiGaGiGaGh2ZxdxFxdhFhZRFWVGZGRGZGRmZmZ2Z2eGaGiGaGiGaBiBGBiBoaEaoaFqpqZqpqZqpqZqpqZqpqZqpqZqpqYaoaEaoaEaoaFqpqZqpqZqpqZqpqZqpqZqpqZqpqYaoaEaCgqgCjqjOjqjOjqjOjqjOjqjOjqjOjqjOgqgCgqgCgqgCjqjOjqjOjqjOjqjOjqjOjqjOjqjOgqgCgqgwMAMwMA8w8M8w8M8w8M8w8M8w8M8w8M8w8MMwLALsKAKoJA5k5M5k6M6o8M8w8M8w8M8w8M8w8MMwMAM3NzN3NzN3MzMzNzN3NzN3NzN3NzN3NzN3MzMzLy7u4uoinqXeYmYiamqqsrMzNzN3NzN3NzN3NzN3NzNv7/7v7/7v7/7v7/7v7/7v7/7v7/7v7/7v7/7v5/ZnX3HfGymanq3e4vIjKzqrr77v7/7v7/7v7/7v7/7GyuyK3u3e3u3e3u3e3u3e3u3e3u3e3u3eyuyKxuRGRlxF4dohoZ4h4eIiHinenq3e3u3e3u3eyuyKxuxcXEncnJ3d3d3d3d3d3d3d3d3d3d3d3d3d3cncnIXcXEXcXGHeHiHeHiHeHh3d3d3d3d3d3d3d3cncnIXB8d8x8d8xwdwBwdwBwdwBwdwBwdwB8d8x8d8xwdwB8d8x8d8xwdwBwdwBwdwBwdwBwdwB8d8x8d8xwdw8PDP/PzP/PwP8PAP8PAP8PAP8PAP8PDP/PzP/PwP8PDP/PzP/PwP8PAP8PAP8PAP8PAP8PDP/PzP/PwP/////////////////////////////////////9/938/8z6/6r7/7v8/8z+/+7////////////////////w/w/w/w/w/w/w/w/w/w/w/w/w/w/w/w/w/weLh7iLiLiLmLibiLmLebV7ZbZrhreLh7iLiL0gLwD99d1TUDMNAt8PD/8PD/////////0gLwD9890zMDMNAt////8PD/////////0wPwD9890xMBENA9////8PD/////////0gLwD99N1BQBENAt8PD/8PD/////////0gLwD99N1CQCINAt////8PD/7u7u7u7u0wPwD98t0jIDMNA9////8PD/////////0QHwD99d1TUDMNAd8PD/8PD/3N3d3dzd0ADwD98t0kIEQNAN////8PD/qZqpmpmZ0gLwD98d0TEDMNAt////8PD/uqq6qqqq0gLwD9890yMCINAt8PD/8PD//u7+7u7u0gLwD99N1DQDMNAt////8PD/////////0wPwD98t0jIDMNA9////8PD/////////8PAP8PAP8PAP8PAP////////IiIiIiIiqYmIh5eJ7t7tAAAAmKiaVGRmcAAAAAAAAIAIgHAHZWVWV2dmAAAAAAAAAEAEQGAGYJAJkAAAAEB0d0cEAAAAAAAAAHAHcHAHcHAHcAAAAACAgAAAAAAAAAAAgIAIgIAIgHAHcIAI7//////vAAAAAAAAMIAIgIAIgGAGYDADJTVTUjIjAAAAAAAAsJAJkIAIgJAJkKAKoKAKoLALAAAAAAAAAAAAAAAAAAAAAAAA3u2+q9v+7+7v/u7f/u/e3f3O7u7OzOyu7e6tquqt7N7c/e2su/uLqLh7pqpWpaUmyKyYyclY2s2q2tp6UiWCqFhyICIwcyMgAiAiIgJSJCJkViZ0RSSFeEili3jbrY37NiOGeDimKFJYJSWoanaaWWnKjKiseorckHAHcDADMHAHcJAJkIAIgJAJAAAAAAAAAAAAAAAAAAAAAAAA3v3OnNze7f7t3u6t3P2cqdmczfy9m8ut3f2dqdmd6q662+uKytxqlsZalZlVpZUlt6t3l7dHlZl1p5c1MxNzhzdTMBMgUjIgARAxIwNBERExQxMxExFjNhaDele6i3vaJSJlViaVN0NXJTWnNTN1RzeVaoZ6N2eqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////3//////////////////////////f///f3f3f///////f/f+d2fmN2N2I2Ngo+t/a/f2K///////fgyij2oqDMCMwgzMgAyAzIwODOCOoijrYiCjY3Y3YrYr936/9OCOYiTnYOoOKKDjar9rfja3/393/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////3//////////////////v/f/d7f2t3/2/q9vf///////f/f+t2vqNuNt4p7co2K3I7Nx4/+/////fgyij2oqDMCMwgzMgAyAzIwNzOCOoejrYiCjY3Y3YrYr936/9OCOoijrYOHN4Jzeor9rPfKzv393/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3Q3Q3QIQEgEQIQIgEg////////////eCdyhyiCiCiC",ecot:"dnZndnZn3e3uAAAAdnZndnZn0PAP5+ce2IhIAAAA0PAP4eF+ZFRFAEAEGCiSAAAApcWcl4do2AgAcJB5EmJmAAAAQ2NGQAAAZFRFEXFXKCiSAAAA2cmcuamK2tqdmLibImJmAAAAQ2NGUhIRczMzM3NXKSmSAAAA2sqsubmb2tqtubmbImJmAAAAM2NGVDQzkREBQ2NWGRmhAAAA2MgMkLCb2tqtuamKIWFmAAAAEWFGVFRFVQUAQGAGCQmAAAAA0MCcdpZ5ysqsl4doEHB3AAAAAFBFVFRFZzdDAHB3BgZwVGRG/f3viWl2/u7uZ3eXAFBVRFRVNGRmZQUAZzdDAYGYBwdwVVVV/v7vm4uo/v7vmZm5AFBVVVVVNGRmZQUQdycyI3OHBwdwVVVV/v7vm6u6/v7vm6u6AFBVVVVVI2NmVSUymQkQNHR3BgZgVVVV/v7vmZm5/v7vm4uoAFBVVVVVAWFmZTVDdgYANHR3BgZwVUVE/u7uZ3eX/v7viWl2AGBmVUVUAGBmZTVDl2cGl5eJUMDcAAAAdoZoQGBWmIh4VEQEm8vsAAAAYHB3mJh53e2tmtrt3O3s7t58y+xLdMTrvuu+67u+7e69u+ud637b7e2Lq+prlqZrtZtltrYFt7u367tXSeQZcUGJMQOBiDhhEAEQYREAAAAAAABQAQBRVQWBEwFThRWDi2jbjY3rFQFlZhaVB1BnBga3WYW5W1vpW4UbgVF7k2mTmZlzOGO4ezv4g2jD/IzTNWMF0DAlWWVpJlaZv/vPfLy/lnlmlpYmZJYkImIEACCg2gpAy9zr/s67YAZwt2cgAAAAIAAAAAAAAABABQB1Rwe1VgW2u1u2difGvHx2BABkJgaUAEAgAgIge7erSnrbv7vvvr7/rZrdna3t2p3a7d2qoJowo6OgBZClqgoFWpVqBlaa3K3c7d2M2u16l9daYJYAAGAApwqXqalHN6N3pzcXAQBxhwdREAEQUREAAAAAAABAAABARAQQAABwFweAelfajX3qEAFwVxeQB0AHAAAHRxSXSUmnfId8F3es4PAP9vYP2IhIRFRF4PAP8PBvYkI0ADADGCiSAAAAw/N/l3dX5wcAYIBoEmJmAAAAMmJGQAAAcjIjAHBHKSmSAAAA+PiPqKh6+OiOl6eKImJmAAAAMmJGUQEAcAAAMnI3KRmhAAAA+NgNl6eK+PiPqKh6IWFmAAAAAGA2UzMjdAQAMFAFCQmQAAAAsPBvZYUI+PiPlnZXEHB3AAAAAFA1Y0M0ZzdDAHBnBgZwYXEn////iWl2////Z3eXAFBVIWFmM2N2ZgYAdycyAICIBwdwcnIn////m4uo////iZmpAFBVInJnI2N2VQUAiQkAI3OHBwdwclIl////iZmp////m4uoAFBVInJ3AGB2ViYydwcAM3N3BgZwcmIm////ZnaX////iWl2AGBmImJ2AGBmZjZD/l5V///vYMDckoI43f3vMIBY///vdTUDrNztMpKpVeX+////////7////P/s/v58y/xLdMTrv/vf7b3////////v7H78/+/c///v7v7v/e/d/f0N2/2769tbSOQIcECIOwPr3j7rsAvA7LwAAAAAAABQAABAVASAAwBjhgbT7+7/3+//zQzt7s7tC1DbDQ37SIS4W0vobNYMgGB8k2mDiJhzOWO5ezv5k2nT/Z3zNWMF8DAlWWVpJlaJv/vvfr7/h3hXhYUHY4YTIWEDACDA/Awg3/3//9//8K/A/PwAAKAAAAAAAKAAAAAgD6DfLQ3//6//////xwzn/s53AwBTBQWDACAQAQEg3/3PLNz/////////zpz+38/+657r/u6rtJsEoLCURZSVmUkFXJV8B1fc7q7+/+/e////3///cNcAAHAAlgmGmJg2BpB2pwcGDADs3g78wAyw+8sAAAAAAAAwAABANAQAAACACAjQ7/7/3+//sAvw/7/QBjAGAAAGRgSGOEiWjth+B4eu4PAP9vYP2IhIRFRF4PAP8PBvYkI0ADADGCiSAAAAwvJ/l2dG5wcAYIBoEmJmAAAAMmJGQAAAYhIREXFHKRmhAAAA+Ohul5d5+PiPl5d5EWFmAAAAEGA2UREBdAQAMmIGGQmQAAAA0OBuZYV4+PiPl2dGEGB2AAAAAFA1U0M0ZzdDAHBnBgZwYHAn////ilp1////Z3eXAFBVIWFmM2N2ZgYAiAgAAICYBwdwcnIn////mYmo////mYmoAFBVIXFnAGB2VQUAdwcAM2N2BgZwYmIm////ZnaX////ilp1AFBlImJ2AGBmVjZD/19V////YMDckoI47v7/MIBY////dTUDrNzdMpKpVeX+/////////////P/s/v58y/xLdMTrv/vf7b3/////////7H78/+/c///////////f/f0P2/2769tbSOQIcECIPAPs3j78wAzQ/c0AAAAAAABQAABAVASAAwBjhgbT7/7/3+//3w3//9//C1DbDQ37SIS4W0vobNYMgGB8k2mDiJhzOWO5ezv5k2nT/Z3zNWMF8DAlWWVpJlaJv/vvfr7/h3hXhYUHY4YTIWEDACDQ/Q0g3/3//9//8L/A/PwAALAAAAAAALAAAAAgD7DfLQ3//7//////xwzn/s53AwBTBQWDACAQAQEg3/3fLd3/////////zpz+38/+657r/u67sJsAsLCQBZCVmQkVXJV8F1fc7r7+/+/+////3///cNcAEHAAlhl2l5c2BZB1twcFDAD8/w/8wAyw+8sAAAAAAAAwAABANAQAAACQCQnw////////sAvw/7/QBjAGAAAWRQR1N0eVnvl+B5e+4PAP9vYP2IhIRFRF4PAP8PBvcxMRADADGBiRAAAAw/OPl3dX6AgAYJBpEWFmAAAAEWFGQAAAdAQAEXFHGQmQAAAA5uY+ZZVp+PiPlmZGEGB2AAAAAFA1UxMReBgRAHBnBgZwYHAn////eWl2////Z4eYAFBVEWFmEWF2ZgYAdwcAEYGYBwdgYmIm////ZoaY////eVl1AFBlIWFmAGBmVhYR/19V////YMDckoI47v7/MIBY////dRUBrNzdMpKpVeX+/////////////P/s/v58y/xLdMTrv/vf7b3/////////7H78/+/c///////////f/f0P2/2769tbSOQIcECILALs3i78wAzQ/c0AAAAAAABQAABAVASAAgBihgbS7/7/3+//3w3//9//C1DbDQ37SIS4W0vobNYMgGB8k2lzh5dzOWO5ezv5k2nT/Z3zNWMF8DAlWWVpJlaJv/vvfr7/d3dHhHQHY4YTIWEDACDQ/Q0g3/3//9//8L/A/PwAALAAAAAAALAAAAAgD7DfLQ3//7//////xwzn/s53AwBDBASDACAQAQEg3/3fLd3/////////zqz+38/+667r/u67sKsAsLCABqCGiAgGbKZ8B2fc777//+//////3///cNcAAHAAhQh1h4c1BIB0twcUDQD9/w/90A2w+9sAAAAAAAAwAAAwMwMQAACgGgrw////////sAvw/7/QBTAFAAAFNBN0NzeEr/p/F6e/4PAP9vYP2IhIRFRF4PAP8PBvcwMQACACGAiQAAAAoOBuZVU153cHUGBGAHBnAAAAAGA2YAAAhAQAAHBHCQmAAAAA1NQNVGRW+OiOZFQ1AGB2AAAAAGA2UQEAeQkAAIB4BgZgUHAX////ZkZU////RVVlAGBWEGBmAGB2dwcAiAgAAICIBwdgcWEW////RVVl////ZkZUAGBmEXFnAHB3VQUA/19V////YMDckoI47v7/IIBY////dQUAqtrdMpKpVeX+/////////////P/s/v6My/w7g8Pbv/vf3b3/////////7I78/+/c///////////f/f0P2/2729tbN9MHgDBXLALs3i78wAzQ/c0AAAAAAABQAAAwUwNQAgBiVgbS7/7/3+//3w3//9//C1DbDQ37N1O3WzvXbNYMUGCMc1dDVHRzOVO5ezv5k1nT/Z3zNFME8DAUR1RHFERXv/vffb3/R3QnUkIHQlQCEEACABDQ/Q0g3/3//9//8L/A/PwAALAAAAAAALAAAAAgD7DfLQ3//7//////xwzX/c13AgAiAgJSACAAAAAQ3/3fLd3/////////zqz+38/+6q7q/u66oaoBsKBhFqFWZRUGbKaMCGjc777//+/////v3v7/gNgAAIAAUwVTZVUjA2CDuAgDDQD9/w/90A3A/NwAAAAAAAAgAAAQIQEAAACwCwvw////////wAzg/s7QAyADAAADEwFTJRVjv/uPCLi/YGAGZmYGAAAAREQ0UFAFYGBmYgIAACACCgqQAAAAkNBdMiIikJAJIjIzAHBnAAAAAGAGgAAAgAAAAGA2CQmAAAAA0MAMITEz+OheMyMSAGBmAAAAAJA5MAAAhwcAAJCZBwdwUHAH////MyMi////IjIzAFBVAGBWAGB2eAgAiAgAAICIBgZgYGAG////IjIz////MyMiAFBVAGBmAICYVQUA/19V////YLDbkoI47v7/IIBY////lgYQpNTdMpKpNeX+/////////////P/s/v6cy/wbkcGrv/vfrb3/////////6577/+/b///////////f/f0P2/2bqdlLFKEEkBA0PAPs3j78wAzQ/c0AAAAAAABAAAAgQgIwAwBTNQXT7/7/3+//3w3//9//C0DbDQ37JDKUSSmkW9ULMFCbMyMTITGTOSPJnDzpkynT7Z3zMiMC8DACIyIjAiIjz+z/n8//GJEIIBAYISIBACABAADQ/Q0g3/3/79//8L/A/PwQALAAEAAAALAAAAAgD7DfLQ3//7//////yBz4/8+YAQABEAAhACAAAAAA3/3fLd3////////vzqz+z8/+6q7q/u7aoKoA0KAwBaA1MwMlXKVcJVXM797//+/////vzv7/UMUAIFAAMiMiMjISATCx2wsRDAD8/w/8wAzA/MwAAAAAAAAQAAAAEAAQAADQHQ3w////////wAzg/s7AAhACAAAiARAhEgIx3/2/G9vf/////////f3/zMzM////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/g7Azg7w/w/wSANAIwkgmQiQ///d3v7/////egZwhgmAmQqQ8PAP8PAP8PAP8PAP8PAP8PAPAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////////////////////////////////////////////v/////////////////u/+///+4O7g/u7gDuD+7w/+7+7//+///+//////////////7+7//+//////7///////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAywvg7g7g7g7AIRIhIhIhIhEh7f3////////vhziDmDmTiTeDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzg7g7g7Q2wvAMhMxMxMxMxIx7////////PzviCmCmSmSiSiCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7Q2wvAzg7g7gMhMxMxMxMxIx///e3v7/////mCiSiCiCmCiSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7g7g7Aywvg7gMhMxMxMxMxIx/////v7f3///mCmSiSiCiCiCh4d4h4dYhVU1U0M0QwMAAAAAABAhEkI0Q3NXdXVndoZohoZ4/+/+/e3OyuqOiurOzu7+/+/+AAAAAAAAAAAAAAAAAAAAAAAAlpZploZohnZHdERERBQBEAAAABAREVFVVXVXdYVohpZplpZp/+/+/u7Oy+u+vOze3u7+/+/+AAAAAAAAAAAAAAAAAAAAAAAAx7d7t5d5l2dGZHQ3c7NrtsZ8AAAAAAAAAAAAAAAAAAAAAAAA7+7fve3//u/u/v7u6+676+ubu+t7l7eLvuuuirq+7u7e/e2+2/2LuNh7p7pXhaUndIdklnY0uJvY7b2YcyeDuHhzMCMwczMgAiAiIgIyJSJVNSWVVyWnmlq3i3jbvY37NyOHeDi3JDJUJSWEWJVoNlaYrrrena3uyLh7t2c2Y0MkQmJWZbV7t8eMAAAAAAAAAAAAAAAAAAAAAAAA3t3OrNz+7d7t/u7d292r2tp7u9t7d7d7vduterqt7d7d/e29y/yLqMh7pqpGdKQmc3dDdHQTp3qn2qpnYyaDuGhzMCMwczMgASAhIgIRFCE0ExNkRiSWaUm2i3jbvY37NiOGeDimIxJDJCRzN2NHFDR3nbmtaprd",passive:"dnZndnZn7e3eAAAAdnZndnZnARExEAAgAAAAAAAAJBQBNjZjp4eI3d3d////VVVVuqp63d3dqAgAAMCs////MjIjzMzMAAAAMgIAAGBGBQUwAAAAl1dFARERIiJC1tZtZgYAAAAAZCRCNpZpNjZjIgIAAAAAAAAAEhJRNjZj3d3dqYlY////RWVmqLi73d3d7Q0AAKCq////MjITzNzdAAAAVAQAAEA0BARQAAAAdYVoERERIiJSg1MFZQUAAAAAQhIhNpZpFSVSAAAgAAAAAAAANjZjEAAAu7ururqb////REQ03d3dl4dY3Q0AAKCq////QkIkzNzdEhIhVAQAAGBGBgZQAAAAycmcEhIhMyMipZVZZgYAAAAAdjZjADADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAv+vfjb3//+///////u/+///e5+6H2Og3e+crMnKL///f/f3P3P18h9dcJIIUMSEEgziT2Ykz/d/9///NcReByHhREBEQUREAABAAAAAwBxCHOAjHdxfHzHzHjFjczY38FAF0VxeEAzATAQEzjcidOYndz8z/z8//AAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2gpASAjAzQ3QAAAAAAAAAAAA/PyenPz/////RTRDRDRDVDVTQDADQDADVnaHAAAAABABAAAA",slaba:"dnZndnZn7+/+AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAQEQAQEQurqrAAAAAAAAAAAAzMzMzMzMybm7IiIymZl5zMzM/v7v/v7vyrrLiXmH/u7O/v7v////////yrrLq6vK////////////////y7vLq7vL////////////////y7vLu7vL////////////////////u7vL////////AIAI8PAPplYFAAAAYAAA8PAP8PAPcAAAUKBqAAAAAHAH8PAPUAAA8PAPaQlgAAAA8PAPAHAH8PAPAFAFBma2AAAA8PAPYAAA4LALwOAO////AAAA8PAPsLALwKAKoKAKoLALsMAMwLALsMAMwLALsMAM////////////////IiIiIiIiIiIiIiIisLALsMAMwLALsMAMwLALsJAJkJAJkLAL////////////////IiIiIiIiIiMiIyIic3NHZZVpz8/8AAAAlZVZMSECg3NXUoJY39/9AAAAlZVZMkIkc2M2c4No3t79AAAAlZVZMkIklWVGYoJY38/8AAAAlZVZIDATAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wtARATAzQ3QAAAAAAAAAAAA/d1oZYXt7///JCIiMiQyRCRCAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AwwNgawvQAAAAAAAAAAAA///u5nZobd3/QyRCNCIyMiMy",slabb:"dnZndnZn3e3+AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAy6vKAAAAAAAAAAAAqYl4y8u8y6vKIiIiy8u8y8u8zJyZ7u7uy6vKiGhm7u7u7u7u3a2q////y6vKy6ua////////7q6q////y6vKzKy6////////7q6q////y6vKzLy7////////7r67////////zLy7////////AIAI8PAPplYFAAAAcAAA8PAPkLALcAAAUIA4AAAAADAD8PAPcAAA8PAPaQlgAAAA8PAPAIAI4NANAIAIBla1AAAA8PAPQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAprarAAAAAAAAAAAAy8u8hzcjqLjbIiIih5eJy8u87u7umTkzqLjbaHiHuure7u7u////mTkzqLjbirrL3Pz/////////mUk0qLjbmrrb3f3/////////mUlEu7vbmrrb3f3/////////3a2ay7vLmrrb7v7/////////7u7u////mrrb////////AIAI4OAOplYFAAAAcAAA8PAP8PAPcAAAUKBqAAAAAHAH8PAPcAAAwOAOaQlgAAAA8PAPAHAH8PAPAIAIBma2AAAA8PAPYAAAsLALsKAKoIAIgKAKoLALsNAN0LALsLAL////////////////IiIiIiIiIiIiIiIisLALsNAN0LALsLALsMAMwNAN0LALsLAL////////////////IzIjIjMjMzMzMzMzAAAAAAAAACACIAAAAAAAAAAAAQEAAAAAAAAAAAAAv7vfnb3//b/9///t1r2W6dlGZrZGRGRGa7ZrRmab/+/v/v7P3P2MmNh8ZZYlQmIFQkQSQUEylUnV7Z2lcheSyXlyIBIgciIAABAAAAAwBxA3MwOndxfHrHzHnHnszp78JQKFeCiVAjAiAgJCNaMVMTFFz8zfrc3vcHAHAEAEjLzbAAAAcHAHMCAC",apta:"dnZndnZn3u7uAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAy5upAAAAAAAAAAAAdoZ4zMzMy6u6IiIizMzMzMzMh6ea/v7vy6u6mGh2/v7v/v7viKiq////y6u6zJyp////////iKiq////y6u6zJy5////////iKiq////y6u6zJy5////////iKiq////y6u6zJy5////////iKiq////y6u6zJy5////////eKi6////y7u7zJy5////////zNzd////y7vLzJy5////////7u7u////AAAAzKzK////////AEAE8PAPAAAAAAAAQAAA8PAP4OAOQAAAAAAAAAAAACAC8PAPQAAA8PAPAAAAAAAA8PAPAEAE4OAOAEAEAAAAAAAA8PAPMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAirrbAAAAAAAAAAAAy8u8VYV4mrrbIiIiy8u8y8u87u7uZpaZmrrbd3eH7u7u7u7u////Z6eqmrrbqbm7////////////d6eqqrrburrb////////////d6eqqrrburrb////////////d6eqqsrcurrb////////////d6eqm7vburrb////////////d6eqmrrLurrb////////////d6eqAAAAurrb////////AEAEcFAFAAAAAAAAICAC8PAP8PAPUAAAAAAAAAAAADAD8PAPQAAAkKAKAAAAAAAA8PAPEDAD8PAPAEAEAAAAAAAA8PAPMAAA/v7v////////zLzL////////////d7e73///usrc////////0NAN0NAN////AAAAsMAMwMAMEBABEAAAAAAAAAAAABABAAAAAAAAAAAAAAAAAAAAQREADAwAAQFBAAAAAAAAAAAAQlIYHq4FACBFMiMyQyRCNCIyACACICACICACIAAAAAAAERERERERERAAAAAAAAAAIxIzIyNjNRNFZDRFUxVDRFRDMxMjQjIzMhMyMzMiQkRSZUUiNmMmIjI2MiMiMjICITIhQiIRREQkQkI0EAEwIxMwAAAQMQEAAAAAAAAQAgAiEgIyIQIxMyMhNjNWJTVmEgEiMhIiARAhAgIxJDIkEiJEMiMiMjJCQFAFQFAFvLzLAAAAcHAHcHAHm5m7e5vLuZupyrp5lZlVdZU1UpUSMVECKZIpAiJ5pXqlyqo1uMtYdbUIIHIAACAAEAEgMhIAUjUiclISAAAwMwMAAAAAAAAAAAAAAAAAAAAQAQEQAAAQEQEwOAOoOjrIAABQBQVwAAAAAAAAEhEiAhIyFTElEhJ1",aptb:"dnZndnZn3t7tAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAxra7AAAAAAAAAwMwzMzMzMzMxrbLIiIyI8O8zMzM/v7v/v7vxrbLaHiHM+Pu/v7v////////xrbLe7vLMvL/////////////xrbLe7vLMvL/////////////xrbLe7vLM/P/////////////xrbLe7vLM/P/////////////xrbLe7vLM/P/////////////xrbLe7vLM/P/////Dw/wDw/wAAAAe7vLM/P/////AEAEsLALAAAAAAAAMAAA8PAPsLALQAAAAAAAAAAAADAD8PAPAAAAsLALAAAAAAAAMAAAADADsLALADADAAAAAAAA8PAPMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAi0vUAAAAAAAAAAAAumpmy8u8i0vUIiISy8u8AGBW3X137u7ui0vUh2dG7u7uAHB3/494////i0vUyLhL////AHB3/4+I////i0vUyLhb////AHB3/4+I////i0vUyLhb////AHB3/4+I////i0vUyLhb////AHB3/4+I////i1vVyLhb////AHB3/5+Z////i1vVyLhb////AHB3/4+I////i1vVyLhb////AHB3/9/d////y7vLx7dr////mMi8/+/u////AAAAybmL////3OzuADAD8PAPAAAAAAAAQAAA4OAO4OAOQAAAAAAAAAAAADAD0MAMUAAA8PAPAAAAAAAA8PAPAEAE8PAPAEAEAAAAAAAA8PAPMAAA/////////f3/nMzcmfn//////+/u////////2rqL////3f3vAAAAAAAAADADMBABEAAAAAAAAAAAAAAAAAAAAAAAxATAxhZjaQnAAAAAAAAAAAAA7v7u6LhpasrvVTVTRTVDRTVDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7+7fve3//+///////e/9///N2u1qxtY6ruqeOam+///f/f3P3P2MuNhclrkmMpIGYzaDyGhD/c/9///NcReByHhREBEQUREAARARAQFBFxGHSBjHdxfHzHzHjFjczY38FgGGWBi2E0EjAhIzjciNSIjNz8z/z8//cFAFEBABeZmpAAAAQDADAAAAgIAIMDADmqqqAAAAcHAHEBAB",towera:"dnZndnZn+/u/AAAAdnZndnZnAMAMwAAA0OAOAAAAAAAAwMAMAbGLuAggwLALAAAAAQEAuLiLAAAAAAAAAAAAIiIiAAAAAAAAcIAIgHAHurq7IiIiYHAHgIAI7v7//+/uurrLiGiG7u7u////////////urrLu5u5////////////////urrLu6vK////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////u8vMu7vL////////////////y7vLu7vL////////////////////u7vL////////AHAH8PAPplYFISEiYAAA8PAP8PAPcAAAUKBqIiIiAHAH8PAPcAAA8PAPaQlgIiIi8PAPAHAH8PAPAHAHBma2IiIi8PAPYAAA+PiP+PiP////AAAA9/d/9/d/+fmf+fmf+fmv+vqfAAAAAAAAERERERER///////////////////////////////////////////////////////f/v/u/v7O/////////////////d/9///d0N3Q3d3ADtDezQ3+797//+///9///////9//////3s3+39/+3/3vzt7/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wsQFgbQ3Q3QAAAAAAAAAAAA/d0KCrr/////IxIhMhMxQxNBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q1gYQGwvQAAAAAAAAAAAA///++7sKDe3/QyRCNCIyMiMy",towerb:"dnZndnZn+8vMAAAAdnZndnZnwLALsKAKoMAMwMAMwIAIgLALsMAMwMAMwMAMwMAMwMAMwJAJkLALsMAMzS3CzCzCyyvCzCyyvCzCzCzCzCzCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIiIiIiIiIiIiIiIiIiIiIiIiIiIigJAJkIAIgIAIgJAJkIAIgIAIgIAIgJAJkJAJkJAJkJAJkIAIgIAIgIAImTmTmjqTmDiDiDhzeDiTmDiTmTmTIiIiEiESESISIiIiIiIiIiIiIiIi/u7u7u7u7v7v/u7u7u7u7u7u7v7v/v7v/v7v/v7v/v7v/u7u7u7u7v7vmTmTmjqTmDiDiDhzeDiTmDiTmTmTZ1dlh1eFd1h1iFeFh1eFd1h1aFdl///////////////////v/u7u7v7////////////////////v/u7u7v7/mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEmEmUiUmEqUmkqUikmEmUiU////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mUmUmkqUmEiEiEh0eEiUmEiUmUmUiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mRmRmhqBiBhxeBhxeBiRmBiBiBiRiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////3g7g7g7g7Azg7Q3Q3g7g7g7g7Q3QiEiEiEqEqkqkqkmkmUiUmEiUiEiE8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAPmAiAiAhwdwdgZwdgZweAhweAiAiQAEAEAEAEAEAEAEAEAEAEAEAEAEAE////////////////////////////////////////////////////////////////////////////////////ATEDETATADADADEDETETETATEDETAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3//v/+///e7v6+2+u+7/7PvOzP///PzPzP/d/d/f293P2MyNhcx8xnxsYXx8x3t8dHt7uX2bk3UQWBuFhREAEQUREQAAAQEQFAAgAiQgIyJQJ1Nye1jFjcvY38FxGHWBjHF0FnFhbHJzJ3Rye3fbedOXndAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAm9l7N5e7vtvuvr7+797//+///d/d/f292d15t9c57/7PvOzPd7cXMXFHcjdStXUC2L3I/NxY/f/9///NYRZxx2dBEBEAQBAAARARAQFRFxGHWBjHdhfGzHzGd0fHzHy3AgASQQEyGFFYBRW4jcjNXIz9z8z/z8//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA383fvd3//8//////+s/6//+6qcp5t6c5ncl9N5e9///f/f3P3P2MuNhcdrcmMnIGcjdyt3cy/L/8///McReByHhREBEQUREAABAAAAAwBxB3NwfHdxfHzHzHjFjczY38FgGGWBi2AjAiAgIyfMd8N3e8z8z/z8//",mixed:"dnZndnZnzMzMAAAAdnZndnZn9fVf9fVfAAAAAAAA9fVf9fVfyMiMyMiMy7vLAAAAyMiMyMiM/v7v/v7v3//vmIiI/v7v/v7vAAAAAAAAAAAAERERAAAAAAAAUGAGgIAIy6uaQlI1gEAEcHAHh7fL////y6uqeChSzIx4////quru////y6uqvFy17p6Z////u/v/////y6uqvIzI/6+q////u/v/////y6uqzIzY/6+q////u/v/////y6uqzIzY/6+q////u/v/////y6uqzIzY/6+q////qvr/////y6tKzIzY/5+Z////UPD/////y6uqzAzQ/18F////qvr/////y6uqzHzX/5+Z////qvr/////y6uqzIzY/6+q////u/v/////y6uqzIzY/6+q////u/v/////y6u6zIzY/6+q////zPz/////y6vKzIzY/8+8////7v7/////y6vazIzY/9/d////////////zLzbzJzZ////////////////y7vLzKza////////////////////zLzb////////AIAI8PAPplYFERERcAAA8PAP8PAPgAAAUKBqERERAHAH8PAPcAAA8PAPaQlgERER8PAPAHAH8PAPAIAIBma2ERER8PAPYAAAAAAAAAAAAAAAESEiAAAAAAAAgIAIYHAHq6vaNSVCcHAHgEAE////h7fLq6vaUoJo////zIx4////qtrdq6vat7er////7p6Z////uvr/q6vaurrL/////q6a////u/v/q6vayrrL/////6+q////u/v/q6vayrrb/////6+q////u/v/q6vayrrb/////6+q////qvr/a6vayrrb/////5+p////APD/C6vawLDb/////w8A////qvr/q6vax7fL/////5+Z////qvr/q6vayrrb/////6+a////qvr/q7vbyrrb/////6+q////u/v/u7vbyrrb/////6+q////u/v/q7vLyrrb/////6+q////u/v/7///yrrb/////6+qAIAIsMAMlDQDERERcAAAwKAK8PAPcAAAUKBqIiIiAHAH8PAPcAAA8PAPaQlgERER8PAPAGAG8PAPAIAIBma2IhIR8PAPYAAAMyMiMyMiAAAAAAAQDLyrywuw8PAP8PAP////ERER8PAP8PAPIAAAAAAAAAAAACACICACAAAAAAAAAAIiIiIiIiIiebd5V3eJnbnNjJzt3b3979/92r3a/d2qp7pnpqZXzuy+i8vedYdFVHRFY1ZTpWUz2a35/9+p////7//vlll215dGYlYyQ2MyJlJWNSWma1bLrGzruVv577/ZdUe123uFMzNDRDRTWaVZNVWpz+z/r8///t/+7//uABABEDADMBABEAAAAAAAAAAAAAAAAAIiIiIiIiIi/+//7////u/u/v6+7e6tuuqd3u2+m9ve7+7/3+/v6r7q/u6a///P7Py/+++b2flbt9tnlrZHp5p3t6dHVjW2m1u2YjZyt2dSIzJjViZDMzNDRDRDNTNlRjaVv7vvnr7/e1fLvHzrZ0aXWWnXR0RnRkaXapZ6R2e6",sky:"dnZndnZn3NzdAAAAdnZndnZn08NMw8NMAAAAAAAAw8NM08NMhnZndmZmqIioAAAAdnZXhmZW3MzMzMzM/+/eh2eGy8vM28vMAAAAAAAAAAAAEQEAAAAAAAAAEFAFkJAJuqoKRDRDUBABcIAIIXF33d3duroLQzMzqioCzd3dIdHN////uroLiTmD3CwS////IfH/////uroLuxux/y8i////IvL/////uroLuwvA/y8i////IvL/////uroLuwvA/y8i////IvL/////uroLuwvA/x8h////IvL/////uroLuxvB/x8h////IvL/////uroLuxvB/x8h////IvL/////uroLuxvB/y8S////EvL/////uroLuxvB/y8S////IvL/////uroLuxvB/y8i////IvL/////uroLuxvB/y8i////EfH/////uroLuxvB/w8Q////uvr/////urrLuyvC/7+7////7v7/////urrLu3vH/9/d////////////urrLu6vK/+/+////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////u8vMu7vL////////////////y7vLu7vL////////////////7u7uu7vL////////AHAH8PAPplYFERERYAAA8PAP8PAPYAAAUKBqAAAAAHAH8PAPYAAA8PAPaQlgERER8PAPAHAH8PAPAHAHBma2AAAA8PAPYAAAAAAAAAAAAAAAIiIiAAAAAAAAYGAGYGAGurrLIiIiUFAFUFAF////////urrLdmZm////////////////urrLu6u6////////////////urrLu7vL////////////////u8vMu7vL////////////////y7vLu7vL////////////////////u7vL////////AHAH8PAPplYFISEiYAAA8PAP8PAPYAAAUKBqMiIiAHAH8PAPYAAA8PAPagpwEiIi8PAPAHAH8PAPAHAHB2e2IiIi8PAPYAAAAAAAAAAAAFAFAFAFAAAAAAAAAAAAAAAAAAAAAAAAERERERER/////////////////////////////////////////////////////////////////////////////////+//////8O/w///wD+D//w///+///////+//////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAoLALEHAHCrrLIxMhgIAIgCAC////AtLNCrrLYoKI////7Q0Q////AvLvCrrLpLS7/////w8g////IvL/CrrLsbHL/////x8h////I/P/CrrLsLDL/////x8h////I/P/CrrLsLDL/////x8h////I/P/CrrLsLDL/////y8i////M/P/CrrLsLDL/////y8i////M/P/CrrLsLDL/////y8i////MvL/CrrLsLDL/////y8i////MvL/CrrLsLDL/////y8i////IvL/CrrLsLDL/////y8i////IvL/C8vMsLDL/////y8i////IvL/C7vLsLDL/////y8i////IfH/AAAAsLDL/////y8iADADIBABAAAAAAAAEAAAUCAC8PAPQAAAAAAAEQEAADAD8PAPQAAA8PAPAAAAAAAA8PAPEDAD8PAPADADAAAAAAAA8PAPMAAA////M/P/D///wLDL/////y8iAAAAAAAAAAAQAQEAAAAAAAAAAAAAAAAAAAAAAAAA/w/w/Aygrg7wIxIhIhMhMxMx/////d29vu7/ZydidydydydyAAAAAAAAAAAAABABEAAAAAAAAAAAAAERERERIREhW7WLOFjLvrv+z7/+777//+//+7/r/v7LtbtFxLQ1////z//vi8hbNYV7QjRixkYS6877/++b///////vpVql6qp1UFUwc1MQBVBFFASVW1W7m1vrulvq7r7qq3r776/LMhNSdTUyS5RrFkbLv+v/n7//7+7/7+//AAAAABABEAAAAAAAAAAAAAAAAAAAAAERERERERER////7//////////v/v+u6vqu7/7fre3v///v7v7v/+/////v///f7f2/6+6r6upb2e15p9dZp6rH7KyHlTnV7Z21UDVgtlZQATBRVQVRFTFFVBSFWTW5i1vp373/79//a1bbvW3rWVWpWlrpR4R3V0env+vPjLzvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlQXAzQ3Q3Q2QEAEQEQEQEQAQt+fv7/////++VSZSZidiZyViAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnQ3Q3Q3AxQWQEAEQEQEQEQAQv//////v59e/ZydidyZyZidiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AxQWQnQ3Q3QEAAQEAEQEQAQ/u59e/v/////ZiZiZiZidiZyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q2QlQXAzQEAEQEQAQAAAA////+sp7fu7/dydyZyZiZidi",otowera:"dnZndnZn/PzPAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAYHAHcFAFubmLAAAAYEAEcHAHqsrMzKyaubm7MiIyqKiazMzM7f3v/u7eurrLeGiG7e3e/v7v////////urrLu6u6////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////u8vMu7vL////////////////yrrLu7vL////////////////3e3uu7vL////////AHA39fVvplYFAAAAYQEA9vZv9vZvYQEAUKBqAAAAAHA39fVvYQEA9PQ/aQlgAAAA9PRfAHA39PRfAHAnBma2AAAA9PQ/YQEAAAAAAAAAAAAAERERAAAAAAAAYGAGYGAGurrLISESUFAFUFAF////////u8vMd3d3////////////////yrrLu7u7////////////////////u7u7////////AIAI8PAPplYFECASYAAA8PAP8PAPYAAAUKBqIREBAHAH8PAPYAAA8PAPaQlgEhIh8PAPAHAH8PAPAIAIBma2ExMh8PAPYAAAAPAPAPAPAEAEAEAE8PAP8PAP8PAP8PAP////////ERERERERYlIVUlIVeHiXAAAAtsZsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wtgaQnQ3Q3QAAAAAAAAAAAA/d15e7v/////MxMxQxNBQxNBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q2AhgawvQAAAAAAAAAAAA///u6qqJje3/QyRCRCNCQyNC",otowerb:"dnZndnZn+vrPAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAcHAHcHAHx7eLAAAAIDADcHAHzMzMzMzMx7eLMyMyVmZmzMzM////////x7eLeWmGZ4d4////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////yLibi4vIh4eI////////////x7eLi4vId4eI////////////yrrLi4vIt7d7////////////yrrLm4vI7u7u////////////y7vLq6vK////////////////y6vKu7vL////////////////ZERUu7vL////////AHA39fVvUBABAAAAQQEA9vZv9vZvYgIAIFAFAAAAAEA09fVvUAAA9vZvBgZAAAAA8vIPAAAg9vZvAGAGBARgAAAA8PAvAQEAAAAAAAAAAAAAAAAAAAAAAAAAcHAHcGAGeoqoAAAAUFAFIDADusrMzLy7e4vIMyMiurqbVWVW/v7/////e4vIl4do7u7+ZnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////jIzYyLiL////dnZ3////////fIzYyLiL////dnZ3////////v8/8yLiL////dnZ3AAAA9/d/ZwcAAAAAYQEAAHA39/d/ABABAHBnAAAAAHAnYQEAghIB9vZvewtwAAAA8/NfAJBJ9fVvAIAoBmbGAAAA9fVvkxMB////////////jn7n9/d/////UEAEUVEViXmXAAAAtbVbICACAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///e7v6+2+u+7/7PvOy///+/u/u//d/d/f292/2LuNhbtbtVtbUFx7yHuMg3t7un2rpnQASAuEhQAAAAUAAAAAAAAAAwAwAzMwNjNAOEaDi0i1jbvY37BQCFWAi1BzBXBQW3N2OHODi3jbitaordAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA393frd3//t/+///+6977/++rutt6p7dqrdqdaamt///f/f2/2/2LqNhblak1Y5MFc2eDqHgz/K/s/v68UAWAuFhQAAAAUAAAAAAAAAAwBQB1Nwe1VQW1u1u1i1jbvY37BQCFWAilAzAzAwNjfLeMOHisv7vvvr7/",mall:"dnZndnZn7OzOAAAAdnZndnZnBgZgBQVgAAAAAAAABgZgBQVQEbHLvPz////////v/v4P8PDv/v7//////8+8yxsRKjrDzT3T3T3T3T3DyjojkjuTqzmjCToDujyznDKT////////////u6vK////////QpJpRjYjAAAAAAAAZmZWt7d7uztDM8PMDg7gdXVX/v7vqqqqdqa6doZoiHiHMzND/Oy+mmp2MDBTSztziIiINCRCeXmnq6u6NzezRUUEiIiIJDRDenq3q6u6h1dVumpWiHh3NTVT3OzOVpaZ////tMRM////EUFE4eG+7NwNg2M2lXVX78/sAAAAgoI4MkI0c1M1c4NIz8/sAAAAdIQ4ISECc1M1Y4NIj5/5AAAAhIRIICASg1MlU4NIr7/7AAAAg4NIIRERg3NXMoJIv7/7AAAAhIQ4ISEChZVZY4NI3+/uAAAAdHRHUzMTg5NJhTUj+/v/AAAAhpZphIRYg4M4c4NY////AAAAlpZpdHQ3gpI5hIRo////AAAAlpZpYnI3g5M5hIRo////AAAAlpZpZHQ3g4M4hIRo////AAAAlpZpdHQnIXFHhIRo///PAAAAloZohIQ4UzMDcGBW2dmtAAAAdnZnMDADdTUDQFBVr6/6AAAAdnZnAAAAZCQCIGBWf3/3AAAAdnZnAAAAdTUDMGBmn5/5AAAAdnZnAAAAZXUHMGBW2uq+AAAAdnZnMDADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmQmwuAjQ3Q2QEAEQEQEQEQAQqEijqrr///+qRCRCRCVCVSRSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnQ3Q2AiwuQmQEAEQEQEQEQAQr///+ZmjqDirZSZiViNSMyUyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AzQ3Q3Q3QEAEQEQEQEQAQ///v7v7/////ZiViZSViZSZiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3AzQ3QEAEQEQAQAAAA////////////ZiZiZiZiZiZioJAZkVEVUREBEEAkQpJplqYKAAAAAAAAAAAAAAAAAAAAAAAAnZndnZ3d2Z2529uJlplWhZUmZ5Y3I2NHeZdpRnaZu4vL3Lyr2t2KmNhqZJZERGQkMkMSITECUyVjhlZDUhVyp1diIBIwYyMgARARIQEBExEjAhJDNRN1RzelemfKrHzaNCOEaDiUEgFCJBRCI0ITASEje6drRnaLoKAKoEAUQTETMVE1U6MKoKAKAAAAAAAAAAAAAAAAAAAAAAAAzqzerc3e6q7K3Oyqp6pXpaU3eKdINHRYjKiMWIisy6zL3Myr2t2KqNhahqhGVIQmQ1QjMkITVDV0p1dEUyVzp1dTMCMwUzMgASAhIgIREiEyExNCJSJ1RyelelfKrHzaNiOGWDimIxJDJCRTNEMkEjI0e6d7R3ertKQaoWEGYDATMVEVUZEpkrJLAAAAAAAAAAAAAAAAAAAAAAAAzrzenc3e7L7s3u7Mx7yHyMhneLdIZHRYjLiMWIic7c7d3e2t292LmNhrhZg1U4MlQlQyY0MihmimyopmYyaDqGhjMCMgYjIgASARIQEhFSE1IxNlViWWaVmmi2jbrY3bJSKFaCiVEiEyIxNSNmM2IzNmnamtaprN",h2:"dnZndnZnzd39AAAAdnZndnZn////D/////////////////////////8P//8PAPAP+//7//8L8P/ADPygCgCqCgo6/A8M8PCs//+v+voPUzXTDV2jMTMxozMxEzEzMxOjNjO2qzsGZTYFAGAF0K3wD9/wOjPKrDwKPKOsOjoMvwsPoLD/CwCrCgr7V1cFUJC5m6vqrr77v6/6r7/7v7/7v7/7v7/7v7/7v6/6r7/7v6/6r6/6r7/7v7/7v6/qrp7JnFwFUFB1RTVTNVWVWTmjOkq0S0ukSiqyKyuyK1u1WyuyK0u0SyuiKlq1WxuhGiqiKkq0S0u0S0ukSlqVWSlSJUVUdHQ3c3NXdXU3c3NHdHRHdHQncnIncnJXdXUncnJHdHQncnJXdXUXcXEncnJHdHRHdHRHdHRXdXUncnJHJ1d1VydyJ0d0R0d0RydyJzdzNzdzNydyJ2d2ZydyJ0d0RydyJ0d0R0d0RydyJ0d0R0d0RydyJ3d3dydyIpJZldUt0vJP9ORO5PQv8vI/8/M/8+Mu4vJv9vYv8vJP9PQv8vJP9ORO5PQv8vJP9ORO5MQswpJ5lycicgKQCbnbve3+7//v/v7////////////v/v7////////////////////v/v7//////+/u7s7MzAyQCXknAAAAABABEFAFUDADMAAAIiIiIyMiIiAAAAAAAAAAADADMFAFUBABEAAAAAAAIyMyMiIiIiAAAAAAAAAAQFAFUAAAAAAAAAAAAEAEMyMiIiIiIyAAAAAAAAAAQAAAAAAAAAAAAFAFUEAEMyMiIiIyMyAAAAAAAAAAr/r/D6///////////////////P/8//8MyvwqAsIK//////8P8P+wC/uQJgJWBSU2/Q8N8PCt//////8Pk0mjCpqTMUMxkzMxE0EzMxOjOkPKrDwKqUoJAKAJoJrwD6/wNjO2mzsGPaNdNTUNzwwPoMD/DwD/Dw//v7/rvq7ara3ara3arZ3pnq7qrq7qrp65m1sFUEB0R2cGYKC6q5v5n6/6r7/7v7/7v7/7v6/qrr77v7/7S0u0S1ulWkqkSjqjOlqVWSmiKhqhGlqVWQlQBVVFVBRhFlalWiqSKTmjOkq0S0u0S0u0S1ulWjqzO0u0dHRHdHRXdXVHdHQ3c3NXdXUncnIXcXFXdXUHcHBXdXUXcXFXdXUncnI3c3NHdHRHdHRHdHRXdXU3c3NHJ1d1VydyJ0d0R0d0RydyJzdzNzdzNydyJ1d1VydyJ0d0RydyJ0d0R0d0RydyJ0d0R0d0RydyJ3d3dydy4vJf9fUv8uJO5NRN1PQv8vI/8+M+48MswqJapSUiIpJJlOQu4vJP9ORO5PQv8vJP9PRP9OQu4vJ/9+cu/u7+79/939/t3t7d3e3+7+/+7+/u7r7LvAygCnoncgKQCbnrvv7////v/v7//////////+/u7v7////vAAAAABABEFAFUDADMAAAIiIiIyMiIiAAAAAAAAAAADADMFAFUCACIAAAAAAAMzMzMzMjIzAAAAAAAAAAQFAFUAAAAAAAABABEEAEMzMzMzMzMzAAAAAAAAAAQAAAAAAAAAAAAFAFUEAEMyMiIiIyMyAAAAAAAAAAVlZlVFR1AAAAAAAAVlZlVlZF////7v7/////qZmp/////8/Md2dmd3d3d2d2MzND3OzOVmZmguJu5tbN3IyIiAgAAAAAAIAoeXmXl3dnZnZ3dWd2Z2ZmVmVWB1e1W+u+65uZmQkAAAAAAABwipq5upqZmJiJVUVUVUVURUVE9uZe5YUYgdFt1vZv9vZP9PQ/8/NP9PRvzAzAzAywuwvAywvAAAAAAAAAAAAAAAAA/////////////////////////////////////////v/+///O//////8P///v/v4P//////8P///P/PzPkAngzp4AAAAAAAAAAAAAAAAACgDqDg7KqQqJyKjJ7w7/z+//DwD/Dw//DwDvDg7/787/D+//jsjOzIz+9uZe5YUYgdFt1vZ/9+de5YUYgdFd1fVvzAzAzAywuwuwuwvAAAAAAAAAAAAAAAAAz/z/v8///////////////////v/+///O7P6MyOi8/v/+///O///fvf0PibiJyIgJ/s/+//8O///P/PzPkAngzp4AAAAAAAAAAAAAAAAACgDqDg7KqQqJyKjJ7w7/z+//CQDZDQ25DgCOCAjO787/D+//jsjOzIz+9vZv9vZv9vZ/9/d/9+du5pYZkdFt1vZvzAzAzAywuwuwuwvAAAAAAAAAAAAAAAAAz/z/z8///////////////////v/+///O7P6cyenM///////////vzv4PmcmZyZkJ/8////8P////////8A/w//8AAQABAAABEAEAABAADwD/Dw///w///////w//////CQDpDg7JDwCfCQnP////D///////////oKAKoKAK/9/NAAAAkHAHoKAKoIAIoKAK////AAAAoKAKoKAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArQ3Q3Q3Q3AygAAEAEQAQAAAA7v7//////v7vZididydydyZyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzQ3Q2grAzAzAEAAQAAAAEAAQ/////f3f3f3/ViVSVSZSZiZi",rcenter:"dnZndnZn3+/+AAAAdnZndnZnBSVSVVVl////AAAANTVzVlZl////hYWI//////////3/zf/PNkZkMxMh////AAAANydCRUVk////hnZn/v7//v7v7/nrab5r7s68M4N4C/v/IoJomenucoKYwHAHcBABEIAIgMAMqZmJiZmpAAAAAAAAwJAJkBABEFAFUMAMMiISESEyAAAAAAAAAIBIpsZ87d0NAAAAkhIRloZYAHBHcQEA0NANAAAAABARppZZAJBJghIB0NANAAAAABARpqZqprZrgxMB0PDfAAAAAKBKp7drggIAx8d83w/QAAAAxsZ8AIA4ggIAAJBJDg7QAAAAx8d8ABABkhIBAIBIDg7gAAAAx8d8ABARtrZbEJBJDt79AAAAx8d8ghIRtLRb2OiO////ERER6OiO5+eOtLRbo7Nb////ERER6OiO2Oh+6OiOtLRb////ERER6OiO6OiOcZFJpqZa7Oy+AAAAtqZac3NHt7d7urqr////ERER2sqssLALx8d8YKBq+/vPAAAAx8d8tqZK29u9ybmr////EREB29u9sMAMAAAAAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAvQ3AyAhgawuwEAEQAQAAAAAA7///+uqurf3vZjZjVjVTVTZTABABEBABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAuwuAiAjQ3Q2wAAAAEAEQEQAQ3f2uq9v////fVTRTVDZTVjVTpqZ6p5dZlZV5l4dIhHQncqJqAAAAAAAAAAAAAAAAAAAAAAAAvuu+e7vu7+7/7+/v/u/+7//e6+672+uLu+t7h7d7/e/d7f2tu+trdrZrc3dDhHQTtoum2rpW+9/L7PybUxWDqFhjMBMgYjIQAhASEQFSJRJ1VyeVVRWVmVmli2jbrY3rIxJjZiZzFlFGFBSGe5erWnrbnanNnJzt",obs:"dnZndnZn/d39AAAAdnZndnZn29ut2tqt2tq928usytqt2tq928u8y9ud2cm8y8usytqt2tq97g7g7Q3Q3Q3Q3Q3g7g7Q3g7gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////////////qQmQmQmAiQmAiQmAiAiQmAiQmQmg7Q3g7Q3g/Q7w7g/g7w/g/w7w7g3g////////////////////////////////////////////////////////7Q3Q3g7Q3Q3g7AzQ3g7Q3Q3g7Q3g7g3g7Q7g7g7g7g7g7g7g3g7Q7g7g/////////////////////////////////////////////////////////w/w/w/w/w/w/w/w/w/w/w/w/w/wmimSmSqSqiqiuiqyqimiqSmimSqS8PAP8PAP8PAP8PAP8PAP8PAPAAAAAAAAAAAAMzMzMzIzMjMz///////////////////////////////////////////////////////////////f/////////////////t/+///+4N7g/u7QDtDu3g7+797//+///9//////////////797//+//7/7/3+//////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3////////////v/v7v///f7f3P///PzPzP///f/f3P3P2MyNhcx8xnxsYX2M2469tY7O7c/e2cYQaByGhREAEQUREQAAAQEQFQBQBlVgaVVgWmmlrGjFjczY38FxGHWBjHGFFoFhbIbJa8W2vsr8rfna3/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3v3OnNzu7/7/7+/////////////f/f3P/f+tyvqd///f7f3Py+xrlsZbpZplxqYF2M3I/NxY/f/9///NYRaByGhREBEAUBAAARARAQFRFxGHWBjHdhfGzHzGi1jbzY3rBQBlVgaVGFFoBhbIjcjNXIz9z8z/z8//yMiMyMiMyKhqppZZlbV7t8eMAAAAAAAAAAAAAAAAAAAAAAAA3/3fvd3//////////v/u/v7e7v6+2+ue7f6tmuq9///f/f2/2/2LuNh7prpmlqYmt5un2rpX7d79/++9czeDuHhzMDMwczMgAzAjIgJTNzOHWDi3dze3u3u3i3jbvY37NiOGeDi2J1JnJiaXjbitWordv7v/v7//ppZZlaV6p8eMyMiMyMiMyKhqAAAAAAAAAAAAAAAAAAAAAAAA/v/evf3e7/7v3u7v////7//////f/f2///+/u/u/7O682+uc2t2KuNhat7t3t7c32L24+9t4/f/d7f29YiaCmGhSICIwUyMwAyAzMwNzNiOGeDi2ZiaWuWmWili6m4vaNzOHWDi3OHN4Nze4jbi9e4v9nJncvZ3s",bus:"hoZohoZo3d3dAAAAhoZohoZozPz//////////////////8/MzHx3dwcAAAAAAAAAAHB3d8fMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzPz//////////////////8/MzHx3dwcAAAAAAAAAAHB3d8fMzc3s7s7s7c3My8uckMCcm8vMhyqCiiqCmieSZyNiAyMCUydSzPz//////w8AAPD//////8/MzHx3dwcAAAAAAAAAAHB3d8fMeBiRkBCRmBhhZBQhIBAxNhZxdhlxCRoBmheRZxJhAhIBQhZBzPz//////////////////8/MzHx3dwcAAAAAAAAAAHB3d8fMeCiiqCiiqSlydCQyMCBCRiZy3M7c7s7s3szcvMm8CckMucy82dmd2dmd////IxMh/PzP/PzP0AAQAdEN0AAQAdENcABgYABwMzMzMzMz",bike:"dnZndnZn/f3/AAAAdnZndnZn7v7v/u7u////iYmo3NzN////UGAGYMAMwLALsFAFAAAAAAAAAAAAAAAAUJAJkMAMwHAHcFAFAAAAAAAAAAAAAAAAV1c1U4OIiMjMzJyZmQkAAAAAAAAAAFB1m4uooIBYUIBoaIiYhmmGmWeWV2RWNGY2idnd3a2aqVk1U3NndgYAAAAAAAAAAICYm5u5u5uZmJh5eJiZhnaHhnaHRnVHRXZHd5eJmbm7ioqoAQEAtLRLlHQXlpZ5y8u8d3d3AQEAxMRMo6NKRkY0Q3Nndtbd3Z2ZmQkAAAAAAAAAAEBkd3eHh3dXVHRHRHR3hmmGiWeGV2RWNGY2idnd3a2aqUk0Q3NXdQUAAAAAAAAAAICYeGiGiWlmY2M2NGR2hXaHhnaHRnVHNXU3d5eJdoZ4emqWEQEApKRKtLRbhoZomJh5ZmZmEQEAxLRLo6NaVjZDNHRndtbd3Z2ZmQkAAAAAAAAAAFBlaGiGh2dWVGQ2NGRmhXmHiXeHV3RXNHU3iMjMzJyZmTlDNGRGZAQAAAAAAAAAAICIeHiXmHhnZHQ3NXV3dnZ3dnZ3RnVHRXZHd5eJd5d5imqWEQEApKRKtLRblZVph4d4ZVVVEQEAxMRMk5NZZzdTNYV4h9fd3Z2ZmQkAAAAAAAAAAGB2aGiGiGhmZGQ2NGRmuYq4CoYIBoYIdol4h9fd3b2rujpDNHRXdQUAAAAAAAAAAIB4eHiHiHhnZHQ3NXV3qIuoq4ioeId4d4h4upqZd4d4e2u2EQEAlJQ5cZFZurqrh5d5d3d3EQEApKRKk5NZ4OAO4OAO////AAAA4OAO0NAN3AwAANDNCAiQISES3NzNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3////////////////////f/f3P///PzPzP///f/f3P3P2MyNhcx8xnxsYX2M24+9tI/f/t/v7NYRaByGhREBEQUREQARAREQFBFRGFSBjFVhXGzFzGjFjczY38FxGHWBjHGEFoFhbIjci9S4v9z8zvzs7/",ev:"dnZndnZn7///AAAAdnZndnZnUEAEcHAHz8/8AAAAcHAHUEAEUFAFMFAFv7/7AAAAcHAHUFAFcHAHMFAF39/9AAAAcHAHYFAFoKAKoKAKZWVWAAAAkJAJ0NANqamamqq6AwMwERERmqqaAAAAoKAKkIAIZGRWAAAAkJAJ0NANqqqqqpqZAwNAISESqqqqAAAA////////////vLzL/e3u////cIAIgOAO4PAP8HAHAAAAAAAAAAAAAAAAcPAP8NAN0IAIgHAHAAAAAAAAAAAAAAAAhXVXqKh6z7/7AAAAqKh6hZVpmJh5urqrz8/8AAAAsLALkJAJqKh6lJRpz+/+AAAAp6d6dYVoubmbiKiK7+/+AAAAsLALkIAI",tram:"hoZohoZo3d3tAAAAZHRHhoZo/v7v/v7v////mZmZ7e3u/v7vAAAAAAAAAAAAAAAA////////AAAAAAAAAAAAAAAAAAAAAAAA////////AAAAAAAAAAAAAAAAAAAAAAAA////////AAAAAAAAmKiKmJiZdGQ2EREReHiX29u9dnZndnZn3u7uAAAAQGAmYGAmdnZndnZn7u7+AAAAcHAnQGAmZmZmZmZm7+/+AAAAZmZmUlJFyMiMyMiMqprJAAAAyMiMqLiLZmZWZmZWZ1d1AQEQy8u8qamq3NzN3NzN////RERE3NzNusrMcIAIcIAI////IjIj4OAO0NAN7u7u7u7u////iIiI7u7u7t7tgHAHcGAGYEAEQJAJkKAKoIAIAAAQEQEAAAAAAAAAAAAAAAAA2Y25q9u5lYmVuZl1VYU1c1MlWoVaJVWarYqtmqqtl3mnupp3uLuIqLhYp6pnlqY3VZU1I1M1NCNUdTVkUhVidlZSIBIgUiIwARAhMgIxFRE1MxNlVRV1Z1d1aFaoemq4JzKHWCinJTJlNiaVNGM0MzMkd3dXZXV3oKAKoJAJkFAFUFAFUHAHcKAKAAAAAAAAAAAAAAAAAAAAAAAAiVipeoqpllmmqpqmZVZFpGRVVlU2U1NGaFZ4R2d4q6qrqqqrqqp6d6dadXdFRHQlMkMyUzNCRlSmqkqGcydjpnZTMCMgUjIgAiAiIgJCJiJGRCSGZya3i2unalaqqmqqJSJ1Vyd1IkJCJCRCRoQ2Q0NWu6urirqr",metro:"dnZndnZn3+/+AAAAdnZndnZnRkYUQ0NkAAAAAAAARUV0QEBU/v7v/v7v////h3eH/t7d/v7vISFCQ0M0AAAAAAAAIREBRUVUQkIEICASAAAAAAAAEBAxQEAEISESRkZkAAAAAAAAREREEBAhRkZkIRFBAAAAAAAANzdzIREBZTUzM2Nmipq5AAAAYIAoAAAAYGAGYFAFrLzLAAAAcHAHAAAAUFAFQGAGy8vsAAAAMGAGABABUEAEUBABsODuAAAAUGAGEBAB8AAAAOAO4AAAAPAPAAAAAAAAAAAAAAAAqdnN3Pz//////////////////////////////+/u7r7LvKya////////////////////////7f/v////////7/7v7v3v3f3fd2d2ZmZ2d2d2dmZ2/////+/u3d3d3d3dAAAAEiIi3c28Z3eHx6dqpnZHdIRYhbV7t8eMyMh8AAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///u7v7e7e3O7/6/y+u///+/u/u//e/N/Py92/2LuNh7t7t3t7c3t7uHyLhH2M2469toYiaCuGhyICIwcyMwAiAyMwNCJSJVRSVlViWGaFi2i3jLvIz7NzOHeDi3N0N3Nze3WGWISFjIjbi9a4vtyLiLuJhZlXUncoJYhbWLuMiMAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///+7f7N/Oyt3f2dqdmd3/2fmdm////f/f2/2/2LuNh7l7lnlpY3lZl1p5dFyazJ/MyJcyeDuHhzMCMwczMwASAhMgJBFSFVRRWFVyWnilq3i3jbvY37NzOHeDi3JUJlNiaVWYV5R1epr7rPjKz/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v/OvPye7v5eleW+7/7vvu7////f/f2///+/u/u/VLU0k1NEx5x3t8c3tbtVtbUF2L24+9tY7f69u+utIAIQQSEwAAAAMAAAAAAAAABQBACEWAikQgRyp0dCFzE3QxOXBQB1Nwe1CFBYBQW4jai9W4v9dEe0q3u0lpZpY3NXuOjOAAAAMmJWlpZp",avemid:"hoZohoZo////AAAAhoZohoZoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3////////////////////f/f2///+/u/u////f/f2/2v16t9dKtbtVtbUF1723+9tX/f/9//+9UAVwt1dAAAAAQAAAAAAAAABQBQB1Vwe1VQW1u1u1ekfavX36BQB1Rwe1B1BXBQW3fbe9W3v9v7v/v7//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3////////////////////P/Py///+/u/u////f/f2/2/17t9dbtbtVtbUFx7yn+spH/P/8//+8UAVwt1dQAAAAUAAAAAAAAABABQB1Rwe1VQW1u1u1e1fbvX37BQB1Vwe1B0BXBQW3fLesSnr8v7v/v7//d3dnd3d3////AAAAd3d3d3d3d3d3ZnZn////AAAAd3d3d3d3",dashh:"d3d3d3d3////AAAAd3d3d3d3",cline:"d3d3d3d3////AAAAd3d3d3d3",stopl:"d3d3d3d3////AAAAd3d3d3d3"};var W=n=>document.querySelector(n),Jc="ecocity-v4",Pe=Math.PI,T=null,H=null,xe="menu",mn="hand",pn="",Te=1,dr=!1,Os=new Uint8Array(4356),Hs=new Float64Array(4356),pr=!0,Ve=!0,si={first:"",now:""},ri=W("#c"),gn;try{gn=new Pc({canvas:ri,antialias:!0,powerPreference:"high-performance"})}catch(n){throw W("#load").textContent="\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uD654\uBA74\uC744 \uCF24 \uC218 \uC5C6\uC5B4\uC694 (WebGL \uAEBC\uC9D0).",n}var qh=Math.min(window.devicePixelRatio||1,1.25),uo=3;gn.setPixelRatio(qh);gn.shadowMap.enabled=!0;gn.shadowMap.type=er;gn.shadowMap.autoUpdate=!1;gn.toneMapping=Ya;gn.toneMappingExposure=1.18;var je=new Gr,xn=new Dn(32,1,1,700),AM=new Rt(9425151),cM=new Rt(11643026),lM=new Rt(14542832),hM=new Rt(858678),Qc=new Rt;je.fog=new Na(9425151,40,110);var kh=new Hr(16777215,9413242,1.5),Yn=new Qr(16773328,2.6);Yn.position.set(-16,14,10);Yn.castShadow=!0;Yn.shadow.mapSize.set(2048,2048);Object.assign(Yn.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:1,far:70});Yn.shadow.bias=-4e-4;Yn.shadow.normalBias=.02;Yn.shadow.camera.updateProjectionMatrix();je.add(kh,Yn,Yn.target);var _f=1e9,Ef=1e9,Yh=Fc%3*22+22/2-66/2,Jh=(Fc/3|0)*22+22/2-66/2,_t={tx:Yh,tz:Jh,d:34,yaw:Pe/4,yawTo:Pe/4,pitch:.74};function kn(){let n=Math.cos(_t.pitch),t=Math.sin(_t.pitch);xn.position.set(_t.tx+_t.d*n*Math.sin(_t.yaw),Math.max(.7,_t.d*t),_t.tz+_t.d*n*Math.cos(_t.yaw));let e=Math.round(_t.tx/5)*5,i=Math.round(_t.tz/5)*5;(e!==_f||i!==Ef)&&(_f=e,Ef=i,Yn.target.position.set(e,0,i),Yn.position.set(e-16,14,i+10),gn.shadowMap.needsUpdate=!0),xn.lookAt(_t.tx,0,_t.tz),je.fog.near=_t.d*1.15,je.fog.far=_t.d*(3.6+(1-t)*9)}function il(){let n=innerWidth,t=innerHeight;gn.setPixelRatio(qh),gn.setSize(n,t,!1),xn.aspect=n/t,xn.updateProjectionMatrix(),Ve=!0}addEventListener("resize",il);var fn={uNight:{value:0},uAmt:{value:0},uSnow:{value:0},uSeason:{value:new Rt(16777215)},uT:{value:0}};function jf(n,t){let e=new tr(n);return e.onBeforeCompile=i=>{Object.assign(i.uniforms,fn),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fx;varying vec3 vFx;varying vec3 vW;uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFx=fx;
#ifdef USE_INSTANCING
transformed.x+=sin(uT*1.7+instanceMatrix[3].x*1.3+instanceMatrix[3].z*.7)*.04*fx.y*position.y;
#endif
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFx;varying vec3 vW;uniform float uNight,uAmt,uSnow,uT;uniform vec3 uSeason;`).replace("#include <color_fragment>",`#include <color_fragment>
`+(t?"diffuseColor.rgb+=.03*sin(vW.x*5.+uT*1.7)*sin(vW.z*4.-uT*1.3)+.02*sin(vW.z*9.+vW.x*3.+uT*2.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.86,.95),uSnow*.35);":"float lum=dot(diffuseColor.rgb,vec3(.4,.9,.3));diffuseColor.rgb=mix(diffuseColor.rgb,uSeason*(.8+lum*.7),vFx.y*uAmt);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.94,1.),vFx.z*uSnow);")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vFx.x*uNight*vec3(1.,.74,.36)*4.2;`)},e}var No=jf({vertexColors:!0}),Kf=new Rt,uM=n=>{let t=atob(n),e=new Uint8Array(t.length*2);for(let i=0;i<t.length;i++){let s=t.charCodeAt(i);e[i*2]=(s>>4)*17,e[i*2+1]=(s&15)*17}return e},fe={},$f={},fr={car:70,busv:16,tramv:8,person:44,rider:24,smoke:110,bird:14,boat:4,blade:256,hill:40},bo={car:1,busv:1,tramv:1,person:1,rider:1,smoke:1,bird:1,boat:1,blade:1},dM={hwy:1,hwyl:1,brtl:1,zebra:1,rotc:1,road:1,ave:1,avemid:1,dash:1,path:1,curb:1,smoke:1,bird:1,lamp:1,car:1,busv:1,tramv:1,person:1,rider:1,boat:1,hill:1,wetland:1},fM=new tr({vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1});function Xh(n,t,e){let i=new Ts(t,n==="smoke"?fM:No,e);return i.count=0,i.frustumCulled=!1,bo[n]&&i.instanceMatrix.setUsage(Ic),i.castShadow=!dM[n],i.receiveShadow=n!=="smoke"&&!bo[n],fe[n]=i,je.add(i),i}var Uh={};function jh(n){if(!Uh[n]){let t=Uh[n]=Hc(Be[n],Bh[n]&&uM(Bh[n]));t.computeBoundingBox(),$f[n]=t.boundingBox.max.y}return Uh[n]}for(let n in fr)Xh(n,jh(n),fr[n]);function pM(n){let t=fe[n],e=Xh(n,t.geometry,t.instanceMatrix.count*2);return e.instanceMatrix.array.set(t.instanceMatrix.array),t.instanceColor&&(e.setColorAt(0,Kf.set(16777215)),e.instanceColor.array.set(t.instanceColor.array)),e.count=t.count,je.remove(t),t.dispose(),e}var pi=new Ts(new Di(.07,.07,.07),new ci,260);pi.count=0;pi.frustumCulled=!1;pi.instanceMatrix.setUsage(Ic);je.add(pi);var Yi=new be,Qe=new k,Ji=new Ai,Xi=new k,tp=new k(0,1,0),mM=new k(0,0,1);function Oe(n,t,e,i,s=0,r=1,a=r,o=r){let A=fe[n]||Xh(n,jh(n),48);if(A.count>=A.instanceMatrix.count){if(bo[n]||n==="hill")return-1;A=pM(n)}return Qe.set(t,e,i),Ji.setFromAxisAngle(tp,s),Xi.set(r,a,o),Yi.compose(Qe,Ji,Xi),A.setMatrixAt(A.count,Yi),A.count++}var re=n=>n-66/2+.5,bf=new Un,lo;function ep(){let n=[],t=[],e=[],i=[],s=(l,u,h,d,g,_)=>{n.push(l,g,u,l,g,d,h,g,d,l,g,u,h,g,d,h,g,u);for(let p=0;p<6;p++)t.push(_.r,_.g,_.b),e.push(0,1,0),i.push(0,0,1)},r=new Rt(9687669),a=new Rt(9095788),o=new Rt(14274458),A=new Rt,c=l=>{let u=Math.max(0,Math.min(65,l));for(let h=0;h<66;h++)if(T.ter[Ae(h,u)]===1)return h;return 0};for(let l=-34;l<66;l++)for(let u=-34;u<100;u++){let h=u>=0&&l>=0&&u<66&&l<66;if(!(!h&&l>=63)){if(h){let d=Ae(u,l);if(T.ter[d]===1)continue;let g=!1;for(let[_,p]of bn){let f=u+_,y=l+p;f>=0&&y>=0&&f<66&&y<66&&T.ter[Ae(f,y)]===1&&(g=!0)}A.copy(u+l&1?r:a),g&&A.lerp(o,.45)}else{let d=c(l);if(u===d||u===d+1)continue;A.set(8438372),u+l&1&&A.multiplyScalar(.97),(u===d-1||u===d+2)&&A.lerp(o,.4)}s(re(u)-.5,re(l)-.5,re(u)+.5,re(l)+.5,0,A)}}for(let[l,u]of[["position",n],["normal",e],["color",t],["fx",i]])bf.setAttribute(l,new hn(new Float32Array(u),3));lo||(lo=new Ye(bf,No),lo.frustumCulled=!1,lo.receiveShadow=!0,je.add(lo))}var oa=jf({color:5093608},!0),Kh=new Ye(new ti(134,134).rotateX(-Pe/2),oa),np=new Ye(new ti(1400,700).rotateX(-Pe/2),oa);np.position.set(0,-.07,66/2-3+350);je.add(np);Kh.position.y=-.07;Kh.receiveShadow=!0;je.add(Kh);var $h=new Ye(new ti(1400,1400).rotateX(-Pe/2),new tr({color:8174944}));$h.position.y=-.09;je.add($h);var So=new $s(480,3),qc=new Float32Array(So.attributes.position.count*3);So.setAttribute("color",new hn(qc,3));var ip=new Ye(So,new ci({vertexColors:!0,side:In,fog:!1,depthWrite:!1}));ip.renderOrder=-1;je.add(ip);var Zc=new Rt;function gM(n){let t=So.attributes.position;Zc.copy(n).multiply(Kf.setRGB(.42,.62,1));for(let e=0;e<t.count;e++){let i=Math.max(0,Math.min(1,t.getY(e)/480*2.2)),s=i*(2-i);qc[e*3]=n.r+(Zc.r-n.r)*s,qc[e*3+1]=n.g+(Zc.g-n.g)*s,qc[e*3+2]=n.b+(Zc.b-n.b)*s}So.attributes.color.needsUpdate=!0}{let n=[],t=5,e=()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296;for(let s=0;s<46;s++){let r=s/46*6.283+e()*.1,a=105+e()*70,o=16+e()*26,A=20+e()*22,c=Math.cos(r)*a*1.25,l=Math.sin(r)*a*1.25;l>20||(n.push(ki(A,o,6,s%3?6262650:7117440,c,o/2-1,l,0,e()*3)),o>26&&n.push(Gt(ki(A*.34,o*.34,6,15331828,c,o*.83-1,l,0,e()*3),.3)))}let i=new Ye(Hc(n),No);i.frustumCulled=!1,je.add(i)}function sp(){fe.hill.count=0;let n=11,t=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,e=[];for(let i=0;i<500&&e.length<170;i++){let s=Math.floor(t()*100)-17,r=Math.floor(t()*100)-17;if(s>=-1&&r>=-1&&s<=66&&r<=66||r>=61)continue;let a=Math.max(0,Math.min(65,r)),o=!1;for(let A=0;A<66;A++)T.ter[Ae(A,a)]===1&&Math.abs(A-s)<3&&(o=!0);o||e.push([s,r,t()])}return e.forEach((i,s)=>{s%5===0&&fe.hill.count<26&&Oe("hill",re(i[0]),-.1,re(i[1]),i[2]*6,2.5+i[2]*3,2+i[2]*3,2.5+i[2]*2.5)}),fe.hill.instanceMatrix.needsUpdate=!0,e}var tu=[],mi=new Ts(new ti(.98,.98).rotateX(-Pe/2),new ci({transparent:!0,opacity:.62,depthWrite:!1}),4356);mi.count=0;mi.frustumCulled=!1;mi.renderOrder=2;je.add(mi);var rp=new ci({color:3526783,transparent:!0,opacity:.55,depthWrite:!1}),Zi=new Ye(new ti(1,1).rotateX(-Pe/2),rp);Zi.position.y=.06;Zi.visible=!1;Zi.renderOrder=3;je.add(Zi);var ps=new Ye(new Ga(.96,1,48).rotateX(-Pe/2),new ci({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}));ps.position.y=.07;ps.visible=!1;ps.renderOrder=3;je.add(ps);var xM=[...Array(9).keys()].map(n=>{let t=new Ye(new ti(22,22).rotateX(-Pe/2),new ci({color:1845800,transparent:!0,opacity:.42,depthWrite:!1}));return t.position.set(n%3*22-66/2+22/2,.045,(n/3|0)*22-66/2+22/2),t.renderOrder=1,t.visible=!1,je.add(t),t}),ap=new Uint8Array(4356),wo=!1,Hh=[],Qh=[],op=new Array(4356).fill(""),Ap=new Float32Array(4356),Sf=[16777215,16773352,15266815,16775388,15662056,16182527,16777215,15921906].map(n=>new Rt(n)),vM=(n,t)=>{let e=Hs[n];if(!e)return 1;let i=(t-e)/560;if(i>=1)return Hs[n]=0,1;wo=!0;let s=1-i;return 1+.3*Math.sin(i*9)*s-s*s*s},hr=n=>(Math.imul(n+7,2654435761)>>>0)/4294967296,eu=n=>($f[op[n]]||.5)*(Ap[n]||1),MM={bus:1,school:1,clinic:1,recycle:1,water:1,fire:1,library:1,museum:1,bike:1,ev:1,tram:1,metro:1,burn:1,gas:1},sa=(n,t)=>n>=0&&t>=0&&n<66&&t<66&&or(T.t[Ae(n,t)]),wf={road:"road",ave:"ave",hwy:"hwy",rotary:"road",cross:"road",brt:"road",path:"path"};function yM(n,t){let e=n==="tree"?"forest":n,i=Mf[e];return i?e+i[t*i.length|0]:e}function cp(n){let t=T.rot&&T.rot[n];if(t!=null)return t&3;let e=St[T.t[n]];if(e&&e.size!==2&&(e.acc||MM[T.t[n]])){let i=n%66,s=n/66|0;for(let r=0;r<4;r++)if(sa(i+bn[r][0],s+bn[r][1]))return r}return 0}function Zh(n){for(let e in fe)!bo[e]&&e!=="hill"&&(fe[e].count=0);let t=pr;Hh.length=0,Qh.length=0,wo=!1;for(let e of tu)Oe(e[2]>.5?"foresta":"forestb",re(e[0]),0,re(e[1]),e[2]*6,.9+e[2]*.5);for(let e=0;e<66;e++)for(let i=0;i<66;i++){let s=Ae(i,e),r=T.t[s],a=re(i),o=re(e);if(!r){T.ter[s]===2&&Oe(hr(s+3)>.45?"foresta":"forestb",a,0,o,(hr(s)*4|0)*Pe/2,.9+hr(s+9)*.25);continue}if(r==="#")continue;let A=vM(s,n);if(wf[r]){let p=T.ter[s]===1,f=p?.03:0;Oe(wf[r],a,f,o,0,1,A,1);let y=bn.map(([D,O])=>sa(i+D,e+O)),I=bn.map(([D,O],q)=>y[q]&&(D?y[0]&&y[2]&&sa(i+D,e+1)&&sa(i+D,e-1):y[1]&&y[3]&&sa(i+1,e+O)&&sa(i-1,e+O))),b=y.map((D,O)=>D&&!I[O]),R=b[0]+b[1]+b[2]+b[3],S=I[0]+I[1]+I[2]+I[3]===4,m=b[0]&&b[2]&&!b[1]&&!b[3],E=b[1]&&b[3]&&!b[0]&&!b[2];!m&&!E&&r==="cross"&&(y[1]&&y[3]&&!(y[0]&&y[2])?E=!0:(y[1]||y[3])&&(E=!(y[0]||y[2])));let B=T.rot&&T.rot[s];B!=null&&r!=="path"&&r!=="rotary"&&(E=!!(B&1),m=!E),ap[s]=E?1:0;let L=E?Pe/2:0;if(p?bn.forEach((D,O)=>{y[O]||Oe("rail",a,.03,o,O*Pe/2)}):r!=="path"&&bn.forEach((D,O)=>{y[O]||Oe("curb",a,0,o,O*Pe/2)}),r!=="path"&&!S&&(I[0]&&!I[1]&&!I[3]&&Oe("cline",a,f,o,0),I[1]&&!I[0]&&!I[2]&&Oe("cline",a,f,o,Pe/2)),r==="road"&&(m||E)?Oe("dash",a,f,o,L):r==="ave"&&(m||E)&&!p?Oe("avemid",a,0,o,L,1,A,1):r==="hwy"&&(m||E)?Oe("hwyl",a,f,o,L):r==="brt"&&(m||E)?Oe("brtl",a,f,o,L):r==="cross"?Oe("zebra",a,f,o,E?0:Pe/2):r==="rotary"?Oe("rotc",a,f,o,0,1,A,1):r!=="path"&&!S&&R&&b.forEach((D,O)=>{D&&(Oe("dashh",a,f,o,O*Pe/2),R>=3&&Oe("stopl",a,f,o,O*Pe/2))}),r!=="path"&&r!=="rotary"&&r!=="cross"&&(i+e*2)%3===0&&!p){let D=[[1,0],[1,2],[3,2],[3,0]].findIndex(([O,q])=>!y[O]||!y[q]);D>=0&&Oe("lamp",a,0,o,D*Pe/2)}continue}let c=St[r];c.size===2&&(a+=.5,o+=.5);let u=cp(s)*Pe/2,h=yM(r,hr(s)),d=yf[r],g=d?d[0]*(1+(hr(s+5)-.5)*d[1]):1;op[s]=h,Ap[s]=g;let _=Oe(h,a,0,o,u,c.cap>=1200?1:A,A*g,c.cap>=1200?1:A);if(c.cap&&_>=0&&fe[h].setColorAt(_,Sf[hr(s+1)*Sf.length|0]),Dh[h]){let p=Math.cos(u),f=Math.sin(u);for(let y of Dh[h])Hh.push([a+y[0]*p+y[2]*f,y[1]*g,o-y[0]*f+y[2]*p,y[3]])}r==="wind"&&Qh.push([a,1.32*A,o+.12,hr(s)*6])}for(let e in fe)if(!bo[e]){let i=fe[e].instanceMatrix;i.clearUpdateRanges(),i.addUpdateRange(0,fe[e].count*16),i.needsUpdate=!0;let s=fe[e].instanceColor;s&&(s.clearUpdateRanges(),s.addUpdateRange(0,fe[e].count*3),s.needsUpdate=!0)}for(let e=0;e<9;e++)xM[e].visible=!T.own[e];lp(),pr=!1,Ve=!0,(t||!wo)&&(gn.shadowMap.needsUpdate=!0)}var If=new Rt;function lp(){if(mi.count=0,!pn||!H)return;let n=(t,e,i,s)=>{Qe.set(re(t%66),.05,re(t/66|0)),Ji.identity(),Xi.set(1,1,1),Yi.compose(Qe,Ji,Xi),mi.setMatrixAt(mi.count,Yi),If.setRGB(e,i,s),mi.setColorAt(mi.count++,If)};for(let t=0;t<4356;t++)if(pn==="air"){let e=Math.min(1,H.P[t]/3);e>.08?n(t,.35+.5*e,.3-.25*e,.45-.3*e):T.ter[t]!==1&&n(t,.3,.85,.45)}else if(pn==="move")if(ni(T.t[t])){let e=Math.min(1,H.cong[t]/1.3);n(t,e<.5?e*2:1,e<.5?.85:.85*(1-e)*2,.1)}else Bc(T.t[t])&&H.red[t]>0&&n(t,.2,.6,1);else if(H.cov[pn])Bc(T.t[t])?n(t,H.cov[pn][t]?.2:1,H.cov[pn][t]?.75:.25,.2):H.cov[pn][t]&&T.ter[t]!==1&&$r(T,t)&&n(t,.25,.55,.95);else if(pn==="happy"&&Bc(T.t[t])){let e=H.hap[t]/100;n(t,e<.6?1:(1-e)*2.5,e<.6?e*1.4:.85,.15)}mi.instanceMatrix.needsUpdate=!0,mi.instanceColor&&(mi.instanceColor.needsUpdate=!0)}var fi=[],Ii=[],ur=[],Vs=[],_M=[16777215,16765503,5086688,16743074,10216804,16752451].map(n=>new Rt(n)),fo=[16735603,16765503,5099745,10216804,16752451,13079274,16777215].map(n=>new Rt(n));function mr(n,t){let e=n%66,i=n/66|0,s=[];for(let[r,a]of bn){let o=e+r,A=i+a;o>=0&&A>=0&&o<66&&A<66&&(t==="road"?ni(T.t[Ae(o,A)]):T.t[Ae(o,A)]===t)&&s.push(Ae(o,A))}return s}function Lo(){let n=[],t=[],e=[];for(let l=0;l<4356;l++){let u=T.t[l];ni(u)?n.push(l):u==="path"?t.push(l):(u==="park"||u==="play"||u==="bigpark"||u==="garden")&&e.push(l)}let i=n.filter(l=>H.load[l]>0),s=n.length?Math.min(fr.car,Math.round(4+H.carTrips/500)):0,r=n.length>3?Math.min(fr.busv,H.busN*2):0;for(let l=fi.length-1;l>=0;l--)(!ni(T.t[fi[l].a])||!ni(T.t[fi[l].b]))&&fi.splice(l,1);let a=l=>fi.reduce((u,h)=>u+(h.bus===l),0),o=l=>{let u=!l&&i.length?i:n,h=u[Math.random()*u.length|0],d=mr(h,"road");d.length&&fi.push({a:h,b:d[Math.random()*d.length|0],t:Math.random(),v:l?1.3:1.6+Math.random()*.8,bus:l,tram:l&&(H.cnt.tram||H.cnt.metro)&&Math.random()<.45,c:Math.random()*6|0})};for(let l=0;l<80&&a(!1)<s;l++)o(!1);for(let l=0;l<40&&a(!0)<r;l++)o(!0);for(;a(!1)>s;)fi.splice(fi.findIndex(l=>!l.bus),1);for(;a(!0)>r;)fi.splice(fi.findIndex(l=>l.bus),1);for(let l=Ii.length-1;l>=0;l--){let u=Ii[l];(u.park?!St[T.t[u.a]]||!St[T.t[u.a]].green:T.t[u.a]!=="path"||T.t[u.b]!=="path")&&Ii.splice(l,1)}let A=H.pop>0?1:0,c=A*Math.min(fr.person,Math.round(t.length*.8+e.length*.6));for(let l=0;l<120&&Ii.length<c;l++)if(t.length&&(Math.random()<.65||!e.length)){let u=t[Math.random()*t.length|0],h=mr(u,"path");if(!h.length){Ii.push({park:1,a:u,ph:Math.random()*6,c:Math.random()*7|0});continue}let d=Math.random()<.4;Ii.push({a:u,b:h[Math.random()*h.length|0],t:Math.random(),v:d?1.2:.45,bike:d,c:Math.random()*7|0,o:(Math.random()-.5)*.4})}else if(e.length)Ii.push({park:1,a:e[Math.random()*e.length|0],ph:Math.random()*6,c:Math.random()*7|0});else break;for(;Ii.length>c;)Ii.pop()}function hp(n,t){fe.car.count=0,fe.busv.count=0,fe.tramv.count=0,fe.person.count=0,fe.rider.count=0;for(let e of fi){let i=Math.min(1,Math.max(.25,1.4-H.cong[e.a]));if(e.t+=n*e.v*(e.bus?1:i),e.t>=1){e.t-=1;let h=mr(e.b,"road").filter(g=>g!==e.a),d=h.length?h[Math.random()*h.length|0]:e.a;e.a=e.b,e.b=d}let s=re(e.a%66),r=re(e.a/66|0),a=re(e.b%66),o=re(e.b/66|0),A=a-s,c=o-r,l=(T.ter[e.a]===1?.03:0)+.025,u=Oe(e.bus?e.tram?"tramv":"busv":"car",s+A*e.t-c*.17,l,r+c*e.t+A*.17,Math.atan2(A,c));!e.bus&&u>=0&&fe.car.setColorAt(u,_M[e.c])}for(let e of Ii){let i,s="person";if(e.park){let r=St[T.t[e.a]]&&St[T.t[e.a]].size===2?.5:0,a=t*.5+e.ph,o=(.22+.1*Math.sin(e.ph*3))*(r?3:1);i=Oe("person",re(e.a%66)+r+Math.cos(a)*o,.03+Math.abs(Math.sin(t*6+e.ph))*.02,re(e.a/66|0)+r+Math.sin(a)*o,-a)}else{if(e.t+=n*e.v,e.t>=1){e.t-=1;let l=mr(e.b,"path").filter(h=>h!==e.a),u=l.length?l[Math.random()*l.length|0]:e.a;e.a=e.b,e.b=u}let r=re(e.a%66),a=re(e.a/66|0),o=re(e.b%66)-r,A=re(e.b/66|0)-a,c=T.ter[e.a]===1?.06:.03;s=e.bike?"rider":"person",i=Oe(s,r+o*e.t-A*e.o,c+(e.bike?0:Math.abs(Math.sin(t*9+e.c))*.015),a+A*e.t+o*e.o,Math.atan2(o,A))}i>=0&&fe[s].setColorAt(i,fo[e.c])}for(let e of["car","busv","tramv","person","rider"])fe[e].instanceMatrix.needsUpdate=!0,fe[e].instanceColor&&(fe[e].instanceColor.needsUpdate=!0)}var EM=new Rt(5593180),Tf=new Rt;function bM(n,t){if(t)for(let e of Hh)Math.random()<n*3*e[3]&&ur.length<fr.smoke&&ur.push({x:e[0],y:e[1],z:e[2],t:0,s:e[3]});fe.smoke.count=0;for(let e=ur.length-1;e>=0;e--){let i=ur[e];if(i.t+=n,i.t>2.6){ur.splice(e,1);continue}let s=Oe("smoke",i.x+i.t*.22,i.y+i.t*.55,i.z+i.t*.08,0,(.7+i.t*.9)*(i.s>1.5?1.5:1));s>=0&&(Tf.copy(EM).multiplyScalar(1+i.t*.5),fe.smoke.setColorAt(s,Tf))}fe.smoke.instanceMatrix.needsUpdate=!0,fe.smoke.instanceColor&&(fe.smoke.instanceColor.needsUpdate=!0)}function la(n,t,e,i,s,r=2,a=6,o=1,A=1){for(let c=0;c<i&&Vs.length<255;c++){let l=Math.random()*6.283,u=Math.acos(Math.random()*2-1),h=r*(.5+Math.random()*.6);Vs.push({x:n,y:t,z:e,vx:Math.sin(u)*Math.cos(l)*h,vy:Math.cos(u)*h*(A?0:1)+(A?h*(.6+Math.random()*.8):0),vz:Math.sin(u)*Math.sin(l)*h,g:a,t:0,l:o*(.7+Math.random()*.5),c:s[Math.random()*s.length|0]})}}function SM(n){pi.count=0;for(let t=Vs.length-1;t>=0;t--){let e=Vs[t];if(e.t+=n,e.t>e.l){Vs.splice(t,1);continue}e.vy-=e.g*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.y<.03&&(e.y=.03,e.vy*=-.3,e.vx*=.6,e.vz*=.6);let i=1-e.t/e.l;Qe.set(e.x,e.y,e.z),Ji.setFromAxisAngle(tp,e.t*9),Xi.set(i+.2,i+.2,i+.2),Yi.compose(Qe,Ji,Xi),pi.setMatrixAt(pi.count,Yi),pi.setColorAt(pi.count++,e.c)}pi.instanceMatrix.needsUpdate=!0,pi.instanceColor&&(pi.instanceColor.needsUpdate=!0)}function up(n){fe.blade.count=0;for(let e of Qh)Qe.set(e[0],e[1],e[2]),Ji.setFromAxisAngle(mM,n*2.2+e[3]),Xi.set(1,1,1),Yi.compose(Qe,Ji,Xi),fe.blade.setMatrixAt(fe.blade.count++,Yi);fe.blade.instanceMatrix.needsUpdate=!0,fe.bird.count=0,fe.boat.count=0;let t=H.eco>=55?Math.min(fr.bird,Math.round((H.eco-45)/4)):0;for(let e=0;e<t;e++){let i=3+e*.7,s=n*(.5+e*.05)+e*2;Oe("bird",_t.tx+Math.cos(s)*i+(e%3-1)*4,2.2+Math.sin(n*3+e)*.15+e*.08,_t.tz+Math.sin(s)*i,-s,1,1+Math.sin(n*9+e)*.6,1)}if(H.riverScore>=70)for(let e=0;e<2;e++){let i=(n*.35+e*9)%64+1,s=i|0,r=0;for(let a=0;a<66;a++)if(T.ter[Ae(a,s)]===1){r=a;break}Oe("boat",re(r)+.5,-.04,i-66/2,0)}fe.bird.instanceMatrix.needsUpdate=fe.boat.instanceMatrix.needsUpdate=!0}var Rf=[[16054527,.85,1],[16054527,.5,.5],[16758741,.5,0],[16752587,.92,0],[16758741,.2,0],[0,0,0],[0,0,0],[0,0,0],[15769648,.4,0],[15234090,.92,0],[11035690,.8,.15],[16054527,.9,1]];var ea=new Rt,Cf=new Rt,Pf=6.5,Nf=0;function ha(n=Pf,t=Nf){Pf=n,Nf=t;let e=Math.max(0,Math.min(10.999,n-.5)),i=e|0,s=e-i,r=Rf[i],a=Rf[i+1];fn.uAmt.value=r[1]+(a[1]-r[1])*s,fn.uSnow.value=r[2]+(a[2]-r[2])*s,r[1]&&a[1]?fn.uSeason.value.copy(ea.set(r[0])).lerp(Cf.set(a[0]),s):fn.uSeason.value.set(r[1]?r[0]:a[1]?a[0]:16777215),fn.uNight.value=t;let o=1-H.sc.air/100;Qc.copy(AM).lerp(cM,o*.9).lerp(lM,fn.uSnow.value*.5).lerp(hM,t*.93),gn.setClearColor(Qc),je.fog.color.copy(Qc),gM(Qc),$h.material.color.set(8174944).lerp(ea.set(15134194),fn.uSnow.value*.85),kh.intensity=(1.2-o*.25)*(1-t*.5),Yn.intensity=(3.1-o*1)*(1-t*.88),kh.color.set(16777215).lerp(ea.set(8363263),t),Yn.color.set(16773328).lerp(ea.set(16751194),Math.min(1,t*2)*(1-t));{let A=1-H.riverScore/100;A<.5?oa.color.set(4174570).lerp(ea.set(7315324),A*2):oa.color.set(7315324).lerp(ea.set(8356936),(A-.5)*2),oa.color.lerp(Cf.set(1454174),t*.8)}document.body.classList.toggle("snow",fn.uSnow.value>.6&&(xe==="run"||xe==="ending"))}var wM={power:'<path d="M13 2 5 14h5l-1 8 8-12h-5z"/>',traffic:'<path d="M5 11l2-5h10l2 5v6h-2v2h-3v-2h-4v2H7v-2H5z"/>',trash:'<path d="M6 8h12l-1 13H7zM4 4h16v2.5H4zM9 2h6v2H9z"/>',air:'<path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A4.5 4.5 0 0 1 17 18z"/>',job:'<path d="M3 8h18v12H3zM9 4h6v4h-2V6h-2v2H9z"/>',shop:'<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2h-2V6a1 1 0 0 0-2 0v2z"/>',green:'<circle cx="12" cy="9" r="7"/><rect x="10.5" y="14" width="3" height="8"/>',road:'<path d="M3 9h18v5H3zM6 14h2.5v7H6zM15.5 14H18v7h-2.5z"/>',flood:'<path d="M2 13c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5-1v9H2z"/>',heart:'<path d="M12 21C5 15 3 11.5 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5c0 3-2 6.5-9 12.5z"/>',smile:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="9" cy="10" r="1.4"/><circle cx="15" cy="10" r="1.4"/><path d="M8 14.5a4.5 4.5 0 0 0 8 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',good:'<path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',medal:'<circle cx="12" cy="14" r="6.5"/><path d="M8 2h3l1 5-3 1zM16 2h-3l-1 5 3 1z"/>',safety:'<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/>',culture:'<path d="M9 4h11v11a3 3 0 1 1-2-2.8V7h-7v10a3 3 0 1 1-2-2.8z"/>',fire:'<path d="M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',school:'<path d="M3 5h7a2 2 0 0 1 2 2 2 2 0 0 1 2-2h7v14h-7a2 2 0 0 0-2 2 2 2 0 0 0-2-2H3z"/>',health:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',up:'<path d="M12 3l8 9h-5v9H9v-9H4z"/>',hand:'<path d="M5 3l14 8-6 2 4 7-3 1.5-4-7-5 4z"/>',doze:'<path d="M3 15h10v4H3zM13 17h3l4-7h2v9h-9zM5 9h6v6H5zM4 20h9v2H4z"/>'},Wi=(n,t="")=>`<svg viewBox="0 0 24 24" class="pic ${t}" fill="currentColor" aria-hidden="true">${wM[n]}</svg>`,nu=[...Array(14)].map(()=>{let n=document.createElement("div");return n.className="bub",W("#fx").appendChild(n),{d:n,t:9}});function IM(){let n=H.homes.filter(s=>T.res[s]>0);if(!n.length)return;let t=n[Math.random()*n.length|0],e=H.fail[t]||[],i=nu.find(s=>s.t>1.9);i&&(i.i=t,i.t=0,i.h=eu(t)+.2,i.d.innerHTML=Wi(e.length?e[Math.random()*e.length|0]:Math.random()<.5?"heart":"smile"),i.d.className="bub"+(e.length?" bad":""))}function TM(n,t){let e=nu.find(i=>i.t>1.9);e&&(e.i=n,e.t=0,e.h=eu(n)+.25,e.d.textContent=(t>0?"+":"\u2212")+we(Math.abs(t)),e.d.className="bub num"+(t<0?" bad":""))}function RM(n,t){for(let e of nu){if(t||(e.t=9),e.t>1.9){e.d.style.opacity!=="0"&&(e.d.style.opacity="0");continue}e.t+=n,Qe.set(re(e.i%66),e.h+e.t*.35,re(e.i/66|0)).project(xn);let i=Qe.z>1?0:Math.min(1,e.t*6)*(e.t>1.5?(1.9-e.t)/.4:1);e.d.style.opacity=i,e.d.style.transform=`translate(${(Qe.x+1)/2*innerWidth}px,${(1-Qe.y)/2*innerHeight}px) translate(-50%,-100%) scale(${.6+.4*Math.min(1,e.t*6)})`}}var fs;function Ue(n,t=.08,e="sine",i=.06,s=0){if(!dr)try{fs=fs||new(window.AudioContext||window.webkitAudioContext);let r=fs.createOscillator(),a=fs.createGain();r.type=e,r.frequency.value=n,a.gain.setValueAtTime(i,fs.currentTime+s),a.gain.exponentialRampToValueAtTime(1e-4,fs.currentTime+s+t),r.connect(a).connect(fs.destination),r.start(fs.currentTime+s),r.stop(fs.currentTime+s+t+.02)}catch{}}var Xc=()=>[523,659,784,1047].forEach((n,t)=>Ue(n,.18,"triangle",.07,t*.11)),Fh=0,na=0;function CM(n){if(Fh-=n,Fh>0||dr||!xo)return;Fh=.3;let t=H.eco>=45,e=t?[0,2,4,7,9]:[0,3,5,7,10],i=t?261.6:220,r=e[([0,2,4,2,3,1,4,2][na%8]+(na>>3)%3)%5];Ue(i*2**(r/12)*(na%16<8?1:2),.4,"triangle",.028),na%8===0&&Ue(i/2*2**(e[(na>>3)%3]/12),1.4,"sine",.05),H.eco>=55&&Math.random()<.12&&(Ue(2400+Math.random()*800,.05,"sine",.015),Ue(3e3+Math.random()*600,.05,"sine",.015,.07)),na++}var po={air:"\uACF5\uAE30",energy:"\uC5D0\uB108\uC9C0",move:"\uAD50\uD1B5",waste:"\uC4F0\uB808\uAE30",nature:"\uC790\uC5F0"};var dp=n=>n>=80?"\uC0DD\uD0DC\uB3C4\uC2DC":n>=65?"\uD478\uB978 \uB3C4\uC2DC":n>=50?"\uC228 \uC26C\uB294 \uB3C4\uC2DC":n>=30?"\uB2EC\uB77C\uC9C0\uB294 \uB3C4\uC2DC":"\uD68C\uC0C9 \uB3C4\uC2DC",jc=n=>n>=70?"var(--green)":n>=40?"var(--amber)":"var(--rust)",we=n=>Math.round(n).toLocaleString("ko-KR"),PM=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),Io=()=>xe==="run"||xe==="ending",fp=()=>(T.name||"\uC6B0\uB9AC")+"\uC2DC",Do=()=>!0,To=()=>xe==="design"||Do()&&xe==="run";function ms(){if(!T)return;W("#city").textContent=fp(),W("#year").textContent=`${wi[T.lvl||0][1]} \xB7 ${T.year}\uB144\uCC28 ${Math.min(12,T.month+1)}\uC6D4`,_p(),W("#repbtn small").textContent=`\uC2DC\uBBFC\uC758 \uC18C\uB9AC \xB7 ${T.hist.length?"\uC791\uB144\uACFC \uBE44\uAD50":"\uCC98\uC74C\uACFC \uBE44\uAD50"}`,W("#attract").textContent=H.attract,W("#flow").textContent=H.attract>=46?"\uC774\uC0AC \uC624\uB294 \uB3C4\uC2DC":H.attract<40?"\uB5A0\uB098\uB294 \uB3C4\uC2DC":"\uBA38\uBB34\uB294 \uB3C4\uC2DC",W("#stat .att").classList.toggle("low",H.attract<46),W("#why").textContent=`\uC0B4\uAE30 \uC88B\uC74C ${H.live} \xB7 \uC0DD\uD0DC ${H.eco} \xB7 \uC77C\uC790\uB9AC ${H.jobScore} \xB7 \uBCFC\uAC70\uB9AC ${H.fame}`,W("#pop").textContent=we(H.pop),W("#money").textContent=we(T.money),W("#eco").textContent=H.eco,W("#grade").textContent=dp(H.eco);for(let e in po){let i=W("#s-"+e),s=i.querySelector("i");s.style.width=H.sc[e]+"%",s.style.background=jc(H.sc[e]),i.querySelector("b").textContent=H.sc[e]}let n=oo(T.mi);W("#mis").innerHTML=`<small>${T.mi<Ih?`\uB3C4\uC804 ${T.mi+1} / ${Ih}`:"\uB05D\uC5C6\uB294 \uBAA9\uD45C"}</small><b>${n.t}</b><span>${n.d} \xB7 \uC0C1\uAE08 ${we(n.r)}\uC5B5</span>`;for(let e of["res","com","ind"])W("#d-"+e).style.height=Math.round(8+H.dem[e]*92)+"%";let t=wi[(T.lvl||0)+1];W("#lvl").textContent=(t?`'${t[1]}'\uAE4C\uC9C0 ${Bs(Math.max(0,t[0]-(T.peak||0)))} \uBA85 \xB7 `:"")+`\uBE48\uC9D1 ${Bs(Math.max(0,H.room-H.pop))} \uBA85 \uC790\uB9AC`,W("#pw").textContent=`\uC804\uAE30 ${Math.round(H.demand)} \uC500 \xB7 ${Math.round(H.supply)} \uB9CC\uB4E6`,W("#pw").className=H.supply<H.demand?"bad":"",W("#tr").textContent=`\uC4F0\uB808\uAE30 ${Math.round(H.trash)}\uD1A4 \xB7 \uC7AC\uD65C\uC6A9 ${Math.round(H.recycled+H.bioed)}\uD1A4`,W("#tr").className=H.left>0?"bad":"",W("#statbtn").innerHTML=`\uB3C4\uC2DC \uAE30\uB85D<small>\uD0C4\uC18C ${we(H.st.co2)}</small>`,document.body.dataset.phase=Io()?"run":xe,document.body.dataset.free=Do()?1:0,document.querySelectorAll("#steps b").forEach((e,i)=>e.classList.toggle("on",i===(Io()?1:xe==="feedback"?2:0))),document.querySelectorAll("#tools button").forEach(e=>{let i=e.dataset.t;e.classList.toggle("sel",i===mn),St[i]&&(e.classList.toggle("poor",T.money<St[i].c),e.classList.toggle("lock",!!Ao(T,i)))}),document.querySelectorAll("#tabs button").forEach((e,i)=>{e.classList.toggle("on",i===$c),e.classList.toggle("new",Kr[i][1].some(s=>ra[s]))}),document.querySelectorAll("#tools .grp").forEach((e,i)=>e.hidden=i!==$c),UM(),FM()}var Lf=0;function ee(n,t="",e){let i=W("#toast");i.textContent=n,i.className="show "+t,clearTimeout(Lf),Lf=setTimeout(()=>i.className="",e||Math.max(3200,n.length*110))}var Kc=(n,t,e)=>{let i=n.charCodeAt(n.length-1);return n+(i>=44032&&i<=55203&&(i-44032)%28?t:e)};function sl(){H=cr(T),ha(),pr=!0,Ve=!0,ms()}var ua=!1,Wh=()=>ua||Q&&Q.host?Jc+"-room":Jc;function ji(){if(!(Ki()||!T||xe==="menu"))try{Q&&Q.host&&(T.code=Q.code),localStorage.setItem(Wh(),JSON.stringify(T))}catch{}}addEventListener("beforeunload",ji);addEventListener("pagehide",ji);function Ro(n){try{let t=JSON.parse(localStorage.getItem(n?Jc+"-room":Jc));if(t&&t.v===4&&t.t.length===4356)return t}catch{}return null}function iu(){try{gn.render(je,xn);let n=document.createElement("canvas"),t=ri.width,e=ri.height,i=Math.min(t,e*1.6),s=i/1.6;return n.width=400,n.height=250,n.getContext("2d").drawImage(ri,(t-i)/2,(e-s)/2,i,s,0,0,400,250),n.toDataURL("image/jpeg",.72)}catch{return""}}var $c=1,Df=0,ra={};function NM(){let n={},t=new Gr,e=new Dn(22,1,.1,50),i=new Qr(16773328,1.9);i.position.set(-3,5,4),t.add(new Hr(16777215,9081980,.75),i);let s=(c,l,u,h)=>c.map(d=>{let g=Float32Array.from(d.p);for(let _=0;_<g.length;_+=3)g[_]+=l,g[_+1]+=u,g[_+2]+=h;return{p:g,n:d.n,c:d.c,f:d.f}}),r={hwy:Be.hwy.concat(s(Be.hwyl,0,0,0),s(Be.car,.22,.025,.1)),rotary:Be.road.concat(s(Be.rotc,0,0,0)),cross:Be.road.concat(s(Be.zebra,0,0,0),s(Be.person,.1,.03,.1)),brt:Be.road.concat(s(Be.brtl,0,0,0),s(Be.busv,0,.025,0)),wind:Be.wind.concat(s(Be.blade,0,1.32,.12)),road:Be.road.concat(s(Be.dash,0,0,0),s(Be.curb,0,0,0),s(Be.car,.17,.025,.1)),ave:Be.ave.concat(s(Be.avemid,0,0,0),s(Be.car,.22,.025,.1),s(Be.busv,-.22,.025,-.1)),path:Be.path.concat(s(Be.rider,.1,.03,.1),s(Be.person,-.15,.03,-.2))},a={house:"housea",villa:"villaa",slab:"slaba",apt:"apta",fapt:"fapta",tower:"towera",shop:"shopa",office:"officea",otower:"otowera",factory:"factorya",park:"parka",tree:"foresta"},o={wind:[.75,5.2],coal:[.5,4.1],house:[.3,3.5],hanok:[.24,3.5],villa:[.36,3.8],passive:[.16,3.6],road:[.05,3.5],hwy:[.05,3.5],rotary:[.1,3.5],cross:[.05,3.5],brt:[.05,3.5],ave:[.08,3.5],path:[.08,3.5],solar:[.12,3.5],park:[.2,3.6],dump:[.12,3.5],school:[.25,3.7],water:[.12,3.6],office:[.42,4.2],hotel:[.66,5.4],burn:[.6,5.2],fire:[.4,4.2],gas:[.34,3.9],wetland:[.1,3.6],farm:[.14,3.6],tree:[.3,3.6],slab:[.58,5.2],apt:[.9,6.6],fapt:[1,7.2],tower:[1.6,10.5],mixed:[1.7,11],otower:[1.9,12],obs:[2.1,13.5],sky:[3.3,21],ecot:[1.6,12.5],solarf:[.1,6.6],bigpark:[.2,6.8],garden:[.4,7],hall:[.55,7.4],hospital:[.6,7.6],univ:[.5,7.4],stadium:[.4,7.2],opera:[.4,7.2],mall:[.3,7.2],h2:[.3,7],rcenter:[.2,7]};gn.setPixelRatio(1),gn.setSize(120,120,!1),gn.setClearColor(13616816);let A=[fn.uAmt.value,fn.uSnow.value,fn.uNight.value];fn.uAmt.value=fn.uSnow.value=fn.uNight.value=0;for(let c in St){let l=r[c]?Hc(r[c]):jh(a[c]||c),u=new Ye(l,No),[h,d]=o[c]||[.28,3.6];t.add(u),e.position.set(d*.58,h+d*.5,d*.64),e.lookAt(0,h,0),gn.render(t,e),n[c]=ri.toDataURL("image/png"),t.remove(u)}return[fn.uAmt.value,fn.uSnow.value,fn.uNight.value]=A,n}function LM(){let n=NM();W("#tabs").innerHTML=Kr.map(([t],e)=>`<button data-g="${e}">${t}</button>`).join(""),W("#tools").innerHTML=`<button data-t="hand" class="util">${Wi("hand")}<span>\uC0B4\uD3B4\uBCF4\uAE30</span></button><button data-t="doze" class="util">${Wi("doze")}<span>\uCE58\uC6B0\uAE30</span></button><button data-t="undo" class="util"><b class="uz">\u21B6</b><span>\uB418\uB3CC\uB9AC\uAE30</span></button>`+Kr.map(([t,e])=>`<div class="grp">${e.map(i=>`<button data-t="${i}"${St[i].eco?' class="eco"':""}><img src="${n[i]}" alt="" draggable="false"><span>${St[i].n}</span><small>${we(St[i].c)}\uC5B5</small></button>`).join("")}</div>`).join("")}function rl(n){mn=n,W("#tip").innerHTML=n==="hand"?"<b>\uC0B4\uD3B4\uBCF4\uAE30</b> \uAC74\uBB3C\uC744 \uB204\uB974\uBA74 \uC2DC\uBBFC\uC758 \uB9C8\uC74C\uC774 \uBCF4\uC5EC\uC694. \uB04C\uBA74 \uC9C0\uB3C4\uAC00 \uC6C0\uC9C1\uC5EC\uC694.":n==="doze"?"<b>\uCE58\uC6B0\uAE30</b> \uAC74\uBB3C\uACFC \uAE38\uC740 \uADF8\uB0E5 \uCE58\uC6B0\uACE0, \uC232\uC744 \uBCA0\uB294 \uB370\uB294 10\uC5B5\uC774 \uB4E4\uC5B4\uC694. \uBC29\uAE08 \uC798\uBABB \uC9C0\uC5C8\uC73C\uBA74 \uB418\uB3CC\uB9AC\uAE30\uB97C \uB20C\uB7EC \uB3C8\uC744 \uB3CC\uB824\uBC1B\uC544\uC694.":`<b>${St[n].n}</b> <u>\uC9D3\uB294 \uAC12 ${we(St[n].c)}\uC5B5 \xB7 \uD55C \uD574 \uC720\uC9C0\uBE44 ${St[n].up}\uC5B5${St[n].acc?" \xB7 \uAE38 \uC606\uC5D0 \uC9C0\uC5B4\uC694":""}</u> ${St[n].d}`+(Ao(T,n)?` <i>${Ao(T,n)}</i>`:""),St[n]&&(ra[n]=0),Zi.visible=ps.visible=!1,W("#info").hidden=!0,ms(),Ve=!0}W("#tools").addEventListener("click",n=>{let t=n.target.closest("button");if(t&&To()){if(t.dataset.t==="undo")return xp();rl(t.dataset.t),Ue(660,.04)}});W("#tools").addEventListener("wheel",n=>{n.deltaX||(W("#tools").scrollLeft+=n.deltaY,n.preventDefault())},{passive:!1});W("#tabs").addEventListener("click",n=>{let t=n.target.closest("button");t&&($c=+t.dataset.g,ms(),Ue(600,.03))});var DM=[["pop","\uC778\uAD6C","\uBA85"],["attract","\uB9E4\uB825","\uC810"],["happy","\uC0B4\uAE30 \uC88B\uC74C","\uC810"],["tall","\uACE0\uCE35 \uC544\uD30C\uD2B8","\uB3D9"],["eco","\uC0DD\uD0DC \uC810\uC218","\uC810"],["net","\uD55C \uD574\uC5D0 \uB0A8\uB294 \uB3C8","\uC5B5"],["job","\uC77C\uC790\uB9AC","%"],["school","\uD559\uAD50\uAC00 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["health","\uBCD1\uC6D0\uC774 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["safety","\uC18C\uBC29\uC11C\uAC00 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["culture","\uBB38\uD654 \uC2DC\uC124\uC774 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["green","\uACF5\uC6D0\uC774 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["clean","\uAE68\uB057\uD55C \uC804\uAE30","%"],["recycle","\uC7AC\uD65C\uC6A9","%"],["transit","\uBC84\uC2A4\xB7\uC790\uC804\uAC70 \uC774\uC6A9","%"],["jam","\uAE38 \uB9C9\uD798","%",1],["river","\uAC15\uBB3C \uAE68\uB057\uD568","\uC810"],["co2","\uD0C4\uC18C \uBC30\uCD9C","",1],["tour","\uAD00\uAD11\uAC1D","\uBA85"]];function BM(){let n=T.hist.filter(t=>t.st);W("#statbody").innerHTML=DM.map(([t,e,i,s])=>{let r=H.st[t],a=n.map(d=>d.st[t]).concat([r]),o=Math.min(...a,0),A=Math.max(...a,t==="co2"||t==="net"||t==="pop"||t==="tour"?1:100),c=n.length?n[n.length-1].st[t]:r,l=r-c,u=s?l<0:l>0,h=a.map((d,g)=>`${a.length>1?4+g/(a.length-1)*112:60},${34-(d-o)/(A-o||1)*28}`).join(" ");return`<div class="st"><small>${e}</small><b>${we(r)}<i>${i}</i></b><u class="${l?u?"up":"dn":""}">${l?(l>0?"+":"\u2212")+we(Math.abs(l)):"\u2013"}</u><svg viewBox="0 0 120 38">${o<0?`<line x1="0" x2="120" y1="${34-(0-o)/(A-o)*28}" y2="${34-(0-o)/(A-o)*28}" stroke="rgba(28,42,40,.3)" stroke-dasharray="2 2"/>`:""}<polyline points="${h}" fill="none" stroke="${s?"#b4472e":"#1f6f50"}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></div>`}).join("")}W("#statbtn").onclick=()=>{BM(),W("#stats").hidden=!1};W("#stats").addEventListener("click",n=>{(n.target.id==="stats"||n.target.classList.contains("x"))&&(W("#stats").hidden=!0)});function UM(){let n=Object.keys(ii).filter(t=>T.pol[t]).length;W("#polbtn").innerHTML=`\uC870\uB840<small>${n?n+"\uAC1C \uC2DC\uD589 \uC911":"\uB3C4\uC2DC\uC758 \uC57D\uC18D"}</small>`,!W("#pol").hidden&&(W("#pol").innerHTML='<h3>\uC870\uB840<button class="x">\uB2EB\uAE30</button></h3><p class="lead">\uB3C4\uC2DC \uBAA8\uB450\uAC00 \uC9C0\uD0A4\uB294 \uC57D\uC18D\uC774\uC5D0\uC694. \uD574\uB9C8\uB2E4 \uB3C8\uC774 \uB4E4\uACE0, \uC778\uAD6C\uAC00 \uB298\uC218\uB85D \uB354 \uB9CE\uC774 \uB4E4\uC5B4\uC694.</p>'+Object.keys(ii).map(t=>{let e=ii[t],i=!T.sand&&(T.lvl||0)<e.lv,s=Math.round(e.c*H.polK);return`<button data-p="${t}" class="${T.pol[t]?"on":""}${i?" lk":""}"><i></i><div><b>${e.n}</b><span>${i?`'${wi[e.lv][1]}'\uAC00 \uB418\uBA74 \uC815\uD560 \uC218 \uC788\uC5B4\uC694`:e.d}</span></div><em>\uD55C \uD574 ${s}\uC5B5</em></button>`}).join(""))}W("#polbtn").onclick=()=>{W("#pol").hidden=!W("#pol").hidden,ms()};W("#pol").addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;if(t.classList.contains("x")){W("#pol").hidden=!0;return}if(Ki())return ee("\uC870\uB840\uB294 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uC815\uD574\uC694","warn");let e=t.dataset.p;if(!T.sand&&(T.lvl||0)<ii[e].lv)return ee(`'${wi[ii[e].lv][1]}'\uAC00 \uB418\uBA74 \uC815\uD560 \uC218 \uC788\uC5B4\uC694`,"warn");T.pol[e]=T.pol[e]?0:1,Ue(T.pol[e]?700:300,.08,"triangle"),ee(T.pol[e]?`'${ii[e].n}' \uC870\uB840\uB97C \uC2DC\uC791\uD588\uC5B4\uC694`:`'${ii[e].n}' \uC870\uB840\uB97C \uBA48\uCDC4\uC5B4\uC694`),sl(),Lo(),ji(),$i([])});var pp=[...Array(9).keys()].map(n=>{let t=document.createElement("button");return t.className="land pn",t.hidden=!0,t.onclick=()=>OM(n),W("#lands").appendChild(t),t});function FM(){for(let n=0;n<9;n++){let t=Th(T,n),e=pp[n];e.hidden=t<0||xe==="feedback"||xe==="menu",t>=0&&(e.innerHTML=`<b>${Uc[n]}</b><span>\uB545 \uC0AC\uAE30 \xB7 ${we(t)}\uC5B5</span>`,e.classList.toggle("poor",T.money<t))}}function zM(){for(let n=0;n<9;n++){let t=pp[n];if(t.hidden)continue;Qe.set(n%3*22-66/2+22/2,0,(n/3|0)*22-66/2+22/2).project(xn),t.style.transform=`translate(${(Qe.x+1)/2*innerWidth}px,${(1-Qe.y)/2*innerHeight}px) translate(-50%,-50%)`;let e=(Qe.x+1)/2*innerWidth,i=(1-Qe.y)/2*innerHeight;t.style.visibility=Qe.z>1||tn||i<96||i>innerHeight-170||e<300||e>innerWidth-150?"hidden":"visible"}}function OM(n){if(Ki())return ee("\uB545\uC740 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uC0AC\uC694","warn");let t=Th(T,n);if(!(t<0)){if(T.money<t)return Ue(160,.12,"square",.04),ee(`\uB3C8\uC774 \uBAA8\uC790\uB77C\uC694. ${Kc(Uc[n],"\uC740","\uB294")} ${we(t)}\uC5B5\uC774 \uD544\uC694\uD574\uC694`,"warn");T.money-=t,T.own[n]=1,Xc(),ee(`${Kc(Uc[n],"\uC744","\uB97C")} \uC0C0\uC5B4\uC694. \uB3C4\uC2DC\uAC00 \uB113\uC5B4\uC84C\uC5B4\uC694`),_t.tx=n%3*22-66/2+22/2,_t.tz=(n/3|0)*22-66/2+22/2,_t.d=Math.min(54,_t.d*1.25),kn(),sl(),ji(),$i([])}}var Bf=new qa,VM=new Kn(new k(0,1,0),0),Uf=new le,Ff=new k;function su(n){return Uf.set(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1),Bf.setFromCamera(Uf,xn),Bf.ray.intersectPlane(VM,Ff)?Ff:null}function ru(n){let t=su(n);if(!t)return null;let e=Math.floor(t.x+66/2),i=Math.floor(t.z+66/2);return e<0||i<0||e>=66||i>=66?null:[e,i]}var zf=0,Of=-1e9,mp=n=>n.some(t=>bn.some(([e,i])=>{let s=t%66+e,r=(t/66|0)+i;if(s<0||r<0||s>=66||r>=66)return!1;let a=T.t[Ae(s,r)];return or(a)&&a!=="hwy"})),Vf=n=>{let t=St[T.t[n]];return!!(H.river[n]||t&&t.size===2&&(H.river[n+1]||H.river[n+66]||H.river[n+66+1]))},Gf=[14207395,13219466,16777215].map(n=>new Rt(n)),GM=[5814362,9425003,16765503,16743074].map(n=>new Rt(n)),kM=[7259890,16777215].map(n=>new Rt(n));function au(n,t,e){let i=Oc(T,mn,n,t);if(i){!e&&performance.now()-zf>600&&(ee(i,"warn"),Ue(160,.12,"square",.04),zf=performance.now());return}if(Q&&!Q.host)return ny(mn,n,t);gp(mn,n,t,Q?Q.name:"")}function gp(n,t,e,i){let s=Ae(t,e),r=!i||!Q||i===Q.name,a=HM(n,t,e,i),o;if(n==="doze"){let A=lr(T,s);o=gf(T,t,e,!!Os[A]);for(let c of o)Os[c]=0,delete T.by[c];r&&Ue(220,.07,"sawtooth",.04),la(re(A%66),.2,re(A/66|0),8,Gf,1.4,5,.6)}else{let A=St[n].size===2?.5:0;o=mf(T,n,t,e),Os[s]=n==="tree"?0:1,r&&(Hs[s]=performance.now()),i&&(T.by[s]=i),r&&Ue((A?380:520)+Math.random()*120,A?.12:.06,"triangle"),la(re(t)+A,.1,re(e)+A,A?26:St[n].drag?3:9,St[n].g==="\uC790\uC5F0"||n==="wetland"?GM:Gf,A?2.4:1.5,5,A?.9:.6)}if(Q&&Q.who)for(let A of a.c)delete Q.who[A[0]];if(n!=="doze"&&St[n].acc&&!mp(a.c.map(A=>A[0]))){let A=`${Kc(St[n].n,"\uC740","\uB294")} \uAE38\uC5D0 \uB2FF\uC544\uC57C \uC77C\uC744 \uD574\uC694. \uBC14\uB85C \uC606\uC5D0 \uAE38\uC744 \uB193\uC544 \uC8FC\uC138\uC694.`;r?ee(A,"warn",6e3):Q&&Q.host&&Q.R.child("deny/"+(Q.lastU||"x")).set({m:A,t:Date.now()})}a.spent=a.m-T.money,a.post=a.c.map(A=>T.t[A[0]]),qi=!0,W("#money").textContent=we(T.money),$i(o)}var Gs=[];function HM(n,t,e,i){let s=Ae(t,e),r;if(n==="doze"){let o=lr(T,s);r=St[T.t[o]]&&St[T.t[o]].size===2?[o,o+1,o+66,o+66+1]:[o]}else r=St[n].size===2?[s,s+1,s+66,s+66+1]:[s];let a={tl:n,who:i,at:T.year*12+T.month,m:T.money,c:r.map(o=>[o,T.t[o],T.lv[o],T.res[o],T.ter[o],T.by[o]||"",T.rot?T.rot[o]:void 0])};if(T.rot)for(let o of r)delete T.rot[o];return Gs.push(a),Gs.length>40&&Gs.shift(),a}function xp(){if(Ki())return ee("\uB418\uB3CC\uB9AC\uAE30\uB294 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uD560 \uC218 \uC788\uC5B4\uC694","warn");let n=Gs.pop();if(!n)return ee("\uB418\uB3CC\uB9B4 \uAC83\uC774 \uC5C6\uC5B4\uC694. \uB418\uB3CC\uB9AC\uAE30\uB294 \uC774\uBC88 \uB2EC\uC5D0 \uD55C \uAC83\uB9CC \uB3FC\uC694.","warn");if(T.year*12+T.month!==n.at)return Gs.length=0,ee("\uB2EC\uC774 \uBC14\uB00C\uC5B4\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB418\uB3CC\uB9AC\uAE30\uB294 \uBC29\uAE08 \uD55C \uAC83\uB9CC \uB3FC\uC694.","warn");if(n.c.some((t,e)=>T.t[t[0]]!==n.post[e]))return ee("\uADF8 \uC790\uB9AC\uAC00 \uC774\uBBF8 \uBC14\uB00C\uC5B4\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694","warn");if(n.spent<0&&T.money+n.spent<0)return Gs.push(n),ee("\uB3CC\uB824\uBC1B\uC740 \uB3C8\uC744 \uC774\uBBF8 \uC368\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694","warn");for(let[t,e,i,s,r,a,o]of n.c)T.t[t]=e,T.lv[t]=i,T.res[t]=s,T.ter[t]=r,a?T.by[t]=a:delete T.by[t],o!=null?(T.rot=T.rot||{})[t]=o:T.rot&&delete T.rot[t],Os[t]=0;T.money+=n.spent,qi=!0,Ue(420,.08,"triangle"),$i(n.c.map(t=>t[0])),ee(`\uB418\uB3CC\uB838\uC5B4\uC694 \xB7 ${n.who?n.who+" \xB7 ":""}${n.tl==="doze"?"\uCE58\uC6B0\uAE30":St[n.tl].n}`)}var qi=!1,kf=0;function ou(n){if(!n||mn==="hand"||!To()){Zi.visible&&(Zi.visible=ps.visible=!1,Ve=!0);return}let t=St[mn]&&St[mn].size===2?.5:0;Zi.scale.set(t?2:1,1,t?2:1),Zi.position.set(re(n[0])+t,.06,re(n[1])+t),Zi.visible=!0;{let i=Ae(n[0],n[1]),s=St[mn];rp.color.set(Oc(T,mn,n[0],n[1])?14239787:s&&s.acc&&!mp(s.size===2?[i,i+1,i+66,i+66+1]:[i])?15245850:3129201)}let e=St[mn]&&St[mn].r;ps.visible=!!e,e&&(ps.position.set(re(n[0])+t,.07,re(n[1])+t),ps.scale.set(e+.5,1,e+.5)),Ve=!0}var QM={school:"\uD559\uAD50\uAC00 \uBA40\uC5B4\uC694",health:"\uBCF4\uAC74\uC18C\xB7\uBCD1\uC6D0\uC774 \uBA40\uC5B4\uC694",safety:"\uC18C\uBC29\uC11C\uAC00 \uBA40\uC5B4\uC694",culture:"\uB3C4\uC11C\uAD00\xB7\uBC15\uBB3C\uAD00 \uAC19\uC740 \uBB38\uD654 \uC2DC\uC124\uC774 \uBA40\uC5B4\uC694",road:"\uAE38\uACFC \uB2FF\uC544 \uC788\uC9C0 \uC54A\uC544\uC694",power:"\uC804\uAE30\uAC00 \uBAA8\uC790\uB77C\uC694",job:"\uC77C\uC790\uB9AC\uAC00 \uBD80\uC871\uD574\uC694",shop:"\uAC00\uAE4C\uC774\uC5D0 \uAC00\uAC8C\uAC00 \uC5C6\uC5B4\uC694",air:"\uACF5\uAE30\uAC00 \uB098\uBE60\uC694",green:"\uAC00\uAE4C\uC774\uC5D0 \uACF5\uC6D0\uC774\uB098 \uC232\uC774 \uC5C6\uC5B4\uC694",trash:"\uC4F0\uB808\uAE30\uAC00 \uC313\uC5EC\uC694",traffic:"\uAE38\uC774 \uB9C9\uD600\uC694"};function Au(n){let t=W("#info");if(!n){t.hidden=!0;return}let e=lr(T,Ae(n[0],n[1])),i=T.t[e],s=St[i],r="",a=(A,c)=>`<p class="no">${Wi(A)}${c}</p>`,o=(A,c)=>`<p class="ok">${Wi(A)}${c}</p>`;if(!i)r=T.ter[e]===1?`<b>\uAC15</b><p>${H.riverScore>=70?"\uBB3C\uC774 \uB9D1\uC544 \uBC30\uAC00 \uB2E4\uB140\uC694.":"\uAC15 2\uCE78 \uC548\uC758 \uACF5\uC7A5\xB7\uBC1C\uC804\uC18C\xB7\uB9E4\uB9BD\uC9C0\uAC00 \uBB3C\uC744 \uB354\uB7FD\uD600\uC694."} \uAC15\uBB3C \uAE68\uB057\uD568 ${H.riverScore}\uC810</p>`:T.ter[e]===2?"<b>\uC232</b><p>\uAC00\uAE4C\uC6B4 \uACF3\uC758 \uACF5\uAE30\uB97C \uB9D1\uAC8C \uD574 \uC918\uC694. \uBCA0\uB294 \uB370 10\uC5B5, \uB2E4\uC2DC \uC2EC\uB294 \uB370 30\uC5B5\uC774 \uB4E4\uC5B4\uC694.</p>":`<b>\uBE48 \uB545</b><p>\uC774\uACF3\uC758 \uC624\uC5FC ${H.P[e].toFixed(1)}${H.P[e]>1.2?" \u2014 \uC9D1\uC744 \uC9D3\uAE30\uC5D4 \uACF5\uAE30\uAC00 \uB098\uBE60\uC694":""}${H.river[e]?" \xB7 \uAC15\uAC00\uB77C\uC11C \uD070\uBE44 \uB54C \uBB3C\uC5D0 \uC7A0\uACA8\uC694":""}</p>`;else if(s.cap){let A=H.fail[e]||[],c=H.hap[e];r=`<b>${s.n}</b><p>\uC0AC\uB294 \uC0AC\uB78C <b>${we(T.res[e])}</b> / ${we(s.cap)}\uBA85</p><div class="hp"><i style="width:${c}%;background:${jc(c>=70?70:c>=52?40:0)}"></i></div><p>\uC0B4\uAE30 \uC88B\uC74C ${c}\uC810${c>=70?" \u2014 \uC774\uC0AC \uC624\uACE0 \uC2F6\uC740 \uB3D9\uB124":c>=52?" \u2014 \uBE48\uC9D1\uC774 \uC788\uC73C\uBA74 \uC774\uC0AC \uC640\uC694":c<45?" \u2014 \uC0AC\uB78C\uB4E4\uC774 \uB5A0\uB098\uACE0 \uC788\uC5B4\uC694":" \u2014 52\uC810\uC774 \uB118\uC5B4\uC57C \uC774\uC0AC \uC640\uC694"}</p>`+(A.length?A.map(l=>a(l,QM[l])).join(""):o("good","\uBD88\uD3B8\uD55C \uC810\uC774 \uC5C6\uC5B4\uC694"))+(H.red[e]>0?o("good",`\uCC28\uB97C ${Math.round(H.red[e]*100)}% \uB35C \uD0C0\uC694`):"")+(s.eco?o("good","\uC0DD\uD0DC \uC8FC\uD0DD: \uC720\uC9C0\uBE44\uC640 \uC804\uAE30\uAC00 \uC801\uAC8C \uB4E4\uC5B4\uC694"):"")+(Vf(e)?a("flood","\uAC15\uAC00\uB77C\uC11C \uD070\uBE44\uAC00 \uC624\uBA74 \uC7A0\uACA8\uC694"):"")}else{let A=[s.jobs&&`\uC77C\uC790\uB9AC ${we(s.jobs)}\uBA85`,s.pw&&(i==="bio"||i==="burn"?`\uC804\uAE30 \uAC00\uB4DD \uCC28\uBA74 +${s.pw} (\uC9C0\uAE08 \uB3C4\uC2DC \uC804\uCCB4 +${i==="bio"?H.bioNow:H.burnNow})`:`\uC804\uAE30 +${s.pw}`),s.use&&`\uC804\uAE30 \u2212${s.use}`,`\uD55C \uD574 \uC720\uC9C0\uBE44 ${s.up}\uC5B5`,s.co2&&`\uD0C4\uC18C ${s.co2>0?"+":""}${s.co2}`,s.tour&&`\uBCFC\uAC70\uB9AC ${s.tour}`].filter(Boolean).join(" \xB7 ");r=`<b>${s.n}</b><p>${s.d}</p>${A?`<p class="fact">${A}</p>`:""}`+(s.acc&&!H.access[e]?a("road","\uAE38\uACFC \uB2FF\uC544 \uC788\uC9C0 \uC54A\uC544 \uC26C\uACE0 \uC788\uC5B4\uC694"):"")+(Vf(e)&&!zc(i)?a("flood","\uAC15\uAC00\uB77C\uC11C \uD070\uBE44\uAC00 \uC624\uBA74 \uC7A0\uACA8\uC694"):"")+(H.nearWater[e]&&s.riv?a("flood","\uAC15\uBB3C\uC744 \uB354\uB7FD\uD788\uACE0 \uC788\uC5B4\uC694"):"")+(H.nearWater[e]&&s.wet?o("good","\uAC15\uBB3C\uC744 \uAC78\uB7EC \uC8FC\uACE0 \uC788\uC5B4\uC694"):"")}i&&T.by&&T.by[e]&&(r+=`<p class="fact">\uC9C0\uC740 \uC0AC\uB78C \xB7 ${PM(T.by[e])}</p>`),i&&s&&i!=="path"&&i!=="rotary"&&i!=="tree"&&(r+='<button class="turn">\uBC29\uD5A5 \uB3CC\uB9AC\uAE30</button>'),mo=e,Q&&Q.host&&i&&Q.who&&Q.who[e]&&Q.who[e]!==Q.uid&&(r+=`<button class="ban" data-u="${Q.who[e]}">${Q.ban[Q.who[e]]?"\uC774 \uCE5C\uAD6C \uB2E4\uC2DC \uC9D3\uAC8C \uD558\uAE30":"\uC774 \uCE5C\uAD6C\uB9CC \uC7A0\uAE50 \uBA48\uCD94\uAE30"}</button>`),t.innerHTML='<button class="x" title="\uB2EB\uAE30">\xD7</button>'+r,t.hidden=!1}var mo=-1;function cu(n){let t=T.t[n];!St[t]||t==="path"||t==="rotary"||(T.rot=T.rot||{},T.rot[n]=or(t)?(T.rot[n]!=null?T.rot[n]&1:ap[n])^1:cp(n)+1&3,Hs[n]=0,pr=!0,Ve=!0,Ue(600,.04,"triangle"),$i([n]),ji())}W("#info").addEventListener("click",n=>{n.target.classList.contains("x")?W("#info").hidden=!0:n.target.classList.contains("turn")&&mo>=0&&(Ki()?Q.R.child("acts").push({u:Q.uid,n:Q.name,k:"turn",x:mo%66,y:mo/66|0}):cu(mo))});var Qi=new Map,Gn=null,tl=!1,el=-1,vo=0,lu=!1,fa=!0,Wn=null,tn=null;ri.addEventListener("contextmenu",n=>n.preventDefault());var Us=null,go=!1,Mo=null,zs={yaw:0,pitch:0},vp=n=>Math.max(.14,Math.min(1.42,n));ri.addEventListener("pointerdown",n=>{if(xe==="menu")return;if(tn)return xr();if(ri.setPointerCapture(n.pointerId),Qi.set(n.pointerId,[n.clientX,n.clientY]),fa=!1,Wn=null,Qi.size===2){tl=!1,Gn=null,Us=null;let e=[...Qi.values()];vo=Math.hypot(e[0][0]-e[1][0],e[0][1]-e[1][1]),Mo=Math.atan2(e[1][1]-e[0][1],e[1][0]-e[0][0]);return}if(n.button===2||n.shiftKey||go){Us={x:n.clientX,y:n.clientY};return}if(n.button||mn==="hand"||lu||!To()){let e=su(n);Gn={g:e?e.clone():null,x:n.clientX,y:n.clientY,moved:0};return}let t=ru(n);tl=!0,el=-1,t&&(el=Ae(t[0],t[1]),au(t[0],t[1]))});ri.addEventListener("pointermove",n=>{if(tn)return;if(Qi.has(n.pointerId)){let e=Qi.get(n.pointerId);if(Qi.size===2){let i=n.clientX-e[0],s=n.clientY-e[1];Qi.set(n.pointerId,[n.clientX,n.clientY]);let r=[...Qi.values()],a=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]),o=Math.atan2(r[1][1]-r[0][1],r[1][0]-r[0][0]);if(vo&&al(vo/a),vo=a,Mo!==null){let A=o-Mo;A>Pe&&(A-=2*Pe),A<-Pe&&(A+=2*Pe),_t.yaw-=A,_t.yawTo=_t.yaw}Mo=o,aa(i/2,s/2);return}Qi.set(n.pointerId,[n.clientX,n.clientY])}if(Us){_t.yaw-=(n.clientX-Us.x)*.007,_t.yawTo=_t.yaw,_t.pitch=vp(_t.pitch+(n.clientY-Us.y)*.005),Us.x=n.clientX,Us.y=n.clientY,kn(),Ve=!0;return}if(Gn){Gn.moved+=Math.abs(n.clientX-Gn.x)+Math.abs(n.clientY-Gn.y),Gn.x=n.clientX,Gn.y=n.clientY;let e=su(n);e&&Gn.g&&Gn.moved>6&&(_t.tx+=Gn.g.x-e.x,_t.tz+=Gn.g.z-e.z,yp(),kn(),Ve=!0);return}let t=ru(n);if(ou(t),sy(t),tl&&t&&(mn==="doze"?!Ki():St[mn].drag)){let e=Ae(t[0],t[1]);e!==el&&(el=e,au(t[0],t[1],!0))}});var Mp=n=>{Qi.delete(n.pointerId),vo=0,Mo=null,Gn&&Gn.moved<=6&&xe!=="menu"&&!n.button&&Au(ru(n)),Gn=null,tl=!1,Us=null};ri.addEventListener("pointerup",Mp);ri.addEventListener("pointercancel",Mp);ri.addEventListener("pointerleave",()=>ou(null));ri.addEventListener("wheel",n=>{if(n.preventDefault(),tn||xe==="menu")return;Wn=null,fa=!1;let t=performance.now(),e=!n.ctrlKey&&n.deltaMode===0&&(n.deltaX!==0||Math.abs(n.deltaY)<40||t-Of<300);e&&(Of=t),e?aa(-n.deltaX*1.2,-n.deltaY*1.2):al(Math.exp(n.deltaY*(n.deltaMode===1?33:n.deltaMode===2?innerHeight:1)*(n.ctrlKey?.01:.0015)))},{passive:!1});function al(n){_t.d=Math.max(5,Math.min(70,_t.d*n)),kn(),Ve=!0}function yp(){let n=66/2+2;_t.tx=Math.max(-n,Math.min(n,_t.tx)),_t.tz=Math.max(-n,Math.min(n,_t.tz))}function aa(n,t){let e=_t.d/innerHeight*.9,i=Math.cos(_t.yaw),s=Math.sin(_t.yaw),r=1/Math.max(.45,Math.sin(_t.pitch));_t.tx-=(n*i+t*s*r)*e,_t.tz-=(-n*s+t*i*r)*e,yp(),kn(),Ve=!0}var yo={q:["yaw",1],e:["yaw",-1],r:["pitch",1],f:["pitch",-1]};addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||xe==="menu")return;let t=n.key.toLowerCase();t===" "?(lu=!0,n.preventDefault()):yo[t]?(zs[yo[t][0]]=yo[t][1],Wn=null):t==="z"&&(n.ctrlKey||n.metaKey)?(n.preventDefault(),To()&&W("#modal").hidden&&W("#stats").hidden&&!tn&&xp()):t==="escape"?(W("#info").hidden=!0,W("#pol").hidden=!0,tn?xr():To()&&rl("hand")):t==="arrowleft"||t==="a"?aa(60,0):t==="arrowright"||t==="d"?aa(-60,0):t==="arrowup"||t==="w"?aa(0,60):(t==="arrowdown"||t==="s")&&aa(0,-60)});addEventListener("keyup",n=>{let t=n.key.toLowerCase();t===" "?lu=!1:yo[t]&&(zs[yo[t][0]]=0)});for(let[n,t,e]of[["rl","yaw",1],["rr","yaw",-1],["tu","pitch",1],["td","pitch",-1]]){let i=W("#"+n);i.onpointerdown=s=>{tn||(i.setPointerCapture(s.pointerId),zs[t]=e,Wn=null,fa=!1)},i.onpointerup=i.onpointercancel=()=>{zs[t]=0}}W("#zi").onclick=()=>al(.8);W("#zo").onclick=()=>al(1.25);W("#orb").onclick=()=>{go=!go,W("#orb").classList.toggle("sel",go),ee(go?"\uB04C\uBA74 \uD654\uBA74\uC774 \uB3CC\uC544\uAC00\uC694. \uB2E4\uC2DC \uB204\uB974\uBA74 \uAEBC\uC838\uC694.":"\uB3CC\uB824 \uBCF4\uAE30\uB97C \uAED0\uC5B4\uC694")};W("#topv").onclick=()=>{_t.pitch=_t.pitch>1.2?.62:1.42,kn(),Ve=!0};var xo=!1;W("#bgm").onclick=n=>{xo=!xo,n.currentTarget.textContent=xo?"\uC74C\uC545 \uB044\uAE30":"\uC74C\uC545 \uCF1C\uAE30",xo&&dr&&W("#snd").click()};W("#snd").onclick=n=>{dr=!dr,n.currentTarget.textContent=dr?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30"};document.querySelectorAll("#ov button").forEach(n=>n.onclick=()=>{pn=pn===n.dataset.o?"":n.dataset.o,ol()});function ol(){document.querySelectorAll("#ov button").forEach(n=>n.classList.toggle("sel",n.dataset.o===pn)),W("#legend").textContent=H&&H.cov[pn]?`\uD30C\uB780 \uACF3\uC740 ${wh[pn]} \uC2DC\uC124\uC774 \uB2FF\uB294 \uACF3 \xB7 \uCD08\uB85D \uC9D1\uC740 \uB2FF\uB294 \uC9D1, \uBE68\uAC04 \uC9D1\uC740 \uC548 \uB2FF\uB294 \uC9D1`:pn==="air"?"\uCD08\uB85D\uC740 \uB9D1\uC740 \uACF3, \uBCF4\uB77C\xB7\uAC08\uC0C9\uC740 \uC624\uC5FC\uB41C \uACF3":pn==="move"?"\uB3C4\uB85C: \uCD08\uB85D\uC740 \uD55C\uC0B0, \uBE68\uAC15\uC740 \uB9C9\uD798 \xB7 \uD30C\uB780 \uC9D1\uC740 \uBC84\uC2A4\xB7\uC790\uC804\uAC70\uB97C \uD0C0\uB294 \uC9D1":pn==="happy"?"\uC9D1: \uCD08\uB85D\uC740 \uD589\uBCF5, \uBE68\uAC15\uC740 \uBD88\uB9CC":"",lp(),Ve=!0}function ZM(){let n=[];for(let i=0;i<4356;i++)ni(T.t[i])&&mr(i,"road").length&&n.push(i);if(!n.length)return ee("\uB3C4\uB85C\uAC00 \uC788\uC5B4\uC57C \uBC84\uC2A4\uB97C \uD0C8 \uC218 \uC788\uC5B4\uC694","warn");let t=n[Math.random()*n.length|0],e=mr(t,"road");tn={a:t,b:e[Math.random()*e.length|0],t:0,h:null},Wn=null,xn.near=.08,xn.fov=58,xn.updateProjectionMatrix(),je.fog.near=10,je.fog.far=150,document.body.classList.add("ride"),W("#ride").innerHTML="\uBC84\uC2A4<br>\uB0B4\uB9AC\uAE30",W("#info").hidden=!0,ou(null),ee("\uBC84\uC2A4\uC5D0 \uD0D4\uC5B4\uC694. \uD654\uBA74\uC744 \uB204\uB974\uBA74 \uB0B4\uB824\uC694.")}function xr(){tn=null,W("#ride").innerHTML="\uBC84\uC2A4<br>\uD0C0\uAE30",xn.near=1,xn.fov=32,xn.updateProjectionMatrix(),document.body.classList.remove("ride"),kn(),Ve=!0}function WM(n){let t=tn;if(!ni(T.t[t.a])||!ni(T.t[t.b]))return xr();if(t.t+=n*1.25,t.t>=1){t.t-=1;let l=mr(t.b,"road").filter(h=>h!==t.a),u=l.length?l[Math.random()*l.length|0]:t.a;t.a=t.b,t.b=u}let e=re(t.a%66),i=re(t.a/66|0),s=re(t.b%66)-e,r=re(t.b/66|0)-i,a=Math.atan2(s,r),o=e+s*t.t-r*.17,A=i+r*t.t+s*.17,c=T.ter[t.a]===1||T.ter[t.b]===1?.055:.025;t.h===null&&(t.h=a),t.h+=((a-t.h+3*Pe)%(2*Pe)-Pe)*Math.min(1,n*3.2),Oe("busv",o,c,A,a),fe.busv.instanceMatrix.needsUpdate=!0,xn.position.set(o-Math.sin(t.h)*1.25,c+.5,A-Math.cos(t.h)*1.25),xn.lookAt(o+Math.sin(t.h)*2.5,c+.28,A+Math.cos(t.h)*2.5)}W("#ride").onclick=()=>{xe==="menu"||xe==="feedback"||(tn?xr():ZM())};var xi=0,Fs=null,zh=0,Hf=0;var ho=0,Ti=0;W("#go").onclick=()=>{xe==="design"&&(Fs={pop:H.pop,attract:H.attract,eco:H.eco,sc:{...H.sc},money:T.money},xe="run",rl("hand"),Os.fill(0),xi=0,fa=!0,Te===0&&(Te=1),pn="",ol(),W("#info").hidden=!0,Ue(440,.1,"triangle"),Ue(660,.15,"triangle",.06,.1),ms())};W("#spd").onclick=n=>{Te=Te===1?3:1,n.currentTarget.textContent=Te===1?"\uBE60\uB974\uAC8C":"\uBCF4\uD1B5 \uC18D\uB3C4"};document.querySelectorAll("#time button[data-s]").forEach(n=>n.onclick=()=>{if(Ki())return ee("\uC2DC\uAC04\uC740 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uC6C0\uC9C1\uC5EC\uC694","warn");Te=+n.dataset.s,W("#time").classList.remove("wait"),$i([]),ks=0,Qs(),Ue(Te?620:380,.05)});function _p(){let n=W("#inc");H&&(xe==="run"&&Te===0?(n.textContent="\uC2DC\uAC04\uC774 \uBA48\uCDB0 \uC788\uC5B4\uC694",n.className="bad"):(n.textContent=`${H.st.net>=0?"+":"\u2212"}${we(Math.abs(H.st.net)/12)}\uC5B5 / \uB2EC`,n.className=H.st.net<0?"bad":""))}function Qs(){_p(),document.querySelectorAll("#time button[data-s]").forEach(n=>n.classList.toggle("on",+n.dataset.s===Te)),W("#skip").classList.toggle("on",!!ks)}function qM(){Fs=Al={pop:H.pop,attract:H.attract,eco:H.eco,sc:{...H.sc},money:T.money},Aa={done:[],level:0},ks=0,ca=-1,xe="run",Os.fill(0),xi=0,fa=!1,Te=1,Qs(),ms()}function hu(){let n=ff(T);H=cr(T);let t=null,e=0;for(let i of n.ev)if(i.k==="move")t=i,i.top.forEach(([s,r],a)=>setTimeout(()=>{Io()&&TM(s,r)},a*150/Te));else if(i.k==="flood")if(e=1,document.body.classList.add("rain"),setTimeout(()=>document.body.classList.remove("rain"),2600/Math.max(1,Te)),i.hit.length){ee(`\uD070\uBE44\uAC00 \uB0B4\uB824 \uAC15\uAC00 \uAC74\uBB3C ${i.hit.length}\uACF3\uC774 \uBB3C\uC5D0 \uC7A0\uACBC\uC5B4\uC694. \uACE0\uCE58\uB294 \uB370 ${i.hit.length*80}\uC5B5\uC774 \uB4E4\uC5C8\uC5B4\uC694`,"warn"),Ue(120,.5,"sawtooth",.05);for(let s of i.hit)Hs[s]=performance.now(),la(re(s%66),.3,re(s/66|0),14,kM,2,6,.9)}else ee("\uD070\uBE44\uAC00 \uB0B4\uB838\uC9C0\uB9CC \uAC15\uAC00\uB97C \uBE44\uC6CC \uB46C\uC11C \uD53C\uD574\uAC00 \uC5C6\uC5C8\uC5B4\uC694");else i.k==="heat"?(e=1,ee(i.n?`\uD3ED\uC5FC\uC774\uC5D0\uC694. \uB098\uBB34 \uADF8\uB298\uC774 \uC5C6\uB294 \uB3D9\uB124 ${i.n}\uACF3\uC5D0\uC11C \uC0AC\uB78C\uB4E4\uC774 \uB5A0\uB098\uC694`+(i.dark?". \uC5D0\uC5B4\uCEE8 \uB54C\uBB38\uC5D0 \uC804\uAE30\uB3C4 \uBAA8\uC790\uB77C\uC694":""):"\uD3ED\uC5FC\uC774 \uC654\uC9C0\uB9CC \uB098\uBB34 \uADF8\uB298 \uB355\uBD84\uC5D0 \uC798 \uB118\uACBC\uC5B4\uC694",i.n?"warn":"")):i.k==="fire"?(e=1,ee(`${St[T.t[i.i]].n}\uC5D0 \uBD88\uC774 \uB0AC\uC5B4\uC694. \uC18C\uBC29\uC11C\uAC00 \uBA40\uC5B4\uC11C \uB2A6\uAC8C \uAED0\uC5B4\uC694. \uACE0\uCE58\uB294 \uB370 150\uC5B5\uC774 \uB4E4\uC5C8\uC5B4\uC694`,"warn"),Hs[i.i]=performance.now(),la(re(i.i%66),eu(i.i)*.6,re(i.i/66|0),24,[new Rt(16742973),new Rt(16765503),new Rt(5593180)],2,2,1.1),Ue(140,.5,"sawtooth",.05)):i.k==="aid"?(e=1,ee("\uC608\uC0B0\uC774 \uBC14\uB2E5\uB098\uC11C \uB098\uB77C\uC5D0\uC11C \uAE34\uAE09 \uC9C0\uC6D0\uAE08 800\uC5B5\uC744 \uBCF4\uB0C8\uC5B4\uC694. \uC720\uC9C0\uBE44\uAC00 \uD070 \uC11D\uD0C4 \uBC1C\uC804\uC18C\uB098 \uACF5\uC7A5\uBD80\uD130 \uC904\uC5EC \uBCF4\uC138\uC694.","warn",9e3)):i.k==="dust"&&(e=1,ee(`\uBBF8\uC138\uBA3C\uC9C0 \uACBD\uBCF4. \uACF5\uAE30\uAC00 \uB098\uC05C \uB3D9\uB124 ${i.n}\uACF3\uC5D0\uC11C \uC0AC\uB78C\uB4E4\uC774 \uB5A0\uB098\uC694`,"warn"));e||(T.month===2&&t&&t.out>t.inn?ee(`\uC774\uBC88 \uB2EC ${we(t.out-t.inn)}\uBA85\uC774 \uB3C4\uC2DC\uB97C \uB5A0\uB0AC\uC5B4\uC694`,"warn"):T.month===2&&t&&t.inn>0?ee(`\uC774\uBC88 \uB2EC ${we(t.inn)}\uBA85\uC774 \uC774\uC0AC \uC654\uC5B4\uC694`):T.month===4&&H.supply<H.demand?ee("\uC804\uAE30\uAC00 \uBAA8\uC790\uB77C \uC815\uC804\uC774 \uB410\uC5B4\uC694","warn"):T.month===5&&H.left>0?ee("\uCE58\uC6B0\uC9C0 \uBABB\uD55C \uC4F0\uB808\uAE30\uAC00 \uC313\uC774\uACE0 \uC788\uC5B4\uC694","warn"):T.month===6&&H.attract>=50&&H.room-H.pop<H.pop*.03?ee("\uC774\uC0AC \uC624\uACE0 \uC2F6\uC740 \uC0AC\uB78C\uC740 \uB9CE\uC740\uB370 \uBE48\uC9D1\uC774 \uC5C6\uC5B4\uC694","warn"):T.month===8&&H.attract>=50&&H.jobs<H.workers*.8?ee("\uC77C\uC790\uB9AC\uAC00 \uBAA8\uC790\uB77C \uC0AC\uB78C\uB4E4\uC774 \uC624\uAE30\uB97C \uB9DD\uC124\uC5EC\uC694","warn"):T.month===9&&H.jam>2?ee("\uCD9C\uADFC\uAE38\uC774 \uAF49 \uB9C9\uD614\uC5B4\uC694","warn"):T.month===10&&H.eco>=55&&ee("\uC0C8\uB4E4\uC774 \uB3C4\uC2DC\uB85C \uB3CC\uC544\uC654\uC5B4\uC694")),T.month===7&&!tn&&(si.now=iu(),si.nowY=T.year),Lo(),pr=!0,ms(),ty(),Os.fill(0),Gs.length=0;for(let i of n.done){Aa.done.push(i),ee(`\uB3C4\uC804 \uC131\uACF5 \xB7 ${i.t} \xB7 \uC0C1\uAE08 ${we(i.r)}\uC5B5`),Xc(),Ti=Math.max(Ti,3);for(let s in St)St[s].lock&&T.mi>=St[s].lock&&!ra["u"+s]&&(ra["u"+s]=1,ra[s]=1)}if(n.levelUp&&(Aa.level=n.levelUp,ee(`'${wi[n.levelUp][1]}'\uAC00 \uB410\uC5B4\uC694. ${Sh[n.levelUp]||""}`),Xc(),Ti=Math.max(Ti,5),!T.sand))for(let i in St)St[i].lv===n.levelUp&&(ra[i]=1);if((n.done.length||n.levelUp)&&W("#repbtn").classList.add("new"),T.month>=12){let i=T.hist.length?T.hist[T.hist.length-1].pop:Al.pop,s=pf(T);H=s.a,ee(`${s.rec.y}\uB144\uCC28 \uBCF4\uACE0\uC11C \xB7 \uC774\uC0AC \uC628 \uC0AC\uB78C +${we(s.rec.moved.in)} \xB7 \uB5A0\uB09C \uC0AC\uB78C \u2212${we(s.rec.moved.out)}`,s.rec.moved.out>s.rec.moved.in?"warn":""),W("#repbtn").classList.add("new"),s.rec.pop>i*1.03&&(Ti=Math.max(Ti,6)),ks&&(Te=ks,ks=0,Qs(),$i([])),ms(),ji()}}var Aa={done:[],level:0},Al=null,ks=0,ca=-1;function Ep(){tn&&xr();let n=T.hist[T.hist.length-1];Fs=n?{pop:n.pop,attract:n.attract,eco:n.eco,sc:n.sc}:Al;let t={rec:{y:T.year,moved:T.moved,flood:T.flood,fin:{tax:Math.round(T.fin.tax),up:Math.round(T.fin.up),grant:Math.round(T.fin.grant)}},done:Aa.done,levelUp:Aa.level};Aa={done:[],level:0},W("#repbtn").classList.remove("new"),Q||(ca<0&&(ca=Te),Te=0,Qs());let e=(l,u)=>l===u?"<u>\u2013</u>":l>u?`<u class="up">+${l-u}</u>`:`<u class="dn">\u2212${u-l}</u>`,i=H.prob,s=[],r={school:["\uD559\uAD50\uAC00 \uB108\uBB34 \uBA40\uC5B4\uC694.",`\uC9D1\uC5D0\uC11C ${St.school.svc[1]}\uCE78 \uC548\uC5D0 \uD559\uAD50\uB97C \uC9C0\uC5B4\uC694.`,"school"],health:["\uC544\uD50C \uB54C \uAC08 \uACF3\uC774 \uC5C6\uC5B4\uC694.",`\uC9D1\uC5D0\uC11C ${St.clinic.svc[1]}\uCE78 \uC548\uC5D0 \uBCF4\uAC74\uC18C\uB97C \uC9C0\uC5B4\uC694.`,"health"],safety:["\uBD88\uC774 \uB098\uBA74 \uB204\uAC00 \uAEBC \uC8FC\uB098\uC694?",`\uC9D1\uC5D0\uC11C ${St.fire.svc[1]}\uCE78 \uC548\uC5D0 \uC18C\uBC29\uC11C\uB97C \uC9C0\uC5B4\uC694.`,"safety"],culture:["\uCC45 \uC77D\uACE0 \uAD6C\uACBD\uD560 \uACF3\uC774 \uC5C6\uC5B4\uC694.","\uB3C4\uC11C\uAD00\uC774\uB098 \uBC15\uBB3C\uAD00\uC744 \uC9C0\uC5B4\uC694.","culture"],power:["\uC804\uAE30\uAC00 \uBAA8\uC790\uB77C \uBD88\uC774 \uC790\uAFB8 \uAEBC\uC838\uC694.","\uBC1C\uC804\uC18C\uB97C \uB354 \uC9C0\uC5B4\uC694. \uD0DC\uC591\uAD11\xB7\uD48D\uB825\uC774\uBA74 \uACF5\uAE30\uB3C4 \uB9D1\uC544\uC694.","happy"],job:["\uC77C\uD560 \uACF3\uC774 \uC5C6\uC5B4\uC694.","\uC0C1\uAC00\uB098 \uC0AC\uBB34 \uBE4C\uB529, \uCE5C\uD658\uACBD \uACF5\uC7A5 \uAC19\uC740 \uC77C\uD130\uB97C \uB354 \uC9C0\uC5B4\uC694.","happy"],shop:["\uAC00\uAC8C\uAC00 \uB108\uBB34 \uBA40\uC5B4\uC694.","\uC9D1 \uAC00\uAE4C\uC774\uC5D0 \uAC00\uAC8C\uB97C \uC9C0\uC5B4\uC694. \uC0C1\uAC00\uB294 5\uCE78, \uC2DC\uC7A5\uC740 8\uCE78\uAE4C\uC9C0 \uB2FF\uC544\uC694.","happy"],air:["\uACF5\uAE30\uAC00 \uB098\uBE60\uC11C \uAE30\uCE68\uC774 \uB098\uC694.","\uACF5\uC7A5\xB7\uC11D\uD0C4 \uBC1C\uC804\uC18C\uB97C \uC9D1\uC5D0\uC11C \uBA40\uB9AC \uC62E\uAE30\uAC70\uB098 \uC5C6\uC560\uC694. \uB098\uBB34\uB294 \uC5F0\uAE30\uB97C \uC808\uBC18\uAE4C\uC9C0\uB9CC \uC53B\uC5B4 \uC918\uC694.","air"],green:["\uB6F0\uC5B4\uB180 \uACF5\uC6D0\uC774 \uC5C6\uC5B4\uC694.","\uC9D1 \uAC00\uAE4C\uC774\uC5D0 \uACF5\uC6D0\uC744 \uB9CC\uB4E4\uC5B4\uC694. \uACF5\uC6D0\uC740 3\uCE78\uAE4C\uC9C0 \uB2FF\uC544\uC694.","happy"],trash:["\uC4F0\uB808\uAE30\uAC00 \uAE38\uC5D0 \uC313\uC5EC\uC694.","\uC7AC\uD65C\uC6A9 \uC13C\uD130\uB97C \uC9C0\uC5B4\uC694.","happy"],traffic:["\uAE38\uC774 \uAF49 \uB9C9\uD600\uC694.","\uBC84\uC2A4 \uC815\uB958\uC7A5\xB7\uAC77\uB294 \uAE38\uC744 \uB193\uAC70\uB098 \uAE38\uC744 \uD558\uB098 \uB354 \uB0B4\uC694.","move"]};Object.keys(i).sort((l,u)=>i[u]-i[l]).forEach(l=>{i[l]>H.pop*.04&&s.push([l,...r[l],`${Bs(i[l])} \uBA85`])}),t.rec.flood&&s.unshift(["flood","\uAC15\uAC00 \uAC74\uBB3C\uC774 \uBB3C\uC5D0 \uC7A0\uACBC\uC5B4\uC694.","\uAC15\uAC00\uC5D0\uB294 \uACF5\uC6D0\uC774\uB098 \uC2B5\uC9C0\uCC98\uB7FC \uC7A0\uACA8\uB3C4 \uAD1C\uCC2E\uC740 \uAC83\uB9CC \uB46C\uC694.","",`${t.rec.flood}\uACF3`]),H.riverScore<50&&s.push(["flood","\uAC15\uBB3C\uC774 \uB354\uB7EC\uC6CC \uBB3C\uACE0\uAE30\uAC00 \uC0AC\uB77C\uC84C\uC5B4\uC694.","\uAC15 2\uCE78 \uC548\uC758 \uACF5\uC7A5\xB7\uBC1C\uC804\uC18C\xB7\uB9E4\uB9BD\uC9C0\uB97C \uC62E\uACA8\uC694.","air","\uAC15"]),H.sewage>.2&&s.push(["flood","\uC4F0\uACE0 \uBC84\uB9B0 \uBB3C\uC774 \uADF8\uB300\uB85C \uAC15\uC73C\uB85C \uAC00\uC694.",`\uBB3C \uC815\uD654 \uC13C\uD130\uB97C \uC9C0\uC5B4\uC694. \uD55C \uACF3\uC774 ${Bs(St.water.wcap)} \uBA85\uC758 \uBB3C\uC744 \uAC78\uB7EC\uC694.`,"","\uAC15"]),H.noAccess&&s.unshift(["road","\uC6B0\uB9AC \uAC74\uBB3C \uC55E\uC5D0 \uAE38\uC774 \uC5C6\uC5B4\uC694.","\uAC74\uBB3C\uC740 \uAE38 \uBC14\uB85C \uC606\uC5D0 \uC788\uC5B4\uC57C \uC77C\uC744 \uD574\uC694. \uAC77\uB294 \uAE38\uB3C4 \uAD1C\uCC2E\uC544\uC694.","@"+H.lost,`${H.noAccess}\uACF3`]),H.sc.energy<40&&H.supply>=H.demand&&s.push(["air","\uC11D\uD0C4\uC744 \uD0DC\uC6B4 \uC5F0\uAE30\uAC00 \uD558\uB298\uC744 \uB36E\uC5B4\uC694.","\uC11D\uD0C4 \uBC1C\uC804\uC18C\uB97C \uD0DC\uC591\uAD11\xB7\uD48D\uB825\uC73C\uB85C \uBC14\uAFD4\uC694.","air","\uC804\uAE30"]),H.sc.waste<40&&H.left<=0&&s.push(["trash","\uC4F0\uB808\uAE30\uB97C \uBB3B\uAE30\uB9CC \uD558\uBA74 \uB545\uC774 \uBCD1\uB4E4\uC5B4\uC694.","\uB9E4\uB9BD\uC9C0 \uB300\uC2E0 \uC7AC\uD65C\uC6A9 \uC13C\uD130\uB97C \uC9C0\uC5B4\uC694.","air","\uC4F0\uB808\uAE30"]),H.st.co2>300&&H.pop>8e3&&s.push(["air","\uC6B0\uB9AC \uB3C4\uC2DC\uAC00 \uD0C4\uC18C\uB97C \uB108\uBB34 \uB9CE\uC774 \uB0B4\uBCF4\uB0B4\uC694.","\uC11D\uD0C4\xB7\uAC00\uC2A4 \uBC1C\uC804\uC18C\uB97C \uC904\uC774\uACE0 \uC232\uC744 \uB298\uB824\uC694.","",`\uD0C4\uC18C ${H.st.co2}`]),H.sc.move<30&&H.pop>3e3&&s.push(["traffic","\uCC28 \uB9D0\uACE0 \uB2E4\uB978 \uBC29\uBC95\uC73C\uB85C \uB2E4\uB2C8\uACE0 \uC2F6\uC5B4\uC694.",`\uC9D1 ${St.bus.tr[1]}\uCE78 \uC548\uC5D0 \uBC84\uC2A4 \uC815\uB958\uC7A5, 2\uCE78 \uC548\uC5D0 \uAC77\uB294 \uAE38\uC744 \uB193\uC544\uC694.`,"move","\uAD50\uD1B5"]);let a=Object.keys(po).sort((l,u)=>H.sc[u]-H.sc[l])[0],o=T.hist,A=Math.max(1,o.length-1),c=o.map((l,u)=>`${12+u/A*216},${56-l.eco*.46}`).join(" ");W("#rep").innerHTML=`<header><div><small>\uB3C4\uC2DC \uBCF4\uACE0\uC11C \xB7 ${t.rec.y}\uB144\uCC28 ${T.month+1}\uC6D4 \xB7 ${n?"\uC791\uB144\uACFC \uBE44\uAD50":"\uCC98\uC74C\uACFC \uBE44\uAD50"}</small><h2>${fp()}</h2><p>\uC778\uAD6C <b>${we(H.pop)}\uBA85</b> \xB7 \uC774\uC0AC \uC628 \uC0AC\uB78C <b class="in">+${we(t.rec.moved.in)}</b> \xB7 \uB5A0\uB09C \uC0AC\uB78C <b class="out">\u2212${we(t.rec.moved.out)}</b></p><p>\uC62C\uD574 \uC9C0\uAE08\uAE4C\uC9C0 \uC138\uAE08 +${we(t.rec.fin.tax)}\uC5B5 \xB7 \uC720\uC9C0\uBE44 \u2212${we(t.rec.fin.up)}\uC5B5${H.care>20?` (\uD55C \uD574 \uC720\uC9C0\uBE44 ${we(H.up)}\uC5B5 \uAC00\uC6B4\uB370 \uD070 \uB3C4\uC2DC \uAD00\uB9AC\uBE44\uAC00 ${we(H.care)}\uC5B5)`:""} \xB7 \uC0DD\uD0DC \uC9C0\uC6D0\uAE08 +${we(t.rec.fin.grant)}\uC5B5</p></div>
  <div class="stamp${H.eco<Fs.eco-3?" dn":""}"><b>${H.eco}</b><span>${dp(H.eco)}</span></div></header>
  <div class="cols"><section><h3>\uC0AC\uB78C\uC744 \uBD80\uB974\uB294 \uD798</h3><div class="row att"><span>\uB9E4\uB825</span><div class="bar"><i style="width:${H.attract}%;background:${jc(H.attract>=60?70:H.attract>=46?40:0)}"></i></div><b>${H.attract}</b>${e(H.attract,Fs.attract)}</div><p class="note">${H.attract>=46?H.room-H.pop<H.pop*.03?"\uC774\uC0AC \uC624\uACE0 \uC2F6\uC5B4 \uD558\uC9C0\uB9CC \uBE48\uC9D1\uC774 \uBAA8\uC790\uB77C\uC694. \uC9D1\uC744 \uB354 \uC9C0\uC5B4\uC694.":H.jobs<H.workers*.85?"\uC77C\uC790\uB9AC\uAC00 \uBAA8\uC790\uB77C \uC624\uAE30\uB97C \uB9DD\uC124\uC5EC\uC694. \uC77C\uD130\uB97C \uB354 \uC9C0\uC5B4\uC694.":"\uC0B4\uAE30 \uC88B\uB2E4\uB294 \uC18C\uBB38\uC774 \uB098\uC11C \uC0AC\uB78C\uB4E4\uC774 \uC774\uC0AC \uC640\uC694.":"\uB9E4\uB825\uC774 46\uC810\uC744 \uB118\uC5B4\uC57C \uC0AC\uB78C\uB4E4\uC774 \uC774\uC0AC \uC640\uC694."}</p><h3>\uC0DD\uD0DC \uC810\uC218</h3>${Object.keys(po).map(l=>`<div class="row"><span>${po[l]}</span><div class="bar"><i style="width:${H.sc[l]}%;background:${jc(H.sc[l])}"></i></div><b>${H.sc[l]}</b>${e(H.sc[l],Fs.sc[l])}</div>`).join("")}
  ${si.first&&si.now?`<div class="ba"><figure><img src="${si.first}" alt=""><figcaption>\uCC98\uC74C</figcaption></figure><figure><img src="${si.now}" alt=""><figcaption>${si.nowY||t.rec.y}\uB144\uCC28 \uC5EC\uB984</figcaption></figure></div>`:""}
  ${o.length>1?`<svg viewBox="0 0 240 64" class="spark"><polyline points="${c}" fill="none" stroke="#1f6f50" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${o.map((l,u)=>`<circle cx="${12+u/A*216}" cy="${56-l.eco*.46}" r="3.2" fill="#f3eee2" stroke="#1f6f50" stroke-width="2"/>`).join("")}<text x="4" y="10" font-size="8.5" fill="#6c7770">\uD574\uB9C8\uB2E4 \uC0DD\uD0DC \uC810\uC218</text></svg>`:""}</section>
  <section><h3>\uC2DC\uBBFC\uC758 \uC18C\uB9AC</h3>${s.slice(0,3).map(l=>`<div class="voice">${Wi(l[0])}<div><b>${l[1]}</b><small>${l[4]}</small><p>${l[2]}</p></div>${l[3]?`<button data-o="${l[3]}">${l[3][0]==="@"?"\uADF8\uACF3\uC73C\uB85C \uAC00\uAE30":"\uC9C0\uB3C4\uC5D0\uC11C \uBCF4\uAE30"}</button>`:""}</div>`).join("")||`<div class="voice good">${Wi("smile")}<div><b>\uC6B0\uB9AC \uB3C4\uC2DC\uAC00 \uC815\uB9D0 \uC88B\uC544\uC694.</b></div></div>`}
  <div class="voice good">${Wi("good")}<div><b>\uC798\uD55C \uC810 \xB7 ${po[a]} ${H.sc[a]}\uC810</b></div></div>
  ${t.levelUp?`<div class="voice win">${Wi("up")}<div><b>'${wi[t.levelUp][1]}'\uB85C \uC790\uB790\uC5B4\uC694</b><p>${Sh[t.levelUp]||"\uB3C4\uC2DC\uAC00 \uD55C \uB2E8\uACC4 \uCEE4\uC84C\uC5B4\uC694."}${Object.keys(ii).some(l=>ii[l].lv===t.levelUp)?" \uC0C8 \uC870\uB840\uB3C4 \uC815\uD560 \uC218 \uC788\uC5B4\uC694.":""}</p></div></div>`:""}
  ${t.done.map((l,u)=>`<div class="voice win">${Wi("medal")}<div><b>\uB3C4\uC804 \uC131\uACF5 \xB7 ${l.t}</b><p>\uC0C1\uAE08 ${we(l.r)}\uC5B5${Object.keys(St).filter(h=>St[h].lock===T.mi-t.done.length+u+1).map(h=>` \xB7 ${Kc(St[h].n,"\uC744","\uB97C")} \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694`).join("")}${T.mi-t.done.length+u+1===df?" \xB7 \uC778\uC99D \uB4A4\uC5D0\uB3C4 \uB3C4\uC2DC\uB294 \uACC4\uC18D \uC790\uB77C\uC694":""}</p></div></div>`).join("")}</section></div>
  <footer><p>\uBB34\uC5C7\uC744 \uBC14\uAFB8\uBA74 \uB354 \uC0B4\uAE30 \uC88B\uC544\uC9C8\uC9C0 \uC9DD\uACFC \uC774\uC57C\uAE30\uD574 \uBCF4\uC138\uC694.</p><button id="again">\uB3C4\uC2DC\uB85C \uB3CC\uC544\uAC00\uAE30</button></footer>`,W("#modal").hidden=!1,t.done.length||H.pop>Fs.pop?Xc():Ue(330,.2,"triangle"),W("#again").onclick=()=>Qf(""),W("#rep").querySelectorAll(".voice button").forEach(l=>l.onclick=()=>Qf(l.dataset.o))}function Qf(n){if(W("#modal").hidden=!0,n&&n[0]==="@"){let t=+n.slice(1);t>=0&&(_t.tx=re(t%66),_t.tz=re(t/66|0),_t.d=16,kn(),Au([t%66,t/66|0]))}else n&&(pn=n,ol());ca>=0&&(Te=ca,ca=-1,Qs()),Ve=!0}W("#repbtn").onclick=()=>{xe==="run"&&Ep()};W("#skip").onclick=()=>{if(Ki())return ee("\uC2DC\uAC04\uC740 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uC6C0\uC9C1\uC5EC\uC694","warn");xe!=="run"||ks||(ks=Te||1,Te=14,W("#time").classList.remove("wait"),Qs(),$i([]),ee("\uC62C\uD574 \uB05D\uAE4C\uC9C0 \uBE68\uB9AC \uAC10\uC544\uC694"))};function da(n,t){if(tn&&xr(),Df||(Df=1,LM(),il()),T=n,T.by||(T.by={}),t&&(T.month=2,W("#mode").dataset.m==="sand"&&(T.sand=1,T.own.fill(1),T.money=5e3)),t&&(T.name=(W("#name").value||"").trim().replace(/[<>&"']/g,"").replace(/시$/,"").slice(0,8)||"\uC6B0\uB9AC"),Os.fill(0),Hs.fill(0),fi.length=0,Ii.length=0,ur.length=0,Vs.length=0,xe="design",pn="",ol(),ep(),tu=sp(),H=cr(T),ha(6.5,0),Lo(),rl("hand"),W("#menu").hidden=!0,W("#ui").hidden=!1,W("#modal").hidden=!0,W("#pol").hidden=!0,$c=T.kind==="grey"?5:0,_t.tx=Yh,_t.tz=Jh+1,_t.pitch=.74,_t.yaw=_t.yawTo=Pe/4,_t.d=Math.max(24,Math.min(46,24*Math.max(1,1.6/xn.aspect))),kn(),Zh(performance.now()),hp(0,0),up(0),t){si.first=iu();try{localStorage.setItem(Wh()+"-shot",si.first)}catch{}}else if(Ki())si.first="";else try{si.first=localStorage.getItem(Wh()+"-shot")||""}catch{}Gs.length=0,si.now="",Wn={t:0,d:_t.d,yaw:_t.yaw},pr=!0,Ve=!0,Te=1,W("#spd").textContent="\uBE60\uB974\uAC8C",ms(),Do()&&qM(),W("#time").classList.toggle("wait",!!(t||ua)),(t||ua)&&(Te=0,Qs()),ji()}var bp=()=>!Ro()||confirm("\uD558\uB358 \uB3C4\uC2DC\uAC00 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4\uC694. \uC0C8\uB85C \uC2DC\uC791\uD558\uBA74 \uADF8 \uB3C4\uC2DC\uB294 \uC9C0\uC6CC\uC838\uC694. \uC0C8\uB85C \uC2DC\uC791\uD560\uAE4C\uC694?");W("#new1").onclick=()=>{bp()&&(da(Ar("grey"),1),ee("\uC0AC\uB78C\uB4E4\uC774 \uB5A0\uB098\uB294 \uD68C\uC0C9 \uB3C4\uC2DC\uC608\uC694. \uC9D1\uC744 \uB20C\uB7EC \uAE4C\uB2ED\uC744 \uC54C\uC544\uBCF4\uACE0, \uACE0\uCE5C \uB2E4\uC74C \uC704\uC758 \uC7AC\uC0DD\uC744 \uB20C\uB7EC\uC694.","",9e3))};document.querySelectorAll("#mode button").forEach(n=>n.onclick=()=>{W("#mode").dataset.m=n.dataset.m,document.querySelectorAll("#mode button").forEach(t=>t.classList.toggle("on",t===n)),W("#modetip").textContent=n.dataset.m==="sand"?"\uBAA8\uB4E0 \uAC74\uBB3C\uACFC \uB545\uC774 \uCC98\uC74C\uBD80\uD130 \uC5F4\uB824 \uC788\uC5B4\uC694. \uC608\uC0B0\uC740 \uBC8C\uC5B4\uC11C \uC368\uC57C \uD574\uC694.":"\uB3C4\uC2DC\uAC00 \uC790\uB77C\uB294 \uB9CC\uD07C \uC0C8 \uAC74\uBB3C\uACFC \uB545\uC774 \uC5F4\uB824\uC694."});W("#new2").onclick=()=>{bp()&&(da(Ar("blank"),1),ee("\uAE38 \uC606\uC5D0 \uC9D1\uACFC \uC77C\uD130\uB97C \uC9D3\uACE0, \uC704\uC758 \uC7AC\uC0DD\uC744 \uB20C\uB7EC\uC694.","",7e3))};function uu(){let n=Ro(1);W("#mkc").hidden=!n,n&&(W("#mkc").textContent=`${n.name||"\uC6B0\uB9AC"}\uC2DC \uB2E4\uC2DC \uC5F4\uAE30${n.code?" \xB7 "+n.code:""}`);let t=Ro();t&&(W("#cont").hidden=!1,W("#cont").textContent=`${t.name||"\uC6B0\uB9AC"}\uC2DC \uC774\uC5B4\uC11C \uD558\uAE30`,W("#cont").onclick=()=>da(t))}W("#home").onclick=()=>{Io()&&!Do()||Q&&!confirm(Q.host?"\uC9C0\uAE08 \uB098\uAC00\uBA74 \uD559\uC0DD\uB4E4 \uD654\uBA74\uC774 \uBA48\uCDB0\uC694. \uB3C4\uC2DC\uB294 \uC800\uC7A5\uB418\uACE0, \uCCAB \uD654\uBA74\uC5D0\uC11C \uAC19\uC740 \uCF54\uB4DC\uB85C \uB2E4\uC2DC \uC5F4 \uC218 \uC788\uC5B4\uC694. \uB098\uAC08\uAE4C\uC694?":"\uD568\uAED8 \uD558\uB358 \uB3C4\uC2DC\uC5D0\uC11C \uB098\uAC08\uAE4C\uC694?")||(ji(),Q&&Q.host&&(prompt(`\uB3C4\uC2DC\uB294 \uC774 \uCEF4\uD4E8\uD130\uC5D0 \uC800\uC7A5\uB410\uC5B4\uC694. \uB2E4\uC74C \uC2DC\uAC04\uC5D0 \uC774\uC5B4\uC11C \uD558\uB824\uBA74 \uADF8\uB0E5 [\uD655\uC778]\uC744 \uB20C\uB7EC\uC694.

\uC218\uC5C5\uC774 \uBAA8\uB450 \uB05D\uB098\uC11C \uC11C\uBC84\uC5D0 \uC62C\uB77C\uAC04 \uB3C4\uC2DC(\uD559\uC0DD \uBCC4\uBA85 \uD3EC\uD568)\uAE4C\uC9C0 \uC9C0\uC6B0\uB824\uBA74 \uC544\uB798\uC5D0 \uC9C0\uC6B0\uAE30 \uB77C\uACE0 \uC368 \uC8FC\uC138\uC694.`)||"").trim()==="\uC9C0\uC6B0\uAE30"&&iy(),pu(),ua=!1,tn&&xr(),xe="menu",W("#ui").hidden=!0,W("#menu").hidden=!1,uu())};var Zf=performance.now(),Wc=0;function Sp(n){requestAnimationFrame(Sp);let t=(n-Zf)/1e3,e=Math.min(.05,t);if(Zf=n,!T)return;let i=Io(),s=n/1e3,r=xe==="menu";if(Wn){Wn.t+=e/1.7;let c=1-Math.pow(1-Math.min(1,Wn.t),3);_t.d=Wn.d*(2.1-1.1*c),_t.yaw=_t.yawTo=Wn.yaw+(1-c)*1.1,kn(),Ve=!0,Wn.t>=1&&(Wn=null)}else r||i&&fa&&!tn&&!Do()?(_t.yaw+=e*(r?.06:.045),_t.yawTo=_t.yaw,kn()):!tn&&(zs.yaw||zs.pitch)?(_t.yaw+=zs.yaw*e*1.5,_t.yawTo=_t.yaw,_t.pitch=vp(_t.pitch+zs.pitch*e*.8),kn(),Ve=!0):!tn&&Math.abs(_t.yawTo-_t.yaw)>.001&&(_t.yaw+=(_t.yawTo-_t.yaw)*Math.min(1,e*10),kn(),Ve=!0);if(xe==="run"){!Q||Q.host?(xi+=e*Te,xi>=4.5&&(xi=0,hu())):xi=Math.min(4.5*.98,xi+e*Te);let l=T.month+xi/4.5;if(W("#prog").style.width=W("#prog2").style.width=l/12*100+"%",xe==="run"&&ha(l,Math.max(0,Math.min(1,l>11?(l-11.1)/.6:1-l/.35))),Ti>0&&(ho-=e)<=0){Ti--,ho=.32;let u=fo[Math.random()*6|0];la(_t.tx+(Math.random()-.5)*12,5+Math.random()*3,_t.tz+(Math.random()-.5)*12,34,[u,u,fo[6]],3.2,1.6,1.3,0),Ue(180+Math.random()*80,.25,"sawtooth",.03),Ue(900+Math.random()*600,.3,"sine",.03,.05)}Te&&(zh-=e,zh<=0&&(zh=.7,IM())),CM(e*Math.min(Te,2)),t>.036?++Wc>100&&uo>0&&(Wc=0,uo--,uo===2?document.body.classList.add("lowq"):uo===1?(gn.shadowMap.enabled=!1,Yn.castShadow=!1,No.needsUpdate=!0,oa.needsUpdate=!0):(qh=.8,il())):Wc>0&&Wc--}else if(xe==="ending"){if(Hf+=e,ha(12,1),ho-=e,Ti>0&&ho<=0){Ti--,ho=.32;let c=fo[Math.random()*6|0];la(_t.tx+(Math.random()-.5)*12,4+Math.random()*2.5,_t.tz+(Math.random()-.5)*12,34,[c,c,fo[6]],3.2,1.6,1.3,0),Ue(180+Math.random()*80,.25,"sawtooth",.03),Ue(900+Math.random()*600,.3,"sine",.03,.05)}Hf>(Ti>0||Vs.length?3.4:1.8)&&Ep()}fn.uT.value=s,qi&&(qi=!1,sl(),Lo(),n-kf>3e3&&(kf=n,ji()),Q&&Q.snap&&Q.gotSim&&!Wn&&n-Q.t0>1500&&(Q.snap=0,Fs=Al={pop:H.pop,attract:H.attract,eco:H.eco,sc:{...H.sc},money:T.money},Zh(n),si.first=iu())),(pr||wo)&&Zh(n);let a=i||r||tn;if(!(a||Vs.length||ur.length||Ve||wo))return;let A=i?e*Te:a?e:0;hp(A,s),tn&&WM(e),up(s),bM(a?Math.max(e,A):e,a),SM(e),RM(e,i&&!tn),zM(),Tp(),gn.render(je,xn),Ve=!1}T=Ar("grey");H=cr(T);il();ep();tu=sp();ha(6.5,0);Lo();_t.d=22;_t.pitch=.55;_t.tx=Yh-3;_t.tz=Jh;kn();xe="menu";uu();W("#load").hidden=!0;W("#btns").hidden=!1;requestAnimationFrame(Sp);window.__eco={turn:n=>cu(n),inspect:(n,t)=>Au([n,t]),month:()=>hu(),get S(){return T},get A(){return H},get q(){return uo},apply:(n,t,e)=>{mn=n,au(t,e,!0),mn="hand"},env:(n,t)=>{ha(n,t),Ve=!0},view:_t,placeCam:()=>{kn(),Ve=!0}};var YM={apiKey:"AIzaSyDoBh4-q3hg8c0nhPeoTmxCmoFX_-_MtRk",authDomain:"tier-maker-100ae.firebaseapp.com",databaseURL:"https://tier-maker-100ae-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"tier-maker-100ae",storageBucket:"tier-maker-100ae.firebasestorage.app",messagingSenderId:"875196065987",appId:"1:875196065987:web:6c64be70e309c32d12da76"},Oh="https://www.gstatic.com/firebasejs/10.12.2/",Wf="23456789ABCDEFGHJKLMNPQRSTUVWXYZ",_o=!0,Q=null,ia=null,Co=null,Po={},qf=0,Yf="",Ki=()=>!!(Q&&!Q.host),Jf=[15087942,3112912,15902976,9323693,2071915,16743074,43176,13849600].map(n=>new Rt(n)),gi=new Ts(new ti(.96,.96).rotateX(-Pe/2),new ci({transparent:!0,opacity:.5,depthWrite:!1}),40);gi.count=0;gi.frustumCulled=!1;gi.renderOrder=3;je.add(gi);var Vh=[...Array(40)].map(()=>{let n=document.createElement("div");return n.className="peer",n.hidden=!0,W("#fx").appendChild(n),n});function Gh(n){return new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.onload=t,i.onerror=()=>e(new Error("\uD568\uAED8 \uD558\uAE30 \uC11C\uBC84\uC5D0 \uB2FF\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC774 \uC8FC\uC18C\uC5D0\uC11C\uB294 \uB9C9\uD600 \uC788\uC744 \uC218 \uC788\uC5B4\uC694.")),document.head.appendChild(i)})}function du(){return ia||(ia=(async()=>{let n=window.__FAKE_FB;n||(await Gh(Oh+"firebase-app-compat.js"),await Gh(Oh+"firebase-auth-compat.js"),await Gh(Oh+"firebase-database-compat.js"),n=window.firebase,n.apps.length||n.initializeApp(YM));let t=await n.auth().signInAnonymously();return{db:n.database(),uid:t.user.uid}})(),ia.catch(()=>{ia=null}),ia)}var wp=n=>T.t[n]==="#"?"#"+T.lv[n]:T.t[n]?T.t[n]+(T.by[n]||T.rot&&T.rot[n]!=null?"|"+(T.by[n]||""):"")+(T.rot&&T.rot[n]!=null?"|"+T.rot[n]:""):null,fu=()=>({ft:Math.round(T.fin.tax),fu:Math.round(T.fin.up),fg:Math.round(T.fin.grant),lb:Q&&Q.lockB?1:0,ld:Q&&Q.lockD?1:0,money:Math.round(T.money),year:T.year,month:T.month,lvl:T.lvl||0,mi:T.mi,peak:T.peak||0,own:T.own.join(""),pol:Object.keys(T.pol).filter(n=>T.pol[n]).join(","),mi2:T.moved.in,mo2:T.moved.out,flood:T.flood,speed:Te,hb:Date.now()}),JM=n=>String(n||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6),nl=n=>String(n||"").replace(/[<>&"'|/\\]/g,"").trim().slice(0,8),XM=/시발|씨발|씨바|시바|ㅅㅂ|ㅆㅂ|병신|ㅂㅅ|존나|졸라|좆|개새|새끼|지랄|꺼져|죽어|닥쳐|미친|바보|멍청|섹스|fuck|shit|sex|선생|쌤|샘|담임|teacher/i,jM=()=>["\uD478\uB978","\uB178\uB780","\uBE60\uB978","\uC6A9\uAC10\uD55C","\uC529\uC529\uD55C","\uC870\uC6A9\uD55C"][Math.random()*6|0]+["\uB2E4\uB78C\uC950","\uC218\uB2EC","\uCC38\uC0C8","\uACE0\uB798","\uC5EC\uC6B0","\uB450\uB8E8\uBBF8","\uB108\uAD6C\uB9AC","\uBC18\uB527\uBD88"][Math.random()*8|0].slice(0,3)+(1+Math.random()*99|0),Yc=n=>{let t=nl(n);return!t||XM.test(t.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣa-z]/gi,""))?jM():t};async function KM(n){let{db:t,uid:e}=await du(),i="";if(n){let c=(await t.ref(`city/${n}/meta`).get()).val();c&&c.owner===e&&(i=n)}if(!i)for(let c=0;c<10&&(i=Array.from({length:6},()=>Wf[Math.random()*Wf.length|0]).join(""),!!(await t.ref(`city/${i}/meta`).get()).val());c++);let s=t.ref("city/"+i);await s.child("meta").set({owner:e,name:T.name||"\uC6B0\uB9AC",kind:T.kind,sand:T.sand?1:0,created:Date.now()}),Q={code:i,host:!0,uid:e,name:"\uC120\uC0DD\uB2D8",R:s,lockB:0,lockD:0,rate:{},who:{},ban:{}},Co=Ar(T.kind).ter;let r={},a={},o={};for(let c=0;c<4356;c++){let l=wp(c);l&&(r[c]=l),T.ter[c]!==Co[c]&&(a[c]=T.ter[c]),T.res[c]&&(o[c]=T.res[c])}await s.update({tiles:r,ter:a,res:o,sim:fu(),hist:T.hist.slice(-12),acts:null,deny:null});let A=new Set;return s.child("acts").on("child_added",c=>{if(A.has(c.key))return;A.add(c.key);let l=c.val();c.ref.remove(),$M(l)}),Ip(),gr(),ji(),i}function $M(n){if(!n||!Q||!Q.host||xe!=="run")return;let t=n.x|0,e=n.y|0,i=String(n.k),s=String(n.u).replace(/[^\w-]/g,"").slice(0,40);if(!s||t!==n.x||e!==n.y||t<0||e<0||t>=66||e>=66||i!=="doze"&&i!=="turn"&&!ta(i))return;let r=c=>{let l=Q.rate[s];l&&Date.now()-(l.d||0)<900||(l&&(l.d=Date.now()),Q.R.child("deny/"+s).set({m:c,t:Date.now()}))},a=Date.now(),o=Q.rate[s]||(Q.rate[s]={t:a,n:0,z:0,d:0});if(a-o.t>1e3&&(o.t=a,o.n=0),Q.lockB||Q.ban[s])return r("\uC120\uC0DD\uB2D8\uC774 \uC7A0\uAE50 \uBA48\uCDC4\uC5B4\uC694. \uD654\uBA74\uC744 \uBD10 \uC8FC\uC138\uC694");if(i==="turn"){let c=lr(T,Ae(t,e)),l=T.by[c];return l&&l!==Yc(n.n)?r(`${l} \uCE5C\uAD6C\uAC00 \uC9C0\uC740 \uAC83\uC740 \uADF8 \uCE5C\uAD6C\uB098 \uC120\uC0DD\uB2D8\uB9CC \uB3CC\uB9B4 \uC218 \uC788\uC5B4\uC694`):a-o.z<300?void 0:(o.z=a,cu(c))}if(i==="doze"){if(Q.lockD)return r("\uC9C0\uAE08\uC740 \uC120\uC0DD\uB2D8\uB9CC \uCE58\uC6B8 \uC218 \uC788\uC5B4\uC694");if(a-o.z<800)return r("\uCE58\uC6B0\uAE30\uB294 \uCC9C\uCC9C\uD788 \uD558\uB098\uC529 \uD574\uC694");let c=lr(T,Ae(t,e)),l=T.by[c];if(l&&l!==Yc(n.n))return r(`${l} \uCE5C\uAD6C\uAC00 \uC9C0\uC740 \uAC83\uC740 \uADF8 \uCE5C\uAD6C\uB098 \uC120\uC0DD\uB2D8\uB9CC \uCE58\uC6B8 \uC218 \uC788\uC5B4\uC694`);o.z=a}else if((o.n+=St[i].drag?.3:1)>8)return r("\uC870\uAE08 \uCC9C\uCC9C\uD788 \uC9C0\uC5B4\uC694");let A=Oc(T,i,t,e);if(A)return r(A);if(i!=="doze"){let c=Vc(T,i,Ae(t,e));if(a-(o.st||0)>2e4&&(o.st=a,o.sp=0,o.cap=Math.max(400,T.money*.4)),o.sp+c>o.cap)return r("\uD63C\uC790 \uB108\uBB34 \uB9CE\uC774 \uC37C\uC5B4\uC694. \uC870\uAE08 \uC788\uB2E4\uAC00 \uC9C0\uC5B4\uC694");o.sp+=c}isFinite(T.money)&&(Q.lastU=s,gp(i,t,e,Yc(n.n)),i!=="doze"&&(Q.who[Ae(t,e)]=s))}function $i(n){if(!Q||!Q.host)return;let t={sim:fu()};for(let e of n)t["tiles/"+e]=wp(e),t["ter/"+e]=T.ter[e]===Co[e]?null:T.ter[e],t["res/"+e]=T.res[e]||null;Q.R.update(t)}function ty(){if(!Q||!Q.host)return;let n={};for(let t of H.homes)T.res[t]&&(n[t]=T.res[t]);Q.R.update({res:n,sim:fu()}),T.month===0&&Q.R.child("hist").set(T.hist.slice(-12))}async function ey(n,t){let e=JM(n),i=Yc(t);if(e.length<6)throw new Error("\uCF54\uB4DC \uC5EC\uC12F \uAE00\uC790\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694");let{db:s,uid:r}=await du(),a=s.ref("city/"+e),o=(await a.child("meta").get()).val();if(!o)throw new Error("\uADF8 \uCF54\uB4DC\uC758 \uB3C4\uC2DC\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694");let A=Ar(o.kind==="blank"?"blank":"grey");Co=A.ter.slice(),A.t.fill(0),A.res.fill(0),A.lv.fill(0),A.name=nl(o.name)||"\uC6B0\uB9AC",A.sand=o.sand?1:0,A.sand&&A.own.fill(1),Q={code:e,host:!1,uid:r,name:i,R:a,snap:1,t0:performance.now()},da(A,0),dr||W("#snd").click();let c=(u,h)=>{let d=+u;if(!(d>=0&&d<4356)||!Q)return;let g=T.t[d];if(T.t[d]=0,T.lv[d]=0,delete T.by[d],T.rot&&delete T.rot[d],h){let _=String(h);if(_[0]==="#")T.t[d]="#",T.lv[d]=Math.max(0,Math.min(4355,+_.slice(1)|0));else{let[p,f,y]=_.split("|");ta(p)&&(T.t[d]=p,f&&(T.by[d]=nl(f)),y!==void 0&&y!==""&&((T.rot=T.rot||{})[d]=+y&3),g!==p&&performance.now()-Q.t0>2500&&(Hs[d]=performance.now(),f===Q.name&&Ue(520,.05,"triangle",.03)))}}qi=!0},l=a.child("tiles");l.on("child_added",u=>c(u.key,u.val())),l.on("child_changed",u=>c(u.key,u.val())),l.on("child_removed",u=>c(u.key,null)),a.child("ter").on("value",u=>{let h=u.val()||{};for(let d=0;d<4356;d++)T.ter[d]=Co[d];for(let d in h)T.ter[d]=+h[d]==2?2:0;qi=!0}),a.child("res").on("value",u=>{let h=u.val()||{};T.res.fill(0);for(let d in h)T.res[d]=Math.max(0,+h[d]|0);qi=!0}),a.child("hist").on("value",u=>{let h=u.val();Array.isArray(h)&&(T.hist=h.filter(Boolean))}),a.child("sim").on("value",u=>{let h=u.val();if(!h){Q&&Q.gotSim&&ee("\uC120\uC0DD\uB2D8\uC774 \uB3C4\uC2DC\uB97C \uB2EB\uC558\uC5B4\uC694. \uC218\uC5C5\uC774 \uB05D\uB0AC\uC5B4\uC694.","warn",2e4);return}let d=T.year,g=T.month;for(Object.assign(T,{money:+h.money||0,year:+h.year||1,month:+h.month||0,lvl:+h.lvl||0,mi:+h.mi||0,peak:+h.peak||0,flood:+h.flood||0,moved:{in:+h.mi2||0,out:+h.mo2||0},fin:{tax:+h.ft||0,up:+h.fu||0,grant:+h.fg||0}}),Q.lockB=+h.lb||0,Q.lockD=+h.ld||0,Q.gotSim=1,gr(),T.own=String(h.own||"").split("").map(_=>+_?1:0);T.own.length<9;)T.own.push(0);T.pol={},String(h.pol||"").split(",").forEach(_=>{ii[_]&&(T.pol[_]=1)}),Te=+h.speed||0,Q.hb=+h.hb||0,(T.month!==g||T.year!==d)&&(xi=0),Qs(),qi=!0}),a.child("deny/"+r).on("value",u=>{let h=u.val();h&&h.m&&Date.now()-h.t<8e3&&(ee(String(h.m).slice(0,60),"warn"),Ue(160,.12,"square",.04))}),Ip(),gr()}var Xf=0;function ny(n,t,e){if(Q.lockB)return ee("\uC120\uC0DD\uB2D8\uC774 \uC7A0\uAE50 \uBA48\uCDC4\uC5B4\uC694. \uD654\uBA74\uC744 \uBD10 \uC8FC\uC138\uC694","warn");if(n==="doze"&&Q.lockD)return ee("\uC9C0\uAE08\uC740 \uC120\uC0DD\uB2D8\uB9CC \uCE58\uC6B8 \uC218 \uC788\uC5B4\uC694","warn");if(n==="doze"){let i=performance.now();if(i-Xf<800)return;Xf=i,Q.R.child("acts").push({u:Q.uid,n:Q.name,k:n,x:t,y:e});return}Eo.length<60&&!Eo.some(i=>i.x===t&&i.y===e)&&Eo.push({u:Q.uid,n:Q.name,k:n,x:t,y:e})}var Eo=[];setInterval(()=>{if(!Q||Q.host){Eo.length=0;return}let n=Eo.shift();n&&Q.R.child("acts").push(n)},70);async function iy(){if(!Q||!Q.host)return;let n=Q.R;try{await n.update({tiles:null,ter:null,res:null,sim:null,hist:null,deny:null,acts:null}),await n.child("meta").remove()}catch{}}W("#info").addEventListener("click",n=>{let t=n.target.closest(".ban");if(!t||!Q||!Q.host)return;let e=t.dataset.u;Q.ban[e]=Q.ban[e]?0:1,Q.R.child("deny/"+e).set({m:Q.ban[e]?"\uC120\uC0DD\uB2D8\uC774 \uC7A0\uAE50 \uBA48\uCDC4\uC5B4\uC694. \uC120\uC0DD\uB2D8 \uB9D0\uC500\uC744 \uB4E4\uC5B4\uC694":"\uB2E4\uC2DC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694",t:Date.now()}),ee(Q.ban[e]?"\uADF8 \uCE5C\uAD6C\uC758 \uC9D3\uAE30\uB97C \uBA48\uCDC4\uC5B4\uC694. \uAC19\uC740 \uB2E8\uCD94\uB85C \uB2E4\uC2DC \uD480 \uC218 \uC788\uC5B4\uC694.":"\uADF8 \uCE5C\uAD6C\uAC00 \uB2E4\uC2DC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694"),W("#info").hidden=!0});function Ip(){let n=Q.R.child("cur/"+Q.uid);n.onDisconnect().remove(),n.set({n:Q.name,x:-1,y:-1,h:Q.host?1:0}),Q.R.child("cur").on("value",t=>{Po=t.val()||{},Ve=!0,gr()})}function sy(n){if(!Q)return;let t=n?n[0]+","+n[1]+","+mn:"",e=performance.now();t===Yf||e-qf<250||(qf=e,Yf=t,Q.R.child("cur/"+Q.uid).set({n:Q.name,x:n?n[0]:-1,y:n?n[1]:-1,k:mn,h:Q.host?1:0}))}function Tp(){let n=0;if(Q)for(let t in Po){let e=Po[t];if(t===Q.uid||!e||e.x<0||e.x>=66||e.y<0||e.y>=66||n>=40)continue;let i=ta(e.k)&&St[e.k].size===2?.5:0,s=Jf[(t.charCodeAt(0)+t.charCodeAt(t.length-1))%Jf.length];Qe.set(re(e.x|0)+i,.065,re(e.y|0)+i),Ji.identity(),Xi.set(i?2:1,1,i?2:1),Yi.compose(Qe,Ji,Xi),gi.setMatrixAt(n,Yi),gi.setColorAt(n,s);let r=Vh[n];Qe.project(xn);let a=Qe.z>1||!!tn||!_o,o=nl(e.n)+(ta(e.k)?" \xB7 "+St[e.k].n:""),A=`translate(${Math.round((Qe.x+1)/2*innerWidth)}px,${Math.round((1-Qe.y)/2*innerHeight)}px) translate(-50%,-150%)`;r.hidden!==a&&(r.hidden=a),r._x!==o&&(r._x=o,r.textContent=o,r.style.background="#"+s.getHexString()),r._f!==A&&(r._f=A,r.style.transform=A),n++}for(let t=n;t<40;t++)Vh[t].hidden||(Vh[t].hidden=!0);!n&&!gi.count||(gi.visible=_o,gi.count=n,gi.instanceMatrix.needsUpdate=!0,gi.instanceColor&&(gi.instanceColor.needsUpdate=!0))}function gr(){let n=W("#room");if(n.hidden=!Q,W("#tagb").hidden=!Q,!Q)return;let t=Object.keys(Po);W("#roomcode").textContent=Q.code,W("#roomn").textContent=!Q.host&&Q.lockB?"\uC120\uC0DD\uB2D8\uC774 \uC9D3\uAE30\uB97C \uBA48\uCDC4\uC5B4\uC694":`${t.length}\uBA85 \uC811\uC18D`+(Q.host?" \xB7 \uC120\uC0DD\uB2D8 \uD654\uBA74":` \xB7 ${Q.name}`+(Q.lockD?" \xB7 \uCE58\uC6B0\uAE30 \uC7A0\uAE40":"")),document.body.classList.toggle("guest",!Q.host),W("#roomctl").hidden=!Q.host,W("#lkb").textContent=Q.lockB?"\uD559\uC0DD \uC9D3\uAE30 \uB2E4\uC2DC \uCF1C\uAE30":"\uD559\uC0DD \uC9D3\uAE30 \uBA48\uCD94\uAE30",W("#lkb").classList.toggle("on",!!Q.lockB),W("#lkd").textContent=Q.lockD?"\uD559\uC0DD \uCE58\uC6B0\uAE30 \uD480\uAE30":"\uD559\uC0DD \uCE58\uC6B0\uAE30 \uC7A0\uADF8\uAE30",W("#lkd").classList.toggle("on",!!Q.lockD)}W("#lkb").onclick=()=>{!Q||!Q.host||(Q.lockB=Q.lockB?0:1,gr(),$i([]),ee(Q.lockB?"\uD559\uC0DD\uB4E4\uC758 \uC9D3\uAE30\uB97C \uBA48\uCDC4\uC5B4\uC694. \uC124\uBA85\uD560 \uB54C \uC4F0\uC138\uC694.":"\uD559\uC0DD\uB4E4\uC774 \uB2E4\uC2DC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694"))};W("#lkd").onclick=()=>{!Q||!Q.host||(Q.lockD=Q.lockD?0:1,gr(),$i([]),ee(Q.lockD?"\uC774\uC81C \uCE58\uC6B0\uAE30\uB294 \uC120\uC0DD\uB2D8\uB9CC \uD560 \uC218 \uC788\uC5B4\uC694":"\uD559\uC0DD\uB4E4\uB3C4 \uCE58\uC6B8 \uC218 \uC788\uC5B4\uC694"))};W("#tagb").onclick=()=>{_o=!_o,W("#tagb").textContent=_o?"\uC774\uB984\uD45C \uB044\uAE30":"\uC774\uB984\uD45C \uCF1C\uAE30",Ve=!0};setInterval(()=>{!document.hidden||!T||!Q||!Q.host||xe!=="run"||(qi&&(qi=!1,sl()),Te&&(xi+=Math.min(Te,3),xi>=4.5&&(xi=0,hu())))},1e3);function pu(){if(Q){try{Q.R.child("cur/"+Q.uid).remove();for(let n of["tiles","ter","res","sim","hist","cur","acts","deny/"+Q.uid])Q.R.child(n).off()}catch{}Q=null,Po={},Tp(),gr(),document.body.classList.remove("guest")}}setInterval(()=>{Ki()&&Q.hb&&Date.now()-Q.hb>4e4?W("#roomn").textContent="\uC120\uC0DD\uB2D8 \uD654\uBA74\uACFC \uB04A\uACBC\uC5B4\uC694":Q&&Q.host&&xe==="run"&&Q.R.child("sim/hb").set(Date.now())},1e4);var Rp=n=>{W("#neterr").textContent=n&&n.message||"\uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694",W("#neterr").hidden=!1};async function Cp(n){W("#neterr").hidden=!0,W("#mk").disabled=W("#mkc").disabled=!0;try{await du(),ua=!0,n?da(n,0):da(Ar("grey"),1);let t=await KM(n&&n.code);ee((n&&n.code&&n.code!==t?"\uCF54\uB4DC\uAC00 \uBC14\uB00C\uC5C8\uC5B4\uC694. \uD559\uC0DD\uB4E4\uC5D0\uAC8C \uC0C8 \uCF54\uB4DC\uB97C \uC54C\uB824 \uC8FC\uC138\uC694. ":"\uD568\uAED8 \uD560 \uB3C4\uC2DC\uB97C \uC5F4\uC5C8\uC5B4\uC694. ")+`\uCF54\uB4DC\uB294 ${t}\uC608\uC694. \uD559\uC0DD\uB4E4\uC774 \uB4E4\uC5B4\uC624\uBA74 \uC704\uC758 \uC7AC\uC0DD\uC744 \uB20C\uB7EC\uC694.`,"",12e3)}catch(t){pu(),ua=!1,Rp(t),xe!=="menu"&&(xe="menu",W("#ui").hidden=!0,W("#menu").hidden=!1,uu())}W("#mk").disabled=W("#mkc").disabled=!1}W("#mk").onclick=()=>{Ro(1)&&!confirm("\uD568\uAED8 \uD558\uB358 \uB3C4\uC2DC\uAC00 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4\uC694. \uC0C8\uB85C \uC5F4\uBA74 \uADF8 \uB3C4\uC2DC\uB294 \uC9C0\uC6CC\uC838\uC694. \uC0C8\uB85C \uC5F4\uAE4C\uC694?")||Cp(null)};W("#mkc").onclick=()=>{let n=Ro(1);n&&Cp(n)};W("#jgo").onclick=async()=>{W("#neterr").hidden=!0,W("#jgo").disabled=!0;try{await ey(W("#jcode").value,W("#jname").value),ee("\uB3C4\uC2DC\uC5D0 \uB4E4\uC5B4\uC654\uC5B4\uC694. \uC9C0\uC744 \uAC83\uC744 \uACE0\uB974\uACE0 \uB545\uC744 \uB20C\uB7EC\uC694.")}catch(n){pu(),Rp(n)}W("#jgo").disabled=!1};{let n=/[?&#]code=([A-Za-z0-9]{6})/.exec(location.href);n&&(W("#jcode").value=n[1].toUpperCase())}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
