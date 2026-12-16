(()=>{var Vu=0,Fl=1,Gu=2;var tr=1,ku=2,Hr=3,Ls=0,wn=1,Fi=2,er=0,Qr=1,zl=2,Ol=3,Vl=4,Hu=5;var nr=100,Qu=101,Zu=102,Wu=103,qu=104,Yu=200,Ju=201,Xu=202,ju=203,Gl=204,kl=205,Ku=206,$u=207,td=208,ed=209,nd=210,id=211,sd=212,rd=213,ad=214,aA=0,oA=1,AA=2,Nr=3,cA=4,lA=5,hA=6,uA=7,FA=0,od=1,Ad=2,zi=0,Hl=1,Ql=2,Zl=3,qa=4,Wl=5,ql=6,Yl=7;var Jl=300,ir=301,Zr=302,zA=303,OA=304,dA=1e3,Pi=1001,fA=1002,En=1003,cd=1004;var Ya=1005;var On=1006,VA=1007;var As=1008;var Zn=1009,Xl=1010,jl=1011,Wr=1012,GA=1013,Ei=1014,li=1015,bi=1016,kA=1017,HA=1018,sr=1020,Kl=35902,$l=35899,th=1021,eh=1022,Si=1023,rs=1026,cs=1027,QA=1028,ZA=1029,Ds=1030,WA=1031;var qA=1033,Ja=33776,Xa=33777,ja=33778,Ka=33779,YA=35840,JA=35841,XA=35842,jA=35843,KA=36196,$A=37492,tc=37496,ec=37488,nc=37489,$a=37490,ic=37491,sc=37808,rc=37809,ac=37810,oc=37811,Ac=37812,cc=37813,lc=37814,hc=37815,uc=37816,dc=37817,fc=37818,pc=37819,mc=37820,gc=37821,xc=36492,vc=36494,Mc=36495,yc=36283,_c=36284,to=36285,Ec=36286;var wa=2300,pA=2301,sA=2302,Rl=2303,Cl=2400,Pl=2401,Nl=2402;var ld=3200;var bc=0,hd=1,ls="",Xn="srgb",Ia="srgb-linear",Ta="linear",Ee="srgb";var rA=7680;var ud=519,dd=512,fd=513,pd=514,nh=515,md=516,gd=517,ih=518,sh=519,xd=35044,Sc=35048;var rh="300 es",oi=2e3,Lr=2001;function Ip(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Tp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ra(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vd(){let n=Ra("canvas");return n.style.display="block",n}var du={},Dr=null;function ah(...n){let t="THREE."+n.shift();Dr?Dr("log",t,...n):console.log(t,...n)}function Md(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function jt(...n){n=Md(n);let t="THREE."+n.shift();if(Dr)Dr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function te(...n){n=Md(n);let t="THREE."+n.shift();if(Dr)Dr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Sa(...n){let t=n.join(" ");t in du||(du[t]=!0,jt(...n))}function yd(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var _d={[aA]:aA,[AA]:hA,[cA]:cA,[Nr]:lA,[oA]:oA,[hA]:AA,[uA]:uA,[lA]:Nr},Ni=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ol=Math.PI/180,mA=180/Math.PI;function eo(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[t&255]+Pn[t>>8&255]+"-"+Pn[t>>16&15|64]+Pn[t>>24&255]+"-"+Pn[e&63|128]+Pn[e>>8&255]+"-"+Pn[e>>16&255]+Pn[e>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function ge(n,t,e){return Math.max(t,Math.min(e,n))}function Rp(n,t){return(n%t+t)%t}function Al(n,t,e){return(1-e)*n+e*t}function Ed(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function oh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Cp(n,t){if(t.constructor===Float32Array)return n;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Pp(n,t){if(t.constructor===Float32Array)return n;let e=oh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ce=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let A=i[s+0],c=i[s+1],l=i[s+2],u=i[s+3],h=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||A!==h||c!==d||l!==g){let p=A*h+c*d+l*g+u*_;p<0&&(h=-h,d=-d,g=-g,_=-_,p=-p);let f=1-o;if(p<.9995){let y=Math.acos(p),I=Math.sin(y);f=Math.sin(f*y)/I,o=Math.sin(o*y)/I,A=A*f+h*o,c=c*f+d*o,l=l*f+g*o,u=u*f+_*o}else{A=A*f+h*o,c=c*f+d*o,l=l*f+g*o,u=u*f+_*o;let y=1/Math.sqrt(A*A+c*c+l*l+u*u);A*=y,c*=y,l*=y,u*=y}}t[e]=A,t[e+1]=c,t[e+2]=l,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],A=i[s+1],c=i[s+2],l=i[s+3],u=r[a],h=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+l*u+A*d-c*h,t[e+1]=A*g+l*h+c*u-o*d,t[e+2]=c*g+l*d+o*h-A*u,t[e+3]=l*g-o*u-A*h-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,A=Math.sin,c=o(i/2),l=o(s/2),u=o(r/2),h=A(i/2),d=A(s/2),g=A(r/2);switch(a){case"XYZ":this._x=h*l*u+c*d*g,this._y=c*d*u-h*l*g,this._z=c*l*g+h*d*u,this._w=c*l*u-h*d*g;break;case"YXZ":this._x=h*l*u+c*d*g,this._y=c*d*u-h*l*g,this._z=c*l*g-h*d*u,this._w=c*l*u+h*d*g;break;case"ZXY":this._x=h*l*u-c*d*g,this._y=c*d*u+h*l*g,this._z=c*l*g+h*d*u,this._w=c*l*u-h*d*g;break;case"ZYX":this._x=h*l*u-c*d*g,this._y=c*d*u+h*l*g,this._z=c*l*g-h*d*u,this._w=c*l*u+h*d*g;break;case"YZX":this._x=h*l*u+c*d*g,this._y=c*d*u+h*l*g,this._z=c*l*g-h*d*u,this._w=c*l*u-h*d*g;break;case"XZY":this._x=h*l*u-c*d*g,this._y=c*d*u-h*l*g,this._z=c*l*g+h*d*u,this._w=c*l*u+h*d*g;break;default:jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],A=e[9],c=e[2],l=e[6],u=e[10],h=i+o+u;if(h>0){let d=.5/Math.sqrt(h+1);this._w=.25/d,this._x=(l-A)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(l-A)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(A+l)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(A+l)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,A=e._y,c=e._z,l=e._w;return this._x=i*l+a*o+s*c-r*A,this._y=s*l+a*A+r*o-i*c,this._z=r*l+a*c+i*A-s*o,this._w=a*l-i*o-s*A-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let A=1-e;if(o<.9995){let c=Math.acos(o),l=Math.sin(c);A=Math.sin(A*c)/l,e=Math.sin(e*c)/l,this._x=this._x*A+i*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+a*e,this._onChangeCallback()}else this._x=this._x*A+i*e,this._y=this._y*A+s*e,this._z=this._z*A+r*e,this._w=this._w*A+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,A=t.w,c=2*(a*s-o*i),l=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+A*c+a*u-o*l,this.y=i+A*l+o*c-r*u,this.z=s+A*u+r*l-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,A=e.z;return this.x=s*A-r*o,this.y=r*a-i*A,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return cl.copy(this).projectOnVector(t),this.sub(cl)}reflect(t){return this.sub(cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ge(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},cl=new k,fu=new Ai,ie=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,A,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,A,c)}set(t,e,i,s,r,a,o,A,c){let l=this.elements;return l[0]=t,l[1]=s,l[2]=o,l[3]=e,l[4]=r,l[5]=A,l[6]=i,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],A=i[6],c=i[1],l=i[4],u=i[7],h=i[2],d=i[5],g=i[8],_=s[0],p=s[3],f=s[6],y=s[1],I=s[4],E=s[7],T=s[2],S=s[5],m=s[8];return r[0]=a*_+o*y+A*T,r[3]=a*p+o*I+A*S,r[6]=a*f+o*E+A*m,r[1]=c*_+l*y+u*T,r[4]=c*p+l*I+u*S,r[7]=c*f+l*E+u*m,r[2]=h*_+d*y+g*T,r[5]=h*p+d*I+g*S,r[8]=h*f+d*E+g*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],A=t[6],c=t[7],l=t[8];return e*a*l-e*o*c-i*r*l+i*o*A+s*r*c-s*a*A}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],A=t[6],c=t[7],l=t[8],u=l*a-o*c,h=o*A-l*r,d=c*r-a*A,g=e*u+i*h+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-l*i)*_,t[2]=(o*i-s*a)*_,t[3]=h*_,t[4]=(l*e-s*A)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*A-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let A=Math.cos(r),c=Math.sin(r);return this.set(i*A,i*c,-i*(A*a+c*o)+a+t,-s*c,s*A,-s*(-c*a+A*o)+o+e,0,0,1),this}scale(t,e){return Sa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ll.makeScale(t,e)),this}rotate(t){return Sa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ll.makeRotation(-t)),this}translate(t,e){return Sa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ll.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ll=new ie,pu=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mu=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Np(){let n={enabled:!0,workingColorSpace:Ia,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ee&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ee&&(s.r=Pr(s.r),s.g=Pr(s.g),s.b=Pr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ls?Ta:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ia]:{primaries:t,whitePoint:i,transfer:Ta,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xn},outputColorSpaceConfig:{drawingBufferColorSpace:Xn}},[Xn]:{primaries:t,whitePoint:i,transfer:Ee,toXYZ:pu,fromXYZ:mu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xn}}}),n}var pe=Np();function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Pr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var gr,gA=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{gr===void 0&&(gr=Ra("canvas")),gr.width=t.width,gr.height=t.height;let s=gr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=gr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ra("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ss(e[i]/255)*255):e[i]=ss(e[i]);return{data:e,width:t.width,height:t.height}}else return jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lp=0,Br=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=eo(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(hl(s[a].image)):r.push(hl(s[a]))}else r=hl(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function hl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gA.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(jt("Texture: Unable to serialize Texture."),{})}var Dp=0,ul=new k,Qn=class n extends Ni{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Pi,s=Pi,r=On,a=As,o=Si,A=Zn,c=n.DEFAULT_ANISOTROPY,l=ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=eo(),this.name="",this.source=new Br(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=A,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ul).x}get height(){return this.source.getSize(ul).y}get depth(){return this.source.getSize(ul).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case dA:t.x=t.x-Math.floor(t.x);break;case Pi:t.x=t.x<0?0:1;break;case fA:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case dA:t.y=t.y-Math.floor(t.y);break;case Pi:t.y=t.y<0?0:1;break;case fA:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qn.DEFAULT_IMAGE=null;Qn.DEFAULT_MAPPING=Jl;Qn.DEFAULT_ANISOTROPY=1;var Ge=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,A=t.elements,c=A[0],l=A[4],u=A[8],h=A[1],d=A[5],g=A[9],_=A[2],p=A[6],f=A[10];if(Math.abs(l-h)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(l+h)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(c+1)/2,E=(d+1)/2,T=(f+1)/2,S=(l+h)/4,m=(u+_)/4,b=(g+p)/4;return I>E&&I>T?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=S/i,r=m/i):E>T?E<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),i=S/s,r=b/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=m/r,s=b/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(h-l)*(h-l));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(h-l)/y,this.w=Math.acos((c+d+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ge(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},xA=class extends Ni{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Qn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:On,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Br(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kn=class extends xA{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ca=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vA=class extends Qn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=En,this.minFilter=En,this.wrapR=Pi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var be=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,A,c,l,u,h,d,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,A,c,l,u,h,d,g,_,p)}set(t,e,i,s,r,a,o,A,c,l,u,h,d,g,_,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=A,f[2]=c,f[6]=l,f[10]=u,f[14]=h,f[3]=d,f[7]=g,f[11]=_,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/xr.setFromMatrixColumn(t,0).length(),r=1/xr.setFromMatrixColumn(t,1).length(),a=1/xr.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),A=Math.cos(s),c=Math.sin(s),l=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let h=a*l,d=a*u,g=o*l,_=o*u;e[0]=A*l,e[4]=-A*u,e[8]=c,e[1]=d+g*c,e[5]=h-_*c,e[9]=-o*A,e[2]=_-h*c,e[6]=g+d*c,e[10]=a*A}else if(t.order==="YXZ"){let h=A*l,d=A*u,g=c*l,_=c*u;e[0]=h+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*l,e[9]=-o,e[2]=d*o-g,e[6]=_+h*o,e[10]=a*A}else if(t.order==="ZXY"){let h=A*l,d=A*u,g=c*l,_=c*u;e[0]=h-_*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*l,e[9]=_-h*o,e[2]=-a*c,e[6]=o,e[10]=a*A}else if(t.order==="ZYX"){let h=a*l,d=a*u,g=o*l,_=o*u;e[0]=A*l,e[4]=g*c-d,e[8]=h*c+_,e[1]=A*u,e[5]=_*c+h,e[9]=d*c-g,e[2]=-c,e[6]=o*A,e[10]=a*A}else if(t.order==="YZX"){let h=a*A,d=a*c,g=o*A,_=o*c;e[0]=A*l,e[4]=_-h*u,e[8]=g*u+d,e[1]=u,e[5]=a*l,e[9]=-o*l,e[2]=-c*l,e[6]=d*u+g,e[10]=h-_*u}else if(t.order==="XZY"){let h=a*A,d=a*c,g=o*A,_=o*c;e[0]=A*l,e[4]=-u,e[8]=c*l,e[1]=h*u+_,e[5]=a*l,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*l,e[10]=_*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Bp,t,Up)}lookAt(t,e,i){let s=this.elements;return Yn.subVectors(t,e),Yn.lengthSq()===0&&(Yn.z=1),Yn.normalize(),Ms.crossVectors(i,Yn),Ms.lengthSq()===0&&(Math.abs(i.z)===1?Yn.x+=1e-4:Yn.z+=1e-4,Yn.normalize(),Ms.crossVectors(i,Yn)),Ms.normalize(),Fo.crossVectors(Yn,Ms),s[0]=Ms.x,s[4]=Fo.x,s[8]=Yn.x,s[1]=Ms.y,s[5]=Fo.y,s[9]=Yn.y,s[2]=Ms.z,s[6]=Fo.z,s[10]=Yn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],A=i[8],c=i[12],l=i[1],u=i[5],h=i[9],d=i[13],g=i[2],_=i[6],p=i[10],f=i[14],y=i[3],I=i[7],E=i[11],T=i[15],S=s[0],m=s[4],b=s[8],U=s[12],L=s[1],z=s[5],V=s[9],J=s[13],R=s[2],q=s[6],j=s[10],Q=s[14],rt=s[3],Y=s[7],it=s[11],at=s[15];return r[0]=a*S+o*L+A*R+c*rt,r[4]=a*m+o*z+A*q+c*Y,r[8]=a*b+o*V+A*j+c*it,r[12]=a*U+o*J+A*Q+c*at,r[1]=l*S+u*L+h*R+d*rt,r[5]=l*m+u*z+h*q+d*Y,r[9]=l*b+u*V+h*j+d*it,r[13]=l*U+u*J+h*Q+d*at,r[2]=g*S+_*L+p*R+f*rt,r[6]=g*m+_*z+p*q+f*Y,r[10]=g*b+_*V+p*j+f*it,r[14]=g*U+_*J+p*Q+f*at,r[3]=y*S+I*L+E*R+T*rt,r[7]=y*m+I*z+E*q+T*Y,r[11]=y*b+I*V+E*j+T*it,r[15]=y*U+I*J+E*Q+T*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],A=t[9],c=t[13],l=t[2],u=t[6],h=t[10],d=t[14],g=t[3],_=t[7],p=t[11],f=t[15],y=A*d-c*h,I=o*d-c*u,E=o*h-A*u,T=a*d-c*l,S=a*h-A*l,m=a*u-o*l;return e*(_*y-p*I+f*E)-i*(g*y-p*T+f*S)+s*(g*I-_*T+f*m)-r*(g*E-_*S+p*m)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],A=t[2],c=t[6],l=t[10];return e*(a*l-o*c)-i*(r*l-o*A)+s*(r*c-a*A)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],A=t[6],c=t[7],l=t[8],u=t[9],h=t[10],d=t[11],g=t[12],_=t[13],p=t[14],f=t[15],y=e*o-i*a,I=e*A-s*a,E=e*c-r*a,T=i*A-s*o,S=i*c-r*o,m=s*c-r*A,b=l*_-u*g,U=l*p-h*g,L=l*f-d*g,z=u*p-h*_,V=u*f-d*_,J=h*f-d*p,R=y*J-I*V+E*z+T*L-S*U+m*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/R;return t[0]=(o*J-A*V+c*z)*q,t[1]=(s*V-i*J-r*z)*q,t[2]=(_*m-p*S+f*T)*q,t[3]=(h*S-u*m-d*T)*q,t[4]=(A*L-a*J-c*U)*q,t[5]=(e*J-s*L+r*U)*q,t[6]=(p*E-g*m-f*I)*q,t[7]=(l*m-h*E+d*I)*q,t[8]=(a*V-o*L+c*b)*q,t[9]=(i*L-e*V-r*b)*q,t[10]=(g*S-_*E+f*y)*q,t[11]=(u*E-l*S-d*y)*q,t[12]=(o*U-a*z-A*b)*q,t[13]=(e*z-i*U+s*b)*q,t[14]=(_*I-g*T-p*y)*q,t[15]=(l*T-u*I+h*y)*q,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,A=t.z,c=r*a,l=r*o;return this.set(c*a+i,c*o-s*A,c*A+s*o,0,c*o+s*A,l*o+i,l*A-s*a,0,c*A-s*o,l*A+s*a,r*A*A+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,A=e._w,c=r+r,l=a+a,u=o+o,h=r*c,d=r*l,g=r*u,_=a*l,p=a*u,f=o*u,y=A*c,I=A*l,E=A*u,T=i.x,S=i.y,m=i.z;return s[0]=(1-(_+f))*T,s[1]=(d+E)*T,s[2]=(g-I)*T,s[3]=0,s[4]=(d-E)*S,s[5]=(1-(h+f))*S,s[6]=(p+y)*S,s[7]=0,s[8]=(g+I)*m,s[9]=(p-y)*m,s[10]=(1-(h+_))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=xr.set(s[0],s[1],s[2]).length(),o=xr.set(s[4],s[5],s[6]).length(),A=xr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mi.copy(this);let c=1/a,l=1/o,u=1/A;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=l,Mi.elements[5]*=l,Mi.elements[6]*=l,Mi.elements[8]*=u,Mi.elements[9]*=u,Mi.elements[10]*=u,e.setFromRotationMatrix(Mi),i.x=a,i.y=o,i.z=A,this}makePerspective(t,e,i,s,r,a,o=oi,A=!1){let c=this.elements,l=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),d=(i+s)/(i-s),g,_;if(A)g=r/(a-r),_=a*r/(a-r);else if(o===oi)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Lr)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=oi,A=!1){let c=this.elements,l=2/(e-t),u=2/(i-s),h=-(e+t)/(e-t),d=-(i+s)/(i-s),g,_;if(A)g=1/(a-r),_=a/(a-r);else if(o===oi)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Lr)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},xr=new k,Mi=new be,Bp=new k(0,0,0),Up=new k(1,1,1),Ms=new k,Fo=new k,Yn=new k,gu=new be,xu=new Ai,as=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],A=s[1],c=s[5],l=s[9],u=s[2],h=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(A,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(A,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,d),this._z=Math.atan2(A,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-l,d),this._y=0);break;default:jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return gu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};as.DEFAULT_ORDER="XYZ";var Ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fp=0,vu=new k,vr=new Ai,$i=new be,zo=new k,va=new k,zp=new k,Op=new Ai,Mu=new k(1,0,0),yu=new k(0,1,0),_u=new k(0,0,1),Eu={type:"added"},Vp={type:"removed"},Mr={type:"childadded",child:null},dl={type:"childremoved",child:null},Dn=class n extends Ni{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new as,i=new Ai,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new be},normalMatrix:{value:new ie}}),this.matrix=new be,this.matrixWorld=new be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.multiply(vr),this}rotateOnWorldAxis(t,e){return vr.setFromAxisAngle(t,e),this.quaternion.premultiply(vr),this}rotateX(t){return this.rotateOnAxis(Mu,t)}rotateY(t){return this.rotateOnAxis(yu,t)}rotateZ(t){return this.rotateOnAxis(_u,t)}translateOnAxis(t,e){return vu.copy(t).applyQuaternion(this.quaternion),this.position.add(vu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mu,t)}translateY(t){return this.translateOnAxis(yu,t)}translateZ(t){return this.translateOnAxis(_u,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zo.copy(t):zo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(va,zo,this.up):$i.lookAt(zo,va,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),vr.setFromRotationMatrix($i),this.quaternion.premultiply(vr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eu),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vp),dl.child=t,this.dispatchEvent(dl),dl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eu),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,t,zp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,Op,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,A){return o[A.uuid]===void 0&&(o[A.uuid]=A.toJSON(t)),A.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let A=o.shapes;if(Array.isArray(A))for(let c=0,l=A.length;c<l;c++){let u=A[c];r(t.shapes,u)}else r(t.shapes,A)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let A=0,c=this.material.length;A<c;A++)o.push(r(t.materials,this.material[A]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let A=this.animations[o];s.animations.push(r(t.animations,A))}}if(e){let o=a(t.geometries),A=a(t.materials),c=a(t.textures),l=a(t.images),u=a(t.shapes),h=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),A.length>0&&(i.materials=A),c.length>0&&(i.textures=c),l.length>0&&(i.images=l),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let A=[];for(let c in o){let l=o[c];delete l.metadata,A.push(l)}return A}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Dn.DEFAULT_UP=new k(0,1,0);Dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var js=class extends Dn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gp={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new js,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new js,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new js,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,A=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),f=this._getHandJoint(c,_);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=l.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&h>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else A!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(A.matrix.fromArray(r.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,r.linearVelocity?(A.hasLinearVelocity=!0,A.linearVelocity.copy(r.linearVelocity)):A.hasLinearVelocity=!1,r.angularVelocity?(A.hasAngularVelocity=!0,A.angularVelocity.copy(r.angularVelocity)):A.hasAngularVelocity=!1,A.eventsEnabled&&A.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gp)))}return o!==null&&(o.visible=s!==null),A!==null&&(A.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new js;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ys={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function fl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,pe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=pe.workingColorSpace){return this.r=t,this.g=e,this.b=i,pe.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=pe.workingColorSpace){if(t=Rp(t,1),e=ge(e,0,1),i=ge(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=fl(a,r,t+1/3),this.g=fl(a,r,t),this.b=fl(a,r,t-1/3)}return pe.colorSpaceToWorking(this,s),this}setStyle(t,e=Xn){function i(r){r!==void 0&&parseFloat(r)<1&&jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xn){let i=bd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xn){return pe.workingToColorSpace(Nn.copy(this),t),Math.round(ge(Nn.r*255,0,255))*65536+Math.round(ge(Nn.g*255,0,255))*256+Math.round(ge(Nn.b*255,0,255))}getHexString(t=Xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=pe.workingColorSpace){pe.workingToColorSpace(Nn.copy(this),e);let i=Nn.r,s=Nn.g,r=Nn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),A,c,l=(o+a)/2;if(o===a)A=0,c=0;else{let u=a-o;switch(c=l<=.5?u/(a+o):u/(2-a-o),a){case i:A=(s-r)/u+(s<r?6:0);break;case s:A=(r-i)/u+2;break;case r:A=(i-s)/u+4;break}A/=6}return t.h=A,t.s=c,t.l=l,t}getRGB(t,e=pe.workingColorSpace){return pe.workingToColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=Xn){pe.workingToColorSpace(Nn.copy(this),t);let e=Nn.r,i=Nn.g,s=Nn.b;return t!==Xn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(ys),this.setHSL(ys.h+t,ys.s+e,ys.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(ys),t.getHSL(Oo);let i=Al(ys.h,Oo.h,e),s=Al(ys.s,Oo.s,e),r=Al(ys.l,Oo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Nn=new Rt;Rt.NAMES=bd;var Pa=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Rt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},zr=class extends Dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new as,this.environmentIntensity=1,this.environmentRotation=new as,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new k,ts=new k,pl=new k,es=new k,yr=new k,_r=new k,bu=new k,ml=new k,gl=new k,xl=new k,vl=new Ge,Ml=new Ge,yl=new Ge,Ss=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),yi.subVectors(t,e),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){yi.subVectors(s,e),ts.subVectors(i,e),pl.subVectors(t,e);let a=yi.dot(yi),o=yi.dot(ts),A=yi.dot(pl),c=ts.dot(ts),l=ts.dot(pl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let h=1/u,d=(c*A-o*l)*h,g=(a*l-o*A)*h;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,i,s,r,a,o,A){return this.getBarycoord(t,e,i,s,es)===null?(A.x=0,A.y=0,"z"in A&&(A.z=0),"w"in A&&(A.w=0),null):(A.setScalar(0),A.addScaledVector(r,es.x),A.addScaledVector(a,es.y),A.addScaledVector(o,es.z),A)}static getInterpolatedAttribute(t,e,i,s,r,a){return vl.setScalar(0),Ml.setScalar(0),yl.setScalar(0),vl.fromBufferAttribute(t,e),Ml.fromBufferAttribute(t,i),yl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(vl,r.x),a.addScaledVector(Ml,r.y),a.addScaledVector(yl,r.z),a}static isFrontFacing(t,e,i,s){return yi.subVectors(i,e),ts.subVectors(t,e),yi.cross(ts).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),yi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;yr.subVectors(s,i),_r.subVectors(r,i),ml.subVectors(t,i);let A=yr.dot(ml),c=_r.dot(ml);if(A<=0&&c<=0)return e.copy(i);gl.subVectors(t,s);let l=yr.dot(gl),u=_r.dot(gl);if(l>=0&&u<=l)return e.copy(s);let h=A*u-l*c;if(h<=0&&A>=0&&l<=0&&A-l>0)return a=A/(A-l),e.copy(i).addScaledVector(yr,a);xl.subVectors(t,r);let d=yr.dot(xl),g=_r.dot(xl);if(g>=0&&d<=g)return e.copy(r);let _=d*c-A*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(_r,o);let p=l*g-d*u;if(p<=0&&u-l>=0&&d-g>=0)return bu.subVectors(r,s),o=(u-l)/(u-l+(d-g)),e.copy(s).addScaledVector(bu,o);let f=1/(p+_+h);return a=_*f,o=h*f,e.copy(i).addScaledVector(yr,a).addScaledVector(_r,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Li=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(_i.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(_i.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=_i.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_i):_i.fromBufferAttribute(r,a),_i.applyMatrix4(t.matrixWorld),this.expandByPoint(_i);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Vo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vo.copy(i.boundingBox)),Vo.applyMatrix4(t.matrixWorld),this.union(Vo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_i),_i.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ma),Go.subVectors(this.max,Ma),Er.subVectors(t.a,Ma),br.subVectors(t.b,Ma),Sr.subVectors(t.c,Ma),_s.subVectors(br,Er),Es.subVectors(Sr,br),qs.subVectors(Er,Sr);let e=[0,-_s.z,_s.y,0,-Es.z,Es.y,0,-qs.z,qs.y,_s.z,0,-_s.x,Es.z,0,-Es.x,qs.z,0,-qs.x,-_s.y,_s.x,0,-Es.y,Es.x,0,-qs.y,qs.x,0];return!_l(e,Er,br,Sr,Go)||(e=[1,0,0,0,1,0,0,0,1],!_l(e,Er,br,Sr,Go))?!1:(ko.crossVectors(_s,Es),e=[ko.x,ko.y,ko.z],_l(e,Er,br,Sr,Go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_i).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_i).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new k,new k,new k,new k,new k,new k,new k,new k],_i=new k,Vo=new Li,Er=new k,br=new k,Sr=new k,_s=new k,Es=new k,qs=new k,Ma=new k,Go=new k,ko=new k,Ys=new k;function _l(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ys.fromArray(n,r);let o=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),A=t.dot(Ys),c=e.dot(Ys),l=i.dot(Ys);if(Math.max(-Math.max(A,c,l),Math.min(A,c,l))>o)return!1}return!0}var An=new k,Ho=new ce,kp=0,hn=class extends Ni{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=xd,this.updateRanges=[],this.gpuType=li,this.version=0,this._normalizationScale=t!==void 0?oh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ho.fromBufferAttribute(this,e),Ho.applyMatrix3(t),this.setXY(e,Ho.x,Ho.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix3(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Cp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pp(t,this.array)}};var Na=class extends hn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var La=class extends hn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ve=class extends hn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Hp=new Li,ya=new k,El=new k,ws=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Hp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ya.subVectors(t,this.center);let e=ya.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ya,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(El.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ya.copy(t.center).add(El)),this.expandByPoint(ya.copy(t.center).sub(El))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Qp=0,ai=new be,bl=new Dn,wr=new k,Jn=new Li,_a=new Li,_n=new k,Bn=class n extends Ni{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ip(t)?La:Na)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,i){return ai.makeTranslation(t,e,i),this.applyMatrix4(ai),this}scale(t,e,i){return ai.makeScale(t,e,i),this.applyMatrix4(ai),this}lookAt(t){return bl.lookAt(t),bl.updateMatrix(),this.applyMatrix4(bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ve(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_a.setFromBufferAttribute(o),this.morphTargetsRelative?(_n.addVectors(Jn.min,_a.min),Jn.expandByPoint(_n),_n.addVectors(Jn.max,_a.max),Jn.expandByPoint(_n)):(Jn.expandByPoint(_a.min),Jn.expandByPoint(_a.max))}Jn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)_n.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(_n));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],A=this.morphTargetsRelative;for(let c=0,l=o.count;c<l;c++)_n.fromBufferAttribute(o,c),A&&(wr.fromBufferAttribute(t,c),_n.add(wr)),s=Math.max(s,i.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new hn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],A=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new k,A[U]=new k;let l=new k,u=new k,h=new k,d=new ce,g=new ce,_=new ce,p=new k,f=new k;function y(U,L,z){c[U]=c[L]=c[z]=1,l.fromBufferAttribute(i,U),u.fromBufferAttribute(i,L),h.fromBufferAttribute(i,z),d.fromBufferAttribute(r,U),g.fromBufferAttribute(r,L),_.fromBufferAttribute(r,z),u.sub(l),h.sub(l),g.sub(d),_.sub(d);let V=1/(g.x*_.y-_.x*g.y);isFinite(V)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(h,-g.y).multiplyScalar(V),f.copy(h).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(V),o[U].add(p),o[L].add(p),o[z].add(p),A[U].add(f),A[L].add(f),A[z].add(f))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let U=0,L=I.length;U<L;++U){let z=I[U],V=z.start,J=z.count;for(let R=V,q=V+J;R<q;R+=3)y(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let E=new k,T=new k,S=new k,m=new k;function b(U){S.fromBufferAttribute(s,U),m.copy(S);let L=o[U];E.copy(L),E.sub(S.multiplyScalar(S.dot(L))).normalize(),T.crossVectors(m,L);let V=T.dot(A[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,V)}for(let U=0,L=i.count;U<L;++U)c[U]&&b(U);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new hn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let h=0,d=i.count;h<d;h++)i.setXYZ(h,0,0,0);let s=new k,r=new k,a=new k,o=new k,A=new k,c=new k,l=new k,u=new k;if(t)for(let h=0,d=t.count;h<d;h+=3){let g=t.getX(h+0),_=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),o.fromBufferAttribute(i,g),A.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(l),A.add(l),c.add(l),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,A.x,A.y,A.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,d=e.count;h<d;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),l.subVectors(a,r),u.subVectors(s,r),l.cross(u),i.setXYZ(h+0,l.x,l.y,l.z),i.setXYZ(h+1,l.x,l.y,l.z),i.setXYZ(h+2,l.x,l.y,l.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)_n.fromBufferAttribute(t,e),_n.normalize(),t.setXYZ(e,_n.x,_n.y,_n.z)}toNonIndexed(){function t(o,A){let c=o.array,l=o.itemSize,u=o.normalized,h=new c.constructor(A.length*l),d=0,g=0;for(let _=0,p=A.length;_<p;_++){o.isInterleavedBufferAttribute?d=A[_]*o.data.stride+o.offset:d=A[_]*l;for(let f=0;f<l;f++)h[g++]=c[d++]}return new hn(h,l,u)}if(this.index===null)return jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let A=s[o],c=t(A,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let A=[],c=r[o];for(let l=0,u=c.length;l<u;l++){let h=c[l],d=t(h,i);A.push(d)}e.morphAttributes[o]=A}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,A=a.length;o<A;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let A=this.parameters;for(let c in A)A[c]!==void 0&&(t[c]=A[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let A in i){let c=i[A];t.data.attributes[A]=c.toJSON(t.data)}let s={},r=!1;for(let A in this.morphAttributes){let c=this.morphAttributes[A],l=[];for(let u=0,h=c.length;u<h;u++){let d=c[u];l.push(d.toJSON(t.data))}l.length>0&&(s[A]=l,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let l=s[c];this.setAttribute(c,l.clone(e))}let r=t.morphAttributes;for(let c in r){let l=[],u=r[c];for(let h=0,d=u.length;h<d;h++)l.push(u[h].clone(e));this.morphAttributes[c]=l}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,l=a.length;c<l;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let A=t.boundingSphere;return A!==null&&(this.boundingSphere=A.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sl=new k,Zp=new k,Wp=new ie,jn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Sl.subVectors(i,e).cross(Zp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(Sl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Wp.getNormalMatrix(t),s=this.coplanarPoint(Sl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},qp=0,Is=class extends Ni{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=eo(),this.name="",this.type="Material",this.blending=Qr,this.side=Ls,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gl,this.blendDst=kl,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rA,this.stencilZFail=rA,this.stencilZPass=rA,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let A=r[o];delete A.metadata,a.push(A)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new jn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new ce().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var is=new k,wl=new k,Qo=new k,Zo=new k,Da=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wl.copy(t).add(e).multiplyScalar(.5),Qo.copy(e).sub(t).normalize(),Zo.copy(this.origin).sub(wl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qo),o=Zo.dot(this.direction),A=-Zo.dot(Qo),c=Zo.lengthSq(),l=Math.abs(1-a*a),u,h,d,g;if(l>0)if(u=a*A-o,h=a*o-A,g=r*l,u>=0)if(h>=-g)if(h<=g){let _=1/l;u*=_,h*=_,d=u*(u+a*h+2*o)+h*(a*u+h+2*A)+c}else h=r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+c;else h=-r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+c;else h<=-g?(u=Math.max(0,-(-a*r+o)),h=u>0?-r:Math.min(Math.max(-r,-A),r),d=-u*u+h*(h+2*A)+c):h<=g?(u=0,h=Math.min(Math.max(-r,-A),r),d=h*(h+2*A)+c):(u=Math.max(0,-(a*r+o)),h=u>0?r:Math.min(Math.max(-r,-A),r),d=-u*u+h*(h+2*A)+c);else h=a>0?-r:r,u=Math.max(0,-(a*h+o)),d=-u*u+h*(h+2*A)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wl).addScaledVector(Qo,h),d}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,A=i+a;return A<0?null:o<0?this.at(A,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,A,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(i=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),l>=0?(r=(t.min.y-h.y)*l,a=(t.max.y-h.y)*l):(r=(t.max.y-h.y)*l,a=(t.min.y-h.y)*l),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-h.z)*u,A=(t.max.z-h.z)*u):(o=(t.max.z-h.z)*u,A=(t.min.z-h.z)*u),i>A||o>s)||((o>i||i!==i)&&(i=o),(A<s||s!==s)&&(s=A),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,A=o.x,c=o.y,l=o.z,u=t.x-a.x,h=t.y-a.y,d=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,f=i.x-a.x,y=i.y-a.y,I=i.z-a.z,E=Math.abs(A),T=Math.abs(c),S=Math.abs(l),m,b,U,L,z,V,J,R,q,j,Q,rt;if(E>=T&&E>=S?(U=A,V=u,q=g,rt=f,A>=0?(m=c,b=l,L=h,z=d,J=_,R=p,j=y,Q=I):(m=l,b=c,L=d,z=h,J=p,R=_,j=I,Q=y)):T>=S?(U=c,V=h,q=_,rt=y,c>=0?(m=l,b=A,L=d,z=u,J=p,R=g,j=I,Q=f):(m=A,b=l,L=u,z=d,J=g,R=p,j=f,Q=I)):(U=l,V=d,q=p,rt=I,l>=0?(m=A,b=c,L=u,z=h,J=g,R=_,j=f,Q=y):(m=c,b=A,L=h,z=u,J=_,R=g,j=y,Q=f)),U===0)return null;let Y=m/U,it=b/U,at=1/U,Ct=L-Y*V,qt=z-it*V,tt=J-Y*q,St=R-it*q,Nt=j-Y*rt,kt=Q-it*rt,Et=Nt*St-kt*tt,ne=Ct*kt-qt*Nt,Qe=tt*qt-St*Ct;if(s){if(Et<0||ne<0||Qe<0)return null}else if((Et<0||ne<0||Qe<0)&&(Et>0||ne>0||Qe>0))return null;let Qt=Et+ne+Qe;if(Qt===0)return null;let me=at*(Et*V+ne*q+Qe*rt);return(Qt>0?me<0:me>0)?null:this.at(me/Qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ci=class extends Is{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=FA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Su=new be,Js=new Da,Wo=new ws,wu=new k,qo=new k,Yo=new k,Jo=new k,Il=new k,Xo=new k,Iu=new k,jo=new k,qe=class extends Dn{constructor(t=new Bn,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Xo.set(0,0,0);for(let A=0,c=r.length;A<c;A++){let l=o[A],u=r[A];l!==0&&(Il.fromBufferAttribute(u,t),a?Xo.addScaledVector(Il,l):Xo.addScaledVector(Il.sub(e),l))}e.add(Xo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wo.copy(i.boundingSphere),Wo.applyMatrix4(r),Js.copy(t.ray).recast(t.near),!(Wo.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Wo,wu)===null||Js.origin.distanceToSquared(wu)>(t.far-t.near)**2))&&(Su.copy(r).invert(),Js.copy(t.ray).applyMatrix4(Su),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Js)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,A=r.attributes.position,c=r.attributes.uv,l=r.attributes.uv1,u=r.attributes.normal,h=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let p=h[g],f=a[p.materialIndex],y=Math.max(p.start,d.start),I=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let E=y,T=I;E<T;E+=3){let S=o.getX(E),m=o.getX(E+1),b=o.getX(E+2);s=Ko(this,f,t,i,c,l,u,S,m,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=g,f=_;p<f;p+=3){let y=o.getX(p),I=o.getX(p+1),E=o.getX(p+2);s=Ko(this,a,t,i,c,l,u,y,I,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(A!==void 0)if(Array.isArray(a))for(let g=0,_=h.length;g<_;g++){let p=h[g],f=a[p.materialIndex],y=Math.max(p.start,d.start),I=Math.min(A.count,Math.min(p.start+p.count,d.start+d.count));for(let E=y,T=I;E<T;E+=3){let S=E,m=E+1,b=E+2;s=Ko(this,f,t,i,c,l,u,S,m,b),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(A.count,d.start+d.count);for(let p=g,f=_;p<f;p+=3){let y=p,I=p+1,E=p+2;s=Ko(this,a,t,i,c,l,u,y,I,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Yp(n,t,e,i,s,r,a,o){let A;if(t.side===wn?A=i.intersectTriangle(a,r,s,!0,o):A=i.intersectTriangle(s,r,a,t.side===Ls,o),A===null)return null;jo.copy(o),jo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(jo);return c<e.near||c>e.far?null:{distance:c,point:jo.clone(),object:n}}function Ko(n,t,e,i,s,r,a,o,A,c){n.getVertexPosition(o,qo),n.getVertexPosition(A,Yo),n.getVertexPosition(c,Jo);let l=Yp(n,t,e,i,qo,Yo,Jo,Iu);if(l){let u=new k;Ss.getBarycoord(Iu,qo,Yo,Jo,u),s&&(l.uv=Ss.getInterpolatedAttribute(s,o,A,c,u,new ce)),r&&(l.uv1=Ss.getInterpolatedAttribute(r,o,A,c,u,new ce)),a&&(l.normal=Ss.getInterpolatedAttribute(a,o,A,c,u,new k),l.normal.dot(i.direction)>0&&l.normal.multiplyScalar(-1));let h={a:o,b:A,c,normal:new k,materialIndex:0};Ss.getNormal(qo,Yo,Jo,h.normal),l.face=h,l.barycoord=u}return l}var Ba=class extends Qn{constructor(t=null,e=1,i=1,s,r,a,o,A,c=En,l=En,u,h){super(null,a,o,A,c,l,s,r,u,h),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ua=class extends hn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ir=new be,Tu=new be,$o=[],Ru=new Li,Jp=new be,Ea=new qe,ba=new ws,Ts=class extends qe{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ua(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Jp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Li),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ir),Ru.copy(t.boundingBox).applyMatrix4(Ir),this.boundingBox.union(Ru)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ws),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Ir),ba.copy(t.boundingSphere).applyMatrix4(Ir),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Ea.geometry=this.geometry,Ea.material=this.material,Ea.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(i),t.ray.intersectsSphere(ba)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ir),Tu.multiplyMatrices(i,Ir),Ea.matrixWorld=Tu,Ea.raycast(t,$o);for(let a=0,o=$o.length;a<o;a++){let A=$o[a];A.instanceId=r,A.object=this,e.push(A)}$o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ba(new Float32Array(s*this.count),s,this.count,QA,li));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,A=s*t;return r[A]=o,r.set(i,A+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xs=new ws,Xp=new ce(.5,.5),tA=new k,Rs=class{constructor(t=new jn,e=new jn,i=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=oi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],A=r[2],c=r[3],l=r[4],u=r[5],h=r[6],d=r[7],g=r[8],_=r[9],p=r[10],f=r[11],y=r[12],I=r[13],E=r[14],T=r[15];if(s[0].setComponents(c-a,d-l,f-g,T-y).normalize(),s[1].setComponents(c+a,d+l,f+g,T+y).normalize(),s[2].setComponents(c+o,d+u,f+_,T+I).normalize(),s[3].setComponents(c-o,d-u,f-_,T-I).normalize(),i)s[4].setComponents(A,h,p,E).normalize(),s[5].setComponents(c-A,d-h,f-p,T-E).normalize();else if(s[4].setComponents(c-A,d-h,f-p,T-E).normalize(),e===oi)s[5].setComponents(c+A,d+h,f+p,T+E).normalize();else if(e===Lr)s[5].setComponents(A,h,p,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=Xp.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(tA.x=s.normal.x>0?t.max.x:t.min.x,tA.y=s.normal.y>0?t.max.y:t.min.y,tA.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(tA)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Cu=new be,MA=class n{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Rs),i[s].setFromProjectionMatrix(Cu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Rs),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Fa=class extends Qn{constructor(t=[],e=ir,i,s,r,a,o,A,c,l){super(t,e,i,s,r,a,o,A,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var os=class extends Qn{constructor(t,e,i=Ei,s,r,a,o=En,A=En,c,l=rs,u=1){if(l!==rs&&l!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:u};super(h,s,r,a,o,A,l,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Br(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},za=class extends os{constructor(t,e=Ei,i=ir,s,r,a=En,o=En,A,c=rs){let l={width:t,height:t,depth:1},u=[l,l,l,l,l,l];super(t,t,e,i,s,r,a,o,A,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Oa=class extends Qn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Di=class n extends Bn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let A=[],c=[],l=[],u=[],h=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(A),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(u,2));function g(_,p,f,y,I,E,T,S,m,b,U){let L=E/m,z=T/b,V=E/2,J=T/2,R=S/2,q=m+1,j=b+1,Q=0,rt=0,Y=new k;for(let it=0;it<j;it++){let at=it*z-J;for(let Ct=0;Ct<q;Ct++){let qt=Ct*L-V;Y[_]=qt*y,Y[p]=at*I,Y[f]=R,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[p]=0,Y[f]=S>0?1:-1,l.push(Y.x,Y.y,Y.z),u.push(Ct/m),u.push(1-it/b),Q+=1}}for(let it=0;it<b;it++)for(let at=0;at<m;at++){let Ct=h+at+q*it,qt=h+at+q*(it+1),tt=h+(at+1)+q*(it+1),St=h+(at+1)+q*it;A.push(Ct,qt,St),A.push(qt,tt,St),rt+=6}o.addGroup(d,rt,U),d+=rt,h+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Bi=class n extends Bn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,A=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:A};let c=this;s=Math.floor(s),r=Math.floor(r);let l=[],u=[],h=[],d=[],g=0,_=[],p=i/2,f=0;y(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(l),this.setAttribute("position",new Ve(u,3)),this.setAttribute("normal",new Ve(h,3)),this.setAttribute("uv",new Ve(d,2));function y(){let E=new k,T=new k,S=0,m=(e-t)/i;for(let b=0;b<=r;b++){let U=[],L=b/r,z=L*(e-t)+t;for(let V=0;V<=s;V++){let J=V/s,R=J*A+o,q=Math.sin(R),j=Math.cos(R);T.x=z*q,T.y=-L*i+p,T.z=z*j,u.push(T.x,T.y,T.z),E.set(q,m,j).normalize(),h.push(E.x,E.y,E.z),d.push(J,1-L),U.push(g++)}_.push(U)}for(let b=0;b<s;b++)for(let U=0;U<r;U++){let L=_[U][b],z=_[U+1][b],V=_[U+1][b+1],J=_[U][b+1];(t>0||U!==0)&&(l.push(L,z,J),S+=3),(e>0||U!==r-1)&&(l.push(z,V,J),S+=3)}c.addGroup(f,S,0),f+=S}function I(E){let T=g,S=new ce,m=new k,b=0,U=E===!0?t:e,L=E===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,p*L,0),h.push(0,L,0),d.push(.5,.5),g++;let z=g;for(let V=0;V<=s;V++){let R=V/s*A+o,q=Math.cos(R),j=Math.sin(R);m.x=U*j,m.y=p*L,m.z=U*q,u.push(m.x,m.y,m.z),h.push(0,L,0),S.x=q*.5+.5,S.y=j*.5*L+.5,d.push(S.x,S.y),g++}for(let V=0;V<s;V++){let J=T+V,R=z+V;E===!0?l.push(R,R+1,J):l.push(R+1,R,J),b+=3}c.addGroup(f,b,E===!0?1:2),f+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Or=class n extends Bi{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yA=class n extends Bn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),l(),this.setAttribute("position",new Ve(r,3)),this.setAttribute("normal",new Ve(r.slice(),3)),this.setAttribute("uv",new Ve(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let I=new k,E=new k,T=new k;for(let S=0;S<e.length;S+=3)d(e[S+0],I),d(e[S+1],E),d(e[S+2],T),A(I,E,T,y)}function A(y,I,E,T){let S=T+1,m=[];for(let b=0;b<=S;b++){m[b]=[];let U=y.clone().lerp(E,b/S),L=I.clone().lerp(E,b/S),z=S-b;for(let V=0;V<=z;V++)V===0&&b===S?m[b][V]=U:m[b][V]=U.clone().lerp(L,V/z)}for(let b=0;b<S;b++)for(let U=0;U<2*(S-b)-1;U++){let L=Math.floor(U/2);U%2===0?(h(m[b][L+1]),h(m[b+1][L]),h(m[b][L])):(h(m[b][L+1]),h(m[b+1][L+1]),h(m[b+1][L]))}}function c(y){let I=new k;for(let E=0;E<r.length;E+=3)I.x=r[E+0],I.y=r[E+1],I.z=r[E+2],I.normalize().multiplyScalar(y),r[E+0]=I.x,r[E+1]=I.y,r[E+2]=I.z}function l(){let y=new k;for(let I=0;I<r.length;I+=3){y.x=r[I+0],y.y=r[I+1],y.z=r[I+2];let E=p(y)/2/Math.PI+.5,T=f(y)/Math.PI+.5;a.push(E,1-T)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let I=a[y+0],E=a[y+2],T=a[y+4],S=Math.max(I,E,T),m=Math.min(I,E,T);S>.9&&m<.1&&(I<.2&&(a[y+0]+=1),E<.2&&(a[y+2]+=1),T<.2&&(a[y+4]+=1))}}function h(y){r.push(y.x,y.y,y.z)}function d(y,I){let E=y*3;I.x=t[E+0],I.y=t[E+1],I.z=t[E+2]}function g(){let y=new k,I=new k,E=new k,T=new k,S=new ce,m=new ce,b=new ce;for(let U=0,L=0;U<r.length;U+=9,L+=6){y.set(r[U+0],r[U+1],r[U+2]),I.set(r[U+3],r[U+4],r[U+5]),E.set(r[U+6],r[U+7],r[U+8]),S.set(a[L+0],a[L+1]),m.set(a[L+2],a[L+3]),b.set(a[L+4],a[L+5]),T.copy(y).add(I).add(E).divideScalar(3);let z=p(T);_(S,L+0,y,z),_(m,L+2,I,z),_(b,L+4,E,z)}}function _(y,I,E,T){T<0&&y.x===1&&(a[I]=y.x-1),E.x===0&&E.z===0&&(a[I]=T/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function f(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Ks=class n extends yA{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var $n=class n extends Bn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),A=Math.floor(s),c=o+1,l=A+1,u=t/o,h=e/A,d=[],g=[],_=[],p=[];for(let f=0;f<l;f++){let y=f*h-a;for(let I=0;I<c;I++){let E=I*u-r;g.push(E,-y,0),_.push(0,0,1),p.push(I/o),p.push(1-f/A)}}for(let f=0;f<A;f++)for(let y=0;y<o;y++){let I=y+c*f,E=y+c*(f+1),T=y+1+c*(f+1),S=y+1+c*f;d.push(I,E,S),d.push(E,T,S)}this.setIndex(d),this.setAttribute("position",new Ve(g,3)),this.setAttribute("normal",new Ve(_,3)),this.setAttribute("uv",new Ve(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Va=class n extends Bn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],A=[],c=[],l=[],u=t,h=(e-t)/s,d=new k,g=new ce;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let f=r+p/i*a;d.x=u*Math.cos(f),d.y=u*Math.sin(f),A.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,l.push(g.x,g.y)}u+=h}for(let _=0;_<s;_++){let p=_*(i+1);for(let f=0;f<i;f++){let y=f+p,I=y,E=y+i+1,T=y+i+2,S=y+1;o.push(I,E,S),o.push(E,T,S)}}this.setIndex(o),this.setAttribute("position",new Ve(A,3)),this.setAttribute("normal",new Ve(c,3)),this.setAttribute("uv",new Ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ga=class n extends Bn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let A=[],c=[],l=[],u=[],h=new k,d=new k,g=new k;for(let _=0;_<=i;_++){let p=a+_/i*o;for(let f=0;f<=s;f++){let y=f/s*r;d.x=(t+e*Math.cos(p))*Math.cos(y),d.y=(t+e*Math.cos(p))*Math.sin(y),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),h.x=t*Math.cos(y),h.y=t*Math.sin(y),g.subVectors(d,h).normalize(),l.push(g.x,g.y,g.z),u.push(f/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let f=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,I=(s+1)*(_-1)+p,E=(s+1)*_+p;A.push(f,y,E),A.push(y,I,E)}this.setIndex(A),this.setAttribute("position",new Ve(c,3)),this.setAttribute("normal",new Ve(l,3)),this.setAttribute("uv",new Ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function rr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Pu(s))s.isRenderTargetTexture?(jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Pu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Un(n){let t={};for(let e=0;e<n.length;e++){let i=rr(n[e]);for(let s in i)t[s]=i[s]}return t}function Pu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jp(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ah(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:pe.workingColorSpace}var Sd={clone:rr,merge:Un},Kp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$p=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ui=class extends Is{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Kp,this.fragmentShader=$p,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=jp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Rt().setHex(s.value);break;case"v2":this.uniforms[i].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[i].value=new k().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ge().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[i].value=new be().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_A=class extends Ui{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var $s=class extends Is{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bc,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new as,this.combine=FA,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},EA=class extends Is{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bA=class extends Is{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Tr(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function eA(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Cs=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let A=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===A)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},SA=class extends Cs{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cl,endingEnd:Cl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],A=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Pl:r=t,o=2*e-i;break;case Nl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(A===void 0)switch(this.getSettings_().endingEnd){case Pl:a=t,A=2*i-e;break;case Nl:a=1,A=i+s[1]-s[0];break;default:a=t-1,A=e}let c=(i-e)*.5,l=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(A-i),this._offsetPrev=r*l,this._offsetNext=a*l}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=t*o,c=A-o,l=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,p=_*g,f=-h*p+2*h*_-h*g,y=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*g+1,I=(-1-d)*p+(1.5+d)*_+.5*g,E=d*p-d*_;for(let T=0;T!==o;++T)r[T]=f*a[l+T]+y*a[c+T]+I*a[A+T]+E*a[u+T];return r}},wA=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=t*o,c=A-o,l=(i-e)/(s-e),u=1-l;for(let h=0;h!==o;++h)r[h]=a[c+h]*u+a[A+h]*l;return r}},IA=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},TA=class extends Cs{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=t*o,c=A-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let g=(i-e)/(s-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[A+p]*g;return r}let h=o*2,d=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[A+g],f=d*h+g*2,y=u[f],I=u[f+1],E=t*h+g*2,T=l[E],S=l[E+1],m=em(i,e,y,T,s);r[g]=wd(m,_,I,S,p)}return r}};function wd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function tm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function em(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=wd(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let A=tm(r,t,e,i,s);if(Math.abs(A)<1e-10)break;r=Math.max(0,Math.min(1,r-o/A))}return r}var ti=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Tr(e,this.TimeBufferType),this.values=Tr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Tr(t.times,Array),values:Tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),eA(t.settings)&&(i.settings={inTangents:Tr(t.settings.inTangents,Array),outTangents:Tr(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new IA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new wA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new SA(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new TA(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wa:e=this.InterpolantFactoryMethodDiscrete;break;case pA:e=this.InterpolantFactoryMethodLinear;break;case sA:e=this.InterpolantFactoryMethodSmooth;break;case Rl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wa;case this.InterpolantFactoryMethodLinear:return pA;case this.InterpolantFactoryMethodSmooth:return sA;case this.InterpolantFactoryMethodBezier:return Rl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;eA(this.settings)&&(Nu(this.settings.inTangents,t),Nu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;eA(this.settings)&&(Lu(this.settings.inTangents,t),Lu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let A=i[o];if(typeof A=="number"&&isNaN(A)){te("KeyframeTrack: Time is not a valid number.",this,o,A),t=!1;break}if(a!==null&&a>A){te("KeyframeTrack: Out of order keys.",this,o,A,a),t=!1;break}a=A}if(s!==void 0&&Tp(s))for(let o=0,A=s.length;o!==A;++o){let c=s[o];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===sA,r=t.length-1,a=1;for(let o=1;o<r;++o){let A=!1,c=t[o],l=t[o+1];if(c!==l&&(o!==1||c!==t[0]))if(s)A=!0;else{let u=o*i,h=u-i,d=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[h+g]||_!==e[d+g]){A=!0;break}}}if(A){if(o!==a){t[a]=t[o];let u=o*i,h=a*i;for(let d=0;d!==i;++d)e[h+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,A=a*i,c=0;c!==i;++c)e[A+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,eA(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Lu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=pA;var Ps=class extends ti{constructor(t,e,i){super(t,e,i)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=wa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var RA=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};RA.prototype.ValueTypeName="color";var CA=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};CA.prototype.ValueTypeName="number";var PA=class extends Cs{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,A=(i-e)/(s-e),c=t*o;for(let l=c+o;c!==l;c+=4)Ai.slerpFlat(r,0,a,c-o,a,c,A);return r}},ka=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new PA(this.times,this.values,this.getValueSize(),t)}};ka.prototype.ValueTypeName="quaternion";ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends ti{constructor(t,e,i){super(t,e,i)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=wa;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var NA=class extends ti{constructor(t,e,i,s){super(t,e,i,s)}};NA.prototype.ValueTypeName="vector";var LA=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,A,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(l){o++,r===!1&&s.onStart!==void 0&&s.onStart(l,a,o),r=!0},this.itemEnd=function(l){a++,s.onProgress!==void 0&&s.onProgress(l,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(l){s.onError!==void 0&&s.onError(l)},this.resolveURL=function(l){return l=l.normalize("NFC"),A?A(l):l},this.setURLModifier=function(l){return A=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,h=c.length;u<h;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(l))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Id=new LA,DA=class{constructor(t){this.manager=t!==void 0?t:Id,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};DA.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ha=class extends Dn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Vr=class extends Ha{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Tl=new be,Du=new k,Bu=new k,BA=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ce(512,512),this.mapType=Zn,this.map=null,this.mapPass=null,this.matrix=new be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new ce(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Du.setFromMatrixPosition(t.matrixWorld),e.position.copy(Du),Bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){Tl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Tl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,A=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+A,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},nA=new k,iA=new Ai,Ci=new k,Qa=class extends Dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new be,this.projectionMatrix=new be,this.projectionMatrixInverse=new be,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(nA,iA,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nA,iA,Ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(nA,iA,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nA,iA,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},bs=new k,Uu=new ce,Fu=new ce,Ln=class extends Qa{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mA*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ol*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mA*2*Math.atan(Math.tan(ol*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,Uu,Fu),e.subVectors(Fu,Uu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ol*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let A=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/A,e-=a.offsetY*i/c,s*=a.width/A,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Za=class extends Qa{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,A=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=l*this.view.offsetY,A=o-l*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,A,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends BA{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gr=class extends Ha{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dn.DEFAULT_UP),this.updateMatrix(),this.target=new Dn,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Rr=-90,Cr=1,kr=class extends Dn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ln(Rr,Cr,t,e);s.layers=this.layers,this.add(s);let r=new Ln(Rr,Cr,t,e);r.layers=this.layers,this.add(r);let a=new Ln(Rr,Cr,t,e);a.layers=this.layers,this.add(a);let o=new Ln(Rr,Cr,t,e);o.layers=this.layers,this.add(o);let A=new Ln(Rr,Cr,t,e);A.layers=this.layers,this.add(A);let c=new Ln(Rr,Cr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,A]=e;for(let c of e)this.remove(c);if(t===oi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),A.up.set(0,1,0),A.lookAt(0,0,-1);else if(t===Lr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),A.up.set(0,-1,0),A.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,A,c,l]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,A),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(u,h,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},UA=class extends Ln{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var ch="\\[\\]\\.:\\/",nm=new RegExp("["+ch+"]","g"),lh="[^"+ch+"]",im="[^"+ch.replace("\\.","")+"]",sm=/((?:WC+[\/:])*)/.source.replace("WC",lh),rm=/(WCOD+)?/.source.replace("WCOD",im),am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",lh),om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",lh),Am=new RegExp("^"+sm+rm+am+om+"$"),cm=["material","materials","bones","map"],Dl=class{constructor(t,e,i){let s=i||Ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ue=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(nm,"")}static parseTrackName(t){let e=Am.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);cm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let A=i(o.children);if(A)return A}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let l=0;l<t.length;l++)if(t[l].name===c){c=l;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let A=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}A=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(A=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(A=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[A],this.setValue=this.SetterByBindingTypeAndVersioning[A][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ue.Composite=Dl;Ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ue.prototype.GetterByBindingType=[Ue.prototype._getValue_direct,Ue.prototype._getValue_array,Ue.prototype._getValue_arrayElement,Ue.prototype._getValue_toArray];Ue.prototype.SetterByBindingTypeAndVersioning=[[Ue.prototype._setValue_direct,Ue.prototype._setValue_direct_setNeedsUpdate,Ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_array,Ue.prototype._setValue_array_setNeedsUpdate,Ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_arrayElement,Ue.prototype._setValue_arrayElement_setNeedsUpdate,Ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ue.prototype._setValue_fromArray,Ue.prototype._setValue_fromArray_setNeedsUpdate,Ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ey=new Float32Array(1);var zu=new be,Wa=class{constructor(t,e,i=0,s=1/0){this.ray=new Da(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return zu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(zu),this}intersectObject(t,e=!0,i=[]){return Bl(t,this,i,e),i.sort(Ou),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Bl(t[s],this,i,e);return i.sort(Ou),i}};function Ou(n,t){return n.distance-t.distance}function Bl(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Bl(r[a],t,e,!0)}}var Ul=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function hh(n,t,e,i){let s=lm(i);switch(e){case th:return n*t;case QA:return n*t/s.components*s.byteLength;case ZA:return n*t/s.components*s.byteLength;case Ds:return n*t*2/s.components*s.byteLength;case WA:return n*t*2/s.components*s.byteLength;case eh:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case qA:return n*t*4/s.components*s.byteLength;case Ja:case Xa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ja:case Ka:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case JA:case jA:return Math.max(n,16)*Math.max(t,8)/4;case YA:case XA:return Math.max(n,8)*Math.max(t,8)/2;case KA:case $A:case ec:case nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case tc:case $a:case ic:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case lc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case uc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case dc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case fc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case pc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case mc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case gc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case xc:case vc:case Mc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case yc:case _c:return Math.ceil(n/4)*Math.ceil(t/4)*8;case to:case Ec:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lm(n){switch(n){case Zn:case Xl:return{byteLength:1,components:1};case Wr:case jl:case bi:return{byteLength:2,components:1};case kA:case HA:return{byteLength:2,components:4};case Ei:case GA:case li:return{byteLength:4,components:1};case Kl:case $l:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Jd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function um(n){let t=new WeakMap;function e(o,A){let c=o.array,l=o.usage,u=c.byteLength,h=n.createBuffer();n.bindBuffer(A,h),n.bufferData(A,c,l),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,A,c){let l=A.array,u=A.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,l);else{u.sort((d,g)=>d.start-g.start);let h=0;for(let d=1;d<u.length;d++){let g=u[h],_=u[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,u[h]=_)}u.length=h+1;for(let d=0,g=u.length;d<g;d++){let _=u[d];n.bufferSubData(c,_.start*l.BYTES_PER_ELEMENT,l,_.start,_.count)}A.clearUpdateRanges()}A.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let A=t.get(o);A&&(n.deleteBuffer(A.buffer),t.delete(o))}function a(o,A){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let l=t.get(o);(!l||l.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,A));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,A),c.version=o.version}}return{get:s,remove:r,update:a}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,fm=`#ifdef USE_ALPHAHASH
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
#endif`,pm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,mm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,gm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Um=`#define PI 3.141592653589793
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
} // validated`,Fm=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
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
#endif`,Zm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Km=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ENVMAP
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
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,A0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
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
#endif`,l0=`uniform sampler2D dfgLUT;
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
}`,h0=`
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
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
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,f0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,p0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,g0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,y0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_0=`#if defined( USE_POINTS_UV )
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
#endif`,E0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,w0=`#if defined( USE_MORPHCOLORS )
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
#endif`,I0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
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
#endif`,R0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,C0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,P0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,N0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,B0=`#ifdef USE_NORMALMAP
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
#endif`,U0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,F0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,z0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,O0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,k0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Q0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Z0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j0=`float getShadowMask() {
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
}`,K0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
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
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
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
#endif`,og=`#ifdef USE_TRANSMISSION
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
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
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform float backgroundBlurriness;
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
}`,mg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,yg=`#define DISTANCE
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
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Eg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,wg=`#include <common>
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
}`,Ig=`uniform vec3 diffuse;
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
}`,Tg=`#define LAMBERT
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
}`,Rg=`#define LAMBERT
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
}`,Cg=`#define MATCAP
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
}`,Pg=`#define MATCAP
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
}`,Ng=`#define NORMAL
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
}`,Lg=`#define NORMAL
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
}`,Dg=`#define PHONG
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
}`,Bg=`#define PHONG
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
}`,Ug=`#define STANDARD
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
}`,Fg=`#define STANDARD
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
}`,zg=`#define TOON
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
}`,Og=`#define TOON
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
}`,Vg=`uniform float size;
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
}`,Gg=`uniform vec3 diffuse;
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
}`,kg=`#include <common>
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
}`,Hg=`uniform vec3 color;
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
}`,Qg=`uniform float rotation;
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
}`,Zg=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:dm,alphahash_pars_fragment:fm,alphamap_fragment:pm,alphamap_pars_fragment:mm,alphatest_fragment:gm,alphatest_pars_fragment:xm,aomap_fragment:vm,aomap_pars_fragment:Mm,batching_pars_vertex:ym,batching_vertex:_m,begin_vertex:Em,beginnormal_vertex:bm,bsdfs:Sm,iridescence_fragment:wm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Rm,clipping_planes_pars_vertex:Cm,clipping_planes_vertex:Pm,color_fragment:Nm,color_pars_fragment:Lm,color_pars_vertex:Dm,color_vertex:Bm,common:Um,defaultnormal_vertex:Fm,displacementmap_pars_vertex:zm,displacementmap_vertex:Om,emissivemap_fragment:Vm,emissivemap_pars_fragment:Gm,colorspace_fragment:km,colorspace_pars_fragment:Hm,envmap_fragment:Qm,envmap_common_pars_fragment:Zm,envmap_pars_fragment:Wm,envmap_pars_vertex:qm,envmap_physical_pars_fragment:s0,envmap_vertex:Ym,fog_vertex:Jm,fog_pars_vertex:Xm,fog_fragment:jm,fog_pars_fragment:Km,gradientmap_pars_fragment:$m,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:A0,lights_physical_fragment:c0,lights_physical_pars_fragment:l0,lights_fragment_begin:h0,lights_fragment_maps:u0,lights_fragment_end:d0,lightprobes_pars_fragment:f0,logdepthbuf_fragment:p0,logdepthbuf_pars_fragment:m0,logdepthbuf_pars_vertex:g0,logdepthbuf_vertex:x0,map_fragment:v0,map_pars_fragment:M0,map_particle_fragment:y0,map_particle_pars_fragment:_0,metalnessmap_fragment:E0,metalnessmap_pars_fragment:b0,morphinstance_vertex:S0,morphcolor_vertex:w0,morphnormal_vertex:I0,morphtarget_pars_vertex:T0,morphtarget_vertex:R0,normal_fragment_begin:C0,normal_fragment_maps:P0,normal_pars_fragment:N0,normal_pars_vertex:L0,normal_vertex:D0,normalmap_pars_fragment:B0,clearcoat_normal_fragment_begin:U0,clearcoat_normal_fragment_maps:F0,clearcoat_pars_fragment:z0,iridescence_pars_fragment:O0,opaque_fragment:V0,packing:G0,premultiplied_alpha_fragment:k0,project_vertex:H0,dithering_fragment:Q0,dithering_pars_fragment:Z0,roughnessmap_fragment:W0,roughnessmap_pars_fragment:q0,shadowmap_pars_fragment:Y0,shadowmap_pars_vertex:J0,shadowmap_vertex:X0,shadowmask_pars_fragment:j0,skinbase_vertex:K0,skinning_pars_vertex:$0,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:Ag,uv_pars_vertex:cg,uv_vertex:lg,worldpos_vertex:hg,background_vert:ug,background_frag:dg,backgroundCube_vert:fg,backgroundCube_frag:pg,cube_vert:mg,cube_frag:gg,depth_vert:xg,depth_frag:vg,distance_vert:Mg,distance_frag:yg,equirect_vert:_g,equirect_frag:Eg,linedashed_vert:bg,linedashed_frag:Sg,meshbasic_vert:wg,meshbasic_frag:Ig,meshlambert_vert:Tg,meshlambert_frag:Rg,meshmatcap_vert:Cg,meshmatcap_frag:Pg,meshnormal_vert:Ng,meshnormal_frag:Lg,meshphong_vert:Dg,meshphong_frag:Bg,meshphysical_vert:Ug,meshphysical_frag:Fg,meshtoon_vert:zg,meshtoon_frag:Og,points_vert:Vg,points_frag:Gg,shadow_vert:kg,shadow_frag:Hg,sprite_vert:Qg,sprite_frag:Zg},It={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Vi={basic:{uniforms:Un([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:Un([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:Un([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:Un([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:Un([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new Rt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:Un([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:Un([It.points,It.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:Un([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:Un([It.common,It.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:Un([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:Un([It.sprite,It.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:Un([It.common,It.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:Un([It.lights,It.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};Vi.physical={uniforms:Un([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var wc={r:0,b:0,g:0},Wg=new be,Xd=new ie;Xd.set(-1,0,0,0,1,0,0,0,1);function qg(n,t,e,i,s,r){let a=new Rt(0),o=s===!0?0:1,A,c,l=null,u=0,h=null;function d(y){let I=y.isScene===!0?y.background:null;if(I&&I.isTexture){let E=y.backgroundBlurriness>0;I=t.get(I,E)}return I}function g(y){let I=!1,E=d(y);E===null?p(a,o):E&&E.isColor&&(p(E,1),I=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(y,I){let E=d(I);E&&E.isCubeTexture?(c===void 0&&(c=new qe(new Di(1,1,1),new Ui({name:"BackgroundCubeMaterial",uniforms:rr(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,S,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(I.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Xd),c.material.toneMapped=pe.getTransfer(E.colorSpace)!==Ee,(l!==E||u!==E.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,l=E,u=E.version,h=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(A===void 0&&(A=new qe(new $n(2,2),new Ui({name:"BackgroundMaterial",uniforms:rr(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:Ls,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),A.geometry.deleteAttribute("normal"),Object.defineProperty(A.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(A)),A.material.uniforms.t2D.value=E,A.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,A.material.toneMapped=pe.getTransfer(E.colorSpace)!==Ee,E.matrixAutoUpdate===!0&&E.updateMatrix(),A.material.uniforms.uvTransform.value.copy(E.matrix),(l!==E||u!==E.version||h!==n.toneMapping)&&(A.material.needsUpdate=!0,l=E,u=E.version,h=n.toneMapping),A.layers.enableAll(),y.unshift(A,A.geometry,A.material,0,0,null))}function p(y,I){y.getRGB(wc,Ah(n)),e.buffers.color.setClear(wc.r,wc.g,wc.b,I,r)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),A!==void 0&&(A.geometry.dispose(),A.material.dispose(),A=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,I=1){a.set(y),o=I,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,p(a,o)},render:g,addToRenderList:_,dispose:f}}function Yg(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(z,V,J,R,q){let j=!1,Q=u(z,R,J,V);r!==Q&&(r=Q,c(r.object)),j=d(z,R,J,q),j&&g(z,R,J,q),q!==null&&t.update(q,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,E(z,V,J,R),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function A(){return n.createVertexArray()}function c(z){return n.bindVertexArray(z)}function l(z){return n.deleteVertexArray(z)}function u(z,V,J,R){let q=R.wireframe===!0,j=i[V.id];j===void 0&&(j={},i[V.id]=j);let Q=z.isInstancedMesh===!0?z.id:0,rt=j[Q];rt===void 0&&(rt={},j[Q]=rt);let Y=rt[J.id];Y===void 0&&(Y={},rt[J.id]=Y);let it=Y[q];return it===void 0&&(it=h(A()),Y[q]=it),it}function h(z){let V=[],J=[],R=[];for(let q=0;q<e;q++)V[q]=0,J[q]=0,R[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:J,attributeDivisors:R,object:z,attributes:{},index:null}}function d(z,V,J,R){let q=r.attributes,j=V.attributes,Q=0,rt=J.getAttributes();for(let Y in rt)if(rt[Y].location>=0){let at=q[Y],Ct=j[Y];if(Ct===void 0&&(Y==="instanceMatrix"&&z.instanceMatrix&&(Ct=z.instanceMatrix),Y==="instanceColor"&&z.instanceColor&&(Ct=z.instanceColor)),at===void 0||at.attribute!==Ct||Ct&&at.data!==Ct.data)return!0;Q++}return r.attributesNum!==Q||r.index!==R}function g(z,V,J,R){let q={},j=V.attributes,Q=0,rt=J.getAttributes();for(let Y in rt)if(rt[Y].location>=0){let at=j[Y];at===void 0&&(Y==="instanceMatrix"&&z.instanceMatrix&&(at=z.instanceMatrix),Y==="instanceColor"&&z.instanceColor&&(at=z.instanceColor));let Ct={};Ct.attribute=at,at&&at.data&&(Ct.data=at.data),q[Y]=Ct,Q++}r.attributes=q,r.attributesNum=Q,r.index=R}function _(){let z=r.newAttributes;for(let V=0,J=z.length;V<J;V++)z[V]=0}function p(z){f(z,0)}function f(z,V){let J=r.newAttributes,R=r.enabledAttributes,q=r.attributeDivisors;J[z]=1,R[z]===0&&(n.enableVertexAttribArray(z),R[z]=1),q[z]!==V&&(n.vertexAttribDivisor(z,V),q[z]=V)}function y(){let z=r.newAttributes,V=r.enabledAttributes;for(let J=0,R=V.length;J<R;J++)V[J]!==z[J]&&(n.disableVertexAttribArray(J),V[J]=0)}function I(z,V,J,R,q,j,Q){Q===!0?n.vertexAttribIPointer(z,V,J,q,j):n.vertexAttribPointer(z,V,J,R,q,j)}function E(z,V,J,R){_();let q=R.attributes,j=J.getAttributes(),Q=V.defaultAttributeValues;for(let rt in j){let Y=j[rt];if(Y.location>=0){let it=q[rt];if(it===void 0&&(rt==="instanceMatrix"&&z.instanceMatrix&&(it=z.instanceMatrix),rt==="instanceColor"&&z.instanceColor&&(it=z.instanceColor)),it!==void 0){let at=it.normalized,Ct=it.itemSize,qt=t.get(it);if(qt===void 0)continue;let tt=qt.buffer,St=qt.type,Nt=qt.bytesPerElement,kt=St===n.INT||St===n.UNSIGNED_INT||it.gpuType===GA;if(it.isInterleavedBufferAttribute){let Et=it.data,ne=Et.isInterleavedBuffer===!0?Et.stride:Et.itemSize,Qe=it.offset;if(Et.isInstancedInterleavedBuffer||Et.isInstancedBufferAttribute){for(let Qt=0;Qt<Y.locationSize;Qt++)f(Y.location+Qt,Et.meshPerAttribute);z.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Et.meshPerAttribute*Et.count)}else for(let Qt=0;Qt<Y.locationSize;Qt++)p(Y.location+Qt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Qt=0;Qt<Y.locationSize;Qt++)I(Y.location+Qt,Ct/Y.locationSize,St,at,ne*Nt,(Qe+Ct/Y.locationSize*Qt)*Nt,kt)}else{if(it.isInstancedBufferAttribute){for(let Et=0;Et<Y.locationSize;Et++)f(Y.location+Et,it.meshPerAttribute);z.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Et=0;Et<Y.locationSize;Et++)p(Y.location+Et);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Et=0;Et<Y.locationSize;Et++)I(Y.location+Et,Ct/Y.locationSize,St,at,Ct*Nt,Ct/Y.locationSize*Et*Nt,kt)}}else if(Q!==void 0){let at=Q[rt];if(at!==void 0)switch(at.length){case 2:n.vertexAttrib2fv(Y.location,at);break;case 3:n.vertexAttrib3fv(Y.location,at);break;case 4:n.vertexAttrib4fv(Y.location,at);break;default:n.vertexAttrib1fv(Y.location,at)}}}}y()}function T(){U();for(let z in i){let V=i[z];for(let J in V){let R=V[J];for(let q in R){let j=R[q];for(let Q in j)l(j[Q].object),delete j[Q];delete R[q]}}delete i[z]}}function S(z){if(i[z.id]===void 0)return;let V=i[z.id];for(let J in V){let R=V[J];for(let q in R){let j=R[q];for(let Q in j)l(j[Q].object),delete j[Q];delete R[q]}}delete i[z.id]}function m(z){for(let V in i){let J=i[V];for(let R in J){let q=J[R];if(q[z.id]===void 0)continue;let j=q[z.id];for(let Q in j)l(j[Q].object),delete j[Q];delete q[z.id]}}}function b(z){for(let V in i){let J=i[V],R=z.isInstancedMesh===!0?z.id:0,q=J[R];if(q!==void 0){for(let j in q){let Q=q[j];for(let rt in Q)l(Q[rt].object),delete Q[rt];delete q[j]}delete J[R],Object.keys(J).length===0&&delete i[V]}}}function U(){L(),a=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:L,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfObject:b,releaseStatesOfProgram:m,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Jg(n,t,e){let i;function s(A){i=A}function r(A,c){n.drawArrays(i,A,c),e.update(c,i,1)}function a(A,c,l){l!==0&&(n.drawArraysInstanced(i,A,c,l),e.update(c,i,l))}function o(A,c,l){if(l===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,A,0,c,0,l);let h=0;for(let d=0;d<l;d++)h+=c[d];e.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xg(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Si&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let b=m===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Zn&&m!==li&&!b&&i.convert(m)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function A(m){if(m==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",l=A(c);l!==c&&(jt("WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:A,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:f,maxVertexUniforms:y,maxVaryings:I,maxFragmentUniforms:E,maxSamples:T,samples:S}}function jg(n){let t=this,e=null,i=0,s=!1,r=!1,a=new jn,o=new ie,A={value:null,needsUpdate:!1};this.uniform=A,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){let d=u.length!==0||h||i!==0||s;return s=h,i=u.length,d},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=l(u,h,0)},this.setState=function(u,h,d){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,f=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?l(null):c();else{let y=r?0:i,I=y*4,E=f.clippingState||null;A.value=E,E=l(g,h,I,d);for(let T=0;T!==I;++T)E[T]=e[T];f.clippingState=E,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){A.value!==e&&(A.value=e,A.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function l(u,h,d,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=A.value,g!==!0||p===null){let f=d+_*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let I=0,E=d;I!==_;++I,E+=4)a.copy(u[I]).applyMatrix4(y,o),a.normal.toArray(p,E),p[E+3]=a.constant}A.value=p,A.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var so=class extends Kn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Di(5,5,5),r=new Ui({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:er});r.uniforms.tEquirect.value=e;let a=new qe(s,r),o=e.minFilter;return e.minFilter===As&&(e.minFilter=On),new kr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Td=256,Kg=3,$g=20,jd=256,Kd=16,tx=3,ex=new k,nx=new Rt,Tc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new kr(1,10,null),this._boxMesh=new qe(new Di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=ex}=r,A=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);e>0&&(l.texture.mipmapsAutoUpdate=!1);let u=A.autoClear,h=A.autoClearColor,d=A.autoClearDepth,g=A.autoClearStencil,_=t.background;A.autoClear=!0,A.autoClearColor=!0,A.autoClearDepth=!0,A.autoClearStencil=!0,_===null&&(t.background=A.getClearColor(nx));let p=new kr(i,s,l);return p.position.copy(o),p.update(A,t),A.autoClear=u,A.autoClearColor=h,A.autoClearDepth=d,A.autoClearStencil=g,t.background=_,e>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Td,Ed(t))}_fromTexture(t,e){t.mapping===ir||t.mapping===Zr?this._setSize(t.image.length===0?Td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Rd(t,!1,!1),i=Math.log2(t)-Kg;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Rd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ir||t.mapping===Zr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Cd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ix(),this._integrationMaterial=sx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Kd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-tx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let A=o>0?Math.log2(e)+.5*Math.log2(6/(jd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=A,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Rd(n,t,e){return new so(n,{minFilter:As,generateMipmaps:t,type:bi,colorSpace:Ia,depthBuffer:e})}function ro(n,t,e){return new Ui({name:n,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:wn,blending:er,depthTest:!1,depthWrite:!1})}function ix(){return ro("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jd}u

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
	`)}function sx(){return ro("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Kd}},`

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
	`)}function rx(){return ro("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$g}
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
	`)}function Cd(){return ro("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Pd(){return ro("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ax(n){let t=new WeakMap,e=new WeakMap,i=null;function s(h,d=!1){return h==null?null:d?a(h):r(h)}function r(h){if(h&&h.isTexture){let d=h.mapping;if(d===zA||d===OA)if(t.has(h)){let g=t.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let _=new so(g.height);return _.fromEquirectangularTexture(n,h),t.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let d=h.mapping,g=d===zA||d===OA,_=d===ir||d===Zr;if(g||_){let p=e.get(h),f=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Tc(n)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),p.texture;if(p!==void 0)return p.texture;{let y=h.image;return g&&y&&y.height>0||_&&y&&A(y)?(i===null&&(i=new Tc(n)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,e.set(h,p),h.addEventListener("dispose",l),p.texture):null}}}return h}function o(h,d){return d===zA?h.mapping=ir:d===OA&&(h.mapping=Zr),h}function A(h){let d=0,g=6;for(let _=0;_<g;_++)h[_]!==void 0&&d++;return d===g}function c(h){let d=h.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function l(h){let d=h.target;d.removeEventListener("dispose",l);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function ox(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Sa("WebGLRenderer: "+i+" extension not supported."),s}}}function Ax(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){A(g.target)}function A(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function l(g){let _=g.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,f=0;if(p===void 0)return;let y=_!==null?_.array.length:p.array.length/3-1,I=p.count>=65535?La:Na,E=new I(Math.ceil(y/3)*6,1),T=E.array;if(_!==null){let m=_.array;f=_.version;for(let b=0,U=0;b<y;b+=3){let L=m[b+0],z=m[b+1],V=m[b+2];T[U++]=L,T[U++]=z,T[U++]=z,T[U++]=V,T[U++]=V,T[U++]=L}}else{f=p.version;for(let m=0,b=0;m<y;m+=3){let U=m+0,L=m+1,z=m+2;T[b++]=U,T[b++]=L,T[b++]=L,T[b++]=z,T[b++]=z,T[b++]=U}}E.version=f;let S=r.get(g);S&&t.remove(S),r.set(g,E)}function h(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&A(_)}}return{get:c,update:l,getWireframeAttribute:h,dispose:d}}function cx(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function A(u,h){n.drawElements(i,h,r,u*a),e.update(h,i,1)}function c(u,h,d){d!==0&&(n.drawElementsInstanced(i,h,r,u*a,d),e.update(h,i,d))}function l(u,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,u,0,d);let _=0;for(let p=0;p<d;p++)_+=h[p];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=A,this.renderInstances=c,this.renderMultiDraw=l}function lx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function hx(n,t,e){let i=new WeakMap,s=new Ge;function r(a,o,A){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l!==void 0?l.length:0,h=i.get(o);if(h===void 0||h.count!==u){let U=function(){m.dispose(),i.delete(o),o.removeEventListener("dispose",U)};h!==void 0&&h.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],I=0;d===!0&&(I=1),g===!0&&(I=2),_===!0&&(I=3);let E=o.attributes.position.count*I,T=1;E>t.maxTextureSize&&(T=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);let S=new Float32Array(E*T*4*u),m=new Ca(S,E,T,u);m.type=li,m.needsUpdate=!0;let b=I*4;for(let L=0;L<u;L++){let z=p[L],V=f[L],J=y[L],R=E*T*4*L;for(let q=0;q<z.count;q++){let j=q*b;d===!0&&(s.fromBufferAttribute(z,q),S[R+j+0]=s.x,S[R+j+1]=s.y,S[R+j+2]=s.z,S[R+j+3]=0),g===!0&&(s.fromBufferAttribute(V,q),S[R+j+4]=s.x,S[R+j+5]=s.y,S[R+j+6]=s.z,S[R+j+7]=0),_===!0&&(s.fromBufferAttribute(J,q),S[R+j+8]=s.x,S[R+j+9]=s.y,S[R+j+10]=s.z,S[R+j+11]=J.itemSize===4?s.w:1)}}h={count:u,texture:m,size:new ce(E,T)},i.set(o,h),o.addEventListener("dispose",U)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)A.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;A.getUniforms().setValue(n,"morphTargetBaseInfluence",g),A.getUniforms().setValue(n,"morphTargetInfluences",c)}A.getUniforms().setValue(n,"morphTargetsTexture",h.texture,e),A.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function ux(n,t,e,i,s){let r=new WeakMap;function a(c){let l=s.render.frame,u=c.geometry,h=t.get(c,u);if(r.get(h)!==l&&(t.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",A)===!1&&c.addEventListener("dispose",A),r.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return h}function o(){r=new WeakMap}function A(c){let l=c.target;l.removeEventListener("dispose",A),i.releaseStatesOfObject(l),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:a,dispose:o}}var dx={[Hl]:"LINEAR_TONE_MAPPING",[Ql]:"REINHARD_TONE_MAPPING",[Zl]:"CINEON_TONE_MAPPING",[qa]:"ACES_FILMIC_TONE_MAPPING",[ql]:"AGX_TONE_MAPPING",[Yl]:"NEUTRAL_TONE_MAPPING",[Wl]:"CUSTOM_TONE_MAPPING"};function fx(n,t,e,i,s,r){let a=new Kn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,A=null,c=null,l=new Bn;l.setAttribute("position",new Ve([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Ve([0,2,0,0,2,0],2));let u=new _A({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new qe(l,u),d=new Za(-1,1,1,-1,0,1),g=null,_=null,p=!1,f,y=null,I=[],E=!1;this.setSize=function(T,S){a.setSize(T,S),o!==null&&o.setSize(T,S),A!==null&&A.setSize(T,S);for(let m=0;m<I.length;m++){let b=I[m];b.setSize&&b.setSize(T,S)}},this.setEffects=function(T){I=T,E=I.length>0&&I[0].isRenderPass===!0;let S=a.width,m=a.height;I.length>0&&o===null&&(o=new Kn(S,m,{type:bi,depthBuffer:!1,stencilBuffer:!1}),A=new Kn(S,m,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&I.some(U=>U.needsDepthTexture===!0);b!==(a.depthTexture!==null)&&(b===!0&&c===null&&(c=new os(S,m),r===!0&&(c.format=cs,c.type=sr)),a.dispose(),a.depthTexture=b?c:null,a.resolveDepthBuffer=b,a.storeMultisampledDepthBuffer=b);for(let U=0;U<I.length;U++){let L=I[U];L.setSize&&L.setSize(S,m),b&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(T,S){if(p||T.toneMapping===zi&&I.length===0)return!1;if(y=S,S!==null){let m=S.width,b=S.height;(a.width!==m||a.height!==b)&&this.setSize(m,b)}return E===!1&&T.setRenderTarget(a),f=T.toneMapping,T.toneMapping=zi,!0},this.hasRenderPass=function(){return E},this.end=function(T,S){T.toneMapping=f,p=!0;let m=a,b=o;for(let U=0;U<I.length;U++){let L=I[U];L.enabled!==!1&&(L.render(T,b,m,S),L.needsSwap!==!1&&(m=b,b=b===o?A:o))}if(g!==T.outputColorSpace||_!==T.toneMapping){g=T.outputColorSpace,_=T.toneMapping,u.defines={},pe.getTransfer(g)===Ee&&(u.defines.SRGB_TRANSFER="");let U=dx[_];U&&(u.defines[U]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=m.texture,T.setRenderTarget(y),T.render(h,d),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),A!==null&&A.dispose(),l.dispose(),u.dispose()}}var $d=new Qn,tf=new os(1,1),ef=new za(1),nf=new Ca,sf=new vA,rf=new Fa,Nd=[],Ld=[],Dd=new Float32Array(16),Bd=new Float32Array(9),Ud=new Float32Array(4);function Yr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Nd[s];if(r===void 0&&(r=new Float32Array(s),Nd[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function un(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function dn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Cc(n,t){let e=Ld[t];e===void 0&&(e=new Int32Array(t),Ld[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function px(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function mx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2fv(this.addr,t),dn(e,t)}}function gx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;n.uniform3fv(this.addr,t),dn(e,t)}}function xx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4fv(this.addr,t),dn(e,t)}}function vx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),dn(e,t)}else{if(un(e,i))return;Ud.set(i),n.uniformMatrix2fv(this.addr,!1,Ud),dn(e,i)}}function Mx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),dn(e,t)}else{if(un(e,i))return;Bd.set(i),n.uniformMatrix3fv(this.addr,!1,Bd),dn(e,i)}}function yx(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(un(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),dn(e,t)}else{if(un(e,i))return;Dd.set(i),n.uniformMatrix4fv(this.addr,!1,Dd),dn(e,i)}}function _x(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Ex(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2iv(this.addr,t),dn(e,t)}}function bx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3iv(this.addr,t),dn(e,t)}}function Sx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4iv(this.addr,t),dn(e,t)}}function wx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ix(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;n.uniform2uiv(this.addr,t),dn(e,t)}}function Tx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;n.uniform3uiv(this.addr,t),dn(e,t)}}function Rx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;n.uniform4uiv(this.addr,t),dn(e,t)}}function Pc(n){return n.version===0&&(n.compareFunction=sh,n.needsUpdate=!0),n}function Cx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Pc(tf):r=$d,e.setTexture2D(t||r,s)}function Px(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sf,s)}function Nx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Pc(ef):r=rf,e.setTextureCube(t||r,s)}function Lx(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||nf,s)}function Dx(n){switch(n){case 5126:return px;case 35664:return mx;case 35665:return gx;case 35666:return xx;case 35674:return vx;case 35675:return Mx;case 35676:return yx;case 5124:case 35670:return _x;case 35667:case 35671:return Ex;case 35668:case 35672:return bx;case 35669:case 35673:return Sx;case 5125:return wx;case 36294:return Ix;case 36295:return Tx;case 36296:return Rx;case 35678:case 36198:case 36298:case 36306:case 35682:return Cx;case 35679:case 36299:case 36307:return Px;case 35680:case 36300:case 36308:case 36293:return Nx;case 36289:case 36303:case 36311:case 36292:return Lx}}function Bx(n,t){n.uniform1fv(this.addr,t)}function Ux(n,t){let e=Yr(t,this.size,2);n.uniform2fv(this.addr,e)}function Fx(n,t){let e=Yr(t,this.size,3);n.uniform3fv(this.addr,e)}function zx(n,t){let e=Yr(t,this.size,4);n.uniform4fv(this.addr,e)}function Ox(n,t){let e=Yr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Vx(n,t){let e=Yr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gx(n,t){let e=Yr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function kx(n,t){n.uniform1iv(this.addr,t)}function Hx(n,t){n.uniform2iv(this.addr,t)}function Qx(n,t){n.uniform3iv(this.addr,t)}function Zx(n,t){n.uniform4iv(this.addr,t)}function Wx(n,t){n.uniform1uiv(this.addr,t)}function qx(n,t){n.uniform2uiv(this.addr,t)}function Yx(n,t){n.uniform3uiv(this.addr,t)}function Jx(n,t){n.uniform4uiv(this.addr,t)}function Xx(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);un(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Pc(tf):a=$d;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function jx(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);un(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sf,r[a])}function Kx(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);un(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Pc(ef):a=rf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function $x(n,t,e){let i=this.cache,s=t.length,r=Cc(e,s);un(i,r)||(n.uniform1iv(this.addr,r),dn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nf,r[a])}function tv(n){switch(n){case 5126:return Bx;case 35664:return Ux;case 35665:return Fx;case 35666:return zx;case 35674:return Ox;case 35675:return Vx;case 35676:return Gx;case 5124:case 35670:return kx;case 35667:case 35671:return Hx;case 35668:case 35672:return Qx;case 35669:case 35673:return Zx;case 5125:return Wx;case 36294:return qx;case 36295:return Yx;case 36296:return Jx;case 35678:case 36198:case 36298:case 36306:case 35682:return Xx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Kx;case 36289:case 36303:case 36311:case 36292:return $x}}var fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Dx(e.type)}},ph=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tv(e.type)}},mh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},uh=/(\w+)(\])?(\[|\.)?/g;function Fd(n,t){n.seq.push(t),n.map[t.id]=t}function ev(n,t,e){let i=n.name,s=i.length;for(uh.lastIndex=0;;){let r=uh.exec(i),a=uh.lastIndex,o=r[1],A=r[2]==="]",c=r[3];if(A&&(o=o|0),c===void 0||c==="["&&a+2===s){Fd(e,c===void 0?new fh(o,n,t):new ph(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new mh(o),Fd(e,u)),e=u}}}var qr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),A=t.getUniformLocation(e,o.name);ev(o,A,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],A=i[o.id];A.needsUpdate!==!1&&o.setValue(t,A.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function zd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var nv=37297,iv=0;function sv(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Od=new ie;function rv(n){pe._getMatrix(Od,pe.workingColorSpace,n);let t=`mat3( ${Od.elements.map(e=>e.toFixed(4))} )`;switch(pe.getTransfer(n)){case Ta:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Vd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sv(n.getShaderSource(t),o)}else return r}function av(n,t){let e=rv(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ov={[Hl]:"Linear",[Ql]:"Reinhard",[Zl]:"Cineon",[qa]:"ACESFilmic",[ql]:"AgX",[Yl]:"Neutral",[Wl]:"Custom"};function Av(n,t){let e=ov[t];return e===void 0?(jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ic=new k;function cv(){pe.getLuminanceCoefficients(Ic);let n=Ic.x.toFixed(4),t=Ic.y.toFixed(4),e=Ic.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function hv(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function uv(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function io(n){return n!==""}function Gd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dv=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(n){return n.replace(dv,fv)}function fv(n,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return gh(e)}var pv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hd(n){return n.replace(pv,mv)}function mv(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qd(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var gv={[tr]:"SHADOWMAP_TYPE_PCF",[Hr]:"SHADOWMAP_TYPE_VSM"};function xv(n){return gv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var vv={[Zr]:"ENVMAP_MODE_REFRACTION"};function Mv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":vv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yv={[FA]:"ENVMAP_BLENDING_MULTIPLY",[od]:"ENVMAP_BLENDING_MIX",[Ad]:"ENVMAP_BLENDING_ADD"};function _v(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":yv[n.combine]||"ENVMAP_BLENDING_NONE"}function Ev(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,A=xv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",l=Mv(e),u=_v(e),h=lv(e),d=hv(r),g=s.createProgram(),_,p,f=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(io).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(io).join(`
`),p.length>0&&(p+=`
`)):(_=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[Qd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+A:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zi?"#define TONE_MAPPING":"",e.toneMapping!==zi?ue.tonemapping_pars_fragment:"",e.toneMapping!==zi?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,av("linearToOutputTexel",e.outputColorSpace),cv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(io).join(`
`)),a=gh(a),a=Gd(a,e),a=kd(a,e),o=gh(o),o=Gd(o,e),o=kd(o,e),a=Hd(a),o=Hd(o),e.isRawShaderMaterial!==!0&&(f=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=f+_+a,I=f+p+o,E=zd(s,s.VERTEX_SHADER,y),T=zd(s,s.FRAGMENT_SHADER,I);s.attachShader(g,E),s.attachShader(g,T),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(L){if(n.debug.checkShaderErrors){let z=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(E)||"",J=s.getShaderInfoLog(T)||"",R=z.trim(),q=V.trim(),j=J.trim(),Q=!0,rt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,E,T);else{let Y=Vd(s,E,"vertex"),it=Vd(s,T,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+R+`
`+Y+`
`+it)}else R!==""?jt("WebGLProgram: Program Info Log:",R):(q===""||j==="")&&(rt=!1);rt&&(L.diagnostics={runnable:Q,programLog:R,vertexShader:{log:q,prefix:_},fragmentShader:{log:j,prefix:p}})}s.deleteShader(E),s.deleteShader(T),m=new qr(s,g),b=uv(s,g)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let b;this.getAttributes=function(){return b===void 0&&S(this),b};let U=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(g,nv)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=iv++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=T,this}var bv=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vh(t),e.set(t,i)),i}},vh=class{constructor(t){this.id=bv++,this.code=t,this.usedTimes=0}};function Sv(n){return n===Ds||n===$a||n===to}function wv(n,t,e,i,s,r){let a=new Ur,o=new xh,A=new Set,c=[],l=new Map,u=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(m){return A.add(m),m===0?"uv":`uv${m}`}function g(m,b,U,L,z,V){let J=L.fog,R=z.geometry,q=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?L.environment:null,j=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Q=t.get(m.envMap||q,j),rt=h[m.type],Y=i.precision;m.precision!==null&&(Y=i.getMaxPrecision(m.precision),Y!==m.precision&&jt("WebGLProgram.getParameters:",m.precision,"not supported, using",Y,"instead."));let it=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,at=it!==void 0?it.length:0,Ct=0;R.morphAttributes.position!==void 0&&(Ct=1),R.morphAttributes.normal!==void 0&&(Ct=2),R.morphAttributes.color!==void 0&&(Ct=3);let qt,tt,St,Nt;if(rt){let bt=Vi[rt];qt=bt.vertexShader,tt=bt.fragmentShader}else{qt=m.vertexShader,tt=m.fragmentShader;let bt=o.getVertexShaderStage(m),ve=o.getFragmentShaderStage(m);o.update(m,bt,ve),St=bt.id,Nt=ve.id}let kt=n.getRenderTarget(),Et=n.state.buffers.depth.getReversed(),ne=z.isInstancedMesh===!0,Qe=z.isBatchedMesh===!0,Qt=!!m.map,me=!!m.matcap,_e=!!Q,he=_e&&Q.isPMREMTexture===!0,rn=!!m.aoMap,Ze=!!m.lightMap,vn=!!m.bumpMap&&m.wireframe===!1,Be=!!m.normalMap,Hn=!!m.displacementMap,tn=!!m.emissiveMap,an=!!m.metalnessMap,en=!!m.roughnessMap,ln=m.anisotropy>0,D=m.clearcoat>0,Mn=m.diffuseRoughness>0,Pe=m.dispersion>0,Ie=m.retroreflectivity>0,gt=m.iridescence>0,Oe=m.sheen>0,Ht=m.transmission>0,$t=ln&&!!m.anisotropyMap,w=D&&!!m.clearcoatMap,M=D&&!!m.clearcoatNormalMap,G=D&&!!m.clearcoatRoughnessMap,At=Mn&&!!m.diffuseRoughnessMap,nt=gt&&!!m.iridescenceMap,ft=gt&&!!m.iridescenceThicknessMap,Mt=Oe&&!!m.sheenColorMap,K=Oe&&!!m.sheenRoughnessMap,$=!!m.specularMap,pt=!!m.specularColorMap,N=!!m.specularIntensityMap,et=Ht&&!!m.transmissionMap,X=Ht&&!!m.thicknessMap,xt=!!m.gradientMap,lt=!!m.alphaMap,ht=m.alphaTest>0,Ut=!!m.alphaHash,oe=!!m.extensions,ct=zi;m.toneMapped&&(kt===null||kt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Ot=he?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,ae={shaderID:rt,shaderType:m.type,shaderName:m.name,vertexShader:qt,fragmentShader:tt,defines:m.defines,customVertexShaderID:St,customFragmentShaderID:Nt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:Y,batching:Qe,batchingColor:Qe&&z._colorsTexture!==null,instancing:ne,instancingColor:ne&&z.instanceColor!==null,instancingMorph:ne&&z.morphTexture!==null,outputColorSpace:kt===null?n.outputColorSpace:kt.isXRRenderTarget===!0?kt.texture.colorSpace:pe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Qt,matcap:me,envMap:_e,envMapMode:_e&&Q.mapping,envMapPMREM:he,envMapMaxLod:he?Ot.length-1:null,envMapSize:he?Ot[0].width:null,aoMap:rn,lightMap:Ze,bumpMap:vn,normalMap:Be,displacementMap:Hn,emissiveMap:tn,normalMapObjectSpace:Be&&m.normalMapType===hd,normalMapTangentSpace:Be&&m.normalMapType===bc,packedNormalMap:Be&&m.normalMapType===bc&&Sv(m.normalMap.format),metalnessMap:an,roughnessMap:en,anisotropy:ln,anisotropyMap:$t,clearcoat:D,clearcoatMap:w,clearcoatNormalMap:M,clearcoatRoughnessMap:G,diffuseRoughness:Mn,diffuseRoughnessMap:At,dispersion:Pe,retroreflection:Ie,iridescence:gt,iridescenceMap:nt,iridescenceThicknessMap:ft,sheen:Oe,sheenColorMap:Mt,sheenRoughnessMap:K,specularMap:$,specularColorMap:pt,specularIntensityMap:N,transmission:Ht,transmissionMap:et,thicknessMap:X,gradientMap:xt,opaque:m.transparent===!1&&m.blending===Qr&&m.alphaToCoverage===!1,alphaMap:lt,alphaTest:ht,alphaHash:Ut,combine:m.combine,mapUv:Qt&&d(m.map.channel),aoMapUv:rn&&d(m.aoMap.channel),lightMapUv:Ze&&d(m.lightMap.channel),bumpMapUv:vn&&d(m.bumpMap.channel),normalMapUv:Be&&d(m.normalMap.channel),displacementMapUv:Hn&&d(m.displacementMap.channel),emissiveMapUv:tn&&d(m.emissiveMap.channel),metalnessMapUv:an&&d(m.metalnessMap.channel),roughnessMapUv:en&&d(m.roughnessMap.channel),anisotropyMapUv:$t&&d(m.anisotropyMap.channel),clearcoatMapUv:w&&d(m.clearcoatMap.channel),clearcoatNormalMapUv:M&&d(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&d(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:At&&d(m.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(m.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(m.iridescenceThicknessMap.channel),sheenColorMapUv:Mt&&d(m.sheenColorMap.channel),sheenRoughnessMapUv:K&&d(m.sheenRoughnessMap.channel),specularMapUv:$&&d(m.specularMap.channel),specularColorMapUv:pt&&d(m.specularColorMap.channel),specularIntensityMapUv:N&&d(m.specularIntensityMap.channel),transmissionMapUv:et&&d(m.transmissionMap.channel),thicknessMapUv:X&&d(m.thicknessMap.channel),alphaMapUv:lt&&d(m.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(Be||ln),vertexNormals:!!R.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!R.attributes.uv&&(Qt||lt),fog:!!J,useFog:m.fog===!0,fogExp2:!!J&&J.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||R.attributes.normal===void 0&&Be===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Et,skinning:z.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Ct,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:V.filter(bt=>bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:Qt&&m.map.isVideoTexture===!0&&pe.getTransfer(m.map.colorSpace)===Ee,decodeVideoTextureEmissive:tn&&m.emissiveMap.isVideoTexture===!0&&pe.getTransfer(m.emissiveMap.colorSpace)===Ee,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Fi,flipSided:m.side===wn,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:oe&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(oe&&m.extensions.multiDraw===!0||Qe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return ae.vertexUv1s=A.has(1),ae.vertexUv2s=A.has(2),ae.vertexUv3s=A.has(3),A.clear(),ae}function _(m){let b=[];if(m.shaderID?b.push(m.shaderID):(b.push(m.customVertexShaderID),b.push(m.customFragmentShaderID)),m.defines!==void 0)for(let U in m.defines)b.push(U),b.push(m.defines[U]);return m.isRawShaderMaterial===!1&&(p(b,m),f(b,m),b.push(n.outputColorSpace)),b.push(m.customProgramCacheKey),b.join()}function p(m,b){m.push(b.precision),m.push(b.outputColorSpace),m.push(b.envMapMode),m.push(b.envMapPMREM),m.push(b.envMapMaxLod),m.push(b.envMapSize),m.push(b.mapUv),m.push(b.alphaMapUv),m.push(b.lightMapUv),m.push(b.aoMapUv),m.push(b.bumpMapUv),m.push(b.normalMapUv),m.push(b.displacementMapUv),m.push(b.emissiveMapUv),m.push(b.metalnessMapUv),m.push(b.roughnessMapUv),m.push(b.anisotropyMapUv),m.push(b.clearcoatMapUv),m.push(b.clearcoatNormalMapUv),m.push(b.clearcoatRoughnessMapUv),m.push(b.diffuseRoughnessMapUv),m.push(b.iridescenceMapUv),m.push(b.iridescenceThicknessMapUv),m.push(b.sheenColorMapUv),m.push(b.sheenRoughnessMapUv),m.push(b.specularMapUv),m.push(b.specularColorMapUv),m.push(b.specularIntensityMapUv),m.push(b.transmissionMapUv),m.push(b.thicknessMapUv),m.push(b.combine),m.push(b.fogExp2),m.push(b.sizeAttenuation),m.push(b.morphTargetsCount),m.push(b.numSunLights),m.push(b.numDirLights),m.push(b.numPointLights),m.push(b.numSpotLights),m.push(b.numSpotLightMaps),m.push(b.numHemiLights),m.push(b.numRectAreaLights),m.push(b.numSunLightShadows),m.push(b.numDirLightShadows),m.push(b.numPointLightShadows),m.push(b.numSpotLightShadows),m.push(b.numSpotLightShadowsWithMaps),m.push(b.numLightProbes),m.push(b.numLightProbeGrids),m.push(b.shadowMapType),m.push(b.toneMapping),m.push(b.numClippingPlanes),m.push(b.numClipIntersection),m.push(b.depthPacking)}function f(m,b){a.disableAll(),b.instancing&&a.enable(0),b.instancingColor&&a.enable(1),b.instancingMorph&&a.enable(2),b.matcap&&a.enable(3),b.envMap&&a.enable(4),b.normalMapObjectSpace&&a.enable(5),b.normalMapTangentSpace&&a.enable(6),b.clearcoat&&a.enable(7),b.iridescence&&a.enable(8),b.alphaTest&&a.enable(9),b.vertexColors&&a.enable(10),b.vertexAlphas&&a.enable(11),b.vertexUv1s&&a.enable(12),b.vertexUv2s&&a.enable(13),b.vertexUv3s&&a.enable(14),b.vertexTangents&&a.enable(15),b.anisotropy&&a.enable(16),b.alphaHash&&a.enable(17),b.batching&&a.enable(18),b.dispersion&&a.enable(19),b.retroreflection&&a.enable(24),b.diffuseRoughness&&a.enable(25),b.batchingColor&&a.enable(20),b.gradientMap&&a.enable(21),b.packedNormalMap&&a.enable(22),b.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),b.numLightProbeGrids>0&&a.enable(22),b.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function y(m){let b=h[m.type],U;if(b){let L=Vi[b];U=Sd.clone(L.uniforms)}else U=m.uniforms;return U}function I(m,b){let U=l.get(b);return U!==void 0?++U.usedTimes:(U=new Ev(n,b,m,s),c.push(U),l.set(b,U)),U}function E(m){if(--m.usedTimes===0){let b=c.indexOf(m);c[b]=c[c.length-1],c.pop(),l.delete(m.cacheKey),m.destroy()}}function T(m){o.remove(m)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:I,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:S}}function Iv(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,A){n.get(a)[o]=A}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Tv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Zd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(h){let d=0;return h.isInstancedMesh&&(d+=2),h.isSkinnedMesh&&(d+=1),d}function o(h,d,g,_,p,f){let y=n[t];return y===void 0?(y={id:h.id,object:h,geometry:d,material:g,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:f},n[t]=y):(y.id=h.id,y.object=h,y.geometry=d,y.material=g,y.materialVariant=a(h),y.groupOrder=_,y.renderOrder=h.renderOrder,y.z=p,y.group=f),t++,y}function A(h,d,g,_,p,f,y){y.reversedDepth===!0&&(p=-p);let I=o(h,d,g,_,p,f);g.transmission>0?i.push(I):g.transparent===!0?s.push(I):e.push(I)}function c(h,d,g,_,p,f){let y=o(h,d,g,_,p,f);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function l(h,d){e.length>1&&e.sort(h||Tv),i.length>1&&i.sort(d||Zd),s.length>1&&s.sort(d||Zd)}function u(){for(let h=t,d=n.length;h<d;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:A,unshift:c,finish:u,sort:l}}function Rv(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Wd,n.set(i,[a])):s>=r.length?(a=new Wd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Cv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Rt};break;case"SpotLight":e={position:new k,direction:new k,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function Pv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Nv=0;function Lv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Dv(n){let t=new Cv,e=Pv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new k);let s=new k,r=new be,a=new be;function o(c){let l=0,u=0,h=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let d=0,g=0,_=0,p=0,f=0,y=0,I=0,E=0,T=0,S=0,m=0,b=0,U=0,L=0;c.sort(Lv);for(let V=0,J=c.length;V<J;V++){let R=c[V],q=R.color,j=R.intensity,Q=R.distance,rt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Ds?rt=R.shadow.map.texture:rt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)l+=q.r*j,u+=q.g*j,h+=q.b*j;else if(R.isLightProbe){for(let Y=0;Y<9;Y++)i.probe[Y].addScaledVector(R.sh.coefficients[Y],j);L++}else if(R.isSunLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let it=R.shadow,at=e.get(R);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),i.sunShadow[g]=at,i.sunShadowMap[g]=rt;let Ct=it.getViewportCount();for(let qt=0;qt<Ct;qt++)i.sunShadowMatrix[_+qt]=it.getMatrix(qt),i.sunShadowCascade[_+qt]=it._cascadeData[qt];_+=Ct,g++}i.sun[d]=Y,d++}else if(R.isDirectionalLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let it=R.shadow,at=e.get(R);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,i.directionalShadow[p]=at,i.directionalShadowMap[p]=rt,i.directionalShadowMatrix[p]=R.shadow.matrix,T++}i.directional[p]=Y,p++}else if(R.isSpotLight){let Y=t.get(R);Y.position.setFromMatrixPosition(R.matrixWorld),Y.color.copy(q).multiplyScalar(j),Y.distance=Q,Y.coneCos=Math.cos(R.angle),Y.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),Y.decay=R.decay,i.spot[y]=Y;let it=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,it.updateMatrices(R),R.castShadow&&U++),i.spotLightMatrix[y]=it.matrix,R.castShadow){let at=e.get(R);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,i.spotShadow[y]=at,i.spotShadowMap[y]=rt,m++}y++}else if(R.isRectAreaLight){let Y=t.get(R);Y.color.copy(q).multiplyScalar(j),Y.halfWidth.set(R.width*.5,0,0),Y.halfHeight.set(0,R.height*.5,0),i.rectArea[I]=Y,I++}else if(R.isPointLight){let Y=t.get(R);if(Y.color.copy(R.color).multiplyScalar(R.intensity),Y.distance=R.distance,Y.decay=R.decay,R.castShadow){let it=R.shadow,at=e.get(R);at.shadowIntensity=it.intensity,at.shadowBias=it.bias,at.shadowNormalBias=it.normalBias,at.shadowRadius=it.radius,at.shadowMapSize=it.mapSize,at.shadowCameraNear=it.camera.near,at.shadowCameraFar=it.camera.far,i.pointShadow[f]=at,i.pointShadowMap[f]=rt,i.pointShadowMatrix[f]=R.shadow.matrix,S++}i.point[f]=Y,f++}else if(R.isHemisphereLight){let Y=t.get(R);Y.skyColor.copy(R.color).multiplyScalar(j),Y.groundColor.copy(R.groundColor).multiplyScalar(j),i.hemi[E]=Y,E++}}I>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=It.LTC_FLOAT_1,i.rectAreaLTC2=It.LTC_FLOAT_2):(i.rectAreaLTC1=It.LTC_HALF_1,i.rectAreaLTC2=It.LTC_HALF_2)),i.ambient[0]=l,i.ambient[1]=u,i.ambient[2]=h;let z=i.hash;(z.sunLength!==d||z.directionalLength!==p||z.pointLength!==f||z.spotLength!==y||z.rectAreaLength!==I||z.hemiLength!==E||z.numSunShadows!==g||z.numDirectionalShadows!==T||z.numPointShadows!==S||z.numSpotShadows!==m||z.numSpotMaps!==b||z.numLightProbes!==L)&&(i.sun.length=d,i.directional.length=p,i.spot.length=y,i.rectArea.length=I,i.point.length=f,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=m,i.spotShadowMap.length=m,i.spotLightMatrix.length=m+b-U,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=L,z.sunLength=d,z.directionalLength=p,z.pointLength=f,z.spotLength=y,z.rectAreaLength=I,z.hemiLength=E,z.numSunShadows=g,z.numDirectionalShadows=T,z.numPointShadows=S,z.numSpotShadows=m,z.numSpotMaps=b,z.numLightProbes=L,i.version=Nv++)}function A(c,l){let u=0,h=0,d=0,g=0,_=0,p=0,f=l.matrixWorldInverse;for(let y=0,I=c.length;y<I;y++){let E=c[y];if(E.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(f),u++}else if(E.isDirectionalLight){let T=i.directional[h];T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),h++}else if(E.isSpotLight){let T=i.spot[g];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(f),T.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(f),g++}else if(E.isRectAreaLight){let T=i.rectArea[_];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(f),a.identity(),r.copy(E.matrixWorld),r.premultiply(f),a.extractRotation(r),T.halfWidth.set(E.width*.5,0,0),T.halfHeight.set(0,E.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),_++}else if(E.isPointLight){let T=i.point[d];T.position.setFromMatrixPosition(E.matrixWorld),T.position.applyMatrix4(f),d++}else if(E.isHemisphereLight){let T=i.hemi[p];T.direction.setFromMatrixPosition(E.matrixWorld),T.direction.transformDirection(f),p++}}}return{setup:o,setupView:A,state:i}}function qd(n){let t=new Dv(n),e=[],i=[],s=[];function r(u){l.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function A(){t.setup(e),s.sort((u,h)=>u.priority-h.priority||u.id-h.id)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:l,setupLights:A,setupLightsView:c,pushLight:a,pushShadow:o}}function Bv(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new qd(n),t.set(s,[o])):r>=a.length?(o=new qd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Uv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fv=`uniform sampler2D shadow_pass;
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
}`,zv=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],Ov=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Yd=new be,no=new k,dh=new k;function Vv(n,t,e){let i=new Rs,s=new ce,r=new ce,a=new Ge,o=new EA,A=new bA,c={},l=e.maxTextureSize,u={[Ls]:wn,[wn]:Ls,[Fi]:Fi},h=new Ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:Uv,fragmentShader:Fv}),d=h.clone();d.defines.HORIZONTAL_PASS=1;let g=new Bn;g.setAttribute("position",new hn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new qe(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let f=this.type;this.render=function(S,m,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===ku&&(jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let U=n.getRenderTarget(),L=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),V=n.state;V.setBlending(er),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let J=f!==this.type;J&&m.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(q=>q.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,q=S.length;R<q;R++){let j=S[R],Q=j.shadow;if(Q===void 0){jt("WebGLShadowMap:",j,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let rt=Q.getFrameExtents();s.multiply(rt),r.copy(Q.mapSize),(s.x>l||s.y>l)&&(s.x>l&&(r.x=Math.floor(l/rt.x),s.x=r.x*rt.x,Q.mapSize.x=r.x),s.y>l&&(r.y=Math.floor(l/rt.y),s.y=r.y*rt.y,Q.mapSize.y=r.y));let Y=n.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=Y,Q.map===null||J===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Hr){if(j.isPointLight){jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Kn(s.x,s.y,{format:Ds,type:bi,minFilter:On,magFilter:On,generateMipmaps:!1}),Q.map.texture.name=j.name+".shadowMap",Q.map.depthTexture=new os(s.x,s.y,li),Q.map.depthTexture.name=j.name+".shadowMapDepth",Q.map.depthTexture.format=rs,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=En,Q.map.depthTexture.magFilter=En}else j.isPointLight?(Q.map=new so(s.x),Q.map.depthTexture=new za(s.x,Ei)):(Q.map=new Kn(s.x,s.y),Q.map.depthTexture=new os(s.x,s.y,Ei)),Q.map.depthTexture.name=j.name+".shadowMap",Q.map.depthTexture.format=rs,this.type===tr?(Q.map.depthTexture.compareFunction=Y?ih:nh,Q.map.depthTexture.minFilter=On,Q.map.depthTexture.magFilter=On):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=En,Q.map.depthTexture.magFilter=En);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let it=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();j.isPointLight!==!0&&Q.updateMatrices(j,b);let at=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:b.layers;for(let Ct=0;Ct<it;Ct++){let qt=Q.getCamera(Ct);if(j.isPointLight){let tt=Q.camera,St=Q.matrix,Nt=j.distance||tt.far;Nt!==tt.far&&(tt.far=Nt,tt.updateProjectionMatrix()),no.setFromMatrixPosition(j.matrixWorld),tt.position.copy(no),dh.copy(tt.position),dh.add(zv[Ct]),tt.up.copy(Ov[Ct]),tt.lookAt(dh),tt.updateMatrixWorld(),St.makeTranslation(-no.x,-no.y,-no.z),Yd.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(Yd,tt.coordinateSystem,tt.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)n.setRenderTarget(Q.map,Ct),n.clear();else{Ct===0&&(n.setRenderTarget(Q.map),n.clear());let tt=Q.getViewport(Ct);a.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),V.viewport(a)}i=Q.getFrustum(Ct),E(m,b,qt,j,at,this.type)}Q.isPointLightShadow!==!0&&this.type===Hr&&y(Q,b),Q.needsUpdate=!1}f=this.type,p.needsUpdate=!1,n.setRenderTarget(U,L,z)};function y(S,m){let b=t.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Kn(s.x,s.y,{format:Ds,type:bi}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(m,null,b,h,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(m,null,b,d,_,null)}function I(S,m,b,U){let L=null,z=b.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(z!==void 0)L=z;else if(L=b.isPointLight===!0?A:o,n.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let V=L.uuid,J=m.uuid,R=c[V];R===void 0&&(R={},c[V]=R);let q=R[J];q===void 0&&(q=L.clone(),R[J]=q,m.addEventListener("dispose",T)),L=q}if(L.visible=m.visible,L.wireframe=m.wireframe,U===Hr?L.side=m.shadowSide!==null?m.shadowSide:m.side:L.side=m.shadowSide!==null?m.shadowSide:u[m.side],L.alphaMap=m.alphaMap,L.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,L.map=m.map,L.clipShadows=m.clipShadows,L.clippingPlanes=m.clippingPlanes,L.clipIntersection=m.clipIntersection,L.displacementMap=m.displacementMap,L.displacementScale=m.displacementScale,L.displacementBias=m.displacementBias,L.wireframeLinewidth=m.wireframeLinewidth,L.linewidth=m.linewidth,b.isPointLight===!0&&L.isMeshDistanceMaterial===!0){let V=n.properties.get(L);V.light=b}return L}function E(S,m,b,U,L,z){if(S.visible===!1)return;if(S.layers.test(L)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&z===Hr)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,S.matrixWorld);let R=t.update(S),q=S.material;if(Array.isArray(q)){let j=R.groups;for(let Q=0,rt=j.length;Q<rt;Q++){let Y=j[Q],it=q[Y.materialIndex];if(it&&it.visible){let at=I(S,it,U,z);S.onBeforeShadow(n,S,m,b,R,at,Y),n.renderBufferDirect(b,null,R,at,S,Y),S.onAfterShadow(n,S,m,b,R,at,Y)}}}else if(q.visible){let j=I(S,q,U,z);S.onBeforeShadow(n,S,m,b,R,j,null),n.renderBufferDirect(b,null,R,j,S,null),S.onAfterShadow(n,S,m,b,R,j,null)}}let J=S.children;for(let R=0,q=J.length;R<q;R++)E(J[R],m,b,U,L,z)}function T(S){S.target.removeEventListener("dispose",T);for(let b in c){let U=c[b],L=S.target.uuid;L in U&&(U[L].dispose(),delete U[L])}}}function Gv(n,t){function e(){let N=!1,et=new Ge,X=null,xt=new Ge(0,0,0,0);return{setMask:function(lt){X!==lt&&!N&&(n.colorMask(lt,lt,lt,lt),X=lt)},setLocked:function(lt){N=lt},setClear:function(lt,ht,Ut,oe,ct){ct===!0&&(lt*=oe,ht*=oe,Ut*=oe),et.set(lt,ht,Ut,oe),xt.equals(et)===!1&&(n.clearColor(lt,ht,Ut,oe),xt.copy(et))},reset:function(){N=!1,X=null,xt.set(-1,0,0,0)}}}function i(){let N=!1,et=!1,X=null,xt=null,lt=null;return{setReversed:function(ht){if(et!==ht){let Ut=t.get("EXT_clip_control");ht?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),et=ht;let oe=lt;lt=null,this.setClear(oe)}},getReversed:function(){return et},setTest:function(ht){ht?Et(n.DEPTH_TEST):ne(n.DEPTH_TEST)},setMask:function(ht){X!==ht&&!N&&(n.depthMask(ht),X=ht)},setFunc:function(ht){if(et&&(ht=_d[ht]),xt!==ht){switch(ht){case aA:n.depthFunc(n.NEVER);break;case oA:n.depthFunc(n.ALWAYS);break;case AA:n.depthFunc(n.LESS);break;case Nr:n.depthFunc(n.LEQUAL);break;case cA:n.depthFunc(n.EQUAL);break;case lA:n.depthFunc(n.GEQUAL);break;case hA:n.depthFunc(n.GREATER);break;case uA:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xt=ht}},setLocked:function(ht){N=ht},setClear:function(ht){lt!==ht&&(lt=ht,et&&(ht=1-ht),n.clearDepth(ht))},reset:function(){N=!1,X=null,xt=null,lt=null,et=!1}}}function s(){let N=!1,et=null,X=null,xt=null,lt=null,ht=null,Ut=null,oe=null,ct=null;return{setTest:function(Ot){N||(Ot?Et(n.STENCIL_TEST):ne(n.STENCIL_TEST))},setMask:function(Ot){et!==Ot&&!N&&(n.stencilMask(Ot),et=Ot)},setFunc:function(Ot,ae,bt){(X!==Ot||xt!==ae||lt!==bt)&&(n.stencilFunc(Ot,ae,bt),X=Ot,xt=ae,lt=bt)},setOp:function(Ot,ae,bt){(ht!==Ot||Ut!==ae||oe!==bt)&&(n.stencilOp(Ot,ae,bt),ht=Ot,Ut=ae,oe=bt)},setLocked:function(Ot){N=Ot},setClear:function(Ot){ct!==Ot&&(n.clearStencil(Ot),ct=Ot)},reset:function(){N=!1,et=null,X=null,xt=null,lt=null,ht=null,Ut=null,oe=null,ct=null}}}let r=new e,a=new i,o=new s,A={},c=new WeakMap,l={},u={},h={},d=new WeakMap,g=[],_=null,p=!1,f=null,y=null,I=null,E=null,T=null,S=null,m=null,b=new Rt(0,0,0),U=0,L=!1,z=null,V=null,J=null,R=null,q=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,rt=0,Y=n.getParameter(n.VERSION);Y.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(Y)[1]),Q=rt>=1):Y.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),Q=rt>=2);let it=null,at={},Ct=n.getParameter(n.SCISSOR_BOX),qt=n.getParameter(n.VIEWPORT),tt=new Ge().fromArray(Ct),St=new Ge().fromArray(qt);function Nt(N,et,X,xt){let lt=new Uint8Array(4),ht=n.createTexture();n.bindTexture(N,ht),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ut=0;Ut<X;Ut++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,xt,0,n.RGBA,n.UNSIGNED_BYTE,lt):n.texImage2D(et+Ut,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lt);return ht}let kt={};kt[n.TEXTURE_2D]=Nt(n.TEXTURE_2D,n.TEXTURE_2D,1),kt[n.TEXTURE_CUBE_MAP]=Nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),kt[n.TEXTURE_2D_ARRAY]=Nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),kt[n.TEXTURE_3D]=Nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Et(n.DEPTH_TEST),a.setFunc(Nr),vn(!1),Be(Fl),Et(n.CULL_FACE),rn(er);function Et(N){l[N]!==!0&&(n.enable(N),l[N]=!0)}function ne(N){l[N]!==!1&&(n.disable(N),l[N]=!1)}function Qe(N,et){return h[N]!==et?(n.bindFramebuffer(N,et),h[N]=et,N===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=et),N===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=et),!0):!1}function Qt(N,et){let X=g,xt=!1;if(N){X=d.get(et),X===void 0&&(X=[],d.set(et,X));let lt=N.textures;if(X.length!==lt.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ht=0,Ut=lt.length;ht<Ut;ht++)X[ht]=n.COLOR_ATTACHMENT0+ht;X.length=lt.length,xt=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,xt=!0);xt&&n.drawBuffers(X)}function me(N){return _!==N?(n.useProgram(N),_=N,!0):!1}let _e={[nr]:n.FUNC_ADD,[Qu]:n.FUNC_SUBTRACT,[Zu]:n.FUNC_REVERSE_SUBTRACT};_e[Wu]=n.MIN,_e[qu]=n.MAX;let he={[Yu]:n.ZERO,[Ju]:n.ONE,[Xu]:n.SRC_COLOR,[Gl]:n.SRC_ALPHA,[nd]:n.SRC_ALPHA_SATURATE,[td]:n.DST_COLOR,[Ku]:n.DST_ALPHA,[ju]:n.ONE_MINUS_SRC_COLOR,[kl]:n.ONE_MINUS_SRC_ALPHA,[ed]:n.ONE_MINUS_DST_COLOR,[$u]:n.ONE_MINUS_DST_ALPHA,[id]:n.CONSTANT_COLOR,[sd]:n.ONE_MINUS_CONSTANT_COLOR,[rd]:n.CONSTANT_ALPHA,[ad]:n.ONE_MINUS_CONSTANT_ALPHA};function rn(N,et,X,xt,lt,ht,Ut,oe,ct,Ot){if(N===er){p===!0&&(ne(n.BLEND),p=!1);return}if(p===!1&&(Et(n.BLEND),p=!0),N!==Hu){if(N!==f||Ot!==L){if((y!==nr||T!==nr)&&(n.blendEquation(n.FUNC_ADD),y=nr,T=nr),Ot)switch(N){case Qr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zl:n.blendFunc(n.ONE,n.ONE);break;case Ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Vl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:te("WebGLState: Invalid blending: ",N);break}else switch(N){case Qr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case zl:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ol:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vl:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",N);break}I=null,E=null,S=null,m=null,b.set(0,0,0),U=0,f=N,L=Ot}return}lt=lt||et,ht=ht||X,Ut=Ut||xt,(et!==y||lt!==T)&&(n.blendEquationSeparate(_e[et],_e[lt]),y=et,T=lt),(X!==I||xt!==E||ht!==S||Ut!==m)&&(n.blendFuncSeparate(he[X],he[xt],he[ht],he[Ut]),I=X,E=xt,S=ht,m=Ut),(oe.equals(b)===!1||ct!==U)&&(n.blendColor(oe.r,oe.g,oe.b,ct),b.copy(oe),U=ct),f=N,L=!1}function Ze(N,et){N.side===Fi?ne(n.CULL_FACE):Et(n.CULL_FACE);let X=N.side===wn;et&&(X=!X),vn(X),N.blending===Qr&&N.transparent===!1?rn(er):rn(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let xt=N.stencilWrite;o.setTest(xt),xt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),tn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Et(n.SAMPLE_ALPHA_TO_COVERAGE):ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function vn(N){z!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),z=N)}function Be(N){N!==Vu?(Et(n.CULL_FACE),N!==V&&(N===Fl?n.cullFace(n.BACK):N===Gu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ne(n.CULL_FACE),V=N}function Hn(N){N!==J&&(Q&&n.lineWidth(N),J=N)}function tn(N,et,X){N?(Et(n.POLYGON_OFFSET_FILL),(R!==et||q!==X)&&(R=et,q=X,a.getReversed()&&(et=-et,X=-X),n.polygonOffset(et,X))):ne(n.POLYGON_OFFSET_FILL)}function an(N){N?Et(n.SCISSOR_TEST):ne(n.SCISSOR_TEST)}function en(N){N===void 0&&(N=n.TEXTURE0+j-1),it!==N&&(n.activeTexture(N),it=N)}function ln(N,et,X){X===void 0&&(it===null?X=n.TEXTURE0+j-1:X=it);let xt=at[X];xt===void 0&&(xt={type:void 0,texture:void 0},at[X]=xt),(xt.type!==N||xt.texture!==et)&&(it!==X&&(n.activeTexture(X),it=X),n.bindTexture(N,et||kt[N]),xt.type=N,xt.texture=et)}function D(){let N=at[it];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Mn(){try{n.compressedTexImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function Pe(){try{n.compressedTexImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function Ie(){try{n.texSubImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function gt(){try{n.texSubImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function Ht(){try{n.compressedTexSubImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function $t(){try{n.texStorage2D(...arguments)}catch(N){te("WebGLState:",N)}}function w(){try{n.texStorage3D(...arguments)}catch(N){te("WebGLState:",N)}}function M(){try{n.texImage2D(...arguments)}catch(N){te("WebGLState:",N)}}function G(){try{n.texImage3D(...arguments)}catch(N){te("WebGLState:",N)}}function At(N){return u[N]!==void 0?u[N]:n.getParameter(N)}function nt(N,et){u[N]!==et&&(n.pixelStorei(N,et),u[N]=et)}function ft(N){tt.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),tt.copy(N))}function Mt(N){St.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),St.copy(N))}function K(N,et){let X=c.get(et);X===void 0&&(X=new WeakMap,c.set(et,X));let xt=X.get(N);xt===void 0&&(xt=n.getUniformBlockIndex(et,N.name),n.uniformBlockBinding(et,xt,xt),X.set(N,xt))}function $(N,et,X){let lt=c.get(et).get(N);A[lt]!==X&&(n.bindBufferBase(n.UNIFORM_BUFFER,lt,X),A[lt]=X)}function pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),l={},u={},it=null,at={},h={},A={},d=new WeakMap,g=[],_=null,p=!1,f=null,y=null,I=null,E=null,T=null,S=null,m=null,b=new Rt(0,0,0),U=0,L=!1,z=null,V=null,J=null,R=null,q=null,tt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Et,disable:ne,bindFramebuffer:Qe,drawBuffers:Qt,useProgram:me,setBlending:rn,setMaterial:Ze,setFlipSided:vn,setCullFace:Be,setLineWidth:Hn,setPolygonOffset:tn,setScissorTest:an,activeTexture:en,bindTexture:ln,unbindTexture:D,compressedTexImage2D:Mn,compressedTexImage3D:Pe,texImage2D:M,texImage3D:G,pixelStorei:nt,getParameter:At,updateUBOMapping:K,uniformBlockBinding:$,texStorage2D:$t,texStorage3D:w,texSubImage2D:Ie,texSubImage3D:gt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:Ht,scissor:ft,viewport:Mt,reset:pt}}function kv(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,A=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ce,l=new WeakMap,u=new Set,h,d=new WeakMap,g=new Set,_=new FinalizationRegistry(w=>g.delete(w)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(w,M){return p?new OffscreenCanvas(w,M):Ra("canvas")}function y(w,M,G){let At=1,nt=$t(w);if((nt.width>G||nt.height>G)&&(At=G/Math.max(nt.width,nt.height)),At<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let ft=Math.floor(At*nt.width),Mt=Math.floor(At*nt.height);h===void 0&&(h=f(ft,Mt));let K=M?f(ft,Mt):h;return K.width=ft,K.height=Mt,K.getContext("2d").drawImage(w,0,0,ft,Mt),jt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+ft+"x"+Mt+")."),K}else return"data"in w&&jt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),w;return w}function I(w){return w.generateMipmaps}function E(w){n.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,M,G,At,nt,ft=!1){if(w!==null){if(n[w]!==void 0)return n[w];jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Mt;At&&(Mt=t.get("EXT_texture_norm16"),Mt||jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=M;if(M===n.RED&&(G===n.FLOAT&&(K=n.R32F),G===n.HALF_FLOAT&&(K=n.R16F),G===n.UNSIGNED_BYTE&&(K=n.R8),G===n.UNSIGNED_SHORT&&Mt&&(K=Mt.R16_EXT),G===n.SHORT&&Mt&&(K=Mt.R16_SNORM_EXT)),M===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.R8UI),G===n.UNSIGNED_SHORT&&(K=n.R16UI),G===n.UNSIGNED_INT&&(K=n.R32UI),G===n.BYTE&&(K=n.R8I),G===n.SHORT&&(K=n.R16I),G===n.INT&&(K=n.R32I)),M===n.RG&&(G===n.FLOAT&&(K=n.RG32F),G===n.HALF_FLOAT&&(K=n.RG16F),G===n.UNSIGNED_BYTE&&(K=n.RG8),G===n.UNSIGNED_SHORT&&Mt&&(K=Mt.RG16_EXT),G===n.SHORT&&Mt&&(K=Mt.RG16_SNORM_EXT)),M===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RG8UI),G===n.UNSIGNED_SHORT&&(K=n.RG16UI),G===n.UNSIGNED_INT&&(K=n.RG32UI),G===n.BYTE&&(K=n.RG8I),G===n.SHORT&&(K=n.RG16I),G===n.INT&&(K=n.RG32I)),M===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGB8UI),G===n.UNSIGNED_SHORT&&(K=n.RGB16UI),G===n.UNSIGNED_INT&&(K=n.RGB32UI),G===n.BYTE&&(K=n.RGB8I),G===n.SHORT&&(K=n.RGB16I),G===n.INT&&(K=n.RGB32I)),M===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),G===n.UNSIGNED_INT&&(K=n.RGBA32UI),G===n.BYTE&&(K=n.RGBA8I),G===n.SHORT&&(K=n.RGBA16I),G===n.INT&&(K=n.RGBA32I)),M===n.RGB&&(G===n.UNSIGNED_SHORT&&Mt&&(K=Mt.RGB16_EXT),G===n.SHORT&&Mt&&(K=Mt.RGB16_SNORM_EXT),G===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),M===n.RGBA){let $=ft?Ta:pe.getTransfer(nt);G===n.FLOAT&&(K=n.RGBA32F),G===n.HALF_FLOAT&&(K=n.RGBA16F),G===n.UNSIGNED_BYTE&&(K=$===Ee?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT&&Mt&&(K=Mt.RGBA16_EXT),G===n.SHORT&&Mt&&(K=Mt.RGBA16_SNORM_EXT),G===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function m(w,M){let G;return w?M===null||M===Ei||M===sr?G=n.DEPTH24_STENCIL8:M===li?G=n.DEPTH32F_STENCIL8:M===Wr&&(G=n.DEPTH24_STENCIL8,jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ei||M===sr?G=n.DEPTH_COMPONENT24:M===li?G=n.DEPTH_COMPONENT32F:M===Wr&&(G=n.DEPTH_COMPONENT16),G}function b(w,M){return I(w)===!0||w.isFramebufferTexture&&w.minFilter!==En&&w.minFilter!==On?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function U(w){let M=new WeakRef(w);i.get(w).__ref=M,g.add(M),_.register(w,M,M)}function L(w){let M=i.get(w).__ref;M!==void 0&&(g.delete(M),_.unregister(M))}function z(w){J(w.target)}function V(w){R(w.target)}function J(w){w.removeEventListener("dispose",z),L(w),j(w),w.isVideoTexture&&l.delete(w),w.isHTMLTexture&&u.delete(w)}function R(w){w.removeEventListener("dispose",V),L(w),rt(w)}function q(){for(let w of g){let M=w.deref();M!==void 0&&(M.isRenderTarget===!0?R(M):J(M))}g.clear(),u.clear()}function j(w){let M=i.get(w);if(M.__webglInit===void 0)return;let G=w.source,At=d.get(G);if(At){let nt=At[M.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&Q(w),Object.keys(At).length===0&&d.delete(G)}i.remove(w)}function Q(w){let M=i.get(w);n.deleteTexture(M.__webglTexture);let G=w.source,At=d.get(G);delete At[M.__cacheKey],a.memory.textures--}function rt(w){let M=i.get(w);M.__depthDisposeCallback&&M.__depthDisposeCallback();let G=w.depthTexture;if(G&&G.renderTarget===w&&J(G),w.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(M.__webglFramebuffer[nt]))for(let ft=0;ft<M.__webglFramebuffer[nt].length;ft++)n.deleteFramebuffer(M.__webglFramebuffer[nt][ft]);else n.deleteFramebuffer(M.__webglFramebuffer[nt]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[nt])}else{if(Array.isArray(M.__webglFramebuffer))for(let nt=0;nt<M.__webglFramebuffer.length;nt++)n.deleteFramebuffer(M.__webglFramebuffer[nt]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let nt=0;nt<M.__webglColorRenderbuffer.length;nt++)M.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[nt]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let At=w.textures;for(let nt=0,ft=At.length;nt<ft;nt++){let Mt=i.get(At[nt]);Mt.__webglTexture&&(n.deleteTexture(Mt.__webglTexture),a.memory.textures--),i.remove(At[nt])}i.remove(w)}let Y=0;function it(){Y=0}function at(){return Y}function Ct(w){Y=w}function qt(){let w=Y;return w>=s.maxTextures&&jt("WebGLTextures: Trying to use "+(w+1)+" texture units while this GPU supports only "+s.maxTextures),Y+=1,w}function tt(w){let M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.mipmapsAutoUpdate),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function St(w,M){let G=i.get(w);if(w.isVideoTexture&&Oe(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&G.__version!==w.version){let At=w.image;if(At===null)jt("WebGLRenderer: Texture marked for update but no image data found.");else if(At.complete===!1)jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(G,w,M);return}}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+M)}function Nt(w,M){let G=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){Ze(G,w,M);return}else w.isExternalTexture&&(G.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+M)}function kt(w,M){let G=i.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){Ze(G,w,M);return}e.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+M)}function Et(w,M){let G=i.get(w);if(w.version>0&&G.__version!==w.version){vn(G,w,M);return}e.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+M)}let ne={[dA]:n.REPEAT,[Pi]:n.CLAMP_TO_EDGE,[fA]:n.MIRRORED_REPEAT},Qe={[En]:n.NEAREST,[cd]:n.NEAREST_MIPMAP_NEAREST,[Ya]:n.NEAREST_MIPMAP_LINEAR,[On]:n.LINEAR,[VA]:n.LINEAR_MIPMAP_NEAREST,[As]:n.LINEAR_MIPMAP_LINEAR},Qt={[dd]:n.NEVER,[sh]:n.ALWAYS,[fd]:n.LESS,[nh]:n.LEQUAL,[pd]:n.EQUAL,[ih]:n.GEQUAL,[md]:n.GREATER,[gd]:n.NOTEQUAL};function me(w,M){if(M.type===li&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===On||M.magFilter===VA||M.magFilter===Ya||M.magFilter===As||M.minFilter===On||M.minFilter===VA||M.minFilter===Ya||M.minFilter===As)&&jt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,ne[M.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,ne[M.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,ne[M.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,Qe[M.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,Qe[M.minFilter]),M.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Qt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===En||M.minFilter!==Ya&&M.minFilter!==As||M.type===li&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){let G=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function _e(w,M){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",z),U(M));let At=M.source,nt=d.get(At);nt===void 0&&(nt={},d.set(At,nt));let ft=tt(M);if(ft!==w.__cacheKey){nt[ft]===void 0&&(nt[ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,G=!0),nt[ft].usedTimes++;let Mt=nt[w.__cacheKey];Mt!==void 0&&(nt[w.__cacheKey].usedTimes--,Mt.usedTimes===0&&Q(M)),w.__cacheKey=ft,w.__webglTexture=nt[ft].texture}return G}function he(w,M,G){return Math.floor(Math.floor(w/G)/M)}function rn(w,M,G,At){let ft=w.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,M.width,M.height,G,At,M.data);else{ft.sort((N,et)=>N.start-et.start);let Mt=0;for(let N=1;N<ft.length;N++){let et=ft[Mt],X=ft[N],xt=et.start+et.count,lt=he(X.start,M.width,4),ht=he(et.start,M.width,4);X.start<=xt+1&&lt===ht&&he(X.start+X.count-1,M.width,4)===lt?et.count=Math.max(et.count,X.start+X.count-et.start):(++Mt,ft[Mt]=X)}ft.length=Mt+1;let K=e.getParameter(n.UNPACK_ROW_LENGTH),$=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,M.width);for(let N=0,et=ft.length;N<et;N++){let X=ft[N],xt=Math.floor(X.start/4),lt=Math.ceil(X.count/4),ht=xt%M.width,Ut=Math.floor(xt/M.width),oe=lt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,ht),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(n.TEXTURE_2D,0,ht,Ut,oe,ct,G,At,M.data)}w.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,K),e.pixelStorei(n.UNPACK_SKIP_PIXELS,$),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function Ze(w,M,G){let At=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(At=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(At=n.TEXTURE_3D);let nt=_e(w,M),ft=M.source;e.bindTexture(At,w.__webglTexture,n.TEXTURE0+G);let Mt=i.get(ft);if(ft.version!==Mt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+G),(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)===!1){let ct=pe.getPrimaries(pe.workingColorSpace),Ot=M.colorSpace===ls?null:pe.getPrimaries(M.colorSpace),ae=M.colorSpace===ls||ct===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae)}e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment);let $=y(M.image,!1,s.maxTextureSize);$=Ht(M,$);let pt=r.convert(M.format,M.colorSpace),N=r.convert(M.type),et=S(M.internalFormat,pt,N,M.normalized,M.colorSpace,M.isVideoTexture);me(At,M);let X,xt=M.mipmaps,lt=M.isVideoTexture!==!0,ht=Mt.__version===void 0||nt===!0,Ut=ft.dataReady,oe=b(M,$);if(M.isDepthTexture)et=m(M.format===cs,M.type),ht&&(lt?e.texStorage2D(n.TEXTURE_2D,1,et,$.width,$.height):e.texImage2D(n.TEXTURE_2D,0,et,$.width,$.height,0,pt,N,null));else if(M.isDataTexture)if(xt.length>0){lt&&ht&&e.texStorage2D(n.TEXTURE_2D,oe,et,xt[0].width,xt[0].height);for(let ct=0,Ot=xt.length;ct<Ot;ct++)X=xt[ct],lt?Ut&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,X.width,X.height,pt,N,X.data):e.texImage2D(n.TEXTURE_2D,ct,et,X.width,X.height,0,pt,N,X.data);M.generateMipmaps=!1}else lt?(ht&&e.texStorage2D(n.TEXTURE_2D,oe,et,$.width,$.height),Ut&&rn(M,$,pt,N)):e.texImage2D(n.TEXTURE_2D,0,et,$.width,$.height,0,pt,N,$.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){lt&&ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,oe,et,xt[0].width,xt[0].height,$.depth);for(let ct=0,Ot=xt.length;ct<Ot;ct++)if(X=xt[ct],M.format!==Si)if(pt!==null)if(lt){if(Ut)if(M.layerUpdates.size>0){let ae=hh(X.width,X.height,M.format,M.type);for(let bt of M.layerUpdates){let ve=X.data.subarray(bt*ae/X.data.BYTES_PER_ELEMENT,(bt+1)*ae/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,bt,X.width,X.height,1,pt,ve)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,X.width,X.height,$.depth,pt,X.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,et,X.width,X.height,$.depth,0,X.data,0,0);else jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?Ut&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,X.width,X.height,$.depth,pt,N,X.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,et,X.width,X.height,$.depth,0,pt,N,X.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{lt&&ht&&e.texStorage2D(n.TEXTURE_2D,oe,et,xt[0].width,xt[0].height);for(let ct=0,Ot=xt.length;ct<Ot;ct++)X=xt[ct],M.format!==Si?pt!==null?lt?Ut&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,X.width,X.height,pt,X.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,et,X.width,X.height,0,X.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?Ut&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,X.width,X.height,pt,N,X.data):e.texImage2D(n.TEXTURE_2D,ct,et,X.width,X.height,0,pt,N,X.data)}else if(M.isDataArrayTexture)if(lt){if(ht&&e.texStorage3D(n.TEXTURE_2D_ARRAY,oe,et,$.width,$.height,$.depth),Ut)if(M.layerUpdates.size>0){let ct=hh($.width,$.height,M.format,M.type);for(let Ot of M.layerUpdates){let ae=$.data.subarray(Ot*ct/$.data.BYTES_PER_ELEMENT,(Ot+1)*ct/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ot,$.width,$.height,1,pt,N,ae)}M.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,pt,N,$.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,$.width,$.height,$.depth,0,pt,N,$.data);else if(M.isData3DTexture)lt?(ht&&e.texStorage3D(n.TEXTURE_3D,oe,et,$.width,$.height,$.depth),Ut&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,pt,N,$.data)):e.texImage3D(n.TEXTURE_3D,0,et,$.width,$.height,$.depth,0,pt,N,$.data);else if(M.isFramebufferTexture){if(ht)if(lt)e.texStorage2D(n.TEXTURE_2D,oe,et,$.width,$.height);else{let ct=$.width,Ot=$.height;for(let ae=0;ae<oe;ae++)e.texImage2D(n.TEXTURE_2D,ae,et,ct,Ot,0,pt,N,null),ct>>=1,Ot>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in n){let ct=n.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),$.parentNode!==ct){ct.appendChild($),u.add(M),ct.onpaint=Ot=>{let ae=Ot.changedElements;for(let bt of u)ae.includes(bt.image)&&(bt.needsUpdate=!0)},ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,$);else{let ae=n.RGBA,bt=n.RGBA,ve=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ae,bt,ve,$)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(xt.length>0){if(lt&&ht){let ct=$t(xt[0]);e.texStorage2D(n.TEXTURE_2D,oe,et,ct.width,ct.height)}for(let ct=0,Ot=xt.length;ct<Ot;ct++)X=xt[ct],lt?Ut&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,pt,N,X):e.texImage2D(n.TEXTURE_2D,ct,et,pt,N,X);M.generateMipmaps=!1}else if(lt){if(ht){let ct=$t($);e.texStorage2D(n.TEXTURE_2D,oe,et,ct.width,ct.height)}Ut&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,N,$)}else e.texImage2D(n.TEXTURE_2D,0,et,pt,N,$);I(M)&&M.mipmapsAutoUpdate===!0&&E(At),Mt.__version=ft.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function vn(w,M,G){if(M.image.length!==6)return;let At=_e(w,M),nt=M.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+G);let ft=i.get(nt);if(nt.version!==ft.__version||At===!0){e.activeTexture(n.TEXTURE0+G);let Mt=pe.getPrimaries(pe.workingColorSpace),K=M.colorSpace===ls?null:pe.getPrimaries(M.colorSpace),$=M.colorSpace===ls||Mt===K?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let pt=M.isCompressedTexture||M.image[0].isCompressedTexture,N=M.image[0]&&M.image[0].isDataTexture,et=[];for(let bt=0;bt<6;bt++)!pt&&!N?et[bt]=y(M.image[bt],!0,s.maxCubemapSize):et[bt]=N?M.image[bt].image:M.image[bt],et[bt]=Ht(M,et[bt]);let X=et[0],xt=r.convert(M.format,M.colorSpace),lt=r.convert(M.type),ht=S(M.internalFormat,xt,lt,M.normalized,M.colorSpace),Ut=M.isVideoTexture!==!0,oe=ft.__version===void 0||At===!0,ct=nt.dataReady,Ot=b(M,X);me(n.TEXTURE_CUBE_MAP,M);let ae;if(M.isDepthTexture){if(ht=m(M.format===cs,M.type),oe)if(Ut)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,ht,X.width,X.height);else for(let bt=0;bt<6;bt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ht,X.width,X.height,0,xt,lt,null)}else if(pt){Ut&&oe&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,ht,X.width,X.height);for(let bt=0;bt<6;bt++){ae=et[bt].mipmaps;for(let ve=0;ve<ae.length;ve++){let Re=ae[ve];M.format!==Si?xt!==null?Ut?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,0,0,Re.width,Re.height,xt,Re.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,ht,Re.width,Re.height,0,Re.data):jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,0,0,Re.width,Re.height,xt,lt,Re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve,ht,Re.width,Re.height,0,xt,lt,Re.data)}}}else{if(ae=M.mipmaps,Ut&&oe){ae.length>0&&Ot++;let bt=$t(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ot,ht,bt.width,bt.height)}for(let bt=0;bt<6;bt++)if(N){Ut?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,et[bt].width,et[bt].height,xt,lt,et[bt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ht,et[bt].width,et[bt].height,0,xt,lt,et[bt].data);for(let ve=0;ve<ae.length;ve++){let Tn=ae[ve].image[bt].image;Ut?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,0,0,Tn.width,Tn.height,xt,lt,Tn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,ht,Tn.width,Tn.height,0,xt,lt,Tn.data)}}else{Ut?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,0,0,xt,lt,et[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0,ht,xt,lt,et[bt]);for(let ve=0;ve<ae.length;ve++){let Re=ae[ve];Ut?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,0,0,xt,lt,Re.image[bt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,ve+1,ht,xt,lt,Re.image[bt])}}}I(M)&&M.mipmapsAutoUpdate===!0&&E(n.TEXTURE_CUBE_MAP),ft.__version=nt.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Be(w,M,G,At,nt,ft){let Mt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),$=S(G.internalFormat,Mt,K,G.normalized,G.colorSpace),pt=i.get(M),N=i.get(G);if(N.__renderTarget=M,!pt.__hasExternalTextures){let et=Math.max(1,M.width>>ft),X=Math.max(1,M.height>>ft);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,ft,$,et,X,M.depth,0,Mt,K,null):e.texImage2D(nt,ft,$,et,X,0,Mt,K,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),gt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,At,nt,N.__webglTexture,0,Ie(M)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,At,nt,N.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Hn(w,M,G){if(n.bindRenderbuffer(n.RENDERBUFFER,w),M.depthBuffer){let At=M.depthTexture,nt=At&&At.isDepthTexture?At.type:null,ft=m(M.stencilBuffer,nt),Mt=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;gt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(M),ft,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(M),ft,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ft,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,w)}else{let At=M.textures;for(let nt=0;nt<At.length;nt++){let ft=At[nt],Mt=r.convert(ft.format,ft.colorSpace),K=r.convert(ft.type),$=S(ft.internalFormat,Mt,K,ft.normalized,ft.colorSpace);gt(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ie(M),$,M.width,M.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie(M),$,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,$,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function tn(w,M,G){let At=M.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(M.depthTexture);nt.__renderTarget=M;let ft=At?M.depthTexture.image[0]:M.depthTexture.image;(!nt.__webglTexture||ft.width!==M.width||ft.height!==M.height)&&(ft.width=M.width,ft.height=M.height,M.depthTexture.needsUpdate=!0),At?Et(M.depthTexture,0):St(M.depthTexture,0);let Mt=nt.__webglTexture,K=Ie(M),$=At?n.TEXTURE_CUBE_MAP_POSITIVE_X+G:n.TEXTURE_2D,pt=M.depthTexture.format===cs?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(M.depthTexture.format===rs)gt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,$,Mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pt,$,Mt,0);else if(M.depthTexture.format===cs)gt(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,$,Mt,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,pt,$,Mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(w){let M=i.get(w),G=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){let At=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),At){let nt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,At.removeEventListener("dispose",nt)};At.addEventListener("dispose",nt),M.__depthDisposeCallback=nt}M.__boundDepthTexture=At}if(w.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let At=0;At<6;At++)tn(M.__webglFramebuffer[At],w,At);else w.texture.mipmaps.length>0?tn(M.__webglFramebuffer[0],w,0):tn(M.__webglFramebuffer,w,0);else if(G){M.__webglDepthbuffer=[];for(let At=0;At<6;At++)if(e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[At]),M.__webglDepthbuffer[At]===void 0)M.__webglDepthbuffer[At]=n.createRenderbuffer(),Hn(M.__webglDepthbuffer[At],w,!1);else{let nt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=M.__webglDepthbuffer[At];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ft)}}else if(w.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),Hn(M.__webglDepthbuffer,w,!1);else{let nt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function en(w,M,G){let At=i.get(w);M!==void 0&&Be(At.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&an(w)}function ln(w){let M=w.texture,G=i.get(w),At=i.get(M);w.addEventListener("dispose",V),U(w);let nt=w.textures,ft=w.isWebGLCubeRenderTarget===!0,Mt=nt.length>1;if(Mt||(At.__webglTexture===void 0&&(At.__webglTexture=n.createTexture()),At.__version=M.version,a.memory.textures++),ft){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(M.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let $=0;$<M.mipmaps.length;$++)G.__webglFramebuffer[K][$]=n.createFramebuffer()}else G.__webglFramebuffer[K]=n.createFramebuffer()}else{if(M.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<M.mipmaps.length;K++)G.__webglFramebuffer[K]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let K=0,$=nt.length;K<$;K++){let pt=i.get(nt[K]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&gt(w)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<nt.length;K++){let $=nt[K];G.__webglColorRenderbuffer[K]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let pt=r.convert($.format,$.colorSpace),N=r.convert($.type),et=S($.internalFormat,pt,N,$.normalized,$.colorSpace,w.isXRRenderTarget===!0),X=Ie(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,X,et,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,G.__webglColorRenderbuffer[K])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),Hn(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,At.__webglTexture),me(n.TEXTURE_CUBE_MAP,M);for(let K=0;K<6;K++)if(M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)Be(G.__webglFramebuffer[K][$],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,$);else Be(G.__webglFramebuffer[K],w,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);I(M)?E(n.TEXTURE_CUBE_MAP):M.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}else if(Mt){for(let K=0,$=nt.length;K<$;K++){let pt=nt[K],N=i.get(pt),et=n.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(et=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,N.__webglTexture),me(et,pt),Be(G.__webglFramebuffer,w,pt,n.COLOR_ATTACHMENT0+K,et,0),I(pt)&&E(et)}e.unbindTexture()}else{let K=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(K=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(K,At.__webglTexture),me(K,M),M.mipmaps.length>0)for(let $=0;$<M.mipmaps.length;$++)Be(G.__webglFramebuffer[$],w,M,n.COLOR_ATTACHMENT0,K,$);else Be(G.__webglFramebuffer,w,M,n.COLOR_ATTACHMENT0,K,0);I(M)?E(K):M.mipmaps.length>0&&n.texParameteri(K,n.TEXTURE_MAX_LEVEL,M.mipmaps.length-1),e.unbindTexture()}w.depthBuffer&&an(w)}function D(w){let M=w.textures;for(let G=0,At=M.length;G<At;G++){let nt=M[G];if(I(nt)&&nt.mipmapsAutoUpdate===!0){let ft=T(w),Mt=i.get(nt).__webglTexture;e.bindTexture(ft,Mt),E(ft),e.unbindTexture()}}}let Mn=[];function Pe(w){if(w.samples>0){if(gt(w)===!1){let M=w.textures,G=w.width,At=w.height,nt=n.COLOR_BUFFER_BIT,ft=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(w),K=M.length>1;if(K)for(let pt=0;pt<M.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),w.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let pt=0;pt<M.length;pt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),K){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);let N=i.get(M[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,N,0)}n.blitFramebuffer(0,0,G,At,0,0,G,At,nt,n.NEAREST),A===!0&&(Mn.length=0,Mn.push(n.COLOR_ATTACHMENT0+pt),w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&Mn.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Mn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),K)for(let pt=0;pt<M.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[pt]);let N=i.get(M[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,N,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.storeMultisampledDepthBuffer===!1&&A){let M=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function Ie(w){return Math.min(s.maxSamples,w.samples)}function gt(w){let M=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Oe(w){let M=a.render.frame;l.get(w)!==M&&(l.set(w,M),w.update())}function Ht(w,M){let G=w.colorSpace,At=w.format,nt=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==Ia&&G!==ls&&(pe.getTransfer(G)===Ee?(At!==Si||nt!==Zn)&&jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",G)),M}function $t(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=qt,this.resetTextureUnits=it,this.getTextureUnits=at,this.setTextureUnits=Ct,this.setTexture2D=St,this.setTexture2DArray=Nt,this.setTexture3D=kt,this.setTextureCube=Et,this.rebindTextures=en,this.setupRenderTarget=ln,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Pe,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=gt,this.dispose=q}function Hv(n,t){function e(i,s=ls){let r,a=pe.getTransfer(s);if(i===Zn)return n.UNSIGNED_BYTE;if(i===kA)return n.UNSIGNED_SHORT_4_4_4_4;if(i===HA)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===$l)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Xl)return n.BYTE;if(i===jl)return n.SHORT;if(i===Wr)return n.UNSIGNED_SHORT;if(i===GA)return n.INT;if(i===Ei)return n.UNSIGNED_INT;if(i===li)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===th)return n.ALPHA;if(i===eh)return n.RGB;if(i===Si)return n.RGBA;if(i===rs)return n.DEPTH_COMPONENT;if(i===cs)return n.DEPTH_STENCIL;if(i===QA)return n.RED;if(i===ZA)return n.RED_INTEGER;if(i===Ds)return n.RG;if(i===WA)return n.RG_INTEGER;if(i===qA)return n.RGBA_INTEGER;if(i===Ja||i===Xa||i===ja||i===Ka)if(a===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ja)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ja)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Xa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ja)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ka)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===YA||i===JA||i===XA||i===jA)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===YA)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===JA)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===XA)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===jA)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===KA||i===$A||i===tc||i===ec||i===nc||i===$a||i===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===KA||i===$A)return a===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===tc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ec)return r.COMPRESSED_R11_EAC;if(i===nc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===$a)return r.COMPRESSED_RG11_EAC;if(i===ic)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===sc||i===rc||i===ac||i===oc||i===Ac||i===cc||i===lc||i===hc||i===uc||i===dc||i===fc||i===pc||i===mc||i===gc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===sc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===rc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===oc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ac)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===cc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===lc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===hc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===uc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===fc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===pc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===mc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===gc)return a===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===xc||i===vc||i===Mc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===xc)return a===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Mc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===yc||i===_c||i===to||i===Ec)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===yc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ec)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Qv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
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

}`,Mh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Oa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Ui({vertexShader:Qv,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new qe(new $n(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends Ni{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",A=1,c=null,l=null,u=null,h=null,d=null,g=null,_=typeof XRWebGLBinding<"u",p=new Mh,f={},y=e.getContextAttributes(),I=null,E=null,T=[],S=[],m=new ce,b=null,U=null,L=new Ln;L.viewport=new Ge;let z=new Ln;z.viewport=new Ge;let V=[L,z],J=new UA,R=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let St=T[tt];return St===void 0&&(St=new Fr,T[tt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(tt){let St=T[tt];return St===void 0&&(St=new Fr,T[tt]=St),St.getGripSpace()},this.getHand=function(tt){let St=T[tt];return St===void 0&&(St=new Fr,T[tt]=St),St.getHandSpace()};function j(tt){let St=S.indexOf(tt.inputSource);if(St===-1)return;let Nt=T[St];Nt!==void 0&&(Nt.update(tt.inputSource,tt.frame,c||a),Nt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Q(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",rt);for(let tt=0;tt<T.length;tt++){let St=S[tt];St!==null&&(S[tt]=null,T[tt].disconnect(St))}R=null,q=null,p.reset();for(let tt in f)delete f[tt];if(t.setRenderTarget(I),d=null,h=null,u=null,s=null,E=null,qt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(m.width,m.height,!1),U!==null){let tt=U.camera;tt.fov=U.fov,tt.zoom=U.zoom,tt.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){r=tt,i.isPresenting===!0&&jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){o=tt,i.isPresenting===!0&&jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(tt){c=tt},this.getBaseLayer=function(){return h!==null?h:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(I=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",rt),y.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(m),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Nt=null,kt=null,Et=null;y.depth&&(Et=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Nt=y.stencil?cs:rs,kt=y.stencil?sr:Ei);let ne={colorFormat:e.RGBA8,depthFormat:Et,scaleFactor:r};u=this.getBinding(),h=u.createProjectionLayer(ne),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),E=new Kn(h.textureWidth,h.textureHeight,{format:Si,type:Zn,depthTexture:new os(h.textureWidth,h.textureHeight,kt,void 0,void 0,void 0,void 0,void 0,void 0,Nt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Nt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Nt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),E=new Kn(d.framebufferWidth,d.framebufferHeight,{format:Si,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(A),c=null,a=await s.requestReferenceSpace(o),qt.setContext(s),qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function rt(tt){for(let St=0;St<tt.removed.length;St++){let Nt=tt.removed[St],kt=S.indexOf(Nt);kt>=0&&(S[kt]=null,T[kt].disconnect(Nt))}for(let St=0;St<tt.added.length;St++){let Nt=tt.added[St],kt=S.indexOf(Nt);if(kt===-1){for(let ne=0;ne<T.length;ne++)if(ne>=S.length){S.push(Nt),kt=ne;break}else if(S[ne]===null){S[ne]=Nt,kt=ne;break}if(kt===-1)break}let Et=T[kt];Et&&Et.connect(Nt)}}function Y(tt,St){St===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(St.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let St=tt.near,Nt=tt.far;p.texture!==null&&(p.depthNear>0&&(St=p.depthNear),p.depthFar>0&&(Nt=p.depthFar)),J.near=z.near=L.near=St,J.far=z.far=L.far=Nt,(R!==J.near||q!==J.far)&&(s.updateRenderState({depthNear:J.near,depthFar:J.far}),R=J.near,q=J.far),J.layers.mask=tt.layers.mask|6,L.layers.mask=J.layers.mask&-5,z.layers.mask=J.layers.mask&-3;let kt=tt.parent,Et=J.cameras;Y(J,kt);for(let ne=0;ne<Et.length;ne++)Y(Et[ne],kt);J.projectionMatrix.copy(L.projectionMatrix),J.projectionMatrixInverse.copy(L.projectionMatrixInverse),U===null&&tt.isPerspectiveCamera&&(U={camera:tt,fov:tt.fov,zoom:tt.zoom}),it(tt,J,kt)};function it(tt,St,Nt){Nt===null?tt.matrix.copy(St.matrixWorld):(tt.matrix.copy(Nt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(St.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(St.projectionMatrix),tt.projectionMatrixInverse.copy(St.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=mA*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return J},this.getFoveation=function(){if(!(h===null&&d===null))return A},this.setFoveation=function(tt){A=tt,h!==null&&(h.fixedFoveation=tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=tt)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(J)},this.getCameraTexture=function(tt){return f[tt]};let at=null;function Ct(tt,St){if(l=St.getViewerPose(c||a),g=St,l!==null){let Nt=l.views;d!==null&&(t.setRenderTargetFramebuffer(E,d.framebuffer),t.setRenderTarget(E));let kt=!1;Nt.length!==J.cameras.length&&(J.cameras.length=0,kt=!0);for(let Qt=0;Qt<Nt.length;Qt++){let me=Nt[Qt],_e=null;if(d!==null)_e=d.getViewport(me);else{let rn=u.getViewSubImage(h,me);_e=rn.viewport,Qt===0&&(t.setRenderTargetTextures(E,rn.colorTexture,rn.depthStencilTexture),t.setRenderTarget(E))}let he=V[Qt];he===void 0&&(he=new Ln,he.layers.enable(Qt),he.viewport=new Ge,V[Qt]=he),he.matrix.fromArray(me.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(me.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(_e.x,_e.y,_e.width,_e.height),Qt===0&&(J.matrix.copy(he.matrix),J.matrix.decompose(J.position,J.quaternion,J.scale)),kt===!0&&J.cameras.push(he)}let Et=s.enabledFeatures;if(Et&&Et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Qt=u.getDepthInformation(Nt[0]);Qt&&Qt.isValid&&Qt.texture&&p.init(Qt,s.renderState)}if(Et&&Et.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Qt=0;Qt<Nt.length;Qt++){let me=Nt[Qt].camera;if(me){let _e=f[me];_e||(_e=new Oa,f[me]=_e);let he=u.getCameraImage(me);_e.sourceTexture=he}}}}for(let Nt=0;Nt<T.length;Nt++){let kt=S[Nt],Et=T[Nt];kt!==null&&Et!==void 0&&Et.update(kt,St,c||a)}at&&at(tt,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),g=null}let qt=new Jd;qt.setAnimationLoop(Ct),this.setAnimationLoop=function(tt){at=tt},this.dispose=function(){}}},Wv=new be,af=new ie;af.set(-1,0,0,0,1,0,0,0,1);function qv(n,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function i(p,f){f.color.getRGB(p.fogColor.value,Ah(n)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function s(p,f,y,I,E){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?r(p,f):f.isMeshLambertMaterial?(r(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(r(p,f),u(p,f)):f.isMeshPhongMaterial?(r(p,f),l(p,f),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(r(p,f),h(p,f),f.isMeshPhysicalMaterial&&d(p,f,E)):f.isMeshMatcapMaterial?(r(p,f),g(p,f)):f.isMeshDepthMaterial?r(p,f):f.isMeshDistanceMaterial?(r(p,f),_(p,f)):f.isMeshNormalMaterial?r(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?A(p,f,y,I):f.isSpriteMaterial?c(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===wn&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===wn&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=t.get(f),I=y.envMap,E=y.envMapRotation;I&&(p.envMap.value=I,p.envMapRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(E)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(af),p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap&&(p.lightMap.value=f.lightMap,p.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,p.lightMapTransform)),f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function A(p,f,y,I){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=I*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function c(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function u(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function h(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),f.envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function d(p,f,y){p.ior.value=f.ior,f.diffuseRoughness>0&&(p.diffuseRoughness.value=f.diffuseRoughness,f.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=f.diffuseRoughnessMap,e(f.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===wn&&p.clearcoatNormalScale.value.negate())),f.dispersion>0&&(p.dispersion.value=f.dispersion),f.retroreflectivity>0&&(p.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=f.iridescenceThicknessMaximum,f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function _(p,f){let y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Yv(n,t,e,i){let s={},r={};function a(y,I){let E=I.program;i.uniformBlockBinding(y,E,s[y.id])}function o(y,I){let E=s[y.id];E===void 0&&(g(y),E=A(y),s[y.id]=E,y.addEventListener("dispose",p));let T=I.program;i.updateUBOMapping(y,T);let S=t.render.frame;r[y.id]!==S&&(c(y),r[y.id]=S)}function A(y){let I=n.createBuffer(),E=y.__size,T=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,I),n.bufferData(n.UNIFORM_BUFFER,E,T),n.bindBuffer(n.UNIFORM_BUFFER,null),I}function c(y){let I=s[y.id],E=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let S=0,m=E.length;S<m;S++){let b=E[S];if(Array.isArray(b))for(let U=0,L=b.length;U<L;U++)l(b[U],S,U,T);else l(b,S,0,T)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function l(y,I,E,T){if(h(y,I,E,T)===!0){let S=y.__offset,m=y.value;if(Array.isArray(m)){let b=0;for(let U=0;U<m.length;U++){let L=m[U],z=_(L,!0);u(L,y.__data,b),b+=z.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,y.__data)}}function u(y,I,E){typeof y=="number"||typeof y=="boolean"?I[E]=y:y.isMatrix3?(I[E]=y.elements[0],I[E+1]=y.elements[1],I[E+2]=y.elements[2],I[E+3]=0,I[E+4]=y.elements[3],I[E+5]=y.elements[4],I[E+6]=y.elements[5],I[E+7]=0,I[E+8]=y.elements[6],I[E+9]=y.elements[7],I[E+10]=y.elements[8],I[E+11]=0):ArrayBuffer.isView(y)?I.set(y.subarray(0,I.length-E),E):y.toArray(I,E)}function h(y,I,E,T){let S=y.value,m=I+"_"+E;if(Array.isArray(S)){T[m]===void 0&&(T[m]=[]);let b=T[m],U=!1;for(let L=0;L<S.length;L++)d(S[L],b,L)===!0&&(U=!0);return U}return d(S,T,m)}function d(y,I,E){if(I[E]===void 0)return typeof y=="number"||typeof y=="boolean"?I[E]=y:ArrayBuffer.isView(y)?I[E]=y.slice():I[E]=y.clone(),!0;{let T=I[E];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return I[E]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function g(y){let I=y.uniforms,E=0,T=16;for(let m=0,b=I.length;m<b;m++){let U=Array.isArray(I[m])?I[m]:[I[m]];for(let L=0,z=U.length;L<z;L++){let V=U[L],J=Array.isArray(V.value)?V.value:[V.value],R=Array.isArray(I[m])||Array.isArray(V.value),q=E;for(let Q=0,rt=J.length;Q<rt;Q++){let Y=J[Q],it=_(Y,R),at=E%T,Ct=at%it.boundary,qt=at+Ct;E+=Ct,qt!==0&&T-qt<it.storage&&(E+=T-qt),Q===0&&(q=E),E+=it.storage}let j=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new j((E-q)/Float32Array.BYTES_PER_ELEMENT),V.__offset=q}}let S=E%T;return S>0&&(E+=T-S),y.__size=E,y.__cache={},this}function _(y,I){let E={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(E.boundary=4,E.storage=4):y.isVector2?(E.boundary=8,E.storage=8):y.isVector3||y.isColor?(E.boundary=16,E.storage=12):y.isVector4?(E.boundary=16,E.storage=16):y.isMatrix3?(E.boundary=16,E.storage=48):y.isMatrix4?(E.boundary=16,E.storage=64):y.isTexture?jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(E.boundary=16,E.storage=y.byteLength):jt("WebGLRenderer: Unsupported uniform value type.",y),I===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function p(y){let I=y.target;I.removeEventListener("dispose",p),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function f(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:f}}var Jv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Oi=null;function Xv(){return Oi===null&&(Oi=new Ba(Jv,16,16,Ds,bi),Oi.name="DFG_LUT",Oi.minFilter=On,Oi.magFilter=On,Oi.wrapS=Pi,Oi.wrapT=Pi,Oi.generateMipmaps=!1,Oi.needsUpdate=!0),Oi}var Rc=class{constructor(t={}){let{canvas:e=vd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:A=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:d=Zn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=d,p=new Set([qA,WA,ZA]),f=new Set([Zn,Ei,Wr,sr,kA,HA]),y=new Uint32Array(4),I=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]},T=null,S=null,m=[],b=[],U=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=zi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let L=this,z=!1,V=null,J=null,R=null,q=null;this._outputColorSpace=Xn;let j=0,Q=0,rt=null,Y=-1,it=null,at=new Ge,Ct=new Ge,qt=null,tt=new Rt(0),St=0,Nt=e.width,kt=e.height,Et=1,ne=null,Qe=null,Qt=new Ge(0,0,Nt,kt),me=new Ge(0,0,Nt,kt),_e=!1,he=new Rs,rn=new MA,Ze=!1,vn=!1,Be=new be,Hn=new k,tn=new Ge,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},en=!1;function ln(){return rt===null?Et:1}let D=i;function Mn(x,C){return e.getContext(x,C)}let Pe,Ie,gt,Oe,Ht,$t,w,M,G,At,nt,ft,Mt,K,$,pt,N,et,X,xt,lt,ht,Ut;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:A,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",ae,!1),e.addEventListener("webglcontextcreationerror",bt,!1),D===null){let C="webgl2";if(D=Mn(C,x),D===null)throw Mn(C)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}oe()}catch(x){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),te("WebGLRenderer: "+x.message),x}function oe(){Pe=new ox(D),Pe.init(),lt=new Hv(D,Pe),Ie=new Xg(D,Pe,t,lt),gt=new Gv(D,Pe),Ie.reversedDepthBuffer&&h&&gt.buffers.depth.setReversed(!0),J=D.createFramebuffer(),R=D.createFramebuffer(),q=D.createFramebuffer(),Oe=new lx(D),Ht=new Iv,$t=new kv(D,Pe,gt,Ht,Ie,lt,Oe),w=new ax(L),M=new um(D),ht=new Yg(D,M),G=new Ax(D,M,Oe,ht),At=new ux(D,G,M,ht,Oe),et=new hx(D,Ie,$t),$=new jg(Ht),nt=new wv(L,w,Pe,Ie,ht,$),ft=new qv(L,Ht),Mt=new Rv,K=new Bv(Pe),N=new qg(L,w,gt,At,g,A),pt=new Vv(L,At,Ie),Ut=new Yv(D,Oe,Ie,gt),X=new Jg(D,Pe,Oe),xt=new cx(D,Pe,Oe),Oe.programs=nt.programs,L.capabilities=Ie,L.extensions=Pe,L.properties=Ht,L.renderLists=Mt,L.shadowMap=pt,L.state=gt,L.info=Oe}_!==Zn&&(U=new fx(_,e.width,e.height,o,s,r));let ct=new yh(L,D);this.xr=ct,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let x=Pe.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Pe.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return Et},this.setPixelRatio=function(x){x!==void 0&&(Et=x,this.setSize(Nt,kt,!1))},this.getSize=function(x){return x.set(Nt,kt)},this.setSize=function(x,C,O=!0){if(ct.isPresenting){jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Nt=x,kt=C,e.width=Math.floor(x*Et),e.height=Math.floor(C*Et),O===!0&&(e.style.width=x+"px",e.style.height=C+"px"),U!==null&&U.setSize(e.width,e.height),this.setViewport(0,0,x,C)},this.getDrawingBufferSize=function(x){return x.set(Nt*Et,kt*Et).floor()},this.setDrawingBufferSize=function(x,C,O){Nt=x,kt=C,Et=O,e.width=Math.floor(x*O),e.height=Math.floor(C*O),this.setViewport(0,0,x,C)},this.setEffects=function(x){if(_===Zn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let C=0;C<x.length;C++)if(x[C].isOutputPass===!0){jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(at)},this.getViewport=function(x){return x.copy(Qt)},this.setViewport=function(x,C,O,B){x.isVector4?Qt.set(x.x,x.y,x.z,x.w):Qt.set(x,C,O,B),gt.viewport(at.copy(Qt).multiplyScalar(ln()).round())},this.getScissor=function(x){return x.copy(me)},this.setScissor=function(x,C,O,B){x.isVector4?me.set(x.x,x.y,x.z,x.w):me.set(x,C,O,B),gt.scissor(Ct.copy(me).multiplyScalar(ln()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(x){gt.setScissorTest(_e=x)},this.setOpaqueSort=function(x){ne=x},this.setTransparentSort=function(x){Qe=x},this.getClearColor=function(x){return x.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(x=!0,C=!0,O=!0){let B=0;if(x){let F=!1;if(rt!==null){let ut=rt.texture.format;F=p.has(ut)}if(F){let ut=rt.texture.type,Tt=f.has(ut),mt=N.getClearColor(),yt=N.getClearAlpha(),Lt=mt.r,Jt=mt.g,se=mt.b;Tt?(y[0]=Lt,y[1]=Jt,y[2]=se,y[3]=yt,D.clearBufferuiv(D.COLOR,0,y)):(I[0]=Lt,I[1]=Jt,I[2]=se,I[3]=yt,D.clearBufferiv(D.COLOR,0,I))}else B|=D.COLOR_BUFFER_BIT}C&&(B|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),O&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B!==0&&D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),V=x},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",ae,!1),e.removeEventListener("webglcontextcreationerror",bt,!1),N.dispose(),Mt.dispose(),K.dispose(),$t.dispose(),Ht.dispose(),w.dispose(),At.dispose(),G.dispose(),ht.dispose(),Ut.dispose(),nt.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",fa),ct.removeEventListener("sessionend",pa),Ri.stop()};function Ot(x){x.preventDefault(),ah("WebGLRenderer: Context Lost."),z=!0}function ae(){ah("WebGLRenderer: Context Restored."),z=!1;let x=Oe.autoReset,C=pt.enabled,O=pt.autoUpdate,B=pt.needsUpdate,F=pt.type;oe(),Oe.autoReset=x,pt.enabled=C,pt.autoUpdate=O,pt.needsUpdate=B,pt.type=F}function bt(x){te("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function ve(x){let C=x.target;C.removeEventListener("dispose",ve),Re(C)}function Re(x){Tn(x),Ht.remove(x)}function Tn(x){let C=Ht.get(x).programs;C!==void 0&&(C.forEach(function(O){nt.releaseProgram(O)}),x.isShaderMaterial&&nt.releaseShaderCache(x))}this.renderBufferDirect=function(x,C,O,B,F,ut){C===null&&(C=an);let Tt=F.isMesh&&F.matrixWorld.determinantAffine()<0,mt=zt(x,C,O,B,F);gt.setMaterial(B,Tt);let yt=O.index,Lt=1;if(B.wireframe===!0){if(yt=G.getWireframeAttribute(O),yt===void 0)return;Lt=2}let Jt=O.drawRange,se=O.attributes.position,Pt=Jt.start*Lt,Ae=(Jt.start+Jt.count)*Lt;ut!==null&&(Pt=Math.max(Pt,ut.start*Lt),Ae=Math.min(Ae,(ut.start+ut.count)*Lt)),yt!==null?(Pt=Math.max(Pt,0),Ae=Math.min(Ae,yt.count)):se!=null&&(Pt=Math.max(Pt,0),Ae=Math.min(Ae,se.count));let on=Ae-Pt;if(on<0||on===1/0)return;ht.setup(F,B,mt,O,yt);let Le,Ne=X;if(yt!==null&&(Le=M.get(yt),Ne=xt,Ne.setIndex(Le)),F.isMesh)B.wireframe===!0?(gt.setLineWidth(B.wireframeLinewidth*ln()),Ne.setMode(D.LINES)):Ne.setMode(D.TRIANGLES);else if(F.isLine){let Rn=B.linewidth;Rn===void 0&&(Rn=1),gt.setLineWidth(Rn*ln()),F.isLineSegments?Ne.setMode(D.LINES):F.isLineLoop?Ne.setMode(D.LINE_LOOP):Ne.setMode(D.LINE_STRIP)}else F.isPoints?Ne.setMode(D.POINTS):F.isSprite&&Ne.setMode(D.TRIANGLES);if(F.isBatchedMesh)if(Pe.get("WEBGL_multi_draw"))Ne.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Rn=F._multiDrawStarts,Dt=F._multiDrawCounts,zn=F._multiDrawCount,ye=yt?M.get(yt).bytesPerElement:1,Zs=Ht.get(B).currentProgram.getUniforms();for(let Cn=0;Cn<zn;Cn++)Zs.setValue(D,"_gl_DrawID",Cn),Ne.render(Rn[Cn]/ye,Dt[Cn])}else if(F.isInstancedMesh)Ne.renderInstances(Pt,on,F.count);else if(O.isInstancedBufferGeometry){let Rn=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,Dt=Math.min(O.instanceCount,Rn);Ne.renderInstances(Pt,on,Dt)}else Ne.render(Pt,on)};function gs(x,C,O,B){V!==null&&x.isNodeMaterial&&V.setObject(B,x),Ze===!0&&$.setState(x,O,!1),x.transparent===!0&&x.side===Fi&&x.forceSinglePass===!1?(x.side=wn,x.needsUpdate=!0,ji(x,C,B),x.side=Ls,x.needsUpdate=!0,ji(x,C,B),x.side=Fi):ji(x,C,B)}this.compile=function(x,C,O=null){O===null&&(O=x),V!==null&&V.renderStart(x,C,O),S=K.get(O),S.init(C),b.push(S),O.traverseVisible(function(F){F.isLight&&F.layers.test(C.layers)&&(S.pushLight(F),F.castShadow&&S.pushShadow(F))}),x!==O&&x.traverseVisible(function(F){F.isLight&&F.layers.test(C.layers)&&(S.pushLight(F),F.castShadow&&S.pushShadow(F))}),S.setupLights(),V!==null&&V.updateLights(S.state.lightsArray),vn=this.localClippingEnabled,Ze=$.init(this.clippingPlanes,vn),Ze===!0&&$.setGlobalState(this.clippingPlanes,C),V!==null&&pt.render(S.state.shadowsArray,O,C);let B=new Set;return x.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let ut=F.material;if(ut)if(Array.isArray(ut))for(let Tt=0;Tt<ut.length;Tt++){let mt=ut[Tt];gs(mt,O,C,F),B.add(mt)}else gs(ut,O,C,F),B.add(ut)}),S=b.pop(),V!==null&&V.renderEnd(),B},this.compileAsync=function(x,C,O=null){let B=this.compile(x,C,O);return new Promise(F=>{function ut(){if(B.forEach(function(Tt){let yt=Ht.get(Tt).currentProgram;(yt===void 0||yt.isReady())&&B.delete(Tt)}),B.size===0){F(x);return}setTimeout(ut,10)}Pe.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let xs=null;function Lo(x){xs&&xs(x)}function fa(){Ri.stop()}function pa(){Ri.start()}let Ri=new Jd;Ri.setAnimationLoop(Lo),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(x){xs=x,ct.setAnimationLoop(x),x===null?Ri.stop():Ri.start()},ct.addEventListener("sessionstart",fa),ct.addEventListener("sessionend",pa),this.render=function(x,C){if(C!==void 0&&C.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(z===!0)return;V!==null&&V.renderStart(x,C);let O=ct.enabled===!0&&ct.isPresenting===!0,B=U!==null&&(rt===null||O)&&U.begin(L,rt);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(C),C=ct.getCamera()),x.isScene===!0&&x.onBeforeRender(L,x,C,rt),S=K.get(x,b.length),S.init(C),S.state.textureUnits=$t.getTextureUnits(),b.push(S),Be.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),C.isArrayCamera?rn.setFromArrayCamera(C):he.setFromProjectionMatrix(Be,oi,C.reversedDepth),vn=this.localClippingEnabled,Ze=$.init(this.clippingPlanes,vn),T=Mt.get(x,m.length),T.init(),m.push(T),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Tt=L.xr.getDepthSensingMesh();Tt!==null&&ma(Tt,C,-1/0,L.sortObjects)}ma(x,C,0,L.sortObjects),T.finish(),V!==null&&V.updateLights(S.state.lightsArray),L.sortObjects===!0&&T.sort(ne,Qe),en=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,en&&N.addToRenderList(T,x),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&$.beginShadows();let F=S.state.shadowsArray;if(pt.render(F,x,C),Ze===!0&&$.endShadows(),(B&&U.hasRenderPass())===!1){let Tt=T.opaque,mt=T.transmissive;if(S.setupLights(),C.isArrayCamera){let yt=C.cameras;if(mt.length>0)for(let Lt=0,Jt=yt.length;Lt<Jt;Lt++){let se=yt[Lt];mr(Tt,mt,x,se)}en&&N.render(x);for(let Lt=0,Jt=yt.length;Lt<Jt;Lt++){let se=yt[Lt];Do(T,x,se,se.viewport)}}else mt.length>0&&mr(Tt,mt,x,C),en&&N.render(x),Do(T,x,C)}rt!==null&&Q===0&&($t.updateMultisampleRenderTarget(rt),$t.updateRenderTargetMipmap(rt)),B&&U.end(L),x.isScene===!0&&x.onAfterRender(L,x,C),ht.resetDefaultState(),Y=-1,it=null,b.pop(),b.length>0?(S=b[b.length-1],$t.setTextureUnits(S.state.textureUnits),Ze===!0&&$.setGlobalState(L.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?T=m[m.length-1]:T=null,V!==null&&V.renderEnd()};function ma(x,C,O,B){if(x.visible===!1)return;if(x.layers.test(C.layers)){if(x.isGroup)O=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(C);else if(x.isLight)S.pushLight(x),x.castShadow&&S.pushShadow(x);else if(x.isSprite){let Tt=C.isArrayCamera?rn:he;if(!x.frustumCulled||x.intersectsFrustum(Tt)){B&&tn.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Be);let mt=At.update(x),yt=x.material;yt.visible&&T.push(x,mt,yt,O,tn.z,null,C)}}else if(x.isMesh||x.isLine||x.isPoints){let Tt=C.isArrayCamera?rn:he;if(!x.frustumCulled||x.intersectsFrustum(Tt)){let mt=At.update(x),yt=x.material;if(B&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),tn.copy(x.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),tn.copy(mt.boundingSphere.center)),tn.applyMatrix4(x.matrixWorld).applyMatrix4(Be)),Array.isArray(yt)){let Lt=mt.groups;for(let Jt=0,se=Lt.length;Jt<se;Jt++){let Pt=Lt[Jt],Ae=yt[Pt.materialIndex];Ae&&Ae.visible&&T.push(x,mt,Ae,O,tn.z,Pt,C)}}else yt.visible&&T.push(x,mt,yt,O,tn.z,null,C)}}}let ut=x.children;for(let Tt=0,mt=ut.length;Tt<mt;Tt++)ma(ut[Tt],C,O,B)}function Do(x,C,O,B){let{opaque:F,transmissive:ut,transparent:Tt}=x;S.setupLightsView(O),Ze===!0&&$.setGlobalState(L.clippingPlanes,O),B&&gt.viewport(at.copy(B)),F.length>0&&Qs(F,C,O),ut.length>0&&Qs(ut,C,O),Tt.length>0&&Qs(Tt,C,O),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function mr(x,C,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[B.id]===void 0){let Pt=Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[B.id]=new Kn(1,1,{generateMipmaps:!0,type:Pt?bi:Zn,minFilter:As,samples:Math.max(4,Ie.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:pe.workingColorSpace})}let ut=S.state.transmissionRenderTarget[B.id],Tt=B.viewport||at;ut.setSize(Tt.z*L.transmissionResolutionScale,Tt.w*L.transmissionResolutionScale);let mt=L.getRenderTarget(),yt=L.getActiveCubeFace(),Lt=L.getActiveMipmapLevel();L.setRenderTarget(ut),L.getClearColor(tt),St=L.getClearAlpha(),St<1&&L.setClearColor(16777215,.5),L.clear(),en&&N.render(O);let Jt=L.toneMapping;L.toneMapping=zi;let se=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),S.setupLightsView(B),Ze===!0&&$.setGlobalState(L.clippingPlanes,B),Qs(x,O,B),$t.updateMultisampleRenderTarget(ut),$t.updateRenderTargetMipmap(ut),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Ae=0,on=C.length;Ae<on;Ae++){let Le=C[Ae],{object:Ne,geometry:Rn,material:Dt,group:zn}=Le;if(Dt.side===Fi&&Ne.layers.test(B.layers)){let ye=Dt.side;Dt.side=wn,Dt.needsUpdate=!0,ga(Ne,O,B,Rn,Dt,zn),Dt.side=ye,Dt.needsUpdate=!0,Pt=!0}}Pt===!0&&($t.updateMultisampleRenderTarget(ut),$t.updateRenderTargetMipmap(ut))}L.setRenderTarget(mt,yt,Lt),L.setClearColor(tt,St),se!==void 0&&(B.viewport=se),L.toneMapping=Jt}function Qs(x,C,O){let B=C.isScene===!0?C.overrideMaterial:null;for(let F=0,ut=x.length;F<ut;F++){let Tt=x[F],{object:mt,geometry:yt,group:Lt}=Tt,Jt=Tt.material;Jt.allowOverride===!0&&B!==null&&(Jt=B),mt.layers.test(O.layers)&&ga(mt,C,O,yt,Jt,Lt)}}function ga(x,C,O,B,F,ut){V!==null&&F.isNodeMaterial&&V.setObject(x,F),x.onBeforeRender(L,C,O,B,F,ut),x.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),F.onBeforeRender(L,C,O,B,x,ut),F.transparent===!0&&F.side===Fi&&F.forceSinglePass===!1?(F.side=wn,F.needsUpdate=!0,L.renderBufferDirect(O,C,B,F,x,ut),F.side=Ls,F.needsUpdate=!0,L.renderBufferDirect(O,C,B,F,x,ut),F.side=Fi):L.renderBufferDirect(O,C,B,F,x,ut),x.onAfterRender(L,C,O,B,F,ut)}function xa(x){let C=0;for(let O of x)O.texture!==null&&C++;return C}function ji(x,C,O){C.isScene!==!0&&(C=an);let B=Ht.get(x),F=S.state.lights,ut=S.state.shadowsArray,Tt=F.state.version,mt=nt.getParameters(x,F.state,ut,C,O,S.state.lightProbeGridArray),yt=nt.getProgramCacheKey(mt),Lt=B.programs;B.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,B.fog=C.fog;let Jt=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;B.envMap=w.get(x.envMap||B.environment,Jt),B.envMapRotation=B.environment!==null&&x.envMap===null?C.environmentRotation:x.envMapRotation,Lt===void 0&&(x.addEventListener("dispose",ve),Lt=new Map,B.programs=Lt,B.programVariants=new Map);let se=Lt.get(yt);if(se!==void 0){if(B.currentProgram===se&&B.lightsStateVersion===Tt)return ot(x,mt),se}else mt.uniforms=nt.getUniforms(x),V!==null&&x.isNodeMaterial&&V.build(x,O,mt),x.onBeforeCompile(mt,L),se=nt.acquireProgram(mt,yt),Lt.set(yt,se),B.uniforms=mt.uniforms;let Pt=B.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Pt.clippingPlanes=$.uniform),ot(x,mt),B.needsLights=Yt(x),B.lightsStateVersion=Tt,B.needsLights&&(Pt.ambientLightColor.value=F.state.ambient,Pt.lightProbe.value=F.state.probe,Pt.sunLights.value=F.state.sun,Pt.sunLightShadows.value=F.state.sunShadow,Pt.directionalLights.value=F.state.directional,Pt.directionalLightShadows.value=F.state.directionalShadow,Pt.spotLights.value=F.state.spot,Pt.spotLightShadows.value=F.state.spotShadow,Pt.rectAreaLights.value=F.state.rectArea,Pt.ltc_1.value=F.state.rectAreaLTC1,Pt.ltc_2.value=F.state.rectAreaLTC2,Pt.pointLights.value=F.state.point,Pt.pointLightShadows.value=F.state.pointShadow,Pt.hemisphereLights.value=F.state.hemi,Pt.sunShadowMatrix.value=F.state.sunShadowMatrix,Pt.sunShadowCascade.value=F.state.sunShadowCascade,Pt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Pt.spotLightMatrix.value=F.state.spotLightMatrix,Pt.spotLightMap.value=F.state.spotLightMap,Pt.pointShadowMatrix.value=F.state.pointShadowMatrix),B.numLightProbeGrids=xa(S.state.lightProbeGridArray),B.currentProgram=se,B.uniformsList=null,se}function al(x,C,O,B,F){let ut=Ht.get(x),Tt=ut.currentProgram.id+","+B+","+F,mt=ut.programVariants.get(Tt);return mt===void 0?(mt=ji(x,C,O),ut.programVariants.set(Tt,mt)):(ut.currentProgram=mt,ut.uniformsList=null,ut.outputColorSpace=B,ut.toneMapping=F),mt}function Bo(x){if(x.uniformsList===null){let C=x.currentProgram.getUniforms();x.uniformsList=qr.seqWithValue(C.seq,x.uniforms)}return x.uniformsList}function ot(x,C){let O=Ht.get(x);O.outputColorSpace=C.outputColorSpace,O.batching=C.batching,O.batchingColor=C.batchingColor,O.instancing=C.instancing,O.instancingColor=C.instancingColor,O.instancingMorph=C.instancingMorph,O.skinning=C.skinning,O.morphTargets=C.morphTargets,O.morphNormals=C.morphNormals,O.morphColors=C.morphColors,O.morphTargetsCount=C.morphTargetsCount,O.numClippingPlanes=C.numClippingPlanes,O.numIntersection=C.numClipIntersection,O.vertexAlphas=C.vertexAlphas,O.vertexTangents=C.vertexTangents,O.toneMapping=C.toneMapping}function zt(x,C,O,B,F){C.isScene!==!0&&(C=an),$t.resetTextureUnits();let ut=C.fog,Tt=B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial?C.environment:null,mt=rt===null?L.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:pe.workingColorSpace,yt=B.isMeshStandardMaterial||B.isMeshLambertMaterial&&!B.envMap||B.isMeshPhongMaterial&&!B.envMap,Lt=w.get(B.envMap||Tt,yt),Jt=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,se=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Pt=!!O.morphAttributes.position,Ae=!!O.morphAttributes.normal,on=!!O.morphAttributes.color,Le=zi;B.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(Le=L.toneMapping);let Ne=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,Rn=Ne!==void 0?Ne.length:0,Dt=Ht.get(B),zn=S.state.lights;if(Ze===!0&&(vn===!0||x!==it)){let We=x===it&&B.id===Y;$.setState(B,x,We)}let ye=!1,Zs=!1;B.version===Dt.__version?Dt.needsLights&&Dt.lightsStateVersion!==zn.state.version||F.isBatchedMesh&&Dt.batching===!1||!F.isBatchedMesh&&Dt.batching===!0||F.isBatchedMesh&&Dt.batchingColor===!0&&F._colorsTexture===null||F.isBatchedMesh&&Dt.batchingColor===!1&&F._colorsTexture!==null||F.isInstancedMesh&&Dt.instancing===!1||!F.isInstancedMesh&&Dt.instancing===!0||F.isSkinnedMesh&&Dt.skinning===!1||!F.isSkinnedMesh&&Dt.skinning===!0||F.isInstancedMesh&&Dt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Dt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Dt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Dt.instancingMorph===!1&&F.morphTexture!==null||Dt.envMap!==Lt||B.fog===!0&&Dt.fog!==ut||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==$.numPlanes||Dt.numIntersection!==$.numIntersection)||Dt.vertexAlphas!==Jt||Dt.vertexTangents!==se||Dt.morphTargets!==Pt||Dt.morphNormals!==Ae||Dt.morphColors!==on||Dt.morphTargetsCount!==Rn||Dt.numLightProbeGrids!==xa(S.state.lightProbeGridArray)?ye=!0:(Dt.outputColorSpace!==mt||Dt.toneMapping!==Le)&&(Zs=!0):(ye=!0,Dt.__version=B.version);let Cn=Dt.currentProgram;(ye===!0||Zs===!0)&&(Cn=Zs===!0?al(B,C,F,mt,Le):ji(B,C,F),V&&B.isNodeMaterial&&V.onUpdateProgram(B,Cn,Dt));let Uo=!1,vs=!1,Ws=!1,Me=Cn.getUniforms(),Sn=Dt.uniforms;if(gt.useProgram(Cn.program)&&(Uo=!0,vs=!0,Ws=!0),B.id!==Y&&(Y=B.id,vs=!0),Uo||it!==x){gt.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),Me.setValue(D,"projectionMatrix",x.projectionMatrix),Me.setValue(D,"viewMatrix",x.matrixWorldInverse);let yn=Me.map.cameraPosition;yn!==void 0&&yn.setValue(D,Hn.setFromMatrixPosition(x.matrixWorld)),Ie.logarithmicDepthBuffer&&Me.setValue(D,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&Me.setValue(D,"isOrthographic",x.isOrthographicCamera===!0),it!==x&&(it=x,vs=!0,Ws=!0)}if(Dt.needsLights&&(zn.state.sunShadowMap.length>0&&Me.setValue(D,"sunShadowMap",zn.state.sunShadowMap,$t),zn.state.directionalShadowMap.length>0&&Me.setValue(D,"directionalShadowMap",zn.state.directionalShadowMap,$t),zn.state.spotShadowMap.length>0&&Me.setValue(D,"spotShadowMap",zn.state.spotShadowMap,$t),zn.state.pointShadowMap.length>0&&Me.setValue(D,"pointShadowMap",zn.state.pointShadowMap,$t)),F.isSkinnedMesh){Me.setOptional(D,F,"bindMatrix"),Me.setOptional(D,F,"bindMatrixInverse");let We=F.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Me.setValue(D,"boneTexture",We.boneTexture,$t))}F.isBatchedMesh&&(Me.setOptional(D,F,"batchingTexture"),Me.setValue(D,"batchingTexture",F._matricesTexture,$t),Me.setOptional(D,F,"batchingIdTexture"),Me.setValue(D,"batchingIdTexture",F._indirectTexture,$t),Me.setOptional(D,F,"batchingColorTexture"),F._colorsTexture!==null&&Me.setValue(D,"batchingColorTexture",F._colorsTexture,$t));let vi=O.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&et.update(F,O,Cn),(vs||Dt.receiveShadow!==F.receiveShadow)&&(Dt.receiveShadow=F.receiveShadow,Me.setValue(D,"receiveShadow",F.receiveShadow)),(B.isMeshStandardMaterial||B.isMeshLambertMaterial||B.isMeshPhongMaterial)&&B.envMap===null&&C.environment!==null&&(Sn.envMapIntensity.value=C.environmentIntensity),Sn.dfgLUT!==void 0&&(Sn.dfgLUT.value=Xv()),vs){if(Me.setValue(D,"toneMappingExposure",L.toneMappingExposure),Dt.needsLights&&Ft(Sn,Ws),ut&&B.fog===!0&&ft.refreshFogUniforms(Sn,ut),ft.refreshMaterialUniforms(Sn,B,Et,kt,S.state.transmissionRenderTarget[x.id]),Dt.needsLights&&Dt.numLightProbeGrids>0){let We=E,yn=0;for(let Ki of S.state.lightProbeGridArray)Ki.texture!==null&&(We.textures[yn]=Ki.texture,We.min[yn]=Ki.boundingBox.min,We.max[yn]=Ki.boundingBox.max,We.resolution[yn]=Ki.resolution,yn++);for(let Ki in We)We[Ki].length=yn;Sn.probesSH.value=We.textures,Sn.probesMin.value=We.min,Sn.probesMax.value=We.max,Sn.probesResolution.value=We.resolution}qr.upload(D,Bo(Dt),Sn,$t)}if(B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(qr.upload(D,Bo(Dt),Sn,$t),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&Me.setValue(D,"center",F.center),Me.setValue(D,"modelViewMatrix",F.modelViewMatrix),Me.setValue(D,"normalMatrix",F.normalMatrix),Me.setValue(D,"modelMatrix",F.matrixWorld),B.uniformsGroups!==void 0){let We=B.uniformsGroups;for(let yn=0,Ki=We.length;yn<Ki;yn++){let uu=We[yn];Ut.update(uu,Cn),Ut.bind(uu,Cn)}}return Cn}function Ft(x,C){x.ambientLightColor.needsUpdate=C,x.lightProbe.needsUpdate=C,x.sunLights.needsUpdate=C,x.sunLightShadows.needsUpdate=C,x.directionalLights.needsUpdate=C,x.directionalLightShadows.needsUpdate=C,x.pointLights.needsUpdate=C,x.pointLightShadows.needsUpdate=C,x.spotLights.needsUpdate=C,x.spotLightShadows.needsUpdate=C,x.rectAreaLights.needsUpdate=C,x.hemisphereLights.needsUpdate=C}function Yt(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return rt},this.setRenderTargetTextures=function(x,C,O){let B=Ht.get(x);B.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,B.__autoAllocateDepthBuffer===!1&&(B.__useRenderToTexture=!1),Ht.get(x.texture).__webglTexture=C,Ht.get(x.depthTexture).__webglTexture=B.__autoAllocateDepthBuffer?void 0:O,B.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,C){let O=Ht.get(x);O.__webglFramebuffer=C,O.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(x,C=0,O=0){rt=x,j=C,Q=O;let B=null,F=!1,ut=!1;if(x){let mt=Ht.get(x);if(mt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(D.FRAMEBUFFER,mt.__webglFramebuffer),at.copy(x.viewport),Ct.copy(x.scissor),qt=x.scissorTest,gt.viewport(at),gt.scissor(Ct),gt.setScissorTest(qt),Y=-1;return}else if(mt.__webglFramebuffer===void 0)$t.setupRenderTarget(x);else if(mt.__hasExternalTextures)$t.rebindTextures(x,Ht.get(x.texture).__webglTexture,Ht.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Jt=x.depthTexture;if(mt.__boundDepthTexture!==Jt){if(Jt!==null&&Ht.has(Jt)&&(x.width!==Jt.image.width||x.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(x)}}let yt=x.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(ut=!0);let Lt=Ht.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Lt[C])?B=Lt[C][O]:B=Lt[C],F=!0):x.samples>0&&$t.useMultisampledRTT(x)===!1?B=Ht.get(x).__webglMultisampledFramebuffer:Array.isArray(Lt)?B=Lt[O]:B=Lt,at.copy(x.viewport),Ct.copy(x.scissor),qt=x.scissorTest}else at.copy(Qt).multiplyScalar(Et).floor(),Ct.copy(me).multiplyScalar(Et).floor(),qt=_e;if(O!==0&&(B=J),gt.bindFramebuffer(D.FRAMEBUFFER,B)&&gt.drawBuffers(x,B),gt.viewport(at),gt.scissor(Ct),gt.setScissorTest(qt),F){let mt=Ht.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+C,mt.__webglTexture,O)}else if(ut){let mt=C;for(let yt=0;yt<x.textures.length;yt++){let Lt=Ht.get(x.textures[yt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+yt,Lt.__webglTexture,O,mt)}}else if(x!==null&&O!==0){let mt=Ht.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,mt.__webglTexture,O)}Y=-1};function vt(x){let C=Ht.get(x);return(C.__readFormat!==x.format||C.__readType!==x.type)&&(C.__readFormat=x.format,C.__readType=x.type,C.__formatReadable=Ie.textureFormatReadable(x.format),C.__typeReadable=Ie.textureTypeReadable(x.type)),C}this.readRenderTargetPixels=function(x,C,O,B,F,ut,Tt,mt=0){if(!(x&&x.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Ht.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt],Array.isArray(yt)&&(yt=yt[0])),yt){gt.bindFramebuffer(D.FRAMEBUFFER,yt);try{let Lt=x.textures[mt],Jt=Lt.format,se=Lt.type;x.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt);let Pt=vt(Lt);if(Pt.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Pt.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=x.width-B&&O>=0&&O<=x.height-F&&D.readPixels(C,O,B,F,lt.convert(Jt),lt.convert(se),ut)}finally{let Lt=rt!==null?Ht.get(rt).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(x,C,O,B,F,ut,Tt,mt=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Ht.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Tt!==void 0&&(yt=yt[Tt],Array.isArray(yt)&&(yt=yt[0])),yt)if(C>=0&&C<=x.width-B&&O>=0&&O<=x.height-F){gt.bindFramebuffer(D.FRAMEBUFFER,yt);let Lt=x.textures[mt],Jt=Lt.format,se=Lt.type;x.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+mt);let Pt=vt(Lt);if(Pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ae),D.bufferData(D.PIXEL_PACK_BUFFER,ut.byteLength,D.STREAM_READ),D.readPixels(C,O,B,F,lt.convert(Jt),lt.convert(se),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null);let on=rt!==null?Ht.get(rt).__webglFramebuffer:null;gt.bindFramebuffer(D.FRAMEBUFFER,on);let Le=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await yd(D,Le,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ae),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ut),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(Ae),D.deleteSync(Le),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,C=null,O=0){let B=Math.pow(2,-O),F=Math.floor(x.image.width*B),ut=Math.floor(x.image.height*B),Tt=C!==null?C.x:0,mt=C!==null?C.y:0;$t.setTexture2D(x,0),D.copyTexSubImage2D(D.TEXTURE_2D,O,0,0,Tt,mt,F,ut),gt.unbindTexture()},this.copyTextureToTexture=function(x,C,O=null,B=null,F=0,ut=0){let Tt,mt,yt,Lt,Jt,se,Pt,Ae,on,Le=x.isCompressedTexture?x.mipmaps[ut]:x.image;if(O!==null)Tt=O.max.x-O.min.x,mt=O.max.y-O.min.y,yt=O.isBox3?O.max.z-O.min.z:1,Lt=O.min.x,Jt=O.min.y,se=O.isBox3?O.min.z:0;else{let Me=Math.pow(2,-F);Tt=Math.floor(Le.width*Me),mt=Math.floor(Le.height*Me),x.isDataArrayTexture?yt=Le.depth:x.isData3DTexture?yt=Math.floor(Le.depth*Me):yt=1,Lt=0,Jt=0,se=0}B!==null?(Pt=B.x,Ae=B.y,on=B.z):(Pt=0,Ae=0,on=0);let Ne=lt.convert(C.format),Rn=lt.convert(C.type),Dt;C.isData3DTexture?($t.setTexture3D(C,0),Dt=D.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?($t.setTexture2DArray(C,0),Dt=D.TEXTURE_2D_ARRAY):($t.setTexture2D(C,0),Dt=D.TEXTURE_2D),gt.activeTexture(D.TEXTURE0),gt.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,C.flipY),gt.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),gt.pixelStorei(D.UNPACK_ALIGNMENT,C.unpackAlignment);let zn=gt.getParameter(D.UNPACK_ROW_LENGTH),ye=gt.getParameter(D.UNPACK_IMAGE_HEIGHT),Zs=gt.getParameter(D.UNPACK_SKIP_PIXELS),Cn=gt.getParameter(D.UNPACK_SKIP_ROWS),Uo=gt.getParameter(D.UNPACK_SKIP_IMAGES);gt.pixelStorei(D.UNPACK_ROW_LENGTH,Le.width),gt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Le.height),gt.pixelStorei(D.UNPACK_SKIP_PIXELS,Lt),gt.pixelStorei(D.UNPACK_SKIP_ROWS,Jt),gt.pixelStorei(D.UNPACK_SKIP_IMAGES,se);let vs=x.isDataArrayTexture||x.isData3DTexture,Ws=C.isDataArrayTexture||C.isData3DTexture;if(x.isDepthTexture){let Me=Ht.get(x),Sn=Ht.get(C),vi=Ht.get(Me.__renderTarget),We=Ht.get(Sn.__renderTarget);gt.bindFramebuffer(D.READ_FRAMEBUFFER,vi.__webglFramebuffer),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let yn=0;yn<yt;yn++)vs&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.get(x).__webglTexture,F,se+yn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ht.get(C).__webglTexture,ut,on+yn)),D.blitFramebuffer(Lt,Jt,Lt+Tt,Jt+mt,Pt,Ae,Pt+Tt,Ae+mt,D.DEPTH_BUFFER_BIT,D.NEAREST);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(F!==0||x.isRenderTargetTexture||Ht.has(x)){let Me=Ht.get(x),Sn=Ht.get(C);gt.bindFramebuffer(D.READ_FRAMEBUFFER,R),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,q);for(let vi=0;vi<yt;vi++)vs?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Me.__webglTexture,F,se+vi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Me.__webglTexture,F),Ws?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Sn.__webglTexture,ut,on+vi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Sn.__webglTexture,ut),F!==0?D.blitFramebuffer(Lt,Jt,Lt+Tt,Jt+mt,Pt,Ae,Pt+Tt,Ae+mt,D.COLOR_BUFFER_BIT,D.NEAREST):Ws?D.copyTexSubImage3D(Dt,ut,Pt,Ae,on+vi,Lt,Jt,Tt,mt):D.copyTexSubImage2D(Dt,ut,Pt,Ae,Lt,Jt,Tt,mt);gt.bindFramebuffer(D.READ_FRAMEBUFFER,null),gt.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ws?x.isDataTexture||x.isData3DTexture?D.texSubImage3D(Dt,ut,Pt,Ae,on,Tt,mt,yt,Ne,Rn,Le.data):C.isCompressedArrayTexture?D.compressedTexSubImage3D(Dt,ut,Pt,Ae,on,Tt,mt,yt,Ne,Le.data):D.texSubImage3D(Dt,ut,Pt,Ae,on,Tt,mt,yt,Ne,Rn,Le):x.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ut,Pt,Ae,Tt,mt,Ne,Rn,Le.data):x.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ut,Pt,Ae,Le.width,Le.height,Ne,Le.data):D.texSubImage2D(D.TEXTURE_2D,ut,Pt,Ae,Tt,mt,Ne,Rn,Le);gt.pixelStorei(D.UNPACK_ROW_LENGTH,zn),gt.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ye),gt.pixelStorei(D.UNPACK_SKIP_PIXELS,Zs),gt.pixelStorei(D.UNPACK_SKIP_ROWS,Cn),gt.pixelStorei(D.UNPACK_SKIP_IMAGES,Uo),ut===0&&C.generateMipmaps===!0&&C.mipmapsAutoUpdate===!0&&D.generateMipmap(Dt),gt.unbindTexture()},this.initRenderTarget=function(x){Ht.get(x).__webglFramebuffer===void 0&&$t.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?$t.setTextureCube(x,0):x.isData3DTexture?$t.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?$t.setTexture2DArray(x,0):$t.setTexture2D(x,0),gt.unbindTexture()},this.resetState=function(){j=0,Q=0,rt=null,gt.reset(),ht.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=pe._getDrawingBufferColorSpace(t),e.unpackColorSpace=pe._getUnpackColorSpace()}};var Bt=(n,t,e,i,s,r)=>({g:n,n:t,c:e,up:i,d:s,...r}),wt={road:Bt("\uAE38\xB7\uAD50\uD1B5","\uB3C4\uB85C",10,1,"\uAC74\uBB3C\uC740 \uAE38 \uC606\uC5D0 \uC788\uC5B4\uC57C \uD574\uC694. \uD55C \uCE78\uC774 \uCC28 3,000\uB300\uB97C \uAC10\uB2F9\uD574\uC694.",{drag:1,rc:3e3}),ave:Bt("\uAE38\xB7\uAD50\uD1B5","\uAC04\uC120\uB3C4\uB85C",30,2,"\uCC28 9,000\uB300\uAC00 \uB2E4\uB2C8\uB294 \uB113\uC740 \uAE38. \uC544\uD30C\uD2B8\uAC00 \uB9CE\uC740 \uB3D9\uB124\uC758 \uB9C9\uD788\uB294 \uAE38\uC744 \uD480\uC5B4 \uC918\uC694.",{drag:1,rc:9e3}),hwy:Bt("\uAE38\xB7\uAD50\uD1B5","\uC6B0\uD68C\uB3C4\uB85C",70,4,"\uB3C4\uC2DC\uB97C \uB3CC\uC544\uAC00\uB294 \uBE60\uB978 \uAE38(2\uB9CC \uB300). \uCC28\uB4E4\uC774 \uBA3C\uC800 \uC774 \uAE38\uB85C \uBAB0\uB824 \uC2DC\uB0B4\uAC00 \uD55C\uC0B0\uD574\uC838\uC694. \uC606\uC5D0 \uAC74\uBB3C \uBB38\uC740 \uBABB \uB0B4\uC694.",{drag:1,rc:2e4}),rotary:Bt("\uAE38\xB7\uAD50\uD1B5","\uB85C\uD130\uB9AC",60,2,"\uC2E0\uD638 \uC5C6\uC774 \uB3CC\uC544 \uB098\uAC00\uB294 \uAD50\uCC28\uB85C. \uBCF4\uD1B5 \uAD50\uCC28\uB85C\uB294 30% \uB9C9\uD788\uC9C0\uB9CC \uB85C\uD130\uB9AC\uB294 \uB9C9\uD788\uC9C0 \uC54A\uC544\uC694.",{rc:12e3}),cross:Bt("\uAE38\xB7\uAD50\uD1B5","\uD6A1\uB2E8\uBCF4\uB3C4",20,1,"\uAE38\uC744 \uC548\uC804\uD558\uAC8C \uAC74\uB108\uC694. 2\uCE78 \uC548\uC758 \uC9D1\uC740 \uAC78\uC5B4 \uB2E4\uB2C8\uB294 \uC0AC\uB78C\uC774 \uB298\uC5B4\uC694.",{drag:1,rc:2500,eco:1}),brt:Bt("\uAE38\xB7\uAD50\uD1B5","\uBC84\uC2A4 \uC804\uC6A9 \uB3C4\uB85C",200,1,"\uAFB8\uB9AC\uCC0C\uBC14\uC758 \uC790\uB791. \uAE38 \uAC00\uC6B4\uB370\uB85C \uBC84\uC2A4\uB9CC \uB2EC\uB824\uC694. \uAE38 \uB530\uB77C 3\uCE78 \uC548\uC758 \uC9D1\uC774 \uBAA8\uB450 \uBC84\uC2A4\uB97C \uD0C0\uC694.",{drag:1,rc:5e3,jobs:0,eco:1}),path:Bt("\uAE38\xB7\uAD50\uD1B5","\uAC77\uB294 \uAE38",12,.3,"\uCC28\uAC00 \uBABB \uB2E4\uB2C8\uB294 \uBCF4\uD589\uC790\xB7\uC790\uC804\uAC70 \uAE38. 2\uCE78 \uC548\uC758 \uC9D1\uC740 \uCC28\uB97C \uB35C \uD0C0\uC694.",{drag:1,eco:1}),bus:Bt("\uAE38\xB7\uAD50\uD1B5","\uBC84\uC2A4 \uC815\uB958\uC7A5",80,40,"\uC2F8\uAC8C \uC9C0\uC744 \uC218 \uC788\uC9C0\uB9CC \uAE30\uB984\uAC12\uC774 \uACC4\uC18D \uB4E4\uC5B4\uC694. 4\uCE78 \uC548\uC758 \uC9D1\uC774 \uBC84\uC2A4\uB97C \uD0C0\uC694.",{acc:1,tr:[.35,4],r:4,jobs:30,co2:3}),bike:Bt("\uAE38\xB7\uAD50\uD1B5","\uC790\uC804\uAC70 \uB300\uC5EC\uC18C",150,4,"4\uCE78 \uC548\uC758 \uC9D1\uC774 \uC790\uC804\uAC70\uB97C \uD0C0\uC694. \uC720\uC9C0\uBE44\uAC00 \uAC70\uC758 \uC548 \uB4E4\uC5B4\uC694.",{acc:1,tr:[.15,4],r:4,eco:1}),ev:Bt("\uAE38\xB7\uAD50\uD1B5","\uC804\uAE30\uCC28 \uCDA9\uC804\uC18C",300,5,"\uD55C \uACF3\uB9C8\uB2E4 \uB3C4\uC2DC \uC804\uCCB4\uC758 \uC790\uB3D9\uCC28 \uB9E4\uC5F0\uC774 8% \uC904\uC5B4\uC694. 8\uACF3\uAE4C\uC9C0 \uD6A8\uACFC\uAC00 \uC788\uC5B4\uC694.",{acc:1,use:3,eco:1,lv:1}),tram:Bt("\uAE38\xB7\uAD50\uD1B5","\uD2B8\uB7A8 \uC815\uB958\uC7A5",900,20,"\uC9D3\uB294 \uAC12\uC740 \uBE44\uC2F8\uC9C0\uB9CC \uC804\uAE30\uB85C \uB2EC\uB824 \uC720\uC9C0\uBE44\uAC00 \uC2F8\uC694. 6\uCE78 \uC548\uC758 \uC9D1\uC774 \uD0C0\uC694.",{acc:1,tr:[.55,6],r:6,jobs:60,use:4,eco:1,lv:2}),metro:Bt("\uAE38\xB7\uAD50\uD1B5","\uC804\uCCA0\uC5ED",3500,50,"10\uCE78 \uC548\uC758 \uC218\uB9CC \uBA85\uC744 \uC2E4\uC5B4 \uB098\uB974\uB294 \uD070 \uC5ED\uC774\uC5D0\uC694.",{acc:1,tr:[.75,10],r:10,jobs:200,use:15,eco:1,lv:3}),house:Bt("\uC9D1","\uB2E8\uB3C5\uC8FC\uD0DD",60,1,"150\uBA85\uC774 \uC0AC\uB294 \uB0AE\uC740 \uC9D1\uB4E4.",{acc:1,cap:150,ef:1.1}),hanok:Bt("\uC9D1","\uD55C\uC625 \uB9C8\uC744",160,2,"120\uBA85\uC774 \uC0AC\uB294 \uAE30\uC640\uC9D1 \uACE8\uBAA9. \uAD00\uAD11\uAC1D\uB3C4 \uCC3E\uC544\uC640\uC694.",{acc:1,cap:120,q:4,tour:3}),villa:Bt("\uC9D1","\uBE4C\uB77C",200,3,"450\uBA85\uC774 \uC0AC\uB294 4\uCE35 \uC9D1.",{acc:1,cap:450}),passive:Bt("\uC9D1","\uD328\uC2DC\uBE0C \uC8FC\uD0DD",420,1,"500\uBA85. \uD587\uBE5B\uACFC \uB2E8\uC5F4\uB85C \uC804\uAE30\uB97C 3\uBD84\uC758 1\uB9CC \uC368\uC694.",{acc:1,cap:500,ef:.33,q:6,eco:1,lv:1}),slab:Bt("\uC9D1","\uBCF5\uB3C4\uC2DD \uC544\uD30C\uD2B8",600,22,"1,200\uBA85. \uC2F8\uAC8C \uC9C0\uC744 \uC218 \uC788\uC9C0\uB9CC \uB0A1\uC544\uC11C \uC804\uAE30\uB97C \uB9CE\uC774 \uC4F0\uACE0 \uC218\uB9AC\uBE44\uAC00 \uB4E4\uC5B4\uC694.",{acc:1,cap:1200,ef:1.25,q:-3}),apt:Bt("\uC9D1","\uD310\uC0C1\uD615 \uC544\uD30C\uD2B8",1300,18,"2,200\uBA85\uC774 \uC0AC\uB294 20\uCE35 \uC544\uD30C\uD2B8.",{acc:1,cap:2200,lv:1}),fapt:Bt("\uC9D1","\uC232 \uC544\uD30C\uD2B8",3600,6,"2,500\uBA85. \uCE35\uB9C8\uB2E4 \uB098\uBB34\uB97C \uC2EC\uC5B4 \uACF5\uAE30\uB97C \uB9D1\uAC8C \uD558\uACE0 \uC804\uAE30\uB97C \uC808\uBC18\uB9CC \uC368\uC694.",{acc:1,cap:2500,ef:.5,q:8,green:3,air:[1.2,3],r:3,eco:1,lv:2}),tower:Bt("\uC9D1","\uD0C0\uC6CC\uD615 \uC544\uD30C\uD2B8",2600,30,"3,500\uBA85\uC774 \uC0AC\uB294 35\uCE35 \uD0C0\uC6CC.",{acc:1,cap:3500,q:2,lv:3}),mixed:Bt("\uC9D1","\uC8FC\uC0C1\uBCF5\uD569",4200,40,"4,000\uBA85\uC774 \uC0B4\uACE0 \uC544\uB798\uCE35\uC740 \uAC00\uAC8C(\uC77C\uC790\uB9AC 800)\uC608\uC694.",{acc:1,cap:4e3,q:3,jobs:800,tj:.04,shopR:5,use:8,lv:4}),sky:Bt("\uC9D1","\uCD08\uACE0\uCE35 \uB808\uC9C0\uB358\uC2A4",12e3,120,"2\xD72\uCE78. 9,000\uBA85\uC774 \uC0AC\uB294 \uB3C4\uC2DC\uC758 \uAC00\uC7A5 \uB192\uC740 \uC9D1.",{acc:1,cap:9e3,q:4,size:2,lv:5}),shop:Bt("\uC77C\uD130","\uC0C1\uAC00",100,3,"\uC9D1 5\uCE78 \uC548\uC5D0 \uAC00\uAC8C\uAC00 \uC788\uC5B4\uC57C \uD574\uC694. \uC77C\uC790\uB9AC 150.",{acc:1,jobs:150,tj:.04,use:2,trash:2,shopR:5,r:5}),market:Bt("\uC77C\uD130","\uC804\uD1B5 \uC2DC\uC7A5",350,6,"8\uCE78 \uC548\uC758 \uC9D1\uC774 \uC7A5\uC744 \uBD10\uC694. \uC77C\uC790\uB9AC 500.",{acc:1,jobs:500,tj:.04,use:4,trash:6,shopR:8,r:8,lv:1}),mall:Bt("\uC77C\uD130","\uC1FC\uD551\uBAB0",2500,40,"2\xD72\uCE78. 14\uCE78 \uC548\uC758 \uAC00\uAC8C \uBAAB\uC744 \uD558\uACE0 \uC77C\uC790\uB9AC 3,000.",{acc:1,jobs:3e3,tj:.05,use:25,trash:20,shopR:14,r:14,size:2,tour:8,lv:3}),office:Bt("\uC77C\uD130","\uC0AC\uBB34 \uBE4C\uB529",800,12,"\uC5F0\uAE30 \uC5C6\uB294 \uC77C\uC790\uB9AC 1,500.",{acc:1,jobs:1500,tj:.08,use:12,trash:4,lv:1}),otower:Bt("\uC77C\uD130","\uC624\uD53C\uC2A4 \uD0C0\uC6CC",3e3,35,"40\uCE35. \uC77C\uC790\uB9AC 4,500.",{acc:1,jobs:4500,tj:.09,use:40,trash:12,lv:3}),factory:Bt("\uC77C\uD130","\uACF5\uC7A5",250,70,"\uC77C\uC790\uB9AC 1,200. \uC2F8\uC9C0\uB9CC \uC5F0\uAE30\uAC00 5\uCE78\uAE4C\uC9C0 \uD37C\uC9C0\uACE0, \uACF5\uAE30\uB97C \uB354\uB7FD\uD78C \uAC12\uC744 \uD574\uB9C8\uB2E4 \uB0B4\uC694.",{acc:1,jobs:1200,tj:.07,use:20,trash:10,pol:[3.2,5],riv:1,co2:60,r:5}),eco:Bt("\uC77C\uD130","\uCE5C\uD658\uACBD \uACF5\uC7A5",1400,8,"\uC77C\uC790\uB9AC 1,000. \uBE44\uC2F8\uC9C0\uB9CC \uC5F0\uAE30\uAC00 \uAC70\uC758 \uC5C6\uACE0 \uC720\uC9C0\uBE44\uAC00 \uC2F8\uC694.",{acc:1,jobs:1e3,tj:.08,use:10,trash:3,pol:[.4,2],co2:4,r:2,eco:1,lv:1}),lab:Bt("\uC77C\uD130","\uC5F0\uAD6C \uB2E8\uC9C0",2200,8,"\uC77C\uC790\uB9AC 1,500. \uD55C \uACF3\uB9C8\uB2E4 \uAE68\uB057\uD55C \uC804\uAE30\uAC00 10% \uB354 \uB098\uC640\uC694. 3\uACF3\uAE4C\uC9C0 \uD6A8\uACFC\uAC00 \uC788\uC5B4\uC694.",{acc:1,jobs:1500,tj:.11,use:14,eco:1,lv:3}),farm:Bt("\uC77C\uD130","\uB3C4\uC2DC \uB18D\uC7A5",120,1,"\uCC44\uC18C\uB97C \uAE30\uB974\uB294 \uBC2D. \uC791\uC740 \uCD08\uB85D \uC27C\uD130\uB3C4 \uB3FC\uC694.",{acc:1,jobs:60,tj:.03,green:2,air:[.4,2],co2:-.5,r:2,eco:1}),hotel:Bt("\uC77C\uD130","\uD638\uD154",1500,25,"\uAD00\uAD11\uAC1D 800\uBA85\uC774 \uBB35\uC5B4\uC694. \uBCFC\uAC70\uB9AC\uAC00 \uC788\uC5B4\uC57C \uC190\uB2D8\uC774 \uC640\uC694.",{acc:1,jobs:400,tj:.05,use:10,trash:6,beds:800,lv:2}),coal:Bt("\uC804\uAE30","\uC11D\uD0C4 \uBC1C\uC804\uC18C",250,150,"\uC804\uAE30 150. \uC2F8\uAC8C \uC9D3\uC9C0\uB9CC \uC11D\uD0C4\uAC12\uC774 \uD574\uB9C8\uB2E4 \uB4E4\uACE0 \uC5F0\uAE30\uAC00 7\uCE78\uAE4C\uC9C0 \uD37C\uC838\uC694.",{acc:1,pw:150,pol:[5,7],jobs:150,riv:1,co2:300,r:7}),gas:Bt("\uC804\uAE30","\uAC00\uC2A4 \uBC1C\uC804\uC18C",320,85,"\uC804\uAE30 120. \uC11D\uD0C4\uBCF4\uB2E4 \uC9D3\uB294 \uAC12\uC740 \uBE44\uC2F8\uC9C0\uB9CC \uC5F0\uAE30\uC640 \uD0C4\uC18C\uAC00 \uC808\uBC18\uCBE4\uC774\uC5D0\uC694.",{acc:1,pw:120,pol:[2,5],jobs:100,co2:130,r:5}),solar:Bt("\uC804\uAE30","\uD0DC\uC591\uAD11",80,1,"\uC804\uAE30 10. \uD55C \uBC88 \uC9C0\uC73C\uBA74 \uD587\uBE5B\uC740 \uACF5\uC9DC\uC608\uC694.",{pw:10,cl:1,eco:1}),wind:Bt("\uC804\uAE30","\uD48D\uB825",190,2,"\uC804\uAE30 25. \uBC14\uB78C\uC73C\uB85C \uB9CC\uB4DC\uB294 \uAE68\uB057\uD55C \uC804\uAE30.",{pw:25,cl:1,eco:1}),solarf:Bt("\uC804\uAE30","\uD0DC\uC591\uAD11 \uB2E8\uC9C0",320,3,"2\xD72\uCE78. \uC804\uAE30 45.",{pw:45,cl:1,size:2,eco:1,lv:1}),hydro:Bt("\uC804\uAE30","\uC791\uC740 \uC218\uB825",650,5,"\uC804\uAE30 90. \uBB3C \uBC14\uB85C \uC606\uC5D0\uB9CC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694.",{pw:90,cl:1,wtr:1,eco:1,lv:1}),bio:Bt("\uC804\uAE30","\uBC14\uC774\uC624\uAC00\uC2A4",300,4,"\uC74C\uC2DD\uBB3C \uC4F0\uB808\uAE30\uB97C 30\uD1A4\uAE4C\uC9C0 \uBC1B\uC544, \uBC1B\uC740 \uB9CC\uD07C \uC804\uAE30\uB97C \uB9CC\uB4E4\uC5B4\uC694(\uAC00\uB4DD \uCC28\uBA74 30).",{acc:1,pw:30,cl:1,bioc:30,jobs:40,eco:1,lv:2}),h2:Bt("\uC804\uAE30","\uC218\uC18C \uBC1C\uC804\uC18C",3800,30,"2\xD72\uCE78. \uC804\uAE30 600. \uD587\uBE5B\uACFC \uBC14\uB78C\uC73C\uB85C \uB9CC\uB4E0 \uC218\uC18C\uB97C \uC368\uC11C \uC5F0\uAE30\uAC00 \uC5C6\uC5B4\uC694.",{acc:1,pw:600,cl:1,size:2,jobs:300,eco:1,lv:4}),dump:Bt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uB9E4\uB9BD\uC9C0",100,50,"\uC4F0\uB808\uAE30 60\uD1A4\uC744 \uBB3B\uC5B4\uC694. \uC2F8\uC9C0\uB9CC \uAD00\uB9AC\uBE44\uAC00 \uB4E4\uACE0 \uB0C4\uC0C8\uAC00 3\uCE78\uAE4C\uC9C0 \uD37C\uC838\uC694.",{acc:1,dumpc:60,pol:[2.5,3],riv:1,jobs:20,co2:25,r:3}),burn:Bt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC18C\uAC01\uC7A5",350,60,"\uC4F0\uB808\uAE30\uB97C 250\uD1A4\uAE4C\uC9C0 \uD0DC\uC6CC\uC694. \uD0DC\uC6B4 \uB9CC\uD07C \uC804\uAE30\uAC00 \uB098\uC624\uC9C0\uB9CC(\uAC00\uB4DD \uCC28\uBA74 15) \uC5F0\uAE30\uAC00 \uB098\uC694.",{acc:1,burn:250,pol:[1.6,4],pw:15,jobs:60,co2:70,r:4,lv:1}),recycle:Bt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC7AC\uD65C\uC6A9 \uC13C\uD130",500,8,"\uC4F0\uB808\uAE30 80\uD1A4\uC744 \uC790\uC6D0\uC73C\uB85C \uB418\uC0B4\uB824\uC694. \uC624\uC5FC\uC774 \uC5C6\uC5B4\uC694.",{acc:1,rec:80,jobs:60,eco:1}),rcenter:Bt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC790\uC6D0 \uC21C\uD658 \uB2E8\uC9C0",2200,20,"2\xD72\uCE78. \uC4F0\uB808\uAE30 500\uD1A4\uC744 \uB418\uC0B4\uB824\uC694.",{acc:1,rec:500,jobs:400,size:2,eco:1,lv:3}),wetland:Bt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uC2B5\uC9C0",80,.5,"\uAC15 \uAC00\uAE4C\uC774 \uB450\uBA74 \uBB3C\uC744 \uAC78\uB7EC \uAC15\uC744 \uC0B4\uB824\uC694. \uD070\uBE44\uC5D0\uB3C4 \uC7A0\uAE30\uC9C0 \uC54A\uC544\uC694.",{drag:1,green:2,air:[.6,2],wet:1,r:2,eco:1}),water:Bt("\uC4F0\uB808\uAE30\xB7\uBB3C","\uBB3C \uC815\uD654 \uC13C\uD130",700,10,"3\uB9CC \uBA85\uC774 \uC4F4 \uBB3C\uC744 \uAC78\uB7EC \uAC15\uC73C\uB85C \uB3CC\uB824\uBCF4\uB0B4\uC694.",{acc:1,wcap:3e4,jobs:50,eco:1,lv:1}),park:Bt("\uC790\uC5F0","\uACF5\uC6D0",120,1,"\uACF5\uAE30\uB97C \uB9D1\uAC8C \uD574\uC694. \uD070\uBE44\uC5D0\uB3C4 \uC7A0\uAE30\uC9C0 \uC54A\uC544 \uAC15\uAC00\uC5D0 \uB450\uAE30 \uC88B\uC544\uC694.",{drag:1,green:3,air:[1.2,2.5],r:3,eco:1}),tree:Bt("\uC790\uC5F0","\uB098\uBB34 \uC2EC\uAE30",30,0,"\uBE48 \uB545\uC744 \uC232\uC73C\uB85C \uB418\uB3CC\uB824\uC694. \uC232\uC740 \uACF5\uAE30\uB97C \uC53B\uACE0 \uD0C4\uC18C\uB97C \uBE68\uC544\uB4E4\uC5EC\uC694.",{drag:1,eco:1}),play:Bt("\uC790\uC5F0","\uB180\uC774\uD130",60,4,"\uC2F8\uAC8C \uC9C0\uC744 \uC218 \uC788\uB294 \uC791\uC740 \uC27C\uD130. 2\uCE78 \uC548\uC758 \uC9D1\uC5D0 \uCD08\uB85D \uC27C\uD130\uAC00 \uB3FC\uC694.",{green:2,air:[.3,2],r:2}),bigpark:Bt("\uC790\uC5F0","\uC911\uC559 \uACF5\uC6D0",600,8,"2\xD72\uCE78\uC758 \uD070 \uACF5\uC6D0. 7\uCE78 \uC548\uC774 \uBAA8\uB450 \uCD08\uB85D \uC27C\uD130\uAC00 \uB3FC\uC694.",{size:2,green:7,air:[2.2,5],tour:6,r:7,eco:1,lv:1}),garden:Bt("\uC790\uC5F0","\uC2DD\uBB3C\uC6D0",1500,10,"\uAFB8\uB9AC\uCC0C\uBC14\uC758 \uC720\uB9AC \uC628\uC2E4(2\xD72\uCE78). 8\uCE78 \uC548\uC774 \uCD08\uB85D \uC27C\uD130\uAC00 \uB418\uACE0 \uAD00\uAD11\uAC1D\uC774 \uC640\uC694.",{size:2,green:8,air:[2,5],tour:30,jobs:80,r:8,eco:1,lock:4}),school:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uD559\uAD50",400,30,"\uC18C\uB3C4\uC2DC\uAC00 \uB418\uBA74 \uD544\uC694\uD574\uC694. 7\uCE78 \uC548\uC758 \uC9D1\uC774 \uB2E4\uB140\uC694.",{acc:1,svc:["school",7],jobs:80,r:7,lv:1}),clinic:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uBCF4\uAC74\uC18C",500,35,"\uC18C\uB3C4\uC2DC\uAC00 \uB418\uBA74 \uD544\uC694\uD574\uC694. 8\uCE78 \uC548\uC758 \uC9D1\uC744 \uB3CC\uBD10\uC694.",{acc:1,svc:["health",8],jobs:80,r:8,lv:1}),fire:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC18C\uBC29\uC11C",450,35,"\uC911\uC18C\uB3C4\uC2DC\uAC00 \uB418\uBA74 \uD544\uC694\uD574\uC694. 9\uCE78 \uC548\uC758 \uBD88\uC744 \uAEBC\uC694.",{acc:1,svc:["safety",9],jobs:60,r:9,lv:2}),library:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uB3C4\uC11C\uAD00",400,20,"\uC911\uC18C\uB3C4\uC2DC\uAC00 \uB418\uBA74 \uBB38\uD654 \uC2DC\uC124\uC774 \uD544\uC694\uD574\uC694. 6\uCE78 \uC548\uC758 \uC9D1\uC774 \uCC3E\uC544\uC640\uC694.",{acc:1,svc:["culture",6],jobs:40,r:6,lv:2}),museum:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uBC15\uBB3C\uAD00",1200,40,"10\uCE78 \uC548\uC758 \uBB38\uD654 \uC2DC\uC124\uC774 \uB418\uACE0 \uAD00\uAD11\uAC1D\uC774 \uC640\uC694.",{acc:1,svc:["culture",10],tour:20,jobs:100,r:10,lv:2}),hall:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC2DC\uCCAD",1500,50,"2\xD72\uCE78. \uC2DC\uCCAD\uC774 \uC788\uC73C\uBA74 \uC870\uB840 \uC720\uC9C0\uBE44\uAC00 30% \uC904\uC5B4\uC694. \uD55C \uACF3\uC774\uBA74 \uB3FC\uC694.",{acc:1,size:2,jobs:800,use:8,lv:2}),hospital:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC885\uD569\uBCD1\uC6D0",2600,120,"2\xD72\uCE78. 16\uCE78 \uC548\uC758 \uC9D1\uC744 \uB3CC\uBCF4\uB294 \uD070 \uBCD1\uC6D0.",{acc:1,size:2,svc:["health",16],jobs:1200,use:15,r:16,lv:2}),univ:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uB300\uD559\uAD50",3e3,100,"2\xD72\uCE78. 16\uCE78 \uC548\uC774 \uBAA8\uB450 \uBC30\uC6C0\uD130\uAC00 \uB3FC\uC694.",{acc:1,size:2,svc:["school",16],jobs:1500,use:15,r:16,lv:3}),obs:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC804\uB9DD \uD0C0\uC6CC",2500,30,"\uB3C4\uC2DC\uB97C \uB0B4\uB824\uB2E4\uBCF4\uB294 \uB192\uC740 \uD0D1. \uAD00\uAD11\uAC1D\uC774 \uB9CE\uC774 \uC640\uC694.",{acc:1,tour:40,jobs:100,use:5,lv:3}),stadium:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uACBD\uAE30\uC7A5",4e3,150,"2\xD72\uCE78. 18\uCE78 \uC548\uC758 \uBB38\uD654 \uC2DC\uC124\uC774\uACE0 \uAD00\uAD11\uAC1D\uC774 \uC640\uC694.",{acc:1,size:2,svc:["culture",18],tour:30,jobs:500,use:25,r:18,lv:4}),opera:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uCCA0\uC0AC \uC624\uD398\uB77C \uADF9\uC7A5",2500,60,"\uAFB8\uB9AC\uCC0C\uBC14\uC758 \uBA85\uBB3C(2\xD72\uCE78). \uB3CC\uC744 \uCE90\uB358 \uACF3\uC5D0 \uC1E0 \uD30C\uC774\uD504\uC640 \uD22C\uBA85\uD55C \uC9C0\uBD95\uC73C\uB85C \uC9C0\uC740 \uADF9\uC7A5.",{acc:1,size:2,svc:["culture",12],tour:45,jobs:200,r:12,lock:6}),ecot:Bt("\uACF5\uACF5\xB7\uBA85\uC18C","\uC0DD\uD0DC \uD0C0\uC6CC",9e3,40,"2\xD72\uCE78. \uC232\uC744 \uB450\uB978 \uB3C4\uC2DC\uC758 \uC0C1\uC9D5. \uAE68\uB057\uD55C \uC804\uAE30 60, \uC77C\uC790\uB9AC 3,000.",{acc:1,size:2,tour:80,jobs:3e3,tj:.1,pw:60,cl:1,eco:1,lv:5})},jr=n=>typeof n=="string"&&Object.prototype.hasOwnProperty.call(wt,n),Jr=[];for(let n in wt){let t=Jr.find(e=>e[0]===wt[n].g);t||Jr.push(t=[wt[n].g,[]]),t[1].push(n)}var Lc=n=>!!(wt[n]&&wt[n].cap),ni={tree:{n:"\uB098\uBB34 \uC2EC\uAE30 \uC6B4\uB3D9",c:60,lv:0,d:"\uACF5\uC6D0\uACFC \uC232\uC774 \uACF5\uAE30\uB97C 30% \uB354 \uB9D1\uAC8C \uD574\uC694."},carfree:{n:"\uCC28 \uC5C6\uB294 \uB0A0",c:80,lv:0,d:"\uCC28\uB97C \uD0C0\uB294 \uC0AC\uB78C\uC774 15% \uC904\uC5B4\uC694."},swap:{n:"\uB179\uC0C9 \uAD50\uD658",c:100,lv:0,d:"\uC7AC\uD65C\uC6A9 \uC4F0\uB808\uAE30\uB97C \uBAA8\uC544 \uC624\uBA74 \uCC44\uC18C\uB85C \uBC14\uAFD4 \uC918\uC694. \uC7AC\uD65C\uC6A9 \uC2DC\uC124\uC774 30% \uB354 \uCC98\uB9AC\uD574\uC694."},filter:{n:"\uAD74\uB69D \uD544\uD130 \uC758\uBB34",c:150,lv:1,d:"\uACF5\uC7A5 \uC5F0\uAE30\uAC00 40% \uC904\uC5B4\uC694. \uACF5\uC7A5 \uC138\uAE08\uC740 10% \uC904\uC5B4\uC694."},fare:{n:"\uBC84\uC2A4 \uC694\uAE08 \uD560\uC778",c:150,lv:1,d:"\uC815\uB958\uC7A5 \uAC00\uAE4C\uC6B4 \uC9D1\uC774 \uBC84\uC2A4\uB97C \uB354 \uB9CE\uC774 \uD0C0\uC694."},roof:{n:"\uD0DC\uC591\uAD11 \uC9C0\uBD95",c:200,lv:2,d:"\uBAA8\uB4E0 \uC9D1\uC774 \uC9C0\uBD95\uC5D0 \uD0DC\uC591\uAD11\uC744 \uB2EC\uC544, \uD544\uC694\uD55C \uC804\uAE30\uC758 15%\uB97C \uC2A4\uC2A4\uB85C \uB9CC\uB4E4\uC5B4\uC694."},save:{n:"\uC5D0\uB108\uC9C0 \uC544\uB07C\uAE30",c:120,lv:2,d:"\uB3C4\uC2DC \uC804\uCCB4\uAC00 \uC804\uAE30\uB97C 12% \uB35C \uC368\uC694."},fest:{n:"\uB3C4\uC2DC \uCD95\uC81C",c:250,lv:3,d:"\uAD00\uAD11\uAC1D\uC774 30% \uB354 \uC624\uACE0 \uB3C4\uC2DC\uAC00 \uB354 \uC54C\uB824\uC838\uC694."}},wi=[[0,"\uC791\uC740 \uB3C4\uC2DC"],[1e4,"\uC18C\uB3C4\uC2DC"],[3e4,"\uC911\uC18C\uB3C4\uC2DC"],[7e4,"\uB3C4\uC2DC"],[15e4,"\uD070 \uB3C4\uC2DC"],[3e5,"\uB300\uB3C4\uC2DC"],[5e5,"\uC0DD\uD0DC \uC218\uB3C4"]],jv=n=>{let t=0;for(let e=0;e<wi.length;e++)n.peak>=wi[e][0]&&(t=e);return t},_h={1:"\uC774\uC81C \uC9D1 \uAC00\uAE4C\uC774\uC5D0 \uD559\uAD50\uC640 \uBCF4\uAC74\uC18C\uAC00 \uC788\uC5B4\uC57C \uD558\uACE0, \uC4F0\uACE0 \uBC84\uB9B0 \uBB3C\uC744 \uAC70\uB974\uC9C0 \uC54A\uC73C\uBA74 \uAC15\uC774 \uB354\uB7EC\uC6CC\uC838\uC694.",2:"\uC774\uC81C \uC9D1 \uAC00\uAE4C\uC774\uC5D0 \uC18C\uBC29\uC11C\uC640 \uB3C4\uC11C\uAD00\xB7\uBC15\uBB3C\uAD00\uC774 \uC788\uC5B4\uC57C \uD574\uC694.",3:"\uD0C0\uC6CC\uD615 \uC544\uD30C\uD2B8\uC640 \uC624\uD53C\uC2A4 \uD0C0\uC6CC, \uC804\uCCA0\uC744 \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694. \uD070 \uB3C4\uC2DC\uB294 \uAD00\uB9AC\uBE44\uB3C4 \uB298\uC5B4\uB098\uC694.",4:"\uC8FC\uC0C1\uBCF5\uD569\uACFC \uC218\uC18C \uBC1C\uC804\uC18C\uB97C \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694.",5:"\uCD08\uACE0\uCE35 \uB808\uC9C0\uB358\uC2A4\uC640 \uC0DD\uD0DC \uD0C0\uC6CC\uB97C \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694.",6:"\uAC00\uC7A5 \uD070 \uB3C4\uC2DC\uAC00 \uB410\uC5B4\uC694."},Eh={power:"\uC804\uAE30",job:"\uC77C\uC790\uB9AC",shop:"\uAC00\uAC8C",air:"\uACF5\uAE30",green:"\uCD08\uB85D \uC27C\uD130",trash:"\uC4F0\uB808\uAE30",traffic:"\uAD50\uD1B5",school:"\uD559\uAD50",health:"\uC758\uB8CC",safety:"\uC548\uC804",culture:"\uBB38\uD654"},of={school:1,health:1,safety:2,culture:2},Af={power:3,job:3,shop:2,air:5,green:3,trash:2,traffic:3,school:2,health:2,safety:2,culture:2},Dc=["\uBD81\uC11C\uCABD \uC232","\uBD81\uCABD \uB4E4","\uBD81\uB3D9\uCABD \uD638\uC218","\uC11C\uCABD \uB4E4","\uCC98\uC74C \uB545","\uB3D9\uCABD \uB4E4","\uB0A8\uC11C\uCABD \uC232","\uB0A8\uCABD \uAC15\uAC00","\uB0A8\uB3D9\uCABD \uB4E4"],Bc=4,Nc=[{t:"\uB5A0\uB098\uB294 \uC0AC\uB78C\uC744 \uBD99\uC7A1\uC790",d:"\uB9E4\uB825 50 \uC774\uC0C1",ok:n=>n.attract>=50,r:300},{t:"\uC4F0\uB808\uAE30\uB97C \uC790\uC6D0\uC73C\uB85C",d:"\uC4F0\uB808\uAE30 \uC810\uC218 60",ok:n=>n.sc.waste>=60,r:400},{t:"\uC0AC\uB78C\uC774 \uBAA8\uC774\uB294 \uB3C4\uC2DC",d:"\uC778\uAD6C 1\uB9CC \uBA85",ok:n=>n.pop>=1e4,r:600},{t:"\uCC28 \uB300\uC2E0 \uBC84\uC2A4\uC640 \uC790\uC804\uAC70",d:"\uAD50\uD1B5 \uC810\uC218 50",ok:n=>n.sc.move>=50,r:600},{t:"\uAE68\uB057\uD55C \uC804\uAE30",d:"\uC5D0\uB108\uC9C0 \uC810\uC218 60",ok:n=>n.sc.energy>=60,r:800},{t:"\uAC15\uC744 \uB418\uC0B4\uB9AC\uC790",d:"\uC790\uC5F0 \uC810\uC218 70",ok:n=>n.sc.nature>=70,r:800},{t:"\uC0DD\uD0DC\uB3C4\uC2DC \uC778\uC99D",d:"\uC0DD\uD0DC \uC810\uC218 80 \xB7 \uC778\uAD6C 3\uB9CC \uBA85",ok:n=>n.eco>=80&&n.pop>=3e4,r:3e3},{t:"\uCC3E\uC544\uC624\uACE0 \uC2F6\uC740 \uB3C4\uC2DC",d:"\uAD00\uAD11\uAC1D 2,000\uBA85",ok:n=>n.st.tour>=2e3,r:2500},{t:"\uD0C4\uC18C \uC911\uB9BD \uB3C4\uC2DC",d:"\uD0C4\uC18C \uBC30\uCD9C 0 \uC774\uD558 \xB7 \uC778\uAD6C 5\uB9CC \uBA85",ok:n=>n.st.co2<=0&&n.pop>=5e4,r:5e3}],cf=7,bh=Nc.length;function ao(n){if(n<Nc.length)return Nc[n];let t=n-Nc.length,e=[7e4,1e5,15e4,2e5,3e5,4e5,5e5][t]||5e5+(t-6)*1e5;return{t:`${Bs(e)} \uC0DD\uD0DC\uB3C4\uC2DC`,d:`\uC0DD\uD0DC \uC810\uC218 75 \xB7 \uC778\uAD6C ${Bs(e)} \uBA85`,ok:i=>i.eco>=75&&i.pop>=e,r:Math.round(e/20)}}var Bs=n=>n>=1e4?(n%1e4?(n/1e4).toFixed(1):n/1e4)+"\uB9CC":n.toLocaleString("ko-KR");function Kv(n){let t=n;return()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296}var le=(n,t)=>t*66+n,Fn=[[0,1],[1,0],[0,-1],[-1,0]],$v=n=>((n/66|0)/22|0)*3+(n%66/22|0),Xr=(n,t)=>!!n.own[$v(t)];function Sh(n,t){if(n.own[t])return-1;let e=t%3,i=t/3|0,s=!1;for(let[r,a]of Fn){let o=e+r,A=i+a;o>=0&&A>=0&&o<3&&A<3&&n.own[A*3+o]&&(s=!0)}return s?[3e3,6e3,1e4,16e3,24e3,34e3,46e3,6e4][n.own.reduce((r,a)=>r+a,0)-1]:-1}var wh=Object.assign(Object.create(null),{road:3,cross:3,brt:3,rotary:2,ave:2,hwy:1}),ei=n=>!!wh[n],Kr=n=>!!wh[n]||n==="path",tM=n=>Kr(n)&&n!=="hwy",Uc=n=>n==="park"||n==="wetland"||n==="play"||n==="bigpark"||n==="garden"||Kr(n);function ar(n){let t={v:4,kind:n,mode:"class",name:"\uC6B0\uB9AC",ter:new Array(4356).fill(0),t:new Array(4356).fill(0),lv:new Array(4356).fill(0),res:new Array(4356).fill(0),sand:0,own:new Array(9).fill(0),pol:{},peak:0,lvl:0,money:n==="grey"?1500:2500,year:1,month:0,hist:[],mi:0,fin:{tax:0,up:0,grant:0},flood:0,moved:{in:0,out:0}};t.own[Bc]=1;let e=Kv(7),i=22;for(let a=0;a<66;a++){let o=Math.round(i+15.5+1.8*Math.sin((a-i)*.5+.6)+Math.max(0,a-i-22)*.25-Math.max(0,i-a)*.2);for(let A=0;A<(a>i+22+8?3:2);A++)t.ter[le(o+A,a)]=1}for(let a=2;a<18;a++)for(let o=i+26;o<64;o++)Math.hypot((o-i-33.5)/1.4,a-9)<3.6+e()*.9&&(t.ter[le(o,a)]=1);for(let a=62;a<66;a++)for(let o=0;o<66;o++)a>63-Math.sin(o*.3)*.8&&(t.ter[le(o,a)]=1);let s=[[3,3],[19,4],[20,17],[4,19],[11,2],[20,10],[10,19]].map(([a,o])=>[a+i,o+i]);for(let a=0;a<60;a++)s.push([e()*66,e()*66]);for(let a=0;a<66;a++)for(let o=0;o<66;o++)if(!t.ter[le(o,a)]&&!(o>=i+1&&o<=i+14&&a>=i+5&&a<=i+17)){for(let[A,c]of s)if(Math.hypot(o-A,a-c)<2.3+e()*1.5&&e()<.85){t.ter[le(o,a)]=2;break}}let r=(a,o,A,c=0)=>{let l=le(o+i,A+i);t.t[l]=a,t.res[l]=c,t.ter[l]===2&&(t.ter[l]=0)};if(n==="grey"){for(let a=2;a<=14;a++)r("road",a,11);for(let a=6;a<=16;a++)r("road",7,a);[[3,10],[4,10],[5,10],[3,12],[4,12],[5,12],[6,13],[8,14]].forEach(a=>r("house",a[0],a[1],130)),r("villa",6,10,400),r("villa",6,12,400),r("slab",8,10,1150),r("slab",9,10,1100),r("slab",8,9,1050),r("shop",8,12),r("shop",9,12),r("shop",6,9),r("factory",12,10),r("factory",13,10),r("dump",14,12),r("coal",8,7),r("bus",8,13)}else for(let a=4;a<=12;a++)r("road",a,11);return t}function or(n){let{t,lv:e,ter:i,res:s}=n,r=n.pol||{},a=n.lvl||0,o=new Float32Array(4356),A=new Float32Array(4356),c=new Int16Array(4356).fill(-1),l=new Array(4356).fill(null),u=new Uint8Array(4356),h=new Uint8Array(4356),d=new Uint8Array(4356),g=new Float32Array(4356),_=new Uint8Array(4356),p=new Uint8Array(4356),f=new Uint8Array(4356),y=new Uint8Array(4356),I=new Uint8Array(4356),E={school:new Uint8Array(4356),health:new Uint8Array(4356),safety:new Uint8Array(4356),culture:new Uint8Array(4356)},T=ot=>{for(let zt=0;zt<66;zt++)for(let Ft=0;Ft<66;Ft++)ot(Ft,zt,le(Ft,zt))},S=(ot,zt,Ft,Yt)=>{let vt=Math.ceil(Ft);for(let x=-vt;x<=vt;x++)for(let C=-vt;C<=vt;C++){let O=ot+C,B=zt+x;if(O<0||B<0||O>=66||B>=66)continue;let F=Math.hypot(C,x);F<=Ft&&Yt(le(O,B),F)}},m={},b=0;T((ot,zt,Ft)=>{for(let[vt,x]of Fn){let C=ot+vt,O=zt+x;C>=0&&O>=0&&C<66&&O<66&&tM(t[le(C,O)])&&(u[Ft]=1)}let Yt=t[Ft];Yt&&wt[Yt]&&(m[Yt]=(m[Yt]||0)+1),i[Ft]!==1&&(Yt||Xr(n,Ft))&&S(ot,zt,2,(vt,x)=>{i[vt]===1&&(h[Ft]=1,x<1.2&&(d[Ft]=1))}),i[Ft]===2&&!Yt&&(Xr(n,Ft)&&b++,S(ot,zt,3,vt=>{f[vt]=1}))});for(let ot=0;ot<4356;ot++){let zt=wt[t[ot]];zt&&zt.size===2&&!u[ot]&&(u[ot+1]||u[ot+66]||u[ot+66+1])&&(u[ot]=1)}let U=1+Math.min(.3,(m.lab||0)*.1),L=1-Math.min(.6,(m.ev||0)*.08),z=r.filter?.6:1,V=r.tree?1.3:1,J=(ot,zt,Ft,Yt)=>S(ot,zt,Yt,(vt,x)=>{o[vt]+=Ft*(1-x/(Yt+1))}),R=0,q=0,j=0,Q=0,rt=0,Y=0,it=0,at=0,Ct=0,qt=0,tt=0,St=0,Nt=0,kt=0,Et=0,ne=0,Qe=200,Qt=0,me=0,_e=0,he=0,rn=0,Ze=0,vn=0,Be=0,Hn=-1,tn=[],an=[];T((ot,zt,Ft)=>{let Yt=t[Ft],vt=wt[Yt];if(vt){if(Et+=vt.up,vt.acc&&!u[Ft]){St++,Hn<0&&(Hn=Ft),vt.cap&&an.push(Ft);return}if(vt.cap){let x=s[Ft],C=x*.01*(vt.ef||1);R+=x,q+=vt.cap,rt+=C,it+=x*.01,an.push(Ft),r.roof&&(j+=C*.15,Q+=C*.15),vt.cap>=2e3&&rn++}if(Y+=vt.jobs||0,rt+=vt.use||0,it+=vt.trash||0,Qt+=vt.co2||0,vt.pw)if(Yt==="bio")Ze+=vt.pw*U;else if(Yt==="burn")vn+=vt.pw;else{let x=vt.pw*(vt.cl?U:1);j+=x,vt.cl&&(Q+=x)}if(at+=vt.rec||0,Ct+=vt.bioc||0,qt+=vt.burn||0,tt+=vt.dumpc||0,Nt+=vt.wcap||0,ne+=vt.tour||0,Qe+=vt.beds||0,vt.shopR&&(kt+=vt.jobs*12,S(ot,zt,vt.shopR,x=>{y[x]=1})),vt.pol&&J(ot,zt,vt.pol[0]*(Yt==="factory"?z:1),vt.pol[1]),vt.riv&&h[Ft]&&me++,vt.wet&&h[Ft]&&_e++,vt.air&&tn.push([ot,zt,vt.air[0]*V,vt.air[1]]),vt.green&&S(ot,zt,vt.green,x=>{f[x]=1}),vt.svc&&S(ot,zt,vt.svc[1],x=>{E[vt.svc[0]][x]=1}),vt.tr)if(Yt==="bike")S(ot,zt,vt.tr[1],x=>{_[x]=1});else{let x=Yt==="bus"&&r.fare?.5:vt.tr[0];S(ot,zt,vt.tr[1],C=>{g[C]<x&&(g[C]=x)}),he++}Yt==="path"?S(ot,zt,2,x=>{p[x]=1}):Yt==="cross"?S(ot,zt,2,x=>{I[x]=1}):Yt==="brt"&&(S(ot,zt,3,x=>{g[x]<.45&&(g[x]=.45)}),++Be%5===1&&he++)}}),r.swap&&(at*=1.3);let en=it,ln=Math.min(it*.3,Ct);en-=ln;let D=Math.min(en,at);en-=D;let Mn=Math.min(en,qt);en-=Mn;let Pe=Math.min(en,tt);en-=Pe;{let ot=Ct?Ze*ln/Ct:0;j+=ot+(qt?vn*Mn/qt:0),Q+=ot}rt*=(n.heat?1.25:1)*(r.save?.88:1);let Ie=rt?Math.min(1,j/rt):1,gt=R*.5,Oe=gt?Math.min(1,Y/gt):1,Ht=en,$t=it?(it-Ht)/it:1,w=a>=1&&R>0?Math.max(0,1-Nt/R):0;me=Math.max(0,me+w*2-_e*.35);let M=new Int32Array(4356).fill(-1),G=[];T((ot,zt,Ft)=>{if(ei(t[Ft]))for(let[Yt,vt]of Fn){let x=ot+Yt,C=zt+vt;if(x<0||C<0||x>=66||C>=66)continue;let O=le(x,C),B=wt[t[O]==="#"?t[e[O]]:t[O]];if(B&&B.jobs>=40&&(!B.acc||u[t[O]==="#"?e[O]:O])){M[Ft]=0,G.push(Ft);break}}});for(let ot=0;ot<G.length;ot++){let zt=G[ot],Ft=zt%66,Yt=zt/66|0;for(let[vt,x]of Fn){let C=Ft+vt,O=Yt+x;if(C<0||O<0||C>=66||O>=66)continue;let B=le(C,O),F=wh[t[B]];F&&(M[B]<0||M[zt]+F<M[B])&&(M[B]=M[zt]+F,G.push(B))}}let At=ot=>{let zt=t[ot];if(zt==="rotary"||zt==="hwy")return wt[zt].rc;let Ft=ot%66,Yt=ot/66|0,vt=0;for(let[x,C]of Fn){let O=Ft+x,B=Yt+C;O>=0&&B>=0&&O<66&&B<66&&ei(t[le(O,B)])&&vt++}return wt[zt].rc*(vt>=3?.7:1)},nt=new Array(4356).fill(null),ft=new Float32Array(4356),Mt=new Uint8Array(4356),K=r.carfree?.85:1,$=0,pt=0,N=0;for(let ot of an){if(!u[ot])continue;let zt=ot%66,Ft=ot/66|0,Yt=Math.min(.9,g[ot]+Math.min(.3,_[ot]*.15+p[ot]*.2+I[ot]*.08)),vt=1-(1-Yt)*K;ft[ot]=vt;let x=s[ot];$+=x,pt+=x*vt;let C=x*(1-vt);N+=C;let O=-1;for(let[ut,Tt]of wt[t[ot]].size===2?[[0,0],[1,0],[0,1],[1,1]]:[[0,0]])for(let[mt,yt]of Fn){let Lt=zt+ut+mt,Jt=Ft+Tt+yt;if(Lt<0||Jt<0||Lt>=66||Jt>=66)continue;let se=le(Lt,Jt);ei(t[se])&&M[se]>=0&&(O<0||M[se]<M[O])&&(O=se)}if(O<0){Yt<.5&&(Mt[ot]=1);continue}let B=[O],F=O;for(let ut=0;M[F]>0&&ut<400;ut++){let Tt=F%66,mt=F/66|0,yt=-1;for(let[Lt,Jt]of Fn){let se=Tt+Lt,Pt=mt+Jt;if(se<0||Pt<0||se>=66||Pt>=66)continue;let Ae=le(se,Pt);ei(t[Ae])&&M[Ae]>=0&&M[Ae]<M[F]&&(yt<0||M[Ae]<M[yt])&&(yt=Ae)}if(yt<0)break;B.push(yt),F=yt}nt[ot]=B;for(let ut of B)A[ut]+=C}let et=0,X=new Float32Array(4356);T((ot,zt,Ft)=>{if(A[Ft]>0){let Yt=X[Ft]=A[Ft]/At(Ft);Yt>1&&et++,J(ot,zt,Math.min(2,Yt*1.1)*L,2)}});let xt=o.slice();for(let[ot,zt,Ft,Yt]of tn)S(ot,zt,Yt,vt=>{o[vt]-=Ft});T((ot,zt,Ft)=>{i[Ft]===2&&!t[Ft]&&S(ot,zt,2.5,Yt=>{o[Yt]-=.5*V})});for(let ot=0;ot<4356;ot++){let zt=xt[ot]*.5;o[ot]<zt&&(o[ot]=zt)}let lt={};for(let ot in Eh)lt[ot]=0;let ht={school:0,health:0,safety:0,culture:0},Ut=0,oe=0,ct=0,Ot=0,ae=0;for(let ot of an){if(!u[ot]){c[ot]=0,l[ot]=["road"];continue}let zt=wt[t[ot]],Ft=1-Math.min(1,o[ot]/3),Yt=0;if(nt[ot])for(let F of nt[ot])Yt=Math.max(Yt,X[F]);let vt={power:Ie,job:Mt[ot]?Math.min(Oe,.3):Oe,shop:y[ot],air:Ft,green:f[ot],trash:$t,traffic:1-Math.min(1,Math.max(0,Yt-.9))};for(let F in of)a>=of[F]&&(vt[F]=E[F][ot]);let x=0,C=0,O=[],B=s[ot];for(let F in vt)x+=vt[F]*Af[F],C+=Af[F],vt[F]<(F==="power"?.95:.6)&&(O.push(F),lt[F]+=B);c[ot]=Math.max(0,Math.min(100,Math.round(x/C*100)+(zt.q||0))),l[ot]=O,ae+=c[ot],Ut+=c[ot]*B,oe+=Ft*B,f[ot]&&(ct+=B),Ot+=Math.min(1.5,Yt)*B;for(let F in ht)ht[F]+=E[F][ot]*B}let bt=0;T((ot,zt,Ft)=>{if(d[Ft]){let Yt=t[Ft]==="#"?t[e[Ft]]:t[Ft];Yt&&!Uc(Yt)&&bt++}});let ve=Math.round(Math.max(0,Math.min(100,100-34*me-6*bt))),Re=(ot,zt)=>zt?Math.round(ot/zt*100):0,Tn={air:Math.round(R?oe/R*100:100-Math.min(100,eM(o)*60)),energy:Math.round(rt?Math.min(1,Q/Math.max(rt,j))*Ie*100:0),move:Re(pt,$),waste:Re(D+ln+Mn*.5,it),nature:Math.round(.6*(R?ct/R*100:50)+.4*ve)},gs=Math.round((Tn.air+Tn.energy+Tn.move+Tn.waste+Tn.nature)/5),xs=R?Math.round(Ut/R):an.length?Math.round(ae/an.length):50,Lo=Math.round(Math.min(1,(Y+100)/(gt+100))*100),fa=Math.round(Math.min(100,ne*.45*(r.fest?1.3:1)+a*6)),pa=Math.round(.45*xs+.3*gs+.15*Lo+.1*fa),Ri=Math.round(Math.min(ne*(.4+.6*gs/100)*40*(r.fest?1.3:1),Qe)),ma=Math.round(Qt+N*.004*L-b*.6-(m.park||0)*.8-(m.bigpark||0)*8-(m.fapt||0)*2),Do=(Y?Math.min(1,gt/Y):0)*Ie,mr=R*.16+Ri*.08;T((ot,zt,Ft)=>{let Yt=t[Ft],vt=wt[Yt];!vt||!vt.tj||vt.acc&&!u[Ft]||(mr+=vt.jobs*vt.tj*1.4*Do*(Yt==="factory"&&r.filter?.9:1))});let Qs=R*.07*Math.min(1,R/25e4);Et+=Qs;let ga=(m.hall?.7:1)*(1+R/4e4);for(let ot in r)r[ot]&&ni[ot]&&(Et+=ni[ot].c*ga);let xa=Math.round(gs/100*(200+R*.025)),ji=ot=>Math.max(0,Math.min(1,ot)),al={res:ji(q?1-(q-R)/(R*.25+600):1),com:ji(R/(kt+1)-.6),ind:ji((gt-Y)/(Y*.3+300))},Bo={pop:R,attract:pa,happy:xs,eco:gs,job:Math.round(Oe*100),school:Re(ht.school,R),health:Re(ht.health,R),safety:Re(ht.safety,R),culture:Re(ht.culture,R),clean:Re(Math.min(Q,rt),Math.max(rt,j)),recycle:Re(D+ln,it),green:Re(ct,R),river:ve,transit:Tn.move,jam:R?Math.min(100,Math.round(Ot/R*100)):0,co2:ma,tour:Ri,tall:rn,net:Math.round(mr-Et+xa)};return{P:o,load:A,cong:X,hap:c,fail:l,access:u,river:d,nearWater:h,red:ft,routes:nt,cov:E,homes:an,pop:R,room:q,supply:j,clean:Q,demand:rt,powerR:Ie,jobs:Y,workers:gt,jobR:Oe,trash:it,recycled:D,bioed:ln,burned:Mn,dumped:Pe,left:Ht,trashR:$t,care:Math.round(Qs),lost:Hn,bioNow:Math.round(Ct?Ze*ln/Ct:0),burnNow:Math.round(qt?vn*Mn/qt:0),trips:$,green:pt,carTrips:N,jam:et,busN:he,noAccess:St,riverBad:me,builtRiver:bt,riverScore:ve,sewage:w,sc:Tn,eco:gs,prob:lt,dem:al,L:a,st:Bo,cnt:m,live:xs,jobScore:Lo,fame:fa,attract:pa,polK:ga,happy:xs,tax:Math.round(mr),up:Math.round(Et),grant:xa}}function eM(n){let t=0;for(let e=0;e<n.length;e++)t+=n[e];return t/n.length}function lf(n){n.heat=n.month===7&&n.year>=3&&n.year%2===1?1:0;let t=or(n),e=[],{t:i,res:s}=n,r=[],a=n.month===2&&n.year>=2&&t.sc.air<40,o=0,A=0,c=0;for(let u of t.homes){let h=t.hap[u],d=t.fail[u]||[],g=h<45?(45-h)/45*.08+.01:0;t.attract<40&&(g+=(40-t.attract)/40*.03),n.heat&&d.includes("green")&&(g+=.02,A++),a&&d.includes("air")&&(g+=.02,c++);let _=Math.min(s[u],Math.round(s[u]*g));_>0&&(s[u]-=_,o+=_,r.push([u,-_]))}let l=0;if(t.attract>=46){let u=Math.max(0,Math.min(1,((t.jobs+200)/(t.workers+200)-.75)/.25)),h=Math.round((t.attract-44)/56*(t.pop*.03+220)*u),d=[],g=0;for(let _ of t.homes){let p=wt[i[_]].cap-s[_],f=t.hap[_];if(p>0&&f>=52&&t.access[_]){let y=p*(f-45);d.push([_,p,y]),g+=y}}for(let[_,p,f]of d){let y=Math.min(p,Math.round(h*f/g));y>0&&(s[_]+=y,l+=y,r.push([_,y]))}}if(n.moved.in+=l,n.moved.out+=o,r.sort((u,h)=>Math.abs(h[1])-Math.abs(u[1])),e.push({k:"move",inn:l,out:o,top:r.slice(0,6)}),n.heat&&e.push({k:"heat",n:A,dark:t.supply<t.demand}),a&&e.push({k:"dust",n:c}),n.money+=(t.tax-t.up+t.grant)/12,n.money<-300&&!n.aid&&(n.aid=1,n.money+=800,e.push({k:"aid"})),n.fin.tax+=t.tax/12,n.fin.up+=t.up/12,n.fin.grant+=t.grant/12,n.month++,n.heat=0,n.month===7&&n.year>=2){let u=[];for(let h=0;h<4356;h++){let d=i[h];wt[d]&&!Uc(d)&&(t.river[h]||wt[d].size===2&&(t.river[h+1]||t.river[h+66]||t.river[h+66+1]))&&(u.push(h),wt[d].cap&&(s[h]=Math.round(s[h]*.8)))}n.money-=u.length*80,n.flood=u.length,e.push({k:"flood",hit:u})}if(n.month===10&&t.L>=2){let u=t.homes.filter(h=>s[h]>0&&!t.cov.safety[h]);if(u.length){let h=u[(n.year*7919+u.length*31)%u.length];s[h]=Math.round(s[h]*.7),n.money-=150,e.push({k:"fire",i:h})}}return n.peak=Math.max(n.peak||0,t.pop+l-o),{a:t,ev:e,...nM(n,t)}}function nM(n,t){let e=[];for(let r=0;r<6&&ao(n.mi).ok(t);r++)n.money+=ao(n.mi).r,e.push(ao(n.mi)),n.mi++;let i=n.lvl||0,s=jv(n);return n.lvl=s,{done:e,levelUp:s>i?s:0}}function hf(n){let t=or(n),e={y:n.year,eco:t.eco,pop:t.pop,attract:t.attract,happy:t.happy,sc:t.sc,st:t.st,moved:n.moved,fin:{tax:Math.round(n.fin.tax),up:Math.round(n.fin.up),grant:Math.round(n.fin.grant)},flood:n.flood};return n.hist.push(e),n.hist.length>60&&n.hist.shift(),n.year++,n.month=0,n.fin={tax:0,up:0,grant:0},n.flood=0,n.moved={in:0,out:0},n.money=Math.round(n.money),{a:t,rec:e}}var Ih=(n,t,e)=>wt[n]&&wt[n].size===2?[[t,e],[t+1,e],[t,e+1],[t+1,e+1]]:[[t,e]],oo=(n,t)=>{let e=wt[t];return n.sand?"":e.lock&&n.mi<e.lock?`\uB3C4\uC804 ${e.lock}\uB2E8\uACC4\uB97C \uAE68\uBA74 \uC5F4\uB824\uC694`:e.lv&&(n.lvl||0)<e.lv?`'${wi[e.lv][1]}'\uAC00 \uB418\uBA74 \uC5F4\uB824\uC694 (\uC778\uAD6C ${Bs(wi[e.lv][0])} \uBA85)`:""};function Fc(n,t,e,i){if(!(e>=0&&i>=0&&e<66&&i<66)||t!=="doze"&&!jr(t))return"\uC9C0\uC744 \uC218 \uC5C6\uC5B4\uC694";let s=le(e,i),r=n.t[s];if(!Xr(n,s))return"\uC544\uC9C1 \uC6B0\uB9AC \uB545\uC774 \uC544\uB2C8\uC5D0\uC694. \uB545\uC744 \uBA3C\uC800 \uC0AC\uC694";if(t==="doze")return r||n.ter[s]===2?0:"\uCE58\uC6B8 \uAC83\uC774 \uC5C6\uC5B4\uC694";let a=wt[t],o=oo(n,t);if(o)return o;for(let[A,c]of Ih(t,e,i)){if(A>=66||c>=66)return"\uC790\uB9AC\uAC00 \uBAA8\uC790\uB77C\uC694";let l=le(A,c);if(!Xr(n,l))return"\uC6B0\uB9AC \uB545 \uC548\uC5D0 \uC9C0\uC5B4\uC57C \uD574\uC694";if(n.t[l])return a.size===2?"2\xD72\uCE78\uC774 \uBE44\uC5B4 \uC788\uC5B4\uC57C \uD574\uC694":"\uC774\uBBF8 \uBB34\uC5B8\uAC00 \uC788\uC5B4\uC694";if(n.ter[l]===1&&!Kr(t))return"\uBB3C \uC704\uC5D0\uB294 \uB2E4\uB9AC(\uAE38)\uB9CC \uB193\uC744 \uC218 \uC788\uC5B4\uC694"}if(t==="tree"&&n.ter[s]===2)return"\uC774\uBBF8 \uC232\uC774\uC5D0\uC694";if(a.wtr){let A=0;for(let[c,l]of Fn){let u=e+c,h=i+l;u>=0&&h>=0&&u<66&&h<66&&n.ter[le(u,h)]===1&&(A=1)}if(!A)return"\uBB3C \uBC14\uB85C \uC606\uC5D0\uB9CC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694"}return n.money<zc(n,t,s)?"\uB3C8\uC774 \uBAA8\uC790\uB77C\uC694":0}function zc(n,t,e){return t==="doze"?n.t[e]?0:10:wt[t].c*(n.ter[e]===1?3:1)+(n.ter[e]===2&&t!=="tree"?10:0)}function uf(n,t,e,i){let s=le(e,i);if(n.money-=zc(n,t,s),t==="tree")return n.ter[s]=2,[s];let r=[];for(let[a,o]of Ih(t,e,i)){let A=le(a,o);n.ter[A]===2&&(n.ter[A]=0),n.t[A]="#",n.lv[A]=s,n.res[A]=0,r.push(A)}return n.t[s]=t,n.lv[s]=0,r}function $r(n,t){return n.t[t]==="#"?n.lv[t]:t}function df(n,t,e,i){let s=$r(n,le(t,e)),r=n.t[s];if(!r)return n.money-=10,n.ter[s]=0,[s];i&&(n.money+=wt[r].c*(n.ter[s]===1?3:1));let a=[];for(let[o,A]of Ih(r,s%66,s/66|0)){let c=le(o,A);n.t[c]=0,n.lv[c]=0,n.res[c]=0,a.push(c)}return a}var Je=Math.PI,Oc=new Rt;function Hi(n,t,e=0,i=0,s=0,r=0,a=0,o=0){r&&n.rotateX(r),o&&n.rotateZ(o),a&&n.rotateY(a),n.translate(e,i,s);let A=n.index?n.toNonIndexed():n;return{p:A.attributes.position.array,n:A.attributes.normal.array,c:t,f:[0,0,0]}}var pf=n=>{let t=n.toNonIndexed();return t.computeVertexNormals(),t},v=(n,t,e,i,s,r,a,...o)=>Hi(new Di(n,t,e),i,s,r,a,...o),st=(n,t,e,i,s,r,a,o,...A)=>Hi(new Bi(n,t,e,i),s,r,a,o,...A),ki=(n,t,e,i,s,r,a,...o)=>Hi(new Or(n,t,e),i,s,r,a,...o),Ao=(n,t,e,i,s,r,a=Je/4)=>Hi(pf(new Or(n,t,4)),e,i,s+t/2,r,0,a),Vn=(n,t,e,i,s,r,a,o=0)=>{let A=new Bi(1,1,e,3);return A.rotateX(-Je/2),A.scale(n/1.732,t/1.5,1),A.translate(0,t/3,0),Hi(pf(A),i,s,r,a,0,o)},Wt=(n,t,e,i,s,r=1)=>{let a=new Ks(n,1);return a.scale(1,r,1),Hi(a,t,e,i,s)},Vc=(n,t,e,i,s,r,a=0)=>Hi(new Bi(n,n,t,10,1,!1,0,Je),e,i,s,r,0,a,Je/2),hi=(n,t,e,i,s,r,a,o=0)=>Hi(new Bi(n,n,t,e),i,s,r,a,0,o,Je/2),Gi=(n,t,e,i,s,r,a=1)=>{let o=new Ga(n,t,6,20);return o.rotateX(Je/2),o.scale(1,a,1),Hi(o,e,i,s,r)},Vt=(n,t=1)=>(n.f=[t,0,0],n),nn=n=>(n.f=[0,1,0],n),Gt=(n,t=1)=>(n.f=[0,0,t],n),ui=(n,t)=>{for(let e of n)for(let i=1;i<e.p.length;i+=3)e.p[i]+=t;return n},Xt=(n,t,e=1,i=4168523)=>[st(.03*e,.04*e,.16*e,5,8018490,n,.08*e,t),nn(ki(.15*e,.3*e,6,i,n,.3*e,t)),nn(ki(.11*e,.24*e,6,i,n,.46*e,t))],Zt=(n,t,e=1,i=5814362)=>[st(.025*e,.03*e,.14*e,5,8018490,n,.07*e,t),nn(Wt(.14*e,i,n,.24*e,t,.9))],de=(n,t,e,i,s)=>Vt(v(n,t,.012,9425136,e,i,s)),Th=(n,t,e,i,s)=>Vt(v(.012,t,n,9425136,e,i,s)),je=(n,t=8833386)=>Gt(v(n,.02,n,t,0,.01,0)),Ke=(n,t,e)=>{let i=[];for(let s=0;s<t;s++)for(let r=0;r<n;r++)i.push(...[].concat(e(r,s)));return i},Kt=(n,t)=>Ke(n,1,t),Se=(n,t,e)=>[st(.022,.03,.1,6,e,n,.08,t),Wt(.028,16769213,n,.155,t)],In=(n,t,e,i,s,r=0,a=0,o=0,A=Math.round(e/.17))=>[Vt(v(n-.04,e,t-.04,s,r,o+e/2,a),.5),...Kt(A+1,c=>v(n,.025,t,i,r,o+c*e/A,a)),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(([c,l])=>v(.04,e,.04,i,r+c*(n/2-.02),o+e/2,a+l*(t/2-.02)))],iM=16250094,ff=16773590,Rh=12577271,Ce=9080728,di=4869975,Ye=14275264,Ch=13134154,De={housea:[v(.46,.3,.42,ff,0,.15,-.05),Gt(Ao(.4,.24,14243903,0,.3,-.05),.75),v(.07,.14,.07,11883067,.12,.46,-.12),v(.1,.16,.02,9067066,0,.08,.165),de(.1,.1,-.14,.18,.165),de(.1,.1,.14,.18,.165),je(.8),...Zt(.28,.28,.7),v(.82,.05,.02,16117728,0,.04,.4)],houseb:[v(.5,.28,.34,16049096,-.04,.14,-.1),Gt(Vn(.42,.2,.56,6127518,-.04,.28,-.1,Je/2),.75),v(.26,.24,.3,16049096,.14,.12,.12),Gt(Vn(.36,.16,.34,6127518,.14,.24,.12),.75),v(.09,.15,.02,7031346,.14,.075,.275),de(.1,.09,-.16,.16,.075),de(.1,.09,-.02,.16,.075),je(.8),...Xt(-.3,.28,.7),v(.02,.06,.8,16117728,-.4,.04,0)],hanok:[v(.6,.06,.46,12564650,0,.04,-.04),v(.5,.2,.34,16447210,0,.17,-.04),...[-.24,-.08,.08,.24].map(n=>v(.025,.2,.025,7031346,n,.17,.135)),Gt(Vn(.62,.17,.74,4015180,0,.27,-.04,Je/2),.8),v(.76,.025,.05,3093820,0,.44,-.04),de(.1,.1,-.16,.17,.135),v(.1,.14,.02,14272410,.16,.14,.135),je(.84,14272410),...Zt(-.32,.32,.6),Wt(.05,9071178,.3,.05,.3),Wt(.05,7031346,.22,.05,.34)],housec:[v(.56,.5,.5,16771e3,0,.25,-.04),Gt(Ao(.47,.26,4161471,0,.5,-.04),.75),v(.6,.02,.12,14209732,0,.27,.26),v(.12,.18,.02,9067066,0,.09,.215),...Ke(3,2,(n,t)=>t||n!==1?de(.12,.1,-.17+n*.17,.16+t*.22,.215):[]),je(.82),...Zt(-.3,.3,.7),...Zt(.31,.3,.6,15044528)],villab:[v(.5,.52,.46,15331058,0,.26,-.06),Gt(Vn(.58,.24,.52,5214058,0,.52,-.06,Je/2),.75),v(.5,.03,.14,14209732,0,.28,.23),...[-.24,0,.24].map(n=>v(.02,.1,.02,di,n,.34,.29)),v(.5,.015,.015,di,0,.39,.29),...Ke(3,2,(n,t)=>t||n!==0?de(.11,.11,-.16+n*.16,.15+t*.24,.175):[]),v(.11,.18,.02,7031346,-.16,.09,.175),je(.82),...Xt(.3,.32,.65),v(.14,.08,.22,14239787,-.3,.06,.3)],villaa:[v(.6,.66,.5,Ch,0,.33,-.04),Gt(v(.64,.04,.54,14209732,0,.68,-.04),.8),st(.07,.07,.1,8,5086688,.16,.76,-.14),...Ke(3,3,(n,t)=>[de(.12,.11,-.19+n*.19,.15+t*.2,.215),v(.14,.02,.03,16117728,-.19+n*.19,.085+t*.2,.225)]),v(.1,.12,.1,16117728,-.22,.76,.1),je(.84,13620932),...Zt(.34,.34,.6),...Zt(-.34,.34,.6,16765503)],fapta:[v(.6,1.9,.56,iM,0,.95,-.03),Gt(v(.66,.04,.62,6271567,0,1.92,-.03)),...ui(Xt(-.12,-.08,.8),1.93),...ui(Zt(.16,.08,.7),1.93),...ui(Zt(-.2,.14,.5,9425003),1.93),...Kt(9,n=>[de(.13,.1,-.18,.2+n*.2,.255),de(.13,.1,0,.2+n*.2,.255),de(.13,.1,.18,.2+n*.2,.255),v(.24,.02,.12,14209732,n%2?.2:-.2,.13+n*.2,.3),nn(Wt(.075,n%3?4168523:5814362,n%2?.2:-.2,.2+n*.2,.31)),nn(v(.03,.12,.3,4891994,n%2?-.31:.31,.2+n*.2,0))]),v(.14,.14,.02,7031346,0,.07,.255),je(.86,13620932),...Zt(.34,.36,.6),...Zt(-.34,.36,.6)],faptb:[v(.66,.7,.6,15659764,0,.35,0),v(.52,.7,.48,15659764,0,1.05,0),v(.38,.6,.36,15659764,0,1.7,0),Gt(v(.42,.04,.4,6271567,0,2.02,0)),...ui(Xt(0,0,.7),2.03),...[[.33,.7,.3],[.26,1.4,.24]].flatMap(([n,t,e])=>[nn(v(n*2+.06,.05,.07,4891994,0,t+.03,e+.02)),nn(v(.07,.05,e*2+.06,5814362,n+.02,t+.03,0)),nn(Wt(.07,4168523,-n,t+.08,e)),nn(Wt(.07,4168523,n,t+.08,-e))]),...Kt(3,n=>Ke(3,1,t=>de(.14,.12,-.2+t*.2,.16+n*.2,.305))),...Kt(3,n=>Ke(3,1,t=>de(.11,.12,-.15+t*.15,.86+n*.2,.245))),...Kt(3,n=>Ke(2,1,t=>de(.11,.11,-.08+t*.16,1.52+n*.18,.185))),je(.9,13620932),...Zt(.38,.38,.6),...Zt(-.38,.38,.6,16752587)],shopa:[v(.66,.34,.5,16765286,0,.17,-.06),Gt(v(.7,.05,.54,15167313,0,.365,-.06),.7),v(.66,.03,.2,15883348,0,.3,.27,.35),Vt(v(.3,.16,.02,16775920,0,.47,.19)),de(.2,.15,-.18,.14,.195),de(.2,.15,.18,.14,.195),v(.1,.18,.02,9067066,0,.09,.195),v(.84,.02,.84,Ye,0,.01,0),v(.1,.1,.1,16752451,.3,.07,.33),v(.1,.1,.1,10216804,-.3,.07,.33)],shopb:[v(.62,.4,.48,16763350,0,.2,-.08),Gt(v(.66,.04,.52,16448250,0,.42,-.08),.7),...Kt(5,n=>v(.13,.025,.22,n%2?16448250:16743074,-.26+n*.13,.31,.26,.4)),Vt(st(.1,.1,.03,12,16774084,0,.56,.1,Je/2)),v(.02,.12,.02,di,0,.46,.1),de(.4,.16,0,.15,.165),v(.84,.02,.84,Ye,0,.01,0),...Zt(.34,.34,.5,16743074),st(.05,.05,.1,8,9067066,-.3,.06,.32),nn(Wt(.08,5814362,-.3,.16,.32))],shopc:[v(.7,.32,.5,16448759,0,.16,-.06),Gt(v(.74,.06,.54,2792847,0,.35,-.06),.7),Vt(v(.7,.08,.02,16774084,0,.34,.215)),de(.56,.2,0,.13,.195),v(.02,.22,.02,di,0,.13,.2),v(.84,.02,.84,Ye,0,.01,0),v(.16,.18,.12,15087942,.3,.1,.32),v(.1,.12,.1,5086688,-.32,.07,.32),v(.2,.1,.14,13225168,.2,.43,-.14)],market:[v(.9,.02,.9,Ye,0,.01,0),Gt(Vc(.3,.84,14243903,0,.26,-.08),.7),v(.84,.26,.04,ff,0,.13,-.36),...[-.36,-.12,.12,.36].map(n=>v(.03,.26,.03,7031346,n,.13,.2)),...Kt(4,n=>[v(.16,.1,.14,[16752451,10216804,16765503,15087942][n],-.3+n*.2,.07,.06),v(.18,.02,.2,[5086688,16448250,16743074,5086688][n],-.3+n*.2,.2,.08,.25)]),...Kt(3,n=>v(.14,.08,.12,[9425003,16743074,15919438][n],-.24+n*.24,.05,.36)),...Se(.3,.3,5086688),...Se(-.34,.3,16752451)],officea:[v(.6,.8,.54,7317718,0,.4,0),...Kt(5,n=>[Vt(v(.56,.08,.012,12577271,0,.14+n*.15,.275)),Vt(v(.012,.08,.5,12577271,.305,.14+n*.15,0)),v(.62,.02,.56,15331058,0,.21+n*.15,0)]),v(.64,.04,.58,15331058,0,.82,0),v(.2,.08,.2,13225168,.1,.88,-.1),v(.3,.16,.06,15331058,0,.08,.3),v(.9,.02,.9,Ye,0,.01,0),...Xt(-.36,.36,.6),...Xt(.36,.36,.6)],officeb:[v(.56,.8,.5,15129803,0,.4,0),...Kt(5,n=>v(.03,.76,.03,16447210,-.24+n*.12,.42,.26)),...Kt(5,n=>Ke(4,1,t=>de(.08,.1,-.18+t*.12,.14+n*.15,.255))),...Kt(5,n=>Th(.4,.08,.285,.14+n*.15,0)),v(.6,.05,.54,11883067,0,.825,0),st(.012,.012,.2,4,Ce,-.16,.95,-.12),v(.28,.14,.1,16447210,0,.07,.28),v(.9,.02,.9,Ye,0,.01,0),...Zt(-.36,.36,.6),v(.2,.06,.08,11565642,.32,.05,.36)],factorya:[v(.78,.34,.56,10134445,0,.17,0),...[-.26,0,.26].map(n=>v(.26,.12,.56,8095121,n,.4,0,0,0,.3)),st(.055,.07,.6,7,11883067,.26,.62,-.16),st(.045,.06,.46,7,11883067,.08,.56,-.18),v(.16,.2,.02,di,-.2,.1,.285),de(.3,.08,.15,.2,.285),v(.88,.02,.88,9276032,0,.01,0),st(.07,.07,.12,8,6054507,.34,.07,.34),st(.07,.07,.12,8,14262335,.2,.07,.36)],factoryb:[v(.7,.3,.5,11971480,-.05,.15,-.08),Vn(.52,.16,.72,8089440,-.05,.3,-.08,Je/2),st(.06,.075,.8,8,10134445,.3,.4,.22),st(.062,.062,.06,8,14243903,.3,.74,.22),st(.1,.1,.22,10,13225168,-.28,.11,.3),st(.1,.1,.22,10,13225168,-.06,.11,.3),de(.4,.07,-.05,.2,.175),v(.18,.2,.02,di,-.05,.1,.176),v(.9,.02,.9,9276032,0,.01,0),v(.2,.1,.12,6054507,.1,.07,.36)],eco:[v(.74,.34,.54,16185586,0,.17,0),Gt(v(.78,.04,.58,7192411,0,.36,0)),v(.34,.02,.24,2574490,-.16,.44,0,-.45),v(.34,.02,.24,2574490,.2,.44,0,-.45),de(.5,.14,0,.18,.275),...Xt(.34,.34,.7),je(.88,10212479),nn(v(.02,.3,.5,5814362,-.38,.17,0))],farm:[v(.94,.02,.94,10254927,0,.01,0),...Kt(5,n=>nn(v(.5,.05,.08,n%2?7192411:10212479,-.18,.045,-.36+n*.14))),...Kt(4,n=>Wt(.035,[16742973,15087942,16765503,16742973][n],-.36+n*.12,.08,.38)),v(.26,.22,.24,13125423,.28,.13,-.24),Gt(Vn(.3,.12,.28,16117728,.28,.24,-.24),.7),v(.08,.12,.02,16117728,.28,.08,-.115),Vt(Vc(.11,.34,14218751,.28,.03,.16,Je/2)),st(.012,.012,.3,4,8018490,-.4,.15,.1),v(.14,.03,.02,14272410,-.4,.22,.1),Wt(.04,16769213,-.4,.32,.1),Wt(.07,14262335,-.4,.36,.1,.3)],hotel:[v(.66,1.3,.44,16507844,0,.65,-.08),...Kt(7,n=>Ke(4,1,t=>de(.1,.1,-.225+t*.15,.28+n*.15,.145))),v(.7,.06,.48,11883067,0,1.33,-.08),Vt(v(.4,.12,.03,16765503,0,1.44,-.08)),v(.5,.03,.26,11883067,0,.2,.22),...[-.22,.22].map(n=>st(.02,.02,.2,6,16117728,n,.1,.32)),Vt(v(.3,.14,.012,16774084,0,.08,.146)),v(.92,.02,.92,Ye,0,.01,0),...Xt(-.38,.34,.7),...Xt(.38,.34,.7),v(.12,.05,.22,16765503,0,.045,.4)],lab:[v(.7,.32,.5,15922679,0,.16,-.06),v(.74,.03,.54,6127518,0,.335,-.06),Wt(.2,15331058,-.16,.34,-.08,.9),v(.03,.14,.1,di,-.16,.46,.02),de(.5,.12,0,.18,.195),st(.012,.012,.24,4,Ce,.22,.46,-.1),ki(.1,.06,10,13225168,.22,.6,-.1,Je*.8),v(.16,.2,.02,6127518,0,.1,.196),je(.9,12575668),...Kt(3,n=>v(.08,.1,.08,2047887,.34,.07,-.3+n*.16,0,.5)),...Zt(-.36,.36,.6)],coal:[v(.5,.4,.5,6054507,-.16,.2,.12),st(.13,.2,.7,10,13225168,.2,.35,-.14),st(.05,.06,1,7,8422796,-.28,.5,-.24),st(.052,.052,.08,7,14243903,-.28,.9,-.24),Wt(.17,3093048,.26,.08,.28,.6),Wt(.12,3093048,.08,.06,.32,.6),v(.9,.02,.9,7302246,0,.01,0),de(.2,.06,-.16,.3,.375)],gas:[v(.44,.3,.4,11187389,-.18,.15,-.1),Wt(.2,15922679,.22,.22,.16),...Kt(4,n=>st(.012,.012,.2,4,Ce,.22+[.14,-.14,0,0][n],.1,.16+[0,0,.14,-.14][n])),st(.035,.04,.7,7,14278114,-.3,.35,-.2),st(.035,.04,.6,7,14278114,-.14,.3,-.2),hi(.025,.4,6,14262335,.02,.08,.16),de(.2,.06,-.18,.2,.105),v(.9,.02,.9,9276032,0,.01,0),v(.86,.08,.02,Ce,0,.05,-.43)],solar:[...Ke(2,2,(n,t)=>{let e=-.2+n*.4,i=-.2+t*.4;return[v(.34,.02,.3,2047887,e,.2,i,-.5),v(.36,.012,.32,13620960,e,.19,i,-.5),st(.015,.015,.2,4,Ce,e,.1,i)]}),je(.88,11000972)],solarf:[Gt(v(1.9,.02,1.9,11000972,0,.01,0)),...Ke(4,4,(n,t)=>{let e=-.66+n*.44,i=-.66+t*.44;return[v(.38,.02,.3,2047887,e,.2,i,-.5),v(.4,.012,.32,13620960,e,.19,i,-.5),st(.015,.015,.2,4,Ce,e,.1,i)]}),v(.16,.16,.16,15922679,.82,.09,.82),v(1.9,.06,.02,Ce,0,.04,-.94)],wind:[st(.03,.055,1.3,7,16119543,0,.65,0),v(.1,.09,.2,16119543,0,1.32,0),je(.5,11000972)],blade:[0,1,2].map(n=>v(.07,.52,.015,16777215,Math.sin(-n*2.094)*.27,Math.cos(n*2.094)*.27,0,0,0,n*2.094)).concat([Wt(.05,15264492,0,0,0)]),hydro:[v(.9,.3,.14,13225168,0,.15,-.3),v(.9,.04,.2,11187389,0,.31,-.3),...Kt(3,n=>Vt(v(.14,.16,.02,7327989,-.28+n*.28,.12,-.225))),v(.3,.24,.26,15922679,.26,.12,.14),Gt(Vn(.34,.1,.3,3112912,.26,.24,.14),.7),hi(.16,.06,10,9067066,-.2,.16,.1,Je/2),...Kt(6,n=>v(.02,.36,.05,7031346,-.2,.16,.1,n*Je/6)),v(.5,.012,.5,4174570,-.2,.02,.16),je(.94,12575668)],bio:[Wt(.24,6271567,-.2,.1,-.12,.8),st(.24,.24,.1,14,14278114,-.2,.05,-.12),Wt(.18,9425003,.22,.08,.2,.8),st(.18,.18,.08,14,14278114,.22,.04,.2),hi(.025,.5,6,14262335,0,.1,.04,.7),v(.22,.2,.2,15922679,.26,.11,-.26),de(.1,.08,.26,.13,-.155),st(.02,.02,.4,6,Ce,-.34,.2,.3),Vt(Wt(.03,16757066,-.34,.42,.3)),je(.92,12575668)],dump:[Wt(.36,8022607,0,.04,0,.5),v(.1,.08,.1,15167313,.1,.2,.05,.3,.4),v(.09,.07,.09,5086688,-.12,.17,.1,.2,1),v(.1,.06,.08,15919438,.02,.2,-.14,.5,.2),v(.08,.08,.08,16448250,-.18,.13,-.12,.1,.7),v(.9,.02,.9,9405029,0,.01,0),...[-.42,.42].map(n=>v(.02,.14,.86,7035717,n,.07,0)),v(.86,.14,.02,7035717,0,.07,-.42)],recycle:[v(.6,.36,.42,16448759,0,.18,-.14),Gt(v(.64,.05,.46,2792847,0,.38,-.14),.7),de(.2,.2,0,.2,.075),...[[-.26,5086688],[0,15911244],[.26,5025616]].flatMap(([n,t])=>[v(.16,.18,.16,t,n,.09,.28),v(.17,.02,.17,3356477,n,.19,.28)]),je(.88,12575668)],burn:[v(.6,.5,.5,12173512,-.08,.25,0),v(.3,.3,.3,10134445,.26,.15,.14),st(.06,.08,1.3,8,15331058,.28,.65,-.22),...Kt(3,n=>st(.063,.066,.08,8,14243903,.28,.8+n*.18,-.22)),Vt(v(.3,.06,.012,16757066,-.08,.3,.256)),v(.2,.22,.02,di,-.08,.11,.256),v(.92,.02,.92,9276032,0,.01,0),v(.22,.12,.14,15911244,-.3,.08,.36)],water:[st(.22,.22,.12,14,13225168,-.2,.06,-.16),st(.19,.19,.01,14,4174570,-.2,.125,-.16),st(.22,.22,.12,14,13225168,.24,.06,.2),st(.19,.19,.01,14,7327989,.24,.125,.2),v(.3,.26,.26,15922679,.24,.13,-.22),Gt(v(.34,.04,.3,3112912,.24,.28,-.22),.7),de(.14,.08,.24,.15,-.085),hi(.025,.44,6,Ce,0,.08,.02),je(.9,12575668),...Zt(-.34,.34,.7)],wetland:[Gt(v(.98,.02,.98,9420658,0,.01,0),.6),st(.3,.3,.012,12,6273497,-.12,.026,-.1),st(.2,.2,.012,10,6273497,.2,.026,.2),...[[-.38,.3],[-.3,.36],[.38,-.3],[.32,-.38],[.4,-.1],[-.1,.4],[-.42,-.36],[.1,-.4]].flatMap(([n,t],e)=>[nn(ki(.03,.26+e%3*.06,4,6989903,n,.15,t)),st(.018,.018,.08,5,7031346,n,.3+e%3*.05,t)]),Wt(.06,16448250,-.1,.06,-.06,.7),nn(Wt(.08,4891994,.2,.04,.2,.3)),nn(Wt(.06,16752587,-.2,.04,-.2,.3))],parka:[Gt(v(.96,.03,.96,8376427,0,.015,0)),...Xt(-.28,-.26,1.05),...Zt(.28,-.22,1.1),...Zt(-.3,.3,.8,15902659),st(.17,.17,.012,12,7259890,.2,.036,.22),v(.2,.04,.07,11565642,-.02,.06,.05),...[[.05,-.38,16765503],[.4,0,16743074],[-.42,0,16777215]].map(([n,t,e])=>Wt(.03,e,n,.05,t))],parkb:[Gt(v(.96,.03,.96,8376427,0,.015,0)),v(.96,.012,.2,15127464,0,.034,0),v(.2,.012,.96,15127464,0,.034,0),st(.16,.18,.06,12,14278114,0,.06,0),st(.13,.13,.012,12,7259890,0,.092,0),st(.02,.03,.14,6,14278114,0,.15,0),...Zt(-.32,-.32,1),...Zt(.32,-.32,1,16752587),...Xt(-.32,.32,.9),...Xt(.32,.32,.9,4891994),v(.16,.04,.06,11565642,.26,.06,.14)],play:[Gt(v(.96,.03,.96,9425003,0,.015,0)),v(.34,.03,.34,15258522,-.24,.04,.24),v(.04,.26,.04,15087942,.1,.13,-.2),v(.04,.26,.04,15087942,.3,.13,-.2),v(.26,.03,.1,15087942,.2,.27,-.2),v(.36,.02,.1,16765503,.2,.14,0,.65),...[-.36,-.1].flatMap(n=>[v(.02,.3,.02,5086688,n,.15,-.3),v(.02,.3,.02,5086688,n,.15,-.14)]),v(.3,.02,.2,5086688,-.23,.31,-.22),v(.08,.015,.06,16765503,-.23,.1,-.22),...Xt(.34,.34,.8),...Se(-.24,.24,16743074),...Se(.02,.26,5099745)],bigpark:[Gt(v(1.96,.03,1.96,8376427,0,.015,0)),st(.5,.5,.012,16,6273497,-.3,.036,.2),st(.3,.3,.012,12,6273497,.1,.036,.5),v(.5,.03,.1,11565642,-.3,.08,.2,0,.5),v(1.96,.012,.16,15127464,0,.034,-.5),v(.16,.012,1.4,15127464,.6,.034,.2),st(.02,.02,.22,6,16117728,.6,.14,-.5),...Kt(6,n=>st(.015,.015,.2,5,16117728,.6+Math.cos(n)*.16,.13,-.5+Math.sin(n)*.16)),Gt(ki(.24,.14,8,14243903,.6,.3,-.5),.7),...[[-.8,-.8],[-.5,-.82],[-.2,-.78],[.2,-.82],[.85,-.8],[-.84,-.2],[-.82,.6],[-.6,.82],[.3,.84],[.84,.8],[.86,.3],[.84,-.2],[.3,-.1],[0,-.2]].flatMap(([n,t],e)=>e%3?Xt(n,t,.9+e%4*.12,e%2?4168523:3115589):Zt(n,t,1.2,e%2?5814362:16752587)),...Se(.5,-.5,16752451),...Se(.2,-.52,5086688),Wt(.04,16448250,-.4,.06,.26,.7),Wt(.04,16448250,-.2,.06,.14,.7)],garden:[Gt(v(1.96,.03,1.96,8376427,0,.015,0)),Vt(v(1.1,.34,.46,Rh,0,.2,-.3)),Vt(Vc(.23,1.1,13496571,0,.37,-.3)),Vt(Wt(.36,14218751,0,.5,-.3,1)),Vt(Wt(.2,14218751,-.5,.44,-.3,.9)),Vt(Wt(.2,14218751,.5,.44,-.3,.9)),...Kt(7,n=>v(.015,.36,.48,16250871,-.54+n*.18,.2,-.3)),v(1.14,.03,.5,16250871,0,.04,-.3),st(.012,.012,.2,4,16250871,0,.94,-.3),v(.2,.012,.9,15127464,0,.034,.4),v(1.5,.012,.14,15127464,0,.034,.4),...Ke(2,2,(n,t)=>[nn(v(.5,.05,.3,4891994,-.4+n*.8,.05,.18+t*.46)),...Kt(4,e=>Wt(.035,[16743074,16765503,16777215,16752451][(e+n+t)%4],-.58+n*.8+e*.12,.1,.18+t*.46))]),st(.12,.12,.05,10,14278114,0,.05,.4),st(.09,.09,.012,10,7259890,0,.08,.4),...Xt(-.84,-.8,1.1),...Xt(.84,-.8,1.1),...Xt(-.86,.84,1),...Xt(.86,.84,1),...Zt(-.86,0,1),...Zt(.86,0,1)],foresta:[...Xt(-.24,-.2,1.25,3115589),...Xt(.22,-.05,1.05,3642956),...Xt(-.08,.26,1.4,2850111),...Xt(.3,.32,.8,4891994)],forestb:[...Zt(-.22,-.24,1.6,4168523),...Xt(.24,-.2,1.2,2850111),...Zt(.2,.26,1.3,4891994),...Xt(-.26,.22,1,3642956),...Zt(0,0,.7,5814362)],hill:[Gt(Wt(1,8372067,0,0,0,.34),.9)],school:[v(.84,.42,.3,16509384,0,.21,-.24),Gt(v(.88,.05,.34,11883067,0,.445,-.24),.7),v(.24,.3,.3,16509384,-.3,.15,.06),Gt(v(.28,.05,.34,11883067,-.3,.325,.06),.7),...Ke(4,2,(n,t)=>de(.1,.09,-.28+n*.18,.13+t*.18,-.085)),Vt(st(.05,.05,.01,10,16777215,.34,.37,-.085,Je/2)),st(.01,.01,.5,4,Ce,.36,.25,.34),v(.12,.07,.01,3112912,.3,.46,.34),Gt(v(.9,.02,.9,14272410,0,.01,0),.8),v(.34,.012,.2,8376427,.18,.025,.18),...Zt(-.38,.38,.6),...Se(.1,.2,16765503),...Se(.24,.14,16743074)],clinic:[v(.6,.42,.46,16448763,0,.21,-.1),Gt(v(.64,.04,.5,10475202,0,.44,-.1),.7),v(.07,.2,.02,2071915,0,.3,.135),v(.2,.07,.02,2071915,0,.3,.135),de(.12,.12,-.2,.16,.135),de(.12,.12,.2,.16,.135),v(.12,.18,.02,9418697,0,.09,.135),v(.3,.02,.16,2071915,0,.22,.2),je(.88,12575668),...Zt(.34,.34,.7),v(.14,.07,.24,16777215,-.3,.06,.3),v(.14,.02,.24,14239787,-.3,.1,.3)],fire:[v(.64,.36,.46,14239787,-.06,.18,-.1),v(.68,.04,.5,16117728,-.06,.38,-.1),...[-.22,.08].map(n=>v(.22,.24,.02,16117728,n,.12,.135)),v(.16,.8,.16,14239787,.32,.4,-.26),v(.2,.04,.2,16117728,.32,.82,-.26),Vt(v(.1,.1,.17,16774084,.32,.7,-.26)),v(.14,.11,.3,15087942,-.22,.09,.3),v(.14,.06,.1,16448250,-.22,.16,.22),v(.03,.02,.28,13225168,-.22,.18,.32),v(.9,.02,.9,Ye,0,.01,0),st(.03,.03,.1,6,15087942,.3,.06,.3)],library:[v(.7,.36,.46,15853264,0,.2,-.1),v(.8,.04,.58,14275264,0,.02,-.06),...Kt(5,n=>st(.025,.025,.32,8,16447210,-.28+n*.14,.2,.17)),Gt(Vn(.62,.14,.78,5214058,0,.38,-.08,Je/2),.7),v(.76,.04,.1,16447210,0,.37,.17),...Kt(4,n=>de(.08,.18,-.21+n*.14,.2,.135)),v(.3,.02,.1,14275264,0,.05,.3),v(.4,.02,.1,14275264,0,.03,.38),je(.92,12575668),...Xt(-.38,.36,.7),...Se(.3,.36,5086688)],museum:[v(.84,.06,.7,14275264,0,.03,-.04),v(.7,.34,.5,16052194,0,.23,-.1),...Kt(6,n=>st(.028,.028,.34,8,16447210,-.3+n*.12,.23,.2)),Vn(.44,.16,.8,16052194,0,.42,0,Je/2),v(.8,.04,.66,15129803,0,.41,-.04),Wt(.16,9418661,0,.46,-.16,.8),...Kt(3,n=>v(.5-n*.1,.02,.08,14275264,0,.01+n*.02,.38-n*.06)),Vt(v(.12,.2,.012,16774084,0,.18,.152)),...Kt(2,n=>v(.06,.3,.012,[14239787,3112912][n],-.22+n*.44,.24,.153)),je(.94,12575668),...Zt(-.4,.4,.6),...Zt(.4,.4,.6)],hall:[v(1.9,.02,1.9,Ye,0,.01,0),v(1.3,.5,.6,15853264,0,.27,-.4),v(.5,.64,.66,16183005,0,.34,-.4),...Kt(4,n=>st(.03,.03,.5,8,16447210,-.18+n*.12,.3,-.04)),Vn(.52,.14,.74,16183005,0,.66,-.4),st(.2,.22,.16,12,16183005,0,.82,-.4),Wt(.2,5214058,0,.9,-.4,.9),st(.01,.01,.3,4,Ce,0,1.2,-.4),v(.12,.07,.01,14239787,.06,1.3,-.4),...Ke(4,2,(n,t)=>[de(.1,.12,-.56+(n>1?n+3.1:n)*.16,.18+t*.2,-.095)]),Gt(v(1.34,.04,.64,11883067,0,.54,-.4),.7),v(.6,.02,.2,14275264,0,.03,.04),st(.24,.24,.05,14,14278114,0,.045,.5),st(.2,.2,.012,14,7259890,0,.076,.5),st(.02,.03,.2,6,14278114,0,.16,.5),...[[-.7,.2],[.7,.2],[-.7,.75],[.7,.75],[-.4,.82],[.4,.82]].flatMap(([n,t])=>Xt(n,t,.9)),...Kt(4,n=>[st(.012,.012,.34,4,Ce,-.84+n*.56,.17,-.02),v(.1,.06,.01,[3112912,2071915,16765503,14239787][n],-.79+n*.56,.3,-.02)]),...Se(.2,.3,16752451),...Se(-.26,.5,5086688),...Se(.4,.6,16743074)],hospital:[v(1.9,.02,1.9,Ye,0,.01,0),v(1.4,.9,.5,16251643,0,.46,-.4),v(.5,1.2,.56,15660278,0,.6,-.4),v(.4,.5,.8,16251643,-.5,.26,.2),v(.4,.5,.8,16251643,.5,.26,.2),...Kt(5,n=>Ke(8,1,t=>de(.1,.09,-.6+t*.17,.16+n*.16,-.145))),...Kt(2,n=>Ke(2,1,t=>[de(.1,.1,-.5+t*1,.2+n*.2,.605)])),v(.08,.26,.02,14239787,0,1,-.115),v(.26,.08,.02,14239787,0,1,-.115),st(.2,.2,.02,14,6127518,0,1.22,-.4),v(.04,.012,.22,16448250,-.06,1.235,-.4),v(.04,.012,.22,16448250,.06,1.235,-.4),v(.12,.012,.04,16448250,0,1.235,-.4),v(.5,.03,.3,10475202,0,.3,.04),Vt(v(.3,.2,.012,16774084,0,.13,-.118)),v(.18,.12,.34,16777215,0,.09,.6),v(.18,.03,.34,14239787,0,.13,.6),Vt(v(.06,.04,.06,7327989,0,.17,.5)),...[[-.84,-.8],[.84,-.8],[-.84,.84],[.84,.84],[0,.86]].flatMap(([n,t])=>Xt(n,t,.9)),Gt(v(.4,.012,.5,8376427,0,.025,.3),1)],univ:[Gt(v(1.94,.03,1.94,8833386,0,.015,0)),v(1.2,.5,.4,Ch,0,.27,-.6),Gt(Vn(.5,.2,1.24,6127518,0,.52,-.6,Je/2),.7),v(.26,1.1,.26,Ch,0,.56,-.42),Gt(Ao(.24,.3,6127518,0,1.11,-.42),.7),Vt(st(.07,.07,.012,10,16777215,0,.9,-.285,Je/2)),v(.4,.44,1,14191210,-.7,.24,.2),Gt(Vn(.5,.18,1.04,6127518,-.7,.46,.2),.7),v(.4,.44,1,14191210,.7,.24,.2),Gt(Vn(.5,.18,1.04,6127518,.7,.46,.2),.7),...Ke(7,2,(n,t)=>de(.09,.11,-.5+n*.167,.16+t*.2,-.395)),...Ke(5,2,(n,t)=>[Th(.1,.11,-.495,.15+t*.18,-.2+n*.2),Th(.1,.11,.495,.15+t*.18,-.2+n*.2)]),v(.2,.012,1,15127464,0,.034,.3),v(1,.012,.16,15127464,0,.034,.3),st(.14,.14,.04,12,14278114,0,.05,.3),st(.012,.012,.2,4,9071178,0,.16,.3),Wt(.05,9071178,0,.28,.3),...[[-.3,0],[.3,0],[-.3,.64],[.3,.64],[0,.84]].flatMap(([n,t],e)=>e%2?Zt(n,t,1):Xt(n,t,1)),...Se(.14,.46,16765503),...Se(-.2,.2,5099745),...Se(.26,.26,16743074)],stadium:[v(1.94,.02,1.94,Ye,0,.01,0),Gi(.62,.24,14278114,0,.2,0,1.3),Gi(.56,.16,5086688,0,.3,0,1),Gi(.5,.1,15087942,0,.22,0,1),st(.46,.46,.06,20,6271567,0,.05,0),v(.5,.012,.3,7192924,0,.085,0),v(.5,.013,.012,16448250,0,.086,0),Gi(.08,.008,16448250,0,.086,0,.2),...[[-.82,-.82],[.82,-.82],[-.82,.82],[.82,.82]].flatMap(([n,t])=>[st(.02,.03,.9,6,Ce,n,.45,t),Vt(v(.16,.1,.04,16774084,n*.96,.92,t*.96,0,Math.atan2(n,t)))]),Gi(.64,.03,16250871,0,.52,0,1),...Kt(8,n=>st(.012,.012,.34,4,16250871,Math.cos(n*.785)*.86,.36,Math.sin(n*.785)*.86)),...Kt(6,n=>Se(-.3+n*.12,.9,[16752451,5086688,16743074,16765503,5099745,10216804][n]))],opera:[v(1.96,.02,1.96,9080702,0,.01,0),st(.86,.9,.012,20,5220553,.1,.03,.1),Wt(.5,8223344,-.7,.1,-.6,.9),Wt(.4,9276032,-.4,.1,-.84,1.1),Wt(.36,7302246,-.86,.1,-.2,1.2),...Xt(-.6,-.6,1.2).map(n=>(ui([n],.4),n)),...Xt(-.86,-.3,1).map(n=>(ui([n],.38),n)),Vt(st(.46,.46,.4,18,13496571,.16,.3,.1)),...Kt(12,n=>st(.014,.014,.44,4,16250871,.16+Math.cos(n*.5236)*.47,.3,.1+Math.sin(n*.5236)*.47)),Gi(.47,.02,16250871,.16,.1,.1),Gi(.47,.02,16250871,.16,.3,.1),Gi(.47,.02,16250871,.16,.5,.1),Vt(ki(.5,.22,18,15136765,.16,.62,.1)),...Kt(12,n=>Hi(new Bi(.01,.01,.54,4),16250871,.16+Math.cos(n*.5236)*.24,.62,.1+Math.sin(n*.5236)*.24,0,-n*.5236,1.13)),st(.012,.012,.2,4,16250871,.16,.82,.1),v(.74,.02,.12,16250871,-.5,.1,.56,0,-.5),...Kt(5,n=>st(.01,.01,.1,4,16250871,-.2-n*.15,.06,.4+n*.082)),...Se(-.5,.58,16752451),...Se(-.34,.5,5086688),...Zt(.8,-.8,1),...Zt(.84,.84,1,16752587),...Xt(-.84,.84,1)],ecot:[v(1.9,.02,1.9,Ye,0,.01,0),...Kt(6,n=>{let t=1-n*.13,e=.3+n*.5;return[v(t,.5,t,n%2?15660278:16251643,0,e,0),...Ke(Math.max(2,5-n),2,(i,s)=>{let r=Math.max(2,5-n),a=(i-(r-1)/2)*(t*.8/r)*1.1;return[de(t*.6/r,.12,a,e-.12+s*.22,t/2+.004),Vt(v(.012,.12,t*.6/r,9425136,t/2+.004,e-.12+s*.22,a))]}),nn(v(t+.12,.05,.1,4891994,0,e-.22,t/2+.03)),nn(v(.1,.05,t+.12,5814362,t/2+.03,e-.22,0)),nn(Wt(.09,4168523,-t/2,e-.14,t/2+.04)),nn(Wt(.09,3115589,t/2+.04,e-.14,-t/2+.1)),nn(Wt(.08,5814362,t/4,e-.15,t/2+.05))]}),Gt(v(.4,.04,.4,6271567,0,3.07,0)),...ui(Xt(-.1,.08,.7),3.08),st(.02,.04,.7,6,16250871,.08,3.42,-.08),Vt(Wt(.04,16735581,.08,3.8,-.08)),...[[-.8,-.8],[.8,-.8],[-.8,.8],[.8,.8]].flatMap(([n,t])=>Xt(n,t,1.1)),st(.2,.2,.04,12,14278114,0,.04,.78),st(.16,.16,.012,12,7259890,0,.066,.78),...Se(.3,.8,16752451),...Se(-.34,.74,5099745)],passive:[je(.92,10212479),...[[-.24,-.2,16052714],[.22,-.22,15331058],[0,.22,16248800]].flatMap(([n,t,e])=>[v(.34,.22,.3,e,n,.13,t),Gt(v(.38,.03,.34,6271567,n,.255,t)),v(.2,.015,.16,2047887,n+.04,.29,t-.04,-.35),de(.2,.1,n,.13,t+.152),v(.02,.22,.3,11565642,n-.18,.13,t)]),...Zt(.36,.3,.7),...Xt(-.36,.32,.7),v(.3,.012,.08,15127464,0,.025,0)],slaba:[v(.94,.02,.94,Ye,0,.01,0),...In(.86,.3,1.1,14867661,11126488,0,-.2),v(.14,1.2,.16,13617336,0,.6,-.02),st(.05,.05,.08,8,5086688,-.26,1.15,-.2),st(.05,.05,.08,8,5086688,.26,1.15,-.2),...Kt(4,n=>v(.1,.05,.2,[16448250,15087942,5086688,13225168][n],-.3+n*.2,.045,.3)),...Xt(-.4,.1,.6),...Xt(.4,.1,.6)],slabb:[v(.94,.02,.94,Ye,0,.01,0),...In(.3,.84,1,15255976,11126488,-.24,0),...In(.3,.6,1.2,15259840,11126488,.22,-.12),st(.05,.05,.08,8,5086688,-.24,1.05,.2),st(.05,.05,.08,8,5086688,.22,1.25,-.2),...Zt(.24,.34,.8),Gt(v(.3,.012,.22,8376427,.22,.025,.32))],apta:[je(.94,12573864),...In(.32,.78,1.75,16052714,9419222,-.24,-.02),...In(.32,.78,1.5,16052714,9419222,.24,.02),v(.34,.05,.8,7180206,-.24,1.78,-.02),v(.34,.05,.8,7180206,.24,1.53,.02),v(.1,.1,.14,15331058,-.24,1.85,-.2),...Xt(0,-.3,.7),...Zt(0,.1,.8),v(.12,.012,.9,15127464,0,.025,0),Wt(.03,16743074,0,.05,.36)],aptb:[je(.94,12573864),...In(.82,.28,1.6,16248800,10470621,0,-.3),...In(.28,.5,1.85,16248800,10470621,-.28,.12),v(.86,.05,.3,11883067,0,1.63,-.3),v(.3,.05,.52,11883067,-.28,1.88,.12),...Xt(.2,.2,.8),...Zt(.36,.36,.7),v(.2,.03,.2,15258522,.16,.03,-.02),v(.04,.1,.04,15087942,.1,.07,-.02)],towera:[v(.94,.02,.94,Ye,0,.01,0),v(.74,.2,.74,14275264,0,.11,0),Vt(v(.76,.08,.76,16774084,0,.1,0),.7),...In(.56,.56,2.6,15922679,8368854,0,0,.2),v(.4,.16,.4,15331058,0,2.9,0),st(.012,.012,.4,4,Ce,.1,3.2,-.1),Vt(Wt(.03,16735581,.1,3.42,-.1)),...Xt(-.4,.4,.6),...Xt(.4,.4,.6)],towerb:[v(.94,.02,.94,Ye,0,.01,0),st(.4,.42,.18,14,14275264,0,.1,0),Vt(st(.29,.29,2.5,14,8829146,0,1.43,0),.55),...Kt(15,n=>st(.315,.315,.025,14,16250871,0,.19+n*2.5/14,0)),st(.2,.3,.14,14,16250871,0,2.76,0),Gt(st(.2,.2,.02,14,6271567,0,2.84,0)),...Zt(-.4,.4,.7),...Zt(.4,-.4,.7),...Zt(.4,.4,.7,16752587)],mixed:[v(.96,.02,.96,Ye,0,.01,0),v(.9,.34,.9,14208440,0,.19,0),Vt(v(.92,.12,.92,16774084,0,.12,0),.8),Gt(v(.92,.03,.92,6271567,0,.37,0)),...In(.36,.36,2.9,15659764,7316428,-.22,-.22,.38),...In(.36,.36,2.3,15659764,7316428,.22,.22,.38),Vt(v(.3,.1,.12,12577271,0,1.7,0,0,-Je/4),.6),v(.2,.12,.2,15331058,-.22,3.34,-.22),...ui(Zt(.26,-.26,.7),.38),...ui(Zt(-.26,.28,.7),.38)],sky:[v(1.94,.02,1.94,Ye,0,.01,0),v(1.5,.4,1.5,13620956,0,.22,0),Vt(v(1.52,.14,1.52,16774084,0,.14,0),.8),Gt(v(1.52,.03,1.52,6271567,0,.43,0)),...In(.8,.8,4,15659764,6264772,-.12,-.12,.44,22),...In(.58,.58,1.1,15659764,6264772,-.12,-.12,4.44,6),Ao(.34,.7,14673642,-.12,5.54,-.12),st(.012,.012,.7,4,Ce,-.12,6.5,-.12),Vt(Wt(.04,16735581,-.12,6.86,-.12)),...In(.5,.5,2.4,15922679,7316428,.48,.46,.44,14),Gt(v(.52,.03,.52,6271567,.48,2.86,.46)),...ui(Xt(.48,.46,.7),2.87),...ui(Zt(.5,-.5,.9),.44),...ui(Zt(-.5,.56,.9),.44),...[[-.86,-.86],[.86,-.86],[-.86,.86],[.86,.86]].flatMap(([n,t])=>Xt(n,t,.9))],otowera:[v(.94,.02,.94,Ye,0,.01,0),...In(.62,.62,3,10135476,4157342,0,0,.02,18),...In(.46,.46,.5,10135476,4157342,0,0,3.02,3),Ao(.3,.4,8359065,0,3.52,0),st(.01,.01,.5,4,Ce,0,4.1,0),Vt(v(.3,.16,.012,16774084,0,.1,.316)),...Xt(-.4,.4,.6),...Xt(.4,.4,.6)],otowerb:[v(.94,.02,.94,Ye,0,.01,0),...In(.64,.3,3.5,14278114,3107471,0,-.16,.02,20),...In(.64,.28,2.8,13225168,4163240,0,.15,.02,16),v(.66,.2,.3,14278114,0,3.6,-.16,.5),Vt(v(.4,.14,.012,16774084,0,.09,.296)),...Zt(-.4,.42,.6),...Zt(.4,.42,.6)],mall:[v(1.96,.02,1.96,6054507,0,.01,0),v(1.6,.5,1.1,15853264,0,.27,-.36),Vt(Vc(.3,1,13496571,0,.5,-.36),.7),v(1.64,.05,1.14,14243903,0,.53,-.36),Vt(v(.6,.3,.02,16774084,0,.18,.2),.9),v(.7,.04,.2,14243903,0,.36,.28),...Kt(4,n=>Vt(v(.22,.16,.012,[16743074,7331983,16765503,7327989][n],-.62+n*.41+(n>1?.01:0)*0,.3,.196),.9)),v(.3,.22,.08,15087942,.6,.78,-.36),...Ke(6,2,(n,t)=>v(.12,.06,.22,[16448250,15087942,5086688,16765503,13225168,10216804][(n+t*2)%6],-.7+n*.28,.05,.5+t*.3)),...Kt(5,n=>v(.01,.012,.7,16448250,-.84+n*.42,.022,.65)),...[[-.88,-.2],[.88,-.2],[-.88,.9],[.88,.9]].flatMap(([n,t])=>Xt(n,t,.8)),...Se(.1,.36,16752451),...Se(-.16,.4,5099745),...Se(.3,.42,16743074)],h2:[v(1.94,.02,1.94,12568268,0,.01,0),...[[-.5,-.4],[.1,-.4]].flatMap(([n,t])=>[Wt(.3,16251643,n,.42,t),Gi(.3,.02,3112912,n,.42,t),...Kt(4,e=>st(.02,.02,.3,5,Ce,n+Math.cos(e*1.57+.78)*.22,.15,t+Math.sin(e*1.57+.78)*.22))]),v(.6,.4,.5,15660278,.56,.22,.44),Gt(v(.64,.04,.54,3112912,.56,.44,.44),.7),Vt(v(.4,.1,.012,7331983,.56,.26,.696),.9),hi(.03,1.2,6,10475202,-.2,.1,.1),hi(.03,.7,6,10475202,.2,.1,.3,Je/2),...Kt(3,n=>[st(.07,.07,.5,8,14673642,-.7+n*.2,.27,.6),Wt(.07,14673642,-.7+n*.2,.52,.6)]),v(1.9,.1,.02,Ce,0,.06,-.94),v(.02,.1,1.9,Ce,-.94,.06,0),...Xt(.84,-.8,.9),...Xt(.84,-.4,.8)],rcenter:[v(1.94,.02,1.94,13157044,0,.01,0),v(.8,.36,.7,16448759,-.46,.2,-.5),Gt(Vn(.84,.16,.74,2792847,-.46,.38,-.5),.7),v(.7,.3,.6,16448759,.5,.17,-.54),Gt(Vn(.74,.14,.64,2792847,.5,.32,-.54),.7),v(.9,.04,.14,di,0,.3,-.1,0,0,.25),...[-.36,.36].map(n=>st(.015,.015,.3,4,Ce,n,.15,-.1)),...Ke(4,2,(n,t)=>v(.18,.16,.18,[5086688,15911244,5025616,13225168][(n+t)%4],-.7+n*.22,.1+0,.4+t*.22)),...Kt(3,n=>v(.18,.16,.18,[15911244,5086688,5025616][n],-.6+n*.22,.26,.5)),v(.16,.14,.36,2792847,.5,.1,.3),v(.14,.1,.12,16448250,.5,.2,.42),v(.16,.14,.36,2792847,.76,.1,.5),v(.14,.1,.12,16448250,.76,.2,.62),...Xt(.86,-.06,.8),...Xt(-.88,.1,.8),...Se(.2,.5,16752451)],obs:[v(.94,.02,.94,Ye,0,.01,0),st(.2,.26,.12,12,14275264,0,.08,0),st(.05,.09,3.2,8,15922679,0,1.7,0),st(.3,.16,.14,14,15331058,0,3.3,0),Vt(st(.3,.3,.12,14,9425136,0,3.43,0),.9),st(.24,.3,.08,14,15331058,0,3.53,0),st(.02,.04,.7,6,15922679,0,3.9,0),Vt(Wt(.035,16735581,0,4.27,0)),...Zt(-.36,.36,.7),...Zt(.36,-.36,.7),...Se(.3,.3,5086688),...Se(-.3,-.26,16752451)],bus:[v(.8,.06,.3,13225168,0,.03,0),Vt(hi(.14,.7,12,9425908,0,.2,0)),...[-.36,0,.36].map(n=>hi(.15,.03,12,4871520,n,.2,0)),v(.16,.1,.02,15087942,0,.4,0),st(.012,.012,.1,4,4871520,0,.34,0)],bike:[v(.9,.02,.9,Ye,0,.01,0),v(.7,.02,.3,2792847,0,.34,-.2,.15),...[-.3,.3].map(n=>st(.015,.015,.32,4,Ce,n,.17,-.3)),...Kt(4,n=>{let t=-.27+n*.18;return[hi(.06,.012,8,3356477,t,.08,-.26),hi(.06,.012,8,3356477,t,.08,-.08),v(.012,.012,.2,[2792847,16765503,2792847,15087942][n],t,.13,-.17),v(.012,.06,.012,Ce,t,.16,-.1)]}),v(.1,.3,.06,2792847,.36,.16,.2),Vt(v(.07,.08,.012,12577271,.36,.22,.232)),...Zt(-.34,.32,.7)],ev:[v(.9,.02,.9,6054507,0,.01,0),...Kt(3,n=>v(.01,.013,.5,16448250,-.3+n*.3,.021,0)),...[-.15,.15].flatMap(n=>[v(.07,.24,.05,15922679,n,.13,-.36),Vt(v(.05,.06,.012,7331983,n,.2,-.332))]),v(.7,.02,.34,2047887,0,.42,-.3,.2),...[-.32,.32].map(n=>st(.015,.015,.4,4,Ce,n,.2,-.4)),v(.13,.07,.26,7331983,-.15,.07,.02),v(.11,.05,.13,10467273,-.15,.125,0),v(.13,.07,.26,16448250,.15,.07,.06),v(.11,.05,.13,10467273,.15,.125,.04)],tram:[v(.94,.04,.3,13225168,0,.02,-.26),v(.9,.02,.26,2060112,0,.36,-.28),...[-.4,0,.4].map(n=>st(.014,.014,.34,4,Ce,n,.19,-.36)),Vt(v(.6,.16,.012,Rh,0,.2,-.39)),v(.94,.012,.04,Ce,0,.012,.08),v(.94,.012,.04,Ce,0,.012,.26),v(.94,.01,.34,7040886,0,.006,.17),v(.7,.16,.16,15911244,0,.14,.17),Vt(v(.6,.07,.165,12577271,0,.17,.17)),v(.7,.03,.16,2060112,0,.24,.17),v(.02,.1,.02,di,0,.3,.17),v(.5,.012,.012,di,0,.35,.17),...Se(-.2,-.22,16743074),...Se(.24,-.24,5086688)],metro:[v(.94,.02,.94,Ye,0,.01,0),Vt(v(.6,.3,.4,Rh,0,.17,-.14)),v(.66,.04,.46,3112912,0,.34,-.14),...Ke(2,2,(n,t)=>v(.02,.3,.02,16250871,-.3+n*.6,.17,-.34+t*.4)),...Kt(4,n=>v(.3,.02,.07,11187389,0,.01-n*0+.02*(3-n)/3,.12+n*.07)),st(.012,.012,.5,4,Ce,.36,.25,.3),Vt(st(.09,.09,.03,12,15087942,.36,.54,.3,Je/2)),v(.1,.03,.034,16448250,.36,.54,.3),v(.6,.012,.012,16765503,0,.26,.062),...Se(-.3,.3,16752451),...Se(-.16,.36,5099745),...Zt(-.38,-.38,.6),v(.2,.06,.08,11565642,.3,.05,-.38)],road:[v(1,.02,1,4935768,0,.012,0)],ave:[v(1,.02,1,4212045,0,.012,0)],hwy:[v(1,.02,1,3422271,0,.012,0)],hwyl:[v(.03,.004,1,16117976,-.42,.024,0),v(.03,.004,1,16117976,.42,.024,0),v(.05,.07,1,13225168,0,.05,0),v(.02,.06,1,9080728,-.49,.05,0),v(.02,.06,1,9080728,.49,.05,0)],brtl:[v(.3,.004,1,13125423,0,.024,0),v(.015,.005,1,16117976,-.16,.025,0),v(.015,.005,1,16117976,.16,.025,0)],zebra:[...Kt(5,n=>v(.09,.004,.44,16250094,-.36+n*.18,.025,0)),st(.012,.012,.26,4,6054507,.44,.13,.3),v(.06,.06,.02,3112912,.44,.27,.3)],rotc:[st(.3,.32,.05,16,13224902,0,.04,0),Gt(st(.26,.26,.02,16,8372067,0,.075,0),.8),...Xt(0,0,.8),Gi(.4,.012,16117976,0,.026,0,.3)],avemid:[Gt(v(.14,.03,1,8372067,0,.03,0),.8),...Zt(0,-.25,.55,4168523),...Zt(0,.25,.55,4891994),v(.012,.003,1,16117976,-.3,.024,0),v(.012,.003,1,16117976,.3,.024,0)],dash:[v(.05,.004,.26,16117976,0,.026,0)],curb:[Gt(v(1,.035,.09,13224902,0,.02,.455),.8)],lamp:[st(.012,.016,.42,5,6054507,.4,.21,.4),Vt(Wt(.04,16774084,.4,.44,.4))],rail:[v(1,.1,.04,14672872,0,.07,.47),v(1.02,.06,.96,Ce,0,-.03,0)],path:[v(1,.02,1,15127464,0,.012,0),v(.56,.006,1,15984324,0,.025,0),...[[-.4,-.3,16743074],[.4,.1,16765503],[-.4,.35,16777215],[.4,-.38,16752451]].map(([n,t,e])=>Wt(.035,e,n,.04,t))],car:[v(.11,.06,.24,16777215,0,.06,0),v(.1,.05,.12,10467273,0,.115,-.01),Vt(v(.1,.02,.01,16774084,0,.06,.121))],busv:[v(.13,.11,.46,15087942,0,.09,0),Vt(v(.135,.04,.4,9425136,0,.11,0)),v(.12,.01,.44,16448250,0,.15,0)],tramv:[v(.14,.12,.6,15911244,0,.1,0),Vt(v(.145,.05,.52,12577271,0,.12,0)),v(.14,.03,.6,2060112,0,.175,0),v(.02,.08,.02,di,0,.22,0)],person:[st(.022,.03,.1,6,16777215,0,.06,0),Wt(.028,16769213,0,.135,0)],rider:[hi(.045,.012,8,3356477,0,.045,.07),hi(.045,.012,8,3356477,0,.045,-.07),v(.012,.012,.14,3356477,0,.07,0),st(.022,.028,.09,6,16777215,0,.13,-.01),Wt(.026,16769213,0,.2,0)],smoke:[Wt(.1,16777215,0,0,0)],bird:[v(.12,.01,.05,16777215,-.05,0,0,0,0,.3),v(.12,.01,.05,16777215,.05,0,0,0,0,-.3)],boat:[v(.12,.05,.3,16448250,0,.03,0),v(.02,.2,.02,8018490,0,.13,0),ki(.09,.18,3,16743074,0,.16,.03)]},Ph={factorya:[[.26,.95,-.16,1]],factoryb:[[.3,.82,.22,1]],coal:[[.2,.75,-.14,1.8],[-.28,1.05,-.24,1.2]],gas:[[-.3,.72,-.2,.6]],burn:[[.28,1.32,-.22,1.2]]},mf={house:"abc",villa:"ab",slab:"ab",apt:"ab",fapt:"ab",tower:"ab",shop:"abc",office:"ab",otower:"ab",factory:"ab",park:"ab",forest:"ab"},gf={fapt:[1.3,.2],office:[1.9,.35],hotel:[1.6,.2],ecot:[1.5,0],slab:[1,.2],apt:[1,.22],tower:[1,.25],otower:[1,.3],mixed:[1,.15],villa:[1,.15]};function Gc(n,t){let e=0;for(let c of n)e+=c.p.length;let i=new Float32Array(e),s=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e),o=0;for(let c of n){i.set(c.p,o),s.set(c.n,o),Oc.set(c.c);for(let l=0;l<c.p.length;l+=3){let u=t?.38+.62*t[(o+l)/3]/255:1;r[o+l]=Oc.r*u,r[o+l+1]=Oc.g*u,r[o+l+2]=Oc.b*u,a[o+l]=c.f[0],a[o+l+1]=c.f[1],a[o+l+2]=c.f[2]}o+=c.p.length}let A=new Bn;return A.setAttribute("position",new hn(i,3)),A.setAttribute("normal",new hn(s,3)),A.setAttribute("color",new hn(r,3)),A.setAttribute("fx",new hn(a,3)),A}var Nh={housea:"QEAEQEAEAAAAAAAAQDADUEAE////////hjeDdzZz8PAPsaEa////MzMjsNAN4OAOMAAAAGAGBQVQAAAAsLALMDADVAQQAHCHAgIgAAAAurqrMyMiUwMAAGBWAgIgAAAAqZlZIjIzdnZndnZn4OAOAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7+7fve3//+//////9e/V/f11V+U3c1NHfueOSHi+///f/f3P3P2MuNhchbg1Q4MVMkNidjYy3H38/9/McReByHhREBEQUREQARABEAAxFxF3NxfHdxfHzHzHjFjczY38FRGFWBi1AjAyEwNCfMdsNnZ8z8z/z8//hoZohoZo////AAAAhoZoY3NX",houseb:"AEAEQEAEAAAAAAAAIAAAQEAE////Z2cm4PD//e3e3+3+De8OMDADECACAAAAAAAAMDADIBABD///VTVDDQ3wCgoQEA3+3e/ecAAAAFAFBwdwAAAAsLALECACIgIAAFA1AwMgAAAAmJh5IiIiAQEAAFBVAgIAAAAAdQUAIiIidnZndnZnZ+f+AAAAdnZndnZnAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AxgZwfQ3Q3QAAAAAAAAAAAA/v6sqdnv7///NCMyUyRSVCRSYmI2lpZp/u7uAAAAlpZplpZp",hanok:"kJAJkIAIlJSZAAAAQHAHkJAJVkZ0VkZkAAAAAAAAAAAARUVkQjITRkZUAAAAAAAAQkI0MjIzQiICECAyAAAAAAAARUVUQjIjQhIBETFDAAAAAAAARUVUQkIkRlZlMUFEAAAAAAAARkZkQTETAPD/Z2d2/w8A/e3e3+3+3e/e////////////mYmY7u7u7u7eEQEQAAAAAAAAAAAAeHiXIhIREAAAASEiAAAAAAAAdYVoEREhdnZndnZn3e3uAAAAdnZndnZnAAAAACACIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+//++6v5ateVqr/q/a6u///+/u/u//b/d/f292/2LuNhbtbtVtbUFt7tnZrY3VGV0t1dEQASAuEhQAAAAUAAAAAAAAAAwAwAjMgJDNAOESDi0i1jbvY37BQCFWAi1BzBXBQW3JEJkNiZkjbh9R4e9TZSNCEjd3Z3939/d152X2dlndpdWZXU2ZJYEMGAE/d+92/uNiNgoAoIIAAAAMAAAUDUgYlIAmWnJ3Jx5AABQhQUAAAAAAAAAAAAAAAAAAAAwAwNwAACAeAiAWAW4i1vYAAAgAgIAAAAAAAAwOXMpAjJpjYjNfIzdv8u/e7vf/c/t3v7d2M2o2tpoh8g3Y4M3e8drNnZ77N682+uMuNtYdbUIYHYAMGAAMDMgYjIAo2pD1KQDAABQhQUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAWAW4i1vYAABQBQVwAAAAAAAwAwAjAgJjDIBMBATc",housec:"YGAGYGAGAAAAAAAAUFAFYGAG////////3HzXzHzH3d3d3d3djJzZJWVG3d3dZmZmQAAAADADExMxAAAAoKAKcHAHVCQiABARAhIRAAAANHR3hmZWUgIAIkJEAQEAAAAAeGhGVXVnZhYhAHCHAQEQMyNC3NzNZ0dUZgYAAFBlAQEQNCRC3NzNZ2d2iQkAElJ1AQEQJDQz3NzNNWV2dnZndnZn/e3+AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3/9//n/v4nfPcMIHBsz/zPbMzP///PzPzP6y7b/e273P2MyNhcx8xnxsYXx8xnZsY3AGAgIgIgUQWBuFhREAEQUREQAAAQEQEwAQABMAAhFQFlJha1jFjcvY38FxGHWBjHFzFnFhbHACBgNgZga7YrImIrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvlvenb3+6l76/+/qolrC7KxyJFIEcCA0S1RbNUWb/+/f/f2/2/2LmNhbVJUkMlIEADBgdgYgy3zr7s67UAWAuFhQAAAAUAAAAAAAAAAgBQBlJga1VQW1u1u1i1jbvY37BACEWAiUACAgAgIwa7ZrJmZ7v7vvvr7v",villab:"8PAP8PAPAAAAAAAAUEAEYGAG////vKyq////////////////UNDN7e3ei3unZjZT7a2Kqrq7hzcD/f3f7t7ddkYk/f3fcIB4djYDIIB4zMzMU0Mk/f3fMhIh5OR+IJB53d3dMkI0/f2/h2cG7u7e////7t7dd1dV////eIiIMwMAADAzEgIgAAAAh3d3ZWVWZQUAEUFEAgIwAAAAeGhmRGRWRBQhAKCqAwMgMyMy2tq9VjZDVQUAAGBmAQEQMyNC2tqtRlZlqQkAAWFmAQEwIzMzytqdNVVlUCACAJAJBBQhAAAAoKAKYEAEdnZndnZn/e3uAAAAdnZndnZnAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AxwdASwvQAAAAAAAAAAAA///u6KhJTe3/RCRCVCNSQyRChTUTpqZqzo7oAAAAp6d6AGBG",villaa:"YGAGYGAGAAAAAAAAUFAFYGAG////////////zLzL////////t8d8x/eP+Oh+59d919eN2LibuamKqLh7////////////////AAAAAAAAAAAAAAAAVEQkAHBHKDhzAAAAtMRslnZXVHRnIlJFh7d7AAAAZpaJZlZFVBQBEWFGRjZjAAAAx8dsp6d6U0NERERUqLiLAAAAmKiadnZnZAQAM1NFNhZhAAAAxqZKZZV5VSUidlZVqIiIAAAAmGhWRHRndjZDAJCJCAiAJCRC9vZvmWlmdpaZVra7mpqZRVVl7e3emWlmdgYQAYF4FwdwJTVT9uZuqqqqd3d3doaImZmZVlZl7d3dmamqmAgAM3NnBwdwNSVS5vZvZ5eZu1tVmIh4mHinVkZk3d3dZ5eZZxchAJCpBgZQAgJA9fVfeFhVl7e7Z9fdamqWinq3////iVllZwcAAHBnBQVQBARA9fVfeXmXmIiIZ4eIaWmWeoq4////iZmZiQkAInJnBQVQBAQg9fVfNWWGzGxmmZmZaVmle3un////VoaYxrZr9fVf////AAAA9fVvp8d8dnZndnZn7e3eAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA383frd3//s/+///u6M7Y7e2IiMg4g4NIjciNSIit/+/f/f2/2/2LqNhbhag1Q4MFMkNihjYi3I3s7t68UAWAuFhQAAAAUAAAAAAAAAAgBQBlJga1VQW1u1u1i1jbvY37BQCFWAilAiAyAwNCbLZsJmaMv7vvvr7vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//f/9///N3P2cydmMz/zPjMy///+/u/u//M/c/f2s2/2LuNhbtbtVtbUFxrxWhcU2k4mDyJgzQASAqEhQAAAAUAAAAAAAAAAwAgAiMgIyJAKEOCiki1jbrY37BQCFWAi1BjBWBQW2IzJTNSWDjKiMOIjM",fapta:"YGAGYGAGAAAAAAAAQFAFYGAG////////////rKzK////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAugrQ3w/w/w+wIgIgIgMgMwIw/f3/////////VxZRhheBdxdxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7/7/v+///////////////////P/M/Pyczvyemcm+//////////+vuvqPlrlmlpYmx5zH/Mx3///////vtVvF/LyFUFVAhFQgBFAkIgJ0SlSqekrqq1r776/7z4z//8//RiSmikq2J3JnJiaXr+rPfKz/////7///AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/////////////////v/u/v6+7/7PvOzv////7////f/t/v7N//+/+/uP+f+J6Pg5x+x3t8dX577H/OyHYxajymqDMBNAhDQwAhAyMwNSJBJkViaERhSWiUnGr4rvzq7/STS5i0v5N1OHODjnZ4Z3V2e3ncnNjJz9ZUU0AIA4J0dkAAAAYLBrqHhnVBQREWE2RkY0AAAAx6eqqamaYwMAQ2NGIREBEQEQqqqKdqaahzczqQkAgFCVAQEQALC7iFhV7r7ufu7u6b7Z7e15krkScZGSKbJJlCRZnrmOWJh+233b7d277O58d+d8gHgwU4MAQ1SDmEhTG5E7cxMbYBaQuWlwABAAcAAAABAQAQFQARBxVwcRFhFmFha2nHncvZ3sAABwdwdwE1EzAxNTexeLWHiba7Y7E2N729u9qIh4MoJ4EBARAHBHdxcBZ0dEAICYIDADZFRFzt7tuop4QRERAWGGM0NUVERE/u6uzMy8hAQAQ3NXNiZSIiIStGQGiMi87u7uRKSaSZnJVHRn7u7udra7zYz938/92I3Y/d24gYgxs4ORFYHFnBwlXIWMKFjc373//9/////v3v7Ph9hHJIQnyyyrmsqLNJOkujpkkRnh/p7BFREVwRElUhUiIlKCJRJFhCRlWRX5b1/5787//+//FyHnzh7XK4JLJCQrRGSkikqU//+vavq/qrqr/v7vd0c0VkZEiAgAAHB3ZUU0AJBJJ0dkAAAAUNBdzIyIZQUAAGAmRkY0RERE6trt3d3ddwcARHRnIREBNDQzzc3smcnMqkpE////nFyVyZlZ////zHx3/r/+///+6b7Z/e15krkScZGSKrJKlCRqr7r/b6//3H38/9/s////////9P9EZPQEQ2SjmkqTHZE9cxMNUAXg7l7wCAAI8AAIgAgAAICQAACwmwsABQB1Bwfl7/7/7+//BAD0/w/0A5BDBARjvQutmrqdfOc8A3N8////zJyZMoJ4M4N4AKCaiAgAZ0dEAICYIDADUkJEz9/tzIyIQQEAEXGHM0NUZERE//+/3d3dcwMAMmJWNiZSAAAAtGQGmcnM////RLSrSZnJlcWc////d8fMzYz938/92I3Y/d24gYgxs4ORFYHFnBwlXIWMKFjc373//9//////3///hdglIoIFzCy8m8usNJOkujpkYAbw/2/wCQAJ8AAJkAkAAJCgAwBDpARjNgP2bz/2////////BQD1/w/VDKAsAgIsRGS0q0uU//+vavq/u8vM////d0c0dzdDiQkAAHB3ZUU0AJBJJ0dkAAAAUNBdzIyIZQUAAGAmRkY0RFRF6trt3d3ddwcARHRnIREBNDQzzc3smcnMqkpE////nFyVyala////zHx3/r/+///+6b7Z/e15krkScZGSKrJKlCRqr7r/b6//3H38/9/s////////9P9EZPQEQ2SjmkqTHZE9cxMNUAXg7l7wCQAJ8AAJkAkAAJCQAACwmwsABQB1Bwfl7/7/7+//BAD0/w/0A5BDBARjvQutmrqdfOc8A3N8////zJyZMoJ4M4N4AKCaiAgAZ0dEAICYIDADUkJEz9/tzIyIQQEAEXGHM0NUZERE//+/3d3dcwMAMmJWNiZSAAAAtGQGmcnM////RLSrSZnJlcWc////d8fMzYz938/92I3Y/d24gYgxs4ORFYHFnBwlXIWMKFjc373//9//////3///hdglIoIFzCy8m8usNJOkujpkYAbw/2/wCQAJ8AAJkAkAAJCgAwBDpARjNgP2bz/2////////BQD1/w/VDKAsAgIsRGS0q0uU//+vavq/u8vM////d0c0dzdDiQkAAHB3ZUU0AJBJJzdzAAAAUNBdzIyIZQUAAGAmNzdDRFRF6trt3d3ddwcARHRnIxMRNDQzzc3smcnMqkpE////nFyVyala////zHx3/s/+///+6c7Z/e2JkskigpKSKsJKlCRqr8r/b6//3I38/9/s////////9P9EZPQEQ2SjmkqTLJI8gyMMUAXg7l7wCQAJ8AAJkAkAAJCQAACwmwsABQB1Bwfl7/7/7+//BAD0/w/0A5BDBARjvAusmrqcfOc8A3OM////zJyZMoJ4M4N4AKCaiAgAeDhDAICYAQEgUkJEz9/tq3uHUQEAEWGGFQWAZERE//+/vLzLcwMAInJXCAhwAAAAtGQGeanK////RLSrKprZlcWc////d8fM3q3+39/+6q7a/e3apKpU1aV0RaSleko1XaWNOFjd393//9//////3///hdglMoIFrDqceamsU3Wz21tjYAbw/2/wCQAJ8AAJkAkAAJCgAwBDpARjNgP2bz/2////////BQD1/w/VDKAsAgI8Q2STqUlz//+/a/vfmqq6////dwcAdzdDiQkAAHB3VhYRAIBIAwMgAAAAUNBdeVllZgYAAEAkAgIgRFRF6vr/eXmXdwcAImJ2AgIgNDQz/v7vRmaWqysi////jQ2wyala////mnp3/8//////+8/7//+7sMsAsLAgCcAZIQFpn8n/b5///b/9///t////////9P9EZPQEE2FzJxeDBiBWtQUmYAbg7m7wCQAJ8AAJkAkAAJCAAQCRiQkhFgF2Jxfm7/7/7+//BAD0/w/0A4BDBARjlil2h5cmfeddJXW9////aFh1AFBVM4N4AICYeAgAQAAAADADRUVUAAAAcKAKkIAIdnZndnZn7e3uAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAz5zfrc3//Z/9///t1p3G7Nx2ZpYmcmJGbJZ8R2es/+/f/f2/2/2LqNhbdaclQnIFIEJgdiYgzHzs7s68UAWAuFhQAAAAUAAAAAAAAAAgBQBlJga1VQW1u1u1i1jbvY37BQCFWAilACAgAgJAbLZsJmZ8v7vvvr7vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//f/t/v6d3P18l9d8z/zPfMy///+/u/u/7J7c/e2s2/2LuNhbtbtVtbUFxrxWdcUmcXcBkHABQASAqEhQAAAAUAAAAAAAAAAgAgACIAACJAJEBCSki1jbrY37BQCFWAi1BiBWBQW2AQBRJQVxTKQMAECc",faptb:"gIAI8IAI0AAAAAAAcIAIkPAPgIAI9oY4wAAARVVFgIAIk/NvYGAGZmY2AAAAREQ0UGAGU2Nm////////////zLzL////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/w/w/w/w/w/wMwMwQwJAQgNA////////////dwhwiAeAdwdw/19lD///AODuysqs////NASA////CUkkDg7gm9vdVvb/7w/w/////////f/t/v6d3f2NmNid3/3vnt7/////////6p76/++6///////////////v7f6NmOiNg5hTlYUjAADwvw/wDwAP8ADv8A+g6vqAAAAAgAAgAABQJQWw////v///D+D//w//rYr976/9AyCDiAiTWrVaJVWaaKY4I2OYjajdnY393q3+/9/+7K78/+/cxqyW2ckm3/3PnNz/NpMGIDAGkSmx25th/9//////////////8A8A8PAADwAPAABv/w/fbf3//w///////w//////BgDG/AyWAWABAAAh3/2/a9vf/////////////////19lD///AODuysqs////NASA////CUk0Dg7gq8vcVvb/7w/w/////////f/t/v6t3f2dqdmd3/3vnt7/////////6q76/++6///////////////v7f6dmemNlZllppY1AADwvw/wDwAP8ADv8A+g6vqAAAAQgQEwAABQNQWw////v///D+D//w//rYr976/9FTGViRmVWrVqNlaqeKc4Q3OYjajdnY393q3+/9/+7K78/+/cx6yn2spH3/3PnNz/NpMGQDAGo0qz26tj/9//////////////8A8A8PAADwAPAABv/w/fbf3//w///////w//////BgDG/AyWA2ADAABD3/2/a9vf////////////////ZEQ0AGAGOEh0AAAAt8ecp3dXdBQREXFXR0d0AAAAysqsqKiKUwMAQ2NGOChyAAAAysp8hqZ6dkZEAJCJCRmRU1NF/v7vqnp3hxcRAZGJGQmQRFRF/v7vu7u7iAgARHR3CQmARERE/v7feKiqhxcxAJCZBAQwcnJH////ilp1iAgAAHCHAwMwZXVH////ioqoeAgAM2N2AwMwdGQ2////V3enhiYSAJBJKDhzAAAA+vqvhlZFhQUAAHBXODiDAAAA+vq/hnZnhgYAIYFYNydyAAAA+/u/ZIRoiCgiAKCaChqRYGAW////mGhmmAgAAICICQmQcWEW////iIiIiAgAIpKZCQmAYWEW////Z4eYiAggAJCZBAQwcnJH////aEhkiAgAAHCHAwMwc3M3////aGiGeAgAEnKXAwMwZGQm////RmaGdAQAAIAoChqRAAAA1dV9RCQidAQAAHBHGQmAAAAA19d9MkJElwcAAJCJCQmQUGAG////RDQziAgAAICICAiAUGAG////M0NEiAgAAICoBwdggIAY////NCQyeAgAAHCHBgZgcnIn////IzNDdnZndnZn7PzfAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3s3erd3+7c79/+/t2M3Y7d2IhsgmgoImbcZ9J2et/+/f/f2/2/2LqNhbdKckInIEICJghiYg3I3s7t68UAWAuFhQAAAAUAAAAAAAAAAgBQB1Jwe1VQW1u1u1i1jbvY37BACEWAikACAgAgIgfLdsJnaMv7vvvr7vAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//f/t/v693P18t9eMz/zPjMy///+/u/u/7L7c/e2s2/2LuNhbtbtVtbUFx7xnhsY3c4djtnYjQASAqEhQAAAAUAAAAAAAAAAwAgASMQEiJAJ0Jyeki1jbrY37BQCFWAi1BzBXBQW3EyFjNhaDfKdsJna8",shopa:"QEAEQEAEAAAAAAAAIBABQEAE/v7v/v7v////aGiG3e3e/v7v3Q3QDd3dDw/wV1eFy8u8BARA1+eO6OiO////IhIR/PzPyMicUyMSAHBHAgIAAAAAdGRmZUVEhAQAEUEkAAAgAAAAZoZIM2NWUAAAEEAEAgIgAAAAgIAIYGAGdnZndnZn3e3+AAAAdnZndnZntbVbU3NHi7vbAAAAtbVbYyMCdFQ1tbVbrY2oAAAAtbVbIGAm",shopb:"UFAFUFAFAAAAAAAAMDADUFAF////////////eYmo7e3u////lzcj/t7dn2/2VjZjy8u8I2Nml0cUQJCJb2/2NjZzy8u8IyMyqEgEUJB5b2/2Nzdjy8u8IyMyqDgDQZGJb2/2NkZky8u8EiIy3f3vM6N6b6/6RlZly8u8VhYhATEjMoKIiMjMzPz//////////////////9/d3X13dzczMwMQu+vOzu7+/+/+/+/+/u7Oy+u+mbqbyr3L3b3b3bzbvLm7qbmrAQEQAQEQAAAAVVVl0NANpKRKVAQAAEA0AAAAAAAAZWVmVFRFdnZndnZn3e3+AAAAdnZndnZnAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAvYvdnb39243r/t7rt4u367t3dYdFdHRFW4V7R1eb7+7f/e2/2/17l9dLdJckQnIEQ0RjdkYju3vr7r67QARwt0dAAAAAQAAAAAAAAAAgBABUJQW0RAS0u0u0e0fbvX37BAB0RweUAyAjAgJDW7VrJlZ7v7vvvr7vkJAJkGAGYDADMFAFUJAJkKAKoKAKoJAJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/+/fvf3/8O+w+/sQC+ArEgJ7v+u/e7u//++/u/u/uxvL/Ly72/2LuNh7t7tntrYHt7tXdbU3I3JDFCRDYQaBuGhxEAEQcREAAAAQAQEwAwATMQFDNgN2Rze2i3jLvIz7FwGHeBi3FzFnBha3E0FTNRVze7dLRHQb",shopc:"QEAEQEAEAAAAAAAAEAAAQEAE/v7v/v7v////h2d2/u7u/v7v/l7lXu7u////d2dm/v7vY3NXYgIAAGAWAwMwAAAA08MMMkIkYkIUYnI3JSVSAAAA19dtZGRGdnZndnZn3u7+AAAAdnZndnZnwMAMgJAJrt79AAAAwMAMYBABgGAGsLALzr7bAAAAsLALIGAG9vZvuLiL////MiISuMiM1tZ9",market:"dnZndnZn3u7+AAAAdnZndnZn3f3//////////////////////////////////9/d3t79/9/9/9/9/9/9/t7d7d/t/9/9/9/9/9/9793t0NAN0NANyLibAAAAsMAM0NANYGAGMDADAAAAAAAA0NANYGAGYGAGQEAEEBABAAAA0NANcHAHQEAEUEAEEAAAAAAA0NANcHAHQEAEUEAEAAAAAAAA0NANcGAGQFA1tbVbqHhXAAAAU2M2ZIRYU2OGvMzMN0eUJCRCh6eaZWV2UVElUUEUdYVoAAAAYnI3ZGRGVWV2VjZjSVmVIyMyqZmZVmZWUGA2YlIVdnZXAAAAYnI3Y2NGVmZmd1dVWUmEIyNCmZmZZmZmtbVbYmI2ZpaJAAAAc3NHdGQ2zLzLh1dFSDiDJDRDqYl4eGhmgHAHAJAJns78AAAAkJAJUEAEcGAGYIAI39/9AAAAkJAJUDADgJAJcJAJ3g7gAAAAkJAJADADwMCMyJhplkYUQYEYgaEKoMAMAAAAAAAAAAAAAAAAAAAAAAAA7t7ere3+7d7t/u7t2t2q6tp6qtqaeal6rtqeeamu7u7e/e2+2/2LqNhrlqlGdJQmlnlWdZU2pnrW7a2GczeDuHhjMDMwYzMgATAhIgIxFjFmNhaGZza3i2u3i2jbvY37NiOGaDimJjJGJCR2ZoZWNWV2vrvejb3uxaUKoJApklIlUqJ6p8eMyMhcAAAAAAAAAAAAAAAAAAAAAAAA/+/fvf3//e/t/v7t3O2M6Nh8zuyuesqu7+6/q+u/7e7d/e292/2LuNh7t7tnprY3pKp0d6c0h3jH7IyXUyWDuFhzMCMwczMwASAxMwMxFCE0MxOURSSVmUm1i3jbvY37NzOHeDi3NDNkNjakN5N3Nzd3nbnNnJzt",officea:"YGAGYGAGAAAAAAAAYGAGYGAGcwMAAHBHBQVgAAAAhoZYEiIiqMisEiIiAGBWAAAAAFBFqAgAqcnMzKyauam6QyNCd3d3zMzMqAgAALCrBweAUjIT2dmtEhIh3OzeEhIhAGB2EUFEALCLuwsA/v7v/u7uu7vLiHiH7e3u/v7vywsAANDtBweAYVEV/v7/ISES////ISESAGB2EWF2ANDdzAwA////////u7vLupq5////////zAwAANDtBwdwcFAF////EiIi////EiIiAGBmAHB3ANDt3Q0A////////u7u7u6vK////////vAwAANDtAAAAcGAG////ARER////ARERAAAAAHB3ANDtvQ0A////////AAAAu6vK////////////////////y7vL////////xtZtt6eK////AAAAp6d6xcVsYAAAAGAGCAigAAAAsLALMEAEdnZndnZn/f3vAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wtARwfQ3Q3QAAAAAAAAAAAA/d1XWJj+////MxMxQxNBQxNBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AxwcgKwvQAAAAAAAAAAAA///u6ZlHTd3/QyRCNCIyMiMy",officeb:"YGAGYGAGAAAAAAAAYFAFYGAGgSESALBLCAiAAAAA9/dvVEQ0kAAAAIA4CAiAAAAA8PAPYGAGkAAAAJAJCAiAAAAA8PAPYGAGgwMAIIAICAiAAAAA8PAPYGAGtAQAMnIHCAiAAAAA8/MvM0M0AAAAAAAAIhIxAAAAp8c8gnJXAAAAAAAAMyNCAAAAsMAMkZEJAAAAAAAAJDRDAAAAsMAMkJAZAAAAAAAABCQyAAAAtMSMdYUYAAAAAAAAIxNBMyMy2+vemIh4AAAAAAAANCRCMyMy3OzeqamaAAAAAAAQJDRDMyMy3OzeuamaAAAAAAAABBRBMyMy3Ozeh6eaAAAAAAAAFARAVCRC7f3/qnp3AAAAAAAAFRVhVERU7v7/qqqqAAAAAAAAFgZgZTVT7v7/qqqqAAAAAAAABQVQVDQz7v7/eJipAAAAAAAAAwNAMhIx7v7/iWl2AAAAAAAABARQNDRD7v7/moqoAAAAAAAABQVARCRC7v7/iZmpAAAAAAAABARAMyMi7v7/Z4eYAAAAAAAAAAAAMiIy7v7/VzdTAAAAAAAAAAAANDRD7v7/R1d1AAAAAAAAAAAARCRC7v7/V0d0AAAAAAAAAAAAMyMi7v7/NUV0ysqsZWVWIXF3AAAAAHBXdgYA7e3eh3dnIXF3M1NFAJCJiAgA////eHh3AHB3M3N3AJCZiAgA////Z1d1AGBmIXF3AKCqmQkA////NTVTAAAAIXF3AICYeQkA////////////vLzL////////19eN2Phv9vZv9tZ9////////AAAAAAAAkAAAAIAISkqkAAAAsLALcGAGdnZndnZn/f3/AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//f/t/v7N3f2dydmd3/3PnNy///+/u/u/7M7c/e2s2/2LuNhbtbtVtbUFx7x3l8c3lZl1x5dFQASAqEhQAAAAUAAAAAAAAAAwAQARMQFBFAGESBiki1jbrY37BQCFWAi1BzBXBQW3FUF1NxeVjKh8R4fMlpZpQnJXve3+AAAAlpZpZBQB",factorya:"4OAO4OAOuoq4AAAA4OAO4OAO57eb9fVv////eFh1/v7////v2LiLh5eJZrb7iGiG/v7////v////iYmoZtb9h5e5/v7////v8fEP8PAP8PAP8PAP8OAO4PAP8PAf//////////////RFRFRFRFVFRVRF4rIbsaEKoPAP8PAP8PAf8fE/8+Mu//////////////VVVVVVVVVVVVVVYDADAHAHCQmQAAAAwMAMcFAFdgYAEnJ3CAiAERER29u9RWV2dnZndnZn7u7uAAAAdnZndnZnsLALsLALsJAJkEAEQBABEFAFUKAKoLAL3s7c3MwMCMi8vMzcAAAAAAAAAAAAAAAAtrYLsGAGYCACIGAGYBABEHAHcKAKoLBr3Ly7ubmbmrq7vb3bAAAAAAAAAAAAAAAA",factoryb:"AOAO4OAO7+8OAAAA0AAA4OAO////Z2cm8PDv/u7u7+7+Du8O8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP////////////////AAAAAAAAAAAAAAAA///////////////v/v7v/v7/////////mgqgqAigqgqQmgqQmQmQmQiQeAdwlwmQwMAMwJAJkGAGYCACIAAAAEAEQMAMwMAMwMAMwMAM/+/u7u6+uenOzu7+/+/+AAAAAAAAAAAAAAAAAAAAwMAMwLALsGAGYCACIAAAACACIGAGYIAIgMAMwMAM/+/e3e2+uem+vu7u7+/+AAAAAAAAAAAAAAAAAAAAMwMAAGA2BwdgEiIikKCaRFRVUAAAADADCAiAAAAAMHAHUFAFdnZndnZn7v7/AAAAdnZndnZnlGQ2EIBIDb3rAAAAtbVbIBAB",eco:"QEAEQEAEAAAAAAAAQCACQEAE/v7v/v7v////iGiG/t6d/v7vyIgIkPD/////YkIk////QFAF//8PcKB6////Q3MX////UEAEIAAAAHBXBwdQAAAA2ppZVVVlAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AwwNASwvQAAAAAAAAAAAA///u4rJMTv7/VSVSRSNCQyVCdnZndnZn7u7uAAAAdnZndnZnIiIi5eVeZgYAAAAAxUUEUcFc",farm:"dnZndnZn/+/+AAAAdnZndnZnEVFFlZVZ/+/OAAAAclIVlZVZEBABlZVZ/7+7AAAAgmI2YYFIUjIjlZVZ/s7cAAAAgnI3UIBIUUEUlZVZ3e3+AAAAgnI3UYFIU1MVlZVZzv7/AAAAdHRnYXFH3+3PnNzf/+//3////u/e/f3O7O68y+uMzeydicmd/f/N3PyNydxplsY5k5kzg5MDtouGyLgm283L/NxrIAJghiYwAAAAMAAAAAAAAAAgAgBCJARiIgJyZyeCaTbJjGzZAwBjNgaTBiA2AwOGS2SLKEjLfYfNbHz93+2/a9vf/+//3//v/u/+7//O7e69y+t93e1tdtZt/e/N3PyNudtpZrY5YWYRcWEBtXuFyLgl+s/K7PxqIAJghiYwAAAAMAAAAAAAAAAgAgBSJQViIgJyZyeCaTbJjGzZAQBhNgZhBSAVAQF1WmWKKFjKfYfNbHztz+y/a8vf/+//3////u/u/v7e7O682+t8zOx8d8ds/f/N3PyNudtpZrY5cmcScXECtXuF2LgV6t7K/OxqIAJghiYwAAAAMAAAAAAAAAAQAgBCFARiIgJyZyeCaTbJjGzZAgBiNgZiBRAVAQF1SmSKGEjafYfNbHz93/2/a9vf////3//v///v7v7f/f+92/t93f19d9dt/e/N3PyNudtpZrY5cmcScXECtXuF2LgV6t7K7OyKMANghjYwAAAAMAAAAAAAAAAQAwBDFASDMwODiDiDaTbJjGzZAgBiNgZiBRAVAQF1SoSKGEjajYjNjIztNjZjMTEjAAAAAAAAJTVjNjZj////VVVV/////d3d393tzd7NcwMAAFA1BwdwAAAAg6M6ABABd7e7u+ve7f3f/f3f/f3P/Pzf/f3f/d3d3a26q1tFeHinq3u3u3u3u3uXmHh3MiQyNCMyMyMyMyUyRSJCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3NzN3NzNu8vMRDRD3NzN3NzNAACw6wsAAAAAAAAAAAAAAAAAAACwCwvgAADg7g7gAACwCwvQvgve7b2+6+676+uLvOvcDb28CwALAADbqIrI3Ky4goiSuYmCKIKYiSm4i4jLvIzbuova3b3azry+28sOm4nbvZ3rnLm8i5vsy9zbvc0L0N0A0NAA///////////////////////////////////////////////v//+/+/uf+v+q+vp6+v/q/v6q///////vl2m365uXcmeCmHhyKGJ4dyeoiWipqorpmWnp7p7pv5v/77//ini6m4v6eqeqenr6r+rvrq7/7+7/7+//",hotel:"YGAGYGAGAAAAAAAAYGAGYGAGZGQ2AJB5KEh0IhIhycmMiGhmdTUzAHBnR0d0EiIiycmMmIh4dBQRIoJYRzeDIyMyyMiMqKiKdgYAQlJFNydyIiIiyMiMdpaJVWVWAJCZKEh0U1M17e3OmWlmhzczAJCJR0d0RERU/f3fqpqZdwcAIoJ4RzeDRERE/f3fqrqriAgAVGRWNydyREQ0/e3edqaaZlZVAJCZKEh0YWE2///vqnp3iDgzAJCZR0d0Q0NE/v7vu6uqdwcAIoKIRzeDVERE/v7vu7u7iAgAVWVmNydyRFQl////d6eqdlZVAJCZKEh0YmI2////qnp3mDgzAJCZR0d0ZFRF////u6uqiAgAMoKIRzeDZGRG////u7u7iAgAVWVmNydyVHQn////d6eqd1dVAJCZGSmCcnJH////mmp2mTkzAJCZKCiSZGRW////q5upiAgAI5OJKSmSdHRH////q7u7iAgAVXVnGAiAZHQn////d6eqiEhEAJCZCQmQcnJH////iWlmmSkiAICICQmQZGRW////moqYmQkAIpKZCQmQdHRH////iZmpiAgARXV3CQmAZHQn////ZoaYhxcxAJCZBwdgcnJH////Z0dUiQkgAHCHBgZgZGRW////aGh2iQkAEYGYBgZgdHRH////aGiGiAgAM2N2BgZgZHQn////NlZ1////////////zLzL////////2NiN2NiN////AAAAyNiNyNiNdwcAAHBXTU3UIiIizMzMVVVVwAAAAAAAABABEAAAAAAAAMAMAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAABABEAAAAMAMAAAAAAAAAAAAAAAAAAAAAAAAMCACQEAEAAAAAAAAQEAEUFAFdnZndnZn/v7fAAAAdnZndnZnAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wtASAjQ3Q3QAAAAAAAAAAAA/e16ebn+////NCMyUyRSVCRSAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AyAgwOwvQAAAAAAAAAAAA///u6al7fu7/VCVSZSNiQyRCdEQkNHRXXl71AAAAl5d5IBAB",lab:"QEAEQEAEAAAAAAAAMEAEQEAE7u7u7u7u////h2d27u7u7u7u///PDPz////////////////////v/v4P///vDv4P/P/c/f0MwPwAAMAQ4A4AAOAQ4A4A8OAA/v/e/f0OMiMSATESISIRESEREiESERECIyIDACADMyMDADADEBHQDR3wEBEAEBAAEAEAEBAADgAOAAD+DADcDQ38wMAMwNAN////MzMj4OAOsLALdgYAAHBXBwdgAQEQydm9NDRD4LALsAAAAIAIgOAOAAAAAAAAEiISIiIii3vKzr7s7b3b25uIh2eG////////////////////gAAAAHAHCAiAAAAAwMAMUFAFdnZndnZn7f3/AAAAdnZndnZntbVbEFA1cMCsAAAAAJBJtaVatbVLU1M1EFCVAAAAAJBJACACtaVKMTETEFCFAAAAAJBJADAjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3////////v/f/N7Pyd3/2/m9u///+/u/u//u/e/f2+2/2LuNhbtbtVtbUFtrtmlrY2xZyV6clVQASAuEhQAAAAUAAAAAAAAAAwAwAjMgJTNAOUWTm0i1jbvY37BQCFWAi1BjBWBQW2JVJlNiaVnrmeWZnu",coal:"4CAC8PAP7w/wAAAA8PAPAMAM8PAP8PAP8PAP8PAP8PAP8OAO4NAN0NAN0OAO4PAP////////////////////AAAAAAAAAAAAAAAAAAAA8PAP8PAP8PAP8PAP8PAP8PAP8PAP//////////////AAAAAAAAAAAAAA////////////////////////////mQmgqQmQmAiAiQiAmAqQmgmQmQiQP4PPDDz//Y/9///92Y3Z/d1pkIkgYpIAA4ATAQED///f/f2fyfw5A8MJEAEAABAAIAIQYSEA2m3q/t6aAAAwkwMAAAAAAAAAAAAAAAAAAAAgAgKQAACQmQmQOQPZnT35AAAwAwMAAAAAAAAAKpIaASFqn5nvnp7/DCDMfAzswCzg7s4AAyBzBwcTNSNVFTU1UCUgMlJw4A7A7OwAyOwocsIIIHIAMCAAUDUQEVEAcBcAAHAAAAAQAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAHIDBzoAAAgAgJwAAAAAAAwAAAQAQEQAAAAAAAAdnZndnZn7f3/AAAAdnZndnZnhwcAAJCJCAiAVEQ07e3eVVVl",gas:"ANAN4OAO7///AAAA0HAH4OAO////z////////////v/+///u7P6s6uo8z/yfOcnP///////P/P+cyflslskGMJAGozqj6qpD/u/+///OcAeQyXlgAAAAYAAAAAAAAABABwCXSQnHdwfHzHzHnGn8z5/8BgCWaQnGA0ADAAAznsmuSpruz8z/z8//AAAAAAAAACACIAAAAAAAAAAAAAAAAAAAACACIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACACIAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAACACAAAAAAAAAAAAAAAA8OAO4PAP8PAP8PAP8PAP8PAP8PAP//////////////AAAAAAAAAAAAAA4OAO4PAP8PAP8PAP8KAKoMAMwOAO//////////////AAAAAAAAAAAAAAkNAd0YEYgREBEAAAAAAAAJAJd2d2dmZWVWV2AAAAAAAAAAAAMgIAAIBoCAiAISES3My8IjIzdnZndnZn3+/uAAAAdnZndnZnkJAJkJAJ7v7/AAAAYIAIlpZp",solar:"qop4u9vd////YkIU7s7McHAHmYl4utrd////YUEU7s7Md3d3AAAAAMAMwAAAAAAADu7+/u4OAAAAAAAA3b27hqaa////UmIWzOzucHAH3b2reKi6////QWEWzOzud3d3AAAAAMAMwAAAAAAADu7+/u4OAAAAAAAAu3tXu9vd37/7goIo////UFAFqlplutrdz7/7gYEY////RFRFAAAAALALsAAAAAAADu7+/u4OAAAAAAAA3b27dqaqv8/8goIo////YEAE3b2rd7e7r8/8gYEY////ZUU0AAAAALALsAAAAAAADu7+/u4OAAAAAAAAdnZndnZn/v7vAAAAdnZndnZn",solarf:"dnZndnZnvq76AAAAdnZndnZnqopou9vd////clIV7t7NcHAHmXl3utrd////cVEV7s7MZmZmAAAAAMAMwAAAAAAADu7+/u4OAAAAAAAAqopohrab////YlIV3NzNcHAHmXl3d6e6////UVEVzMzMZmZmAAAAAMAMwAAAAAAADu7+/u4OAAAAAAAAqopohrab////YlIV3NzNcHAHmXl3d6e6////UVEVzMzMZmZmAAAAAMAMwAAAAAAADu7+/u4OAAAAAAAA3b27hrab////YmIW3OzucHAH3b2rd6e6////UWEWzOzud2dmAAAAAMAMwAAAAAAADu7+/u4OAAAAAAAAqnpnu9vd79/9clIV7t7NUGAGmWlmutrd38/8cVEV7s7MVFRVAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpndqaa39/9YlIV3NzNUEAEmWlmd6e6v8/8UVEVzMzMVEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpndqaa39/9YlIV3NzNUEAEmWlmd6e6v8/8UVEVzMzMVEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAA3b27dqaa3+/+YmIW3OzuYEAE3b2rd6e6v9/9UWEWzOzuZUVEAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpnu9vd79/9clIV7t7NUGAGmWlmutrd38/8cVEV7s7MVFRVAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpndqaa39/9YlIV3NzNUEAEmWlmd6e6v8/8UVEVzMzMVEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAAqnpndqaa39/9YlIV3NzNUEAEmWlmd6e6v8/8UVEVzMzMVEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAA3b27dqaa3+/+YmIW3OzuYEAE3b2rd6e6v9/9UWEWzOzuZUVEAAAAALALsAAAAAAADu7+/u4OAAAAAAAAu4tou9vd79/9goIo////UGAGqmpmutrd38/8gYEY////VFRVAAAAALALsAAAAAAADu7+/u4OAAAAAAAAu4todrar39/9goIo////UEAEqmpmd7e7v8/8gYEY////VEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAAu4todrar39/9goIY////UEAEqmpmd7e7v8/8gYEY////VEREAAAAALALsAAAAAAADu7+/u4OAAAAAAAA3b27drar3+/+gYEY////YEAE3b2rd7e7v9/9gYEY////ZUVEAAAAALALsAAAAAAADu7+/u4OAAAAAAAAwMAMYKAKH9/9AAAAwMAMkBABlpZplpZp////AAAAkZEplpZp",wind:"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////7+/+////////dnZndnZn////AAAAdnZndnZn",hydro:"4OAO4OAOZmZmAAAAUGAGUGAG7e3e7e3e////Z1d13c287e3eMhIBAGA2BwdQAAAAppZZAAAAMgIAAFA1BgZgAAAAlIRIAAAAZAQAAFA1BQVgAAAAhJRJAAAAMEAEABAB7+/uAAAAMDADMCAC////VjZT7v7/qYloao3t3d7dVtbN3Pz//////+/u7r67uzszMwMAAAAAABABEFBlrQ3AywvQ2wtwcAAABweghxmBqRqhehVxBRABMBcxsLALwNAN////AAAA4NANsLALsLAL0NAN////AAAAwMAM0OAOpLRbxsZc////AAAAcHAH18d8dpZ5uamKy8u8MjIjAAAA7NzNSGiWi2umU1M1eXmXAwMw3NzdCgrADAzAAAAA////BgZgDAzAUCACcHAH75/pAAAAcHAHAEAEdnZndnZn3+/+AAAAdnZndnZn",bio:"///frf3v////7//////////////f/f2v//+vqvqv/v/O7PwO1+03o9MHoKoAoKAA1a2l+toF/f/N/PxdAAAgAgIAAAAAAAAAAAAAAAAAAABQBQVQAABAVAQAJwLHDCznAAAwAwOgBQAFAAClXVWtClr9TgTOXEz+cAAAAAAAAFAFUFAFUGAGYJAJkKAKoKAKoKAKoKAKoKAKoKAKoKAKoHAHxgYADAygrAywvAygqwvAywuwugrAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7+7fje3//+///////+/////P/O+cyflczux+V8eO///f/f2f2f1JhNQJcIcAUHAAkFlQxZUA/M/8//+cAABAlAQAAAAAAAAAAAAAAAAAAAAgAgKQAACQmQmQSQTZnU35AABABASAAAAAAABQLJJcBSXMn5n/n5//kJAJkJAJkJAJkJAJkIAIgHAHcFAFUDADMDADMGAGYHAHcJAJkJAJkJAJzAzAzAywvAygqwuAiwvAywuwugrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAl+fe7d2N2GgWYQEAAAAAAJB5iYmoqYmIiIiIMzEzETITMjMzwMAMoJAJ////AAAAkLALwMAMZgYAAFAVCwuwAAAApZV5AAAA8PAP8NAN0OAO4PAP8PAP8PAPAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////////////////////////////////v/v7v/v/u/v6+/f/t/v69/v/+///u263r/t7rsavB7LyxGqGquhq6rKrMvKzszazt7s797+7//+//zrzu7s7+rbrtvq79zuzuvs7+7/7/7+//dnZndnZn////AAAAdnZndnZn",dump:"3/3PLNz////////////////f/f+t2voN3f0NANAt/f/d/f0tyPwIIMAIACAAAAAAoAoA0KAA+t/a/f0aAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAEAAgCADYLQ34AAAAAAAgAAAAAAAAChAKAADaDSDdHQ39sMAMwLAb////EhIhoKAKwLALAnIXwMAM////AQEQgAAQwNANoMCcyZkJ/v7fERExEiIi7e3eAXEXkAAA8PAPAAAAEiIioLALdnZndnZnzc3cAAAAdnZndnZnoJAJsLAL////AAAAsLALsLALsLALoKAK////AAAAsLALsLALsLALsLAL////AAAAoJAJsLAL",recycle:"AAAAAAAAAAAAAAAAAAAAAAAA/v7v/v7v////iGiG7v7f/v7vZAQAAGBWBQVQAAAA1dVdMzNDoGAGwMAMAAAAAAAAwMAMMHAHqnpnzMzM79/tMiISzMzMM3N3kIAIcJAJAAAAAAAAwMAMMCACqpqJd6eazs78ISESzMzMMzMjwMAMcJAJAAAAAAAAwMAMgDADzMzMd6ea3+/+ISEyzMzMiDgzdnZndnZn7+/+AAAAdnZndnZn",burn:"4AAA8PAP/2/2AAAA8PAP0PAP4OAOcIAIK9v9AAAA4OAOkCAC8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP////////////////AAAAAAAAAAAAAAAA/////////////////////+/u7u7u7v7/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////AAAAAAAAAAAAAAAAiAmAqQmgiQiAiAiA////////////////////////////////mgqQmAiQmAiQmQmQiQmAqQmgiQmAmQmQc1MliIiImYmYVlZV7e3eZnZ3YAAAEHAHGQmgAAAAwMAMgIAIdnZndnZn7f3vAAAAdnZndnZnlGQmtrZrzq7aAAAAtrZrAFA1",water:"oIAIgHAHcDADMCACIGAGYKAKoLALsLALsLALsLALsLALsKAKoJAJkKAK///v6/u/vf3/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAppZ5l4dohkYkQiISIXFHdKR6p7d7t7d7t7d7t7d7t7d7t6dqppZplqZq///v7f3Pzf3/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAsLALsLALsLBrtrZrtqYKoEAEQBABEEAEQHAHcJAJkJAJkKAKoKAKoLAL///////////f2vrf3v7/////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAt7d7t7d7t7d7t7d7t5dZlVU1UyMCIEA0Q4N4h5d5l5d5l6dqpqZ6p7d7///////////f3Pzf3///////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAMDADICACAAAAAAAAIDADMDAD7e3e3Nzd////RlZl3NzN7e3edgYAAGBGBwdgAAAAp7d7ARERgAAAAAAAAAAgAgIAAAAAAIAIAAAAAAAAAAAAAAAAAAAAAAAAdnZndnZn/e3+AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3////////////////v///f7f3P///PzPzP/v/e/f2+3P2MyNhcx8xnxsYX2M2469tI/e/d/f2tYQaBuGhREAEQUREQAAAQEQFABAB0RwekRgS2q0u2jFjcvY38FxGHWBjHGEFoFhbIfae9S3vtvrverb3+",wetland:"dnZndnZn////AAAAdnZndnZnVFQFUFAFUGBWZVVVVVVFVHRXdWVGZHRXdXVXdXVXdVVFVFRF/w/w/g7w/w/w/w/w/w/g7g7wAAAAAAAAAAAAAAAAAAAAAAAAdXVXdXVXdXVXdVVFVGRWZWUGYGAGYGBmZmZWZXVX/w/w/w/w/w/w/w/w/w/wAAAAAAAAAAAAAAAAAAAAdQVweAhwAAAAAAAA7Mysyure7e3e7e3e7e3O//////////ZRZhVhZRVhAAAAAAAAAAAAAAAA/u7e7e3e7e3O7Pzf/f3v//////////hyiCiCiCeCAfEOAOANAAAAAAAA/f3//////+/u7u7e7f3f//////////qqqqmqqaqqZweAiAhgAAAAAAAA7NzN3Oze7d3d3d3d3e3O//////////ZCViRSVCRSAAAAAAAAAAAAAAAA/v7v/v7f/e3e7f3f/f3v//////////hxiBiBiBeBMOAOAOA/AAAAAAAA///////v/v7f/e3e7f3///////////qqqqqqqqqqhweAiAiAAAAAAAAA7e3e7e3e7e3e7e3e7e3e//////////ZSZiViZSViAAAAAAAAAAAAAAAA/e3e7f3f/f3f/f3f/f3f//////////hyiCiCiCeC3/2/i9vv////7//////////f/v++2/uO7f59h+eN/f/N7PyNuOsogrIIcIcAgHAAsoty17cC/N/c/f2MAAAwgwMAAAAAAAAAAAAAAAAAAAAwAwOAAACAiAiAOAPIjDzoAAAgAgKAAgACAACCPIN8BzfcjYjdjY397/7vbu7//////////////////v/O/Px+7v5uduZu//////+P5/4HYOAHYGYAcGAAwHyA+MgA/v/u/v6OAAAAgAAAAAAAAAAAAAAAAAAAAAAAAACAAABwhweABwD3jw/3AAAAAABgAAAAAABwDoCOCAj+f4fvjn7////vjv7v////7////////////v/+//+O7/5/h+eP/f+96/td5u4GgOAGcIcAgHAA8I9g9vYA/v/u/v5uAAAAUAAAAAAAAAAAAAAAAAAAAAAAAABgAABwZwdQBgC2WwvmAAAAAACAAAAAAACADmBuBgb+fVftbn79",parka:"dnZndnZn////AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzAzQ3Q3Q3Q3AIRIhIhIhIhEh///v7///////hyiCmCiSiCeCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7/7/z+///////////////////v/+///O7v6+y+vO///////f/f+tyvqNt8t3x7cn+s/a/f2K///////fgzij2oqDMDMwgzMgAzAzIwODODOoijrYiDjY3Y3YrYr936/9NyOnijrHOoN6JzfKr9rfja3/393/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///vzv7////////////////v///f7f3P///PzPzP///v/v7P7P6cyel8x8x3x8cX2M2469tY/e/9///NcheSyXlyIBIgciIQARAhEgJRFhGGWBjGZxbHzGzHnHnszp78JxKXeSnHKFJ4FyfIjci9W4vtz8z/z8//hoZohoZohoZohnZXdWVWZWVWZRUxEyMyI2NmZmZmZnZndoZo/////////v7v7v7/////////AAAAAAAAAAAAAAAAAAAAAAAAhHRXdnZX7u7uAAAAhpZZdXVXvNuMeLiszdzdrc3d3t3u3t7O6967y+t7u9trdrZ72d2ZqdlZh6hHdIQHYHYAcGAAtXuFyLgF68672+t7AAAgUgIAAAAAAAAAAAAAAAAAAABQBQVwAABgdgZQJwKXWSmnAABABARwBQAFAAB1W3WLCFjLaVa5e2vZv8u/e7vP/s/+z//u7c7d7e2d2s2amdlaq8p7V6d7/O+8y/uMt8s3c7MHcHcAUHAAlFlklpYE2Z3J7Nx5AABQhQUAAAAAAAAAAAAAAAAAAABABARwAACAeAiAVwW3i1vHAAAwAwNwBAAEAABUSXRpBkaZjIjMfIzszvy+i8u+7v7uvu7e7f7d3e293P2sutqMzPyMiMiM696buel7t7tHhLQHgIgAgIAApYpltqYF2b2529tpAABAdAQAAAAAAAAAAAAAAAAAAAAwAwNgAABwZwdwRwSXeUm3AABABASABQAFAACFOWNpBja5e3e7a3vb",parkb:"dnZndnZn3u7uAAAAdnZndnZnh4d4h4d47+/uAAAAYmI2cmI2cmI2cmI27u7+AAAAh4d4h4d4sKAKoKAKoKAKoKAKoKAKoLALsKAKoLALsLALsKAKoKAKoLAL/w/g7g7g7Q3Q3w/w/w/g7w/wAAAAAAAAAAAAAAAAAAAAAAAAkIAIgJAJkIAIgHAHcIAIgIAIgHAHcIAIgIAIgIAIgIAIgJAJ7w/g7g7w/g7g7g7w/w/w/g7gAAAAAAAAAAAAAAAAAAAAAAAAsMAMwLALsLALsLALsLALsLAL////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///v3v7////////////////////////f///f3f3f/v/u/v7O7P6s2up82N2I2Ngo+t/a/f2K/v/u/v7OcyeTyXlzMCMwczMgAyAzIwODNyOnijrHdyfHzHzHnHnszp78OCOoejrYOoOKKDjarsreja3+zszuzs7+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7/7vzu7////////////////////////P/v/OzPzO///v/v7P7P6cyel8x8x3x8cn+s/a/f2K///////fgyiTyYlzMCMwczMgAyAzIwODOCOoijrYiCjY3Y3InHnszp78NyOXeTnHOoN6JzfKr9rfja3/383/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3Q3Q3QEAEQEQEQEQAQ///v7v7/////ZjZjZjdjdzZzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3AzQ3QEAEQEQEQAQAA/////v7//v7/dydyZyZiZidil5dpYmJG7+/OAAAAZkZEhXU3",play:"dnZndnZn///vAAAAdnZndnZncHAHgIAI/+/+AAAAgIAIYIAIAAAAkLALAAAAAAAAAAAAAAAA0NANAAAAAAAAAAAAAAAAAAAA3d3dyrq7////VWVm3MzM3d3dqsrMmJiZ7u7eFBRRREQ079/dQEAE4OAOAAAAAAAAQEAE4OAOQEAE4OAOAAAAAAAA0MAMUEAE0NANQEAEAAAAAAAAQEAE4OAOwMAMQEAEAAAAAAAAwMAMQEAEzNzd7u7u////d2d27d3N7u7ud3d3iJiZiamaAAAAmIiImZmZAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q2wvAzAzQAAAAAAAAAAAA/////v7v7///ZiZiViZSZiZiwLALsKAKoKAKoLALsMAMwMAMAAAAAAAAAAAAAAAAAAAAAAAA///fvf3////////////v/v7v///f7f2v//+/q/u//v/e/f2+2/2LuNh7t7t3p7c32K2469to7e7d/e2tcxeDuHhzMBMwczMwAxAzMwNjNxN3Zzendxe3q3u3i3jbvY37NzOHeDi3OGN4Nzeofae9a3vtvrverb3+x6dapaVapZV5l6c6o7NbtcV8AAAAAAAAAAAAAAAAAAAAAAAA7/7fve3////v/v7////v/v7v/f/N7Pyt3v2+q9u+7f7N/Oyt2/2LuNh7t7t3p7cXx6yn6spH6+7L/OyLchdyp3dyIBIwcyMQAhAyEwNCJhJ2RyeGZxanimqne3fLrHz7NxOHeDi3N0N3Fzene4erSnrrrarNjKz9",bigpark:"dnZndnZn3u7uAAAAdnZndnZndmYGYGAGYGAGYGBmZkZURUVURWVmZmZWZXVndlZVVWVWZXVndmZGZDQzM1NFVHRn7w/w/w/g6wtgaQng7w/Q3g7g7Q3Q2wvgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAZjYjMmJmZmZmZmZWZWVmZjYDMEAEQGAGYGAGYFAFUHBndmZm6fnv7////v7v7//////////vAAAAAAAAAAAAAAAAAAAAAAAAdmZmd3dn/+/uAAAAiJiJiJiJh4d4h4d47t7dAAAAYlI1YlI1UEAEAFAFHU3EAAAAgIAIMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBABECACIDADMEAEQBABAAAAAAAAAAAAAAAAAAAAEwNQBTUTMSECICACIBAxAAAAAAAAAAAAAAAAAAAAIDADMDADMDATMSFSJSUCAAAAAAAAAAAAAAAAAAAAIDADMDADMCACICACICACAAAAAAAAAAAAAAAAAAAAQCAyIyNCJDRjNjZDNEQEAAAAAAAAAAAAAAAAAAAAMiIyIyMyIzNTNTUjMjIjAAAAAAAAAAAAAAAAAAAA1eXu6/v//Pzv6+vfJCQiRCVCRSRCVCRSAAAAAAAAAAAAAAAAAAAAABABABABABAAAAAAAAAA///v3v7////////v////7//////////f///f3f3f++/7//+r7P6s2up82d2Z2dk5+9/b/f2L/v++6/uuVCWkqlp0QCRAdEQwBCBENASERSSlikqlVSVVpVWlrHr8r6/8STSpekrZS4SbOUnbrqreja3+W6W7q1vrAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1wegrQ2gpwfQIRIhIhIhIhEh+/vOz//Py/v/dSdydydyZyViAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAywugrg5wewvAIhIhIhIhIhIh/v7f3/+/vPz/mDiTiDiDeDhzAAAAAAAAAAAAAAAAAAAAERERERERERAAAAAAAAAAz+zfnc3v/+//7////+///////u/+///O7O6MyOic/v/e7f2u2+2bmdlrhZhlxoY1+8/b/f2L///////fczeDqHhjMDNAZDQwBDBENASESDSoikrYhzi324uni2jbrY3rRTSVaUmVS4RrNkbLr9rfja3/vqv+37/+AAAAAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAArQ3Q3Q3Q1gagEAEQEQEQEQAQ7v7////v7f3vZydidydyZydiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AywvQ3Q3QIRIhIhIhIhEh/////v7/////iDeDhziDiDiDAAAAAAAAAAAAAAAAAAAAABABABABABAAAAAAAAAA////3//v//+/6/vv////7//////////f///f3f3fu+t757dL+++72/t72d2Z2dk5+9/b/f2L////7//fMzMjQjJzMDNAdDQwBDBENASESDSoikrYgzjD3IxDK3J7RyfrSTS5e0vZS4SbOUnbr9rfja3/y0z738/rAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA/g7Q3AwgLw/wMxMxMxMxQxNB/////v7f3///qimieSZyhiqCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AzAzQ3Q3Q3QEAEQEQEQEQAQ/v7v7///////ZzZjZjdjdzdzAAAAAAAAAAAAAAAAAAAAABABABAREBAAAAAAAAAA///vzv7////////////////f///v3v6///+/u/vP///////f7f6tyuqNuMuIuLgo6b6p2upp/t/+///elDm025uEQDRAhEQgBDBEJARkSTSZaUnZmTnZ3Z3ZvYv937/9SCSoikrISWSJKEi5ntmuapre393/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvQ3g6wvAzQ2wMhMxIxMhMxIx7////f3v7//viCiCiCiCiCiCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvg7w+gowPAywMhMxMxIxMhIx3////v7v7v7fmSiSiCeChymCAAAAAAAAAAAAAAAAAAAAABAREREREBAAAAAAAAAA7+7/z+///+///////+/////v++/b7f1rvuuOaLjO/v/+//++/f+tyvqNh8gnYoI32G2469t4/e/d/f2NdCekunqEQCRAhEQwAyAzMwNzNyNndjaHdyeXiXm3rYr9v6/9RzSnikrHOHMoMjJobYa9e2vtnrnejZ3+AAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA1ASwuwvQ3Q3QIRIhIhIhIhEh+PjPzv7/////VzZTdjdzdzdzYDADMFAFUEAEQGAGYCACIGAGAAAAAAAAAAAAAAAAAAAAAAAAAQBBFAQxEAEQMREAAAAQAQFABABkRgZkQARQZUUQEgFCNBQyRjRGFERGURVhZlYBZmY2Q2M2FEE0AxNkMxNDNDRDMBMwQzMAAhAyAwMyIhJCNCRiIxIzYyMzRkRGNEQ2MQNBRDQRNjNmBjZmRGQ0M0NEMjMyYzMCgIAIgIAIgHAHcKAKoIAIgIAIAAAAAAAAAAAAAAAAAAAAAAAAzcydmcm93s3evd3O6s7KzOyarMqcmamczMycmcmc2827u9uLmLlolpZYlplmlpYmlZmFmJhVyZzJzMyZYhZihmZSIBIgUiIgAhAiIgJSJhJmViaWZhaWmWmGaFa4i2u4JiJmViaWJVJlJiaVaZaJWGiZm4nLnJzLAAAAAAAADwAPAAAP8A8AAPAAAAAAAAAgAAAAIAAAAADADAxwCAAoAgIIAAAAIAAAAyAzAwMDAAAAAAAAAAAwcwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAQFwOAPIfDwIAAAgAgIAAwADAAAjAAAwAwMAEHEAABAAAAAAAAAADgAOAAAO4A4AAOAAAACwCwtwAAAQcQEAAAAAAAAgAwADAAADEAEAcBAAs3uDCLgDAAAAAAAAAAAwIwMAAAAAAAAAAAAAAAAAAAAQAQEAAAAAAAAgMwMDIDADAAAAAAAAAwADAABzEAGACBgAACAAAAAA",garden:"dnZndnZn3d3tAAAAdnZndnZnsLALsMAMuam6AAAA4NAN0MAM7f3//////////////////////////////+/u7s7czAzAywsAAAAACwuwuwuwywvAuwCwAAAAsAyw3AvQ7/7/z+//8P/w///wD/D//w///v/+///O7v4eweHO/v/+///O///fzf2vE8EzwxMz/c/9//+9///v/v7PMTPRzT2hETERoRExETERMRGxEzHTvR3DMzMTwTHD363/z9//EzHTrR3DHbE9MxPN383/v9//HsHuzh7+////3//////v/v6v///frf3v///v7v7f///v3v7f4K4A8OAA8P+w2/sQ69672+uL7N4M4OAc0O0AoNAAEzEDABATMzNjFjaDMzNjhjYTMjMCEDACITIhAiIBABAAAADwa4a7G2vbbBa8i2vcAAAAEADgIAIAACCgDbANAAD9373//9///r/+///+4L4A8OAAALAgAgIA///////vAPAAAAAQIgISASFCAAAA8AAQ///////vtou267sWY4YzE2NDNoM2QzMWa4a7G2vru4v777/rsBvw77/wMkMCEDACMBMQQTEAv+sPELD//+//7///YHAHsNANzMy8AAAA4PAP0NANYGAGcIAIubmbAAAA4OAO8PAPABABAAAAICACAAAAAAAAAAAAAAAAAAAAMDADAAAAAAAAAAAAAAAAAAAAICACAAAAAAAAAAAAcIAIcFAFqamqAAAA8OAO8PAPwMAMcGAGysq8AAAA4OAO4NANcIAIcGAGyrqrAAAAYGAGcIAI8PAP8PAP8PAP8PAP////////VVVVVVVVYCACMGAGj4/4AAAAcHAHAAAAcHAHcGAG7///AAAAYFAFYEAEUFAFYIAIv7/7AAAAgIAIEFAFztzOjMze7t7u3u7e697L3Oybu9ubmbmLvNucibmM7N7M3OyMydxphsZJlIk0g5MElIlklpYUyJyo2so4IAJghiZAAAAAQAAAAAAAAAAQAQAxEwMxEgFiNhaCaUbJjGzZBABkRgaEBBA0AwOEODNoFjaYbIasOmrcztyuasre7t7u3u7e6t662+uKq9qLiKhbvNt8V7ds7N7M3OyMqdppZqY5cmciUnIChFhUhYUUtoum2ro2IAJghiYwAAAAMAAAAAAAAAAQAQAhEgIxEgFiNhaCaTbJjGzZAgBiNgZiBBAkAgJUJjJWFSWGbIasOmrc3t2uatre7t7u3u7O6t6qyup6qtp6d6dardp9V6dt7M7M3OyMqdpZZaU5cmciUnICdFdUdXUUpnqWyak2IAJghiYwAAAAMAAAAAAAAAAQAQAhEgIxEgFiNhaCaTbJjGzZAgBSNQViBBAkAgJUJjJWFSV2bIacOWnM3t2uatre7t7u3u7O6d6pyup5m9l7d5drvdttZrZt7M7M3OycqdppZqY5YmYiYmICc2dDdHQDpnqWyalmMANgljYwAAAAMAAAAAAAAAAAAwAjAgJjMwODaDiTaTbJnGzZAgBiNgZiAwAjAgJjJmJGBCR2jJicaYnMgEAEQHAHr8/8AAAAgHAHYBABz9zPnMzf/d/t3v7d2d2529t5mdlZdZVpnNmMaJic7N7M3OyMydxplsY5hJg0Y4MEU2Uzc1MTtnu227tGIAJghiYwAAAAMAAAAAAAAAAQAQAhEgJBEgFiRhaCaTbJjGzZBABkNgaUAxAzAwNjJkI2EyN2bIa8S2vcztyuesre7d7t3u7d2d2529t5mdlpdpZZnNlsVpZ87N7M3OyMqdppdqY5YnYSUWECY1ZTdWUDtnum2rpGIAJghiYwAAAAMAAAAAAAAAAAAgAiAgJCIgJiRiaCaTbJjGzZAgBiNgZyAwATAQFTJkJWBSV2bIasSmrcz9yvesrf/9//3//f+t+62/uKqtpqhqZarNpsVqZ8/N/M3PyMqdpZdaU5YnYSUWECY1ZDhGQTt4un2rpHIAJghiYwAAAAMAAAAAAAAAAQAQAxEwNBEgFyRxeCaTbJjGzZAgBSNQVyAxATAQFTN0NHFDSHfIesSnrc392vetrf/t/+3//e69672+ubutuKmLhqrdptZqZ9/N/M3PyMqdppdqY5YnYSYWECg2hjloYjupu627t6MANghjYwAAAAMAAAAAAAAAAgAwAzIwNzMwODeDiDaTbJjGzZAgBiNgZyAyATAQFjOnNqJjaajIi8e4vcgIAIgFAF/v7/AAAAgJAJcHAHveuterq93+3vvt7//+/////f/O/M3PyMy+yLiMh77f7NvOyNqbpZdaVJg3gzg4MDxoyW2ck2+t/a/f1qIAJghiZAAAAAQAAAAAAAAAAwAgBiNgZiIgJyZyeCaUbJjGy5AwBTRQVzBjA2AwOGamaaOWnafYfdbX39zuy+W8ve7+7/3+///+/////f/O/M3PyMzOxshsZc/f/N3PyNudtpVrZJYVYhgmIBxoyW2ck2+t/a/f1qIAJghiZAAAAAQAAAAAAAAAAwAgBSNQViIgJyZyeCaUbJjGzZAQBhRgZRBjAmAgKGWmWaOVnafYfdbX393+2/a9vf/+//3////+/////f/e/N3PyN3e19h9dt/f/N3PyNuttqZrZKcmcignICxoyW2ck2+t/a/f1qIAJghiZAAAAAQAAAAAAAAAAwAgBiNgZiIgJyZyeCakbKjGzaAgBiRgZiBjAmAgKGamaaOWnafYfdbX393/2/a9vf////3//////////f/f/N3PyN3f19h9dt/f/N3PyduttqZrZKcmcignICxoyW2ck2/N/c/f2cQARglkZAAAAAQAAAAAAAAAAwBABkNgaURASUmUmUakbKnGzaAgBiRgZiBjAmAgKGbJacOWncnZndnZ39YIAIYIAI///vAAAAkIAIgIAI3/3PnNzf////3//////////f/f/N3Pyd3f2dmdmd/f/N3PyNytxqlsZKlJk0k5MExpyW2ck2+t/a/f1qIAJghiZAAAAAQAAAAAAAAAAwAgBiNgZiIgJyZyeCakbKjGzaBABkRgaUBjA2AwOWamaaOWnafYfdbX393/2/a9vf////3//v////7//f/f/N3PyN3f19h9dt/e/N3PyNuttqZrZKcmcignICxoyW2ck2+t/a7f1qIAJghiZAAAAAQAAAAAAAAAAwAgBSNQViIgJyZyeCakbKjGzaAgBiRgZiBjAmAgKGWmWaOVnafYfdbX3t3/2/a9vf///v3v7v////7//f/f/N3PyN3f19h9dt7O682+t8udtpZrZJcmcignICxoyW2ck2+t/K7PxqIAJgdiZAAAAAQAAAAAAAAAAwAgBiNgZiIgJyZydyaUa5e2vZAgBiRgZiBjAmAgKGamaaOWnafHfMbHzs3v2+a9vO7/7vzu7v////7//f/f/N3PyN3f19h9dt7O68y+uMuctpZrY5cmcignICxoyW2clG/N/M7PycMANQhTUwAAAAMAAAAAAAAABABABkRgaUQwSTmUmDWTW5i1vJAgBiNgZiBkAmAgKGbJacSWncnInMnJzsgIAIgHAHcGAGYEAEQEAEQFAFUHAHcGAGYHAHcIAI/////////v7/////////AAAAAAAAAAAAAAAAAAAAgIAIgIAIgHAHcGAWYVEVUWEGYJAJkIAIgIAIgIAI////////////////////AAAAAAAAAAAAAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAywvg7g7g7g7AIRIhIhIhIhEh7Pz////////vhziDmDmTiTeDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzg7g7g7Q2wvAMhMxMxMxMxIx7////////f3vmCmSmSmSiSiCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3Q3Q3QIQIgIgIgIgEg////////////eCdyhyiCiCiCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3AzQ3QIQIgIgIgIgEg////////////iDiDiDeDdzhzABABEBABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////3//////////v///v7v7f////3//f///f3f3f/e/t/v7N/f+t2vp92N2I2Ngo+t+62/t66d6p6up5YxaTyWlzMBMwczMgAhAyIwNyIxJjdiZzNhOGeDjGnXntzp79OCOoejrYOnOKKDjaaXa5e2vZjciteortAAAAAAAAABABEBABEAAAAAAAAAAAAAAAAAAAAAAA7+7vzu7//+///////e/9///d2u2q2tp6ruqOeKjO///////f7f6dyel9hshGdIQmpnrG3Kx2/9/////fgyij2opzMCMwczMgAyAjIgJzOCOoejrYiCjY3Y3YrXr936/9NiOWeTnGJnJGJCR2r9rPfKzf393/39//",foresta:"BARABARQBQVQBQVQBQVAAAAAAAAAAAAAAAAAAAAAyQng7g7g7g7AMxMxMxMxMxMx3e3////////fiBiBqBqhihiBAgJQBQVQBQVQBQUwAwMgAAAAAAAAAAAAAAAAAAAAnQ3Q3Q2gpweQIgIgIgIgIgIgvv7////f2uq+hyiCiCeCZydiBQUwAxNBFBRBFARQBQVQAAAAAQEQEAAAAAAAAAAA+wuwuwvQ3w/wRBNBQxRBRBRB///v7f3/////iiiCiCmCmSqSBQVQBQVABAQQAQEwAwNQAAAAAAAAAAAAAAAAAAAA3Q3AyAiAiwvQEAEQEQEQEQAQ/////OyOi+v/ZjZjVjVTRTZD",forestb:"BQUwAwNQBQVgBgZQBQVQIiIiIiIiIiAAAAAAAAAA///////v////7////////////////////////////P/M7Pyc+e+p+vp5+v+q+vpq/f/9//+t///v/v7fRVSFmEh1UVVhdlZhFlF2ZxemaFbYrW3YhFiE2IiUiXjJnIzpamaqemr6faetanr9393/r9//jJjs3o78AwNQBQVQBQUwAwMwAwMwAAAAAAAAAAAAAAAAAAAAvg7g7g6gpgawMhMxMxMxMxIx7//////Py/vviSmCmSiSaCliBgZgBgZQBRVBFARABARgERERERERERAAAAAAAAAA7/7/z+///////////v/+///e7f692+ut3v2+q9vO///////v/v++y/ueuMtYpbU4tqt217dW/N/8///slUnF7JyVUUVRlVUxFUE1MxNVWUWZWVnpmUnp7p7pzpz+78/+WDW4m1vINlNWNTWmnOl8V5fc7+7/7+//BQVABAQwAwNABARQBQVQAAAAAAAAAAAAAAAAAAAA2wtweAjQ3Q3QIQIgIgIgIgEg/Py+uurv7///dyZydihyeCdyBARABARABAQwAwNABARAAAAQEQEAAAAAAAAAAAAAnJmMiJiczZytmsrN2p26y9uKqZp5h6eJmZmJiJiJq8qLmKibiZhZhYVJhYhlhoYFdod2h3dGtouGyLhmUQVhllZBEAEQQREAAQARAQFBFAFURRVkRQSVaUmVaUaJmGiZFQFVRRWFFkFmBhaGVmV2R1eGm5mLaJjL",school:"UFAFUFAFAAAAAAAAIFAFUFAF////////////epqp7Ozu////QDADQEAEAAAAAAAAQEAEQTED7Bwh7u7ufw/wdXU37e3eM2N2ADAzAAAAAAAAAAAAERERQzMjZCQiAAAABARgAAAAVZVpREQ0dAQQESEiCAiQAAAAqLiLQ0NEZQUAEUE0CAiAAAAAp7ebMzMzIAAwAEAEBwdgIyMykYEYJCQyZgYwAFAFBgZgM0M0t9etRDRDdwcQEVFFBgZgNEQ0y8vMNDRDZwcAIlJlBgZQQ0M07OzOIzNDV2dWZZVZlXVHdAQAAAAAAAAAAGB2ZwcAABAhElJ13u7u7+/+/+/+/u7e3u7eMxExARABEBERERIRMhMx8PAP8PAP8LALsPAP////////AAAAAAAA////////////zAwA/////u7udnZndnZn3Nz9AAAAdnZndnZncHAHEFAFvc3sAAAAcFAFIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///u7P7M7Oycz/yvmsq///+/u/u//u/e/f2+2/2LuNhbtbtVtbUFp7pHlKQnxpzG7Mx2UAWAuFhQAAAAUAAAAAAAAAAgBAA0IwN0RQS1e0u1i1jbvY37BQCFWAi1ByBXBQW3NnNGJDSWvrvOfLzusqIaoYEYgVElUmImYqIqorIrAAAAAAAAAAAAAAAAAAAAAAAAztzOnMz+7t7u/u7O6t7KzOyKqdpZhaVpnNl8Z5ec7c7d/e29yvyKmMh6dpdGZHQWU2VThVUjyIzIzMyIYyaDuGhzMCMwczMQASAREQEhFSFFJBSFViWmilq2injavY36NhOGeDiWEyFDFBRjSIRYJUWIrbrNjKzNwsIswpIZkVElUlIlUpIpksIsAAAAAAAAAAAAAAAAAAAAAAAAvtvOnLzu7t7u7u7u6t7K7Ox6qdpZdaVZm9l7V5eb7u7e7e2+y+x7l8drdZc1U3MlU1VDdFQjyXzJ7MyJYzaDuGhjMDMwYzMgATARIQEhFjFWJRWGZjamimq2i2jbvY3rNSN1ZzeVEyEzIxNTWYVJJFR5rrrOjKzu",clinic:"UFAFUFAFAAAAAAAAUEAEUFAF////////////moqo/+/u////YwMAAHAnAQEQIiIi5ORORkZkhwcAAHCHBwdwIzMz29utVVVVBAQgAJBpCQmAAAAAxQVwZUVEdAQAAgIgCAiQAAAAB5d5Q1NVQAAAAEAEAAAAAAAAQFAFYGAGmAgAALC7DQ3QQjIj3NzNVVVVdnZndnZn7u7eAAAAdnZndnZnAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA797fve3//9//////+9/r/v6rutt6p7dartqeWam+///f/f3P3P2MuNhclrk2U5MWc1dzp3cz7K7s/u7McReByHhREBEQUREQABAAEAAwBxB3NwfHdxfHzHzHjFjczY38FhGGWBi2AzAzEwNTfMd8N3esz8zvzs7/hkYUpqZqi0u0AAAAp6d6EGBGiFg1qama36/qAAAAqamaEWFm",fire:"UAAAUFAFAAAAAAAAQEAEUFAF/494/////4/4eIho///v////gCACAJAJCAiAAAAAwMAMUEAEcAAAEHAHCAhwAAAAwNANMFAFYGAGYFAFAAAAAAAAUGAGYGAG////////////u7vb////////eIiYeYmIMzMjaVmV/v7/////t3dHU7N7f2/mAAAAuLiLAAAAqHh3iLirna3KAAAAtKRaEREBy0sEYMC8r6/6ISESzMzMEREBdnZndnZn3u7+AAAAdnZndnZnoKAKoKAKoGAGYGAGYJAJkKAK7u7u7u7u7u7uAAAAAAAAAAAA",library:"AFAFUAAAAAAAAAAAAAAAUFAFgIAIgHAHyMjcAAAAQGAGgIAIBQVQBQUAAAAAAAAAAAAAAABgBgZABARQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgJABAQAAAAAAAAAAAAAAAAgAgJABAQgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgJABAQgAgIAAAAAAAAAAAAQAQEwAwMgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABARQBQUQAQEAAAAAAAAAAAAQAQEwAwNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQVgBgZQBQUAAAAAAAAAAAAgAgJABARQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////moqo/////////////////v7v/v7vDw/wdpZ52/vvBgZgACAyABARAAAAAAAAVmZGVUVUERERAAAAAAAAAAAAZnZXVlZVEQEAEgIQAAAAAAAAZXVXVVVVIQEAIgIQAAAAAAAAZnZXRERUZGRGQ3NXnKzaAAAAhoZoEAAAZEQ0Q0M0vLzbAAAAhYVYISESdnZndnZn3e3uAAAAdnZndnZnAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AxweAjQ3Q3QAAAAAAAAAAAA//+MiNj+////NCMyUyRSVCRSyMiMyKh6p2dGZHRHdLR7t8eMAAAAAAAAAAAAAAAAAAAAAAAA393frd3//t/+///u6t7K7OyKqtpqhqZ6rdqdeamt/u/e/f2+2/2LqNh7l6lXdZU3ZHZUhWU0yozq7s6qczeDuHhzMDMwczMwAjAiMgIyJzJ3Nyendze3q3u3i3jbvY37NzOHeDinJDJUNSV0eqdaNXWKvrvurr7u",museum:"gIAIgHAH2NiNAAAAIEAEgIAIBwdwBgZwAAAAAAAAAwNABgZgBARQBQUgAhIBEAAAAABABARwBwdABARAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgZQBQUgAgIAAAAAAAAQAQFABARQBQVgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwdABAQgAhIBEBABEBAREQFABARgBgZwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgZQBQUgAhIBEBABEBAREQFABARgBgZgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgZABAQgAgIAAAAAAAAAAAAwAwNgBgZgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQVABARgBgYgAgIAAAAAAAAwAwNwBwdQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/29md3d3Zvb/////////////////////////qamq////////vvsOALAO7/7/D+///////////v/u/v6e6/4LkOAL+v8KAPAaAAAAAAAwAwAjkgJT4J7A/OwA/v/+//+eNUMFEDA1VUVFNFRVU0UzU1MDMkMCADCSI0IDkCATADAAEAAAQ1QDMEADMAMgUjKQDpDODAz+ChD6nw/6IBABMDADqqrKAAAAUFAFAAAAUgIAADAjCwvAAAAAhXVXAAAAMAAAAFAFinq3AAAAhoZoAAAAMhIRETEzAAAAAAAAAAAAZmZmAhIxAAAQAAAAAAAAJQUARjZTAQEAEwMAAAAAAAAAADBTNDRTdnZndnZn7OzeAAAAdnZndnZnAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///u7f696+ut3/3PrNy///+/u/u//e/d/f292/2LuNhbtbtVtbUFx7x3p8c3t6un6rpnQASAuEhQAAAAUAAAAAAAAAAwAwAzMwNjNAOUaTm0i1jbvY37BQCFWAi1BzBXBQW3N2N3NzennbmtaprtAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA393frd3//t/+///+697b/e2LuttqhrZ6rdqNeKit///f/f2/2/2LqNhbhag1c4MFZHZ0h2c03I3s/t68UAWAuFhQAAAAUAAAAAAAAAAwBQB1Nwe1VQW1u1u1i1jbvY37BQCFWAilBDA0AwN0fLd8N3eMv7vvvr7/",hall:"dnZndnZn////AAAAdnZndnZnZmZmZmZWAAAAAAAARVVVZmZm0OBe0+Mu7u7uAAAAcHAHd3d39+du5mYWYQEAAAAAABABEKAqovJ/9/d/qXl3dnZXVnaXmnqnAAAAAAAAAAAAAAAA9+du5nYXcREBEAAAABABEGAmYvJv9vZ/mXmHhnZHRnZ3eXmXAAAAAAAAAAAAAAAA9uZe5WUWYREBEBABEBABEFAlUvJv9vZvmXl3dXU3NXV3eXmXAAAAAAAAAAAAAAAA9vZf9aUaoQEAAAAAACACIFAlUvJf9fVvqoqYlYU4NYWIiYmoAAAAAAAAAAAAAAAA////qKia////////////////4OCu6vrf/f3f/f3P/Oyu6uoO4OCu6vrf/f3f/f3P/Oyu6uoOuwuwvAywuwvAygqwuwuwugqwIiMiMyMyEyESESISMiIyIiIi////////8P/w///wD/D//w/////////v///v7v7////////v/f8N8PAN4P4A4OAQ8O/Q/f0A////////ARAB4AABEhESARESIRIRESEBEBEAABDwABDg/g7gDQD97w/9EBEAABDwEAEAEBDgD/DfDQ3/7+7//+//8NAN0PAP8PAP8PAP////////MzMzMzMz////////APD/AMDM////////YxMRAHBnCQmAAQEQqLibdlZVMgIAEWFWCQlwAQEQyLiLZXVndSUiQwMAABBhAQEQAJBpZWVmZQUAABAhBgaAAQEQqbmbdnZnZQUQAICYBwdwVFQ16+vOZ0dUMgIAAIBoBgZgVDRD7f3PRlZlhhYhIwMAAABgJEQ0AOB+VlZ1dwcAAEA0BgZgQ1NF+OjeVmZm////////////q5vJ////////ZUVERFRVbV3FAAAAdmZmAAAAloZohmZGZHRXdZVplmZGZFRFVFRFVFRVVXVndnZndmZmZmZWZYVohpZp/w/w/w/w/Q3w/g7g7g7g7Azg7g7wAAAAAAAAAAAAAAAAAAAAAAAAAAAAl4dohoZohnZXdZVplmZGZGRWZWVWZXVXdYV4h3dXdWVGZIRohoZohpZ5/w/w/w/w/w/g7g7w/g7g7Q3w/w/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAwMAMwMAMwMAMwNAN0MAMwMAM////////////AAAAAAAAAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzAygqAjQ3Q3AEAAQEAEQAQAA7/+uq+vv7//vViVSZSdidyZyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzQ3AyQmQnAzAEAEQEQAQEAAQ7//v6uqur//vZydiZyViZSdiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2AiwvAzQ3Q3QEAEQEQEQEQAQ/Ozf3v7/////ZjZjZjdjdzZzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3AywuQnQEAEQEQEQEQAQ/////v7f3Pz/ZididydyZyZiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AzAxwewvQEAEQEQEQEQAQ///v7//Ozf3/dzdzZzZjZjdjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AyQmQnAzQ3QEAEQAQEAEQAQ/v7Pz//v7///ZjdjZzdjZzZjwIAIgLALsOAO4MAM/u7u7u7+AAAAAAAAiIh47e3e7s7MM0NEyqqqqbmr4GAGYBABELALsOAOqqqamqqqAAAAAAAAdwcAqKiKqgoAIiIi7OzOARER4IAIgAAAAHAHcOAOqIiYmIioAAAAAAAAmZmZd3d3mJipM0NE7d3NEhIRwNAN0LALsJAJkMAM7v7////vAAAAAAAA7e3emZmJ/v7/ImJmy9u927urkrJrtpZplnZHdIRIhLQLsJApAAAAAAAAAAAAAAAAAAAAAAAA392/u9vv/9//7//v/d/d7f2t3N2cqdmczdydmcm9/u/e7f2uuut6t7dqlrlmlpYWlZl1p5dF2q3K7Nyacydzp3djMCMwYzMQAiAiEgJCJiJmRiaWZyanmmqnemfarX3qNhN2Zze2JUJlFiaVapZ6R2eqrqrOnKzupbULsKAKoJBplqZqpoZohqZaAAAAAAAAAAAAAAAAAAAAAAAAzfytmsq93/3/v9/////////v/f/N7Pyt3P2sqtqc/f/NvPytqrpqlqZqpppWpaUmyKyo6spo++/b/f27YiaCqGhiICIgYiIgAyAzIwNjNiN2Zze2ZiamumqmimjKrIy6JiJmZiaWOGNYJTWoe7eranrrrardva39ZJRZlaV6p6eKqKhqppZZlWVGAAAAAAAAAAAAAAAAAAAAAAAA3O2MmNiczey9m8vd3u3u3t7e7u7O3Oyu7e6tquqdvNtslrachZhFlIQ1p5pnpqYnx6yn2spn7N7c3e2sUhVSlVUyIBIgMiIgAhAiIgJiJxKHaCindReVqXmVVTVlllaVJyJHNCSXJ2JnJianjKisaorcnJncrZ3c",hospital:"dnZndnZn3NzdAAAAdnZndnZn8PAP8PAP////AAAA8PAP8PAP8PAP8PAP////AAAA8PAP8PAP4AAA8OAOvy/yAAAA4PAPcNAN8PAPAOAOP6/6AAAA8OAO4GAGEgIAAAAAAQEQAAAAVXVnIQEAAAAAACAiAgIgAAAAZmZWESESAEA0AEBEACACAAAARAQAZgYQABARAAAAIDADAAAAAAAAh3dnAAAAEgIAMCACAAAAAAAAhoZ4RAQAQwMAEAAwAAAAAKCKEWFWMwMAAAAAAgIgAAAAZXVnIRERAAAAABARAgIQAAAAdlZVAREREgIQAAAAAAAAMjIzVmZ2IgIAAAAAADAzAAAAMzMjZlZlEiIiAFBVAFBFACACMiJCNAQAdwcQACAiAAAAIDADJCRCAAAAmYmIAAAAIgIAMCACJCQyAAAAqJiZRQUARAQAEAAwI0M0AKCqEYF4MwMAAAAAAAAAQ0M0VmZ2IhIhAAAAARERAAAAQjIjZ1dVAREhIBABAGAGGRmRMEAkhIRYUUEEMAAAAGAmGBiRUjIThYVYYWEmAEBUAGA2GCgCMQFAkwMAd1cFABAhAAAAIBABBARAAAAAqpqZAAAAIgIAEBABBARAAAAAqqqqMxMBRAQAABCBA0MUAKC6QICIUgIAABABGBiRQVEllIRYYlIFUAAAADADGAiAQTEThoZIUGAWZRURAJCZCQmQEAAA28useGhmdgYAAHCHCQmQAAAA2tqteHiHADAzInJnCQkAAAAg2wsAeGhmAAAQAAAAAAAABAQwAAAAmoqYAAAAEQEAAAAQBARAAAAAiYmYdiYiRAQAAACQAgIAAODOZ3d3hwcAAFBFCAiQAAAA28u8eHiHiAgAEVFFCAiAABAB2tq9ZnaHZgYQAKCqCAiAQjIj7u7uZ0dUZgYAAJCJCAiAMjIz7e3eV1d1ABAxEYF4CAgAIgIg7g4AVkZkAAAAAAAAAAAABAQwAAAAaGh2AAAAEQEAAAAABARAAAAAaGh2hhYhIwMAAABwAiIiAPDvVkZkhwcAAFBVBweAMjIj7e3uV2d2iAgAAXFXCAiAIzMj7e3uRlZ1dQUAAGBWCQmQEhIhusqsd3dnZQUAAGBmCQmQEhIhysq8d3dnhwcAAIB4CAiAc2NG7v7vVmZmeAgAAJCJCAiAc2NG/u7eVmZmmQkAAJCJCAiAgIAI////QEAEmAgAAICICQmQgIAI////U0M0t6eKqKiKqMicydmd2amKqKiKqLh7t6eKqKiKqMicydmd2amKqKiKqLh7////////////////////////////M0M0M0M0M0M0M0M0Q0RERERENEM0gJAJkJAJ////IiIikIAIgIAIkJAJgJAJ////IiIigIAIkIAIgHAHgHAH////ISEicHAHcHAHIxMhAQEAWVmFVFRFh3d3AAAAEAAAAAAAAAAAAAAAU1M1AAAAplYFUKBqy8usAAAAFARAcHAHmUlERKSKy8usAAAABARQd3dndnZXdYVYzd3dERERl5d5lZVpAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAtwfQ3Q3Q3Q2wEAEQEQEQEQAQyKju7//////NVjZTZjdjZzZjAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArQ3Q3Q3AxwegEAEQEQEQEQAQv//////u57e8ZydidyZyZidiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q2QmgrQ3Q3QEAEQEQEQEQAQ//+/vPz/////ZzZjZjZjdjdzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q2wugrQ3QEAEQEQEQEQAQ/////PzOzv7/dydydyZyZidiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q2wsACwvQ3QEAEQAQEAEQAQ///f3f3f3///dzZzZjdjZzdjAAAAAAAAaVmVAAAAQFAFAAAA",univ:"dnZndnZn/v7/AAAAdnZndnZnMFAFUDADAAAAAAAAAAAAUFAF////vGxmVfX///+fn///r/+vYFAFUGAGAAAAAAAAYGAGUFAF////////3SvS2y3SoaEKoJAJkIAIgHAHcHAHcGAGYJAJkIAIgKAKoKAa////////////////////IiIiIiIiIiIiIiIiIiIiMEAEUFAFAAAAAAAAUFAFEFAF/7/raLi7////0LDr7b//////UFAFIDADAAAAAAAAUFAFUBAB////u1uFr///378bHb//////VCQiAEA0BQVwAAAAMmJWVEQ0MhIRADAzBwdgAAAAdYVoZVVVIRERIlJFBwcAAAAAhgYAMlJVAAAAAAAAAQEgAAAAAAAAM0M0UyMiAAAQARFhAAAAAHBXVDQzQgIQASEiBgZgAAAAhoZoZVVFQwMAIkI0BgZAAAAAZDQjRFRFRRUxADBTAQEgRFRFNIR4VTVTNAQQAUFEBAQwVEREqLiLZlZlAQEQElJlAgIARCQyqQkAFFRVAAAAAAAAAAAAMyMyAAAAJCRCVBQhAQEQAAAwI0NEALCbRSUyMwMQASEyAwMwREREuamaZlZVNQUAE1NVAwMQRDRDZiZCRFRVZmZWRFRVITFDAAAAMjIjERERVEQ0hWVGVBQRAAAAIkJEIRERdFRFVXVnAEBEAAAAMmJGMzMjdmZWRGRWVRURAAAAREREQzMTp3dndnZnEEBEAAAAIlI1IzMzdnZnh6d6ZhYRAAAAQzMzIkI0mKh6dmZWAFBFAAAAAEA0M0NEVXVnuJhpZhYBAAAAIgIQMmJGRXVnVEQ0AEBEAAAAAHBXRERERFRVdlZlVQUAAAAAdQUAMlJFqYl4NERUAAAAQ0M0MyNCEhIhRTVDiKh6EQEAREREMyNCEhIRmIhoVlZlAAAAM0NEM1NlNCQyZlZltqaKEQEAM1NFRCRCNDRD27urZmZ2AAAQQ0NEIkJUIxMxZmZ22tq9EQEARERENBQxIjJj3NytZlZlABABRDRDATFDMyNCVlZl68u8EQEAREREMwMQM0NkuKiaRTVDACAiM0NEAICIRCRCJERUyMh8EQEARDQzdwcAM0NkYDADQGAGp6daAAAAUGAGABABQEAEQDADuqqqAAAAQDADUFAFcGAGYEAEQDADMFAFUHAHcGAGYGAGYEAEQDADMEAEQFAFUHAH7AzAzAzQ3Q3Azg7Q3Q3Q3Q3gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAvuvOnLze7+7v3u7v/u/u7v7u7O7c7e2sy+yLqMib7e7d3e2dytyKmMiKhph2p4dm162369uH7e7N7OytZmZ2l2eGYmZihmZiJmJmZiaGZmaGiGimZmaGqGiWeofanX3aZmaGiGiWZ4Z3Z2enjai9i4vtjZjNrIztAAAAACACIDADMBABEAAAERERERERERAAAAAAAAAArAygpRUQEgKgERERERERERERz/+9uck7M8POdkd0Z0VkVUZUECACIDADMDADMBABEBABERERERERERAAAAAAAAAA7+7fze3P/u++y/uO7O6siup8zOyMeMiczuyumsrOs4tTxbUj2s2KyNhapspWlaUmhZhVdYUlo3ozg6MTIQIxIyNREAEgUhIgAQAhIgIhEQExIxMREgESEREiOlNaJTXKJiKGWCjGJSJVJSWVMxNTJTVzEyEzExODAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA2AjAygogKgrQIREhERIRIhEh/Pzv7Pw7Our/ZzhjaDZjZjdjAAAAABABEBABEAAAAAAAAAAQEAAAAAAAAAAAAAAAv+vPfLzv/+//7/+v/++/q/vP/+/fzf2/+++bufl7+a/p7v6pzOx8d8d8lXl1t5cV2L2IyNhotss2o7MmUwWjqlpzMAMgcjIQAQAxEwNhEQFBZBQhFQEVIRGlrHrsrq7sJRJ1dyd1OGN4Fze4RiSGaEjGGaE5IxOpAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q2AjQ2QnAzQIRIhEhIRIhEh///f3//f3v7/dydyZydidydydGQmYmJGZKQ6o6MKoIAIgHBHAAAAAAAAAAAAAAAAAAAAAAAAvNusmrqsztyuqsq+7d7NvOzN3N2sytqsy9yrqsqbqLp4p6dop6pnlqY3pJpkpqYkp6qnyqpHycyJuMhpIhJCZCQyIBIgMiIgAxAjIgJDMxNTRTVjMhNSZTViRzR3Z0enJCJkNiaUJ0JnJianWWWpSlrJWGWIaFi4gKAKoKA6o1NFVEQUQWEGYIAIAAAAAAAAAAAAAAAAAAAAAAAAjIiMaIi8zYzdvc3d2Y3J3Nx5lYlVdZUlWIVIJFRo292rutqriLhYZYVIQ2QjIkITVCVUdVVEynzK3MyqYiZyp2dCICIgQiIQAiASEQFCJiJ2RyemZiamqmqmeEeoqnq4IxJTRSVjFEEkEhIkeqdaRXV6q6rLrKzbgEAEQEAEQGA2Y4MIgJAJkIAIAAAAAAAAAAAAAAAAAAAAAAAA3e2titqt2+27q9ubvOuMmLiczeytmsqd3e2tmtqNtptmprY2p6p3h6dHpYpllqYlpppmlqZGhJhUlYU0EhEyMxNCIBIgQiIgAhAyIwNCIhIyQyMyIRJBNCQxN0NnNjanJSJ1RyeFNkNmJjaWNDNkRjaURjRWNUWW",stadium:"dnZndnZn////AAAAdnZndnZnDAzADAzADAzADAywCwvADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzADAzAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAKoKAK+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv+vqv////////////////////////////////////////////////////////////////////////////////z8/8z8/8z8/8z7/7v8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8z8/8EBABEBABECACIBABEBABEBABEBABECACIBABEBABEBABEBABECACIBABEBABEBABEBABECACIBABEBABEREREREREREhEhIREREREREREREREREhEhIREREREREREREREREhEhIREREREREREREREREhEhIRERERwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEcwcEc/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzP/PzPDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wDw/wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhEhIhAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQAQEQsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALsLALCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwCwuwEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABEBABISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETMTETIwMgIwMwMgIwMwMgIgIgIgIgIgIwMgIwMgIgIgIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBABEBABmamqAAAAISESISESEBABEBABu6uqAAAAQEAUQEAUAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAgIgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICACICAC0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0tIt0uIu4tIt0tIt0tIt0tIt0tIt0tIt3d3d3c3czc3czc3czc3czd3d3d3d3d3d3c3czc3czc3czd3d3d3d3c3szs7czc3czc3czc3czd3d3d3dLS3SLS3CLCzCLCzCLCzCLCzSLS3SLS3SLS3CLCzCLCzCLCzSLS3SLS3CLCzCLCzCLCzCLCzCLCzSLS3SAAAAAHAHcPAP8PAP8OAO4AAAl6eqq6va26uaAAAAAAAAAAAA/////////////u7+////////APAP8PAP8PAP8IAIgAAAAAAAe6vKzKyqp6d6AAAAAAAAAAAA////////////7u7+////////8IAIgAAAAAAAAPAP8PAP8PAPy7uLiLi7vLzLAAAAAAAAAAAA////////////////////////8PAP8OAO4AAAAAAAAHAHcPAPzc3MyMiMi8vMAAAAAAAAAAAA////////////7//v////////HBzBHByxGxuxGxvBHBzBHBzBHByxGxuxGxvBHBzBHBzBHByxGxuxGxvBHBzBHBzBHByxGxuxGxvBHBzBISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESISESsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIrsrIr+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/+/u/////////////////////////////////////////////////////////////////////////////////z8/8z7/7v7/7v8/8z8/8z8/8z7/7v7/7v8/8z8/8z8/8z7/7v7/7v8/8z8/8z8/8z7/7v7/7v8/8z8/82PjP/NyN2IhYhdWN////////MzMzEzMT+/vP/KxKpKRKpPS/////////IiIiIiIi/Nxt1oZYhdV91/fP////////ERIREhER+6tKpKRKpPS/+/u/////////IiIiIiIi2IhYhdWN2PjP/NyN////////IzMjMzMzpKRKpPS/+/vP/KxK////////MzMzMzMzhdWN2PjP/NyN2IhY////////IiIiIiIipPS/+/vP/KxKpKRK7u7u7u7uMzMzMzMzyJhZlTUDMCACIIBYhbWLuMiMAAAAAAAAAAAAAAAAAAAAAAAA797fve3//d/9///N2t2aydlaq9p7V6eLvtuuirq++8/b/f2b2/2LuNh7p7pnhqYnc4cjUnITklmCyJhCQwSDmEhzMAMwczMgAAAgIgIQAgACEABCJAJ0RyeUi3jbnY37NyOHeDi3IxJjJiaDAkAiEgJSe5eLSHjLyJhZlRUBEAAAAEA0Q5NplsaMAAAAAAAAAAAAAAAAAAAAAAAA393PvNz//N/s/v68ydyZuck5mtlaNZVKrdqNSKi9677L/Oyby/yLuMh7hrg2Q4MmUkUCMFACkTlxt5cxQwSDmEhzMAMwczMgAAAgIgIAAQABAAAxFAF0NxeUi3jLnIz7NiOGeDi2IgIyIyNCATABAAAxe5d7N3e7yJhpliYSIQEAADATMZFplsaMAAAAAAAAAAAAAAAAAAAAAAAA383PrNz//M/s/v7Mycx5x8cZmckpEpI5ncltNpat7M7c/e2sy/yLqMh7ZqY2M2MmITIBECABcBeAyHgwQwSDqEhzMAMwczMgAAAQIQEAAwADAAAzNANkNjaki3jbrY37NiOGeDimEQExIxMxADAAAAAQbKaMOGjMyJhZlSUSIQEAABAREZFZlcWMAAAAAAAAAAAAAAAAAAAAAAAA373PrNz//L/s/v7cx7x318cnd7cXIXEnfbdtJnat7d7d/e2ty/yLqMh7ZaYlImIlESEBIBABcieS2XlCYwaDqGhzMAMwczMgAAAQIQEAAwATAQFDNgOGSDimi3jbrY37NSOFeDilEQEhIhIhEkECABAijaidSYndyJhplkY0QxMBECACIJBplsaMAAAAAAAAAAAAAAAAAAAAAAAAzrzOrMz+7b79/+/d2L2Y2dlIiLgYQYEYjLhcFYWs/d/d/f2ty/yLqMh7VaUlElIlEBEAQBAAlEmk2ppkYxaDqGhzMBMwczMgABAAIAAAAxATAQFjNhOGaDimi3jbrY37NSOFeDilAAAgIgIQFGEEABBEjaitaordyLiLuIhYhTUDMBABEJBplsaMAAAAAAAAAAAAAAAAAAAAAAAAzrzOrMz+7r7+/+/u6b6p6upZmLk4U5MojLhsJoas/+/f/f2/y/yLqMh7ZaYlImIlMSMxUzMBp1q366uHcyeDuHhzMCMwczMgASARIQEBFiFGBBSGZyanimq3i3jbvY37NSOFeDilEQEhIhIhR4Q3A0NXr7q/i6vv",opera:"dnZnZHRnHe3uAAAAdnZndmZm/////+/e7e3e7f3////////////v/u7e7e3u7t7d3T1DNFRVVTUzMyMiIiIiIlJFVMS8y+vu7v7//////x/h7h7x/x/x/h7h7h7R0hJBRBQREhKBihrh7x/xAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA8P8gAvIAAPDgDg7QD/AP0ADv////7/+v//+vqvoP7N6MCOg8IQIBACABoQoRoaEB8q+S6fkCAeAR0QEhAAAAMAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAIAAwAQCBOAgBAQABAAABAgASAQGiASCRCQnhDDAcIQHcMNNQRTUAD9DvDg7//9//////8N/g/v4AA9AzAwND7v6OCOh+UQUBQFABMEMAADAA5A6k+uoU/v/+//+uAAAAcAAAAAAAAAAAAAAAAAAQAQBBFAShEAGQqRlwAQCBeAgBAAAAAABABBAEAAAETqSuGkr+nnn+r5/+///frf3/8P/w///gDfAN4AA93/0fMdGf//+vmvqv++/L/Pxr2f1JpNQJoaoRkaEBEJFANBQABDAE4AAkAAAAYAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAIABgCQDJbAz5AQBBBAShAAAQAQGQBCBEBAQ0C2ALIADrAwMQAQEwAwMgAgJABAQwAAAAAAAAAAVmRWZGdmZ23w/g7w/w+wvQIgEgEQAQAAIA/////////f3/mCmSmSiSiCiCAwMAAAAgAgIQAQEQAQEwAAAAAAAAAAQ0RERENEM0/g6QnAzw/w/wAAAAAAMAQwBA//+/vPz/////eRZxdhdxlxmRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAREQEQAQEQAQEAAAAAAAAAAAAAAAAAABABABABABABABABABABABABABABABABABABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQvKf+VklUgIgAkIk////////AAAAAAAAp+ee6QkgAgIgAqJ6////////AAAAAAAA+LhrtgYgAgIQAfGP////////AAAAAAAA+QkgAgIgAgIgAvKf////////AAAAAAAA+AggAgIgAqJqpvaP////////AAAAAAAAlgYQAQEgAuKO6Jhp////////AAAAAAAAUgIgAmImYtJ911cl////////AAAAAAAAAQEgAqI6o7NLtAQQ////////AAAAAAAAAQEQAcFcxZUpkgIQ////////AAAAAAAAAgIgAvKP+AgQAQEg7//////vAAAAAAAAAqJ6p/ef+QkQAQEg////////AAAAAAAAAeGe6ZlplgYgAgIQ////////AAAAAAAACgqgCgqQCQmACAiQCQmQCQmQCQmQCQmACAiACAhwBwdQBQUwAwNABARgBgaACAiQCQmQCQmQCQmgCgqgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAIgIAICAiACHiHeHiHeHiHeHiHeHiHeGiGaGiGaAiACAiACAiACHiHeHiHeHiHeHiHeHiHeGiGaGiGaAiACAiAsMAMwLB7t7d7t7d7t7d7t8d8x7drtrZrtrYLsKAKoJAJkIB4h3d3d6d6p7d7t8d8x7drtsZsxrYLsLALq6vKrJy5m4u4i5u5m5u5m5vJnJy5m4u4i4u4i3unelqVWTmDOEh0R2emaoq4i5vJnJy5m5vJnKy6q6u6jY3YjY3YjY3IjIzYjY3YjY3YjY3YjX3XfX3HfGy2a1uFWEh0R0eESGimanrHfIzYjY3YjY3YjY3YjY3YGBiBGGiGaGiGaGiGaGiGaGiGaGiGaGh2ZxdxFxdhFhZRFWVGZGRGZGRmZmZ2Z2eGaGiGaGiGaBiBGBiBoaEaoaFqpqZqpqZqpqZqpqZqpqZqpqZqpqYaoaEaoaEaoaFqpqZqpqZqpqZqpqZqpqZqpqZqpqYaoaEaCgqgCjqjOjqjOjqjOjqjOjqjOjqjOjqjOgqgCgqgCgqgCjqjOjqjOjqjOjqjOjqjOjqjOjqjOgqgCgqgwMAMwMA8w8M8w8M8w8M8w8M8w8M8w8M8w8MMwLALsKAKoJA5k5M5k6M6o8M8w8M8w8M8w8M8w8MMwMAM3NzN3NzN3MzMzNzN3NzN3NzN3NzN3NzN3MzMzLy7u4uoinqXeYmYiamqqsrMzNzN3NzN3NzN3NzN3NzNv7/7v7/7v7/7v7/7v7/7v7/7v7/7v7/7v7/7v5/ZnX3HfGymanq3e4vIjKzqrr77v7/7v7/7v7/7v7/7GyuyK3u3e3u3e3u3e3u3e3u3e3u3e3u3eyuyKxuRGRlxF4dohoZ4h4eIiHinenq3e3u3e3u3eyuyKxuxcXEncnJ3d3d3d3d3d3d3d3d3d3d3d3d3d3cncnIXcXEXcXGHeHiHeHiHeHh3d3d3d3d3d3d3d3cncnIXB8d8x8d8xwdwBwdwBwdwBwdwBwdwB8d8x8d8xwdwB8d8x8d8xwdwBwdwBwdwBwdwBwdwB8d8x8d8xwdw8PDP/PzP/PwP8PAP8PAP8PAP8PAP8PDP/PzP/PwP8PDP/PzP/PwP8PAP8PAP8PAP8PAP8PDP/PzP/PwP/////////////////////////////////////9/938/8z6/6r7/7v8/8z+/+7////////////////////w/w/w/w/w/w/w/w/w/w/w/w/w/w/w/w/w/weLh7iLiLiLmLibiLmLebV7ZbZrhreLh7iLiL0gLwD99d1TUDMNAt8PD/8PD/////////0gLwD9890zMDMNAt////8PD/////////0wPwD9890xMBENA9////8PD/////////0gLwD99N1BQBENAt8PD/8PD/////////0gLwD99N1CQCINAt////8PD/7u7u7u7u0wPwD98t0jIDMNA9////8PD/////////0QHwD99d1TUDMNAd8PD/8PD/3N3d3dzd0ADwD98t0kIEQNAN////8PD/qZqpmpmZ0gLwD98d0TEDMNAt////8PD/uqq6qqqq0gLwD9890yMCINAt8PD/8PD//u7+7u7u0gLwD99N1DQDMNAt////8PD/////////0wPwD98t0jIDMNA9////8PD/////////8PAP8PAP8PAP8PAP////////IiIiIiIiqYmIh5eJ7t7tAAAAmKiaVGRmcAAAAAAAAIAIgHAHZWVWV2dmAAAAAAAAAEAEQGAGYJAJkAAAAEB0d0cEAAAAAAAAAHAHcHAHcHAHcAAAAACAgAAAAAAAAAAAgIAIgIAIgHAHcIAI7//////vAAAAAAAAMIAIgIAIgGAGYDADJTVTUjIjAAAAAAAAsJAJkIAIgJAJkKAKoKAKoLALAAAAAAAAAAAAAAAAAAAAAAAA3u2+q9v+7+7v/u7f/u/e3f3O7u7OzOyu7e6tquqt7N7c/e2su/uLqLh7pqpWpaUmyKyYyclY2s2q2tp6UiWCqFhyICIwcyMgAiAiIgJSJCJkViZ0RSSFeEili3jbrY37NiOGeDimKFJYJSWoanaaWWnKjKiseorckHAHcDADMHAHcJAJkIAIgJAJAAAAAAAAAAAAAAAAAAAAAAAA3v3OnNze7f7t3u6t3P2cqdmczfy9m8ut3f2dqdmd6q662+uKytxqlsZalZlVpZUlt6t3l7dHlZl1p5c1MxNzhzdTMBMgUjIgARAxIwNBERExQxMxExFjNhaDele6i3vaJSJlViaVN0NXJTWnNTN1RzeVaoZ6N2eqAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////3//////////////////////////f///f3f3f///////f/f+d2fmN2N2I2Ngo+t/a/f2K///////fgyij2oqDMCMwgzMgAyAzIwODOCOoijrYiCjY3Y3YrYr936/9OCOYiTnYOoOKKDjar9rfja3/393/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////3//////////////////v/f/d7f2t3/2/q9vf///////f/f+t2vqNuNt4p7co2K3I7Nx4/+/////fgyij2oqDMCMwgzMgAyAzIwNzOCOoejrYiCjY3Y3YrYr936/9OCOoijrYOHN4Jzeor9rPfKzv393/39//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3Q3Q3QIQEgEQIQIgEg////////////eCdyhyiCiCiC",ecot:"dnZndnZn3e3uAAAAdnZndnZn0PAP5+ce2IhIAAAA0PAP4eF+ZFRFAEAEGCiSAAAApcWcl4do2AgAcJB5EmJmAAAAQ2NGQAAAZFRFEXFXKCiSAAAA2cmcuamK2tqdmLibImJmAAAAQ2NGUhIRczMzM3NXKSmSAAAA2sqsubmb2tqtubmbImJmAAAAM2NGVDQzkREBQ2NWGRmhAAAA2MgMkLCb2tqtuamKIWFmAAAAEWFGVFRFVQUAQGAGCQmAAAAA0MCcdpZ5ysqsl4doEHB3AAAAAFBFVFRFZzdDAHB3BgZwVGRG/f3viWl2/u7uZ3eXAFBVRFRVNGRmZQUAZzdDAYGYBwdwVVVV/v7vm4uo/v7vmZm5AFBVVVVVNGRmZQUQdycyI3OHBwdwVVVV/v7vm6u6/v7vm6u6AFBVVVVVI2NmVSUymQkQNHR3BgZgVVVV/v7vmZm5/v7vm4uoAFBVVVVVAWFmZTVDdgYANHR3BgZwVUVE/u7uZ3eX/v7viWl2AGBmVUVUAGBmZTVDl2cGl5eJUMDcAAAAdoZoQGBWmIh4VEQEm8vsAAAAYHB3mJh53e2tmtrt3O3s7t58y+xLdMTrvuu+67u+7e69u+ud637b7e2Lq+prlqZrtZtltrYFt7u367tXSeQZcUGJMQOBiDhhEAEQYREAAAAAAABQAQBRVQWBEwFThRWDi2jbjY3rFQFlZhaVB1BnBga3WYW5W1vpW4UbgVF7k2mTmZlzOGO4ezv4g2jD/IzTNWMF0DAlWWVpJlaZv/vPfLy/lnlmlpYmZJYkImIEACCg2gpAy9zr/s67YAZwt2cgAAAAIAAAAAAAAABABQB1Rwe1VgW2u1u2difGvHx2BABkJgaUAEAgAgIge7erSnrbv7vvvr7/rZrdna3t2p3a7d2qoJowo6OgBZClqgoFWpVqBlaa3K3c7d2M2u16l9daYJYAAGAApwqXqalHN6N3pzcXAQBxhwdREAEQUREAAAAAAABAAABARAQQAABwFweAelfajX3qEAFwVxeQB0AHAAAHRxSXSUmnfId8F3es4PAP9vYP2IhIRFRF4PAP8PBvYkI0ADADGCiSAAAAw/N/l3dX5wcAYIBoEmJmAAAAMmJGQAAAcjIjAHBHKSmSAAAA+PiPqKh6+OiOl6eKImJmAAAAMmJGUQEAcAAAMnI3KRmhAAAA+NgNl6eK+PiPqKh6IWFmAAAAAGA2UzMjdAQAMFAFCQmQAAAAsPBvZYUI+PiPlnZXEHB3AAAAAFA1Y0M0ZzdDAHBnBgZwYXEn////iWl2////Z3eXAFBVIWFmM2N2ZgYAdycyAICIBwdwcnIn////m4uo////iZmpAFBVInJnI2N2VQUAiQkAI3OHBwdwclIl////iZmp////m4uoAFBVInJ3AGB2ViYydwcAM3N3BgZwcmIm////ZnaX////iWl2AGBmImJ2AGBmZjZD/l5V///vYMDckoI43f3vMIBY///vdTUDrNztMpKpVeX+////////7////P/s/v58y/xLdMTrv/vf7b3////////v7H78/+/c///v7v7v/e/d/f0N2/2769tbSOQIcECIOwPr3j7rsAvA7LwAAAAAAABQAABAVASAAwBjhgbT7+7/3+//zQzt7s7tC1DbDQ37SIS4W0vobNYMgGB8k2mDiJhzOWO5ezv5k2nT/Z3zNWMF8DAlWWVpJlaJv/vvfr7/h3hXhYUHY4YTIWEDACDA/Awg3/3//9//8K/A/PwAAKAAAAAAAKAAAAAgD6DfLQ3//6//////xwzn/s53AwBTBQWDACAQAQEg3/3PLNz/////////zpz+38/+657r/u6rtJsEoLCURZSVmUkFXJV8B1fc7q7+/+/e////3///cNcAAHAAlgmGmJg2BpB2pwcGDADs3g78wAyw+8sAAAAAAAAwAABANAQAAACACAjQ7/7/3+//sAvw/7/QBjAGAAAGRgSGOEiWjth+B4eu4PAP9vYP2IhIRFRF4PAP8PBvYkI0ADADGCiSAAAAwvJ/l2dG5wcAYIBoEmJmAAAAMmJGQAAAYhIREXFHKRmhAAAA+Ohul5d5+PiPl5d5EWFmAAAAEGA2UREBdAQAMmIGGQmQAAAA0OBuZYV4+PiPl2dGEGB2AAAAAFA1U0M0ZzdDAHBnBgZwYHAn////ilp1////Z3eXAFBVIWFmM2N2ZgYAiAgAAICYBwdwcnIn////mYmo////mYmoAFBVIXFnAGB2VQUAdwcAM2N2BgZwYmIm////ZnaX////ilp1AFBlImJ2AGBmVjZD/19V////YMDckoI47v7/MIBY////dTUDrNzdMpKpVeX+/////////////P/s/v58y/xLdMTrv/vf7b3/////////7H78/+/c///////////f/f0P2/2769tbSOQIcECIPAPs3j78wAzQ/c0AAAAAAABQAABAVASAAwBjhgbT7/7/3+//3w3//9//C1DbDQ37SIS4W0vobNYMgGB8k2mDiJhzOWO5ezv5k2nT/Z3zNWMF8DAlWWVpJlaJv/vvfr7/h3hXhYUHY4YTIWEDACDQ/Q0g3/3//9//8L/A/PwAALAAAAAAALAAAAAgD7DfLQ3//7//////xwzn/s53AwBTBQWDACAQAQEg3/3fLd3/////////zpz+38/+657r/u67sJsAsLCQBZCVmQkVXJV8F1fc7r7+/+/+////3///cNcAEHAAlhl2l5c2BZB1twcFDAD8/w/8wAyw+8sAAAAAAAAwAABANAQAAACQCQnw////////sAvw/7/QBjAGAAAWRQR1N0eVnvl+B5e+4PAP9vYP2IhIRFRF4PAP8PBvcxMRADADGBiRAAAAw/OPl3dX6AgAYJBpEWFmAAAAEWFGQAAAdAQAEXFHGQmQAAAA5uY+ZZVp+PiPlmZGEGB2AAAAAFA1UxMReBgRAHBnBgZwYHAn////eWl2////Z4eYAFBVEWFmEWF2ZgYAdwcAEYGYBwdgYmIm////ZoaY////eVl1AFBlIWFmAGBmVhYR/19V////YMDckoI47v7/MIBY////dRUBrNzdMpKpVeX+/////////////P/s/v58y/xLdMTrv/vf7b3/////////7H78/+/c///////////f/f0P2/2769tbSOQIcECILALs3i78wAzQ/c0AAAAAAABQAABAVASAAgBihgbS7/7/3+//3w3//9//C1DbDQ37SIS4W0vobNYMgGB8k2lzh5dzOWO5ezv5k2nT/Z3zNWMF8DAlWWVpJlaJv/vvfr7/d3dHhHQHY4YTIWEDACDQ/Q0g3/3//9//8L/A/PwAALAAAAAAALAAAAAgD7DfLQ3//7//////xwzn/s53AwBDBASDACAQAQEg3/3fLd3/////////zqz+38/+667r/u67sKsAsLCABqCGiAgGbKZ8B2fc777//+//////3///cNcAAHAAhQh1h4c1BIB0twcUDQD9/w/90A2w+9sAAAAAAAAwAAAwMwMQAACgGgrw////////sAvw/7/QBTAFAAAFNBN0NzeEr/p/F6e/4PAP9vYP2IhIRFRF4PAP8PBvcwMQACACGAiQAAAAoOBuZVU153cHUGBGAHBnAAAAAGA2YAAAhAQAAHBHCQmAAAAA1NQNVGRW+OiOZFQ1AGB2AAAAAGA2UQEAeQkAAIB4BgZgUHAX////ZkZU////RVVlAGBWEGBmAGB2dwcAiAgAAICIBwdgcWEW////RVVl////ZkZUAGBmEXFnAHB3VQUA/19V////YMDckoI47v7/IIBY////dQUAqtrdMpKpVeX+/////////////P/s/v6My/w7g8Pbv/vf3b3/////////7I78/+/c///////////f/f0P2/2729tbN9MHgDBXLALs3i78wAzQ/c0AAAAAAABQAAAwUwNQAgBiVgbS7/7/3+//3w3//9//C1DbDQ37N1O3WzvXbNYMUGCMc1dDVHRzOVO5ezv5k1nT/Z3zNFME8DAUR1RHFERXv/vffb3/R3QnUkIHQlQCEEACABDQ/Q0g3/3//9//8L/A/PwAALAAAAAAALAAAAAgD7DfLQ3//7//////xwzX/c13AgAiAgJSACAAAAAQ3/3fLd3/////////zqz+38/+6q7q/u66oaoBsKBhFqFWZRUGbKaMCGjc777//+/////v3v7/gNgAAIAAUwVTZVUjA2CDuAgDDQD9/w/90A3A/NwAAAAAAAAgAAAQIQEAAACwCwvw////////wAzg/s7QAyADAAADEwFTJRVjv/uPCLi/YGAGZmYGAAAAREQ0UFAFYGBmYgIAACACCgqQAAAAkNBdMiIikJAJIjIzAHBnAAAAAGAGgAAAgAAAAGA2CQmAAAAA0MAMITEz+OheMyMSAGBmAAAAAJA5MAAAhwcAAJCZBwdwUHAH////MyMi////IjIzAFBVAGBWAGB2eAgAiAgAAICIBgZgYGAG////IjIz////MyMiAFBVAGBmAICYVQUA/19V////YLDbkoI47v7/IIBY////lgYQpNTdMpKpNeX+/////////////P/s/v6cy/wbkcGrv/vfrb3/////////6577/+/b///////////f/f0P2/2bqdlLFKEEkBA0PAPs3j78wAzQ/c0AAAAAAABAAAAgQgIwAwBTNQXT7/7/3+//3w3//9//C0DbDQ37JDKUSSmkW9ULMFCbMyMTITGTOSPJnDzpkynT7Z3zMiMC8DACIyIjAiIjz+z/n8//GJEIIBAYISIBACABAADQ/Q0g3/3/79//8L/A/PwQALAAEAAAALAAAAAgD7DfLQ3//7//////yBz4/8+YAQABEAAhACAAAAAA3/3fLd3////////vzqz+z8/+6q7q/u7aoKoA0KAwBaA1MwMlXKVcJVXM797//+/////vzv7/UMUAIFAAMiMiMjISATCx2wsRDAD8/w/8wAzA/MwAAAAAAAAQAAAAEAAQAADQHQ3w////////wAzg/s7AAhACAAAiARAhEgIx3/2/G9vf/////////f3/zMzM////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/g7Azg7w/w/wSANAIwkgmQiQ///d3v7/////egZwhgmAmQqQ8PAP8PAP8PAP8PAP8PAP8PAPAAAAAAAAAAAAAAAAAAAAAAAA///////////////////////////////////////////////////////////////v/////////////////u/+///+4O7g/u7gDuD+7w/+7+7//+///+//////////////7+7//+//////7///////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAywvg7g7g7g7AIRIhIhIhIhEh7f3////////vhziDmDmTiTeDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzg7g7g7Q2wvAMhMxMxMxMxIx7////////PzviCmCmSmSiSiCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7Q2wvAzg7g7gMhMxMxMxMxIx///e3v7/////mCiSiCiCmCiSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7g7g7Aywvg7gMhMxMxMxMxIx/////v7f3///mCmSiSiCiCiCh4d4h4dYhVU1U0M0QwMAAAAAABAhEkI0Q3NXdXVndoZohoZ4/+/+/e3OyuqOiurOzu7+/+/+AAAAAAAAAAAAAAAAAAAAAAAAlpZploZohnZHdERERBQBEAAAABAREVFVVXVXdYVohpZplpZp/+/+/u7Oy+u+vOze3u7+/+/+AAAAAAAAAAAAAAAAAAAAAAAAx7d7t5d5l2dGZHQ3c7NrtsZ8AAAAAAAAAAAAAAAAAAAAAAAA7+7fve3//u/u/v7u6+676+ubu+t7l7eLvuuuirq+7u7e/e2+2/2LuNh7p7pXhaUndIdklnY0uJvY7b2YcyeDuHhzMCMwczMgAiAiIgIyJSJVNSWVVyWnmlq3i3jbvY37NyOHeDi3JDJUJSWEWJVoNlaYrrrena3uyLh7t2c2Y0MkQmJWZbV7t8eMAAAAAAAAAAAAAAAAAAAAAAAA3t3OrNz+7d7t/u7d292r2tp7u9t7d7d7vduterqt7d7d/e29y/yLqMh7pqpGdKQmc3dDdHQTp3qn2qpnYyaDuGhzMCMwczMgASAhIgIRFCE0ExNkRiSWaUm2i3jbvY37NiOGeDimIxJDJCRzN2NHFDR3nbmtaprd",passive:"dnZndnZn7e3eAAAAdnZndnZnARExEAAgAAAAAAAAJBQBNjZjp4eI3d3d////VVVVuqp63d3dqAgAAMCs////MjIjzMzMAAAAMgIAAGBGBQUwAAAAl1dFARERIiJC1tZtZgYAAAAAZCRCNpZpNjZjIgIAAAAAAAAAEhJRNjZj3d3dqYlY////RWVmqLi73d3d7Q0AAKCq////MjITzNzdAAAAVAQAAEA0BARQAAAAdYVoERERIiJSg1MFZQUAAAAAQhIhNpZpFSVSAAAgAAAAAAAANjZjEAAAu7ururqb////REQ03d3dl4dY3Q0AAKCq////QkIkzNzdEhIhVAQAAGBGBgZQAAAAycmcEhIhMyMipZVZZgYAAAAAdjZjADADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAv+vfjb3//+///////u/+///e5+6H2Og3e+crMnKL///f/f3P3P18h9dcJIIUMSEEgziT2Ykz/d/9///NcReByHhREBEQUREAABAAAAAwBxCHOAjHdxfHzHzHjFjczY38FAF0VxeEAzATAQEzjcidOYndz8z/z8//AAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2gpASAjAzQ3QAAAAAAAAAAAA/PyenPz/////RTRDRDRDVDVTQDADQDADVnaHAAAAABABAAAA",slaba:"dnZndnZn7+/+AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAQEQAQEQurqrAAAAAAAAAAAAzMzMzMzMybm7IiIymZl5zMzM/v7v/v7vyrrLiXmH/u7O/v7v////////yrrLq6vK////////////////y7vLq7vL////////////////y7vLu7vL////////////////////u7vL////////AIAI8PAPplYFAAAAYAAA8PAP8PAPcAAAUKBqAAAAAHAH8PAPUAAA8PAPaQlgAAAA8PAPAHAH8PAPAFAFBma2AAAA8PAPYAAA4LALwOAO////AAAA8PAPsLALwKAKoKAKoLALsMAMwLALsMAMwLALsMAM////////////////IiIiIiIiIiIiIiIisLALsMAMwLALsMAMwLALsJAJkJAJkLAL////////////////IiIiIiIiIiMiIyIic3NHZZVpz8/8AAAAlZVZMSECg3NXUoJY39/9AAAAlZVZMkIkc2M2c4No3t79AAAAlZVZMkIklWVGYoJY38/8AAAAlZVZIDATAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wtARATAzQ3QAAAAAAAAAAAA/d1oZYXt7///JCIiMiQyRCRCAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AwwNgawvQAAAAAAAAAAAA///u5nZobd3/QyRCNCIyMiMy",slabb:"dnZndnZn3e3+AAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAy6vKAAAAAAAAAAAAqYl4y8u8y6vKIiIiy8u8y8u8zJyZ7u7uy6vKiGhm7u7u7u7u3a2q////y6vKy6ua////////7q6q////y6vKzKy6////////7q6q////y6vKzLy7////////7r67////////zLy7////////AIAI8PAPplYFAAAAcAAA8PAPkLALcAAAUIA4AAAAADAD8PAPcAAA8PAPaQlgAAAA8PAPAIAI4NANAIAIBla1AAAA8PAPQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAprarAAAAAAAAAAAAy8u8hzcjqLjbIiIih5eJy8u87u7umTkzqLjbaHiHuure7u7u////mTkzqLjbirrL3Pz/////////mUk0qLjbmrrb3f3/////////mUlEu7vbmrrb3f3/////////3a2ay7vLmrrb7v7/////////7u7u////mrrb////////AIAI4OAOplYFAAAAcAAA8PAP8PAPcAAAUKBqAAAAAHAH8PAPcAAAwOAOaQlgAAAA8PAPAHAH8PAPAIAIBma2AAAA8PAPYAAAsLALsKAKoIAIgKAKoLALsNAN0LALsLAL////////////////IiIiIiIiIiIiIiIisLALsNAN0LALsLALsMAMwNAN0LALsLAL////////////////IzIjIjMjMzMzMzMzAAAAAAAAACACIAAAAAAAAAAAAQEAAAAAAAAAAAAAv7vfnb3//b/9///t1r2W6dlGZrZGRGRGa7ZrRmab/+/v/v7P3P2MmNh8ZZYlQmIFQkQSQUEylUnV7Z2lcheSyXlyIBIgciIAABAAAAAwBxA3MwOndxfHrHzHnHnszp78JQKFeCiVAjAiAgJCNaMVMTFFz8zfrc3vcHAHAEAEjLzbAAAAcHAHMCAC",apta:"dnZndnZn3u7uAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAy5upAAAAAAAAAAAAdoZ4zMzMy6u6IiIizMzMzMzMh6ea/v7vy6u6mGh2/v7v/v7viKiq////y6u6zJyp////////iKiq////y6u6zJy5////////iKiq////y6u6zJy5////////iKiq////y6u6zJy5////////iKiq////y6u6zJy5////////eKi6////y7u7zJy5////////zNzd////y7vLzJy5////////7u7u////AAAAzKzK////////AEAE8PAPAAAAAAAAQAAA8PAP4OAOQAAAAAAAAAAAACAC8PAPQAAA8PAPAAAAAAAA8PAPAEAE4OAOAEAEAAAAAAAA8PAPMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAirrbAAAAAAAAAAAAy8u8VYV4mrrbIiIiy8u8y8u87u7uZpaZmrrbd3eH7u7u7u7u////Z6eqmrrbqbm7////////////d6eqqrrburrb////////////d6eqqrrburrb////////////d6eqqsrcurrb////////////d6eqm7vburrb////////////d6eqmrrLurrb////////////d6eqAAAAurrb////////AEAEcFAFAAAAAAAAICAC8PAP8PAPUAAAAAAAAAAAADAD8PAPQAAAkKAKAAAAAAAA8PAPEDAD8PAPAEAEAAAAAAAA8PAPMAAA/v7v////////zLzL////////////d7e73///usrc////////0NAN0NAN////AAAAsMAMwMAMEBABEAAAAAAAAAAAABABAAAAAAAAAAAAAAAAAAAAQREADAwAAQFBAAAAAAAAAAAAQlIYHq4FACBFMiMyQyRCNCIyACACICACICACIAAAAAAAERERERERERAAAAAAAAAAIxIzIyNjNRNFZDRFUxVDRFRDMxMjQjIzMhMyMzMiQkRSZUUiNmMmIjI2MiMiMjICITIhQiIRREQkQkI0EAEwIxMwAAAQMQEAAAAAAAAQAgAiEgIyIQIxMyMhNjNWJTVmEgEiMhIiARAhAgIxJDIkEiJEMiMiMjJCQFAFQFAFvLzLAAAAcHAHcHAHm5m7e5vLuZupyrp5lZlVdZU1UpUSMVECKZIpAiJ5pXqlyqo1uMtYdbUIIHIAACAAEAEgMhIAUjUiclISAAAwMwMAAAAAAAAAAAAAAAAAAAAQAQEQAAAQEQEwOAOoOjrIAABQBQVwAAAAAAAAEhEiAhIyFTElEhJ1",aptb:"dnZndnZn3t7tAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAxra7AAAAAAAAAwMwzMzMzMzMxrbLIiIyI8O8zMzM/v7v/v7vxrbLaHiHM+Pu/v7v////////xrbLe7vLMvL/////////////xrbLe7vLMvL/////////////xrbLe7vLM/P/////////////xrbLe7vLM/P/////////////xrbLe7vLM/P/////////////xrbLe7vLM/P/////Dw/wDw/wAAAAe7vLM/P/////AEAEsLALAAAAAAAAMAAA8PAPsLALQAAAAAAAAAAAADAD8PAPAAAAsLALAAAAAAAAMAAAADADsLALADADAAAAAAAA8PAPMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAi0vUAAAAAAAAAAAAumpmy8u8i0vUIiISy8u8AGBW3X137u7ui0vUh2dG7u7uAHB3/494////i0vUyLhL////AHB3/4+I////i0vUyLhb////AHB3/4+I////i0vUyLhb////AHB3/4+I////i0vUyLhb////AHB3/4+I////i1vVyLhb////AHB3/5+Z////i1vVyLhb////AHB3/4+I////i1vVyLhb////AHB3/9/d////y7vLx7dr////mMi8/+/u////AAAAybmL////3OzuADAD8PAPAAAAAAAAQAAA4OAO4OAOQAAAAAAAAAAAADAD0MAMUAAA8PAPAAAAAAAA8PAPAEAE8PAPAEAEAAAAAAAA8PAPMAAA/////////f3/nMzcmfn//////+/u////////2rqL////3f3vAAAAAAAAADADMBABEAAAAAAAAAAAAAAAAAAAAAAAxATAxhZjaQnAAAAAAAAAAAAA7v7u6LhpasrvVTVTRTVDRTVDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA7+7fve3//+///////e/9///N2u1qxtY6ruqeOam+///f/f3P3P2MuNhclrkmMpIGYzaDyGhD/c/9///NcReByHhREBEQUREAARARAQFBFxGHSBjHdxfHzHzHjFjczY38FgGGWBi2E0EjAhIzjciNSIjNz8z/z8//cFAFEBABeZmpAAAAQDADAAAAgIAIMDADmqqqAAAAcHAHEBAB",towera:"dnZndnZn+/u/AAAAdnZndnZnAMAMwAAA0OAOAAAAAAAAwMAMAbGLuAggwLALAAAAAQEAuLiLAAAAAAAAAAAAIiIiAAAAAAAAcIAIgHAHurq7IiIiYHAHgIAI7v7//+/uurrLiGiG7u7u////////////urrLu5u5////////////////urrLu6vK////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////u8vMu7vL////////////////y7vLu7vL////////////////////u7vL////////AHAH8PAPplYFISEiYAAA8PAP8PAPcAAAUKBqIiIiAHAH8PAPcAAA8PAPaQlgIiIi8PAPAHAH8PAPAHAHBma2IiIi8PAPYAAA+PiP+PiP////AAAA9/d/9/d/+fmf+fmf+fmv+vqfAAAAAAAAERERERER///////////////////////////////////////////////////////f/v/u/v7O/////////////////d/9///d0N3Q3d3ADtDezQ3+797//+///9///////9//////3s3+39/+3/3vzt7/////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wsQFgbQ3Q3QAAAAAAAAAAAA/d0KCrr/////IxIhMhMxQxNBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q1gYQGwvQAAAAAAAAAAAA///++7sKDe3/QyRCNCIyMiMy",towerb:"dnZndnZn+8vMAAAAdnZndnZnwLALsKAKoMAMwMAMwIAIgLALsMAMwMAMwMAMwMAMwMAMwJAJkLALsMAMzS3CzCzCyyvCzCyyvCzCzCzCzCzCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIiIiIiIiIiIiIiIiIiIiIiIiIiIigJAJkIAIgIAIgJAJkIAIgIAIgIAIgJAJkJAJkJAJkJAJkIAIgIAIgIAImTmTmjqTmDiDiDhzeDiTmDiTmTmTIiIiEiESESISIiIiIiIiIiIiIiIi/u7u7u7u7v7v/u7u7u7u7u7u7v7v/v7v/v7v/v7v/v7v/u7u7u7u7v7vmTmTmjqTmDiDiDhzeDiTmDiTmTmTZ1dlh1eFd1h1iFeFh1eFd1h1aFdl///////////////////v/u7u7v7////////////////////v/u7u7v7/mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEmEmUiUmEqUmkqUikmEmUiU////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mTmTmjqTmDiDiDhzeDiTmDiTmTmTiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mUmUmkqUmEiEiEh0eEiUmEiUmUmUiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////mRmRmhqBiBhxeBhxeBiRmBiBiBiRiEiEiEqEqkqkqkmkmUiUmEiUiEiE////////////////////////////////////////////////////////3g7g7g7g7Azg7Q3Q3g7g7g7g7Q3QiEiEiEqEqkqkqkmkmUiUmEiUiEiE8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAP8PAPmAiAiAhwdwdgZwdgZweAhweAiAiQAEAEAEAEAEAEAEAEAEAEAEAEAEAE////////////////////////////////////////////////////////////////////////////////////ATEDETATADADADEDETETETATEDETAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3//v/+///e7v6+2+u+7/7PvOzP///PzPzP/d/d/f293P2MyNhcx8xnxsYXx8x3t8dHt7uX2bk3UQWBuFhREAEQUREQAAAQEQFAAgAiQgIyJQJ1Nye1jFjcvY38FxGHWBjHF0FnFhbHJzJ3Rye3fbedOXndAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAm9l7N5e7vtvuvr7+797//+///d/d/f292d15t9c57/7PvOzPd7cXMXFHcjdStXUC2L3I/NxY/f/9///NYRZxx2dBEBEAQBAAARARAQFRFxGHWBjHdhfGzHzGd0fHzHy3AgASQQEyGFFYBRW4jcjNXIz9z8z/z8//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA383fvd3//8//////+s/6//+6qcp5t6c5ncl9N5e9///f/f3P3P2MuNhcdrcmMnIGcjdyt3cy/L/8///McReByHhREBEQUREAABAAAAAwBxB3NwfHdxfHzHzHjFjczY38FgGGWBi2AjAiAgIyfMd8N3e8z8z/z8//",mixed:"dnZndnZnzMzMAAAAdnZndnZn9fVf9fVfAAAAAAAA9fVf9fVfyMiMyMiMy7vLAAAAyMiMyMiM/v7v/v7v3//vmIiI/v7v/v7vAAAAAAAAAAAAERERAAAAAAAAUGAGgIAIy6uaQlI1gEAEcHAHh7fL////y6uqeChSzIx4////quru////y6uqvFy17p6Z////u/v/////y6uqvIzI/6+q////u/v/////y6uqzIzY/6+q////u/v/////y6uqzIzY/6+q////u/v/////y6uqzIzY/6+q////qvr/////y6tKzIzY/5+Z////UPD/////y6uqzAzQ/18F////qvr/////y6uqzHzX/5+Z////qvr/////y6uqzIzY/6+q////u/v/////y6uqzIzY/6+q////u/v/////y6u6zIzY/6+q////zPz/////y6vKzIzY/8+8////7v7/////y6vazIzY/9/d////////////zLzbzJzZ////////////////y7vLzKza////////////////////zLzb////////AIAI8PAPplYFERERcAAA8PAP8PAPgAAAUKBqERERAHAH8PAPcAAA8PAPaQlgERER8PAPAHAH8PAPAIAIBma2ERER8PAPYAAAAAAAAAAAAAAAESEiAAAAAAAAgIAIYHAHq6vaNSVCcHAHgEAE////h7fLq6vaUoJo////zIx4////qtrdq6vat7er////7p6Z////uvr/q6vaurrL/////q6a////u/v/q6vayrrL/////6+q////u/v/q6vayrrb/////6+q////u/v/q6vayrrb/////6+q////qvr/a6vayrrb/////5+p////APD/C6vawLDb/////w8A////qvr/q6vax7fL/////5+Z////qvr/q6vayrrb/////6+a////qvr/q7vbyrrb/////6+q////u/v/u7vbyrrb/////6+q////u/v/q7vLyrrb/////6+q////u/v/7///yrrb/////6+qAIAIsMAMlDQDERERcAAAwKAK8PAPcAAAUKBqIiIiAHAH8PAPcAAA8PAPaQlgERER8PAPAGAG8PAPAIAIBma2IhIR8PAPYAAAMyMiMyMiAAAAAAAQDLyrywuw8PAP8PAP////ERER8PAP8PAPIAAAAAAAAAAAACACICACAAAAAAAAAAIiIiIiIiIiebd5V3eJnbnNjJzt3b3979/92r3a/d2qp7pnpqZXzuy+i8vedYdFVHRFY1ZTpWUz2a35/9+p////7//vlll215dGYlYyQ2MyJlJWNSWma1bLrGzruVv577/ZdUe123uFMzNDRDRTWaVZNVWpz+z/r8///t/+7//uABABEDADMBABEAAAAAAAAAAAAAAAAAIiIiIiIiIi/+//7////u/u/v6+7e6tuuqd3u2+m9ve7+7/3+/v6r7q/u6a///P7Py/+++b2flbt9tnlrZHp5p3t6dHVjW2m1u2YjZyt2dSIzJjViZDMzNDRDRDNTNlRjaVv7vvnr7/e1fLvHzrZ0aXWWnXR0RnRkaXapZ6R2e6",sky:"dnZndnZn3NzdAAAAdnZndnZn08NMw8NMAAAAAAAAw8NM08NMhnZndmZmqIioAAAAdnZXhmZW3MzMzMzM/+/eh2eGy8vM28vMAAAAAAAAAAAAEQEAAAAAAAAAEFAFkJAJuqoKRDRDUBABcIAIIXF33d3duroLQzMzqioCzd3dIdHN////uroLiTmD3CwS////IfH/////uroLuxux/y8i////IvL/////uroLuwvA/y8i////IvL/////uroLuwvA/y8i////IvL/////uroLuwvA/x8h////IvL/////uroLuxvB/x8h////IvL/////uroLuxvB/x8h////IvL/////uroLuxvB/y8S////EvL/////uroLuxvB/y8S////IvL/////uroLuxvB/y8i////IvL/////uroLuxvB/y8i////EfH/////uroLuxvB/w8Q////uvr/////urrLuyvC/7+7////7v7/////urrLu3vH/9/d////////////urrLu6vK/+/+////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////u8vMu7vL////////////////y7vLu7vL////////////////7u7uu7vL////////AHAH8PAPplYFERERYAAA8PAP8PAPYAAAUKBqAAAAAHAH8PAPYAAA8PAPaQlgERER8PAPAHAH8PAPAHAHBma2AAAA8PAPYAAAAAAAAAAAAAAAIiIiAAAAAAAAYGAGYGAGurrLIiIiUFAFUFAF////////urrLdmZm////////////////urrLu6u6////////////////urrLu7vL////////////////u8vMu7vL////////////////y7vLu7vL////////////////////u7vL////////AHAH8PAPplYFISEiYAAA8PAP8PAPYAAAUKBqMiIiAHAH8PAPYAAA8PAPagpwEiIi8PAPAHAH8PAPAHAHB2e2IiIi8PAPYAAAAAAAAAAAAFAFAFAFAAAAAAAAAAAAAAAAAAAAAAAAERERERER/////////////////////////////////////////////////////////////////////////////////+//////8O/w///wD+D//w///+///////+//////////////////////////////////////////////AAAAAAAAAAAAAAAAAAAAAAAAoLALEHAHCrrLIxMhgIAIgCAC////AtLNCrrLYoKI////7Q0Q////AvLvCrrLpLS7/////w8g////IvL/CrrLsbHL/////x8h////I/P/CrrLsLDL/////x8h////I/P/CrrLsLDL/////x8h////I/P/CrrLsLDL/////y8i////M/P/CrrLsLDL/////y8i////M/P/CrrLsLDL/////y8i////MvL/CrrLsLDL/////y8i////MvL/CrrLsLDL/////y8i////IvL/CrrLsLDL/////y8i////IvL/C8vMsLDL/////y8i////IvL/C7vLsLDL/////y8i////IfH/AAAAsLDL/////y8iADADIBABAAAAAAAAEAAAUCAC8PAPQAAAAAAAEQEAADAD8PAPQAAA8PAPAAAAAAAA8PAPEDAD8PAPADADAAAAAAAA8PAPMAAA////M/P/D///wLDL/////y8iAAAAAAAAAAAQAQEAAAAAAAAAAAAAAAAAAAAAAAAA/w/w/Aygrg7wIxIhIhMhMxMx/////d29vu7/ZydidydydydyAAAAAAAAAAAAABABEAAAAAAAAAAAAAERERERIREhW7WLOFjLvrv+z7/+777//+//+7/r/v7LtbtFxLQ1////z//vi8hbNYV7QjRixkYS6877/++b///////vpVql6qp1UFUwc1MQBVBFFASVW1W7m1vrulvq7r7qq3r776/LMhNSdTUyS5RrFkbLv+v/n7//7+7/7+//AAAAABABEAAAAAAAAAAAAAAAAAAAAAERERERERER////7//////////v/v+u6vqu7/7fre3v///v7v7v/+/////v///f7f2/6+6r6upb2e15p9dZp6rH7KyHlTnV7Z21UDVgtlZQATBRVQVRFTFFVBSFWTW5i1vp373/79//a1bbvW3rWVWpWlrpR4R3V0env+vPjLzvAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAlQXAzQ3Q3Q2QEAEQEQEQEQAQt+fv7/////++VSZSZidiZyViAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnQ3Q3Q3AxQWQEAEQEQEQEQAQv//////v59e/ZydidyZyZidiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3AxQWQnQ3Q3QEAAQEAEQEQAQ/u59e/v/////ZiZiZiZidiZyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q2QlQXAzQEAEQEQAQAAAA////+sp7fu7/dydyZyZiZidi",otowera:"dnZndnZn/PzPAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAYHAHcFAFubmLAAAAYEAEcHAHqsrMzKyaubm7MiIyqKiazMzM7f3v/u7eurrLeGiG7e3e/v7v////////urrLu6u6////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////urrLu7vL////////////////u8vMu7vL////////////////yrrLu7vL////////////////3e3uu7vL////////AHA39fVvplYFAAAAYQEA9vZv9vZvYQEAUKBqAAAAAHA39fVvYQEA9PQ/aQlgAAAA9PRfAHA39PRfAHAnBma2AAAA9PQ/YQEAAAAAAAAAAAAAERERAAAAAAAAYGAGYGAGurrLISESUFAFUFAF////////u8vMd3d3////////////////yrrLu7u7////////////////////u7u7////////AIAI8PAPplYFECASYAAA8PAP8PAPYAAAUKBqIREBAHAH8PAPYAAA8PAPaQlgEhIh8PAPAHAH8PAPAIAIBma2ExMh8PAPYAAAAPAPAPAPAEAEAEAE8PAP8PAP8PAP8PAP////////ERERERERYlIVUlIVeHiXAAAAtsZsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA2wtgaQnQ3Q3QAAAAAAAAAAAA/d15e7v/////MxMxQxNBQxNBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q2AhgawvQAAAAAAAAAAAA///u6qqJje3/QyRCRCNCQyNC",otowerb:"dnZndnZn+vrPAAAAdnZndnZnAAAAAAAAAAAAAAAAAAAAAAAAcHAHcHAHx7eLAAAAIDADcHAHzMzMzMzMx7eLMyMyVmZmzMzM////////x7eLeWmGZ4d4////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////x7eLi4vId4eI////////////yLibi4vIh4eI////////////x7eLi4vId4eI////////////yrrLi4vIt7d7////////////yrrLm4vI7u7u////////////y7vLq6vK////////////////y6vKu7vL////////////////ZERUu7vL////////AHA39fVvUBABAAAAQQEA9vZv9vZvYgIAIFAFAAAAAEA09fVvUAAA9vZvBgZAAAAA8vIPAAAg9vZvAGAGBARgAAAA8PAvAQEAAAAAAAAAAAAAAAAAAAAAAAAAcHAHcGAGeoqoAAAAUFAFIDADusrMzLy7e4vIMyMiurqbVWVW/v7/////e4vIl4do7u7+ZnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////e4vIyLiL////dnZ3////////jIzYyLiL////dnZ3////////fIzYyLiL////dnZ3////////v8/8yLiL////dnZ3AAAA9/d/ZwcAAAAAYQEAAHA39/d/ABABAHBnAAAAAHAnYQEAghIB9vZvewtwAAAA8/NfAJBJ9fVvAIAoBmbGAAAA9fVvkxMB////////////jn7n9/d/////UEAEUVEViXmXAAAAtbVbICACAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///e7v6+2+u+7/7PvOy///+/u/u//d/d/f292/2LuNhbtbtVtbUFx7yHuMg3t7un2rpnQASAuEhQAAAAUAAAAAAAAAAwAwAzMwNjNAOEaDi0i1jbvY37BQCFWAi1BzBXBQW3N2OHODi3jbitaordAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAAAAA393frd3//t/+///+6977/++rutt6p7dqrdqdaamt///f/f2/2/2LqNhblak1Y5MFc2eDqHgz/K/s/v68UAWAuFhQAAAAUAAAAAAAAAAwBQB1Nwe1VQW1u1u1i1jbvY37BQCFWAilAzAzAwNjfLeMOHisv7vvvr7/",mall:"dnZndnZn7OzOAAAAdnZndnZnBgZgBQVgAAAAAAAABgZgBQVQEbHLvPz////////v/v4P8PDv/v7//////8+8yxsRKjrDzT3T3T3T3T3DyjojkjuTqzmjCToDujyznDKT////////////u6vK////////QpJpRjYjAAAAAAAAZmZWt7d7uztDM8PMDg7gdXVX/v7vqqqqdqa6doZoiHiHMzND/Oy+mmp2MDBTSztziIiINCRCeXmnq6u6NzezRUUEiIiIJDRDenq3q6u6h1dVumpWiHh3NTVT3OzOVpaZ////tMRM////EUFE4eG+7NwNg2M2lXVX78/sAAAAgoI4MkI0c1M1c4NIz8/sAAAAdIQ4ISECc1M1Y4NIj5/5AAAAhIRIICASg1MlU4NIr7/7AAAAg4NIIRERg3NXMoJIv7/7AAAAhIQ4ISEChZVZY4NI3+/uAAAAdHRHUzMTg5NJhTUj+/v/AAAAhpZphIRYg4M4c4NY////AAAAlpZpdHQ3gpI5hIRo////AAAAlpZpYnI3g5M5hIRo////AAAAlpZpZHQ3g4M4hIRo////AAAAlpZpdHQnIXFHhIRo///PAAAAloZohIQ4UzMDcGBW2dmtAAAAdnZnMDADdTUDQFBVr6/6AAAAdnZnAAAAZCQCIGBWf3/3AAAAdnZnAAAAdTUDMGBmn5/5AAAAdnZnAAAAZXUHMGBW2uq+AAAAdnZnMDADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAmQmwuAjQ3Q2QEAEQEQEQEQAQqEijqrr///+qRCRCRCVCVSRSAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAnQ3Q2AiwuQmQEAEQEQEQEQAQr///+ZmjqDirZSZiViNSMyUyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3AzQ3Q3Q3QEAEQEQEQEQAQ///v7v7/////ZiViZSViZSZiAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3Q3Q3Q3AzQ3QEAEQEQAQAAAA////////////ZiZiZiZiZiZioJAZkVEVUREBEEAkQpJplqYKAAAAAAAAAAAAAAAAAAAAAAAAnZndnZ3d2Z2529uJlplWhZUmZ5Y3I2NHeZdpRnaZu4vL3Lyr2t2KmNhqZJZERGQkMkMSITECUyVjhlZDUhVyp1diIBIwYyMgARARIQEBExEjAhJDNRN1RzelemfKrHzaNCOEaDiUEgFCJBRCI0ITASEje6drRnaLoKAKoEAUQTETMVE1U6MKoKAKAAAAAAAAAAAAAAAAAAAAAAAAzqzerc3e6q7K3Oyqp6pXpaU3eKdINHRYjKiMWIisy6zL3Myr2t2KqNhahqhGVIQmQ1QjMkITVDV0p1dEUyVzp1dTMCMwUzMgASAhIgIREiEyExNCJSJ1RyelelfKrHzaNiOGWDimIxJDJCRTNEMkEjI0e6d7R3ertKQaoWEGYDATMVEVUZEpkrJLAAAAAAAAAAAAAAAAAAAAAAAAzrzenc3e7L7s3u7Mx7yHyMhneLdIZHRYjLiMWIic7c7d3e2t292LmNhrhZg1U4MlQlQyY0MihmimyopmYyaDqGhjMCMgYjIgASARIQEhFSE1IxNlViWWaVmmi2jbrY3bJSKFaCiVEiEyIxNSNmM2IzNmnamtaprN",h2:"dnZndnZnzd39AAAAdnZndnZn////D/////////////////////////8P//8PAPAP+//7//8L8P/ADPygCgCqCgo6/A8M8PCs//+v+voPUzXTDV2jMTMxozMxEzEzMxOjNjO2qzsGZTYFAGAF0K3wD9/wOjPKrDwKPKOsOjoMvwsPoLD/CwCrCgr7V1cFUJC5m6vqrr77v6/6r7/7v7/7v7/7v7/7v7/7v6/6r7/7v6/6r6/6r7/7v7/7v6/qrp7JnFwFUFB1RTVTNVWVWTmjOkq0S0ukSiqyKyuyK1u1WyuyK0u0SyuiKlq1WxuhGiqiKkq0S0u0S0ukSlqVWSlSJUVUdHQ3c3NXdXU3c3NHdHRHdHQncnIncnJXdXUncnJHdHQncnJXdXUXcXEncnJHdHRHdHRHdHRXdXUncnJHJ1d1VydyJ0d0R0d0RydyJzdzNzdzNydyJ2d2ZydyJ0d0RydyJ0d0R0d0RydyJ0d0R0d0RydyJ3d3dydyIpJZldUt0vJP9ORO5PQv8vI/8/M/8+Mu4vJv9vYv8vJP9PQv8vJP9ORO5PQv8vJP9ORO5MQswpJ5lycicgKQCbnbve3+7//v/v7////////////v/v7////////////////////v/v7//////+/u7s7MzAyQCXknAAAAABABEFAFUDADMAAAIiIiIyMiIiAAAAAAAAAAADADMFAFUBABEAAAAAAAIyMyMiIiIiAAAAAAAAAAQFAFUAAAAAAAAAAAAEAEMyMiIiIiIyAAAAAAAAAAQAAAAAAAAAAAAFAFUEAEMyMiIiIyMyAAAAAAAAAAr/r/D6///////////////////P/8//8MyvwqAsIK//////8P8P+wC/uQJgJWBSU2/Q8N8PCt//////8Pk0mjCpqTMUMxkzMxE0EzMxOjOkPKrDwKqUoJAKAJoJrwD6/wNjO2mzsGPaNdNTUNzwwPoMD/DwD/Dw//v7/rvq7ara3ara3arZ3pnq7qrq7qrp65m1sFUEB0R2cGYKC6q5v5n6/6r7/7v7/7v7/7v6/qrr77v7/7S0u0S1ulWkqkSjqjOlqVWSmiKhqhGlqVWQlQBVVFVBRhFlalWiqSKTmjOkq0S0u0S0u0S1ulWjqzO0u0dHRHdHRXdXVHdHQ3c3NXdXUncnIXcXFXdXUHcHBXdXUXcXFXdXUncnI3c3NHdHRHdHRHdHRXdXU3c3NHJ1d1VydyJ0d0R0d0RydyJzdzNzdzNydyJ1d1VydyJ0d0RydyJ0d0R0d0RydyJ0d0R0d0RydyJ3d3dydy4vJf9fUv8uJO5NRN1PQv8vI/8+M+48MswqJapSUiIpJJlOQu4vJP9ORO5PQv8vJP9PRP9OQu4vJ/9+cu/u7+79/939/t3t7d3e3+7+/+7+/u7r7LvAygCnoncgKQCbnrvv7////v/v7//////////+/u7v7////vAAAAABABEFAFUDADMAAAIiIiIyMiIiAAAAAAAAAAADADMFAFUCACIAAAAAAAMzMzMzMjIzAAAAAAAAAAQFAFUAAAAAAAABABEEAEMzMzMzMzMzAAAAAAAAAAQAAAAAAAAAAAAFAFUEAEMyMiIiIyMyAAAAAAAAAAVlZlVFR1AAAAAAAAVlZlVlZF////7v7/////qZmp/////8/Md2dmd3d3d2d2MzND3OzOVmZmguJu5tbN3IyIiAgAAAAAAIAoeXmXl3dnZnZ3dWd2Z2ZmVmVWB1e1W+u+65uZmQkAAAAAAABwipq5upqZmJiJVUVUVUVURUVE9uZe5YUYgdFt1vZv9vZP9PQ/8/NP9PRvzAzAzAywuwvAywvAAAAAAAAAAAAAAAAA/////////////////////////////////////////v/+///O//////8P///v/v4P//////8P///P/PzPkAngzp4AAAAAAAAAAAAAAAAACgDqDg7KqQqJyKjJ7w7/z+//DwD/Dw//DwDvDg7/787/D+//jsjOzIz+9uZe5YUYgdFt1vZ/9+de5YUYgdFd1fVvzAzAzAywuwuwuwvAAAAAAAAAAAAAAAAAz/z/v8///////////////////v/+///O7P6MyOi8/v/+///O///fvf0PibiJyIgJ/s/+//8O///P/PzPkAngzp4AAAAAAAAAAAAAAAAACgDqDg7KqQqJyKjJ7w7/z+//CQDZDQ25DgCOCAjO787/D+//jsjOzIz+9vZv9vZv9vZ/9/d/9+du5pYZkdFt1vZvzAzAzAywuwuwuwvAAAAAAAAAAAAAAAAAz/z/z8///////////////////v/+///O7P6cyenM///////////vzv4PmcmZyZkJ/8////8P////////8A/w//8AAQABAAABEAEAABAADwD/Dw///w///////w//////CQDpDg7JDwCfCQnP////D///////////oKAKoKAK/9/NAAAAkHAHoKAKoIAIoKAK////AAAAoKAKoKAKAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAArQ3Q3Q3Q3AygAAEAEQAQAAAA7v7//////v7vZididydydyZyAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzQ3Q2grAzAzAEAAQAAAAEAAQ/////f3f3f3/ViVSVSZSZiZi",rcenter:"dnZndnZn3+/+AAAAdnZndnZnBSVSVVVl////AAAANTVzVlZl////hYWI//////////3/zf/PNkZkMxMh////AAAANydCRUVk////hnZn/v7//v7v7/nrab5r7s68M4N4C/v/IoJomenucoKYwHAHcBABEIAIgMAMqZmJiZmpAAAAAAAAwJAJkBABEFAFUMAMMiISESEyAAAAAAAAAIBIpsZ87d0NAAAAkhIRloZYAHBHcQEA0NANAAAAABARppZZAJBJghIB0NANAAAAABARpqZqprZrgxMB0PDfAAAAAKBKp7drggIAx8d83w/QAAAAxsZ8AIA4ggIAAJBJDg7QAAAAx8d8ABABkhIBAIBIDg7gAAAAx8d8ABARtrZbEJBJDt79AAAAx8d8ghIRtLRb2OiO////ERER6OiO5+eOtLRbo7Nb////ERER6OiO2Oh+6OiOtLRb////ERER6OiO6OiOcZFJpqZa7Oy+AAAAtqZac3NHt7d7urqr////ERER2sqssLALx8d8YKBq+/vPAAAAx8d8tqZK29u9ybmr////EREB29u9sMAMAAAAAAAAAAAAABABEAAAAAAAAAAAAAAAAAAAAAAAvQ3AyAhgawuwEAEQAQAAAAAA7///+uqurf3vZjZjVjVTVTZTABABEBABEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAuwuAiAjQ3Q2wAAAAEAEQEQAQ3f2uq9v////fVTRTVDZTVjVTpqZ6p5dZlZV5l4dIhHQncqJqAAAAAAAAAAAAAAAAAAAAAAAAvuu+e7vu7+7/7+/v/u/+7//e6+672+uLu+t7h7d7/e/d7f2tu+trdrZrc3dDhHQTtoum2rpW+9/L7PybUxWDqFhjMBMgYjIQAhASEQFSJRJ1VyeVVRWVmVmli2jbrY3rIxJjZiZzFlFGFBSGe5erWnrbnanNnJzt",obs:"dnZndnZn/d39AAAAdnZndnZn29ut2tqt2tq928usytqt2tq928u8y9ud2cm8y8usytqt2tq97g7g7Q3Q3Q3Q3Q3g7g7Q3g7gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA////////////////////////////////////////////////////////qQmQmQmAiQmAiQmAiAiQmAiQmQmg7Q3g7Q3g/Q7w7g/g7w/g/w7w7g3g////////////////////////////////////////////////////////7Q3Q3g7Q3Q3g7AzQ3g7Q3Q3g7Q3g7g3g7Q7g7g7g7g7g7g7g3g7Q7g7g/////////////////////////////////////////////////////////w/w/w/w/w/w/w/w/w/w/w/w/w/wmimSmSqSqiqiuiqyqimiqSmimSqS8PAP8PAP8PAP8PAP8PAP8PAPAAAAAAAAAAAAMzMzMzIzMjMz///////////////////////////////////////////////////////////////f/////////////////t/+///+4N7g/u7QDtDu3g7+797//+///9//////////////797//+//7/7/3+//////////////////AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3////////////v/v7v///f7f3P///PzPzP///f/f3P3P2MyNhcx8xnxsYX2M2469tY7O7c/e2cYQaByGhREAEQUREQAAAQEQFQBQBlVgaVVgWmmlrGjFjczY38FxGHWBjHGFFoFhbIbJa8W2vsr8rfna3/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA3v3OnNzu7/7/7+/////////////f/f3P/f+tyvqd///f7f3Py+xrlsZbpZplxqYF2M3I/NxY/f/9///NYRaByGhREBEAUBAAARARAQFRFxGHWBjHdhfGzHzGi1jbzY3rBQBlVgaVGFFoBhbIjcjNXIz9z8z/z8//yMiMyMiMyKhqppZZlbV7t8eMAAAAAAAAAAAAAAAAAAAAAAAA3/3fvd3//////////v/u/v7e7v6+2+ue7f6tmuq9///f/f2/2/2LuNh7prpmlqYmt5un2rpX7d79/++9czeDuHhzMDMwczMgAzAjIgJTNzOHWDi3dze3u3u3i3jbvY37NiOGeDi2J1JnJiaXjbitWordv7v/v7//ppZZlaV6p8eMyMiMyMiMyKhqAAAAAAAAAAAAAAAAAAAAAAAA/v/evf3e7/7v3u7v////7//////f/f2///+/u/u/7O682+uc2t2KuNhat7t3t7c32L24+9t4/f/d7f29YiaCmGhSICIwUyMwAyAzMwNzNiOGeDi2ZiaWuWmWili6m4vaNzOHWDi3OHN4Nze4jbi9e4v9nJncvZ3s",bus:"hoZohoZo3d3dAAAAhoZohoZozPz//////////////////8/MzHx3dwcAAAAAAAAAAHB3d8fMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAzPz//////////////////8/MzHx3dwcAAAAAAAAAAHB3d8fMzc3s7s7s7c3My8uckMCcm8vMhyqCiiqCmieSZyNiAyMCUydSzPz//////w8AAPD//////8/MzHx3dwcAAAAAAAAAAHB3d8fMeBiRkBCRmBhhZBQhIBAxNhZxdhlxCRoBmheRZxJhAhIBQhZBzPz//////////////////8/MzHx3dwcAAAAAAAAAAHB3d8fMeCiiqCiiqSlydCQyMCBCRiZy3M7c7s7s3szcvMm8CckMucy82dmd2dmd////IxMh/PzP/PzP0AAQAdEN0AAQAdENcABgYABwMzMzMzMz",bike:"dnZndnZn/f3/AAAAdnZndnZn7v7v/u7u////iYmo3NzN////UGAGYMAMwLALsFAFAAAAAAAAAAAAAAAAUJAJkMAMwHAHcFAFAAAAAAAAAAAAAAAAV1c1U4OIiMjMzJyZmQkAAAAAAAAAAFB1m4uooIBYUIBoaIiYhmmGmWeWV2RWNGY2idnd3a2aqVk1U3NndgYAAAAAAAAAAICYm5u5u5uZmJh5eJiZhnaHhnaHRnVHRXZHd5eJmbm7ioqoAQEAtLRLlHQXlpZ5y8u8d3d3AQEAxMRMo6NKRkY0Q3Nndtbd3Z2ZmQkAAAAAAAAAAEBkd3eHh3dXVHRHRHR3hmmGiWeGV2RWNGY2idnd3a2aqUk0Q3NXdQUAAAAAAAAAAICYeGiGiWlmY2M2NGR2hXaHhnaHRnVHNXU3d5eJdoZ4emqWEQEApKRKtLRbhoZomJh5ZmZmEQEAxLRLo6NaVjZDNHRndtbd3Z2ZmQkAAAAAAAAAAFBlaGiGh2dWVGQ2NGRmhXmHiXeHV3RXNHU3iMjMzJyZmTlDNGRGZAQAAAAAAAAAAICIeHiXmHhnZHQ3NXV3dnZ3dnZ3RnVHRXZHd5eJd5d5imqWEQEApKRKtLRblZVph4d4ZVVVEQEAxMRMk5NZZzdTNYV4h9fd3Z2ZmQkAAAAAAAAAAGB2aGiGiGhmZGQ2NGRmuYq4CoYIBoYIdol4h9fd3b2rujpDNHRXdQUAAAAAAAAAAIB4eHiHiHhnZHQ3NXV3qIuoq4ioeId4d4h4upqZd4d4e2u2EQEAlJQ5cZFZurqrh5d5d3d3EQEApKRKk5NZ4OAO4OAO////AAAA4OAO0NAN3AwAANDNCAiQISES3NzNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fzf3////////////////////f/f3P///PzPzP///f/f3P3P2MyNhcx8xnxsYX2M24+9tI/f/t/v7NYRaByGhREBEQUREQARAREQFBFRGFSBjFVhXGzFzGjFjczY38FxGHWBjHGEFoFhbIjci9S4v9z8zvzs7/",ev:"dnZndnZn7///AAAAdnZndnZnUEAEcHAHz8/8AAAAcHAHUEAEUFAFMFAFv7/7AAAAcHAHUFAFcHAHMFAF39/9AAAAcHAHYFAFoKAKoKAKZWVWAAAAkJAJ0NANqamamqq6AwMwERERmqqaAAAAoKAKkIAIZGRWAAAAkJAJ0NANqqqqqpqZAwNAISESqqqqAAAA////////////vLzL/e3u////cIAIgOAO4PAP8HAHAAAAAAAAAAAAAAAAcPAP8NAN0IAIgHAHAAAAAAAAAAAAAAAAhXVXqKh6z7/7AAAAqKh6hZVpmJh5urqrz8/8AAAAsLALkJAJqKh6lJRpz+/+AAAAp6d6dYVoubmbiKiK7+/+AAAAsLALkIAI",tram:"hoZohoZo3d3tAAAAZHRHhoZo/v7v/v7v////mZmZ7e3u/v7vAAAAAAAAAAAAAAAA////////AAAAAAAAAAAAAAAAAAAAAAAA////////AAAAAAAAAAAAAAAAAAAAAAAA////////AAAAAAAAmKiKmJiZdGQ2EREReHiX29u9dnZndnZn3u7uAAAAQGAmYGAmdnZndnZn7u7+AAAAcHAnQGAmZmZmZmZm7+/+AAAAZmZmUlJFyMiMyMiMqprJAAAAyMiMqLiLZmZWZmZWZ1d1AQEQy8u8qamq3NzN3NzN////RERE3NzNusrMcIAIcIAI////IjIj4OAO0NAN7u7u7u7u////iIiI7u7u7t7tgHAHcGAGYEAEQJAJkKAKoIAIAAAQEQEAAAAAAAAAAAAAAAAA2Y25q9u5lYmVuZl1VYU1c1MlWoVaJVWarYqtmqqtl3mnupp3uLuIqLhYp6pnlqY3VZU1I1M1NCNUdTVkUhVidlZSIBIgUiIwARAhMgIxFRE1MxNlVRV1Z1d1aFaoemq4JzKHWCinJTJlNiaVNGM0MzMkd3dXZXV3oKAKoJAJkFAFUFAFUHAHcKAKAAAAAAAAAAAAAAAAAAAAAAAAiVipeoqpllmmqpqmZVZFpGRVVlU2U1NGaFZ4R2d4q6qrqqqrqqp6d6dadXdFRHQlMkMyUzNCRlSmqkqGcydjpnZTMCMgUjIgAiAiIgJCJiJGRCSGZya3i2unalaqqmqqJSJ1Vyd1IkJCJCRCRoQ2Q0NWu6urirqr",metro:"dnZndnZn3+/+AAAAdnZndnZnRkYUQ0NkAAAAAAAARUV0QEBU/v7v/v7v////h3eH/t7d/v7vISFCQ0M0AAAAAAAAIREBRUVUQkIEICASAAAAAAAAEBAxQEAEISESRkZkAAAAAAAAREREEBAhRkZkIRFBAAAAAAAANzdzIREBZTUzM2Nmipq5AAAAYIAoAAAAYGAGYFAFrLzLAAAAcHAHAAAAUFAFQGAGy8vsAAAAMGAGABABUEAEUBABsODuAAAAUGAGEBAB8AAAAOAO4AAAAPAPAAAAAAAAAAAAAAAAqdnN3Pz//////////////////////////////+/u7r7LvKya////////////////////////7f/v////////7/7v7v3v3f3fd2d2ZmZ2d2d2dmZ2/////+/u3d3d3d3dAAAAEiIi3c28Z3eHx6dqpnZHdIRYhbV7t8eMyMh8AAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///u7v7e7e3O7/6/y+u///+/u/u//e/N/Py92/2LuNh7t7t3t7c3t7uHyLhH2M2469toYiaCuGhyICIwcyMwAiAyMwNCJSJVRSVlViWGaFi2i3jLvIz7NzOHeDi3N0N3Nze3WGWISFjIjbi9a4vtyLiLuJhZlXUncoJYhbWLuMiMAAAAAAAAAAAAAAAAAAAAAAAA///fvf3//v/+///+7f7N/Oyt3f2dqdmd3/2fmdm////f/f2/2/2LuNh7l7lnlpY3lZl1p5dFyazJ/MyJcyeDuHhzMCMwczMwASAhMgJBFSFVRRWFVyWnilq3i3jbvY37NzOHeDi3JUJlNiaVWYV5R1epr7rPjKz/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/v/OvPye7v5eleW+7/7vvu7////f/f2///+/u/u/VLU0k1NEx5x3t8c3tbtVtbUF2L24+9tY7f69u+utIAIQQSEwAAAAMAAAAAAAAABQBACEWAikQgRyp0dCFzE3QxOXBQB1Nwe1CFBYBQW4jai9W4v9dEe0q3u0lpZpY3NXuOjOAAAAMmJWlpZp",avemid:"hoZohoZo////AAAAhoZohoZoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3////////////////////f/f2///+/u/u////f/f2/2v16t9dKtbtVtbUF1723+9tX/f/9//+9UAVwt1dAAAAAQAAAAAAAAABQBQB1Vwe1VQW1u1u1ekfavX36BQB1Rwe1B1BXBQW3fbe9W3v9v7v/v7//AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA///fvf3////////////////////P/Py///+/u/u////f/f2/2/17t9dbtbtVtbUFx7yn+spH/P/8//+8UAVwt1dQAAAAUAAAAAAAAABABQB1Rwe1VQW1u1u1e1fbvX37BQB1Vwe1B0BXBQW3fLesSnr8v7v/v7//d3dnd3d3////AAAAd3d3d3d3d3d3ZnZn////AAAAd3d3d3d3"};var Z=n=>document.querySelector(n),Wc="ecocity-v4",Fe=Math.PI,P=null,H=null,xe="menu",mn="hand",pn="",Te=1,lr=!1,Os=new Uint8Array(4356),ur=new Float64Array(4356),Aa=!0,He=!0,ii={first:"",now:""},ri=Z("#c"),gn;try{gn=new Rc({canvas:ri,antialias:!0,powerPreference:"high-performance"})}catch(n){throw Z("#load").textContent="\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uD654\uBA74\uC744 \uCF24 \uC218 \uC5C6\uC5B4\uC694 (WebGL \uAEBC\uC9D0).",n}var Zh=Math.min(window.devicePixelRatio||1,1.25),ho=3;gn.setPixelRatio(Zh);gn.shadowMap.enabled=!0;gn.shadowMap.type=tr;gn.shadowMap.autoUpdate=!1;gn.toneMapping=qa;gn.toneMappingExposure=1.18;var Xe=new zr,xn=new Ln(32,1,1,700),sM=new Rt(9425151),rM=new Rt(11643026),aM=new Rt(14542832),oM=new Rt(858678),kc=new Rt;Xe.fog=new Pa(9425151,40,110);var Oh=new Vr(16777215,9413242,1.5),qn=new Gr(16773328,2.6);qn.position.set(-16,14,10);qn.castShadow=!0;qn.shadow.mapSize.set(2048,2048);Object.assign(qn.shadow.camera,{left:-21,right:21,top:21,bottom:-21,near:1,far:70});qn.shadow.bias=-4e-4;qn.shadow.normalBias=.02;qn.shadow.camera.updateProjectionMatrix();Xe.add(Oh,qn,qn.target);var xf=1e9,vf=1e9,Wh=Bc%3*22+22/2-66/2,qh=(Bc/3|0)*22+22/2-66/2,_t={tx:Wh,tz:qh,d:34,yaw:Fe/4,yawTo:Fe/4,pitch:.74};function kn(){let n=Math.cos(_t.pitch),t=Math.sin(_t.pitch);xn.position.set(_t.tx+_t.d*n*Math.sin(_t.yaw),Math.max(.7,_t.d*t),_t.tz+_t.d*n*Math.cos(_t.yaw));let e=Math.round(_t.tx/5)*5,i=Math.round(_t.tz/5)*5;(e!==xf||i!==vf)&&(xf=e,vf=i,qn.target.position.set(e,0,i),qn.position.set(e-16,14,i+10),gn.shadowMap.needsUpdate=!0),xn.lookAt(_t.tx,0,_t.tz),Xe.fog.near=_t.d*1.15,Xe.fog.far=_t.d*(3.6+(1-t)*9)}function tl(){let n=innerWidth,t=innerHeight;gn.setPixelRatio(Zh),gn.setSize(n,t,!1),xn.aspect=n/t,xn.updateProjectionMatrix(),He=!0}addEventListener("resize",tl);var fn={uNight:{value:0},uAmt:{value:0},uSnow:{value:0},uSeason:{value:new Rt(16777215)},uT:{value:0}};function Yf(n,t){let e=new $s(n);return e.onBeforeCompile=i=>{Object.assign(i.uniforms,fn),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 fx;varying vec3 vFx;varying vec3 vW;uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vFx=fx;
#ifdef USE_INSTANCING
transformed.x+=sin(uT*1.7+instanceMatrix[3].x*1.3+instanceMatrix[3].z*.7)*.04*fx.y*position.y;
#endif
vW=(modelMatrix*vec4(transformed,1.)).xyz;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vFx;varying vec3 vW;uniform float uNight,uAmt,uSnow,uT;uniform vec3 uSeason;`).replace("#include <color_fragment>",`#include <color_fragment>
`+(t?"diffuseColor.rgb+=.03*sin(vW.x*5.+uT*1.7)*sin(vW.z*4.-uT*1.3)+.02*sin(vW.z*9.+vW.x*3.+uT*2.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.75,.86,.95),uSnow*.35);":"float lum=dot(diffuseColor.rgb,vec3(.4,.9,.3));diffuseColor.rgb=mix(diffuseColor.rgb,uSeason*(.8+lum*.7),vFx.y*uAmt);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.9,.94,1.),vFx.z*uSnow);")).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance+=vFx.x*uNight*vec3(1.,.74,.36)*4.2;`)},e}var Co=Yf({vertexColors:!0}),Jf=new Rt,AM=n=>{let t=atob(n),e=new Uint8Array(t.length*2);for(let i=0;i<t.length;i++){let s=t.charCodeAt(i);e[i*2]=(s>>4)*17,e[i*2+1]=(s&15)*17}return e},fe={},Xf={},hr={car:70,busv:16,tramv:8,person:44,rider:24,smoke:110,bird:14,boat:4,blade:256,hill:40},_o={car:1,busv:1,tramv:1,person:1,rider:1,smoke:1,bird:1,boat:1,blade:1},cM={hwy:1,hwyl:1,brtl:1,zebra:1,rotc:1,road:1,ave:1,avemid:1,dash:1,path:1,curb:1,smoke:1,bird:1,lamp:1,car:1,busv:1,tramv:1,person:1,rider:1,boat:1,hill:1,wetland:1},lM=new $s({vertexColors:!0,transparent:!0,opacity:.62,depthWrite:!1});function Yh(n,t,e){let i=new Ts(t,n==="smoke"?lM:Co,e);return i.count=0,i.frustumCulled=!1,_o[n]&&i.instanceMatrix.setUsage(Sc),i.castShadow=!cM[n],i.receiveShadow=n!=="smoke"&&!_o[n],fe[n]=i,Xe.add(i),i}var Lh={};function Jh(n){if(!Lh[n]){let t=Lh[n]=Gc(De[n],Nh[n]&&AM(Nh[n]));t.computeBoundingBox(),Xf[n]=t.boundingBox.max.y}return Lh[n]}for(let n in hr)Yh(n,Jh(n),hr[n]);function hM(n){let t=fe[n],e=Yh(n,t.geometry,t.instanceMatrix.count*2);return e.instanceMatrix.array.set(t.instanceMatrix.array),t.instanceColor&&(e.setColorAt(0,Jf.set(16777215)),e.instanceColor.array.set(t.instanceColor.array)),e.count=t.count,Xe.remove(t),t.dispose(),e}var pi=new Ts(new Di(.07,.07,.07),new ci,260);pi.count=0;pi.frustumCulled=!1;pi.instanceMatrix.setUsage(Sc);Xe.add(pi);var Yi=new be,ke=new k,Ji=new Ai,Xi=new k,jf=new k(0,1,0),uM=new k(0,0,1);function sn(n,t,e,i,s=0,r=1,a=r,o=r){let A=fe[n]||Yh(n,Jh(n),48);if(A.count>=A.instanceMatrix.count){if(_o[n]||n==="hill")return-1;A=hM(n)}return ke.set(t,e,i),Ji.setFromAxisAngle(jf,s),Xi.set(r,a,o),Yi.compose(ke,Ji,Xi),A.setMatrixAt(A.count,Yi),A.count++}var re=n=>n-66/2+.5,Mf=new Bn,co;function Kf(){let n=[],t=[],e=[],i=[],s=(l,u,h,d,g,_)=>{n.push(l,g,u,l,g,d,h,g,d,l,g,u,h,g,d,h,g,u);for(let p=0;p<6;p++)t.push(_.r,_.g,_.b),e.push(0,1,0),i.push(0,0,1)},r=new Rt(9687669),a=new Rt(9095788),o=new Rt(14274458),A=new Rt,c=l=>{let u=Math.max(0,Math.min(65,l));for(let h=0;h<66;h++)if(P.ter[le(h,u)]===1)return h;return 0};for(let l=-34;l<66;l++)for(let u=-34;u<100;u++){let h=u>=0&&l>=0&&u<66&&l<66;if(!(!h&&l>=63)){if(h){let d=le(u,l);if(P.ter[d]===1)continue;let g=!1;for(let[_,p]of Fn){let f=u+_,y=l+p;f>=0&&y>=0&&f<66&&y<66&&P.ter[le(f,y)]===1&&(g=!0)}A.copy(u+l&1?r:a),g&&A.lerp(o,.45)}else{let d=c(l);if(u===d||u===d+1)continue;A.set(8438372),u+l&1&&A.multiplyScalar(.97),(u===d-1||u===d+2)&&A.lerp(o,.4)}s(re(u)-.5,re(l)-.5,re(u)+.5,re(l)+.5,0,A)}}for(let[l,u]of[["position",n],["normal",e],["color",t],["fx",i]])Mf.setAttribute(l,new hn(new Float32Array(u),3));co||(co=new qe(Mf,Co),co.frustumCulled=!1,co.receiveShadow=!0,Xe.add(co))}var ra=Yf({color:5093608},!0),Xh=new qe(new $n(134,134).rotateX(-Fe/2),ra),$f=new qe(new $n(1400,700).rotateX(-Fe/2),ra);$f.position.set(0,-.07,66/2-3+350);Xe.add($f);Xh.position.y=-.07;Xh.receiveShadow=!0;Xe.add(Xh);var jh=new qe(new $n(1400,1400).rotateX(-Fe/2),new $s({color:8174944}));jh.position.y=-.09;Xe.add(jh);var Eo=new Ks(480,3),Zc=new Float32Array(Eo.attributes.position.count*3);Eo.setAttribute("color",new hn(Zc,3));var tp=new qe(Eo,new ci({vertexColors:!0,side:wn,fog:!1,depthWrite:!1}));tp.renderOrder=-1;Xe.add(tp);var Hc=new Rt;function dM(n){let t=Eo.attributes.position;Hc.copy(n).multiply(Jf.setRGB(.42,.62,1));for(let e=0;e<t.count;e++){let i=Math.max(0,Math.min(1,t.getY(e)/480*2.2)),s=i*(2-i);Zc[e*3]=n.r+(Hc.r-n.r)*s,Zc[e*3+1]=n.g+(Hc.g-n.g)*s,Zc[e*3+2]=n.b+(Hc.b-n.b)*s}Eo.attributes.color.needsUpdate=!0}{let n=[],t=5,e=()=>((t=Math.imul(t,1664525)+1013904223|0)>>>0)/4294967296;for(let s=0;s<46;s++){let r=s/46*6.283+e()*.1,a=105+e()*70,o=16+e()*26,A=20+e()*22,c=Math.cos(r)*a*1.25,l=Math.sin(r)*a*1.25;l>20||(n.push(ki(A,o,6,s%3?6262650:7117440,c,o/2-1,l,0,e()*3)),o>26&&n.push(Gt(ki(A*.34,o*.34,6,15331828,c,o*.83-1,l,0,e()*3),.3)))}let i=new qe(Gc(n),Co);i.frustumCulled=!1,Xe.add(i)}function ep(){fe.hill.count=0;let n=11,t=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,e=[];for(let i=0;i<500&&e.length<170;i++){let s=Math.floor(t()*100)-17,r=Math.floor(t()*100)-17;if(s>=-1&&r>=-1&&s<=66&&r<=66||r>=61)continue;let a=Math.max(0,Math.min(65,r)),o=!1;for(let A=0;A<66;A++)P.ter[le(A,a)]===1&&Math.abs(A-s)<3&&(o=!0);o||e.push([s,r,t()])}return e.forEach((i,s)=>{s%5===0&&fe.hill.count<26&&sn("hill",re(i[0]),-.1,re(i[1]),i[2]*6,2.5+i[2]*3,2+i[2]*3,2.5+i[2]*2.5)}),fe.hill.instanceMatrix.needsUpdate=!0,e}var Kh=[],mi=new Ts(new $n(.98,.98).rotateX(-Fe/2),new ci({transparent:!0,opacity:.62,depthWrite:!1}),4356);mi.count=0;mi.frustumCulled=!1;mi.renderOrder=2;Xe.add(mi);var np=new ci({color:3526783,transparent:!0,opacity:.55,depthWrite:!1}),Zi=new qe(new $n(1,1).rotateX(-Fe/2),np);Zi.position.y=.06;Zi.visible=!1;Zi.renderOrder=3;Xe.add(Zi);var us=new qe(new Va(.96,1,48).rotateX(-Fe/2),new ci({color:16777215,transparent:!0,opacity:.85,depthWrite:!1}));us.position.y=.07;us.visible=!1;us.renderOrder=3;Xe.add(us);var fM=[...Array(9).keys()].map(n=>{let t=new qe(new $n(22,22).rotateX(-Fe/2),new ci({color:1845800,transparent:!0,opacity:.42,depthWrite:!1}));return t.position.set(n%3*22-66/2+22/2,.045,(n/3|0)*22-66/2+22/2),t.renderOrder=1,t.visible=!1,Xe.add(t),t}),bo=!1,Vh=[],Gh=[],ip=new Array(4356).fill(""),sp=new Float32Array(4356),yf=[16777215,16773352,15266815,16775388,15662056,16182527,16777215,15921906].map(n=>new Rt(n)),pM=(n,t)=>{let e=ur[n];if(!e)return 1;let i=(t-e)/560;if(i>=1)return ur[n]=0,1;bo=!0;let s=1-i;return 1+.3*Math.sin(i*9)*s-s*s*s},Ar=n=>(Math.imul(n+7,2654435761)>>>0)/4294967296,$h=n=>(Xf[ip[n]]||.5)*(sp[n]||1),mM={bus:1,school:1,clinic:1,recycle:1,water:1,fire:1,library:1,museum:1,bike:1,ev:1,tram:1,metro:1,burn:1,gas:1},_f=(n,t)=>n>=0&&t>=0&&n<66&&t<66&&Kr(P.t[le(n,t)]),Ef={road:"road",ave:"ave",hwy:"hwy",rotary:"road",cross:"road",brt:"road",path:"path"};function gM(n,t){let e=n==="tree"?"forest":n,i=mf[e];return i?e+i[t*i.length|0]:e}function kh(n){for(let e in fe)!_o[e]&&e!=="hill"&&(fe[e].count=0);let t=Aa;Vh.length=0,Gh.length=0,bo=!1;for(let e of Kh)sn(e[2]>.5?"foresta":"forestb",re(e[0]),0,re(e[1]),e[2]*6,.9+e[2]*.5);for(let e=0;e<66;e++)for(let i=0;i<66;i++){let s=le(i,e),r=P.t[s],a=re(i),o=re(e);if(!r){P.ter[s]===2&&sn(Ar(s+3)>.45?"foresta":"forestb",a,0,o,(Ar(s)*4|0)*Fe/2,.9+Ar(s+9)*.25);continue}if(r==="#")continue;let A=pM(s,n);if(Ef[r]){let p=P.ter[s]===1,f=p?.03:0;sn(Ef[r],a,f,o,0,1,A,1);let y=Fn.map(([S,m])=>_f(i+S,e+m)),I=y[0]&&y[2]&&!y[1]&&!y[3],E=y[1]&&y[3]&&!y[0]&&!y[2],T=E?Fe/2:0;p?Fn.forEach((S,m)=>{y[m]||sn("rail",a,.03,o,m*Fe/2)}):r!=="path"&&Fn.forEach((S,m)=>{y[m]||sn("curb",a,0,o,m*Fe/2)}),r==="road"&&(I||E)?sn("dash",a,f,o,T):r==="ave"&&(I||E)&&!p?sn("avemid",a,0,o,T,1,A,1):r==="hwy"&&(I||E)?sn("hwyl",a,f,o,T):r==="brt"&&(I||E)?sn("brtl",a,f,o,T):r==="cross"?sn("zebra",a,f,o,E?0:Fe/2):r==="rotary"&&sn("rotc",a,f,o,0,1,A,1),r!=="path"&&r!=="rotary"&&r!=="cross"&&(i+e*2)%3===0&&!p&&sn("lamp",a,0,o,(i&1)*Fe);continue}let c=wt[r],l=c.size===2;l&&(a+=.5,o+=.5);let u=0;if(!l&&(c.acc||mM[r]))for(let p=0;p<4;p++){let[f,y]=Fn[p];if(_f(i+f,e+y)){u=p*Fe/2;break}}let h=gM(r,Ar(s)),d=gf[r],g=d?d[0]*(1+(Ar(s+5)-.5)*d[1]):1;ip[s]=h,sp[s]=g;let _=sn(h,a,0,o,u,c.cap>=1200?1:A,A*g,c.cap>=1200?1:A);if(c.cap&&_>=0&&fe[h].setColorAt(_,yf[Ar(s+1)*yf.length|0]),Ph[h]){let p=Math.cos(u),f=Math.sin(u);for(let y of Ph[h])Vh.push([a+y[0]*p+y[2]*f,y[1]*g,o-y[0]*f+y[2]*p,y[3]])}r==="wind"&&Gh.push([a,1.32*A,o+.12,Ar(s)*6])}for(let e in fe)if(!_o[e]){let i=fe[e].instanceMatrix;i.clearUpdateRanges(),i.addUpdateRange(0,fe[e].count*16),i.needsUpdate=!0;let s=fe[e].instanceColor;s&&(s.clearUpdateRanges(),s.addUpdateRange(0,fe[e].count*3),s.needsUpdate=!0)}for(let e=0;e<9;e++)fM[e].visible=!P.own[e];rp(),Aa=!1,He=!0,(t||!bo)&&(gn.shadowMap.needsUpdate=!0)}var bf=new Rt;function rp(){if(mi.count=0,!pn||!H)return;let n=(t,e,i,s)=>{ke.set(re(t%66),.05,re(t/66|0)),Ji.identity(),Xi.set(1,1,1),Yi.compose(ke,Ji,Xi),mi.setMatrixAt(mi.count,Yi),bf.setRGB(e,i,s),mi.setColorAt(mi.count++,bf)};for(let t=0;t<4356;t++)if(pn==="air"){let e=Math.min(1,H.P[t]/3);e>.08?n(t,.35+.5*e,.3-.25*e,.45-.3*e):P.ter[t]!==1&&n(t,.3,.85,.45)}else if(pn==="move")if(ei(P.t[t])){let e=Math.min(1,H.cong[t]/1.3);n(t,e<.5?e*2:1,e<.5?.85:.85*(1-e)*2,.1)}else Lc(P.t[t])&&H.red[t]>0&&n(t,.2,.6,1);else if(H.cov[pn])Lc(P.t[t])?n(t,H.cov[pn][t]?.2:1,H.cov[pn][t]?.75:.25,.2):H.cov[pn][t]&&P.ter[t]!==1&&Xr(P,t)&&n(t,.25,.55,.95);else if(pn==="happy"&&Lc(P.t[t])){let e=H.hap[t]/100;n(t,e<.6?1:(1-e)*2.5,e<.6?e*1.4:.85,.15)}mi.instanceMatrix.needsUpdate=!0,mi.instanceColor&&(mi.instanceColor.needsUpdate=!0)}var fi=[],Ii=[],cr=[],Vs=[],xM=[16777215,16765503,5086688,16743074,10216804,16752451].map(n=>new Rt(n)),uo=[16735603,16765503,5099745,10216804,16752451,13079274,16777215].map(n=>new Rt(n));function dr(n,t){let e=n%66,i=n/66|0,s=[];for(let[r,a]of Fn){let o=e+r,A=i+a;o>=0&&A>=0&&o<66&&A<66&&(t==="road"?ei(P.t[le(o,A)]):P.t[le(o,A)]===t)&&s.push(le(o,A))}return s}function Po(){let n=[],t=[],e=[];for(let l=0;l<4356;l++){let u=P.t[l];ei(u)?n.push(l):u==="path"?t.push(l):(u==="park"||u==="play"||u==="bigpark"||u==="garden")&&e.push(l)}let i=n.filter(l=>H.load[l]>0),s=n.length?Math.min(hr.car,Math.round(4+H.carTrips/500)):0,r=n.length>3?Math.min(hr.busv,H.busN*2):0;for(let l=fi.length-1;l>=0;l--)(!ei(P.t[fi[l].a])||!ei(P.t[fi[l].b]))&&fi.splice(l,1);let a=l=>fi.reduce((u,h)=>u+(h.bus===l),0),o=l=>{let u=!l&&i.length?i:n,h=u[Math.random()*u.length|0],d=dr(h,"road");d.length&&fi.push({a:h,b:d[Math.random()*d.length|0],t:Math.random(),v:l?1.3:1.6+Math.random()*.8,bus:l,tram:l&&(H.cnt.tram||H.cnt.metro)&&Math.random()<.45,c:Math.random()*6|0})};for(let l=0;l<80&&a(!1)<s;l++)o(!1);for(let l=0;l<40&&a(!0)<r;l++)o(!0);for(;a(!1)>s;)fi.splice(fi.findIndex(l=>!l.bus),1);for(;a(!0)>r;)fi.splice(fi.findIndex(l=>l.bus),1);for(let l=Ii.length-1;l>=0;l--){let u=Ii[l];(u.park?!wt[P.t[u.a]]||!wt[P.t[u.a]].green:P.t[u.a]!=="path"||P.t[u.b]!=="path")&&Ii.splice(l,1)}let A=H.pop>0?1:0,c=A*Math.min(hr.person,Math.round(t.length*.8+e.length*.6));for(let l=0;l<120&&Ii.length<c;l++)if(t.length&&(Math.random()<.65||!e.length)){let u=t[Math.random()*t.length|0],h=dr(u,"path");if(!h.length){Ii.push({park:1,a:u,ph:Math.random()*6,c:Math.random()*7|0});continue}let d=Math.random()<.4;Ii.push({a:u,b:h[Math.random()*h.length|0],t:Math.random(),v:d?1.2:.45,bike:d,c:Math.random()*7|0,o:(Math.random()-.5)*.4})}else if(e.length)Ii.push({park:1,a:e[Math.random()*e.length|0],ph:Math.random()*6,c:Math.random()*7|0});else break;for(;Ii.length>c;)Ii.pop()}function ap(n,t){fe.car.count=0,fe.busv.count=0,fe.tramv.count=0,fe.person.count=0,fe.rider.count=0;for(let e of fi){let i=Math.min(1,Math.max(.25,1.4-H.cong[e.a]));if(e.t+=n*e.v*(e.bus?1:i),e.t>=1){e.t-=1;let h=dr(e.b,"road").filter(g=>g!==e.a),d=h.length?h[Math.random()*h.length|0]:e.a;e.a=e.b,e.b=d}let s=re(e.a%66),r=re(e.a/66|0),a=re(e.b%66),o=re(e.b/66|0),A=a-s,c=o-r,l=(P.ter[e.a]===1?.03:0)+.025,u=sn(e.bus?e.tram?"tramv":"busv":"car",s+A*e.t-c*.17,l,r+c*e.t+A*.17,Math.atan2(A,c));!e.bus&&u>=0&&fe.car.setColorAt(u,xM[e.c])}for(let e of Ii){let i,s="person";if(e.park){let r=wt[P.t[e.a]]&&wt[P.t[e.a]].size===2?.5:0,a=t*.5+e.ph,o=(.22+.1*Math.sin(e.ph*3))*(r?3:1);i=sn("person",re(e.a%66)+r+Math.cos(a)*o,.03+Math.abs(Math.sin(t*6+e.ph))*.02,re(e.a/66|0)+r+Math.sin(a)*o,-a)}else{if(e.t+=n*e.v,e.t>=1){e.t-=1;let l=dr(e.b,"path").filter(h=>h!==e.a),u=l.length?l[Math.random()*l.length|0]:e.a;e.a=e.b,e.b=u}let r=re(e.a%66),a=re(e.a/66|0),o=re(e.b%66)-r,A=re(e.b/66|0)-a,c=P.ter[e.a]===1?.06:.03;s=e.bike?"rider":"person",i=sn(s,r+o*e.t-A*e.o,c+(e.bike?0:Math.abs(Math.sin(t*9+e.c))*.015),a+A*e.t+o*e.o,Math.atan2(o,A))}i>=0&&fe[s].setColorAt(i,uo[e.c])}for(let e of["car","busv","tramv","person","rider"])fe[e].instanceMatrix.needsUpdate=!0,fe[e].instanceColor&&(fe[e].instanceColor.needsUpdate=!0)}var vM=new Rt(5593180),Sf=new Rt;function MM(n,t){if(t)for(let e of Vh)Math.random()<n*3*e[3]&&cr.length<hr.smoke&&cr.push({x:e[0],y:e[1],z:e[2],t:0,s:e[3]});fe.smoke.count=0;for(let e=cr.length-1;e>=0;e--){let i=cr[e];if(i.t+=n,i.t>2.6){cr.splice(e,1);continue}let s=sn("smoke",i.x+i.t*.22,i.y+i.t*.55,i.z+i.t*.08,0,(.7+i.t*.9)*(i.s>1.5?1.5:1));s>=0&&(Sf.copy(vM).multiplyScalar(1+i.t*.5),fe.smoke.setColorAt(s,Sf))}fe.smoke.instanceMatrix.needsUpdate=!0,fe.smoke.instanceColor&&(fe.smoke.instanceColor.needsUpdate=!0)}function ca(n,t,e,i,s,r=2,a=6,o=1,A=1){for(let c=0;c<i&&Vs.length<255;c++){let l=Math.random()*6.283,u=Math.acos(Math.random()*2-1),h=r*(.5+Math.random()*.6);Vs.push({x:n,y:t,z:e,vx:Math.sin(u)*Math.cos(l)*h,vy:Math.cos(u)*h*(A?0:1)+(A?h*(.6+Math.random()*.8):0),vz:Math.sin(u)*Math.sin(l)*h,g:a,t:0,l:o*(.7+Math.random()*.5),c:s[Math.random()*s.length|0]})}}function yM(n){pi.count=0;for(let t=Vs.length-1;t>=0;t--){let e=Vs[t];if(e.t+=n,e.t>e.l){Vs.splice(t,1);continue}e.vy-=e.g*n,e.x+=e.vx*n,e.y+=e.vy*n,e.z+=e.vz*n,e.y<.03&&(e.y=.03,e.vy*=-.3,e.vx*=.6,e.vz*=.6);let i=1-e.t/e.l;ke.set(e.x,e.y,e.z),Ji.setFromAxisAngle(jf,e.t*9),Xi.set(i+.2,i+.2,i+.2),Yi.compose(ke,Ji,Xi),pi.setMatrixAt(pi.count,Yi),pi.setColorAt(pi.count++,e.c)}pi.instanceMatrix.needsUpdate=!0,pi.instanceColor&&(pi.instanceColor.needsUpdate=!0)}function op(n){fe.blade.count=0;for(let e of Gh)ke.set(e[0],e[1],e[2]),Ji.setFromAxisAngle(uM,n*2.2+e[3]),Xi.set(1,1,1),Yi.compose(ke,Ji,Xi),fe.blade.setMatrixAt(fe.blade.count++,Yi);fe.blade.instanceMatrix.needsUpdate=!0,fe.bird.count=0,fe.boat.count=0;let t=H.eco>=55?Math.min(hr.bird,Math.round((H.eco-45)/4)):0;for(let e=0;e<t;e++){let i=3+e*.7,s=n*(.5+e*.05)+e*2;sn("bird",_t.tx+Math.cos(s)*i+(e%3-1)*4,2.2+Math.sin(n*3+e)*.15+e*.08,_t.tz+Math.sin(s)*i,-s,1,1+Math.sin(n*9+e)*.6,1)}if(H.riverScore>=70)for(let e=0;e<2;e++){let i=(n*.35+e*9)%64+1,s=i|0,r=0;for(let a=0;a<66;a++)if(P.ter[le(a,s)]===1){r=a;break}sn("boat",re(r)+.5,-.04,i-66/2,0)}fe.bird.instanceMatrix.needsUpdate=fe.boat.instanceMatrix.needsUpdate=!0}var wf=[[16054527,.85,1],[16054527,.5,.5],[16758741,.5,0],[16752587,.92,0],[16758741,.2,0],[0,0,0],[0,0,0],[0,0,0],[15769648,.4,0],[15234090,.92,0],[11035690,.8,.15],[16054527,.9,1]];var ta=new Rt,If=new Rt,Tf=6.5,Rf=0;function la(n=Tf,t=Rf){Tf=n,Rf=t;let e=Math.max(0,Math.min(10.999,n-.5)),i=e|0,s=e-i,r=wf[i],a=wf[i+1];fn.uAmt.value=r[1]+(a[1]-r[1])*s,fn.uSnow.value=r[2]+(a[2]-r[2])*s,r[1]&&a[1]?fn.uSeason.value.copy(ta.set(r[0])).lerp(If.set(a[0]),s):fn.uSeason.value.set(r[1]?r[0]:a[1]?a[0]:16777215),fn.uNight.value=t;let o=1-H.sc.air/100;kc.copy(sM).lerp(rM,o*.9).lerp(aM,fn.uSnow.value*.5).lerp(oM,t*.93),gn.setClearColor(kc),Xe.fog.color.copy(kc),dM(kc),jh.material.color.set(8174944).lerp(ta.set(15134194),fn.uSnow.value*.85),Oh.intensity=(1.2-o*.25)*(1-t*.5),qn.intensity=(3.1-o*1)*(1-t*.88),Oh.color.set(16777215).lerp(ta.set(8363263),t),qn.color.set(16773328).lerp(ta.set(16751194),Math.min(1,t*2)*(1-t));{let A=1-H.riverScore/100;A<.5?ra.color.set(4174570).lerp(ta.set(7315324),A*2):ra.color.set(7315324).lerp(ta.set(8356936),(A-.5)*2),ra.color.lerp(If.set(1454174),t*.8)}document.body.classList.toggle("snow",fn.uSnow.value>.6&&(xe==="run"||xe==="ending"))}var _M={power:'<path d="M13 2 5 14h5l-1 8 8-12h-5z"/>',traffic:'<path d="M5 11l2-5h10l2 5v6h-2v2h-3v-2h-4v2H7v-2H5z"/>',trash:'<path d="M6 8h12l-1 13H7zM4 4h16v2.5H4zM9 2h6v2H9z"/>',air:'<path d="M7 18a4 4 0 0 1 0-8 5 5 0 0 1 9.6-1.5A4.5 4.5 0 0 1 17 18z"/>',job:'<path d="M3 8h18v12H3zM9 4h6v4h-2V6h-2v2H9z"/>',shop:'<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2h-2V6a1 1 0 0 0-2 0v2z"/>',green:'<circle cx="12" cy="9" r="7"/><rect x="10.5" y="14" width="3" height="8"/>',road:'<path d="M3 9h18v5H3zM6 14h2.5v7H6zM15.5 14H18v7h-2.5z"/>',flood:'<path d="M2 13c2.5-3 5-3 7.5 0s5 3 7.5 0 3.5-2 5-1v9H2z"/>',heart:'<path d="M12 21C5 15 3 11.5 3 8.5A4.5 4.5 0 0 1 12 6a4.5 4.5 0 0 1 9 2.5c0 3-2 6.5-9 12.5z"/>',smile:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.2"/><circle cx="9" cy="10" r="1.4"/><circle cx="15" cy="10" r="1.4"/><path d="M8 14.5a4.5 4.5 0 0 0 8 0" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>',good:'<path d="M4 12.5l5 5L20 6.5" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>',medal:'<circle cx="12" cy="14" r="6.5"/><path d="M8 2h3l1 5-3 1zM16 2h-3l-1 5 3 1z"/>',safety:'<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z"/>',culture:'<path d="M9 4h11v11a3 3 0 1 1-2-2.8V7h-7v10a3 3 0 1 1-2-2.8z"/>',fire:'<path d="M12 2c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-3-1-5 1-9z"/>',school:'<path d="M3 5h7a2 2 0 0 1 2 2 2 2 0 0 1 2-2h7v14h-7a2 2 0 0 0-2 2 2 2 0 0 0-2-2H3z"/>',health:'<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',up:'<path d="M12 3l8 9h-5v9H9v-9H4z"/>',hand:'<path d="M5 3l14 8-6 2 4 7-3 1.5-4-7-5 4z"/>',doze:'<path d="M3 15h10v4H3zM13 17h3l4-7h2v9h-9zM5 9h6v6H5zM4 20h9v2H4z"/>'},Wi=(n,t="")=>`<svg viewBox="0 0 24 24" class="pic ${t}" fill="currentColor" aria-hidden="true">${_M[n]}</svg>`,tu=[...Array(14)].map(()=>{let n=document.createElement("div");return n.className="bub",Z("#fx").appendChild(n),{d:n,t:9}});function EM(){let n=H.homes.filter(s=>P.res[s]>0);if(!n.length)return;let t=n[Math.random()*n.length|0],e=H.fail[t]||[],i=tu.find(s=>s.t>1.9);i&&(i.i=t,i.t=0,i.h=$h(t)+.2,i.d.innerHTML=Wi(e.length?e[Math.random()*e.length|0]:Math.random()<.5?"heart":"smile"),i.d.className="bub"+(e.length?" bad":""))}function bM(n,t){let e=tu.find(i=>i.t>1.9);e&&(e.i=n,e.t=0,e.h=$h(n)+.25,e.d.textContent=(t>0?"+":"\u2212")+we(Math.abs(t)),e.d.className="bub num"+(t<0?" bad":""))}function SM(n,t){for(let e of tu){if(t||(e.t=9),e.t>1.9){e.d.style.opacity!=="0"&&(e.d.style.opacity="0");continue}e.t+=n,ke.set(re(e.i%66),e.h+e.t*.35,re(e.i/66|0)).project(xn);let i=ke.z>1?0:Math.min(1,e.t*6)*(e.t>1.5?(1.9-e.t)/.4:1);e.d.style.opacity=i,e.d.style.transform=`translate(${(ke.x+1)/2*innerWidth}px,${(1-ke.y)/2*innerHeight}px) translate(-50%,-100%) scale(${.6+.4*Math.min(1,e.t*6)})`}}var hs;function ze(n,t=.08,e="sine",i=.06,s=0){if(!lr)try{hs=hs||new(window.AudioContext||window.webkitAudioContext);let r=hs.createOscillator(),a=hs.createGain();r.type=e,r.frequency.value=n,a.gain.setValueAtTime(i,hs.currentTime+s),a.gain.exponentialRampToValueAtTime(1e-4,hs.currentTime+s+t),r.connect(a).connect(hs.destination),r.start(hs.currentTime+s),r.stop(hs.currentTime+s+t+.02)}catch{}}var qc=()=>[523,659,784,1047].forEach((n,t)=>ze(n,.18,"triangle",.07,t*.11)),Dh=0,ea=0;function wM(n){if(Dh-=n,Dh>0||lr||!mo)return;Dh=.3;let t=H.eco>=45,e=t?[0,2,4,7,9]:[0,3,5,7,10],i=t?261.6:220,r=e[([0,2,4,2,3,1,4,2][ea%8]+(ea>>3)%3)%5];ze(i*2**(r/12)*(ea%16<8?1:2),.4,"triangle",.028),ea%8===0&&ze(i/2*2**(e[(ea>>3)%3]/12),1.4,"sine",.05),H.eco>=55&&Math.random()<.12&&(ze(2400+Math.random()*800,.05,"sine",.015),ze(3e3+Math.random()*600,.05,"sine",.015,.07)),ea++}var fo={air:"\uACF5\uAE30",energy:"\uC5D0\uB108\uC9C0",move:"\uAD50\uD1B5",waste:"\uC4F0\uB808\uAE30",nature:"\uC790\uC5F0"};var Ap=n=>n>=80?"\uC0DD\uD0DC\uB3C4\uC2DC":n>=65?"\uD478\uB978 \uB3C4\uC2DC":n>=50?"\uC228 \uC26C\uB294 \uB3C4\uC2DC":n>=30?"\uB2EC\uB77C\uC9C0\uB294 \uB3C4\uC2DC":"\uD68C\uC0C9 \uB3C4\uC2DC",Yc=n=>n>=70?"var(--green)":n>=40?"var(--amber)":"var(--rust)",we=n=>Math.round(n).toLocaleString("ko-KR"),IM=n=>String(n).replace(/[&<>"']/g,t=>"&#"+t.charCodeAt(0)+";"),So=()=>xe==="run"||xe==="ending",cp=()=>(P.name||"\uC6B0\uB9AC")+"\uC2DC",No=()=>!0,wo=()=>xe==="design"||No()&&xe==="run";function ds(){if(!P)return;Z("#city").textContent=cp(),Z("#year").textContent=`${wi[P.lvl||0][1]} \xB7 ${P.year}\uB144\uCC28 ${Math.min(12,P.month+1)}\uC6D4`,xp(),Z("#repbtn small").textContent=`\uC2DC\uBBFC\uC758 \uC18C\uB9AC \xB7 ${P.hist.length?"\uC791\uB144\uACFC \uBE44\uAD50":"\uCC98\uC74C\uACFC \uBE44\uAD50"}`,Z("#attract").textContent=H.attract,Z("#flow").textContent=H.attract>=46?"\uC774\uC0AC \uC624\uB294 \uB3C4\uC2DC":H.attract<40?"\uB5A0\uB098\uB294 \uB3C4\uC2DC":"\uBA38\uBB34\uB294 \uB3C4\uC2DC",Z("#stat .att").classList.toggle("low",H.attract<46),Z("#why").textContent=`\uC0B4\uAE30 \uC88B\uC74C ${H.live} \xB7 \uC0DD\uD0DC ${H.eco} \xB7 \uC77C\uC790\uB9AC ${H.jobScore} \xB7 \uBCFC\uAC70\uB9AC ${H.fame}`,Z("#pop").textContent=we(H.pop),Z("#money").textContent=we(P.money),Z("#eco").textContent=H.eco,Z("#grade").textContent=Ap(H.eco);for(let e in fo){let i=Z("#s-"+e),s=i.querySelector("i");s.style.width=H.sc[e]+"%",s.style.background=Yc(H.sc[e]),i.querySelector("b").textContent=H.sc[e]}let n=ao(P.mi);Z("#mis").innerHTML=`<small>${P.mi<bh?`\uB3C4\uC804 ${P.mi+1} / ${bh}`:"\uB05D\uC5C6\uB294 \uBAA9\uD45C"}</small><b>${n.t}</b><span>${n.d} \xB7 \uC0C1\uAE08 ${we(n.r)}\uC5B5</span>`;for(let e of["res","com","ind"])Z("#d-"+e).style.height=Math.round(8+H.dem[e]*92)+"%";let t=wi[(P.lvl||0)+1];Z("#lvl").textContent=(t?`'${t[1]}'\uAE4C\uC9C0 ${Bs(Math.max(0,t[0]-(P.peak||0)))} \uBA85 \xB7 `:"")+`\uBE48\uC9D1 ${Bs(Math.max(0,H.room-H.pop))} \uBA85 \uC790\uB9AC`,Z("#pw").textContent=`\uC804\uAE30 ${Math.round(H.demand)} \uC500 \xB7 ${Math.round(H.supply)} \uB9CC\uB4E6`,Z("#pw").className=H.supply<H.demand?"bad":"",Z("#tr").textContent=`\uC4F0\uB808\uAE30 ${Math.round(H.trash)}\uD1A4 \xB7 \uC7AC\uD65C\uC6A9 ${Math.round(H.recycled+H.bioed)}\uD1A4`,Z("#tr").className=H.left>0?"bad":"",Z("#statbtn").innerHTML=`\uB3C4\uC2DC \uAE30\uB85D<small>\uD0C4\uC18C ${we(H.st.co2)}</small>`,document.body.dataset.phase=So()?"run":xe,document.body.dataset.free=No()?1:0,document.querySelectorAll("#steps b").forEach((e,i)=>e.classList.toggle("on",i===(So()?1:xe==="feedback"?2:0))),document.querySelectorAll("#tools button").forEach(e=>{let i=e.dataset.t;e.classList.toggle("sel",i===mn),wt[i]&&(e.classList.toggle("poor",P.money<wt[i].c),e.classList.toggle("lock",!!oo(P,i)))}),document.querySelectorAll("#tabs button").forEach((e,i)=>{e.classList.toggle("on",i===Xc),e.classList.toggle("new",Jr[i][1].some(s=>ia[s]))}),document.querySelectorAll("#tools .grp").forEach((e,i)=>e.hidden=i!==Xc),NM(),LM()}var Cf=0;function ee(n,t="",e){let i=Z("#toast");i.textContent=n,i.className="show "+t,clearTimeout(Cf),Cf=setTimeout(()=>i.className="",e||Math.max(3200,n.length*110))}var Jc=(n,t,e)=>{let i=n.charCodeAt(n.length-1);return n+(i>=44032&&i<=55203&&(i-44032)%28?t:e)};function el(){H=or(P),la(),Aa=!0,He=!0,ds()}var ha=!1,Hh=()=>ha||W&&W.host?Wc+"-room":Wc;function fs(){if(!(ps()||!P||xe==="menu"))try{W&&W.host&&(P.code=W.code),localStorage.setItem(Hh(),JSON.stringify(P))}catch{}}addEventListener("beforeunload",fs);addEventListener("pagehide",fs);function Io(n){try{let t=JSON.parse(localStorage.getItem(n?Wc+"-room":Wc));if(t&&t.v===4&&t.t.length===4356)return t}catch{}return null}function eu(){try{gn.render(Xe,xn);let n=document.createElement("canvas"),t=ri.width,e=ri.height,i=Math.min(t,e*1.6),s=i/1.6;return n.width=400,n.height=250,n.getContext("2d").drawImage(ri,(t-i)/2,(e-s)/2,i,s,0,0,400,250),n.toDataURL("image/jpeg",.72)}catch{return""}}var Xc=1,Pf=0,ia={};function TM(){let n={},t=new zr,e=new Ln(22,1,.1,50),i=new Gr(16773328,1.9);i.position.set(-3,5,4),t.add(new Vr(16777215,9081980,.75),i);let s=(c,l,u,h)=>c.map(d=>{let g=Float32Array.from(d.p);for(let _=0;_<g.length;_+=3)g[_]+=l,g[_+1]+=u,g[_+2]+=h;return{p:g,n:d.n,c:d.c,f:d.f}}),r={hwy:De.hwy.concat(s(De.hwyl,0,0,0),s(De.car,.22,.025,.1)),rotary:De.road.concat(s(De.rotc,0,0,0)),cross:De.road.concat(s(De.zebra,0,0,0),s(De.person,.1,.03,.1)),brt:De.road.concat(s(De.brtl,0,0,0),s(De.busv,0,.025,0)),wind:De.wind.concat(s(De.blade,0,1.32,.12)),road:De.road.concat(s(De.dash,0,0,0),s(De.curb,0,0,0),s(De.car,.17,.025,.1)),ave:De.ave.concat(s(De.avemid,0,0,0),s(De.car,.22,.025,.1),s(De.busv,-.22,.025,-.1)),path:De.path.concat(s(De.rider,.1,.03,.1),s(De.person,-.15,.03,-.2))},a={house:"housea",villa:"villaa",slab:"slaba",apt:"apta",fapt:"fapta",tower:"towera",shop:"shopa",office:"officea",otower:"otowera",factory:"factorya",park:"parka",tree:"foresta"},o={wind:[.75,5.2],coal:[.5,4.1],house:[.3,3.5],hanok:[.24,3.5],villa:[.36,3.8],passive:[.16,3.6],road:[.05,3.5],hwy:[.05,3.5],rotary:[.1,3.5],cross:[.05,3.5],brt:[.05,3.5],ave:[.08,3.5],path:[.08,3.5],solar:[.12,3.5],park:[.2,3.6],dump:[.12,3.5],school:[.25,3.7],water:[.12,3.6],office:[.42,4.2],hotel:[.66,5.4],burn:[.6,5.2],fire:[.4,4.2],gas:[.34,3.9],wetland:[.1,3.6],farm:[.14,3.6],tree:[.3,3.6],slab:[.58,5.2],apt:[.9,6.6],fapt:[1,7.2],tower:[1.6,10.5],mixed:[1.7,11],otower:[1.9,12],obs:[2.1,13.5],sky:[3.3,21],ecot:[1.6,12.5],solarf:[.1,6.6],bigpark:[.2,6.8],garden:[.4,7],hall:[.55,7.4],hospital:[.6,7.6],univ:[.5,7.4],stadium:[.4,7.2],opera:[.4,7.2],mall:[.3,7.2],h2:[.3,7],rcenter:[.2,7]};gn.setPixelRatio(1),gn.setSize(120,120,!1),gn.setClearColor(13616816);let A=[fn.uAmt.value,fn.uSnow.value,fn.uNight.value];fn.uAmt.value=fn.uSnow.value=fn.uNight.value=0;for(let c in wt){let l=r[c]?Gc(r[c]):Jh(a[c]||c),u=new qe(l,Co),[h,d]=o[c]||[.28,3.6];t.add(u),e.position.set(d*.58,h+d*.5,d*.64),e.lookAt(0,h,0),gn.render(t,e),n[c]=ri.toDataURL("image/png"),t.remove(u)}return[fn.uAmt.value,fn.uSnow.value,fn.uNight.value]=A,n}function RM(){let n=TM();Z("#tabs").innerHTML=Jr.map(([t],e)=>`<button data-g="${e}">${t}</button>`).join(""),Z("#tools").innerHTML=`<button data-t="hand" class="util">${Wi("hand")}<span>\uC0B4\uD3B4\uBCF4\uAE30</span></button><button data-t="doze" class="util">${Wi("doze")}<span>\uCE58\uC6B0\uAE30</span></button><button data-t="undo" class="util"><b class="uz">\u21B6</b><span>\uB418\uB3CC\uB9AC\uAE30</span></button>`+Jr.map(([t,e])=>`<div class="grp">${e.map(i=>`<button data-t="${i}"${wt[i].eco?' class="eco"':""}><img src="${n[i]}" alt="" draggable="false"><span>${wt[i].n}</span><small>${we(wt[i].c)}\uC5B5</small></button>`).join("")}</div>`).join("")}function nl(n){mn=n,Z("#tip").innerHTML=n==="hand"?"<b>\uC0B4\uD3B4\uBCF4\uAE30</b> \uAC74\uBB3C\uC744 \uB204\uB974\uBA74 \uC2DC\uBBFC\uC758 \uB9C8\uC74C\uC774 \uBCF4\uC5EC\uC694. \uB04C\uBA74 \uC9C0\uB3C4\uAC00 \uC6C0\uC9C1\uC5EC\uC694.":n==="doze"?"<b>\uCE58\uC6B0\uAE30</b> \uAC74\uBB3C\uACFC \uAE38\uC740 \uADF8\uB0E5 \uCE58\uC6B0\uACE0, \uC232\uC744 \uBCA0\uB294 \uB370\uB294 10\uC5B5\uC774 \uB4E4\uC5B4\uC694. \uBC29\uAE08 \uC798\uBABB \uC9C0\uC5C8\uC73C\uBA74 \uB418\uB3CC\uB9AC\uAE30\uB97C \uB20C\uB7EC \uB3C8\uC744 \uB3CC\uB824\uBC1B\uC544\uC694.":`<b>${wt[n].n}</b> <u>\uC9D3\uB294 \uAC12 ${we(wt[n].c)}\uC5B5 \xB7 \uD55C \uD574 \uC720\uC9C0\uBE44 ${wt[n].up}\uC5B5${wt[n].acc?" \xB7 \uAE38 \uC606\uC5D0 \uC9C0\uC5B4\uC694":""}</u> ${wt[n].d}`+(oo(P,n)?` <i>${oo(P,n)}</i>`:""),wt[n]&&(ia[n]=0),Zi.visible=us.visible=!1,Z("#info").hidden=!0,ds(),He=!0}Z("#tools").addEventListener("click",n=>{let t=n.target.closest("button");if(t&&wo()){if(t.dataset.t==="undo")return dp();nl(t.dataset.t),ze(660,.04)}});Z("#tools").addEventListener("wheel",n=>{n.deltaX||(Z("#tools").scrollLeft+=n.deltaY,n.preventDefault())},{passive:!1});Z("#tabs").addEventListener("click",n=>{let t=n.target.closest("button");t&&(Xc=+t.dataset.g,ds(),ze(600,.03))});var CM=[["pop","\uC778\uAD6C","\uBA85"],["attract","\uB9E4\uB825","\uC810"],["happy","\uC0B4\uAE30 \uC88B\uC74C","\uC810"],["tall","\uACE0\uCE35 \uC544\uD30C\uD2B8","\uB3D9"],["eco","\uC0DD\uD0DC \uC810\uC218","\uC810"],["net","\uD55C \uD574\uC5D0 \uB0A8\uB294 \uB3C8","\uC5B5"],["job","\uC77C\uC790\uB9AC","%"],["school","\uD559\uAD50\uAC00 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["health","\uBCD1\uC6D0\uC774 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["safety","\uC18C\uBC29\uC11C\uAC00 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["culture","\uBB38\uD654 \uC2DC\uC124\uC774 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["green","\uACF5\uC6D0\uC774 \uAC00\uAE4C\uC6B4 \uC9D1","%"],["clean","\uAE68\uB057\uD55C \uC804\uAE30","%"],["recycle","\uC7AC\uD65C\uC6A9","%"],["transit","\uBC84\uC2A4\xB7\uC790\uC804\uAC70 \uC774\uC6A9","%"],["jam","\uAE38 \uB9C9\uD798","%",1],["river","\uAC15\uBB3C \uAE68\uB057\uD568","\uC810"],["co2","\uD0C4\uC18C \uBC30\uCD9C","",1],["tour","\uAD00\uAD11\uAC1D","\uBA85"]];function PM(){let n=P.hist.filter(t=>t.st);Z("#statbody").innerHTML=CM.map(([t,e,i,s])=>{let r=H.st[t],a=n.map(d=>d.st[t]).concat([r]),o=Math.min(...a,0),A=Math.max(...a,t==="co2"||t==="net"||t==="pop"||t==="tour"?1:100),c=n.length?n[n.length-1].st[t]:r,l=r-c,u=s?l<0:l>0,h=a.map((d,g)=>`${a.length>1?4+g/(a.length-1)*112:60},${34-(d-o)/(A-o||1)*28}`).join(" ");return`<div class="st"><small>${e}</small><b>${we(r)}<i>${i}</i></b><u class="${l?u?"up":"dn":""}">${l?(l>0?"+":"\u2212")+we(Math.abs(l)):"\u2013"}</u><svg viewBox="0 0 120 38">${o<0?`<line x1="0" x2="120" y1="${34-(0-o)/(A-o)*28}" y2="${34-(0-o)/(A-o)*28}" stroke="rgba(28,42,40,.3)" stroke-dasharray="2 2"/>`:""}<polyline points="${h}" fill="none" stroke="${s?"#b4472e":"#1f6f50"}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg></div>`}).join("")}Z("#statbtn").onclick=()=>{PM(),Z("#stats").hidden=!1};Z("#stats").addEventListener("click",n=>{(n.target.id==="stats"||n.target.classList.contains("x"))&&(Z("#stats").hidden=!0)});function NM(){let n=Object.keys(ni).filter(t=>P.pol[t]).length;Z("#polbtn").innerHTML=`\uC870\uB840<small>${n?n+"\uAC1C \uC2DC\uD589 \uC911":"\uB3C4\uC2DC\uC758 \uC57D\uC18D"}</small>`,!Z("#pol").hidden&&(Z("#pol").innerHTML='<h3>\uC870\uB840<button class="x">\uB2EB\uAE30</button></h3><p class="lead">\uB3C4\uC2DC \uBAA8\uB450\uAC00 \uC9C0\uD0A4\uB294 \uC57D\uC18D\uC774\uC5D0\uC694. \uD574\uB9C8\uB2E4 \uB3C8\uC774 \uB4E4\uACE0, \uC778\uAD6C\uAC00 \uB298\uC218\uB85D \uB354 \uB9CE\uC774 \uB4E4\uC5B4\uC694.</p>'+Object.keys(ni).map(t=>{let e=ni[t],i=!P.sand&&(P.lvl||0)<e.lv,s=Math.round(e.c*H.polK);return`<button data-p="${t}" class="${P.pol[t]?"on":""}${i?" lk":""}"><i></i><div><b>${e.n}</b><span>${i?`'${wi[e.lv][1]}'\uAC00 \uB418\uBA74 \uC815\uD560 \uC218 \uC788\uC5B4\uC694`:e.d}</span></div><em>\uD55C \uD574 ${s}\uC5B5</em></button>`}).join(""))}Z("#polbtn").onclick=()=>{Z("#pol").hidden=!Z("#pol").hidden,ds()};Z("#pol").addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;if(t.classList.contains("x")){Z("#pol").hidden=!0;return}if(ps())return ee("\uC870\uB840\uB294 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uC815\uD574\uC694","warn");let e=t.dataset.p;if(!P.sand&&(P.lvl||0)<ni[e].lv)return ee(`'${wi[ni[e].lv][1]}'\uAC00 \uB418\uBA74 \uC815\uD560 \uC218 \uC788\uC5B4\uC694`,"warn");P.pol[e]=P.pol[e]?0:1,ze(P.pol[e]?700:300,.08,"triangle"),ee(P.pol[e]?`'${ni[e].n}' \uC870\uB840\uB97C \uC2DC\uC791\uD588\uC5B4\uC694`:`'${ni[e].n}' \uC870\uB840\uB97C \uBA48\uCDC4\uC5B4\uC694`),el(),Po(),fs(),ms([])});var lp=[...Array(9).keys()].map(n=>{let t=document.createElement("button");return t.className="land pn",t.hidden=!0,t.onclick=()=>BM(n),Z("#lands").appendChild(t),t});function LM(){for(let n=0;n<9;n++){let t=Sh(P,n),e=lp[n];e.hidden=t<0||xe==="feedback"||xe==="menu",t>=0&&(e.innerHTML=`<b>${Dc[n]}</b><span>\uB545 \uC0AC\uAE30 \xB7 ${we(t)}\uC5B5</span>`,e.classList.toggle("poor",P.money<t))}}function DM(){for(let n=0;n<9;n++){let t=lp[n];if(t.hidden)continue;ke.set(n%3*22-66/2+22/2,0,(n/3|0)*22-66/2+22/2).project(xn),t.style.transform=`translate(${(ke.x+1)/2*innerWidth}px,${(1-ke.y)/2*innerHeight}px) translate(-50%,-50%)`;let e=(ke.x+1)/2*innerWidth,i=(1-ke.y)/2*innerHeight;t.style.visibility=ke.z>1||$e||i<96||i>innerHeight-170||e<300||e>innerWidth-150?"hidden":"visible"}}function BM(n){if(ps())return ee("\uB545\uC740 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uC0AC\uC694","warn");let t=Sh(P,n);if(!(t<0)){if(P.money<t)return ze(160,.12,"square",.04),ee(`\uB3C8\uC774 \uBAA8\uC790\uB77C\uC694. ${Jc(Dc[n],"\uC740","\uB294")} ${we(t)}\uC5B5\uC774 \uD544\uC694\uD574\uC694`,"warn");P.money-=t,P.own[n]=1,qc(),ee(`${Jc(Dc[n],"\uC744","\uB97C")} \uC0C0\uC5B4\uC694. \uB3C4\uC2DC\uAC00 \uB113\uC5B4\uC84C\uC5B4\uC694`),_t.tx=n%3*22-66/2+22/2,_t.tz=(n/3|0)*22-66/2+22/2,_t.d=Math.min(54,_t.d*1.25),kn(),el(),fs(),ms([])}}var Nf=new Wa,UM=new jn(new k(0,1,0),0),Lf=new ce,Df=new k;function nu(n){return Lf.set(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1),Nf.setFromCamera(Lf,xn),Nf.ray.intersectPlane(UM,Df)?Df:null}function iu(n){let t=nu(n);if(!t)return null;let e=Math.floor(t.x+66/2),i=Math.floor(t.z+66/2);return e<0||i<0||e>=66||i>=66?null:[e,i]}var Bf=0,Uf=-1e9,hp=n=>n.some(t=>Fn.some(([e,i])=>{let s=t%66+e,r=(t/66|0)+i;if(s<0||r<0||s>=66||r>=66)return!1;let a=P.t[le(s,r)];return Kr(a)&&a!=="hwy"})),Ff=n=>{let t=wt[P.t[n]];return!!(H.river[n]||t&&t.size===2&&(H.river[n+1]||H.river[n+66]||H.river[n+66+1]))},zf=[14207395,13219466,16777215].map(n=>new Rt(n)),FM=[5814362,9425003,16765503,16743074].map(n=>new Rt(n)),zM=[7259890,16777215].map(n=>new Rt(n));function su(n,t,e){let i=Fc(P,mn,n,t);if(i){!e&&performance.now()-Bf>600&&(ee(i,"warn"),ze(160,.12,"square",.04),Bf=performance.now());return}if(W&&!W.host)return KM(mn,n,t);up(mn,n,t,W?W.name:"")}function up(n,t,e,i){let s=le(t,e),r=!i||!W||i===W.name,a=OM(n,t,e,i),o;if(n==="doze"){let A=$r(P,s);o=df(P,t,e,!!Os[A]);for(let c of o)Os[c]=0,delete P.by[c];r&&ze(220,.07,"sawtooth",.04),ca(re(A%66),.2,re(A/66|0),8,zf,1.4,5,.6)}else{let A=wt[n].size===2?.5:0;o=uf(P,n,t,e),Os[s]=n==="tree"?0:1,r&&(ur[s]=performance.now()),i&&(P.by[s]=i),r&&ze((A?380:520)+Math.random()*120,A?.12:.06,"triangle"),ca(re(t)+A,.1,re(e)+A,A?26:wt[n].drag?3:9,wt[n].g==="\uC790\uC5F0"||n==="wetland"?FM:zf,A?2.4:1.5,5,A?.9:.6)}if(W&&W.who)for(let A of a.c)delete W.who[A[0]];if(n!=="doze"&&wt[n].acc&&!hp(a.c.map(A=>A[0]))){let A=`${Jc(wt[n].n,"\uC740","\uB294")} \uAE38\uC5D0 \uB2FF\uC544\uC57C \uC77C\uC744 \uD574\uC694. \uBC14\uB85C \uC606\uC5D0 \uAE38\uC744 \uB193\uC544 \uC8FC\uC138\uC694.`;r?ee(A,"warn",6e3):W&&W.host&&W.R.child("deny/"+(W.lastU||"x")).set({m:A,t:Date.now()})}a.spent=a.m-P.money,a.post=a.c.map(A=>P.t[A[0]]),qi=!0,Z("#money").textContent=we(P.money),ms(o)}var Gs=[];function OM(n,t,e,i){let s=le(t,e),r;if(n==="doze"){let o=$r(P,s);r=wt[P.t[o]]&&wt[P.t[o]].size===2?[o,o+1,o+66,o+66+1]:[o]}else r=wt[n].size===2?[s,s+1,s+66,s+66+1]:[s];let a={tl:n,who:i,at:P.year*12+P.month,m:P.money,c:r.map(o=>[o,P.t[o],P.lv[o],P.res[o],P.ter[o],P.by[o]||""])};return Gs.push(a),Gs.length>40&&Gs.shift(),a}function dp(){if(ps())return ee("\uB418\uB3CC\uB9AC\uAE30\uB294 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uD560 \uC218 \uC788\uC5B4\uC694","warn");let n=Gs.pop();if(!n)return ee("\uB418\uB3CC\uB9B4 \uAC83\uC774 \uC5C6\uC5B4\uC694. \uB418\uB3CC\uB9AC\uAE30\uB294 \uC774\uBC88 \uB2EC\uC5D0 \uD55C \uAC83\uB9CC \uB3FC\uC694.","warn");if(P.year*12+P.month!==n.at)return Gs.length=0,ee("\uB2EC\uC774 \uBC14\uB00C\uC5B4\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694. \uB418\uB3CC\uB9AC\uAE30\uB294 \uBC29\uAE08 \uD55C \uAC83\uB9CC \uB3FC\uC694.","warn");if(n.c.some((t,e)=>P.t[t[0]]!==n.post[e]))return ee("\uADF8 \uC790\uB9AC\uAC00 \uC774\uBBF8 \uBC14\uB00C\uC5B4\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694","warn");if(n.spent<0&&P.money+n.spent<0)return Gs.push(n),ee("\uB3CC\uB824\uBC1B\uC740 \uB3C8\uC744 \uC774\uBBF8 \uC368\uC11C \uB418\uB3CC\uB9B4 \uC218 \uC5C6\uC5B4\uC694","warn");for(let[t,e,i,s,r,a]of n.c)P.t[t]=e,P.lv[t]=i,P.res[t]=s,P.ter[t]=r,a?P.by[t]=a:delete P.by[t],Os[t]=0;P.money+=n.spent,qi=!0,ze(420,.08,"triangle"),ms(n.c.map(t=>t[0])),ee(`\uB418\uB3CC\uB838\uC5B4\uC694 \xB7 ${n.who?n.who+" \xB7 ":""}${n.tl==="doze"?"\uCE58\uC6B0\uAE30":wt[n.tl].n}`)}var qi=!1,Of=0;function ru(n){if(!n||mn==="hand"||!wo()){Zi.visible&&(Zi.visible=us.visible=!1,He=!0);return}let t=wt[mn]&&wt[mn].size===2?.5:0;Zi.scale.set(t?2:1,1,t?2:1),Zi.position.set(re(n[0])+t,.06,re(n[1])+t),Zi.visible=!0;{let i=le(n[0],n[1]),s=wt[mn];np.color.set(Fc(P,mn,n[0],n[1])?14239787:s&&s.acc&&!hp(s.size===2?[i,i+1,i+66,i+66+1]:[i])?15245850:3129201)}let e=wt[mn]&&wt[mn].r;us.visible=!!e,e&&(us.position.set(re(n[0])+t,.07,re(n[1])+t),us.scale.set(e+.5,1,e+.5)),He=!0}var VM={school:"\uD559\uAD50\uAC00 \uBA40\uC5B4\uC694",health:"\uBCF4\uAC74\uC18C\xB7\uBCD1\uC6D0\uC774 \uBA40\uC5B4\uC694",safety:"\uC18C\uBC29\uC11C\uAC00 \uBA40\uC5B4\uC694",culture:"\uB3C4\uC11C\uAD00\xB7\uBC15\uBB3C\uAD00 \uAC19\uC740 \uBB38\uD654 \uC2DC\uC124\uC774 \uBA40\uC5B4\uC694",road:"\uAE38\uACFC \uB2FF\uC544 \uC788\uC9C0 \uC54A\uC544\uC694",power:"\uC804\uAE30\uAC00 \uBAA8\uC790\uB77C\uC694",job:"\uC77C\uC790\uB9AC\uAC00 \uBD80\uC871\uD574\uC694",shop:"\uAC00\uAE4C\uC774\uC5D0 \uAC00\uAC8C\uAC00 \uC5C6\uC5B4\uC694",air:"\uACF5\uAE30\uAC00 \uB098\uBE60\uC694",green:"\uAC00\uAE4C\uC774\uC5D0 \uACF5\uC6D0\uC774\uB098 \uC232\uC774 \uC5C6\uC5B4\uC694",trash:"\uC4F0\uB808\uAE30\uAC00 \uC313\uC5EC\uC694",traffic:"\uAE38\uC774 \uB9C9\uD600\uC694"};function fp(n){let t=Z("#info");if(!n){t.hidden=!0;return}let e=$r(P,le(n[0],n[1])),i=P.t[e],s=wt[i],r="",a=(A,c)=>`<p class="no">${Wi(A)}${c}</p>`,o=(A,c)=>`<p class="ok">${Wi(A)}${c}</p>`;if(!i)r=P.ter[e]===1?`<b>\uAC15</b><p>${H.riverScore>=70?"\uBB3C\uC774 \uB9D1\uC544 \uBC30\uAC00 \uB2E4\uB140\uC694.":"\uAC15 2\uCE78 \uC548\uC758 \uACF5\uC7A5\xB7\uBC1C\uC804\uC18C\xB7\uB9E4\uB9BD\uC9C0\uAC00 \uBB3C\uC744 \uB354\uB7FD\uD600\uC694."} \uAC15\uBB3C \uAE68\uB057\uD568 ${H.riverScore}\uC810</p>`:P.ter[e]===2?"<b>\uC232</b><p>\uAC00\uAE4C\uC6B4 \uACF3\uC758 \uACF5\uAE30\uB97C \uB9D1\uAC8C \uD574 \uC918\uC694. \uBCA0\uB294 \uB370 10\uC5B5, \uB2E4\uC2DC \uC2EC\uB294 \uB370 30\uC5B5\uC774 \uB4E4\uC5B4\uC694.</p>":`<b>\uBE48 \uB545</b><p>\uC774\uACF3\uC758 \uC624\uC5FC ${H.P[e].toFixed(1)}${H.P[e]>1.2?" \u2014 \uC9D1\uC744 \uC9D3\uAE30\uC5D4 \uACF5\uAE30\uAC00 \uB098\uBE60\uC694":""}${H.river[e]?" \xB7 \uAC15\uAC00\uB77C\uC11C \uD070\uBE44 \uB54C \uBB3C\uC5D0 \uC7A0\uACA8\uC694":""}</p>`;else if(s.cap){let A=H.fail[e]||[],c=H.hap[e];r=`<b>${s.n}</b><p>\uC0AC\uB294 \uC0AC\uB78C <b>${we(P.res[e])}</b> / ${we(s.cap)}\uBA85</p><div class="hp"><i style="width:${c}%;background:${Yc(c>=70?70:c>=52?40:0)}"></i></div><p>\uC0B4\uAE30 \uC88B\uC74C ${c}\uC810${c>=70?" \u2014 \uC774\uC0AC \uC624\uACE0 \uC2F6\uC740 \uB3D9\uB124":c>=52?" \u2014 \uBE48\uC9D1\uC774 \uC788\uC73C\uBA74 \uC774\uC0AC \uC640\uC694":c<45?" \u2014 \uC0AC\uB78C\uB4E4\uC774 \uB5A0\uB098\uACE0 \uC788\uC5B4\uC694":" \u2014 52\uC810\uC774 \uB118\uC5B4\uC57C \uC774\uC0AC \uC640\uC694"}</p>`+(A.length?A.map(l=>a(l,VM[l])).join(""):o("good","\uBD88\uD3B8\uD55C \uC810\uC774 \uC5C6\uC5B4\uC694"))+(H.red[e]>0?o("good",`\uCC28\uB97C ${Math.round(H.red[e]*100)}% \uB35C \uD0C0\uC694`):"")+(s.eco?o("good","\uC0DD\uD0DC \uC8FC\uD0DD: \uC720\uC9C0\uBE44\uC640 \uC804\uAE30\uAC00 \uC801\uAC8C \uB4E4\uC5B4\uC694"):"")+(Ff(e)?a("flood","\uAC15\uAC00\uB77C\uC11C \uD070\uBE44\uAC00 \uC624\uBA74 \uC7A0\uACA8\uC694"):"")}else{let A=[s.jobs&&`\uC77C\uC790\uB9AC ${we(s.jobs)}\uBA85`,s.pw&&(i==="bio"||i==="burn"?`\uC804\uAE30 \uAC00\uB4DD \uCC28\uBA74 +${s.pw} (\uC9C0\uAE08 \uB3C4\uC2DC \uC804\uCCB4 +${i==="bio"?H.bioNow:H.burnNow})`:`\uC804\uAE30 +${s.pw}`),s.use&&`\uC804\uAE30 \u2212${s.use}`,`\uD55C \uD574 \uC720\uC9C0\uBE44 ${s.up}\uC5B5`,s.co2&&`\uD0C4\uC18C ${s.co2>0?"+":""}${s.co2}`,s.tour&&`\uBCFC\uAC70\uB9AC ${s.tour}`].filter(Boolean).join(" \xB7 ");r=`<b>${s.n}</b><p>${s.d}</p>${A?`<p class="fact">${A}</p>`:""}`+(s.acc&&!H.access[e]?a("road","\uAE38\uACFC \uB2FF\uC544 \uC788\uC9C0 \uC54A\uC544 \uC26C\uACE0 \uC788\uC5B4\uC694"):"")+(Ff(e)&&!Uc(i)?a("flood","\uAC15\uAC00\uB77C\uC11C \uD070\uBE44\uAC00 \uC624\uBA74 \uC7A0\uACA8\uC694"):"")+(H.nearWater[e]&&s.riv?a("flood","\uAC15\uBB3C\uC744 \uB354\uB7FD\uD788\uACE0 \uC788\uC5B4\uC694"):"")+(H.nearWater[e]&&s.wet?o("good","\uAC15\uBB3C\uC744 \uAC78\uB7EC \uC8FC\uACE0 \uC788\uC5B4\uC694"):"")}i&&P.by&&P.by[e]&&(r+=`<p class="fact">\uC9C0\uC740 \uC0AC\uB78C \xB7 ${IM(P.by[e])}</p>`),W&&W.host&&i&&W.who&&W.who[e]&&W.who[e]!==W.uid&&(r+=`<button class="ban" data-u="${W.who[e]}">${W.ban[W.who[e]]?"\uC774 \uCE5C\uAD6C \uB2E4\uC2DC \uC9D3\uAC8C \uD558\uAE30":"\uC774 \uCE5C\uAD6C\uB9CC \uC7A0\uAE50 \uBA48\uCD94\uAE30"}</button>`),t.innerHTML='<button class="x" title="\uB2EB\uAE30">\xD7</button>'+r,t.hidden=!1}Z("#info").addEventListener("click",n=>{n.target.classList.contains("x")&&(Z("#info").hidden=!0)});var Qi=new Map,Gn=null,jc=!1,Kc=-1,go=0,au=!1,da=!0,Wn=null,$e=null;ri.addEventListener("contextmenu",n=>n.preventDefault());var Us=null,po=!1,xo=null,zs={yaw:0,pitch:0},pp=n=>Math.max(.14,Math.min(1.42,n));ri.addEventListener("pointerdown",n=>{if(xe==="menu")return;if($e)return pr();if(ri.setPointerCapture(n.pointerId),Qi.set(n.pointerId,[n.clientX,n.clientY]),da=!1,Wn=null,Qi.size===2){jc=!1,Gn=null,Us=null;let e=[...Qi.values()];go=Math.hypot(e[0][0]-e[1][0],e[0][1]-e[1][1]),xo=Math.atan2(e[1][1]-e[0][1],e[1][0]-e[0][0]);return}if(n.button===2||n.shiftKey||po){Us={x:n.clientX,y:n.clientY};return}if(n.button||mn==="hand"||au||!wo()){let e=nu(n);Gn={g:e?e.clone():null,x:n.clientX,y:n.clientY,moved:0};return}let t=iu(n);jc=!0,Kc=-1,t&&(Kc=le(t[0],t[1]),su(t[0],t[1]))});ri.addEventListener("pointermove",n=>{if($e)return;if(Qi.has(n.pointerId)){let e=Qi.get(n.pointerId);if(Qi.size===2){let i=n.clientX-e[0],s=n.clientY-e[1];Qi.set(n.pointerId,[n.clientX,n.clientY]);let r=[...Qi.values()],a=Math.hypot(r[0][0]-r[1][0],r[0][1]-r[1][1]),o=Math.atan2(r[1][1]-r[0][1],r[1][0]-r[0][0]);if(go&&il(go/a),go=a,xo!==null){let A=o-xo;A>Fe&&(A-=2*Fe),A<-Fe&&(A+=2*Fe),_t.yaw-=A,_t.yawTo=_t.yaw}xo=o,sa(i/2,s/2);return}Qi.set(n.pointerId,[n.clientX,n.clientY])}if(Us){_t.yaw-=(n.clientX-Us.x)*.007,_t.yawTo=_t.yaw,_t.pitch=pp(_t.pitch+(n.clientY-Us.y)*.005),Us.x=n.clientX,Us.y=n.clientY,kn(),He=!0;return}if(Gn){Gn.moved+=Math.abs(n.clientX-Gn.x)+Math.abs(n.clientY-Gn.y),Gn.x=n.clientX,Gn.y=n.clientY;let e=nu(n);e&&Gn.g&&Gn.moved>6&&(_t.tx+=Gn.g.x-e.x,_t.tz+=Gn.g.z-e.z,gp(),kn(),He=!0);return}let t=iu(n);if(ru(t),ty(t),jc&&t&&(mn==="doze"?!ps():wt[mn].drag)){let e=le(t[0],t[1]);e!==Kc&&(Kc=e,su(t[0],t[1],!0))}});var mp=n=>{Qi.delete(n.pointerId),go=0,xo=null,Gn&&Gn.moved<=6&&xe!=="menu"&&!n.button&&fp(iu(n)),Gn=null,jc=!1,Us=null};ri.addEventListener("pointerup",mp);ri.addEventListener("pointercancel",mp);ri.addEventListener("pointerleave",()=>ru(null));ri.addEventListener("wheel",n=>{if(n.preventDefault(),$e||xe==="menu")return;Wn=null,da=!1;let t=performance.now(),e=!n.ctrlKey&&n.deltaMode===0&&(n.deltaX!==0||Math.abs(n.deltaY)<40||t-Uf<300);e&&(Uf=t),e?sa(-n.deltaX*1.2,-n.deltaY*1.2):il(Math.exp(n.deltaY*(n.deltaMode===1?33:n.deltaMode===2?innerHeight:1)*(n.ctrlKey?.01:.0015)))},{passive:!1});function il(n){_t.d=Math.max(5,Math.min(70,_t.d*n)),kn(),He=!0}function gp(){let n=66/2+2;_t.tx=Math.max(-n,Math.min(n,_t.tx)),_t.tz=Math.max(-n,Math.min(n,_t.tz))}function sa(n,t){let e=_t.d/innerHeight*.9,i=Math.cos(_t.yaw),s=Math.sin(_t.yaw),r=1/Math.max(.45,Math.sin(_t.pitch));_t.tx-=(n*i+t*s*r)*e,_t.tz-=(-n*s+t*i*r)*e,gp(),kn(),He=!0}var vo={q:["yaw",1],e:["yaw",-1],r:["pitch",1],f:["pitch",-1]};addEventListener("keydown",n=>{if(n.target.tagName==="INPUT"||xe==="menu")return;let t=n.key.toLowerCase();t===" "?(au=!0,n.preventDefault()):vo[t]?(zs[vo[t][0]]=vo[t][1],Wn=null):t==="z"&&(n.ctrlKey||n.metaKey)?(n.preventDefault(),wo()&&Z("#modal").hidden&&Z("#stats").hidden&&!$e&&dp()):t==="escape"?(Z("#info").hidden=!0,Z("#pol").hidden=!0,$e?pr():wo()&&nl("hand")):t==="arrowleft"||t==="a"?sa(60,0):t==="arrowright"||t==="d"?sa(-60,0):t==="arrowup"||t==="w"?sa(0,60):(t==="arrowdown"||t==="s")&&sa(0,-60)});addEventListener("keyup",n=>{let t=n.key.toLowerCase();t===" "?au=!1:vo[t]&&(zs[vo[t][0]]=0)});for(let[n,t,e]of[["rl","yaw",1],["rr","yaw",-1],["tu","pitch",1],["td","pitch",-1]]){let i=Z("#"+n);i.onpointerdown=s=>{$e||(i.setPointerCapture(s.pointerId),zs[t]=e,Wn=null,da=!1)},i.onpointerup=i.onpointercancel=()=>{zs[t]=0}}Z("#zi").onclick=()=>il(.8);Z("#zo").onclick=()=>il(1.25);Z("#orb").onclick=()=>{po=!po,Z("#orb").classList.toggle("sel",po),ee(po?"\uB04C\uBA74 \uD654\uBA74\uC774 \uB3CC\uC544\uAC00\uC694. \uB2E4\uC2DC \uB204\uB974\uBA74 \uAEBC\uC838\uC694.":"\uB3CC\uB824 \uBCF4\uAE30\uB97C \uAED0\uC5B4\uC694")};Z("#topv").onclick=()=>{_t.pitch=_t.pitch>1.2?.62:1.42,kn(),He=!0};var mo=!1;Z("#bgm").onclick=n=>{mo=!mo,n.currentTarget.textContent=mo?"\uC74C\uC545 \uB044\uAE30":"\uC74C\uC545 \uCF1C\uAE30",mo&&lr&&Z("#snd").click()};Z("#snd").onclick=n=>{lr=!lr,n.currentTarget.textContent=lr?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30"};document.querySelectorAll("#ov button").forEach(n=>n.onclick=()=>{pn=pn===n.dataset.o?"":n.dataset.o,sl()});function sl(){document.querySelectorAll("#ov button").forEach(n=>n.classList.toggle("sel",n.dataset.o===pn)),Z("#legend").textContent=H&&H.cov[pn]?`\uD30C\uB780 \uACF3\uC740 ${Eh[pn]} \uC2DC\uC124\uC774 \uB2FF\uB294 \uACF3 \xB7 \uCD08\uB85D \uC9D1\uC740 \uB2FF\uB294 \uC9D1, \uBE68\uAC04 \uC9D1\uC740 \uC548 \uB2FF\uB294 \uC9D1`:pn==="air"?"\uCD08\uB85D\uC740 \uB9D1\uC740 \uACF3, \uBCF4\uB77C\xB7\uAC08\uC0C9\uC740 \uC624\uC5FC\uB41C \uACF3":pn==="move"?"\uB3C4\uB85C: \uCD08\uB85D\uC740 \uD55C\uC0B0, \uBE68\uAC15\uC740 \uB9C9\uD798 \xB7 \uD30C\uB780 \uC9D1\uC740 \uBC84\uC2A4\xB7\uC790\uC804\uAC70\uB97C \uD0C0\uB294 \uC9D1":pn==="happy"?"\uC9D1: \uCD08\uB85D\uC740 \uD589\uBCF5, \uBE68\uAC15\uC740 \uBD88\uB9CC":"",rp(),He=!0}function GM(){let n=[];for(let i=0;i<4356;i++)ei(P.t[i])&&dr(i,"road").length&&n.push(i);if(!n.length)return ee("\uB3C4\uB85C\uAC00 \uC788\uC5B4\uC57C \uBC84\uC2A4\uB97C \uD0C8 \uC218 \uC788\uC5B4\uC694","warn");let t=n[Math.random()*n.length|0],e=dr(t,"road");$e={a:t,b:e[Math.random()*e.length|0],t:0,h:null},Wn=null,xn.near=.08,xn.fov=58,xn.updateProjectionMatrix(),Xe.fog.near=10,Xe.fog.far=150,document.body.classList.add("ride"),Z("#ride").innerHTML="\uBC84\uC2A4<br>\uB0B4\uB9AC\uAE30",Z("#info").hidden=!0,ru(null),ee("\uBC84\uC2A4\uC5D0 \uD0D4\uC5B4\uC694. \uD654\uBA74\uC744 \uB204\uB974\uBA74 \uB0B4\uB824\uC694.")}function pr(){$e=null,Z("#ride").innerHTML="\uBC84\uC2A4<br>\uD0C0\uAE30",xn.near=1,xn.fov=32,xn.updateProjectionMatrix(),document.body.classList.remove("ride"),kn(),He=!0}function kM(n){let t=$e;if(!ei(P.t[t.a])||!ei(P.t[t.b]))return pr();if(t.t+=n*1.25,t.t>=1){t.t-=1;let l=dr(t.b,"road").filter(h=>h!==t.a),u=l.length?l[Math.random()*l.length|0]:t.a;t.a=t.b,t.b=u}let e=re(t.a%66),i=re(t.a/66|0),s=re(t.b%66)-e,r=re(t.b/66|0)-i,a=Math.atan2(s,r),o=e+s*t.t-r*.17,A=i+r*t.t+s*.17,c=P.ter[t.a]===1||P.ter[t.b]===1?.055:.025;t.h===null&&(t.h=a),t.h+=((a-t.h+3*Fe)%(2*Fe)-Fe)*Math.min(1,n*3.2),sn("busv",o,c,A,a),fe.busv.instanceMatrix.needsUpdate=!0,xn.position.set(o-Math.sin(t.h)*1.25,c+.5,A-Math.cos(t.h)*1.25),xn.lookAt(o+Math.sin(t.h)*2.5,c+.28,A+Math.cos(t.h)*2.5)}Z("#ride").onclick=()=>{xe==="menu"||xe==="feedback"||($e?pr():GM())};var xi=0,Fs=null,Bh=0,Vf=0;var lo=0,Ti=0;Z("#go").onclick=()=>{xe==="design"&&(Fs={pop:H.pop,attract:H.attract,eco:H.eco,sc:{...H.sc},money:P.money},xe="run",nl("hand"),Os.fill(0),xi=0,da=!0,Te===0&&(Te=1),pn="",sl(),Z("#info").hidden=!0,ze(440,.1,"triangle"),ze(660,.15,"triangle",.06,.1),ds())};Z("#spd").onclick=n=>{Te=Te===1?3:1,n.currentTarget.textContent=Te===1?"\uBE60\uB974\uAC8C":"\uBCF4\uD1B5 \uC18D\uB3C4"};document.querySelectorAll("#time button[data-s]").forEach(n=>n.onclick=()=>{if(ps())return ee("\uC2DC\uAC04\uC740 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uC6C0\uC9C1\uC5EC\uC694","warn");Te=+n.dataset.s,Z("#time").classList.remove("wait"),ms([]),ks=0,Hs(),ze(Te?620:380,.05)});function xp(){let n=Z("#inc");H&&(xe==="run"&&Te===0?(n.textContent="\uC2DC\uAC04\uC774 \uBA48\uCDB0 \uC788\uC5B4\uC694",n.className="bad"):(n.textContent=`${H.st.net>=0?"+":"\u2212"}${we(Math.abs(H.st.net)/12)}\uC5B5 / \uB2EC`,n.className=H.st.net<0?"bad":""))}function Hs(){xp(),document.querySelectorAll("#time button[data-s]").forEach(n=>n.classList.toggle("on",+n.dataset.s===Te)),Z("#skip").classList.toggle("on",!!ks)}function HM(){Fs=rl={pop:H.pop,attract:H.attract,eco:H.eco,sc:{...H.sc},money:P.money},aa={done:[],level:0},ks=0,oa=-1,xe="run",Os.fill(0),xi=0,da=!1,Te=1,Hs(),ds()}function ou(){let n=lf(P);H=or(P);let t=null,e=0;for(let i of n.ev)if(i.k==="move")t=i,i.top.forEach(([s,r],a)=>setTimeout(()=>{So()&&bM(s,r)},a*150/Te));else if(i.k==="flood")if(e=1,document.body.classList.add("rain"),setTimeout(()=>document.body.classList.remove("rain"),2600/Math.max(1,Te)),i.hit.length){ee(`\uD070\uBE44\uAC00 \uB0B4\uB824 \uAC15\uAC00 \uAC74\uBB3C ${i.hit.length}\uACF3\uC774 \uBB3C\uC5D0 \uC7A0\uACBC\uC5B4\uC694. \uACE0\uCE58\uB294 \uB370 ${i.hit.length*80}\uC5B5\uC774 \uB4E4\uC5C8\uC5B4\uC694`,"warn"),ze(120,.5,"sawtooth",.05);for(let s of i.hit)ur[s]=performance.now(),ca(re(s%66),.3,re(s/66|0),14,zM,2,6,.9)}else ee("\uD070\uBE44\uAC00 \uB0B4\uB838\uC9C0\uB9CC \uAC15\uAC00\uB97C \uBE44\uC6CC \uB46C\uC11C \uD53C\uD574\uAC00 \uC5C6\uC5C8\uC5B4\uC694");else i.k==="heat"?(e=1,ee(i.n?`\uD3ED\uC5FC\uC774\uC5D0\uC694. \uB098\uBB34 \uADF8\uB298\uC774 \uC5C6\uB294 \uB3D9\uB124 ${i.n}\uACF3\uC5D0\uC11C \uC0AC\uB78C\uB4E4\uC774 \uB5A0\uB098\uC694`+(i.dark?". \uC5D0\uC5B4\uCEE8 \uB54C\uBB38\uC5D0 \uC804\uAE30\uB3C4 \uBAA8\uC790\uB77C\uC694":""):"\uD3ED\uC5FC\uC774 \uC654\uC9C0\uB9CC \uB098\uBB34 \uADF8\uB298 \uB355\uBD84\uC5D0 \uC798 \uB118\uACBC\uC5B4\uC694",i.n?"warn":"")):i.k==="fire"?(e=1,ee(`${wt[P.t[i.i]].n}\uC5D0 \uBD88\uC774 \uB0AC\uC5B4\uC694. \uC18C\uBC29\uC11C\uAC00 \uBA40\uC5B4\uC11C \uB2A6\uAC8C \uAED0\uC5B4\uC694. \uACE0\uCE58\uB294 \uB370 150\uC5B5\uC774 \uB4E4\uC5C8\uC5B4\uC694`,"warn"),ur[i.i]=performance.now(),ca(re(i.i%66),$h(i.i)*.6,re(i.i/66|0),24,[new Rt(16742973),new Rt(16765503),new Rt(5593180)],2,2,1.1),ze(140,.5,"sawtooth",.05)):i.k==="aid"?(e=1,ee("\uC608\uC0B0\uC774 \uBC14\uB2E5\uB098\uC11C \uB098\uB77C\uC5D0\uC11C \uAE34\uAE09 \uC9C0\uC6D0\uAE08 800\uC5B5\uC744 \uBCF4\uB0C8\uC5B4\uC694. \uC720\uC9C0\uBE44\uAC00 \uD070 \uC11D\uD0C4 \uBC1C\uC804\uC18C\uB098 \uACF5\uC7A5\uBD80\uD130 \uC904\uC5EC \uBCF4\uC138\uC694.","warn",9e3)):i.k==="dust"&&(e=1,ee(`\uBBF8\uC138\uBA3C\uC9C0 \uACBD\uBCF4. \uACF5\uAE30\uAC00 \uB098\uC05C \uB3D9\uB124 ${i.n}\uACF3\uC5D0\uC11C \uC0AC\uB78C\uB4E4\uC774 \uB5A0\uB098\uC694`,"warn"));e||(P.month===2&&t&&t.out>t.inn?ee(`\uC774\uBC88 \uB2EC ${we(t.out-t.inn)}\uBA85\uC774 \uB3C4\uC2DC\uB97C \uB5A0\uB0AC\uC5B4\uC694`,"warn"):P.month===2&&t&&t.inn>0?ee(`\uC774\uBC88 \uB2EC ${we(t.inn)}\uBA85\uC774 \uC774\uC0AC \uC654\uC5B4\uC694`):P.month===4&&H.supply<H.demand?ee("\uC804\uAE30\uAC00 \uBAA8\uC790\uB77C \uC815\uC804\uC774 \uB410\uC5B4\uC694","warn"):P.month===5&&H.left>0?ee("\uCE58\uC6B0\uC9C0 \uBABB\uD55C \uC4F0\uB808\uAE30\uAC00 \uC313\uC774\uACE0 \uC788\uC5B4\uC694","warn"):P.month===6&&H.attract>=50&&H.room-H.pop<H.pop*.03?ee("\uC774\uC0AC \uC624\uACE0 \uC2F6\uC740 \uC0AC\uB78C\uC740 \uB9CE\uC740\uB370 \uBE48\uC9D1\uC774 \uC5C6\uC5B4\uC694","warn"):P.month===8&&H.attract>=50&&H.jobs<H.workers*.8?ee("\uC77C\uC790\uB9AC\uAC00 \uBAA8\uC790\uB77C \uC0AC\uB78C\uB4E4\uC774 \uC624\uAE30\uB97C \uB9DD\uC124\uC5EC\uC694","warn"):P.month===9&&H.jam>2?ee("\uCD9C\uADFC\uAE38\uC774 \uAF49 \uB9C9\uD614\uC5B4\uC694","warn"):P.month===10&&H.eco>=55&&ee("\uC0C8\uB4E4\uC774 \uB3C4\uC2DC\uB85C \uB3CC\uC544\uC654\uC5B4\uC694")),P.month===7&&!$e&&(ii.now=eu(),ii.nowY=P.year),Po(),Aa=!0,ds(),XM(),Os.fill(0),Gs.length=0;for(let i of n.done){aa.done.push(i),ee(`\uB3C4\uC804 \uC131\uACF5 \xB7 ${i.t} \xB7 \uC0C1\uAE08 ${we(i.r)}\uC5B5`),qc(),Ti=Math.max(Ti,3);for(let s in wt)wt[s].lock&&P.mi>=wt[s].lock&&!ia["u"+s]&&(ia["u"+s]=1,ia[s]=1)}if(n.levelUp&&(aa.level=n.levelUp,ee(`'${wi[n.levelUp][1]}'\uAC00 \uB410\uC5B4\uC694. ${_h[n.levelUp]||""}`),qc(),Ti=Math.max(Ti,5),!P.sand))for(let i in wt)wt[i].lv===n.levelUp&&(ia[i]=1);if((n.done.length||n.levelUp)&&Z("#repbtn").classList.add("new"),P.month>=12){let i=P.hist.length?P.hist[P.hist.length-1].pop:rl.pop,s=hf(P);H=s.a,ee(`${s.rec.y}\uB144\uCC28 \uBCF4\uACE0\uC11C \xB7 \uC774\uC0AC \uC628 \uC0AC\uB78C +${we(s.rec.moved.in)} \xB7 \uB5A0\uB09C \uC0AC\uB78C \u2212${we(s.rec.moved.out)}`,s.rec.moved.out>s.rec.moved.in?"warn":""),Z("#repbtn").classList.add("new"),s.rec.pop>i*1.03&&(Ti=Math.max(Ti,6)),ks&&(Te=ks,ks=0,Hs(),ms([])),ds(),fs()}}var aa={done:[],level:0},rl=null,ks=0,oa=-1;function vp(){$e&&pr();let n=P.hist[P.hist.length-1];Fs=n?{pop:n.pop,attract:n.attract,eco:n.eco,sc:n.sc}:rl;let t={rec:{y:P.year,moved:P.moved,flood:P.flood,fin:{tax:Math.round(P.fin.tax),up:Math.round(P.fin.up),grant:Math.round(P.fin.grant)}},done:aa.done,levelUp:aa.level};aa={done:[],level:0},Z("#repbtn").classList.remove("new"),W||(oa<0&&(oa=Te),Te=0,Hs());let e=(l,u)=>l===u?"<u>\u2013</u>":l>u?`<u class="up">+${l-u}</u>`:`<u class="dn">\u2212${u-l}</u>`,i=H.prob,s=[],r={school:["\uD559\uAD50\uAC00 \uB108\uBB34 \uBA40\uC5B4\uC694.",`\uC9D1\uC5D0\uC11C ${wt.school.svc[1]}\uCE78 \uC548\uC5D0 \uD559\uAD50\uB97C \uC9C0\uC5B4\uC694.`,"school"],health:["\uC544\uD50C \uB54C \uAC08 \uACF3\uC774 \uC5C6\uC5B4\uC694.",`\uC9D1\uC5D0\uC11C ${wt.clinic.svc[1]}\uCE78 \uC548\uC5D0 \uBCF4\uAC74\uC18C\uB97C \uC9C0\uC5B4\uC694.`,"health"],safety:["\uBD88\uC774 \uB098\uBA74 \uB204\uAC00 \uAEBC \uC8FC\uB098\uC694?",`\uC9D1\uC5D0\uC11C ${wt.fire.svc[1]}\uCE78 \uC548\uC5D0 \uC18C\uBC29\uC11C\uB97C \uC9C0\uC5B4\uC694.`,"safety"],culture:["\uCC45 \uC77D\uACE0 \uAD6C\uACBD\uD560 \uACF3\uC774 \uC5C6\uC5B4\uC694.","\uB3C4\uC11C\uAD00\uC774\uB098 \uBC15\uBB3C\uAD00\uC744 \uC9C0\uC5B4\uC694.","culture"],power:["\uC804\uAE30\uAC00 \uBAA8\uC790\uB77C \uBD88\uC774 \uC790\uAFB8 \uAEBC\uC838\uC694.","\uBC1C\uC804\uC18C\uB97C \uB354 \uC9C0\uC5B4\uC694. \uD0DC\uC591\uAD11\xB7\uD48D\uB825\uC774\uBA74 \uACF5\uAE30\uB3C4 \uB9D1\uC544\uC694.","happy"],job:["\uC77C\uD560 \uACF3\uC774 \uC5C6\uC5B4\uC694.","\uC0C1\uAC00\uB098 \uC0AC\uBB34 \uBE4C\uB529, \uCE5C\uD658\uACBD \uACF5\uC7A5 \uAC19\uC740 \uC77C\uD130\uB97C \uB354 \uC9C0\uC5B4\uC694.","happy"],shop:["\uAC00\uAC8C\uAC00 \uB108\uBB34 \uBA40\uC5B4\uC694.","\uC9D1 \uAC00\uAE4C\uC774\uC5D0 \uAC00\uAC8C\uB97C \uC9C0\uC5B4\uC694. \uC0C1\uAC00\uB294 5\uCE78, \uC2DC\uC7A5\uC740 8\uCE78\uAE4C\uC9C0 \uB2FF\uC544\uC694.","happy"],air:["\uACF5\uAE30\uAC00 \uB098\uBE60\uC11C \uAE30\uCE68\uC774 \uB098\uC694.","\uACF5\uC7A5\xB7\uC11D\uD0C4 \uBC1C\uC804\uC18C\uB97C \uC9D1\uC5D0\uC11C \uBA40\uB9AC \uC62E\uAE30\uAC70\uB098 \uC5C6\uC560\uC694. \uB098\uBB34\uB294 \uC5F0\uAE30\uB97C \uC808\uBC18\uAE4C\uC9C0\uB9CC \uC53B\uC5B4 \uC918\uC694.","air"],green:["\uB6F0\uC5B4\uB180 \uACF5\uC6D0\uC774 \uC5C6\uC5B4\uC694.","\uC9D1 \uAC00\uAE4C\uC774\uC5D0 \uACF5\uC6D0\uC744 \uB9CC\uB4E4\uC5B4\uC694. \uACF5\uC6D0\uC740 3\uCE78\uAE4C\uC9C0 \uB2FF\uC544\uC694.","happy"],trash:["\uC4F0\uB808\uAE30\uAC00 \uAE38\uC5D0 \uC313\uC5EC\uC694.","\uC7AC\uD65C\uC6A9 \uC13C\uD130\uB97C \uC9C0\uC5B4\uC694.","happy"],traffic:["\uAE38\uC774 \uAF49 \uB9C9\uD600\uC694.","\uBC84\uC2A4 \uC815\uB958\uC7A5\xB7\uAC77\uB294 \uAE38\uC744 \uB193\uAC70\uB098 \uAE38\uC744 \uD558\uB098 \uB354 \uB0B4\uC694.","move"]};Object.keys(i).sort((l,u)=>i[u]-i[l]).forEach(l=>{i[l]>H.pop*.04&&s.push([l,...r[l],`${Bs(i[l])} \uBA85`])}),t.rec.flood&&s.unshift(["flood","\uAC15\uAC00 \uAC74\uBB3C\uC774 \uBB3C\uC5D0 \uC7A0\uACBC\uC5B4\uC694.","\uAC15\uAC00\uC5D0\uB294 \uACF5\uC6D0\uC774\uB098 \uC2B5\uC9C0\uCC98\uB7FC \uC7A0\uACA8\uB3C4 \uAD1C\uCC2E\uC740 \uAC83\uB9CC \uB46C\uC694.","",`${t.rec.flood}\uACF3`]),H.riverScore<50&&s.push(["flood","\uAC15\uBB3C\uC774 \uB354\uB7EC\uC6CC \uBB3C\uACE0\uAE30\uAC00 \uC0AC\uB77C\uC84C\uC5B4\uC694.","\uAC15 2\uCE78 \uC548\uC758 \uACF5\uC7A5\xB7\uBC1C\uC804\uC18C\xB7\uB9E4\uB9BD\uC9C0\uB97C \uC62E\uACA8\uC694.","air","\uAC15"]),H.sewage>.2&&s.push(["flood","\uC4F0\uACE0 \uBC84\uB9B0 \uBB3C\uC774 \uADF8\uB300\uB85C \uAC15\uC73C\uB85C \uAC00\uC694.",`\uBB3C \uC815\uD654 \uC13C\uD130\uB97C \uC9C0\uC5B4\uC694. \uD55C \uACF3\uC774 ${Bs(wt.water.wcap)} \uBA85\uC758 \uBB3C\uC744 \uAC78\uB7EC\uC694.`,"","\uAC15"]),H.noAccess&&s.unshift(["road","\uC6B0\uB9AC \uAC74\uBB3C \uC55E\uC5D0 \uAE38\uC774 \uC5C6\uC5B4\uC694.","\uAC74\uBB3C\uC740 \uAE38 \uBC14\uB85C \uC606\uC5D0 \uC788\uC5B4\uC57C \uC77C\uC744 \uD574\uC694. \uAC77\uB294 \uAE38\uB3C4 \uAD1C\uCC2E\uC544\uC694.","@"+H.lost,`${H.noAccess}\uACF3`]),H.sc.energy<40&&H.supply>=H.demand&&s.push(["air","\uC11D\uD0C4\uC744 \uD0DC\uC6B4 \uC5F0\uAE30\uAC00 \uD558\uB298\uC744 \uB36E\uC5B4\uC694.","\uC11D\uD0C4 \uBC1C\uC804\uC18C\uB97C \uD0DC\uC591\uAD11\xB7\uD48D\uB825\uC73C\uB85C \uBC14\uAFD4\uC694.","air","\uC804\uAE30"]),H.sc.waste<40&&H.left<=0&&s.push(["trash","\uC4F0\uB808\uAE30\uB97C \uBB3B\uAE30\uB9CC \uD558\uBA74 \uB545\uC774 \uBCD1\uB4E4\uC5B4\uC694.","\uB9E4\uB9BD\uC9C0 \uB300\uC2E0 \uC7AC\uD65C\uC6A9 \uC13C\uD130\uB97C \uC9C0\uC5B4\uC694.","air","\uC4F0\uB808\uAE30"]),H.st.co2>300&&H.pop>8e3&&s.push(["air","\uC6B0\uB9AC \uB3C4\uC2DC\uAC00 \uD0C4\uC18C\uB97C \uB108\uBB34 \uB9CE\uC774 \uB0B4\uBCF4\uB0B4\uC694.","\uC11D\uD0C4\xB7\uAC00\uC2A4 \uBC1C\uC804\uC18C\uB97C \uC904\uC774\uACE0 \uC232\uC744 \uB298\uB824\uC694.","",`\uD0C4\uC18C ${H.st.co2}`]),H.sc.move<30&&H.pop>3e3&&s.push(["traffic","\uCC28 \uB9D0\uACE0 \uB2E4\uB978 \uBC29\uBC95\uC73C\uB85C \uB2E4\uB2C8\uACE0 \uC2F6\uC5B4\uC694.",`\uC9D1 ${wt.bus.tr[1]}\uCE78 \uC548\uC5D0 \uBC84\uC2A4 \uC815\uB958\uC7A5, 2\uCE78 \uC548\uC5D0 \uAC77\uB294 \uAE38\uC744 \uB193\uC544\uC694.`,"move","\uAD50\uD1B5"]);let a=Object.keys(fo).sort((l,u)=>H.sc[u]-H.sc[l])[0],o=P.hist,A=Math.max(1,o.length-1),c=o.map((l,u)=>`${12+u/A*216},${56-l.eco*.46}`).join(" ");Z("#rep").innerHTML=`<header><div><small>\uB3C4\uC2DC \uBCF4\uACE0\uC11C \xB7 ${t.rec.y}\uB144\uCC28 ${P.month+1}\uC6D4 \xB7 ${n?"\uC791\uB144\uACFC \uBE44\uAD50":"\uCC98\uC74C\uACFC \uBE44\uAD50"}</small><h2>${cp()}</h2><p>\uC778\uAD6C <b>${we(H.pop)}\uBA85</b> \xB7 \uC774\uC0AC \uC628 \uC0AC\uB78C <b class="in">+${we(t.rec.moved.in)}</b> \xB7 \uB5A0\uB09C \uC0AC\uB78C <b class="out">\u2212${we(t.rec.moved.out)}</b></p><p>\uC62C\uD574 \uC9C0\uAE08\uAE4C\uC9C0 \uC138\uAE08 +${we(t.rec.fin.tax)}\uC5B5 \xB7 \uC720\uC9C0\uBE44 \u2212${we(t.rec.fin.up)}\uC5B5${H.care>20?` (\uD55C \uD574 \uC720\uC9C0\uBE44 ${we(H.up)}\uC5B5 \uAC00\uC6B4\uB370 \uD070 \uB3C4\uC2DC \uAD00\uB9AC\uBE44\uAC00 ${we(H.care)}\uC5B5)`:""} \xB7 \uC0DD\uD0DC \uC9C0\uC6D0\uAE08 +${we(t.rec.fin.grant)}\uC5B5</p></div>
  <div class="stamp${H.eco<Fs.eco-3?" dn":""}"><b>${H.eco}</b><span>${Ap(H.eco)}</span></div></header>
  <div class="cols"><section><h3>\uC0AC\uB78C\uC744 \uBD80\uB974\uB294 \uD798</h3><div class="row att"><span>\uB9E4\uB825</span><div class="bar"><i style="width:${H.attract}%;background:${Yc(H.attract>=60?70:H.attract>=46?40:0)}"></i></div><b>${H.attract}</b>${e(H.attract,Fs.attract)}</div><p class="note">${H.attract>=46?H.room-H.pop<H.pop*.03?"\uC774\uC0AC \uC624\uACE0 \uC2F6\uC5B4 \uD558\uC9C0\uB9CC \uBE48\uC9D1\uC774 \uBAA8\uC790\uB77C\uC694. \uC9D1\uC744 \uB354 \uC9C0\uC5B4\uC694.":H.jobs<H.workers*.85?"\uC77C\uC790\uB9AC\uAC00 \uBAA8\uC790\uB77C \uC624\uAE30\uB97C \uB9DD\uC124\uC5EC\uC694. \uC77C\uD130\uB97C \uB354 \uC9C0\uC5B4\uC694.":"\uC0B4\uAE30 \uC88B\uB2E4\uB294 \uC18C\uBB38\uC774 \uB098\uC11C \uC0AC\uB78C\uB4E4\uC774 \uC774\uC0AC \uC640\uC694.":"\uB9E4\uB825\uC774 46\uC810\uC744 \uB118\uC5B4\uC57C \uC0AC\uB78C\uB4E4\uC774 \uC774\uC0AC \uC640\uC694."}</p><h3>\uC0DD\uD0DC \uC810\uC218</h3>${Object.keys(fo).map(l=>`<div class="row"><span>${fo[l]}</span><div class="bar"><i style="width:${H.sc[l]}%;background:${Yc(H.sc[l])}"></i></div><b>${H.sc[l]}</b>${e(H.sc[l],Fs.sc[l])}</div>`).join("")}
  ${ii.first&&ii.now?`<div class="ba"><figure><img src="${ii.first}" alt=""><figcaption>\uCC98\uC74C</figcaption></figure><figure><img src="${ii.now}" alt=""><figcaption>${ii.nowY||t.rec.y}\uB144\uCC28 \uC5EC\uB984</figcaption></figure></div>`:""}
  ${o.length>1?`<svg viewBox="0 0 240 64" class="spark"><polyline points="${c}" fill="none" stroke="#1f6f50" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${o.map((l,u)=>`<circle cx="${12+u/A*216}" cy="${56-l.eco*.46}" r="3.2" fill="#f3eee2" stroke="#1f6f50" stroke-width="2"/>`).join("")}<text x="4" y="10" font-size="8.5" fill="#6c7770">\uD574\uB9C8\uB2E4 \uC0DD\uD0DC \uC810\uC218</text></svg>`:""}</section>
  <section><h3>\uC2DC\uBBFC\uC758 \uC18C\uB9AC</h3>${s.slice(0,3).map(l=>`<div class="voice">${Wi(l[0])}<div><b>${l[1]}</b><small>${l[4]}</small><p>${l[2]}</p></div>${l[3]?`<button data-o="${l[3]}">${l[3][0]==="@"?"\uADF8\uACF3\uC73C\uB85C \uAC00\uAE30":"\uC9C0\uB3C4\uC5D0\uC11C \uBCF4\uAE30"}</button>`:""}</div>`).join("")||`<div class="voice good">${Wi("smile")}<div><b>\uC6B0\uB9AC \uB3C4\uC2DC\uAC00 \uC815\uB9D0 \uC88B\uC544\uC694.</b></div></div>`}
  <div class="voice good">${Wi("good")}<div><b>\uC798\uD55C \uC810 \xB7 ${fo[a]} ${H.sc[a]}\uC810</b></div></div>
  ${t.levelUp?`<div class="voice win">${Wi("up")}<div><b>'${wi[t.levelUp][1]}'\uB85C \uC790\uB790\uC5B4\uC694</b><p>${_h[t.levelUp]||"\uB3C4\uC2DC\uAC00 \uD55C \uB2E8\uACC4 \uCEE4\uC84C\uC5B4\uC694."}${Object.keys(ni).some(l=>ni[l].lv===t.levelUp)?" \uC0C8 \uC870\uB840\uB3C4 \uC815\uD560 \uC218 \uC788\uC5B4\uC694.":""}</p></div></div>`:""}
  ${t.done.map((l,u)=>`<div class="voice win">${Wi("medal")}<div><b>\uB3C4\uC804 \uC131\uACF5 \xB7 ${l.t}</b><p>\uC0C1\uAE08 ${we(l.r)}\uC5B5${Object.keys(wt).filter(h=>wt[h].lock===P.mi-t.done.length+u+1).map(h=>` \xB7 ${Jc(wt[h].n,"\uC744","\uB97C")} \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694`).join("")}${P.mi-t.done.length+u+1===cf?" \xB7 \uC778\uC99D \uB4A4\uC5D0\uB3C4 \uB3C4\uC2DC\uB294 \uACC4\uC18D \uC790\uB77C\uC694":""}</p></div></div>`).join("")}</section></div>
  <footer><p>\uBB34\uC5C7\uC744 \uBC14\uAFB8\uBA74 \uB354 \uC0B4\uAE30 \uC88B\uC544\uC9C8\uC9C0 \uC9DD\uACFC \uC774\uC57C\uAE30\uD574 \uBCF4\uC138\uC694.</p><button id="again">\uB3C4\uC2DC\uB85C \uB3CC\uC544\uAC00\uAE30</button></footer>`,Z("#modal").hidden=!1,t.done.length||H.pop>Fs.pop?qc():ze(330,.2,"triangle"),Z("#again").onclick=()=>Gf(""),Z("#rep").querySelectorAll(".voice button").forEach(l=>l.onclick=()=>Gf(l.dataset.o))}function Gf(n){if(Z("#modal").hidden=!0,n&&n[0]==="@"){let t=+n.slice(1);t>=0&&(_t.tx=re(t%66),_t.tz=re(t/66|0),_t.d=16,kn(),fp([t%66,t/66|0]))}else n&&(pn=n,sl());oa>=0&&(Te=oa,oa=-1,Hs()),He=!0}Z("#repbtn").onclick=()=>{xe==="run"&&vp()};Z("#skip").onclick=()=>{if(ps())return ee("\uC2DC\uAC04\uC740 \uC120\uC0DD\uB2D8 \uD654\uBA74\uC5D0\uC11C \uC6C0\uC9C1\uC5EC\uC694","warn");xe!=="run"||ks||(ks=Te||1,Te=14,Z("#time").classList.remove("wait"),Hs(),ms([]),ee("\uC62C\uD574 \uB05D\uAE4C\uC9C0 \uBE68\uB9AC \uAC10\uC544\uC694"))};function ua(n,t){if($e&&pr(),Pf||(Pf=1,RM(),tl()),P=n,P.by||(P.by={}),t&&(P.month=2,Z("#mode").dataset.m==="sand"&&(P.sand=1,P.own.fill(1),P.money=5e3)),t&&(P.name=(Z("#name").value||"").trim().replace(/[<>&"']/g,"").replace(/시$/,"").slice(0,8)||"\uC6B0\uB9AC"),Os.fill(0),ur.fill(0),fi.length=0,Ii.length=0,cr.length=0,Vs.length=0,xe="design",pn="",sl(),Kf(),Kh=ep(),H=or(P),la(6.5,0),Po(),nl("hand"),Z("#menu").hidden=!0,Z("#ui").hidden=!1,Z("#modal").hidden=!0,Z("#pol").hidden=!0,Xc=P.kind==="grey"?5:0,_t.tx=Wh,_t.tz=qh+1,_t.pitch=.74,_t.yaw=_t.yawTo=Fe/4,_t.d=Math.max(24,Math.min(46,24*Math.max(1,1.6/xn.aspect))),kn(),kh(performance.now()),ap(0,0),op(0),t){ii.first=eu();try{localStorage.setItem(Hh()+"-shot",ii.first)}catch{}}else if(ps())ii.first="";else try{ii.first=localStorage.getItem(Hh()+"-shot")||""}catch{}Gs.length=0,ii.now="",Wn={t:0,d:_t.d,yaw:_t.yaw},Aa=!0,He=!0,Te=1,Z("#spd").textContent="\uBE60\uB974\uAC8C",ds(),No()&&HM(),Z("#time").classList.toggle("wait",!!(t||ha)),(t||ha)&&(Te=0,Hs()),fs()}var Mp=()=>!Io()||confirm("\uD558\uB358 \uB3C4\uC2DC\uAC00 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4\uC694. \uC0C8\uB85C \uC2DC\uC791\uD558\uBA74 \uADF8 \uB3C4\uC2DC\uB294 \uC9C0\uC6CC\uC838\uC694. \uC0C8\uB85C \uC2DC\uC791\uD560\uAE4C\uC694?");Z("#new1").onclick=()=>{Mp()&&(ua(ar("grey"),1),ee("\uC0AC\uB78C\uB4E4\uC774 \uB5A0\uB098\uB294 \uD68C\uC0C9 \uB3C4\uC2DC\uC608\uC694. \uC9D1\uC744 \uB20C\uB7EC \uAE4C\uB2ED\uC744 \uC54C\uC544\uBCF4\uACE0, \uACE0\uCE5C \uB2E4\uC74C \uC704\uC758 \uC7AC\uC0DD\uC744 \uB20C\uB7EC\uC694.","",9e3))};document.querySelectorAll("#mode button").forEach(n=>n.onclick=()=>{Z("#mode").dataset.m=n.dataset.m,document.querySelectorAll("#mode button").forEach(t=>t.classList.toggle("on",t===n)),Z("#modetip").textContent=n.dataset.m==="sand"?"\uBAA8\uB4E0 \uAC74\uBB3C\uACFC \uB545\uC774 \uCC98\uC74C\uBD80\uD130 \uC5F4\uB824 \uC788\uC5B4\uC694. \uC608\uC0B0\uC740 \uBC8C\uC5B4\uC11C \uC368\uC57C \uD574\uC694.":"\uB3C4\uC2DC\uAC00 \uC790\uB77C\uB294 \uB9CC\uD07C \uC0C8 \uAC74\uBB3C\uACFC \uB545\uC774 \uC5F4\uB824\uC694."});Z("#new2").onclick=()=>{Mp()&&(ua(ar("blank"),1),ee("\uAE38 \uC606\uC5D0 \uC9D1\uACFC \uC77C\uD130\uB97C \uC9D3\uACE0, \uC704\uC758 \uC7AC\uC0DD\uC744 \uB20C\uB7EC\uC694.","",7e3))};function Au(){let n=Io(1);Z("#mkc").hidden=!n,n&&(Z("#mkc").textContent=`${n.name||"\uC6B0\uB9AC"}\uC2DC \uB2E4\uC2DC \uC5F4\uAE30${n.code?" \xB7 "+n.code:""}`);let t=Io();t&&(Z("#cont").hidden=!1,Z("#cont").textContent=`${t.name||"\uC6B0\uB9AC"}\uC2DC \uC774\uC5B4\uC11C \uD558\uAE30`,Z("#cont").onclick=()=>ua(t))}Z("#home").onclick=()=>{So()&&!No()||W&&!confirm(W.host?"\uC9C0\uAE08 \uB098\uAC00\uBA74 \uD559\uC0DD\uB4E4 \uD654\uBA74\uC774 \uBA48\uCDB0\uC694. \uB3C4\uC2DC\uB294 \uC800\uC7A5\uB418\uACE0, \uCCAB \uD654\uBA74\uC5D0\uC11C \uAC19\uC740 \uCF54\uB4DC\uB85C \uB2E4\uC2DC \uC5F4 \uC218 \uC788\uC5B4\uC694. \uB098\uAC08\uAE4C\uC694?":"\uD568\uAED8 \uD558\uB358 \uB3C4\uC2DC\uC5D0\uC11C \uB098\uAC08\uAE4C\uC694?")||(fs(),W&&W.host&&(prompt(`\uB3C4\uC2DC\uB294 \uC774 \uCEF4\uD4E8\uD130\uC5D0 \uC800\uC7A5\uB410\uC5B4\uC694. \uB2E4\uC74C \uC2DC\uAC04\uC5D0 \uC774\uC5B4\uC11C \uD558\uB824\uBA74 \uADF8\uB0E5 [\uD655\uC778]\uC744 \uB20C\uB7EC\uC694.

\uC218\uC5C5\uC774 \uBAA8\uB450 \uB05D\uB098\uC11C \uC11C\uBC84\uC5D0 \uC62C\uB77C\uAC04 \uB3C4\uC2DC(\uD559\uC0DD \uBCC4\uBA85 \uD3EC\uD568)\uAE4C\uC9C0 \uC9C0\uC6B0\uB824\uBA74 \uC544\uB798\uC5D0 \uC9C0\uC6B0\uAE30 \uB77C\uACE0 \uC368 \uC8FC\uC138\uC694.`)||"").trim()==="\uC9C0\uC6B0\uAE30"&&$M(),hu(),ha=!1,$e&&pr(),xe="menu",Z("#ui").hidden=!0,Z("#menu").hidden=!1,Au())};var kf=performance.now(),Qc=0;function yp(n){requestAnimationFrame(yp);let t=(n-kf)/1e3,e=Math.min(.05,t);if(kf=n,!P)return;let i=So(),s=n/1e3,r=xe==="menu";if(Wn){Wn.t+=e/1.7;let c=1-Math.pow(1-Math.min(1,Wn.t),3);_t.d=Wn.d*(2.1-1.1*c),_t.yaw=_t.yawTo=Wn.yaw+(1-c)*1.1,kn(),He=!0,Wn.t>=1&&(Wn=null)}else r||i&&da&&!$e&&!No()?(_t.yaw+=e*(r?.06:.045),_t.yawTo=_t.yaw,kn()):!$e&&(zs.yaw||zs.pitch)?(_t.yaw+=zs.yaw*e*1.5,_t.yawTo=_t.yaw,_t.pitch=pp(_t.pitch+zs.pitch*e*.8),kn(),He=!0):!$e&&Math.abs(_t.yawTo-_t.yaw)>.001&&(_t.yaw+=(_t.yawTo-_t.yaw)*Math.min(1,e*10),kn(),He=!0);if(xe==="run"){!W||W.host?(xi+=e*Te,xi>=4.5&&(xi=0,ou())):xi=Math.min(4.5*.98,xi+e*Te);let l=P.month+xi/4.5;if(Z("#prog").style.width=Z("#prog2").style.width=l/12*100+"%",xe==="run"&&la(l,Math.max(0,Math.min(1,l>11?(l-11.1)/.6:1-l/.35))),Ti>0&&(lo-=e)<=0){Ti--,lo=.32;let u=uo[Math.random()*6|0];ca(_t.tx+(Math.random()-.5)*12,5+Math.random()*3,_t.tz+(Math.random()-.5)*12,34,[u,u,uo[6]],3.2,1.6,1.3,0),ze(180+Math.random()*80,.25,"sawtooth",.03),ze(900+Math.random()*600,.3,"sine",.03,.05)}Te&&(Bh-=e,Bh<=0&&(Bh=.7,EM())),wM(e*Math.min(Te,2)),t>.036?++Qc>100&&ho>0&&(Qc=0,ho--,ho===2?document.body.classList.add("lowq"):ho===1?(gn.shadowMap.enabled=!1,qn.castShadow=!1,Co.needsUpdate=!0,ra.needsUpdate=!0):(Zh=.8,tl())):Qc>0&&Qc--}else if(xe==="ending"){if(Vf+=e,la(12,1),lo-=e,Ti>0&&lo<=0){Ti--,lo=.32;let c=uo[Math.random()*6|0];ca(_t.tx+(Math.random()-.5)*12,4+Math.random()*2.5,_t.tz+(Math.random()-.5)*12,34,[c,c,uo[6]],3.2,1.6,1.3,0),ze(180+Math.random()*80,.25,"sawtooth",.03),ze(900+Math.random()*600,.3,"sine",.03,.05)}Vf>(Ti>0||Vs.length?3.4:1.8)&&vp()}fn.uT.value=s,qi&&(qi=!1,el(),Po(),n-Of>3e3&&(Of=n,fs()),W&&W.snap&&W.gotSim&&!Wn&&n-W.t0>1500&&(W.snap=0,Fs=rl={pop:H.pop,attract:H.attract,eco:H.eco,sc:{...H.sc},money:P.money},kh(n),ii.first=eu())),(Aa||bo)&&kh(n);let a=i||r||$e;if(!(a||Vs.length||cr.length||He||bo))return;let A=i?e*Te:a?e:0;ap(A,s),$e&&kM(e),op(s),MM(a?Math.max(e,A):e,a),yM(e),SM(e,i&&!$e),DM(),bp(),gn.render(Xe,xn),He=!1}P=ar("grey");H=or(P);tl();Kf();Kh=ep();la(6.5,0);Po();_t.d=22;_t.pitch=.55;_t.tx=Wh-3;_t.tz=qh;kn();xe="menu";Au();Z("#load").hidden=!0;Z("#btns").hidden=!1;requestAnimationFrame(yp);window.__eco={month:()=>ou(),get S(){return P},get A(){return H},get q(){return ho},apply:(n,t,e)=>{mn=n,su(t,e,!0),mn="hand"},env:(n,t)=>{la(n,t),He=!0},view:_t,placeCam:()=>{kn(),He=!0}};var QM={apiKey:"AIzaSyDoBh4-q3hg8c0nhPeoTmxCmoFX_-_MtRk",authDomain:"tier-maker-100ae.firebaseapp.com",databaseURL:"https://tier-maker-100ae-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"tier-maker-100ae",storageBucket:"tier-maker-100ae.firebasestorage.app",messagingSenderId:"875196065987",appId:"1:875196065987:web:6c64be70e309c32d12da76"},Uh="https://www.gstatic.com/firebasejs/10.12.2/",Hf="23456789ABCDEFGHJKLMNPQRSTUVWXYZ",Mo=!0,W=null,na=null,To=null,Ro={},Qf=0,Zf="",ps=()=>!!(W&&!W.host),Wf=[15087942,3112912,15902976,9323693,2071915,16743074,43176,13849600].map(n=>new Rt(n)),gi=new Ts(new $n(.96,.96).rotateX(-Fe/2),new ci({transparent:!0,opacity:.5,depthWrite:!1}),40);gi.count=0;gi.frustumCulled=!1;gi.renderOrder=3;Xe.add(gi);var Fh=[...Array(40)].map(()=>{let n=document.createElement("div");return n.className="peer",n.hidden=!0,Z("#fx").appendChild(n),n});function zh(n){return new Promise((t,e)=>{let i=document.createElement("script");i.src=n,i.onload=t,i.onerror=()=>e(new Error("\uD568\uAED8 \uD558\uAE30 \uC11C\uBC84\uC5D0 \uB2FF\uC9C0 \uBABB\uD588\uC5B4\uC694. \uC774 \uC8FC\uC18C\uC5D0\uC11C\uB294 \uB9C9\uD600 \uC788\uC744 \uC218 \uC788\uC5B4\uC694.")),document.head.appendChild(i)})}function cu(){return na||(na=(async()=>{let n=window.__FAKE_FB;n||(await zh(Uh+"firebase-app-compat.js"),await zh(Uh+"firebase-auth-compat.js"),await zh(Uh+"firebase-database-compat.js"),n=window.firebase,n.apps.length||n.initializeApp(QM));let t=await n.auth().signInAnonymously();return{db:n.database(),uid:t.user.uid}})(),na.catch(()=>{na=null}),na)}var _p=n=>P.t[n]==="#"?"#"+P.lv[n]:P.t[n]?P.t[n]+(P.by[n]?"|"+P.by[n]:""):null,lu=()=>({ft:Math.round(P.fin.tax),fu:Math.round(P.fin.up),fg:Math.round(P.fin.grant),lb:W&&W.lockB?1:0,ld:W&&W.lockD?1:0,money:Math.round(P.money),year:P.year,month:P.month,lvl:P.lvl||0,mi:P.mi,peak:P.peak||0,own:P.own.join(""),pol:Object.keys(P.pol).filter(n=>P.pol[n]).join(","),mi2:P.moved.in,mo2:P.moved.out,flood:P.flood,speed:Te,hb:Date.now()}),ZM=n=>String(n||"").toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6),$c=n=>String(n||"").replace(/[<>&"'|/\\]/g,"").trim().slice(0,8),WM=/시발|씨발|씨바|시바|ㅅㅂ|ㅆㅂ|병신|ㅂㅅ|존나|졸라|좆|개새|새끼|지랄|꺼져|죽어|닥쳐|미친|바보|멍청|섹스|fuck|shit|sex|선생|쌤|샘|담임|teacher/i,qM=()=>["\uD478\uB978","\uB178\uB780","\uBE60\uB978","\uC6A9\uAC10\uD55C","\uC529\uC529\uD55C","\uC870\uC6A9\uD55C"][Math.random()*6|0]+["\uB2E4\uB78C\uC950","\uC218\uB2EC","\uCC38\uC0C8","\uACE0\uB798","\uC5EC\uC6B0","\uB450\uB8E8\uBBF8","\uB108\uAD6C\uB9AC","\uBC18\uB527\uBD88"][Math.random()*8|0].slice(0,3)+(1+Math.random()*99|0),Qh=n=>{let t=$c(n);return!t||WM.test(t.replace(/[^가-힣ㄱ-ㅎㅏ-ㅣa-z]/gi,""))?qM():t};async function YM(n){let{db:t,uid:e}=await cu(),i="";if(n){let c=(await t.ref(`city/${n}/meta`).get()).val();c&&c.owner===e&&(i=n)}if(!i)for(let c=0;c<10&&(i=Array.from({length:6},()=>Hf[Math.random()*Hf.length|0]).join(""),!!(await t.ref(`city/${i}/meta`).get()).val());c++);let s=t.ref("city/"+i);await s.child("meta").set({owner:e,name:P.name||"\uC6B0\uB9AC",kind:P.kind,sand:P.sand?1:0,created:Date.now()}),W={code:i,host:!0,uid:e,name:"\uC120\uC0DD\uB2D8",R:s,lockB:0,lockD:0,rate:{},who:{},ban:{}},To=ar(P.kind).ter;let r={},a={},o={};for(let c=0;c<4356;c++){let l=_p(c);l&&(r[c]=l),P.ter[c]!==To[c]&&(a[c]=P.ter[c]),P.res[c]&&(o[c]=P.res[c])}await s.update({tiles:r,ter:a,res:o,sim:lu(),hist:P.hist.slice(-12),acts:null,deny:null});let A=new Set;return s.child("acts").on("child_added",c=>{if(A.has(c.key))return;A.add(c.key);let l=c.val();c.ref.remove(),JM(l)}),Ep(),fr(),fs(),i}function JM(n){if(!n||!W||!W.host||xe!=="run")return;let t=n.x|0,e=n.y|0,i=String(n.k),s=String(n.u).replace(/[^\w-]/g,"").slice(0,40);if(!s||t!==n.x||e!==n.y||t<0||e<0||t>=66||e>=66||i!=="doze"&&!jr(i))return;let r=c=>{let l=W.rate[s];l&&Date.now()-(l.d||0)<900||(l&&(l.d=Date.now()),W.R.child("deny/"+s).set({m:c,t:Date.now()}))},a=Date.now(),o=W.rate[s]||(W.rate[s]={t:a,n:0,z:0,d:0});if(a-o.t>1e3&&(o.t=a,o.n=0),W.lockB||W.ban[s])return r("\uC120\uC0DD\uB2D8\uC774 \uC7A0\uAE50 \uBA48\uCDC4\uC5B4\uC694. \uD654\uBA74\uC744 \uBD10 \uC8FC\uC138\uC694");if(i==="doze"){if(W.lockD)return r("\uC9C0\uAE08\uC740 \uC120\uC0DD\uB2D8\uB9CC \uCE58\uC6B8 \uC218 \uC788\uC5B4\uC694");if(a-o.z<800)return r("\uCE58\uC6B0\uAE30\uB294 \uCC9C\uCC9C\uD788 \uD558\uB098\uC529 \uD574\uC694");let c=$r(P,le(t,e)),l=P.by[c];if(l&&l!==Qh(n.n))return r(`${l} \uCE5C\uAD6C\uAC00 \uC9C0\uC740 \uAC83\uC740 \uADF8 \uCE5C\uAD6C\uB098 \uC120\uC0DD\uB2D8\uB9CC \uCE58\uC6B8 \uC218 \uC788\uC5B4\uC694`);o.z=a}else if((o.n+=wt[i].drag?.3:1)>8)return r("\uC870\uAE08 \uCC9C\uCC9C\uD788 \uC9C0\uC5B4\uC694");let A=Fc(P,i,t,e);if(A)return r(A);if(i!=="doze"){let c=zc(P,i,le(t,e));if(a-(o.st||0)>2e4&&(o.st=a,o.sp=0,o.cap=Math.max(400,P.money*.4)),o.sp+c>o.cap)return r("\uD63C\uC790 \uB108\uBB34 \uB9CE\uC774 \uC37C\uC5B4\uC694. \uC870\uAE08 \uC788\uB2E4\uAC00 \uC9C0\uC5B4\uC694");o.sp+=c}isFinite(P.money)&&(W.lastU=s,up(i,t,e,Qh(n.n)),i!=="doze"&&(W.who[le(t,e)]=s))}function ms(n){if(!W||!W.host)return;let t={sim:lu()};for(let e of n)t["tiles/"+e]=_p(e),t["ter/"+e]=P.ter[e]===To[e]?null:P.ter[e],t["res/"+e]=P.res[e]||null;W.R.update(t)}function XM(){if(!W||!W.host)return;let n={};for(let t of H.homes)P.res[t]&&(n[t]=P.res[t]);W.R.update({res:n,sim:lu()}),P.month===0&&W.R.child("hist").set(P.hist.slice(-12))}async function jM(n,t){let e=ZM(n),i=Qh(t);if(e.length<6)throw new Error("\uCF54\uB4DC \uC5EC\uC12F \uAE00\uC790\uB97C \uB123\uC5B4 \uC8FC\uC138\uC694");let{db:s,uid:r}=await cu(),a=s.ref("city/"+e),o=(await a.child("meta").get()).val();if(!o)throw new Error("\uADF8 \uCF54\uB4DC\uC758 \uB3C4\uC2DC\uB97C \uCC3E\uC9C0 \uBABB\uD588\uC5B4\uC694");let A=ar(o.kind==="blank"?"blank":"grey");To=A.ter.slice(),A.t.fill(0),A.res.fill(0),A.lv.fill(0),A.name=$c(o.name)||"\uC6B0\uB9AC",A.sand=o.sand?1:0,A.sand&&A.own.fill(1),W={code:e,host:!1,uid:r,name:i,R:a,snap:1,t0:performance.now()},ua(A,0),lr||Z("#snd").click();let c=(u,h)=>{let d=+u;if(!(d>=0&&d<4356)||!W)return;let g=P.t[d];if(P.t[d]=0,P.lv[d]=0,delete P.by[d],h){let _=String(h);if(_[0]==="#")P.t[d]="#",P.lv[d]=Math.max(0,Math.min(4355,+_.slice(1)|0));else{let[p,f]=_.split("|");jr(p)&&(P.t[d]=p,f&&(P.by[d]=$c(f)),g!==p&&performance.now()-W.t0>2500&&(ur[d]=performance.now(),f===W.name&&ze(520,.05,"triangle",.03)))}}qi=!0},l=a.child("tiles");l.on("child_added",u=>c(u.key,u.val())),l.on("child_changed",u=>c(u.key,u.val())),l.on("child_removed",u=>c(u.key,null)),a.child("ter").on("value",u=>{let h=u.val()||{};for(let d=0;d<4356;d++)P.ter[d]=To[d];for(let d in h)P.ter[d]=+h[d]==2?2:0;qi=!0}),a.child("res").on("value",u=>{let h=u.val()||{};P.res.fill(0);for(let d in h)P.res[d]=Math.max(0,+h[d]|0);qi=!0}),a.child("hist").on("value",u=>{let h=u.val();Array.isArray(h)&&(P.hist=h.filter(Boolean))}),a.child("sim").on("value",u=>{let h=u.val();if(!h){W&&W.gotSim&&ee("\uC120\uC0DD\uB2D8\uC774 \uB3C4\uC2DC\uB97C \uB2EB\uC558\uC5B4\uC694. \uC218\uC5C5\uC774 \uB05D\uB0AC\uC5B4\uC694.","warn",2e4);return}let d=P.year,g=P.month;for(Object.assign(P,{money:+h.money||0,year:+h.year||1,month:+h.month||0,lvl:+h.lvl||0,mi:+h.mi||0,peak:+h.peak||0,flood:+h.flood||0,moved:{in:+h.mi2||0,out:+h.mo2||0},fin:{tax:+h.ft||0,up:+h.fu||0,grant:+h.fg||0}}),W.lockB=+h.lb||0,W.lockD=+h.ld||0,W.gotSim=1,fr(),P.own=String(h.own||"").split("").map(_=>+_?1:0);P.own.length<9;)P.own.push(0);P.pol={},String(h.pol||"").split(",").forEach(_=>{ni[_]&&(P.pol[_]=1)}),Te=+h.speed||0,W.hb=+h.hb||0,(P.month!==g||P.year!==d)&&(xi=0),Hs(),qi=!0}),a.child("deny/"+r).on("value",u=>{let h=u.val();h&&h.m&&Date.now()-h.t<8e3&&(ee(String(h.m).slice(0,60),"warn"),ze(160,.12,"square",.04))}),Ep(),fr()}var qf=0;function KM(n,t,e){if(W.lockB)return ee("\uC120\uC0DD\uB2D8\uC774 \uC7A0\uAE50 \uBA48\uCDC4\uC5B4\uC694. \uD654\uBA74\uC744 \uBD10 \uC8FC\uC138\uC694","warn");if(n==="doze"&&W.lockD)return ee("\uC9C0\uAE08\uC740 \uC120\uC0DD\uB2D8\uB9CC \uCE58\uC6B8 \uC218 \uC788\uC5B4\uC694","warn");if(n==="doze"){let i=performance.now();if(i-qf<800)return;qf=i,W.R.child("acts").push({u:W.uid,n:W.name,k:n,x:t,y:e});return}yo.length<60&&!yo.some(i=>i.x===t&&i.y===e)&&yo.push({u:W.uid,n:W.name,k:n,x:t,y:e})}var yo=[];setInterval(()=>{if(!W||W.host){yo.length=0;return}let n=yo.shift();n&&W.R.child("acts").push(n)},70);async function $M(){if(!W||!W.host)return;let n=W.R;try{await n.update({tiles:null,ter:null,res:null,sim:null,hist:null,deny:null,acts:null}),await n.child("meta").remove()}catch{}}Z("#info").addEventListener("click",n=>{let t=n.target.closest(".ban");if(!t||!W||!W.host)return;let e=t.dataset.u;W.ban[e]=W.ban[e]?0:1,W.R.child("deny/"+e).set({m:W.ban[e]?"\uC120\uC0DD\uB2D8\uC774 \uC7A0\uAE50 \uBA48\uCDC4\uC5B4\uC694. \uC120\uC0DD\uB2D8 \uB9D0\uC500\uC744 \uB4E4\uC5B4\uC694":"\uB2E4\uC2DC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694",t:Date.now()}),ee(W.ban[e]?"\uADF8 \uCE5C\uAD6C\uC758 \uC9D3\uAE30\uB97C \uBA48\uCDC4\uC5B4\uC694. \uAC19\uC740 \uB2E8\uCD94\uB85C \uB2E4\uC2DC \uD480 \uC218 \uC788\uC5B4\uC694.":"\uADF8 \uCE5C\uAD6C\uAC00 \uB2E4\uC2DC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694"),Z("#info").hidden=!0});function Ep(){let n=W.R.child("cur/"+W.uid);n.onDisconnect().remove(),n.set({n:W.name,x:-1,y:-1,h:W.host?1:0}),W.R.child("cur").on("value",t=>{Ro=t.val()||{},He=!0,fr()})}function ty(n){if(!W)return;let t=n?n[0]+","+n[1]+","+mn:"",e=performance.now();t===Zf||e-Qf<250||(Qf=e,Zf=t,W.R.child("cur/"+W.uid).set({n:W.name,x:n?n[0]:-1,y:n?n[1]:-1,k:mn,h:W.host?1:0}))}function bp(){let n=0;if(W)for(let t in Ro){let e=Ro[t];if(t===W.uid||!e||e.x<0||e.x>=66||e.y<0||e.y>=66||n>=40)continue;let i=jr(e.k)&&wt[e.k].size===2?.5:0,s=Wf[(t.charCodeAt(0)+t.charCodeAt(t.length-1))%Wf.length];ke.set(re(e.x|0)+i,.065,re(e.y|0)+i),Ji.identity(),Xi.set(i?2:1,1,i?2:1),Yi.compose(ke,Ji,Xi),gi.setMatrixAt(n,Yi),gi.setColorAt(n,s);let r=Fh[n];ke.project(xn);let a=ke.z>1||!!$e||!Mo,o=$c(e.n)+(jr(e.k)?" \xB7 "+wt[e.k].n:""),A=`translate(${Math.round((ke.x+1)/2*innerWidth)}px,${Math.round((1-ke.y)/2*innerHeight)}px) translate(-50%,-150%)`;r.hidden!==a&&(r.hidden=a),r._x!==o&&(r._x=o,r.textContent=o,r.style.background="#"+s.getHexString()),r._f!==A&&(r._f=A,r.style.transform=A),n++}for(let t=n;t<40;t++)Fh[t].hidden||(Fh[t].hidden=!0);!n&&!gi.count||(gi.visible=Mo,gi.count=n,gi.instanceMatrix.needsUpdate=!0,gi.instanceColor&&(gi.instanceColor.needsUpdate=!0))}function fr(){let n=Z("#room");if(n.hidden=!W,Z("#tagb").hidden=!W,!W)return;let t=Object.keys(Ro);Z("#roomcode").textContent=W.code,Z("#roomn").textContent=!W.host&&W.lockB?"\uC120\uC0DD\uB2D8\uC774 \uC9D3\uAE30\uB97C \uBA48\uCDC4\uC5B4\uC694":`${t.length}\uBA85 \uC811\uC18D`+(W.host?" \xB7 \uC120\uC0DD\uB2D8 \uD654\uBA74":` \xB7 ${W.name}`+(W.lockD?" \xB7 \uCE58\uC6B0\uAE30 \uC7A0\uAE40":"")),document.body.classList.toggle("guest",!W.host),Z("#roomctl").hidden=!W.host,Z("#lkb").textContent=W.lockB?"\uD559\uC0DD \uC9D3\uAE30 \uB2E4\uC2DC \uCF1C\uAE30":"\uD559\uC0DD \uC9D3\uAE30 \uBA48\uCD94\uAE30",Z("#lkb").classList.toggle("on",!!W.lockB),Z("#lkd").textContent=W.lockD?"\uD559\uC0DD \uCE58\uC6B0\uAE30 \uD480\uAE30":"\uD559\uC0DD \uCE58\uC6B0\uAE30 \uC7A0\uADF8\uAE30",Z("#lkd").classList.toggle("on",!!W.lockD)}Z("#lkb").onclick=()=>{!W||!W.host||(W.lockB=W.lockB?0:1,fr(),ms([]),ee(W.lockB?"\uD559\uC0DD\uB4E4\uC758 \uC9D3\uAE30\uB97C \uBA48\uCDC4\uC5B4\uC694. \uC124\uBA85\uD560 \uB54C \uC4F0\uC138\uC694.":"\uD559\uC0DD\uB4E4\uC774 \uB2E4\uC2DC \uC9C0\uC744 \uC218 \uC788\uC5B4\uC694"))};Z("#lkd").onclick=()=>{!W||!W.host||(W.lockD=W.lockD?0:1,fr(),ms([]),ee(W.lockD?"\uC774\uC81C \uCE58\uC6B0\uAE30\uB294 \uC120\uC0DD\uB2D8\uB9CC \uD560 \uC218 \uC788\uC5B4\uC694":"\uD559\uC0DD\uB4E4\uB3C4 \uCE58\uC6B8 \uC218 \uC788\uC5B4\uC694"))};Z("#tagb").onclick=()=>{Mo=!Mo,Z("#tagb").textContent=Mo?"\uC774\uB984\uD45C \uB044\uAE30":"\uC774\uB984\uD45C \uCF1C\uAE30",He=!0};setInterval(()=>{!document.hidden||!P||!W||!W.host||xe!=="run"||(qi&&(qi=!1,el()),Te&&(xi+=Math.min(Te,3),xi>=4.5&&(xi=0,ou())))},1e3);function hu(){if(W){try{W.R.child("cur/"+W.uid).remove();for(let n of["tiles","ter","res","sim","hist","cur","acts","deny/"+W.uid])W.R.child(n).off()}catch{}W=null,Ro={},bp(),fr(),document.body.classList.remove("guest")}}setInterval(()=>{ps()&&W.hb&&Date.now()-W.hb>4e4?Z("#roomn").textContent="\uC120\uC0DD\uB2D8 \uD654\uBA74\uACFC \uB04A\uACBC\uC5B4\uC694":W&&W.host&&xe==="run"&&W.R.child("sim/hb").set(Date.now())},1e4);var Sp=n=>{Z("#neterr").textContent=n&&n.message||"\uC5F0\uACB0\uD558\uC9C0 \uBABB\uD588\uC5B4\uC694",Z("#neterr").hidden=!1};async function wp(n){Z("#neterr").hidden=!0,Z("#mk").disabled=Z("#mkc").disabled=!0;try{await cu(),ha=!0,n?ua(n,0):ua(ar("grey"),1);let t=await YM(n&&n.code);ee((n&&n.code&&n.code!==t?"\uCF54\uB4DC\uAC00 \uBC14\uB00C\uC5C8\uC5B4\uC694. \uD559\uC0DD\uB4E4\uC5D0\uAC8C \uC0C8 \uCF54\uB4DC\uB97C \uC54C\uB824 \uC8FC\uC138\uC694. ":"\uD568\uAED8 \uD560 \uB3C4\uC2DC\uB97C \uC5F4\uC5C8\uC5B4\uC694. ")+`\uCF54\uB4DC\uB294 ${t}\uC608\uC694. \uD559\uC0DD\uB4E4\uC774 \uB4E4\uC5B4\uC624\uBA74 \uC704\uC758 \uC7AC\uC0DD\uC744 \uB20C\uB7EC\uC694.`,"",12e3)}catch(t){hu(),ha=!1,Sp(t),xe!=="menu"&&(xe="menu",Z("#ui").hidden=!0,Z("#menu").hidden=!1,Au())}Z("#mk").disabled=Z("#mkc").disabled=!1}Z("#mk").onclick=()=>{Io(1)&&!confirm("\uD568\uAED8 \uD558\uB358 \uB3C4\uC2DC\uAC00 \uC800\uC7A5\uB418\uC5B4 \uC788\uC5B4\uC694. \uC0C8\uB85C \uC5F4\uBA74 \uADF8 \uB3C4\uC2DC\uB294 \uC9C0\uC6CC\uC838\uC694. \uC0C8\uB85C \uC5F4\uAE4C\uC694?")||wp(null)};Z("#mkc").onclick=()=>{let n=Io(1);n&&wp(n)};Z("#jgo").onclick=async()=>{Z("#neterr").hidden=!0,Z("#jgo").disabled=!0;try{await jM(Z("#jcode").value,Z("#jname").value),ee("\uB3C4\uC2DC\uC5D0 \uB4E4\uC5B4\uC654\uC5B4\uC694. \uC9C0\uC744 \uAC83\uC744 \uACE0\uB974\uACE0 \uB545\uC744 \uB20C\uB7EC\uC694.")}catch(n){hu(),Sp(n)}Z("#jgo").disabled=!1};{let n=/[?&#]code=([A-Za-z0-9]{6})/.exec(location.href);n&&(Z("#jcode").value=n[1].toUpperCase())}})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
