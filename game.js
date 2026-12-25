(()=>{var pu=0,wc=1,mu=2;var ih=1,Qo=2,Fn=3,ti=0,Fe=1,Ve=2,Kn=0,ns=1,Ec=2,Tc=3,Ac=4,gu=5,yi=100,xu=101,_u=102,Rc=103,Cc=104,yu=200,vu=201,Mu=202,bu=203,ao=204,oo=205,Su=206,wu=207,Eu=208,Tu=209,Au=210,Ru=211,Cu=212,Pu=213,Iu=214,Lu=0,Du=1,Nu=2,Mr=3,Uu=4,Ou=5,Fu=6,ku=7,tc=0,zu=1,Bu=2,jn=0,Hu=1,Vu=2,Gu=3,na=4,Wu=5,Xu=6,qu=7;var sh=300,rs=301,as=302,co=303,lo=304,ia=306,Rs=1e3,pn=1001,ho=1002,Te=1003,Pc=1004;var gs=1005;var qe=1006,Sa=1007;var Mi=1008;var Qn=1009,Yu=1010,$u=1011,ec=1012,rh=1013,Jn=1014,wn=1015,Cs=1016,ah=1017,oh=1018,bi=1020,Zu=1021,mn=1023,Ju=1024,Ku=1025,Si=1026,os=1027,ch=1028,lh=1029,ju=1030,hh=1031,uh=1033,wa=33776,Ea=33777,Ta=33778,Aa=33779,Ic=35840,Lc=35841,Dc=35842,Nc=35843,dh=36196,Uc=37492,Oc=37496,Fc=37808,kc=37809,zc=37810,Bc=37811,Hc=37812,Vc=37813,Gc=37814,Wc=37815,Xc=37816,qc=37817,Yc=37818,$c=37819,Zc=37820,Jc=37821,Ra=36492,Kc=36494,jc=36495,Qu=36283,Qc=36284,tl=36285,el=36286;var br=2300,Sr=2301,Ca=2302,nl=2400,il=2401,sl=2402;var td=3200,ed=3201,fh=0,nd=1,Zn="",Ae="srgb",si="srgb-linear",nc="display-p3",sa="display-p3-linear",wr="linear",re="srgb",Er="rec709",Tr="p3";var Ui=7680;var rl=519,id=512,sd=513,rd=514,ph=515,ad=516,od=517,cd=518,ld=519,al=35044;var ol="300 es",uo=1035,zn=2e3,Ar=2001,ei=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ue=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pa=Math.PI/180,fo=180/Math.PI;function us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ue[i&255]+Ue[i>>8&255]+Ue[i>>16&255]+Ue[i>>24&255]+"-"+Ue[t&255]+Ue[t>>8&255]+"-"+Ue[t>>16&15|64]+Ue[t>>24&255]+"-"+Ue[e&63|128]+Ue[e>>8&255]+"-"+Ue[e>>16&255]+Ue[e>>24&255]+Ue[n&255]+Ue[n>>8&255]+Ue[n>>16&255]+Ue[n>>24&255]).toLowerCase()}function Re(i,t,e){return Math.max(t,Math.min(e,i))}function hd(i,t){return(i%t+t)%t}function Ia(i,t,e){return(1-e)*i+e*t}function cl(i){return(i&i-1)===0&&i!==0}function po(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var pt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ot=class i{constructor(t,e,n,s,r,a,o,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l)}set(t,e,n,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],y=s[1],x=s[4],v=s[7],P=s[2],T=s[5],R=s[8];return r[0]=a*_+o*y+c*P,r[3]=a*m+o*x+c*T,r[6]=a*p+o*v+c*R,r[1]=l*_+h*y+u*P,r[4]=l*m+h*x+u*T,r[7]=l*p+h*v+u*R,r[2]=d*_+f*y+g*P,r[5]=d*m+f*x+g*T,r[8]=d*p+f*v+g*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*l-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(La.makeScale(t,e)),this}rotate(t){return this.premultiply(La.makeRotation(-t)),this}translate(t,e){return this.premultiply(La.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},La=new Ot;function mh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){let i=Ps("canvas");return i.style.display="block",i}var ll={};function dd(i){i in ll||(ll[i]=!0,console.warn(i))}var hl=new Ot().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ul=new Ot().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Zs={[si]:{transfer:wr,primaries:Er,toReference:i=>i,fromReference:i=>i},[Ae]:{transfer:re,primaries:Er,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[sa]:{transfer:wr,primaries:Tr,toReference:i=>i.applyMatrix3(ul),fromReference:i=>i.applyMatrix3(hl)},[nc]:{transfer:re,primaries:Tr,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ul),fromReference:i=>i.applyMatrix3(hl).convertLinearToSRGB()}},fd=new Set([si,sa]),te={enabled:!0,_workingColorSpace:si,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!fd.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Zs[t].toReference,s=Zs[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Zs[i].primaries},getTransfer:function(i){return i===Zn?wr:Zs[i].transfer}};function is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Da(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oi,Rr=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Oi===void 0&&(Oi=Ps("canvas")),Oi.width=t.width,Oi.height=t.height;let n=Oi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Oi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ps("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(is(e[n]/255)*255):e[n]=is(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pd=0,Cr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=us(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Na(s[a].image)):r.push(Na(s[a]))}else r=Na(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Na(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Rr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var md=0,Ge=class i extends ei{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=pn,s=pn,r=qe,a=Mi,o=mn,c=Qn,l=i.DEFAULT_ANISOTROPY,h=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=us(),this.name="",this.source=new Cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rs:t.x=t.x-Math.floor(t.x);break;case pn:t.x=t.x<0?0:1;break;case ho:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rs:t.y=t.y-Math.floor(t.y);break;case pn:t.y=t.y<0?0:1;break;case ho:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=sh;Ge.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],_=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(l+1)/2,v=(f+1)/2,P=(p+1)/2,T=(h+d)/4,R=(u+_)/4,U=(g+m)/4;return x>v&&x>P?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=T/n,r=R/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=U/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=R/r,s=U/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((l+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},mo=class extends ei{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},n);let r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Cr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends mo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Pr=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var go=class extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Te,this.minFilter=Te,this.wrapR=pn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],l=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||c!==d||l!==f||h!==g){let m=1-o,p=c*d+l*f+h*g+u*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let P=Math.sqrt(x),T=Math.atan2(P,p*y);m=Math.sin(m*T)/P,o=Math.sin(o*T)/P}let v=o*y;if(c=c*m+d*v,l=l*m+f*v,h=h*m+g*v,u=u*m+_*v,m===1-o){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],l=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+c*f-l*d,t[e+1]=c*g+h*d+l*u-o*f,t[e+2]=l*g+h*f+o*d-c*u,t[e+3]=h*g-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(s/2),u=o(r/2),d=c(n/2),f=c(s/2),g=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-s*o,this._w=a*h-n*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(dl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(dl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ua.copy(this).projectOnVector(t),this.sub(Ua)}reflect(t){return this.sub(Ua.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ua=new N,dl=new ni,Hn=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Js.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Js.copy(n.boundingBox)),Js.applyMatrix4(t.matrixWorld),this.union(Js)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_s),Ks.subVectors(this.max,_s),Fi.subVectors(t.a,_s),ki.subVectors(t.b,_s),zi.subVectors(t.c,_s),Gn.subVectors(ki,Fi),Wn.subVectors(zi,ki),di.subVectors(Fi,zi);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-di.z,di.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,di.z,0,-di.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-di.y,di.x,0];return!Oa(e,Fi,ki,zi,Ks)||(e=[1,0,0,0,1,0,0,0,1],!Oa(e,Fi,ki,zi,Ks))?!1:(js.crossVectors(Gn,Wn),e=[js.x,js.y,js.z],Oa(e,Fi,ki,zi,Ks))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ln=[new N,new N,new N,new N,new N,new N,new N,new N],un=new N,Js=new Hn,Fi=new N,ki=new N,zi=new N,Gn=new N,Wn=new N,di=new N,_s=new N,Ks=new N,js=new N,fi=new N;function Oa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fi.fromArray(i,r);let o=s.x*Math.abs(fi.x)+s.y*Math.abs(fi.y)+s.z*Math.abs(fi.z),c=t.dot(fi),l=e.dot(fi),h=n.dot(fi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var gd=new Hn,ys=new N,Fa=new N,wi=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):gd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ys.subVectors(t,this.center);let e=ys.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ys,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ys.copy(t.center).add(Fa)),this.expandByPoint(ys.copy(t.center).sub(Fa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Dn=new N,ka=new N,Qs=new N,Xn=new N,za=new N,tr=new N,Ba=new N,xo=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ka.copy(t).add(e).multiplyScalar(.5),Qs.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(ka);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Qs),o=Xn.dot(this.direction),c=-Xn.dot(Qs),l=Xn.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*c-o,d=a*o-c,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ka).addScaledVector(Qs,d),f}intersectSphere(t,e){Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){za.subVectors(e,t),tr.subVectors(n,t),Ba.crossVectors(za,tr);let a=this.direction.dot(Ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,t);let c=o*this.direction.dot(tr.crossVectors(Xn,tr));if(c<0)return null;let l=o*this.direction.dot(za.cross(Xn));if(l<0||c+l>a)return null;let h=-o*Xn.dot(Ba);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class i{constructor(t,e,n,s,r,a,o,c,l,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,_,m)}set(t,e,n,s,r,a,o,c,l,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=g+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,g=l*h,_=l*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=c*h,e[4]=g*l-f,e[8]=d*l+_,e[1]=c*u,e[5]=_*l+d,e[9]=f*l-g,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*c,f=a*l,g=o*c,_=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(xd,t,_d)}lookAt(t,e,n){let s=this.elements;return Je.subVectors(t,e),Je.lengthSq()===0&&(Je.z=1),Je.normalize(),qn.crossVectors(n,Je),qn.lengthSq()===0&&(Math.abs(n.z)===1?Je.x+=1e-4:Je.z+=1e-4,Je.normalize(),qn.crossVectors(n,Je)),qn.normalize(),er.crossVectors(Je,qn),s[0]=qn.x,s[4]=er.x,s[8]=Je.x,s[1]=qn.y,s[5]=er.y,s[9]=Je.y,s[2]=qn.z,s[6]=er.z,s[10]=Je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],y=n[3],x=n[7],v=n[11],P=n[15],T=s[0],R=s[4],U=s[8],J=s[12],M=s[1],I=s[5],it=s[9],at=s[13],b=s[2],z=s[6],H=s[10],A=s[14],E=s[3],L=s[7],D=s[11],V=s[15];return r[0]=a*T+o*M+c*b+l*E,r[4]=a*R+o*I+c*z+l*L,r[8]=a*U+o*it+c*H+l*D,r[12]=a*J+o*at+c*A+l*V,r[1]=h*T+u*M+d*b+f*E,r[5]=h*R+u*I+d*z+f*L,r[9]=h*U+u*it+d*H+f*D,r[13]=h*J+u*at+d*A+f*V,r[2]=g*T+_*M+m*b+p*E,r[6]=g*R+_*I+m*z+p*L,r[10]=g*U+_*it+m*H+p*D,r[14]=g*J+_*at+m*A+p*V,r[3]=y*T+x*M+v*b+P*E,r[7]=y*R+x*I+v*z+P*L,r[11]=y*U+x*it+v*H+P*D,r[15]=y*J+x*at+v*A+P*V,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*o*d+n*l*d+s*o*f-n*c*f)+_*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+m*(+e*l*u-e*o*f-r*a*u+n*a*f+r*o*h-n*l*h)+p*(-s*o*h-e*c*u+e*o*d+s*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],y=u*m*l-_*d*l+_*c*f-o*m*f-u*c*p+o*d*p,x=g*d*l-h*m*l-g*c*f+a*m*f+h*c*p-a*d*p,v=h*_*l-g*u*l+g*o*f-a*_*f-h*o*p+a*u*p,P=g*u*c-h*_*c-g*o*d+a*_*d+h*o*m-a*u*m,T=e*y+n*x+s*v+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/T;return t[0]=y*R,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*R,t[2]=(o*m*r-_*c*r+_*s*l-n*m*l-o*s*p+n*c*p)*R,t[3]=(u*c*r-o*d*r-u*s*l+n*d*l+o*s*f-n*c*f)*R,t[4]=x*R,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*R,t[6]=(g*c*r-a*m*r-g*s*l+e*m*l+a*s*p-e*c*p)*R,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*f+e*c*f)*R,t[8]=v*R,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*R,t[10]=(a*_*r-g*o*r+g*n*l-e*_*l-a*n*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*f-e*o*f)*R,t[12]=P*R,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*_*s-g*n*c+e*_*c+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*c-e*u*c-a*n*d+e*o*d)*R,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+n,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,y=c*l,x=c*h,v=c*u,P=n.x,T=n.y,R=n.z;return s[0]=(1-(_+p))*P,s[1]=(f+v)*P,s[2]=(g-x)*P,s[3]=0,s[4]=(f-v)*T,s[5]=(1-(d+p))*T,s[6]=(m+y)*T,s[7]=0,s[8]=(g+x)*R,s[9]=(m-y)*R,s[10]=(1-(d+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Bi.set(s[0],s[1],s[2]).length(),a=Bi.set(s[4],s[5],s[6]).length(),o=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],dn.copy(this);let l=1/r,h=1/a,u=1/o;return dn.elements[0]*=l,dn.elements[1]*=l,dn.elements[2]*=l,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,e.setFromRotationMatrix(dn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=zn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(o===zn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ar)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zn){let c=this.elements,l=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*l,f=(n+s)*h,g,_;if(o===zn)g=(a+r)*u,_=-2*u;else if(o===Ar)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bi=new N,dn=new ee,xd=new N(0,0,0),_d=new N(1,1,1),qn=new N,er=new N,Je=new N,fl=new ee,pl=new ni,En=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pl.setFromEuler(this),this.setFromQuaternion(pl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},yd=0,ml=new N,Hi=new ni,Nn=new ee,nr=new N,vs=new N,vd=new N,Md=new ni,gl=new N(1,0,0),xl=new N(0,1,0),_l=new N(0,0,1),bd={type:"added"},Sd={type:"removed"},Ha={type:"childadded",child:null},Va={type:"childremoved",child:null},Ce=class i extends ei{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new En,n=new ni,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Ot}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(t,e){return Hi.setFromAxisAngle(t,e),this.quaternion.premultiply(Hi),this}rotateX(t){return this.rotateOnAxis(gl,t)}rotateY(t){return this.rotateOnAxis(xl,t)}rotateZ(t){return this.rotateOnAxis(_l,t)}translateOnAxis(t,e){return ml.copy(t).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gl,t)}translateY(t){return this.translateOnAxis(xl,t)}translateZ(t){return this.translateOnAxis(_l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nr.copy(t):nr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(vs,nr,this.up):Nn.lookAt(nr,vs,this.up),this.quaternion.setFromRotationMatrix(Nn),s&&(Nn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Hi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(bd),Ha.child=t,this.dispatchEvent(Ha),Ha.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Sd),Va.child=t,this.dispatchEvent(Va),Va.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Nn),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,t,vd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vs,Md,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Ce.DEFAULT_UP=new N(0,1,0);Ce.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ce.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var fn=new N,Un=new N,Ga=new N,On=new N,Vi=new N,Gi=new N,yl=new N,Wa=new N,Xa=new N,qa=new N,ji=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),fn.subVectors(t,e),s.cross(fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){fn.subVectors(s,e),Un.subVectors(n,e),Ga.subVectors(t,e);let a=fn.dot(fn),o=fn.dot(Un),c=fn.dot(Ga),l=Un.dot(Un),h=Un.dot(Ga),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,g=(a*h-o*c)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,On)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,On.x),c.addScaledVector(a,On.y),c.addScaledVector(o,On.z),c)}static isFrontFacing(t,e,n,s){return fn.subVectors(n,e),Un.subVectors(t,e),fn.cross(Un).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),fn.cross(Un).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vi.subVectors(s,n),Gi.subVectors(r,n),Wa.subVectors(t,n);let c=Vi.dot(Wa),l=Gi.dot(Wa);if(c<=0&&l<=0)return e.copy(n);Xa.subVectors(t,s);let h=Vi.dot(Xa),u=Gi.dot(Xa);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(Vi,a);qa.subVectors(t,r);let f=Vi.dot(qa),g=Gi.dot(qa);if(g>=0&&f<=g)return e.copy(r);let _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),e.copy(n).addScaledVector(Gi,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return yl.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(yl,o);let p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Vi,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yn={h:0,s:0,l:0},ir={h:0,s:0,l:0};function Ya(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var It=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ae){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=n,te.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=te.workingColorSpace){if(t=hd(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ya(a,r,t+1/3),this.g=Ya(a,r,t),this.b=Ya(a,r,t-1/3)}return te.toWorkingColorSpace(this,s),this}setStyle(t,e=Ae){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ae){let n=gh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=Da(t.r),this.g=Da(t.g),this.b=Da(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ae){return te.fromWorkingColorSpace(Oe.copy(this),t),Math.round(Re(Oe.r*255,0,255))*65536+Math.round(Re(Oe.g*255,0,255))*256+Math.round(Re(Oe.b*255,0,255))}getHexString(t=Ae){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.fromWorkingColorSpace(Oe.copy(this),e);let n=Oe.r,s=Oe.g,r=Oe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ae){te.fromWorkingColorSpace(Oe.copy(this),t);let e=Oe.r,n=Oe.g,s=Oe.b;return t!==Ae?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Yn),this.setHSL(Yn.h+t,Yn.s+e,Yn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yn),t.getHSL(ir);let n=Ia(Yn.h,ir.h,e),s=Ia(Yn.s,ir.s,e),r=Ia(Yn.l,ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Oe=new It;It.NAMES=gh;var wd=0,Ei=class extends ei{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=us(),this.name="",this.type="Material",this.blending=ns,this.side=ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ao,this.blendDst=oo,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new It(0,0,0),this.blendAlpha=0,this.depthFunc=Mr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ui,this.stencilZFail=Ui,this.stencilZPass=Ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ao&&(n.blendSrc=this.blendSrc),this.blendDst!==oo&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Mr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ke=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new N,sr=new pt,je=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=al,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return dd("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)sr.fromBufferAttribute(this,e),sr.applyMatrix3(t),this.setXY(e,sr.x,sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array),r=Xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==al&&(t.usage=this.usage),t}};var Lr=class extends je{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Dr=class extends je{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Dt=class extends je{constructor(t,e,n){super(new Float32Array(t),e,n)}},Ed=0,nn=new ee,$a=new Ce,Wi=new N,Ke=new Hn,Ms=new Hn,Me=new N,xe=class i extends ei{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ed++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mh(t)?Dr:Lr)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return $a.lookAt(t),$a.updateMatrix(),this.applyMatrix4($a.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Dt(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ke.setFromBufferAttribute(r),this.morphTargetsRelative?(Me.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Me),Me.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Me)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ms.setFromBufferAttribute(o),this.morphTargetsRelative?(Me.addVectors(Ke.min,Ms.min),Ke.expandByPoint(Me),Me.addVectors(Ke.max,Ms.max),Ke.expandByPoint(Me)):(Ke.expandByPoint(Ms.min),Ke.expandByPoint(Ms.max))}Ke.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Me.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Me.fromBufferAttribute(o,l),c&&(Wi.fromBufferAttribute(t,l),Me.add(Wi)),s=Math.max(s,n.distanceToSquared(Me))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new je(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let U=0;U<n.count;U++)o[U]=new N,c[U]=new N;let l=new N,h=new N,u=new N,d=new pt,f=new pt,g=new pt,_=new N,m=new N;function p(U,J,M){l.fromBufferAttribute(n,U),h.fromBufferAttribute(n,J),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,U),f.fromBufferAttribute(r,J),g.fromBufferAttribute(r,M),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(I),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(I),o[U].add(_),o[J].add(_),o[M].add(_),c[U].add(m),c[J].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let U=0,J=y.length;U<J;++U){let M=y[U],I=M.start,it=M.count;for(let at=I,b=I+it;at<b;at+=3)p(t.getX(at+0),t.getX(at+1),t.getX(at+2))}let x=new N,v=new N,P=new N,T=new N;function R(U){P.fromBufferAttribute(s,U),T.copy(P);let J=o[U];x.copy(J),x.sub(P.multiplyScalar(P.dot(J))).normalize(),v.crossVectors(T,J);let I=v.dot(c[U])<0?-1:1;a.setXYZW(U,x.x,x.y,x.z,I)}for(let U=0,J=y.length;U<J;++U){let M=y[U],I=M.start,it=M.count;for(let at=I,b=I+it;at<b;at+=3)R(t.getX(at+0)),R(t.getX(at+1)),R(t.getX(at+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new je(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,m),o.add(h),c.add(h),l.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Me.fromBufferAttribute(t,e),Me.normalize(),t.setXYZ(e,Me.x,Me.y,Me.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new je(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},vl=new ee,pi=new xo,rr=new wi,Ml=new N,Xi=new N,qi=new N,Yi=new N,Za=new N,ar=new N,or=new pt,cr=new pt,lr=new pt,bl=new N,Sl=new N,wl=new N,hr=new N,ur=new N,Rt=class extends Ce{constructor(t=new xe,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ar.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Za.fromBufferAttribute(u,t),a?ar.addScaledVector(Za,h):ar.addScaledVector(Za.sub(e),h))}e.add(ar)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),rr.copy(n.boundingSphere),rr.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(rr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(rr,Ml)===null||pi.origin.distanceToSquared(Ml)>(t.far-t.near)**2))&&(vl.copy(r).invert(),pi.copy(t.ray).applyMatrix4(vl),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,P=x;v<P;v+=3){let T=o.getX(v),R=o.getX(v+1),U=o.getX(v+2);s=dr(this,p,t,n,l,h,u,T,R,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=o.getX(m),x=o.getX(m+1),v=o.getX(m+2);s=dr(this,a,t,n,l,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let v=y,P=x;v<P;v+=3){let T=v,R=v+1,U=v+2;s=dr(this,p,t,n,l,h,u,T,R,U),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let y=m,x=m+1,v=m+2;s=dr(this,a,t,n,l,h,u,y,x,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Td(i,t,e,n,s,r,a,o){let c;if(t.side===Fe?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===ti,o),c===null)return null;ur.copy(o),ur.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(ur);return l<e.near||l>e.far?null:{distance:l,point:ur.clone(),object:i}}function dr(i,t,e,n,s,r,a,o,c,l){i.getVertexPosition(o,Xi),i.getVertexPosition(c,qi),i.getVertexPosition(l,Yi);let h=Td(i,t,e,n,Xi,qi,Yi,hr);if(h){s&&(or.fromBufferAttribute(s,o),cr.fromBufferAttribute(s,c),lr.fromBufferAttribute(s,l),h.uv=ji.getInterpolation(hr,Xi,qi,Yi,or,cr,lr,new pt)),r&&(or.fromBufferAttribute(r,o),cr.fromBufferAttribute(r,c),lr.fromBufferAttribute(r,l),h.uv1=ji.getInterpolation(hr,Xi,qi,Yi,or,cr,lr,new pt)),a&&(bl.fromBufferAttribute(a,o),Sl.fromBufferAttribute(a,c),wl.fromBufferAttribute(a,l),h.normal=ji.getInterpolation(hr,Xi,qi,Yi,bl,Sl,wl,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:c,c:l,normal:new N,materialIndex:0};ji.getNormal(Xi,qi,Yi,u.normal),h.face=u}return h}var gn=class i extends xe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Dt(l,3)),this.setAttribute("normal",new Dt(h,3)),this.setAttribute("uv",new Dt(u,2));function g(_,m,p,y,x,v,P,T,R,U,J){let M=v/R,I=P/U,it=v/2,at=P/2,b=T/2,z=R+1,H=U+1,A=0,E=0,L=new N;for(let D=0;D<H;D++){let V=D*I-at;for(let $=0;$<z;$++){let nt=$*M-it;L[_]=nt*y,L[m]=V*x,L[p]=b,l.push(L.x,L.y,L.z),L[_]=0,L[m]=0,L[p]=T>0?1:-1,h.push(L.x,L.y,L.z),u.push($/R),u.push(1-D/U),A+=1}}for(let D=0;D<U;D++)for(let V=0;V<R;V++){let $=d+V+z*D,nt=d+V+z*(D+1),F=d+(V+1)+z*(D+1),G=d+(V+1)+z*D;c.push($,nt,G),c.push(nt,F,G),E+=6}o.addGroup(f,E,J),f+=E,d+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function cs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){let t={};for(let e=0;e<i.length;e++){let n=cs(i[e]);for(let s in n)t[s]=n[s]}return t}function Ad(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xh(i){return i.getRenderTarget()===null?i.outputColorSpace:te.workingColorSpace}var Rd={clone:cs,merge:Be},Cd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cd,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=cs(t.uniforms),this.uniformsGroups=Ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Nr=class extends Ce{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},$n=new N,El=new pt,Tl=new pt,He=class extends Nr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(Pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$n.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($n.x,$n.y).multiplyScalar(-t/$n.z),$n.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($n.x,$n.y).multiplyScalar(-t/$n.z)}getViewSize(t,e){return this.getViewBounds(t,El,Tl),e.subVectors(Tl,El)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/l,s*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},$i=-90,Zi=1,_o=class extends Ce{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new He($i,Zi,t,e);s.layers=this.layers,this.add(s);let r=new He($i,Zi,t,e);r.layers=this.layers,this.add(r);let a=new He($i,Zi,t,e);a.layers=this.layers,this.add(a);let o=new He($i,Zi,t,e);o.layers=this.layers,this.add(o);let c=new He($i,Zi,t,e);c.layers=this.layers,this.add(c);let l=new He($i,Zi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ur=class extends Ge{constructor(t,e,n,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:rs,super(t,e,n,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},yo=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ur(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new gn(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:cs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Kn});r.uniforms.tEquirect.value=e;let a=new Rt(s,r),o=e.minFilter;return e.minFilter===Mi&&(e.minFilter=qe),new _o(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ja=new N,Id=new N,Ld=new Ot,kn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ja.subVectors(n,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ld.getNormalMatrix(t),s=this.coplanarPoint(Ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new wi,fr=new N,Is=class{constructor(t=new kn,e=new kn,n=new kn,s=new kn,r=new kn,a=new kn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],_=s[10],m=s[11],p=s[12],y=s[13],x=s[14],v=s[15];if(n[0].setComponents(c-r,d-l,m-f,v-p).normalize(),n[1].setComponents(c+r,d+l,m+f,v+p).normalize(),n[2].setComponents(c+a,d+h,m+g,v+y).normalize(),n[3].setComponents(c-a,d-h,m-g,v-y).normalize(),n[4].setComponents(c-o,d-u,m-_,v-x).normalize(),e===zn)n[5].setComponents(c+o,d+u,m+_,v+x).normalize();else if(e===Ar)n[5].setComponents(o,u,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(fr.x=s.normal.x>0?t.max.x:t.min.x,fr.y=s.normal.y>0?t.max.y:t.min.y,fr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(fr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _h(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Dd(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let u=l.array,d=l.usage,f=u.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,u,d),l.onUploadCallback();let _;if(u instanceof Float32Array)_=i.FLOAT;else if(u instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)_=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=i.SHORT;else if(u instanceof Uint32Array)_=i.UNSIGNED_INT;else if(u instanceof Int32Array)_=i.INT;else if(u instanceof Int8Array)_=i.BYTE;else if(u instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:g,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:f}}function r(l,h,u){let d=h.array,f=h._updateRange,g=h.updateRanges;if(i.bindBuffer(u,l),f.count===-1&&g.length===0&&i.bufferSubData(u,0,d),g.length!==0){for(let _=0,m=g.length;_<m;_++){let p=g[_];e?i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):i.bufferSubData(u,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):i.bufferSubData(u,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let d=n.get(l);(!d||d.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let u=n.get(l);if(u===void 0)n.set(l,s(l,h));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,l,h),u.version=l.version}}return{get:a,remove:o,update:c}}var Tn=class i extends xe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let x=0;x<l;x++){let v=x*u-r;g.push(v,-y,0),_.push(0,0,1),m.push(x/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){let x=y+l*p,v=y+l*(p+1),P=y+1+l*(p+1),T=y+1+l*p;f.push(x,v,T),f.push(v,P,T)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ud=`#ifdef USE_ALPHAHASH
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
#endif`,Od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bd=`#ifdef USE_AOMAP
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
#endif`,Hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vd=`#ifdef USE_BATCHING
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
#endif`,Gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Wd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yd=`#ifdef USE_IRIDESCENCE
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
#endif`,$d=`#ifdef USE_BUMPMAP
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
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,sf=`#define PI 3.141592653589793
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
} // validated`,rf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,af=`vec3 transformedNormal = objectNormal;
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
#endif`,of=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",df=`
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
}`,ff=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,pf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,mf=`#ifdef USE_ENVMAP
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
#endif`,gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xf=`#ifdef USE_ENVMAP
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
#endif`,_f=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Mf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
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
}`,Sf=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ef=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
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
#endif`,Rf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,Cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,If=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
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
#endif`,Nf=`struct PhysicalMaterial {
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
}`,Uf=`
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
#endif`,Of=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xf=`#if defined( USE_POINTS_UV )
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
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,$f=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jf=`#ifdef USE_MORPHNORMALS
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
#endif`,Kf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,jf=`#ifdef USE_MORPHTARGETS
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
#endif`,Qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sp=`#ifdef USE_NORMALMAP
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
#endif`,rp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,hp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vp=`float getShadowMask() {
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
}`,Mp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cp=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Np=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Op=`uniform sampler2D t2D;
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hp=`#include <common>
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
}`,Vp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,Gp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`uniform float scale;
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
}`,$p=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Kp=`#define LAMBERT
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
}`,jp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,tm=`#define MATCAP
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
}`,em=`#define NORMAL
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
}`,nm=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,im=`#define PHONG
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
}`,sm=`#define PHONG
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
}`,rm=`#define STANDARD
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
}`,am=`#define STANDARD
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
}`,om=`#define TOON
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
}`,cm=`#define TOON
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
}`,lm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,fm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:Nd,alphahash_pars_fragment:Ud,alphamap_fragment:Od,alphamap_pars_fragment:Fd,alphatest_fragment:kd,alphatest_pars_fragment:zd,aomap_fragment:Bd,aomap_pars_fragment:Hd,batching_pars_vertex:Vd,batching_vertex:Gd,begin_vertex:Wd,beginnormal_vertex:Xd,bsdfs:qd,iridescence_fragment:Yd,bumpmap_pars_fragment:$d,clipping_planes_fragment:Zd,clipping_planes_pars_fragment:Jd,clipping_planes_pars_vertex:Kd,clipping_planes_vertex:jd,color_fragment:Qd,color_pars_fragment:tf,color_pars_vertex:ef,color_vertex:nf,common:sf,cube_uv_reflection_fragment:rf,defaultnormal_vertex:af,displacementmap_pars_vertex:of,displacementmap_vertex:cf,emissivemap_fragment:lf,emissivemap_pars_fragment:hf,colorspace_fragment:uf,colorspace_pars_fragment:df,envmap_fragment:ff,envmap_common_pars_fragment:pf,envmap_pars_fragment:mf,envmap_pars_vertex:gf,envmap_physical_pars_fragment:Rf,envmap_vertex:xf,fog_vertex:_f,fog_pars_vertex:yf,fog_fragment:vf,fog_pars_fragment:Mf,gradientmap_pars_fragment:bf,lightmap_fragment:Sf,lightmap_pars_fragment:wf,lights_lambert_fragment:Ef,lights_lambert_pars_fragment:Tf,lights_pars_begin:Af,lights_toon_fragment:Cf,lights_toon_pars_fragment:Pf,lights_phong_fragment:If,lights_phong_pars_fragment:Lf,lights_physical_fragment:Df,lights_physical_pars_fragment:Nf,lights_fragment_begin:Uf,lights_fragment_maps:Of,lights_fragment_end:Ff,logdepthbuf_fragment:kf,logdepthbuf_pars_fragment:zf,logdepthbuf_pars_vertex:Bf,logdepthbuf_vertex:Hf,map_fragment:Vf,map_pars_fragment:Gf,map_particle_fragment:Wf,map_particle_pars_fragment:Xf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:Yf,morphinstance_vertex:$f,morphcolor_vertex:Zf,morphnormal_vertex:Jf,morphtarget_pars_vertex:Kf,morphtarget_vertex:jf,normal_fragment_begin:Qf,normal_fragment_maps:tp,normal_pars_fragment:ep,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:sp,clearcoat_normal_fragment_begin:rp,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:op,iridescence_pars_fragment:cp,opaque_fragment:lp,packing:hp,premultiplied_alpha_fragment:up,project_vertex:dp,dithering_fragment:fp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:_p,shadowmap_vertex:yp,shadowmask_pars_fragment:vp,skinbase_vertex:Mp,skinning_pars_vertex:bp,skinning_vertex:Sp,skinnormal_vertex:wp,specularmap_fragment:Ep,specularmap_pars_fragment:Tp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Rp,transmission_fragment:Cp,transmission_pars_fragment:Pp,uv_pars_fragment:Ip,uv_pars_vertex:Lp,uv_vertex:Dp,worldpos_vertex:Np,background_vert:Up,background_frag:Op,backgroundCube_vert:Fp,backgroundCube_frag:kp,cube_vert:zp,cube_frag:Bp,depth_vert:Hp,depth_frag:Vp,distanceRGBA_vert:Gp,distanceRGBA_frag:Wp,equirect_vert:Xp,equirect_frag:qp,linedashed_vert:Yp,linedashed_frag:$p,meshbasic_vert:Zp,meshbasic_frag:Jp,meshlambert_vert:Kp,meshlambert_frag:jp,meshmatcap_vert:Qp,meshmatcap_frag:tm,meshnormal_vert:em,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:sm,meshphysical_vert:rm,meshphysical_frag:am,meshtoon_vert:om,meshtoon_frag:cm,points_vert:lm,points_frag:hm,shadow_vert:um,shadow_frag:dm,sprite_vert:fm,sprite_frag:pm},dt={common:{diffuse:{value:new It(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new It(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new It(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new It(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Sn={basic:{uniforms:Be([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Be([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new It(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Be([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new It(0)},specular:{value:new It(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Be([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new It(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Be([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new It(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Be([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Be([dt.points,dt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Be([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Be([dt.common,dt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Be([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Be([dt.sprite,dt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Be([dt.common,dt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Be([dt.lights,dt.fog,{color:{value:new It(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Sn.physical={uniforms:Be([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new It(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new It(0)},specularColor:{value:new It(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var pr={r:0,b:0,g:0},gi=new En,mm=new ee;function gm(i,t,e,n,s,r,a){let o=new It(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function g(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?e:t).get(x)),x===null?_(o,c):x&&x.isColor&&(_(x,1),y=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?n.buffers.color.setClear(0,0,0,1,a):v==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||y)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),x&&(x.isCubeTexture||x.mapping===ia)?(h===void 0&&(h=new Rt(new gn(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:cs(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gi.copy(p.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(gi)),h.material.toneMapped=te.getTransfer(x.colorSpace)!==re,(u!==x||d!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Rt(new Tn(2,2),new sn({name:"BackgroundMaterial",uniforms:cs(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,l.material.toneMapped=te.getTransfer(x.colorSpace)!==re,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,f=i.toneMapping),l.layers.enableAll(),m.unshift(l,l.geometry,l.material,0,0,null))}function _(m,p){m.getRGB(pr,xh(i)),n.buffers.color.setClear(pr.r,pr.g,pr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),c=p,_(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(m){c=m,_(o,c)},render:g}}function xm(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},c=m(null),l=c,h=!1;function u(b,z,H,A,E){let L=!1;if(a){let D=_(A,H,z);l!==D&&(l=D,f(l.object)),L=p(b,A,H,E),L&&y(b,A,H,E)}else{let D=z.wireframe===!0;(l.geometry!==A.id||l.program!==H.id||l.wireframe!==D)&&(l.geometry=A.id,l.program=H.id,l.wireframe=D,L=!0)}E!==null&&e.update(E,i.ELEMENT_ARRAY_BUFFER),(L||h)&&(h=!1,U(b,z,H,A),E!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(E).buffer))}function d(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function f(b){return n.isWebGL2?i.bindVertexArray(b):r.bindVertexArrayOES(b)}function g(b){return n.isWebGL2?i.deleteVertexArray(b):r.deleteVertexArrayOES(b)}function _(b,z,H){let A=H.wireframe===!0,E=o[b.id];E===void 0&&(E={},o[b.id]=E);let L=E[z.id];L===void 0&&(L={},E[z.id]=L);let D=L[A];return D===void 0&&(D=m(d()),L[A]=D),D}function m(b){let z=[],H=[],A=[];for(let E=0;E<s;E++)z[E]=0,H[E]=0,A[E]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:H,attributeDivisors:A,object:b,attributes:{},index:null}}function p(b,z,H,A){let E=l.attributes,L=z.attributes,D=0,V=H.getAttributes();for(let $ in V)if(V[$].location>=0){let F=E[$],G=L[$];if(G===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(G=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(G=b.instanceColor)),F===void 0||F.attribute!==G||G&&F.data!==G.data)return!0;D++}return l.attributesNum!==D||l.index!==A}function y(b,z,H,A){let E={},L=z.attributes,D=0,V=H.getAttributes();for(let $ in V)if(V[$].location>=0){let F=L[$];F===void 0&&($==="instanceMatrix"&&b.instanceMatrix&&(F=b.instanceMatrix),$==="instanceColor"&&b.instanceColor&&(F=b.instanceColor));let G={};G.attribute=F,F&&F.data&&(G.data=F.data),E[$]=G,D++}l.attributes=E,l.attributesNum=D,l.index=A}function x(){let b=l.newAttributes;for(let z=0,H=b.length;z<H;z++)b[z]=0}function v(b){P(b,0)}function P(b,z){let H=l.newAttributes,A=l.enabledAttributes,E=l.attributeDivisors;H[b]=1,A[b]===0&&(i.enableVertexAttribArray(b),A[b]=1),E[b]!==z&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](b,z),E[b]=z)}function T(){let b=l.newAttributes,z=l.enabledAttributes;for(let H=0,A=z.length;H<A;H++)z[H]!==b[H]&&(i.disableVertexAttribArray(H),z[H]=0)}function R(b,z,H,A,E,L,D){D===!0?i.vertexAttribIPointer(b,z,H,E,L):i.vertexAttribPointer(b,z,H,A,E,L)}function U(b,z,H,A){if(n.isWebGL2===!1&&(b.isInstancedMesh||A.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;x();let E=A.attributes,L=H.getAttributes(),D=z.defaultAttributeValues;for(let V in L){let $=L[V];if($.location>=0){let nt=E[V];if(nt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(nt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(nt=b.instanceColor)),nt!==void 0){let F=nt.normalized,G=nt.itemSize,Y=e.get(nt);if(Y===void 0)continue;let q=Y.buffer,W=Y.type,st=Y.bytesPerElement,ut=n.isWebGL2===!0&&(W===i.INT||W===i.UNSIGNED_INT||nt.gpuType===rh);if(nt.isInterleavedBufferAttribute){let yt=nt.data,k=yt.stride,se=nt.offset;if(yt.isInstancedInterleavedBuffer){for(let St=0;St<$.locationSize;St++)P($.location+St,yt.meshPerAttribute);b.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let St=0;St<$.locationSize;St++)v($.location+St);i.bindBuffer(i.ARRAY_BUFFER,q);for(let St=0;St<$.locationSize;St++)R($.location+St,G/$.locationSize,W,F,k*st,(se+G/$.locationSize*St)*st,ut)}else{if(nt.isInstancedBufferAttribute){for(let yt=0;yt<$.locationSize;yt++)P($.location+yt,nt.meshPerAttribute);b.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let yt=0;yt<$.locationSize;yt++)v($.location+yt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let yt=0;yt<$.locationSize;yt++)R($.location+yt,G/$.locationSize,W,F,G*st,G/$.locationSize*yt*st,ut)}}else if(D!==void 0){let F=D[V];if(F!==void 0)switch(F.length){case 2:i.vertexAttrib2fv($.location,F);break;case 3:i.vertexAttrib3fv($.location,F);break;case 4:i.vertexAttrib4fv($.location,F);break;default:i.vertexAttrib1fv($.location,F)}}}}T()}function J(){it();for(let b in o){let z=o[b];for(let H in z){let A=z[H];for(let E in A)g(A[E].object),delete A[E];delete z[H]}delete o[b]}}function M(b){if(o[b.id]===void 0)return;let z=o[b.id];for(let H in z){let A=z[H];for(let E in A)g(A[E].object),delete A[E];delete z[H]}delete o[b.id]}function I(b){for(let z in o){let H=o[z];if(H[b.id]===void 0)continue;let A=H[b.id];for(let E in A)g(A[E].object),delete A[E];delete H[b.id]}}function it(){at(),h=!0,l!==c&&(l=c,f(l.object))}function at(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:u,reset:it,resetDefaultState:at,dispose:J,releaseStatesOfGeometry:M,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:v,disableUnusedAttributes:T}}function _m(i,t,e,n){let s=n.isWebGL2,r;function a(h){r=h}function o(h,u){i.drawArrays(r,h,u),e.update(u,r,1)}function c(h,u,d){if(d===0)return;let f,g;if(s)f=i,g="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,h,u,d),e.update(u,r,d)}function l(h,u,d){if(d===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(h[g],u[g]);else{f.multiDrawArraysWEBGL(r,h,0,u,0,d);let g=0;for(let _=0;_<d;_++)g+=u[_];e.update(g,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=l}function ym(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let l=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),m=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),p=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,v=a||t.has("OES_texture_float"),P=x&&v,T=a?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:v,floatVertexTextures:P,maxSamples:T}}function vm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new kn,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{let y=r?0:n,x=y*4,v=p.clippingState||null;c.value=v,v=h(g,d,x,f);for(let P=0;P!==x;++P)v[P]=e[P];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let p=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)a.copy(u[x]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Mm(i){let t=new WeakMap;function e(a,o){return o===co?a.mapping=rs:o===lo&&(a.mapping=as),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===co||o===lo)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new yo(c.height);return l.fromEquirectangularTexture(i,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Or=class extends Nr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Qi=4,Al=[.125,.215,.35,.446,.526,.582],vi=20,Ka=new Or,Rl=new It,ja=null,Qa=0,to=0,_i=(1+Math.sqrt(5))/2,Ji=1/_i,Cl=[new N(1,1,1),new N(-1,1,1),new N(1,1,-1),new N(-1,1,-1),new N(0,_i,Ji),new N(0,_i,-Ji),new N(Ji,0,_i),new N(-Ji,0,_i),new N(_i,Ji,0),new N(-_i,Ji,0)],Fr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ll(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Il(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ja,Qa,to),t.scissorTest=!1,mr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rs||t.mapping===as?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ja=this._renderer.getRenderTarget(),Qa=this._renderer.getActiveCubeFace(),to=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qe,minFilter:qe,generateMipmaps:!1,type:Cs,format:mn,colorSpace:si,depthBuffer:!1},s=Pl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Pl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bm(r)),this._blurMaterial=Sm(r,t,e)}return s}_compileMaterial(t){let e=new Rt(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,n,s){let o=new He(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Rl),h.toneMapping=jn,h.autoClear=!1;let f=new ke({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),g=new Rt(new gn,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Rl),_=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let x=this._cubeSize;mr(s,y*x,p>2?x:0,x,x),h.setRenderTarget(s),_&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===rs||t.mapping===as;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ll()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Il());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Rt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;mr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ka)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Cl[(s-1)%Cl.length];this._blur(t,s-1,s,r,a)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Rt(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*vi-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):vi;m>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);let p=[],y=0;for(let R=0;R<vi;++R){let U=R/_,J=Math.exp(-U*U/2);p.push(J),R===0?y+=J:R<m&&(y+=2*J)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let v=this._sizeLods[s],P=3*v*(s>x-Qi?s-x+Qi:0),T=4*(this._cubeSize-v);mr(e,P,T,3*v,2*v),c.setRenderTarget(e),c.render(u,Ka)}};function bm(i){let t=[],e=[],n=[],s=i,r=i-Qi+1+Al.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>i-Qi?c=Al[a-i+Qi-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,y=new Float32Array(_*g*f),x=new Float32Array(m*g*f),v=new Float32Array(p*g*f);for(let T=0;T<f;T++){let R=T%3*2/3-1,U=T>2?0:-1,J=[R,U,0,R+2/3,U,0,R+2/3,U+1,0,R,U,0,R+2/3,U+1,0,R,U+1,0];y.set(J,_*g*T),x.set(d,m*g*T);let M=[T,T,T,T,T,T];v.set(M,p*g*T)}let P=new xe;P.setAttribute("position",new je(y,_)),P.setAttribute("uv",new je(x,m)),P.setAttribute("faceIndex",new je(v,p)),t.push(P),s>Qi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Pl(i,t,e){let n=new Bn(i,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Sm(i,t,e){let n=new Float32Array(vi),s=new N(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ic(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Il(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ic(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Ll(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ic(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function ic(){return`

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
	`}function wm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===co||c===lo,h=c===rs||c===as;if(l||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new Fr(i)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(l&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new Fr(i));let d=l?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Em(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Tm(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let _=d.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let _=f[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let y=f.array;_=f.version;for(let x=0,v=y.length;x<v;x+=3){let P=y[x+0],T=y[x+1],R=y[x+2];d.push(P,T,T,R,R,P)}}else if(g!==void 0){let y=g.array;_=g.version;for(let x=0,v=y.length/3-1;x<v;x+=3){let P=x+0,T=x+1,R=x+2;d.push(P,T,T,R,R,P)}}else return;let m=new(mh(d)?Dr:Lr)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Am(i,t,e,n){let s=n.isWebGL2,r;function a(f){r=f}let o,c;function l(f){o=f.type,c=f.bytesPerElement}function h(f,g){i.drawElements(r,g,o,f*c),e.update(g,r,1)}function u(f,g,_){if(_===0)return;let m,p;if(s)m=i,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,o,f*c,_),e.update(g,r,_)}function d(f,g,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/c,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,o,f,0,_);let p=0;for(let y=0;y<_;y++)p+=g[y];e.update(p,r,1)}}this.setMode=a,this.setIndex=l,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function Rm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Cm(i,t){return i[0]-t[0]}function Pm(i,t){return Math.abs(t[1])-Math.abs(i[1])}function Im(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,a=new be,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function c(l,h,u){let d=l.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==g){let it=function(){M.dispose(),r.delete(h),h.removeEventListener("dispose",it)};_!==void 0&&_.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,x=h.morphAttributes.position||[],v=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],T=0;m===!0&&(T=1),p===!0&&(T=2),y===!0&&(T=3);let R=h.attributes.position.count*T,U=1;R>t.maxTextureSize&&(U=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let J=new Float32Array(R*U*4*g),M=new Pr(J,R,U,g);M.type=wn,M.needsUpdate=!0;let I=T*4;for(let at=0;at<g;at++){let b=x[at],z=v[at],H=P[at],A=R*U*4*at;for(let E=0;E<b.count;E++){let L=E*I;m===!0&&(a.fromBufferAttribute(b,E),J[A+L+0]=a.x,J[A+L+1]=a.y,J[A+L+2]=a.z,J[A+L+3]=0),p===!0&&(a.fromBufferAttribute(z,E),J[A+L+4]=a.x,J[A+L+5]=a.y,J[A+L+6]=a.z,J[A+L+7]=0),y===!0&&(a.fromBufferAttribute(H,E),J[A+L+8]=a.x,J[A+L+9]=a.y,J[A+L+10]=a.z,J[A+L+11]=H.itemSize===4?a.w:1)}}_={count:g,texture:M,size:new pt(R,U)},r.set(h,_),h.addEventListener("dispose",it)}if(l.isInstancedMesh===!0&&l.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",l.morphTexture,e);else{let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(i,"morphTargetBaseInfluence",p),u.getUniforms().setValue(i,"morphTargetInfluences",d)}u.getUniforms().setValue(i,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}else{let f=d===void 0?0:d.length,g=n[h.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[h.id]=g}for(let x=0;x<f;x++){let v=g[x];v[0]=x,v[1]=d[x]}g.sort(Pm);for(let x=0;x<8;x++)x<f&&g[x][1]?(o[x][0]=g[x][0],o[x][1]=g[x][1]):(o[x][0]=Number.MAX_SAFE_INTEGER,o[x][1]=0);o.sort(Cm);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let v=o[x],P=v[0],T=v[1];P!==Number.MAX_SAFE_INTEGER&&T?(_&&h.getAttribute("morphTarget"+x)!==_[P]&&h.setAttribute("morphTarget"+x,_[P]),m&&h.getAttribute("morphNormal"+x)!==m[P]&&h.setAttribute("morphNormal"+x,m[P]),s[x]=T,p+=T):(_&&h.hasAttribute("morphTarget"+x)===!0&&h.deleteAttribute("morphTarget"+x),m&&h.hasAttribute("morphNormal"+x)===!0&&h.deleteAttribute("morphNormal"+x),s[x]=0)}let y=h.morphTargetsRelative?1:1-p;u.getUniforms().setValue(i,"morphTargetBaseInfluence",y),u.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Lm(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var kr=class extends Ge{constructor(t,e,n,s,r,a,o,c,l,h){if(h=h!==void 0?h:Si,h!==Si&&h!==os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Si&&(n=Jn),n===void 0&&h===os&&(n=bi),super(null,s,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Te,this.minFilter=c!==void 0?c:Te,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yh=new Ge,vh=new kr(1,1);vh.compareFunction=ph;var Mh=new Pr,bh=new go,Sh=new Ur,Dl=[],Nl=[],Ul=new Float32Array(16),Ol=new Float32Array(9),Fl=new Float32Array(4);function ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Dl[s];if(r===void 0&&(r=new Float32Array(s),Dl[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _e(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ye(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ra(i,t){let e=Nl[t];e===void 0&&(e=new Int32Array(t),Nl[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Dm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2fv(this.addr,t),ye(e,t)}}function Um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_e(e,t))return;i.uniform3fv(this.addr,t),ye(e,t)}}function Om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4fv(this.addr,t),ye(e,t)}}function Fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ye(e,t)}else{if(_e(e,n))return;Fl.set(n),i.uniformMatrix2fv(this.addr,!1,Fl),ye(e,n)}}function km(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ye(e,t)}else{if(_e(e,n))return;Ol.set(n),i.uniformMatrix3fv(this.addr,!1,Ol),ye(e,n)}}function zm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_e(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ye(e,t)}else{if(_e(e,n))return;Ul.set(n),i.uniformMatrix4fv(this.addr,!1,Ul),ye(e,n)}}function Bm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2iv(this.addr,t),ye(e,t)}}function Vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3iv(this.addr,t),ye(e,t)}}function Gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4iv(this.addr,t),ye(e,t)}}function Wm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_e(e,t))return;i.uniform2uiv(this.addr,t),ye(e,t)}}function qm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_e(e,t))return;i.uniform3uiv(this.addr,t),ye(e,t)}}function Ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_e(e,t))return;i.uniform4uiv(this.addr,t),ye(e,t)}}function $m(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?vh:yh;e.setTexture2D(t||r,s)}function Zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bh,s)}function Jm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Sh,s)}function Km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Mh,s)}function jm(i){switch(i){case 5126:return Dm;case 35664:return Nm;case 35665:return Um;case 35666:return Om;case 35674:return Fm;case 35675:return km;case 35676:return zm;case 5124:case 35670:return Bm;case 35667:case 35671:return Hm;case 35668:case 35672:return Vm;case 35669:case 35673:return Gm;case 5125:return Wm;case 36294:return Xm;case 36295:return qm;case 36296:return Ym;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Km}}function Qm(i,t){i.uniform1fv(this.addr,t)}function t0(i,t){let e=ds(t,this.size,2);i.uniform2fv(this.addr,e)}function e0(i,t){let e=ds(t,this.size,3);i.uniform3fv(this.addr,e)}function n0(i,t){let e=ds(t,this.size,4);i.uniform4fv(this.addr,e)}function i0(i,t){let e=ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function s0(i,t){let e=ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function r0(i,t){let e=ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function a0(i,t){i.uniform1iv(this.addr,t)}function o0(i,t){i.uniform2iv(this.addr,t)}function c0(i,t){i.uniform3iv(this.addr,t)}function l0(i,t){i.uniform4iv(this.addr,t)}function h0(i,t){i.uniform1uiv(this.addr,t)}function u0(i,t){i.uniform2uiv(this.addr,t)}function d0(i,t){i.uniform3uiv(this.addr,t)}function f0(i,t){i.uniform4uiv(this.addr,t)}function p0(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||yh,r[a])}function m0(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||bh,r[a])}function g0(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Sh,r[a])}function x0(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);_e(n,r)||(i.uniform1iv(this.addr,r),ye(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Mh,r[a])}function _0(i){switch(i){case 5126:return Qm;case 35664:return t0;case 35665:return e0;case 35666:return n0;case 35674:return i0;case 35675:return s0;case 35676:return r0;case 5124:case 35670:return a0;case 35667:case 35671:return o0;case 35668:case 35672:return c0;case 35669:case 35673:return l0;case 5125:return h0;case 36294:return u0;case 36295:return d0;case 36296:return f0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return m0;case 35680:case 36300:case 36308:case 36293:return g0;case 36289:case 36303:case 36311:case 36292:return x0}}var vo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=jm(e.type)}},Mo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_0(e.type)}},bo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},eo=/(\w+)(\])?(\[|\.)?/g;function kl(i,t){i.seq.push(t),i.map[t.id]=t}function y0(i,t,e){let n=i.name,s=n.length;for(eo.lastIndex=0;;){let r=eo.exec(n),a=eo.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){kl(e,l===void 0?new vo(o,i,t):new Mo(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new bo(o),kl(e,u)),e=u}}}var ss=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);y0(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function zl(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var v0=37297,M0=0;function b0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}function S0(i){let t=te.getPrimaries(te.workingColorSpace),e=te.getPrimaries(i),n;switch(t===e?n="":t===Tr&&e===Er?n="LinearDisplayP3ToLinearSRGB":t===Er&&e===Tr&&(n="LinearSRGBToLinearDisplayP3"),i){case si:case sa:return[n,"LinearTransferOETF"];case Ae:case nc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Bl(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+b0(i.getShaderSource(t),a)}else return s}function w0(i,t){let e=S0(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function E0(i,t){let e;switch(t){case Hu:e="Linear";break;case Vu:e="Reinhard";break;case Gu:e="OptimizedCineon";break;case na:e="ACESFilmic";break;case Xu:e="AgX";break;case qu:e="Neutral";break;case Wu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function T0(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.alphaToCoverage||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ts).join(`
`)}function A0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ts).join(`
`)}function R0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function C0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ts(i){return i!==""}function Hl(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function So(i){return i.replace(P0,L0)}var I0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function L0(i,t){let e=Vt[t];if(e===void 0){let n=I0.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return So(e)}var D0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gl(i){return i.replace(D0,N0)}function N0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wl(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	`;return i.isWebGL2&&(t+=`precision ${i.precision} sampler3D;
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
		`),i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function U0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Fn&&(t="SHADOWMAP_TYPE_VSM"),t}function O0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case rs:case as:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function F0(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===as&&(t="ENVMAP_MODE_REFRACTION"),t}function k0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tc:t="ENVMAP_BLENDING_MULTIPLY";break;case zu:t="ENVMAP_BLENDING_MIX";break;case Bu:t="ENVMAP_BLENDING_ADD";break}return t}function z0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function B0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=U0(e),l=O0(e),h=F0(e),u=k0(e),d=z0(e),f=e.isWebGL2?"":T0(e),g=A0(e),_=R0(r),m=s.createProgram(),p,y,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ts).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(ts).join(`
`),y.length>0&&(y+=`
`)):(p=[Wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ts).join(`
`),y=[f,Wl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==jn?"#define TONE_MAPPING":"",e.toneMapping!==jn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==jn?E0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,w0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ts).join(`
`)),a=So(a),a=Hl(a,e),a=Vl(a,e),o=So(o),o=Hl(o,e),o=Vl(o,e),a=Gl(a),o=Gl(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let v=x+p+a,P=x+y+o,T=zl(s,s.VERTEX_SHADER,v),R=zl(s,s.FRAGMENT_SHADER,P);s.attachShader(m,T),s.attachShader(m,R),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function U(it){if(i.debug.checkShaderErrors){let at=s.getProgramInfoLog(m).trim(),b=s.getShaderInfoLog(T).trim(),z=s.getShaderInfoLog(R).trim(),H=!0,A=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,T,R);else{let E=Bl(s,T,"vertex"),L=Bl(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+it.name+`
Material Type: `+it.type+`

Program Info Log: `+at+`
`+E+`
`+L)}else at!==""?console.warn("THREE.WebGLProgram: Program Info Log:",at):(b===""||z==="")&&(A=!1);A&&(it.diagnostics={runnable:H,programLog:at,vertexShader:{log:b,prefix:p},fragmentShader:{log:z,prefix:y}})}s.deleteShader(T),s.deleteShader(R),J=new ss(s,m),M=C0(s,m)}let J;this.getUniforms=function(){return J===void 0&&U(this),J};let M;this.getAttributes=function(){return M===void 0&&U(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(m,v0)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=M0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=T,this.fragmentShader=R,this}var H0=0,wo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Eo(t),e.set(t,n)),n}},Eo=class{constructor(t){this.id=H0++,this.code=t,this.usedTimes=0}};function V0(i,t,e,n,s,r,a){let o=new Ir,c=new wo,l=new Set,h=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,g=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(M){return l.add(M),M===0?"uv":`uv${M}`}function p(M,I,it,at,b){let z=at.fog,H=b.geometry,A=M.isMeshStandardMaterial?at.environment:null,E=(M.isMeshStandardMaterial?e:t).get(M.envMap||A),L=E&&E.mapping===ia?E.image.height:null,D=_[M.type];M.precision!==null&&(g=s.getMaxPrecision(M.precision),g!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",g,"instead."));let V=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,$=V!==void 0?V.length:0,nt=0;H.morphAttributes.position!==void 0&&(nt=1),H.morphAttributes.normal!==void 0&&(nt=2),H.morphAttributes.color!==void 0&&(nt=3);let F,G,Y,q;if(D){let ne=Sn[D];F=ne.vertexShader,G=ne.fragmentShader}else F=M.vertexShader,G=M.fragmentShader,c.update(M),Y=c.getVertexShaderID(M),q=c.getFragmentShaderID(M);let W=i.getRenderTarget(),st=b.isInstancedMesh===!0,ut=b.isBatchedMesh===!0,yt=!!M.map,k=!!M.matcap,se=!!E,St=!!M.aoMap,Nt=!!M.lightMap,wt=!!M.bumpMap,Xt=!!M.normalMap,Gt=!!M.displacementMap,qt=!!M.emissiveMap,de=!!M.metalnessMap,C=!!M.roughnessMap,S=M.anisotropy>0,et=M.clearcoat>0,rt=M.iridescence>0,ct=M.sheen>0,ot=M.transmission>0,zt=S&&!!M.anisotropyMap,Ct=et&&!!M.clearcoatMap,ft=et&&!!M.clearcoatNormalMap,gt=et&&!!M.clearcoatRoughnessMap,Bt=rt&&!!M.iridescenceMap,lt=rt&&!!M.iridescenceThicknessMap,pe=ct&&!!M.sheenColorMap,Yt=ct&&!!M.sheenRoughnessMap,Tt=!!M.specularMap,vt=!!M.specularColorMap,Mt=!!M.specularIntensityMap,Jt=ot&&!!M.transmissionMap,Ft=ot&&!!M.thicknessMap,ae=!!M.gradientMap,O=!!M.alphaMap,mt=M.alphaTest>0,K=!!M.alphaHash,ht=!!M.extensions,xt=jn;M.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Zt={isWebGL2:u,shaderID:D,shaderType:M.type,shaderName:M.name,vertexShader:F,fragmentShader:G,defines:M.defines,customVertexShaderID:Y,customFragmentShaderID:q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:g,batching:ut,instancing:st,instancingColor:st&&b.instanceColor!==null,instancingMorph:st&&b.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:si,alphaToCoverage:!!M.alphaToCoverage,map:yt,matcap:k,envMap:se,envMapMode:se&&E.mapping,envMapCubeUVHeight:L,aoMap:St,lightMap:Nt,bumpMap:wt,normalMap:Xt,displacementMap:f&&Gt,emissiveMap:qt,normalMapObjectSpace:Xt&&M.normalMapType===nd,normalMapTangentSpace:Xt&&M.normalMapType===fh,metalnessMap:de,roughnessMap:C,anisotropy:S,anisotropyMap:zt,clearcoat:et,clearcoatMap:Ct,clearcoatNormalMap:ft,clearcoatRoughnessMap:gt,iridescence:rt,iridescenceMap:Bt,iridescenceThicknessMap:lt,sheen:ct,sheenColorMap:pe,sheenRoughnessMap:Yt,specularMap:Tt,specularColorMap:vt,specularIntensityMap:Mt,transmission:ot,transmissionMap:Jt,thicknessMap:Ft,gradientMap:ae,opaque:M.transparent===!1&&M.blending===ns&&M.alphaToCoverage===!1,alphaMap:O,alphaTest:mt,alphaHash:K,combine:M.combine,mapUv:yt&&m(M.map.channel),aoMapUv:St&&m(M.aoMap.channel),lightMapUv:Nt&&m(M.lightMap.channel),bumpMapUv:wt&&m(M.bumpMap.channel),normalMapUv:Xt&&m(M.normalMap.channel),displacementMapUv:Gt&&m(M.displacementMap.channel),emissiveMapUv:qt&&m(M.emissiveMap.channel),metalnessMapUv:de&&m(M.metalnessMap.channel),roughnessMapUv:C&&m(M.roughnessMap.channel),anisotropyMapUv:zt&&m(M.anisotropyMap.channel),clearcoatMapUv:Ct&&m(M.clearcoatMap.channel),clearcoatNormalMapUv:ft&&m(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&m(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&m(M.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&m(M.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&m(M.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&m(M.sheenRoughnessMap.channel),specularMapUv:Tt&&m(M.specularMap.channel),specularColorMapUv:vt&&m(M.specularColorMap.channel),specularIntensityMapUv:Mt&&m(M.specularIntensityMap.channel),transmissionMapUv:Jt&&m(M.transmissionMap.channel),thicknessMapUv:Ft&&m(M.thicknessMap.channel),alphaMapUv:O&&m(M.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Xt||S),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:b.isPoints===!0&&!!H.attributes.uv&&(yt||O),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:b.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:nt,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&it.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:yt&&M.map.isVideoTexture===!0&&te.getTransfer(M.map.colorSpace)===re,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ve,flipSided:M.side===Fe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionDerivatives:ht&&M.extensions.derivatives===!0,extensionFragDepth:ht&&M.extensions.fragDepth===!0,extensionDrawBuffers:ht&&M.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&M.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ht&&M.extensions.multiDraw===!0&&n.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function y(M){let I=[];if(M.shaderID?I.push(M.shaderID):(I.push(M.customVertexShaderID),I.push(M.customFragmentShaderID)),M.defines!==void 0)for(let it in M.defines)I.push(it),I.push(M.defines[it]);return M.isRawShaderMaterial===!1&&(x(I,M),v(I,M),I.push(i.outputColorSpace)),I.push(M.customProgramCacheKey),I.join()}function x(M,I){M.push(I.precision),M.push(I.outputColorSpace),M.push(I.envMapMode),M.push(I.envMapCubeUVHeight),M.push(I.mapUv),M.push(I.alphaMapUv),M.push(I.lightMapUv),M.push(I.aoMapUv),M.push(I.bumpMapUv),M.push(I.normalMapUv),M.push(I.displacementMapUv),M.push(I.emissiveMapUv),M.push(I.metalnessMapUv),M.push(I.roughnessMapUv),M.push(I.anisotropyMapUv),M.push(I.clearcoatMapUv),M.push(I.clearcoatNormalMapUv),M.push(I.clearcoatRoughnessMapUv),M.push(I.iridescenceMapUv),M.push(I.iridescenceThicknessMapUv),M.push(I.sheenColorMapUv),M.push(I.sheenRoughnessMapUv),M.push(I.specularMapUv),M.push(I.specularColorMapUv),M.push(I.specularIntensityMapUv),M.push(I.transmissionMapUv),M.push(I.thicknessMapUv),M.push(I.combine),M.push(I.fogExp2),M.push(I.sizeAttenuation),M.push(I.morphTargetsCount),M.push(I.morphAttributeCount),M.push(I.numDirLights),M.push(I.numPointLights),M.push(I.numSpotLights),M.push(I.numSpotLightMaps),M.push(I.numHemiLights),M.push(I.numRectAreaLights),M.push(I.numDirLightShadows),M.push(I.numPointLightShadows),M.push(I.numSpotLightShadows),M.push(I.numSpotLightShadowsWithMaps),M.push(I.numLightProbes),M.push(I.shadowMapType),M.push(I.toneMapping),M.push(I.numClippingPlanes),M.push(I.numClipIntersection),M.push(I.depthPacking)}function v(M,I){o.disableAll(),I.isWebGL2&&o.enable(0),I.supportsVertexTextures&&o.enable(1),I.instancing&&o.enable(2),I.instancingColor&&o.enable(3),I.instancingMorph&&o.enable(4),I.matcap&&o.enable(5),I.envMap&&o.enable(6),I.normalMapObjectSpace&&o.enable(7),I.normalMapTangentSpace&&o.enable(8),I.clearcoat&&o.enable(9),I.iridescence&&o.enable(10),I.alphaTest&&o.enable(11),I.vertexColors&&o.enable(12),I.vertexAlphas&&o.enable(13),I.vertexUv1s&&o.enable(14),I.vertexUv2s&&o.enable(15),I.vertexUv3s&&o.enable(16),I.vertexTangents&&o.enable(17),I.anisotropy&&o.enable(18),I.alphaHash&&o.enable(19),I.batching&&o.enable(20),M.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.skinning&&o.enable(4),I.morphTargets&&o.enable(5),I.morphNormals&&o.enable(6),I.morphColors&&o.enable(7),I.premultipliedAlpha&&o.enable(8),I.shadowMapEnabled&&o.enable(9),I.useLegacyLights&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.alphaToCoverage&&o.enable(20),M.push(o.mask)}function P(M){let I=_[M.type],it;if(I){let at=Sn[I];it=Rd.clone(at.uniforms)}else it=M.uniforms;return it}function T(M,I){let it;for(let at=0,b=h.length;at<b;at++){let z=h[at];if(z.cacheKey===I){it=z,++it.usedTimes;break}}return it===void 0&&(it=new B0(i,I,M,r),h.push(it)),it}function R(M){if(--M.usedTimes===0){let I=h.indexOf(M);h[I]=h[h.length-1],h.pop(),M.destroy()}}function U(M){c.remove(M)}function J(){c.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:P,acquireProgram:T,releaseProgram:R,releaseShaderCache:U,programs:h,dispose:J}}function G0(){let i=new WeakMap;function t(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function e(r){i.delete(r)}function n(r,a,o){i.get(r)[a]=o}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function W0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Xl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ql(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||W0),n.length>1&&n.sort(d||Xl),s.length>1&&s.sort(d||Xl)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function X0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ql,i.set(n,[a])):s>=r.length?(a=new ql,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function q0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new It};break;case"SpotLight":e={position:new N,direction:new N,color:new It,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new It,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new It,groundColor:new It};break;case"RectAreaLight":e={color:new It,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Y0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var $0=0;function Z0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function J0(i,t){let e=new q0,n=Y0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new N);let r=new N,a=new ee,o=new ee;function c(h,u){let d=0,f=0,g=0;for(let it=0;it<9;it++)s.probe[it].set(0,0,0);let _=0,m=0,p=0,y=0,x=0,v=0,P=0,T=0,R=0,U=0,J=0;h.sort(Z0);let M=u===!0?Math.PI:1;for(let it=0,at=h.length;it<at;it++){let b=h[it],z=b.color,H=b.intensity,A=b.distance,E=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=z.r*H*M,f+=z.g*H*M,g+=z.b*H*M;else if(b.isLightProbe){for(let L=0;L<9;L++)s.probe[L].addScaledVector(b.sh.coefficients[L],H);J++}else if(b.isDirectionalLight){let L=e.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity*M),b.castShadow){let D=b.shadow,V=n.get(b);V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,s.directionalShadow[_]=V,s.directionalShadowMap[_]=E,s.directionalShadowMatrix[_]=b.shadow.matrix,v++}s.directional[_]=L,_++}else if(b.isSpotLight){let L=e.get(b);L.position.setFromMatrixPosition(b.matrixWorld),L.color.copy(z).multiplyScalar(H*M),L.distance=A,L.coneCos=Math.cos(b.angle),L.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),L.decay=b.decay,s.spot[p]=L;let D=b.shadow;if(b.map&&(s.spotLightMap[R]=b.map,R++,D.updateMatrices(b),b.castShadow&&U++),s.spotLightMatrix[p]=D.matrix,b.castShadow){let V=n.get(b);V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,s.spotShadow[p]=V,s.spotShadowMap[p]=E,T++}p++}else if(b.isRectAreaLight){let L=e.get(b);L.color.copy(z).multiplyScalar(H),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),s.rectArea[y]=L,y++}else if(b.isPointLight){let L=e.get(b);if(L.color.copy(b.color).multiplyScalar(b.intensity*M),L.distance=b.distance,L.decay=b.decay,b.castShadow){let D=b.shadow,V=n.get(b);V.shadowBias=D.bias,V.shadowNormalBias=D.normalBias,V.shadowRadius=D.radius,V.shadowMapSize=D.mapSize,V.shadowCameraNear=D.camera.near,V.shadowCameraFar=D.camera.far,s.pointShadow[m]=V,s.pointShadowMap[m]=E,s.pointShadowMatrix[m]=b.shadow.matrix,P++}s.point[m]=L,m++}else if(b.isHemisphereLight){let L=e.get(b);L.skyColor.copy(b.color).multiplyScalar(H*M),L.groundColor.copy(b.groundColor).multiplyScalar(H*M),s.hemi[x]=L,x++}}y>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=dt.LTC_FLOAT_1,s.rectAreaLTC2=dt.LTC_FLOAT_2):(s.rectAreaLTC1=dt.LTC_HALF_1,s.rectAreaLTC2=dt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=dt.LTC_FLOAT_1,s.rectAreaLTC2=dt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=dt.LTC_HALF_1,s.rectAreaLTC2=dt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=f,s.ambient[2]=g;let I=s.hash;(I.directionalLength!==_||I.pointLength!==m||I.spotLength!==p||I.rectAreaLength!==y||I.hemiLength!==x||I.numDirectionalShadows!==v||I.numPointShadows!==P||I.numSpotShadows!==T||I.numSpotMaps!==R||I.numLightProbes!==J)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=y,s.point.length=m,s.hemi.length=x,s.directionalShadow.length=v,s.directionalShadowMap.length=v,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=v,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=T+R-U,s.spotLightMap.length=R,s.numSpotLightShadowsWithMaps=U,s.numLightProbes=J,I.directionalLength=_,I.pointLength=m,I.spotLength=p,I.rectAreaLength=y,I.hemiLength=x,I.numDirectionalShadows=v,I.numPointShadows=P,I.numSpotShadows=T,I.numSpotMaps=R,I.numLightProbes=J,s.version=$0++)}function l(h,u){let d=0,f=0,g=0,_=0,m=0,p=u.matrixWorldInverse;for(let y=0,x=h.length;y<x;y++){let v=h[y];if(v.isDirectionalLight){let P=s.directional[d];P.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),d++}else if(v.isSpotLight){let P=s.spot[g];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(p),P.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(p),g++}else if(v.isRectAreaLight){let P=s.rectArea[_];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(p),o.identity(),a.copy(v.matrixWorld),a.premultiply(p),o.extractRotation(a),P.halfWidth.set(v.width*.5,0,0),P.halfHeight.set(0,v.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let P=s.point[f];P.position.setFromMatrixPosition(v.matrixWorld),P.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){let P=s.hemi[m];P.direction.setFromMatrixPosition(v.matrixWorld),P.direction.transformDirection(p),m++}}}return{setup:c,setupView:l,state:s}}function Yl(i,t){let e=new J0(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function a(u){n.push(u)}function o(u){s.push(u)}function c(u){e.setup(n,u)}function l(u){e.setupView(n,u)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function K0(i,t){let e=new WeakMap;function n(r,a=0){let o=e.get(r),c;return o===void 0?(c=new Yl(i,t),e.set(r,[c])):a>=o.length?(c=new Yl(i,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var To=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ao=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},j0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q0=`uniform sampler2D shadow_pass;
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
}`;function tg(i,t,e){let n=new Is,s=new pt,r=new pt,a=new be,o=new To({depthPacking:ed}),c=new Ao,l={},h=e.maxTextureSize,u={[ti]:Fe,[Fe]:ti,[Ve]:Ve},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:j0,fragmentShader:Q0}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Rt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let p=this.type;this.render=function(T,R,U){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let J=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),it=i.state;it.setBlending(Kn),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let at=p!==Fn&&this.type===Fn,b=p===Fn&&this.type!==Fn;for(let z=0,H=T.length;z<H;z++){let A=T[z],E=A.shadow;if(E===void 0){console.warn("THREE.WebGLShadowMap:",A,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;s.copy(E.mapSize);let L=E.getFrameExtents();if(s.multiply(L),r.copy(E.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/L.x),s.x=r.x*L.x,E.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/L.y),s.y=r.y*L.y,E.mapSize.y=r.y)),E.map===null||at===!0||b===!0){let V=this.type!==Fn?{minFilter:Te,magFilter:Te}:{};E.map!==null&&E.map.dispose(),E.map=new Bn(s.x,s.y,V),E.map.texture.name=A.name+".shadowMap",E.camera.updateProjectionMatrix()}i.setRenderTarget(E.map),i.clear();let D=E.getViewportCount();for(let V=0;V<D;V++){let $=E.getViewport(V);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),it.viewport(a),E.updateMatrices(A,V),n=E.getFrustum(),v(R,U,E.camera,A,this.type)}E.isPointLightShadow!==!0&&this.type===Fn&&y(E,U),E.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(J,M,I)};function y(T,R){let U=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Bn(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,U,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,U,f,_,null)}function x(T,R,U,J){let M=null,I=U.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(I!==void 0)M=I;else if(M=U.isPointLight===!0?c:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let it=M.uuid,at=R.uuid,b=l[it];b===void 0&&(b={},l[it]=b);let z=b[at];z===void 0&&(z=M.clone(),b[at]=z,R.addEventListener("dispose",P)),M=z}if(M.visible=R.visible,M.wireframe=R.wireframe,J===Fn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:u[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,U.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let it=i.properties.get(M);it.light=U}return M}function v(T,R,U,J,M){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&M===Fn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,T.matrixWorld);let at=t.update(T),b=T.material;if(Array.isArray(b)){let z=at.groups;for(let H=0,A=z.length;H<A;H++){let E=z[H],L=b[E.materialIndex];if(L&&L.visible){let D=x(T,L,J,M);T.onBeforeShadow(i,T,R,U,at,D,E),i.renderBufferDirect(U,null,at,D,T,E),T.onAfterShadow(i,T,R,U,at,D,E)}}}else if(b.visible){let z=x(T,b,J,M);T.onBeforeShadow(i,T,R,U,at,z,null),i.renderBufferDirect(U,null,at,z,T,null),T.onAfterShadow(i,T,R,U,at,z,null)}}let it=T.children;for(let at=0,b=it.length;at<b;at++)v(it[at],R,U,J,M)}function P(T){T.target.removeEventListener("dispose",P);for(let U in l){let J=l[U],M=T.target.uuid;M in J&&(J[M].dispose(),delete J[M])}}}function eg(i,t,e){let n=e.isWebGL2;function s(){let O=!1,mt=new be,K=null,ht=new be(0,0,0,0);return{setMask:function(xt){K!==xt&&!O&&(i.colorMask(xt,xt,xt,xt),K=xt)},setLocked:function(xt){O=xt},setClear:function(xt,Zt,ne,Ee,tn){tn===!0&&(xt*=Ee,Zt*=Ee,ne*=Ee),mt.set(xt,Zt,ne,Ee),ht.equals(mt)===!1&&(i.clearColor(xt,Zt,ne,Ee),ht.copy(mt))},reset:function(){O=!1,K=null,ht.set(-1,0,0,0)}}}function r(){let O=!1,mt=null,K=null,ht=null;return{setTest:function(xt){xt?st(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(xt){mt!==xt&&!O&&(i.depthMask(xt),mt=xt)},setFunc:function(xt){if(K!==xt){switch(xt){case Lu:i.depthFunc(i.NEVER);break;case Du:i.depthFunc(i.ALWAYS);break;case Nu:i.depthFunc(i.LESS);break;case Mr:i.depthFunc(i.LEQUAL);break;case Uu:i.depthFunc(i.EQUAL);break;case Ou:i.depthFunc(i.GEQUAL);break;case Fu:i.depthFunc(i.GREATER);break;case ku:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=xt}},setLocked:function(xt){O=xt},setClear:function(xt){ht!==xt&&(i.clearDepth(xt),ht=xt)},reset:function(){O=!1,mt=null,K=null,ht=null}}}function a(){let O=!1,mt=null,K=null,ht=null,xt=null,Zt=null,ne=null,Ee=null,tn=null;return{setTest:function(ie){O||(ie?st(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(ie){mt!==ie&&!O&&(i.stencilMask(ie),mt=ie)},setFunc:function(ie,ze,bn){(K!==ie||ht!==ze||xt!==bn)&&(i.stencilFunc(ie,ze,bn),K=ie,ht=ze,xt=bn)},setOp:function(ie,ze,bn){(Zt!==ie||ne!==ze||Ee!==bn)&&(i.stencilOp(ie,ze,bn),Zt=ie,ne=ze,Ee=bn)},setLocked:function(ie){O=ie},setClear:function(ie){tn!==ie&&(i.clearStencil(ie),tn=ie)},reset:function(){O=!1,mt=null,K=null,ht=null,xt=null,Zt=null,ne=null,Ee=null,tn=null}}}let o=new s,c=new r,l=new a,h=new WeakMap,u=new WeakMap,d={},f={},g=new WeakMap,_=[],m=null,p=!1,y=null,x=null,v=null,P=null,T=null,R=null,U=null,J=new It(0,0,0),M=0,I=!1,it=null,at=null,b=null,z=null,H=null,A=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),E=!1,L=0,D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(D)[1]),E=L>=1):D.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),E=L>=2);let V=null,$={},nt=i.getParameter(i.SCISSOR_BOX),F=i.getParameter(i.VIEWPORT),G=new be().fromArray(nt),Y=new be().fromArray(F);function q(O,mt,K,ht){let xt=new Uint8Array(4),Zt=i.createTexture();i.bindTexture(O,Zt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ne=0;ne<K;ne++)n&&(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)?i.texImage3D(mt,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(mt+ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Zt}let W={};W[i.TEXTURE_2D]=q(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(W[i.TEXTURE_2D_ARRAY]=q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=q(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),l.setClear(0),st(i.DEPTH_TEST),c.setFunc(Mr),Gt(!1),qt(wc),st(i.CULL_FACE),wt(Kn);function st(O){d[O]!==!0&&(i.enable(O),d[O]=!0)}function ut(O){d[O]!==!1&&(i.disable(O),d[O]=!1)}function yt(O,mt){return f[O]!==mt?(i.bindFramebuffer(O,mt),f[O]=mt,n&&(O===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=mt),O===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=mt)),!0):!1}function k(O,mt){let K=_,ht=!1;if(O){K=g.get(mt),K===void 0&&(K=[],g.set(mt,K));let xt=O.textures;if(K.length!==xt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let Zt=0,ne=xt.length;Zt<ne;Zt++)K[Zt]=i.COLOR_ATTACHMENT0+Zt;K.length=xt.length,ht=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ht=!0);if(ht)if(e.isWebGL2)i.drawBuffers(K);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(K);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function se(O){return m!==O?(i.useProgram(O),m=O,!0):!1}let St={[yi]:i.FUNC_ADD,[xu]:i.FUNC_SUBTRACT,[_u]:i.FUNC_REVERSE_SUBTRACT};if(n)St[Rc]=i.MIN,St[Cc]=i.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&(St[Rc]=O.MIN_EXT,St[Cc]=O.MAX_EXT)}let Nt={[yu]:i.ZERO,[vu]:i.ONE,[Mu]:i.SRC_COLOR,[ao]:i.SRC_ALPHA,[Au]:i.SRC_ALPHA_SATURATE,[Eu]:i.DST_COLOR,[Su]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[oo]:i.ONE_MINUS_SRC_ALPHA,[Tu]:i.ONE_MINUS_DST_COLOR,[wu]:i.ONE_MINUS_DST_ALPHA,[Ru]:i.CONSTANT_COLOR,[Cu]:i.ONE_MINUS_CONSTANT_COLOR,[Pu]:i.CONSTANT_ALPHA,[Iu]:i.ONE_MINUS_CONSTANT_ALPHA};function wt(O,mt,K,ht,xt,Zt,ne,Ee,tn,ie){if(O===Kn){p===!0&&(ut(i.BLEND),p=!1);return}if(p===!1&&(st(i.BLEND),p=!0),O!==gu){if(O!==y||ie!==I){if((x!==yi||T!==yi)&&(i.blendEquation(i.FUNC_ADD),x=yi,T=yi),ie)switch(O){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ec:i.blendFunc(i.ONE,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ec:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ac:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}v=null,P=null,R=null,U=null,J.set(0,0,0),M=0,y=O,I=ie}return}xt=xt||mt,Zt=Zt||K,ne=ne||ht,(mt!==x||xt!==T)&&(i.blendEquationSeparate(St[mt],St[xt]),x=mt,T=xt),(K!==v||ht!==P||Zt!==R||ne!==U)&&(i.blendFuncSeparate(Nt[K],Nt[ht],Nt[Zt],Nt[ne]),v=K,P=ht,R=Zt,U=ne),(Ee.equals(J)===!1||tn!==M)&&(i.blendColor(Ee.r,Ee.g,Ee.b,tn),J.copy(Ee),M=tn),y=O,I=!1}function Xt(O,mt){O.side===Ve?ut(i.CULL_FACE):st(i.CULL_FACE);let K=O.side===Fe;mt&&(K=!K),Gt(K),O.blending===ns&&O.transparent===!1?wt(Kn):wt(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),c.setFunc(O.depthFunc),c.setTest(O.depthTest),c.setMask(O.depthWrite),o.setMask(O.colorWrite);let ht=O.stencilWrite;l.setTest(ht),ht&&(l.setMask(O.stencilWriteMask),l.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),l.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),C(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(O){it!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),it=O)}function qt(O){O!==pu?(st(i.CULL_FACE),O!==at&&(O===wc?i.cullFace(i.BACK):O===mu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),at=O}function de(O){O!==b&&(E&&i.lineWidth(O),b=O)}function C(O,mt,K){O?(st(i.POLYGON_OFFSET_FILL),(z!==mt||H!==K)&&(i.polygonOffset(mt,K),z=mt,H=K)):ut(i.POLYGON_OFFSET_FILL)}function S(O){O?st(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function et(O){O===void 0&&(O=i.TEXTURE0+A-1),V!==O&&(i.activeTexture(O),V=O)}function rt(O,mt,K){K===void 0&&(V===null?K=i.TEXTURE0+A-1:K=V);let ht=$[K];ht===void 0&&(ht={type:void 0,texture:void 0},$[K]=ht),(ht.type!==O||ht.texture!==mt)&&(V!==K&&(i.activeTexture(K),V=K),i.bindTexture(O,mt||W[O]),ht.type=O,ht.texture=mt)}function ct(){let O=$[V];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function ot(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ct(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function gt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Bt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function lt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pe(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Yt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(O){G.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),G.copy(O))}function Mt(O){Y.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Y.copy(O))}function Jt(O,mt){let K=u.get(mt);K===void 0&&(K=new WeakMap,u.set(mt,K));let ht=K.get(O);ht===void 0&&(ht=i.getUniformBlockIndex(mt,O.name),K.set(O,ht))}function Ft(O,mt){let ht=u.get(mt).get(O);h.get(mt)!==ht&&(i.uniformBlockBinding(mt,ht,O.__bindingPointIndex),h.set(mt,ht))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},V=null,$={},f={},g=new WeakMap,_=[],m=null,p=!1,y=null,x=null,v=null,P=null,T=null,R=null,U=null,J=new It(0,0,0),M=0,I=!1,it=null,at=null,b=null,z=null,H=null,G.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),o.reset(),c.reset(),l.reset()}return{buffers:{color:o,depth:c,stencil:l},enable:st,disable:ut,bindFramebuffer:yt,drawBuffers:k,useProgram:se,setBlending:wt,setMaterial:Xt,setFlipSided:Gt,setCullFace:qt,setLineWidth:de,setPolygonOffset:C,setScissorTest:S,activeTexture:et,bindTexture:rt,unbindTexture:ct,compressedTexImage2D:ot,compressedTexImage3D:zt,texImage2D:Yt,texImage3D:Tt,updateUBOMapping:Jt,uniformBlockBinding:Ft,texStorage2D:lt,texStorage3D:pe,texSubImage2D:Ct,texSubImage3D:ft,compressedTexSubImage2D:gt,compressedTexSubImage3D:Bt,scissor:vt,viewport:Mt,reset:ae}}function ng(i,t,e,n,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new pt,u=new WeakMap,d,f=new WeakMap,g=!1;try{g=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(C){}function _(C,S){return g?new OffscreenCanvas(C,S):Ps("canvas")}function m(C,S,et,rt){let ct=1,ot=de(C);if((ot.width>rt||ot.height>rt)&&(ct=rt/Math.max(ot.width,ot.height)),ct<1||S===!0)if(typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&C instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&C instanceof ImageBitmap||typeof VideoFrame!="undefined"&&C instanceof VideoFrame){let zt=S?po:Math.floor,Ct=zt(ct*ot.width),ft=zt(ct*ot.height);d===void 0&&(d=_(Ct,ft));let gt=et?_(Ct,ft):d;return gt.width=Ct,gt.height=ft,gt.getContext("2d").drawImage(C,0,0,Ct,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Ct+"x"+ft+")."),gt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),C;return C}function p(C){let S=de(C);return cl(S.width)&&cl(S.height)}function y(C){return o?!1:C.wrapS!==pn||C.wrapT!==pn||C.minFilter!==Te&&C.minFilter!==qe}function x(C,S){return C.generateMipmaps&&S&&C.minFilter!==Te&&C.minFilter!==qe}function v(C){i.generateMipmap(C)}function P(C,S,et,rt,ct=!1){if(o===!1)return S;if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ot=S;if(S===i.RED&&(et===i.FLOAT&&(ot=i.R32F),et===i.HALF_FLOAT&&(ot=i.R16F),et===i.UNSIGNED_BYTE&&(ot=i.R8)),S===i.RED_INTEGER&&(et===i.UNSIGNED_BYTE&&(ot=i.R8UI),et===i.UNSIGNED_SHORT&&(ot=i.R16UI),et===i.UNSIGNED_INT&&(ot=i.R32UI),et===i.BYTE&&(ot=i.R8I),et===i.SHORT&&(ot=i.R16I),et===i.INT&&(ot=i.R32I)),S===i.RG&&(et===i.FLOAT&&(ot=i.RG32F),et===i.HALF_FLOAT&&(ot=i.RG16F),et===i.UNSIGNED_BYTE&&(ot=i.RG8)),S===i.RG_INTEGER&&(et===i.UNSIGNED_BYTE&&(ot=i.RG8UI),et===i.UNSIGNED_SHORT&&(ot=i.RG16UI),et===i.UNSIGNED_INT&&(ot=i.RG32UI),et===i.BYTE&&(ot=i.RG8I),et===i.SHORT&&(ot=i.RG16I),et===i.INT&&(ot=i.RG32I)),S===i.RGBA){let zt=ct?wr:te.getTransfer(rt);et===i.FLOAT&&(ot=i.RGBA32F),et===i.HALF_FLOAT&&(ot=i.RGBA16F),et===i.UNSIGNED_BYTE&&(ot=zt===re?i.SRGB8_ALPHA8:i.RGBA8),et===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),et===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function T(C,S,et){return x(C,et)===!0||C.isFramebufferTexture&&C.minFilter!==Te&&C.minFilter!==qe?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function R(C){return C===Te||C===Pc||C===gs?i.NEAREST:i.LINEAR}function U(C){let S=C.target;S.removeEventListener("dispose",U),M(S),S.isVideoTexture&&u.delete(S)}function J(C){let S=C.target;S.removeEventListener("dispose",J),it(S)}function M(C){let S=n.get(C);if(S.__webglInit===void 0)return;let et=C.source,rt=f.get(et);if(rt){let ct=rt[S.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&I(C),Object.keys(rt).length===0&&f.delete(et)}n.remove(C)}function I(C){let S=n.get(C);i.deleteTexture(S.__webglTexture);let et=C.source,rt=f.get(et);delete rt[S.__cacheKey],a.memory.textures--}function it(C){let S=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let ct=0;ct<S.__webglFramebuffer[rt].length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[rt][ct]);else i.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[rt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let et=C.textures;for(let rt=0,ct=et.length;rt<ct;rt++){let ot=n.get(et[rt]);ot.__webglTexture&&(i.deleteTexture(ot.__webglTexture),a.memory.textures--),n.remove(et[rt])}n.remove(C)}let at=0;function b(){at=0}function z(){let C=at;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),at+=1,C}function H(C){let S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function A(C,S){let et=n.get(C);if(C.isVideoTexture&&Gt(C),C.isRenderTargetTexture===!1&&C.version>0&&et.__version!==C.version){let rt=C.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(et,C,S);return}}e.bindTexture(i.TEXTURE_2D,et.__webglTexture,i.TEXTURE0+S)}function E(C,S){let et=n.get(C);if(C.version>0&&et.__version!==C.version){Y(et,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,et.__webglTexture,i.TEXTURE0+S)}function L(C,S){let et=n.get(C);if(C.version>0&&et.__version!==C.version){Y(et,C,S);return}e.bindTexture(i.TEXTURE_3D,et.__webglTexture,i.TEXTURE0+S)}function D(C,S){let et=n.get(C);if(C.version>0&&et.__version!==C.version){q(et,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,et.__webglTexture,i.TEXTURE0+S)}let V={[Rs]:i.REPEAT,[pn]:i.CLAMP_TO_EDGE,[ho]:i.MIRRORED_REPEAT},$={[Te]:i.NEAREST,[Pc]:i.NEAREST_MIPMAP_NEAREST,[gs]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[Mi]:i.LINEAR_MIPMAP_LINEAR},nt={[id]:i.NEVER,[ld]:i.ALWAYS,[sd]:i.LESS,[ph]:i.LEQUAL,[rd]:i.EQUAL,[cd]:i.GEQUAL,[ad]:i.GREATER,[od]:i.NOTEQUAL};function F(C,S,et){if(S.type===wn&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===qe||S.magFilter===Sa||S.magFilter===gs||S.magFilter===Mi||S.minFilter===qe||S.minFilter===Sa||S.minFilter===gs||S.minFilter===Mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),et?(i.texParameteri(C,i.TEXTURE_WRAP_S,V[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,V[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,V[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,$[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,$[S.minFilter])):(i.texParameteri(C,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(C,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(S.wrapS!==pn||S.wrapT!==pn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(C,i.TEXTURE_MAG_FILTER,R(S.magFilter)),i.texParameteri(C,i.TEXTURE_MIN_FILTER,R(S.minFilter)),S.minFilter!==Te&&S.minFilter!==qe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,nt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Te||S.minFilter!==gs&&S.minFilter!==Mi||S.type===wn&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===Cs&&t.has("OES_texture_half_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function G(C,S){let et=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",U));let rt=S.source,ct=f.get(rt);ct===void 0&&(ct={},f.set(rt,ct));let ot=H(S);if(ot!==C.__cacheKey){ct[ot]===void 0&&(ct[ot]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,et=!0),ct[ot].usedTimes++;let zt=ct[C.__cacheKey];zt!==void 0&&(ct[C.__cacheKey].usedTimes--,zt.usedTimes===0&&I(S)),C.__cacheKey=ot,C.__webglTexture=ct[ot].texture}return et}function Y(C,S,et){let rt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=i.TEXTURE_3D);let ct=G(C,S),ot=S.source;e.bindTexture(rt,C.__webglTexture,i.TEXTURE0+et);let zt=n.get(ot);if(ot.version!==zt.__version||ct===!0){e.activeTexture(i.TEXTURE0+et);let Ct=te.getPrimaries(te.workingColorSpace),ft=S.colorSpace===Zn?null:te.getPrimaries(S.colorSpace),gt=S.colorSpace===Zn||Ct===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let Bt=y(S)&&p(S.image)===!1,lt=m(S.image,Bt,!1,s.maxTextureSize);lt=qt(S,lt);let pe=p(lt)||o,Yt=r.convert(S.format,S.colorSpace),Tt=r.convert(S.type),vt=P(S.internalFormat,Yt,Tt,S.colorSpace,S.isVideoTexture);F(rt,S,pe);let Mt,Jt=S.mipmaps,Ft=o&&S.isVideoTexture!==!0&&vt!==dh,ae=zt.__version===void 0||ct===!0,O=ot.dataReady,mt=T(S,lt,pe);if(S.isDepthTexture)vt=i.DEPTH_COMPONENT,o?S.type===wn?vt=i.DEPTH_COMPONENT32F:S.type===Jn?vt=i.DEPTH_COMPONENT24:S.type===bi?vt=i.DEPTH24_STENCIL8:vt=i.DEPTH_COMPONENT16:S.type===wn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===Si&&vt===i.DEPTH_COMPONENT&&S.type!==ec&&S.type!==Jn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Jn,Tt=r.convert(S.type)),S.format===os&&vt===i.DEPTH_COMPONENT&&(vt=i.DEPTH_STENCIL,S.type!==bi&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=bi,Tt=r.convert(S.type))),ae&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,vt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,vt,lt.width,lt.height,0,Yt,Tt,null));else if(S.isDataTexture)if(Jt.length>0&&pe){Ft&&ae&&e.texStorage2D(i.TEXTURE_2D,mt,vt,Jt[0].width,Jt[0].height);for(let K=0,ht=Jt.length;K<ht;K++)Mt=Jt[K],Ft?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,Yt,Tt,Mt.data):e.texImage2D(i.TEXTURE_2D,K,vt,Mt.width,Mt.height,0,Yt,Tt,Mt.data);S.generateMipmaps=!1}else Ft?(ae&&e.texStorage2D(i.TEXTURE_2D,mt,vt,lt.width,lt.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,Yt,Tt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,vt,lt.width,lt.height,0,Yt,Tt,lt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ft&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,vt,Jt[0].width,Jt[0].height,lt.depth);for(let K=0,ht=Jt.length;K<ht;K++)Mt=Jt[K],S.format!==mn?Yt!==null?Ft?O&&e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,lt.depth,Yt,Mt.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,vt,Mt.width,Mt.height,lt.depth,0,Mt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Mt.width,Mt.height,lt.depth,Yt,Tt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,vt,Mt.width,Mt.height,lt.depth,0,Yt,Tt,Mt.data)}else{Ft&&ae&&e.texStorage2D(i.TEXTURE_2D,mt,vt,Jt[0].width,Jt[0].height);for(let K=0,ht=Jt.length;K<ht;K++)Mt=Jt[K],S.format!==mn?Yt!==null?Ft?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,Yt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,K,vt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Mt.width,Mt.height,Yt,Tt,Mt.data):e.texImage2D(i.TEXTURE_2D,K,vt,Mt.width,Mt.height,0,Yt,Tt,Mt.data)}else if(S.isDataArrayTexture)Ft?(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,vt,lt.width,lt.height,lt.depth),O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Yt,Tt,lt.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,vt,lt.width,lt.height,lt.depth,0,Yt,Tt,lt.data);else if(S.isData3DTexture)Ft?(ae&&e.texStorage3D(i.TEXTURE_3D,mt,vt,lt.width,lt.height,lt.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Yt,Tt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,vt,lt.width,lt.height,lt.depth,0,Yt,Tt,lt.data);else if(S.isFramebufferTexture){if(ae)if(Ft)e.texStorage2D(i.TEXTURE_2D,mt,vt,lt.width,lt.height);else{let K=lt.width,ht=lt.height;for(let xt=0;xt<mt;xt++)e.texImage2D(i.TEXTURE_2D,xt,vt,K,ht,0,Yt,Tt,null),K>>=1,ht>>=1}}else if(Jt.length>0&&pe){if(Ft&&ae){let K=de(Jt[0]);e.texStorage2D(i.TEXTURE_2D,mt,vt,K.width,K.height)}for(let K=0,ht=Jt.length;K<ht;K++)Mt=Jt[K],Ft?O&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,Yt,Tt,Mt):e.texImage2D(i.TEXTURE_2D,K,vt,Yt,Tt,Mt);S.generateMipmaps=!1}else if(Ft){if(ae){let K=de(lt);e.texStorage2D(i.TEXTURE_2D,mt,vt,K.width,K.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Yt,Tt,lt)}else e.texImage2D(i.TEXTURE_2D,0,vt,Yt,Tt,lt);x(S,pe)&&v(rt),zt.__version=ot.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function q(C,S,et){if(S.image.length!==6)return;let rt=G(C,S),ct=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+et);let ot=n.get(ct);if(ct.version!==ot.__version||rt===!0){e.activeTexture(i.TEXTURE0+et);let zt=te.getPrimaries(te.workingColorSpace),Ct=S.colorSpace===Zn?null:te.getPrimaries(S.colorSpace),ft=S.colorSpace===Zn||zt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let gt=S.isCompressedTexture||S.image[0].isCompressedTexture,Bt=S.image[0]&&S.image[0].isDataTexture,lt=[];for(let K=0;K<6;K++)!gt&&!Bt?lt[K]=m(S.image[K],!1,!0,s.maxCubemapSize):lt[K]=Bt?S.image[K].image:S.image[K],lt[K]=qt(S,lt[K]);let pe=lt[0],Yt=p(pe)||o,Tt=r.convert(S.format,S.colorSpace),vt=r.convert(S.type),Mt=P(S.internalFormat,Tt,vt,S.colorSpace),Jt=o&&S.isVideoTexture!==!0,Ft=ot.__version===void 0||rt===!0,ae=ct.dataReady,O=T(S,pe,Yt);F(i.TEXTURE_CUBE_MAP,S,Yt);let mt;if(gt){Jt&&Ft&&e.texStorage2D(i.TEXTURE_CUBE_MAP,O,Mt,pe.width,pe.height);for(let K=0;K<6;K++){mt=lt[K].mipmaps;for(let ht=0;ht<mt.length;ht++){let xt=mt[ht];S.format!==mn?Tt!==null?Jt?ae&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,0,0,xt.width,xt.height,Tt,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,Mt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,0,0,xt.width,xt.height,Tt,vt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,Mt,xt.width,xt.height,0,Tt,vt,xt.data)}}}else{if(mt=S.mipmaps,Jt&&Ft){mt.length>0&&O++;let K=de(lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,O,Mt,K.width,K.height)}for(let K=0;K<6;K++)if(Bt){Jt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,lt[K].width,lt[K].height,Tt,vt,lt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Mt,lt[K].width,lt[K].height,0,Tt,vt,lt[K].data);for(let ht=0;ht<mt.length;ht++){let Zt=mt[ht].image[K].image;Jt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,0,0,Zt.width,Zt.height,Tt,vt,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,Mt,Zt.width,Zt.height,0,Tt,vt,Zt.data)}}else{Jt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Tt,vt,lt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Mt,Tt,vt,lt[K]);for(let ht=0;ht<mt.length;ht++){let xt=mt[ht];Jt?ae&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,0,0,Tt,vt,xt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,Mt,Tt,vt,xt.image[K])}}}x(S,Yt)&&v(i.TEXTURE_CUBE_MAP),ot.__version=ct.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function W(C,S,et,rt,ct,ot){let zt=r.convert(et.format,et.colorSpace),Ct=r.convert(et.type),ft=P(et.internalFormat,zt,Ct,et.colorSpace);if(!n.get(S).__hasExternalTextures){let Bt=Math.max(1,S.width>>ot),lt=Math.max(1,S.height>>ot);ct===i.TEXTURE_3D||ct===i.TEXTURE_2D_ARRAY?e.texImage3D(ct,ot,ft,Bt,lt,S.depth,0,zt,Ct,null):e.texImage2D(ct,ot,ft,Bt,lt,0,zt,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),Xt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,ct,n.get(et).__webglTexture,0,wt(S)):(ct===i.TEXTURE_2D||ct>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,ct,n.get(et).__webglTexture,ot),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(C,S,et){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer&&!S.stencilBuffer){let rt=o===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(et||Xt(S)){let ct=S.depthTexture;ct&&ct.isDepthTexture&&(ct.type===wn?rt=i.DEPTH_COMPONENT32F:ct.type===Jn&&(rt=i.DEPTH_COMPONENT24));let ot=wt(S);Xt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,rt,S.width,S.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,rt,S.width,S.height)}else i.renderbufferStorage(i.RENDERBUFFER,rt,S.width,S.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,C)}else if(S.depthBuffer&&S.stencilBuffer){let rt=wt(S);et&&Xt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,i.DEPTH24_STENCIL8,S.width,S.height):Xt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,i.DEPTH24_STENCIL8,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,C)}else{let rt=S.textures;for(let ct=0;ct<rt.length;ct++){let ot=rt[ct],zt=r.convert(ot.format,ot.colorSpace),Ct=r.convert(ot.type),ft=P(ot.internalFormat,zt,Ct,ot.colorSpace),gt=wt(S);et&&Xt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt,ft,S.width,S.height):Xt(S)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt,ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ft,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),A(S.depthTexture,0);let rt=n.get(S.depthTexture).__webglTexture,ct=wt(S);if(S.depthTexture.format===Si)Xt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(S.depthTexture.format===os)Xt(S)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function yt(C){let S=n.get(C),et=C.isWebGLCubeRenderTarget===!0;if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(et)throw new Error("target.depthTexture not supported in Cube render targets");ut(S.__webglFramebuffer,C)}else if(et){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]=i.createRenderbuffer(),st(S.__webglDepthbuffer[rt],C,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=i.createRenderbuffer(),st(S.__webglDepthbuffer,C,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function k(C,S,et){let rt=n.get(C);S!==void 0&&W(rt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),et!==void 0&&yt(C)}function se(C){let S=C.texture,et=n.get(C),rt=n.get(S);C.addEventListener("dispose",J);let ct=C.textures,ot=C.isWebGLCubeRenderTarget===!0,zt=ct.length>1,Ct=p(C)||o;if(zt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=S.version,a.memory.textures++),ot){et.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(o&&S.mipmaps&&S.mipmaps.length>0){et.__webglFramebuffer[ft]=[];for(let gt=0;gt<S.mipmaps.length;gt++)et.__webglFramebuffer[ft][gt]=i.createFramebuffer()}else et.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){et.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)et.__webglFramebuffer[ft]=i.createFramebuffer()}else et.__webglFramebuffer=i.createFramebuffer();if(zt)if(s.drawBuffers)for(let ft=0,gt=ct.length;ft<gt;ft++){let Bt=n.get(ct[ft]);Bt.__webglTexture===void 0&&(Bt.__webglTexture=i.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&C.samples>0&&Xt(C)===!1){et.__webglMultisampledFramebuffer=i.createFramebuffer(),et.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,et.__webglMultisampledFramebuffer);for(let ft=0;ft<ct.length;ft++){let gt=ct[ft];et.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,et.__webglColorRenderbuffer[ft]);let Bt=r.convert(gt.format,gt.colorSpace),lt=r.convert(gt.type),pe=P(gt.internalFormat,Bt,lt,gt.colorSpace,C.isXRRenderTarget===!0),Yt=wt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,pe,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,et.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(et.__webglDepthRenderbuffer=i.createRenderbuffer(),st(et.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ot){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),F(i.TEXTURE_CUBE_MAP,S,Ct);for(let ft=0;ft<6;ft++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)W(et.__webglFramebuffer[ft][gt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,gt);else W(et.__webglFramebuffer[ft],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);x(S,Ct)&&v(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let ft=0,gt=ct.length;ft<gt;ft++){let Bt=ct[ft],lt=n.get(Bt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),F(i.TEXTURE_2D,Bt,Ct),W(et.__webglFramebuffer,C,Bt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),x(Bt,Ct)&&v(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(o?ft=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ft,rt.__webglTexture),F(ft,S,Ct),o&&S.mipmaps&&S.mipmaps.length>0)for(let gt=0;gt<S.mipmaps.length;gt++)W(et.__webglFramebuffer[gt],C,S,i.COLOR_ATTACHMENT0,ft,gt);else W(et.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,ft,0);x(S,Ct)&&v(ft),e.unbindTexture()}C.depthBuffer&&yt(C)}function St(C){let S=p(C)||o,et=C.textures;for(let rt=0,ct=et.length;rt<ct;rt++){let ot=et[rt];if(x(ot,S)){let zt=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ct=n.get(ot).__webglTexture;e.bindTexture(zt,Ct),v(zt),e.unbindTexture()}}}function Nt(C){if(o&&C.samples>0&&Xt(C)===!1){let S=C.textures,et=C.width,rt=C.height,ct=i.COLOR_BUFFER_BIT,ot=[],zt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=n.get(C),ft=S.length>1;if(ft)for(let gt=0;gt<S.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglFramebuffer);for(let gt=0;gt<S.length;gt++){ot.push(i.COLOR_ATTACHMENT0+gt),C.depthBuffer&&ot.push(zt);let Bt=Ct.__ignoreDepthValues!==void 0?Ct.__ignoreDepthValues:!1;if(Bt===!1&&(C.depthBuffer&&(ct|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&(ct|=i.STENCIL_BUFFER_BIT)),ft&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[gt]),Bt===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[zt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[zt])),ft){let lt=n.get(S[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,et,rt,0,0,et,rt,ct,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let gt=0;gt<S.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,Ct.__webglColorRenderbuffer[gt]);let Bt=n.get(S[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ct.__webglMultisampledFramebuffer)}}function wt(C){return Math.min(s.maxSamples,C.samples)}function Xt(C){let S=n.get(C);return o&&C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Gt(C){let S=a.render.frame;u.get(C)!==S&&(u.set(C,S),C.update())}function qt(C,S){let et=C.colorSpace,rt=C.format,ct=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||C.format===uo||et!==si&&et!==Zn&&(te.getTransfer(et)===re?o===!1?t.has("EXT_sRGB")===!0&&rt===mn?(C.format=uo,C.minFilter=qe,C.generateMipmaps=!1):S=Rr.sRGBToLinear(S):(rt!==mn||ct!==Qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",et)),S}function de(C){return typeof HTMLImageElement!="undefined"&&C instanceof HTMLImageElement?(h.width=C.naturalWidth||C.width,h.height=C.naturalHeight||C.height):typeof VideoFrame!="undefined"&&C instanceof VideoFrame?(h.width=C.displayWidth,h.height=C.displayHeight):(h.width=C.width,h.height=C.height),h}this.allocateTextureUnit=z,this.resetTextureUnits=b,this.setTexture2D=A,this.setTexture2DArray=E,this.setTexture3D=L,this.setTextureCube=D,this.rebindTextures=k,this.setupRenderTarget=se,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=W,this.useMultisampledRTT=Xt}function ig(i,t,e){let n=e.isWebGL2;function s(r,a=Zn){let o,c=te.getTransfer(a);if(r===Qn)return i.UNSIGNED_BYTE;if(r===ah)return i.UNSIGNED_SHORT_4_4_4_4;if(r===oh)return i.UNSIGNED_SHORT_5_5_5_1;if(r===Yu)return i.BYTE;if(r===$u)return i.SHORT;if(r===ec)return i.UNSIGNED_SHORT;if(r===rh)return i.INT;if(r===Jn)return i.UNSIGNED_INT;if(r===wn)return i.FLOAT;if(r===Cs)return n?i.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Zu)return i.ALPHA;if(r===mn)return i.RGBA;if(r===Ju)return i.LUMINANCE;if(r===Ku)return i.LUMINANCE_ALPHA;if(r===Si)return i.DEPTH_COMPONENT;if(r===os)return i.DEPTH_STENCIL;if(r===uo)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===ch)return i.RED;if(r===lh)return i.RED_INTEGER;if(r===ju)return i.RG;if(r===hh)return i.RG_INTEGER;if(r===uh)return i.RGBA_INTEGER;if(r===wa||r===Ea||r===Ta||r===Aa)if(c===re)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===wa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ta)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===wa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ea)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ta)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Aa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ic||r===Lc||r===Dc||r===Nc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Ic)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Lc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Dc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Nc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===dh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Uc||r===Oc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Uc)return c===re?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Oc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Fc||r===kc||r===zc||r===Bc||r===Hc||r===Vc||r===Gc||r===Wc||r===Xc||r===qc||r===Yc||r===$c||r===Zc||r===Jc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Fc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===kc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===zc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Bc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Hc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Vc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Gc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Wc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Xc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===qc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Yc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===$c)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Zc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Jc)return c===re?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ra||r===Kc||r===jc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Ra)return c===re?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Kc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===jc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Qu||r===Qc||r===tl||r===el)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ra)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Qc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===tl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===el)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===bi?n?i.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Ro=class extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Lt=class extends Ce{constructor(){super(),this.isGroup=!0,this.type="Group"}},sg={type:"move"},ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Lt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Lt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Lt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(l,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(sg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Lt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},rg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Co=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let n=e.cameras[0].viewport,s=new sn({extensions:{fragDepth:!0},vertexShader:rg,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Rt(new Tn(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},Po=class extends ei{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,_=new Co,m=e.getContextAttributes(),p=null,y=null,x=[],v=[],P=new pt,T=null,R=new He;R.layers.enable(1),R.viewport=new be;let U=new He;U.layers.enable(2),U.viewport=new be;let J=[R,U],M=new Ro;M.layers.enable(1),M.layers.enable(2);let I=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(F){let G=x[F];return G===void 0&&(G=new ws,x[F]=G),G.getTargetRaySpace()},this.getControllerGrip=function(F){let G=x[F];return G===void 0&&(G=new ws,x[F]=G),G.getGripSpace()},this.getHand=function(F){let G=x[F];return G===void 0&&(G=new ws,x[F]=G),G.getHandSpace()};function at(F){let G=v.indexOf(F.inputSource);if(G===-1)return;let Y=x[G];Y!==void 0&&(Y.update(F.inputSource,F.frame,l||a),Y.dispatchEvent({type:F.type,data:F.inputSource}))}function b(){s.removeEventListener("select",at),s.removeEventListener("selectstart",at),s.removeEventListener("selectend",at),s.removeEventListener("squeeze",at),s.removeEventListener("squeezestart",at),s.removeEventListener("squeezeend",at),s.removeEventListener("end",b),s.removeEventListener("inputsourceschange",z);for(let F=0;F<x.length;F++){let G=v[F];G!==null&&(v[F]=null,x[F].disconnect(G))}I=null,it=null,_.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(F){r=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(F){o=F,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(F){l=F},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(F){if(s=F,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",at),s.addEventListener("selectstart",at),s.addEventListener("selectend",at),s.addEventListener("squeeze",at),s.addEventListener("squeezestart",at),s.addEventListener("squeezeend",at),s.addEventListener("end",b),s.addEventListener("inputsourceschange",z),m.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let G={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,G),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Bn(f.framebufferWidth,f.framebufferHeight,{format:mn,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let G=null,Y=null,q=null;m.depth&&(q=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,G=m.stencil?os:Si,Y=m.stencil?bi:Jn);let W={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(W),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new Bn(d.textureWidth,d.textureHeight,{format:mn,type:Qn,depthTexture:new kr(d.textureWidth,d.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,G),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let st=t.properties.get(y);st.__ignoreDepthValues=d.ignoreDepthValues}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function z(F){for(let G=0;G<F.removed.length;G++){let Y=F.removed[G],q=v.indexOf(Y);q>=0&&(v[q]=null,x[q].disconnect(Y))}for(let G=0;G<F.added.length;G++){let Y=F.added[G],q=v.indexOf(Y);if(q===-1){for(let st=0;st<x.length;st++)if(st>=v.length){v.push(Y),q=st;break}else if(v[st]===null){v[st]=Y,q=st;break}if(q===-1)break}let W=x[q];W&&W.connect(Y)}}let H=new N,A=new N;function E(F,G,Y){H.setFromMatrixPosition(G.matrixWorld),A.setFromMatrixPosition(Y.matrixWorld);let q=H.distanceTo(A),W=G.projectionMatrix.elements,st=Y.projectionMatrix.elements,ut=W[14]/(W[10]-1),yt=W[14]/(W[10]+1),k=(W[9]+1)/W[5],se=(W[9]-1)/W[5],St=(W[8]-1)/W[0],Nt=(st[8]+1)/st[0],wt=ut*St,Xt=ut*Nt,Gt=q/(-St+Nt),qt=Gt*-St;G.matrixWorld.decompose(F.position,F.quaternion,F.scale),F.translateX(qt),F.translateZ(Gt),F.matrixWorld.compose(F.position,F.quaternion,F.scale),F.matrixWorldInverse.copy(F.matrixWorld).invert();let de=ut+Gt,C=yt+Gt,S=wt-qt,et=Xt+(q-qt),rt=k*yt/C*de,ct=se*yt/C*de;F.projectionMatrix.makePerspective(S,et,rt,ct,de,C),F.projectionMatrixInverse.copy(F.projectionMatrix).invert()}function L(F,G){G===null?F.matrixWorld.copy(F.matrix):F.matrixWorld.multiplyMatrices(G.matrixWorld,F.matrix),F.matrixWorldInverse.copy(F.matrixWorld).invert()}this.updateCamera=function(F){if(s===null)return;_.texture!==null&&(F.near=_.depthNear,F.far=_.depthFar),M.near=U.near=R.near=F.near,M.far=U.far=R.far=F.far,(I!==M.near||it!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),I=M.near,it=M.far,R.near=I,R.far=it,U.near=I,U.far=it,R.updateProjectionMatrix(),U.updateProjectionMatrix(),F.updateProjectionMatrix());let G=F.parent,Y=M.cameras;L(M,G);for(let q=0;q<Y.length;q++)L(Y[q],G);Y.length===2?E(M,R,U):M.projectionMatrix.copy(R.projectionMatrix),D(F,M,G)};function D(F,G,Y){Y===null?F.matrix.copy(G.matrixWorld):(F.matrix.copy(Y.matrixWorld),F.matrix.invert(),F.matrix.multiply(G.matrixWorld)),F.matrix.decompose(F.position,F.quaternion,F.scale),F.updateMatrixWorld(!0),F.projectionMatrix.copy(G.projectionMatrix),F.projectionMatrixInverse.copy(G.projectionMatrixInverse),F.isPerspectiveCamera&&(F.fov=fo*2*Math.atan(1/F.projectionMatrix.elements[5]),F.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(F){c=F,d!==null&&(d.fixedFoveation=F),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=F)},this.hasDepthSensing=function(){return _.texture!==null};let V=null;function $(F,G){if(h=G.getViewerPose(l||a),g=G,h!==null){let Y=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let q=!1;Y.length!==M.cameras.length&&(M.cameras.length=0,q=!0);for(let st=0;st<Y.length;st++){let ut=Y[st],yt=null;if(f!==null)yt=f.getViewport(ut);else{let se=u.getViewSubImage(d,ut);yt=se.viewport,st===0&&(t.setRenderTargetTextures(y,se.colorTexture,d.ignoreDepthValues?void 0:se.depthStencilTexture),t.setRenderTarget(y))}let k=J[st];k===void 0&&(k=new He,k.layers.enable(st),k.viewport=new be,J[st]=k),k.matrix.fromArray(ut.transform.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale),k.projectionMatrix.fromArray(ut.projectionMatrix),k.projectionMatrixInverse.copy(k.projectionMatrix).invert(),k.viewport.set(yt.x,yt.y,yt.width,yt.height),st===0&&(M.matrix.copy(k.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),q===!0&&M.cameras.push(k)}let W=s.enabledFeatures;if(W&&W.includes("depth-sensing")){let st=u.getDepthInformation(Y[0]);st&&st.isValid&&st.texture&&_.init(t,st,s.renderState)}}for(let Y=0;Y<x.length;Y++){let q=v[Y],W=x[Y];q!==null&&W!==void 0&&W.update(q,G,l||a)}_.render(t,M),V&&V(F,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),g=null}let nt=new _h;nt.setAnimationLoop($),this.setAnimationLoop=function(F){V=F},this.dispose=function(){}}},xi=new En,og=new ee;function cg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,xh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,v)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,y,x):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),x=y.envMap,v=y.envMapRotation;if(x&&(m.envMap.value=x,xi.copy(v),xi.x*=-1,xi.y*=-1,xi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),m.envMapRotation.value.setFromMatrix4(og.makeRotationFromEuler(xi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let P=i._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*P,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fe&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function lg(i,t,e,n){let s={},r={},a=[],o=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(y,x){let v=x.program;n.uniformBlockBinding(y,v)}function l(y,x){let v=s[y.id];v===void 0&&(g(y),v=h(y),s[y.id]=v,y.addEventListener("dispose",m));let P=x.program;n.updateUBOMapping(y,P);let T=t.render.frame;r[y.id]!==T&&(d(y),r[y.id]=T)}function h(y){let x=u();y.__bindingPointIndex=x;let v=i.createBuffer(),P=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=s[y.id],v=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let T=0,R=v.length;T<R;T++){let U=Array.isArray(v[T])?v[T]:[v[T]];for(let J=0,M=U.length;J<M;J++){let I=U[J];if(f(I,T,J,P)===!0){let it=I.__offset,at=Array.isArray(I.value)?I.value:[I.value],b=0;for(let z=0;z<at.length;z++){let H=at[z],A=_(H);typeof H=="number"||typeof H=="boolean"?(I.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,it+b,I.__data)):H.isMatrix3?(I.__data[0]=H.elements[0],I.__data[1]=H.elements[1],I.__data[2]=H.elements[2],I.__data[3]=0,I.__data[4]=H.elements[3],I.__data[5]=H.elements[4],I.__data[6]=H.elements[5],I.__data[7]=0,I.__data[8]=H.elements[6],I.__data[9]=H.elements[7],I.__data[10]=H.elements[8],I.__data[11]=0):(H.toArray(I.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,it,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,x,v,P){let T=y.value,R=x+"_"+v;if(P[R]===void 0)return typeof T=="number"||typeof T=="boolean"?P[R]=T:P[R]=T.clone(),!0;{let U=P[R];if(typeof T=="number"||typeof T=="boolean"){if(U!==T)return P[R]=T,!0}else if(U.equals(T)===!1)return U.copy(T),!0}return!1}function g(y){let x=y.uniforms,v=0,P=16;for(let R=0,U=x.length;R<U;R++){let J=Array.isArray(x[R])?x[R]:[x[R]];for(let M=0,I=J.length;M<I;M++){let it=J[M],at=Array.isArray(it.value)?it.value:[it.value];for(let b=0,z=at.length;b<z;b++){let H=at[b],A=_(H),E=v%P;E!==0&&P-E<A.boundary&&(v+=P-E),it.__data=new Float32Array(A.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=v,v+=A.storage}}}let T=v%P;return T>0&&(v+=P-T),y.__size=v,y.__cache={},this}function _(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Ls=class{constructor(t={}){let{canvas:e=ud(),context:n=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=a;let f=new Uint32Array(4),g=new Int32Array(4),_=null,m=null,p=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ae,this._useLegacyLights=!1,this.toneMapping=jn,this.toneMappingExposure=1;let x=this,v=!1,P=0,T=0,R=null,U=-1,J=null,M=new be,I=new be,it=null,at=new It(0),b=0,z=e.width,H=e.height,A=1,E=null,L=null,D=new be(0,0,z,H),V=new be(0,0,z,H),$=!1,nt=new Is,F=!1,G=!1,Y=null,q=new ee,W=new pt,st=new N,ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function yt(){return R===null?A:1}let k=n;function se(w,B){for(let j=0;j<w.length;j++){let Q=w[j],Z=e.getContext(Q,B);if(Z!==null)return Z}return null}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r162"),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",mt,!1),k===null){let B=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&B.shift(),k=se(B,w),k===null)throw se(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&k instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),k.getShaderPrecisionFormat===void 0&&(k.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let St,Nt,wt,Xt,Gt,qt,de,C,S,et,rt,ct,ot,zt,Ct,ft,gt,Bt,lt,pe,Yt,Tt,vt,Mt;function Jt(){St=new Em(k),Nt=new ym(k,St,t),St.init(Nt),Tt=new ig(k,St,Nt),wt=new eg(k,St,Nt),Xt=new Rm(k),Gt=new G0,qt=new ng(k,St,wt,Gt,Nt,Tt,Xt),de=new Mm(x),C=new wm(x),S=new Dd(k,Nt),vt=new xm(k,St,S,Nt),et=new Tm(k,S,Xt,vt),rt=new Lm(k,et,S,Xt),lt=new Im(k,Nt,qt),ft=new vm(Gt),ct=new V0(x,de,C,St,Nt,vt,ft),ot=new cg(x,Gt),zt=new X0,Ct=new K0(St,Nt),Bt=new gm(x,de,C,wt,rt,d,c),gt=new tg(x,rt,Nt),Mt=new lg(k,Xt,Nt,wt),pe=new _m(k,St,Xt,Nt),Yt=new Am(k,St,Xt,Nt),Xt.programs=ct.programs,x.capabilities=Nt,x.extensions=St,x.properties=Gt,x.renderLists=zt,x.shadowMap=gt,x.state=wt,x.info=Xt}Jt();let Ft=new Po(x,k);this.xr=Ft,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let w=St.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=St.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return A},this.setPixelRatio=function(w){w!==void 0&&(A=w,this.setSize(z,H,!1))},this.getSize=function(w){return w.set(z,H)},this.setSize=function(w,B,j=!0){if(Ft.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=w,H=B,e.width=Math.floor(w*A),e.height=Math.floor(B*A),j===!0&&(e.style.width=w+"px",e.style.height=B+"px"),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(z*A,H*A).floor()},this.setDrawingBufferSize=function(w,B,j){z=w,H=B,A=j,e.width=Math.floor(w*j),e.height=Math.floor(B*j),this.setViewport(0,0,w,B)},this.getCurrentViewport=function(w){return w.copy(M)},this.getViewport=function(w){return w.copy(D)},this.setViewport=function(w,B,j,Q){w.isVector4?D.set(w.x,w.y,w.z,w.w):D.set(w,B,j,Q),wt.viewport(M.copy(D).multiplyScalar(A).round())},this.getScissor=function(w){return w.copy(V)},this.setScissor=function(w,B,j,Q){w.isVector4?V.set(w.x,w.y,w.z,w.w):V.set(w,B,j,Q),wt.scissor(I.copy(V).multiplyScalar(A).round())},this.getScissorTest=function(){return $},this.setScissorTest=function(w){wt.setScissorTest($=w)},this.setOpaqueSort=function(w){E=w},this.setTransparentSort=function(w){L=w},this.getClearColor=function(w){return w.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(w=!0,B=!0,j=!0){let Q=0;if(w){let Z=!1;if(R!==null){let _t=R.texture.format;Z=_t===uh||_t===hh||_t===lh}if(Z){let _t=R.texture.type,bt=_t===Qn||_t===Jn||_t===ec||_t===bi||_t===ah||_t===oh,At=Bt.getClearColor(),Pt=Bt.getClearAlpha(),Wt=At.r,Ut=At.g,kt=At.b;bt?(f[0]=Wt,f[1]=Ut,f[2]=kt,f[3]=Pt,k.clearBufferuiv(k.COLOR,0,f)):(g[0]=Wt,g[1]=Ut,g[2]=kt,g[3]=Pt,k.clearBufferiv(k.COLOR,0,g))}else Q|=k.COLOR_BUFFER_BIT}B&&(Q|=k.DEPTH_BUFFER_BIT),j&&(Q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),zt.dispose(),Ct.dispose(),Gt.dispose(),de.dispose(),C.dispose(),rt.dispose(),vt.dispose(),Mt.dispose(),ct.dispose(),Ft.dispose(),Ft.removeEventListener("sessionstart",tn),Ft.removeEventListener("sessionend",ie),Y&&(Y.dispose(),Y=null),ze.stop()};function ae(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let w=Xt.autoReset,B=gt.enabled,j=gt.autoUpdate,Q=gt.needsUpdate,Z=gt.type;Jt(),Xt.autoReset=w,gt.enabled=B,gt.autoUpdate=j,gt.needsUpdate=Q,gt.type=Z}function mt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function K(w){let B=w.target;B.removeEventListener("dispose",K),ht(B)}function ht(w){xt(w),Gt.remove(w)}function xt(w){let B=Gt.get(w).programs;B!==void 0&&(B.forEach(function(j){ct.releaseProgram(j)}),w.isShaderMaterial&&ct.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,j,Q,Z,_t){B===null&&(B=ut);let bt=Z.isMesh&&Z.matrixWorld.determinant()<0,At=hu(w,B,j,Q,Z);wt.setMaterial(Q,bt);let Pt=j.index,Wt=1;if(Q.wireframe===!0){if(Pt=et.getWireframeAttribute(j),Pt===void 0)return;Wt=2}let Ut=j.drawRange,kt=j.attributes.position,fe=Ut.start*Wt,Ze=(Ut.start+Ut.count)*Wt;_t!==null&&(fe=Math.max(fe,_t.start*Wt),Ze=Math.min(Ze,(_t.start+_t.count)*Wt)),Pt!==null?(fe=Math.max(fe,0),Ze=Math.min(Ze,Pt.count)):kt!=null&&(fe=Math.max(fe,0),Ze=Math.min(Ze,kt.count));let ve=Ze-fe;if(ve<0||ve===1/0)return;vt.setup(Z,Q,At,j,Pt);let In,le=pe;if(Pt!==null&&(In=S.get(Pt),le=Yt,le.setIndex(In)),Z.isMesh)Q.wireframe===!0?(wt.setLineWidth(Q.wireframeLinewidth*yt()),le.setMode(k.LINES)):le.setMode(k.TRIANGLES);else if(Z.isLine){let Ht=Q.linewidth;Ht===void 0&&(Ht=1),wt.setLineWidth(Ht*yt()),Z.isLineSegments?le.setMode(k.LINES):Z.isLineLoop?le.setMode(k.LINE_LOOP):le.setMode(k.LINE_STRIP)}else Z.isPoints?le.setMode(k.POINTS):Z.isSprite&&le.setMode(k.TRIANGLES);if(Z.isBatchedMesh)le.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else if(Z.isInstancedMesh)le.renderInstances(fe,ve,Z.count);else if(j.isInstancedBufferGeometry){let Ht=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,ya=Math.min(j.instanceCount,Ht);le.renderInstances(fe,ve,ya)}else le.render(fe,ve)};function Zt(w,B,j){w.transparent===!0&&w.side===Ve&&w.forceSinglePass===!1?(w.side=Fe,w.needsUpdate=!0,$s(w,B,j),w.side=ti,w.needsUpdate=!0,$s(w,B,j),w.side=Ve):$s(w,B,j)}this.compile=function(w,B,j=null){j===null&&(j=w),m=Ct.get(j),m.init(),y.push(m),j.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),w!==j&&w.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(m.pushLight(Z),Z.castShadow&&m.pushShadow(Z))}),m.setupLights(x._useLegacyLights);let Q=new Set;return w.traverse(function(Z){let _t=Z.material;if(_t)if(Array.isArray(_t))for(let bt=0;bt<_t.length;bt++){let At=_t[bt];Zt(At,j,Z),Q.add(At)}else Zt(_t,j,Z),Q.add(_t)}),y.pop(),m=null,Q},this.compileAsync=function(w,B,j=null){let Q=this.compile(w,B,j);return new Promise(Z=>{function _t(){if(Q.forEach(function(bt){Gt.get(bt).currentProgram.isReady()&&Q.delete(bt)}),Q.size===0){Z(w);return}setTimeout(_t,10)}St.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let ne=null;function Ee(w){ne&&ne(w)}function tn(){ze.stop()}function ie(){ze.start()}let ze=new _h;ze.setAnimationLoop(Ee),typeof self!="undefined"&&ze.setContext(self),this.setAnimationLoop=function(w){ne=w,Ft.setAnimationLoop(w),w===null?ze.stop():ze.start()},Ft.addEventListener("sessionstart",tn),Ft.addEventListener("sessionend",ie),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Ft.enabled===!0&&Ft.isPresenting===!0&&(Ft.cameraAutoUpdate===!0&&Ft.updateCamera(B),B=Ft.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,B,R),m=Ct.get(w,y.length),m.init(),y.push(m),q.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),nt.setFromProjectionMatrix(q),G=this.localClippingEnabled,F=ft.init(this.clippingPlanes,G),_=zt.get(w,p.length),_.init(),p.push(_),bn(w,B,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(E,L),this.info.render.frame++,F===!0&&ft.beginShadows();let j=m.state.shadowsArray;if(gt.render(j,w,B),F===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Ft.enabled===!1||Ft.isPresenting===!1||Ft.hasDepthSensing()===!1)&&Bt.render(_,w),m.setupLights(x._useLegacyLights),B.isArrayCamera){let Q=B.cameras;for(let Z=0,_t=Q.length;Z<_t;Z++){let bt=Q[Z];_c(_,w,bt,bt.viewport)}}else _c(_,w,B);R!==null&&(qt.updateMultisampleRenderTarget(R),qt.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(x,w,B),vt.resetDefaultState(),U=-1,J=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function bn(w,B,j,Q){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)j=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||nt.intersectsSprite(w)){Q&&st.setFromMatrixPosition(w.matrixWorld).applyMatrix4(q);let bt=rt.update(w),At=w.material;At.visible&&_.push(w,bt,At,j,st.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||nt.intersectsObject(w))){let bt=rt.update(w),At=w.material;if(Q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),st.copy(w.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),st.copy(bt.boundingSphere.center)),st.applyMatrix4(w.matrixWorld).applyMatrix4(q)),Array.isArray(At)){let Pt=bt.groups;for(let Wt=0,Ut=Pt.length;Wt<Ut;Wt++){let kt=Pt[Wt],fe=At[kt.materialIndex];fe&&fe.visible&&_.push(w,bt,fe,j,st.z,kt)}}else At.visible&&_.push(w,bt,At,j,st.z,null)}}let _t=w.children;for(let bt=0,At=_t.length;bt<At;bt++)bn(_t[bt],B,j,Q)}function _c(w,B,j,Q){let Z=w.opaque,_t=w.transmissive,bt=w.transparent;m.setupLightsView(j),F===!0&&ft.setGlobalState(x.clippingPlanes,j),_t.length>0&&lu(Z,_t,B,j),Q&&wt.viewport(M.copy(Q)),Z.length>0&&Ys(Z,B,j),_t.length>0&&Ys(_t,B,j),bt.length>0&&Ys(bt,B,j),wt.buffers.depth.setTest(!0),wt.buffers.depth.setMask(!0),wt.buffers.color.setMask(!0),wt.setPolygonOffset(!1)}function lu(w,B,j,Q){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;let _t=Nt.isWebGL2;Y===null&&(Y=new Bn(1,1,{generateMipmaps:!0,type:St.has("EXT_color_buffer_half_float")?Cs:Qn,minFilter:Mi,samples:_t?4:0})),x.getDrawingBufferSize(W),_t?Y.setSize(W.x,W.y):Y.setSize(po(W.x),po(W.y));let bt=x.getRenderTarget();x.setRenderTarget(Y),x.getClearColor(at),b=x.getClearAlpha(),b<1&&x.setClearColor(16777215,.5),x.clear();let At=x.toneMapping;x.toneMapping=jn,Ys(w,j,Q),qt.updateMultisampleRenderTarget(Y),qt.updateRenderTargetMipmap(Y);let Pt=!1;for(let Wt=0,Ut=B.length;Wt<Ut;Wt++){let kt=B[Wt],fe=kt.object,Ze=kt.geometry,ve=kt.material,In=kt.group;if(ve.side===Ve&&fe.layers.test(Q.layers)){let le=ve.side;ve.side=Fe,ve.needsUpdate=!0,yc(fe,j,Q,Ze,ve,In),ve.side=le,ve.needsUpdate=!0,Pt=!0}}Pt===!0&&(qt.updateMultisampleRenderTarget(Y),qt.updateRenderTargetMipmap(Y)),x.setRenderTarget(bt),x.setClearColor(at,b),x.toneMapping=At}function Ys(w,B,j){let Q=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,_t=w.length;Z<_t;Z++){let bt=w[Z],At=bt.object,Pt=bt.geometry,Wt=Q===null?bt.material:Q,Ut=bt.group;At.layers.test(j.layers)&&yc(At,B,j,Pt,Wt,Ut)}}function yc(w,B,j,Q,Z,_t){w.onBeforeRender(x,B,j,Q,Z,_t),w.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Z.onBeforeRender(x,B,j,Q,w,_t),Z.transparent===!0&&Z.side===Ve&&Z.forceSinglePass===!1?(Z.side=Fe,Z.needsUpdate=!0,x.renderBufferDirect(j,B,Q,Z,w,_t),Z.side=ti,Z.needsUpdate=!0,x.renderBufferDirect(j,B,Q,Z,w,_t),Z.side=Ve):x.renderBufferDirect(j,B,Q,Z,w,_t),w.onAfterRender(x,B,j,Q,Z,_t)}function $s(w,B,j){B.isScene!==!0&&(B=ut);let Q=Gt.get(w),Z=m.state.lights,_t=m.state.shadowsArray,bt=Z.state.version,At=ct.getParameters(w,Z.state,_t,B,j),Pt=ct.getProgramCacheKey(At),Wt=Q.programs;Q.environment=w.isMeshStandardMaterial?B.environment:null,Q.fog=B.fog,Q.envMap=(w.isMeshStandardMaterial?C:de).get(w.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Wt===void 0&&(w.addEventListener("dispose",K),Wt=new Map,Q.programs=Wt);let Ut=Wt.get(Pt);if(Ut!==void 0){if(Q.currentProgram===Ut&&Q.lightsStateVersion===bt)return Mc(w,At),Ut}else At.uniforms=ct.getUniforms(w),w.onBuild(j,At,x),w.onBeforeCompile(At,x),Ut=ct.acquireProgram(At,Pt),Wt.set(Pt,Ut),Q.uniforms=At.uniforms;let kt=Q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(kt.clippingPlanes=ft.uniform),Mc(w,At),Q.needsLights=du(w),Q.lightsStateVersion=bt,Q.needsLights&&(kt.ambientLightColor.value=Z.state.ambient,kt.lightProbe.value=Z.state.probe,kt.directionalLights.value=Z.state.directional,kt.directionalLightShadows.value=Z.state.directionalShadow,kt.spotLights.value=Z.state.spot,kt.spotLightShadows.value=Z.state.spotShadow,kt.rectAreaLights.value=Z.state.rectArea,kt.ltc_1.value=Z.state.rectAreaLTC1,kt.ltc_2.value=Z.state.rectAreaLTC2,kt.pointLights.value=Z.state.point,kt.pointLightShadows.value=Z.state.pointShadow,kt.hemisphereLights.value=Z.state.hemi,kt.directionalShadowMap.value=Z.state.directionalShadowMap,kt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,kt.spotShadowMap.value=Z.state.spotShadowMap,kt.spotLightMatrix.value=Z.state.spotLightMatrix,kt.spotLightMap.value=Z.state.spotLightMap,kt.pointShadowMap.value=Z.state.pointShadowMap,kt.pointShadowMatrix.value=Z.state.pointShadowMatrix),Q.currentProgram=Ut,Q.uniformsList=null,Ut}function vc(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=ss.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function Mc(w,B){let j=Gt.get(w);j.outputColorSpace=B.outputColorSpace,j.batching=B.batching,j.instancing=B.instancing,j.instancingColor=B.instancingColor,j.instancingMorph=B.instancingMorph,j.skinning=B.skinning,j.morphTargets=B.morphTargets,j.morphNormals=B.morphNormals,j.morphColors=B.morphColors,j.morphTargetsCount=B.morphTargetsCount,j.numClippingPlanes=B.numClippingPlanes,j.numIntersection=B.numClipIntersection,j.vertexAlphas=B.vertexAlphas,j.vertexTangents=B.vertexTangents,j.toneMapping=B.toneMapping}function hu(w,B,j,Q,Z){B.isScene!==!0&&(B=ut),qt.resetTextureUnits();let _t=B.fog,bt=Q.isMeshStandardMaterial?B.environment:null,At=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:si,Pt=(Q.isMeshStandardMaterial?C:de).get(Q.envMap||bt),Wt=Q.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ut=!!j.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),kt=!!j.morphAttributes.position,fe=!!j.morphAttributes.normal,Ze=!!j.morphAttributes.color,ve=jn;Q.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ve=x.toneMapping);let In=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,le=In!==void 0?In.length:0,Ht=Gt.get(Q),ya=m.state.lights;if(F===!0&&(G===!0||w!==J)){let en=w===J&&Q.id===U;ft.setState(Q,w,en)}let oe=!1;Q.version===Ht.__version?(Ht.needsLights&&Ht.lightsStateVersion!==ya.state.version||Ht.outputColorSpace!==At||Z.isBatchedMesh&&Ht.batching===!1||!Z.isBatchedMesh&&Ht.batching===!0||Z.isInstancedMesh&&Ht.instancing===!1||!Z.isInstancedMesh&&Ht.instancing===!0||Z.isSkinnedMesh&&Ht.skinning===!1||!Z.isSkinnedMesh&&Ht.skinning===!0||Z.isInstancedMesh&&Ht.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ht.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ht.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ht.instancingMorph===!1&&Z.morphTexture!==null||Ht.envMap!==Pt||Q.fog===!0&&Ht.fog!==_t||Ht.numClippingPlanes!==void 0&&(Ht.numClippingPlanes!==ft.numPlanes||Ht.numIntersection!==ft.numIntersection)||Ht.vertexAlphas!==Wt||Ht.vertexTangents!==Ut||Ht.morphTargets!==kt||Ht.morphNormals!==fe||Ht.morphColors!==Ze||Ht.toneMapping!==ve||Nt.isWebGL2===!0&&Ht.morphTargetsCount!==le)&&(oe=!0):(oe=!0,Ht.__version=Q.version);let hi=Ht.currentProgram;oe===!0&&(hi=$s(Q,B,Z));let bc=!1,ms=!1,va=!1,Ne=hi.getUniforms(),ui=Ht.uniforms;if(wt.useProgram(hi.program)&&(bc=!0,ms=!0,va=!0),Q.id!==U&&(U=Q.id,ms=!0),bc||J!==w){Ne.setValue(k,"projectionMatrix",w.projectionMatrix),Ne.setValue(k,"viewMatrix",w.matrixWorldInverse);let en=Ne.map.cameraPosition;en!==void 0&&en.setValue(k,st.setFromMatrixPosition(w.matrixWorld)),Nt.logarithmicDepthBuffer&&Ne.setValue(k,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Ne.setValue(k,"isOrthographic",w.isOrthographicCamera===!0),J!==w&&(J=w,ms=!0,va=!0)}if(Z.isSkinnedMesh){Ne.setOptional(k,Z,"bindMatrix"),Ne.setOptional(k,Z,"bindMatrixInverse");let en=Z.skeleton;en&&(Nt.floatVertexTextures?(en.boneTexture===null&&en.computeBoneTexture(),Ne.setValue(k,"boneTexture",en.boneTexture,qt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Z.isBatchedMesh&&(Ne.setOptional(k,Z,"batchingTexture"),Ne.setValue(k,"batchingTexture",Z._matricesTexture,qt));let Ma=j.morphAttributes;if((Ma.position!==void 0||Ma.normal!==void 0||Ma.color!==void 0&&Nt.isWebGL2===!0)&&lt.update(Z,j,hi),(ms||Ht.receiveShadow!==Z.receiveShadow)&&(Ht.receiveShadow=Z.receiveShadow,Ne.setValue(k,"receiveShadow",Z.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(ui.envMap.value=Pt,ui.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),ms&&(Ne.setValue(k,"toneMappingExposure",x.toneMappingExposure),Ht.needsLights&&uu(ui,va),_t&&Q.fog===!0&&ot.refreshFogUniforms(ui,_t),ot.refreshMaterialUniforms(ui,Q,A,H,Y),ss.upload(k,vc(Ht),ui,qt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(ss.upload(k,vc(Ht),ui,qt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Ne.setValue(k,"center",Z.center),Ne.setValue(k,"modelViewMatrix",Z.modelViewMatrix),Ne.setValue(k,"normalMatrix",Z.normalMatrix),Ne.setValue(k,"modelMatrix",Z.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){let en=Q.uniformsGroups;for(let ba=0,fu=en.length;ba<fu;ba++)if(Nt.isWebGL2){let Sc=en[ba];Mt.update(Sc,hi),Mt.bind(Sc,hi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return hi}function uu(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function du(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,B,j){Gt.get(w.texture).__webglTexture=B,Gt.get(w.depthTexture).__webglTexture=j;let Q=Gt.get(w);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=j===void 0,Q.__autoAllocateDepthBuffer||St.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,B){let j=Gt.get(w);j.__webglFramebuffer=B,j.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,j=0){R=w,P=B,T=j;let Q=!0,Z=null,_t=!1,bt=!1;if(w){let Pt=Gt.get(w);Pt.__useDefaultFramebuffer!==void 0?(wt.bindFramebuffer(k.FRAMEBUFFER,null),Q=!1):Pt.__webglFramebuffer===void 0?qt.setupRenderTarget(w):Pt.__hasExternalTextures&&qt.rebindTextures(w,Gt.get(w.texture).__webglTexture,Gt.get(w.depthTexture).__webglTexture);let Wt=w.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(bt=!0);let Ut=Gt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ut[B])?Z=Ut[B][j]:Z=Ut[B],_t=!0):Nt.isWebGL2&&w.samples>0&&qt.useMultisampledRTT(w)===!1?Z=Gt.get(w).__webglMultisampledFramebuffer:Array.isArray(Ut)?Z=Ut[j]:Z=Ut,M.copy(w.viewport),I.copy(w.scissor),it=w.scissorTest}else M.copy(D).multiplyScalar(A).floor(),I.copy(V).multiplyScalar(A).floor(),it=$;if(wt.bindFramebuffer(k.FRAMEBUFFER,Z)&&Nt.drawBuffers&&Q&&wt.drawBuffers(w,Z),wt.viewport(M),wt.scissor(I),wt.setScissorTest(it),_t){let Pt=Gt.get(w.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+B,Pt.__webglTexture,j)}else if(bt){let Pt=Gt.get(w.texture),Wt=B||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Pt.__webglTexture,j||0,Wt)}U=-1},this.readRenderTargetPixels=function(w,B,j,Q,Z,_t,bt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Gt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&bt!==void 0&&(At=At[bt]),At){wt.bindFramebuffer(k.FRAMEBUFFER,At);try{let Pt=w.texture,Wt=Pt.format,Ut=Pt.type;if(Wt!==mn&&Tt.convert(Wt)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let kt=Ut===Cs&&(St.has("EXT_color_buffer_half_float")||Nt.isWebGL2&&St.has("EXT_color_buffer_float"));if(Ut!==Qn&&Tt.convert(Ut)!==k.getParameter(k.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ut===wn&&(Nt.isWebGL2||St.has("OES_texture_float")||St.has("WEBGL_color_buffer_float")))&&!kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-Q&&j>=0&&j<=w.height-Z&&k.readPixels(B,j,Q,Z,Tt.convert(Wt),Tt.convert(Ut),_t)}finally{let Pt=R!==null?Gt.get(R).__webglFramebuffer:null;wt.bindFramebuffer(k.FRAMEBUFFER,Pt)}}},this.copyFramebufferToTexture=function(w,B,j=0){let Q=Math.pow(2,-j),Z=Math.floor(B.image.width*Q),_t=Math.floor(B.image.height*Q);qt.setTexture2D(B,0),k.copyTexSubImage2D(k.TEXTURE_2D,j,0,0,w.x,w.y,Z,_t),wt.unbindTexture()},this.copyTextureToTexture=function(w,B,j,Q=0){let Z=B.image.width,_t=B.image.height,bt=Tt.convert(j.format),At=Tt.convert(j.type);qt.setTexture2D(j,0),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,j.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,j.unpackAlignment),B.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Q,w.x,w.y,Z,_t,bt,At,B.image.data):B.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Q,w.x,w.y,B.mipmaps[0].width,B.mipmaps[0].height,bt,B.mipmaps[0].data):k.texSubImage2D(k.TEXTURE_2D,Q,w.x,w.y,bt,At,B.image),Q===0&&j.generateMipmaps&&k.generateMipmap(k.TEXTURE_2D),wt.unbindTexture()},this.copyTextureToTexture3D=function(w,B,j,Q,Z=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let _t=Math.round(w.max.x-w.min.x),bt=Math.round(w.max.y-w.min.y),At=w.max.z-w.min.z+1,Pt=Tt.convert(Q.format),Wt=Tt.convert(Q.type),Ut;if(Q.isData3DTexture)qt.setTexture3D(Q,0),Ut=k.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)qt.setTexture2DArray(Q,0),Ut=k.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,Q.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,Q.unpackAlignment);let kt=k.getParameter(k.UNPACK_ROW_LENGTH),fe=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Ze=k.getParameter(k.UNPACK_SKIP_PIXELS),ve=k.getParameter(k.UNPACK_SKIP_ROWS),In=k.getParameter(k.UNPACK_SKIP_IMAGES),le=j.isCompressedTexture?j.mipmaps[Z]:j.image;k.pixelStorei(k.UNPACK_ROW_LENGTH,le.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,le.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,w.min.x),k.pixelStorei(k.UNPACK_SKIP_ROWS,w.min.y),k.pixelStorei(k.UNPACK_SKIP_IMAGES,w.min.z),j.isDataTexture||j.isData3DTexture?k.texSubImage3D(Ut,Z,B.x,B.y,B.z,_t,bt,At,Pt,Wt,le.data):Q.isCompressedArrayTexture?k.compressedTexSubImage3D(Ut,Z,B.x,B.y,B.z,_t,bt,At,Pt,le.data):k.texSubImage3D(Ut,Z,B.x,B.y,B.z,_t,bt,At,Pt,Wt,le),k.pixelStorei(k.UNPACK_ROW_LENGTH,kt),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,fe),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Ze),k.pixelStorei(k.UNPACK_SKIP_ROWS,ve),k.pixelStorei(k.UNPACK_SKIP_IMAGES,In),Z===0&&Q.generateMipmaps&&k.generateMipmap(Ut),wt.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?qt.setTextureCube(w,0):w.isData3DTexture?qt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?qt.setTexture2DArray(w,0):qt.setTexture2D(w,0),wt.unbindTexture()},this.resetState=function(){P=0,T=0,R=null,wt.reset(),vt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===nc?"display-p3":"srgb",e.unpackColorSpace=te.workingColorSpace===sa?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Io=class extends Ls{};Io.prototype.isWebGL1Renderer=!0;var zr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new It(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Br=class extends Ce{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Lo=class extends Ge{constructor(t=null,e=1,n=1,s,r,a,o,c,l=Te,h=Te,u,d){super(null,a,o,c,l,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Hr=class extends je{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ki=new ee,$l=new ee,gr=[],Zl=new Hn,hg=new ee,bs=new Rt,Ss=new wi,Vr=class extends Rt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Hr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,hg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),Zl.copy(t.boundingBox).applyMatrix4(Ki),this.boundingBox.union(Zl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ki),Ss.copy(t.boundingSphere).applyMatrix4(Ki),this.boundingSphere.union(Ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(bs.geometry=this.geometry,bs.material=this.material,bs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ss.copy(this.boundingSphere),Ss.applyMatrix4(n),t.ray.intersectsSphere(Ss)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ki),$l.multiplyMatrices(n,Ki),bs.matrixWorld=$l,bs.raycast(t,gr);for(let a=0,o=gr.length;a<o;a++){let c=gr[a];c.instanceId=r,c.object=this,e.push(c)}gr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Hr(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lo(new Float32Array(s*this.count),s,this.count,ch,wn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var ii=class extends Ge{constructor(t,e,n,s,r,a,o,c,l){super(t,e,n,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=n[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new pt:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new N,s=[],r=[],a=[],o=new N,c=new ee;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Re(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Re(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},Ds=class extends rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new pt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Do=class extends Ds{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function sc(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var xr=new N,no=new sc,io=new sc,so=new sc,Ns=class extends rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(xr.subVectors(s[0],s[1]).add(s[0]),l=xr);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(xr.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=xr),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),no.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,_,m),io.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,_,m),so.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(no.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),io.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),so.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return n.set(no.calc(c),io.calc(c),so.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jl(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function ug(i,t){let e=1-i;return e*e*t}function dg(i,t){return 2*(1-i)*i*t}function fg(i,t){return i*i*t}function Es(i,t,e,n){return ug(i,t)+dg(i,e)+fg(i,n)}function pg(i,t){let e=1-i;return e*e*e*t}function mg(i,t){let e=1-i;return 3*e*e*i*t}function gg(i,t){return 3*(1-i)*i*i*t}function xg(i,t){return i*i*i*t}function Ts(i,t,e,n,s){return pg(i,t)+mg(i,e)+gg(i,n)+xg(i,s)}var Gr=class extends rn{constructor(t=new pt,e=new pt,n=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ts(t,s.x,r.x,a.x,o.x),Ts(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends rn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ts(t,s.x,r.x,a.x,o.x),Ts(t,s.y,r.y,a.y,o.y),Ts(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wr=class extends rn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends rn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xr=class extends rn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(t,s.x,r.x,a.x),Es(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qr=class extends rn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Es(t,s.x,r.x,a.x),Es(t,s.y,r.y,a.y),Es(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Yr=class extends rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Jl(o,c.x,l.x,h.x,u.x),Jl(o,c.y,l.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Oo=Object.freeze({__proto__:null,ArcCurve:Do,CatmullRomCurve3:Ns,CubicBezierCurve:Gr,CubicBezierCurve3:No,EllipseCurve:Ds,LineCurve:Wr,LineCurve3:Uo,QuadraticBezierCurve:Xr,QuadraticBezierCurve3:qr,SplineCurve:Yr}),Fo=class extends rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Oo[s.type]().fromJSON(s))}return this}},Us=class extends Fo{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wr(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xr(this.currentPoint.clone(),new pt(t,e),new pt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Gr(this.currentPoint.clone(),new pt(t,e),new pt(n,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Yr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let l=new Ds(t,e,n,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Os=class i extends xe{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Re(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new N,d=new pt,f=new N,g=new N,_=new N,m=0,p=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,p=t[y+1].y-t[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),c.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=e;y++){let x=n+y*h*s,v=Math.sin(x),P=Math.cos(x);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*v,u.y=t[T].y,u.z=t[T].x*P,a.push(u.x,u.y,u.z),d.x=y/e,d.y=T/(t.length-1),o.push(d.x,d.y);let R=c[3*T+0]*v,U=c[3*T+1],J=c[3*T+0]*P;l.push(R,U,J)}}for(let y=0;y<e;y++)for(let x=0;x<t.length-1;x++){let v=x+y*t.length,P=v,T=v+t.length,R=v+t.length+1,U=v+1;r.push(P,T,U),r.push(R,U,T)}this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("uv",new Dt(o,2)),this.setAttribute("normal",new Dt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},$r=class i extends Os{constructor(t=1,e=1,n=4,s=8){let r=new Us;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new i(t.radius,t.length,t.capSegments,t.radialSegments)}},Ti=class i extends xe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new N,h=new pt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Dt(a,3)),this.setAttribute("normal",new Dt(o,3)),this.setAttribute("uv",new Dt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},An=class i extends xe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;y(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(f,2));function y(){let v=new N,P=new N,T=0,R=(e-t)/n;for(let U=0;U<=r;U++){let J=[],M=U/r,I=M*(e-t)+t;for(let it=0;it<=s;it++){let at=it/s,b=at*c+o,z=Math.sin(b),H=Math.cos(b);P.x=I*z,P.y=-M*n+m,P.z=I*H,u.push(P.x,P.y,P.z),v.set(z,R,H).normalize(),d.push(v.x,v.y,v.z),f.push(at,1-M),J.push(g++)}_.push(J)}for(let U=0;U<s;U++)for(let J=0;J<r;J++){let M=_[J][U],I=_[J+1][U],it=_[J+1][U+1],at=_[J][U+1];h.push(M,I,at),h.push(I,it,at),T+=6}l.addGroup(p,T,0),p+=T}function x(v){let P=g,T=new pt,R=new N,U=0,J=v===!0?t:e,M=v===!0?1:-1;for(let it=1;it<=s;it++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let I=g;for(let it=0;it<=s;it++){let b=it/s*c+o,z=Math.cos(b),H=Math.sin(b);R.x=J*H,R.y=m*M,R.z=J*z,u.push(R.x,R.y,R.z),d.push(0,M,0),T.x=z*.5+.5,T.y=H*.5*M+.5,f.push(T.x,T.y),g++}for(let it=0;it<s;it++){let at=P+it,b=I+it;v===!0?h.push(b,b+1,at):h.push(b+1,b,at),U+=3}l.addGroup(p,U,v===!0?1:2),p+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ai=class i extends An{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ko=class i extends xe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),l(n),h(),this.setAttribute("position",new Dt(r,3)),this.setAttribute("normal",new Dt(r.slice(),3)),this.setAttribute("uv",new Dt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let x=new N,v=new N,P=new N;for(let T=0;T<e.length;T+=3)f(e[T+0],x),f(e[T+1],v),f(e[T+2],P),c(x,v,P,y)}function c(y,x,v,P){let T=P+1,R=[];for(let U=0;U<=T;U++){R[U]=[];let J=y.clone().lerp(v,U/T),M=x.clone().lerp(v,U/T),I=T-U;for(let it=0;it<=I;it++)it===0&&U===T?R[U][it]=J:R[U][it]=J.clone().lerp(M,it/I)}for(let U=0;U<T;U++)for(let J=0;J<2*(T-U)-1;J++){let M=Math.floor(J/2);J%2===0?(d(R[U][M+1]),d(R[U+1][M]),d(R[U][M])):(d(R[U][M+1]),d(R[U+1][M+1]),d(R[U+1][M]))}}function l(y){let x=new N;for(let v=0;v<r.length;v+=3)x.x=r[v+0],x.y=r[v+1],x.z=r[v+2],x.normalize().multiplyScalar(y),r[v+0]=x.x,r[v+1]=x.y,r[v+2]=x.z}function h(){let y=new N;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let v=m(y)/2/Math.PI+.5,P=p(y)/Math.PI+.5;a.push(v,1-P)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let x=a[y+0],v=a[y+2],P=a[y+4],T=Math.max(x,v,P),R=Math.min(x,v,P);T>.9&&R<.1&&(x<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){let v=y*3;x.x=t[v+0],x.y=t[v+1],x.z=t[v+2]}function g(){let y=new N,x=new N,v=new N,P=new N,T=new pt,R=new pt,U=new pt;for(let J=0,M=0;J<r.length;J+=9,M+=6){y.set(r[J+0],r[J+1],r[J+2]),x.set(r[J+3],r[J+4],r[J+5]),v.set(r[J+6],r[J+7],r[J+8]),T.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),U.set(a[M+4],a[M+5]),P.copy(y).add(x).add(v).divideScalar(3);let I=m(P);_(T,M+0,y,I),_(R,M+2,x,I),_(U,M+4,v,I)}}function _(y,x,v,P){P<0&&y.x===1&&(a[x]=y.x-1),v.x===0&&v.z===0&&(a[x]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Fs=class extends Us{constructor(t){super(t),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Us().fromJSON(s))}return this}},_g={triangulate:function(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=wh(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,f;if(n&&(r=Sg(i,t,r,e)),i.length>80*e){o=l=i[0],c=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return ks(r,a,e,o,c,f,0),a}};function wh(i,t,e,n,s){let r,a;if(s===Ng(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Kl(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Kl(r,i[r],i[r+1],a);return a&&aa(a,a.next)&&(Bs(a),a=a.next),a}function Ri(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(aa(e,e.next)||he(e.prev,e,e.next)===0)){if(Bs(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ks(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Rg(i,n,s,r);let o=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?vg(i,n,s,r):yg(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Bs(i),i=l.next,o=l.next;continue}if(i=l,i===o){a?a===1?(i=Mg(Ri(i),t,e),ks(i,t,e,n,s,r,2)):a===2&&bg(i,t,e,n,s,r):ks(Ri(i),t,e,n,s,r,1);break}}}function yg(i){let t=i.prev,e=i,n=i.next;if(he(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&es(s,o,r,c,a,l,g.x,g.y)&&he(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function vg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(he(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,g=h<u?h<d?h:d:u<d?u:d,_=o>c?o>l?o:l:c>l?c:l,m=h>u?h>d?h:d:u>d?u:d,p=zo(f,g,t,e,n),y=zo(_,m,t,e,n),x=i.prevZ,v=i.nextZ;for(;x&&x.z>=p&&v&&v.z<=y;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&es(o,h,c,u,l,d,x.x,x.y)&&he(x.prev,x,x.next)>=0||(x=x.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&es(o,h,c,u,l,d,v.x,v.y)&&he(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&es(o,h,c,u,l,d,x.x,x.y)&&he(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&es(o,h,c,u,l,d,v.x,v.y)&&he(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Mg(i,t,e){let n=i;do{let s=n.prev,r=n.next.next;!aa(s,r)&&Eh(s,n,n.next,r)&&zs(s,r)&&zs(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Bs(n),Bs(n.next),n=i=r),n=n.next}while(n!==i);return Ri(n)}function bg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ig(a,o)){let c=Th(a,o);a=Ri(a,a.next),c=Ri(c,c.next),ks(a,t,e,n,s,r,0),ks(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Sg(i,t,e,n){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,l=wh(i,o,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Pg(l));for(s.sort(wg),r=0;r<s.length;r++)e=Eg(s[r],e);return e}function wg(i,t){return i.x-t.x}function Eg(i,t){let e=Tg(i,t);if(!e)return t;let n=Th(e,i);return Ri(n,n.next),Ri(e,e.next)}function Tg(i,t){let e=t,n=-1/0,s,r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&es(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),zs(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Ag(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function Ag(i,t){return he(i.prev,i,t.prev)<0&&he(t.next,i,i.next)<0}function Rg(i,t,e,n){let s=i;do s.z===0&&(s.z=zo(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cg(s)}function Cg(i){let t,e,n,s,r,a,o,c,l=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(a>1);return i}function zo(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Pg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function es(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ig(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lg(i,t)&&(zs(i,t)&&zs(t,i)&&Dg(i,t)&&(he(i.prev,i,t.prev)||he(i,t.prev,t))||aa(i,t)&&he(i.prev,i,i.next)>0&&he(t.prev,t,t.next)>0)}function he(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function aa(i,t){return i.x===t.x&&i.y===t.y}function Eh(i,t,e,n){let s=yr(he(i,t,e)),r=yr(he(i,t,n)),a=yr(he(e,n,i)),o=yr(he(e,n,t));return!!(s!==r&&a!==o||s===0&&_r(i,e,t)||r===0&&_r(i,n,t)||a===0&&_r(e,i,n)||o===0&&_r(e,t,n))}function _r(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function yr(i){return i>0?1:i<0?-1:0}function Lg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Eh(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function zs(i,t){return he(i.prev,i,i.next)<0?he(i,t,i.next)>=0&&he(i,i.prev,t)>=0:he(i,t,i.prev)<0||he(i,i.next,t)<0}function Dg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Th(i,t){let e=new Bo(i.i,i.x,i.y),n=new Bo(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Kl(i,t,e,n){let s=new Bo(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Bs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Bo(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ng(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var As=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];jl(t),Ql(n,t);let a=t.length;e.forEach(jl);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,Ql(n,e[c]);let o=_g.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function jl(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Ql(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var ls=class i extends ko{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Zr=class i extends xe{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/s,f=new N,g=new pt;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let y=p+m,x=y,v=y+n+1,P=y+n+2,T=y+1;o.push(x,v,T),o.push(v,P,T)}}this.setIndex(o),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(l,3)),this.setAttribute("uv",new Dt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Jr=class i extends xe{constructor(t=new Fs([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(o,c,h),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new Dt(s,3)),this.setAttribute("normal",new Dt(r,3)),this.setAttribute("uv",new Dt(a,2));function l(h){let u=s.length/3,d=h.extractPoints(e),f=d.shape,g=d.holes;As.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];As.isClockWise(y)===!0&&(g[m]=y.reverse())}let _=As.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];s.push(y.x,y.y,0),r.push(0,0,1),a.push(y.x,y.y)}for(let m=0,p=_.length;m<p;m++){let y=_[m],x=y[0]+u,v=y[1]+u,P=y[2]+u;n.push(x,v,P),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ug(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Ug(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var xn=class i extends xe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new N,d=new N,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let y=[],x=p/n,v=0;p===0&&a===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){let T=P/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+x*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+v,1-x),y.push(l++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let x=h[p][y+1],v=h[p][y],P=h[p+1][y],T=h[p+1][y+1];(p!==0||a>0)&&f.push(x,v,T),(p!==n-1||c<Math.PI)&&f.push(v,P,T)}this.setIndex(f),this.setAttribute("position",new Dt(g,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ci=class i extends xe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new N,u=new N,d=new N;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;a.push(_,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new Dt(o,3)),this.setAttribute("normal",new Dt(c,3)),this.setAttribute("uv",new Dt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Kr=class i extends xe{constructor(t=new qr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,c=new N,l=new pt,h=new N,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Dt(u,3)),this.setAttribute("normal",new Dt(d,3)),this.setAttribute("uv",new Dt(f,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),y(),p()}function m(x){h=t.getPointAt(x/e,h);let v=a.normals[x],P=a.binormals[x];for(let T=0;T<=s;T++){let R=T/s*Math.PI*2,U=Math.sin(R),J=-Math.cos(R);c.x=J*v.x+U*P.x,c.y=J*v.y+U*P.y,c.z=J*v.z+U*P.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+n*c.x,o.y=h.y+n*c.y,o.z=h.z+n*c.z,u.push(o.x,o.y,o.z)}}function p(){for(let x=1;x<=e;x++)for(let v=1;v<=s;v++){let P=(s+1)*(x-1)+(v-1),T=(s+1)*x+(v-1),R=(s+1)*x+v,U=(s+1)*(x-1)+v;g.push(P,T,U),g.push(T,R,U)}}function y(){for(let x=0;x<=e;x++)for(let v=0;v<=s;v++)l.x=x/e,l.y=v/s,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Oo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Pi=class extends Ei{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new It(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new It(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fh,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=tc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function vr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Og(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ho=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nl,endingEnd:nl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case il:r=t,o=2*e-n;break;case sl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case il:a=t,c=2*n-e;break;case sl:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*_+.5*g,v=f*m-f*_;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+y*a[l+P]+x*a[c+P]+v*a[u+P];return r}},Vo=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Go=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},_n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vr(e,this.TimeBufferType),this.values=vr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vr(t.times,Array),values:vr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ho(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case Sr:e=this.InterpolantFactoryMethodLinear;break;case Ca:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return Sr;case this.InterpolantFactoryMethodSmooth:return Ca}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Og(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ca,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};_n.prototype.TimeBufferType=Float32Array;_n.prototype.ValueBufferType=Float32Array;_n.prototype.DefaultInterpolation=Sr;var Ii=class extends _n{};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=br;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends _n{};Wo.prototype.ValueTypeName="color";var Xo=class extends _n{};Xo.prototype.ValueTypeName="number";var qo=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)ni.slerpFlat(r,0,a,l-o,a,l,c);return r}},Hs=class extends _n{InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};Hs.prototype.ValueTypeName="quaternion";Hs.prototype.DefaultInterpolation=Sr;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends _n{};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=br;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends _n{};Yo.prototype.ValueTypeName="vector";var th={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},$o=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}},Fg=new $o,Vs=class{constructor(t){this.manager=t!==void 0?t:Fg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zo=class extends Vs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=th.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;let o=Ps("img");function c(){h(),th.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){h(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}};var jr=class extends Vs{constructor(t){super(t)}load(t,e,n,s){let r=new Ge,a=new Zo(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Qr=class extends Ce{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new It(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ta=class extends Qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.groundColor=new It(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ro=new ee,eh=new N,nh=new N,Jo=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Is,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;eh.setFromMatrixPosition(t.matrixWorld),e.position.copy(eh),nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nh),e.updateMatrixWorld(),ro.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ro),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ro)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ko=class extends Jo{constructor(){super(new Or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ce.DEFAULT_UP),this.updateMatrix(),this.target=new Ce,this.shadow=new Ko}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var rc="\\[\\]\\.:\\/",kg=new RegExp("["+rc+"]","g"),ac="[^"+rc+"]",zg="[^"+rc.replace("\\.","")+"]",Bg=/((?:WC+[\/:])*)/.source.replace("WC",ac),Hg=/(WCOD+)?/.source.replace("WCOD",zg),Vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ac),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ac),Wg=new RegExp("^"+Bg+Hg+Vg+Gg+"$"),Xg=["material","materials","bones","map"],jo=class{constructor(t,e,n){let s=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(kg,"")}static parseTrackName(t){let e=Wg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=jo;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ax=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"162"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="162");var oc=new Map,qg={speck:7,grass:9,blocks:3.2,tile:1.5,grain:2.2,straw:2.4,plaster:5,slab:3.4};function Yg(i){if(oc.has(i))return oc.get(i);let t=null;try{if(typeof document!="undefined"&&document.createElement){let e=document.createElement("canvas"),n=e.getContext&&e.getContext("2d");if(n){e.width=e.height=256;let r=Mn(i.length*977+5),a=c=>{let l=Math.round(c*255);return"rgb("+l+","+l+","+l+")"};n.fillStyle=a(.9),n.fillRect(0,0,256,256);let o=(c,l,h,u,d)=>{for(let f=0;f<c;f++){n.fillStyle=a(l+r()*(h-l));let g=u+r()*(d-u),_=r()*256,m=r()*256;for(let p of[0,256,-256])for(let y of[0,256,-256])n.beginPath(),n.arc(_+p,m+y,g,0,7),n.fill()}};if(i==="speck")o(900,.78,1,.6,2.2),o(60,.72,.85,3,9);else if(i==="grass"){o(500,.8,1,2,7),n.lineWidth=1.2;for(let c=0;c<2600;c++){n.strokeStyle=a(.68+r()*.32);let l=r()*256,h=r()*256,u=-1.57+(r()-.5)*1.2,d=3+r()*6;n.beginPath(),n.moveTo(l,h),n.lineTo(l+Math.cos(u)*d,h+Math.sin(u)*d),n.stroke()}}else if(i==="blocks"){o(500,.82,.98,.6,2),n.strokeStyle=a(.55),n.lineWidth=3;for(let c=0;c<4;c++){let l=c*64;n.beginPath(),n.moveTo(0,l),n.lineTo(256,l),n.stroke();for(let h=0;h<3;h++){let u=(h*86+c%2*43+r()*12)%256;n.beginPath(),n.moveTo(u,l),n.lineTo(u,l+64),n.stroke()}}}else if(i==="tile"){for(let c=0;c<256;c+=32){let l=n.createLinearGradient(c,0,c+32,0);l.addColorStop(0,a(.55)),l.addColorStop(.5,a(1)),l.addColorStop(1,a(.55)),n.fillStyle=l,n.fillRect(c,0,32,256)}n.strokeStyle=a(.5),n.lineWidth=2;for(let c=0;c<256;c+=42)n.beginPath(),n.moveTo(0,c),n.lineTo(256,c),n.stroke()}else if(i==="grain"){n.lineWidth=1.4;for(let c=0;c<150;c++){n.strokeStyle=a(.7+r()*.3);let l=r()*256;n.beginPath(),n.moveTo(l,0),n.bezierCurveTo(l+r()*8-4,80,l+r()*8-4,170,l,256),n.stroke()}}else if(i==="straw"){n.lineWidth=2;for(let c=0;c<700;c++){n.strokeStyle=a(.62+r()*.38);let l=r()*256,h=r()*256,u=20+r()*40;n.beginPath(),n.moveTo(l,h),n.lineTo(l+r()*6-3,h+u),n.stroke()}}else if(i==="plaster")o(260,.86,1,3,16),o(500,.84,.98,.5,1.5);else if(i==="slab"){o(600,.84,1,.6,2),n.strokeStyle=a(.6),n.lineWidth=3;for(let c=0;c<=2;c++)n.beginPath(),n.moveTo(c*128,0),n.lineTo(c*128,256),n.stroke(),n.beginPath(),n.moveTo(0,c*128),n.lineTo(256,c*128),n.stroke()}t=new ii(e),t.wrapS=t.wrapT=Rs,t.colorSpace=Ae,t.anisotropy=4}}}catch(e){t=null}return oc.set(i,t),t}var Ah=new Map;function Se(i,t){if(i&&i.isMaterial)return i;let e=i+(t?JSON.stringify(t):""),n=Ah.get(e);if(!n){let s=Object.assign({color:i},t||{}),r=s.tex;if(delete s.tex,n=new Pi(s),r){let a=Yg(r);a&&(n.map=a),n.userData.tile=qg[r]||4}Ah.set(e,n)}return n}var Kt=(i,t)=>Se(i,{tex:t}),Rh=new Map;function Pe(i,t){let e=Rh.get(i);return e||(e=t(),Rh.set(i,e)),e}function tt(i,t,e,n,s=0,r=0,a=0){let o=new Rt(Pe("b",()=>new gn(1,1,1)),Se(n));return o.scale.set(i,t,e),o.position.set(s,r+t/2,a),o}function Et(i,t,e,n,s=0,r=0,a=0,o=8){let c=new Rt(Pe("c"+i/(t||1e-6)+"_"+o+(t?"":"z"),()=>new An(t?i/t:1,t?1:0,1,o)),Se(n)),l=t||i;return c.scale.set(l,e,l),c.position.set(s,r+e/2,a),c}function oa(i,t,e,n=0,s=0,r=0,a=6){let o=new Rt(Pe("k"+a,()=>new Ai(1,1,a)),Se(e));return o.scale.set(i,t,i),o.position.set(n,s+t/2,r),o}function Ie(i,t,e=0,n=0,s=0,r=8,a=6){let o=new Rt(Pe("s"+r+"_"+a,()=>new xn(1,r,a)),Se(t));return o.scale.set(i,i,i),o.position.set(e,n,s),o}function Le(i,t,e,n,s=0,r=0,a=12){a=Math.max(a,28);let o=new Rt(Pe("d"+a,()=>new xn(1,a,10,0,Math.PI*2,0,Math.PI/2)),Se(n));return o.scale.set(i,t,e),o.position.set(s,0,r),o}function ue(i,t,e,n=0,s=0,r=.02,a=0){let o=new Rt(Pe("p",()=>{let c=new Tn(1,1);return c.rotateX(-Math.PI/2),c}),Se(e));return o.scale.set(i,1,t),o.position.set(n,r,s),o.rotation.y=a,o}function vn(i,t,e=0,n=0,s=.03,r=1,a=1,o=16){let c=new Rt(Pe("o"+o,()=>{let l=new Ti(1,o);return l.rotateX(-Math.PI/2),l}),Se(t));return c.scale.set(i*r,1,i*a),c.position.set(e,s,n),c}function $t(...i){let t=new Lt;for(let e of i)e&&t.add(e);return t}function X(i,t,e,n,s=0,r=1){return i.position.set(t,e,n),i.rotation.y=s,r!==1&&i.scale.multiplyScalar(r),i}function Ws(i,t,e,n,s,r,a=.03){let o=e-i,c=n-t,l=Math.hypot(o,c);return ue(s,l+s*.9,r,(i+e)/2,(t+n)/2,a,Math.atan2(o,c))}function yn(i,t,e,n){let s=new Vr(Pe(i,t),Se(e),n.length),r=new Ce;return n.forEach((a,o)=>{r.position.set(a[0],a[1],a[2]),r.scale.set(a[3],a[4],a[5]),r.rotation.set(0,a[6]||0,0),r.updateMatrix(),s.setMatrixAt(o,r.matrix)}),s.instanceMatrix.needsUpdate=!0,s.frustumCulled=!1,s}function Mn(i){let t=i>>>0;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function De(i,t="pine"){let e=new Lt,n=[],s=[],r=[];for(let[o,c,l]of i){let h=l||1;if(t==="pine"){let u=((o*7+c*3)%5-2)*.12*h;n.push([o,2.6*h,c,.17*h,5.2*h,.17*h,0]),s.push([o+u,5.6*h,c,2.3*h,.75*h,2.1*h,o]),s.push([o-u*2-.9*h,4.7*h,c+.5*h,1.4*h,.5*h,1.3*h,c]),r.push([o+.7*h+u,6.3*h,c-.4*h,1.5*h,.6*h,1.5*h,c])}else t==="poplar"?(n.push([o,1*h,c,.2*h,2*h,.2*h,0]),s.push([o,3.6*h,c,.9*h,2.6*h,.9*h,o])):(n.push([o,1.1*h,c,.25*h,2.2*h,.25*h,0]),s.push([o,3.2*h,c,1.6*h,1.5*h,1.6*h,o]),r.push([o-.6*h,2.7*h,c+.5*h,1*h,.9*h,1*h,c]))}let a=()=>new xn(1,9,7);return e.add(yn("tt",()=>new An(.7,1,1,8),t==="pine"?9064244:7031346,n)),e.add(yn("tb",a,t==="pine"?3104570:t==="poplar"?7313978:5212735,s)),r.length&&e.add(yn("tb",a,t==="pine"?3964229:6529098,r)),e}var cc=new Map;function $g(i,t,e){let n=i+"_"+(t||0)+"_"+(e||0);if(cc.has(n))return cc.get(n);let s=null;try{if(typeof document!="undefined"&&document.createElement){let r=document.createElement("canvas"),a=r.getContext&&r.getContext("2d");if(a){r.width=256,r.height=128;let o=l=>"#"+l.toString(16).padStart(6,"0");a.fillStyle=o(i),a.fillRect(0,0,256,128);let c=64;for(let l of[-1,1]){let h=a.createRadialGradient(c+l*19,76,1,c+l*19,76,11);h.addColorStop(0,"rgba(214,110,90,.30)"),h.addColorStop(1,"rgba(214,110,90,0)"),a.fillStyle=h,a.fillRect(c+l*19-12,64,24,24)}t&&(a.fillStyle=o(t),a.beginPath(),a.ellipse(c,97,21,17,0,0,7),a.fill(),a.fillStyle=o(i),a.beginPath(),a.ellipse(c,86,7,3.4,0,0,7),a.fill(),a.fillStyle=o(t),a.fillRect(c-10,79,20,3));for(let l of[-1,1]){let h=c+l*13.5,u=59;a.fillStyle="#fbf8f2",a.beginPath(),a.ellipse(h,u,5.2,2.9,0,0,7),a.fill(),a.fillStyle="#2a1c14",a.beginPath(),a.arc(h,u,2.7,0,7),a.fill(),a.fillStyle="#fff",a.beginPath(),a.arc(h+.9,u-.9,.7,0,7),a.fill(),a.strokeStyle="#1c1410",a.lineWidth=1.5,a.beginPath(),a.moveTo(h-5.6,u-.6),a.quadraticCurveTo(h,u-4.4,h+5.6,u-.6),a.stroke(),a.strokeStyle=o(e||2759700),a.lineWidth=2.4,a.beginPath(),a.moveTo(h-6.5,u-8),a.quadraticCurveTo(h,u-10.5,h+6.5,u-7.5),a.stroke()}a.strokeStyle="rgba(120,70,50,.5)",a.lineWidth=1.4,a.beginPath(),a.moveTo(c-1.5,64),a.lineTo(c-2.6,74),a.lineTo(c+2.4,75),a.stroke(),a.strokeStyle="#8a3a34",a.lineWidth=2,a.beginPath(),a.moveTo(c-6,85),a.quadraticCurveTo(c,88.5,c+6,85),a.stroke(),s=new ii(r),s.colorSpace=Ae,s.anisotropy=4}}}catch(r){s=null}return cc.set(n,s),s}var ri=(i,t)=>Se(i,t),Ch=new Map;function Zg(i){let t=Ch.get(i);return t||(t=new Pi({map:i}),Ch.set(i,t)),t}function Lh(i,t,e){return new Rt(Pe("cap"+(t/i).toFixed(2),()=>new $r(1,t/i,3,10)),ri(e))}function fs(i,t,e,n){let s=n?new Rt(Pe("lim"+(n/i).toFixed(2)+"_"+(t/i).toFixed(1),()=>new An(1,n/i,t/i,10)),ri(e)):Lh(i,Math.max(.01,t-i*2),e);return s.scale.setScalar(i),s.position.y=-t/2,s}function Ye(i,t,e,n,s,r,a,o="hs"){let c=new Rt(Pe(o,()=>new xn(1,12,9)),ri(n));return c.scale.set(i,t,e),c.position.set(s,r,a),c}function Ph(i,t,e){return new Rt(Pe(e,()=>new Os(i.map(s=>new pt(s[0],s[1])),14)),ri(t))}var Di={x:0,z:0},Jg=i=>{let t=typeof globalThis!="undefined"&&globalThis.IMG;return i&&t&&t[i]||null},Ih={};function Kg(i,t=1.7,e=!1){let n=Jg(i);if(!n)return null;let s=Ih[i];s||(s=Ih[i]=new jr().load(n.u),s.colorSpace=Ae,s.anisotropy=4);let r=new Lt,a=t*n.a,o=new Rt(new Tn(a,t),new ke({map:s,alphaTest:.5,side:Ve,color:15262940}));o.position.y=t/2,e&&(o.scale.x=-1),o.userData.noShadow=!0;let c=new Rt(new Ti(1,20),new ke({color:0,transparent:!0,opacity:.26,depthWrite:!1}));c.rotation.x=-Math.PI/2,c.position.y=.03,c.scale.set(Math.max(.34,a*.42),.3,1),c.userData.noShadow=!0;let l=new Lt;return l.add(o),r.add(c,l),r.userData.person={photo:!0,turn:l,card:o,h:t,t:Math.random()*6,mode:"idle",talk:!1},r}function Xs(i={}){if(i.photo){let x=Kg(i.photo,i.h||1.7,i.flip);if(x)return x}let t=i.skin||14857356,e=i.top||3829413,n=i.bottom||3357770,s=i.hair||1841688,r=new Lt,a=new Lt;r.add(a);let o={},c=!!i.robe,l=i.robe===!0||!i.robe?e:i.robe,h=c||i.sash||i.topknot||i.wide;for(let x of[-1,1]){let v=new Lt;v.position.set(.092*x,.93,0);let P=h&&!c;v.add(fs(P?.098:.078,.47,n));let T=new Lt;T.position.y=-.45,T.add(fs(P?.082:.06,.44,n,P?.062:.048));let R=Ye(.055,.042,.125,i.shoe||(h?4863270:2763306),0,-.445,.05);T.add(R),v.add(T),a.add(v),o[x<0?"legL":"legR"]=v,o[x<0?"shinL":"shinR"]=T}let u=Lh(.158,.3,e);if(u.scale.set(.158*1.2,.158,.158*.78),u.position.y=1.19,a.add(u),!c){let x=Ye(.175,.12,.125,h?e:n,0,.96,0);a.add(x)}if(c||i.skirt){let x=Ph([[.165,.9],[.2,.6],[.27,.2],[.31,0],[0,0]],i.skirt||l,"skirt");x.position.y=.14,x.scale.set(1,1,.86),a.add(x),o.skirt=x}else if(h){let x=Ph([[.17,.3],[.2,.08],[.225,0],[0,0]],e,"jacket");x.position.y=.78,x.scale.set(1.08,1,.82),a.add(x)}if(h){let x=new Rt(Pe("collar",()=>new Ci(1,.22,6,14,Math.PI*1.1)),ri(i.collar||16052194));x.scale.set(.075,.11,.06),x.rotation.set(-.5,0,-Math.PI*1.05),x.position.set(0,1.4,.075),a.add(x)}if(i.sash){let x=new Rt(Pe("sash",()=>new An(1,1,1,18)),ri(i.sash));x.scale.set(.2,.06,.142),x.position.y=1.05,a.add(x)}if(i.pack){let x=Ye(.15,.2,.085,i.pack,0,1.22,-.17);a.add(x)}for(let x of[-1,1]){let v=new Lt;v.position.set(.222*x,1.43,0),v.rotation.z=.1*x;let P=i.sleeve||(c?l:e);v.add(fs(c?.058:.05,.3,P));let T=new Lt;T.position.y=-.285,c?T.add(fs(.055,.25,P,.092)):h?T.add(fs(.048,.25,P,.058)):T.add(fs(.04,.25,i.long===!1||!h&&!i.longSleeve?t:P)),T.add(Ye(.04,.05,.03,t,0,-.285,0)),v.add(T),a.add(v),o[x<0?"armL":"armR"]=v,o[x<0?"foreL":"foreR"]=T}let d=new Rt(Pe("neck",()=>new An(1,1.1,1,12)),ri(t));d.scale.set(.047,.1,.047),d.position.y=1.5,a.add(d);let f=new Lt;f.position.set(0,1.64,0);let g=$g(t,i.beard,s),_=new Rt(Pe("head",()=>new xn(1,20,14)),g?Zg(g):ri(t));if(_.scale.set(.099,.123,.109),f.add(_),!g){for(let x of[-1,1])f.add(Ye(.013,.016,.008,1710618,.036*x,.014,.1));i.beard&&f.add(Ye(.07,.06,.05,i.beard,0,-.07,.06))}f.add(Ye(.013,.02,.016,t,0,-.012,.108));for(let x of[-1,1])f.add(Ye(.012,.028,.02,t,.098*x,-.005,0));if(i.bald||f.add(Ye(.105,.119,.113,s,0,.024,-.02)),i.topknot&&f.add(Ye(.036,.042,.036,s,0,.158,-.02)),i.bun&&f.add(Ye(.055,.05,.05,s,0,.03,-.13)),i.beard&&g){let x=Ye(.058,.05,.036,i.beard,0,-.118,.066);f.add(x)}let m=Ye(.017,.012,.006,4856858,0,-.058,.102);m.scale.y=1e-4,f.add(m),o.mouth=m;let p=new Lt;p.scale.setScalar(.42),p.position.y=.03,f.add(p),i.hat==="cap"&&(p.add(Et(.26,.27,.14,i.hatColor||13650490,0,.1,0,16)),p.add(Ye(.26,.12,.26,i.hatColor||13650490,0,.24,0)),p.add(tt(.3,.03,.22,i.hatColor||13650490,0,.11,.28))),i.hat==="silla"&&(p.add(Et(.11,.2,.3,i.hatColor||2763317,0,.2,0,14)),p.add(Et(.21,.21,.05,i.hatColor||2763317,0,.18,0,14))),i.hat==="band"&&p.add(Et(.262,.262,.08,i.hatColor||15327951,0,.1,0,16)),i.hat==="straw"&&p.add(oa(.56,.24,i.hatColor||14270586,0,.16,0,18)),i.hat==="tang"&&(p.add(Et(.2,.25,.18,i.hatColor||1908002,0,.19,0,14)),p.add(tt(.18,.16,.1,i.hatColor||1908002,0,.3,-.14))),a.add(f),o.head=f;let y=vn(.34,0,0,0,.04);return y.material=Se(0,{transparent:!0,opacity:.2,depthWrite:!1}),y.userData.noShadow=!0,r.add(y),a.scale.setScalar((i.h||1.7)/1.76),r.userData.person={parts:o,body:a,t:Math.random()*6,mode:"idle",talk:!1,robe:c},r}function Dh(i,t){let e=i.userData.person;if(!e)return;if(e.photo){e.t+=t;let f=i.getWorldPosition(Di.v||(Di.v=new N)),g=0;for(let _=i;_;_=_.parent)g+=_.rotation.y;e.turn.rotation.y=Math.atan2(Di.x-f.x,Di.z-f.z)-g,e.card.position.y=e.h/2+(e.mode==="walk"?Math.abs(Math.sin(e.t*8.6))*.05:e.talk?Math.abs(Math.sin(e.t*5))*.012:0),e.card.rotation.z=e.mode==="walk"?Math.sin(e.t*8.6)*.02:e.talk?Math.sin(e.t*2.3)*.012:0;return}e.t+=t;let n=e.parts,s=e.t,r=e.mode==="walk",a=s*8.6,o=r?Math.sin(a):0,c=e.robe?.3:.62;n.legL.rotation.x=-o*c,n.legR.rotation.x=o*c,n.shinL&&(n.shinL.rotation.x=r?Math.max(0,Math.sin(a+1.9))*(e.robe?.4:.95):0,n.shinR.rotation.x=r?Math.max(0,Math.sin(a+1.9+Math.PI))*(e.robe?.4:.95):0);let l=o*.5,h=-o*.5,u=r?-.35:-.08,d=r?-.35:-.08;e.mode==="work"&&(l=-.9+Math.sin(s*5)*.45,h=-.9+Math.sin(s*5+.6)*.45,u=d=-.9),e.talk&&(h=-.55+Math.sin(s*3.6)*.22,d=-1.25+Math.sin(s*4.3)*.3,l=-.08+Math.sin(s*2.3)*.06,u=-.25),!r&&!e.talk&&e.mode!=="work"&&(l+=Math.sin(s*1.3)*.03,h-=Math.sin(s*1.3)*.03),n.armL.rotation.x=l,n.armR.rotation.x=h,n.foreL&&(n.foreL.rotation.x=u,n.foreR.rotation.x=d),e.body.position.y=r?Math.abs(Math.cos(a))*.035:Math.sin(s*1.8)*.006,e.body.rotation.z=r?Math.sin(a)*.025:0,n.head.rotation.x=e.talk?Math.sin(s*3.1)*.07:0,n.head.rotation.y=e.talk?Math.sin(s*1.7)*.08:Math.sin(s*.6)*.05,n.mouth.scale.y=e.talk?.004+Math.abs(Math.sin(s*11))*.012:1e-4}function jg(i,t,e,n,s,r=.5){let c=[],l=[],h=[],u=[],d=[];for(let m=0;m<4;m++)for(let p=0;p<6;p++){let y=p/6;d.push(m===0?[-1+2*y,1]:m===1?[1,1-2*y]:m===2?[1-2*y,-1]:[-1,-1+2*y])}let f=d.length;for(let m=0;m<=7;m++){let p=m/7,y=Math.pow(1-p,1.7),x=n/2+(i/2-n/2)*y,v=.12+(t/2-.12)*y;for(let P=0;P<=f;P++){let T=d[P%f],R=Math.min(Math.abs(T[0]),Math.abs(T[1]));c.push(T[0]*x,e*p+r*Math.pow(1-p,3)*R*R*R,T[1]*v),l.push(0,1,0),h.push(P/f*8,p*3)}}for(let m=0;m<7;m++)for(let p=0;p<f;p++){let y=m*(f+1)+p,x=y+1,v=y+f+1,P=v+1;u.push(y,x,v,x,P,v)}let g=new xe;g.setAttribute("position",new Dt(c,3)),g.setAttribute("normal",new Dt(l,3)),g.setAttribute("uv",new Dt(h,2)),g.setIndex(u),g.computeVertexNormals();let _=new Rt(g,s);return _.userData.keepUv=!0,_}function jt(i,t,e,n={}){let s=new Lt,r=n.wall||15722194,a=n.roof||4869976,o=n.post||9059114;s.add(tt(i+1.6,.6,t+1.6,Kt(n.base||12170150,"blocks"),0,0,0)),s.add(tt(i+.9,.12,t+.9,n.base||13222838,0,.6,0)),s.add(tt(i-.2,e,t-.2,Kt(r,"plaster"),0,.7,0));let c=Math.max(2,Math.round(i/2.4)),l=Math.max(1,Math.round(t/2.6));for(let u=0;u<=c;u++)for(let d of[-1,1])s.add(Et(.16,.18,e,o,-i/2+i*u/c,.7,t/2*d,12));for(let u=1;u<l;u++)for(let d of[-1,1])s.add(Et(.16,.18,e,o,i/2*d,.7,-t/2+t*u/l,12));s.add(tt(i+.2,.22,t+.2,n.beam||4156250,0,.7+e-.22,0)),s.add(tt(i+.5,.2,t+.5,n.beam2||o,0,.7+e,0));for(let u=0;u<c;u++){let d=-i/2+i*(u+.5)/c,f=i/c*.62;s.add(tt(f,e*.72,.08,Kt(n.door||6964528,"grain"),d,.7,t/2-.08)),s.add(tt(f*.86,e*.3,.1,15919830,d,.7+e*.36,t/2-.07))}let h=jg(i+3,t+3,e*.85,i*.5,Kt(a,"tile"),Math.min(.9,e*.22));return h.position.y=.7+e+.15,s.add(h),s.add(tt(i*.52,.26,.34,n.ridge||3027771,0,.7+e+.15+e*.85-.06,0)),s}function ai(i=4,t=3.4,e={}){let n=new Lt;n.add(tt(i,1.9,t,Kt(e.wall||13482382,"plaster"),0,0,0)),n.add(tt(i+.3,.25,t+.3,Kt(10130828,"blocks"),0,0,0));for(let r of[-1,1])for(let a of[-1,1])n.add(Et(.11,.12,1.9,7031346,i/2*r,0,t/2*a,8));n.add(tt(.85,1.4,.1,Kt(5914672,"grain"),0,.2,t/2+.03));let s=new Rt(Pe("thatch",()=>new xn(1,16,8,0,Math.PI*2,0,Math.PI/2)),Kt(e.roof||13084764,"straw"));return s.scale.set((i+1.5)*.62,1.45,(t+1.5)*.62),s.position.set(0,1.85,0),n.add(s),n}function Ni(i,t,e,n=14275784,s=8362931){let r=new Lt;r.add(tt(i,t,e,Kt(n,"plaster"))),r.add(tt(i+.3,.25,e+.3,9407104,0,t,0));let a=Math.max(1,Math.floor(t/2.8)),o=Math.max(2,Math.floor(i/2.2));for(let c=0;c<a;c++)for(let l=0;l<o;l++){let h=-i/2+i*(l+.5)/o;r.add(tt(i/o*.62,1.25,e+.06,s,h,1+c*2.8,0))}return r.add(tt(i*.3,2.1,e+.1,4869976,0,0,0)),r}function lc(i,t,e={}){let n=new Lt,s=0,r=t;n.add(tt(t*1.5,1.2,t*1.5,e.base||12036495)),s=1.2;for(let a=0;a<i;a++){let o=t*(a===0?.62:.42);n.add(tt(r,o,r,e.wall||13215864,0,s,0)),n.add(tt(r*.14,o*.5,r+.1,4863268,0,s+o*.1,0)),n.add(tt(r+.1,o*.5,r*.14,4863268,0,s+o*.1,0)),s+=o,n.add(tt(r+1,.28,r+1,e.eave||9402972,0,s,0)),s+=.28,r*=.87}return n.add(oa(r*.5,t*.5,e.eave||9402972,0,s,0,4)),n}function Nh(i,t,e,n={}){if(typeof document=="undefined"||!document.createElement)return null;try{let s=document.createElement("canvas"),r=s.getContext&&s.getContext("2d");if(!r)return null;s.width=512,s.height=Math.max(64,Math.round(512*e/t)),r.fillStyle=n.bg||"#f4ecd8",r.fillRect(0,0,s.width,s.height),n.border&&(r.strokeStyle=n.border,r.lineWidth=14,r.strokeRect(7,7,s.width-14,s.height-14)),r.fillStyle=n.ink||"#2b2620",r.textAlign="center",r.textBaseline="middle";let a=n.vertical?[...i]:String(i).split(`
`),o=a.length,c=n.size||Math.min(s.height/(o*1.25),s.width/(Math.max(...a.map(u=>u.length))*(n.vertical?1.2:1.05)));r.font=(n.weight||"800")+" "+c+"px "+(n.font||'"Nanum Myeongjo","Jua","Malgun Gothic",serif'),a.forEach((u,d)=>r.fillText(u,s.width/2,s.height/2+(d-(o-1)/2)*c*1.2));let l=new ii(s);l.colorSpace=Ae,l.anisotropy=4;let h=new Rt(new Tn(t,e),new ke({map:l}));return h.userData.keep=!0,h}catch(s){return null}}function hc(i,t=1.7,e=3.6){let n=$t(Et(.07,.09,e+1.2,5914672,-t/2-.25,0,0,6),Et(.07,.09,e+1.2,5914672,t/2+.25,0,0,6),tt(t+.7,.14,.14,5914672,0,e+1.05,0),tt(t,e,.06,16051416,0,.95,0),tt(t+.2,.16,.16,9059114,0,.85,0)),s=Nh(i,t,e,{vertical:!0,bg:"#f4ecd8",border:"#8a3b2a"});return s&&(s.position.set(0,.95+e/2,.05),n.add(s)),n}function an(i,t=7031340){if(typeof i=="string"){let e=$t(tt(.16,1.5,.16,t,-1.3,0,0),tt(.16,1.5,.16,t,1.3,0,0),tt(3,1.3,.12,15854296,0,.95,0),tt(3.2,.14,.3,4015184,0,2.25,0)),n=Nh(i,2.8,1.1,{border:"#6b4a2c"});return n&&(n.position.set(0,1.6,.07),e.add(n)),e}return t=typeof i=="number"?i:t,$t(tt(.15,1.3,.15,t,-.8,0,0),tt(.15,1.3,.15,t,.8,0,0),tt(2,1,.12,15854296,0,.9,0),tt(1.6,.12,.14,4473924,0,1.55,0),tt(1.3,.1,.14,7829367,0,1.3,0))}function Rn(){return $t(Et(.07,.09,4,3816770,0,0,0,6),tt(.9,.1,.25,3816770,.35,4,0),tt(.4,.08,.2,16773808,.6,3.92,0))}function on(){return $t(tt(1.8,.12,.5,10119999,0,.45,0),tt(.12,.45,.45,1092,-.7,0,0),tt(.12,.45,.45,1092,.7,0,0))}function uc(i=3843669){let t=$t(tt(2.4,2.3,6.4,i,0,.5,0),tt(2.44,.9,5.6,12575730,0,1.6,0),tt(2.1,.9,.1,12575730,0,1.6,3.2),tt(2.44,.25,6.44,16053492,0,2.8,0));for(let e of[-1.2,1.2])for(let n of[-2,2]){let s=Et(.5,.5,.3,2236962,e,0,n,10);s.rotation.z=Math.PI/2,s.position.y=.5,t.add(s)}return t}function ge(i=11875628,t=4){return $t(Et(.06,.06,t,5914672,0,0,0,5),tt(.9,1.4,.05,i,.5,t-1.5,0))}function Cn(i,t,e,n=1,s=1){let r=Mn(n),a=[];for(let o=0;o<i;o++){let c=r()*6.28,l=Math.sqrt(r())*s,h=t*(.6+r()*.8);a.push([Math.cos(c)*l,h*.45,Math.sin(c)*l,h,h*.75,h,r()*3])}return yn("rk2",()=>new ls(1,1),e,a)}function Uh(i=16765773){let t=new Lt,e=new Rt(new An(1.1,1.1,60,10,1,!0),new ke({color:i,transparent:!0,opacity:.28,depthWrite:!1,side:Ve}));e.position.y=30,t.add(e);let n=new Rt(new Ci(3.2,.18,6,24),new ke({color:i,transparent:!0,opacity:.9}));return n.rotation.x=Math.PI/2,n.position.y=.15,t.add(n),t.userData.ring=n,t.userData.beacon=!0,t}function We(i,t=[]){i.updateMatrixWorld(!0);let e=new ee().copy(i.matrixWorld).invert(),n=new Map,s=[],r=new ee,a=new Ot,o=new N,c=new N,l=h=>{for(let u of h.children){let d=u.userData;if(!(t.includes(u)||d.person||d.keep||d.beacon||d.axis||u.isInstancedMesh))if(u.isMesh){if(u.material.transparent||!u.material.isMeshLambertMaterial||u.children.length)continue;r.multiplyMatrices(e,u.matrixWorld),a.getNormalMatrix(r);let f=u.geometry,g=f.attributes.position,_=f.attributes.normal,m=f.attributes.uv,p=f.index,y=u.material.userData.tile||4,x=d.keepUv&&m,v=n.get(u.material);v||(v={p:[],n:[],t:[]},n.set(u.material,v));let P=p?p.count:g.count;for(let T=0;T<P;T++){let R=p?p.getX(T):T;if(o.fromBufferAttribute(g,R).applyMatrix4(r),v.p.push(o.x,o.y,o.z),_?c.fromBufferAttribute(_,R).applyMatrix3(a).normalize():c.set(0,1,0),v.n.push(c.x,c.y,c.z),x)v.t.push(m.getX(R),m.getY(R));else{let U=Math.abs(c.x),J=Math.abs(c.y),M=Math.abs(c.z);J>=U&&J>=M?v.t.push(o.x/y,o.z/y):U>=M?v.t.push(o.z/y,o.y/y):v.t.push(o.x/y,o.y/y)}}s.push(u)}else l(u)}};l(i);for(let h of s)h.parent.remove(h);for(let[h,u]of n){let d=new xe;d.setAttribute("position",new Dt(u.p,3)),d.setAttribute("normal",new Dt(u.n,3)),d.setAttribute("uv",new Dt(u.t,2));let f=new Rt(d,h);f.frustumCulled=!1,i.add(f)}return i}function oi(i,t,e=10130828){return $t(tt(i*1.3,t*.25,i*1.3,e),tt(i,t*.75,i,e,0,t*.25,0))}var ca=(i,t,e)=>Math.max(t,Math.min(e,i)),dc=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Qg=i=>1+(1.6+1)*Math.pow(i-1,3)+1.6*Math.pow(i-1,2),la=class{constructor(t){this.opt=t,this.renderer=t.renderer,this.scene=new Br,this.camera=new He(52,16/9,.3,1500),this.camera.position.set(0,14,18),this.hemi=new ta(16777215,8030822,1.25),this.scene.add(this.hemi),this.sun=new ea(16777215,2.2),this.sun.position.set(40,80,50),this.scene.add(this.sun),this.scene.add(this.sun.target),this.shadows=!1;try{let e=this.renderer;if(e.shadowMap&&!t.noShadow){e.shadowMap.enabled=!0,e.shadowMap.type=Qo,this.shadows=!0;let n=this.sun.shadow;this.sun.castShadow=!0,n.mapSize.set(1024,1024);let s=n.camera;s.left=-34,s.right=34,s.top=34,s.bottom=-34,s.near=10,s.far=220,n.bias=-6e-4,n.normalBias=.05}}catch(e){this.shadows=!1}try{this.renderer.outputColorSpace!==void 0&&na&&(this.renderer.toneMapping=na,this.renderer.toneMappingExposure=1.2)}catch(e){}this.sky=new Rt(new xn(700,24,12),new sn({side:Fe,depthWrite:!1,fog:!1,uniforms:{top:{value:new It(5214160)},bot:{value:new It(12574965)}},vertexShader:"varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 top; uniform vec3 bot; varying float h; void main(){ float k = pow(clamp(h*1.25,0.0,1.0),0.55); gl_FragColor = vec4(mix(bot, top, k),1.0);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`})),this.sky.userData.sky=!0,this.sky.renderOrder=-10,this.sky.frustumCulled=!1,this.scene.add(this.sky),this.scene.fog=new zr(12574965,90,330),this.scene.background=new It(12574965),this.env={sky:new It(12574965),sun:new It(16777215),hemi:new It(16777215)},this.envTo=null,this.world=null,this.player={obj:null,x:0,z:0,yaw:0,mode:"walk",speed:11,frozen:!0,moving:!1,y:0},this.keys={},this.joy={x:0,y:0},this.cam={mode:"follow",bias:null,yaw:Math.PI,pitch:0,pos:new N(0,14,18),look:new N,fpos:new N,flook:new N,snap:!0},this.tweens=[],this.labels=[],this.people=new Set,this.beacons=[],this.items=[],this.spin=[],this.zonesIn={},this.onZone=null,this.onItem=null,this.time=0,this.aspect=16/9,this.w=800,this.h=450,this._v=new N}resize(t,e,n=1){this.w=t,this.h=e,this.aspect=t/e,this.camera.aspect=this.aspect,this.camera.fov=this.aspect<1?66:52,this.camera.updateProjectionMatrix(),this.dpr=n,this.renderer.setPixelRatio(Math.min(n,this.lowQ?1:1.5)),this.renderer.setSize(t,e,!1)}setWorld(t,e){this.world&&this.scene.remove(this.world.root),this.player.obj&&this.scene.remove(this.player.obj),this.clearLabels(),this.clearItems(),this.clearBeacons(),this.world=t,this.scene.add(t.root),this.people=new Set(t.people||[]),this.spin=t.spin||[];let n=this.player;n.obj=e,n.mode=t.mode||"walk",n.speed=t.speed||(n.mode==="fly"?26:11),n.x=t.start.x,n.z=t.start.z,n.yaw=t.start.yaw||0,n.y=n.mode==="fly"?t.alt||7:0,this.scene.add(e),e.position.set(n.x,n.y,n.z),e.rotation.y=n.yaw,e.userData.person&&this.people.add(e),this.zonesIn={},this.cam.mode="follow",this.cam.snap=!0,this.cam.yaw=n.yaw,this.cam.pitch=0,this.markShadows(t.root),this.markShadows(e),this.setEnv(t.env,0),this.updateSectors(!0)}markShadows(t){this.shadows&&t.traverse(e=>{if(!e.isMesh||e.userData.noShadow)return;let n=e.material;!n||n.transparent||n.isMeshBasicMaterial||(e.castShadow=!0,e.receiveShadow=!0)})}lowQuality(){if(!this.lowQ){this.lowQ=!0;try{this.renderer.shadowMap.enabled=!1,this.sun.castShadow=!1,this.shadows=!1,this.renderer.setPixelRatio(1),this.scene.traverse(t=>{t.material&&t.material.isMeshLambertMaterial&&(t.material.needsUpdate=!0)})}catch(t){}}}setEnv(t,e=2.2){if(!t)return;let n={sky:new It(t.sky),sun:new It(t.sun||16777215),hemi:new It(t.hemi||16777215),near:t.near||90,far:t.far||330};if(!e){this.env.sky.copy(n.sky),this.env.sun.copy(n.sun),this.env.hemi.copy(n.hemi),this.scene.fog.near=n.near,this.scene.fog.far=n.far,this.applyEnv();return}let s={sky:this.env.sky.clone(),sun:this.env.sun.clone(),hemi:this.env.hemi.clone(),near:this.scene.fog.near,far:this.scene.fog.far};this.tween(e,r=>{let a=dc(r);this.env.sky.copy(s.sky).lerp(n.sky,a),this.env.sun.copy(s.sun).lerp(n.sun,a),this.env.hemi.copy(s.hemi).lerp(n.hemi,a),this.scene.fog.near=s.near+(n.near-s.near)*a,this.scene.fog.far=s.far+(n.far-s.far)*a,this.applyEnv()})}applyEnv(){this.scene.background.copy(this.env.sky),this.scene.fog.color.copy(this.env.sky),this.sun.color.copy(this.env.sun),this.hemi.color.copy(this.env.hemi);let t=this.sky.material.uniforms;t.bot.value.copy(this.env.sky),t.top.value.copy(this.env.sky).multiplyScalar(.62),t.top.value.b=Math.min(1,t.top.value.b*1.25)}tween(t,e){return new Promise(n=>{if(t<=0){e(1),n();return}this.tweens.push({t:0,dur:t,fn:e,res:n})})}wait(t){return this.tween(t,()=>{})}rise(t,e,n=1.4){return t?e?(t.visible=!0,t.userData.on=!0,t.scale.y=.001,this.tween(n,s=>{t.scale.y=Math.max(.001,Qg(s))})):(t.userData.on=!1,this.tween(n*.6,s=>{t.scale.y=Math.max(.001,1-dc(s))}).then(()=>{t.visible=!1,t.scale.y=1})):Promise.resolve()}ringBurst(t,e,n=16765773){let s=new Rt(new Ci(1,.12,6,40),new ke({color:n,transparent:!0,opacity:.95}));return s.rotation.x=Math.PI/2,s.position.set(t,.4,e),this.scene.add(s),this.tween(2.4,r=>{let a=1+dc(r)*70;s.scale.set(a,a,1+r*6),s.material.opacity=.95*(1-r)}).then(()=>{this.scene.remove(s),s.geometry.dispose(),s.material.dispose()})}addLabel(t,e,n="",s=0){let r=this.opt.labelsEl.ownerDocument,a=r.createElement("div");a.className="lab "+n,a.textContent=t,this.opt.labelsEl.appendChild(a);let o={el:a,target:e,yoff:s,max:9999};return this.labels.push(o),o}removeLabel(t){let e=this.labels.indexOf(t);e>=0&&(this.labels.splice(e,1),t.el.remove())}clearLabels(){for(let t of this.labels)t.el.remove();this.labels=[]}updateLabels(){for(let t of this.labels){let e=this._v;t.target.isObject3D?t.target.getWorldPosition(e):e.set(t.target.x,t.target.y||0,t.target.z),e.y+=t.yoff;let n=Math.hypot(e.x-this.player.x,e.z-this.player.z);e.project(this.camera);let s=e.z<1&&e.z>-1&&n<t.max&&Math.abs(e.x)<1.15&&Math.abs(e.y)<1.15;t.el.style.display=s?"":"none",s&&(t.el.style.transform="translate(-50%,-100%) translate("+((e.x*.5+.5)*this.w).toFixed(1)+"px,"+((-e.y*.5+.5)*this.h).toFixed(1)+"px)")}}setBeacons(t){this.clearBeacons();for(let e of t){let n=Uh(e.color||16765773);n.position.set(e.x,e.y||0,e.z),e.s&&n.scale.set(e.s,1,e.s),this.scene.add(n),this.beacons.push(n)}}clearBeacons(){for(let t of this.beacons)this.scene.remove(t),t.traverse(e=>{e.isMesh&&(e.geometry.dispose(),e.material.dispose())});this.beacons=[]}setItems(t){this.clearItems();let e=this.player;this.items=t.map(n=>{let s=n.r||2.4,r=null,a=null;try{r=new Rt(new Zr(s*.86,s,40),new ke({color:16769658,transparent:!0,opacity:.85,side:Ve,depthWrite:!1})),r.rotation.x=-Math.PI/2,r.position.set(n.x,.09,n.z),a=new Rt(new Ti(s*.86,40),new ke({color:16777215,transparent:!0,opacity:.55,side:Ve,depthWrite:!1})),a.rotation.x=-Math.PI/2,a.position.set(n.x,.08,n.z),a.scale.set(.001,.001,1),this.scene.add(r,a)}catch(o){r=a=null}return Object.assign({},n,{dwell:0,r:s,ring:r,fill:a,armed:Math.hypot(e.x-n.x,e.z-n.z)>=s})})}clearItems(){for(let t of this.items||[])for(let e of[t.ring,t.fill])e&&(this.scene.remove(e),e.geometry.dispose(),e.material.dispose());this.items=[]}focus(t,e,n,s,r={}){let a=(t+n)/2,o=(e+s)/2,c=n-t,l=s-e,h=Math.hypot(c,l)||1;c/=h,l/=h;let u=-l,d=c;d<0&&(u=-u,d=-d);let f=(r.dist||7.5)*(this.aspect<1?1.5:1)+h*.45;this.cam.fpos.set(a+u*f,r.h||3.4,o+d*f),this.cam.flook.set(a,r.lookY||1.15,o),this.cam.mode="focus"}focusPoint(t,e,n,s,r){this.cam.fpos.set(t,e+r,n+s),this.cam.flook.set(t,e,n),this.cam.mode="focus"}follow(){this.cam.mode="follow"}updateCamera(t){let e=this.player,n=this.cam,s=this._tp||(this._tp=new N),r=this._tl||(this._tl=new N);if(n.mode==="follow"){let o=e.mode==="fly",c=this.aspect<1?1.35:1;if(!o){let g=n.bias&&n.bias.zoom||1,_=6.4*(this.aspect<1?1.2:1)*g,m=2.5+1.2*g+n.pitch*4,p=Math.sin(n.yaw),y=Math.cos(n.yaw);s.set(e.x-p*_,e.y+m,e.z-y*_),r.set(e.x+p*4,e.y+1.5-n.pitch*2,e.z+y*4),n.snap&&(n.pos.copy(s),n.look.copy(r));let x=1-Math.exp(-t*9);n.snap=!1,n.pos.lerp(s,x),n.look.lerp(r,x),this.camera.position.copy(n.pos),this.camera.lookAt(n.look);return}let l=(o?34:10.5)*c,h=(o?24:13.5)*c,u=e.x,d=e.z,f=1;if(n.bias){let g=n.bias,_=g.wx==null?.5:g.wx;if(u=e.x*(1-_)+g.x*_,d=(e.z+g.z)/2,f=g.zoom||1.35,g.halfW){let m=g.halfW*1.15/(Math.tan((this.camera.fov||50)*Math.PI/360)*Math.max(.3,this.aspect||1));f=Math.min(2.4,Math.max(f,m/Math.hypot(l,h)))}}r.set(u,e.y+(o?0:1.4),d-(o?4:1.5)),s.set(u,e.y+l*f,d+h*f)}else s.copy(n.fpos),r.copy(n.flook);let a=n.snap?1:1-Math.exp(-t*(n.mode==="follow"?5:2.6));n.snap=!1,n.pos.lerp(s,a),n.look.lerp(r,a),this.camera.position.copy(n.pos),this.camera.lookAt(n.look)}inputVec(){let t=this.joy.x,e=this.joy.y,n=this.keys;(n.ArrowLeft||n.KeyA)&&(t-=1),(n.ArrowRight||n.KeyD)&&(t+=1),(n.ArrowUp||n.KeyW)&&(e-=1),(n.ArrowDown||n.KeyS)&&(e+=1);let s=Math.hypot(t,e);return s>1&&(t/=s,e/=s),[t,e,Math.min(1,s)]}movePlayer(t){let e=this.player,n=this.world;if(!e.obj||!n)return;let[s,r,a]=e.frozen||this.hold?[0,0,0]:this.inputVec();if(e.mode==="walk"&&a>0){let c=this.cam,l=Math.sin(c.yaw),h=Math.cos(c.yaw),u=s,d=r;s=-h*u+l*-d,r=l*u+h*-d}if(e.mode==="walk"&&!(e.frozen||this.hold)&&(this.keys.KeyQ&&(this.cam.yaw+=t*1.8),this.keys.KeyE&&(this.cam.yaw-=t*1.8)),this.autoDir&&!(e.frozen||this.hold)&&(s=this.autoDir.x,r=this.autoDir.z,a=Math.hypot(s,r)),e.moving=a>.12,e.moving){e.x+=s*e.speed*t,e.z+=r*e.speed*t;let l=Math.atan2(s,r)-e.yaw;for(;l>Math.PI;)l-=2*Math.PI;for(;l<-Math.PI;)l+=2*Math.PI;if(e.yaw+=l*Math.min(1,t*(e.mode==="fly"?4:12)),e.bank=ca(-l*1.2,-.6,.6),e.mode==="walk"){let u=e.yaw-this.cam.yaw;for(;u>Math.PI;)u-=2*Math.PI;for(;u<-Math.PI;)u+=2*Math.PI;Math.abs(u)<2.5&&(this.cam.yaw+=u*Math.min(1,t*1.5))}if(e.mode==="walk")for(let u of n.colliders||[]){if(u.off)continue;let d=e.x-u.x,f=e.z-u.z,g=u.r+.5,_=d*d+f*f;if(_<g*g&&_>1e-6){let m=Math.sqrt(_);e.x=u.x+d/m*g,e.z=u.z+f/m*g}}let h=n.bounds;e.x=ca(e.x,h.minx,h.maxx),e.z=ca(e.z,h.minz,h.maxz)}else e.bank=0;let o=e.obj;o.position.set(e.x,e.y+(e.mode==="fly"?Math.sin(this.time*2)*.25:0),e.z),o.rotation.y=e.yaw,e.mode==="fly"&&(o.rotation.z=(o.rotation.z||0)+((e.bank||0)-(o.rotation.z||0))*Math.min(1,t*5)),o.userData.person&&(o.userData.person.mode=e.moving?"walk":"idle")}look(t,e){this.cam.yaw-=t*.006,this.cam.pitch=ca(this.cam.pitch+e*.003,-.35,.6)}teleport(t,e,n){let s=this.player;s.x=t,s.z=e,n!=null&&(s.yaw=n,this.cam.yaw=n),this.cam.snap=!0,this.zonesIn={},this.updateSectors(!0)}checkZones(){let t=this.player,e=this.world;if(!(!e||t.frozen))for(let n of e.zones||[]){if(n.off)continue;let s=Math.hypot(t.x-n.x,t.z-n.z)<n.r;if(s&&!this.zonesIn[n.id]){if(this.zonesIn[n.id]=!0,this.onZone&&this.onZone(n.id),t.frozen)return}else s||(this.zonesIn[n.id]=!1)}}checkItems(t){let e=this.player;if(!(e.frozen||!this.items.length))for(let n of this.items){let s=Math.hypot(e.x-n.x,e.z-n.z)<n.r;if(s||(n.armed=!0),n.dwell=s&&n.armed?n.dwell+t:0,n.ring){let r=1+Math.sin(this.time*4)*.05;n.ring.scale.set(r,r,1);let a=Math.max(.001,Math.min(1,n.dwell/.55));n.fill.scale.set(a,a,1)}if(n.dwell>.55){n.dwell=0;let r=this.onItem;r&&r(n.id);return}}}updateSectors(t){let e=this.world;if(!e||!e.sectors)return;let n=this.player;for(let s of e.sectors){let r=Math.hypot(n.x-s.x,n.z-s.z)<s.r;(r!==s.near||t)&&(s.near=r,s.group.visible=r)}}step(t){t=Math.min(t,.05),this.time+=t;for(let n=this.tweens.length-1;n>=0;n--){let s=this.tweens[n];s.t+=t;let r=Math.min(1,s.t/s.dur);s.fn(r),r>=1&&(this.tweens.splice(n,1),s.res())}this.movePlayer(t),this.updateSectors(!1),this.checkZones(),this.checkItems(t),Di.x=this.camera.position.x,Di.z=this.camera.position.z;for(let n of this.people)Dh(n,t);for(let n of this.spin)n.rotation[n.userData.axis||"y"]+=t*(n.userData.rate||1);for(let n of this.beacons){let s=n.userData.ring,r=1+Math.sin(this.time*3)*.15;s.scale.set(r,r,1),n.rotation.y+=t}this.updateCamera(t);let e=this.player;this.sun.position.set(e.x+40,80,e.z+50),this.sun.target.position.set(e.x,0,e.z),this.sky.position.copy(this.camera.position)}render(){this.camera.updateMatrixWorld(),this.renderer.render(this.scene,this.camera),this.updateLabels()}};function fc(i){if(i.beats)return i.beats;if(!i._beats){let t=i.quest;i._beats=[{t:"say",lines:i.greet,aid:"g"},Object.assign({t:t.type,aid:"q"},t,{opts:t.opts.map(e=>Object.assign({},e,{no:e.no?[{text:e.no}]:null}))}),{t:"solved"},{t:"say",lines:i.yes,aid:"y"}]}return i._beats}var tx=(i,t)=>i.aid||"b"+t+"_";async function ex(i,t){let e=3,n=fc(i);await t.shift(i,!0);for(let s=0;s<n.length;s++){let r=n[s],a=tx(r,s);if(r.t==="say")await t.say(i,r.who,a,r.lines);else if(r.t==="hear")await t.hear(i,r,a);else if(r.t==="look")await t.look(i,r,a);else if(r.t==="solved")await t.solved(i);else for(;;){let o=await t[r.t](i,r),c=r.opts.find(l=>l.id===o);if(c&&c.ok)break;e=Math.max(1,e-1),await t.wrong(i,r,c,e,r.aid==="q"?"n_"+c.id+"_":a+"n_"+c.id+"_")}}return await t.card(i,e),await t.shift(i,!1),e}function nx(i,t){return i.sites.filter(e=>!t.done[e.id]&&e.after.every(n=>t.done[n]))}async function Oh(i,t,e){for(e.intro||(await t.intro(i),e.intro=1,t.save(e));;){let n=nx(i,e);if(!n.length)break;let s=await t.goto(n,e),r=await ex(s,t);e.done[s.id]=1,e.stars[s.id]=r,t.save(e),await t.leave(s,e)}e.sent||(e.sent=await t.final(i,e),t.save(e)),e.end=1,t.save(e),await t.result(i,e)}function ha(){return{intro:0,done:{},stars:{},sent:"",end:0}}function Fh(i,t){let e=(i||"").replace(/\s+/g,""),n=[];for(let s of t){let[r,a]=s.split("|");e.includes(r)&&n.push(a||r)}return n}var ix={glass:'<path d="M22 10h10v6l5 8v22a6 6 0 0 1-6 6h-8a6 6 0 0 1-6-6V24l5-8z" fill="#9fdcc8" stroke="#3f8f7c" stroke-width="2"/><path d="M36 18c8 0 9 14 1 16" fill="none" stroke="#3f6fb5" stroke-width="3"/><path d="M44 34h12l-2 16a3 3 0 0 1-3 2h-2a3 3 0 0 1-3-2z" fill="#b9e8d8" stroke="#3f8f7c" stroke-width="2"/>',sword:'<rect x="27" y="6" width="10" height="12" rx="4" fill="#e2b93b" stroke="#8a6a12" stroke-width="2"/><rect x="18" y="18" width="28" height="7" rx="2" fill="#e2b93b" stroke="#8a6a12" stroke-width="2"/><path d="M25 25h14l-2 32h-10z" fill="#f0cf5a" stroke="#8a6a12" stroke-width="2"/><circle cx="32" cy="32" r="3" fill="#c22b2b"/><circle cx="32" cy="42" r="3" fill="#c22b2b"/><circle cx="32" cy="51" r="2.4" fill="#c22b2b"/><rect x="39" y="30" width="9" height="6" rx="2" fill="#e2b93b" stroke="#8a6a12" stroke-width="2"/>',stone:'<rect x="4" y="18" width="56" height="30" rx="5" fill="#b3ada0" stroke="#6f6a60" stroke-width="2"/><circle cx="20" cy="33" r="10" fill="#cfc9bb" stroke="#6f6a60" stroke-width="2"/><circle cx="44" cy="33" r="10" fill="#cfc9bb" stroke="#6f6a60" stroke-width="2"/><path d="M44 26v14M39 31c2-3 3-3 5 0M49 31c-2-3-3-3-5 0" stroke="#6f6a60" stroke-width="2" fill="none"/><path d="M15 36c2-5 8-5 10 0M17 30l3 3 3-3" stroke="#6f6a60" stroke-width="2" fill="none"/>',statue:'<rect x="18" y="52" width="28" height="7" fill="#9a958c"/><path d="M22 52c0-16 2-24 10-24s10 8 10 24z" fill="#c4b594" stroke="#7a6f58" stroke-width="2"/><circle cx="32" cy="18" r="9" fill="#c4b594" stroke="#7a6f58" stroke-width="2"/><path d="M25 21c2 8 12 8 14 0" fill="#9c8d70"/><rect x="23" y="9" width="18" height="4" rx="2" fill="#9c8d70"/><rect x="42" y="30" width="4" height="22" fill="#9c8d70"/>',kumara:'<circle cx="32" cy="18" r="10" fill="#d0a078" stroke="#6f4a30" stroke-width="2"/><path d="M12 58c0-16 8-26 20-26s20 10 20 26z" fill="#8a3b2a" stroke="#5a2018" stroke-width="2"/><rect x="24" y="40" width="18" height="12" rx="1" fill="#f1e6c8" stroke="#6f4a30" stroke-width="2"/><path d="M27 44h12M27 48h9" stroke="#6f4a30" stroke-width="1.6"/>',xuan:'<circle cx="24" cy="20" r="9" fill="#dcae84" stroke="#6f4a30" stroke-width="2"/><path d="M8 58c0-14 6-24 16-24s16 10 16 24z" fill="#6b5a45" stroke="#3f3428" stroke-width="2"/><path d="M48 58V26l-5 0 7-6 7 6-5 0v32z" fill="#c9a878" stroke="#7a6240" stroke-width="2"/><path d="M44 34h12M44 42h12M44 50h12" stroke="#7a6240" stroke-width="2"/>',hyecho:'<path d="M14 18l18-10 18 10z" fill="#d9c07a" stroke="#8a6a2a" stroke-width="2"/><circle cx="32" cy="24" r="8" fill="#dcae84" stroke="#6f4a30" stroke-width="2"/><path d="M14 58c0-14 7-22 18-22s18 8 18 22z" fill="#8f8a80" stroke="#55514a" stroke-width="2"/><path d="M52 30v28" stroke="#6f452a" stroke-width="3"/>',ennin:'<circle cx="22" cy="20" r="9" fill="#dcae84" stroke="#6f4a30" stroke-width="2"/><path d="M6 58c0-14 6-24 16-24s16 10 16 24z" fill="#4a4a55" stroke="#2a2a33" stroke-width="2"/><path d="M40 50h20l-4 8H44z" fill="#8a5a36" stroke="#5a3a20" stroke-width="2"/><path d="M50 50V28l9 16H50" fill="#f3ecd8" stroke="#5a3a20" stroke-width="2"/>'};function kh(i){return'<svg viewBox="0 0 64 64" aria-hidden="true">'+(ix[i]||"")+"</svg>"}var ua=class{constructor(t,e,n){this.doc=t,this.win=e,this.clock=n,this.$=r=>t.getElementById(r),this.skip=null,this.snd=e.SND||{},this.audio=null,this.muted=!1;let s=()=>{this.skip&&this.skip()};this.$("dlg").addEventListener("click",s)}initAudio(){try{let t=this.win.AudioContext||this.win.webkitAudioContext;if(t&&!this.ac&&(this.ac=new t),this.ac&&this.ac.state!=="running"){let e=this.ac.resume();e&&e.catch&&e.catch(()=>{})}}catch(t){}}sfx(t){let e=this.ac;if(!e||this.muted)return;let n={shift:[[392,0,.5],[523,.12,.5],[659,.24,.5],[784,.36,.6],[1047,.5,.9],[1319,.66,1.2]],back:[[1047,0,.4],[784,.12,.4],[659,.24,.5],[523,.36,.8]],ok:[[784,0,.18],[1047,.14,.18],[1319,.28,.5]],no:[[233,0,.22,"square"],[196,.2,.4,"square"]],card:[[659,0,.15],[880,.1,.15],[1175,.2,.15],[1568,.3,.6]],pick:[[880,0,.12]],land:[[330,0,.5,"sine"],[262,.2,.8,"sine"]]}[t];if(n)try{let s=e.currentTime+.02;for(let[r,a,o,c]of n){let l=e.createOscillator(),h=e.createGain();l.type=c||"triangle",l.frequency.value=r,h.gain.setValueAtTime(1e-4,s+a),h.gain.exponentialRampToValueAtTime(c==="square"?.05:.11,s+a+.02),h.gain.exponentialRampToValueAtTime(1e-4,s+a+o),l.connect(h),h.connect(e.destination),l.start(s+a),l.stop(s+a+o+.05)}}catch(s){}}show(t,e=!0){let n=this.$(t);n&&(n.hidden=!e,n.classList.toggle("on",!!e))}task(t){this.$("taskTx").textContent=t||"",this.$("task").classList.remove("pop"),this.$("task").offsetWidth,this.$("task").classList.add("pop")}async toast(t,e=2.2){let n=this.$("toast");n.textContent=t,n.classList.add("on"),await this.clock.wait(e),n.classList.remove("on")}hint(t){let e=this.$("hint");e.textContent=t||"",this.show("hint",!!t)}book(t,e){this.$("bookN").textContent=t+"/"+e}flash(){let t=this.$("flash");t.classList.remove("go"),t.offsetWidth,t.classList.add("go")}async era(t,e,n=2.6){this.$("eraT").textContent=t,this.$("eraS").textContent=e||"";let s=this.$("era");s.classList.add("on"),await this.clock.wait(n),s.classList.remove("on")}async fade(t,e="",n=.6){let s=this.$("fade");this.$("fadeTx").textContent=e,s.classList.toggle("on",t),await this.clock.wait(n)}stopVoice(){if(this.audio){try{this.audio.pause()}catch(t){}this.audio=null}try{this.win.speechSynthesis&&this.win.speechSynthesis.cancel()}catch(t){}}speak(t,e){return new Promise(n=>{let s=!1,r=()=>{s||(s=!0,this.skip=null,this.finNow=null,this.stopVoice(),n())};this.finNow=r;let a=!1,o=()=>{if(a)return;a=!0;let h=1.4+e.length*.085;this.clock.wait(h).then(r)};this.muteNow=()=>{this.stopVoice(),o()},this.initAudio(),this.clock.wait(.35).then(()=>{s||(this.skip=r)});let c=this.win.Audio,l=this.ac;if(!this.muted&&l&&this.snd[t]&&this.win.fetch){let h=!1;this.clock.wait(5).then(()=>{!s&&!h&&o()}),this.win.fetch("snd/"+t+".mp3").then(u=>{if(!u.ok)throw 0;return u.arrayBuffer()}).then(u=>new Promise((d,f)=>l.decodeAudioData(u,d,f))).then(u=>{if(s||a)return;if(l.state!=="running"){o();return}h=!0;let d=l.createBufferSource();d.buffer=u,d.connect(l.destination),d.onended=()=>this.clock.wait(.45).then(r),d.start(),this.clock.wait(u.duration+2.5).then(r),this.audio={pause(){try{d.onended=null,d.stop()}catch(f){}}}}).catch(()=>{if(!(s||a)){h=!0;try{let u=new c("snd/"+t+".mp3");this.audio=u,u.addEventListener("ended",()=>this.clock.wait(.45).then(r)),u.addEventListener("error",o);let d=u.play();d&&d.catch&&d.catch(o)}catch(u){o()}}});return}if(!this.muted&&c&&this.snd[t])try{let h=new c("snd/"+t+".mp3");this.audio=h,h.addEventListener("ended",()=>this.clock.wait(.45).then(r)),h.addEventListener("error",o);let u=h.play();u&&u.catch&&u.catch(o);return}catch(h){}o()})}async line(t,e,n,s=""){let r=this.$("dlg");r.className=s,this.$("dlgWho").textContent=t;{let d=this.$("dlgFace"),f=this.faces&&this.faces[t],g=f&&this.win.IMG&&this.win.IMG[f];d&&(d.hidden=!(g&&g.f),g&&g.f&&d.getAttribute("data-k")!==f&&(d.src=g.f,d.setAttribute("data-k",f)),r.classList.toggle("face",!!(g&&g.f)))}let a=this.$("dlgTx");a.textContent="",this.show("dlg",!0);let o=0,c=!1,l=e.length,u=(async()=>{for(;o<l&&!c;)o=Math.min(l,o+2),a.textContent=e.slice(0,o),await this.clock.wait(.045);a.textContent=e})();await this.speak(n,e),c=!0,await u,a.textContent=e}hideDlg(){this.show("dlg",!1)}pick(t,e){return new Promise(n=>{this.$("pickAsk").textContent=t;let s=this.$("pickOps");s.innerHTML="",e.forEach((r,a)=>{let o=this.doc.createElement("button");o.className="op",o.dataset.id=r.id,o.innerHTML="<i>"+"\u2460\u2461\u2462"[a]+"</i><span></span>",o.querySelector("span").textContent=r.label,o.addEventListener("click",()=>{this.sfx("pick"),this.show("pick",!1),n(r.id)}),s.appendChild(o)}),this.show("pick",!0)})}async cardPop(t,e){this.$("cpIcon").innerHTML=kh(t.icon),this.$("cpT").textContent=t.t,this.$("cpS").textContent=t.s,this.$("cpStar").textContent="\u2605".repeat(e)+"\u2606".repeat(3-e),this.show("cardPop",!0),this.sfx("card"),await new Promise(n=>{let s=!1,r=()=>{s||(s=!0,n())};this.$("cpOk").onclick=r,this.clock.wait(25).then(r)}),this.show("cardPop",!1)}cardHTML(t,e){return'<div class="cd"><div class="ci">'+kh(t.icon)+'</div><div class="ct"></div><div class="cs"></div>'+(e?'<div class="cst">'+"\u2605".repeat(e)+"\u2606".repeat(3-e)+"</div>":"")+"</div>"}fillCards(t,e,n,s){t.innerHTML="";for(let r of e.sites){let a=this.doc.createElement("div"),o=!!n.done[r.id];a.innerHTML=this.cardHTML(o?r.card:{icon:"",t:"?",s:""},o?n.stars[r.id]:0);let c=a.firstChild;o||c.classList.add("no"),c.querySelector(".ct").textContent=o?r.card.t:"\uC544\uC9C1 \uBABB \uCC3E\uC74C",c.querySelector(".cs").textContent=o?s?r.card.s:r.card.kw:r.name,t.appendChild(c)}}openBook(t,e){this.$("bookTitle").textContent=t.title,this.fillCards(this.$("bookCards"),t,e,!0);let n=this.$("bookBoard");n&&(n.hidden=!t.board,t.board&&this.drawBoard(n,t.board,e.lines||{},null)),this.show("book",!0)}drawBoard(t,e,n,s){let r=this.doc,a="http://www.w3.org/2000/svg";t.innerHTML="";let o=r.createElementNS(a,"svg");o.setAttribute("viewBox","0 0 100 100"),o.setAttribute("preserveAspectRatio","none"),o.setAttribute("class","bdSvg"),t.appendChild(o);let c=e.home,l=(f,g)=>{let _=r.createElementNS(a,"line");return _.setAttribute("x1",c.x),_.setAttribute("y1",c.y),_.setAttribute("x2",g.x),_.setAttribute("y2",g.y),_.setAttribute("class",f),_.setAttribute("vector-effect","non-scaling-stroke"),o.appendChild(_),_},h={},u={};for(let f of e.nodes)n[f.id]&&(u[f.id]=l("bdLine",f));let d=(f,g)=>{let _=r.createElement("button");_.type="button",_.className="bdNode "+g,_.style.left=f.x+"%",_.style.top=f.y+"%",_.dataset.id=f.id;let m=r.createElement("span");if(m.textContent=f.label,_.appendChild(m),n[f.id]&&e.lineName[f.id]){let p=r.createElement("small");p.textContent=e.lineName[f.id],_.appendChild(p)}return t.appendChild(_),h[f.id]=_,_};d(c,"home");for(let f of e.nodes){let g=s&&s.opts.some(m=>m.id===f.id);if(f.soft&&!n[f.id]&&!g)continue;let _=d(f,(g?"cand":"off")+(n[f.id]?" got":"")+(f.soft?" soft":""));_.disabled=!g}return{svg:o,btns:h,mk:l,lineEls:u}}boardPick(t,e,n){return new Promise(s=>{this.$("bdAsk").textContent=n.ask,this.$("bdX").hidden=!0;let r=this.drawBoard(this.$("bdMap"),t,e,n);for(let a of n.opts){let o=r.btns[a.id],c=t.nodes.find(l=>l.id===a.id);o.addEventListener("click",async()=>{for(let l in r.btns)r.btns[l].disabled=!0;this.sfx("pick"),r.mk(a.ok?"bdLine new":"bdLine bad",c),o.classList.add(a.ok?"yes":"no"),await this.clock.wait(1.1),this.show("board",!1),s(a.id)})}this.show("board",!0)})}async boardShow(t,e,n){let s=Object.assign({},e);delete s[n],this.$("bdAsk").textContent="\uC218\uC0AC\uD310\uC5D0 \uC120\uC774 \uD558\uB098 \uB354 \uADF8\uC5B4\uC84C\uC5B4\uC694: "+(t.lineName[n]||""),this.$("bdX").hidden=!1;let r=this.drawBoard(this.$("bdMap"),t,e,null),a=r.lineEls[n];a&&a.setAttribute("class","bdLine new"),this.show("board",!0),this.sfx("card"),await new Promise(o=>{let c=!1,l=()=>{c||(c=!0,this.boardClose=null,o())};this.boardClose=l,this.clock.wait(6).then(l)}),this.show("board",!1)}final(t,e){let n=t.final;return new Promise(s=>{this.$("fnTitle").textContent=n.title,this.$("fnLead").textContent=n.lead,this.$("fnAsk").textContent=n.ask,this.$("fnStem").textContent=n.stem,this.fillCards(this.$("fnCards"),t,e,!1);let r=this.$("wtx"),a=this.$("fnMsg"),o=this.$("fnOk");r.value="",r.placeholder=n.placeholder,a.textContent="";let c=0,l=()=>{let h=r.value.trim();if(h.length<4){a.textContent="\uD55C \uBB38\uC7A5\uC73C\uB85C \uC368 \uC8FC\uC138\uC694.",a.className="warn";return}let u=Fh(h,n.kws);if(c++,u.length<n.need&&c<2){a.className="warn",a.textContent=(u.length?"\u2018"+u.join("\u2019, \u2018")+"\u2019\uC774(\uAC00) \uB4E4\uC5B4\uAC14\uC5B4\uC694. ":"")+"\uCE74\uB4DC\uC5D0 \uC801\uD78C \uB0B1\uB9D0\uC744 "+n.need+"\uAC1C \uC774\uC0C1 \uB123\uC5B4 \uB2E4\uC2DC \uC368 \uBCFC\uAE4C\uC694? \uC774\uB300\uB85C \uB0B4\uB824\uBA74 \uD55C \uBC88 \uB354 \uB204\uB974\uC138\uC694.";return}this.show("final",!1),s({text:n.stem+" "+h,hit:u})};o.onclick=l,r.onkeydown=h=>{h.key==="Enter"&&!h.isComposing&&(h.preventDefault(),l()),h.stopPropagation()},this.show("final",!0)})}result(t,e){return new Promise(n=>{let s=t.sites.reduce((o,c)=>o+(e.stars[c.id]||0),0),r=t.sites.length*3;this.$("rsTitle").textContent=t.title,this.$("rsStar").textContent="\uBCC4 "+s+" / "+r,this.$("rsSent").textContent=e.sent&&e.sent.text?e.sent.text:"",this.$("rsNote").textContent=t.final.note;let a=e.sent&&e.sent.hit||[];this.$("rsHit").textContent=a.length?"\uB0B4 \uBB38\uC7A5\uC5D0 \uB4E4\uC5B4\uAC04 \uB0B1\uB9D0: "+a.join(", "):"",this.fillCards(this.$("rsCards"),t,e,!0),this.$("rsHome").onclick=()=>n("home"),this.$("rsAgain").onclick=()=>n("again"),this.show("result",!0)})}drawMini(t,e,n,s){let r=this.$("mini"),a=t&&t.mini;if(!r||!r.getContext||!a)return;let o=r.getContext("2d");if(!o)return;let c=r.width,l=r.height,h=a.bounds,u=c/(h.maxx-h.minx),d=l/(h.maxz-h.minz),f=Math.min(u,d),g=(c-(h.maxx-h.minx)*f)/2,_=(l-(h.maxz-h.minz)*f)/2,m=x=>g+(x-h.minx)*f,p=x=>_+(x-h.minz)*f;if(o.clearRect(0,0,c,l),a.land){o.fillStyle="#7fbfdc",o.fillRect(0,0,c,l),o.fillStyle="#efe6cc";for(let x of a.land)o.beginPath(),x.forEach((v,P)=>P?o.lineTo(m(v[0]),p(v[1])):o.moveTo(m(v[0]),p(v[1]))),o.closePath(),o.fill();for(let x in a.routePts)!s||!s[x]||(o.strokeStyle=s[x],o.lineWidth=2,o.beginPath(),a.routePts[x].forEach((v,P)=>P?o.lineTo(m(v[0]),p(v[1])):o.moveTo(m(v[0]),p(v[1]))),o.stroke());for(let[,x,v]of a.cities)o.fillStyle="#d9483b",o.beginPath(),o.arc(m(x),p(v),3,0,7),o.fill()}else{o.fillStyle="#a9d488",o.fillRect(0,0,c,l),o.fillStyle="#7fb85e";for(let x of a.hills||[])o.beginPath(),o.arc(m(x[0]),p(x[1]),x[2]*f,0,7),o.fill();o.fillStyle="#6bb4d6";for(let x of a.water||[])o.beginPath(),o.ellipse(m(x[0]),p(x[1]),x[2]*f,x[3]*f,0,0,7),o.fill();o.strokeStyle="#f4efe2",o.lineCap="round";for(let x of a.roads)o.lineWidth=Math.max(2,x[4]*f*.9),o.beginPath(),o.moveTo(m(x[0]),p(x[1])),o.lineTo(m(x[2]),p(x[3])),o.stroke();o.fillStyle="#4a4338",o.font="700 11px sans-serif",o.textAlign="center";for(let x of a.spots)o.fillText(x[0],m(x[1]),p(x[2])-5)}let y=Date.now()/300;for(let x of n||[])o.fillStyle="rgba(255,196,0,.35)",o.beginPath(),o.arc(m(x.x),p(x.z),7+Math.sin(y)*2.5,0,7),o.fill(),o.fillStyle="#f2a900",o.beginPath(),o.arc(m(x.x),p(x.z),4,0,7),o.fill();if(e.x>=h.minx&&e.x<=h.maxx){let x=m(e.x),v=p(e.z);o.save(),o.translate(x,v),o.rotate(-e.yaw+Math.PI),o.fillStyle="#d9483b",o.strokeStyle="#fff",o.lineWidth=1.5,o.beginPath(),o.moveTo(0,-7),o.lineTo(5,6),o.lineTo(0,3),o.lineTo(-5,6),o.closePath(),o.fill(),o.stroke(),o.restore()}}arrow(t,e,n){let s=this.$("arrow");if(!e){s.hidden=!0;return}let r=e.x-t.x,a=e.z-t.z;if(Math.hypot(r,a)<(e.near||14)){s.hidden=!0;return}let c=Math.atan2(r,-a);if(n!=null){let l=Math.sin(n),h=Math.cos(n);c=Math.atan2(-h*r+l*a,l*r+h*a)}s.hidden=!1,this.$("arrowI").style.transform="rotate("+(c*180/Math.PI).toFixed(0)+"deg)"}};var $e=i=>i*Math.PI/180;function zh(i,t){let n=$e(t.lat-i.lat),s=$e(t.lng-i.lng),r=Math.sin(n/2)**2+Math.cos($e(i.lat))*Math.cos($e(t.lat))*Math.sin(s/2)**2;return 2*6371e3*Math.asin(Math.sqrt(r))}function sx(i,t){let e=Math.sin($e(t.lng-i.lng))*Math.cos($e(t.lat)),n=Math.cos($e(i.lat))*Math.sin($e(t.lat))-Math.sin($e(i.lat))*Math.cos($e(t.lat))*Math.cos($e(t.lng-i.lng));return(Math.atan2(e,n)*180/Math.PI+360)%360}function rx(i,t,e){let s=e/6371e3,r=$e(t),a=$e(i.lat),o=$e(i.lng),c=Math.asin(Math.sin(a)*Math.cos(s)+Math.cos(a)*Math.sin(s)*Math.cos(r)),l=o+Math.atan2(Math.sin(r)*Math.sin(s)*Math.cos(a),Math.cos(s)-Math.sin(a)*Math.sin(c));return{lat:c*180/Math.PI,lng:l*180/Math.PI}}function Bh(i,t,e=7e3){return new Promise(n=>{if(!t||!i.document||!i.document.createElement)return n(null);let s=!1,r=a=>{s||(s=!0,n(a))};try{let a=i.document.createElement("script");a.src="https://dapi.kakao.com/v2/maps/sdk.js?appkey="+encodeURIComponent(t)+"&autoload=false&libraries=services",a.onload=()=>{try{i.kakao.maps.load(()=>r(i.kakao&&i.kakao.maps&&i.kakao.maps.Roadview?i.kakao:null))}catch(o){r(null)}},a.onerror=()=>r(null),i.document.head.appendChild(a),i.setTimeout(()=>r(null),e)}catch(a){r(null)}})}var da=class{constructor(t,e,n){this.win=t,this.K=e.maps,this.ui=n,this.$=s=>t.document.getElementById(s),this.rv=null}nearest(t,e){return new Promise(n=>{let s=!1,r=a=>{s||(s=!0,n(a))};try{this.client.getNearestPanoId(new this.K.LatLng(t.lat,t.lng),e,a=>r(a||null))}catch(a){r(null)}this.win.setTimeout(()=>r(null),4e3)})}find(t){return new Promise(e=>{let n=!1,s=r=>{n||(n=!0,e(r))};try{let r=this.K.services;new r.Places().keywordSearch(t,(a,o)=>{o===r.Status.OK&&a&&a[0]?s({lat:+a[0].y,lng:+a[0].x}):s(null)})}catch(r){s(null)}this.win.setTimeout(()=>s(null),3e3)})}async walk(t,e){let n=this.K,s=this.$,r={lat:t.lat,lng:t.lng};if(t.kw&&n.services){let a=await this.find(t.kw);a&&zh(a,r)<1500&&(r=a)}s("rv").hidden=!1,this.win.document.body.classList.add("rvOn");try{if(this.rv)this.rv.relayout(),this.map.relayout();else{this.rv=new n.Roadview(s("rvPano")),this.client=new n.RoadviewClient,this.map=new n.Map(s("rvMap"),{center:new n.LatLng(r.lat,r.lng),level:3});try{this.map.addOverlayMapTypeId(n.MapTypeId.ROADVIEW)}catch(y){}this.me=new n.Marker({position:new n.LatLng(r.lat,r.lng)}),this.me.setMap(this.map)}let a=t.near||45,o=t.from||rx(r,t.bear==null?180:t.bear,110),c=await this.nearest(o,70)||await this.nearest(r,120)||await this.nearest(r,400)||await this.nearest(r,1200);if(!c)return this.hide(),"none";let l=new n.LatLng(r.lat,r.lng),h=new n.CustomOverlay({position:l,content:'<div class="rvPin">'+t.label+"</div>",yAnchor:1});h.setMap(this.rv);let u=new n.CustomOverlay({position:l,content:'<div class="rvDot"></div>'});u.setMap(this.map);let d=s("rvGo"),f=s("rvInfo");d.hidden=!0;let g=!1,_=()=>{let y=this.rv.getPosition();if(!y)return;let x={lat:y.getLat(),lng:y.getLng()},v=zh(x,r);f.textContent=t.label+"\uAE4C\uC9C0 \uC57D "+Math.round(v)+"m \xB7 \uAE38 \uC704\uC758 \uD654\uC0B4\uD45C\uB97C \uB20C\uB7EC \uAC78\uC5B4\uAC00\uC138\uC694";try{this.map.setCenter(y),this.me.setPosition(y)}catch(P){}v<a&&!g&&(g=!0,d.textContent="\uB3C4\uCC29! \uC5EC\uAE30\uC11C \uC2DC\uAC04\uC758 \uBB38 \uC5F4\uAE30",d.hidden=!1)},m=()=>{try{let y=this.rv.getPosition();this.rv.setViewpoint({pan:sx({lat:y.getLat(),lng:y.getLng()},r),tilt:0,zoom:0})}catch(y){}_()};n.event.addListener(this.rv,"init",m),n.event.addListener(this.rv,"position_changed",_),this.rv.setPanoId(c,new n.LatLng(o.lat,o.lng)),e&&this.ui.task(e);let p=this.win.setTimeout(()=>{g||(d.textContent="\uB354 \uBABB \uAC00\uACA0\uC73C\uBA74 \uC5EC\uAE30\uC11C \uC2DC\uAC04\uC758 \uBB38 \uC5F4\uAE30",d.hidden=!1)},4e4);return await new Promise(y=>{d.onclick=y}),this.win.clearTimeout(p),n.event.removeListener(this.rv,"init",m),n.event.removeListener(this.rv,"position_changed",_),h.setMap(null),u.setMap(null),this.hide(),"ok"}catch(a){return this.hide(),"none"}}hide(){this.$("rv").hidden=!0,this.win.document.body.classList.remove("rvOn")}};var we="\uD558\uB78C",Vn={id:"gj",title:"\uC655\uB989\uC744 \uC9C0\uD0A4\uB294 \uB0AF\uC120 \uC5BC\uAD74",kind:"\uB3C4\uC2DC \uD0D0\uBC29 \xB7 \uACBD\uC8FC",page:"\uAD50\uACFC\uC11C 36~37\uCABD",blurb:"\uC218\uD559\uC5EC\uD589 \uB9C8\uC9C0\uB9C9 \uB0A0, \uBAA8\uB460 \uBC1C\uD45C\uB97C \uAC74 \uB0B4\uAE30. \uC6D0\uC131\uC655\uB989 \uC55E \uB3CC\uC0AC\uB78C\uC740 \uC65C \uC2E0\uB77C \uC0AC\uB78C \uC5BC\uAD74\uC774 \uC544\uB2D0\uAE4C? \uD574 \uC9C0\uAE30 \uC804\uC5D0 \uC99D\uAC70 \uC14B\uC744 \uCC3E\uC544\uB77C.",goal:"\uC99D\uAC70 \uCE74\uB4DC 4\uC7A5\uC744 \uBAA8\uC544 \uB0B4\uAE30\uC5D0\uC11C \uC774\uAE30\uAE30",cast:{haram:we},intro:[{who:we,text:"\uC57C, \uC774\uB9AC \uC640 \uBD10. \uC218\uD559\uC5EC\uD589 \uC640\uC11C \uBCF8 \uAC83 \uC911\uC5D0 \uC774 \uB3CC\uC0AC\uB78C\uC774 \uC81C\uC77C \uC774\uC0C1\uD574!"},{who:we,text:"\uB208\uC740 \uBD80\uB9AC\uBD80\uB9AC, \uC218\uC5FC\uC740 \uACF1\uC2AC\uACF1\uC2AC. \uC2E0\uB77C \uC784\uAE08\uC758 \uBB34\uB364\uC744 \uC9C0\uD0A4\uB294\uB370 \uC5BC\uAD74\uC740 \uC601 \uC2E0\uB77C \uC0AC\uB78C\uC774 \uC544\uB2C8\uC796\uC544."},{who:we,text:"\uC6D0\uC131\uC655\uC740 798\uB144\uC5D0 \uC138\uC0C1\uC744 \uB5A0\uB0AC\uB300. \uCC9C\uC774\uBC31 \uB144\uB3C4 \uB354 \uC804\uC5D0, \uC2E0\uB77C \uC0AC\uB78C\uC774 \uC774\uB7F0 \uC5BC\uAD74\uC744 \uC5B4\uB514\uC11C \uBD24\uACA0\uC5B4?"},{who:we,text:"\uB09C \uC870\uAC01\uD55C \uC0AC\uB78C\uC774 \uC0C1\uC0C1\uC73C\uB85C \uC9C0\uC5B4\uB0C8\uB2E4\uACE0 \uBCF8\uB2E4. \uC624\uB298 \uC800\uB141 \uBAA8\uB460 \uBC1C\uD45C \uB9AC\uD50C\uB9BF\uB3C4 \uADF8 \uC81C\uBAA9\uC73C\uB85C \uAC00\uC790."},{who:we,text:"\uC2EB\uC5B4? \uADF8\uB7FC \uB0B4\uAE30\uD574. \uC2E0\uB77C\uAC00 \uBA3C \uC11C\uCABD \uC138\uC0C1\uACFC \uC815\uB9D0 \uB2FF\uC544 \uC788\uC5C8\uB2E4\uB294 \uC99D\uAC70 \uC14B, \uD574 \uC9C0\uAE30 \uC804\uAE4C\uC9C0 \uCC3E\uC544 \uC624\uBA74 \uC81C\uBAA9\uC740 \uB124 \uB73B\uB300\uB85C \uD558\uACE0 \uC2ED\uC6D0\uBE75\uB3C4 \uB0B4\uAC00 \uC0B0\uB2E4."},{who:we,text:"\uC544, \uC774\uAC74 \uBC15\uBB3C\uAD00 \uAE30\uB150\uD488 \uAC00\uAC8C\uC5D0\uC11C \uC0B0 \uAC74\uB370 \uB108 \uAC00\uC838. \uBBF8\uCD94\uC655\uB989\uC5D0\uC11C \uB098\uC628 \uC720\uB9AC\uAD6C\uC2AC\uC744 \uBCF8\uB72C \uAC70\uB798. \uAD6C\uC2AC \uC18D \uC5BC\uAD74\uB3C4 \uC11C\uC5ED \uC0AC\uB78C\uC774\uB77C\uB358\uB370\u2026, \uADF8\uAC83\uB3C4 \uB204\uAC00 \uC9C0\uC5B4\uB0B8 \uADF8\uB9BC\uC774\uACA0\uC9C0, \uBB50."},{who:we,text:"\uC790, \uC2DC\uB0B4 \uB300\uB989\uC6D0\uBD80\uD130 \uB4A4\uC838 \uBCF4\uC790. \uBC84\uC2A4 \uC628\uB2E4!"}],sites:[{id:"dr",name:"\uB300\uB989\uC6D0 \uD669\uB0A8 \uB300\uCD1D",go:"\uB300\uB989\uC6D0\uC758 \uAC00\uC7A5 \uD070 \uBB34\uB364, \uD669\uB0A8 \uB300\uCD1D \uC55E \uBE5B\uAE30\uB465\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"\uC2E0\uB77C",eraSub:"5\uC138\uAE30, \uD669\uB0A8 \uB300\uCD1D\uC744 \uC313\uB358 \uB54C",lead:"guard",after:[],cast:{guard:"\uACF3\uAC04\uC9C0\uAE30 \uAD00\uB9AC",worker:"\uB3CC \uB098\uB974\uB294 \uC77C\uAFBC",potter:"\uD1A0\uAE30\uC7A5\uC774",merchant:"\uB5A0\uB3CC\uC774 \uC7A5\uC218"},beats:[{t:"say",who:"guard",lines:["\uD070\uC77C \uB0AC\uB2E4, \uD070\uC77C \uB0AC\uC5B4! \uC784\uAE08\uC774\uC2E0 \uB9C8\uB9BD\uAC04\uC758 \uBB34\uB364\uC5D0 \uB123\uC744 \uC720\uB9AC\uC794\uC774 \uC0AC\uB77C\uC84C\uB2E4!","\uC2E0\uB77C\uC5D0\uC11C \uB9CC\uB4E0 \uAC83\uC774 \uC544\uB2C8\uC57C. \uBA3C \uC11C\uC5ED\uC5D0\uC11C \uC218\uB9CE\uC740 \uC0AC\uB78C\uC758 \uC190\uC744 \uAC70\uCCD0 \uC11C\uB77C\uBC8C\uAE4C\uC9C0 \uC628, \uC18D\uC774 \uD6E4\uD788 \uBE44\uCE58\uB294 \uD478\uB978 \uC720\uB9AC\uB780 \uB9D0\uC774\uB2E4.","\uD574\uAC00 \uC9C0\uBA74 \uB098\uBB34 \uB367\uB110\uC744 \uB2EB\uACE0 \uADF8 \uC704\uC5D0 \uB3CC\uC744 \uC0B0\uCC98\uB7FC \uC313\uB294\uB2E4. \uD55C\uBC88 \uC313\uC73C\uBA74 \uB2E4\uC2DC\uB294 \uC5F4 \uC218 \uC5C6\uB294 \uBB34\uB364\uC774\uC57C. \uADF8 \uC804\uC5D0 \uCC3E\uC544\uC57C \uD574!","\uC5B4\uB77C, \uB108! \uCC98\uC74C \uBCF4\uB294 \uC637\uCC28\uB9BC\uC5D0\u2026, \uBAA9\uC5D0 \uAC74 \uADF8 \uAD6C\uC2AC\uB3C4 \uC11C\uC5ED \uBB3C\uAC74\uC774\uB85C\uAD6C\uB098. \uC720\uB9AC\uC5D0 \uB208\uB3C5 \uB4E4\uC778 \uB188\uC774 \uBC14\uB85C \uB108\uC9C0?","\uC544\uB2C8\uB77C\uACE0? \uADF8\uB7FC \uC9C4\uC9DC \uB3C4\uB451\uC744 \uC7A1\uC544 \uC640. \uC544\uAE4C \uACF3\uAC04 \uC55E\uC744 \uC5BC\uCA61\uAC70\uB9B0 \uAC74 \uC800\uAE30 \uC14B\uC774\uC57C. \uD55C \uC0AC\uB78C\uC529 \uCE90\uBB3C\uC5B4 \uBD10."]},{t:"hear",hint:"\uC138 \uC0AC\uB78C\uC5D0\uAC8C \uCC28\uB840\uB85C \uB2E4\uAC00\uAC00 \uB9D0\uC744 \uB4E4\uC5B4 \uBCF4\uC138\uC694",spots:[{id:"worker",who:"worker",lines:["\uC800\uC694? \uC800\uB294 \uC544\uCE68\uBD80\uD130 \uB367\uB110 \uC704\uC5D0 \uC313\uC744 \uB0C7\uB3CC\uB9CC \uB0A0\uB790\uC2B5\uB2C8\uB2E4\uC694. \uC720\uB9AC\uAC00 \uBB54\uC9C0\uB3C4 \uBAB0\uB77C\uC694. \uC544\uC774\uACE0, \uD5C8\uB9AC\uC57C."]},{id:"potter",who:"potter",lines:["\uB098\uB294 \uAC00\uB9C8\uC5D0\uC11C \uAD6C\uC6B4 \uD1A0\uAE30\uB97C \uBC14\uCE58\uB7EC \uC654\uC18C. \uD759\uC73C\uB85C \uBE5A\uC740 \uB0B4 \uADF8\uB987\uC740 \uC18D\uC774 \uC548 \uBE44\uCE58\uC9C0. \uBE44\uCE58\uB294 \uADF8\uB987\uC774\uB77C\uB2C8, \uAD6C\uACBD\uC774\uB098 \uD55C\uBC88 \uD574 \uBD24\uC73C\uBA74 \uC88B\uACA0\uAD6C\uB824."]},{id:"merchant",who:"merchant",lines:["\uC720\uB9AC\uC794? \uB0B4\uAC00 \uADF8\uB987 \uC7A5\uC0AC\uB9CC \uC2A4\uBB34 \uD574\uC694. \uADF8\uAE5F \uAC83, \uC11C\uB77C\uBC8C \uB4B7\uACE8\uBAA9 \uAC00\uB9C8\uC5D0\uC11C \uC5BC\uB9C8\uB4E0\uC9C0 \uAD6C\uC6CC \uB0B4\uB294 \uD754\uD55C \uADF8\uB987\uC774\uC624. \uADF8\uB7F0 \uAC78 \uB204\uAC00 \uD6D4\uCE58\uACA0\uC18C? \uD5C8\uD5C8."]}]},{t:"fetch",hint:"\uAD00\uB9AC\uC758 \uB9D0\uACFC \uC5B4\uAE0B\uB098\uB294 \uB9D0\uC744 \uD55C \uC0AC\uB78C\uC740? \uADF8 \uC0AC\uB78C \uC55E\uC73C\uB85C \uAC00\uC138\uC694",opts:[{id:"worker",label:"\uB3CC \uB098\uB974\uB294 \uC77C\uAFBC",no:[{who:"worker",text:"\uC544\uC774\uACE0, \uC5B5\uC6B8\uD569\uB2C8\uB2E4\uC694! \uC81C \uC190\uC740 \uB3CC\uAC00\uB8E8\uD22C\uC131\uC774\uC608\uC694."},{who:"guard",text:"\uC77C\uAFBC\uC758 \uB9D0\uC5D0\uB294 \uD2C0\uB9B0 \uB370\uAC00 \uC5C6\uB2E4. \uC720\uB9AC\uAC00 \uC5B4\uB514\uC11C \uC628 \uBB3C\uAC74\uC774\uB77C\uACE0 \uD588\uB294\uC9C0 \uB2E4\uC2DC \uB5A0\uC62C\uB824 \uBD10\uB77C."}]},{id:"potter",label:"\uD1A0\uAE30\uC7A5\uC774",no:[{who:"potter",text:"\uB0B4 \uBCF4\uB530\uB9AC\uC5D0\uB294 \uD1A0\uAE30\uBFD0\uC774\uC624. \uC5F4\uC5B4 \uBCF4\uC2DC\uC624!"},{who:"guard",text:"\uD1A0\uAE30\uC7A5\uC774\uC758 \uB9D0\uC5D0\uB294 \uD2C0\uB9B0 \uB370\uAC00 \uC5C6\uB2E4. \uC720\uB9AC\uAC00 \uC5B4\uB514\uC11C \uC628 \uBB3C\uAC74\uC774\uB77C\uACE0 \uD588\uB354\uB77C?"}]},{id:"merchant",label:"\uB5A0\uB3CC\uC774 \uC7A5\uC218",ok:!0}]},{t:"say",who:"guard",lines:["\uBA48\uCDB0\uB77C! \uC2A4\uBB34 \uD574 \uADF8\uB987\uC744 \uD310 \uC790\uAC00, \uBA3C \uC11C\uC5ED\uC5D0\uC11C \uC628 \uADC0\uD55C \uC720\uB9AC\uB97C \uD754\uD55C \uADF8\uB987\uC774\uB77C \uB458\uB7EC\uB300\uB2E4\uB2C8. \uADF8 \uBCF4\uB530\uB9AC \uB2F9\uC7A5 \uD480\uC5B4 \uBD10\uB77C!"]},{t:"say",who:"merchant",lines:["\uD06C\uC73D\u2026. \uAC12\uC744 \uC544\uB2C8\uAE4C \uADF8\uB7AC\uC18C. \uC11C\uC5ED\uC5D0\uC11C \uC628 \uC720\uB9AC\uC794 \uD558\uB098\uAC00 \uAE08\uB369\uC774\uBCF4\uB2E4 \uADC0\uD558\uB2E8 \uB9D0\uC774\uC624! \uC5EC\uAE30 \uC788\uC18C, \uAD00\uC544\uC5D0\uB9CC \uB118\uAE30\uC9C0 \uB9C8\uC2DC\uC624."]},{t:"solved"},{t:"say",who:"guard",lines:["\uCC3E\uC558\uB2E4! \uC774 \uC720\uB9AC\uBCD1\uACFC \uC720\uB9AC\uC794\uC740 \uB9C8\uB9BD\uAC04\uACFC \uD568\uAED8 \uC774 \uD070 \uBB34\uB364\uC5D0 \uBB3B\uD790 \uAC83\uC774\uB2E4.","\uC758\uC2EC\uD574\uC11C \uBBF8\uC548\uD558\uAD6C\uB098. \uB124 \uAD6C\uC2AC\uC774\uB098 \uC774 \uC720\uB9AC\uB098, \uBA3C \uC11C\uCABD\uC5D0\uC11C \uC628 \uAC83\uC740 \uC11C\uB77C\uBC8C\uC5D0\uC11C \uAC00\uC7A5 \uADC0\uD55C \uB300\uC811\uC744 \uBC1B\uB294\uB2E8\uB2E4."]}],card:{icon:"glass",t:"\uD669\uB0A8 \uB300\uCD1D \uC720\uB9AC\uBCD1\uACFC \uC794",s:"\uD669\uB0A8 \uB300\uCD1D\uC5D0\uC11C \uBC1C\uACAC\uB418\uC5C8\uB2E4. \uC11C\uC5ED\uC5D0\uC11C \uC218\uC785\uB41C \uAC83\uC73C\uB85C \uCD94\uC815\uB41C\uB2E4. (\uAD6D\uB9BD \uC911\uC559 \uBC15\uBB3C\uAD00)",kw:"\uC11C\uC5ED\uC5D0\uC11C \uC628 \uC720\uB9AC"},line:"seoyeok",back:[{who:we,text:"\uC57C, \uAC11\uC790\uAE30 \uBA4D\uD558\uB2C8 \uC11C\uC11C \uBB50 \uD574? \uAD6C\uC2AC\uC740 \uC65C \uADF8\uB807\uAC8C \uAF2D \uC950\uACE0 \uC788\uC5B4. \u2026\uC11C\uC5ED\uC5D0\uC11C \uC628 \uC720\uB9AC? \uC5D0\uC774, \uBB3C\uAC74 \uD558\uB098\uCBE4\uC740 \uC5B4\uCA4C\uB2E4 \uD758\uB7EC\uB4E4 \uC218\uB3C4 \uC788\uC9C0. \uD558\uB098\uB85C\uB294 \uC548 \uCCD0\uC918."}]},{id:"gr",name:"\uACC4\uB9BC\uB85C 14\uD638\uBD84 \uC790\uB9AC",go:"\uB300\uB989\uC6D0 \uB3D9\uCABD \uAE38, \uACC4\uB9BC\uB85C\uC758 \uBE5B\uAE30\uB465\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"\uC2E0\uB77C",eraSub:"6\uC138\uAE30, \uACC4\uB9BC\uB85C\uC5D0 \uBB34\uB364\uC744 \uB9CC\uB4E4\uB358 \uB54C",lead:"warrior",after:["dr"],cast:{warrior:"\uC2E0\uB77C \uBB34\uC0AC",smith:"\uB300\uC7A5\uC7A5\uC774"},beats:[{t:"say",who:"smith",lines:["\uADF8 \uCE7C\uC740 \uB0B4\uAC00 \uC11C\uB77C\uBC8C \uB300\uC7A5\uAC04\uC5D0\uC11C \uB450\uB4DC\uB824 \uB9CC\uB4E0 \uAC83\uC774\uC624! \uCE7C\uAC12\uC744 \uBC1B\uAE30 \uC804\uC5D0\uB294 \uBABB \uBB3B\uC18C!"]},{t:"say",who:"warrior",lines:["\uD5DB\uC18C\uB9AC \uB9C8\uC2DC\uC624. \uC624\uB298\uC740 \uC2F8\uC6C0\uD130\uB97C \uD568\uAED8 \uB204\uBE48 \uB0B4 \uBC97\uC744 \uB5A0\uB098\uBCF4\uB0B4\uB294 \uB0A0\uC774\uC624. \uC774 \uCE7C\uC740 \uBC97\uC774 \uBAA9\uC228\uCC98\uB7FC \uC544\uB07C\uB358 \uAC83\uC774\uC624.","\uBC97\uC740 \uC774 \uCE7C\uC774 \uBA3C \uC11C\uCABD\uC5D0\uC11C \uC654\uB2E4\uACE0 \uD588\uC9C0\uB9CC, \uB098\uB294 \uADF8 \uB9D0\uC744 \uBC1D\uD790 \uAE38\uC774 \uC5C6\uC18C.","\uB9C8\uCE68 \uC798 \uC654\uB124, \uC80A\uC740\uC774. \uC11C\uC5ED \uAD6C\uC2AC\uC744 \uAC74 \uAC78 \uBCF4\uB2C8 \uBA3C \uB098\uB77C \uBB3C\uAC74\uC744 \uC880 \uC544\uB294 \uBAA8\uC591\uC774\uAD70. \uC800 \uCE7C\uC744 \uAC00\uAE4C\uC774 \uAC00\uC11C \uBCF4\uACE0 \uB204\uAD6C \uB9D0\uC774 \uB9DE\uB294\uC9C0 \uAC00\uB824 \uC8FC\uAC8C."]},{t:"look",at:"sword",hint:"\uC0C1 \uC704\uC5D0 \uB193\uC778 \uCE7C \uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00 \uC0B4\uD3B4\uBCF4\uC138\uC694",who:"warrior",lines:["\uBCF4\uAC8C. \uAE08\uC73C\uB85C \uB9CC\uB4E4\uACE0 \uBD89\uC740 \uB9C8\uB178\uB97C \uBC15\uC544 \uAFB8\uBA84\uB124. \uC2E0\uB77C \uCE7C\uACFC\uB294 \uC0DD\uAE40\uC0C8\uAC00 \uC601 \uB2E4\uB974\uC9C0."]},{t:"pick",ask:"\uB300\uC7A5\uC7A5\uC774\uC758 \uAC70\uC9D3\uB9D0\uC744 \uBC1D\uD788\uB824\uBA74 \uBB34\uC5C7\uC744 \uBB3C\uC5B4\uC57C \uD560\uAE4C?",opts:[{id:"weight",label:"\u201C\uC774 \uCE7C, \uBB34\uAC8C\uAC00 \uC5BC\uB9C8\uB098 \uB098\uAC00\uC624?\u201D",no:[{who:"smith",text:"\uC5D0\uD5F4, \uBB35\uC9C1\uD558\uC9C0! \uB0B4\uAC00 \uB9CC\uB4E4\uC5C8\uC73C\uB2C8 \uC798 \uC54C\uC9C0!"},{who:"warrior",text:"\uADF8\uB7F0 \uAC74 \uC544\uBB34\uB098 \uB458\uB7EC\uB308 \uC218 \uC788\uB124. \uC774 \uCE7C\uC5D0\uB9CC \uC788\uB294 \uAC83\uC744 \uBB3C\uC5B4\uC57C\uC9C0."}]},{id:"deco",label:"\u201C\uAE08\uACFC \uBD89\uC740 \uB9C8\uB178 \uC7A5\uC2DD, \uC2E0\uB77C \uCE7C\uB3C4 \uC774\uB807\uAC8C \uAFB8\uBBF8\uC624?\u201D",ok:!0},{id:"price",label:"\u201C\uCE7C\uAC12\uC740 \uC5BC\uB9C8\uC694?\u201D",no:[{who:"smith",text:"\uAE08 \uC11C\uB978 \uB0E5! \uD55C \uD47C\uB3C4 \uBABB \uAE4E\uC18C!"},{who:"warrior",text:"\uAC12\uC744 \uBB3C\uC73C\uBA74 \uC2E0\uC774 \uB098\uC11C \uBD80\uB97C \uBFD0\uC774\uC57C. \uC774 \uCE7C\uC758 \uC0DD\uAE40\uC0C8\uB97C \uB530\uC838 \uBB3C\uC5B4\uC57C \uD558\uB124."}]}]},{t:"say",who:"smith",lines:["\uADF8, \uADF8\uC57C\u2026 \uC2E0\uB77C \uCE7C\uC740 \uC774\uB807\uAC8C \uC548 \uAFB8\uBBF8\uC9C0\u2026. \uC5D0\uC787, \uB4E4\uCF30\uB2E4! \uC0DD\uC804 \uCC98\uC74C \uBCF4\uB294 \uC19C\uC528\uB77C \uC695\uC2EC\uC774 \uB0AC\uC18C!"]},{t:"say",who:"warrior",lines:["\uC774 \uC19C\uC528\uB294 \uC2E0\uB77C\uBCF4\uB2E4 \uD6E8\uC52C \uC11C\uCABD, \uC0AC\uB9C9\uACFC \uC624\uC544\uC2DC\uC2A4\uAC00 \uC774\uC5B4\uC9C4 \uB300\uB959 \uD55C\uAC00\uC6B4\uB370 \uCABD \uAC83\uC73C\uB85C \uBCF4\uC774\uB124. \uC790\uB124\uB294 \uADF8\uACF3\uC744 \uBB50\uB77C \uBD80\uB974\uB294\uC9C0 \uC544\uB294\uAC00?"]},{t:"map",ask:"\uC0AC\uB9C9\uACFC \uC624\uC544\uC2DC\uC2A4\uAC00 \uC774\uC5B4\uC9C4 \uB300\uB959 \uD55C\uAC00\uC6B4\uB370. \uBCF4\uAC80\uC740 \uC5B4\uB290 \uCABD \uC19C\uC528\uC77C\uAE4C?",opts:[{id:"wa",no:[{who:"warrior",text:"\uC65C\uB294 \uB3D9\uCABD \uBC14\uB2E4 \uAC74\uB108\uC758 \uC12C\uB098\uB77C\uC77C\uC138. \uB098\uB294 \uC11C\uCABD, \uB300\uB959 \uD55C\uAC00\uC6B4\uB370\uB77C\uACE0 \uD588\uB124."}]},{id:"ca",ok:!0},{id:"goguryeo",no:[{who:"warrior",text:"\uACE0\uAD6C\uB824\uB294 \uBC14\uB85C \uBD81\uCABD \uC774\uC6C3\uC774\uC9C0. \uC0AC\uB9C9\uACFC \uC624\uC544\uC2DC\uC2A4\uAC00 \uC774\uC5B4\uC9C4 \uACF3\uC740 \uD6E8\uC52C \uC11C\uCABD\uC774\uB77C\uB124."}]}]},{t:"solved"},{t:"say",who:"warrior",lines:["\uADF8\uB807\uC9C0, \uC911\uC559\uC544\uC2DC\uC544 \uCABD \uC19C\uC528\uC77C\uC138. \uBC97\uC758 \uB9D0\uC774 \uB9DE\uC558\uC5B4. \uAE08\uACFC \uB9C8\uB178\uB85C \uAFB8\uBBFC \uC774 \uBCF4\uAC80\uC774 \uBC97\uC758 \uBB34\uB364\uC5D0 \uD568\uAED8 \uBB3B\uD788\uB124.","\uC790\uB124 \uAD6C\uC2AC\uACFC \uAF2D \uB2EE\uC740 \uAC83\uB3C4 \uAC00\uAE4C\uC6B4 \uBBF8\uCD94\uC655\uB989\uC5D0 \uBB3B\uD614\uB2E4\uB124. \uC11C\uC5ED \uC0AC\uB78C \uAC19\uC740 \uC5BC\uAD74\uACFC \uC0C8\uAC00 \uADF8\uB824\uC9C4 \uC720\uB9AC\uAD6C\uC2AC\uC774\uC9C0."]}],card:{icon:"sword",t:"\uACBD\uC8FC \uACC4\uB9BC\uB85C \uBCF4\uAC80",s:"\uBBF8\uCD94\uC655\uB989 \uC9C0\uAD6C \uACC4\uB9BC\uB85C 14\uD638\uBD84\uC5D0\uC11C \uCD9C\uD1A0\uB418\uC5C8\uB2E4. \uAE08\uACFC \uB9C8\uB178\uB85C \uC7A5\uC2DD\uB41C \uC774 \uBCF4\uAC80\uC740 \uC911\uC559\uC544\uC2DC\uC544 \uACC4\uD1B5\uC758 \uC720\uBB3C\uB85C \uC5EC\uACA8\uC9C4\uB2E4.",kw:"\uC911\uC559\uC544\uC2DC\uC544 \uACC4\uD1B5\uC758 \uBCF4\uAC80"},line:"ca",back:[{who:we,text:"\uC720\uB9AC\uC5D0 \uC774\uC5B4 \uCE7C\uAE4C\uC9C0? \u2026\uC6B0\uC5F0\uC774 \uB450 \uBC88 \uACB9\uCE60 \uC218\uB3C4 \uC788\uC796\uC544. \uD558\uB098\uB9CC \uB354 \uB098\uC624\uBA74 \uADF8\uB54C \uC778\uC815\uD55C\uB2E4."}]},{id:"wj",name:"\uB3D9\uAD81\uACFC \uC6D4\uC9C0",go:"\uCCA8\uC131\uB300\uB97C \uC9C0\uB098 \uB3D9\uCABD \uC5F0\uBABB, \uB3D9\uAD81\uACFC \uC6D4\uC9C0\uC758 \uBE5B\uAE30\uB465\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"\uC2E0\uB77C",eraSub:"\uC0BC\uAD6D \uD1B5\uC77C \uB4A4, \uB3D9\uAD81\uACFC \uC6D4\uC9C0\uB97C \uAFB8\uBBF8\uB358 \uB54C",lead:"mason",after:["gr"],cast:{mason:"\uC2E0\uB77C \uC11D\uACF5",boss:"\uAD81\uAD90 \uAC10\uB3C5\uAD00"},beats:[{t:"say",who:"boss",lines:["\uC774\uAC8C \uBB34\uC2A8 \uBB34\uB2AC\uB0D0! \uB2F9\uB098\uB77C \uBE44\uB2E8\uC5D0\uC11C\uB098 \uBCF4\uB358 \uC0C8\uB97C \uAD81\uAD90\uC5D0 \uB193\uC744 \uB3CC\uC5D0 \uC0C8\uACA8 \uB193\uB2E4\uB2C8.","\uB2F9\uC758 \uAD70\uC0AC\uB97C \uBAB0\uC544\uB0B8 \uAC83\uC774 \uC5CA\uADF8\uC81C\uB2E4. \uC0C8\uB85C \uAFB8\uBBF8\uB294 \uAD81\uAD90\uC5D0 \uB2F9\uB098\uB77C \uBB34\uB2AC\uAC00 \uC6EC \uB9D0\uC774\uB0D0. \uB2F9\uC7A5 \uAC08\uC544 \uC5C6\uC560\uB77C!"]},{t:"say",who:"mason",lines:["\uB098\uB9AC, \uB2F9\uB098\uB77C \uBB34\uB2AC\uAC00 \uC544\uB2D9\uB2C8\uB2E4! \uB2F9\uC758 \uBE44\uB2E8\uC5D0 \uC2E4\uB824 \uC624\uAE34 \uD588\uC9C0\uB9CC \uBCF8\uACE0\uC7A5\uC740 \uD6E8\uC52C \uB354 \uBA3C \uB098\uB77C\uC785\uB2C8\uB2E4.","\uC80A\uC740\uC774, \uC790\uB124\uAC00 \uC880 \uBD10 \uC8FC\uAC8C. \uC800 \uB3CC \uC55E\uC73C\uB85C \uAC00 \uBCF4\uAC8C\uB098."]},{t:"look",at:"stone",hint:"\uBB34\uB2AC\uB97C \uC0C8\uAE34 \uB3CC \uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00 \uC0B4\uD3B4\uBCF4\uC138\uC694",who:"mason",lines:["\uB465\uADFC \uD14C\uB450\uB9AC \uC548\uC5D0, \uB098\uBB34 \uD55C \uADF8\uB8E8\uB97C \uC0AC\uC774\uC5D0 \uB450\uACE0 \uACF5\uC791 \uAC19\uC740 \uC0C8 \uB450 \uB9C8\uB9AC\uAC00 \uB9C8\uC8FC \uBCF4\uACE0 \uC788\uC9C0.","\uC774 \uBB34\uB2AC\uB294 \uBE44\uB2E8\uAE38\uC758 \uC11C\uCABD \uB05D, \uC11C\uC544\uC2DC\uC544\uC758 \uD070 \uB098\uB77C\uC5D0\uC11C \uC720\uD589\uD558\uB358 \uAC83\uC774\uB77C\uB124. \uB2F9\uC740 \uADF8\uAC83\uC744 \uBC1B\uC544 \uC804\uD588\uC744 \uBFD0\uC774\uC57C. \uC5B4\uB290 \uB098\uB77C \uBB34\uB2AC\uC778\uC9C0 \uC790\uB124\uAC00 \uB098\uB9AC\uAED8 \uB9D0\uC500\uB4DC\uB824 \uC8FC\uAC8C!"]},{t:"map",ask:"\uB2F9\uC758 \uBE44\uB2E8\uC5D0 \uC2E4\uB824 \uC654\uC9C0\uB9CC \uBCF8\uACE0\uC7A5\uC740 \uBE44\uB2E8\uAE38\uC758 \uC11C\uCABD \uB05D, \uC11C\uC544\uC2DC\uC544\uC758 \uD070 \uB098\uB77C. \uC774 \uBB34\uB2AC\uB294 \uC5B4\uB514\uC5D0\uC11C \uC720\uD589\uD588\uC744\uAE4C?",opts:[{id:"persia",ok:!0},{id:"tang",no:[{who:"mason",text:"\uB098\uB9AC\uC640 \uB611\uAC19\uC740 \uB9D0\uC744 \uD558\uBA74 \uC5B4\uCA4C\uB098! \uB2F9\uC740 \uC774 \uBB34\uB2AC\uB97C \uC804\uD574 \uC900 \uAE38\uBAA9\uC77C \uBFD0\uC774\uC57C. \uBCF8\uACE0\uC7A5\uC740 \uBE44\uB2E8\uAE38\uC744 \uB530\uB77C \uD6E8\uC52C \uB354 \uC11C\uCABD, \uC11C\uC544\uC2DC\uC544\uC5D0 \uC788\uB124."}]},{id:"wa",no:[{who:"mason",text:"\uC65C\uB294 \uB3D9\uCABD \uBC14\uB2E4 \uAC74\uB108\uC57C. \uB098\uB294 \uBE44\uB2E8\uAE38\uC758 \uC11C\uCABD \uB05D\uC774\uB77C\uACE0 \uD588\uB124."}]}]},{t:"say",who:"boss",lines:["\uBB50\uB77C, \uC0AC\uC0B0 \uC655\uC870 \uD398\uB974\uC2DC\uC544? \uB2F9\uC774 \uC544\uB2C8\uB77C \uADF8 \uB108\uBA38, \uBE44\uB2E8\uAE38 \uB05D\uC758 \uB098\uB77C\uB780 \uB9D0\uC774\uB0D0.","\u2026\uD760. \uADF8\uB807\uAC8C \uBA3C \uB098\uB77C\uC758 \uBB34\uB2AC\uAE4C\uC9C0 \uD488\uC5C8\uB2E4\uBA74 \uC0C8 \uAD81\uAD90\uC758 \uC790\uB791\uAC70\uB9AC\uAC00 \uB418\uACA0\uAD6C\uB098. \uC88B\uB2E4, \uADF8\uB300\uB85C \uB450\uC5B4\uB77C!"]},{t:"solved"},{t:"say",who:"mason",lines:["\uC0B4\uC558\uB2E4! \uACE0\uB9D9\uB124, \uC80A\uC740\uC774. \uC0AC\uC790\uC640 \uACF5\uC791\uC744 \uC0C8\uAE34 \uC774 \uB3CC\uC740 \uC774\uACF3 \uB3D9\uAD81\uACFC \uC6D4\uC9C0\uC5D0 \uB193\uC77C \uAC78\uC138."]}],card:{icon:"stone",t:"\uC0AC\uC790\xB7\uACF5\uC791\uBB34\uB2AC \uB3CC",s:"\uACBD\uC8FC \uB3D9\uAD81\uACFC \uC6D4\uC9C0\uC5D0\uC11C \uCD9C\uD1A0\uB418\uC5C8\uB2E4. \uACF5\uC791\uC73C\uB85C \uBCF4\uC774\uB294 \uB450 \uB9C8\uB9AC \uC0C8\uAC00 \uB098\uBB34\uB97C \uC0AC\uC774\uC5D0 \uB450\uACE0 \uB9C8\uC8FC \uBCF4\uB294 \uBB34\uB2AC\uB294 \uC0AC\uC0B0 \uC655\uC870 \uD398\uB974\uC2DC\uC544\uC5D0\uC11C \uC720\uD589\uD558\uC600\uB2E4. (\uAD6D\uB9BD \uACBD\uC8FC \uBC15\uBB3C\uAD00)",kw:"\uD398\uB974\uC2DC\uC544\uC5D0\uC11C \uC720\uD589\uD55C \uBB34\uB2AC"},line:"persia",back:[{who:we,text:"\uC720\uB9AC, \uBCF4\uAC80, \uBB34\uB2AC\u2026. \uC218\uC0AC\uD310 \uC880 \uBD10, \uC120\uC774 \uC804\uBD80 \uC11C\uCABD\uC73C\uB85C \uBED7\uC5C8\uC5B4."},{who:we,text:"\uADFC\uB370 \uBB3C\uAC74\uC774\uB791 \uC0AC\uB78C \uC5BC\uAD74\uC740 \uB2E4\uB978 \uBB38\uC81C \uC544\uB2C8\uB0D0? \uC6D0\uC131\uC655\uB989\uC73C\uB85C \uB2E4\uC2DC \uAC00\uC11C \uB530\uC838 \uBCF4\uC790. \uBC84\uC2A4 \uC815\uB958\uC7A5\uC740 \uC800\uCABD!"}]},{id:"kr",name:"\uC6D0\uC131\uC655\uB989(\uAD18\uB989)",go:"\uBC84\uC2A4 \uC815\uB958\uC7A5\uC758 \uBE5B\uAE30\uB465\uC73C\uB85C \uAC00\uC11C \uC6D0\uC131\uC655\uB989\uD589 \uBC84\uC2A4\uB97C \uD0C0\uC138\uC694",bus:!0,era:"\uC2E0\uB77C",eraSub:"8\uC138\uAE30 \uB9D0, \uC6D0\uC131\uC655\uC758 \uB2A5\uC744 \uAFB8\uBBF8\uB358 \uB54C",lead:"carver",after:["wj"],cast:{carver:"\uC2E0\uB77C \uC7A5\uC778"},beats:[{t:"say",who:"carver",lines:["\uC601\uCC28, \uC601\uCC28! \uB3CC\uC544\uAC00\uC2E0 \uC6D0\uC131\uC655\uC758 \uB2A5\uC744 \uC9C0\uD0AC \uB3CC\uC0AC\uB78C\uACFC \uB3CC\uC9D0\uC2B9\uC744 \uC138\uC6B0\uB294 \uC911\uC77C\uC138.","\uC784\uAE08\uC758 \uB2A5\uC740 \uAC00\uC7A5 \uAD73\uC13C \uC774\uB4E4\uC774 \uC9C0\uCF1C\uC57C \uD558\uC9C0. \uADF8\uB798\uC11C \uC0AC\uC790\uC640, \uBA3C \uC11C\uC5ED \uBB34\uC0AC\uC758 \uBAA8\uC2B5\uC744 \uB3CC\uC5D0 \uC0C8\uACBC\uB2E4\uB124.","\uADF8\uB7F0\uB370 \uC138\uC6B8 \uCC28\uB840\uAC00 \uB41C \uADF8 \uC11D\uC0C1\uC744 \uBABB \uCC3E\uACA0\uC5B4. \uACF1\uC2AC\uACF1\uC2AC\uD55C \uC218\uC5FC\uC5D0 \uBD80\uB9AC\uBD80\uB9AC\uD55C \uB208, \uC11C\uC5ED \uC0AC\uB78C\uC758 \uBAA8\uC2B5\uC744 \uD55C \uBB34\uC778\uC0C1 \uB9D0\uC774\uC57C. \uC800\uAE30 \uB215\uD600 \uB454 \uC11D\uC0C1 \uC14B \uAC00\uC6B4\uB370 \uCC3E\uC544 \uC8FC\uAC8C."]},{t:"fetch",hint:"\u201C\uC11C\uC5ED \uC0AC\uB78C\uC758 \uBAA8\uC2B5\uC744 \uD55C \uBB34\uC778\uC0C1\u201D \uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",opts:[{id:"lion",label:"\uB124 \uBC1C \uC9D0\uC2B9 \uC11D\uC0C1",no:[{who:"carver",text:"\uADF8\uAC74 \uC0AC\uC790\uC0C1\uC77C\uC138. \uADF8\uAC83\uB3C4 \uB2A5\uC744 \uC9C0\uD0A4\uC9C0\uB9CC, \uB0B4\uAC00 \uCC3E\uB294 \uAC74 \uC0AC\uB78C\uC758 \uBAA8\uC2B5\uC774\uC57C."}]},{id:"civil",label:"\uAE34 \uAD00\uC744 \uC4F4 \uC11D\uC0C1",no:[{who:"carver",text:"\uADF8\uAC74 \uBB38\uC778\uC0C1\uC774\uC57C. \uC218\uC5FC\uC774 \uACF1\uC2AC\uACF1\uC2AC\uD55C \uC11C\uC5ED \uC0AC\uB78C\uC758 \uC5BC\uAD74\uC744 \uCC3E\uC544 \uC8FC\uAC8C."}]},{id:"warrior",label:"\uCE7C\uC744 \uC954 \uC11D\uC0C1",ok:!0}]},{t:"solved"},{t:"say",who:"carver",lines:["\uADF8\uB798, \uBC14\uB85C \uC774 \uBB34\uC778\uC0C1\uC774\uC57C! \u2026\uC5B4, \uC790\uB124 \uBAA9\uC758 \uADF8 \uAD6C\uC2AC. \uAD6C\uC2AC \uC18D \uC5BC\uAD74\uC774 \uB0B4\uAC00 \uC0C8\uAE34 \uC5BC\uAD74\uACFC \uB2EE\uC558\uAD70.","\uC0C1\uC0C1\uC73C\uB85C \uC9C0\uC5B4\uB0B8 \uC5BC\uAD74\uC774 \uC544\uB2D0\uC138. \uC5B4\uB514\uC11C \uBC30\uC6E0\uB290\uB0D0\uACE0? \uC790\uB124\uAC00 \uC11C\uB77C\uBC8C\uC5D0\uC11C \uBCF8 \uAC83\uB4E4\uC744 \uB5A0\uC62C\uB824 \uBCF4\uAC8C.","\uC774 \uBB34\uC778\uC0C1\uC740 \uC0AC\uC790\uC0C1\uACFC \uD568\uAED8 \uC6D0\uC131\uC655\uC758 \uB2A5\uC744 \uC9C0\uD0AC \uAC78\uC138."]}],card:{icon:"statue",t:"\uC6D0\uC131\uC655\uB989(\uAD18\uB989) \uBB34\uC778\uC0C1",s:"\uC2E0\uB77C \uC6D0\uC131\uC655\uC758 \uBB34\uB364\uC774\uB2E4. \uC655\uB989\uC744 \uC218\uD638\uD558\uB294 \uC11D\uC0C1 \uC911\uC5D0 \uC0AC\uC790\uC0C1\uC744 \uBE44\uB86F\uD558\uC5EC \uC11C\uC5ED\uC778\uC758 \uBAA8\uC2B5\uC744 \uD55C \uBB34\uC778\uC0C1\uC774 \uC788\uB2E4.",kw:"\uC11C\uC5ED\uC778 \uBAA8\uC2B5\uC758 \uBB34\uC778\uC0C1"},back:[]}],final:{go:"\uD558\uB78C\uC5D0\uAC8C \uC218\uC0AC \uACB0\uACFC\uB97C \uB9D0\uD574 \uC8FC\uC138\uC694",pre:[{who:we,text:"\uB610 \uBA4D\uD558\uB2C8 \uC11C \uC788\uB124. \uD574 \uB2E4 \uC84C\uB2E4! \uC790, \uC99D\uAC70\uB294 \uB2E4 \uBAA8\uC558\uC9C0? \uADF8\uB798\uC11C \uC774 \uC5BC\uAD74, \uB124 \uACB0\uB860\uC740 \uBB50\uC57C?"}],pick:{ask:"\uD558\uB78C\uC5D0\uAC8C \uBB50\uB77C\uACE0 \uB9D0\uD560\uAE4C?",opts:[{id:"dream",label:"\uC870\uAC01\uD55C \uC0AC\uB78C\uC774 \uAFC8\uC5D0\uC11C \uBCF8 \uC5BC\uAD74\uC774\uC57C.",no:[{who:we,text:"\uC57C, \uADF8\uAC74 \uB0B4 \uC8FC\uC7A5\uC774\uC796\uC544! \uB124\uAC00 \uBAA8\uC740 \uC99D\uAC70\uB294 \uB2E4 \uC5B4\uB514 \uAC14\uC5B4?"}]},{id:"west",label:"\uC2E0\uB77C\uC5D0\uB294 \uC720\uB9AC, \uBCF4\uAC80, \uBB34\uB2AC\uCC98\uB7FC \uBA3C \uC11C\uCABD\uC758 \uAC83\uB4E4\uC774 \uB4E4\uC5B4\uC654\uC5B4. \uC11C\uC5ED \uC0AC\uB78C\uC758 \uBAA8\uC2B5\uB3C4 \uADF8\uB807\uAC8C \uC804\uD574\uC84C\uC744 \uAC70\uC57C.",ok:!0},{id:"same",label:"\uC2E0\uB77C \uC0AC\uB78C\uC740 \uC6D0\uB798 \uB2E4 \uC774\uB807\uAC8C \uC0DD\uACBC\uC5B4.",no:[{who:we,text:"\uC5D0\uC774, \uADF8\uB7FC \uB0B4\uAC00 \uCC98\uC74C\uBD80\uD130 \uC774\uC0C1\uD558\uB2E4\uACE0 \uD588\uACA0\uB0D0? \uC99D\uAC70\uB97C \uAC00\uC9C0\uACE0 \uB9D0\uD574 \uBD10."}]}]},say:[{who:we,text:"\u2026\uC84C\uB2E4. \uC720\uB9AC\uB3C4, \uBCF4\uAC80\uB3C4, \uBB34\uB2AC\uB3C4, \uC774 \uC5BC\uAD74\uB3C4 \uB2E4 \uBA3C \uC11C\uCABD\uACFC \uC774\uC5B4\uC838 \uC788\uC5C8\uB124. \uAD6C\uC2AC \uC18D \uC5BC\uAD74\uB3C4 \uC9C0\uC5B4\uB0B8 \uADF8\uB9BC\uC774 \uC544\uB2C8\uC5C8\uACE0."},{who:we,text:"\uACBD\uC8FC\uAC00 \uC774\uB807\uAC8C \uC5EC\uB7EC \uB098\uB77C\uC640 \uAD50\uB958\uD55C \uAD6D\uC81C\uB3C4\uC2DC\uC600\uB2E4\uB2C8. \uC57D\uC18D\uB300\uB85C \uB9AC\uD50C\uB9BF \uC81C\uBAA9\uC740 \uB124 \uB73B\uB300\uB85C, \uC2ED\uC6D0\uBE75\uC740 \uB0B4\uAC00 \uC0B0\uB2E4! \uB300\uC2E0 \uB9AC\uD50C\uB9BF \uCCAB \uBB38\uC7A5\uC740 \uB124\uAC00 \uC368 \uC918."}],title:"\uBAA8\uB460 \uB9AC\uD50C\uB9BF",lead:"\uC2E0\uB77C\uAC00 \uAD6D\uC81C\uC801\uC73C\uB85C \uAD50\uB958\uD55C \uD754\uC801\uC774 \uB2F4\uAE34 \uBB38\uD654\uC720\uC0B0",stem:"\uC2E0\uB77C\uB294",ask:"\uBAA8\uC740 \uC99D\uAC70 \uCE74\uB4DC\uB97C \uBCF4\uACE0, \uB9AC\uD50C\uB9BF\uC758 \uCCAB \uBB38\uC7A5\uC744 \uC644\uC131\uD574 \uBCF4\uC138\uC694.",placeholder:"\uC608) \uC11C\uC5ED, \uC911\uC559\uC544\uC2DC\uC544, \uD398\uB974\uC2DC\uC544\uC640 \u2026",kws:["\uAD50\uB958|\uAD50\uB958","\uC11C\uC5ED|\uC11C\uC5ED","\uC911\uC559\uC544\uC2DC\uC544|\uC911\uC559\uC544\uC2DC\uC544","\uD398\uB974\uC2DC\uC544|\uD398\uB974\uC2DC\uC544","\uAD6D\uC81C|\uAD6D\uC81C","\uC138\uACC4|\uC138\uACC4","\uC720\uB9AC|\uC720\uB9AC","\uBCF4\uAC80|\uBCF4\uAC80","\uACF5\uC791|\uACF5\uC791\uBB34\uB2AC","\uBB34\uC778\uC0C1|\uBB34\uC778\uC0C1","\uC218\uC785|\uC218\uC785"],need:2,note:"\uC0AC\uAC74(\uB3C4\uB451, \uAC00\uC9DC \uB300\uC7A5\uC7A5\uC774, \uB2E4\uD23C)\uACFC \uAD6C\uC2AC \uC774\uC57C\uAE30\uB294 \uAFB8\uBBFC \uAC83\uC774\uACE0, \uCE74\uB4DC\uC758 \uB0B4\uC6A9\uC740 \uAD50\uACFC\uC11C \uADF8\uB300\uB85C\uC785\uB2C8\uB2E4. \uB300\uB989\uC6D0\uC5D0\uC11C \uCD9C\uD1A0\uB41C \uC720\uBB3C\uC740 \uB300\uBD80\uBD84 \uAD6D\uB9BD \uACBD\uC8FC \uBC15\uBB3C\uAD00\uC5D0\uC11C \uBCFC \uC218 \uC788\uB2E4.",after:[{who:we,text:"\uC624, \uCCAB \uBB38\uC7A5 \uC88B\uC740\uB370? \uC790, \uBC1C\uD45C \uC804\uC5D0 \uC2ED\uC6D0\uBE75\uBD80\uD130 \uBA39\uC73C\uB7EC \uD669\uB9AC\uB2E8\uAE38\uB85C \uAC00\uC790!"}]},board:{home:{id:"silla",label:"\uC2E0\uB77C \xB7 \uACBD\uC8FC",x:86,y:52},nodes:[{id:"persia",label:"\uC0AC\uC0B0 \uC655\uC870 \uD398\uB974\uC2DC\uC544",x:12,y:50},{id:"ca",label:"\uC911\uC559\uC544\uC2DC\uC544",x:36,y:30},{id:"tang",label:"\uB2F9",x:66,y:56},{id:"goguryeo",label:"\uACE0\uAD6C\uB824",x:82,y:26},{id:"wa",label:"\uC65C",x:95,y:70},{id:"seoyeok",label:"\uC11C\uC5ED(\uBA3C \uC11C\uCABD)",x:24,y:72,soft:!0}],lineName:{seoyeok:"\uC720\uB9AC\uBCD1\uACFC \uC794",ca:"\uBCF4\uAC80",persia:"\uACF5\uC791\uBB34\uB2AC"}},geo:{dr:{kw:"\uB300\uB989\uC6D0 \uD669\uB0A8\uB300\uCD1D",lat:35.8379,lng:129.2106,label:"\uD669\uB0A8 \uB300\uCD1D",g:{lat:35.8372,lng:129.2129,head:290}},gr:{lat:35.8371,lng:129.2136,label:"\uACC4\uB9BC\uB85C 14\uD638\uBD84 \uC790\uB9AC(\uC774 \uADFC\uCC98)",g:{lat:35.8362,lng:129.2131,head:10}},wj:{kw:"\uACBD\uC8FC \uB3D9\uAD81\uACFC\uC6D4\uC9C0",lat:35.8347,lng:129.2266,label:"\uB3D9\uAD81\uACFC \uC6D4\uC9C0",g:{lat:35.8341,lng:129.2256,head:60}},kr:{kw:"\uACBD\uC8FC\uC6D0\uC131\uC655\uB989",lat:35.7604,lng:129.3206,label:"\uC6D0\uC131\uC655\uB989(\uAD18\uB989)",g:{lat:35.7596,lng:129.319,head:60}}}},ax=8824922,ox=12888184,cx=13814974,lx=8356231,mc=11117979,Pn=14858555,Hh={sky:12902384,sun:16774886,hemi:16777215,near:140,far:1150},hx={sky:15915434,sun:16767392,hemi:16773330,near:110,far:950};function ux(){let i=new Lt,t=Se(9427138,{transparent:!0,opacity:.78}),e=Et(.26,.2,.5,0,0,0,0,10);e.material=t,i.add(e);let n=Et(.09,.14,.35,0,0,.5,0,8);n.material=t,i.add(n);let s=Et(.14,.09,.08,0,0,.85,0,8);s.material=t,i.add(s);let r=tt(.05,.5,.05,0,.3,.3,0);r.material=Se(4157365,{transparent:!0,opacity:.85}),i.add(r);let a=Et(.2,.13,.3,0,.62,0,.1,10);a.material=t,i.add(a);let o=Et(.16,.1,.22,0,-.55,0,.2,10);return o.material=t,i.add(o),i.scale.setScalar(1.7),i}function dx(){let i=$t(Et(.32,.32,.16,Pn,0,0,0,12));for(let t=0;t<3;t++){let e=(t-1)*.9,n=$t(tt(.05,.6,.04,Pn,0,.16,0),tt(.3,.05,.04,Pn,0,.3,0),tt(.24,.05,.04,Pn,0,.48,0),tt(.18,.05,.04,Pn,0,.66,0));X(n,Math.sin(e)*.31,0,Math.cos(e)*.31,e),i.add(n)}for(let t=0;t<6;t++)i.add(Ie(.045,7323535,Math.sin(t)*.33,.08,Math.cos(t)*.33,5,4));return i.scale.setScalar(1.7),i}function Wh(){let i=Ie(.36,6117976,0,.62,0,10,8);i.scale.set(.38,.33,.38);let t=$t(Et(.16,.26,.3,6117976,0,0,0,8),i,Et(.2,.15,.22,6117976,0,.9,0,8));return t.scale.setScalar(1.6),t}function pc(i){return $t(tt(1.9,.75,1.3,9067062),tt(2.1,.08,1.5,11875628,0,.75,0),X(i,0,.83,0))}function fx(){let i=$t(tt(.5,.06,2,8003356,0,0,0));i.add(tt(.26,.1,1.3,Pn,0,.06,.25)),i.add(tt(.6,.11,.26,Pn,0,.06,-.3)),i.add(tt(.2,.1,.5,Pn,0,.06,-.7)),i.add(Et(.2,.2,.1,Pn,0,.06,-.98,8));for(let t of[-.3,.1,.5,.85])i.add(Ie(.07,12725035,0,.17,t,6,5));return i.add(tt(.36,.1,.22,Pn,.2,.06,.1)),i}var Qe=i=>Kt(i,"speck"),Qt=(i,t,e,n,s,r,a)=>{let o=Ie(1,Qe(n),s,r,a,16,12);return o.scale.set(i,t,e),o};function fa(i=12167562){let e=$t(oi(1.3,.5,Qe(10130828)),Et(.5,.64,1.25,Qe(i),0,.5,0,16),Qt(.56,.62,.44,i,0,2.05,0),Et(.57,.57,.14,Qe(10259824),0,1.66,0,16));e.add(Qt(.36,.42,.37,i,0,3,0),Et(.375,.375,.11,Qe(10259824),0,3.17,0,16),Qt(.16,.14,.16,10259824,0,3.46,-.04));for(let n of[-1,1])e.add(Qt(.085,.07,.06,13615782,.14*n,3.08,.3),Qt(.04,.04,.03,6248006,.14*n,3.08,.355),Qt(.13,.04,.06,10259824,.14*n,3.165,.3));e.add(Qt(.075,.13,.1,i,0,2.99,.37));for(let n=0;n<11;n++){let s=-1.35+n*.27,r=.31;e.add(Qt(.095,.095,.085,10259824,Math.sin(s)*r,2.8-Math.cos(s)*.08,Math.cos(s)*r*.95+.02))}for(let n=0;n<7;n++){let s=-.8+n*.27;e.add(Qt(.09,.09,.08,10259824,Math.sin(s)*.25,2.66-Math.cos(s)*.06,Math.cos(s)*.25+.08))}e.add(Qt(.1,.1,.09,10259824,0,2.55,.28));for(let n of[-1,1])e.add(Qt(.22,.22,.22,i,.56*n,2.42,0),Et(.15,.17,.72,Qe(i),.6*n,1.72,.06,12));return e.add(Qt(.16,.15,.15,i,-.5,1.78,.34),Qt(.17,.16,.16,i,.3,2,.46),Et(.055,.07,1.5,Qe(10259824),.3,.55,.5,8),Qt(.14,.05,.08,10259824,.3,1.88,.5)),e}function pa(i=11905683){let e=$t(oi(1.3,.5,Qe(10130828)),Et(.42,.64,2.2,Qe(i),0,.5,0,16),Qt(.5,.36,.36,i,0,2.66,0),Qt(.3,.36,.31,i,0,3.2,0),Et(.2,.27,.46,Qe(10129532),0,3.42,0,12));e.add(Qt(.36,.2,.22,i,0,2.12,.4),tt(.1,1.5,.06,Qe(10129532),0,.62,.52));for(let n of[-1,1])e.add(Qt(.04,.025,.03,7300694,.11*n,3.25,.27));return e.add(Qt(.05,.08,.06,i,0,3.17,.3),Qt(.1,.12,.06,10129532,0,2.98,.27)),e}function ma(i=11118490){let e=$t(oi(1.3,.4,Qe(10130828)),Qt(.52,.72,.62,i,0,1.12,-.12),Qt(.4,.42,.4,i,0,1.98,.3));for(let n=0;n<12;n++){let s=n/12*6.283;e.add(Qt(.19,.19,.17,9407872,Math.sin(s)*.42,1.98+Math.cos(s)*.42,.12))}e.add(Qt(.2,.16,.2,i,0,1.86,.66),Qt(.06,.05,.05,6249812,0,1.94,.84));for(let n of[-1,1])e.add(Et(.14,.16,.95,Qe(i),.27*n,.4,.42,10),Qt(.17,.1,.22,i,.27*n,.46,.52),Qt(.055,.055,.04,5591882,.16*n,2.08,.66),Qt(.1,.1,.06,9407872,.3*n,2.36,.22),Qt(.22,.2,.3,i,.36*n,.6,-.2));return e}function px(){let i=$t(tt(5,.5,5,mc)),t=.5,e=[2.5,2.45,2.35,2.2,2,1.8,1.62,1.5,1.45,1.45];for(let n=0;n<e.length-1;n++)i.add(Et(e[n+1],e[n],.95,n%2?11775392:11051669,0,t,0,12)),t+=.95;return i.add(tt(3.3,.3,.4,10064775,0,t,1.4)),i.add(tt(3.3,.3,.4,10064775,0,t,-1.4)),i.add(tt(.4,.3,3.3,10064775,1.4,t+.3,0)),i.add(tt(.4,.3,3.3,10064775,-1.4,t+.3,0)),i.add(tt(.9,.9,.2,3815477,0,4.6,2.05)),i}function Vh(i,t,e=mc){let n=[];for(let s=0;s<t;s++){let r=s/t*6.283;n.push([Math.cos(r)*i,.45,Math.sin(r)*i,.5,.9,.3,-r+Math.PI/2])}return yn("b",()=>new gn(1,1,1),e,n)}function ps(i,t,e,n,s,r,a=[]){let o=[],c=0;for(;o.length<t&&c++<t*30;){let l=e+(i()*2-1)*s,h=n+(i()*2-1)*r;a.some(u=>Math.hypot(l-u[0],h-u[1])<u[2])||o.push([l,h,.8+i()*.6])}return o}function mx(i=1){if(typeof document=="undefined"||!document.createElement)return null;try{let t=document.createElement("canvas"),e=t.getContext&&t.getContext("2d");if(!e)return null;t.width=t.height=256,e.fillStyle="#a9a396",e.fillRect(0,0,256,256);let n="#5f5a50",s="#c9c3b4";e.strokeStyle=n,e.lineWidth=16,e.beginPath(),e.arc(128,128,108,0,7),e.stroke(),e.fillStyle=s;for(let o=0;o<20;o++){let c=o/20*6.283;e.beginPath(),e.arc(128+Math.cos(c)*108,128+Math.sin(c)*108,5.5,0,7),e.fill()}e.strokeStyle=n,e.lineWidth=7,e.beginPath(),e.moveTo(128,214),e.lineTo(128,96),e.stroke(),e.fillStyle=n;for(let[o,c,l]of[[128,84,20],[110,104,13],[146,104,13],[128,60,12]])e.beginPath(),e.arc(o,c,l,0,7),e.fill();for(let o of[-1,1]){e.save(),e.translate(128+o*52,150),e.scale(-o,1),e.fillStyle=n,e.beginPath(),e.ellipse(0,0,26,17,-.2,0,7),e.fill(),e.beginPath(),e.moveTo(18,-8),e.quadraticCurveTo(30,-40,22,-52),e.lineTo(30,-50),e.quadraticCurveTo(40,-30,26,-2),e.fill(),e.beginPath(),e.arc(25,-54,8,0,7),e.fill(),e.beginPath(),e.moveTo(32,-56),e.lineTo(44,-52),e.lineTo(32,-49),e.fill(),e.strokeStyle=n,e.lineWidth=2.5;for(let c of[-1,0,1])e.beginPath(),e.moveTo(24,-62),e.lineTo(24+c*6,-74),e.stroke(),e.beginPath(),e.arc(24+c*6,-76,2.4,0,7),e.fill();e.beginPath(),e.moveTo(-18,-6),e.quadraticCurveTo(-58,-30,-50,26),e.quadraticCurveTo(-40,14,-18,10),e.fill(),e.strokeStyle=s,e.lineWidth=2;for(let c of[0,1,2])e.beginPath(),e.arc(-40+c*5,-4+c*8,3.5,0,7),e.stroke();e.strokeStyle=n,e.lineWidth=4,e.beginPath(),e.moveTo(-4,14),e.lineTo(-4,34),e.moveTo(8,14),e.lineTo(8,34),e.stroke(),e.restore()}let r=new ii(t);r.colorSpace=Ae,r.anisotropy=4;let a=new Rt(new Tn(i,i),new Pi({map:r}));return a.userData.keep=!0,a}catch(t){return null}}function gx(){let i=$t(tt(3.6,1.5,.7,Kt(11117462,"speck"))),t=mx(1.36);return t&&(t.position.set(.9,.78,.36),i.add(t)),i.add(X(Ie(.3,9406844,0,0,0,12,8),-.9,.9,.3),X(Ie(.2,9406844,0,0,0,12,8),-1.25,1.1,.34),X(tt(.5,.12,.1,9406844),-.6,.6,.36)),i}function Gh(i=12098150){let t=Ie(.5,i,0,.42,0,12,9);return t.scale.set(.5,.45,.42),$t(t,Et(.12,.2,.2,i,0,.8,0,8))}function xx(){let i=new Lt;for(let[t,e,n]of[[0,0,1],[.9,.3,.8],[-.8,.4,.7],[.3,.9,.6]])i.add(X(Wh(),t,0,e,0,n));return i.add(ue(3,2.4,Kt(13084764,"straw"),0,.4,.03)),i}var cn=[{top:13195084,bottom:3885670,hat:"cap",hatColor:15921126,pack:3104666},{top:5214141,bottom:3092271,hair:3877404},{top:14925130,bottom:5925754,hat:"cap",hatColor:3108789},{top:7319150,bottom:14275263,hair:2760728,skirt:14275263},{top:13205422,bottom:4477034,bun:!0}],ci={top:15129798,bottom:9075292,sash:7031346,topknot:!0,skin:14264703},_x={photo:"haram",top:4165483,bottom:2831426,hair:2365970,skin:15581338,h:1.66,shoe:15921906,pack:4475738};function Xh(){let i=new Lt,t=[],e=[],n=[],s=[],r={},a=[],o=Mn(7),c=typeof globalThis!="undefined"&&!!globalThis.IMG,l=0,h=(b,z,H,A,E)=>{let L=b;if(c&&!b.photo){if(l++%2)return new Lt;L={photo:cn.includes(b)?"tour":"folk",h:1.72,flip:l%4===3}}let D=Xs(L);return X(D,z,0,H,A),E&&D.userData.person&&(D.userData.person.mode=E),t.push(D),D},u=(b,z,H)=>{let A={x:b,z,r:H};return e.push(A),A},d=Kt(ax,"grass"),f=Kt(lx,"speck"),g=Kt(cx,"slab"),_=Kt(ox,"speck"),m=Kt(8234067,"grass"),p=Kt(11112286,"speck"),y=Kt(mc,"speck");i.add(ue(2200,1400,d,280,60,0));{let b=Mn(91),z=[];for(let H=0;H<26;H++){let A=H/26*6.283,E=300+Math.cos(A)*(860+b()*120),L=60+Math.sin(A)*(620+b()*100);z.push([E,L,150+b()*120,40+b()*60])}for(let[H,A,E,L]of z)i.add(Le(E,L,E*(.7+b()*.5),7639162,H,A,20))}let x=new Lt,v=new Lt;i.add(x,v),v.visible=!1;let P=[[10,48,2,30,4],[10,48,46,50,4],[44,-48,47,62,7],[47,62,88,78,6],[88,78,150,98,6],[150,98,180,102,6],[180,102,214,166,6],[180,102,180,86,5],[88,78,88,70,4],[47,62,20,110,6],[214,166,250,180,6]];for(let b of P)x.add(Ws(b[0],b[1],b[2],b[3],b[4],b[4]>5?f:g)),v.add(Ws(b[0],b[1],b[2],b[3],b[4]*.8,_));for(let b of P)b[4]>5&&x.add(Ws(b[0],b[1],b[2],b[3],.2,15328468,.05));x.add(vn(16,Kt(14270287,"grass"),120,62,.03,1.5,.7),vn(12,Kt(13994656,"grass"),140,122,.03,1.6,.6),vn(10,Kt(15328986,"grass"),70,100,.03,1.4,.7)),v.add(vn(16,Kt(10469222,"grass"),120,62,.03,1.5,.7)),i.add(Le(62,4.5,13,Kt(7905110,"grass"),128,128,14)),u(128,128,9),u(100,128,8),u(156,128,8),i.add(De(ps(o,26,128,128,55,8),"leaf")),i.add(De(ps(o,14,78,100,10,10,[[88,70,9]]),"leaf")),i.add(De(ps(o,60,100,-30,170,22,[[0,0,40],[45,-20,8]]),"pine")),i.add(De(ps(o,40,-55,60,14,110,[]),"pine")),i.add(De(ps(o,30,150,190,120,8,[[214,166,12]]),"pine"));{let b=Mn(21);for(let z=0;z<16;z++){let A=b()<.55?jt(7+b()*4,5,2.6,{wall:15327954,roof:4146252,post:7031346,beam:7031346}):Ni(7+b()*6,5+b()*7,7,[14998992,13883871,15325123,13620932][z%4]);X(A,60+z*13+b()*3,0,-62-b()*8),x.add(A)}}for(let b=0;b<6;b++){let z=b%2?jt(6,5,2.6,{wall:15327954,roof:4146252,post:7031346,beam:7031346}):Ni(6,4+b%3*2,8,[15787734,14472130,15129036][b%3],7311011);X(z,57,0,-40+b*11,Math.PI/2),x.add(z),b<5&&u(57,-40+b*11,5)}for(let[b,z]of[[40,0],[40,40],[60,68],[100,84],[135,96],[170,104],[195,128],[208,152]])x.add(X(Rn(),b,0,z,1.2));{let b=Mn(33),z=[[70,20],[82,30],[95,14],[110,30],[125,18],[140,36],[150,70],[120,85],[100,105],[60,95],[30,80],[20,100],[200,110],[215,95],[230,120],[160,150],[190,160]];for(let[H,A]of z){let E=b()<.3?jt(6,4,2.4,{roof:4869976}):ai(4+b()*1.5,3.4);X(E,H,0,A,b()<.5?0:Math.PI/2),v.add(E)}for(let[H,A]of[[65,55],[130,90],[200,140]])v.add(X(ge(11875628,5),H,0,A))}{let b=X(px(),88,0,64);i.add(b),u(88,64,3.4)}let T=(b,z,H,A,E)=>{let L=new Lt;L.position.set(z,0,H),i.add(L);let D=new Lt,V=new Lt,$=new Lt;L.add(D,V,$),V.visible=!1,$.visible=!1,s.push({x:z,z:H,r:A+90,group:L});let nt={id:b,x:z,z:H,holder:L,now:D,past:V,solved:$,zone:{id:b,x:z+E[0],z:H+E[1],r:E[2]},items:[],cast:{},spots:{},looks:{}};return nt.actor=(F,G,Y,q,W,st)=>{let ut=h(G,Y,q,W,st);return nt.past.add(ut),nt.cast[F]=ut,nt.spots[F]={id:F,x:z+Y+Math.sin(W)*2.3,z:H+q+Math.cos(W)*2.3,r:2,labelAt:{x:z+Y,y:2.5,z:H+q},obj:ut},ut},n.push(nt.zone),r[b]=nt,nt};{let b=T("dr",0,0,60,[2,29,8]);for(let[z,H,A,E]of[[-36,26,10,6],[30,-26,11,6.5],[-30,-24,9,5.5],[36,22,8,5],[-18,58,8,5],[-44,-2,7,4.5]])b.holder.add(Le(A,E,A,m,z,H)),u(z,H,A*.86);u(-2,-8,13),u(2,8,13),b.now.add(Le(15,9,15,m,-2,-8),Le(15,9,15,m,2,8),Le(11,6,9,m,0,0)),b.now.add(X(an("\uD669\uB0A8 \uB300\uCD1D"),9,0,26,-.4),X(Rn(),-9,0,30,0),X(on(),-14,0,36,.5),X(on(),16,0,38,-.5)),b.now.add(ue(14,3,g,2,24,.03),Ws(-30,46,34,46,3.2,g,.035)),b.now.add(De([[-12,22],[14,22,1.2],[-20,40],[22,44,1.1],[-8,44,.9],[26,30]],"pine")),b.now.add(h(cn[0],-12,34,2.4,"idle"),h(cn[1],-10.6,35,-2.2,"idle"),h(cn[2],15,33,-.6,"idle")),b.past.add(Le(15,9,15,p,-2,-8)),b.past.add(X(Cn(70,1.5,10196620,5,11),2,0,8),Le(11,4.2,11,Kt(9407104,"speck"),2,8)),b.past.add(X($t(tt(6,2.6,4,Kt(9067062,"grain")),tt(6.4,.3,4.4,7292202,0,2.6,0)),2,3.6,8)),b.past.add(X(ai(),-24,0,34,.5),X(ai(4.6,3.6),26,0,42,-.6),X(ge(11875628,5),-8,0,22),X(ge(3104666,5),12,0,22)),b.past.add(X(Cn(14,.7,10196620,9,2.5),-13,0,30)),b.past.add(X(jt(5,3.6,2.4,{wall:15129798,roof:4869976}),-7,0,26.5,.25));{let z=X(pc(dx()),-1.5,0,25,.2),H=X(pc(Wh()),1.2,0,24.6,-.1);z.userData.keep=H.userData.keep=!0,b.past.add(z,H)}b.past.add(h(Object.assign({},ci),10,18,-1,"work"),h(Object.assign({},ci,{top:14272931,hat:"straw"}),-11,17,1,"work")),b.actor("worker",Object.assign({},ci,{photo:"worker",top:13351316,hat:"band",h:1.72}),-12,35,.5,"idle"),b.past.add(X(Cn(5,.55,10196620,3,1.1),-14.2,0,34.4)),b.actor("potter",Object.assign({},ci,{photo:"potter",top:12166012,bottom:7035461,beard:3813416,h:1.66}),1,39,0,"idle"),b.past.add(X(xx(),-1.6,0,38.4)),b.actor("merchant",{photo:"merchant",top:8018570,bottom:4864810,sash:14266939,hat:"straw",beard:1841688,skin:13606776,h:1.74},13,36,-.5,"idle"),b.past.add(X(Gh(),15,0,35.4),X(Gh(11045462),14.6,0,36.8,0,.8));for(let z of["worker","potter","merchant"])b.items.push(b.spots[z]);b.npc=h({photo:"guard",top:7159686,robe:!0,sash:14266939,hat:"silla",hatColor:2763317,skin:14462596,h:1.78},-3.5,23.5,.2),b.past.add(b.npc),b.cast.guard=b.npc,b.npcAt=[.5,26.5],b.solved.add(Le(15,9,15,p,2,8));{let z=X(pc(ux()),3.8,0,25.2,-.3);z.userData.keep=!0,b.solved.add(z)}b.solvedLook=[3.8,1.2,25.2,5,2.2]}{let b=T("gr",52,26,30,[0,3,6.5]);b.now.add(ue(9,9,g,0,3,.035),X(an(`\uACC4\uB9BC\uB85C
14\uD638\uBD84 \uC790\uB9AC`),4.5,0,-1,-.5),X(on(),-1,0,-2.2,0),X(Rn(),6,0,6,2)),b.now.add(X(jt(6,5,2.6,{wall:15327954,roof:4146252,post:7031346,beam:7031346}),12,0,-6,-Math.PI/2),X(Ni(6,5,6,14866112,8032106),12,0,4,0)),u(64,20,4.5),u(64,30,4.5),b.now.add(h(cn[3],3,8,3,"idle"),h(cn[4],1.6,8.6,2.6,"idle")),b.past.add(X(Cn(40,1,10196620,12,4.2),2,0,-5),Le(5,1.6,5,Kt(9407104,"speck"),2,-5));{let z=X($t(tt(2.6,.8,1.4,Kt(9067062,"grain")),tt(2.8,.08,1.6,10827308,0,.8,0),X(fx(),0,.9,0,Math.PI/2)),-2.5,0,.5,.2);z.userData.keep=!0,b.past.add(z)}b.spots.sword={id:"sword",x:52-2.5,z:26+2.9,r:1.9,labelAt:{x:52-2.5,y:2.2,z:26.5}},b.looks.sword=[-2.5,1.05,.5,2.6,1.7],b.past.add(X(ge(15854296,5),-6,0,-4),X(ge(15854296,5),8,0,-3)),b.past.add(h({top:15854296,robe:!0,topknot:!0},5,-1,-.8,"idle"),h({top:15854296,robe:!0,bun:!0,skin:15254432},6.4,.4,-1.2,"idle"),h({top:15327951,robe:!0,hat:"band"},7.2,-1.6,-1,"idle")),b.npc=h({photo:"warrior",top:4020864,bottom:4864810,sash:9067062,topknot:!0,beard:1841688,skin:14132860,h:1.82},-5.2,-1.2,.6),b.past.add(b.npc),b.cast.warrior=b.npc,b.npcAt=[-4.4,2.2],b.cast.smith=h({photo:"smith",top:8014388,bottom:4864810,sash:2761760,hat:"band",hatColor:9059114,beard:2760728,skin:13211248,h:1.7},.6,2.4,-1.2,"idle"),b.past.add(b.cast.smith),b.solved.add(Le(6,2.6,6,p,2,-5),X(ge(11875628,5),9,0,-8))}{let b=T("wj",180,70,45,[0,14,7.5]),z=vn(1,Se(5215152),0,-10,.05,24,13,28);b.holder.add(z),u(180,60,12),u(168,60,10),u(192,60,10),b.holder.add(vn(4,d,6,-12,.07,1,.7),De([[6,-12,.8]],"pine"),X(Cn(26,.8,10196620,3,1),0,0,0));{let E=[];for(let L=0;L<30;L++){let D=L/30*6.283;E.push([Math.cos(D)*24.5,.3,-10+Math.sin(D)*13.5,.9,.6,.9,D])}b.holder.add(yn("rk2",()=>new ls(1,1),10722963,E))}let H={wall:14275264,roof:4869976,post:9059114};b.now.add(X(jt(7,5,2.8,H),-18,0,4,.3),X(jt(6,5,2.8,H),17,0,5,-.3)),u(162,74,5),u(197,75,5),b.now.add(X(an("\uB3D9\uAD81\uACFC \uC6D4\uC9C0"),6,0,13,-.3),X(Rn(),-7,0,12),ue(18,3,g,0,11,.035),X(on(),-4,0,8.6)),b.now.add(h(cn[1],8,8,-2.6,"idle"),h(cn[0],9.4,8.8,-2.3,"idle"),h(cn[2],-11,9,2.2,"idle"));let A={wall:15722194,roof:3818840,post:10827308};b.past.add(X(jt(8,5,3,A),-18,0,4,.3),X(jt(7,5,3,A),17,0,5,-.3),X(jt(13,6,3.8,A),0,0,-30,0),X(jt(6,4,2.8,A),-30,0,-12,Math.PI/2),X(jt(6,4,2.8,A),30,0,-12,Math.PI/2)),b.past.add(X(ge(11875628,5),-8,0,6),X(ge(14266939,5),9,0,6),X(Cn(10,.5,12104358,4,2),-4.5,0,12.5));{let E=X(gx(),.5,0,8.5,0);E.userData.keep=!0,b.past.add(E)}b.spots.stone={id:"stone",x:180+.9,z:70+11.2,r:1.9,labelAt:{x:180.5,y:2.6,z:78.5}},b.looks.stone=[.9,.8,8.5,3,.9],b.past.add(h({top:10827308,robe:!0,hat:"silla"},12,7,-1.2,"idle"),h({top:3829413,robe:!0,bun:!0,skin:15254432},13.2,8.2,-1.6,"idle"),h(Object.assign({},ci),-8,9,1.4,"work")),b.npc=h({photo:"mason",top:12167562,bottom:7035461,sash:4864810,hat:"band",hatColor:11875628,beard:3813416,skin:13606776,h:1.72},3.6,9.6,-.5,"work"),b.past.add(b.npc),b.cast.mason=b.npc,b.npcAt=[3.4,11.4],b.cast.boss=h({photo:"boss",top:3104618,robe:!0,sash:14266939,hat:"silla",hatColor:1908002,beard:1841688,skin:14462596,h:1.8},-2.6,10.6,.7,"idle"),b.past.add(b.cast.boss),b.solved.add(X($t(tt(5.2,.5,1.8,Kt(12036495,"blocks")),X(ge(14266939,4),-3.2,0,0),X(ge(14266939,4),3.2,0,0)),.5,0,6.8))}{let b=T("kr",600,0,80,[0,24,7]);b.holder.add(ue(5,60,Kt(14274478,"speck"),0,22,.03)),b.holder.add(De(ps(o,90,0,0,50,56,[[0,-30,17],[0,20,16],[0,50,9]]),"pine")),u(600,-30,12),b.now.add(Le(13,7.5,13,m,0,-30),X(Vh(13.6,30),0,0,-30)),(A=>{for(let E of[-1,1])A.add(X(ma(),7*E,0,-6,E<0?1.57:-1.57)),A.add(X(pa(),7*E,0,4,E<0?1.57:-1.57)),A.add(X(fa(),7*E,0,14,E<0?1.57:-1.57))})(b.now);for(let A of[-1,1])for(let E of[-6,4,14])u(600+7*A,E,1.1);b.now.add(X(an(`\uC6D0\uC131\uC655\uB989
(\uAD18\uB989)`),4,0,30,-.3),X(on(),-5,0,34,.3),X(uc(),9,0,54,1.57),ue(30,7,f,0,56,.03)),b.now.add(h(cn[4],-4,31,2.8,"idle")),b.past.add(Le(13,7.5,13,p,0,-30),X(Vh(13.6,30,12894131),0,0,-30)),b.past.add(X(ma(),-7,0,-6,1.57),X(ma(),7,0,-6,-1.57),X(pa(),-7,0,4,1.57)),b.past.add(X(ai(),-18,0,36,.4),X(ge(11875628,5),-3.5,0,30),X(Cn(16,.6,12104358,8,3),14,0,30)),b.past.add(h(Object.assign({},ci),-9,10,1.2,"work"),h(Object.assign({},ci,{hat:"straw"}),9,8,-1.2,"work"),h(Object.assign({},ci,{top:13351316}),12,28,-2,"work"));let H=[["lion",ma(),-12,36],["civil",pa(),0,40],["warrior",fa(),12,36]];for(let[A,E,L,D]of H){let V=$t(tt(2.2,.3,2.2,Kt(9067062,"grain")),X(E,0,.3,0));X(V,L,0,D,0),V.userData.keep=!0,b.past.add(V);let $={id:A,obj:V,x:600+L,z:D+3.2,r:2.2,labelAt:{x:600+L,y:4.6,z:D},hideOnOk:A==="warrior"};b.items.push($),b.spots[A]=$}b.npc=h({photo:"carver",top:7043658,bottom:5917242,sash:4864810,hat:"band",beard:2761760,skin:13606776,h:1.76},-3,18,.3,"idle"),b.past.add(b.npc),b.cast.carver=b.npc,b.npcAt=[-1.5,21.5],b.solved.add(X(fa(),7,0,14,-1.57),X(fa(),-7,0,14,1.57),X(pa(),7,0,4,-1.57))}let R=new Lt;R.position.set(226,0,146),i.add(R),R.add(jt(26,12,6,{wall:14275784,roof:4015184,post:13222578,base:12433322,beam:11117462}),X(jt(7,7,3.4,{wall:15327177,roof:4015184}),-22,0,12,0),ue(30,14,g,-4,17,.035),X(an("\uAD6D\uB9BD \uACBD\uC8FC \uBC15\uBB3C\uAD00"),-4,0,12.5,0),X(Rn(),-16,0,18)),R.add(X(Et(1.1,1.3,2.4,5205850,0,0,0,16),-22,1.2,12)),R.add(h(cn[3],6,14,-2.8,"idle"),h(cn[0],-12,15,2.5,"idle")),s.push({x:226,z:146,r:150,group:R}),u(226,146,10),u(214,146,8),u(238,146,8);let U=new Lt;U.position.set(150,0,106),x.add(U),U.add(tt(5,.2,2,13617595),tt(.15,2.6,.15,3829413,-2.2,0,-.7),tt(.15,2.6,.15,3829413,2.2,0,-.7),tt(5,.15,2.2,3829413,0,2.6,0),X(uc(),0,0,-5.5,1.57),X(an(`\uC6D0\uC131\uC655\uB989\uD589
\uBC84\uC2A4 \uC815\uB958\uC7A5`),4.6,0,1.6,-.3));let J={id:"bus",x:150,z:107,r:4.4,off:!0};n.push(J);let M=h(_x,604,21,-1.2,"idle");M.userData.keep=!0,i.add(M);{let b=Object.values(r);We(i,[x,v,R,...b.map(z=>z.holder)]),We(x),We(v),We(R);for(let z of b)We(z.holder,[z.now,z.past,z.solved]),We(z.now),We(z.past),We(z.solved)}let I={minx:-62,maxx:262,minz:-52,maxz:186},it={minx:566,maxx:634,minz:-14,maxz:58};return{root:i,people:t,colliders:e,zones:n,sectors:s,spin:a,sites:r,modern:x,old:v,mode:"walk",speed:9,bounds:it,MAIN:I,KR:it,haram:M,start:{x:600.5,z:27,yaw:Math.PI},townAt:{x:12,z:52,yaw:Math.PI},env:Hh,ENV_NOW:Hh,ENV_PAST:hx,busStop:J,busAt:{x:150,z:109},krAt:{x:600,z:48},statueAt:{x:607,z:14},names:[["\uCCA8\uC131\uB300",88,64,10],["\uB300\uB989\uC6D0",-2,-8,11],["\uB3D9\uAD81\uACFC \uC6D4\uC9C0",180,60,5],["\uAD6D\uB9BD \uACBD\uC8FC \uBC15\uBB3C\uAD00",226,146,11],["\uBC84\uC2A4 \uC815\uB958\uC7A5",150,106,4],["\uC6D0\uC131\uC655\uB989(\uAD18\uB989)",600,-30,9],["\uC6D4\uC131",128,128,6]],mini:{bounds:I,roads:P,spots:[["\uB300\uB989\uC6D0",0,0],["\uACC4\uB9BC\uB85C",52,26],["\uCCA8\uC131\uB300",88,64],["\uC6D4\uC9C0",180,62],["\uBC15\uBB3C\uAD00",226,148],["\uBC84\uC2A4",150,106]],water:[[180,60,22,12]],hills:[[-2,-8,13],[2,8,13],[-36,26,9],[30,-26,10],[-30,-24,8],[36,22,7],[128,128,30]]}}}function gc(i){return Xs({photo:i?"me":null,top:15315514,bottom:3756154,hat:"cap",hatColor:3108789,skin:15778972,h:1.64,shoe:16053492,pack:13189935})}var jh={id:"mk",title:"\uAD6D\uACBD\uC744 \uCD08\uC6D4\uD55C \uC2B9\uB824\uB4E4\uC758 \uBC1C\uC790\uCDE8",kind:"\uC8FC\uC81C \uD0D0\uAD6C",page:"\uAD50\uACFC\uC11C 46~47\uCABD",blurb:"\uC5EC\uD589\uB85C \uC9C0\uB3C4 \uC704\uB97C \uBE44\uD589\uAE30\uB85C \uB0A0\uC544, \uAD6D\uACBD\uC744 \uB118\uC5B4 \uB2E4\uB2CC \uC2B9\uB824 \uB137\uC744 \uB9CC\uB09C\uB2E4.",goal:"\uC2B9\uB824 \uCE74\uB4DC 4\uC7A5\uC744 \uBAA8\uC544 \uC5EC\uD589\uB85C \uC9C0\uB3C4 \uC644\uC131\uD558\uAE30",intro:[{who:"\uAE30\uC7A5",text:"\uC2B9\uAC1D \uC5EC\uB7EC\uBD84, \uC5ED\uC0AC \uAE30\uD589 \uD56D\uACF5\uD3B8\uC5D0 \uD0C0\uC2E0 \uAC83\uC744 \uD658\uC601\uD569\uB2C8\uB2E4."},{who:"\uAE30\uC7A5",text:"\uBD88\uAD50\uB97C \uD568\uAED8 \uBBFF\uC740 \uB3D9\uC544\uC2DC\uC544\uC5D0\uC11C \uC2B9\uB824\uB294 \uAD6D\uACBD\uC744 \uB118\uB098\uB4E0 \uC5EC\uD589\uC790\uC774\uC790 \uCD5C\uACE0\uC758 \uC9C0\uC2DD\uC778\uC774\uC5C8\uC2B5\uB2C8\uB2E4."},{who:"\uAE30\uC7A5",text:"\uC624\uB298\uC740 \uADF8 \uC2B9\uB824\uB4E4\uC758 \uBC1C\uC790\uCDE8\uB97C \uB530\uB77C \uB0A9\uB2C8\uB2E4. \uCCAB \uBAA9\uC801\uC9C0\uB294 \uBE44\uB2E8\uAE38\uC758 \uAE38\uBAA9, \uCFE0\uCC98\uC785\uB2C8\uB2E4. \uBE5B\uAE30\uB465\uC744 \uD5A5\uD574 \uC870\uC885\uD574 \uC8FC\uC138\uC694!"}],sites:[{id:"kz",name:"\uCFE0\uCC98 \uD0A4\uC9C8 \uC11D\uAD74",city:"\uCFE0\uCC98",go:"\uBE44\uD589\uAE30\uB97C \uBAB0\uC544 \uBE5B\uAE30\uB465\uC774 \uC120 \uCFE0\uCC98\uB85C \uB0A0\uC544\uAC00\uC138\uC694",walk:"\uD0A4\uC9C8 \uC11D\uAD74 \uC55E \uCFE0\uB9C8\uB77C\uC9C0\uBC14 \uB3D9\uC0C1\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"\uD6C4\uC9C4\uC758 \uC218\uB3C4 \uC7A5\uC548",eraSub:"\uCFE0\uB9C8\uB77C\uC9C0\uBC14\uAC00 \uBD88\uACBD\uC744 \uBC88\uC5ED\uD558\uB358 \uB54C",npc:"\uCFE0\uB9C8\uB77C\uC9C0\uBC14",after:[],greet:["\uC5B4\uC11C \uC624\uC2DC\uC624. \uB098\uB294 \uCFE0\uB9C8\uB77C\uC9C0\uBC14. \uBE44\uB2E8\uAE38\uC758 \uAE38\uBAA9\uC5D0 \uC788\uB294 \uCFE0\uCC98 \uC655\uAD6D\uC5D0\uC11C \uD0DC\uC5B4\uB0AC\uC18C.","\uC804\uC9C4\uC758 \uC5EC\uAD11\uC774 \uCFE0\uCC98\uB97C \uCE68\uACF5\uD558\uC600\uC744 \uB54C \uB098\uB294 \uD3EC\uB85C\uAC00 \uB418\uC5C8\uC18C. \uC624\uB79C \uC5B5\uB958 \uC0DD\uD65C \uB05D\uC5D0 \uD6C4\uC9C4 \uD669\uC81C\uC758 \uCD08\uCCAD\uC744 \uBC1B\uC544 \uC774\uACF3 \uC7A5\uC548\uC5D0 \uC654\uB2E4\uC624.","\uC9C0\uAE08\uC740 \uC0B0\uC2A4\uD06C\uB9AC\uD2B8\uC5B4\uB85C \uB41C \uBD88\uACBD\uC744 \uD55C\uBB38\uC73C\uB85C \uC62E\uAE30\uACE0 \uC788\uC18C. \uAD34\uB85C\uC6C0\uC774 \uB2E4\uD558\uACE0 \uC990\uAC70\uC6C0\uC774 \uB05D\uC5C6\uB294 \uC138\uC0C1. \u2018\uB2E4\uD560 \uADF9\u2019\uC5D0 \u2018\uC990\uAC70\uC6B8 \uB77D\u2019\uC744 \uBD99\uC5EC \uC62E\uAE30\uB824 \uD558\uC624. \uC5B4\uB5A4 \uB9D0\uC774 \uB418\uACA0\uC18C?"],quest:{type:"pick",ask:"\u2018\uB2E4\uD560 \uADF9\u2019 + \u2018\uC990\uAC70\uC6B8 \uB77D\u2019. \uC990\uAC70\uC6C0\uC774 \uB05D\uC5C6\uB294 \uC138\uC0C1\uC744 \uB73B\uD558\uB294 \uB9D0\uC740?",opts:[{id:"hell",label:"\uC9C0\uC625",no:"\uB545 \uC9C0, \uAC10\uC625 \uC625. \uADF8\uAC83\uC740 \uAD34\uB85C\uC6C0\uC758 \uC138\uACC4\uB97C \uC62E\uAE34 \uB9D0\uC774\uC624. \uADF8 \uB9D0\uB3C4 \uB0B4\uAC00 \uC62E\uAE30\uAE34 \uD558\uC600\uC18C\uB9CC, \uC9C0\uAE08 \uCC3E\uB294 \uAC83\uC740 \uC990\uAC70\uC6B4 \uC138\uC0C1\uC774\uC624."},{id:"india",label:"\uCC9C\uCD95",no:"\uCC9C\uCD95\uC740 \uBD80\uCC98\uAC00 \uD0DC\uC5B4\uB09C \uB545, \uC778\uB3C4\uB97C \uBD80\uB974\uB294 \uC774\uB984\uC774\uC624. \uB0B4\uAC00 \uCC3E\uB294 \uAC83\uC740 \uC990\uAC70\uC6C0\uC774 \uB2E4\uD568 \uC5C6\uB294 \uC138\uC0C1\uC744 \uB73B\uD558\uB294 \uB9D0\uC774\uC624."},{id:"paradise",label:"\uADF9\uB77D",ok:!0}]},yes:["\uADF9\uB77D! \uB2E4\uD560 \uADF9, \uC990\uAC70\uC6B8 \uB77D. \uCC38\uC73C\uB85C \uC54C\uB9DE\uC18C.","\uB098\uB294 \uC5EC\uB7EC \uB098\uB77C \uB9D0\uC5D0 \uB2A5\uD1B5\uD558\uC5EC, \uC0B0\uC2A4\uD06C\uB9AC\uD2B8\uC5B4\uB85C \uB41C \uBD88\uACBD \uC218\uBC31 \uAD8C\uC744 \uC774\uB807\uAC8C \uD55C\uBB38\uC73C\uB85C \uBC88\uC5ED\uD558\uC600\uC18C.","\u2018\uADF9\uB77D\u2019, \u2018\uC9C0\uC625\u2019 \uAC19\uC740 \uB9D0\uC774 \uBC14\uB85C \uB0B4 \uBC88\uC5ED\uC5D0\uC11C \uB098\uC654\uB2E4\uC624. \uADF8\uB300\uB4E4\uC774 \uC9C0\uAE08\uB3C4 \uADF8 \uB9D0\uC744 \uC4F4\uB2E4\uB2C8, \uC62E\uAE34 \uBCF4\uB78C\uC774 \uC788\uAD6C\uB824."],card:{icon:"kumara",t:"\uCFE0\uB9C8\uB77C\uC9C0\uBC14",s:"\uCFE0\uCC98 \uC655\uAD6D \uCD9C\uC2E0. \uD6C4\uC9C4 \uD669\uC81C\uC758 \uCD08\uCCAD\uC73C\uB85C \uC7A5\uC548\uC5D0 \uAC00\uC11C \uC0B0\uC2A4\uD06C\uB9AC\uD2B8\uC5B4 \uBD88\uACBD \uC218\uBC31 \uAD8C\uC744 \uD55C\uBB38\uC73C\uB85C \uBC88\uC5ED\uD558\uC600\uB2E4. \u2018\uADF9\uB77D\u2019, \u2018\uC9C0\uC625\u2019 \uAC19\uC740 \uC6A9\uC5B4\uAC00 \uADF8\uC758 \uBC88\uC5ED\uC5D0\uC11C \uB098\uC654\uB2E4.",kw:"\uBD88\uACBD\uC744 \uD55C\uBB38\uC73C\uB85C \uBC88\uC5ED"},back:"\uCFE0\uB9C8\uB77C\uC9C0\uBC14\uAC00 \uD0DC\uC5B4\uB09C \uCFE0\uCC98\uC640 \uBD88\uACBD\uC744 \uBC88\uC5ED\uD55C \uC7A5\uC548\uC774 \uC9C0\uB3C4\uC5D0\uC11C \uC774\uC5B4\uC84C\uC2B5\uB2C8\uB2E4. \uB2E4\uC74C \uBAA9\uC801\uC9C0\uB294 \uBC14\uB85C \uADF8 \uC7A5\uC548, \uC624\uB298\uB0A0\uC758 \uC2DC\uC548\uC785\uB2C8\uB2E4."},{id:"xa",name:"\uC2DC\uC548 \uB300\uC548\uD0D1",city:"\uC7A5\uC548(\uC2DC\uC548)",go:"\uBE5B\uAE30\uB465\uC774 \uC120 \uC7A5\uC548(\uC624\uB298\uB0A0\uC758 \uC2DC\uC548)\uC73C\uB85C \uB0A0\uC544\uAC00\uC138\uC694",walk:"\uB300\uC548\uD0D1 \uC55E \uD604\uC7A5 \uBC95\uC0AC \uB3D9\uC0C1\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"\uB2F9\uC758 \uC218\uB3C4 \uC7A5\uC548",eraSub:"\uD604\uC7A5\uC774 \uC778\uB3C4\uC5D0\uC11C \uB3CC\uC544\uC628 \uB4A4",npc:"\uD604\uC7A5",after:["kz"],greet:["\uB098\uB294 \uB2F9\uC758 \uC2B9\uB824 \uD604\uC7A5\uC774\uC624. \uC778\uB3C4 \uCD5C\uACE0\uC758 \uBD88\uAD50 \uAD50\uC721 \uAE30\uAD00\uC778 \uB0A0\uB780\uB2E4 \uC0AC\uC6D0\uC5D0\uC11C \uACF5\uBD80\uD558\uACE0 \uB3CC\uC544\uC654\uC18C.","\uBCF4\uACE0 \uB4E4\uC740 \uAC83\uC740 \u300E\uB300\uB2F9\uC11C\uC5ED\uAE30\u300F\uB77C\uB294 \uCC45\uC73C\uB85C \uB0A8\uAE38 \uAC83\uC774\uC624. \uADF8\uB9AC\uACE0 \uC778\uB3C4\uC5D0\uC11C \uAC00\uC838\uC628 \uAC83\uC744 \uBCF4\uAD00\uD560 \uD0D1\uC774 \uC774 \uBE48 \uD130\uC5D0 \uC138\uC6CC\uC9C8 \uAC83\uC774\uC624.","\uC800\uAE30 \uB0B4\uB824\uB193\uC740 \uC9D0 \uC14B \uAC00\uC6B4\uB370 \uD0D1\uC5D0 \uBAA8\uC2E4 \uAC83\uC744 \uCC3E\uC544 \uC8FC\uC2DC\uC624. \uBD80\uCC98\uC758 \uAC00\uB974\uCE68\uC744 \uC801\uC740 \uCC45\uACFC, \uBD80\uCC98\uC758 \uBAA8\uC2B5\uC744 \uC0C8\uAE34 \uC0C1\uC774\uC624."],quest:{type:"fetch",hint:"\uD0D1\uC5D0 \uBCF4\uAD00\uD560 \u201C\uBD80\uCC98\uC758 \uAC00\uB974\uCE68\uC744 \uC801\uC740 \uCC45\uACFC \uBD80\uCC98\uC758 \uC0C1\u201D \uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",opts:[{id:"silk",label:"\uBE44\uB2E8 \uAFB8\uB7EC\uBBF8",no:"\uADF8\uAC83\uC740 \uBE44\uB2E8\uC774\uC624. \uAE38\uC5D0\uC11C \uB9CC\uB09C \uC0C1\uC778\uB4E4\uC774 \uC2E3\uACE0 \uB2E4\uB2C8\uB358 \uAC83\uC774\uC9C0. \uB0B4\uAC00 \uCC3E\uB294 \uAC83\uC740 \uBD80\uCC98\uC758 \uAC00\uB974\uCE68\uC744 \uC801\uC740 \uCC45\uC774\uC624."},{id:"sutra",label:"\uBD88\uACBD\uACFC \uBD88\uC0C1",ok:!0},{id:"sack",label:"\uACE1\uC2DD \uC790\uB8E8",no:"\uADF8\uAC83\uC740 \uBA3C \uAE38\uC5D0 \uBA39\uC744 \uACE1\uC2DD\uC774\uC624. \uD0D1\uC5D0 \uBAA8\uC2E4 \uAC83\uC740 \uBD80\uCC98\uC758 \uAC00\uB974\uCE68\uC744 \uC801\uC740 \uCC45\uACFC \uBD80\uCC98\uC758 \uC0C1\uC774\uB77C\uC624."}]},yes:["\uACE0\uB9D9\uC18C. \uBC14\uB85C \uB0B4\uAC00 \uC778\uB3C4\uC5D0\uC11C \uAC00\uC838\uC628 \uBD88\uACBD\uACFC \uBD88\uC0C1\uC774\uC624.","\uBCF4\uC2DC\uC624, \uC774\uAC83\uC744 \uBCF4\uAD00\uD558\uAE30 \uC704\uD574 \uD0D1\uC774 \uC138\uC6CC\uC84C\uC18C. \uC774 \uD0D1\uC774 \uB300\uC548\uD0D1\uC774\uC624.","\uC774\uC81C \uB098\uB294 \uAC00\uC838\uC628 \uBC29\uB300\uD55C \uBD88\uACBD\uC744 \uBC88\uC5ED\uD558\uB294 \uB370 \uD798\uC4F8 \uAC83\uC774\uC624."],card:{icon:"xuan",t:"\uD604\uC7A5",s:"\uB2F9\uC758 \uACE0\uC2B9. \uC778\uB3C4 \uB0A0\uB780\uB2E4 \uC0AC\uC6D0\uC5D0\uC11C \uACF5\uBD80\uD558\uACE0 \u300E\uB300\uB2F9\uC11C\uC5ED\uAE30\u300F\uB97C \uB0A8\uACBC\uB2E4. \uC778\uB3C4\uC5D0\uC11C \uAC00\uC838\uC628 \uBD88\uACBD\uC744 \uBC88\uC5ED\uD558\uC600\uACE0, \uB300\uC548\uD0D1\uC740 \uADF8\uAC00 \uAC00\uC838\uC628 \uBD88\uACBD\uACFC \uBD88\uC0C1\uC744 \uBCF4\uAD00\uD558\uAE30 \uC704\uD574 \uAC74\uB9BD\uB418\uC5C8\uB2E4.",kw:"\u300E\uB300\uB2F9\uC11C\uC5ED\uAE30\u300F\uC640 \uB300\uC548\uD0D1"},back:"\uD604\uC7A5\uC758 \uC5EC\uD589\uB85C\uAC00 \uC9C0\uB3C4\uC5D0 \uADF8\uB824\uC84C\uC2B5\uB2C8\uB2E4. \uB2E4\uC74C\uC740 \uC0AC\uB9C9\uC758 \uC624\uC544\uC2DC\uC2A4 \uB454\uD669\uC785\uB2C8\uB2E4. \uADF8\uACF3 \uC11D\uAD74\uC5D0\uC11C \uC2E0\uB77C \uC2B9\uB824\uC758 \uCC45\uC774 \uBC1C\uACAC\uB418\uC5C8\uC2B5\uB2C8\uB2E4."},{id:"dh",name:"\uB454\uD669 \uB9C9\uACE0\uAD74",city:"\uB454\uD669",go:"\uBE5B\uAE30\uB465\uC774 \uC120 \uB454\uD669\uC73C\uB85C \uB0A0\uC544\uAC00\uC138\uC694",walk:"\uB9C9\uACE0\uAD74 \uC55E\uC5D0 \uB193\uC778 \uB450\uB8E8\uB9C8\uB9AC\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"8\uC138\uAE30",eraSub:"\uB450\uB8E8\uB9C8\uB9AC \uC18D, \uD61C\uCD08\uC758 \uC5EC\uD589\uAE38",npc:"\uD61C\uCD08",after:["xa"],greet:["\uC624, \uB0B4 \uAE00\uC744 \uD3BC\uCE5C \uC774\uAC00 \uADF8\uB300\uC694? \uB098\uB294 \uC2E0\uB77C\uC758 \uC2B9\uB824 \uD61C\uCD08\uB77C \uD558\uC624.","\uB2F9\uC5D0 \uAC74\uB108\uAC00 \uBD88\uAD50\uB97C \uACF5\uBD80\uD558\uB2E4\uAC00 \uC778\uB3C4\uB85C \uC21C\uB840\uB97C \uB5A0\uB0AC\uC18C. \uADF8 \uAE38\uC5D0\uC11C \uBCF8 \uC778\uB3C4\uC640 \uC911\uC559\uC544\uC2DC\uC544\uC758 \uC815\uCE58, \uC0AC\uD68C, \uBB38\uD654\uB97C \uC801\uC740 \uAC83\uC774 \uC774 \u300E\uC655\uC624\uCC9C\uCD95\uAD6D\uC804\u300F\uC774\uC624.","\uB0B4\uAC00 \uB2E4\uB2CC \uAE38\uC744 \uB9DE\uD600 \uBCF4\uACA0\uC18C? \uAC08 \uB54C\uB294 \uBC30\uB97C \uD0D4\uACE0, \uB3CC\uC544\uC62C \uB54C\uB294 \uC911\uC559\uC544\uC2DC\uC544\uB97C \uB3CC\uC544 \uB192\uB514\uB192\uC740 \uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5C8\uC18C."],quest:{type:"pick",ask:"\uD61C\uCD08\uAC00 \uB2E4\uB2CC \uAE38\uC740?",opts:[{id:"a",label:"\uBC14\uB2F7\uAE38\uB85C \uC778\uB3C4\uC5D0 \uAC00\uC11C, \uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5B4 \uC7A5\uC548\uC73C\uB85C",ok:!0},{id:"b",label:"\uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5B4 \uC778\uB3C4\uC5D0 \uAC00\uC11C, \uBC14\uB2F7\uAE38\uB85C \uC7A5\uC548\uC73C\uB85C",no:"\uAC70\uAFB8\uB85C \uB418\uC5C8\uC18C. \uAC08 \uB54C \uBC30\uB97C \uD0D4\uACE0, \uB3CC\uC544\uC62C \uB54C \uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5C8\uB2E4\uC624."},{id:"c",label:"\uBC14\uB2F7\uAE38\uB85C \uC778\uB3C4\uC5D0 \uAC00\uC11C, \uB2E4\uC2DC \uBC14\uB2F7\uAE38\uB85C \uC7A5\uC548\uC73C\uB85C",no:"\uB3CC\uC544\uC62C \uB54C\uB294 \uBC30\uB97C \uD0C0\uC9C0 \uC54A\uC558\uC18C. \uC911\uC559\uC544\uC2DC\uC544\uB97C \uB3CC\uC544 \uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5C8\uB2E4\uC624."}]},yes:["\uADF8\uB807\uC18C! \uBC14\uB2F7\uAE38\uB85C \uC778\uB3C4\uC5D0 \uAC14\uACE0, \uC911\uC559\uC544\uC2DC\uC544 \uC77C\uB300\uAE4C\uC9C0 \uB3CC\uC544\uBCF8 \uB4A4 \uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5B4 \uC7A5\uC548\uC73C\uB85C \uB3CC\uC544\uC654\uC18C.","\uB0B4\uAC00 \uB0A8\uAE34 \uC774 \u300E\uC655\uC624\uCC9C\uCD95\uAD6D\uC804\u300F\uC5D0\uB294 \uC778\uB3C4\uC640 \uC911\uC559\uC544\uC2DC\uC544\uC5D0 \uB300\uD55C \uADC0\uC911\uD55C \uC815\uBCF4\uAC00 \uB2F4\uACA8 \uC788\uB2E4\uC624.","\uC2E0\uB77C \uC0AC\uB78C\uC774 \uC774\uD1A0\uB85D \uBA3C \uAE38\uC744 \uB2E4\uB154\uB2E4\uB294 \uAC83, \uADF8\uB300\uAC00 \uAF2D \uC804\uD574 \uC8FC\uC2DC\uC624."],card:{icon:"hyecho",t:"\uD61C\uCD08",s:"\uC2E0\uB77C\uC758 \uC2B9\uB824. \uBC14\uB2F7\uAE38\uB85C \uC778\uB3C4\uC5D0 \uAC14\uACE0, \uC911\uC559\uC544\uC2DC\uC544\uB97C \uB3CC\uC544 \uD30C\uBBF8\uB974\uACE0\uC6D0\uC744 \uB118\uC5B4 \uC7A5\uC548\uC73C\uB85C \uB3CC\uC544\uC654\uB2E4. \u300E\uC655\uC624\uCC9C\uCD95\uAD6D\uC804\u300F\uC740 8\uC138\uAE30 \uC778\uB3C4\uC640 \uC911\uC559\uC544\uC2DC\uC544\uC758 \uC815\uCE58, \uC0AC\uD68C, \uBB38\uD654\uC5D0 \uB300\uD55C \uADC0\uC911\uD55C \uC815\uBCF4\uB97C \uB2F4\uACE0 \uC788\uC73C\uBA70, \uB454\uD669 \uB9C9\uACE0\uAD74\uC5D0\uC11C \uBC1C\uACAC\uB418\uC5C8\uB2E4.",kw:"\u300E\uC655\uC624\uCC9C\uCD95\uAD6D\uC804\u300F"},back:"\uD61C\uCD08\uC758 \uC5EC\uD589\uB85C\uAC00 \uC9C0\uB3C4\uC5D0 \uADF8\uB824\uC84C\uC2B5\uB2C8\uB2E4. \uB9C8\uC9C0\uB9C9 \uBAA9\uC801\uC9C0\uB294 \uC0B0\uB465\uBC18\uB3C4\uC758 \uC801\uC0B0\uBC95\uD654\uC6D0\uC785\uB2C8\uB2E4. \uBC14\uB2E4 \uCABD\uC73C\uB85C \uAE30\uC218\uB97C \uB3CC\uB824 \uC8FC\uC138\uC694."},{id:"js",name:"\uC0B0\uB465 \uC801\uC0B0\uBC95\uD654\uC6D0",city:"\uC801\uC0B0",go:"\uBE5B\uAE30\uB465\uC774 \uC120 \uC0B0\uB465\uBC18\uB3C4\uC758 \uC801\uC0B0\uC73C\uB85C \uB0A0\uC544\uAC00\uC138\uC694",walk:"\uC801\uC0B0\uBC95\uD654\uC6D0 \uB9C8\uB2F9\uC758 \uBE5B\uAE30\uB465\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",era:"\uB2F9\uC758 \uC0B0\uB465\uBC18\uB3C4",eraSub:"\uC5D4\uB2CC\uC774 \uC801\uC0B0\uBC95\uD654\uC6D0\uC5D0 \uBA38\uBB3C\uB358 \uB54C",npc:"\uC5D4\uB2CC",after:["dh"],greet:["\uB098\uB294 \uC77C\uBCF8\uC758 \uC2B9\uB824 \uC5D4\uB2CC\uC774\uC624. \uACAC\uB2F9\uC0AC\uB97C \uB530\uB77C \uB2F9\uC5D0 \uAC74\uB108\uC640 \uC5F4 \uD574 \uAC00\uAE4C\uC774 \uC218\uD589\uD558\uC600\uACE0, \uC624\uB300\uC0B0\uB3C4 \uC21C\uB840\uD558\uC600\uC18C.","\uC774 \uC808\uC740 \uC2E0\uB77C \uC0AC\uB78C \uC7A5\uBCF4\uACE0\uAC00 \uC138\uC6B4 \uC801\uC0B0\uBC95\uD654\uC6D0\uC774\uC624. \uB098\uB294 \uC774\uACF3\uC5D0 \uBA38\uBB3C\uB800\uC18C.","\uC774\uC81C \uC77C\uBCF8\uC73C\uB85C \uB3CC\uC544\uAC00\uC57C \uD558\uC624. \uD3EC\uAD6C\uC5D0 \uBC30\uAC00 \uC138 \uCC99 \uC788\uAD6C\uB824. \uC774 \uC808\uC744 \uC138\uC6B4 \uC774\uAC00 \uC5B4\uB290 \uB098\uB77C \uC0AC\uB78C\uC774\uC5C8\uB294\uC9C0 \uB5A0\uC62C\uB824, \uB0B4\uAC00 \uD0C8 \uBC30\uB97C \uACE8\uB77C \uC8FC\uC2DC\uC624."],quest:{type:"fetch",hint:"\uC5D4\uB2CC\uC774 \uD0C0\uACE0 \uB3CC\uC544\uAC08 \uBC30 \uC55E\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694",opts:[{id:"tang",label:"\uB2F9 \uAD00\uCCAD\uC758 \uBC30",no:"\uADF8 \uBC30\uB294 \uB2F9\uC758 \uAD00\uCCAD \uBC30\uB77C \uB098\uB97C \uC77C\uBCF8\uAE4C\uC9C0 \uD0DC\uC6CC \uC8FC\uC9C0 \uC54A\uB294\uB2E4\uC624. \uC774 \uC808\uC744 \uC138\uC6B4 \uC774\uAC00 \uB204\uAD6C\uC600\uB294\uC9C0 \uB5A0\uC62C\uB824 \uBCF4\uC2DC\uC624."},{id:"small",label:"\uACE0\uAE30\uC7A1\uC774 \uCABD\uBC30",no:"\uADF8 \uC791\uC740 \uBC30\uB85C\uB294 \uD070 \uBC14\uB2E4\uB97C \uAC74\uB110 \uC218 \uC5C6\uC18C. \uBC14\uB2E4\uB97C \uC624\uAC00\uBA70 \uB098\uB97C \uB3C4\uC640\uC900 \uC0AC\uB78C\uB4E4\uC758 \uBC30\uB97C \uCC3E\uC544 \uC8FC\uC2DC\uC624."},{id:"silla",label:"\uC2E0\uB77C\uC778\uC758 \uBC30",ok:!0}]},yes:["\uADF8\uB807\uC18C, \uC2E0\uB77C\uC778\uC758 \uBC30\uC694! \uB098\uB294 \uADC0\uAD6D\uD560 \uB54C\uC5D0\uB3C4 \uC2E0\uB77C\uC778\uC758 \uBC30\uB97C \uC774\uC6A9\uD558\uC600\uC18C.","\uC774 \uAD6C\uBC95 \uC5EC\uD589\uC740 \u300E\uC785\uB2F9\uAD6C\uBC95\uC21C\uB840\uD589\uAE30\u300F\uC5D0 \uC801\uC5B4 \uB450\uC5C8\uC18C. \uB098\uB97C \uB3C4\uC640\uC900 \uC7A5\uBCF4\uACE0 \uB4F1 \uC2E0\uB77C \uC0AC\uB78C\uB4E4 \uC774\uC57C\uAE30\uB3C4 \uB2F4\uC558\uB2E4\uC624.","\uC77C\uBCF8\uC5D0 \uB3CC\uC544\uAC00\uBA74 \uC774 \uC801\uC0B0\uBC95\uD654\uC6D0\uC758 \uC774\uB984\uC744 \uB534 \uC808\uC744 \uC138\uC6B0\uACE0 \uC2F6\uC18C. \uB0B4\uAC00 \uBABB \uC774\uB8E8\uBA74 \uC720\uC5B8\uC73C\uB85C\uB77C\uB3C4 \uB0A8\uAE38 \uAC83\uC774\uC624. \uC7A5\uBCF4\uACE0\uC640 \uB9FA\uC740 \uC778\uC5F0\uC744 \uC78A\uC9C0 \uC54A\uC73C\uB824\uB294 \uAC83\uC774\uC624."],card:{icon:"ennin",t:"\uC5D4\uB2CC",s:"\uC77C\uBCF8\uC758 \uC2B9\uB824. \uACAC\uB2F9\uC0AC\uB97C \uB530\uB77C \uB2F9\uC5D0 \uAC00\uC11C \uC57D 10\uB144\uAC04 \uC218\uD589\uD558\uACE0 \uC911\uAD6D\uC758 \uC624\uB300\uC0B0\uC744 \uC21C\uB840\uD558\uC600\uB2E4. \uC7A5\uBCF4\uACE0\uAC00 \uC138\uC6B4 \uC801\uC0B0\uBC95\uD654\uC6D0\uC5D0 \uBA38\uBB3C\uB800\uACE0 \uC2E0\uB77C\uC778\uC758 \uBC30\uB85C \uADC0\uAD6D\uD558\uC600\uB2E4. \u300E\uC785\uB2F9\uAD6C\uBC95\uC21C\uB840\uD589\uAE30\u300F\uC5D0 \uC7A5\uBCF4\uACE0 \uB4F1 \uC2E0\uB77C\uC778\uC5D0 \uB300\uD55C \uB0B4\uC6A9\uC774 \uB2F4\uACA8 \uC788\uB2E4. \uADF8\uC758 \uC720\uC5B8\uC5D0 \uB530\uB77C \uC644\uC131\uB41C \uAD50\uD1A0\uC758 \uC801\uC0B0\uC120\uC6D0\uC740 \uC801\uC0B0\uBC95\uD654\uC6D0\uC5D0\uC11C \uC774\uB984\uC774 \uC720\uB798\uD558\uC600\uB2E4.",kw:"\u300E\uC785\uB2F9\uAD6C\uBC95\uC21C\uB840\uD589\uAE30\u300F\uC640 \uC7A5\uBCF4\uACE0"},back:"\uC5D4\uB2CC\uC758 \uC5EC\uD589\uB85C\uAE4C\uC9C0, \uC2B9\uB824\uB4E4\uC758 \uAE38\uC774 \uBAA8\uB450 \uC9C0\uB3C4\uC5D0 \uADF8\uB824\uC84C\uC2B5\uB2C8\uB2E4."}],final:{go:"\uB124 \uC2B9\uB824\uC758 \uAE38\uC774 \uC9C0\uB3C4\uC5D0 \uBAA8\uB450 \uADF8\uB824\uC84C\uC5B4\uC694",title:"\uC5EC\uD589\uB85C \uC9C0\uB3C4 \uC644\uC131",lead:"\uAD6D\uACBD\uC744 \uCD08\uC6D4\uD55C \uC2B9\uB824\uB4E4\uC758 \uBC1C\uC790\uCDE8",stem:"\uC2B9\uB824\uB4E4\uC740",ask:"\uB124 \uC2B9\uB824\uAC00 \uD55C \uC77C\uC744 \uB5A0\uC62C\uB824, \uD55C \uBB38\uC7A5\uC73C\uB85C \uC815\uB9AC\uD574 \uBCF4\uC138\uC694.",placeholder:"\uC608) \uAD6D\uACBD\uC744 \uB118\uC5B4 \u2026 \uD558\uC5EC \uB3D9\uC544\uC2DC\uC544\uC758 \uBD88\uAD50\uBB38\uD654\uB97C \u2026",kws:["\uAD6D\uACBD|\uAD6D\uACBD","\uAD50\uB958|\uAD50\uB958","\uBD88\uAD50|\uBD88\uAD50","\uC5EC\uD589|\uC5EC\uD589","\uBC88\uC5ED|\uBC88\uC5ED","\uC21C\uB840|\uC21C\uB840","\uAD6C\uBC95|\uAD6C\uBC95","\uBD88\uACBD|\uBD88\uACBD","\uADF9\uB77D|\uADF9\uB77D","\uB300\uB2F9\uC11C\uC5ED\uAE30|\uB300\uB2F9\uC11C\uC5ED\uAE30","\uB300\uC548\uD0D1|\uB300\uC548\uD0D1","\uC655\uC624\uCC9C\uCD95\uAD6D\uC804|\uC655\uC624\uCC9C\uCD95\uAD6D\uC804","\uC785\uB2F9\uAD6C\uBC95\uC21C\uB840\uD589\uAE30|\uC785\uB2F9\uAD6C\uBC95\uC21C\uB840\uD589\uAE30","\uC7A5\uBCF4\uACE0|\uC7A5\uBCF4\uACE0","\uC2E0\uB77C|\uC2E0\uB77C","\uC778\uB3C4|\uC778\uB3C4"],need:2,note:"\uC2B9\uB824\uB4E4\uC774 \uBD88\uAD50 \uACF5\uBD80\uC640 \uC218\uD589\uC744 \uC704\uD574 \uAD6C\uBC95 \uC5EC\uD589\uC744 \uB5A0\uB098 \uAD50\uB958\uD558\uBA74\uC11C \uB3D9\uC544\uC2DC\uC544\uC758 \uBD88\uAD50\uBB38\uD654\uB294 \uB354\uC6B1 \uBC1C\uC804\uD560 \uC218 \uC788\uC5C8\uB2E4.",say:[{who:"\uAE30\uC7A5",text:"\uAD6D\uACBD\uC744 \uB118\uC740 \uC2B9\uB824\uB4E4\uC758 \uAE38, \uC798 \uB530\uB77C\uC624\uC168\uC2B5\uB2C8\uB2E4. \uC774\uC81C \uCC29\uB959\uD558\uACA0\uC2B5\uB2C8\uB2E4. \uD568\uAED8\uD574 \uC8FC\uC154\uC11C \uACE0\uB9D9\uC2B5\uB2C8\uB2E4."}]}},ln=(i,t)=>[(i-98)*3,-(t-28)*3.4],qh=[[40,64],[150,64],[150,60],[141,53],[140,48],[135,43.5],[132,43],[130,42.5],[129.6,41],[127.5,39.8],[129.3,37],[129.4,35.3],[128,34.8],[126.3,34.5],[126.5,36.5],[126.7,37.7],[125,38],[125.2,39.5],[124.3,39.9],[121.6,38.9],[122,40.5],[121,40.8],[119,39.2],[117.7,38.8],[118.9,37.5],[120.8,37.8],[122.5,37.2],[120.5,36],[119.3,35],[120.8,32.6],[121.9,31.2],[121.8,29.5],[121,28],[119.6,25.5],[118,24.4],[116.5,23],[114.2,22.3],[113,22],[110.5,21.3],[110,20.3],[109.5,21.6],[108,21.6],[106.7,20.7],[105.8,19],[107.5,16.5],[109.2,13.5],[109,11.5],[107,10.4],[105,8.7],[104.8,10.2],[103,11],[102.3,12.3],[100.9,13.4],[100,12.5],[99.2,10],[100.3,8],[101.3,6.8],[103.4,4.5],[104.2,1.4],[103.4,1.4],[101.3,2.8],[100.4,5.5],[98.3,8],[98.6,11],[97.7,15],[97,16.8],[95.4,15.8],[94.3,16],[94.3,18.5],[92.3,21],[91.8,22.5],[90.5,22],[88.8,21.6],[87,21.5],[86.5,20],[85,19.5],[82.3,16.7],[80.2,15.5],[80.3,13],[79.8,10.3],[79,9.3],[77.5,8.1],[76.3,9.9],[74.8,13],[73.5,16],[72.8,19],[72.7,21.5],[70.5,20.8],[69,22.2],[70.3,23],[67.5,24],[66.7,25.3],[64,25.3],[61.5,25.1],[58,25.6],[56.5,27],[52,27.4],[48,30],[40,30]],Yh=[[[130.2,33.3],[131,34],[132.5,34.3],[135,34.6],[136.8,34.6],[138.8,35],[140.8,35.6],[141.5,38.3],[141.4,41.3],[140,40.6],[139.6,38.3],[137.2,37],[136,35.8],[133,35.5],[131.2,34.5],[130.9,32.8],[131.5,31.4],[130.3,31.3]],[[140.3,41.6],[141.8,42.5],[144.3,43.2],[145,44.2],[142,45.4],[141.4,43.3]],[[120.2,22.8],[121.5,25.2],[121.9,24.6],[120.9,22]],[[108.7,19.2],[110.6,20],[110.9,19],[109.5,18.2]],[[79.9,9.6],[81.8,7.6],[81,6.1],[80,6.3]],[[95.3,5.6],[98.5,3.6],[103.5,-1],[106,-3.5],[105.5,-5.8],[102,-4.5],[98.7,.5]],[[109,1.5],[111.5,2],[113.5,4],[116.8,7],[119,5.2],[117.8,1],[116.5,-3.6],[114.5,-4],[110.2,-2.8],[109,-.2]],[[105.5,-6.5],[108.5,-6.5],[112,-6.8],[114.5,-7.6],[114.3,-8.6],[108,-7.8],[105.5,-7]],[[120.4,18.4],[122.2,18.4],[122,14.2],[124,12.6],[126.3,8.5],[125.5,6],[122.2,7],[123.5,10.5],[120.7,13.8]],[[142,46],[143.5,49.5],[143,52],[142,52]]],$h={kz:[83,41.7],xa:[108.9,34.3],dh:[94.7,40.1],js:[122.4,36.95],gs:[129.2,35.8],nal:[85.4,25.1],gz:[113.3,23.1],dz:[130.5,33.5],sm:[67,39.7],ks:[76,39.5],yz:[119.4,32.4],wt:[113.6,39],tp:[89.2,42.9]},ga={kz:{color:15114778,pts:[[83,41.7],[89,41.2],[94.7,40.1],[100.5,38.9],[104,36.2],[108.9,34.3]]},xa:{color:1287034,pts:[[108.9,34.3],[103,37],[94.7,40.1],[89.2,42.9],[83,41.7],[78,42.4],[71.5,42.8],[67,39.7],[66.9,36.8],[69.2,34.5],[72,34],[75.5,31.3],[77.7,27.5],[81,26.5],[85.4,25.1],[87.5,23],[85.8,20],[81,16.5],[79.5,11.5],[76,13.5],[74,18],[73,22],[69,25],[69,29.5],[70.5,33.2],[72.5,36.8],[76,39.5],[80,37.1],[86,38.2],[94.7,40.1],[102,37.5],[108.9,34.3]]},dh:{color:10178485,pts:[[129.2,35.8],[127.6,34.2],[125.2,32.2],[122.8,29.2],[120.6,25.6],[117.4,22.9],[113.3,23.1],[112.5,17],[110,10],[105.5,4.5],[104.5,1],[101,2.5],[97,6.5],[93,12],[90,18],[88.3,22],[85.4,25.1],[81.5,26.5],[77.7,27.5],[75.5,31.3],[72,34],[66.9,36.8],[60.5,36.3],[63,37.8],[67,39.7],[72,39.2],[76,39.5],[83,41.7],[89,41.8],[94.7,40.1],[102,38],[108.9,34.3]]},js:{color:3496128,pts:[[130.5,33.5],[126.5,33.2],[122.5,32.6],[119.4,32.4],[119.8,34.6],[122.4,36.95],[119,37.4],[116.5,38.2],[113.6,39],[112,37],[108.9,34.3],[112.4,34.7],[115.5,34.5],[118.5,35.5],[122.4,36.95],[125.8,35.4],[128.2,34.2],[130.5,33.5]]}},Qh={kz:"\uCFE0\uCC98\uC5D0\uC11C \uC7A5\uC548\uC73C\uB85C(\uCFE0\uB9C8\uB77C\uC9C0\uBC14)",xa:"\uD604\uC7A5\uC758 \uC5EC\uD589\uB85C(7\uC138\uAE30)",dh:"\uD61C\uCD08\uC758 \uC5EC\uD589\uB85C(8\uC138\uAE30)",js:"\uC5D4\uB2CC\uC758 \uC5EC\uD589\uB85C(9\uC138\uAE30)"},tu={kz:"#e6a21a",xa:"#13a37a",dh:"#9b4fb5",js:"#3558c0"};function Zh(i,t,e){let n=new Fs;i.forEach((a,o)=>{let[c,l]=ln(a[0],a[1]);o?n.lineTo(c,-l):n.moveTo(c,-l)});let s=new Jr(n);s.rotateX(-Math.PI/2);let r=new Rt(s,Se(t));return r.position.y=e,r}function eu(){let i=new Lt,t=new Lt;i.add(t);let e=Et(.55,.75,5.2,16185074,0,0,0,10);e.rotation.x=Math.PI/2,e.position.set(0,0,0),t.add(e);let n=oa(.55,1.1,14239803,0,0,0,10);n.rotation.x=Math.PI/2,n.position.set(0,0,3.1),t.add(n),t.add(X(tt(8.4,.16,1.5,16185074),0,-.2,.5),X(tt(8.4,.17,.4,14239803),0,-.2,.2)),t.add(X(tt(3,.14,1,16185074),0,0,-2.2),X(tt(.16,1.3,1.1,14239803),0,0,-2.2),X(tt(.9,.5,1.2,8369881),0,.42,1.1));let s=$t(tt(2.6,.2,.08,3355443),tt(.2,2.6,.08,3355443,0,-1.3,0));s.position.set(0,0,3.7),s.userData.axis="z",s.userData.rate=30,t.add(s);let r=vn(2.6,0,0,0,0);return r.material=Se(0,{transparent:!0,opacity:.18,depthWrite:!1}),r.position.y=-6.4,i.add(r),i.userData.prop=s,t.scale.setScalar(1.25),i}function nu(){let i=new Lt,t=[],e=[];i.add(ue(700,500,7320790,5,30,-.4)),i.add(Zh(qh,15129792,0));for(let g of Yh)i.add(Zh(g,15129792,0));let n=(g,_,m,p,y,x,v=.04)=>{let[P,T]=ln(g,_);i.add(vn(m,x,P,T,v,p,y,14))};n(113,29,22,1.5,1,12178586),n(104,24,14,1.3,1,11127948),n(82,23,15,1.4,.9,12178586),n(127.5,37,4.5,.8,1.5,11127948),n(100,16,9,.9,1.3,11127948),n(118,43,16,1.6,.8,13622431),n(78.5,15,7,.8,1.4,12178586),n(83,39,9,2.3,.75,15784086,.06),n(103,42.5,8,2.4,.8,15324314,.06),n(62,41,8,1.4,1,15587744,.06),n(88,33,11,2.2,.9,13945012,.06);let s=[],r=Mn(5),a=(g,_,m,p,y)=>{for(let x=0;x<m;x++){let v=x/(m-1),P=g[0]+(_[0]-g[0])*v+(r()-.5)*y,T=g[1]+(_[1]-g[1])*v+(r()-.5)*y*.6,[R,U]=ln(P,T),J=p*(.6+r()*.7);s.push([R,J/2,U,J*.85,J,J*.85,r()*3])}};a([74,34.5],[95,28],26,4.2,1.6),a([72,37],[75.5,39.5],9,4.6,2.2),a([72,42],[90,43.5],16,3.4,1.2),a([78,36.2],[96,36.6],14,3,1.2),a([96,31],[103,27],8,2.6,2),i.add(yn("k5",()=>new Ai(1,1,5),10459788,s)),i.add(yn("k5",()=>new Ai(1,1,5),16777215,s.filter(g=>g[4]>3.4).map(g=>[g[0],g[4]*.86,g[2],g[3]*.3,g[4]*.3,g[5]*.3,g[6]])));let o=[],c=(g,_,m)=>{let[p,y]=ln(...$h[g]);return i.add(Et(m?1.1:.7,m?1.1:.7,.5,m?14239803:16777215,p,0,y,10)),i.add(Et(m?.6:.4,m?.6:.4,.62,m?16777215:5592405,p,0,y,10)),o.push([_,p,y,1.6,m]),[p,y]},l={};for(let[g,_]of[["kz","\uCFE0\uCC98"],["xa","\uC7A5\uC548(\uC2DC\uC548)"],["dh","\uB454\uD669"],["js","\uC801\uC0B0"]]){let[m,p]=c(g,_,!0);l[g]={x:m,z:p},t.push({id:g,x:m,z:p,r:5.5,off:!0})}for(let[g,_]of[["gs","\uAE08\uC131(\uACBD\uC8FC)"],["nal","\uB0A0\uB780\uB2E4 \uC0AC\uC6D0"],["gz","\uAD11\uC800\uC6B0"],["dz","\uB2E4\uC790\uC774\uD6C4"],["sm","\uC0AC\uB9C8\uB974\uCE78\uD2B8"],["ks","\uCE74\uC288\uAC00\uB974"],["yz","\uC591\uC800\uC6B0"],["wt","\uC624\uB300\uC0B0"]])c(g,_,!1);let h={};for(let g in ga){let _=ga[g],m=_.pts.map(x=>{let[v,P]=ln(x[0],x[1]);return new N(v,.9,P)}),p=new Ns(m,!1,"catmullrom",.35),y=new Rt(new Kr(p,m.length*10,.7,5,!1),new ke({color:_.color}));y.visible=!1,y.geometry.setDrawRange(0,0),y.userData.count=y.geometry.index.count,y.userData.keep=!0,i.add(y),h[g]=y}We(i);let[u,d]=ln(...$h.gs),f={minx:ln(57,0)[0],maxx:ln(143,0)[0],minz:ln(0,50)[1],maxz:ln(0,-6)[1]};return{root:i,zones:t,spin:e,people:[],colliders:[],mode:"fly",alt:7,bounds:f,start:{x:u,z:d,yaw:-Math.PI/2},env:{sky:13625847,sun:16777215,hemi:16777215,near:120,far:420},names:o,sitesAt:l,routes:h,mini:{bounds:f,land:[qh,...Yh].map(g=>g.map(_=>ln(_[0],_[1]))),cities:Object.keys(l).map(g=>[g,l[g].x,l[g].z]),routePts:Object.fromEntries(Object.keys(ga).map(g=>[g,ga[g].pts.map(_=>ln(_[0],_[1]))]))}}}var iu=14468498,yx=13480058,su=14209732,li={bald:!0,robe:!0,skin:14264188},hn=[{top:15231580,bottom:3885670,hat:"cap",hatColor:16777215},{top:5742803,bottom:3092271},{top:15910987,bottom:5925754,hat:"cap",hatColor:3108789},{top:8176762,bottom:15327951}];function _a(i,t,e,n){let s=new Lt,r=new Lt,a=new Lt,o=new Lt;s.add(ue(400,400,i,0,0,0),r,a,o),a.visible=!1,o.visible=!1;let c={root:s,people:[],colliders:[],zones:[],spin:[],mode:"walk",bounds:e,start:n,env:t,ENV_NOW:t,names:[],site:{now:r,past:a,solved:o,items:[]}};return c.P=(l,h,u,d,f,g)=>{let _=Xs(l);return X(_,h,0,u,d),f&&(_.userData.person.mode=f),c.people.push(_),(g||s).add(_),_},c.col=(l,h,u)=>c.colliders.push({x:l,z:h,r:u}),c}function ru(i,t,e,n,s=!0){let r=Mn(11);for(let a=-5;a<=5;a++){let o=13+r()*6,c=8+r()*4;t.add(tt(9.4,o,c,a%2?n:12887406,a*9,0,e-c/2+r()*2))}if(s)for(let a=-4;a<=4;a++)for(let o=0;o<2;o++)(a+o)%3!==0&&t.add(tt(2.2,2.6,.5,4864812,a*8+(o?2:-1),1.2+o*5.2,e+1.2));for(let a=-5;a<=5;a++)i.col(a*9,e-2,6.5)}function vx(i=3816762){let t=$t(oi(2.4,1.6,9078140),Et(1.5,1.1,.5,i,0,1.6,0,10),Et(1.2,1.5,.35,i,0,2.1,0,10));return t.add(tt(1.5,.6,1.3,i,0,2.45,.1),Et(.5,.62,1.4,i,0,3,-.1,8),Ie(.42,i,0,4.8,.05,8,6),tt(.3,.9,.3,i,.5,3.4,.4),tt(.3,1.2,.3,i,-.6,3,.1)),t}function Mx(i=4867392){return $t(oi(2.6,2.2,10130828),Et(.62,.9,3.4,i,0,2.2,0,8),Ie(.5,i,0,6.1,0,8,6),tt(.3,1.6,.3,i,.8,3.6,.2),tt(.3,1.6,.3,i,-.8,3.6,.2),Et(.07,.07,5,i,1,2.2,.4,5))}function Jh(i=!0){let t=$t(tt(2.2,.55,1,8014380));if(i){t.add(tt(1.4,.04,.6,15853256,0,.55,0));let e=Et(.08,.08,.7,9067062,0,0,0,6);e.rotation.x=Math.PI/2,e.position.set(.72,.62,0),t.add(e)}return t}function Kh(){let i=$t(tt(3,3,.7,7292202));for(let t=0;t<3;t++)for(let e=0;e<6;e++){let n=Et(.14,.14,.6,[15853256,14864288,14268810][(e+t)%3],0,0,0,6);n.rotation.x=Math.PI/2,n.position.set(-1.2+e*.48,.55+t*.95,.15),i.add(n)}return i}function qs(i=13214314){return $t(tt(.9,1,2.2,i,0,1.3,0),Ie(.5,i,0,2.55,-.3,6,5),Ie(.45,i,0,2.5,.5,6,5),tt(.35,1.5,.4,i,0,2,1.4),tt(.4,.4,.8,i,0,3.4,1.7),tt(.2,1.3,.2,i,-.3,0,.9),tt(.2,1.3,.2,i,.3,0,.9),tt(.2,1.3,.2,i,-.3,0,-.9),tt(.2,1.3,.2,i,.3,0,-.9),tt(1.1,.5,.9,11875628,0,2.2,.1))}function bx(i){let t=i==="tang"?10104613:i==="silla"?9067062:8022613,e=i==="small"?4.5:11,n=i==="small"?1.6:3.6,s=$t(tt(n,1.2,e,t,0,0,0),tt(n*.7,1,1.6,t,0,.5,e/2+.4),tt(n*.8,.9,1.2,t,0,.4,-e/2-.3),tt(n+.3,.2,e,5914672,0,1.2,0));return i==="silla"&&s.add(Et(.16,.2,8,5914672,0,1.2,.5,6),tt(4.6,5,.12,15985880,0,3.4,.5),tt(3.4,3.6,.12,15985880,0,2.6,-3),Et(.12,.14,5.4,5914672,0,1.2,-3,6),tt(1.2,.7,.06,3104666,.7,9.1,.5)),i==="tang"&&s.add(tt(n*.9,1.8,3.2,14266939,0,1.4,-1.5),tt(n+.4,.3,3.8,3818840,0,3.2,-1.5),Et(.14,.16,6,5914672,0,1.2,2.5,6),tt(1.6,2.4,.06,14266939,.9,5,2.5)),i==="small"&&s.add(tt(.1,.1,3.4,5914672,1.1,1.2,0)),s}function Sx(){let i=_a(iu,{sky:12574965,sun:16777215,hemi:16777215,near:80,far:260},{minx:-40,maxx:40,minz:-6,maxz:42},{x:0,z:34,yaw:Math.PI}),t=i.site;i.ENV_PAST={sky:15980454,sun:16767392,hemi:16773330,near:60,far:220},ru(i,t.now,-12,yx),t.now.add(X(vx(),0,0,0),ue(8,34,13350025,0,20,.03),X(an(`\uD0A4\uC9C8 \uC11D\uAD74
\uCFE0\uB9C8\uB77C\uC9C0\uBC14 \uB3D9\uC0C1`),6,0,7,-.4),X(on(),-8,0,12,.3)),t.now.add(De([[-14,4,1.3],[-18,9,1.1],[14,3,1.2],[19,8,1.4],[-24,16],[25,18,1.2],[-10,26],[12,28,1.1],[-30,30,1.2],[30,32]],"poplar")),i.P(hn[0],7,12,-2.4,"idle",t.now),i.P(hn[1],8.4,12.8,-2.1,"idle",t.now),i.P(hn[3],-9,16,2.2,"idle",t.now),i.col(0,0,2.6),t.past.add(ue(60,46,13352870,0,16,.02),X(jt(22,8,4.6,{wall:15327177,roof:3818840,post:11875628}),0,0,-8),X(jt(8,6,3.2,{wall:15327177,roof:3818840,post:11875628}),-24,0,8,Math.PI/2),X(jt(8,6,3.2,{wall:15327177,roof:3818840,post:11875628}),24,0,8,-Math.PI/2)),t.past.add(X(Kh(),-8,0,-1.5),X(Kh(),8,0,-1.5),X(ge(14266939,6),-13,0,2),X(ge(14266939,6),13,0,2));for(let[e,n]of[[-7,6],[7,6],[-9,12],[9,12]])t.past.add(X(Jh(),e,0,n,e<0?.3:-.3));t.past.add(X(Jh(),0,0,4.4)),t.past.add(De([[-18,20,1.1],[18,22,1.2],[-26,30],[27,30]],"leaf"));for(let[e,n,s]of[[-7,4.8,8022613],[7,4.8,9067062],[-9,10.8,8022613],[9,10.8,7298890]])i.P(Object.assign({},li,{top:s}),e,n,0,"work",t.past);return t.npc=i.P(Object.assign({},li,{top:9059114,sash:14266939,skin:13211244,h:1.8}),0,3,0,"idle",t.past),t.npcAt=[1.4,7.6],t.solved.add(X(hc("\u6975\u6A02"),-4.2,0,6.2,.35),X(hc("\u5730\u7344",1.4,3),5.6,0,5.6,-.4)),t.zone={id:"kz",x:0,z:9,r:6},i.zones.push(t.zone),i.names=[["\uCFE0\uB9C8\uB77C\uC9C0\uBC14 \uB3D9\uC0C1",0,0,6.5],["\uD0A4\uC9C8 \uC11D\uAD74",-18,-10,14]],t.pastNames=[["\uBC88\uC5ED\uD558\uB294 \uBC29",0,-8,9]],i}function wx(){let i=_a(12568488,{sky:12574965,sun:16777215,hemi:16777215,near:80,far:260},{minx:-40,maxx:40,minz:-4,maxz:46},{x:0,z:38,yaw:Math.PI}),t=i.site;i.ENV_PAST={sky:16113072,sun:16768166,hemi:16773330,near:60,far:220},e(i);function e(l){l.root.add(ue(26,56,su,0,18,.02))}t.now.add(X(lc(7,10),0,0,-16),X(Mx(),0,0,6)),t.now.add(X(an(`\uB300\uC548\uD0D1
\uD604\uC7A5 \uBC95\uC0AC \uB3D9\uC0C1`),7,0,14,-.4),X(Rn(),-11,0,20),X(Rn(),11,0,20),X(on(),-9,0,28,.2),X(on(),9,0,28,-.2)),t.now.add(De([[-16,2,1.2],[16,2,1.2],[-18,14],[18,14],[-18,26,1.1],[18,26,1.1],[-18,38],[18,38]],"leaf"));for(let l=0;l<5;l++)t.now.add(X(Ni(8,8+l%3*5,8,[14998992,13883871,15325123][l%3]),-44+l*3,0,-20+l*13)),t.now.add(X(Ni(8,9+l%2*6,8,[13883871,14998992][l%2]),44-l*3,0,-20+l*13));i.P(hn[2],8,18,-2.5,"idle",t.now),i.P(hn[0],9.4,19,-2.2,"idle",t.now),i.P(hn[1],-8,22,2.4,"idle",t.now);let n={x:0,z:-16,r:8},s={x:0,z:6,r:2.6};i.colliders.push(n,s),t.cStatue=s,t.past.add(tt(15,1.2,15,12036495,0,0,-16),X(ge(11875628,6),-9,0,-6),X(ge(11875628,6),9,0,-6));let r={wall:15327177,roof:3818840,post:11875628};t.past.add(X(jt(10,6,3.4,r),-26,0,4,Math.PI/2),X(jt(10,6,3.4,r),26,0,4,-Math.PI/2),X(jt(8,5,3,r),-26,0,24,Math.PI/2),X(jt(8,5,3,r),26,0,24,-Math.PI/2)),t.past.add(De([[-16,12,1.1],[16,12,1.1],[-17,34],[17,34]],"leaf"),X(qs(),-15,0,30,.8),X(qs(12096350),16,0,31,-.9)),i.P(Object.assign({},li,{top:8022613}),-6,12,.6,"idle",t.past),i.P(Object.assign({},li,{top:7298890}),6.4,12.4,-.6,"idle",t.past),i.P({top:3829413,robe:!0,hat:"tang"},13,20,-1.3,"idle",t.past);let a=$t(tt(2.2,.9,1.5,9067062),tt(1.2,.3,.8,15853256,-.35,.9,0),tt(1.1,.3,.75,14864288,-.35,1.2,0),Et(.2,.3,.5,14858555,.65,.9,0,8),Ie(.2,14858555,.65,1.6,0,6,5)),o=$t(tt(2.2,.9,1.5,9067062));for(let l=0;l<4;l++){let h=Et(.22,.22,1.3,[12725098,4165584,15114778,5809500][l],0,0,0,8);h.rotation.x=Math.PI/2,h.position.set(-.75+l*.5,1.12,0),o.add(h)}let c=$t(Ie(.7,13482378,-.5,.55,0,7,5),Ie(.75,12889466,.5,.6,.1,7,5),Ie(.6,14075031,0,1.3,0,7,5));for(let[l,h,u,d]of[["silk",o,-12,26],["sutra",a,0,30],["sack",c,12,26]])X(h,u,0,d),h.userData.keep=!0,t.past.add(h),t.items.push({id:l,obj:h,x:u,z:d,hideOnOk:l==="sutra"});return t.npc=i.P(Object.assign({},li,{top:7035461,sash:9059114,h:1.8}),0,10,0,"idle",t.past),t.npcAt=[1.2,15.6],t.solved.add(X(lc(7,10),0,0,-16)),t.zone={id:"xa",x:0,z:17,r:6},i.zones.push(t.zone),i.names=[["\uB300\uC548\uD0D1",0,-16,22],["\uD604\uC7A5 \uBC95\uC0AC \uB3D9\uC0C1",0,6,8]],t.pastNames=[["\uD0D1\uC744 \uC138\uC6B8 \uBE48 \uD130",0,-16,3]],t.solvedNames=[["\uB300\uC548\uD0D1",0,-16,22]],t.offInPast=[s,n],i}function Ex(){let i=_a(iu,{sky:12968691,sun:16777215,hemi:16777215,near:80,far:260},{minx:-40,maxx:40,minz:-4,maxz:44},{x:0,z:36,yaw:Math.PI}),t=i.site;i.ENV_PAST={sky:15911311,sun:16765594,hemi:16771524,near:60,far:220},ru(i,i.root,-12,13215084);for(let[n,s,r]of[[-30,30,9],[32,34,10],[-34,12,7],[36,12,8]])i.root.add(Le(r,r*.35,r,14929048,n,s));for(let n=0;n<7;n++){let s=9-n*.75;t.now.add(tt(s,1.7,2.2,11024428,0,n*2.3,-9.6)),t.now.add(tt(s+1.4,.3,3.2,4015184,0,n*2.3+1.7,-9.4))}t.now.add(tt(2,2.6,.3,3811872,0,0,-8.4)),t.now.add(X(an("\uB454\uD669 \uB9C9\uACE0\uAD74"),6,0,8,-.4),X(on(),-8,0,14,.3),ue(7,36,13350025,0,20,.03)),t.now.add(De([[-12,2,1.3],[12,2,1.3],[-20,8],[20,8],[-14,22,1.1],[15,24,1.2],[-24,34],[25,36]],"poplar")),i.P(hn[1],7,13,-2.4,"idle",t.now),i.P(hn[3],-8.4,18,2.2,"idle",t.now),i.P(hn[2],9,14,-2.6,"idle",t.now);let e=$t(tt(2.4,.9,1.2,8014380),tt(2,.05,.9,15853256,0,.9,0));for(let n of[-1.05,1.05]){let s=Et(.13,.13,1,9067062,0,0,0,6);s.rotation.x=Math.PI/2,s.position.set(n,1.02,0),e.add(s)}X(e,0,0,3),i.root.add(e),i.col(0,3,1.6),t.past.add(ue(5,38,15853256,0,23,.04));{let n=[],s=Mn(4);for(let r=0;r<60;r++)n.push([-1.8+r%5*.9,.06,6+Math.floor(r/5)*3+s(),.12,.02,1.6+s(),0]);t.past.add(yn("b",()=>new gn(1,1,1),3813416,n))}return t.past.add(X(qs(),-9,0,16,.5),X(qs(12096350),-12,0,21,.5),X(qs(13939322),-15,0,26,.5),X(ge(10178485,5),6,0,6),X(Cn(12,.6,12098154,6,3),12,0,20)),t.past.add(De([[-18,6,1.2],[18,6,1.2],[22,26]],"poplar")),i.P({top:9067062,bottom:5917242,hat:"band",beard:2761760,skin:13211244},-7.5,18,.5,"idle",t.past),i.P({top:3829413,robe:!0,hat:"band",hatColor:11875628,skin:13211244},-10.5,23.5,.5,"idle",t.past),t.npc=i.P(Object.assign({},li,{top:9407104,sash:5917242,hat:"straw",h:1.76}),1.5,6,0,"idle",t.past),t.npc.add(X(Et(.05,.05,2.1,7292202,0,0,0,5),.55,0,.1)),t.npcAt=[1.6,9.5],t.zone={id:"dh",x:0,z:8.5,r:5.5},i.zones.push(t.zone),i.names=[["\uB454\uD669 \uB9C9\uACE0\uAD74",0,-9,18],["\uB450\uB8E8\uB9C8\uB9AC",0,3,2.6]],t.pastNames=[["\u300E\uC655\uC624\uCC9C\uCD95\uAD6D\uC804\u300F",0,3,2.6]],i}function Tx(){let i=_a(10273399,{sky:12574965,sun:16777215,hemi:16777215,near:80,far:280},{minx:-40,maxx:40,minz:-6,maxz:38},{x:-20,z:24,yaw:2.2}),t=i.site;i.ENV_PAST={sky:16179122,sun:16768166,hemi:16773330,near:60,far:240},i.root.add(ue(400,180,5218244,0,130,.05),ue(400,5,15128488,0,38.5,.06)),i.root.add(Le(60,14,20,8368730,0,-40),De([[-30,-12,1.3],[-22,-14],[-12,-16,1.2],[14,-16],[24,-14,1.3],[32,-10],[-34,2],[34,4,1.1],[-36,14,1.2],[36,16]],"pine"));for(let r of[-14,0,14])i.root.add(tt(3,.5,9,9071173,r,0,39.5));let e={wall:11875628,roof:4015184,post:8006178};t.now.add(X(jt(14,7,4,e),0,0,-8),X(jt(7,5,3,e),-18,0,2,Math.PI/2),X(jt(7,5,3,e),18,0,2,-Math.PI/2)),t.now.add(X($t(oi(2,1.4,10130828),tt(1.3,4.2,.5,9407104,0,1.4,0),tt(1.7,.4,.7,7301728,0,5.6,0)),0,0,3)),t.now.add(ue(8,30,su,0,14,.03),X(an("\uC801\uC0B0\uBC95\uD654\uC6D0"),5,0,9,-.4),X(Rn(),-8,0,16),X(on(),9,0,18,-.3)),i.P(hn[0],6,12,-2.4,"idle",t.now),i.P(hn[2],-7,20,2.3,"idle",t.now),i.P(hn[1],-8.4,21,2,"idle",t.now);let n=[{x:0,z:-8,r:7},{x:-18,z:2,r:4.5},{x:18,z:2,r:4.5},{x:0,z:3,r:1.8}];i.colliders.push(...n),t.offInPast=[n[3]];let s={wall:15327177,roof:4869976,post:9067062};t.past.add(X(jt(14,7,4,s),0,0,-8),X(jt(7,5,3,s),-18,0,2,Math.PI/2),X(jt(7,5,3,s),18,0,2,-Math.PI/2),X(ai(),-28,0,22,.4),X(ai(4.4,3.6),28,0,24,-.4)),t.past.add(X(ge(3104666,6),-7,0,4),X(ge(3104666,6),7,0,4),ue(6,30,13350025,0,18,.03)),i.P({top:15854296,bottom:14275261,sash:3104666,topknot:!0},-6,12,.7,"idle",t.past),i.P({top:15854296,robe:!0,hat:"band"},-7.4,13.2,.9,"idle",t.past),i.P(Object.assign({},li,{top:8022613}),7,10,-.8,"idle",t.past),i.P({top:15327951,bottom:9075292,hat:"straw"},10,30,2.4,"work",t.past);for(let[r,a,o]of[["tang","tang",-14],["small","small",0],["silla","silla",14]]){let c=X(bx(a),o+4.2,0,44,0);c.userData.keep=!0,t.past.add(c),t.items.push({id:r,obj:c,x:o,z:36.2,r:3.2,labelAt:{x:o+4.2,y:a==="small"?3:10.5,z:44}})}return t.npc=i.P(Object.assign({},li,{top:4868693,sash:14266939,h:1.74}),0,6,0,"idle",t.past),t.npcAt=[-1.4,9.4],t.zone={id:"js",x:0,z:11,r:6},i.zones.push(t.zone),i.names=[["\uC801\uC0B0\uBC95\uD654\uC6D0",0,-8,9],["\uD3EC\uAD6C",0,38,2]],i}var xa=i=>()=>{let t=i(),e=t.site;return We(t.root,[e.now,e.past,e.solved]),We(e.now),We(e.past),We(e.solved),t},au={kz:xa(Sx),xa:xa(wx),dh:xa(Ex),js:xa(Tx)};var xc={gj:Vn,mk:jh},ou="eahist2";function cu(i){let t=i.window,e=t.document,n=A=>e.getElementById(A),s=i.renderer||new Ls({canvas:n("gl"),antialias:!0,powerPreference:"high-performance"}),r=new la({renderer:s,labelsEl:n("labels")}),a=new ua(e,t,{wait:A=>r.wait(A)}),o=i.reload||(()=>{try{t.location.reload()}catch(A){try{t.location.href=t.location.href}catch(E){}}}),c={eng:r,ui:a,save:{},stage:null,st:null,targets:[],zoneWait:null,itemWait:null,routesOn:{},running:!1},l=()=>{try{let A=t.localStorage.getItem(ou);if(A)return JSON.parse(A)}catch(A){}return{}},h=()=>{try{t.localStorage.setItem(ou,JSON.stringify(c.save))}catch(A){}};c.save=l();try{let A=t.claude&&t.claude.hot;A&&A.snapshot&&A.snapshot(()=>c.save)}catch(A){}let u=()=>{let A=t.innerWidth||800,E=t.innerHeight||450;r.resize(A,E,t.devicePixelRatio||1)};t.addEventListener("resize",u),u(),t.addEventListener("keydown",A=>{r.keys[A.code]=!0,/^Arrow/.test(A.code)&&A.preventDefault()}),t.addEventListener("keyup",A=>{r.keys[A.code]=!1}),t.addEventListener("blur",()=>{r.keys={}});{let A=n("joy"),E=n("joyK"),L=n("joyB"),D=null,V=0,$=0,nt=null,F=0,G=0,Y=54,q=W=>{if(W&&W.pointerId===nt){nt=null;return}W&&W.pointerId!==D||(D=null,r.joy.x=0,r.joy.y=0,L.classList.remove("on"))};t.addEventListener("blur",()=>{nt=null,q()}),A.addEventListener("pointerdown",W=>{if(a.skip&&!n("dlg").hidden){a.skip();return}if(W.clientX>(t.innerWidth||800)*.56&&r.player.mode==="walk"){if(nt===null){nt=W.pointerId,F=W.clientX,G=W.clientY;try{A.setPointerCapture(nt)}catch(ut){}}W.preventDefault();return}if(D===null){D=W.pointerId,V=W.clientX,$=W.clientY,L.style.left=V+"px",L.style.top=$+"px",E.style.transform="translate(-50%,-50%)",L.classList.add("on");try{A.setPointerCapture(D)}catch(ut){}W.preventDefault()}}),A.addEventListener("pointermove",W=>{if(W.pointerId===nt){r.look(W.clientX-F,W.clientY-G),F=W.clientX,G=W.clientY;return}if(W.pointerId!==D)return;let st=W.clientX-V,ut=W.clientY-$,yt=Math.hypot(st,ut);yt>Y&&(st=st/yt*Y,ut=ut/yt*Y),r.joy.x=st/Y,r.joy.y=ut/Y,E.style.transform="translate(calc(-50% + "+st+"px),calc(-50% + "+ut+"px))"}),A.addEventListener("pointerup",q),A.addEventListener("pointercancel",q),A.addEventListener("lostpointercapture",q)}if(n("bookBtn").addEventListener("click",()=>{c.stage&&(r.hold=!0,a.openBook(c.stage,c.st))}),n("bdX").addEventListener("click",()=>{a.boardClose&&a.boardClose()}),n("bookX").addEventListener("click",()=>{r.hold=!1,a.show("book",!1)}),t.visualViewport){let A=t.visualViewport,E=()=>e.documentElement.style.setProperty("--vvh",A.height+"px");A.addEventListener("resize",E),E()}n("homeBtn").addEventListener("click",()=>{h(),o()}),n("muteBtn").addEventListener("click",()=>{a.muted=!a.muted,n("muteBtn").textContent=a.muted?"\uC18C\uB9AC \uCF1C\uAE30":"\uC18C\uB9AC \uB044\uAE30",a.muted&&a.muteNow&&a.finNow&&a.muteNow()}),e.addEventListener("pointerdown",()=>{c.running&&a.initAudio()},!0),e.addEventListener("visibilitychange",()=>{!e.hidden&&c.running&&a.initAudio()}),n("gl").addEventListener("webglcontextlost",A=>A.preventDefault()),r.onZone=A=>{let E=c.zoneWait;E&&E.ids.includes(A)&&(c.zoneWait=null,r.player.frozen=!0,E.res(A))},r.onItem=A=>{let E=c.itemWait;E&&(c.itemWait=null,r.player.frozen=!0,E.res(A))};let d=A=>new Promise(E=>{for(let L of r.world.zones)A.includes(L.id)&&(L.off=!1);r.zonesIn={},c.zoneWait={ids:A,res:E},r.player.frozen=!1}),f=()=>{for(let A of r.world.zones)A.off=!0},g=(A,E="place")=>(A||[]).map(L=>{let D=r.addLabel(L[0],{x:L[1],y:L[3]||4,z:L[2]},E);return D.max=r.player.mode==="fly"?9999:85,D}),_=A=>{c.targets=A,r.setBeacons(A.map(E=>({x:E.x,z:E.z,s:E.s,y:E.y})))},m=(A,E,L)=>{A.rotation.y=Math.atan2(E-A.position.x,L-A.position.z)},p=A=>{let E=new N;return A.getWorldPosition(E),E};async function y(A,E,L,D,V="npc"){let $=r.player,nt=p(A);A.rotation.y=Math.atan2($.x-nt.x,$.z-nt.z),$.yaw=Math.atan2(nt.x-$.x,nt.z-$.z);let F=Math.hypot($.x-nt.x,$.z-nt.z),G=($.x-nt.x)/(F||1),Y=($.z-nt.z)/(F||1);(F>9||F<.5)&&(G=0,Y=1);let q=r.aspect<1,W=(F>9?3.6:Math.min(F,4)*.55+2.6)*(q?1.35:1),st=q?.5:1.25;r.cam.fpos.set(nt.x+G*W-Y*st,1.75,nt.z+Y*W+G*st),r.cam.flook.set(nt.x,1.42,nt.z),r.cam.mode="focus";let ut=A.userData.person;ut.talk=!0;let yt=ut.mode;ut.mode="idle";for(let k=0;k<D.length;k++)await a.line(E,D[k],L+(k+1),V);ut.talk=!1,ut.mode=yt==="work"?"idle":yt,a.hideDlg()}let x=(A,E,L)=>({npc:E.cast&&E.cast[L]||E.npc,name:A.cast&&A.cast[L]||A.npc||""});async function v(A,E,L){for(let D=0;D<A.length;D++)await a.line(A[D].who,A[D].text,E+(D+1),L);a.hideDlg()}async function P(A,E,L){let D=r.world,V=r.player;if(V.frozen=!0,f(),_([]),a.hint(""),a.flash(),a.sfx(L?"shift":"back"),r.ringBurst(V.x,V.z,L?16765773:10475775),r.setEnv(L?D.ENV_PAST:D.ENV_NOW,2.2),await r.wait(.35),D.modern&&(D.modern.visible=!L,D.old.visible=L),D.haram&&(D.haram.visible=!L),r.clearLabels(),L){for(let st of E.offInPast||[])st.off=!0;r.rise(E.now,!1,1),r.rise(E.past,!0,1.5),g(E.pastNames),r.focusPoint(V.x,1.5,V.z-6,24,11),await a.era(A.era,A.eraSub,2.8);let $=E.npc,nt=$.position.clone(),F=E.holder?E.holder.position:{x:0,z:0},G={x:E.npcAt[0],z:E.npcAt[1]},Y=G.x,q=G.z,W={x:V.x-F.x,z:V.z-F.z};Math.hypot(W.x-Y,W.z-q)<2.2&&(Y-=2.4),$.userData.person.mode="walk",$.rotation.y=Math.atan2(Y-nt.x,q-nt.z),r.cam.fpos.set(V.x+1.5,2.6,V.z+7),r.cam.flook.set(F.x+Y,1.3,F.z+q),await r.tween(Math.min(2.2,Math.hypot(Y-nt.x,q-nt.z)/2.6+.3),st=>{$.position.x=nt.x+(Y-nt.x)*st,$.position.z=nt.z+(q-nt.z)*st}),$.userData.person.mode="idle"}else{for(let $ of E.offInPast||[])$.off=!1;r.rise(E.past,!1,1),r.rise(E.solved,!1,1),r.rise(E.now,!0,1.5),r.follow(),g(D.names),await a.era("\uC624\uB298\uB0A0",A.name,2.2)}}async function T(A,E,L,D){let V=[],$=r.player;r.follow(),a.hint(L),D&&a.task(D);let nt=A.filter(G=>!G.obj||G.obj.visible!==!1);for(let G of nt){let Y=E(G);Y&&V.push(r.addLabel(Y,G.labelAt||{x:G.x,y:3.2,z:G.z},"item"))}for(let G of nt){let Y=(G.r||2.4)+.7,q=$.x-G.x,W=$.z-G.z,st=Math.hypot(q,W);if(st<Y){let ut=st>.05?1/st:0;$.x=G.x+(ut?q*ut:0)*Y,$.z=G.z+(ut?W*ut:1)*Y,r.cam.snap=!0}}r.setItems(nt.map(G=>({id:G.id,x:G.x,z:G.z,r:G.r}))),_(nt.map(G=>({x:G.x,z:G.z,s:.5,near:1})));{let G=nt.reduce((q,W)=>q+W.x,0)/nt.length,Y=nt.reduce((q,W)=>q+W.z,0)/nt.length;Math.hypot(G-$.x,Y-$.z)>1&&(r.cam.yaw=Math.atan2(G-$.x,Y-$.z),$.yaw=r.cam.yaw),r.cam.bias={zoom:nt.length>1?1.45:1.1}}c.noArrow=nt.length>1;let F=await new Promise(G=>{c.itemWait={res:G},r.player.frozen=!1});r.cam.bias=null,c.noArrow=!1,r.clearItems(),_([]);for(let G of V)r.removeLabel(G);return a.hint(""),F}let R=(A,E)=>c.stage.id+"_"+A.id+"_"+E,U=(A,E)=>A.spots&&A.spots[E]||A.items.find(L=>L.id===E),J=(A,E,L=1)=>{let D=A.looks&&A.looks[E];if(!D)return;let V=A.holder?A.holder.position:{x:0,z:0},$=r.aspect<1?1.4:1;r.cam.fpos.set(V.x+D[0],D[1]+D[4]*.45,V.z+D[2]+D[3]*$*L),r.cam.flook.set(V.x+D[0],D[1],V.z+D[2]),r.cam.mode="focus"};function M(A){let E=(L,D,V,$)=>{let nt=A(L),F=x(L,nt,D);return y(F.npc,F.name,R(L,V),$)};return{save:L=>{c.save[c.stage.id]=L,h(),a.book(Object.keys(L.done).length,c.stage.sites.length)},shift:(L,D)=>P(L,A(L),D),say:E,hear:async(L,D,V)=>{c.curBeat=D;let $=A(L),nt=D.spots.map(F=>F.id);for(;nt.length;){let F=await T(nt.map(Y=>U($,Y)),Y=>L.cast&&L.cast[Y.id]||"","\uB9D0\uC744 \uB4E4\uC744 \uC0AC\uB78C \uC55E \uB178\uB780 \uB3D9\uADF8\uB77C\uBBF8 \uC548\uC5D0 \uC7A0\uAE50 \uC11C \uC788\uC73C\uC138\uC694",D.hint+" (\uB0A8\uC740 \uC0AC\uB78C "+nt.length+"\uBA85)"),G=D.spots.find(Y=>Y.id===F);nt.splice(nt.indexOf(F),1),a.sfx("pick"),await E(L,G.who,V+F+"_",G.lines)}},look:async(L,D,V)=>{c.curBeat=D;let $=A(L),nt=U($,D.at);await T([nt],()=>"\uC0B4\uD3B4\uBCF4\uAE30","\uB178\uB780 \uB3D9\uADF8\uB77C\uBBF8 \uC548\uC5D0 \uC7A0\uAE50 \uC11C \uC788\uC73C\uBA74 \uAC00\uAE4C\uC774\uC5D0\uC11C \uBCFC \uC218 \uC788\uC5B4\uC694",D.hint),a.sfx("pick"),r.player.obj.visible=!1,J($,D.at),await r.wait(1.4);let F=x(L,$,D.who),G=F.npc.userData.person;G.talk=!0;for(let Y=0;Y<D.lines.length;Y++)await a.line(F.name,D.lines[Y],R(L,V)+(Y+1),"npc");G.talk=!1,a.hideDlg(),r.player.obj.visible=!0,r.follow()},pick:async(L,D)=>{let V=A(L);if(V.show){let $=V.holder?V.holder.position:{x:0,z:0};r.focusPoint($.x+V.show[0],V.show[1],$.z+V.show[2],r.aspect<1?9:6,3.2)}return a.task(D.ask),a.pick(D.ask,D.opts)},map:async(L,D)=>(a.task(D.ask),a.boardPick(c.stage.board,c.st.lines||{},D)),fetch:(L,D)=>{c.curBeat=D;let V=A(L);return T(D.opts.map($=>U(V,$.id)),$=>D.opts.find(nt=>nt.id===$.id).label,"\uACE0\uB97C \uAC83 \uC55E \uB178\uB780 \uB3D9\uADF8\uB77C\uBBF8 \uC548\uC5D0 \uC7A0\uAE50 \uC11C \uC788\uC73C\uBA74 \uACE8\uB77C\uC838\uC694",D.hint)},wrong:async(L,D,V,$,nt)=>{a.sfx("no"),a.toast("\uC557! \uBCC4 \uD558\uB098\uAC00 \uC904\uC5C8\uC5B4\uC694  "+"\u2605".repeat($)+"\u2606".repeat(3-$));let F=V.no||[];for(let G=0;G<F.length;G++)await E(L,F[G].who,nt+(F.length>1?G+"_":""),[F[G].text])},solved:async L=>{let D=A(L);for(let V of D.items)V.hideOnOk&&(V.obj.visible=!1);if(a.flash(),a.sfx("ok"),D.solved.children.length){r.clearLabels(),g(D.solvedNames);let V=D.holder?D.holder.position:{x:0,z:0};if(D.solvedLook){let $=D.solvedLook;r.cam.fpos.set(V.x+$[0],$[1]+$[4],V.z+$[2]+$[3]),r.cam.flook.set(V.x+$[0],$[1],V.z+$[2]),r.cam.mode="focus"}else r.focusPoint(V.x,5,V.z-4,r.aspect<1?46:34,14);await r.rise(D.solved,!0,1.8),await r.wait(.9)}},card:async(L,D)=>{await a.cardPop(L.card,D)},result:async(L,D)=>{await a.result(L,D)==="again"&&(c.save[L.id]=ha()),h(),o()},final:async(L,D)=>{let V=await a.final(L,D);return L.final.say&&await v(L.final.say,L.id+"_f","guide"),V}}}function I(A){let E=Xh(),L=gc(!0);r.setWorld(E,L),g(E.names),a.faces={[Vn.cast.haram]:"haram"};for(let Y of Vn.sites)for(let q in Y.cast)a.faces[Y.cast[q]]=q;let D=M(Y=>E.sites[Y.id]),V=Vn.cast.haram;A.lines||(A.lines={});let $=()=>{let Y=r.player,q=r.cam.yaw,W=Math.sin(q),st=Math.cos(q),ut=E.haram;ut.visible=!0,ut.position.set(Y.x-st*1.5+W*1.3,0,Y.z+W*1.5+st*1.3)},nt=async(Y,q)=>{!Y||!Y.length||($(),await y(E.haram,V,q,Y.map(W=>W.text),"guide"),r.follow())},F=async Y=>{r.player.frozen=!0,_([]),await a.fade(!0,Y,.7),E.bounds=E.MAIN,r.world.bounds=E.bounds,r.teleport(E.townAt.x,E.townAt.z,E.townAt.yaw),$(),r.clearLabels(),g(E.names),await r.wait(1),await a.fade(!1,"",.6)},G=async()=>{r.player.frozen=!0,_([]),await a.fade(!0,"\uBC84\uC2A4\uB97C \uD0C0\uACE0 \uC6D0\uC131\uC655\uB989(\uAD18\uB989)\uC73C\uB85C \uAC00\uB294 \uC911\u2026",.7),E.bounds=E.KR,r.world.bounds=E.bounds,r.teleport(E.krAt.x,E.krAt.z,Math.PI),$(),r.clearLabels(),g(E.names),await r.wait(1),await a.fade(!1,"",.6)};if(A.intro){let Y=Vn.sites.filter(q=>A.done[q.id]).pop();if(Y&&Y.id==="kr")E.bounds=E.KR,r.teleport(E.sites.kr.zone.x,E.sites.kr.zone.z+2,Math.PI);else{E.bounds=E.MAIN,r.world.bounds=E.bounds;let q=Y?E.sites[Y.id].zone:E.townAt;r.teleport(q.x,q.z+(Y?3:0),Math.PI)}$()}return c.tickHook=Y=>{let q=E.haram,W=r.player;if(!q.visible||r.world!==E)return;let st=q.userData.person;if(st.talk)return;let ut=Math.sin(W.yaw),yt=Math.cos(W.yaw),k=W.x-yt*1.4-ut*1,se=W.z+ut*1.4-yt*1,St=k-q.position.x,Nt=se-q.position.z,wt=Math.hypot(St,Nt);if(wt>30){q.position.set(k,0,se);return}if(wt>.9&&!W.frozen){let Xt=Math.min(W.speed*1.08,wt*3)*Y;q.position.x+=St/wt*Xt,q.position.z+=Nt/wt*Xt,q.rotation.y=Math.atan2(St,Nt),st.mode="walk"}else st.mode="idle"},D.intro=async Y=>{let q=E.statueAt;r.cam.fpos.set(q.x-5.2,3.1,q.z+2.2),r.cam.flook.set(q.x,3,q.z),r.cam.mode="focus",r.cam.snap=!0,a.task("\uC6D0\uC131\uC655\uB989 \uC55E. \uD558\uB78C\uC774 \uB3CC\uC0AC\uB78C \uC55E\uC5D0\uC11C \uBD80\uB978\uB2E4"),await r.wait(2.6),await y(E.haram,V,"gj_i",Y.intro.slice(0,1).map(W=>W.text),"guide"),r.cam.fpos.set(q.x-3.4,3.3,q.z+.6),r.cam.flook.set(q.x,3.1,q.z),r.cam.mode="focus";for(let W=1;W<3;W++)await a.line(V,Y.intro[W].text,"gj_i"+(W+1),"guide");a.hideDlg(),await y(E.haram,V,"gj_i3_",Y.intro.slice(3).map(W=>W.text),"guide"),await F("\uBC84\uC2A4\uB97C \uD0C0\uACE0 \uC2DC\uB0B4 \uB300\uB989\uC6D0 \uC55E\uC73C\uB85C \uAC00\uB294 \uC911\u2026"),r.follow()},D.goto=async Y=>{let q=Y[0],W=E.sites[q.id];if(f(),c.rv&&Vn.geo[q.id]){r.player.frozen=!0,E.haram.visible=!1,n("hud").classList.add("rv"),q.bus?await a.fade(!0,"\uBC84\uC2A4\uB97C \uD0C0\uACE0 \uC6D0\uC131\uC655\uB989(\uAD18\uB989)\uC73C\uB85C \uAC00\uB294 \uC911\u2026",.9):await a.fade(!0,q.name+" \uADFC\uCC98\uB85C \uAC00\uB294 \uC911\u2026",.6);let st=c.rv.walk(Vn.geo[q.id],q.name+" \uC55E\uAE4C\uC9C0 \uC2E4\uC81C \uAC70\uB9AC\uB97C \uAC78\uC5B4\uAC00\uC138\uC694");await r.wait(.8),await a.fade(!1,"",.5);let ut=await st;if(n("hud").classList.remove("rv"),q.bus?(E.bounds=E.KR,r.world.bounds=E.bounds):(E.bounds=E.MAIN,r.world.bounds=E.bounds),r.teleport(W.zone.x,W.zone.z+1.5,Math.PI),r.clearLabels(),g(E.names),ut==="ok")return q;a.toast("3D \uAC70\uB9AC\uB85C \uAC78\uC5B4\uAC00\uC694",3)}for(;;){f();let st=E.bounds===E.KR,ut,yt;if(q.bus&&!st?(ut=[E.busStop],yt=["bus"],a.task(q.go)):(ut=[W.zone],yt=[q.id],a.task(q.bus?"\uC18C\uB098\uBB34 \uC232\uAE38\uC744 \uB530\uB77C \uC6D0\uC131\uC655\uB989 \uC55E \uBE5B\uAE30\uB465\uC73C\uB85C \uAC78\uC5B4\uAC00\uC138\uC694":q.go)),_(ut.map(se=>({x:se.x,z:se.z}))),await d(yt)==="bus"){await G();continue}return q}},D.leave=async(Y,q)=>{Y.line&&(q.lines[Y.line]=1,D.save(q),await a.boardShow(Vn.board,q.lines,Y.line)),await nt(Y.back,"gj_"+Y.id+"_k")},D.final=async(Y,q)=>{let W=Y.final;for(f(),_([]),r.player.frozen=!0,a.task(W.go),await nt(W.pre,"gj_fp");;){let ut=await a.pick(W.pick.ask,W.pick.opts),yt=W.pick.opts.find(k=>k.id===ut);if(yt.ok)break;a.sfx("no"),await nt(yt.no,"gj_fn_"+ut+"_")}a.sfx("ok"),await nt(W.say,"gj_f");let st=await a.final(Y,q);return await nt(W.after,"gj_fa"),st},D}function it(A){let E=nu(),L=eu(),D=gc();E.spin.push(L.userData.prop);let V={},$=null,nt=(q,W)=>{let st=E.routes[q];st.visible=!0,c.routesOn[q]=tu[q];let ut=st.userData.count;return W?r.tween(W,yt=>st.geometry.setDrawRange(0,Math.floor(ut*yt/3)*3)):(st.geometry.setDrawRange(0,ut),Promise.resolve())};for(let q in A.done)nt(q,0);let F=q=>{r.setWorld(E,L),q&&r.teleport(q.x,q.z+3,Math.PI/2);for(let W of E.names){let st=r.addLabel(W[0],{x:W[1],y:W[3],z:W[2]},W[4]?"city big":"city");st.max=9999}$=null};F(null);let G=M(q=>V[q.id].site);G.intro=async q=>{r.focusPoint(-10,0,10,70,110),await v(q.intro,"mk_i","guide"),r.follow()},G.goto=async q=>{let W=q[0],st=E.sitesAt[W.id];f(),a.task(W.go),_([{x:st.x,z:st.z,s:1.6,near:6}]),await d([W.id]),_([]);let ut=r.player,yt=ut.y;r.focusPoint(st.x,0,st.z,16,20),await r.tween(1.6,se=>{ut.y=yt*(1-se*.85),ut.x+=(st.x-ut.x)*.08,ut.z+=(st.z-ut.z)*.08}),a.sfx("land"),await a.fade(!0,W.city+"\uC5D0 \uB0B4\uB9BD\uB2C8\uB2E4",.7),ut.y=yt;let k=V[W.id]||(V[W.id]=au[W.id]());return $=k,r.setWorld(k,D),g(k.names),await r.wait(.5),await a.fade(!1,"",.6),a.task(W.walk),_([{x:k.site.zone.x,z:k.site.zone.z}]),await d([W.id]),W},G.leave=async q=>{r.player.frozen=!0,await a.fade(!0,"\uB2E4\uC2DC \uD558\uB298\uB85C\u2026",.7),F(E.sitesAt[q.id]),r.player.frozen=!0,await r.wait(.4),await a.fade(!1,"",.6);let W=E.sitesAt[q.id];r.focusPoint(W.x+(q.id==="js"?-20:10),0,W.z+20,60,100),a.task(Qh[q.id]+"\uC774(\uAC00) \uC9C0\uB3C4\uC5D0 \uADF8\uB824\uC9D1\uB2C8\uB2E4");let st=nt(q.id,3);await v([{who:"\uAE30\uC7A5",text:q.back}],"mk_"+q.id+"_b","guide"),await st,r.follow()};let Y=G.final;return G.final=async(q,W)=>(r.player.frozen=!0,a.task(q.final.go),r.focusPoint(-5,0,20,80,130),await r.wait(1.6),Y(q,W)),G}async function at(A,E){if(c.running)return;c.running=!0,a.initAudio();let L=xc[A];c.stage=L;let D=!E&&c.save[A]&&!c.save[A].end?c.save[A]:ha();D.done||(D=ha()),c.st=D,c.save[A]=D,a.show("title",!1),a.show("hud",!0),e.body.classList.add("play","st-"+A),a.book(Object.keys(D.done).length,L.sites.length);let V=A==="gj"?I(D):it(D);c.api=V;try{await Oh(L,V,D)}catch($){if(i.onError)i.onError($);else throw $}}c.rv=null;try{let A=t.KAKAO_KEY||"";A&&!i.renderer&&Bh(t,A).then(E=>{if(E){c.rv=new da(t,E,a);let L=n("rvState");L&&(L.textContent="\uC2E4\uC81C \uAC70\uB9AC(\uB85C\uB4DC\uBDF0) \uCF1C\uC9D0")}})}catch(A){}for(let A in xc){let E=xc[A],L=c.save[A],D=L&&L.done?Object.keys(L.done).length:0,V=n("go-"+A);V.querySelector(".pg").textContent=D?L.end?"\uB05D\uAE4C\uC9C0 \uD588\uC5B4\uC694 \xB7 \uBCC4 "+Object.values(L.stars).reduce(($,nt)=>$+nt,0):"\uCE74\uB4DC "+D+"/"+E.sites.length+" \xB7 \uC774\uC5B4\uC11C \uD558\uAE30":"",V.addEventListener("click",()=>at(A,!1))}{let A=Object.keys(c.save).some(L=>c.save[L]&&c.save[L].intro),E=n("resetBtn");E.hidden=!A,E.addEventListener("click",()=>{c.save={},h(),o()})}let b=0,z=0,H=A=>{let E=b?(A-b)/1e3:.016;if(b=A,z++,c.tickHook&&c.tickHook(Math.min(E,.05)),r.step(E),r.render(),E>0&&z>30&&z<400&&(c.slow=(c.slow||0)*.95+(E>.045?1:0),c.slow>12&&r.lowQuality()),c.stage){let L=r.player,D=c.targets,V=null,$=1e9;for(let Y of D){let q=Math.hypot(Y.x-L.x,Y.z-L.z);q<$&&($=q,V=Y)}a.arrow(L,L.frozen||c.noArrow?null:V,L.mode==="walk"?r.cam.yaw:null),z%4===0&&a.drawMini(r.world,L,D,c.routesOn);let nt=n("mini"),F=r.world&&r.world.mini&&r.world.mini.bounds,G=!!(F&&L.x>F.minx-30&&L.x<F.maxx+30);nt.hidden===G&&(nt.hidden=!G)}i.raf(H)};return i.raf(H),c.start=at,c.beatsOf=fc,c.waitInfo=()=>({zone:c.zoneWait&&c.zoneWait.ids,item:!!c.itemWait}),c}try{cu({window,raf:i=>requestAnimationFrame(i),onError:i=>console.error(i)})}catch(i){let t=document.createElement("div");t.id="err",t.textContent="\uC774 \uAE30\uAE30\uC5D0\uC11C\uB294 3D \uD654\uBA74\uC744 \uC5F4 \uC218 \uC5C6\uC5B4\uC694. \uB2E4\uB978 \uBE0C\uB77C\uC6B0\uC800(\uD06C\uB86C)\uB85C \uC5F4\uC5B4 \uBCF4\uC138\uC694.",document.body.appendChild(t),console.error(i)}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
