var TBTower=(()=>{var Po=Object.defineProperty;var iu=Object.getOwnPropertyDescriptor;var su=Object.getOwnPropertyNames;var ru=Object.prototype.hasOwnProperty;var ou=(r,t)=>{for(var e in t)Po(r,e,{get:t[e],enumerable:!0})},au=(r,t,e,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let i of su(t))!ru.call(r,i)&&i!==e&&Po(r,i,{get:()=>t[i],enumerable:!(n=iu(t,i))||n.enumerable});return r};var cu=r=>au(Po({},"__esModule",{value:!0}),r);var tv={};ou(tv,{_stressLeftWall:()=>window.__TB_EXPORTS__._stressLeftWall,clearTrayAll:()=>window.__TB_EXPORTS__.clearTrayAll,debugInfo:()=>window.__TB_EXPORTS__.debugInfo,diceCount:()=>window.__TB_EXPORTS__.diceCount,initTower:()=>window.__TB_EXPORTS__.initTower,previewEffect:()=>window.__TB_EXPORTS__.previewEffect,rollExternal:()=>window.__TB_EXPORTS__.rollExternal,setCanvasHost:()=>window.__TB_EXPORTS__.setCanvasHost,setTowerActive:()=>window.__TB_EXPORTS__.setTowerActive,setTrayOnly:()=>window.__TB_EXPORTS__.setTrayOnly});var Xa="160",Li={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ni={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lu=0,Sc=1,hu=2;var th=1,Ya=2,On=3,hi=0,Ze=1,zn=2;var ai=0,cs=1,Ec=2,Ac=3,Tc=4,uu=5,wi=100,du=101,fu=102,Cc=103,Rc=104,pu=200,mu=201,gu=202,xu=203,ha=204,ua=205,yu=206,vu=207,_u=208,Mu=209,bu=210,wu=211,Su=212,Eu=213,Au=214,Tu=0,Cu=1,Ru=2,Lr=3,Pu=4,Iu=5,Lu=6,Nu=7,eh=0,Du=1,Uu=2,ci=0,Fu=1,Bu=2,Ou=3,Za=4,zu=5,Vu=6;var nh=300,ds=301,fs=302,da=303,fa=304,lo=306,pa=1e3,gn=1001,ma=1002,We=1003,Pc=1004;var Io=1005;var nn=1006,ku=1007;var Vs=1008;var li=1009,Hu=1010,Gu=1011,$a=1012,ih=1013,si=1014,ri=1015,ks=1016,sh=1017,rh=1018,Ai=1020,Wu=1021,xn=1023,qu=1024,Xu=1025,Ti=1026,ps=1027,Yu=1028,oh=1029,Zu=1030,ah=1031,ch=1033,Lo=33776,No=33777,Do=33778,Uo=33779,Ic=35840,Lc=35841,Nc=35842,Dc=35843,lh=36196,Uc=37492,Fc=37496,Bc=37808,Oc=37809,zc=37810,Vc=37811,kc=37812,Hc=37813,Gc=37814,Wc=37815,qc=37816,Xc=37817,Yc=37818,Zc=37819,$c=37820,jc=37821,Fo=36492,Jc=36494,Kc=36495,$u=36283,Qc=36284,tl=36285,el=36286;var Nr=2300,Dr=2301,Bo=2302,nl=2400,il=2401,sl=2402;var hh=3e3,Ci=3001,ju=3200,Ju=3201,uh=0,Ku=1,sn="",Pe="srgb",kn="srgb-linear",ja="display-p3",ho="display-p3-linear",Ur="linear",xe="srgb",Fr="rec709",Br="p3";var Gi=7680;var rl=519,Qu=512,td=513,ed=514,dh=515,nd=516,id=517,sd=518,rd=519,ol=35044;var al="300 es",ga=1035,Vn=2e3,Or=2001,wn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let s=i.indexOf(e);s!==-1&&i.splice(s,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let s=0,a=i.length;s<a;s++)i[s].call(this,t);t.target=null}}},Be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cl=1234567,ls=Math.PI/180,Hs=180/Math.PI;function Ms(){let r=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Be[r&255]+Be[r>>8&255]+Be[r>>16&255]+Be[r>>24&255]+"-"+Be[t&255]+Be[t>>8&255]+"-"+Be[t>>16&15|64]+Be[t>>24&255]+"-"+Be[e&63|128]+Be[e>>8&255]+"-"+Be[e>>16&255]+Be[e>>24&255]+Be[n&255]+Be[n>>8&255]+Be[n>>16&255]+Be[n>>24&255]).toLowerCase()}function Ue(r,t,e){return Math.max(t,Math.min(e,r))}function Ja(r,t){return(r%t+t)%t}function od(r,t,e,n,i){return n+(r-t)*(i-n)/(e-t)}function ad(r,t,e){return r!==t?(e-r)/(t-r):0}function Bs(r,t,e){return(1-e)*r+e*t}function cd(r,t,e,n){return Bs(r,t,1-Math.exp(-e*n))}function ld(r,t=1){return t-Math.abs(Ja(r,t*2)-t)}function hd(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*(3-2*r))}function ud(r,t,e){return r<=t?0:r>=e?1:(r=(r-t)/(e-t),r*r*r*(r*(r*6-15)+10))}function dd(r,t){return r+Math.floor(Math.random()*(t-r+1))}function fd(r,t){return r+Math.random()*(t-r)}function pd(r){return r*(.5-Math.random())}function md(r){r!==void 0&&(cl=r);let t=cl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function gd(r){return r*ls}function xd(r){return r*Hs}function xa(r){return(r&r-1)===0&&r!==0}function yd(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function zr(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function vd(r,t,e,n,i){let s=Math.cos,a=Math.sin,o=s(e/2),c=a(e/2),l=s((t+n)/2),h=a((t+n)/2),d=s((t-n)/2),u=a((t-n)/2),m=s((n-t)/2),g=a((n-t)/2);switch(i){case"XYX":r.set(o*h,c*d,c*u,o*l);break;case"YZY":r.set(c*u,o*h,c*d,o*l);break;case"ZXZ":r.set(c*d,c*u,o*h,o*l);break;case"XZX":r.set(o*h,c*g,c*m,o*l);break;case"YXY":r.set(c*m,o*h,c*g,o*l);break;case"ZYZ":r.set(c*g,c*m,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function rs(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function He(r,t){switch(t.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}var fh={DEG2RAD:ls,RAD2DEG:Hs,generateUUID:Ms,clamp:Ue,euclideanModulo:Ja,mapLinear:od,inverseLerp:ad,lerp:Bs,damp:cd,pingpong:ld,smoothstep:hd,smootherstep:ud,randInt:dd,randFloat:fd,randFloatSpread:pd,seededRandom:md,degToRad:gd,radToDeg:xd,isPowerOfTwo:xa,ceilPowerOfTwo:yd,floorPowerOfTwo:zr,setQuaternionFromProperEuler:vd,normalize:He,denormalize:rs},qt=class r{constructor(t=0,e=0){r.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*n-a*i+t.x,this.y=s*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},oe=class r{constructor(t,e,n,i,s,a,o,c,l){r.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l)}set(t,e,n,i,s,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],m=n[5],g=n[8],x=i[0],p=i[3],f=i[6],y=i[1],v=i[4],E=i[7],R=i[2],T=i[5],C=i[8];return s[0]=a*x+o*y+c*R,s[3]=a*p+o*v+c*T,s[6]=a*f+o*E+c*C,s[1]=l*x+h*y+d*R,s[4]=l*p+h*v+d*T,s[7]=l*f+h*E+d*C,s[2]=u*x+m*y+g*R,s[5]=u*p+m*v+g*T,s[8]=u*f+m*E+g*C,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*s*h+n*o*c+i*s*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=h*a-o*l,u=o*c-h*s,m=l*s-a*c,g=e*d+n*u+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=d*x,t[1]=(i*l-h*n)*x,t[2]=(o*n-i*a)*x,t[3]=u*x,t[4]=(h*e-i*c)*x,t[5]=(i*s-o*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(a*e-n*s)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Oo.makeScale(t,e)),this}rotate(t){return this.premultiply(Oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Oo=new oe;function ph(r){for(let t=r.length-1;t>=0;--t)if(r[t]>=65535)return!0;return!1}function Vr(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function _d(){let r=Vr("canvas");return r.style.display="block",r}var ll={};function Os(r){r in ll||(ll[r]=!0,console.warn(r))}var hl=new oe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ul=new oe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),rr={[kn]:{transfer:Ur,primaries:Fr,toReference:r=>r,fromReference:r=>r},[Pe]:{transfer:xe,primaries:Fr,toReference:r=>r.convertSRGBToLinear(),fromReference:r=>r.convertLinearToSRGB()},[ho]:{transfer:Ur,primaries:Br,toReference:r=>r.applyMatrix3(ul),fromReference:r=>r.applyMatrix3(hl)},[ja]:{transfer:xe,primaries:Br,toReference:r=>r.convertSRGBToLinear().applyMatrix3(ul),fromReference:r=>r.applyMatrix3(hl).convertLinearToSRGB()}},Md=new Set([kn,ho]),fe={enabled:!0,_workingColorSpace:kn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(r){if(!Md.has(r))throw new Error(`Unsupported working color space, "${r}".`);this._workingColorSpace=r},convert:function(r,t,e){if(this.enabled===!1||t===e||!t||!e)return r;let n=rr[t].toReference,i=rr[e].fromReference;return i(n(r))},fromWorkingColorSpace:function(r,t){return this.convert(r,this._workingColorSpace,t)},toWorkingColorSpace:function(r,t){return this.convert(r,t,this._workingColorSpace)},getPrimaries:function(r){return rr[r].primaries},getTransfer:function(r){return r===sn?Ur:rr[r].transfer}};function hs(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function zo(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}var Wi,kr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Wi===void 0&&(Wi=Vr("canvas")),Wi.width=t.width,Wi.height=t.height;let n=Wi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Wi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),s=i.data;for(let a=0;a<s.length;a++)s[a]=hs(s[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(hs(e[n]/255)*255):e[n]=hs(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},bd=0,Hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Ms(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?s.push(Vo(i[a].image)):s.push(Vo(i[a]))}else s=Vo(i);n.url=s}return e||(t.images[this.uuid]=n),n}};function Vo(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?kr.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wd=0,on=class r extends wn{constructor(t=r.DEFAULT_IMAGE,e=r.DEFAULT_MAPPING,n=gn,i=gn,s=nn,a=Vs,o=xn,c=li,l=r.DEFAULT_ANISOTROPY,h=sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Ms(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new oe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(Os("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ci?Pe:sn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case pa:t.x=t.x-Math.floor(t.x);break;case gn:t.x=t.x<0?0:1;break;case ma:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case pa:t.y=t.y-Math.floor(t.y);break;case gn:t.y=t.y<0?0:1;break;case ma:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Os("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===Pe?Ci:hh}set encoding(t){Os("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ci?Pe:sn}};on.DEFAULT_IMAGE=null;on.DEFAULT_MAPPING=nh;on.DEFAULT_ANISOTROPY=1;var be=class r{constructor(t=0,e=0,n=0,i=1){r.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*s,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*s,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*s,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*s,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,s,c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],m=c[5],g=c[9],x=c[2],p=c[6],f=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+x)<.1&&Math.abs(g+p)<.1&&Math.abs(l+m+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,E=(m+1)/2,R=(f+1)/2,T=(h+u)/4,C=(d+x)/4,B=(g+p)/4;return v>E&&v>R?v<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(v),i=T/n,s=C/n):E>R?E<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(E),n=T/i,s=B/i):R<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(R),n=C/s,i=B/s),this.set(n,i,s,e),this}let y=Math.sqrt((p-g)*(p-g)+(d-x)*(d-x)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(d-x)/y,this.z=(u-h)/y,this.w=Math.acos((l+m+f-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ya=class extends wn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let i={width:t,height:e,depth:1};n.encoding!==void 0&&(Os("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ci?Pe:sn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new on(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Hr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends ya{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends on{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var va=class extends on{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=We,this.minFilter=We,this.wrapR=gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var yn=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,s,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3],u=s[a+0],m=s[a+1],g=s[a+2],x=s[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=m,t[e+2]=g,t[e+3]=x;return}if(d!==x||c!==u||l!==m||h!==g){let p=1-o,f=c*u+l*m+h*g+d*x,y=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let R=Math.sqrt(v),T=Math.atan2(R,f*y);p=Math.sin(p*T)/R,o=Math.sin(o*T)/R}let E=o*y;if(c=c*p+u*E,l=l*p+m*E,h=h*p+g*E,d=d*p+x*E,p===1-o){let R=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=R,l*=R,h*=R,d*=R}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,s,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=s[a],u=s[a+1],m=s[a+2],g=s[a+3];return t[e]=o*g+h*d+c*m-l*u,t[e+1]=c*g+h*u+l*d-o*m,t[e+2]=l*g+h*m+o*u-c*d,t[e+3]=h*g-o*d-c*u-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),d=o(s/2),u=c(n/2),m=c(i/2),g=c(s/2);switch(a){case"XYZ":this._x=u*h*d+l*m*g,this._y=l*m*d-u*h*g,this._z=l*h*g+u*m*d,this._w=l*h*d-u*m*g;break;case"YXZ":this._x=u*h*d+l*m*g,this._y=l*m*d-u*h*g,this._z=l*h*g-u*m*d,this._w=l*h*d+u*m*g;break;case"ZXY":this._x=u*h*d-l*m*g,this._y=l*m*d+u*h*g,this._z=l*h*g+u*m*d,this._w=l*h*d-u*m*g;break;case"ZYX":this._x=u*h*d-l*m*g,this._y=l*m*d+u*h*g,this._z=l*h*g-u*m*d,this._w=l*h*d+u*m*g;break;case"YZX":this._x=u*h*d+l*m*g,this._y=l*m*d+u*h*g,this._z=l*h*g-u*m*d,this._w=l*h*d-u*m*g;break;case"XZY":this._x=u*h*d-l*m*g,this._y=l*m*d-u*h*g,this._z=l*h*g+u*m*d,this._w=l*h*d+u*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],s=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+o+d;if(u>0){let m=.5/Math.sqrt(u+1);this._w=.25/m,this._x=(h-c)*m,this._y=(s-l)*m,this._z=(a-i)*m}else if(n>o&&n>d){let m=2*Math.sqrt(1+n-o-d);this._w=(h-c)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(s+l)/m}else if(o>d){let m=2*Math.sqrt(1+o-n-d);this._w=(s-l)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-o);this._w=(a-i)/m,this._x=(s+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,s=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-s*c,this._y=i*h+a*c+s*o-n*l,this._z=s*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-s*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,s=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*n+e*this._x,this._y=m*i+e*this._y,this._z=m*s+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=a*d+this._w*u,this._x=n*d+this._x*u,this._y=i*d+this._y*u,this._z=s*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),i=2*Math.PI*Math.random(),s=2*Math.PI*Math.random();return this.set(e*Math.cos(i),n*Math.sin(s),n*Math.cos(s),e*Math.sin(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class r{constructor(t=0,e=0,n=0){r.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*i,this.y=s[1]*e+s[4]*n+s[7]*i,this.z=s[2]*e+s[5]*n+s[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,s=t.elements,a=1/(s[3]*e+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*i+s[12])*a,this.y=(s[1]*e+s[5]*n+s[9]*i+s[13])*a,this.z=(s[2]*e+s[6]*n+s[10]*i+s[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-s*i),d=2*(s*n-a*e);return this.x=e+c*l+a*d-o*h,this.y=n+c*h+o*l-s*d,this.z=i+c*d+s*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*i,this.y=s[1]*e+s[5]*n+s[9]*i,this.z=s[2]*e+s[6]*n+s[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,s=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-s*o,this.y=s*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ko.copy(this).projectOnVector(t),this.sub(ko)}reflect(t){return this.sub(ko.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ko=new D,dl=new yn,Ri=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),or.copy(n.boundingBox)),or.applyMatrix4(t.matrixWorld),this.union(or)}let i=t.children;for(let s=0,a=i.length;s<a;s++)this.expandByObject(i[s],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),ar.subVectors(this.max,Ls),qi.subVectors(t.a,Ls),Xi.subVectors(t.b,Ls),Yi.subVectors(t.c,Ls),Qn.subVectors(Xi,qi),ti.subVectors(Yi,Xi),yi.subVectors(qi,Yi);let e=[0,-Qn.z,Qn.y,0,-ti.z,ti.y,0,-yi.z,yi.y,Qn.z,0,-Qn.x,ti.z,0,-ti.x,yi.z,0,-yi.x,-Qn.y,Qn.x,0,-ti.y,ti.x,0,-yi.y,yi.x,0];return!Ho(e,qi,Xi,Yi,ar)||(e=[1,0,0,0,1,0,0,0,1],!Ho(e,qi,Xi,Yi,ar))?!1:(cr.crossVectors(Qn,ti),e=[cr.x,cr.y,cr.z],Ho(e,qi,Xi,Yi,ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Nn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Nn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Nn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Nn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Nn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Nn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Nn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Nn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Nn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Nn=[new D,new D,new D,new D,new D,new D,new D,new D],dn=new D,or=new Ri,qi=new D,Xi=new D,Yi=new D,Qn=new D,ti=new D,yi=new D,Ls=new D,ar=new D,cr=new D,vi=new D;function Ho(r,t,e,n,i){for(let s=0,a=r.length-3;s<=a;s+=3){vi.fromArray(r,s);let o=i.x*Math.abs(vi.x)+i.y*Math.abs(vi.y)+i.z*Math.abs(vi.z),c=t.dot(vi),l=e.dot(vi),h=n.dot(vi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Sd=new Ri,Ns=new D,Go=new D,ms=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Sd.setFromPoints(t).getCenter(n);let i=0;for(let s=0,a=t.length;s<a;s++)i=Math.max(i,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ns.subVectors(t,this.center);let e=Ns.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ns,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ns.copy(t.center).add(Go)),this.expandByPoint(Ns.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Dn=new D,Wo=new D,lr=new D,ei=new D,qo=new D,hr=new D,Xo=new D,gs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Wo.copy(t).add(e).multiplyScalar(.5),lr.copy(e).sub(t).normalize(),ei.copy(this.origin).sub(Wo);let s=t.distanceTo(e)*.5,a=-this.direction.dot(lr),o=ei.dot(this.direction),c=-ei.dot(lr),l=ei.lengthSq(),h=Math.abs(1-a*a),d,u,m,g;if(h>0)if(d=a*c-o,u=a*o-c,g=s*h,d>=0)if(u>=-g)if(u<=g){let x=1/h;d*=x,u*=x,m=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=s,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-c),s),m=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),m=u*(u+2*c)+l):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-c),s),m=-d*d+u*(u+2*c)+l);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),m=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Wo).addScaledVector(lr,u),m}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),i=Dn.dot(Dn)-n*n,s=t.radius*t.radius;if(i>s)return null;let a=Math.sqrt(s-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,s,a,o,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,i=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,i=(t.min.x-u.x)*l),h>=0?(s=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(s=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),n>a||s>i||((s>n||isNaN(n))&&(n=s),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,i,s){qo.subVectors(e,t),hr.subVectors(n,t),Xo.crossVectors(qo,hr);let a=this.direction.dot(Xo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ei.subVectors(this.origin,t);let c=o*this.direction.dot(hr.crossVectors(ei,hr));if(c<0)return null;let l=o*this.direction.dot(qo.cross(ei));if(l<0||c+l>a)return null;let h=-o*ei.dot(Xo);return h<0?null:this.at(h/a,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class r{constructor(t,e,n,i,s,a,o,c,l,h,d,u,m,g,x,p){r.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,s,a,o,c,l,h,d,u,m,g,x,p)}set(t,e,n,i,s,a,o,c,l,h,d,u,m,g,x,p){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=s,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=d,f[14]=u,f[3]=m,f[7]=g,f[11]=x,f[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new r().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Zi.setFromMatrixColumn(t,0).length(),s=1/Zi.setFromMatrixColumn(t,1).length(),a=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,s=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let u=a*h,m=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+g*l,e[5]=u-x*l,e[9]=-o*c,e[2]=x-u*l,e[6]=g+m*l,e[10]=a*c}else if(t.order==="YXZ"){let u=c*h,m=c*d,g=l*h,x=l*d;e[0]=u+x*o,e[4]=g*o-m,e[8]=a*l,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=m*o-g,e[6]=x+u*o,e[10]=a*c}else if(t.order==="ZXY"){let u=c*h,m=c*d,g=l*h,x=l*d;e[0]=u-x*o,e[4]=-a*d,e[8]=g+m*o,e[1]=m+g*o,e[5]=a*h,e[9]=x-u*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let u=a*h,m=a*d,g=o*h,x=o*d;e[0]=c*h,e[4]=g*l-m,e[8]=u*l+x,e[1]=c*d,e[5]=x*l+u,e[9]=m*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let u=a*c,m=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=x-u*d,e[8]=g*d+m,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=m*d+g,e[10]=u-x*d}else if(t.order==="XZY"){let u=a*c,m=a*l,g=o*c,x=o*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+x,e[5]=a*h,e[9]=m*d-g,e[2]=g*d-m,e[6]=o*h,e[10]=x*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ed,t,Ad)}lookAt(t,e,n){let i=this.elements;return Ke.subVectors(t,e),Ke.lengthSq()===0&&(Ke.z=1),Ke.normalize(),ni.crossVectors(n,Ke),ni.lengthSq()===0&&(Math.abs(n.z)===1?Ke.x+=1e-4:Ke.z+=1e-4,Ke.normalize(),ni.crossVectors(n,Ke)),ni.normalize(),ur.crossVectors(Ke,ni),i[0]=ni.x,i[4]=ur.x,i[8]=Ke.x,i[1]=ni.y,i[5]=ur.y,i[9]=Ke.y,i[2]=ni.z,i[6]=ur.z,i[10]=Ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,s=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],m=n[13],g=n[2],x=n[6],p=n[10],f=n[14],y=n[3],v=n[7],E=n[11],R=n[15],T=i[0],C=i[4],B=i[8],w=i[12],b=i[1],F=i[5],Z=i[9],O=i[13],P=i[2],L=i[6],N=i[10],K=i[14],V=i[3],G=i[7],it=i[11],nt=i[15];return s[0]=a*T+o*b+c*P+l*V,s[4]=a*C+o*F+c*L+l*G,s[8]=a*B+o*Z+c*N+l*it,s[12]=a*w+o*O+c*K+l*nt,s[1]=h*T+d*b+u*P+m*V,s[5]=h*C+d*F+u*L+m*G,s[9]=h*B+d*Z+u*N+m*it,s[13]=h*w+d*O+u*K+m*nt,s[2]=g*T+x*b+p*P+f*V,s[6]=g*C+x*F+p*L+f*G,s[10]=g*B+x*Z+p*N+f*it,s[14]=g*w+x*O+p*K+f*nt,s[3]=y*T+v*b+E*P+R*V,s[7]=y*C+v*F+E*L+R*G,s[11]=y*B+v*Z+E*N+R*it,s[15]=y*w+v*O+E*K+R*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],m=t[14],g=t[3],x=t[7],p=t[11],f=t[15];return g*(+s*c*d-i*l*d-s*o*u+n*l*u+i*o*m-n*c*m)+x*(+e*c*m-e*l*u+s*a*u-i*a*m+i*l*h-s*c*h)+p*(+e*l*d-e*o*m-s*a*d+n*a*m+s*o*h-n*l*h)+f*(-i*o*h-e*c*d+e*o*u+i*a*d-n*a*u+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],m=t[11],g=t[12],x=t[13],p=t[14],f=t[15],y=d*p*l-x*u*l+x*c*m-o*p*m-d*c*f+o*u*f,v=g*u*l-h*p*l-g*c*m+a*p*m+h*c*f-a*u*f,E=h*x*l-g*d*l+g*o*m-a*x*m-h*o*f+a*d*f,R=g*d*c-h*x*c-g*o*u+a*x*u+h*o*p-a*d*p,T=e*y+n*v+i*E+s*R;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/T;return t[0]=y*C,t[1]=(x*u*s-d*p*s-x*i*m+n*p*m+d*i*f-n*u*f)*C,t[2]=(o*p*s-x*c*s+x*i*l-n*p*l-o*i*f+n*c*f)*C,t[3]=(d*c*s-o*u*s-d*i*l+n*u*l+o*i*m-n*c*m)*C,t[4]=v*C,t[5]=(h*p*s-g*u*s+g*i*m-e*p*m-h*i*f+e*u*f)*C,t[6]=(g*c*s-a*p*s-g*i*l+e*p*l+a*i*f-e*c*f)*C,t[7]=(a*u*s-h*c*s+h*i*l-e*u*l-a*i*m+e*c*m)*C,t[8]=E*C,t[9]=(g*d*s-h*x*s-g*n*m+e*x*m+h*n*f-e*d*f)*C,t[10]=(a*x*s-g*o*s+g*n*l-e*x*l-a*n*f+e*o*f)*C,t[11]=(h*o*s-a*d*s-h*n*l+e*d*l+a*n*m-e*o*m)*C,t[12]=R*C,t[13]=(h*x*i-g*d*i+g*n*u-e*x*u-h*n*p+e*d*p)*C,t[14]=(g*o*i-a*x*i-g*n*c+e*x*c+a*n*p-e*o*p)*C,t[15]=(a*d*i-h*o*i+h*n*c-e*d*c-a*n*u+e*o*u)*C,this}scale(t){let e=this.elements,n=t.x,i=t.y,s=t.z;return e[0]*=n,e[4]*=i,e[8]*=s,e[1]*=n,e[5]*=i,e[9]*=s,e[2]*=n,e[6]*=i,e[10]*=s,e[3]*=n,e[7]*=i,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),s=1-n,a=t.x,o=t.y,c=t.z,l=s*a,h=s*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,s,a){return this.set(1,n,s,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,s=e._x,a=e._y,o=e._z,c=e._w,l=s+s,h=a+a,d=o+o,u=s*l,m=s*h,g=s*d,x=a*h,p=a*d,f=o*d,y=c*l,v=c*h,E=c*d,R=n.x,T=n.y,C=n.z;return i[0]=(1-(x+f))*R,i[1]=(m+E)*R,i[2]=(g-v)*R,i[3]=0,i[4]=(m-E)*T,i[5]=(1-(u+f))*T,i[6]=(p+y)*T,i[7]=0,i[8]=(g+v)*C,i[9]=(p-y)*C,i[10]=(1-(u+x))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,s=Zi.set(i[0],i[1],i[2]).length(),a=Zi.set(i[4],i[5],i[6]).length(),o=Zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),t.x=i[12],t.y=i[13],t.z=i[14],fn.copy(this);let l=1/s,h=1/a,d=1/o;return fn.elements[0]*=l,fn.elements[1]*=l,fn.elements[2]*=l,fn.elements[4]*=h,fn.elements[5]*=h,fn.elements[6]*=h,fn.elements[8]*=d,fn.elements[9]*=d,fn.elements[10]*=d,e.setFromRotationMatrix(fn),n.x=s,n.y=a,n.z=o,this}makePerspective(t,e,n,i,s,a,o=Vn){let c=this.elements,l=2*s/(e-t),h=2*s/(n-i),d=(e+t)/(e-t),u=(n+i)/(n-i),m,g;if(o===Vn)m=-(a+s)/(a-s),g=-2*a*s/(a-s);else if(o===Or)m=-a/(a-s),g=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,s,a,o=Vn){let c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(a-s),u=(e+t)*l,m=(n+i)*h,g,x;if(o===Vn)g=(a+s)*d,x=-2*d;else if(o===Or)g=s*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zi=new D,fn=new Re,Ed=new D(0,0,0),Ad=new D(1,1,1),ni=new D,ur=new D,Ke=new D,fl=new Re,pl=new yn,Wr=class r{constructor(t=0,e=0,n=0,i=r.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,s=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],d=i[2],u=i[6],m=i[10];switch(e){case"XYZ":this._y=Math.asin(Ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ue(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ue(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ue(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pl.setFromEuler(this),this.setFromQuaternion(pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wr.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Td=0,ml=new D,$i=new yn,Un=new Re,dr=new D,Ds=new D,Cd=new D,Rd=new yn,gl=new D(1,0,0),xl=new D(0,1,0),yl=new D(0,0,1),Pd={type:"added"},Id={type:"removed"},Ve=class r extends wn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let t=new D,e=new Wr,n=new yn,i=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Re},normalMatrix:{value:new oe}}),this.matrix=new Re,this.matrixWorld=new Re,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.multiply($i),this}rotateOnWorldAxis(t,e){return $i.setFromAxisAngle(t,e),this.quaternion.premultiply($i),this}rotateX(t){return this.rotateOnAxis(gl,t)}rotateY(t){return this.rotateOnAxis(xl,t)}rotateZ(t){return this.rotateOnAxis(yl,t)}translateOnAxis(t,e){return ml.copy(t).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gl,t)}translateY(t){return this.translateOnAxis(xl,t)}translateZ(t){return this.translateOnAxis(yl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Un.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?dr.copy(t):dr.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ds.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Un.lookAt(Ds,dr,this.up):Un.lookAt(dr,Ds,this.up),this.quaternion.setFromRotationMatrix(Un),i&&(Un.extractRotation(i.matrixWorld),$i.setFromRotationMatrix(Un),this.quaternion.premultiply($i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Pd)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Id)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Un.multiply(t.parent.matrixWorld)),t.applyMatrix4(Un),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let s=0,a=i.length;s<a;s++)i[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,t,Cd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ds,Rd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++){let s=e[n];(s.matrixWorldAutoUpdate===!0||t===!0)&&s.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let i=this.children;for(let s=0,a=i.length;s<a;s++){let o=i[s];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));i.material=o}else i.material=s(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(s(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),m=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ve.DEFAULT_UP=new D(0,1,0);Ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var pn=new D,Fn=new D,Yo=new D,Bn=new D,ji=new D,Ji=new D,vl=new D,Zo=new D,$o=new D,jo=new D,fr=!1,Ei=class r{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),pn.subVectors(t,e),i.cross(pn);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(t,e,n,i,s){pn.subVectors(i,e),Fn.subVectors(n,e),Yo.subVectors(t,e);let a=pn.dot(pn),o=pn.dot(Fn),c=pn.dot(Yo),l=Fn.dot(Fn),h=Fn.dot(Yo),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;let u=1/d,m=(l*c-o*h)*u,g=(a*h-o*c)*u;return s.set(1-m-g,g,m)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getUV(t,e,n,i,s,a,o,c){return fr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fr=!0),this.getInterpolation(t,e,n,i,s,a,o,c)}static getInterpolation(t,e,n,i,s,a,o,c){return this.getBarycoord(t,e,n,i,Bn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Bn.x),c.addScaledVector(a,Bn.y),c.addScaledVector(o,Bn.z),c)}static isFrontFacing(t,e,n,i){return pn.subVectors(n,e),Fn.subVectors(t,e),pn.cross(Fn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return pn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),pn.cross(Fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return r.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return r.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,i,s){return fr===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),fr=!0),r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}getInterpolation(t,e,n,i,s){return r.getInterpolation(t,this.a,this.b,this.c,e,n,i,s)}containsPoint(t){return r.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return r.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,s=this.c,a,o;ji.subVectors(i,n),Ji.subVectors(s,n),Zo.subVectors(t,n);let c=ji.dot(Zo),l=Ji.dot(Zo);if(c<=0&&l<=0)return e.copy(n);$o.subVectors(t,i);let h=ji.dot($o),d=Ji.dot($o);if(h>=0&&d<=h)return e.copy(i);let u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(ji,a);jo.subVectors(t,s);let m=ji.dot(jo),g=Ji.dot(jo);if(g>=0&&m<=g)return e.copy(s);let x=m*l-c*g;if(x<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Ji,o);let p=h*g-m*d;if(p<=0&&d-h>=0&&m-g>=0)return vl.subVectors(s,i),o=(d-h)/(d-h+(m-g)),e.copy(i).addScaledVector(vl,o);let f=1/(p+x+u);return a=x*f,o=u*f,e.copy(n).addScaledVector(ji,a).addScaledVector(Ji,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ii={h:0,s:0,l:0},pr={h:0,s:0,l:0};function Jo(r,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?r+(t-r)*6*e:e<1/2?t:e<2/3?r+(t-r)*6*(2/3-e):r}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=Ja(t,1),e=Ue(e,0,1),n=Ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,a=2*n-s;this.r=Jo(a,s,t+1/3),this.g=Jo(a,s,t),this.b=Jo(a,s,t-1/3)}return fe.toWorkingColorSpace(this,i),this}setStyle(t,e=Pe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=i[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=mh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}copyLinearToSRGB(t){return this.r=zo(t.r),this.g=zo(t.g),this.b=zo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return fe.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Ue(Oe.r*255,0,255))*65536+Math.round(Ue(Oe.g*255,0,255))*256+Math.round(Ue(Oe.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(Oe.copy(this),e);let n=Oe.r,i=Oe.g,s=Oe.b,a=Math.max(n,i,s),o=Math.min(n,i,s),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-s)/d+(i<s?6:0);break;case i:c=(s-n)/d+2;break;case s:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Pe){fe.fromWorkingColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,i=Oe.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ii),this.setHSL(ii.h+t,ii.s+e,ii.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ii),t.getHSL(pr);let n=Bs(ii.h,pr.h,e),i=Bs(ii.s,pr.s,e),s=Bs(ii.l,pr.l,e);return this.setHSL(n,i,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*i,this.g=s[1]*e+s[4]*n+s[7]*i,this.b=s[2]*e+s[5]*n+s[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new $t;$t.NAMES=mh;var Ld=0,ui=class extends wn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ld++}),this.uuid=Ms(),this.name="",this.type="Material",this.blending=cs,this.side=hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ha,this.blendDst=ua,this.blendEquation=wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Lr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gi,this.stencilZFail=Gi,this.stencilZPass=Gi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(n.blending=this.blending),this.side!==hi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ha&&(n.blendSrc=this.blendSrc),this.blendDst!==ua&&(n.blendDst=this.blendDst),this.blendEquation!==wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Gi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Gi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){let a=[];for(let o in s){let c=s[o];delete c.metadata,a.push(c)}return a}if(e){let s=i(t.textures),a=i(t.images);s.length>0&&(n.textures=s),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},xs=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=eh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ce=new D,mr=new qt,rn=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ol,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)mr.fromBufferAttribute(this,e),mr.applyMatrix3(t),this.setXY(e,mr.x,mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix3(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyMatrix4(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.applyNormalMatrix(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ce.fromBufferAttribute(this,e),Ce.transformDirection(t),this.setXYZ(e,Ce.x,Ce.y,Ce.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=rs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=rs(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=rs(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=rs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=rs(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),i=He(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),i=He(i,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ol&&(t.usage=this.usage),t}};var Xr=class extends rn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends rn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Fe=class extends rn{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Nd=0,en=new Re,Ko=new Ve,Ki=new D,Qe=new Ri,Us=new Ri,De=new D,an=class r extends wn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ms(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?Yr:Xr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new oe().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Ko.lookAt(t),Ko.updateMatrix(),this.applyMatrix4(Ko.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(t){let e=[];for(let n=0,i=t.length;n<i;n++){let s=t[n];e.push(s.x,s.y,s.z||0)}return this.setAttribute("position",new Fe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let s=e[n];Qe.setFromBufferAttribute(s),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,Qe.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,Qe.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(Qe.min),this.boundingBox.expandByPoint(Qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Qe.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let o=e[s];Us.setFromBufferAttribute(o),this.morphTargetsRelative?(De.addVectors(Qe.min,Us.min),Qe.expandByPoint(De),De.addVectors(Qe.max,Us.max),Qe.expandByPoint(De)):(Qe.expandByPoint(Us.min),Qe.expandByPoint(Us.max))}Qe.getCenter(n);let i=0;for(let s=0,a=t.count;s<a;s++)De.fromBufferAttribute(t,s),i=Math.max(i,n.distanceToSquared(De));if(e)for(let s=0,a=e.length;s<a;s++){let o=e[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)De.fromBufferAttribute(o,l),c&&(Ki.fromBufferAttribute(t,l),De.add(Ki)),i=Math.max(i,n.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,i=e.position.array,s=e.normal.array,a=e.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*o),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let b=0;b<o;b++)l[b]=new D,h[b]=new D;let d=new D,u=new D,m=new D,g=new qt,x=new qt,p=new qt,f=new D,y=new D;function v(b,F,Z){d.fromArray(i,b*3),u.fromArray(i,F*3),m.fromArray(i,Z*3),g.fromArray(a,b*2),x.fromArray(a,F*2),p.fromArray(a,Z*2),u.sub(d),m.sub(d),x.sub(g),p.sub(g);let O=1/(x.x*p.y-p.x*x.y);isFinite(O)&&(f.copy(u).multiplyScalar(p.y).addScaledVector(m,-x.y).multiplyScalar(O),y.copy(m).multiplyScalar(x.x).addScaledVector(u,-p.x).multiplyScalar(O),l[b].add(f),l[F].add(f),l[Z].add(f),h[b].add(y),h[F].add(y),h[Z].add(y))}let E=this.groups;E.length===0&&(E=[{start:0,count:n.length}]);for(let b=0,F=E.length;b<F;++b){let Z=E[b],O=Z.start,P=Z.count;for(let L=O,N=O+P;L<N;L+=3)v(n[L+0],n[L+1],n[L+2])}let R=new D,T=new D,C=new D,B=new D;function w(b){C.fromArray(s,b*3),B.copy(C);let F=l[b];R.copy(F),R.sub(C.multiplyScalar(C.dot(F))).normalize(),T.crossVectors(B,F);let O=T.dot(h[b])<0?-1:1;c[b*4]=R.x,c[b*4+1]=R.y,c[b*4+2]=R.z,c[b*4+3]=O}for(let b=0,F=E.length;b<F;++b){let Z=E[b],O=Z.start,P=Z.count;for(let L=O,N=O+P;L<N;L+=3)w(n[L+0]),w(n[L+1]),w(n[L+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,m=n.count;u<m;u++)n.setXYZ(u,0,0,0);let i=new D,s=new D,a=new D,o=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let u=0,m=t.count;u<m;u+=3){let g=t.getX(u+0),x=t.getX(u+1),p=t.getX(u+2);i.fromBufferAttribute(e,g),s.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,m=e.count;u<m;u+=3)i.fromBufferAttribute(e,u+0),s.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,s),d.subVectors(i,s),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h),m=0,g=0;for(let x=0,p=c.length;x<p;x++){o.isInterleavedBufferAttribute?m=c[x]*o.data.stride+o.offset:m=c[x]*h;for(let f=0;f<h;f++)u[g++]=l[m++]}return new rn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new r,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let s=this.morphAttributes;for(let o in s){let c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){let u=l[h],m=t(u,n);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){let m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(i[c]=h,s=!0)}s&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],d=s[l];for(let u=0,m=d.length;u<m;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_l=new Re,_i=new gs,gr=new ms,Ml=new D,Qi=new D,ts=new D,es=new D,Qo=new D,xr=new D,yr=new qt,vr=new qt,_r=new qt,bl=new D,wl=new D,Sl=new D,Mr=new D,br=new D,qe=class extends Ve{constructor(t=new an,e=new xs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(s&&o){xr.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=o[c],d=s[c];h!==0&&(Qo.fromBufferAttribute(d,t),a?xr.addScaledVector(Qo,h):xr.addScaledVector(Qo.sub(e),h))}e.add(xr)}return e}raycast(t,e){let n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),gr.copy(n.boundingSphere),gr.applyMatrix4(s),_i.copy(t.ray).recast(t.near),!(gr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(gr,Ml)===null||_i.origin.distanceToSquared(Ml)>(t.far-t.near)**2))&&(_l.copy(s).invert(),_i.copy(t.ray).applyMatrix4(_l),!(n.boundingBox!==null&&_i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,_i)))}_computeIntersections(t,e,n){let i,s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let p=u[g],f=a[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let E=y,R=v;E<R;E+=3){let T=o.getX(E),C=o.getX(E+1),B=o.getX(E+2);i=wr(this,f,t,n,l,h,d,T,C,B),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let y=o.getX(p),v=o.getX(p+1),E=o.getX(p+2);i=wr(this,a,t,n,l,h,d,y,v,E),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,x=u.length;g<x;g++){let p=u[g],f=a[p.materialIndex],y=Math.max(p.start,m.start),v=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let E=y,R=v;E<R;E+=3){let T=E,C=E+1,B=E+2;i=wr(this,f,t,n,l,h,d,T,C,B),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{let g=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=g,f=x;p<f;p+=3){let y=p,v=p+1,E=p+2;i=wr(this,a,t,n,l,h,d,y,v,E),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}};function Dd(r,t,e,n,i,s,a,o){let c;if(t.side===Ze?c=n.intersectTriangle(a,s,i,!0,o):c=n.intersectTriangle(i,s,a,t.side===hi,o),c===null)return null;br.copy(o),br.applyMatrix4(r.matrixWorld);let l=e.ray.origin.distanceTo(br);return l<e.near||l>e.far?null:{distance:l,point:br.clone(),object:r}}function wr(r,t,e,n,i,s,a,o,c,l){r.getVertexPosition(o,Qi),r.getVertexPosition(c,ts),r.getVertexPosition(l,es);let h=Dd(r,t,e,n,Qi,ts,es,Mr);if(h){i&&(yr.fromBufferAttribute(i,o),vr.fromBufferAttribute(i,c),_r.fromBufferAttribute(i,l),h.uv=Ei.getInterpolation(Mr,Qi,ts,es,yr,vr,_r,new qt)),s&&(yr.fromBufferAttribute(s,o),vr.fromBufferAttribute(s,c),_r.fromBufferAttribute(s,l),h.uv1=Ei.getInterpolation(Mr,Qi,ts,es,yr,vr,_r,new qt),h.uv2=h.uv1),a&&(bl.fromBufferAttribute(a,o),wl.fromBufferAttribute(a,c),Sl.fromBufferAttribute(a,l),h.normal=Ei.getInterpolation(Mr,Qi,ts,es,bl,wl,Sl,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};Ei.getNormal(Qi,ts,es,d.normal),h.face=d}return h}var Sn=class r extends an{constructor(t=1,e=1,n=1,i=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:s,depthSegments:a};let o=this;i=Math.floor(i),s=Math.floor(s),a=Math.floor(a);let c=[],l=[],h=[],d=[],u=0,m=0;g("z","y","x",-1,-1,n,e,t,a,s,0),g("z","y","x",1,-1,n,e,-t,a,s,1),g("x","z","y",1,1,t,n,e,i,a,2),g("x","z","y",1,-1,t,n,-e,i,a,3),g("x","y","z",1,-1,t,e,n,i,s,4),g("x","y","z",-1,-1,t,e,-n,i,s,5),this.setIndex(c),this.setAttribute("position",new Fe(l,3)),this.setAttribute("normal",new Fe(h,3)),this.setAttribute("uv",new Fe(d,2));function g(x,p,f,y,v,E,R,T,C,B,w){let b=E/C,F=R/B,Z=E/2,O=R/2,P=T/2,L=C+1,N=B+1,K=0,V=0,G=new D;for(let it=0;it<N;it++){let nt=it*F-O;for(let tt=0;tt<L;tt++){let $=tt*b-Z;G[x]=$*y,G[p]=nt*v,G[f]=P,l.push(G.x,G.y,G.z),G[x]=0,G[p]=0,G[f]=T>0?1:-1,h.push(G.x,G.y,G.z),d.push(tt/C),d.push(1-it/B),K+=1}}for(let it=0;it<B;it++)for(let nt=0;nt<C;nt++){let tt=u+nt+L*it,$=u+nt+L*(it+1),rt=u+(nt+1)+L*(it+1),xt=u+(nt+1)+L*it;c.push(tt,$,xt),c.push($,rt,xt),V+=6}o.addGroup(m,V,w),m+=V,u+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function ys(r){let t={};for(let e in r){t[e]={};for(let n in r[e]){let i=r[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ge(r){let t={};for(let e=0;e<r.length;e++){let n=ys(r[e]);for(let i in n)t[i]=n[i]}return t}function Ud(r){let t=[];for(let e=0;e<r.length;e++)t.push(r[e].clone());return t}function gh(r){return r.getRenderTarget()===null?r.outputColorSpace:fe.workingColorSpace}var Fd={clone:ys,merge:Ge},Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Od=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gn=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=Od,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ys(t.uniforms),this.uniformsGroups=Ud(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Zr=class extends Ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Re,this.projectionMatrix=new Re,this.projectionMatrixInverse=new Re,this.coordinateSystem=Vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ze=class extends Zr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Hs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ls*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(ls*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,i,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ls*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,s=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(s+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,is=1,_a=class extends Ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new ze(ns,is,t,e);i.layers=this.layers,this.add(i);let s=new ze(ns,is,t,e);s.layers=this.layers,this.add(s);let a=new ze(ns,is,t,e);a.layers=this.layers,this.add(a);let o=new ze(ns,is,t,e);o.layers=this.layers,this.add(o);let c=new ze(ns,is,t,e);c.layers=this.layers,this.add(c);let l=new ze(ns,is,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,s,a,o,c]=e;for(let l of e)this.remove(l);if(t===Vn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,o,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,s),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,u,m),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},$r=class extends on{constructor(t,e,n,i,s,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,n,i,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ma=class extends Hn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];e.encoding!==void 0&&(Os("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ci?Pe:sn),this.texture=new $r(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Sn(5,5,5),s=new Gn({name:"CubemapFromEquirect",uniforms:ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:ai});s.uniforms.tEquirect.value=e;let a=new qe(i,s),o=e.minFilter;return e.minFilter===Vs&&(e.minFilter=nn),new _a(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(s)}},ta=new D,zd=new D,Vd=new oe,mn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ta.subVectors(n,e).cross(zd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ta),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Vd.getNormalMatrix(t),i=this.coplanarPoint(ta).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new ms,Sr=new D,Gs=class{constructor(t=new mn,e=new mn,n=new mn,i=new mn,s=new mn,a=new mn){this.planes=[t,e,n,i,s,a]}set(t,e,n,i,s,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(s),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Vn){let n=this.planes,i=t.elements,s=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],d=i[6],u=i[7],m=i[8],g=i[9],x=i[10],p=i[11],f=i[12],y=i[13],v=i[14],E=i[15];if(n[0].setComponents(c-s,u-l,p-m,E-f).normalize(),n[1].setComponents(c+s,u+l,p+m,E+f).normalize(),n[2].setComponents(c+a,u+h,p+g,E+y).normalize(),n[3].setComponents(c-a,u-h,p-g,E-y).normalize(),n[4].setComponents(c-o,u-d,p-x,E-v).normalize(),e===Vn)n[5].setComponents(c+o,u+d,p+x,E+v).normalize();else if(e===Or)n[5].setComponents(o,d,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(t){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476,Mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Sr.x=i.normal.x>0?t.max.x:t.min.x,Sr.y=i.normal.y>0?t.max.y:t.min.y,Sr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Sr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function xh(){let r=null,t=!1,e=null,n=null;function i(s,a){e(s,a),n=r.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=r.requestAnimationFrame(i),t=!0)},stop:function(){r.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){r=s}}}function kd(r,t){let e=t.isWebGL2,n=new WeakMap;function i(l,h){let d=l.array,u=l.usage,m=d.byteLength,g=r.createBuffer();r.bindBuffer(h,g),r.bufferData(h,d,u),l.onUploadCallback();let x;if(d instanceof Float32Array)x=r.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=r.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=r.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=r.SHORT;else if(d instanceof Uint32Array)x=r.UNSIGNED_INT;else if(d instanceof Int32Array)x=r.INT;else if(d instanceof Int8Array)x=r.BYTE;else if(d instanceof Uint8Array)x=r.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:g,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:m}}function s(l,h,d){let u=h.array,m=h._updateRange,g=h.updateRanges;if(r.bindBuffer(d,l),m.count===-1&&g.length===0&&r.bufferSubData(d,0,u),g.length!==0){for(let x=0,p=g.length;x<p;x++){let f=g[x];e?r.bufferSubData(d,f.start*u.BYTES_PER_ELEMENT,u,f.start,f.count):r.bufferSubData(d,f.start*u.BYTES_PER_ELEMENT,u.subarray(f.start,f.start+f.count))}h.clearUpdateRanges()}m.count!==-1&&(e?r.bufferSubData(d,m.offset*u.BYTES_PER_ELEMENT,u,m.offset,m.count):r.bufferSubData(d,m.offset*u.BYTES_PER_ELEMENT,u.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(r.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let u=n.get(l);(!u||u.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,i(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,l,h),d.version=l.version}}return{get:a,remove:o,update:c}}var Ws=class r extends an{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let s=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,d=t/o,u=e/c,m=[],g=[],x=[],p=[];for(let f=0;f<h;f++){let y=f*u-a;for(let v=0;v<l;v++){let E=v*d-s;g.push(E,-y,0),x.push(0,0,1),p.push(v/o),p.push(1-f/c)}}for(let f=0;f<c;f++)for(let y=0;y<o;y++){let v=y+l*f,E=y+l*(f+1),R=y+1+l*(f+1),T=y+1+l*f;m.push(v,E,T),m.push(E,R,T)}this.setIndex(m),this.setAttribute("position",new Fe(g,3)),this.setAttribute("normal",new Fe(x,3)),this.setAttribute("uv",new Fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new r(t.width,t.height,t.widthSegments,t.heightSegments)}},Hd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gd=`#ifdef USE_ALPHAHASH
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
#endif`,Wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xd=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,$d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Jd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ef=`#ifdef USE_IRIDESCENCE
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
#endif`,nf=`#ifdef USE_BUMPMAP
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
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,rf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,of=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,hf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,uf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,df=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,ff=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,pf=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,mf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vf="gl_FragColor = linearToOutputTexel( gl_FragColor );",_f=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Mf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,bf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,wf=`#ifdef USE_ENVMAP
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
#endif`,Sf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ef=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Af=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pf=`#ifdef USE_GRADIENTMAP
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
}`,If=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Lf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Uf=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,Ff=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Bf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Hf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Gf=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Wf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,qf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Xf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Yf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,$f=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,jf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qf=`#if defined( USE_POINTS_UV )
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
#endif`,tp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ep=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,np=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,sp=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,rp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,op=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,up=`#ifdef USE_NORMALMAP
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
#endif`,dp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,mp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,gp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xp=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,yp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_p=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Ap=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Tp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Cp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Pp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Up=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Bp=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Hp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gp=`uniform sampler2D t2D;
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
}`,Wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`#include <common>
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
}`,$p=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,jp=`#define DISTANCE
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
}`,Jp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tm=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,em=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,nm=`#include <common>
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
}`,im=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sm=`#define LAMBERT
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
}`,rm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,om=`#define MATCAP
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
}`,am=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,cm=`#define NORMAL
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
}`,lm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,hm=`#define PHONG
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
}`,um=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,dm=`#define STANDARD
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
}`,fm=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,pm=`#define TOON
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
}`,mm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,gm=`uniform float size;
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
}`,xm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ym=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,vm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,_m=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Mm=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ee={alphahash_fragment:Hd,alphahash_pars_fragment:Gd,alphamap_fragment:Wd,alphamap_pars_fragment:qd,alphatest_fragment:Xd,alphatest_pars_fragment:Yd,aomap_fragment:Zd,aomap_pars_fragment:$d,batching_pars_vertex:jd,batching_vertex:Jd,begin_vertex:Kd,beginnormal_vertex:Qd,bsdfs:tf,iridescence_fragment:ef,bumpmap_pars_fragment:nf,clipping_planes_fragment:sf,clipping_planes_pars_fragment:rf,clipping_planes_pars_vertex:of,clipping_planes_vertex:af,color_fragment:cf,color_pars_fragment:lf,color_pars_vertex:hf,color_vertex:uf,common:df,cube_uv_reflection_fragment:ff,defaultnormal_vertex:pf,displacementmap_pars_vertex:mf,displacementmap_vertex:gf,emissivemap_fragment:xf,emissivemap_pars_fragment:yf,colorspace_fragment:vf,colorspace_pars_fragment:_f,envmap_fragment:Mf,envmap_common_pars_fragment:bf,envmap_pars_fragment:wf,envmap_pars_vertex:Sf,envmap_physical_pars_fragment:Ff,envmap_vertex:Ef,fog_vertex:Af,fog_pars_vertex:Tf,fog_fragment:Cf,fog_pars_fragment:Rf,gradientmap_pars_fragment:Pf,lightmap_fragment:If,lightmap_pars_fragment:Lf,lights_lambert_fragment:Nf,lights_lambert_pars_fragment:Df,lights_pars_begin:Uf,lights_toon_fragment:Bf,lights_toon_pars_fragment:Of,lights_phong_fragment:zf,lights_phong_pars_fragment:Vf,lights_physical_fragment:kf,lights_physical_pars_fragment:Hf,lights_fragment_begin:Gf,lights_fragment_maps:Wf,lights_fragment_end:qf,logdepthbuf_fragment:Xf,logdepthbuf_pars_fragment:Yf,logdepthbuf_pars_vertex:Zf,logdepthbuf_vertex:$f,map_fragment:jf,map_pars_fragment:Jf,map_particle_fragment:Kf,map_particle_pars_fragment:Qf,metalnessmap_fragment:tp,metalnessmap_pars_fragment:ep,morphcolor_vertex:np,morphnormal_vertex:ip,morphtarget_pars_vertex:sp,morphtarget_vertex:rp,normal_fragment_begin:op,normal_fragment_maps:ap,normal_pars_fragment:cp,normal_pars_vertex:lp,normal_vertex:hp,normalmap_pars_fragment:up,clearcoat_normal_fragment_begin:dp,clearcoat_normal_fragment_maps:fp,clearcoat_pars_fragment:pp,iridescence_pars_fragment:mp,opaque_fragment:gp,packing:xp,premultiplied_alpha_fragment:yp,project_vertex:vp,dithering_fragment:_p,dithering_pars_fragment:Mp,roughnessmap_fragment:bp,roughnessmap_pars_fragment:wp,shadowmap_pars_fragment:Sp,shadowmap_pars_vertex:Ep,shadowmap_vertex:Ap,shadowmask_pars_fragment:Tp,skinbase_vertex:Cp,skinning_pars_vertex:Rp,skinning_vertex:Pp,skinnormal_vertex:Ip,specularmap_fragment:Lp,specularmap_pars_fragment:Np,tonemapping_fragment:Dp,tonemapping_pars_fragment:Up,transmission_fragment:Fp,transmission_pars_fragment:Bp,uv_pars_fragment:Op,uv_pars_vertex:zp,uv_vertex:Vp,worldpos_vertex:kp,background_vert:Hp,background_frag:Gp,backgroundCube_vert:Wp,backgroundCube_frag:qp,cube_vert:Xp,cube_frag:Yp,depth_vert:Zp,depth_frag:$p,distanceRGBA_vert:jp,distanceRGBA_frag:Jp,equirect_vert:Kp,equirect_frag:Qp,linedashed_vert:tm,linedashed_frag:em,meshbasic_vert:nm,meshbasic_frag:im,meshlambert_vert:sm,meshlambert_frag:rm,meshmatcap_vert:om,meshmatcap_frag:am,meshnormal_vert:cm,meshnormal_frag:lm,meshphong_vert:hm,meshphong_frag:um,meshphysical_vert:dm,meshphysical_frag:fm,meshtoon_vert:pm,meshtoon_frag:mm,points_vert:gm,points_frag:xm,shadow_vert:ym,shadow_frag:vm,sprite_vert:_m,sprite_frag:Mm},vt={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new oe}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new oe},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0},uvTransform:{value:new oe}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new oe},alphaMap:{value:null},alphaMapTransform:{value:new oe},alphaTest:{value:0}}},bn={basic:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new $t(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:Ge([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:Ge([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:Ge([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new $t(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:Ge([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:Ge([vt.points,vt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:Ge([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:Ge([vt.common,vt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:Ge([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:Ge([vt.sprite,vt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:Ge([vt.common,vt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:Ge([vt.lights,vt.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};bn.physical={uniforms:Ge([bn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new oe},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new oe},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new oe},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new oe},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new oe},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new oe},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new oe}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Er={r:0,b:0,g:0};function bm(r,t,e,n,i,s,a){let o=new $t(0),c=s===!0?0:1,l,h,d=null,u=0,m=null;function g(p,f){let y=!1,v=f.isScene===!0?f.background:null;v&&v.isTexture&&(v=(f.backgroundBlurriness>0?e:t).get(v)),v===null?x(o,c):v&&v.isColor&&(x(v,1),y=!0);let E=r.xr.getEnvironmentBlendMode();E==="additive"?n.buffers.color.setClear(0,0,0,1,a):E==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(r.autoClear||y)&&r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil),v&&(v.isCubeTexture||v.mapping===lo)?(h===void 0&&(h=new qe(new Sn(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:ys(bn.backgroundCube.uniforms),vertexShader:bn.backgroundCube.vertexShader,fragmentShader:bn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,T,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=f.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,h.material.toneMapped=fe.getTransfer(v.colorSpace)!==xe,(d!==v||u!==v.version||m!==r.toneMapping)&&(h.material.needsUpdate=!0,d=v,u=v.version,m=r.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new qe(new Ws(2,2),new Gn({name:"BackgroundMaterial",uniforms:ys(bn.background.uniforms),vertexShader:bn.background.vertexShader,fragmentShader:bn.background.fragmentShader,side:hi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=f.backgroundIntensity,l.material.toneMapped=fe.getTransfer(v.colorSpace)!==xe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||u!==v.version||m!==r.toneMapping)&&(l.material.needsUpdate=!0,d=v,u=v.version,m=r.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function x(p,f){p.getRGB(Er,gh(r)),n.buffers.color.setClear(Er.r,Er.g,Er.b,f,a)}return{getClearColor:function(){return o},setClearColor:function(p,f=1){o.set(p),c=f,x(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,x(o,c)},render:g}}function wm(r,t,e,n){let i=r.getParameter(r.MAX_VERTEX_ATTRIBS),s=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||s!==null,o={},c=p(null),l=c,h=!1;function d(P,L,N,K,V){let G=!1;if(a){let it=x(K,N,L);l!==it&&(l=it,m(l.object)),G=f(P,K,N,V),G&&y(P,K,N,V)}else{let it=L.wireframe===!0;(l.geometry!==K.id||l.program!==N.id||l.wireframe!==it)&&(l.geometry=K.id,l.program=N.id,l.wireframe=it,G=!0)}V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(G||h)&&(h=!1,B(P,L,N,K),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function u(){return n.isWebGL2?r.createVertexArray():s.createVertexArrayOES()}function m(P){return n.isWebGL2?r.bindVertexArray(P):s.bindVertexArrayOES(P)}function g(P){return n.isWebGL2?r.deleteVertexArray(P):s.deleteVertexArrayOES(P)}function x(P,L,N){let K=N.wireframe===!0,V=o[P.id];V===void 0&&(V={},o[P.id]=V);let G=V[L.id];G===void 0&&(G={},V[L.id]=G);let it=G[K];return it===void 0&&(it=p(u()),G[K]=it),it}function p(P){let L=[],N=[],K=[];for(let V=0;V<i;V++)L[V]=0,N[V]=0,K[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:N,attributeDivisors:K,object:P,attributes:{},index:null}}function f(P,L,N,K){let V=l.attributes,G=L.attributes,it=0,nt=N.getAttributes();for(let tt in nt)if(nt[tt].location>=0){let rt=V[tt],xt=G[tt];if(xt===void 0&&(tt==="instanceMatrix"&&P.instanceMatrix&&(xt=P.instanceMatrix),tt==="instanceColor"&&P.instanceColor&&(xt=P.instanceColor)),rt===void 0||rt.attribute!==xt||xt&&rt.data!==xt.data)return!0;it++}return l.attributesNum!==it||l.index!==K}function y(P,L,N,K){let V={},G=L.attributes,it=0,nt=N.getAttributes();for(let tt in nt)if(nt[tt].location>=0){let rt=G[tt];rt===void 0&&(tt==="instanceMatrix"&&P.instanceMatrix&&(rt=P.instanceMatrix),tt==="instanceColor"&&P.instanceColor&&(rt=P.instanceColor));let xt={};xt.attribute=rt,rt&&rt.data&&(xt.data=rt.data),V[tt]=xt,it++}l.attributes=V,l.attributesNum=it,l.index=K}function v(){let P=l.newAttributes;for(let L=0,N=P.length;L<N;L++)P[L]=0}function E(P){R(P,0)}function R(P,L){let N=l.newAttributes,K=l.enabledAttributes,V=l.attributeDivisors;N[P]=1,K[P]===0&&(r.enableVertexAttribArray(P),K[P]=1),V[P]!==L&&((n.isWebGL2?r:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,L),V[P]=L)}function T(){let P=l.newAttributes,L=l.enabledAttributes;for(let N=0,K=L.length;N<K;N++)L[N]!==P[N]&&(r.disableVertexAttribArray(N),L[N]=0)}function C(P,L,N,K,V,G,it){it===!0?r.vertexAttribIPointer(P,L,N,V,G):r.vertexAttribPointer(P,L,N,K,V,G)}function B(P,L,N,K){if(n.isWebGL2===!1&&(P.isInstancedMesh||K.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;v();let V=K.attributes,G=N.getAttributes(),it=L.defaultAttributeValues;for(let nt in G){let tt=G[nt];if(tt.location>=0){let $=V[nt];if($===void 0&&(nt==="instanceMatrix"&&P.instanceMatrix&&($=P.instanceMatrix),nt==="instanceColor"&&P.instanceColor&&($=P.instanceColor)),$!==void 0){let rt=$.normalized,xt=$.itemSize,At=e.get($);if(At===void 0)continue;let _t=At.buffer,It=At.type,Vt=At.bytesPerElement,Lt=n.isWebGL2===!0&&(It===r.INT||It===r.UNSIGNED_INT||$.gpuType===ih);if($.isInterleavedBufferAttribute){let Yt=$.data,W=Yt.stride,we=$.offset;if(Yt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<tt.locationSize;Ft++)R(tt.location+Ft,Yt.meshPerAttribute);P.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=Yt.meshPerAttribute*Yt.count)}else for(let Ft=0;Ft<tt.locationSize;Ft++)E(tt.location+Ft);r.bindBuffer(r.ARRAY_BUFFER,_t);for(let Ft=0;Ft<tt.locationSize;Ft++)C(tt.location+Ft,xt/tt.locationSize,It,rt,W*Vt,(we+xt/tt.locationSize*Ft)*Vt,Lt)}else{if($.isInstancedBufferAttribute){for(let Yt=0;Yt<tt.locationSize;Yt++)R(tt.location+Yt,$.meshPerAttribute);P.isInstancedMesh!==!0&&K._maxInstanceCount===void 0&&(K._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Yt=0;Yt<tt.locationSize;Yt++)E(tt.location+Yt);r.bindBuffer(r.ARRAY_BUFFER,_t);for(let Yt=0;Yt<tt.locationSize;Yt++)C(tt.location+Yt,xt/tt.locationSize,It,rt,xt*Vt,xt/tt.locationSize*Yt*Vt,Lt)}}else if(it!==void 0){let rt=it[nt];if(rt!==void 0)switch(rt.length){case 2:r.vertexAttrib2fv(tt.location,rt);break;case 3:r.vertexAttrib3fv(tt.location,rt);break;case 4:r.vertexAttrib4fv(tt.location,rt);break;default:r.vertexAttrib1fv(tt.location,rt)}}}}T()}function w(){Z();for(let P in o){let L=o[P];for(let N in L){let K=L[N];for(let V in K)g(K[V].object),delete K[V];delete L[N]}delete o[P]}}function b(P){if(o[P.id]===void 0)return;let L=o[P.id];for(let N in L){let K=L[N];for(let V in K)g(K[V].object),delete K[V];delete L[N]}delete o[P.id]}function F(P){for(let L in o){let N=o[L];if(N[P.id]===void 0)continue;let K=N[P.id];for(let V in K)g(K[V].object),delete K[V];delete N[P.id]}}function Z(){O(),h=!0,l!==c&&(l=c,m(l.object))}function O(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:Z,resetDefaultState:O,dispose:w,releaseStatesOfGeometry:b,releaseStatesOfProgram:F,initAttributes:v,enableAttribute:E,disableUnusedAttributes:T}}function Sm(r,t,e,n){let i=n.isWebGL2,s;function a(h){s=h}function o(h,d){r.drawArrays(s,h,d),e.update(d,s,1)}function c(h,d,u){if(u===0)return;let m,g;if(i)m=r,g="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[g](s,h,d,u),e.update(d,s,u)}function l(h,d,u){if(u===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<u;g++)this.render(h[g],d[g]);else{m.multiDrawArraysWEBGL(s,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=d[x];e.update(g,s,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function Em(r,t,e){let n;function i(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let C=t.get("EXT_texture_filter_anisotropic");n=r.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(C){if(C==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext<"u"&&r.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=s(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),u=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),x=r.getParameter(r.MAX_VERTEX_ATTRIBS),p=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),f=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),v=u>0,E=a||t.has("OES_texture_float"),R=v&&E,T=a?r.getParameter(r.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:s,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:m,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:p,maxVaryings:f,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:E,floatVertexTextures:R,maxSamples:T}}function Am(r){let t=this,e=null,n=0,i=!1,s=!1,a=new mn,o=new oe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let m=d.length!==0||u||n!==0||i;return i=u,n=d.length,m},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,m){let g=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,f=r.get(d);if(!i||g===null||g.length===0||s&&!p)s?h(null):l();else{let y=s?0:n,v=y*4,E=f.clippingState||null;c.value=E,E=h(g,u,v,m);for(let R=0;R!==v;++R)E[R]=e[R];f.clippingState=E,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,m,g){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=c.value,g!==!0||p===null){let f=m+x*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<f)&&(p=new Float32Array(f));for(let v=0,E=m;v!==x;++v,E+=4)a.copy(d[v]).applyMatrix4(y,o),a.normal.toArray(p,E),p[E+3]=a.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Tm(r){let t=new WeakMap;function e(a,o){return o===da?a.mapping=ds:o===fa&&(a.mapping=fs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===da||o===fa)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ma(c.height/2);return l.fromEquirectangularTexture(r,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var jr=class extends Zr{constructor(t=-1,e=1,n=1,i=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},os=4,El=[.125,.215,.35,.446,.526,.582],Si=20,ea=new jr,Al=new $t,na=null,ia=0,sa=0,bi=(1+Math.sqrt(5))/2,ss=1/bi,Tl=[new D(1,1,1),new D(-1,1,1),new D(1,1,-1),new D(-1,1,-1),new D(0,bi,ss),new D(0,bi,-ss),new D(ss,0,bi),new D(-ss,0,bi),new D(bi,ss,0),new D(-bi,ss,0)],Jr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(t,n,i,s),e>0&&this._blur(s,0,0,e),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(na,ia,sa),t.scissorTest=!1,Ar(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),na=this._renderer.getRenderTarget(),ia=this._renderer.getActiveCubeFace(),sa=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:ks,format:xn,colorSpace:kn,depthBuffer:!1},i=Cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Cm(s)),this._blurMaterial=Rm(s,t,e)}return i}_compileMaterial(t){let e=new qe(this._lodPlanes[0],t);this._renderer.compile(e,ea)}_sceneToCubeUV(t,e,n,i){let o=new ze(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Al),h.toneMapping=ci,h.autoClear=!1;let m=new xs({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),g=new qe(new Sn,m),x=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,x=!0):(m.color.copy(Al),x=!0);for(let f=0;f<6;f++){let y=f%3;y===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):y===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let v=this._cubeSize;Ar(i,y*v,f>2?v:0,v,v),h.setRenderTarget(i),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===ds||t.mapping===fs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rl());let s=i?this._cubemapMaterial:this._equirectMaterial,a=new qe(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=t;let c=this._cubeSize;Ar(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ea)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let s=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=Tl[(i-1)%Tl.length];this._blur(t,i-1,i,s,a)}e.autoClear=n}_blur(t,e,n,i,s){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",s),this._halfBlur(a,t,n,n,i,"longitudinal",s)}_halfBlur(t,e,n,i,s,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new qe(this._lodPlanes[i],l),u=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Si-1),x=s/g,p=isFinite(s)?1+Math.floor(h*x):Si;p>Si&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Si}`);let f=[],y=0;for(let C=0;C<Si;++C){let B=C/x,w=Math.exp(-B*B/2);f.push(w),C===0?y+=w:C<p&&(y+=2*w)}for(let C=0;C<f.length;C++)f[C]=f[C]/y;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=f,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:v}=this;u.dTheta.value=g,u.mipInt.value=v-n;let E=this._sizeLods[i],R=3*E*(i>v-os?i-v+os:0),T=4*(this._cubeSize-E);Ar(e,R,T,3*E,2*E),c.setRenderTarget(e),c.render(d,ea)}};function Cm(r){let t=[],e=[],n=[],i=r,s=r-os+1+El.length;for(let a=0;a<s;a++){let o=Math.pow(2,i);e.push(o);let c=1/o;a>r-os?c=El[a-r+os-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,g=6,x=3,p=2,f=1,y=new Float32Array(x*g*m),v=new Float32Array(p*g*m),E=new Float32Array(f*g*m);for(let T=0;T<m;T++){let C=T%3*2/3-1,B=T>2?0:-1,w=[C,B,0,C+2/3,B,0,C+2/3,B+1,0,C,B,0,C+2/3,B+1,0,C,B+1,0];y.set(w,x*g*T),v.set(u,p*g*T);let b=[T,T,T,T,T,T];E.set(b,f*g*T)}let R=new an;R.setAttribute("position",new rn(y,x)),R.setAttribute("uv",new rn(v,p)),R.setAttribute("faceIndex",new rn(E,f)),t.push(R),i>os&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cl(r,t,e){let n=new Hn(r,t,e);return n.texture.mapping=lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ar(r,t,e,n,i){r.viewport.set(t,e,n,i),r.scissor.set(t,e,n,i)}function Rm(r,t,e){let n=new Float32Array(Si),i=new D(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Si,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Rl(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Pl(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ka(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ai,depthTest:!1,depthWrite:!1})}function Ka(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Pm(r){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===da||c===fa,h=c===ds||c===fs;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new Jr(r)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(l&&d&&d.height>0||h&&d&&i(d)){e===null&&(e=new Jr(r));let u=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",s),u.texture}else return null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function s(o){let c=o.target;c.removeEventListener("dispose",s);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Im(r){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let i=e(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Lm(r,t,e,n){let i={},s=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let g in u.attributes)t.remove(u.attributes[g]);for(let g in u.morphAttributes){let x=u.morphAttributes[g];for(let p=0,f=x.length;p<f;p++)t.remove(x[p])}u.removeEventListener("dispose",a),delete i[u.id];let m=s.get(u);m&&(t.remove(m),s.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return i[u.id]===!0||(u.addEventListener("dispose",a),i[u.id]=!0,e.memory.geometries++),u}function c(d){let u=d.attributes;for(let g in u)t.update(u[g],r.ARRAY_BUFFER);let m=d.morphAttributes;for(let g in m){let x=m[g];for(let p=0,f=x.length;p<f;p++)t.update(x[p],r.ARRAY_BUFFER)}}function l(d){let u=[],m=d.index,g=d.attributes.position,x=0;if(m!==null){let y=m.array;x=m.version;for(let v=0,E=y.length;v<E;v+=3){let R=y[v+0],T=y[v+1],C=y[v+2];u.push(R,T,T,C,C,R)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,E=y.length/3-1;v<E;v+=3){let R=v+0,T=v+1,C=v+2;u.push(R,T,T,C,C,R)}}else return;let p=new(ph(u)?Yr:Xr)(u,1);p.version=x;let f=s.get(d);f&&t.remove(f),s.set(d,p)}function h(d){let u=s.get(d);if(u){let m=d.index;m!==null&&u.version<m.version&&l(d)}else l(d);return s.get(d)}return{get:o,update:c,getWireframeAttribute:h}}function Nm(r,t,e,n){let i=n.isWebGL2,s;function a(m){s=m}let o,c;function l(m){o=m.type,c=m.bytesPerElement}function h(m,g){r.drawElements(s,g,o,m*c),e.update(g,s,1)}function d(m,g,x){if(x===0)return;let p,f;if(i)p=r,f="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),f="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[f](s,g,o,m*c,x),e.update(g,s,x)}function u(m,g,x){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let f=0;f<x;f++)this.render(m[f]/c,g[f]);else{p.multiDrawElementsWEBGL(s,g,0,o,m,0,x);let f=0;for(let y=0;y<x;y++)f+=g[y];e.update(f,s,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function Dm(r){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,a,o){switch(e.calls++,a){case r.TRIANGLES:e.triangles+=o*(s/3);break;case r.LINES:e.lines+=o*(s/2);break;case r.LINE_STRIP:e.lines+=o*(s-1);break;case r.LINE_LOOP:e.lines+=o*s;break;case r.POINTS:e.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Um(r,t){return r[0]-t[0]}function Fm(r,t){return Math.abs(t[1])-Math.abs(r[1])}function Bm(r,t,e){let n={},i=new Float32Array(8),s=new WeakMap,a=new be,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,d){let u=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=m!==void 0?m.length:0,x=s.get(h);if(x===void 0||x.count!==g){let P=function(){Z.dispose(),s.delete(h),h.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let y=h.morphAttributes.position!==void 0,v=h.morphAttributes.normal!==void 0,E=h.morphAttributes.color!==void 0,R=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],C=h.morphAttributes.color||[],B=0;y===!0&&(B=1),v===!0&&(B=2),E===!0&&(B=3);let w=h.attributes.position.count*B,b=1;w>t.maxTextureSize&&(b=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let F=new Float32Array(w*b*4*g),Z=new Gr(F,w,b,g);Z.type=ri,Z.needsUpdate=!0;let O=B*4;for(let L=0;L<g;L++){let N=R[L],K=T[L],V=C[L],G=w*b*4*L;for(let it=0;it<N.count;it++){let nt=it*O;y===!0&&(a.fromBufferAttribute(N,it),F[G+nt+0]=a.x,F[G+nt+1]=a.y,F[G+nt+2]=a.z,F[G+nt+3]=0),v===!0&&(a.fromBufferAttribute(K,it),F[G+nt+4]=a.x,F[G+nt+5]=a.y,F[G+nt+6]=a.z,F[G+nt+7]=0),E===!0&&(a.fromBufferAttribute(V,it),F[G+nt+8]=a.x,F[G+nt+9]=a.y,F[G+nt+10]=a.z,F[G+nt+11]=V.itemSize===4?a.w:1)}}x={count:g,texture:Z,size:new qt(w,b)},s.set(h,x),h.addEventListener("dispose",P)}let p=0;for(let y=0;y<u.length;y++)p+=u[y];let f=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(r,"morphTargetBaseInfluence",f),d.getUniforms().setValue(r,"morphTargetInfluences",u),d.getUniforms().setValue(r,"morphTargetsTexture",x.texture,e),d.getUniforms().setValue(r,"morphTargetsTextureSize",x.size)}else{let m=u===void 0?0:u.length,g=n[h.id];if(g===void 0||g.length!==m){g=[];for(let v=0;v<m;v++)g[v]=[v,0];n[h.id]=g}for(let v=0;v<m;v++){let E=g[v];E[0]=v,E[1]=u[v]}g.sort(Fm);for(let v=0;v<8;v++)v<m&&g[v][1]?(o[v][0]=g[v][0],o[v][1]=g[v][1]):(o[v][0]=Number.MAX_SAFE_INTEGER,o[v][1]=0);o.sort(Um);let x=h.morphAttributes.position,p=h.morphAttributes.normal,f=0;for(let v=0;v<8;v++){let E=o[v],R=E[0],T=E[1];R!==Number.MAX_SAFE_INTEGER&&T?(x&&h.getAttribute("morphTarget"+v)!==x[R]&&h.setAttribute("morphTarget"+v,x[R]),p&&h.getAttribute("morphNormal"+v)!==p[R]&&h.setAttribute("morphNormal"+v,p[R]),i[v]=T,f+=T):(x&&h.hasAttribute("morphTarget"+v)===!0&&h.deleteAttribute("morphTarget"+v),p&&h.hasAttribute("morphNormal"+v)===!0&&h.deleteAttribute("morphNormal"+v),i[v]=0)}let y=h.morphTargetsRelative?1:1-f;d.getUniforms().setValue(r,"morphTargetBaseInfluence",y),d.getUniforms().setValue(r,"morphTargetInfluences",i)}}return{update:c}}function Om(r,t,e,n){let i=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,r.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let u=c.skeleton;i.get(u)!==l&&(u.update(),i.set(u,l))}return d}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:s,dispose:a}}var Kr=class extends on{constructor(t,e,n,i,s,a,o,c,l,h){if(h=h!==void 0?h:Ti,h!==Ti&&h!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ti&&(n=si),n===void 0&&h===ps&&(n=Ai),super(null,i,s,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:We,this.minFilter=c!==void 0?c:We,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yh=new on,vh=new Kr(1,1);vh.compareFunction=dh;var _h=new Gr,Mh=new va,bh=new $r,Il=[],Ll=[],Nl=new Float32Array(16),Dl=new Float32Array(9),Ul=new Float32Array(4);function bs(r,t,e){let n=r[0];if(n<=0||n>0)return r;let i=t*e,s=Il[i];if(s===void 0&&(s=new Float32Array(i),Il[i]=s),t!==0){n.toArray(s,0);for(let a=1,o=0;a!==t;++a)o+=e,r[a].toArray(s,o)}return s}function Ie(r,t){if(r.length!==t.length)return!1;for(let e=0,n=r.length;e<n;e++)if(r[e]!==t[e])return!1;return!0}function Le(r,t){for(let e=0,n=t.length;e<n;e++)r[e]=t[e]}function uo(r,t){let e=Ll[t];e===void 0&&(e=new Int32Array(t),Ll[t]=e);for(let n=0;n!==t;++n)e[n]=r.allocateTextureUnit();return e}function zm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1f(this.addr,t),e[0]=t)}function Vm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2fv(this.addr,t),Le(e,t)}}function km(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(r.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ie(e,t))return;r.uniform3fv(this.addr,t),Le(e,t)}}function Hm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4fv(this.addr,t),Le(e,t)}}function Gm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;Ul.set(n),r.uniformMatrix2fv(this.addr,!1,Ul),Le(e,n)}}function Wm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;Dl.set(n),r.uniformMatrix3fv(this.addr,!1,Dl),Le(e,n)}}function qm(r,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ie(e,t))return;r.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Ie(e,n))return;Nl.set(n),r.uniformMatrix4fv(this.addr,!1,Nl),Le(e,n)}}function Xm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1i(this.addr,t),e[0]=t)}function Ym(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2iv(this.addr,t),Le(e,t)}}function Zm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;r.uniform3iv(this.addr,t),Le(e,t)}}function $m(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4iv(this.addr,t),Le(e,t)}}function jm(r,t){let e=this.cache;e[0]!==t&&(r.uniform1ui(this.addr,t),e[0]=t)}function Jm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(r.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ie(e,t))return;r.uniform2uiv(this.addr,t),Le(e,t)}}function Km(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(r.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ie(e,t))return;r.uniform3uiv(this.addr,t),Le(e,t)}}function Qm(r,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(r.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ie(e,t))return;r.uniform4uiv(this.addr,t),Le(e,t)}}function tg(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s=this.type===r.SAMPLER_2D_SHADOW?vh:yh;e.setTexture2D(t||s,i)}function eg(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Mh,i)}function ng(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||bh,i)}function ig(r,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_h,i)}function sg(r){switch(r){case 5126:return zm;case 35664:return Vm;case 35665:return km;case 35666:return Hm;case 35674:return Gm;case 35675:return Wm;case 35676:return qm;case 5124:case 35670:return Xm;case 35667:case 35671:return Ym;case 35668:case 35672:return Zm;case 35669:case 35673:return $m;case 5125:return jm;case 36294:return Jm;case 36295:return Km;case 36296:return Qm;case 35678:case 36198:case 36298:case 36306:case 35682:return tg;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return ng;case 36289:case 36303:case 36311:case 36292:return ig}}function rg(r,t){r.uniform1fv(this.addr,t)}function og(r,t){let e=bs(t,this.size,2);r.uniform2fv(this.addr,e)}function ag(r,t){let e=bs(t,this.size,3);r.uniform3fv(this.addr,e)}function cg(r,t){let e=bs(t,this.size,4);r.uniform4fv(this.addr,e)}function lg(r,t){let e=bs(t,this.size,4);r.uniformMatrix2fv(this.addr,!1,e)}function hg(r,t){let e=bs(t,this.size,9);r.uniformMatrix3fv(this.addr,!1,e)}function ug(r,t){let e=bs(t,this.size,16);r.uniformMatrix4fv(this.addr,!1,e)}function dg(r,t){r.uniform1iv(this.addr,t)}function fg(r,t){r.uniform2iv(this.addr,t)}function pg(r,t){r.uniform3iv(this.addr,t)}function mg(r,t){r.uniform4iv(this.addr,t)}function gg(r,t){r.uniform1uiv(this.addr,t)}function xg(r,t){r.uniform2uiv(this.addr,t)}function yg(r,t){r.uniform3uiv(this.addr,t)}function vg(r,t){r.uniform4uiv(this.addr,t)}function _g(r,t,e){let n=this.cache,i=t.length,s=uo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||yh,s[a])}function Mg(r,t,e){let n=this.cache,i=t.length,s=uo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Mh,s[a])}function bg(r,t,e){let n=this.cache,i=t.length,s=uo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||bh,s[a])}function wg(r,t,e){let n=this.cache,i=t.length,s=uo(e,i);Ie(n,s)||(r.uniform1iv(this.addr,s),Le(n,s));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||_h,s[a])}function Sg(r){switch(r){case 5126:return rg;case 35664:return og;case 35665:return ag;case 35666:return cg;case 35674:return lg;case 35675:return hg;case 35676:return ug;case 5124:case 35670:return dg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return xg;case 36295:return yg;case 36296:return vg;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return bg;case 36289:case 36303:case 36311:case 36292:return wg}}var ba=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=sg(e.type)}},wa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sg(e.type)}},Sa=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let s=0,a=i.length;s!==a;++s){let o=i[s];o.setValue(t,e[o.id],n)}}},ra=/(\w+)(\])?(\[|\.)?/g;function Fl(r,t){r.seq.push(t),r.map[t.id]=t}function Eg(r,t,e){let n=r.name,i=n.length;for(ra.lastIndex=0;;){let s=ra.exec(n),a=ra.lastIndex,o=s[1],c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Fl(e,l===void 0?new ba(o,r,t):new wa(o,r,t));break}else{let d=e.map[o];d===void 0&&(d=new Sa(o),Fl(e,d)),e=d}}}var us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let s=t.getActiveUniform(e,i),a=t.getUniformLocation(e,s.name);Eg(s,a,this)}}setValue(t,e,n,i){let s=this.map[e];s!==void 0&&s.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let s=0,a=e.length;s!==a;++s){let o=e[s],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,s=t.length;i!==s;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Bl(r,t,e){let n=r.createShader(t);return r.shaderSource(n,e),r.compileShader(n),n}var Ag=37297,Tg=0;function Cg(r,t){let e=r.split(`
`),n=[],i=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=i;a<s;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function Rg(r){let t=fe.getPrimaries(fe.workingColorSpace),e=fe.getPrimaries(r),n;switch(t===e?n="":t===Br&&e===Fr?n="LinearDisplayP3ToLinearSRGB":t===Fr&&e===Br&&(n="LinearSRGBToLinearDisplayP3"),r){case kn:case ho:return[n,"LinearTransferOETF"];case Pe:case ja:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",r),[n,"LinearTransferOETF"]}}function Ol(r,t,e){let n=r.getShaderParameter(t,r.COMPILE_STATUS),i=r.getShaderInfoLog(t).trim();if(n&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let a=parseInt(s[1]);return e.toUpperCase()+`

`+i+`

`+Cg(r.getShaderSource(t),a)}else return i}function Pg(r,t){let e=Rg(t);return`vec4 ${r}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Ig(r,t){let e;switch(t){case Fu:e="Linear";break;case Bu:e="Reinhard";break;case Ou:e="OptimizedCineon";break;case Za:e="ACESFilmic";break;case Vu:e="AgX";break;case zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+r+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Lg(r){return[r.extensionDerivatives||r.envMapCubeUVHeight||r.bumpMap||r.normalMapTangentSpace||r.clearcoatNormalMap||r.flatShading||r.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(r.extensionFragDepth||r.logarithmicDepthBuffer)&&r.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",r.extensionDrawBuffers&&r.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(r.extensionShaderTextureLOD||r.envMap||r.transmission)&&r.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(as).join(`
`)}function Ng(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(as).join(`
`)}function Dg(r){let t=[];for(let e in r){let n=r[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ug(r,t){let e={},n=r.getProgramParameter(t,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let s=r.getActiveAttrib(t,i),a=s.name,o=1;s.type===r.FLOAT_MAT2&&(o=2),s.type===r.FLOAT_MAT3&&(o=3),s.type===r.FLOAT_MAT4&&(o=4),e[a]={type:s.type,location:r.getAttribLocation(t,a),locationSize:o}}return e}function as(r){return r!==""}function zl(r,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vl(r,t){return r.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Fg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ea(r){return r.replace(Fg,Og)}var Bg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Og(r,t){let e=ee[t];if(e===void 0){let n=Bg.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ea(e)}var zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kl(r){return r.replace(zg,Vg)}function Vg(r,t,e,n){let i="";for(let s=parseInt(t);s<parseInt(e);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function Hl(r){let t="precision "+r.precision+` float;
precision `+r.precision+" int;";return r.precision==="highp"?t+=`
#define HIGH_PRECISION`:r.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function kg(r){let t="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===th?t="SHADOWMAP_TYPE_PCF":r.shadowMapType===Ya?t="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===On&&(t="SHADOWMAP_TYPE_VSM"),t}function Hg(r){let t="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case ds:case fs:t="ENVMAP_TYPE_CUBE";break;case lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gg(r){let t="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case fs:t="ENVMAP_MODE_REFRACTION";break}return t}function Wg(r){let t="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case eh:t="ENVMAP_BLENDING_MULTIPLY";break;case Du:t="ENVMAP_BLENDING_MIX";break;case Uu:t="ENVMAP_BLENDING_ADD";break}return t}function qg(r){let t=r.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Xg(r,t,e,n){let i=r.getContext(),s=e.defines,a=e.vertexShader,o=e.fragmentShader,c=kg(e),l=Hg(e),h=Gg(e),d=Wg(e),u=qg(e),m=e.isWebGL2?"":Lg(e),g=Ng(e),x=Dg(s),p=i.createProgram(),f,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(as).join(`
`),f.length>0&&(f+=`
`),y=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(as).join(`
`),y.length>0&&(y+=`
`)):(f=[Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),y=[m,Hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ci?"#define TONE_MAPPING":"",e.toneMapping!==ci?ee.tonemapping_pars_fragment:"",e.toneMapping!==ci?Ig("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,Pg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(as).join(`
`)),a=Ea(a),a=zl(a,e),a=Vl(a,e),o=Ea(o),o=zl(o,e),o=Vl(o,e),a=kl(a),o=kl(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,f=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let E=v+f+a,R=v+y+o,T=Bl(i,i.VERTEX_SHADER,E),C=Bl(i,i.FRAGMENT_SHADER,R);i.attachShader(p,T),i.attachShader(p,C),e.index0AttributeName!==void 0?i.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function B(Z){if(r.debug.checkShaderErrors){let O=i.getProgramInfoLog(p).trim(),P=i.getShaderInfoLog(T).trim(),L=i.getShaderInfoLog(C).trim(),N=!0,K=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,p,T,C);else{let V=Ol(i,T,"vertex"),G=Ol(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Program Info Log: `+O+`
`+V+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(P===""||L==="")&&(K=!1);K&&(Z.diagnostics={runnable:N,programLog:O,vertexShader:{log:P,prefix:f},fragmentShader:{log:L,prefix:y}})}i.deleteShader(T),i.deleteShader(C),w=new us(i,p),b=Ug(i,p)}let w;this.getUniforms=function(){return w===void 0&&B(this),w};let b;this.getAttributes=function(){return b===void 0&&B(this),b};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=i.getProgramParameter(p,Ag)),F},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Tg++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=C,this}var Yg=0,Aa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),s=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ta(t),e.set(t,n)),n}},Ta=class{constructor(t){this.id=Yg++,this.code=t,this.usedTimes=0}};function Zg(r,t,e,n,i,s,a){let o=new qr,c=new Aa,l=[],h=i.isWebGL2,d=i.logarithmicDepthBuffer,u=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return w===0?"uv":`uv${w}`}function p(w,b,F,Z,O){let P=Z.fog,L=O.geometry,N=w.isMeshStandardMaterial?Z.environment:null,K=(w.isMeshStandardMaterial?e:t).get(w.envMap||N),V=K&&K.mapping===lo?K.image.height:null,G=g[w.type];w.precision!==null&&(m=i.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let it=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,nt=it!==void 0?it.length:0,tt=0;L.morphAttributes.position!==void 0&&(tt=1),L.morphAttributes.normal!==void 0&&(tt=2),L.morphAttributes.color!==void 0&&(tt=3);let $,rt,xt,At;if(G){let ve=bn[G];$=ve.vertexShader,rt=ve.fragmentShader}else $=w.vertexShader,rt=w.fragmentShader,c.update(w),xt=c.getVertexShaderID(w),At=c.getFragmentShaderID(w);let _t=r.getRenderTarget(),It=O.isInstancedMesh===!0,Vt=O.isBatchedMesh===!0,Lt=!!w.map,Yt=!!w.matcap,W=!!K,we=!!w.aoMap,Ft=!!w.lightMap,Rt=!!w.bumpMap,Mt=!!w.normalMap,he=!!w.displacementMap,Ht=!!w.emissiveMap,A=!!w.metalnessMap,M=!!w.roughnessMap,Y=w.anisotropy>0,ut=w.clearcoat>0,ct=w.iridescence>0,lt=w.sheen>0,bt=w.transmission>0,yt=Y&&!!w.anisotropyMap,Et=ut&&!!w.clearcoatMap,Pt=ut&&!!w.clearcoatNormalMap,Gt=ut&&!!w.clearcoatRoughnessMap,ot=ct&&!!w.iridescenceMap,ie=ct&&!!w.iridescenceThicknessMap,I=lt&&!!w.sheenColorMap,et=lt&&!!w.sheenRoughnessMap,ht=!!w.specularMap,st=!!w.specularColorMap,Tt=!!w.specularIntensityMap,Qt=bt&&!!w.transmissionMap,te=bt&&!!w.thicknessMap,Jt=!!w.gradientMap,gt=!!w.alphaMap,U=w.alphaTest>0,pt=!!w.alphaHash,at=!!w.extensions,Bt=!!L.attributes.uv1,Nt=!!L.attributes.uv2,ae=!!L.attributes.uv3,se=ci;return w.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(se=r.toneMapping),{isWebGL2:h,shaderID:G,shaderType:w.type,shaderName:w.name,vertexShader:$,fragmentShader:rt,defines:w.defines,customVertexShaderID:xt,customFragmentShaderID:At,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:Vt,instancing:It,instancingColor:It&&O.instanceColor!==null,supportsVertexTextures:u,outputColorSpace:_t===null?r.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:kn,map:Lt,matcap:Yt,envMap:W,envMapMode:W&&K.mapping,envMapCubeUVHeight:V,aoMap:we,lightMap:Ft,bumpMap:Rt,normalMap:Mt,displacementMap:u&&he,emissiveMap:Ht,normalMapObjectSpace:Mt&&w.normalMapType===Ku,normalMapTangentSpace:Mt&&w.normalMapType===uh,metalnessMap:A,roughnessMap:M,anisotropy:Y,anisotropyMap:yt,clearcoat:ut,clearcoatMap:Et,clearcoatNormalMap:Pt,clearcoatRoughnessMap:Gt,iridescence:ct,iridescenceMap:ot,iridescenceThicknessMap:ie,sheen:lt,sheenColorMap:I,sheenRoughnessMap:et,specularMap:ht,specularColorMap:st,specularIntensityMap:Tt,transmission:bt,transmissionMap:Qt,thicknessMap:te,gradientMap:Jt,opaque:w.transparent===!1&&w.blending===cs,alphaMap:gt,alphaTest:U,alphaHash:pt,combine:w.combine,mapUv:Lt&&x(w.map.channel),aoMapUv:we&&x(w.aoMap.channel),lightMapUv:Ft&&x(w.lightMap.channel),bumpMapUv:Rt&&x(w.bumpMap.channel),normalMapUv:Mt&&x(w.normalMap.channel),displacementMapUv:he&&x(w.displacementMap.channel),emissiveMapUv:Ht&&x(w.emissiveMap.channel),metalnessMapUv:A&&x(w.metalnessMap.channel),roughnessMapUv:M&&x(w.roughnessMap.channel),anisotropyMapUv:yt&&x(w.anisotropyMap.channel),clearcoatMapUv:Et&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Gt&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ot&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:I&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:et&&x(w.sheenRoughnessMap.channel),specularMapUv:ht&&x(w.specularMap.channel),specularColorMapUv:st&&x(w.specularColorMap.channel),specularIntensityMapUv:Tt&&x(w.specularIntensityMap.channel),transmissionMapUv:Qt&&x(w.transmissionMap.channel),thicknessMapUv:te&&x(w.thicknessMap.channel),alphaMapUv:gt&&x(w.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Mt||Y),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,vertexUv1s:Bt,vertexUv2s:Nt,vertexUv3s:ae,pointsUvs:O.isPoints===!0&&!!L.attributes.uv&&(Lt||gt),fog:!!P,useFog:w.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:O.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:tt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:r.shadowMap.enabled&&F.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,useLegacyLights:r._useLegacyLights,decodeVideoTexture:Lt&&w.map.isVideoTexture===!0&&fe.getTransfer(w.map.colorSpace)===xe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===zn,flipSided:w.side===Ze,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:at&&w.extensions.derivatives===!0,extensionFragDepth:at&&w.extensions.fragDepth===!0,extensionDrawBuffers:at&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:at&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:at&&w.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()}}function f(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let F in w.defines)b.push(F),b.push(w.defines[F]);return w.isRawShaderMaterial===!1&&(y(b,w),v(b,w),b.push(r.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){o.disableAll(),b.isWebGL2&&o.enable(0),b.supportsVertexTextures&&o.enable(1),b.instancing&&o.enable(2),b.instancingColor&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.skinning&&o.enable(4),b.morphTargets&&o.enable(5),b.morphNormals&&o.enable(6),b.morphColors&&o.enable(7),b.premultipliedAlpha&&o.enable(8),b.shadowMapEnabled&&o.enable(9),b.useLegacyLights&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),w.push(o.mask)}function E(w){let b=g[w.type],F;if(b){let Z=bn[b];F=Fd.clone(Z.uniforms)}else F=w.uniforms;return F}function R(w,b){let F;for(let Z=0,O=l.length;Z<O;Z++){let P=l[Z];if(P.cacheKey===b){F=P,++F.usedTimes;break}}return F===void 0&&(F=new Xg(r,b,w,s),l.push(F)),F}function T(w){if(--w.usedTimes===0){let b=l.indexOf(w);l[b]=l[l.length-1],l.pop(),w.destroy()}}function C(w){c.remove(w)}function B(){c.dispose()}return{getParameters:p,getProgramCacheKey:f,getUniforms:E,acquireProgram:R,releaseProgram:T,releaseShaderCache:C,programs:l,dispose:B}}function $g(){let r=new WeakMap;function t(s){let a=r.get(s);return a===void 0&&(a={},r.set(s,a)),a}function e(s){r.delete(s)}function n(s,a,o){r.get(s)[a]=o}function i(){r=new WeakMap}return{get:t,remove:e,update:n,dispose:i}}function jg(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.material.id!==t.material.id?r.material.id-t.material.id:r.z!==t.z?r.z-t.z:r.id-t.id}function Gl(r,t){return r.groupOrder!==t.groupOrder?r.groupOrder-t.groupOrder:r.renderOrder!==t.renderOrder?r.renderOrder-t.renderOrder:r.z!==t.z?t.z-r.z:r.id-t.id}function Wl(){let r=[],t=0,e=[],n=[],i=[];function s(){t=0,e.length=0,n.length=0,i.length=0}function a(d,u,m,g,x,p){let f=r[t];return f===void 0?(f={id:d.id,object:d,geometry:u,material:m,groupOrder:g,renderOrder:d.renderOrder,z:x,group:p},r[t]=f):(f.id=d.id,f.object=d,f.geometry=u,f.material=m,f.groupOrder=g,f.renderOrder=d.renderOrder,f.z=x,f.group=p),t++,f}function o(d,u,m,g,x,p){let f=a(d,u,m,g,x,p);m.transmission>0?n.push(f):m.transparent===!0?i.push(f):e.push(f)}function c(d,u,m,g,x,p){let f=a(d,u,m,g,x,p);m.transmission>0?n.unshift(f):m.transparent===!0?i.unshift(f):e.unshift(f)}function l(d,u){e.length>1&&e.sort(d||jg),n.length>1&&n.sort(u||Gl),i.length>1&&i.sort(u||Gl)}function h(){for(let d=t,u=r.length;d<u;d++){let m=r[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:i,init:s,push:o,unshift:c,finish:h,sort:l}}function Jg(){let r=new WeakMap;function t(n,i){let s=r.get(n),a;return s===void 0?(a=new Wl,r.set(n,[a])):i>=s.length?(a=new Wl,s.push(a)):a=s[i],a}function e(){r=new WeakMap}return{get:t,dispose:e}}function Kg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new $t};break;case"SpotLight":e={position:new D,direction:new D,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new D,halfWidth:new D,halfHeight:new D};break}return r[t.id]=e,e}}}function Qg(){let r={};return{get:function(t){if(r[t.id]!==void 0)return r[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[t.id]=e,e}}}var t0=0;function e0(r,t){return(t.castShadow?2:0)-(r.castShadow?2:0)+(t.map?1:0)-(r.map?1:0)}function n0(r,t){let e=new Kg,n=Qg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new D);let s=new D,a=new Re,o=new Re;function c(h,d){let u=0,m=0,g=0;for(let Z=0;Z<9;Z++)i.probe[Z].set(0,0,0);let x=0,p=0,f=0,y=0,v=0,E=0,R=0,T=0,C=0,B=0,w=0;h.sort(e0);let b=d===!0?Math.PI:1;for(let Z=0,O=h.length;Z<O;Z++){let P=h[Z],L=P.color,N=P.intensity,K=P.distance,V=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=L.r*N*b,m+=L.g*N*b,g+=L.b*N*b;else if(P.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(P.sh.coefficients[G],N);w++}else if(P.isDirectionalLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity*b),P.castShadow){let it=P.shadow,nt=n.get(P);nt.shadowBias=it.bias,nt.shadowNormalBias=it.normalBias,nt.shadowRadius=it.radius,nt.shadowMapSize=it.mapSize,i.directionalShadow[x]=nt,i.directionalShadowMap[x]=V,i.directionalShadowMatrix[x]=P.shadow.matrix,E++}i.directional[x]=G,x++}else if(P.isSpotLight){let G=e.get(P);G.position.setFromMatrixPosition(P.matrixWorld),G.color.copy(L).multiplyScalar(N*b),G.distance=K,G.coneCos=Math.cos(P.angle),G.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),G.decay=P.decay,i.spot[f]=G;let it=P.shadow;if(P.map&&(i.spotLightMap[C]=P.map,C++,it.updateMatrices(P),P.castShadow&&B++),i.spotLightMatrix[f]=it.matrix,P.castShadow){let nt=n.get(P);nt.shadowBias=it.bias,nt.shadowNormalBias=it.normalBias,nt.shadowRadius=it.radius,nt.shadowMapSize=it.mapSize,i.spotShadow[f]=nt,i.spotShadowMap[f]=V,T++}f++}else if(P.isRectAreaLight){let G=e.get(P);G.color.copy(L).multiplyScalar(N),G.halfWidth.set(P.width*.5,0,0),G.halfHeight.set(0,P.height*.5,0),i.rectArea[y]=G,y++}else if(P.isPointLight){let G=e.get(P);if(G.color.copy(P.color).multiplyScalar(P.intensity*b),G.distance=P.distance,G.decay=P.decay,P.castShadow){let it=P.shadow,nt=n.get(P);nt.shadowBias=it.bias,nt.shadowNormalBias=it.normalBias,nt.shadowRadius=it.radius,nt.shadowMapSize=it.mapSize,nt.shadowCameraNear=it.camera.near,nt.shadowCameraFar=it.camera.far,i.pointShadow[p]=nt,i.pointShadowMap[p]=V,i.pointShadowMatrix[p]=P.shadow.matrix,R++}i.point[p]=G,p++}else if(P.isHemisphereLight){let G=e.get(P);G.skyColor.copy(P.color).multiplyScalar(N*b),G.groundColor.copy(P.groundColor).multiplyScalar(N*b),i.hemi[v]=G,v++}}y>0&&(t.isWebGL2?r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2):r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_FLOAT_1,i.rectAreaLTC2=vt.LTC_FLOAT_2):r.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=vt.LTC_HALF_1,i.rectAreaLTC2=vt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=u,i.ambient[1]=m,i.ambient[2]=g;let F=i.hash;(F.directionalLength!==x||F.pointLength!==p||F.spotLength!==f||F.rectAreaLength!==y||F.hemiLength!==v||F.numDirectionalShadows!==E||F.numPointShadows!==R||F.numSpotShadows!==T||F.numSpotMaps!==C||F.numLightProbes!==w)&&(i.directional.length=x,i.spot.length=f,i.rectArea.length=y,i.point.length=p,i.hemi.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.pointShadow.length=R,i.pointShadowMap.length=R,i.spotShadow.length=T,i.spotShadowMap.length=T,i.directionalShadowMatrix.length=E,i.pointShadowMatrix.length=R,i.spotLightMatrix.length=T+C-B,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=B,i.numLightProbes=w,F.directionalLength=x,F.pointLength=p,F.spotLength=f,F.rectAreaLength=y,F.hemiLength=v,F.numDirectionalShadows=E,F.numPointShadows=R,F.numSpotShadows=T,F.numSpotMaps=C,F.numLightProbes=w,i.version=t0++)}function l(h,d){let u=0,m=0,g=0,x=0,p=0,f=d.matrixWorldInverse;for(let y=0,v=h.length;y<v;y++){let E=h[y];if(E.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),u++}else if(E.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),R.direction.setFromMatrixPosition(E.matrixWorld),s.setFromMatrixPosition(E.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(f),g++}else if(E.isRectAreaLight){let R=i.rectArea[x];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),o.identity(),a.copy(E.matrixWorld),a.premultiply(f),o.extractRotation(a),R.halfWidth.set(E.width*.5,0,0),R.halfHeight.set(0,E.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),x++}else if(E.isPointLight){let R=i.point[m];R.position.setFromMatrixPosition(E.matrixWorld),R.position.applyMatrix4(f),m++}else if(E.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(E.matrixWorld),R.direction.transformDirection(f),p++}}}return{setup:c,setupView:l,state:i}}function ql(r,t){let e=new n0(r,t),n=[],i=[];function s(){n.length=0,i.length=0}function a(d){n.push(d)}function o(d){i.push(d)}function c(d){e.setup(n,d)}function l(d){e.setupView(n,d)}return{init:s,state:{lightsArray:n,shadowsArray:i,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function i0(r,t){let e=new WeakMap;function n(s,a=0){let o=e.get(s),c;return o===void 0?(c=new ql(r,t),e.set(s,[c])):a>=o.length?(c=new ql(r,t),o.push(c)):c=o[a],c}function i(){e=new WeakMap}return{get:n,dispose:i}}var Ca=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ra=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},s0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function o0(r,t,e){let n=new Gs,i=new qt,s=new qt,a=new be,o=new Ca({depthPacking:Ju}),c=new Ra,l={},h=e.maxTextureSize,d={[hi]:Ze,[Ze]:hi,[zn]:zn},u=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:s0,fragmentShader:r0}),m=u.clone();m.defines.HORIZONTAL_PASS=1;let g=new an;g.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new qe(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=th;let f=this.type;this.render=function(T,C,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let w=r.getRenderTarget(),b=r.getActiveCubeFace(),F=r.getActiveMipmapLevel(),Z=r.state;Z.setBlending(ai),Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let O=f!==On&&this.type===On,P=f===On&&this.type!==On;for(let L=0,N=T.length;L<N;L++){let K=T[L],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;i.copy(V.mapSize);let G=V.getFrameExtents();if(i.multiply(G),s.copy(V.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(s.x=Math.floor(h/G.x),i.x=s.x*G.x,V.mapSize.x=s.x),i.y>h&&(s.y=Math.floor(h/G.y),i.y=s.y*G.y,V.mapSize.y=s.y)),V.map===null||O===!0||P===!0){let nt=this.type!==On?{minFilter:We,magFilter:We}:{};V.map!==null&&V.map.dispose(),V.map=new Hn(i.x,i.y,nt),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}r.setRenderTarget(V.map),r.clear();let it=V.getViewportCount();for(let nt=0;nt<it;nt++){let tt=V.getViewport(nt);a.set(s.x*tt.x,s.y*tt.y,s.x*tt.z,s.y*tt.w),Z.viewport(a),V.updateMatrices(K,nt),n=V.getFrustum(),E(C,B,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===On&&y(V,B),V.needsUpdate=!1}f=this.type,p.needsUpdate=!1,r.setRenderTarget(w,b,F)};function y(T,C){let B=t.update(x);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Hn(i.x,i.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,r.setRenderTarget(T.mapPass),r.clear(),r.renderBufferDirect(C,null,B,u,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,r.setRenderTarget(T.map),r.clear(),r.renderBufferDirect(C,null,B,m,x,null)}function v(T,C,B,w){let b=null,F=B.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(F!==void 0)b=F;else if(b=B.isPointLight===!0?c:o,r.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){let Z=b.uuid,O=C.uuid,P=l[Z];P===void 0&&(P={},l[Z]=P);let L=P[O];L===void 0&&(L=b.clone(),P[O]=L,C.addEventListener("dispose",R)),b=L}if(b.visible=C.visible,b.wireframe=C.wireframe,w===On?b.side=C.shadowSide!==null?C.shadowSide:C.side:b.side=C.shadowSide!==null?C.shadowSide:d[C.side],b.alphaMap=C.alphaMap,b.alphaTest=C.alphaTest,b.map=C.map,b.clipShadows=C.clipShadows,b.clippingPlanes=C.clippingPlanes,b.clipIntersection=C.clipIntersection,b.displacementMap=C.displacementMap,b.displacementScale=C.displacementScale,b.displacementBias=C.displacementBias,b.wireframeLinewidth=C.wireframeLinewidth,b.linewidth=C.linewidth,B.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let Z=r.properties.get(b);Z.light=B}return b}function E(T,C,B,w,b){if(T.visible===!1)return;if(T.layers.test(C.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===On)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,T.matrixWorld);let O=t.update(T),P=T.material;if(Array.isArray(P)){let L=O.groups;for(let N=0,K=L.length;N<K;N++){let V=L[N],G=P[V.materialIndex];if(G&&G.visible){let it=v(T,G,w,b);T.onBeforeShadow(r,T,C,B,O,it,V),r.renderBufferDirect(B,null,O,it,T,V),T.onAfterShadow(r,T,C,B,O,it,V)}}}else if(P.visible){let L=v(T,P,w,b);T.onBeforeShadow(r,T,C,B,O,L,null),r.renderBufferDirect(B,null,O,L,T,null),T.onAfterShadow(r,T,C,B,O,L,null)}}let Z=T.children;for(let O=0,P=Z.length;O<P;O++)E(Z[O],C,B,w,b)}function R(T){T.target.removeEventListener("dispose",R);for(let B in l){let w=l[B],b=T.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function a0(r,t,e){let n=e.isWebGL2;function i(){let U=!1,pt=new be,at=null,Bt=new be(0,0,0,0);return{setMask:function(Nt){at!==Nt&&!U&&(r.colorMask(Nt,Nt,Nt,Nt),at=Nt)},setLocked:function(Nt){U=Nt},setClear:function(Nt,ae,se,me,ve){ve===!0&&(Nt*=me,ae*=me,se*=me),pt.set(Nt,ae,se,me),Bt.equals(pt)===!1&&(r.clearColor(Nt,ae,se,me),Bt.copy(pt))},reset:function(){U=!1,at=null,Bt.set(-1,0,0,0)}}}function s(){let U=!1,pt=null,at=null,Bt=null;return{setTest:function(Nt){Nt?Vt(r.DEPTH_TEST):Lt(r.DEPTH_TEST)},setMask:function(Nt){pt!==Nt&&!U&&(r.depthMask(Nt),pt=Nt)},setFunc:function(Nt){if(at!==Nt){switch(Nt){case Tu:r.depthFunc(r.NEVER);break;case Cu:r.depthFunc(r.ALWAYS);break;case Ru:r.depthFunc(r.LESS);break;case Lr:r.depthFunc(r.LEQUAL);break;case Pu:r.depthFunc(r.EQUAL);break;case Iu:r.depthFunc(r.GEQUAL);break;case Lu:r.depthFunc(r.GREATER);break;case Nu:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}at=Nt}},setLocked:function(Nt){U=Nt},setClear:function(Nt){Bt!==Nt&&(r.clearDepth(Nt),Bt=Nt)},reset:function(){U=!1,pt=null,at=null,Bt=null}}}function a(){let U=!1,pt=null,at=null,Bt=null,Nt=null,ae=null,se=null,me=null,ve=null;return{setTest:function(le){U||(le?Vt(r.STENCIL_TEST):Lt(r.STENCIL_TEST))},setMask:function(le){pt!==le&&!U&&(r.stencilMask(le),pt=le)},setFunc:function(le,Ae,Te){(at!==le||Bt!==Ae||Nt!==Te)&&(r.stencilFunc(le,Ae,Te),at=le,Bt=Ae,Nt=Te)},setOp:function(le,Ae,Te){(ae!==le||se!==Ae||me!==Te)&&(r.stencilOp(le,Ae,Te),ae=le,se=Ae,me=Te)},setLocked:function(le){U=le},setClear:function(le){ve!==le&&(r.clearStencil(le),ve=le)},reset:function(){U=!1,pt=null,at=null,Bt=null,Nt=null,ae=null,se=null,me=null,ve=null}}}let o=new i,c=new s,l=new a,h=new WeakMap,d=new WeakMap,u={},m={},g=new WeakMap,x=[],p=null,f=!1,y=null,v=null,E=null,R=null,T=null,C=null,B=null,w=new $t(0,0,0),b=0,F=!1,Z=null,O=null,P=null,L=null,N=null,K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,G=0,it=r.getParameter(r.VERSION);it.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(it)[1]),V=G>=1):it.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),V=G>=2);let nt=null,tt={},$=r.getParameter(r.SCISSOR_BOX),rt=r.getParameter(r.VIEWPORT),xt=new be().fromArray($),At=new be().fromArray(rt);function _t(U,pt,at,Bt){let Nt=new Uint8Array(4),ae=r.createTexture();r.bindTexture(U,ae),r.texParameteri(U,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(U,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let se=0;se<at;se++)n&&(U===r.TEXTURE_3D||U===r.TEXTURE_2D_ARRAY)?r.texImage3D(pt,0,r.RGBA,1,1,Bt,0,r.RGBA,r.UNSIGNED_BYTE,Nt):r.texImage2D(pt+se,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Nt);return ae}let It={};It[r.TEXTURE_2D]=_t(r.TEXTURE_2D,r.TEXTURE_2D,1),It[r.TEXTURE_CUBE_MAP]=_t(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(It[r.TEXTURE_2D_ARRAY]=_t(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),It[r.TEXTURE_3D]=_t(r.TEXTURE_3D,r.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Vt(r.DEPTH_TEST),c.setFunc(Lr),Ht(!1),A(Sc),Vt(r.CULL_FACE),Mt(ai);function Vt(U){u[U]!==!0&&(r.enable(U),u[U]=!0)}function Lt(U){u[U]!==!1&&(r.disable(U),u[U]=!1)}function Yt(U,pt){return m[U]!==pt?(r.bindFramebuffer(U,pt),m[U]=pt,n&&(U===r.DRAW_FRAMEBUFFER&&(m[r.FRAMEBUFFER]=pt),U===r.FRAMEBUFFER&&(m[r.DRAW_FRAMEBUFFER]=pt)),!0):!1}function W(U,pt){let at=x,Bt=!1;if(U)if(at=g.get(pt),at===void 0&&(at=[],g.set(pt,at)),U.isWebGLMultipleRenderTargets){let Nt=U.texture;if(at.length!==Nt.length||at[0]!==r.COLOR_ATTACHMENT0){for(let ae=0,se=Nt.length;ae<se;ae++)at[ae]=r.COLOR_ATTACHMENT0+ae;at.length=Nt.length,Bt=!0}}else at[0]!==r.COLOR_ATTACHMENT0&&(at[0]=r.COLOR_ATTACHMENT0,Bt=!0);else at[0]!==r.BACK&&(at[0]=r.BACK,Bt=!0);Bt&&(e.isWebGL2?r.drawBuffers(at):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(at))}function we(U){return p!==U?(r.useProgram(U),p=U,!0):!1}let Ft={[wi]:r.FUNC_ADD,[du]:r.FUNC_SUBTRACT,[fu]:r.FUNC_REVERSE_SUBTRACT};if(n)Ft[Cc]=r.MIN,Ft[Rc]=r.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(Ft[Cc]=U.MIN_EXT,Ft[Rc]=U.MAX_EXT)}let Rt={[pu]:r.ZERO,[mu]:r.ONE,[gu]:r.SRC_COLOR,[ha]:r.SRC_ALPHA,[bu]:r.SRC_ALPHA_SATURATE,[_u]:r.DST_COLOR,[yu]:r.DST_ALPHA,[xu]:r.ONE_MINUS_SRC_COLOR,[ua]:r.ONE_MINUS_SRC_ALPHA,[Mu]:r.ONE_MINUS_DST_COLOR,[vu]:r.ONE_MINUS_DST_ALPHA,[wu]:r.CONSTANT_COLOR,[Su]:r.ONE_MINUS_CONSTANT_COLOR,[Eu]:r.CONSTANT_ALPHA,[Au]:r.ONE_MINUS_CONSTANT_ALPHA};function Mt(U,pt,at,Bt,Nt,ae,se,me,ve,le){if(U===ai){f===!0&&(Lt(r.BLEND),f=!1);return}if(f===!1&&(Vt(r.BLEND),f=!0),U!==uu){if(U!==y||le!==F){if((v!==wi||T!==wi)&&(r.blendEquation(r.FUNC_ADD),v=wi,T=wi),le)switch(U){case cs:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ec:r.blendFunc(r.ONE,r.ONE);break;case Ac:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Tc:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case cs:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Ec:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case Ac:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Tc:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}E=null,R=null,C=null,B=null,w.set(0,0,0),b=0,y=U,F=le}return}Nt=Nt||pt,ae=ae||at,se=se||Bt,(pt!==v||Nt!==T)&&(r.blendEquationSeparate(Ft[pt],Ft[Nt]),v=pt,T=Nt),(at!==E||Bt!==R||ae!==C||se!==B)&&(r.blendFuncSeparate(Rt[at],Rt[Bt],Rt[ae],Rt[se]),E=at,R=Bt,C=ae,B=se),(me.equals(w)===!1||ve!==b)&&(r.blendColor(me.r,me.g,me.b,ve),w.copy(me),b=ve),y=U,F=!1}function he(U,pt){U.side===zn?Lt(r.CULL_FACE):Vt(r.CULL_FACE);let at=U.side===Ze;pt&&(at=!at),Ht(at),U.blending===cs&&U.transparent===!1?Mt(ai):Mt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),c.setFunc(U.depthFunc),c.setTest(U.depthTest),c.setMask(U.depthWrite),o.setMask(U.colorWrite);let Bt=U.stencilWrite;l.setTest(Bt),Bt&&(l.setMask(U.stencilWriteMask),l.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),l.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Y(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?Vt(r.SAMPLE_ALPHA_TO_COVERAGE):Lt(r.SAMPLE_ALPHA_TO_COVERAGE)}function Ht(U){Z!==U&&(U?r.frontFace(r.CW):r.frontFace(r.CCW),Z=U)}function A(U){U!==lu?(Vt(r.CULL_FACE),U!==O&&(U===Sc?r.cullFace(r.BACK):U===hu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Lt(r.CULL_FACE),O=U}function M(U){U!==P&&(V&&r.lineWidth(U),P=U)}function Y(U,pt,at){U?(Vt(r.POLYGON_OFFSET_FILL),(L!==pt||N!==at)&&(r.polygonOffset(pt,at),L=pt,N=at)):Lt(r.POLYGON_OFFSET_FILL)}function ut(U){U?Vt(r.SCISSOR_TEST):Lt(r.SCISSOR_TEST)}function ct(U){U===void 0&&(U=r.TEXTURE0+K-1),nt!==U&&(r.activeTexture(U),nt=U)}function lt(U,pt,at){at===void 0&&(nt===null?at=r.TEXTURE0+K-1:at=nt);let Bt=tt[at];Bt===void 0&&(Bt={type:void 0,texture:void 0},tt[at]=Bt),(Bt.type!==U||Bt.texture!==pt)&&(nt!==at&&(r.activeTexture(at),nt=at),r.bindTexture(U,pt||It[U]),Bt.type=U,Bt.texture=pt)}function bt(){let U=tt[nt];U!==void 0&&U.type!==void 0&&(r.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function yt(){try{r.compressedTexImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{r.compressedTexImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{r.texSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Gt(){try{r.texSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function I(){try{r.texStorage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{r.texStorage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{r.texImage2D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function st(){try{r.texImage3D.apply(r,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Tt(U){xt.equals(U)===!1&&(r.scissor(U.x,U.y,U.z,U.w),xt.copy(U))}function Qt(U){At.equals(U)===!1&&(r.viewport(U.x,U.y,U.z,U.w),At.copy(U))}function te(U,pt){let at=d.get(pt);at===void 0&&(at=new WeakMap,d.set(pt,at));let Bt=at.get(U);Bt===void 0&&(Bt=r.getUniformBlockIndex(pt,U.name),at.set(U,Bt))}function Jt(U,pt){let Bt=d.get(pt).get(U);h.get(pt)!==Bt&&(r.uniformBlockBinding(pt,Bt,U.__bindingPointIndex),h.set(pt,Bt))}function gt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),n===!0&&(r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null)),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},nt=null,tt={},m={},g=new WeakMap,x=[],p=null,f=!1,y=null,v=null,E=null,R=null,T=null,C=null,B=null,w=new $t(0,0,0),b=0,F=!1,Z=null,O=null,P=null,L=null,N=null,xt.set(0,0,r.canvas.width,r.canvas.height),At.set(0,0,r.canvas.width,r.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:Vt,disable:Lt,bindFramebuffer:Yt,drawBuffers:W,useProgram:we,setBlending:Mt,setMaterial:he,setFlipSided:Ht,setCullFace:A,setLineWidth:M,setPolygonOffset:Y,setScissorTest:ut,activeTexture:ct,bindTexture:lt,unbindTexture:bt,compressedTexImage2D:yt,compressedTexImage3D:Et,texImage2D:ht,texImage3D:st,updateUBOMapping:te,uniformBlockBinding:Jt,texStorage2D:I,texStorage3D:et,texSubImage2D:Pt,texSubImage3D:Gt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ie,scissor:Tt,viewport:Qt,reset:gt}}function c0(r,t,e,n,i,s,a){let o=i.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,u=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,M){return m?new OffscreenCanvas(A,M):Vr("canvas")}function x(A,M,Y,ut){let ct=1;if((A.width>ut||A.height>ut)&&(ct=ut/Math.max(A.width,A.height)),ct<1||M===!0)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let lt=M?zr:Math.floor,bt=lt(ct*A.width),yt=lt(ct*A.height);d===void 0&&(d=g(bt,yt));let Et=Y?g(bt,yt):d;return Et.width=bt,Et.height=yt,Et.getContext("2d").drawImage(A,0,0,bt,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+A.width+"x"+A.height+") to ("+bt+"x"+yt+")."),Et}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+A.width+"x"+A.height+")."),A;return A}function p(A){return xa(A.width)&&xa(A.height)}function f(A){return o?!1:A.wrapS!==gn||A.wrapT!==gn||A.minFilter!==We&&A.minFilter!==nn}function y(A,M){return A.generateMipmaps&&M&&A.minFilter!==We&&A.minFilter!==nn}function v(A){r.generateMipmap(A)}function E(A,M,Y,ut,ct=!1){if(o===!1)return M;if(A!==null){if(r[A]!==void 0)return r[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let lt=M;if(M===r.RED&&(Y===r.FLOAT&&(lt=r.R32F),Y===r.HALF_FLOAT&&(lt=r.R16F),Y===r.UNSIGNED_BYTE&&(lt=r.R8)),M===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(lt=r.R8UI),Y===r.UNSIGNED_SHORT&&(lt=r.R16UI),Y===r.UNSIGNED_INT&&(lt=r.R32UI),Y===r.BYTE&&(lt=r.R8I),Y===r.SHORT&&(lt=r.R16I),Y===r.INT&&(lt=r.R32I)),M===r.RG&&(Y===r.FLOAT&&(lt=r.RG32F),Y===r.HALF_FLOAT&&(lt=r.RG16F),Y===r.UNSIGNED_BYTE&&(lt=r.RG8)),M===r.RGBA){let bt=ct?Ur:fe.getTransfer(ut);Y===r.FLOAT&&(lt=r.RGBA32F),Y===r.HALF_FLOAT&&(lt=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(lt=bt===xe?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT_4_4_4_4&&(lt=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(lt=r.RGB5_A1)}return(lt===r.R16F||lt===r.R32F||lt===r.RG16F||lt===r.RG32F||lt===r.RGBA16F||lt===r.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function R(A,M,Y){return y(A,Y)===!0||A.isFramebufferTexture&&A.minFilter!==We&&A.minFilter!==nn?Math.log2(Math.max(M.width,M.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?M.mipmaps.length:1}function T(A){return A===We||A===Pc||A===Io?r.NEAREST:r.LINEAR}function C(A){let M=A.target;M.removeEventListener("dispose",C),w(M),M.isVideoTexture&&h.delete(M)}function B(A){let M=A.target;M.removeEventListener("dispose",B),F(M)}function w(A){let M=n.get(A);if(M.__webglInit===void 0)return;let Y=A.source,ut=u.get(Y);if(ut){let ct=ut[M.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&b(A),Object.keys(ut).length===0&&u.delete(Y)}n.remove(A)}function b(A){let M=n.get(A);r.deleteTexture(M.__webglTexture);let Y=A.source,ut=u.get(Y);delete ut[M.__cacheKey],a.memory.textures--}function F(A){let M=A.texture,Y=n.get(A),ut=n.get(M);if(ut.__webglTexture!==void 0&&(r.deleteTexture(ut.__webglTexture),a.memory.textures--),A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(Y.__webglFramebuffer[ct]))for(let lt=0;lt<Y.__webglFramebuffer[ct].length;lt++)r.deleteFramebuffer(Y.__webglFramebuffer[ct][lt]);else r.deleteFramebuffer(Y.__webglFramebuffer[ct]);Y.__webglDepthbuffer&&r.deleteRenderbuffer(Y.__webglDepthbuffer[ct])}else{if(Array.isArray(Y.__webglFramebuffer))for(let ct=0;ct<Y.__webglFramebuffer.length;ct++)r.deleteFramebuffer(Y.__webglFramebuffer[ct]);else r.deleteFramebuffer(Y.__webglFramebuffer);if(Y.__webglDepthbuffer&&r.deleteRenderbuffer(Y.__webglDepthbuffer),Y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(Y.__webglMultisampledFramebuffer),Y.__webglColorRenderbuffer)for(let ct=0;ct<Y.__webglColorRenderbuffer.length;ct++)Y.__webglColorRenderbuffer[ct]&&r.deleteRenderbuffer(Y.__webglColorRenderbuffer[ct]);Y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(Y.__webglDepthRenderbuffer)}if(A.isWebGLMultipleRenderTargets)for(let ct=0,lt=M.length;ct<lt;ct++){let bt=n.get(M[ct]);bt.__webglTexture&&(r.deleteTexture(bt.__webglTexture),a.memory.textures--),n.remove(M[ct])}n.remove(M),n.remove(A)}let Z=0;function O(){Z=0}function P(){let A=Z;return A>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+i.maxTextures),Z+=1,A}function L(A){let M=[];return M.push(A.wrapS),M.push(A.wrapT),M.push(A.wrapR||0),M.push(A.magFilter),M.push(A.minFilter),M.push(A.anisotropy),M.push(A.internalFormat),M.push(A.format),M.push(A.type),M.push(A.generateMipmaps),M.push(A.premultiplyAlpha),M.push(A.flipY),M.push(A.unpackAlignment),M.push(A.colorSpace),M.join()}function N(A,M){let Y=n.get(A);if(A.isVideoTexture&&he(A),A.isRenderTargetTexture===!1&&A.version>0&&Y.__version!==A.version){let ut=A.image;if(ut===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(Y,A,M);return}}e.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+M)}function K(A,M){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){xt(Y,A,M);return}e.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+M)}function V(A,M){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){xt(Y,A,M);return}e.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+M)}function G(A,M){let Y=n.get(A);if(A.version>0&&Y.__version!==A.version){At(Y,A,M);return}e.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+M)}let it={[pa]:r.REPEAT,[gn]:r.CLAMP_TO_EDGE,[ma]:r.MIRRORED_REPEAT},nt={[We]:r.NEAREST,[Pc]:r.NEAREST_MIPMAP_NEAREST,[Io]:r.NEAREST_MIPMAP_LINEAR,[nn]:r.LINEAR,[ku]:r.LINEAR_MIPMAP_NEAREST,[Vs]:r.LINEAR_MIPMAP_LINEAR},tt={[Qu]:r.NEVER,[rd]:r.ALWAYS,[td]:r.LESS,[dh]:r.LEQUAL,[ed]:r.EQUAL,[sd]:r.GEQUAL,[nd]:r.GREATER,[id]:r.NOTEQUAL};function $(A,M,Y){if(Y?(r.texParameteri(A,r.TEXTURE_WRAP_S,it[M.wrapS]),r.texParameteri(A,r.TEXTURE_WRAP_T,it[M.wrapT]),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,it[M.wrapR]),r.texParameteri(A,r.TEXTURE_MAG_FILTER,nt[M.magFilter]),r.texParameteri(A,r.TEXTURE_MIN_FILTER,nt[M.minFilter])):(r.texParameteri(A,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(A,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),(A===r.TEXTURE_3D||A===r.TEXTURE_2D_ARRAY)&&r.texParameteri(A,r.TEXTURE_WRAP_R,r.CLAMP_TO_EDGE),(M.wrapS!==gn||M.wrapT!==gn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),r.texParameteri(A,r.TEXTURE_MAG_FILTER,T(M.magFilter)),r.texParameteri(A,r.TEXTURE_MIN_FILTER,T(M.minFilter)),M.minFilter!==We&&M.minFilter!==nn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(r.texParameteri(A,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(A,r.TEXTURE_COMPARE_FUNC,tt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let ut=t.get("EXT_texture_filter_anisotropic");if(M.magFilter===We||M.minFilter!==Io&&M.minFilter!==Vs||M.type===ri&&t.has("OES_texture_float_linear")===!1||o===!1&&M.type===ks&&t.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(r.texParameterf(A,ut.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function rt(A,M){let Y=!1;A.__webglInit===void 0&&(A.__webglInit=!0,M.addEventListener("dispose",C));let ut=M.source,ct=u.get(ut);ct===void 0&&(ct={},u.set(ut,ct));let lt=L(M);if(lt!==A.__cacheKey){ct[lt]===void 0&&(ct[lt]={texture:r.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),ct[lt].usedTimes++;let bt=ct[A.__cacheKey];bt!==void 0&&(ct[A.__cacheKey].usedTimes--,bt.usedTimes===0&&b(M)),A.__cacheKey=lt,A.__webglTexture=ct[lt].texture}return Y}function xt(A,M,Y){let ut=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(ut=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&(ut=r.TEXTURE_3D);let ct=rt(A,M),lt=M.source;e.bindTexture(ut,A.__webglTexture,r.TEXTURE0+Y);let bt=n.get(lt);if(lt.version!==bt.__version||ct===!0){e.activeTexture(r.TEXTURE0+Y);let yt=fe.getPrimaries(fe.workingColorSpace),Et=M.colorSpace===sn?null:fe.getPrimaries(M.colorSpace),Pt=M.colorSpace===sn||yt===Et?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Gt=f(M)&&p(M.image)===!1,ot=x(M.image,Gt,!1,i.maxTextureSize);ot=Ht(M,ot);let ie=p(ot)||o,I=s.convert(M.format,M.colorSpace),et=s.convert(M.type),ht=E(M.internalFormat,I,et,M.colorSpace,M.isVideoTexture);$(ut,M,ie);let st,Tt=M.mipmaps,Qt=o&&M.isVideoTexture!==!0&&ht!==lh,te=bt.__version===void 0||ct===!0,Jt=R(M,ot,ie);if(M.isDepthTexture)ht=r.DEPTH_COMPONENT,o?M.type===ri?ht=r.DEPTH_COMPONENT32F:M.type===si?ht=r.DEPTH_COMPONENT24:M.type===Ai?ht=r.DEPTH24_STENCIL8:ht=r.DEPTH_COMPONENT16:M.type===ri&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===Ti&&ht===r.DEPTH_COMPONENT&&M.type!==$a&&M.type!==si&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=si,et=s.convert(M.type)),M.format===ps&&ht===r.DEPTH_COMPONENT&&(ht=r.DEPTH_STENCIL,M.type!==Ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=Ai,et=s.convert(M.type))),te&&(Qt?e.texStorage2D(r.TEXTURE_2D,1,ht,ot.width,ot.height):e.texImage2D(r.TEXTURE_2D,0,ht,ot.width,ot.height,0,I,et,null));else if(M.isDataTexture)if(Tt.length>0&&ie){Qt&&te&&e.texStorage2D(r.TEXTURE_2D,Jt,ht,Tt[0].width,Tt[0].height);for(let gt=0,U=Tt.length;gt<U;gt++)st=Tt[gt],Qt?e.texSubImage2D(r.TEXTURE_2D,gt,0,0,st.width,st.height,I,et,st.data):e.texImage2D(r.TEXTURE_2D,gt,ht,st.width,st.height,0,I,et,st.data);M.generateMipmaps=!1}else Qt?(te&&e.texStorage2D(r.TEXTURE_2D,Jt,ht,ot.width,ot.height),e.texSubImage2D(r.TEXTURE_2D,0,0,0,ot.width,ot.height,I,et,ot.data)):e.texImage2D(r.TEXTURE_2D,0,ht,ot.width,ot.height,0,I,et,ot.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Qt&&te&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Jt,ht,Tt[0].width,Tt[0].height,ot.depth);for(let gt=0,U=Tt.length;gt<U;gt++)st=Tt[gt],M.format!==xn?I!==null?Qt?e.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,gt,0,0,0,st.width,st.height,ot.depth,I,st.data,0,0):e.compressedTexImage3D(r.TEXTURE_2D_ARRAY,gt,ht,st.width,st.height,ot.depth,0,st.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?e.texSubImage3D(r.TEXTURE_2D_ARRAY,gt,0,0,0,st.width,st.height,ot.depth,I,et,st.data):e.texImage3D(r.TEXTURE_2D_ARRAY,gt,ht,st.width,st.height,ot.depth,0,I,et,st.data)}else{Qt&&te&&e.texStorage2D(r.TEXTURE_2D,Jt,ht,Tt[0].width,Tt[0].height);for(let gt=0,U=Tt.length;gt<U;gt++)st=Tt[gt],M.format!==xn?I!==null?Qt?e.compressedTexSubImage2D(r.TEXTURE_2D,gt,0,0,st.width,st.height,I,st.data):e.compressedTexImage2D(r.TEXTURE_2D,gt,ht,st.width,st.height,0,st.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?e.texSubImage2D(r.TEXTURE_2D,gt,0,0,st.width,st.height,I,et,st.data):e.texImage2D(r.TEXTURE_2D,gt,ht,st.width,st.height,0,I,et,st.data)}else if(M.isDataArrayTexture)Qt?(te&&e.texStorage3D(r.TEXTURE_2D_ARRAY,Jt,ht,ot.width,ot.height,ot.depth),e.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,I,et,ot.data)):e.texImage3D(r.TEXTURE_2D_ARRAY,0,ht,ot.width,ot.height,ot.depth,0,I,et,ot.data);else if(M.isData3DTexture)Qt?(te&&e.texStorage3D(r.TEXTURE_3D,Jt,ht,ot.width,ot.height,ot.depth),e.texSubImage3D(r.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,I,et,ot.data)):e.texImage3D(r.TEXTURE_3D,0,ht,ot.width,ot.height,ot.depth,0,I,et,ot.data);else if(M.isFramebufferTexture){if(te)if(Qt)e.texStorage2D(r.TEXTURE_2D,Jt,ht,ot.width,ot.height);else{let gt=ot.width,U=ot.height;for(let pt=0;pt<Jt;pt++)e.texImage2D(r.TEXTURE_2D,pt,ht,gt,U,0,I,et,null),gt>>=1,U>>=1}}else if(Tt.length>0&&ie){Qt&&te&&e.texStorage2D(r.TEXTURE_2D,Jt,ht,Tt[0].width,Tt[0].height);for(let gt=0,U=Tt.length;gt<U;gt++)st=Tt[gt],Qt?e.texSubImage2D(r.TEXTURE_2D,gt,0,0,I,et,st):e.texImage2D(r.TEXTURE_2D,gt,ht,I,et,st);M.generateMipmaps=!1}else Qt?(te&&e.texStorage2D(r.TEXTURE_2D,Jt,ht,ot.width,ot.height),e.texSubImage2D(r.TEXTURE_2D,0,0,0,I,et,ot)):e.texImage2D(r.TEXTURE_2D,0,ht,I,et,ot);y(M,ie)&&v(ut),bt.__version=lt.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function At(A,M,Y){if(M.image.length!==6)return;let ut=rt(A,M),ct=M.source;e.bindTexture(r.TEXTURE_CUBE_MAP,A.__webglTexture,r.TEXTURE0+Y);let lt=n.get(ct);if(ct.version!==lt.__version||ut===!0){e.activeTexture(r.TEXTURE0+Y);let bt=fe.getPrimaries(fe.workingColorSpace),yt=M.colorSpace===sn?null:fe.getPrimaries(M.colorSpace),Et=M.colorSpace===sn||bt===yt?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et);let Pt=M.isCompressedTexture||M.image[0].isCompressedTexture,Gt=M.image[0]&&M.image[0].isDataTexture,ot=[];for(let gt=0;gt<6;gt++)!Pt&&!Gt?ot[gt]=x(M.image[gt],!1,!0,i.maxCubemapSize):ot[gt]=Gt?M.image[gt].image:M.image[gt],ot[gt]=Ht(M,ot[gt]);let ie=ot[0],I=p(ie)||o,et=s.convert(M.format,M.colorSpace),ht=s.convert(M.type),st=E(M.internalFormat,et,ht,M.colorSpace),Tt=o&&M.isVideoTexture!==!0,Qt=lt.__version===void 0||ut===!0,te=R(M,ie,I);$(r.TEXTURE_CUBE_MAP,M,I);let Jt;if(Pt){Tt&&Qt&&e.texStorage2D(r.TEXTURE_CUBE_MAP,te,st,ie.width,ie.height);for(let gt=0;gt<6;gt++){Jt=ot[gt].mipmaps;for(let U=0;U<Jt.length;U++){let pt=Jt[U];M.format!==xn?et!==null?Tt?e.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U,0,0,pt.width,pt.height,et,pt.data):e.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U,st,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U,0,0,pt.width,pt.height,et,ht,pt.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U,st,pt.width,pt.height,0,et,ht,pt.data)}}}else{Jt=M.mipmaps,Tt&&Qt&&(Jt.length>0&&te++,e.texStorage2D(r.TEXTURE_CUBE_MAP,te,st,ot[0].width,ot[0].height));for(let gt=0;gt<6;gt++)if(Gt){Tt?e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,ot[gt].width,ot[gt].height,et,ht,ot[gt].data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,st,ot[gt].width,ot[gt].height,0,et,ht,ot[gt].data);for(let U=0;U<Jt.length;U++){let at=Jt[U].image[gt].image;Tt?e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U+1,0,0,at.width,at.height,et,ht,at.data):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U+1,st,at.width,at.height,0,et,ht,at.data)}}else{Tt?e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,0,0,et,ht,ot[gt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,0,st,et,ht,ot[gt]);for(let U=0;U<Jt.length;U++){let pt=Jt[U];Tt?e.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U+1,0,0,et,ht,pt.image[gt]):e.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+gt,U+1,st,et,ht,pt.image[gt])}}}y(M,I)&&v(r.TEXTURE_CUBE_MAP),lt.__version=ct.version,M.onUpdate&&M.onUpdate(M)}A.__version=M.version}function _t(A,M,Y,ut,ct,lt){let bt=s.convert(Y.format,Y.colorSpace),yt=s.convert(Y.type),Et=E(Y.internalFormat,bt,yt,Y.colorSpace);if(!n.get(M).__hasExternalTextures){let Gt=Math.max(1,M.width>>lt),ot=Math.max(1,M.height>>lt);ct===r.TEXTURE_3D||ct===r.TEXTURE_2D_ARRAY?e.texImage3D(ct,lt,Et,Gt,ot,M.depth,0,bt,yt,null):e.texImage2D(ct,lt,Et,Gt,ot,0,bt,yt,null)}e.bindFramebuffer(r.FRAMEBUFFER,A),Mt(M)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ut,ct,n.get(Y).__webglTexture,0,Rt(M)):(ct===r.TEXTURE_2D||ct>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ut,ct,n.get(Y).__webglTexture,lt),e.bindFramebuffer(r.FRAMEBUFFER,null)}function It(A,M,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,A),M.depthBuffer&&!M.stencilBuffer){let ut=o===!0?r.DEPTH_COMPONENT24:r.DEPTH_COMPONENT16;if(Y||Mt(M)){let ct=M.depthTexture;ct&&ct.isDepthTexture&&(ct.type===ri?ut=r.DEPTH_COMPONENT32F:ct.type===si&&(ut=r.DEPTH_COMPONENT24));let lt=Rt(M);Mt(M)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,lt,ut,M.width,M.height):r.renderbufferStorageMultisample(r.RENDERBUFFER,lt,ut,M.width,M.height)}else r.renderbufferStorage(r.RENDERBUFFER,ut,M.width,M.height);r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.RENDERBUFFER,A)}else if(M.depthBuffer&&M.stencilBuffer){let ut=Rt(M);Y&&Mt(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,ut,r.DEPTH24_STENCIL8,M.width,M.height):Mt(M)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,ut,r.DEPTH24_STENCIL8,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,r.DEPTH_STENCIL,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.RENDERBUFFER,A)}else{let ut=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let ct=0;ct<ut.length;ct++){let lt=ut[ct],bt=s.convert(lt.format,lt.colorSpace),yt=s.convert(lt.type),Et=E(lt.internalFormat,bt,yt,lt.colorSpace),Pt=Rt(M);Y&&Mt(M)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,Pt,Et,M.width,M.height):Mt(M)?c.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Pt,Et,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,Et,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Vt(A,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(r.FRAMEBUFFER,A),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),N(M.depthTexture,0);let ut=n.get(M.depthTexture).__webglTexture,ct=Rt(M);if(M.depthTexture.format===Ti)Mt(M)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ut,0,ct):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,ut,0);else if(M.depthTexture.format===ps)Mt(M)?c.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ut,0,ct):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function Lt(A){let M=n.get(A),Y=A.isWebGLCubeRenderTarget===!0;if(A.depthTexture&&!M.__autoAllocateDepthBuffer){if(Y)throw new Error("target.depthTexture not supported in Cube render targets");Vt(M.__webglFramebuffer,A)}else if(Y){M.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[ut]),M.__webglDepthbuffer[ut]=r.createRenderbuffer(),It(M.__webglDepthbuffer[ut],A,!1)}else e.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=r.createRenderbuffer(),It(M.__webglDepthbuffer,A,!1);e.bindFramebuffer(r.FRAMEBUFFER,null)}function Yt(A,M,Y){let ut=n.get(A);M!==void 0&&_t(ut.__webglFramebuffer,A,A.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&Lt(A)}function W(A){let M=A.texture,Y=n.get(A),ut=n.get(M);A.addEventListener("dispose",B),A.isWebGLMultipleRenderTargets!==!0&&(ut.__webglTexture===void 0&&(ut.__webglTexture=r.createTexture()),ut.__version=M.version,a.memory.textures++);let ct=A.isWebGLCubeRenderTarget===!0,lt=A.isWebGLMultipleRenderTargets===!0,bt=p(A)||o;if(ct){Y.__webglFramebuffer=[];for(let yt=0;yt<6;yt++)if(o&&M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer[yt]=[];for(let Et=0;Et<M.mipmaps.length;Et++)Y.__webglFramebuffer[yt][Et]=r.createFramebuffer()}else Y.__webglFramebuffer[yt]=r.createFramebuffer()}else{if(o&&M.mipmaps&&M.mipmaps.length>0){Y.__webglFramebuffer=[];for(let yt=0;yt<M.mipmaps.length;yt++)Y.__webglFramebuffer[yt]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(lt)if(i.drawBuffers){let yt=A.texture;for(let Et=0,Pt=yt.length;Et<Pt;Et++){let Gt=n.get(yt[Et]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=r.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&A.samples>0&&Mt(A)===!1){let yt=lt?M:[M];Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Et=0;Et<yt.length;Et++){let Pt=yt[Et];Y.__webglColorRenderbuffer[Et]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[Et]);let Gt=s.convert(Pt.format,Pt.colorSpace),ot=s.convert(Pt.type),ie=E(Pt.internalFormat,Gt,ot,Pt.colorSpace,A.isXRRenderTarget===!0),I=Rt(A);r.renderbufferStorageMultisample(r.RENDERBUFFER,I,ie,A.width,A.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Et,r.RENDERBUFFER,Y.__webglColorRenderbuffer[Et])}r.bindRenderbuffer(r.RENDERBUFFER,null),A.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),It(Y.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(r.FRAMEBUFFER,null)}}if(ct){e.bindTexture(r.TEXTURE_CUBE_MAP,ut.__webglTexture),$(r.TEXTURE_CUBE_MAP,M,bt);for(let yt=0;yt<6;yt++)if(o&&M.mipmaps&&M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)_t(Y.__webglFramebuffer[yt][Et],A,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Et);else _t(Y.__webglFramebuffer[yt],A,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0);y(M,bt)&&v(r.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(lt){let yt=A.texture;for(let Et=0,Pt=yt.length;Et<Pt;Et++){let Gt=yt[Et],ot=n.get(Gt);e.bindTexture(r.TEXTURE_2D,ot.__webglTexture),$(r.TEXTURE_2D,Gt,bt),_t(Y.__webglFramebuffer,A,Gt,r.COLOR_ATTACHMENT0+Et,r.TEXTURE_2D,0),y(Gt,bt)&&v(r.TEXTURE_2D)}e.unbindTexture()}else{let yt=r.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(o?yt=A.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(yt,ut.__webglTexture),$(yt,M,bt),o&&M.mipmaps&&M.mipmaps.length>0)for(let Et=0;Et<M.mipmaps.length;Et++)_t(Y.__webglFramebuffer[Et],A,M,r.COLOR_ATTACHMENT0,yt,Et);else _t(Y.__webglFramebuffer,A,M,r.COLOR_ATTACHMENT0,yt,0);y(M,bt)&&v(yt),e.unbindTexture()}A.depthBuffer&&Lt(A)}function we(A){let M=p(A)||o,Y=A.isWebGLMultipleRenderTargets===!0?A.texture:[A.texture];for(let ut=0,ct=Y.length;ut<ct;ut++){let lt=Y[ut];if(y(lt,M)){let bt=A.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:r.TEXTURE_2D,yt=n.get(lt).__webglTexture;e.bindTexture(bt,yt),v(bt),e.unbindTexture()}}}function Ft(A){if(o&&A.samples>0&&Mt(A)===!1){let M=A.isWebGLMultipleRenderTargets?A.texture:[A.texture],Y=A.width,ut=A.height,ct=r.COLOR_BUFFER_BIT,lt=[],bt=A.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,yt=n.get(A),Et=A.isWebGLMultipleRenderTargets===!0;if(Et)for(let Pt=0;Pt<M.length;Pt++)e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.RENDERBUFFER,null),e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.TEXTURE_2D,null,0);e.bindFramebuffer(r.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Pt=0;Pt<M.length;Pt++){lt.push(r.COLOR_ATTACHMENT0+Pt),A.depthBuffer&&lt.push(bt);let Gt=yt.__ignoreDepthValues!==void 0?yt.__ignoreDepthValues:!1;if(Gt===!1&&(A.depthBuffer&&(ct|=r.DEPTH_BUFFER_BIT),A.stencilBuffer&&(ct|=r.STENCIL_BUFFER_BIT)),Et&&r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,yt.__webglColorRenderbuffer[Pt]),Gt===!0&&(r.invalidateFramebuffer(r.READ_FRAMEBUFFER,[bt]),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[bt])),Et){let ot=n.get(M[Pt]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,ot,0)}r.blitFramebuffer(0,0,Y,ut,0,0,Y,ut,ct,r.NEAREST),l&&r.invalidateFramebuffer(r.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(r.READ_FRAMEBUFFER,null),e.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Et)for(let Pt=0;Pt<M.length;Pt++){e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.RENDERBUFFER,yt.__webglColorRenderbuffer[Pt]);let Gt=n.get(M[Pt]).__webglTexture;e.bindFramebuffer(r.FRAMEBUFFER,yt.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+Pt,r.TEXTURE_2D,Gt,0)}e.bindFramebuffer(r.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}}function Rt(A){return Math.min(i.maxSamples,A.samples)}function Mt(A){let M=n.get(A);return o&&A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function he(A){let M=a.render.frame;h.get(A)!==M&&(h.set(A,M),A.update())}function Ht(A,M){let Y=A.colorSpace,ut=A.format,ct=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||A.format===ga||Y!==kn&&Y!==sn&&(fe.getTransfer(Y)===xe?o===!1?t.has("EXT_sRGB")===!0&&ut===xn?(A.format=ga,A.minFilter=nn,A.generateMipmaps=!1):M=kr.sRGBToLinear(M):(ut!==xn||ct!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Y)),M}this.allocateTextureUnit=P,this.resetTextureUnits=O,this.setTexture2D=N,this.setTexture2DArray=K,this.setTexture3D=V,this.setTextureCube=G,this.rebindTextures=Yt,this.setupRenderTarget=W,this.updateRenderTargetMipmap=we,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Mt}function l0(r,t,e){let n=e.isWebGL2;function i(s,a=sn){let o,c=fe.getTransfer(a);if(s===li)return r.UNSIGNED_BYTE;if(s===sh)return r.UNSIGNED_SHORT_4_4_4_4;if(s===rh)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Hu)return r.BYTE;if(s===Gu)return r.SHORT;if(s===$a)return r.UNSIGNED_SHORT;if(s===ih)return r.INT;if(s===si)return r.UNSIGNED_INT;if(s===ri)return r.FLOAT;if(s===ks)return n?r.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(s===Wu)return r.ALPHA;if(s===xn)return r.RGBA;if(s===qu)return r.LUMINANCE;if(s===Xu)return r.LUMINANCE_ALPHA;if(s===Ti)return r.DEPTH_COMPONENT;if(s===ps)return r.DEPTH_STENCIL;if(s===ga)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(s===Yu)return r.RED;if(s===oh)return r.RED_INTEGER;if(s===Zu)return r.RG;if(s===ah)return r.RG_INTEGER;if(s===ch)return r.RGBA_INTEGER;if(s===Lo||s===No||s===Do||s===Uo)if(c===xe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(s===Lo)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===No)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Do)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Uo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(s===Lo)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===No)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Do)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Uo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Ic||s===Lc||s===Nc||s===Dc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(s===Ic)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Lc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Nc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Dc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===lh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(s===Uc||s===Fc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(s===Uc)return c===xe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(s===Fc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===Bc||s===Oc||s===zc||s===Vc||s===kc||s===Hc||s===Gc||s===Wc||s===qc||s===Xc||s===Yc||s===Zc||s===$c||s===jc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(s===Bc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Oc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===zc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Vc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===kc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Hc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Gc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Wc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===qc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Xc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Yc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Zc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===$c)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===jc)return c===xe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Fo||s===Jc||s===Kc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(s===Fo)return c===xe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Jc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Kc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===$u||s===Qc||s===tl||s===el)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(s===Fo)return o.COMPRESSED_RED_RGTC1_EXT;if(s===Qc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===tl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===el)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Ai?n?r.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):r[s]!==void 0?r[s]:null}return{convert:i}}var Pa=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},oi=class extends Ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},h0={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,s=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),f=this._getHandJoint(l,x);p!==null&&(f.matrix.fromArray(p.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=p.radius),f.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),m=.02,g=.005;l.inputState.pinching&&u>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(h0)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Ia=class extends wn{constructor(t,e){super();let n=this,i=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,m=null,g=null,x=e.getContextAttributes(),p=null,f=null,y=[],v=[],E=new qt,R=null,T=new ze;T.layers.enable(1),T.viewport=new be;let C=new ze;C.layers.enable(2),C.viewport=new be;let B=[T,C],w=new Pa;w.layers.enable(1),w.layers.enable(2);let b=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let rt=y[$];return rt===void 0&&(rt=new zs,y[$]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function($){let rt=y[$];return rt===void 0&&(rt=new zs,y[$]=rt),rt.getGripSpace()},this.getHand=function($){let rt=y[$];return rt===void 0&&(rt=new zs,y[$]=rt),rt.getHandSpace()};function Z($){let rt=v.indexOf($.inputSource);if(rt===-1)return;let xt=y[rt];xt!==void 0&&(xt.update($.inputSource,$.frame,l||a),xt.dispatchEvent({type:$.type,data:$.inputSource}))}function O(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",P);for(let $=0;$<y.length;$++){let rt=v[$];rt!==null&&(v[$]=null,y[$].disconnect(rt))}b=null,F=null,t.setRenderTarget(p),m=null,u=null,d=null,i=null,f=null,tt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return u!==null?u:m},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",O),i.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(E),i.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let rt={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(i,e,rt),i.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),f=new Hn(m.framebufferWidth,m.framebufferHeight,{format:xn,type:li,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let rt=null,xt=null,At=null;x.depth&&(At=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=x.stencil?ps:Ti,xt=x.stencil?Ai:si);let _t={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:s};d=new XRWebGLBinding(i,e),u=d.createProjectionLayer(_t),i.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),f=new Hn(u.textureWidth,u.textureHeight,{format:xn,type:li,depthTexture:new Kr(u.textureWidth,u.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let It=t.properties.get(f);It.__ignoreDepthValues=u.ignoreDepthValues}f.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),tt.setContext(i),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function P($){for(let rt=0;rt<$.removed.length;rt++){let xt=$.removed[rt],At=v.indexOf(xt);At>=0&&(v[At]=null,y[At].disconnect(xt))}for(let rt=0;rt<$.added.length;rt++){let xt=$.added[rt],At=v.indexOf(xt);if(At===-1){for(let It=0;It<y.length;It++)if(It>=v.length){v.push(xt),At=It;break}else if(v[It]===null){v[It]=xt,At=It;break}if(At===-1)break}let _t=y[At];_t&&_t.connect(xt)}}let L=new D,N=new D;function K($,rt,xt){L.setFromMatrixPosition(rt.matrixWorld),N.setFromMatrixPosition(xt.matrixWorld);let At=L.distanceTo(N),_t=rt.projectionMatrix.elements,It=xt.projectionMatrix.elements,Vt=_t[14]/(_t[10]-1),Lt=_t[14]/(_t[10]+1),Yt=(_t[9]+1)/_t[5],W=(_t[9]-1)/_t[5],we=(_t[8]-1)/_t[0],Ft=(It[8]+1)/It[0],Rt=Vt*we,Mt=Vt*Ft,he=At/(-we+Ft),Ht=he*-we;rt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Ht),$.translateZ(he),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();let A=Vt+he,M=Lt+he,Y=Rt-Ht,ut=Mt+(At-Ht),ct=Yt*Lt/M*A,lt=W*Lt/M*A;$.projectionMatrix.makePerspective(Y,ut,ct,lt,A,M),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function V($,rt){rt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(rt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;w.near=C.near=T.near=$.near,w.far=C.far=T.far=$.far,(b!==w.near||F!==w.far)&&(i.updateRenderState({depthNear:w.near,depthFar:w.far}),b=w.near,F=w.far);let rt=$.parent,xt=w.cameras;V(w,rt);for(let At=0;At<xt.length;At++)V(xt[At],rt);xt.length===2?K(w,T,C):w.projectionMatrix.copy(T.projectionMatrix),G($,w,rt)};function G($,rt,xt){xt===null?$.matrix.copy(rt.matrixWorld):($.matrix.copy(xt.matrixWorld),$.matrix.invert(),$.matrix.multiply(rt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(rt.projectionMatrix),$.projectionMatrixInverse.copy(rt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Hs*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(u===null&&m===null))return c},this.setFoveation=function($){c=$,u!==null&&(u.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)};let it=null;function nt($,rt){if(h=rt.getViewerPose(l||a),g=rt,h!==null){let xt=h.views;m!==null&&(t.setRenderTargetFramebuffer(f,m.framebuffer),t.setRenderTarget(f));let At=!1;xt.length!==w.cameras.length&&(w.cameras.length=0,At=!0);for(let _t=0;_t<xt.length;_t++){let It=xt[_t],Vt=null;if(m!==null)Vt=m.getViewport(It);else{let Yt=d.getViewSubImage(u,It);Vt=Yt.viewport,_t===0&&(t.setRenderTargetTextures(f,Yt.colorTexture,u.ignoreDepthValues?void 0:Yt.depthStencilTexture),t.setRenderTarget(f))}let Lt=B[_t];Lt===void 0&&(Lt=new ze,Lt.layers.enable(_t),Lt.viewport=new be,B[_t]=Lt),Lt.matrix.fromArray(It.transform.matrix),Lt.matrix.decompose(Lt.position,Lt.quaternion,Lt.scale),Lt.projectionMatrix.fromArray(It.projectionMatrix),Lt.projectionMatrixInverse.copy(Lt.projectionMatrix).invert(),Lt.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),_t===0&&(w.matrix.copy(Lt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),At===!0&&w.cameras.push(Lt)}}for(let xt=0;xt<y.length;xt++){let At=v[xt],_t=y[xt];At!==null&&_t!==void 0&&_t.update(At,rt,l||a)}it&&it($,rt),rt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:rt}),g=null}let tt=new xh;tt.setAnimationLoop(nt),this.setAnimationLoop=function($){it=$},this.dispose=function(){}}};function u0(r,t){function e(p,f){p.matrixAutoUpdate===!0&&p.updateMatrix(),f.value.copy(p.matrix)}function n(p,f){f.color.getRGB(p.fogColor.value,gh(r)),f.isFog?(p.fogNear.value=f.near,p.fogFar.value=f.far):f.isFogExp2&&(p.fogDensity.value=f.density)}function i(p,f,y,v,E){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(p,f):f.isMeshToonMaterial?(s(p,f),d(p,f)):f.isMeshPhongMaterial?(s(p,f),h(p,f)):f.isMeshStandardMaterial?(s(p,f),u(p,f),f.isMeshPhysicalMaterial&&m(p,f,E)):f.isMeshMatcapMaterial?(s(p,f),g(p,f)):f.isMeshDepthMaterial?s(p,f):f.isMeshDistanceMaterial?(s(p,f),x(p,f)):f.isMeshNormalMaterial?s(p,f):f.isLineBasicMaterial?(a(p,f),f.isLineDashedMaterial&&o(p,f)):f.isPointsMaterial?c(p,f,y,v):f.isSpriteMaterial?l(p,f):f.isShadowMaterial?(p.color.value.copy(f.color),p.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(p,f){p.opacity.value=f.opacity,f.color&&p.diffuse.value.copy(f.color),f.emissive&&p.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.bumpMap&&(p.bumpMap.value=f.bumpMap,e(f.bumpMap,p.bumpMapTransform),p.bumpScale.value=f.bumpScale,f.side===Ze&&(p.bumpScale.value*=-1)),f.normalMap&&(p.normalMap.value=f.normalMap,e(f.normalMap,p.normalMapTransform),p.normalScale.value.copy(f.normalScale),f.side===Ze&&p.normalScale.value.negate()),f.displacementMap&&(p.displacementMap.value=f.displacementMap,e(f.displacementMap,p.displacementMapTransform),p.displacementScale.value=f.displacementScale,p.displacementBias.value=f.displacementBias),f.emissiveMap&&(p.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,p.emissiveMapTransform)),f.specularMap&&(p.specularMap.value=f.specularMap,e(f.specularMap,p.specularMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest);let y=t.get(f).envMap;if(y&&(p.envMap.value=y,p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=f.reflectivity,p.ior.value=f.ior,p.refractionRatio.value=f.refractionRatio),f.lightMap){p.lightMap.value=f.lightMap;let v=r._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=f.lightMapIntensity*v,e(f.lightMap,p.lightMapTransform)}f.aoMap&&(p.aoMap.value=f.aoMap,p.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,p.aoMapTransform))}function a(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform))}function o(p,f){p.dashSize.value=f.dashSize,p.totalSize.value=f.dashSize+f.gapSize,p.scale.value=f.scale}function c(p,f,y,v){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.size.value=f.size*y,p.scale.value=v*.5,f.map&&(p.map.value=f.map,e(f.map,p.uvTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function l(p,f){p.diffuse.value.copy(f.color),p.opacity.value=f.opacity,p.rotation.value=f.rotation,f.map&&(p.map.value=f.map,e(f.map,p.mapTransform)),f.alphaMap&&(p.alphaMap.value=f.alphaMap,e(f.alphaMap,p.alphaMapTransform)),f.alphaTest>0&&(p.alphaTest.value=f.alphaTest)}function h(p,f){p.specular.value.copy(f.specular),p.shininess.value=Math.max(f.shininess,1e-4)}function d(p,f){f.gradientMap&&(p.gradientMap.value=f.gradientMap)}function u(p,f){p.metalness.value=f.metalness,f.metalnessMap&&(p.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,p.metalnessMapTransform)),p.roughness.value=f.roughness,f.roughnessMap&&(p.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,p.roughnessMapTransform)),t.get(f).envMap&&(p.envMapIntensity.value=f.envMapIntensity)}function m(p,f,y){p.ior.value=f.ior,f.sheen>0&&(p.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),p.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(p.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,p.sheenColorMapTransform)),f.sheenRoughnessMap&&(p.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,p.sheenRoughnessMapTransform))),f.clearcoat>0&&(p.clearcoat.value=f.clearcoat,p.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(p.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,p.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(p.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ze&&p.clearcoatNormalScale.value.negate())),f.iridescence>0&&(p.iridescence.value=f.iridescence,p.iridescenceIOR.value=f.iridescenceIOR,p.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(p.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,p.iridescenceMapTransform)),f.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),f.transmission>0&&(p.transmission.value=f.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(p.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,p.transmissionMapTransform)),p.thickness.value=f.thickness,f.thicknessMap&&(p.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=f.attenuationDistance,p.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(p.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(p.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=f.specularIntensity,p.specularColor.value.copy(f.specularColor),f.specularColorMap&&(p.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,p.specularColorMapTransform)),f.specularIntensityMap&&(p.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,f){f.matcap&&(p.matcap.value=f.matcap)}function x(p,f){let y=t.get(f).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function d0(r,t,e,n){let i={},s={},a=[],o=e.isWebGL2?r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,v){let E=v.program;n.uniformBlockBinding(y,E)}function l(y,v){let E=i[y.id];E===void 0&&(g(y),E=h(y),i[y.id]=E,y.addEventListener("dispose",p));let R=v.program;n.updateUBOMapping(y,R);let T=t.render.frame;s[y.id]!==T&&(u(y),s[y.id]=T)}function h(y){let v=d();y.__bindingPointIndex=v;let E=r.createBuffer(),R=y.__size,T=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,R,T),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,v,E),E}function d(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let v=i[y.id],E=y.uniforms,R=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,v);for(let T=0,C=E.length;T<C;T++){let B=Array.isArray(E[T])?E[T]:[E[T]];for(let w=0,b=B.length;w<b;w++){let F=B[w];if(m(F,T,w,R)===!0){let Z=F.__offset,O=Array.isArray(F.value)?F.value:[F.value],P=0;for(let L=0;L<O.length;L++){let N=O[L],K=x(N);typeof N=="number"||typeof N=="boolean"?(F.__data[0]=N,r.bufferSubData(r.UNIFORM_BUFFER,Z+P,F.__data)):N.isMatrix3?(F.__data[0]=N.elements[0],F.__data[1]=N.elements[1],F.__data[2]=N.elements[2],F.__data[3]=0,F.__data[4]=N.elements[3],F.__data[5]=N.elements[4],F.__data[6]=N.elements[5],F.__data[7]=0,F.__data[8]=N.elements[6],F.__data[9]=N.elements[7],F.__data[10]=N.elements[8],F.__data[11]=0):(N.toArray(F.__data,P),P+=K.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,Z,F.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function m(y,v,E,R){let T=y.value,C=v+"_"+E;if(R[C]===void 0)return typeof T=="number"||typeof T=="boolean"?R[C]=T:R[C]=T.clone(),!0;{let B=R[C];if(typeof T=="number"||typeof T=="boolean"){if(B!==T)return R[C]=T,!0}else if(B.equals(T)===!1)return B.copy(T),!0}return!1}function g(y){let v=y.uniforms,E=0,R=16;for(let C=0,B=v.length;C<B;C++){let w=Array.isArray(v[C])?v[C]:[v[C]];for(let b=0,F=w.length;b<F;b++){let Z=w[b],O=Array.isArray(Z.value)?Z.value:[Z.value];for(let P=0,L=O.length;P<L;P++){let N=O[P],K=x(N),V=E%R;V!==0&&R-V<K.boundary&&(E+=R-V),Z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),Z.__offset=E,E+=K.storage}}}let T=E%R;return T>0&&(E+=R-T),y.__size=E,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function p(y){let v=y.target;v.removeEventListener("dispose",p);let E=a.indexOf(v.__bindingPointIndex);a.splice(E,1),r.deleteBuffer(i[v.id]),delete i[v.id],delete s[v.id]}function f(){for(let y in i)r.deleteBuffer(i[y]);a=[],i={},s={}}return{bind:c,update:l,dispose:f}}var qs=class{constructor(t={}){let{canvas:e=_d(),context:n=null,depth:i=!0,stencil:s=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;n!==null?u=n.getContextAttributes().alpha:u=a;let m=new Uint32Array(4),g=new Int32Array(4),x=null,p=null,f=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this._useLegacyLights=!1,this.toneMapping=ci,this.toneMappingExposure=1;let v=this,E=!1,R=0,T=0,C=null,B=-1,w=null,b=new be,F=new be,Z=null,O=new $t(0),P=0,L=e.width,N=e.height,K=1,V=null,G=null,it=new be(0,0,L,N),nt=new be(0,0,L,N),tt=!1,$=new Gs,rt=!1,xt=!1,At=null,_t=new Re,It=new qt,Vt=new D,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Yt(){return C===null?K:1}let W=n;function we(S,z){for(let X=0;X<S.length;X++){let J=S[X],k=e.getContext(J,z);if(k!==null)return k}return null}try{let S={alpha:!0,depth:i,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Xa}`),e.addEventListener("webglcontextlost",gt,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",pt,!1),W===null){let z=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&z.shift(),W=we(z,S),W===null)throw we(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&W instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),W.getShaderPrecisionFormat===void 0&&(W.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Ft,Rt,Mt,he,Ht,A,M,Y,ut,ct,lt,bt,yt,Et,Pt,Gt,ot,ie,I,et,ht,st,Tt,Qt;function te(){Ft=new Im(W),Rt=new Em(W,Ft,t),Ft.init(Rt),st=new l0(W,Ft,Rt),Mt=new a0(W,Ft,Rt),he=new Dm(W),Ht=new $g,A=new c0(W,Ft,Mt,Ht,Rt,st,he),M=new Tm(v),Y=new Pm(v),ut=new kd(W,Rt),Tt=new wm(W,Ft,ut,Rt),ct=new Lm(W,ut,he,Tt),lt=new Om(W,ct,ut,he),I=new Bm(W,Rt,A),Gt=new Am(Ht),bt=new Zg(v,M,Y,Ft,Rt,Tt,Gt),yt=new u0(v,Ht),Et=new Jg,Pt=new i0(Ft,Rt),ie=new bm(v,M,Y,Mt,lt,u,c),ot=new o0(v,lt,Rt),Qt=new d0(W,he,Rt,Mt),et=new Sm(W,Ft,he,Rt),ht=new Nm(W,Ft,he,Rt),he.programs=bt.programs,v.capabilities=Rt,v.extensions=Ft,v.properties=Ht,v.renderLists=Et,v.shadowMap=ot,v.state=Mt,v.info=he}te();let Jt=new Ia(v,W);this.xr=Jt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let S=Ft.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ft.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(S){S!==void 0&&(K=S,this.setSize(L,N,!1))},this.getSize=function(S){return S.set(L,N)},this.setSize=function(S,z,X=!0){if(Jt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}L=S,N=z,e.width=Math.floor(S*K),e.height=Math.floor(z*K),X===!0&&(e.style.width=S+"px",e.style.height=z+"px"),this.setViewport(0,0,S,z)},this.getDrawingBufferSize=function(S){return S.set(L*K,N*K).floor()},this.setDrawingBufferSize=function(S,z,X){L=S,N=z,K=X,e.width=Math.floor(S*X),e.height=Math.floor(z*X),this.setViewport(0,0,S,z)},this.getCurrentViewport=function(S){return S.copy(b)},this.getViewport=function(S){return S.copy(it)},this.setViewport=function(S,z,X,J){S.isVector4?it.set(S.x,S.y,S.z,S.w):it.set(S,z,X,J),Mt.viewport(b.copy(it).multiplyScalar(K).floor())},this.getScissor=function(S){return S.copy(nt)},this.setScissor=function(S,z,X,J){S.isVector4?nt.set(S.x,S.y,S.z,S.w):nt.set(S,z,X,J),Mt.scissor(F.copy(nt).multiplyScalar(K).floor())},this.getScissorTest=function(){return tt},this.setScissorTest=function(S){Mt.setScissorTest(tt=S)},this.setOpaqueSort=function(S){V=S},this.setTransparentSort=function(S){G=S},this.getClearColor=function(S){return S.copy(ie.getClearColor())},this.setClearColor=function(){ie.setClearColor.apply(ie,arguments)},this.getClearAlpha=function(){return ie.getClearAlpha()},this.setClearAlpha=function(){ie.setClearAlpha.apply(ie,arguments)},this.clear=function(S=!0,z=!0,X=!0){let J=0;if(S){let k=!1;if(C!==null){let wt=C.texture.format;k=wt===ch||wt===ah||wt===oh}if(k){let wt=C.texture.type,Dt=wt===li||wt===si||wt===$a||wt===Ai||wt===sh||wt===rh,Ot=ie.getClearColor(),kt=ie.getClearAlpha(),Xt=Ot.r,Wt=Ot.g,zt=Ot.b;Dt?(m[0]=Xt,m[1]=Wt,m[2]=zt,m[3]=kt,W.clearBufferuiv(W.COLOR,0,m)):(g[0]=Xt,g[1]=Wt,g[2]=zt,g[3]=kt,W.clearBufferiv(W.COLOR,0,g))}else J|=W.COLOR_BUFFER_BIT}z&&(J|=W.DEPTH_BUFFER_BIT),X&&(J|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",gt,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),Et.dispose(),Pt.dispose(),Ht.dispose(),M.dispose(),Y.dispose(),lt.dispose(),Tt.dispose(),Qt.dispose(),bt.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",ve),Jt.removeEventListener("sessionend",le),At&&(At.dispose(),At=null),Ae.stop()};function gt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;let S=he.autoReset,z=ot.enabled,X=ot.autoUpdate,J=ot.needsUpdate,k=ot.type;te(),he.autoReset=S,ot.enabled=z,ot.autoUpdate=X,ot.needsUpdate=J,ot.type=k}function pt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function at(S){let z=S.target;z.removeEventListener("dispose",at),Bt(z)}function Bt(S){Nt(S),Ht.remove(S)}function Nt(S){let z=Ht.get(S).programs;z!==void 0&&(z.forEach(function(X){bt.releaseProgram(X)}),S.isShaderMaterial&&bt.releaseShaderCache(S))}this.renderBufferDirect=function(S,z,X,J,k,wt){z===null&&(z=Lt);let Dt=k.isMesh&&k.matrixWorld.determinant()<0,Ot=gi(S,z,X,J,k);Mt.setMaterial(J,Dt);let kt=X.index,Xt=1;if(J.wireframe===!0){if(kt=ct.getWireframeAttribute(X),kt===void 0)return;Xt=2}let Wt=X.drawRange,zt=X.attributes.position,pe=Wt.start*Xt,ke=(Wt.start+Wt.count)*Xt;wt!==null&&(pe=Math.max(pe,wt.start*Xt),ke=Math.min(ke,(wt.start+wt.count)*Xt)),kt!==null?(pe=Math.max(pe,0),ke=Math.min(ke,kt.count)):zt!=null&&(pe=Math.max(pe,0),ke=Math.min(ke,zt.count));let Se=ke-pe;if(Se<0||Se===1/0)return;Tt.setup(k,J,Ot,X,kt);let je,ce=et;if(kt!==null&&(je=ut.get(kt),ce=ht,ce.setIndex(je)),k.isMesh)J.wireframe===!0?(Mt.setLineWidth(J.wireframeLinewidth*Yt()),ce.setMode(W.LINES)):ce.setMode(W.TRIANGLES);else if(k.isLine){let Kt=J.linewidth;Kt===void 0&&(Kt=1),Mt.setLineWidth(Kt*Yt()),k.isLineSegments?ce.setMode(W.LINES):k.isLineLoop?ce.setMode(W.LINE_LOOP):ce.setMode(W.LINE_STRIP)}else k.isPoints?ce.setMode(W.POINTS):k.isSprite&&ce.setMode(W.TRIANGLES);if(k.isBatchedMesh)ce.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else if(k.isInstancedMesh)ce.renderInstances(pe,Se,k.count);else if(X.isInstancedBufferGeometry){let Kt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Vi=Math.min(X.instanceCount,Kt);ce.renderInstances(pe,Se,Vi)}else ce.render(pe,Se)};function ae(S,z,X){S.transparent===!0&&S.side===zn&&S.forceSinglePass===!1?(S.side=Ze,S.needsUpdate=!0,Oi(S,z,X),S.side=hi,S.needsUpdate=!0,Oi(S,z,X),S.side=zn):Oi(S,z,X)}this.compile=function(S,z,X=null){X===null&&(X=S),p=Pt.get(X),p.init(),y.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),S!==X&&S.traverseVisible(function(k){k.isLight&&k.layers.test(z.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights(v._useLegacyLights);let J=new Set;return S.traverse(function(k){let wt=k.material;if(wt)if(Array.isArray(wt))for(let Dt=0;Dt<wt.length;Dt++){let Ot=wt[Dt];ae(Ot,X,k),J.add(Ot)}else ae(wt,X,k),J.add(wt)}),y.pop(),p=null,J},this.compileAsync=function(S,z,X=null){let J=this.compile(S,z,X);return new Promise(k=>{function wt(){if(J.forEach(function(Dt){Ht.get(Dt).currentProgram.isReady()&&J.delete(Dt)}),J.size===0){k(S);return}setTimeout(wt,10)}Ft.get("KHR_parallel_shader_compile")!==null?wt():setTimeout(wt,10)})};let se=null;function me(S){se&&se(S)}function ve(){Ae.stop()}function le(){Ae.start()}let Ae=new xh;Ae.setAnimationLoop(me),typeof self<"u"&&Ae.setContext(self),this.setAnimationLoop=function(S){se=S,Jt.setAnimationLoop(S),S===null?Ae.stop():Ae.start()},Jt.addEventListener("sessionstart",ve),Jt.addEventListener("sessionend",le),this.render=function(S,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(z),z=Jt.getCamera()),S.isScene===!0&&S.onBeforeRender(v,S,z,C),p=Pt.get(S,y.length),p.init(),y.push(p),_t.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),$.setFromProjectionMatrix(_t),xt=this.localClippingEnabled,rt=Gt.init(this.clippingPlanes,xt),x=Et.get(S,f.length),x.init(),f.push(x),Te(S,z,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(V,G),this.info.render.frame++,rt===!0&&Gt.beginShadows();let X=p.state.shadowsArray;if(ot.render(X,S,z),rt===!0&&Gt.endShadows(),this.info.autoReset===!0&&this.info.reset(),ie.render(x,S),p.setupLights(v._useLegacyLights),z.isArrayCamera){let J=z.cameras;for(let k=0,wt=J.length;k<wt;k++){let Dt=J[k];ir(x,S,Dt,Dt.viewport)}}else ir(x,S,z);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(v,S,z),Tt.resetDefaultState(),B=-1,w=null,y.pop(),y.length>0?p=y[y.length-1]:p=null,f.pop(),f.length>0?x=f[f.length-1]:x=null};function Te(S,z,X,J){if(S.visible===!1)return;if(S.layers.test(z.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(z);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){J&&Vt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(_t);let Dt=lt.update(S),Ot=S.material;Ot.visible&&x.push(S,Dt,Ot,X,Vt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){let Dt=lt.update(S),Ot=S.material;if(J&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Vt.copy(S.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Vt.copy(Dt.boundingSphere.center)),Vt.applyMatrix4(S.matrixWorld).applyMatrix4(_t)),Array.isArray(Ot)){let kt=Dt.groups;for(let Xt=0,Wt=kt.length;Xt<Wt;Xt++){let zt=kt[Xt],pe=Ot[zt.materialIndex];pe&&pe.visible&&x.push(S,Dt,pe,X,Vt.z,zt)}}else Ot.visible&&x.push(S,Dt,Ot,X,Vt.z,null)}}let wt=S.children;for(let Dt=0,Ot=wt.length;Dt<Ot;Dt++)Te(wt[Dt],z,X,J)}function ir(S,z,X,J){let k=S.opaque,wt=S.transmissive,Dt=S.transparent;p.setupLightsView(X),rt===!0&&Gt.setGlobalState(v.clippingPlanes,X),wt.length>0&&Ts(k,wt,z,X),J&&Mt.viewport(b.copy(J)),k.length>0&&Rn(k,z,X),wt.length>0&&Rn(wt,z,X),Dt.length>0&&Rn(Dt,z,X),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function Ts(S,z,X,J){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;let wt=Rt.isWebGL2;At===null&&(At=new Hn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")?ks:li,minFilter:Vs,samples:wt?4:0})),v.getDrawingBufferSize(It),wt?At.setSize(It.x,It.y):At.setSize(zr(It.x),zr(It.y));let Dt=v.getRenderTarget();v.setRenderTarget(At),v.getClearColor(O),P=v.getClearAlpha(),P<1&&v.setClearColor(16777215,.5),v.clear();let Ot=v.toneMapping;v.toneMapping=ci,Rn(S,X,J),A.updateMultisampleRenderTarget(At),A.updateRenderTargetMipmap(At);let kt=!1;for(let Xt=0,Wt=z.length;Xt<Wt;Xt++){let zt=z[Xt],pe=zt.object,ke=zt.geometry,Se=zt.material,je=zt.group;if(Se.side===zn&&pe.layers.test(J.layers)){let ce=Se.side;Se.side=Ze,Se.needsUpdate=!0,Bi(pe,X,J,ke,Se,je),Se.side=ce,Se.needsUpdate=!0,kt=!0}}kt===!0&&(A.updateMultisampleRenderTarget(At),A.updateRenderTargetMipmap(At)),v.setRenderTarget(Dt),v.setClearColor(O,P),v.toneMapping=Ot}function Rn(S,z,X){let J=z.isScene===!0?z.overrideMaterial:null;for(let k=0,wt=S.length;k<wt;k++){let Dt=S[k],Ot=Dt.object,kt=Dt.geometry,Xt=J===null?Dt.material:J,Wt=Dt.group;Ot.layers.test(X.layers)&&Bi(Ot,z,X,kt,Xt,Wt)}}function Bi(S,z,X,J,k,wt){S.onBeforeRender(v,z,X,J,k,wt),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),k.onBeforeRender(v,z,X,J,S,wt),k.transparent===!0&&k.side===zn&&k.forceSinglePass===!1?(k.side=Ze,k.needsUpdate=!0,v.renderBufferDirect(X,z,J,k,S,wt),k.side=hi,k.needsUpdate=!0,v.renderBufferDirect(X,z,J,k,S,wt),k.side=zn):v.renderBufferDirect(X,z,J,k,S,wt),S.onAfterRender(v,z,X,J,k,wt)}function Oi(S,z,X){z.isScene!==!0&&(z=Lt);let J=Ht.get(S),k=p.state.lights,wt=p.state.shadowsArray,Dt=k.state.version,Ot=bt.getParameters(S,k.state,wt,z,X),kt=bt.getProgramCacheKey(Ot),Xt=J.programs;J.environment=S.isMeshStandardMaterial?z.environment:null,J.fog=z.fog,J.envMap=(S.isMeshStandardMaterial?Y:M).get(S.envMap||J.environment),Xt===void 0&&(S.addEventListener("dispose",at),Xt=new Map,J.programs=Xt);let Wt=Xt.get(kt);if(Wt!==void 0){if(J.currentProgram===Wt&&J.lightsStateVersion===Dt)return Cs(S,Ot),Wt}else Ot.uniforms=bt.getUniforms(S),S.onBuild(X,Ot,v),S.onBeforeCompile(Ot,v),Wt=bt.acquireProgram(Ot,kt),Xt.set(kt,Wt),J.uniforms=Ot.uniforms;let zt=J.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(zt.clippingPlanes=Gt.uniform),Cs(S,Ot),J.needsLights=ln(S),J.lightsStateVersion=Dt,J.needsLights&&(zt.ambientLightColor.value=k.state.ambient,zt.lightProbe.value=k.state.probe,zt.directionalLights.value=k.state.directional,zt.directionalLightShadows.value=k.state.directionalShadow,zt.spotLights.value=k.state.spot,zt.spotLightShadows.value=k.state.spotShadow,zt.rectAreaLights.value=k.state.rectArea,zt.ltc_1.value=k.state.rectAreaLTC1,zt.ltc_2.value=k.state.rectAreaLTC2,zt.pointLights.value=k.state.point,zt.pointLightShadows.value=k.state.pointShadow,zt.hemisphereLights.value=k.state.hemi,zt.directionalShadowMap.value=k.state.directionalShadowMap,zt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,zt.spotShadowMap.value=k.state.spotShadowMap,zt.spotLightMatrix.value=k.state.spotLightMatrix,zt.spotLightMap.value=k.state.spotLightMap,zt.pointShadowMap.value=k.state.pointShadowMap,zt.pointShadowMatrix.value=k.state.pointShadowMatrix),J.currentProgram=Wt,J.uniformsList=null,Wt}function zi(S){if(S.uniformsList===null){let z=S.currentProgram.getUniforms();S.uniformsList=us.seqWithValue(z.seq,S.uniforms)}return S.uniformsList}function Cs(S,z){let X=Ht.get(S);X.outputColorSpace=z.outputColorSpace,X.batching=z.batching,X.instancing=z.instancing,X.instancingColor=z.instancingColor,X.skinning=z.skinning,X.morphTargets=z.morphTargets,X.morphNormals=z.morphNormals,X.morphColors=z.morphColors,X.morphTargetsCount=z.morphTargetsCount,X.numClippingPlanes=z.numClippingPlanes,X.numIntersection=z.numClipIntersection,X.vertexAlphas=z.vertexAlphas,X.vertexTangents=z.vertexTangents,X.toneMapping=z.toneMapping}function gi(S,z,X,J,k){z.isScene!==!0&&(z=Lt),A.resetTextureUnits();let wt=z.fog,Dt=J.isMeshStandardMaterial?z.environment:null,Ot=C===null?v.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:kn,kt=(J.isMeshStandardMaterial?Y:M).get(J.envMap||Dt),Xt=J.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Wt=!!X.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),zt=!!X.morphAttributes.position,pe=!!X.morphAttributes.normal,ke=!!X.morphAttributes.color,Se=ci;J.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(Se=v.toneMapping);let je=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ce=je!==void 0?je.length:0,Kt=Ht.get(J),Vi=p.state.lights;if(rt===!0&&(xt===!0||S!==w)){let q=S===w&&J.id===B;Gt.setState(J,S,q)}let ge=!1;J.version===Kt.__version?(Kt.needsLights&&Kt.lightsStateVersion!==Vi.state.version||Kt.outputColorSpace!==Ot||k.isBatchedMesh&&Kt.batching===!1||!k.isBatchedMesh&&Kt.batching===!0||k.isInstancedMesh&&Kt.instancing===!1||!k.isInstancedMesh&&Kt.instancing===!0||k.isSkinnedMesh&&Kt.skinning===!1||!k.isSkinnedMesh&&Kt.skinning===!0||k.isInstancedMesh&&Kt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Kt.instancingColor===!1&&k.instanceColor!==null||Kt.envMap!==kt||J.fog===!0&&Kt.fog!==wt||Kt.numClippingPlanes!==void 0&&(Kt.numClippingPlanes!==Gt.numPlanes||Kt.numIntersection!==Gt.numIntersection)||Kt.vertexAlphas!==Xt||Kt.vertexTangents!==Wt||Kt.morphTargets!==zt||Kt.morphNormals!==pe||Kt.morphColors!==ke||Kt.toneMapping!==Se||Rt.isWebGL2===!0&&Kt.morphTargetsCount!==ce)&&(ge=!0):(ge=!0,Kt.__version=J.version);let hn=Kt.currentProgram;ge===!0&&(hn=Oi(J,z,k));let xi=!1,Jn=!1,Rs=!1,Ee=hn.getUniforms(),Pn=Kt.uniforms;if(Mt.useProgram(hn.program)&&(xi=!0,Jn=!0,Rs=!0),J.id!==B&&(B=J.id,Jn=!0),xi||w!==S){Ee.setValue(W,"projectionMatrix",S.projectionMatrix),Ee.setValue(W,"viewMatrix",S.matrixWorldInverse);let q=Ee.map.cameraPosition;q!==void 0&&q.setValue(W,Vt.setFromMatrixPosition(S.matrixWorld)),Rt.logarithmicDepthBuffer&&Ee.setValue(W,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Ee.setValue(W,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,Jn=!0,Rs=!0)}if(k.isSkinnedMesh){Ee.setOptional(W,k,"bindMatrix"),Ee.setOptional(W,k,"bindMatrixInverse");let q=k.skeleton;q&&(Rt.floatVertexTextures?(q.boneTexture===null&&q.computeBoneTexture(),Ee.setValue(W,"boneTexture",q.boneTexture,A)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}k.isBatchedMesh&&(Ee.setOptional(W,k,"batchingTexture"),Ee.setValue(W,"batchingTexture",k._matricesTexture,A));let Ps=X.morphAttributes;if((Ps.position!==void 0||Ps.normal!==void 0||Ps.color!==void 0&&Rt.isWebGL2===!0)&&I.update(k,X,hn),(Jn||Kt.receiveShadow!==k.receiveShadow)&&(Kt.receiveShadow=k.receiveShadow,Ee.setValue(W,"receiveShadow",k.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Pn.envMap.value=kt,Pn.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),Jn&&(Ee.setValue(W,"toneMappingExposure",v.toneMappingExposure),Kt.needsLights&&jn(Pn,Rs),wt&&J.fog===!0&&yt.refreshFogUniforms(Pn,wt),yt.refreshMaterialUniforms(Pn,J,K,N,At),us.upload(W,zi(Kt),Pn,A)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(us.upload(W,zi(Kt),Pn,A),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Ee.setValue(W,"center",k.center),Ee.setValue(W,"modelViewMatrix",k.modelViewMatrix),Ee.setValue(W,"normalMatrix",k.normalMatrix),Ee.setValue(W,"modelMatrix",k.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let q=J.uniformsGroups;for(let j=0,Q=q.length;j<Q;j++)if(Rt.isWebGL2){let H=q[j];Qt.update(H,hn),Qt.bind(H,hn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return hn}function jn(S,z){S.ambientLightColor.needsUpdate=z,S.lightProbe.needsUpdate=z,S.directionalLights.needsUpdate=z,S.directionalLightShadows.needsUpdate=z,S.pointLights.needsUpdate=z,S.pointLightShadows.needsUpdate=z,S.spotLights.needsUpdate=z,S.spotLightShadows.needsUpdate=z,S.rectAreaLights.needsUpdate=z,S.hemisphereLights.needsUpdate=z}function ln(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,z,X){Ht.get(S.texture).__webglTexture=z,Ht.get(S.depthTexture).__webglTexture=X;let J=Ht.get(S);J.__hasExternalTextures=!0,J.__hasExternalTextures&&(J.__autoAllocateDepthBuffer=X===void 0,J.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(S,z){let X=Ht.get(S);X.__webglFramebuffer=z,X.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(S,z=0,X=0){C=S,R=z,T=X;let J=!0,k=null,wt=!1,Dt=!1;if(S){let kt=Ht.get(S);kt.__useDefaultFramebuffer!==void 0?(Mt.bindFramebuffer(W.FRAMEBUFFER,null),J=!1):kt.__webglFramebuffer===void 0?A.setupRenderTarget(S):kt.__hasExternalTextures&&A.rebindTextures(S,Ht.get(S.texture).__webglTexture,Ht.get(S.depthTexture).__webglTexture);let Xt=S.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Dt=!0);let Wt=Ht.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Wt[z])?k=Wt[z][X]:k=Wt[z],wt=!0):Rt.isWebGL2&&S.samples>0&&A.useMultisampledRTT(S)===!1?k=Ht.get(S).__webglMultisampledFramebuffer:Array.isArray(Wt)?k=Wt[X]:k=Wt,b.copy(S.viewport),F.copy(S.scissor),Z=S.scissorTest}else b.copy(it).multiplyScalar(K).floor(),F.copy(nt).multiplyScalar(K).floor(),Z=tt;if(Mt.bindFramebuffer(W.FRAMEBUFFER,k)&&Rt.drawBuffers&&J&&Mt.drawBuffers(S,k),Mt.viewport(b),Mt.scissor(F),Mt.setScissorTest(Z),wt){let kt=Ht.get(S.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+z,kt.__webglTexture,X)}else if(Dt){let kt=Ht.get(S.texture),Xt=z||0;W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,kt.__webglTexture,X||0,Xt)}B=-1},this.readRenderTargetPixels=function(S,z,X,J,k,wt,Dt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ot=Ht.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ot=Ot[Dt]),Ot){Mt.bindFramebuffer(W.FRAMEBUFFER,Ot);try{let kt=S.texture,Xt=kt.format,Wt=kt.type;if(Xt!==xn&&st.convert(Xt)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let zt=Wt===ks&&(Ft.has("EXT_color_buffer_half_float")||Rt.isWebGL2&&Ft.has("EXT_color_buffer_float"));if(Wt!==li&&st.convert(Wt)!==W.getParameter(W.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Wt===ri&&(Rt.isWebGL2||Ft.has("OES_texture_float")||Ft.has("WEBGL_color_buffer_float")))&&!zt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=S.width-J&&X>=0&&X<=S.height-k&&W.readPixels(z,X,J,k,st.convert(Xt),st.convert(Wt),wt)}finally{let kt=C!==null?Ht.get(C).__webglFramebuffer:null;Mt.bindFramebuffer(W.FRAMEBUFFER,kt)}}},this.copyFramebufferToTexture=function(S,z,X=0){let J=Math.pow(2,-X),k=Math.floor(z.image.width*J),wt=Math.floor(z.image.height*J);A.setTexture2D(z,0),W.copyTexSubImage2D(W.TEXTURE_2D,X,0,0,S.x,S.y,k,wt),Mt.unbindTexture()},this.copyTextureToTexture=function(S,z,X,J=0){let k=z.image.width,wt=z.image.height,Dt=st.convert(X.format),Ot=st.convert(X.type);A.setTexture2D(X,0),W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,X.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,X.unpackAlignment),z.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,J,S.x,S.y,k,wt,Dt,Ot,z.image.data):z.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,J,S.x,S.y,z.mipmaps[0].width,z.mipmaps[0].height,Dt,z.mipmaps[0].data):W.texSubImage2D(W.TEXTURE_2D,J,S.x,S.y,Dt,Ot,z.image),J===0&&X.generateMipmaps&&W.generateMipmap(W.TEXTURE_2D),Mt.unbindTexture()},this.copyTextureToTexture3D=function(S,z,X,J,k=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let wt=S.max.x-S.min.x+1,Dt=S.max.y-S.min.y+1,Ot=S.max.z-S.min.z+1,kt=st.convert(J.format),Xt=st.convert(J.type),Wt;if(J.isData3DTexture)A.setTexture3D(J,0),Wt=W.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)A.setTexture2DArray(J,0),Wt=W.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}W.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,J.flipY),W.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),W.pixelStorei(W.UNPACK_ALIGNMENT,J.unpackAlignment);let zt=W.getParameter(W.UNPACK_ROW_LENGTH),pe=W.getParameter(W.UNPACK_IMAGE_HEIGHT),ke=W.getParameter(W.UNPACK_SKIP_PIXELS),Se=W.getParameter(W.UNPACK_SKIP_ROWS),je=W.getParameter(W.UNPACK_SKIP_IMAGES),ce=X.isCompressedTexture?X.mipmaps[k]:X.image;W.pixelStorei(W.UNPACK_ROW_LENGTH,ce.width),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,ce.height),W.pixelStorei(W.UNPACK_SKIP_PIXELS,S.min.x),W.pixelStorei(W.UNPACK_SKIP_ROWS,S.min.y),W.pixelStorei(W.UNPACK_SKIP_IMAGES,S.min.z),X.isDataTexture||X.isData3DTexture?W.texSubImage3D(Wt,k,z.x,z.y,z.z,wt,Dt,Ot,kt,Xt,ce.data):X.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),W.compressedTexSubImage3D(Wt,k,z.x,z.y,z.z,wt,Dt,Ot,kt,ce.data)):W.texSubImage3D(Wt,k,z.x,z.y,z.z,wt,Dt,Ot,kt,Xt,ce),W.pixelStorei(W.UNPACK_ROW_LENGTH,zt),W.pixelStorei(W.UNPACK_IMAGE_HEIGHT,pe),W.pixelStorei(W.UNPACK_SKIP_PIXELS,ke),W.pixelStorei(W.UNPACK_SKIP_ROWS,Se),W.pixelStorei(W.UNPACK_SKIP_IMAGES,je),k===0&&J.generateMipmaps&&W.generateMipmap(Wt),Mt.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?A.setTextureCube(S,0):S.isData3DTexture?A.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?A.setTexture2DArray(S,0):A.setTexture2D(S,0),Mt.unbindTexture()},this.resetState=function(){R=0,T=0,C=null,Mt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===ja?"display-p3":"srgb",e.unpackColorSpace=fe.workingColorSpace===ho?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===Pe?Ci:hh}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ci?Pe:kn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},La=class extends qs{};La.prototype.isWebGL1Renderer=!0;var Qr=class r{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new r(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var to=class extends Ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var eo=class extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xl=new D,Yl=new D,Zl=new Re,oa=new gs,Tr=new ms,Na=class extends Ve{constructor(t=new an,e=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let i=1,s=e.count;i<s;i++)Xl.fromBufferAttribute(e,i-1),Yl.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Xl.distanceTo(Yl);t.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,s=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(i),Tr.radius+=s,t.ray.intersectsSphere(Tr)===!1)return;Zl.copy(i).invert(),oa.copy(t.ray).applyMatrix4(Zl);let o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=new D,h=new D,d=new D,u=new D,m=this.isLineSegments?2:1,g=n.index,p=n.attributes.position;if(g!==null){let f=Math.max(0,a.start),y=Math.min(g.count,a.start+a.count);for(let v=f,E=y-1;v<E;v+=m){let R=g.getX(v),T=g.getX(v+1);if(l.fromBufferAttribute(p,R),h.fromBufferAttribute(p,T),oa.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let B=t.ray.origin.distanceTo(u);B<t.near||B>t.far||e.push({distance:B,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let f=Math.max(0,a.start),y=Math.min(p.count,a.start+a.count);for(let v=f,E=y-1;v<E;v+=m){if(l.fromBufferAttribute(p,v),h.fromBufferAttribute(p,v+1),oa.distanceSqToSegment(l,h,u,d)>c)continue;u.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(u);T<t.near||T>t.far||e.push({distance:T,point:d.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=i.length;s<a;s++){let o=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}},$l=new D,jl=new D,Xs=class extends Na{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let i=0,s=e.count;i<s;i+=2)$l.fromBufferAttribute(e,i),jl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+$l.distanceTo(jl);t.setAttribute("lineDistance",new Fe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var no=class extends on{constructor(t,e,n,i,s,a,o,c,l){super(t,e,n,i,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cr=new D,Rr=new D,aa=new D,Pr=new Ei,io=class extends an{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let i=Math.pow(10,4),s=Math.cos(ls*e),a=t.getIndex(),o=t.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u={},m=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:x,b:p,c:f}=Pr;if(x.fromBufferAttribute(o,l[0]),p.fromBufferAttribute(o,l[1]),f.fromBufferAttribute(o,l[2]),Pr.getNormal(aa),d[0]=`${Math.round(x.x*i)},${Math.round(x.y*i)},${Math.round(x.z*i)}`,d[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,d[2]=`${Math.round(f.x*i)},${Math.round(f.y*i)},${Math.round(f.z*i)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let y=0;y<3;y++){let v=(y+1)%3,E=d[y],R=d[v],T=Pr[h[y]],C=Pr[h[v]],B=`${E}_${R}`,w=`${R}_${E}`;w in u&&u[w]?(aa.dot(u[w].normal)<=s&&(m.push(T.x,T.y,T.z),m.push(C.x,C.y,C.z)),u[w]=null):B in u||(u[B]={index0:l[y],index1:l[v],normal:aa.clone()})}}for(let g in u)if(u[g]){let{index0:x,index1:p}=u[g];Cr.fromBufferAttribute(o,x),Rr.fromBufferAttribute(o,p),m.push(Cr.x,Cr.y,Cr.z),m.push(Rr.x,Rr.y,Rr.z)}this.setAttribute("position",new Fe(m,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}};var vn=class extends ui{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=uh,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ys=class extends vn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ue(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function Ir(r,t,e){return!r||!e&&r.constructor===t?r:typeof t.BYTES_PER_ELEMENT=="number"?new t(r):Array.prototype.slice.call(r)}function f0(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}var vs=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],s=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(s=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=s)){let o=e[1];t<o&&(n=2,s=o);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=s,s=e[--n-1],t>=s)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,i)}return this.interpolate_(n,s,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,s=t*i;for(let a=0;a!==i;++a)e[a]=n[s+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Da=class extends vs{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nl,endingEnd:nl}}intervalChanged_(t,e,n){let i=this.parameterPositions,s=t-2,a=t+1,o=i[s],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case il:s=t,o=2*e-n;break;case sl:s=i.length-2,o=e+i[s]-i[s+1];break;default:s=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case il:a=t,c=2*n-e;break;case sl:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,m=this._weightNext,g=(n-e)/(i-e),x=g*g,p=x*g,f=-u*p+2*u*x-u*g,y=(1+u)*p+(-1.5-2*u)*x+(-.5+u)*g+1,v=(-1-m)*p+(1.5+m)*x+.5*g,E=m*p-m*x;for(let R=0;R!==o;++R)s[R]=f*a[h+R]+y*a[l+R]+v*a[c+R]+E*a[d+R];return s}},Ua=class extends vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),d=1-h;for(let u=0;u!==o;++u)s[u]=a[l+u]*d+a[c+u]*h;return s}},Fa=class extends vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},_n=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ir(e,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ir(t.times,Array),values:Ir(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Da(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Nr:e=this.InterpolantFactoryMethodDiscrete;break;case Dr:e=this.InterpolantFactoryMethodLinear;break;case Bo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Nr;case this.InterpolantFactoryMethodLinear:return Dr;case this.InterpolantFactoryMethodSmooth:return Bo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,s=0,a=i-1;for(;s!==i&&n[s]<t;)++s;for(;a!==-1&&n[a]>e;)--a;if(++a,s!==0||a!==i){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=n.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&f0(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Bo,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{let d=o*n,u=d-n,m=d+n;for(let g=0;g!==n;++g){let x=e[d+g];if(x!==e[u+g]||x!==e[m+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,u=a*n;for(let m=0;m!==n;++m)e[u+m]=e[d+m]}++a}}if(s>0){t[a]=t[s];for(let o=s*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Dr;var Pi=class extends _n{};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Nr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ba=class extends _n{};Ba.prototype.ValueTypeName="color";var Oa=class extends _n{};Oa.prototype.ValueTypeName="number";var za=class extends vs{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let h=l+o;l!==h;l+=4)yn.slerpFlat(s,0,a,l-o,a,l,c);return s}},Zs=class extends _n{InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}};Zs.prototype.ValueTypeName="quaternion";Zs.prototype.DefaultInterpolation=Dr;Zs.prototype.InterpolantFactoryMethodSmooth=void 0;var Ii=class extends _n{};Ii.prototype.ValueTypeName="string";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Nr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Va=class extends _n{};Va.prototype.ValueTypeName="vector";var ka=class{constructor(t,e,n){let i=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,s===!1&&i.onStart!==void 0&&i.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){let m=l[d],g=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return g}return null}}},p0=new ka,Ha=class{constructor(t){this.manager=t!==void 0?t:p0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,s){n.load(t,i,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ha.DEFAULT_MATERIAL_NAME="__DEFAULT";var _s=class extends Ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},so=class extends _s{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ca=new Re,Jl=new D,Kl=new D,ro=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new Re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gs,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jl),Kl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kl),e.updateMatrixWorld(),ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ca),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ql=new Re,Fs=new D,la=new D,Ga=class extends ro{constructor(){super(new ze(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new be(2,1,1,1),new be(0,1,1,1),new be(3,1,1,1),new be(1,1,1,1),new be(3,0,1,1),new be(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,i=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Fs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Fs),la.copy(n.position),la.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(la),n.updateMatrixWorld(),i.makeTranslation(-Fs.x,-Fs.y,-Fs.z),Ql.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ql)}},$s=class extends _s{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ga}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Wa=class extends ro{constructor(){super(new jr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},oo=class extends _s{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ve.DEFAULT_UP),this.updateMatrix(),this.target=new Ve,this.shadow=new Wa}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}},ao=class extends _s{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}};var Qa="\\[\\]\\.:\\/",m0=new RegExp("["+Qa+"]","g"),tc="[^"+Qa+"]",g0="[^"+Qa.replace("\\.","")+"]",x0=/((?:WC+[\/:])*)/.source.replace("WC",tc),y0=/(WCOD+)?/.source.replace("WCOD",g0),v0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tc),_0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tc),M0=new RegExp("^"+x0+y0+v0+_0+"$"),b0=["material","materials","bones","map"],qa=class{constructor(t,e,n){let i=n||Me.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=n.length;i!==s;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Me=class r{constructor(t,e,n){this.path=e,this.parsedPath=n||r.parseTrackName(e),this.node=r.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new r.Composite(t,e,n):new r(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(m0,"")}static parseTrackName(t){let e=M0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=n.nodeName.substring(i+1);b0.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,s=n.length;i!==s;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,s=e.propertyIndex;if(t||(t=r.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Me.Composite=qa;Me.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Me.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Me.prototype.GetterByBindingType=[Me.prototype._getValue_direct,Me.prototype._getValue_array,Me.prototype._getValue_arrayElement,Me.prototype._getValue_toArray];Me.prototype.SetterByBindingTypeAndVersioning=[[Me.prototype._setValue_direct,Me.prototype._setValue_direct_setNeedsUpdate,Me.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_array,Me.prototype._setValue_array_setNeedsUpdate,Me.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_arrayElement,Me.prototype._setValue_arrayElement_setNeedsUpdate,Me.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Me.prototype._setValue_fromArray,Me.prototype._setValue_fromArray_setNeedsUpdate,Me.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var nv=new Float32Array(1);var js=class{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ue(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var co=class extends Xs{constructor(t=10,e=10,n=4473924,i=8947848){n=new $t(n),i=new $t(i);let s=e/2,a=t/e,o=t/2,c=[],l=[];for(let u=0,m=0,g=-o;u<=e;u++,g+=a){c.push(-o,0,g,o,0,g),c.push(g,0,-o,g,0,o);let x=u===s?n:i;x.toArray(l,m),m+=3,x.toArray(l,m),m+=3,x.toArray(l,m),m+=3,x.toArray(l,m),m+=3}let h=new an;h.setAttribute("position",new Fe(c,3)),h.setAttribute("color",new Fe(l,3));let d=new eo({vertexColors:!0,toneMapped:!1});super(h,d),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Xa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Xa);var wh={type:"change"},ec={type:"start"},Sh={type:"end"},fo=new gs,Eh=new mn,S0=Math.cos(70*fh.DEG2RAD),po=class extends wn{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new D,this.cursor=new D,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Li.ROTATE,MIDDLE:Li.DOLLY,RIGHT:Li.PAN},this.touches={ONE:Ni.ROTATE,TWO:Ni.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(I){I.addEventListener("keydown",lt),this._domElementKeyEvents=I},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",lt),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(wh),n.update(),s=i.NONE},this.update=function(){let I=new D,et=new yn().setFromUnitVectors(t.up,new D(0,1,0)),ht=et.clone().invert(),st=new D,Tt=new yn,Qt=new D,te=2*Math.PI;return function(gt=null){let U=n.object.position;I.copy(U).sub(n.target),I.applyQuaternion(et),o.setFromVector3(I),n.autoRotate&&s===i.NONE&&F(w(gt)),n.enableDamping?(o.theta+=c.theta*n.dampingFactor,o.phi+=c.phi*n.dampingFactor):(o.theta+=c.theta,o.phi+=c.phi);let pt=n.minAzimuthAngle,at=n.maxAzimuthAngle;isFinite(pt)&&isFinite(at)&&(pt<-Math.PI?pt+=te:pt>Math.PI&&(pt-=te),at<-Math.PI?at+=te:at>Math.PI&&(at-=te),pt<=at?o.theta=Math.max(pt,Math.min(at,o.theta)):o.theta=o.theta>(pt+at)/2?Math.max(pt,o.theta):Math.min(at,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(h,n.dampingFactor):n.target.add(h),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&T||n.object.isOrthographicCamera?o.radius=G(o.radius):o.radius=G(o.radius*l),I.setFromSpherical(o),I.applyQuaternion(ht),U.copy(n.target).add(I),n.object.lookAt(n.target),n.enableDamping===!0?(c.theta*=1-n.dampingFactor,c.phi*=1-n.dampingFactor,h.multiplyScalar(1-n.dampingFactor)):(c.set(0,0,0),h.set(0,0,0));let Bt=!1;if(n.zoomToCursor&&T){let Nt=null;if(n.object.isPerspectiveCamera){let ae=I.length();Nt=G(ae*l);let se=ae-Nt;n.object.position.addScaledVector(E,se),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let ae=new D(R.x,R.y,0);ae.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),Bt=!0;let se=new D(R.x,R.y,0);se.unproject(n.object),n.object.position.sub(se).add(ae),n.object.updateMatrixWorld(),Nt=I.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),n.zoomToCursor=!1;Nt!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(Nt).add(n.object.position):(fo.origin.copy(n.object.position),fo.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(fo.direction))<S0?t.lookAt(n.target):(Eh.setFromNormalAndCoplanarPoint(n.object.up,n.target),fo.intersectPlane(Eh,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/l)),n.object.updateProjectionMatrix(),Bt=!0);return l=1,T=!1,Bt||st.distanceToSquared(n.object.position)>a||8*(1-Tt.dot(n.object.quaternion))>a||Qt.distanceToSquared(n.target)>0?(n.dispatchEvent(wh),st.copy(n.object.position),Tt.copy(n.object.quaternion),Qt.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",Et),n.domElement.removeEventListener("pointerdown",Ht),n.domElement.removeEventListener("pointercancel",M),n.domElement.removeEventListener("wheel",ct),n.domElement.removeEventListener("pointermove",A),n.domElement.removeEventListener("pointerup",M),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener("keydown",lt),n._domElementKeyEvents=null)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},s=i.NONE,a=1e-6,o=new js,c=new js,l=1,h=new D,d=new qt,u=new qt,m=new qt,g=new qt,x=new qt,p=new qt,f=new qt,y=new qt,v=new qt,E=new D,R=new qt,T=!1,C=[],B={};function w(I){return I!==null?2*Math.PI/60*n.autoRotateSpeed*I:2*Math.PI/60/60*n.autoRotateSpeed}function b(I){let et=Math.abs(I)/(100*(window.devicePixelRatio|0));return Math.pow(.95,n.zoomSpeed*et)}function F(I){c.theta-=I}function Z(I){c.phi-=I}let O=function(){let I=new D;return function(ht,st){I.setFromMatrixColumn(st,0),I.multiplyScalar(-ht),h.add(I)}}(),P=function(){let I=new D;return function(ht,st){n.screenSpacePanning===!0?I.setFromMatrixColumn(st,1):(I.setFromMatrixColumn(st,0),I.crossVectors(n.object.up,I)),I.multiplyScalar(ht),h.add(I)}}(),L=function(){let I=new D;return function(ht,st){let Tt=n.domElement;if(n.object.isPerspectiveCamera){let Qt=n.object.position;I.copy(Qt).sub(n.target);let te=I.length();te*=Math.tan(n.object.fov/2*Math.PI/180),O(2*ht*te/Tt.clientHeight,n.object.matrix),P(2*st*te/Tt.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(O(ht*(n.object.right-n.object.left)/n.object.zoom/Tt.clientWidth,n.object.matrix),P(st*(n.object.top-n.object.bottom)/n.object.zoom/Tt.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function N(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l/=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function K(I){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?l*=I:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function V(I,et){if(!n.zoomToCursor)return;T=!0;let ht=n.domElement.getBoundingClientRect(),st=I-ht.left,Tt=et-ht.top,Qt=ht.width,te=ht.height;R.x=st/Qt*2-1,R.y=-(Tt/te)*2+1,E.set(R.x,R.y,1).unproject(n.object).sub(n.object.position).normalize()}function G(I){return Math.max(n.minDistance,Math.min(n.maxDistance,I))}function it(I){d.set(I.clientX,I.clientY)}function nt(I){V(I.clientX,I.clientX),f.set(I.clientX,I.clientY)}function tt(I){g.set(I.clientX,I.clientY)}function $(I){u.set(I.clientX,I.clientY),m.subVectors(u,d).multiplyScalar(n.rotateSpeed);let et=n.domElement;F(2*Math.PI*m.x/et.clientHeight),Z(2*Math.PI*m.y/et.clientHeight),d.copy(u),n.update()}function rt(I){y.set(I.clientX,I.clientY),v.subVectors(y,f),v.y>0?N(b(v.y)):v.y<0&&K(b(v.y)),f.copy(y),n.update()}function xt(I){x.set(I.clientX,I.clientY),p.subVectors(x,g).multiplyScalar(n.panSpeed),L(p.x,p.y),g.copy(x),n.update()}function At(I){V(I.clientX,I.clientY),I.deltaY<0?K(b(I.deltaY)):I.deltaY>0&&N(b(I.deltaY)),n.update()}function _t(I){let et=!1;switch(I.code){case n.keys.UP:I.ctrlKey||I.metaKey||I.shiftKey?Z(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):L(0,n.keyPanSpeed),et=!0;break;case n.keys.BOTTOM:I.ctrlKey||I.metaKey||I.shiftKey?Z(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):L(0,-n.keyPanSpeed),et=!0;break;case n.keys.LEFT:I.ctrlKey||I.metaKey||I.shiftKey?F(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):L(n.keyPanSpeed,0),et=!0;break;case n.keys.RIGHT:I.ctrlKey||I.metaKey||I.shiftKey?F(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):L(-n.keyPanSpeed,0),et=!0;break}et&&(I.preventDefault(),n.update())}function It(I){if(C.length===1)d.set(I.pageX,I.pageY);else{let et=ie(I),ht=.5*(I.pageX+et.x),st=.5*(I.pageY+et.y);d.set(ht,st)}}function Vt(I){if(C.length===1)g.set(I.pageX,I.pageY);else{let et=ie(I),ht=.5*(I.pageX+et.x),st=.5*(I.pageY+et.y);g.set(ht,st)}}function Lt(I){let et=ie(I),ht=I.pageX-et.x,st=I.pageY-et.y,Tt=Math.sqrt(ht*ht+st*st);f.set(0,Tt)}function Yt(I){n.enableZoom&&Lt(I),n.enablePan&&Vt(I)}function W(I){n.enableZoom&&Lt(I),n.enableRotate&&It(I)}function we(I){if(C.length==1)u.set(I.pageX,I.pageY);else{let ht=ie(I),st=.5*(I.pageX+ht.x),Tt=.5*(I.pageY+ht.y);u.set(st,Tt)}m.subVectors(u,d).multiplyScalar(n.rotateSpeed);let et=n.domElement;F(2*Math.PI*m.x/et.clientHeight),Z(2*Math.PI*m.y/et.clientHeight),d.copy(u)}function Ft(I){if(C.length===1)x.set(I.pageX,I.pageY);else{let et=ie(I),ht=.5*(I.pageX+et.x),st=.5*(I.pageY+et.y);x.set(ht,st)}p.subVectors(x,g).multiplyScalar(n.panSpeed),L(p.x,p.y),g.copy(x)}function Rt(I){let et=ie(I),ht=I.pageX-et.x,st=I.pageY-et.y,Tt=Math.sqrt(ht*ht+st*st);y.set(0,Tt),v.set(0,Math.pow(y.y/f.y,n.zoomSpeed)),N(v.y),f.copy(y);let Qt=(I.pageX+et.x)*.5,te=(I.pageY+et.y)*.5;V(Qt,te)}function Mt(I){n.enableZoom&&Rt(I),n.enablePan&&Ft(I)}function he(I){n.enableZoom&&Rt(I),n.enableRotate&&we(I)}function Ht(I){n.enabled!==!1&&(C.length===0&&(n.domElement.setPointerCapture(I.pointerId),n.domElement.addEventListener("pointermove",A),n.domElement.addEventListener("pointerup",M)),Pt(I),I.pointerType==="touch"?bt(I):Y(I))}function A(I){n.enabled!==!1&&(I.pointerType==="touch"?yt(I):ut(I))}function M(I){Gt(I),C.length===0&&(n.domElement.releasePointerCapture(I.pointerId),n.domElement.removeEventListener("pointermove",A),n.domElement.removeEventListener("pointerup",M)),n.dispatchEvent(Sh),s=i.NONE}function Y(I){let et;switch(I.button){case 0:et=n.mouseButtons.LEFT;break;case 1:et=n.mouseButtons.MIDDLE;break;case 2:et=n.mouseButtons.RIGHT;break;default:et=-1}switch(et){case Li.DOLLY:if(n.enableZoom===!1)return;nt(I),s=i.DOLLY;break;case Li.ROTATE:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enablePan===!1)return;tt(I),s=i.PAN}else{if(n.enableRotate===!1)return;it(I),s=i.ROTATE}break;case Li.PAN:if(I.ctrlKey||I.metaKey||I.shiftKey){if(n.enableRotate===!1)return;it(I),s=i.ROTATE}else{if(n.enablePan===!1)return;tt(I),s=i.PAN}break;default:s=i.NONE}s!==i.NONE&&n.dispatchEvent(ec)}function ut(I){switch(s){case i.ROTATE:if(n.enableRotate===!1)return;$(I);break;case i.DOLLY:if(n.enableZoom===!1)return;rt(I);break;case i.PAN:if(n.enablePan===!1)return;xt(I);break}}function ct(I){n.enabled===!1||n.enableZoom===!1||s!==i.NONE||(I.preventDefault(),n.dispatchEvent(ec),At(I),n.dispatchEvent(Sh))}function lt(I){n.enabled===!1||n.enablePan===!1||_t(I)}function bt(I){switch(ot(I),C.length){case 1:switch(n.touches.ONE){case Ni.ROTATE:if(n.enableRotate===!1)return;It(I),s=i.TOUCH_ROTATE;break;case Ni.PAN:if(n.enablePan===!1)return;Vt(I),s=i.TOUCH_PAN;break;default:s=i.NONE}break;case 2:switch(n.touches.TWO){case Ni.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Yt(I),s=i.TOUCH_DOLLY_PAN;break;case Ni.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;W(I),s=i.TOUCH_DOLLY_ROTATE;break;default:s=i.NONE}break;default:s=i.NONE}s!==i.NONE&&n.dispatchEvent(ec)}function yt(I){switch(ot(I),s){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;we(I),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;Ft(I),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Mt(I),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;he(I),n.update();break;default:s=i.NONE}}function Et(I){n.enabled!==!1&&I.preventDefault()}function Pt(I){C.push(I.pointerId)}function Gt(I){delete B[I.pointerId];for(let et=0;et<C.length;et++)if(C[et]==I.pointerId){C.splice(et,1);return}}function ot(I){let et=B[I.pointerId];et===void 0&&(et=new qt,B[I.pointerId]=et),et.set(I.pageX,I.pageY)}function ie(I){let et=I.pointerId===C[0]?C[1]:C[0];return B[et]}n.domElement.addEventListener("contextmenu",Et),n.domElement.addEventListener("pointerdown",Ht),n.domElement.addEventListener("pointercancel",M),n.domElement.addEventListener("wheel",ct,{passive:!1}),this.update()}};var fi=class r{constructor(t){t===void 0&&(t=[0,0,0,0,0,0,0,0,0]),this.elements=t}identity(){let t=this.elements;t[0]=1,t[1]=0,t[2]=0,t[3]=0,t[4]=1,t[5]=0,t[6]=0,t[7]=0,t[8]=1}setZero(){let t=this.elements;t[0]=0,t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=0,t[6]=0,t[7]=0,t[8]=0}setTrace(t){let e=this.elements;e[0]=t.x,e[4]=t.y,e[8]=t.z}getTrace(t){t===void 0&&(t=new _);let e=this.elements;return t.x=e[0],t.y=e[4],t.z=e[8],t}vmult(t,e){e===void 0&&(e=new _);let n=this.elements,i=t.x,s=t.y,a=t.z;return e.x=n[0]*i+n[1]*s+n[2]*a,e.y=n[3]*i+n[4]*s+n[5]*a,e.z=n[6]*i+n[7]*s+n[8]*a,e}smult(t){for(let e=0;e<this.elements.length;e++)this.elements[e]*=t}mmult(t,e){e===void 0&&(e=new r);let n=this.elements,i=t.elements,s=e.elements,a=n[0],o=n[1],c=n[2],l=n[3],h=n[4],d=n[5],u=n[6],m=n[7],g=n[8],x=i[0],p=i[1],f=i[2],y=i[3],v=i[4],E=i[5],R=i[6],T=i[7],C=i[8];return s[0]=a*x+o*y+c*R,s[1]=a*p+o*v+c*T,s[2]=a*f+o*E+c*C,s[3]=l*x+h*y+d*R,s[4]=l*p+h*v+d*T,s[5]=l*f+h*E+d*C,s[6]=u*x+m*y+g*R,s[7]=u*p+m*v+g*T,s[8]=u*f+m*E+g*C,e}scale(t,e){e===void 0&&(e=new r);let n=this.elements,i=e.elements;for(let s=0;s!==3;s++)i[3*s+0]=t.x*n[3*s+0],i[3*s+1]=t.y*n[3*s+1],i[3*s+2]=t.z*n[3*s+2];return e}solve(t,e){e===void 0&&(e=new _);let n=3,i=4,s=[],a,o;for(a=0;a<n*i;a++)s.push(0);for(a=0;a<3;a++)for(o=0;o<3;o++)s[a+i*o]=this.elements[a+3*o];s[3+4*0]=t.x,s[3+4*1]=t.y,s[3+4*2]=t.z;let c=3,l=c,h,d=4,u;do{if(a=l-c,s[a+i*a]===0){for(o=a+1;o<l;o++)if(s[a+i*o]!==0){h=d;do u=d-h,s[u+i*a]+=s[u+i*o];while(--h);break}}if(s[a+i*a]!==0)for(o=a+1;o<l;o++){let m=s[a+i*o]/s[a+i*a];h=d;do u=d-h,s[u+i*o]=u<=a?0:s[u+i*o]-s[u+i*a]*m;while(--h)}}while(--c);if(e.z=s[2*i+3]/s[2*i+2],e.y=(s[1*i+3]-s[1*i+2]*e.z)/s[1*i+1],e.x=(s[0*i+3]-s[0*i+2]*e.z-s[0*i+1]*e.y)/s[0*i+0],isNaN(e.x)||isNaN(e.y)||isNaN(e.z)||e.x===1/0||e.y===1/0||e.z===1/0)throw`Could not solve equation! Got x=[${e.toString()}], b=[${t.toString()}], A=[${this.toString()}]`;return e}e(t,e,n){if(n===void 0)return this.elements[e+3*t];this.elements[e+3*t]=n}copy(t){for(let e=0;e<t.elements.length;e++)this.elements[e]=t.elements[e];return this}toString(){let t="",e=",";for(let n=0;n<9;n++)t+=this.elements[n]+e;return t}reverse(t){t===void 0&&(t=new r);let e=3,n=6,i=E0,s,a;for(s=0;s<3;s++)for(a=0;a<3;a++)i[s+n*a]=this.elements[s+3*a];i[3+6*0]=1,i[3+6*1]=0,i[3+6*2]=0,i[4+6*0]=0,i[4+6*1]=1,i[4+6*2]=0,i[5+6*0]=0,i[5+6*1]=0,i[5+6*2]=1;let o=3,c=o,l,h=n,d;do{if(s=c-o,i[s+n*s]===0){for(a=s+1;a<c;a++)if(i[s+n*a]!==0){l=h;do d=h-l,i[d+n*s]+=i[d+n*a];while(--l);break}}if(i[s+n*s]!==0)for(a=s+1;a<c;a++){let u=i[s+n*a]/i[s+n*s];l=h;do d=h-l,i[d+n*a]=d<=s?0:i[d+n*a]-i[d+n*s]*u;while(--l)}}while(--o);s=2;do{a=s-1;do{let u=i[s+n*a]/i[s+n*s];l=n;do d=n-l,i[d+n*a]=i[d+n*a]-i[d+n*s]*u;while(--l)}while(a--)}while(--s);s=2;do{let u=1/i[s+n*s];l=n;do d=n-l,i[d+n*s]=i[d+n*s]*u;while(--l)}while(s--);s=2;do{a=2;do{if(d=i[e+a+n*s],isNaN(d)||d===1/0)throw`Could not reverse! A=[${this.toString()}]`;t.e(s,a,d)}while(a--)}while(s--);return t}setRotationFromQuaternion(t){let e=t.x,n=t.y,i=t.z,s=t.w,a=e+e,o=n+n,c=i+i,l=e*a,h=e*o,d=e*c,u=n*o,m=n*c,g=i*c,x=s*a,p=s*o,f=s*c,y=this.elements;return y[3*0+0]=1-(u+g),y[3*0+1]=h-f,y[3*0+2]=d+p,y[3*1+0]=h+f,y[3*1+1]=1-(l+g),y[3*1+2]=m-x,y[3*2+0]=d-p,y[3*2+1]=m+x,y[3*2+2]=1-(l+u),this}transpose(t){t===void 0&&(t=new r);let e=this.elements,n=t.elements,i;return n[0]=e[0],n[4]=e[4],n[8]=e[8],i=e[1],n[1]=e[3],n[3]=i,i=e[2],n[2]=e[6],n[6]=i,i=e[5],n[5]=e[7],n[7]=i,t}},E0=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],_=class r{constructor(t,e,n){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),this.x=t,this.y=e,this.z=n}cross(t,e){e===void 0&&(e=new r);let n=t.x,i=t.y,s=t.z,a=this.x,o=this.y,c=this.z;return e.x=o*s-c*i,e.y=c*n-a*s,e.z=a*i-o*n,e}set(t,e,n){return this.x=t,this.y=e,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(t,e){if(e)e.x=t.x+this.x,e.y=t.y+this.y,e.z=t.z+this.z;else return new r(this.x+t.x,this.y+t.y,this.z+t.z)}vsub(t,e){if(e)e.x=this.x-t.x,e.y=this.y-t.y,e.z=this.z-t.z;else return new r(this.x-t.x,this.y-t.y,this.z-t.z)}crossmat(){return new fi([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let t=this.x,e=this.y,n=this.z,i=Math.sqrt(t*t+e*e+n*n);if(i>0){let s=1/i;this.x*=s,this.y*=s,this.z*=s}else this.x=0,this.y=0,this.z=0;return i}unit(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=Math.sqrt(e*e+n*n+i*i);return s>0?(s=1/s,t.x=e*s,t.y=n*s,t.z=i*s):(t.x=1,t.y=0,t.z=0),t}length(){let t=this.x,e=this.y,n=this.z;return Math.sqrt(t*t+e*e+n*n)}lengthSquared(){return this.dot(this)}distanceTo(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z;return Math.sqrt((s-e)*(s-e)+(a-n)*(a-n)+(o-i)*(o-i))}distanceSquared(t){let e=this.x,n=this.y,i=this.z,s=t.x,a=t.y,o=t.z;return(s-e)*(s-e)+(a-n)*(a-n)+(o-i)*(o-i)}scale(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z;return e.x=t*n,e.y=t*i,e.z=t*s,e}vmul(t,e){return e===void 0&&(e=new r),e.x=t.x*this.x,e.y=t.y*this.y,e.z=t.z*this.z,e}addScaledVector(t,e,n){return n===void 0&&(n=new r),n.x=this.x+t*e.x,n.y=this.y+t*e.y,n.z=this.z+t*e.z,n}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t}tangents(t,e){let n=this.length();if(n>0){let i=A0,s=1/n;i.set(this.x*s,this.y*s,this.z*s);let a=T0;Math.abs(i.x)<.9?(a.set(1,0,0),i.cross(a,t)):(a.set(0,1,0),i.cross(a,t)),i.cross(t,e)}else t.set(1,0,0),e.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}lerp(t,e,n){let i=this.x,s=this.y,a=this.z;n.x=i+(t.x-i)*e,n.y=s+(t.y-s)*e,n.z=a+(t.z-a)*e}almostEquals(t,e){return e===void 0&&(e=1e-6),!(Math.abs(this.x-t.x)>e||Math.abs(this.y-t.y)>e||Math.abs(this.z-t.z)>e)}almostZero(t){return t===void 0&&(t=1e-6),!(Math.abs(this.x)>t||Math.abs(this.y)>t||Math.abs(this.z)>t)}isAntiparallelTo(t,e){return this.negate(Ah),Ah.almostEquals(t,e)}clone(){return new r(this.x,this.y,this.z)}};_.ZERO=new _(0,0,0);_.UNIT_X=new _(1,0,0);_.UNIT_Y=new _(0,1,0);_.UNIT_Z=new _(0,0,1);var A0=new _,T0=new _,Ah=new _,tn=class r{constructor(t){t===void 0&&(t={}),this.lowerBound=new _,this.upperBound=new _,t.lowerBound&&this.lowerBound.copy(t.lowerBound),t.upperBound&&this.upperBound.copy(t.upperBound)}setFromPoints(t,e,n,i){let s=this.lowerBound,a=this.upperBound,o=n;s.copy(t[0]),o&&o.vmult(s,s),a.copy(s);for(let c=1;c<t.length;c++){let l=t[c];o&&(o.vmult(l,Th),l=Th),l.x>a.x&&(a.x=l.x),l.x<s.x&&(s.x=l.x),l.y>a.y&&(a.y=l.y),l.y<s.y&&(s.y=l.y),l.z>a.z&&(a.z=l.z),l.z<s.z&&(s.z=l.z)}return e&&(e.vadd(s,s),e.vadd(a,a)),i&&(s.x-=i,s.y-=i,s.z-=i,a.x+=i,a.y+=i,a.z+=i),this}copy(t){return this.lowerBound.copy(t.lowerBound),this.upperBound.copy(t.upperBound),this}clone(){return new r().copy(this)}extend(t){this.lowerBound.x=Math.min(this.lowerBound.x,t.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,t.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,t.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,t.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,t.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,t.upperBound.z)}overlaps(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound,a=i.x<=n.x&&n.x<=s.x||e.x<=s.x&&s.x<=n.x,o=i.y<=n.y&&n.y<=s.y||e.y<=s.y&&s.y<=n.y,c=i.z<=n.z&&n.z<=s.z||e.z<=s.z&&s.z<=n.z;return a&&o&&c}volume(){let t=this.lowerBound,e=this.upperBound;return(e.x-t.x)*(e.y-t.y)*(e.z-t.z)}contains(t){let e=this.lowerBound,n=this.upperBound,i=t.lowerBound,s=t.upperBound;return e.x<=i.x&&n.x>=s.x&&e.y<=i.y&&n.y>=s.y&&e.z<=i.z&&n.z>=s.z}getCorners(t,e,n,i,s,a,o,c){let l=this.lowerBound,h=this.upperBound;t.copy(l),e.set(h.x,l.y,l.z),n.set(h.x,h.y,l.z),i.set(l.x,h.y,h.z),s.set(h.x,l.y,h.z),a.set(l.x,h.y,l.z),o.set(l.x,l.y,h.z),c.copy(h)}toLocalFrame(t,e){let n=Ch,i=n[0],s=n[1],a=n[2],o=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,s,a,o,c,l,h,d);for(let u=0;u!==8;u++){let m=n[u];t.pointToLocal(m,m)}return e.setFromPoints(n)}toWorldFrame(t,e){let n=Ch,i=n[0],s=n[1],a=n[2],o=n[3],c=n[4],l=n[5],h=n[6],d=n[7];this.getCorners(i,s,a,o,c,l,h,d);for(let u=0;u!==8;u++){let m=n[u];t.pointToWorld(m,m)}return e.setFromPoints(n)}overlapsRay(t){let{direction:e,from:n}=t,i=1/e.x,s=1/e.y,a=1/e.z,o=(this.lowerBound.x-n.x)*i,c=(this.upperBound.x-n.x)*i,l=(this.lowerBound.y-n.y)*s,h=(this.upperBound.y-n.y)*s,d=(this.lowerBound.z-n.z)*a,u=(this.upperBound.z-n.z)*a,m=Math.max(Math.max(Math.min(o,c),Math.min(l,h)),Math.min(d,u)),g=Math.min(Math.min(Math.max(o,c),Math.max(l,h)),Math.max(d,u));return!(g<0||m>g)}},Th=new _,Ch=[new _,new _,new _,new _,new _,new _,new _,new _],_o=class{constructor(){this.matrix=[]}get(t,e){let{index:n}=t,{index:i}=e;if(i>n){let s=i;i=n,n=s}return this.matrix[(n*(n+1)>>1)+i-1]}set(t,e,n){let{index:i}=t,{index:s}=e;if(s>i){let a=s;s=i,i=a}this.matrix[(i*(i+1)>>1)+s-1]=n?1:0}reset(){for(let t=0,e=this.matrix.length;t!==e;t++)this.matrix[t]=0}setNumObjects(t){this.matrix.length=t*(t-1)>>1}},Mo=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[t]===void 0&&(n[t]=[]),n[t].includes(e)||n[t].push(e),this}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[t]!==void 0&&n[t].includes(e))}hasAnyEventListener(t){return this._listeners===void 0?!1:this._listeners[t]!==void 0}removeEventListener(t,e){if(this._listeners===void 0)return this;let n=this._listeners;if(n[t]===void 0)return this;let i=n[t].indexOf(e);return i!==-1&&n[t].splice(i,1),this}dispatchEvent(t){if(this._listeners===void 0)return this;let n=this._listeners[t.type];if(n!==void 0){t.target=this;for(let i=0,s=n.length;i<s;i++)n[i].call(this,t)}return this}},Xe=class r{constructor(t,e,n,i){t===void 0&&(t=0),e===void 0&&(e=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=t,this.y=e,this.z=n,this.w=i}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(t,e){let n=Math.sin(e*.5);return this.x=t.x*n,this.y=t.y*n,this.z=t.z*n,this.w=Math.cos(e*.5),this}toAxisAngle(t){t===void 0&&(t=new _),this.normalize();let e=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(t.x=this.x,t.y=this.y,t.z=this.z):(t.x=this.x/n,t.y=this.y/n,t.z=this.z/n),[t,e]}setFromVectors(t,e){if(t.isAntiparallelTo(e)){let n=C0,i=R0;t.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=t.cross(e);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(t.length()**2*e.length()**2)+t.dot(e),this.normalize()}return this}mult(t,e){e===void 0&&(e=new r);let n=this.x,i=this.y,s=this.z,a=this.w,o=t.x,c=t.y,l=t.z,h=t.w;return e.x=n*h+a*o+i*l-s*c,e.y=i*h+a*c+s*o-n*l,e.z=s*h+a*l+n*c-i*o,e.w=a*h-n*o-i*c-s*l,e}inverse(t){t===void 0&&(t=new r);let e=this.x,n=this.y,i=this.z,s=this.w;this.conjugate(t);let a=1/(e*e+n*n+i*i+s*s);return t.x*=a,t.y*=a,t.z*=a,t.w*=a,t}conjugate(t){return t===void 0&&(t=new r),t.x=-this.x,t.y=-this.y,t.z=-this.z,t.w=this.w,t}normalize(){let t=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(t=1/t,this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}normalizeFast(){let t=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return t===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=t,this.y*=t,this.z*=t,this.w*=t),this}vmult(t,e){e===void 0&&(e=new _);let n=t.x,i=t.y,s=t.z,a=this.x,o=this.y,c=this.z,l=this.w,h=l*n+o*s-c*i,d=l*i+c*n-a*s,u=l*s+a*i-o*n,m=-a*n-o*i-c*s;return e.x=h*l+m*-a+d*-c-u*-o,e.y=d*l+m*-o+u*-a-h*-c,e.z=u*l+m*-c+h*-o-d*-a,e}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w,this}toEuler(t,e){e===void 0&&(e="YZX");let n,i,s,a=this.x,o=this.y,c=this.z,l=this.w;switch(e){case"YZX":let h=a*o+c*l;if(h>.499&&(n=2*Math.atan2(a,l),i=Math.PI/2,s=0),h<-.499&&(n=-2*Math.atan2(a,l),i=-Math.PI/2,s=0),n===void 0){let d=a*a,u=o*o,m=c*c;n=Math.atan2(2*o*l-2*a*c,1-2*u-2*m),i=Math.asin(2*h),s=Math.atan2(2*a*l-2*o*c,1-2*d-2*m)}break;default:throw new Error(`Euler order ${e} not supported yet.`)}t.y=n,t.z=i,t.x=s}setFromEuler(t,e,n,i){i===void 0&&(i="XYZ");let s=Math.cos(t/2),a=Math.cos(e/2),o=Math.cos(n/2),c=Math.sin(t/2),l=Math.sin(e/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=c*a*o+s*l*h,this.y=s*l*o-c*a*h,this.z=s*a*h+c*l*o,this.w=s*a*o-c*l*h):i==="YXZ"?(this.x=c*a*o+s*l*h,this.y=s*l*o-c*a*h,this.z=s*a*h-c*l*o,this.w=s*a*o+c*l*h):i==="ZXY"?(this.x=c*a*o-s*l*h,this.y=s*l*o+c*a*h,this.z=s*a*h+c*l*o,this.w=s*a*o-c*l*h):i==="ZYX"?(this.x=c*a*o-s*l*h,this.y=s*l*o+c*a*h,this.z=s*a*h-c*l*o,this.w=s*a*o+c*l*h):i==="YZX"?(this.x=c*a*o+s*l*h,this.y=s*l*o+c*a*h,this.z=s*a*h-c*l*o,this.w=s*a*o-c*l*h):i==="XZY"&&(this.x=c*a*o-s*l*h,this.y=s*l*o-c*a*h,this.z=s*a*h+c*l*o,this.w=s*a*o+c*l*h),this}clone(){return new r(this.x,this.y,this.z,this.w)}slerp(t,e,n){n===void 0&&(n=new r);let i=this.x,s=this.y,a=this.z,o=this.w,c=t.x,l=t.y,h=t.z,d=t.w,u,m,g,x,p;return m=i*c+s*l+a*h+o*d,m<0&&(m=-m,c=-c,l=-l,h=-h,d=-d),1-m>1e-6?(u=Math.acos(m),g=Math.sin(u),x=Math.sin((1-e)*u)/g,p=Math.sin(e*u)/g):(x=1-e,p=e),n.x=x*i+p*c,n.y=x*s+p*l,n.z=x*a+p*h,n.w=x*o+p*d,n}integrate(t,e,n,i){i===void 0&&(i=new r);let s=t.x*n.x,a=t.y*n.y,o=t.z*n.z,c=this.x,l=this.y,h=this.z,d=this.w,u=e*.5;return i.x+=u*(s*d+a*h-o*l),i.y+=u*(a*d+o*c-s*h),i.z+=u*(o*d+s*l-a*c),i.w+=u*(-s*c-a*l-o*h),i}},C0=new _,R0=new _,P0={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ct=class r{constructor(t){t===void 0&&(t={}),this.id=r.idCounter++,this.type=t.type||0,this.boundingSphereRadius=0,this.collisionResponse=t.collisionResponse?t.collisionResponse:!0,this.collisionFilterGroup=t.collisionFilterGroup!==void 0?t.collisionFilterGroup:1,this.collisionFilterMask=t.collisionFilterMask!==void 0?t.collisionFilterMask:-1,this.material=t.material?t.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(t,e){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(t,e,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ct.idCounter=0;Ct.types=P0;var ue=class r{constructor(t){t===void 0&&(t={}),this.position=new _,this.quaternion=new Xe,t.position&&this.position.copy(t.position),t.quaternion&&this.quaternion.copy(t.quaternion)}pointToLocal(t,e){return r.pointToLocalFrame(this.position,this.quaternion,t,e)}pointToWorld(t,e){return r.pointToWorldFrame(this.position,this.quaternion,t,e)}vectorToWorldFrame(t,e){return e===void 0&&(e=new _),this.quaternion.vmult(t,e),e}static pointToLocalFrame(t,e,n,i){return i===void 0&&(i=new _),n.vsub(t,i),e.conjugate(Rh),Rh.vmult(i,i),i}static pointToWorldFrame(t,e,n,i){return i===void 0&&(i=new _),e.vmult(n,i),i.vadd(t,i),i}static vectorToWorldFrame(t,e,n){return n===void 0&&(n=new _),t.vmult(e,n),n}static vectorToLocalFrame(t,e,n,i){return i===void 0&&(i=new _),e.w*=-1,e.vmult(n,i),e.w*=-1,i}},Rh=new Xe,er=class r extends Ct{constructor(t){t===void 0&&(t={});let{vertices:e=[],faces:n=[],normals:i=[],axes:s,boundingSphereRadius:a}=t;super({type:Ct.types.CONVEXPOLYHEDRON}),this.vertices=e,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),a?this.boundingSphereRadius=a:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=s?s.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let t=this.faces,e=this.vertices,n=this.uniqueEdges;n.length=0;let i=new _;for(let s=0;s!==t.length;s++){let a=t[s],o=a.length;for(let c=0;c!==o;c++){let l=(c+1)%o;e[a[c]].vsub(e[a[l]],i),i.normalize();let h=!1;for(let d=0;d!==n.length;d++)if(n[d].almostEquals(i)||n[d].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let t=0;t<this.faces.length;t++){for(let i=0;i<this.faces[t].length;i++)if(!this.vertices[this.faces[t][i]])throw new Error(`Vertex ${this.faces[t][i]} not found!`);let e=this.faceNormals[t]||new _;this.getFaceNormal(t,e),e.negate(e),this.faceNormals[t]=e;let n=this.vertices[this.faces[t][0]];if(e.dot(n)<0){console.error(`.faceNormals[${t}] = Vec3(${e.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[t].length;i++)console.warn(`.vertices[${this.faces[t][i]}] = Vec3(${this.vertices[this.faces[t][i]].toString()})`)}}}getFaceNormal(t,e){let n=this.faces[t],i=this.vertices[n[0]],s=this.vertices[n[1]],a=this.vertices[n[2]];r.computeNormal(i,s,a,e)}static computeNormal(t,e,n,i){let s=new _,a=new _;e.vsub(t,a),n.vsub(e,s),s.cross(a,i),i.isZero()||i.normalize()}clipAgainstHull(t,e,n,i,s,a,o,c,l){let h=new _,d=-1,u=-Number.MAX_VALUE;for(let g=0;g<n.faces.length;g++){h.copy(n.faceNormals[g]),s.vmult(h,h);let x=h.dot(a);x>u&&(u=x,d=g)}let m=[];for(let g=0;g<n.faces[d].length;g++){let x=n.vertices[n.faces[d][g]],p=new _;p.copy(x),s.vmult(p,p),i.vadd(p,p),m.push(p)}d>=0&&this.clipFaceAgainstHull(a,t,e,m,o,c,l)}findSeparatingAxis(t,e,n,i,s,a,o,c){let l=new _,h=new _,d=new _,u=new _,m=new _,g=new _,x=Number.MAX_VALUE,p=this;if(p.uniqueAxes)for(let f=0;f!==p.uniqueAxes.length;f++){n.vmult(p.uniqueAxes[f],l);let y=p.testSepAxis(l,t,e,n,i,s);if(y===!1)return!1;y<x&&(x=y,a.copy(l))}else{let f=o?o.length:p.faces.length;for(let y=0;y<f;y++){let v=o?o[y]:y;l.copy(p.faceNormals[v]),n.vmult(l,l);let E=p.testSepAxis(l,t,e,n,i,s);if(E===!1)return!1;E<x&&(x=E,a.copy(l))}}if(t.uniqueAxes)for(let f=0;f!==t.uniqueAxes.length;f++){s.vmult(t.uniqueAxes[f],h);let y=p.testSepAxis(h,t,e,n,i,s);if(y===!1)return!1;y<x&&(x=y,a.copy(h))}else{let f=c?c.length:t.faces.length;for(let y=0;y<f;y++){let v=c?c[y]:y;h.copy(t.faceNormals[v]),s.vmult(h,h);let E=p.testSepAxis(h,t,e,n,i,s);if(E===!1)return!1;E<x&&(x=E,a.copy(h))}}for(let f=0;f!==p.uniqueEdges.length;f++){n.vmult(p.uniqueEdges[f],u);for(let y=0;y!==t.uniqueEdges.length;y++)if(s.vmult(t.uniqueEdges[y],m),u.cross(m,g),!g.almostZero()){g.normalize();let v=p.testSepAxis(g,t,e,n,i,s);if(v===!1)return!1;v<x&&(x=v,a.copy(g))}}return i.vsub(e,d),d.dot(a)>0&&a.negate(a),!0}testSepAxis(t,e,n,i,s,a){let o=this;r.project(o,t,n,i,nc),r.project(e,t,s,a,ic);let c=nc[0],l=nc[1],h=ic[0],d=ic[1];if(c<d||h<l)return!1;let u=c-d,m=h-l;return u<m?u:m}calculateLocalInertia(t,e){let n=new _,i=new _;this.computeLocalAABB(i,n);let s=n.x-i.x,a=n.y-i.y,o=n.z-i.z;e.x=1/12*t*(2*a*2*a+2*o*2*o),e.y=1/12*t*(2*s*2*s+2*o*2*o),e.z=1/12*t*(2*a*2*a+2*s*2*s)}getPlaneConstantOfFace(t){let e=this.faces[t],n=this.faceNormals[t],i=this.vertices[e[0]];return-n.dot(i)}clipFaceAgainstHull(t,e,n,i,s,a,o){let c=new _,l=new _,h=new _,d=new _,u=new _,m=new _,g=new _,x=new _,p=this,f=[],y=i,v=f,E=-1,R=Number.MAX_VALUE;for(let b=0;b<p.faces.length;b++){c.copy(p.faceNormals[b]),n.vmult(c,c);let F=c.dot(t);F<R&&(R=F,E=b)}if(E<0)return;let T=p.faces[E];T.connectedFaces=[];for(let b=0;b<p.faces.length;b++)for(let F=0;F<p.faces[b].length;F++)T.indexOf(p.faces[b][F])!==-1&&b!==E&&T.connectedFaces.indexOf(b)===-1&&T.connectedFaces.push(b);let C=T.length;for(let b=0;b<C;b++){let F=p.vertices[T[b]],Z=p.vertices[T[(b+1)%C]];F.vsub(Z,l),h.copy(l),n.vmult(h,h),e.vadd(h,h),d.copy(this.faceNormals[E]),n.vmult(d,d),e.vadd(d,d),h.cross(d,u),u.negate(u),m.copy(F),n.vmult(m,m),e.vadd(m,m);let O=T.connectedFaces[b];g.copy(this.faceNormals[O]);let P=this.getPlaneConstantOfFace(O);x.copy(g),n.vmult(x,x);let L=P-x.dot(e);for(this.clipFaceAgainstPlane(y,v,x,L);y.length;)y.shift();for(;v.length;)y.push(v.shift())}g.copy(this.faceNormals[E]);let B=this.getPlaneConstantOfFace(E);x.copy(g),n.vmult(x,x);let w=B-x.dot(e);for(let b=0;b<y.length;b++){let F=x.dot(y[b])+w;if(F<=s&&(console.log(`clamped: depth=${F} to minDist=${s}`),F=s),F<=a){let Z=y[b];if(F<=1e-6){let O={point:Z,normal:x,depth:F};o.push(O)}}}}clipFaceAgainstPlane(t,e,n,i){let s,a,o=t.length;if(o<2)return e;let c=t[t.length-1],l=t[0];s=n.dot(c)+i;for(let h=0;h<o;h++){if(l=t[h],a=n.dot(l)+i,s<0)if(a<0){let d=new _;d.copy(l),e.push(d)}else{let d=new _;c.lerp(l,s/(s-a),d),e.push(d)}else if(a<0){let d=new _;c.lerp(l,s/(s-a),d),e.push(d),e.push(l)}c=l,s=a}return e}computeWorldVertices(t,e){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new _);let n=this.vertices,i=this.worldVertices;for(let s=0;s!==this.vertices.length;s++)e.vmult(n[s],i[s]),t.vadd(i[s],i[s]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(t,e){let n=this.vertices;t.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),e.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let s=n[i];s.x<t.x?t.x=s.x:s.x>e.x&&(e.x=s.x),s.y<t.y?t.y=s.y:s.y>e.y&&(e.y=s.y),s.z<t.z?t.z=s.z:s.z>e.z&&(e.z=s.z)}}computeWorldFaceNormals(t){let e=this.faceNormals.length;for(;this.worldFaceNormals.length<e;)this.worldFaceNormals.push(new _);let n=this.faceNormals,i=this.worldFaceNormals;for(let s=0;s!==e;s++)t.vmult(n[s],i[s]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let t=0,e=this.vertices;for(let n=0;n!==e.length;n++){let i=e[n].lengthSquared();i>t&&(t=i)}this.boundingSphereRadius=Math.sqrt(t)}calculateWorldAABB(t,e,n,i){let s=this.vertices,a,o,c,l,h,d,u=new _;for(let m=0;m<s.length;m++){u.copy(s[m]),e.vmult(u,u),t.vadd(u,u);let g=u;(a===void 0||g.x<a)&&(a=g.x),(l===void 0||g.x>l)&&(l=g.x),(o===void 0||g.y<o)&&(o=g.y),(h===void 0||g.y>h)&&(h=g.y),(c===void 0||g.z<c)&&(c=g.z),(d===void 0||g.z>d)&&(d=g.z)}n.set(a,o,c),i.set(l,h,d)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(t){t===void 0&&(t=new _);let e=this.vertices;for(let n=0;n<e.length;n++)t.vadd(e[n],t);return t.scale(1/e.length,t),t}transformAllPoints(t,e){let n=this.vertices.length,i=this.vertices;if(e){for(let s=0;s<n;s++){let a=i[s];e.vmult(a,a)}for(let s=0;s<this.faceNormals.length;s++){let a=this.faceNormals[s];e.vmult(a,a)}}if(t)for(let s=0;s<n;s++){let a=i[s];a.vadd(t,a)}}pointIsInside(t){let e=this.vertices,n=this.faces,i=this.faceNormals,s=null,a=new _;this.getAveragePointLocal(a);for(let o=0;o<this.faces.length;o++){let c=i[o],l=e[n[o][0]],h=new _;t.vsub(l,h);let d=c.dot(h),u=new _;a.vsub(l,u);let m=c.dot(u);if(d<0&&m>0||d>0&&m<0)return!1}return s?1:-1}static project(t,e,n,i,s){let a=t.vertices.length,o=L0,c=0,l=0,h=N0,d=t.vertices;h.setZero(),ue.vectorToLocalFrame(n,i,e,o),ue.pointToLocalFrame(n,i,h,h);let u=h.dot(o);l=c=d[0].dot(o);for(let m=1;m<a;m++){let g=d[m].dot(o);g>c&&(c=g),g<l&&(l=g)}if(l-=u,c-=u,l>c){let m=l;l=c,c=m}s[0]=c,s[1]=l}},nc=[],ic=[],I0=new _,L0=new _,N0=new _,Es=class r extends Ct{constructor(t){super({type:Ct.types.BOX}),this.halfExtents=t,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let t=this.halfExtents.x,e=this.halfExtents.y,n=this.halfExtents.z,i=_,s=[new i(-t,-e,-n),new i(t,-e,-n),new i(t,e,-n),new i(-t,e,-n),new i(-t,-e,n),new i(t,-e,n),new i(t,e,n),new i(-t,e,n)],a=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],o=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],c=new er({vertices:s,faces:a,axes:o});this.convexPolyhedronRepresentation=c,c.material=this.material}calculateLocalInertia(t,e){return e===void 0&&(e=new _),r.calculateInertia(this.halfExtents,t,e),e}static calculateInertia(t,e,n){let i=t;n.x=1/12*e*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*e*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*e*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(t,e){let n=t,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),e!==void 0)for(let s=0;s!==n.length;s++)e.vmult(n[s],n[s]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(t,e,n){let i=this.halfExtents,s=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let a=0;a<s.length;a++)di.set(s[a][0],s[a][1],s[a][2]),e.vmult(di,di),t.vadd(di,di),n(di.x,di.y,di.z)}calculateWorldAABB(t,e,n,i){let s=this.halfExtents;En[0].set(s.x,s.y,s.z),En[1].set(-s.x,s.y,s.z),En[2].set(-s.x,-s.y,s.z),En[3].set(-s.x,-s.y,-s.z),En[4].set(s.x,-s.y,-s.z),En[5].set(s.x,s.y,-s.z),En[6].set(-s.x,s.y,-s.z),En[7].set(s.x,-s.y,s.z);let a=En[0];e.vmult(a,a),t.vadd(a,a),i.copy(a),n.copy(a);for(let o=1;o<8;o++){let c=En[o];e.vmult(c,c),t.vadd(c,c);let l=c.x,h=c.y,d=c.z;l>i.x&&(i.x=l),h>i.y&&(i.y=h),d>i.z&&(i.z=d),l<n.x&&(n.x=l),h<n.y&&(n.y=h),d<n.z&&(n.z=d)}}},di=new _,En=[new _,new _,new _,new _,new _,new _,new _,new _],xc={DYNAMIC:1,STATIC:2,KINEMATIC:4},yc={AWAKE:0,SLEEPY:1,SLEEPING:2},ne=class r extends Mo{constructor(t){t===void 0&&(t={}),super(),this.id=r.idCounter++,this.index=-1,this.world=null,this.vlambda=new _,this.collisionFilterGroup=typeof t.collisionFilterGroup=="number"?t.collisionFilterGroup:1,this.collisionFilterMask=typeof t.collisionFilterMask=="number"?t.collisionFilterMask:-1,this.collisionResponse=typeof t.collisionResponse=="boolean"?t.collisionResponse:!0,this.position=new _,this.previousPosition=new _,this.interpolatedPosition=new _,this.initPosition=new _,t.position&&(this.position.copy(t.position),this.previousPosition.copy(t.position),this.interpolatedPosition.copy(t.position),this.initPosition.copy(t.position)),this.velocity=new _,t.velocity&&this.velocity.copy(t.velocity),this.initVelocity=new _,this.force=new _;let e=typeof t.mass=="number"?t.mass:0;this.mass=e,this.invMass=e>0?1/e:0,this.material=t.material||null,this.linearDamping=typeof t.linearDamping=="number"?t.linearDamping:.01,this.type=e<=0?r.STATIC:r.DYNAMIC,typeof t.type==typeof r.STATIC&&(this.type=t.type),this.allowSleep=typeof t.allowSleep<"u"?t.allowSleep:!0,this.sleepState=r.AWAKE,this.sleepSpeedLimit=typeof t.sleepSpeedLimit<"u"?t.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof t.sleepTimeLimit<"u"?t.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new _,this.quaternion=new Xe,this.initQuaternion=new Xe,this.previousQuaternion=new Xe,this.interpolatedQuaternion=new Xe,t.quaternion&&(this.quaternion.copy(t.quaternion),this.initQuaternion.copy(t.quaternion),this.previousQuaternion.copy(t.quaternion),this.interpolatedQuaternion.copy(t.quaternion)),this.angularVelocity=new _,t.angularVelocity&&this.angularVelocity.copy(t.angularVelocity),this.initAngularVelocity=new _,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new _,this.invInertia=new _,this.invInertiaWorld=new fi,this.invMassSolve=0,this.invInertiaSolve=new _,this.invInertiaWorldSolve=new fi,this.fixedRotation=typeof t.fixedRotation<"u"?t.fixedRotation:!1,this.angularDamping=typeof t.angularDamping<"u"?t.angularDamping:.01,this.linearFactor=new _(1,1,1),t.linearFactor&&this.linearFactor.copy(t.linearFactor),this.angularFactor=new _(1,1,1),t.angularFactor&&this.angularFactor.copy(t.angularFactor),this.aabb=new tn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new _,this.isTrigger=!!t.isTrigger,t.shape&&this.addShape(t.shape),this.updateMassProperties()}wakeUp(){let t=this.sleepState;this.sleepState=r.AWAKE,this.wakeUpAfterNarrowphase=!1,t===r.SLEEPING&&this.dispatchEvent(r.wakeupEvent)}sleep(){this.sleepState=r.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(t){if(this.allowSleep){let e=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;e===r.AWAKE&&n<i?(this.sleepState=r.SLEEPY,this.timeLastSleepy=t,this.dispatchEvent(r.sleepyEvent)):e===r.SLEEPY&&n>i?this.wakeUp():e===r.SLEEPY&&t-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(r.sleepEvent))}}updateSolveMassProperties(){this.sleepState===r.SLEEPING||this.type===r.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(t,e){return e===void 0&&(e=new _),t.vsub(this.position,e),this.quaternion.conjugate().vmult(e,e),e}vectorToLocalFrame(t,e){return e===void 0&&(e=new _),this.quaternion.conjugate().vmult(t,e),e}pointToWorldFrame(t,e){return e===void 0&&(e=new _),this.quaternion.vmult(t,e),e.vadd(this.position,e),e}vectorToWorldFrame(t,e){return e===void 0&&(e=new _),this.quaternion.vmult(t,e),e}addShape(t,e,n){let i=new _,s=new Xe;return e&&i.copy(e),n&&s.copy(n),this.shapes.push(t),this.shapeOffsets.push(i),this.shapeOrientations.push(s),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=this,this}removeShape(t){let e=this.shapes.indexOf(t);return e===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(e,1),this.shapeOffsets.splice(e,1),this.shapeOrientations.splice(e,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,t.body=null,this)}updateBoundingRadius(){let t=this.shapes,e=this.shapeOffsets,n=t.length,i=0;for(let s=0;s!==n;s++){let a=t[s];a.updateBoundingSphereRadius();let o=e[s].length(),c=a.boundingSphereRadius;o+c>i&&(i=o+c)}this.boundingRadius=i}updateAABB(){let t=this.shapes,e=this.shapeOffsets,n=this.shapeOrientations,i=t.length,s=D0,a=U0,o=this.quaternion,c=this.aabb,l=F0;for(let h=0;h!==i;h++){let d=t[h];o.vmult(e[h],s),s.vadd(this.position,s),o.mult(n[h],a),d.calculateWorldAABB(s,a,l.lowerBound,l.upperBound),h===0?c.copy(l):c.extend(l)}this.aabbNeedsUpdate=!1}updateInertiaWorld(t){let e=this.invInertia;if(!(e.x===e.y&&e.y===e.z&&!t)){let n=B0,i=O0;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(e,n),n.mmult(i,this.invInertiaWorld)}}applyForce(t,e){if(e===void 0&&(e=new _),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=V0;e.cross(t,n),this.force.vadd(t,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(t,e){if(e===void 0&&(e=new _),this.type!==r.DYNAMIC)return;let n=k0,i=H0;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyForce(n,i)}applyTorque(t){this.type===r.DYNAMIC&&(this.sleepState===r.SLEEPING&&this.wakeUp(),this.torque.vadd(t,this.torque))}applyImpulse(t,e){if(e===void 0&&(e=new _),this.type!==r.DYNAMIC)return;this.sleepState===r.SLEEPING&&this.wakeUp();let n=e,i=G0;i.copy(t),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let s=W0;n.cross(t,s),this.invInertiaWorld.vmult(s,s),this.angularVelocity.vadd(s,this.angularVelocity)}applyLocalImpulse(t,e){if(e===void 0&&(e=new _),this.type!==r.DYNAMIC)return;let n=q0,i=X0;this.vectorToWorldFrame(t,n),this.vectorToWorldFrame(e,i),this.applyImpulse(n,i)}updateMassProperties(){let t=Y0;this.invMass=this.mass>0?1/this.mass:0;let e=this.inertia,n=this.fixedRotation;this.updateAABB(),t.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Es.calculateInertia(t,this.mass,e),this.invInertia.set(e.x>0&&!n?1/e.x:0,e.y>0&&!n?1/e.y:0,e.z>0&&!n?1/e.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(t,e){let n=new _;return t.vsub(this.position,n),this.angularVelocity.cross(n,e),this.velocity.vadd(e,e),e}integrate(t,e,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===r.DYNAMIC||this.type===r.KINEMATIC)||this.sleepState===r.SLEEPING)return;let i=this.velocity,s=this.angularVelocity,a=this.position,o=this.force,c=this.torque,l=this.quaternion,h=this.invMass,d=this.invInertiaWorld,u=this.linearFactor,m=h*t;i.x+=o.x*m*u.x,i.y+=o.y*m*u.y,i.z+=o.z*m*u.z;let g=d.elements,x=this.angularFactor,p=c.x*x.x,f=c.y*x.y,y=c.z*x.z;s.x+=t*(g[0]*p+g[1]*f+g[2]*y),s.y+=t*(g[3]*p+g[4]*f+g[5]*y),s.z+=t*(g[6]*p+g[7]*f+g[8]*y),a.x+=i.x*t,a.y+=i.y*t,a.z+=i.z*t,l.integrate(this.angularVelocity,t,this.angularFactor,l),e&&(n?l.normalizeFast():l.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};ne.idCounter=0;ne.COLLIDE_EVENT_NAME="collide";ne.DYNAMIC=xc.DYNAMIC;ne.STATIC=xc.STATIC;ne.KINEMATIC=xc.KINEMATIC;ne.AWAKE=yc.AWAKE;ne.SLEEPY=yc.SLEEPY;ne.SLEEPING=yc.SLEEPING;ne.wakeupEvent={type:"wakeup"};ne.sleepyEvent={type:"sleepy"};ne.sleepEvent={type:"sleep"};var D0=new _,U0=new Xe,F0=new tn,B0=new fi,O0=new fi,z0=new fi,V0=new _,k0=new _,H0=new _,G0=new _,W0=new _,q0=new _,X0=new _,Y0=new _,bo=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(t,e,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(t,e){return!(!(t.collisionFilterGroup&e.collisionFilterMask)||!(e.collisionFilterGroup&t.collisionFilterMask)||(t.type&ne.STATIC||t.sleepState===ne.SLEEPING)&&(e.type&ne.STATIC||e.sleepState===ne.SLEEPING))}intersectionTest(t,e,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(t,e,n,i):this.doBoundingSphereBroadphase(t,e,n,i)}doBoundingSphereBroadphase(t,e,n,i){let s=Z0;e.position.vsub(t.position,s);let a=(t.boundingRadius+e.boundingRadius)**2;s.lengthSquared()<a&&(n.push(t),i.push(e))}doBoundingBoxBroadphase(t,e,n,i){t.aabbNeedsUpdate&&t.updateAABB(),e.aabbNeedsUpdate&&e.updateAABB(),t.aabb.overlaps(e.aabb)&&(n.push(t),i.push(e))}makePairsUnique(t,e){let n=$0,i=j0,s=J0,a=t.length;for(let o=0;o!==a;o++)i[o]=t[o],s[o]=e[o];t.length=0,e.length=0;for(let o=0;o!==a;o++){let c=i[o].id,l=s[o].id,h=c<l?`${c},${l}`:`${l},${c}`;n[h]=o,n.keys.push(h)}for(let o=0;o!==n.keys.length;o++){let c=n.keys.pop(),l=n[c];t.push(i[l]),e.push(s[l]),delete n[c]}}setWorld(t){}static boundingSphereCheck(t,e){let n=new _;t.position.vsub(e.position,n);let i=t.shapes[0],s=e.shapes[0];return Math.pow(i.boundingSphereRadius+s.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(t,e,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},Z0=new _;new _;new Xe;new _;var $0={keys:[]},j0=[],J0=[];new _;var rv=new _;new _;var cc=class extends bo{constructor(){super()}collisionPairs(t,e,n){let i=t.bodies,s=i.length,a,o;for(let c=0;c!==s;c++)for(let l=0;l!==c;l++)a=i[c],o=i[l],this.needBroadphaseCollision(a,o)&&this.intersectionTest(a,o,e,n)}aabbQuery(t,e,n){n===void 0&&(n=[]);for(let i=0;i<t.bodies.length;i++){let s=t.bodies[i];s.aabbNeedsUpdate&&s.updateAABB(),s.aabb.overlaps(e)&&n.push(s)}return n}},As=class{constructor(){this.rayFromWorld=new _,this.rayToWorld=new _,this.hitNormalWorld=new _,this.hitPointWorld=new _,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(t,e,n,i,s,a,o){this.rayFromWorld.copy(t),this.rayToWorld.copy(e),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=s,this.body=a,this.distance=o}},kh,Hh,Gh,Wh,qh,Xh,Yh,vc={CLOSEST:1,ANY:2,ALL:4};kh=Ct.types.SPHERE;Hh=Ct.types.PLANE;Gh=Ct.types.BOX;Wh=Ct.types.CYLINDER;qh=Ct.types.CONVEXPOLYHEDRON;Xh=Ct.types.HEIGHTFIELD;Yh=Ct.types.TRIMESH;var cn=class r{get[kh](){return this._intersectSphere}get[Hh](){return this._intersectPlane}get[Gh](){return this._intersectBox}get[Wh](){return this._intersectConvex}get[qh](){return this._intersectConvex}get[Xh](){return this._intersectHeightfield}get[Yh](){return this._intersectTrimesh}constructor(t,e){t===void 0&&(t=new _),e===void 0&&(e=new _),this.from=t.clone(),this.to=e.clone(),this.direction=new _,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=r.ANY,this.result=new As,this.hasHit=!1,this.callback=n=>{}}intersectWorld(t,e){return this.mode=e.mode||r.ANY,this.result=e.result||new As,this.skipBackfaces=!!e.skipBackfaces,this.collisionFilterMask=typeof e.collisionFilterMask<"u"?e.collisionFilterMask:-1,this.collisionFilterGroup=typeof e.collisionFilterGroup<"u"?e.collisionFilterGroup:-1,this.checkCollisionResponse=typeof e.checkCollisionResponse<"u"?e.checkCollisionResponse:!0,e.from&&this.from.copy(e.from),e.to&&this.to.copy(e.to),this.callback=e.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Ph),sc.length=0,t.broadphase.aabbQuery(t,Ph,sc),this.intersectBodies(sc),this.hasHit}intersectBody(t,e){e&&(this.result=e,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!t.collisionResponse||!(this.collisionFilterGroup&t.collisionFilterMask)||!(t.collisionFilterGroup&this.collisionFilterMask))return;let i=K0,s=Q0;for(let a=0,o=t.shapes.length;a<o;a++){let c=t.shapes[a];if(!(n&&!c.collisionResponse)&&(t.quaternion.mult(t.shapeOrientations[a],s),t.quaternion.vmult(t.shapeOffsets[a],i),i.vadd(t.position,i),this.intersectShape(c,s,i,t),this.result.shouldStop))break}}intersectBodies(t,e){e&&(this.result=e,this.updateDirection());for(let n=0,i=t.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(t[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(t,e,n,i){let s=this.from;if(mx(s,this.direction,n)>t.boundingSphereRadius)return;let o=this[t.type];o&&o.call(this,t,e,n,i,t)}_intersectBox(t,e,n,i,s){return this._intersectConvex(t.convexPolyhedronRepresentation,e,n,i,s)}_intersectPlane(t,e,n,i,s){let a=this.from,o=this.to,c=this.direction,l=new _(0,0,1);e.vmult(l,l);let h=new _;a.vsub(n,h);let d=h.dot(l);o.vsub(n,h);let u=h.dot(l);if(d*u>0||a.distanceTo(o)<d)return;let m=l.dot(c);if(Math.abs(m)<this.precision)return;let g=new _,x=new _,p=new _;a.vsub(n,g);let f=-l.dot(g)/m;c.scale(f,x),a.vadd(x,p),this.reportIntersection(l,p,s,i,-1)}getAABB(t){let{lowerBound:e,upperBound:n}=t,i=this.to,s=this.from;e.x=Math.min(i.x,s.x),e.y=Math.min(i.y,s.y),e.z=Math.min(i.z,s.z),n.x=Math.max(i.x,s.x),n.y=Math.max(i.y,s.y),n.z=Math.max(i.z,s.z)}_intersectHeightfield(t,e,n,i,s){t.data,t.elementSize;let a=tx;a.from.copy(this.from),a.to.copy(this.to),ue.pointToLocalFrame(n,e,a.from,a.from),ue.pointToLocalFrame(n,e,a.to,a.to),a.updateDirection();let o=ex,c,l,h,d;c=l=0,h=d=t.data.length-1;let u=new tn;a.getAABB(u),t.getIndexOfPosition(u.lowerBound.x,u.lowerBound.y,o,!0),c=Math.max(c,o[0]),l=Math.max(l,o[1]),t.getIndexOfPosition(u.upperBound.x,u.upperBound.y,o,!0),h=Math.min(h,o[0]+1),d=Math.min(d,o[1]+1);for(let m=c;m<h;m++)for(let g=l;g<d;g++){if(this.result.shouldStop)return;if(t.getAabbAtIndex(m,g,u),!!u.overlapsRay(a)){if(t.getConvexTrianglePillar(m,g,!1),ue.pointToWorldFrame(n,e,t.pillarOffset,mo),this._intersectConvex(t.pillarConvex,e,mo,i,s,Ih),this.result.shouldStop)return;t.getConvexTrianglePillar(m,g,!0),ue.pointToWorldFrame(n,e,t.pillarOffset,mo),this._intersectConvex(t.pillarConvex,e,mo,i,s,Ih)}}}_intersectSphere(t,e,n,i,s){let a=this.from,o=this.to,c=t.radius,l=(o.x-a.x)**2+(o.y-a.y)**2+(o.z-a.z)**2,h=2*((o.x-a.x)*(a.x-n.x)+(o.y-a.y)*(a.y-n.y)+(o.z-a.z)*(a.z-n.z)),d=(a.x-n.x)**2+(a.y-n.y)**2+(a.z-n.z)**2-c**2,u=h**2-4*l*d,m=nx,g=ix;if(!(u<0))if(u===0)a.lerp(o,u,m),m.vsub(n,g),g.normalize(),this.reportIntersection(g,m,s,i,-1);else{let x=(-h-Math.sqrt(u))/(2*l),p=(-h+Math.sqrt(u))/(2*l);if(x>=0&&x<=1&&(a.lerp(o,x,m),m.vsub(n,g),g.normalize(),this.reportIntersection(g,m,s,i,-1)),this.result.shouldStop)return;p>=0&&p<=1&&(a.lerp(o,p,m),m.vsub(n,g),g.normalize(),this.reportIntersection(g,m,s,i,-1))}}_intersectConvex(t,e,n,i,s,a){let o=sx,c=Lh,l=a&&a.faceList||null,h=t.faces,d=t.vertices,u=t.faceNormals,m=this.direction,g=this.from,x=this.to,p=g.distanceTo(x),f=l?l.length:h.length,y=this.result;for(let v=0;!y.shouldStop&&v<f;v++){let E=l?l[v]:v,R=h[E],T=u[E],C=e,B=n;c.copy(d[R[0]]),C.vmult(c,c),c.vadd(B,c),c.vsub(g,c),C.vmult(T,o);let w=m.dot(o);if(Math.abs(w)<this.precision)continue;let b=o.dot(c)/w;if(!(b<0)){m.scale(b,$e),$e.vadd(g,$e),Mn.copy(d[R[0]]),C.vmult(Mn,Mn),B.vadd(Mn,Mn);for(let F=1;!y.shouldStop&&F<R.length-1;F++){An.copy(d[R[F]]),Tn.copy(d[R[F+1]]),C.vmult(An,An),C.vmult(Tn,Tn),B.vadd(An,An),B.vadd(Tn,Tn);let Z=$e.distanceTo(g);!(r.pointInTriangle($e,Mn,An,Tn)||r.pointInTriangle($e,An,Mn,Tn))||Z>p||this.reportIntersection(o,$e,s,i,E)}}}}_intersectTrimesh(t,e,n,i,s,a){let o=ax,c=fx,l=px,h=Lh,d=cx,u=lx,m=hx,g=dx,x=ux,p=t.indices;t.vertices;let f=this.from,y=this.to,v=this.direction;l.position.copy(n),l.quaternion.copy(e),ue.vectorToLocalFrame(n,e,v,d),ue.pointToLocalFrame(n,e,f,u),ue.pointToLocalFrame(n,e,y,m),m.x*=t.scale.x,m.y*=t.scale.y,m.z*=t.scale.z,u.x*=t.scale.x,u.y*=t.scale.y,u.z*=t.scale.z,m.vsub(u,d),d.normalize();let E=u.distanceSquared(m);t.tree.rayQuery(this,l,c);for(let R=0,T=c.length;!this.result.shouldStop&&R!==T;R++){let C=c[R];t.getNormal(C,o),t.getVertex(p[C*3],Mn),Mn.vsub(u,h);let B=d.dot(o),w=o.dot(h)/B;if(w<0)continue;d.scale(w,$e),$e.vadd(u,$e),t.getVertex(p[C*3+1],An),t.getVertex(p[C*3+2],Tn);let b=$e.distanceSquared(u);!(r.pointInTriangle($e,An,Mn,Tn)||r.pointInTriangle($e,Mn,An,Tn))||b>E||(ue.vectorToWorldFrame(e,o,x),ue.pointToWorldFrame(n,e,$e,g),this.reportIntersection(x,g,s,i,C))}c.length=0}reportIntersection(t,e,n,i,s){let a=this.from,o=this.to,c=a.distanceTo(e),l=this.result;if(!(this.skipBackfaces&&t.dot(this.direction)>0))switch(l.hitFaceIndex=typeof s<"u"?s:-1,this.mode){case r.ALL:this.hasHit=!0,l.set(a,o,t,e,n,i,c),l.hasHit=!0,this.callback(l);break;case r.CLOSEST:(c<l.distance||!l.hasHit)&&(this.hasHit=!0,l.hasHit=!0,l.set(a,o,t,e,n,i,c));break;case r.ANY:this.hasHit=!0,l.hasHit=!0,l.set(a,o,t,e,n,i,c),l.shouldStop=!0;break}}static pointInTriangle(t,e,n,i){i.vsub(e,Ui),n.vsub(e,Js),t.vsub(e,rc);let s=Ui.dot(Ui),a=Ui.dot(Js),o=Ui.dot(rc),c=Js.dot(Js),l=Js.dot(rc),h,d;return(h=c*o-a*l)>=0&&(d=s*l-a*o)>=0&&h+d<s*c-a*a}};cn.CLOSEST=vc.CLOSEST;cn.ANY=vc.ANY;cn.ALL=vc.ALL;var Ph=new tn,sc=[],Js=new _,rc=new _,K0=new _,Q0=new Xe,$e=new _,Mn=new _,An=new _,Tn=new _;new _;new As;var Ih={faceList:[0]},mo=new _,tx=new cn,ex=[],nx=new _,ix=new _,sx=new _,rx=new _,ox=new _,Lh=new _,ax=new _,cx=new _,lx=new _,hx=new _,ux=new _,dx=new _;new tn;var fx=[],px=new ue,Ui=new _,go=new _;function mx(r,t,e){e.vsub(r,Ui);let n=Ui.dot(t);return t.scale(n,go),go.vadd(r,go),e.distanceTo(go)}var wo=class r extends bo{static checkBounds(t,e,n){let i,s;n===0?(i=t.position.x,s=e.position.x):n===1?(i=t.position.y,s=e.position.y):n===2&&(i=t.position.z,s=e.position.z);let a=t.boundingRadius,o=e.boundingRadius,c=i+a;return s-o<c}static insertionSortX(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.x<=i.aabb.lowerBound.x);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortY(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.y<=i.aabb.lowerBound.y);s--)t[s+1]=t[s];t[s+1]=i}return t}static insertionSortZ(t){for(let e=1,n=t.length;e<n;e++){let i=t[e],s;for(s=e-1;s>=0&&!(t[s].aabb.lowerBound.z<=i.aabb.lowerBound.z);s--)t[s+1]=t[s];t[s+1]=i}return t}constructor(t){super(),this.axisList=[],this.world=null,this.axisIndex=0;let e=this.axisList;this._addBodyHandler=n=>{e.push(n.body)},this._removeBodyHandler=n=>{let i=e.indexOf(n.body);i!==-1&&e.splice(i,1)},t&&this.setWorld(t)}setWorld(t){this.axisList.length=0;for(let e=0;e<t.bodies.length;e++)this.axisList.push(t.bodies[e]);t.removeEventListener("addBody",this._addBodyHandler),t.removeEventListener("removeBody",this._removeBodyHandler),t.addEventListener("addBody",this._addBodyHandler),t.addEventListener("removeBody",this._removeBodyHandler),this.world=t,this.dirty=!0}collisionPairs(t,e,n){let i=this.axisList,s=i.length,a=this.axisIndex,o,c;for(this.dirty&&(this.sortList(),this.dirty=!1),o=0;o!==s;o++){let l=i[o];for(c=o+1;c<s;c++){let h=i[c];if(this.needBroadphaseCollision(l,h)){if(!r.checkBounds(l,h,a))break;this.intersectionTest(l,h,e,n)}}}}sortList(){let t=this.axisList,e=this.axisIndex,n=t.length;for(let i=0;i!==n;i++){let s=t[i];s.aabbNeedsUpdate&&s.updateAABB()}e===0?r.insertionSortX(t):e===1?r.insertionSortY(t):e===2&&r.insertionSortZ(t)}autoDetectAxis(){let t=0,e=0,n=0,i=0,s=0,a=0,o=this.axisList,c=o.length,l=1/c;for(let m=0;m!==c;m++){let g=o[m],x=g.position.x;t+=x,e+=x*x;let p=g.position.y;n+=p,i+=p*p;let f=g.position.z;s+=f,a+=f*f}let h=e-t*t*l,d=i-n*n*l,u=a-s*s*l;h>d?h>u?this.axisIndex=0:this.axisIndex=2:d>u?this.axisIndex=1:this.axisIndex=2}aabbQuery(t,e,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,s="x";i===1&&(s="y"),i===2&&(s="z");let a=this.axisList;e.lowerBound[s],e.upperBound[s];for(let o=0;o<a.length;o++){let c=a[o];c.aabbNeedsUpdate&&c.updateAABB(),c.aabb.overlaps(e)&&n.push(c)}return n}},So=class{static defaults(t,e){t===void 0&&(t={});for(let n in e)n in t||(t[n]=e[n]);return t}},lc=class r{constructor(t,e,n){n===void 0&&(n={}),n=So.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=t,this.bodyB=e,this.id=r.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(t&&t.wakeUp(),e&&e.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!0}disable(){let t=this.equations;for(let e=0;e<t.length;e++)t[e].enabled=!1}};lc.idCounter=0;var Eo=class{constructor(){this.spatial=new _,this.rotational=new _}multiplyElement(t){return t.spatial.dot(this.spatial)+t.rotational.dot(this.rotational)}multiplyVectors(t,e){return t.dot(this.spatial)+e.dot(this.rotational)}},nr=class r{constructor(t,e,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=r.idCounter++,this.minForce=n,this.maxForce=i,this.bi=t,this.bj=e,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Eo,this.jacobianElementB=new Eo,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(t,e,n){let i=e,s=t,a=n;this.a=4/(a*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(a*a*s*(1+4*i))}computeB(t,e,n){let i=this.computeGW(),s=this.computeGq(),a=this.computeGiMf();return-s*t-i*e-a*n}computeGq(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.position,a=i.position;return t.spatial.dot(s)+e.spatial.dot(a)}computeGW(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.velocity,a=i.velocity,o=n.angularVelocity,c=i.angularVelocity;return t.multiplyVectors(s,o)+e.multiplyVectors(a,c)}computeGWlambda(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.vlambda,a=i.vlambda,o=n.wlambda,c=i.wlambda;return t.multiplyVectors(s,o)+e.multiplyVectors(a,c)}computeGiMf(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.force,a=n.torque,o=i.force,c=i.torque,l=n.invMassSolve,h=i.invMassSolve;return s.scale(l,Nh),o.scale(h,Dh),n.invInertiaWorldSolve.vmult(a,Uh),i.invInertiaWorldSolve.vmult(c,Fh),t.multiplyVectors(Nh,Uh)+e.multiplyVectors(Dh,Fh)}computeGiMGt(){let t=this.jacobianElementA,e=this.jacobianElementB,n=this.bi,i=this.bj,s=n.invMassSolve,a=i.invMassSolve,o=n.invInertiaWorldSolve,c=i.invInertiaWorldSolve,l=s+a;return o.vmult(t.rotational,xo),l+=xo.dot(t.rotational),c.vmult(e.rotational,xo),l+=xo.dot(e.rotational),l}addToWlambda(t){let e=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,s=this.bj,a=gx;i.vlambda.addScaledVector(i.invMassSolve*t,e.spatial,i.vlambda),s.vlambda.addScaledVector(s.invMassSolve*t,n.spatial,s.vlambda),i.invInertiaWorldSolve.vmult(e.rotational,a),i.wlambda.addScaledVector(t,a,i.wlambda),s.invInertiaWorldSolve.vmult(n.rotational,a),s.wlambda.addScaledVector(t,a,s.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};nr.idCounter=0;var Nh=new _,Dh=new _,Uh=new _,Fh=new _,xo=new _,gx=new _,hc=class extends nr{constructor(t,e,n){n===void 0&&(n=1e6),super(t,e,0,n),this.restitution=0,this.ri=new _,this.rj=new _,this.ni=new _}computeB(t){let e=this.a,n=this.b,i=this.bi,s=this.bj,a=this.ri,o=this.rj,c=xx,l=yx,h=i.velocity,d=i.angularVelocity;i.force,i.torque;let u=s.velocity,m=s.angularVelocity;s.force,s.torque;let g=vx,x=this.jacobianElementA,p=this.jacobianElementB,f=this.ni;a.cross(f,c),o.cross(f,l),f.negate(x.spatial),c.negate(x.rotational),p.spatial.copy(f),p.rotational.copy(l),g.copy(s.position),g.vadd(o,g),g.vsub(i.position,g),g.vsub(a,g);let y=f.dot(g),v=this.restitution+1,E=v*u.dot(f)-v*h.dot(f)+m.dot(l)-d.dot(c),R=this.computeGiMf();return-y*e-E*n-t*R}getImpactVelocityAlongNormal(){let t=_x,e=Mx,n=bx,i=wx,s=Sx;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,t),this.bj.getVelocityAtWorldPoint(i,e),t.vsub(e,s),this.ni.dot(s)}},xx=new _,yx=new _,vx=new _,_x=new _,Mx=new _,bx=new _,wx=new _,Sx=new _;var ov=new _,av=new _;var cv=new _,lv=new _;new _;new _;var hv=new _,uv=new _;var dv=new _,fv=new _,Ao=class extends nr{constructor(t,e,n){super(t,e,-n,n),this.ri=new _,this.rj=new _,this.t=new _}computeB(t){this.a;let e=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,s=Ex,a=Ax,o=this.t;n.cross(o,s),i.cross(o,a);let c=this.jacobianElementA,l=this.jacobianElementB;o.negate(c.spatial),s.negate(c.rotational),l.spatial.copy(o),l.rotational.copy(a);let h=this.computeGW(),d=this.computeGiMf();return-h*e-t*d}},Ex=new _,Ax=new _,pi=class r{constructor(t,e,n){n=So.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=r.idCounter++,this.materials=[t,e],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};pi.idCounter=0;var mi=class r{constructor(t){t===void 0&&(t={});let e="";typeof t=="string"&&(e=t,t={}),this.name=e,this.id=r.idCounter++,this.friction=typeof t.friction<"u"?t.friction:-1,this.restitution=typeof t.restitution<"u"?t.restitution:-1}};mi.idCounter=0;var pv=new _,mv=new _,gv=new _,xv=new _,yv=new _,vv=new _,_v=new _,Mv=new _,bv=new _,wv=new _,Sv=new _;var Ev=new _,Av=new _;new _;new _;new _;var Tv=new _,Cv=new _,Rv=new _;new cn;new _;var Pv=new _,Iv=new _,Lv=[new _(1,0,0),new _(0,1,0),new _(0,0,1)],Nv=new _;var Dv=new _,Uv=new _,Fv=new _;var Bv=new _,Ov=new _,zv=new _,Vv=new _;var kv=new _,Hv=new _,Gv=new _;var Wv=new _,qv=new _;var Xv=new _,Yv=new _,Zv=new _,$v=new _,jv=new _,Jv=new _,Kv=new _;var To=class extends Ct{constructor(){super({type:Ct.types.PLANE}),this.worldNormal=new _,this.worldNormalNeedsUpdate=!0,this.boundingSphereRadius=Number.MAX_VALUE}computeWorldNormal(t){let e=this.worldNormal;e.set(0,0,1),t.vmult(e,e),this.worldNormalNeedsUpdate=!1}calculateLocalInertia(t,e){return e===void 0&&(e=new _),e}volume(){return Number.MAX_VALUE}calculateWorldAABB(t,e,n,i){Wn.set(0,0,1),e.vmult(Wn,Wn);let s=Number.MAX_VALUE;n.set(-s,-s,-s),i.set(s,s,s),Wn.x===1?i.x=t.x:Wn.x===-1&&(n.x=t.x),Wn.y===1?i.y=t.y:Wn.y===-1&&(n.y=t.y),Wn.z===1?i.z=t.z:Wn.z===-1&&(n.z=t.z)}updateBoundingSphereRadius(){this.boundingSphereRadius=Number.MAX_VALUE}},Wn=new _;var Qv=new _,t_=new _,e_=new _,n_=new _,i_=new _,s_=new _,r_=new _,o_=new _,a_=new _;var c_=new _,l_=new tn;var h_=new _,u_=new tn,d_=new _,f_=new _,p_=new _,m_=new _,g_=new _,x_=new _,y_=new _,v_=new tn,__=new _,M_=new ue,b_=new tn,uc=class{constructor(){this.equations=[]}solve(t,e){return 0}addEquation(t){t.enabled&&!t.bi.isTrigger&&!t.bj.isTrigger&&this.equations.push(t)}removeEquation(t){let e=this.equations,n=e.indexOf(t);n!==-1&&e.splice(n,1)}removeAllEquations(){this.equations.length=0}},dc=class extends uc{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(t,e){let n=0,i=this.iterations,s=this.tolerance*this.tolerance,a=this.equations,o=a.length,c=e.bodies,l=c.length,h=t,d,u,m,g,x,p;if(o!==0)for(let E=0;E!==l;E++)c[E].updateSolveMassProperties();let f=Cx,y=Rx,v=Tx;f.length=o,y.length=o,v.length=o;for(let E=0;E!==o;E++){let R=a[E];v[E]=0,y[E]=R.computeB(h),f[E]=1/R.computeC()}if(o!==0){for(let T=0;T!==l;T++){let C=c[T],B=C.vlambda,w=C.wlambda;B.set(0,0,0),w.set(0,0,0)}for(n=0;n!==i;n++){g=0;for(let T=0;T!==o;T++){let C=a[T];d=y[T],u=f[T],p=v[T],x=C.computeGWlambda(),m=u*(d-x-C.eps*p),p+m<C.minForce?m=C.minForce-p:p+m>C.maxForce&&(m=C.maxForce-p),v[T]+=m,g+=m>0?m:-m,C.addToWlambda(m)}if(g*g<s)break}for(let T=0;T!==l;T++){let C=c[T],B=C.velocity,w=C.angularVelocity;C.vlambda.vmul(C.linearFactor,C.vlambda),B.vadd(C.vlambda,B),C.wlambda.vmul(C.angularFactor,C.wlambda),w.vadd(C.wlambda,w)}let E=a.length,R=1/h;for(;E--;)a[E].multiplier=v[E]*R}return n}},Tx=[],Cx=[],Rx=[];var w_=ne.STATIC;var fc=class{constructor(){this.objects=[],this.type=Object}release(){let t=arguments.length;for(let e=0;e!==t;e++)this.objects.push(e<0||arguments.length<=e?void 0:arguments[e]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(t){let e=this.objects;for(;e.length>t;)e.pop();for(;e.length<t;)e.push(this.constructObject());return this}},pc=class extends fc{constructor(){super(...arguments),this.type=_}constructObject(){return new _}},ye={sphereSphere:Ct.types.SPHERE,spherePlane:Ct.types.SPHERE|Ct.types.PLANE,boxBox:Ct.types.BOX|Ct.types.BOX,sphereBox:Ct.types.SPHERE|Ct.types.BOX,planeBox:Ct.types.PLANE|Ct.types.BOX,convexConvex:Ct.types.CONVEXPOLYHEDRON,sphereConvex:Ct.types.SPHERE|Ct.types.CONVEXPOLYHEDRON,planeConvex:Ct.types.PLANE|Ct.types.CONVEXPOLYHEDRON,boxConvex:Ct.types.BOX|Ct.types.CONVEXPOLYHEDRON,sphereHeightfield:Ct.types.SPHERE|Ct.types.HEIGHTFIELD,boxHeightfield:Ct.types.BOX|Ct.types.HEIGHTFIELD,convexHeightfield:Ct.types.CONVEXPOLYHEDRON|Ct.types.HEIGHTFIELD,sphereParticle:Ct.types.PARTICLE|Ct.types.SPHERE,planeParticle:Ct.types.PLANE|Ct.types.PARTICLE,boxParticle:Ct.types.BOX|Ct.types.PARTICLE,convexParticle:Ct.types.PARTICLE|Ct.types.CONVEXPOLYHEDRON,cylinderCylinder:Ct.types.CYLINDER,sphereCylinder:Ct.types.SPHERE|Ct.types.CYLINDER,planeCylinder:Ct.types.PLANE|Ct.types.CYLINDER,boxCylinder:Ct.types.BOX|Ct.types.CYLINDER,convexCylinder:Ct.types.CONVEXPOLYHEDRON|Ct.types.CYLINDER,heightfieldCylinder:Ct.types.HEIGHTFIELD|Ct.types.CYLINDER,particleCylinder:Ct.types.PARTICLE|Ct.types.CYLINDER,sphereTrimesh:Ct.types.SPHERE|Ct.types.TRIMESH,planeTrimesh:Ct.types.PLANE|Ct.types.TRIMESH},mc=class{get[ye.sphereSphere](){return this.sphereSphere}get[ye.spherePlane](){return this.spherePlane}get[ye.boxBox](){return this.boxBox}get[ye.sphereBox](){return this.sphereBox}get[ye.planeBox](){return this.planeBox}get[ye.convexConvex](){return this.convexConvex}get[ye.sphereConvex](){return this.sphereConvex}get[ye.planeConvex](){return this.planeConvex}get[ye.boxConvex](){return this.boxConvex}get[ye.sphereHeightfield](){return this.sphereHeightfield}get[ye.boxHeightfield](){return this.boxHeightfield}get[ye.convexHeightfield](){return this.convexHeightfield}get[ye.sphereParticle](){return this.sphereParticle}get[ye.planeParticle](){return this.planeParticle}get[ye.boxParticle](){return this.boxParticle}get[ye.convexParticle](){return this.convexParticle}get[ye.cylinderCylinder](){return this.convexConvex}get[ye.sphereCylinder](){return this.sphereConvex}get[ye.planeCylinder](){return this.planeConvex}get[ye.boxCylinder](){return this.boxConvex}get[ye.convexCylinder](){return this.convexConvex}get[ye.heightfieldCylinder](){return this.heightfieldCylinder}get[ye.particleCylinder](){return this.particleCylinder}get[ye.sphereTrimesh](){return this.sphereTrimesh}get[ye.planeTrimesh](){return this.planeTrimesh}constructor(t){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new pc,this.world=t,this.currentContactMaterial=t.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(t,e,n,i,s,a){let o;this.contactPointPool.length?(o=this.contactPointPool.pop(),o.bi=t,o.bj=e):o=new hc(t,e),o.enabled=t.collisionResponse&&e.collisionResponse&&n.collisionResponse&&i.collisionResponse;let c=this.currentContactMaterial;o.restitution=c.restitution,o.setSpookParams(c.contactEquationStiffness,c.contactEquationRelaxation,this.world.dt);let l=n.material||t.material,h=i.material||e.material;return l&&h&&l.restitution>=0&&h.restitution>=0&&(o.restitution=l.restitution*h.restitution),o.si=s||n,o.sj=a||i,o}createFrictionEquationsFromContact(t,e){let n=t.bi,i=t.bj,s=t.si,a=t.sj,o=this.world,c=this.currentContactMaterial,l=c.friction,h=s.material||n.material,d=a.material||i.material;if(h&&d&&h.friction>=0&&d.friction>=0&&(l=h.friction*d.friction),l>0){let u=l*(o.frictionGravity||o.gravity).length(),m=n.invMass+i.invMass;m>0&&(m=1/m);let g=this.frictionEquationPool,x=g.length?g.pop():new Ao(n,i,u*m),p=g.length?g.pop():new Ao(n,i,u*m);return x.bi=p.bi=n,x.bj=p.bj=i,x.minForce=p.minForce=-u*m,x.maxForce=p.maxForce=u*m,x.ri.copy(t.ri),x.rj.copy(t.rj),p.ri.copy(t.ri),p.rj.copy(t.rj),t.ni.tangents(x.t,p.t),x.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,o.dt),p.setSpookParams(c.frictionEquationStiffness,c.frictionEquationRelaxation,o.dt),x.enabled=p.enabled=t.enabled,e.push(x,p),!0}return!1}createFrictionFromAverage(t){let e=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(e,this.frictionResult)||t===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];Di.setZero(),ws.setZero(),Ss.setZero();let s=e.bi;e.bj;for(let o=0;o!==t;o++)e=this.result[this.result.length-1-o],e.bi!==s?(Di.vadd(e.ni,Di),ws.vadd(e.ri,ws),Ss.vadd(e.rj,Ss)):(Di.vsub(e.ni,Di),ws.vadd(e.rj,ws),Ss.vadd(e.ri,Ss));let a=1/t;ws.scale(a,n.ri),Ss.scale(a,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),Di.normalize(),Di.tangents(n.t,i.t)}getContacts(t,e,n,i,s,a,o){this.contactPointPool=s,this.frictionEquationPool=o,this.result=i,this.frictionResult=a;let c=Lx,l=Nx,h=Px,d=Ix;for(let u=0,m=t.length;u!==m;u++){let g=t[u],x=e[u],p=null;g.material&&x.material&&(p=n.getContactMaterial(g.material,x.material)||null);let f=g.type&ne.KINEMATIC&&x.type&ne.STATIC||g.type&ne.STATIC&&x.type&ne.KINEMATIC||g.type&ne.KINEMATIC&&x.type&ne.KINEMATIC;for(let y=0;y<g.shapes.length;y++){g.quaternion.mult(g.shapeOrientations[y],c),g.quaternion.vmult(g.shapeOffsets[y],h),h.vadd(g.position,h);let v=g.shapes[y];for(let E=0;E<x.shapes.length;E++){x.quaternion.mult(x.shapeOrientations[E],l),x.quaternion.vmult(x.shapeOffsets[E],d),d.vadd(x.position,d);let R=x.shapes[E];if(!(v.collisionFilterMask&R.collisionFilterGroup&&R.collisionFilterMask&v.collisionFilterGroup)||h.distanceTo(d)>v.boundingSphereRadius+R.boundingSphereRadius)continue;let T=null;v.material&&R.material&&(T=n.getContactMaterial(v.material,R.material)||null),this.currentContactMaterial=T||p||n.defaultContactMaterial;let C=v.type|R.type,B=this[C];if(B){let w=!1;v.type<R.type?w=B.call(this,v,R,h,d,c,l,g,x,v,R,f):w=B.call(this,R,v,d,h,l,c,x,g,v,R,f),w&&f&&(n.shapeOverlapKeeper.set(v.id,R.id),n.bodyOverlapKeeper.set(g.id,x.id))}}}}}sphereSphere(t,e,n,i,s,a,o,c,l,h,d){if(d)return n.distanceSquared(i)<(t.radius+e.radius)**2;let u=this.createContactEquation(o,c,t,e,l,h);i.vsub(n,u.ni),u.ni.normalize(),u.ri.copy(u.ni),u.rj.copy(u.ni),u.ri.scale(t.radius,u.ri),u.rj.scale(-e.radius,u.rj),u.ri.vadd(n,u.ri),u.ri.vsub(o.position,u.ri),u.rj.vadd(i,u.rj),u.rj.vsub(c.position,u.rj),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}spherePlane(t,e,n,i,s,a,o,c,l,h,d){let u=this.createContactEquation(o,c,t,e,l,h);if(u.ni.set(0,0,1),a.vmult(u.ni,u.ni),u.ni.negate(u.ni),u.ni.normalize(),u.ni.scale(t.radius,u.ri),n.vsub(i,yo),u.ni.scale(u.ni.dot(yo),Bh),yo.vsub(Bh,u.rj),-yo.dot(u.ni)<=t.radius){if(d)return!0;let m=u.ri,g=u.rj;m.vadd(n,m),m.vsub(o.position,m),g.vadd(i,g),g.vsub(c.position,g),this.result.push(u),this.createFrictionEquationsFromContact(u,this.frictionResult)}}boxBox(t,e,n,i,s,a,o,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e.convexPolyhedronRepresentation,n,i,s,a,o,c,t,e,d)}sphereBox(t,e,n,i,s,a,o,c,l,h,d){let u=this.v3pool,m=ry;n.vsub(i,vo),e.getSideNormals(m,a);let g=t.radius,x=!1,p=ay,f=cy,y=ly,v=null,E=0,R=0,T=0,C=null;for(let N=0,K=m.length;N!==K&&x===!1;N++){let V=ny;V.copy(m[N]);let G=V.length();V.normalize();let it=vo.dot(V);if(it<G+g&&it>0){let nt=iy,tt=sy;nt.copy(m[(N+1)%3]),tt.copy(m[(N+2)%3]);let $=nt.length(),rt=tt.length();nt.normalize(),tt.normalize();let xt=vo.dot(nt),At=vo.dot(tt);if(xt<$&&xt>-$&&At<rt&&At>-rt){let _t=Math.abs(it-G-g);if((C===null||_t<C)&&(C=_t,R=xt,T=At,v=G,p.copy(V),f.copy(nt),y.copy(tt),E++,d))return!0}}}if(E){x=!0;let N=this.createContactEquation(o,c,t,e,l,h);p.scale(-g,N.ri),N.ni.copy(p),N.ni.negate(N.ni),p.scale(v,p),f.scale(R,f),p.vadd(f,p),y.scale(T,y),p.vadd(y,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(o.position,N.ri),N.rj.vadd(i,N.rj),N.rj.vsub(c.position,N.rj),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}let B=u.get(),w=oy;for(let N=0;N!==2&&!x;N++)for(let K=0;K!==2&&!x;K++)for(let V=0;V!==2&&!x;V++)if(B.set(0,0,0),N?B.vadd(m[0],B):B.vsub(m[0],B),K?B.vadd(m[1],B):B.vsub(m[1],B),V?B.vadd(m[2],B):B.vsub(m[2],B),i.vadd(B,w),w.vsub(n,w),w.lengthSquared()<g*g){if(d)return!0;x=!0;let G=this.createContactEquation(o,c,t,e,l,h);G.ri.copy(w),G.ri.normalize(),G.ni.copy(G.ri),G.ri.scale(g,G.ri),G.rj.copy(B),G.ri.vadd(n,G.ri),G.ri.vsub(o.position,G.ri),G.rj.vadd(i,G.rj),G.rj.vsub(c.position,G.rj),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult)}u.release(B),B=null;let b=u.get(),F=u.get(),Z=u.get(),O=u.get(),P=u.get(),L=m.length;for(let N=0;N!==L&&!x;N++)for(let K=0;K!==L&&!x;K++)if(N%3!==K%3){m[K].cross(m[N],b),b.normalize(),m[N].vadd(m[K],F),Z.copy(n),Z.vsub(F,Z),Z.vsub(i,Z);let V=Z.dot(b);b.scale(V,O);let G=0;for(;G===N%3||G===K%3;)G++;P.copy(n),P.vsub(O,P),P.vsub(F,P),P.vsub(i,P);let it=Math.abs(V),nt=P.length();if(it<m[G].length()&&nt<g){if(d)return!0;x=!0;let tt=this.createContactEquation(o,c,t,e,l,h);F.vadd(O,tt.rj),tt.rj.copy(tt.rj),P.negate(tt.ni),tt.ni.normalize(),tt.ri.copy(tt.rj),tt.ri.vadd(i,tt.ri),tt.ri.vsub(n,tt.ri),tt.ri.normalize(),tt.ri.scale(g,tt.ri),tt.ri.vadd(n,tt.ri),tt.ri.vsub(o.position,tt.ri),tt.rj.vadd(i,tt.rj),tt.rj.vsub(c.position,tt.rj),this.result.push(tt),this.createFrictionEquationsFromContact(tt,this.frictionResult)}}u.release(b,F,Z,O,P)}planeBox(t,e,n,i,s,a,o,c,l,h,d){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,e.convexPolyhedronRepresentation.id=e.id,this.planeConvex(t,e.convexPolyhedronRepresentation,n,i,s,a,o,c,t,e,d)}convexConvex(t,e,n,i,s,a,o,c,l,h,d,u,m){let g=Sy;if(!(n.distanceTo(i)>t.boundingSphereRadius+e.boundingSphereRadius)&&t.findSeparatingAxis(e,n,s,i,a,g,u,m)){let x=[],p=Ey;t.clipAgainstHull(n,s,e,i,a,g,-100,100,x);let f=0;for(let y=0;y!==x.length;y++){if(d)return!0;let v=this.createContactEquation(o,c,t,e,l,h),E=v.ri,R=v.rj;g.negate(v.ni),x[y].normal.negate(p),p.scale(x[y].depth,p),x[y].point.vadd(p,E),R.copy(x[y].point),E.vsub(n,E),R.vsub(i,R),E.vadd(n,E),E.vsub(o.position,E),R.vadd(i,R),R.vsub(c.position,R),this.result.push(v),f++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(v,this.frictionResult)}this.enableFrictionReduction&&f&&this.createFrictionFromAverage(f)}}sphereConvex(t,e,n,i,s,a,o,c,l,h,d){let u=this.v3pool;n.vsub(i,hy);let m=e.faceNormals,g=e.faces,x=e.vertices,p=t.radius,f=!1;for(let y=0;y!==x.length;y++){let v=x[y],E=py;a.vmult(v,E),i.vadd(E,E);let R=fy;if(E.vsub(n,R),R.lengthSquared()<p*p){if(d)return!0;f=!0;let T=this.createContactEquation(o,c,t,e,l,h);T.ri.copy(R),T.ri.normalize(),T.ni.copy(T.ri),T.ri.scale(p,T.ri),E.vsub(i,T.rj),T.ri.vadd(n,T.ri),T.ri.vsub(o.position,T.ri),T.rj.vadd(i,T.rj),T.rj.vsub(c.position,T.rj),this.result.push(T),this.createFrictionEquationsFromContact(T,this.frictionResult);return}}for(let y=0,v=g.length;y!==v&&f===!1;y++){let E=m[y],R=g[y],T=my;a.vmult(E,T);let C=gy;a.vmult(x[R[0]],C),C.vadd(i,C);let B=xy;T.scale(-p,B),n.vadd(B,B);let w=yy;B.vsub(C,w);let b=w.dot(T),F=vy;if(n.vsub(C,F),b<0&&F.dot(T)>0){let Z=[];for(let O=0,P=R.length;O!==P;O++){let L=u.get();a.vmult(x[R[O]],L),i.vadd(L,L),Z.push(L)}if(ey(Z,T,n)){if(d)return!0;f=!0;let O=this.createContactEquation(o,c,t,e,l,h);T.scale(-p,O.ri),T.negate(O.ni);let P=u.get();T.scale(-b,P);let L=u.get();T.scale(-p,L),n.vsub(i,O.rj),O.rj.vadd(L,O.rj),O.rj.vadd(P,O.rj),O.rj.vadd(i,O.rj),O.rj.vsub(c.position,O.rj),O.ri.vadd(n,O.ri),O.ri.vsub(o.position,O.ri),u.release(P),u.release(L),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult);for(let N=0,K=Z.length;N!==K;N++)u.release(Z[N]);return}else for(let O=0;O!==R.length;O++){let P=u.get(),L=u.get();a.vmult(x[R[(O+1)%R.length]],P),a.vmult(x[R[(O+2)%R.length]],L),i.vadd(P,P),i.vadd(L,L);let N=uy;L.vsub(P,N);let K=dy;N.unit(K);let V=u.get(),G=u.get();n.vsub(P,G);let it=G.dot(K);K.scale(it,V),V.vadd(P,V);let nt=u.get();if(V.vsub(n,nt),it>0&&it*it<N.lengthSquared()&&nt.lengthSquared()<p*p){if(d)return!0;let tt=this.createContactEquation(o,c,t,e,l,h);V.vsub(i,tt.rj),V.vsub(n,tt.ni),tt.ni.normalize(),tt.ni.scale(p,tt.ri),tt.rj.vadd(i,tt.rj),tt.rj.vsub(c.position,tt.rj),tt.ri.vadd(n,tt.ri),tt.ri.vsub(o.position,tt.ri),this.result.push(tt),this.createFrictionEquationsFromContact(tt,this.frictionResult);for(let $=0,rt=Z.length;$!==rt;$++)u.release(Z[$]);u.release(P),u.release(L),u.release(V),u.release(nt),u.release(G);return}u.release(P),u.release(L),u.release(V),u.release(nt),u.release(G)}for(let O=0,P=Z.length;O!==P;O++)u.release(Z[O])}}}planeConvex(t,e,n,i,s,a,o,c,l,h,d){let u=_y,m=My;m.set(0,0,1),s.vmult(m,m);let g=0,x=by;for(let p=0;p!==e.vertices.length;p++)if(u.copy(e.vertices[p]),a.vmult(u,u),i.vadd(u,u),u.vsub(n,x),m.dot(x)<=0){if(d)return!0;let y=this.createContactEquation(o,c,t,e,l,h),v=wy;m.scale(m.dot(x),v),u.vsub(v,v),v.vsub(n,y.ri),y.ni.copy(m),u.vsub(i,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(o.position,y.ri),y.rj.vadd(i,y.rj),y.rj.vsub(c.position,y.rj),this.result.push(y),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}boxConvex(t,e,n,i,s,a,o,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(t.convexPolyhedronRepresentation,e,n,i,s,a,o,c,t,e,d)}sphereHeightfield(t,e,n,i,s,a,o,c,l,h,d){let u=e.data,m=t.radius,g=e.elementSize,x=By,p=Fy;ue.pointToLocalFrame(i,a,n,p);let f=Math.floor((p.x-m)/g)-1,y=Math.ceil((p.x+m)/g)+1,v=Math.floor((p.y-m)/g)-1,E=Math.ceil((p.y+m)/g)+1;if(y<0||E<0||f>u.length||v>u[0].length)return;f<0&&(f=0),y<0&&(y=0),v<0&&(v=0),E<0&&(E=0),f>=u.length&&(f=u.length-1),y>=u.length&&(y=u.length-1),E>=u[0].length&&(E=u[0].length-1),v>=u[0].length&&(v=u[0].length-1);let R=[];e.getRectMinMax(f,v,y,E,R);let T=R[0],C=R[1];if(p.z-m>C||p.z+m<T)return;let B=this.result;for(let w=f;w<y;w++)for(let b=v;b<E;b++){let F=B.length,Z=!1;if(e.getConvexTrianglePillar(w,b,!1),ue.pointToWorldFrame(i,a,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(Z=this.sphereConvex(t,e.pillarConvex,n,x,s,a,o,c,t,e,d)),d&&Z||(e.getConvexTrianglePillar(w,b,!0),ue.pointToWorldFrame(i,a,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(Z=this.sphereConvex(t,e.pillarConvex,n,x,s,a,o,c,t,e,d)),d&&Z))return!0;if(B.length-F>2)return}}boxHeightfield(t,e,n,i,s,a,o,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexHeightfield(t.convexPolyhedronRepresentation,e,n,i,s,a,o,c,t,e,d)}convexHeightfield(t,e,n,i,s,a,o,c,l,h,d){let u=e.data,m=e.elementSize,g=t.boundingSphereRadius,x=Dy,p=Uy,f=Ny;ue.pointToLocalFrame(i,a,n,f);let y=Math.floor((f.x-g)/m)-1,v=Math.ceil((f.x+g)/m)+1,E=Math.floor((f.y-g)/m)-1,R=Math.ceil((f.y+g)/m)+1;if(v<0||R<0||y>u.length||E>u[0].length)return;y<0&&(y=0),v<0&&(v=0),E<0&&(E=0),R<0&&(R=0),y>=u.length&&(y=u.length-1),v>=u.length&&(v=u.length-1),R>=u[0].length&&(R=u[0].length-1),E>=u[0].length&&(E=u[0].length-1);let T=[];e.getRectMinMax(y,E,v,R,T);let C=T[0],B=T[1];if(!(f.z-g>B||f.z+g<C))for(let w=y;w<v;w++)for(let b=E;b<R;b++){let F=!1;if(e.getConvexTrianglePillar(w,b,!1),ue.pointToWorldFrame(i,a,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(F=this.convexConvex(t,e.pillarConvex,n,x,s,a,o,c,null,null,d,p,null)),d&&F||(e.getConvexTrianglePillar(w,b,!0),ue.pointToWorldFrame(i,a,e.pillarOffset,x),n.distanceTo(x)<e.pillarConvex.boundingSphereRadius+t.boundingSphereRadius&&(F=this.convexConvex(t,e.pillarConvex,n,x,s,a,o,c,null,null,d,p,null)),d&&F))return!0}}sphereParticle(t,e,n,i,s,a,o,c,l,h,d){let u=Ry;if(u.set(0,0,1),i.vsub(n,u),u.lengthSquared()<=t.radius*t.radius){if(d)return!0;let g=this.createContactEquation(c,o,e,t,l,h);u.normalize(),g.rj.copy(u),g.rj.scale(t.radius,g.rj),g.ni.copy(u),g.ni.negate(g.ni),g.ri.set(0,0,0),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}}planeParticle(t,e,n,i,s,a,o,c,l,h,d){let u=Ay;u.set(0,0,1),o.quaternion.vmult(u,u);let m=Ty;if(i.vsub(o.position,m),u.dot(m)<=0){if(d)return!0;let x=this.createContactEquation(c,o,e,t,l,h);x.ni.copy(u),x.ni.negate(x.ni),x.ri.set(0,0,0);let p=Cy;u.scale(u.dot(i),p),i.vsub(p,p),x.rj.copy(p),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult)}}boxParticle(t,e,n,i,s,a,o,c,l,h,d){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexParticle(t.convexPolyhedronRepresentation,e,n,i,s,a,o,c,t,e,d)}convexParticle(t,e,n,i,s,a,o,c,l,h,d){let u=-1,m=Iy,g=Ly,x=null,p=Py;if(p.copy(i),p.vsub(n,p),s.conjugate(Oh),Oh.vmult(p,p),t.pointIsInside(p)){t.worldVerticesNeedsUpdate&&t.computeWorldVertices(n,s),t.worldFaceNormalsNeedsUpdate&&t.computeWorldFaceNormals(s);for(let f=0,y=t.faces.length;f!==y;f++){let v=[t.worldVertices[t.faces[f][0]]],E=t.worldFaceNormals[f];i.vsub(v[0],zh);let R=-E.dot(zh);if(x===null||Math.abs(R)<Math.abs(x)){if(d)return!0;x=R,u=f,m.copy(E)}}if(u!==-1){let f=this.createContactEquation(c,o,e,t,l,h);m.scale(x,g),g.vadd(i,g),g.vsub(n,g),f.rj.copy(g),m.negate(f.ni),f.ri.set(0,0,0);let y=f.ri,v=f.rj;y.vadd(i,y),y.vsub(c.position,y),v.vadd(n,v),v.vsub(o.position,v),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(t,e,n,i,s,a,o,c,l,h,d){return this.convexHeightfield(e,t,i,n,a,s,c,o,l,h,d)}particleCylinder(t,e,n,i,s,a,o,c,l,h,d){return this.convexParticle(e,t,i,n,a,s,c,o,l,h,d)}sphereTrimesh(t,e,n,i,s,a,o,c,l,h,d){let u=kx,m=Hx,g=Gx,x=Wx,p=qx,f=Xx,y=jx,v=Vx,E=Ox,R=Jx;ue.pointToLocalFrame(i,a,n,p);let T=t.radius;y.lowerBound.set(p.x-T,p.y-T,p.z-T),y.upperBound.set(p.x+T,p.y+T,p.z+T),e.getTrianglesInAABB(y,R);let C=zx,B=t.radius*t.radius;for(let O=0;O<R.length;O++)for(let P=0;P<3;P++)if(e.getVertex(e.indices[R[O]*3+P],C),C.vsub(p,E),E.lengthSquared()<=B){if(v.copy(C),ue.pointToWorldFrame(i,a,v,C),C.vsub(n,E),d)return!0;let L=this.createContactEquation(o,c,t,e,l,h);L.ni.copy(E),L.ni.normalize(),L.ri.copy(L.ni),L.ri.scale(t.radius,L.ri),L.ri.vadd(n,L.ri),L.ri.vsub(o.position,L.ri),L.rj.copy(C),L.rj.vsub(c.position,L.rj),this.result.push(L),this.createFrictionEquationsFromContact(L,this.frictionResult)}for(let O=0;O<R.length;O++)for(let P=0;P<3;P++){e.getVertex(e.indices[R[O]*3+P],u),e.getVertex(e.indices[R[O]*3+(P+1)%3],m),m.vsub(u,g),p.vsub(m,f);let L=f.dot(g);p.vsub(u,f);let N=f.dot(g);if(N>0&&L<0&&(p.vsub(u,f),x.copy(g),x.normalize(),N=f.dot(x),x.scale(N,f),f.vadd(u,f),f.distanceTo(p)<t.radius)){if(d)return!0;let V=this.createContactEquation(o,c,t,e,l,h);f.vsub(p,V.ni),V.ni.normalize(),V.ni.scale(t.radius,V.ri),V.ri.vadd(n,V.ri),V.ri.vsub(o.position,V.ri),ue.pointToWorldFrame(i,a,f,f),f.vsub(c.position,V.rj),ue.vectorToWorldFrame(a,V.ni,V.ni),ue.vectorToWorldFrame(a,V.ri,V.ri),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}}let w=Yx,b=Zx,F=$x,Z=Bx;for(let O=0,P=R.length;O!==P;O++){e.getTriangleVertices(R[O],w,b,F),e.getNormal(R[O],Z),p.vsub(w,f);let L=f.dot(Z);if(Z.scale(L,f),p.vsub(f,f),L=f.distanceTo(p),cn.pointInTriangle(f,w,b,F)&&L<t.radius){if(d)return!0;let N=this.createContactEquation(o,c,t,e,l,h);f.vsub(p,N.ni),N.ni.normalize(),N.ni.scale(t.radius,N.ri),N.ri.vadd(n,N.ri),N.ri.vsub(o.position,N.ri),ue.pointToWorldFrame(i,a,f,f),f.vsub(c.position,N.rj),ue.vectorToWorldFrame(a,N.ni,N.ni),ue.vectorToWorldFrame(a,N.ri,N.ri),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult)}}R.length=0}planeTrimesh(t,e,n,i,s,a,o,c,l,h,d){let u=new _,m=Dx;m.set(0,0,1),s.vmult(m,m);for(let g=0;g<e.vertices.length/3;g++){e.getVertex(g,u);let x=new _;x.copy(u),ue.pointToWorldFrame(i,a,x,u);let p=Ux;if(u.vsub(n,p),m.dot(p)<=0){if(d)return!0;let y=this.createContactEquation(o,c,t,e,l,h);y.ni.copy(m);let v=Fx;m.scale(p.dot(m),v),u.vsub(v,v),y.ri.copy(v),y.ri.vsub(o.position,y.ri),y.rj.copy(u),y.rj.vsub(c.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}}},Di=new _,ws=new _,Ss=new _,Px=new _,Ix=new _,Lx=new Xe,Nx=new Xe,Dx=new _,Ux=new _,Fx=new _,Bx=new _,Ox=new _;new _;var zx=new _,Vx=new _,kx=new _,Hx=new _,Gx=new _,Wx=new _,qx=new _,Xx=new _,Yx=new _,Zx=new _,$x=new _,jx=new tn,Jx=[],yo=new _,Bh=new _,Kx=new _,Qx=new _,ty=new _;function ey(r,t,e){let n=null,i=r.length;for(let s=0;s!==i;s++){let a=r[s],o=Kx;r[(s+1)%i].vsub(a,o);let c=Qx;o.cross(t,c);let l=ty;e.vsub(a,l);let h=c.dot(l);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var vo=new _,ny=new _,iy=new _,sy=new _,ry=[new _,new _,new _,new _,new _,new _],oy=new _,ay=new _,cy=new _,ly=new _,hy=new _,uy=new _,dy=new _,fy=new _,py=new _,my=new _,gy=new _,xy=new _,yy=new _,vy=new _;new _;new _;var _y=new _,My=new _,by=new _,wy=new _,Sy=new _,Ey=new _,Ay=new _,Ty=new _,Cy=new _,Ry=new _,Oh=new Xe,Py=new _;new _;var Iy=new _,zh=new _,Ly=new _,Ny=new _,Dy=new _,Uy=[0],Fy=new _,By=new _,Co=class{constructor(){this.current=[],this.previous=[]}getKey(t,e){if(e<t){let n=e;e=t,t=n}return t<<16|e}set(t,e){let n=this.getKey(t,e),i=this.current,s=0;for(;n>i[s];)s++;if(n!==i[s]){for(let a=i.length-1;a>=s;a--)i[a+1]=i[a];i[s]=n}}tick(){let t=this.current;this.current=this.previous,this.previous=t,this.current.length=0}getDiff(t,e){let n=this.current,i=this.previous,s=n.length,a=i.length,o=0;for(let c=0;c<s;c++){let l=!1,h=n[c];for(;h>i[o];)o++;l=h===i[o],l||Vh(t,h)}o=0;for(let c=0;c<a;c++){let l=!1,h=i[c];for(;h>n[o];)o++;l=n[o]===h,l||Vh(e,h)}}};function Vh(r,t){r.push((t&4294901760)>>16,t&65535)}var oc=(r,t)=>r<t?`${r}-${t}`:`${t}-${r}`,gc=class{constructor(){this.data={keys:[]}}get(t,e){let n=oc(t,e);return this.data[n]}set(t,e,n){let i=oc(t,e);this.get(t,e)||this.data.keys.push(i),this.data[i]=n}delete(t,e){let n=oc(t,e),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let t=this.data,e=t.keys;for(;e.length>0;){let n=e.pop();delete t[n]}}},Ro=class extends Mo{constructor(t){t===void 0&&(t={}),super(),this.dt=-1,this.allowSleep=!!t.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=t.quatNormalizeSkip!==void 0?t.quatNormalizeSkip:0,this.quatNormalizeFast=t.quatNormalizeFast!==void 0?t.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new _,t.gravity&&this.gravity.copy(t.gravity),t.frictionGravity&&(this.frictionGravity=new _,this.frictionGravity.copy(t.frictionGravity)),this.broadphase=t.broadphase!==void 0?t.broadphase:new cc,this.bodies=[],this.hasActiveBodies=!1,this.solver=t.solver!==void 0?t.solver:new dc,this.constraints=[],this.narrowphase=new mc(this),this.collisionMatrix=new _o,this.collisionMatrixPrevious=new _o,this.bodyOverlapKeeper=new Co,this.shapeOverlapKeeper=new Co,this.contactmaterials=[],this.contactMaterialTable=new gc,this.defaultMaterial=new mi("default"),this.defaultContactMaterial=new pi(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(t,e){return this.contactMaterialTable.get(t.id,e.id)}collisionMatrixTick(){let t=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=t,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(t){this.constraints.push(t)}removeConstraint(t){let e=this.constraints.indexOf(t);e!==-1&&this.constraints.splice(e,1)}rayTest(t,e,n){n instanceof As?this.raycastClosest(t,e,{skipBackfaces:!0},n):this.raycastAll(t,e,{skipBackfaces:!0},n)}raycastAll(t,e,n,i){return n===void 0&&(n={}),n.mode=cn.ALL,n.from=t,n.to=e,n.callback=i,ac.intersectWorld(this,n)}raycastAny(t,e,n,i){return n===void 0&&(n={}),n.mode=cn.ANY,n.from=t,n.to=e,n.result=i,ac.intersectWorld(this,n)}raycastClosest(t,e,n,i){return n===void 0&&(n={}),n.mode=cn.CLOSEST,n.from=t,n.to=e,n.result=i,ac.intersectWorld(this,n)}addBody(t){this.bodies.includes(t)||(t.index=this.bodies.length,this.bodies.push(t),t.world=this,t.initPosition.copy(t.position),t.initVelocity.copy(t.velocity),t.timeLastSleepy=this.time,t instanceof ne&&(t.initAngularVelocity.copy(t.angularVelocity),t.initQuaternion.copy(t.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=t,this.idToBodyMap[t.id]=t,this.dispatchEvent(this.addBodyEvent))}removeBody(t){t.world=null;let e=this.bodies.length-1,n=this.bodies,i=n.indexOf(t);if(i!==-1){n.splice(i,1);for(let s=0;s!==n.length;s++)n[s].index=s;this.collisionMatrix.setNumObjects(e),this.removeBodyEvent.body=t,delete this.idToBodyMap[t.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(t){return this.idToBodyMap[t]}getShapeById(t){let e=this.bodies;for(let n=0;n<e.length;n++){let i=e[n].shapes;for(let s=0;s<i.length;s++){let a=i[s];if(a.id===t)return a}}return null}addContactMaterial(t){this.contactmaterials.push(t),this.contactMaterialTable.set(t.materials[0].id,t.materials[1].id,t)}removeContactMaterial(t){let e=this.contactmaterials.indexOf(t);e!==-1&&(this.contactmaterials.splice(e,1),this.contactMaterialTable.delete(t.materials[0].id,t.materials[1].id))}fixedStep(t,e){t===void 0&&(t=1/60),e===void 0&&(e=10);let n=Ne.now()/1e3;if(!this.lastCallTime)this.step(t,void 0,e);else{let i=n-this.lastCallTime;this.step(t,i,e)}this.lastCallTime=n}step(t,e,n){if(n===void 0&&(n=10),e===void 0)this.internalStep(t),this.time+=t;else{this.accumulator+=e;let i=Ne.now(),s=0;for(;this.accumulator>=t&&s<n&&(this.internalStep(t),this.accumulator-=t,s++,!(Ne.now()-i>t*1e3)););this.accumulator=this.accumulator%t;let a=this.accumulator/t;for(let o=0;o!==this.bodies.length;o++){let c=this.bodies[o];c.previousPosition.lerp(c.position,a,c.interpolatedPosition),c.previousQuaternion.slerp(c.quaternion,a,c.interpolatedQuaternion),c.previousQuaternion.normalize()}this.time+=e}}internalStep(t){this.dt=t;let e=this.contacts,n=Hy,i=Gy,s=this.bodies.length,a=this.bodies,o=this.solver,c=this.gravity,l=this.doProfiling,h=this.profile,d=ne.DYNAMIC,u=-1/0,m=this.constraints,g=ky;c.length();let x=c.x,p=c.y,f=c.z,y=0;for(l&&(u=Ne.now()),y=0;y!==s;y++){let O=a[y];if(O.type===d){let P=O.force,L=O.mass;P.x+=L*x,P.y+=L*p,P.z+=L*f}}for(let O=0,P=this.subsystems.length;O!==P;O++)this.subsystems[O].update();l&&(u=Ne.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),l&&(h.broadphase=Ne.now()-u);let v=m.length;for(y=0;y!==v;y++){let O=m[y];if(!O.collideConnected)for(let P=n.length-1;P>=0;P-=1)(O.bodyA===n[P]&&O.bodyB===i[P]||O.bodyB===n[P]&&O.bodyA===i[P])&&(n.splice(P,1),i.splice(P,1))}this.collisionMatrixTick(),l&&(u=Ne.now());let E=Vy,R=e.length;for(y=0;y!==R;y++)E.push(e[y]);e.length=0;let T=this.frictionEquations.length;for(y=0;y!==T;y++)g.push(this.frictionEquations[y]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,e,E,this.frictionEquations,g),l&&(h.narrowphase=Ne.now()-u),l&&(u=Ne.now()),y=0;y<this.frictionEquations.length;y++)o.addEquation(this.frictionEquations[y]);let C=e.length;for(let O=0;O!==C;O++){let P=e[O],L=P.bi,N=P.bj,K=P.si,V=P.sj,G;if(L.material&&N.material?G=this.getContactMaterial(L.material,N.material)||this.defaultContactMaterial:G=this.defaultContactMaterial,G.friction,L.material&&N.material&&(L.material.friction>=0&&N.material.friction>=0&&L.material.friction*N.material.friction,L.material.restitution>=0&&N.material.restitution>=0&&(P.restitution=L.material.restitution*N.material.restitution)),o.addEquation(P),L.allowSleep&&L.type===ne.DYNAMIC&&L.sleepState===ne.SLEEPING&&N.sleepState===ne.AWAKE&&N.type!==ne.STATIC){let it=N.velocity.lengthSquared()+N.angularVelocity.lengthSquared(),nt=N.sleepSpeedLimit**2;it>=nt*2&&(L.wakeUpAfterNarrowphase=!0)}if(N.allowSleep&&N.type===ne.DYNAMIC&&N.sleepState===ne.SLEEPING&&L.sleepState===ne.AWAKE&&L.type!==ne.STATIC){let it=L.velocity.lengthSquared()+L.angularVelocity.lengthSquared(),nt=L.sleepSpeedLimit**2;it>=nt*2&&(N.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(L,N,!0),this.collisionMatrixPrevious.get(L,N)||(Ks.body=N,Ks.contact=P,L.dispatchEvent(Ks),Ks.body=L,N.dispatchEvent(Ks)),this.bodyOverlapKeeper.set(L.id,N.id),this.shapeOverlapKeeper.set(K.id,V.id)}for(this.emitContactEvents(),l&&(h.makeContactConstraints=Ne.now()-u,u=Ne.now()),y=0;y!==s;y++){let O=a[y];O.wakeUpAfterNarrowphase&&(O.wakeUp(),O.wakeUpAfterNarrowphase=!1)}for(v=m.length,y=0;y!==v;y++){let O=m[y];O.update();for(let P=0,L=O.equations.length;P!==L;P++){let N=O.equations[P];o.addEquation(N)}}o.solve(t,this),l&&(h.solve=Ne.now()-u),o.removeAllEquations();let B=Math.pow;for(y=0;y!==s;y++){let O=a[y];if(O.type&d){let P=B(1-O.linearDamping,t),L=O.velocity;L.scale(P,L);let N=O.angularVelocity;if(N){let K=B(1-O.angularDamping,t);N.scale(K,N)}}}this.dispatchEvent(zy),l&&(u=Ne.now());let b=this.stepnumber%(this.quatNormalizeSkip+1)===0,F=this.quatNormalizeFast;for(y=0;y!==s;y++)a[y].integrate(t,b,F);this.clearForces(),this.broadphase.dirty=!0,l&&(h.integrate=Ne.now()-u),this.stepnumber+=1,this.dispatchEvent(Oy);let Z=!0;if(this.allowSleep)for(Z=!1,y=0;y!==s;y++){let O=a[y];O.sleepTick(this.time),O.sleepState!==ne.SLEEPING&&(Z=!0)}this.hasActiveBodies=Z}emitContactEvents(){let t=this.hasAnyEventListener("beginContact"),e=this.hasAnyEventListener("endContact");if((t||e)&&this.bodyOverlapKeeper.getDiff(qn,Xn),t){for(let s=0,a=qn.length;s<a;s+=2)Qs.bodyA=this.getBodyById(qn[s]),Qs.bodyB=this.getBodyById(qn[s+1]),this.dispatchEvent(Qs);Qs.bodyA=Qs.bodyB=null}if(e){for(let s=0,a=Xn.length;s<a;s+=2)tr.bodyA=this.getBodyById(Xn[s]),tr.bodyB=this.getBodyById(Xn[s+1]),this.dispatchEvent(tr);tr.bodyA=tr.bodyB=null}qn.length=Xn.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(qn,Xn),n){for(let s=0,a=qn.length;s<a;s+=2){let o=this.getShapeById(qn[s]),c=this.getShapeById(qn[s+1]);Yn.shapeA=o,Yn.shapeB=c,o&&(Yn.bodyA=o.body),c&&(Yn.bodyB=c.body),this.dispatchEvent(Yn)}Yn.bodyA=Yn.bodyB=Yn.shapeA=Yn.shapeB=null}if(i){for(let s=0,a=Xn.length;s<a;s+=2){let o=this.getShapeById(Xn[s]),c=this.getShapeById(Xn[s+1]);Zn.shapeA=o,Zn.shapeB=c,o&&(Zn.bodyA=o.body),c&&(Zn.bodyB=c.body),this.dispatchEvent(Zn)}Zn.bodyA=Zn.bodyB=Zn.shapeA=Zn.shapeB=null}}clearForces(){let t=this.bodies,e=t.length;for(let n=0;n!==e;n++){let i=t[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new tn;var ac=new cn,Ne=globalThis.performance||{};if(!Ne.now){let r=Date.now();Ne.timing&&Ne.timing.navigationStart&&(r=Ne.timing.navigationStart),Ne.now=()=>Date.now()-r}new _;var Oy={type:"postStep"},zy={type:"preStep"},Ks={type:ne.COLLIDE_EVENT_NAME,body:null,contact:null},Vy=[],ky=[],Hy=[],Gy=[],qn=[],Xn=[],Qs={type:"beginContact",bodyA:null,bodyB:null},tr={type:"endContact",bodyA:null,bodyB:null},Yn={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Zn={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};
var __TB_THREE = {
  Scene: to, Color: $t, FogExp2: Qr, PerspectiveCamera: ze, WebGLRenderer: qs,
  Vector3: D, Quaternion: yn, AmbientLight: ao, HemisphereLight: so, DirectionalLight: oo,
  PointLight: $s, GridHelper: co, PlaneGeometry: Ws, BoxGeometry: Sn, EdgesGeometry: io,
  LineSegments: Xs, MeshStandardMaterial: vn, MeshPhysicalMaterial: Ys, MeshBasicMaterial: xs,
  Mesh: qe, Group: oi, CanvasTexture: no, BufferGeometry: an, Float32BufferAttribute: Fe,
  ACESFilmicToneMapping: Za, PCFSoftShadowMap: Ya, SRGBColorSpace: Pe,
};
var __TB_CANNON = {
  World: Ro, Vec3: _, SAPBroadphase: wo, Material: mi, ContactMaterial: pi,
  Body: ne, Box: Es, Plane: To, ConvexPolyhedron: er,
};
(function(THREE, OrbitControls, CANNON){
/* ============================================================
   虚拟骰塔 —— Three.js + cannon-es 物理骰塔
   来源：Gemini 生成页（ooki_s_cyber_toolbox_2.html），改造接入工具箱：
   - 3D 视口与全部 UI 作用域限制在传入的 root 容器内
   - 导出 initTower / setTowerActive，供「经典骰盘 / 虚拟骰塔」模式切换惰性加载
   - 手中骰子、投掷历史、音效开关、视角偏好持久化到 localStorage
   - 经 esbuild 打包为 IIFE 经典脚本（tower.bundle.js），file:// 离线可用
   ============================================================ */



const STORE_KEY = 'tb.tower.v1';

const DICE_TYPES = [
  { type: 'D4',   sides: 4,   color: '#10b981', accent: '#6ee7b7', label: 'D4',   desc: '四面体' },
  { type: 'D6',   sides: 6,   color: '#06b6d4', accent: '#67e8f9', label: 'D6',   desc: '六面体' },
  { type: 'D8',   sides: 8,   color: '#3b82f6', accent: '#93c5fd', label: 'D8',   desc: '八面体' },
  { type: 'D10',  sides: 10,  color: '#8b5cf6', accent: '#c4b5fd', label: 'D10',  desc: '十面体' },
  { type: 'D12',  sides: 12,  color: '#ec4899', accent: '#f9a8d4', label: 'D12',  desc: '十二面体' },
  { type: 'D20',  sides: 20,  color: '#f59e0b', accent: '#fde68a', label: 'D20',  desc: '二十面体' },
  { type: 'D100', sides: 100, color: '#ef4444', accent: '#fca5a5', label: 'D100', desc: '百分组（D100+D10）' },
];
const DICE_MAP = Object.fromEntries(DICE_TYPES.map((d) => [d.type, d]));

/* ---------------- 大成功 / 大失败判定 ---------------- */
// D20：20 = 大成功（极限），1 = 大失败（极限）
// D100（D100 + D10 组合点数 1..100）：1–5 = 大成功（1 极限），96–100 = 大失败（100 极限）
function classifyD20(val) {
  const n = Number(val);
  if (n === 20) return { kind: 'crit', extreme: true, priority: 3, label: 'NAT 20 · 大成功！', sub: 'CRITICAL SUCCESS' };
  if (n === 1) return { kind: 'fail', extreme: true, priority: 3, label: 'NAT 1 · 大失败…', sub: 'CRITICAL FAILURE' };
  return null;
}

function classifyD100Sum(sum) {
  const n = Number(sum);
  if (n >= 1 && n <= 5) {
    const ext = n === 1;
    return {
      kind: 'crit',
      extreme: ext,
      priority: ext ? 4 : 2,
      label: ext ? 'D100 = 01 · 大成功！' : 'D100 · 大成功！',
      sub: ext ? 'EXTREME CRITICAL' : `ROLL ${n}`,
    };
  }
  if (n >= 96 && n <= 100) {
    const ext = n === 100;
    return {
      kind: 'fail',
      extreme: ext,
      priority: ext ? 4 : 2,
      label: ext ? 'D100 = 100 · 大失败…' : 'D100 · 大失败…',
      sub: ext ? 'ABSOLUTE FUMBLE' : `ROLL ${n}`,
    };
  }
  return null;
}

/* ---------------- 音效合成（零外部资源） ---------------- */
class SoundEngine {
  constructor() {
    this.enabled = true;
    this.ctx = null;
    this.lastHitTime = 0;
  }
  ensureContext() {
    if (!this.enabled) return null;
    try {
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return this.ctx;
    } catch { return null; }
  }
  playImpact(velocity, surfaceType = 'tower') {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    if (now - this.lastHitTime < 0.025) return;
    this.lastHitTime = now;
    const intensity = Math.min(1, Math.max(0.08, (velocity - 0.8) / 14));
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    if (surfaceType === 'tray') {
      osc.type = 'triangle';
      const baseFreq = 130 + Math.random() * 50;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(55, now + 0.07);
      filter.type = 'lowpass';
      filter.frequency.value = 420;
      gain.gain.setValueAtTime(intensity * 0.22, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    } else if (surfaceType === 'die') {
      osc.type = 'sine';
      const baseFreq = 950 + Math.random() * 450;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.55, now + 0.045);
      filter.type = 'bandpass';
      filter.frequency.value = 1400;
      gain.gain.setValueAtTime(intensity * 0.16, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
    } else {
      osc.type = 'triangle';
      const baseFreq = 360 + Math.random() * 240;
      osc.frequency.setValueAtTime(baseFreq, now);
      osc.frequency.exponentialRampToValueAtTime(140, now + 0.06);
      filter.type = 'bandpass';
      filter.frequency.value = 850;
      gain.gain.setValueAtTime(intensity * 0.24, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.065);
    }
    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.09);
  }
  playChime() {
    this.playCritFanfare(false);
  }
  playCritFanfare(extreme = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = extreme
      ? [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98]
      : [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const start = now + idx * 0.062;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      overtone.type = 'sine';
      osc.frequency.setValueAtTime(freq, start);
      overtone.frequency.setValueAtTime(freq * 2, start);
      const vol = extreme ? 0.12 : 0.095;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.linearRampToValueAtTime(vol, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, start + (extreme ? 0.65 : 0.48));
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.35, start);
      osc.connect(gain);
      overtone.connect(og);
      og.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      overtone.start(start);
      osc.stop(start + (extreme ? 0.68 : 0.52));
      overtone.stop(start + (extreme ? 0.68 : 0.52));
    });
    const chordDelay = now + notes.length * 0.062;
    (extreme ? [523.25, 783.99, 1046.5, 1174.66] : [523.25, 783.99, 1046.5]).forEach((freq) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, chordDelay);
      gain.gain.setValueAtTime(0.001, chordDelay);
      gain.gain.linearRampToValueAtTime(extreme ? 0.075 : 0.055, chordDelay + 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, chordDelay + (extreme ? 1.05 : 0.72));
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(chordDelay);
      osc.stop(chordDelay + (extreme ? 1.1 : 0.76));
    });
  }
  playCritFail(extreme = false) {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const sub = ctx.createOscillator();
    const subGain = ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(extreme ? 105 : 92, now);
    sub.frequency.exponentialRampToValueAtTime(extreme ? 28 : 34, now + (extreme ? 0.72 : 0.52));
    subGain.gain.setValueAtTime(0.001, now);
    subGain.gain.linearRampToValueAtTime(extreme ? 0.34 : 0.26, now + 0.018);
    subGain.gain.exponentialRampToValueAtTime(0.001, now + (extreme ? 0.78 : 0.56));
    sub.connect(subGain);
    subGain.connect(ctx.destination);
    sub.start(now);
    sub.stop(now + (extreme ? 0.82 : 0.6));

    const dissonant = extreme ? [110, 155.56, 116.54] : [130.81, 185.0];
    dissonant.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const filter = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = idx === 0 ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(freq, now + 0.02);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.86, now + (extreme ? 0.88 : 0.62));
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(extreme ? 680 : 520, now);
      filter.frequency.exponentialRampToValueAtTime(140, now + (extreme ? 0.88 : 0.62));
      gain.gain.setValueAtTime(0.001, now + 0.02);
      gain.gain.linearRampToValueAtTime(extreme ? 0.085 : 0.065, now + 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (extreme ? 0.92 : 0.66));
      osc.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + 0.02);
      osc.stop(now + (extreme ? 0.96 : 0.7));
    });
  }
}

let inited = false;
let towerCtx = null;

function __tb_initTower({ root }) {
  if (inited || !root) return;
  inited = true;
  towerCtx = buildTower(root);
}

function __tb_setTowerActive(v) {
  if (!inited || !towerCtx) return;
  towerCtx.setActive(!!v);
}

function buildTower(root) {
  /* ---------------- 持久化 ---------------- */
  const store = (() => {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch { return {}; }
  })();
  const persist = () => {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify({
        handful, history: rollHistory.slice(0, 25), sound: sound.enabled, cam: currentCam,
      }));
    } catch { /* 隐私模式等场景忽略 */ }
  };

  /* ---------------- DOM 引用（全部限定在 root 内） ---------------- */
  const $ = (sel) => root.querySelector(sel);
  let canvasHost = $('[data-tw="canvas"]');
  const elDockList = $('[data-tw="dockList"]');
  const elHandfulPills = $('[data-tw="handfulPills"]');
  const elDragHandfulLabel = $('[data-tw="dragLabel"]');
  const elResultPills = $('[data-tw="resultPills"]');
  const elResultTotal = $('[data-tw="resultTotal"]');
  const elStatusDot = $('[data-tw="statusDot"]');
  const elStatusText = $('[data-tw="statusText"]');
  const elDiceCountBadge = $('[data-tw="countBadge"]');
  const elHistoryList = $('[data-tw="historyList"]');
  const elHistoryDrawer = $('[data-tw="historyDrawer"]');
  const elToast = $('[data-tw="toast"]');
  const elDropOverlay = $('[data-tw="drop"]');
  const elDropRing = $('[data-tw="dropRing"]');
  const elDropLabel = $('[data-tw="dropLabel"]');
  const elDragGhost = $('[data-tw="ghost"]');
  const elDragGhostText = $('[data-tw="ghostText"]');
  const elSoundOn = $('[data-tw="soundOn"]');
  const elSoundOff = $('[data-tw="soundOff"]');
  const elSoundBtn = $('[data-tw="sound"]');

  /* ---------------- 状态 ---------------- */
  const sound = new SoundEngine();
  sound.enabled = store.sound !== false;
  // SVG 元素没有 hidden property（赋值只是 expando，不写 attribute），
  // 图标显隐必须用 class 控制——这是音效图标此前「一直是关闭图标」的根因
  const syncSoundIcon = () => {
    elSoundOn.classList.toggle('is-hidden', !sound.enabled);
    elSoundOff.classList.toggle('is-hidden', sound.enabled);
    elSoundBtn.setAttribute('aria-pressed', String(sound.enabled));
  };
  syncSoundIcon();

  const activeDice = [];
  const MAX_ACTIVE_DICE = 36;
  const AUTO_CLEAR_THRESHOLD = 6;
  let rollCounter = 0;
  let pairCounter = 0;
  let currentRollId = 0;
  const triggeredRollIds = new Set();
  const bulletTimeTriedRollIds = new Set();
  let pendingDropCount = 0;
  let rollRecorded = false;
  let lastRecordedRoll = null;
  let autoClearTimer = null;
  const dropTimers = [];
  const rollHistory = Array.isArray(store.history) ? store.history.slice(0, 25) : [];

  const handful = Object.fromEntries(DICE_TYPES.map((d) => [d.type, 0]));
  if (store.handful) {
    for (const d of DICE_TYPES) handful[d.type] = Math.max(0, Math.min(12, Number(store.handful[d.type]) || 0));
  } else {
    handful.D20 = 1;
    handful.D6 = 1;
  }

  let dragState = null; // 提前声明：fitViewport 在初始化期间就会引用
  let active = false;   // 骰塔视图是否处于激活状态（控制渲染循环）

  let toastTimer = null;
  function showToast(msg) {
    elToast.textContent = msg;
    elToast.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { elToast.hidden = true; }, 2400);
  }

  function getHandfulArray() {
    const arr = [];
    for (const d of DICE_TYPES) {
      const count = handful[d.type] || 0;
      for (let i = 0; i < count; i++) arr.push(d.type === 'D100' ? 'D100' : d.type, ...(d.type === 'D100' ? ['D10'] : []));
    }
    return arr;
  }

  /* ---------------- 场景 / 相机 / 渲染器 ---------------- */
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#070b14');
  scene.fog = new THREE.FogExp2('#070b14', 0.022);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 120);
  const CAMERA_PRESETS = {
    standard: { pos: new THREE.Vector3(1.8, 17.8, 28.5), target: new THREE.Vector3(0, 5.5, -0.3) },
    top:      { pos: new THREE.Vector3(0.0, 27.5, 7.0),  target: new THREE.Vector3(0, 5.6, -2.4) },
    tray:     { pos: new THREE.Vector3(0.0, 9.6, 11.4),  target: new THREE.Vector3(0, 0.5, 2.3) },
  };
  let currentCam = CAMERA_PRESETS[store.cam] ? store.cam : 'standard';
  let trayOnly = false; // 纯托盘布局（经典骰盘）：相机偏好不写入持久化
  camera.position.copy(CAMERA_PRESETS[currentCam].pos);

  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.58;
  canvasHost.appendChild(renderer.domElement);

  let fxLayerRef = null;
  function fitViewport() {
    const w = Math.max(1, canvasHost.clientWidth);
    const h = Math.max(1, canvasHost.clientHeight);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    if (fxLayerRef) resizeFxCanvas();
    if (dragState) updateDropZonePosition();
  }
  const ro = new ResizeObserver(fitViewport);
  ro.observe(canvasHost);
  fitViewport();

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.maxPolarAngle = Math.PI / 2 - 0.05;
  controls.minDistance = 6;
  controls.maxDistance = 46;
  controls.target.copy(CAMERA_PRESETS[currentCam].target);
  controls.update();

  let camAnim = null;
  let cameraShakeTime = 0;

  function moveCameraTo(presetKey) {
    const preset = CAMERA_PRESETS[presetKey];
    if (!preset) return;
    cancelBulletTime(false);
    currentCam = presetKey;
    if (!trayOnly) persist(); // 经典布局的托盘视角不覆盖骰塔记住的视角
    camAnim = {
      startPos: camera.position.clone(),
      endPos: preset.pos.clone(),
      startTarget: controls.target.clone(),
      endTarget: preset.target.clone(),
      t: 0,
    };
    root.querySelectorAll('[data-cam]').forEach((btn) => btn.classList.toggle('is-active', btn.dataset.cam === presetKey));
  }

  /* ---------------- 灯光 / 桌面 ---------------- */
  scene.add(new THREE.AmbientLight('#cbd5e1', 1.25));
  scene.add(new THREE.HemisphereLight('#7dd3fc', '#1e293b', 1.05));

  const towerFillLight = new THREE.PointLight('#bae6fd', 26, 26, 1.25);
  towerFillLight.position.set(-1.5, 7.2, 6.2);
  scene.add(towerFillLight);

  const keyLight = new THREE.DirectionalLight('#f8fafc', 2.1);
  keyLight.position.set(8, 18, 12);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 45;
  const sBound = 13;
  keyLight.shadow.camera.left = -sBound;
  keyLight.shadow.camera.right = sBound;
  keyLight.shadow.camera.top = sBound;
  keyLight.shadow.camera.bottom = -sBound;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const cyanRimLight = new THREE.PointLight('#06b6d4', 18, 22, 1.5);
  cyanRimLight.position.set(-5.5, 9, -2.5);
  scene.add(cyanRimLight);

  const amberTrayLight = new THREE.PointLight('#f59e0b', 12, 18, 1.5);
  amberTrayLight.position.set(4.5, 5.5, 5.5);
  scene.add(amberTrayLight);

  const fxLight = new THREE.PointLight('#fbbf24', 0, 14, 1.5);
  fxLight.position.set(0, 2.2, 2.05);
  scene.add(fxLight);

  function createShockwaveTexture() {
    const size = 256;
    const c = document.createElement('canvas');
    c.width = size;
    c.height = size;
    const g = c.getContext('2d');
    const grad = g.createRadialGradient(size / 2, size / 2, size * 0.28, size / 2, size / 2, size * 0.5);
    grad.addColorStop(0.0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.42, 'rgba(255,255,255,0.08)');
    grad.addColorStop(0.68, 'rgba(255,255,255,0.95)');
    grad.addColorStop(0.80, 'rgba(255,255,255,0.55)');
    grad.addColorStop(1.0, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, size, size);
    return new THREE.CanvasTexture(c);
  }
  const shockRingTex = createShockwaveTexture();
  const shockRingMat = new THREE.MeshBasicMaterial({
    map: shockRingTex,
    color: '#fbbf24',
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });
  const shockRingMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), shockRingMat);
  shockRingMesh.rotation.x = -Math.PI / 2;
  shockRingMesh.position.set(0, 0.305, 2.05);
  shockRingMesh.visible = false;
  scene.add(shockRingMesh);

  let ringAnim = null;
  let fxLightAnim = null;

  const gridHelper = new THREE.GridHelper(60, 60, '#0e7490', '#1e293b');
  gridHelper.position.y = -0.02;
  gridHelper.material.opacity = 0.25;
  gridHelper.material.transparent = true;
  scene.add(gridHelper);

  const tablePlane = new THREE.Mesh(
    new THREE.PlaneGeometry(80, 80),
    new THREE.MeshStandardMaterial({ color: '#060a12', roughness: 0.9, metalness: 0.1 })
  );
  tablePlane.rotation.x = -Math.PI / 2;
  tablePlane.position.y = -0.04;
  tablePlane.receiveShadow = true;
  scene.add(tablePlane);

  /* ---------------- 物理世界 ---------------- */
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -28, 0) });
  world.broadphase = new CANNON.SAPBroadphase(world);
  world.allowSleep = true;
  world.solver.iterations = 18;

  const dicePhysMat = new CANNON.Material('dice');
  const towerPhysMat = new CANNON.Material('tower');
  const trayPhysMat = new CANNON.Material('tray');
  world.addContactMaterial(new CANNON.ContactMaterial(dicePhysMat, towerPhysMat, { friction: 0.02, restitution: 0.38 }));
  world.addContactMaterial(new CANNON.ContactMaterial(dicePhysMat, trayPhysMat, { friction: 0.55, restitution: 0.22 }));
  world.addContactMaterial(new CANNON.ContactMaterial(dicePhysMat, dicePhysMat, { friction: 0.18, restitution: 0.38 }));

  /* ---------------- 骰塔几何（防卡死架构） ---------------- */
  const towerGroup = new THREE.Group();
  scene.add(towerGroup);

  // 结构分组：towerOnly = 仅骰塔模式可见；纯托盘（经典骰盘）布局下隐藏
  const towerParts = [];
  const trayParts = [];

  const shaftW = 4.6;
  const shaftD = 4.0;
  const shaftH = 11.4;
  const shaftZ = -3.4;
  const wallT = 0.6;

  const frameMat = new THREE.MeshStandardMaterial({ color: '#1e293b', roughness: 0.38, metalness: 0.52 });
  const baffleMat = new THREE.MeshStandardMaterial({ color: '#334155', roughness: 0.34, metalness: 0.35 });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: '#0ea5e9', transparent: true, opacity: 0.14, roughness: 0.1, metalness: 0.1, transmission: 0.2, depthWrite: false,
  });
  const neonCyanMat = new THREE.MeshStandardMaterial({ color: '#06b6d4', emissive: '#06b6d4', emissiveIntensity: 1.8, roughness: 0.2 });
  const velvetMat = new THREE.MeshStandardMaterial({ color: '#172542', roughness: 0.9, metalness: 0.05 });
  // 托盘透明玻璃墙：视觉不遮挡（托盘特写视角），物理体保持全高防侧漏
  const trayGlassMat = new THREE.MeshPhysicalMaterial({
    color: '#67e8f9', transparent: true, opacity: 0.1, roughness: 0.12, metalness: 0.05, depthWrite: false,
  });

  function addStaticBox({ w, h, d, x, y, z, rx = 0, ry = 0, rz = 0, material = frameMat, physMat = towerPhysMat, surfaceTag = 'tower', visible = true }) {
    if (visible) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
      mesh.position.set(x, y, z);
      mesh.rotation.set(rx, ry, rz);
      mesh.castShadow = !material.transparent;   // 透明玻璃不投影
      mesh.receiveShadow = !material.transparent;
      (physMat === trayPhysMat ? trayParts : towerParts).push(mesh);
      towerGroup.add(mesh);
    }
    const body = new CANNON.Body({
      mass: 0,
      material: physMat,
      shape: new CANNON.Box(new CANNON.Vec3(w / 2, h / 2, d / 2)),
    });
    body.position.set(x, y, z);
    body.quaternion.setFromEuler(rx, ry, rz);
    body.userData = { surfaceTag };
    world.addBody(body);
    return body;
  }

  // 塔身三面墙 + 正面烟熏玻璃（左右墙加长盖过玻璃衔接线，防骰子从墙端缝隙钻出）
  addStaticBox({ w: shaftW + wallT * 2, h: shaftH, d: wallT, x: 0, y: shaftH / 2, z: shaftZ - shaftD / 2 - wallT / 2 });
  addStaticBox({ w: wallT, h: shaftH, d: shaftD + 0.6, x: -shaftW / 2 - wallT / 2, y: shaftH / 2, z: shaftZ });
  addStaticBox({ w: wallT, h: shaftH, d: shaftD + 0.6, x: shaftW / 2 + wallT / 2, y: shaftH / 2, z: shaftZ });
  const frontGlassH = shaftH - 2.5;
  addStaticBox({ w: shaftW, h: frontGlassH, d: 0.14, x: 0, y: 2.5 + frontGlassH / 2, z: shaftZ + shaftD / 2 + 0.07, material: glassMat });

  // 赛博霓虹角条
  const stripGeo = new THREE.BoxGeometry(0.08, shaftH, 0.08);
  [
    [-shaftW / 2 - 0.06, shaftH / 2, shaftZ + shaftD / 2 + 0.08],
    [shaftW / 2 + 0.06, shaftH / 2, shaftZ + shaftD / 2 + 0.08],
    [-shaftW / 2 - 0.06, shaftH / 2, shaftZ - shaftD / 2 - 0.08],
    [shaftW / 2 + 0.06, shaftH / 2, shaftZ - shaftD / 2 - 0.08],
  ].forEach(([sx, sy, sz]) => {
    const strip = new THREE.Mesh(stripGeo, neonCyanMat);
    strip.position.set(sx, sy, sz);
    towerParts.push(strip);
    towerGroup.add(strip);
  });

  // 顶部漏斗唇口
  const funnelY = shaftH + 0.45;
  addStaticBox({ w: shaftW + 1.2, h: 0.16, d: 1.0, x: 0, y: funnelY, z: shaftZ - shaftD / 2 - 0.45, rx: 0.48 });
  addStaticBox({ w: shaftW + 1.2, h: 0.16, d: 1.0, x: 0, y: funnelY, z: shaftZ + shaftD / 2 + 0.45, rx: -0.48 });
  addStaticBox({ w: 1.0, h: 0.16, d: shaftD + 1.2, x: -shaftW / 2 - 0.45, y: funnelY, z: shaftZ, rz: -0.48 });
  addStaticBox({ w: 1.0, h: 0.16, d: shaftD + 1.2, x: shaftW / 2 + 0.45, y: funnelY, z: shaftZ, rz: 0.48 });

  // 三层斜挡板（~36.7°）+ 隐形加厚防穿模背板 + 解析法局部平面防隧穿记录
  const bafflePlanes = [];
  const addBaffleWithSeal = ({ w, h, d, x, y, z, rz, attachSide }) => {
    addStaticBox({ w, h, d, x, y, z, rz, material: baffleMat });
    // 沿挡板局部 -Y 方向加厚（顶面完全齐平，视觉无变化），同时向所附墙体延伸 0.44 咬合进护墙
    const sealH = 0.52;
    const shiftLocalY = -(sealH - h) / 2;
    const shiftLocalX = attachSide * 0.22; // left(-1) -> 往 -X 伸入左墙; right(+1) -> 往 +X 伸入右墙
    const c = Math.cos(rz), s = Math.sin(rz);
    const wx = x + shiftLocalX * c - shiftLocalY * s;
    const wy = y + shiftLocalX * s + shiftLocalY * c;
    addStaticBox({ w: w + 0.44, h: sealH, d: shaftD + 0.4, x: wx, y: wy, z, rz, visible: false });
    bafflePlanes.push({ w, h, d, x, y, z, rz, c, s, attachSide });
  };
  addBaffleWithSeal({ w: 2.85, h: 0.16, d: shaftD - 0.24, x: -1.10, y: 9.0, z: shaftZ, rz: -0.64, attachSide: -1 });
  addBaffleWithSeal({ w: 2.85, h: 0.16, d: shaftD - 0.24, x: 1.10, y: 6.3, z: shaftZ, rz: 0.64, attachSide: 1 });
  addBaffleWithSeal({ w: 2.75, h: 0.16, d: shaftD - 0.24, x: -1.10, y: 3.8, z: shaftZ, rz: -0.64, attachSide: -1 });

  // 底部出口斜坡（~32°）+ 隐形加厚防穿模底座（消除斜坡与后墙/左右墙/地板之间的缝隙）
  addStaticBox({ w: shaftW - 0.10, h: 0.18, d: 4.5, x: 0, y: 1.05, z: shaftZ + 0.2, rx: 0.56, material: baffleMat });
  {
    const rampRx = 0.56;
    const rampSealH = 0.90;
    const shiftLocalY = -(rampSealH - 0.18) / 2;
    const ry = 1.05 + shiftLocalY * Math.cos(rampRx);
    const rzPos = (shaftZ + 0.2) + shiftLocalY * Math.sin(rampRx);
    addStaticBox({ w: shaftW + 0.8, h: rampSealH, d: 5.2, x: 0, y: ry, z: rzPos, rx: rampRx, visible: false });
  }
  // 塔底密封实心垫层（覆盖 z ∈ [shaftBack, shaftFront]，防止任何骰子落到斜坡下方 y<0.28）
  addStaticBox({ w: shaftW + 0.8, h: 0.56, d: shaftD + 0.6, x: 0, y: 0.0, z: shaftZ, visible: false });

  // 天鹅绒接骰托盘（堆叠挤压场景：四周墙大幅加高防「满溢」，墙厚防挤压穿透）
  const trayW = 9.2;
  const trayD = 7.4;
  const trayZ = 2.05;
  const trayWallH = 3.2;
  const wingH = 3.2;
  const trayWallT = 0.6;

  addStaticBox({ w: trayW, h: 0.28, d: trayD, x: 0, y: 0.14, z: trayZ, material: velvetMat, physMat: trayPhysMat, surfaceTag: 'tray' });
  const trayLineMat = new THREE.MeshBasicMaterial({ color: '#06b6d4', transparent: true, opacity: 0.28 });
  const trayBorder = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(trayW - 0.5, 0.02, trayD - 0.5)),
    trayLineMat
  );
  trayBorder.position.set(0, 0.29, trayZ);
  trayParts.push(trayBorder);
  towerGroup.add(trayBorder);

  // 托盘四周透明玻璃墙（物理体全高，视觉近乎无墙）
  addStaticBox({ w: trayW + trayWallT * 2, h: trayWallH, d: trayWallT, x: 0, y: trayWallH / 2, z: trayZ + trayD / 2 + trayWallT / 2, material: trayGlassMat, physMat: trayPhysMat, surfaceTag: 'tray' });
  addStaticBox({ w: trayWallT, h: trayWallH, d: trayD + 1.2, x: -trayW / 2 - trayWallT / 2, y: trayWallH / 2, z: trayZ - 0.4, material: trayGlassMat, physMat: trayPhysMat, surfaceTag: 'tray' });
  addStaticBox({ w: trayWallT, h: trayWallH, d: trayD + 1.2, x: trayW / 2 + trayWallT / 2, y: trayWallH / 2, z: trayZ - 0.4, material: trayGlassMat, physMat: trayPhysMat, surfaceTag: 'tray' });
  const wingW = (trayW - shaftW) / 2;
  addStaticBox({ w: wingW, h: wingH, d: trayWallT, x: -shaftW / 2 - wingW / 2, y: wingH / 2, z: shaftZ + shaftD / 2 + 0.1, material: trayGlassMat, physMat: trayPhysMat, surfaceTag: 'tray' });
  addStaticBox({ w: wingW, h: wingH, d: trayWallT, x: shaftW / 2 + wingW / 2, y: wingH / 2, z: shaftZ + shaftD / 2 + 0.1, material: trayGlassMat, physMat: trayPhysMat, surfaceTag: 'tray' });

  // 隐形加厚防穿模外墙（内表面与视觉墙体完全齐平，向外加厚 3.0，彻底消除左侧及四周挤压穿模）
  const backupT = 3.0;
  // 塔身加厚护墙（左右 + 后方，覆盖塔底到漏斗上方）
  addStaticBox({ w: backupT, h: shaftH + 4.0, d: shaftD + 1.8, x: -shaftW / 2 - backupT / 2, y: shaftH / 2 + 1.0, z: shaftZ, visible: false });
  addStaticBox({ w: backupT, h: shaftH + 4.0, d: shaftD + 1.8, x: shaftW / 2 + backupT / 2, y: shaftH / 2 + 1.0, z: shaftZ, visible: false });
  addStaticBox({ w: shaftW + backupT * 2, h: shaftH + 4.0, d: backupT, x: 0, y: shaftH / 2 + 1.0, z: shaftZ - shaftD / 2 - backupT / 2, visible: false });
  // 正面烟熏玻璃加厚物理背板（仅 2.5 以上，不影响底部出口）
  addStaticBox({ w: shaftW + 0.8, h: frontGlassH + 2.0, d: 0.7, x: 0, y: 2.5 + (frontGlassH + 2.0) / 2, z: shaftZ + shaftD / 2 + 0.35, visible: false });
  // 托盘加厚护墙（左右 + 前方 + 两侧翼墙向后加厚咬合）
  const trayBackupH = trayWallH + 2.4;
  addStaticBox({ w: backupT, h: trayBackupH, d: trayD + 2.4, x: -trayW / 2 - backupT / 2, y: trayBackupH / 2 - 0.2, z: trayZ - 0.5, physMat: trayPhysMat, surfaceTag: 'tray', visible: false });
  addStaticBox({ w: backupT, h: trayBackupH, d: trayD + 2.4, x: trayW / 2 + backupT / 2, y: trayBackupH / 2 - 0.2, z: trayZ - 0.5, physMat: trayPhysMat, surfaceTag: 'tray', visible: false });
  addStaticBox({ w: trayW + backupT * 2, h: trayBackupH, d: backupT, x: 0, y: trayBackupH / 2 - 0.2, z: trayZ + trayD / 2 + backupT / 2, physMat: trayPhysMat, surfaceTag: 'tray', visible: false });
  addStaticBox({ w: wingW + 1.0, h: trayBackupH, d: 1.8, x: -shaftW / 2 - (wingW + 1.0) / 2, y: trayBackupH / 2 - 0.2, z: shaftZ + shaftD / 2 - 0.5, physMat: trayPhysMat, surfaceTag: 'tray', visible: false });
  addStaticBox({ w: wingW + 1.0, h: trayBackupH, d: 1.8, x: shaftW / 2 + (wingW + 1.0) / 2, y: trayBackupH / 2 - 0.2, z: shaftZ + shaftD / 2 - 0.5, physMat: trayPhysMat, surfaceTag: 'tray', visible: false });

  // 全局安全地板
  const safetyFloor = new CANNON.Body({ mass: 0, material: trayPhysMat, shape: new CANNON.Plane() });
  safetyFloor.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
  safetyFloor.userData = { surfaceTag: 'tray' };
  world.addBody(safetyFloor);

  const funnelWorldCenter = new THREE.Vector3(0, shaftH + 1.2, shaftZ);

  /* ---------------- 赛博反馈 FX 层（经典骰盘 & 虚拟骰塔共用） ---------------- */
  const fxLayer = document.createElement('div');
  fxLayer.className = 'tb-fx-layer';
  fxLayerRef = fxLayer;
  const fxCanvas = document.createElement('canvas');
  fxCanvas.className = 'tb-fx-canvas';
  const fxVignette = document.createElement('div');
  fxVignette.className = 'tb-fx-vignette';
  const fxBanner = document.createElement('div');
  fxBanner.className = 'tb-fx-banner';
  fxLayer.appendChild(fxCanvas);
  fxLayer.appendChild(fxVignette);
  fxLayer.appendChild(fxBanner);
  const fxCtx = fxCanvas.getContext('2d');

  let fxParticles = [];
  let fxRings = [];
  let fxCracks = [];
  let fxGlitchTimer = 0;
  let fxBannerTimer = null;
  let fxVignetteTimer = null;
  let fxW = 1;
  let fxH = 1;

  function mountFxLayer() {
    const hostParent = canvasHost && canvasHost.parentElement ? canvasHost.parentElement : root;
    if (fxLayer.parentElement !== hostParent) {
      hostParent.appendChild(fxLayer);
    }
    resizeFxCanvas();
  }

  function resizeFxCanvas() {
    if (!fxLayerRef) return;
    fxW = Math.max(1, fxLayer.clientWidth || canvasHost.clientWidth || 1);
    fxH = Math.max(1, fxLayer.clientHeight || canvasHost.clientHeight || 1);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    fxCanvas.width = Math.floor(fxW * dpr);
    fxCanvas.height = Math.floor(fxH * dpr);
    fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  mountFxLayer();

  function projectToFxScreen(worldPos) {
    const p = worldPos.clone().project(camera);
    const w = Math.max(1, canvasHost.clientWidth);
    const h = Math.max(1, canvasHost.clientHeight);
    return {
      x: (p.x * 0.5 + 0.5) * w,
      y: (-p.y * 0.5 + 0.5) * h,
    };
  }

  function clearFxVisuals() {
    fxParticles = [];
    fxRings = [];
    fxCracks = [];
    fxGlitchTimer = 0;
    ringAnim = null;
    fxLightAnim = null;
    shockRingMesh.visible = false;
    fxLight.intensity = 0;
    fxVignette.className = 'tb-fx-vignette';
    fxBanner.className = 'tb-fx-banner';
    if (fxBannerTimer) { clearTimeout(fxBannerTimer); fxBannerTimer = null; }
    if (fxVignetteTimer) { clearTimeout(fxVignetteTimer); fxVignetteTimer = null; }
    const w = Math.max(1, fxLayer.clientWidth || 1);
    const h = Math.max(1, fxLayer.clientHeight || 1);
    fxCtx.clearRect(0, 0, w, h);
  }

  function triggerCritFeedback(info, worldPos) {
    if (!info) return;
    const isCrit = info.kind === 'crit';
    const extreme = !!info.extreme;
    const pos = worldPos ? worldPos.clone() : new THREE.Vector3(0, 0.5, trayZ);
    const scr = projectToFxScreen(pos);
    const cx = Math.max(40, Math.min((fxLayer.clientWidth || 600) - 40, scr.x));
    const cy = Math.max(40, Math.min((fxLayer.clientHeight || 400) - 40, scr.y));

    shockRingMesh.position.set(pos.x, 0.305, pos.z);
    shockRingMesh.scale.set(0.35, 0.35, 1);
    shockRingMat.color.set(isCrit ? (extreme ? '#fde68a' : '#34d399') : '#ef4444');
    shockRingMat.opacity = isCrit ? 0.92 : 0.85;
    shockRingMesh.visible = true;
    ringAnim = { t: 0, dur: extreme ? 1.15 : 0.92, maxScale: extreme ? 6.2 : 4.8 };

    fxLight.position.set(pos.x, 2.0, pos.z);
    fxLight.color.set(isCrit ? (extreme ? '#fbbf24' : '#34d399') : '#ef4444');
    fxLight.intensity = extreme ? 26 : 18;
    fxLightAnim = { t: 0, dur: extreme ? 1.3 : 1.0, peak: extreme ? 26 : 18 };

    fxRings.push({ x: cx, y: cy, r: 16, maxR: extreme ? 290 : 210, t: 0, dur: 0.78, color: isCrit ? '#fbbf24' : '#ef4444', lw: extreme ? 4.5 : 3 });
    if (isCrit) {
      fxRings.push({ x: cx, y: cy, r: 8, maxR: extreme ? 380 : 270, t: -0.1, dur: 0.92, color: '#34d399', lw: 2.2 });
    }

    const count = extreme ? 68 : 44;
    if (isCrit) {
      const palette = ['#fef3c7', '#fbbf24', '#34d399', '#6ee7b7', '#fde047'];
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 75 + Math.random() * (extreme ? 280 : 210);
        fxParticles.push({
          kind: i % 3 === 0 ? 'star' : (i % 3 === 1 ? 'confetti' : 'spark'),
          x: cx + (Math.random() - 0.5) * 14,
          y: cy + (Math.random() - 0.5) * 14,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - (35 + Math.random() * 75),
          size: 3 + Math.random() * (extreme ? 6 : 4.5),
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 10,
          life: 0,
          maxLife: 0.85 + Math.random() * 0.95,
          color: palette[i % palette.length],
          gravity: 170 + Math.random() * 90,
        });
      }
    } else {
      const rayCount = extreme ? 12 : 8;
      for (let i = 0; i < rayCount; i++) {
        const baseAng = (i / rayCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.35;
        const pts = [{ x: cx, y: cy }];
        let px = cx, py = cy;
        const segs = 4 + Math.floor(Math.random() * 3);
        const stepLen = (extreme ? 38 : 28) + Math.random() * 20;
        for (let s = 0; s < segs; s++) {
          const jitter = (Math.random() - 0.5) * 0.68;
          px += Math.cos(baseAng + jitter) * stepLen;
          py += Math.sin(baseAng + jitter) * stepLen;
          pts.push({ x: px, y: py });
        }
        fxCracks.push({ pts, life: 0, maxLife: extreme ? 1.1 : 0.85, color: i % 2 === 0 ? '#ef4444' : '#fca5a5' });
      }
      fxGlitchTimer = extreme ? 0.42 : 0.28;
      const w = Math.max(1, fxLayer.clientWidth || 600);
      for (let i = 0; i < count; i++) {
        const fromCenter = i < count * 0.45;
        fxParticles.push({
          kind: i % 3 === 0 ? 'ember' : 'ash',
          x: fromCenter ? cx + (Math.random() - 0.5) * 90 : Math.random() * w,
          y: fromCenter ? cy + (Math.random() - 0.5) * 40 : -10 - Math.random() * 80,
          vx: (Math.random() - 0.5) * (fromCenter ? 140 : 40),
          vy: fromCenter ? (-40 + Math.random() * 140) : (60 + Math.random() * 130),
          size: 2.5 + Math.random() * 4.5,
          rot: Math.random() * Math.PI * 2,
          vrot: (Math.random() - 0.5) * 6,
          life: 0,
          maxLife: 1.0 + Math.random() * 1.15,
          color: i % 3 === 0 ? '#f87171' : (i % 3 === 1 ? '#dc2626' : '#334155'),
          gravity: 110 + Math.random() * 60,
        });
      }
      cameraShakeTime = Math.max(cameraShakeTime, extreme ? 0.58 : 0.42);
    }

    fxVignette.className = 'tb-fx-vignette';
    void fxVignette.offsetWidth;
    fxVignette.className = `tb-fx-vignette is-${info.kind}${extreme ? ' is-extreme' : ''}`;
    if (fxVignetteTimer) clearTimeout(fxVignetteTimer);
    fxVignetteTimer = setTimeout(() => { fxVignette.className = 'tb-fx-vignette'; }, extreme ? 1800 : 1550);

    fxBanner.innerHTML = `<span class="tb-fx-sub">${info.sub || (isCrit ? 'CRITICAL SUCCESS' : 'CRITICAL FAILURE')}</span><span class="tb-fx-title">${info.label}</span>`;
    fxBanner.className = 'tb-fx-banner';
    void fxBanner.offsetWidth;
    fxBanner.className = `tb-fx-banner is-${info.kind}${extreme ? ' is-extreme' : ''}`;
    if (fxBannerTimer) clearTimeout(fxBannerTimer);
    fxBannerTimer = setTimeout(() => { fxBanner.className = 'tb-fx-banner'; }, 2150);

    if (isCrit) sound.playCritFanfare(extreme);
    else sound.playCritFail(extreme);
  }

  function updateFxCanvas(dt) {
    const w = fxW;
    const h = fxH;
    if (!fxParticles.length && !fxRings.length && !fxCracks.length && fxGlitchTimer <= 0) return;

    fxCtx.clearRect(0, 0, w, h);

    if (fxGlitchTimer > 0) {
      fxGlitchTimer = Math.max(0, fxGlitchTimer - dt);
      for (let i = 0; i < 5; i++) {
        const y = Math.random() * h;
        const bh = 2 + Math.random() * 8;
        fxCtx.fillStyle = i % 2 === 0 ? 'rgba(239, 68, 68, 0.24)' : 'rgba(255, 255, 255, 0.14)';
        fxCtx.fillRect(0, y, w, bh);
      }
    }

    for (let i = fxCracks.length - 1; i >= 0; i--) {
      const cr = fxCracks[i];
      cr.life += dt;
      if (cr.life >= cr.maxLife) { fxCracks.splice(i, 1); continue; }
      const alpha = Math.max(0, 1 - cr.life / cr.maxLife);
      fxCtx.save();
      fxCtx.strokeStyle = cr.color;
      fxCtx.globalAlpha = alpha * 0.85;
      fxCtx.lineWidth = 2.2 * alpha + 0.6;
      fxCtx.shadowColor = '#ef4444';
      fxCtx.shadowBlur = 10;
      fxCtx.beginPath();
      cr.pts.forEach((p, idx) => { if (idx === 0) fxCtx.moveTo(p.x, p.y); else fxCtx.lineTo(p.x, p.y); });
      fxCtx.stroke();
      fxCtx.restore();
    }

    for (let i = fxRings.length - 1; i >= 0; i--) {
      const rg = fxRings[i];
      rg.t += dt;
      if (rg.t < 0) continue;
      if (rg.t >= rg.dur) { fxRings.splice(i, 1); continue; }
      const k = rg.t / rg.dur;
      const ease = 1 - Math.pow(1 - k, 3);
      const r = rg.r + (rg.maxR - rg.r) * ease;
      const alpha = Math.max(0, 1 - k);
      fxCtx.save();
      fxCtx.strokeStyle = rg.color;
      fxCtx.globalAlpha = alpha * 0.9;
      fxCtx.lineWidth = Math.max(0.8, rg.lw * (1 - k * 0.7));
      fxCtx.shadowColor = rg.color;
      fxCtx.shadowBlur = 14;
      fxCtx.beginPath();
      fxCtx.arc(rg.x, rg.y, r, 0, Math.PI * 2);
      fxCtx.stroke();
      fxCtx.restore();
    }

    for (let i = fxParticles.length - 1; i >= 0; i--) {
      const pt = fxParticles[i];
      pt.life += dt;
      if (pt.life >= pt.maxLife) { fxParticles.splice(i, 1); continue; }
      pt.vy += pt.gravity * dt;
      pt.vx *= Math.pow(0.45, dt);
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.rot += pt.vrot * dt;
      const alpha = Math.max(0, 1 - Math.pow(pt.life / pt.maxLife, 1.4));
      fxCtx.save();
      fxCtx.translate(pt.x, pt.y);
      fxCtx.rotate(pt.rot);
      fxCtx.globalAlpha = alpha;
      fxCtx.fillStyle = pt.color;
      if (pt.kind === 'star') {
        fxCtx.shadowColor = pt.color;
        fxCtx.shadowBlur = 8;
        const s = pt.size;
        fxCtx.beginPath();
        fxCtx.moveTo(0, -s);
        fxCtx.lineTo(s * 0.35, -s * 0.35);
        fxCtx.lineTo(s, 0);
        fxCtx.lineTo(s * 0.35, s * 0.35);
        fxCtx.lineTo(0, s);
        fxCtx.lineTo(-s * 0.35, s * 0.35);
        fxCtx.lineTo(-s, 0);
        fxCtx.lineTo(-s * 0.35, -s * 0.35);
        fxCtx.closePath();
        fxCtx.fill();
      } else if (pt.kind === 'confetti') {
        fxCtx.fillRect(-pt.size * 0.7, -pt.size * 0.35, pt.size * 1.4, pt.size * 0.7);
      } else if (pt.kind === 'ember') {
        fxCtx.shadowColor = '#ef4444';
        fxCtx.shadowBlur = 7;
        fxCtx.beginPath();
        fxCtx.arc(0, 0, pt.size * 0.5, 0, Math.PI * 2);
        fxCtx.fill();
      } else {
        fxCtx.beginPath();
        fxCtx.arc(0, 0, pt.size * 0.55, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.restore();
    }

    if (!fxParticles.length && !fxRings.length && !fxCracks.length && fxGlitchTimer <= 0) {
      fxCtx.clearRect(0, 0, w, h);
    }
  }

  /* ---------------- 子弹时间拉近慢放控制器 ---------------- */
  let bulletTime = null;
  let currentTimeScale = 1.0;

  function computeZoomGoal(focusPos, distance) {
    const baseDir = new THREE.Vector3().subVectors(camera.position, controls.target);
    if (baseDir.lengthSq() < 0.01) baseDir.set(0, 1, 1.15);
    baseDir.normalize();
    baseDir.y = Math.max(baseDir.y, 0.78);
    baseDir.normalize();
    const endPos = focusPos.clone().addScaledVector(baseDir, distance);
    endPos.y = Math.max(2.8, Math.min(8.2, endPos.y));
    return { endPos, endTarget: focusPos.clone() };
  }

  function startBulletTime({ rollId, info, targetDice, focusPos, isPreview = false }) {
    if (bulletTime) return;
    if (!isPreview && rollId != null) bulletTimeTriedRollIds.add(rollId);
    const savedCamPos = camera.position.clone();
    const savedCamTarget = controls.target.clone();
    const dist = targetDice && targetDice.length > 1 ? 5.6 : 4.6;
    const { endPos, endTarget } = computeZoomGoal(focusPos, dist);
    bulletTime = {
      rollId,
      phase: 'slow',
      elapsed: 0,
      targetScale: info.extreme ? 0.22 : 0.26,
      info,
      targetDice: targetDice || [],
      focusPos: focusPos.clone(),
      savedCamPos,
      savedCamTarget,
      startCamPos: savedCamPos.clone(),
      startCamTarget: savedCamTarget.clone(),
      endPos,
      endTarget,
      fxFired: false,
      isPreview,
      aborted: false,
    };
    camAnim = null;
    fxVignette.className = 'tb-fx-vignette is-bullet';
  }

  function abortBulletTimeToRestore() {
    if (!bulletTime || bulletTime.phase === 'restore') return;
    bulletTime.aborted = true;
    bulletTime.phase = 'restore';
    bulletTime.elapsed = 0;
    bulletTime.startCamPos.copy(camera.position);
    bulletTime.startCamTarget.copy(controls.target);
    currentTimeScale = 1.0;
    if (fxVignette.classList.contains('is-bullet')) {
      fxVignette.className = 'tb-fx-vignette';
    }
  }

  function evaluateTargetDice(targetDice, requireSettled) {
    if (!targetDice || !targetDice.length) return null;
    if (targetDice.length === 1) {
      const d = targetDice[0];
      if (!d || d.type !== 'D20') return null;
      if (requireSettled && !d.settled) return null;
      const val = d.settled ? d.numericValue : readDieValue(d).numeric;
      return classifyD20(val);
    }
    const a = targetDice.find((d) => d && d.type === 'D100');
    const b = targetDice.find((d) => d && d.type === 'D10');
    if (!a || !b) return null;
    if (requireSettled && (!a.settled || !b.settled)) return null;
    const pv = a.settled ? a.numericValue : readDieValue(a).numeric;
    const tv = b.settled ? b.numericValue : readDieValue(b).numeric;
    return classifyD100Sum(pv + tv);
  }

  function cancelBulletTime(restoreImmediately = false) {
    if (!bulletTime) {
      currentTimeScale = 1.0;
      return;
    }
    const savedPos = bulletTime.savedCamPos;
    const savedTarget = bulletTime.savedCamTarget;
    bulletTime = null;
    currentTimeScale = 1.0;
    if (fxVignette.classList.contains('is-bullet')) {
      fxVignette.className = 'tb-fx-vignette';
    }
    if (restoreImmediately && savedPos && savedTarget) {
      camAnim = {
        startPos: camera.position.clone(),
        endPos: savedPos.clone(),
        startTarget: controls.target.clone(),
        endTarget: savedTarget.clone(),
        t: 0,
      };
    }
  }

  function findPreStopCandidate() {
    const candidates = [];
    const byPair = new Map();
    for (const d of activeDice) {
      if (d.rollId == null || triggeredRollIds.has(d.rollId) || bulletTimeTriedRollIds.has(d.rollId)) continue;
      const pos = d.body.position;
      const inTower = pos.z < (shaftZ + shaftD / 2 + 0.35) && pos.y > 0.95;
      if (inTower) continue;
      const speed = d.body.velocity.length();
      const angSpeed = d.body.angularVelocity.length();
      // 严格预停阈值：只有低位接近停稳时才进入慢放，避免翻滚途中路过大成功/大失败面误触发
      const approaching = pos.y < 1.15 && speed < 0.85 && angSpeed < 2.2;

      if (d.type === 'D20') {
        if (!d.settled && approaching) {
          const pred = readDieValue(d);
          const info = classifyD20(pred.numeric);
          if (info) {
            candidates.push({
              rollId: d.rollId,
              info,
              targetDice: [d],
              focusPos: new THREE.Vector3(pos.x, pos.y + 0.15, pos.z),
            });
          }
        }
      } else if ((d.type === 'D100' || d.type === 'D10') && d.pairId != null) {
        const key = `${d.rollId}:${d.pairId}`;
        if (!byPair.has(key)) byPair.set(key, {});
        const entry = byPair.get(key);
        entry[d.type] = { d, approaching, settled: d.settled, pos };
      }
    }
    for (const entry of byPair.values()) {
      const a = entry.D100;
      const b = entry.D10;
      if (!a || !b) continue;
      const anyUnsettled = !a.settled || !b.settled;
      const readyA = a.settled || a.approaching;
      const readyB = b.settled || b.approaching;
      if (!anyUnsettled || !readyA || !readyB) continue;
      const pv = a.settled ? a.d.numericValue : readDieValue(a.d).numeric;
      const tv = b.settled ? b.d.numericValue : readDieValue(b.d).numeric;
      const info = classifyD100Sum(pv + tv);
      if (info) {
        const mid = new THREE.Vector3(
          (a.pos.x + b.pos.x) * 0.5,
          Math.max(a.pos.y, b.pos.y) + 0.15,
          (a.pos.z + b.pos.z) * 0.5
        );
        candidates.push({
          rollId: a.d.rollId,
          info,
          targetDice: [a.d, b.d],
          focusPos: mid,
        });
      }
    }
    if (!candidates.length) return null;
    candidates.sort((x, y) => y.info.priority - x.info.priority);
    return candidates[0];
  }

  function previewEffect(kind = 'nat20') {
    sound.ensureContext();
    cancelBulletTime(false);
    clearFxVisuals();
    const presets = {
      crit:      { kind: 'crit', extreme: false, label: 'D100 · 大成功！', sub: 'ROLL 04' },
      nat20:     { kind: 'crit', extreme: true,  label: 'NAT 20 · 大成功！', sub: 'CRITICAL SUCCESS' },
      d100_1:    { kind: 'crit', extreme: true,  label: 'D100 = 01 · 大成功！', sub: 'EXTREME CRITICAL' },
      d100_crit: { kind: 'crit', extreme: false, label: 'D100 · 大成功！', sub: 'ROLL 03' },
      fail:      { kind: 'fail', extreme: false, label: 'D100 · 大失败…', sub: 'ROLL 97' },
      nat1:      { kind: 'fail', extreme: true,  label: 'NAT 1 · 大失败…', sub: 'CRITICAL FAILURE' },
      d100_100:  { kind: 'fail', extreme: true,  label: 'D100 = 100 · 大失败…', sub: 'ABSOLUTE FUMBLE' },
      d100_fail: { kind: 'fail', extreme: false, label: 'D100 · 大失败…', sub: 'ROLL 98' },
    };
    const info = presets[kind] || presets.nat20;
    const focus = activeDice.length > 0
      ? new THREE.Vector3(activeDice[0].body.position.x, activeDice[0].body.position.y + 0.15, activeDice[0].body.position.z)
      : new THREE.Vector3(0, 0.55, trayZ);
    startBulletTime({ rollId: null, info, targetDice: activeDice.slice(0, 1), focusPos: focus, isPreview: true });
    return { ok: true, kind, label: info.label };
  }

  /* ---------------- 多面体骰子工厂（贴图 / 几何 / 读值） ---------------- */
  const textureCache = new Map();

  function createFaceTexture(text, bgColor, accentColor, shapeType = 'square') {
    const key = `${text}|${bgColor}|${shapeType}`;
    if (textureCache.has(key)) return textureCache.get(key);
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');

    const grad = ctx.createRadialGradient(size * 0.45, size * 0.4, 15, size * 0.5, size * 0.5, size * 0.65);
    grad.addColorStop(0, bgColor);
    grad.addColorStop(1, '#090d16');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = accentColor;
    ctx.globalAlpha = 0.35;
    ctx.lineWidth = 8;
    ctx.strokeRect(10, 10, size - 20, size - 20);
    ctx.globalAlpha = 1.0;

    ctx.fillStyle = '#ffffff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = 8;

    if (shapeType === 'd4') {
      const [v0, v1, v2] = text;
      ctx.font = 'bold 54px "JetBrains Mono", sans-serif';
      ctx.fillText(String(v0), size * 0.50, size * 0.28);
      ctx.save();
      ctx.translate(size * 0.27, size * 0.72);
      ctx.rotate((2 * Math.PI) / 3);
      ctx.fillText(String(v1), 0, 0);
      ctx.restore();
      ctx.save();
      ctx.translate(size * 0.73, size * 0.72);
      ctx.rotate((-2 * Math.PI) / 3);
      ctx.fillText(String(v2), 0, 0);
      ctx.restore();
    } else {
      const str = String(text);
      const fontSize = str.length >= 2 ? (shapeType === 'tri' ? 76 : 96) : (shapeType === 'tri' ? 92 : 118);
      ctx.font = `bold ${fontSize}px "JetBrains Mono", sans-serif`;
      const yOffset = shapeType === 'tri' ? size * 0.58 : size * 0.52;
      ctx.fillText(str, size * 0.5, yOffset);
      if (str === '6' || str === '9') {
        ctx.fillRect(size * 0.36, yOffset + fontSize * 0.44, size * 0.28, 8);
      }
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    textureCache.set(key, tex);
    return tex;
  }

  function buildConvexPolyhedron(verts, faces) {
    const cannonVerts = verts.map((v) => new CANNON.Vec3(v[0], v[1], v[2]));
    const fixedFaces = faces.map((face) => {
      const a = cannonVerts[face[0]];
      const b = cannonVerts[face[1]];
      const c = cannonVerts[face[2]];
      const ab = b.vsub(a);
      const ac = c.vsub(a);
      const normal = ab.cross(ac);
      const centroid = a.vadd(b).vadd(c).scale(1 / 3);
      if (normal.dot(centroid) < 0) return [...face].reverse();
      return [...face];
    });
    return new CANNON.ConvexPolyhedron({ vertices: cannonVerts, faces: fixedFaces });
  }

  function buildPolyhedronVisual(verts, faces, labels, color, accent, uvMode = 'polygon') {
    const positions = [];
    const uvs = [];
    const groups = [];
    const materials = [];
    const faceDescriptors = [];
    let vertexCursor = 0;

    faces.forEach((face) => {
      const v0 = new THREE.Vector3(...verts[face[0]]);
      const v1 = new THREE.Vector3(...verts[face[1]]);
      const v2 = new THREE.Vector3(...verts[face[2]]);
      const e1 = new THREE.Vector3().subVectors(v1, v0);
      const e2 = new THREE.Vector3().subVectors(v2, v0);
      const normal = new THREE.Vector3().crossVectors(e1, e2).normalize();
      const center = new THREE.Vector3();
      face.forEach((idx) => center.add(new THREE.Vector3(...verts[idx])));
      center.divideScalar(face.length);

      let orderedFace = [...face];
      if (normal.dot(center) < 0) {
        orderedFace.reverse();
        normal.negate();
      }

      const ref0 = new THREE.Vector3(...verts[orderedFace[0]]);
      const uAxis = new THREE.Vector3().subVectors(ref0, center).normalize();
      const vAxis = new THREE.Vector3().crossVectors(normal, uAxis).normalize();

      let faceUVs = [];
      if (uvMode === 'd4' && orderedFace.length === 3) {
        faceUVs = [[0.50, 0.92], [0.08, 0.14], [0.92, 0.14]];
      } else if (uvMode === 'tri' && orderedFace.length === 3) {
        faceUVs = [[0.50, 0.92], [0.08, 0.12], [0.92, 0.12]];
      } else if (uvMode === 'kite' && orderedFace.length === 4) {
        faceUVs = [[0.50, 0.95], [0.10, 0.45], [0.50, 0.05], [0.90, 0.45]];
      } else {
        const proj = orderedFace.map((idx) => {
          const p = new THREE.Vector3(...verts[idx]).sub(center);
          return [p.dot(uAxis), p.dot(vAxis)];
        });
        let maxR = 0.001;
        proj.forEach(([px, py]) => { maxR = Math.max(maxR, Math.hypot(px, py)); });
        faceUVs = proj.map(([px, py]) => [0.5 + (px / maxR) * 0.42, 0.5 + (py / maxR) * 0.42]);
      }

      const startVertex = vertexCursor;
      for (let i = 1; i < orderedFace.length - 1; i++) {
        [0, i, i + 1].forEach((k) => {
          const p = verts[orderedFace[k]];
          positions.push(p[0], p[1], p[2]);
          uvs.push(faceUVs[k][0], faceUVs[k][1]);
          vertexCursor++;
        });
      }
      const count = vertexCursor - startVertex;
      groups.push({ start: startVertex, count, materialIndex: groups.length });

      const labelVal = labels[groups.length - 1] ?? labels[faces.indexOf(face)];
      const tex = createFaceTexture(
        uvMode === 'd4' ? orderedFace.map((vIdx) => vIdx + 1) : labelVal,
        color,
        accent,
        uvMode === 'd4' ? 'd4' : (uvMode === 'tri' ? 'tri' : 'square')
      );
      materials.push(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.25, metalness: 0.15 }));
      faceDescriptors.push({ normal: normal.clone(), value: labelVal });
    });

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
    geometry.computeVertexNormals();
    groups.forEach((g) => geometry.addGroup(g.start, g.count, g.materialIndex));

    return { geometry, materials, faceDescriptors };
  }

  const DICE_PROTOTYPES = {};
  (function initDicePrototypes() {
    // D4 正四面体
    {
      const s = 0.38;
      const verts = [[s, s, s], [s, -s, -s], [-s, s, -s], [-s, -s, s]];
      const faces = [[0, 1, 2], [0, 2, 3], [0, 3, 1], [1, 3, 2]];
      const meta = DICE_MAP.D4;
      const vis = buildPolyhedronVisual(verts, faces, [4, 2, 3, 1], meta.color, meta.accent, 'd4');
      DICE_PROTOTYPES.D4 = {
        ...vis,
        shape: buildConvexPolyhedron(verts, faces),
        vertices: verts.map((v) => new THREE.Vector3(...v)),
        isD4: true,
      };
    }
    // D6 立方体
    {
      const s = 0.44;
      const geo = new THREE.BoxGeometry(s * 2, s * 2, s * 2);
      const meta = DICE_MAP.D6;
      const values = [3, 4, 1, 6, 2, 5];
      const normals = [
        new THREE.Vector3(1, 0, 0), new THREE.Vector3(-1, 0, 0),
        new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, -1, 0),
        new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 0, -1),
      ];
      const materials = values.map((v) => new THREE.MeshStandardMaterial({
        map: createFaceTexture(v, meta.color, meta.accent, 'square'), roughness: 0.25, metalness: 0.15,
      }));
      DICE_PROTOTYPES.D6 = { geometry: geo, materials, faceDescriptors: normals.map((n, i) => ({ normal: n, value: values[i] })), shape: new CANNON.Box(new CANNON.Vec3(s, s, s)) };
    }
    // D8 正八面体
    {
      const r = 0.58;
      const verts = [[0, r, 0], [r, 0, 0], [0, 0, r], [-r, 0, 0], [0, 0, -r], [0, -r, 0]];
      const faces = [[0, 2, 1], [0, 3, 2], [0, 4, 3], [0, 1, 4], [5, 1, 2], [5, 2, 3], [5, 3, 4], [5, 4, 1]];
      const labels = [1, 2, 3, 4, 8, 7, 6, 5];
      const meta = DICE_MAP.D8;
      const vis = buildPolyhedronVisual(verts, faces, labels, meta.color, meta.accent, 'tri');
      DICE_PROTOTYPES.D8 = { ...vis, shape: buildConvexPolyhedron(verts, faces) };
    }
    // D10 / D100 五方梯形二十面体（筝形）
    {
      const r = 0.56;
      const h = 0.58;
      const beltY = 0.078;
      const verts = [[0, h, 0], [0, -h, 0]];
      for (let i = 0; i < 10; i++) {
        const angle = (i * Math.PI) / 5;
        const y = i % 2 === 0 ? beltY : -beltY;
        verts.push([Math.cos(angle) * r, y, Math.sin(angle) * r]);
      }
      const faces = [];
      for (let i = 0; i < 5; i++) {
        const a = 2 + (i * 2) % 10;
        const b = 2 + (i * 2 + 1) % 10;
        const c = 2 + (i * 2 + 2) % 10;
        faces.push([0, c, b, a]);
      }
      for (let i = 0; i < 5; i++) {
        const a = 2 + (i * 2 + 1) % 10;
        const b = 2 + (i * 2 + 2) % 10;
        const c = 2 + (i * 2 + 3) % 10;
        faces.push([1, a, b, c]);
      }
      const shape10 = buildConvexPolyhedron(verts, faces);
      const labels10 = [1, 3, 5, 7, 9, 10, 8, 6, 4, 2];
      const vis10 = buildPolyhedronVisual(verts, faces, labels10, DICE_MAP.D10.color, DICE_MAP.D10.accent, 'kite');
      DICE_PROTOTYPES.D10 = { ...vis10, shape: shape10 };
      const labels100 = ['00', '20', '40', '60', '80', '90', '70', '50', '30', '10'];
      const vis100 = buildPolyhedronVisual(verts, faces, labels100, DICE_MAP.D100.color, DICE_MAP.D100.accent, 'kite');
      DICE_PROTOTYPES.D100 = { ...vis100, shape: shape10 };
    }
    // D12 正十二面体
    {
      const phi = (1 + Math.sqrt(5)) / 2;
      const inv = 1 / phi;
      const scale = 0.35;
      const rawVerts = [
        [-1, -1, -1], [-1, -1, 1], [-1, 1, -1], [-1, 1, 1],
        [1, -1, -1], [1, -1, 1], [1, 1, -1], [1, 1, 1],
        [0, -inv, -phi], [0, -inv, phi], [0, inv, -phi], [0, inv, phi],
        [-inv, -phi, 0], [-inv, phi, 0], [inv, -phi, 0], [inv, phi, 0],
        [-phi, 0, -inv], [phi, 0, -inv], [-phi, 0, inv], [phi, 0, inv],
      ];
      const verts = rawVerts.map((v) => [v[0] * scale, v[1] * scale, v[2] * scale]);
      const faces = [
        [3, 11, 7, 15, 13], [7, 19, 17, 6, 15], [17, 4, 8, 10, 6], [8, 0, 16, 2, 10],
        [0, 12, 1, 18, 16], [6, 10, 2, 13, 15], [2, 16, 18, 3, 13], [18, 1, 9, 11, 3],
        [4, 14, 12, 0, 8], [11, 9, 5, 19, 7], [19, 5, 14, 4, 17], [1, 12, 14, 5, 9],
      ];
      const labels = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
      const meta = DICE_MAP.D12;
      const vis = buildPolyhedronVisual(verts, faces, labels, meta.color, meta.accent, 'polygon');
      DICE_PROTOTYPES.D12 = { ...vis, shape: buildConvexPolyhedron(verts, faces) };
    }
    // D20 正二十面体
    {
      const t = (1 + Math.sqrt(5)) / 2;
      const scale = 0.32;
      const rawVerts = [
        [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
        [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
        [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
      ];
      const verts = rawVerts.map((v) => [v[0] * scale, v[1] * scale, v[2] * scale]);
      const faces = [
        [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
        [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
        [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
        [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
      ];
      const labels = [20, 2, 12, 8, 14, 18, 4, 16, 6, 10, 1, 19, 9, 13, 7, 3, 17, 5, 15, 11];
      const meta = DICE_MAP.D20;
      const vis = buildPolyhedronVisual(verts, faces, labels, meta.color, meta.accent, 'tri');
      DICE_PROTOTYPES.D20 = { ...vis, shape: buildConvexPolyhedron(verts, faces) };
    }
  })();

  /* ---------------- 骰子生命周期 / 读值 ---------------- */
  function readDieValue(die) {
    const proto = DICE_PROTOTYPES[die.type];
    const quat = die.mesh.quaternion;
    if (proto.isD4) {
      let bestY = -Infinity;
      let bestIdx = 0;
      proto.vertices.forEach((v, idx) => {
        const worldV = v.clone().applyQuaternion(quat);
        if (worldV.y > bestY) { bestY = worldV.y; bestIdx = idx; }
      });
      const val = bestIdx + 1;
      return { display: String(val), numeric: val };
    }
    let bestDot = -Infinity;
    let bestVal = proto.faceDescriptors[0].value;
    const up = new THREE.Vector3(0, 1, 0);
    for (const fd of proto.faceDescriptors) {
      const worldNormal = fd.normal.clone().applyQuaternion(quat);
      const dot = worldNormal.dot(up);
      if (dot > bestDot) { bestDot = dot; bestVal = fd.value; }
    }
    const display = String(bestVal);
    const numeric = display === '00' ? 0 : Number(bestVal);
    return { display, numeric };
  }

  function spawnDie(type, laneIndex = 0, rollId = currentRollId, pairId = null) {
    const proto = DICE_PROTOTYPES[type];
    if (!proto) return null;
    if (activeDice.length >= MAX_ACTIVE_DICE) {
      const oldest = activeDice.shift();
      if (oldest) { scene.remove(oldest.mesh); world.removeBody(oldest.body); }
    }
    const mesh = new THREE.Mesh(proto.geometry, proto.materials);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    scene.add(mesh);

    const body = new CANNON.Body({
      mass: 3.0,
      material: dicePhysMat,
      shape: proto.shape,
      linearDamping: 0.04,
      angularDamping: 0.05,
      sleepSpeedLimit: 0.12,
      sleepTimeLimit: 0.65,
    });
    const lanes = [-1.05, 0, 1.05];
    let startX, startY, startZ;
    if (trayOnly) {
      // 纯托盘布局（经典骰盘）：直接从托盘上空落下
      startX = (Math.random() - 0.5) * 4.8;
      startY = 7.4 + Math.random() * 1.5;
      startZ = trayZ + (Math.random() - 0.5) * 2.6;
    } else {
      // 高度交错：相邻 spawn 高差 1.5，防止同点重叠触发求解器爆炸弹飞
      startX = lanes[laneIndex % lanes.length] + (Math.random() - 0.5) * 0.45;
      startY = shaftH + 1.35 + (laneIndex % 2) * 1.5 + Math.random() * 0.5;
      startZ = shaftZ + (Math.random() - 0.5) * 1.1;
    }
    body.position.set(startX, startY, startZ);
    body.quaternion.setFromEuler(Math.random() * Math.PI * 2, Math.random() * Math.PI * 2, Math.random() * Math.PI * 2);
    body.velocity.set((Math.random() - 0.5) * 1.6, -2.2 - Math.random() * 1.2, (Math.random() - 0.5) * 1.4);
    body.angularVelocity.set((Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16, (Math.random() - 0.5) * 16);
    mesh.position.set(startX, startY, startZ);
    mesh.quaternion.set(body.quaternion.x, body.quaternion.y, body.quaternion.z, body.quaternion.w);
    body.userData = { surfaceTag: 'die' };
    body.addEventListener('collide', (e) => {
      const impactVel = Math.abs(e.contact.getImpactVelocityAlongNormal());
      if (impactVel > 1.2) {
        const otherTag = (e.body && e.body.userData && e.body.userData.surfaceTag) || 'tower';
        sound.playImpact(impactVel, otherTag);
      }
    });
    world.addBody(body);

    const dieObj = {
      type, mesh, body, rollId, pairId,
      settled: false, settleTimer: 0, stuckTimer: 0, towerTime: 0,
      value: null, numericValue: 0, scattered: false,
      prevPos: new THREE.Vector3(startX, startY, startZ),
      prevQuat: new THREE.Quaternion(body.quaternion.x, body.quaternion.y, body.quaternion.z, body.quaternion.w),
    };
    activeDice.push(dieObj);
    return dieObj;
  }

  function clearTray(keepLastRecord = false) {
    cancelBulletTime(true);
    clearFxVisuals();
    if (autoClearTimer) { clearTimeout(autoClearTimer); autoClearTimer = null; }
    while (dropTimers.length > 0) clearTimeout(dropTimers.pop());
    pendingDropCount = 0;
    for (const d of activeDice) { scene.remove(d.mesh); world.removeBody(d.body); }
    activeDice.length = 0;
    physicsAccum = 0;
    rollRecorded = false;
    if (!keepLastRecord) lastRecordedRoll = null;
    updateResultsUI();
  }

  function shakeTower() {
    sound.ensureContext();
    cameraShakeTime = 0.42;
    if (activeDice.length === 0) { showToast('骰塔与托盘内目前没有骰子'); return; }
    const inTowerDice = activeDice.filter((d) => d.body.position.z < (shaftZ + shaftD / 2 + 0.45));
    const targets = inTowerDice.length > 0 ? inTowerDice : activeDice;
    for (const d of targets) {
      const m = d.body.mass;
      d.body.wakeUp();
      d.settled = false;
      d.settleTimer = 0;
      d.stuckTimer = 0;
      d.body.applyImpulse(new CANNON.Vec3((Math.random() - 0.5) * 6.5 * m, (1.8 + Math.random() * 2.2) * m, (3.2 + Math.random() * 2.5) * m));
      d.body.angularVelocity.set((Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 14);
    }
    sound.playImpact(10, 'tower');
    updateResultsUI();
  }

  /* ---------------- 外部投掷 API（经典骰盘模式） ---------------- */
  let externalWaiter = null;

  function buildExternalResults(rollId, specs) {
    const dice = activeDice.filter((d) => d.rollId === rollId);
    const readVal = (d) => {
      if (!d) return { value: '?', numericValue: 0 };
      if (!d.settled) {
        const r = readDieValue(d);
        d.value = r.display;
        d.numericValue = r.numeric;
        d.settled = true;
      }
      return d;
    };
    const out = [];
    let di = 0;
    for (const s of specs) {
      const up = String(s).toUpperCase();
      if (up === 'D100') {
        const pct = readVal(dice[di++]);
        const d10 = readVal(dice[di++]);
        const pv = pct.numericValue;
        const tv = d10.numericValue;
        out.push({ type: 'D100', value: String(pv + tv), numericValue: pv + tv });
      } else {
        const d = readVal(dice[di++]);
        out.push({ type: up, value: d.value, numericValue: d.numericValue });
      }
    }
    return out;
  }

  function rollExternal(specs) {
    const list = Array.isArray(specs) ? specs : [];
    if (!list.length) return Promise.resolve([]);
    const types = [];
    for (const s of list) {
      const up = String(s).toUpperCase();
      types.push(up === 'D100' ? 'D100' : up, ...(up === 'D100' ? ['D10'] : []));
    }
    sound.ensureContext();
    cancelBulletTime(true);
    clearFxVisuals();
    if (autoClearTimer) { clearTimeout(autoClearTimer); autoClearTimer = null; }
    if (rollRecorded && activeDice.length > 0 && pendingDropCount === 0) clearTray(true);
    if (types.length > MAX_ACTIVE_DICE) clearTray(false);

    currentRollId = ++rollCounter;
    rollRecorded = false;
    const thisRollId = currentRollId;
    pendingDropCount += types.length;
    updateResultsUI();

    return new Promise((resolve) => {
      // 上一次外部投掷若还在等（骰子未落定就又点了投掷），立刻按当前盘面结清
      if (externalWaiter && externalWaiter.rollId !== thisRollId) {
        clearTimeout(externalWaiter.timer);
        const stale = externalWaiter;
        externalWaiter = null;
        stale.resolve(buildExternalResults(stale.rollId, stale.specs));
      }
      const timer = setTimeout(() => {
        if (!externalWaiter || externalWaiter.rollId !== thisRollId) return;
        for (const d of activeDice) {
          if (!d.settled) {
            const r = readDieValue(d);
            d.value = r.display;
            d.numericValue = r.numeric;
            d.settled = true;
          }
        }
        const w = externalWaiter;
        externalWaiter = null;
        w.resolve(buildExternalResults(thisRollId, list));
      }, 12000);
      externalWaiter = { rollId: thisRollId, resolve, timer, specs: list };
      let activePairId = null;
      types.forEach((type, idx) => {
        let pId = null;
        if (type === 'D100') { activePairId = ++pairCounter; pId = activePairId; }
        else if (type === 'D10' && activePairId != null) { pId = activePairId; activePairId = null; }
        const delay = idx === 0 ? 0 : idx * 200 + Math.floor(Math.random() * 40);
        dropTimers.push(setTimeout(() => {
          pendingDropCount = Math.max(0, pendingDropCount - 1);
          spawnDie(type, idx, thisRollId, pId);
          updateResultsUI();
        }, delay));
      });
    });
  }

  function dropDiceBatch(typesArray) {
    if (!typesArray || typesArray.length === 0) return;
    sound.ensureContext();
    cancelBulletTime(true);
    clearFxVisuals();
    if (autoClearTimer) { clearTimeout(autoClearTimer); autoClearTimer = null; }
    if (rollRecorded && activeDice.length > AUTO_CLEAR_THRESHOLD && pendingDropCount === 0) clearTray(true);

    currentRollId = ++rollCounter;
    rollRecorded = false;
    const thisRollId = currentRollId;
    pendingDropCount += typesArray.length;
    updateResultsUI();

    let activePairId = null;
    typesArray.forEach((type, idx) => {
      let pId = null;
      if (type === 'D100') { activePairId = ++pairCounter; pId = activePairId; }
      else if (type === 'D10' && activePairId != null) { pId = activePairId; activePairId = null; }
      const delay = idx === 0 ? 0 : idx * 200 + Math.floor(Math.random() * 40);
      dropTimers.push(setTimeout(() => {
        pendingDropCount = Math.max(0, pendingDropCount - 1);
        spawnDie(type, idx, thisRollId, pId);
        updateResultsUI();
      }, delay));
    });
  }

  /* ---------------- UI 渲染（工具箱设计语言） ---------------- */
  function pill(type, value, opts = {}) {
    const meta = DICE_MAP[type] || { color: '#64748b', accent: '#cbd5e1' };
    let critInfo = opts.critInfo || null;
    if (!critInfo && !opts.dim) {
      if (type === 'D20') critInfo = classifyD20(value);
      else if (type === 'D100' && opts.pairSum != null) critInfo = classifyD100Sum(opts.pairSum);
    }
    const isNat20 = type === 'D20' && String(value) === '20';
    const isNat1 = type === 'D20' && String(value) === '1';
    const isCrit = critInfo && critInfo.kind === 'crit';
    const isFail = critInfo && critInfo.kind === 'fail';
    const ext = critInfo && critInfo.extreme ? ' is-extreme' : '';
    const cls = isCrit
      ? `${isNat20 ? ' is-nat20' : ''} is-crit${ext}`
      : isFail
        ? `${isNat1 ? ' is-nat1' : ''} is-fail${ext}`
        : '';
    const suffix = isCrit ? ' ✨' : isFail ? ' 💀' : '';
    const style = (isCrit || isFail) ? '' : ` style="background:${meta.color}22;border-color:${meta.color}66;color:${meta.accent}"`;
    const dim = opts.dim ? ' is-pending' : '';
    return `<span class="tw-pill${cls}${dim}"${style}>${type}: ${value}${suffix}</span>`;
  }

  function buildPairStatusMap(items) {
    const map = new Map();
    for (let i = 0; i < items.length; i++) {
      const a = items[i];
      if (!a || a.type !== 'D100' || a.settled === false) continue;
      const b = items[i + 1];
      if (b && b.type === 'D10' && b.settled !== false && (a.pairId == null || b.pairId === a.pairId)) {
        const sum = Number(a.numericValue) + Number(b.numericValue);
        const info = classifyD100Sum(sum);
        if (info) {
          map.set(i, { sum, info });
          map.set(i + 1, { sum, info });
        }
      }
    }
    return map;
  }

  function renderDock() {
    elDockList.innerHTML = DICE_TYPES.map((d) => {
      const cnt = handful[d.type] || 0;
      return `
        <div class="tw-drow">
          <div class="tw-drag" data-drag-die="${d.type}" title="按住直接拖到塔顶漏斗投掷">
            <span class="tw-die-badge" style="background:${d.color}26;border-color:${d.color}70;color:${d.accent}">${d.label}</span>
            <span class="tw-die-meta"><b>${d.label}</b><i>${d.desc}</i></span>
          </div>
          <div class="tw-stepper">
            <button type="button" data-sub="${d.type}" aria-label="移除一颗 ${d.label}">−</button>
            <span class="${cnt > 0 ? 'on' : ''}">${cnt}</span>
            <button type="button" data-add="${d.type}" aria-label="添加一颗 ${d.label}">+</button>
          </div>
        </div>`;
    }).join('');

    const totalDiceCount = getHandfulArray().length;
    elDragHandfulLabel.textContent = `抓起骰子（${totalDiceCount} 颗）`;

    const activeGroups = DICE_TYPES.filter((d) => (handful[d.type] || 0) > 0);
    elHandfulPills.innerHTML = activeGroups.length === 0
      ? '<span class="tw-empty">点击左侧 + 号添加</span>'
      : activeGroups.map((d) => {
        const cnt = handful[d.type];
        const label = d.type === 'D100' ? `${cnt}×（D100+D10）` : `${cnt}×${d.label}`;
        return `<span class="tw-pill" style="background:${d.color}22;border-color:${d.color}66;color:${d.accent}">${label}</span>`;
      }).join('');
  }

  function renderHistory() {
    if (rollHistory.length === 0) {
      elHistoryList.innerHTML = '<div class="tw-empty">暂无历史记录</div>';
      return;
    }
    elHistoryList.innerHTML = rollHistory.map((h) => {
      const rowCls = h.flag === 'crit' ? ' is-crit' : h.flag === 'fail' ? ' is-fail' : '';
      const itemsHtml = (h.items || []).map((txt) => {
        if (typeof txt === 'object' && txt !== null) {
          const c = txt.flag === 'crit' ? 'tw-h-crit' : txt.flag === 'fail' ? 'tw-h-fail' : '';
          return c ? `<span class="${c}">${txt.text}</span>` : txt.text;
        }
        return txt;
      }).join(' · ');
      return `
      <div class="tw-hrow${rowCls}">
        <span class="tw-htime">${h.time}</span>
        <span class="tw-hitems">${itemsHtml}</span>
        <b class="tw-htotal">= ${h.total}</b>
      </div>`;
    }).join('');
  }

  function updateResultsUI() {
    if (activeDice.length === 0 && pendingDropCount === 0) {
      if (lastRecordedRoll) {
        setStatus('ok', `上次投掷已记录（${lastRecordedRoll.time}）· 托盘已自动清空`, `${lastRecordedRoll.dice.length} 颗`);
        const pMap = buildPairStatusMap(lastRecordedRoll.dice);
        elResultPills.innerHTML = lastRecordedRoll.dice.map((item, idx) => {
          const pi = pMap.get(idx);
          return pill(item.type, item.value, pi ? { critInfo: pi.info, pairSum: pi.sum } : {});
        }).join('');
        elResultTotal.textContent = String(lastRecordedRoll.total);
        return;
      }
      setStatus('idle', '等待投掷 · 拖拽骰子至塔顶漏斗', null);
      elResultPills.innerHTML = '<span class="tw-empty">托盘内暂无骰子结果</span>';
      elResultTotal.textContent = '0';
      return;
    }

    const totalExpected = activeDice.length + pendingDropCount;
    const settledDice = activeDice.filter((d) => d.settled);
    const allSettled = pendingDropCount === 0 && activeDice.length > 0 && settledDice.length === activeDice.length;

    if (allSettled) {
      setStatus('ok', activeDice.length > AUTO_CLEAR_THRESHOLD
        ? `投掷完成 · 托盘超过 ${AUTO_CLEAR_THRESHOLD} 颗，即将自动清空…`
        : `投掷完成 · 已记入历史（托盘 ${activeDice.length}/${AUTO_CLEAR_THRESHOLD} 颗）`, `${totalExpected} 颗`);
    } else {
      setStatus('rolling', `骰子翻滚中（${settledDice.length}/${totalExpected}）…`, `${totalExpected} 颗`);
    }

    let totalSum = 0;
    const pairMap = buildPairStatusMap(activeDice);
    let bestEvent = null;
    const activePillsHtml = activeDice.map((d, idx) => {
      if (!d.settled) return pill(d.type, '…', { dim: true });
      totalSum += d.numericValue;
      const pi = pairMap.get(idx);
      const info = d.type === 'D20' ? classifyD20(d.numericValue) : (pi ? pi.info : null);
      if (info && (!bestEvent || info.priority > bestEvent.info.priority)) {
        const pos = d.body.position;
        bestEvent = { info, rollId: d.rollId, pos: new THREE.Vector3(pos.x, pos.y + 0.15, pos.z) };
      }
      return pill(d.type, d.value, pi ? { critInfo: pi.info, pairSum: pi.sum } : {});
    }).join('');
    const pendingHintHtml = pendingDropCount > 0
      ? `<span class="tw-pill is-pending">+${pendingDropCount} 颗下落中…</span>`
      : '';

    elResultPills.innerHTML = activePillsHtml + pendingHintHtml;
    elResultTotal.textContent = String(totalSum);

    if (allSettled && !rollRecorded && activeDice.length > 0) {
      rollRecorded = true;
      if (bestEvent && !triggeredRollIds.has(bestEvent.rollId)) {
        triggeredRollIds.add(bestEvent.rollId);
        triggerCritFeedback(bestEvent.info, bestEvent.pos);
        if (bulletTime && bulletTime.phase === 'slow' && !bulletTime.isPreview && bulletTime.rollId === bestEvent.rollId) {
          bulletTime.fxFired = true;
          bulletTime.info = bestEvent.info;
          currentTimeScale = Math.max(currentTimeScale, 0.78);
          bulletTime.phase = 'hold';
          bulletTime.elapsed = 0;
        }
      }
      const now = new Date();
      const timeStr = now.toTimeString().slice(0, 8);
      const snapshot = activeDice.map((d) => ({ type: d.type, value: d.value, numericValue: d.numericValue, pairId: d.pairId }));
      const snapPairMap = buildPairStatusMap(snapshot);
      const histItems = [];
      for (let i = 0; i < snapshot.length; i++) {
        const d = snapshot[i];
        const pi = snapPairMap.get(i);
        if (d.type === 'D100' && snapshot[i + 1] && snapshot[i + 1].type === 'D10') {
          const sum = Number(d.numericValue) + Number(snapshot[i + 1].numericValue);
          const lbl = `D100:${sum}${pi ? (pi.info.kind === 'crit' ? '✨' : '💀') : ''}`;
          histItems.push(pi ? { text: lbl, flag: pi.info.kind } : lbl);
          i++;
        } else {
          const c20 = d.type === 'D20' ? classifyD20(d.numericValue) : null;
          const lbl = `${d.type}:${d.value}${c20 ? (c20.kind === 'crit' ? '✨' : '💀') : ''}`;
          histItems.push(c20 ? { text: lbl, flag: c20.kind } : lbl);
        }
      }
      lastRecordedRoll = { time: timeStr, total: totalSum, dice: snapshot };
      rollHistory.unshift({
        time: timeStr,
        total: totalSum,
        flag: bestEvent ? bestEvent.info.kind : '',
        items: histItems,
      });
      if (rollHistory.length > 25) rollHistory.pop();
      renderHistory();
      persist();
      if (externalWaiter && externalWaiter.rollId === currentRollId) {
        clearTimeout(externalWaiter.timer);
        const w = externalWaiter;
        externalWaiter = null;
        w.resolve(buildExternalResults(currentRollId, w.specs));
      }
      if (activeDice.length > AUTO_CLEAR_THRESHOLD) {
        if (autoClearTimer) clearTimeout(autoClearTimer);
        autoClearTimer = setTimeout(() => {
          autoClearTimer = null;
          if (pendingDropCount === 0 && rollRecorded && activeDice.length > AUTO_CLEAR_THRESHOLD) clearTray(true);
        }, 1800);
      }
    }
  }

  function setStatus(kind, text, badge) {
    elStatusDot.className = `tw-dot is-${kind}`;
    elStatusText.textContent = text;
    if (badge) {
      elDiceCountBadge.textContent = badge;
      elDiceCountBadge.hidden = false;
    } else {
      elDiceCountBadge.hidden = true;
    }
  }

  elDockList.addEventListener('click', (e) => {
    const addBtn = e.target.closest('[data-add]');
    const subBtn = e.target.closest('[data-sub]');
    if (addBtn) {
      const t = addBtn.dataset.add;
      const step = t === 'D100' ? 2 : 1;
      if (getHandfulArray().length + step <= 24) {
        handful[t] = (handful[t] || 0) + 1;
        renderDock();
        persist();
      } else {
        showToast('单次手中最多可抓起 24 颗骰子');
      }
    } else if (subBtn) {
      const t = subBtn.dataset.sub;
      if (handful[t] > 0) {
        handful[t]--;
        renderDock();
        persist();
      }
    }
  });

  /* ---------------- 拖拽交互（指针事件，鼠标 + 触屏） ---------------- */

  function getFunnelScreenPos() {
    const projected = funnelWorldCenter.clone().project(camera);
    const w = canvasHost.clientWidth;
    const h = canvasHost.clientHeight;
    return {
      x: (projected.x * 0.5 + 0.5) * w,
      y: (-projected.y * 0.5 + 0.5) * h,
    };
  }

  function updateDropZonePosition() {
    const pos = getFunnelScreenPos();
    const clampedX = Math.max(80, Math.min(canvasHost.clientWidth - 80, pos.x));
    const clampedY = Math.max(120, Math.min(canvasHost.clientHeight - 160, pos.y));
    elDropOverlay.style.left = `${clampedX}px`;
    elDropOverlay.style.top = `${clampedY}px`;
    return { x: clampedX, y: clampedY };
  }

  function startDrag(typesArray, labelText, clientX, clientY) {
    if (!typesArray || typesArray.length === 0) {
      showToast('请先点击左侧 + 号添加骰子到手中');
      return;
    }
    sound.ensureContext();
    dragState = { types: typesArray, label: labelText, inZone: false };
    controls.enabled = false;
    elDragGhostText.textContent = labelText;
    elDragGhost.style.left = `${clientX}px`;
    elDragGhost.style.top = `${clientY}px`;
    elDragGhost.hidden = false;
    updateDropZonePosition();
    elDropOverlay.hidden = false;
  }

  // 骰子库行：短按 = 直接投掷 1 颗（手机主要交互）；拖动 = 拖到漏斗投放
  let dockPress = null;
  elDockList.addEventListener('pointerdown', (e) => {
    const target = e.target.closest('[data-drag-die]');
    if (!target || e.target.closest('[data-add]') || e.target.closest('[data-sub]')) return;
    e.preventDefault();
    dockPress = { type: target.dataset.dragDie, x: e.clientX, y: e.clientY, moved: false };
  });

  $('[data-tw="dragHandful"]').addEventListener('pointerdown', (e) => {
    e.preventDefault();
    const arr = getHandfulArray();
    startDrag(arr, `手中 ${arr.length} 颗骰子`, e.clientX, e.clientY);
  });

  window.addEventListener('pointermove', (e) => {
    if (dockPress && !dockPress.moved) {
      if (Math.hypot(e.clientX - dockPress.x, e.clientY - dockPress.y) > 10) {
        dockPress.moved = true;
        const t = dockPress.type;
        if (t === 'D100') startDrag(['D100', 'D10'], '1×（D100+D10）', e.clientX, e.clientY);
        else startDrag([t], `1× ${t}`, e.clientX, e.clientY);
      }
      return;
    }
    if (!dragState || !active) return;
    elDragGhost.style.left = `${e.clientX}px`;
    elDragGhost.style.top = `${e.clientY}px`;
    const targetPos = updateDropZonePosition();
    const dist = Math.hypot(e.clientX - canvasHost.getBoundingClientRect().left - targetPos.x, e.clientY - canvasHost.getBoundingClientRect().top - targetPos.y);
    const hitRadius = canvasHost.clientWidth < 640 ? 140 : 175;
    dragState.inZone = dist <= hitRadius;
    if (dragState.inZone) {
      elDropRing.classList.add('is-hot');
      elDropLabel.textContent = `松手抛下 ${dragState.types.length} 颗！`;
    } else {
      elDropRing.classList.remove('is-hot');
      elDropLabel.textContent = '拖至此处投入骰塔';
    }
  });

  function finishDrag() {
    if (dockPress) {
      const p = dockPress;
      dockPress = null;
      if (!p.moved && active) {
        // 点按直接投掷一颗：手机上不需要拖拽也能玩
        const t = p.type;
        sound.ensureContext();
        dropDiceBatch(t === 'D100' ? ['D100', 'D10'] : [t]);
        showToast(`已投掷 1× ${t === 'D100' ? 'D100+D10' : t}`);
      }
    }
    if (!dragState) return;
    const shouldDrop = dragState.inZone;
    const types = dragState.types;
    dragState = null;
    controls.enabled = true;
    elDragGhost.hidden = true;
    elDropOverlay.hidden = true;
    if (shouldDrop) dropDiceBatch(types);
  }
  window.addEventListener('pointerup', finishDrag);
  window.addEventListener('pointercancel', finishDrag);

  /* ---------------- 按钮 ---------------- */
  root.querySelectorAll('[data-cam]').forEach((btn) => {
    btn.addEventListener('click', () => moveCameraTo(btn.dataset.cam));
  });
  root.querySelector('[data-cam="' + currentCam + '"]').classList.add('is-active');

  $('[data-tw="shake"]').addEventListener('click', shakeTower);

  elSoundBtn.addEventListener('click', () => {
    sound.enabled = !sound.enabled;
    syncSoundIcon();
    persist();
    showToast(sound.enabled ? '物理碰撞音效已开启' : '物理碰撞音效已静音');
  });

  $('[data-tw="clearHandful"]').addEventListener('click', () => {
    DICE_TYPES.forEach((d) => { handful[d.type] = 0; });
    renderDock();
    persist();
  });

  $('[data-tw="quickDrop"]').addEventListener('click', () => {
    const arr = getHandfulArray();
    if (arr.length === 0) { showToast('手中还没有骰子：点 + 加入手中，或直接点按骰子行投掷'); return; }
    dropDiceBatch(arr);
  });

  $('[data-tw="clearTray"]').addEventListener('click', () => { clearTray(false); persist(); });

  $('[data-tw="toggleHistory"]').addEventListener('click', () => {
    const hidden = elHistoryDrawer.hidden;
    elHistoryDrawer.hidden = !hidden;
  });
  $('[data-tw="clearHistory"]').addEventListener('click', () => {
    rollHistory.length = 0;
    renderHistory();
    persist();
  });

  const dockBody = $('[data-tw="dockBody"]');
  const dockArrow = $('[data-tw="dockArrow"]');
  // 手机（窄屏）默认收起骰子库抽屉：画布不被遮挡，点按骰子行即可直接投掷
  if (window.matchMedia('(max-width: 760px)').matches) {
    dockBody.classList.add('is-collapsed');
    dockArrow.textContent = '▾';
  }
  $('[data-tw="toggleDock"]').addEventListener('click', () => {
    const collapsed = dockBody.classList.toggle('is-collapsed');
    dockArrow.textContent = collapsed ? '▾' : '▴';
  });

  /* ---------------- 主循环（两段式防卡死） ---------------- */
  let lastTime = performance.now();
  let rafId = 0;
  let physicsAccum = 0;
  const FIXED_STEP = 1 / 120;
  const _interpTargetPos = new THREE.Vector3();
  const _interpTargetQuat = new THREE.Quaternion();

  function animate(now) {
    if (!active) { rafId = 0; return; }
    rafId = requestAnimationFrame(animate);
    const rawDt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!bulletTime) {
      const cand = findPreStopCandidate();
      if (cand) startBulletTime(cand);
    }

    if (bulletTime) {
      bulletTime.elapsed += rawDt;
      if (bulletTime.phase === 'slow') {
        // 帧率无关指数平滑降速
        const scaleAlpha = 1 - Math.exp(-11.0 * rawDt);
        currentTimeScale += (bulletTime.targetScale - currentTimeScale) * scaleAlpha;

        // 动态跟踪目标骰子（使用平滑后的 mesh 坐标）
        if (bulletTime.targetDice && bulletTime.targetDice.length > 0) {
          let sx = 0, sy = 0, sz = 0, cnt = 0;
          for (const td of bulletTime.targetDice) {
            if (td && td.mesh) {
              sx += td.mesh.position.x;
              sy += td.mesh.position.y;
              sz += td.mesh.position.z;
              cnt++;
            }
          }
          if (cnt > 0) {
            bulletTime.focusPos.set(sx / cnt, sy / cnt + 0.15, sz / cnt);
            const dist = bulletTime.targetDice.length > 1 ? 5.6 : 4.6;
            const g = computeZoomGoal(bulletTime.focusPos, dist);
            bulletTime.endPos.copy(g.endPos);
            bulletTime.endTarget.copy(g.endTarget);
          }
        }

        // 帧率无关指数平滑拉近镜头
        const camAlpha = 1 - Math.exp(-6.2 * rawDt);
        camera.position.lerp(bulletTime.endPos, camAlpha);
        controls.target.lerp(bulletTime.endTarget, camAlpha);

        if (bulletTime.isPreview) {
          if (!bulletTime.fxFired && bulletTime.elapsed >= 0.42) {
            bulletTime.fxFired = true;
            triggerCritFeedback(bulletTime.info, bulletTime.focusPos);
            currentTimeScale = Math.max(currentTimeScale, 0.78);
            bulletTime.phase = 'hold';
            bulletTime.elapsed = 0;
          }
        } else {
          // 实时复核：若骰子在慢放期间滚离大成功/大失败面，或被撞飞，立刻中止慢放且不播任何特效
          const targetAllSettled = bulletTime.targetDice.length > 0 && bulletTime.targetDice.every((td) => td.settled);
          const anyBumpedFast = bulletTime.targetDice.some((td) => td && td.body && (td.body.velocity.length() > 2.4 || td.body.angularVelocity.length() > 5.8));
          if (anyBumpedFast) {
            abortBulletTimeToRestore();
          } else if (targetAllSettled) {
            // 严格落定后复核最终确认点数
            const confirmed = evaluateTargetDice(bulletTime.targetDice, true);
            if (confirmed && !bulletTime.fxFired) {
              bulletTime.fxFired = true;
              bulletTime.info = confirmed;
              if (bulletTime.rollId == null || !triggeredRollIds.has(bulletTime.rollId)) {
                if (bulletTime.rollId != null) triggeredRollIds.add(bulletTime.rollId);
                triggerCritFeedback(confirmed, bulletTime.focusPos);
              }
              currentTimeScale = Math.max(currentTimeScale, 0.78);
              bulletTime.phase = 'hold';
              bulletTime.elapsed = 0;
            } else {
              // 最终落定为普通点数：平滑恢复镜头，零大成功/大失败特效
              abortBulletTimeToRestore();
            }
          } else {
            const livePred = evaluateTargetDice(bulletTime.targetDice, false);
            if (!livePred) {
              abortBulletTimeToRestore();
            } else {
              bulletTime.info = livePred;
              bulletTime.targetScale = livePred.extreme ? 0.22 : 0.26;
            }
          }
        }
      } else if (bulletTime.phase === 'hold') {
        const scaleAlpha = 1 - Math.exp(-14.0 * rawDt);
        currentTimeScale += (1.0 - currentTimeScale) * scaleAlpha;
        const holdDur = bulletTime.info.extreme ? 1.2 : 0.98;
        if (bulletTime.elapsed >= holdDur) {
          bulletTime.phase = 'restore';
          bulletTime.elapsed = 0;
          bulletTime.startCamPos.copy(camera.position);
          bulletTime.startCamTarget.copy(controls.target);
        }
      } else if (bulletTime.phase === 'restore') {
        currentTimeScale = 1.0;
        const t = Math.min(1, bulletTime.elapsed / 0.5);
        const ease = 1 - Math.pow(1 - t, 3);
        camera.position.lerpVectors(bulletTime.startCamPos, bulletTime.savedCamPos, ease);
        controls.target.lerpVectors(bulletTime.startCamTarget, bulletTime.savedCamTarget, ease);
        if (t >= 1) bulletTime = null;
      }
    } else {
      const scaleAlpha = 1 - Math.exp(-10.0 * rawDt);
      currentTimeScale += (1.0 - currentTimeScale) * scaleAlpha;
    }

    const dt = rawDt * currentTimeScale;

    // 出口斜坡助推：骰子自然滚入托盘中央
    for (const d of activeDice) {
      const pos = d.body.position;
      const onBottomChute = pos.z >= (shaftZ - shaftD / 2 - 0.15) && pos.z <= (shaftZ + shaftD / 2 + 0.55) && pos.y >= 0.25 && pos.y <= 2.65;
      if (onBottomChute) {
        d.body.wakeUp();
        const m = d.body.mass;
        if (d.body.velocity.z < 7.5) {
          const centerGuideX = -pos.x * 1.4 * m;
          d.body.applyForce(new CANNON.Vec3(centerGuideX, -2.5 * m, 22.0 * m));
        }
        if (d.body.angularVelocity.length() < 3.5) d.body.torque.x += 4.5 * m;
      }
    }

    physicsAccum = Math.min(physicsAccum + dt, 0.08);
    let subSteps = 0;
    while (physicsAccum >= FIXED_STEP && subSteps < 10) {
      for (const d of activeDice) {
        d.prevPos.set(d.body.position.x, d.body.position.y, d.body.position.z);
        d.prevQuat.set(d.body.quaternion.x, d.body.quaternion.y, d.body.quaternion.z, d.body.quaternion.w);
      }
      world.step(FIXED_STEP);
      // 每步确定性防穿模护栏：绝不允许任何骰子穿过三层斜挡板/底部斜坡或越过塔身/托盘内壁
      const dieR = 0.52;
      const dieBaffleR = 0.42;
      const shaftFrontZ = shaftZ + shaftD / 2;
      const rampRx = 0.56, rampC = Math.cos(rampRx), rampS = Math.sin(rampRx);
      for (const d of activeDice) {
        const p = d.body.position;
        const v = d.body.velocity;
        const pp = d.prevPos;

        // 1) 三层斜挡板局部坐标系解析法防隧穿（先于侧墙夹回，避免挤压推穿挡板）
        for (let bi = 0; bi < bafflePlanes.length; bi++) {
          const b = bafflePlanes[bi];
          const dx = p.x - b.x, dy = p.y - b.y, dz = p.z - b.z;
          // world -> baffle local (rotation by -rz)
          const lx = dx * b.c + dy * b.s;
          const ly = -dx * b.s + dy * b.c;
          if (Math.abs(lx) > b.w / 2 + 0.06 || Math.abs(dz) > b.d / 2 + 0.25) continue;
          const pdx = pp.x - b.x, pdy = pp.y - b.y;
          const ply = -pdx * b.s + pdy * b.c;
          const minLy = b.h / 2 + dieBaffleR;
          // 若上一步在挡板平面上方，或当前中心深度嵌入挡板顶层内部，则强制弹出顶面
          if (ly < minLy && (ply >= 0 || ly >= -b.h / 2 - 0.18)) {
            const newLy = minLy;
            p.x = b.x + lx * b.c - newLy * b.s;
            p.y = b.y + lx * b.s + newLy * b.c;
            const vlx = v.x * b.c + v.y * b.s;
            const vly = -v.x * b.s + v.y * b.c;
            if (vly < 0) {
              const nvly = -vly * 0.25;
              // 沿斜坡向下轻微导流
              const nvlx = vlx + (b.attachSide < 0 ? 0.35 : -0.35);
              v.x = nvlx * b.c - nvly * b.s;
              v.y = nvlx * b.s + nvly * b.c;
            }
          }
        }

        // 2) 底部出口斜坡解析法防隧穿 (x=0, y=1.05, z=shaftZ+0.2, rx=0.56, w=shaftW-0.1, h=0.18, d=4.5)
        if (Math.abs(p.x) < shaftW / 2 + 0.1) {
          const rdy = p.y - 1.05, rdz = p.z - (shaftZ + 0.2);
          const rlY = rdy * rampC + rdz * rampS;
          const rlZ = -rdy * rampS + rdz * rampC;
          if (Math.abs(rlZ) <= 2.35) {
            const pdy = pp.y - 1.05, pdz = pp.z - (shaftZ + 0.2);
            const prlY = pdy * rampC + pdz * rampS;
            const minRlY = 0.09 + dieBaffleR;
            if (rlY < minRlY && (prlY >= -0.05 || rlY >= -0.25)) {
              p.y = 1.05 + minRlY * rampC - rlZ * rampS;
              p.z = (shaftZ + 0.2) + minRlY * rampS + rlZ * rampC;
              const vly = v.y * rampC + v.z * rampS;
              const vlz = -v.y * rampS + v.z * rampC;
              if (vly < 0) {
                const nvly = -vly * 0.22;
                const nvlz = Math.max(vlz, 1.2);
                v.y = nvly * rampC - nvlz * rampS;
                v.z = nvly * rampS + nvlz * rampC;
              }
            }
          }
        }
        const inShaftZone = p.z < shaftFrontZ + 0.05 && p.y > -0.5 && p.y <= shaftH + 0.4;
        if (inShaftZone) {
          const minX = -shaftW / 2 + dieR;
          const maxX = shaftW / 2 - dieR;
          const minZ = shaftZ - shaftD / 2 + dieR;
          if (p.x < minX) { p.x = minX; if (v.x < 0) v.x = Math.abs(v.x) * 0.45; }
          else if (p.x > maxX) { p.x = maxX; if (v.x > 0) v.x = -Math.abs(v.x) * 0.45; }
          if (p.z < minZ) { p.z = minZ; if (v.z < 0) v.z = Math.abs(v.z) * 0.45; }
        } else if (p.y > 0.0) {
          const minX = -trayW / 2 + dieR;
          const maxX = trayW / 2 - dieR;
          const maxZ = trayZ + trayD / 2 - dieR;
          if (p.x < minX) { p.x = minX; if (v.x < 0) v.x = Math.abs(v.x) * 0.4; }
          else if (p.x > maxX) { p.x = maxX; if (v.x > 0) v.x = -Math.abs(v.x) * 0.4; }
          if (p.z > maxZ) { p.z = maxZ; if (v.z > 0) v.z = -Math.abs(v.z) * 0.4; }
          // 托盘地板防下坠
          if (p.y < 0.28 + 0.18) {
            p.y = 0.28 + 0.18;
            if (v.y < 0) v.y = Math.abs(v.y) * 0.2;
          }
          // 托盘翼墙防后退穿出塔两侧
          if (p.z < shaftFrontZ + 0.1 + dieR && Math.abs(p.x) > shaftW / 2 - 0.1) {
            p.z = shaftFrontZ + 0.1 + dieR;
            if (v.z < 0) v.z = Math.abs(v.z) * 0.4;
          }
        }
      }
      physicsAccum -= FIXED_STEP;
      subSteps++;
    }
    const interpAlpha = Math.max(0, Math.min(1, physicsAccum / FIXED_STEP));

    // 速度钳制：spawn 重叠等极端情况下防求解器爆炸性弹飞（穿透薄墙的元凶）
    for (const d of activeDice) {
      const v = d.body.velocity;
      const sp = v.length();
      if (sp > 12) v.scale(12 / sp, v);
      const w = d.body.angularVelocity;
      const wsp = w.length();
      if (wsp > 26) w.scale(26 / wsp, w);
      // 出塔入托盘首次触地：随机横向冲量散布落点，防止骰子集中堆叠到溢出墙顶
      if (!d.scattered && d.body.position.z > 0.4 && d.body.position.y < 1.6) {
        d.scattered = true;
        const m = d.body.mass;
        d.body.applyImpulse(new CANNON.Vec3((Math.random() - 0.5) * 5.5 * m, 1.1 * m, (Math.random() - 0.5) * 2.2 * m));
      }
    }

    let stateChanged = false;
    for (const d of activeDice) {
      _interpTargetPos.set(d.body.position.x, d.body.position.y, d.body.position.z);
      _interpTargetQuat.set(d.body.quaternion.x, d.body.quaternion.y, d.body.quaternion.z, d.body.quaternion.w);
      d.mesh.position.lerpVectors(d.prevPos, _interpTargetPos, interpAlpha);
      d.mesh.quaternion.slerpQuaternions(d.prevQuat, _interpTargetQuat, interpAlpha);

      const pos = d.body.position;
      const speed = d.body.velocity.length();
      const angSpeed = d.body.angularVelocity.length();
      const inTower = pos.z < (shaftZ + shaftD / 2 + 0.35) && pos.y > 0.95;

      if (inTower) {
        d.towerTime += dt;
        if (speed < 0.45) d.stuckTimer += dt;
        else d.stuckTimer = Math.max(0, d.stuckTimer - dt * 2);

        // 一级防卡：塔内停滞 2.2s 轻推
        if (d.stuckTimer > 2.2) {
          const m = d.body.mass;
          d.body.wakeUp();
          d.body.applyImpulse(new CANNON.Vec3((Math.random() - 0.5) * 3.5 * m, -2.5 * m, 3.8 * m));
          d.body.angularVelocity.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
          d.stuckTimer = 0;
        }
        // 二级防卡：塔内 6.5s 强制传送出口
        if (d.towerTime > 6.5) {
          d.body.wakeUp();
          d.body.position.set((Math.random() - 0.5) * 2.2, 1.35, shaftZ + shaftD / 2 + 0.75);
          d.body.velocity.set((Math.random() - 0.5) * 1.5, -1.2, 6.2 + Math.random() * 1.8);
          d.body.angularVelocity.set((Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10, (Math.random() - 0.5) * 10);
          d.towerTime = 0;
          d.stuckTimer = 0;
        }
      } else {
        d.stuckTimer = 0;
        // 出界回收兜底：挤压/穿透漏出的骰子传送回托盘上空重新落下，一颗不丢。
        // 塔区（z<-1.65）贴地且超出塔身宽度也视为漏出（对应「塔左侧地上出现骰子」）
        const towerZoneLeak = pos.z < -1.65 && pos.y < 1.0 && Math.abs(pos.x) > 3.2;
        if (pos.y < -2 || Math.abs(pos.x) > 5.6 || pos.z < -6.4 || pos.z > 6.8 || towerZoneLeak) {
          d.body.position.set((Math.random() - 0.5) * 3, 3.5, trayZ);
          d.body.velocity.set((Math.random() - 0.5) * 1.5, -1, (Math.random() - 0.5) * 1.5);
          d.body.angularVelocity.set((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
          d.settled = false;
          d.settleTimer = 0;
        }
        if (!d.settled) {
          if (speed < 0.18 && angSpeed < 0.24) {
            d.settleTimer += rawDt;
            if (d.settleTimer >= 0.16) {
              d.settled = true;
              const res = readDieValue(d);
              d.value = res.display;
              d.numericValue = res.numeric;
              stateChanged = true;
            }
          } else {
            d.settleTimer = 0;
          }
        } else if (speed > 0.45 || angSpeed > 0.55) {
          d.settled = false;
          d.settleTimer = 0;
          stateChanged = true;
        }
      }
    }

    if (stateChanged) updateResultsUI();

    if (bulletTime && bulletTime.phase === 'slow' && !bulletTime.isPreview && bulletTime.targetDice.length > 0 && bulletTime.targetDice.every((td) => td.settled)) {
      const confirmed = evaluateTargetDice(bulletTime.targetDice, true);
      if (confirmed && !bulletTime.fxFired) {
        bulletTime.fxFired = true;
        bulletTime.info = confirmed;
        if (bulletTime.rollId == null || !triggeredRollIds.has(bulletTime.rollId)) {
          if (bulletTime.rollId != null) triggeredRollIds.add(bulletTime.rollId);
          triggerCritFeedback(confirmed, bulletTime.focusPos);
        }
        currentTimeScale = Math.max(currentTimeScale, 0.78);
        bulletTime.phase = 'hold';
        bulletTime.elapsed = 0;
      } else if (!confirmed) {
        abortBulletTimeToRestore();
      }
    }

    if (camAnim && !bulletTime) {
      camAnim.t = Math.min(1, camAnim.t + rawDt * 2.8);
      const ease = 1 - Math.pow(1 - camAnim.t, 3);
      camera.position.lerpVectors(camAnim.startPos, camAnim.endPos, ease);
      controls.target.lerpVectors(camAnim.startTarget, camAnim.endTarget, ease);
      if (camAnim.t >= 1) camAnim = null;
    }

    controls.update();

    if (ringAnim) {
      ringAnim.t += rawDt;
      const k = Math.min(1, ringAnim.t / ringAnim.dur);
      const ease = 1 - Math.pow(1 - k, 3);
      const sc = 0.35 + (ringAnim.maxScale - 0.35) * ease;
      shockRingMesh.scale.set(sc, sc, 1);
      shockRingMat.opacity = Math.max(0, (1 - k) * 0.9);
      if (k >= 1) {
        shockRingMesh.visible = false;
        ringAnim = null;
      }
    }

    if (fxLightAnim) {
      fxLightAnim.t += rawDt;
      const k = Math.min(1, fxLightAnim.t / fxLightAnim.dur);
      fxLight.intensity = fxLightAnim.peak * Math.pow(1 - k, 1.8);
      if (k >= 1) {
        fxLight.intensity = 0;
        fxLightAnim = null;
      }
    }

    if (cameraShakeTime > 0) {
      cameraShakeTime = Math.max(0, cameraShakeTime - rawDt);
      const mag = cameraShakeTime * 0.45;
      camera.position.x += (Math.random() - 0.5) * mag;
      camera.position.y += (Math.random() - 0.5) * mag;
    }

    renderer.render(scene, camera);
    updateFxCanvas(rawDt);
  }

  function setActive(v) {
    if (v && !active) {
      active = true;
      lastTime = performance.now();
      if (!rafId) rafId = requestAnimationFrame(animate);
    } else if (!v && active) {
      active = false;
    }
  }

  /* ---------------- 布局 / 画布宿主切换（经典骰盘复用同一引擎） ---------------- */
  let towerCamSaved = null;
  function setTrayOnlyLayout(v) {
    const next = !!v;
    if (next === trayOnly) return;
    cancelBulletTime(false);
    clearFxVisuals();
    trayOnly = next;
    for (const m of towerParts) m.visible = !trayOnly;
    for (const m of trayParts) m.visible = true;
    if (trayOnly) {
      // 经典布局固定托盘视角；骰塔视角先记下，切回时恢复（不写入持久化）
      if (currentCam !== 'tray') towerCamSaved = currentCam;
      moveCameraTo('tray');
    } else {
      moveCameraTo(towerCamSaved && CAMERA_PRESETS[towerCamSaved] ? towerCamSaved : 'standard');
    }
  }

  function setCanvasHost(el) {
    if (!el || el === canvasHost) return;
    cancelBulletTime(false);
    clearFxVisuals();
    canvasHost = el;
    el.appendChild(renderer.domElement);
    ro.disconnect();
    ro.observe(el);
    fitViewport();
    mountFxLayer();
  }

  // 初始渲染一帧，避免首切到骰塔时空白闪烁
  renderer.render(scene, camera);

  renderDock();
  renderHistory();
  updateResultsUI();

  return {
    setActive,
    setTrayOnlyLayout,
    setCanvasHost,
    rollExternal,
    clearTrayAll: () => { if (externalWaiter) { clearTimeout(externalWaiter.timer); externalWaiter = null; } clearTray(false); },
    previewEffect,
    diceCount: () => activeDice.length + pendingDropCount,
    _stressLeftWall: () => {
      clearTray(false);
      const types = ['D4','D6','D8','D10','D12','D20','D100','D10','D20','D6','D12','D8'];
      currentRollId = ++rollCounter;
      types.forEach((t, i) => {
        const d = spawnDie(t, i, currentRollId);
        if (d) {
          d.body.position.set(-1.55 + (i % 3) * 0.12, 8.8 - (i % 4) * 1.4, shaftZ + (Math.random() - 0.5) * 1.8);
          d.body.velocity.set(-11.5, -5.5, (Math.random() - 0.5) * 3.0);
          d.body.angularVelocity.set(-18, 12, 22);
        }
      });
      return activeDice.length;
    },
    debug: () => {
      const proj = (v) => {
        const p = v.clone().project(camera);
        return { x: +(((p.x + 1) / 2) * canvasHost.clientWidth).toFixed(0), y: +(((1 - p.y) / 2) * canvasHost.clientHeight).toFixed(0) };
      };
      return {
        trayOnly, currentCam, towerCamSaved,
        camPos: camera.position.toArray().map((n) => +n.toFixed(1)),
        camTarget: controls.target.toArray().map((n) => +n.toFixed(1)),
        camAnim: camAnim ? { t: +camAnim.t.toFixed(2), end: camAnim.endPos.toArray().map((n) => +n.toFixed(1)) } : null,
        activeDice: activeDice.length, pending: pendingDropCount,
        timeScale: +currentTimeScale.toFixed(3),
        bulletTime: bulletTime ? { phase: bulletTime.phase, fxFired: bulletTime.fxFired, aborted: bulletTime.aborted, isPreview: bulletTime.isPreview } : null,
        dicePos: activeDice.map((d) => ({ x: +d.body.position.x.toFixed(1), y: +d.body.position.y.toFixed(1), z: +d.body.position.z.toFixed(1) })),
        diceMesh: activeDice.map((d) => ({
          type: d.type,
          visible: d.mesh.visible,
          pos: [+d.mesh.position.x.toFixed(2), +d.mesh.position.y.toFixed(2), +d.mesh.position.z.toFixed(2)],
          quat: [+d.mesh.quaternion.x.toFixed(3), +d.mesh.quaternion.y.toFixed(3), +d.mesh.quaternion.z.toFixed(3), +d.mesh.quaternion.w.toFixed(3)],
          finite: Number.isFinite(d.mesh.position.x) && Number.isFinite(d.mesh.position.y) && Number.isFinite(d.mesh.position.z) && Number.isFinite(d.mesh.quaternion.x) && Number.isFinite(d.mesh.quaternion.y) && Number.isFinite(d.mesh.quaternion.z) && Number.isFinite(d.mesh.quaternion.w),
        })),
        towerVisible: towerParts.length ? towerParts[0].visible : null,
        canvasW: canvasHost.clientWidth, canvasH: canvasHost.clientHeight,
        funnelTop: proj(new THREE.Vector3(0, shaftH + 1.0, shaftZ)),
        trayFront: proj(new THREE.Vector3(0, 0, trayZ + trayD / 2)),
      };
    },
  };
}

function __tb_setTrayOnly(v) {
  if (!inited || !towerCtx) return;
  towerCtx.setTrayOnlyLayout(!!v);
}

function __tb_setCanvasHost(el) {
  if (!inited || !towerCtx) return;
  towerCtx.setCanvasHost(el);
}

function __tb_rollExternal(specs) {
  if (!inited || !towerCtx) return Promise.resolve([]);
  return towerCtx.rollExternal(specs);
}

function __tb_clearTrayAll() {
  if (!inited || !towerCtx) return;
  towerCtx.clearTrayAll();
}

function __tb_diceCount() {
  if (!inited || !towerCtx) return 0;
  return towerCtx.diceCount();
}

function __tb_debugInfo() {
  if (!inited || !towerCtx) return null;
  return towerCtx.debug();
}

function __tb_previewEffect(kind) {
  if (!inited || !towerCtx) return null;
  return towerCtx.previewEffect(kind);
}

window.__TB_EXPORTS__ = {
  initTower: __tb_initTower, setTowerActive: __tb_setTowerActive, setTrayOnly: __tb_setTrayOnly,
  setCanvasHost: __tb_setCanvasHost, rollExternal: __tb_rollExternal, clearTrayAll: __tb_clearTrayAll,
  diceCount: __tb_diceCount, debugInfo: __tb_debugInfo, previewEffect: __tb_previewEffect,
  _stressLeftWall: () => towerCtx && towerCtx._stressLeftWall ? towerCtx._stressLeftWall() : 0,
};
})(__TB_THREE, po, __TB_CANNON);
return cu(tv);})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
